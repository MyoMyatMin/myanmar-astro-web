/**
 * TypeScript definitions for Myanmar Astronomy & Horoscope calculations.
 */

export interface AstroInput {
  /** CE Year (e.g. 1995) */
  year: number;
  /** Month (1 - 12) */
  month: number;
  /** Day (1 - 31) */
  day: number;
  /** Hour (0 - 23) */
  hour: number;
  /** Minute (0 - 59) */
  minute: number;
  /** Second (0 - 59, default 0) */
  second?: number;
  /** Subject Name (optional) */
  name?: string;
  /** Subject Gender: 'male' | 'female' */
  gender?: 'male' | 'female';
  /** City or location name */
  cityName?: string;
  /** Latitude in decimal degrees (positive North, negative South) */
  latitude: number;
  /** Longitude in decimal degrees (positive East, negative West) */
  longitude: number;
  /** Timezone offset in hours (e.g. +6.5 for Myanmar Standard Time) */
  timezoneOffset: number;
}

export interface DegreeMinuteSecond {
  degrees: number;
  minutes: number;
  seconds: number;
  formatted: string;
}

export interface VargaPosition {
  division: number; // e.g. 9 for Navamsa, 10 for Dashamsa
  divisionNumber: number; // 1 to division
  signIndex: number; // 0 to 11
  signNameEn: string;
  signNameMy: string;
  lordMy: string;
}

export interface PlanetPosition {
  /** Numeric ID: 1: Sun, 2: Moon, 3: Mars, 4: Mercury, 5: Jupiter, 6: Venus, 7: Saturn, 8: Rahu, 9: Ketu, 0: Lagna */
  id: number;
  nameEn: string;
  nameMy: string;
  symbol: string;
  /** Sign index: 0 = Aries (မိဿ) to 11 = Pisces (မိန်) */
  signIndex: number;
  signNameEn: string;
  signNameMy: string;
  /** Degree within sign (0° to 29.999°) */
  degreeInSign: number;
  /** Total ecliptic longitude (0° to 359.999°) */
  totalDegree: number;
  dms: DegreeMinuteSecond;
  /** True if retrograde (သွားလမ်းနောက်ပြန်) */
  isRetrograde: boolean;
  /** Declination in degrees */
  declination: number;
  /** Nakshatra number (1 - 27) */
  nakshatraIndex: number;
  nakshatraNameMy: string;
  /** Pada (1 - 4) */
  pada: number;
  /** Decanate / Drekkana (တြင်း): 1, 2, or 3 */
  drekkana: number;
  drekkanaLordMy: string;
  /** Hora / Hawrat (ဟောရတ်): 1 or 2 */
  horaLordMy: string;
  /** D9 / Navamsa (နဝင်း) */
  navamsa?: VargaPosition;
  /** D10 / Dashamsa (ဒသမင်း - Career & Profession) */
  dashamsa?: VargaPosition;
  /** D7 / Saptamsa (သတ္တမင်း - Children & Family) */
  saptamsa?: VargaPosition;
  /** D12 / Dwadashamsa (ဒွာဒသမင်း - Parents & Heritage) */
  dwadashamsa?: VargaPosition;
}

export interface PratyantardasaPeriod {
  subLordId: number;
  subLordNameEn: string;
  subLordNameMy: string;
  startDate: string;
  endDate: string;
  durationDays: number;
}

export interface AntardasaPeriod {
  subLordId: number;
  subLordNameEn: string;
  subLordNameMy: string;
  startDate: string;
  endDate: string;
  durationMonths: number;
  pratyantardasas?: PratyantardasaPeriod[];
}

export interface DasaPeriod {
  lordId: number;
  lordNameEn: string;
  lordNameMy: string;
  durationYears: number;
  startDate: string;
  endDate: string;
  startAge: number;
  endAge: number;
  antardasas: AntardasaPeriod[];
}

export interface DasaBalance {
  rulingLordId: number;
  rulingLordNameEn: string;
  rulingLordNameMy: string;
  years: number;
  months: number;
  days: number;
}

export interface HouseCusp {
  houseNumber: number; // 1 to 12
  signIndex: number;
  degreeInSign: number;
  totalDegree: number;
  occupantPlanetIds: number[];
}

export interface HoroscopeResult {
  input: AstroInput;
  julianDay: number;
  kaliYear: number;
  ahargana: number;
  tithi: number;
  tithiNameMy: string;
  weekdayIndex: number; // 0 = Saturday, 1 = Sunday, ..., 6 = Friday
  weekdayNameEn: string;
  weekdayNameMy: string;
  ayanamsha: number;
  ayanamshaDms: DegreeMinuteSecond;
  localSiderealTime: number; // in degrees
  myanmarYear: number;
  mahabote: string;
  dayLordNameMy: string;
  lagna: PlanetPosition;
  planets: PlanetPosition[];
  houses: HouseCusp[];
  dasaBalance: DasaBalance;
  dasaTimeline: DasaPeriod[];
  currentDasaLord?: DasaPeriod;
  currentAntardasa?: AntardasaPeriod;
  currentPratyantardasa?: PratyantardasaPeriod;
}
