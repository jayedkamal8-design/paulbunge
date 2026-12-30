/**
 * Paul-Bunge balance calculation engine.
 *
 * ---------------------------------------------------------------------------
 * The verified HSC (Bangladesh) convention
 * ---------------------------------------------------------------------------
 * The beam of a Paul-Bunge balance carries a graduated scale from 0 at the left
 * end to 100 at the right end, and the balance is zeroed with the rider sitting
 * on the 0 mark (see SCIENTIFIC_REFERENCE.md for the derivation). Moving the
 * rider across the whole beam therefore changes the effective load by twice the
 * rider mass: 2w. With N = 100 divisions,
 *
 *     rider constant  R = 2w / N      (mg per division)
 *
 * so a 10 mg rider gives R = 0.2 mg = 0.0002 g per division and a 5 mg rider
 * gives R = 0.1 mg = 0.0001 g per division. The unknown mass is
 *
 *     unknown mass = sum of the weights on the right pan + (rider reading × R)
 *
 * Every number produced by the simulator, the calculator and the quiz comes
 * from this module.
 * ---------------------------------------------------------------------------
 */

import { formatMg, gValue, massesEqual, mgToG, roundTo, trimNumber } from "./units";
import type { CalcErrorCode, CalcField, CalcValidation, CalculationResult } from "@/types";

export const SCALE_DIVISIONS_DEFAULT = 100;
export const SCALE_DIVISIONS_MIN = 10;
export const SCALE_DIVISIONS_MAX = 1000;

export const RIDER_MASS_MIN_MG = 1;
export const RIDER_MASS_MAX_MG = 100;

/** Rider masses that are commonly supplied with a Paul-Bunge balance. */
export const COMMON_RIDER_MASSES_MG = [5, 10, 20];

export interface CalcInput {
  /** Rider mass w in milligrams. */
  riderMassMg: number;
  /** Number of scale divisions N on the beam (100 in the HSC convention). */
  scaleDivisions: number;
  /** Rider position on the scale, 0 .. N. */
  reading: number;
  /** Total mass of the weights placed on the right pan, in milligrams. */
  weightsMg: number;
}

/** R = 2w / N, in mg per scale division. */
export function riderConstantMgPerDiv(
  riderMassMg: number,
  scaleDivisions: number = SCALE_DIVISIONS_DEFAULT,
): number {
  return (2 * riderMassMg) / scaleDivisions;
}

/** Rider contribution = reading × R, in mg. */
export function riderContributionMg(
  reading: number,
  riderMassMg: number,
  scaleDivisions: number = SCALE_DIVISIONS_DEFAULT,
): number {
  return reading * riderConstantMgPerDiv(riderMassMg, scaleDivisions);
}

/** Total mass of a list of weights, in mg. */
export function sumWeightsMg(valuesMg: number[]): number {
  return valuesMg.reduce((total, value) => total + value, 0);
}

/** The single entry point used by the simulator, the calculator and the quiz. */
export function calculateBalance(input: CalcInput): CalculationResult {
  const { riderMassMg, scaleDivisions, reading, weightsMg } = input;
  const riderConstantMg = riderConstantMgPerDiv(riderMassMg, scaleDivisions);
  const riderContribution = reading * riderConstantMg;
  const knownMassMg = weightsMg + riderContribution;

  return {
    riderMassMg,
    scaleDivisions,
    reading,
    riderConstantMgPerDiv: roundTo(riderConstantMg, 9),
    riderConstantGPerDiv: roundTo(mgToG(riderConstantMg), 12),
    riderContributionMg: roundTo(riderContribution, 9),
    riderContributionG: roundTo(mgToG(riderContribution), 12),
    knownMassMg: roundTo(weightsMg, 9),
    knownMassG: roundTo(mgToG(weightsMg), 12),
    unknownMassMg: roundTo(knownMassMg, 9),
    unknownMassG: roundTo(mgToG(knownMassMg), 12),
    maxRiderCapacityMg: roundTo(scaleDivisions * riderConstantMg, 9),
    leastCountMg: roundTo(riderConstantMg, 9),
  };
}

