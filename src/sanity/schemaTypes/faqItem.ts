import { defineField, defineType } from "sanity";

export const faqItem = defineType({
  name: "faqItem",
  title: "常見問題",
  type: "document",
  fields: [
    defineField({
      name: "category",
      title: "分類",
      type: "string",
      options: {
        list: ["使用需求", "租借相關", "操作使用", "安全注意"],
      },
    }),
    defineField({ name: "question", title: "問題", type: "string" }),
    defineField({ name: "answer", title: "解答", type: "text", rows: 4 }),
    defineField({ name: "order", title: "排序（數字越小越前面）", type: "number", initialValue: 0 }),
  ],
  orderings: [
    { title: "自訂排序", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "question", subtitle: "category" },
  },
});
