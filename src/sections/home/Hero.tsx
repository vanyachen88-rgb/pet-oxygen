import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { BreathRings } from "@/components/ui/BreathRings";
import type { ResolvedSiteSettings } from "@/lib/content";

export function Hero({ settings }: { settings: ResolvedSiteSettings }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-bg-soft to-white pt-14 pb-20 sm:pt-20 sm:pb-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="animate-fade-up">
          <Badge>犬貓居家氧氣照護專家</Badge>
          <h1 className="mt-5 text-[calc(2.25rem*var(--site-heading-scale))] sm:text-[calc(3rem*var(--site-heading-scale))] font-bold leading-tight text-text tracking-tight text-balance">
            {settings.brandSlogan}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted max-w-lg text-balance">
            提供犬貓居家氧氣治療、氧氣機租借與販售，陪伴心臟病、肺部疾病、術後恢復與高齡毛孩，在熟悉的家中獲得穩定安心的呼吸支持。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/contact" size="lg">
              立即諮詢
            </Button>
            <Button href={settings.contact.lineUrl} external size="lg" variant="secondary">
              加 LINE 好友
            </Button>
            <Button href={`tel:${settings.contact.phone}`} size="lg" variant="outline">
              {settings.contact.phone}
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-8 text-sm text-text-muted">
            <div>
              <p className="text-2xl font-bold text-primary-700 font-[family-name:var(--font-accent)]">
                1,200+
              </p>
              <p>累積服務家庭</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-700 font-[family-name:var(--font-accent)]">
                24hr
              </p>
              <p>緊急諮詢支援</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary-700 font-[family-name:var(--font-accent)]">
                93%
              </p>
              <p>最高氧氣純度</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <BreathRings className="scale-90 sm:scale-100" />
          <div className="relative aspect-square w-full max-w-md rounded-[2.5rem] bg-white border border-border shadow-xl shadow-primary-900/5 p-8 flex flex-col items-center justify-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-50">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 2C12 2 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-12-6-12Z"
                  fill="none"
                  stroke="#669B52"
                  strokeWidth="1.6"
                />
                <circle cx="12" cy="15" r="2.4" fill="#669B52" />
              </svg>
            </div>
            <p className="mt-6 text-sm font-semibold text-primary-700">
              即時氧氣濃度監測
            </p>
            <p className="mt-2 text-4xl font-bold text-text font-[family-name:var(--font-accent)]">
              91.4<span className="text-lg text-text-soft ml-1">%</span>
            </p>
            <p className="mt-1 text-xs text-text-soft">流量 1.5 L / min · 運轉穩定</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
