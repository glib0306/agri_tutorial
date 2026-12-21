# Level 13 — Simulation and Testing: build and verification record

## Toolchain

| Tool | Version | Notes |
|---|---|---|
| Python | 3.7.9 (MSC v.1900 64 bit AMD64) | no walrus operator; reads files as cp1252 unless told otherwise |
| numpy | 1.21.6 | |
| OpenCV | 4.5.5 | topic 7 only |
| avr-g++ | 7.3.0 | not on PATH; at `/c/Program Files (x86)/Arduino/hardware/tools/avr/bin` |
| GNU size / objdump | binutils 2.26.20160125 | |
| Node | v12.22.12 | lesson validators only |

Verified ABSENT, and each one changes what a topic could claim: pyserial,
python-can, smbus, spidev, paho.mqtt, onnxruntime, scipy, sklearn, torch,
matplotlib, pandas, sympy, numba, pybullet, mujoco, gym, gymnasium, pygame,
trimesh, open3d, vtk, OpenGL, host gcc/g++, arduino-cli, make, cmake, pio,
gazebo, gz, ros2, roscore, blender, openscad, freecad. No AVR simulator.

The absence of pyserial and of any AVR simulator is why topic 12 is labelled a
compile check rather than hardware-in-the-loop. The absence of pybullet,
mujoco and gazebo is why topics 1 and 4 write their own integrators.

## Clock resolution on this machine

| Clock | Resolution |
|---|---|
| `time.time` | 0.015625 s |
| `time.monotonic` | 0.015625 s |
| `time.perf_counter` | 1e-7 s |

Every timing in this level uses `perf_counter`. At 15.625 ms, `time.time`
reports a 0.24 ms query as 0.00 ms, which is how an earlier level came to
report an indexed query as free.

## Load conditions

**The build machine is not quiet.** Other processes held 29 to 100 per cent of
CPU throughout. Every timing figure in this level is reported as a minimum over
repeated runs with the spread stated, because a single timing here is not a
measurement. Three separate figures in this level had to be withdrawn for that
reason: the per-row detector times in topic 7, the real-time factors in topic
13, and the asserted invariance check in topic 14.

## Artefacts

Fifteen files. Every Python artefact was executed to completion; the C++ file
was compiled. Hashes and run times are from the final verification run below.

## Verification run

```
ARSTNR level 13 artefact verification
Python 3.7.9 (tags/v3.7.9:13c94747c7, Aug 17 2020, 18:58:18) [MSC v.1900 64 bit (AMD64)]
Run started 2026-12-20 08:54:02

artefact                      bytes    lines       exit      seconds  sha256
sim_core.py                   11110      248          0        36.75  17febefee772f5234c4c13c028cfa624610a605921369e27cdbc81f7fd039883
robot_model.py                11947      258          0         0.78  9c6bf305935ce5103ff4192a2002aa02baec75670c7ae70c2d52dedd445b682c
field_world.py                10356      230          0         4.35  dea17c208912ddd4af8a631b85131378ff8bd3bb2a99760a0c19297f246378d4
physics_sim.py                13603      281          0        47.35  8005bc6c7ffa882c4b121696c08cf51dac58fbe1db80e82b5f6e06bcd74a0817
motor_sim.py                  13811      282          0         1.85  b2fe3a44a9b72ab4b5c54df9d1e5140284ed2fd920184fd4114216caa66cc254
sensor_sim.py                 12531      255          0         4.27  6182583fba5e752c65cde331034da52f0ed742e1df5816016b2d06f2bcea7c75
camera_sim.py                 14315      298          0         2.16  6dc24ddd0a658db7c8ef8c89ba3626973df3e4bddffd668d940e3c5f01f6b2d8
nav_sim.py                    15118      304          0         5.96  ab9ec0c5b62033a6fc58046aa0f361c88a7fc4e30fe42e8305ec689568b20765
obstacle_sim.py               14264      291          0         2.20  a800d6868e6c506bae778d5d36573e5139f498d6941493e0d73fa936f5e101d8
terrain_sim.py                14647      289          0         1.17  9c91448c81bd34d0884e7e35a5aa16318308ec23e4d81d094854d8029f630e99
flood_sim.py                  11869      230          0         0.25  c22eee5d48d3d6be33b7a697bafcf42e1033c0028d9525480f4e4b00f352f0fa
hil_compare.py                 8785      196          0         4.00  ef77deb6250f870f36115fff980affd56ee82c7d068d27ddb7b966baad9913b8
sil_run.py                    12756      272          0         2.50  752b8082897d6a5091bc103d8b15f922d7339c335cda72d88031425f722ba3ac
validate.py                   10805      238          0         4.76  4a9e7963056e4e4ffea9634218b9dfd1ddb83633c559b2e04d1c59b25e896f6b
avr/hil_control.cpp            2227       72   compiled          n/a  c518d7013aeb078ca73ff7386b8acdc62624bceb5e9c12e11c394f220f30b498

Run finished 2026-12-20 08:56:00
```

