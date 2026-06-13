"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "se_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-[1.5rem] border border-matte-black/[0.07] bg-ivory/95 p-5 shadow-[0_20px_60px_-12px_rgba(28,28,28,0.22)] backdrop-blur-xl ring-1 ring-white/50 md:inset-x-auto md:left-6 md:right-auto md:bottom-6"
        >
          <p className="text-[10px] uppercase tracking-[0.24em] text-camel">
            Cookies
          </p>
          <p className="mt-2 text-sm leading-relaxed text-matte-black/75">
            We use cookies to ensure the site works correctly. No tracking or
            advertising cookies are set.{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-2 hover:text-camel"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={accept}
              className="flex-1 rounded-full bg-matte-black py-2.5 text-xs font-medium tracking-wide text-ivory transition-colors hover:bg-camel"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={decline}
              className="flex-1 rounded-full border border-matte-black/15 py-2.5 text-xs font-medium tracking-wide text-matte-black/70 transition-colors hover:border-camel/40 hover:text-camel"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
