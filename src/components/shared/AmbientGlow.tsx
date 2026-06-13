import { cn } from "@/lib/utils";

interface AmbientGlowProps {
  className?: string;
  variant?: "hero" | "section" | "warm";
}

export function AmbientGlow({ className, variant = "section" }: AmbientGlowProps) {
  const sizes = {
    hero: "h-[70vh] w-[70vw] -top-20 -right-20",
    section: "h-[50vh] w-[50vw] top-1/4 -left-32",
    warm: "h-[40vh] w-[40vw] bottom-0 right-0",
  };

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-[120px] opacity-60",
        variant === "hero" && "bg-gradient-to-br from-glow/50 via-camel/20 to-transparent",
        variant === "section" && "bg-gradient-to-tr from-glow/30 via-greige/40 to-transparent",
        variant === "warm" && "bg-gradient-to-tl from-camel/25 via-glow/35 to-transparent",
        sizes[variant],
        className
      )}
    />
  );
}
