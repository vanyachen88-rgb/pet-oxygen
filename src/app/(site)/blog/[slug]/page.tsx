import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BlogContent } from "@/sections/shared/BlogContent";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/content";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return buildMetadata({ title: "找不到頁面", description: "找不到頁面" });

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    keywords: post.tags,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const allPosts = await getBlogPosts();
  const schema = articleSchema(post);
  const breadcrumb = breadcrumbSchema([
    { name: "首頁", path: "/" },
    { name: "衛教部落格", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const paragraphs = post.content ? post.content.split("\n\n") : [];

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

      <article className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          <nav className="text-xs text-text-soft mb-6" aria-label="breadcrumb">
            <Link href="/" className="hover:text-primary-700">
              首頁
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-primary-700">
              衛教部落格
            </Link>
          </nav>

          <Badge>{post.category}</Badge>
          <h1 className="mt-4 text-[calc(1.875rem*var(--site-heading-scale))] sm:text-[calc(2.25rem*var(--site-heading-scale))] font-bold text-text tracking-tight text-balance">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-text-soft">
            <span>{post.author}</span>
            <span>·</span>
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span>·</span>
            <span>{post.readingTime}閱讀</span>
          </div>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl bg-primary-50">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-10">
            {post.portableTextContent ? (
              <BlogContent value={post.portableTextContent} />
            ) : (
              <div className="space-y-5">
                {paragraphs.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-text-muted">
                    {p}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} tone="neutral">
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-bg-soft p-5 text-xs leading-relaxed text-text-soft">
            本文內容僅供衛教參考，不能取代專業獸醫診斷。若毛孩出現呼吸急促、活動力下降等狀況，請儘速諮詢獸醫師。
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/contact" size="lg">
              諮詢居家氧氣照護
            </Button>
            <Button href="/blog" size="lg" variant="outline">
              返回文章列表
            </Button>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="py-16 sm:py-20 bg-bg-soft">
          <Container className="max-w-3xl">
            <h2 className="text-xl font-bold text-text">你可能也想讀</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="rounded-2xl border border-border bg-white p-5 hover:border-primary-200 transition-colors"
                >
                  <Badge tone="primary">{p.category}</Badge>
                  <h3 className="mt-3 text-sm font-bold text-text leading-snug">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted line-clamp-2">
                    {p.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
