# Level 13 — Simulation and Testing: sources, figures and provenance

Fourteen lessons, 630 minutes (10.50 h), fourteen with code, 3479 lines of
listed source. Every figure quoted in a lesson appears in the output of one of
the fifteen artefacts, and every artefact exits 0. Hashes and run times are in
`l13-build-record.md`.

This file records where each class of figure came from, so that a reader can
tell a measurement from a design assumption from a published specification.
That distinction is the whole point of the file: level 13 is about simulation,
and the commonest way a simulation misleads is by presenting an assumption in
the same typeface as a result.

## 1. What kind of number is it?

Four kinds appear, and each lesson labels its own:

**Computed.** Derived by arithmetic from other figures in this project, and
reproducible by running the artefact. The 0.1932 m centre of gravity (topic 2),
the 0.727 m bicycle-model minimum turning radius (topic 8), the 41.50 N of
buoyancy at the design depth (topic 11) and the 349867-tick overflow horizon
(topic 12) are all of this kind. Three of those four have since been corrected by
later work, which is the hazard of the class: a computed figure is only as good
as the figure it was computed from. The buoyancy moved when the wheel radius was
corrected, and the turning radius turned out to be a property of a one-wheel
model rather than of the machine.

**Measured on this machine.** Timings, sizes and the output of real tools.
avr-g++ reporting 214 bytes for `hil_step` (topic 12), the 6289 times real-time
factor (topic 13), the 0.2875 ms ray cast (topic 9). All carry the load
condition, because this machine is not quiet.

**Published.** Taken from a vendor or standards document and cited. The Sony
IMX219 sensor geometry (topic 7) and the Slamtec RPLIDAR A1 specification
(topic 9) are the only two, and both needed correcting after being checked —
see section 4.

**Design figure or illustrative range.** An assumption of this project with no
measurement behind it. Wheel base 0.42 m, mass 26.60 kg, speed 0.80 m/s, row
spacing 0.60 m, water depth 100 mm, friction 0.20 to 0.60, drag coefficient
1.2, and all three Bekker soil parameters. Topic 10 is built around the fact
that its parameters are of this kind.

## 2. Figures reused across topics rather than re-assumed

A body of work disagrees with itself when each file invents its own
assumptions. These are the figures deliberately carried between topics:

| Figure | Value | Established in | Reused in |
|---|---|---|---|
| Robot mass | 26.60 kg | topic 2, nine-block model | 4, 10, 11 |
| Centre of gravity height | 0.1932 m | topic 2, mass properties | 10 |
| Static tipping angle | 47.4 deg | topic 2 | 10, 11 |
| Wheel base / track | 0.42 m | topic 1 | 8, 10, 11 |
| Control period | 20 ms (50 Hz) | level 12 topic 5 | 6, 9, 12, 13 |
| PWM resolution | 9-bit, 0..511 | level 12 topic 5 | 12, 13 |
| Travel speed | 0.80 m/s | design | 7, 8, 9, 11 |
| ADC noise on soil channel | 6 counts | level 12 | 6, 12 |
| First-order model error | 4.989 % over 20 ms | topic 5 | 13 |

Topic 10 is where this mattered: a first draft assumed a fresh 0.22 m centre of
gravity, produced a 43.7 degree tipping angle, and contradicted the 61.7 then
published four topics earlier in the same level. The figure is now imported --
and the published figure was the wrong one. Level 14 topic 8 found that topic 2
had placed the ground a wheel radius below the body origin when the axle itself
sits a radius down, so the height is 0.1932 m and the angle 47.4 degrees. The
discarded guess was 13.9 per cent high and the figure it was overruled by was
41.4 per cent low. Importing a computed figure buys consistency, not accuracy;
the two have to be checked separately. See build record correction 38.

## 3. Published sources, by topic

Topic 1, simulation fundamentals
- Goldberg, What Every Computer Scientist Should Know About Floating-Point
  Arithmetic, https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html
- Python struct module, for the state digest packing,
  https://docs.python.org/3/library/struct.html

Topic 2, 3D robot modelling
- numpy 1.21 linear algebra reference,
  https://numpy.org/doc/1.21/reference/routines.linalg.html
- Standard parallel-axis theorem for the composite inertia tensor.

Topic 3, virtual environments
- numpy array and scalar reference, for the memory figures,
  https://numpy.org/doc/1.21/reference/arrays.scalars.html

Topic 4, physics simulation
- Pixar Physically Based Modelling course notes,
  https://graphics.pixar.com/pbm2001/

Topic 6, sensor simulation
- Widrow and Kollar, Quantization Noise, for the uniform error model.
- Analog Devices MT-001, Taking the Mystery out of the Infamous Formula
  SNR = 6.02N + 1.76 dB,
  https://www.analog.com/media/en/training-seminars/tutorials/MT-001.pdf
- ATmega640/1280/2560 datasheet, ADC section.

Topic 7, camera simulation
- Raspberry Pi Camera Module 2 documentation,
  https://www.raspberrypi.com/documentation/accessories/camera-module-2.html
- Sony IMX219, the sensor in units made BEFORE November 2026. See section 4.
- OpenCV 4.5.5 documentation, https://docs.opencv.org/4.5.5/

