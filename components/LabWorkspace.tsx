"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Boxes, FlaskConical } from "lucide-react";
import { useApp, useLab } from "@/components/AppProviders";
import { BalanceReadout } from "@/components/BalanceReadout";
import { BalanceStage } from "@/components/BalanceStage";
import { ComponentExplorer } from "@/components/ComponentExplorer";
import { RiderPanel } from "@/components/RiderPanel";
import { WeightBox } from "@/components/WeightBox";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Tabs } from "@/components/ui/Tabs";
import { gValue, parseNumber } from "@/lib/units";

function SampleControl() {
  const { t } = useApp();
  const { state, dispatch } = useLab();
  const [value, setValue] = useState("10");
  const [error, setError] = useState(false);

  if (state.experiment.active) {
    return (
      <Link
        href="/weighing"
        className="inline-flex items-center gap-2 rounded-xl border border-accent/30 bg-accent-soft px-3 py-2 text-[12.5px] font-medium text-accent transition-colors hover:bg-accent-soft/70"
      >
        {t("lab.experimentRunning")}
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    );
  }

  if (state.sampleMassMg !== null) {
    return (
      <div className="flex items-center gap-2">
        <Chip tone="accent" icon={<FlaskConical className="h-3.5 w-3.5" />}>
          {t("lab.leftPan")}: {gValue(state.sampleMassMg, 6)} g
        </Chip>
        <Button variant="ghost" size="sm" onClick={() => dispatch({ type: "setDemoSample", massMg: null })}>
          {t("lab.removeSample")}
        </Button>
      </div>
    );
  }

  const place = (event: React.FormEvent) => {
    event.preventDefault();
    const grams = parseNumber(value);
    if (!Number.isFinite(grams) || grams < 0.1 || grams > 100) {
      setError(true);
      return;
    }
    setError(false);
    dispatch({ type: "setDemoSample", massMg: Math.round(grams * 1000) });
  };

  return (
    <form onSubmit={place} className="flex flex-wrap items-center gap-2">
      <label htmlFor="demo-sample-mass" className="text-[12px] font-medium text-muted">
        {t("lab.sampleMassInput")}
      </label>
      <input
        id="demo-sample-mass"
        inputMode="decimal"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="h-8 w-24 rounded-lg border border-line bg-surface px-2 text-[13px] tabular-nums text-ink outline-none focus:border-accent"
      />
      <Button type="submit" variant="secondary" size="sm">
        {t("lab.placeSample")}
      </Button>
      {error ? <span className="text-[12px] text-danger">{t("lab.sampleInputInvalid")}</span> : null}
    </form>
  );
}

export function LabWorkspace() {
  const { t } = useApp();
  const [tab, setTab] = useState<"parts" | "box">("parts");

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <PageHeader
        eyebrow={t("nav.lab")}
        title={t("lab.title")}
        subtitle={t("lab.subtitle")}
        actions={
          <Link href="/weighing">
            <Button size="md">
              {t("nav.weighing")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex flex-col gap-4">
          <BalanceStage title={t("lab.balanceCard")} subtitle={t("lab.dragHint")}>
            <SampleControl />
          </BalanceStage>
          <BalanceReadout />
          <RiderPanel />
        </div>

        <aside className="flex flex-col gap-3 xl:sticky xl:top-24 xl:self-start">
          <Tabs
            items={[
              { id: "parts", label: t("lab.panel.components"), icon: <Boxes className="h-3.5 w-3.5" /> },
              { id: "box", label: t("lab.panel.weightBox"), icon: <FlaskConical className="h-3.5 w-3.5" /> },
            ]}
            active={tab}
            onChange={(id) => setTab(id as "parts" | "box")}
          />
          <div className="rounded-2xl border border-line bg-surface p-4 shadow-soft">
            {tab === "parts" ? <ComponentExplorer /> : <WeightBox />}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default LabWorkspace;