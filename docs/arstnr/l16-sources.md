# Level 16 sources, by provenance

The same classes as levels 14 and 15, so the three records read together. Level
16 is unusual in one way: one of its seventeen topics measures something that
exists, and sixteen do not.

## Measured, of a thing that exists

| figure | value | topic |
|---|---|---|
| HTML pages, lines | 61, 3297 | 10 |
| JavaScript files, lines | 112, 149748 | 10 |
| stylesheets, lines | 1, 580 | 10 |
| bytes on disk | 45688734 | 10 |
| external hrefs in 61 pages | 1 | 10 |
| URLs that are citations or identifiers | 123 | 10 |
| lessons and minutes in the level files | 299, 11050 | 10 |
| corrections in the ledger | 49 | 14 |
| compiled flash, `scheduler.cpp` | 725 bytes | 6 |
| compiled static RAM | 45 bytes | 6 |
| artefact hashes and run times | 17 of each | the record |

Topics 6, 10 and 14 are the three that measured rather than computed. Topic 6
measured a compiler, topic 10 measured a website and topic 14 measured a
document. None of the three measured a machine.

## Defined values

| figure | value | used in |
|---|---|---|
| standard gravity | 9.80665 m/s2 | carried from level 15 |
| speed of sound in air | 343 m/s | 6, the ranger timing |

## Design of record, carried and never measured

Unchanged from `l15-sources.md`: the 26.60 kg mass, 0.080 m wheel, 0.42 m track,
0.1932 m centre of gravity, 0.60 m row, 0.20 m hill, 0.80 m/s, 0.250 s cycle,
204 cells, 417 loads, 40 m run, 0.100 m depth, 12.8 V 33.0 Ah pack, 30:1 gearing
and 420 rad/s no-load speed. Level 16 added one figure of record of its own: the
29.49 kg mass with the missing parts fitted, from topic 5.

## Real measurements inherited from earlier levels

| figure | value | where measured | used in |
|---|---|---|---|
| worst heartbeat gap | 308.5 ms | level 12 | 2, 7 |
| smallest non-tripping timeout | 400 ms | level 12 | 2, 6, 7 |
| anomaly persistence | k = 3, 0.4 s | level 11 | 2 |
| UART divisor errors | 0.16 to 8.51 pc | level 14 | 2 |
| nominal current budget | 15.24 A | level 14 | 4, 5 |
| stall peak | 48 A | level 14 | 4 |

## Typical values, general knowledge, NOT checked against a source here

| figure | value | topic |
|---|---|---|
| 6082-T6 yield | 260 MPa | 3 |
| aluminium modulus | 70 GPa | 3 |
| span-over-360 deflection limit | conventional | 3 |
| 30 A blade fuse melting I2t | 300 A2s | 4 |
| AWG 14 and 10 chassis ratings | 25 A, 55 A | 4 |
| ultrasonic out-of-range echo | 38 ms | 6 |
| AVR ADC conversion | 104 us | 6 |
| field efficiency band | 60 to 85 pc | carried from 15 |
| rotary transplanter mechanisms are standard | asserted | 12 |
| bearing L10 life exists as a published figure | asserted | 16 |

The last two are assertions rather than figures, and both are load-bearing: topic
12 concludes a mechanism class from arithmetic and then says real transplanters
agree, and topic 16 distinguishes a part with no rating from one with no duty on
the strength of L10 figures existing.

## Illustrative, chosen to make a calculation possible

| figure | value | topic |
|---|---|---|
| required latencies, fifteen functions | 0.1 ms to 60 s | 2 |
| AVR timer jitter | 0.1 ms | 2, 6 |
| 12-way connector, 18 mm gland pitch | - | 4 |
| masses and z positions of sixteen new parts | - | 5 |
| encoder resolution | 100 counts | 6 |
| ISR, serial and CRC cycle costs | 50, 40, 6 | 6 |
| exponential tail on heartbeat jitter | one parameter | 7 |
| labelling and hand-planting rates | 15 s, 8 s | 8 |
| headland turn | 30 s | 9, 11, 15 |
| encoder stall window | 10 samples | carried from 15 |
| rolling resistance range | 0.05 to 0.30 | 13 |
| stopping target | 0.20 m | 13 |
| hectares a season, service life | 2.0, 5 | 5, 16 |

Topic 7 is the one where an illustrative assumption carries a conclusion, and it
is stated twice in the artefact and once in the record: the exponential tail is
one parameter fitted to one observed maximum. The conclusion, that a timeout
chosen from a five-minute run will be exceeded in a five-hour one, holds for any
unbounded tail. The 548 ms figure does not.

## Proposed by this level

Every acceptance criterion in topic 1, all eighteen. Nothing in agronomy, in a
standard or from a customer put any of them where they are, and three later
topics turn on them: topic 11 sizes the rack from R08, topic 17 counts nine
demonstrable against all eighteen, and topic 16 schedules against none of them
because no maintenance requirement exists.

That is the largest single weakness in the level and it is structural. A project
that writes its own acceptance criteria in its sixteenth level has graded its own
work, and the only honest response is to say so in the one place a reader will
look, which is here.

## Absent, and named as absent

Everything listed in `l15-sources.md` remains absent, and level 16 names four
more: no drawing, so bracket detail, tolerances and joints are unreachable
(topic 3); no decision about which parts of the planting arm move (topic 12); no
load spectrum for a wheel in a paddy, which is the one unscheduled-part problem
that belongs to this project (topic 16); and no review by anybody outside the
project, which topic 14 found to be the detection class responsible for five of
the forty-nine corrections.
