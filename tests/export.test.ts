import { describe, it, expect } from "vitest";
import {
  calculateHoroscope,
  calculateNavamsa,
  calculateDashamsa,
  calculateSaptamsa,
  calculateDwadashamsa,
  exportHoroscopeToMarkdown,
  exportHoroscopeToJson,
  PROMPT_CATEGORY_LABELS,
  LlmPromptCategory,
} from "../lib/core";

describe("Divisional Charts (Vargas) Calculations", () => {
  it("computes D9 Navamsa accurately according to classical rules", () => {
    // Fire sign: Aries (0)
    // 0° to 3°20': Navamsa 1 -> Aries (0)
    const nav1 = calculateNavamsa(0, 1.5);
    expect(nav1.divisionNumber).toBe(1);
    expect(nav1.signIndex).toBe(0);
    expect(nav1.signNameMy).toBe("မိဿ");

    // Aries 28° -> part 8 -> Navamsa 9 -> (0+8)%12 = 8 (Sagittarius / ဓနု)
    const nav9 = calculateNavamsa(0, 28.5);
    expect(nav9.divisionNumber).toBe(9);
    expect(nav9.signIndex).toBe(8);
    expect(nav9.signNameMy).toBe("ဓနု");

    // Earth sign: Taurus (1) starts at Capricorn (9)
    // Taurus 1° -> Navamsa 1 -> Capricorn (9 / မကာရ)
    const navEarth = calculateNavamsa(1, 1.0);
    expect(navEarth.signIndex).toBe(9);
    expect(navEarth.signNameMy).toBe("မကာရ");

    // Air sign: Gemini (2) starts at Libra (6)
    const navAir = calculateNavamsa(2, 0.5);
    expect(navAir.signIndex).toBe(6);
    expect(navAir.signNameMy).toBe("တူ");

    // Water sign: Cancer (3) starts at Cancer (3)
    const navWater = calculateNavamsa(3, 0.5);
    expect(navWater.signIndex).toBe(3);
    expect(navWater.signNameMy).toBe("ကရကဋ်");
  });

  it("computes D10 Dashamsa accurately", () => {
    // Odd sign: Aries (0) starts from Aries (0)
    // 0° - 3° -> Aries
    const d10_1 = calculateDashamsa(0, 1.5);
    expect(d10_1.divisionNumber).toBe(1);
    expect(d10_1.signIndex).toBe(0);

    // Even sign: Taurus (1) starts from 9th sign from it -> (1+8)%12 = 9 (Capricorn)
    const d10_even = calculateDashamsa(1, 1.5);
    expect(d10_even.signIndex).toBe(9);
  });

  it("computes D7 Saptamsa and D12 Dwadashamsa", () => {
    const d7 = calculateSaptamsa(0, 2.0);
    expect(d7.division).toBe(7);
    expect(d7.divisionNumber).toBe(1);

    const d12 = calculateDwadashamsa(0, 1.0);
    expect(d12.division).toBe(12);
    expect(d12.divisionNumber).toBe(1);
  });
});

