import type { Lang } from "./i18n";

export const LINKS = {
  instagram: "https://www.instagram.com/matchaclub.mari/",
  instagramMari: "https://www.instagram.com/mari.umo/",
  instagramWellness: "https://www.instagram.com/mari.wellness.co/",
  yandexEats:
    "https://eda.yandex.uz/tashkent/r/matcha_club_restaurant?placeSlug=matcha_club_by_mari_wellness",
};

export const BRAND_COLORS = {
  matcha: "#5E7F35",
  matchaBright: "#7A9A45",
  forest: "#1F3017",
  sage: "#DDE6CE",
  cream: "#F6F3EB",
  berry: "#C84B63",
  ink: "#1A2414",
};

export type ServiceKey = "dineIn" | "takeaway" | "delivery";

export interface Branch {
  id: string;
  number: string;
  name: string;
  shortName: string;
  tagKey: "flagship" | "mall" | "centre" | "it" | "forum" | "food";
  address: string;
  rating?: number;
  reviews?: number;
  price?: Record<Lang, string>;
  hours: string;
  phone?: string;
  phoneHref?: string;
  services?: ServiceKey[];
  coords: [number, number];
}

export const BRANCHES: Branch[] = [
  {
    id: "mari-wellness",
    number: "01",
    name: "Mari Wellness",
    shortName: "Mari Wellness",
    tagKey: "flagship",
    address: "Ukchi St 4, Tashkent",
    rating: 4.0,
    reviews: 75,
    hours: "00:00",
    coords: [41.3145, 69.2505],
  },
  {
    id: "tashkent-city-mall",
    number: "02",
    name: "Matcha Club Tashkent City Mall",
    shortName: "Tashkent City Mall",
    tagKey: "mall",
    address: "Botir Zokirov ko'chasi 7, 1st floor, Tashkent",
    rating: 3.8,
    reviews: 53,
    price: {
      en: "50–250k UZS",
      ru: "50–250 тыс. сум",
      uz: "50–250 ming so'm",
    },
    hours: "00:00",
    phone: "+998 77 778 77 77",
    phoneHref: "tel:+998777787777",
    coords: [41.3168, 69.2535],
  },
  {
    id: "shevchenko",
    number: "03",
    name: "Matcha Club Shevchenko",
    shortName: "Shevchenko",
    tagKey: "centre",
    address: "Taras Shevchenko ko'chasi 36 A, Tashkent",
    rating: 3.4,
    reviews: 5,
    hours: "23:00",
    coords: [41.3005, 69.2775],
  },
  {
    id: "it-park",
    number: "04",
    name: "Matcha Club IT Park",
    shortName: "IT Park",
    tagKey: "it",
    address: "Muminov Street 4 (Tepamasjid str. 4), Tashkent",
    rating: 5.0,
    reviews: 3,
    hours: "22:00",
    phone: "+998 70 111 17 77",
    phoneHref: "tel:+998701111777",
    services: ["dineIn", "takeaway", "delivery"],
    coords: [41.3408, 69.3368],
  },
  {
    id: "forum-bc",
    number: "05",
    name: "Matcha Club Forum BC",
    shortName: "Forum BC",
    tagKey: "forum",
    address: "Business Center, Sharaf Rashidov Avenue 16A Forum, Tashkent",
    hours: "20:00",
    phone: "+998 70 117 77 71",
    phoneHref: "tel:+998701177771",
    coords: [41.321, 69.274],
  },
  {
    id: "food-mall",
    number: "06",
    name: "Matcha Club Food Mall",
    shortName: "Food Mall",
    tagKey: "food",
    address: "Shakhrisabz proezd 6, Tashkent",
    hours: "01:00",
    phone: "+998 70 111 71 71",
    phoneHref: "tel:+998701117171",
    services: ["dineIn", "takeaway", "delivery"],
    coords: [41.3055, 69.288],
  },
];

export const CONTACT_PHONES = [
  { id: "tashkent-city-mall", label: "Tashkent City Mall", phone: "+998 77 778 77 77", href: "tel:+998777787777" },
  { id: "it-park", label: "IT Park", phone: "+998 70 111 17 77", href: "tel:+998701111777" },
  { id: "forum-bc", label: "Forum BC", phone: "+998 70 117 77 71", href: "tel:+998701177771" },
  { id: "food-mall", label: "Food Mall", phone: "+998 70 111 71 71", href: "tel:+998701117171" },
];

export const PHOTOS = [
  {
    src: "/images/atmosphere/atmosphere_01_arched_interior.png",
    width: 768,
    height: 1024,
  },
  {
    src: "/images/atmosphere/atmosphere_02_kitchen_counter.png",
    width: 768,
    height: 1024,
  },
  {
    src: "/images/atmosphere/atmosphere_03_marble_table.png",
    width: 768,
    height: 1024,
  },
  {
    src: "/images/atmosphere/atmosphere_04_copper_lamps.png",
    width: 768,
    height: 1024,
  },
  {
    src: "/images/atmosphere/atmosphere_05_for_pretty_mind.png",
    width: 768,
    height: 1024,
  },
] as const;

export const REVIEWER_INITIALS = ["M", "S", "K", "D", "N", "T", "A"];

export function yandexMapsUrl(coords: [number, number]): string {
  const [lat, lng] = coords;
  return `https://yandex.uz/maps/?pt=${lng},${lat}&z=17&l=map`;
}

export const SECTION_IDS = {
  hero: "top",
  story: "story",
  menu: "menu",
  atmosphere: "atmosphere",
  reviews: "reviews",
  locations: "locations",
} as const;
