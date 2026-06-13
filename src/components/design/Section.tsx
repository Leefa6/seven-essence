import { cn } from "@/lib/utils";
import { spacing } from "@/lib/design-tokens";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  ambient?: boolean;
  dark?: boolean;
}

export function Section({
  id,
  children,
  className,
  containerClassName,
  ambient = false,
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-28",
        spacing.sectionY,
        dark && "bg-matte-black text-ivory",
        ambient && "overflow-hidden",
        className
      )}
    >
      {ambient && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mesh-ambient opacity-80"
        />
      )}
      <div className={cn(spacing.container, "relative", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
