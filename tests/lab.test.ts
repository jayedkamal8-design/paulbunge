import { describe, expect, it } from "vitest";
import { INITIAL_STATE, labReducer, type LabAction, type LabState } from "@/components/AppProviders";
import { WEIGHT_BOX } from "@/data/weights";
import { computeBalanceState, solveForTarget } from "@/lib/simulation";
import { totalWeightsMg } from "@/lib/simulation";

const run = (state: LabState, actions: LabAction[]): LabState =>
  actions.reduce((current, action) => labReducer(current, action), state);

const balance = (state: LabState) =>
  computeBalanceState({
    sampleMassMg: state.sampleMassMg ?? 0,
    weights: state.weights,
    riderMassMg: state.riderMassMg,
    reading: state.reading,
    arrested: state.arrested,
  });

describe("lab reducer — weight box", () => {
  it("adds a weight of the right value and keeps it once", () => {
    let state = run(INITIAL_STATE, [{ type: "placeWeight", defId: "g-50" }]);
    expect(state.weights).toHaveLength(1);
    expect(totalWeightsMg(state.weights)).toBe(50_000);
    expect(balance(state).knownMassMg).toBe(50_000);

    state = run(state, [{ type: "placeWeight", defId: "g-50" }]);
    expect(state.weights).toHaveLength(1); // a 50 g weight exists only once in the box
  });

  it("allows only as many pieces as the box contains", () => {
    // 20 g and 200 mg come in pairs.
    let state = run(INITIAL_STATE, [
      { type: "placeWeight", defId: "g-20" },
      { type: "placeWeight", defId: "g-20" },
      { type: "placeWeight", defId: "g-20" },
    ]);
    expect(state.weights).toHaveLength(2);
    expect(totalWeightsMg(state.weights)).toBe(40_000);

    state = run(state, [
      { type: "placeWeight", defId: "mg-200" },
      { type: "placeWeight", defId: "mg-200" },
      { type: "placeWeight", defId: "mg-200" },
    ]);
    expect(state.weights).toHaveLength(4);
    expect(totalWeightsMg(state.weights)).toBe(40_400);
  });

  it("ignores unknown denominations and removes the requested piece", () => {
    let state = run(INITIAL_STATE, [{ type: "placeWeight", defId: "nope" }]);
    expect(state.weights).toHaveLength(0);

    state = run(state, [
      { type: "placeWeight", defId: "g-100" },
      { type: "placeWeight", defId: "g-10" },
      { type: "placeWeight", defId: "mg-1" },
    ]);
    expect(totalWeightsMg(state.weights)).toBe(110_001);

    const key = state.weights.find((piece) => piece.defId === "g-10")!.key;
    state = run(state, [{ type: "removeWeight", key }]);
    expect(totalWeightsMg(state.weights)).toBe(100_001);

    state = run(state, [{ type: "clearWeights" }]);
    expect(state.weights).toHaveLength(0);
  });

  it("never exceeds the mass the box can supply", () => {
    const boxTotal = WEIGHT_BOX.reduce((total, def) => total + def.valueMg * def.count, 0);
    const actions: LabAction[] = [];
    for (const def of WEIGHT_BOX) {
      for (let i = 0; i < def.count + 1; i += 1) actions.push({ type: "placeWeight", defId: def.id });
    }
    const state = run(INITIAL_STATE, actions);
    expect(totalWeightsMg(state.weights)).toBe(boxTotal);
  });
});

describe("lab reducer — rider and balance", () => {
  it("clamps the rider reading to 0..100", () => {
    expect(run(INITIAL_STATE, [{ type: "setReading", reading: -5 }]).reading).toBe(0);
    expect(run(INITIAL_STATE, [{ type: "setReading", reading: 137 }]).reading).toBe(100);
    expect(run(INITIAL_STATE, [{ type: "setReading", reading: 35 }]).reading).toBe(35);
  });

  it("applies the rider constant through the shared engine", () => {
    const state = run(INITIAL_STATE, [
      { type: "setRiderMass", massMg: 10 },
      { type: "setReading", reading: 35 },
    ]);
    expect(balance(state).riderContributionMg).toBeCloseTo(7, 9);
    const five = run(state, [
      { type: "setRiderMass", massMg: 5 },
      { type: "setReading", reading: 35 },
    ]);
    expect(balance(five).riderContributionMg).toBeCloseTo(3.5, 9);
  });

  it("locks the beam when arrested", () => {
    const state = run(INITIAL_STATE, [{ type: "setDemoSample", massMg: 5_000 }, { type: "toggleArrest" }]);
    expect(state.arrested).toBe(true);
    expect(balance(state).status).toBe("arrested");
    expect(balance(state).beamAngleDeg).toBe(0);
  });

  it("selects and clears the selected component", () => {
    expect(run(INITIAL_STATE, [{ type: "select", id: "rider" }]).selected).toBe("rider");
    expect(run(INITIAL_STATE, [{ type: "select", id: null }]).selected).toBeNull();
  });
});

