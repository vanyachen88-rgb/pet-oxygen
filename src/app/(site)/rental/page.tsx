import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getRentalPlans } from "@/lib/content";
import { RENTAL_PROCESS } from "@/constants/rental";
import { cn } from "@/utils/cn";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "租借方案",
  description:
    "寵物呼吸提供短期、月租與季租三種氧氣機租借方案，彈性選擇租期，含到府安裝教學與 24 小時緊急諮詢支援。",
  path: "/rental",
});

export default async function RentalPage() {
  const rentalPlans = await getRentalPlans();

  return (
    <>
      <section className="bg-bg-soft py-16 sm:py-24">
        <Container className="text-center">
          <Badge>租借方案</Badge>
          <h1 className="mt-5 text-[calc(1.875rem*var(--site-heading-scale))] sm:text-[calc(3rem*var(--site-heading-scale))] font-bold text-text tracking-tight text-balance">
            依照護需求，彈性選擇租期
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-text-muted text-balance">
            無論是短期術後恢復，或是長期慢性病照護，都能找到適合的租借方案，費用透明、無隱藏收費。
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {rentalPlans.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "flex flex-col",
                  plan.highlight && "border-primary-400 shadow-lg shadow-primary-900/10 lg:-translate-y-3"
                )}
              >
                {plan.highlight && (
                  <Badge tone="accent" className="mb-4 self-start">
                    最多人選擇
                  </Badge>
                )}
                <h2 className="text-xl font-bold text-text">{plan.name}</h2>
                <p className="mt-1 text-sm text-text-soft">租期 {plan.duration}</p>
                <p className="mt-6 text-3xl font-bold text-primary-700 font-[family-name:var(--font-accent)]">
                  NT$ {plan.price.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-text-soft">
                  另需可退還押金 NT$ {plan.deposit.toLocaleString()}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-text-muted">
                      <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path
                            d="M5 12l4 4 10-10"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  href="/contact"
                  size="lg"
                  variant={plan.highlight ? "primary" : "outline"}
                  className="mt-8 w-full"
                >
                  選擇此方案
                </Button>
              </Card>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-text-soft">
            以上方案皆需視設備狀況與地區服務範圍確認，實際費用請以專人報價為準。
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28 bg-bg-soft">
        <Container>
          <SectionHeading eyebrow="租借流程" title="從諮詢到到府安裝，五步驟完成" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {RENTAL_PROCESS.map((step, index) => (
              <div key={step.title} className="flex flex-col items-start">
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

      <section className="py-20 text-center">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-bold text-text text-balance">
            不確定該選哪個方案？讓專人協助您評估
          </h2>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              免費諮詢
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
