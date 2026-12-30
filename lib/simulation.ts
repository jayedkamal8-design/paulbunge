/**
 * Balance simulation model.
 *
 * The beam is treated as an ideal equal-arm balance. The pans hang from the
 * beam ends, the rider sits on the graduated scale of the beam, and the beam is
 * zeroed with the rider on the 0 mark. The net imbalance (sample - weights -
 * rider contribution) is converted into a beam rotation, a pointer deflection
 * and a status. The conversion factor (1.2 degrees per mg, capped at 6
 * degrees) is a visual model only - it is documented in SCIENTIFIC_REFERENCE.md
 * and does not enter any calculation.
 */

import { riderContributionMg, riderConstantMgPerDiv, SCALE_DIVISIONS_DEFAULT } from "./engine";
import { BEAM_DEGREES_PER_MG, MAX_BEAM_ANGLE_DEG, POINTER_LENGTH } from "./geometry";
import { massesEqual } from "./units";
import type { BalanceState, PlacedWeight, WeightDef } from "@/types";

export interface BalanceInput {
  /** Mass on the left (sample) pan, in mg. 0 when the pan is empty. */
  sampleMassMg: number;
  /** Weights resting on the right pan. */
  weights: Array<PlacedWeight | number>;
  riderMassMg: number;
  reading: number;
  divisions?: number;
  /** true = beam locked, pans resting on their supports. */
  arrested: boolean;
}

export function totalWeightsMg(weights: Array<PlacedWeight | number>): number {
  return weights.reduce<number>((total, item) => total + (typeof item === "number" ? item : item.valueMg), 0);
}

export function computeBalanceState(input: BalanceInput): BalanceState {
  const divisions = input.divisions ?? SCALE_DIVISIONS_DEFAULT;
  const weightsMassMg = totalWeightsMg(input.weights);
  const contribution = riderContributionMg(input.reading, input.riderMassMg, divisions);
  const knownMassMg = weightsMassMg + contribution;
  const imbalanceMg = input.sampleMassMg - knownMassMg;

  const clamped = Math.max(-MAX_BEAM_ANGLE_DEG, Math.min(MAX_BEAM_ANGLE_DEG, imbalanceMg * BEAM_DEGREES_PER_MG));
  // Positive imbalance (left pan heavier) rotates the beam counter-clockwise on
  // screen, which is a negative SVG rotation angle.
  const beamAngleDeg = input.arrested ? 0 : -clamped;
  const pointerOffsetPx = -POINTER_LENGTH * Math.sin((beamAngleDeg * Math.PI) / 180);

  const constant = riderConstantMgPerDiv(input.riderMassMg, divisions);
  const isBalanced = massesEqual(imbalanceMg, 0);
  const isWithinLeastCount = Math.abs(imbalanceMg) <= constant / 2 + 1e-9;

  let status: BalanceState["status"];
  if (input.arrested) status = "arrested";
  else if (input.sampleMassMg === 0 && weightsMassMg === 0 && input.reading === 0) status = "empty";
  else if (input.sampleMassMg > 0 && knownMassMg === 0) status = "sample-only";
  else if (isBalanced) status = "balanced";
  else status = "unbalanced";

  return {
    sampleMassMg: input.sampleMassMg,
    weightsMassMg,
    riderContributionMg: contribution,
    knownMassMg,
    imbalanceMg,
    beamAngleDeg,
    pointerOffsetPx,
    isBalanced,
    isWithinLeastCount,
    status,
  };
}

/** True when the beam has bottomed out on the pan supports. */
export function isBeamBottomedOut(imbalanceMg: number): boolean {
  return Math.abs(imbalanceMg) * BEAM_DEGREES_PER_MG >= MAX_BEAM_ANGLE_DEG;
}

/* -------------------------------------------------------------------------- */
/* Solving for a target mass (used by the experiment and the quiz generator)   */
/* -------------------------------------------------------------------------- */

