/**
 * Surya Siddhanta Ahargana (ဟရဂိုဏ်း) & Julian Day computations.
 */

import {
  SAVANA_DAYS_PER_MAHAYUGA,
  SOLAR_YEARS_PER_MAHAYUGA,
  ADHI_MASA_PER_MAHAYUGA,
  WEEKDAYS,
} from "./constants";

export interface AharganaResult {
  julianDay: number;
  kaliYear: number;
  ahargana: number;
  tithi: number;
  tithiInMonth: number;
  tithiNameMy: string;
  weekdayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday (matching Date.getDay())
  weekdayNameEn: string;
  weekdayNameMy: string;
  myanmarYear: number;
}

/**
 * Calculates standard Julian Day number from Gregorian/Julian date and time.
 * Accounts for 1582 Gregorian calendar reform.
 */
export function calculateJulianDay(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number = 0,
  tzOffset: number = 0
): number {
  let y1 = year;
  let m1 = month;

  if (y1 < 1) y1 += 1;
  if (m1 < 3) {
    m1 += 12;
    y1 -= 1;
  }

  let b1 = 0;
  // Gregorian calendar cutoff: October 15, 1582
  const isGregorian =
    y1 > 1582 ||
    (y1 === 1582 && (month > 10 || (month === 10 && day >= 15)));

  if (isGregorian) {
    const a = Math.floor(y1 / 100);
    b1 = 2 - a + Math.floor(a / 4);
  }

  let c1: number;
  if (y1 < 0) {
    const c1Raw = 365.25 * y1 - 0.75 - 694025;
    c1 = Math.sign(c1Raw) * Math.floor(Math.abs(c1Raw));
  } else {
    c1 = Math.floor(365.25 * y1) - 694025;
  }

  const d = Math.floor(30.6001 * (m1 + 1));
  const dj = b1 + c1 + d + day - 0.5;
  const jd0 = dj + 2415020;

  // Adjust for local time to UT
  const timeFraction = (hour + minute / 60 + second / 3600 - tzOffset) / 24;
  return jd0 + timeFraction;
}

/**
 * Computes Surya Siddhanta Ahargana (ဟရဂိုဏ်း) and related calendar metrics.
 */
export function calculateAhargana(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number = 0,
  tzOffset: number = 6.5
): AharganaResult {
  const jd = calculateJulianDay(year, month, day, hour, minute, second, tzOffset);

  // twn1 = elapsed civil days from Kali Yuga epoch (Feb 18, 3102 BCE / JD 588465)
  const twn1 = Math.floor(jd) - 588465;
  const timeFraction = hour / 24 + minute / 1440 + second / 86400;
  const twn = twn1 + timeFraction;

  // Kali Yuga solar years elapsed
  const kali = (twn * SOLAR_YEARS_PER_MAHAYUGA) / SAVANA_DAYS_PER_MAHAYUGA;
  const myanmarYear = Math.floor(kali - 3739);

  // Ahargana (Savana civil days elapsed)
  const kaliInt = Math.floor(kali);
  const sawanaRaw = (SAVANA_DAYS_PER_MAHAYUGA * kaliInt) / SOLAR_YEARS_PER_MAHAYUGA;
  const haragoneBase = Math.floor(sawanaRaw);
  const kyamat = SAVANA_DAYS_PER_MAHAYUGA * kaliInt - haragoneBase * SOLAR_YEARS_PER_MAHAYUGA;
  const haragone = kyamat > 0 ? haragoneBase + 1 : haragoneBase;

  // Calendar Day of the Week (using calendar date)
  const calendarDate = new Date(year, month - 1, day);
  const weekdayIndex = calendarDate.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const weekday = WEEKDAYS[weekdayIndex];

  // Tithi calculation (lunar day count from epoch)
  const omittedDaysQ = (haragone * ADHI_MASA_PER_MAHAYUGA) / SAVANA_DAYS_PER_MAHAYUGA;
  const tithi = haragone + Math.floor(omittedDaysQ);
  const tithiInMonth = ((tithi % 30) + 30) % 30 + 1; // 1 to 30

  // Myanmar Tithi description
  let tithiNameMy = "";
  if (tithiInMonth <= 14) {
    tithiNameMy = `လဆန်း ${tithiInMonth} ရက်`;
  } else if (tithiInMonth === 15) {
    tithiNameMy = "လပြည့်နေ့";
  } else if (tithiInMonth <= 29) {
    tithiNameMy = `လဆုတ် ${tithiInMonth - 15} ရက်`;
  } else {
    tithiNameMy = "လကွယ်နေ့";
  }

  return {
    julianDay: jd,
    kaliYear: kali,
    ahargana: haragone,
    tithi,
    tithiInMonth,
    tithiNameMy,
    weekdayIndex,
    weekdayNameEn: weekday.nameEn,
    weekdayNameMy: weekday.nameMy,
    myanmarYear,
  };
}
