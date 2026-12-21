# Level 12 — Robotics System Integration, research and measurement notes

Clause 3.12 topic order, 18 topics. Chapter plan:

- Ch1 "Deciding the shape before cutting wire" (4): system-engineering-fundamentals,
  hardware-architecture, software-architecture, controller-architecture
- Ch2 "Getting two computers to agree" (5): pi-arduino-integration,
  uart-communication, can-communication, message-framing, crc
- Ch3 "Keeping it running, and on time" (4): watchdog-systems, real-time-control,
  power-distribution, electrical-integration
- Ch4 "Attaching the physical world" (2): sensor-integration, actuator-integration
- Ch5 "Seeing what it is doing" (3): database-integration,
  local-dashboard-development, system-diagnostics

4 + 5 + 4 + 2 + 3 = 18.

## What the build machine can and cannot run

Probed 2026-12-20, Python 3.7.9 on Windows 11 Pro 10.0.26100.

PRESENT: sqlite3, struct, socket, select, threading, queue, binascii, zlib,
http.server, json, csv, statistics, ctypes, flask. Also avr-g++ (GCC) 7.3.0 and
Node v12.22.12 from earlier levels.

ABSENT: pyserial, smbus, spidev, python-can, paho.mqtt.

Consequence for the level, which the lessons must state rather than hide: no
example in this level touches a real serial port, a real I2C bus or a real CAN
bus. The protocol logic is what the examples exercise, over a local socket pair
or in memory, and the physical layer is not exercised at all. That is a real
limitation and it is the transferable half of the work: framing, CRC, timeout
and watchdog logic is identical whatever carries the bytes, and nothing about
the examples proves a wire works.

## Real-time control: measured on this machine

This is the strongest measurement in the level and it refutes the obvious way to
write a fixed-rate loop.

**Clock resolution.** time.perf_counter() reports a resolution of 100 ns.
time.monotonic() reports 15.625 ms, the classic Windows scheduler tick. So
timing a 20 ms control loop with monotonic() on Windows measures nothing: the
clock is less precise than the interval. perf_counter() is the one to use.

**time.sleep(t) actual elapsed, 200 calls per row, milliseconds:**

| asked | mean  | min   | max    | median |
|-------|-------|-------|--------|--------|
| 0.0   | 0.828 | 0.008 | 32.028 | 0.014  |
| 1.0   | 6.202 | 0.246 | 35.312 | 4.772  |
| 2.0   | 4.507 | 1.409 | 20.460 | 3.551  |
| 5.0   | 6.143 | 4.215 | 21.148 | 5.683  |
| 10.0  | 11.311| 9.305 | 38.765 | 10.606 |
| 20.0  | 21.132| 18.988| 49.494 | 20.722 |
| 50.0  | 51.455| 49.331| 85.054 | 50.713 |

Asking for 1 ms got a median of 4.8 ms and a worst case of 35 ms. The 2 ms row
has a LOWER mean than the 1 ms row, which is run-to-run noise, not a real
inversion, and the lesson says so rather than theorising about it.

**Fixed-rate loop, 20 ms period, 300 ticks, five runs of each form:**

| mode      | mean gap | min gap | max gap | drift over 6 s |
|-----------|----------|---------|---------|----------------|
| naive     | 20.6-23.1| ~19.0   | 24.4-64.3| +183 to +926 ms |
| corrected | 20.003-20.006 | 10.4-17.3 | 22.6-27.7 | +0.8 to +1.9 ms |

The naive loop, sleep(period) each tick, runs slow by 3 to 15 per cent and the
error accumulates: between 183 and 926 ms lost over six seconds, every run,
never fast. The deadline-corrected loop, which advances a target time and sleeps
only the remainder, holds the mean period to within 6 microseconds and the total
drift to about 1 ms.

**TWO CORRECTIONS, AND THE REASON BOTH WERE NEEDED: MACHINE LOAD.**

First draft. One early run of the corrected loop showed a minimum gap of 0.009
ms, and I was about to write that drift correction "converts drift into
bunching" as a general result.

Second draft, the correction. Across eight corrected runs the minimum gap was
10.4 to 17.3 ms in seven of them, and only one run contained a gap under 1 ms,
so I wrote that bunching happens about once in 2400 ticks rather than routinely.

Third draft, which is this one, and it corrects the correction. Re-running the
same probe later in the session gave minimum gaps of 0.001 ms in three runs of
five, and maximum gaps of 86.3, 59.6, 37.5 and 45.4 ms against the 22.6 to 27.7
ms of the first session. Nothing in the code had changed. What had changed was
the machine: Get-CimInstance Win32_Processor reported 93 per cent CPU load, from
an Android emulator, a MySQL server, a java process and several editor
instances, none of them mine and none of them stoppable by me.

So neither of the first two statements was wrong for its own conditions and
neither was general. The honest form is that the corrected loop skips a sleep
whenever a deadline has already passed, and how often that happens is set by
machine load, not by the loop: roughly one tick in 2400 on a quiet machine and
three runs in five on a loaded one.

**THE RESULT THIS PRODUCED, WHICH IS BETTER THAN THE ONE I WAS LOOKING FOR.**

A bare 20 ms loop with NO work in it at all, 250 ticks, five runs, with CPU load
sampled before and after each run:

| run | load before | load after | mean | median | max | late (>30 ms) |
|-----|-------------|------------|------|--------|-----|---------------|
| 1 | 91% | 100% | 20.02 | 16.85 | 186.58 | 24.0% |
| 2 | 100% | 100% | 20.02 | 19.86 | 52.88 | 5.6% |
| 3 | 100% | 99% | 20.01 | 19.75 | 48.57 | 6.0% |
| 4 | 65% | 99% | 20.04 | 20.05 | 47.93 | 5.2% |
| 5 | 86% | 100% | 20.07 | 20.16 | 34.67 | 1.6% |

An empty loop asking for 20 ms missed a 30 ms deadline on 1.6 to 24.0 per cent
of its ticks and was once 186 ms late, more than nine periods. The mean period
stayed at 20.0 ms throughout, because drift correction fixes the rate and does
nothing for the tail.

This is the strongest argument in the whole level for the two-computer split,
and it is far better evidence than the quiet-machine figures I set out to
collect. A general-purpose operating system under load cannot hold a 20 ms
deadline with nothing in the loop. No amount of restructuring the Python fixes
that, because there is no Python in the empty loop to restructure. The control
loop belongs on the Mega 2560, and clause 3.10 asks for the stop to live there
for an independent reason.

Every timing figure in this level is therefore published with its load
condition attached. A timing figure without one is not a measurement.

## CRC: check values verified and detection measured

**Check values, all three match the published test vector for "123456789":**

| algorithm | computed | published check value |
|-----------|----------|------------------------|
| CRC-8, poly 0x07, init 0x00 | 0xF4 | 0xF4 |
| CRC-16/CCITT-FALSE, poly 0x1021, init 0xFFFF | 0x29B1 | 0x29B1 |
| CRC-32, zlib and binascii | 0xCBF43926 | 0xCBF43926 |

So the implementations used in the lessons are the real algorithms, not
lookalikes, and a reader can check them against any CRC table on the web.

**Detection measured.** 100000 random 16-byte frames per row, seed 20261220,
each frame corrupted and the check recomputed. A miss is a corruption the check
did not notice.

| corruption | xor8 | sum8 | crc8 | crc16 |
|------------|------|------|------|-------|
| single bit flip | 0.000% | 0.000% | 0.000% | 0.000% |
| two bit flips | 11.640% | 6.579% | 0.008% | 0.000% |
| two adjacent bytes swapped | 100.000% | 100.000% | 0.372% | 0.000% |
| burst within one byte | 0.000% | 0.000% | 0.000% | 0.000% |
| burst across two bytes | 0.382% | 0.429% | 0.402% | 0.000% |
| one byte replaced at random | 0.000% | 0.000% | 0.000% | 0.000% |
| whole frame replaced at random | 0.384% | 0.349% | 0.373% | 0.001% |

Three results worth teaching, and all three are measured here rather than
asserted:

1. **Byte order is invisible to a sum or an xor.** Swapping two adjacent bytes
   was missed 100.000 per cent of the time by both xor8 and sum8, because both
   are order-independent by construction: addition and exclusive-or commute.
   CRC-8 missed 0.372 per cent of the same corruptions and CRC-16 missed none.
   This is the single clearest argument in the level for a CRC over a checksum,
   and a swapped pair is exactly what a framing bug produces.

2. **A one-byte check misses about one corruption in 256, however clever it
   is.** On burst-across-two-bytes and whole-frame-random, xor8, sum8 and crc8
   all land between 0.349 and 0.429 per cent, and 1/256 is 0.391 per cent. The
   output width sets the floor and the algorithm cannot beat it. CRC-8 is better
   than sum8 at structured errors and identical at random ones.

3. **CRC-16 missed nothing across six of the seven rows**, 600000 corruptions,
   and missed one frame in 100000 on whole-frame-random. 1/65536 is 0.00153 per
   cent, so a single miss in 100000 is what chance predicts, not a defect.

**The two-bit row, derived and then confirmed exhaustively.** xor8 misses
nearly twice as often as sum8, 11.640 against 6.579 per cent in the sampling
run. I first wrote that down as an observation with a hand-waving reason
attached. It is decidable, so I enumerated it instead: all 128 x 128 ordered
flip pairs over 300 random 16-byte frames, 4876800 effective corruptions.

| check | predicted | enumerated | sampled |
|-------|-----------|------------|---------|
| xor8 | 11.811% | 11.811% | 11.640% |
| sum8 | 6.644% | 6.646% | 6.579% |

The predictions come from the structure of each check:

- xor8 misses a pair exactly when both flips are in the same bit position of two
  different bytes, because exclusive-or of the same bit twice is the identity.
  P = (1/8)(15/16) = 0.11719, divided by the 127/128 of pairs that do not simply
  revert the frame, giving 11.811 per cent.
- sum8 misses the same-bit-position pairs only when one flip adds 2^b and the
  other subtracts it, which is half of them, plus the pairs where both flips are
  in bit 7 and go the same way, since 128 + 128 = 256 = 0 mod 256, again half of
  those. P = ((1/8)(15/16)/2 + (1/8)(1/8)(15/16)/2) / (127/128) = 6.644 per cent.

Both land on the enumerated figure to three decimal places, so this is a closed
form rather than a story. The sampled figures sit 1.7 and 0.8 standard errors
below the true values, which is ordinary sampling noise at n = 100000. The
lesson teaches the closed forms and gives the measured figures beside them.

