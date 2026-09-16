import { describe, it, expect } from "vitest";
import {
  CITIES,
  searchCities,
  findNearestCity,
  getDefaultCity,
  ASTRO_DICTIONARY,
} from "../lib/data";

describe("Phase 2: Geographic & Unicode Dictionary Assets", () => {
  it("loads 1,000+ cities from cities.json", () => {
    expect(CITIES.length).toBeGreaterThanOrEqual(1000);
  });

  it("contains all 330 official Myanmar townships including Kyauktaw", () => {
    const mmTownships = CITIES.filter((c) => c.isMyanmar);
    expect(mmTownships.length).toBeGreaterThanOrEqual(330);

    const kyauktaw = CITIES.find((c) => c.name.toLowerCase() === "kyauktaw");
    expect(kyauktaw).toBeDefined();
    expect(kyauktaw?.nameMy).toBe("ကျောက်တော်");
    expect(kyauktaw?.stateRegion).toBe("Rakhine");
    expect(kyauktaw?.country).toBe("Myanmar");
    expect(kyauktaw?.tzOffset).toBe(6.5);
  });

  it("contains correctly configured key Myanmar cities", () => {
    const yangon = CITIES.find((c) => c.name.toLowerCase() === "yangon");
    expect(yangon).toBeDefined();
    expect(yangon?.nameMy).toBe("ရန်ကုန်");
    expect(yangon?.country).toBe("Myanmar");
    expect(yangon?.tzOffset).toBe(6.5);
    expect(yangon?.latDir).toBe("N");
    expect(yangon?.lonDir).toBe("E");

    const mandalay = CITIES.find((c) => c.name.toLowerCase() === "mandalay");
    expect(mandalay).toBeDefined();
    expect(mandalay?.nameMy).toBe("မန္တလေး");
    expect(mandalay?.tzOffset).toBe(6.5);
  });

  it("searches cities by English and Myanmar names", () => {
    const enResults = searchCities("mandalay");
    expect(enResults.length).toBeGreaterThan(0);
    expect(enResults[0].name.toLowerCase()).toBe("mandalay");

    const myResults = searchCities("ရန်ကုန်");
    expect(myResults.length).toBeGreaterThan(0);
    expect(myResults[0].nameMy).toBe("ရန်ကုန်");

    const countryResults = searchCities("Japan");
    expect(countryResults.some((c) => c.country.toLowerCase() === "japan")).toBe(true);
  });

  it("finds the nearest city via Haversine distance", () => {
    // Exact Yangon coordinates (16.7833, 96.1667)
    const nearest = findNearestCity(16.7833, 96.1667);
    expect(nearest).toBeDefined();
    expect(nearest?.name.toLowerCase()).toBe("yangon");
  });

  it("provides Yangon as the default city", () => {
    const defaultCity = getDefaultCity();
    expect(defaultCity.name.toLowerCase()).toBe("yangon");
    expect(defaultCity.tzOffset).toBe(6.5);
  });

  it("contains essential astrological terms in Unicode", () => {
    expect(ASTRO_DICTIONARY.horoscope.unicode).toBe("ဇာတာတော်");
    expect(ASTRO_DICTIONARY.ahargana.unicode).toBe("ဟရဂိုဏ်း");
    expect(ASTRO_DICTIONARY.tithi.unicode).toBe("တိထီ");
    expect(ASTRO_DICTIONARY.lagna.unicode).toBe("လဂ်");
    expect(ASTRO_DICTIONARY.vimshottariDasa.unicode).toBe("ဝိံသောတ္တရီ ဒဿာ");
  });
});
