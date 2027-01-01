import type { Dict } from "./types";

export const en: Dict = {
  nav: {
    menu: "Menu",
    atmosphere: "Atmosphere",
    reviews: "Reviews",
    locations: "Locations",
    order: "Order on Yandex Eats",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    badge: "TASHKENT • MATCHA EDITORIAL",
    title: ["PURE.", "GREEN.", "ENERGY."],
    subtitle:
      "Ceremonial-grade matcha crafted daily in Tashkent. Smooth, vibrant, and made to elevate your routine.",
    order: "Order on Yandex Eats",
    explore: "Explore Menu",
    scroll: "Scroll to craft the cup",
    note: "6 spots in Tashkent · Delivery via Yandex Eats",
  },
  story: [
    {
      kicker: "01 · THE BASE",
      title: ["BERRY", "AT HEART."],
      body: "Everything starts with house-made strawberry puree — bright, jammy and poured in first so every single sip begins with real berries.",
      pill: "Real strawberries · No syrups",
    },
    {
      kicker: "02 · THE CHILL",
      title: ["CHILLED TO", "PERFECTION."],
      body: "Crystal-clear ice and silky oat or almond milk are poured slowly over the berry base, creating that cloud-like marbled swirl.",
      pill: "Oat or almond milk · Clear ice",
    },
    {
      kicker: "03 · THE WHISK",
      title: ["THE PERFECT", "WHISK."],
      body: "Ceremonial-grade matcha, hand-whisked with a bamboo chasen until emerald and velvety, then floated cleanly right on top.",
      pill: "Ceremonial grade · Hand-whisked",
    },
    {
      kicker: "04 · THE FINISH",
      title: ["SIP THE", "VIBE."],
      body: "Three clean layers, one unforgettable sip. The Iced Strawberry Matcha Latte — the drink that turned Matcha Club into a Tashkent ritual.",
      pill: "Signature Iced Strawberry Matcha",
    },
    {
      kicker: "05 · THE MOMENT",
      title: ["IMPOSSIBLE", "TO RESIST."],
      body: "Made for slow mornings, good company and a little everyday joy. Find your nearest Matcha Club and make it yours.",
      pill: "Good energy only",
      cta: "Find a Branch",
    },
  ],
  menu: {
    kicker: "THE MENU",
    title: ["MATCHA, BOWLS", "& GOOD ENERGY."],
    subtitle:
      "From the signature Strawberry Matcha to all-day bowls and breakfasts — everything is crafted fresh, every single day.",
    orderNote: "Everything is available for delivery across Tashkent.",
    orderCta: "Order on Yandex Eats",
    items: [
      {
        name: "Iced Strawberry Matcha Latte",
        tag: "Signature",
        desc: "House strawberry puree, silky milk, clear ice and hand-whisked ceremonial matcha.",
      },
      {
        name: "Banana Matcha Latte",
        tag: "Iced / Hot",
        desc: "Ripe banana, creamy milk and ceremonial-grade matcha — naturally sweet and comforting.",
      },
      {
        name: "Classic Ceremonial Matcha",
        tag: "Iced / Hot",
        desc: "Pure whisked ceremonial matcha with the milk of your choice. Smooth, never bitter.",
      },
      {
        name: "Healthy Bowls",
        tag: "Kitchen",
        desc: "Fresh grains, greens, fruit and house dressings — colourful, filling and made to order.",
      },
      {
        name: "Breakfasts",
        tag: "All day",
        desc: "Slow mornings done right: toasts, eggs, granola and fresh plates to start with good energy.",
      },
      {
        name: "Community Events",
        tag: "Club",
        desc: "Tastings, workshops and matcha meet-ups. A place to gather, sip and belong.",
      },
    ],
  },
  atmosphere: {
    kicker: "INSIDE MATCHA CLUB",
    title: "THE ATMOSPHERE",
    subtitle:
      "Soft arches, warm copper light and corners made for slow matcha moments — step inside our Tashkent spaces.",
    frames: "5 frames · Tashkent",
    view: "View photo",
    close: "Close gallery",
    prev: "Previous photo",
    next: "Next photo",
    hint: "Click any frame to open",
    photos: [
      {
        caption: "Arched hall, botanical murals & plush seating",
        alt: "Bright arched interior with a blue botanical mural and plush seating",
      },
      {
        caption: "Warm light, bowls on display & fresh fruit",
        alt: "Warm kitchen counter with stacked bowls and fresh fruit on display",
      },
      {
        caption: "Marble table, cane chair & the bowl menu",
        alt: "Minimalist marble table with a cane chair and a bowl menu",
      },
      {
        caption: "Signature copper pendant lamps over the counter",
        alt: "Copper pendant lamps hanging over the open cafe counter",
      },
      {
        caption: "A quiet green corner — “for pretty mind”",
        alt: "Cosy interior corner with greenery under a for pretty mind sign",
      },
    ],
  },
  reviews: {
    kicker: "REVIEWS",
    title: ["GOOD ENERGY,", "IN THEIR WORDS."],
    subtitle:
      "Real guests, real rituals. Here is what Tashkent says about Matcha Club.",
    summary: "7 glowing reviews from happy regulars",
    regular: "Matcha Club regular",
    swipe: "Swipe to read more",
    items: [
      {
        name: "Malika R.",
        text: "Best iced strawberry matcha in Tashkent! Smooth, never bitter, and the aesthetic at Tashkent City Mall is unmatched. Definitely recommend!",
      },
      {
        name: "Sardor A.",
        text: "IT Park branch is my daily morning ritual. Clean energy without coffee jitters, plus their healthy bowls keep me productive all day.",
      },
      {
        name: "Kamila T.",
        text: "Honestly obsessed with Matcha Club by Mari Wellness. The atmosphere feels like a mini retreat in the city — bring your friends here!",
      },
      {
        name: "Diyor K.",
        text: "Fast delivery through Yandex Eats and the matcha arrives cold and perfectly layered every single time. 10/10 would recommend.",
      },
      {
        name: "Nodira S.",
        text: "I tried the banana matcha latte and a breakfast bowl at Forum BC. Fresh ingredients, friendly staff, and gorgeous green branding.",
      },
      {
        name: "Timur B.",
        text: "The Food Mall spot stays open until 1 AM, which is a lifesaver. Best late-night matcha and good energy in Tashkent!",
      },
      {
        name: "Alina M.",
        text: "Everyone I brought to Matcha Club became a regular. Truly the gold standard for ceremonial matcha in Uzbekistan.",
      },
    ],
  },
  locations: {
    kicker: "FIND US",
    title: ["SIX SPOTS.", "ONE GOOD ENERGY."],
    subtitle:
      "From Tashkent City Mall to IT Park — tap a branch and the map flies straight to it.",
    openUntil: "Open until {time}",
    reviewsCount: "{count} reviews",
    mapHint: "Tap a branch to fly to it",
    fitAll: "Show all branches",
    orderEats: "Yandex Eats",
    openMaps: "Open in Maps",
    callKicker: "CALL US",
    callTitle: "Craving matcha now? Call us.",
    callSubtitle:
      "Our team is happy to help with orders, pickups and everything in between.",
    callLabel: "Call",
    inTashkent: "Tashkent",
    flagships: "6 branches",
    tags: {
      flagship: "Flagship",
      mall: "Mall",
      centre: "City centre",
      it: "IT Park",
      forum: "Business centre",
      food: "Food hall",
    },
    services: {
      dineIn: "Dine-in",
      takeaway: "Takeaway",
      delivery: "Delivery",
    },
  },
  footer: {
    tagline: "Matcha, bowls & good energy only.",
    about:
      "Ceremonial matcha, healthy bowls and good company — crafted daily in Tashkent.",
    explore: "Explore",
    follow: "Follow",
    delivery: "Delivery",
    instagram: "@matchaclub.mari",
    orderEats: "Order on Yandex Eats",
    city: "Tashkent, Uzbekistan",
    copyright: "Copyright © 2027 Matcha Club by Mari Wellness.",
    credits: "All rights reserved.",
  },
  floating: {
    order: "Order Now",
    aria: "Order on Yandex Eats",
  },
};
