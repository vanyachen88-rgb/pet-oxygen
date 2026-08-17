// ============================================================
// Sanity 專案環境變數
// 這些值需要在 .env.local（本機）或 Zeabur 環境變數（正式站）設定
// 若尚未設定 NEXT_PUBLIC_SANITY_PROJECT_ID，全站會自動使用預設內容
// （src/constants/ 內的資料），不會出錯，方便未串接前先行部署。
// ============================================================

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/** 是否已完成 Sanity 專案串接（有填入 projectId 才視為啟用） */
export const isSanityConfigured = Boolean(projectId);
