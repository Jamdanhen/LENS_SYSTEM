# Shared Scale Reference and Growth Test

Date: 2026-10-08

Status: Approved exploratory test completed. No new Scale rule is adopted.
The recommended common-frame revision differs from the previous target-relative
candidate. The baseline, app, character records, and Profile values are unchanged.

Follow-up, 2026-10-09: the recommendation to adopt a fixed Profile reference was
withdrawn after the [Difficulty preservation test](lens-scale-difficulty-reference-test-v0.1.md)
identified conflict with actor-relative Difficulty. The calculations below remain
valid under their controls; their accounting success is not a final Scale adoption.

## Existing rules preserved

The adopted procedure gives one successful Expression a baseline Effect Level
plus complete ten-point margin increments. Failure generates no successful
output. A successful permitted area declaration establishes its footprint with
no separate delivery roll or area-entry Effect charge. Its remaining strength
applies to genuinely exposed targets with their own opposition and protection.

Additional Effects allocated to area, distance, or duration extend the original
declared quantity by20% each, without compounding or retroactive recosting. Those
Effects cannot also supply impact. Five growth Effects double the relevant
original quantity. Existing permission and dependency requirements remain.

Sources checked:

- [Baseline](../system/lens-system-baseline-draft-v0.1.md): Scale Reference Frame;
  Independent Opposed Effects; Permitted Area Application; Surplus Distance,
  Duration, and Area Extension; Scale Entry and Current Scale Model.
- [Terminology](../system/lens-terminology-quick-reference-v0.1.md): Scale,
  Difficulty, Combined Difficulty, Area Growth Reference, Surplus Area Extension.
- [Previous mixed-Scale test](lens-mixed-scale-area-opposition-test-v0.1.md).

The x1.6 progression is still a test model. The previous one-higher-participant
relative adjustment was tested, not adopted. Scale's setting-facing nature does
not authorize choosing a convenient reference after rolling.

## Why the earlier candidate was not sufficient

The previous candidate gave a Scale6 attack different Ratings against Scale1,
Scale5, and Scale6 targets. That worked for separate target applications but
left no single output from which to buy shared growth.

Three attempted fixes exposed the tradeoff:

| Candidate | Result |
| --- | --- |
| Use the weakest occupant's result for shared growth | Fails independence: a new weak occupant can improve the entire manifestation. Empty areas also lack an occupant reference. |
| Require a separate success threshold in the actor's frame, using the same die | Gives a fixed budget, but adds a substantive success dependency. In the main control, penetration against Scale1 falls from about99% to35% before spending any Effects on growth. |
| Use local successes even when that shared result fails | Keeps the prior penetration rate, but treats a failed shared manifestation as present. The existing successful-declaration rule does not establish that interpretation. |

A separately assigned challenge Scale can change these results, but it is a
real extra adjudication choice. The earlier higher-only adjustment also leaves
an unopposed lower actor unchanged against higher references when Difficulty
is held fixed. It does not itself provide a complete shared-challenge mechanism.
Existing Difficulty could account for the larger demand, but that relationship
cannot be assumed or charged twice without specifying the procedure.

## Recommended revision to the candidate

Use one common Scale reference established by the Campaign Profile, before
resolution and independently of occupants. Express every participating
Expression in that same frame once:

```text
Scale factor = 1.6 ^ (Expression Scale - common reference Scale)
Final Rating = floor(complete pre-Scale Rating x Scale factor x Difficulty factor)
```

This uses signed differences: Expressions below the reference are reduced,
those at it are unchanged, and those above it increase. It replaces the earlier
attacker-target adjustment; it is never added on top of it. At reference Scale1
for Scales1 and above, this is the existing isolated absolute Scale test formula,
now applied consistently to both offense and defense, not a new multiplier on
top of that formula.

Before flooring, the ratio of the two Scale factors is exactly
`1.6 ^ (attacker Scale - defender Scale)`. It does not square the relative gap.
Final integer rounding still applies normally. There is no second multiplication
of Effect Levels, impact, Load, or growth.

The attack produces one output budget. Allocate shared growth once from that
budget, leaving at least the successful baseline. Remaining strength is then
available at each permitted exposure. Each defender's Expression is calculated
once in the same frame and cancels locally. An actual whole-effect intervention
would retain its defined scope; personal defense does not erase completed growth.

This revision uses the same die result for the whole manifestation, rather than
requiring another success threshold or re-evaluating the attack at each target.
Shared growth does not need a new independent roll. Supported allocations to
other outcomes remain available; these fixtures allocate the remainder to impact.

