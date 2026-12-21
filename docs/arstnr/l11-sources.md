# ARSTNR level 11 — source notes

Agricultural Engineering and Rice Transplanting, clause 3.11. Unlike level 10,
this level is agronomy and mechanical engineering, so the figures have to come
from published sources rather than from simulations written for the lesson.
Every figure below is recorded with where it came from and how far it can be
trusted. Anything not verified here must be labelled as illustrative in the
lesson or left out.

Chapter mapping, which matches the specification topic order exactly:

| ch | title | topics |
|----|-------|--------|
| 1 | The crop | rice-cultivation-fundamentals, rice-nursery-preparation, rice-seedling-development |
| 2 | What the machine picks up | nursery-trays, seedling-mats, seedling-density, root-mat-characteristics |
| 3 | Where it goes in the ground | transplanting-methods, planting-depth, row-spacing, hill-spacing, seedlings-per-hill |
| 4 | The field under the wheels | soil-preparation, flooded-rice-fields, soil-resistance, mud-resistance |
| 5 | Doing it well | seedling-handling, planting-quality-assessment |

18 topics, 5 chapters, 3 + 4 + 5 + 4 + 2 = 18. Confirmed against
`js/data-arstnr-srs.js`.

---

## Nursery trays and seedling mats

**Tray footprint 580 x 280 mm.** Two independent research sources use exactly
this, which makes it safe to teach as the common mat size:

- CIGR Journal: a plastic tray of 580 x 280 x 25 mm, and the paper states that
  this tray size suits a 30 cm line-to-line spacing. That sentence is worth
  quoting, because it links the tray to the row spacing, which is the point of
  chapter 2.
- A Bangladeshi study of mat-type seedlings for Aman rice raised seedlings in
  plastic trays of 280 x 580 x 25 mm for a Daedong walk-behind transplanter.

**Mat soil layer 20 to 25 mm.** Reported as the usual thickness in two places.
The 25 mm tray depth in the research sources matches it.

**Depth varies by supplier, and inner against outer is not always stated.**
Manufacturer listings for the same 580 x 280 footprint give 15, 20, 25 and
30 mm, and one lists 580 x 280 x 30 mm as an INNER size with a 600 x 300 x
32 mm outer size. A supplier guide warns that a transplanter designed for a
580 x 280 mm mat may not reliably feed a 600 x 300 mm tray even though the
difference looks small, and advises recording actual tray dimensions and
tolerances because the same machine model can be specified differently in
different markets.

That warning is a lesson in itself and belongs in the nursery-trays lesson: the
mat is a mechanical interface, and a 20 mm discrepancy in a 580 mm part is a
feeding failure rather than a tolerance.

**A rice-hull seed-mat** used in a Japanese study measured 280 x 580 x 15 mm
and weighed 450 g, which gives a usable mass figure for the seedling-handling
lesson.

Sources:
- https://cigrjournal.org/index.php/Ejounral/article/download/9979/4549/47401
- https://www.researchgate.net/publication/393660510_Mat_Type_Seedlings_Properties_Analysis_of_High_Yielding_Aman_Rice_Varieties_for_Mechanical_Transplanting
- https://www.tandfonline.com/doi/pdf/10.1626/pps.11.108
- https://www.plantingtrays.com/news/how-to-match-rice-seedling-trays-with-transplanter-specifications.html

---

## Row spacing, hill spacing, planting depth

**Row spacing 30 cm** is the figure every source agrees on for Asian
transplanters, and the CIGR tray paper ties the 580 x 280 mm mat to it.

**Hill spacing is a discrete set of machine settings, not a continuous
adjustment.** A KW4 transplanter specification sheet lists hill spacings of
12, 14, 16, 18 and 21 cm with a paired hill count of 28, 24, 21, 19 and 16 per
square metre. The arithmetic checks out at 30 cm rows: 1 / (0.30 x 0.12) =
27.8 and 1 / (0.30 x 0.21) = 15.9, so those counts are the machine rounding its
own geometry. That is a good worked example for the hill-spacing lesson and the
arithmetic is independently checkable, which is what makes it usable.

