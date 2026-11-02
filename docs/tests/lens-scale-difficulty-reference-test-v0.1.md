# Scale Reference and Difficulty Preservation Test

Date: 2026-10-09

Status: User-authorized continuation of testing, not adoption. The fixed-Profile
reference is not recommended for adoption as a universal resolution rule after
this check. A challenge-reference alternative is diagnostic, not adopted.

## Governing distinction

The current [baseline](../system/lens-system-baseline-draft-v0.1.md#scale-reference-frame)
defines Difficulty within the acting Scale's natural frame. The same Difficulty
at different Scales can describe enormously different objective tasks while
remaining similarly resistant relative to their actors. The
[terminology reference](../system/lens-terminology-quick-reference-v0.1.md)
retains that definition. Adopted aggregation counts each distinct demand once.

The x1.6 progression remains a test model. The
[fixed common-reference proposal](lens-shared-scale-growth-reference-test-v0.1.md)
was tested but not adopted. One shared output budget, growth conservation,
individual opposition, and special-result handling remain governing controls.

## Controls

Compare a fixed objective challenge with an equally demanding challenge within
each actor's own Scale. Greater Scale should help with the former. For the
latter, the actor already undertakes an objectively larger task: its relative
D5 should not become near certainty merely because its Scale is higher.

Holding a fixed objective challenge at D5 across actors is a candidate reading,
not the current actor-relative definition. These numerical controls do not
assign physical magnitudes or actual challenge ratings.

All attempts are permitted required checks with neutral context, full Function,
and no additional factors or paid rerolls. The script tests pre-Scale Expressions
40/100/320, Scales1/2/3/6/10, and D1/D3/D5/D10 against fixed reference1.

## Fixed reference result

With pre-Scale Expression100 and D5:

| Actor Scale | Final Rating | Individual success |
| --- | --- | --- |
| 1 | 12 | 12% |
| 2 | 20 | 20% |
| 3 | 32 | 32% |
| 6 | 133 | 99% |
| 10 | 872 | 99% |

These are exact individual success probabilities, retaining natural01 success
and natural00 failure, not opposed victory probabilities. This progression can
suit a fixed smaller challenge. It does not preserve a comparable challenge
within each actor's own Scale. Scale can enlarge what the actor-relative
Difficulty describes and also amplify performance on that enlarged task.

At Expression320, D10 produces Ratings3/5/8/33/217 across those Scales, yielding
3%/5%/8%/33%/99% individual success. This is not a Rank-ceiling violation or a
reason to reinstate the removed natural99 automatic failure.

Equal-Scale opposition does not erase the problem. At Expression100 and D5 on
both sides, penetration rises from10.77% at Scale1 to45.29% at Scale6. Cancellation
still works, but does not restore the unopposed challenge.

## Multiplier sensitivity

At Expression100, Scale10, D5, bases1.2/1.4/1.6 produce success chances65%/99%/99%.
Smaller factors soften the divergence without deciding what Difficulty measures.
Any base greater than one increases the unfloored Rating with Scale at fixed
capability and Difficulty. A neutral factor removes both that increase and the
proposed numerical advantage. No replacement multiplier is adopted here.

## Challenge reference diagnostic

An alternative uses one reference for the actual declared challenge rather than
one for the entire Profile:

```text
Scale factor = 1.6 ^ (acting Scale - challenge Scale)
```

Every participating Expression is represented in that same challenge frame once.
The attack keeps one roll and one output budget; each defense retains its normal
roll. There is no second impact multiplier or manifestation success threshold.

For this diagnostic, D is assessed at the challenge's own Scale. It must NOT first
be lowered because the actor is larger and then receive another adjustment for
that same difference. This explicit reference procedure is a proposal, not merely
a new name for the adopted actor-relative definition.

With Expression100 and a challenge assessed as D5 at its own Scale:

| Acting Scale | Challenge Scale | Final Rating | Individual success |
| --- | --- | --- | --- |
| 1 | 1 | 12 | 12% |
| 6 | 1 | 133 | 99% |
| 1 | 6 | 1 | 1% |
| 6 | 6 | 12 | 12% |
| 10 | 6 | 83 | 83% |

Matching Scales recover comparable challenge. Larger actors find the same smaller
challenge easier; smaller permitted actors find a larger challenge harder.
Natural01 does not create Access.

Shared-output accounting also passes when the reference is supplied. Scale6,
challenge Scale1, Expression100/D3/roll20 generates35 Effects. Five double a
ten-unit footprint, leaving30 for impact. Against challenge Scale6, the same
competence and roll generate two Effects, allowing one growth Effect and one
remaining impact Effect. These are different challenge Scales, not interchangeable
labels for the same physical declaration.

Empty areas, occupant order, and target-list changes do not change shared output
when the actual challenge and other facts stay fixed. Translating actor,
challenge, and targets upward together preserves the numerical results.

## Recommendation and boundary

Withdraw the recommendation to adopt a fixed Profile reference as the universal
resolution basis. Its accounting works, but compatibility with the accepted
Difficulty meaning was not established by the earlier mixed-target tests.
Their numerical results remain valid under their stated controls.

Retain the one-roll, one-budget approach. The challenge-frame diagnostic is the
stronger numerical direction, but a supplied test reference is not a complete
table rule. The next substantive requirement is an understandable way to identify
the actual challenge Scale before rolling, separately from Difficulty within
that Scale, without borrowing a reference from the weakest occupant or assigning
an easier label to the same attempted result.

It must avoid charging the same magnitude twice and preserve existing spatial
and duration references. No physical magnitude mapping, new rating purchase,
universal target assignment, or final Scale rule is adopted. Further sweeps using
invented reference assignments would not establish table usability until this
definition is settled.

## Verification

Run `node docs/tests/lens-scale-difficulty-reference-test-v0.1.cjs`.

Individual success rates are exact over initial percentile outcomes. Opposed
figures include natural01 continuations through four repeated01s, omitting
probability1e-12 per participant, not imposing a gameplay limit. Own00 complication
severity remains separate. Assertions check known Ratings, probability mass,
success probabilities, matching-frame invariance, signed Scale adjustments,
shared-budget conservation, occupant independence, and translated-frame invariance.
All pass. No baseline, app, or character files were changed.
