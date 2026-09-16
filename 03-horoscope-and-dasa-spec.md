# 03 - Horoscope and Vimshottari Dasa Specification

This document details the horoscope attributes and the Vimshottari Dasa (ဝိံသောတ္တရီ ဒဿာ) life-cycle generator ported from `src/CleanVB6/Kdata1.bas` and `src/CleanVB6/Kdata2.bas`.

---

## 1. Vimshottari Dasa (ဝိံသောတ္တရီ ဒဿာ) Engine

The Vimshottari Dasa system is the foundational planetary period system in traditional Hindu and Myanmar astrology. It maps human life into a **120-year cycle** governed sequentially by nine planetary rulers (မဟာဒဿာမင်းများ).

### 1.1 Planetary Rulers and Period Durations (`y(1..9)`)

| Order | Planet Ruler (P) | Myanmar Name | Period Duration ($Y_p$) |
| :---: | :--- | :--- | :---: |
| **1** | Ketu | ကိတ် | 7 years |
| **2** | Venus | သောကြာ | 20 years |
| **3** | Sun | တနင်္ဂနွေ | 6 years |
| **4** | Moon | တနင်္လာ | 10 years |
| **5** | Mars | အင်္ဂါ | 7 years |
| **6** | Rahu | ရာဟု | 18 years |
| **7** | Jupiter | ကြာသပတေး | 16 years |
| **8** | Saturn | စနေ | 19 years |
| **9** | Mercury | ဗုဒ္ဓဟူး | 17 years |
| **Total** | | | **120 years** |

### 1.2 Birth Balance of Dasa (ဒဿာလက်ကျန်) Calculation (`Kdata2.bas`)

The starting Dasa and remaining balance at birth are determined strictly by the Moon's longitude ($\lambda_{\text{moon}}$):

1. **Nakshatra Fraction**:
   Since each of the 27 Nakshatras spans $13^\circ 20' = 13.333333^\circ$, the multiplier is $1 / 13.333333 = 0.075$:
   $$d_1 = \lambda_{\text{moon}} \times 0.075$$
   $$\text{Nakshatra Index} = \lfloor d_1 \rfloor + 1 \quad (1 \dots 27)$$
   $$\text{Fraction Remaining} = 1 - (d_1 - \lfloor d_1 \rfloor)$$

2. **Ruling Dasa Lord Index ($Q$)**:
   The 27 nakshatras repeat the 9 rulers three times:
   $$Q = \text{Nakshatra Index}$$
   $$\text{If } Q > 18 \implies Q = Q - 18$$
   $$\text{If } Q > 9 \implies Q = Q - 9$$

3. **Balance at Birth (နှစ်၊ လ၊ ရက်)**:
   $$\text{Elapsed in Period} = (1 - \text{Fraction Remaining}) \times Y(Q)$$
   $$\text{Remaining in Period (Balance)} = \text{Fraction Remaining} \times Y(Q)$$

4. **120-Year Timeline Generation**:
   Starting from the birth date + the balance of the first Dasa lord, the subsequent 8 Dasa periods succeed in fixed sequence, each adding their respective period duration.

### 1.3 Sub-Periods (Antardasa / ဘုတ်)

Within each Mahadasha (မဟာဒဿာ) of duration $D_m$ years, each Antardasa (ဘုတ်) of ruler $r$ with duration $D_r$ lasts:
$$\text{Duration of Antardasa} = \frac{D_m \times D_r}{120} \text{ years}$$

---

## 2. 27 Nakshatras (နက္ခတ် ၂၇ လုံး) (`Kdata1.bas:Lsnk`)

Each Nakshatra spans $13^\circ 20'$.

