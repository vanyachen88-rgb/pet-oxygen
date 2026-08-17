import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { productSchema, breadcrumbSchema } from "@/lib/schema";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getProductBySlug } from "@/lib/content";

// 產品資料可能來自 CMS 且會隨時更新，改用動態渲染 + 60 秒重新驗證
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return buildMetadata({ title: "找不到頁面", description: "找不到頁面" });

  return buildMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${product.slug}`,
    image: product.image,
    type: "website",
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const schema = productSchema(product);
  const breadcrumb = breadcrumbSchema([
    { name: "首頁", path: "/" },
    { name: "產品介紹", path: "/products" },
    { name: product.name, path: `/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="bg-bg-soft py-14 sm:py-20">
        <Container>
          <nav className="text-xs text-text-soft mb-6" aria-label="breadcrumb">
            <Link href="/" className="hover:text-primary-700">
              首頁
            </Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:text-primary-700">
              產品介紹
            </Link>
            <span className="mx-2">/</span>
            <span className="text-text-muted">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-primary-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <Badge>{product.rentalPrice ? "可購買 / 可租借" : "販售商品"}</Badge>
              <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-text tracking-tight text-balance">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-text-muted text-balance">{product.tagline}</p>
              <p className="mt-5 text-sm leading-relaxed text-text-muted">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-end gap-6">
                <div>
                  <p className="text-xs text-text-soft">建議售價</p>
                  <p className="text-2xl font-bold text-primary-700 font-[family-name:var(--font-accent)]">
                    NT$ {product.price.toLocaleString()}
                  </p>
                </div>
                {product.rentalPrice && (
                  <div>
                    <p className="text-xs text-text-soft">租借最低起</p>
                    <p className="text-2xl font-bold text-accent-600 font-[family-name:var(--font-accent)]">
                      NT$ {product.rentalPrice.toLocaleString()}
                      <span className="text-sm text-text-soft"> / 週</span>
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact" size="lg">
                  立即諮詢購買
                </Button>
                <Button href="/rental" size="lg" variant="outline">
                  查看租借方案
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-text">產品特色</h2>
            <ul className="mt-6 space-y-4">
              {product.features.map((feature) => (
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
          </div>

          <Card soft>
            <h2 className="text-2xl font-bold text-text">規格說明</h2>
            <dl className="mt-6 divide-y divide-border">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-text-soft">{spec.label}</dt>
                  <dd className="font-medium text-text text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Container>
      </section>

      <section className="py-20 sm:py-28 bg-bg-soft">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-text">操作方式</h2>
            <ol className="mt-6 space-y-5">
              {product.usageSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-500 text-white text-xs font-bold font-[family-name:var(--font-accent)]">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-text-muted pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-text">使用注意事項</h2>
            <div className="mt-6 rounded-3xl border border-accent-300 bg-accent-300/10 p-6">
              <ul className="space-y-3">
                {product.cautions.map((caution) => (
                  <li key={caution} className="flex items-start gap-3 text-sm text-text-muted">
                    <span className="mt-1 text-accent-600">⚠</span>
                    {caution}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 text-center">
        <Container>
          <h2 className="text-2xl sm:text-3xl font-bold text-text text-balance">
            對這項產品有疑問嗎？歡迎與我們聯繫
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" size="lg">
              立即諮詢
            </Button>
            <Button href="/products" size="lg" variant="outline">
              返回產品列表
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
