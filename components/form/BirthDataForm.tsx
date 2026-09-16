"use client";

import { useState } from "react";
import LocationPicker from "./LocationPicker";
import { Sparkles, Calendar, Clock, User } from "lucide-react";
import type { AstroInput } from "@/lib/core";

export interface BirthFormData {
  name: string;
  gender: "male" | "female";
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  cityName: string;
  latitude: number;
  longitude: number;
  tzOffset: number;
}

interface BirthDataFormProps {
  initialData?: Partial<BirthFormData>;
  onSubmit: (data: BirthFormData) => void;
  isCalculating?: boolean;
}

export default function BirthDataForm({
  initialData,
  onSubmit,
  isCalculating = false,
}: BirthDataFormProps) {
  const [name, setName] = useState(initialData?.name || "မောင်မောင်");
  const [gender, setGender] = useState<"male" | "female">(
    initialData?.gender || "male"
  );
  const [year, setYear] = useState<number>(initialData?.year || 1995);
  const [month, setMonth] = useState<number>(initialData?.month || 5);
  const [day, setDay] = useState<number>(initialData?.day || 15);
  const [hour, setHour] = useState<number>(initialData?.hour || 8);
  const [minute, setMinute] = useState<number>(initialData?.minute || 30);

  const [cityName, setCityName] = useState(
    initialData?.cityName || "Yangon (ရန်ကုန်)"
  );
  const [latitude, setLatitude] = useState<number>(
    initialData?.latitude ?? 16.7833
  );
  const [longitude, setLongitude] = useState<number>(
    initialData?.longitude ?? 96.1667
  );
  const [tzOffset, setTzOffset] = useState<number>(
    initialData?.tzOffset ?? 6.5
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      gender,
      year,
      month,
      day,
      hour,
      minute,
      cityName,
      latitude,
      longitude,
      tzOffset,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 1. Personal Identity */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <User className="w-5 h-5 text-amber-700" />
          <h3 className="font-semibold text-slate-800 text-base">
            ကိုယ်ရေးအချက်အလက် (Personal Details)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              ဇာတာရှင် အမည် <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="အမည်ရိုက်ထည့်ပါ..."
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              ကျား / မ <span className="text-red-500">*</span>
            </label>
            <div className="flex rounded-lg border border-slate-300 p-1 bg-slate-50">
              <button
                type="button"
                onClick={() => setGender("male")}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
                  gender === "male"
                    ? "bg-amber-700 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                ကျား (Male)
              </button>
              <button
                type="button"
                onClick={() => setGender("female")}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${
                  gender === "female"
                    ? "bg-amber-700 text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                မ (Female)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Date and Time of Birth */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Calendar className="w-5 h-5 text-amber-700" />
          <h3 className="font-semibold text-slate-800 text-base">
            မွေးဖွားသည့် နေ့ရက်နှင့် အချိန် (Date & Time)
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              ခုနှစ် (Year)
            </label>
            <input
              type="number"
              min={1900}
              max={2100}
              required
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value) || 1995)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              လ (Month)
            </label>
            <input
              type="number"
              min={1}
              max={12}
              required
              value={month}
              onChange={(e) => setMonth(parseInt(e.target.value) || 1)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              ရက် (Day)
            </label>
            <input
              type="number"
              min={1}
              max={31}
              required
              value={day}
              onChange={(e) => setDay(parseInt(e.target.value) || 1)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                နာရီ (Hour: 0-23)
              </span>
            </label>
            <input
              type="number"
              min={0}
              max={23}
              required
              value={hour}
              onChange={(e) => setHour(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                မိနစ် (Minute: 0-59)
              </span>
            </label>
            <input
              type="number"
              min={0}
              max={59}
              required
              value={minute}
              onChange={(e) => setMinute(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>

      {/* 3. Multi-Modal Location Picker (Map + Coordinates + GPS) */}
      <LocationPicker
        cityName={cityName}
        lat={latitude}
        lon={longitude}
        tzOffset={tzOffset}
        onChange={(loc) => {
          setCityName(loc.cityName);
          setLatitude(loc.lat);
          setLongitude(loc.lon);
          setTzOffset(loc.tzOffset);
        }}
      />

      {/* 4. Action Button */}
      <button
        type="submit"
        disabled={isCalculating}
        className="w-full py-3.5 px-6 bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white rounded-xl font-medium text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        <Sparkles className={`w-5 h-5 ${isCalculating ? "animate-spin" : ""}`} />
        <span>{isCalculating ? "ဇာတာတော် တွက်ချက်နေပါသည်..." : "ဇာတာဖွဲ့မည် (Generate Horoscope)"}</span>
      </button>
    </form>
  );
}
