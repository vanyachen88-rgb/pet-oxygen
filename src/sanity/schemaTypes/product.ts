import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "產品",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "產品名稱",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "網址代稱（slug）",
      description: "英文/數字/連字號，例如 oxycare-pro-30，決定產品頁網址",
      type: "slug",
      options: { source: "name" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "產品標語",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "產品完整介紹",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "image",
      title: "產品主圖",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "price",
      title: "建議售價（NT$）",
      type: "number",
    }),
    defineField({
      name: "rentalPrice",
      title: "租借最低起（NT$／週，若無租借服務可留空）",
      type: "number",
    }),
    defineField({
      name: "specs",
      title: "規格說明",
      type: "array",
      of: [
        {
          type: "object",
          name: "spec",
          fields: [
            { name: "label", title: "項目", type: "string" },
            { name: "value", title: "內容", type: "string" },
          ],
          preview: {
            select: { title: "label", subtitle: "value" },
          },
        },
      ],
    }),
    defineField({
      name: "features",
      title: "產品特色（條列）",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "usageSteps",
      title: "操作方式（依序條列）",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "cautions",
      title: "使用注意事項（條列）",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "order",
      title: "排序（數字越小越前面）",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "自訂排序",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "tagline", media: "image" },
  },
});
