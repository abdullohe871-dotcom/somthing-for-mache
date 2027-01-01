"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { PHOTOS } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TILE_CLASSES = [
  "col-span-2 aspect-[4/5] md:col-span-5 md:row-span-2 md:aspect-auto",
  "aspect-[3/4] md:col-span-4 md:row-span-1 md:aspect-auto",
  "aspect-[3/4] md:col-span-3 md:row-span-1 md:aspect-auto",
  "aspect-[3/4] md:col-span-3 md:row-span-1 md:aspect-auto",
  "aspect-[3/4] md:col-span-4 md:row-span-1 md:aspect-auto",
];

const IMAGE_SIZES = [
  "(min-width: 768px) 42vw, 100vw",
  "(min-width: 768px) 33vw, 50vw",
  "(min-width: 768px) 25vw, 50vw",
  "(min-width: 768px) 25vw, 50vw",
  "(min-width: 768px) 33vw, 50vw",
];

export function AtmosphereGallery() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((direction: number) => {
    setActive((current) => {
      if (current === null) return current;
      return (current + direction + PHOTOS.length) % PHOTOS.length;
    });
  }, []);

  useEffect(() => {
    if (active === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    step(delta < 0 ? 1 : -1);
  };

  const current = active !== null ? PHOTOS[active] : null;
  const currentCopy = active !== null ? t.atmosphere.photos[active] : null;

  return (
    <section
      id="atmosphere"
      data-nav-theme="light"
      className="grain relative overflow-hidden bg-cream pb-16 pt-16 sm:pb-24 sm:pt-20 md:pb-32 md:pt-24"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-10">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-matcha/25 bg-sage/70 px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-matcha sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
              <span className="h-1.5 w-1.5 rounded-full bg-matcha" />
              {t.atmosphere.kicker}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,11vw,7.2rem)] uppercase leading-[0.88] tracking-[-0.015em] text-forest sm:mt-5 sm:leading-[0.86]">
              {t.atmosphere.title}
            </h2>
          </div>
          <div className="max-w-sm md:pb-2 md:text-right">
            <p className="text-[14.5px] leading-relaxed text-forest/70 sm:text-[15px]">
              {t.atmosphere.subtitle}
            </p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/45 sm:mt-4 sm:text-[10.5px]">
              {t.atmosphere.frames}
            </p>
          </div>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:h-[620px] md:grid-cols-12 md:grid-rows-2 lg:h-[720px]">
          {PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: index * 0.05, ease: EASE }}
              className={TILE_CLASSES[index]}
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`${t.atmosphere.view}: ${t.atmosphere.photos[index].caption}`}
                className={`group relative block h-full w-full overflow-hidden rounded-[20px] bg-sage text-left transition-transform active:scale-[0.985] md:rounded-[28px] ${
                  index === 0 ? "rounded-b-[30px] md:rounded-b-[28px]" : ""
                }`}
              >
                <Image
                  src={photo.src}
                  alt={t.atmosphere.photos[index].alt}
                  fill
                  sizes={IMAGE_SIZES[index]}
                  quality={84}
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/15 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95" />

                <span className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 md:bottom-6 md:left-6 md:right-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-matcha/95 px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[9px] sm:tracking-[0.18em]">
                    <span className="text-sage/80">0{index + 1}</span>
                    <span className="h-1 w-1 rounded-full bg-cream/60" />
                    {t.atmosphere.kicker}
                  </span>
                  <span
                    className={`mt-2 block max-w-[28ch] font-medium leading-snug text-cream sm:mt-2.5 ${
                      index === 0 ? "text-[15px] md:text-xl" : "text-[12px] sm:text-[13px] md:text-[15px]"
                    }`}
                  >
                    {t.atmosphere.photos[index].caption}
                  </span>
                </span>

                {/* Always visible on touch devices, hover-reveal on desktop */}
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-forest shadow-md transition-all duration-300 sm:h-9 sm:w-9 md:right-5 md:top-5 md:h-10 md:w-10 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 3h6v6M10 14L21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                </span>
              </button>
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/45 sm:mt-5 sm:text-[10.5px] sm:tracking-[0.2em]">
          {t.atmosphere.hint}
        </p>
      </div>

      {/* Lightbox with mobile swipe gestures */}
      <AnimatePresence>
        {current && currentCopy && active !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={t.atmosphere.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={close}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="pt-safe pb-safe fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest/96 p-4 backdrop-blur-md sm:p-8"
          >
            {/* Top bar */}
            <div className="pt-safe pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4 sm:p-6">
              <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cream backdrop-blur">
                {String(active + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  close();
                }}
                aria-label={t.atmosphere.close}
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors active:scale-95 hover:bg-cream/15"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Desktop flanking prev / next */}
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              aria-label={t.atmosphere.prev}
              className="absolute left-6 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-forest/40 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-forest sm:flex"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              aria-label={t.atmosphere.next}
              className="absolute right-6 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/25 bg-forest/40 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-forest sm:flex"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <motion.figure
              key={active}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-full w-full max-w-4xl flex-col items-center"
            >
              <div className="relative overflow-hidden rounded-[22px] bg-forest shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-cream/10">
                <Image
                  src={current.src}
                  alt={currentCopy.alt}
                  width={current.width}
                  height={current.height}
                  sizes="(min-width: 1024px) 620px, 92vw"
                  quality={90}
                  loading="eager"
                  className="h-auto max-h-[62vh] w-auto max-w-full object-contain sm:max-h-[70vh]"
                />
              </div>
              <figcaption className="mt-4 max-w-xl px-2 text-center">
                <p className="font-display text-base uppercase tracking-wide text-cream sm:text-xl">
                  {currentCopy.caption}
                </p>
              </figcaption>
            </motion.figure>

            {/* Mobile bottom controls */}
            <div
              onClick={(event) => event.stopPropagation()}
              className="pb-safe mt-5 flex items-center gap-4 sm:hidden"
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t.atmosphere.prev}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream active:scale-95 active:bg-cream active:text-forest"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {PHOTOS.map((_, dotIndex) => (
                  <span
                    key={dotIndex}
                    className={`h-1.5 rounded-full bg-cream transition-all ${
                      dotIndex === active ? "w-5 opacity-100" : "w-1.5 opacity-35"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t.atmosphere.next}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream active:scale-95 active:bg-cream active:text-forest"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