CAUTION: that sheet is hosted on a document-sharing site, not by the
manufacturer, and its planting-depth row reads "7 to 37 (5 settings)" with no
unit stated. Do not quote the depth from it. Treat the spacing figures as
corroborated by the independent sources below and the depth figures as
unverified.

**Density from other sources.** A Philippine DOST technology page gives hill
spacing 12 to 18 cm, row spacing 30 cm and 24 hills per square metre. The CSISA
mechanical transplanting manual gives an optimum of 26 to 28 hills per square
metre with 3 to 4 seedlings per hill.

**Planting depth.** The CSISA manual gives 0 to 6 cm adjustable. Another source
reports a transplanting depth of 20 to 30 mm. Those are consistent: the machine
range is 0 to 60 mm and the working figure is 20 to 30 mm.

Sources:
- https://csisa.org/wp-content/uploads/sites/2/2014/06/CSISA-Mechanical-Transplanting-of-Rice-Manual-FINAL.pdf
- https://tapitechtransfer.dost.gov.ph/technologies/agricultural-productivity/rice-transplanter
- https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12146203/
- https://www.studocu.com/ph/document/mindanao-state-university/all-areas-recalled/kw4-rice-transplanter-specifications-and-working-principles/144440478 (secondary, depth unverified)

---

## Soil and mud resistance

No single authoritative bearing-capacity threshold for rice transplanters was
found, and the lesson must say so rather than invent one.

**Cone index bands.** A thesis on puddled soil characteristics cites 243 kN/m2
as soft soil and above 490 kN/m2 as firm. Cone index in kPa and kN/m2 are
numerically equal, so these are directly comparable to kPa figures. The same
work notes that puddled soil strength falls after puddling and recovers as the
soil settles, which is the mechanism behind the settling-time advice in the
soil-preparation lesson.

**Sinkage.** One field study reports a sinkage of 3.6 cm for a self-propelled
transplanter with a draft of 30.28 kgf. Another found a transplanter sinking too
deeply in soft, poorly settled soil, which changed the plant spacing — that is
the link from chapter 4 back to chapter 3 and is worth making explicit.

**Sinkage capacity.** A puddling study measured sinkage capacity in kPa, found
all treatments well below 100 kPa, and judged that this imposed no restriction
on transplanting.

**Contact pressure.** A European soil-disturbance paper cites a 20 kPa contact
pressure threshold as a track design standard for protecting soil structure.
Note for the lesson: this is a different criterion from bearing capacity and
should not be mixed with it.

**Measurement note.** Cone index used for traction prediction is normally
averaged over the depth corresponding to maximum tyre sinkage, not taken at a
single depth. Worth stating, because a single-depth reading is the usual
mistake.

Sources:
- https://krishikosh.egranth.ac.in/server/api/core/bitstreams/bcc478c8-ac9e-4f4d-bfb0-3e2275a91ba2/content
- https://krishikosh.egranth.ac.in/server/api/core/bitstreams/470a108f-4705-404f-aa35-d71e9884504f/content
- https://scispace.com/pdf/the-effect-of-soil-puddling-on-the-soil-physical-properties-2l6v8wv18u.pdf
- https://hau.repository.guildhe.ac.uk/id/eprint/17528/1/David%20White%20soil%20disturbance%20upload.pdf
- https://bioinfopublication.org/files/articles/9_45_5_IJAS.pdf

---

## Planting quality assessment

This is the one topic in level 11 with an actual published standard, which
makes it the anchor of chapter 5.

**Standard.** The Philippine National Standard PNS/PAES 152:2010 for mechanical
rice transplanters sets the acceptable percentage of missing hills at not more
than 10 per cent. PAES 151:2010 caps damaged hills at 10 per cent as well. No
comparable published limit for floating or buried hills was found in these
results, and the lesson must say that rather than imply one exists.

**Definitions, which are consistent across sources.**
- Missing hills per cent = hills without seedlings / total hills x 100.
- Floating hills per cent = floating hills per m2 / total hills per m2 x 100.
- Buried hills are seedlings completely under the soil after transplanting.
- Planting efficiency = (1 - missing hills per m2 / total hills per m2) x 100.

