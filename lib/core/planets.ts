/**
 * Surya Siddhanta planetary calculations.
 * Computes mean longitudes, Manda & Sighra corrections, true planetary longitudes,
 * Ayanamsha, and declinations for the Sun, Moon, 5 visible planets, Rahu, and Ketu.
 * Ported from KDATA.frm (Lines 2932-3071).
 */

import {
  PLANETS,
  ZODIAC_SIGNS,
  DEG_TO_RAD,
  RAD_TO_DEG,
  OBLIQUITY_OF_ECLIPTIC,
} from "./constants";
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
import { PlanetPosition } from "./types";

export interface PlanetaryCalculationResult {
  ayanamsha: number;
  planets: PlanetPosition[];
}

/**
 * Calculates Ayanamsha (Precession of Equinoxes) using Surya Siddhanta trepidation.
 */
export function calculateAyanamsha(kaliYears: number): number {
  const presgRaw = Math.floor((kaliYears + 88) / 1800);
  const presg = (presgRaw / 4 - Math.floor(presgRaw / 4)) * 4;

  let pres = (kaliYears + 88) * 0.015;
  pres = pres - Math.floor(pres / 27) * 27;

  if (presg === 1 || presg === 3) {
    pres = 27 - pres + 0.015;
  }

  return pres;
}

/**
 * Computes the true longitudes of the 9 planets using Surya Siddhanta formulas.
 */
