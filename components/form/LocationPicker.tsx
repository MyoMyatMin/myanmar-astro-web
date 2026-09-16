"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { searchCities, findNearestCity, type City } from "@/lib/data/city-search";
import { MapPin, Navigation, Search, Check } from "lucide-react";

// Dynamic import with SSR disabled for Leaflet map
const DynamicMap = dynamic(() => import("./MapPinPicker"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-64 sm:h-72 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
      <div className="flex items-center gap-2">
        <MapPin className="w-5 h-5 animate-bounce text-amber-600" />
        <span>မြေပုံကို ဖွင့်လှစ်နေပါသည်...</span>
      </div>
    </div>
  ),
});

interface LocationPickerProps {
  cityName: string;
  lat: number;
  lon: number;
  tzOffset: number;
  onChange: (location: {
    cityName: string;
    lat: number;
    lon: number;
    tzOffset: number;
  }) => void;
}

const COMMON_TIMEZONES = [
  { value: 6.5, label: "UTC +06:30 (မြန်မာစံတော်ချိန် - Myanmar MST)" },
  { value: 7.0, label: "UTC +07:00 (ထိုင်း၊ ဗီယက်နမ်၊ အင်ဒိုနီးရှား - ICT)" },
  { value: 8.0, label: "UTC +08:00 (စင်ကာပူ၊ မလေးရှား၊ တရုတ် - SGT/CST)" },
  { value: 9.0, label: "UTC +09:00 (ဂျပန်၊ တောင်ကိုရီးယား - JST/KST)" },
  { value: 5.5, label: "UTC +05:30 (အိန္ဒိယ၊ သီရိလင်္ကာ - IST)" },
  { value: 0.0, label: "UTC +00:00 (လန်ဒန် - GMT / UTC)" },
  { value: -5.0, label: "UTC -05:00 (အမေရိကန် အရှေ့ပိုင်း - EST)" },
  { value: -8.0, label: "UTC -08:00 (အမေရိကန် အနောက်ပိုင်း - PST)" },
];

