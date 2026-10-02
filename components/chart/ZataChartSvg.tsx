"use client";

import { useState } from "react";
import type { HoroscopeResult, PlanetPosition } from "@/lib/core";

interface ZataChartSvgProps {
  result: HoroscopeResult;
  nativeName?: string;
  gender?: "male" | "female";
  cityName?: string;
}

// Traditional Myanmar Astrological Glyphs for 9 Planets
const PLANET_GLYPHS: Record<string, { glyph: string; nameMy: string }> = {
  Sun: { glyph: "၁", nameMy: "တနင်္ဂနွေ" },
  Moon: { glyph: "၂", nameMy: "တနင်္လာ" },
  Mars: { glyph: "၃", nameMy: "အင်္ဂါ" },
  Mercury: { glyph: "၄", nameMy: "ဗုဒ္ဓဟူး" },
  Jupiter: { glyph: "၅", nameMy: "ကြာသပတေး" },
  Venus: { glyph: "၆", nameMy: "သောကြာ" },
  Saturn: { glyph: "၀", nameMy: "စနေ" },
  Rahu: { glyph: "၇", nameMy: "ရာဟု" },
  Ketu: { glyph: "၈", nameMy: "ကိတ်" },
};

// Grid cell definitions for traditional 4x4 Myanmar Zata Chart
// Signs: 0=Aries (မိဿ) ... 11=Pisces (မိန်)
interface HouseCell {
  signIndex: number;
  row: number; // 0 to 3
  col: number; // 0 to 3
  signNameMy: string;
  signNameEn: string;
  myanmarNumber: string;
}

const HOUSE_CELLS: HouseCell[] = [
  // Top Row (Cols 0 to 3)
  { signIndex: 11, row: 0, col: 0, signNameMy: "မိန်", signNameEn: "Pisces", myanmarNumber: "၁၂" },
  { signIndex: 0, row: 0, col: 1, signNameMy: "မိဿ", signNameEn: "Aries", myanmarNumber: "၁" },
  { signIndex: 1, row: 0, col: 2, signNameMy: "ပြိဿ", signNameEn: "Taurus", myanmarNumber: "၂" },
  { signIndex: 2, row: 0, col: 3, signNameMy: "မေထုန်", signNameEn: "Gemini", myanmarNumber: "၃" },

  // Right Column (Rows 1 and 2)
  { signIndex: 3, row: 1, col: 3, signNameMy: "ကရကဋ်", signNameEn: "Cancer", myanmarNumber: "၄" },
  { signIndex: 4, row: 2, col: 3, signNameMy: "သိဟ်", signNameEn: "Leo", myanmarNumber: "၅" },

  // Bottom Row (Cols 3 down to 0)
  { signIndex: 5, row: 3, col: 3, signNameMy: "ကန်", signNameEn: "Virgo", myanmarNumber: "၆" },
  { signIndex: 6, row: 3, col: 2, signNameMy: "တူ", signNameEn: "Libra", myanmarNumber: "၇" },
  { signIndex: 7, row: 3, col: 1, signNameMy: "ဗြိစ္ဆာ", signNameEn: "Scorpio", myanmarNumber: "၈" },
  { signIndex: 8, row: 3, col: 0, signNameMy: "ဓနု", signNameEn: "Sagittarius", myanmarNumber: "၉" },

  // Left Column (Rows 2 and 1)
  { signIndex: 9, row: 2, col: 0, signNameMy: "မကာရ", signNameEn: "Capricorn", myanmarNumber: "၁၀" },
  { signIndex: 10, row: 1, col: 0, signNameMy: "ကုမ်", signNameEn: "Aquarius", myanmarNumber: "၁၁" },
];

