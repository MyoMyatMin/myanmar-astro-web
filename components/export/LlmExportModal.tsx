"use client";

import { useState, useMemo, useEffect } from "react";
import {
  X,
  Copy,
  Check,
  Download,
  Sparkles,
  Bot,
  Calendar,
  Briefcase,
  Heart,
  ShieldAlert,
  Code2,
  FileText,
  Eye,
  CheckCircle2,
} from "lucide-react";
import {
  type HoroscopeResult,
  type LlmPromptCategory,
  PROMPT_CATEGORY_LABELS,
  exportHoroscopeToMarkdown,
  exportHoroscopeToJson,
} from "@/lib/core";

interface LlmExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: HoroscopeResult;
  nativeName: string;
  gender: "male" | "female";
  cityName: string;
}

type ViewMode = "formatted" | "markdown" | "json";

const CATEGORY_ITEMS: {
  id: LlmPromptCategory;
  titleMy: string;
  badgeEn: string;
  icon: typeof Sparkles;
  desc: string;
}[] = [
  {
    id: "comprehensive",
    titleMy: "အထွေထွေ ဘဝဟောကိန်း",
    badgeEn: "General",
    icon: Sparkles,
    desc: "လဂ်ခွန်အား၊ ရာသီစက်နှင့် နဝင်းစက်၊ မဟာဘုတ်၊ ဒသာကာလများနှင့် ဘဝကံကြမ္မာ အလုံးစုံ",
  },
  {
    id: "timing_transits",
    titleMy: "လက်ရှိဒသာ & Transits",
    badgeEn: "Timing",
    icon: Calendar,
    desc: "လက်ရှိ မဟာဒသာ/အန္တရဒသာ/ပြတျန္တရဒသာ နှင့် စနေ၊ ကြာသပတေး၊ ရာဟု/ကိတ် ၂၀၂၆–၂၀၃၁ Transits",
  },
  {
    id: "career_wealth",
    titleMy: "စီးပွား & အလုပ်အကိုင်",
    badgeEn: "Career - D10",
    icon: Briefcase,
    desc: "၁၀ တန့် ကံကြမ္မာ၊ D10 ဒသမင်း၊ ဓန/လာဘ အိမ်များနှင့် အလုပ်အကိုင် တိုးတက်မည့် အချိန်အခါ",
  },
  {
    id: "marriage_love",
    titleMy: "မေတ္တာ & အိမ်ထောင်ဘက်",
    badgeEn: "Love - D9",
    icon: Heart,
    desc: "၇ တန့် အိမ်ထောင်ရေး၊ D9 နဝင်းဇာတာခွင်၊ အိမ်ထောင်ဘက် စရိုက်လက္ခဏာနှင့် မင်္ဂလာအချိန်",
  },
  {
    id: "health_remedy",
    titleMy: "ကျန်းမာရေး & ယတြာ",
    badgeEn: "Health",
    icon: ShieldAlert,
    desc: "၆ တန့်/၈ တန့် ကျန်းမာရေး၊ ဂြိုဟ်စီးဂြိုဟ်နင်း အညံ့များနှင့် နံသင့် ယတြာအစီအရင်များ",
  },
];

