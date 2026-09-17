"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { calculateHoroscope, type HoroscopeResult } from "@/lib/core";
import ZataCertificate from "@/components/certificate/ZataCertificate";
import PrintActionBar from "@/components/certificate/PrintActionBar";
import { Loader2 } from "lucide-react";

function PrintCertificateContent() {
  const searchParams = useSearchParams();

  const name = searchParams.get("name") || "မောင်မောင်";
  const gender = (searchParams.get("gender") as "male" | "female") || "male";
  const year = parseInt(searchParams.get("year") || "1995");
  const month = parseInt(searchParams.get("month") || "5");
  const day = parseInt(searchParams.get("day") || "15");
  const hour = parseInt(searchParams.get("hour") || "8");
  const minute = parseInt(searchParams.get("minute") || "30");
  const cityName = searchParams.get("cityName") || "Yangon (ရန်ကုန်)";
  const latitude = parseFloat(searchParams.get("lat") || "16.7833");
  const longitude = parseFloat(searchParams.get("lon") || "96.1667");
  const tzOffset = parseFloat(searchParams.get("tz") || "6.5");

  const result: HoroscopeResult = useMemo(() => {
    return calculateHoroscope({
      year,
      month,
      day,
      hour,
      minute,
      second: 0,
      name,
      gender,
      cityName,
      latitude,
      longitude,
      timezoneOffset: tzOffset,
    });
  }, [year, month, day, hour, minute, name, gender, cityName, latitude, longitude, tzOffset]);

  return (
    <div className="min-h-screen bg-slate-100/60 pb-12 print:bg-white print:pb-0">
      <PrintActionBar
        nativeName={name}
        gender={gender}
        cityName={cityName}
        result={result}
      />

      <div className="max-w-5xl mx-auto px-2 sm:px-4 py-6 print:p-0">
        <ZataCertificate
          result={result}
          nativeName={name}
          gender={gender}
          cityName={cityName}
        />
      </div>
    </div>
  );
}

export default function PrintPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="flex items-center gap-2 text-amber-800">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span className="font-medium">ဇာတာတော် မင်္ဂလာမှတ်တမ်းကို ဖွင့်လှစ်နေပါသည်...</span>
          </div>
        </div>
      }
    >
      <PrintCertificateContent />
    </Suspense>
  );
}
