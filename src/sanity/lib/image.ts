import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";

interface SanityImageLike {
  asset?: { _ref?: string } | null;
  [key: string]: unknown;
}

const builder = createImageUrlBuilder(client);

/** 將 Sanity 圖片欄位轉換為可用的圖片網址（自動走 CDN + 壓縮） */
export function urlForImage(source: SanityImageLike | undefined | null) {
  if (!source?.asset?._ref) return null;
  return builder.image(source as never).auto("format").fit("max");
}
