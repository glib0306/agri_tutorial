# Level 15 sources, by provenance

Every figure level 15 uses, sorted by how it is known. The classes are the same
ones level 14 used, so the two records can be read together. Nothing in this
level was measured by this project: level 15 is a test plan for a machine that
does not exist, and the point of this file is to say exactly which of its numbers
would survive the machine being built.

## Defined values

Known exactly, by definition, and not measurable.

| figure | value | used in |
|---|---|---|
| standard gravity | 9.80665 m/s2 | topics 3, 17; the only free calibration reference |
| water density, fresh | 1000 kg/m3 | topics 12, 13, via `flood_sim` |

`g` is the one quantity in this project that needs no instrument and no source.
Topic 17 is built on that: an accelerometer scale calibrates against it at rest,
for nothing, by a machine that owns no equipment.

## Real measurements, from this project's own earlier tool output

Not measurements of a machine. Measurements of software running on the machine
this project was written on, which is a different thing and is still real.

| figure | value | where it was measured |
|---|---|---|
| worst heartbeat gap | 308.5 ms over 300 beats | level 12 `watchdog.py` |
| smallest timeout with no false trip | 400 ms | level 12 `watchdog.py` |
| alarms a day at k=1 | 366 | level 10 `anomaly_watch.py` |
| persistence reaching precision 1 | k = 3, 0.4 s | level 10 `anomaly_watch.py` |
| artefact run times | 0.151 to 2.436 s | `verify15.py`, fastest of 3 |
| artefact hashes | 18 of them | `verify15.py` |

Topics 11 and 15 rest on the first four. They are the only figures in level 15
that came from running something rather than from computing something, and both
topics say so in place.

## Design of record: project figures, carried, never measured

These are decisions, not measurements. Every one has been stable across levels
13, 14 and 15, and not one has an instrument behind it.

| figure | value | first set |
|---|---|---|
| robot mass | 26.60 kg | level 14 topic 2, nine-block model |
| wheel radius | 0.080 m | level 14 topic 2 |
| wheel contact width | 0.08 m | level 14 topic 2, corrected from 0.06 |
| track and wheelbase | 0.42 m | level 14 topic 2 |
| centre of gravity height | 0.1932 m | computed from the mass model |
| row spacing | 0.60 m | level 13 |
| hill spacing | 0.20 m | level 13 |
| design speed | 0.80 m/s | level 13 |
| feeder cycle | 0.250 s | level 14 topic 14 |
| cells per tray | 204 | level 14 topic 13 |
| tray-loads per hectare | 417 | level 14 topic 14 |
| run length per load | 40 m | level 14 topic 13 |
| design water depth | 0.100 m | level 10 |
| pack | 12.8 V, 33.0 Ah, 422.4 Wh | level 14 topic 1 |
| depth of discharge | 80 per cent | level 14 topic 1 |
| gear ratio | 30.0:1 | level 14 topic 4 |
| motor no-load speed | 420 rad/s at 12 V | level 14 topic 4 |

Topic 17 picks out the wheel radius specifically: it is the most leveraged
unmeasured figure in the robot, a 1 per cent mismatch putting 1.11 m of error
into a 4 m square, and it calibrates to 0.020 per cent with a chalk mark and a
tape. Nobody has done it.

## Published, and contradictory

| figure | state |
|---|---|
| 12.8 V 30 Ah LiFePO4 pack dimensions | five published packs, specifications disagree |
| Kubota planting mats | published figures that do not reconcile |

Level 14 recorded both. Topic 14 of this level inherits the first: even the
calendar life it falls back on has to be read as a range, because the packs
behind it do not agree with one another.

## Typical values, cited as general knowledge, NOT from a source checked here

Each of these is in the right region and none was taken from a document read for
this level. Every one is labelled where it appears.

| figure | value | topic |
|---|---|---|
| field efficiency for farm machinery | 60 to 85 per cent | 16 |
| LiFePO4 cycle life | 500 cycles | 14 |
| LiFePO4 calendar life | 10 years | 14 |
| Bekker exponent for wet clay | roughly 0.5 to 1.1 | 12 |
| steel tape resolution | 1 mm | 10, 12, 17 |
| bench scale resolution | 0.1 g | 2, 17 |
| IP67 test condition | 1 m, 30 minutes | 13, via level 10 |

The field efficiency band is the one that mattered: it is the only external
figure in the level that a result was compared against, and the comparison was
unfavourable, 52.4 per cent at best against a band starting at 60.

## Illustrative: chosen to make a calculation possible

Labelled ILLUSTRATIVE in the artefact that uses them. None is a measurement and
none should be quoted.

| figure | value | topic |
|---|---|---|
| friction coefficient in mud | 0.45 | 12, 13 |
| bluff-body drag coefficient | 1.2 | 12, 13 |
| Bekker k_c, k_phi, n | a swept grid | 12 |
| microcontroller timer jitter | 0.1 ms | 11 |
| human reaction time | 0.25, 0.50, 1.00 s | 11 |
| levelling tolerance across a plot | 25 mm | 13 |
| planting servo duty | 25 per cent | 14 |
| 5 V regulator efficiency | 85 per cent | 14 |
| transplanting season | 14 days | 14 |
| hectares worked a season | 2.0 | 14, 18 |
| headland turn time | 15 to 60 s | 16 |
| tray change time | 30 to 120 s | 16 |
| charge or swap time | 120 to 7200 s | 16 |
| encoder stall window | 10 control samples | 15 |
| service life to plan against | 5 seasons | 18 |

Three of these carry the level's main finding rather than supporting it. The
turn, tray and charge times of topic 16 are illustrative *and* the result: the
field efficiency comes out as 18 to 52 per cent precisely because nobody has
timed any of the three, and the width of that range is the finding.

## Computed in this level

Everything else: 2209 lines of output across 18 artefacts, every figure derived
from the classes above by arithmetic that is in the file. The verification record
lists the hashes.

## Absent, and named as absent

| what | consequence | topic |
|---|---|---|
| any price, for anything | the destructive-test trade cannot be closed | 10 |
| any acceptance threshold | every figure is sized against nothing | all 18 |
| any emergency stop | three safety tests cannot be run | 11 |
| any contactor in the power path | a watchdog has nothing to open | 11, 15 |
| any current, voltage or temperature sensor | four faults are unobservable | 15 |
| any clamp meter or shunt | no electrical quantity can be checked | 5 |
| any turntable or surveyed mark | gyroscope scale and GNSS cannot be calibrated | 17 |
| any cycle or duty rating for any part | 850680 planting cycles have no life figure | 18 |
| any consumable in the parts list | no replacement schedule can be written | 18 |
| any levelling, depth or spacing tolerance | measurements have no limit to pass | 12, 13 |
| any calibration interval | nothing says when to redo any of topic 17 | 17 |

Eleven absences, and they are not independent. Four of them -- the emergency
stop, the contactor, the current sensor and every consumable -- are missing for
one reason, which level 18 states: the bill of materials was written from a mass
model, so it contains what has mass. That is the single most useful thing this
level learned about the project it is testing.