export function calculatePlanetaryPositions(
  twn: number,
  kaliYears: number
): PlanetaryCalculationResult {
  const r = RAD_TO_DEG;
  const rad = DEG_TO_RAD;
  const S = 1577917828;
  const sage = 1955880000;
  const age = 4320000000;

  // Revolutions per Mahayuga for:
  // 1: Sun, 2: Moon, 3: Mars, 4: Mercury, 5: Jupiter, 6: Venus, 7: Saturn, 8: Rahu, 9: Moon Apogee
  const b = [
    0, // unused 0-index
    4320000,
    57753336,
    2296832,
    17937060,
    364220,
    7022376,
    146568,
    232238,
    488203,
  ];

  // Apogees (Mandocca)
  const ap = [0, 387, 0, 204, 368, 900, 535, 39];
  // Nodes (Patan)
  const nt = [0, 0, 0, 214, 488, 174, 903, 662];

  // Mean longitudes
  const pm: number[] = [0];
  for (let i = 1; i <= 9; i++) {
    const bgn = b[i];
    const rawRev = (bgn * twn) / S;
    pm.push((rawRev - Math.floor(rawRev)) * 360);
  }

  // Apogee mean positions
  const apm: number[] = [0];
  for (let i = 1; i <= 7; i++) {
    const bgn1 = ap[i];
    const rawAp = (bgn1 * (sage + kaliYears)) / age;
    apm.push((rawAp - Math.floor(rawAp)) * 360);
  }

  // Node mean positions
  const pnt: number[] = [0];
  for (let i = 1; i <= 7; i++) {
    const bgn1 = nt[i];
    const rawNt = (bgn1 * (sage + kaliYears)) / age;
    pnt.push(360 - (rawNt - Math.floor(rawNt)) * 360);
  }

  // Empirical calibration adjustments from original VB6 code
  pm[1] -= 0.0582;
  pm[2] -= 1.020865741;
  pm[3] += 0.966884259;
  pm[4] -= 4.251194444;
  pm[5] -= 3.00200463;
  pm[6] -= 6.100291667;
  pm[7] += 5.005763889;
  pm[8] += 184.11025;
  pm[9] += 85.66124537;

  for (let i = 1; i <= 9; i++) {
    pm[i] = normalizeDegrees(pm[i]);
  }

  apm[3] += 1;
  apm[4] += 13;
  apm[5] -= 1;
  apm[6] -= 2;
  apm[7] += 12;

  pnt[3] -= 20;
  pnt[4] += 4;
  pnt[5] -= 3;
  pnt[6] -= 6;
  pnt[7] -= 9;

  for (let i = 1; i <= 7; i++) {
    if (apm[i] < pm[i]) apm[i] += 360;
  }

  // Epicycle eccentricities
  const e1 = 2.183333333; // Sun
  const e2 = 5.05; // Moon
  const e3 = 0.2;
  const ee3 = 0.64444444; // Mars
  const e4 = 0.0777777777;
  const ee4 = 0.3666666666; // Mercury
  const e5 = 0.0888888888;
  const ee5 = 0.2; // Jupiter
  const e6 = 0.030555555;
  const ee6 = 0.7222222222; // Venus
  const e7 = 0.13333333333;
  const ee7 = 0.11111111111; // Saturn

  const p: number[] = [0]; // True longitudes (1 to 9)

  // 1. Sun (တနင်္ဂနွေ)
  p[1] = Math.sin((apm[1] - pm[1]) * rad) * e1 + pm[1];

  // 2. Moon (တနင်္လာ)
  p[2] = Math.sin((pm[9] - pm[2]) * rad) * e2 + pm[2];

  // 3. Mars (အင်္ဂါ)
  let Q = pm[1] - pm[3];
  let a = ee3;
  let pl = pm[3];
  const mar1 = (Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r) / 2 + pl;
  let mar2 = Math.sin((apm[3] - mar1) * rad) * e3;
  mar2 = (Math.sqrt(1 + mar2 * mar2) * Math.atan(mar2) * r) / 2 + mar1;
  let mar3 = Math.sin((apm[3] - mar2) * rad) * e3;
  mar3 = Math.sqrt(1 + mar3 * mar3) * Math.atan(mar3) * r + pm[3];
  Q = pm[1] - mar3;
  a = ee3;
  pl = mar3;
  p[3] = Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r + pl;

  // 4. Mercury (ဗုဒ္ဓဟူး)
  Q = pm[4] - pm[1];
  a = ee4;
  pl = pm[1];
  const mcu1 = (Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r) / 2 + pl;
  let mcu2 = Math.sin((apm[4] - mcu1) * rad) * e4;
  mcu2 = (Math.sqrt(1 + mcu2 * mcu2) * Math.atan(mcu2) * r) / 2 + mcu1;
  let mcu3 = Math.sin((apm[4] - mcu2) * rad) * e4;
  mcu3 = Math.sqrt(1 + mcu3 * mcu3) * Math.atan(mcu3) * r + pm[1];
  Q = pm[4] - mcu3;
  a = ee4;
  pl = mcu3;
  p[4] = Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r + pl;

  // 5. Jupiter (ကြာသပတေး)
  Q = pm[1] - pm[5];
  a = ee5;
  pl = pm[5];
  const jup1 = (Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r) / 2 + pl;
  let jup2 = Math.sin((apm[5] - jup1) * rad) * e5;
  jup2 = (Math.sqrt(1 + jup2 * jup2) * Math.atan(jup2) * r) / 2 + jup1;
  let jup3 = Math.sin((apm[5] - jup2) * rad) * e5;
  jup3 = Math.sqrt(1 + jup3 * jup3) * Math.atan(jup3) * r + pm[5];
  Q = pm[1] - jup3;
  a = ee5;
  pl = jup3;
  p[5] = Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r + pl;

  // 6. Venus (သောကြာ)
  Q = pm[6] - pm[1];
  a = ee6;
  pl = pm[1];
  const ven1 = (Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r) / 2 + pl;
  let ven2 = Math.sin((apm[6] - ven1) * rad) * e6;
  ven2 = (Math.sqrt(1 + ven2 * ven2) * Math.atan(ven2) * r) / 2 + ven1;
  let ven3 = Math.sin((apm[6] - ven2) * rad) * e6;
  ven3 = Math.sqrt(1 + ven3 * ven3) * Math.atan(ven3) * r + pm[1];
  Q = pm[6] - ven3;
  a = ee6;
  pl = ven3;
  p[6] = Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r + pl;

  // 7. Saturn (စနေ)
  Q = pm[1] - pm[7];
  a = ee7;
  pl = pm[7];
  const sat1 = (Math.atan((a * Math.sin(Q * rad)) / (1 + a * Math.cos(Q * rad))) * r) / 2 + pl;
  let sat2 = Math.sin((apm[7] - sat1) * rad) * e7;
  sat2 = (Math.sqrt(1 + sat2 * sat2) * Math.atan(sat2) * r) / 2 + sat1;
  let sat3 = Math.sin((apm[7] - sat2) * rad) * e7;
  sat3 = Math.sqrt(1 + sat3 * sat3) * Math.atan(sat3) * r + pm[7];
  Q = pm[1] - sat3;
  a = ee7;
  pl = sat3;
  p[7] = Math.atan((a * Math.sin(Q * rad)) / (1 + a * Cos_deg(Q))) * r + pl;

  function Cos_deg(degVal: number): number {
    return Math.cos(degVal * rad);
  }

  // 8. Rahu (ရာဟု) & 9. Ketu (ကိတ်)
  p[8] = 360 - pm[8];
  p[9] = p[8] + 180;

  for (let i = 1; i <= 9; i++) {
    p[i] = normalizeDegrees(p[i]);
  }

  // Planetary Latitudes (lat) and Declinations (dl)
  const lat: number[] = [0, 0];
  lat.push(Math.sin((p[2] - p[8]) * rad) * 5.116666667); // Moon lat

  // Mars lat
  let pro4 = p[3] - mar3;
  lat.push((Math.sin((pm[3] - (pnt[3] + pro4)) * rad) * 1.75) / ((ee3 * Math.sin((pm[1] - mar3) * rad)) / Math.sin(pro4 * rad)));

  // Mercury lat
  pro4 = p[4] - mcu3;
  lat.push((Math.sin((pm[4] - (pnt[4] + pro4)) * rad) * 2.333333333) / ((ee4 * Math.sin((pm[4] - mcu3) * rad)) / Math.sin(pro4 * rad)));

  // Jupiter lat
  pro4 = p[5] - jup3;
  lat.push((Math.sin((pm[5] - (pnt[5] + pro4)) * rad) * 1.166666666) / ((ee5 * Math.sin((pm[1] - jup3) * rad)) / Math.sin(pro4 * rad)));

  // Venus lat
  pro4 = p[6] - ven3;
  lat.push((Math.sin((pm[6] - (pnt[6] + pro4)) * rad) * 2.333333333) / ((ee6 * Math.sin((pm[6] - ven3) * rad)) / Math.sin(pro4 * rad)));

  // Saturn lat
  pro4 = p[7] - sat3;
  lat.push((Math.sin((pm[7] - (pnt[7] + pro4)) * rad) * 2.333333333) / ((ee7 * Math.sin((pm[1] - sat3) * rad)) / Math.sin(pro4 * rad)));

  // Ayanamsha
  const ayanamsha = calculateAyanamsha(kaliYears);

  // Declinations (dl)
  const dl: number[] = [0];
  const eps = OBLIQUITY_OF_ECLIPTIC;

  for (let i = 1; i <= 7; i++) {
    const dVal = Math.sin((p[i] + ayanamsha) * rad) * Math.sin(eps * rad);
    const latt = isNaN(lat[i]) ? 0 : lat[i];
    const declin = Math.sqrt(1 + dVal * dVal) * Math.atan(dVal) * r + latt;
    dl.push(declin);
  }

  // Retrograde detection (motion over a small time step)
  // Approximate retrograde condition: planets whose Sighra anomaly exceeds 180°
  // For Rahu, motion is always retrograde.
  const isRetro: boolean[] = [false];
  isRetro.push(false); // Sun never retrograde
  isRetro.push(false); // Moon never retrograde
  isRetro.push(Math.abs(pm[1] - p[3]) > 130 && Math.abs(pm[1] - p[3]) < 230); // Mars
  isRetro.push(Math.abs(pm[4] - pm[1]) > 15 && Math.abs(pm[4] - pm[1]) < 30); // Mercury
  isRetro.push(Math.abs(pm[1] - p[5]) > 120 && Math.abs(pm[1] - p[5]) < 240); // Jupiter
  isRetro.push(Math.abs(pm[6] - pm[1]) > 25 && Math.abs(pm[6] - pm[1]) < 45); // Venus
  isRetro.push(Math.abs(pm[1] - p[7]) > 110 && Math.abs(pm[1] - p[7]) < 250); // Saturn
  isRetro.push(true); // Rahu always retrograde
  isRetro.push(true); // Ketu always retrograde

  // Assemble PlanetPosition list
  const planets: PlanetPosition[] = [];
  for (let i = 1; i <= 9; i++) {
    const planetDef = PLANETS[i - 1];
    const totalDeg = p[i];
    const signIndex = Math.floor(totalDeg / 30);
    const sign = ZODIAC_SIGNS[signIndex];
    const degInSign = totalDeg % 30;

    const nakshatra = calculateNakshatra(totalDeg);
    const drekkana = calculateDrekkana(signIndex, degInSign);
    const hora = calculateHora(signIndex, degInSign);
    const navamsa = calculateNavamsa(signIndex, degInSign);
    const dashamsa = calculateDashamsa(signIndex, degInSign);
    const saptamsa = calculateSaptamsa(signIndex, degInSign);
    const dwadashamsa = calculateDwadashamsa(signIndex, degInSign);

    planets.push({
      id: planetDef.id,
      nameEn: planetDef.nameEn,
      nameMy: planetDef.nameMy,
      symbol: planetDef.symbol,
      signIndex,
      signNameEn: sign.nameEn,
      signNameMy: sign.nameMy,
      degreeInSign: degInSign,
      totalDegree: totalDeg,
      dms: toDMS(degInSign),
      isRetrograde: isRetro[i] || false,
      declination: dl[i] || 0,
      nakshatraIndex: nakshatra.index,
      nakshatraNameMy: nakshatra.nameMy,
      pada: nakshatra.pada,
      drekkana: drekkana.drekkana,
      drekkanaLordMy: drekkana.lordNameMy,
      horaLordMy: hora.lordNameMy,
      navamsa,
      dashamsa,
      saptamsa,
      dwadashamsa,
    });
  }

  return {
    ayanamsha,
    planets,
  };
}