/** Unknown mass for the given weights, rider and reading, in mg. */
export function unknownMassMg(input: Omit<CalcInput, "weightsMg"> & { weightsMg: number[] | number }): number {
  const weightsTotal = Array.isArray(input.weightsMg) ? sumWeightsMg(input.weightsMg) : input.weightsMg;
  return weightsTotal + riderContributionMg(input.reading, input.riderMassMg, input.scaleDivisions);
}

/* -------------------------------------------------------------------------- */
/* Input validation                                                           */
/* -------------------------------------------------------------------------- */

export interface RawCalcInput {
  riderMassMg: string;
  scaleDivisions: string;
  reading: string;
  weightsG: string;
}

export const CALC_ERROR_MESSAGES: Record<CalcErrorCode, { en: string; bn: string }> = {
  REQUIRED: { en: "This field is required.", bn: "এই ঘরটি পূরণ করা আবশ্যক।" },
  NOT_A_NUMBER: { en: "Enter a valid number.", bn: "সঠিক সংখ্যা লিখুন।" },
  RIDER_TOO_SMALL: {
    en: "Rider mass must be at least 1 mg.",
    bn: "রাইডারের ভর কমপক্ষে 1 মিগ্রা হতে হবে।",
  },
  RIDER_TOO_LARGE: {
    en: "Rider mass cannot be more than 100 mg.",
    bn: "রাইডারের ভর ১০০ মিগ্রা-এর বেশি হতে পারবে না।",
  },
  DIVISIONS_TOO_SMALL: {
    en: "The scale must have at least 10 divisions.",
    bn: "স্কেলে কমপক্ষে ১০টি ভাগ থাকতে হবে।",
  },
  DIVISIONS_TOO_LARGE: {
    en: "The scale cannot have more than 1000 divisions.",
    bn: "স্কেলে ১০০০টির বেশি ভাগ থাকতে পারবে না।",
  },
  DIVISIONS_NOT_INTEGER: {
    en: "The number of divisions must be a whole number.",
    bn: "ভাগের সংখ্যা অবশ্যই পূর্ণসংখ্যা হতে হবে।",
  },
  READING_OUT_OF_RANGE: {
    en: "The reading must lie between 0 and the number of divisions.",
    bn: "পাঠ ০ থেকে ভাগের সংখ্যার মধ্যে হতে হবে।",
  },
  READING_NOT_INTEGER: {
    en: "The rider must sit on a scale division (a whole number).",
    bn: "রাইডার অবশ্যই কোনো এক দাগের ওপর বসাতে হবে (পূর্ণসংখ্যা পাঠ)।",
  },
  WEIGHTS_NEGATIVE: {
    en: "Counterweights cannot be negative.",
    bn: "বাটখারার মোট ভর ঋণাত্মক হতে পারে না।",
  },
  WEIGHTS_TOO_LARGE: {
    en: "Counterweights cannot exceed 1000 g.",
    bn: "বাটখারার মোট ভর ১০০০ গ্রামের বেশি হতে পারবে না।",
  },
};

function parseField(raw: string): { value: number; error?: CalcErrorCode } {
  const cleaned = raw.trim().replace(/,/g, "");
  if (cleaned === "") return { value: Number.NaN, error: "REQUIRED" };
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(cleaned)) return { value: Number.NaN, error: "NOT_A_NUMBER" };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: Number.NaN, error: "NOT_A_NUMBER" };
  return { value };
}

