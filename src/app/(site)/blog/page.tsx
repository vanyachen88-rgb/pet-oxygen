import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { getBlogPosts } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "衛教部落格",
  description:
    "寵物呼吸衛教部落格，分享寵物心肺疾病照護、術後恢復與高齡犬貓呼吸觀察等專業知識文章。",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <section className="bg-bg-soft py-16 sm:py-24">
        <Container className="text-center">
          <Badge>衛教部落格</Badge>
          <h1 className="mt-5 text-[calc(1.875rem*var(--site-heading-scale))] sm:text-[calc(3rem*var(--site-heading-scale))] font-bold text-text tracking-tight text-balance">
            專業衛教知識，陪您一起照顧毛孩
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-text-muted text-balance">
            從疾病照護、術後恢復到高齡照護，我們整理專業衛教文章，協助飼主更了解居家氧氣照護的每一個環節。
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-3xl border border-border overflow-hidden bg-white hover:shadow-lg hover:shadow-primary-900/5 transition-shadow"
              >
                <div className="relative aspect-[16/10] w-full bg-primary-50">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-text-soft">
                    <Badge tone="primary">{post.category}</Badge>
                    <span>{post.readingTime}閱讀</span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-text leading-snug group-hover:text-primary-700">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted line-clamp-3">
                    {post.excerpt}
                  </p>
                  <p className="mt-4 text-xs text-text-soft">{post.publishedAt}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
