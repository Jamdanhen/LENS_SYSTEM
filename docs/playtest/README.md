# First Playable LENS Packet

Current table set refreshed 2026-10-26 in **LENS - Playtest Materials**, under
Jamie's approved assignment. Sources, builders, and the four final PDFs are
complete. LENS MAIN retains manuscript ownership, rule integration, and final
cross-document review. The earlier guide is retained below as dated history.

## Use This Table Set

| Artifact | Current output | Editable source / presentation record |
| --- | --- | --- |
| Playable packet | [21-page PDF](../../output/pdf/lens-first-playable-packet-v0.1.pdf) | [Packet source](lens-first-playable-packet-v0.1.md) |
| Recovery reference | [Three-page PDF](../../output/pdf/lens-recovery-reference-v0.1.pdf) | [Recovery source](lens-recovery-reference-v0.1.md) |
| Current blank sheet | [Eight-page v0.4 PDF](../../output/pdf/lens-character-sheet-v0.4.pdf) | [v0.4 presentation and rehearsal record](lens-character-sheet-v0.4-review.md) |
| Filled Mara example | [Seven-page v0.4 PDF](../../output/pdf/lens-character-sheet-mara-example-v0.4.pdf) | Same record; staged example, not the scenario's starting state |

The packet and recovery PDFs now reflect the integrated rules; the old warnings
below about unregenerated PDFs are superseded. The packet contains the accepted
five-item equipment supplement and selected-target procedure, so neither needs
development chat at the table. The [original equipment card](../tests/lens-equipment-protection-table-card-2026-10-14-v0.1.md)
remains its accepted source supplement.

For the existing 60-90-minute session, use Mara and Ilen on packet pages 16-17,
the River Archive scenario on page 18, and the feedback procedure on page 20.
Use actual dice and at most six representative resolution records. Print only
the sheet modules needed: 01 play, 03 Expression, and 08 Condition/recovery are
the immediate recording surfaces; training/identity/provisions/development and
the optional HOLT module remain available. The whole set need not be recopied
before the scene. The recovery aid duplicates the packet's procedures.

**Start from the clean packet characters: five carried points each, no
Conditions.** Mara's filled sheet is the retained staged rescue followed by a
separate invented shoulder mishap: four points after one boost and three
ordinary Physical damage slashes. It is not an actual session or a required
scenario injury. Equipment weights not specified by the original fixtures
remain unspecified; no character was automatically re-equipped.

## Governing Rules and Status

Authority remains the [system baseline](../system/lens-system-baseline-draft-v0.1.md)
and [terminology](../system/lens-terminology-quick-reference-v0.1.md). The refresh
preserves their statuses; it is not a new adoption or final calibration.

