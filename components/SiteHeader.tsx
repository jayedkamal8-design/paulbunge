"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { cn } from "@/lib/cn";
import type { UIKey } from "@/data/ui";

const NAV: { href: string; short: UIKey; full: UIKey }[] = [
  { href: "/", short: "nav.lab.short", full: "nav.lab" },
  { href: "/learn", short: "nav.learn.short", full: "nav.learn" },
  { href: "/weighing", short: "nav.weighing.short", full: "nav.weighing" },
  { href: "/calculator", short: "nav.calculator.short", full: "nav.calculator" },
  { href: "/formulas", short: "nav.formulas.short", full: "nav.formulas" },
  { href: "/practice", short: "nav.practice.short", full: "nav.practice" },
  { href: "/help", short: "nav.help.short", full: "nav.help" },
  { href: "/about", short: "nav.about.short", full: "nav.about" },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="11" fill="var(--brand)" />
      <g stroke="var(--brand-ink)" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <line x1="9" y1="15" x2="31" y2="15" />
        <line x1="20" y1="15" x2="20" y2="27" />
        <line x1="9" y1="15" x2="9" y2="23" />
        <line x1="31" y1="15" x2="31" y2="23" />
        <path d="M5 23 h8" />
        <path d="M27 23 h8" />
        <line x1="20" y1="10" x2="20" y2="15" />
      </g>
      <circle cx="25.5" cy="12" r="2.4" fill="var(--accent)" />
    </svg>
  );
}

export function SiteHeader() {
  const { lang, setLang, t, theme, setTheme } = useApp();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:text-brand-ink"
      >
        {t("site.skip")}
      </a>
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <BrandMark />
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold tracking-tight text-ink">{t("site.title")}</span>
            <span className="hidden text-[11px] text-muted sm:block">{t("site.subtitle")}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                isActive(item.href) ? "bg-brand-soft text-brand" : "text-ink-soft hover:bg-surface-2 hover:text-ink",
              )}
            >
              {t(item.short)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-2">
          <div className="flex items-center rounded-lg border border-line bg-surface p-0.5 text-[12px] font-semibold">
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "rounded-md px-2 py-1 transition-colors",
                lang === "en" ? "bg-brand text-brand-ink" : "text-muted hover:text-ink",
              )}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={cn(
                "rounded-md px-2 py-1 font-sans transition-colors",
                lang === "bn" ? "bg-brand text-brand-ink" : "text-muted hover:text-ink",
              )}
            >
              বাং
            </button>
          </div>
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={t("common.theme")}
            title={t("common.theme")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={t("nav.openMenu")}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="border-t border-line bg-surface px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href) ? "bg-brand-soft text-brand" : "text-ink-soft hover:bg-surface-2",
                )}
              >
                {t(item.full)}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export default SiteHeader;