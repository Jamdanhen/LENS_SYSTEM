# LENS System Project Guidance

## Crucible Registry Inheritance

This project is organized by the Crucible Registry.

Before acting, check the applicable project guidance and use the Crucible
Ecosystem Operating Standards as inherited default behavior unless this local
project guidance explicitly overrides or specializes them.

Inherited defaults include:

- work from meaningful decision point to meaningful decision point
- do not create micro-approval loops
- continue through safe implied work inside an approved lane
- stop only at real decision, authority, source-modification, or safety
  boundaries
- provide a concrete next action or real pause boundary in closeouts
- when user approval or direction is needed, provide short, separate,
  copyable `ADD TO CHAT` blocks; each block must contain one action only and
  must include the expected output
- when the user asks for a generated artifact or content output, provide the
  artifact itself in the appropriate readable or copyable format, not an `ADD
  TO CHAT` approval block
- keep project substance inside the owning project
- preserve local project authority and local overrides
- treat the C drive as the default source of truth for durable project files
  until another source of truth is explicitly identified; treat OneDrive,
  sync folders, mirrors, and interface folders as copies only
- when the user says `establish waypoint` or `create a waypoint`, follow the
  Registry Project Waypoint Synchronization Rule, including current Registry
  guidance review, inherited-guidance refresh, local state review, commit, push
  to GitHub when connected, alignment confirmation, and notation of any
  intentionally unfinished work
- protect user files from unapproved move, rename, delete, merge, overwrite,
  cleanup, or restructure operations

Local project guidance controls when it is more specific.

## OpenAI API Opportunity Review

When a requested feature could benefit from the OpenAI API, explain the
practical benefit, estimate its cost against Jamie's monthly API credits,
and flag it before implementation. Do not create work merely to consume credits.

Apply this to concrete requested features and active project needs, not
speculative work or a standing search for ways to spend credits. Check current
benefit eligibility, remaining credits when available, and current official
pricing at the time of the proposal. Do not assume a fixed allowance, continued
eligibility, or that an app subscription includes API usage. If account details
are unavailable, say so and make the estimate conditional rather than inventing
a balance. State usage assumptions and distinguish estimated gross cost from
any verified eligible credit coverage.

This is an opportunity-identification and explanation rule only. It does not
authorize API activation, spending, purchase of credits, credential changes,
data transmission, or API implementation. Obtain explicit approval for the
proposed implementation and cost boundary before proceeding. Preserve local
authority, privacy requirements, and overrides.

## Main Organization Task

Adopted by Jamie on 2026-10-12; main-task designation updated by Jamie on
2026-10-25. **LENS MAIN** (task `01a1762e-aaf6-7792-86f4-d4daa10b31c4`) is
the LENS organization, integration, and master-document task. The earlier main
discussion, task `019f0219-7b92-7163-91e5-12178d2a6007`, remains a source of
historical decisions; verify their current status against written records and
explicit user decisions.

As subject discussions arise, use focused tasks named **LENS – [Subject]**,
with uppercase `LENS`. Reuse a suitable existing subject task when available;
create new subject tasks as needed for a concrete discussion. LENS MAIN
coordinates their questions and returned results. Detailed rule development
belongs in those focused tasks, which retain their assigned design and testing
roles.

Applied by Jamie's approval on 2026-10-26: the five existing subject tasks are
now **LENS – Rules Testing**, **LENS – Combat Testing**,
**LENS – Equipment and Protection**, **LENS – HOLTs**, and **LENS – App**.
The new **LENS – Playtest Materials** task
(`01a1794c-1ba3-73d3-9a54-9073bd5f6789`) carries the approved packet,
recovery-reference, sheet, and PDF refresh assignment. Current task IDs and
the assignment boundary are recorded in `NEXT_STEPS.md`, Applied Subject-Task
Layout - 2026-10-26. LENS MAIN retains manuscript ownership and integration;
the renames preserve the existing conversations and their decision histories.

The main task must:

- organize and collect focused-task results, quantifying their implications
  where useful and checking their viability against the rest of LENS
- verify explicit user acceptance and the exact status of each returned decision
  before integrating it; a test or recommendation is not adoption
- maintain the authoritative baseline, terminology, and final table-use documents
  coherently, preserving unresolved questions and accepted provisional status
- route individual rule questions to a suitable existing task in this project,
  or recommend creation of a focused task when none fits, rather than restarting
  a long rule-design conversation here
