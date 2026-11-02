# Carrying and Dedicated Lifting: Final Discussion Proposal

Date: 2026-09-24
Status: proportional model approved as provisional playtest rules, 2026-09-25.
Earlier alternative proposals below remain historical, not adopted.

## Adoption record, 2026-09-25

User approval: retain proportional encumbrance and the twenty-pound
Effect-Level conversion as provisional playtest rules. With Q = Might +
Strength, use 20Q pounds unencumbered, Q pounds per encumbrance level, 30Q
pounds fully engaged, and 30Q + 20 per allocated successful Effect Level
for a dedicated push. Preserve the carrying exemption from its own
encumbrance, existing independent impairment, removal by relieving the load,
and full engagement rather than unconsciousness at ten encumbrance levels.
The baseline and terminology contain the current rules. No app, existing
character, price, or award was changed.

Clarified after adoption: routine carrying requires no roll; D1 is the working
default for a straightforward, controlled dedicated push. Distinct demands use
existing rules without charging again for weight represented by required output.
Whole-box counting is now approved: total worn and carried weight, then use
max(0, floor((weight - 20Q) / Q)). This applies to the current proportional
model, not earlier fixed-box formulas. Non-human/extraordinary calibration
remains open; scene-specific sustaining/interruption follows existing rules.
No universal duration or new mass Difficulty ladder is adopted. Current arithmetic
checks are in `lens-proportional-carrying-test-v0.1.cjs`; the previous
`lens-carrying-final-proposal-test-v0.1.cjs` remains a historical test of the
unadopted 25-pound reference.

## Latest evaluation: proportional 400-to-600 relationship, 2026-09-25

User requested evaluating proportional encumbrance after identifying the
fixed-600 / fixed-box problem. Current candidate: Q = Might + Strength;
unencumbered B = 20Q pounds; fully engaged at 1.5B = 30Q; ten equal boxes
of Q pounds; successful pushed output above that endpoint adds 20 lb per
allocated Effect Level. This supersedes the all-20 fixed-box comparison as
the active evaluation, subsequently approved above. It does not restore the
assistant's 25-pound lifting reference. Here 1.5B is FULL engagement, not the
earlier midpoint of a B-to-2B range.

Counting completed boxes for the test gives encumbrance
`max(0, floor((total pounds - 20Q) / Q))`. Exact rational D1 calculations
give the following best nonspecial roll-02 results, with all other factors
neutral and no extraordinary or paid bonuses:

| Fixture | B | Per box | Fully engaged | Final D1 | Effect Levels | Pushed output |
| --- | --- | --- | --- | --- | --- | --- |
| A2/D2/Exert2, no further training | 80 lb | 4 lb | 120 lb | 4 | 1 | 140 lb / 64 kg |
| Farmer A6/D6/Exert6, no further training | 240 lb | 12 lb | 360 lb | 18 | 2 | 400 lb / 181 kg |
| Maximum foundation/general Exert | 400 lb | 20 lb | 600 lb | 39 | 4 | 680 lb / 308 kg |
| Full ordinary specialized stack | 400 lb | 20 lb | 600 lb | 313 | 32 | 1,240 lb / 562 kg |

The lower fixture's endpoint falls from the fixed-box model's 280 lb to
120 lb, while the upper reference stays 600 lb. All 65 legal A/D pairs were
checked for exact ten-box endpoints, step sizes, and nonincreasing encumbrance
when foundation rises at fixed carried weight. Calculator run: 52,975
assertions passed. These validate arithmetic, not fictional realism or table
balance. Earlier executable files test older candidates, not this revision.

Existing bands mean the farmer is at 75% other physical Function at 276 lb,
50% at 312 lb, 25% at 336 lb, and fully engaged at 360 lb. The first two
boxes retain 100%, as existing Load rules require; no new linear ten-percent
penalty. Actual additional weight is enough to calculate Load; don't track
the same source again as contextual Dissonance. The dedicated lifting effort
is exempt from its own encumbrance, not independent injury or exhaustion.
Unloading clears the encumbrance source only. Encumbrance ten means engagement,
not unconsciousness or injury. Exact maintenance duration is not newly fixed.

