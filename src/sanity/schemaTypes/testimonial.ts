import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "客戶見證",
  type: "document",
  fields: [
    defineField({ name: "petName", title: "毛孩名字", type: "string" }),
    defineField({ name: "petType", title: "毛孩品種／年齡", type: "string" }),
    defineField({ name: "ownerName", title: "飼主稱呼", type: "string" }),
    defineField({ name: "content", title: "見證內容", type: "text", rows: 4 }),
    defineField({
      name: "rating",
      title: "評分（1-5）",
      type: "number",
      initialValue: 5,
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({ name: "order", title: "排序（數字越小越前面）", type: "number", initialValue: 0 }),
  ],
  orderings: [
    { title: "自訂排序", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "petName", subtitle: "ownerName" },
  },
});

export const suitableCondition = defineType({
  name: "suitableCondition",
  title: "適用對象",
  type: "document",
  fields: [
    defineField({ name: "title", title: "標題", type: "string" }),
    defineField({ name: "description", title: "說明", type: "text", rows: 3 }),
    defineField({
      name: "icon",
      title: "圖示",
      type: "string",
      options: {
        list: [
          { title: "心臟", value: "heart-pulse" },
          { title: "肺部", value: "lungs" },
          { title: "繃帶（術後）", value: "bandage" },
          { title: "爪印（高齡）", value: "paw-print" },
        ],
      },
    }),
    defineField({ name: "order", title: "排序", type: "number", initialValue: 0 }),
  ],
  orderings: [
    { title: "自訂排序", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title" },
  },
});
