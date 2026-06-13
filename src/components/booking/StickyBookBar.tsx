"use client";

import { ArrowUpRight } from "lucide-react";

/**
 * Mobile-only sticky CTA → triggers the global Treatwell modal
 * via the shared `.cta-book-now` class.
 */
export function StickyBookBar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-safe-bottom pb-4 lg:hidden">
      <button
        type="button"
        className="cta-book-now pointer-events-auto group inline-flex w-full max-w-sm items-center justify-between gap-3 bg-near-black px-6 py-4 font-sans text-sm font-light tracking-[0.06em] text-ivory shadow-[0_20px_48px_-8px_rgba(13,13,14,0.6)] transition-colors active:scale-[0.98] hover:bg-burnt-copper"
        aria-label="Book appointment"
        onClick={() => {}}
      >
        <span>Κλείσε Ραντεβού · Book Now</span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ivory/15 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-px">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </button>
    </div>
  );
}
