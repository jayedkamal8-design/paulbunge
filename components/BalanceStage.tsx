"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GlassWater, Lock, LockOpen, RotateCcw, TriangleAlert } from "lucide-react";
import { useApp, useLab } from "@/components/AppProviders";
import { BalanceSVG } from "@/components/BalanceSVG";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { describeStatus } from "@/lib/status";

/**
 * The balance illustration with its status chip and the three main controls
 * (glass case, arrestment handle, reset). Used by the Interactive Lab and by the
 * virtual weighing experiment.
 */
export function BalanceStage({
  title,
  subtitle,
  children,
  hideReset = false,
}: {
  title: string;
  subtitle?: string;
  /** Extra controls rendered next to the built-in ones. */
  children?: ReactNode;
  hideReset?: boolean;
}) {
  const { t, lang } = useApp();
  const { state, balance, dispatch } = useLab();
  const status = describeStatus(balance);
  const statusText = status.mg === undefined ? t(status.key) : t(status.key, { mg: status.mg });

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-sm font-semibold text-ink">{title}</h2>
          {subtitle ? <p className="mt-0.5 text-[12px] leading-snug text-muted">{subtitle}</p> : null}
        </div>
        <Chip
          tone={status.tone}
          icon={status.tone === "warn" || status.tone === "danger" ? <TriangleAlert className="h-3.5 w-3.5" /> : undefined}
          className="max-w-full whitespace-normal text-left leading-snug"
        >
          {statusText}
        </Chip>
      </header>

      <div
        className="px-1 pb-1 pt-2 sm:px-3"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, var(--paper-2) 0%, transparent 62%), radial-gradient(90% 70% at 50% 100%, var(--accent-soft) 0%, transparent 55%)",
        }}
      >
        <BalanceSVG
          reading={state.reading}
          placedWeights={state.weights}
          sampleMassMg={state.sampleMassMg}
          beamAngleDeg={balance.beamAngleDeg}
          arrested={state.arrested}
          glassOpen={state.glassOpen}
          levelOffset={state.levelOffset}
          selected={state.selected}
          onSelect={(id) => dispatch({ type: "select", id })}
          onReadingChange={(reading) => dispatch({ type: "setReading", reading })}
          lang={lang}
        />
      </div>

      <footer className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-3 sm:px-5">
        <Button
          variant={state.glassOpen ? "accent" : "secondary"}
          size="sm"
          onClick={() => dispatch({ type: "toggleGlass" })}
          aria-pressed={state.glassOpen}
        >
          <GlassWater className="h-4 w-4" />
          {t("lab.toggleGlass")}: {state.glassOpen ? t("lab.glassOpen") : t("lab.glassClosed")}
        </Button>
        <Button
          variant={state.arrested ? "secondary" : "primary"}
          size="sm"
          onClick={() => dispatch({ type: "toggleArrest" })}
          aria-pressed={state.arrested}
          title={t("lab.arrestHint")}
        >
          {state.arrested ? <LockOpen className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
          {state.arrested ? t("lab.release") : t("lab.arrest")}
        </Button>
        {children}
        {!hideReset ? (
          <div className="ml-auto">
            <ConfirmButton
              variant="ghost"
              size="sm"
              confirmLabel={t("common.reset")}
              cancelLabel={t("common.close")}
              onConfirm={() => dispatch({ type: "resetBalance" })}
              title={t("lab.resetConfirm")}
            >
              <RotateCcw className="h-4 w-4" />
              {t("lab.resetBalance")}
            </ConfirmButton>
          </div>
        ) : null}
      </footer>

      <AnimatePresence>
        {state.arrested ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-warn/20 bg-warn-soft/60"
          >
            <p className="px-4 py-2 text-[12px] leading-snug text-warn sm:px-5">{t("lab.arrestHint")}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

export default BalanceStage;