# LENS / First Playable Packet

Version 0.1, revised 2026-11-08 | Current working-core playtest, not a final rulebook

## A Story at the Table

Two river-district residents have one closing window to retrieve flood records, help trapped workers, and decide who gets to control the evidence. The situation has pressure, not a prescribed solution. Talk, investigate, work together, or take a risk. Roll when the outcome is genuinely uncertain and consequential.

This packet is for one GM and two players, approximately 60-90 minutes. Use the two ordinary characters provided or equivalent approved characters. Bring percentile dice, pencils, and the accompanying draft character sheet. A map is optional; ordinary distance references remain available without one.

## What This Packet Does

- Uses the adopted additive Attribute + Derived foundation, Task / Field / Specialty / Precision, Access-only HOLTs, lasting Aspects, and Benefits and Drawbacks.
- Gives a runnable ordinary scenario, worked resolution examples, and a bounded procedure for collecting actual table feedback.
- Pairs with the refreshed v0.4 handwriting sheet and optional recovery reference. Earlier drafts remain available.
- Distinguishes adopted procedures, provisional playtest controls, illustrative scenario judgments, and unresolved values.

## Authority and Status

Authority: the current system baseline and terminology reference. This refresh includes the accepted working damage/recovery and selected-target procedures, plus direct injury provisionally adopted October 27 and integrated October 28. Its five-Effect price, placement order, and shared cancellation remain provisional. D1 survival/recovery, D2 stabilization, recipient-count bands, equipment, carrying, Accepted Consequences, and ordinary wound timing retain their working/provisional status. The tenfold Scale model is working; final target-unit Wound flooring is settled. Overwhelming defeat and its separate exchange prohibition were removed. This packet adds no mechanics or final calibration.

The scenario's people, equipment, stakes, and Difficulty assignments are new playtest fixtures. They are not universal valuations or a new Campaign Profile. The two characters demonstrate protected ordinary construction, not the only sensible allocation or a claim of encounter balance.

Unresolved matters are listed on the final page. The ordinary session avoids relying on indefinite duration, species prices, and extraordinary starting allowances. The starting spatial reference is one meter, adjusted by Scale. An optional extraordinary rehearsal is separate from character creation and its records.

## Reading Order

Players: read the Expression sequence, choose a character, and review immediate spending and consequences. GM: also read opposition, defeat, recovery, carrying, compound work, and the scenario. Use fixed-roll examples to check interpretation before collecting live results. Recovery rules are included here; the separate recovery reference is an optional table aid.

Use the v0.4 sheet for current play: damage boxes, separate status totals, a shared exchange marker, and a Condition/recovery ledger. Its filled Mara example is a staged desk rehearsal; begin the scenario from the clean character in section 10, with five points and no Conditions. Earlier sheets remain historical drafts. Printed rows are writing space, not character limits.

<!-- PAGE -->
# 1 / Assemble an Expression

## Begin with the Fiction

Say what the character does, by what means, to what target, and with what intended result. Identify necessary Access and the actual challenge. A Task's name does not exhaust its possible applications. Explain the contribution before selecting the applicable Derived Attribute and expertise.

Ordinary routine actions need no roll. No roll does not mean no time or required tools. Closed Access or an unmet Access Condition prevents an attempt; a high number cannot buy permission after the fact.

## Calculation for This Packet

The main scenario uses matched ordinary Scale, with no before-roll amplification. Scale defines magnitude units, not an automatic extra training factor. Equipment contributes only when recorded. The formula is for one contribution; section 8 averages complete capabilities for a two-component compound, not just Axis modifiers.

```text
Foundation = Attribute Rating + Derived Attribute Rank
Training = (1 + Task/10) x (1 + Field/10)
         x (1 + Specialty/10) x (1 + Precision/10)
Axis = 1 + applicable Axis Rank/10, or 1 without an Axis bonus
Aspect = 1 + one applicable Aspect Rank/10, or 1
Context = max(0, 1 + total Resonance - total Dissonance)
Difficulty = 0.98 x 0.6^(D - 1), for D >= 1
Final Rating = floor(Foundation x Training x Axis x Aspect
              x defined equipment factors x Function x Context
              x Difficulty
              / additional-action divisor)
```

Foundations remain parent-paired: the Attribute must be the Derived Attribute's original parent, which also caps its development. Task, Field, and Lens applicability remain flexible. Unranked training contributes x1, not a free Rank 1; an unranked Derived adds zero. Floor once at the end. Final Rating is not capped at 100 or 320.

## Context and Challenge

Assess otherwise undefined contextual benefits or interference in 0.10 increments. Add helpful contributions, subtract resisting contributions, and include neutral 1 once. Keep each source identifiable. Environmental circumstances produce one assessed environmental value, not that value plus its ingredients again.

Distinct challenge-component Difficulty bands add; apply the curve once to the total. For example, assessed components 2 and 1 make D3, not two separate multipliers. Do not automatically add a manifestation band merely because a roll occurs. An absent area or duration demand adds no component; it is not a D0 roll.

| Total D | Multiplier | Total D | Multiplier |
| --- | --- | --- | --- |
| 1 | 0.98 | 4 | 0.21168 |
| 2 | 0.588 | 5 | 0.127008 |
| 3 | 0.3528 | 6 | 0.0762048 |

Working titles: D1 Easy; D2 Familiar; D3 Standard; D4 Challenging; D5 Difficult; D6 Hard; D7 Very Hard; D8 Extreme; D9 Nearly Impossible; D10 Impossible. A title does not close Access or force a routine activity to roll.

Function and a Condition's separate Dissonance must not count the same pressure twice. One Aspect is independent of context; do not also award Resonance for that same identity contribution.

<!-- PAGE -->
# 2 / Roll and Read the Result

## Ordinary Rolls and Effects

For a permitted uncertain attempt, roll percentile dice. Initial 02-99 succeeds at or below Final Rating. Initial 99 is ordinary, not an automatic failure. Initial 01 succeeds; initial 00 fails. Complete any continuation and paid replacement before applying consequences.

```text
Signed Margin = Final Rating - completed rolled result
On success: Effect Levels = 1 + floor(max(0, Signed Margin) / 10)
On failure: successful Effect Levels = 0
```

A success by less than ten is still one Effect Level. Effect Levels measure successful output; an Effect is the actual result applied. Allocate each level once to a permitted, supported result. An attack's baseline success can supply impact: do not charge a separate arrival toll. A label such as delivery or area does not forbid another supported allocation of remaining Effect Levels.

## Initial 01: Successful Continuation

Roll again. Subtract that roll's distance from 100 from the initial 1. Continuation 01 subtracts 99 and continues again. Continuation 02-99 subtracts its distance from 100 and ends. Continuation 00 counts as 100, subtracts zero, and ends. No failure explosion begins inside this sequence.

Example: 01 followed by 06 gives 1 - 94 = -93. At Final 49, Margin is 142 and output is 15 Effects. At Final 0, 01 followed by 00 still succeeds with one baseline Effect despite Margin -1. Access must permit the attempt.

## Initial 00: Failure and Complication

Start at 100 and add a further percentile roll. A continuation 00 adds 100 and continues. A continuation 01-99 adds its value and ends. It does not become an automatic success inside this sequence.

Complication severity is the complete tens by which the cumulative failure result exceeds Final Rating: floor(max(0, cumulative result - Final Rating) / 10). It creates no successful output or automatic baseline complication.

Example: 00 followed by 50 gives 150. At Final 80, severity is 7; at Final 160, it remains a failure with severity 0. The actual complication must fit the fiction. Do not duplicate the harm already represented by an opponent's Effects.

## Immediate Spending from Existing Points

| Purchase | Timing and effect | Limit |
| --- | --- | --- |
| Boost: 1 point | Before rolling, add +0.20 Resonance. | One boost per Expression. |
| Reroll: 1 point | After the complete result, before consequences; replace the entire sequence. | One paid reroll per Expression. |
| Narrative help: 1 point | GM-agreed plausible, useful detail within existing permission. | No automatic extra numerical boost. |