**Reported field values, which are examples and not benchmarks.** Three studies
report missing, floating and buried or damaged hills as: 9.5, 3.0 and 2.0 per
cent; 9, 6 and 2.5 per cent at 25-day-old seedlings; and a best case of 2.92,
1.83 and 0.27 per cent. Different machines, different conditions. The spread
itself is the teaching point: the 10 per cent limit is not generous, because two
of those three studies sit just inside it.

**Cause noted in one source:** allowing the soil to settle after puddling
reduces buried hills, which ties chapter 5 back to chapter 4.

Sources:
- https://www.researchgate.net/publication/354402423_Performance_evaluation_of_self-propelled_rice_transplanter
- https://www.researchgate.net/publication/382682059_Performance_Evaluation_Of_Self-propelled_Rice_Transplanter_For_Impact_Study_On_Rice_Cultivation
- https://www.openaccessjournals.com/articles/evaluate-the-performance-of-selfpropelled-rice-transplanter-and-study-the-impacts-on-rice-cultivation.pdf
- https://csu.org.ph/jpas/article/download/42/44/180

---

## Seedling age, height, seed rate and trays per hectare

The sources agree on the shape and differ on the numbers, mostly because tray
size and seeding method vary. The lesson must present these as ranges with the
reason for the spread, not as one figure.

**Seed rate per tray.** Conventional mat practice is 120 to 150 g per tray. A
Boro-season Bangladesh study found 150 to 160 g per tray best. A Pakistani
field survey of actual farmer practice averaged 95 g per tray, which is a useful
contrast: the recommendation and the practice differ by a third.

**Seedling age.** IRRI gives 15 to 21 days after seeding. An operational manual
gives an optimum of 14 to 18 days. The conventional mat-tray review gives 20 to
25 days. The Boro study says within 25 to 30 days to limit mortality. The
Pakistani survey measured an average of 23.71 days in practice. So: the
published optimum is in the middle teens and actual practice runs a week older,
which is worth saying plainly.

**Seedling height.** An operational manual gives 18 to 20 cm before
transplanting, with mat thickness 1.5 to 2 cm, which corroborates the 20 to
25 mm figure from the tray sources.

**Trays per hectare.** 420 per hectare for the conventional 120 to 150 g rate.
375 to 450 falling to 120 to 180 under dense seeding at 250 g per tray with
15-day seedlings. The Pakistani survey measured 237.98 per hectare. IRRI gives
750 per hectare for a modified mat nursery, which reflects a different tray
size, and that discrepancy is the lesson: a tray count is meaningless without
the tray dimensions beside it.

Sources:
- http://www.knowledgebank.irri.org/step-by-step-production/growth/planting/transplanting
- http://www.knowledgebank.irri.org/step-by-step-production/growth/planting/how-to-prepare-the-seedlings-for-transplanting
- https://csisa.org/wp-content/uploads/sites/2/2014/06/Operational-Manual-for-Mechanical-Transplanting-of-Rice.pdf
- https://www.scirp.org/journal/paperinformation?paperid=113057
- https://researcherslinks.com/articles/economic-viability-profitability-analysis-mechanical-transplanting-4944
- https://doi.org/10.3390/agronomy15071616

---

## Water depth, settling time and puddling

**Water depth at transplanting.** The CSISA operational manual gives 1 to 2 cm
of standing water at planting. Several sources set a ceiling near 2.5 cm,
citing reduced drag on a self-propelled transplanter. One review gives 3 to
4 cm as easier for machine operation. The sources do not agree, and the lesson
should give 1 to 2 cm as the manual figure and name the disagreement rather
than average it away.

**Settling time after puddling.** 12 to 24 hours in the CSISA manual, 12 to 48
hours by soil type in one review, and 48 hours found suitable for a
self-propelled transplanter in two Indian studies, one of them for a rotary
puddler at one pass. Range 12 to 72 hours across the literature. This is the
figure that ties chapter 4 to chapter 5, because settling reduces buried hills.

**Puddling index.** Measured from settled soil-water samples; reported values
run roughly 50 to 80 per cent across puddling methods.

