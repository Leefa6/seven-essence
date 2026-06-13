import { HeroSection } from "@/components/sections/HeroSection";
import { AboutTeaser } from "@/components/sections/home/AboutTeaser";
import { ServicesTeaser } from "@/components/sections/home/ServicesTeaser";
import { GalleryTeaser } from "@/components/sections/home/GalleryTeaser";
import { BookingCTASection } from "@/components/sections/BookingCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutTeaser />
      <ServicesTeaser />
      <GalleryTeaser />
      <BookingCTASection />
    </>
  );
}
