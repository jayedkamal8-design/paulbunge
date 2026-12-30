import type { Bilingual } from "@/types";

export interface HelpSection {
  id: string;
  title: Bilingual;
  paragraphs?: Bilingual[];
  bullets?: Bilingual[];
  steps?: Bilingual[];
  note?: Bilingual;
}

export const HELP_SECTIONS: HelpSection[] = [
  {
    id: "start",
    title: { en: "Getting started", bn: "শুরু করা" },
    paragraphs: [
      {
        en: "The application opens on the Interactive Lab. The drawing is a real, clickable instrument: every part has a hover outline, and clicking it shows its English name, its Bangla name, its purpose, how it works and why it matters.",
        bn: "অ্যাপটি ইন্টারঅ্যাকটিভ ল্যাবে খোলে। ছবিটি একটি প্রকৃত ক্লিকযোগ্য যন্ত্র: প্রতিটি অংশে হোভার করলে রেখা দেখা যায়, ক্লিক করলে তার ইংরেজি নাম, বাংলা নাম, উদ্দেশ্য, কার্যপ্রণালী ও গুরুত্ব দেখায়।",
      },
    ],
    steps: [
      { en: "Click a part of the balance, or pick a part from the list in the side panel.", bn: "ব্যালেন্সের কোনো অংশে ক্লিক করো, বা পাশের প্যানেলের তালিকা থেকে অংশ বাছো।" },
      { en: "Drag the rider along the 0–100 scale on the beam, or use the slider and the − / + buttons.", bn: "বীমের ০–১০০ স্কেল বরাবর রাইডার টেনে সরাও, বা স্লাইডার ও − / + বোতাম ব্যবহার করো।" },
      { en: "Place weights from the weight box on the right pan and watch the beam tilt and the pointer swing.", bn: "ওজন বক্স থেকে বাটখারা ডান পাল্লায় রাখো এবং বীম হেলে পড়া ও সূচক দোলা দেখো।" },
      { en: "Open the Virtual Weighing experiment to weigh an unknown sample step by step.", bn: "ধাপে ধাপে অজানা নমুনা ওজন করতে ভার্চুয়াল ওজন পরীক্ষায় যাও।" },
      { en: "Use the Calculation Lab to check any set of numbers, and the Practice section to test yourself.", bn: "যেকোনো সংখ্যা যাচাই করতে হিসাব ল্যাব এবং নিজেকে পরীক্ষা করতে অনুশীলন অংশ ব্যবহার করো।" },
    ],
  },
  {
    id: "sections",
    title: { en: "What each section does", bn: "প্রতিটি অংশ কী করে" },
    bullets: [
      { en: "Interactive Lab — the clickable instrument, the rider controls, the weight box and the live calculation.", bn: "ইন্টারঅ্যাকটিভ ল্যাব — ক্লিকযোগ্য যন্ত্র, রাইডার নিয়ন্ত্রণ, ওজন বক্স ও সরাসরি হিসাব।" },
      { en: "Learn the Instrument — construction, operating principle, rider constant, procedure, precautions and common mistakes in English and Bangla.", bn: "যন্ত্রটি চিনে নাও — গঠন, কার্যপ্রণালী, রাইডার ধ্রুবক, পদ্ধতি, সতর্কতা ও সাধারণ ভুল, ইংরেজি ও বাংলায়।" },
      { en: "Virtual Weighing — a guided experiment from levelling and zeroing to the final result and review.", bn: "ভার্চুয়াল ওজন — সমতল ও শূন্যীকরণ থেকে শুরু করে চূড়ান্ত ফলাফল ও যাচাই পর্যন্ত নির্দেশিত পরীক্ষা।" },
      { en: "Calculation Lab — enter the rider mass, divisions, reading and weights; see Given, Formula, Substitution, Calculation and Answer.", bn: "হিসাব ল্যাব — রাইডারের ভর, ভাগ, পাঠ ও বাটখারা দাও; দেওয়া আছে, সূত্র, মান বসানো, হিসাব ও চূড়ান্ত উত্তর দেখো।" },
      { en: "Formula Library — every formula with its symbols, units, when to use it and a worked example.", bn: "সূত্রাগার — প্রতিটি সূত্র তার প্রতীক, একক, ব্যবহারের ক্ষেত্র ও সমাধানসহ উদাহরণসহ।" },
      { en: "Practice & Quiz — concept questions and automatically generated numerical problems with instant feedback.", bn: "অনুশীলন ও কুইজ — ধারণামূলক প্রশ্ন ও স্বয়ংক্রিয়ভাবে তৈরি সংখ্যাত্মক সমস্যা, সাথে সাথে ফিডব্যাকসহ।" },
    ],
  },
  {
    id: "model",
    title: { en: "How the simulation works", bn: "সিমুলেশন কীভাবে কাজ করে" },
    paragraphs: [
      {
        en: "The balance is modelled as an ideal equal-arm beam. The rider is zeroed on the 0 mark at the left end of the beam, exactly as in the laboratory procedure, so its rider constant is R = 2w/N (the HSC convention). The unknown mass is always calculated as m = W + rR, and the same engine drives the lab, the calculator, the experiment and the quiz.",
        bn: "ব্যালেন্সটি আদর্শ সমান-বাহু বীম হিসেবে মডেল করা হয়েছে। রাইডার বীমের বাম প্রান্তের ০ দাগে শূন্যীকৃত, ঠিক ল্যাবরেটরির পদ্ধতি অনুযায়ী, তাই রাইডার ধ্রুবক R = 2w/N (এইচএসসি পদ্ধতি)। অজানা ভর সর্বদা m = W + rR দিয়ে হিসাব করা হয়, আর একই ইঞ্জিন ল্যাব, ক্যালকুলেটর, পরীক্ষা ও কুইজ — সবকিছু চালায়।",
      },
    ],
    bullets: [
      { en: "The beam is treated as massless and frictionless; the pans hang at equal distances from the knife edge.", bn: "বীমকে ভরহীন ও ঘর্ষণহীন ধরা হয়েছে; পাল্লা ছুরির প্রান্ত থেকে সমান দূরত্বে ঝুলে থাকে।" },
      { en: "Equilibrium is reached only when sample mass = weights + rider contribution exactly, i.e. the pointer rests on zero.", bn: "ভারসাম্য তখনই হয় যখন নমুনার ভর = বাটখারা + রাইডারের অবদান হুবহু সমান হয়, অর্থাৎ সূচক শূন্যে থামে।" },
      { en: "For the drawing only, 1 mg of imbalance rotates the beam by 1.2°, up to 6°, which is the end of its travel. This visual scale never enters any calculation.", bn: "শুধু ছবির জন্য ১ মিগ্রা অসামঞ্জস্যে বীম ১.২° ঘোরে, সর্বোচ্চ ৬°, যা তার চলার সীমা। এই ভিজ্যুয়াল স্কেল কোনো হিসাবে ব্যবহৃত হয় না।" },
      { en: "The pointer scale is a visual indicator: each of its 11 ticks corresponds to 1.2° of beam rotation.", bn: "মূল স্কেল একটি ভিজ্যুয়াল সূচক: এর ১১টি দাগের প্রতিটি ১.২° বীম-ঘূর্ণনের সমান।" },
      { en: "When the beam is arrested the pans rest on their supports and the beam is level; when it is released the pans lift off and the beam responds to the imbalance.", bn: "বীম আটকানো থাকলে পাল্লা সাপোর্টে বিশ্রাম নেয় এবং বীম সমতলে থাকে; মুক্ত করলে পাল্লা উঠে যায় এবং বীম অসামঞ্জস্য অনুযায়ী প্রতিক্রিয়া জানায়।" },
      { en: "The weight box follows the 5 : 2 : 2 : 1 series (100 g down to 1 mg), and the riders are 5 mg, 10 mg and 20 mg.", bn: "ওজন বাক্স ৫ : ২ : ২ : ১ ক্রম অনুসরণ করে (১০০ গ্রাম থেকে ১ মিগ্রা পর্যন্ত), আর রাইডার ৫, ১০ ও ২০ মিগ্রা।" },
    ],
    note: {
      en: "A Paul-Bunge balance has no tare function. Zeroing is done mechanically: the rider is placed on the 0 mark and the screw at the right end of the beam is turned until the pointer rests on zero.",
      bn: "পল-বুঙ্গি ব্যালেন্সে ট্যার নেই। শূন্যীকরণ যন্ত্রিকভাবে করা হয়: রাইডার ০ দাগে রেখে বীমের ডান প্রান্তের স্ক্রু ঘুরিয়ে সূচককে শূন্য দাগে আনা হয়।",
    },
  },
  {
    id: "controls",
    title: { en: "Controls and accessibility", bn: "নিয়ন্ত্রণ ও অভিগম্যতা" },
    bullets: [
      { en: "Mouse or touch: drag the rider, click any part, click weights to place or remove them.", bn: "মাউস বা টাচ: রাইডার টেনে সরাও, যেকোনো অংশে ক্লিক করো, বাটখারা রাখতে বা সরাতে ক্লিক করো।" },
      { en: "Keyboard: Tab moves between the parts of the drawing, Enter or Space selects a part, and ← / → move the rider by one division (Shift = 10 divisions).", bn: "কীবোর্ড: Tab দিয়ে ছবির অংশগুলোর মধ্যে ঘুরে বেড়াও, Enter বা Space দিয়ে অংশ নির্বাচন করো, আর ← / → চেপে রাইডার এক ভাগ সরাও (Shift = ১০ ভাগ)।" },
      { en: "The rider slider and the levelling slider are standard range inputs and work with arrow keys.", bn: "রাইডার স্লাইডার ও সমতল স্লাইডার সাধারণ রেঞ্জ ইনপুট, তাই অ্যারো কী দিয়ে চলে।" },
      { en: "Language can be switched at any time from the header; the choice is remembered in this browser.", bn: "ভাষা যেকোনো সময় হেডার থেকে বদলানো যায়; পছন্দটি এই ব্রাউজারে মনে রাখা হয়।" },
      { en: "The colour theme can be switched between light and dark from the header.", bn: "হেডার থেকে হালকা ও গাঢ় রঙের থিম বদলানো যায়।" },
    ],
  },
  {
    id: "references",
    title: { en: "Scientific references", bn: "বৈজ্ঞানিক তথ্যসূত্র" },
    bullets: [
      { en: "NCTB HSC Chemistry 1st Paper, Chapter 1 (Safe Use of the Laboratory): definition, 100-division scale, 5 mg / 10 mg rider, use and precautions.", bn: "জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড, এইচএসসি রসায়ন ১ম পত্র, প্রথম অধ্যায় (ল্যাবরেটরির নিরাপদ ব্যবহার): সংজ্ঞা, ১০০-ভাগ স্কেল, ৫/১০ মিগ্রা রাইডার, ব্যবহার ও সতর্কতা।" },
      { en: "Board questions (HSC Chemistry 1st Paper): rider constant for a 10 mg rider = 0.0002 g, for a 5 mg rider = 0.0001 g, for a 20 mg rider = 0.0004 g per division.", bn: "বোর্ড প্রশ্ন (এইচএসসি রসায়ন ১ম পত্র): ১০ মিগ্রা রাইডারে রাইডার ধ্রুবক ০.০০০২ গ্রাম, ৫ মিগ্রায় ০.০০০১ গ্রাম, ২০ মিগ্রায় ০.০০০৪ গ্রাম প্রতি ভাগ।" },
      { en: "Rider constant derivation R = 2w/N and the weight box series 5 : 2 : 2 : 1 as used in Bangladeshi college laboratories.", bn: "রাইডার ধ্রুবক R = 2w/N-এর ব্যুৎপত্তি এবং বাংলাদেশের কলেজ ল্যাবরেটরিতে ব্যবহৃত ৫ : ২ : ২ : ১ ক্রমের ওজন বাক্স।" },
      { en: "History of the short-beam balance: Paul Bunge (1839–1888), first short-beam analytical balance in 1866 (Jensen-Thomas Collection, University of Cincinnati; Whipple Museum, Cambridge).", bn: "ছোট-বীম ব্যালেন্সের ইতিহাস: পল বুঙ্গি (১৮৩৯–১৮৮৮), ১৮৬৬ সালে প্রথম ছোট-বীম বিশ্লেষণী ব্যালেন্স (জেনসেন-থমাস কালেকশন, সিনসিনাটি বিশ্ববিদ্যালয়; হুইপল মিউজিয়াম, কেমব্রিজ)।" },
    ],
    note: {
      en: "The full list of sources, the derivation of the rider constant and every modelling assumption are documented in SCIENTIFIC_REFERENCE.md in the repository.",
      bn: "সম্পূর্ণ তথ্যসূত্র, রাইডার ধ্রুবকের ব্যুৎপত্তি ও সব মডেলিং অনুমান রিপোজিটরির SCIENTIFIC_REFERENCE.md ফাইলে সংরক্ষিত।",
    },
  },
];