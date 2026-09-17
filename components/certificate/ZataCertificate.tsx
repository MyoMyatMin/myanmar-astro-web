"use client";

import type { HoroscopeResult, PlanetPosition } from "@/lib/core";
import ZataChartSvg from "@/components/chart/ZataChartSvg";

interface ZataCertificateProps {
  result: HoroscopeResult;
  nativeName: string;
  gender: "male" | "female";
  cityName: string;
}

export default function ZataCertificate({
  result,
  nativeName,
  gender,
  cityName,
}: ZataCertificateProps) {
  return (
    <div
      id="zata-certificate"
      className="print-container w-full max-w-[210mm] mx-auto bg-amber-50/30 text-slate-900 p-4 sm:p-8 rounded-xl sm:shadow-xl border-4 border-amber-900/60 relative overflow-hidden"
    >
      {/* Inner Decorative Golden Border */}
      <div className="border-2 border-amber-700/40 p-4 sm:p-6 rounded-lg bg-white/95 relative space-y-6">
        {/* Ornate Corner Accents */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-amber-800" />
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-amber-800" />
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-amber-800" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-amber-800" />

        {/* 1. Auspicious Sacred Header */}
        <div className="text-center space-y-1.5 border-b-2 border-amber-900/20 pb-4">
          <p className="text-xs font-semibold text-amber-950 tracking-widest">
            နမော တဿ ဘဂဝတော အရဟတော သမ္မာသမ္ဗုဒ္ဓဿ
          </p>
          <h1 className="text-xl sm:text-2xl font-bold text-amber-950 tracking-tight">
            မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော် မင်္ဂလာ မှတ်တမ်း
          </h1>
          <p className="text-xs text-slate-600 font-medium">
            Surya Siddhanta Astronomical Horoscope Certificate
          </p>
        </div>

        {/* 2. Native & Birth Details Summary Box */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/70 text-xs">
          <div>
            <span className="text-slate-500 block">ဇာတာရှင် အမည်</span>
            <span className="font-bold text-slate-900 text-sm">
              {nativeName} ({gender === "male" ? "ကျား" : "မ"})
            </span>
          </div>

          <div>
            <span className="text-slate-500 block">ခရစ်နှစ် မွေးသက္ကရာဇ်</span>
            <span className="font-semibold text-slate-800">
              {result.input.year} ခု၊ {result.input.month} လ၊ {result.input.day} ရက်
            </span>
            <span className="block text-slate-600 font-mono text-[11px]">
              {result.input.hour.toString().padStart(2, "0")}:{result.input.minute.toString().padStart(2, "0")} နာရီ
            </span>
          </div>

          <div>
            <span className="text-slate-500 block">မြန်မာသက္ကရာဇ် / နေ့နံ</span>
            <span className="font-semibold text-amber-950">
              {result.myanmarYear} ခုနှစ် ({result.weekdayNameMy}နေ့)
            </span>
            <span className="block text-slate-600 text-[11px]">
              မဟာဘုတ်: <strong>{result.mahabote}</strong>
            </span>
          </div>

          <div>
            <span className="text-slate-500 block">မွေးဖွားရာ ဒေသ</span>
            <span className="font-semibold text-slate-800 block truncate">
              {cityName}
            </span>
            <span className="block text-slate-500 font-mono text-[11px]">
              {result.input.latitude.toFixed(2)}°N, {result.input.longitude.toFixed(2)}°E
            </span>
          </div>
        </div>

        {/* 3. Astronomical Indices Bar */}
        <div className="flex flex-wrap items-center justify-between text-xs bg-slate-50 px-3.5 py-2 rounded-md border border-slate-200 text-slate-700">
          <span>ဟရဂိုဏ်း (Ahargana): <strong className="font-mono">{result.ahargana.toLocaleString()}</strong> ရက်</span>
          <span>တိထီ: <strong>{result.tithiNameMy}</strong></span>
          <span>အယနံသ: <strong className="font-mono">{result.ayanamshaDms.degrees}° {result.ayanamshaDms.minutes}&apos; {result.ayanamshaDms.seconds}&quot;</strong></span>
          <span>လဂ်: <strong className="text-amber-900">{result.lagna.signNameMy} ({result.lagna.dms.degrees}° {result.lagna.dms.minutes}&apos;)</strong></span>
        </div>

        {/* 4. Center Grid: 12-House Chart & Planetary Positions Table */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* 12-House Square Chart */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[340px]">
              <ZataChartSvg
                result={result}
                nativeName={nativeName}
                gender={gender}
                cityName={cityName}
              />
            </div>
          </div>

          {/* Planetary Longitudes Table */}
          <div className="md:col-span-6 overflow-hidden rounded-lg border border-amber-200/80 bg-white">
            <div className="bg-amber-100/70 px-3 py-1.5 border-b border-amber-200/80 text-center">
              <h3 className="font-bold text-amber-950 text-xs">
                ဂြိုဟ်တည်နေရာ အံသာလိတ္တာ ဇယား (Planetary Longitudes)
              </h3>
            </div>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] text-slate-500 font-semibold">
                  <th className="py-1.5 px-2">ဂြိုဟ်</th>
                  <th className="py-1.5 px-2">ရာသီ</th>
                  <th className="py-1.5 px-2">အံသာ</th>
                  <th className="py-1.5 px-2">နက္ခတ်</th>
                  <th className="py-1.5 px-2 text-center">ပါဒ်</th>
                  <th className="py-1.5 px-2 text-center">သွားလမ်း</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {/* Lagna */}
                <tr className="bg-amber-50/70 font-semibold text-amber-950">
                  <td className="py-1.5 px-2">လဂ်</td>
                  <td className="py-1.5 px-2">{result.lagna.signNameMy}</td>
                  <td className="py-1.5 px-2 font-mono">{result.lagna.dms.degrees}° {result.lagna.dms.minutes}&apos;</td>
                  <td className="py-1.5 px-2">{result.lagna.nakshatraNameMy}</td>
                  <td className="py-1.5 px-2 text-center font-mono">{result.lagna.pada}</td>
                  <td className="py-1.5 px-2 text-center text-slate-400">-</td>
                </tr>
                {/* 9 Planets */}
                {result.planets.map((p) => (
                  <tr key={p.nameEn} className="hover:bg-slate-50/60">
                    <td className="py-1.2 px-2 font-medium text-slate-800">{p.nameMy}</td>
                    <td className="py-1.2 px-2 text-slate-700">{p.signNameMy}</td>
                    <td className="py-1.2 px-2 font-mono text-slate-800">{p.dms.degrees}° {p.dms.minutes}&apos;</td>
                    <td className="py-1.2 px-2 text-slate-600 text-[11px]">{p.nakshatraNameMy}</td>
                    <td className="py-1.2 px-2 text-center font-mono">{p.pada}</td>
                    <td className="py-1.2 px-2 text-center">
                      {p.isRetrograde ? (
                        <span className="text-red-600 font-bold text-[10px]">ဝ</span>
                      ) : (
                        <span className="text-slate-400 text-[10px]">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5. 120-Year Vimshottari Dasa Table */}
        <div className="space-y-2 border-t-2 border-amber-900/10 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-amber-950 text-xs">
              ဝိံသောတ္တရီ မဟာဒဿာ ၁၂၀ နှစ်တာ ဇယား (120-Year Vimshottari Dasa Lifecycle)
            </h3>
            <span className="text-[11px] bg-amber-100/80 text-amber-900 px-2.5 py-0.5 rounded-full font-medium">
              မွေးဖွားလက်ကျန်: {result.dasaBalance.rulingLordNameMy} ({result.dasaBalance.years}နှစ် {result.dasaBalance.months}လ {result.dasaBalance.days}ရက်)
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5 text-center">
            {result.dasaTimeline.map((d) => (
              <div
                key={d.lordNameEn}
                className="bg-amber-50/50 border border-amber-200/60 rounded-md p-1.5 space-y-0.5"
              >
                <div className="font-bold text-amber-950 text-xs">{d.lordNameMy}</div>
                <div className="font-mono text-[10px] text-slate-500">{d.durationYears.toFixed(1)} နှစ်</div>
                <div className="font-mono text-[10px] text-slate-700">
                  အသက် {d.startAge.toFixed(0)}-{d.endAge.toFixed(0)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Auspicious Blessing & Traditional Footer */}
        <div className="border-t border-amber-800/20 pt-4 text-center space-y-1">
          <p className="text-xs font-semibold text-amber-900 italic">
            &ldquo;ဇာတာရှင်သည် အသက်ရာကျော် ရှည်ပါစေ၊ ဘေးဥပဒ် အန္တရာယ် ကင်းရှင်း၍ ကောင်းကျိုး မင်္ဂလာ အဖြာဖြာနှင့် ပြည့်စုံပါစေသတည်း။&rdquo;
          </p>
          <p className="text-[10px] text-slate-400 font-mono">
            Myanmar Traditional Astronomy • Surya Siddhanta Calculation • fossmyanmar/myanmar_astro_horo
          </p>
        </div>
      </div>
    </div>
  );
}
