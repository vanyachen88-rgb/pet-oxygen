import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { organizationSchema } from "@/lib/schema";
import { getSiteSettings } from "@/lib/content";
import { buildThemeCssVars } from "@/lib/themeCss";

// 每 60 秒重新驗證一次，CMS 內容更新後最多 1 分鐘內全站自動生效
export const revalidate = 60;

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const themeCss = buildThemeCssVars(settings.theme, settings.fontScale, settings.headingScale);

  return (
    <div className="flex min-h-screen flex-col">
      <style dangerouslySetInnerHTML={{ __html: themeCss }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema(settings)) }}
      />
      <Header settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <StickyContact settings={settings} />
    </div>
  );
}
