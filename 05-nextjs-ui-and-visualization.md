# 05 - Next.js UI & Traditional Chart Visualization

This document details the Next.js component hierarchy, the traditional Myanmar 12-house Zata wheel/square chart (ရာသီစက် / ဇာတာခွင်) SVG renderer, and the print/export layout.

---

## 1. Traditional Myanmar 12-House Horoscope Chart (ဇာတာခွင်)

In Myanmar astrological tradition, the primary horoscope wheel is typically drawn as a square grid (or rotated diamond) divided into 12 houses representing the 12 zodiac signs (ရာသီ ၁၂ ခွင်).

### 1.1 The Classical 12-House Myanmar Square Layout

```text
┌──────────────┬──────────────┬──────────────┬──────────────┐
│  ၁၂။ မိန်    │   ၁။ မိဿ    │   ၂။ ပြိဿ   │  ၃။ မေထုန်   │
│   (Pisces)   │   (Aries)    │   (Taurus)   │   (Gemini)   │
├──────────────┼──────────────┴──────────────┼──────────────┤
│  ၁၁။ ကုမ်    │                              │  ၄။ ကရကဋ်   │
│  (Aquarius)  │       ဗဟို (Center Info)     │   (Cancer)   │
├──────────────┤       ဇာတာရှင် အမည်၊ မွေးရက်   ├──────────────┤
│  ၁၀။ မကာရ    │       လဂ်၊ ဟရဂိုဏ်း၊ မဟာဘုတ်   │   ၅။ သိဟ်    │
│ (Capricorn)  │                              │    (Leo)     │
├──────────────┼──────────────┬──────────────┼──────────────┤
│   ၉။ ဓနု     │   ၈။ ဗြိစ္ဆာ  │    ၇။ တူ     │   ၆။ ကန်     │
│(Sagittarius) │  (Scorpio)   │   (Libra)    │   (Virgo)    │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### 1.2 Chart Rendering Rules

1. **Planetary Placement**:
   Each planet is placed in the house corresponding to its sign index ($0 \dots 11$):
   * `၁` (တနင်္ဂနွေ - Sun)
   * `၂` (တနင်္လာ - Moon)
   * `၃` (အင်္ဂါ - Mars)
   * `၄` (ဗုဒ္ဓဟူး - Mercury)
   * `၅` (ကြာသပတေး - Jupiter)
   * `၆` (သောကြာ - Venus)
   * `၀` (စနေ - Saturn)
   * `၇` (ရာဟု - Rahu)
   * `၈` / `က` (ကိတ် - Ketu)
2. **Ascendant / Lagna Marker (`လဂ်`)**:
   Highlighted prominently with a distinct badge (e.g. golden/red) in the house where the Ascendant falls.
3. **Retrograde Indicator (`(ဝ)`)**:
   Retrograde planets (သွားလမ်းနောက်ပြန်) are marked with `(ဝ)` or highlighted in red/amber.
4. **Navamsa & Drekkana Insets**:
   Small sub-boxes or secondary charts next to the main Rasi chart display Navamsa (နဝင်း) and Drekkana (တြင်း) positions.

---

## 2. Interactive SVG Component (`ZataChartSvg.tsx`)

By implementing the chart as pure **React SVG**, we achieve:
* **Crisp Typography**: Instant rendering of Myanmar Unicode fonts (`Pyidaungsu` or `Noto Sans Myanmar`) at any scale.
* **Vector Scalability**: Flawless display on mobile screens, 4K monitors, and 300 DPI print documents.
* **Interactive Tooltips**: Hovering over any planet or house reveals:
  * Exact degree, minute, and second (e.g., $14^\circ 28' 12''$).
  * Nakshatra name, Lord, and Pada ($1 \dots 4$).
  * Exaltation (ဥစ်), Debilitation (နိစ်), or Own House (မူလတြိဂေါဏ် / သိုက်) status.

---

## 3. Vimshottari Dasa Interactive Timeline (`DasaTimeline.tsx`)

A visual horizontal progress bar representing the 120-year lifespan:

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ [ကိတ်: 4y 2m] [သောကြာ: 20y] [တနင်္ဂနွေ: 6y] [တနင်္လာ: 10y] [အင်္ဂါ: 7y] ...   │
│      ▲                                                                     │
│  Birth (1995)            Current Age (31 yrs)                Age (120 yrs) │
└────────────────────────────────────────────────────────────────────────────┘
```

* **Current Period Highlight**: Automatically marks the user's current age, showing the active Mahadasha (မဟာဒဿာ) and Antardasa (ဘုတ်).
* **Click to Inspect**: Clicking any block reveals the key events, planetary aspects, and age range for that life chapter.

---

## 4. Printable A4 Birth Chart Certificate (ဇာတာစာရွက်)

A dedicated print view (`app/print/page.tsx` and CSS `@media print`):
* Formatted to standard **A4 paper size** with traditional Myanmar ornate decorative borders.
* Includes:
  1. Header: "မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော်"
  2. Subject details: Name, Gender, Birth Date (CE and Myanmar Era), Birth Time, Location.
  3. The 12-House Rasi Square Chart (ရာသီစက်) & Navamsa Chart (နဝင်းစက်).
  4. Astronomical Table: Planet longitudes, Nakshatras, Tithi, Ahargana, and Mahabote.
  5. Dasa Table: 120-year Vimshottari period breakdown.
* Output options: Direct browser print, **Save as PDF**, or **Download PNG Image**.
