/**
 * Numerical question generator for the practice section.
 *
 * Every generated question is built from the same engine that drives the
 * simulator and the calculator, and its correct option is written with
 * `describeSteps` / `calculateBalance` so it can never drift from the model.
 * The automated tests re-derive every answer from the stored `meta` values.
 */

import { calculateBalance, riderConstantMgPerDiv, SCALE_DIVISIONS_DEFAULT } from "./engine";
import { mulberry32, solveForTarget } from "./simulation";
import { formatMg, mgToG, roundTo, trimNumber } from "./units";
import { WEIGHT_BOX } from "@/data/weights";
import type { QuizQuestion } from "@/types";

export type NumericKind =
  | "rider-constant"
  | "rider-contribution"
  | "rider-contribution-g"
  | "unknown-mass";

export const NUMERIC_KINDS: NumericKind[] = [
  "rider-constant",
  "rider-contribution",
  "rider-contribution-g",
  "unknown-mass",
];

const RIDER_MASSES = [5, 10, 20];
const WEIGHT_SETS: number[][] = [
  [20_000, 5_000, 2_000, 1_000, 200, 50, 10], // 28.260 g
  [50_000, 10_000, 2_000, 500, 20, 5, 2, 1], // 62.528 g
  [100_000, 20_000, 20_000, 5_000, 2_000, 2_000, 1_000, 200, 100, 20, 2], // 149.322 g
  [10_000, 5_000, 2_000, 2_000, 1_000, 500, 100, 10], // 20.610 g
  [2_000, 1_000, 500, 200, 100, 50, 20, 5], // 3.875 g
];

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface OptionDraft {
  value: number;
  text: string;
  textBn: string;
}

function buildOptions(correct: number, distractors: number[], format: (value: number) => string, formatBn: (value: number) => string, random: () => number) {
  const used = new Set<number>([roundTo(correct, 6)]);
  const drafts: OptionDraft[] = [{ value: correct, text: format(correct), textBn: formatBn(correct) }];
  for (const value of distractors) {
    const rounded = roundTo(value, 6);
    if (rounded === correct || used.has(rounded) || rounded < 0) continue;
    used.add(rounded);
    drafts.push({ value: rounded, text: format(rounded), textBn: formatBn(rounded) });
    if (drafts.length === 4) break;
  }
  // Guarantee four options even if the distractors collide.
  let factor = 2;
  while (drafts.length < 4) {
    const value = roundTo(correct * factor + 1, 6);
    if (!used.has(value)) {
      used.add(value);
      drafts.push({ value, text: format(value), textBn: formatBn(value) });
    }
    factor += 1;
  }
  const ordered = shuffle(drafts, random);
  return { options: ordered, correctIndex: ordered.findIndex((option) => roundTo(option.value, 6) === roundTo(correct, 6)) };
}

const gFormat = (value: number) => `${trimNumber(value, 6)} g`;
const gFormatBn = (value: number) => `${trimNumber(value, 6)} গ্রাম`;
const mgFormat = (value: number) => formatMg(value);
const mgFormatBn = (value: number) => `${trimNumber(value, 4)} মিগ্রা`;

/**
 * Generates one numerical question. `seed` makes the question reproducible, so
 * the same practice session can be replayed and tested.
 */
