/**
 * Shared types for the Paul-Bunge balance simulator.
 * Everything scientific (engine, simulation, quiz) is expressed in milligrams
 * internally and converted to grams only for display.
 */

export type Lang = "en" | "bn";

/** A string that exists in both interface languages. */
export interface Bilingual {
  en: string;
  bn: string;
}

export type ComponentId =
  | "base"
  | "levellingScrews"
  | "spiritLevel"
  | "pillar"
  | "agatePlate"
  | "knifeEdge"
  | "beam"
  | "graduatedScale"
  | "rider"
  | "pointer"
  | "pointerScale"
  | "hangers"
  | "panLeft"
  | "panRight"
  | "sample"
  | "weights"
  | "glassCase"
  | "arrestHandle";

/** One entry of the virtual weight box. */
export interface WeightDef {
  id: string;
  valueMg: number;
  /** How many identical pieces exist in the box. */
  count: number;
  group: "gram" | "milligram";
  labelEn: string;
  labelBn: string;
}

/** A weight that is currently resting on the right-hand pan. */
export interface PlacedWeight {
  /** Unique key for this physical piece, e.g. "g-20#2". */
  key: string;
  /** Denomination id in the weight box, e.g. "g-20". */
  defId: string;
  valueMg: number;
}

/** Rider options found in the weight box of a Paul-Bunge balance. */
export interface RiderOption {
  id: string;
  massMg: number;
  labelEn: string;
  labelBn: string;
}

/** Result of the full Paul-Bunge calculation. */
export interface CalculationResult {
  riderMassMg: number;
  scaleDivisions: number;
  reading: number;
  /** 2 * rider mass / scale divisions, in mg per division. */
  riderConstantMgPerDiv: number;
  riderConstantGPerDiv: number;
  /** reading * rider constant, in mg. */
  riderContributionMg: number;
  riderContributionG: number;
  /** Sum of the weights on the right pan, in mg. */
  knownMassMg: number;
  knownMassG: number;
  /** knownMass + rider contribution, in mg. */
  unknownMassMg: number;
  unknownMassG: number;
  /** Full-scale rider contribution (rider at the 100 mark), in mg. */
  maxRiderCapacityMg: number;
  /** Smallest mass the balance can resolve with this rider, in mg. */
  leastCountMg: number;
}

export type CalcField = "riderMassMg" | "scaleDivisions" | "reading" | "weightsMg";

export type CalcErrorCode =
  | "REQUIRED"
  | "NOT_A_NUMBER"
  | "RIDER_TOO_SMALL"
  | "RIDER_TOO_LARGE"
  | "DIVISIONS_TOO_SMALL"
  | "DIVISIONS_TOO_LARGE"
  | "DIVISIONS_NOT_INTEGER"
  | "READING_OUT_OF_RANGE"
  | "READING_NOT_INTEGER"
  | "WEIGHTS_NEGATIVE"
  | "WEIGHTS_TOO_LARGE";

export interface CalcValidation {
  ok: boolean;
  errors: Partial<Record<CalcField, CalcErrorCode>>;
}

export type BalanceStatus =
  | "empty"
  | "sample-only"
  | "unbalanced"
  | "balanced"
  | "arrested";

export interface BalanceState {
  /** Total mass on the left pan (sample). */
  sampleMassMg: number;
  /** Total mass of the weights on the right pan. */
  weightsMassMg: number;
  /** Mass added by the rider at the current reading. */
  riderContributionMg: number;
  /** weights + rider contribution. */
  knownMassMg: number;
  /** sample - known. Positive => the left (sample) side is heavier. */
  imbalanceMg: number;
  /**
   * Rotation of the beam in SVG degrees (clockwise positive, i.e. the right
   * hand pan moves down). Zero when the balance is level.
   */
  beamAngleDeg: number;
  /** Pointer tip deflection in SVG pixels; negative = left of zero. */
  pointerOffsetPx: number;
  /** True only when the two sides are equal (the pointer sits on zero). */
  isBalanced: boolean;
  /** True when the imbalance is smaller than one rider division. */
  isWithinLeastCount: boolean;
  status: BalanceStatus;
}

/** A question used by the practice section. */
export interface QuizQuestion {
  id: string;
  kind: "mcq" | "numeric" | "component";
  prompt: Bilingual;
  /** Rendered with KaTeX (optional). */
  promptTex?: string;
  options: Bilingual[];
  correctIndex: number;
  explanation: Bilingual;
  /** Numeric answer, kept for verification by the automated tests. */
  answerMg?: number;
  answerValue?: number;
  unit?: "mg" | "g";
  /** Engine inputs behind a generated numerical question. */
  meta?: {
    riderMassMg: number;
    reading: number;
    weightsMg: number;
    scaleDivisions: number;
  };
}