Evaluation: recommend this over fixed-pound boxes and the added 25-pound
lifting reference for provisional playtesting. It is monotonic, proportional,
and preserves the requested upper-end relationship without an absolute
600-pound endpoint for everyone. Remaining tradeoffs: generous base allowance
(240 lb for the farmer), staircase Function Bands, and flat twenty-pound
Effect output being a larger relative increase for weaker characters.
The last is the existing fixed output choice, not the former reversed box
problem. D1 remains the controlled test assumption, natural 01 can exceed
ordinary peaks, and partial-box convention still requires a decision.

## Current comparison: all twenties, 2026-09-25

The user questioned the added 25-pound lifting reference, requested a
15-pound-per-foundation-point comparison, then interrupted that direction
and requested 20 pounds per foundation point, 20 pounds per encumbrance box,
and 20 pounds per Effect Level. This is the current test. The earlier proposal
below is historical and was not adopted. Its executable companion continues
to test that earlier 25-pound proposal, not this new all-20 comparison.

Let Q = Might + Strength and B = 20Q pounds. Each completed 20 pounds above
B creates one encumbrance Load for the comparison; partial-box handling
remains a test convention rather than an adopted rule. Ten boxes therefore
occur at B + 200, NOT automatically at 2B. Five boxes occur at B + 100,
not automatically at 1.5B. Preserve existing Function Bands and the user's
full-engagement interpretation: ten encumbrance Load does not injure or
render the character unconscious, and the carrying effort is exempt from
its own encumbrance, not independent injury.

Pushed-output test: on success, B + 200 + 20 per allocated Effect Level.
Use the complete applicable Expression. No Exert multiplier on B and no
separate 25-pound reference. Failure grants no pushed increment. D1 remains
the controlled comparison assumption, not an adopted universal lifting rule.
The following peaks use roll 02, neutral context, matched Scale, no impairment,
and no extraordinary or paid bonuses. Natural 01 can exceed them.

| Fixture A/D/T/F/S/P | Unencumbered B | Five Load | Fully engaged | Final D1 | Best ordinary levels | Pushed output |
| --- | --- | --- | --- | --- | --- | --- |
| Lower foundation 2/2/2/0/0/0 | 80 lb | 180 lb | 280 lb | 4 | 1 | 300 lb / 136 kg |
| Farmer 6/6/6/0/0/0 | 240 lb | 340 lb | 440 lb | 18 | 2 | 480 lb / 218 kg |
| Maximum general Exert 10/10/10/0/0/0 | 400 lb | 500 lb | 600 lb | 39 | 4 | 680 lb / 308 kg |
| Full specialization 10/10/10/10/10/10 | 400 lb | 500 lb | 600 lb | 313 | 32 | 1,240 lb / 562 kg |

Farmer examples: 300 lb gives Load 3 / 75% other physical Function; 360 lb
gives Load 6 / 50%; 400 lb gives Load 8 / 25%; 440 lb gives Load 10 / full
engagement. Unloading removes this encumbrance only. Existing bands retain
their first-two-Load grace; no linear ten-percent-per-box rule is introduced.

Arithmetic validation: exact integer-rational D1 Ratings, three peak fixture
assertions, and encumbrance step/endpoint assertions over all 65 legal A/D
pairs: 783 checks passed in the calculator run. This is arithmetic validation,
not proof of balance. The tradeoff is much more generous normal carrying,
including 240 lb for the farmer, and a fixed 200-pound extra carrying range
even for low foundations. If everything below the endpoint is treated as
automatically manageable, the low-end fixture can carry nearly 280 lb before
full engagement. Do not conceal that implication by silently adding a new
lifting gate. No core rule or existing character record was changed.

