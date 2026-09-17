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
  Ketu: { bg: "bg-slate-100", border: "border-slate-300", text: "text-slate-800", bar: "bg-slate-400" },
  Venus: { bg: "bg-pink-50", border: "border-pink-200", text: "text-pink-900", bar: "bg-pink-400" },
  Sun: { bg: "bg-amber-50", border: "border-amber-300", text: "text-amber-900", bar: "bg-amber-500" },
  Moon: { bg: "bg-sky-50", border: "border-sky-200", text: "text-sky-900", bar: "bg-sky-400" },
  Mars: { bg: "bg-red-50", border: "border-red-200", text: "text-red-900", bar: "bg-red-500" },
  Rahu: { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-900", bar: "bg-indigo-500" },
  Jupiter: { bg: "bg-yellow-50", border: "border-yellow-300", text: "text-yellow-950", bar: "bg-yellow-500" },
  Saturn: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-950", bar: "bg-blue-600" },
  Mercury: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-900", bar: "bg-emerald-500" },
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
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-700" />
          <h3 className="font-bold text-slate-800 text-lg">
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

        <div className="flex justify-between text-[11px] text-slate-500 px-1 font-mono">
          <span>မွေးဖွားချိန် (Age 0)</span>
          <span>၆၀ နှစ် (Age 60)</span>
          <span>၁၂၀ နှစ် (Age 120)</span>
        </div>
      </div>

      {/* 2. Dasa Periods Table */}
      <div className="overflow-x-auto">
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
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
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
