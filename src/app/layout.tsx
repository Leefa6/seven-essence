import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/chat/ChatbotWidget";
import { TreatwellModal } from "@/components/booking/TreatwellModal";
import { StickyBookBar } from "@/components/booking/StickyBookBar";
import { CookieConsent } from "@/components/layout/CookieConsent";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sevenessence.gr"),
  title: "Seven Essence | Nail Salon in Pangrati, Athens",
  description:
    "Premium nail salon in Pangrati, Athens. Manicures, semi-permanent, pedicures, brow & lash. Rated 4.9★ on Treatwell with 839 reviews. Book your appointment.",
  keywords: [
    "nail salon Athens", "nail salon Pangrati", "manicure Athens",
    "pedicure Athens", "semi-permanent nails Athens", "Seven Essence",
    "νύχια Παγκράτι", "μανικιούρ Αθήνα",
  ],
  authors: [{ name: "Seven Essence" }],
  openGraph: {
    type: "website",
    locale: "el_GR",
    alternateLocale: "en_GB",
    siteName: "Seven Essence",
    title: "Seven Essence | Nail Salon in Pangrati, Athens",
    description: "Premium nail salon in Pangrati, Athens. Rated 4.9★ on Treatwell with 839 reviews.",
    images: [{ url: "/images/interior/salon-floor.jpg", width: 1200, height: 800, alt: "Seven Essence salon interior — Pangrati, Athens" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seven Essence | Nail Salon in Pangrati, Athens",
    description: "Premium nail salon in Pangrati, Athens. Rated 4.9★ on Treatwell.",
    images: ["/images/interior/salon-floor.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="grain-overlay min-h-[100dvh] bg-ivory font-sans text-near-black antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatbotWidget />
        <StickyBookBar />
        <TreatwellModal />
        <CookieConsent />
      </body>
    </html>
  );
}