export function validateCalcInput(raw: RawCalcInput): CalcValidation {
  const errors: Partial<Record<CalcField, CalcErrorCode>> = {};

  const rider = parseField(raw.riderMassMg);
  if (rider.error) errors.riderMassMg = rider.error;
  else if (rider.value < RIDER_MASS_MIN_MG) errors.riderMassMg = "RIDER_TOO_SMALL";
  else if (rider.value > RIDER_MASS_MAX_MG) errors.riderMassMg = "RIDER_TOO_LARGE";

  const divisions = parseField(raw.scaleDivisions);
  if (divisions.error) errors.scaleDivisions = divisions.error;
  else if (!Number.isInteger(divisions.value)) errors.scaleDivisions = "DIVISIONS_NOT_INTEGER";
  else if (divisions.value < SCALE_DIVISIONS_MIN) errors.scaleDivisions = "DIVISIONS_TOO_SMALL";
  else if (divisions.value > SCALE_DIVISIONS_MAX) errors.scaleDivisions = "DIVISIONS_TOO_LARGE";

  const reading = parseField(raw.reading);
  if (reading.error) errors.reading = reading.error;
  else if (!Number.isInteger(reading.value)) errors.reading = "READING_NOT_INTEGER";
  else if (reading.value < 0) errors.reading = "READING_OUT_OF_RANGE";
  else if (!errors.scaleDivisions && reading.value > divisions.value) errors.reading = "READING_OUT_OF_RANGE";

  const weights = parseField(raw.weightsG);
  if (weights.error) errors.weightsMg = weights.error;
  else if (weights.value < 0) errors.weightsMg = "WEIGHTS_NEGATIVE";
  else if (weights.value > 1000) errors.weightsMg = "WEIGHTS_TOO_LARGE";

  return { ok: Object.keys(errors).length === 0, errors };
}

/** Converts raw calculator strings into the engine input (only when valid). */
export function toCalcInput(raw: RawCalcInput): CalcInput | null {
  const validation = validateCalcInput(raw);
  if (!validation.ok) return null;
  return {
    riderMassMg: Number(raw.riderMassMg.trim()),
    scaleDivisions: Number(raw.scaleDivisions.trim()),
    reading: Number(raw.reading.trim()),
    weightsMg: Number(raw.weightsG.trim()) * 1000,
  };
}

/* -------------------------------------------------------------------------- */
/* Presentation helpers (language neutral strings)                            */
/* -------------------------------------------------------------------------- */

export interface CalcSteps {
  riderConstantExpr: string;
  riderConstantValue: string;
  riderConstantG: string;
  riderContributionExpr: string;
  riderContributionValue: string;
  knownMassG: string;
  unknownExpr: string;
  unknownG: string;
  unknownMg: string;
  leastCountG: string;
  maxCapacityMg: string;
}

/** Strings used by the Calculation Lab and the review step. */
export function describeSteps(result: CalculationResult): CalcSteps {
  const w = trimNumber(result.riderMassMg, 3);
  const n = trimNumber(result.scaleDivisions, 0);
  const r = trimNumber(result.reading, 0);
  return {
    riderConstantExpr: `R = \\frac{2w}{N} = \\frac{2\\times ${w}\\ \\text{mg}}{${n}}`,
    riderConstantValue: formatMg(result.riderConstantMgPerDiv),
    riderConstantG: `${trimNumber(result.riderConstantGPerDiv, 8)} g`,
    riderContributionExpr: `r \\times R = ${r} \\times ${formatMg(result.riderConstantMgPerDiv)}`,
    riderContributionValue: formatMg(result.riderContributionMg),
    knownMassG: `${gValue(result.knownMassMg, 6)} g`,
    unknownExpr: `m = W + rR = ${gValue(result.knownMassMg, 6)} + ${gValue(result.riderContributionMg, 6)}`,
    unknownG: `${gValue(result.unknownMassMg, 6)} g`,
    unknownMg: formatMg(result.unknownMassMg),
    leastCountG: `${trimNumber(result.riderConstantGPerDiv, 8)} g`,
    maxCapacityMg: formatMg(result.maxRiderCapacityMg),
  };
}

export { massesEqual };