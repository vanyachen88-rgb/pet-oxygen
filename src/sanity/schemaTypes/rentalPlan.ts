import { defineField, defineType } from "sanity";

export const rentalPlan = defineType({
  name: "rentalPlan",
  title: "租借方案",
  type: "document",
  fields: [
    defineField({ name: "name", title: "方案名稱", type: "string" }),
    defineField({ name: "duration", title: "租期", type: "string" }),
    defineField({ name: "price", title: "租金（NT$）", type: "number" }),
    defineField({ name: "deposit", title: "可退還押金（NT$）", type: "number" }),
    defineField({
      name: "highlight",
      title: "標示為「最多人選擇」",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "features",
      title: "方案內容（條列）",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "order", title: "排序（數字越小越前面）", type: "number", initialValue: 0 }),
  ],
  orderings: [
    { title: "自訂排序", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", subtitle: "duration" },
  },
});
