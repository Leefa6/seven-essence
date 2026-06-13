import { cn } from "@/lib/utils";
import { typography } from "@/lib/design-tokens";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-camel/20 bg-camel/5 px-3 py-1",
        typography.eyebrow,
        className
      )}
    >
      {children}
    </span>
  );
}

export function Display({
  children,
  className,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={cn(typography.display, "text-balance text-matte-black", className)}>
      {children}
    </Tag>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={cn(typography.h2, "text-balance text-matte-black", className)}>
      {children}
    </h2>
  );
}

export function Lead({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn(typography.body, "max-w-[65ch]", className)}>{children}</p>
  );
}