A reroll retains the purchased boost and the same Expression, even if replacement is worse. New special continuations resolve normally. No repeated boost or paid reroll. Existing equipment or established facts do not cost points merely to use. Shared-currency spending reduces what remains for development.

<!-- PAGE -->
# 3 / Opposition and Consequences

## Opposed Output

Each participant assembles and resolves their own complete Expression. Neither participant's Rating is subtracted from the other's Rating. Determine successful Effects independently, then cancel matching opposed Effects.

```text
Offensive remainder = max(0, offensive Effects - defensive Effects)
Defensive surplus = max(0, defensive Effects - offensive Effects)
Potential defensive counter = min(1, defensive surplus)
```

Equal Effects cancel even when signed Margins differ. A failed defense supplies zero cancellation, not negative Effects that amplify the attack. A defensive surplus may produce at most one fictionally supported counter-effect in the exchange. It is not automatic retaliation, stored output, or a free attack; preserve its actual means, mitigation, and action accounting.

For comparative placement instead of output cancellation, success outranks failure; within the same outcome compare signed Margins. Equal outcome and Margin ties. The closer failed throw may win a comparison without hitting the target. An 01 need not win first place; 00 complications remain separate.

## Conditions and Function

Use one master Condition ledger. Record cause, levels, affected scope, and recovery or counter. Query that ledger for each Capacity; do not copy one Condition into several independent tracks and charge it repeatedly.

| Capacity | Governs | Ordinary playtest control |
| --- | --- | --- |
| Physical | Might and Mobility | 10 Condition Levels |
| Mental | Psyche and Influence | 10 Condition Levels |
| Framework | Leverage | 10 Condition Levels |

| Relevant Load | Function |
| --- | --- |
| 0-2 | 100% |
| 3-5 | 75% |
| 6-7 | 50% |
| 8-9 | 25% |
| 10+ | Loss or exhaustion of the affected function |

Each damage slash, X, or asterisk occupies one box. Damage occupancy plus relevant separately recorded statuses determines Load and Function; damage occupancy alone determines overflow. Ten relevant Load loses the affected Function; in a resolved struggle, defeat takes the Character out of that fight. It is not automatic death, unconsciousness, or permanent loss. An actual restriction can separately close Access. Ten levels of encumbrance mean full engagement with the load, not defeat or unconsciousness; see section 7.

Use sections 4-5 for incoming damage, the once-only exchange, defeat terms, outside return, and adopted recovery baselines. Function and a distinct specific restriction may both matter; do not count the same impairment twice.

## Social Agency

Establish the request and stakes, then resolve persuasion. On success, the player may comply or refuse while bearing a meaningful GM-adjudicated consequence fitting those stakes and Effects. The player controls behavior, not a discounted consequence. NPCs follow the same accountability. Ordinary persuasion is not unlimited control; deception does not make a falsehood objectively true.

<!-- PAGE -->
# 4 / Damage and Mortal Danger

## Separate Damage from Status

Accepted working Physical/Mental procedure. Each locus has ten damage boxes. Mark `/` for ordinary temporary damage, `X` for lasting injury, and `*` for mortal severity of an injury. Each mark occupies ONE box. Name each injury, its scope, and recovery in the Condition ledger. Exhausted, Restrained, and other non-damaging statuses stay separate: never turn them into wounds or erase them to make room.

```text
Damage occupancy = slashes + Xs + asterisks
Combined Load = damage occupancy + relevant status levels
Empty damage boxes S = 10 - damage occupancy
```

Combined Load determines Function and can exceed ten. Only damage occupancy determines damaging overflow. Framework retains its existing Condition accounting; this procedure does not give it a mortal-damage column.

## Resolve Ordinary Damage in Order

For ordinary damage alone, use these steps. For direct or mixed damage, use the next page instead, with ONE shared survival result for the whole application.

1. Finish opposition, matching protection, eligible replacement, and Scale comparison once. Let H be the surviving whole damage amount in target units. Do not apply armor or Scale again here.

2. Fill up to S empty Physical/Mental damage boxes with ordinary slashes. Only `max(0, H - S)` faces survival cancellation. For ordinary damage alone, no overflow means no extra roll.

3. Against overflow, make ONE provisional D1 survival Expression at full applicable capability: normally Might + Resilience or Psyche + Resolve, with genuinely applicable training and Lenses. A specific Mental Condition may support another appropriate parent-paired route. Damage-track Function loss does not reduce this roll. Each successful Effect cancels one overflow Effect, without removing the slashes just filled.

4. Spend each remaining overflow Effect once: change a slash to X; when no eligible slashes remain, change an X to `*`. New Xs may deepen during the same event. Do not roll again at a severity boundary. Check the permanent-removal endpoint immediately.

5. If the endpoint has not occurred, allow any supported unused Accepted Consequence before finalizing ordinary functional defeat. Preserve every inflicted X and asterisk. Then apply any affected mortal countdown and care procedure. Hit size supplies no separate cutoff or exchange prohibition.

## Mortal Countdown and Endpoint

Reaching ten injury Xs in ONE Physical or Mental column starts its five-round (15-second) countdown, even with no asterisks yet. Ten Xs split between columns do not trigger either clock. Each completed untreated interval changes one X in that column to an asterisk and starts the next. A running clock does not stop because an X deepened. Physical and Mental clocks are independent.

New damage adding mortal severity replaces the affected countdown with five fresh rounds, whether it was active or stabilized. Fully cancelled damage does not reset it. Do not stack a clock per injury. See section 5 for holding care, stabilization, conversion, and healing.

TEN COMBINED Physical/Mental asterisks immediately cause permanent removal from the story under the established fiction, including death where supported. No fresh countdown or unfinished treatment grants grace. Ordinary defeat is not this endpoint; Framework is excluded. Recovery or a later exchange cannot reverse it.

<!-- PAGE -->
# 4 continued / Direct and Mixed Injury

## One Application, One Shared Cancellation

Complete procedure provisionally adopted October 27. It applies to one permitted damaging application to ONE Physical or Mental column. Declare the actual injury and means; preserve Access, execution Difficulty, actions, and scope. No automatic Difficulty surcharge applies. An X alone grants no arbitrary disabling or lethal Condition.

1. Resolve opposition, matching protection, eligible replacement, and Scale comparison ONCE. Before survival cancellation, commit surviving whole target-unit Effects between ordinary and direct injury. Use each Effect once, within the declaration; do not change allocations afterward.

2. Fill empty damage boxes from the ordinary allocation. Only its excess is ordinary overflow. Direct Effects do not fill ordinary slashes.

3. Use at most ONE full-capability D1 survival Expression, with the preceding page's applicable routes and narrow Function exemption. Cancel ordinary overflow FIRST, then spend only unused cancellation against direct Effects, one for one. Do not cancel slashes just filled or reuse the whole result. With no overflow and fewer than five direct Effects, no survival roll is needed.

4. Resolve surviving ordinary overflow first: each Effect deepens a slash to X, otherwise X to asterisk. Then every full FIVE surviving direct Effects buys one placement below. Keep that price at every tier. Discard remainders: no fallback, reassignment, or banking.

| Current state for each direct purchase | Placement |
| --- | --- |
| An empty damage box remains | Empty box to X |
| No empty box; an eligible slash remains | Slash to X |
| No empty box or eligible slash; an X remains | X to asterisk |

5. Stop immediately at ten combined Physical/Mental asterisks, even during ordinary escalation or before further purchases. Otherwise finish ALL injury before any eligible shared exchange, then finalize ordinary defeat and apply mortal care. Preserve all inflicted lasting marks and separate statuses. No extra attack, target, locus, defense, protection, Scale conversion, or survival roll follows.

## Worked Allocations

All amounts are past protection and Scale; results precede any exchange.

