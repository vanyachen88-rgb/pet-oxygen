/**
 * ============================================================
 * 一次性資料匯入腳本
 * ============================================================
 * 用途：把目前寫在 src/constants/ 裡的網站內容（產品、租借方案、
 * FAQ、客戶見證、部落格文章），自動搬進 Sanity 後台，
 * 這樣接上 CMS 之後網站不會突然變成空的。
 *
 * 使用方式（詳細步驟請見 README.md「後台系統設定」章節）：
 *   1. 到 sanity.io 建立專案，取得 Project ID
 *   2. 到 sanity.io/manage 專案的 API 頁籤，建立一組有 Editor 權限的 Token
 *   3. 在專案根目錄建立 .env.local，填入：
 *        NEXT_PUBLIC_SANITY_PROJECT_ID=你的專案ID
 *        NEXT_PUBLIC_SANITY_DATASET=production
 *        SANITY_API_WRITE_TOKEN=你剛建立的Token
 *   4. 執行：npm run seed
 *
 * 這個腳本只需要成功執行「一次」。重複執行會建立重複的資料，
 * 若不小心跑了兩次，可以到後台手動刪除多的項目。
 */

import { createClient } from "@sanity/client";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env.local") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "❌ 找不到 NEXT_PUBLIC_SANITY_PROJECT_ID 或 SANITY_API_WRITE_TOKEN。\n" +
      "請先依照 README.md 的步驟建立 .env.local 檔案。"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01",
  token,
  useCdn: false,
});

const IMAGES_DIR = path.join(__dirname, "../public/images");