export default function LlmExportModal({
  isOpen,
  onClose,
  result,
  nativeName,
  gender,
  cityName,
}: LlmExportModalProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<LlmPromptCategory>("comprehensive");
  const [viewMode, setViewMode] = useState<ViewMode>("formatted");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Generate formatted texts reactively
  const markdownText = useMemo(() => {
    return exportHoroscopeToMarkdown(result, {
      category: selectedCategory,
      nativeName,
      gender,
      cityName,
    });
  }, [result, selectedCategory, nativeName, gender, cityName]);

  const jsonText = useMemo(() => {
    return exportHoroscopeToJson(result, {
      category: selectedCategory,
      nativeName,
      gender,
      cityName,
    });
  }, [result, selectedCategory, nativeName, gender, cityName]);

  if (!isOpen) return null;

  const currentCopyContent = viewMode === "json" ? jsonText : markdownText;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCopyContent);
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Failed to copy:", err);
      setCopyError(true);
    }
  };

  const handleDownload = () => {
    const cleanName = nativeName.replace(/\s+/g, "_") || "Native";
    const extension = viewMode === "json" ? "json" : "md";
    const mimeType =
      viewMode === "json"
        ? "application/json;charset=utf-8;"
        : "text/markdown;charset=utf-8;";
    const filename = `Myanmar_Zata_${cleanName}_${selectedCategory}_AI.${extension}`;

    const blob = new Blob([currentCopyContent], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const currentCategoryInfo =
    CATEGORY_ITEMS.find((c) => c.id === selectedCategory) || CATEGORY_ITEMS[0];

  const allPlanets = [result.lagna, ...result.planets];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-0 backdrop-blur-sm animate-in fade-in duration-200 sm:p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex h-[100dvh] w-full max-w-4xl flex-col overflow-hidden border border-slate-200 bg-white shadow-2xl sm:h-auto sm:max-h-[92vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="llm-export-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-gradient-to-r from-amber-50/70 via-white to-amber-50/30 px-3 py-3 sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="hidden w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-amber-950 text-white sm:flex items-center justify-center shadow-md shrink-0">
              <Bot className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="llm-export-title" className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  AI / LLM အတွက် ဇာတာတော် အချက်အလက် ထုတ်ယူရန်
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                  <Sparkles className="w-3 h-3 text-amber-700" />
                  100% Lossless
                </span>
              </div>
              <p className="hidden text-xs text-slate-500 min-[430px]:block">
                ChatGPT, Claude, Gemini တို့ထံ ကူးယူထည့်သွင်း၍ ဗေဒင်ဆန်းစစ်ချက် မေးမြန်းနိုင်ပါသည်
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="shrink-0 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {copyError && (
          <div role="alert" className="border-b border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 sm:px-5">
            ကူးယူ၍ မရပါ။ Browser clipboard ခွင့်ပြုချက်ကို စစ်ဆေးပြီး ထပ်စမ်းပါ။
          </div>
        )}

        {/* Focus Selector & Controls Bar */}
        <div className="border-b border-slate-200 bg-slate-50/70 px-3 py-3 sm:px-5 sm:py-3.5 space-y-3">
          {/* Top Row: Focus Label & View Mode Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              ဆန်းစစ်မေးမြန်းလိုသည့် ကဏ္ဍ (Prompt Focus):
            </span>

            {/* View Mode Segmented Switch */}
            <div className="flex w-full items-center overflow-x-auto rounded-xl bg-slate-200/70 p-1 text-xs font-medium sm:w-auto">
              <button
                type="button"
                onClick={() => setViewMode("formatted")}
                className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "formatted"
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Eye className="w-3.5 h-3.5 text-amber-700" />
                <span>အစမ်းကြည့်ရန် (Preview)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("markdown")}
                className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "markdown"
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>Markdown (.md)</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("json")}
                className={`flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === "json"
                    ? "bg-white text-slate-900 font-bold shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>JSON</span>
              </button>
            </div>
          </div>

          {/* Category Horizontal Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORY_ITEMS.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCategory(item.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-amber-800 text-white border-amber-900 shadow-xs font-bold"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isSelected ? "text-amber-200" : "text-amber-700"
                    }`}
                  />
                  <span>{item.titleMy}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                      isSelected
                        ? "bg-amber-900/60 text-amber-100"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {item.badgeEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Description Callout */}
          <div className="flex items-center gap-2 px-3 py-2 bg-amber-50/80 border border-amber-200/70 rounded-xl text-xs text-amber-950">
            <span className="font-semibold text-amber-900 shrink-0">
              💡 ဆန်းစစ်မည့် အချက်များ:
            </span>
            <span className="line-clamp-2 sm:line-clamp-none">{currentCategoryInfo.desc}</span>
          </div>
        </div>

        {/* Content Body Area */}
        <div className="flex-1 overflow-y-auto bg-slate-50/40 p-3 sm:p-6">
          {viewMode === "formatted" ? (
            /* Clean Formatted Document View */
            <div className="space-y-5 sm:space-y-6 max-w-3xl mx-auto bg-white p-4 sm:p-8 rounded-xl sm:rounded-2xl border border-slate-200 shadow-xs text-slate-800">
              {/* Native Profile Card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {nativeName} ({gender === "female" ? "မ" : "မောင်"})
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    မွေးဖွားသည့် ရက်စွဲ: {result.input.year}-{String(result.input.month).padStart(2, "0")}-{String(result.input.day).padStart(2, "0")} ({result.weekdayNameMy}) • {String(result.input.hour).padStart(2, "0")}:{String(result.input.minute).padStart(2, "0")} နာရီ
                  </p>
                  <p className="text-xs text-slate-500">
                    ဒေသ: {cityName} • မြန်မာသက္ကရာဇ် {result.myanmarYear} ခုနှစ် ({result.mahabote} ဖွား)
                  </p>
                </div>
                <div className="text-left sm:text-right sm:border-l sm:border-slate-100 sm:pl-4">
                  <div className="text-xs text-slate-400 font-medium">လဂ် (Ascendant)</div>
                  <div className="text-base font-bold text-amber-800">
                    {result.lagna.signNameMy} ({result.lagna.dms.formatted})
                  </div>
                  <div className="text-xs text-slate-500">
                    နဝင်း: {result.lagna.navamsa?.signNameMy}
                  </div>
                </div>
              </div>

              {/* Active Dasa Highlight Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50/60 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold text-amber-800 uppercase tracking-wider">
                    📍 လက်ရှိ ကျရောက်နေသော ဒသာ ကာလ (Active Dasa Periods)
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1 flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-amber-200/80 text-amber-950 text-xs">
                      မဟာဒသာ: {result.currentDasaLord?.lordNameMy || "-"}
                    </span>
                    <span>→</span>
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-xs">
                      အန္တရဒသာ: {result.currentAntardasa?.subLordNameMy || "-"}
                    </span>
                    <span>→</span>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-amber-900 text-xs">
                      ပြတျန္တရဒသာ: {result.currentPratyantardasa?.subLordNameMy || "-"}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-amber-900/80 text-left sm:text-right sm:shrink-0">
                  <div>မဟာဒသာ ကာလ: {result.currentDasaLord?.startDate} မှ {result.currentDasaLord?.endDate} ထိ</div>
                  <div className="font-semibold text-amber-950">ပြတျန္တရ: {result.currentPratyantardasa?.startDate} မှ {result.currentPratyantardasa?.endDate} ထိ</div>
                </div>
              </div>

              {/* Core Planetary Positions Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-800">
                    မွေးဖွားချိန် ဂြိုဟ်တို့၏ တည်နေရာ အပြည့်အစုံ (D1 Rasi & D9 Navamsa)
                  </h4>
                  <span className="text-xs text-slate-400">
                    Ayanamsha: {result.ayanamshaDms.formatted}
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                      <tr>
                        <th className="py-2.5 px-3">ဂြိုဟ်</th>
                        <th className="py-2.5 px-3">ရာသီ</th>
                        <th className="py-2.5 px-3">အံသာ (DMS)</th>
                        <th className="py-2.5 px-3">နက္ခတ် (ပါဒ်)</th>
                        <th className="py-2.5 px-3">D9 နဝင်း</th>
                        <th className="py-2.5 px-3">D10 ဒသမင်း</th>
                        <th className="py-2.5 px-3">အသွား</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono">
                      {allPlanets.map((p) => {
                        const isLagna = p.id === 0;
                        return (
                          <tr
                            key={p.id}
                            className={
                              isLagna
                                ? "bg-amber-50/50 font-bold text-amber-950"
                                : "hover:bg-slate-50/60 text-slate-800"
                            }
                          >
                            <td className="py-2.5 px-3 font-sans font-medium flex items-center gap-1.5">
                              <span className="text-slate-400 text-[10px]">
                                {p.symbol}
                              </span>
                              <span>{p.nameMy}</span>
                            </td>
                            <td className="py-2.5 px-3 font-sans">{p.signNameMy}</td>
                            <td className="py-2.5 px-3">{p.dms.formatted}</td>
                            <td className="py-2.5 px-3 font-sans">
                              {p.nakshatraNameMy} ({p.pada})
                            </td>
                            <td className="py-2.5 px-3 font-sans font-semibold text-amber-900">
                              {p.navamsa?.signNameMy || "-"}
                            </td>
                            <td className="py-2.5 px-3 font-sans text-slate-600">
                              {p.dashamsa?.signNameMy || "-"}
                            </td>
                            <td className="py-2.5 px-3 font-sans text-[11px]">
                              {p.isRetrograde ? (
                                <span className="text-rose-600 font-bold">ဝကြ</span>
                              ) : (
                                <span className="text-slate-400">ပုံမှန်</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Ready Prompt Callout */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>AI Astrologer Prompt အသင့်ပြင်ဆင်ပြီးပါပြီ</span>
                </div>
                <p>
                  အောက်ပါ <strong>"AI အတွက် ကူးယူရန် (Copy for AI)"</strong> ခလုတ်ကို နှိပ်၍ ChatGPT, Claude သို့မဟုတ် Gemini ထံ တိုက်ရိုက် Paste လုပ်ကာ ဟောကိန်းမေးမြန်းနိုင်ပါသည် (ဇယားများ၊ D9 နဝင်း၊ မဟာဘုတ်နှင့် ဒသာရက်စွဲများအားလုံး အပြည့်အစုံ ပါဝင်ပါသည်)။
                </p>
              </div>
            </div>
          ) : (
            /* Raw Markdown / JSON Code View */
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
                <span>{viewMode === "json" ? "raw_horoscope.json" : "horoscope_ai_prompt.md"}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? "Copied!" : "Copy code"}</span>
                </button>
              </div>
              <pre className="p-4 max-h-[50vh] overflow-y-auto whitespace-pre-wrap break-words select-text">
                {currentCopyContent}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Action Bar */}
        <div className="flex flex-col gap-2.5 border-t border-slate-200 bg-white px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-3.5">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
            <span className="hidden sm:inline">
              ဂြိုဟ် ၉ လုံး + လဂ် + D9 နဝင်း + D10 ဒသမင်း + ဒသာ ရက်စွဲများ အပြည့်အစုံ
            </span>
            <span className="sm:hidden">100% အပြည့်အစုံ</span>
          </div>

          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-2.5">
            {/* Download File Button */}
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 px-2 sm:px-3.5 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>
                {viewMode === "json" ? "Download .json" : "Download .md"}
              </span>
            </button>

            {/* One-Click Copy for AI (Primary CTA) */}
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex min-h-10 items-center justify-center gap-1.5 px-2 sm:px-5 py-2 rounded-xl text-[11px] sm:text-xs font-bold text-white shadow-md transition-all cursor-pointer ${
                copied
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-amber-800 hover:bg-amber-900"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-100" />
                  <span>ကူးယူပြီးပါပြီ! (Copied!)</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-amber-200" />
                  <span>AI အတွက် ကူးယူရန် (Copy for AI)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
