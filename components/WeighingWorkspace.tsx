"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Circle, FlaskConical, RotateCcw, Sparkles, Target, Trophy } from "lucide-react";
import { useApp, useLab } from "@/components/AppProviders";
import { BalanceReadout } from "@/components/BalanceReadout";
import { BalanceStage } from "@/components/BalanceStage";
import { RiderPanel } from "@/components/RiderPanel";
import { WeightBox } from "@/components/WeightBox";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { Math as Tex } from "@/components/ui/Math";
import { Tabs } from "@/components/ui/Tabs";
import { WEIGHT_BOX } from "@/data/weights";
import { calculateBalance, describeSteps, riderConstantMgPerDiv } from "@/lib/engine";
import { generateExperimentTarget, solveForTarget } from "@/lib/simulation";
import { gValue, parseNumber, roundTo, trimNumber } from "@/lib/units";
import type { Bilingual } from "@/types";

const SAMPLE_NAMES: Bilingual[] = [
  { en: "Unknown inorganic salt (Sample A)", bn: "অজানা অজৈব লবণ (নমুনা ক)" },
  { en: "Potassium dichromate sample", bn: "পটাশিয়াম ডাইক্রোমেট নমুনা" },
  { en: "Oxalic acid dihydrate sample", bn: "অক্সালিক অ্যাসিড ডাইহাইড্রেট নমুনা" },
  { en: "Anhydrous sodium carbonate sample", bn: "জলশূন্য সোডিয়াম কার্বোনেট নমুনা" },
  { en: "Copper(II) sulphate pentahydrate sample", bn: "কপার(II) সালফেট পেন্টাহাইড্রেট নমুনা" },
];

function sampleNameForSeed(seed: number): Bilingual {
  return SAMPLE_NAMES[seed % SAMPLE_NAMES.length] ?? SAMPLE_NAMES[0];
}

/** Kept outside the components so no impure call happens during render. */
function randomSeed(): number {
  return Math.floor(Math.random() * 1_000_000) + 1;
}

/* -------------------------------------------------------------------------- */
/* Setup screen                                                               */
/* -------------------------------------------------------------------------- */

