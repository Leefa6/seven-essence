"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Manicure",
    description: "Gel, BIAB, builder, and classic polish finishes — from soft naturals to bold art.",
    from: "€12",
  },
  {
    name: "Pedicure",
    description: "Spa and express pedicures for feet that feel as good as they look.",
    from: "€22",
  },
  {
    name: "Shape & Colour",
    description: "Standalone colour change, refill, or shape appointment.",
    from: "€3",
  },
  {
    name: "Brow & Lash",
    description: "Lamination, tinting, threading and lash lifts — brow and eye treatments.",
    from: "€8",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function ServicesTeaser() {
  return (
    <section className="relative bg-charcoal py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-muted-gold/12" />

      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="eyebrow text-[9px] text-muted-gold/50">What We Do</p>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-ivory">
              Our <em className="italic text-muted-gold">Services.</em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.25em] text-ivory/40 transition-colors hover:text-muted-gold"
            >
              View All Services
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
            </Link>
          </motion.div>
        </div>

        {/* Category rows */}
        <div className="mt-14 border-t border-ivory/8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease, delay: i * 0.07 }}
              className="group border-b border-ivory/8"
            >
              <Link href="/services" className="flex items-center justify-between gap-6 py-7">
                <div className="flex flex-1 items-baseline gap-6">
                  <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-ivory/20 w-4">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-2xl font-light text-ivory/85 transition-colors group-hover:text-ivory">
                      {cat.name}
                    </h3>
                    <p className="mt-1 hidden font-sans text-sm font-light text-ivory/35 sm:block">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-sans text-sm text-muted-gold/70">from {cat.from}</span>
                  <ArrowRight className="h-4 w-4 text-ivory/15 transition-all duration-300 group-hover:translate-x-1 group-hover:text-muted-gold" strokeWidth={1} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-col items-center gap-4 border border-ivory/8 px-8 py-8 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <p className="font-sans text-sm font-light text-ivory/40">
            Every service performed with professional-grade products and an unhurried touch.
          </p>
          <button
            type="button"
            className="cta-book-now shrink-0 inline-flex items-center gap-2 bg-muted-gold px-6 py-3 font-sans text-[10px] uppercase tracking-[0.22em] text-near-black transition-colors hover:bg-burnt-copper"
            onClick={() => {}}
          >
            Book Now
          </button>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-muted-gold/12" />
    </section>
  );
}
