"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { calculateHoroscope, type HoroscopeResult } from "@/lib/core";
import BirthDataForm, { type BirthFormData } from "@/components/form/BirthDataForm";
import ZataChartSvg from "@/components/chart/ZataChartSvg";
import DasaTimeline from "@/components/dasa/DasaTimeline";
import PlanetaryTable from "@/components/chart/PlanetaryTable";
import Link from "next/link";
import {
  Sparkles,
  Sun,
  Printer,
  Bot,
  UserRound,
  LayoutGrid,
  Clock3,
  TableProperties,
  CheckCircle2,
} from "lucide-react";
import LlmExportModal from "@/components/export/LlmExportModal";

export default function Home() {
  const [formData, setFormData] = useState<BirthFormData>({
    name: "မောင်မောင်",
    gender: "male",
    year: 1995,
    month: 5,
    day: 15,
    hour: 8,
    minute: 30,
    cityName: "Yangon (ရန်ကုန်)",
    latitude: 16.7833,
    longitude: 96.1667,
    tzOffset: 6.5,
  });

  const [isCalculating, setIsCalculating] = useState(false);
  const [isLlmModalOpen, setIsLlmModalOpen] = useState(false);
  const [showResultUpdated, setShowResultUpdated] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [activeSection, setActiveSection] = useState("birth-data");
  const [isHeaderCompact, setIsHeaderCompact] = useState(false);
  const chartSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsHeaderCompact(window.scrollY > 120);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["birth-data", "chart", "dasa", "planets"];
    const updateActiveSection = () => {
      if (window.scrollY < 180) {
        setActiveSection("birth-data");
        return;
      }

      const activationLine = window.innerWidth < 640 ? 170 : 160;
      let current = "chart";
      sectionIds.slice(2).forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= activationLine) current = id;
      });
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // Compute horoscope reactively based on formData
  const result: HoroscopeResult = useMemo(() => {
    return calculateHoroscope({
      year: formData.year,
      month: formData.month,
      day: formData.day,
      hour: formData.hour,
      minute: formData.minute,
      second: 0,
      latitude: formData.latitude,
      longitude: formData.longitude,
      timezoneOffset: formData.tzOffset,
    });
  }, [formData]);

  const handleFormSubmit = (newData: BirthFormData) => {
    setIsCalculating(true);
    setFormData(newData);
    setIsFormDirty(false);
    setTimeout(() => {
      setIsCalculating(false);
      setHasGenerated(true);
      setShowResultUpdated(true);
      chartSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => setShowResultUpdated(false), 3500);
    }, 250);
  };

  const printUrl = `/print?name=${encodeURIComponent(formData.name)}&gender=${formData.gender}&year=${formData.year}&month=${formData.month}&day=${formData.day}&hour=${formData.hour}&minute=${formData.minute}&cityName=${encodeURIComponent(formData.cityName)}&lat=${formData.latitude}&lon=${formData.longitude}&tz=${formData.tzOffset}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-gradient-to-b from-slate-50 via-amber-50/20 to-slate-100 text-slate-900 pb-10 sm:pb-16">
      {/* Header Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-amber-900/10 shadow-xs">
        <div className={`max-w-7xl mx-auto px-3 sm:px-6 flex gap-3 sm:flex-row sm:items-center sm:justify-between sm:py-3.5 ${isHeaderCompact ? "flex-row items-center py-2" : "flex-col py-3"}`}>
          <div className={`${isHeaderCompact ? "hidden" : "flex"} min-w-0 items-center gap-2.5 sm:flex sm:gap-3`}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-br from-amber-700 to-amber-950 flex items-center justify-center text-amber-200 shadow-md">
              <Sun className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm min-[360px]:text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug">
                မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော်
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Modern Surya Siddhanta Vedic-Myanmar Horoscope System • 100% Client-Side Engine
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              ၃၃၀ မြို့နယ် အပြည့်အစုံ + အပြန်အလှန်မြေပုံ
            </span>

            <button
              type="button"
              onClick={() => setIsLlmModalOpen(true)}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-[11px] min-[360px]:text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-amber-200" />
              <span className="sm:hidden">AI Prompt</span>
              <span className="hidden sm:inline">AI အတွက် ကူးယူရန်</span>
            </button>

            <Link
              href={printUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[11px] min-[360px]:text-xs font-semibold shadow-xs transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="sm:hidden">A4 / Print</span>
              <span className="hidden sm:inline">ဇာတာစာရွက် ထုတ်ရန်</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-8">
        <nav
          aria-label="Page sections"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 no-scrollbar"
        >
          {[
            { href: "#birth-data", label: "အချက်အလက်", sublabel: "Input", icon: UserRound },
            { href: "#chart", label: "ဇာတာခွင်", sublabel: "Chart", icon: LayoutGrid },
            { href: "#dasa", label: "ဒသာကာလ", sublabel: "Timeline", icon: Clock3 },
            { href: "#planets", label: "ဂြိုဟ်ဇယား", sublabel: "Positions", icon: TableProperties },
          ].map((item, index) => {
            const Icon = item.icon;
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(item.href.slice(1))}
                aria-current={isActive ? "location" : undefined}
                className={`group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 sm:flex-1 sm:justify-center ${
                  isActive
                    ? "border-amber-300 bg-amber-50 text-amber-950 shadow-xs"
                    : "border-slate-200 bg-white/70 text-slate-600 hover:border-amber-200 hover:bg-white hover:text-slate-900"
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-[10px] text-slate-500 group-hover:bg-amber-100 group-hover:text-amber-800">
                  {index + 1}
                </span>
                <Icon className="h-4 w-4 text-amber-700" />
                <span>{item.label} <span className="font-normal text-slate-400">({item.sublabel})</span></span>
              </a>
            );
          })}
        </nav>

        {/* Top Grid: Form (Left) & Traditional 12-House Square Chart (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Input Form (5 cols) */}
          <section id="birth-data" className="scroll-mt-40 lg:col-span-5 space-y-6" aria-labelledby="birth-data-title">
            <div className="border-b border-slate-200 pb-2">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-amber-700">Step 1 · Birth details</div>
              <h2 id="birth-data-title" className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span>ဇာတာရှင် အချက်အလက် ဖြည့်သွင်းရန်</span>
              </h2>
              <p className="text-xs text-slate-500">
                မွေးနေ့ရက်၊ အချိန် နှင့် ဒေသကို ရွေးချယ်ပါ
              </p>
            </div>

            <BirthDataForm
              initialData={formData}
              onSubmit={handleFormSubmit}
              onDirty={() => setIsFormDirty(true)}
              isCalculating={isCalculating}
            />
          </section>

          {/* Right Column: Traditional Myanmar 12-House Square Chart (7 cols) */}
          <section
            id="chart"
            ref={chartSectionRef}
            className="scroll-mt-40 lg:col-span-7 flex flex-col items-center space-y-4"
            aria-labelledby="chart-title"
            aria-busy={isCalculating}
          >
            <div className="w-full border-b border-slate-200 pb-3">
              <div className="min-w-0">
                <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-amber-700">Step 2 · Your result</div>
                <h2 id="chart-title" className="text-base sm:text-lg font-bold text-slate-800">
                  ရာသီစက် ဇာတာခွင် (Traditional Horoscope Chart)
                </h2>
                <p className="text-xs text-slate-500">
                  အကွက်များကို နှိပ်၍ ဂြိုဟ်တို့၏ တည်နေရာ အသေးစိတ်ကို ကြည့်ရှုနိုင်ပါသည်
                </p>
              </div>
            </div>

            {!hasGenerated && (
              <div className="flex w-full items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs text-sky-900">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
                <span><strong>နမူနာဇာတာ:</strong> လက်ရှိပြထားသော ရလဒ်သည် နမူနာအချက်အလက်ဖြစ်သည်။ သင့်အချက်အလက်ဖြည့်ပြီး “ဇာတာဖွဲ့မည်” ကို နှိပ်ပါ။</span>
              </div>
            )}

            {hasGenerated && isFormDirty && (
              <div role="status" className="flex w-full items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>အချက်အလက် ပြောင်းလဲထားပါသည်။ ရလဒ်အသစ်ရရန် “ဇာတာဖွဲ့မည်” ကို ထပ်နှိပ်ပါ။</span>
              </div>
            )}

            {showResultUpdated && !isFormDirty && (
              <div
                role="status"
                aria-live="polite"
                className="flex w-full items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>ဇာတာတော်ကို အချက်အလက်အသစ်ဖြင့် တွက်ချက်ပြီးပါပြီ။</span>
              </div>
            )}

            <ZataChartSvg
              result={result}
              nativeName={formData.name}
              gender={formData.gender}
              cityName={formData.cityName}
            />
          </section>
        </div>

        {/* Bottom Section 1: 120-Year Vimshottari Dasa Timeline */}
        <section id="dasa" className="w-full scroll-mt-32" aria-label="Dasa timeline">
          <DasaTimeline
            periods={result.dasaTimeline}
            birthYear={formData.year}
            birthMonth={formData.month}
            birthDay={formData.day}
          />
        </section>

        {/* Bottom Section 2: Detailed Planetary Positions Table */}
        <section id="planets" className="w-full scroll-mt-32" aria-label="Planetary positions">
          <PlanetaryTable result={result} />
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 border-t border-slate-200 text-center text-xs text-slate-500 space-y-1">
        <p>
          မူလ Visual Basic 6.0 သူရိယသိဒ္ဓန္တ ဆော့ဝဲကို အခြေခံ၍ Next.js နှင့် Modern TypeScript ဖြင့် ပြန်လည် တည်ဆောက်ထားပါသည်။
        </p>
        <p className="font-mono text-slate-400">
          Myanmar Astronomy Horoscope (Surya Siddhanta) • Open Source
        </p>
      </footer>

      {/* AI / LLM Export Modal */}
      <LlmExportModal
        isOpen={isLlmModalOpen}
        onClose={() => setIsLlmModalOpen(false)}
        result={result}
        nativeName={formData.name}
        gender={formData.gender}
        cityName={formData.cityName}
      />
    </div>
  );
}