export type SolveFailure =
  | "target-negative"
  | "not-representable"
  | "outside-rider-range";

export interface WeighingSolution {
  ok: boolean;
  failure?: SolveFailure;
  /** Weights on the right pan that balance the target. */
  weights: PlacedWeight[];
  /** Rider reading that balances the target. */
  reading: number;
  riderMassMg: number;
  knownMassMg: number;
  targetMassMg: number;
  /** target - (weights + rider contribution); 0 when solved. */
  residualMg: number;
}

/** Greedy representation of a mass using the denominations of the box. */
export function representWithBox(
  massMg: number,
  box: WeightDef[],
): { ok: boolean; weights: PlacedWeight[] } {
  if (massMg < -1e-9) return { ok: false, weights: [] };
  let remaining = Math.round(massMg * 1000) / 1000;
  const weights: PlacedWeight[] = [];
  const sorted = [...box].sort((a, b) => b.valueMg - a.valueMg);
  for (const def of sorted) {
    let count = Math.floor(remaining / def.valueMg + 1e-9);
    count = Math.min(count, def.count);
    for (let i = 0; i < count; i += 1) {
      weights.push({ key: `${def.id}#${i + 1}`, defId: def.id, valueMg: def.valueMg });
      remaining -= def.valueMg;
    }
  }
  return { ok: Math.abs(remaining) < 1e-6, weights };
}

/**
 * Finds the smallest set of weights plus a rider reading that balances a target
 * mass. Prefers the solution with the fewest weights, then the largest reading.
 */
export function solveForTarget(
  targetMg: number,
  riderMassMg: number,
  box: WeightDef[],
  divisions: number = SCALE_DIVISIONS_DEFAULT,
): WeighingSolution {
  const base: WeighingSolution = {
    ok: false,
    weights: [],
    reading: 0,
    riderMassMg,
    knownMassMg: 0,
    targetMassMg: targetMg,
    residualMg: targetMg,
  };

  if (targetMg < -1e-9) return { ...base, failure: "target-negative" };

  const constant = riderConstantMgPerDiv(riderMassMg, divisions);
  let best: WeighingSolution | null = null;

  for (let reading = 0; reading <= divisions; reading += 1) {
    const neededWeights = targetMg - reading * constant;
    if (neededWeights < -1e-6) break;
    const representation = representWithBox(neededWeights, box);
    if (!representation.ok) continue;

    const candidate: WeighingSolution = {
      ok: true,
      weights: representation.weights,
      reading,
      riderMassMg,
      knownMassMg: neededWeights,
      targetMassMg: targetMg,
      residualMg: targetMg - (neededWeights + reading * constant),
    };

    if (
      !best ||
      candidate.weights.length < best.weights.length ||
      (candidate.weights.length === best.weights.length && candidate.reading > best.reading)
    ) {
      best = candidate;
    }
  }

  if (best) return { ...best, residualMg: 0 };

  return { ...base, failure: "outside-rider-range" };
}

/** Small deterministic PRNG so the experiment can be reproduced from a seed. */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ExperimentTarget {
  targetMassMg: number;
  /** Weight sum used to build the target (the "whole" part). */
  weightsMassMg: number;
  /** Rider reading that balances the target with a 10 mg rider. */
  referenceReading: number;
}

/**
 * Builds a realistic unknown sample mass: a weighable whole mass plus a rider
 * part of 0.2 mg per division, so it can always be balanced exactly with the
 * 5 mg or the 10 mg rider.
 */
export function generateExperimentTarget(seed: number): ExperimentTarget {
  const random = mulberry32(seed);
  const wholeMg = 2000 + Math.floor(random() * 21000); // 2.000 g .. 22.999 g
  const referenceReading = 6 + Math.floor(random() * 89); // 6 .. 94 divisions
  const targetMassMg = wholeMg + referenceReading * 0.2;
  return { targetMassMg, weightsMassMg: wholeMg, referenceReading };
}