| No. | Nakshatra Name (Unicode) | Lord (ဂြိုဟ်မင်း) | Degree Range |
| :---: | :--- | :--- | :---: |
| 1 | အသဝဏီ (Ashwini) | ကိတ် (Ketu) | $0^\circ 00' - 13^\circ 20'$ |
| 2 | ဘရဏီ (Bharani) | သောကြာ (Venus) | $13^\circ 20' - 26^\circ 40'$ |
| 3 | ကြတ္တိကာ (Krittika) | တနင်္ဂနွေ (Sun) | $26^\circ 40' - 40^\circ 00'$ |
| 4 | ရောဟိဏီ (Rohini) | တနင်္လာ (Moon) | $40^\circ 00' - 53^\circ 20'$ |
| 5 | မိဂသီ (Mrigashira) | အင်္ဂါ (Mars) | $53^\circ 20' - 66^\circ 40'$ |
| 6 | အဒြ (Ardra) | ရာဟု (Rahu) | $66^\circ 40' - 80^\circ 00'$ |
| 7 | ပုဏ္ဏဖုသု (Punarvasu) | ကြာသပတေး (Jupiter) | $80^\circ 00' - 93^\circ 20'$ |
| 8 | ဖုသျှ (Pushya) | စနေ (Saturn) | $93^\circ 20' - 106^\circ 40'$ |
| 9 | အာသလိဿ (Ashlesha) | ဗုဒ္ဓဟူး (Mercury) | $106^\circ 40' - 120^\circ 00'$ |
| ... | *(Repeat cycle for Nakshatras 10–18 and 19–27)* | | |

---

## 3. Sub-Divisional Attributes (ဂြိုဟ်အင်အား နှင့် အဖွဲ့အစည်းများ)

### 3.1 Drekkana / Tarin (တြင်း)
Each $30^\circ$ zodiac sign is divided into 3 equal decans of $10^\circ$:
* 1st Decan ($0^\circ - 10^\circ$): Same sign lord.
* 2nd Decan ($10^\circ - 20^\circ$): 5th sign lord.
* 3rd Decan ($20^\circ - 30^\circ$): 9th sign lord.

### 3.2 Hora / Hawrat (ဟောရတ်)
Each sign is divided into 2 halves of $15^\circ$:
* In odd signs (မိဿ၊ မေထုန်၊ ...): 1st half is Sun (တနင်္ဂနွေ), 2nd half is Moon (တနင်္လာ).
* In even signs (ပြိဿ၊ ကရကဋ်၊ ...): 1st half is Moon (တနင်္လာ), 2nd half is Sun (တနင်္ဂနွေ).

### 3.3 Myanmar Mahabote (မဟာဘုတ် ၇ ဌာန)
The birth year in Myanmar Era ($ME$) is divided by 7:
$$\text{Remainder} = ME \pmod 7$$
The 7 houses (မဟာဘုတ်တိုင်) are arranged:
1. **ဘင်္ဂ** (Binga)
2. **အထွန်း** (Ahtun)
3. **ရာဇ** (Raza)
4. **အဓိပတိ** (Adhipati)
5. **မရဏ** (Marana)
6. **သိုက်** (Thike)
7. **ပုတိ** (Puti)

---

## 4. TypeScript Interface (`@core/dasa`)

```typescript
export interface DasaPeriod {
  lordId: number;
  lordNameMy: string;
  startDate: Date;
  endDate: Date;
  durationYears: number;
  antardasas?: AntardasaPeriod[];
}

export interface AntardasaPeriod {
  subLordId: number;
  subLordNameMy: string;
  startDate: Date;
  endDate: Date;
  durationMonths: number;
}

export interface HoroscopeSummary {
  mahabote: string;            // အဓိပတိ / အထွန်း / etc.
  dayLord: string;             // နေ့နံ (တနင်္ဂနွေ၊ တနင်္လာ...)
  birthNakshatra: string;      // နက္ခတ်အမည်
  nakshatraPada: number;       // ပါဒ် (၁ မှ ၄)
  dasaBalanceYears: number;    // ဒဿာလက်ကျန် နှစ်
  dasaBalanceMonths: number;   // လ
  dasaBalanceDays: number;     // ရက်
  currentDasa: DasaPeriod;     // လက်ရှိရောက်ဆဲ ဒဿာ
  dasaTimeline: DasaPeriod[];  // ၁၂၀ နှစ်စာ စာရင်း
}
```