export default function ZataChartSvg({
  result,
  nativeName = "မောင်မောင်",
  gender = "male",
  cityName = "Yangon",
}: ZataChartSvgProps) {
  const [selectedHouse, setSelectedHouse] = useState<HouseCell | null>(null);

  const cellSize = 140;
  const chartSize = cellSize * 4; // 560x560
  const centerSize = cellSize * 2; // 280x280

  // Group planets by sign index
  const planetsBySign: Record<number, PlanetPosition[]> = {};
  for (let i = 0; i < 12; i++) {
    planetsBySign[i] = [];
  }
  for (const p of result.planets) {
    planetsBySign[p.signIndex].push(p);
  }

  const lagnaSignIndex = result.lagna.signIndex;

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full max-w-[560px] aspect-square rounded-xl sm:rounded-2xl overflow-hidden shadow-lg sm:shadow-xl border-2 sm:border-4 border-amber-900/30 bg-amber-50/20 p-1.5 sm:p-4">
        <svg
          viewBox={`0 0 ${chartSize} ${chartSize}`}
          className="w-full h-full font-sans select-none"
        >
          <defs>
            <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffdfa" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>

            <linearGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fefce8" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>

            <linearGradient id="lagnaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>

            <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* Background Outer Border */}
          <rect
            x="2"
            y="2"
            width={chartSize - 4}
            height={chartSize - 4}
            fill="url(#bgGrad)"
            stroke="#92400e"
            strokeWidth="3"
            rx="8"
          />

          {/* 12 Outer House Cells */}
          {HOUSE_CELLS.map((cell) => {
            const x = cell.col * cellSize;
            const y = cell.row * cellSize;
            const hasLagna = lagnaSignIndex === cell.signIndex;
            const housePlanets = planetsBySign[cell.signIndex] || [];
            const isSelected = selectedHouse?.signIndex === cell.signIndex;

            return (
              <g
                key={cell.signIndex}
                className="cursor-pointer transition-all focus:outline-none"
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${cell.signNameMy} (${cell.signNameEn})၊ ဂြိုဟ် ${housePlanets.length} လုံး${hasLagna ? "၊ လဂ်ရှိသည်" : ""}`}
                onClick={() => setSelectedHouse(isSelected ? null : cell)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedHouse(isSelected ? null : cell);
                  }
                }}
              >
                <title>{`${cell.signNameMy} (${cell.signNameEn}) အကွက် အသေးစိတ်ဖွင့်ရန်`}</title>
                {/* House Cell Background */}
                <rect
                  x={x}
                  y={y}
                  width={cellSize}
                  height={cellSize}
                  fill={
                    isSelected
                      ? "#fde68a"
                      : hasLagna
                      ? "#fef9c3"
                      : "#ffffff"
                  }
                  stroke="#b45309"
                  strokeWidth={isSelected ? "2.5" : "1.2"}
                  className="transition-colors hover:fill-amber-100/70"
                />

                {/* House Sign Label Header */}
                <rect
                  x={x + 1}
                  y={y + 1}
                  width={cellSize - 2}
                  height="26"
                  fill={hasLagna ? "#d97706" : "#f1f5f9"}
                  opacity={hasLagna ? "0.9" : "0.7"}
                />
                <text
                  x={x + cellSize / 2}
                  y={y + 18}
                  textAnchor="middle"
                  fill={hasLagna ? "#ffffff" : "#475569"}
                  fontSize="13"
                  fontWeight="bold"
                >
                  {cell.myanmarNumber}။ {cell.signNameMy} ({cell.signNameEn})
                </text>

                {/* Lagna Badge if present in this sign */}
                {hasLagna && (
                  <g transform={`translate(${x + 10}, ${y + 32})`}>
                    <rect
                      width="42"
                      height="22"
                      rx="4"
                      fill="url(#lagnaGrad)"
                      filter="url(#shadow)"
                    />
                    <text
                      x="21"
                      y="16"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="bold"
                    >
                      လဂ်
                    </text>
                  </g>
                )}

                {/* Planets Display inside House */}
                <g transform={`translate(${x + 8}, ${y + (hasLagna ? 58 : 34)})`}>
                  {housePlanets.map((p, idx) => {
                    const info = PLANET_GLYPHS[p.nameEn];
                    const col = idx % 3;
                    const row = Math.floor(idx / 3);
                    const px = col * 40;
                    const py = row * 34;

                    return (
                      <g key={p.nameEn} transform={`translate(${px}, ${py})`}>
                        <circle
                          cx="16"
                          cy="14"
                          r="14"
                          fill={p.isRetrograde ? "#fef2f2" : "#f8fafc"}
                          stroke={p.isRetrograde ? "#dc2626" : "#0284c7"}
                          strokeWidth="1.5"
                        />
                        <text
                          x="16"
                          y="19"
                          textAnchor="middle"
                          fill={p.isRetrograde ? "#b91c1c" : "#0369a1"}
                          fontSize="13"
                          fontWeight="bold"
                        >
                          {info?.glyph || p.nameEn[0]}
                        </text>

                        {p.isRetrograde && (
                          <text
                            x="28"
                            y="10"
                            textAnchor="middle"
                            fill="#dc2626"
                            fontSize="10"
                            fontWeight="bold"
                          >
                            ဝ
                          </text>
                        )}
                      </g>
                    );
                  })}
                </g>
              </g>
            );
          })}

          {/* Center 2x2 Box */}
          <rect
            x={cellSize}
            y={cellSize}
            width={centerSize}
            height={centerSize}
            fill="url(#centerGrad)"
            stroke="#92400e"
            strokeWidth="2.5"
            rx="6"
            filter="url(#shadow)"
          />

          {/* Center Content Texts */}
          <g
            transform={`translate(${cellSize + centerSize / 2}, ${cellSize + 32})`}
            textAnchor="middle"
          >
            <text
              y="0"
              fontSize="14"
              fontWeight="bold"
              fill="#78350f"
              letterSpacing="0.5"
            >
              မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော်
            </text>

            <line x1="-110" y1="12" x2="110" y2="12" stroke="#b45309" strokeWidth="1" />

            <text y="32" fontSize="13" fontWeight="bold" fill="#0f172a">
              ဇာတာရှင်: {nativeName} ({gender === "male" ? "ကျား" : "မ"})
            </text>

            <text y="54" fontSize="12" fill="#334155">
              {result.input.year} ခု၊ {result.input.month} လ၊ {result.input.day} ရက် (
              {result.input.hour.toString().padStart(2, "0")}:
              {result.input.minute.toString().padStart(2, "0")})
            </text>

            <text y="74" fontSize="12" fill="#334155">
              ဒေသ: {cityName}
            </text>

            <line x1="-90" y1="88" x2="90" y2="88" stroke="#d97706" strokeWidth="0.8" strokeDasharray="3 3" />

            <text y="108" fontSize="12" fontWeight="bold" fill="#92400e">
              မြန်မာသက္ကရာဇ် {result.myanmarYear} ခုနှစ် ({result.weekdayNameMy}နေ့ဖွား)
            </text>

            <text y="128" fontSize="12" fill="#475569">
              မဟာဘုတ်: <tspan fontWeight="bold" fill="#b45309">{result.mahabote}</tspan> | တိထီ: {result.tithiNameMy}
            </text>

            <text y="148" fontSize="11" fill="#64748b">
              ဟရဂိုဏ်း (Ahargana): {result.ahargana.toLocaleString()} ရက်
            </text>

            <text y="168" fontSize="11" fill="#64748b">
              အယနံသ: {result.ayanamshaDms.degrees}° {result.ayanamshaDms.minutes}&apos; {result.ayanamshaDms.seconds}&quot;
            </text>

            <rect
              x="-60"
              y="184"
              width="120"
              height="24"
              rx="4"
              fill="#78350f"
            />
            <text y="200" fontSize="11" fill="#fef3c7" fontWeight="bold">
              လဂ်: {result.lagna.signNameMy} {result.lagna.dms.degrees}° {result.lagna.dms.minutes}&apos;
            </text>
          </g>
        </svg>
      </div>

      {/* Interactive House Inspector when a cell is clicked */}
      {selectedHouse && (
        <div className="mt-4 w-full max-w-[560px] bg-amber-50/80 border border-amber-200 rounded-xl p-3 sm:p-4 shadow-sm animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-amber-200/60 pb-2 mb-3">
            <span className="font-bold text-amber-950 text-sm">
              {selectedHouse.myanmarNumber}။ {selectedHouse.signNameMy} ({selectedHouse.signNameEn}) အကွက် အသေးစိတ်
            </span>
            <button
              onClick={() => setSelectedHouse(null)}
              className="text-xs text-amber-800 hover:text-amber-950 px-2 py-0.5 rounded bg-amber-100"
            >
              ပိတ်ရန် ✕
            </button>
          </div>

          <div className="space-y-2">
            {lagnaSignIndex === selectedHouse.signIndex && (
              <div className="text-xs bg-amber-200/60 text-amber-900 px-3 py-1.5 rounded-md font-medium">
                🌟 လဂ် (Ascendant): {result.lagna.dms.degrees}° {result.lagna.dms.minutes}&apos; {result.lagna.dms.seconds}&quot; • နက္ခတ်: {result.lagna.nakshatraNameMy} (ပါဒ် {result.lagna.pada})
              </div>
            )}

            {(planetsBySign[selectedHouse.signIndex] || []).length === 0 &&
              lagnaSignIndex !== selectedHouse.signIndex && (
                <div className="text-xs text-slate-500 py-1 italic">
                  ဤရာသီအိမ်တွင် ရပ်တည်နေသော ဂြိုဟ်မရှိပါ။
                </div>
              )}

            {(planetsBySign[selectedHouse.signIndex] || []).map((p) => {
              const info = PLANET_GLYPHS[p.nameEn];
              return (
                <div
                  key={p.nameEn}
                  className="flex flex-col gap-2 text-xs bg-white/90 p-2.5 rounded-lg border border-amber-100 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-800 font-bold flex items-center justify-center border border-sky-200">
                      {info?.glyph}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {p.nameMy} ({p.nameEn})
                    </span>
                    {p.isRetrograde && (
                      <span className="text-red-600 font-bold text-[10px] bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
                        နောက်ပြန် (ဝ)
                      </span>
                    )}
                  </div>
                  <div className="text-left text-slate-600 min-[400px]:text-right">
                    <div className="font-mono font-medium text-slate-800">
                      {p.dms.degrees}° {p.dms.minutes}&apos; {p.dms.seconds}&quot;
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {p.nakshatraNameMy} (ပါဒ် {p.pada})
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