All fifteen artefacts exit 0. Run times vary from 0.25 s (flood_sim) to
47.35 s (physics_sim) and are dominated by the timestep scans in sim_core and
physics_sim; they are wall clock on a loaded machine and are recorded for
reproducibility rather than as performance figures.

## AVR compilation

```
avr-g++ -mmcu=atmega2560 -Os -Wall -Wextra -ffunction-sections -c hil_control.cpp
(no warnings, no errors)

t/avr/hil_control.o  :
section                   size   addr
.text                        0      0
.data                        0      0
.bss                         6      0
.text._Z9hil_resetv         26      0
.text._Z8hil_stepiijj      214      0
.text._Z12hil_last_outv     10      0
.text._Z7hil_accv           18      0
.comment                    18      0
Total                      292


```

The 6 bytes of bss are exactly the declared statics: one int32_t accumulator
and one int16_t output. That figure was predicted before avr-size was run and
is the cheapest check in the level.

**The object file was never executed.** There is no AVR simulator on this
machine, no board attached and no pyserial, so topic 12 is a compile check and
an algorithm test, not hardware-in-the-loop, and says so in its title, its
intro, its parts note and its summary.

## Corrections made during this level

Each row is a claim that was written down, checked, and found wrong before
publication. The last column is what caught it, using the categories of
topic 14.

