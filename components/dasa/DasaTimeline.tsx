"use client";

import { useState } from "react";
import type { DasaPeriod } from "@/lib/core";
import { ChevronDown, ChevronUp, Clock, Sparkles } from "lucide-react";

interface DasaTimelineProps {
  periods: DasaPeriod[];
  birthYear: number;
  birthMonth?: number;
  birthDay?: number;
}

const PLANET_COLORS: Record<string, { bg: string; border: string; text: string; bar: string }> = {
  Ketu: { bg: "bg-slate-100", border: "border-slate-300", text: "text-slate-800", bar: "bg-slate-500" },
  Venus: { bg: "bg-fuchsia-50", border: "border-fuchsia-200", text: "text-fuchsia-950", bar: "bg-fuchsia-600" },
  Sun: { bg: "bg-orange-50", border: "border-orange-300", text: "text-orange-950", bar: "bg-orange-500" },
  Moon: { bg: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-950", bar: "bg-cyan-500" },
  Mars: { bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-950", bar: "bg-rose-600" },
  Rahu: { bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-950", bar: "bg-violet-600" },
  Jupiter: { bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-950", bar: "bg-amber-500" },
  Saturn: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-950", bar: "bg-blue-700" },
  Mercury: { bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-950", bar: "bg-teal-600" },
};

export default function DasaTimeline({
  periods,
  birthYear,
  birthMonth = 1,
  birthDay = 1,
}: DasaTimelineProps) {
  const [selectedPeriodIndex, setSelectedPeriodIndex] = useState<number | null>(null);

  // Calculate exact current date and age
  const now = new Date();
  const birthDate = new Date(birthYear, birthMonth - 1, birthDay);

  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  let days = now.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const ageDecimal = Math.max(0, years + months / 12 + days / 365.25);
  const ageDisplay = `${years} နှစ်၊ ${months} လ (${ageDecimal.toFixed(1)} နှစ်)`;

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-5 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex min-w-0 items-start gap-2 sm:items-center">
          <Clock className="mt-0.5 w-5 h-5 shrink-0 text-amber-700 sm:mt-0" />
          <h3 className="font-bold text-slate-800 text-base sm:text-lg">
            ၁၂၀ နှစ်တာ ဝိံသောတ္တရီ မဟာဒဿာ အစဉ်အတန်း (120-Year Vimshottari Dasa)
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100/70 text-amber-900 rounded-full text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-700" />
          <span>လက်ရှိအသက်: {ageDisplay}</span>
        </div>
      </div>

      {/* 1. Horizontal Lifespan Bar */}
      <div className="space-y-2">
        <div className="flex w-full h-8 sm:h-10 rounded-xl overflow-hidden shadow-inner border border-slate-200 p-0.5 bg-slate-100">
          {periods.map((period, idx) => {
            const widthPct = (period.durationYears / 120) * 100;
            const color = PLANET_COLORS[period.lordNameEn] || PLANET_COLORS.Sun;
            const isSelected = selectedPeriodIndex === idx;
            const isCurrent = now >= new Date(period.startDate) && now <= new Date(period.endDate);

            return (
              <button
                key={period.lordNameEn + idx}
                type="button"
                onClick={() =>
                  setSelectedPeriodIndex(isSelected ? null : idx)
                }
                style={{ width: `${widthPct}%` }}
                title={`${period.lordNameMy} (${period.lordNameEn}): ${period.durationYears.toFixed(1)} နှစ် [အသက် ${period.startAge.toFixed(1)} - ${period.endAge.toFixed(1)}]`}
                className={`h-full ${color.bar} relative transition-all group hover:brightness-110 flex items-center justify-center overflow-hidden border-r border-white/40 last:border-r-0 ${
                  isCurrent ? "ring-2 ring-slate-900 ring-offset-1 z-10" : ""
                } ${isSelected ? "brightness-125 scale-y-105 z-20" : ""}`}
              >
                {widthPct > 5 && (
                  <span className="text-[10px] sm:text-xs font-bold text-white drop-shadow-sm truncate px-1">
                    {period.lordNameMy}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex justify-between text-[10px] sm:text-[11px] text-slate-500 px-1 font-mono">
          <span><span className="hidden sm:inline">မွေးဖွားချိန် </span>(Age 0)</span>
          <span>Age 60</span>
          <span>Age 120</span>
        </div>

        <div className="flex gap-x-3 gap-y-1.5 overflow-x-auto pb-1 text-[10px] text-slate-600 no-scrollbar sm:flex-wrap" aria-label="Dasa planet color legend">
          {periods.map((period, idx) => {
            const color = PLANET_COLORS[period.lordNameEn] || PLANET_COLORS.Sun;
            return (
              <span key={`${period.lordNameEn}-legend-${idx}`} className="inline-flex shrink-0 items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${color.bar}`} aria-hidden="true" />
                {period.lordNameMy} <span className="text-slate-400">({period.lordNameEn})</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* 2a. Dasa Period Cards (mobile) */}
      <div className="space-y-2 sm:hidden">
        {periods.map((period, idx) => {
          const color = PLANET_COLORS[period.lordNameEn] || PLANET_COLORS.Sun;
          const isSelected = selectedPeriodIndex === idx;
          const isCurrent = now >= new Date(period.startDate) && now <= new Date(period.endDate);

          return (
            <button
              key={period.lordNameEn + idx}
              type="button"
              onClick={() => setSelectedPeriodIndex(isSelected ? null : idx)}
              className={`w-full rounded-xl border p-3 text-left transition-colors ${
                isCurrent
                  ? "border-amber-300 bg-amber-50"
                  : isSelected
                  ? "border-slate-300 bg-slate-50"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className={`h-3 w-3 shrink-0 rounded-full ${color.bar}`} />
                  <span className="truncate text-sm font-semibold text-slate-800">
                    {period.lordNameMy} ({period.lordNameEn})
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {isCurrent && (
                    <span className="rounded-full border border-amber-300 bg-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                      လက်ရှိ
                    </span>
                  )}
                  {isSelected ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-slate-200/80 pt-2 text-[11px] text-slate-600">
                <span>စတင်: <b className="font-mono text-slate-800">{period.startDate.split("T")[0]}</b></span>
                <span>ဆုံး: <b className="font-mono text-slate-800">{period.endDate.split("T")[0]}</b></span>
                <span>ကာလ: <b className="text-slate-800">{period.durationYears.toFixed(1)} နှစ်</b></span>
                <span>အသက်: <b className="text-slate-800">{period.startAge.toFixed(1)}–{period.endAge.toFixed(1)}</b></span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 2b. Dasa Periods Table (tablet and desktop) */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-slate-50/70">
              <th className="py-2.5 px-3">စိုးမိုးသောဂြိုဟ်</th>
              <th className="py-2.5 px-3">စတင်သည့်ရက်</th>
              <th className="py-2.5 px-3">ပြီးဆုံးသည့်ရက်</th>
              <th className="py-2.5 px-3">ကာလ (နှစ်)</th>
              <th className="py-2.5 px-3">သက်ရောက်အသက်</th>
              <th className="py-2.5 px-3 text-center">အခြေအနေ</th>
              <th className="py-2.5 px-3 text-right">အသေးစိတ်</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {periods.map((period, idx) => {
              const color = PLANET_COLORS[period.lordNameEn] || PLANET_COLORS.Sun;
              const isSelected = selectedPeriodIndex === idx;
              const isCurrent = now >= new Date(period.startDate) && now <= new Date(period.endDate);

              return (
                <tr
                  key={period.lordNameEn + idx}
                  onClick={() => setSelectedPeriodIndex(isSelected ? null : idx)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedPeriodIndex(isSelected ? null : idx);
                    }
                  }}
                  tabIndex={0}
                  aria-expanded={isSelected}
                  className={`cursor-pointer transition-colors ${
                    isCurrent
                      ? "bg-amber-50/80 font-medium"
                      : isSelected
                      ? "bg-slate-50"
                      : "hover:bg-slate-50/60"
                  }`}
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${color.bar}`} />
                      <span className="font-semibold text-slate-800">
                        {period.lordNameMy} ({period.lordNameEn})
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600 text-xs">
                    {period.startDate.split("T")[0]}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600 text-xs">
                    {period.endDate.split("T")[0]}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-700 text-xs">
                    {period.durationYears.toFixed(1)} နှစ်
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-700 text-xs">
                    {period.startAge.toFixed(1)} မှ {period.endAge.toFixed(1)} ထိ
                  </td>
                  <td className="py-3 px-3 text-center">
                    {isCurrent ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-200 text-amber-900 border border-amber-300 animate-pulse">
                        လက်ရှိရောက်ဆဲ ◄
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">-</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right text-slate-400">
                    {isSelected ? (
                      <ChevronUp className="w-4 h-4 inline" />
                    ) : (
                      <ChevronDown className="w-4 h-4 inline" />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 3. Expandable Antardasa Breakdown */}
      {selectedPeriodIndex !== null && periods[selectedPeriodIndex] && (
        <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-200 space-y-3">
          <div className="flex flex-col gap-1 border-b border-slate-200 pb-2 sm:flex-row sm:items-center sm:justify-between">
            <h4 className="font-semibold text-slate-800 text-sm">
              {periods[selectedPeriodIndex].lordNameMy} မဟာဒဿာ အတွင်း စိုးမိုးသော အန္တရဒဿာ (Antardasa Sub-periods)
            </h4>
            <span className="text-xs text-slate-500 font-mono">
              စုစုပေါင်း {periods[selectedPeriodIndex].durationYears.toFixed(1)} နှစ်
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {periods[selectedPeriodIndex].antardasas.map((sub, sIdx) => (
              <div
                key={sub.subLordNameEn + sIdx}
                className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-xs flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-medium text-slate-800">
                    {sub.subLordNameMy} ({sub.subLordNameEn})
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    {sub.startDate.split("T")[0]} မှ
                  </div>
                </div>
                <div className="font-mono font-semibold text-amber-800 text-right">
                  {sub.durationMonths.toFixed(1)} လ
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
