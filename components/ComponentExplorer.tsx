"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Info, Layers, X } from "lucide-react";
import { useApp, useLab } from "@/components/AppProviders";
import { COMPONENTS, COMPONENT_MAP } from "@/data/components";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

/** List of clickable parts + the detail card for the selected part. */
export function ComponentExplorer() {
  const { t, lang } = useApp();
  const { state, dispatch } = useLab();
  const selected = state.selected ? COMPONENT_MAP[state.selected] : null;

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h3 className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-muted">
          <Layers className="h-3.5 w-3.5" />
          {t("lab.panel.components")}
        </h3>
        <p className="mb-2.5 text-[12px] leading-snug text-muted">{t("lab.componentsHint")}</p>
        <div className="flex flex-wrap gap-1.5">
          {COMPONENTS.map((component) => {
            const active = state.selected === component.id;
            return (
              <button
                key={component.id}
                type="button"
                onClick={() => dispatch({ type: "select", id: active ? null : component.id })}
                aria-pressed={active}
                className={cn(
                  "rounded-lg border px-2 py-1 text-[12px] font-medium transition-all duration-150",
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line bg-surface text-ink-soft hover:border-accent/40 hover:text-ink",
                )}
              >
                {lang === "bn" ? component.name.bn : component.name.en}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selected ? (
          <motion.article
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-accent/30 bg-accent-soft/40 p-4"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  {t("lab.partSelected")}
                </div>
                <h3 className="mt-1 text-[17px] font-semibold leading-tight text-ink">{selected.name.en}</h3>
                <p className="text-[15px] leading-snug text-ink-soft" lang="bn">
                  {selected.name.bn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dispatch({ type: "select", id: null })}
                aria-label={t("lab.clearSelection")}
                title={t("lab.clearSelection")}
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-3 space-y-3">
              {(
                [
                  { label: t("lab.partPurpose"), value: selected.purpose[lang] },
                  { label: t("lab.partHow"), value: selected.howItWorks[lang] },
                  { label: t("lab.partImportance"), value: selected.importance[lang] },
                ] as const
              ).map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">{item.label}</dt>
                  <dd className="mt-0.5 text-[13.5px] leading-relaxed text-ink-soft">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4">
              <Button variant="secondary" size="sm" onClick={() => dispatch({ type: "select", id: null })}>
                <X className="h-3.5 w-3.5" />
                {t("lab.clearSelection")}
              </Button>
            </div>
          </motion.article>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-2.5 rounded-2xl border border-dashed border-line bg-surface-2/40 p-4"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <p className="text-[13px] leading-relaxed text-muted">{t("lab.selectPrompt")}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ComponentExplorer;