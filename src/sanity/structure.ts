import type { StructureResolver } from "sanity/structure";

/**
 * 自訂 Studio 側邊選單：
 * 「網站設定」為單例文件（整站只有一份），其餘為一般清單。
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("內容管理")
    .items([
      S.listItem()
        .title("網站設定")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("product").title("產品"),
      S.documentTypeListItem("rentalPlan").title("租借方案"),
      S.documentTypeListItem("blogPost").title("部落格文章"),
      S.documentTypeListItem("faqItem").title("常見問題"),
      S.documentTypeListItem("testimonial").title("客戶見證"),
      S.documentTypeListItem("suitableCondition").title("適用對象"),
    ]);
