import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "網站設定",
  type: "document",
  groups: [
    { name: "brand", title: "品牌 / Logo" },
    { name: "appearance", title: "外觀 / 文字大小" },
    { name: "contact", title: "聯絡資訊" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "logo",
      title: "網站 Logo",
      description: "建議上傳正方形、背景透明的 PNG 或 SVG，尺寸約 200x200 px 以上",
      type: "image",
      group: "brand",
      options: { hotspot: true },
    }),
    defineField({
      name: "brandName",
      title: "品牌名稱",
      description: "顯示於導覽列、頁尾、瀏覽器標籤等處",
      type: "string",
      group: "brand",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "brandSlogan",
      title: "品牌標語",
      description: "顯示於首頁 Hero 大標題",
      type: "string",
      group: "brand",
    }),
    defineField({
      name: "description",
      title: "網站簡介（SEO 用）",
      description: "顯示於搜尋引擎結果與社群分享預覽文字",
      type: "text",
      rows: 3,
      group: "seo",
    }),
    defineField({
      name: "ogImage",
      title: "社群分享預覽圖（Open Graph）",
      description: "當網站被分享到 LINE / Facebook 時顯示的圖片，建議尺寸 1200x630 px",
      type: "image",
      group: "seo",
    }),
    defineField({
      name: "keywords",
      title: "SEO 關鍵字",
      type: "array",
      of: [{ type: "string" }],
      group: "seo",
      options: { layout: "tags" },
    }),

    // ---- 外觀 ----
    defineField({
      name: "themePreset",
      title: "網站配色主題",
      description: "選擇整體網站的配色風格，儲存後全站顏色會立即套用",
      type: "string",
      group: "appearance",
      options: {
        layout: "radio",
        list: [
          { title: "暖綠杏橘（溫暖自然，預設）", value: "warm-green" },
          { title: "淺藍醫療（專業乾淨）", value: "sky-blue" },
          { title: "粉嫩玫瑰（柔和溫馨）", value: "blush-pink" },
          { title: "暖陽杏橘（活潑明亮）", value: "sunset-orange" },
          { title: "薰衣草紫（優雅療癒）", value: "lavender" },
        ],
      },
      initialValue: "warm-green",
    }),
    defineField({
      name: "fontScale",
      title: "全站文字大小",
      description:
        "調整全站文字整體大小比例（含內文、按鈕、間距），1 為預設大小，數值越大字越大。建議範圍 0.9 ~ 1.3",
      type: "number",
      group: "appearance",
      initialValue: 1,
      validation: (Rule) => Rule.min(0.8).max(1.5),
    }),
    defineField({
      name: "headingScale",
      title: "標題加重倍率",
      description:
        "在「全站文字大小」的基礎上，額外只放大各頁面的大標題（Hero 標題、區塊標題），讓標題更醒目。1 為預設，建議範圍 0.9 ~ 1.4",
      type: "number",
      group: "appearance",
      initialValue: 1,
      validation: (Rule) => Rule.min(0.8).max(1.6),
    }),

    // ---- 聯絡資訊 ----
    defineField({
      name: "phone",
      title: "客服電話",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "lineId",
      title: "LINE ID（顯示用）",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "lineUrl",
      title: "LINE 好友連結",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "email",
      title: "客服 Email",
      description: "諮詢表單送出後，也會寄一份通知到這個信箱",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "address",
      title: "服務地址",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "businessHours",
      title: "服務時間",
      type: "string",
      group: "contact",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook 連結",
      type: "url",
      group: "contact",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram 連結",
      type: "url",
      group: "contact",
    }),
  ],
  preview: {
    prepare() {
      return { title: "網站設定（全站共用，只有一份）" };
    },
  },
});