**Puddle depth.** About 5 cm commonly cited, with 5 to 7 cm at 3 to 4 passes in
another source.

Sources:
- https://csisa.org/wp-content/uploads/sites/2/2014/06/Operational-Manual-for-Mechanical-Transplanting-of-Rice.pdf
- https://www.scirp.org/pdf/as_2022020914340397.pdf
- https://krishikosh.egranth.ac.in/server/api/core/bitstreams/bb40f87a-a312-4781-b6cf-7fe02ad3ce0a/content
- https://www.researchgate.net/publication/260387275_Effect_of_Puddling_on_Puddled_Soil_Characteristics_and_Performance_of_Self-propelled_Transplanter_in_Rice_Crop
- https://bdwre.com.my/archives/1bdwre2022/1bdwre2022-21-34.pdf

---

## The picking mechanism, which is the mechanical heart of the level

This is the best-sourced engineering content found so far, and it has arithmetic
a learner can check, which is what the course needs.

**Mechanism type.** Most planting devices on power-operated transplanters are
crank-and-rocker four-bar linkages. The planting finger is moved by the linkage
and must pass through a slot in the seedling gate while picking.

**Worked link lengths** from a laboratory transplanter study: crank OA =
56.25 mm, coupler AB = 280.6 mm, follower BC = 85 mm, fixed link OC = 300 mm.

**Grashof check, which is independently verifiable and should be the exercise.**
The condition is s + l <= p + q, where s is the shortest link and l the longest.
Here s = 56.25 and l = 300, so s + l = 356.25, and p + q = 280.6 + 85 = 365.6.
356.25 <= 365.6, so the condition holds by 9.35 mm and the crank can make a full
rotation. A learner can confirm that in one line, and it is the difference
between a mechanism that turns and one that jams.

**Separating needle geometry** from a design table: needle width 12.5 mm, depth
of needle entering the gate 17 mm, distance from crank centre to needle tip
400 mm.

**Not found.** No source in these results gives the seedling block size in
millimetres, and no source gives root mat tensile strength. For those two the
lesson should teach the measurement rather than quote a figure, and say that the
figure was not found. The block size can in part be derived from the tray
width and the number of picks across it, and that derivation belongs in the
lesson as a derivation, labelled as one.

Sources:
- https://cigrjournal.org/index.php/Ejounral/article/download/2980/2024/11969
- https://krishikosh.egranth.ac.in/server/api/core/bitstreams/4123d0c1-ba30-4b72-be42-bf6c24a1f80f/content
- https://www.sciencedirect.com/science/article/abs/pii/S0094114X01000714
- https://home.iitk.ac.in/~nsinha/TA202A-Sample-Rice_Transplanting_Machine_Group_44_V3.1.pdf

---

## Rice growth stages

**Three phases:** vegetative from germination to panicle initiation,
reproductive from panicle initiation to heading, ripening from heading to
maturity.

**Durations in the tropics,** from an IRRI-based factsheet: reproductive phase
approximately 35 days, ripening phase about 30 days. The difference in total
duration between short and long varieties is carried almost entirely by the
vegetative phase, which is the fact worth teaching: a 105 to 120 day variety and
a 150 day variety have nearly the same last 65 days.

**Tillering** usually begins at the fifth-leaf stage. In short-duration
varieties maximum tillering, stem elongation and panicle initiation happen
almost together; in a long-duration variety they are sequential.

**IRRI stage code:** 1 germination, 2 seedling, 3 tillering, 4 stem elongation,
5 booting, 6 heading, 7 milk, 8 dough, 9 mature grain.

CAUTION: day ranges differ across sources and several of the pages found are
secondary. Quote the 35 and 30 day figures as the IRRI-based factsheet gives
them and do not invent a vegetative-phase number.

Sources:
- https://rkbassam.aau.ac.in/uploads/factsheets/pdf/66576da6e47e2.pdf
- https://www.uaex.uada.edu/publications/pdf/mp192/chapter-2.pdf
- https://cropgenebank.sgrp.cgiar.org/images/file/management/rice.pdf

---

## Nursery bed preparation, for rice-nursery-preparation

