"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProviders";

export function SiteFooter() {
  const { t } = useApp();
  return (
    <footer className="mt-16 border-t border-line bg-surface/60">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold text-ink">{t("site.title")}</div>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">{t("site.footer")}</p>
        </div>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink-soft">
          <Link className="hover:text-brand" href="/learn">
            {t("nav.learn")}
          </Link>
          <Link className="hover:text-brand" href="/formulas">
            {t("nav.formulas")}
          </Link>
          <Link className="hover:text-brand" href="/help">
            {t("nav.help")}
          </Link>
          <Link className="hover:text-brand" href="/about">
            {t("nav.about")}
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default SiteFooter;
