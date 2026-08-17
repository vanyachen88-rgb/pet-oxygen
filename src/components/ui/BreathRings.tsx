import { cn } from "@/utils/cn";

/**
 * 品牌訊號元素：模擬平穩呼吸節奏的同心圓漣漪動畫。
 * 呼應「氧氣 / 呼吸」主題，於 Hero 區塊作為背景視覺。
 */
export function BreathRings({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute rounded-full border border-primary-300/60 animate-breathe"
            style={{
              width: `${220 + i * 140}px`,
              height: `${220 + i * 140}px`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
