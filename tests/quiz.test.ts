import { describe, expect, it } from "vitest";
import {
  NUMERIC_KINDS,
  checkTargetSolvable,
  generateNumericQuestion,
  generateNumericalQuestions,
  type NumericKind,
} from "@/lib/quiz";
import { calculateBalance, riderConstantMgPerDiv } from "@/lib/engine";
import { mgToG, roundTo } from "@/lib/units";
import { generateExperimentTarget } from "@/lib/simulation";
import { STATIC_QUESTIONS } from "@/data/quiz";

function expectedAnswer(kind: NumericKind, meta: NonNullable<ReturnType<typeof generateNumericQuestion>["meta"]>) {
  const { riderMassMg, reading, weightsMg, scaleDivisions } = meta;
  const constant = riderConstantMgPerDiv(riderMassMg, scaleDivisions);
  switch (kind) {
    case "rider-constant":
      return { value: roundTo(mgToG(constant), 8), unit: "g" as const };
    case "rider-contribution":
      return { value: roundTo(reading * constant, 6), unit: "mg" as const };
    case "rider-contribution-g":
      return { value: roundTo(mgToG(reading * constant), 8), unit: "g" as const };
    case "unknown-mass": {
      const result = calculateBalance({ riderMassMg, scaleDivisions, reading, weightsMg });
      return { value: roundTo(mgToG(result.unknownMassMg), 6), unit: "g" as const };
    }
  }
}

describe("static question bank", () => {
  it("has unique ids, four options and a valid answer index", () => {
    const ids = new Set(STATIC_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(STATIC_QUESTIONS.length);
    for (const q of STATIC_QUESTIONS) {
      expect(q.options.length).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.en.length).toBeGreaterThan(10);
      expect(q.explanation.bn.length).toBeGreaterThan(10);
    }
  });

  it("covers concepts, components and numbers", () => {
    const kinds = new Set(STATIC_QUESTIONS.map((q) => q.kind));
    expect(kinds.has("component")).toBe(true);
    const prompts = STATIC_QUESTIONS.map((q) => q.prompt.en).join(" | ");
    expect(prompts).toContain("rider");
    expect(prompts).toContain("beam");
    expect(prompts).toContain("balance");
  });
});

describe("numerical question generator", () => {
  it("always produces four options and a valid correct index", () => {
    for (let seed = 1; seed <= 60; seed += 1) {
      for (const kind of NUMERIC_KINDS) {
        const question = generateNumericQuestion(seed, kind);
        expect(question.options).toHaveLength(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.prompt.en.length).toBeGreaterThan(10);
        expect(question.prompt.bn.length).toBeGreaterThan(10);
        expect(question.explanation.en.length).toBeGreaterThan(10);
        expect(question.explanation.bn.length).toBeGreaterThan(10);
        // every option is distinct
        const texts = question.options.map((option) => option.en);
        expect(new Set(texts).size).toBe(4);
      }
    }
  });

  it("the marked answer always matches the engine", () => {
    for (let seed = 1; seed <= 40; seed += 1) {
      for (const kind of NUMERIC_KINDS) {
        const question = generateNumericQuestion(seed, kind);
        const meta = question.meta;
        expect(meta).toBeDefined();
        if (!meta) continue;
        const expected = expectedAnswer(kind, meta);
        expect(question.unit).toBe(expected.unit);
        expect(question.answerValue).toBeCloseTo(expected.value, 6);

        // The correct option must be the one carrying the engine value.
        const correctText = question.options[question.correctIndex].en;
        const numericPart = Number(correctText.replace(/[^\d.]/g, ""));
        expect(numericPart).toBeCloseTo(expected.value, 5);

        // The answer must never coincide with the common mistakes.
        const wrongConstant = mgToG(meta.reading * (meta.riderMassMg / meta.scaleDivisions));
        if (kind === "rider-contribution-g") {
          expect(expected.value).not.toBeCloseTo(wrongConstant, 8);
        }
      }
    }
  });

  it("generates a mixed set", () => {
    const questions = generateNumericalQuestions(8, 3);
    expect(questions).toHaveLength(8);
    expect(new Set(questions.map((question) => question.id)).size).toBe(8);
  });

  it("confirms that experiment targets are solvable", () => {
    for (let seed = 1; seed <= 30; seed += 1) {
      const target = generateExperimentTarget(seed);
      expect(checkTargetSolvable(target.targetMassMg, 10)).toBe(true);
      expect(checkTargetSolvable(target.targetMassMg, 5)).toBe(true);
    }
  });
});