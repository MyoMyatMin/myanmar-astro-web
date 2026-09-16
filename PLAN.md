# Master Plan: Myanmar Astronomy Horoscope Next.js Web App
# မြန်မာ ရိုးရာ ဇာတာဖွဲ့ ဝဘ်အက်ပလီကေးရှင်း မာစတာပလန်

A modern, open-source web application for traditional Myanmar Astronomy and Horoscope Generation, ported from the historic Visual Basic 6.0 (VB6) **Surya Siddhanta (သူရိယသိဒ္ဓန္တ)** application by Kaung Paing and the FOSS Myanmar community.

---

## Table of Contents
1. [Executive Summary & Background](#1-executive-summary--background)
2. [Target Technology Stack](#2-target-technology-stack)
3. [End-to-End System Architecture & Flow](#3-end-to-end-system-architecture--flow)
4. [Core Astronomical Engine Specification (Surya Siddhanta)](#4-core-astronomical-engine-specification-surya-siddhanta)
5. [Horoscope & Vimshottari Dasa Lifecycle Specification](#5-horoscope--vimshottari-dasa-lifecycle-specification)
6. [Data Mapping & City Coordinates Database](#6-data-mapping--city-coordinates-database)
7. [Next.js UI & Traditional Chart Visualization](#7-nextjs-ui--traditional-chart-visualization)
8. [Phased Implementation Roadmap](#8-phased-implementation-roadmap)
9. [Verification & Parity Testing Strategy](#9-verification--parity-testing-strategy)

---

## 1. Executive Summary & Background

### 1.1 Origin & Purpose
* **The Original Software**: In 2002–2003, developer Kaung Paing built a desktop horoscope program in Visual Basic 6.0 based on classical Hindu-Myanmar astronomy (*Surya Siddhanta* / သူရိယသိဒ္ဓန္တ).
* **Community Open Sourcing**: In May–June 2024, the Myanmar FOSS community (led by `kokoye2007`) pooled public donations to acquire the source rights and open-source it under `fossmyanmar/myanmar_astro_horo`.
* **The Modernization Need**: The original software is trapped in 32-bit VB6 runtime dependencies (`MSCAL.OCX`, `mscomct2.ocx`) and legacy 1990s pseudo-ASCII fonts (`Win Innwa`). This project reconstructs the application as a modern, high-performance, responsive **Next.js** web application running 100% in standard Myanmar Unicode.

### 1.2 Core Architectural Advantages
* **Zero Server Overhead**: The entire astronomical calculation is client-side TypeScript. It can be deployed as a static site (GitHub Pages, Cloudflare Pages, Vercel) and run completely offline as a Progressive Web App (PWA).
* **Cross-Platform**: Operates seamlessly on mobile (iOS/Android), tablets, macOS, Windows, and Linux.
* **Crisp Vector Graphics**: Traditional 12-house Myanmar birth charts (ရာသီစက် / ဇာတာခွင်) rendered in high-resolution SVG with hover tooltips and one-click PDF/PNG certificate export.

---

## 2. Target Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15+ (App Router)** | Static export (`output: 'export'`) or SSR, React 19, TypeScript 5. |
| **Styling** | **Tailwind CSS v4** | Modern utility-first styling with native dark/light mode support. |
| **Components** | **Radix UI / Shadcn UI + Lucide Icons** | Accessible form controls, dialogs, popovers, and iconography. |
| **Vector Charting** | **Custom React SVG Renderer** | Scalable, pixel-perfect 12-house Myanmar square chart (ဇာတာခွင်). |
| **Export Engine** | **html2canvas-pro & jsPDF** | High-DPI client-side PDF and PNG generation for birth certificates. |
| **Typography** | **Pyidaungsu & Noto Sans Myanmar** | Native standard Myanmar Unicode rendering. |
| **Testing** | **Vitest / Jest** | Automated unit tests comparing math against original VB6 test vectors. |

---

## 3. End-to-End System Architecture & Flow

### 3.1 Layered Architecture Diagram

```
┌───────────────────────────────────────────────────────────────────────────┐
│                       Presentation Layer (Next.js)                        │
│   • App Router: app/page.tsx (Dashboard), app/print/page.tsx (Certificate)│
│   • Form Controls: BirthDataForm, CitySelector (GPS Autocomplete)        │
│   • Visualization: ZataChartSvg (12-house grid), DasaTimeline (120-year) │
└─────────────────────────────────────┬─────────────────────────────────────┘
                                      │ (Typed User Input)
                                      ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                    Application State & Controller Layer                   │
│   • useHoroscopeCalculation Hook (Reactive computation trigger)           │
│   • Profile Storage (localStorage birth profile history)                  │
│   • City Search & Geo Lookup (cities.json cache)                          │
└─────────────────────────────────────┬─────────────────────────────────────┘
                                      │
                                      ▼
┌───────────────────────────────────────────────────────────────────────────┐
│             Core Astro & Horoscope Engine (lib/core/ - TypeScript)        │
│   • ahargana.ts: Julian Day, Kali Days, Ahargana (ဟရဂိုဏ်း), Tithi (တိထီ)    │
│   • planets.ts: Manda & Sighra corrections, True Longitudes, Ayanamsha    │
│   • lagna.ts: Local Sidereal Time (LST), Ascendant / Lagna (လဂ်), Houses   │
│   • dasa.ts: 120-Year Vimshottari Dasa (ဝိံသောတ္တရီ ဒဿာ) & Antardasa       │
│   • astrology.ts: 27 Nakshatras, Drekkana (တြင်း), Hora (ဟောရတ်), Mahabote  │
└───────────────────────────────────────────────────────────────────────────┘
```

### 3.2 End-to-End User Flow Sequence

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Astrologer
    participant Form as Next.js Input Form
    participant DB as City & Geo Database
    participant Core as Core Math Engine
    participant Chart as SVG Chart Renderer
    participant Export as Export Engine

    User->>Form: Enter Name, Gender, Birth Date (CE / ME) & Time
    User->>Form: Select Birth City (or auto-detect GPS)
    Form->>DB: Query City Coordinates (Lat, Lon, Timezone)
    DB-->>Form: Returns 16°52'N, 96°12'E, TZ: +6.5
    User->>Form: Click "Generate Horoscope (ဇာတာဖွဲ့မည်)"
    
    Form->>Core: calculateHoroscope(birthData)
    Note over Core: 1. Julian Day & Kali Yuga Days<br/>2. Ahargana (ဟရဂိုဏ်း) & Tithi<br/>3. Planetary True Longitudes<br/>4. Ayanamsha Trepidation<br/>5. LST & Lagna (လဂ်)<br/>6. Vimshottari Dasa (120 years)<br/>7. Nakshatras, Drekkana, Mahabote
    Core-->>Form: Returns HoroscopeResult

    Form->>Chart: Render 12-House Myanmar Square Wheel & Dasa Timeline
    Chart-->>User: Interactive Display (Hover tooltips, Dasa inspector)
    User->>Export: Optional: Click "Print / Save PDF (ဇာတာစာရွက်ထုတ်ရန်)"
    Export-->>User: Download Printable A4 Birth Certificate
```

---

## 4. Core Astronomical Engine Specification (Surya Siddhanta)

Ported directly from the procedural formulas in `src/CleanVB6/Kdata3.bas` and `src/CleanVB6/KDATA.frm`.

### 4.1 Fundamental Constants

$$\text{Savana (Civil) Days in Mahayuga } A = 1{,}577{,}917{,}828$$
$$\text{Lunar Months in Mahayuga } B = 1{,}603{,}000{,}080$$
$$\text{Solar Years in Mahayuga } C = 4{,}320{,}000$$
$$\text{Adhimasa (Intercalary Months) } K = B - (C \times 12) = 25{,}082{,}252$$
$$\text{Obliquity of Ecliptic } \epsilon = 23.45^\circ$$

### 4.2 Ahargana (ဟရဂိုဏ်း) & Tithi Calculation
1. **Civil Days (Savana)**:
   $$\text{Sawana} = \frac{A \times Kali}{C}$$
   $$\text{Haragone} = \lfloor \text{Sawana} \rfloor$$
   $$\text{If } (A \times Kali) - (\text{Haragone} \times C) > 0 \implies \text{Haragone} = \text{Haragone} + 1$$
2. **Weekday (ဝါရ)**:
   $$Dy = (\text{Haragone} + 5) \pmod 7 \quad (0=\text{Sat}, 1=\text{Sun}, 2=\text{Mon}, \dots, 6=\text{Fri})$$
3. **Tithi (တိထီ)**:
   $$Tithi = \text{Haragone} + \left\lfloor \frac{\text{Haragone} \times K}{A} \right\rfloor$$
   $$\text{Current Tithi (1 to 30)} = Tithi \pmod{30}$$

### 4.3 Precession of Equinoxes / Ayanamsha (အယနံသ)
Oscillating trepidation model:
$$\text{pres} = ((Kali + 88) \times 0.015) \pmod{27}$$
$$\text{If quadrant requires inversion} \implies \text{pres} = 27 - \text{pres} + 0.015$$

### 4.4 Planetary Longitudes (Manda & Sighra Corrections)
For Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, and Ketu:
* Compute mean longitude from Mahayuga revolutions.
* Apply **Manda** correction (apogee / equation of center).
* Apply **Sighra** correction (heliocentric anomaly).
* $\text{True Longitude} = (\text{Mean} + \Delta_{\text{manda}} + \Delta_{\text{sighra}}) \pmod{360^\circ}$.
* $\text{Ketu} = (\text{Rahu} + 180^\circ) \pmod{360^\circ}$.

### 4.5 Local Sidereal Time ($LST$) & Ascendant / Lagna (လဂ်)
$$LST_{\text{degrees}} = \left( LST_0 + (HH + MM/60 + SS/3600) \times 1.0027379 + \frac{\text{Lon}}{15} \right) \times 15^\circ$$
$$\text{Lagna } H_1 = \arctan\left( \frac{\sin(23.45^\circ) \tan(\text{Lat})}{\cos(LST)} + \cos(23.45^\circ) \tan(LST) \right) + 90^\circ + Q_1 - \text{Ayanamsha}$$
$$\text{Midheaven } H_{10} = \arctan\left( \frac{\tan(LST)}{\cos(23.45^\circ)} \right) + Q_1 - \text{Ayanamsha}$$

---

## 5. Horoscope & Vimshottari Dasa Lifecycle Specification

Ported from `src/CleanVB6/Kdata1.bas` and `src/CleanVB6/Kdata2.bas`.

### 5.1 Vimshottari Dasa 120-Year Sequence
The 120-year human cycle is governed by 9 planetary lords:

1. **ကိတ် (Ketu)**: 7 years
2. **သောကြာ (Venus)**: 20 years
3. **တနင်္ဂနွေ (Sun)**: 6 years
4. **တနင်္လာ (Moon)**: 10 years
5. **အင်္ဂါ (Mars)**: 7 years
6. **ရာဟု (Rahu)**: 18 years
7. **ကြာသပတေး (Jupiter)**: 16 years
8. **စနေ (Saturn)**: 19 years
9. **ဗုဒ္ဓဟူး (Mercury)**: 17 years

### 5.2 Birth Balance Calculation
Based on exact Moon longitude ($\lambda_{\text{moon}}$):
$$d_1 = \lambda_{\text{moon}} \times 0.075$$
$$\text{Nakshatra Index} = \lfloor d_1 \rfloor + 1 \quad (1 \dots 27)$$
$$\text{Fraction Remaining} = 1 - (d_1 - \lfloor d_1 \rfloor)$$
$$\text{Starting Lord Period Duration } Y_Q \implies \text{Birth Balance} = \text{Fraction Remaining} \times Y_Q$$

Subsequent periods unfold sequentially for a total of 120 years.

### 5.3 Astrological Attributes
* **27 Nakshatras (နက္ခတ် ၂၇ လုံး)**: $13^\circ 20'$ per mansion, with 4 Padas ($3^\circ 20'$ each).
* **Drekkana / Tarin (တြင်း)**: $10^\circ$ decanate division (1st, 5th, 9th sign lords).
* **Hora / Hawrat (ဟောရတ်)**: $15^\circ$ halves (Sun / Moon rulerships).
* **Day Lord / Dina (ဒိန)**: Planetary ruler of the day.
* **Mahabote (မဟာဘုတ်)**: Myanmar 7-house oracle ($ME \pmod 7 \implies$ အဓိပတိ၊ အာယု၊ မရဏ၊ သိုက်၊ ဘင်္ဂ၊ အထွန်း၊ ရာဇ).

---

## 6. Data Mapping & City Coordinates Database

### 6.1 Font Migration to Standard Unicode
Legacy strings from `Win Innwa` in the original application are replaced with standard Myanmar Unicode using `data_dict/`:

| Element | Legacy Win-Innwa | Standard Unicode |
| :--- | :--- | :--- |
| **Hora Hour** | `[k;&&m;em&&D` | `ဟုရားနာရီ` |
| **Gender** | `usm;` / `r` | `ကျား` / `မ` |
| **Child** | `om;` / `orD;` | `သား` / `သမီး` |
| **Directions** | `aNrmuf` / `awmif` / `ta&&SU` / `taemuf` | `မြောက်` / `တောင်` / `အရှေ့` / `အနောက်` |
| **Planets** | `1aEG`, `2vm`, `3*g`, `4[l;`, `5aw;`, `6Mum`, `pae`, `&&m[k`, `udwf`, `v*f` | `တနင်္ဂနွေ`, `တနင်္လာ`, `အင်္ဂါ`, `ဗုဒ္ဓဟူး`, `ကြာသပတေး`, `သောကြာ`, `စနေ`, `ရာဟု`, `ကိတ်`, `လဂ်` |

### 6.2 City Database Extraction (`lib/data/cities.json`)
Extract `Kdata4.bas` through `Kdata7.bas` into structured JSON containing:
* City Name & Myanmar Name (`ရန်ကုန်`, `မန္တလေး`, etc.)
* Latitude & Longitude (Decimal and Deg/Min)
* Default Timezone Offset (e.g. `+6.5` for Myanmar)
* Integrated browser Geolocation for instant current-city detection.

---

## 7. Next.js UI & Traditional Chart Visualization

### 7.1 Traditional 12-House Myanmar Square Chart (ရာသီစက် / ဇာတာခွင်)
The chart will be rendered as an interactive SVG following the classical layout:

```text
┌──────────────┬──────────────┬──────────────┬──────────────┐
│  ၁၂။ မိန်    │   ၁။ မိဿ    │   ၂။ ပြိဿ   │  ၃။ မေထုန်   │
│   (Pisces)   │   (Aries)    │   (Taurus)   │   (Gemini)   │
├──────────────┼──────────────┴──────────────┼──────────────┤
│  ၁၁။ ကုမ်    │                               │  ၄။ ကရကဋ်   │
│  (Aquarius)  │          ဗဟိုအကွက်            │   (Cancer)   │
├──────────────┤      ဇာတာရှင် အမည်၊ မွေးရက်    ├──────────────┤
│  ၁၀။ မကာရ    │      လဂ်၊ ဟရဂိုဏ်း၊ မဟာဘုတ်    │   ၅။ သိဟ်    │
│ (Capricorn)  │                               │    (Leo)     │
├──────────────┼──────────────┬──────────────┼──────────────┤
│   ၉။ ဓနု     │   ၈။ ဗြိစ္ဆာ  │    ၇။ တူ     │   ၆။ ကန်     │
│(Sagittarius) │  (Scorpio)   │   (Libra)    │   (Virgo)    │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

* **Interactive Elements**:
  * Hovering a house displays all occupant planets with exact degree, minute, and second.
  * Planet badges with retrograde indicator `(ဝ)` and dignities (Exalted ဥစ်, Debilitated နိစ်).
  * Lagna marker `(လဂ်)` highlighted in vibrant gold.
  * Secondary insets for Navamsa (နဝင်း) and Drekkana (တြင်း).

### 7.2 Interactive Dasa Timeline (`DasaTimeline.tsx`)
* A responsive 120-year visual bar showing all 9 Mahadashas.
* Real-time marker pointing to the user's current exact age.
* Expandable sub-period (Antardasa) breakdown.

### 7.3 Printable A4 Zata Certificate (`app/print/page.tsx`)
* Ornate traditional border layout formatted specifically for standard A4 paper.
* Single-click **Save as PDF** or **Download PNG** for framing or printing.

### 7.4 Multi-Modal Location Picker & Interactive Map (`LocationPicker.tsx`)
* **330 Official Townships + World Cities Autocomplete**: Instant search via `searchCities()`.
* **Interactive Map Pin-Drop**: Leaflet + OpenStreetMap tile map with click/drag pin marker.
* **Editable Coordinates**: Direct input for decimal Latitude and Longitude.
* **GPS One-Click Detection**: "လက်ရှိတည်နေရာ သုံးပါ" automatically locates the device via browser geolocation.
* **Timezone Selector**: Auto-detected from location with manual override.

---

## 8. Phased Implementation Roadmap

```
Phase 1: Math Engine Porting (lib/core/)
   │
Phase 2: City Data & Unicode Extraction (lib/data/)
   │
Phase 3: Automated Parity Unit Tests (tests/)
   │
Phase 4: Next.js 15 Project & Form Setup (app/, components/form/)
   │
Phase 5: Traditional SVG Zata Chart (components/chart/)
   │
Phase 6: Vimshottari Dasa Timeline & Details (components/dasa/)
   │
Phase 7: Printable A4 Certificate & PDF Export (app/print/)
   │
Phase 8: Offline PWA & Static Deployment (GitHub Pages / Vercel)
```

| Phase | Milestone Deliverables |
| :--- | :--- |
| **Phase 1** | Pure TypeScript mathematical engine (`ahargana.ts`, `planets.ts`, `lagna.ts`, `dasa.ts`, `astrology.ts`). |
| **Phase 2** | `cities.json` with 1,200+ cities and `unicode-dict.ts` vocabulary. |
| **Phase 3** | Vitest suite validating calculation output against original VB6 binary test cases within $0^\circ 01'$ tolerance. |
| **Phase 4** | Next.js 15 App Router scaffolding, responsive birth data input form, and reactive calculation hook. |
| **Phase 5** | SVG 12-house Myanmar square chart with interactive tooltips and Lagna styling. |
| **Phase 6** | 120-year interactive Vimshottari timeline and expandable Antardasa table. |
| **Phase 7** | A4 printable certificate page with PDF/PNG download buttons. |
| **Phase 8** | PWA manifest, service worker for offline use, and static export build configuration. |

---

## 9. Verification & Parity Testing Strategy

To guarantee 100% mathematical fidelity against the original 2002 VB6 executable (`MyanmarAstroHoro-FOSS.exe`), automated parity test vectors are established:

### Test Case 1: Yangon Standard Birth
* **Input**: 1995-05-15, 08:30:00 (Local Time), Yangon, Myanmar ($16^\circ 52'\text{ N}, 96^\circ 12'\text{ E}, \text{TZ: }+6.5$).
* **Verification**:
  * Julian Day & Ahargana match original VB6 output.
  * Sun, Moon, and 5 planet longitudes within $0^\circ 01'$ margin.
  * Ascendant / Lagna (လဂ်) sign and degree match.
  * Initial Dasa lord, starting balance, and weekday (Monday / တနင်္လာ) match.

### Test Case 2: Boundary Tests
* Midnight boundary (00:01 vs 23:59) for Julian Day rollover.
* Southern Hemisphere & Western Longitude locations to verify sign conventions.
