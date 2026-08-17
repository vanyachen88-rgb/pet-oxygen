"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MAIN_NAV } from "@/constants/nav";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useDisclosure } from "@/hooks/useDisclosure";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/utils/cn";
import type { ResolvedSiteSettings } from "@/lib/content";

export function Header({ settings }: { settings: ResolvedSiteSettings }) {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const { isOpen, toggle, close } = useDisclosure();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-white/60 backdrop-blur-sm"
      )}
    >
      <Container className="flex h-18 items-center justify-between py-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-bold text-lg text-primary-800"
          onClick={close}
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
          <span className="font-[family-name:var(--font-accent)]">
            {settings.name}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="主選單">
          {MAIN_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary-50 text-primary-700"
                    : "text-text-muted hover:text-primary-700 hover:bg-primary-50/60"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${settings.contact.phone}`}
            className="text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            {settings.contact.phone}
          </a>
          <Button href="/contact" size="md">
            立即諮詢
          </Button>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-primary-700 hover:bg-primary-50"
          aria-label={isOpen ? "關閉選單" : "開啟選單"}
          aria-expanded={isOpen}
          onClick={toggle}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            {isOpen ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </Container>

      {isOpen && (
        <div className="lg:hidden border-t border-border bg-white">
          <Container className="flex flex-col gap-1 py-4">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-medium",
                  pathname === item.href
                    ? "bg-primary-50 text-primary-700"
                    : "text-text-muted hover:bg-primary-50/60"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 px-4">
              <a
                href={`tel:${settings.contact.phone}`}
                className="text-sm font-semibold text-primary-700"
              >
                致電諮詢：{settings.contact.phone}
              </a>
              <Button href="/contact" size="md" onClick={close}>
                立即諮詢
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
