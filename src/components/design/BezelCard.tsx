"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { radius, shadow } from "@/lib/design-tokens";
import { springLuxury } from "@/lib/motion";

interface BezelCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  hover?: boolean;
}

/**
 * Double-bezel (Doppelrand) — Taste Skill / soft-skill physical card architecture
 */
export function BezelCard({
  children,
  className,
  innerClassName,
  hover = true,
}: BezelCardProps) {
  const Wrapper = hover ? motion.div : "div";
  const wrapperProps = hover
    ? {
        whileHover: { y: -2 },
        transition: springLuxury,
      }
    : {};

  return (
    <Wrapper
      className={cn(
        "p-1.5",
        radius.bezelOuter,
        "bg-matte-black/[0.03] ring-1 ring-matte-black/[0.05]",
        className
      )}
      {...wrapperProps}
    >
      <div
        className={cn(
          radius.bezelInner,
          "bg-surface/90 backdrop-blur-sm",
          shadow.whisperBorder,
          shadow.diffusion,
          shadow.innerHighlight,
          "p-6 md:p-8",
          innerClassName
        )}
      >
        {children}
      </div>
    </Wrapper>
  );
}