export default function LocationPicker({
  cityName,
  lat,
  lon,
  tzOffset,
  onChange,
}: LocationPickerProps) {
  const [searchQuery, setSearchQuery] = useState(cityName);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<City[]>([]);
  const [isLocating, setIsLocating] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync searchQuery if cityName prop changes externally
  useEffect(() => {
    setSearchQuery(cityName);
  }, [cityName]);

  // Handle outside click to close autocomplete dropdown
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsSearching(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim().length > 0) {
      const results = searchCities(query, 12);
      setSearchResults(results);
      setIsSearching(true);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  };

  const handleSelectCity = (city: City) => {
    const displayName = city.nameMy
      ? `${city.name} (${city.nameMy})`
      : city.name;

    setSearchQuery(displayName);
    setIsSearching(false);

    onChange({
      cityName: displayName,
      lat: city.lat,
      lon: city.lon,
      tzOffset: city.tzOffset,
    });
  };

  // When user clicks or drags pin on the map
  const handleMapPinChange = (newLat: number, newLon: number) => {
    // Automatically find nearest town to suggest to the user
    const nearest = findNearestCity(newLat, newLon);
    let resolvedName = cityName;

    if (nearest) {
      resolvedName = nearest.nameMy
        ? `${nearest.name} (${nearest.nameMy})`
        : nearest.name;
      setSearchQuery(resolvedName);
    }

    onChange({
      cityName: resolvedName,
      lat: newLat,
      lon: newLon,
      tzOffset: nearest ? nearest.tzOffset : tzOffset,
    });
  };

  // GPS "Use Current Location" (လက်ရှိတည်နေရာ သုံးပါ)
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("သင့် browser သည် GPS တည်နေရာရယူခြင်းကို ထောက်ပံ့မထားပါ။");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const curLat = Number(position.coords.latitude.toFixed(5));
        const curLon = Number(position.coords.longitude.toFixed(5));

        const nearest = findNearestCity(curLat, curLon);
        const resolvedName = nearest
          ? nearest.nameMy
            ? `${nearest.name} (${nearest.nameMy})`
            : nearest.name
          : "လက်ရှိတည်နေရာ";

        setSearchQuery(resolvedName);
        setIsLocating(false);

        onChange({
          cityName: resolvedName,
          lat: curLat,
          lon: curLon,
          tzOffset: nearest ? nearest.tzOffset : 6.5,
        });
      },
      (error) => {
        setIsLocating(false);
        alert(`တည်နေရာ ရယူ၍မရပါ: ${error.message}`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
        <MapPin className="w-5 h-5 text-amber-700" />
        <h3 className="font-semibold text-slate-800 text-base">
          မွေးဖွားသောနေရာ (Birth Place)
        </h3>
      </div>

      {/* 1. Township / City Search Input with Autocomplete */}
      <div className="relative" ref={dropdownRef}>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          မွေးဖွားသောမြို့ <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            onFocus={() => {
              if (searchQuery.trim().length > 0) {
                setSearchResults(searchCities(searchQuery, 12));
                setIsSearching(true);
              }
            }}
            placeholder="မြို့နာမည်ရိုက်ထည့်ပါ... (ဥပမာ - Kyauktaw, ရန်ကုန်, Mandalay)"
            className="w-full px-3.5 py-2.5 pl-10 border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-shadow"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>

        {/* Dropdown Results */}
        {isSearching && searchResults.length > 0 && (
          <div className="absolute z-30 mt-1 w-full bg-white border border-slate-200 rounded-lg shadow-xl max-h-64 overflow-y-auto divide-y divide-slate-100">
            {searchResults.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => handleSelectCity(city)}
                className="w-full px-4 py-2.5 text-left text-sm hover:bg-amber-50/70 flex items-center justify-between transition-colors group"
              >
                <div>
                  <div className="font-medium text-slate-800 group-hover:text-amber-900">
                    {city.name} {city.nameMy && `(${city.nameMy})`}
                    {city.altName && (
                      <span className="ml-2 text-xs text-slate-400">
                        [{city.altName}]
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500">
                    {[city.stateRegion, city.country].filter(Boolean).join(", ")} •{" "}
                    {city.lat.toFixed(2)}°, {city.lon.toFixed(2)}°
                  </div>
                </div>
                <Check className="w-4 h-4 text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. Direct Lat / Lon Numeric Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Latitude (အလျားဒီဂရီ)
          </label>
          <input
            type="number"
            step="0.00001"
            value={lat}
            onChange={(e) => {
              const val = parseFloat(e.target.value) || 0;
              onChange({ cityName, lat: val, lon, tzOffset });
            }}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Longitude (အနံဒီဂရီ)
          </label>
          <input
            type="number"
            step="0.00001"
            value={lon}
            onChange={(e) => {
              const val = parseFloat(e.target.value) || 0;
              onChange({ cityName, lat, lon: val, tzOffset });
            }}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* 3. Interactive Map Section */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600">
            အပြန်အလှန်မြေပုံ (Interactive Map)
          </span>
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-medium transition-colors shadow-sm disabled:opacity-50"
          >
            <Navigation className={`w-3.5 h-3.5 ${isLocating ? "animate-spin" : ""}`} />
            <span>{isLocating ? "ရှာဖွေနေပါသည်..." : "လက်ရှိတည်နေရာ သုံးပါ"}</span>
          </button>
        </div>

        {/* Leaflet Map Widget */}
        <DynamicMap lat={lat} lon={lon} onChange={handleMapPinChange} />

        <p className="text-[11px] text-slate-500 text-center">
          မြေပုံပေါ်နှိပ်၍ သို့မဟုတ် လက်ရှိတည်နေရာဖြင့် ကိုဩဒိနိတ်သတ်မှတ်ပါ
        </p>
      </div>

      {/* 4. Timezone Selector */}
      <div className="pt-1">
        <label className="block text-sm font-medium text-slate-700 mb-1">
          အချိန်ဇုန် <span className="text-red-500">*</span>
        </label>
        <select
          value={tzOffset}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            onChange({ cityName, lat, lon, tzOffset: val });
          }}
          className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          {COMMON_TIMEZONES.map((tz) => (
            <option key={tz.value} value={tz.value}>
              {tz.label}
            </option>
          ))}
          {!COMMON_TIMEZONES.some((tz) => tz.value === tzOffset) && (
            <option value={tzOffset}>
              Custom UTC {tzOffset >= 0 ? `+${tzOffset}` : tzOffset}
            </option>
          )}
        </select>
      </div>
    </div>
  );
}
