/**
 * Constants for Surya Siddhanta astronomy and Myanmar astrological terminology.
 */

// Surya Siddhanta Mahayuga cycle constants
export const SAVANA_DAYS_PER_MAHAYUGA = 1577917828; // Civil days in 4,320,000 solar years
export const LUNAR_MONTHS_PER_MAHAYUGA = 1603000080; // Lunar synodic months
export const SOLAR_YEARS_PER_MAHAYUGA = 4320000; // Solar sidereal years
export const ADHI_MASA_PER_MAHAYUGA = 25082252; // Intercalary months
export const KSHAYA_DAYS_PER_MAHAYUGA = 25082252; // Omitted lunar days

// Astronomical constants
export const OBLIQUITY_OF_ECLIPTIC = 23.45; // Degrees
export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;

// The 12 Zodiac Signs (ရာသီ ၁၂ ပါး)
export const ZODIAC_SIGNS = [
  { index: 0, nameEn: "Aries", nameMy: "မိဿ", rulerId: 3, symbol: "♈" },
  { index: 1, nameEn: "Taurus", nameMy: "ပြိဿ", rulerId: 6, symbol: "♉" },
  { index: 2, nameEn: "Gemini", nameMy: "မေထုန်", rulerId: 4, symbol: "♊" },
  { index: 3, nameEn: "Cancer", nameMy: "ကရကဋ်", rulerId: 2, symbol: "♋" },
  { index: 4, nameEn: "Leo", nameMy: "သိဟ်", rulerId: 1, symbol: "♌" },
  { index: 5, nameEn: "Virgo", nameMy: "ကန်", rulerId: 4, symbol: "♍" },
  { index: 6, nameEn: "Libra", nameMy: "တူ", rulerId: 6, symbol: "♎" },
  { index: 7, nameEn: "Scorpio", nameMy: "ဗြိစ္ဆာ", rulerId: 3, symbol: "♏" },
  { index: 8, nameEn: "Sagittarius", nameMy: "ဓနု", rulerId: 5, symbol: "♐" },
  { index: 9, nameEn: "Capricorn", nameMy: "မကာရ", rulerId: 7, symbol: "♑" },
  { index: 10, nameEn: "Aquarius", nameMy: "ကုမ်", rulerId: 7, symbol: "♒" },
  { index: 11, nameEn: "Pisces", nameMy: "မိန်", rulerId: 5, symbol: "♓" },
] as const;

// The 9 Astrological Planets (နဝဂြိုဟ်)
export const PLANETS = [
  { id: 1, nameEn: "Sun", nameMy: "တနင်္ဂနွေ", symbol: "၁", weekday: 0 },
  { id: 2, nameEn: "Moon", nameMy: "တနင်္လာ", symbol: "၂", weekday: 1 },
  { id: 3, nameEn: "Mars", nameMy: "အင်္ဂါ", symbol: "၃", weekday: 2 },
  { id: 4, nameEn: "Mercury", nameMy: "ဗုဒ္ဓဟူး", symbol: "၄", weekday: 3 },
  { id: 5, nameEn: "Jupiter", nameMy: "ကြာသပတေး", symbol: "၅", weekday: 4 },
  { id: 6, nameEn: "Venus", nameMy: "သောကြာ", symbol: "၆", weekday: 5 },
  { id: 7, nameEn: "Saturn", nameMy: "စနေ", symbol: "၀", weekday: 6 },
  { id: 8, nameEn: "Rahu", nameMy: "ရာဟု", symbol: "၇", weekday: 3.5 },
  { id: 9, nameEn: "Ketu", nameMy: "ကိတ်", symbol: "၈", weekday: -1 },
] as const;

// Vimshottari Dasa Planetary Lord Sequence and Durations (Years)
export const VIMSHOTTARI_DASA_LORDS = [
  { id: 9, nameEn: "Ketu", nameMy: "ကိတ်", years: 7 },
  { id: 6, nameEn: "Venus", nameMy: "သောကြာ", years: 20 },
  { id: 1, nameEn: "Sun", nameMy: "တနင်္ဂနွေ", years: 6 },
  { id: 2, nameEn: "Moon", nameMy: "တနင်္လာ", years: 10 },
  { id: 3, nameEn: "Mars", nameMy: "အင်္ဂါ", years: 7 },
  { id: 8, nameEn: "Rahu", nameMy: "ရာဟု", years: 18 },
  { id: 5, nameEn: "Jupiter", nameMy: "ကြာသပတေး", years: 16 },
  { id: 7, nameEn: "Saturn", nameMy: "စနေ", years: 19 },
  { id: 4, nameEn: "Mercury", nameMy: "ဗုဒ္ဓဟူး", years: 17 },
] as const;

