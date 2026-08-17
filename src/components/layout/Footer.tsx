import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FOOTER_LINKS } from "@/constants/nav";
import type { ResolvedSiteSettings } from "@/lib/content";

export function Footer({ settings }: { settings: ResolvedSiteSettings }) {
  return (
    <footer className="border-t border-border bg-bg-soft">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold text-lg text-primary-800"
            >
              {settings.logoUrl ? (
                <span className="relative flex h-9 w-9 overflow-hidden rounded-xl">
                  <Image src={settings.logoUrl} alt={settings.name} fill sizes="36px" className="object-cover" />
                </span>
              ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500 text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M12 2C12 2 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-12-6-12Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              )}
              {settings.name}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-text-muted max-w-xs">
              {settings.brandSlogan}。提供犬貓居家氧氣治療、氧氣機租借與販售，陪伴毛孩每一次穩定的呼吸。
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={settings.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary-600 border border-border hover:bg-primary-50"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M13.5 21v-7.5H16l.5-3h-3V8.3c0-.87.24-1.46 1.5-1.46H16.5V4.3c-.26-.03-1.15-.11-2.19-.11-2.17 0-3.66 1.32-3.66 3.75V10.5H8v3h2.65V21h2.85Z" />
                </svg>
              </a>
              <a
                href={settings.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary-600 border border-border hover:bg-primary-50"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2.2c2.7 0 3 .01 4.1.06 1.05.05 1.6.22 1.98.37.5.19.85.42 1.22.79.37.37.6.72.79 1.22.15.38.32.93.37 1.98.05 1.1.06 1.4.06 4.1 0 2.7-.01 3-.06 4.1-.05 1.05-.22 1.6-.37 1.98a3.3 3.3 0 0 1-.79 1.22 3.3 3.3 0 0 1-1.22.79c-.38.15-.93.32-1.98.37-1.1.05-1.4.06-4.1.06-2.7 0-3-.01-4.1-.06-1.05-.05-1.6-.22-1.98-.37a3.3 3.3 0 0 1-1.22-.79 3.3 3.3 0 0 1-.79-1.22c-.15-.38-.32-.93-.37-1.98C2.21 15 2.2 14.7 2.2 12c0-2.7.01-3 .06-4.1.05-1.05.22-1.6.37-1.98.19-.5.42-.85.79-1.22.37-.37.72-.6 1.22-.79.38-.15.93-.32 1.98-.37 1.1-.05 1.4-.06 4.1-.06M12 0C9.26 0 8.9.01 7.7.07c-1.19.06-2 .25-2.72.52a5.5 5.5 0 0 0-2 1.3 5.5 5.5 0 0 0-1.3 2C1.72 4.6 1.53 5.4 1.47 6.6 1.41 7.8 1.4 8.16 1.4 12s.01 4.2.07 5.4c.06 1.19.25 2 .52 2.72a5.5 5.5 0 0 0 1.3 2 5.5 5.5 0 0 0 2 1.3c.72.27 1.53.46 2.72.52 1.2.06 1.56.07 4.3.07s3.1-.01 4.3-.07c1.19-.06 2-.25 2.72-.52a5.5 5.5 0 0 0 2-1.3 5.5 5.5 0 0 0 1.3-2c.27-.72.46-1.53.52-2.72.06-1.2.07-1.56.07-4.3s-.01-3.1-.07-4.3c-.06-1.19-.25-2-.52-2.72a5.5 5.5 0 0 0-1.3-2 5.5 5.5 0 0 0-2-1.3c-.72-.27-1.53-.46-2.72-.52C15.1.01 14.74 0 12 0Z" />
                </svg>
              </a>
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-text">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted hover:text-primary-700"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-text">聯絡方式</h3>
            <ul className="mt-4 space-y-3 text-sm text-text-muted">
              <li>
                電話：
                <a href={`tel:${settings.contact.phone}`} className="hover:text-primary-700">
                  {settings.contact.phone}
                </a>
              </li>
              <li>
                LINE：
                <a
                  href={settings.contact.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-700"
                >
                  {settings.contact.lineId}
                </a>
              </li>
              <li>信箱：{settings.contact.email}</li>
              <li>地址：{settings.contact.address}</li>
              <li>服務時間：{settings.contact.businessHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.name} All Rights Reserved.
          </p>
          <p>本站內容僅供衛教參考，實際照護請以獸醫師專業建議為準。</p>
        </div>
      </Container>
    </footer>
  );
}