## Controller architecture: what avr-g++ actually generated

avr-g++.exe (GCC) 7.3.0, -mmcu=atmega2560 -Os -std=gnu++11, on t/avr/control_isr.cpp.
Everything below is COUNTED FROM THE GENERATED LISTING, not measured on
hardware. There is no Mega 2560 on this machine, so no cycle figure here was
observed running; each is a sum of datasheet per-instruction costs over the
instructions the compiler emitted, taking the worst case where an instruction
varies. That is a weaker claim than a measurement and a much stronger one than
an estimate, and the lesson says which it is.

**The cost of the control step.** 126 instructions, 191 worst-case cycles in
control_step itself, plus three calls into libgcc multiply helpers at under 20
cycles each from their disassembly, so about 251 cycles. At 16 MHz that is
15.7 microseconds, or 0.08 per cent of a 20 ms control period.

Set that beside the software-architecture measurement: an empty Python loop on
the loaded build machine was once 68.9 ms late, which is 3.4 whole periods, with
nothing in it. The two ends of the argument differ by about four orders of
magnitude, and that is the two-computer split stated in numbers.

**A FALSE CLAIM I WROTE AND THE ASSEMBLY CAUGHT.** The first version of the
source comment said the routine had "one branch, no division, no loop". No
division was true. No loop was false. The integral term was scaled with
`s_integral >> 4`, and the compiler emitted a four-iteration loop for it:

    ldi r24,4
  1: asr r21 / ror r20 / ror r19 / ror r18
    dec r24
    brne 1b

A 32-bit shift by 4 on an 8-bit machine moves bits across byte boundaries, so
it costs a loop. A shift by 8, 16 or 24 does not: the compiler renames
registers, which is free.

    mov r24,r25 / mov r25,r26 / mov r26,r27 / clr r27

Compiled both ways: 308 bytes with one loop at `>> 4`, 306 bytes with none at
`>> 8`. The size barely moved, which is the point. The saving is about 24
cycles and, more usefully, it makes the cost straight-line. The published file
now shifts by 8 with KI_Q8 raised from 24 to 384 to compensate.

The teachable rule: on an 8-bit machine choose fixed-point scale factors that
are multiples of eight, and read what the compiler produced to find out whether
you did.

**A SECOND CORRECTION, TO "COUNTABLE".** I also wanted to say the cost was
fixed. Disassembling the helpers from libgcc.a showed __muluhisi3 is nine
instructions with zero branches, but __usmulhisi3 contains `sbrs r27, 7`, a
conditional skip on the sign of an operand, so it runs two extra instructions
for some inputs. The cost is therefore bounded and countable to within a few
cycles, which is not the same claim as exactly fixed. At this scale the
difference does not change the architecture, and writing a guarantee is exactly
where the difference would matter.

**The 32-bit read, which the assembly demonstrates better than prose could.**
Reading a 32-bit variable an interrupt writes:

    read_position_naively:  lds r22 / lds r23 / lds r24 / lds r25 / ret
    read_position_safely:   in r18,0x3F / cli / lds x4 / out 0x3F,r18 / ret

Four separate loads either way, because the machine is 8 bits wide. An interrupt
landing between them returns a number that was never in the variable. The safe
version costs three extra instructions and is 24 bytes against 18.

## Framing and link recovery: measured

t/framing.py implements 7E | LEN | SEQ | TYPE | PAYLOAD | CRC16 with HDLC-style
escaping of 7E and 7D, and t/link_test.py exercises it. 2000 frames, 8-byte
payloads, seed 20261220.

NO SERIAL PORT IS INVOLVED. pyserial is absent and no Mega was attached. What is
exercised is the protocol logic, which is identical whatever carries the bytes
and is where essentially all the bugs are. The physical layer is not exercised
and none of this is evidence that a wire works. Every lesson in this chapter
says so.

**Part 1, recovery after damage.** One bit flipped in a random byte, at the
stated rate per kilobyte of wire traffic:

| bit flips/kB | injected | delivered | crc err | resyncs | seq gaps | lost per flip |
|---|---|---|---|---|---|---|
| 0 | 0 | 2000 | 0 | 0 | 0 | - |
| 1 | 38 | 1963 | 33 | 2 | 37 | 0.97 |
| 2 | 77 | 1924 | 70 | 2 | 72 | 0.99 |
| 5 | 193 | 1816 | 165 | 11 | 161 | 0.95 |
| 10 | 387 | 1652 | 304 | 31 | 293 | 0.90 |
| 20 | 775 | 1368 | 543 | 60 | 436 | 0.82 |

Loss per bit flip sits at 0.97 down to 0.82: a corruption costs about one frame
and the decoder is in step again for the next. The ratio falls as damage rises
because two flips increasingly land in the same frame, which is the expected
direction and worth saying rather than leaving as a curiosity.

**Part 2, does escaping matter? This is the strongest result in the chapter.**
Both decoders were given traffic whose PAYLOAD contains 0x7E and 0x7D bytes,
with NO damage on the wire at all:

- escaped:     2000 of 2000 frames delivered, 0 CRC errors, 0 resyncs
- not escaped:   70 of 2000 frames delivered, 3 CRC errors, 5759 resyncs

