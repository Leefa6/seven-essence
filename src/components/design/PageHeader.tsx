"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  dark?: boolean;
}

const ease = [0.16, 1, 0.3, 1] as const;

export function PageHeader({ eyebrow, title, subtitle, dark = false }: PageHeaderProps) {
  return (
    <section
      className={`relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28 ${
        dark ? "bg-near-black" : "bg-ivory"
      }`}
    >
      {/* Ambient glow */}
      {dark && (
        <div className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-muted-gold/4 blur-[100px]" />
      )}

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
        >
          <p className={`eyebrow text-[9px] ${dark ? "text-muted-gold/50" : "text-burnt-copper/60"}`}>
            {eyebrow}
          </p>
          <h1
            className={`mt-5 font-serif text-[clamp(3rem,7vw,6.5rem)] font-light leading-[0.95] tracking-[-0.025em] ${
              dark ? "text-ivory" : "text-near-black"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-6 max-w-md font-sans text-sm font-light leading-relaxed ${
                dark ? "text-ivory/40" : "text-near-black/45"
              }`}
            >
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      {/* Bottom rule */}
      <div
        className={`absolute inset-x-0 bottom-0 h-px ${
          dark ? "bg-muted-gold/10" : "bg-warm-beige/60"
        }`}
      />
    </section>
  );
}
