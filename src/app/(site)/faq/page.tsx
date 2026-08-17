import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/sections/shared/FaqAccordion";
import { getFaqItems } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "常見問題",
  description:
    "關於寵物氧氣機使用時機、租借費用、操作安全與保養方式，這裡整理飼主最常詢問的問題與解答。",
  path: "/faq",
});

export default async function FaqPage() {
  const faqItems = await getFaqItems();
  const schema = faqSchema(faqItems);
  const categories = Array.from(new Set(faqItems.map((item) => item.category)));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="bg-bg-soft py-16 sm:py-24">
        <Container className="text-center">
          <Badge>常見問題</Badge>
          <h1 className="mt-5 text-[calc(1.875rem*var(--site-heading-scale))] sm:text-[calc(3rem*var(--site-heading-scale))] font-bold text-text tracking-tight text-balance">
            關於居家氧氣照護，您可能想知道的事
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-text-muted text-balance">
            整理了飼主們最常詢問的使用需求、租借流程與安全注意事項，若沒有找到答案，歡迎直接與我們聯繫。
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="max-w-3xl">
          {categories.map((category) => {
            const items = faqItems.filter((item) => item.category === category);
            return (
              <div key={category} className="mb-14 last:mb-0">
                <h2 className="mb-6 text-xl font-bold text-primary-700">{category}</h2>
                <FaqAccordion items={items} />
              </div>
            );
          })}

          <div className="mt-16 rounded-3xl border border-border bg-bg-soft p-8 text-center">
            <h2 className="text-xl font-bold text-text">還有其他問題嗎？</h2>
            <p className="mt-2 text-sm text-text-muted">
              我們的專業客服團隊很樂意為您解答，歡迎直接聯繫諮詢。
            </p>
            <div className="mt-6">
              <Button href="/contact" size="lg">
                聯絡我們
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
