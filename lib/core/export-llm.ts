/**
 * High-Precision LLM Export Engine (Markdown & JSON)
 * Formats complete astrological and astronomical calculation results into token-efficient,
 * lossless Markdown and JSON structures optimized for Large Language Models (ChatGPT, Claude, Gemini, DeepSeek).
 */

import { HoroscopeResult, PlanetPosition } from "./types";

export type LlmPromptCategory =
  | "comprehensive"
  | "timing_transits"
  | "career_wealth"
  | "marriage_love"
  | "health_remedy";

export interface LlmExportOptions {
  category?: LlmPromptCategory;
  nativeName?: string;
  gender?: "male" | "female";
  cityName?: string;
}

export const PROMPT_CATEGORY_LABELS: Record<
  LlmPromptCategory,
  { my: string; en: string; desc: string }
> = {
  comprehensive: {
    my: "အထွေထွေ ဘဝဇာတာဟောကိန်း အစုံ",
    en: "Comprehensive Life Reading",
    desc: "လဂ်ခွန်အား၊ ရာသီစက်နှင့် နဝင်းစက်၊ မဟာဘုတ်၊ ဒသာကာလများနှင့် ဘဝကံကြမ္မာ အလုံးစုံ",
  },
  timing_transits: {
    my: "လက်ရှိ ကာလနှင့် ၂၀၂၆–၂၀၃၁ ဂြိုဟ်အသွားအလာ",
    en: "Current Timing & 2026–2031 Transits",
    desc: "လက်ရှိ မဟာဒသာ/အန္တရဒသာ/ပြတျန္တရဒသာ နှင့် စနေ၊ ကြာသပတေး၊ ရာဟု/ကိတ် ဂြိုဟ်ဖြတ်သန်းမှုများ",
  },
  career_wealth: {
    my: "စီးပွားရေး၊ အလုပ်အကိုင် (D10) နှင့် ဓနဥစ္စာ",
    en: "Career, Business & Wealth (D10 Focus)",
    desc: "၁၀ တန့် ကံကြမ္မာ၊ D10 ဒသမင်း၊ ဓန/လာဘ အိမ်များနှင့် အလုပ်အကိုင် တိုးတက်မည့် အချိန်အခါ",
  },
  marriage_love: {
    my: "မေတ္တာရေး၊ အိမ်ထောင်ဘက် (D9) နှင့် ပေါင်းသင်းဆက်ဆံရေး",
    en: "Marriage, Spouse & Relationships (D9 Focus)",
    desc: "၇ တန့် အိမ်ထောင်ရေး၊ D9 နဝင်းဇာတာခွင်၊ အိမ်ထောင်ဘက် စရိုက်လက္ခဏာနှင့် မင်္ဂလာအချိန်",
  },
  health_remedy: {
    my: "ကျန်းမာရေး၊ ဘေးကင်းလုံခြုံမှုနှင့် မြန်မာ့ရိုးရာယတြာ",
    en: "Health, Longevity & Myanmar Remedies",
    desc: "၆ တန့်/၈ တန့် ကျန်းမာရေး၊ ဂြိုဟ်စီးဂြိုဟ်နင်းအညံ့နှင့် မဟာဘုတ် အခြေပြု ရိုးရာယတြာအစီအရင်များ",
  },
};

/**
 * Returns a tailored AI prompt instruction section based on chosen category.
 */
