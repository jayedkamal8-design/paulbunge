# Testing and verification

Everything below runs with `npm run verify`
(`typecheck && lint && test && build`).

## 1. Automated suites (`npx vitest run`)

| File | What it proves |
| --- | --- |
| `tests/engine.test.ts` | `R = 2w/N`, `rR`, `m = W + rR` for 5/10/20 mg riders; the four textbook check values (0.007 g, 28.267 g, 0.0001 g, 0.02 g); validation rejects bad input with the documented codes; GFSAC step strings carry the right numbers; conversion `mg ↔ g`. |
| `tests/simulation.test.ts` | `computeBalanceState` statuses (empty, sample-only, unbalanced, balanced, arrested), the sign of the beam angle, the least-count tolerance (`|imbalance| ≤ R/2`), beam bottoming out, `solveForTarget` on solvable targets and honest failures on impossible ones, `generateExperimentTarget` staying inside the box and the rider range. |
| `tests/geometry.test.ts` | `readingToX` / `xToReading` are inverse for every reading 0…100, `clampReading` keeps the rider inside 0…100, pointer tip and beam ends follow the beam angle. |
| `tests/quiz.test.ts` | static bank: unique ids, four options, valid `correctIndex`, bilingual prompts and explanations, component-identification items present; generated numeric questions: deterministic for a seed, every answer equals `calculateBalance` output, distractors differ from the answer, solvability check agrees with the solver. |
| `tests/lab.test.ts` | the interactive lab reducer: weight-box counts and values are respected, the rider is clamped to 0–100, the rider constant reaches the balance state, arresting locks the beam, levelling + empty + unarrested are required before zeroing, the sample can be placed once, equilibrium and finishing require a true balance, and reset clears everything. |
| `tests/interactions.test.tsx` | jsdom interaction tests: clicking a part in the drawing shows its bilingual card and clears it; parts can be selected with Enter/Space and from the explorer list; the rider slider, the ±1/±10 buttons (clamped at 0 and 100) and a pointer drag along the beam all move the rider to the right reading; the weight box places pieces only while the box still contains them, reports the total on the pan, and the arrest, glass and reset controls work (including the inline confirmation); the Calculation Lab computes the textbook example from typed inputs, rejects a reading of 150 with its validation message and loads the preset; the quiz runs a question end to end; the formula library filters by search; the experiment starts with a hidden sample and the levelling slider. |
| `tests/components.test.tsx` | server-renders the instrument and every page: all 18 components have a clickable, labelled SVG group; the scale has 0…100 ticks and labels; the lab, explorer, rider panel, weight box, calculation lab, formula library, practice and help screens all produce their content. |

## 2. Manual checks performed on the production build

The production server (`next build` + `next start`) was run and every route was
requested:

| Route | Result |
| --- | --- |
| `/` | 200 — instrument, tabs, 18 parts |
| `/learn` | 200 |
| `/weighing` | 200 |
| `/calculator` | 200 — includes the 28.267 g worked example |
| `/formulas` | 200 |
| `/practice` | 200 |
| `/help` | 200 |

## 3. Behaviour that the automated tests cannot reach

No browser is installed in the build environment, so the following are
implemented and reviewed in the code but not exercised by an automated browser
run:

- **Visual appearance** — the beam tilt, pan motion, highlight boxes, focus
  rings and dark theme are not pixel-checked. The geometry behind them is
  unit-tested (`tests/geometry.test.ts`).
- **Real pointer capture** — the drag test uses jsdom stubs for
  `setPointerCapture` and `getScreenCTM`; in a browser the same code path runs
  with the native implementations.
- **Real focus order and screen-reader announcements** — the accessible roles,
  labels and `aria-pressed`/`aria-valuetext` states are asserted, but the tab
  order and spoken names are not.
- **First-visit onboarding** — its close button and Escape handling are not
  covered by a test.
- **Language and theme persistence across reloads** — the `localStorage`
  bridge is covered indirectly (the tests render in English, the default
  language) but a reload with a stored Bangla preference is not simulated.
- **Framer Motion transitions** — the tests wait for the exit/enter animation
  to finish, but timing and reduced-motion behaviour are not checked.

If any of these behaves unexpectedly, treat it as a bug to fix before release.

## 4. Known limits of the tests

- The static quiz bank is checked structurally (ids, options, `correctIndex`,
  bilingual text), not for pedagogical correctness; that was reviewed by
  reading the items against `SCIENTIFIC_REFERENCE.md`.
- The server-render tests cover the default language (English) and the default
  experiment state; Bangla rendering is exercised through the same dictionary
  lookups, which are typed by `UIKey` at compile time.
- No visual regression or pixel-diff tooling is installed.