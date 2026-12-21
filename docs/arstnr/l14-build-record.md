# Level 14 — Mechanical Build and Integration: build and verification record

## Toolchain

| Tool | Version | Notes |
|---|---|---|
| Python | 3.7.9 (MSC v.1900 64 bit AMD64) | no walrus operator; reads files as cp1252 unless told otherwise |
| numpy | 1.21.6 | topics 2, 4, 5, 6, 17, 19, through `robot_model.py` |
| Node | v12.22.12 | lesson validator `t/check14full.js` only |

Verified ABSENT, and the absence matters in this level more than in 13: no CAD
of any kind (no FreeCAD, OpenSCAD, Blender, trimesh, open3d, VTK, OpenGL), no
mesh or solid kernel, no finite element package, no scipy, no matplotlib and no
pandas. Every geometric result in nineteen topics is therefore closed-form
arithmetic or a bisection written by hand, and every interference check is a
box-against-box test rather than a real solid intersection. Where that is not
good enough — a bracket under combined load, a plate's real stiffness — the
topic says so rather than quoting a number it cannot compute.

No instrument of any kind was available, which is not a toolchain gap but the
subject of topics 18 and 19.

## Verification

`t/verify14.py` runs every artefact three times, takes the fastest, hashes the
source it ran, and checks three limits: a zero exit, no output line wider than
84 columns and no source line longer than 100. It is the producer of the two
tables below, so a hash here cannot drift from the file it names.

    cd t && python verify14.py

Run from inside `t/` and WITHOUT `-I`, because the artefacts import each other
and `-I` strips the script's own directory from `sys.path`.

| # | artefact | src lines | out lines | widest | fastest of 3 s | sha256 (first 16) |
|---|---|---|---|---|---|---|
| 1 | `component_select.py` | 223 | 98 | 78 | 0.171 | `e909d967df3c1791` |
| 2 | `bom.py` | 511 | 203 | 82 | 1.076 | `03e02d72581cbe96` |
| 3 | `procure.py` | 299 | 165 | 78 | 1.068 | `ad0f8d6b307d61de` |
| 4 | `fabricate.py` | 452 | 232 | 80 | 0.959 | `15a0ef33d81c124e` |
| 5 | `assemble.py` | 388 | 171 | 78 | 0.894 | `39a1c205056159c5` |
| 6 | `motor_install.py` | 309 | 154 | 75 | 0.883 | `339f538e895f3d49` |
| 7 | `steering.py` | 350 | 159 | 78 | 2.672 | `deaded2645e1d122` |
| 8 | `battery_install.py` | 285 | 108 | 72 | 0.923 | `6a251872c272767e` |
| 9 | `electronics.py` | 270 | 129 | 74 | 0.925 | `17739322e8dc8a0a` |
| 10 | `harness.py` | 247 | 102 | 74 | 0.891 | `abeaec520afabd7b` |
| 11 | `sensor_install.py` | 242 | 105 | 74 | 1.216 | `0286601d014bffa5` |
| 12 | `camera_install.py` | 248 | 133 | 78 | 0.932 | `71bbab7e541c22fc` |
| 13 | `seedling_rack.py` | 240 | 118 | 73 | 1.054 | `3a7ea6f35c7c4ead` |
| 14 | `feeder.py` | 226 | 113 | 71 | 1.034 | `3541cb4400be5e71` |
| 15 | `picker.py` | 190 | 96 | 76 | 0.189 | `d55618f5ee118764` |
| 16 | `planter.py` | 201 | 111 | 74 | 0.247 | `01cfd3bad9301346` |
| 17 | `alignment.py` | 233 | 133 | 76 | 1.105 | `eb2344676aada439` |
| 18 | `electrical_check.py` | 193 | 116 | 74 | 0.845 | `c960f783577893b6` |
| 19 | `startup.py` | 373 | 181 | 71 | 1.241 | `68e8c6584b06682b` |

| # | artefact | verdict |

| # | artefact | verdict |
|---|---|---|
| 1 | `component_select.py` | ok |
| 2 | `bom.py` | ok |
| 3 | `procure.py` | ok |
| 4 | `fabricate.py` | ok |
| 5 | `assemble.py` | ok |
| 6 | `motor_install.py` | ok |
| 7 | `steering.py` | ok |
| 8 | `battery_install.py` | ok |
| 9 | `electronics.py` | ok |
| 10 | `harness.py` | ok |
| 11 | `sensor_install.py` | ok |
| 12 | `camera_install.py` | ok |
| 13 | `seedling_rack.py` | ok |
| 14 | `feeder.py` | ok |
| 15 | `picker.py` | ok |
| 16 | `planter.py` | ok |
| 17 | `alignment.py` | ok |
| 18 | `electrical_check.py` | ok |
| 19 | `startup.py` | ok |

19 artefacts, 5480 source lines, 2627 output lines, 18.325 s in total.
widest output line 82 of 84 allowed, widest source line 97 of 100.
0 artefacts with a problem.

Two things about the times. They are the fastest of three because this machine
is not quiet: the same table run twice in one session gave 42.929 s and 18.325 s
in total, a factor of 2.3, with the ordering of the artefacts unchanged. And
`steering.py` at 2.672 s is not doing more work than its neighbours; the spread
inside a single run is mostly numpy import and process startup, which is why no
conclusion in any lesson rests on one of these numbers.