Two different standards, and the lesson has to keep them apart, because a
machine-transplanting nursery is not an IRRI hand-transplanting nursery.

IRRI modified mat nursery, hand-transplanting standard:
- Wooden frame 0.5 m long, 1 m wide, 4 cm deep, divided into 4 equal segments,
  laid on a plastic sheet or banana leaves and filled with the soil mix.
- 100 m2 of nursery for each 1 ha to be planted.
- Soil mix about 4 m3 per 100 m2 of nursery, made of 70 to 80 per cent soil,
  15 to 20 per cent well-decomposed organic manure, 5 to 10 per cent rice hull
  or rice hull ash.
- Source: IRRI Rice Knowledge Bank, modified mat nursery fact sheet,
  http://www.knowledgebank.irri.org/training/fact-sheets/crop-establishment/modified-mat-nursery

IRRI conventional wet and dry beds:
- About 1 m wide, convenient length, soil raised 5 to 10 cm.
- Source: IRRI Rice Knowledge Bank, nursery systems,
  http://www.knowledgebank.irri.org/step-by-step-production/growth/planting/transplanting/nursery-systems

Mechanical transplanting variant (this is the one this level teaches):
- Bed 30 m2, 1.5 m wide by 20 m long, sized to suit the plastic sheet, for one
  acre. Mat thickness 1.5 to 2 cm. Bed cut down to 2 to 3 cm.
- Source: CSISA, Operational Manual for Mechanical Transplanting of Rice,
  https://csisa.org/wp-content/uploads/sites/2/2014/06/Operational-Manual-for-Mechanical-Transplanting-of-Rice.pdf

Raised seed beds, Indian extension guidance:
- 1.0 to 1.5 m wide, convenient length, with 30 cm wide irrigation and drainage
  channels between beds.
- Source: Rice Knowledge Management Portal, nursery management,
  http://www.riceportal.in/extension-domain/national/production-know-how/nursery-management

Note for the lesson: the 1 m figure and the 1.5 m figure are both correct and
belong to different jobs. A learner who reads one number without its context
will build the wrong bed. The lesson states the job first and the width second.

## Picking force and root mat strength, for root-mat-characteristics

No general published figure for rice seedling mat tensile strength was found.
What was found is better than nothing and is enough to teach from.

**The margin, which is the teaching point.** A study cited in a rice
transplanter design paper concludes that the tensile force, the force at which
the seedling breaks, is much greater than the force required to pull the
seedling out of the tray. So the mechanism is not normally limited by the plant
breaking. Quote this as a direction, not a number: the sources give no
rice-specific pair of values.

**One measured pick-up force.** A mechanism study reports the highest pick-up
force resistance at the lowest speed, 0.5 mm/s, at low moisture content, and the
lowest value of 1.4 N at 10 mm/s under high moisture content. Both speed and
moisture move it, and the direction is the useful part: faster and wetter is
lighter work.

**Blanket mat against pot seedlings.** In blanket-mat transplanting the
seedlings are picked by CUTTING the root system, not by pulling it out whole.
This matters: for a blanket mat the relevant property is how cleanly the mat
cuts and holds together, not how strongly a root resists being drawn out.

**What the needle load depends on.** A pot-seedling study found the maximum
workload of the picking needle significantly affected by root-system shape and
by the soil-bonding strength of the seedlings. A pot-mat tray study found that a
higher root entwining force was more conducive to forming a carpet structure
suitable for mechanical transplanting.

**NOT rice, recorded only as an analogy.** A teff study measured seedling
tensile strength of roughly 12 to 19 N and reported that every value exceeded
the forces applied by the transplanter. Teff is not rice. This is recorded to
show the shape of the result, and the lesson must say it is a different crop.

CONCLUSION FOR THE LESSON: there is no published rice mat tensile strength to
quote, so the lesson states that and teaches the measurement instead, with the
1.4 N figure and its conditions as the one anchor, and the cutting-against-
pulling distinction as the thing that decides which property to measure at all.

