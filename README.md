# 寵物呼吸｜寵物氧氣機品牌網站（含 CMS 後台）

Next.js 15（App Router）+ TypeScript + Tailwind CSS v4 + Sanity CMS 建置，可直接部署到 Zeabur。

---

## 這個網站現在有什麼

- 網站前台：首頁、品牌介紹、產品介紹、租借方案、常見問題、部落格、聯絡我們
- **內容管理後台**：網址 `/studio`，登入後可以：
  - 換 Logo、改品牌名稱/標語
  - 切換全站配色（5 組配色主題可選）
  - 調整全站文字大小、標題加重倍率
  - 新增／修改／刪除產品、租借方案、常見問題、客戶見證、部落格文章
  - 部落格文章支援類似 Word 的富文字編輯器（可排版、插圖片）
- 聯絡表單送出後會真的寄 Email 通知（串接 Resend）
- 後台沒有填資料的欄位，網站會自動顯示原本內建的內容，不會壞掉

---

## 一、後台系統設定（第一次上線前，只需要做一次）

### 步驟 1：申請 Sanity 帳號（免費）

1. 前往 https://www.sanity.io → 點右上角 **Get started free**，用 Google 或 Email 註冊
2. 註冊完成後會問你要不要建立專案，選擇 **Create new project**
3. 專案名稱可以打「寵物呼吸」，Dataset 選 **production**（保持預設即可）
4. 建立完成後，到 https://www.sanity.io/manage 點進這個專案，網址列或頁面上會看到一串英數字，例如 `a1b2c3d4`，這就是 **Project ID**，先複製起來

### 步驟 2：建立一組可以寫入資料的 Token（用來執行匯入腳本）

1. 在 sanity.io/manage 的專案頁面，點上方 **API** 分頁
2. 找到 **Tokens** 區塊，點 **Add API token**
3. Name 隨意填（例如 `seed-script`），Permissions 選 **Editor**
4. 建立後會顯示一串很長的字，**這串字只會顯示一次**，先複製起來存好

### 步驟 3：把目前的網站內容自動匯入後台（一次性）

在你的電腦上（不是 Zeabur，是本機），打開終端機：

```bash
# 進到解壓縮後的專案資料夾
cd pet-oxygen

# 安裝套件（第一次才需要）
npm install
```

接著在專案根目錄新增一個檔案，命名為 `.env.local`，內容貼上（把值換成你自己的）：

```
NEXT_PUBLIC_SANITY_PROJECT_ID=你的Project ID
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_WRITE_TOKEN=你剛複製的Token
```

存檔後執行：

```bash
npm run seed
```

看到 `✅ 全部匯入完成！` 就代表產品、租借方案、常見問題、客戶見證、部落格文章、網站設定都已經匯入後台了。這個指令**只需要成功執行一次**，之後要修改內容都直接在後台網頁上操作即可。

### 步驟 4：在 Zeabur 設定環境變數，讓正式站接上後台

