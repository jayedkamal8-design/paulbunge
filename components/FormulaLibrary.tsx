"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { PageHeader } from "@/components/PageHeader";
import { Math as Tex } from "@/components/ui/Math";
import { FORMULAS, type FormulaEntry } from "@/data/formulas";
import { cn } from "@/lib/cn";

function matches(entry: FormulaEntry, query: string, lang: "en" | "bn"): boolean {
  const needle = query.trim().toLowerCase();
  if (needle === "") return true;
  const haystack = [
    entry.name.en,
    entry.name.bn,
    entry.expression,
    entry.whenUsed.en,
    entry.whenUsed.bn,
    ...entry.symbols.map((symbol) => `${symbol.symbol} ${symbol.meaning.en} ${symbol.meaning.bn} ${symbol.unit}`),
    ...(lang === "bn" ? [entry.name.bn] : []),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

function FormulaCard({ entry, index }: { entry: FormulaEntry; index: number }) {
  const { t, lang } = useApp();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(entry.expression);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-soft transition-shadow hover:shadow-card">
      <header className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="mt-1 text-[17px] font-semibold leading-tight text-ink">{entry.name[lang]}</h2>
          <p className="text-[13px] text-muted">{lang === "bn" ? entry.name.en : entry.name.bn}</p>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[12px] font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-ink"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? t("formulas.copied") : t("formulas.copy")}
        </button>
      </header>

      <div className="mt-3 overflow-x-auto rounded-xl bg-surface-2/70 px-4 py-3 text-center">
        <Tex block tex={entry.expression} />
        {entry.alternate ? (
          <div className="mt-2 border-t border-line pt-2">
            <span className="text-[11px] uppercase tracking-wide text-muted">{entry.alternate.label[lang]}</span>
            <div className="mt-1">
              <Tex block tex={entry.alternate.expression} />
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{t("formulas.symbols")}</h3>
        <dl className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {entry.symbols.map((symbol) => (
            <div key={symbol.symbol} className="flex items-start gap-2 rounded-lg bg-surface-2/60 px-2.5 py-2">
              <dt className="min-w-[46px] shrink-0 font-mono text-[13px] font-semibold text-ink">{symbol.symbol}</dt>
              <dd className="flex-1 text-[12.5px] leading-snug text-ink-soft">
                {symbol.meaning[lang]}
                <span className="ml-1 text-[11px] text-muted">[{symbol.unit}]</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-4">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{t("formulas.whenUsed")}</h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">{entry.whenUsed[lang]}</p>
      </div>

      <div className="mt-4 rounded-xl border border-line bg-surface-2/40 p-3.5">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{t("formulas.example")}</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{entry.example.statement[lang]}</p>
        <ol className="mt-2 space-y-1.5">
          {entry.example.steps.map((step, stepIndex) => (
            <li key={stepIndex} className="flex gap-2 text-[13px] leading-relaxed text-ink-soft">
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[10px] font-semibold text-accent">
                {stepIndex + 1}
              </span>
              <span>{step[lang]}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2.5 rounded-lg bg-ok-soft/70 px-3 py-2 text-[13px] font-semibold text-ok">{entry.example.answer[lang]}</p>
      </div>
    </article>
  );
}

export function FormulaLibrary() {
  const { t, lang } = useApp();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => FORMULAS.filter((entry) => matches(entry, query, lang)), [query, lang]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={t("nav.formulas")}
        title={t("formulas.title")}
        subtitle={t("formulas.subtitle")}
        actions={<span className="rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-muted">{t("formulas.count", { n: filtered.length })}</span>}
      />

      <div className="relative mb-5 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("formulas.search")}
          aria-label={t("formulas.search")}
          className="h-11 w-full rounded-xl border border-line bg-surface pl-9 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-accent"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line bg-surface/60 p-8 text-center text-[14px] text-muted">
          {t("formulas.noResults")}
        </p>
      ) : (
        <div className={cn("grid gap-4", filtered.length > 1 ? "lg:grid-cols-2" : "grid-cols-1")}>
          {filtered.map((entry) => (
            <FormulaCard key={entry.id} entry={entry} index={FORMULAS.indexOf(entry)} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FormulaLibrary;