// 27 Nakshatras (နက္ခတ် ၂၇ လုံး)
export const NAKSHATRAS = [
  { index: 1, nameEn: "Ashwini", nameMy: "အသဝဏီ", lordId: 9, lordMy: "ကိတ်" },
  { index: 2, nameEn: "Bharani", nameMy: "ဘရဏီ", lordId: 6, lordMy: "သောကြာ" },
  { index: 3, nameEn: "Krittika", nameMy: "ကြတ္တိကာ", lordId: 1, lordMy: "တနင်္ဂနွေ" },
  { index: 4, nameEn: "Rohini", nameMy: "ရောဟိဏီ", lordId: 2, lordMy: "တနင်္လာ" },
  { index: 5, nameEn: "Mrigashira", nameMy: "မိဂသီ", lordId: 3, lordMy: "အင်္ဂါ" },
  { index: 6, nameEn: "Ardra", nameMy: "အဒြ", lordId: 8, lordMy: "ရာဟု" },
  { index: 7, nameEn: "Punarvasu", nameMy: "ပုဏ္ဏဖုသု", lordId: 5, lordMy: "ကြာသပတေး" },
  { index: 8, nameEn: "Pushya", nameMy: "ဖုသျှ", lordId: 7, lordMy: "စနေ" },
  { index: 9, nameEn: "Ashlesha", nameMy: "အာသလိဿ", lordId: 4, lordMy: "ဗုဒ္ဓဟူး" },
  { index: 10, nameEn: "Magha", nameMy: "မာဃ", lordId: 9, lordMy: "ကိတ်" },
  { index: 11, nameEn: "Purva Phalguni", nameMy: "ပြပ္ပဖလဂုဏီ", lordId: 6, lordMy: "သောကြာ" },
  { index: 12, nameEn: "Uttara Phalguni", nameMy: "ဥတ္တရဖလဂုဏီ", lordId: 1, lordMy: "တနင်္ဂနွေ" },
  { index: 13, nameEn: "Hasta", nameMy: "ဟဿတ", lordId: 2, lordMy: "တနင်္လာ" },
  { index: 14, nameEn: "Chitra", nameMy: "စိတြ", lordId: 3, lordMy: "အင်္ဂါ" },
  { index: 15, nameEn: "Swati", nameMy: "သွာတိ", lordId: 8, lordMy: "ရာဟု" },
  { index: 16, nameEn: "Vishakha", nameMy: "ဝိသာခါ", lordId: 5, lordMy: "ကြာသပတေး" },
  { index: 17, nameEn: "Anuradha", nameMy: "အနုရာဓ", lordId: 7, lordMy: "စနေ" },
  { index: 18, nameEn: "Jyeshtha", nameMy: "ဇေဋ္ဌ", lordId: 4, lordMy: "ဗုဒ္ဓဟူး" },
  { index: 19, nameEn: "Mula", nameMy: "မူလ", lordId: 9, lordMy: "ကိတ်" },
  { index: 20, nameEn: "Purva Ashadha", nameMy: "ပြပ္ပာသဠ်", lordId: 6, lordMy: "သောကြာ" },
  { index: 21, nameEn: "Uttara Ashadha", nameMy: "ဥတ္တရာသဠ်", lordId: 1, lordMy: "တနင်္ဂနွေ" },
  { index: 22, nameEn: "Shravana", nameMy: "သရဝဏ်", lordId: 2, lordMy: "တနင်္လာ" },
  { index: 23, nameEn: "Dhanishta", nameMy: "ဓနသိဒ္ဓ", lordId: 3, lordMy: "အင်္ဂါ" },
  { index: 24, nameEn: "Shatabhisha", nameMy: "သတ္တဘိသျှ", lordId: 8, lordMy: "ရာဟု" },
  { index: 25, nameEn: "Purva Bhadrapada", nameMy: "ပြပ္ပဘဒြပိုဒ်", lordId: 5, lordMy: "ကြာသပတေး" },
  { index: 26, nameEn: "Uttara Bhadrapada", nameMy: "ဥတ္တရဘဒြပိုဒ်", lordId: 7, lordMy: "စနေ" },
  { index: 27, nameEn: "Revati", nameMy: "ရေဝတီ", lordId: 4, lordMy: "ဗုဒ္ဓဟူး" },
] as const;

// Standard Calendar Weekday Names (matching JS Date.getDay(): 0 = Sun, 1 = Mon, ..., 6 = Sat)
export const WEEKDAYS = [
  { index: 0, nameEn: "Sunday", nameMy: "တနင်္ဂနွေ", lord: "တနင်္ဂနွေ" },
  { index: 1, nameEn: "Monday", nameMy: "တနင်္လာ", lord: "တနင်္လာ" },
  { index: 2, nameEn: "Tuesday", nameMy: "အင်္ဂါ", lord: "အင်္ဂါ" },
  { index: 3, nameEn: "Wednesday", nameMy: "ဗုဒ္ဓဟူး", lord: "ဗုဒ္ဓဟူး" },
  { index: 4, nameEn: "Thursday", nameMy: "ကြာသပတေး", lord: "ကြာသပတေး" },
  { index: 5, nameEn: "Friday", nameMy: "သောကြာ", lord: "သောကြာ" },
  { index: 6, nameEn: "Saturday", nameMy: "စနေ", lord: "စနေ" },
] as const;

// Myanmar Mahabote Houses (မဟာဘုတ် ၇ ဌာန ဥဿာစိန် စဉ်ဆက်)
export const MAHABOTE_HOUSES = [
  "ဘင်္ဂ",
  "ပုတိ",
  "သိုက်",
  "မရဏ",
  "အဓိပတိ",
  "ရာဇ",
  "အထွန်း",
] as const;