| # | Topic | The claim as written | What was true | Caught by |
|---|---|---|---|---|
| 1 | 1 | Only forward Euler lacks a stable timestep | Midpoint drifts by ten per decade of run length, always positive, so it has none either | Testing the explanation |
| 2 | 1 | The bisection results are stability limits | They are growth-rate thresholds that move with run length | A number that moved when it should not |
| 3 | 3 | A polygon query runs 16 edge tests in about 186 us | Not credible: numpy-array indexing inside a Python loop. 41.044 against 5.027 us | An impossible value |
| 4 | 4 | Contact stiffness is the whole reason rigid-contact physics is expensive | omega = sqrt(g/sink); mass cancels. Verified at 26.6, 266 and 2660 kg | Closed form |
| 5 | 5 | Winding inductance is not detectable at a 20 ms control period | It is +4.989 per cent at 20 ms and gone by about 100 ms | A number that moved when it should not |
| 6 | 5 | The reduced model cannot show the real inrush | The opposite: it jumps instantly to 12.000 A where the winding peaks at 11.255, and I squared t is 23.6 per cent high | A trend the wrong way |
| 7 | 5 | Both models have the same 1.000000 s stability limit | At dt = 1 over a 0.5 s run it executed `int(0.5/1.0)` = 0 steps and nothing was tested | Two different things giving the same answer |
| 8 | 6 | The dither optimum is 1.00 q, a 49.5-fold improvement | One sample. 200 trials: 0.25 q plateaus at 0.089 codes and 0.5 q is the optimum | Repetition |
| 9 | 6 | A 4.50 ms phase delay is most of a control period | It is 22 per cent of 20 ms, and phase delay saturates at a quarter period | Arithmetic against the stated period |
| 10 | 6 | A real installation is usually dithered already | True, and useless without the N = (dither/target) squared sample count, which is 360000 samples or two hours | Following the claim to its consequence |
| 11 | 7 | A 1/60 s exposure smears six seedling widths | 80.42 px against a 48.25 px seedling is 1.67 widths. The figure was asserted, never computed | Arithmetic the claim implied |
| 12 | 7 | Detector time per blur level: 56, 7, 29, 15 ms | Scheduler noise on identical work. 30 calls: 4.34 min, 7.58 median, 51.17 max | A number that moved when it should not |
| 13 | 7 | Predicted blurred-blob peak of 2090 | Impossible on an 8-bit image: the formula is only valid for kernels at least as wide as the chord | An impossible value |
| 14 | 8 | Pure pursuit tracking error grows with lookahead | A bug: the target search ran from index 0, so past the lookahead it aimed back at the start of the row. 23 m overshoot | A trend the wrong way |
| 15 | 8 | A full nearest-point scan per tick is the fix | Correct and O(path): a 0.002 m sweep did not finish in two minutes. The index is monotone and is carried forward | It did not finish |
| 16 | 8 | Long lookahead eases in and never crosses the line | Every row from 0.20 to 5.00 m crosses; the sign-change column is 2 or 3 throughout | Reading the table beneath the claim |
| 17 | 8 | 0.40 m is the only lookahead to reach the steering stop | 0.60 m reaches it too, at 3.3 per cent of ticks, and gives the best result in the sweep | Measuring instead of inferring |
| 18 | 9 | The worst obstacle bearing is halfway between two beams | Only while the obstacle subtends less than one beam step; above that the minimum appears at 0.000 degrees as readily | Checking against the subtended angle |
| 19 | 9 | Spinning the scanner faster makes the angular step grow past 1 degree | At 10 Hz the derived step is 0.45 degrees, finer than the published 1 degree bound, not coarser | Arithmetic in the direction claimed |
| 20 | 10 | Sinkage is far more sensitive to k_phi than to k_c | The grid varied k_c and n together and cannot separate them. One at a time reverses the ranking: n, then k_phi, then k_c | Confounding, found by varying one at a time |
| 21 | 10 | The centre of gravity is 0.22 m, giving 43.7 degrees of tipping | Topic 2 had computed 0.1132 m and 61.7 degrees four topics earlier | Against a figure computed elsewhere |
| 22 | 11 | Losing a quarter of the normal load costs a quarter of the slope limit | Buoyancy is vertical and cancels from both sides: the limit is atan(mu) at every depth | Deriving instead of assuming |
| 23 | 13 | Real-time factors of 19.5, 4839.6 and 3659.8 | Impossible for equal work per simulated second: a cold first call and scheduler noise. Minimum of nine gives 6293, 6289, 6188 | A ratio that must be constant |
| 24 | 13 | The controller fails across the gain-halved column | The harness: load_at was a fraction of the run, so the load moved with the window. Corrected, every cell is 95.8 or 100 per cent | Settling time tracked the window |
| 25 | 13 | The integrator runs out of time in a 10 s window | Right mechanism, wrong cause. Testing it by lengthening the window is what exposed correction 24 | Testing the explanation |
| 26 | 13 | One scenario still fails at 2.215 per cent | The 2 per cent band at 20 rad/s is 0.48 of an ADC count, below the resolution, so no controller can meet it | Tolerance against resolution |
| 27 | 14 | Three of the eight error categories are automatable | One is what the suite does; two more are cheaply automatable; five are not | Counting the table |
| 28 | 14 | The real-time invariance check belongs in the suite | It failed at 29.9 per cent spread under load against 1.7 on a quiet run with no code change. Printed, not asserted | The check failed for the wrong reason |
| 29 | 7 | The Camera Module 2 figures are current | They are Sony IMX219 figures; the IMX219 is end of life and units made from November 2026 carry an IMX355 | Checking the vendor |
| 30 | 7, 8, 9 | Three cited URLs | None resolved as written: a wrong CMU path, `camera.html` for `camera-module-2.html`, and `/Lidar/A1` for `/Lidar/A1Spec` | Checking the vendor |
| 31 | 9 | The ray cast took 0.2875 ms, median 0.4650, max 16.2673 | Four runs give minima of 0.2586 to 0.2958, an 8 per cent band, and maxima of 0.5294 to 16.2673, a factor of 31. Four decimal places are three more than the figure has | Re-running to check a quoted figure reproduces |
| 32 | 10, 11 | The wheel is 0.30 m in diameter in the terrain model and 0.15 m in radius in the flooded-field model | The design of record is a radius of 0.080 m, set by the mass model in topic 2 and used by the motor model in topic 5. Two artefacts agreed and three had drifted, the third being the component-selection artefact of the next level. All three corrected and every affected figure recomputed | Grepping one constant across every artefact |
| 33 | 2, 10, 11 | The wheel blocks are 0.06 m wide and the contact width is 0.08 m | A contact patch cannot be wider than the wheel. The envelope is corrected to 0.08 to agree with the two artefacts that use the width mechanically. Mass and centre of mass are unchanged; Ixx and Izz each rise by 9.8e-4 kg m^2, as predicted from 4 x 1.05 x (0.08^2 - 0.06^2) / 12 | The same grep as correction 32 |
| 34 | 1, 8 | `sim_core.py` divides by `WHEEL_BASE` to get yaw rate | That division needs the TRACK, and `nav_sim.py` uses the same name for the front-to-back wheelbase. Both are 0.42 m on this square platform, so the wrong name returned the right number and no test could see it. Renamed `TRACK_WIDTH` | The same grep as correction 32 |
| 35 | 14.1 | A selection artefact may be called `select.py` | Inside the artefact directory that name shadows the Python standard library `select` module, so anything importing it directly or through `asyncio`, `selectors` or `subprocess` gets the artefact. It never broke on Windows, where those take another path, and would break on Linux. Renamed `component_select.py` | Importing `select` in that directory and printing `__file__` |
| 36 | 8 | The minimum turning radius is 0.727 m | That is the BICYCLE MODEL figure. The machine has two steered wheels 0.42 m apart sharing one turn centre, so realising a 30 degree bicycle angle needs 39.06 degrees at the inner wheel, past the 30 degree stop. With the inner wheel at the stop the radius is 0.9375 m, 28.9 per cent larger, and a half-circle lands 1.875 m sideways rather than 1.455. The topic already flagged that slip would make the figure optimistic; the larger cause was the model, not the slip. The conclusion that the robot cannot enter the adjacent row survives and strengthens | Working out the Ackermann pair in level 14 topic 7 |
| 37 | 14.2 | The bill of materials lists the pack at 4790 g | Its own comment derives 4.40 kg scaled from 30 Ah to 33, which is 4840 g, and the lesson built from the file published 4.84 kg. The code and its lesson disagreed by 50 g in print. The derivation is the documented source and the constant was the undocumented one, so the constant moved. Total 22678.7 g, residual 3921.3 g or 14.7 per cent | Reading a constant against the comment that justifies it |
| 38 | 2, 10, 11, 14.1 | The centre of mass is 0.1132 m above the ground and the static tipping angle 61.7 degrees | The wheel blocks are 0.160 m tall centred at z = -0.080, so the ground is at z = -0.160 and the body origin is a wheel DIAMETER up. `robot_model.py` computed the height as `com[2] + WHEEL_RADIUS`, which puts the ground a radius below the ORIGIN when the axle is already a radius down. The battery block settles it: against the radius datum its underside is 17.5 mm below the ground. Corrected to 0.1932 m and 47.4 degrees. Every bund slope still holds with 20.8 degrees to spare, so topic 2's conclusion survives; the headroom table beside it was 80 mm generous. `flood_sim.py`, `terrain_sim.py`, `component_select.py` and `validate.py` had all imported the wrong figure | Asking where the battery physically mounts, in level 14 topic 8 |
| 39 | 14.2 | The bill of materials is complete at 25 lines and reconciles against the 26.60 kg mass model | There is no gearmotor in it. Four motor driver boards are listed, four wheels are listed, and nothing that turns one: no gearmotor, no gearbox, no drive unit. The 514 N of thrust, the 10.2857 Nm at the wheel, the 12 A stall, the 420 rad/s no-load speed and the 30:1 ratio all belong to that absent component, and eleven topics use at least one of them. The mass audit could not have caught it: it reconciles the listed masses against a model itself built without a motor block, so an omission common to both sides cancels exactly, which is why the wheel line reconciling EXACTLY was worth flagging. RECORDED AND NOT PROPAGATED: choosing a motor mass is a design decision, not a correction, and 26.60 kg is the design of record for the tipping angle, the sinkage, the contact pressure and the grip margin across two levels. `startup.py` sweeps 0.30 to 0.90 kg each and reports 4.5 to 13.5 per cent on the mass, 0.6 to 1.8 mm on the sinkage, and a tipping angle that IMPROVES from 47.4 to 49.4 degrees because the motors mount on the wheel axis | Asking what gets plugged in first, in level 14 topic 19 |
| 40 | 14.1, 14.8, 14.10, 14.18, 12 | Copper resistivity is RHO_CU, and RHO_CU is copper resistivity | It had THREE names: RHO_CU in `component_select.py`, `battery_install.py` and `electrical_check.py`, RHO_R in `harness.py`, RHO_CU_20C in `ground_noise.py` and `power_dist.py`. And RHO_CU ALSO meant copper DENSITY, 8960 kg/m3, in `bom.py`, which `harness.py` imports from: three names for one quantity and one name for two that differ by 5.2e11. Every value was right where it was used, so nothing printed wrong and checking the numbers could never have found it. Renamed RES_CU_20C wherever it means resistivity; RHO_CU now means density alone. All seven affected artefacts produced BYTE-IDENTICAL output afterwards, which is the acceptance test for a rename | A unit test in level 15 topic 1 that imports two modules and asks whether a shared name means a shared thing |
| 41 | 14.7, 14.14, 14.8 | ARM_LEN and TRAY_KG each name one thing | Each named two. `ARM_LEN` was a 60 mm steering arm in `steering.py` and a 260 mm planting arm in `feeder.py`; `TRAY_KG` was a 300 g battery tray in `battery_install.py` and an 8.00 kg seedling tray in `feeder.py`. Both are the same class as correction 40 and neither had produced a wrong number yet, because no file imported the other's. Renamed STEER_ARM_LEN, PLANT_ARM_LEN, BATT_TRAY_KG and SEED_TRAY_KG; all three affected artefacts then produced BYTE-IDENTICAL output. Of the twelve colliding names the checker reported, nine were generic names in independent simulation scripts, which a simulation is entitled to, and one was gravity at 9.80665 against 9.81, accepted and documented rather than changed | The constant consistency checker of level 15 topic 3 |
| 42 | 14.1, and ten topics using the thrust | The tractive force is 514.29 N | It is 514.29 N COLD, and nothing in eleven topics says so. Both derived motor constants move with temperature and both move the same way: copper gains 0.393 per cent of resistance per kelvin, so a 60 K rise takes the armature from 1.000 to 1.236 ohm and the stall current from 12.0 to 9.71 A, while magnet remanence falls at 0.04 to 0.20 per cent per kelvin depending on a magnet type nobody has chosen. Warm thrust is 366 to 406 N, a fall of 21 to 29 per cent. The motor margin of 2.91 becomes 2.07 to 2.30 and the degraded 2.69 becomes 1.92 to 2.12, so topic 2's conclusion that the motors are not the binding constraint holds and no longer reads as comfortably. RECORDED AND NOT PROPAGATED, for the same reason as correction 39: the magnet type, thermal resistance and duty rating all belong to a component that is in no line of the parts list | A locked-rotor test design in level 15 topic 7, which asked at what temperature the two datasheet figures were taken |
| 43 | 15.14 | The machine runs for four hours on a charge | It runs for 1.88 h on the nominal current budget of level 14 topic 8 and 4.58 h on the duty-weighted drive current of level 14 topic 4, and the four-hour claim implies 7.04 A, which is neither of them. The two currents differ by 2.48 and BOTH ARE CORRECT for their own purposes: a nominal all-on draw is the right basis for wiring, fusing and a regulator, a duty-weighted mean the right basis for endurance. So this is not correction 40's fault of one quantity under several names, nor a disagreement between two figures; it is a derived claim that names neither of its own inputs, so no reader can check it. RECORDED AND NOT PROPAGATED: picking the right figure needs a duty table nobody has written | Dividing a pack capacity by each of the project's own current figures in turn |
| 44 | 15.18, 14.2 | The battery belongs low and under the chassis plate | It does, for the centre of gravity: that mounting is what gives 0.1932 m and the 47.4 degree tipping angle. But level 15 topic 14 concluded the pack must be REPLACEABLE, because its binding life limit is calendar age and no project can verify a ten-year figure, and under the plate it is the hardest thing on the machine to reach, needing 26.60 kg jacked or tipped in the posture topic 11 found drops the tipping angle to 22.4 degrees. Two requirements, each derived correctly in its own topic, that the current layout cannot both satisfy. RECORDED AND NOT PROPAGATED: moving it changes the centre of gravity, which is a design decision | Writing two requirements from two topics in one sentence |
| 45 | 15.18, 14.13, 14.14 | Nothing records how hard any part of this machine works | 204 cells a tray times 417 trays a hectare is 85068 planting operations to the hectare, 850680 over five seasons of two hectares, and 2.6 times as often as a wheel turns. Both factors have been in the project since level 14 and nobody multiplied them. No topic in sixteen levels states a cycle rating, a duty rating or a service life for the planting servo, the gripper, the feeder, a bearing or a gearbox, so the most-cycled part in the machine has no life figure at all. Filling that gap needs datasheets, not tests | Multiplying two numbers the project already carried |
| 46 | 15.11, and every stopping figure in levels 14 and 15 | The runaway speed is 1.092 m/s | That is the LOWEST of three ceilings the gearing permits: 1.120 m/s at the 12.0 V design supply, 1.195 at the 12.8 V pack nominal, and 1.363 on a pack straight off the charger. A safety bound has to take the unfavourable end, so every stopping distance computed anywhere in this project is about 25 per cent short; the 400 ms watchdog travel becomes 0.545 m rather than 0.437, which is 91 per cent of a row rather than 73. Correction 40's audit asked whether a shared constant AGREES. This asks whether the single agreed value is the right END of its range, which for a safety figure is a different question. RECORDED AND NOT PROPAGATED: 1.092 m/s is the design of record across two levels | Asking which supply voltage a safety ceiling should be computed at |
| 47 | 16.3, 14.2, 14.16 | The nine blocks of the mass model describe a machine that could be built | Two pairs of them occupy the same space. The planting arm, centred at x = 0.26 and reaching back to 0.21, passes through the electronics box by 30 by 80 by 90 mm and through the seedling tray by 15 by 80 by 55 mm; in z the arm spans -0.090 to 0.170 against the box at 0.015 to 0.105, so it is not a near miss in any axis. Thirty-six pairs, one comparison each, and the check was first run at level 16 of 16. Every figure derived from that geometry since level 14 topic 2 -- the mass, the centre of gravity, the 47.4 degree tipping angle and the insertion forces of topic 16 -- read those positions without noticing, because none of them needs to. Three readings are honest and the topic chooses none: the arm may SWEEP that space, so a static envelope is the wrong model; the box may belong further back; or the arm may be mounted outboard in y, which a 0.08 m block centred on y = 0 cannot express. RECORDED AND NOT PROPAGATED: an envelope model can detect this and cannot diagnose it, and settling it needs a drawing this project has no tool to make | A pairwise axis-aligned interference check, thirty-six comparisons, in level 16 topic 3 |
| 48 | 16.3, 14.2, 14.3 | The chassis plate is either 12 mm and 8.16 kg or 6 mm and 4.08 kg, and the project cannot tell | It can, and level 14 stopped one formula short of it. Mass points at 6 mm, matching 4.20 kg to 2.8 per cent against 94 for 12 mm, and proves nothing, because thickness is set by what the plate carries rather than by what it weighs. The load case is 18.20 kg of payload, 178.5 N, over the 0.42 m span between wheel centres: at 6 mm the deflection is 0.521 mm, span over 807, and the bending stress 7.4 MPa against a 260 MPa yield, a factor of 35. Sweeping for the thinnest plate meeting span over 360 and a safety factor of 2 gives 4.6 mm, with DEFLECTION binding at span over 363 while the stress factor is still 21. So 6 mm is the next stock size above the requirement, the bill of materials is right, the 12 mm envelope is the error, and the 26.60 kg design of record stands with nothing to propagate. Resolved rather than recorded | Computing the load case instead of comparing the two masses, in level 16 topic 3 |
| 49 | 16.6, 16.7, 12 | A 400 ms link timeout is safe, because level 12 measured 400 ms as the smallest with no false trip | Level 12 measured that over 300 beats, which is five minutes. A hectare is 5.78 driving hours, 208080 beats, 693 such runs. Fitting an exponential tail to that one observed maximum, which is one parameter from one point and is labelled as an assumption, gives a time constant of 36.55 ms and an expected worst gap over a hectare of 547.6 ms, so a 400 ms timeout trips about 57 times a hectare on a HEALTHY machine: once every six minutes, stopping the machine mid-row for nothing. A longer timeout does not fix it, because tripping once a hectare needs 548 ms, which at 1.092 m/s is 0.598 m, a whole row spacing -- exactly the bind level 12 described and could not resolve. The resolution is that a LINK timeout and a MOTION watchdog are different mechanisms answering different questions: the motion watchdog is a local timer with microsecond jitter asking whether this loop runs, and a late command is not uncontrolled motion because the controller holds a zero demand under that watchdog while it waits. PROPAGATED: LINK_TIMEOUT_TICKS in scheduler.cpp changed from 20 to 100, 2000 ms, which trips 0.00 times a hectare, and the twenty-line reason is kept in the source. The file still compiles clean at 725 bytes | Extending a measured window by a factor of 693 and asking what the maximum becomes, in level 16 topic 7 |
| 50 | 15.4 to 15.18, 16.2 to 16.16 | The terramechanics is level 10 and the anomaly detector is level 11 | Both wrong, and wrong the same way. `terrain_sim.py` and `flood_sim.py` are level 13 topics 10 and 11, Agricultural terrain simulation and Flooded-field simulation; `anomaly_watch.py` is level 10 topic 17, Anomaly detection. Nineteen artefacts and nine lessons across levels 15 and 16 cited them as "level 10" and "level 11", because the original and correct form "level 13 topic 10" was shortened to "level 10" and then propagated by copying. Ninety-five references in twenty-two files, including both sources records and the level 15 build record. Every figure drawn from those artefacts was right; every citation pointing a reader at them was wrong, which is the worse half, since a citation exists only to be followed. PROPAGATED: all ninety-five corrected, and the artefacts re-run and re-hashed afterwards | Building the chunk files, which needed the level keys from `data-arstnr-srs.js` and so put the level numbering in front of somebody for the first time since level 9 |
| 51 | 16.12, 16.13 | A shared constant name means one quantity | Two new files broke that again, and the project has now recorded the same fault three times. `safety_system.py` defined `MASS_KG = 29.49`, the mass WITH the missing parts of topic 5 fitted, against 26.60 as the design of record in eleven other files; `transplant_mech.py` defined `DEPTH_M = 0.030`, the PLANTING depth, against 0.100 as the water depth in nine. Both values are correct for their own use and neither printed a wrong number, which is exactly what corrections 40 and 41 said about the previous two instances. Renamed `MASS_FITTED_KG` and `PLANT_DEPTH_M`, each with four lines of comment in the file saying why the obvious name was not used. Both artefacts produced identical output afterwards except for the figures that were always going to differ | `integration_test.py`, the constant consistency checker of level 15 topic 3, which exits non-zero and did |

