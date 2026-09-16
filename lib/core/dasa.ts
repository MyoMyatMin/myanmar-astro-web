/**
 * Vimshottari Dasa (ဝိံသောတ္တရီ ဒဿာ) calculation engine.
 * Generates the 120-year planetary lifecycle timeline and sub-periods (Antardasa).
 */

import { VIMSHOTTARI_DASA_LORDS } from "./constants";
import { calculateNakshatra } from "./astrology";
import { DasaBalance, DasaPeriod, AntardasaPeriod } from "./types";

/**
 * Calculates the Vimshottari Dasa balance at birth and generates the 120-year timeline.
 */
export function calculateVimshottariDasa(
  moonLongitude: number,
  birthYear: number,
  birthMonth: number,
  birthDay: number
): {
  balance: DasaBalance;
  timeline: DasaPeriod[];
  currentDasa?: DasaPeriod;
} {
  const nakshatra = calculateNakshatra(moonLongitude);

  // Determine starting lord index in the 9-lord sequence (0 to 8)
  // Nakshatra repeats the 9 lords: 1..9, 10..18, 19..27
  let lordSeqIndex = (nakshatra.index - 1) % 9;
  const startingLord = VIMSHOTTARI_DASA_LORDS[lordSeqIndex];

  // Balance remaining at birth
  const totalYears = startingLord.years;
  const remainingYearsTotal = nakshatra.fractionRemaining * totalYears;
  const balanceYears = Math.floor(remainingYearsTotal);
  const remainingMonthsTotal = (remainingYearsTotal - balanceYears) * 12;
  const balanceMonths = Math.floor(remainingMonthsTotal);
  const balanceDays = Math.round((remainingMonthsTotal - balanceMonths) * 30);

  const balance: DasaBalance = {
    rulingLordId: startingLord.id,
    rulingLordNameEn: startingLord.nameEn,
    rulingLordNameMy: startingLord.nameMy,
    years: balanceYears,
    months: balanceMonths,
    days: balanceDays,
  };

  // Build the 120-year Mahadasha timeline
  const timeline: DasaPeriod[] = [];
  const birthDate = new Date(birthYear, birthMonth - 1, birthDay);

  let currentStartDate = new Date(birthDate.getTime());
  let currentAge = 0;

  for (let i = 0; i < 9; i++) {
    const idx = (lordSeqIndex + i) % 9;
    const lord = VIMSHOTTARI_DASA_LORDS[idx];

    // First period is shortened by the remaining balance at birth
    const duration = i === 0 ? remainingYearsTotal : lord.years;
    const durationDays = Math.round(duration * 365.25);

    const endDate = new Date(currentStartDate.getTime() + durationDays * 24 * 60 * 60 * 1000);
    const endAge = currentAge + duration;

    // Generate Antardasas (sub-periods)
    const antardasas: AntardasaPeriod[] = [];
    let subStartDate = new Date(currentStartDate.getTime());

    for (let j = 0; j < 9; j++) {
      const subIdx = (idx + j) % 9;
      const subLord = VIMSHOTTARI_DASA_LORDS[subIdx];
      // Formula: (Mahadasha duration * Antardasa duration) / 120 in years
      const subDurationYears = (lord.years * subLord.years) / 120;
      // Adjust proportionally if this is the first (partial) Dasa
      const adjustedSubYears = i === 0 ? (duration / lord.years) * subDurationYears : subDurationYears;
      const subDays = Math.round(adjustedSubYears * 365.25);
      const subEndDate = new Date(subStartDate.getTime() + subDays * 24 * 60 * 60 * 1000);

      antardasas.push({
        subLordId: subLord.id,
        subLordNameEn: subLord.nameEn,
        subLordNameMy: subLord.nameMy,
        startDate: subStartDate.toISOString().split("T")[0],
        endDate: subEndDate.toISOString().split("T")[0],
        durationMonths: Math.round(adjustedSubYears * 12 * 10) / 10,
      });

      subStartDate = new Date(subEndDate.getTime());
    }

    timeline.push({
      lordId: lord.id,
      lordNameEn: lord.nameEn,
      lordNameMy: lord.nameMy,
      durationYears: Math.round(duration * 10) / 10,
      startDate: currentStartDate.toISOString().split("T")[0],
      endDate: endDate.toISOString().split("T")[0],
      startAge: Math.round(currentAge * 10) / 10,
      endAge: Math.round(endAge * 10) / 10,
      antardasas,
    });

    currentStartDate = new Date(endDate.getTime());
    currentAge = endAge;
  }

  // Find currently active Dasa based on today's date
  const now = new Date();
  const currentDasa = timeline.find((d) => {
    const start = new Date(d.startDate);
    const end = new Date(d.endDate);
    return now >= start && now <= end;
  });

  return {
    balance,
    timeline,
    currentDasa,
  };
}
