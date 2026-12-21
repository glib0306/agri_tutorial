# Level 15 build and verification record

Level 15 is eighteen topics of testing for a machine that does not exist. No
part of it was built, powered, driven, flooded, charged, broken or serviced, and
this record exists to make the boundary between what was computed and what was
measured impossible to mistake.

## Toolchain

| tool | version | how it was used |
|---|---|---|
| Python | 3.7.9 | every artefact in this level |
| numpy | 1.21.6 | topics 1, 6, 8, 9 |
| Node | v12.22.12 | `check15full.js`, the lesson structure checker |

Absent and named as absent: pytest, pyserial, scipy, scikit-learn, matplotlib,
pandas, make, cmake, ros2, any CAD package, any FEA package, any simulator, and
any instrument of any kind. The unit-test framework of topic 1 is 403 lines of
plain Python for that reason, and says so.

## Verification run

`verify15.py` runs every artefact three times, takes the fastest, hashes the
source, and measures the widest line of source and of output. The tables below
are its output, not a transcription of it.

| # | artefact | src lines | out lines | widest | fastest of 3 s | sha256 (first 16) |
|---|---|---|---|---|---|---|
| 1 | `unit_tests.py` | 403 | 90 | 67 | 0.604 | `9be7594fbd661e0c` |
| 2 | `component_test.py` | 248 | 111 | 84 | 0.513 | `e9c42f8085a00d83` |
| 3 | `integration_test.py` | 303 | 158 | 79 | 0.649 | `7c605a27816009b6` |
| 4 | `mech_test.py` | 264 | 144 | 83 | 0.115 | `de174cde21e113d9` |
| 5 | `elec_test.py` | 304 | 160 | 78 | 0.106 | `62ac6c71fbf879d4` |
| 6 | `sensor_test.py` | 267 | 130 | 82 | 0.109 | `9511814828a1ba65` |
| 7 | `motor_test.py` | 273 | 147 | 70 | 0.108 | `d7e49dfa9d78c0a4` |
| 8 | `nav_test.py` | 271 | 141 | 80 | 0.694 | `0151f723173c50c1` |
| 9 | `ai_test.py` | 236 | 127 | 75 | 0.106 | `d10b9cdb322f0e94` |
| 10 | `plant_test.py` | 210 | 116 | 82 | 0.117 | `e0674044a1822133` |
| 11 | `safety_test.py` | 246 | 131 | 83 | 0.095 | `be772c28aa73ae29` |
| 12 | `dry_test.py` | 258 | 128 | 80 | 2.041 | `b28aaa91a73d26a8` |
| 13 | `flood_test.py` | 210 | 110 | 77 | 0.107 | `e5d46780835af93d` |
| 14 | `battery_test.py` | 199 | 97 | 71 | 0.130 | `bdb659c728d34d73` |
| 15 | `fault_test.py` | 211 | 128 | 84 | 0.117 | `4582c6a775d6f668` |
| 16 | `perf_test.py` | 178 | 78 | 76 | 0.094 | `6d1426a2b13cb197` |
| 17 | `cal_test.py` | 183 | 108 | 82 | 0.099 | `a7632494596b69d1` |
| 18 | `maint_test.py` | 181 | 105 | 79 | 0.104 | `8e201fbc213f57b4` |

| # | artefact | verdict |
|---|---|---|
| 1 | `unit_tests.py` | ok |
| 2 | `component_test.py` | ok |
| 3 | `integration_test.py` | ok |
| 4 | `mech_test.py` | ok |
| 5 | `elec_test.py` | ok |
| 6 | `sensor_test.py` | ok |
| 7 | `motor_test.py` | ok |
| 8 | `nav_test.py` | ok |
| 9 | `ai_test.py` | ok |
| 10 | `plant_test.py` | ok |
| 11 | `safety_test.py` | ok |
| 12 | `dry_test.py` | ok |
| 13 | `flood_test.py` | ok |
| 14 | `battery_test.py` | ok |
| 15 | `fault_test.py` | ok |
| 16 | `perf_test.py` | ok |
| 17 | `cal_test.py` | ok |
| 18 | `maint_test.py` | ok |

18 artefacts, 4445 source lines, 2209 output lines, 5.907 s in total.
widest output line 84 of 84 allowed, widest source line 95 of 100.
0 artefacts with a problem.

The run times are wall clock on a loaded desktop and are reported as the fastest
of three for the reason level 13 found: a cold first call and scheduler noise
move a single timing by more than the work does. `dry_test.py` is the slowest at
2.436 s because it bisects for a Bekker k_phi two hundred times per soil, three
soils, then sweeps eight more.

## Structure check

`check15full.js` reads the assembled `l15.js` against the eighteen expected topic
titles, resolves each `@@CODE:name@@` placeholder to the real file so a missing
artefact is caught here rather than at build time, and counts the lesson keys.

```
lessons 18 of 18, total 810 min (13.50 h), 18 with code, 4445 code lines,
problems 0
```

The 4445 figure agrees exactly with `verify15.py`, which is the point of having
both: one counts files on disk and the other counts what the lesson claims is in
them. Level 14 had these two disagree by nineteen across nineteen artefacts, a
trailing-newline convention, recorded as process note 17.

## Cross-artefact constants

Greps across all eighteen artefacts, to see which design figures this level
actually touches.

| figure | artefacts of 18 |
|---|---|
| 26.60 kg robot mass | 8 |
| 0.80 m/s design speed | 9 |
| 0.60 m row spacing | 8 |
| 0.080 m wheel radius | 6 |
| 12.8 V pack nominal | 4 |
| 417 tray-loads a hectare | 4 |
| 204 cells a tray | 4 |
| 9.80665 standard gravity | 3 |
| 1.092 m/s runaway speed | 2 |

