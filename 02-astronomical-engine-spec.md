# 02 - Astronomical Engine Specification (Surya Siddhanta)

This specification defines the astronomical formulas and conversion steps ported from `src/CleanVB6/Kdata3.bas` and `src/CleanVB6/KDATA.frm`.

---

## 1. Fundamental Constants of Surya Siddhanta

In the Surya Siddhanta (သူရိယသိဒ္ဓန္တ) astronomical model, celestial periods are defined relative to a **Mahayuga** (or Chaturyuga) of $4{,}320{,}000$ solar years:

| Parameter | Symbol | Surya Siddhanta Value | VB6 Constant |
| :--- | :---: | :--- | :--- |
| **Solar Years in Mahayuga** | $C$ | $4{,}320{,}000$ | `c = 4320000#` |
| **Savana (Civil) Days in Mahayuga** | $A$ | $1{,}577{,}917{,}828$ | `a = 1577917828#` |
| **Chandra (Lunar) Months in Mahayuga** | $B$ | $1{,}603{,}000{,}080$ | `b = 1603000080#` |
| **Adhimasa (Intercalary Months)** | $K$ | $B - (C \times 12) = 25{,}082{,}252$ | `ak = 25082252#` |
| **Obliquity of Ecliptic ($\epsilon$)** | $\epsilon$ | $23^\circ 27' = 23.45^\circ$ | `23.45` |
| **Radian Conversion** | $r$ | $180 / \pi \approx 57.295779513$ | `r = 57.295779513` |

---

## 2. Ahargana (ဟရဂိုဏ်း) & Tithi Calculation (`Kdata3.bas`)

The Ahargana is the count of civil elapsed days from the beginning of the **Kali Yuga** epoch (midnight/sunrise of 17/18 February 3102 BCE):

### 2.1 Kali Yuga Elapsed Years
Given standard Julian Day ($JD$) or calendar year:
$$Kali = \text{Elapsed Kali Yuga Years}$$

### 2.2 Savana Days (Civil Days)
$$\text{Sawana} = \frac{A \times Kali}{C}$$
$$\text{Haragone (Ahargana)} = \lfloor \text{Sawana} \rfloor$$
$$\text{Remainder} = (A \times Kali) - (\text{Haragone} \times C)$$
$$\text{If Remainder} > 0 \implies \text{Haragone} = \text{Haragone} + 1$$

### 2.3 Day of the Week (ဝါရ)
The day of the week is determined directly from the Ahargana:
$$Dy = (\text{Haragone} + 5) \pmod 7$$
Where:
* $0$ = Saturday (စနေ)
* $1$ = Sunday (တနင်္ဂနွေ)
* $2$ = Monday (တနင်္လာ)
* $3$ = Tuesday (အင်္ဂါ)
* $4$ = Wednesday (ဗုဒ္ဓဟူး)
* $5$ = Thursday (ကြာသပတေး)
* $6$ = Friday (သောကြာ)

### 2.4 Tithi (တိထီ - Lunar Day)
$$Q = \frac{\text{Haragone} \times K}{A}$$
$$Tithi = \text{Haragone} + \lfloor Q \rfloor$$
$$\text{Candramasa (Lunar Months)} = \lfloor Tithi / 30 \rfloor$$
$$\text{Current Tithi (1 to 30)} = Tithi - (\text{Candramasa} \times 30)$$

---

## 3. Precession of Equinoxes / Ayanamsha (အယနံသ)

The Surya Siddhanta utilizes a trepidation/oscillation model of precession:

```typescript
// Ported from KDATA.frm (Rem AYANA)
const presgRaw = Math.floor((kali + 88) / 1800);
const presg = ((presgRaw / 4) - Math.floor(presgRaw / 4)) * 4;

let pres = (kali + 88) * 0.015;
pres = pres - Math.floor(pres / 27) * 27;

if (presg === 1 || presg === 3) {
  pres = 27 - pres + 0.015;
}
// pres represents the Ayanamsha degrees
```

---

## 4. Planetary Longitudes (ဂြိုဟ်တို့၏ တည်နေရာများ)

For each planet (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu):

1. **Mean Longitude ($M$)**:
   Computed from the revolutions in a Mahayuga multiplied by Ahargana.
