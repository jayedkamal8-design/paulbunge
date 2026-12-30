import type { Bilingual } from "@/types";

export interface FormulaSymbol {
  symbol: string;
  meaning: Bilingual;
  unit: string;
}

export interface FormulaEntry {
  id: string;
  name: Bilingual;
  /** KaTeX source of the main expression. */
  expression: string;
  /** Optional second form (for example the same law in grams). */
  alternate?: { label: Bilingual; expression: string };
  symbols: FormulaSymbol[];
  whenUsed: Bilingual;
  example: {
    statement: Bilingual;
    steps: Bilingual[];
    answer: Bilingual;
  };
  /** Numbers of the worked example, re-checked against the engine by the tests. */
  check: { riderMassMg: number; reading: number; weightsMg: number; expectedUnknownG: number };
}

export const FORMULAS: FormulaEntry[] = [
  {
    id: "rider-constant",
    name: { en: "Rider constant", bn: "রাইডার ধ্রুবক" },
    expression: String.raw`R = \frac{2w}{N}`,
    alternate: {
      label: { en: "In grams per division", bn: "গ্রামে প্রতি ভাগে" },
      expression: String.raw`R\,(\text{g}) = \frac{2w}{N \times 1000}`,
    },
    symbols: [
      { symbol: "R", meaning: { en: "Rider constant: the extra mass represented by one scale division", bn: "রাইডার ধ্রুবক: প্রতি একটি স্কেল ভাগের দ্বারা প্রতিনিধিত অতিরিক্ত ভর" }, unit: "mg / division" },
      { symbol: "w", meaning: { en: "Mass of the rider", bn: "রাইডারের ভর" }, unit: "mg" },
      { symbol: "N", meaning: { en: "Number of scale divisions on the beam (100 for a Paul-Bunge balance)", bn: "বীমের স্কেলের ভাগ সংখ্যা (পল-বুঙ্গি ব্যালেন্সে ১০০)" }, unit: "division" },
    ],
    whenUsed: {
      en: "Before any weighing, to find out how much mass one division of the scale represents for the rider that is being used.",
      bn: "ওজন শুরুর আগে, ব্যবহৃত রাইডারের জন্য স্কেলের এক ভাগ কত ভর বোঝায় তা জানতে।",
    },
    example: {
      statement: {
        en: "A 10 mg rider is used on the 100-division scale. Find the rider constant.",
        bn: "১০০-ভাগ স্কেলে ১০ মিগ্রা রাইডার ব্যবহার করা হলো। রাইডার ধ্রুবক নির্ণয় কর।",
      },
      steps: [
        { en: "R = 2w/N = (2 × 10 mg) / 100", bn: "R = 2w/N = (2 × ১০ মিগ্রা) / ১০০" },
        { en: "R = 20 mg / 100 = 0.2 mg per division", bn: "R = ২০ মিগ্রা / ১০০ = প্রতি ভাগে ০.২ মিগ্রা" },
        { en: "In grams: 0.2 mg ÷ 1000 = 0.0002 g per division", bn: "গ্রামে: ০.২ মিগ্রা ÷ ১০০০ = প্রতি ভাগে ০.০০০২ গ্রাম" },
      ],
      answer: { en: "R = 0.2 mg = 0.0002 g per division", bn: "R = ০.২ মিগ্রা = প্রতি ভাগে ০.০০০২ গ্রাম" },
    },
    check: { riderMassMg: 10, reading: 0, weightsMg: 0, expectedUnknownG: 0 },
  },
  {
    id: "rider-contribution",
    name: { en: "Rider contribution (rider reading × constant)", bn: "রাইডারের অবদান (পাঠ × ধ্রুবক)" },
    expression: String.raw`m_r = r \times R = \frac{2wr}{N}`,
    symbols: [
      { symbol: "m_r", meaning: { en: "Mass added by the rider", bn: "রাইডারের দ্বারা যোগ হওয়া ভর" }, unit: "mg" },
      { symbol: "r", meaning: { en: "Rider reading on the beam scale", bn: "বীম স্কেলে রাইডারের পাঠ" }, unit: "division" },
      { symbol: "R", meaning: { en: "Rider constant", bn: "রাইডার ধ্রুবক" }, unit: "mg / division" },
      { symbol: "w, N", meaning: { en: "Rider mass and number of divisions", bn: "রাইডারের ভর ও ভাগ সংখ্যা" }, unit: "mg, division" },
    ],
    whenUsed: {
      en: "After the pointer has come to rest on zero: to convert the position of the rider into a mass.",
      bn: "সূচক শূন্যে থেমে যাওয়ার পর: রাইডারের অবস্থানকে ভরে রূপান্তর করতে।",
    },
    example: {
      statement: {
        en: "A 10 mg rider (R = 0.2 mg per division) rests on the 35 mark. Find its contribution.",
        bn: "১০ মিগ্রা রাইডার (R = প্রতি ভাগে ০.২ মিগ্রা) ৩৫ নম্বর দাগে আছে। এর অবদান নির্ণয় কর।",
      },
      steps: [
        { en: "m_r = r × R = 35 × 0.2 mg", bn: "m_r = r × R = ৩৫ × ০.২ মিগ্রা" },
        { en: "m_r = 7 mg", bn: "m_r = ৭ মিগ্রা" },
        { en: "In grams: 7 mg ÷ 1000 = 0.007 g", bn: "গ্রামে: ৭ মিগ্রা ÷ ১০০০ = ০.০০৭ গ্রাম" },
      ],
      answer: { en: "m_r = 7 mg = 0.007 g", bn: "m_r = ৭ মিগ্রা = ০.০০৭ গ্রাম" },
    },
    check: { riderMassMg: 10, reading: 35, weightsMg: 0, expectedUnknownG: 0.007 },
  },
  {
    id: "unknown-mass",
    name: { en: "Unknown mass", bn: "অজানা ভর" },
    expression: String.raw`m = W + rR = W + \frac{2wr}{N}`,
    alternate: {
      label: { en: "In grams", bn: "গ্রামে" },
      expression: String.raw`m\,(\text{g}) = W\,(\text{g}) + \frac{2wr}{N \times 1000}`,
    },
    symbols: [
      { symbol: "m", meaning: { en: "Mass of the substance on the left pan", bn: "বাম পাল্লার পদার্থের ভর" }, unit: "g" },
      { symbol: "W", meaning: { en: "Total mass of the weights on the right pan", bn: "ডান পাল্লার বাটখারার মোট ভর" }, unit: "g" },
      { symbol: "r", meaning: { en: "Rider reading", bn: "রাইডারের পাঠ" }, unit: "division" },
      { symbol: "R", meaning: { en: "Rider constant", bn: "রাইডার ধ্রুবক" }, unit: "mg / division" },
      { symbol: "w, N", meaning: { en: "Rider mass and number of scale divisions", bn: "রাইডারের ভর ও স্কেলের ভাগ সংখ্যা" }, unit: "mg, division" },
    ],
    whenUsed: {
      en: "At the end of every weighing, when the pointer rests on zero. This is the working formula of the Paul-Bunge balance.",
      bn: "প্রতিটি ওজনের শেষে, সূচক শূন্যে থামলে। এটিই পল-বুঙ্গি ব্যালেন্সের মূল সূত্র।",
    },
    example: {
      statement: {
        en: "Weights 20 g + 5 g + 2 g + 1 g + 200 mg + 50 mg + 10 mg are on the right pan. A 10 mg rider (R = 0.2 mg per division) rests on the 35 mark. Find the mass of the substance.",
        bn: "ডান পাল্লায় ২০ + ৫ + ২ + ১ গ্রাম ও ২০০ + ৫০ + ১০ মিগ্রা বাটখারা আছে। ১০ মিগ্রা রাইডার (R = প্রতি ভাগে ০.২ মিগ্রা) ৩৫ নম্বর দাগে আছে। পদার্থের ভর নির্ণয় কর।",
      },
      steps: [
        { en: "W = 20 + 5 + 2 + 1 = 28 g; 200 + 50 + 10 = 260 mg = 0.260 g → W = 28.260 g", bn: "W = ২০ + ৫ + ২ + ১ = ২৮ গ্রাম; ২০০ + ৫০ + ১০ = ২৬০ মিগ্রা = ০.২৬০ গ্রাম → W = ২৮.২৬০ গ্রাম" },
        { en: "R = 2w/N = (2 × 10)/100 = 0.2 mg = 0.0002 g per division", bn: "R = 2w/N = (2 × ১০)/১০০ = ০.২ মিগ্রা = প্রতি ভাগে ০.০০০২ গ্রাম" },
        { en: "rR = 35 × 0.2 mg = 7 mg = 0.007 g", bn: "rR = ৩৫ × ০.২ মিগ্রা = ৭ মিগ্রা = ০.০০৭ গ্রাম" },
        { en: "m = W + rR = 28.260 + 0.007 = 28.267 g", bn: "m = W + rR = ২৮.২৬০ + ০.০০৭ = ২৮.২৬৭ গ্রাম" },
      ],
      answer: { en: "m = 28.267 g", bn: "m = ২৮.২৬৭ গ্রাম" },
    },
    check: { riderMassMg: 10, reading: 35, weightsMg: 28_260, expectedUnknownG: 28.267 },
  },
  {
    id: "known-mass",
    name: { en: "Known mass (sum of the weights)", bn: "জানা ভর (বাটখারার যোগফল)" },
    expression: String.raw`W = \sum_{i=1}^{n} w_i`,
    symbols: [
      { symbol: "W", meaning: { en: "Total mass of the weights placed on the right pan", bn: "ডান পাল্লায় রাখা বাটখারার মোট ভর" }, unit: "g" },
      { symbol: "w_i", meaning: { en: "Mass of the i-th weight", bn: "i-তম বাটখারার ভর" }, unit: "g" },
      { symbol: "n", meaning: { en: "Number of weights used", bn: "ব্যবহৃত বাটখারার সংখ্যা" }, unit: "–" },
    ],
    whenUsed: {
      en: "Whenever several weights are used together; the box follows the 5 : 2 : 2 : 1 series so that any mass can be built.",
      bn: "একাধিক বাটখারা একসাথে ব্যবহারের সময়; বাক্সে ৫ : ২ : ২ : ১ ক্রম থাকে বলে যেকোনো ভর তৈরি করা যায়।",
    },
    example: {
      statement: {
        en: "Find the total mass of 20 g, 5 g, 2 g, 1 g, 200 mg, 50 mg and 10 mg.",
        bn: "২০ গ্রাম, ৫ গ্রাম, ২ গ্রাম, ১ গ্রাম, ২০০ মিগ্রা, ৫০ মিগ্রা ও ১০ মিগ্রার মোট ভর নির্ণয় কর।",
      },
      steps: [
        { en: "Gram weights: 20 + 5 + 2 + 1 = 28 g", bn: "গ্রাম বাটখারা: ২০ + ৫ + ২ + ১ = ২৮ গ্রাম" },
        { en: "Milligram weights: 200 + 50 + 10 = 260 mg = 0.260 g", bn: "মিগ্রা বাটখারা: ২০০ + ৫০ + ১০ = ২৬০ মিগ্রা = ০.২৬০ গ্রাম" },
        { en: "W = 28 + 0.260 = 28.260 g", bn: "W = ২৮ + ০.২৬০ = ২৮.২৬০ গ্রাম" },
      ],
      answer: { en: "W = 28.260 g", bn: "W = ২৮.২৬০ গ্রাম" },
    },
    check: { riderMassMg: 10, reading: 0, weightsMg: 28_260, expectedUnknownG: 28.26 },
  },
  {
    id: "least-count",
    name: { en: "Least count (smallest measurable mass)", bn: "লঘিষ্ঠ গণন (সর্বনিম্ন পরিমাপযোগ্য ভর)" },
    expression: String.raw`\text{LC} = R = \frac{2w}{N}`,
    symbols: [
      { symbol: "LC", meaning: { en: "Smallest mass difference the balance can show, equal to one division of the rider scale", bn: "ব্যালেন্স যে সবচেয়ে ছোট ভর পার্থক্য দেখাতে পারে, যা রাইডার স্কেলের এক ভাগের সমান" }, unit: "mg" },
      { symbol: "R", meaning: { en: "Rider constant", bn: "রাইডার ধ্রুবক" }, unit: "mg / division" },
      { symbol: "w, N", meaning: { en: "Rider mass and number of divisions", bn: "রাইডারের ভর ও ভাগ সংখ্যা" }, unit: "mg, division" },
    ],
    whenUsed: {
      en: "To state how precise the balance is. A finer rider constant gives a more sensitive balance.",
      bn: "ব্যালেন্স কত সূক্ষ্ম তা বলতে। রাইডার ধ্রুবক যত ছোট, ব্যালেন্স তত সংবেদনশীল।",
    },
    example: {
      statement: {
        en: "What is the least count of the balance when a 5 mg rider is used?",
        bn: "৫ মিগ্রা রাইডার ব্যবহার করলে ব্যালেন্সের লঘিষ্ঠ গণন কত?",
      },
      steps: [
        { en: "LC = R = 2w/N = (2 × 5 mg)/100", bn: "LC = R = 2w/N = (2 × ৫ মিগ্রা)/১০০" },
        { en: "LC = 10 mg / 100 = 0.1 mg", bn: "LC = ১০ মিগ্রা / ১০০ = ০.১ মিগ্রা" },
        { en: "In grams: 0.1 mg ÷ 1000 = 0.0001 g", bn: "গ্রামে: ০.১ মিগ্রা ÷ ১০০০ = ০.০০০১ গ্রাম" },
      ],
      answer: { en: "LC = 0.1 mg = 0.0001 g", bn: "LC = ০.১ মিগ্রা = ০.০০০১ গ্রাম" },
    },
    check: { riderMassMg: 5, reading: 1, weightsMg: 0, expectedUnknownG: 0.0001 },
  },
  {
    id: "rider-capacity",
    name: { en: "Maximum rider capacity (rider at the 100 mark)", bn: "রাইডারের সর্বোচ্চ সক্ষমতা (১০০ নম্বর দাগে)" },
    expression: String.raw`m_{\max} = N \times R = 2w`,
    symbols: [
      { symbol: "m_max", meaning: { en: "Largest mass the rider can supply", bn: "রাইডার সর্বোচ্চ যে ভর দিতে পারে" }, unit: "mg" },
      { symbol: "N", meaning: { en: "Number of scale divisions", bn: "স্কেলের ভাগ সংখ্যা" }, unit: "division" },
      { symbol: "R", meaning: { en: "Rider constant", bn: "রাইডার ধ্রুবক" }, unit: "mg / division" },
      { symbol: "w", meaning: { en: "Rider mass", bn: "রাইডারের ভর" }, unit: "mg" },
    ],
    whenUsed: {
      en: "To know when the rider is no longer enough and a milligram weight must be added instead.",
      bn: "কখন রাইডার যথেষ্ট নয় এবং মিগ্রা বাটখারা দিতে হবে তা জানতে।",
    },
    example: {
      statement: {
        en: "A 10 mg rider is moved from the 0 mark to the 100 mark. How much extra mass does it supply?",
        bn: "১০ মিগ্রা রাইডারকে ০ দাগ থেকে ১০০ দাগে সরালে কত অতিরিক্ত ভর পাওয়া যায়?",
      },
      steps: [
        { en: "R = 2w/N = (2 × 10)/100 = 0.2 mg per division", bn: "R = 2w/N = (2 × ১০)/১০০ = প্রতি ভাগে ০.২ মিগ্রা" },
        { en: "m_max = N × R = 100 × 0.2 mg = 20 mg", bn: "m_max = N × R = ১০০ × ০.২ মিগ্রা = ২০ মিগ্রা" },
        { en: "Note that m_max = 2w: the rider is zeroed on the left end, so it crosses the whole beam.", bn: "লক্ষ করো m_max = 2w: রাইডার বাম প্রান্তে শূন্যীকৃত, তাই পুরো বীম জুড়ে সরে।" },
      ],
      answer: { en: "m_max = 20 mg = 0.02 g", bn: "m_max = ২০ মিগ্রা = ০.০২ গ্রাম" },
    },
    check: { riderMassMg: 10, reading: 100, weightsMg: 0, expectedUnknownG: 0.02 },
  },
  {
    id: "torque-balance",
    name: { en: "Condition of balance (equal torques)", bn: "সাম্যাবস্থার শর্ত (সমান টর্ক)" },
    expression: String.raw`m_1 d_1 = m_2 d_2 \quad \Longrightarrow \quad m_1 = m_2 \ \ (d_1 = d_2)`,
    symbols: [
      { symbol: "m_1", meaning: { en: "Mass on the left pan (sample)", bn: "বাম পাল্লার ভর (নমুনা)" }, unit: "g" },
      { symbol: "m_2", meaning: { en: "Effective mass on the right pan (weights + rider)", bn: "ডান পাল্লার কার্যকর ভর (বাটখারা + রাইডার)" }, unit: "g" },
      { symbol: "d_1, d_2", meaning: { en: "Distance of each pan from the knife edge; equal in this balance", bn: "ছুরির প্রান্ত থেকে প্রতিটি পাল্লার দূরত্ব; এই ব্যালেন্সে সমান" }, unit: "cm" },
    ],
    whenUsed: {
      en: "To explain why the unknown mass equals the known mass when the beam is level: the two arms are equal, so equal torques mean equal masses.",
      bn: "বীম সমতলে থাকলে অজানা ভর জানা ভরের সমান কেন তা ব্যাখ্যা করতে: দুই বাহু সমান, তাই সমান টর্ক মানেই সমান ভর।",
    },
    example: {
      statement: {
        en: "A 10 mg rider sits on the 0 mark and the beam is level with empty pans. The sample is then placed on the left pan. What must be placed on the right pan?",
        bn: "রাইডার ০ দাগে আছে এবং ফাঁকা পাল্লায় বীম সমতলে আছে। এরপর বাম পাল্লায় নমুনা রাখা হলো। ডান পাল্লায় কী রাখতে হবে?",
      },
      steps: [
        { en: "Torques balance when m_left × d = m_right × d", bn: "m_left × d = m_right × d হলে টর্ক সমান" },
        { en: "Since d is the same on both sides, m_left = m_right", bn: "দূরত্ব d দুই পাশে সমান, তাই m_left = m_right" },
        { en: "m_right is made up of the weights W plus the rider contribution rR", bn: "m_right গঠিত হয় বাটখারা W এবং রাইডারের অবদান rR দিয়ে" },
      ],
      answer: { en: "m_sample = W + rR", bn: "m_sample = W + rR" },
    },
    check: { riderMassMg: 10, reading: 0, weightsMg: 0, expectedUnknownG: 0 },
  },
  {
    id: "unit-conversion",
    name: { en: "Milligram–gram conversion", bn: "মিগ্রা–গ্রাম রূপান্তর" },
    expression: String.raw`m\,(\text{g}) = \frac{m\,(\text{mg})}{1000}`,
    symbols: [
      { symbol: "m (g)", meaning: { en: "Mass in grams", bn: "গ্রামে ভর" }, unit: "g" },
      { symbol: "m (mg)", meaning: { en: "Mass in milligrams", bn: "মিগ্রায় ভর" }, unit: "mg" },
      { symbol: "1000", meaning: { en: "Number of milligrams in one gram", bn: "এক গ্রামে মিগ্রার সংখ্যা" }, unit: "mg / g" },
    ],
    whenUsed: {
      en: "Whenever the answer has to be written in grams, which is the unit used for the mass of a primary standard substance.",
      bn: "উত্তর গ্রামে লিখতে হলে, যা প্রাইমারি স্ট্যান্ডার্ড পদার্থের ভরের একক।",
    },
    example: {
      statement: {
        en: "Convert the rider contribution 7 mg into grams.",
        bn: "রাইডারের অবদান ৭ মিগ্রাকে গ্রামে রূপান্তর কর।",
      },
      steps: [
        { en: "1 g = 1000 mg, so 1 mg = 0.001 g", bn: "১ গ্রাম = ১০০০ মিগ্রা, তাই ১ মিগ্রা = ০.০০১ গ্রাম" },
        { en: "7 mg = 7 × 0.001 g = 0.007 g", bn: "৭ মিগ্রা = ৭ × ০.০০১ গ্রাম = ০.০০৭ গ্রাম" },
        { en: "0.2 mg = 0.0002 g (the rider constant of a 10 mg rider)", bn: "০.২ মিগ্রা = ০.০০০২ গ্রাম (১০ মিগ্রা রাইডারের রাইডার ধ্রুবক)" },
      ],
      answer: { en: "7 mg = 0.007 g", bn: "৭ মিগ্রা = ০.০০৭ গ্রাম" },
    },
    check: { riderMassMg: 10, reading: 35, weightsMg: 0, expectedUnknownG: 0.007 },
  },
];

export const FORMULA_MAP: Record<string, FormulaEntry> = FORMULAS.reduce(
  (map, entry) => {
    map[entry.id] = entry;
    return map;
  },
  {} as Record<string, FormulaEntry>,
);