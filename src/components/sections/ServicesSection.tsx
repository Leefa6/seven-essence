"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/data/services";
import { Reveal } from "@/components/design/Reveal";

export function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  // Group by category
  const categories = [
    { label: "Manicure", ids: services.filter((s) => s.category === "Manicure").map((s) => s.id) },
    { label: "Pedicure", ids: services.filter((s) => s.category === "Pedicure").map((s) => s.id) },
    { label: "Manicure & Pedicure", ids: services.filter((s) => s.category === "Manicure & Pedicure").map((s) => s.id) },
    { label: "Shape & Colour", ids: services.filter((s) => s.category === "Shape & Colour").map((s) => s.id) },
    { label: "Brow & Lash", ids: services.filter((s) => s.category === "Brow & Lash").map((s) => s.id) },
  ].filter((c) => c.ids.length > 0);

  return (
    <section id="services" className="relative bg-charcoal py-24 md:py-36">
      {/* Top border */}
      <div className="absolute inset-x-0 top-0 h-px bg-muted-gold/15" />

      <div className="section-container">
        <div className="grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">

          {/* ── Left: heading ── */}
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow text-[9px] text-muted-gold/60">What We Offer</p>
              <h2 className="mt-5 font-serif text-[clamp(2.8rem,5vw,4.5rem)] font-light leading-[1.0] tracking-[-0.02em] text-ivory">
                Our<br />
                <em className="italic text-muted-gold">Services.</em>
              </h2>
              <p className="mt-6 max-w-xs font-sans text-sm font-light leading-relaxed text-ivory/45">
                Every service performed with patience, precision, and professional-grade products.
              </p>
              <div className="mt-10 h-px w-12 bg-muted-gold/40" />
              <p className="mt-4 font-sans text-[9px] uppercase tracking-[0.22em] text-ivory/30">
                Pangrati · Athens
              </p>
              <button
                type="button"
                className="cta-book-now mt-10 inline-flex items-center gap-2 border border-muted-gold/30 px-6 py-3 font-sans text-[9px] uppercase tracking-[0.22em] text-muted-gold transition-all hover:bg-muted-gold hover:text-near-black"
                onClick={() => {}}
              >
                Book Now
              </button>
            </div>
          </Reveal>

          {/* ── Right: accordion ── */}
          <div>
            {categories.map((cat, ci) => (
              <div key={cat.label} className={ci > 0 ? "mt-12" : ""}>
                {/* Category label */}
                <p className="mb-4 font-sans text-[9px] uppercase tracking-[0.3em] text-muted-gold/50">
                  {cat.label}
                </p>

                <div className="border-t border-ivory/8">
                  {services
                    .filter((s) => cat.ids.includes(s.id))
                    .map((service) => (
                      <div key={service.id} className="border-b border-ivory/8">
                        {/* Row */}
                        <button
                          type="button"
                          onClick={() => toggle(service.id)}
                          className="flex w-full items-center justify-between gap-6 py-5 text-left"
                        >
                          <div className="flex flex-1 items-baseline justify-between gap-4 pr-4">
                            <span className="font-serif text-xl font-light text-ivory/90 transition-colors group-hover:text-ivory">
                              {service.name}
                            </span>
                            <span className="shrink-0 font-sans text-sm font-light text-muted-gold">
                              from €{service.priceFrom}
                            </span>
                          </div>
                          <span className="shrink-0 text-ivory/30 transition-colors hover:text-ivory/60">
                            {openId === service.id
                              ? <Minus className="h-4 w-4" strokeWidth={1} />
                              : <Plus className="h-4 w-4" strokeWidth={1} />
                            }
                          </span>
                        </button>

                        {/* Expanded */}
                        <AnimatePresence>
                          {openId === service.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pb-6 pl-0 pr-10">
                                <p className="font-sans text-sm font-light leading-relaxed text-ivory/45">
                                  {service.description}
                                </p>
                                <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.2em] text-ivory/25">
                                  {service.duration}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-muted-gold/15" />
    </section>
  );
}