96.5 per cent of frames lost on a perfect wire. Without escaping the start
delimiter means "a frame may start here", which is not a frame delimiter. This
is a far better argument than any amount of explanation, and it needed no
corruption at all to produce.

**Part 3, whole-buffer feed against byte-at-a-time feed.** Identical traffic and
identical damage, only the delivery differing: 2000 and 2000 with no damage,
1816 and 1816 at 5 flips/kB. Exactly equal, which is what writing the decoder as
a byte-wise state machine is for. A reader that waits for a whole frame works on
a bench, where the frame is already in the buffer, and fails under load, where
it is not. This is the most common integration bug on a serial link and the test
that catches it is three lines.

## Baud rate accuracy on a 16 MHz AVR: computed

t/baud_error.py, from the UBRR equations in the ATmega2560 datasheet. The AVR
divides the system clock by an integer, so achievable rates form a comb.

| requested | normal mode | error | double speed | error |
|---|---|---|---|---|
| 9600 | 9615.4 | +0.16% | 9615.4 | +0.16% |
| 19200 | 19230.8 | +0.16% | 19230.8 | +0.16% |
| 38400 | 38461.5 | +0.16% | 38461.5 | +0.16% |
| 57600 | 58823.5 | +2.12% OVER | 57142.9 | -0.79% |
| 76800 | 76923.1 | +0.16% | 76923.1 | +0.16% |
| 115200 | 111111.1 | -3.55% OVER | 117647.1 | +2.12% OVER |
| 230400 | 250000.0 | +8.51% OVER | 222222.2 | -3.55% OVER |
| 250000 | 250000.0 | 0.00% | 250000.0 | 0.00% |
| 500000 | 500000.0 | 0.00% | 500000.0 | 0.00% |
| 1000000 | 1000000.0 | 0.00% | 1000000.0 | 0.00% |

The useful finding: 115200, the most familiar rate in embedded computing, is
over the roughly 2 per cent per-end working limit in BOTH modes at 16 MHz, while
250000, 500000 and 1000000 divide the clock exactly for zero error and are
faster. Two ends disagreeing about U2X at 115200 are 5.7 per cent apart. Also
worth noting: 57600 in normal mode is as bad as 115200 in double speed, while
the odd-looking 76800 is as good as 9600. Familiarity is no guide to accuracy.

## CAN: computed, with sources kept apart by strength

t/can_load.py. No bus involved: python-can is absent and no transceiver was
attached, and the Mega has no CAN controller on board anyway.

Frame lengths, worst case with bit stuffing, classic 2.0A standard:
0 bytes 55 bits, 1 byte 65, 2 bytes 75, 4 bytes 95, 8 bytes 135.

The 8-byte figure of 135 bits is the one quoted throughout the CAN literature,
and the program asserts it, because a frame-length formula that cannot
reproduce the published figure is wrong. Worst-case stuffing over a stuffed
region of N bits is floor((N-1)/4); for 8 data bytes the region is 98 bits and
the stuffing is 24.

ARSTNR message set: 33470 bit/s worst case, of which the IMU at 100 Hz is 40.3
per cent while not being the most urgent message. Hence: assign identifiers by
deadline, not by importance.

Bus load and cable length:

| bit rate | load | practical length | strength of the length figure |
|---|---|---|---|
| 125 kbit/s | 26.8% | 500 m | CiA practical guidance |
| 250 kbit/s | 13.4% | 250 m | CiA guidance, interpolated |
| 500 kbit/s | 6.7% | 100 m | CiA practical guidance |
| 1 Mbit/s | 3.3% | 40 m | ISO 11898-2, 0.3 m stub limit |

ONLY the 40 m figure is ISO-specified. The rest are practical guidance and the
lesson says so; CiA also notes a high-speed optocoupler can reduce 1 Mbit/s to
about 9 m. Since every rate is comfortable for this traffic, the bit rate is
decided by cable length rather than by load, which is the actionable result.

Two places published sources disagree, stated in the program rather than hidden:
the level of the reserved bit r0, and the interframe space (3-bit intermission
in the standard against 7 bits in a TI application note). Neither affects the
conclusion; r0 does not affect length at all, and using 7 would raise every
figure about 3 per cent.

I also wrote a can-cia.org URL into a reference without having fetched it, and
removed it. The CiA figures are attributed by description, and the references
now point only at pages that actually appeared in search results.

## CRC detection: verified, measured and derived

t/crc_detect.py, 224 lines, 98.7 s on the build machine. Published version
reproduces every figure quoted in the lesson exactly. See the detection table
earlier in this file; the program adds part 1, which refuses to continue unless
crc8/crc16/crc32 of "123456789" match 0xF4, 0x29B1 and 0xCBF43926, and part 3,
which enumerates 4876800 flip pairs to confirm the closed forms.

## Level 12 progress

Chapters 1 and 2 complete: 9 of 18 lessons, 400 min (6.67 h), 7 with code,
1078 real code lines, 0 structural problems, topic order matching clause 3.12.

Figure kinds across the nine: tree, bars, bars, stack, cols, matrix, scale,
matrix, matrix. The three matrix figures left are the genuinely tabular ones
(the baud error table, the damage table and the detection table); four others
were converted after noticing seven of nine were matrix.

