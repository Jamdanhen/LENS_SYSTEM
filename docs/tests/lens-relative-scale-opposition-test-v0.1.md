# Relative Scale Opposed Resolution Test

Date: 2026-10-08

Status: User-approved test completed. The relative adjustment is a candidate,
not an adopted replacement. Core rules, character records, and the app are unchanged.

## Question and controls

Can one relative Scale adjustment make higher-Scale action and resistance more
effective through the existing opposed procedure, without a second impact multiplier?

The tested candidate gives only the higher-Scale participant a factor of
`1.6 ^ Scale gap` in its Expression. The lower participant is unchanged.
Equal Scale gives neither participant an adjustment, including Scale 6 against
Scale 6. This replaces, rather than supplements, absolute Scale multiplication
for this comparison. Final flooring occurs after Difficulty and the Scale factor.

Both participants have permitted Expressions, full Function, and neutral context.
There are no additional equipment, Aspect, mitigation, or paid-spending factors.
Both roll against the same Difficulty to isolate relative Scale. The main
comparison uses pre-Scale Expression 100 and D3 for each participant.

Adopted independent Effects and cancellation govern successful output. Natural
01 guarantees individual success, not victory; natural 00 fails and creates no
successful output. Its complication severity is separate and is not quantified
by this test. Defensive surplus can support at most one counter Effect when
the fiction supports it; it is not automatic retaliation.

Governing references:

- [System baseline](../system/lens-system-baseline-draft-v0.1.md): Scale Reference
  Frame; Scale Entry and Current Scale Model; Independent Opposed Effects;
  Natural 01 Continuation; Percentile Failure Edges.
- [Terminology reference](../system/lens-terminology-quick-reference-v0.1.md):
  Scale, Difficulty, Effect Levels, opposition, and special results.
- [Earlier Scale diagnostic](lens-scale-frame-versus-multiplier-test-v0.1.md):
  distinction between a numerical multiplier and physical unit conversion.

The x1.6 progression remains the active test model, not a final-locked Scale rule.

## Main results

Gets through means at least one offensive Effect Level remains after defensive
cancellation. Mean remaining output is conditional on getting through, not an
automatic award. Both columns include special results.

| Attacker Scale | Defender Scale | Final Ratings, attack / defense | Gets through | Mean remaining Effect Levels when through |
| --- | --- | --- | --- | --- |
| 1 | 1 | 35 / 35 | 27.29% | 2.34 |
| 6 | 6 | 35 / 35 | 27.29% | 2.34 |
| 2 | 1 | 56 / 35 | 47.86% | 3.20 |
| 1 | 2 | 35 / 56 | 20.12% | 2.33 |
| 6 | 1 | 369 / 35 | 98.999977% | 31.66 |
| 1 | 6 | 35 / 369 | 0.350016% | 2.43 |

Equal Scale retains the same contest probabilities at either absolute Scale.
One step gives a meaningful advantage on both offense and defense. Five steps
produce overwhelming superiority in this fixture through the existing Effects
calculation alone.

The lower-Scale participant's remaining chance is principally its own success
coinciding with the higher participant's natural 00. An extremely rare chain of
natural 01 continuations can also overcome successful higher-Scale opposition.
There is no guaranteed one-percent chance to penetrate a defense merely because
01 is an individual success.

At equal Scale here, both participants fail in 42.25% of exchanges. That explains
much of the low 27.29% penetration rate; it is not a new Scale penalty.

## Sensitivity results

Each cell gives higher-Scale attack penetration / lower-Scale attack penetration
after reversing their roles, with equal underlying capability and Difficulty.

| Pre-Scale Expression each | Difficulty each | Equal Scale penetration | One-step gap | Five-step gap |
| --- | --- | --- | --- | --- |
| 40 | 1 | 29.57% | 52.20% / 20.79% | 99.00% / 0.39% |
| 40 | 3 | 12.47% | 20.19% / 11.43% | 98.75% / 0.32% |
| 40 | 5 | 4.79% | 7.64% / 4.67% | 52.17% / 2.73% |
| 100 | 1 | 45.23% | 87.95% / 7.97% | 99.00% / 0.98% |
| 100 | 3 | 27.29% | 47.86% / 20.12% | 99.00% / 0.35% |
| 100 | 5 | 10.77% | 18.62% / 9.89% | 98.66% / 0.38% |
| 320 | 1 | 45.29% | 98.98% / 1.00% | 99.00% / 0.99% |
| 320 | 3 | 45.24% | 92.13% / 4.79% | 99.00% / 0.99% |
| 320 | 5 | 30.09% | 54.78% / 20.30% | 99.00% / 0.40% |

Rounded 99.00% entries do not assert automatic victory. Residual exceptions
remain under the existing special-result procedure.

Two important findings:

- At high Ratings, even one Scale step can dominate. Expression 320 each at D1
  gives Ratings 501 against 313. The higher side gets through 98.98% of the time,
  averaging 19.07 remaining Effect Levels when it does. This is a sharp tier
  separation, not a uniformly modest bonus.
- Scale does not remove the task's challenge. Expression 40 each at D5 becomes
  53 against 5 across five steps. The higher side gets through 52.17% of the time,
  rather than nearly always. Its advantage is nevertheless substantial.

Training can overcome a one-step Scale advantage: at D3, a Scale 1 Expression
320 against a Scale 2 Expression 100 yields Ratings 112 against 56. The better
trained lower-Scale attacker gets through 87.00%; reversing offense gives the
higher-Scale participant 8.30% penetration.

These are numerical output comparisons, not automatic deaths or arbitrary
permission grants. Existing application, mitigation, Load, and defeat rules
continue to determine what surviving Effects actually accomplish.

## Assessment and next decision

The single adjustment achieves the requested direction on both offense and
defense without new roll procedures or a second impact multiplier. Equal-Scale
contests do not inflate solely because both participants operate at high Scale.
The same calculation can model permitted physical or psychic opposition.

Recommendation: retain this as the preferred cross-Scale candidate. Before
adoption, decide whether one step should become nearly decisive between highly
developed participants. That behavior is demonstrated, not an untested concern.
If it fits the intended meaning of Scale, these tests provide no reason to add
another damage multiplier. If it does not, revise the relative adjustment rather
than adding exceptions for particular manifestations.

This test does not establish how a Scale changes real distances, areas, time,
or mass. It preserves the one-meter starting spatial reference and does not
make a x10.48576 contest advantage mean a literal continental size conversion.
Multi-target mixed-Scale applications and combined contributors remain outside
this pairwise comparison; no per-target reroll procedure is introduced.

## Reproduction and verification

Run `node docs/tests/lens-relative-scale-opposition-test-v0.1.cjs`.

The accompanying script prints the complete main, sensitivity, and unequal-
training results. It enumerates Effect distributions deterministically instead
of estimating them from random trials. Repeated natural 01 continuations are
included through five repeats, omitting probability 1e-14 per participant.
That computational truncation is not a limit on play.

Assertions check distribution mass, known special-result examples, final Ratings,
success ceilings, reversal symmetry, equal-Scale symmetry, and increasing
penetration across the tested gaps. Repeating the mean calculation with one
fewer continuation changes expected offensive output by less than 6e-10 Effect
Levels in every fixture. All assertions passed.
