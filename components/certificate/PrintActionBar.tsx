"use client";

import { useState } from "react";
import Link from "next/link";
import { Printer, Download, Image as ImageIcon, ArrowLeft, Loader2, Bot } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";
import { type HoroscopeResult } from "@/lib/core";
import LlmExportModal from "@/components/export/LlmExportModal";

interface PrintActionBarProps {
  nativeName: string;
  gender?: "male" | "female";
  cityName?: string;
  result?: HoroscopeResult;
}

export default function PrintActionBar({
  nativeName,
  gender = "male",
  cityName = "Yangon (ရန်ကုန်)",
  result,
}: PrintActionBarProps) {
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [isLlmModalOpen, setIsLlmModalOpen] = useState(false);

  const handleBrowserPrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    const element = document.getElementById("zata-certificate");
    if (!element) return;

    try {
      setIsExportingPdf(true);
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight);
      const cleanName = nativeName.replace(/\s+/g, "_") || "Horoscope";
      pdf.save(`Myanmar_Zata_${cleanName}.pdf`);
    } catch (error) {
      console.error("PDF Export error:", error);
      alert("PDF ထုတ်ယူရာတွင် အမှားတစ်ခု ဖြစ်ပေါ်ခဲ့ပါသည်။");
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadPng = async () => {
    const element = document.getElementById("zata-certificate");
    if (!element) return;

    try {
      setIsExportingPng(true);
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      const cleanName = nativeName.replace(/\s+/g, "_") || "Horoscope";
      link.download = `Myanmar_Zata_${cleanName}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (error) {
      console.error("PNG Export error:", error);
      alert("ပုံထုတ်ယူရာတွင် အမှားတစ်ခု ဖြစ်ပေါ်ခဲ့ပါသည်။");
    } finally {
      setIsExportingPng(false);
    }
  };

  return (
    <div className="no-print sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors sm:w-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ရှေ့သို့ ပြန်သွားရန် (Back)</span>
        </Link>

        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-2.5">
          {/* Direct Browser Print (Supports Vector PDF via Browser Print Dialog) */}
          <button
            type="button"
            onClick={handleBrowserPrint}
            className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white rounded-lg text-xs sm:text-sm font-medium shadow-sm transition-colors sm:col-auto"
          >
            <Printer className="w-4 h-4" />
            <span>ပရင့်ထုတ်ရန် (Print / Vector PDF)</span>
          </button>

          {/* Direct PDF File Download */}
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className="inline-flex min-h-11 items-center justify-center gap-2 px-2 sm:px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors disabled:opacity-50"
          >
            {isExportingPdf ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>PDF ဒေါင်းလုဒ်</span>
          </button>

          {/* Direct PNG Image Download */}
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isExportingPng}
            className="inline-flex min-h-11 items-center justify-center gap-2 px-2 sm:px-3.5 py-2 border border-slate-300 hover:bg-slate-50 text-slate-800 rounded-lg text-xs sm:text-sm font-medium transition-colors disabled:opacity-50 cursor-pointer"
          >
            {isExportingPng ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ImageIcon className="w-4 h-4" />
            )}
            <span>PNG ပုံ ဒေါင်းလုဒ်</span>
          </button>

          {/* AI / LLM Export Trigger */}
          {result && (
            <button
              type="button"
              onClick={() => setIsLlmModalOpen(true)}
              className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 px-3.5 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer sm:col-auto"
            >
              <Bot className="w-4 h-4 text-amber-200" />
              <span>AI Prompt ကူးယူရန်</span>
            </button>
          )}
        </div>
      </div>

      {result && (
        <LlmExportModal
          isOpen={isLlmModalOpen}
          onClose={() => setIsLlmModalOpen(false)}
          result={result}
          nativeName={nativeName}
          gender={gender}
          cityName={cityName}
        />
      )}
    </div>
  );
}
