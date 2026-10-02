"use client";

import type { HoroscopeResult } from "@/lib/core";
import { Compass } from "lucide-react";

interface PlanetaryTableProps {
  result: HoroscopeResult;
}

export default function PlanetaryTable({ result }: PlanetaryTableProps) {
  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-4">
      <div className="flex items-start gap-2 border-b border-slate-100 pb-3 sm:items-center">
        <Compass className="mt-0.5 w-5 h-5 shrink-0 text-amber-700 sm:mt-0" />
        <h3 className="font-bold text-slate-800 text-base sm:text-lg">
          ဂြိုဟ်တို့၏ တည်နေရာ အသေးစိတ်ဇယား (Planetary Positions)
        </h3>
      </div>

      <div className="space-y-2 sm:hidden">
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-amber-950">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-700 text-[11px] text-white">လ</span>
              <span>လဂ် (Ascendant)</span>
            </div>
            <span className="text-xs font-semibold text-amber-900">{result.lagna.signNameMy}</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-amber-200/70 pt-2 text-[11px] text-slate-600">
            <span>DMS: <b className="font-mono text-slate-800">{result.lagna.dms.formatted}</b></span>
            <span>နက္ခတ်: <b className="text-slate-800">{result.lagna.nakshatraNameMy}</b></span>
            <span>ပါဒ်: <b className="text-slate-800">{result.lagna.pada}</b></span>
            <span>တြင်း: <b className="text-slate-800">{result.lagna.drekkanaLordMy}</b></span>
            <span>ဟောရတ်: <b className="text-slate-800">{result.lagna.horaLordMy}</b></span>
          </div>
        </div>

        {result.planets.map((p) => (
          <div key={p.nameEn} className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-800">{p.nameMy} ({p.nameEn})</span>
              {p.isRetrograde ? (
                <span className="rounded bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">နောက်ပြန် (ဝ)</span>
              ) : (
                <span className="text-[11px] text-slate-400">တိုက်ရိုက်</span>
              )}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 border-t border-slate-100 pt-2 text-[11px] text-slate-600">
              <span>ရာသီ: <b className="text-slate-800">{p.signNameMy} ({p.signNameEn})</b></span>
              <span>DMS: <b className="font-mono text-slate-800">{p.dms.formatted}</b></span>
              <span>နက္ခတ်: <b className="text-slate-800">{p.nakshatraNameMy}</b></span>
              <span>ပါဒ်: <b className="text-slate-800">{p.pada}</b></span>
              <span>တြင်း: <b className="text-slate-800">{p.drekkanaLordMy}</b></span>
              <span>ဟောရတ်: <b className="text-slate-800">{p.horaLordMy}</b></span>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 bg-slate-50/70">
              <th className="py-2.5 px-3">ဂြိုဟ် (Planet)</th>
              <th className="py-2.5 px-3">ရာသီ (Zodiac Sign)</th>
              <th className="py-2.5 px-3">အံသာ/လိတ္တာ (DMS)</th>
              <th className="py-2.5 px-3">နက္ခတ် (Nakshatra)</th>
              <th className="py-2.5 px-3 text-center">ပါဒ် (Pada)</th>
              <th className="py-2.5 px-3">တြင်း (Drekkana)</th>
              <th className="py-2.5 px-3">ဟောရတ် (Hora)</th>
              <th className="py-2.5 px-3 text-center">သွားလမ်း (Motion)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {/* 1. Lagna (Ascendant) */}
            <tr className="bg-amber-50/60 font-medium">
              <td className="py-2.5 px-3">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-700 text-white font-bold text-[11px] flex items-center justify-center shadow-xs">
                    လ
                  </span>
                  <span className="font-bold text-amber-950">
                    လဂ် (Lagna / Ascendant)
                  </span>
                </div>
              </td>
              <td className="py-2.5 px-3 text-slate-800">
                {result.lagna.signNameMy} ({result.lagna.signNameEn})
              </td>
              <td className="py-2.5 px-3 font-mono text-slate-800 text-xs">
                {result.lagna.dms.degrees}° {result.lagna.dms.minutes}&apos; {result.lagna.dms.seconds}&quot;
              </td>
              <td className="py-2.5 px-3 text-slate-700">
                {result.lagna.nakshatraNameMy}
              </td>
              <td className="py-2.5 px-3 text-center font-mono text-slate-700">
                {result.lagna.pada}
              </td>
              <td className="py-2.5 px-3 text-slate-700">
                {result.lagna.drekkanaLordMy}
              </td>
              <td className="py-2.5 px-3 text-slate-700">
                {result.lagna.horaLordMy}
              </td>
              <td className="py-2.5 px-3 text-center text-slate-400">
                -
              </td>
            </tr>

            {/* 2. Planets */}
            {result.planets.map((p) => (
              <tr key={p.nameEn} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-2.5 px-3">
                  <span className="font-semibold text-slate-800">
                    {p.nameMy} ({p.nameEn})
                  </span>
                </td>
                <td className="py-2.5 px-3 text-slate-700">
                  {p.signNameMy} ({p.signNameEn})
                </td>
                <td className="py-2.5 px-3 font-mono text-slate-800 text-xs">
                  {p.dms.degrees}° {p.dms.minutes}&apos; {p.dms.seconds}&quot;
                </td>
                <td className="py-2.5 px-3 text-slate-700">
                  {p.nakshatraNameMy}
                </td>
                <td className="py-2.5 px-3 text-center font-mono text-slate-700">
                  {p.pada}
                </td>
                <td className="py-2.5 px-3 text-slate-700">
                  {p.drekkanaLordMy}
                </td>
                <td className="py-2.5 px-3 text-slate-700">
                  {p.horaLordMy}
                </td>
                <td className="py-2.5 px-3 text-center">
                  {p.isRetrograde ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-700">
                      နောက်ပြန် (ဝ)
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">တိုက်ရိုက်</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
