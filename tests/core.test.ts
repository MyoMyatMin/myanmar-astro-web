import { describe, it, expect } from "vitest";
import {
  calculateHoroscope,
  calculateAhargana,
  calculateJulianDay,
  calculateNakshatra,
  calculateVimshottariDasa,
} from "../lib/core";

describe("Surya Siddhanta Astronomical Engine", () => {
  it("computes Julian Day for reference epoch", () => {
    // 2000-01-01 12:00:00 UT is JD 2451545.0
    const jd = calculateJulianDay(2000, 1, 1, 12, 0, 0, 0);
    expect(Math.abs(jd - 2451545.0)).toBeLessThan(0.01);
  });

  it("calculates Ahargana and weekday correctly", () => {
    // 1995-05-15 was a Monday (တနင်္လာ)
    const result = calculateAhargana(1995, 5, 15, 8, 30, 0, 6.5);
    expect(result.weekdayIndex).toBe(1); // 1 = Monday
    expect(result.weekdayNameEn).toBe("Monday");
    expect(result.weekdayNameMy).toBe("တနင်္လာ");
    expect(result.ahargana).toBeGreaterThan(1800000);
    expect(result.myanmarYear).toBe(1357);
  });

  it("calculates 27 Nakshatras accurately", () => {
    // 0 degrees is Ashwini (အသဝဏီ), Lord Ketu
    const nak1 = calculateNakshatra(5.0);
    expect(nak1.index).toBe(1);
    expect(nak1.nameMy).toBe("အသဝဏီ");
    expect(nak1.lordMy).toBe("ကိတ်");
    expect(nak1.pada).toBe(2);

    // 45 degrees is Rohini (ရောဟိဏီ), Lord Moon
    const nak4 = calculateNakshatra(45.0);
    expect(nak4.index).toBe(4);
    expect(nak4.nameMy).toBe("ရောဟိဏီ");
    expect(nak4.lordMy).toBe("တနင်္လာ");
  });

  it("generates complete 120-year Vimshottari Dasa timeline", () => {
    // Test with Moon at 45° (Rohini, ruled by Moon - 10 years)
    const dasa = calculateVimshottariDasa(45.0, 1995, 5, 15);
    expect(dasa.balance.rulingLordNameMy).toBe("တနင်္လာ");
    expect(dasa.timeline.length).toBe(9);

    // Sum of remaining balance + subsequent 8 periods equals 120 minus elapsed birth balance
    const totalRemainingTimeline = dasa.timeline.reduce((sum, d) => sum + d.durationYears, 0);
    expect(totalRemainingTimeline).toBeGreaterThan(110);
    expect(totalRemainingTimeline).toBeLessThanOrEqual(120);

    // Check that every Mahadasha has 9 Antardasas
    for (const period of dasa.timeline) {
      expect(period.antardasas.length).toBe(9);
    }
  });

  it("computes full horoscope successfully", () => {
    const result = calculateHoroscope({
      year: 1995,
      month: 5,
      day: 15,
      hour: 8,
      minute: 30,
      second: 0,
      name: "မောင်မောင်",
      gender: "male",
      cityName: "YANGON",
      latitude: 16.8661,
      longitude: 96.1951,
      timezoneOffset: 6.5,
    });

    expect(result.planets.length).toBe(9);
    expect(result.houses.length).toBe(12);
    expect(result.lagna).toBeDefined();
    expect(result.lagna.nameMy).toBe("လဂ်");
    expect(result.ayanamsha).toBeGreaterThan(0);
    expect(result.myanmarYear).toBe(1357);
    // 1357 ME is 6-remainder. Monday is Marana (မရဏ)
    expect(result.mahabote).toBe("မရဏ");
    expect(result.dayLordNameMy).toBe("တနင်္လာ");

    // Check all planets have valid degrees [0, 360)
    for (const p of result.planets) {
      expect(p.totalDegree).toBeGreaterThanOrEqual(0);
      expect(p.totalDegree).toBeLessThan(360);
      expect(p.signIndex).toBeGreaterThanOrEqual(0);
      expect(p.signIndex).toBeLessThan(12);
    }
  });

  it("calculates traditional Mahabote across different year remainders", async () => {
    const { calculateMahabote } = await import("../lib/core/astrology");
    // 1357 ME = 6-remainder
    expect(calculateMahabote(1357, 0)).toBe("သိုက်");   // Sunday (1)
    expect(calculateMahabote(1357, 1)).toBe("မရဏ");   // Monday (2)
    expect(calculateMahabote(1357, 2)).toBe("အဓိပတိ"); // Tuesday (3)
    expect(calculateMahabote(1357, 3)).toBe("ရာဇ");    // Wednesday (4)
    expect(calculateMahabote(1357, 4)).toBe("အထွန်း");  // Thursday (5)
    expect(calculateMahabote(1357, 5)).toBe("ဘင်္ဂ");    // Friday (6)
    expect(calculateMahabote(1357, 6)).toBe("ပုတိ");    // Saturday (7)

    // 1352 ME = 1-remainder
    expect(calculateMahabote(1352, 0)).toBe("ဘင်္ဂ");    // Sunday starts at Binga
    expect(calculateMahabote(1352, 1)).toBe("ပုတိ");    // Monday at Puti
  });
});
