"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { contactInfo } from "@/data/contact";

const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-ivory">
      {/* Subtle ambient gradient */}
      <div className="pointer-events-none absolute inset-0 mesh-ambient" />

      {/* Decorative thin gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-muted-gold/30 to-transparent" />

      <div className="grid min-h-[100dvh] lg:grid-cols-[1fr_1fr]">

        {/* ── Left: text column ── */}
        <div className="relative z-10 flex flex-col justify-between px-6 pb-12 pt-32 md:px-10 md:pb-16 md:pt-36 lg:px-14 lg:pb-20">

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="eyebrow text-[9px] text-burnt-copper/70"
          >
            Pangrati &nbsp;·&nbsp; Athens &nbsp;·&nbsp; Est. 2024
          </motion.p>

          {/* Main headline */}
          <div className="mt-auto">
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.1 }}
              className="font-serif text-[clamp(3.5rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-near-black"
            >
              Nails that<br />
              make a<br />
              <em className="not-italic text-burnt-copper">Statement.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
              className="mt-6 max-w-xs font-sans text-sm font-light leading-relaxed tracking-wide text-near-black/55"
            >
              Bold artistry. Flawless technique.<br />
              Unapologetically polished.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.45 }}
              className="mt-10"
            >
              <button
                type="button"
                className="cta-book-now group inline-flex items-center gap-3 bg-near-black px-7 py-3.5 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-ivory transition-colors duration-300 hover:bg-burnt-copper"
                onClick={() => {}}
              >
                Book Your Appointment
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
            </motion.div>

            {/* Rating + social */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-12 flex items-center gap-8 border-t border-near-black/8 pt-8"
            >
              <div>
                <p className="font-serif text-2xl font-light text-near-black">4.9★</p>
                <p className="mt-0.5 font-sans text-[9px] uppercase tracking-[0.2em] text-near-black/40">839 reviews</p>
              </div>
              <div className="h-8 w-px bg-near-black/10" />
              <div className="flex gap-5">
                <a
                  href={contactInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[9px] uppercase tracking-[0.22em] text-near-black/40 hover:text-burnt-copper transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={contactInfo.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[9px] uppercase tracking-[0.22em] text-near-black/40 hover:text-burnt-copper transition-colors"
                >
                  TikTok
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Right: image column ── */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease }}
          className="relative h-[55vw] lg:h-auto"
        >
          <Image
            src="/images/Exterior/Exterior outside.png"
            alt="Seven Essence — Pangrati, Athens"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Gradient bleed into left column on desktop */}
          <div className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-ivory to-transparent lg:block" />
          {/* Subtle dark tint */}
          <div className="absolute inset-0 bg-near-black/10" />

          {/* Floating label */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute bottom-8 right-8 border border-ivory/30 bg-near-black/60 px-5 py-3 backdrop-blur-sm"
          >
            <p className="font-sans text-[9px] uppercase tracking-[0.25em] text-ivory/60">Seven Essence</p>
            <p className="mt-0.5 font-serif text-base italic text-ivory/90">Pangrati, Athens</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
