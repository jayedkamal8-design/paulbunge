"use client";

import { useApp, useLab } from "@/components/AppProviders";
import { riderConstantMgPerDiv } from "@/lib/engine";
import { formatMg, gValue, roundTo, trimNumber } from "@/lib/units";

/** Numeric readout of the current weighing: what is on each pan and how far from balance. */
export function BalanceReadout() {
  const { t } = useApp();
  const { balance, state } = useLab();

  const imbalance = roundTo(balance.imbalanceMg, 4);
  const constant = riderConstantMgPerDiv(state.riderMassMg);
  const cells = [
    { label: t("lab.leftPan"), value: state.sampleMassMg === null ? "—" : `${gValue(balance.sampleMassMg, 6)} g`, hint: state.sampleMassMg === null ? t("lab.noSample") : formatMg(balance.sampleMassMg, 3) },
    { label: t("lab.weightsOnPan"), value: `${gValue(balance.weightsMassMg, 6)} g`, hint: state.weights.length === 0 ? t("lab.noWeights") : `${state.weights.length} ×` },
    { label: t("lab.riderContribution"), value: `${gValue(balance.riderContributionMg, 6)} g`, hint: `${state.reading} div × ${trimNumber(constant, 4)} mg` },
    { label: t("lab.knownMass"), value: `${gValue(balance.knownMassMg, 6)} g`, hint: `W + rR` },
    {
      label: t("lab.imbalance"),
      value: `${imbalance > 0 ? "+" : ""}${trimNumber(imbalance / 1000, 6)} g`,
      hint: `${imbalance > 0 ? "+" : ""}${trimNumber(imbalance, 4)} mg`,
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-surface p-3 shadow-soft sm:grid-cols-3 lg:grid-cols-5">
      {cells.map((cell) => (
        <div key={cell.label} className="rounded-xl bg-surface-2/60 px-3 py-2">
          <div className="text-[10.5px] font-medium uppercase tracking-wide text-muted">{cell.label}</div>
          <div className="mt-0.5 text-[14px] font-semibold tabular-nums text-ink">{cell.value}</div>
          <div className="text-[10.5px] tabular-nums text-muted">{cell.hint}</div>
        </div>
      ))}
    </section>
  );
}

export default BalanceReadout;
