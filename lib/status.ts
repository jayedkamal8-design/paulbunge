import type { BalanceState } from "@/types";
import type { UIKey } from "@/data/ui";
import { roundTo } from "@/lib/units";

export type StatusTone = "neutral" | "accent" | "ok" | "warn" | "danger";

export interface StatusInfo {
  tone: StatusTone;
  /** Static dictionary key, or a dynamic one with an interpolation value. */
  key: UIKey;
  /** Milligrams away from balance, used by "status.nearBalanced". */
  mg?: number;
}

/** Turns the numeric balance state into a short bilingual status message. */
export function describeStatus(balance: BalanceState): StatusInfo {
  const { status, isBalanced, isWithinLeastCount, imbalanceMg } = balance;

  if (status === "arrested") {
    if (isBalanced && (balance.sampleMassMg > 0 || balance.weightsMassMg > 0)) {
      return { tone: "ok", key: "status.arrestedBalanced" };
    }
    return { tone: "neutral", key: "status.arrested" };
  }
  if (status === "empty") return { tone: "neutral", key: "status.empty" };
  if (status === "sample-only") return { tone: "warn", key: "status.sampleOnly" };
  if (isBalanced) return { tone: "ok", key: "status.balanced" };
  if (isWithinLeastCount) return { tone: "accent", key: "status.nearBalanced", mg: roundTo(Math.abs(imbalanceMg), 3) };
  if (imbalanceMg > 0) return { tone: "warn", key: "status.unbalancedLeft" };
  return { tone: "warn", key: "status.unbalancedRight" };
}
