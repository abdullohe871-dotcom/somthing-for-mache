"use client";

import { useLanguage } from "./LanguageProvider";
import { LINKS } from "@/lib/data";
import { ArrowUpRight, InstagramIcon } from "./Navbar";

const QUICK_LINKS = [
  { href: "#menu", key: "menu" },
  { href: "#atmosphere", key: "atmosphere" },
  { href: "#reviews", key: "reviews" },
  { href: "#locations", key: "locations" },
] as const;

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      data-nav-theme="dark"
      className="grain relative overflow-hidden bg-forest text-cream"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 h-[420px] w-[420px] rounded-full bg-matcha/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 pb-28 pt-14 sm:px-10 md:pt-20 lg:pb-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <img
              src="/logo/matcha_club_logo_light.svg"
              alt="Matcha Club by Mari Wellness"
              width={360}
              height={150}
              className="h-14 w-auto sm:h-16 md:h-20"
            />
            <p className="mt-4 max-w-xs font-display text-[1.45rem] uppercase leading-[1.05] text-cream sm:mt-5 sm:text-[1.6rem] md:text-[1.8rem]">
              {t.footer.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65 sm:mt-4">
              {t.footer.about}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3">
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-cream/20 px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-cream transition-colors duration-300 active:scale-[0.98] hover:border-cream/60 hover:bg-cream/10"
              >
                <InstagramIcon className="h-4 w-4" />
                {t.footer.instagram}
              </a>
              <a
                href={LINKS.yandexEats}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-matcha px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-cream transition-colors duration-300 active:scale-[0.98] hover:bg-matcha-bright"
              >
                {t.footer.orderEats}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-sage/70">
                {t.footer.explore}
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-cream/80 sm:mt-5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[32px] items-center gap-2 transition-colors duration-300 hover:text-matcha-bright"
                    >
                      <span className="h-1 w-1 rounded-full bg-matcha-bright/70" />
                      {t.nav[link.key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-sage/70">
                {t.footer.follow}
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-cream/80 sm:mt-5">
                <li>
                  <a
                    href={LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2 transition-colors duration-300 hover:text-matcha-bright"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 opacity-70" />
                    {t.footer.instagram}
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.instagramMari}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2 transition-colors duration-300 hover:text-matcha-bright"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 opacity-70" />
                    @mari.umo
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.instagramWellness}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2 transition-colors duration-300 hover:text-matcha-bright"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 opacity-70" />
                    @mari.wellness.co
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-sage/70">
                {t.footer.delivery}
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-cream/80 sm:mt-5">
                <li>
                  <a
                    href={LINKS.yandexEats}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2 transition-colors duration-300 hover:text-matcha-bright"
                  >
                    <span className="h-1 w-1 rounded-full bg-matcha-bright/70" />
                    {t.footer.orderEats}
                  </a>
                </li>
                <li className="flex min-h-[32px] items-center gap-2 text-cream/60">
                  <span className="h-1 w-1 rounded-full bg-matcha-bright/70" />
                  {t.footer.city}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/10 pt-6 text-[11px] text-cream/50 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.credits}</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-[-4%] hidden select-none font-display text-[16vw] uppercase leading-none text-cream/[0.035] lg:block"
      >
        Matcha Club
      </div>
    </footer>
  );
}
