"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { format } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { BRANCHES, CONTACT_PHONES } from "@/lib/data";
import { ArrowUpRight } from "./Navbar";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-sage">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-matcha border-t-transparent" />
    </div>
  ),
});

function RotaryPhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Handset */}
      <path d="M17 38c0-11 8-20 19-20h28c11 0 19 9 19 20v7H71v-5c0-4.4-3.6-8-8-8H37c-4.4 0-8 3.6-8 8v5H17v-7Z" />
      {/* Body */}
      <path d="M22 51h56l8 31c1 4-2 8-6 8H20c-4 0-7-4-6-8l8-31Z" />
      {/* Dial */}
      <circle cx="50" cy="69" r="14" />
      <circle cx="50" cy="69" r="4.5" />
      <circle cx="50" cy="60" r="1.7" />
      <circle cx="56.4" cy="62.6" r="1.7" />
      <circle cx="59" cy="69" r="1.7" />
      <circle cx="56.4" cy="75.4" r="1.7" />
      <circle cx="43.6" cy="62.6" r="1.7" />
      <circle cx="41" cy="69" r="1.7" />
      <circle cx="43.6" cy="75.4" r="1.7" />
      {/* Cradle bumps */}
      <path d="M30 51v-4M70 51v-4" />
    </svg>
  );
}

