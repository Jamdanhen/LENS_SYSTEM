# Cross Scale Graded Protection Test

Date: 2026-10-09

Status: user-authorized diagnostic test, not adoption. Existing mitigation
scope and independent opposition are retained. No Scale conversion, equipment
assignment, core rule, app behavior, or character record changes follow.

## Finding

Finite matching mitigation can stop ordinary small-weapon output while allowing
exceptional output or a genuine reinforced application through. It remains
present when an active defense fails. This is a useful behavior, not yet a
calibrated cross-Scale rule: the weapon-relative protection values below are
stipulated, not derived from Scale. Their sensitivity matters substantially.

## Sources and controls

- Baseline: Scale; Scale Reference Frame; Scale Entry and Current Scale Model;
  Effect Resolution and Conservation; equipment functions; Natural 01
  Continuation; Multiple-Source Targeted Opposition and combined-assault entry.
- Terminology: Independent Opposed Effects; Effect Level; Effect Mitigation;
  Applied Effect Levels; Scale.
- Previous relative-Scale opposition test: its defense-failure leakage was a
  result without a distinct passive mitigation fixture, not a rule erasing armor.
- Previous multiple-Source mitigation comparison: mitigation follows actual
  applications, not contributor count. Older assembly-status wording must not
  override subsequent combined-assault decisions in the current baseline.

These sources live in `../system/` and this test directory. Existing Scale
mathematics remains under test. The present test deliberately isolates the
post-roll protection question rather than stacking a new Scale multiplier on
an already amplified Expression.

Use Final Rating 56: pre-Difficulty Expression 160 at D3, Scale factor one,
neutral context, full Function. Both weapons use that same Final Rating as a
controlled output comparison, NOT as a claim that a full higher-Scale weapon
Expression would always be identical. Ordinary equipment is not re-added.

For the same protected hull, stipulate that mitigation cancels eight levels of
the smaller weapon's output, or two levels of suitable anti-vehicle output.
These values have no adopted Scale-rank assignment. They represent the
unresolved weapon/protection relationship we are probing; the test cannot
derive or validate their four-to-one relationship by assuming it.

Remainders are in the relevant incoming weapon's accounting units. One small
weapon remainder and one anti-vehicle remainder are NOT demonstrated equal
amounts of walker damage. No conversion into target-native Load is established.
Mixed-magnitude teamwork requires a common reference not supplied by this test.

Each valid contributor spends its action and rolls its full contribution.
Combined rows stipulate feasible coordination creating one reinforced matching
application; mere simultaneity does not qualify. Distinct hits meet the same
non-expendable armor separately. Finite reserves or other protection limits
would follow their own definitions; none are assumed here.

## Worked exchanges

At Final Rating 56, roll 35 gives three Effect Levels. Natural 01 followed by
70 produces adjusted roll -29, margin 85, and nine Effect Levels. All output
in this fixture is supported harm; no delivery tax or free extra Effect appears.

| Attack | Generated levels | After smaller-weapon mitigation 8 | After suitable-weapon mitigation 2 |
| --- | ---: | ---: | ---: |
| Ordinary hit | 3 | 0 | 1 |
| Exceptional hit | 9 | 1 | 7 |
| Two ordinary contributions combined | 6 | 0 | 4 |
| Three ordinary contributions combined | 9 | 1 | 7 |
| One ordinary contributor, one failed contributor | 3 | 0 | 1 |

These rows have no active cancellation: armor does not disappear because a
defender is stationary or failed to evade. With two applicable defensive levels,
the exceptional and three-contributor hits leave seven before armor; the
smaller weapon then leaves zero, the suitable weapon five.

Three separate three-level smaller-weapon hits each fail against eight. Their
nine generated levels cannot retrospectively become a combined assault.
Three separate suitable-weapon hits leave one each rather than the combined
seven. Those outcomes depend on the stipulated protection's per-application
scope, not on an automatic bonus for calling something teamwork.

## Roll distribution results

The following include initial failures and natural 01 continuations. They are
not percentages conditional on first hitting. No active cancellation is used.

| Final Rating 56 attacks | Mitigation 8 | Mitigation 2 |
| --- | ---: | ---: |
| One contributor | 0.75% | 36.00% |
| Two contributors, genuine combined application | 7.98% | 62.04% |
| Three contributors, genuine combined application | 22.21% | 78.55% |

## Capability and protection sensitivity

| Final Rating | Mitigation | Chance of positive remainder |
| ---: | ---: | ---: |
| 56 | 8 | 0.75% |
| 112 | 8 | 32.00% |
| 313 | 8 | 99.00% |
| 313 | 12 | 99.00% |
| 313 | 24 | 73.00% |
| 313 | 32 | 0.92% |

Rating 112 is pre-Difficulty 320 at D3; Rating 313 is that same raw capability
at D1. These are distinct Difficulty controls, not a silent change in a single
encounter. At Final 313, ordinary successful rolls generate 22-32 levels.
Consequently mitigation eight or twelve cannot stop any ordinary successful
roll. A bad special result still fails normally.

Increasing mitigation can preserve a strong barrier even at that high output,
but changes accessibility sharply: mitigation 32 leaves Rating 56 only about
0.000033% penetration through rare natural 01 chains. This is not automatically
a defect; it demonstrates that desired cross-magnitude accessibility has to
guide calibration. A finite threshold plus unbounded permitted continuations
is not an absolute immunity rule.

## Applicability checks

- Failed active defense: armor still stops matching output within its scope.
- Exposed component: use its actual protection, not an automatic weak-point
  bypass; targeting difficulty, reach, and resulting loss remain real demands.
- Psychic attack: physical hull armor supplies no invented mental protection.
  An actual matching psychic protection can use the same cancellation logic.
- No matching protection: mitigation is zero; target Scale alone is not an
  adopted grant of this armor fixture.
- Partial exposure to a larger manifestation: this test supplies no area-to-harm
  fraction or cross-magnitude cancellation ratio. Those remain unresolved.
- Natural 01: success is not automatic penetration; normal mitigation remains.
- Independent contributor failure: contributes zero, without erasing viable
  successful contributions or supplying negative output.

## Recommendation and decision boundary

Retain existing separation of active opposition and applicable protection.
Graded resistance is viable for the proposed test behavior; do not adopt eight,
two, or thirty-two as equipment values, or claim armor alone has solved Scale.
The missing calibration is the relationship between manifestation magnitude,
protection magnitude, and the target-relative significance of surviving output.
This test does not justify a second generic Scale bonus, mandatory damage roll,
automatic immunity, or a new cap on training-generated Effects.

The next substantive choice is the desired boundary for a very skilled user of
an underpowered weapon: should an exceptional direct hit on intact protection
remain a possible penetration, or must that approach change its means/target?
This is about a permitted attack's supported result, not erasing the creativity
of weak-point attacks, suitable equipment, or genuine combined effort.

## Verification

Companion `lens-cross-scale-graded-protection-test-v0.1.cjs` passes 343,834
assertions and calculates 168 probability configurations: four Final Ratings,
one/two/three contributors, seven mitigation values, and zero/two active
cancellation. Checks cover conservation, monotonicity, combined versus separate
applications, special results, and high-output boundaries.

Enumerates all initial percentile faces and natural 01 continuations through
five repeated continuation 01s, omitting probability 1e-14 per actor. This is
a computational truncation, not a gameplay cap. Three-contributor event error
is bounded below 3e-14; comparisons with one fewer continuation depth agree
within 1e-8 for reported probability percentages and means. Initial 00 failure
complications are separate and not simulated as attack output. This is model
arithmetic, not empirical encounter evidence or an adopted armor catalogue.
