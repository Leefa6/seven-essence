import { Metadata } from "next";
import { PageHeader } from "@/components/design/PageHeader";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { BookingCTASection } from "@/components/sections/BookingCTASection";
import { AfterCareSection } from "@/components/sections/AfterCareSection";

export const metadata: Metadata = {
  title: "Services & Pricing | Seven Essence",
  description:
    "Browse Seven Essence's full menu — manicures, pedicures, gel, BIAB, nail art, brow and lash treatments. Real prices in EUR. Book on Treatwell.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Offer"
        title={
          <>
            Services &<br />
            <em className="italic text-muted-gold">Pricing.</em>
          </>
        }
        subtitle="Every treatment performed with patience, precision, and professional-grade products."
        dark
      />
      <ServicesSection />
      <AfterCareSection />
      <BookingCTASection />
    </>
  );
}