1. 到 Zeabur 你的 `petoxygen` 服務 → **環境變數** 分頁
2. 新增以下變數（值跟 `.env.local` 裡的 Project ID / Dataset 一樣，**不需要**加 Token）：
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID = 你的Project ID
   NEXT_PUBLIC_SANITY_DATASET = production
   NEXT_PUBLIC_SITE_URL = https://你的正式網域
   ```
3. 儲存後 Zeabur 會自動重新部署，等 2-5 分鐘

### 步驟 5：登入後台

正式站部署完成後，打開瀏覽器輸入：

```
https://你的網域/studio
```

第一次會需要用剛剛註冊 Sanity 的帳號登入（Google 或 Email），登入後就能看到管理介面，左側選單可以切換「網站設定」「產品」「租借方案」「部落格文章」等等。

**之後想邀請同事一起管理內容**：到 sanity.io/manage → 專案 → Members，用 Email 邀請即可，不需要改任何程式碼或環境變數。

---

## 二、讓聯絡表單真的能寄信到 vanyachen88@gmail.com

目前表單串接的是 **Resend**（Email 寄送服務，有免費額度，每月可寄 3000 封）。

### 步驟 1：申請 Resend 帳號

1. 前往 https://resend.com → 註冊帳號（可用 GitHub 或 Email）
2. 登入後左側選單點 **API Keys** → **Create API Key**
3. Name 隨意填，Permission 選 **Sending access**，建立後複製那串 Key（同樣只顯示一次）

### 步驟 2：在 Zeabur 設定環境變數

到 Zeabur 你的服務 → **環境變數**，新增：

```
RESEND_API_KEY = 你剛複製的Key
RESEND_FROM_EMAIL = onboarding@resend.dev
```

`onboarding@resend.dev` 是 Resend 提供的測試寄件位址，不需要驗證就能直接用，適合先讓功能動起來。

儲存後 Zeabur 會自動重新部署。之後客人在網站填表單送出，您的 `vanyachen88@gmail.com` 就會收到通知信（若後台「網站設定」的客服 Email 有填其他信箱，會改寄到後台設定的那個信箱）。

### 進階（非必要）：改用自己網域的寄件位址

如果之後想讓寄件人顯示成 `service@您的網域.com` 而不是 `onboarding@resend.dev`，可以到 Resend 後台 **Domains** 頁面驗證您的網域（需要到網域商後台加幾筆 DNS 紀錄），驗證完成後把 `RESEND_FROM_EMAIL` 改成您的網域信箱即可。這個步驟可以之後再做，不影響現在功能正常運作。

---

## 三、後台日常操作教學

登入 `/studio` 後：

| 想做的事 | 操作方式 |
|---|---|
| 換 Logo | 左側「網站設定」→「品牌 / Logo」分頁 → 點 Logo 欄位上傳圖片 → 右上角 **Publish** |
| 改品牌名稱、標語 | 「網站設定」→「品牌 / Logo」分頁，改完 Publish |
| 換整體配色 | 「網站設定」→「外觀 / 文字大小」分頁 → 選一個配色主題 → Publish |
| 調整文字大小 | 同上分頁，拖曳「全站文字大小」「標題加重倍率」滑桿 → Publish |
| 改電話/LINE/信箱/地址 | 「網站設定」→「聯絡資訊」分頁 |
| 新增產品 | 左側「產品」→ 右上角 **＋ Create** → 填寫欄位、上傳圖片 → Publish |
| 修改產品 | 左側「產品」→ 點選要改的產品 → 修改後 Publish |
| 新增部落格文章 | 左側「部落格文章」→ **＋ Create** → 填標題、摘要、封面圖、內文（可排版、插圖）→ Publish |
| 新增/修改租借方案、FAQ、客戶見證 | 左側對應選單 → **＋ Create** 或點選既有項目編輯 |
| 排序前後順序 | 大部分內容有「排序」欄位，數字越小越前面 |

**存檔後多久會生效？** 按下 Publish 後，網站最多在 **60 秒內**會自動更新，不需要手動重新部署，也不需要再麻煩開發者。

**重要：** 後台編輯完一定要按右上角 **Publish**（發布），只是存草稿（灰色的 Save draft）網站不會顯示變更。

---

## 四、目前 CMS 涵蓋範圍說明（誠實告知）

已經接上後台、可以直接在網頁編輯的：
- 網站設定：Logo、品牌名稱/標語、配色、文字大小、聯絡資訊、SEO 關鍵字
- 產品（含圖片、規格、特色、操作方式、注意事項）
- 租借方案
- 常見問題
- 客戶見證、適用對象四小格
- 部落格文章（含封面圖、內文）

**還沒接上後台、仍需要改程式碼上傳 GitHub 的**（篇幅較長的行銷文案段落，改動頻率低）：
- 首頁「為什麼需要氧氣機」四小段說明文字、「產品特色」六格文字、「使用流程」步驟文字 → 在 `src/sections/home/` 對應檔案
- 品牌介紹頁的故事內文、里程碑 → `src/app/(site)/about/page.tsx`

這些如果之後也想開放後台編輯，跟開發者說一聲，用同樣的模式（加一個 Sanity Schema）就能加進去，不是做不到，只是這次先把最常異動的內容（產品、文章、方案、圖片、配色）優先做好。

---

## 五、部署到 Zeabur（原有步驟，供對照）

1. 推送到 GitHub：
   ```bash
   git init
   git add .
   git commit -m "init: pet breath website with CMS"
   git branch -M main
   git remote add origin <你的 repo 網址>
   git push -u origin main
   ```
2. Zeabur → Create Project → Deploy New Service → Git → 選擇 repo
3. Zeabur 偵測到專案內的 `Dockerfile`，會用它建置（`output: standalone`，映像檔更小更穩定）
4. 部署完成後綁定網域，並依照本文件「一、後台系統設定」「二、聯絡表單設定」設定好環境變數

---

## 六、本機開發

```bash
npm install
npm run dev
```

開啟 http://localhost:3000（後台在 http://localhost:3000/studio）

```bash
npm run lint     # ESLint 檢查
npm run build    # 正式建置
npm run start    # 以正式模式啟動（注意：output standalone 模式建議用 node .next/standalone/server.js 測試）
npm run seed     # 一次性把預設內容匯入 Sanity（需要先設定 .env.local）
```

---

## 七、專案結構

```
sanity.config.ts              # Sanity Studio 設定
sanity.cli.ts                 # Sanity CLI 設定
scripts/seed-sanity.mjs       # 一次性資料匯入腳本