2. **Manda Correction (Equation of Center - ပထမမန္ဒပြင်ခြင်း)**:
   Accounts for elliptical eccentricity using the planet's apogee (mandocca).
3. **Sighra Correction (Second Correction - သီဃြပြင်ခြင်း)**:
   Accounts for heliocentric perspective relative to the Sun.
4. **True Longitude (သုဒ္ဓဂြိုဟ်)**:
   $$P_{\text{true}} = M + \Delta M_{\text{manda}} + \Delta M_{\text{sighra}} \pmod{360^\circ}$$
5. **Rahu (ရာဟု) and Ketu (ကိတ်)**:
   * Rahu revolves backwards (retrograde motion).
   * Ketu is exactly opposite Rahu:
     $$\text{Ketu} = (\text{Rahu} + 180^\circ) \pmod{360^\circ}$$

---

## 5. Local Sidereal Time (LST) & Ascendant / Lagna (လဂ်)

The calculation of the Ascendant (Lagna) is done via spherical trigonometry using the local geographic latitude ($\phi$) and Local Sidereal Time ($LST$):

### 5.1 Local Sidereal Time ($LST$)
$$LST_{\text{hours}} = LST_0 + (HH + MM / 60 + SS / 3600) \times 1.0027379 + \frac{\text{Longitude}}{15}$$
$$LST_{\text{degrees}} = LST_{\text{hours}} \times 15^\circ$$

### 5.2 Lagna Formula (`KDATA.frm:L3078`)
$$\text{Quadrant offset } Q_1 = \begin{cases} 180^\circ & \text{if } \lfloor LST_{\text{hours}} / 6 \rfloor \in \{1, 2\} \\ 360^\circ & \text{if } \lfloor LST_{\text{hours}} / 6 \rfloor = 3 \\ 0^\circ & \text{otherwise} \end{cases}$$

$$\text{Term} = \frac{\sin(23.45^\circ) \times \tan(\phi)}{\cos(LST)} + \cos(23.45^\circ) \times \tan(LST)$$
$$\text{Lagna} = \arctan(\text{Term}) + 90^\circ + Q_1 - \text{Ayanamsha}$$

### 5.3 Midheaven ($MC$ / 10th House) & House Cusps
$$H_{10} = \arctan\left(\frac{\tan(LST)}{\cos(23.45^\circ)}\right) + Q_1 - \text{Ayanamsha}$$
$$H_4 = H_{10} + 180^\circ$$
$$ad_1 = \frac{H_4 - H_1}{6}, \quad ad_2 = 30^\circ - ad_1$$

---

## 6. TypeScript Module Contract (`@core/astro`)

```typescript
export interface AstroInput {
  year: number;          // CE Year (e.g. 1995)
  month: number;         // Month (1 - 12)
  day: number;           // Day (1 - 31)
  hour: number;          // Hour (0 - 23)
  minute: number;        // Minute (0 - 59)
  second?: number;       // Second (0 - 59, default 0)
  latitude: number;      // Decimal degrees (+ for North, - for South)
  longitude: number;     // Decimal degrees (+ for East, - for West)
  timezoneOffset: number;// Timezone offset in hours (e.g. +6.5 for Myanmar)
}

export interface PlanetPosition {
  id: number;            // 1: Sun, 2: Moon, 3: Mars, 4: Mercury, 5: Jupiter, 6: Venus, 7: Saturn, 8: Rahu, 9: Ketu
  nameMy: string;        // တနင်္ဂနွေ, တနင်္လာ, ...
  signIndex: number;     // 0 (Aries/မိဿ) to 11 (Pisces/မိန်)
  degreeInSign: number;  // 0 - 29.999°
  totalDegree: number;   // 0 - 359.999°
  isRetrograde: boolean; // သွားလမ်းနောက်ပြန်
  declination: number;   // ဒိဂရီ ပမာဏ
}

export interface AstroCalculationResult {
  kaliYear: number;
  ahargana: number;
  weekday: number;
  ayanamsha: number;
  lagna: PlanetPosition;
  planets: PlanetPosition[];
  houses: number[]; // 12 house cusps in degrees
}
```
