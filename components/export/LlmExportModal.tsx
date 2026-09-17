"use client";

import { useState, useMemo } from "react";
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
  const [activeTab, setActiveTab] = useState<"markdown" | "json">("markdown");
  const [copied, setCopied] = useState(false);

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

  const currentContent = activeTab === "markdown" ? markdownText : jsonText;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleDownload = () => {
    const cleanName = nativeName.replace(/\s+/g, "_") || "Native";
    const extension = activeTab === "markdown" ? "md" : "json";
    const mimeType =
      activeTab === "markdown" ? "text/markdown;charset=utf-8;" : "application/json;charset=utf-8;";
    const filename = `Myanmar_Zata_${cleanName}_${selectedCategory}_AI.${extension}`;

    const blob = new Blob([currentContent], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const categories: { id: LlmPromptCategory; icon: typeof Sparkles }[] = [
    { id: "comprehensive", icon: Sparkles },
    { id: "timing_transits", icon: Calendar },
    { id: "career_wealth", icon: Briefcase },
    { id: "marriage_love", icon: Heart },
    { id: "health_remedy", icon: ShieldAlert },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-gradient-to-r from-amber-50/80 via-white to-amber-50/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-900 text-white flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>AI / LLM အတွက် ဇာတာတော် အချက်အလက် ကူးယူရန်</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 hidden sm:inline-block">
                  Lossless Export
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                ChatGPT, Claude, Gemini တို့ထံ မေးမြန်းရန် တိကျသော မွေးဖွားချိန် အချက်အလက်နှင့် Prompt များ
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Prompt Focus Category Selector */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/60 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              ဆန်းစစ်မေးမြန်းလိုသည့် ကဏ္ဍကို ရွေးချယ်ပါ (Prompt Focus):
            </span>
            {/* Format Toggle (Markdown vs JSON) */}
            <div className="flex items-center gap-1 p-0.5 bg-slate-200/80 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setActiveTab("markdown")}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
                  activeTab === "markdown"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Markdown (.md)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("json")}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
                  activeTab === "json"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Raw JSON</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {categories.map(({ id, icon: Icon }) => {
              const label = PROMPT_CATEGORY_LABELS[id];
              const isSelected = selectedCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedCategory(id)}
                  className={`flex flex-col items-start p-2.5 rounded-xl text-left border transition-all ${
                    isSelected
                      ? "bg-amber-500/10 border-amber-600 text-amber-950 ring-1 ring-amber-600"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100/80"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-xs">
                    <Icon
                      className={`w-3.5 h-3.5 ${
                        isSelected ? "text-amber-700" : "text-slate-500"
                      }`}
                    />
                    <span className="truncate">{label.en}</span>
                  </div>
                  <span className="text-[11px] text-slate-600 truncate mt-0.5">
                    {label.my}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] text-slate-500 italic">
            💡 {PROMPT_CATEGORY_LABELS[selectedCategory].desc}
          </p>
        </div>

        {/* Live Preview Box */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed select-text">
          <pre className="whitespace-pre-wrap break-words">{currentContent}</pre>
        </div>

        {/* Modal Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-white border-t border-slate-200">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
            <span>ဂြိုဟ် ၉ လုံး + လဂ် + D9 နဝင်း + D10 ဒသမင်း + ဒသာ ရက်စွဲများ အပြည့်အစုံ</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Download File Button */}
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>
                {activeTab === "markdown" ? "Download .md" : "Download JSON"}
              </span>
            </button>

            {/* One-Click Copy for AI (Primary CTA) */}
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white shadow-md transition-all ${
                copied
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-100" />
                  <span>AI အတွက် ကူးယူပြီးပါပြီ! (Copied!)</span>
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
