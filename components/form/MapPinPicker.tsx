"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";

interface MapPinPickerProps {
  lat: number;
  lon: number;
  onChange: (lat: number, lon: number) => void;
}

// Beautiful custom SVG pin icon
const pinSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" fill="#dc2626">
  <path d="M12 0C7.58 0 4 3.58 4 8c0 5.25 7 13 8 16 1-3 8-10.75 8-16 0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>
</svg>
`;

const customIcon = L.divIcon({
  html: pinSvg,
  className: "custom-map-pin",
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -36],
});

export default function MapPinPicker({ lat, lon, onChange }: MapPinPickerProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const isInternalMoveRef = useRef<boolean>(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map if not yet initialized
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [lat, lon],
        zoom: 11,
        scrollWheelZoom: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      const marker = L.marker([lat, lon], {
        icon: customIcon,
        draggable: true,
      }).addTo(map);

      marker.on("dragend", () => {
        const pos = marker.getLatLng();
        isInternalMoveRef.current = true;
        onChange(Number(pos.lat.toFixed(5)), Number(pos.lng.toFixed(5)));
      });

      map.on("click", (e: L.LeafletMouseEvent) => {
        const { lat: clickLat, lng: clickLng } = e.latlng;
        marker.setLatLng([clickLat, clickLng]);
        isInternalMoveRef.current = true;
        onChange(Number(clickLat.toFixed(5)), Number(clickLng.toFixed(5)));
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;

      // Invalidate size after container render
      setTimeout(() => {
        map.invalidateSize();
      }, 200);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  // Synchronize map when external lat/lon props change (e.g. from city search or GPS)
  useEffect(() => {
    if (!mapInstanceRef.current || !markerRef.current) return;

    if (isInternalMoveRef.current) {
      isInternalMoveRef.current = false;
      return;
    }

    const currentLatLng = markerRef.current.getLatLng();
    if (
      Math.abs(currentLatLng.lat - lat) > 0.0001 ||
      Math.abs(currentLatLng.lng - lon) > 0.0001
    ) {
      markerRef.current.setLatLng([lat, lon]);
      mapInstanceRef.current.setView([lat, lon], mapInstanceRef.current.getZoom());
    }
  }, [lat, lon]);

  return (
    <div className="relative w-full h-64 sm:h-72 rounded-lg overflow-hidden border border-slate-200 shadow-inner">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
}