function getCategoryPromptText(
  category: LlmPromptCategory,
  nativeName: string,
  gender: string
): string {
  const subjectRef = `${nativeName} (${gender === "female" ? "ဇာတာရှင် မ" : "ဇာတာရှင် မောင်"})`;

  switch (category) {
    case "timing_transits":
      return `### 🎯 Astrological Analysis Focus: Current Period & 2026–2031 Transits (ကာလဒသာနှင့် ဂြိုဟ်အသွားအလာ)
Please provide an in-depth astrological analysis specifically focusing on the current timing and upcoming transit influences for **${subjectRef}**:
1. **Current Vimshottari Period Breakdown**:
   - Analyze the currently active **Mahadasha**, **Antardasha**, and **Pratyantardasha** lords listed below, their natal house placements, dignities, and relationship to the Lagna (Ascendant).
   - What specific themes and events are highlighted during this exact time window?
2. **Major Planetary Transits (Gochar) across 2026–2031**:
   - **Saturn (စနေ)** transit through Aquarius and Pisces: How does it aspect the natal Moon (Sade Sati check) and natal Lagna/10th house?
   - **Jupiter (ကြာသပတေး)** transit through Taurus, Gemini, and Cancer (exaltation): Which natal houses receive Guru's benefic drishti (aspects)?
   - **Rahu & Ketu (ရာဟု/ကိတ်)** transit axis: Major karmic shifts and lessons during this period.
3. **Key Windows of Opportunity & Caution**:
   - Identify the most favorable months in 2026–2028 for major decisions (career shifts, financial investments, travel, or relationship commitments).
   - Provide traditional Myanmar remedial suggestions (ယတြာ) to neutralize any malefic planetary friction.`;

    case "career_wealth":
      return `### 🎯 Astrological Analysis Focus: Career, Business & Wealth (D10 Dashamsa & 10th House)
Please provide an in-depth astrological analysis regarding professional life, finances, and vocation for **${subjectRef}**:
1. **Vocation & Professional Archetype (10th House & D10 Dashamsa)**:
   - Examine the 10th house cusp, sign lord, occupant planets, and aspects.
   - Cross-analyze with the **D10 Dashamsa (ဒသမင်း)** placements to reveal the native's true vocational strengths (e.g. entrepreneurship, technology, governance, creative arts, trade).
2. **Wealth & Financial Accumulation (2nd, 5th, 9th, and 11th Houses + D2 Hora)**:
   - Analyze Dhana Bhavas (2nd house of accumulated wealth, 11th house of recurrent gains).
   - What are the native's financial tendencies, wealth retention capacity, and auspicious investment sectors?
3. **Career Milestones & Auspicious Timing**:
   - Correlate the current and upcoming Vimshottari Dasa periods with career progression.
   - When is the peak period for advancement, recognition, or launching new ventures?`;

    case "marriage_love":
      return `### 🎯 Astrological Analysis Focus: Marriage, Spouse & Relationships (D9 Navamsa & 7th House)
Please provide an in-depth astrological analysis regarding partnerships and marriage for **${subjectRef}**:
1. **7th House (Kalatra Bhava) & Relationship Dynamics**:
   - Analyze the 7th house sign, 7th lord placement, and aspects from benefic or malefic planets.
   - Evaluate Venus (for romance/spouse in male chart) and Jupiter (for partner/wisdom in female chart).
   - Check for Manglik / Kuja dosha or planetary tensions.
2. **Spouse Profile & Marital Harmony via D9 Navamsa (နဝင်း)**:
   - In Vedic and Myanmar astrology, the **D9 Navamsa** is the definitive chart for marriage and the inner soul.
   - Examine the Navamsa Lagna and the D9 placements of the 7th lord and Venus/Jupiter.
   - Describe the probable characteristics, temperament, background, and dynamic of the future spouse / life partner.
3. **Timing of Significant Relationship Milestones**:
   - Analyze current Dasa/Antardasa periods and upcoming Jupiter transits for favorable relationship timing or marriage windows.`;

    case "health_remedy":
      return `### 🎯 Astrological Analysis Focus: Health, Longevity & Myanmar Remedial Measures (ယတြာ)
Please provide a holistic health and traditional remedial reading for **${subjectRef}**:
1. **Constitutional Health & Vitality**:
   - Examine Lagna (Ascendant), Sun (vital force / အာယု), Moon (mind/emotional equilibrium), and the 6th/8th house rulers.
   - Identify bodily constitutions, sensitive organ systems, or vulnerabilities indicated by planetary afflictions.
2. **Cautionary Cycles**:
   - Check if current or upcoming Antardasas or Saturn/Rahu transits trigger Maraka (killer) or Dusthana (6/8/12) influences.
3. **Traditional Myanmar Astrological Remedies (မြန်မာ့ရိုးရာ ယတြာနှင့် အစီအရင်များ)**:
   - Based on the native's birth day of the week, Mahabote placement (မဟာဘုတ်), and ruling planetary periods:
     - Auspicious donations (နံသင့် အလှူအတန်း e.g., သစ်သီး၊ ပန်း၊ ရေချမ်း)
     - Beads/Mantra recitation (သက်စေ့ ပုတီးစိပ်ခြင်း / ပရိတ်တော်များ)
     - Favorable colors, directions, and gem recommendations.`;

    case "comprehensive":
    default:
      return `### 🎯 Astrological Analysis Focus: Comprehensive Life Reading (အလုံးစုံ ဇာတာတော် ဆန်းစစ်ချက်)
Please provide a complete, systematic, and deeply insightful astrological interpretation for **${subjectRef}** combining traditional **Myanmar Surya Siddhanta (သူရိယသိဒ္ဓန္တ)** astronomy and **Vedic Astrological Principles (ပရာသရ ဝေဒဗေဒင်)**:
1. **Lagna (Ascendant) & Core Personality**:
   - Analyze the physical demeanor, intellectual traits, and spiritual orientation driven by the Lagna sign, its lord, and occupant planets.
2. **Key Planetary Configurations & Yogas**:
   - Highlight prominent planetary yogas, exaltations (ဥစ်), debilitations (နိစ်), retrograde movements (ဝကြ), and mutual aspects.
3. **D9 Navamsa (နဝင်း) & Soul Destiny**:
   - Contrast D1 (physical reality) with D9 (inner soul, spouse, long-term fruit of life). Note any Vargottama planets.
4. **Myanmar Mahabote (မဟာဘုတ် ၇ ဌာန) Integration**:
   - Explain the influence of the native's birth house (${category}) and how the 7 planets seated in Binga, Puti, Thike, Marana, Adhipati, Raza, and Ahtun manifest in daily fortune.
5. **Vimshottari Dasa Trajectory & Current Focus**:
   - Analyze the native's life chapter under the active Mahadasha, Antardasha, and Pratyantardasha.
   - Forecast the key trends for the next 1–3 years.
6. **Remedial Guidance & Auspicious Practices (ရိုးရာယတြာနှင့် ဘဝလမ်းညွှန်)**:
   - Provide practical ethical, spiritual, and traditional Myanmar remedial guidance.`;
  }
}