export function Locations() {
  const { t, lang } = useLanguage();
  const [activeId, setActiveId] = useState<string | null>(BRANCHES[0].id);
  const [nonce, setNonce] = useState(0);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIndex = Math.max(
    0,
    BRANCHES.findIndex((b) => b.id === activeId),
  );

  const centerActiveCard = useCallback((id: string) => {
    const track = scrollTrackRef.current;
    const card = cardRefs.current[id];
    if (!track || !card || typeof window === "undefined") return;
    if (window.innerWidth >= 1024) return;
    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, []);

  const handleSelect = useCallback(
    (id: string) => {
      setActiveId(id);
      setNonce((value) => value + 1);
      centerActiveCard(id);

      if (typeof window === "undefined") return;
      const wrap = mapWrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const mobile = window.innerWidth < 1024;
      const needsScroll = mobile
        ? rect.top < 68 || rect.bottom > window.innerHeight - 80
        : rect.top < 92 || rect.bottom > window.innerHeight - 8;
      if (needsScroll) {
        window.setTimeout(() => {
          wrap.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      }
    },
    [centerActiveCard],
  );

  useEffect(() => {
    if (activeId) centerActiveCard(activeId);
  }, [activeId, centerActiveCard]);

  return (
    <section
      id="locations"
      data-nav-theme="light"
      className="grain relative overflow-x-clip bg-cream py-16 sm:py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-matcha/25 bg-sage/70 px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-matcha sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
              <span className="h-1.5 w-1.5 rounded-full bg-matcha" />
              {t.locations.kicker}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,9.5vw,5.4rem)] uppercase leading-[0.92] tracking-[-0.01em] text-forest sm:mt-5 sm:leading-[0.9]">
              {t.locations.title.map((line, index) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
                  className="block"
                  style={index === t.locations.title.length - 1 ? { color: "#5E7F35" } : undefined}
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-forest/70 sm:text-[15px] lg:pb-2 lg:text-right">
            {t.locations.subtitle}
          </p>
        </div>

        {/* Map first on smartphone, split list + sticky map on desktop */}
        <div className="mt-8 grid w-full min-w-0 gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Unified interactive map */}
          <div
            ref={mapWrapRef}
            className="order-1 min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-span-7 lg:self-start"
          >
            <div className="h-[320px] w-full overflow-hidden rounded-[22px] border border-forest/10 bg-sage shadow-[0_32px_70px_-48px_rgba(31,48,23,0.75)] sm:h-[430px] sm:rounded-[28px] lg:h-[660px]">
              <MapView
                lang={lang}
                t={t}
                activeId={activeId}
                nonce={nonce}
                onSelect={handleSelect}
              />
            </div>
            <p className="mt-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-forest/45 sm:mt-3 sm:text-[10.5px] sm:tracking-[0.18em]">
              {t.locations.mapHint}
            </p>
          </div>

          {/* Branch cards: smooth swipe carousel on mobile, scrollable column on desktop */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-5">
            <div
              ref={scrollTrackRef}
              className="no-scrollbar branch-scroll -mx-5 flex touch-pan-x snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth overscroll-x-contain px-5 pb-3 pt-1 [webkit-overflow-scrolling:touch] sm:-mx-10 sm:px-10 lg:mx-0 lg:block lg:max-h-[660px] lg:space-y-3 lg:overflow-x-visible lg:overflow-y-auto lg:px-0 lg:pb-0 lg:pr-2 lg:pt-0"
            >
              {BRANCHES.map((branch) => {
                const active = branch.id === activeId;
                return (
                  <motion.button
                    key={branch.id}
                    ref={(el) => {
                      cardRefs.current[branch.id] = el;
                    }}
                    type="button"
                    onClick={() => handleSelect(branch.id)}
                    aria-pressed={active}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className={`group relative w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-[22px] border p-4 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] touch-pan-x sm:p-5 lg:w-full lg:max-w-none ${
                      active
                        ? "border-forest bg-forest text-cream shadow-[0_24px_48px_-28px_rgba(31,48,23,0.9)] lg:scale-100"
                        : "border-forest/10 bg-white/70 text-forest opacity-90 hover:border-matcha/45 hover:bg-white hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm tracking-wide transition-colors duration-300 sm:h-10 sm:w-10 ${
                          active ? "bg-matcha text-cream" : "bg-sage text-matcha"
                        }`}
                      >
                        {branch.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <h3 className="font-display text-[1.1rem] uppercase leading-none tracking-wide sm:text-[1.2rem]">
                            {branch.name}
                          </h3>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em] sm:px-2.5 sm:py-1 sm:text-[9px] sm:tracking-[0.14em] ${
                              active
                                ? "bg-cream/15 text-sage"
                                : "bg-sage/80 text-matcha"
                            }`}
                          >
                            {t.locations.tags[branch.tagKey]}
                          </span>
                        </div>

                        <p
                          className={`mt-2 text-[12.5px] leading-relaxed sm:text-[13px] ${
                            active ? "text-cream/75" : "text-forest/65"
                          }`}
                        >
                          {branch.address}
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] font-medium sm:mt-3 sm:gap-x-4 sm:gap-y-1.5 sm:text-[11.5px]">
                          {branch.rating !== undefined && branch.reviews !== undefined && (
                            <span
                              className={`inline-flex items-center gap-1.5 ${
                                active ? "text-cream/85" : "text-forest/75"
                              }`}
                            >
                              <span className="text-matcha-bright">★</span>
                              <b className="font-bold">{branch.rating.toFixed(1)}</b>
                              <span className={active ? "text-cream/55" : "text-forest/50"}>
                                · {format(t.locations.reviewsCount, { count: branch.reviews })}
                              </span>
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1.5 ${
                              active ? "text-cream/85" : "text-forest/75"
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-matcha-bright" />
                            {format(t.locations.openUntil, { time: branch.hours })}
                          </span>
                        </div>

                        {(branch.services || branch.price || branch.phone) && (
                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 sm:mt-3">
                            {branch.services?.map((service) => (
                              <span
                                key={service}
                                className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] sm:px-2.5 sm:py-1 sm:text-[9.5px] sm:tracking-[0.1em] ${
                                  active
                                    ? "border-cream/20 text-cream/75"
                                    : "border-forest/15 text-forest/60"
                                }`}
                              >
                                {t.locations.services[service]}
                              </span>
                            ))}
                            {branch.price && (
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] sm:px-2.5 sm:py-1 sm:text-[9.5px] sm:tracking-[0.1em] ${
                                  active
                                    ? "border-cream/20 text-cream/75"
                                    : "border-forest/15 text-forest/60"
                                }`}
                              >
                                {branch.price[lang]}
                              </span>
                            )}
                            {branch.phone && (
                              <span
                                className={`inline-flex items-center gap-1 pl-0.5 text-[11px] font-semibold ${
                                  active ? "text-sage" : "text-matcha"
                                }`}
                              >
                                {branch.phone}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          active
                            ? "border-cream/25 bg-cream/10 text-cream"
                            : "border-forest/15 text-forest/50 group-hover:border-matcha group-hover:bg-matcha group-hover:text-cream"
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Subtle active dot indicators on smartphone */}
            <div className="mt-2.5 flex items-center justify-center gap-1.5 lg:hidden">
              {BRANCHES.map((branch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    aria-label={branch.name}
                    onClick={() => handleSelect(branch.id)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? "w-6 bg-forest" : "w-1.5 bg-forest/25"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Contacts strip */}
        <div className="mt-16 sm:mt-20 md:mt-28">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-matcha/25 bg-sage/70 px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-matcha sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
                <span className="h-1.5 w-1.5 rounded-full bg-matcha" />
                {t.locations.callKicker}
              </span>
              <h3 className="mt-4 font-display text-[clamp(1.85rem,7vw,3.4rem)] uppercase leading-[0.95] text-forest sm:mt-5">
                {t.locations.callTitle}
              </h3>
            </div>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-forest/65 sm:text-[15px] md:pb-1 md:text-right">
              {t.locations.callSubtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:mt-8 sm:gap-4 lg:grid-cols-4">
            {CONTACT_PHONES.map((contact, index) => (
              <motion.a
                key={contact.id}
                href={contact.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}
                className="group relative overflow-hidden rounded-[20px] bg-forest p-5 text-cream transition-colors duration-300 active:scale-[0.985] hover:bg-matcha sm:rounded-[24px] sm:p-6"
              >
                <RotaryPhoneIcon className="pointer-events-none absolute -bottom-4 -right-4 h-24 w-24 -rotate-6 text-sage opacity-15 transition-all duration-500 group-hover:rotate-0 group-hover:opacity-30 sm:h-28 sm:w-28" />
                <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-sage/75 sm:text-[10px] sm:tracking-[0.2em]">
                  {contact.label}
                </p>
                <p className="mt-2.5 font-display text-[1.2rem] leading-none tracking-wide sm:mt-3 sm:text-[1.35rem]">
                  {contact.phone}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-cream/12 px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-cream transition-colors duration-300 group-hover:bg-cream group-hover:text-matcha sm:mt-6 sm:px-3.5 sm:text-[10px] sm:tracking-[0.14em]">
                  {t.locations.callLabel}
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}