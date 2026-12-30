"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Box, Check, PackageOpen } from "lucide-react";
import { useApp, useLab } from "@/components/AppProviders";
import { WEIGHT_BOX, remainingCount } from "@/data/weights";
import { formatMg, gValue } from "@/lib/units";
import { cn } from "@/lib/cn";

/**
 * The virtual weight box. Every piece in the box can be placed on the right pan
 * once for each copy that exists (the 5 : 2 : 2 : 1 series), and placed pieces
 * can be taken off again.
 */
export function WeightBox() {
  const { t, lang } = useApp();
  const { state, dispatch } = useLab();

  const totalPlaced = useMemo(
    () => state.weights.reduce((sum, piece) => sum + piece.valueMg, 0),
    [state.weights],
  );

  const groups = useMemo(
    () => [
      { key: "gram", title: t("lab.weightBoxGram"), defs: WEIGHT_BOX.filter((def) => def.group === "gram") },
      { key: "milligram", title: t("lab.weightBoxMilli"), defs: WEIGHT_BOX.filter((def) => def.group === "milligram") },
    ],
    [t],
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-line bg-surface-2/60 px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted">{t("lab.totalPlaced")}</span>
          <span className="text-sm font-semibold tabular-nums text-ink">{gValue(totalPlaced, 6)} g</span>
        </div>
        <p className="mt-1 text-[12px] leading-snug text-muted">{t("lab.weightBoxHint")}</p>
      </div>

      {groups.map((group) => (
        <div key={group.key}>
          <h3 className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-muted">
            <Box className="h-3.5 w-3.5" />
            {group.title}
          </h3>
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
            {group.defs.map((def) => {
              const remaining = remainingCount(def, state.weights);
              const placed = def.count - remaining;
              const disabled = remaining <= 0;
              return (
                <button
                  key={def.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => dispatch({ type: "placeWeight", defId: def.id })}
                  aria-label={`${lang === "bn" ? def.labelBn : def.labelEn} — ${remaining} ${t("lab.weightBoxRemaining")}`}
                  title={disabled ? undefined : `${t("lab.placeWeight")} ${def.labelEn}`}
                  className={cn(
                    "group relative flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-all duration-150",
                    disabled
                      ? "cursor-not-allowed border-line bg-surface-2/40 text-muted/60"
                      : "border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-soft active:translate-y-0",
                  )}
                >
                  <span className="flex h-7 w-10 items-center justify-center rounded-md bg-gradient-to-b from-brass to-brass-2 text-[10px] font-semibold text-white shadow-inner">
                    {def.valueMg >= 1000 ? `${def.valueMg / 1000} g` : `${def.valueMg} mg`}
                  </span>
                  <span className="text-[12px] font-semibold tabular-nums">{lang === "bn" ? def.labelBn : def.labelEn}</span>
                  <span className="text-[10px] tabular-nums text-muted">
                    {placed > 0 ? `${placed}/${def.count}` : `×${def.count}`}
                  </span>
                  {placed > 0 ? (
                    <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-ink">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div>
        <h3 className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-muted">
          <PackageOpen className="h-3.5 w-3.5" />
          {t("lab.weightsOnPan")} ({state.weights.length})
        </h3>
        {state.weights.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line px-3 py-4 text-center text-[12px] text-muted">
            {t("lab.weightBoxEmpty")}
          </p>
        ) : (
          <ul className="flex flex-wrap gap-1.5">
            {state.weights.map((piece) => (
              <motion.li key={piece.key} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "removeWeight", key: piece.key })}
                  title={`${t("lab.removeWeight")} ${formatMg(piece.valueMg)}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brass-2/40 bg-brass/15 px-2.5 py-1 text-[12px] font-semibold text-ink transition-colors hover:border-danger/50 hover:bg-danger-soft hover:text-danger"
                >
                  {formatMg(piece.valueMg, 3)}
                  <span aria-hidden="true" className="text-[13px] leading-none">
                    ×
                  </span>
                  <span className="sr-only">{t("lab.removeWeight")}</span>
                </button>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default WeightBox;