function ExperimentSetup() {
  const { t } = useApp();
  const { state, dispatch } = useLab();
  const [custom, setCustom] = useState("");
  const [error, setError] = useState<string | null>(null);

  const constantMg = riderConstantMgPerDiv(state.riderMassMg);

  const startRandom = () => {
    const seed = randomSeed();
    const target = generateExperimentTarget(seed);
    dispatch({ type: "startExperiment", targetMassMg: target.targetMassMg, seed, label: sampleNameForSeed(seed) });
  };

  const startCustom = (event: React.FormEvent) => {
    event.preventDefault();
    const grams = parseNumber(custom);
    if (!Number.isFinite(grams) || grams < 2 || grams > 50) {
      setError(t("weighing.customInvalid", { mg: state.riderMassMg, constant: gValue(constantMg, 8) }));
      return;
    }
    const targetMassMg = Math.round(grams * 1000);
    const solution = solveForTarget(targetMassMg, state.riderMassMg, WEIGHT_BOX);
    if (!solution.ok) {
      setError(t("weighing.customInvalid", { mg: state.riderMassMg, constant: gValue(constantMg, 8) }));
      return;
    }
    setError(null);
    const seed = randomSeed();
    dispatch({ type: "startExperiment", targetMassMg, seed, label: { en: "Custom sample", bn: "নিজের দেওয়া নমুনা" } });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader eyebrow={t("nav.weighing")} title={t("weighing.title")} subtitle={t("weighing.subtitle")} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <FlaskConical className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-[17px] font-semibold text-ink">{t("weighing.title")}</h2>
              <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{t("weighing.startHint")}</p>
            </div>
          </div>

          <ol className="mt-5 space-y-2.5">
            {(
              [
                "weighing.step.level",
                "weighing.step.zero",
                "weighing.step.sample",
                "weighing.step.weights",
                "weighing.step.balance",
                "weighing.step.read",
                "weighing.step.calculate",
              ] as const
            ).map((key, index) => (
              <li key={key} className="flex items-start gap-3 text-[14px] leading-snug text-ink-soft">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-2 text-[11px] font-semibold text-muted">
                  {index + 1}
                </span>
                {t(key)}
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={startRandom}>
              <Sparkles className="h-4 w-4" />
              {t("weighing.start")}
            </Button>
            <span className="text-[12px] text-muted">{t("weighing.limitNote")}</span>
          </div>

          <form onSubmit={startCustom} className="mt-6 rounded-xl border border-line bg-surface-2/60 p-4">
            <label htmlFor="custom-mass" className="text-[12px] font-semibold uppercase tracking-wide text-muted">
              {t("weighing.useCustom")}
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                id="custom-mass"
                inputMode="decimal"
                placeholder={t("weighing.customPlaceholder")}
                value={custom}
                onChange={(event) => setCustom(event.target.value)}
                className="h-10 w-36 rounded-xl border border-line bg-surface px-3 text-sm tabular-nums text-ink outline-none focus:border-accent"
              />
              <Button type="submit" variant="secondary">
                {t("weighing.start")}
              </Button>
            </div>
            <p className="mt-2 text-[12px] leading-snug text-muted">
              {t("weighing.customInvalid", { mg: state.riderMassMg, constant: gValue(constantMg, 8) })}
            </p>
            {error ? <p className="mt-2 text-[12px] font-medium text-danger">{error}</p> : null}
          </form>
        </div>

        <aside className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Target className="h-4 w-4 text-accent" />
            {t("lab.panel.weightBox")}
          </h3>
          <div className="mt-3">
            <WeightBox />
          </div>
        </aside>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Running experiment                                                         */
/* -------------------------------------------------------------------------- */

function StepsCard() {
  const { t } = useApp();
  const { state, balance } = useLab();
  const { experiment } = state;

  const levelled = Math.abs(state.levelOffset) <= 0.02;
  const steps: { key: Parameters<typeof t>[0]; done: boolean }[] = [
    { key: "weighing.step.level", done: levelled },
    { key: "weighing.step.zero", done: experiment.zeroed },
    { key: "weighing.step.sample", done: experiment.samplePlaced },
    { key: "weighing.step.weights", done: state.weights.length > 0 || state.reading > 0 },
    { key: "weighing.step.balance", done: experiment.equilibriumReached },
    { key: "weighing.step.read", done: experiment.equilibriumReached && !state.arrested },
    { key: "weighing.step.calculate", done: experiment.finished },
  ];
  const currentIndex = steps.findIndex((step) => !step.done);

  return (
    <section className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
        <Sparkles className="h-4 w-4 text-accent" />
        {t("weighing.stepsTitle")}
      </h2>
      <ol className="mt-3 space-y-2">
        {steps.map((step, index) => {
          const isCurrent = index === currentIndex;
          return (
            <li
              key={step.key}
              className={
                step.done
                  ? "flex items-start gap-2.5 rounded-xl bg-ok-soft/60 px-3 py-2 text-[13px] leading-snug text-ok"
                  : isCurrent
                    ? "flex items-start gap-2.5 rounded-xl border border-accent/40 bg-accent-soft/50 px-3 py-2 text-[13px] font-medium leading-snug text-ink"
                    : "flex items-start gap-2.5 rounded-xl px-3 py-2 text-[13px] leading-snug text-muted"
              }
            >
              <span className="mt-0.5 shrink-0">
                {step.done ? <Check className="h-4 w-4" /> : isCurrent ? <Circle className="h-3 w-3 fill-current" /> : <Circle className="h-3 w-3" />}
              </span>
              <span className="flex-1">{t(step.key)}</span>
              {isCurrent ? <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-accent">{t("weighing.stepCurrent")}</span> : null}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 rounded-xl bg-surface-2/70 px-3 py-2 text-[12px] leading-snug text-muted">
        {state.arrested ? t("lab.arrestHint") : t("weighing.limitNote")}
      </p>
      {balance.isWithinLeastCount && !balance.isBalanced && !state.arrested ? (
        <p className="mt-2 rounded-xl bg-accent-soft px-3 py-2 text-[12px] font-medium leading-snug text-accent">
          {t("status.nearBalanced", { mg: roundTo(Math.abs(balance.imbalanceMg), 3) })}
        </p>
      ) : null}
    </section>
  );
}

function LevelControl() {
  const { t } = useApp();
  const { state, dispatch } = useLab();
  const levelled = Math.abs(state.levelOffset) <= 0.02;

  return (
    <div className="flex w-full flex-wrap items-center gap-3 rounded-xl border border-line bg-surface-2/60 px-3 py-2.5">
      <span className="text-[12px] font-medium text-muted">{t("weighing.levelSliderLabel")}</span>
      <input
        type="range"
        min={-1}
        max={1}
        step={0.01}
        value={state.levelOffset}
        onChange={(event) => dispatch({ type: "setLevel", offset: Number(event.target.value) })}
        className="rider-range min-w-[140px] flex-1"
        aria-label={t("weighing.levelSlider")}
        aria-valuetext={levelled ? t("weighing.levelled") : t("weighing.notLevelled")}
      />
      <Chip tone={levelled ? "ok" : "warn"}>{levelled ? t("weighing.levelled") : t("weighing.notLevelled")}</Chip>
    </div>
  );
}

function ResultCard() {
  const { t } = useApp();
  const { state, balance, dispatch } = useLab();
  const { experiment } = state;

  const result = useMemo(
    () =>
      calculateBalance({
        riderMassMg: state.riderMassMg,
        scaleDivisions: 100,
        reading: state.reading,
        weightsMg: balance.weightsMassMg,
      }),
    [state.riderMassMg, state.reading, balance.weightsMassMg],
  );

  const steps = describeSteps(result);
  const trueMass = experiment.targetMassMg ?? 0;
  const diff = roundTo(result.unknownMassMg - trueMass, 4);
  const exact = Math.abs(diff) < 1e-6;

  return (
    <section className="rounded-2xl border border-ok/30 bg-ok-soft/40 p-4 shadow-soft sm:p-5">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-ok">
        <Trophy className="h-4 w-4" />
        {t("weighing.reviewTitle")}
      </h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface p-3">
          <div className="text-[11px] font-medium uppercase tracking-wide text-muted">{t("weighing.yourResult")}</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-ink">{gValue(result.unknownMassMg, 6)} g</div>
          <div className="text-[12px] tabular-nums text-muted">{trimNumber(result.unknownMassMg, 4)} mg</div>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3">
          <div className="text-[11px] font-medium uppercase tracking-wide text-muted">{t("weighing.trueMass")}</div>
          <div className="mt-1 text-2xl font-semibold tabular-nums text-ink">{gValue(trueMass, 6)} g</div>
          <div className="mt-1">
            <Chip tone={exact ? "ok" : "warn"}>{exact ? t("weighing.exact") : t("weighing.close", { mg: trimNumber(Math.abs(diff), 4) })}</Chip>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-line bg-surface p-3">
        <h3 className="text-[12px] font-semibold uppercase tracking-wide text-muted">{t("weighing.reviewSteps")}</h3>
        <div className="mt-2 space-y-2 text-[13px] text-ink-soft">
          <p>{t("weighing.givenLine", { w: gValue(result.knownMassMg, 6), r: state.reading, mg: state.riderMassMg })}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">R</span>
              <Tex tex={steps.riderConstantExpr} />
              <span className="font-semibold text-ink">= {steps.riderConstantValue}</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">rR</span>
              <Tex tex={steps.riderContributionExpr} />
              <span className="font-semibold text-ink">= {steps.riderContributionValue}</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">m</span>
              <Tex tex={steps.unknownExpr} />
              <span className="font-semibold text-ink">= {steps.unknownG}</span>
            </span>
          </div>
          <p className="text-[12px] leading-snug text-muted">{t("weighing.reviewExplain")}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          onClick={() => {
            const seed = randomSeed();
            const target = generateExperimentTarget(seed);
            dispatch({ type: "startExperiment", targetMassMg: target.targetMassMg, seed, label: sampleNameForSeed(seed) });
          }}
        >
          <RotateCcw className="h-4 w-4" />
          {t("weighing.newSample")}
        </Button>
        <ConfirmButton
          variant="secondary"
          confirmLabel={t("common.reset")}
          cancelLabel={t("common.close")}
          onConfirm={() => dispatch({ type: "resetBalance" })}
        >
          {t("lab.resetBalance")}
        </ConfirmButton>
      </div>
    </section>
  );
}

function ExperimentRunning() {
  const { t } = useApp();
  const { state, balance, dispatch } = useLab();
  const [tab, setTab] = useState<"steps" | "box">("steps");
  const { experiment } = state;

  const canFinish = experiment.samplePlaced && !state.arrested && balance.isBalanced && !experiment.finished;
  const sampleLabel = experiment.targetLabel ?? state.sampleLabel;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={t("nav.weighing")}
        title={t("weighing.title")}
        subtitle={sampleLabel ? `${t("weighing.sampleName")}: ${sampleLabel.en} / ${sampleLabel.bn}` : t("weighing.subtitle")}
        actions={
          <>
            <Chip tone="brand" icon={<FlaskConical className="h-3.5 w-3.5" />}>
              {t("weighing.sampleHidden")}
            </Chip>
            <ConfirmButton
              variant="secondary"
              size="md"
              confirmLabel={t("weighing.restart")}
              cancelLabel={t("common.close")}
              onConfirm={() => dispatch({ type: "resetBalance" })}
            >
              {t("weighing.restart")}
            </ConfirmButton>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex flex-col gap-4">
          <BalanceStage title={t("lab.balanceCard")} subtitle={t("weighing.subtitle")}>
            <LevelControl />
          </BalanceStage>
          <BalanceReadout />
          <RiderPanel />
        </div>

        <aside className="flex flex-col gap-3 xl:sticky xl:top-24 xl:self-start">
          {!experiment.samplePlaced ? (
            <section className="rounded-2xl border border-accent/30 bg-accent-soft/40 p-4 shadow-soft">
              <h2 className="text-sm font-semibold text-ink">{t("weighing.step.sample")}</h2>
              <p className="mt-1 text-[12.5px] leading-snug text-muted">{t("weighing.placeSampleHint")}</p>
              <div className="mt-3">
                <Button
                  onClick={() => dispatch({ type: "placeSample" })}
                  disabled={state.sampleMassMg !== null}
                >
                  <FlaskConical className="h-4 w-4" />
                  {t("weighing.placeSample")}
                </Button>
              </div>
            </section>
          ) : (
            <section className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
              <h2 className="text-sm font-semibold text-ink">{t("weighing.sampleReady")}</h2>
              <p className="mt-1 text-[12.5px] leading-snug text-muted">{t("weighing.limitNote")}</p>
            </section>
          )}

          <Tabs
            items={[
              { id: "steps", label: t("weighing.stepsTitle"), icon: <Target className="h-3.5 w-3.5" /> },
              { id: "box", label: t("lab.panel.weightBox"), icon: <FlaskConical className="h-3.5 w-3.5" /> },
            ]}
            active={tab}
            onChange={(id) => setTab(id as "steps" | "box")}
          />

          <div className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
            {tab === "steps" ? (
              <div className="flex flex-col gap-3">
                <StepsCard />
                <Button onClick={() => dispatch({ type: "finishExperiment" })} disabled={!canFinish} size="lg">
                  <Trophy className="h-4 w-4" />
                  {t("weighing.finish")}
                </Button>
                {!canFinish && !experiment.finished ? (
                  <p className="text-[12px] leading-snug text-muted">{t("weighing.finishDisabled")}</p>
                ) : null}
              </div>
            ) : (
              <WeightBox />
            )}
          </div>

          <AnimatePresence>
            {experiment.finished ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <ResultCard />
              </motion.div>
            ) : null}
          </AnimatePresence>

          {experiment.finished ? (
            <p className="flex items-center gap-2 rounded-xl bg-surface-2/70 px-3 py-2 text-[12.5px] text-muted">
              <ArrowRight className="h-3.5 w-3.5" />
              {t("weighing.completed")}
            </p>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

export function WeighingWorkspace() {
  const { state } = useLab();
  if (!state.experiment.active) {
    return <ExperimentSetup />;
  }
  return <ExperimentRunning />;
}

export default WeighingWorkspace;