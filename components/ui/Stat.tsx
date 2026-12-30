"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Stat({
  label,
  value,
  hint,
  tone = "neutral",
  className,
}: {
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
  tone?: "neutral" | "accent" | "ok" | "warn";
  className?: string;
}) {
  const toneClass =
    tone === "accent"
      ? "border-accent/30 bg-accent-soft/60"
      : tone === "ok"
        ? "border-ok/30 bg-ok-soft/60"
        : tone === "warn"
          ? "border-warn/30 bg-warn-soft/60"
          : "border-line bg-surface-2/60";
  return (
    <div className={cn("rounded-xl border px-3 py-2.5", toneClass, className)}>
      <div className="text-[11px] font-medium uppercase tracking-wide text-muted">{label}</div>
      <div className="mt-0.5 text-[15px] font-semibold tabular-nums text-ink">{value}</div>
      {hint ? <div className="mt-0.5 text-[11px] leading-snug text-muted">{hint}</div> : null}
    </div>
  );
}

export default Stat;