- provide a concise question note naming the destination, question, governing
  sources, accepted constraints, and expected returned output; obtain applicable
  user authorization before creating or messaging a task
- assess returned work for integration, identify specific conflicts or decisions
  needing Jamie's judgment, and return further detailed investigation to its
  focused task rather than silently resolving or adopting it here.

Use written sources and explicit decisions as authority, not this task's long
conversation history alone. Preserve existing project authority and document
paths; this role change does not authorize file restructuring, app changes,
automatic adoption, or cross-project propagation. No new reporting process or
recurring audit is required merely because this role has been established.

## Mandatory Rule-Source Check Before Answering

Adopted by Jamie on 2026-10-03. Applies to every agent working on LENS,
including delegated work and ongoing conversational development.

Before each substantive answer about existing or proposed LENS rules:

1. Read the relevant current passages in the system baseline and terminology
   reference. Check the applicable proposal, adoption record, and later user
   decisions or corrections where needed to establish status. Read enough of
   the surrounding procedure and dependencies to evaluate the actual system,
   not an isolated sentence. Memory, summaries, and this guidance's state digest
   are finding aids, not substitutes for checking the governing sources.
2. Establish each material rule's status: adopted; accepted as provisional or
   working; proposed/tested but not adopted; explicitly rejected; deferred; or
   superseded. Not adopted does NOT mean rejected. A successful test, an assistant
   recommendation, or approval to run a test is not approval to adopt its rule.
3. Begin the substantive answer with a concise rule-status statement and source
   references identifying what has and has not been accepted. Label any new
   recommendation as a proposal, not an existing rule. Keep this scoped to the
   question; do not dump unrelated decision history into every answer.
4. Evaluate using the accepted rules together, preserving their scope and
   exceptions. Do not reopen a settled decision or invent a missing subsystem
   because an existing rule was overlooked. Identify the specific sourced
   conflict before recommending a change to an accepted rule.
5. If sources conflict or status cannot be verified, say so explicitly. A later
   explicit user decision governs older text; identify the stale text rather
   than asking the user to approve the same decision again. If the conflict
   cannot be resolved from evidence, do not guess or present a conclusion that
   depends on an unverified premise.

Supply applicable source references and decision statuses in delegated rule
work, and verify the returned analysis against them before presenting it.
Keep checks targeted to the active question to avoid unnecessary token use.
This rule does not authorize broad audits, new tracking documents, cross-project
propagation, or changes to game rules. Checking sources is the agent's work;
do not shift it to the user or require the user to reorganize files first.

## Shared Operational Folders And Continuation

For authorized shared work, keep routine staff inputs and outputs easy to find
in their established formats. Keep notes, sources, validation, maintenance and
recovery material in private project storage. If dependencies require support
files beside the package, group them in `_Internal Support - Do Not Edit`.
Labels provide no privacy. Preserve actual permissions, dependencies and file
conventions. This guidance grants no permission to reorganize unrelated files,
change access or contact anyone.

In action mode, when several useful paths exist at a decision, offer separate
copyable `ADD TO CHAT` blocks, each with one action and its expected output.
Apply local overrides. Follow the Registry waypoint rule at
`C:\CRUCIBLE_REGISTRY\PROJECT_WAYPOINT_SYNCHRONIZATION_RULE.MD`.

## Sparky Delegation - Included-Allocation Helper

For bounded routine work inside an already-approved project lane, consider the
shared Spark helper when delegation is likely to save main-task usage or time
after handoff and review costs. Prefer a direct calculator or script when simpler.
Do not delegate ordinary conversation or create work to consume spare allocation.

Before dispatch, read the current rule and verified worker route at
`C:\CRUCIBLE_REGISTRY\SPARKY_DELEGATION_RULE.MD`.
Explicitly select `gpt-5.3-codex-spark`, confirm included allocation remains,
verify the worker identity and working directory, and do not interrupt a busy job.
If the route, tools, or allocation cannot be verified, report the limitation;
do not silently substitute a model, buy credits, use paid APIs, or redeem resets.

Send a unique job ID, requesting project, minimum inputs, permitted reads/writes,
expected output, validation checks, and stopping condition. Shared jobs default
to supplied-input, read-only assistance. File-changing work needs an explicitly
authorized project-scoped assignment and suitable execution context.
Delegation does not expand permissions or authorize onward delegation.