Fifty-one corrections across fourteen topics of level 13, nineteen of level
14, eighteen of level 15 and seventeen of level 16. Nine of them (2, 5, 6, 7, 12,
14, 15, 23, 24) were caught because a number BEHAVED wrongly rather than looked
wrong: it grew where it should have fallen, stayed flat across a wide sweep,
tracked a parameter it should not depend on, came out identical for two
different models, or did not finish. Every one of those nine looked entirely
reasonable on the page. That is the argument topic 14 is built on, and it is
why the nine green checks in `validate.py` are described there as a floor
rather than a conclusion.

## Process notes

1. **Predict before measuring, and print the prediction.** Every artefact in
   this level that compares against a prediction prints the predicted value
   first. Corrections 4, 11, 13 and 19 are all cases where the prediction was
   never formed and the result was accepted because it looked plausible.

2. **A flat sweep is a warning.** Corrections 5 and 12 were flat columns and
   both were wrong. Topic 8's genuinely flat overshoot column was only trusted
   after the path spacing and timestep were each refined by ten.

3. **Repeat every timing, report the minimum, state the spread.** The machine
   carries 29 to 100 per cent load from other processes. Corrections 12, 23 and
   28 are all single-timing failures.

4. **Test the explanation, not only the result.** Corrections 20 and 25 were
   both found that way, and 25 found a second bug underneath it.

