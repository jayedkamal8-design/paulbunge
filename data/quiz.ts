import type { QuizQuestion } from "@/types";

/** Static concept questions for the practice section (HSC level). */
export const STATIC_QUESTIONS: QuizQuestion[] = [
  {
    id: "concept-pillar-lead",
    kind: "mcq",
    prompt: {
      en: "What is kept inside the hollow pillar of a Paul-Bunge balance?",
      bn: "পল-বুঙ্গি ব্যালেন্সের ফাঁপা স্তম্ভের ভেতরে কী রাখা থাকে?",
    },
    options: [
      { en: "Zinc dust", bn: "জিংক গুঁড়ো" },
      { en: "Silica gel", bn: "সিলিকা জেল" },
      { en: "Lead", bn: "সীসা" },
      { en: "Mercury", bn: "পারদ" },
    ],
    correctIndex: 2,
    explanation: {
      en: "The lower part of the pillar is filled with lead. Lead is heavy, so it lowers the centre of gravity and keeps the balance steady against vibration.",
      bn: "স্তম্ভের নিচের অংশ সীসা দিয়ে ভরা থাকে। সীসা ভারী বলে ভরকেন্দ্র নিচে নামে এবং ব্যালেন্স কম্পন থেকে স্থির থাকে।",
    },
  },
  {
    id: "concept-screws",
    kind: "mcq",
    prompt: {
      en: "How many levelling screws are fitted to the base of a Paul-Bunge balance?",
      bn: "পল-বুঙ্গি ব্যালেন্সের বেদীতে কয়টি সমতল স্ক্রু থাকে?",
    },
    options: [
      { en: "Two", bn: "দুইটি" },
      { en: "Three", bn: "তিনটি" },
      { en: "Four", bn: "চারটি" },
      { en: "Five", bn: "পাঁচটি" },
    ],
    correctIndex: 1,
    explanation: {
      en: "Three levelling screws support the base; turning them tilts the base until the spirit level bubble is centred.",
      bn: "বেদীটি তিনটি সমতল স্ক্রুর ওপর থাকে; স্ক্রু ঘুরিয়ে বেদী কাত করে স্পিরিট লেভেলের বুদ্বুদ মাঝখানে আনা হয়।",
    },
  },
  {
    id: "concept-tare",
    kind: "mcq",
    prompt: {
      en: "Which of the following is NOT applicable to a Paul-Bunge balance?",
      bn: "নিচের কোনটি পল-বুঙ্গি ব্যালেন্সের জন্য প্রযোজ্য নয়?",
    },
    options: [
      { en: "Pointer", bn: "সূচক" },
      { en: "Rider", bn: "রাইডার" },
      { en: "Tare", bn: "ট্যার" },
      { en: "Agate plate", bn: "এগেট প্লেট" },
    ],
    correctIndex: 2,
    explanation: {
      en: "A Paul-Bunge balance has no electronic tare. The balance is zeroed mechanically: the rider is placed on the 0 mark and the screw at the right end of the beam is turned until the pointer rests on zero.",
      bn: "পল-বুঙ্গি ব্যালেন্সে ইলেকট্রনিক ট্যার নেই। যন্ত্রিকভাবে শূন্যীকরণ করা হয়: রাইডার ০ দাগে রেখে বীমের ডান প্রান্তের স্ক্রু ঘুরিয়ে সূচককে শূন্য দাগে আনা হয়।",
    },
  },
  {
    id: "concept-glass-case",
    kind: "mcq",
    prompt: {
      en: "Why is the beam of a Paul-Bunge balance kept inside a glass case?",
      bn: "পল-বুঙ্গি ব্যালেন্সের বীমকে কাঁচের বক্সের ভেতরে রাখা হয় কেন?",
    },
    options: [
      { en: "To protect the beam, pans and pointer from dust and draughts of air", bn: "ধুলো ও বাতাসের ঝোঁক থেকে বীম, পাল্লা ও সূচককে রক্ষা করতে" },
      { en: "To make the balance look attractive", bn: "ব্যালেন্সকে সুন্দর দেখাতে" },
      { en: "To increase the mass of the beam", bn: "বীমের ভর বাড়াতে" },
      { en: "To keep the rider from falling", bn: "রাইডার যেন না পড়ে" },
    ],
    correctIndex: 0,
    explanation: {
      en: "Dust, moisture and air currents can move the pointer by several divisions. The glass case protects the beam and pans while the balance is working.",
      bn: "ধুলো, আর্দ্রতা ও বাতাসের ঝোঁক সূচককে বহু ভাগ সরিয়ে দিতে পারে। কাঁচের বক্স বীম ও পাল্লাকে সুরক্ষা দেয় যখন ব্যালেন্স কাজ করে।",
    },
  },
  {
    id: "concept-arrest",
    kind: "mcq",
    prompt: {
      en: "What must be done before adding or removing weights?",
      bn: "বাটখারা যোগ বা সরানোর আগে কী করা উচিত?",
    },
    options: [
      { en: "Open the case and leave the beam free", bn: "বক্স খুলে বীম মুক্ত রাখা" },
      { en: "Arrest the beam with the handle", bn: "হ্যান্ডল দিয়ে বীম আটকে রাখা" },
      { en: "Move the rider to the 100 mark", bn: "রাইডার ১০০ নম্বর দাগে সরানো" },
      { en: "Switch off the balance", bn: "ব্যালেন্স বন্ধ করা" },
    ],
    correctIndex: 1,
    explanation: {
      en: "The beam must be arrested so that the knife edge is lifted off the agate plate while the load changes. This protects the knife edge from wear.",
      bn: "ভর বদলানোর সময় বীম আটকে রাখতে হয়, যাতে ছুরির প্রান্ত এগেট প্লেট থেকে উঠে থাকে। এতে ছুরির প্রান্ত ক্ষয় থেকে বাঁচে।",
    },
  },
  {
    id: "concept-forceps",
    kind: "mcq",
    prompt: {
      en: "Weights and the rider should always be handled with…",
      bn: "বাটখারা ও রাইডার সর্বদা দিয়ে ধরা উচিত…",
    },
    options: [
      { en: "bare fingers", bn: "খালি হাত" },
      { en: "forceps", bn: "চিমটা" },
      { en: "a wet cloth", bn: "ভেজা কাপড়" },
      { en: "a spatula", bn: "স্প্যাটুলা" },
    ],
    correctIndex: 1,
    explanation: {
      en: "Forceps keep grease and sweat off the weights; both change their mass and therefore the result of the weighing.",
      bn: "চিমটা বাটখারায় তেল ও ঘাম লাগতে দেয় না; এ দুটি বাটখারার ভর বদলে দেয় এবং ওজনের ফল ভুল করে দেয়।",
    },
  },
  {
    id: "concept-scale-ends",
    kind: "mcq",
    prompt: {
      en: "On the beam scale of a Paul-Bunge balance, the 0 mark is at…",
      bn: "পল-বুঙ্গি ব্যালেন্সের বীম স্কেলে ০ নম্বর দাগ থাকে…",
    },
    options: [
      { en: "the right end of the beam", bn: "বীমের ডান প্রান্তে" },
      { en: "the middle of the beam", bn: "বীমের মাঝখানে" },
      { en: "the left end of the beam", bn: "বীমের বাম প্রান্তে" },
      { en: "below the pointer scale", bn: "মূল স্কেলের নিচে" },
    ],
    correctIndex: 2,
    explanation: {
      en: "The scale runs from 0 at the left end to 100 at the right end. The balance is zeroed with the rider on the 0 mark, so the rider is at its lightest effective position there.",
      bn: "স্কেল বীমের বাম প্রান্তে ০ থেকে ডান প্রান্তে ১০০ পর্যন্ত বিস্তৃত। রাইডার ০ দাগে রেখে ব্যালেন্স শূন্যীকরণ করা হয়, তাই এখানেই রাইডারের কার্যকর ভর সবচেয়ে কম।",
    },
  },
  {
    id: "concept-rider-zero",
    kind: "mcq",
    prompt: {
      en: "The balance is zeroed with the rider on the 0 mark because…",
      bn: "রাইডার ০ দাগে রেখে ব্যালেন্স শূন্যীকরণ করা হয় কারণ…",
    },
    options: [
      { en: "the rider is lightest at the left end", bn: "বাম প্রান্তে রাইডার সবচেয়ে হালকা" },
      { en: "the rider mass w is balanced out at the left end, so crossing the whole beam changes the load by 2w", bn: "বাম প্রান্তেই রাইডারের ভর w ভারসাম্যে থাকে, তাই পুরো বীম জুড়ে গেলে ভর বদলায় 2w" },
      { en: "the left pan is heavier", bn: "বাম পাল্লা ভারী" },
      { en: "it makes the pointer move faster", bn: "সূচক দ্রুত নড়ে" },
    ],
    correctIndex: 1,
    explanation: {
      en: "With the rider at 0 its mass is already balanced at the left end. Moving it across the whole beam both adds load on the right and removes load from the left, so the effective change is w + w = 2w. Hence R = 2w/N.",
      bn: "রাইডার ০ দাগে থাকলে তার ভর বাম প্রান্তেই ভারসাম্যে থাকে। পুরো বীম জুড়ে সরালে ডান দিকে ভর যোগ হয় এবং বাম দিক থেকে ভর কমে, তাই কার্যকর পরিবর্তন w + w = 2w। এ কারণেই R = 2w/N।",
    },
  },
  {
    id: "concept-least-count",
    kind: "mcq",
    prompt: {
      en: "With a 5 mg rider, the smallest mass a Paul-Bunge balance can measure is…",
      bn: "৫ মিগ্রা রাইডার ব্যবহার করলে পল-বুঙ্গি ব্যালেন্সে সর্বনিম্ন যে ভর পরিমাপ করা যায় তা…",
    },
    options: [
      { en: "0.1 g", bn: "০.১ গ্রাম" },
      { en: "0.005 g", bn: "০.০০৫ গ্রাম" },
      { en: "0.0001 g", bn: "০.০০০১ গ্রাম" },
      { en: "0.05 g", bn: "০.০৫ গ্রাম" },
    ],
    correctIndex: 2,
    explanation: {
      en: "R = 2w/N = (2 × 5 mg)/100 = 0.1 mg = 0.0001 g per division. One division is the smallest change the balance can show.",
      bn: "R = 2w/N = (2 × ৫ মিগ্রা)/১০০ = ০.১ মিগ্রা = প্রতি ভাগে ০.০০০১ গ্রাম। এক ভাগই ব্যালেন্স যে সবচেয়ে ছোট পরিবর্তন দেখাতে পারে।",
    },
  },
  {
    id: "concept-unit-constant",
    kind: "mcq",
    prompt: {
      en: "The unit of the rider constant of a Paul-Bunge balance is…",
      bn: "পল-বুঙ্গি ব্যালেন্সের রাইডার ধ্রুবকের একক…",
    },
    options: [
      { en: "mg", bn: "মিগ্রা" },
      { en: "mg per division", bn: "মিগ্রা প্রতি ভাগ" },
      { en: "g per division", bn: "গ্রাম প্রতি ভাগ" },
      { en: "division", bn: "ভাগ" },
    ],
    correctIndex: 1,
    explanation: {
      en: "The rider constant is the mass represented by one division of the scale, so its unit is mg per division (or g per division when converted).",
      bn: "রাইডার ধ্রুবক হলো স্কেলের এক ভাগের দ্বারা প্রতিনিধিত ভর, তাই এর একক মিগ্রা প্রতি ভাগ (রূপান্তর করলে গ্রাম প্রতি ভাগ)।",
    },
  },
  {
    id: "concept-order",
    kind: "mcq",
    prompt: {
      en: "Weights should be added to the right pan in which order?",
      bn: "ডান পাল্লায় বাটখারা কোন ক্রমে দেওয়া উচিত?",
    },
    options: [
      { en: "Smallest first", bn: "ছোট থেকে শুরু করে" },
      { en: "Largest first, then descending", bn: "বড় থেকে শুরু করে, ক্রমহ্রাসমান" },
      { en: "In any order", bn: "যেকোনো ক্রমে" },
      { en: "Only the largest weight", bn: "শুধু সবচেয়ে বড় বাটখারা" },
    ],
    correctIndex: 1,
    explanation: {
      en: "Adding the largest weight first and working down avoids overloading the beam and quickly narrows down the mass. The 5 : 2 : 2 : 1 series then makes the last small masses easy.",
      bn: "সবচেয়ে বড় বাটখারা আগে দিয়ে ক্রমহ্রাসমানভাবে এগোলে বীমে অতিরিক্ত ভর পড়ে না এবং ভর দ্রুত নির্ধারিত হয়। ৫ : ২ : ২ : ১ ক্রমের কারণে শেষের ছোট ভরগুলো সহজেই পাওয়া যায়।",
    },
  },
  {
    id: "concept-pan-substance",
    kind: "mcq",
    prompt: {
      en: "The substance being weighed is placed on the left pan inside…",
      bn: "ওজন করা পদার্থটি বাম পাল্লায় রাখা হয় কোনটির ভেতরে…",
    },
    options: [
      { en: "a beaker", bn: "বিকার" },
      { en: "a weighing bottle or watch glass", bn: "ওজন বোতল বা ওয়াচ গ্লাস" },
      { en: "a test tube", bn: "টেস্ট টিউব" },
      { en: "directly on the pan", bn: "সরাসরি পাল্লায়" },
    ],
    correctIndex: 1,
    explanation: {
      en: "The sample is kept in a small weighing bottle or on a watch glass so that it does not touch the pan, absorb moisture or spill.",
      bn: "নমুনা ছোট ওজন বোতলে বা ওয়াচ গ্লাসে রাখা হয়, যাতে তা পাল্লায় না লাগে, আর্দ্রতা না শোষণ করে এবং ঢালা না হয়।",
    },
  },
  {
    id: "concept-primary-standard",
    kind: "mcq",
    prompt: {
      en: "Which of the following is a primary standard substance?",
      bn: "নিচের কোনটি প্রাইমারি স্ট্যান্ডার্ড পদার্থ?",
    },
    options: [
      { en: "Oxalic acid", bn: "অক্সালিক অ্যাসিড" },
      { en: "Sodium hydroxide", bn: "সোডিয়াম হাইড্রক্সাইড" },
      { en: "Hydrochloric acid", bn: "হাইড্রোক্লোরিক অ্যাসিড" },
      { en: "Potassium permanganate", bn: "পটাশিয়াম পারম্যাঙ্গানেট" },
    ],
    correctIndex: 0,
    explanation: {
      en: "Oxalic acid, anhydrous sodium carbonate and potassium dichromate are primary standards: they can be weighed accurately and are stable in air. Sodium hydroxide and hydrochloric acid are not, because they absorb water or carbon dioxide.",
      bn: "অক্সালিক অ্যাসিড, জলশূন্য সোডিয়াম কার্বোনেট ও পটাশিয়াম ডাইক্রোমেট প্রাইমারি স্ট্যান্ডার্ড: এগুলো সঠিকভাবে ওজন করা যায় এবং বাতাসে স্থিতিশীল। সোডিয়াম হাইড্রক্সাইড ও হাইড্রোক্লোরিক অ্যাসিড তা নয়, কারণ এরা আর্দ্রতা বা কার্বন ডাই-অক্সাইড শোষণ করে।",
    },
  },
  {
    id: "concept-pointer-balance",
    kind: "component",
    prompt: {
      en: "Which part of the instrument indicates that the two sides are balanced?",
      bn: "যন্ত্রটির কোন অংশটি বোঝায় যে দুই দিক ভারসাম্যে আছে?",
    },
    options: [
      { en: "The pointer resting on the 0 mark of the pointer scale", bn: "মূল স্কেলের ০ দাগে থামা সূচক" },
      { en: "The bubble of the spirit level", bn: "স্পিরিট লেভেলের বুদ্বুদ" },
      { en: "The position of the rider on the beam", bn: "বীমে রাইডারের অবস্থান" },
      { en: "The height of the pillar", bn: "স্তম্ভের উচ্চতা" },
    ],
    correctIndex: 0,
    explanation: {
      en: "When the beam is level the pointer rests on the 0 mark of the pointer scale. Only then may the rider reading and the weights be recorded.",
      bn: "বীম সমতলে থাকলে সূচক মূল স্কেলের ০ দাগে থামে। তখনই রাইডারের পাঠ ও বাটখারা লিখে রাখা যায়।",
    },
  },
  {
    id: "concept-knife-edge",
    kind: "component",
    prompt: {
      en: "Which part of the balance rests on the agate plate?",
      bn: "ব্যালেন্সের কোন অংশটি এগেট প্লেটের ওপর ভর দেয়?",
    },
    options: [
      { en: "The central knife edge of the beam", bn: "বীমের কেন্দ্রীয় ছুরির প্রান্ত" },
      { en: "The pointer", bn: "সূচক" },
      { en: "The rider", bn: "রাইডার" },
      { en: "The left pan", bn: "বাম পাল্লা" },
    ],
    correctIndex: 0,
    explanation: {
      en: "The beam turns on its central knife edge, which rests on the hard agate plate at the top of the pillar. This line of contact acts as the fulcrum.",
      bn: "বীম তার কেন্দ্রীয় ছুরির প্রান্তের ওপর ঘোরে, যা স্তম্ভের মাথার কঠিন এগেট প্লেটের ওপর ভর দেয়। এই রেখাই সপারদি হিসেবে কাজ করে।",
    },
  },
];