# Move Task Rename

Date: 2026-10-04
Status: Adopted by Jamie; terminology change only.

## Decision

Rename the Task **Traverse**, also discussed as **Traversing**, to **Move**.
The user explicitly accepted this change and authorized document updates and
notifications to relevant tasks, including the app.

Existing scope: move through an environment through the Character's own
available locomotion. Walking, climbing, swimming, jumping, and permitted
personal flight retain their established applicability and Access requirements.

Movement remains the Derived Attribute under Mobility. Pilot, Navigate, and
Exert remain distinct Tasks. No ranks, prices, multipliers, parent caps,
permissions, distances, action costs, or unresolved movement values change.

## Document Treatment

The baseline, terminology reference, Task map, current character examples,
test fixtures, printable examples, and app-facing requirements use Move.
Older calculations retain their original assumptions and adoption status;
modernizing a Task label does not adopt their experimental mechanics.

Archived handoffs, original imports, quoted historical alternatives such as
Traverse Terrain, and ordinary prose uses of traverse remain historical text.
Legacy Traverse / Traversing Task labels identify Move, not a second Task.

## App Compatibility

Preserve Task identity, existing ranks, actual payments, funding allocations,
and saved Expression links. Recognize legacy labels as the same Task; do not
grant new ranks or sum duplicate-labelled records. Preserve immutable resolved
Expression snapshots as historical records. Movement is not an alias for Move.

The requested app handoff communicates the adopted terminology. It does not
authorize deployment, destructive migration, or changes to existing character
balances. App implementation remains with the owning app tasks.

## Verification And Delivery

Completed 2026-10-04:

- Updated current authority and app-facing references plus 24 example, fixture,
  research, and builder files. Verified all numeric content in those 24 rename
  changes is unchanged. Historical alternatives and ordinary prose were retained.
- Rebuilt the 16-page playable packet and both six-page filled Mara sheet
  examples (v0.2 and v0.3). The packet passed 57 numeric checks and 65 foundation
  comparisons. All three passed text-boundary checks; rendered pages were
  inspected, including the changed Task displays. Blank sheets were not rebuilt.
- Checked remaining legacy labels and passed `git diff --check`.
- Sent the adopted update to the six active relevant tasks below. All six
  acknowledged receipt with no rule conflict. The app acknowledged the change
  for future implementation; this main-thread update did not edit or deploy it.

| Task | Thread ID | Delivery |
| --- | --- | --- |
| LENS APP | 01a0962b-ab6d-7ce2-873e-33c20d682bd7 | Acknowledged |
| LENS system tests | 01a09cd1-7d0f-74c0-90a6-0059d86fed1b | Acknowledged |
| Heralds of the Source | 01a0560e-48ee-7593-8e8a-4de3a941668e | Acknowledged |
| LENS HOLTs | 01a10017-735c-7df1-9637-e3f24cf22be2 | Acknowledged |
| HOS Theory Tests | 01a0f562-c815-7053-8542-851ef8757189 | Acknowledged; proposed Domain naming remains separate |
| HOS geography | 01a0de8a-4ca9-7a83-bb3a-84b353ca24e7 | Acknowledged |

Three older related tasks could not receive messages because they are archived:
LENS APP (01a0bf41-10c7-72c0-9c99-8161a3bc106e), Lens app character
(01a0bf45-fd36-7c51-add9-31336b37c24e), and Node Experiment
(01a0bc29-f8f6-7540-8a70-86e7300d625b). They remain archived; the shared
authority and this record supply the adopted terminology if work resumes.

No character ranks or balances changed. No unrelated pending rules were adopted.
