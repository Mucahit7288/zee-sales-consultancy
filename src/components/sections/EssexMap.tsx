"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { siteConfig } from "@/config/site";

export function EssexMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const { lat, lng } = siteConfig.contact.coordinates;

    const map = L.map(containerRef.current, {
      center: [lat, lng],
      zoom: 12,
      minZoom: 8,
      maxZoom: 17,
      scrollWheelZoom: false, // Prevents trapping page scroll
      zoomControl: false,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Subtle regional presence ring covering Canvey Island & South Essex
    L.circle([lat, lng], {
      radius: 4200,
      color: "#0077B6",
      weight: 1.25,
      opacity: 0.4,
      fillColor: "#0077B6",
      fillOpacity: 0.06,
      dashArray: "5 5",
    }).addTo(map);

    // Custom architectural Zee Azure SVG pin
    const customIcon = L.divIcon({
      className: "zee-map-pin",
      iconSize: [34, 42],
      iconAnchor: [17, 40],
      popupAnchor: [0, -36],
      html: `
        <svg width="34" height="42" viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M17 1C8.716 1 2 7.716 2 16C2 26.8 17 40.5 17 40.5C17 40.5 32 26.8 32 16C32 7.716 25.284 1 17 1Z" fill="#0B1220" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="17" cy="15.5" r="5.5" fill="#38BDF8"/>
        </svg>
      `,
    });

    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
    marker.bindPopup(
      `
      <div style="min-width:190px;">
        <div style="font-weight:600;color:#0F172A;font-size:13px;">${siteConfig.brand.name}</div>
        <div style="color:#475569;font-size:12px;margin-top:3px;">${siteConfig.contact.addressLine1}<br/>${siteConfig.contact.addressLine2} ${siteConfig.contact.postcode}</div>
      </div>
      `
    );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label={`Map showing ${siteConfig.brand.name} office at ${siteConfig.contact.fullAddress}`}
      className="h-[290px] w-full sm:h-[320px]"
    />
  );
}
