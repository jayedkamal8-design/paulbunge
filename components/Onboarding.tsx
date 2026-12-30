"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MousePointerClick, MoveHorizontal, Scale, Sparkles, X } from "lucide-react";
import { useApp } from "@/components/AppProviders";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "paulbunge.onboarded";
export const SHOW_INTRO_EVENT = "paulbunge:show-intro";

const STEPS = [
  { icon: MousePointerClick, key: "onboarding.step1" as const },
  { icon: MoveHorizontal, key: "onboarding.step2" as const },
  { icon: Scale, key: "onboarding.step3" as const },
  { icon: Sparkles, key: "onboarding.step4" as const },
];

export function Onboarding() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (!seen) {
      const timer = window.setTimeout(() => setOpen(true), 450);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(SHOW_INTRO_EVENT, show);
    return () => window.removeEventListener(SHOW_INTRO_EVENT, show);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="onboarding-title"
            className="w-full max-w-lg rounded-2xl border border-line bg-surface p-6 shadow-card"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="onboarding-title" className="text-lg font-semibold text-ink">
                {t("onboarding.title")}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label={t("common.close")}
                className="rounded-lg p-1 text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="mt-4 space-y-3">
              {STEPS.map((step) => (
                <li key={step.key} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <step.icon className="h-4 w-4" />
                  </span>
                  <p className="text-[14px] leading-relaxed text-ink-soft">{t(step.key)}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex justify-end">
              <Button onClick={close} autoFocus>
                {t("onboarding.start")}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default Onboarding;
