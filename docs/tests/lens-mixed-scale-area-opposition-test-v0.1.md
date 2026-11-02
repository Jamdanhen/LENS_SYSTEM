# Mixed Scale Area Opposition Test

Date: 2026-10-08

Status: Approved test completed, not adoption. This extends the tested single
relative Scale candidate to one attack with mixed-Scale opposition. No core,
app, pricing, or character changes are made.

## Governing rules and boundary

The adopted independent opposed procedure generates each side's Effect Levels
and cancels matching opposition. The adopted permitted-area procedure applies
resolved strength at each genuinely exposed target without dividing it among
occupants or requiring another attack roll. Personal defense does not consume
another target's exposure. Whole-effect intervention retains its actual scope.

Sources checked:

- [Baseline independent opposition](../system/lens-system-baseline-draft-v0.1.md#independent-opposed-effects).
- [Baseline permitted area application](../system/lens-system-baseline-draft-v0.1.md#permitted-area-application).
- [Baseline Scale reference frame](../system/lens-system-baseline-draft-v0.1.md#scale-reference-frame).
- [Terminology reference](../system/lens-terminology-quick-reference-v0.1.md):
  Independent Opposed Effects, Effect Level, and Permitted Area Application.
- [Previous relative Scale test](lens-relative-scale-opposition-test-v0.1.md).

The x1.6 progression and the relative adjustment remain test candidates.
The area rules do not themselves adopt target-dependent attack Ratings.

## Candidate and method

Complete one attack roll, including one shared natural01 continuation sequence
if applicable. For each exposed target, apply the candidate relative adjustment:
the higher-Scale participant receives x1.6 per step of difference, and the lower
participant remains unchanged. Apply it before final flooring and generate that
comparison's Effects from the same completed attack roll. Each target retains
its own ordinary defense roll. Cancel normally. Do not multiply surviving output
again or pool the target applications into an extra damage award.

This is one roll but potentially several attack Ratings and Effect totals,
not one universal attack Effect total. Targets at the same Scale share the same
offensive calculation when their other applicable circumstances match.

All fixtures stipulate a permitted footprint and genuinely exposed targets.
Every participant has pre-Scale Expression 100 and total Difficulty 3. D3 is a
controlled total, not a proposed area size or a new defense Difficulty rule.
There is full Function, neutral context, no additional mitigation or paid
spending, and all local successful output is assigned to impact.

Enumerated probabilities include natural01 continuations through five repeated
continuation01s, omitting probability 1e-14 per roll. This is a computational
approximation, not a gameplay continuation limit. Initial00 fails everywhere;
its separate complication severity is not calculated or duplicated per target.
Joint probabilities condition all targets on the same attack roll.

## Worked attack

A Scale6 attacker exposes Scale1, Scale5, and Scale6 opponents. The attacker
rolls20 once. Each defender rolls20 for this controlled example.

| Target Scale | Attack Rating | Defense Rating | Attack Effects | Defense Effects | Remaining impact |
| --- | --- | --- | --- | --- | --- |
| 1 | 369 | 35 | 35 | 2 | 33 |
| 5 | 56 | 35 | 4 | 2 | 2 |
| 6 | 35 | 35 | 2 | 2 | 0 |

One manifestation overwhelms the much smaller opponent, partially overcomes
the near-peer, and is stopped by its peer. This can represent permitted psychic
pressure or a permitted physical area attack; the arithmetic does not change.
Remaining output still follows actual application and defeat rules, not an
automatic death rule.

Additional shared attack rolls, with the same defender20 control:

| Shared attack result | Remaining against Scale1 | Remaining against Scale5 | Remaining against Scale6 |
| --- | --- | --- | --- |
| 50 | 30 | 0 | 0 |
| 99 | 26 | 0 | 0 |
| 01 followed by50 | 40 | 9 | 7 |
| 00, regardless of continuation | 0 | 0 | 0 |

At roll50, the attack itself generates 32, 1, and 0 Effects respectively,
before defense. Thus success as well as output can differ across targets.
This is the substantive change required by the relative candidate, not merely
different personal defenses canceling one pre-established number.

## Probability results

These are marginal probabilities of at least one offensive Effect remaining
against each target, with independent defense rolls but one shared attack roll.

| Attacker Scale | Targets and penetration probabilities | At least one target | All three targets |
| --- | --- | --- | --- |
| 6 | S1: 99.00%; S5: 47.86%; S6: 27.29% | 99.00% | 25.92% |
| 1 | S1: 27.29%; S2: 20.12%; S6: 0.35% | 31.33% | 0.16% |
| 2 | S1: 47.86%; S2: 27.29%; S3: 20.12% | 49.52% | 15.45% |
| 1 | Three S1 targets: 27.29% each | 34.38% | 17.51% |
| 6 | Three S6 targets: 27.29% each | 34.38% | 17.51% |

Rounded99% does not mean guaranteed success. Every target's marginal probability
matches its isolated duel in the prior test. Equal-Scale results are unchanged
when both sides move together from Scale1 to Scale6.

The shared roll matters. Against three equal-Scale targets, the chance of
getting through all three is17.51%, not the2.03% obtained by incorrectly treating
the attack rolls as independent. A good attack roll benefits all applications;
an initial00 fails across all of them. This correlation is not an added bonus.

## Exploit and accounting checks

Adding, removing, or reordering targets leaves every existing target comparison
unchanged when the actual footprint, Difficulty, and other circumstances remain
unchanged. Enlarging a footprint is not free merely because these controls keep
it fixed. Changing one personal defense does not alter the other applications.

Two shortcuts do not reproduce the candidate:

- Giving everyone the attack's highest boosted output lets the weakest occupant
  raise output against stronger occupants. In the roll20 example, giving all
  targets35 attack Effects incorrectly changes the peer's remainder from0 to33.
- Fixing the attack at its unadjusted output prevents the higher-Scale attacker
  from gaining the tested offensive advantage. In that example, two offensive
  Effects against every target incorrectly cancel everywhere.

Each local remainder remains one budget. For example, the two surviving Effects
against Scale5 can support one level of each of two eligible outcomes, not two
levels of both. The declared impact-only fixture does not establish how to
allocate Effects between target applications and shared growth.

## Assessment and unresolved scope

Numerically, the candidate passes this mixed-target test. It needs no additional
attack roll, no division of area strength among occupants, and no second impact
multiplier. The practical cost is one attack calculation per distinct applicable
Scale comparison, rather than one final attack strength for the entire area.

Recommendation: retain the candidate for relative target application, explicitly
acknowledging target-relative Ratings and output before adopting it. This is
compatible with the fiction of one assault affecting smaller and larger opponents
differently, but it is a clarification or revision to the current single-resolved-
strength procedure, not a rule already contained in it.

The test exposes a real remaining boundary: a result used to enlarge the entire
footprint, extend shared duration, or resolve independent manifestation is not
automatically one particular occupant's relative result. Selecting the weakest
occupant's output would let occupants change the whole manifestation. Simply
requiring an unadjusted success first would instead remove some offensive
advantage demonstrated in the duel test. Neither shortcut is adopted.

A universal Scale rule therefore still needs a coherent reference for shared
and unopposed outcomes. That is not a reason to add per-target rolls or a second
damage multiplier. It is also not a prohibition on narratively supported surplus
allocation. This test does not settle physical unit conversion, shared growth,
whole-effect special-failure severity, or combined contributors.

## Reproduction

Run `node docs/tests/lens-mixed-scale-area-opposition-test-v0.1.cjs`.

The script checks fixed outcomes, probability mass, shared-roll joint outcomes,
equal-Scale invariance, occupant-order and occupant-addition invariance, personal
defense isolation, and agreement with the prior duel probabilities. A shorter
continuation-depth calculation changes mean local output by less than9e-11
Effect Levels. All assertions passed.
