# Level 14 — Mechanical Build and Integration: sources, figures and provenance

Nineteen lessons, 855 minutes (14.25 h), nineteen with code, 5480 lines of
listed source across nineteen artefacts. Every figure quoted in a lesson
appears in the output of one of them, every artefact exits 0, and the hashes,
run times and output widths are in `l14-build-record.md`, produced by
`t/verify14.py` rather than typed.

Level 13 simulated a machine. Level 14 tries to buy, make and assemble it, and
the change of question changes what a figure can be. A simulation can run on
assumptions; a parts list cannot be bought with them. This file records which
class every figure belongs to, because the commonest way a build document
misleads is by printing a vendor's number and an author's guess in the same
column.

## 1. What kind of number is it?

**Published and checked against the vendor.** Four bought components were
chased to a vendor and only one had a mass stated by its own manufacturer: the
Arduino Mega 2560 Rev3 at 37 g, against Pololu's 36 g for the same board. The
RPLIDAR A1M8's 170 g comes from a distributor datasheet, and the 190 g widely
quoted for it is the A2, a different scanner, while 318 g retail listings are
the packaged kit. The Raspberry Pi 4 Model B has no mass in the Raspberry Pi
product brief at all; third parties say 50, 60 and 68 g. The Camera Module 2
has none on the product page; two retailers say just over 3 g and a third says
28 g. So of four parts, one vendor figure, one distributor figure and two
estimates — and that ratio is the real result of topic 2's audit.

**Published and mutually contradictory.** The battery is the clearest case.
Five 12.8 V 30 Ah LiFePO4 packs were found with published dimensions, and they
do not describe one object: 166 x 175 x 125 (RPower LFP12300 datasheet, with
the height taken from the product page rather than the datasheet), the same
case as Tayna SLAUMXLI30-12 at 3.9 kg against RPower's 3.70, 223 x 95 x 175
(ACCU-24), 221 x 95 x 175 (Mentech, family datasheet), and 7.10 x 2.99 x 7.55
inch (Enjoybot, converted here). BCI Group U1 is carried alongside as the
reference the lithium drop-ins are built to: Yuasa gives 195 x 130 x 183 and US
Battery 195 x 130 x 181 for the lead-acid group. Topic 8's result — that none
of the six fits the envelope the mass model allotted — rests on that whole
spread rather than on any one row.

Nursery trays are the same shape of problem. Published mat-type trays run 300 x
600 outside and 280 x 580 x 30 inside (Siam Kubota, Thailand), and a quoted
transplanter seedling box width of 285 mm sets the figure independently. The
project's own tray is 450 mm long, so no published mat goes in at any
orientation, which is topic 13's finding and is a fact about published sizes
rather than about this tray.

**Published stock and standard sizes.** Topic 4's sheet table is published
supplier stock, and its point is that the word standard does not pick one list:
the sizes differ by region and two of them that are both called standard are not
the same size. Cutting speeds for HSS in aluminium are published ranges, and
the drill speed formula that consumes them is exact while its input is not.

**Computed in this project.** The 0.1932 m centre of mass and the 47.4 degree
static tipping angle (level 13 topic 2, corrected by correction 38), the
514.29 N of tractive force and 10.2857 Nm at the wheel (topic 1), the 4082.4 g
chassis blank (topic 2), the 0.0199 ohm branch resistance and the 0.332 to
0.499 allocation band (topic 10), the 1.500 mm worst-case tolerance stack
(topic 4), the 1.092 m/s runaway top speed and 0.144 J of bus energy (topic 19).
All reproducible by running the named artefact. The hazard of the class is
inherited: a computed figure is exactly as good as what it was computed from,
and correction 38 moved four artefacts at once precisely because they all
imported the same wrong datum.

**Derived from geometry and a published density.** Every mass in the bill of
materials that can be is, in code rather than written down: plates, shells,
tubes, screws, nuts and washers, from RHO_AL 2700, RHO_CU 8960, RHO_SS 7900,
RHO_PP 946, RHO_ABS 1040 and RHO_PVC 1400 kg/m3, all nominal reference values
and none a measurement. Copper resistivity is the IACS 1.724e-8 ohm m for
commercial annealed copper at 20 C, and AWG diameters come from the defining
formula 0.127 mm x 92^((36-n)/39) rather than a table.

**Design figure or illustrative range.** The word illustrative appears forty-three
times in the nineteen lessons, which is a count of labels and not of distinct
figures, but it is the right order of magnitude. The largest are the soil
parameters (kc 2000, kphi 200000, n 0.8), grip 0.20 to 0.60, rolling resistance
0.05 to 0.30, the plug adhesion and root strength ranges of topics 15 and 16,
the continuity threshold and meter resolutions of topic 18, and the gearmotor
masses, bus capacitance, path resistances and reaction times of topic 19. Each
is swept rather than chosen wherever the answer moves with it, and where the
answer does not move that is stated as the result.