/**
 * Formats a HoroscopeResult into a comprehensive, lossless Markdown document.
 */
export function exportHoroscopeToMarkdown(
  result: HoroscopeResult,
  options: LlmExportOptions = {}
): string {
  const {
    category = "comprehensive",
    nativeName = result.input.name || "ဇာတာရှင်",
    gender = result.input.gender || "male",
    cityName = result.input.cityName || "Yangon (ရန်ကုန်)",
  } = options;

  const {
    input,
    julianDay,
    kaliYear,
    ahargana,
    tithi,
    tithiNameMy,
    weekdayNameEn,
    weekdayNameMy,
    ayanamsha,
    ayanamshaDms,
    myanmarYear,
    mahabote,
    dayLordNameMy,
    lagna,
    planets,
    dasaBalance,
    dasaTimeline,
    currentDasaLord,
    currentAntardasa,
    currentPratyantardasa,
  } = result;

  const yearRemainder = ((myanmarYear % 7) + 7) % 7;
  const nowStr = new Date().toISOString().split("T")[0];

  const lines: string[] = [];

  // Header and AI System Guidance
  lines.push(`# 🌌 MYANMAR ASTRONOMICAL HOROSCOPE (သူရိယသိဒ္ဓန္တ ဇာတာတော်)`);
  lines.push(`> **Astrological Calculation Engine**: Authentic Surya Siddhanta & Vedic Ephemeris (Pure TypeScript Engine).`);
  lines.push(`> **Purpose**: High-precision natal chart data formatted for AI astrological reading and synthesis.`);
  lines.push(``);

  // System Prompt / AI Role
  lines.push(`## 🤖 Instructions for AI Astrologer (ဗေဒင်ပညာရှင် AI အတွက် လမ်းညွှန်ချက်)`);
  lines.push(`You are an expert Vedic and traditional Myanmar (*Surya Siddhanta*) astrologer with deep knowledge of sidereal planetary calculations, 27 Nakshatras, divisional charts (*Vargas*: D9 Navamsa, D10 Dashamsa, D3 Drekkana, D2 Hora), Vimshottari Dasa timing, and Myanmar *Mahabote* 7-house oracle systems.`);
  lines.push(`Below is the verified mathematical calculation for this native. Read every table carefully and deliver a clear, compassionate, and highly detailed astrological reading.`);
  lines.push(``);
  lines.push(getCategoryPromptText(category, nativeName, gender));
  lines.push(``);
  lines.push(`---`);
  lines.push(``);

  // Section 1: Subject Profile
  lines.push(`## 👤 ၁။ ဇာတာရှင် အချက်အလက် (Native Profile)`);
  lines.push(`| အချက်အလက် (Field) | အသေးစိတ် (Value) | မှတ်ချက် (Notes) |`);
  lines.push(`| :--- | :--- | :--- |`);
  lines.push(`| **အမည် (Native Name)** | ${nativeName} | |`);
  lines.push(`| **ကျား/မ (Gender)** | ${gender === "female" ? "မ (Female)" : "ကျား (Male)"} | |`);
  lines.push(`| **မွေးဖွားသည့် ရက်စွဲ (Birth Date)** | ${input.year}-${String(input.month).padStart(2, "0")}-${String(input.day).padStart(2, "0")} | ${weekdayNameMy} (${weekdayNameEn}) |`);
  lines.push(`| **မွေးဖွားသည့် အချိန် (Birth Time)** | ${String(input.hour).padStart(2, "0")}:${String(input.minute).padStart(2, "0")}:${String(input.second || 0).padStart(2, "0")} | Local Standard Time |`);
  lines.push(`| **မွေးဖွားရာဒေသ (Birth Location)** | ${cityName} | Lat: ${input.latitude.toFixed(4)}°, Lon: ${input.longitude.toFixed(4)}° |`);
  lines.push(`| **စံတော်ချိန် ကွာဟချက် (Timezone)** | UTC+${input.timezoneOffset} | Myanmar Standard Time |`);
  lines.push(`| **အာယနံသ (Sidereal Ayanamsha)** | ${ayanamshaDms.formatted} | ${ayanamsha.toFixed(6)}° (Surya Siddhanta / Lahiri) |`);
  lines.push(`| **ဂျူလီယန်ရက် (Julian Day)** | ${julianDay.toFixed(4)} | Kali Yuga Epoch |`);
  lines.push(``);

  // Section 2: Myanmar Traditional Calendar & Mahabote
  lines.push(`## 📅 ၂။ မြန်မာ့ရိုးရာ ပြက္ခဒိန် နှင့် မဟာဘုတ် (Myanmar Calendar & Mahabote)`);
  lines.push(`| တိုင်းတာချက် (Metric) | တန်ဖိုး (Value) | အဓိပ္ပာယ်ရှင်းလင်းချက် (Description) |`);
  lines.push(`| :--- | :--- | :--- |`);
  lines.push(`| **မြန်မာသက္ကရာဇ် (Myanmar Era)** | ${myanmarYear} ခုနှစ် | ကောဇာသက္ကရာဇ် |`);
  lines.push(`| **သက္ကရာဇ် အကြွင်း (ME mod 7)** | ${yearRemainder} ခုကြွင်း | ၇ ဖြင့်စား၍ ရရှိသော အကြွင်း |`);
  lines.push(`| **ဖွားဇာတာ မဟာဘုတ်ခွင် (Mahabote House)** | **${mahabote}** ဖွား | ဥဿာစိန် လကျ်ာရစ် စနစ်အရ |`);
  lines.push(`| **နေ့နံ ဂြိုဟ်မင်း (Day Lord)** | ${dayLordNameMy} (${weekdayNameEn}) | မွေးဖွားရာ နေ့နံ |`);
  lines.push(`| **ကလိယုဂ် သက္ကရာဇ် (Kali Yuga Year)** | ${kaliYear} ခုနှစ် | အိန္ဒိယ ရှေးဟောင်း သက္ကရာဇ် |`);
  lines.push(`| **အဟာဂဏ် အရေအတွက် (Ahargana)** | ${ahargana} ရက် | ကလိယုဂ် အစမှ ကုန်လွန်ပြီး သာဝန ရက်ပေါင်း |`);
  lines.push(`| **တိထီ (Tithi - Lunar Day)** | အမှတ် ${tithi} (${tithiNameMy}) | လဆန်း/လဆုတ် တိထီ |`);
  lines.push(``);

  // Section 3: Core Planetary Positions Table (D1 Rasi)
  lines.push(`## 🪐 ၃။ မွေးဖွားချိန် ဂြိုဟ်တို့၏ တည်နေရာ အပြည့်အစုံ (D1 Rasi Chart - Exact Ephemeris)`);
  lines.push(`*Note: Positions are high-precision Sidereal (Nirayana) longitudes calculated via Surya Siddhanta mechanics.*`);
  lines.push(``);
  lines.push(`| အမှတ် | ဂြိုဟ် (Planet) | သင်္ကေတ | ရာသီ (Sign) | အိမ် (House) | အံသာ/လိတ္တာ (DMS) | ဧကရာသီ အံသာ | နက္ခတ် (Nakshatra) | ပါဒ် | နက္ခတ်သခင် | တြင်း (D3) | ဟောရတ် (D2) | အသွား (Motion) |`);
  lines.push(`| :---: | :--- | :---: | :--- | :---: | :---: | :---: | :--- | :---: | :--- | :--- | :--- | :---: |`);

  // Include Lagna first, then all 9 planets
  const allBodies: PlanetPosition[] = [lagna, ...planets];

  for (const b of allBodies) {
    const isLagna = b.id === 0;
    const houseFromLagna = isLagna ? 1 : ((b.signIndex - lagna.signIndex + 12) % 12) + 1;
    const motionStr = b.isRetrograde ? "⚠️ ဝကြ (Retrograde)" : "ပုံမှန် (Direct)";

    lines.push(
      `| ${b.id} | **${b.nameMy}** (${b.nameEn}) | ${b.symbol} | ${b.signNameMy} (${b.signNameEn}) | ${houseFromLagna} တန့် | ${b.dms.formatted} | ${b.totalDegree.toFixed(4)}° | ${b.nakshatraNameMy} (#${b.nakshatraIndex}) | ${b.pada} | ${b.nakshatraNameMy} | ${b.drekkana} (သခင်: ${b.drekkanaLordMy}) | ${b.horaLordMy} | ${motionStr} |`
    );
  }
  lines.push(``);

  // Section 4: Divisional Vargas (D9 Navamsa, D10 Dashamsa, etc.)
  lines.push(`## 🏛️ ၄။ နဝင်း နှင့် အဓိက အဖွဲ့အစည်းဇယား (Divisional Vargas: D9 & D10)`);
  lines.push(`*D9 Navamsa reveals the spouse, relationship soulmate, and true inner strength. D10 Dashamsa reveals career status, authority, and public accomplishments.*`);
  lines.push(``);
  lines.push(`| ဂြိုဟ် (Planet) | D1 ရာသီ (Rasi) | D9 နဝင်းရာသီ (Navamsa) | နဝင်းသခင် (D9 Lord) | D10 ဒသမင်း (Dashamsa) | ဒသမင်းသခင် (D10 Lord) | D7 သတ္တမင်း (Children) | D12 ဒွာဒသမင်း (Lineage) |`);
  lines.push(`| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |`);

  for (const b of allBodies) {
    const navSign = b.navamsa ? `${b.navamsa.signNameMy} (${b.navamsa.signNameEn})` : "-";
    const navLord = b.navamsa ? b.navamsa.lordMy : "-";
    const d10Sign = b.dashamsa ? `${b.dashamsa.signNameMy} (${b.dashamsa.signNameEn})` : "-";
    const d10Lord = b.dashamsa ? b.dashamsa.lordMy : "-";
    const d7Sign = b.saptamsa ? `${b.saptamsa.signNameMy}` : "-";
    const d12Sign = b.dwadashamsa ? `${b.dwadashamsa.signNameMy}` : "-";

    lines.push(
      `| **${b.nameMy}** (${b.nameEn}) | ${b.signNameMy} | **${navSign}** | ${navLord} | **${d10Sign}** | ${d10Lord} | ${d7Sign} | ${d12Sign} |`
    );
  }
  lines.push(``);

  // Section 5: Traditional Myanmar Mahabote 7-House Distribution
  lines.push(`## ☸️ ၅။ မြန်မာ့ရိုးရာ မဟာဘုတ် ၇ ဌာန ဖြန့်ကျက်မှု (Traditional Mahabote Matrix)`);
  lines.push(`| မဟာဘုတ် ဌာန (House) | အဆင့်အတန်း (Significance) | ရောက်ရှိသော ဂြိုဟ် (Ruling Planet) | အကျိုးသက်ရောက်မှု အကျဉ်း (Traditional Meaning) |`);
  lines.push(`| :--- | :--- | :--- | :--- |`);

  const mahaboteDescriptions: Record<string, { desc: string; meaning: string }> = {
    အဓိပတိ: { desc: "ခေါင်းဆောင်မှု၊ ဩဇာတိက္ကမ၊ အထွတ်အထိပ်", meaning: "အမြင့်ဆုံး အာဏာနှင့် အောင်မြင်မှု ရရှိစေနိုင်သော ဌာန" },
    အထွန်း: { desc: "ထင်ပေါ်ကျော်ကြားမှု၊ တောက်ပထွန်းလင်းမှု", meaning: "လူချစ်လူခင်ပေါများပြီး ဂုဏ်သတင်း ကျော်ကြားစေသော ဌာန" },
    သိုက်: { desc: "စည်းစိမ်ဥစ္စာ၊ အခြွေအရံ၊ ဥစ္စာဓန", meaning: "စီးပွားဥစ္စာ စုဆောင်းမိလွယ်ပြီး အကူအညီပေါများသော ဌာန" },
    ရာဇ: { desc: "အောင်မြင်မှု၊ မင်းစိုးရာဇာနှင့် သင့်မြတ်မှု", meaning: "ဂုဏ်သိက္ခာ ကြီးမားပြီး အထက်လူကြီးများ၏ မျက်နှာသာပေးခြင်း ခံရသော ဌာန" },
    မရဏ: { desc: "အပြောင်းအလဲ၊ အခက်အခဲ၊ သတိထားရမည့်အရာ", meaning: "အတားအဆီးများ၊ ကျန်းမာရေးနှင့် ရုတ်တရက် အပြောင်းအလဲ သတိပြုရမည့် ဌာန" },
    ဘင်္ဂ: { desc: "ပျက်စီးဆုံးရှုံးလွယ်မှု၊ စိတ်မတည်ငြိမ်မှု", meaning: "စိတ်သောက ရောက်လွယ်ခြင်းနှင့် အလုပ်အကိုင် မတည်ငြိမ်မှု ကြုံရတတ်သော ဌာန" },
    ပုတိ: { desc: "ပူပန်မှု၊ ပျက်စီးဆွေးမြေ့မှု၊ ငြိမ်သက်မှု", meaning: "စိတ်ပင်ပန်းဆင်းရဲခြင်းနှင့် စိတ်အေးချမ်းသာမှု ရှာဖွေရမည့် ဌာန" },
  };

  const mahaboteOrder = ["အဓိပတိ", "အထွန်း", "သိုက်", "ရာဇ", "မရဏ", "ဘင်္ဂ", "ပုတိ"];
  const dayPlanets = ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"];

  for (const houseName of mahaboteOrder) {
    const targetHouseIndex = ["ဘင်္ဂ", "ပုတိ", "သိုက်", "မရဏ", "အဓိပတိ", "ရာဇ", "အထွန်း"].indexOf(houseName);
    const dayNum = ((targetHouseIndex + yearRemainder) % 7) || 7;
    const planetName = dayPlanets[dayNum - 1];
    const info = mahaboteDescriptions[houseName] || { desc: "-", meaning: "-" };
    const isBirthHouse = houseName === mahabote ? " ⭐ **(ဇာတာရှင် ဖွားခွင်)**" : "";

    lines.push(
      `| **${houseName}**${isBirthHouse} | ${info.desc} | **${planetName}** | ${info.meaning} |`
    );
  }
  lines.push(``);

  // Section 6: Vimshottari Dasa Lifecycle (120 Years)
  lines.push(`## ⏳ ၆။ ဝိံသောတ္တရီ ဒသာ သက်ရောက်ကာလ (Vimshottari Dasa Timeline)`);
  lines.push(`- **မွေးဖွားချိန် ဒသာလက်ကျန် (Balance at Birth)**: **${dasaBalance.rulingLordNameMy}** (${dasaBalance.rulingLordNameEn}) ဒသာ ${dasaBalance.years} နှစ်၊ ${dasaBalance.months} လ၊ ${dasaBalance.days} ရက်`);
  lines.push(``);

  lines.push(`### 📍 လက်ရှိ ကျရောက်နေသော ဒသာအဆင့်ဆင့် (Active Periods as of ${nowStr}):`);
  if (currentDasaLord) {
    lines.push(`- **မဟာဒသာ (Mahadasha)**: **${currentDasaLord.lordNameMy} (${currentDasaLord.lordNameEn})** [${currentDasaLord.startDate} မှ ${currentDasaLord.endDate} ထိ, အသက် ${currentDasaLord.startAge} - ${currentDasaLord.endAge}]`);
  }
  if (currentAntardasa) {
    lines.push(`- **အန္တရဒသာ (Antardasha / Sub-period)**: **${currentAntardasa.subLordNameMy} (${currentAntardasa.subLordNameEn})** [${currentAntardasa.startDate} မှ ${currentAntardasa.endDate} ထိ (${currentAntardasa.durationMonths} လ)]`);
  }
  if (currentPratyantardasa) {
    lines.push(`- **ပြတျန္တရဒသာ (Pratyantardasha / Sub-sub-period)**: **${currentPratyantardasa.subLordNameMy} (${currentPratyantardasa.subLordNameEn})** [${currentPratyantardasa.startDate} မှ ${currentPratyantardasa.endDate} ထိ (${currentPratyantardasa.durationDays} ရက်)]`);
  }
  lines.push(``);

  // Full 120-Year Mahadasha Overview
  lines.push(`### ၁၂၀ နှစ် မဟာဒသာ အကျဉ်းချုပ် (120-Year Mahadasha Overview)`);
  lines.push(`| အမှတ် | ဒသာသခင် (Lord) | ကြာချိန် (Years) | စတင်ရက် (Start Date) | ပြီးဆုံးရက် (End Date) | သက်ရောက်အသက် (Age) | လက်ရှိအခြေအနေ |`);
  lines.push(`| :---: | :--- | :---: | :---: | :---: | :---: | :---: |`);

  for (let i = 0; i < dasaTimeline.length; i++) {
    const d = dasaTimeline[i];
    const isActive = currentDasaLord?.lordId === d.lordId;
    const activeBadge = isActive ? "🟢 **[ACTIVE / လက်ရှိ]**" : "-";
    lines.push(
      `| ${i + 1} | **${d.lordNameMy}** (${d.lordNameEn}) | ${d.durationYears} နှစ် | ${d.startDate} | ${d.endDate} | အသက် ${d.startAge} - ${d.endAge} | ${activeBadge} |`
    );
  }
  lines.push(``);

  // Active Mahadasha's Antardashas
  if (currentDasaLord) {
    lines.push(`### လက်ရှိ ${currentDasaLord.lordNameMy} မဟာဒသာအတွင်း အန္တရဒသာများ (Antardashas in Active Mahadasha)`);
    lines.push(`| အမှတ် | အန္တရဒသာသခင် (Sub-Lord) | စတင်ရက် (Start) | ပြီးဆုံးရက် (End) | ကြာချိန် (လ) | လက်ရှိအခြေအနေ |`);
    lines.push(`| :---: | :--- | :---: | :---: | :---: | :---: |`);

    for (let j = 0; j < currentDasaLord.antardasas.length; j++) {
      const a = currentDasaLord.antardasas[j];
      const isSubActive = currentAntardasa?.subLordId === a.subLordId;
      const subBadge = isSubActive ? "🟢 **[ACTIVE / လက်ရှိ]**" : "-";
      lines.push(
        `| ${j + 1} | **${a.subLordNameMy}** (${a.subLordNameEn}) | ${a.startDate} | ${a.endDate} | ${a.durationMonths} လ | ${subBadge} |`
      );
    }
    lines.push(``);
  }

  // Active Antardasha's Pratyantardashas
  if (currentAntardasa && currentAntardasa.pratyantardasas) {
    lines.push(`### လက်ရှိ ${currentAntardasa.subLordNameMy} အန္တရဒသာအတွင်း ပြတျန္တရဒသာများ (Pratyantardashas in Active Antardasha)`);
    lines.push(`| အမှတ် | ပြတျန္တရဒသာသခင် (Sub-sub-Lord) | စတင်ရက် (Start) | ပြီးဆုံးရက် (End) | ကြာချိန် (ရက်) | လက်ရှိအခြေအနေ |`);
    lines.push(`| :---: | :--- | :---: | :---: | :---: | :---: |`);

    for (let k = 0; k < currentAntardasa.pratyantardasas.length; k++) {
      const p = currentAntardasa.pratyantardasas[k];
      const isPratActive = currentPratyantardasa?.subLordId === p.subLordId;
      const pratBadge = isPratActive ? "🟢 **[ACTIVE / လက်ရှိ]**" : "-";
      lines.push(
        `| ${k + 1} | **${p.subLordNameMy}** (${p.subLordNameEn}) | ${p.startDate} | ${p.endDate} | ${p.durationDays} ရက် | ${pratBadge} |`
      );
    }
    lines.push(``);
  }

  lines.push(`---`);
  lines.push(`*Generated by Myanmar Astronomy Horoscope System (Surya Siddhanta) • 100% Client-Side Engine*`);

  return lines.join("\n");
}

