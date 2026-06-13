"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/design/Reveal";
import { Stagger, StaggerItem } from "@/components/design/Stagger";

const pillars = [
  {
    num: "01",
    title: "Premium Products",
    text: "We use only professional-grade, health-first formulas selected for lasting wear and nail integrity.",
  },
  {
    num: "02",
    title: "Expert Technicians",
    text: "Trained artists who listen first. Precision work delivered with an unhurried, personal touch.",
  },
  {
    num: "03",
    title: "A Space Designed for You",
    text: "Every detail of the space — from lighting to scent — is crafted to make you feel at ease.",
  },
  {
    num: "04",
    title: "Natural Results",
    text: "We care about nail health as much as aesthetics. Results that look effortless because they are.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-soft-cream py-24 md:py-36">
      {/* Subtle top border */}
      <div className="absolute inset-x-0 top-0 h-px bg-warm-beige/60" />

      <div className="section-container">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start lg:gap-24">

          {/* ── Left: image ── */}
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden">
                <Image
                  src="/images/interior/salon-floor.jpg"
                  alt="Seven Essence salon interior — Pangrati, Athens"
                  width={900}
                  height={700}
                  className="h-[480px] w-full object-cover transition-transform duration-700 hover:scale-[1.03] md:h-[600px]"
                />
              </div>
              {/* Offset caption card */}
              <div className="absolute -bottom-6 -right-4 border border-warm-beige bg-ivory px-6 py-4 shadow-[0_8px_32px_-8px_rgba(13,13,14,0.15)] md:-right-8">
                <p className="font-serif text-3xl font-light text-near-black">4.9★</p>
                <p className="mt-0.5 font-sans text-[9px] uppercase tracking-[0.22em] text-near-black/45">839 Treatwell Reviews</p>
              </div>
            </div>
          </Reveal>

          {/* ── Right: text ── */}
          <Reveal delay={0.15}>
            <p className="eyebrow text-[9px] text-burnt-copper/70">Our Philosophy</p>

            <h2 className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-light leading-[1.05] tracking-[-0.02em] text-near-black">
              Beauty is an<br />
              expression of<br />
              <em className="italic text-burnt-copper">confidence.</em>
            </h2>

            <p className="mt-8 max-w-md font-sans text-sm font-light leading-relaxed text-near-black/60">
              Seven Essence is a modern beauty space in the heart of Pangrati, Athens —
              founded by Evangelia Lempousi with one belief: that precision and warmth
              are not opposites. We combine technical expertise with a calm, hospitable
              environment so you leave feeling genuinely restored.
            </p>

            <p className="mt-4 max-w-md font-sans text-sm font-light leading-relaxed text-near-black/60">
              Our team speaks both Greek and English and welcomes every client with the
              same personal attention — whether it&apos;s your first visit or your fiftieth.
            </p>

            {/* Thin gold divider */}
            <div className="my-10 h-px w-16 bg-muted-gold/50" />

            {/* Pillars */}
            <Stagger className="grid gap-7 sm:grid-cols-2">
              {pillars.map((p) => (
                <StaggerItem key={p.num}>
                  <p className="font-sans text-[9px] uppercase tracking-[0.28em] text-muted-gold">{p.num}</p>
                  <h3 className="mt-2 font-serif text-lg font-normal text-near-black">{p.title}</h3>
                  <p className="mt-1.5 font-sans text-xs font-light leading-relaxed text-near-black/55">{p.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>

        {/* Second row: two detail photos */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid gap-6 sm:grid-cols-2"
        >
          <div className="overflow-hidden">
            <Image
              src="/images/interior/salon-overhead.jpg"
              alt="Seven Essence workstations with signature palm mural"
              width={800}
              height={520}
              className="h-[280px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.22em] text-near-black/35">
              Main floor · Manicure stations
            </p>
          </div>
          <div className="overflow-hidden">
            <Image
              src="/images/interior/Private room.png"
              alt="Seven Essence private treatment room"
              width={800}
              height={520}
              className="h-[280px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.22em] text-near-black/35">
              Private room · Brow & lash treatments
            </p>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-warm-beige/60" />
    </section>
  );
}