5. **Import a figure rather than assuming it again.** Correction 21 is the
   whole argument, and the table in `l13-sources.md` section 2 lists the nine
   figures now carried between topics.

6. **Check a tolerance against the resolution it applies to.** Correction 26.

7. **Keep non-deterministic checks out of an assertion suite.** Correction 28.
   A suite that cries wolf is ignored wholesale and takes the good checks with
   it.

8. **Re-run before publishing a quoted figure.** Correction 31 was found by a
   final pass that re-ran every artefact and grepped each figure quoted in a
   lesson against the output. Thirty-six of thirty-seven figures checked were
   found verbatim; the one that was not was a timing, which is the only kind
   that cannot be.

9. **Check published figures against the vendor.** Corrections 29 and 30. Both
   published sources in this level needed changing, and the check also turned
   up two facts that improved topic 9: the configurable scan rate, and the
   inconsistency between the published sampling rate and the published angular
   resolution.

10. **Grep a shared constant across every artefact, not within one.** Correction
   32. Each of the five artefacts that use a wheel dimension was internally
   consistent and each had been checked on its own. The drift was only visible
   when one `grep -n 'WHEEL'` was run across all of them at once, and it had
   already propagated into the next level. The figures each artefact quotes in
   prose are now computed from the constant rather than written out, because
   correcting the constant silently invalidated sentences in two files. Running
   that grep once more over every shared dimension, rather than over the one
   that had already gone wrong, found corrections 33 and 34 and a third smaller
   thing: `terrain_sim.py` credited its 26.60 kg to topic 4, which is the
   wrong topic. Correction 34 is the one worth dwelling on, because no test
   could have caught it: the name was wrong, the value was right, and the two
   figures it confuses are equal on this platform.

