# Architecture

The app is a Next.js 16 App Router application written in strict TypeScript.
Scientific rules live in `lib/` and `data/`; the React components only draw,
read and dispatch. This file maps the pieces and the data flow.

## 1. Directory map

```
app/
  layout.tsx          root shell: fonts, metadata, AppProviders, header/footer, onboarding
  page.tsx            Interactive Lab (the instrument itself)
  learn/              Learn the Instrument
  weighing/           Guided virtual weighing experiment
  calculator/         Calculation Lab (Given → Formula → Substitution → Calculation → Answer)
  formulas/           Searchable formula library
  practice/           Practice & Quiz
  help/               Help & Instructions
  globals.css         design tokens (light + dark), Tailwind theme, SVG/range/KaTeX styling

components/
  BalanceSVG.tsx      the interactive instrument (SVG, keyboard + pointer accessible)
  AppProviders.tsx    App context (language, theme, copy) + Lab context (balance state reducer)
  BalanceStage.tsx    instrument frame + status pill + arrest / glass / level / reset controls
  RiderPanel.tsx      rider mass choice, reading slider, live rider contribution
  WeightBox.tsx       weight box: open/close, place, remove, total known mass
  ComponentExplorer.tsx  clickable list of the 18 parts (synced with the SVG selection)
  BalanceReadout.tsx  pointer, imbalance and known-mass readout
  LabWorkspace.tsx    the Interactive Lab composition (stage + tabs)
  WeighingWorkspace.tsx  guided experiment (setup → weighing → result)
  CalculationLab.tsx  GFSAC calculation with validation
  FormulaLibrary.tsx  search, formula cards, symbol table, worked example, copy
  PracticeQuiz.tsx    MCQ / numeric / mixed practice with instant feedback
  LearnView.tsx       Learn the Instrument page
  HelpView.tsx        Help & Instructions page
  Onboarding.tsx      first-visit intro
  SiteHeader.tsx / SiteFooter.tsx / PageHeader.tsx
  ui/                 Button, Chip, Math (KaTeX wrapper), Stat, Tabs, ConfirmButton

lib/
  engine.ts           rider constant, rider contribution, unknown mass, validation, GFSAC steps
  simulation.ts       balance state from a scenario, solving for a target, sample generation
  geometry.ts         SVG geometry and the pointer→reading mapping
  units.ts            mg/g conversions, formatting, exact comparison at 1 mg
  quiz.ts             deterministic numeric-question generation from the engine
  status.ts           human-readable status text keys
  cn.ts               class-name joiner

data/
  weights.ts          weight box, riders, remaining counts
  components.ts       18 components: EN/BN names, purpose, how it works, importance
  formulas.ts         8 formulas with KaTeX, symbols, units, worked example, check values
  content.ts          Learn sections grouped into 6 groups
  quiz.ts             static MCQ bank
  ui.ts               typed EN/BN dictionary (UIKey → { en, bn }) with interpolation
  help.ts             Help & Instructions sections

types/index.ts        shared types (Bilingual, PlacedWeight, WeightDef, BalanceState, Calc*, QuizQuestion…)

tests/                vitest suites (engine, simulation, geometry, quiz, lab reducer,
                    jsdom interactions, server-rendered components)
docs/                 this file + testing.md
SCIENTIFIC_REFERENCE.md  every scientific claim, its source, and the modelling assumptions
```

## 2. Data flow

1. **State** lives in `LabContext` (`components/AppProviders.tsx`), a single
   reducer holding the balance state: placed weights, rider mass and reading,
   arrestment, glass, levelling offset, selection, and the current experiment.
2. **Derived state** is computed on every change with `computeBalanceState`
   (`lib/simulation.ts`) — imbalance, known mass, rider contribution, beam
   angle, status. Components never compute physics themselves.
3. **Actions** flow one way: user input → `dispatch` → reducer → derived state
   → `BalanceSVG` / `BalanceReadout` / `WeightBox` / `RiderPanel` re-render.
4. **The experiment** is a scenario: a hidden target mass is generated
   deterministically from a seed (`generateExperimentTarget`), the user places
   weights and the rider until the beam balances, then the result is compared
   with the hidden mass and the 7-step method is shown (`describeSteps`).
5. **The Calculation Lab** parses typed inputs through `validateCalcInput`,
   computes with `calculateBalance`, and renders `describeSteps` as KaTeX
   (Given → Formula → Substitution → Calculation → Final answer). The same
   functions produce the practice questions and the formula-library check
   values, so the numbers can never disagree between screens.
6. **Language** comes from `AppContext` (`t(key)`), reading from the typed
   `UI_STRINGS` dictionary; symbols and formulas are identical in both
   languages, and numbers are rendered with `toBanglaDigits` in Bangla.

State is intentionally kept in React state (not a URL or server) so that
switching between sections keeps the experiment and the placed weights.

## 3. Accessibility model

- Every clickable part of the SVG is a `<g role="button" tabindex="0">` with an
  `aria-label` (EN/BN name), `aria-pressed` for selection, Enter/Space to
  select, and a visible focus ring (`:focus-visible`).
- The rider can be moved by dragging, with the range slider in `RiderPanel`,
  and with ← / → (Shift = 10 divisions) when the rider group has focus.
- All controls are native buttons, inputs or labelled sliders with 40 px
  minimum touch targets; colour is never the only signal (text and icons
  accompany every state).
- Motion respects `prefers-reduced-motion` (`app/globals.css`).

## 4. Adding content safely

- A new formula: add it to `data/formulas.ts` with `check` numbers, then add
  the same numbers to `tests/engine.test.ts`. The library and the engine are
  verified together.
- A new component: add it to `data/components.ts`, add the matching `<g>` in
  `BalanceSVG.tsx` with the same `id`, and the smoke test
  (`tests/components.test.tsx`) fails if any component has no clickable shape.
- A new quiz question: static items go to `data/quiz.ts`; numeric items are
  generated in `lib/quiz.ts` from `calculateBalance`, never typed by hand.