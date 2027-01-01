import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingOrderButton } from "@/components/FloatingOrderButton";

const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const DESCRIPTION =
  "MATCHA CLUB by Mari Wellness — ceremonial matcha, healthy bowls & good energy in Tashkent. Iced Strawberry Matcha Latte, breakfasts, community events and delivery via Yandex Eats.";

export const metadata: Metadata = {
  title: "MATCHA CLUB by Mari Wellness — Pure. Green. Energy. | Tashkent",
  description: DESCRIPTION,
  keywords: [
    "Matcha Club",
    "Mari Wellness",
    "matcha Tashkent",
    "strawberry matcha latte",
    "ceremonial matcha Uzbekistan",
    "healthy bowls Tashkent",
    "Yandex Eats matcha",
  ],
  openGraph: {
    title: "MATCHA CLUB by Mari Wellness — Pure. Green. Energy.",
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
    siteName: "MATCHA CLUB by Mari Wellness",
  },
  twitter: {
    card: "summary_large_image",
    title: "MATCHA CLUB by Mari Wellness — Pure. Green. Energy.",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#5E7F35",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body className="bg-cream font-sans text-ink antialiased">
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingOrderButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
