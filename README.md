# Myanmar Astronomy Horoscope Web App
# မြန်မာ ရိုးရာ ဇာတာဖွဲ့ ဝဘ်အက်ပလီကေးရှင်း (Next.js)

A modern, open-source web application for traditional Myanmar Astronomy and Horoscope Generation, ported from the historic Visual Basic 6.0 (VB6) **Surya Siddhanta (သူရိယသိဒ္ဓန္တ)** application by Kaung Paing / FOSS Myanmar.

---

## 📚 Complete Project Specifications & Architectural Plans

The planning documentation is organized into modular specifications covering the entire system from mathematical theory to UI deployment:

| Document | Description |
| :--- | :--- |
| [**01 - Architecture & Flow**](./01-architecture-and-flow.md) | High-level system architecture, Next.js tech stack, decoupled layers, and end-to-end user calculation sequence diagram. |
| [**02 - Astronomical Engine Spec**](./02-astronomical-engine-spec.md) | Surya Siddhanta mathematical constants, Ahargana (ဟရဂိုဏ်း), Tithi, true planetary longitudes, Ayanamsha trepidation, LST, and Lagna (လဂ်) spherical trigonometry. |
| [**03 - Horoscope & Vimshottari Dasa Spec**](./03-horoscope-and-dasa-spec.md) | 120-year Vimshottari Dasa (ဝိံသောတ္တရီ ဒဿာ) lifecycle generator, 27 Nakshatras (နက္ခတ်), Drekkana (တြင်း), Hora (ဟောရတ်), Day Lord (ဒိန), and Myanmar Mahabote (မဟာဘုတ်). |
| [**04 - Data Mapping & Cities Database**](./04-data-mapping-and-cities.md) | Legacy Win-Innwa pseudo-ASCII to standard Myanmar Unicode mapping dictionary, and extraction of the 1,200+ world & Myanmar city coordinates/timezones into JSON. |
| [**05 - Next.js UI & Traditional Chart Visualization**](./05-nextjs-ui-and-visualization.md) | Responsive UI component hierarchy, traditional 12-house Myanmar square chart (ရာသီစက် / ဇာတာခွင်) SVG component, interactive Dasa timeline, and printable A4 Zata certificate layout. |
| [**06 - Implementation Roadmap & Verification**](./06-implementation-roadmap-and-testing.md) | Phased 8-stage execution roadmap, parity testing strategy against original VB6 binary outputs, and automated test cases. |

---

## 🚀 Key Advantages Over the 2002 VB6 Legacy Software

1. **100% Cross-Platform**: Runs in any modern web browser on iOS, Android, macOS, Linux, and Windows without needing obsolete VB6 runtimes (`MSCAL.OCX`, `mscomct2.ocx`).
2. **Native Standard Myanmar Unicode**: Full support for standard Unicode fonts (`Pyidaungsu`, `Noto Sans Myanmar`), replacing the legacy 1990s `Win Innwa` ASCII fonts.
3. **Pure Client-Side Computation**: Instant calculation with zero server costs, capable of running completely offline as a Progressive Web App (PWA).
4. **Vector Graphics & Print Readiness**: Crisp SVG 12-house astrological charts that look stunning on retina displays and export cleanly to printable A4 PDF certificates (ဇာတာစာရွက်).
5. **Interactive Lifecycle Timeline**: Visual 120-year Dasa progress bar that highlights the subject's current age and active planetary sub-periods.
