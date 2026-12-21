# Level 16 build and verification record

Level 16 is the seventeen-item final engineering project. Sixteen of the
seventeen deliverables describe a machine nobody has built; one of them, the
offline learning system of topic 10, is the thing you are reading and was
measured rather than proposed.

## Toolchain

| tool | version | how it was used |
|---|---|---|
| Python | 3.7.9 | every artefact in this level |
| avr-g++ | 7.3.0 | compiled `avr/scheduler.cpp`, invoked by `firmware.py` |
| avr-size | 2.26 | reported the section sizes in topic 6 |
| Node | v12.22.12 | `check16full.js`, the lesson structure checker |

Still absent and still named as absent: any CAD package, any FEA package, any
simulator, pytest, scipy, matplotlib and any instrument of any kind. Topic 3 is
built around the first of those and topic 17 around the last.

## Verification run

`verify16.py` runs every artefact three times, takes the fastest, hashes the
source, and measures the widest line of source and of output.

| # | artefact | src lines | out lines | widest | fastest of 3 s | sha256 (first 16) |
|---|---|---|---|---|---|---|
| 1 | `requirements.py` | 234 | 123 | 83 | 0.055 | `a957783c0568c937` |
| 2 | `hw_arch.py` | 196 | 106 | 84 | 0.052 | `2049fbfd2cecd5df` |
| 3 | `mech_cad.py` | 244 | 110 | 79 | 0.270 | `62a825f8a62bbc0b` |
| 4 | `elec_schem.py` | 217 | 110 | 78 | 0.057 | `c5f15ba05ac7ce47` |
| 5 | `bom_final.py` | 206 | 95 | 79 | 0.262 | `b51cf123882cdf40` |
| 6 | `firmware.py` | 231 | 105 | 79 | 0.223 | `78c4e796493324eb` |
| 7 | `pi_app.py` | 210 | 111 | 77 | 0.057 | `914a0d200d1c2e3f` |
| 8 | `ai_models.py` | 191 | 104 | 78 | 0.060 | `81ff8004f8242cbe` |
| 9 | `nav_sw.py` | 208 | 102 | 75 | 0.054 | `14e963da81c6c19e` |
| 10 | `offline_site.py` | 197 | 120 | 80 | 0.086 | `877aaee4d0f58261` |
| 11 | `seed_transport.py` | 213 | 92 | 76 | 0.269 | `ab71362d870c1596` |
| 12 | `transplant_mech.py` | 189 | 87 | 73 | 0.055 | `d62fc0146d6d85e2` |
| 13 | `safety_system.py` | 231 | 115 | 81 | 0.056 | `12d4772f95dd3b84` |
| 14 | `test_docs.py` | 189 | 91 | 81 | 0.066 | `2498d93fda91fa62` |
| 15 | `operating.py` | 134 | 66 | 79 | 0.055 | `00127a467185e427` |
| 16 | `maintaining.py` | 146 | 77 | 83 | 0.054 | `2dab7652582e27d1` |
| 17 | `demonstration.py` | 161 | 102 | 82 | 0.055 | `ecbad8fa054f2e28` |

| # | artefact | verdict |
|---|---|---|
| 1 | `requirements.py` | ok |
| 2 | `hw_arch.py` | ok |
| 3 | `mech_cad.py` | ok |
| 4 | `elec_schem.py` | ok |
| 5 | `bom_final.py` | ok |
| 6 | `firmware.py` | ok |
| 7 | `pi_app.py` | ok |
| 8 | `ai_models.py` | ok |
| 9 | `nav_sw.py` | ok |
| 10 | `offline_site.py` | ok |
| 11 | `seed_transport.py` | ok |
| 12 | `transplant_mech.py` | ok |
| 13 | `safety_system.py` | ok |
| 14 | `test_docs.py` | ok |
| 15 | `operating.py` | ok |
| 16 | `maintaining.py` | ok |
| 17 | `demonstration.py` | ok |

17 artefacts, 3397 source lines, 1716 output lines, 1.786 s in total.
widest output line 84 of 84 allowed, widest source line 95 of 100.
0 artefacts with a problem.

## Two counters, reconciled

