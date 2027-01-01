"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { REVIEWER_INITIALS } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ROW_ONE = [0, 1, 2, 3, 4];
const ROW_TWO = [5, 6, 0, 1, 2];

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label="5 / 5">
      {[0, 1, 2, 3, 4].map((star) => (
        <svg key={star} viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2.6l2.82 5.9 6.43.86-4.7 4.5 1.17 6.4L12 17.2l-5.72 3.06 1.17-6.4-4.7-4.5 6.43-.86L12 2.6z" />
        </svg>
      ))}
    </span>
  );
}

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" className={className} fill="currentColor" aria-hidden="true">
      <path d="M0 36V22.4C0 10 6.4 2.6 19.2 0l1.9 5.4C13.4 7.6 9.6 12 9.2 18.8H19V36H0zm27.1 0V22.4C27.1 10 33.5 2.6 46.3 0l1.9 5.4c-7.7 2.2-11.5 6.6-11.9 13.4h9.8V36H27.1z" />
    </svg>
  );
}

function ReviewCard({
  index,
  quote,
  name,
  regular,
  duplicate = false,
}: {
  index: number;
  quote: string;
  name: string;
  regular: string;
  duplicate?: boolean;
}) {
  return (
    <motion.article
      aria-hidden={duplicate || undefined}
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col rounded-[22px] border border-forest/10 bg-cream p-5 shadow-[0_24px_48px_-32px_rgba(31,48,23,0.55)] sm:w-[360px] sm:max-w-[360px] sm:rounded-[26px] md:p-7 xl:w-[400px] 2xl:w-[430px]"
    >
      <div className="flex items-center justify-between">
        <Stars className="text-matcha-bright" />
        <QuoteMark className="h-5 w-7 text-matcha/25 sm:h-6 sm:w-8" />
      </div>
      <p className="mt-4 flex-1 text-[14px] leading-relaxed text-ink/85 sm:text-[15px]">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3 border-t border-forest/10 pt-4 sm:mt-6 sm:pt-5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-matcha font-display text-sm text-cream sm:h-10 sm:w-10 sm:text-base">
          {REVIEWER_INITIALS[index] ?? name.charAt(0)}
        </span>
        <div>
          <p className="text-sm font-bold text-ink">{name}</p>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest/50">
            {regular}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function Reviews() {
  const { t } = useLanguage();
  const items = t.reviews.items;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const handleMobileScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveDot(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const index = Math.round(ratio * (items.length - 1));
    setActiveDot(Math.min(items.length - 1, Math.max(0, index)));
  };

  const renderCard = (index: number, duplicate: boolean, keyPrefix: string) => (
    <ReviewCard
      key={`${keyPrefix}-${index}`}
      index={index}
      quote={items[index].text}
      name={items[index].name}
      regular={t.reviews.regular}
      duplicate={duplicate}
    />
  );

  return (
    <section
      id="reviews"
      data-nav-theme="light"
      className="grain relative overflow-hidden bg-sage py-16 sm:py-24 md:py-32"
    >
      {/* Decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-matcha/10 blur-2xl sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rounded-full bg-cream/70 blur-2xl sm:h-[420px] sm:w-[420px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-matcha/25 bg-cream/70 px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-matcha sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
              <span className="h-1.5 w-1.5 rounded-full bg-matcha" />
              {t.reviews.kicker}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,10vw,5.4rem)] uppercase leading-[0.92] tracking-[-0.01em] text-forest sm:mt-5 sm:leading-[0.9]">
              {t.reviews.title.map((line, index) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
                  className="block"
                  style={index === t.reviews.title.length - 1 ? { color: "#5E7F35" } : undefined}
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          </div>
          <div className="max-w-sm lg:pb-2 lg:text-right">
            <Stars className="text-matcha lg:ml-auto" />
            <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-forest/60 sm:mt-3 sm:text-[10.5px]">
              {t.reviews.summary}
            </p>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-forest/70 sm:mt-3 sm:text-[15px]">
              {t.reviews.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop infinite dual-row marquee */}
      <div className="marquee-group relative z-10 mt-12 hidden lg:block">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-sage to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-sage to-transparent" />

        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-6 pr-6">
            {ROW_ONE.map((index) => renderCard(index, false, "a"))}
            {ROW_ONE.map((index) => renderCard(index, true, "a-dup"))}
          </div>
        </div>

        <div className="mt-6 overflow-hidden">
          <div className="animate-marquee-reverse flex w-max gap-6 pr-6">
            {ROW_TWO.map((index) => renderCard(index, false, "b"))}
            {ROW_TWO.map((index) => renderCard(index, true, "b-dup"))}
          </div>
        </div>
      </div>

      {/* Mobile / tablet swipeable row with live progress dots */}
      <div className="relative z-10 mt-8 lg:hidden">
        <p className="mx-auto mb-3 flex max-w-[1320px] items-center gap-2 px-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest/50 sm:px-10">
          {t.reviews.swipe}
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </p>
        <div
          ref={scrollerRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-3 sm:gap-4 sm:px-10"
        >
          {items.map((_, index) => renderCard(index, false, "m"))}
        </div>
        <div className="mt-2 flex items-center justify-center gap-1.5" aria-hidden="true">
          {items.map((_, index) => (
            <span
              key={index}
              className={`h-1.5 rounded-full bg-forest transition-all duration-300 ${
                index === activeDot ? "w-6 bg-matcha opacity-100" : "w-1.5 opacity-25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