Topic 8, navigation simulation
- Coulter, Implementation of the Pure Pursuit Path Tracking Algorithm,
  CMU-RI-TR-92-01, January 1992. Record at
  https://www.ri.cmu.edu/publications/implementation-of-the-pure-pursuit-path-tracking-algorithm/
  and the public-release PDF at https://apps.dtic.mil/sti/pdfs/ADA255524.pdf
- Snider, Automatic Steering Methods for Autonomous Automobile Path Tracking,
  CMU-RI-TR-09-08.

Topic 9, obstacle simulation
- Slamtec RPLIDAR A1 specification, https://www.slamtec.com/en/Lidar/A1Spec
- ISO 18497, safety of highly automated agricultural machinery.

Topic 10, agricultural terrain simulation
- Bekker, Theory of Land Locomotion, University of Michigan Press 1956.
- Wong, Theory of Ground Vehicles, for the parameter tables this project has
  NOT drawn figures from, and for the bevameter method.
- ASABE S313.3, Soil Cone Penetrometer.

Topic 11, flooded field simulation
- IEC 60529, degrees of protection provided by enclosures, for IP67.
- Hoerner, Fluid-Dynamic Drag.

Topic 12, hardware-in-the-loop
- ATmega640/1280/2560 datasheet.
- AVR Libc manual, https://www.nongnu.org/avr-libc/user-manual/

Topic 13, software-in-the-loop
- Bacic, On hardware-in-the-loop simulation, IEEE CDC 2005.
- ISO 26262-6, product development at the software level.

Topic 14, simulation validation
- Roache, Verification and Validation in Computational Science and Engineering.
- ASME V&V 10, Guide for Verification and Validation in Computational Solid
  Mechanics.
- Oberkampf and Roy, Verification and Validation in Scientific Computing.

## 4. Published figures that were wrong when checked

Both published sources in this level were checked against the vendor after the
lessons were drafted, and both needed changing. This is recorded because it is
the argument for checking them.

**The camera sensor is no longer the one the figures describe.** The 3280 by
2464 array, 1.12 micrometre pixel and 3.04 mm focal length are Sony IMX219
figures. The IMX219 has been declared end of life and Camera Module 2 units
manufactured from November 2026 carry a Sony IMX355 instead. The IMX355 pixel
pitch and focal length were not confirmed when this was written. Every
geometric figure in topic 7 therefore applies to a pre-November-2026 module.
`rpicam-hello --list-cameras` reports which sensor is fitted. The lesson, the
artefact docstring and the reference all now say so.

**Three cited URLs did not resolve as written.** The CMU pure-pursuit report
was cited at a `pub_files/pub3/` path that does not exist; it is now cited by
its Robotics Institute record page and the DTIC public-release PDF. The camera
documentation was cited at `accessories/camera.html` rather than
`accessories/camera-module-2.html`. The RPLIDAR page was cited at `/Lidar/A1`
rather than the specification table at `/Lidar/A1Spec`.

**The RPLIDAR figures turned out to be real, and self-inconsistent.** The
1 degree step, 12 m range and 5.5 Hz rotation used in topic 9 as design figures
are exactly what Slamtec publishes, which strengthens the topic. Two further
facts came out of checking. First, the rotation rate is configurable from 2 to
10 Hz by the motor PWM, which turns the lesson's "speed the scanner up"
recommendation from a purchase into a setting worth 81.8 ms of latency and
0.0655 m of stopping distance. Second, the published 8 kHz sampling rate
divided by the published 5.5 Hz rotation gives 1455 samples per revolution and
a 0.2475 degree step, four times finer than the 1 degree the same document
publishes. The two figures do not reconcile by division, so the 1 degree is a
guaranteed bound rather than the nominal step, and topic 9 has been computing
at the pessimistic end of it throughout. Both facts are now in the artefact and
the lesson.

## 5. What this level does not have a source for

- **Any soil parameter.** Topic 10 sweeps k_c, k_phi and n rather than quoting
  them, because this project has measured none and puddled paddy mud is not a
  soil the published tables usually cover. The topic's output is a spread and a
  sensitivity ranking, not a sinkage.
- **Any friction coefficient.** 0.20 to 0.60 is an illustrative range. The
  conclusions in topics 10 and 11 survive the whole range, which is why the
  range is usable.
- **Any measurement of the real robot.** Nothing in this level has been
  compared against the machine in a field. Topic 14 therefore labels the whole
  level verification rather than validation.
- **Any execution of the AVR object code.** Topic 12 compiled it and could not
  run it: no simulator, no board, no pyserial.
- **Ground clearance.** Topic 11 assumes the chassis clears the water and says
  that this is its largest assumption and the cheapest to check with a ruler.

## 6. Corrections made while writing this level

Thirty-eight claims were written, checked and found wrong before publication. They
are listed in full in `l13-build-record.md` with the check that caught each,
and nine of them were caught because a number behaved wrongly rather than
looked wrong. The categories, and how many of each, are in topic 14: of eight ways the
errors were found, one is what an assertion suite does, two more are cheaply
automatable, and five are not automatable at all.
