import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/sections/shared/FaqAccordion";
import type { FaqItem } from "@/types";

export function FaqPreview({ items }: { items: FaqItem[] }) {
  const preview = items.slice(0, 5);
  return (
    <section className="py-20 sm:py-28 bg-bg-soft">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="常見問題" title="飼主們最常詢問的問題" />
        <div className="mt-10">
          <FaqAccordion items={preview} />
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            查看更多常見問題 →
          </Link>
        </div>
      </Container>
    </section>
  );
}
