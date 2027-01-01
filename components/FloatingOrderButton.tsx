"use client";

import { useLanguage } from "./LanguageProvider";
import { LINKS } from "@/lib/data";
import { ArrowUpRight } from "./Navbar";

const RING_TEXT = "ORDER NOW • GOOD ENERGY • ORDER NOW • ";

function MenuIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 7h14M5 12h14M5 17h9" />
    </svg>
  );
}

function PhotoIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15l-4.5-4.5L7 20" />
    </svg>
  );
}

function PinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function FloatingOrderButton() {
  const { t } = useLanguage();

  return (
    <>
      {/* Desktop spinning order badge */}
      <a
        href={LINKS.yandexEats}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.aria}
        className="group fixed bottom-6 right-6 z-40 hidden h-[92px] w-[92px] items-center justify-center rounded-full bg-matcha text-cream shadow-[0_20px_40px_-14px_rgba(31,48,23,0.9)] ring-4 ring-cream/70 transition-transform duration-300 hover:scale-105 lg:flex"
      >
        <svg viewBox="0 0 100 100" className="animate-spin-ring absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <path id="mc-fab-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
          </defs>
          <text
            fill="currentColor"
            style={{
              fontFamily: "var(--font-oswald), 'Arial Narrow', sans-serif",
              fontSize: "8.6px",
              fontWeight: 600,
              letterSpacing: "1.25px",
            }}
          >
            <textPath href="#mc-fab-circle" startOffset="0">
              {RING_TEXT}
            </textPath>
          </text>
        </svg>

        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-cream text-matcha shadow-[inset_0_2px_6px_rgba(31,48,23,0.18)] transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </a>

      {/* Smartphone sticky bottom quick-action dock */}
      <nav
        aria-label="Mobile quick actions"
        className="bottom-safe fixed inset-x-3 z-40 mx-auto max-w-[440px] lg:hidden"
      >
        <div className="flex items-center justify-between gap-1 rounded-full border border-cream/20 bg-forest/92 p-1.5 text-cream shadow-[0_18px_40px_-12px_rgba(18,29,12,0.85)] backdrop-blur-xl">
          <a
            href="#menu"
            className="flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-cream/85 transition-colors active:bg-cream/15"
          >
            <MenuIcon className="h-4 w-4 text-sage" />
            <span className="truncate">{t.nav.menu}</span>
          </a>
          <a
            href="#atmosphere"
            className="flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-cream/85 transition-colors active:bg-cream/15"
          >
            <PhotoIcon className="h-4 w-4 text-sage" />
            <span className="truncate">{t.nav.atmosphere}</span>
          </a>
          <a
            href="#locations"
            className="flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-cream/85 transition-colors active:bg-cream/15"
          >
            <PinIcon className="h-4 w-4 text-sage" />
            <span className="truncate">{t.nav.locations}</span>
          </a>
          <a
            href={LINKS.yandexEats}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.floating.aria}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-matcha px-4 text-[10.5px] font-bold uppercase tracking-[0.12em] text-cream shadow-[0_8px_20px_-8px_rgba(94,127,53,0.9)] transition-transform active:scale-95"
          >
            <span>{t.floating.order}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </>
  );
}
