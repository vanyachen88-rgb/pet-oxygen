import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { getProducts } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildMetadata({
  title: "產品介紹",
  description:
    "寵物呼吸提供製氧機、攜帶式氧氣機與恆溫恆濕氧氣艙，完整規格、操作方式與注意事項一次了解。",
  path: "/products",
});

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <section className="bg-bg-soft py-16 sm:py-24">
        <Container className="text-center">
          <Badge>產品介紹</Badge>
          <h1 className="mt-5 text-[calc(1.875rem*var(--site-heading-scale))] sm:text-[calc(3rem*var(--site-heading-scale))] font-bold text-text tracking-tight text-balance">
            為犬貓量身打造的氧氣照護設備
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-text-muted text-balance">
            從居家製氧機、攜帶式外出機到恆溫恆濕氧氣艙，每一項設備皆通過穩定性測試，並提供完整規格與操作說明。
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {products.map((product) => (
              <Card key={product.slug} className="flex flex-col overflow-hidden p-0!">
                <div className="relative aspect-[4/3] w-full bg-primary-50">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h2 className="text-lg font-bold text-text">{product.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted flex-1">
                    {product.tagline}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-text-soft">建議售價</p>
                      <p className="text-xl font-bold text-primary-700 font-[family-name:var(--font-accent)]">
                        NT$ {product.price.toLocaleString()}
                      </p>
                    </div>
                    <Button href={`/products/${product.slug}`} size="md" variant="outline">
                      查看詳情
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28 bg-bg-soft">
        <Container>
          <SectionHeading eyebrow="想先租借看看？" title="租借方案更彈性，依需求天數計費" />
          <div className="mt-8 text-center">
            <Link
              href="/rental"
              className="text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              查看租借方案 →
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
