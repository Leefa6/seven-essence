import { Metadata } from "next";
import { PageHeader } from "@/components/design/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Location | Seven Essence",
  description:
    "Find Seven Essence at 26 Antinoros Street, Pangrati, Athens. Opening hours, directions, and booking info.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Visit Us"
        title={
          <>
            Find Us in<br />
            <em className="italic text-burnt-copper">Pangrati.</em>
          </>
        }
        subtitle="26 Antinoros Street, Pangrati, Athens — a calm neighbourhood perfect for an unhurried visit."
      />
      <ContactSection />
    </>
  );
}
