# Original Scale Calibration Replay

Date: 2026-10-09

Status: Authorized test continuation, not a rule adoption. No baseline, pricing,
award, character, app, or physical-unit changes.

## Sources and authority

- Original control: `../math/lens-scale-x1.6-test-record-v0.1.md`, 2026-06-30.
  Exponential x1.6 was the leading candidate, not final-locked. Increased
  performance at a fixed Difficulty was an intentional finding.
- Current baseline: `../system/lens-system-baseline-draft-v0.1.md`, Ordinary
  Expression, Scale Reference Frame, Difficulty Curve, Scale Entry and Current
  Scale Model, and percentile resolution passages.
- Current terminology: `../system/lens-terminology-quick-reference-v0.1.md`,
  ordinary six-layer Expression and Scale/Difficulty definitions.
- Recent relative, shared-reference, and challenge-reference tests are
  candidates, not adopted replacements for the baseline.

Difficulty remains assessed within the acting Scale's natural frame. The
isolated historical capability x Scale x Difficulty formula remains a test
control, not a complete opposed-resolution procedure. The exact relationship
between that reference doctrine and the Scale multiplier remains to be settled.

## Method

The companion `.cjs` script reproduces all 200 cells in the original x1.6
selected-results tables using exact rational arithmetic and final-only flooring.
All 200 match. Historical controls are 16.875, 46.656, 61.731, and 80.

Current fixtures use (A + D) times the applicable Task, Field, Specialty, and
Precision multipliers. Every present layer has the stated rank. Without the
narrow layers, Specialty and Precision contribute no bonus. All fixtures meet
the parent cap. These are legal rank configurations, not equal-budget character
conversions or claims about typical characters.

Hold Function at full, context neutral, and other factors absent. No Axis,
Aspect, equipment contribution, opposition, or paid spending is included. Use
the original absolute-Scale control, x1.6^(Scale - 1), with Difficulty multiplier
0.98 x 0.6^(Difficulty - 1). The D label is held fixed for numerical comparison;
this does not establish that different actors attempt the same objective task.

Current success percentages assume a permitted required unopposed check, with
natural01 success and natural00 failure. Historical Final Ratings are not
relabelled as historical success probabilities. Current Final Rating zero still
permits natural01 success; success probability cannot exceed 99%.

## Current fixture results

Cells show Final Rating, followed by current individual success probability.

| Rank fixture | Pre-Scale Expression | S1 / D5 | S3 / D5 | S6 / D5 | S10 / D10 |
| --- | ---: | ---: | ---: | ---: | ---: |
| All 5, foundation + Task + Field | 22.5 | 2 (2%) | 7 (7%) | 29 (29%) | 15 (15%) |
| All 5, also Specialty + Precision | 50.625 | 6 (6%) | 16 (16%) | 67 (67%) | 34 (34%) |
| All 8, foundation + Task + Field | 51.84 | 6 (6%) | 16 (16%) | 69 (69%) | 35 (35%) |
| All 10, foundation + Task + Field | 80 | 10 (10%) | 26 (26%) | 106 (99%) | 54 (54%) |
| All 10, also Specialty + Precision | 320 | 40 (40%) | 104 (99%) | 426 (99%) | 217 (99%) |

The current maximum without Specialty and Precision is exactly the original
maximum control of 80. Fully applicable maximum Specialty and Precision each
double that number, reaching 320. This is a numerical correspondence, not a
claim that the original four layers were identical in scope or cost.

The ordinary model has changed since the original test. However, the additive
foundation adoption itself preserved the then-existing 320 maximum. It did not
single-handedly cause the fourfold maximum difference from June's model.

## Paired numerical steps

Raising Scale and Difficulty together one step retains 96% of the unrounded
Rating: 1.6 x 0.6 = 0.96.

| Scale / Difficulty | Original capability 80 | Current maximum 320 |
| --- | ---: | ---: |
| 1 / 1 | 78 | 313 |
| 3 / 3 | 72 | 289 |
| 5 / 5 | 66 | 266 |
| 7 / 7 | 61 | 245 |
| 10 / 10 | 54 | 217 |

This verifies a numerical relationship only. It does not adopt an automatic
Difficulty increase per Scale step, establish physical magnitudes, or equate
each actor's same-labelled Difficulty with the same objective demand.

## Findings and correction to the recent interpretation

1. The original math reproduces correctly. It intentionally made higher Scale
   improve success and successful output at a fixed numerical Difficulty.
   That behavior alone is not evidence that the model fails its original aim.
2. The larger modern maximum changes calibration, but treating 320 as the
   default for every developed character overstates the change. Applicability
   and investment in narrow training materially affect the comparison.
3. The original caution about maximum high-Scale success still deserves review:
   old S10/D10 maximum was Rating54; the complete modern stack produces217.
   Rating above99 can still matter for Effect Levels. This is not a reason by
   itself to lower capability or raise Difficulty.
4. The recent reference test's demand for equal probabilities at equal relative
   Difficulty was a diagnostic interpretation, not an adopted probability rule.
   Withdrawing a candidate solely because high Scale improves success was too
   strong a conclusion. The compatibility question remains real, but requires
   resolving what the Difficulty label refers to in the actual fiction.
5. This replay neither validates nor disproves a universal fixed reference,
   pairwise reference, or challenge reference. It does not settle one shared
   output budget against mixed-Scale targets or map magnitude to physical units.

## Recommendation and remaining decision

Keep x1.6 as the comparison control. Do not reduce it, restore the old maximum,
or introduce a new challenge-Scale mechanism merely to cancel the intended
benefit of greater Scale. Preserve the original calibration alongside current
rank fixtures when evaluating the pending relative-Scale candidate.

The substantive unresolved issue is the reference of the demand: whether a
given Difficulty describes a fixed objective challenge or an already-relative
challenge for the actor. Those readings cannot be silently exchanged while
claiming the same test. The baseline currently says actor-relative; the original
isolated numeric tables do not determine how to translate a fixed challenge
between actors. A complete rule must explain that translation without counting
the same Scale advantage twice and must preserve shared-output accounting.

Verification: `node docs/tests/lens-original-scale-calibration-replay-v0.1.cjs`.
All historical replay and fixture assertions passed. No random sampling needed.
