# Scientific Reference — The Paul-Bunge Balance

This document records every scientific claim the app makes: where it comes from,
which convention was chosen where textbooks differ, and which parts are
deliberate modelling simplifications. The implementation lives in `lib/` and
`data/`; nothing in this file is invented for the app.

## 1. Convention used

The app follows the **Bangladesh HSC (NCTB) convention** for the Paul-Bunge
balance, which is the one used in the HSC chemistry 1st-paper chapter *Safe use
of the laboratory* and in board MCQs:

| Quantity | Convention |
| --- | --- |
| Beam scale | 100 equal divisions over the beam |
| Zero of the scale | **0 at the left end**, 100 at the right end (reading counted from the left) |
| Rider | Thin bent wire of platinum or aluminium, 5 mg or 10 mg (a 20 mg rider also appears in board questions) |
| Smallest measurable mass | 0.0001 g (fourth decimal of a gram) with a 5 mg rider |
| Rider constant | `R = 2w / N` (`w` = rider mass, `N` = 100 divisions) |
| Unknown mass | `m = W + rR` |
| Pointer | swings to and fro about the central `0` of the pointer scale; it rests on `0` at balance |
| Levelling | three levelling screws + a spirit level; zeroing screw at the beam end |

Where a source disagrees with this convention (for example, some Indian
textbooks write the rider contribution as `w·r/N`), the HSC convention is used
and the discrepancy is noted in §7.

## 2. What the instrument is

- Invented in **1866** by the German engineer **Paul Bunge (1839–1888)**, whose
  short-beam design is the ancestor of the modern analytical balance
  (University of Cincinnati history of the balance; Smithsonian collection
  record for a Bunge balance, Hamburg).
- It is a **chemical/analytical balance with equal arms**, enclosed in a glass
  case, in which the rider gives a continuously variable fine adjustment to
  0.0001 g without changing the weights.
- It is **not** an ordinary two-pan balance without a rider, and it is not a
  digital balance. The distinction matters because the rider scale, the rider
  constant and the `2w/N` relation exist only for this type of instrument.

## 3. Components modelled in the app

All eighteen clickable parts of the SVG drawing, with the EN/BN names shown in
the component explorer (the same list is in `data/components.ts`):

| # | English name | বাংলা নাম | Role |
| --- | --- | --- | --- |
| 1 | Base (bed) | বেদী | Heavy support carrying the pillar and levelling screws |
| 2 | Levelling screws | সমতল স্ক্রু (অ্যাডজাস্টিং স্ক্রু) | Three screws that make the base horizontal |
| 3 | Spirit level | স্পিরিট লেভেল | Bubble tube that shows whether the base is level |
| 4 | Pillar | স্তম্ভ | Vertical column, lead-weighted, carrying the beam |
| 5 | Agate plate | এগেট প্লেট | Hard low-friction bearing for the central knife edge |
| 6 | Central knife edge | কেন্দ্রীয় ছুরির প্রান্ত (নাইফ এজ) | Fulcrum of the beam |
| 7 | Beam | বীম (তুলাদণ্ড) | Short equal-arm bar carrying the pans and the scale |
| 8 | Graduated scale (0–100) | দাগাঙ্কিত স্কেল (০–১০০) | 100 divisions on the beam for the rider |
| 9 | Rider | রাইডার | Small known mass (5 or 10 mg) that slides on the scale |
| 10 | Pointer | সূচক | Long light needle showing balance on the pointer scale |
| 11 | Pointer scale (main scale) | সূচক স্কেল (মূল স্কেল) | Scale at the pointer tip with a central 0 |
| 12 | Pan hangers (stirrups) | পাল্লার স্টিরাপ (ঝুলন্ত লিংগ) | Suspended triangular stirrups from the beam ends |
| 13 | Left pan (sample pan) | বাম পাল্লা (নমুনার পাল্লা) | Holds the substance to be weighed |
| 14 | Right pan (weights pan) | ডান পাল্লা (বাটখারার পাল্লা) | Holds the weights |
| 15 | Sample (weighing bottle) | নমুনা (ওজন বোতল) | Substance container placed on the left pan |
| 16 | Weights | বাটখারা | Standard masses placed on the right pan |
| 17 | Glass case | কাঁচের বক্স | Draught and dust shield with a front glass |
| 18 | Arrestment handle | আটকানোর হাতল | Lifts the beam off its knife edge when weights are changed |

These are the parts named in the HSC textbook and the Bangla guides listed in
§10. No part has been added, renamed or rearranged.

### Weight box (`data/weights.ts`)

Gram weights: 100, 50, 20, 20, 10, 5, 2, 2, 1 g.
Milligram weights: 500, 200, 200, 100, 50, 20, 20, 10, 5, 2, 2, 1 mg.
Riders: 5 mg, 10 mg, 20 mg (10 mg is the default).

