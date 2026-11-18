# Character sheet v0.4 - current table-rule presentation

Date: 2026-10-26. Status: refreshed handwriting draft for table use, within
Jamie's approved Playtest Materials assignment. This continues the established
teal/ink v0.3 direction; it does not adopt a final layout or new mechanics.

## Deliverables and layout

- [Blank sheet, eight pages](../../output/pdf/lens-character-sheet-v0.4.pdf).
- [Mara example, seven pages](../../output/pdf/lens-character-sheet-mara-example-v0.4.pdf).
- [Builder](build_character_sheet_v04.py), reusing v0.2/v0.3 helpers without
  running their builders or replacing their outputs.

Modules 01-07 retain the v0.3 order: play; grouped training and common
Expressions; current Expression; identity; provisions; development; optional
HOLT. Module 08 adds a repeatable Condition/recovery ledger. Mara omits module
07, so her physical seventh page is still labeled module 08. Printed rows are
writing capacity, not game limits. These are static PDFs, not interactive forms.

The play page retains all 25 Derived Attributes and the resource panel. Its
Physical/Mental boxes now receive `/`, `X`, or `*` marks. Separate status
totals combine with damage occupancy for Load/Function, without consuming
damage boxes. Framework uses ordinary/lasting Condition totals, without a
mortal-damage column. A shared exchange marker points to the detailed ledger.

The grouped training page remains intact. The Expression page retains the
saved raw route, attempt factors, and roll accounting. Scale is recorded as
a magnitude/unit reference, outside the multiplier row. Coverage fields record
area or selected recipients, original count ceiling, expansion allocation,
remaining strength, opposition scope, and mitigation.

The provisions page adds actual weight and carrying fields beside existing
equipment permission/factor/scope fields. It assigns no new item, bonus,
mitigation, price, or weight to Mara. The ledger records each Condition's
cause, damage or status amount, scope, actual restriction, and recovery needs;
front-page summaries are views of those entries. It also records the shared
exchange, lasting Xs PLUS the debilitating Condition, recovery timing, defeat
terms, independent Physical/Mental clocks, care readiness, and actual recovery.

## Governing status and source check

The [current baseline](../system/lens-system-baseline-draft-v0.1.md) and
[terminology](../system/lens-terminology-quick-reference-v0.1.md) govern.
Damage/status separation, overflow cancellation, mortal care, conversion, and
recovery are integrated accepted working rules with provisional D1/D2
benchmarks. The shared exchange and ordinary Wounded day remain provisional.
The October 24 removal of overwhelming defeat governs. Status corrected
2026-11-08: direct injury was provisionally adopted October 27 and integrated
October 28; the original review's unadopted label is superseded for that bundle.
Its five-Effect price, fixed placement order, and shared cancellation priority
remain provisional; separate called-shot/power-attack candidates remain outside
adoption. See the [accepted procedure](../tests/lens-direct-wound-purchase-test-v0.1.md#complete-procedure-provisionally-adopted-october-27).
Optional D5 natural self-stabilization is off in the table packet.

Selected-target strength and surplus expansion are accepted working rules;
recipient-count bands are provisional. The five-item equipment set is accepted
for provisional table testing, with fixture weights and no catalogue prices.
The tenfold Scale model remains working; target-unit Wound flooring is settled.
The sheet supplies recording space, not new permissions or procedures. Full
instructions are in the refreshed packet and recovery reference.

## Mara's preserved rehearsal

Mara remains the packet's fixture: Attribute total 26, Derived total 52, all
parent caps respected, six Tasks, five Fields, five Specialties, two Precisions,
one developed Aspect and one potential. Protected funding remains 1,200 /
1,000 / 750. Flexible spending remains 120 of 125; five points enter play.
The existing staged boost spends one, leaving four. No award, HOLT, benefit,
equipment grant, or character-record conversion was introduced.

The rescue remains raw 67.32 x Aspect 1.1 x context 1.2 x D2 0.588 =
52.2510912, Final 52. Roll 28 gives Margin 24 and three Effects. The separate
later rigging mishap still supplies three Physical levels and 75% Function;
the refresh explicitly displays that injury as three ordinary damage slashes,
with zero separate status Load. It has no Access loss or lasting X. Current
ordinary Wounded recovery is shown, subject to suitable care/rest/protection;
no recovery has elapsed. This invented mishap is not required by the scenario.

Raw saved routes remain 67.32 and 54; the later hoist attempt without Aspect
or boost remains floor(67.32 x 0.75 x 0.588) = 29. The rehearsal assumes no
other burden. Scenario equipment weights were never specified, so the inventory
leaves them and the full carrying assessment unset instead of inventing values.

For an actual first session, use the packet's clean starting character (five
points, no Conditions), not this staged aftermath. Neither the desk example nor
its arithmetic is actual-player evidence.

## Verification and remaining presentation question

Direct-injury follow-up, 2026-11-08: both existing v0.4 PDFs and their builder
were checked and retained unchanged. The Expression's allocation/spending field
can record committed ordinary/direct amounts; the damage boxes and ledger
already support Xs, asterisks, separate statuses, and actual recovery. Neither
PDF contains the stale unadopted claim or an ordinary-only cancellation rule.
Use packet section 4 for the full sequence and note intermediate cancellation
on the Expression's existing allocation space. The filled rescue is unaffected;
its later three ordinary slashes do not become a direct-injury example. No new
sheet layout or regeneration is required for this correction.

Builder validation checks all character totals, parent caps, training funding,
boost accounting, raw/resolved Expressions, required labels, module order, page
counts, and text bounds. Earlier sheet PDFs and v0.2/v0.3 builders are protected
by before/after SHA-256 checks. The final eight blank and seven filled pages
are Poppler-rendered and visually inspected; QA results and the final file
hashes are recorded in `../../tmp/pdfs/playtest-refresh-2026-10-26/` and
`../../tmp/pdfs/character-sheet-v04/verification.json`.

No unresolved presentation decision blocks use. The extra ledger page and
reduced front-page Condition summary are a practical draft choice within this
refresh. Actual paper/table use must determine handwriting comfort, lookup
speed, and whether more repeated ledger space is useful. This does not call
for a competing layout, new rules audit, or app implementation before that use.
