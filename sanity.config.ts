import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  basePath: "/studio",
  name: "pet-breath-studio",
  title: "寵物呼吸 內容管理後台",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    // Vision 是給進階使用者測試查詢語法用的工具，一般編輯內容用不到
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
