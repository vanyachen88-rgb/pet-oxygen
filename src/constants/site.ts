// ============================================================
// 網站基本設定 — 修改品牌資訊、聯絡方式請直接編輯此檔案
// ============================================================

export const SITE_CONFIG = {
  name: "寵物呼吸",
  nameEn: "Pet Breath",
  brandSlogan: "讓每一次呼吸，都安心在家完成",
  description:
    "寵物呼吸提供專業寵物居家氧氣治療、氧氣機租借與販售，協助心臟病、肺部疾病、術後恢復與高齡犬貓在家獲得穩定、安心的氧氣照護。",
  // 可透過環境變數 NEXT_PUBLIC_SITE_URL 覆寫（建議於 Zeabur 正式環境設定）
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.petoxy-home.com",
  ogImage: "/images/og-cover.jpg",
  locale: "zh_TW",
  keywords: [
    "寵物氧氣機",
    "犬貓氧氣機",
    "寵物氧氣機租借",
    "寵物氧氣艙",
    "貓咪氧氣機",
    "狗狗氧氣機",
    "居家氧氣治療",
    "寵物術後照護",
    "老年犬貓照護",
    "心臟病貓咪氧氣",
  ],
} as const;

export const CONTACT_INFO = {
  phone: "0800-123-456",
  phoneDisplay: "0800-123-456",
  lineId: "@petoxyhome",
  lineUrl: "https://line.me/R/ti/p/@petoxyhome",
  email: "service@petoxy-home.com",
  address: "台中市西屯區寵愛路 88 號",
  businessHours: "週一至週日 09:00 - 21:00（節慶不打烊）",
} as const;

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/petoxyhome",
  instagram: "https://instagram.com/petoxyhome",
  youtube: "https://youtube.com/@petoxyhome",
  line: CONTACT_INFO.lineUrl,
} as const;