- Eight slashes; ordinary four, direct seven, cancellation three: two ordinary fill and two overflow. Cancel both overflow, then one direct. Six direct remain: five deepen one slash; discard one. Result: nine slashes and one X.
- Six direct minus three cancellation leaves three: no mark, temporary fallback, or new-severity reset, even at ten Xs. Separately allocated ordinary damage still remains.
- Nine Xs and one empty box; direct ten, cancellation zero: buy the tenth X, then deepen one. Result: nine Xs and one asterisk. Each placement costs five.

Purchased injuries retain their actual lasting-recovery requirements. Ten Xs starts the column's countdown; new mortal severity resets it and care readiness. Suitable continuous care still holds natural deterioration; new injury alone is not an interruption. Failed purchases reset nothing. See section 5.

<!-- PAGE -->
# 4 continued / Consequences and Return

## One Shared Exchange per Continuous Struggle

The Character may accept one supported exchange at any time during the struggle, including before functional loss. During incoming harm, complete all ordinary and direct injury first. This allowance is shared across Physical, Mental, and Framework. Its cost is lasting Xs PLUS an agreed debilitating Condition with actual restrictions, recovery requirements, and approximate timing. Xs alone are not the price.

| Improvement in general Function | New Xs | Combined Load from lost Function |
| --- | --- | --- |
| 25 percentage points | 1 | 9 |
| 50 percentage points | 2 | 7 |
| 75 percentage points | 3 | 5 |

Remove only supported ordinary Load to reach the chosen combined total AFTER all lasting marks and unrelieved statuses are included. From ten ordinary levels and no Xs, remove two/five/eight levels and add one/two/three Xs. Existing or inflicted Xs and asterisks cannot be exchanged away. If lasting marks, new Xs, and unrelieved statuses exceed the required total, that tier is unavailable. The GM assesses the actual burden; numerical room does not guarantee a bargain. Declining adds no punitive Condition.

Early use improves current Function by the selected amount, using the destination band's highest occupied total. It cannot exceed 100% or promise a total incompatible with lasting marks. At eight ordinary levels (25%), a one-X exchange reaches seven combined (50%): six ordinary plus one X. Several Xs may represent one Condition. Apply Function once, with any genuinely distinct specific restriction; no second general penalty or extra Function ceiling.

## Worked Damage Accounting

Seven slashes plus Restrained 3 give Load ten. One further damaging Effect fills an eighth damage box, leaving Load eleven. Restraint stays 3; there is no overflow roll for that Effect. This does not reverse an already resolved defeat.

Eight slashes and H=5, with zero survival cancellation: two fill empty boxes, then three deepen slashes. Result: seven slashes and three Xs. A supported two-X exchange removes five slashes and adds two Xs: two slashes plus five Xs, Load seven and 50% Function. All five Xs keep their actual injuries and recovery. These are accounting fixtures, not automatic consequence offers.

## Defeat Has Actual Terms

The GM derives defeat terms from declared stakes and the actual result. Players may suggest equivalent alternatives, not insist on lesser losses. Lost position, capture, retreat, an opponent's escape, rejected support, or a lost arrangement are possibilities, not a compulsory bundle. No automatic extra injury or X is charged. Mental defeat does not itself compel belief or behavior; Framework defeat does not automatically destroy assets or contacts. Individual defeat does not defeat surviving allies.

## Outside Return

A defeated Character cannot bring themselves back into that fight through self-recovery or a later exchange. Appropriate outside intervention can address the actual Load-producing Condition, reduce relevant combined Load below ten, and restore usable Function. One matching level can suffice. Stabilization alone supplies no relief. Preserve actual means, time, actions, opposition, restrictions, and completed losses; add no second obstacle or healing toll. Return grants no extra action or exchange refresh. Rest, session breaks, and cosmetic scene changes do not reset the shared use within the same struggle.

<!-- PAGE -->
# 5 / Recovery at the Table

## Answer the Actual Cause

Identify the Condition, a matching method, necessary Access, and actual time. Routine recovery needs no roll. If uncertain, use provisional D1 for ordinary temporary or lasting recovery, with the acting Character's normal Function and context. The survival-roll exemption does not extend to treatment. A lengthy procedure does not become instantaneous because one roll resolves it.

Success supplies one matching recovery Effect Level plus one per complete ten points of positive Margin. One allocated removal Effect clears one eligible temporary level. Stabilization stops worsening; removal clears levels; conversion changes their state while conserving output; Access restoration answers the restriction. These functions do not automatically do each other's work.

| Condition | Current recovery guidance |
| --- | --- |
| Ordinary Exhausted, physical or mental | Ordinary human baseline: one matching level per completed suitable hour. Eight hours of full suitable rest clears all remaining matching ordinary exhaustion. No roll. |
| Ordinary Wounded slashes | Provisional baseline: one level per suitable recovery day (24 hours), without a roll when routine. Actual injury requirements remain. |
| Other Mental Conditions | Answer their cause. Verification may resolve Doubt from a lie; continuing interference needs its matching counter. No blanket daily rate. |
| Framework Load | Restore actual support, resource access, or arrangements. Time follows the work or applicable expiry; sleep does not restore supplies. |
| Lasting Xs and their Condition | Complete the defined recovery requirements. D1 success, when a test is needed, completes the declared treatment step; Xs clear only when that step and the actual requirements support removal. |

Suitable full rest is complete restorative rest appropriate to the Character, with necessary needs met and no continuing circumstances preventing recovery. Suitable wound recovery permits the injury's required care, rest, and protection. Profiles and applicable Lenses may establish departures. Passing calendar time alone is insufficient.

## Lasting Recovery and Function

Several Xs can represent one Condition. Surplus cannot bypass required care, time, or materials, and a successful treatment does not automatically clear a whole column. No universal per-X timer, compulsory X-to-slash stage, or automatic staged-removal schedule is established. Ordinary recovery failure does not inherit emergency care's worsening event.

Count remaining damage marks plus relevant statuses once to recalculate Function; Framework retains its own Condition accounting. An X is not extra per-box Dissonance. An actual specific restriction can remain even at 100% general Function. Recovery cannot undo a completed loss, grant self-return to the fight, or refresh the shared exchange.

## Worked Aftermath

Ten ordinary Exhausted: two suitable hours leave eight (25% Function); seven leave three (75%); completing full eight-hour rest clears the remainder. The final hour is full-rest completion, not limited to one removal.

Five Wounded slashes plus two lasting Xs: two suitable days leave three slashes plus two Xs (75% Function). Five days leave two Xs (100% general Function). The lasting injury's restriction still applies until its recovery is met. Five Mental Exhausted plus two Xs instead uses hourly exhaustion recovery; rest has not repaired the lasting impaired channel. Framework recovery must restore its actual support.

<!-- PAGE -->
# 5 continued / Emergency Care

## Hold, Then Optionally Stabilize

Use this accepted working procedure for Physical/Mental mortal danger with care that actually addresses the affected Condition. The columns have independent clocks and care requirements. Treating one does not automatically treat both. Ordinary assistance and temporary recovery do not inherit this five-round commitment.

1. Suitable continuous care holds the addressed deterioration without recurring checks. Preserve its actual attention, means, effort, actions, and circumstances; no universal fatigue schedule or maintenance tax is added.

2. After five rounds (15 seconds), the helper may attempt provisional D2 stabilization or keep holding. Waiting longer banks no checks. Use the completing helper's normal applicable Expression, Function, and context. Asterisk count alone does not raise D2.

3. One matching successful Effect stops that progression without continued holding care for it. Marks, other countdowns, Conditions, and resolved defeat remain. Stabilization restores no Function.

4. Failure releases exactly one held natural worsening: one X becomes an asterisk. Start a fresh five-round interval. Suitable care can hold further worsening, but another check needs five new rounds. No escalating Difficulty, bonus from failures, extra wound, or backlog of paused ticks is added.

5. Actual interruption releases the natural worsening immediately and starts the normal countdown. A continuous handoff preserves elapsed progress or readiness; the new helper uses their own means and capability.