describe("lab reducer — guided experiment", () => {
  const start = () =>
    labReducer(INITIAL_STATE, {
      type: "startExperiment",
      targetMassMg: 5_007,
      seed: 42,
      label: { en: "Sample", bn: "নমুনা" },
    });

  it("starts clean and with the beam arrested", () => {
    const state = start();
    expect(state.experiment.active).toBe(true);
    expect(state.experiment.samplePlaced).toBe(false);
    expect(state.weights).toHaveLength(0);
    expect(state.reading).toBe(0);
    expect(state.arrested).toBe(true);
    expect(state.levelOffset).not.toBe(0);
    expect(state.experiment.targetMassMg).toBe(5_007);
  });

  it("requires levelling and an unarrested empty balance before zeroing", () => {
    let state = start();
    state = run(state, [{ type: "toggleArrest" }]);
    expect(state.experiment.zeroed).toBe(false); // base is still tilted

    state = run(state, [{ type: "setLevel", offset: 0 }]);
    expect(state.experiment.zeroed).toBe(true);

    state = run(state, [{ type: "placeWeight", defId: "mg-10" }]);
    expect(state.experiment.zeroed).toBe(false); // weights disturb the zero

    state = run(state, [{ type: "clearWeights" }, { type: "setReading", reading: 40 }]);
    expect(state.experiment.zeroed).toBe(false); // rider away from 0 breaks the zero
  });

  it("places the sample only once", () => {
    let state = start();
    state = run(state, [{ type: "placeSample" }]);
    expect(state.experiment.samplePlaced).toBe(true);
    expect(state.sampleMassMg).toBe(5_007);
    state = run(state, [{ type: "placeSample" }]);
    expect(state.sampleMassMg).toBe(5_007);
  });

  it("reaches equilibrium only with a true balance, and finishes only then", () => {
    const target = 5_007;
    const solution = solveForTarget(target, 10, WEIGHT_BOX);
    expect(solution.ok).toBe(true);

    let state = start();
    state = run(state, [
      { type: "toggleArrest" },
      { type: "setLevel", offset: 0 },
      { type: "placeSample" },
    ]);
    for (const piece of solution.weights) {
      state = run(state, [{ type: "placeWeight", defId: piece.defId }]);
    }
    state = run(state, [
      { type: "setRiderMass", massMg: 10 },
      { type: "setReading", reading: solution.reading },
    ]);

    expect(balance(state).isBalanced).toBe(true);
    expect(state.experiment.equilibriumReached).toBe(true);

    // finishing while the beam is still arrested is refused
    const arrested = run(state, [{ type: "toggleArrest" }]);
    expect(run(arrested, [{ type: "finishExperiment" }]).experiment.finished).toBe(false);

    const finished = run(state, [{ type: "finishExperiment" }]);
    expect(finished.experiment.finished).toBe(true);
  });

  it("does not finish an unbalanced experiment", () => {
    let state = run(start(), [
      { type: "toggleArrest" },
      { type: "setLevel", offset: 0 },
      { type: "placeSample" },
    ]);
    state = run(state, [{ type: "finishExperiment" }]);
    expect(state.experiment.finished).toBe(false);
  });

  it("reset clears the experiment, weights, rider and selection", () => {
    let state = run(start(), [
      { type: "toggleArrest" },
      { type: "setLevel", offset: 0 },
      { type: "placeSample" },
      { type: "placeWeight", defId: "g-50" },
      { type: "setReading", reading: 20 },
      { type: "select", id: "rider" },
    ]);
    state = run(state, [{ type: "resetBalance" }]);
    expect(state.experiment.active).toBe(false);
    expect(state.weights).toHaveLength(0);
    expect(state.reading).toBe(0);
    expect(state.sampleMassMg).toBeNull();
    expect(state.arrested).toBe(false);
    expect(state.levelOffset).toBe(0);
  });

  it("refuses a demo sample while an experiment is running", () => {
    const state = run(start(), [{ type: "setDemoSample", massMg: 1_000 }]);
    expect(state.sampleMassMg).toBeNull();
  });
});