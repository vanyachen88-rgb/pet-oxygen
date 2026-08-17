import { defineField, defineType } from "sanity";

export const blogPost = defineType({
  name: "blogPost",
  title: "部落格文章",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "標題",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "網址代稱（slug）",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "excerpt", title: "文章摘要", type: "text", rows: 3 }),
    defineField({
      name: "content",
      title: "文章內容",
      type: "array",
      of: [{ type: "block" }, { type: "image" }],
    }),
    defineField({ name: "coverImage", title: "封面圖", type: "image", options: { hotspot: true } }),
    defineField({ name: "category", title: "分類", type: "string" }),
    defineField({ name: "author", title: "作者", type: "string", initialValue: "編輯團隊" }),
    defineField({ name: "publishedAt", title: "發布日期", type: "date" }),
    defineField({ name: "readingTime", title: "閱讀時間（例如：4 分鐘）", type: "string" }),
    defineField({
      name: "tags",
      title: "標籤",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  orderings: [
    { title: "發布日期（新到舊）", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "coverImage" },
  },
});
