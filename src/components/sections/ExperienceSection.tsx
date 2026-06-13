"use client";

import {
  Sun,
  Home,
  Sparkles,
  Award,
  Calendar,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/design/Section";
import { Stagger, StaggerItem } from "@/components/design/Stagger";
import { Reveal } from "@/components/design/Reveal";
import { Eyebrow, SectionTitle, Lead } from "@/components/design/Typography";
import { experienceHighlights } from "@/data/experience";

const icons: Record<string, LucideIcon> = {
  sun: Sun,
  home: Home,
  sparkles: Sparkles,
  award: Award,
  calendar: Calendar,
};

export function ExperienceSection() {
  return (
    <Section id="experience" dark ambient>
      <Reveal>
        <Eyebrow className="mb-5 border-camel/30 bg-camel/10 text-glow">
          The experience
        </Eyebrow>
        <SectionTitle className="text-ivory">Every visit considered</SectionTitle>
        <Lead className="mt-6 text-ivory/60">
          A boutique wellness destination — not a rushed nail bar, but a place to
          arrive, exhale, and leave restored.
        </Lead>
      </Reveal>

      <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {experienceHighlights.map((item) => {
          const Icon = icons[item.icon] ?? Sparkles;
          return (
            <StaggerItem key={item.id}>
              <div className="h-full rounded-[2rem] border border-ivory/10 bg-ivory/[0.04] p-8 backdrop-blur-sm">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full border border-glow/25 bg-glow/10">
                  <Icon className="h-5 w-5 text-glow" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl text-ivory">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/55">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
