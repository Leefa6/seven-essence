"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { contactInfo } from "@/data/contact";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.5a8.18 8.18 0 0 0 4.77 1.52V6.57a4.85 4.85 0 0 1-1-.12z" />
    </svg>
  );
}

const footerNav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Aftercare", href: "#aftercare" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cancellation Policy", href: "/privacy#cancellations" },
  { label: "Cookie Settings", href: "/privacy#cookies" },
];

export function Footer() {
  return (
    <footer className="bg-near-black">
      {/* Top rule */}
      <div className="h-px bg-gradient-to-r from-transparent via-muted-gold/20 to-transparent" />

      <div className="section-container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">

          {/* Brand column */}
          <div>
            <div className="relative h-10 w-32">
              <Image
                src="/images/branding/logo.png"
                alt="Seven Essence"
                fill
                className="object-contain object-left brightness-0 invert opacity-80"
              />
            </div>
            <p className="mt-6 max-w-xs font-sans text-sm font-light leading-relaxed text-ivory/40">
              Boutique nail artistry in the heart of Pangrati, Athens. Precision, warmth, and flawless results — every visit.
            </p>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={contactInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center border border-ivory/12 text-ivory/35 transition-colors hover:border-muted-gold/50 hover:text-muted-gold"
                aria-label="Seven Essence on Instagram"
              >
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href={contactInfo.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center border border-ivory/12 text-ivory/35 transition-colors hover:border-muted-gold/50 hover:text-muted-gold"
                aria-label="Seven Essence on TikTok"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={contactInfo.treatwell}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 font-sans text-[9px] uppercase tracking-[0.2em] text-ivory/25 transition-colors hover:text-muted-gold/70"
              >
                Treatwell ↗
              </a>
            </div>

            {/* Rating */}
            <div className="mt-8 inline-flex items-center gap-2 border border-ivory/8 px-4 py-2">
              <span className="font-serif text-base text-ivory/60">4.9★</span>
              <span className="font-sans text-[9px] uppercase tracking-[0.18em] text-ivory/25">839 Reviews</span>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <p className="font-sans text-[9px] uppercase tracking-[0.28em] text-ivory/25">Navigate</p>
            <ul className="mt-6 space-y-3">
              {footerNav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-sans text-sm font-light text-ivory/45 transition-colors hover:text-ivory/80"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <p className="font-sans text-[9px] uppercase tracking-[0.28em] text-ivory/25">Visit</p>
            <div className="mt-6 space-y-3">
              <p className="font-sans text-sm font-light leading-relaxed text-ivory/45">
                {contactInfo.address}<br />{contactInfo.city}
              </p>
              <div className="space-y-1.5 pt-2">
                {contactInfo.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-2">
                    <span className="font-sans text-xs text-ivory/30">{h.days}</span>
                    <span className={`font-sans text-xs ${h.time === "Closed" ? "text-ivory/20" : "text-ivory/50"}`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p className="font-sans text-[9px] uppercase tracking-[0.28em] text-ivory/25">Stay in Touch</p>
            <p className="mt-4 font-sans text-sm font-light leading-relaxed text-ivory/35">
              Get early access to seasonal offers and nail inspiration.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 space-y-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full border border-ivory/10 bg-transparent px-4 py-2.5 font-sans text-sm font-light text-ivory/70 placeholder-ivory/20 outline-none transition-colors focus:border-muted-gold/40"
              />
              <button
                type="submit"
                className="w-full border border-ivory/10 px-4 py-2.5 font-sans text-[10px] uppercase tracking-[0.22em] text-ivory/40 transition-colors hover:border-muted-gold/40 hover:text-muted-gold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/6 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-xs text-ivory/20">
            © {new Date().getFullYear()} Seven Essence · Pangrati, Athens · All rights reserved
          </p>
          <div className="flex flex-wrap gap-4">
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-sans text-xs text-ivory/20 transition-colors hover:text-ivory/45"
              >
                {l.label}
              </Link>
            ))}
            <span className="font-sans text-xs text-ivory/15">EN · ΕΛ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
