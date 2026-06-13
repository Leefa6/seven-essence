"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { imageHover } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  arch?: boolean;
  sizes?: string;
}

export function EditorialImage({
  src,
  alt,
  className,
  priority,
  arch = true,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: EditorialImageProps) {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      variants={imageHover}
      className={cn(
        "relative overflow-hidden",
        arch
          ? "rounded-t-[min(12rem,28vw)] rounded-b-[2rem]"
          : "rounded-[2rem]",
        "ring-1 ring-matte-black/[0.06]",
        shadowStyles,
        className
      )}
    >
      <div className="relative aspect-[4/5] w-full md:aspect-[5/6]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes={sizes}
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black/20 via-transparent to-glow/15" />
      </div>
    </motion.div>
  );
}

const shadowStyles =
  "shadow-[0_24px_60px_-20px_rgba(28,28,28,0.12)]";