Keep project substance, decisions, terminology, and local overrides with the
owning project. Do not import another job's history as authority or turn Registry
hosting into permission to read or modify other projects. The requester must
retrieve, match, and validate the result. Completion without a visible result
is not success; follow the rule's bounded retrieval fallback, never blind retries.

## Project Boundary

This project owns the reusable LENS System authority.

LENS owns:

- system-neutral LENS engine doctrine
- narrative architecture
- expression system rules
- game mechanics
- Scale, Difficulty, Classification, Resonance, and Dissonance design
- LENS-specific tests, modules, settings, and implementation notes

LENS does not own:

- MOTU TTRPG source material
- MOTU setting lore, factions, artifacts, names, or licensed-adjacent material
- REflections source material
- Comics / Around Here creative canon
- generic Crucible Registry governance

MOTU material may inform LENS only when explicitly extracted, neutralized, or
adopted into LENS authority files.

## Project Authority

This project lives at:

```text
C:\LENS-System
```

This folder is the source of truth for LENS until another source of truth is
explicitly identified.

GitHub repository:

```text
https://github.com/Jamdanhen/LENS_SYSTEM
```

OneDrive, sync folders, mirrors, and interface folders are copies only unless
the user explicitly makes one of them the source of truth.

## Current Waypoints

Current waypoint files live in:

```text
C:\LENS-System\waypoints
```

Known waypoints:

- `lens-project-independence-waypoint-v0.1.md`
- `lens-current-development-waypoint-v0.1.md`
- `lens-current-development-waypoint-v0.2.md`
- `lens-current-development-waypoint-v0.3.md`
- `lens-current-development-waypoint-v0.4.md`
- `lens-current-development-waypoint-v0.5.md`
- `lens-current-development-waypoint-v0.6.md`
- `lens-current-development-waypoint-v0.7.md`

When the user says `establish waypoint` or `create a waypoint`, follow the
Crucible Registry Project Waypoint Synchronization Rule and do not stop at local
file creation if GitHub is connected.

For this project, a waypoint is not complete until:

- current Registry guidance has been checked
- the local Registry inheritance block is current or refreshed
- changed LENS files are reviewed
- meaningful completed changes are committed
- committed changes are pushed to `origin/main`
- any intentionally unfinished work is named

## Current Development State

Reconciled by user direction, 2026-10-11: the Scale results are now integrated
into the baseline and terminology at their actual working status. Main scope
1-50; each comparable magnitude unit grows tenfold per step; higher extensions
remain available. Final damage conversion/rounding is settled: preserve precision
through comparison, convert once into target units, then floor Wounds. Do not
reopen fractional-Wound handling or introduce banked fractions. Existing matching
mitigation retains amount, Scale, scope, and limits; no armor catalogue is adopted.
The packet's area-based travel comparison crosses the circular end-to-end area
span every three seconds, without a giant physical field or added volume budget.
It does not change ordinary movement or the six-second duration increment.
Bounded maximum fixtures use 01 followed by 02, not repeated-01 chains; the core
continuation rule itself is unchanged. The old x1.6 before-roll model is retained
research, not an automatic second benefit. Its integration, classification bands,
warp/drive placements, and called-shot/increased-damage candidates remain distinct
unadopted questions. The star and planetary region is the accepted working Star
System benchmark; rounded reference sizes are fixtures. Full source packet:
`docs/handoffs/lens-scale-complete-results-2026-10-11-v0.1.md`.

Revised and adopted 2026-10-08: the ordinary Profile duration increment is six
seconds, superseding the earlier three-second choice. Combat rounds remain
three seconds. Retain tenfold duration ceilings, existing
initial lookup, no duration component for instantaneous effects, 20% surplus
extension, and defined Profile/Lens departures. Do not reopen the ordinary
starting increment as unresolved or impose it universally on other Profiles.

Adopted 2026-10-08: working distance ceilings are 25, 50, 100, 200, 400, 800,
1,600, 3,200, 6,400, and 12,800 applicable increments for D1-D10. Use inclusive
upper bounds and the smallest covering band for the initial declaration.
Preserve Profile/Lens units, actual reach, Access, existing aggregation, and
20% noncompounding surplus extension. Meter-based tests do not make meters
universal or adopt a beyond-D10 procedure. The record-shot and random-trial
checks are supporting illustrations, not empirical accuracy calibration.
See baseline Distance Difficulty Progression and the range test decision trail.
No app, character, equipment-price, or award changes follow.