**Absent.** The class level 13 did not need. No crimp or contact resistance is
published in anything read for this project, which topic 10 recorded as the
largest gap in its own result. No extraction force, adhesion or root strength
for a rice nursery plug was found in four searches, which is why topics 15 and
16 sweep instead of answer. No input capacitance is published for any board
here. No gearmotor exists in the parts list at all (correction 39). A figure
that does not exist is reported as not existing, and none of those blanks was
filled with a plausible number.

## 2. Where each topic's figures come from

| # | topic | dominant class | the figure that carries it |
|---|---|---|---|
| 1 | Component selection | computed on design figures | 514.29 N tractive, AWG 14 branch |
| 2 | Bill of materials | geometry and density, 4 vendor checks | 26.60 kg reconciliation |
| 3 | Procurement | design intent, no prices at all | lead time ordering |
| 4 | Fabrication | published stock sizes and speeds | 1.500 mm tolerance stack |
| 5 | Chassis assembly | computed geometry | 4 of 8 patterns covered |
| 6 | Motor installation | computed, published alloy proof | bracket margin 7.6 |
| 7 | Steering assembly | computed on design figures | Ackermann error |
| 8 | Battery installation | five contradictory vendor packs | 0 of 6 fit |
| 9 | Electronics mounting | computed, Pi and Arduino outlines | 0.350 mm left |
| 10 | Wiring harness | computed, IACS copper | 0.332 to 0.499 band |
| 11 | Sensor installation | computed, Slamtec A1 spec | mast 26x clear |
| 12 | Camera installation | computed, Sony IMX219 geometry | 204 to 249 px |
| 13 | Seedling rack | published Kubota mat sizes | no mat fits at all |
| 14 | Seedling feeder | computed from the 250 ms cycle | 4d/t^2 |
| 15 | Seedling picker | ILLUSTRATIVE, nothing published | 0 to 20 kPa |
| 16 | Planting mechanism | ILLUSTRATIVE, same gap | ratio crosses 1 at 64.4 kPa |
| 17 | Mechanical alignment | computed, imported from topic 5 | authority exactly 1.0 |
| 18 | Electrical verification | illustrative thresholds, computed budget | 9773x below |
| 19 | Initial startup | absent part, illustrative sweeps | no gearmotor in 25 lines |

## 3. Figures corrected after being checked

Three corrections in this level changed a published lesson rather than only a
comment, and all three are in `l13-build-record.md`, which carries the project's
single corrections ledger:

**Correction 37**, the battery mass. The bill of materials carried 4790 g while
the paragraph above it derived 4840 g by scaling the top of a published 3.20 to
4.40 kg range to 33 Ah, and the lesson had published 4.84 kg. The derivation is
the documented source and the constant was the undocumented one, so the
constant moved and fourteen figures in the topic 2 lesson moved with it.

**Correction 38**, the ground datum, found by topic 8 asking where the battery
mounts. `robot_model.py` stated the body origin's height above the ground twice,
120 lines apart, and the two disagreed by a wheel diameter. The centre of mass
went from 0.1132 to 0.1932 m, static tipping from 61.7 to 47.4 degrees, and the
headroom table beside it had been 80 mm generous for four topics. It had reached
four further artefacts without a single contradiction appearing, because they
all imported it.

**Correction 39**, the absent gearmotor, found by topic 19 asking what gets
plugged in. It is recorded in `bom.py` and deliberately not propagated: adding a
motor line means choosing a mass nobody has, and 26.60 kg is the design of
record across two levels. Choosing it is a decision, not a correction.

## 4. What is still open

- The chassis plate thickness. The mass model gives it a 12 mm envelope; topic
  2 priced a 6 mm blank whose 4082.4 g is what reconciles against the block's
  4.20 kg. Topic 4 raised it as a stiffness question and it is still unanswered;
  topic 19 reports both stand heights rather than choosing.
- The gearmotor: mass, size, cost, stall current at temperature, gearbox
  breakaway torque. Topic 19 showed the last of those decides whether a slow
  first motion is commandable and that the only model available has no term for
  it.
- Crimp and contact resistance, which topic 10 named and topic 18 showed the
  project has no instrument to measure.
- Current balance across the four motors, listed as a test in topic 18 and given
  no tolerance anywhere.
- Connector count and placement, which topic 19 showed decides how finely a
  bring-up can be staged and which topic 10 never specified.
- Every soil property. Nineteen topics rest on kc, kphi, n, grip and rolling
  resistance, and not one of the five has been measured.

## 5. The honest summary of the level

Nineteen topics found a missing gearmotor, a missing fuse, a missing switch, a
missing disconnect, a missing precharge, a missing cable entry, a missing stand,
a voltage budget spent twice, a datum error of 80 mm, a battery that fits in
none of its six candidate envelopes, a nursery mat that fits in no orientation,
a tolerance stack with 0.350 mm left and an alignment authority of exactly 1.0.

Not one of them needed an instrument, and not one measurement was taken. That is
the level's own conclusion, reached independently in topic 18 and topic 19: an
audit finds things that are absent and a measurement finds things that are
wrong, this project has done one side of that thoroughly and the other side not
at all, and further auditing does not move across.
