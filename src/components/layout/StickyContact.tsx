import type { ResolvedSiteSettings } from "@/lib/content";

export function StickyContact({ settings }: { settings: ResolvedSiteSettings }) {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={settings.contact.lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="加入 LINE 好友諮詢"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#06C755] text-white shadow-lg shadow-black/10 transition-transform hover:scale-105"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2C6.48 2 2 5.66 2 10.15c0 4.02 3.53 7.39 8.31 8.02.32.07.76.21.87.49.1.25.06.65.03.9l-.14.85c-.04.25-.19.98.86.53 1.05-.44 5.68-3.35 7.75-5.73C21.14 13.6 22 12 22 10.15 22 5.66 17.52 2 12 2Z" />
        </svg>
      </a>
      <a
        href={`tel:${settings.contact.phone}`}
        aria-label="致電諮詢"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg shadow-primary-900/20 transition-transform hover:scale-105"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}