## The line-count disagreement, and its cause

When the disagreement was found, `t/verify14.py` counted 5469 source lines and
`t/check14full.js` reported 5488: a difference of exactly 19, one per artefact.
That pattern is the diagnosis. (Both figures are from before `startup.py` grew
by 11 lines to report both chassis plate thicknesses; the totals above are
after.)
The validator counted with `split('\n').length`, which treats the trailing
newline at the end of a well-formed text file as an extra empty line. It was
over-reporting every artefact by one, and had been for the whole level. The
validator was fixed to drop the empty tail and both now report 5480.

A difference that is exactly the number of items is almost never a difference in
the items.

## Lesson validation

    cat l14-1a.js ... l14-5c.js > l14.js && cp l14.js t/_inj14.js
    node t/check14full.js

Checks the key set of every lesson against `slug, topic, minutes, title, intro,
objectives, pre, tools, parts, terms, explain, code, fig, formulas, pitfalls,
limits, exercises, quiz, summary, refs, done, calcs`, resolves each
`@@CODE:name@@` placeholder against the real file in `t/`, and verifies the
chapter structure. Final state:

    lessons 19 of 19, total 855 min (14.25 h), 19 with code, 5480 code lines,
    problems 0

## Corrections made in this level

The project keeps one corrections ledger, in `l13-build-record.md`. Level 14
added three entries to it, and each was found by a different kind of question.

| # | what was wrong | how it was found |
|---|---|---|
| 37 | `bom.py` carried a 4790 g battery while its own comment derived 4840 g and the lesson had published 4.84 kg | recomputing a constant from the comment that justifies it |
| 38 | `robot_model.py` stated the body origin's height above the ground twice, 120 lines apart, differing by a wheel diameter; centre of mass 0.1132 to 0.1932 m, tipping 61.7 to 47.4 degrees | asking where the battery physically mounts |
| 39 | no gearmotor in the 25-line bill of materials, although four driver boards are listed and every tractive figure is a property of it | asking what gets plugged in first |

Correction 38 reached five artefacts. Correction 39 is recorded in `bom.py` and
deliberately not propagated, because choosing a motor mass is a design decision
and 26.60 kg is the design of record across two levels; `startup.py` sweeps 0.30
to 0.90 kg and reports that it costs 4.5 to 13.5 per cent of mass and 0.6 to 1.8
mm of sinkage while IMPROVING the tipping angle from 47.4 to 49.4 degrees.

## Predictions this level made and then refuted with its own output

Four, all kept in the artefacts with the refutation written beside them, because
the reason each was wrong is the lesson.

1. **`harness.py`** asserted a plateau in the allocation sweep from a nine-point
   table that in fact showed a single point. A 0.001-step sweep found the real
   band, 0.332 to 0.499. Nine points are not a plateau.
2. **`camera_install.py`** predicted the datum ambiguity would start to bind at
   reduced capture width. The table says 204 to 249 px across the whole range,
   which is never. The file now says so and keeps the prediction.
3. **`planter.py`** argued the insertion-to-extraction ratio would cancel the
   unmeasured soil. It runs 0.16 to 2.33 and crosses 1 at 64.4 kPa, because the
   two forces act on different areas, 26.00 against 6.76 cm2, through different
   properties. A ratio only cancels an unknown that enters both terms the same
   way.
4. **`alignment.py`** said the 5.5 mm hole already gave half again the authority
   alignment needs. Two times the slack over the tolerance is exactly 1.0:
   authority equal to error, with no margin at all.

A fifth belongs with them even though it was a draft rather than a prediction:
`alignment.py` re-derived a centre-against-footprint test and got 7 of 8, against
the 4 of 8 it cited in the same paragraph. It now imports `covered_by` and
`ABOVE` from `assemble.py` instead, and the lesson records that re-deriving the
test is how the draft got it wrong.

## Defects found by grepping one constant across every artefact at once

- `CG_HEIGHT = 0.1132` in `flood_sim.py`, `terrain_sim.py`, `component_select.py`
  and `validate.py`, all four corrected to 0.1932. One of them was an unused
  constant and was corrected anyway, because an unused wrong figure is a trap for
  whoever uses it next.
- `bom.py`'s 4790 g against its own comment's 4840 and the lesson's 4.84 kg.
- The chassis plate thickness, 12 mm in the mass model's envelope against the
  6 mm blank topic 2 priced, whose 4082.4 g is what reconciles against the
  block's 4.20 kg. Still open; topic 19 reports both stand heights rather than
  choosing one.

## What this level verified, and what it did not

Verified: nineteen artefacts exit 0, every quoted figure appears in one of their
outputs, every output line fits 84 columns and every source line fits 100, and
the hashes above name the exact files that produced those outputs.

NOT verified, and no lesson claims otherwise: nothing was built, bought,
measured, powered or tested. No part was held. No vendor was contacted. The four
bought components that were chased to a vendor were chased on the public web and
one of the four had a mass from its own manufacturer. Every soil property, every
crimp resistance, every adhesion and root strength figure, and the gearbox
breakaway torque that topic 19 showed decides whether the machine can be
commanded to crawl, are unmeasured, and most of them are unpublished anywhere
this project has read.
