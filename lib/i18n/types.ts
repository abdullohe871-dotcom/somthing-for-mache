export type Lang = "en" | "ru" | "uz";

/** Display order in the language switcher pill. */
export const LANG_ORDER: Lang[] = ["uz", "ru", "en"];

export const LANG_LABELS: Record<Lang, string> = {
  en: "ENG",
  ru: "RUS",
  uz: "UZ",
};

export const LANG_HTML: Record<Lang, string> = {
  en: "en",
  ru: "ru",
  uz: "uz",
};

export interface StoryCopy {
  kicker: string;
  title: string[];
  body: string;
  pill: string;
  cta?: string;
}

export interface Dict {
  nav: {
    menu: string;
    atmosphere: string;
    reviews: string;
    locations: string;
    order: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    title: string[];
    subtitle: string;
    order: string;
    explore: string;
    scroll: string;
    note: string;
  };
  story: StoryCopy[];
  menu: {
    kicker: string;
    title: string[];
    subtitle: string;
    orderNote: string;
    orderCta: string;
    items: { name: string; tag: string; desc: string }[];
  };
  atmosphere: {
    kicker: string;
    title: string;
    subtitle: string;
    frames: string;
    view: string;
    close: string;
    prev: string;
    next: string;
    hint: string;
    photos: { caption: string; alt: string }[];
  };
  reviews: {
    kicker: string;
    title: string[];
    subtitle: string;
    summary: string;
    regular: string;
    swipe: string;
    items: { name: string; text: string }[];
  };
  locations: {
    kicker: string;
    title: string[];
    subtitle: string;
    openUntil: string;
    reviewsCount: string;
    mapHint: string;
    fitAll: string;
    orderEats: string;
    openMaps: string;
    callKicker: string;
    callTitle: string;
    callSubtitle: string;
    callLabel: string;
    inTashkent: string;
    flagships: string;
    tags: Record<string, string>;
    services: { dineIn: string; takeaway: string; delivery: string };
  };
  footer: {
    tagline: string;
    about: string;
    explore: string;
    follow: string;
    delivery: string;
    instagram: string;
    orderEats: string;
    city: string;
    copyright: string;
    credits: string;
  };
  floating: {
    order: string;
    aria: string;
  };
}
