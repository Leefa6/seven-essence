"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

export function AboutTeaser() {
  return (
    <section className="relative overflow-hidden bg-soft-cream">
      <div className="grid lg:grid-cols-2 lg:min-h-[70vh]">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease }}
          className="relative h-[50vw] min-h-[320px] lg:h-auto"
        >
          <Image
            src="/images/interior/salon-floor.jpg"
            alt="Seven Essence interior"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-near-black/5" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="flex flex-col justify-center px-8 py-16 md:px-14 lg:px-16 lg:py-20"
        >
          <p className="eyebrow text-[9px] text-burnt-copper/60">Our Philosophy</p>

          <h2 className="mt-5 font-serif text-[clamp(2.4rem,4vw,3.8rem)] font-light leading-[1.0] tracking-[-0.02em] text-near-black">
            Beauty rooted<br />
            in <em className="italic text-burnt-copper">confidence.</em>
          </h2>

          <p className="mt-7 max-w-sm font-sans text-sm font-light leading-relaxed text-near-black/55">
            Seven Essence is a modern nail studio in Pangrati, Athens — built on the belief that precision and warmth are not opposites.
          </p>

          <Link
            href="/about"
            className="group mt-10 inline-flex w-fit items-center gap-3 font-sans text-[10px] uppercase tracking-[0.25em] text-near-black/50 transition-colors hover:text-near-black"
          >
            Our Story
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
          </Link>

          {/* Divider + stat */}
          <div className="mt-14 flex items-center gap-6 border-t border-near-black/8 pt-8">
            <div>
              <p className="font-serif text-2xl font-light text-near-black">4.9★</p>
              <p className="mt-0.5 font-sans text-[9px] uppercase tracking-[0.2em] text-near-black/35">839 Reviews</p>
            </div>
            <div className="h-8 w-px bg-near-black/10" />
            <p className="font-sans text-xs font-light text-near-black/40">
              Treatwell&apos;s top-rated<br />nail studio in Pangrati
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
