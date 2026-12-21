# ARSTNR level 12 build record

System integration and electronics. Eighteen lessons, 805 minutes.

Every figure quoted in the level 12 lessons came from running the programs
listed here on this machine. This file records what was run, what it
produced, and the SHA-256 of the exact bytes that produced it, so any claim
in a lesson can be traced to a file and re-run.

**Generated 2026-12-20 02:19:06.**

## Toolchain

| tool | version | note |
|---|---|---|
| Python | 3.7.9 | no walrus operator; reads files as cp1252 unless told otherwise |
| avr-g++ | avr-g++ (GCC) 7.3.0 | not on PATH; must be added from the Arduino install |
| SQLite | 3.31.1 | via the bundled sqlite3 module |
| Flask | 2.2.5 | used by dash_app.py |
| Node | v12.22.12 | runs the lesson validator only |

**Absent on this machine, and so NOT exercised anywhere in this level:**
pyserial, python-can, smbus, spidev, paho.mqtt, scipy, sklearn, onnxruntime,
host gcc/g++, arduino-cli, make, cmake, pio. No Mega, no Pi, no CAN
transceiver and no oscilloscope were attached at any point. Nothing in this
level is evidence that a wire works.

## Clock resolution, checked before any timing was trusted

| clock | resolution |
|---|---|
| time.time | 0.015625000 s |
| time.perf_counter | 0.000000100 s |
| time.monotonic | 0.015625000 s |

The first version of the lesson 17 measurements used `time.time` and reported
every indexed query as 0.00 ms. Those zeroes were the clock. Every timing in
this level uses `perf_counter`.

## Artefacts

| file | bytes | lines | topic | lesson | SHA-256 |
|---|---|---|---|---|---|
| `t/hw_budget.py` | 5768 | 142 | 2 | hardware-architecture | `da5272dee2becb0fe49582ba2ad23a3a0bd812223cae527059ebbb88db369665` |
| `t/sw_arch.py` | 7798 | 215 | 3 | software-architecture | `1e4e2e12a51f69537ef5308a508560a2ae2a04889d9fe82447ceb8fe5c872b82` |
| `t/avr/control_isr.cpp` | 4386 | 113 | 4 | controller-architecture | `cff4a601c0d5d962757d1f31baff3bdf4ecd13d5e90ab988da8d6d493aa02fd7` |
| `t/baud_error.py` | 3253 | 76 | 6 | uart-communication | `665c3990564046e6f6736490548ad6b9035e9c7f2e41eee4d76218668183b751` |
| `t/can_load.py` | 6990 | 163 | 7 | can-communication | `152b25009346c245a629966f98c2b17c381272cac384502569f6186326d88f81` |
| `t/framing.py` | 8658 | 234 | 8 | message-framing | `0ae561a276c55512a7a58879c102d9099997a224a93fb92c64c064146e705acf` |
| `t/link_test.py` | 6682 | 175 | 8 | message-framing | `67d63dd7e296108a55590182cb6ced7288f71900a25926f08156ecec95b1a0a1` |
| `t/crc_detect.py` | 6933 | 224 | 9 | crc | `c2b12a36e8b92bd849efa4d9ef078e1ac33c742d9801c6b90ed0136a0f2c7936` |
| `t/avr/watchdog_mega.cpp` | 5696 | 139 | 10 | watchdog-systems | `c07a12a14e3ba53eb7080af8fb922d99be7f3811e7baa9de53f1012399a6dc51` |
| `t/multirate.py` | 9800 | 230 | 11 | real-time-control | `9b4820e2cef430476bac15bc50cb00c99571aa836e55fafd80022341a8a7a912` |
| `t/power_dist.py` | 10605 | 236 | 12 | power-distribution | `17dc8123c94bfb69a3a46d1845d7860a3f010a6f7c986465b4cd6808e5092a53` |
| `t/ground_noise.py` | 5686 | 123 | 13 | electrical-integration | `1756ae73217d6538d56b73841e40cf5b6c5a7b3ad51df3c42f17cb752939ffff` |
| `t/sensor_filter.py` | 5661 | 123 | 14 | sensor-integration | `0b0921d2cc0173a0f20f8efe2de17c28cfa33b75ca43c66ae970d8c854ae5406` |
| `t/pwm_design.py` | 5835 | 128 | 15 | actuator-integration | `7c6b4403f030380ab18ba0b11a5bb534858ab4fed4161230d03cfa95adae0bfe` |
| `t/avr/actuator_drive.cpp` | 5392 | 122 | 15 | actuator-integration | `cc0cce7ecf105dfadb0af0822435affc65b0095c5b54c375cd45bcfff6812140` |
| `t/db_logging.py` | 7409 | 204 | 16 | database-integration | `8a25dbff337a9420803792df92bfbb48cf9a125478c14d4e86c6a8ae27658eb8` |
| `t/dash_query.py` | 8822 | 217 | 17 | local-dashboard-development | `8e9abac65ac469ea4daab71f59901fd385c8eeaa20771a884f0901a9b13c9914` |
| `t/dash_app.py` | 11349 | 320 | 17 | local-dashboard-development | `aeb29531b6c52ed16bdd0e1aec5a2b5660d7328efe2159b04130323ad4e00d4a` |
| `t/diagnostics.py` | 10100 | 256 | 18 | system-diagnostics | `fee986c66c2286a0956be8ddb8e3325829776a029fdb45c9e30dfa194e0789f9` |

