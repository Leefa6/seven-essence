import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-2xl border border-matte-black/12 bg-ivory px-4 text-sm text-matte-black transition-colors placeholder:text-matte-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/30",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
