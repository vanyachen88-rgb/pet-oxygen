import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({
  children,
  className,
  soft = false,
}: {
  children: ReactNode;
  className?: string;
  soft?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-white p-6 sm:p-8 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary-900/5",
        soft && "bg-bg-soft border-transparent",
        className
      )}
    >
      {children}
    </div>
  );
}
