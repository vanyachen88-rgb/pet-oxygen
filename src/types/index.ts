// ============================================================
// 全站共用型別定義 (Global Type Definitions)
// ============================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  price: number;
  rentalPrice?: number;
  specs: ProductSpec[];
  features: string[];
  usageSteps: string[];
  cautions: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface RentalPlan {
  id: string;
  name: string;
  duration: string;
  price: number;
  deposit: number;
  highlight?: boolean;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface Testimonial {
  id: string;
  petName: string;
  petType: string;
  ownerName: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  /** 純文字段落內容（來自預設資料，以 \n\n 分段） */
  content: string;
  /** 來自 Sanity 的富文字內容（Portable Text），若存在則優先使用 */
  portableTextContent?: unknown;
  coverImage: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  tags: string[];
}

export interface SuitableCondition {
  title: string;
  description: string;
  icon: string;
}
