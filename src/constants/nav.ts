import type { NavItem } from "@/types";

export const MAIN_NAV: NavItem[] = [
  { label: "首頁", href: "/" },
  { label: "品牌介紹", href: "/about" },
  { label: "產品介紹", href: "/products" },
  { label: "租借方案", href: "/rental" },
  { label: "常見問題", href: "/faq" },
  { label: "衛教部落格", href: "/blog" },
  { label: "聯絡我們", href: "/contact" },
];

export const FOOTER_LINKS: { title: string; links: NavItem[] }[] = [
  {
    title: "關於我們",
    links: [
      { label: "品牌介紹", href: "/about" },
      { label: "常見問題", href: "/faq" },
      { label: "衛教部落格", href: "/blog" },
    ],
  },
  {
    title: "服務項目",
    links: [
      { label: "產品介紹", href: "/products" },
      { label: "租借方案", href: "/rental" },
      { label: "聯絡我們", href: "/contact" },
    ],
  },
];
