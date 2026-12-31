# Paul-Bunge Balance — Interactive HSC Chemistry Lab

A complete, deployable Next.js web app that teaches the **Paul-Bunge balance
(পল-বুঙ্গি ব্যালেন্স)** — the analytical chemical balance of the Bangladesh HSC
chemistry 1st-paper chapter *Safe use of the laboratory* — through an
interactive instrument, a guided weighing experiment, a calculation lab, a
formula library and practice quizzes.

The app is bilingual: every label, explanation and question is written in
**English and natural Bangla**, and the two languages share exactly the same
symbols, formulas and numbers.

## What is inside

| Section | Route | What it does |
| --- | --- | --- |
| **Interactive Lab** | `/` | The instrument itself: a large, hand-built SVG drawing where every one of the 18 parts is clickable and highlighted, with EN + বাংলা name, purpose, how it works and why it matters. The rider is draggable on the beam, and the beam, pans and pointer respond in real time. |
| **Learn the Instrument** | `/learn` | Construction, operating principle, the rider and the rider constant, the 0–100 scale, step-by-step weighing procedure, precautions, common mistakes, advantages, limitations and a comparison with the digital balance. |
| **Virtual Weighing** | `/weighing` | A guided experiment with a hidden unknown sample: set up the balance (level it, open the glass, zero it), place weights from the weight box, move the rider, watch the beam, and see the result compared with the true mass together with the full 7-step calculation. New sample, custom sample and reset are supported. |
| **Calculation Lab** | `/calculator` | Inputs → rider constant → rider contribution → total known mass → unknown mass, with unit conversions and validation. Results are presented in the textbook **Given → Formula → Substitution → Calculation → Final answer** order with rendered mathematics. |
| **Formula Library** | `/formulas` | Eight searchable formulas with symbol definitions, units, usage notes, a worked example and copy-to-clipboard. |
| **Practice & Quiz** | `/practice` | MCQ, component-identification and numeric questions with instant feedback, explanations, score and retry. Numeric questions are generated programmatically from the same engine as the simulator and the calculator, so answers can never contradict the lab. |
| **Help & Instructions** | `/help` | How to use each section, keyboard shortcuts, the modelling assumptions and links to the scientific references. |
| **About** | `/about` | Project background, creator profile, open-source license and optional support information. |

The first visit shows a short intro overlay, tooltips explain controls, empty
and loading states are handled, a destructive reset asks for confirmation
first, and the whole app is keyboard-operable with visible focus rings and
touch-friendly targets. Layout adapts to desktop, tablet and phone; the
instrument keeps its size instead of being squeezed by the side panels.

## Stack

- **Next.js 16** (App Router, TypeScript, server + client components)
- **React 19**
- **Tailwind CSS 4** with custom design tokens (light-first, optional dark)
- **Framer Motion 15** for the beam, panels and overlay transitions
- **KaTeX 0.19** for rendered formulas
- **Lucide** icons, **Inter Variable** + **Hind Siliguri** fonts (self-hosted via
  `@fontsource`, no external requests at runtime)
- **Vitest 5** for the engine, simulation, geometry, quiz, reducer, jsdom
  interaction and server-rendered component tests
- **Testing Library + jsdom** (dev only) for the interaction tests
- **ESLint 10** with `eslint-config-next` (includes the React Compiler lint rules)

No backend, no database and no analytics: the whole lab runs in the browser.

## Reuse this project

This repository is open source under the **MIT License**. You can use it as the complete Paul-Bunge Balance learning system on your own website, adapt the content and interface, and deploy your own copy. Keep the copyright and license notice in your redistributed copies. The license does not require payment or a donation.

To create your own copy:

1. Fork this repository on GitHub, or clone it:

   ```bash
   git clone https://github.com/jayedkamal8-design/paulbunge.git
   cd paulbunge
   ```

2. Install dependencies and run it locally using the commands below.
3. Deploy your copy to a Next.js-compatible host such as Vercel.

If you want to support the original creator's future improvements, an optional ৳50 contribution is appreciated. Support is voluntary and is not a condition of using this open-source code. Contact the creator through the links on the website's About page for current support details.

## Getting started

Requirements: **Node.js 20.9+** (developed on 22) and npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm run test       # vitest run
npm run verify     # typecheck + lint + tests + production build
```

## Deploying

The app is a standard Next.js project with no environment variables and no
backend. `vercel.json` pins the framework so Vercel always builds it correctly:

```json
{ "framework": "nextjs", "installCommand": "npm install", "buildCommand": "npm run build" }
```

- **Vercel** — import the repository. Because `vercel.json` sets
  `"framework": "nextjs"`, the build uses Next.js's own output (`.next`), not a
  static folder. This matters if a project was created while the repository was
  still empty and Vercel remembers a "static site" preset with `public` as the
  output directory — that combination fails with
  `STATIC_BUILD_NO_OUT_DIR: No Output Directory named "public" found`. The
  repository also contains `public/robots.txt`, so the folder exists either
  way. No environment variables are needed.
- **Node version** — Next 16 requires Node 20.9 or newer; `package.json`
  declares `"engines": { "node": ">=20.9.0" }` and Vercel's default (Node 22)
  satisfies it.
- **Any Node host** — `npm ci && npm run build && npm run start` (all pages are
  statically prerendered at build time).

## Scientific accuracy

Every scientific statement is traceable. **Read
[`SCIENTIFIC_REFERENCE.md`](./SCIENTIFIC_REFERENCE.md)** for:

- the HSC convention adopted (0–100 scale with 0 at the left end, 0.0001 g
  minimum, `R = 2w/N`, `m = W + rR`);
- the derivation of the rider constant from torque balance, and the values for
  5 mg, 10 mg and 20 mg riders;
- the complete list of 18 components with their EN/BN names and functions;
- the weight-box denominations and the modelling assumptions;
- what the simulation does and does **not** model (for example, the beam tilt
  angle is a visual model at 1.2°/mg and never enters a calculation);
- where textbooks differ and which convention the app follows;
- the reference list (HSC guides, the history of the Bunge balance, museum
  records).

The same calculation engine (`lib/engine.ts`, `lib/simulation.ts`) feeds the
simulator, the Calculation Lab, the Formula Library's worked examples and the
Practice & Quiz generator, so no screen can disagree with another.

## Project structure

```
app/            routes: lab, learn, weighing, calculator, formulas, practice, help
public/         static files (robots.txt)
components/     instrument, panels, the seven page views and the UI primitives
lib/            engine, simulation, geometry, units, quiz, status, cn
data/           weights, components, formulas, learn content, quiz bank, UI copy, help text
types/          shared TypeScript types
tests/          vitest suites
docs/           architecture.md, testing.md
vercel.json     pins the Next.js framework for Vercel deployments
```

See [`docs/architecture.md`](./docs/architecture.md) for the data-flow model
and [`docs/testing.md`](./docs/testing.md) for what is covered by automated
tests and what needs a manual browser check.

## Accuracy note on the instrument

This is the Paul-Bunge balance: an equal-arm chemical balance whose beam carries
a 100-division scale and a sliding rider. It is not an ordinary two-pan balance
without a rider, and it is not a digital balance. The distinction is kept
explicit in the learn text, the quiz explanations and the help section.

## License

MIT License. See [`LICENSE`](./LICENSE) for the full terms.