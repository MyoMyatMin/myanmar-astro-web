"use client";

import { useState, useMemo } from "react";
import { calculateHoroscope, type HoroscopeResult } from "@/lib/core";
import BirthDataForm, { type BirthFormData } from "@/components/form/BirthDataForm";
import ZataChartSvg from "@/components/chart/ZataChartSvg";
import DasaTimeline from "@/components/dasa/DasaTimeline";
import PlanetaryTable from "@/components/chart/PlanetaryTable";
import Link from "next/link";
import { Sparkles, Moon, Sun, BookOpen, Printer, Bot } from "lucide-react";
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
    setTimeout(() => {
      setIsCalculating(false);
    }, 200);
  };

  const printUrl = `/print?name=${encodeURIComponent(formData.name)}&gender=${formData.gender}&year=${formData.year}&month=${formData.month}&day=${formData.day}&hour=${formData.hour}&minute=${formData.minute}&cityName=${encodeURIComponent(formData.cityName)}&lat=${formData.latitude}&lon=${formData.longitude}&tz=${formData.tzOffset}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-amber-50/20 to-slate-100 text-slate-900 pb-16">
      {/* Header Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-amber-900/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-amber-950 flex items-center justify-center text-amber-200 shadow-md">
              <Sun className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-tight">
                မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော်
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Modern Surya Siddhanta Vedic-Myanmar Horoscope System • 100% Client-Side Engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              ၃၃၀ မြို့နယ် အပြည့်အစုံ + အပြန်အလှန်မြေပုံ
            </span>

            <button
              type="button"
              onClick={() => setIsLlmModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900 text-white rounded-lg text-xs font-semibold shadow-xs transition-all cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-amber-200" />
              <span>AI အတွက် ကူးယူရန်</span>
            </button>

            <Link
              href={printUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-xs transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>ဇာတာစာရွက် ထုတ်ရန်</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Top Grid: Form (Left) & Traditional 12-House Square Chart (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Input Form (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-slate-200 pb-2">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span>ဇာတာရှင် အချက်အလက် ဖြည့်သွင်းရန်</span>
              </h2>
              <p className="text-xs text-slate-500">
                မွေးနေ့ရက်၊ အချိန် နှင့် ဒေသကို ရွေးချယ်ပါ
              </p>
            </div>

            <BirthDataForm
              initialData={formData}
              onSubmit={handleFormSubmit}
              isCalculating={isCalculating}
            />
          </div>

          {/* Right Column: Traditional Myanmar 12-House Square Chart (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center space-y-4">
            <div className="w-full border-b border-slate-200 pb-2 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  ရာသီစက် ဇာတာခွင် (Traditional Horoscope Chart)
                </h2>
                <p className="text-xs text-slate-500">
                  အကွက်များကို နှိပ်၍ ဂြိုဟ်တို့၏ တည်နေရာ အသေးစိတ်ကို ကြည့်ရှုနိုင်ပါသည်
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsLlmModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5 text-amber-200" />
                  <span>AI Prompt ကူးယူရန်</span>
                </button>

                <Link
                  href={printUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>A4 ဇာတာစာရွက်</span>
                </Link>
              </div>
            </div>

            <ZataChartSvg
              result={result}
              nativeName={formData.name}
              gender={formData.gender}
              cityName={formData.cityName}
            />
          </div>
        </div>

        {/* Bottom Section 1: 120-Year Vimshottari Dasa Timeline */}
        <div className="w-full">
          <DasaTimeline
            periods={result.dasaTimeline}
            birthYear={formData.year}
            birthMonth={formData.month}
            birthDay={formData.day}
          />
        </div>

        {/* Bottom Section 2: Detailed Planetary Positions Table */}
        <div className="w-full">
          <PlanetaryTable result={result} />
        </div>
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
