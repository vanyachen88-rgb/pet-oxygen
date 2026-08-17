import { cn } from "@/utils/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-block rounded-full bg-primary-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-600 font-[family-name:var(--font-accent)]">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-[calc(1.875rem*var(--site-heading-scale))] sm:text-[calc(2.25rem*var(--site-heading-scale))] font-bold text-text tracking-tight text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
