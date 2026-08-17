import type { Metadata } from "next";
import { SITE_CONFIG } from "@/constants/site";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}

/**
 * 統一產生各頁面的 Metadata，包含 title / description / keywords /
 * Open Graph / canonical，避免每個頁面重複撰寫相同邏輯。
 */
export function buildMetadata({
  title,
  description,
  path = "",
  keywords,
  image = SITE_CONFIG.ogImage,
  type = "website",
}: BuildMetadataOptions): Metadata {
  const url = `${SITE_CONFIG.url}${path}`;
  const fullTitle = `${title} | ${SITE_CONFIG.name}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords ?? Array.from(SITE_CONFIG.keywords),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type,
      images: [
        {
          url: `${SITE_CONFIG.url}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_CONFIG.url}${image}`],
    },
  };
}