Adopted 2026-10-08: expanded-area Difficulty starts at ten covered area units
for +1, then doubles (20/+2, 40/+3, 80/+4, and onward). The ordinary one-unit
target adds no area component. Preserve covered-footprint measurement, supported
shapes without a ring requirement, exact inclusive upper bounds, and 20% surplus
growth from the original declaration. User clarified the starting spatial
reference is one meter, adjusted by Scale; do not reopen that as unresolved.
The area adoption itself does not adopt distance thresholds or radius doubling. See baseline Area
Difficulty Progression and the terminology reference. No app changes follow.

Adopted 2026-10-04: **Move** is the Task name formerly called Traverse /
Traversing. Preserve the same Task scope, ranks, costs, and factors. Movement
remains the Derived Attribute under Mobility; do not rename it or merge it with
Move. Navigate remains distinct; the October 19 working Task package places
piloting under Operate. Legacy names are aliases for the same
Task, not duplicate purchases. See
`docs/design/lens-move-task-rename-adoption-v0.1.md`. This naming change does not
adopt movement values or the separate resilience/lethality candidates.

Current system reference:

```text
C:\LENS-System\docs\system\lens-system-baseline-draft-v0.1.md
```

Current terminology is in `docs/system/lens-terminology-quick-reference-v0.1.md`.
The earlier v0.2 working reference retains historical content where superseded.
The 2026-09-13 adoption record is
`docs/design/lens-core-three-package-adoption-v0.1.md`: additive Attribute plus
Derived, Access-only HOLTs, and Participation 10 with discretionary 0/3/5.
The 2026-09-15 pricing revision is
`docs/design/lens-uniform-holt-pricing-adoption-v0.1.md`: HOLT Access costs 20
once and each Axis rank costs 20, with negotiated ten-percent limitation
reductions applied once to affected purchases. This supersedes 40/15 pricing
and acquisition-only 25/50/75 discounts. Eligible full and partial buyoff pays
the difference on affected purchases already held, crediting prior payments;
full removal and every partial easing each require narrative justification.
Narratively justified replacement costs nothing for equivalent burden on the
same purchases; lighter replacement pays the difference, crediting prior
payments. Increased permanent burden can change future affected prices but
does not refund prior spending; retain actual payments for later buyoff.
Temporary setbacks do not automatically reprice purchases. Keep extreme
reductions, story grants, legacy conversion, transfers between different purchases, and
separate returned credits unresolved; do not infer refunds or free Axis grants.
Other prices and awards are unchanged.

Adopted 2026-09-16: Rank 10 is the core development ceiling at creation and
during advancement. Preserve parent caps and eligibility; this does not cap
Final Expression Ratings, Effects, or Scale. Higher ranks are deferred to an
optional advanced expansion, not part of the core completion queue. Preserve
`docs/design/lens-higher-rank-horizon-proposal-package-v0.1.md` as exploratory
material; do not resume higher-rank tests without a new user direction.

Adopted 2026-09-17: lasting Character Aspects are core rules with optional
character selection. Source package:
`docs/design/lens-character-aspects-working-package-v0.1.md`. Creation permits
up to two Rank-1 Aspects and four unranked potentials as separate selections,
not point purchases. One applicable Aspect contributes x(1 + Rank/10), through
Rank 10, independently of context and without duplicate Resonance. Development
is story-awarded; new Access and Rank 1 may emerge together when justified.
NPCs use the same applicability rules with ranks grounded in characterization.
Temporary enhancement, including GM offers, and the package's other deferred
extensions remain unadopted. Prices, session awards, protected point allocations,
and existing character records are unchanged. Do not reopen core inclusion or
resume temporary-spending work without new direction.

Adopted 2026-09-17: Benefits and Drawbacks are working core rules. Source:
`docs/design/lens-benefits-and-drawbacks-working-package-v0.1.md`. Maximum
total starting drawback compensation is forty, not a grant or drawback-count
limit. The 125 flexible base and actual compensation may fund ordinary
development or approved benefits under Profile eligibility. Record actual
credited burdens and prior payments for existing narrative buyoff logic;
no duplicate credit or new removal subsystem. Benefits have defined provisions,
not separate ranks. Catalogue valuations remain provisional; Flight ten is a
test price. HOLD/species balancing and deferred Aspect extensions remain parked.
No automatic changes to existing character records, other prices, awards, or
protected allocations follow. Do not reopen framework adoption as pending.

