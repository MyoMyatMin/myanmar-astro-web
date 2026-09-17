/**
 * Local Sidereal Time (LST), Ascendant (Lagna / လဂ်), and 12-House Cusps calculation.
 * Ported from KDATA.frm (Lines 2912-2921, 3072-3095).
 */

import { OBLIQUITY_OF_ECLIPTIC, DEG_TO_RAD, RAD_TO_DEG, ZODIAC_SIGNS } from "./constants";
import {
  normalizeDegrees,
  toDMS,
  calculateNakshatra,
  calculateDrekkana,
  calculateHora,
  calculateNavamsa,
  calculateDashamsa,
  calculateSaptamsa,
  calculateDwadashamsa,
} from "./astrology";
import { PlanetPosition, HouseCusp } from "./types";

export interface LagnaResult {
  localSiderealTimeDeg: number;
  lagna: PlanetPosition;
  midheavenDeg: number;
  houses: HouseCusp[];
}

/**
 * Calculates Local Sidereal Time (LST) in degrees and hours.
 */
export function calculateLocalSiderealTime(
  julianDay: number,
  hour: number,
  minute: number,
  second: number,
  longitude: number,
  timezoneOffset: number
): { lstHours: number; lstDegrees: number } {
  const l = longitude + 9.97 / 3600; // Small longitude adjustment from original code
  const zz = hour + minute / 60 + second / 3600;
  const yy = julianDay - 2444240.5 + (zz - timezoneOffset) / 24 + timezoneOffset / 24;
  const bb = yy / 365.25;

  // Sidereal formula from original VB6 code (KDATA.frm:L2916)
  const vv = 100.80247 + 360 * bb + 0.000021165061 * (1 + yy) + l + (zz - timezoneOffset) * 15;
  let lst = vv / 15;
  lst = lst - Math.floor(lst / 24) * 24;
  if (lst < 0) lst += 24;

  return {
    lstHours: lst,
    lstDegrees: lst * 15,
  };
}

/**
 * Computes the Ascendant / Lagna (လဂ်) and the 12 house cusps (Sripati / Porphyry system).
 */
export function calculateLagnaAndHouses(
  lstHours: number,
  latitude: number,
  ayanamsha: number,
  planets: PlanetPosition[] = []
): LagnaResult {
  const lstDeg = lstHours * 15;
  const r = RAD_TO_DEG;
  const rad = DEG_TO_RAD;
  const eps = OBLIQUITY_OF_ECLIPTIC;

  // Quadrant correction (KDATA.frm:L3074-3076)
  const qu = Math.floor(lstHours / 6);
  let qu1 = 0;
  if (qu === 1 || qu === 2) qu1 = 180;
  if (qu === 3) qu1 = 360;

  // Lagna (Ascendant) calculation via spherical trigonometry (KDATA.frm:L3078)
  const sinEps = Math.sin(eps * rad);
  const cosEps = Math.cos(eps * rad);
  const tanLat = Math.tan(latitude * rad);
  const cosLst = Math.cos(lstDeg * rad);
  const tanLst = Math.tan(lstDeg * rad);

  const term1 = (sinEps * tanLat) / cosLst + cosEps * tanLst;
  let h1 = Math.atan(term1) * r + 90 + qu1 - ayanamsha;
  h1 = normalizeDegrees(h1);

  // Midheaven (MC / 10th House) (KDATA.frm:L3079)
  let h10 = Math.atan(tanLst / cosEps) * r + qu1 - ayanamsha;
  h10 = normalizeDegrees(h10);

  // 4th House (Nadir / IC)
  let h4 = normalizeDegrees(h10 + 180);

  // Intermediate house arc increments (KDATA.frm:L3080)
  // Distance between 1st house and 4th house
  let arc1to4 = h4 - h1;
  if (arc1to4 < 0) arc1to4 += 360;
  const ad1 = arc1to4 / 6;
  const ad2 = 30 - ad1;

  // Cusps (h) and junction points (c)
  const c1 = normalizeDegrees(h1 + ad1);
  const h2 = normalizeDegrees(c1 + ad1);
  const c2 = normalizeDegrees(h2 + ad1);
  const h3 = normalizeDegrees(c2 + ad1);

  const c4 = normalizeDegrees(h4 + ad2);
  const h5 = normalizeDegrees(c4 + ad2);
  const c5 = normalizeDegrees(h5 + ad2);
  const h6 = normalizeDegrees(c5 + ad2);

  const h7 = normalizeDegrees(h1 + 180);
  const h8 = normalizeDegrees(h2 + 180);
  const h9 = normalizeDegrees(h3 + 180);
  const h11 = normalizeDegrees(h5 + 180);
  const h12 = normalizeDegrees(h6 + 180);

  const cuspDegrees = [h1, h2, h3, h4, h5, h6, h7, h8, h9, h10, h11, h12];

  // Build Lagna PlanetPosition object
  const lagnaSignIndex = Math.floor(h1 / 30);
  const lagnaSign = ZODIAC_SIGNS[lagnaSignIndex];
  const lagnaDegreeInSign = h1 % 30;
  const lagnaNakshatra = calculateNakshatra(h1);
  const lagnaDrekkana = calculateDrekkana(lagnaSignIndex, lagnaDegreeInSign);
  const lagnaHora = calculateHora(lagnaSignIndex, lagnaDegreeInSign);
  const lagnaNavamsa = calculateNavamsa(lagnaSignIndex, lagnaDegreeInSign);
  const lagnaDashamsa = calculateDashamsa(lagnaSignIndex, lagnaDegreeInSign);
  const lagnaSaptamsa = calculateSaptamsa(lagnaSignIndex, lagnaDegreeInSign);
  const lagnaDwadashamsa = calculateDwadashamsa(lagnaSignIndex, lagnaDegreeInSign);

  const lagnaPosition: PlanetPosition = {
    id: 0,
    nameEn: "Ascendant (Lagna)",
    nameMy: "လဂ်",
    symbol: "လ",
    signIndex: lagnaSignIndex,
    signNameEn: lagnaSign.nameEn,
    signNameMy: lagnaSign.nameMy,
    degreeInSign: lagnaDegreeInSign,
    totalDegree: h1,
    dms: toDMS(lagnaDegreeInSign),
    isRetrograde: false,
    declination: 0,
    nakshatraIndex: lagnaNakshatra.index,
    nakshatraNameMy: lagnaNakshatra.nameMy,
    pada: lagnaNakshatra.pada,
    drekkana: lagnaDrekkana.drekkana,
    drekkanaLordMy: lagnaDrekkana.lordNameMy,
    horaLordMy: lagnaHora.lordNameMy,
    navamsa: lagnaNavamsa,
    dashamsa: lagnaDashamsa,
    saptamsa: lagnaSaptamsa,
    dwadashamsa: lagnaDwadashamsa,
  };

  // Build 12 HouseCusp array
  const houses: HouseCusp[] = cuspDegrees.map((deg, i) => {
    const sIndex = Math.floor(deg / 30);
    const occupants = planets
      .filter((p) => p.signIndex === sIndex)
      .map((p) => p.id);

    return {
      houseNumber: i + 1,
      signIndex: sIndex,
      degreeInSign: deg % 30,
      totalDegree: deg,
      occupantPlanetIds: occupants,
    };
  });

  return {
    localSiderealTimeDeg: lstDeg,
    lagna: lagnaPosition,
    midheavenDeg: h10,
    houses,
  };
}
