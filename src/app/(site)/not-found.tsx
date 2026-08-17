import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BreathRings } from "@/components/ui/BreathRings";

export const metadata: Metadata = {
  title: "找不到頁面",
  description: "您造訪的頁面不存在，或許已被移除，請返回首頁繼續瀏覽。",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden py-20">
      <BreathRings className="opacity-60" />
      <Container className="relative text-center">
        <p className="text-sm font-semibold text-primary-500 font-[family-name:var(--font-accent)]">
          404
        </p>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-text tracking-tight text-balance">
          這裡的空氣有點稀薄，找不到頁面
        </h1>
        <p className="mt-4 max-w-md mx-auto text-sm sm:text-base text-text-muted text-balance">
          您造訪的頁面可能已被移除或網址有誤，讓我們帶您回到熟悉的地方。
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg">
            返回首頁
          </Button>
          <Button href="/contact" size="lg" variant="outline">
            聯絡我們
          </Button>
        </div>
      </Container>
    </section>
  );
}
