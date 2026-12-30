import { describe, expect, it } from "vitest";
import {
  CALC_ERROR_MESSAGES,
  calculateBalance,
  describeSteps,
  riderConstantMgPerDiv,
  riderContributionMg,
  sumWeightsMg,
  toCalcInput,
  unknownMassMg,
  validateCalcInput,
} from "@/lib/engine";
import { formatG, formatMg, mgToG, parseNumber, roundTo, trimNumber } from "@/lib/units";

describe("rider constant", () => {
  it("uses the verified HSC convention R = 2w/N", () => {
    expect(riderConstantMgPerDiv(5, 100)).toBeCloseTo(0.1, 9);
    expect(riderConstantMgPerDiv(10, 100)).toBeCloseTo(0.2, 9);
    expect(riderConstantMgPerDiv(20, 100)).toBeCloseTo(0.4, 9);
  });

  it("gives the values quoted in HSC board questions", () => {
    // 10 mg rider -> 0.0002 g per division
    expect(mgToG(riderConstantMgPerDiv(10, 100))).toBeCloseTo(0.0002, 12);
    // 5 mg rider -> 0.0001 g per division
    expect(mgToG(riderConstantMgPerDiv(5, 100))).toBeCloseTo(0.0001, 12);
    // 20 mg rider -> 0.0004 g per division
    expect(mgToG(riderConstantMgPerDiv(20, 100))).toBeCloseTo(0.0004, 12);
  });

  it("scales with the number of divisions", () => {
    expect(riderConstantMgPerDiv(10, 200)).toBeCloseTo(0.1, 9);
    expect(riderConstantMgPerDiv(10, 50)).toBeCloseTo(0.4, 9);
  });
});

describe("rider contribution", () => {
  it("is reading times the rider constant", () => {
    expect(riderContributionMg(35, 10, 100)).toBeCloseTo(7, 9);
    expect(riderContributionMg(100, 10, 100)).toBeCloseTo(20, 9);
    expect(riderContributionMg(100, 5, 100)).toBeCloseTo(10, 9);
    expect(riderContributionMg(0, 10, 100)).toBe(0);
  });
});

describe("unknown mass", () => {
  it("adds weights and rider contribution", () => {
    const result = calculateBalance({
      riderMassMg: 10,
      scaleDivisions: 100,
      reading: 35,
      weightsMg: 28_260, // 20 + 5 + 2 + 1 g + 200 + 50 + 10 mg
    });
    expect(result.riderConstantMgPerDiv).toBeCloseTo(0.2, 9);
    expect(result.riderContributionMg).toBeCloseTo(7, 9);
    expect(result.knownMassMg).toBeCloseTo(28_260, 9);
    expect(result.unknownMassMg).toBeCloseTo(28_267, 9);
    expect(result.unknownMassG).toBeCloseTo(28.267, 9);
    expect(result.leastCountMg).toBeCloseTo(0.2, 9);
    expect(result.maxRiderCapacityMg).toBeCloseTo(20, 9);
  });

  it("works with a list of weights", () => {
    const mass = unknownMassMg({ riderMassMg: 5, scaleDivisions: 100, reading: 40, weightsMg: [1000, 500, 200] });
    // 40 x 0.1 mg = 4 mg
    expect(mass).toBeCloseTo(1704, 9);
  });

  it("sums weights", () => {
    expect(sumWeightsMg([1, 2, 3])).toBe(6);
    expect(sumWeightsMg([])).toBe(0);
  });
});

