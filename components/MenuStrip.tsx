"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { LINKS } from "@/lib/data";
import { ArrowUpRight } from "./Navbar";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MenuStrip() {
  const { t } = useLanguage();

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

        <div className="mt-8 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.menu.items.map((item, index) => {
            const featured = index === 0;
            return (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.06, ease: EASE }}
                whileHover={{ y: -6 }}
                className={`group relative flex min-h-0 flex-col overflow-hidden rounded-[22px] border p-5 transition-colors duration-300 sm:rounded-[26px] md:min-h-[232px] md:p-7 ${
                  featured
                    ? "border-forest bg-forest text-cream shadow-[0_30px_60px_-36px_rgba(31,48,23,0.9)]"
                    : "border-forest/10 bg-white/60 text-forest hover:border-matcha/35 hover:bg-sage/50"
                }`}
              >
                {featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-cream/10"
                  />
                )}

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-display text-sm tracking-[0.18em] ${
                      featured ? "text-sage/70" : "text-matcha/60"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] sm:px-3 sm:text-[9.5px] sm:tracking-[0.16em] ${
                      featured
                        ? "bg-matcha-bright text-forest"
                        : "border border-forest/15 bg-white/70 text-matcha"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[1.45rem] uppercase leading-[1] tracking-tight sm:mt-7 sm:text-[1.65rem] md:text-[1.8rem]">
                  {item.name}
                </h3>
                <p
                  className={`mt-2 text-[13.5px] leading-relaxed sm:mt-3 ${
                    featured ? "text-cream/75" : "text-forest/65"
                  }`}
                >
                  {item.desc}
                </p>

                <span
                  aria-hidden="true"
                  className={`mt-4 flex h-8 w-8 items-center justify-center self-end rounded-full opacity-90 transition-all duration-300 md:mt-auto md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 ${
                    featured
                      ? "bg-matcha-bright text-forest"
                      : "bg-matcha text-cream"
                  }`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mt-5 flex flex-col items-stretch justify-between gap-4 rounded-[22px] bg-sage p-5 sm:mt-6 sm:flex-row sm:items-center sm:gap-5 sm:rounded-[26px] md:p-7"
        >
          <p className="max-w-lg text-[13.5px] font-medium leading-relaxed text-forest/80 sm:text-sm md:text-[15px]">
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