Runnable artefacts so far: t/hw_budget.py, t/sw_arch.py, t/avr/control_isr.cpp
(+ .s and .o from avr-g++ 7.3.0), t/baud_error.py, t/can_load.py, t/framing.py,
t/link_test.py, t/crc_detect.py. No build record has been assembled for level 12
yet; that is still to do, with hashes, exactly as for level 10.

## Watchdog timeout: measured, and my first measurement was misleading

t/watchdog.py sends a healthy 100 ms heartbeat and asks, for a range of
candidate timeouts, how often a HEALTHY sender would have been declared dead.

**One run, 300 beats, 77 to 80 per cent load.** Gaps: mean 100.0 ms, median
100.0, min 44.0, max 156.0. A 150 ms timeout false-tripped once; 200 ms and
above did not. Conclusion offered by that run: 200 ms, two heartbeat periods.

**Eight runs, 2400 beats, 61 to 100 per cent load.** This is the honest basis.

| run | load | max gap | min gap | median | trips @150 | trips @200 |
|---|---|---|---|---|---|---|
| 1 | 69% | 169.0 | 5.0 | 100.1 | 4 | 0 |
| 2 | 77% | 127.0 | 72.7 | 100.1 | 0 | 0 |
| 3 | 90% | 146.5 | 74.9 | 100.0 | 0 | 0 |
| 4 | 61% | 117.6 | 80.7 | 100.0 | 0 | 0 |
| 5 | 85% | 121.0 | 77.4 | 100.1 | 0 | 0 |
| 6 | 97% | 391.8 | 0.0 | 99.3 | 11 | 5 |
| 7 | 100% | 147.5 | 50.3 | 100.1 | 0 | 0 |
| 8 | 100% | 123.7 | 77.1 | 100.1 | 0 | 0 |

Worst gap across all eight: **391.8 ms, or 3.92 heartbeat periods**, in run 6.
Seven of the eight runs had a maximum under 170 ms, so the outlier is the whole
story and an average of the maxima, 168.0 ms, would hide it completely.

**So my own single-run conclusion was wrong.** A 200 ms timeout, which looked
clean on 300 beats, would have false-tripped five times in run 6. The program
had already printed the warning that one clean run is not a basis for a safety
timeout; the longer run is what turned that warning into evidence. The usable
figure is 400 ms, four heartbeat periods, which clears the worst gap observed.

And then the cost has to be stated rather than hidden: at 0.8 m/s a 400 ms
timeout is 32 cm of travel after the Pi has died before the Mega notices. That
is the real price of running the link watchdog against a general-purpose
operating system, and it is why the CHIP watchdog, which guards the firmware
against itself, belongs on the controller where jitter is microseconds.

## The AVR hardware watchdog

t/avr/watchdog_mega.cpp, compiled with avr-g++ 7.3.0, 139 lines. Confirmed from
the generated assembly: early_wdt_off is placed in `.section .init3` and emits
no `ret`, so execution falls through to .init4 as a naked .init3 function must.
MCUSR at memory 0x54 compiles to I/O address 0x34 (`in r24,0x34`), which is the
expected mapping.

The trap this file exists for: a watchdog reset does not clear the watchdog, so
if the code that runs first after reset is slower than the timeout -- and a
bootloader usually is -- the chip resets again before reaching the first clear,
forever, and the board cannot be reprogrammed over its own serial port. Clearing
MCUSR and disabling the watchdog in .init3, after saving the flags so the
firmware can still report why it restarted, is the fix.

**A SECOND COMPILER FINDING, same lesson as level 12 chapter 1.** Written the
obvious way, `if (s_ms_since_frame < 0xFFFF) { s_ms_since_frame++; }` compiled
to TWO loads of the volatile and two increments, one to test the result and one
to keep it: 32 bytes, ten instructions. The compiler is entitled to, because a
volatile must be re-read and it cannot prove the second read matches the first.
Copying into a local once gives 26 bytes and nine instructions with a single
load. Six bytes is nothing; a redundant 16-bit load in a routine that runs a
thousand times a second from inside a timer interrupt is not. The published file
uses the local.

## Multi-rate scheduling: the experiment that could not be run here

t/multirate.py. A 50 Hz control step (2 ms of work), a 10 Hz log (3 ms) and a
1 Hz telemetry job (80 ms, four control periods long). Total duty 21 per cent,
which is the figure that misleads: a job does not spread its cost over its
period, it spends it all at once.

Two corrections were needed before this program said anything true.

1. **The designs were originally run one after another** and the machine load
   drifted between them, 88, 63 and 80 per cent, so part of the comparison was a
   comparison of how busy the machine happened to be. They are now interleaved
   and repeated three times. That does not remove load; it stops load lining up
   with one design.

2. **The conclusion overclaimed.** With interleaving, run-to-completion and
   chunked differ by around one point of late ticks, and which of them has the
   worse WORST gap changes between runs: one pass gave 86.4 ms chunked against
   89.3 run-to-completion, another gave 101.4 against 86.4. Meanwhile the
   deadline_skip design does almost no work and still showed 82 to 98 ms gaps.
   The platform jitter is larger than the effect under test, so these three
   designs cannot be distinguished on this machine, and the program now says so
   instead of declaring chunking the winner.

That is the third time in this level that a general-purpose operating system has
swamped the thing being measured. It is not a failed experiment; it is the
measurement that says scheduling design cannot be validated on this platform.

