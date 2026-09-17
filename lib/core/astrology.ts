/**
 * Astrological calculations: 27 Nakshatras, Drekkana, Hora, Mahabote, and DMS conversion.
 */

import {
  NAKSHATRAS,
  ZODIAC_SIGNS,
  MAHABOTE_HOUSES,
  WEEKDAYS,
  DEG_TO_RAD,
} from "./constants";
import { DegreeMinuteSecond } from "./types";

/**
 * Converts decimal degrees to degrees, minutes, and seconds.
 */
export function toDMS(decimalDegrees: number): DegreeMinuteSecond {
  const norm = ((decimalDegrees % 360) + 360) % 360;
  const degrees = Math.floor(norm);
  const minutesTotal = (norm - degrees) * 60;
  const minutes = Math.floor(minutesTotal);
  const seconds = Math.round((minutesTotal - minutes) * 60);

  return {
    degrees,
    minutes,
    seconds: seconds === 60 ? 59 : seconds,
    formatted: `${degrees}° ${minutes}' ${seconds < 10 ? "0" : ""}${seconds}"`,
  };
}

/**
 * Normalizes angle to [0, 360) degrees.
 */
export function normalizeDegrees(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/**
 * Determines Nakshatra (1 to 27) and Pada (1 to 4) from ecliptic longitude.
 * Each Nakshatra spans 13° 20' = 13.333333° (multiplier 0.075).
 * Each Pada spans 3° 20' = 3.333333°.
 */
export function calculateNakshatra(totalDegree: number): {
  index: number;
  nameEn: string;
  nameMy: string;
  lordId: number;
  lordMy: string;
  pada: number;
  fractionRemaining: number;
} {
  const norm = normalizeDegrees(totalDegree);
  const d1 = norm * 0.075;
  const nakshatraIndex = Math.floor(d1) + 1; // 1 to 27
  const fractionInNakshatra = d1 - Math.floor(d1);
  const fractionRemaining = 1 - fractionInNakshatra;
  const pada = Math.floor(fractionInNakshatra * 4) + 1; // 1 to 4

  const info = NAKSHATRAS[Math.min(nakshatraIndex - 1, 26)];

  return {
    index: nakshatraIndex,
    nameEn: info.nameEn,
    nameMy: info.nameMy,
    lordId: info.lordId,
    lordMy: info.lordMy,
    pada,
    fractionRemaining,
  };
}

/**
 * Determines Drekkana / Decanate (တြင်း):
 * 1st Decan (0° - 10°): Same sign lord
 * 2nd Decan (10° - 20°): 5th sign lord
 * 3rd Decan (20° - 30°): 9th sign lord
 */
export function calculateDrekkana(signIndex: number, degreeInSign: number): {
  drekkana: number;
  lordSignIndex: number;
  lordNameMy: string;
} {
  const decan = Math.min(Math.floor(degreeInSign / 10) + 1, 3);
  let lordSign = signIndex;
  if (decan === 2) lordSign = (signIndex + 4) % 12;
  if (decan === 3) lordSign = (signIndex + 8) % 12;

  const signInfo = ZODIAC_SIGNS[lordSign];
  return {
    drekkana: decan,
    lordSignIndex: lordSign,
    lordNameMy: signInfo.nameMy,
  };
}

/**
 * Determines Hora / Hawrat (ဟောရတ်):
 * Odd signs (Aries, Gemini, etc.): 1st half = Sun, 2nd half = Moon.
 * Even signs (Taurus, Cancer, etc.): 1st half = Moon, 2nd half = Sun.
 */
export function calculateHora(signIndex: number, degreeInSign: number): {
  hora: number;
  lordNameMy: string;
} {
  const isOddSign = signIndex % 2 === 0; // 0-indexed: Aries (0) is 1st (odd)
  const isFirstHalf = degreeInSign < 15;

  let lord = "";
  if (isOddSign) {
    lord = isFirstHalf ? "တနင်္ဂနွေ" : "တနင်္လာ";
  } else {
    lord = isFirstHalf ? "တနင်္လာ" : "တနင်္ဂနွေ";
  }

  return {
    hora: isFirstHalf ? 1 : 2,
    lordNameMy: lord,
  };
}

/**
 * Computes Myanmar Mahabote (မဟာဘုတ် ၇ ဌာန):
 * Traditional formula based on Year Remainder (သက္ကရာဇ် အကြွင်း) and Weekday Number:
 * 1. Year Remainder R = Myanmar Year mod 7
 * 2. Day Number D (Sun=1, Mon=2, Tue=3, Wed=4, Thu=5, Fri=6, Sat=7)
 * 3. House Index = ((D - R) mod 7 + 7) mod 7
 * Ordered by traditional ဥဿာစိန် cycle: [ဘင်္ဂ, ပုတိ, သိုက်, မရဏ, အဓိပတိ, ရာဇ, အထွန်း]
 */
export function calculateMahabote(myanmarYear: number, weekdayIndex: number): string {
  // Map JavaScript weekdayIndex (0=Sun, 1=Mon, ..., 6=Sat) to traditional day number (1=Sun ... 7=Sat)
  const dayNumber = weekdayIndex === 0 ? 1 : weekdayIndex + 1;
  const yearRemainder = ((myanmarYear % 7) + 7) % 7;
  const houseIndex = (((dayNumber - yearRemainder) % 7) + 7) % 7;
  return MAHABOTE_HOUSES[houseIndex];
}

/**
 * Returns the traditional Day Lord (နေ့နံ) name from weekday index.
 */
export function getDayLord(weekdayIndex: number): string {
  const norm = ((weekdayIndex % 7) + 7) % 7;
  return WEEKDAYS[norm].nameMy;
}
