import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Badge({
  children,
  className,
  tone = "primary",
}: {
  children: ReactNode;
  className?: string;
  tone?: "primary" | "accent" | "neutral";
}) {
  const tones = {
    primary: "bg-primary-50 text-primary-700",
    accent: "bg-accent-300/40 text-accent-600",
    neutral: "bg-bg-soft text-text-muted",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