6. New damage adding mortal severity applies normally and resets the treated column's readiness to five new rounds. Suitable continuous care still holds deterioration. This reset is not interruption and adds no automatic natural asterisk. If care also actually breaks, resolve that interruption separately. Stop immediately at ten combined asterisks.

Example: care starts at round 0; new severity at round 3 moves readiness to round 8. A continuous handoff at round 6 leaves two rounds. At round 8 the helper may check or keep holding. Failure releases one natural asterisk; continued suitable care permits another check from round 13. No interval grants survival past the endpoint.

## Convert Stabilized Asterisks, Then Heal

After stabilization, convert ALL asterisks in the addressed column to Xs by either route: qualifying recovery rest, normally one suitable 24-hour recovery day, automatically; OR successful completed suitable treatment at provisional D1. Preserve Profile/Lens departures. Treatment uses one test, not a second roll after successful healing.

Conversion frees no boxes and grants no extra wound removal from surplus. Seven Xs plus three asterisks become ten stable Xs; the stopped countdown does not restart. Failed conversion treatment leaves stabilized marks unchanged. Actual wound healing follows its own requirements, without an extra compulsory wait just for conversion or a mandatory X-to-slash stage.

Rapid healing follows the same order: stabilize active deterioration, convert asterisks, then heal wounds. Skip satisfied steps. Actual capabilities may compress time or support multiple steps through their scope and Effect allocation; there is no universal three-activation requirement. Conversion alone grants no healing or outside return.

The optional D5 last-ditch natural self-stabilization extension is OFF in this packet. Its unresolved same-instant terminal-event ordering is outside this session. No natural roll occurs at each deterioration event. Universal rest-interruption rules and setting-specific healing still require their own provisions.

<!-- PAGE -->
# 6 / Time, Movement, and Cooperation

## Current Ground-Movement Control

One ordinary action per round; a combat round is three shared seconds. One unit is approximately one meter, whether using hexes, squares, or no grid. Other movement forms and Profiles may differ.

The established working Initiative Base is `(Awareness Final Rating + Responsiveness Final Rating) / 2`. Subtract the opening percentile roll to obtain the Initiative Result; the opening order persists until Delay or the fiction changes it. The terminology reference records this formula as a working candidate, not a missing rule. Its remaining presentation and modifier questions are not settled by this extract.

| Allocation on ordinary clear ground | Allowance |
| --- | --- |
| Movement while acting | 6 units, no movement roll |
| Dedicate the action to movement | 12 units, no movement roll |
| Dedicated movement plus push | 12 + 1 unit per push Effect |
| Push while attacking | 6 + 1 unit per reduced push Effect; attack also reduced |

The working clear-ground push is D2. For push plus attack divide each complete Expression by two before final flooring. The attack retains its own Difficulty. Do not also charge the dedicated movement push as a second action. The six-unit accompanying allowance is shared across the round, not refreshed by another action. Do not multiply these base allowances by Movement Rank.

A failed push supplies no extra units, not automatic loss of base movement. Conditions or actual complications can still interfere. The scenario uses only one ordinary action or this expressly defined push-plus-attack case; it does not invent rules for other additional-action arrangements.

## Preparation and Delay

Preparation earns the actual advantage it establishes, assessed in context; no automatic bonus per action or universal three-round ceiling. It persists while its supporting facts remain. Consumption, disruption, or changed circumstances may reduce or end it; mere use or a scene change does not automatically do so.

A distinct setup uses ordinary action accounting. Delay relocates an available action and subsequent initiative; it does not bank actions or grant Resonance. A declared perceptible trigger can release a feasible held response before the unfinished activity completes. Apply its actual Effects, then resume what remains possible. Shared-trigger responses use existing initiative order; valid response-triggered interruptions remain possible. No additional action or new initiative roll is created.

## Shared Work

Declare the common result, each contribution, and dependencies. Each acting Source pays its action and resolves its complete contribution. Compatible earned Effects add toward a genuinely shared result. Do not add Final Ratings, average characters, make an extra team roll, or award free synergy.

Feasible coordinated execution distinguishes a combined assault from unrelated attacks at the same time; physical fusion and universal contributor success are not required. Opposition addresses the actual combined effect, contributing part, or maintaining relationship. Protection applies by effect application and its defined scope, not contributor count.

One surviving delivery Effect achieves the declared permitted delivery while its means remain. An attack whose travel is already part of its Expression does not require another delivery roll. A failed essential carrier can prevent dependent output; independently viable results remain. Remaining Effects may support impact, shape, or another outcome when the contribution's actual nature and Access support it. Count every allocation once.

<!-- PAGE -->
# 7 / Carrying and Dedicated Lifting

## Provisional Ordinary Human Reference

```text
Q = Might + Strength
Unencumbered = 20Q pounds
Encumbrance level = Q pounds above that allowance
Fully engaged = 30Q pounds
Dedicated pushed output = 30Q + 20 lb per allocated Effect Level
```

Total worn and carried weight first. Count completed increments only: `max(0, floor((weight - 20Q) / Q))`. Do not round each item or a fractional box upward. Rounding does not raise the 30Q reference or remove the need to push above it. Routine carrying requires no roll.

Record encumbrance once. Existing Function Bands affect other relevant physical activity and movement, not unrelated Mental or Leverage work. Do not also charge numerical Dissonance for the same burden. Setting down or transferring weight removes that source, not injury or exhaustion.

## Fully Engaged Is Not Unconscious

At ten encumbrance levels, the Character is committed to lifting or holding, without movement or another incompatible activity. The lifting/holding Expression excludes encumbrance from THAT SAME load. Independent injury, exhaustion, and opposition still apply. There is no feedback penalty making the load harder to hold because holding it caused encumbrance.

For a dedicated push, D1 is the working default when straightforward and controlled. Distinct handling challenges can change Difficulty or context. Weight is the output requirement; do not also charge it through a mass-to-Difficulty ladder. Exert and applicable training improve the Expression, not the weight references a second time.

Include the baseline successful Effect Level when allocating 20 lb (about 9 kg) per level above 30Q. Failure gives no extra output. Success with insufficient output does not lift the full declared weight; an indivisible object is not automatically partly lifted. Holding scope, duration, and interruption follow the fiction, not a new maintenance tax.

## Mara's Reference and Push

Mara has Might 6 + Strength 5, so Q11: 220 lb (about 100 kg) unencumbered, 11 lb (5 kg) per level, and 330 lb (150 kg) fully engaged. At 253 lb she has three levels and 75% other physical Function; 286 lb gives six and 50%; 308 lb gives eight and 25%. At 330 lb she is fully engaged.

A separate controlled push fixture gives her genuinely applicable raw capability 67.32, neutral context, no Aspect, and D1. Final 65 and roll 28 produce Margin 37 and four Effect Levels. Allocating all four to weight gives 410 lb (about 186 kg). That can meet a 400 lb (181 kg) declared load, but not 420 lb (191 kg). The capacity ceiling shown is this roll's output, not a universal personal maximum.

Mechanical aids must genuinely enable the selected expertise; this example does not establish a hoist's rated capacity or mechanical advantage. Other body forms, aids, extraordinary means, and Scale calibration remain unresolved. Do not impose these pound references on them without a Profile decision.

<!-- PAGE -->
# 7 continued / Equipment and Scale

## Five Examples for Provisional Table Testing

Accepted for provisional table testing, 2026-10-14. All stated functions are Scale 1. Weights are fixtures; no acquisition prices are assigned. These examples are not a universal catalogue or automatic equipment grants to Mara and Ilen.

| Item | Defined provision | Weight |
| --- | --- | --- |
| Compact one-handed blade | x1.10 applicable attack; edge/thrust at actual reach; leaves one hand free. | 2 lb |
| Two-handed reach weapon | x1.30 applicable attack; thrust/strike at actual reach; both hands and space for actual motion. | 7 lb |
| Light protective suit | Passive mitigation 1 matching Effect at covered torso portions. | 10 lb |
| Heavier rigid torso protection | Passive mitigation 2 matching Effects at the same torso portions. | 40 lb |
| Hand-held shield | x1.20 applicable active block; available hand, feasible path, time, and Access. No passive mitigation. | 6 lb |

