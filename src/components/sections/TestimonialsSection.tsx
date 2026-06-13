"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "Absolutely incredible attention to detail. My nails have never looked this clean and refined. The team at Seven Essence truly cares about their work.",
    author: "Maria K.",
    location: "Kolonaki, Athens",
    service: "Gel Manicure",
  },
  {
    id: 2,
    quote: "The atmosphere is warm, professional and somehow incredibly relaxing. I drive across Athens just to see Evangelia. It's always worth it.",
    author: "Sofia P.",
    location: "Glyfada, Athens",
    service: "Luxury Pedicure",
  },
  {
    id: 3,
    quote: "I've been coming here for eight months and I could never go back to anywhere else. The quality, the hospitality, the results — nothing compares.",
    author: "Elena T.",
    location: "Exarchia, Athens",
    service: "BIAB Manicure",
  },
  {
    id: 4,
    quote: "They took my nail art idea and made it even better than I imagined. Patient, precise, and genuinely talented people.",
    author: "Niki D.",
    location: "Pangrati, Athens",
    service: "Gel Colour & Nail Art",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => {
    setDirection(1);
    setActive((prev) => (prev + 1) % testimonials.length);
  };
  const prev = () => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance every 6s
  useEffect(() => {
    const timer = setTimeout(next, 6000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-soft-cream py-28 md:py-44">
      {/* Subtle texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.025] texture-plaster" />
      <div className="absolute inset-x-0 top-0 h-px bg-warm-beige/60" />

      <div className="section-container">
        {/* Heading row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="eyebrow text-[9px] text-burnt-copper/60">What Our Clients Say</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-near-black">
              Trusted by Athens&apos;<br />
              <em className="italic text-burnt-copper">Most Discerning.</em>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center border border-near-black/15 text-near-black/40 transition-colors hover:border-near-black/40 hover:text-near-black"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center border border-near-black/15 text-near-black/40 transition-colors hover:border-near-black/40 hover:text-near-black"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>

        {/* Quote area */}
        <div className="relative min-h-[240px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.6, ease }}
            >
              {/* Decorative opening quote */}
              <p className="pointer-events-none select-none font-serif text-[7rem] leading-[0.7] text-near-black/8 md:text-[10rem]">
                &ldquo;
              </p>
              <blockquote className="mt-2 font-serif text-[clamp(1.5rem,3.5vw,2.8rem)] font-light leading-[1.25] tracking-[-0.01em] text-near-black">
                {t.quote}
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <div className="h-px w-8 bg-muted-gold/60" />
                <div>
                  <p className="font-sans text-sm font-light text-near-black/80">{t.author}</p>
                  <p className="mt-0.5 font-sans text-[9px] uppercase tracking-[0.22em] text-near-black/35">
                    {t.location} &nbsp;·&nbsp; {t.service}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="mt-12 flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setDirection(i > active ? 1 : -1);
                setActive(i);
              }}
              aria-label={`Go to testimonial ${i + 1}`}
              className="h-px transition-all duration-300"
              style={{
                width: i === active ? "2rem" : "0.75rem",
                backgroundColor:
                  i === active
                    ? "var(--color-burnt-copper)"
                    : "var(--color-near-black)",
                opacity: i === active ? 1 : 0.2,
              }}
            />
          ))}
        </div>

        {/* Stat strip */}
        <div className="mt-20 grid grid-cols-3 divide-x divide-warm-beige/60 border border-warm-beige/60">
          {[
            { val: "4.9★", label: "Average Rating" },
            { val: "839+", label: "Treatwell Reviews" },
            { val: "100%", label: "Client Satisfaction" },
          ].map((s) => (
            <div key={s.label} className="py-6 text-center">
              <p className="font-serif text-3xl font-light text-near-black">{s.val}</p>
              <p className="mt-1 font-sans text-[9px] uppercase tracking-[0.2em] text-near-black/35">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-warm-beige/60" />
    </section>
  );
}
