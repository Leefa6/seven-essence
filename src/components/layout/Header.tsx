"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { navLinks } from "@/data/contact";
import { springLuxury, staggerContainer, staggerItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const scrolled = useScrolled();

  // On sub-pages the header is always "scrolled" style (dark bg)
  const isSubPage = pathname !== "/";
  const darkMode = scrolled || isSubPage;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-40 transition-all duration-500",
          darkMode
            ? "bg-near-black/95 backdrop-blur-xl shadow-[0_1px_0_rgba(191,164,122,0.10)]"
            : "bg-transparent"
        )}
      >
        <div className="pointer-events-auto section-container flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link href="/" aria-label="Seven Essence — home" className="shrink-0">
            <Image
              src="/images/branding/logo.png"
              alt="Seven Essence"
              width={180}
              height={48}
              className={cn(
                "h-9 w-auto object-contain transition-all duration-500",
                darkMode ? "brightness-0 invert" : "brightness-0"
              )}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "eyebrow text-[9px] transition-colors duration-300",
                    darkMode
                      ? isActive
                        ? "text-muted-gold"
                        : "text-ivory/50 hover:text-ivory"
                      : isActive
                        ? "text-burnt-copper"
                        : "text-near-black/50 hover:text-near-black"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Book CTA */}
          <div className="hidden items-center lg:flex">
            <button
              type="button"
              className={cn(
                "cta-book-now eyebrow text-[9px] border px-5 py-2.5 transition-all duration-300",
                darkMode
                  ? "border-muted-gold/40 text-muted-gold hover:bg-muted-gold hover:text-near-black"
                  : "border-near-black/30 text-near-black hover:bg-near-black hover:text-ivory"
              )}
              onClick={() => {}}
            >
              Book Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={
                  i === 0 ? (open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 })
                  : i === 1 ? { opacity: open ? 0 : 1 }
                  : open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
                }
                transition={springLuxury}
                className={cn(
                  "block h-px w-6",
                  darkMode ? "bg-ivory" : "bg-near-black"
                )}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 flex flex-col bg-near-black lg:hidden"
          >
            {/* Close button */}
            <button
              type="button"
              className="absolute right-6 top-6 p-2 text-ivory/60 hover:text-ivory"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <X className="h-6 w-6" strokeWidth={1} />
            </button>

            <motion.nav
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex h-full flex-col justify-center gap-1 px-10"
            >
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div key={link.href} variants={staggerItem}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block py-4 font-serif text-4xl italic transition-colors",
                        isActive ? "text-muted-gold" : "text-ivory/70 hover:text-muted-gold"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div variants={staggerItem} className="mt-10">
                <button
                  type="button"
                  className="cta-book-now eyebrow border border-muted-gold/50 px-8 py-3.5 text-[9px] text-muted-gold hover:bg-muted-gold hover:text-near-black transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Book Appointment
                </button>
              </motion.div>

              {/* Bottom address */}
              <motion.p
                variants={staggerItem}
                className="mt-12 font-sans text-xs text-ivory/20"
              >
                26 Antinoros St · Pangrati, Athens
              </motion.p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
