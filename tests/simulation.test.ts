import { describe, expect, it } from "vitest";
import {
  computeBalanceState,
  generateExperimentTarget,
  isBeamBottomedOut,
  representWithBox,
  solveForTarget,
  totalWeightsMg,
} from "@/lib/simulation";
import { WEIGHT_BOX, WEIGHT_BOX_TOTAL_MG } from "@/data/weights";
import { riderConstantMgPerDiv } from "@/lib/engine";

describe("computeBalanceState", () => {
  it("is balanced when weights + rider equal the sample", () => {
    const state = computeBalanceState({
      sampleMassMg: 1007,
      weights: [1000],
      riderMassMg: 10,
      reading: 35,
      arrested: false,
    });
    expect(state.knownMassMg).toBeCloseTo(1007, 9);
    expect(state.imbalanceMg).toBeCloseTo(0, 9);
    expect(state.isBalanced).toBe(true);
    expect(state.status).toBe("balanced");
    expect(state.beamAngleDeg).toBeCloseTo(0, 9);
    expect(state.pointerOffsetPx).toBeCloseTo(0, 9);
  });

  it("tips the beam when the sample is heavier", () => {
    const state = computeBalanceState({
      sampleMassMg: 2000,
      weights: [1000],
      riderMassMg: 10,
      reading: 0,
      arrested: false,
    });
    expect(state.imbalanceMg).toBe(1000);
    expect(state.isBalanced).toBe(false);
    expect(state.status).toBe("unbalanced");
    // Left pan heavier -> beam rotates counter-clockwise (negative SVG angle)
    expect(state.beamAngleDeg).toBeLessThan(0);
    // Pointer tip swings to the right of zero
    expect(state.pointerOffsetPx).toBeGreaterThan(0);
    expect(isBeamBottomedOut(state.imbalanceMg)).toBe(true);
  });

  it("tips the beam the other way when the weights are heavier", () => {
    const state = computeBalanceState({
      sampleMassMg: 1000,
      weights: [2000],
      riderMassMg: 10,
      reading: 0,
      arrested: false,
    });
    expect(state.imbalanceMg).toBe(-1000);
    expect(state.beamAngleDeg).toBeGreaterThan(0);
    expect(state.pointerOffsetPx).toBeLessThan(0);
  });

  it("locks the beam when arrested", () => {
    const state = computeBalanceState({
      sampleMassMg: 5000,
      weights: [1000],
      riderMassMg: 10,
      reading: 0,
      arrested: true,
    });
    expect(state.beamAngleDeg).toBe(0);
    expect(state.status).toBe("arrested");
    expect(state.imbalanceMg).toBe(4000);
  });

  it("reports empty and sample-only states", () => {
    const empty = computeBalanceState({ sampleMassMg: 0, weights: [], riderMassMg: 10, reading: 0, arrested: false });
    expect(empty.status).toBe("empty");
    const sampleOnly = computeBalanceState({ sampleMassMg: 500, weights: [], riderMassMg: 10, reading: 0, arrested: false });
    expect(sampleOnly.status).toBe("sample-only");
  });

  it("flags near balance within half a division", () => {
    const near = computeBalanceState({ sampleMassMg: 1000, weights: [1000], riderMassMg: 5, reading: 0, arrested: false });
    expect(near.isBalanced).toBe(true);
    const off = computeBalanceState({ sampleMassMg: 1000.1, weights: [1000], riderMassMg: 10, reading: 0, arrested: false });
    expect(off.isBalanced).toBe(false);
    expect(off.isWithinLeastCount).toBe(true);
  });

  it("accepts numeric weights", () => {
    expect(totalWeightsMg([100, 200, 300])).toBe(600);
  });
});

describe("solveForTarget", () => {
  it("solves a simple target with the 10 mg rider", () => {
    const solution = solveForTarget(2007, 10, WEIGHT_BOX);
    expect(solution.ok).toBe(true);
    expect(solution.weights.reduce((sum, w) => sum + w.valueMg, 0)).toBe(2000);
    expect(solution.reading).toBe(35);
    expect(solution.residualMg).toBeCloseTo(0, 9);
  });

  it("solves every experiment target with both riders", () => {
    for (let seed = 1; seed <= 60; seed += 1) {
      const target = generateExperimentTarget(seed);
      expect(target.targetMassMg).toBeGreaterThan(2000);
      expect(target.targetMassMg).toBeLessThan(25_000);
      for (const rider of [5, 10, 20]) {
        const solution = solveForTarget(target.targetMassMg, rider, WEIGHT_BOX);
        expect(solution.ok).toBe(true);
        expect(solution.residualMg).toBeCloseTo(0, 9);
        const total = solution.weights.reduce((sum, w) => sum + w.valueMg, 0) + solution.reading * riderConstantMgPerDiv(rider, 100);
        expect(total).toBeCloseTo(target.targetMassMg, 6);
        expect(solution.reading).toBeGreaterThanOrEqual(0);
        expect(solution.reading).toBeLessThanOrEqual(100);
      }
    }
  });

  it("never uses more pieces than the box contains", () => {
    for (let seed = 1; seed <= 40; seed += 1) {
      const target = generateExperimentTarget(seed);
      const solution = solveForTarget(target.targetMassMg, 10, WEIGHT_BOX);
      const counts = new Map<string, number>();
      for (const piece of solution.weights) counts.set(piece.defId, (counts.get(piece.defId) ?? 0) + 1);
      for (const def of WEIGHT_BOX) {
        expect(counts.get(def.id) ?? 0).toBeLessThanOrEqual(def.count);
      }
    }
  });

  it("rejects impossible targets", () => {
    expect(solveForTarget(-5, 10, WEIGHT_BOX).failure).toBe("target-negative");
    // 0.15 mg cannot be built from 0.2 mg rider steps and 1 mg weights
    const impossible = solveForTarget(1000.15, 10, WEIGHT_BOX);
    expect(impossible.ok).toBe(false);
  });

  it("represents masses with the box denominations", () => {
    const full = representWithBox(WEIGHT_BOX_TOTAL_MG, WEIGHT_BOX);
    expect(full.ok).toBe(true);
    expect(full.weights.reduce((sum, w) => sum + w.valueMg, 0)).toBe(WEIGHT_BOX_TOTAL_MG);
    expect(representWithBox(WEIGHT_BOX_TOTAL_MG + 1, WEIGHT_BOX).ok).toBe(false);
  });
});