## Historical 25-pound proposal

## Objective and fixed references

The user requested tests and one workable proposal rather than further
isolated synonym or arithmetic decisions. Preserve ten pounds per point of
Might + Strength for unencumbered carrying. Approximate benchmarks are 600 lb
for maximum natural foundation with general Exert training but no specialized
training, and 1,200 lb for full ordinary specialized development. These are
game calibration references, not athlete Rank assignments or a demand to
reproduce a record exactly. The earlier objection to a roughly 1,000-pound
fully specialized stationary lift was withdrawn.

The supporting executable is `lens-carrying-final-proposal-test-v0.1.cjs`.
Physical units here are pounds, with approximate kilograms for readability;
do not round metric displays and feed them back into the calculations.

## Recommended carrying model

Let Q = Might + Strength and B = 10Q pounds.

- B is the ordinary unencumbered carrying reference.
- The carrying range above B is divided into ten equal increments of Q pounds.
- Encumbrance Load = max(0, floor((total carried pounds - B) / Q)). Count full
  increments; ignore partial increments. This replaces fixed ten- or
  twenty-pound encumbrance boxes, not the baseline or Effect conversion.
- At 1.5B, five encumbrance Load is present. Existing bands give 75% other
  physical Function, not an invented 50% band.
- At 2B, ten encumbrance Load means full engagement with lifting or holding.
  It does not mean unconsciousness, damage, or failure of the lifting action.
- Above 2B, test a dedicated pushed lift; do not interpret the result as a
  mobile carrying allowance. At exactly 2B, a familiar supported hold need
  not acquire uncertainty just because the character is fully occupied.

Record encumbrance as one named, removable Condition. Use existing bands for
other affected physical Expressions and apply their Function to ordinary
movement allowance as part of this proposal. No duplicate contextual penalty
for the same weight. Existing bands retain their 0-2 Load grace; B is where
the additional-load allowance begins, not an invented immediate 10% penalty.
Do not penalize unrelated mental or social activity numerically merely for
being encumbered. Fictional incompatibility with an all-out lift remains.

Exempt lifting/holding the load from that load's own encumbrance contribution,
not from independent injury or exhaustion. Other relevant physical Conditions
still join the ledger and may impair other activity earlier. Their combination
does not convert the encumbrance source into injury or erase independent loss
of function. Unloading removes only the relieved encumbrance. Do not infer
automatic repeated effort rolls, injury, or indefinite endurance.

## Recommended dedicated lift

Precalculate a dedicated-lift reference L = 25Q pounds = 2.5B.
This is a NEW proposed calibration, not an existing entitlement or free lift.

For a successful dedicated effort:

`Maximum resolved load = L + 20 pounds x allocated Effect Levels`

All allocated Effect Levels count, including the success level. Do not impose
a separate success toll. Failed rolls grant no L and no pushed output. For a
declared load W above 2B, required output is
`max(1, ceil((W - L) / 20))` Effect Levels. A successful roll with insufficient
output does not lift the entire declared load. It can establish lesser output
only when that makes sense for the actual load; it does not split a solid gate.

Use the complete applicable Might + Strength / Exert / training Expression.
The recommendation removes the prior automatic multiplication of carrying
capacity by Exert: Exert now improves this rolled Expression, like other Tasks.
Do not multiply the weight reference by Exert again or invent Field ranks.

Proposed normal reference: D1 for a short, controlled, favorable maximum-effort
lift, with no other demands. Routine carrying is not a D1 test. Weight is
represented by required output, not charged again through an additional mass
Difficulty band. Assess distinct demands through the existing Difficulty and
context procedures without counting them twice. No mechanical duration,
overhead-lift conversion, or lifting-at-a-distance entitlement is supplied.
Extraordinary Access, Scale departures, and equipment remain their own rules;
the numeric calibration here concerns ordinary human-sized physical lifting.