export function generateNumericQuestion(seed: number, kind: NumericKind): QuizQuestion {
  const random = mulberry32(seed * 7919 + kind.length * 131);
  const riderMassMg = RIDER_MASSES[Math.floor(random() * RIDER_MASSES.length)] ?? 10;
  const reading = 6 + Math.floor(random() * 89); // 6 .. 94 divisions
  const divisions = SCALE_DIVISIONS_DEFAULT;
  const constant = riderConstantMgPerDiv(riderMassMg, divisions);

  if (kind === "rider-constant") {
    const correct = roundTo(mgToG(constant), 8);
    const { options, correctIndex } = buildOptions(
      correct,
      [mgToG(riderMassMg / divisions), mgToG(2 * riderMassMg), mgToG(riderMassMg)],
      gFormat,
      gFormatBn,
      random,
    );
    return {
      id: `num-rider-constant-${seed}`,
      kind: "numeric",
      prompt: {
        en: `A ${riderMassMg} mg rider is used on the 100-division scale of a Paul-Bunge balance. What is the rider constant of the balance?`,
        bn: `পল-বুঙ্গি ব্যালেন্সের ১০০-ভাগ স্কেলে ${riderMassMg} মিগ্রা রাইডার ব্যবহার করা হলো। ব্যালেন্সটির রাইডার ধ্রুবক কত?`,
      },
      options: options.map((option) => ({ en: option.text, bn: option.textBn })),
      correctIndex,
      explanation: {
        en: `R = 2w/N = (2 × ${riderMassMg} mg) / 100 = ${trimNumber(constant, 4)} mg = ${trimNumber(correct, 6)} g per division.`,
        bn: `R = 2w/N = (2 × ${riderMassMg} মিগ্রা) / ১০০ = ${trimNumber(constant, 4)} মিগ্রা = প্রতি ভাগে ${trimNumber(correct, 6)} গ্রাম।`,
      },
      answerMg: constant,
      answerValue: correct,
      unit: "g",
      meta: { riderMassMg, reading, weightsMg: 0, scaleDivisions: divisions },
    };
  }

  if (kind === "rider-contribution" || kind === "rider-contribution-g") {
    const contributionMg = reading * constant;
    const inGrams = kind === "rider-contribution-g";
    const correct = inGrams ? roundTo(mgToG(contributionMg), 8) : roundTo(contributionMg, 6);
    const wrongConstant = reading * (riderMassMg / divisions);
    const distractors = inGrams
      ? [mgToG(wrongConstant), mgToG(reading * riderMassMg), mgToG(contributionMg * 10)]
      : [wrongConstant, reading * riderMassMg, contributionMg * 10];
    const { options, correctIndex } = buildOptions(correct, distractors, inGrams ? gFormat : mgFormat, inGrams ? gFormatBn : mgFormatBn, random);
    return {
      id: `num-${kind}-${seed}`,
      kind: "numeric",
      prompt: inGrams
        ? {
            en: `A ${riderMassMg} mg rider is placed on the ${reading} mark of the 100-division beam scale. What is the rider contribution to the mass, in grams?`,
            bn: `১০০-ভাগ বীম স্কেলের ${reading} নম্বর দাগে ${riderMassMg} মিগ্রা রাইডার বসানো হলো। গ্রাম এককে রাইডারের অবদান কত?`,
          }
        : {
            en: `A ${riderMassMg} mg rider is placed on the ${reading} mark of the 100-division beam scale. What is the rider contribution to the mass, in milligrams?`,
            bn: `১০০-ভাগ বীম স্কেলের ${reading} নম্বর দাগে ${riderMassMg} মিগ্রা রাইডার বসানো হলো। মিগ্রা এককে রাইডারের অবদান কত?`,
          },
      options: options.map((option) => ({ en: option.text, bn: option.textBn })),
      correctIndex,
      explanation: {
        en: `R = 2w/N = (2 × ${riderMassMg} mg)/100 = ${trimNumber(constant, 4)} mg per division. Contribution = ${reading} × ${trimNumber(constant, 4)} mg = ${trimNumber(contributionMg, 4)} mg${inGrams ? ` = ${trimNumber(mgToG(contributionMg), 6)} g` : ""}.`,
        bn: `R = 2w/N = (2 × ${riderMassMg} মিগ্রা)/১০০ = প্রতি ভাগে ${trimNumber(constant, 4)} মিগ্রা। রাইডারের অবদান = ${reading} × ${trimNumber(constant, 4)} = ${trimNumber(contributionMg, 4)} মিগ্রা${inGrams ? ` = ${trimNumber(mgToG(contributionMg), 6)} গ্রাম` : ""}।`,
      },
      answerMg: contributionMg,
      answerValue: correct,
      unit: inGrams ? "g" : "mg",
      meta: { riderMassMg, reading, weightsMg: 0, scaleDivisions: divisions },
    };
  }

  // unknown-mass
  const weightsMg = WEIGHT_SETS[Math.floor(random() * WEIGHT_SETS.length)] ?? WEIGHT_SETS[0];
  const weightsTotal = sum(weightsMg);
  const result = calculateBalance({ riderMassMg, scaleDivisions: divisions, reading, weightsMg: weightsTotal });
  const correctG = roundTo(mgToG(result.unknownMassMg), 6);
  const wrongConstantMg = reading * (riderMassMg / divisions);
  const distractorsG = [
    mgToG(weightsTotal), // forgot the rider
    mgToG(weightsTotal + wrongConstantMg), // used w/N instead of 2w/N
    mgToG(weightsTotal + reading * riderMassMg), // forgot to divide by 100
  ];
  const { options, correctIndex } = buildOptions(correctG, distractorsG, gFormat, gFormatBn, random);
  const weightListEn = weightsMg.map((value) => (value >= 1000 ? `${trimNumber(value / 1000, 2)} g` : `${value} mg`)).join(" + ");
  const weightListBn = weightsMg.map((value) => (value >= 1000 ? `${trimNumber(value / 1000, 2)} গ্রাম` : `${value} মিগ্রা`)).join(" + ");
  return {
    id: `num-unknown-mass-${seed}`,
    kind: "numeric",
    prompt: {
      en: `The right pan carries the weights ${weightListEn} and the ${riderMassMg} mg rider sits on the ${reading} mark. What is the mass of the substance on the left pan?`,
      bn: `ডান পাল্লায় ${weightListBn} বাটখারা এবং ${riderMassMg} মিগ্রা রাইডার ${reading} নম্বর দাগে বসানো আছে। বাম পাল্লার পদার্থের ভর কত?`,
    },
    options: options.map((option) => ({ en: option.text, bn: option.textBn })),
    correctIndex,
    explanation: {
      en: `R = (2 × ${riderMassMg} mg)/100 = ${trimNumber(constant, 4)} mg per division. Rider contribution = ${reading} × ${trimNumber(constant, 4)} = ${trimNumber(result.riderContributionMg, 4)} mg. Weights = ${trimNumber(mgToG(weightsTotal), 6)} g. Mass = ${trimNumber(mgToG(weightsTotal), 6)} + ${trimNumber(mgToG(result.riderContributionMg), 6)} = ${trimNumber(mgToG(result.unknownMassMg), 6)} g.`,
      bn: `R = (2 × ${riderMassMg} মিগ্রা)/১০০ = প্রতি ভাগে ${trimNumber(constant, 4)} মিগ্রা। রাইডারের অবদান = ${reading} × ${trimNumber(constant, 4)} = ${trimNumber(result.riderContributionMg, 4)} মিগ্রা। বাটখারার ভর = ${trimNumber(mgToG(weightsTotal), 6)} গ্রাম। অর্থাৎ ভর = ${trimNumber(mgToG(weightsTotal), 6)} + ${trimNumber(mgToG(result.riderContributionMg), 6)} = ${trimNumber(mgToG(result.unknownMassMg), 6)} গ্রাম।`,
    },
    answerMg: result.unknownMassMg,
    answerValue: correctG,
    unit: "g",
    meta: { riderMassMg, reading, weightsMg: weightsTotal, scaleDivisions: divisions },
  };
}

/** Builds a mixed set of numerical questions with distinct seeds. */
export function generateNumericalQuestions(count: number, seedBase = 1): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count; i += 1) {
    const kind = NUMERIC_KINDS[i % NUMERIC_KINDS.length];
    questions.push(generateNumericQuestion(seedBase + i * 17, kind));
  }
  return questions;
}

/** Checks that a target mass can be weighed with the given rider. */
export function checkTargetSolvable(targetMg: number, riderMassMg: number): boolean {
  return solveForTarget(targetMg, riderMassMg, WEIGHT_BOX).ok;
}