Current Scale results and decision-status record:

```text
C:\LENS-System\docs\handoffs\lens-scale-complete-results-2026-10-11-v0.1.md
```

The x1.6 math record remains historical research, not the current magnitude ladder.

Current active development waypoint:

```text
C:\LENS-System\waypoints\lens-current-development-waypoint-v0.7.md
```

Retained 2026-09-20: foundations remain parent-paired. Mixed Attribute-Derived
foundations are parked as exploratory; Task, Field, and established Lens
flexibility is preserved. Do not resume the mixed-foundation Function follow-up
without new user direction. The baseline and terminology also retain the
working D1-D10 Difficulty titles without changing the curve or Access rules.

First playable packet: `docs/playtest/README.md`, with the November 8
direct-injury refresh of the packet and recovery reference, plus the unchanged
October 26 v0.4 sheet/Mara PDFs under `output/pdf/`. LENS MAIN reviewed the
returned correction on November 9; the direct-injury document mismatch is
closed. Earlier sheet drafts and app-facing requirements remain available.
Current baseline and terminology govern. Actual table use remains the next
empirical validation. Do not infer app implementation authorization or new
core values from scenario fixtures.

Approved 2026-09-25: proportional encumbrance is a provisional playtest rule.
Q = Might + Strength; 20Q lb unencumbered, Q lb per encumbrance level, 30Q lb
fully engaged, and 20 lb per allocated successful Effect Level above 30Q for
a dedicated push. Encumbrance affects other physical activity and movement
through existing Function Bands, not the Expression lifting/holding that same
load. Independent injury remains. Ten encumbrance levels mean full engagement,
not unconsciousness; relieving weight removes that source only. Routine carrying
requires no roll; D1 is the working default for a straightforward controlled
dedicated push. Distinct demands use existing rules without double-charging
weight through Difficulty. Total worn and carried weight first, then count
completed Q-pound increments above 20Q; no fractional boxes or item-by-item
rounding. Exceptional calibration remains open; sustaining scope follows
existing fiction-based rules. Current baseline and terminology
govern; older fixed-box and separate 25-pound-reference tests are historical.
Do not infer app implementation or automatic changes to existing characters.

Record correction, 2026-10-24: overwhelming defeat was REMOVED. Do not apply or
reopen its separate Attribute-based threshold or consequence-exchange prohibition
in any locus. Ordinary Physical/Mental damage resolves ordinary protection,
fills empty damage boxes, applies one full-capability D1 survival cancellation
against overflow, then escalates slashes to Xs and Xs to asterisks before any
eligible exchange. The integrated baseline and terminology govern that accepted
working procedure and recovery; direct or mixed applications follow the
October 27 extension below. Historical discarded damaging overage is superseded;
do not infer Framework lethality or restore the removed cutoff from older tests.

Adopted provisionally 2026-10-27; verified and integrated 2026-10-28: direct
injury applies to one permitted damaging application to one Physical or Mental
column. Allocate surviving whole target-unit Effects between ordinary damage
and direct injury before survival cancellation. Fill ordinary damage first;
use at most one full-capability D1 survival result against ordinary overflow
first, then unused cancellation against direct Effects. Resolve ordinary
escalation before direct purchases. Each full five surviving direct Effects
buys one placement: empty box to X, otherwise eligible slash to X, otherwise
X to asterisk. Keep the five-Effect price at every tier; discard direct
remainders without fallback, reassignment, or banking. No roll is needed if
there is no ordinary overflow and fewer than five direct Effects. Stop
immediately at ten combined asterisks; otherwise complete all injury before
any eligible shared consequence exchange. Preserve statuses, inflicted marks,
actual injury requirements, mortal care, recovery, and ordinary defeat. No
automatic Difficulty surcharge, arbitrary disabling Condition, new target/locus
permission, or extra attack follows. Source: `docs/tests/lens-direct-wound-purchase-test-v0.1.md`,
current adopted section. Earlier unadopted labels for this bundle are superseded;
separate called-shot/power-attack candidates and Framework lethality remain
outside this adoption. App, character, and playtest-material changes do not
follow automatically from this MAIN integration.

