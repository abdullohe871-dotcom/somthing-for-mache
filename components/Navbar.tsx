"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LangSwitcher } from "./LangSwitcher";
import { useLanguage } from "./LanguageProvider";
import { LINKS } from "@/lib/data";

const NAV_ITEMS = [
  { href: "#menu", key: "menu" },
  { href: "#atmosphere", key: "atmosphere" },
  { href: "#reviews", key: "reviews" },
  { href: "#locations", key: "locations" },
] as const;

export function Navbar() {
  const { t } = useLanguage();
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 16);
      const probe = 44;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-nav-theme]")
      );
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= probe && rect.bottom > probe;
      });
      setDark(current?.dataset.navTheme === "dark");
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  const solid = scrolled || dark || open;

  return (
    <>
      <header
        className={`pt-safe fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-500 ${
          dark ? "text-cream" : "text-forest"
        } ${
          solid
            ? dark
              ? "border-cream/10 bg-forest/85 backdrop-blur-xl"
              : "border-forest/10 bg-cream/90 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:h-[72px] sm:gap-3 sm:px-6 lg:px-10">
          {/* Logo */}
          <a
            href="#top"
            aria-label="Matcha Club by Mari Wellness — home"
            className="flex shrink-0 items-center"
          >
            <img
              src={
                dark
                  ? "/logo/matcha_club_logo_light.svg"
                  : "/logo/matcha_club_logo_dark.svg"
              }
              alt="Matcha Club by Mari Wellness"
              width={360}
              height={150}
              className="h-9 w-auto sm:h-11 md:h-12"
            />
          </a>

          {/* Center navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] opacity-80 transition-opacity hover:opacity-100"
              >
                {t.nav[item.key]}
                <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-matcha-bright transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <div className="sm:hidden">
              <LangSwitcher size="sm" />
            </div>
            <div className="hidden sm:block">
              <LangSwitcher size="md" />
            </div>
            <a
              href={LINKS.yandexEats}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-matcha px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap text-cream shadow-[0_8px_22px_-10px_rgba(31,48,23,0.7)] transition-all duration-300 hover:bg-matcha-bright hover:shadow-[0_10px_26px_-8px_rgba(31,48,23,0.6)] lg:inline-flex"
            >
              {t.nav.order}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current/25 transition-colors hover:bg-current/10 sm:h-11 sm:w-11 lg:hidden"
            >
              <span className="relative block h-3.5 w-[18px]">
                <span className="absolute left-0 top-0 h-[2px] w-full rounded-full bg-current" />
                <span className="absolute left-0 top-1/2 h-[2px] w-3/4 -translate-y-1/2 rounded-full bg-current" />
                <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="drawer-backdrop"
              type="button"
              aria-label={t.nav.closeMenu}
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
              className="fixed inset-0 z-[60] cursor-default bg-forest/55 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="drawer-panel"
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menu}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 300 }}
              className="pt-safe pb-safe fixed right-0 top-0 z-[70] flex h-[100dvh] w-[90%] max-w-sm flex-col overflow-y-auto bg-cream text-forest shadow-[-20px_0_60px_rgba(31,48,23,0.35)] lg:hidden"
            >
              <div className="flex items-center justify-between px-5 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
                <img
                  src="/logo/matcha_club_logo_dark.svg"
                  alt="Matcha Club by Mari Wellness"
                  width={360}
                  height={150}
                  className="h-10 w-auto sm:h-11"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label={t.nav.closeMenu}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 transition-colors active:scale-95 hover:bg-forest/5"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile" className="flex flex-col border-t border-forest/10 px-5 sm:px-6">
                {NAV_ITEMS.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    className="group flex min-h-[58px] items-center justify-between border-b border-forest/10 py-4 font-display text-[1.75rem] uppercase leading-none tracking-tight transition-colors active:text-matcha hover:text-matcha sm:py-5 sm:text-[2rem]"
                  >
                    <span className="flex items-baseline gap-3.5 sm:gap-4">
                      <span className="font-sans text-[11px] font-semibold tracking-[0.2em] text-matcha">
                        0{index + 1}
                      </span>
                      {t.nav[item.key]}
                    </span>
                    <ArrowUpRight className="h-5 w-5 -translate-x-1 opacity-45 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </a>
                ))}
              </nav>

              <div className="flex flex-col gap-3.5 px-5 pt-6 sm:px-6">
                <LangSwitcher size="lg" className="self-start" />
                <a
                  href={LINKS.yandexEats}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-matcha px-6 py-3.5 text-center font-sans text-xs font-bold uppercase tracking-[0.16em] text-cream shadow-[0_12px_28px_-12px_rgba(31,48,23,0.8)] transition-colors active:scale-[0.98] hover:bg-matcha-bright"
                >
                  {t.nav.order}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-forest/20 px-6 py-3 text-center font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-colors active:scale-[0.98] hover:border-forest/50"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {t.footer.instagram}
                </a>
              </div>

              <p className="mt-auto px-5 pb-6 pt-8 font-sans text-xs leading-relaxed text-forest/55 sm:px-6 sm:pb-8">
                {t.footer.tagline}
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
