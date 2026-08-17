import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SuitableCondition } from "@/types";

const ICONS: Record<string, ReactNode> = {
  "heart-pulse": (
    <path
      d="M3 12h4l2-5 4 10 2-5h6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  ),
  lungs: (
    <path
      d="M12 3v7m0 0c-1.5-2-4-1.5-5 0-1.2 1.8-1 6 .5 9 1 1.8 3 1.5 3.5-.3.5-1.8.5-6 1-8.7Zm0 0c1.5-2 4-1.5 5 0 1.2 1.8 1 6-.5 9-1 1.8-3 1.5-3.5-.3-.5-1.8-.5-6-1-8.7Z"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  bandage: (
    <path
      d="M4 15 15 4a3 3 0 0 1 4 4L8 19a3 3 0 0 1-4-4Zm5 2 6-6"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  "paw-print": (
    <g fill="currentColor" stroke="none">
      <circle cx="8" cy="8" r="1.6" />
      <circle cx="12.5" cy="6.5" r="1.6" />
      <circle cx="17" cy="8" r="1.6" />
      <path d="M12.5 10.5c-3 0-5.2 2.3-5.2 4.6 0 1.8 1.5 3 3.2 2.4.8-.3 1.4-.3 2 0 1.7.6 3.2-.6 3.2-2.4 0-2.3-2.2-4.6-5.2-4.6Z" />
    </g>
  ),
};

export function SuitableFor({ conditions }: { conditions: SuitableCondition[] }) {
  return (
    <section className="py-20 sm:py-28 bg-bg-soft">
      <Container>
        <SectionHeading
          eyebrow="適用對象"
          title="這些狀況，都適合居家氧氣照護"
          description="無論是慢性疾病管理，或是短期術後恢復，我們協助您找到合適的照護方式。"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {conditions.map((condition) => (
            <Card key={condition.title} className="flex flex-col gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                  {ICONS[condition.icon]}
                </svg>
              </span>
              <h3 className="text-lg font-bold text-text">{condition.title}</h3>
              <p className="text-sm leading-relaxed text-text-muted">
                {condition.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