Preserved 2026-09-29 provisional Accepted Consequence procedure:
One exchange per continuous struggle restores 25/50/75% general Function from
loss for one/two/three lasting Xs PLUS the agreed debilitating Condition and its
distinct recovery. Count ordinary slashes and Xs once on the same track; remove
ordinary Load to reach nine/seven/five occupied boxes after including all Xs.
Old Xs cannot be exchanged again or cleared by ordinary recovery. Specific
restrictions still apply; no separate Function ceiling, duplicate general penalty,
or repeated-exchange allowance. User clarified availability at any time during
the struggle, including before ten; no waiting for functional loss. Early relief
is measured from current Function, with Xs included and no result above 100%.
No retrospective reversal of defeat. Baseline and terminology govern.
Subsequently approved 2026-09-29: extend the exchange to Mental and Framework.
One shared exchange per Character
per continuous struggle, NOT one per locus. Preserve anytime availability,
graded Xs PLUS actual Conditions and the Function calculation from combined
damage and relevant statuses for each applicable locus. Defeat follows declared stakes: Mental
defeat does not itself compel beliefs or actions, and Framework defeat does not
automatically erase contacts or destroy/confiscate property. Valid Effects and
actual losses still stand; relief does not undo a completed loss or create new
resources. Keep the
shared Condition ledger and existing Function scope. User clarification,
2026-09-29: defeat takes the Character out of that fight; they cannot bring
themselves back and must accept the actual terms of the resolved defeat.
Preserve established stakes, Effects, Access, and agency; do not invent extra
losses or permit self-recovery or a later exchange to negate defeat. Outside
return is governed by the subsequent 2026-09-30 rule below. Appropriate recovery
after the struggle is not prohibited. The integrated Physical/Mental mortality
and recovery procedure now governs its stated working scope; setting-specific
healing still requires its actual permissions.
No app or existing-character changes follow automatically.

Approved 2026-09-30: the GM establishes defeat terms from stakes and actual
outcome. Players may suggest equivalent alternatives, not insist on lesser losses.
Lost position, contested possessions, capture/retreat, an opponent's escape,
rejected support, and lost resource arrangements are examples, not a compulsory
bundle. Individual defeat does not automatically defeat surviving allies.
No automatic extra injury or lasting X is charged for defeat. Preserve Access,
agency, and actual consequences; capability recovery does not undo completed
losses. This does not grant a final Expression.

Subsequently approved 2026-09-30: appropriate outside intervention can permit
return by addressing the actual Load-producing Condition, reducing the relevant
occupied total below ten and restoring usable Function. Healing or release from
Load-producing restraint can each suffice; do not require both by inventing a
second obstacle. One matching level can suffice. No extra significance toll,
healing minimum, action count, or rescue-count limit is introduced. Preserve actual
Access, time, actions, opposition, remaining restrictions, completed losses,
and lasting X/Condition recovery. No self-return, extra action, or shared exchange
refresh. Repeated rapid rescue remains a playtest pacing concern, not pending
adoption of outside-return permission. No app or setting changes follow.

Approved 2026-09-30: a full suitable rest after the struggle clears all matching
ordinary Exhausted Load without a roll. It must answer the actual cause and circumstances;
stopping alone is not automatic removal. Wounds, lasting Xs, and other Conditions
retain their own recovery. A full suitable rest is a complete restorative rest
appropriate to the Character, with their necessary needs met and no continuing
circumstances preventing recovery. Subsequently approved ordinary human baseline:
one matching ordinary Exhausted level per completed suitable hour, without a roll;
eight hours of full suitable rest clears all remaining matching ordinary Exhausted
Load. Seven hours remove up to seven levels; full-rest completion clears any
remainder. Profiles and applicable Lenses may establish different rest needs and
timing. Partial rest does not remove Wounds, lasting Xs or their Conditions,
undo completed losses, or refresh the shared Accepted Consequence exchange.
Passing a night alone does not establish suitability; do not infer
universal Node timing or same-fight self-return. Full clearance itself is adopted.

