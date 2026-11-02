# Selected target coverage comparison

Date: 2026-10-15. Updated: 2026-10-24 (main integration review).

Status: Jamie explicitly accepted full resolved strength per permitted selected
recipient on 2026-10-15, preserving individual opposition, protection, and Effect
allocation. Jamie subsequently explicitly approved the count ladder provisionally:
one adds nothing, two through five add one band, then double the ceiling for
each further band. On 2026-10-17 Jamie accepted surplus expansion using 20% of
the original count band's ceiling per allocated extra Effect, combining the
allocation before rounding down and keeping the original reference fixed.
Existing area, range,
duration, action, and recovery rules retain their accepted status. Main verified
the explicit Combat Testing approvals and completed baseline/terminology
integration on 2026-10-24, at Jamie's direction. The count ladder remains
provisional; this review does not promote it to final calibration.

## Verified approval and integration record

Main read the actual user turns in Combat Testing
`01a12cf0-8b61-74e0-b8c2-6859de2c0847`:

- Strength application: "Agreed," turn `01a142af-8c87-74a2-b5b4-98594d692f80`,
  answering the explicit full-strength recommendation and approval block in
  `01a142a7-9c3c-7853-8263-993c5ccc2024`.
- Count ladder: explicit provisional approval,
  `01a142cf-e735-7933-86de-b79bb18b4d66`.
- Expansion: original ceiling-based proposal,
  `01a149cd-a9a3-7bc2-bbc3-34fa62eaf304`; arithmetic correction,
  `01a149ce-2594-7d02-b7b1-22cd9be77320`; agreement to the clarified fixed-reference
  and rounding procedure, `01a149cf-8dea-7252-a47f-c4579dbc1d1f`.

