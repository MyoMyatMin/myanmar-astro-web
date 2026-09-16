# 04 - Data Mapping and Geographic Database Specification

This document defines the font mapping pipeline from legacy Win-Innwa ASCII to standard Myanmar Unicode, and the extraction of the 1,200+ city geographic database.

---

## 1. Win-Innwa to Unicode Font Migration

The original VB6 source code used custom 8-bit ASCII fonts (`Win Innwa` / `-Win---Innwa`). These strings render as garbled text on modern systems without specialized 90s fonts installed.

The `data_dict/` directory in the original repository provides JSON/CSV mappings created by contributor WinShaine. In our modern Next.js application, **all text will be stored, processed, and rendered exclusively in standard Myanmar Unicode**.

### 1.1 Core Astrological Terms Mapping

| Category | Legacy Win-Innwa | Standard Unicode | English Term |
| :--- | :--- | :--- | :--- |
| **Chart Forms** | `[k;&&m;em&&D` | `ဟုရားနာရီ` | Hora / Horary hour |
| | `usm;` | `ကျား` | Male |
| | `r` | `မ` | Female |
| | `om;` | `သား` | Son / Male Subject |
| | `orD;` | `သမီး` | Daughter / Female Subject |
| | `aNrmuf` | `မြောက်` | North (Latitude) |
| | `awmif` | `တောင်` | South (Latitude) |
| | `ta&&SU` | `အရှေ့` | East (Longitude) |
| | `taemuf` | `အနောက်` | West (Longitude) |
| **Planets (ဂြိုဟ်)** | `1aEG` / `we*FaEG` | `တနင်္ဂနွေ` | Sun (၁) |
| | `2vm` / `wevFm` | `တနင်္လာ` | Moon (၂) |
| | `3*g` / `t*Fg` | `အင်္ဂါ` | Mars (၃) |
| | `4[l;` / `Ak'[l;` | `ဗုဒ္ဓဟူး` | Mercury (၄) |
| | `5aw;` / `Mumoyaw;` | `ကြာသပတေး` | Jupiter (၅) |
| | `6Mum` / `aomMum` | `သောကြာ` | Venus (၆) |
| | `pae` | `စနေ` | Saturn (၀) |
| | `&&m[k` | `ရာဟု` | Rahu (၇) |
| | `udwf` | `ကိတ်` | Ketu (၈ / က) |
| | `v*f` | `လဂ်` | Lagna (Ascendant) |
| **Zodiac Signs (ရာသီ)** | `rdó` | `မိဿ` | Aries (၀) |
| | `Nyidó` | `ပြိဿ` | Taurus (၁) |
| | `arxke` | `မေထုန်` | Gemini (၂) |
| | `u&u#f` | `ကရကဋ်` | Cancer (၃) |
| | `o[f` | `သိဟ်` | Leo (၄) |
| | `uef` | `ကန်` | Virgo (၅) |
| | `wl` | `တူ` | Libra (၆) |
| | `NAdpäm` | `ဗြိစ္ဆာ` | Scorpio (၇) |
| | `"Ek` | `ဓနု` | Sagittarius (၈) |
| | `ru&m` | `မကာရ` | Capricorn (၉) |
| | `ukrf` | `ကုမ်` | Aquarius (၁၀) |
| | `rdve` | `မိန်` | Pisces (၁၁) |

---

## 2. City Coordinate Database Extraction (`Kdata4.bas` – `Kdata7.bas`)

The VB6 application embedded coordinate data across 4 code modules containing over 1,200 world cities and major Myanmar townships:

* `Kdata4.bas`: City Name (`M1$`) & Country Name (`M2$`)
* `Kdata5.bas`: Latitude Degrees (`M3$`) & Latitude Minutes (`M4$`)
* `Kdata6.bas`: Longitude Degrees (`M5$`) & Longitude Minutes (`M6$`)
* `Kdata7.bas`: Time Zone Offset in Hours (`M7$`)

### 2.1 Extraction Target: `lib/data/cities.json`

During build time, a script transforms these VB arrays into a structured, lightweight, statically bundled JSON file:

```json
[
  {
    "id": "yangon",
    "name": "YANGON",
    "nameMy": "ရန်ကုန်",
    "country": "MYANMAR",
    "lat": 16.8661,
    "latDeg": 16,
    "latMin": 52,
    "latDir": "N",
    "lon": 96.1951,
    "lonDeg": 96,
    "lonMin": 12,
    "lonDir": "E",
    "tzOffset": 6.5
  },
  {
    "id": "mandalay",
    "name": "MANDALAY",
    "nameMy": "မန္တလေး",
    "country": "MYANMAR",
    "lat": 21.9588,
    "latDeg": 21,
    "latMin": 58,
    "latDir": "N",
    "lon": 96.0891,
    "lonDeg": 96,
    "lonMin": 5,
    "lonDir": "E",
    "tzOffset": 6.5
  },
  {
    "id": "bangkok",
    "name": "BANGKOK",
    "nameMy": "ဘန်ကောက်",
    "country": "THAILAND",
    "lat": 13.7563,
    "latDeg": 13,
    "latMin": 45,
    "latDir": "N",
    "lon": 100.5018,
    "lonDeg": 100,
    "lonMin": 30,
    "lonDir": "E",
    "tzOffset": 7.0
  }
]
```

### 2.2 Client-Side City Search & Geolocation

* **Fuzzy Autocomplete**: Users can type English or Myanmar names (e.g. "Yangon" or "ရန်ကုန်") with instant instant lookup.
* **Browser GPS Detection**: The `navigator.geolocation` API allows one-click auto-detection of exact current latitude and longitude.
* **Custom Coordinates**: Users can manually type custom coordinates and time zones for any location on Earth.