Sources:
- https://www.researchgate.net/publication/282302226_Determination_of_force_acting_on_the_rice_transplanter_finger
- https://www.researchgate.net/publication/377711694_Design_and_Development_of_Rice_Pot-Seedling_Transplanting_Machinery_Based_on_a_Non-Circular_Gear_Mechanism
- https://doi.org/10.3390/agronomy15071616
- https://www.plantingtrays.com/news/guide-to-rice-tray-dimensions-hole-design-and-seedling-mat-release.html

## Picking geometry and block size, for transplanting-methods and seedlings-per-hill

Still no production standard found. These are specific studies and small
machines, and the lesson must present them as examples rather than standards.

- Pick-up depth 35 mm into the root mass gave a 91.67 per cent success rate in a
  bench test. The same source set 40 mm as a limit so the needles do not strike
  the seedling box.
- A three-row pull-type study tested mat thicknesses from 10 to 35 mm, used a
  40 x 25 mm seedling tray cell, and a picker finger width of 3 mm. It reports
  that a 2 mm finger width caused high seedling mortality; the exact wording of
  that claim was not confirmed and the lesson should attribute it loosely.
- A design study set the tray horizontal dimension at 280 mm so it would fit a
  285 mm seedling box. That corroborates the 280 mm width from chapter 2 and
  gives a 5 mm clearance, which is a useful number in its own right.

Sources:
- https://www.researchgate.net/publication/283662646_Modern_design_theory_and_method_of_rice_transplanter
- https://www.researchgate.net/publication/286901387_Design_and_development_of_three-row_improved_pull-type_rice_transplanter_for_small_farmers

## Row spacing is fixed and hill spacing is selectable, CORRECTION

An earlier note in this file treated 30 cm row spacing as a single researched
figure and later searching turned up 200 mm and 250 mm elsewhere, which looked
like a contradiction. It is not. Checked against manufacturer pages:

- Kubota KW6, six-row walk-behind: row spacing 30 cm, hill spacing 12 to 21 cm,
  seedling height 10 to 25 cm, 5 HP, planting speed 0.47 to 0.85 m/s.
- Kubota KNP-4W and KNP-6W: row spacing 30 cm. KNP-6W hill spacing listed as
  the discrete set 12, 14, 16, 18, 21 cm.
- Yanmar YR60D, six-row self-propelled: 30 cm between rows, plant spacing 28,
  20, 17, 15, 12 cm. Note this is a DIFFERENT discrete set from Kubota.
- Yanmar YP 220, walking-type mat transplanter: 30 cm row spacing (UNESCAP).
- An Indian market guide reports row spacing fixed at 25 to 30 cm, with one
  table giving a broader 25 to 33 cm.

The 200 mm figure is a manual six-row unit and the 250 mm is an experimental
three-row design. Neither is a commercial mat-type machine.

THE STRUCTURAL POINT FOR CHAPTER 3: on these machines row spacing is ONE FIXED
NUMBER and hill spacing is a SELECTABLE SET, and the two sets differ between
manufacturers. Chapter 3 is built on that asymmetry. The 580 x 280 mm tray
suiting 30 cm line-to-line spacing, from the CIGR paper, is the same fact seen
from the nursery end.

Sources:
- https://www.kubota.com.mm/en/products/transplanter/kw6/index.html
- https://agrisolutions.escortskubota.com/rice-transplanter/knp-6w
- https://www.yanmar.com/en_th/agri/products/rice_transplanter/yr60d/
- https://repository.unescap.org/server/api/core/bitstreams/425dd603-aa3c-476a-b00f-caab85c6cf46/content

## Manual against mechanical transplanting, for transplanting-methods

The spread across studies is wide and the spread IS the lesson. Do not average
these.

**Labour, man-hours per hectare.** Manual: 123 to 150 in a 2025 study, 280 to
350 in an older Indian study, 250 to 300 commonly cited and about a quarter of
the whole crop labour. Mechanical: about 9 to 10.5 in one estimate, about 50 in
another review.

**Field capacity, ha per hour.** 0.20 in a Bangladesh study, 0.16 for a Yanji
transplanter in Indian on-farm trials, 0.11 for a low-cost Philippine machine,
0.05 for a low-output walk-behind, which is 25 to 30 hours for one hectare. One
study reports 0.12 ha/h at 58.39 per cent field efficiency, which is the
difference between theoretical and effective capacity made visible.

