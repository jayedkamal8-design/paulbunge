/**
 * Shared geometry of the Paul-Bunge balance drawing.
 *
 * The SVG uses a fixed viewBox of 1000 x 760 user units. The beam pivots at
 * PIVOT; its local x axis runs from 0 (left end of the scale) to 100 (right
 * end of the scale). These functions are the single source of truth for the
 * mapping between a rider reading and an x position, so the drawing, the drag
 * handler and the tests can never disagree.
 */

import { SCALE_DIVISIONS_DEFAULT } from "./engine";

export const VIEWBOX = { width: 1000, height: 760 };

export const PIVOT = { x: 500, y: 132 };

/** Distance from the pivot to each pan hanger, in user units. */
export const BEAM_HALF_LENGTH = 350;

/** Beam-local x coordinate of the 0 mark and of the 100 mark. */
export const SCALE_START_X = 170;
export const SCALE_END_X = 830;

export const POINTER_LENGTH = 400;

export const MAX_BEAM_ANGLE_DEG = 6;
/** Degrees of beam rotation per mg of imbalance (a visual scale, see docs). */
export const BEAM_DEGREES_PER_MG = 1.2;

/** Beam-local x for a given rider reading. */
export function readingToX(reading: number, divisions: number = SCALE_DIVISIONS_DEFAULT): number {
  return SCALE_START_X + ((SCALE_END_X - SCALE_START_X) * reading) / divisions;
}

/** Rider reading for a beam-local x (not clamped, not rounded). */
export function xToReading(x: number, divisions: number = SCALE_DIVISIONS_DEFAULT): number {
  return ((x - SCALE_START_X) / (SCALE_END_X - SCALE_START_X)) * divisions;
}

/** Clamps and rounds a reading to a valid scale division (0 .. divisions). */
export function clampReading(reading: number, divisions: number = SCALE_DIVISIONS_DEFAULT): number {
  if (!Number.isFinite(reading)) return 0;
  return Math.min(divisions, Math.max(0, Math.round(reading)));
}

/**
 * Converts a pointer position in SVG user units into a beam-local x value.
 * The beam group is rotated about PIVOT by `beamAngleDeg` degrees, so the
 * inverse rotation brings the pointer back into the beam's own coordinates.
 */
export function svgPointToBeamLocalX(
  svgX: number,
  svgY: number,
  beamAngleDeg: number,
): number {
  const dx = svgX - PIVOT.x;
  const dy = svgY - PIVOT.y;
  const angle = (beamAngleDeg * Math.PI) / 180;
  const cos = Math.cos(-angle);
  const sin = Math.sin(-angle);
  // Inverse rotation of the SVG rotation matrix (y grows downwards).
  return PIVOT.x + dx * cos - dy * sin;
}

/** Beam end positions in SVG user units for a given rotation. */
export function beamEndPoints(beamAngleDeg: number): { left: { x: number; y: number }; right: { x: number; y: number } } {
  const angle = (beamAngleDeg * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    left: {
      x: PIVOT.x - BEAM_HALF_LENGTH * cos,
      y: PIVOT.y - BEAM_HALF_LENGTH * sin,
    },
    right: {
      x: PIVOT.x + BEAM_HALF_LENGTH * cos,
      y: PIVOT.y + BEAM_HALF_LENGTH * sin,
    },
  };
}

/** Pointer tip position in SVG user units. */
export function pointerTip(beamAngleDeg: number): { x: number; y: number } {
  const angle = (beamAngleDeg * Math.PI) / 180;
  return {
    x: PIVOT.x - POINTER_LENGTH * Math.sin(angle),
    y: PIVOT.y + POINTER_LENGTH * Math.cos(angle),
  };
}