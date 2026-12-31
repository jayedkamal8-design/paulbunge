import type { Lang } from "@/types";

/**
 * Interface strings in English and Bangla. Keys are typed so a missing
 * translation is a compile-time error.
 */
export const UI_STRINGS = {
  // Navigation
  "nav.lab": { en: "Interactive Lab", bn: "ইন্টারঅ্যাকটিভ ল্যাব" },
  "nav.learn": { en: "Learn the Instrument", bn: "যন্ত্রটি চিনে নাও" },
  "nav.weighing": { en: "Virtual Weighing", bn: "ভার্চুয়াল ওজন" },
  "nav.calculator": { en: "Calculation Lab", bn: "হিসাব ল্যাব" },
  "nav.formulas": { en: "Formula Library", bn: "সূত্রাগার" },
  "nav.practice": { en: "Practice & Quiz", bn: "অনুশীলন ও কুইজ" },
  "nav.help": { en: "Help", bn: "সহায়তা" },
  "nav.about": { en: "About", bn: "পরিচিতি" },
  "nav.menu": { en: "Menu", bn: "মেনু" },
  "nav.openMenu": { en: "Open navigation menu", bn: "নেভিগেশন মেনু খোলো" },
  "nav.lab.short": { en: "Lab", bn: "ল্যাব" },
  "nav.learn.short": { en: "Learn", bn: "শেখো" },
  "nav.weighing.short": { en: "Weighing", bn: "ওজন" },
  "nav.calculator.short": { en: "Calculator", bn: "হিসাব" },
  "nav.formulas.short": { en: "Formulas", bn: "সূত্র" },
  "nav.practice.short": { en: "Practice", bn: "অনুশীলন" },
  "nav.help.short": { en: "Help", bn: "সহায়তা" },
  "nav.about.short": { en: "About", bn: "পরিচিতি" },
  "site.title": { en: "Paul-Bunge Balance", bn: "পল-বুঙ্গি ব্যালেন্স" },
  "site.subtitle": { en: "HSC Chemistry · Interactive Laboratory", bn: "এইচএসসি রসায়ন · ইন্টারঅ্যাকটিভ ল্যাবরেটরি" },
  "site.skip": { en: "Skip to main content", bn: "মূল বিষয়ে যাও" },
  "site.footer": {
    en: "Built for Bangladesh HSC chemistry students. Scientific model verified against the NCTB HSC textbook convention (R = 2w/N).",
    bn: "বাংলাদেশের এইচএসসি রসায়নের শিক্ষার্থীদের জন্য তৈরি। বৈজ্ঞানিক মডেল যাচাই করা হয়েছে জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ডের পদ্ধতির সাথে (R = 2w/N)।",
  },

  // Common
  "common.language": { en: "Language", bn: "ভাষা" },
  "common.theme": { en: "Toggle colour theme", bn: "রঙের থিম বদলাও" },
  "common.light": { en: "Light", bn: "হালকা" },
  "common.dark": { en: "Dark", bn: "গাঢ়" },
  "common.close": { en: "Close", bn: "বন্ধ করো" },
  "common.reset": { en: "Reset", bn: "রিসেট" },
  "common.clear": { en: "Clear", bn: "মুছে ফেলো" },
  "common.back": { en: "Back", bn: "ফিরে যাও" },
  "common.next": { en: "Next", bn: "পরবর্তী" },
  "common.loading": { en: "Loading…", bn: "লোড হচ্ছে…" },
  "common.optional": { en: "optional", bn: "ঐচ্ছিক" },
  "common.hint": { en: "Hint", bn: "ইঙ্গিত" },

  // Lab page
  "lab.title": { en: "Interactive Paul-Bunge Balance", bn: "ইন্টারঅ্যাকটিভ পল-বুঙ্গি ব্যালেন্স" },
  "lab.subtitle": {
    en: "Click a part to identify it, drag the rider along the beam, and place weights on the right pan.",
    bn: "কোনো অংশে ক্লিক করে চিনে নাও, রাইডারটি বীম বরাবর টেনে সরাও এবং ডান পাল্লায় বাটখারা রাখো।",
  },
  "lab.balanceCard": { en: "The instrument", bn: "যন্ত্রটি" },
  "lab.panel.components": { en: "Parts", bn: "অংশসমূহ" },
  "lab.panel.weightBox": { en: "Weight box", bn: "ওজন বক্স" },
  "lab.panel.rider": { en: "Rider", bn: "রাইডার" },
  "lab.componentsHint": {
    en: "18 parts · click one in the drawing or in the list",
    bn: "১৮টি অংশ · ছবিতে বা তালিকায় ক্লিক করো",
  },
  "lab.partSelected": { en: "Selected part", bn: "নির্বাচিত অংশ" },
  "lab.partName": { en: "Name", bn: "নাম" },
  "lab.partPurpose": { en: "Purpose", bn: "উদ্দেশ্য" },
  "lab.partHow": { en: "How it works", bn: "কীভাবে কাজ করে" },
  "lab.partImportance": { en: "Why it matters", bn: "কেন গুরুত্বপূর্ণ" },
  "lab.clearSelection": { en: "Clear selection", bn: "নির্বাচন বাতিল করো" },
  "lab.selectPrompt": {
    en: "Select a part of the balance to read its English and Bangla name, purpose and importance.",
    bn: "ব্যালেন্সের কোনো অংশ নির্বাচন করলে তার ইংরেজি ও বাংলা নাম, উদ্দেশ্য ও গুরুত্ব পড়তে পারবে।",
  },
  "lab.toggleGlass": { en: "Glass case", bn: "কাঁচের বক্স" },
  "lab.glassOpen": { en: "Open", bn: "খোলা" },
  "lab.glassClosed": { en: "Closed", bn: "বন্ধ" },
  "lab.toggleHandle": { en: "Beam", bn: "বীম" },
  "lab.arrest": { en: "Arrest beam", bn: "বীম আটকাও" },
  "lab.release": { en: "Release beam", bn: "বীম মুক্ত করো" },
  "lab.arrestHint": {
    en: "Arrest the beam before changing weights or the rider.",
    bn: "বাটখারা বা রাইডার বদলানোর আগে বীম আটকে রাখো।",
  },
  "lab.riderMass": { en: "Rider mass", bn: "রাইডারের ভর" },
  "lab.reading": { en: "Rider reading", bn: "রাইডারের পাঠ" },
  "lab.riderConstant": { en: "Rider constant", bn: "রাইডার ধ্রুবক" },
  "lab.perDivision": { en: "per division", bn: "প্রতি ভাগে" },
  "lab.riderContribution": { en: "Rider contribution", bn: "রাইডারের অবদান" },
  "lab.leastCount": { en: "Least count", bn: "লঘিষ্ঠ গণন" },
  "lab.fullScale": { en: "Full-scale rider capacity", bn: "রাইডারের সর্বোচ্চ সক্ষমতা" },
  "lab.sliderLabel": { en: "Move the rider along the 100-division scale", bn: "১০০-ভাগ স্কেল বরাবর রাইডার সরাও" },
  "lab.dragHint": {
    en: "Drag the rider on the beam, use the slider, or press ← → (Shift = 10 divisions).",
    bn: "বীমে রাইডারটি টেনে সরাও, স্লাইডার ব্যবহার করো, বা ← → চাপো (Shift = ১০ ভাগ)।",
  },
  "lab.weightsOnPan": { en: "Weights on the right pan", bn: "ডান পাল্লার বাটখারা" },
  "lab.noWeights": { en: "No weights placed yet", bn: "এখনো কোনো বাটখারা রাখা হয়নি" },
  "lab.knownMass": { en: "Known mass (weights)", bn: "জানা ভর (বাটখারা)" },
  "lab.sampleOnPan": { en: "Sample on the left pan", bn: "বাম পাল্লার নমুনা" },
  "lab.noSample": { en: "Left pan is empty", bn: "বাম পাল্লা ফাঁকা" },
  "lab.calculatedMass": { en: "Calculated unknown mass", bn: "হিসাব করা অজানা ভর" },
  "lab.calculatedFormula": { en: "m = W + rR", bn: "m = W + rR" },
  "lab.weightBoxTitle": { en: "Weight box", bn: "ওজন বক্স" },
  "lab.weightBoxHint": {
    en: "Click a weight to place it on the right pan, or click a placed weight to take it off.",
    bn: "ডান পাল্লায় রাখতে বাটখারায় ক্লিক করো, সরাতে পাল্লায় থাকা বাটখারায় ক্লিক করো।",
  },
  "lab.weightBoxGram": { en: "Gram weights", bn: "গ্রাম বাটখারা" },
  "lab.weightBoxMilli": { en: "Milligram weights", bn: "মিগ্রা বাটখারা" },
  "lab.weightBoxRider": { en: "Riders in the box", bn: "বক্সে থাকা রাইডার" },
  "lab.weightBoxPlaced": { en: "On the pan", bn: "পাল্লায় আছে" },
  "lab.weightBoxRemaining": { en: "in the box", bn: "বক্সে আছে" },
  "lab.weightBoxEmpty": { en: "Nothing placed yet", bn: "এখনো কিছু রাখা হয়নি" },
  "lab.totalPlaced": { en: "Total on the pan", bn: "পাল্লায় মোট ভর" },
  "lab.removeWeight": { en: "Remove", bn: "সরাও" },
  "lab.placeWeight": { en: "Place", bn: "রাখো" },
  "lab.resetBalance": { en: "Reset balance", bn: "ব্যালেন্স রিসেট" },
  "lab.resetConfirm": {
    en: "Reset the balance? Weights, rider position and the sample will be cleared.",
    bn: "ব্যালেন্স রিসেট করবে? বাটখারা, রাইডারের অবস্থান ও নমুনা মুছে যাবে।",
  },
  "lab.imbalance": { en: "Sample − known mass", bn: "নমুনা − জানা ভর" },
  "lab.leftPan": { en: "Left pan", bn: "বাম পাল্লা" },
  "lab.rightPan": { en: "Right pan", bn: "ডান পাল্লা" },
  "lab.placeSample": { en: "Place sample", bn: "নমুনা রাখো" },
  "lab.removeSample": { en: "Remove sample", bn: "নমুনা সরাও" },
  "lab.sampleMassInput": { en: "Sample mass (g)", bn: "নমুনার ভর (গ্রাম)" },
  "lab.sampleInputInvalid": { en: "Enter a mass between 0.1 g and 100 g.", bn: "০.১ গ্রাম থেকে ১০০ গ্রামের মধ্যে ভর দাও।" },
  "lab.experimentRunning": {
    en: "A weighing experiment is in progress — continue it on the Virtual Weighing page.",
    bn: "একটি ওজন পরীক্ষা চলছে — ভার্চুয়াল ওজন পাতায় গিয়ে তা চালিয়ে যাও।",
  },
  "lab.readingNote": {
    en: "Reading is counted from the 0 mark at the left end of the beam.",
    bn: "পাঠ বীমের বাম প্রান্তের ০ নম্বর দাগ থেকে গণনা করা হয়।",
  },

  // Status
  "status.empty": { en: "Empty pans — beam level", bn: "পাল্লা ফাঁকা — বীম সমতলে" },
  "status.sampleOnly": { en: "Sample on the left pan, nothing on the right", bn: "বাম পাল্লায় নমুনা, ডান পাল্লায় কিছু নেই" },
  "status.unbalancedLeft": { en: "Left pan heavier — pointer swings right", bn: "বাম পাল্লা ভারী — সূচক ডানে সরে" },
  "status.unbalancedRight": { en: "Right pan heavier — pointer swings left", bn: "ডান পাল্লা ভারী — সূচক বামে সরে" },
  "status.balanced": { en: "Balanced — pointer rests on zero", bn: "ভারসাম্য — সূচক শূন্যে থামে" },
  "status.arrested": { en: "Beam arrested — pans resting", bn: "বীম আটকানো — পাল্লা সাপোর্টে" },
  "status.nearBalanced": { en: "Almost balanced — {mg} mg short of zero", bn: "প্রায় ভারসাম্য — শূন্য থেকে {mg} মিগ্রা কম" },
  "status.bottomedOut": { en: "Pans resting on their supports (large imbalance)", bn: "পাল্লা সাপোর্টে ভর দিয়েছে (বড় অসামঞ্জস্য)" },
  "status.arrestedBalanced": { en: "Beam arrested — the two sides are equal; release it to see the pointer on zero", bn: "বীম আটকানো — দুই দিক সমান; সূচক শূন্যে দেখতে বীম মুক্ত করো" },

  // Learn page
  "learn.subtitle": {
    en: "What a Paul-Bunge balance is, how it is built, how the rider works, how to weigh with it and what mistakes to avoid.",
    bn: "পল-বুঙ্গি ব্যালেন্স কী, কীভাবে তৈরি, রাইডার কীভাবে কাজ করে, কীভাবে ওজন করতে হয় এবং কোন ভুলগুলো এড়াতে হবে।",
  },
  "learn.openLab": { en: "Open the Interactive Lab", bn: "ইন্টারঅ্যাকটিভ ল্যাবে যাও" },
  "learn.contents": { en: "Contents", bn: "সূচিপত্র" },
  "learn.cta": {
    en: "Ready to try it yourself? Every part of the drawing can be clicked, and the rider can be moved along the beam.",
    bn: "নিজে চেষ্টা করতে প্রস্তুত? ছবির প্রতিটি অংশে ক্লিক করা যায় এবং রাইডার বীম বরাবর সরানো যায়।",
  },

  // Help page
  "help.shortcuts": { en: "Keyboard shortcuts", bn: "কীবোর্ড শর্টকাট" },
  "help.shortcutTab": { en: "Move between the parts of the drawing and the controls.", bn: "ছবির অংশ ও নিয়ন্ত্রণগুলোর মধ্যে ঘোরা।" },
  "help.shortcutSelect": { en: "Select or deselect a part of the balance.", bn: "ব্যালেন্সের কোনো অংশ নির্বাচন বা বাতিল করা।" },
  "help.shortcutArrows": { en: "Move the rider by one division.", bn: "রাইডার এক ভাগ সরানো।" },
  "help.shortcutShift": { en: "Move the rider by ten divisions.", bn: "রাইডার দশ ভাগ সরানো।" },
  "help.resetNote": {
    en: "The balance state is kept in this browser only. Reset the balance from the Interactive Lab or start a new experiment to begin again.",
    bn: "ব্যালেন্সের অবস্থা শুধু এই ব্রাউজারে থাকে। আবার শুরু করতে ইন্টারঅ্যাকটিভ ল্যাব থেকে ব্যালেন্স রিসেট করো বা নতুন পরীক্ষা শুরু করো।",
  },

  // Onboarding
  "onboarding.title": { en: "How to use this simulator", bn: "এই সিমুলেটর কীভাবে ব্যবহার করবে" },
  "onboarding.step1": {
    en: "Click any part of the balance — every part has an English and a Bangla name, a purpose and an explanation.",
    bn: "ব্যালেন্সের যেকোনো অংশে ক্লিক করো — প্রতিটি অংশের ইংরেজি ও বাংলা নাম, কাজ ও ব্যাখ্যা আছে।",
  },
  "onboarding.step2": {
    en: "Drag the rider along the 100-division scale on the beam and watch the reading change.",
    bn: "বীমের ১০০-ভাগ স্কেল বরাবর রাইডার টেনে সরাও এবং পাঠ বদলাতে দেখো।",
  },
  "onboarding.step3": {
    en: "Place weights from the weight box on the right pan and watch the beam respond.",
    bn: "ওজন বক্স থেকে বাটখারা ডান পাল্লায় রাখো এবং বীমের প্রতিক্রিয়া দেখো।",
  },
  "onboarding.step4": {
    en: "Then try the Virtual Weighing experiment, the Calculation Lab and the Practice quiz.",
    bn: "এরপর ভার্চুয়াল ওজন পরীক্ষা, হিসাব ল্যাব ও অনুশীলন কুইজে যাও।",
  },
  "onboarding.start": { en: "Start exploring", bn: "শুরু করি" },
  "onboarding.reopen": { en: "Show the introduction again", bn: "পরিচিতি আবার দেখাও" },

  // Weighing
  "weighing.title": { en: "Virtual Weighing Experiment", bn: "ভার্চুয়াল ওজন পরীক্ষা" },
  "weighing.subtitle": {
    en: "Level the balance, zero it, place the sample and weights, adjust the rider and find the equilibrium point.",
    bn: "ব্যালেন্স সমতল করো, শূন্যীকরণ করো, নমুনা ও বাটখারা রাখো, রাইডার সমন্বয় করে ভারসাম্যবিন্দু খুঁজে নাও।",
  },
  "weighing.start": { en: "Start a new experiment", bn: "নতুন পরীক্ষা শুরু করো" },
  "weighing.restart": { en: "Restart experiment", bn: "পরীক্ষা আবার শুরু করো" },
  "weighing.newSample": { en: "New unknown sample", bn: "নতুন অজানা নমুনা" },
  "weighing.useCustom": { en: "Use my own mass (g)", bn: "নিজের ভর ব্যবহার করি (গ্রাম)" },
  "weighing.customPlaceholder": { en: "e.g. 12.3456", bn: "যেমন 12.3456" },
  "weighing.customInvalid": {
    en: "Enter a mass between 2 g and 50 g that can be balanced exactly with the {mg} mg rider (it must be a multiple of {constant} g).",
    bn: "২ গ্রাম থেকে ৫০ গ্রামের মধ্যে এমন ভর দাও যা {mg} মিগ্রা রাইডার দিয়ে হুবহু ভারসাম্য করা যায় (ভরটি {constant} গ্রামের গুণিতক হতে হবে)।",
  },
  "weighing.sampleName": { en: "Sample", bn: "নমুনা" },
  "weighing.hiddenMass": { en: "The mass is hidden until you finish the experiment.", bn: "পরীক্ষা শেষ না হওয়া পর্যন্ত ভর গোপন থাকবে।" },
  "weighing.stepsTitle": { en: "Steps", bn: "ধাপসমূহ" },
  "weighing.step.level": { en: "Level the balance (spirit level)", bn: "ব্যালেন্স সমতল করো (স্পিরিট লেভেল)" },
  "weighing.step.zero": { en: "Zero the balance with the rider on the 0 mark", bn: "রাইডার ০ দাগে রেখে ব্যালেন্স শূন্যীকরণ করো" },
  "weighing.step.sample": { en: "Place the sample on the left pan", bn: "নমুনা বাম পাল্লায় রাখো" },
  "weighing.step.weights": { en: "Place weights on the right pan and set the rider", bn: "ডান পাল্লায় বাটখারা রাখো ও রাইডার বসাও" },
  "weighing.step.balance": { en: "Release the beam and reach equilibrium (pointer on zero)", bn: "বীম মুক্ত করে ভারসাম্য অর্জন করো (সূচক শূন্যে)" },
  "weighing.step.read": { en: "Read the rider scale and the weights", bn: "রাইডার স্কেল ও বাটখারার পাঠ নাও" },
  "weighing.step.calculate": { en: "Calculate the mass and finish", bn: "ভর হিসাব করে পরীক্ষা শেষ করো" },
  "weighing.placeSample": { en: "Place the sample on the left pan", bn: "নমুনা বাম পাল্লায় রাখো" },
  "weighing.levelSlider": { en: "Turn the levelling screws to centre the bubble", bn: "বুদ্বুদ মাঝখানে আনতে সমতল স্ক্রু ঘোরাও" },
  "weighing.levelled": { en: "The base is level", bn: "বেদী সমতল" },
  "weighing.notLevelled": { en: "The base is not level yet", bn: "বেদী এখনো সমতল নয়" },
  "weighing.zeroed": { en: "Zeroed with the rider on the 0 mark", bn: "রাইডার ০ দাগে থাকায় শূন্যীকৃত" },
  "weighing.notZeroed": { en: "Put the rider on the 0 mark to zero the balance", bn: "শূন্যীকরণের জন্য রাইডার ০ দাগে রাখো" },
  "weighing.finish": { en: "Finish & review", bn: "শেষ করো ও যাচাই করো" },
  "weighing.finishDisabled": {
    en: "Reach equilibrium with the sample on the left pan first.",
    bn: "আগে বাম পাল্লায় নমুনা রেখে ভারসাম্য অর্জন করো।",
  },
  "weighing.reviewTitle": { en: "Result of the experiment", bn: "পরীক্ষার ফলাফল" },
  "weighing.yourResult": { en: "Your calculated mass", bn: "তোমার হিসাব করা ভর" },
  "weighing.trueMass": { en: "True mass of the sample", bn: "নমুনার প্রকৃত ভর" },
  "weighing.exact": { en: "Exactly right!", bn: "সম্পূর্ণ সঠিক!" },
  "weighing.close": { en: "Close — off by {mg} mg", bn: "কাছাকাছি — {mg} মিগ্রা ব্যবধান" },
  "weighing.reviewExplain": {
    en: "Equilibrium means weights + rider contribution = sample mass. The pointer rests on zero only when the two sides are equal.",
    bn: "ভারসাম্য মানে বাটখারা + রাইডারের অবদান = নমুনার ভর। সূচক শূন্যে থামে কেবল তখনই, যখন দুই দিক সমান হয়।",
  },
  "weighing.sampleReady": { en: "The sample is on the left pan. Now find the equilibrium position.", bn: "নমুনা বাম পাল্লায় আছে। এখন ভারসাম্যের অবস্থান খুঁজে নাও।" },
  "weighing.completed": { en: "Experiment complete — start a new one to practise again.", bn: "পরীক্ষা সম্পন্ন — আবার অনুশীলন করতে নতুন পরীক্ষা শুরু করো।" },
  "weighing.startHint": {
    en: "A sample of unknown mass is placed on the left pan. Your task is to find its mass using the weights, the rider and the beam scale.",
    bn: "অজানা ভরের একটি নমুনা বাম পাল্লায় রাখা হবে। বাটখারা, রাইডার ও বীম স্কেল ব্যবহার করে এর ভর নির্ণয়ই তোমার কাজ।",
  },
  "weighing.levelSliderLabel": { en: "Levelling screw", bn: "সমতল স্ক্রু" },
  "weighing.stepDone": { en: "Done", bn: "সম্পন্ন" },
  "weighing.stepCurrent": { en: "Now", bn: "এখন" },
  "weighing.sampleHidden": { en: "Mass hidden", bn: "ভর গোপন" },
  "weighing.placeSampleHint": {
    en: "Arrest the beam before placing the sample on the left pan.",
    bn: "নমুনা বাম পাল্লায় রাখার আগে বীম আটকে রাখো।",
  },
  "weighing.reviewSteps": { en: "How the mass was calculated", bn: "ভর কীভাবে হিসাব হলো" },
  "weighing.givenLine": { en: "Weights W = {w} g, rider reading r = {r}, rider mass w = {mg} mg", bn: "বাটখারা W = {w} গ্রাম, রাইডার পাঠ r = {r}, রাইডারের ভর w = {mg} মিগ্রা" },
  "weighing.limitNote": {
    en: "The sample mass is hidden on purpose: the balance shows only how far the pointer swings from zero.",
    bn: "নমুনার ভর ইচ্ছাকৃতভাবে গোপন রাখা হয়েছে: ব্যালেন্স শুধু দেখায় সূচক শূন্য থেকে কতটা সরে গেছে।",
  },

  // Calculation lab
  "calc.title": { en: "Calculation Lab", bn: "হিসাব ল্যাব" },
  "calc.subtitle": {
    en: "Enter the rider mass, the scale divisions, the rider reading and the known weights. Every step of the calculation is shown.",
    bn: "রাইডারের ভর, স্কেলের ভাগ, রাইডারের পাঠ ও জানা বাটখারা দাও। হিসাবের প্রতিটি ধাপ দেখানো হবে।",
  },
  "calc.riderMass": { en: "Rider mass, w (mg)", bn: "রাইডারের ভর, w (মিগ্রা)" },
  "calc.divisions": { en: "Scale divisions, N", bn: "স্কেলের ভাগ সংখ্যা, N" },
  "calc.reading": { en: "Rider reading, r (divisions)", bn: "রাইডারের পাঠ, r (ভাগ)" },
  "calc.weights": { en: "Known counterweights, W (g)", bn: "জানা বাটখারা, W (গ্রাম)" },
  "calc.compute": { en: "Calculate", bn: "হিসাব করো" },
  "calc.clear": { en: "Clear", bn: "মুছে ফেলো" },
  "calc.preset10": { en: "Use the textbook example (10 mg rider, 35 divisions)", bn: "পাঠ্যবইয়ের উদাহরণ (১০ মিগ্রা রাইডার, ৩৫ ভাগ)" },
  "calc.given": { en: "Given", bn: "দেওয়া আছে" },
  "calc.formula": { en: "Formula", bn: "সূত্র" },
  "calc.substitution": { en: "Substitution", bn: "মান বসানো" },
  "calc.calculation": { en: "Calculation", bn: "হিসাব" },
  "calc.answer": { en: "Final answer", bn: "চূড়ান্ত উত্তর" },
  "calc.riderConstant": { en: "Rider constant, R", bn: "রাইডার ধ্রুবক, R" },
  "calc.riderContribution": { en: "Rider contribution, rR", bn: "রাইডারের অবদান, rR" },
  "calc.knownMass": { en: "Known mass, W", bn: "জানা ভর, W" },
  "calc.unknownMass": { en: "Unknown mass, m", bn: "অজানা ভর, m" },
  "calc.leastCount": { en: "Least count", bn: "লঘিষ্ঠ গণন" },
  "calc.maxCapacity": { en: "Maximum rider capacity", bn: "রাইডারের সর্বোচ্চ সক্ষমতা" },
  "calc.useBalance": { en: "Use the balance values", bn: "ব্যালেন্সের মান ব্যবহার করো" },
  "calc.divisionsHint": {
    en: "The Paul-Bunge beam scale has 100 divisions (0 at the left end, 100 at the right end).",
    bn: "পল-বুঙ্গি ব্যালেন্সের বীম স্কেলে ১০০টি ভাগ থাকে (বাম প্রান্তে ০, ডান প্রান্তে ১০০)।",
  },
  "calc.weightsHint": {
    en: "Add up the weights on the right pan, for example 20 + 5 + 2 + 1 g + 260 mg = 28.260 g.",
    bn: "ডান পাল্লার বাটখারা যোগ করো, যেমন ২০ + ৫ + ২ + ১ গ্রাম + ২৬০ মিগ্রা = ২৮.২৬০ গ্রাম।",
  },
  "calc.fixErrors": { en: "Fix the highlighted fields to see the calculation.", bn: "হিসাব দেখতে চিহ্নিত ঘরগুলো ঠিক করো।" },
  "calc.answerInMg": { en: "In milligrams", bn: "মিগ্রায়" },
  "calc.leastCountLabel": { en: "Least count", bn: "লঘিষ্ঠ গণন" },
  "calc.emptyState": {
    en: "Enter the values above and press Calculate. Nothing is stored on the server — everything runs in your browser.",
    bn: "উপরের মান দিয়ে Calculate চাপো। কিছুই সার্ভারে সংরক্ষিত হয় না — সব তোমার ব্রাউজারেই চলে।",
  },
  "calc.formulaNote": {
    en: "The verified HSC convention R = 2w/N is used: the rider is zeroed on the 0 mark at the left end of the beam, so moving it across the whole beam changes the effective load by 2w.",
    bn: "যাচাইকৃত এইচএসসি পদ্ধতি R = 2w/N ব্যবহৃত হয়েছে: রাইডার বীমের বাম প্রান্তের ০ দাগে শূন্যীকৃত, তাই পুরো বীম জুড়ে সরালে কার্যকর ভর বদলায় 2w।",
  },

  // Formula library
  "formulas.title": { en: "Formula Library", bn: "সূত্রাগার" },
  "formulas.subtitle": {
    en: "Every formula used with the Paul-Bunge balance, with its symbols, units and a worked example.",
    bn: "পল-বুঙ্গি ব্যালেন্সের সব সূত্র, প্রতীক, একক ও সমাধানসহ উদাহরণ।",
  },
  "formulas.search": { en: "Search formulas", bn: "সূত্র খুঁজো" },
  "formulas.symbols": { en: "Symbols and units", bn: "প্রতীক ও একক" },
  "formulas.whenUsed": { en: "When it is used", bn: "কখন ব্যবহৃত হয়" },
  "formulas.example": { en: "Worked example", bn: "সমাধানসহ উদাহরণ" },
  "formulas.noResults": { en: "No formula matches your search.", bn: "তোমার অনুসন্ধানের সাথে মেলে এমন সূত্র নেই।" },
  "formulas.count": { en: "{n} formulas", bn: "{n}টি সূত্র" },
  "formulas.copy": { en: "Copy", bn: "কপি" },
  "formulas.copied": { en: "Copied", bn: "কপি হয়েছে" },

  // Practice
  "practice.title": { en: "Practice & Quiz", bn: "অনুশীলন ও কুইজ" },
  "practice.subtitle": {
    en: "Concept questions and automatically generated numerical problems. Numerical answers are produced by the same engine as the simulator.",
    bn: "ধারণামূলক প্রশ্ন ও স্বয়ংক্রিয়ভাবে তৈরি সংখ্যাত্মক সমস্যা। সংখ্যাত্মক উত্তর সিমুলেটরের একই ইঞ্জিন দিয়ে তৈরি।",
  },
  "practice.mode.all": { en: "All questions", bn: "সব প্রশ্ন" },
  "practice.numericHint": {
    en: "Rider constant, rider contribution, unknown mass and unit conversions — generated from the calculation engine.",
    bn: "রাইডার ধ্রুবক, রাইডারের অবদান, অজানা ভর ও একক রূপান্তর — হিসাব ইঞ্জিন থেকে তৈরি।",
  },
  "practice.conceptHint": {
    en: "Parts of the instrument, operating principle, procedure, precautions and common mistakes.",
    bn: "যন্ত্রের অংশ, কার্যপ্রণালী, পদ্ধতি, সতর্কতা ও সাধারণ ভুল।",
  },
  "practice.mixedHint": {
    en: "A mix of concept questions and generated numerical problems.",
    bn: "ধারণামূলক প্রশ্ন ও তৈরি করা সংখ্যাত্মক সমস্যার মিশ্রণ।",
  },
  "practice.hint": {
    en: "You get instant feedback with a full explanation after every answer. Numerical answers are checked against the same engine that drives the simulator.",
    bn: "প্রতিটি উত্তরের পর সাথে সাথে পূর্ণ ব্যাখ্যাসহ ফিডব্যাক পাবে। সংখ্যাত্মক উত্তর সিমুলেটরের একই ইঞ্জিন দিয়ে যাচাই করা।",
  },
  "practice.changeMode": { en: "Change mode", bn: "মোড বদলাও" },
  "practice.mode.concept": { en: "Concepts", bn: "ধারণা" },
  "practice.mode.numeric": { en: "Numerical", bn: "সংখ্যাত্মক" },
  "practice.start": { en: "Start quiz", bn: "কুইজ শুরু করো" },
  "practice.question": { en: "Question {n} of {total}", bn: "প্রশ্ন {n} / {total}" },
  "practice.submit": { en: "Check answer", bn: "উত্তর যাচাই করো" },
  "practice.next": { en: "Next question", bn: "পরবর্তী প্রশ্ন" },
  "practice.finish": { en: "See result", bn: "ফলাফল দেখো" },
  "practice.retry": { en: "Retry this question", bn: "এই প্রশ্ন আবার চেষ্টা করো" },
  "practice.restart": { en: "Start a new quiz", bn: "নতুন কুইজ শুরু করো" },
  "practice.correct": { en: "Correct!", bn: "সঠিক!" },
  "practice.wrong": { en: "Not quite", bn: "ঠিক হয়নি" },
  "practice.explanation": { en: "Explanation", bn: "ব্যাখ্যা" },
  "practice.score": { en: "Score", bn: "নম্বর" },
  "practice.progress": { en: "Progress", bn: "অগ্রগতি" },
  "practice.resultTitle": { en: "Your result", bn: "তোমার ফলাফল" },
  "practice.resultLine": { en: "You answered {correct} of {total} questions correctly.", bn: "{total}টি প্রশ্নের মধ্যে {correct}টি সঠিক উত্তর দিয়েছ।" },
  "practice.answered": { en: "Answered", bn: "উত্তর দেওয়া" },
  "practice.selectOption": { en: "Choose one option", bn: "একটি অপশন বাছো" },
  "practice.badgeNumeric": { en: "Numerical", bn: "সংখ্যাত্মক" },
  "practice.badgeConcept": { en: "Concept", bn: "ধারণা" },
  "practice.badgeComponent": { en: "Parts", bn: "অংশ" },

  // Help
  "help.title": { en: "Help & Instructions", bn: "সহায়তা ও নির্দেশনা" },
  "help.subtitle": {
    en: "How to move around the simulator, what each section does and how the scientific model works.",
    bn: "সিমুলেটরে কীভাবে ঘুরবে, প্রতিটি অংশ কী করে এবং বৈজ্ঞানিক মডেলটি কীভাবে কাজ করে।",
  },

  // Onboarding persistence / misc
  "common.english": { en: "English", bn: "English" },
  "common.bangla": { en: "বাংলা", bn: "বাংলা" },
} as const;

export type UIKey = keyof typeof UI_STRINGS;

export function uiText(key: UIKey, lang: Lang, vars?: Record<string, string | number>): string {
  const raw: string = UI_STRINGS[key][lang];
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = vars[name];
    return value === undefined ? match : String(value);
  });
}

export function pick(lang: Lang, text: { en: string; bn: string }): string {
  return lang === "bn" ? text.bn : text.en;
}

/** Converts Western digits to Bangla digits (used for static Bangla labels). */
export function toBanglaDigits(input: string): string {
  const map = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return input.replace(/\d/g, (digit) => map[Number(digit)] ?? digit);
}