11. **A project that teaches a rule is not a project that follows it.** Correction
    35 was writing a file called `select.py`, which shadows a standard library
    module. This project already contains a lesson on exactly that failure, and
    `select.py` is one of the nine names its checker lists as a shadow risk. The
    lesson was written months before the mistake and did not prevent it. What
    found it was asking, before an import, which module an import would actually
    resolve to, and printing the answer.

12. **A model's figure is not the machine's figure.** Correction 36. Topic 8's
    0.727 m is exactly right for the model it came from and 28.9 per cent
    optimistic for the robot, because a one-wheel model cannot represent two
    wheels sharing a turn centre. The topic had even written down that the real
    radius would be larger, and attributed it to slip; the bigger cause was
    sitting in the model's first line. Where a figure crosses from a model into
    a specification, the thing to ask is not how accurate the model is but what
    the model has no way to represent at all.

13. **A constant and the comment that justifies it can disagree.** Correction 37.
    The pack mass was written as 4790 g beside a paragraph deriving 4840, and the
    lesson quoted the paragraph while the code used the constant, so a published
    figure and the artefact behind it differed by 50 g. Nothing could detect that
    except reading the two together: the constant is plausible, the derivation is
    plausible, and only their difference is wrong. Where a comment says how a
    number was obtained, recomputing it from the comment is a check, and it is one
    this project had not been making.