Integrated authority: [Selected-Target Expressions](../system/lens-system-baseline-draft-v0.1.md#selected-target-expressions)
and the matching entries in [terminology](../system/lens-terminology-quick-reference-v0.1.md).
The review found no conflict with existing area, aggregation, opposition, Scale,
Effect conservation, or recovery requirements. No app, character, price, award,
or historical test-output changes follow. Detailed direct-wound and other
separate combat candidates remain outside this package.

The provisional count ladder is mechanically workable within the existing
Difficulty curve. Strength application is now settled: each permitted recipient
faces the resolved strength, rather than a divided finite output budget. The
comparison below retains the alternative's tradeoff for reference. Precise
recipient selection remains valuable, particularly when targets are dispersed
or mixed with allies; final calibration remains a matter for actual playtesting.

## Consolidated selected-target procedure

Status: accepted working application with a provisionally accepted count ladder.

1. **Declare the manifestation and recipients.** Establish what the character
   does, whom the effect is intended to reach, its actual reach, any independent
   duration, and the result sought. The means must support the selected coverage
   and the relevant Access, targeting, and action requirements. One permitted
   manifestation can cover several recipients; recipient count does not grant
   extra independent attacks or unrelated outcomes. Actual-area manifestations
   retain their footprint and exposure rules. Do not invent an enclosing area
   or charge the same coverage through both area and recipient count.
2. **Assess the count component.** One recipient adds no count Difficulty;
   two through five add +1; six through ten +2; eleven through twenty +3;
   twenty-one through forty +4; forty-one through eighty +5. Continue doubling
   inclusive ceilings within the current combined-Difficulty horizon. Use the
   smallest covering band; its ceiling does not add undeclared recipients.
3. **Resolve the Expression.** Add the other distinct applicable challenge
   components and apply the Difficulty curve once, preserving precision until
   the final floor. Retain ordinary modifiers, Scale, actions, and special-roll
   handling. Do not add a duplicate generic D1 or force an automatic activity
   to require a roll. Success establishes the declared selected coverage; it
   grants neither an extra Effect award nor a separate per-recipient entry fee.
4. **Allocate any surplus expansion.** Let N be the declared recipient count,
   U its original band's upper limit (one for a single recipient), and E the
   extra Effects allocated to recipient expansion. The resulting count is
   N + floor(U x E / 5). Combine the allocation before rounding down once.
   Keep U fixed when the result crosses a band; growth does not compound.
   Add recipients to the actual declaration, not automatically to U. These
   Effects are spent once on coverage and cannot also supply strength.
   Additional recipients still require actual reach, Access, and supported
   targeting; expansion grants no extra independent action.
5. **Apply remaining resolved strength at each permitted recipient.** Each faces the
   declared resolved output, not a divided fraction of a shared pool. Preserve
   actual allocation and dependencies: an Effect committed to another purpose
   is not also available as damage or healing. This application does not grant
   new powers or bypass matching recovery or protection requirements.
6. **Resolve opposition within its scope and timing.** A personal response
   protects its recipient and does not consume another recipient's application.
   A genuinely whole-manifestation intervention may change dependent results
   within its actual scope. Preserve existing timing, feasible responses,
   ordinary action accounting, and any viable residual effects. Apply matching
   protection normally and once; being selected does not bypass it.
7. **Apply the actual consequences.** Use the existing damage, recovery,
   communication, protection, and other applicable procedures. A duration or
   recipient count does not by itself grant repeated harm, extra actions, or
   automatic access to a recipient whose actual circumstances prevent it.

Example: Expression 160, instantaneous use within 25 applicable range increments,
and five permitted recipients produces combined D2. Roll 30 against Final Rating
94 supplies seven Effects. If three recipients have personal cancellation of
zero, two, and four, their remaining matching output is seven, five, and three
before any separate matching mitigation. Their defenses do not alter one
another's results. A whole-effect intervention follows its actual timing and
dependencies rather than receiving automatic priority from this example.

## Accepted selected-target expansion

Accepted working rule, 2026-10-17: Jamie agreed to use 20% of the selected count band's upper
limit as the expansion reference, rounding down to whole added recipients.
Jamie corrected the initial arithmetic: 20% of the 2-5 band's ceiling of five
is exactly one, so each allocated extra Effect adds one recipient, not one
recipient per two Effects. The one-recipient reference requires five allocated
extra Effects for one added recipient; the 6-10 band adds two per Effect.
Higher ceilings twenty, forty, and eighty yield four, eight, and sixteen.
The subsequent explicit agreement accepts the clarified rate, whole-recipient
rounding, addition to the actual declared count, fixed original reference, and
one-use allocation. Main baseline/terminology integration was completed on
2026-10-24; the original decision dates and provisional calibration remain.

The accepted noncompounding formulation is:
added recipients = floor(original band ceiling x allocated extra Effects / 5),
added to the actual declared recipient count, not automatically to the ceiling.
Round after combining the Effects allocated within this resolution, so five
Effects at the one-recipient reference yield one whole recipient. Keep the
original reference fixed across expansion rather than moving to a larger
band when the result crosses a ceiling. Preserve one-use Effect allocation,
remaining strength, actual reach, and supported targeting. This band-ceiling
reference is specific to selected targets; existing area/distance growth still
uses the actual original declaration and is not changed by this discussion.

Examples: one declared recipient plus five allocated extra Effects reaches two;
three plus two allocated extra Effects reaches five; five plus two reaches seven
using the original ceiling of five throughout; six plus two reaches ten using
the original ceiling of ten. These are coverage counts, not extra strength.

This resolves the last named selected-target design decision in this comparison.
Declaration, provisional count grading, per-recipient strength, opposition, and
surplus expansion have passed main integration review and are ready for table
use. Final band calibration remains a playtest question. Beyond-D10 resolution is an existing system-wide boundary,
not a new selected-target rule to invent here. Ordinary ongoing-effect scope,
targeting, sustaining, and independent-Effect rules continue to govern their
actual circumstances; this acceptance grants no universal retargeting or
repeated-application permission.

## Narrative scope

Begin with the actual manifestation and its means. A directed psychic warning
can reach named allies; a permitted branching discharge can strike selected
opponents; an appropriate restorative effect can answer matching injuries in
several allies. Range establishes reach and the proposed subject component
establishes recipient coverage. No enclosing area is invented around them.

The ability must actually support its declared reach, recipients, and result.
Target count supplies neither missing Access nor extra ammunition, independent
attacks, actions, or unrelated outcomes. A physically spreading mist continues
to use its actual covered footprint and exposure. Selective exclusion from that
mist still requires actual permission. Psychic and physical effects can each
use either form where their manifestation supports it; neither label decides
the coverage method by itself. Do not charge the same coverage as both area and
subjects. Genuinely distinct demands retain their existing treatment.

## Provisional count bands

| Selected recipients | Added Difficulty |
| --- | ---: |
| 1 | 0 |
| 2–5 | 1 |
| 6–10 | 2 |
| 11–20 | 3 |
| 21–40 | 4 |
| 41–80 | 5 |

Further inclusive ceilings double within the supported combined-Difficulty
horizon. These are added components, not final Expression Difficulties. Add
distinct range, independent duration, and other applicable components, then
apply the Difficulty curve once and floor the Final Rating once. No generic
manifestation D1 is added. Initial declaration uses the smallest covering band.
Success covers the declared recipients; a band's upper limit does not introduce
undeclared targets. The accepted surplus expansion rule above governs allocated
growth beyond the initial declaration.

## Strength application

For a resolved strength of seven Effects and five permitted recipients:

| Model | Application before individual opposition | Implication |
| --- | --- | --- |
| Full strength at each recipient | Each faces seven matching Effects | Coverage broadens application of one resolved strength, as accepted area coverage does. |
| Shared finite budget | Seven total, for example 2/2/1/1/1 | Coverage supplies destinations among which output must be allocated. |

The accepted full-strength application does not award seven new uncommitted Effects for
each target. Apply the resolved output within its declared scope. Effects already
committed to another contribution cannot also become harm, healing, or extra
coverage. Different outcomes or individualized functions must satisfy existing
compound/independent-Effect rules rather than receiving permission from the
target count alone. How one finite-budget alternative allocates points under
unequal defenses would need explicit procedure if selected; this comparison
does not adopt an allocation timing rule for it.

Jamie accepted full resolved strength per permitted recipient following the
comparison. It preserves the existing area model's distinction between coverage
and strength and avoids adding a new output-splitting procedure. Its increased
total potential effect and ability to select recipients are real benefits,
balanced here by actual capability restrictions and the provisional Difficulty
cost. Final count bands and empirical balance are not established by this test.

## Assessment of the count bands

Accepted provisionally following strength acceptance: retain the existing
ladder for playtesting. One recipient adds
nothing; two through five add one band; six through ten add two; eleven through
twenty add three; then double inclusive ceilings. Jamie explicitly approved
this ladder after the tradeoff comparison.

The initial band lets a small group share a single added coverage cost. Each
subsequent band doubles the permitted count, giving a short progression players
can read without per-recipient arithmetic. Ordinary one-target use is unchanged.
All else equal, each additional band multiplies the pre-floor Rating by 0.6;
this is a substantial challenge increase, not a fixed subtraction of damage.

Two consequences accompany this accepted provisional choice. First, two and five
eligible recipients have the same count cost, encouraging use of available
coverage within a band. Second, the sixth or eleventh recipient raises the
Difficulty of the whole manifestation, potentially reducing output against all
recipients or changing success to failure. The existing boundary examples show
both effects. Keeping fewer recipients is therefore a meaningful declaration
choice. A smoother per-recipient scale would be a different candidate, not a
correction needed for this arithmetic to work.

The adopted area ladder's first ten covered units does not require a ten-person
selected-target band: covered area and recipient count measure different things.
Nor does choosing five prove an exact price for selectivity. The five-person
starting ceiling is a provisional design judgment whose practical value depends
on actual manifestations and table use, not an empirical conclusion from this
fixed-roll comparison. No further numerical sweep is needed merely to reconsider
these already-visible tradeoffs.

## Boundary examples

Fixture: pre-Difficulty Expression 160, permitted instantaneous manifestation,
reach within 25 applicable increments, no other challenge component, ordinary
roll 30. Values below precede personal defense and protection. This is one fixed
roll comparison, not average damage or a universal character build.

| Recipients | Combined Difficulty | Final Rating | Strength per recipient | Sum across recipients before opposition |
| --- | ---: | ---: | ---: | ---: |
| 1 | D1 | 156 | 13 | 13 |
| 2 | D2 | 94 | 7 | 14 |
| 5 | D2 | 94 | 7 | 35 |
| 6 | D3 | 56 | 3 | 18 |
| 10 | D3 | 56 | 3 | 30 |
| 11 | D4 | 33 | 1 | 11 |
| 20 | D4 | 33 | 1 | 20 |
| 21 | D5 | 20 | 0 | 0 |

Within one band, selecting more eligible recipients adds no numerical Difficulty.
Crossing 5/6 or 10/11 raises the Difficulty of the whole attempt and lowers its
resolved strength everywhere. A player can prefer fewer recipients for stronger
output. These discontinuities follow a stepped count ladder; the particular
sizes above remain a design choice. The sums measure potential application,
not a new transferable pool, permission to concentrate it on one target, or
proof of combat balance.

## Opposition and protection

With incoming strength seven, three feasible personal defenses cancelling zero,
two, and four leave seven, five, and three respectively. Improving the second
recipient's defense to seven changes only that recipient's remainder to zero.

A genuinely whole-manifestation intervention cancelling two before these
personal applications changes the incoming strength to five, leaving five,
three, and one after the original defenses. This requires actual whole-effect
scope and appropriate timing; calling a personal response a counter does not
grant it. If an intervention instead breaks a dependency, follow the actual
supported consequence rather than presuming every intervention is numerical.

A separate fixture with matching mitigation zero, one, and two after the original
personal defenses leaves seven, four, and one. These mitigation amounts are
arithmetic inputs, not equipment adoption or universal protection provisions.
Apply matching protection once under its actual scope. Preserve feasible
responses, ordinary actions, and whole-effect versus local dependencies.

## Combat and noncombat controls

Use Expression 160, five permitted recipients within 25 increments, and roll 30:

| Declared application | Independent duration | Combined Difficulty | Matching Effects |
| --- | --- | ---: | ---: |
| Direct assault | Instantaneous | D2 | 7 |
| One shared warning at a resolved quality | Instantaneous | D2 | 7 |
| Permitted matching temporary healing | Instantaneous | D2 | 7 |
| Defined protection | Six seconds | D3 | 3 |
| Defined communication | One minute | D4 | 1 |

The warning row concerns one common communication, not seven messages or free
compulsion of its recipients. A routine certain communication need not require
a roll; this is a fixture with actual uncertainty and the declared challenge.

Matching healing can apply its resolved removal capability to each eligible
recipient under the full-strength candidate; it does not let ordinary medicine
erase wounds instantly or waive injury-specific requirements. The accepted
stabilization/conversion/healing order remains. A seven-Effect result does not
convert asterisks and freely remove additional wounds. Actual protection must
define what those matching Effects provide; this table adopts no new generic
armor value or conversion rate. Independent duration is included only where
the declared effect actually supplies it, not for natural continuing consequences.

## Comparison with actual area

At the same range, Rating, duration, and roll, actual covered footprints of ten,
twenty, and forty area units yield D2/seven Effects, D3/three, and D4/one. Each
genuinely exposed target faces that resolved strength under the already accepted
area rule, regardless of how many occupants fit in the footprint.

Five selected recipients remain D2 under the candidate whether close together
or dispersed within the permitted reach. A distinct permitted manifestation
that actually covers forty area units is D4. The forty-unit footprint is a
declared comparison input, not a mandatory enclosing shape around those five
people. If Access supports a smaller real footprint, use that footprint instead.

Area can efficiently expose many crowded targets but may expose unwanted
occupants unless its means support exclusion. Selected coverage pays by number
and can address separated recipients. Thus target selection has value beyond
raw harm totals. The numerical comparison alone does not establish equal value
for every manifestation or justify charging both measurements for one coverage.

## Reproduction and limits

Run `lens-selected-target-coverage-test-v0.1.cjs` with Node. It writes
`lens-selected-target-coverage-results-v0.1.json` in this directory.

The reproduced grid uses Ratings 80/160/320/640; ranges 25/50/100/200/400;
durations 0/6/60/600/6000/28800 seconds; and recipient counts 1–80. Of 9,600
combinations, 6,084 are within D1–D10 and 3,516 exceed it. Those counts reproduce
the earlier report. Beyond-D10 cases are flagged and receive no computed Final
Rating or adopted resolution. This implementation passes 15,728 assertions;
the old reported 17,721 assertion count is not claimed as independently reproduced.

Independent fixed ceiling tables check component lookups, and an exact decimal
curve checks the rational formula with integer arithmetic. Boundary controls
reproduce five/D2/94/seven, six/D3/56/three, and eleven/D4/33/one. Additional
controls cover application assumptions, personal/whole-effect opposition,
matching mitigation, duration, and actual area. These checks verify the stated
arithmetic and model consequences; they cannot validate narrative permissions.
Natural 01/00, paid spending, repeated exposure, empirical lethality, and
surplus-recipient rounding are not modeled. No new rule is adopted by the pass.

Main integration verification, 2026-10-24: reran that original diagnostic in
memory, intercepting its result-file write; all 15,728 assertions passed without
overwriting the historical results. A separate 536 focused checks verified the
later accepted expansion examples, fixed band reference, combined flooring,
whole recipients, allocation conservation, and personal opposition/mitigation
examples. These are arithmetic checks, not expansion-balance evidence or a
change to special results, exposure, permissions, or Difficulty horizons.

## Sources and next decision

- [Queued proposal and authorization](../../NEXT_STEPS.md#queued-non-area-subject-coverage---2026-10-09).
- [Baseline challenge aggregation](../system/lens-system-baseline-draft-v0.1.md#combining-challenge-components).
- [Baseline range](../system/lens-system-baseline-draft-v0.1.md#distance-difficulty-progression),
  [area application](../system/lens-system-baseline-draft-v0.1.md#permitted-area-application),
  [area bands](../system/lens-system-baseline-draft-v0.1.md#area-difficulty-progression), and
  [duration](../system/lens-system-baseline-draft-v0.1.md#duration-time-reference).
- [Terminology](../system/lens-terminology-quick-reference-v0.1.md): Combined
  Difficulty and Permitted Area Application.
- [Accepted recovery procedure](lens-emergency-stabilization-d2-test-v0.1.md#table-procedure-recovery-stabilization-and-asterisk-conversion).

Strength per permitted selected recipient is accepted, and the count ladder is
accepted provisionally. Surplus-recipient expansion and whole-recipient rounding
are now accepted as working rules. Script/results capture the earlier
pre-acceptance test snapshot; their assumption-status wording is superseded by
these explicit decisions, while
their arithmetic remains unchanged. That earlier test did not include the later
expansion rule; it must not be cited as validation of expansion balance. The
subsequently authorized main review integrated baseline and terminology only,
with their local completion records. Character records, equipment, prices,
awards, app, and table-material production remain unchanged by this integration.
