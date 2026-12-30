/**
 * Unit helpers for the Paul-Bunge balance.
 * All internal calculations use milligrams (mg); grams are used for display.
 */

export const MG_PER_G = 1000;

export function gToMg(g: number): number {
  return g * MG_PER_G;
}

export function mgToG(mg: number): number {
  return mg / MG_PER_G;
}

/** Rounds to a fixed number of decimals without floating point noise. */
export function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

/** Removes trailing zeros: 12.500 -> "12.5". */
export function trimNumber(value: number, maxDecimals = 4): string {
  const rounded = roundTo(value, maxDecimals);
  return rounded.toFixed(maxDecimals).replace(/\.?0+$/, "");
}

/** Formats a mass given in mg as "12.5 mg". */
export function formatMg(mg: number, maxDecimals = 4): string {
  return `${trimNumber(mg, maxDecimals)} mg`;
}

/** Formats a mass given in mg as grams, e.g. "0.0125 g". */
export function formatG(mg: number, maxDecimals = 6): string {
  return `${trimNumber(mgToG(mg), maxDecimals)} g`;
}

/** Both units, e.g. "12.5 mg (0.0125 g)". */
export function formatBoth(mg: number): string {
  return `${formatMg(mg)} (${formatG(mg)})`;
}

/** Value in grams as a string with the precision of the instrument. */
export function gValue(mg: number, maxDecimals = 6): string {
  return trimNumber(mgToG(mg), maxDecimals);
}

/** Parses a user supplied decimal string into a number, or NaN when invalid. */
export function parseNumber(raw: string): number {
  const cleaned = raw.trim().replace(/,/g, "");
  if (cleaned === "") return Number.NaN;
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(cleaned)) return Number.NaN;
  return Number(cleaned);
}

/** True when two masses agree to within a millionth of a milligram. */
export function massesEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 1e-6;
}

/** "1.0000" style fixed formatting for readings. */
export function formatFixed(value: number, decimals: number): string {
  return value.toFixed(decimals);
}