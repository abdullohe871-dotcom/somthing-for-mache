"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { LINKS } from "@/lib/data";
import { ArrowUpRight } from "./Navbar";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MENU_MEDIA = [
  {
    src: "/images/premium/hero-strawberry-matcha.webp",
    alt: "Iced Strawberry Matcha Latte",
  },
  {
    src: "/images/premium/menu-matcha-tonic.webp",
    alt: "Layered iced matcha drink in fluted crystal glass",
  },
  {
    src: "/images/premium/ritual-whisk-ceremony.webp",
    alt: "Classic ceremonial matcha in stoneware chawan with bamboo chasen",
  },
  {
    src: "/images/premium/signature-bowl.webp",
    alt: "Healthy wellness matcha breakfast bowl with berries and granola",
  },
  {
    src: "/images/premium/menu-matcha-dessert.webp",
    alt: "Ceremonial Matcha Basque cheesecake on handmade stoneware plate",
  },
  {
    src: "/images/premium/ingredients-strawberry.webp",
    alt: "Fresh glossy strawberries and ruby berry puree",
  },
] as const;

export function MenuStrip() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const items = t.menu.items;
  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const activeItem = items[safeIndex] ?? items[0];
  const activeMedia = MENU_MEDIA[safeIndex % MENU_MEDIA.length];

  const step = (direction: number) => {
    setActiveIndex((current) => (current + direction + items.length) % items.length);
  };

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    step(delta < 0 ? 1 : -1);
  };

  return (
    <section
      id="menu"
      data-nav-theme="light"
      className="grain relative overflow-hidden bg-cream py-16 sm:py-24 md:py-32"
    >
      {/* Soft editorial shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-[360px] w-[360px] rounded-full bg-sage/60 blur-3xl sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[300px] w-[300px] rounded-full bg-matcha/10 blur-3xl sm:h-[360px] sm:w-[360px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="grid items-end gap-5 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-matcha/25 bg-sage/70 px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-matcha sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
              <span className="h-1.5 w-1.5 rounded-full bg-matcha" />
              {t.menu.kicker}
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,9.5vw,5.2rem)] uppercase leading-[0.92] tracking-[-0.01em] text-forest sm:mt-5 sm:leading-[0.9]">
              {t.menu.title.map((line, index) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
                  className="block"
                  style={index === t.menu.title.length - 1 ? { color: "#5E7F35" } : undefined}
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
              className="max-w-md text-[14.5px] leading-relaxed text-forest/70 sm:text-base lg:ml-auto"
            >
              {t.menu.subtitle}
            </motion.p>
          </div>
        </div>

        {/* ---------- SMARTPHONE: Spotlight Card + Thumbnail Strip (no prices, no order btn) ---------- */}
        <div className="mt-8 md:hidden">
          <div className="rounded-[30px] border border-forest/8 bg-white/75 p-4 shadow-[0_28px_60px_-34px_rgba(31,48,23,0.38)] backdrop-blur-sm">
            {/* Active Spotlight Card */}
            <div
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="overflow-hidden rounded-[22px] bg-cream/90 shadow-[0_14px_34px_-22px_rgba(31,48,23,0.4)] ring-1 ring-forest/5"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={safeIndex}
                  initial={{ opacity: 0, scale: 0.985, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.99, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-[22px] bg-sage/50">
                    <Image
                      src={activeMedia.src}
                      alt={activeMedia.alt}
                      fill
                      sizes="92vw"
                      quality={90}
                      loading="eager"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="glass-sheen pointer-events-none absolute inset-0"
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-cream/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur-md">
                      <span>{String(safeIndex + 1).padStart(2, "0")}</span>
                      <span>{activeItem.tag}</span>
                    </span>
                  </div>

                  <div className="px-4 pb-5 pt-4">
                    <h3 className="font-display text-[1.45rem] uppercase leading-[1.02] tracking-tight text-forest">
                      {activeItem.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-forest/70">
                      {activeItem.desc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Selectable Mini Thumbnails Strip */}
            <div
              role="tablist"
              aria-label={t.menu.kicker}
              className="no-scrollbar -mx-1 mt-4 flex gap-3 overflow-x-auto px-1 pb-1 pt-1"
            >
              {items.map((item, index) => {
                const isActive = index === safeIndex;
                const media = MENU_MEDIA[index % MENU_MEDIA.length];
                return (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className="group flex w-[76px] shrink-0 flex-col items-center gap-1.5 text-center transition-transform active:scale-95"
                  >
                    <span
                      className={`relative block h-[76px] w-[76px] overflow-hidden rounded-[16px] bg-sage/50 transition-all duration-200 ${
                        isActive
                          ? "ring-2 ring-forest ring-offset-2 ring-offset-[#fdfcf9] shadow-[0_10px_22px_-12px_rgba(31,48,23,0.6)]"
                          : "opacity-75 ring-1 ring-forest/10 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="76px"
                        quality={75}
                        className="object-cover"
                      />
                    </span>
                    <span
                      className={`line-clamp-1 w-full text-[10.5px] font-medium leading-tight ${
                        isActive ? "font-semibold text-forest" : "text-forest/60"
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ---------- DESKTOP / TABLET: Original 3-Column Grid ---------- */}
        <div className="mt-12 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((item, index) => {
            const featured = index === 0;
            const media = MENU_MEDIA[index % MENU_MEDIA.length];

            return (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.06, ease: EASE }}
                whileHover={{ y: -6 }}
                className={`menu-card-depth group relative flex flex-col overflow-hidden rounded-[28px] border transition-colors duration-300 ${
                  featured
                    ? "border-forest bg-forest text-cream shadow-[0_30px_60px_-32px_rgba(31,48,23,0.92)]"
                    : "border-forest/10 bg-white/75 text-forest hover:border-matcha/35 hover:bg-white"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sage/50">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    quality={84}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="glass-sheen pointer-events-none absolute inset-0"
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t ${
                      featured ? "from-forest/80 to-transparent" : "from-forest/30 to-transparent"
                    }`}
                  />

                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="inline-flex h-7 items-center justify-center rounded-full border border-white/30 bg-forest/55 px-2.5 font-display text-xs tracking-[0.14em] text-cream backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] backdrop-blur-md ${
                        featured
                          ? "bg-matcha-bright/95 text-forest"
                          : "border border-white/40 bg-cream/85 text-forest"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[1.6rem] uppercase leading-[1] tracking-tight md:text-[1.7rem]">
                    {item.name}
                  </h3>
                  <p
                    className={`mt-2.5 flex-1 text-[14px] leading-relaxed ${
                      featured ? "text-cream/75" : "text-forest/65"
                    }`}
                  >
                    {item.desc}
                  </p>

                  <div className="mt-5 flex items-center justify-end">
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-105 ${
                        featured
                          ? "bg-matcha-bright text-forest"
                          : "bg-sage text-forest group-hover:bg-matcha group-hover:text-cream"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mt-6 hidden flex-col items-stretch justify-between gap-4 rounded-[26px] bg-sage p-5 sm:mt-8 sm:flex-row sm:items-center sm:gap-5 md:flex md:p-7"
        >
          <p className="max-w-lg text-[14px] font-medium leading-relaxed text-forest/80 md:text-[15px]">
            {t.menu.orderNote}
          </p>
          <a
            href={LINKS.yandexEats}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-matcha px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cream shadow-[0_16px_30px_-16px_rgba(31,48,23,0.9)] transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-matcha-bright"
          >
            {t.menu.orderCta}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}