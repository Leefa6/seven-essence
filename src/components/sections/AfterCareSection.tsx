"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: "cuticle-oil",
    name: "Nourishing Cuticle Oil",
    tagline: "Daily care ritual",
    description:
      "A lightweight blend of jojoba and vitamin E that absorbs quickly and keeps cuticles soft between appointments.",
    icon: "◇",
    accent: "bg-muted-gold/8",
    border: "border-muted-gold/20",
  },
  {
    id: "hand-cream",
    name: "Luxury Hand Cream",
    tagline: "Intensive hydration",
    description:
      "Rich shea and hyaluronic formula designed for hands that work. Absorbs completely — no greasy residue.",
    icon: "○",
    accent: "bg-burnt-copper/6",
    border: "border-burnt-copper/15",
  },
  {
    id: "strengthener",
    name: "Nail Strengthening Treatment",
    tagline: "Protective base",
    description:
      "Keratin-enriched formula that bonds to the nail plate, preventing splits and breakage between gel applications.",
    icon: "△",
    accent: "bg-warm-beige/40",
    border: "border-warm-beige",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function AfterCareSection() {
  return (
    <section id="aftercare" className="relative overflow-hidden bg-ivory py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-warm-beige/60" />

      <div className="section-container">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            <p className="eyebrow text-[9px] text-muted-gold/60">Home Ritual</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.5vw,5rem)] font-light leading-[0.95] tracking-[-0.02em] text-near-black">
              Extend the<br />
              <em className="italic text-muted-gold">Experience.</em>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-sm font-sans text-sm font-light leading-relaxed text-near-black/50 lg:text-right"
          >
            Great nails start in the salon and continue at home. Our team recommends these essentials for every client to keep results looking flawless longer.
          </motion.p>
        </div>

        {/* Product cards */}
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease, delay: i * 0.1 }}
              className={`group flex flex-col border p-8 ${p.accent} ${p.border} transition-colors duration-300 hover:border-muted-gold/40`}
            >
              {/* Icon glyph */}
              <span className="font-serif text-3xl text-near-black/15">{p.icon}</span>

              {/* Tag */}
              <p className="mt-6 font-sans text-[9px] uppercase tracking-[0.25em] text-near-black/35">
                {p.tagline}
              </p>

              {/* Name */}
              <h3 className="mt-2 font-serif text-2xl font-light text-near-black">
                {p.name}
              </h3>

              {/* Description */}
              <p className="mt-4 flex-1 font-sans text-sm font-light leading-relaxed text-near-black/55">
                {p.description}
              </p>

              {/* Divider */}
              <div className="mt-8 h-px bg-near-black/8" />

              {/* Ask in salon */}
              <p className="mt-4 font-sans text-[9px] uppercase tracking-[0.2em] text-near-black/30">
                Ask your technician in salon
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="mt-12 flex flex-col items-center gap-4 border border-warm-beige/60 bg-soft-cream px-8 py-10 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className="font-serif text-2xl font-light text-near-black">
              Your nails deserve the best care — <em className="italic text-burnt-copper">every day.</em>
            </p>
            <p className="mt-2 font-sans text-sm font-light text-near-black/45">
              Our team will guide you through the right aftercare routine at your appointment.
            </p>
          </div>
          <button
            type="button"
            className="cta-book-now group shrink-0 inline-flex items-center gap-2 bg-near-black px-6 py-3.5 font-sans text-[10px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-burnt-copper"
            onClick={() => {}}
          >
            Book Now
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-warm-beige/60" />
    </section>
  );
}
