import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FEATURES = [
  {
    title: "醫療級製氧技術",
    description: "分子篩製氧系統，氧氣濃度最高可達 93%，輸出穩定不波動。",
  },
  {
    title: "低噪音靜音設計",
    description: "運轉音量約 38 分貝，不打擾毛孩休息，也降低照護環境壓力。",
  },
  {
    title: "恆溫恆濕氧氣艙",
    description: "透明艙體搭配溫濕度控制，提供舒適穩定的休養空間。",
  },
  {
    title: "到府安裝與教學",
    description: "專人到府完成安裝與操作教學，第一次使用也能快速上手。",
  },
  {
    title: "24 小時緊急支援",
    description: "租借期間提供全天候諮詢專線，隨時協助排除突發狀況。",
  },
  {
    title: "彈性租借方案",
    description: "依照護時程選擇短期、月租或季租，費用透明無隱藏收費。",
  },
];

export function Features() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="產品特色"
          title="專為犬貓打造的氧氣照護系統"
          description="從製氧設備到氧氣艙，每個細節都以毛孩的安全與舒適為出發點設計。"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-border p-6 hover:border-primary-200 hover:bg-primary-50/40 transition-colors"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-300/40 text-accent-600">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 4v16m8-8H4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-text">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            查看完整產品規格 →
          </Link>
        </div>
      </Container>
    </section>
  );
}
