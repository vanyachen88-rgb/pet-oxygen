import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/sections/shared/ContactForm";
import { getSiteSettings } from "@/lib/content";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "聯絡我們",
  description:
    "寵物呼吸提供電話、LINE 與線上表單諮詢，服務時間週一至週日 09:00-21:00，協助您評估合適的氧氣照護方案。",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSiteSettings();

  const contactMethods = [
    {
      label: "電話諮詢",
      value: settings.contact.phone,
      href: `tel:${settings.contact.phone}`,
      icon: "phone",
    },
    {
      label: "LINE 好友",
      value: settings.contact.lineId,
      href: settings.contact.lineUrl,
      icon: "line",
    },
    {
      label: "電子信箱",
      value: settings.contact.email,
      href: `mailto:${settings.contact.email}`,
      icon: "mail",
    },
  ];

  return (
    <>
      <section className="bg-bg-soft py-16 sm:py-24">
        <Container className="text-center">
          <Badge>聯絡我們</Badge>
          <h1 className="mt-5 text-[calc(1.875rem*var(--site-heading-scale))] sm:text-[calc(3rem*var(--site-heading-scale))] font-bold text-text tracking-tight text-balance">
            讓我們陪您一起，為毛孩找到合適的照護方式
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-text-muted text-balance">
            無論是租借諮詢、產品選購，或是使用上的疑問，都歡迎透過以下方式與我們聯繫。
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-5">
            {contactMethods.map((method) => (
              <a
                key={method.label}
                href={method.href}
                target={method.icon === "line" ? "_blank" : undefined}
                rel={method.icon === "line" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5 hover:border-primary-200 hover:bg-primary-50/40 transition-colors"
              >
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-text-soft">{method.label}</p>
                  <p className="text-sm font-semibold text-text">{method.value}</p>
                </div>
              </a>
            ))}

            <Card soft>
              <p className="text-sm font-semibold text-text">服務時間</p>
              <p className="mt-2 text-sm text-text-muted">{settings.contact.businessHours}</p>
              <p className="mt-4 text-sm font-semibold text-text">服務地址</p>
              <p className="mt-2 text-sm text-text-muted">{settings.contact.address}</p>
            </Card>
          </div>

          <Card className="lg:col-span-3">
            <h2 className="text-xl font-bold text-text">線上諮詢表單</h2>
            <p className="mt-2 text-sm text-text-muted">
              填寫以下資訊，專人將於一個工作日內與您聯繫。
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