The denominations follow the standard **5 : 2 : 2 : 1** series of a chemical
balance weight box used in Bangladeshi college laboratories; the individual
counts are an **app assumption** because references describe the box by
denomination rather than by exact counts. The total supplied by the box is
210 g in gram weights + 1.11 g in milligram weights = **211.11 g**, which is far
more than the 2.000–22.999 g range of the generated experiment samples.

## 4. Rider constant — derivation

Let the beam be an ideal equal-arm balance with half-length `L`, and let the
scale run over the whole beam from 0 at the left end to `N = 100` at the right
end. The rider of mass `w` sits at reading `r`, so its distance from the
fulcrum is

```
x(r) = L − (r / N)·2L = L·(1 − 2r/N)      (measured towards the right side)
```

The moment it contributes about the fulcrum is `w·g·x(r)`, and an equal moment
on the sample side would come from an extra mass `w·x(r)/L = w(1 − 2r/N)`.

The balance is **zeroed with the rider on the 0 mark** (HSC procedure, step
4). At `r = 0` the term above is `+w`, and the beam-end zeroing screw removes
exactly this constant offset. The mass that has to be added to the weights as
the rider is moved from 0 to `r` is therefore

```
Δm = w·(1 − 2r/N) − w = −2wr/N        (sign: right side becomes heavier)
```

so, taking magnitudes,

```
rider contribution  m_r = r · R ,      R = 2w / N
```

With `N = 100`:

| Rider | R (mg/division) | R (g/division) | Least count = R | Max rider contribution = 2w (g) |
| --- | --- | --- | --- | --- |
| 5 mg | 0.1 | 0.0001 | 0.0001 g | 0.010 |
| 10 mg | 0.2 | 0.0002 | 0.0002 g | 0.020 |
| 20 mg | 0.4 | 0.0004 | 0.0004 g | 0.040 |

Consequences used throughout the app:

- **Least count** = `R` = `2w/N` (one division). This is why a 5 mg rider gives
  the textbook 0.0001 g resolution.
- **Rider capacity** = `N·R = 2w` (rider at the 100 mark).
- **Unknown mass** = `W + rR`, with `W` the sum of the weights on the right pan.

The HSC guides state `R = 2w/100` directly; the derivation above reproduces
that result from torque balance and shows why the factor 2 appears (the scale
spans the whole beam, not one arm).

## 5. Procedure modelled by the app

1. Level the balance: spirit-level bubble centred with the three levelling
   screws.
2. Arrest the beam, put the 5 mg or 10 mg rider on the 0 mark with forceps.
3. Release the beam; the pointer must oscillate equally about the central 0.
4. Turn the beam-end screw until the pointer rests exactly on 0 (balance zeroed
   with the rider at 0).
5. Arrest the beam, place the sample (weighing bottle / watch glass) on the
   left pan, and add weights to the right pan in descending order with forceps.
6. Release the beam; if the pointer goes to the right, the left side is heavier:
   add smaller weights or move the rider to the right.
7. Repeat until the pointer rests on 0. Read the rider position `r`, sum the
   weights `W`, then `m = W + rR`.

The interactive weighing experiment (`/weighing`) enforces this order: the
beam can be arrested before a change, the glass case can be opened, the sample
can be weighed and reset, and the result is compared with the true mass hidden
in the experiment.

## 6. What the simulation does, and what it does not

**Modelled (`lib/simulation.ts`)**

- Ideal equal arms, massless rigid beam, rider mass negligible compared with
  the weights.
- Net imbalance in mg: `imbalance = sample − (W + rR)`.
- Beam rotation is a **visual model only**: 1.2° per mg, capped at ±6°, with
  the sign chosen so that a heavier left pan lowers the left end and deflects
  the pointer to the right. The constant is `BEAM_DEGREES_PER_MG` in
  `lib/geometry.ts` and **never enters any calculation**.
- Status: `empty`, `sample-only`, `unbalanced`, `balanced`, `arrested`.
  *Balanced* means the imbalance is exactly zero at the internal precision
  (mg), *within least count* means `|imbalance| ≤ R/2`, i.e. the pointer is
  within half a division of zero — the best a student could read.
- Pans rest on their supports when the beam is arrested; the beam is level
  again on release.

**Not modelled (stated here so nothing is over-claimed)**

- Air currents, buoyancy of the glass case, convection, and vibration (only
  mentioned in the precautions text).
- Knife-edge friction and elastic hysteresis: the pointer is shown
  instantaneously, without damped oscillation, apart from a CSS transition on
  the beam angle.
- Temperature effects, magnetic effects, wear of the weights, and the inertia
  of the pans.
- The weight box is a faithful 5 : 2 : 2 : 1 set (see §3) but the physical
  form of the pieces is schematic.

## 7. Differences between sources, and the choice made

