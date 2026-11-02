# LENS Area Based Warp Travel Test

Date: 2026-10-10

Status: exploratory response to Jamie's proposal that a fictional spatial travel mechanism require area-scale operation, preventing raw linear distance from overwhelming the covered-area ladder. Neither the mechanism, its timing, a transition threshold, nor the conversions below are adopted.

Later user clarification, 2026-10-11: the working comparison crosses the existing
area reference's end-to-end span every three seconds. No giant physical field,
extra volume calculation, or replacement speed ladder is required. The contrary
assumptions below are historical exploratory material, not current requirements.
See [complete results](../handoffs/lens-scale-complete-results-2026-10-11-v0.1.md).
Drive thresholds and classifications remain proposals.

## Question and governing scope

Jamie wants a travel mechanism that engages the surrounding dimensions of space, tracks area magnitude closely enough to preserve the shared Scale concept, and still supports practical stellar and intergalactic adventures. The earlier mathematical gap is relevant to this newly requested mechanism; it does not by itself establish a defect in the accepted travel rules.

The [accepted travel frame](../system/lens-system-baseline-draft-v0.1.md#ordinary-movement-and-actions) lets the Campaign Profile or capability/equipment description establish ordinary travel from its actual means. Higher Final Ratings do not universally become greater travel distances. Preserve Access, applicable Lenses, and normal uncertain or contested resolution. The [terminology reference](../system/lens-terminology-quick-reference-v0.1.md) supplies the matching travel, Scale, HOLD, HOLT and Profile distinctions.

The [working Scale model](lens-scale-1-50-working-scope-decision-v0.1.md) multiplies applicable magnitude quantities by ten per increment. The original meter-based distance fixture remains tenfold linear distance. An area-driven travel conversion would be an explicit proposed travel application or departure, not a claim that its resulting displacement still grows tenfold per increment. It does not authorize a general change to distance Difficulty, area Difficulty, ordinary ground movement or purchased Rank ceilings.

## Fictional mechanism to test

A warp drive must establish a coherent spatial envelope over its intended travel span. Its limiting field requirement grows with the square of that span. A field can operate in three-dimensional space while its limiting requirement follows area, such as the boundary of an envelope. This is a fictional field law, not a claim about established physical faster-than-light travel.

Doubling supported span therefore requires four times the field capacity. Tenfold field capacity increases supported span by the square root of ten, approximately 3.162. This aligns travel growth with the area ladder's equivalent-width growth.

## Direct area correspondence

For a first test, use the existing metric area fixture and its circular comparison width as the supported travel span:

```text
Native field area A(S) = 10^(S - 1) square meters
Supported travel span d(S) = 2 x sqrt(A(S) / pi) meters
Test travel rate = one supported span every three seconds
Trip time = trip distance / supported span x three seconds
```

The circle is the same comparison shape used in the planetary and cosmic area tests. Supported depth remains a property of the actual manifestation. This introduces no independent cubic-meter budget. It also introduces no automatic Effect expenditure, free movement allowance, access to warp travel, or permanent drive timing. The three-second travel step is a comparison assumption, not an adopted consequence of the combat round.

| Effective Scale in the test | Supported span per step | Four light-year trip | 100,000 light-year galaxy crossing |
| --- | ---: | ---: | ---: |
| 26 | 0.000377 light-years | 8.84 hours | 25.20 years |
| 30 | 0.03772 light-years | 5.30 minutes | 92.05 days |
| 31 | 0.11928 light-years | 1.68 minutes | 29.11 days |
| 34 | 3.77193 light-years | 3.18 seconds | 22.09 hours |
| 36 | 37.71933 light-years | 0.318 seconds | 2.21 hours |
| 40 | 3,771.93 light-years | 0.00318 seconds | 79.53 seconds |

A 2.5-million-light-year comparison trip takes 2.30 days at Scale 36. At Scale 40, a fixed 92-billion-light-year span takes 2.32 years. These are steady hypothetical travel times; the test does not decide actual route preparation, acceleration, obstacles, fuel, interruption or other narrative requirements.

The familiar 100,000-light-year Milky Way and 92-billion-light-year observable-universe benchmarks are from [NASA](https://www.nasa.gov/science-research/astrophysics/how-big-is-space-we-asked-a-nasa-expert-episode-61/). Use approximately 9.46 x 10^15 meters per light-year. The four-light-year and 2.5-million-light-year trips are rounded comparison spans.

At one span per three seconds, this direct area model first exceeds light speed at integer Scale 19: Scale 18 is approximately 0.397c and Scale 19 is approximately 1.255c. Scale 20 is approximately 3.967c. The mathematical light-speed crossing lies near Scale 18.80; this does not adopt fractional Scales or a mandatory warp threshold. [NIST's exact light speed](https://physics.nist.gov/cuu/Constants/Value/c.html) is 299,792,458 meters per second.

## Optional earlier travel normalization

If ordinary galaxy crossings should take hours within the proposed Star System band, test a different normalization. Retain the raw linear reference through Scale 10, then make subsequent travel growth depend on area:

```text
For S at or above 10:
Supported travel span = 10^9 x 10^((S - 10) / 2) meters
Test travel rate = one span every three seconds
```

The selected Scale 10 anchor is near the raw fixture's light-speed boundary: 10^9 meters per three seconds is approximately 1.112c. It is a deliberately chosen rounded transition, not the intersection of the raw area and distance ladders. A mechanism requiring exactly c at transition would use a correspondingly adjusted anchor.

| Scale | Supported span per step | Galaxy crossing |
| --- | ---: | ---: |
| 25 | 3.343 light-years | 24.93 hours |
| 26 | 10.571 light-years | 7.88 hours |
| 28 | 105.708 light-years | 47.30 minutes |
| 30 | 1,057.082 light-years | 4.73 minutes |

This normalization keeps travel span approximately 28,025 times the native area fixture's circular width after transition. Its growth matches area, but its physical widths do not become equal. That retained offset is a fictional travel conversion requiring explicit selection; it must not be hidden as a natural convergence.

## Result

The unmodified raw linear distance and covered-area comparison widths coincide only near the starting reference. They do not naturally meet again at a stellar threshold.

Direct area correspondence nevertheless supports neighboring-star travel on an hours-to-minutes timescale in the upper proposed Star System band, galaxy crossings on a days-to-hours timescale in the proposed Interstellar band, and wider cosmic travel at higher Scales. The optional light-speed normalization moves convenient galaxy crossings downward at the cost of an explicit persistent conversion offset.

Both tests preserve tenfold area or field capacity and distinguish it from the resulting linear displacement. The user's choice between direct correspondence and normalized travel, and the actual travel timing and means, remains open. No governing source, setting, character or app file was changed.
