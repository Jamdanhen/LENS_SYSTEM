# Unequal-Scale Opposition: Roll Amplification Versus Impact Only

Date: 2026-10-09

Status: Authorized continuation of the Scale comparison. Test results only;
neither model, a physical-impact conversion, nor fractional-Effect handling is
adopted. No core, app, character, pricing, or award changes.

## Sources and controls

Current baseline: `../system/lens-system-baseline-draft-v0.1.md`, Scale Reference
Frame, Independent Opposed Effects, Difficulty Curve, Natural01 Continuation,
Percentile Failure Edges, and Scale Entry and Current Scale Model. Terminology:
`../system/lens-terminology-quick-reference-v0.1.md`, Scale, Difficulty, Effect
Level, and independent cancellation. The preceding comparison is
`lens-equal-scale-roll-versus-impact-test-v0.1.md`.

The x1.6 progression is the active test model, not a final lock. This comparison
uses it once in either location: before resolution in the roll model, or as a
conversion of generated output before cancellation in the impact-only candidate.
It does not combine the two advantages.

Both participants have the same pre-Scale Expression (80,160,320) and the same
numerical Difficulty (D3 or D10). Compare Scale2 against1 and Scale6 against1,
in both directions. These are one-step and five-step gaps. The fictional action
remains a permitted psychic penetration opposed by a matching active defense.
Full Function; neutral context; no extra Lenses, mitigation, paid spending,
passive defense, automatic counter, or new permission. No additional adjustment
to Difficulty is made for the same Scale difference. This is an isolated
numerical comparison, not a settled assignment of Difficulty to every psychic
contest or a resolution of the actor-relative challenge-reference question.

The original absolute-Scale multiplier is preserved for the roll model, rather
than silently substituting the earlier relative-only candidate. Its results
can depend on absolute Scale as well as the gap. The impact candidate depends
on the gap in these controls; translating both participants four Scales upward
is checked for invariance, not adopted as an additional rule.

## Computation

Roll model:

`Final = floor(raw x 1.6^(own Scale - 1) x 0.98 x 0.6^(D - 1))`

Generate each participant's Effect Levels normally; cancel matching Levels.
There is no post-roll Scale multiplier in this model.

Impact candidate:

`Final = floor(raw x 0.98 x 0.6^(D - 1))`

After generating each participant's output, convert both to a common magnitude
before cancellation. One higher-Scale Effect is provisionally worth1.6^gap
lower-Scale Effects:1.6 at one step and10.48576 at five. Report the remainder in
the defender's native comparison units:

`remainder = max(0, attack Effects x 1.6^(attack Scale - defense Scale) - defense Effects)`

The implementation compares integer-weighted magnitudes exactly, then divides
for reporting. No intermediate rounding, minimum-one rule, or extra baseline
Effect is introduced. These units are not physical quantities or adopted Load.

Since the impact candidate can produce fractions, report both:

- Positive: any offensive magnitude remains after cancellation.
- Full: at least one whole defender-scale comparison unit remains.

Full is a diagnostic threshold, not an adopted rule to discard smaller results.
How such fractions apply remains a substantive decision; the gap between these
columns must not be hidden by calling both a completed one-Level consequence.

Natural01 always succeeds for a permitted attempt and includes repeated
continuations. Natural00 supplies zero successful output; its independent
complications are not extra offensive Effects. Natural99 is ordinary.
Defensive surplus is measured for symmetry checks, not automatically inflicted
as a new attack; the existing fictional applicability and one-counter limit
are not replaced by the magnitude experiment.

## Results

All percentages are per exchange. Means are conditional on a positive offensive
remainder. Roll means count uncancelled generated Effect Levels; impact means
use the defender-scale comparison units above. They are not proven equivalent
physical damage. Roll remainders are whole numbers, so Positive and Full agree.

### D3

| Raw | Attacker:Defender Scale | Roll Positive | Impact Positive | Impact Full | Roll mean | Impact mean |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 80 | 2:1 | 39.46% | 26.04% | 24.33% | 2.76 | 3.11 |
| 80 | 1:2 | 18.22% | 22.12% | 13.19% | 2.09 | 1.28 |
| 80 | 6:1 | 99.00% | 27.97% | 27.96% | 24.51 | 21.62 |
| 80 | 1:6 | 0.28% | 20.19% | 0.19% | 2.12 | 0.20 |
| 160 | 2:1 | 71.15% | 46.99% | 43.48% | 4.45 | 4.61 |
| 160 | 1:2 | 18.92% | 33.64% | 24.71% | 2.75 | 1.89 |
| 160 | 6:1 | 99.00% | 55.94% | 55.93% | 52.78 | 33.90 |
| 160 | 1:6 | 0.56% | 24.70% | 0.24% | 3.41 | 0.33 |
| 320 | 2:1 | 92.13% | 73.99% | 69.16% | 7.47 | 6.57 |
| 320 | 1:2 | 4.79% | 24.99% | 18.12% | 3.04 | 2.07 |
| 320 | 6:1 | 99.00% | 98.99% | 98.99% | 107.17 | 64.52 |
| 320 | 1:6 | 0.99% | 1.00% | 0.12% | 6.79 | 0.64 |

### D10

