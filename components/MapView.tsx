"use client";

import { useCallback, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { format, type Dict, type Lang } from "@/lib/i18n";
import { BRANCHES, LINKS, yandexMapsUrl, type Branch } from "@/lib/data";

export interface MapViewProps {
  lang: Lang;
  t: Dict;
  activeId: string | null;
  nonce: number;
  onSelect: (id: string) => void;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function popupHtml(branch: Branch, t: Dict, lang: Lang): string {
  const tag = escapeHtml(t.locations.tags[branch.tagKey] ?? "");
  const rows: string[] = [];

  if (branch.rating !== undefined && branch.reviews !== undefined) {
    rows.push(
      `<div class="mc-pop-row"><span class="mc-pop-dot">★</span><b>${branch.rating.toFixed(1)}</b><span>· ${escapeHtml(
        format(t.locations.reviewsCount, { count: branch.reviews })
      )}</span></div>`
    );
  }

  rows.push(
    `<div class="mc-pop-row"><span class="mc-pop-dot">●</span><span>${escapeHtml(
      format(t.locations.openUntil, { time: branch.hours })
    )}</span></div>`
  );

  if (branch.phone) {
    rows.push(
      `<div class="mc-pop-row"><span class="mc-pop-dot">☎</span><a href="${
        branch.phoneHref ?? "#"
      }" style="color:inherit;text-decoration:none;font-weight:600">${escapeHtml(branch.phone)}</a></div>`
    );
  }

  if (branch.price) {
    rows.push(
      `<div class="mc-pop-row"><span class="mc-pop-dot">•</span><span>${escapeHtml(
        branch.price[lang]
      )}</span></div>`
    );
  }

  return `
    <div class="mc-pop">
      <p class="mc-pop-tag">${escapeHtml(branch.number)} · ${tag}</p>
      <h3 class="mc-pop-title">${escapeHtml(branch.name)}</h3>
      <p class="mc-pop-address">${escapeHtml(branch.address)}</p>
      ${rows.join("")}
      <div class="mc-pop-actions">
        <a class="primary" href="${LINKS.yandexEats}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          t.locations.orderEats
        )} ↗</a>
        <a class="ghost" href="${yandexMapsUrl(branch.coords)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
          t.locations.openMaps
        )} ↗</a>
      </div>
    </div>
  `;
}

export default function MapView({ lang, t, activeId, nonce, onSelect }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const onSelectRef = useRef(onSelect);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Initialise the Leaflet map once.
  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: [41.317, 69.289],
      zoom: 12,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    L.control.zoom({ position: "bottomright" }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    map.fitBounds(
      L.latLngBounds(BRANCHES.map((branch) => branch.coords)),
      { padding: [36, 36], maxZoom: 13 }
    );

    const sizeTimer = window.setTimeout(() => map.invalidateSize(), 120);

    return () => {
      window.clearTimeout(sizeTimer);
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Build / rebuild pins whenever the language or active branch changes.
  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    markersRef.current = {};

    const isNarrow = typeof window !== "undefined" && window.innerWidth < 480;

    BRANCHES.forEach((branch) => {
      const active = branch.id === activeId;
      const icon = L.divIcon({
        className: "mc-pin",
        html: `<div class="mc-pin-inner${active ? " active" : ""}">${branch.number}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18],
      });

      const marker = L.marker(branch.coords, {
        icon,
        title: branch.name,
        alt: branch.name,
        riseOnHover: true,
      });

      marker.bindPopup(popupHtml(branch, t, lang), {
        className: "mc-popup",
        maxWidth: isNarrow ? 248 : 292,
        minWidth: isNarrow ? 210 : 236,
        autoPanPaddingTopLeft: L.point(16, 60),
        autoPanPaddingBottomRight: L.point(16, 20),
      });
      marker.on("click", () => onSelectRef.current(branch.id));
      marker.addTo(layer);
      markersRef.current[branch.id] = marker;
    });
  }, [lang, t, activeId]);

  // Smoothly fly to the selected branch and open its popup.
  useEffect(() => {
    if (!nonce || !activeId) return;
    const map = mapRef.current;
    const marker = markersRef.current[activeId];
    const branch = BRANCHES.find((item) => item.id === activeId);
    if (!map || !marker || !branch) return;

    map.flyTo(branch.coords, 16, { duration: 1.0, easeLinearity: 0.25 });
    const open = () => {
      if (mapRef.current !== map) return;
      map.off("moveend", open);
      marker.openPopup();
    };
    map.once("moveend", open);
    const fallback = window.setTimeout(open, 1300);
    return () => {
      map.off("moveend", open);
      window.clearTimeout(fallback);
    };
  }, [nonce, activeId]);

  const fitAll = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    map.flyToBounds(
      L.latLngBounds(BRANCHES.map((branch) => branch.coords)),
      { padding: [36, 36], maxZoom: 13, duration: 0.9 }
    );
  }, []);

  return (
    <div className="relative z-0 h-full w-full">
      <div ref={containerRef} className="h-full w-full" aria-label="Map of Matcha Club branches in Tashkent" />

      {/* City badge */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 z-[500] inline-flex items-center gap-1.5 rounded-full bg-forest/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-cream shadow-lg backdrop-blur sm:left-3 sm:top-3 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[9.5px] sm:tracking-[0.14em]">
        <span className="h-1.5 w-1.5 rounded-full bg-matcha-bright" />
        {t.locations.inTashkent}
        <span className="hidden sm:inline">· {t.locations.flagships}</span>
      </div>

      {/* Fit-all button */}
      <button
        type="button"
        onClick={fitAll}
        className="absolute right-2.5 top-2.5 z-[500] inline-flex items-center gap-1.5 rounded-full border border-forest/10 bg-cream/95 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-forest shadow-lg backdrop-blur transition-colors active:scale-95 hover:bg-sage sm:right-3 sm:top-3 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[9.5px] sm:tracking-[0.14em]"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" />
        </svg>
        {t.locations.fitAll}
      </button>
    </div>
  );
}
