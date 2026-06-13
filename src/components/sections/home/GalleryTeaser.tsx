"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const photos = [
  { src: "/images/nails/pearl-shimmer.webp", label: "Pearl Aurora" },
  { src: "/images/nails/evil-eye-pink.jpg", label: "Evil Eye" },
  { src: "/images/nails/red-shimmer.jpg", label: "Deep Crimson" },
  { src: "/images/nails/purple-chrome.webp", label: "Violet Chrome" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function GalleryTeaser() {
  return (
    <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-warm-beige/60" />

      <div className="section-container">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="eyebrow text-[9px] text-burnt-copper/60">Our Work</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-near-black">
              The <em className="italic text-burnt-copper">Craft.</em>
            </h2>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.25em] text-near-black/40 transition-colors hover:text-near-black"
          >
            View Full Gallery
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </Link>
        </motion.div>

        {/* Photo strip */}
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((p, i) => (
            <motion.div
              key={p.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
              className="group relative overflow-hidden"
            >
              <Link href="/gallery">
                <div className="relative h-[240px] overflow-hidden md:h-[300px]">
                  <Image
                    src={p.src}
                    alt={p.label}
                    fill
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-near-black/0 transition-colors duration-500 group-hover:bg-near-black/20" />
                  <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-400 group-hover:translate-y-0">
                    <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ivory/80">{p.label}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-warm-beige/60" />
    </section>
  );
}