| Raw | Attacker:Defender Scale | Roll Positive | Impact Positive | Impact Full | Roll mean | Impact mean |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 80 | 2:1 | 0.99% | 1.00% | 1.00% | 5.55 | 8.72 |
| 80 | 1:2 | 0.99% | 0.99% | 0.88% | 5.46 | 3.41 |
| 80 | 6:1 | 7.93% | 1.00% | 1.00% | 1.66 | 57.24 |
| 80 | 1:6 | 0.99% | 0.99% | 0.01% | 5.43 | 0.52 |
| 160 | 2:1 | 1.98% | 1.00% | 1.00% | 3.32 | 8.87 |
| 160 | 1:2 | 0.99% | 0.99% | 0.89% | 5.54 | 3.47 |
| 160 | 6:1 | 15.85% | 1.00% | 1.00% | 1.69 | 58.19 |
| 160 | 1:6 | 0.97% | 0.99% | 0.01% | 5.46 | 0.53 |
| 320 | 2:1 | 4.87% | 2.98% | 2.93% | 2.00 | 4.11 |
| 320 | 1:2 | 2.89% | 2.93% | 0.91% | 2.62 | 1.62 |
| 320 | 6:1 | 32.51% | 3.00% | 3.00% | 2.32 | 27.00 |
| 320 | 1:6 | 2.27% | 2.91% | 0.02% | 2.82 | 0.25 |

Every row's individual success, failed-defense subset, mean remainder per
exchange, and probability of at least ten target units are retained in the
companion `.results.json`. Percentages rounded to two places can obscure rare
natural01 reversals;99.00% does not assert that cancellation is impossible.

## Findings in ordinary language

### Reliability versus magnitude is a real tradeoff

At raw80/D3, impact-only leaves each actor at28% individual success. A five-step
larger attacker therefore cannot get through more than28% of the time, however
large its output multiplier becomes. Actual positive remainder is27.97%.
Under the roll model that larger attacker has99% individual success and nearly
99% penetration against the same smaller opponent.

At raw320/D3, impact-only already gives both actors99% success. Here a five-step
advantage produces98.99% penetration, nearly matching the roll model. Impact-only
does not inherently fail to represent dominance: its reliability depends on the
underlying roll, rather than Scale supplying that reliability.

### Tiny remainders are not automatically full consequences

At raw160/D3, a Scale1 attacker against a Scale6 defender in the impact model
has positive remainder24.70% of the time, but reaches a full target-scale unit
only0.24% of the time. Much of that positive remainder occurs when the larger
defense fails. Ordinary small-scale output is still small compared with the
target, even though it is uncancelled.

The roll model gives0.56% penetration in this case. Calling the impact result
24.70% equally effective attacks would conceal the unit difference. Conversely,
discarding all sub-unit output would silently adopt a new resolution boundary.

### Failed defenses remain consequential in both models

Both models leave the successful attack uncancelled when defense fails. Impact
conversion does not remove that opening: it changes the attack's magnitude.
For raw160/D3 and a Scale6 attacker against Scale1, attacks facing failed defenses
average54.69 uncancelled Levels in the roll model, versus35.77 target-scale
comparison units in the impact model. No additional complication is included.

In the reverse direction, the impact model's average against a failed larger
defense is only0.33 target-scale units. The roll model averages3.41 Levels when
its much rarer failed larger defense occurs. These are conditional severity
comparisons, not physical damage equivalencies.

### At very difficult checks, impact-only becomes rare but large

At raw160/D10, a five-step larger attacker gets a positive remainder15.85% of
the time under the roll model, averaging1.69 Levels when it does. Impact-only
retains approximately1% penetration but averages58.19 target-scale units in
that rare successful subset. All its successes begin with natural01 and its
continuation. This is a specific interaction with the accepted special-success
rule, not typical output on an ordinary successful die result.

## Assessment and decision boundary

Both approaches create a greater-versus-lesser Scale advantage. Their difference
is not whether Scale matters, but whether it also supplies reliability. With
the same x1.6 control, the roll model generally creates stronger separation in
the tested mid-capability contests; impact-only can approach the same dominance
once ordinary competence already makes successful rolls reliable.

The impact candidate additionally needs a usable treatment of fractional
converted output. No particular flooring, minimum-one, accumulation, or immunity
rule is recommended or adopted here. Its physical magnitude also remains open.

Recommendation: do not simply increase the impact multiplier to repair a
reliability difference. No multiplier on zero successful output can turn a
failed roll into a success. Choose whether high Scale itself should make success
more reliable, or whether competence should supply that reliability while Scale
magnifies successful outcomes. Then calibrate magnitude within that chosen
direction. Do not add both benefits automatically or adopt prices from this test.

This bounded comparison is complete. Further parameter sweeps would not decide
that design preference. No decision about final impact magnitude, shared-area
Scale references, or physical-unit mapping follows from these isolated contests.

## Verification

Run `node docs/tests/lens-unequal-scale-roll-versus-impact-test-v0.1.cjs`.
Add `--write-results` to regenerate the companion JSON results.

All48 scenario records pass assertions. Final Ratings use exact rational
arithmetic and final flooring. Magnitude comparisons use exact integer weights,
preserving cancellations at exact boundaries. The probability calculation
enumerates terminal natural01 paths after up to five repeated continuation01s;
omitted mass is1e-14 per actor, less than2e-14 per exchange. This is numerical
truncation, not a gameplay limit. Comparing one fewer repeated continuation
changes the mean remainder by less than6.95e-10 target units in these tests.

Checks cover probability mass, individual success, known Ratings, special01
edge cases, reversal symmetry, positive versus full-unit thresholds, probability
decomposition by failed/successful defense, one-step versus five-step direction,
Scale1 agreement of the models, and translated-Scale invariance of impact-only
controls. Actual natural00 complications and automatic retaliatory effects are
not included in offensive output.
