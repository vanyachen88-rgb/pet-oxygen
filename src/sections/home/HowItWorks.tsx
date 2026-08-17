import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RENTAL_PROCESS } from "@/constants/rental";

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 bg-bg-soft">
      <Container>
        <SectionHeading
          eyebrow="使用流程"
          title="五個步驟，開始居家氧氣照護"
          description="從諮詢到到府安裝，我們陪伴您完成每一個環節。"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {RENTAL_PROCESS.map((step, index) => (
            <div key={step.title} className="relative flex flex-col items-start">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-500 text-white text-sm font-bold font-[family-name:var(--font-accent)]">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-bold text-text">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