**19 artefacts, 136823 bytes, 3440 lines.**

## Verification run

Every program below was run to completion for this record. `exit` is the
process exit status; `stdout` is the byte count and SHA-256 of what it
printed, so a later run can be compared against this one. Timing-dependent
programs will NOT reproduce their stdout hash, and are marked; that is the
point of recording it.

| program | exit | stdout bytes | lines | wall s | stdout SHA-256 |
|---|---|---|---|---|---|
| `t/hw_budget.py` | 0 | 1986 | 40 | 0.1 | `9ce1463ecc382db1e0115d1acc2fd84aeb7cc1d226df489588e19ac7a4ab6d3c` |
| `t/sw_arch.py` * | 0 | 2343 | 39 | 79.1 | `86a25bd22d641b84dc0c65959a2c1732b2abbaec326a050013952c18fcbb3c31` |
| `t/baud_error.py` | 0 | 1693 | 28 | 0.1 | `4d1bd663103d3034a923b6ad71d4343c62e06bbd01769769f062792ae28f31a3` |
| `t/can_load.py` | 0 | 3096 | 54 | 0.1 | `fbd2aa1fb0ae88bc4bf5605c999ef0bbfb15d0c3acd093f8f60acd0fa984a04a` |
| `t/framing.py` | 0 | 920 | 17 | 0.1 | `2b74e0a9186aaa049318f31cb84818b18bcf8e8d282c9739f97d496d3400c698` |
| `t/link_test.py` | 0 | 2003 | 37 | 1.0 | `c759d445349b5384fc33f71aa852a06884ebed3cafa6a34198786be3840e76b2` |
| `t/crc_detect.py` | 0 | 2083 | 36 | 31.8 | `a98665f5d945f0e92202bda3cee22337629fb1df00099b99a0f20989e610578b` |
| `t/multirate.py` * | 0 | 3303 | 57 | 66.9 | `a22b181a37eb441f01c74f1fc08cd08fbe4e41b8c8d811bbdcc3f896ffd52a85` |
| `t/power_dist.py` | 0 | 3618 | 54 | 0.1 | `273be50f9a721c7883042035002837191082782b6154bc5e290675fb245e9dfa` |
| `t/ground_noise.py` | 0 | 2869 | 54 | 0.1 | `df5638f8e6a44161956eb9402aa40442a9beb5320b1cbb67357dbb20fff3a8f5` |
| `t/sensor_filter.py` | 0 | 3049 | 51 | 4.6 | `2ed30128948fa234c4b42e0b128306eef3cf270a527fd9aab56d231e549a6377` |
| `t/pwm_design.py` | 0 | 3342 | 62 | 0.1 | `19c87a4080e19311304390c07197f815ca53c40b04404ffcd57dba497682564d` |
| `t/db_logging.py` * | 0 | 3051 | 52 | 14.6 | `fcc835cb37cb7fa3f00c02cba02d75475fb7dd599db2dd22377aa7645cd652a2` |
| `t/dash_query.py` * | 0 | 4048 | 76 | 2.4 | `1a7d382f1295d2eb1f7cc87e1645609cfd9ef94522f54f2dc475174d46e79aaf` |
| `t/dash_app.py` * | 0 | 2853 | 55 | 5.7 | `101f92e6c0e5c47c4dc2d17eba49d170e4586a8482c42e2602a00285186a5d6e` |
| `t/diagnostics.py` * | 1 | 4627 | 66 | 0.1 | `89195a831cbd4f3693d2e5876e73a0f774ac05dc12d2f95d1754239caa2fc075` |

