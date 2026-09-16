/**
 * City Search and Geolocation Lookup Services.
 */

import rawCities from "./cities.json";

export interface City {
  id: string;
  name: string;
  nameMy: string;
  altName?: string;
  stateRegion?: string;
  district?: string;
  country: string;
  lat: number;
  latDeg: number;
  latMin: number;
  latDir: "N" | "S";
  lon: number;
  lonDeg: number;
  lonMin: number;
  lonDir: "E" | "W";
  tzOffset: number;
  isMyanmar: boolean;
}

export const CITIES: City[] = rawCities as City[];

/**
 * Searches cities by query matching English name, Myanmar name, alternate name,
 * state/region, district, or Country with smart relevance scoring.
 */
export function searchCities(query: string, limit = 20): City[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    // Return top Myanmar cities first by default
    return CITIES.slice(0, limit);
  }

  interface ScoredCity {
    city: City;
    score: number;
  }

  const scored: ScoredCity[] = [];

  for (const city of CITIES) {
    const name = city.name.toLowerCase();
    const alt = (city.altName || "").toLowerCase();
    const nameMy = city.nameMy || "";
    const state = (city.stateRegion || "").toLowerCase();
    const district = (city.district || "").toLowerCase();
    const country = city.country.toLowerCase();

    let score = 0;

    if (name === trimmed || nameMy === trimmed) {
      score = 100;
    } else if (name.startsWith(trimmed) || alt.startsWith(trimmed)) {
      score = 80;
    } else if (name.includes(trimmed) || alt.includes(trimmed) || nameMy.includes(trimmed)) {
      score = 60;
    } else if (state.includes(trimmed) || district.includes(trimmed)) {
      score = 40;
    } else if (country.includes(trimmed)) {
      score = 20;
    }

    if (score > 0) {
      if (city.isMyanmar) score += 5; // Boost domestic Myanmar towns slightly
      scored.push({ city, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.city);
}

/**
 * Finds the nearest city from geographic coordinates using the Haversine formula.
 */
export function findNearestCity(lat: number, lon: number): City | null {
  if (CITIES.length === 0) return null;

  const R = 6371; // Earth's radius in kilometers
  const toRad = (d: number) => (d * Math.PI) / 180;

  let nearestCity: City | null = null;
  let minDistance = Infinity;

  const phi1 = toRad(lat);
  const lambda1 = toRad(lon);

  for (const city of CITIES) {
    const phi2 = toRad(city.lat);
    const lambda2 = toRad(city.lon);
    const deltaPhi = phi2 - phi1;
    const deltaLambda = lambda2 - lambda1;

    const a =
      Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
      Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    if (distance < minDistance) {
      minDistance = distance;
      nearestCity = city;
    }
  }

  return nearestCity;
}

/**
 * Returns the default city (Yangon).
 */
export function getDefaultCity(): City {
  return (
    CITIES.find((c) => c.name.toUpperCase() === "YANGON") ||
    CITIES[0] || {
      id: "city-default",
      name: "Yangon",
      nameMy: "ရန်ကုန်",
      country: "Myanmar",
      lat: 16.8661,
      latDeg: 16,
      latMin: 52,
      latDir: "N",
      lon: 96.1951,
      lonDeg: 96,
      lonMin: 12,
      lonDir: "E",
      tzOffset: 6.5,
      isMyanmar: true,
    }
  );
}

/**
 * Looks up a city by its unique ID.
 */
export function getCityById(id: string): City | undefined {
  return CITIES.find((c) => c.id === id);
}