Both armor examples answer matching mechanical blunt, edge, or thrust contact. They exclude uncovered portions, internal poison, heat, electricity, and mental influence. An uncovered portion does not make a hit automatic or easier. Actual targeting and exposure govern. The reach weapon's thrust need not require sweeping clearance; its tested two-handed use cannot receive the hand-held shield bonus while both hands are committed.

Include applicable equipment factors once before rolling. Cancel matching defense Effects, then subtract matching armor at covered portions. Armor still protects after a failed defense. Four attack Effects minus one block Effect minus heavier mitigation 2 leave one incoming Wound; a failed block leaves two. One or two surviving matching S1 Effects are fully stopped by heavier armor; three leave one. Stronger output can penetrate. No free retaliation, extra reaction, new action charge, or free equipment switch follows.

One genuinely reinforced matching effect meets protection once. Separate hits meet it separately; shared timing or a teamwork label alone does not merge them. Preserve each protection's actual scope and limits.

## Compare Scale Once

Working magnitude scope is 1-50, with higher extensions available. Each step multiplies the comparable unit by ten: starting unit x 10^(Scale - 1). The ordinary metric fixtures start at one meter for length and one square meter for area; tenfold area does not mean tenfold radius. This does not add a before-roll x1.6 bonus or change ordinary movement.

Compare matching impact, active opposition, and mitigation in one common denomination. Preserve full precision through subtraction, convert the remainder once into target units, then floor final Wounds. A remainder of 0.73 target units gives zero; 0.73 Scale-2 units against Scale 1 gives 7.3, floored to seven. No banked fractions or minimum-one harm. A matching block fixture does not establish magnitude weighting for every dodge.

Those whole target-unit Wounds supply section 4's ordinary/direct allocation budget, not automatic lasting Xs. Do not apply armor or Scale again during injury accounting.

## Count All Carried Weight

For Q10, blade + light armor + shield totals 18 lb; the heavier version totals 48 lb. Both are below the 200 lb allowance. Count all other carried items too. A shield still weighs 6 lb when it cannot provide a block bonus. No universal armor speed or stealth penalty is assigned. When extra weight creates no burden and other provisions are equal, heavier armor is numerically superior; actual play must assess coverage, hands, reach, and carrying tradeoffs.

<!-- PAGE -->
# 8 / One Compound or Several Contributors?

## One Source, Two Required Components

Use the adopted full-Expression mean, not the old Axis-only mean. Build each complete capability contribution from its own parent-paired foundation, applicable training, Axis, and other applicable factors BEFORE the combined attempt's Difficulty, context, and Function.

```text
Compound capability = (capability A + capability B) / 2
Function = lowest Function among genuinely required Capacities
Final = floor(compound capability x Function
              x combined Difficulty multiplier x combined context
              x other applicable established factors, counted once)
```

Assess distinct challenge components for the one declared attempt and apply the Difficulty curve once. Apply one contextual multiplier and the required Function once after the mean. Retain full precision until the final floor. Do not use two already-adjusted Final Ratings, multiply Function penalties, or count shared factors before and after the mean.

Both functions need Access and distinct work. An Open unranked Axis contributes x1 within its component; Closed Access or missing means cannot be averaged away. Scale is not averaged. A single manifestation uses its ordinary construction without adding an unrelated component to raise its mean.

Resolve once for one shared Effect-Level budget. Producing two functions does not give each a full copy of the output. The successful damaging manifestation can apply its baseline impact; there is no generic extra delivery toll. Allocate further levels to supported harm, Conditions, control, or other results. Whether a complex non-harm result needs more output remains case-specific, not a new universal price.

## Controlled Example

Two permitted capability contributions are 80 and 40: their mean is 60. If the actual compound needs Physical Function 75% and Mental Function 50%, use 50% once. At D1 and neutral context, Final is floor(60 x 0.50 x 0.98) = 29. A roll of 18 produces two Effect Levels, not two for each component. If only unimpaired Mental capability were required, unrelated Physical injury would not reduce it.

## Several Acting Sources

Each contributor commits its action and rolls its complete Expression separately. Compatible earned Effect Levels can add toward genuinely shared output; four plus three supply seven, with no extra baseline. Do not average their Ratings or add a mandatory coordination roll.

Declare each contribution and dependency. Narratively supported surplus is not locked to its initial purpose, but every level is allocated once. Failed essential delivery can prevent dependent output; viable independent results remain. Defenses address what they can actually oppose, spending each cancellation level once. Protection follows the actual application and its scope, not contributor count. Coordinated execution, not timing alone, distinguishes a combined assault from separate attacks.

Unequal-Scale compounds, three-or-more-component single-Source formulas, and unresolved non-harm output requirements are not settled by the two-component rule. Do not invent them to complete this fixture.

<!-- PAGE -->
# 8 continued / Reach, Area, and Time

## Declare the Actual Scope

Use the smallest whole band covering the initial declaration; upper bounds are inclusive. A ceiling grants neither unused distance, extra area, nor a longer lifetime. Add distinct challenge components and apply the Difficulty curve once. No generic manifestation D1 surcharge is added. Routine certain activity remains automatic. An absent component does not create a D0 roll.

| Added band | Distance ceiling in applicable increments | Covered-area ceiling |
| --- | --- | --- |
| 1 | 25 | 10 |
| 2 | 50 | 20 |
| 3 | 100 | 40 |
| 4 | 200 | 80 |
| 5 | 400 | 160 |
| 6 | 800 | 320 |
| 7 | 1,600 | 640 |
| 8 | 3,200 | 1,280 |
| 9 | 6,400 | 2,560 |
| 10 | 12,800 | 5,120 |

The ordinary one-unit/single-target reference adds no area component. Expanded area measures covered footprint, not radius or target count. Shapes follow the manifestation: lines, waves, and patches need no ring. At least half a hex covered means that hex is affected; determine footprint first. The starting spatial reference is one meter, adjusted by Scale. Profile/Lens increments and actual reach still govern; the lookup grants no equipment range or Access.

Finite independent duration uses ceilings of six seconds / +1, one minute / +2, ten minutes / +3, one hour forty minutes / +4, and sixteen hours forty minutes / +5, continuing tenfold. Instantaneous adds no duration component. Profiles/Lenses retain their defined time increments across scenes; the ordinary six-second increment does not change three-second combat rounds. Beyond-D10 combined resolution remains unresolved.

## Apply the Declared Result

Success establishes a permitted area's declared footprint without an entry Effect fee or extra success award. Resolved strength applies to each actually exposed target, with their feasible personal opposition and matching protection. One target's personal defense does not reduce another's application. A whole-effect intervention changes only what its actual scope and timing can reach. Coverage grants no free selective exclusion, missing permission, or extra delivery roll.

Natural continuation follows supporting facts. Substantial active sustaining uses normal actions. A persistent hazard applies again only when continuing or renewed exposure actually supports a new application; duration alone gives no automatic per-round harm or retargeting permission.

## Surplus Uses the Original Declaration

For distance, covered area, or duration, each additional allocated Effect adds 20% of that ORIGINAL declared quantity: original x (1 + 0.20 x allocated Effects). Growth does not compound or use the band's ceiling, and it is not recosted afterward. Two allocated Effects give 1.4 times the quantity; five double it. Preserve the successful manifestation and remaining strength, counting each allocation once. Actual means, Access, reach, sustaining, and duration requirements still apply. Selected-recipient expansion uses a different reference on the next page.

<!-- PAGE -->
# 8 continued / Selected Recipients

## One Permitted Manifestation, Several Recipients