`check16full.js` reports 3391 code lines and `verify16.py` reports 3397, a
difference of six. The two count different files for topic 6: the lesson shows
`avr/scheduler.cpp` at 225 lines and the harness runs `firmware.py` at 231, and
231 less 225 is exactly six. Level 14 had the same two counters disagree by
nineteen for a different reason, recorded as process note 17, and the rule from
that note applied here too: divide the difference by the count before reconciling
item by item, and in this case the count is one.

## The real compile

Topic 6 is the only artefact in this level that invokes another toolchain.
`firmware.py` finds avr-g++, compiles `avr/scheduler.cpp` with
`-mmcu=atmega2560 -Os -Wall -Wextra -ffunction-sections`, and reports the
sections avr-size gives. The result is 725 bytes of flash and 45 bytes of static
RAM, which is 0.28 and 0.55 per cent of an ATmega2560, with no warnings and no
errors.

That compile is real and repeats. It is also the only thing in seventeen topics
that was BUILT rather than designed, apart from the learning system of topic 10.

## Corrections found in this level

The project ledger in `l13-build-record.md` now stands at forty-nine. Level 16
contributed three:

| # | what it was |
|---|---|
| 47 | the planting arm occupies the same space as the electronics box |
| 48 | the chassis plate contradiction, resolved in favour of the 6 mm figure |
| 49 | a 400 ms link timeout measured over five minutes, used over six hours |

Correction 48 is the only one in forty-nine that was RESOLVED rather than
recorded: level 14 had stated the contradiction and stopped one beam formula
short of settling it. Correction 49 is the only one propagated into compiled
code, taking `LINK_TIMEOUT_TICKS` from twenty to a hundred with its twenty-line
reason kept in the source.

## Claims this level wrote and its own output refuted

| topic | the claim as drafted | what the output said |
|---|---|---|
| 1 | nothing fails on instrument resolution | R05 came out UNRESOLVABLE at 2 steps |
| 1 | six ok, five slack, three inspected | seven, five and two |
| 3 | every overlap is a chassis mounting | two are the arm inside the electronics box |
| 3 | bending does not set the plate thickness | it does: 4.6 mm against 6.0 bought |
| 5 | the design-of-record sinkage is 16.41 mm | 18.04, from k_c of 2.0 against 2000.0 |
| 11 | the rack holds four trays | three; the fourth misses by 0.7 of a degree |
| 12 | the combined acceleration is 27 g | 9 g on equal halves, 27 on level 14 timing |
| 13 | shorting the motors stops it in 0.035 m | 0.070 m; a linear drag is not a constant force |
| 14 | twelve behavioural, eleven arithmetic, eight asking | eleven, nine and five |
| 15 | twenty-one event kinds in a day | eight |

Ten in seventeen topics, and the pattern is the one level 15 recorded as process
note 21. Two of them, in topics 5 and 13, were caught by a figure failing to
reproduce a known value rather than by reading: the 16.41 mm baseline and the
factor of two in a linear drag.

## What was verified

- Every artefact runs, three times, to byte-identical output. Seventeen hashes above.
- Source and output widths are inside the project limits: 95 of 100, 84 of 84.
- The lesson structure matches the seventeen expected topics with 0 problems.
- Two independent line counts reconcile exactly, once the one differing file is named.
- `avr/scheduler.cpp` compiles clean under `-Wall -Wextra` and its sizes are measured.
- Topic 10 measures the site it ships in, and the lesson count reconciles with the plan.

## What was NOT verified

- Sixteen of seventeen deliverables describe a machine that has never been built.
- All eighteen requirements of topic 1 were proposed by topic 1. None comes from a
  customer, a standard or an agronomist, so every verdict in this level is against
  a criterion the project wrote for itself.
- Topic 17 counts nine of eighteen requirements as demonstrable, and that count
  assumes the machine would work well enough to be tested at all, which nothing
  here establishes.
- The arm interference of correction 47 is detected and not diagnosed. Three
  readings are honest and an envelope model cannot choose between them.
- The tail model of topic 7 is one parameter fitted to one observed maximum, and
  the artefact says so twice. The conclusion survives the model being wrong; the
  figure does not.
- No part of this level has been reviewed by anybody outside the project, which
  topic 14 found to be the detection class responsible for 10 per cent of every
  defect recorded.
