import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Testimonial } from "@/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="真實回饋"
          title="來自毛孩家庭的照護心得"
          description="每一段陪伴的故事，都是我們持續優化服務的動力。"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.id} className="flex flex-col gap-4">
              <div className="flex gap-1 text-accent-500" aria-label={`評分 ${t.rating} 分`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2l2.9 6.3 6.9.7-5.2 4.7 1.5 6.8L12 17l-6.1 3.5 1.5-6.8L2.2 9l6.9-.7L12 2Z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-text-muted">
                「{t.content}」
              </p>
              <div className="mt-2 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-sm font-bold text-primary-700">
                  {t.petName.slice(0, 1)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-text">
                    {t.petName}・{t.ownerName}
                  </p>
                  <p className="text-xs text-text-soft">{t.petType}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