Full remaining strength per recipient is accepted working procedure; count bands are provisional. Surplus count expansion and rounding are accepted working rules. Declare the manifestation, recipients, actual reach, independent duration if any, and intended result. A shared warning, branching attack, or restorative effect needs actual means and Access. Count grants no ammunition, unrelated outcomes, or extra independent attacks or actions.

An actual spreading area retains footprint and exposure rules. Do not invent an area around selected recipients or charge the same coverage as both area and count. Physical or psychic form alone does not decide the coverage method.

| Declared recipients N | Added count Difficulty | Original ceiling U |
| --- | --- | --- |
| 1 | 0 | 1 |
| 2-5 | +1 | 5 |
| 6-10 | +2 | 10 |
| 11-20 | +3 | 20 |
| 21-40 | +4 | 40 |
| 41-80 | +5 | 80 |

Continue doubling inclusive ceilings within the current combined-Difficulty horizon. Add distinct range, duration, and other actual demands, then apply the curve once. One recipient's zero count component does not establish D0 or force routine activity to roll. Success establishes the actual declared count, not the ceiling, with no per-recipient entry fee or extra Effect award.

Apply remaining resolved strength to each permitted recipient, not a divided fraction of one shared pool. Personal opposition protects its own recipient; whole-manifestation intervention affects dependent results only within its scope and timing. Preserve matching protection, Scale, actions, dependencies, and each outcome's actual damage or recovery procedure. This is one output applied within its authorized scope, not a new uncommitted Effect pool per recipient.

## Expand Count with Allocated Surplus

```text
N = actual declared recipients
U = ORIGINAL count band's ceiling (1 for a single recipient)
E = additional Effect Levels allocated to recipient expansion
Resulting count = N + floor(U x E / 5)
```

Combine the allocated Effects before flooring once. Keep U fixed across band crossings; growth does not compound or recost the declaration. Add to N, not automatically to U. One plus five allocated Effects reaches two; three plus two reaches five; five plus two reaches seven; six plus two reaches ten. Expansion Effects cannot also provide strength. Added recipients still need actual reach, Access, and supported targeting.

## Worked Application

A fixture has pre-Difficulty 160, instantaneous use within 25 range increments, five permitted recipients, matched Scale, and no other challenge components. Combined D2 gives floor(160 x 0.588) = 94. Roll 30 gives seven Effects. With no expansion, each recipient faces strength seven; personal cancellation of zero/two/four leaves seven/five/three before matching mitigation. Those defenses do not reduce anyone else's application.

Alternatively, allocate two Effects to expansion: five + floor(5 x 2 / 5) = seven recipients, each facing strength five before opposition and protection. No extra baseline, repeated application, or universal retargeting follows. This is an accounting fixture, not a character grant.

<!-- PAGE -->
# 9 / Build or Check a Character

## Protected Ordinary Starting Reference

| Allocation | Construction meaning |
| --- | --- |
| 25 total Attribute ranks | Five required Rank-1 bases plus 20 purchased ranks: 1,200 protected points. |
| 50 Derived ranks | One global allocation; each D <= parent A. No free first rank: 1,000 protected points. |
| 750 Training points | Task / Field cost 10 per rank; Specialty / Precision cost 5. |
| 125 ordinary flexible points | Eligible ordinary development and approved benefits; not automatically HOLT funding. |

The priced base is 3,075, not a spend-anywhere pool. Additional purchases from flexible funds may raise Attribute or Derived totals beyond 25 or 50. Core ranks stop at 10; this is not a Final Rating or Scale ceiling.

Current flat advancement prices: Attribute 60; Derived 20; Task 10; Field 10; Specialty 5; Precision 5. Specialty and Precision require an applicable parent Field but are not capped by its rank. Precision may exist without an intervening Specialty. Neither expertise nor a rank purchase creates extraordinary permission.

Task is practiced activity; Field is portable knowledge or expertise; Specialty and Precision narrow that expertise. Catalogues remain open. The historical Anchor Skill list is not the current mandatory purchase list. Use the Task map as an illustrative working reference, not ownership of Tasks by Derived Attributes.

## Permission, Identity, and Compensation

HOLDs describe stable packages or identity provisions; do not assume a universal species benefit or price. HOLT Access costs 20 once and has no parent Rank. Each Axis rank costs 20; an Open Axis at Rank 0 may permit an action without a numerical bonus. Record Open / Condition / Closed Access and actual thematic limits. Profile eligibility and extraordinary starting funding must be defined separately.

Negotiated HOLT limitation reductions use ten-percent bands on the affected purchases. Record burden, scope, actual payments, and later buyoff credit. Full or partial easing must make narrative sense and pays the applicable difference, crediting prior payments. Do not refund prior spending for a later setback or count a burden twice.

Optional creation Aspects: up to two Rank-1 Aspects plus four Rank-0 potentials, as separate selections without a point price. One applicable Aspect contributes independently; growth is story-awarded, not purchased or automatically triggered by a declaration. New Access and Rank 1 may emerge together when justified. Printed slots are not a lifetime cap.

Benefits provide defined provisions, not separate benefit ranks. Drawbacks may provide up to 40 total actual starting compensation, not an automatic grant or count limit. Record actual credited burden and any prior buyoff, including attribution where the ceiling reduced an award. Catalogue prices are provisional; species balancing is deferred.

Finalize protected Training as spent or lost. Unrestricted remainder may carry into play; do not convert protected funds. An additional justified ordinary language costs 1 unrestricted point, grants fluency rather than expertise ranks, and does not charge again for existing free grants. Background Rank is not a language count.

<!-- PAGE -->
# 10 / Mara Vale, Rigging Foreman

## Role and Commitments

Mara knows the lifting machinery at the river archive and refuses to abandon its workers. Developed Aspect: Nobody Left Beneath the Load, Rank 1. Potential: A Name Worth Trusting, Rank 0. These are applicability prompts, not automatic bonuses or required behavior.

| Attribute | Rating | Derived ranks in the order printed |
| --- | --- | --- |
| Might | 6 | Strength 5; Toughness 1; Resistance 1; Vigor 1; Resilience 1 |
| Mobility | 5 | Movement 2; Maneuverability 2; Stability 2; Coordination 5; Responsiveness 2 |
| Psyche | 5 | Cognition 5; Learning 2; Awareness 5; Insight 0; Resolve 2 |
| Influence | 5 | Presence 2; Projection 0; Connection 1; Manipulation 1; Control 2 |
| Leverage | 5 | Assets 5; Network 2; Authority 2; Reputation 1; Background 0 |

## Training

Tasks: Exert 7; Move 5; Block 5; Observation 5; Repair 5; Persuade 5.

Fields: Mechanics 5; Athletics 5; Seamanship 5; Medicine 5; Commerce 5.

Specialties: Rigging 6 (Mechanics); Load Handling 6 (Athletics); Dock Work 6 (Seamanship); First Aid 6 (Medicine); Bargaining 6 (Commerce).

Precision: Chain Hoists 5 (Mechanics); Bandaging 5 (Medicine). Precision has a Field parent and requires its actual narrow application, not merely any use of that Field.

## Funding and Provisions

Protected construction before flexible spending: A totals 25, D totals 50; six Tasks at 5 cost 300, five Fields at 5 cost 250, five Specialties at 6 cost 150, two Precision entries at 5 cost 50. Training total: 750.

Flexible spending: Might 5 to 6 = 60; Toughness 0 to 1 = 20; Resistance 0 to 1 = 20; Exert 5 to 7 = 20. Spent 120; carry 5 unrestricted points. Final totals A26 / D52. No drawback compensation, purchased benefit, HOLT, or Axis. No existing user character is changed.

Scenario provisions: ordinary work clothes, a utility tool, line and rigging tools, and access to the archive's chain hoist. The fixture grants their ordinary function, not a price, numerical bonus, or resistance rating. Ordinary local language is a free established fact. Physical / Mental / Framework Capacity: 10 each; begin with no Conditions.

## Useful Routes, Not Exclusive Pairings

