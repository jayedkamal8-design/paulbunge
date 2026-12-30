import type { Bilingual } from "@/types";

export interface LearnSection {
  id: string;
  title: Bilingual;
  paragraphs?: Bilingual[];
  facts?: { term: Bilingual; value: Bilingual }[];
  bullets?: Bilingual[];
  steps?: Bilingual[];
  note?: Bilingual;
  /** Optional KaTeX block rendered after the paragraphs. */
  tex?: string;
}

export interface LearnGroup {
  id: string;
  title: Bilingual;
  sections: LearnSection[];
}

/**
 * Educational content for the "Learn the instrument" section. Written for
 * Bangladesh HSC chemistry students (Chemistry 1st paper, chapter 1: Safe Use
 * of the Laboratory).
 */
export const LEARN_GROUPS: LearnGroup[] = [
  {
    id: "introduction",
    title: { en: "1. What is a Paul-Bunge balance?", bn: "১. পল-বুঙ্গি ব্যালেন্স কী?" },
    sections: [
      {
        id: "definition",
        title: { en: "Definition", bn: "সংজ্ঞা" },
        paragraphs: [
          {
            en: "A Paul-Bunge balance is a chemical (analytical) balance whose beam carries a graduated scale divided into 100 parts: the left end is marked 0 and the right end is marked 100. A small rider of known mass slides along this scale. Because of the rider, the balance can weigh a substance correctly to 0.0001 g — that is, to the fourth decimal place of a gram.",
            bn: "যে রাসায়নিক (বিশ্লেষণী) ব্যালেন্সের তুলাদণ্ড বা বীমে ১০০টি সমান ভাগের দাগাঙ্কিত স্কেল থাকে (বাম প্রান্তে ০ ও ডান প্রান্তে ১০০), এবং সেই স্কেল বরাবর নির্দিষ্ট ভরের একটি রাইডার সরানো যায়, তাকে পল-বুঙ্গি ব্যালেন্স বলে। রাইডারের কারণে এই ব্যালেন্সে কোনো পদার্থের ভর ০.০০০১ গ্রাম পর্যন্ত, অর্থাৎ গ্রামের চতুর্থ দশমিক স্থান পর্যন্ত সঠিকভাবে মাপা যায়।",
          },
          {
            en: "The instrument was invented in 1866 by the German engineer Paul Bunge (1839–1888), after whom it is named. He made the beam unusually short, which made the balance settle quickly and made the design the ancestor of the modern analytical balance.",
            bn: "১৮৬৬ সালে জার্মান প্রকৌশলী পল বুঙ্গি (১৮৩৯–১৮৮৮) এই যন্ত্রটি আবিষ্কার করেন; তাঁর নামেই এর নামকরণ। তিনি বীমটি অস্বাভাবিক রকম ছোট করে তৈরি করেন, ফলে ব্যালেন্স দ্রুত স্থির হয় এবং এটি আধুনিক বিশ্লেষণী ব্যালেন্সের পূর্বসূরি হয়ে ওঠে।",
          },
        ],
        facts: [
          { term: { en: "Invented", bn: "আবিষ্কৃত" }, value: { en: "1866, by Paul Bunge (Germany)", bn: "১৮৬৬, পল বুঙ্গি (জার্মানি)" } },
          { term: { en: "Scale on the beam", bn: "বীমের স্কেল" }, value: { en: "100 divisions (0 at the left end, 100 at the right end)", bn: "১০০ ভাগ (বাম প্রান্তে ০, ডান প্রান্তে ১০০)" } },
          { term: { en: "Smallest mass measured", bn: "সর্বনিম্ন পরিমাপযোগ্য ভর" }, value: { en: "0.0001 g (with a 5 mg rider)", bn: "০.০০০১ গ্রাম (৫ মিগ্রা রাইডারে)" } },
        ],
      },
      {
        id: "purpose",
        title: { en: "Why is it used?", bn: "কেন ব্যবহৃত হয়?" },
        paragraphs: [
          {
            en: "In volumetric (quantitative) analysis the mass of a primary standard substance — oxalic acid, anhydrous sodium carbonate, potassium dichromate — has to be known to four decimal places of a gram. An ordinary balance can weigh only to two decimal places, so a Paul-Bunge balance (or a 4-digit digital balance) is used instead.",
            bn: "আয়তনিক (পরিমাণগত) বিশ্লেষণে প্রাইমারি স্ট্যান্ডার্ড পদার্থ — অক্সালিক অ্যাসিড, জলশূন্য সোডিয়াম কার্বোনেট, পটাশিয়াম ডাইক্রোমেট — এর ভর গ্রামের চার দশমিক স্থান পর্যন্ত জানা দরকার। সাধারণ ব্যালেন্সে দুই দশমিক স্থান পর্যন্ত ওজন করা যায়, তাই এ ক্ষেত্রে পল-বুঙ্গি ব্যালেন্স (বা ৪-ডিজিট ডিজিটাল ব্যালেন্স) ব্যবহৃত হয়।",
          },
        ],
        bullets: [
          { en: "Weighing primary standard substances to 0.0001 g.", bn: "প্রাইমারি স্ট্যান্ডার্ড পদার্থ ০.০০০১ গ্রাম নির্ভুলতায় ওজন করা।" },
          { en: "Preparing standard solutions of known concentration.", bn: "নির্দিষ্ট ঘনমাত্রার প্রমাণ দ্রবণ প্রস্তুত করা।" },
          { en: "Finding the mass of an unknown substance in quantitative experiments.", bn: "পরিমাণগত পরীক্ষায় অজানা পদার্থের ভর নির্ণয় করা।" },
          { en: "Teaching careful weighing, zeroing and reading skills.", bn: "সতর্ক ওজন করা, শূন্যীকরণ ও পাঠ নেওয়ার দক্ষতা অর্জন।" },
        ],
      },
    ],
  },
  {
    id: "construction",
    title: { en: "2. Construction of the instrument", bn: "২. যন্ত্রটির গঠন" },
    sections: [
      {
        id: "parts",
        title: { en: "Main parts", bn: "প্রধান অংশসমূহ" },
        paragraphs: [
          {
            en: "The balance stands on a heavy base carried by three levelling screws. A strong pillar rises from the middle of the base; its lower part is hollow and filled with lead to keep the instrument steady. On top of the pillar is an agate plate, and the beam rests on it through its central knife edge. The beam is short and carries the graduated scale (0–100). Two pans hang from the beam ends by light wires. A long pointer is fixed to the middle of the beam and moves over the pointer scale fixed to the pillar. A thin rider hangs over the beam and slides along the scale. The beam, pans and pointer stand inside a glass case, and an arrestment handle lifts the beam off its knife edge when needed.",
            bn: "ব্যালেন্সটি তিনটি সমতল স্ক্রুযুক্ত ভারী বেদীর ওপর দাঁড়িয়ে থাকে। বেদীর মাঝখান থেকে মজবুত একটি স্তম্ভ ওঠে; এর নিচের অংশ ফাঁপা এবং সীসা দিয়ে ভরা, যাতে যন্ত্র স্থির থাকে। স্তম্ভের মাথায় এগেট প্লেট, আর তার ওপর কেন্দ্রীয় ছুরির প্রান্তের মাধ্যমে বীম ভর দেয়। বীম ছোট এবং এর উপরে দাগাঙ্কিত স্কেল (০–১০০) থাকে। দুই পাল্লা হালকা তার দিয়ে বীমের দুই প্রান্তে ঝুলানো। বীমের মাঝখানে লম্বা সূচক বসানো, যা স্তম্ভে বসানো মূল স্কেলের ওপর দিয়ে চলে। পাতলা রাইডার বীমের ওপর ঝুলে স্কেল বরাবর সরে। বীম, পাল্লা ও সূচক কাঁচের বক্সের ভেতরে থাকে, আর দরকার হলে হ্যান্ডল দিয়ে বীমকে ছুরির প্রান্ত থেকে তুলে নেওয়া হয়।",
          },
        ],
        note: {
          en: "Open the Interactive Lab and click any part of the drawing to see its English and Bangla name, purpose and importance.",
          bn: "ইন্টারঅ্যাকটিভ ল্যাবে গিয়ে ছবির যেকোনো অংশে ক্লিক করলে তার ইংরেজি ও বাংলা নাম, কাজ ও গুরুত্ব দেখা যাবে।",
        },
      },
      {
        id: "beam-scale",
        title: { en: "The beam and its scale", bn: "বীম ও তার স্কেল" },
        paragraphs: [
          {
            en: "The upper face of the beam is divided into 100 equal parts. The left end is marked 0 and the right end 100, so there are 101 marks and 100 divisions. The rider is zeroed on the 0 mark; when it is moved to the 100 mark it has crossed the whole beam.",
            bn: "বীমের উপরের তলটি ১০০টি সমান ভাগে ভাগ করা। বাম প্রান্তে ০ এবং ডান প্রান্তে ১০০ চিহ্নিত, অর্থাৎ মোট ১০১টি দাগ ও ১০০টি ভাগ। রাইডার ০ দাগে শূন্যীকৃত থাকে; ১০০ নম্বর দাগে সরালে তা পুরো বীম জুড়ে চলে।",
          },
        ],
        tex: String.raw`R = \frac{2w}{N}\qquad m = W + rR`,
      },
    ],
  },
  {
    id: "principle",
    title: { en: "3. Operating principle", bn: "৩. কার্যপ্রণালী" },
    sections: [
      {
        id: "torque",
        title: { en: "Balance of torques", bn: "টর্কের সাম্য" },
        paragraphs: [
          {
            en: "The beam is a lever with equal arms. When the sample on the left pan and the load on the right pan produce equal torques, the beam is horizontal and the pointer rests on zero.",
            bn: "বীম একটি সমান বাহুওয়ালা লিভার। বাম পাল্লার নমুনা ও ডান পাল্লার ভর সমান টর্ক তৈরি করলে বীম অনুভূমিক থাকে এবং সূচক শূন্যে থামে।",
          },
        ],
        tex: String.raw`m_{\text{left}} \cdot d = m_{\text{right}} \cdot d \quad\Rightarrow\quad m_{\text{left}} = m_{\text{right}}`,
        bullets: [
          { en: "Left pan: the unknown substance.", bn: "বাম পাল্লা: অজানা পদার্থ।" },
          { en: "Right pan: the known weights.", bn: "ডান পাল্লা: জানা বাটখারা।" },
          { en: "The rider adds a small, continuously variable mass to the right side of the beam.", bn: "রাইডার বীমের ডান দিকে একটি ক্ষুদ্র, ক্রমাগত পরিবর্তনযোগ্য ভর যোগ করে।" },
        ],
      },
      {
        id: "why-two-w",
        title: { en: "Why the rider constant is 2w/N", bn: "রাইডার ধ্রুবক 2w/N কেন" },
        paragraphs: [
          {
            en: "The scale starts at 0 at the left end of the beam, directly above the sample pan. With the rider on that 0 mark the balance is zeroed, which means the rider's own mass w is already balanced out at the left end. When the rider is moved to the right, it not only adds load on the right-hand side but also removes its load from the left-hand side. Moving it across the whole beam (100 divisions) therefore changes the effective load by w + w = 2w. Dividing by 100 gives the change per division:",
            bn: "স্কেল শুরু হয় বীমের বাম প্রান্ত থেকে, ঠিক নমুনা পাল্লার ওপরে। রাইডার ০ দাগে থাকা অবস্থায় ব্যালেন্স শূন্যীকৃত করা হয়, অর্থাৎ বাম প্রান্তেই রাইডারের নিজস্ব ভর w ভারসাম্যে আছে। রাইডারকে ডানদিকে সরালে তা ডান দিকে ভর যোগ করে, আবার বাম দিক থেকে নিজের ভর তুলে নেয়। তাই পুরো বীম (১০০ ভাগ) জুড়ে সরালে কার্যকর ভর বদলায় w + w = 2w। ১০০ দিয়ে ভাগ করলে প্রতি ভাগে পরিবর্তন পাওয়া যায়:",
          },
        ],
        tex: String.raw`R = \frac{2w}{N}`,
        facts: [
          { term: { en: "10 mg rider", bn: "১০ মিগ্রা রাইডার" }, value: { en: "R = 2 × 10 / 100 = 0.2 mg = 0.0002 g per division", bn: "R = 2 × ১০ / ১০০ = ০.২ মিগ্রা = প্রতি ভাগে ০.০০০২ গ্রাম" } },
          { term: { en: "5 mg rider", bn: "৫ মিগ্রা রাইডার" }, value: { en: "R = 2 × 5 / 100 = 0.1 mg = 0.0001 g per division", bn: "R = 2 × ৫ / ১০০ = ০.১ মিগ্রা = প্রতি ভাগে ০.০০০১ গ্রাম" } },
        ],
        note: {
          en: "Writing R = w/N (0.1 mg for a 10 mg rider) is a common mistake. The rider is zeroed at the left end, so the full beam accounts for 2w, not w. Always use R = 2w/N in the HSC convention.",
          bn: "R = w/N (১০ মিগ্রা রাইডারে ০.১ মিগ্রা) লেখা একটি সাধারণ ভুল। রাইডার বাম প্রান্তে শূন্যীকৃত, তাই পুরো বীমে 2w ধরা হয়, w নয়। এইচএসসি পদ্ধতিতে সর্বদা R = 2w/N ব্যবহার করো।",
        },
      },
      {
        id: "why-rider",
        title: { en: "Why the rider is needed", bn: "রাইডার কেন দরকার" },
        paragraphs: [
          {
            en: "The weight box contains weights down to 1 mg, but even so a small fraction of a milligram is usually left over. There is no weight for that. The rider is a thin bent wire of platinum or aluminium whose mass (5 mg or 10 mg) is known exactly; sliding it along the 100-division scale supplies any mass from 0 to 0.01 g (with a 5 mg rider) in steps of 0.0001 g, or 0 to 0.02 g in steps of 0.0002 g (with a 10 mg rider).",
            bn: "ওজন বাক্সে ১ মিগ্রা পর্যন্ত বাটখারা থাকলেও সাধারণত মিগ্রার সামান্য অংশ অবশিষ্ট থেকে যায়, যার জন্য আলাদা বাটখারা নেই। রাইডার হলো প্ল্যাটিনাম বা অ্যালুমিনিয়ামের পাতলা বাঁকানো তার, যার ভর (৫ মিগ্রা বা ১০ মিগ্রা) সঠিকভাবে জানা। ১০০-ভাগ স্কেল বরাবর এটি সরিয়ে ০ থেকে ০.০১ গ্রাম (৫ মিগ্রা রাইডারে ০.০০০১ গ্রাম ধাপে) বা ০ থেকে ০.০২ গ্রাম (১০ মিগ্রা রাইডারে ০.০০০২ গ্রাম ধাপে) যেকোনো ভর পাওয়া যায়।",
          },
        ],
      },
    ],
  },
  {
    id: "procedure",
    title: { en: "4. How to weigh with it (procedure)", bn: "৪. ওজনের পদ্ধতি" },
    sections: [
      {
        id: "steps",
        title: { en: "Step by step", bn: "ধাপে ধাপে" },
        steps: [
          { en: "Level the balance: check the spirit level and turn the three levelling screws until the bubble is exactly in the middle.", bn: "ব্যালেন্স সমতল করো: স্পিরিট লেভেল দেখে তিনটি সমতল স্ক্রু ঘুরাও, যতক্ষণ না বুদ্বুদ ঠিক মাঝখানে আসে।" },
          { en: "Open the front glass of the case and make sure that both pans are clean and empty.", bn: "বক্সের সামনের কাঁচ তুলে নাও এবং দেখে নাও দুই পাল্লাই পরিষ্কার ও ফাঁকা আছে।" },
          { en: "Release the beam with the handle. Check that the pointer swings equally to both sides of the 0 mark of the pointer scale, or rests on 0. If not, turn the screws at the beam ends until it does.", bn: "হ্যান্ডল দিয়ে বীম মুক্ত করো। দেখো সূচক মূল স্কেলের ০ দাগের দুই দিকে সমানভাবে দোলে, বা শূন্যে থেমে থাকে। না হলে বীমের দুই প্রান্তের স্ক্রু ঘুরিয়ে তা সমতলে আনো।" },
          { en: "Arrest the beam (turn the handle) and place the 5 mg or 10 mg rider on the 0 mark with forceps.", bn: "হ্যান্ডল ঘুরিয়ে বীম আটকে রাখো এবং চিমটা দিয়ে ৫ মিগ্রা বা ১০ মিগ্রা রাইডার ০ নম্বর দাগে বসাও।" },
          { en: "Release the beam again and turn the screw at the right end of the beam until the pointer rests exactly on 0. The balance is now zeroed with the rider at 0.", bn: "বীম আবার মুক্ত করে বীমের ডান প্রান্তের স্ক্রু ঘুরাও, যতক্ষণ না সূচক ঠিক ০ দাগে থামে। এখন রাইডার ০ দাগে থাকা অবস্থায় ব্যালেন্স শূন্যীকৃত হলো।" },
          { en: "Arrest the beam, place the substance (in a weighing bottle or on a watch glass) on the left pan, and add weights to the right pan in descending order, using forceps.", bn: "বীম আটকে রেখে বাম পাল্লায় পদার্থটি (ওজন বোতলে বা ওয়াচ গ্লাসে) রাখো এবং চিমটা দিয়ে ডান পাল্লায় বড় থেকে ছোট ক্রমে বাটখারা দাও।" },
          { en: "Close the glass case, release the beam and watch the pointer. If the pointer swings to the right, the left side is heavier: add weights or move the rider to the right. If it swings to the left, remove weights or move the rider to the left.", bn: "কাঁচের বক্স বন্ধ করে বীম মুক্ত করো এবং সূচক দেখো। সূচক ডানে সরলে বাম দিক ভারী: বাটখারা যোগ করো বা রাইডার ডানদিকে সরাও। সূচক বামে সরলে বাটখারা কমানো বা রাইডার বাম দিকে সরানো।" },
          { en: "When the pointer rests on the 0 mark, read the rider position r on the beam scale and add the weights on the right pan.", bn: "সূচক ০ দাগে থামলে বীম স্কেলে রাইডারের পাঠ r পড়ো এবং ডান পাল্লার বাটখারার যোগফল নাও।" },
          { en: "Calculate the rider constant R = 2w/N, then the rider contribution rR, and finally the mass m = W + rR.", bn: "রাইডার ধ্রুবক R = 2w/N নির্ণয় করো, তারপর রাইডারের অবদান rR এবং শেষে ভর m = W + rR হিসাব করো।" },
          { en: "Remove the weights with forceps, arrest the beam, take the sample out, close the case and leave the balance clean.", bn: "চিমটা দিয়ে বাটখারা সরাও, বীম আটকে নমুনা তুলে নাও, বক্স বন্ধ করো এবং ব্যালেন্স পরিষ্কার রেখে দাও।" },
        ],
      },
    ],
  },
  {
    id: "precautions",
    title: { en: "5. Precautions and common mistakes", bn: "৫. সতর্কতা ও সাধারণ ভুল" },
    sections: [
      {
        id: "precautions",
        title: { en: "Precautions", bn: "সতর্কতা" },
        bullets: [
          { en: "Handle weights and the rider with forceps, never with bare fingers; grease and sweat change their mass.", bn: "বাটখারা ও রাইডার সবসময় চিমটা দিয়ে ধরো, খালি হাতে নয়; তেল ও ঘাম ভর বদলে দেয়।" },
          { en: "Arrest the beam before placing or removing weights, the rider or the sample.", bn: "বাটখারা, রাইডার বা নমুনা রাখা বা সরানোর আগে বীম আটকে রাখো।" },
          { en: "Never place chemicals directly on the pan; use a weighing bottle, watch glass or paper.", bn: "রাসায়নিক সরাসরি পাল্লায় রেখো না; ওজন বোতল, ওয়াচ গ্লাস বা কাগজ ব্যবহার করো।" },
          { en: "Keep the glass case closed while the beam is free, so that draughts and dust cannot disturb the pointer.", bn: "বীম মুক্ত থাকা অবস্থায় কাঁচের বক্স বন্ধ রাখো, যাতে বাতাসের ঝোঁক ও ধুলো সূচকে বাধা দিতে না পারে।" },
          { en: "Do not move the balance after levelling; if it is moved, level and zero it again.", bn: "সমতল করার পর ব্যালেন্স সরিও না; সরাতে হলে আবার সমতল ও শূন্যীকরণ করো।" },
          { en: "Keep the balance away from heat, direct sunlight and vibration.", bn: "ব্যালেন্সকে তাপ, সরাসরি রোদ ও কম্পন থেকে দূরে রাখো।" },
          { en: "Wipe the pans and the beam with a clean dry cloth; never use water or acid on the knife edges.", bn: "পাল্লা ও বীম পরিষ্কার শুকনো কাপড়ে মুছো; ছুরির প্রান্তে কখনো পানি বা অ্যাসিড ব্যবহার করো না।" },
        ],
      },
      {
        id: "mistakes",
        title: { en: "Common mistakes", bn: "সাধারণ ভুল" },
        bullets: [
          { en: "Using R = w/N instead of R = 2w/N — this halves every rider contribution.", bn: "R = 2w/N-এর বদলে R = w/N ব্যবহার করা — ফলে রাইডারের অবদান অর্ধেক হয়ে যায়।" },
          { en: "Forgetting to convert mg to g (1 g = 1000 mg) at the end.", bn: "শেষে মিগ্রাকে গ্রামে রূপান্তর করতে ভুলে যাওয়া (১ গ্রাম = ১০০০ মিগ্রা)।" },
          { en: "Reading the scale from the wrong end, or counting marks instead of divisions.", bn: "স্কেল উল্টো দিক থেকে পড়া, বা ভাগের বদলে দাগ গণনা করা।" },
          { en: "Zeroing the balance with the rider away from the 0 mark.", bn: "রাইডার ০ দাগে না রেখে ব্যালেন্স শূন্যীকরণ করা।" },
          { en: "Changing weights without arresting the beam, which wears the knife edge.", bn: "বীম না আটকে বাটখারা বদলানো, যা ছুরির প্রান্ত ক্ষয় করে।" },
          { en: "Adding the rider contribution twice, or adding it to the sample side.", bn: "রাইডারের অবদান দুইবার যোগ করা বা নমুনার দিকে যোগ করা।" },
          { en: "Reading the pointer before the beam has stopped swinging.", bn: "বীম দুলতে থাকা অবস্থাতেই সূচক পড়া।" },
        ],
      },
    ],
  },
  {
    id: "advantages",
    title: { en: "6. Advantages, limitations and comparison", bn: "৬. সুবিধা, সীমাবদ্ধতা ও তুলনা" },
    sections: [
      {
        id: "pros-cons",
        title: { en: "Advantages and limitations", bn: "সুবিধা ও সীমাবদ্ধতা" },
        facts: [
          { term: { en: "Advantages", bn: "সুবিধা" }, value: { en: "Works without electricity; accurate to 0.0001 g; simple and durable; the rider gives a continuous fine adjustment.", bn: "বিদ্যুৎ ছাড়াই চলে; ০.০০০১ গ্রাম পর্যন্ত নির্ভুল; সরল ও টেকসই; রাইডার দিয়ে ক্রমাগত সূক্ষ্ম সমন্বয় সম্ভব।" } },
          { term: { en: "Limitations", bn: "সীমাবদ্ধতা" }, value: { en: "Needs skill and time; sensitive to draughts, vibration and levelling errors; the beam must be zeroed before every experiment.", bn: "দক্ষতা ও সময় লাগে; বাতাসের ঝোঁক, কম্পন ও সমতল না করার ভুলে সংবেদনশীল; প্রতিটি পরীক্ষার আগে বীম শূন্যীকরণ করতে হয়।" } },
        ],
      },
      {
        id: "vs-digital",
        title: { en: "Paul-Bunge balance vs digital balance", bn: "পল-বুঙ্গি ব্যালেন্স বনাম ডিজিটাল ব্যালেন্স" },
        facts: [
          { term: { en: "Power", bn: "বিদ্যুৎ" }, value: { en: "Paul-Bunge: no power needed · Digital: battery or mains needed", bn: "পল-বুঙ্গি: বিদ্যুৎ লাগে না · ডিজিটাল: ব্যাটারি বা বিদ্যুৎ লাগে" } },
          { term: { en: "Precision", bn: "সূক্ষ্মতা" }, value: { en: "Paul-Bunge: 0.0001 g · Digital: 0.01 g (2-digit) or 0.0001 g (4-digit)", bn: "পল-বুঙ্গি: ০.০০০১ গ্রাম · ডিজিটাল: ০.০১ গ্রাম (২-ডিজিট) বা ০.০০০১ গ্রাম (৪-ডিজিট)" } },
          { term: { en: "Weights", bn: "বাটখারা" }, value: { en: "Paul-Bunge: weights and rider required · Digital: no weights needed", bn: "পল-বুঙ্গি: বাটখারা ও রাইডার লাগে · ডিজিটাল: বাটখারা লাগে না" } },
          { term: { en: "Speed", bn: "গতি" }, value: { en: "Paul-Bunge: slower, needs care · Digital: quick and simple", bn: "পল-বুঙ্গি: ধীর, সতর্কতা দরকার · ডিজিটাল: দ্রুত ও সহজ" } },
        ],
      },
    ],
  },
];