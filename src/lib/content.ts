import { client } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import { urlForImage } from "@/sanity/lib/image";
import { SITE_CONFIG, CONTACT_INFO, SOCIAL_LINKS } from "@/constants/site";
import { PRODUCTS } from "@/constants/products";
import { RENTAL_PLANS } from "@/constants/rental";
import { FAQ_ITEMS } from "@/constants/faq";
import { TESTIMONIALS, SUITABLE_CONDITIONS } from "@/constants/testimonials";
import { BLOG_POSTS } from "@/constants/blog";
import { getThemeTokens, type ThemeTokens } from "@/lib/theme";
import type {
  Product,
  RentalPlan,
  FaqItem,
  Testimonial,
  SuitableCondition,
  BlogPost,
} from "@/types";

/**
 * 安全查詢包裝：
 * - 尚未設定 Sanity 專案 → 直接回傳 null，不發出網路請求
 * - 查詢過程發生任何錯誤（額度、網路、權限等）→ 回傳 null 並印出警告
 * 任何情況下都不會讓頁面因為 CMS 問題而builds失敗或整頁掛掉，
 * 而是自動改用 src/constants/ 內的預設內容。
 */
async function safeFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 60 } });
  } catch (error) {
    console.warn("[Sanity] 查詢失敗，改用預設內容：", error);
    return null;
  }
}

// ============================================================
// 網站設定（Logo、配色、文字大小、聯絡資訊）
// ============================================================

export interface ResolvedSiteSettings {
  name: string;
  brandSlogan: string;
  description: string;
  logoUrl: string | null;
  ogImageUrl: string | null;
  keywords: string[];
  theme: ThemeTokens;
  fontScale: number;
  headingScale: number;
  contact: {
    phone: string;
    lineId: string;
    lineUrl: string;
    email: string;
    address: string;
    businessHours: string;
  };
  social: {
    facebook: string;
    instagram: string;
  };
}

interface SanitySiteSettings {
  brandName?: string;
  brandSlogan?: string;
  description?: string;
  logo?: { asset?: { _ref: string } };
  ogImage?: { asset?: { _ref: string } };
  keywords?: string[];
  themePreset?: string;
  fontScale?: number;
  headingScale?: number;
  phone?: string;
  lineId?: string;
  lineUrl?: string;
  email?: string;
  address?: string;
  businessHours?: string;
  facebookUrl?: string;
  instagramUrl?: string;
}

export async function getSiteSettings(): Promise<ResolvedSiteSettings> {
  const data = await safeFetch<SanitySiteSettings>(
    `*[_type == "siteSettings"][0]`
  );

  const logoUrl = data?.logo ? urlForImage(data.logo)?.width(160).height(160).url() ?? null : null;
  const ogImageUrl = data?.ogImage ? urlForImage(data.ogImage)?.width(1200).height(630).url() ?? null : null;

  return {
    name: data?.brandName || SITE_CONFIG.name,
    brandSlogan: data?.brandSlogan || SITE_CONFIG.brandSlogan,
    description: data?.description || SITE_CONFIG.description,
    logoUrl,
    ogImageUrl,
    keywords: data?.keywords?.length ? data.keywords : Array.from(SITE_CONFIG.keywords),
    theme: getThemeTokens(data?.themePreset),
    fontScale: data?.fontScale ?? 1,
    headingScale: data?.headingScale ?? 1,
    contact: {
      phone: data?.phone || CONTACT_INFO.phone,
      lineId: data?.lineId || CONTACT_INFO.lineId,
      lineUrl: data?.lineUrl || CONTACT_INFO.lineUrl,
      email: data?.email || CONTACT_INFO.email,
      address: data?.address || CONTACT_INFO.address,
      businessHours: data?.businessHours || CONTACT_INFO.businessHours,
    },
    social: {
      facebook: data?.facebookUrl || SOCIAL_LINKS.facebook,
      instagram: data?.instagramUrl || SOCIAL_LINKS.instagram,
    },
  };
}

// ============================================================
// 產品
// ============================================================

interface SanityProduct {
  name: string;
  slug: { current: string };
  tagline?: string;
  description?: string;
  image?: { asset?: { _ref: string } };
  price?: number;
  rentalPrice?: number;
  specs?: { label: string; value: string }[];
  features?: string[];
  usageSteps?: string[];
  cautions?: string[];
}

