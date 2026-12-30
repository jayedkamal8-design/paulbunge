import { describe, expect, it } from "vitest";
import {
  PIVOT,
  SCALE_END_X,
  SCALE_START_X,
  beamEndPoints,
  clampReading,
  pointerTip,
  readingToX,
  svgPointToBeamLocalX,
  xToReading,
} from "@/lib/geometry";

describe("scale mapping", () => {
  it("maps 0 to the left end and 100 to the right end", () => {
    expect(readingToX(0)).toBe(SCALE_START_X);
    expect(readingToX(100)).toBe(SCALE_END_X);
    expect(readingToX(50)).toBe(500);
    expect(readingToX(0)).toBe(170);
    expect(readingToX(100)).toBe(830);
  });

  it("is invertible", () => {
    for (const reading of [0, 1, 17, 33, 50, 87, 100]) {
      expect(xToReading(readingToX(reading))).toBeCloseTo(reading, 9);
    }
  });

  it("clamps and rounds readings", () => {
    expect(clampReading(-5)).toBe(0);
    expect(clampReading(150)).toBe(100);
    expect(clampReading(49.4)).toBe(49);
    expect(clampReading(49.6)).toBe(50);
    expect(clampReading(Number.NaN)).toBe(0);
    expect(clampReading(70, 200)).toBe(70);
  });
});

describe("rotated beam geometry", () => {
  it("recovers the beam-local x of a point on a rotated beam", () => {
    for (const angle of [-6, -2.5, 0, 1.5, 6]) {
      for (const reading of [0, 25, 50, 100]) {
        const localX = readingToX(reading);
        const theta = (angle * Math.PI) / 180;
        const dx = localX - PIVOT.x;
        const dy = 0;
        // forward rotation (SVG, clockwise positive)
        const svgX = PIVOT.x + dx * Math.cos(theta) - dy * Math.sin(theta);
        const svgY = PIVOT.y + dx * Math.sin(theta) + dy * Math.cos(theta);
        expect(svgPointToBeamLocalX(svgX, svgY, angle)).toBeCloseTo(localX, 6);
        expect(xToReading(svgPointToBeamLocalX(svgX, svgY, angle))).toBeCloseTo(reading, 6);
      }
    }
  });

  it("computes beam ends and pointer tip", () => {
    const ends = beamEndPoints(0);
    expect(ends.left).toEqual({ x: 150, y: PIVOT.y });
    expect(ends.right).toEqual({ x: 850, y: PIVOT.y });
    const tip = pointerTip(0);
    expect(tip.x).toBe(PIVOT.x);
    expect(tip.y).toBe(PIVOT.y + 400);

    const tilted = beamEndPoints(6);
    expect(tilted.right.y).toBeGreaterThan(PIVOT.y); // right end moves down
    expect(tilted.left.y).toBeLessThan(PIVOT.y); // left end moves up
    const tipTilted = pointerTip(6);
    expect(tipTilted.x).toBeLessThan(PIVOT.x); // pointer tip swings left
  });
});