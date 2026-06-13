"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Instagram } from "lucide-react";
import { contactInfo } from "@/data/contact";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.5a8.18 8.18 0 0 0 4.77 1.52V6.57a4.85 4.85 0 0 1-1-.12z" />
    </svg>
  );
}

const ease = [0.16, 1, 0.3, 1] as const;

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-espresso py-24 md:py-36">
      <div className="absolute inset-x-0 top-0 h-px bg-muted-gold/10" />

      <div className="section-container">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            <p className="eyebrow text-[9px] text-muted-gold/50">Visit Us</p>
            <h2 className="mt-5 font-serif text-[clamp(2.6rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-ivory">
              Come<br />
              <em className="italic text-muted-gold">Find Us.</em>
            </h2>
            <p className="mt-8 font-sans text-sm font-light leading-relaxed text-ivory/45">
              We&apos;re in the heart of Pangrati — one of Athens&apos; most charming residential neighbourhoods, a short walk from Filopappou and the city centre.
            </p>

            {/* Social */}
            <div className="mt-10">
              <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ivory/30">Follow Along</p>
              <div className="mt-4 flex gap-3">
                <a
                  href={contactInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center border border-ivory/15 text-ivory/40 transition-colors hover:border-muted-gold/60 hover:text-muted-gold"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <a
                  href={contactInfo.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center border border-ivory/15 text-ivory/40 transition-colors hover:border-muted-gold/60 hover:text-muted-gold"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: info blocks */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
            className="space-y-0 divide-y divide-ivory/8 border border-ivory/8"
          >
            {/* Address */}
            <div className="flex gap-5 p-6">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold/60" strokeWidth={1.5} />
              <div>
                <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ivory/30">Address</p>
                <p className="mt-2 font-sans text-sm font-light leading-relaxed text-ivory/70">
                  {contactInfo.address}<br />{contactInfo.city}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-5 p-6">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-gold/60" strokeWidth={1.5} />
              <div className="flex-1">
                <p className="font-sans text-[9px] uppercase tracking-[0.22em] text-ivory/30">Opening Hours</p>
                <ul className="mt-3 space-y-2">
                  {contactInfo.hours.map((h) => (
                    <li
                      key={h.days}
                      className="flex items-baseline justify-between gap-4 font-sans text-sm font-light"
                    >
                      <span className="text-ivory/60">{h.days}</span>
                      <span className={h.time === "Closed" ? "text-ivory/25" : "text-muted-gold/80"}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Map embed */}
            <div className="overflow-hidden">
              <iframe
                title="Seven Essence — 26 Antinoros, Pangrati, Athens"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3145.123!2d23.7486!3d37.9726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1bd4b4d8c7b1f%3A0x7c2b8f6e0a4d5e3a!2sSeven%20Essence!5e0!3m2!1sen!2sgr!4v1700000000000!5m2!1sen!2sgr"
                width="100%"
                height="220"
                style={{ border: 0, display: "block", filter: "invert(0.85) hue-rotate(180deg) saturate(0.3)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-muted-gold/10" />
    </section>
  );
}