src/
  app/
    (site)/                   # 網站前台所有頁面（共用 Header/Footer）
      page.tsx                # 首頁
      about/                  # 品牌介紹
      products/               # 產品介紹（列表 + 動態詳細頁）
      rental/                 # 租借方案
      faq/                    # 常見問題
      blog/                   # 部落格（列表 + 動態文章頁）
      contact/                # 聯絡我們
      layout.tsx              # 注入動態主題色 / Logo / Header / Footer
    studio/[[...tool]]/       # CMS 後台（/studio 路徑）
    api/contact/route.ts      # 聯絡表單寄信 API
    layout.tsx                # 根 layout（字型、全站 metadata）
    sitemap.ts / robots.ts    # 自動產生，含 CMS 動態內容

  sanity/
    schemaTypes/              # 後台欄位結構定義
    lib/                      # Sanity client、圖片網址工具
    structure.ts              # 後台側邊選單排列

  lib/
    content.ts                # 核心：讀取 CMS 資料，若無則自動回退預設內容
    theme.ts                  # 5 組配色主題色票
    themeCss.ts               # 將色票轉換成 CSS 變數
    seo.ts / schema.ts        # SEO Metadata / Schema.org 產生器

  constants/                  # 預設內容（CMS 尚未設定或某筆資料為空時的備援）
  components/ ui/ layout/     # UI 元件
  sections/                   # 頁面區塊元件
  types/                      # 型別定義
```

---

## 八、SEO 檢查清單

- 每頁獨立 title / description / keywords（品牌名稱、描述會隨後台設定動態更新）
- Open Graph（含可在後台上傳的 1200x630 分享圖）與 Twitter Card
- 每頁 Canonical URL
- Schema.org：Organization（讀取後台設定）、Product、Article、FAQPage、BreadcrumbList
- 自動產生 `/sitemap.xml`（含後台新增的產品/文章）、`/robots.txt`
- 響應式設計、圖片皆用 `next/image` 自動最佳化與 lazy loading
- 尊重 `prefers-reduced-motion`

正式上線前建議：
1. 確認 Zeabur 環境變數 `NEXT_PUBLIC_SITE_URL` 已設為正式網域
2. 到後台上傳真實 Logo 與產品/文章照片，取代預留示意圖
3. 用 Google Search Console 提交 sitemap.xml
