/**
 * Master entry point for the Myanmar Astronomy & Horoscope Calculation Engine.
 */

import { AstroInput, HoroscopeResult } from "./types";
import { calculateAhargana } from "./ahargana";
import { calculatePlanetaryPositions } from "./planets";
import { calculateLocalSiderealTime, calculateLagnaAndHouses } from "./lagna";
import { calculateVimshottariDasa } from "./dasa";
import { calculateMahabote, getDayLord, toDMS } from "./astrology";

export * from "./types";
export * from "./constants";
export * from "./ahargana";
export * from "./planets";
export * from "./lagna";
export * from "./dasa";
export * from "./astrology";
export * from "./export-llm";

/**
 * Computes a complete Myanmar astronomical horoscope from birth date, time, and coordinates.
 */
export function calculateHoroscope(input: AstroInput): HoroscopeResult {
  const {
    year,
    month,
    day,
    hour,
    minute,
    second = 0,
    latitude,
    longitude,
    timezoneOffset,
  } = input;

  // 1. Compute Ahargana, Julian Day, Kali Yuga elapsed years, Tithi, Weekday
  const aharganaRes = calculateAhargana(
    year,
    month,
    day,
    hour,
    minute,
    second,
    timezoneOffset
  );

  // Elapsed days from Kali Yuga epoch with intra-day time fraction
  const twn = Math.floor(aharganaRes.julianDay) - 588465 + (hour / 24 + minute / 1440 + second / 86400);

  // 2. Compute true planetary longitudes and Ayanamsha
  const planetRes = calculatePlanetaryPositions(twn, aharganaRes.kaliYear);

  // 3. Compute Local Sidereal Time (LST)
  const lstRes = calculateLocalSiderealTime(
    aharganaRes.julianDay,
    hour,
    minute,
    second,
    longitude,
    timezoneOffset
  );

  // 4. Compute Ascendant / Lagna (လဂ်) and 12-house cusps
  const lagnaRes = calculateLagnaAndHouses(
    lstRes.lstHours,
    latitude,
    planetRes.ayanamsha,
    planetRes.planets
  );

  // 5. Compute Vimshottari Dasa timeline (120-year cycle) using Moon longitude (Planet ID: 2)
  const moon = planetRes.planets.find((p) => p.id === 2);
  const moonLongitude = moon ? moon.totalDegree : 0;
  const dasaRes = calculateVimshottariDasa(moonLongitude, year, month, day);

  // 6. Astrological attributes
  const mahabote = calculateMahabote(aharganaRes.myanmarYear, aharganaRes.weekdayIndex);
  const dayLordNameMy = getDayLord(aharganaRes.weekdayIndex);

  return {
    input,
    julianDay: aharganaRes.julianDay,
    kaliYear: aharganaRes.kaliYear,
    ahargana: aharganaRes.ahargana,
    tithi: aharganaRes.tithiInMonth,
    tithiNameMy: aharganaRes.tithiNameMy,
    weekdayIndex: aharganaRes.weekdayIndex,
    weekdayNameEn: aharganaRes.weekdayNameEn,
    weekdayNameMy: aharganaRes.weekdayNameMy,
    ayanamsha: planetRes.ayanamsha,
    ayanamshaDms: toDMS(planetRes.ayanamsha),
    localSiderealTime: lstRes.lstDegrees,
    myanmarYear: aharganaRes.myanmarYear,
    mahabote,
    dayLordNameMy,
    lagna: lagnaRes.lagna,
    planets: planetRes.planets,
    houses: lagnaRes.houses,
    dasaBalance: dasaRes.balance,
    dasaTimeline: dasaRes.timeline,
    currentDasaLord: dasaRes.currentDasa,
    currentAntardasa: dasaRes.currentAntardasa,
    currentPratyantardasa: dasaRes.currentPratyantardasa,
  };
}