**The one unambiguous result, which does survive.** deadline_skip completed 0 of
18 telemetry jobs. An 80 ms job never fits a 20 ms slot, so a check of the form
"is there room in this slot?" refuses it forever. The control loop reports
itself healthy and an entire subsystem has silently stopped. Starvation that
reports success is worse than an overrun that reports lateness, and that result
needs no statistics at all.

None of the three is as good as pre-emption, where the control job interrupts
the slow one mid-way, which is what a timer interrupt on the Mega provides and
what portable Python cannot demonstrate. The lesson says that rather than
pretending the three designs are the whole subject.

## Still to research

Chapter 3 onward: watchdog systems, real-time control, power distribution,
electrical integration, sensor integration, actuator integration, database
integration, local dashboard development, system diagnostics. The real-time
control measurements are already in hand at the top of this file. Nothing is
blocked.

## Topic 15, actuator integration

### PWM frequency against resolution, ATmega2560 at 16 MHz

Exact arithmetic, not a measurement. `f_pwm = f_cpu / (prescaler x range)`, and
in fast PWM the range IS the resolution, so each extra bit halves the
frequency. From `t/pwm_design.py`:

| prescaler | 8-bit | 9-bit | 10-bit | 16-bit |
|---|---|---|---|---|
| 1 | 62500.0 | 31250.0 | 15625.0 | 244.1 |
| 8 | 7812.5 | 3906.2 | 1953.1 | 30.5 |
| 64 | 976.6 | 488.3 | 244.1 | 3.8 |
| 256 | 244.1 | 122.1 | 61.0 | 1.0 |
| 1024 | 61.0 | 30.5 | 15.3 | 0.2 |

Only two settings clear a 20 kHz audibility threshold: 8-bit at 62500 Hz and
9-bit at 31250 Hz. 9-bit was chosen: 512 steps, 0.20% of full scale per step.
**The resolution given up was resolution the mechanism could not use**, so the
audibility requirement cost nothing real on this output. Worth stating as such
rather than presenting 512 steps as an achievement.

Servo side, 20 ms frame fixed by the servo:

| prescaler | tick | ticks per frame | ticks across 1-2 ms |
|---|---|---|---|
| 1 | 0.0625 us | 320000 (does not fit 16 bits) | 16000 |
| 8 | 0.5 us | 40000 | 2000 |
| 64 | 4 us | 5000 | 250 |
| 256 | 16 us | 1250 | 62 |
| 1024 | 64 us | 312 | 16 |

Prescaler 8. Again the servo resolves nothing like 2000 positions, so the limit
is mechanical.

Deadband figures in part 4 of the program (5/10/15/20%) are **assumptions, not
measurements** — no motor was available to ramp. Labelled as such in the
program, the lesson and the drive code.

### Divide against multiply-and-shift, counted from libgcc

`avr-g++ 7.3.0`, `-mmcu=atmega2560 -Os`, library
`.../lib/gcc/avr/7.3.0/avr6/libgcc.a`, disassembled with `avr-objdump -d`.

`__udivmodsi4`: 0x44 = 68 bytes, 34 instructions, of which a bit-serial loop of
**33 iterations**. Loop body is 19 instructions with a `brcs` that skips four
of them. Per iteration, using published AVR cycle counts: 17 cycles when the
conditional subtract is skipped, 20 when it runs. So **about 580 to 680 cycles**
for the whole call. The iteration count and instruction count are read off the
disassembly; the cycle figures are the datasheet's, applied by hand, not timed
on hardware.

`__muluhisi3` (0x16 = 22 bytes) calls `__umulhisi3` (0x1e = 30 bytes). Four
`mul` plus three `mul` and a handful of adds, **no loop**: about 48 cycles.

Compiled sizes of the two mapping functions:

| version | function bytes | library pulled | total |
|---|---|---|---|
| `(x * 656) >> 16` | 38 | 22 + 30 = 52 | 90 |
| `x / 100` | 48 | 30 + 68 = 98 | 146 |

`t/avr/actuator_drive.cpp` compiles to 116 bytes text, 2 bytes bss, and calls
`__muluhisi3` twice with no divide anywhere.

### A claim of mine that measurement refuted

The comment in `actuator_drive.cpp` originally argued: 656/65536 is 0.0977%
high; 0.0977% of a 434-count span is 0.42 of a count; 0.42 < 1 step; therefore
the shift cannot change the output.

**Wrong.** Comparing all 101 commands against the true divide: they disagree by
one count for **21 of the 101**. A fractional error smaller than one step still
crosses an integer boundary whenever the exact value sits near one. One count of
511 is 0.2% of full scale, so the shift is still right for a wheel — but for a
checked reason, not for an argument that merely sounded convincing. The comment
now records both the refuted reasoning and the measurement.

