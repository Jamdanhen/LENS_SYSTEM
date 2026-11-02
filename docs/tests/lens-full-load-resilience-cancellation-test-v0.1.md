# Full-Load Resilience Cancellation: Candidate Test

Date: 2026-10-04.

Status: User-authorized thorough test, NOT adoption of a mortality system.
The user selected each further damaging event at an already-full Physical track
as the candidate trigger. They have not adopted the roll, Difficulty, Function
exemption, conversion rate, new mark meanings, or death threshold tested here.

Later decision, 2026-10-11: Jamie confirmed keeping the demonstrated behavior.
The full applicable capability and one-for-one cancellation protection curve are
now accepted as the working design direction. The original test assumptions and
results below are preserved; this does not adopt a completed mortality procedure.
The protection-curve decision described below has been answered. Direct-wound
interaction is the next substantive decision; Difficulty, formal Function
exception scope, spending/complications, mixed occupancy, lasting consequences,
and the lethal endpoint remain unresolved. See
[`NEXT_STEPS.md`](../../NEXT_STEPS.md#full-load-resilience-behavior-retained---2026-10-11).

## Bottom Line

Current clarification, 2026-10-14: Jamie accepts D1 for incoming-damage
cancellation and confirms that the damage track's loss of Function does not
reduce this natural survival capability. Physical uses Might + Resilience;
Psyche + Resolve is the usual Mental counterpart, with other genuinely
applicable parent-paired routes possible for specific Mental Conditions.
Retain applicable training/Lenses and one-for-one cancellation. This gives no
ordinary Function, extra action, healing, or reversal of defeat. These bounded
working decisions supersede older statements that D1 and the track-Function
exemption are merely test assumptions; historical calculations remain unchanged.

Jamie subsequently approved developing same-hit severity overflow, including
the event that first fills the operational track, after noting that the tracking
mechanism has changed. See the stabilization report's incoming-damage section.
The old formula below stops at available temporary boxes and does not test that
extension. Cancellation/defeat/Accepted Consequence ordering still requires
completion and testing; development authorization is no longer open. No final
mortality adoption or baseline change follows. Direct-wound purchases stay deferred.

Subsequent explicit acceptance, 2026-10-14: Jamie approved the working incoming-
damage sequence in the stabilization report: fill empty boxes after the full-hit
overwhelming check, apply one D1 survival cancellation to overflow, record deeper
injuries, then resolve any eligible consequence exchange without erasing those
injuries. The ordering is no longer pending. Recovery and remaining scope questions
still require completion; the original test below remains historical.

The proposed cancellation calculation works without clearing operational Load,
adding another running damage total, or undoing defeat. It creates a very wide
protection curve: weak or untrained resilience offers little protection after
defeat; highly developed, applicable Expressions almost always prevent conversion
from smaller further hits. This is a demonstrated feature of the candidate,
not proof of an error and not proof of desirable campaign balance.

Retain the event trigger and cancellation as a viable candidate. D1 is a suitable
comparison control; raising it merely to suppress the top end also makes middle
ratings much less useful. The Function exemption is necessary if this is to be
a meaningful involuntary survival check, but is an explicit proposed exception.
Do not adopt a completed lethality procedure from these results. The effect of
all-wounded occupancy, direct-wound allocation, and durable consequences remains
substantive and unresolved.

## Authority and Boundaries

Governing passages checked:

- [Baseline: Effect resolution](../system/lens-system-baseline-draft-v0.1.md),
  Effect generation, Independent Opposed Effects, and mitigation scope.
- Baseline: Natural 01 Continuation and Percentile Failure Edges.
- Baseline: Overwhelming Defeat and the One-Time Exchange; Terms of Defeat;
  Return Through Outside Intervention.
- [Terminology](../system/lens-terminology-quick-reference-v0.1.md): Might,
  Toughness, Resistance, Resilience; Difficulty; Condition Ledger; Function
  Bands; paid Boost and Reroll; Recovery and Stabilization.
- [Later candidate direction](lens-survival-boundary-comparison-v0.1.md#later-candidate-direction-further-damage-at-full-load):
  the user's 2026-10-03 trigger and purpose corrections.
- [Actual ordinary fixtures](../playtest/lens-first-playable-packet-v0.1.md),
  sections 10 and 11: Mara and Ilen.

Current rules retain ten-box operational defeat, named sources, discarded
operational overage, and one shared Accepted Consequence exchange. Current Xs
mean accepted lasting burdens, not automatically wounds. Candidate wound marks
in this report are not a reinterpretation of existing character Xs.

The resilience trigger is NEW actual damage arriving while already full. It is
not a recovery assessment at initial defeat, a free action, or automatic
conversion of the finishing hit's discarded overage. A full restraint track
is not silently treated as ten levels of battering. Tests focus on ten occupied
boxes consisting of temporary damaging Load and actual wounds; mixed causes
and durable marks are boundary probes, not decisions extending the candidate.

No sources, baseline rules, existing characters, awards, prices, app behavior,
or settings are changed. Test files and results are the only new artifacts.

## Exact Candidate Tested

Let H be the new event's surviving damaging Effect Levels, after applicable
opposition and protection, without counting equipment twice. Let E be successful
Effect Levels from the proposed resilience Expression, and T be the temporary
damage boxes available for conversion.

```text
Resilience capability = (Might + Resilience) x applicable training and Lenses
Test Final Rating = floor(capability x 0.98), neutral context and matched Scale
Converted boxes = min(T, max(0, H - E))
New temporary = T - converted boxes
New wounds = old wounds + converted boxes
```

D1 and exemption from operational Function loss are TEST assumptions. Each
conversion changes one temporary box into one wound; it does not replace five
boxes with one or free any occupied space. A failed resilience check supplies
zero cancellation, not negative output. Surplus resilience is unused: no heal,
counterattack, banked protection, restored Function, or extra action follows.

The user-discussed five attack Effects purchasing one direct wound is a separate
candidate. The test does not multiply wounds by five, divide post-defeat harm
by five, or decide whether an already-purchased wound can be resisted again.

## Method and Reproducibility

Run:

```text
node docs/tests/lens-full-load-resilience-cancellation-test-v0.1.cjs --write-results
```

The script performs exact probability aggregation, not Monte Carlo sampling.
It passed 216,231 assertions, including 29,040 state/event combinations. It
checks normalization, monotonicity, conservation, unchanged occupancy and defeat,
special-roll examples, and an independent continuation enumeration.

Natural 01 continuations are unbounded. For a particular incoming amount, output
above full cancellation is equivalent; the calculation aggregates the remaining
probability exactly once every possible continuation already reaches that amount.
An independent four-repeat enumeration checks agreement within its omitted
probability bound of 1e-10. Floating arithmetic is tolerance-checked.

Natural 00 always supplies zero successful cancellation. Its separate complication
severity is NOT silently discarded: it is analyzed separately below because no
complication-to-wound mapping has been adopted for this new check. Main tables
measure the incoming event's conversions, before any independent complication.

Repeated-event results assume independent rolls, constant applicable Rating and
incoming damage, no intervening aid or new modifiers, no paid spending unless
specified, and no additional complication conversions. They count events, not
rounds. Reaching ten wounds is a measured endpoint, NOT assumed death.

Machine-readable results: `lens-full-load-resilience-cancellation-results-v0.1.json`.

## 1. Basic Outcome Checks

All examples begin at ten occupied boxes.

| Starting composition | New H | Resilience E | Result |
| --- | ---: | ---: | --- |
| 10 temporary | 4 | 0 | 6 temporary, 4 wounds |
| 10 temporary | 4 | 2 | 8 temporary, 2 wounds |
| 10 temporary | 4 | 4 | 10 temporary, no new wounds |
| 10 temporary | 4 | 9 | No conversion; five surplus Effects do not heal |
| 2 temporary, 8 wounds | 4 | 1 | 10 wounds; only two boxes could convert |
| 0 temporary, 10 wounds | 4 | 0 | No available conversion; endpoint unresolved |

No result clears a box, resets an exchange, grants an action, or reverses defeat.
Non-damaging events and events reduced to zero damage do not trigger this fixture.

## 2. Probability Across Ratings

These are FINAL Ratings after Difficulty, not Attribute ranks or raw capability.
Each entry gives chance of no new wounds / mean number of new wounds. Fractional
means are averages over possible outcomes, not fractional boxes at the table.

| Final Rating | One incoming level | Four incoming levels | Ten incoming levels |
| ---: | ---: | ---: | ---: |
| 6 | 6% / 0.94 | 0.75% / 3.91 | 0.15% / 9.89 |
| 20 | 20% / 0.80 | 0.89% / 3.68 | 0.29% / 9.65 |
| 40 | 40% / 0.60 | 10% / 3.00 | 0.49% / 8.96 |
| 80 | 80% / 0.20 | 50% / 1.40 | 0.89% / 6.38 |
| 160 | 99% / 0.01 | 99% / 0.04 | 70% / 0.67 |
| 313 | 99% / 0.01 | 99% / 0.04 | 99% / 0.10 |

An ordinary successful roll provides at least H Effects on every non-00 result
once Final Rating reaches `99 + 10 x (H - 1)`. For four incoming levels this is
129. This is inherited successful-output scaling, not an immunity permission.

High protection is relative to the attack. Rating313 facing forty surviving
levels has only 0.22% chance of no conversion and averages 9.79 wounds. A
hypothetical Rating627 facing eighty has 0.0035% chance of no conversion and
averages 9.99 wounds. These extreme probes do not grant permission to produce
those attacks or declare them ordinary.

## 3. What Real and Hypothetical Routes Produce

Mara has Might6 + Resilience1; Ilen has Might5 + Resilience2. Both have raw7 and
D1 Final6 on an unranked applicable route. Neither fixture lists an obviously
applicable self-resilience Task or specialist training for this new involuntary
check. First Aid and Bandaging are not automatically bodily resilience. This
is a conservative baseline, not a ban on fictionally supported training.

The following stronger rows are controlled synthetic allocations, not approved
new builds or automatic assertions that every layer applies to passive survival.

| Route | Raw | D1 Final | Mean wounds from H4 |
| --- | ---: | ---: | ---: |
| Mara or Ilen, foundation only | 7 | 6 | 3.91 |
| Might10 + Resilience10, no training | 20 | 19 | 3.70 |
| Might5 + Resilience5, four applicable training ranks5 | 50.625 | 49 | 2.64 |
| Maximum foundation and Task10 only | 40 | 39 | 3.04 |
| Maximum foundation, Task10 and Field10 | 80 | 78 | 1.48 |
| Ordinary six-layer maximum, if all four training layers apply | 320 | 313 | 0.04 |
| Previous row plus an applicable Axis10 | 640 | 627 | 0.04 |

The two ordinary fixtures are not resilience specialists. Conversely, the raw320
row is not the expected ordinary person. The findings demonstrate dependence on
available, genuinely applicable development. Do not either grant training by
analogy alone or narrow allowed training solely to suppress a high test number.

Resilience currently describes returning toward baseline; Toughness describes
coherence under trauma. Using Resilience for this new injury-escalation response
is the proposed interpretation being tested, not a newly discovered existing
rule or a reason to silently swap the user's chosen check.

## 4. Repeated Damage After Defeat

Start with ten temporary damage boxes. Every event supplies four surviving levels.

| Final Rating | Mean events to convert all ten | Chance all ten converted by event five |
| ---: | ---: | ---: |
| 6 | 3.03 | 99.9994% |
| 20 | 3.10 | 99.9915% |
| 40 | 3.82 | 94.578% |
| 80 | 7.97 | 24.454% |
| 160 | 300 | 0.000985% |
| 313 | 300 | 0.000985% |

This is the largest pacing difference. At high ratings, this particular incoming
amount gets through only on natural00. Three such failures fill the conversion
space; their mean waiting time is 300 events. It is not 300 rounds, guaranteed
survival, or a death calculation. Separate00 consequences can shorten this.

Four remaining wound-free boxes and ten remaining wound-free boxes do not have
equal risk. For example, with only two temporary boxes left, H4 against Rating40
converts both 80% of the time; against Rating80 it converts both 40% of the time.

## 5. Function and Difficulty Sensitivity

At a full track, ordinary Function is zero. Applying that unchanged makes every
raw capability Final0: only natural01 can protect. Against H4, the no-conversion
chance is 0.69%, and mean conversion is 3.9663. Thus the candidate requires an
explicit involuntary-resilience exemption if development is to matter.

For raw80 against H4:

| Applied Function | Final Rating | No new wounds | Mean new wounds |
| ---: | ---: | ---: | ---: |
| 100% | 78 | 48% | 1.48 |
| 75% | 58 | 28% | 2.28 |
| 50% | 39 | 9% | 3.04 |
| 25% | 19 | 0.88% | 3.70 |
| 0% | 0 | 0.69% | 3.97 |

Nonzero Function rows are sensitivity controls, not adopted replacement Function
Bands. Do not invent a new floor or separate wound penalty from this comparison.

| Raw capability | D1: Final / mean wounds | D2: Final / mean wounds | D3: Final / mean wounds |
| ---: | ---: | ---: | ---: |
| 7 | 6 / 3.91 | 4 / 3.94 | 2 / 3.96 |
| 80 | 78 / 1.48 | 47 / 2.72 | 28 / 3.45 |
| 320 | 313 / 0.04 | 188 / 0.04 | 112 / 0.28 |

Increasing Difficulty is not a clean equalizer. H already supplies the severity
to cancel. Do not double-charge that same severity as extra Difficulty without
an independently justified challenge. Any actual contextual Lens retains its
own scope; ignoring Function does not automatically ignore all actual restrictions.

## 6. Event Scope and Protection

At Final80, the same total of four damaging levels has different expected results:

| Actual execution | Expected wounds |
| --- | ---: |
| One genuine event of four levels | 1.40 |
| Two genuine events of two levels | 1.00 |
| Four genuine events of one level | 0.80 |

Fresh cancellation for genuinely separate events makes concentrated impact more
dangerous. That is compatible with existing per-application opposition, not a
reason to pool all attacks by round. Use actual event scope; neither side may
split or combine events retrospectively for favorable dice. Continuing poison
uses its actual agreed exposure/application scope, not an invented per-second
or per-round tick. No automatic new damage is generated by the mere passage of time.

H enters after applicable protection once. Resilience determines wound escalation,
not a second application of armor, equipment, or the original attack's defense.
Whether an earlier bodily defense and this involuntary check genuinely have
distinct jobs must remain clear in the final procedure. A defeated character
does not gain an ordinary active defense merely because resilience is permitted.

## 7. Special Results and Immediate Spending

The test preserves natural99 as ordinary, guaranteed natural01 success, repeated
01 subtraction, automatic00 failure, and cumulative00 severity.

- Rating0,01 then00: one Effect, not zero or automatic full cancellation.
- Rating80,01 then50: thirteen Effects; H4 is cancelled, surplus does not heal.
- Rating80,00 then50: zero successful protection plus seven separate severity
  steps. H4 converts four boxes before any separately supported complication.
- Rating160,00 then50: still no successful protection, but zero additional severity.

The new procedure has NOT assigned00 complications a wound-conversion function.
Main tables therefore do not pretend the extra severity is resolved. As an
explicitly UNADOPTED adverse sensitivity, making every severity step promote
another temporary box changes mean H4 wounds from 1.40 to 1.4504 at Rating80,
0.04 to 0.046572 at Rating160, and 0.04 to 0.04000318 at Rating313. Ordinary
failure never supplies extra successful damage. This mapping is not recommended
as a silent default and the ten-box saturation is not a universal complication cap.

If existing paid spending applies to this newly permitted check, one boost adds
0.20 to neutral context and one reroll replaces the complete outcome. Eligibility
here must not be confused with permission to self-return. The following sensitivity
allows those purchases; it does not grant a special free or repeated reroll.

Against H4, raw80 (Final78) averages 1.48 wounds. A boost produces Final94 and
0.84 wounds. A reroll whenever any wounds would convert gives 0.7696 without
boost; both give 0.3024 and 87.04% chance of no wounds. This policy maximizes
avoiding all conversion, not minimum mean wounds: retaining a good partial
result can be preferable. The script also calculates a minimum-mean policy.

At raw160/Final156 against H4, only00 fails to cancel. Rerolling that failure
raises no-conversion probability from99% to99.99%; mean base conversion becomes
0.0004. The repeated model then needs 30,000 events on average to convert ten
boxes. This assumes unlimited available points over the sequence and ignores
separate complication conversion; it is a stress result, not a campaign forecast.
The reroll is paid only on failure, about once per hundred events, not every
event. An additional boost is unnecessary to attain this result.

## 8. Boundaries the Candidate Does Not Resolve

1. **All boxes wounded.** The equation cannot convert further. It does not decide
   death, stabilization, a mortal Condition, or anything else. Do not interpret
   saturation as immunity or quietly adopt ten wounds equals death.
2. **Durable asterisks.** If three boxes hold durable consequences and seven
   hold wounds, no temporary boxes remain. The relation of durable burden to
   mortality is not supplied by cancellation. Current accepted Xs cannot be
   reclassified or exchanged again through this test.
3. **Direct wound purchase.** At five attack Effects per wound, direct injury is
   already an allocated output. Feeding both the five spent Effects and their
   purchased wound through this procedure would duplicate them. Whether direct
   wounds bypass, replace, or interact with post-defeat cancellation needs a
   specific decision. This is not settled by testing H as temporary damage.
4. **Finishing hit versus later hit.** A character starting at nine and taking
   four is not already full. This candidate does not turn that hit's overage
   into wounds. A subsequent damaging event is the selected trigger. This
   timing distinction is real and should be explained, not silently broadened.
5. **Mixed causes.** Ten restraint boxes give no temporary damage marks to
   convert. The present narrow formula cannot represent a new injury there
   without another decision about replacing or sharing occupancy. Do not use
   that as an excuse to remove restraint from ordinary defeat Load.
6. **Outside aid.** Removing one matching level can bring ten to nine under the
   accepted return rule. Then the already-full trigger is not met on the next
   hit until the track is full again. This may interrupt escalation and is a
   meaningful benefit of rescue, not permission to heal existing wounds for free.
7. **Recovery timing.** No temporary-Battered recovery rate is adopted. The
   Exhausted hourly rate cannot simply be imported. An ordinary Wounded entry
   has its existing suitable-day reference; durable Conditions have their own
   requirements. No recovery happens as a consequence of this resilience roll.

## Recommendation and Next Decision

Keep the selected each-event trigger and one-for-one cancellation as a credible
injury-conversion candidate. Keep D1 for comparison rather than raising it to
compensate for high capability, and name the proposed Function exemption honestly.
Do not add another pool, automatic overflow wounds, a five-hit counter, a minimum
damage rule, or an automatic survival roll after this roll.

The first substantive decision is whether the demonstrated FULL-EXPRESSION
protection curve is wanted for an already-defeated body: ordinary untrained
people are highly vulnerable, whereas an actually applicable specialized route
can strongly resist weaker follow-up harm. If yes, this procedure can advance
as a provisional injury-conversion rule once its direct-wound interface is made
explicit. If not, revise what resilience produces rather than disguising that
change as a Difficulty adjustment. No alternative output rule is adopted here.

The endpoint and durable-consequence relationship still need decisions before
this can be called a finished lethality system. Arithmetic validates the stated
candidate's behavior, not the fictional meaning or desirability of death.