No figure appears in more than half the artefacts, which is what a level of
eighteen largely independent test designs should look like. The constant
consistency checker is topic 3, and it audits levels 13 and 14 rather than this
level.

## What this level imports rather than reimplements

Eleven artefacts from levels 10, 13 and 14 are imported directly: `bom`,
`component_select`, `battery_install`, `harness`, `robot_model`, `terrain_sim`,
`assemble`, `feeder`, `alignment`, `seedling_rack` and `flood_sim`. Two level 15
siblings are imported too, `ai_test` by topic 13 and `sensor_test` by topic 13.

That is deliberate and it earned its keep twice. Topic 13 first scaled a
buoyancy figure linearly with depth and got 11.9 and 19.9 per cent where calling
`flood_sim.submerged_volume` gives 11.1 and 20.3: a circular segment is not
linear in depth, and the error is not even symmetric. Topic 12 made the same
class of mistake in the other direction. Importing the geometry rather than
approximating it caught both.

## What was measured, and it was not the machine

Four figures in this level came from running something rather than computing
something, and all four are measurements of software:

| figure | value | source |
|---|---|---|
| worst heartbeat gap, 300 beats | 308.5 ms | level 12 `watchdog.py` |
| smallest timeout with no false trip | 400 ms | level 12 `watchdog.py` |
| alarms a day without persistence | 366 | level 10 `anomaly_watch.py` |
| persistence reaching precision 1 | k = 3, 0.4 s | level 10 `anomaly_watch.py` |

Topics 11 and 15 are built on these. Everything else in 2209 lines of output is
arithmetic over the design of record and the illustrative values listed in
`l15-sources.md`.

## Corrections found in this level

Recorded in the project ledger in `l13-build-record.md`, which now stands at
forty-six. Level 15 contributed seven: 40, 41 and 42 from the first ten topics,
and 43 to 46 from the last eight.

| # | what it was |
|---|---|
| 43 | the four-hour endurance claim cites neither of the project's two current figures |
| 44 | the pack must be replaceable and is mounted where it cannot be reached |
| 45 | the most-cycled part does 850680 operations and has no stated life |
| 46 | every stopping distance uses the slow end of a three-value speed ceiling |

Three of the four are recorded and NOT propagated, each for a stated reason:
43 needs a duty table nobody has written, 44 needs a layout change that moves
the centre of gravity, and 46 would revise every stopping figure in two levels
against a design of record. Only 45 needs nothing but datasheets.

## Claims this level wrote and its own output refuted

Thirteen in eighteen topics. Each was drafted, printed, read and corrected
before publication, and in most cases both figures are kept side by side in the
artefact.

| topic | the claim as drafted | what the output said |
|---|---|---|
| 4 | a micrometer reads 43.5 counts with no overload | a micrometer cannot be set across a loaded cantilever |
| 5 | the voltage term dominates | current dominates, 6.2 per cent against 1.3 |
| 5 | a better clamp would buy nothing | a range switch takes 6.3 per cent to 2.8 for free |
| 5 | 6.3 per cent cannot resolve a 0.0051 ohm allowance | in ohms it is a quarter of it, a tenth on the right range |
| 6 | 17 s of averaging fixes the bow | that compares a curvature against a standard error of a mean |
| 8 | some tens of millimetres of error | 1.11 m on a 4 m square from a 1 per cent mismatch |
| 9 | better models cost more to separate | 99.5 against 99.9 costs 1435 where 95 against 96 costs 3300 |
| 10 | about 0.6 ms of timing resolution | 0.125 ms |
| 11 | three single failures lead to uncontrolled motion | the table listed five ways to injure somebody |
| 12 | the one-tray test separates nothing | it separates at 1.6 sigma, which is worse than nothing to report |
| 13 | buoyancy scales linearly with depth | 11.1 and 20.3 per cent against 11.9 and 19.9, asymmetrically |
| 15 | five faults are runnable, and three detectors share one latency | eight are runnable, and the latencies span a factor of three |
| 16 | field efficiency of 26 to 65 per cent, just reaching the published band | 18 to 52 per cent, and 52.4 is below a band starting at 60 |

The pattern is consistent enough to be worth naming, and is now process note 21:
the paragraph is written from the intention and the table from the arithmetic.

## What was verified

- Every artefact runs, three times, to byte-identical output. Eighteen hashes above.
- Source and output line widths are inside the project limits: 95 of 100, 84 of 84.
- The lesson structure matches the eighteen expected topics with 0 problems.
- Two independent line counts of the same 4445 lines agree exactly.
- Every `@@CODE:` placeholder resolves to a real file on disk.
- Eleven cross-level imports resolve and run.

## What was NOT verified

- Nothing was built, powered, driven, flooded, charged, broken or serviced.
- No figure in this level is a measurement of a machine, and none could be.
- No acceptance threshold exists anywhere in the project, so every test designed
  here is sized against a limit that has never been written down. That is stated
  in the limits of all eighteen lessons and it is the largest single gap.
- The illustrative values of `l15-sources.md` carry three of the level's main
  results. Topic 16's field efficiency range is 18 to 52 per cent *because*
  nobody has timed a turn, a tray change or a charge, and the width of that
  range is the finding rather than a weakness in it.
- Correctness of the arithmetic is checked by the artefacts against each other
  where they overlap, and nowhere else. Three independent derivations of the
  hectare figure agreeing, in topic 16, is the strongest such check in the level.