| Material | Status preserved / governing record |
| --- | --- |
| Damage, separate statuses, overflow, mortal clocks, care, conversion, and recovery | Integrated accepted working procedure; D1 survival/recovery and D2 stabilization remain provisional benchmarks. [Baseline procedure](../system/lens-system-baseline-draft-v0.1.md#damage-and-mortal-danger), [recovery](../system/lens-system-baseline-draft-v0.1.md#recovery), [accepted source package](../tests/lens-emergency-stabilization-d2-test-v0.1.md). |
| Shared Accepted Consequence and ordinary Wounded timing | Accepted provisional rules; one exchange across loci, lasting Xs PLUS actual debilitating Condition, and cause-matched recovery retained. [Exchange](../system/lens-system-baseline-draft-v0.1.md#one-time-accepted-consequence-exchange). |
| Overwhelming defeat / direct-X / D5 option | Separate overwhelming-defeat threshold and exchange prohibition removed by the October 24 correction. Direct-X purchases remain unadopted. Optional D5 natural self-stabilization is off in this packet. |
| Selected recipients | Full remaining strength and original-band-ceiling surplus expansion accepted working; count ladder provisional. [Integrated procedure](../system/lens-system-baseline-draft-v0.1.md#selected-target-expressions), [decision record](../tests/lens-selected-target-coverage-test-v0.1.md). |
| Equipment | Five-item set accepted for provisional table testing; fixture weights, no acquisition prices or universal catalogue. [Accepted card](../tests/lens-equipment-protection-table-card-2026-10-14-v0.1.md). |
| Scale and spatial scope | Working tenfold Scale 1-50; target-unit Wound flooring settled. Adopted area/distance and ordinary six-second duration references retained. No automatic x1.6 roll bonus. [Scale record](../handoffs/lens-scale-complete-results-2026-10-11-v0.1.md). |

## Refresh Record - 2026-10-26

The packet now supplies complete incoming-damage, countdown, stabilization,
conversion, shared exchange, and outside-return instructions. It removes the
stale claim that the Physical/Mental endpoint is still undefined. Separate
pages cover equipment/Scale, spatial scope, and selected recipients. Existing
character capabilities, allocations, starting balances, scenario provisions,
and the River Archive procedure are preserved. Feedback prompts now capture
relevant damage/status, care, recipient, equipment, and carrying observations
when those situations actually occur; the scenario does not force them.

The v0.4 sheet continues v0.3's grouped training and adjacent Expression page.
It distinguishes Physical/Mental damage boxes from status totals, retains
Framework Condition accounting, and adds the shared exchange and a repeatable
recovery ledger. Scale is a magnitude/unit reference rather than a roll-factor
box. Equipment fields record actual provisions, coverage, hands, Scale, and
weight without assigning new properties. See the v0.4 record for the preserved
Mara calculations and the additional ledger-page choice.

Changed or added editable files in this refresh:

- [Packet source](lens-first-playable-packet-v0.1.md) and [packet builder](build_playtest_packet.py).
- [Recovery source](lens-recovery-reference-v0.1.md) and [recovery builder](build_recovery_reference.py).
- [New v0.4 sheet builder](build_character_sheet_v04.py) and [v0.4 presentation record](lens-character-sheet-v0.4-review.md).
- This guide; the four generated PDFs linked above; bounded QA/render records
  under `tmp/pdfs/`.

The v0.2/v0.3 builders, their reviews, all six earlier sheet/concept PDFs,
app-facing requirements, baseline, and terminology were verified unchanged by
SHA-256 (13 protected files). The original five-page sheet was not regenerated.
Root guidance/next steps, core manuscript, historical tests, application code,
setting sources, and actual user character records were outside this write lane.
Existing unrelated workspace edits were preserved. No folders or older drafts
were removed or restructured.

## Verification and Rebuild

Completed checks: 96 packet arithmetic/purchase/example checks and 65 legal
foundation comparisons; sheet allocation/cap/route/boost/balance checks; all
required headings, module order, page counts, and print bounds. Obsolete builder
checks for overwhelming defeat were replaced with current damage/status and
exchange accounting. The new examples also check selected-target expansion,
equipment mitigation/weights, care timing, and target-unit flooring.

All **39 final pages** were rendered with Poppler at 120 dpi and visually
inspected. Two initial packet spills were corrected; final page transitions,
tables, writing fields, headers/footers, and glyphs are readable with no clipping
or overlap. The final label corrections affected only blank pages 5/8 and Mara
page 5; those pages were reinspected after a full rerender, with the other renders
unchanged. The final PDF hashes and per-page render hashes are in
[final QA](../../tmp/pdfs/playtest-refresh-2026-10-26/final-qa.json).
These are artifact and arithmetic checks, not empirical balance or player feedback.

Using Python with ReportLab, pypdf, and pdfplumber, run from the project root:

```text
python -B docs/playtest/build_playtest_packet.py --packet-only
python -B docs/playtest/build_recovery_reference.py
python -B docs/playtest/build_character_sheet_v04.py
```

Keep `--packet-only`: the packet builder's other mode also rebuilds the historical
five-page sheet. The v0.4 builder imports drawing helpers but never runs the old
sheet builders. After future content/layout changes, rerender the changed final
PDFs and inspect every page again; the current QA record applies to its saved
hashes. Builders write their checks into the existing `tmp/pdfs/` area.

No genuine presentation decision or source-status conflict blocks this set.
The next validation is a real session using the existing scenario and feedback
procedure. Handwriting comfort, lookup speed, ledger capacity, recovery pacing,
and any used equipment/selected-target calibration need observed table use.
LENS MAIN's final cross-document review remains with MAIN; this refresh does
not start an app implementation, new layout competition, or broad rules audit.

## Retained Guide History - Earlier Refreshes

The following guide text is preserved as a dated record. Its old page counts,
current-sheet labels, next-step wording, and warnings about stale PDFs describe
those earlier revisions. The October 26 table set and instructions above govern
current use.

Version 0.1 | Guide revised 2026-10-14 | Approved document-reconciliation lane

### Use at the Table

Correction, 2026-10-24: overwhelming defeat's separate threshold and exchange
prohibition are removed. The editable packet and app-facing reference now omit
them and preserve the current fill/cancel/escalate damage sequence and once-only
exchange. Use the [current baseline](../system/lens-system-baseline-draft-v0.1.md#damage-and-mortal-danger)
for the complete integrated damage/recovery package. The older packet PDF has
NOT been regenerated and must not be used as authority for its obsolete cutoff.

Equipment supplement, accepted for provisional table testing 2026-10-14:
[Equipment and Protection table card](../tests/lens-equipment-protection-table-card-2026-10-14-v0.1.md).
It supplies five Scale-1 examples with matching forms, torso coverage, hand
requirements, fixture weights, and worked mitigation. Main reviewed the
[diagnostic report](../tests/lens-equipment-protection-diagnostic-2026-10-14-v0.1.md)
and reproduced all 431 checks. The set is integrated into the baseline and
terminology at accepted-provisional status, not as a universal catalogue.
Use the card alongside the packet; the existing packet PDF, scenario characters,
and sheets have not been rebuilt or automatically re-equipped for this supplement.
Actual table use remains the next validation.

October 11 reconciliation: the packet now reflects the working 1-50 tenfold
Scale magnitude model and settled final target-scale Wound flooring. The older
x1.6 roll-amplifying model is retained research, not an automatic extra multiplier.
The full [Scale packet](../handoffs/lens-scale-complete-results-2026-10-11-v0.1.md)
contains the clarified three-second area-travel test, bounded maxima, and
unadopted classification/called-shot candidates. Ordinary movement and the
six-second duration increment are unchanged. App-facing requirements now also
carry the adopted full-component mean, consequence/recovery, and spatial lookups;
no application code or character records were changed.

Area update, 2026-10-08: expanded-area Difficulty uses ceilings of 10, 20, 40,
80 covered units and continued doubling for +1, +2, +3, +4 respectively. The
ordinary one-unit target adds none. Shapes follow the manifestation; rings are
not required. Distance ceilings are now adopted at 25/D1, 50/D2, 100/D3,
200/D4, doubling through 12,800/D10 in applicable Profile/Lens increments.
The starting spatial reference is one meter, adjusted by Scale; it is not an
unresolved area-unit choice. The ordinary duration increment is now six seconds,
with the adopted tenfold ladder and defined Profile/Lens departures preserved.
The earlier three-second duration increment is superseded; rounds remain three seconds.
Source and PDF reflect these decisions.

Terminology refresh, 2026-10-04: **Move** is the adopted name of the Task
previously called Traverse. The packet and filled Mara sheet examples use the
new label without changing ranks or calculations. Movement remains the Derived
Attribute. See [the adoption record](../design/lens-move-task-rename-adoption-v0.1.md).

The main packet below includes the October 4, 8, and 11 updates above, plus
September's full-component compound Expressions, proportional encumbrance,
the shared Accepted Consequence exchange, outside return,
and cause-matched recovery. Provisional rules and unresolved decisions remain
explicit; no new core values were adopted for this refresh.

Optional recovery aid (2026-09-30): [printable two-page reference](../../output/pdf/lens-recovery-reference-v0.1.pdf)
and [editable source](lens-recovery-reference-v0.1.md). Its rules are also included
in main-packet section 5, so the supplement is no longer needed to fill that gap.

Newest layout alternative: [v0.3 blank sheet](../../output/pdf/lens-character-sheet-v0.3.pdf)
and [Mara v0.3 example](../../output/pdf/lens-character-sheet-mara-example-v0.3.pdf).
Page 2 groups related expertise and shows common-Expression arithmetic; page 3
applies the current adjustments and resolves the attempt. See the
[v0.3 review](lens-character-sheet-v0.3-review.md). All prior drafts remain available.

Current character-sheet design for review: [v0.2 blank sheet](../../output/pdf/lens-character-sheet-v0.2.pdf)
and [filled Mara Vale example](../../output/pdf/lens-character-sheet-mara-example-v0.2.pdf).
These retain the accepted visual concept with actual Load trackers and separated
supporting sections. The blank set has seven modules, including an optional
HOLT sheet; Mara uses six. See the [design and desk rehearsal](lens-character-sheet-v0.2-review.md)
for source facts, staged changes, verification, and remaining table-use questions.
Both are handwriting PDFs. The original five-page draft below is retained as
an earlier artifact, not the current visual direction.

- [Printable packet](../../output/pdf/lens-first-playable-packet-v0.1.pdf): sixteen pages of current working rules, two costed ordinary rank builds with scene provisions, a 60-90-minute scenario, worked checks, feedback procedure, and open-value boundaries.
- [Draft printable character sheet](../../output/pdf/lens-draft-character-sheet-v0.1.pdf): five reusable pages covering all 25 Derived Attributes, open training, Access and Aspects, actual compensation, and Expression/session records. This draft is for handwriting, not an interactive PDF form. Printed rows are not game limits.
- [App-facing data requirements](lens-app-data-requirements-v0.1.md): character and resolution records, validation, permissions, funding traceability, and acceptance examples. No app code, framework, sharing model, or migration is adopted.
- [Editable packet source](lens-first-playable-packet-v0.1.md): the content used for the printable packet.

For the shortest first session, use the characters directly from packet pages 11-12 and copy only the Expression/session sheet page as needed. The full blank sheet supports constructing or carrying a character beyond the scene; it need not be recopied before this test. The existing sheet drafts have not been revised here. Record ordinary slashes, lasting Xs, actual Conditions, recovery requirements, and whether the one shared exchange has been used, including on a separate ledger when an older sheet lacks dedicated labels.

Use actual dice for the scenario and keep fixed-roll rehearsals separate. The ordinary scenario needs no HOLT starting grant or species valuation. Use adopted range/area ladders where applicable and label unresolved Profile calibration as an assumption. Use the established working initiative formula: average Awareness and Responsiveness Final Ratings, then subtract the opening percentile roll. Retain persistent order and adopted Delay behavior. The formula exists in the terminology reference; remaining presentation and modifier questions do not mean initiative has yet to be designed.

### Authority and Scope

This packet reflects the September rules review, October 4 Move rename, October 8 spatial/duration references, and October 11 working Scale reconciliation. The baseline and terminology remain the rules authority. Existing character balances, app implementation, and unresolved numerical decisions are unchanged. No extra core rules were invented to make the scenario run. The gate's D2 concerns its jammed mechanism and controlled handling, not a second weight-to-Difficulty charge; direct lifting follows section 7.

The new characters and scenario are test fixtures, not user character records or a universal Campaign Profile. The optional extraordinary rehearsal is not a free HOLT award to either character. The source references and open-value table preserve adopted versus provisional status.

### Rebuild and Verify

Recovery supplement: run `docs/playtest/build_recovery_reference.py` with the
same Python dependencies. It writes only `output/pdf/lens-recovery-reference-v0.1.pdf`
and its checks under `tmp/pdfs/lens-recovery-reference-v0.1/`; it does not rebuild
the main packet or sheets. Render and inspect both pages after changes.
September 30 supplement verification: two pages, text-presence and print-bound
checks passed; both Poppler-rendered pages were visually reviewed. Worked-example
arithmetic was checked against the current Function Bands. This is reference QA,
not observed recovery pacing at the table.

Run `docs/playtest/build_playtest_packet.py --packet-only` with Python containing ReportLab, pypdf, and pdfplumber to refresh only the main packet. Without that flag, the builder also regenerates the original five-page sheet; do that only when a sheet rebuild is intended and authorized. Numeric/text checks are written under `tmp/pdfs/lens-first-playable-v0.1/`. After any layout or content change, render the final PDFs with Poppler and inspect every page; numeric checks do not establish visual quality or live-play balance.

October 11 reconciliation verification: 57 packet arithmetic/purchase checks
and 65 foundation comparisons passed. The rebuilt 16-page packet passed
page-heading, text-presence, and print-bound checks (7,697 extracted words).
All sixteen Poppler-rendered pages were visually reviewed. No sheet was rebuilt.
Scale results were independently rerun: 205 checks passed. These are artifact
and arithmetic checks, not live-play or encounter-balance evidence.

October 1 refresh verification: 57 targeted numeric and purchase-accounting
checks passed, plus 65 legal Attribute/Derived foundation comparisons. The
16-page packet passed page-heading, text-presence, and print-bound checks
(7,663 extracted words). All sixteen final Poppler-rendered pages were visually
reviewed. No sheet was rebuilt. This verifies the artifact and worked arithmetic,
not encounter balance, live rescue pacing, or actual table usability.

Historical September 17 first-build verification: 31 targeted numeric and purchase-accounting checks
passed, plus the 65 legal Attribute/Derived foundation comparisons. Text checks
confirmed all 25 Derived Attributes on the sheet, twelve packet pages, five sheet
pages, and 6,163 extracted words within print bounds. All page layouts were
visually reviewed after Poppler rendering, including corrected character-table
widths and training-page footer spacing. This is artifact QA, not observed
playtesting or proof of game balance.

The next substantive work is the first table session and its specific friction findings. Sheet ergonomics and Expression assembly should inform the app's first workflow; do not start implementation or another broad rules audit automatically.
