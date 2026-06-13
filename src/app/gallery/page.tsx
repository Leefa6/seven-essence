import { Metadata } from "next";
import { PageHeader } from "@/components/design/PageHeader";
import { GallerySection } from "@/components/sections/GallerySection";
import { BookingCTASection } from "@/components/sections/BookingCTASection";

export const metadata: Metadata = {
  title: "Gallery | Seven Essence",
  description:
    "See the work coming out of Seven Essence — pearl finishes, chrome effects, nail art, and bold colour. Handcrafted in Pangrati, Athens.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title={
          <>
            Express Your<br />
            <em className="italic text-burnt-copper">Edge.</em>
          </>
        }
        subtitle="From understated pearl finishes to bold chrome statements — every set is handcrafted at Seven Essence."
      />
      <GallerySection />
      <BookingCTASection />
    </>
  );
}
