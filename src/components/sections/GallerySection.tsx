"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const nailItems = [
  { id: 1, src: "/images/nails/pearl-shimmer.webp", label: "Pearl Aurora", aspect: "tall" },
  { id: 2, src: "/images/nails/evil-eye-pink.jpg", label: "Evil Eye Detail", aspect: "square" },
  { id: 3, src: "/images/nails/red-shimmer.jpg", label: "Deep Crimson", aspect: "square" },
  { id: 4, src: "/images/nails/purple-chrome.webp", label: "Violet Chrome", aspect: "tall" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function GallerySection() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-ivory py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-warm-beige/60" />

      <div className="section-container">
        {/* Headline row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            <p className="eyebrow text-[9px] text-burnt-copper/70">Our Work</p>
            <h2 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-near-black">
              Express<br />
              <em className="italic text-burnt-copper">Your Edge.</em>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-xs font-sans text-sm font-light leading-relaxed text-near-black/55 sm:text-right"
          >
            From subtle pearl finishes to bold chrome statements — every set is handcrafted at Seven Essence.
          </motion.p>
        </div>

        {/* Editorial grid */}
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {nailItems.map((item, i) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease, delay: i * 0.08 }}
              className={`group relative overflow-hidden ${item.aspect === "tall" ? "row-span-2" : ""}`}
            >
              <div className={`relative w-full overflow-hidden ${item.aspect === "tall" ? "h-[480px] md:h-[580px]" : "h-[230px] md:h-[280px]"}`}>
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-near-black/0 transition-colors duration-500 group-hover:bg-near-black/25" />
                {/* Label */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ivory/80">{item.label}</p>
                </div>
              </div>
            </motion.figure>
          ))}
        </div>

        {/* Bottom row: interior shots + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
        >
          <div className="group relative h-[200px] overflow-hidden">
            <Image
              src="/images/interior/salon-floor.jpg"
              alt="Seven Essence salon floor"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              sizes="33vw"
            />
          </div>
          <div className="group relative h-[200px] overflow-hidden">
            <Image
              src="/images/Exterior/Exterior outside.png"
              alt="Seven Essence exterior"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              sizes="33vw"
            />
          </div>
          {/* CTA card */}
          <div className="col-span-2 flex flex-col items-start justify-end bg-near-black p-8 md:col-span-1">
            <p className="font-sans text-[9px] uppercase tracking-[0.25em] text-ivory/40">Your nails are</p>
            <p className="mt-2 font-serif text-3xl font-light italic text-ivory">our canvas.</p>
            <button
              type="button"
              className="cta-book-now mt-8 inline-flex items-center gap-2 border border-muted-gold/40 px-5 py-2.5 font-sans text-[9px] uppercase tracking-[0.22em] text-muted-gold transition-colors hover:bg-muted-gold hover:text-near-black"
              onClick={() => {}}
            >
              Book Now <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-warm-beige/60" />
    </section>
  );
}
