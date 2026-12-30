import type { PlacedWeight, RiderOption, WeightDef } from "@/types";

/**
 * Virtual weight box of a Paul-Bunge chemical balance.
 *
 * The denominations follow the standard 5 : 2 : 2 : 1 series used by the
 * weight boxes supplied with chemical balances in Bangladeshi college
 * laboratories (see SCIENTIFIC_REFERENCE.md, section 3). The milligram weights
 * take the weighing down to 1 mg; the rider then supplies the last 0.1 mg.
 */
export const WEIGHT_BOX: WeightDef[] = [
  // Gram weights
  { id: "g-100", valueMg: 100_000, count: 1, group: "gram", labelEn: "100 g", labelBn: "১০০ গ্রাম" },
  { id: "g-50", valueMg: 50_000, count: 1, group: "gram", labelEn: "50 g", labelBn: "৫০ গ্রাম" },
  { id: "g-20", valueMg: 20_000, count: 2, group: "gram", labelEn: "20 g", labelBn: "২০ গ্রাম" },
  { id: "g-10", valueMg: 10_000, count: 1, group: "gram", labelEn: "10 g", labelBn: "১০ গ্রাম" },
  { id: "g-5", valueMg: 5_000, count: 1, group: "gram", labelEn: "5 g", labelBn: "৫ গ্রাম" },
  { id: "g-2", valueMg: 2_000, count: 2, group: "gram", labelEn: "2 g", labelBn: "২ গ্রাম" },
  { id: "g-1", valueMg: 1_000, count: 1, group: "gram", labelEn: "1 g", labelBn: "১ গ্রাম" },
  // Milligram weights
  { id: "mg-500", valueMg: 500, count: 1, group: "milligram", labelEn: "500 mg", labelBn: "৫০০ মিগ্রা" },
  { id: "mg-200", valueMg: 200, count: 2, group: "milligram", labelEn: "200 mg", labelBn: "২০০ মিগ্রা" },
  { id: "mg-100", valueMg: 100, count: 1, group: "milligram", labelEn: "100 mg", labelBn: "১০০ মিগ্রা" },
  { id: "mg-50", valueMg: 50, count: 1, group: "milligram", labelEn: "50 mg", labelBn: "৫০ মিগ্রা" },
  { id: "mg-20", valueMg: 20, count: 2, group: "milligram", labelEn: "20 mg", labelBn: "২০ মিগ্রা" },
  { id: "mg-10", valueMg: 10, count: 1, group: "milligram", labelEn: "10 mg", labelBn: "১০ মিগ্রা" },
  { id: "mg-5", valueMg: 5, count: 1, group: "milligram", labelEn: "5 mg", labelBn: "৫ মিগ্রা" },
  { id: "mg-2", valueMg: 2, count: 2, group: "milligram", labelEn: "2 mg", labelBn: "২ মিগ্রা" },
  { id: "mg-1", valueMg: 1, count: 1, group: "milligram", labelEn: "1 mg", labelBn: "১ মিগ্রা" },
];

/** Total mass the weight box can supply, in mg. */
export const WEIGHT_BOX_TOTAL_MG = WEIGHT_BOX.reduce((total, def) => total + def.valueMg * def.count, 0);

/**
 * Riders kept in the weight box. The NCTB textbook names a 5 mg and a 10 mg
 * rider; a 20 mg rider is included because board questions also use it.
 */
export const RIDER_OPTIONS: RiderOption[] = [
  { id: "rider-5", massMg: 5, labelEn: "5 mg rider", labelBn: "৫ মিগ্রা রাইডার" },
  { id: "rider-10", massMg: 10, labelEn: "10 mg rider", labelBn: "১০ মিগ্রা রাইডার" },
  { id: "rider-20", massMg: 20, labelEn: "20 mg rider", labelBn: "২০ মিগ্রা রাইডার" },
];

export const DEFAULT_RIDER_MASS_MG = 10;

export function weightById(id: string): WeightDef | undefined {
  return WEIGHT_BOX.find((def) => def.id === id);
}

export function riderByMass(massMg: number): RiderOption | undefined {
  return RIDER_OPTIONS.find((option) => option.massMg === massMg);
}

/** Counts how many pieces of a given denomination are still in the box. */
export function remainingCount(def: WeightDef, placed: PlacedWeight[]): number {
  const used = placed.filter((piece) => piece.defId === def.id).length;
  return def.count - used;
}

/** Builds a unique key for the next free piece of a denomination. */
export function nextPieceKey(def: WeightDef, placed: PlacedWeight[]): string {
  const used = placed.filter((piece) => piece.defId === def.id).length;
  return `${def.id}#${used + 1}`;
}