async function uploadImage(filename) {
  const filePath = path.join(IMAGES_DIR, filename);
  if (!fs.existsSync(filePath)) {
    console.warn(`  ⚠ 找不到圖片 ${filename}，略過`);
    return undefined;
  }
  const asset = await client.assets.upload("image", fs.createReadStream(filePath), {
    filename,
  });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

async function run() {
  console.log("開始匯入內容到 Sanity...\n");

  // ---- 網站設定 ----
  console.log("→ 網站設定");
  const logo = await uploadImage("logo.png");
  const ogImage = await uploadImage("og-cover.jpg");
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    brandName: "寵物呼吸",
    brandSlogan: "讓每一次呼吸，都安心在家完成",
    description:
      "寵物呼吸提供專業寵物居家氧氣治療、氧氣機租借與販售，協助心臟病、肺部疾病、術後恢復與高齡犬貓在家獲得穩定、安心的氧氣照護。",
    logo,
    ogImage,
    keywords: [
      "寵物氧氣機",
      "犬貓氧氣機",
      "寵物氧氣機租借",
      "寵物氧氣艙",
      "貓咪氧氣機",
      "狗狗氧氣機",
      "居家氧氣治療",
      "寵物術後照護",
      "老年犬貓照護",
      "心臟病貓咪氧氣",
    ],
    themePreset: "warm-green",
    fontScale: 1,
    headingScale: 1,
    phone: "0800-123-456",
    lineId: "@petoxyhome",
    lineUrl: "https://line.me/R/ti/p/@petoxyhome",
    email: "vanyachen88@gmail.com",
    address: "台中市西屯區寵愛路 88 號",
    businessHours: "週一至週日 09:00 - 21:00（節慶不打烊）",
    facebookUrl: "https://facebook.com/petoxyhome",
    instagramUrl: "https://instagram.com/petoxyhome",
  });
  console.log("  ✓ 完成\n");

  // ---- 產品 ----
  console.log("→ 產品");
  const products = [
    {
      name: "OxyCare Pro 30 寵物製氧機",
      slug: "oxycare-pro-30",
      tagline: "醫療級製氧穩定輸出，居家照護的安心後盾",
      description:
        "OxyCare Pro 30 採用分子篩製氧技術，濃度最高可達 93%，搭配低噪音設計，適合長時間居家使用，讓心肺功能較弱的犬貓也能穩定呼吸。",
      imageFile: "product-oxycare-pro-30.jpg",
      price: 28800,
      rentalPrice: 1800,
      specs: [
        { label: "氧氣濃度", value: "最高 93% ± 3%" },
        { label: "流量範圍", value: "0.5 - 5 公升 / 分鐘" },
        { label: "運轉噪音", value: "約 38 分貝（低噪音）" },
        { label: "機身重量", value: "4.2 公斤" },
        { label: "電源規格", value: "AC 100-240V，適用家用插座" },
        { label: "適用艙體", value: "可搭配 0.5 坪 / 1 坪氧氣艙使用" },
      ],
      features: [
        "分子篩製氧技術，氧氣濃度穩定輸出",
        "靜音馬達設計，不打擾毛孩休息",
        "內建濕度調節，保護呼吸道黏膜",
        "過熱自動保護，長時間使用更安心",
        "面板顯示即時濃度與流量，方便照護者掌握狀況",
      ],
      usageSteps: [
        "將機器放置於通風平穩處，接上電源並靜置暖機 3-5 分鐘",
        "依獸醫師建議設定氧氣流量，一般建議 1-2 公升 / 分鐘起始",
        "將出氣管連接至氧氣艙或面罩，確認氣密良好",
        "觀察毛孩呼吸與活動狀況，逐步調整流量至舒適範圍",
        "使用後關閉電源，定期清潔濾網以維持製氧效率",
      ],
      cautions: [
        "使用前請諮詢獸醫師，依病況調整氧氣濃度與時間",
        "避免在密閉無通風的空間長時間使用",
        "請遠離明火與高溫環境，氧氣有助燃特性",
        "如毛孩出現躁動、嘔吐等異常反應，請立即停止使用並就醫",
      ],
      order: 1,
    },
    {
      name: "OxyCare Mini 15 攜帶式製氧機",
      slug: "oxycare-mini-15",
      tagline: "輕巧便攜，門診接送與短程外出的移動氧氣站",
      description:
        "專為就醫接送、短程外出設計的輕量化製氧機，僅 2.1 公斤即可提供穩定氧氣供應，搭配隨行電池，讓移動中的毛孩也能安心呼吸。",
      imageFile: "product-oxycare-mini-15.jpg",
      price: 19800,
      rentalPrice: 1200,
      specs: [
        { label: "氧氣濃度", value: "最高 90% ± 3%" },
        { label: "流量範圍", value: "0.5 - 3 公升 / 分鐘" },
        { label: "電池續航", value: "約 90 分鐘（滿電）" },
        { label: "機身重量", value: "2.1 公斤" },
        { label: "電源規格", value: "DC 12V 車充 / 內建鋰電池" },
        { label: "適用艙體", value: "可搭配攜帶式氧氣提籠使用" },
      ],
      features: [
        "2.1 公斤輕量機身，單手即可提取",
        "內建鋰電池，外出無須擔心斷電",
        "車用電源轉接頭，就醫接送更安心",
        "一鍵啟動設計，緊急狀況也能快速上手",
      ],
      usageSteps: [
        "確認電池電量充足或接上車用電源",
        "將出氣管連接至攜帶式氧氣提籠",
        "依獸醫師建議設定流量後啟動機器",
        "移動過程中留意毛孩呼吸節奏，適時調整",
        "返家後儘速將電池接上充電，維持下次滿電狀態",
      ],
      cautions: [
        "電池電量低於 20% 建議暫停使用並充電",
        "避免陽光直射或高溫車廂內長時間放置機器",
        "移動過程請確保出氣管無扭折或脫落",
      ],
      order: 2,
    },
    {
      name: "0.6 坪寵物氧氣艙",
      slug: "oxygen-chamber-06",
      tagline: "全罩式恆氧空間，術後與重症照護的安穩基地",
      description:
        "採用透明高密度壓克力打造的全罩式氧氣艙，搭配恆濕恆氧系統，提供毛孩一個穩定、可視、可監控的休養空間，特別適合術後恢復與長期臥床照護。",
      imageFile: "product-oxygen-chamber.jpg",
      price: 32800,
      rentalPrice: 2200,
      specs: [
        { label: "內部空間", value: "約 0.6 坪（60 x 60 x 50 cm）" },
        { label: "艙體材質", value: "高透光壓克力＋防刮塗層" },
        { label: "溫控範圍", value: "18°C - 30°C 可調" },
        { label: "濕度控制", value: "40% - 70% 恆濕系統" },
        { label: "適用機型", value: "需搭配製氧機使用" },
        { label: "承重上限", value: "建議體重 25 公斤以下犬貓" },
      ],
      features: [
        "360 度透明視野，隨時掌握毛孩狀況",
        "恆溫恆濕系統，維持穩定舒適環境",
        "側邊照護艙口，方便餵食與清潔不中斷氧氣供應",
        "靜音循環風扇，降低環境壓力感",
      ],
      usageSteps: [
        "將氧氣艙放置於平穩、避免陽光直射的空間",
        "連接製氧機出氣管至艙體氧氣入口",
        "設定艙內溫度與濕度至獸醫師建議範圍",
        "讓毛孩進入艙內休息，觀察 10-15 分鐘適應狀況",
        "定期開啟艙口通風換氣，並清潔內部墊材",
      ],
      cautions: [
        "請勿在艙內放置過多雜物影響空氣循環",
        "初次使用建議在旁陪伴，觀察毛孩適應情形",
        "艙體清潔請使用中性清潔劑，避免刺激性化學藥劑",
      ],
      order: 3,
    },
  ];

  for (const p of products) {
    const image = await uploadImage(p.imageFile);
    await client.create({
      _type: "product",
      name: p.name,
      slug: { _type: "slug", current: p.slug },
      tagline: p.tagline,
      description: p.description,
      image,
      price: p.price,
      rentalPrice: p.rentalPrice,
      specs: p.specs,
      features: p.features,
      usageSteps: p.usageSteps,
      cautions: p.cautions,
      order: p.order,
    });
    console.log(`  ✓ ${p.name}`);
  }
  console.log("");

  // ---- 租借方案 ----
  console.log("→ 租借方案");
  const plans = [
    {
      name: "短期照護方案",
      duration: "7 天",
      price: 1800,
      deposit: 3000,
      highlight: false,
      features: [
        "適合術後短期恢復使用",
        "含製氧機一台＋基礎耗材",
        "到府教學操作方式",
        "24 小時緊急諮詢專線",
      ],
      order: 1,
    },
    {
      name: "月租安心方案",
      duration: "30 天",
      price: 5200,
      deposit: 3000,
      highlight: true,
      features: [
        "最多人選擇，適合長期慢性照護",
        "含製氧機＋氧氣艙組合",
        "每 2 週到府濾網保養",
        "免費更換耗材乙次",
        "24 小時緊急諮詢專線",
      ],
      order: 2,
    },
    {
      name: "季租優惠方案",
      duration: "90 天",
      price: 13500,
      deposit: 3000,
      highlight: false,
      features: [
        "長期照護最划算選擇",
        "含製氧機＋氧氣艙組合",
        "每月到府保養乙次",
        "免費更換耗材三次",
        "獸醫師視訊諮詢乙次",
      ],
      order: 3,
    },
  ];
  for (const p of plans) {
    await client.create({ _type: "rentalPlan", ...p });
    console.log(`  ✓ ${p.name}`);
  }
  console.log("");

  // ---- 常見問題 ----
  console.log("→ 常見問題");
  const faqs = [
    { category: "使用需求", question: "什麼情況下需要幫毛孩使用氧氣機？", answer: "常見情況包括心臟病（如二尖瓣閉鎖不全）、慢性肺部疾病、氣管塌陷、術後恢復期，以及高齡犬貓因心肺功能退化而出現呼吸急促、活動力下降等情形。建議先諮詢獸醫師，確認毛孩是否適合居家氧氣照護。" },
    { category: "使用需求", question: "沒有獸醫師處方也可以租借氧氣機嗎？", answer: "可以租借，但我們強烈建議在使用前諮詢獸醫師，了解適合的氧氣濃度與使用時間。我們的客服人員也會於租借諮詢時，協助了解毛孩狀況並給予基本使用建議。" },
    { category: "租借相關", question: "租借需要負擔哪些費用？", answer: "租借費用包含方案租金與可退還押金，押金將於設備歸還且檢查無損壞後全額退還。詳細金額請參考「租借方案」頁面，或聯繫客服人員為您試算。" },
    { category: "租借相關", question: "租借期間設備故障怎麼辦？", answer: "租借方案皆包含 24 小時緊急諮詢專線，如遇設備異常，可立即聯繫我們，將視情況提供線上排除指導或到府更換備用機，確保照護不中斷。" },
    { category: "操作使用", question: "氧氣機的噪音會不會讓毛孩緊張？", answer: "我們選用的機型皆採用低噪音馬達設計，運轉音量約 38 分貝，接近一般冰箱運轉聲。多數毛孩在到府教學安裝後的短時間內即可適應，我們也會提供漸進式適應的操作建議。" },
    { category: "操作使用", question: "使用氧氣機需要每天更換耗材嗎？", answer: "一般而言濾網建議每 2-4 週清潔或更換一次，實際頻率依使用環境的空氣品質而定。租借方案內皆包含定期到府保養服務，我們會協助檢查與更換。" },
    { category: "安全注意", question: "居家使用氧氣機有沒有危險性？", answer: "氧氣本身具有助燃特性，使用時請務必遠離明火、香氛蠟燭或高溫電器，並保持環境通風。我們的設備皆具備過熱保護機制，到府安裝時也會詳細說明環境擺放注意事項。" },
    { category: "安全注意", question: "毛孩使用氧氣機時可以離開視線嗎？", answer: "建議照護初期全程陪伴觀察，待毛孩狀況穩定、您也熟悉操作後，可依獸醫師建議的時間安排短暫離開，但仍建議透過氧氣艙的透明艙體或監視設備隨時留意狀況。" },
  ];
  for (const [i, f] of faqs.entries()) {
    await client.create({ _type: "faqItem", ...f, order: i + 1 });
  }
  console.log(`  ✓ 匯入 ${faqs.length} 筆\n`);

  // ---- 客戶見證 ----
  console.log("→ 客戶見證");
  const testimonials = [
    { petName: "多多", petType: "12 歲 米克斯犬", ownerName: "陳小姐", content: "多多確診心臟病後常常喘不過氣，租了氧氣艙搭配製氧機後，牠終於能安穩睡上一覺。客服人員也很有耐心，教我怎麼觀察呼吸頻率。", rating: 5 },
    { petName: "咪醬", petType: "8 歲 英國短毛貓", ownerName: "林先生", content: "咪醬做完呼吸道手術後醫生建議居家氧氣照護，租借流程很簡單，隔天就到府安裝完成，機器運轉很安靜，咪醬也沒有排斥。", rating: 5 },
    { petName: "豆豆", petType: "15 歲 柴犬", ownerName: "王太太", content: "豆豆年紀大了活力變差，用了大概兩週後精神明顯好轉，家人都說牠又願意搖尾巴迎接我們回家了，很感謝這段時間的陪伴支援。", rating: 5 },
  ];
  for (const [i, t] of testimonials.entries()) {
    await client.create({ _type: "testimonial", ...t, order: i + 1 });
  }
  console.log(`  ✓ 匯入 ${testimonials.length} 筆\n`);

  // ---- 適用對象 ----
  console.log("→ 適用對象");
  const conditions = [
    { title: "心臟病", description: "如二尖瓣閉鎖不全、擴張性心肌病等，容易因心肺功能下降導致呼吸急促，穩定氧氣供應能減輕心臟負擔。", icon: "heart-pulse" },
    { title: "肺部疾病", description: "氣管塌陷、肺炎、慢性支氣管炎等呼吸道疾病，居家氧氣治療能協助緩解呼吸困難症狀。", icon: "lungs" },
    { title: "術後恢復", description: "手術麻醉後或呼吸道相關手術後，穩定的氧氣環境有助於身體機能恢復與傷口癒合。", icon: "bandage" },
    { title: "高齡犬貓", description: "年長毛孩心肺功能自然退化，日常活動力下降時，適度氧氣照護能提升生活品質。", icon: "paw-print" },
  ];
  for (const [i, c] of conditions.entries()) {
    await client.create({ _type: "suitableCondition", ...c, order: i + 1 });
  }
  console.log(`  ✓ 匯入 ${conditions.length} 筆\n`);

  // ---- 部落格文章 ----
  console.log("→ 部落格文章");
  const posts = [
    {
      title: "貓咪心臟病居家照護：氧氣治療的時機與注意事項",
      slug: "cat-heart-disease-oxygen-care",
      excerpt: "貓咪的心臟病往往初期症狀不明顯，一旦出現呼吸急促、張口呼吸，可能已是中後期警訊。本文帶你了解何時該考慮居家氧氣照護。",
      imageFile: "blog-cat-heart.jpg",
      category: "疾病照護",
      author: "編輯團隊",
      publishedAt: "2026-05-12",
      readingTime: "4 分鐘",
      tags: ["貓咪心臟病", "居家氧氣", "衛教知識"],
      paragraphs: [
        "貓咪是天生的「忍痛高手」，心臟病初期常常沒有明顯症狀，飼主容易忽略。當貓咪出現張口呼吸、活動力明顯下降、食慾減退等情形，往往病程已進展一段時間。",
        "獸醫師診斷為心臟病後，除了藥物治療，居家氧氣照護是重要的輔助手段。透過穩定的氧氣供應，能有效減輕心臟與肺部的負擔，讓貓咪在熟悉的居家環境中獲得舒緩。",
        "使用居家氧氣機時，建議從獸醫師建議的低流量開始，並觀察貓咪的呼吸頻率是否趨於平穩。若使用氧氣艙，恆定的溫濕度也能降低對呼吸道的刺激。",
        "最後提醒，居家氧氣照護是輔助而非取代醫療，仍應定期回診追蹤病況，並在出現急性惡化徵兆時立即送醫。",
      ],
    },
    {
      title: "毛孩術後恢復期：氧氣艙如何加速康復進程",
      slug: "post-surgery-oxygen-recovery-tips",
      excerpt: "術後的黃金恢復期，穩定的氧氣環境能協助傷口癒合與體力恢復。整理術後居家照護的三個關鍵重點。",
      imageFile: "blog-post-surgery.jpg",
      category: "術後照護",
      author: "編輯團隊",
      publishedAt: "2026-04-28",
      readingTime: "3 分鐘",
      tags: ["術後恢復", "氧氣艙", "居家照護"],
      paragraphs: [
        "手術麻醉後，毛孩的心肺功能與代謝能力尚在恢復階段，充足的氧氣供應有助於組織修復與體力回升。許多飼主會在術後選擇租借氧氣艙，讓毛孩在恆溫恆濕的空間中安心休養。",
        "第一個重點是環境的安靜與穩定，術後毛孩容易緊張，透明氧氣艙能讓飼主隨時觀察狀況而不需頻繁開艙打擾。",
        "第二個重點是循序漸進調整氧氣濃度，術後初期可依獸醫師建議使用較高濃度，隨恢復狀況逐步調降。",
        "第三個重點是搭配良好的清潔與保養，避免傷口感染風險，氧氣艙內墊材建議每日更換清潔。",
        "術後照護是一段需要耐心的過程，穩定的氧氣支持能為毛孩的康復之路加分不少。",
      ],
    },
    {
      title: "老犬呼吸變化觀察指南：這些徵兆別忽略",
      slug: "senior-dog-breathing-signs",
      excerpt: "隨著年紀增長，狗狗的心肺功能會自然退化。學會觀察呼吸頻率與型態的變化，能及早發現需要協助的訊號。",
      imageFile: "blog-senior-dog.jpg",
      category: "高齡照護",
      author: "編輯團隊",
      publishedAt: "2026-03-15",
      readingTime: "3 分鐘",
      tags: ["高齡犬", "呼吸觀察", "衛教知識"],
      paragraphs: [
        "高齡犬隻常見的呼吸變化包括：休息時呼吸次數增加、活動後喘息時間拉長、睡眠中出現不規律呼吸等。這些都可能是心肺功能退化的早期訊號。",
        "飼主可以在狗狗安靜休息時，計算 15 秒內的呼吸次數並乘以 4，若每分鐘超過 30 次，建議儘早安排獸醫檢查。",
        "若確診為心肺相關疾病，居家氧氣照護能有效提升狗狗的生活品質，減少喘息帶來的不適感，也能讓狗狗有更多精神參與日常互動。",
        "定期健康檢查搭配適當的居家照護資源，能讓年邁的毛孩在熟悉的家中，安穩地走過生命中的每一段時光。",
      ],
    },
  ];

  for (const p of posts) {
    const coverImage = await uploadImage(p.imageFile);
    const content = p.paragraphs.map((text) => ({
      _type: "block",
      style: "normal",
      children: [{ _type: "span", text }],
    }));
    await client.create({
      _type: "blogPost",
      title: p.title,
      slug: { _type: "slug", current: p.slug },
      excerpt: p.excerpt,
      content,
      coverImage,
      category: p.category,
      author: p.author,
      publishedAt: p.publishedAt,
      readingTime: p.readingTime,
      tags: p.tags,
    });
    console.log(`  ✓ ${p.title}`);
  }

  console.log("\n✅ 全部匯入完成！可以到 /studio 後台查看內容了。");
}

run().catch((err) => {
  console.error("\n❌ 匯入過程發生錯誤：", err.message);
  process.exit(1);
});
