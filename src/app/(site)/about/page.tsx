import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "品牌介紹",
  description:
    "寵物呼吸由獸醫護理團隊與工程師共同創立，致力於打造安全、穩定、好操作的寵物居家氧氣照護系統。",
  path: "/about",
});

const VALUES = [
  {
    title: "專業為本",
    description: "所有設備規格皆諮詢執業獸醫師與呼吸治療專業意見後設計調整。",
  },
  {
    title: "以毛孩為中心",
    description: "從噪音、艙體空間到操作介面，每個細節都以毛孩的舒適與安全優先考量。",
  },
  {
    title: "陪伴不缺席",
    description: "提供 24 小時緊急諮詢與定期保養，讓照護過程中不再孤單無助。",
  },
];

const MILESTONES = [
  { year: "2021", event: "品牌成立，推出第一代居家製氧機租借服務" },
  { year: "2022", event: "與全台超過 60 家動物醫院建立合作轉介網絡" },
  { year: "2023", event: "推出恆溫恆濕氧氣艙系列，服務家庭突破 500 戶" },
  { year: "2025", event: "累積服務家庭突破 1,200 戶，建立 24 小時客服支援團隊" },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-bg-soft py-16 sm:py-24">
        <Container className="text-center">
          <Badge>關於寵物呼吸</Badge>
          <h1 className="mt-5 text-3xl sm:text-5xl font-bold text-text tracking-tight text-balance">
            用專業與溫度，陪伴每一次呼吸
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-text-muted text-balance">
            寵物呼吸由獸醫護理團隊與設備工程師共同創立，我們相信每一隻毛孩都值得在熟悉的家中，獲得專業且安心的呼吸照護。
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          <div>
            <SectionHeading align="left" eyebrow="我們的初衷" title="從一次陪伴開始的品牌故事" />
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-text-muted">
              創辦團隊成員曾陪伴家中老犬走過心臟病末期的居家照護歷程，深刻感受到氧氣設備取得不易、操作資訊不足的困境。於是我們集結獸醫護理背景與精密設備工程經驗，打造一套真正為犬貓設計、簡單好上手的居家氧氣照護系統。
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-text-muted">
              我們深知每一次呼吸急促背後，都是家人的擔憂與不捨。因此除了提供設備，我們也持續累積衛教內容，希望讓更多飼主能及早辨識徵兆，並在需要時獲得即時、專業的支援。
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {VALUES.map((value) => (
              <Card key={value.title} soft>
                <h3 className="text-lg font-bold text-text">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28 bg-bg-soft">
        <Container>
          <SectionHeading eyebrow="品牌里程碑" title="持續累積的照護能量" />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <Card key={m.year}>
                <p className="text-2xl font-bold text-primary-600 font-[family-name:var(--font-accent)]">
                  {m.year}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{m.event}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28 text-center">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-bold text-text text-balance">
            想了解更多關於我們的服務嗎？
          </h2>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              與我們聊聊
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
