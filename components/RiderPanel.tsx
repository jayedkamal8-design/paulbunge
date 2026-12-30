"use client";

import { Minus, Plus, MoveHorizontal } from "lucide-react";
import { useApp, useLab } from "@/components/AppProviders";
import { RIDER_OPTIONS } from "@/data/weights";
import { riderConstantMgPerDiv, SCALE_DIVISIONS_DEFAULT } from "@/lib/engine";
import { formatMg, gValue, trimNumber } from "@/lib/units";
import { Button } from "@/components/ui/Button";
import { Math as Tex } from "@/components/ui/Math";
import { Stat } from "@/components/ui/Stat";

/**
 * Rider controls: which rider is on the beam, where it sits on the 0–100 scale,
 * and the numbers that follow from the calculation engine.
 */
export function RiderPanel() {
  const { t } = useApp();
  const { state, balance, dispatch } = useLab();

  const divisions = SCALE_DIVISIONS_DEFAULT;
  const constant = riderConstantMgPerDiv(state.riderMassMg, divisions);
  const setReading = (value: number) => dispatch({ type: "setReading", reading: value });

  return (
    <section className="rounded-2xl border border-line bg-surface p-4 shadow-soft sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <MoveHorizontal className="h-4 w-4 text-accent" />
            {t("lab.panel.rider")}
          </h2>
          <p className="mt-0.5 text-[12px] leading-snug text-muted">{t("lab.dragHint")}</p>
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-line bg-surface-2/70 p-1">
          {RIDER_OPTIONS.map((option) => {
            const active = option.massMg === state.riderMassMg;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => dispatch({ type: "setRiderMass", massMg: option.massMg })}
                aria-pressed={active}
                className={
                  active
                    ? "rounded-lg bg-accent px-2.5 py-1.5 text-[12px] font-semibold text-accent-ink shadow-soft"
                    : "rounded-lg px-2.5 py-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
                }
              >
                {option.massMg} mg
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wide text-muted">{t("lab.reading")}</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold tabular-nums text-ink">{state.reading}</span>
            <span className="text-sm text-muted">/ {divisions} divisions</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="quiet" size="sm" onClick={() => setReading(state.reading - 10)} disabled={state.reading <= 0} aria-label="−10 divisions">
            −10
          </Button>
          <Button variant="quiet" size="sm" onClick={() => setReading(state.reading - 1)} disabled={state.reading <= 0} aria-label="−1 division">
            <Minus className="h-3.5 w-3.5" />
          </Button>
          <Button variant="quiet" size="sm" onClick={() => setReading(state.reading + 1)} disabled={state.reading >= divisions} aria-label="+1 division">
            <Plus className="h-3.5 w-3.5" />
          </Button>
          <Button variant="quiet" size="sm" onClick={() => setReading(state.reading + 10)} disabled={state.reading >= divisions} aria-label="+10 divisions">
            +10
          </Button>
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="rider-slider" className="sr-only">
          {t("lab.sliderLabel")}
        </label>
        <input
          id="rider-slider"
          type="range"
          min={0}
          max={divisions}
          step={1}
          value={state.reading}
          onChange={(event) => setReading(Number(event.target.value))}
          className="rider-range"
          style={{ ["--fill" as string]: `${state.reading}%` }}
          aria-valuetext={`${state.reading} / ${divisions}`}
        />
        <div className="mt-1 flex justify-between text-[11px] tabular-nums text-muted">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Stat
          label={t("lab.riderConstant")}
          value={`${trimNumber(constant, 4)} mg`}
          hint={`${gValue(constant, 8)} g ${t("lab.perDivision")}`}
          tone="accent"
        />
        <Stat
          label={t("lab.riderContribution")}
          value={formatMg(balance.riderContributionMg, 4)}
          hint={`${gValue(balance.riderContributionMg, 6)} g`}
        />
        <Stat label={t("lab.knownMass")} value={`${gValue(balance.weightsMassMg, 6)} g`} hint={formatMg(balance.weightsMassMg, 4)} />
        <Stat label={t("lab.leastCount")} value={`${trimNumber(constant, 4)} mg`} hint={`${gValue(constant, 8)} g`} />
      </div>

      <div className="mt-4 rounded-xl border border-line bg-surface-2/60 px-3 py-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-soft">
          <span className="flex items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted">R</span>
            <Tex tex={String.raw`R=\frac{2w}{N}=\frac{2\times ${state.riderMassMg}}{${divisions}}=${trimNumber(constant, 4)}\ \text{mg}`} />
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted">m</span>
            <Tex
              tex={String.raw`m=W+rR=${gValue(balance.weightsMassMg, 6)}+${gValue(balance.riderContributionMg, 6)}=${gValue(
                balance.knownMassMg,
                6,
              )}\ \text{g}`}
            />
          </span>
        </div>
        <p className="mt-2 text-[12px] leading-snug text-muted">{t("lab.readingNote")}</p>
      </div>
    </section>
  );
}

export default RiderPanel;