14. **Consistency is not accuracy, and it propagates either one.** Correction 38.
    Level 13 topic 10 drafted a fresh 0.22 m centre of gravity, found it
    contradicted the 0.1132 m computed four topics earlier, and deferred to the
    computed figure. The real height is 0.1932 m: the discarded guess was 13.9 per
    cent high and the figure that overruled it was 41.4 per cent low, so the guess
    was nearer by three times. Deferring to a computed figure is still the right
    default -- it is what keeps a body of work from disagreeing with itself -- and
    it is exactly what carried this error into four more artefacts without a single
    contradiction showing up, because they all agreed. Agreement between files is
    evidence about the files. The check has to come from outside the project, and
    here it came from asking where a part would physically sit.

15. **The question that finds a datum error is where does this mount.** Correction
    38 again. Nothing in level 13 needed to know how far the body origin sits above
    the ground: inertia does not, the simulations do not, and the mass properties do
    not. So the file could answer it twice, 120 lines apart, for four topics. The
    first task that needed the answer found the disagreement immediately. Figures a
    project never uses are figures a project never checks, and they are waiting.

16. **An audit of totals cannot see an absent line.** Correction 39. The bill of
    materials was reconciled against the nine-block mass model and agreed, because
    neither of them had a motor in it: an omission shared by the thing being
    checked and the thing it is checked against cancels exactly, and no amount of
    care inside the audit changes that. Eighteen topics read the parts list as a
    mass roll-up, and a missing line adds no mass. The nineteenth read it as a
    list of things to plug in and found the gap in an afternoon. What a document
    is being used FOR decides which of its faults are visible, so a parts list
    should be read at least twice, for different purposes.

