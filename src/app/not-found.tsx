import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center">
      <p className="eyebrow text-[9px] text-burnt-copper/60">404</p>
      <h1 className="mt-6 font-serif text-[clamp(3rem,8vw,6rem)] font-light leading-[0.95] tracking-[-0.02em] text-near-black">
        Page not<br />found.
      </h1>
      <p className="mt-8 max-w-sm font-sans text-sm font-light leading-relaxed text-near-black/45">
        The page you&apos;re looking for doesn&apos;t exist. Head back to Seven Essence and find your ritual.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 bg-near-black px-7 py-3.5 font-sans text-[10px] uppercase tracking-[0.25em] text-ivory transition-colors hover:bg-burnt-copper"
        >
          Back to home
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
        </Link>
        <Link
          href="/#services"
          className="inline-flex items-center border border-near-black/15 px-7 py-3.5 font-sans text-[10px] uppercase tracking-[0.25em] text-near-black/50 transition-colors hover:border-near-black/30 hover:text-near-black/80"
        >
          View Services
        </Link>
      </div>
      <Link
        href="/"
        className="mt-16 font-sans text-[9px] uppercase tracking-[0.32em] text-near-black/20 transition-colors hover:text-burnt-copper"
      >
        Seven Essence
      </Link>
    </main>
  );
}