`*` output contains measured timings and will differ on every run.

`t/diagnostics.py` exits **1 by design**: the pyserial check fails on this
machine because pyserial genuinely is not installed, and that failure is
left visible rather than hidden.

Every other program exited 0.

### AVR compilation

`avr-g++ -mmcu=atmega2560 -DF_CPU=16000000UL -Os -c`

| source | text | data | bss | functions |
|---|---|---|---|---|
| `t/avr/control_isr.cpp` | 348 | 0 | 13 | _Z21read_position_naivelyv 18 B<br>_Z20read_position_safelyv 24 B<br>_Z12control_stepii 306 B |
| `t/avr/watchdog_mega.cpp` | 144 | 0 | 3 | _Z19link_frame_receivedv 10 B<br>_Z13link_is_alivev 20 B<br>_Z13early_wdt_offv 22 B<br>_Z13link_tick_1msv 26 B<br>_Z16motion_permittedhh 28 B<br>_Z13wdt_enable_ath 38 B |
| `t/avr/actuator_drive.cpp` | 116 | 0 | 2 | _Z15drive_last_dutyv 10 B<br>_Z15drive_set_speedh 22 B<br>_Z20drive_duty_for_speedh 38 B<br>_Z21servo_ticks_for_angleh 46 B |

### Figures in the lessons that these sizes confirm

| claim in a lesson or code comment | this run |
|---|---|
| the control step is 306 bytes with no loop | `_Z12control_stepii` 306 B, no backward branch in the assembly |
| `link_tick_1ms` is 26 bytes and nine instructions after the single-load fix | `_Z13link_tick_1msv` 26 B |
| `actuator_drive.cpp` is 116 bytes of text and 2 of bss | text 116, bss 2 |
| the duty mapping is 38 bytes and calls no divide | `_Z20drive_duty_for_speedh` 38 B, two calls to `__muluhisi3`, no `__udivmodsi4` |

## Corrections made during this level

Every row below is a statement this course published or was about to publish,
and the measurement that refuted it. They are recorded because a course that
only shows its conclusions teaches that conclusions arrive clean.