**Cost per hectare.** Bangladesh: Tk. 3291 mechanical against Tk. 13000 manual.
Nepal: NRs 77,916.33 machine against NRs 97,066.86 manual. A Philippine figure
of P25,000 falling to P6,000 is cited second-hand and looks high against the
others; flag it or leave it out.

**ARITHMETIC DISCREPANCY, noted.** The source reporting 0.05 ha/h for a
low-output walk-behind pairs it with 25 to 30 hours to complete one hectare.
1 / 0.05 = 20 hours. 25 to 30 hours corresponds to 0.033 to 0.04 ha/h. The two
figures do not reconcile. The lesson does the division, reports 20 hours, and
states the discrepancy rather than repeating a figure it cannot reproduce.

**THE CONDITION.** One breakeven analysis found the transplanter must be used on
at least 11 hectares a year to minimise operating cost per hectare. This is the
figure that makes the lesson honest: the machine is not cheaper because it is a
machine, it is cheaper above a utilisation threshold.

Sources:
- https://www.researchgate.net/publication/357863452_Impact_of_Mechanical_Transplanting_on_Rice_Productivity_and_Profitability-_Review
- https://link.springer.com/article/10.1007/s44279-025-00360-y
- https://www.scirp.org/pdf/as_3005142.pdf
- https://www.researchgate.net/publication/325653993_Self_Propelled_walking_behind_type_rice_transplanter_-_a_Better_alternative_for_manual_transplanting
- https://csu.org.ph/jpas/article/download/42/44/180

## Still to research before writing

- Root mat tensile strength, or the force needed to separate a block from the
  mat. Needed for root-mat-characteristics; this may not exist in the
  literature, in which case the lesson says so and teaches the measurement
  instead.
- Picking fork or claw geometry and the block size it takes from the mat.
  Needed for transplanting-methods and seedlings-per-hill.

Every topic in clause 3.11 now has researched figures. The four items this list
originally held have all been closed, two of them by finding the figure and two
by establishing that no published figure exists. Nothing in this level is
blocked on further research.

What could not be found, and is therefore taught as a measurement:
- A general rice seedling mat tensile strength. One pick-up force of 1.4 N at
  10 mm/s under high moisture is the only anchor, and the cutting-against-
  pulling distinction decides what to measure.
- A production standard for picking block size. Measured examples exist and are
  recorded above as examples.

## Rule for this level

Where a figure is published and corroborated, quote it with its source. Where it
comes from one secondary source, say so in the lesson. Where no published figure
exists, do not invent one: state that it has to be measured, and give the
measurement procedure. That last case is likely for root mat characteristics and
for any claim about a specific machine.

## Level 11 closed

18 of 18 lessons written, 745 min (12.42 h), 0 structural problems, 0 apostrophe
problems, topic order matching clause 3.11. Chapter 5 added two lessons:

- seedling-handling (40 min, fig bars). Mass handled per hectare: 90 to 112 kg at
  150 trays and 252 to 315 kg at 420 trays, from 600 to 750 g a mat at a 20 to 25
  mm soil layer. That density, 185 g per litre, is EXTRAPOLATED from the 280 x
  580 x 15 mm rice-hull mat at 450 g and is labelled as such in the lesson, the
  figure note and the formula note. Carries the PAES 151:2010 10 per cent cap on
  damaged hills and the Kubota KW6 10 to 25 cm seedling height against the
  manual's 18 to 20 cm target.
- planting-quality-assessment (45 min, fig matrix). Carries PNS/PAES 152:2010 at
  10 per cent for missing hills, PAES 151:2010 at 10 per cent for damaged hills,
  and states plainly that no published limit for floating or buried hills was
  found. Field values 9.5/3.0/2.0, 9/6/2.5 and 2.92/1.83/0.27 per cent are
  labelled examples not benchmarks.

No level 11 lesson carries code, which is correct: the level is agronomy, and the
checker treats code as optional for it.