describe("Vimshottari Pratyantardasha & Active Periods", () => {
  it("generates 9 Pratyantardashas for each Antardasha with valid dates", () => {
    const result = calculateHoroscope({
      year: 1995,
      month: 5,
      day: 15,
      hour: 8,
      minute: 30,
      second: 0,
      latitude: 16.7833,
      longitude: 96.1667,
      timezoneOffset: 6.5,
    });

    const firstMahadasha = result.dasaTimeline[0];
    expect(firstMahadasha.antardasas.length).toBe(9);

    const firstAntardasha = firstMahadasha.antardasas[0];
    expect(firstAntardasha.pratyantardasas).toBeDefined();
    expect(firstAntardasha.pratyantardasas!.length).toBe(9);

    // Verify Pratyantardasa structure
    const p1 = firstAntardasha.pratyantardasas![0];
    expect(p1.subLordNameMy).toBeTruthy();
    expect(p1.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(p1.endDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(p1.durationDays).toBeGreaterThan(0);

    // Verify active periods exist for a 1995 native in 2026
    expect(result.currentDasaLord).toBeDefined();
    expect(result.currentAntardasa).toBeDefined();
    expect(result.currentPratyantardasa).toBeDefined();
  });
});

describe("High-Precision LLM Exporter (Markdown & JSON)", () => {
  const result = calculateHoroscope({
    year: 1995,
    month: 5,
    day: 15,
    hour: 8,
    minute: 30,
    second: 0,
    name: "မောင်မောင်",
    gender: "male",
    cityName: "Yangon (ရန်ကုန်)",
    latitude: 16.7833,
    longitude: 96.1667,
    timezoneOffset: 6.5,
  });

  it("exports comprehensive Markdown with zero precision loss", () => {
    const md = exportHoroscopeToMarkdown(result, {
      category: "comprehensive",
      nativeName: "မောင်မောင်",
      gender: "male",
      cityName: "Yangon (ရန်ကုန်)",
    });

    // Contains headers and subject details
    expect(md).toContain("MYANMAR ASTRONOMICAL HOROSCOPE");
    expect(md).toContain("မောင်မောင်");
    expect(md).toContain("Yangon (ရန်ကုန်)");
    expect(md).toContain("16.7833°");
    expect(md).toContain("96.1667°");

    // Contains Myanmar calendar metrics
    expect(md).toContain("မြန်မာသက္ကရာဇ်");
    expect(md).toContain("မဟာဘုတ်");
    expect(md).toContain("တိထီ");
    expect(md).toContain("အဟာဂဏ်");

    // Contains all 9 planets + Lagna in D1 table
    expect(md).toContain("လဂ်");
    expect(md).toContain("တနင်္ဂနွေ");
    expect(md).toContain("တနင်္လာ");
    expect(md).toContain("အင်္ဂါ");
    expect(md).toContain("ဗုဒ္ဓဟူး");
    expect(md).toContain("ကြာသပတေး");
    expect(md).toContain("သောကြာ");
    expect(md).toContain("စနေ");
    expect(md).toContain("ရာဟု");
    expect(md).toContain("ကိတ်");

    // Contains D9 Navamsa and D10 Dashamsa
    expect(md).toContain("D9 နဝင်း");
    expect(md).toContain("D10 ဒသမင်း");

    // Contains Dasa timeline and active periods
    expect(md).toContain("ဝိံသောတ္တရီ ဒသာ");
    expect(md).toContain("မဟာဒသာ");
    expect(md).toContain("အန္တရဒသာ");
    expect(md).toContain("ပြတျန္တရဒသာ");
    expect(md).toContain("[ACTIVE / လက်ရှိ]");

    // Contains AI prompt instructions
    expect(md).toContain("Instructions for AI Astrologer");
  });

  it("supports all 5 prompt categories", () => {
    const categories: LlmPromptCategory[] = [
      "comprehensive",
      "timing_transits",
      "career_wealth",
      "marriage_love",
      "health_remedy",
    ];

    for (const cat of categories) {
      const md = exportHoroscopeToMarkdown(result, { category: cat });
      expect(md.length).toBeGreaterThan(1000);
      expect(PROMPT_CATEGORY_LABELS[cat]).toBeDefined();
    }
  });

  it("exports valid, complete JSON payload", () => {
    const jsonStr = exportHoroscopeToJson(result, {
      nativeName: "မောင်မောင်",
    });

    const parsed = JSON.parse(jsonStr);
    expect(parsed.native.name).toBe("မောင်မောင်");
    expect(parsed.calendar.myanmarYear).toBe(result.myanmarYear);
    expect(parsed.planets.length).toBe(9);
    expect(parsed.lagna.id).toBe(0);
    expect(parsed.lagna.navamsa).toBeDefined();
    expect(parsed.dasa.timeline.length).toBe(9);
  });
});
