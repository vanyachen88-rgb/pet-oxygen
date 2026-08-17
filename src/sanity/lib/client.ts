import { createClient, type SanityClient } from "@sanity/client";
import { apiVersion, dataset, projectId, isSanityConfigured } from "../env";

/**
 * Sanity 讀取用 client。
 * useCdn: true 代表讀取會走 Sanity 的全球 CDN，速度快、適合正式站內容讀取。
 *
 * 尚未設定 NEXT_PUBLIC_SANITY_PROJECT_ID 時，不建立真正的 client
 * （建立時會直接拋錯），改用一個「呼叫會回傳空陣列」的替身物件，
 * 讓還沒串接後台的情況下網站與建置流程都能正常運作。
 */
export const client: SanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: "published",
    })
  : (createNoopClient() as unknown as SanityClient);

function createNoopClient() {
  return {
    fetch: async () => null,
    config: () => ({ projectId: "", dataset, apiVersion, useCdn: true }),
  };
}