/**
 * Exports complete horoscope calculation results as clean, formatted JSON.
 */
export function exportHoroscopeToJson(
  result: HoroscopeResult,
  options: LlmExportOptions = {}
): string {
  const exportPayload = {
    metadata: {
      generatedAt: new Date().toISOString(),
      engine: "Myanmar Astronomy Horoscope (Surya Siddhanta)",
      version: "1.0.0",
      category: options.category || "comprehensive",
    },
    native: {
      name: options.nativeName || result.input.name || "ဇာတာရှင်",
      gender: options.gender || result.input.gender || "male",
      birthDate: `${result.input.year}-${String(result.input.month).padStart(2, "0")}-${String(result.input.day).padStart(2, "0")}`,
      birthTime: `${String(result.input.hour).padStart(2, "0")}:${String(result.input.minute).padStart(2, "0")}:${String(result.input.second || 0).padStart(2, "0")}`,
      city: options.cityName || result.input.cityName || "Yangon (ရန်ကုန်)",
      latitude: result.input.latitude,
      longitude: result.input.longitude,
      timezoneOffset: result.input.timezoneOffset,
    },
    calendar: {
      myanmarYear: result.myanmarYear,
      myanmarYearRemainder: ((result.myanmarYear % 7) + 7) % 7,
      mahabote: result.mahabote,
      weekday: {
        index: result.weekdayIndex,
        my: result.weekdayNameMy,
        en: result.weekdayNameEn,
      },
      dayLord: result.dayLordNameMy,
      kaliYear: result.kaliYear,
      ahargana: result.ahargana,
      tithi: {
        number: result.tithi,
        nameMy: result.tithiNameMy,
      },
      ayanamsha: {
        degrees: result.ayanamsha,
        dms: result.ayanamshaDms,
      },
      localSiderealTime: result.localSiderealTime,
      julianDay: result.julianDay,
    },
    lagna: result.lagna,
    planets: result.planets,
    houses: result.houses,
    dasa: {
      balanceAtBirth: result.dasaBalance,
      currentMahadasha: result.currentDasaLord,
      currentAntardasha: result.currentAntardasa,
      currentPratyantardasha: result.currentPratyantardasa,
      timeline: result.dasaTimeline,
    },
  };

  return JSON.stringify(exportPayload, null, 2);
}