L creates an intentional success step: the farmer's first successful pushed
output reaches 320 lb, not 241 lb. This keeps the arithmetic simple but means
loads from just above 240 through 320 require the same one Effect Level under
otherwise identical conditions. This is the principal tradeoff, not an
unnoticed gradual pound-by-pound probability curve. Do not introduce a new
roll engine to hide it.

## Comparison results

All comparisons hold D1, neutral context, matched Scale, no impairment, and
no HOLT, Aspect, equipment bonus, or paid boost. Best nonspecial roll is 02;
natural 01 is handled separately and can exceed these numbers.

| Output model | Max foundation + general Exert | Full ordinary specialized stack |
| --- | --- | --- |
| 2B + 20 per Effect Level | 480 lb / 218 kg | 1,040 lb / 472 kg |
| 2B + 25 per Effect Level | 500 lb / 227 kg | 1,200 lb / 544 kg |
| 2B + 50 per Effect Level | 600 lb / 272 kg | 2,000 lb / 907 kg |
| **2.5B + 20 per Effect Level** | **580 lb / 263 kg** | **1,140 lb / 517 kg** |
| 3B + 20 per Effect Level | 680 lb / 308 kg | 1,240 lb / 562 kg |

The recommended 2.5 is deliberately calibrated to the requested benchmarks.
It is not claimed to follow from physics. It retains the tested twenty-pound
Effect conversion and avoids making a single Effect worth fifty pounds.
Do not present the new 1,140 result as confirmation that an earlier 1,040
calculation was actually 1,140: the lifting reference has changed by 100 lb.

| Fixture | Unencumbered B | Fully engaged 2B | L (requires successful effort) | D1 Final | Best nonspecial output |
| --- | --- | --- | --- | --- | --- |
| Might 3 / Strength 3 / Exert 3 | 60 lb | 120 lb | 150 lb | 7 | 170 lb / 77 kg |
| Farmer 6 / 6 / 6 | 120 lb | 240 lb | 300 lb | 18 | 340 lb / 154 kg |
| Generalist 8 / 8 / 8 | 160 lb | 320 lb | 400 lb | 28 | 460 lb / 209 kg |
| Maximum foundation, Exert 0 | 200 lb | 400 lb | 500 lb | 19 | 540 lb / 245 kg |
| Maximum foundation, Exert 10 | 200 lb | 400 lb | 500 lb | 39 | 580 lb / 263 kg |
| All six ordinary ranks 10 | 200 lb | 400 lb | 500 lb | 313 | 1,140 lb / 517 kg |

At D1, the farmer has 18% chance of at least 320 lb and 8% of at least 340 lb.
Maximum foundation plus Exert 10 has 9% chance of at least 580 lb; 600 lb needs
a natural-01 outcome and has 0.98% chance. Full specialization reaches at least
1,140 lb on 3% of checks. Its ordinary roll 50 gives 27 levels and 1,040 lb.
These include the natural-01 continuation probabilities where stated, not a
new percentile procedure. Zero or very low Final Ratings remain poor at
pushed attempts; this proposal does not secretly retune that existing curve.

For the farmer, each box is 12 lb. Total loads 150, 180, 190, 220, and 240 lb
produce Load 2, 5, 5, 8, and 10. Other physical Function is 100%, 75%, 75%,
25%, and fully engaged respectively. The 240-pound engagement point does not
promise lifting a 340-pound gate without a roll. Conversely, a successful
340-pound gate lift does not permit walking around with it freely.

## Recommendation and authority boundary

Recommend this integrated model for provisional ordinary-weight playtesting:
10Q unencumbered, proportional encumbrance ending in full engagement at 20Q,
and a dedicated successful lift of 25Q plus 20 lb per Effect Level. Preprint
the references and per-box increment on the sheet so repeated play uses only
simple addition. No core file, app, character balance, or price changes follow
until the user approves the proposal. Timing and actual support remain
fiction-based; keep exceptional Scale calibration outside this ordinary test.