Approved 2026-09-30: one ordinary Wounded level per suitable recovery day
(24 hours) is the provisional ordinary recovery baseline. No roll for routine
recovery; suitability requires the care, rest, and protection the actual injury
needs. Preserve injury-specific requirements and Profile/Lens departures. Agree
lasting Accepted Consequence recovery requirements and approximate timing with
the consequence. Ordinary residual Load can recover normally, but lasting Xs
and their actual Condition require defined recovery. Multiple Xs can represent
one Condition; no universal per-X timer or automatic staged-removal schedule.
Existing Recovery Expressions, defeat restrictions, completed losses, and the
shared exchange limit are unchanged. No app, setting, or character changes follow.

## Output Rules

During collaborative design, the user's "let's go" means agreement with the
current recommendation and instruction to continue, unless accompanied by a
correction or qualification. Record the specific current decision and proceed
inside the approved lane; do not infer approval of unrelated open candidates.

When the user needs a command, approval, or handoff instruction, use short
`ADD TO CHAT` blocks with one action and one expected output.

When the user asks for LENS content itself, provide the generated artifact
itself in the appropriate readable or copyable format.

Do not replace requested LENS artifacts with approval-command summaries.

## Narrative Possibilities Before Mechanical Categories

Before classifying an idea, restricting an application, or proposing a new
mechanical boundary, first examine what the fiction or narrative actually
supports. LENS is a narrative system; working labels organize possibilities,
not automatically exhaust them.

- Identify the actual action, manifestation, means, and circumstances. Explore
  their plausible functions before deciding where they fit mechanically.
- Do not turn a contribution's initially stated purpose into an exclusive
  output category. A wave introduced as delivery or area can also strike,
  sweep, or otherwise affect targets when its actual nature supports that.
- Distinguish using an Effect twice from allocating remaining Effects to
  another narratively and mechanically supported aspect of the same result.
  Conservation is not a blanket prohibition on such allocation.
- Before rejecting a creative application, identify the specific fictional
  or established mechanical boundary it conflicts with. A provisional label
  alone is not a sufficient reason. Preserve actual Access, opposition, and
  action accounting; narration does not automatically grant missing permission.
- Before proposing a fix for a supposed design problem, check whether the
  problem came from an unnecessarily narrow interpretation introduced during
  the discussion. Correct that interpretation before adding mechanics.

Do not force examples or silently change adopted rules. When a genuine rule
conflict remains after considering the narrative possibilities, identify that
specific conflict for the user's decision.

## Dictation And Established Terminology Safeguard

Before interpreting unfamiliar wording as a new term, compare it with:

- established LENS vocabulary
- current LENS doctrine
- immediate conversational context
- likely voice-dictation or transcription substitutions

When the intended established term is clear from context, use the established
term, continue without unnecessary confirmation, and do not repeat or formalize
the transcription error.

When the wording could genuinely indicate either a new term or an established
term, pause before analyzing or documenting it and ask exactly: `Is this a new
term?` Identify the likely established term when useful.

When the user clearly introduces a new term intentionally, treat it as a
candidate unless the user explicitly adopts or locks it. Do not canonize a term
merely because it appeared in discussion.

Never create analysis, rules, categories, doctrine, project files, Registry
entries, or waypoint content around a probable transcription artifact.

This safeguard applies especially to established terms such as HOLD, HOLT,
Axis, Access, Rank, Resonance, Dissonance, Scale, Difficulty, Classification,
Attribute, Derived Attribute, Skill, Specialization, and Expression.

Preserve LENS terminology, local guidance, substantive content, and local
overrides.


## Phone Image Display

Adopted by Jamie on 2026-09-22. For an image requested on a phone, including
the in-chat phone preview, follow:
C:\CRUCIBLE_REGISTRY\PHONE_IMAGE_DISPLAY_PROTOCOL.MD

Complete necessary prose and authorized file work first. Reuse the requested
local image; generate or edit only when actually requested. Call native
tools.view_image with its actual absolute path, then emit the returned image
with image(preview.image_url). Leave that native preview as the final output,
ending with an empty final response where supported. Do not append a Markdown
image embed, filesystem link, caption, success announcement, continuation block,
or further tool work after the preview. Tool success alone is not proof that
the phone displayed the image. Respect higher-level tool requirements.

This is display guidance only. Preserve the project's style, canon, character
and scale rules, creative workflow, privacy, participant access, and local
authority. In Comics it does not authorize ANY drawing-style, color, realism,
character, canon, reference, or creative-workflow change. It grants no new
permission for file moves, publication, mirrors, sandbox resets, or permission
changes. Ordinary non-image output rules remain unchanged.
