import { SITE_CONFIG, CONTACT_INFO } from "@/constants/site";
import type { Product, BlogPost, FaqItem } from "@/types";
import type { ResolvedSiteSettings } from "@/lib/content";

/** 品牌 / 組織結構化資料，放置於全站 layout */
export function organizationSchema(settings?: ResolvedSiteSettings) {
  const name = settings?.name ?? SITE_CONFIG.name;
  const description = settings?.description ?? SITE_CONFIG.description;
  const phone = settings?.contact.phone ?? CONTACT_INFO.phone;
  const email = settings?.contact.email ?? CONTACT_INFO.email;
  const address = settings?.contact.address ?? CONTACT_INFO.address;

  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name,
    alternateName: SITE_CONFIG.nameEn,
    description,
    url: SITE_CONFIG.url,
    logo: settings?.logoUrl ?? `${SITE_CONFIG.url}/images/logo.png`,
    image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
    telephone: phone,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressCountry: "TW",
    },
  };
}

export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${SITE_CONFIG.url}${product.image}`,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.name,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "TWD",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${SITE_CONFIG.url}/products/${product.slug}`,
    },
  };
}

export function articleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_CONFIG.url}${post.coverImage}`,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/images/logo.png`,
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: `${SITE_CONFIG.url}/blog/${post.slug}`,
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}
