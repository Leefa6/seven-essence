"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function BookingCTASection() {
  return (
    <section className="relative overflow-hidden bg-near-black py-28 md:py-40">
      {/* Ambient gold orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-[-20%] h-[500px] w-[500px] rounded-full bg-muted-gold/5 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[400px] w-[400px] rounded-full bg-burnt-copper/5 blur-[100px]" />
      </div>

      <div className="section-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow text-[9px] text-muted-gold/50">Reserve Your Ritual</p>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-[clamp(3rem,7vw,6rem)] font-light leading-[0.95] tracking-[-0.02em] text-ivory">
            Book Your<br />
            <em className="italic text-muted-gold">Experience.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-sm font-sans text-sm font-light leading-relaxed text-ivory/40">
            Your next set is just a few clicks away. Available Tuesday through Saturday in Pangrati, Athens.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              className="cta-book-now group inline-flex items-center gap-3 bg-muted-gold px-8 py-4 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-near-black transition-colors hover:bg-burnt-copper"
              onClick={() => {}}
            >
              Book Now
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </button>
            <a
              href="https://www.treatwell.gr/katasthma/seven-essence/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-ivory/15 px-8 py-4 font-sans text-[10px] uppercase tracking-[0.25em] text-ivory/50 transition-colors hover:border-ivory/30 hover:text-ivory/80"
            >
              View on Treatwell
            </a>
          </div>

          {/* Hours strip */}
          <div className="mx-auto mt-16 flex max-w-lg flex-wrap justify-center gap-x-8 gap-y-2 border-t border-ivory/8 pt-10">
            {[
              { d: "Tue – Fri", t: "10:00 – 20:00" },
              { d: "Wednesday", t: "10:00 – 18:00" },
              { d: "Saturday", t: "09:00 – 17:00" },
              { d: "Mon & Sun", t: "Closed" },
            ].map((h) => (
              <div key={h.d} className="text-center">
                <p className="font-sans text-[9px] uppercase tracking-[0.18em] text-ivory/25">{h.d}</p>
                <p className="mt-0.5 font-sans text-xs text-ivory/50">{h.t}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
