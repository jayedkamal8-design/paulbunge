"use client";

import { useMemo, useState } from "react";
import { Calculator, Eraser, FlaskConical, RotateCcw, Sparkles } from "lucide-react";
import { useApp, useLab } from "@/components/AppProviders";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Math as Tex } from "@/components/ui/Math";
import { Stat } from "@/components/ui/Stat";
import { RIDER_OPTIONS } from "@/data/weights";
import {
  CALC_ERROR_MESSAGES,
  calculateBalance,
  describeSteps,
  toCalcInput,
  validateCalcInput,
  type RawCalcInput,
} from "@/lib/engine";
import { gValue, trimNumber } from "@/lib/units";
import type { CalcField } from "@/types";
import { cn } from "@/lib/cn";

const TEXTBOOK_EXAMPLE: RawCalcInput = {
  riderMassMg: "10",
  scaleDivisions: "100",
  reading: "35",
  weightsG: "28.26",
};

function Field({
  id,
  label,
  suffix,
  value,
  onChange,
  error,
  hint,
}: {
  id: string;
  label: string;
  suffix?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[12px] font-semibold uppercase tracking-wide text-muted">
        {label}
      </label>
      <div className="mt-1.5 flex items-center gap-2">
        <input
          id={id}
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={cn(
            "h-10 w-full rounded-xl border bg-surface px-3 text-sm font-medium tabular-nums text-ink outline-none transition-colors focus:border-accent",
            error ? "border-danger" : "border-line",
          )}
        />
        {suffix ? <span className="shrink-0 text-[12px] text-muted">{suffix}</span> : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-[12px] font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-[12px] leading-snug text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function CalculationLab() {
  const { t, lang } = useApp();
  const { state, balance } = useLab();
  const [form, setForm] = useState<RawCalcInput>(TEXTBOOK_EXAMPLE);

  const validation = useMemo(() => validateCalcInput(form), [form]);
  const input = useMemo(() => toCalcInput(form), [form]);
  const result = useMemo(() => (input ? calculateBalance(input) : null), [input]);
  const steps = useMemo(() => (result ? describeSteps(result) : null), [result]);

  const update = (field: keyof RawCalcInput, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const errorFor = (field: CalcField): string | undefined => {
    const code = validation.errors[field];
    return code ? CALC_ERROR_MESSAGES[code][lang] : undefined;
  };

  const useBalanceValues = () => {
    setForm({
      riderMassMg: String(state.riderMassMg),
      scaleDivisions: "100",
      reading: String(state.reading),
      weightsG: gValue(balance.weightsMassMg, 6),
    });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={t("nav.calculator")}
        title={t("calc.title")}
        subtitle={t("calc.subtitle")}
        actions={
          <>
            <Button variant="secondary" onClick={useBalanceValues}>
              <FlaskConical className="h-4 w-4" />
              {t("calc.useBalance")}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setForm(TEXTBOOK_EXAMPLE);
              }}
            >
              <RotateCcw className="h-4 w-4" />
              {t("calc.preset10")}
            </Button>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Calculator className="h-4 w-4 text-accent" />
            {t("calc.given")}
          </h2>

          <div className="mt-4 space-y-4">
            <div>
              <Field
                id="calc-rider-mass"
                label={t("calc.riderMass")}
                suffix="mg"
                value={form.riderMassMg}
                onChange={(value) => update("riderMassMg", value)}
                error={errorFor("riderMassMg")}
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {RIDER_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update("riderMassMg", String(option.massMg))}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors",
                      form.riderMassMg === String(option.massMg)
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-line bg-surface text-ink-soft hover:border-accent/40",
                    )}
                  >
                    {option.massMg} mg
                  </button>
                ))}
              </div>
            </div>

            <Field
              id="calc-divisions"
              label={t("calc.divisions")}
              value={form.scaleDivisions}
              onChange={(value) => update("scaleDivisions", value)}
              error={errorFor("scaleDivisions")}
              hint={t("calc.divisionsHint")}
            />

            <Field
              id="calc-reading"
              label={t("calc.reading")}
              value={form.reading}
              onChange={(value) => update("reading", value)}
              error={errorFor("reading")}
            />

            <Field
              id="calc-weights"
              label={t("calc.weights")}
              suffix="g"
              value={form.weightsG}
              onChange={(value) => update("weightsG", value)}
              error={errorFor("weightsMg")}
              hint={t("calc.weightsHint")}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setForm(TEXTBOOK_EXAMPLE)}>
              <Sparkles className="h-3.5 w-3.5" />
              {t("calc.preset10")}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setForm({ riderMassMg: "", scaleDivisions: "100", reading: "", weightsG: "" })}
            >
              <Eraser className="h-3.5 w-3.5" />
              {t("calc.clear")}
            </Button>
          </div>

          <p className="mt-4 rounded-xl bg-surface-2/70 px-3 py-2.5 text-[12px] leading-relaxed text-muted">
            {t("calc.formulaNote")}
          </p>
        </section>

        <section className="flex flex-col gap-4">
          {result && steps ? (
            <>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <Stat label={t("calc.riderConstant")} value={`${trimNumber(result.riderConstantMgPerDiv, 4)} mg`} hint={`${gValue(result.riderConstantMgPerDiv, 8)} g`} tone="accent" />
                <Stat label={t("calc.riderContribution")} value={`${trimNumber(result.riderContributionMg, 4)} mg`} hint={`${gValue(result.riderContributionMg, 6)} g`} />
                <Stat label={t("calc.knownMass")} value={`${gValue(result.knownMassMg, 6)} g`} hint={`${trimNumber(result.knownMassMg, 4)} mg`} />
                <Stat label={t("calc.leastCount")} value={`${trimNumber(result.leastCountMg, 4)} mg`} hint={`${gValue(result.leastCountMg, 8)} g`} />
                <Stat label={t("calc.maxCapacity")} value={`${trimNumber(result.maxRiderCapacityMg, 4)} mg`} hint={`${gValue(result.maxRiderCapacityMg, 6)} g`} />
                <Stat label={t("calc.unknownMass")} value={`${gValue(result.unknownMassMg, 6)} g`} hint={`${trimNumber(result.unknownMassMg, 4)} mg`} tone="ok" />
              </div>

              <article className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
                <h2 className="text-sm font-semibold text-ink">{t("calc.answer")}</h2>

                <div className="mt-4 space-y-5">
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{t("calc.given")}</h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-ink-soft">
                      <Tex tex={String.raw`w = ${trimNumber(result.riderMassMg, 3)}\ \text{mg}`} />
                      <Tex tex={String.raw`N = ${trimNumber(result.scaleDivisions, 0)}`} />
                      <Tex tex={String.raw`r = ${trimNumber(result.reading, 0)}`} />
                      <Tex tex={String.raw`W = ${gValue(result.knownMassMg, 6)}\ \text{g}`} />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{t("calc.formula")}</h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-ink-soft">
                      <Tex tex={String.raw`R = \frac{2w}{N}`} />
                      <Tex tex={String.raw`m = W + rR = W + \frac{2wr}{N}`} />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{t("calc.substitution")}</h3>
                    <div className="mt-1.5 space-y-2 text-[14px] text-ink-soft">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">R</span>
                        <Tex tex={steps.riderConstantExpr} />
                        <span className="font-semibold text-ink">= {steps.riderConstantValue}</span>
                        <span className="text-muted">= {steps.riderConstantG}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">rR</span>
                        <Tex tex={steps.riderContributionExpr} />
                        <span className="font-semibold text-ink">= {steps.riderContributionValue}</span>
                        <span className="text-muted">= {gValue(result.riderContributionMg, 6)} g</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{t("calc.calculation")}</h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[14px] text-ink-soft">
                      <Tex tex={steps.unknownExpr} />
                      <span className="font-semibold text-ink">= {steps.unknownG}</span>
                    </div>
                    <p className="mt-1 text-[12px] text-muted">
                      {t("calc.answerInMg")}: {steps.unknownMg} · {t("calc.leastCountLabel")}: {steps.leastCountG}
                    </p>
                  </div>

                  <div className="rounded-xl border border-ok/30 bg-ok-soft/60 px-4 py-3">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ok">{t("calc.answer")}</div>
                    <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-2xl font-semibold tabular-nums text-ink">{steps.unknownG}</span>
                      <span className="text-sm tabular-nums text-muted">= {steps.unknownMg}</span>
                    </div>
                  </div>
                </div>
              </article>
            </>
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-surface/60 p-8 text-center">
              <Calculator className="h-8 w-8 text-muted" />
              <p className="max-w-md text-[14px] leading-relaxed text-muted">{t("calc.emptyState")}</p>
              {Object.keys(validation.errors).length > 0 ? (
                <Chip tone="danger">{t("calc.fixErrors")}</Chip>
              ) : null}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default CalculationLab;