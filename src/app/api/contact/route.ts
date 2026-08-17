import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getSiteSettings } from "@/lib/content";

// 表單送出後最終會寄到這個信箱（後台「網站設定 → 客服 Email」若有填寫，會優先使用該值）
const FALLBACK_NOTIFY_EMAIL = "vanyachen88@gmail.com";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, petInfo, topic, message } = body as {
      name?: string;
      phone?: string;
      petInfo?: string;
      topic?: string;
      message?: string;
    };

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "請填寫姓名與聯絡電話" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    // 尚未設定 RESEND_API_KEY 時，先不寄信但仍回傳成功，
    // 並在伺服器 log 印出表單內容，避免部署初期漏接客戶資訊卻整頁報錯。
    if (!apiKey) {
      console.warn(
        "[contact] 尚未設定 RESEND_API_KEY，表單內容僅記錄於伺服器 log，未寄送 Email：",
        { name, phone, petInfo, topic, message }
      );
      return NextResponse.json({ ok: true, delivered: false });
    }

    const settings = await getSiteSettings();
    const notifyEmail = settings.contact.email || FALLBACK_NOTIFY_EMAIL;

    const resend = new Resend(apiKey);
    const fromAddress = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

    const { error } = await resend.emails.send({
      from: `${settings.name} 網站表單 <${fromAddress}>`,
      to: [notifyEmail],
      replyTo: undefined,
      subject: `【網站諮詢】${topic ?? "一般諮詢"} - ${name}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.7;">
          <h2>網站收到一筆新的諮詢</h2>
          <p><strong>姓名：</strong>${escapeHtml(name)}</p>
          <p><strong>電話：</strong>${escapeHtml(phone)}</p>
          <p><strong>諮詢項目：</strong>${escapeHtml(topic ?? "未選擇")}</p>
          <p><strong>毛孩狀況：</strong>${escapeHtml(petInfo ?? "未填寫")}</p>
          <p><strong>留言內容：</strong><br/>${escapeHtml(message ?? "未填寫").replace(/\n/g, "<br/>")}</p>
          <hr />
          <p style="color:#888;font-size:12px;">此信件由「${escapeHtml(settings.name)}」網站聯絡表單自動發送。</p>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend 寄送失敗：", error);
      return NextResponse.json({ ok: false, error: "寄送失敗，請稍後再試或直接致電" }, { status: 502 });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact] 表單處理發生錯誤：", err);
    return NextResponse.json({ ok: false, error: "系統發生錯誤，請稍後再試" }, { status: 500 });
  }
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
