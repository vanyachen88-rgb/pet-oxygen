import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const REASONS = [
  {
    title: "減輕心肺負擔",
    description:
      "穩定的氧氣供應能降低心臟與肺部的運作壓力，讓身體有更多餘裕進行修復與代謝。",
  },
  {
    title: "改善呼吸品質",
    description:
      "提升血氧濃度，緩解呼吸急促、張口喘息等不適症狀，讓毛孩呼吸更順暢。",
  },
  {
    title: "居家即可進行",
    description:
      "不需長時間往返醫院，在熟悉、低壓力的家中環境進行照護，減少毛孩的緊張與不安。",
  },
  {
    title: "陪伴照護更安心",
    description:
      "透明艙體與即時濃度顯示，讓照護者隨時掌握毛孩狀況，照護過程更有信心。",
  },
];

export function WhyNeeded() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="為什麼需要"
          title="為什麼毛孩需要居家氧氣照護"
          description="當心肺功能受到疾病、手術或老化影響，穩定的氧氣供應是恢復健康與維持生活品質的重要一環。"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, index) => (
            <Card key={reason.title} soft className="flex flex-col gap-4">
              <span className="text-sm font-semibold text-primary-500 font-[family-name:var(--font-accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-bold text-text">{reason.title}</h3>
              <p className="text-sm leading-relaxed text-text-muted">
                {reason.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