Two cycle figures in that same comment were invented before counting ("about 230
cycles" for the divide, "single figures" for the multiply). Both replaced with
the counted 580-680 and 48.

### A real bug in my own code, found by running my own check

`servo_ticks_for_angle` in `t/avr/actuator_drive.cpp` used `(x * 364) >> 15`
to divide by 180. `364 / 32768 = 0.011108`, which is **1/90, not 1/180**.

Checked over all 181 angles against the exact divide:

- **180 of 181 angles wrong**, worst by **1999 ticks** out of a 2000-tick range
- at 180 degrees it returned 5999 ticks: a **3.0 ms pulse** where the servo
  expects 2.0 ms, which drives the horn into its mechanical stop and holds it
  there stalled

The original comment read: *"364/32768 = 1/90.02, 0.02 per cent low, under one
tick over the whole range"*. **Every number in that sentence is correct.** It
states plainly that the constant divides by 90, inside a function whose job is
to divide by 180, and it was read several times without the contradiction
registering, because the arithmetic looked already checked.

Corrected constant **182**: `0.005554199` against `1/180 = 0.005555556`, 0.0244%
low. 54 of 181 angles differ from the exact divide, every one by exactly one
tick; endpoints land on 2000 and 3999. 181 and 183 were also checked: 172 of 181
wrong, worst 12 and 11 ticks respectively.

Lesson: an all-inputs check found in one function what a careful comment had
failed to catch in the next function down.

### 16-bit timer register writes, from the generated assembly

`drive_set_speed` writes OCR1A as two stores, high byte first:

```
sts 136+1,r25
sts 136,r24
```

That is the order the hardware requires: a 16-bit timer register is reached
through one shared TEMP register, so the high-byte write stages and the
low-byte write commits. An interrupt between the two that touches any other
16-bit timer register corrupts the staged half.

### Phase-correct PWM, prescaler 1

Range is `2 x (2^bits - 1)` rather than `2^bits`:

| bits | fast | phase-correct | ratio |
|---|---|---|---|
| 8 | 62500.0 | 31372.5 | 1.992 |
| 9 | 31250.0 | 15655.6 | 1.996 |
| 10 | 15625.0 | 7820.1 | 1.998 |
| 16 | 244.1 | 122.1 | 2.000 |

Not used: it would push 9-bit under the audible threshold and buy nothing a
wheel can follow.

## Topic 16, database integration

`t/db_logging.py`. SQLite 3.31.1, Python 3.7.9, 2000 rows a run, 3 runs each,
real file on disk.

| method | best s | rows/s | ms/row | x slowest |
|---|---|---|---|---|
| commit per row, default | 6.253 | 307 | 3.259 | 1.0x |
| one transaction | 0.018 | 104420 | 0.010 | 340.3x |
| executemany | 0.014 | 141890 | 0.007 | 462.4x |
| WAL + one transaction | 0.019 | 100843 | 0.010 | 328.7x |
| WAL + commit per row | 0.659 | 2721 | 0.368 | 8.9x |
| WAL + sync NORMAL, per row | 0.112 | 13947 | 0.072 | 45.5x |

**The 462x spread is real and nearly meaningless.** Batching is fast because it
promises less: after a batched write a power cut loses all 2000 rows, not one.

**A claim of mine that reading the pragmas refuted.** The program first
concluded the honest comparison was default per-row against WAL + synchronous
NORMAL, since both commit every row. Wrong: NORMAL stops fsyncing on commit.
Verified directly — default is `journal_mode=delete, synchronous=2 (FULL)`, and
setting `journal_mode=WAL` **leaves synchronous at 2**.

So the like-for-like pair is default per-row against **WAL per-row**: both
fsync, both survive power loss, differing only in journal mechanism. Across
four sessions: **8.2x, 8.6x, 8.9x, 9.6x** while absolute rates drifted with
load. That ~9x is the only figure in the table that costs nothing, and it is
nowhere near the largest.

Against a 20 ms control period: 3.259 ms/row is **16%**, too much on the usual
tenth guideline. WAL per-row at 0.368 ms is **1.8%** and fits.

### Row cost by column type, 100000 rows, WAL checkpointed away

| schema | bytes/row | MiB per 24 h at 1 Hz |
|---|---|---|
| REAL, INTEGER, REAL | 24.0 | 2.0 |
| timestamp as TEXT | 39.3 | 3.2 |
| timestamp and value as TEXT | 41.2 | 3.4 |

A readable timestamp costs **64% more** storage and card wear for a field any
query can format on the way out.

### Retention: DELETE does not shrink the file

Deleting 50000 of 100000 rows, main file measured after `wal_checkpoint(TRUNCATE)`:

| state | main file bytes |
|---|---|
| before | 2367488 |
| after DELETE (26.9 ms) | 2367488 |
| after VACUUM (11.8 ms) | 1175552 |

DELETE reclaimed **0.0%**; the space went to a freelist of **286 pages =
1171456 bytes**, reusable but not returned. VACUUM reclaimed **50.3%** but
rewrites the whole database and needs room for a second copy — the one thing a
full card lacks. Rotating to a file per day or per run avoids the question.

## Topic 17, local dashboard development

### Clock resolution, checked before anything else

`time.get_clock_info` on this machine: **`time.time` resolution 0.015625 s**,
`perf_counter` **0.0000001 s**. The first version of this measurement used
`time.time` and reported every indexed query as exactly 0.00 ms. Those zeroes
were the clock. Every sub-16 ms figure from that clock was meaningless,
including the ones that looked plausible.

### Query cost against table size, `t/dash_query.py`, best of 9

| rows | latest 100, no ix | latest 100, ix | window, no ix | window, ix |
|---|---|---|---|---|
| 1 000 | 0.70 ms | 0.24 ms | 0.51 ms | 0.52 ms |
| 10 000 | 6.22 ms | 0.16 ms | 1.51 ms | 0.63 ms |
| 100 000 | 59.01 ms | 0.14 ms | 12.50 ms | 0.43 ms |

The index did not make the query faster so much as it made the cost **stop
depending on how big the log is**.

Index cost: build 2.0 / 7.6 / 58.6 ms; file growth **32% / 59% / 70%**.

### Where an 11 ms request actually goes, `t/dash_app.py`

In process 8.91 ms mean, end to end over 127.0.0.1 11.21 ms, so the socket and
HTTP layer is **2.30 ms, 21%**.

| measurement, best of 50, 100000 rows | ms |
|---|---|
| both queries, connection already open | 0.041 |
| both queries, fresh connection each time | 2.768 |
| fresh connection, latest-8 only | 0.463 |
| fresh connection, count(*) only | 2.750 |
| fresh connection, no query at all | 0.157 |

**Two guesses of mine refuted in sequence.** First: the SQL is the cost. No —
both queries warm are 0.041 ms. Second: `count(*)` is inherently expensive
because it scans the table. Also no — warm it is part of that same 0.041 ms,
and `EXPLAIN QUERY PLAN` reports `SCAN TABLE log USING COVERING INDEX ix_log_t`.

The truth is the interaction: `count(*)` walks every page of that covering
index, and **a fresh connection begins with an empty page cache**, so every page
is read again. Connecting per request — the pattern every Flask example shows —
guarantees the cold cost forever. Factor **68**.

**A negative component cost caught a sequencing error.** The first version ran
all in-process requests then all end-to-end ones and reported the socket layer
costing **minus 0.88 ms**. A component cannot cost less than nothing: the
in-process pass had gone first and paid for the cold cache. Interleaving request
by request gave the sensible +2.30 ms.

At 1 Hz, 11 ms is **1.1% of a second — there is no performance problem here**,
and the report says so rather than presenting 68x as a rescue. The change that
matters is `PRAGMA query_only=1`.

### Does a reader disturb the writer? Not answerable here

Twelve interleaved passes:

- **mean commit time unaffected**: with-reader / without-reader ratio **0.91 to
  1.50, average 1.09**. This is what WAL was chosen for, and it holds.
- **worst case rose in 7 of 12 passes** — a coin toss.

Three conclusions drawn and retracted: that the mean rose 5x; that the worst
case reached 141 ms; and then that the worst case "rises consistently by two to
four times". The first two came from one unrepeated pass, the third from three
passes that happened to agree.

The spikes were then chased on the theory that they were WAL auto-checkpoints.
**They are not**: over 3000 commits, those exceeding 2 ms landed at WAL sizes of
**394, 508, 543 and 863 pages against a 1000-page threshold**, with irregular
gaps of 111, 34 and 318 commits. OS jitter, the same jitter that dominated the
scheduling work in chapter 3, and larger than the effect sought.

## Topic 18, system diagnostics

`t/diagnostics.py`. Seven checks, each with a time budget.

| check | ms | budget | result |
|---|---|---|---|
| Python version is usable | 0.01 | 5 | PASS 3.7.9 |
| Monotonic clock resolves finely enough | 0.01 | 5 | PASS 1e-7 s |
| SQLite present and new enough for WAL | 0.01 | 10 | PASS 3.31.1 |
| Log database passes an integrity check | 26.19 | 500 | PASS |
| Writable space for the log | 0.12 | 50 | PASS |
| Serial link library present | 0.39 | 5 | **FAIL** pyserial absent |
| CRC agrees with a published vector | 0.02 | 20 | PASS 0xCBF43926 |

**Total ~27 ms, 1 failed, 0 over budget. Exit status 1.**

The pyserial failure is left visible deliberately: it is genuinely absent from
this machine, and a self-test that passes everywhere is not looking at anything.

### The gap table — the actual output

4 of 10 fault classes have **no detector**:

| fault | detector | latency |
|---|---|---|
| Arduino stops responding | link timeout | 400 ms = 32 cm at 0.8 m/s |
| Frame corrupted in transit | CRC-16 | the frame it arrives in |
| Frames lose sync | stuffing + length | one frame |
| Control loop misses deadline | deadline counter | one 20 ms tick |
| **Supply sag under motor load** | **none** | **NOT DETECTED** |
| **Sensor constant offset** | **none, by proof** | **NOT DETECTED** |
| **Wheel commanded below deadband** | **none** | **NOT DETECTED, hangs** |
| **Storage card wears out** | **none** | **NOT DETECTED** |
| Log database corrupted | integrity_check at startup | next restart |
| Pi loses power mid-write | WAL recovery | next open |

CRC-16 latency figure corrected: an earlier draft of this table wrote "99.9985
per cent of random payloads", which was not a figure `crc_detect.py` produced.
Its actual measured miss rates are **0.000% on 1- and 2-bit flips** and
**0.001% on a randomly replaced frame**, over 100000 frames a row.

Two of the four gaps are cheap to close — a divider on the motor rail plus one
analog channel, and a software check of encoder ticks against commanded motion.
Two cannot be closed in software at all and belong in the operating procedure:
sensor bias (**proved** undetectable, since averaging removed 0.0% of a 45-count
offset) needs calibration against a multimeter, and card wear needs a
replacement schedule.