| the claim | what measuring it showed |
|---|---|
| The control step has "no loop" | False. `s_integral >> 4` compiled to a four-iteration loop. `>> 8` is free register renaming: 308 to 306 bytes, loop gone. Code changed, `KI_Q8` raised 24 to 384 to compensate |
| The control step has a "fixed cost" | False. `__usmulhisi3` contains `sbrs r27, 7`, a sign-dependent skip. Reworded to "bounded and countable to within a few cycles" |
| `link_tick_1ms` reads the volatile once | False. Two loads, 32 bytes, ten instructions. A local gave 26 bytes, nine instructions, one load. Adopted |
| The watchdog timeout can be 200 ms | False. Eight runs gave a worst gap of 391.8 ms; 200 ms would have false-tripped five times. Usable figure 400 ms = 32 cm at 0.8 m/s |
| Loop bunching is a general property | Load-dependent. One tick in 2400 on a quiet machine, three runs in five under load. Neither earlier statement was wrong for its conditions; neither was general |
| `multirate.py` distinguishes the three designs | It does not. Which design had the worse worst gap changed between runs. The program now states the platform jitter exceeds the effect |
| A CiA figure, cited with a `can-cia.org` URL | The URL was never fetched. Removed; replaced with NI and ESD URLs that actually appeared in search results, and the CiA figures attributed by description only |
| `power_dist.py` picks the thinnest adequate gauge | It searched thickest-first and returned AWG 2 every time. Fixed |
| AWG 14 is adequate for 30 A | Only on voltage drop. Free-air ampacity is 20 A. Ampacity added as a second constraint |
| The ampacity check covers every gauge | Odd gauges escaped it, so AWG 13 was recommended for 30 A purely because 13 was absent from the table. A missing entry must exclude |
| Sizing at 20 °C is adequate | The program printed its own recommendation failing at 60 °C. `DESIGN_TEMP_C = 60` added |
| The multiply-and-shift cannot change the duty output | False. It differs from the true divide by one count for 21 of 101 commands: a sub-step error still crosses integer boundaries |
| The divide costs "about 230 cycles" and the multiply "single figures" | Both invented. Counted from the libgcc disassembly: `__udivmodsi4` is 33 iterations at 17 to 20 cycles, about 580 to 680; the multiply path about 48 |
| `servo_ticks_for_angle` divides by 180 | **It divided by 90.** 364/32768 = 0.011108. 180 of 181 angles wrong, worst by 1999 ticks; at 180 degrees it emitted a 3.0 ms pulse that would stall the servo against its stop. Its own comment said "1/90.02" and was read repeatedly without the contradiction registering. Constant now 182 |
| Default per-row and WAL + synchronous NORMAL are a like-for-like pair | False. NORMAL stops fsyncing on commit. Verified: the default is `journal_mode=delete, synchronous=2`, and setting WAL leaves synchronous at 2. The real pair is default per-row against WAL per-row, about 9x, free |
| CRC-16 catches "99.9985 per cent of random payloads" | Not a figure `crc_detect.py` produced. Its measured miss rates are 0.000% on 1 and 2-bit flips and 0.001% on a randomly replaced frame |
| The SQL is the cost of a dashboard request | No. Both queries warm are 0.041 ms of an 11 ms request |
| `count(*)` is inherently expensive because it scans the table | No. Warm it is part of that same 0.041 ms, and the planner reports `SCAN TABLE log USING COVERING INDEX`. The cost is the cold page cache that a per-request connection guarantees |
| The socket layer cost minus 0.88 ms | A component cannot cost less than nothing. The in-process pass ran first and paid for the cold cache. Interleaved: +2.30 ms, 21% |
| A reader raises the writer's mean 5x, and its worst case to 141 ms | Neither reproduced. Over twelve passes the mean ratio averaged 1.09, and the worst case rose in 7 of 12 — a coin toss |
| The worst-case spikes "rise consistently by two to four times" | Also retracted. 7 of 12 is not consistent |
| The spikes are WAL auto-checkpoints | They are not. Over 3000 commits the slow ones landed at WAL sizes of 394, 508, 543 and 863 pages against a 1000-page threshold, with gaps of 111, 34 and 318 |
| Indexed queries take 0.00 ms | The clock. `time.time` resolves to 15.625 ms here. Every timing in this level uses `perf_counter` |

## Process notes

- **The build machine was not quiet.** 29 to 100 per cent CPU load from the
  user's own processes throughout. Those processes were not touched. Instead
  every timing figure carries its load condition, and `l12-sources.md` records
  that quiet-machine figures were three to six times better and "would have
  argued for the wrong architecture".
- **Conditions are interleaved and repeated, not run in sequence.** Three
  separate conclusions in this level were produced by sequential measurement
  and had to be retracted.
- **Every program checks itself against an external published value before
  measuring anything**: CRC against `0xF4`, `0x29B1` and `0xCBF43926`, the CAN
  frame against 135 bits, AWG resistance against published tables, the
  averaging law against sd over root N, the query plan against
  `EXPLAIN QUERY PLAN`.
- **`t/framing.py` had no self-test** and was shown as a lesson listing without
  ever being executed. Fourteen checks were added, covering the published CRC
  vector, round trips, payloads containing the delimiter and escape bytes,
  single-bit corruption, byte-at-a-time delivery, resynchronisation, sequence
  gaps, and the maximum payload plus one. All pass.
