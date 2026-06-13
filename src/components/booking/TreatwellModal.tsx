"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Seven Essence × Treatwell native booking modal.
 *
 * Trigger anywhere on the site by:
 *   • Adding the class `cta-book-now` to any element  ← matches the design spec
 *   • Or dispatching: window.dispatchEvent(new CustomEvent("open-treatwell-modal"))
 *
 * Desktop  → centered glass card (85vh, max-w 900px)
 * Mobile   → full-height bottom sheet (better for finger-tapping calendar slots)
 *
 * Important: Treatwell may set X-Frame-Options / CSP that block iframing.
 * If so, the modal will still mount; we surface a graceful fallback link
 * after the iframe fails to settle within ~6s.
 */

const TREATWELL_URL =
  "https://www.treatwell.gr/katasthma/seven-essence/?utm_source=sevenessence-site&utm_medium=embed";
const LOAD_TIMEOUT_MS = 6000;

export function TreatwellModal() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [stuck, setStuck] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const close = useCallback(() => setOpen(false), []);
  const openModal = useCallback(() => setOpen(true), []);

  // Listen for global triggers: custom event + .cta-book-now clicks
  useEffect(() => {
    const onEvent = () => openModal();

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest?.(".cta-book-now");
      if (trigger) {
        e.preventDefault();
        openModal();
      }
    };

    window.addEventListener("open-treatwell-modal", onEvent);
    document.addEventListener("click", onDocClick);
    return () => {
      window.removeEventListener("open-treatwell-modal", onEvent);
      document.removeEventListener("click", onDocClick);
    };
  }, [openModal]);

  // Lock body scroll & wire ESC
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);

    // Reset load state every time we open
    setLoaded(false);
    setStuck(false);
    timeoutRef.current = window.setTimeout(() => {
      // If iframe never reports load (likely X-Frame-Options block), show fallback
      if (!iframeRef.current?.contentWindow?.length) setStuck(true);
    }, LOAD_TIMEOUT_MS);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="treatwell-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-matte-black/30 backdrop-blur-md md:items-center md:p-6"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Book appointment"
        >
          <motion.div
            initial={{ y: "6%", opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: "6%", opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative flex w-full flex-col overflow-hidden bg-ivory shadow-[0_30px_80px_-20px_rgba(28,28,28,0.35)] ring-1 ring-white/40",
              // Mobile bottom-sheet
              "h-[92dvh] rounded-t-[28px]",
              // Desktop centered card
              "md:h-[85vh] md:max-h-[860px] md:w-full md:max-w-[900px] md:rounded-[28px]"
            )}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-matte-black/[0.06] bg-ivory/80 px-5 py-4 backdrop-blur-xl md:px-6">
              <div className="flex items-center gap-3">
                <span className="font-serif text-[11px] tracking-[0.32em] text-matte-black/80">
                  SEVEN ESSENCE
                </span>
                <span className="hidden text-[10px] uppercase tracking-[0.18em] text-matte-black/40 md:inline">
                  · Booking via Treatwell
                </span>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close booking"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-matte-black/10 bg-white/70 text-matte-black/70 transition-luxury hover:border-camel/40 hover:text-camel"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Iframe stage */}
            <div className="relative flex-1 bg-greige/20">
              {/* Loading spinner */}
              <AnimatePresence>
                {!loaded && !stuck && (
                  <motion.div
                    key="spinner"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ivory"
                  >
                    <Spinner />
                    <p className="text-[10px] uppercase tracking-[0.24em] text-matte-black/45">
                      Loading calendar…
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Fallback if iframe is blocked by Treatwell's headers */}
              {stuck && !loaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center">
                  <p className="font-serif text-2xl text-matte-black">
                    Continue on Treatwell
                  </p>
                  <p className="max-w-sm text-sm text-matte-black/60">
                    Our booking partner is opening in a secure window so you can
                    finish reserving your ritual.
                  </p>
                  <a
                    href={TREATWELL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-matte-black px-6 py-3 text-sm font-medium text-ivory transition-luxury hover:bg-camel"
                  >
                    Open Treatwell
                  </a>
                </div>
              )}

              <iframe
                ref={iframeRef}
                src={TREATWELL_URL}
                title="Treatwell booking"
                onLoad={() => {
                  setLoaded(true);
                  setStuck(false);
                  if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
                }}
                className={cn(
                  "h-full w-full border-0 transition-opacity duration-500",
                  loaded ? "opacity-100" : "opacity-0"
                )}
                allow="payment; clipboard-read; clipboard-write"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Spinner() {
  return (
    <span className="relative inline-flex h-10 w-10">
      <span className="absolute inset-0 rounded-full border border-matte-black/10" />
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-camel"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      />
    </span>
  );
}
