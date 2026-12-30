import type { Bilingual, ComponentId } from "@/types";

export interface ComponentInfo {
  id: ComponentId;
  name: Bilingual;
  /** One line summary shown in the component list. */
  short: Bilingual;
  purpose: Bilingual;
  howItWorks: Bilingual;
  importance: Bilingual;
  /** Anchor point in the 1000 x 760 SVG viewBox, used for the callout. */
  hotspot: { x: number; y: number };
}

/**
 * The parts of a Paul-Bunge chemical balance as described in the NCTB HSC
 * chemistry textbook and in the laboratory guides used in Bangladesh. No part
 * is listed that is not physically present on the instrument.
 */
export const COMPONENTS: ComponentInfo[] = [
  {
    id: "base",
    name: { en: "Base (bed)", bn: "বেদী" },
    short: {
      en: "Heavy base that carries the pillar and the levelling screws",
      bn: "স্তম্ভ ও সমতল স্ক্রু বহনকারী ভারী বেদী",
    },
    purpose: {
      en: "Supports the whole instrument and gives it stability. The pillar is fixed to the centre of the base.",
      bn: "পুরো যন্ত্রটিকে স্থিরতা দেয়। স্তম্ভটি বেদীর মাঝখানে দৃঢ়ভাবে বসানো থাকে।",
    },
    howItWorks: {
      en: "The base rests on three levelling screws. Turning the screws tilts the base until the bubble of the spirit level is centred, so that the knife edges become horizontal.",
      bn: "বেদীটি তিনটি সমতল স্ক্রুর ওপর দাঁড়িয়ে থাকে। স্ক্রু ঘুরিয়ে বেদীকে এমনভাবে কাত করা হয় যাতে স্পিরিট লেভেলের বুদ্বুদ মাঝখানে আসে, অর্থাৎ ছুরির প্রান্ত অনুভূমিক হয়।",
    },
    importance: {
      en: "If the base is not level, the beam tilts even with equal masses on the two pans and the pointer does not rest on zero. Every weighing starts with levelling.",
      bn: "বেদী সমতল না হলে দুই পাল্লায় সমান ভর থাকলেও বীম কাত হয় এবং সূচক শূন্য দাগে থামে না। তাই প্রতিটি ওজনের শুরুতেই সমতল করা হয়।",
    },
    hotspot: { x: 500, y: 660 },
  },
  {
    id: "levellingScrews",
    name: { en: "Levelling screws", bn: "সমতল স্ক্রু (অ্যাডজাস্টিং স্ক্রু)" },
    short: { en: "Three screws used to level the balance", bn: "ব্যালেন্স সমতল করার তিনটি স্ক্রু" },
    purpose: {
      en: "Adjust the height of the base so that it becomes exactly horizontal.",
      bn: "বেদীর উচ্চতা ঠিক করে তাকে সম্পূর্ণ অনুভূমিক করা।",
    },
    howItWorks: {
      en: "Turning a screw raises or lowers that corner of the base. The student watches the spirit level and turns the screws until the bubble sits between the two marks in the middle of the tube.",
      bn: "স্ক্রু ঘোরালে বেদীর সেই কোণটি ওঠে বা নামে। স্পিরিট লেভেল দেখতে দেখতে স্ক্রু ঘোরানো হয়, যতক্ষণ না বুদ্বুদ নলের মাঝখানের দুটি দাগের মধ্যে বসে।",
    },
    importance: {
      en: "A balance that is not level gives a false zero. Levelling must be done before the balance is zeroed and before every experiment.",
      bn: "ব্যালেন্স সমতল না হলে ভুল শূন্য বিন্দু পাওয়া যায়। শূন্যীকরণ ও প্রতিটি পরীক্ষার আগে সমতল করা অপরিহার্য।",
    },
    hotspot: { x: 330, y: 690 },
  },
  {
    id: "spiritLevel",
    name: { en: "Spirit level", bn: "স্পিরিট লেভেল" },
    short: { en: "Bubble level fixed on the base", bn: "বেদীতে বসানো বুদ্বুদ লেভেল" },
    purpose: {
      en: "Shows whether the base of the balance is horizontal.",
      bn: "ব্যালেন্সের বেদী অনুভূমিক আছে কি না তা দেখায়।",
    },
    howItWorks: {
      en: "A sealed glass tube filled with liquid and a small air bubble. The bubble always rises to the highest point of the tube, so it stays in the middle only when the tube is perfectly horizontal.",
      bn: "তরল ও অল্প বায়ু ভরা সিল করা কাঁচের নল। বুদ্বুদ সর্বদা নলের সবচেয়ে উঁচু স্থানে ওঠে, তাই নল সম্পূর্ণ অনুভূমিক হলে বুদ্বুদ মাঝখানে থাকে।",
    },
    importance: {
      en: "It is the quick visual check for levelling. The pointer being on zero is not enough if the bubble is off-centre.",
      bn: "সমতল করার দ্রুত চোখে দেখার উপায়। বুদ্বুদ মাঝখানে না থাকলে সূচক শূন্যে থাকলেও ব্যালেন্স নির্ভরযোগ্য নয়।",
    },
    hotspot: { x: 500, y: 648 },
  },
  {
    id: "pillar",
    name: { en: "Pillar", bn: "স্তম্ভ" },
    short: { en: "Vertical column that carries the beam", bn: "বীম বহনকারী উল্লম্ব স্তম্ভ" },
    purpose: {
      en: "Holds the beam high above the base so that the pans and the rider scale have room to move.",
      bn: "বীমকে বেদীর অনেক উপরে ধরে রাখে, যাতে পাল্লা ও রাইডার স্কেল স্বাধীনভাবে চলতে পারে।",
    },
    howItWorks: {
      en: "It is a strong vertical column. Its lower part is hollow and filled with lead, which lowers the centre of gravity and makes the balance steady against vibration.",
      bn: "এটি একটি মজবুত উল্লম্ব স্তম্ভ। এর নিচের অংশ ফাঁপা এবং সীসা দিয়ে ভরা থাকে; ফলে ভরকেন্দ্র নিচে নামে এবং ব্যালেন্স কম্পন থেকে স্থির থাকে।",
    },
    importance: {
      en: "A steady pillar keeps the knife edges still. Any shake of the pillar is transferred directly to the beam and spoils the reading.",
      bn: "স্থির স্তম্ভ ছুরির প্রান্তকে স্থির রাখে। স্তম্ভ কাঁপলে সরাসরি বীম কাঁপে এবং পাঠ নষ্ট হয়।",
    },
    hotspot: { x: 500, y: 380 },
  },
  {
    id: "agatePlate",
    name: { en: "Agate plate", bn: "এগেট প্লেট" },
    short: { en: "Hard plate on which the knife edge rests", bn: "যার ওপর ছুরির প্রান্ত ভর দেয় এমন কঠিন প্লেট" },
    purpose: {
      en: "Provides a hard, smooth, low-friction bearing for the central knife edge of the beam.",
      bn: "বীমের কেন্দ্রীয় ছুরির প্রান্তের জন্য কঠিন, মসৃণ ও কম ঘর্ষণের ভর দেয়।",
    },
    howItWorks: {
      en: "Agate is a very hard silica mineral. Because it does not wear or dent easily, the knife edge keeps its sharp line of contact and the beam rotates with almost no friction.",
      bn: "এগেট অত্যন্ত কঠিন সিলিকা খনিজ। এটি সহজে ক্ষয় পায় না, তাই ছুরির প্রান্ত ধারালো থাকে এবং বীম প্রায় ঘর্ষণহীনভাবে ঘোরে।",
    },
    importance: {
      en: "The sharpness of the knife edge and the hardness of the agate together decide how small a mass difference the balance can detect.",
      bn: "ছুরির প্রান্তের ধার ও এগেটের কঠিনতা মিলেই নির্ধারণ করে ব্যালেন্স কত সূক্ষ্ম ভর পার্থক্য ধরতে পারে।",
    },
    hotspot: { x: 500, y: 152 },
  },
  {
    id: "knifeEdge",
    name: { en: "Central knife edge", bn: "কেন্দ্রীয় ছুরির প্রান্ত (নাইফ এজ)" },
    short: { en: "Sharp edge on which the beam pivots", bn: "যার ওপর বীম দুলে ওঠে এমন ধারালো প্রান্ত" },
    purpose: {
      en: "Acts as the fulcrum of the beam, so the beam can tilt freely in both directions.",
      bn: "বীমের সপারদি হিসেবে কাজ করে, যাতে বীম দুই দিকে স্বাধীনভাবে হেলে।",
    },
    howItWorks: {
      en: "A hard steel wedge fixed at the middle of the beam rests on the agate plate. The whole beam turns about this line of contact with very little friction, so even a 0.1 mg difference is enough to tilt it.",
      bn: "বীমের মাঝখানে বসানো কঠিন ইস্পাতের ধারালো খণ্ড এগেট প্লেটের ওপর ভর দেয়। খুব কম ঘর্ষণে পুরো বীম এই রেখার চারপাশে ঘোরে, তাই ০.১ মিগ্রা পার্থক্যও বীমকে হেলাতে পারে।",
    },
    importance: {
      en: "The beam must always be resting on its knife edge while the reading is taken. Lifting it with the handle (arresting) protects the edge from damage when weights are changed.",
      bn: "পাঠ নেওয়ার সময় বীম অবশ্যই ছুরির প্রান্তের ওপর থাকতে হবে। বাটখারা বদলানোর সময় হ্যান্ডল দিয়ে বীম তুলে রাখলে প্রান্তটি ক্ষত থেকে বাঁচে।",
    },
    hotspot: { x: 500, y: 140 },
  },
  {
    id: "beam",
    name: { en: "Beam (tuladanḍa)", bn: "বীম (তুলাদণ্ড)" },
    short: { en: "Short horizontal bar that carries the pans", bn: "পাল্লা বহনকারী ছোট অনুভূমিক দণ্ড" },
    purpose: {
      en: "Transmits the load of the two pans to the central knife edge and carries the rider scale on its upper surface.",
      bn: "দুই পাল্লার ভর কেন্দ্রীয় ছুরির প্রান্তে পৌঁছে দেয় এবং এর উপরের তলে রাইডার স্কেল থাকে।",
    },
    howItWorks: {
      en: "It is a short, stiff, light metal bar balanced on the knife edge. Paul Bunge made the beam short (1866) so that the balance settles quickly; the long pointer makes up for the short beam.",
      bn: "এটি ছোট, শক্ত ও হালকা ধাতব দণ্ড, ছুরির প্রান্তের ওপর ভারসাম্যে রাখা। পল বুঙ্গি ১৮৬৬ সালে বীম ছোট করেছিলেন যাতে ব্যালেন্স দ্রুত স্থির হয়; ছোট বীমের ঘাটতি পূরণ করে লম্বা সূচক।",
    },
    importance: {
      en: "The beam is the arm of the balance. Its ends must hang the pans at equal distances from the knife edge, otherwise the reading is wrong.",
      bn: "বীমই ব্যালেন্সের বাহু। ছুরির প্রান্ত থেকে দুই পাল্লার দূরত্ব সমান হতে হবে, নইলে পাঠ ভুল হবে।",
    },
    hotspot: { x: 250, y: 124 },
  },
  {
    id: "graduatedScale",
    name: { en: "Graduated scale (0–100)", bn: "দাগাঙ্কিত স্কেল (০–১০০)" },
    short: { en: "100-division scale engraved on the beam", bn: "বীমে খোদাই করা ১০০-ভাগের স্কেল" },
    purpose: {
      en: "Measures how far the rider has been moved, and therefore how much extra mass it represents.",
      bn: "রাইডার কতটা সরানো হয়েছে এবং সেজন্য কত অতিরিক্ত ভর পাওয়া গেল তা মাপে।",
    },
    howItWorks: {
      en: "The beam is divided into 100 equal parts. The left end is marked 0 and the right end 100. One division corresponds to the rider constant of that balance (2w/100).",
      bn: "বীমটি ১০০টি সমান ভাগে ভাগ করা। বাম প্রান্তে ০ এবং ডান প্রান্তে ১০০ চিহ্নিত। প্রতি ভাগ বোঝায় ওই ব্যালেন্সের রাইডার ধ্রুবক (2w/১০০)।",
    },
    importance: {
      en: "The scale reading is what converts the rider position into a mass. Reading it from the wrong end, or reading the marks instead of the divisions, gives a wrong mass.",
      bn: "স্কেলের পাঠই রাইডারের অবস্থানকে ভরে রূপান্তর করে। উল্টো দিক থেকে পড়া বা দাগ ও ভাগ গুলিয়ে ফেললে ভর ভুল হয়।",
    },
    hotspot: { x: 760, y: 122 },
  },
  {
    id: "rider",
    name: { en: "Rider", bn: "রাইডার" },
    short: { en: "Small known mass that slides along the scale", bn: "স্কেল বরাবর সরানো ছোট নির্দিষ্ট ভর" },
    purpose: {
      en: "Supplies the very small mass that no ordinary weight in the box can provide, so that the weighing becomes accurate to 0.1 mg.",
      bn: "বাটখারার বাক্সে যে খুব সূক্ষ্ম ভর পাওয়া যায় না, তা সরবরাহ করে; ফলে ওজন নির্ভুল হয় ০.১ মিগ্রা পর্যন্ত।",
    },
    howItWorks: {
      en: "It is a thin, bent wire of platinum or aluminium of known mass (usually 5 mg or 10 mg) that hangs over the beam and can be slid along the scale. The balance is zeroed with the rider on the 0 mark, so moving it to the right adds 2w/100 of effective mass for every division.",
      bn: "এটি নির্দিষ্ট ভরের (সাধারণত ৫ মিগ্রা বা ১০ মিগ্রা) পাতলা বাঁকানো প্ল্যাটিনাম বা অ্যালুমিনিয়ামের তার, যা বীমের ওপর ঝুলিয়ে স্কেল বরাবর সরানো যায়। রাইডার ০ দাগে রেখে ব্যালেন্স শূন্যীকৃত করা হয়, তাই ডানদিকে প্রতি ভাগ সরালে 2w/১০০ কার্যকর ভর যোগ হয়।",
    },
    importance: {
      en: "It is the key to the Paul-Bunge balance: the rider constant, not the rider mass, decides the least count of the instrument.",
      bn: "পল-বুঙ্গি ব্যালেন্সের মূল সুরক্ষা। ব্যালেন্সের সূক্ষ্মতা নির্ধারণ করে রাইডারের ভর নয়, রাইডার ধ্রুবক।",
    },
    hotspot: { x: 640, y: 118 },
  },
  {
    id: "pointer",
    name: { en: "Pointer", bn: "সূচক (পয়েন্টার)" },
    short: { en: "Long needle that shows the tilt of the beam", bn: "বীমের হেলে পড়া দেখানো লম্বা সূঁচ" },
    purpose: {
      en: "Amplifies the small rotation of the beam so that even a tiny mass difference is visible.",
      bn: "বীমের সামান্য ঘূর্ণনকে বড় করে দেখায়, যাতে সামান্য ভর পার্থক্যও চোখে পড়ে।",
    },
    howItWorks: {
      en: "It is fixed rigidly to the middle of the beam and points downwards. Because it is long, a very small tilt of the beam swings its tip a visible distance over the pointer scale.",
      bn: "এটি বীমের মাঝখানে দৃঢ়ভাবে বসানো এবং নিচের দিকে নির্দেশ করে। লম্বা হওয়ায় বীমের সামান্য হেলেও সূচকের ডগা মূল স্কেলের ওপর দৃশ্যমান দূরত্ব সরে যায়।",
    },
    importance: {
      en: "The pointer is the instrument's indicator of equilibrium. When it rests exactly on the 0 mark of the pointer scale, the two sides are balanced.",
      bn: "সাম্যাবস্থার সূচক হিসেবে কাজ করে। সূচক মূল স্কেলের ঠিক ০ দাগে থামলে দুই পাশ ভারসাম্যে থাকে।",
    },
    hotspot: { x: 500, y: 440 },
  },
  {
    id: "pointerScale",
    name: { en: "Pointer scale (main scale)", bn: "মূল স্কেল (সূচক স্কেল)" },
    short: { en: "Small scale behind the pointer tip", bn: "সূচকের ডগার পেছনের ছোট স্কেল" },
    purpose: {
      en: "Shows whether the pointer is on zero and how far it swings to either side.",
      bn: "সূচক শূন্য দাগে আছে কি না এবং দুই দিকে কতটা সরে তা দেখায়।",
    },
    howItWorks: {
      en: "It is a small arc of divisions fixed to the pillar, with 0 in the middle. When the balance is level the pointer rests at 0; an unequal load swings it left or right.",
      bn: "স্তম্ভে বসানো ছোট বৃত্তাকার দাগ, মাঝখানে ০। ব্যালেন্স সমতলে থাকলে সূচক ০ দাগে থাকে; ভার অসমান হলে বাম বা ডানে সরে যায়।",
    },
    importance: {
      en: "It tells the student when to stop adding weights. Equilibrium is declared only when the pointer rests on zero after the beam is released.",
      bn: "কখন বাটখারা দেওয়া বন্ধ করতে হবে তা বলে দেয়। বীম মুক্ত করে দেওয়ার পর সূচক শূন্য দাগে থামলেই সাম্যাবস্থা ঘোষণা করা হয়।",
    },
    hotspot: { x: 500, y: 500 },
  },
  {
    id: "hangers",
    name: { en: "Pan hangers (stirrups)", bn: "পাল্লার ঝুলানো তার (স্টিরাপ)" },
    short: { en: "Wires that suspend the pans from the beam", bn: "বীম থেকে পাল্লা ঝুলিয়ে রাখা তার" },
    purpose: {
      en: "Carry the pans and keep them hanging level from the ends of the beam.",
      bn: "পাল্লাগুলো বহন করে এবং বীমের প্রান্ত থেকে সোজা ঝুলিয়ে রাখে।",
    },
    howItWorks: {
      en: "Three light wires (or a stirrup) run from the end of the beam down to the rim of the pan. They are long enough that the pan stays horizontal even when the beam tilts slightly.",
      bn: "তিনটি হালকা তার (বা স্টিরাপ) বীমের প্রান্ত থেকে পাল্লার কিনারায় নেমে আসে। তারগুলো এত লম্বা যে বীম সামান্য হেললেও পাল্লা অনুভূমিক থাকে।",
    },
    importance: {
      en: "The hangers keep the load centred over the end of the beam. A bent or twisted hanger adds a false torque and ruins the reading.",
      bn: "হ্যাঙ্গার ভরকে বীমের প্রান্তের ঠিক ওপর দিয়ে নামিয়ে আনে। বাঁকা বা পেঁচানো তার ভুল টর্ক তৈরি করে পাঠ নষ্ট করে।",
    },
    hotspot: { x: 190, y: 400 },
  },
  {
    id: "panLeft",
    name: { en: "Left pan (sample pan)", bn: "বাম পাল্লা (নমুনা পাল্লা)" },
    short: { en: "Pan that holds the substance being weighed", bn: "যে পদার্থ ওজন করা হচ্ছে তা রাখার পাল্লা" },
    purpose: {
      en: "Holds the substance (in a weighing bottle or on a watch glass) whose mass is to be found.",
      bn: "ওজন করতে হওয়া পদার্থটি (ওজন বোতলে বা ওয়াচ গ্লাসে) রাখার জায়গা।",
    },
    howItWorks: {
      en: "The sample is never placed directly on the pan. It is kept in a small weighing bottle or watch glass, which is placed on the left pan; the bottle's mass is either tared off or subtracted.",
      bn: "নমুনা সরাসরি পাল্লায় রাখা হয় না। ছোট ওজন বোতলে বা ওয়াচ গ্লাসে রেখে তা বাম পাল্লায় বসানো হয়; বোতলের ভর বাদ দেওয়া হয়।",
    },
    importance: {
      en: "The left pan must be clean and dry. Any dust, moisture or spilled chemical adds mass and makes the result wrong.",
      bn: "বাম পাল্লা পরিষ্কার ও শুষ্ক থাকতে হবে। ধুলো, আর্দ্রতা বা পড়ে থাকা রাসায়নিক ভর বাড়িয়ে ফল ভুল করে দেয়।",
    },
    hotspot: { x: 150, y: 490 },
  },
  {
    id: "panRight",
    name: { en: "Right pan (weights pan)", bn: "ডান পাল্লা (বাটখারা পাল্লা)" },
    short: { en: "Pan that holds the known weights", bn: "জানা বাটখারা রাখার পাল্লা" },
    purpose: {
      en: "Carries the standard weights that balance the unknown mass on the left pan.",
      bn: "বাম পাল্লার অজানা ভরের বিপরীতে যে প্রমাণ বাটখারা বসানো হয় তা রাখে।",
    },
    howItWorks: {
      en: "Weights are added in descending order with forceps. When the weights alone are just too small, the rider is moved along the beam until the pointer comes back to zero.",
      bn: "চিমটা দিয়ে বড় থেকে ছোট ক্রমে বাটখারা দেওয়া হয়। বাটখারা একটু কম পড়লে রাইডার স্কেল বরাবর সরানো হয়, যতক্ষণ না সূচক আবার শূন্যে ফিরে আসে।",
    },
    importance: {
      en: "The sum of the weights on this pan is the whole part of the unknown mass. Adding weights in the wrong order wastes time and can overload the beam.",
      bn: "এই পাল্লার বাটখারার যোগফলই অজানা ভরের পূর্ণ অংশ। ভুল ক্রমে বাটখারা দিলে সময় নষ্ট হয় এবং বীমে অতিরিক্ত ভর পড়তে পারে।",
    },
    hotspot: { x: 850, y: 490 },
  },
  {
    id: "sample",
    name: { en: "Sample (weighing bottle)", bn: "নমুনা (ওজন বোতল)" },
    short: { en: "The substance being weighed on the left pan", bn: "বাম পাল্লায় ওজন করা পদার্থ" },
    purpose: {
      en: "The unknown substance whose mass the experiment has to determine.",
      bn: "যে অজানা পদার্থের ভর পরীক্ষায় নির্ণয় করতে হবে।",
    },
    howItWorks: {
      en: "Primary standard substances (oxalic acid, anhydrous sodium carbonate, potassium dichromate) are weighed in a small stoppered weighing bottle so that they do not absorb moisture or carbon dioxide from the air.",
      bn: "প্রাইমারি স্ট্যান্ডার্ড পদার্থ (অক্সালিক অ্যাসিড, জলশূন্য সোডিয়াম কার্বোনেট, পটাশিয়াম ডাইক্রোমেট) ছোট স্টপারযুক্ত ওজন বোতলে ওজন করা হয়, যাতে বায়ু থেকে আর্দ্রতা বা কার্বন ডাই-অক্সাইড শুষে না নেয়।",
    },
    importance: {
      en: "Volumetric analysis needs the mass to four decimal places of a gram. A wrong sample mass makes the whole titration result wrong.",
      bn: "আয়তনিক বিশ্লেষণে গ্রামের চার দশমিক স্থান পর্যন্ত ভর লাগে। নমুনার ভর ভুল হলে পুরো টাইট্রেশনের ফল ভুল হয়।",
    },
    hotspot: { x: 150, y: 462 },
  },
  {
    id: "weights",
    name: { en: "Weights", bn: "বাটখারা" },
    short: { en: "Standard brass weights of known mass", bn: "নির্দিষ্ট ভরের পিতলের বাটখারা" },
    purpose: {
      en: "Provide the known mass that balances the unknown substance on the left pan.",
      bn: "বাম পাল্লার অজানা পদার্থের বিপরীতে জানা ভর সরবরাহ করে।",
    },
    howItWorks: {
      en: "The weight box follows the 5 : 2 : 2 : 1 series (100 g, 50 g, 20 g, 20 g, 10 g, 5 g, 2 g, 2 g, 1 g and the milligram weights 500 mg down to 1 mg). Any mass up to the capacity can be built from them.",
      bn: "ওজন বাক্সে ৫ : ২ : ২ : ১ ক্রম অনুসারে বাটখারা থাকে (১০০ গ্রাম, ৫০, ২০, ২০, ১০, ৫, ২, ২, ১ গ্রাম এবং ৫০০ মিগ্রা থেকে ১ মিগ্রা পর্যন্ত)। এগুলো দিয়ে ধারণক্ষমতার মধ্যে যেকোনো ভর তৈরি করা যায়।",
    },
    importance: {
      en: "Weights must be handled with forceps, never with bare fingers; sweat and grease change their mass. Each weight is used at most as many times as it exists in the box.",
      bn: "বাটখারা সর্বদা চিমটা দিয়ে ধরতে হয়, খালি হাতে নয়; ঘাম ও তেল ভর বদলে দেয়। বাক্সে যেমন সংখ্যক বাটখারা আছে, ততবারই ব্যবহার করা যায়।",
    },
    hotspot: { x: 850, y: 462 },
  },
  {
    id: "glassCase",
    name: { en: "Glass case", bn: "কাঁচের বক্স" },
    short: { en: "Glass enclosure around the beam and pans", bn: "বীম ও পাল্লার চারপাশের কাঁচের ঘের" },
    purpose: {
      en: "Protects the beam, pans and pointer from dust, moisture and draughts of air.",
      bn: "বীম, পাল্লা ও সূচককে ধুলো, আর্দ্রতা ও বাতাসের ঝোঁক থেকে রক্ষা করে।",
    },
    howItWorks: {
      en: "The beam and pans stand inside a glass box with sliding doors. The front glass is lifted (or the side door opened) only while weights or the sample are being changed; the case is closed while the beam is free.",
      bn: "বীম ও পাল্লা কাঁচের বাক্সের ভেতরে থাকে, যার দরজা সরানো যায়। বাটখারা বা নমুনা বদলানোর সময়ই শুধু সামনের কাঁচ তোলা হয়; বীম মুক্ত থাকা অবস্থায় বক্স বন্ধ থাকে।",
    },
    importance: {
      en: "A draught inside the case can move the pointer by several divisions. This is why the case must be closed before the final reading.",
      bn: "বক্সের ভেতরের বাতাসের ঝোঁকে সূচক বহু ভাগ সরে যেতে পারে। তাই চূড়ান্ত পাঠের আগে বক্স বন্ধ থাকা জরুরি।",
    },
    hotspot: { x: 880, y: 210 },
  },
  {
    id: "arrestHandle",
    name: { en: "Arrestment handle", bn: "হ্যান্ডল (প্যান আটকানোর হ্যান্ডল)" },
    short: { en: "Handle that lifts the beam off its knife edge", bn: "বীমকে ছুরির প্রান্ত থেকে তুলে নেওয়ার হ্যান্ডল" },
    purpose: {
      en: "Locks the beam level and rests the pans on their supports while weights, rider or sample are being changed.",
      bn: "বাটখারা, রাইডার বা নমুনা বদলানোর সময় বীমকে স্থির করে পাল্লাগুলো ভর দেওয়া অবস্থায় রাখে।",
    },
    howItWorks: {
      en: "Turning the handle raises the agate plate (or lowers the beam supports) so that the knife edge leaves its bearing and the beam rests on its supports. Turning it back releases the beam.",
      bn: "হ্যান্ডল ঘোরালে এগেট প্লেট উঠে যায় (বা সাপোর্ট নামে), ফলে ছুরির প্রান্ত ভর দেওয়া অবস্থা ছেড়ে দেয় এবং বীম সাপোর্টে বিশ্রাম নেয়। হ্যান্ডল আবার ঘোরালে বীম মুক্ত হয়।",
    },
    importance: {
      en: "Always arrest the beam before touching the weights or the rider. Changing loads on a free beam wears the knife edge and can bend the pointer.",
      bn: "বাটখারা বা রাইডারে হাত দেওয়ার আগে সবসময় বীম আটকে রাখতে হবে। মুক্ত বীমে ভর বদলালে ছুরির প্রান্ত ক্ষয় পায় এবং সূচক বেঁকে যেতে পারে।",
    },
    hotspot: { x: 745, y: 690 },
  },
];

export const COMPONENT_MAP: Record<ComponentId, ComponentInfo> = COMPONENTS.reduce(
  (map, info) => {
    map[info.id] = info;
    return map;
  },
  {} as Record<ComponentId, ComponentInfo>,
);

export function componentById(id: ComponentId): ComponentInfo {
  return COMPONENT_MAP[id];
}

/** Order in which the components are listed in the explorer. */
export const COMPONENT_ORDER: ComponentId[] = [
  "base",
  "levellingScrews",
  "spiritLevel",
  "pillar",
  "agatePlate",
  "knifeEdge",
  "beam",
  "graduatedScale",
  "rider",
  "pointer",
  "pointerScale",
  "hangers",
  "panLeft",
  "panRight",
  "sample",
  "weights",
  "glassCase",
  "arrestHandle",
];