function mapSanityProduct(p: SanityProduct): Product {
  return {
    slug: p.slug.current,
    name: p.name,
    tagline: p.tagline ?? "",
    description: p.description ?? "",
    image: (p.image && urlForImage(p.image)?.width(900).height(675).url()) || "/images/product-placeholder.jpg",
    price: p.price ?? 0,
    rentalPrice: p.rentalPrice,
    specs: p.specs ?? [],
    features: p.features ?? [],
    usageSteps: p.usageSteps ?? [],
    cautions: p.cautions ?? [],
  };
}

export async function getProducts(): Promise<Product[]> {
  const data = await safeFetch<SanityProduct[]>(
    `*[_type == "product"] | order(order asc)`
  );
  if (data && data.length > 0) return data.map(mapSanityProduct);
  return PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const data = await safeFetch<SanityProduct>(
    `*[_type == "product" && slug.current == $slug][0]`,
    { slug }
  );
  if (data) return mapSanityProduct(data);
  return PRODUCTS.find((p) => p.slug === slug);
}

// ============================================================
// 租借方案
// ============================================================

interface SanityRentalPlan {
  _id: string;
  name: string;
  duration: string;
  price: number;
  deposit: number;
  highlight?: boolean;
  features?: string[];
}

export async function getRentalPlans(): Promise<RentalPlan[]> {
  const data = await safeFetch<SanityRentalPlan[]>(
    `*[_type == "rentalPlan"] | order(order asc)`
  );
  if (data && data.length > 0) {
    return data.map((p) => ({
      id: p._id,
      name: p.name,
      duration: p.duration,
      price: p.price,
      deposit: p.deposit,
      highlight: p.highlight,
      features: p.features ?? [],
    }));
  }
  return RENTAL_PLANS;
}

// ============================================================
// 常見問題
// ============================================================

export async function getFaqItems(): Promise<FaqItem[]> {
  const data = await safeFetch<FaqItem[]>(`*[_type == "faqItem"] | order(order asc)`);
  if (data && data.length > 0) return data;
  return FAQ_ITEMS;
}

// ============================================================
// 客戶見證 / 適用對象
// ============================================================

interface SanityTestimonial {
  _id: string;
  petName: string;
  petType: string;
  ownerName: string;
  content: string;
  rating?: number;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const data = await safeFetch<SanityTestimonial[]>(
    `*[_type == "testimonial"] | order(order asc)`
  );
  if (data && data.length > 0) {
    return data.map((t) => ({
      id: t._id,
      petName: t.petName,
      petType: t.petType,
      ownerName: t.ownerName,
      content: t.content,
      rating: t.rating ?? 5,
    }));
  }
  return TESTIMONIALS;
}

export async function getSuitableConditions(): Promise<SuitableCondition[]> {
  const data = await safeFetch<SuitableCondition[]>(
    `*[_type == "suitableCondition"] | order(order asc)`
  );
  if (data && data.length > 0) return data;
  return SUITABLE_CONDITIONS;
}

// ============================================================
// 部落格文章
// ============================================================

interface SanityBlogPost {
  title: string;
  slug: { current: string };
  excerpt?: string;
  content?: unknown;
  coverImage?: { asset?: { _ref: string } };
  category?: string;
  author?: string;
  publishedAt?: string;
  readingTime?: string;
  tags?: string[];
}

function mapSanityBlogPost(p: SanityBlogPost): BlogPost {
  return {
    slug: p.slug.current,
    title: p.title,
    excerpt: p.excerpt ?? "",
    content: "",
    portableTextContent: (p.content as never) ?? null,
    coverImage:
      (p.coverImage && urlForImage(p.coverImage)?.width(1200).height(675).url()) ||
      "/images/blog-placeholder.jpg",
    category: p.category ?? "",
    author: p.author ?? "編輯團隊",
    publishedAt: p.publishedAt ?? "",
    readingTime: p.readingTime ?? "3 分鐘",
    tags: p.tags ?? [],
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const data = await safeFetch<SanityBlogPost[]>(
    `*[_type == "blogPost"] | order(publishedAt desc)`
  );
  if (data && data.length > 0) return data.map(mapSanityBlogPost);
  return BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const data = await safeFetch<SanityBlogPost>(
    `*[_type == "blogPost" && slug.current == $slug][0]`,
    { slug }
  );
  if (data) return mapSanityBlogPost(data);
  return BLOG_POSTS.find((p) => p.slug === slug);
}
