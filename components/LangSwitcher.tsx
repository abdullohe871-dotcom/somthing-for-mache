"use client";

import { LANG_LABELS, LANG_ORDER } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

interface LangSwitcherProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function LangSwitcher({ className = "", size = "md" }: LangSwitcherProps) {
  const { lang, setLang } = useLanguage();

  const padding =
    size === "sm"
      ? "px-2 py-1 text-[10px]"
      : size === "lg"
        ? "px-3.5 py-2 text-xs"
        : "px-2.5 py-1.5 text-[11px]";

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex shrink-0 items-center rounded-full border border-current/25 bg-current/[0.04] p-1 backdrop-blur-sm ${className}`}
    >
      {LANG_ORDER.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`rounded-full font-sans font-semibold tracking-[0.14em] transition-all duration-300 ${padding} ${
              active
                ? "bg-matcha text-cream shadow-[0_4px_12px_rgba(31,48,23,0.25)]"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            {LANG_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