Work the jammed hoist while guiding the gate: Might 6 + Strength 5, Exert 7, Mechanics 5, Rigging 6, Chain Hoists 5. Raw 67.32; D2 Final 39. If rescuing trapped workers genuinely invokes the Aspect, raw 74.052 and D2 Final 43. Neutral Function, context, equipment factors, and Scale are assumed. This is controlled handling through the hoist, not a bare-handed weight allowance.

Repair the hoist through mechanical analysis: Psyche 5 + Cognition 5, Repair 5, Mechanics 5, Rigging 6, Chain Hoists 5 = raw 54; D1 Final 52. Other approaches may use different capabilities; the fiction decides.

<!-- PAGE -->
# 11 / Ilen Reed, District Advocate

## Role and Commitments

Ilen knows how public records and frightened people change an argument. Developed Aspect: The Unheard Deserve a Voice, Rank 1. Potential: No Truth Without Its Cost, Rank 0. Neither is permission to force a decision or an automatic award trigger.

| Attribute | Rating | Derived ranks in the order printed |
| --- | --- | --- |
| Might | 5 | Strength 1; Toughness 1; Resistance 1; Vigor 0; Resilience 2 |
| Mobility | 5 | Movement 1; Maneuverability 2; Stability 1; Coordination 0; Responsiveness 2 |
| Psyche | 6 | Cognition 2; Learning 5; Awareness 5; Insight 5; Resolve 2 |
| Influence | 5 | Presence 2; Projection 2; Connection 5; Manipulation 2; Control 2 |
| Leverage | 5 | Assets 1; Network 5; Authority 0; Reputation 1; Background 2 |

## Training

Tasks: Persuade 7; Convey 5; Observation 5; Research 5; Inference 5; Dodge 5.

Fields: Civic Affairs 5; Medicine 5; History 5; Emotion 5; Survival 5.

Specialties: Public Testimony 6 (Civic Affairs); Records 6 (Civic Affairs); First Aid 6 (Medicine); De-escalation 6 (Emotion); Urban Hazards 6 (Survival).

Precision: Petition Letters 5 (Civic Affairs); Bandaging 5 (Medicine). A petition-letter Precision does not automatically improve an improvised spoken appeal.

## Funding and Provisions

Protected construction before flexible spending: A totals 25, D totals 50; six Tasks at 5 cost 300, five Fields at 5 cost 250, five Specialties at 6 cost 150, two Precision entries at 5 cost 50. Training total: 750.

Flexible spending: Psyche 5 to 6 = 60; Strength 0 to 1 = 20; Toughness 0 to 1 = 20; Persuade 5 to 7 = 20. Spent 120; carry 5 unrestricted points. Final totals A26 / D52. No drawback compensation, purchased benefit, HOLT, or Axis.

Scenario provisions: ordinary travel clothes, a utility tool, a writing / records kit, and a first-aid pouch. These supply ordinary function with no invented equipment multiplier or valuation. Ordinary local language and familiarity with the archive are established free facts. Physical / Mental / Framework Capacity: 10 each; begin with no Conditions.

## Useful Routes, Not Exclusive Pairings

Appeal through a meaningful relationship: Influence 5 + Connection 5, Persuade 7, Civic Affairs 5, Public Testimony 6, no Precision = raw 40.8; D1 Final 39. When the Aspect genuinely applies, raw 44.88 and Final 43.

Understand the archive records: Psyche 6 + Learning 5, Research 5, Civic Affairs 5, Records 6 = raw 39.6; D1 Final 38. A clue plainly in view needs no automatic roll merely because Research is ranked. Unlisted training is Rank 0; permitted ordinary attempts remain possible.

<!-- PAGE -->
# 12 / Run the River Archive

## Setup: 5-10 Minutes

Confirm the two roles, ordinary provisions, and the worksheet's starting Conditions and five carried points each. Explain that the scenario tests core use, not optimized combat. Ask for one desired outcome and one line the character will not casually cross. No acting performance is required.

The archive stands above a rising river. A jammed hoist has pinned a service gate. Two workers are trapped beyond it. The district's flood-inspection ledger is inside; its contents could expose negligence. The custodian fears blame if the ledger leaves. The party can rescue, negotiate, repair, secure evidence, or devise another plausible plan.

All distances needed for the main scene are local and measured directly: an eight-unit clear approach to the gate, a nearby hoist, and a short accessible records counter. The distance ladder does not require a roll for routine movement. Let the fiction establish time pressure, not a hidden mandatory combat countdown.

## Beat One: What Is Actually Wrong? 10-15 Minutes

Give obvious information freely: workers are audible; the chain is twisted; the custodian is protecting the records. Ask what the characters inspect or ask. A genuinely uncertain diagnosis or consequential records search can use D1 as this scenario's GM assessment. It is not a universal Difficulty for either Task.

Let success provide the declared useful answer. Additional Effects may support details, speed where appropriate, or another supported result, without duplicating one Effect. Record a question that the table could answer without rolling.

## Beat Two: Open the Gate, Save the Evidence. 20-30 Minutes

Operating the jammed hoist while guiding the gate is D2 for this fixture's binding mechanism and controlled handling, not a mass-to-Difficulty price. Safe release of the twisted chain after access to the mechanism is established is D1. The hoist is rated for this gate; routine mechanical capacity is an established fixture fact, not a universal equipment bonus. If someone instead supports the weight directly, declare the actual load and use section 7's output procedure. Do not charge the same weight through Difficulty too. Announce failure stakes: the gate remains down and time advances; failure alone is not automatically injury.

The existing hoist may enable Mara's narrow expertise. Ilen can help directly at their own applicable ratings, improve circumstances through a distinct action, or deal with the custodian. Only genuine shared work pools compatible earned Effects. Do not award a team bonus simply for standing nearby.

For a contested appeal, the custodian's ordinary Resolve + Withstand route has raw 36 and D1 Final 35: Psyche 5, Resolve 5, Withstand 5, Civic Affairs 5, Records Procedure 6. This is a scoped NPC fixture, not a full starting build. The request and what refusal would cost must be explicit. A resolved social consequence must fit that request; refusal is not immunity.

## Beat Three: A Choice, Not a Boss Fight. 10-15 Minutes

Once the records or workers are accessible, reveal a rescue route that endangers the original ledger. Invite a real choice: protect originals, make a usable copy, trust the custodian, or prioritize the people. Follow the solution. Do not require an attack merely to exercise combat rules.

If physical opposition naturally occurs, use the opposition rehearsal in section 13 first, or resolve the actual conflict with the same independent-Effects procedure. Use the declared stakes for defeat. An Accepted Consequence allows continuing; it does not itself end the encounter. End when the immediate stakes are settled, including withdrawal or defeat. Do not prolong play solely to generate test rolls.

Afterward, identify each actual remaining Condition and its recovery, mark whether the shared exchange was used, and record lasting requirements before closing the scene. Use section 5 rather than clearing every track because the encounter ended.

<!-- PAGE -->
# 13 / Worked Checks and Optional Rehearsal

These fixed rolls teach the procedure; do not substitute them for or count them as live-play evidence. All factors are neutral except those stated.

## One Complete Ordinary Check

Mara uses the hoist to rescue workers: raw 67.32 x Aspect 1.1 x D2 0.588 = 43.542576, floored to 43. A roll of 28 yields Margin 15, two Effects. A paid boost adds +0.20 to otherwise neutral context: 52.2510912, floored to 52. The same 28 yields Margin 24, three Effects.

If Physical Load is 3, Function becomes 0.75: with the boost, Final is 39, not 52 with a second penalty for the same Condition. Spend one point for the boost from the existing five; do not backdate that purchase after seeing 28. A later paid reroll would cost another point, keep the boost, and replace the whole result.

## Opposition without a New Combat Subsystem

Use two scoped training fixtures, not additions to the characters: attack raw 54, D1 Final 52; defense raw 36, D1 Final 35. Both use A5 + D5, T5, F5, S6; the attack also has applicable P5. All required ordinary means exist.

