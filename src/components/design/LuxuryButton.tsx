"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type LuxuryButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

/**
 * Button-in-button trailing icon — Taste Skill nested CTA pattern
 */
export function LuxuryButton({
  children,
  href,
  variant = "primary",
  className,
  onClick,
  type = "button",
  disabled,
}: LuxuryButtonProps) {
  const base = cn(
    "group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-luxury",
    "active:scale-[0.98]",
    variant === "primary" &&
      "bg-matte-black text-ivory hover:bg-camel",
    variant === "secondary" &&
      "border border-matte-black/15 bg-transparent text-matte-black hover:border-camel hover:text-camel",
    variant === "ghost" && "text-matte-black hover:bg-greige/60",
    disabled && "pointer-events-none opacity-50",
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {variant === "primary" && (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory/10 transition-luxury group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={base}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base}>
      {inner}
    </button>
  );
}
