import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Badge({
  children,
  className,
  variant = "default",
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs tracking-tight",
        variant === "default"
          ? "border-white/10 bg-white/[0.03] text-muted-foreground"
          : "border-violet-400/25 bg-violet-400/10 text-violet-200",
        className,
      )}
    >
      {children}
    </span>
  );
}
