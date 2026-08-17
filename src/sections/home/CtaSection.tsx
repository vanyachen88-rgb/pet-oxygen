import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { ResolvedSiteSettings } from "@/lib/content";

export function CtaSection({ settings }: { settings: ResolvedSiteSettings }) {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary-700 px-8 py-16 sm:px-16 sm:py-20 text-center">
          <div
            aria-hidden
            className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-primary-500/30 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -left-10 -bottom-16 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl"
          />
          <h2 className="relative text-3xl sm:text-4xl font-bold text-white text-balance">
            讓我們一起，陪毛孩穩穩呼吸
          </h2>
          <p className="relative mt-4 text-primary-100 max-w-xl mx-auto text-balance">
            不確定該選擇租借還是購買嗎？留下您的需求，專人將於一個工作日內與您聯繫。
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact" size="lg" variant="secondary">
              立即諮詢
            </Button>
            <Button href={settings.contact.lineUrl} external size="lg" variant="outline" className="bg-transparent text-white border-white/40 hover:bg-white/10">
              加 LINE 好友
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