describe("validation", () => {
  const valid = { riderMassMg: "10", scaleDivisions: "100", reading: "35", weightsG: "28.26" };

  it("accepts a valid input", () => {
    const validation = validateCalcInput(valid);
    expect(validation.ok).toBe(true);
    expect(validation.errors).toEqual({});
    const input = toCalcInput(valid);
    expect(input).toEqual({ riderMassMg: 10, scaleDivisions: 100, reading: 35, weightsMg: 28_260 });
  });

  it("rejects empty and malformed fields", () => {
    expect(validateCalcInput({ ...valid, riderMassMg: "" }).errors.riderMassMg).toBe("REQUIRED");
    expect(validateCalcInput({ ...valid, riderMassMg: "abc" }).errors.riderMassMg).toBe("NOT_A_NUMBER");
    expect(validateCalcInput({ ...valid, reading: "3.5" }).errors.reading).toBe("READING_NOT_INTEGER");
  });

  it("rejects out-of-range values", () => {
    expect(validateCalcInput({ ...valid, riderMassMg: "0" }).errors.riderMassMg).toBe("RIDER_TOO_SMALL");
    expect(validateCalcInput({ ...valid, riderMassMg: "150" }).errors.riderMassMg).toBe("RIDER_TOO_LARGE");
    expect(validateCalcInput({ ...valid, scaleDivisions: "5" }).errors.scaleDivisions).toBe("DIVISIONS_TOO_SMALL");
    expect(validateCalcInput({ ...valid, scaleDivisions: "2000" }).errors.scaleDivisions).toBe("DIVISIONS_TOO_LARGE");
    expect(validateCalcInput({ ...valid, scaleDivisions: "100.5" }).errors.scaleDivisions).toBe("DIVISIONS_NOT_INTEGER");
    expect(validateCalcInput({ ...valid, reading: "101" }).errors.reading).toBe("READING_OUT_OF_RANGE");
    expect(validateCalcInput({ ...valid, reading: "-1" }).errors.reading).toBe("READING_OUT_OF_RANGE");
    expect(validateCalcInput({ ...valid, weightsG: "-2" }).errors.weightsMg).toBe("WEIGHTS_NEGATIVE");
    expect(validateCalcInput({ ...valid, weightsG: "1500" }).errors.weightsMg).toBe("WEIGHTS_TOO_LARGE");
  });

  it("returns null from toCalcInput when invalid", () => {
    expect(toCalcInput({ ...valid, reading: "500" })).toBeNull();
  });

  it("has messages for every error code", () => {
    for (const code of ["REQUIRED", "NOT_A_NUMBER", "READING_OUT_OF_RANGE"] as const) {
      expect(CALC_ERROR_MESSAGES[code].en.length).toBeGreaterThan(0);
      expect(CALC_ERROR_MESSAGES[code].bn.length).toBeGreaterThan(0);
    }
  });
});

describe("presentation helpers", () => {
  it("builds the calculation steps", () => {
    const result = calculateBalance({ riderMassMg: 10, scaleDivisions: 100, reading: 35, weightsMg: 28_260 });
    const steps = describeSteps(result);
    expect(steps.riderConstantExpr).toContain("2\\times 10");
    expect(steps.riderConstantValue).toBe("0.2 mg");
    expect(steps.riderConstantG).toBe("0.0002 g");
    expect(steps.riderContributionValue).toBe("7 mg");
    expect(steps.unknownG).toBe("28.267 g");
    expect(steps.unknownMg).toBe("28267 mg");
    expect(steps.leastCountG).toBe("0.0002 g");
    expect(steps.maxCapacityMg).toBe("20 mg");
  });

  it("formats masses", () => {
    expect(formatMg(7)).toBe("7 mg");
    expect(formatMg(12.5)).toBe("12.5 mg");
    expect(formatG(28267)).toBe("28.267 g");
    expect(formatG(2)).toBe("0.002 g");
    expect(trimNumber(12.5000, 4)).toBe("12.5");
    expect(trimNumber(0.00020000000000001, 8)).toBe("0.0002");
    expect(roundTo(0.1 + 0.2, 9)).toBe(0.3);
  });

  it("parses numbers", () => {
    expect(parseNumber("28.26")).toBe(28.26);
    expect(parseNumber("1,000")).toBe(1000);
    expect(parseNumber("")).toBeNaN();
    expect(parseNumber("12a")).toBeNaN();
  });
});