# 01 - Architecture and End-to-End Flow

This document details the overall system architecture, technology choices, and end-to-end user and computational flow for the **Myanmar Astronomy Horoscope Next.js** web application.

---

## 1. System Vision & Architecture

The application modernizes the legacy 2002 Visual Basic 6 (VB6) application by separating the concerns into three decoupled layers:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Presentation Layer (Next.js)                    │
│   • App Router (app/)                                                 │
│   • Responsive UI (Tailwind CSS, Radix UI / Shadcn)                   │
│   • SVG / Canvas Myanmar Traditional 12-House Zata Chart (ဇာတာခွင်)   │
│   • Interactive Vimshottari Dasa Explorer & Timeline                  │
│   • Print-Ready Export Engine (PDF / High-DPI PNG)                    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ (Typed input: Date, Time, Location)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                    Application State & Context Layer                   │
│   • React Hooks (useHoroscopeCalculation, useCitySearch)              │
│   • Client-side Local Storage (Save/Load birth profiles)              │
│   • Static Asset Cache (Cities database, Unicode dictionary)          │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│           Core Astronomical & Astrological Engine (@core)              │
│   • Zero-dependency, pure TypeScript math library                      │
│   • Surya Siddhanta Ahargana (ဟရဂိုဏ်း) & Julian Day calculator       │
│   • Planetary Ephemeris (Sun, Moon, Mars, Mer, Jup, Ven, Sat, Rahu, Ketu)│
│   • Local Sidereal Time (LST) & Spherical Trigonometry Lagna (လဂ်)    │
│   • Vimshottari Dasa 120-year cycle generator                         │
│   • Astrological attributes: 27 Nakshatras, Drekkana, Hora, Mahabote  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Technology Stack

| Category | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15+ (App Router)** | Modern, industry-standard React framework. Allows static export (`output: 'export'`) for zero-cost hosting on GitHub Pages, Vercel, or Cloudflare Pages. |
| **Language** | **TypeScript 5+** | Full type safety for complex astronomical math vectors, coordinates, and horoscope state. |
| **Styling** | **Tailwind CSS v4** | Rapid, beautiful utility styling with native dark mode support. |
| **Icons & UI Components** | **Lucide Icons** + **Radix UI** | Accessible, polished dropdowns, modals, tabs, and form controls. |
| **Chart Visualization** | **Native SVG + Canvas** | Clean, responsive vector graphics for the traditional Myanmar 12-house chart (စက်ခွင်) that scale perfectly on mobile, desktop, and high-DPI prints. |
| **Export Engine** | **html2canvas-pro / jsPDF** | Client-side export to generate printable A4 Myanmar birth certificates (ဇာတာစာရွက်). |
| **Typography** | **Pyidaungsu / Noto Sans Myanmar** | Crisp, standardized Myanmar Unicode rendering without legacy font issues. |

---

## 3. End-to-End User & Calculation Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as Next.js Web Interface
    participant CityDB as Cities Cache
    participant Engine as @core Astro Engine
    participant Renderer as SVG Zata Renderer

    User->>UI: Selects Birth Date (CE or Myanmar Year) & Time
    User->>UI: Selects Birth City or enters Lat/Lon coordinates
    UI->>CityDB: Lookup City Coordinates & Timezone Offset
    CityDB-->>UI: Latitude, Longitude, Timezone (e.g. +6.5)
    
    User->>UI: Clicks "Generate Horoscope (ဇာတာဖွဲ့မည်)"
    UI->>Engine: calculateHoroscope(inputParams)
    
    rect rgb(240, 248, 255)
        Note over Engine: 1. Compute Julian Day & Kali Yuga Days<br/>2. Compute Ahargana (ဟရဂိုဏ်း) & Tithi<br/>3. Compute Planetary Longitudes & Ayanamsha<br/>4. Compute LST & Ascendant / Lagna (လဂ်)<br/>5. Calculate 27 Nakshatras, Drekkana, Hora<br/>6. Generate Vimshottari Dasa (120-year cycle)
    end
    
    Engine-->>UI: HoroscopeResult Object
    UI->>Renderer: Render 12-house Rasi Chart & Dasa Table
    Renderer-->>User: Displays Interactive Chart, Dasa Timeline & Details
    User->>UI: Optional: Click "Print / Export PDF (ဇာတာစာရွက်ထုတ်ရန်)"
```

---

## 4. Key Directory Structure (Next.js Application)

```text
myanmar-astro-web/
├── app/
│   ├── layout.tsx                # Global fonts, metadata, theme provider
│   ├── page.tsx                  # Main horoscope input & dashboard
│   ├── print/
│   │   └── page.tsx              # Clean printable A4 Zata certificate layout
│   └── globals.css               # Tailwind & custom typography styles
├── components/
│   ├── form/
│   │   ├── BirthDataForm.tsx     # Date, Time, Gender, Input controls
│   │   ├── CitySelector.tsx      # Autocomplete city search with GPS option
│   │   └── MyanmarCalendarPicker.tsx # Optional Myanmar era converter
│   ├── chart/
│   │   ├── ZataChartSvg.tsx      # Traditional 12-house Myanmar square chart
│   │   ├── PlanetBadge.tsx       # Planet degree & retrograde indicator
│   │   └── HouseTooltip.tsx      # House attributes & occupant details
│   ├── dasa/
│   │   ├── DasaTimeline.tsx      # 120-year interactive timeline bar
│   │   └── DasaTable.tsx         # Detailed Mahadasha/Antardasa table
│   └── export/
│       └── ExportModal.tsx       # PDF / PNG export dialog
├── lib/
│   ├── core/                     # Ported math engine
│   │   ├── constants.ts          # Surya Siddhanta orbital constants
│   │   ├── ahargana.ts           # Kali Day & Ahargana computations
│   │   ├── planets.ts            # Planetary longitudes & corrections
│   │   ├── lagna.ts              # Sidereal time & house cusps
│   │   ├── dasa.ts               # Vimshottari Dasa calculation
│   │   ├── astrology.ts          # Nakshatra, Drekkana, Hora, Mahabote
│   │   └── types.ts              # TypeScript interfaces
│   └── data/
│       ├── cities.json           # 1,200+ cities database
│       └── unicode-dict.ts       # Astrological terminology in Myanmar Unicode
└── tests/
    └── parity.test.ts            # Verification against VB6 output
```