| Topic | Other sources say | App uses | Why |
| --- | --- | --- | --- |
| Rider contribution | Some Indian/older texts write `w·r/N` | `r·(2w/N)` | HSC convention; both agree once the scale zero is taken at the left end of the whole beam and the balance is zeroed at `r = 0` (§4) |
| Smallest measurable mass | 0.001 g with a 10 mg rider in some texts; 0.0001 g in NCTB | 0.0001 g with a 5 mg rider | Matches the HSC statement and the `R = 2w/N` table |
| Rider mass | 5 mg or 10 mg named in the textbook; 20 mg appears in board questions | 5, 10, 20 mg selectable; 10 mg default | Covers both textbook and exam usage |
| Beam direction of the scale | A few diagrams number the scale from the right | 0 at the left, 100 at the right | The HSC convention used by all Bangla guides consulted; the app labels the scale ends explicitly so the direction is never ambiguous |
| Inventor's nationality | "German" | German | Smithsonian and history sources |

## 8. Worked examples (checked by the automated tests)

`tests/engine.test.ts`, `tests/quiz.test.ts` and `tests/components.test.tsx`
recompute these with the production engine:

| Rider | Reading | Weights | Expected |
| --- | --- | --- | --- |
| 10 mg | 0 | 0 | 0.000 g (zero check) |
| 10 mg | 35 | 0 | 0.007 g (rider contribution) |
| 10 mg | 35 | 28.260 g | 28.267 g (textbook example) |
| 5 mg | 1 | 0 | 0.0001 g (least count) |
| 10 mg | 100 | 0 | 0.020 g (rider capacity) |

## 9. Geometry of the drawing

The SVG uses a `1000 × 760` viewBox (`lib/geometry.ts`):

- fulcrum at `(500, 132)`; beam half-length 350 units, beam from x = 150 to 850;
- scale from x = 170 (reading 0) to x = 830 (reading 100), i.e. 660 drawing
  units for 100 divisions = 6.6 units per division;
- pointer length 400 units, tip scale arc radius 400;
- maximum beam angle 6°, which corresponds to the beam bottoming out on the
  pan supports in the simulation.

## 10. References

- Satt Academy, পল-বুঙ্গি ব্যালেন্স — <https://sattacademy.com/guide/পল-বুঙ্গি-ব্যালেন্স>
  (HSC convention: 100 divisions, 0 at the left end, 0.0001 g, 1866, 5 mg and
  10 mg riders, `2w/100`).
- Satt Academy, ল্যাবরেটরির নিরাপদ ব্যবহার প্রথম অধ্যায় —
  <https://sattacademy.com/guide/ল্যাবরেটরির-নিরাপদ-ব্যবহার-প্রথম-অধ্যায়>
  (procedure: levelling, front glass, handle, pointer about the central 0,
  zeroing screw, rider at 0).
- Rasayonik, রাইডার ধ্রুবক —
  <https://rasayonik.com/what-is-rider-constant/> (derivation of `R = 2w/N`).
- Bissoy Q&A and Chemistry Dulal — rider-constant definition, rider as a bent
  platinum/aluminium wire.
- March Physics, HSC ল্যাবরেটরি নিরাপদ ব্যবহার ম্যাথারন — purpose of the rider,
  the glass case, advantages and limitations, contrast with digital balances.
- HSC board MCQ collections — exam vocabulary and answers (pointer, rider, tare,
  agate plate, beam, pans, handle, spirit level, adjusting screws, weight box,
  glass case).
- Mathgr, বাংলা HSC chemistry chapter — alternate Bangla chapter page
  (<https://mathgr.com/grpost.php?grtid=64>).
- University of Cincinnati, history of the balance —
  <https://homepages.uc.edu/~jensenwb/museum-notes/09.%20Bunge%20Short-Beam.pdf>
  (Euler 1738, counting swings, Bunge 1866 short beam, Sartorius 1870, plumb
  line vs spirit level).
- Smithsonian National Museum of American History, Bunge balance (Hamburg) —
  <https://americanhistory.si.edu/collections/object/nmah_377>
  (Bunge balance of 1866, telescopic readout, precision balances).

## 11. Where each rule lives in the code

| Rule | File |
| --- | --- |
| `R = 2w/N`, `rR`, `m = W + rR`, validation | `lib/engine.ts` |
| Unit conversions, exact comparison at 1 mg resolution | `lib/units.ts` |
| Beam geometry, pointer, tilt | `lib/geometry.ts` |
| Balance states, targets, solving | `lib/simulation.ts` |
| Weight box and riders | `data/weights.ts` |
| Component names and explanations | `data/components.ts` |
| Formulas and worked examples | `data/formulas.ts` |
| Learn text | `data/content.ts` |
| Quiz bank and generated numeric questions | `data/quiz.ts`, `lib/quiz.ts` |