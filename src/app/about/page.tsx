import { Metadata } from "next";
import { PageHeader } from "@/components/design/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const metadata: Metadata = {
  title: "About Us | Seven Essence",
  description:
    "Meet Evangelia and the team behind Seven Essence — a luxury nail studio in Pangrati, Athens built on precision, warmth, and professional-grade care.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Philosophy"
        title={
          <>
            Who We<br />
            <em className="italic text-burnt-copper">Are.</em>
          </>
        }
        subtitle="A modern beauty space in Pangrati, Athens — founded with one belief: that precision and warmth are not opposites."
      />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
