/**
 * Standard Myanmar Unicode Astrological Terminology Dictionary.
 * Mapped from the legacy Win-Innwa encoding used in the 2002 VB6 source.
 */

export interface TermDefinition {
  unicode: string;
  legacyWinInnwa?: string;
  pali?: string;
  english: string;
  description?: string;
}

export const ASTRO_DICTIONARY: Record<string, TermDefinition> = {
  // General & Form
  horoscope: {
    unicode: "ဇာတာတော်",
    legacyWinInnwa: "Zmwmawm",
    english: "Horoscope / Birth Chart",
    description: "မွေးဖွားချိန်အလိုက် ဂြိုဟ်နက္ခတ်တို့၏ တည်နေရာဇယား",
  },
  birthTime: {
    unicode: "မွေးဖွားချိန်",
    legacyWinInnwa: "arG;zGm;csdef",
    english: "Birth Time",
  },
  horaHour: {
    unicode: "ဟုရားနာရီ",
    legacyWinInnwa: "[k;&&m;em&&D",
    english: "Horary Time / Sidereal Hour",
  },
  genderMale: {
    unicode: "ကျား",
    legacyWinInnwa: "usm;",
    english: "Male",
  },
  genderFemale: {
    unicode: "မ",
    legacyWinInnwa: "r",
    english: "Female",
  },
  son: {
    unicode: "သား",
    legacyWinInnwa: "om;",
    english: "Son / Male native",
  },
  daughter: {
    unicode: "သမီး",
    legacyWinInnwa: "orD;",
    english: "Daughter / Female native",
  },

  // Cardinal Directions
  north: {
    unicode: "မြောက်",
    legacyWinInnwa: "aNrmuf",
    english: "North",
  },
  south: {
    unicode: "တောင်",
    legacyWinInnwa: "awmif",
    english: "South",
  },
  east: {
    unicode: "အရှေ့",
    legacyWinInnwa: "ta&&SU",
    english: "East",
  },
  west: {
    unicode: "အနောက်",
    legacyWinInnwa: "taemuf",
    english: "West",
  },

  // Astrological Elements
  ahargana: {
    unicode: "ဟရဂိုဏ်း",
    pali: "Ahargana",
    english: "Elapsed Savana Civil Days from Kali Yuga Epoch",
    description: "ကလိယုဂ်စတင်ချိန်မှ ကုန်လွန်ခဲ့သော နေထွက်မှနေထွက် နေ့ရက်ပေါင်း",
  },
  tithi: {
    unicode: "တိထီ",
    pali: "Tithi",
    english: "Lunar Day (1/30th of synodic month)",
    description: "လနှင့်နေ ၁၂ ဒီဂရီကွာဟမှုတိုင်းအတွက် သတ်မှတ်သော တိထီတစ်လုံး",
  },
  ayanamsha: {
    unicode: "အယနံသ",
    pali: "Ayanamsha",
    english: "Precession of the Equinoxes",
  },
  lagna: {
    unicode: "လဂ်",
    legacyWinInnwa: "v*f",
    pali: "Lagna",
    english: "Ascendant / Rising Sign",
    description: "မွေးဖွားချိန်တွင် အရှေ့မိုးကုတ်စက်ဝိုင်း၌ ပေါ်ထွက်နေသော ရာသီအမှတ်",
  },
  retrograde: {
    unicode: "ဝကြ (နောက်ပြန်)",
    legacyWinInnwa: "0Bu",
    pali: "Vakra",
    english: "Retrograde Motion",
  },
  mahabote: {
    unicode: "မဟာဘုတ်",
    english: "Mahabote (Myanmar 7-Day Planetary Oracle)",
  },
  vimshottariDasa: {
    unicode: "ဝိံသောတ္တရီ ဒဿာ",
    pali: "Vimshottari Dasha",
    english: "120-Year Planetary Lifecycle Period",
  },
  antardasa: {
    unicode: "ဘုတ် (အန္တရဒဿာ)",
    pali: "Antardasha / Bhukti",
    english: "Sub-period within a Mahadasha",
  },
  drekkana: {
    unicode: "တြင်း",
    pali: "Drekkana / Decanate",
    english: "One-third division of a zodiac sign (10°)",
  },
  hora: {
    unicode: "ဟောရတ်",
    pali: "Hora",
    english: "Half-sign division (15°)",
  },
  navamsa: {
    unicode: "နဝင်း",
    pali: "Navamsha",
    english: "One-ninth division of a zodiac sign (3°20')",
  },
};