17. **A difference that is exactly the number of items is not a difference in the
    items.** `verify14.py` counted 5469 source lines and `check14full.js` reported
    5488, nineteen apart across nineteen artefacts. That is a counting convention,
    not a discrepancy, and here it was a split on the newline character treating
    a file's trailing newline as an extra empty line. Before reconciling two
    totals item by item, divide the difference by the count.

18. **A bill of materials written from a mass model contains what has mass.**
    That one sentence, found in level 15 topic 18, explains four separate
    absences recorded across three levels: no gearmotor (correction 39), no
    fuse, switch or disconnect (level 14 topic 8), no emergency stop (level 15
    topic 11) and no consumable of any kind (level 15 topic 18). Four findings
    with one cause are worth less effort than four findings, and more attention.

19. **Two requirements, each correct, can conflict, and the conflict lives in
    the sentence that states both.** Correction 44 is invisible from inside
    either topic that produced it. Neither level 14 topic 2 nor level 15 topic
    14 was wrong, and neither could have found it. This is the argument for
    writing requirements down in one place rather than deriving them where they
    are needed.

20. **Before asking whether an instrument can be calibrated, ask which
    parameter.** A zero is often free, because zero needs no reference, and a
    scale almost never is. Level 15 topic 17 listed the gyroscope twice for
    this reason: its bias calibrates at rest for nothing and its scale needs a
    turntable nobody has. A table that listed it once would have had to be
    wrong about one of the halves.

21. **Read the printed table before writing the paragraph under it.** In the
    last eight topics of level 15 this caught: a count of five where the table
    said eight; "one latency" over a column spanning a factor of three; a field
    efficiency of 26 to 65 per cent where the output said 18 to 52; "only just
    reaches the bottom of the band" where 52.4 is below 60; "the test separates
    nothing" where the signal was 1.6 times its uncertainty; a gyroscope bias
    called unreferenceable in part 1 and free in part 4; and two linear scalings
    of a circular segment, which the real geometry refuted asymmetrically. Seven
    in eight topics. The paragraph is written from the intention and the table
    from the arithmetic, and they disagree far more often than feels possible.