## Worked example

The test Profile reference is Scale1. A Scale6 attacker uses pre-Scale Expression
100 at total D3 and rolls20 once. Its Final Rating is369, generating35 Effect
Levels. All three defenders also have pre-Scale Expression100 at D3 and roll20
for the controlled example. D3 is an assumed total challenge, not an adopted
new area threshold.

The attacker allocates five additional Effect Levels to area growth. A declared
ten-unit footprint becomes twenty units. Thirty Effect Levels remain for impact.
No growth is counted again as harm.

| Target Scale | Defense Rating | Defensive Effect Levels | Incoming strength | Remaining impact |
| --- | --- | --- | --- | --- |
| 1 | 35 | 2 | 30 | 28 |
| 5 | 231 | 22 | 30 | 8 |
| 6 | 369 | 35 | 30 | 0 |

The area and its strength are unchanged if any target leaves, another arrives,
or the effect covers empty space. Personal defense affects only its own
application. Remaining impact summed across targets can exceed30 because the
adopted area rule authorizes the strength at each exposure; it does not create
an additional shared pool or refund the five growth Effects.

The same five-Effect allocation can instead double a permitted declared distance
or duration using its adopted conversion. It cannot double all three for the
same five Effects, or make an unsupported duration or manifestation possible.

## Probability comparison

Expression100 and D3 remain constant. No growth is purchased in this table so
the change of Scale procedure is isolated. Natural01 continuations and natural00
failure are included. Entries are probabilities of surviving offensive output.

| Scale6 attacker against | Previous target-relative candidate | Common reference Scale1 revision |
| --- | --- | --- |
| Scale1 | 99.00% | 99.00% |
| Scale5 | 47.86% | 98.79% |
| Scale6 | 27.29% | 45.17% |

Rounded99% does not mean certain success. The new common-frame method does not
preserve all the earlier duel probabilities. In particular, high-Scale peers
both succeed more often within a lower reference frame, and a one-step gap at
high Scale can become nearly decisive. The previous requirement that equal-Scale
contests reproduce identical probabilities at every absolute Scale is not
preserved. That was a candidate property, not an adopted rule.

Reference Scale6 also runs consistently, but Expression100 at D3 then yields
an attack Rating35, not369. Against Scale1, Scale5, and Scale6, defense Ratings
are3,22,35 and penetration probabilities are34.49%,31.36%,27.29%. Roll20
generates two shared Effects: one can grow ten units to twelve, leaving one
for impact. Remaining impact against defender20 is1,0,0.

Therefore changing the reference while holding all other numbers fixed is not
a harmless unit conversion. It changes probabilities and output budgets. The
reference must not follow the weakest occupant, the strongest occupant, the
attacker's preference, or a scene change. Establishing an actual Profile's
reference is a substantive choice. Merely changing meters to another unit does
not authorize resetting the numerical reference.

## Assessment

The common-frame revision satisfies the tested accounting requirements:

- one completed attack roll and one shared output budget;
- no extra manifestation success gate;
- one Scale adjustment per participating Expression, not stacked adjustments;
- shared growth paid once, with the same remaining strength at each exposure;
- no benefit borrowed from occupants, including newly exposed weaker targets;
- ordinary local cancellation and existing special-result behavior.

Recommendation: prefer this common-frame candidate to the target-by-target
attack recalculation. It restores the simpler one-Expression accounting model
and exposes its costs directly rather than hiding another success requirement.

It is not a completed universal Scale calibration. The user must decide whether
to accept the changed equal-Scale behavior and stronger high-Scale one-step
separation. Profile reference selection, the relationship between Difficulty
assessment and Scale, and physical magnitude translation remain substantive
design questions. Do not reassign a lower Difficulty and also apply a Scale
benefit for the same demand without an explicit consistent interpretation.

No physical impact conversion, universal spatial multiplier, new Scale access,
automatic death rule, or package cost is established by these calculations.

## Verification

Run `node docs/tests/lens-shared-scale-growth-reference-test-v0.1.cjs`.

The test checks fixed worked outcomes, failure and special-success handling,
growth conservation, empty-area and occupant-change independence, the relative
factor ratio, and the probability cost of the added-threshold alternatives.
Probability enumeration truncates repeated continuation01s after four repeats,
omitting probability1e-12 per roll; this is not a gameplay limit. Repeating
probability and expected-output comparisons at five repeats changes the
reported quantities by less than1e-8. All assertions passed.