Attack 24 gives Margin 28 and three Effects. Defense 21 gives Margin 14 and two. One offensive Effect remains. For this rehearsal the declared outcome is one level of Off Balance per surviving impact Effect; protection supplies no extra mitigation. Record that Condition only if this is actual play, with the physical pressure and a fictional recovery method agreed before resolution.

Reverse the dice example: attack 49 gives one Effect; defense 02 gives four. All attack output cancels; three surplus defensive Effects permit at most one supported counter-effect, not three damage. If the defense cannot actually create a counter, it merely succeeds at defense. Attack 31 and defense 14 each yield three Effects: cancellation is complete despite their different Ratings.

## Optional Extraordinary Rehearsal: Separate Test Record

After the ordinary scene, use a non-character fixture with A5 + D5, T5, F5, S5, P5. Raw ordinary value is 50.625. Give this fixture explicitly Open thematic Access for one coherent manifestation and Axis 5; no Aspect. Raw becomes 75.9375. At D2 Final is 44. Acquisition plus five Axis ranks would cost 120 eligible points without discounts; this fixture is not a free provision or a debit to the ordinary characters.

Distance ceilings are 25/D1, 50/D2, 100/D3, 200/D4, then double through 12,800/D10. Use the smallest covering band, including its upper bound. Preserve Profile/Lens increments; meters serve ordinary comparisons. Add distinct components, not another generic D1. Actual reach and Access still apply.

Area ceilings are 10/+1, 20/+2, 40/+3, 80/+4, then double; the ordinary one-unit target adds none. The starting spatial reference is one meter, adjusted by Scale. Ordinary duration uses six seconds per increment, with Profile/Lens departures preserved; combat rounds remain three seconds. With three Effects, two allocated to extension yield 1.4 times the original quantity, leaving one for supported output. Five extra Effects double it. Footprints need not be rings; resolved surplus is not recosted against the initial lookup.

An attack's travel need not be rolled separately. A successful area declaration establishes the declared footprint without an extra area-entry cost. Its resolved strength applies to each actually exposed target with individual opposition and protection. These procedures do not supply missing permission or universal thresholds.

<!-- PAGE -->
# 14 / Close the Session

## A Short Feedback Record

Record at most six representative actual resolutions. For damage/recovery, note occupancy, separate statuses, exchange use, care timing, and return. For direct injury, include committed ordinary/direct allocations, shared cancellation, placements, and discarded remainder. For selected coverage/equipment, include recipients/expansion, defense scope, coverage, hands, and total carried burden. Do not force test situations. Include intention, applicable layers, Difficulty components, context, Function, raw/Final Ratings, dice, Effects, opposition, allocations, and outcome. Time one or two assemblies.

Ask each player for: one choice the system supported; one moment they could not tell what to do; one time a number felt inconsistent with the fiction. Ask the GM what required a lookup or unsupported assumption. Separate an unclear explanation, an incorrect calculation, an unresolved value, and a disliked but correctly applied rule.

Check whether low output came from the character's route, missing expertise, penalties, or combined Difficulty before proposing a mathematical fix. Two characters and one session cannot establish balance, progression speed, or the value of a Benefit catalogue.

## Awards and Development

| Category | Points | Recipient |
| --- | --- | --- |
| Participation | 10 | Each participating player |
| Progress | 0 / 3 / 5 | Participating group |
| Discovery | 0 / 3 / 5 | Participating group |
| Character Expression | 0 / 3 / 5 | Individual |
| Narrative Engagement | 0 / 3 / 5 | Individual |

Discretionary awards mean not demonstrated / meaningful / exceptional. Exceptional replaces meaningful. Give a concrete reason; do not credit the same contribution twice by renaming it. Quiet choices count. These awards do not grade acting, airtime, morality, or compliance with the GM's intended story.

The card spans 10-30; Participation plus three meaningful categories is 19, not a guaranteed award. Record immediate spending separately. Closing unrestricted points equal opening funds plus actual awards and other credited points minus actual spending. Record benefits already received in the story separately, not as duplicate spendable points.

Eligible development uses flat prices and the core Rank-10 ceiling. Prefer application between scenes, chapters, or stories when narratively appropriate, not a change to a scene merely because a session ended. Optional training requirements are at GM discretion, not mandatory core gates.

Aspects develop through GM recognition of relevant characterization, including unsuccessful or quiet choices. A tracker is a memory aid, not an acting score or an automatic eight-event rank award. No purchased temporary Aspect enhancement is included.

Optional milestones recommend 12.5 additional points. This short session does not automatically earn one; recipient details and absent-player handling remain unresolved. Do not use an arbitrary award total to conceal those open decisions.

## First Decision after Actual Play

Choose one demonstrated obstacle to smooth play and its evidence: revise the packet's explanation, supply a needed Profile value, or propose a specific rule test. If no obstacle appears, run a second session with different characters or opposition before changing the engine. Do not reopen the entire catalogue because a useful Task overlapped another.

<!-- PAGE -->
# 15 / Open Values and Extension Boundaries

## Record a Test Assumption, Not a New Core Rule

| Topic | Current boundary | Packet handling |
| --- | --- | --- |
| Spatial scope | Section 8: adopted distance/area ladders, footprint and half-hex rules. | Profile/Lens units and actual means remain; no ring or radius-doubling rule. |
| Duration / persistence | Ordinary increment six seconds; ceilings tenfold; instantaneous adds none. | Preserve Profile/Lens departures and sustaining. Time rounding and indefinite duration remain open. |
| Surplus scope | Area/distance/time: 20% of original declaration per extra Effect. | Noncompounding; no universal growth ceiling or automatic repeated harm. |
| Scale / equipment | Working tenfold Scale 1-50; target-unit Wound flooring settled. Five-item set provisional. | No automatic x1.6 bonus, universal catalogue, prices, or final classifications. |
| Movement | Ordinary ground control 6 / 12 units and stated D2 push. | Flight and vehicle baselines are not inferred. |
| Damage / recovery | Accepted working sequence; direct/mixed injury provisionally adopted October 27. | Five-Effect price, placement, cancellation priority, D1/D2, and wound timing provisional; no Framework mortality or per-X schedule. |
| Selected recipients | Full strength and original-ceiling expansion accepted; count ladder provisional. | No duplicate area charge or beyond-D10 procedure. |
| Carrying | Provisional proportional model and same-load exemption. | Other forms, aids, and exceptional Scale calibration remain open. |
| Starting provisions | Benefits framework adopted; catalogue prices provisional. | Species balancing deferred; no universal HOLT grant or fixture award. |

Rank 10 is the core ceiling; higher ranks are deferred to an optional expansion. Three-or-more-component single-Source and unequal-Scale compounds, non-harm valuations, extreme limitation discounts, legacy conversion, and deferred Aspect extensions remain open. The two-component full-Expression mean is adopted. Separate called-shot/power-attack candidates remain unadopted; overwhelming defeat is removed.

## Companion Artifacts and Source Trail

Table set, printable v0.4 sheets, recovery aid, and decision links: `docs/playtest/README.md`. The staged Mara example is a reference, not the scenario's starting state. Earlier sheets are retained.

Authority: `docs/system/lens-system-baseline-draft-v0.1.md` and `docs/system/lens-terminology-quick-reference-v0.1.md`. Damage/recovery: `docs/tests/lens-emergency-stabilization-d2-test-v0.1.md`, current accepted sections and October 24 correction. Direct injury: `docs/tests/lens-direct-wound-purchase-test-v0.1.md`, Complete procedure provisionally adopted October 27. Selected targets: `docs/tests/lens-selected-target-coverage-test-v0.1.md`. Equipment: `docs/tests/lens-equipment-protection-table-card-2026-10-14-v0.1.md`.

Scale results: `docs/handoffs/lens-scale-complete-results-2026-10-11-v0.1.md`. Its three-second area-travel comparison is not ordinary movement. Historical proposals do not override later decisions. Tasks remain an open catalogue; no app implementation or character migration follows from this packet.
