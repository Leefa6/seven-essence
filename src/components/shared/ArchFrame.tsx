import Image from "next/image";
import { cn } from "@/lib/utils";

interface ArchFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ArchFrame({
  src,
  alt,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ArchFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-t-[12rem] rounded-b-[2rem] border border-matte-black/8 bg-greige/30 shadow-[0_24px_60px_rgba(28,28,28,0.06)]",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={sizes}
        priority={priority}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-matte-black/15 via-transparent to-glow/10" />
    </div>
  );
}
