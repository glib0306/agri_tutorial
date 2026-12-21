/* AgroRobot Academy — ICS-RSS: the seven practical subsystem projects.
   The ICS-RSS architecture document specifies a machine, not a course of projects. These seven builds
   decompose it along its own subsystem boundaries so that each can be built, instrumented and tested
   on a bench at extra-low voltage. Every dimension, material and channel list here is a worked
   teaching design, not an approved construction drawing. Nothing has been built or inspected, and
   every mains item is named as an electrician's work rather than designed. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.ics = AR.ics || {});

  var PROJECTS = [];
  function P(id, slug, name, icon, cap, kind, level, weeks, about, o) {
    o = o || {};
    o.id = id; o.slug = slug; o.name = name; o.icon = icon; o.cap = cap; o.kind = kind;
    o.level = level; o.weeks = weeks; o.about = about;
    o.geom = o.geom || []; o.mats = o.mats || []; o.ch = o.ch || []; o.out = o.out || [];
    o.steps = o.steps || []; o.tests = o.tests || []; o.safety = o.safety || [];
    o.calc = o.calc || []; o.ref = o.ref || []; o.hazard = o.hazard || []; o.modules = o.modules || [];
    PROJECTS.push(o);
    return o;
  }

  /* The reference machine every project is dimensioned against, stated once so the seven builds
     cannot quietly assume different machines. */
  G.machine = {
    rate: 80, takt: 0.75, pitch: 225, belt: 300,
    cocoon: '35 mm × 20 mm × 20 mm, about 2 g',
    cocoonNote: 'The cocoon dimensions and mass used throughout these designs are illustrative planning figures, not measurements. §4.5 of the architecture document requires that final dimensions be established using actual cocoon measurements, and nobody on this project has measured one. A 20 % error in cocoon size is a 20 % error in every spacing, field-of-view and channel-width figure below.',
    rateNote: 'Every project is dimensioned against the document’s target of 80 cocoons per minute, giving a 0.75 s takt. A 225 mm pitch at that rate puts the belt at 300 mm/s, and those three numbers propagate into the exposure, the encoder rate and the pick window of every build here.'
  };

  /* ------------------------------------------------------------------ P1 */
  P('ICS-P1', 'feeder-singulation', 'Feeding and Singulation Bench', 'bi-funnel', 'Feeds 80/min', 'Mechanism',
    'Intermediate', '3 weeks',
    'The feeding section as a standalone bench: a hopper with level sensing, a vibratory feeder whose amplitude is driven from a controller rather than set by hand, an adjustable channel that passes one cocoon and rejects two abreast, a jam timeout derived from the takt, and the detection sensor that hands a separated cocoon to the tracking system with its encoder reading latched in hardware. It is the project that shows why a singulation failure becomes a data integrity failure three stations downstream.',
    {
      geom: [
        ['Hopper volume', '40 L', 'Within the document’s 30–50 L range. At an assumed 0.55 loose packing fraction and a 7.33 cm³ cocoon this holds roughly 3,000 cocoons, which at 80/min is about 37 minutes of production per fill.'],
        ['Hopper outlet', '120 mm × 80 mm with a 60° wall angle', 'Wide enough that a 35 mm cocoon cannot bridge across it on geometry alone; the angle is a starting point and bridging must be observed rather than assumed.'],
        ['Feeder tray', '600 mm long × 90 mm wide, 4° incline', 'Length gives the throw distance for the parts to spread out; the incline is the adjustment that trades conveying speed against back-flow.'],
        ['Singulation channel', '26 mm wide × 24 mm high, adjustable ±6 mm', 'Passes one 20 mm cocoon with clearance and blocks two abreast. Adjustable because the size distribution changes with race, season and supplier.'],
        ['Channel length', '240 mm', 'About seven cocoon lengths, enough for a queue to form and for timed release to separate it.'],
        ['Release gate pitch', '225 mm on the belt', 'The gate opens once per takt, placing cocoons at the pitch Course 04 uses to set the 300 mm/s belt speed.'],
        ['Detection station', '40 mm downstream of the gate', 'Close enough that the detection and the release are the same event for scheduling, far enough that the gate is out of the beam.']
      ],
      mats: [
        ['Hopper', '40 L, stainless or food-grade HDPE, 60° outlet walls', '1', 'Buffer between manual loading and continuous feeding'],
        ['Vibratory feeder tray and drive', 'Linear feeder, adjustable amplitude, 600 × 90 mm tray', '1', 'Meters cocoons forward at a controlled rate'],
        ['Feeder drive controller', 'Amplitude-controllable drive with a 0–10 V or 4–20 mA setpoint input', '1', 'Lets the rate be a controlled variable rather than a knob'],
        ['Vibration isolators', 'Rubber mounts rated for the tray mass', '4', 'Keeps the feeder’s excitation out of the frame and the camera brackets'],
        ['Adjustable channel', 'Aluminium profile with slotted side rails', '1', 'Geometric singulation, set to the product'],
        ['Release gate', 'Pneumatic or solenoid gate with a position switch', '1', 'Timed release at the takt'],
        ['Level sensor', 'Capacitive or ultrasonic, non-contact, 0–400 mm', '1', 'Reports low before it reports empty'],
        ['Jam sensor', 'Through-beam photoelectric across the channel', '1', 'Confirms flow in the channel; absence is the jam signal'],
        ['Detection sensor', 'Through-beam photoelectric, fast response, across the belt lane', '1', 'One clean edge per cocoon at a repeatable position'],
        ['Lane guide', 'Adjustable rails on the belt, 30 mm apart', '1 pair', 'Constrains lateral position so the detection edge is consistent'],
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Reads the sensors, drives the gate and the feeder setpoint, and streams a record'],
        ['Current-latched input module', 'Opto-isolated input with a hardware latch or counter capture', '1', 'Captures the encoder at the detection edge rather than in software']
      ],
      ch: [
        ['L1', 'an', 'Hopper level', 'Above the hopper, looking down at the fill', 'Converts the buffer into minutes of remaining production so an operator can refill without stopping the line.'],
        ['J1', 'din', 'Channel flow beam', 'Across the singulation channel, two thirds along', 'Confirms cocoons are moving. Its silence for longer than a takt-derived timeout is the jam signal.'],
        ['D1', 'din', 'Cocoon detection beam', 'Across the belt lane, 40 mm after the release gate', 'The event that assigns a tracking identifier and latches the encoder position. Everything downstream hangs on this edge.'],
        ['G1', 'din', 'Gate position confirmation', 'On the release gate body', 'Proves the gate actually moved, rather than that it was commanded to.'],
        ['T1', 'sht', 'Enclosure temperature and humidity', 'Inside the controller enclosure', 'Condensation in a humid reeling environment is the enclosure failure mode; this is the channel that sees it coming.'],
        ['V1', 'ds18b20', 'Feeder drive temperature', 'On the feeder drive heatsink', 'A drive running hot is a drive about to change its amplitude characteristics, which looks like a feed rate problem.']
      ],
      out: [
        ['Y1', 'dout', 'Release gate solenoid', 'The timed release gate, one pulse per takt'],
        ['Y2', 'dout', 'Feeder enable', 'Enables the vibratory feeder drive'],
        ['Y3', 'dout', 'Jam alarm indicator', 'A local beacon so the fault is visible at the machine'],
        ['Y4', 'pwm', 'Feeder amplitude setpoint', 'The drive’s analog setpoint, so the feed rate is closed-loop against the level and flow channels']
      ],
      steps: [
        ['Build and level the frame, and mount the feeder on its isolators', 'Spirit level, torque wrench', 'Tray level across its width and at the design incline along its length', 'Do not bolt the feeder rigidly to the frame: the isolators are what keep its excitation out of every camera bracket in the machine.'],
        ['Fit the hopper and set the outlet geometry', 'Hand tools', 'Cocoons flow from the hopper onto the tray without bridging when the tray runs', 'Bridging is observed, not calculated. Run a full hopper and watch it empty before trusting the outlet angle.'],
        ['Mount the adjustable channel and set it to the product', 'Feeler gauges, callipers', 'One cocoon passes freely; two abreast will not enter', 'Set it against the largest cocoons you have, not the average, or the first large one jams it.'],
        ['Install the level, jam and detection sensors and the lane guide', 'Alignment jig, multimeter', 'Each sensor gives a clean transition with the lane guide fitted', 'Align the detection beam before setting any threshold. A threshold tuned around a bad alignment hides the problem until production.'],
        ['Wire the controller at extra-low voltage and verify every input', 'Multimeter, wire ferrules', 'Each channel reads correctly and each output drives its load', 'Keep the feeder drive’s mains wiring entirely separate and have it installed by an electrician. Nothing in this build touches the mains side.'],
        ['Configure the jam timeout from the takt', 'Serial terminal', 'The timeout is set from the configured rate with a stated margin, and the margin is recorded', 'A timeout shorter than the real inter-arrival variation produces an alarm storm, which trains operators to ignore alarms.'],
        ['Commission the release gate timing against the takt', 'Oscilloscope or logic analyser on the gate signal and detection beam', 'One release per takt, with the detection edge following at a consistent interval', 'Lock out the gate before adjusting it. A pneumatic gate moves fast and without warning.'],
        ['Verify the hardware encoder latch at the detection edge', 'Logic analyser, measured belt travel', 'The latched count corresponds to the detection edge, not to the software that read it', 'This is the step that decides whether every pick coordinate in the machine is right. Do not accept a software timestamp here.'],
        ['Run a counted batch and measure singles, pairs and gaps', 'Tally counter, the controller’s own log', 'Pair rate and gap rate recorded, with every unresolved pair flagged for REVIEW', 'Count by hand at least once. A count that comes only from the machine cannot detect the machine miscounting.']
      ],
      tests: [
        ['Hopper buffer duration', 'Fill the hopper, run at rate, and time it to the low-level signal', 'Duration recorded and converted to minutes; the low signal arrives with enough margin to refill without stopping'],
        ['Feed rate control', 'Sweep the amplitude setpoint and count delivered cocoons per minute at each point', 'A monotonic, repeatable relationship between setpoint and rate across the working range'],
        ['Singulation performance', 'Count singles, pairs and gaps over a counted batch', 'Pair rate below the agreed limit, and every pair detected rather than passed'],
        ['Jam detection', 'Deliberately block the channel during a run', 'Alarm within the configured timeout, feeder disabled, and the event logged with a cause'],
        ['Detection repeatability', 'Pass the same cocoon repeatedly at several lateral positions', 'Latched position spread within the agreed budget; lateral sensitivity quantified and reported'],
        ['Encoder latch integrity', 'Compare latched counts against a logic-analyser capture of the detection edge', 'Latched count corresponds to the edge, with no software-dependent offset'],
        ['Cocoon damage', 'Inspect a counted sample before and after passing through the bench', 'No increase in damage beyond the agreed limit'],
        ['Fail-safe', 'Disconnect each sensor in turn during a run', 'Feeder stops, the channel is recorded as invalid rather than as zero, and an alarm is raised']
      ],
      safety: ['The vibratory feeder drive is a mains appliance. Its supply, protection and earthing are an electrician’s work and nothing in this build attempts them.',
        'The release gate moves fast and without warning. Lock out the gate supply before any adjustment, and keep the adjustment accessible from outside the moving envelope.',
        'A mechanism that can wedge a cocoon can wedge a finger. Clear blockages with the drive isolated, never by reaching into a running channel.',
        'Fine organic dust from cocoons is a respiratory irritant and an abrasive. Extract or mask when running batches, and keep it out of the drive and the enclosure.'],
      hazard: ['Mains electricity at the feeder drive', 'Fast-moving pneumatic or solenoid gate', 'Entrapment in the channel and at the gate', 'Fine organic dust'],
      calc: ['ics-takt', 'ics-belt-speed', 'ics-encoder'],
      ref: ['azhar2021', 'borangiu2002'],
      modules: ['ICS-C03-02', 'ICS-C03-03', 'ICS-C03-05', 'ICS-C03-07', 'ICS-C18-01']
    });

  /* ------------------------------------------------------------------ P2 */
  P('ICS-P2', 'tracking-conveyor', 'Position-Tracking Conveyor', 'bi-arrow-left-right', '300 mm/s belt', 'Motion',
    'Intermediate', '3 weeks',
    'The conveyor built as what the architecture actually asks for: a measuring instrument that happens to carry things. A belt, a drive, a quadrature encoder on the belt rather than on the motor, photoelectric detection, and a controller that maintains a position register in counts and converts detections into belt coordinates. The commissioning test that matters is the calibration against a measured travel, because that is the one that separates encoder resolution from belt accuracy.',
    {
      geom: [
        ['Belt width', '350 mm', 'Within the document’s 300–450 mm range, and wide enough for a 30 mm lane with generous side clearance.'],
        ['Belt length', '1,400 mm between pulley centres', 'Long enough to carry the detection station, two inspection stations at the 225 mm pitch and a 600 mm pick region.'],
        ['Drive pulley effective diameter', '60 mm including belt thickness', 'Chosen so a 1,000-line encoder decoded in quadrature gives 0.0471 mm per count, about 21 counts per millimetre.'],
        ['Design belt speed', '300 mm/s', '225 mm pitch at 80 cocoons per minute. This is the figure the exposure, encoder rate and pick window of the whole machine are derived from.'],
        ['Encoder rate at design speed', '6,366 counts/s', '300 mm/s ÷ 0.0471 mm/count. One count every 157 µs, which is why it goes to a hardware counter and not into a PLC scan.'],
        ['Lane guide spacing', '30 mm, adjustable', 'Constrains lateral position so the detection beam is broken at a consistent point along the cocoon.'],
        ['Pick region', '600 mm along the belt', 'At 300 mm/s this is a 2.0 s pick window, which has to contain one complete robot cycle including vacuum make and release.']
      ],
      mats: [
        ['Conveyor belt and frame', '350 mm wide, 1,400 mm centres, food-grade belt, adjustable tensioner', '1', 'Carries cocoons past the inspection stations'],
        ['Geared motor and drive', 'Speed-controllable drive with a 0–10 V setpoint', '1', 'Sets belt speed as a controlled variable'],
        ['Incremental encoder', '1,000 lines, quadrature, shaft or hollow-bore', '1', 'Belt position in counts — the machine’s coordinate system'],
        ['Encoder mounting', 'Measuring wheel or belt-driven shaft, spring-loaded against the belt', '1', 'Measures the belt rather than the motor, so slip is visible'],
        ['Detection sensor', 'Through-beam photoelectric, fast response', '1', 'One edge per cocoon at a repeatable position'],
        ['Station sensors', 'Through-beam photoelectric', '2', 'Station arrival confirmation at each inspection position'],
        ['Lane guides', 'Adjustable rails, PTFE or UHMW faced', '1 pair', 'Lateral constraint with low friction'],
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Counter input, detection capture, belt coordinate conversion and record output'],
        ['Line driver receiver', 'RS-422 differential receiver for the encoder', '1', 'Encoder signal integrity over a noisy machine; single-ended encoder signals near a drive are a known failure'],
        ['Shielded cable', 'Screened, 4-core, for the encoder run', '1', 'Earthed at one end only, routed away from the motor cable']
      ],
      ch: [
        ['E1', 'enc', 'Belt encoder, quadrature', 'On a measuring wheel or belt-driven shaft', 'The position reference for the entire machine. Every station offset, every pick coordinate and every tracking record is expressed in these counts.'],
        ['D1', 'din', 'Cocoon detection beam', 'Across the lane at the head of the belt', 'Assigns the tracking identifier and latches the encoder count. This edge is the origin of each cocoon’s record.'],
        ['S1', 'din', 'Station 1 arrival', 'At the external inspection position', 'Confirms the cocoon reached the station the schedule said it would, which is how a lost cocoon is detected rather than inferred.'],
        ['S2', 'din', 'Station 2 arrival', 'At the internal optical station', 'The same confirmation at the second station; two confirmations bound where a loss occurred.'],
        ['M1', 'an', 'Drive setpoint readback', 'At the motor drive analog input', 'Proves the commanded speed is what the drive received, which separates a control fault from a mechanical one.'],
        ['T1', 'sht', 'Enclosure temperature and humidity', 'Inside the controller enclosure', 'Condensation monitoring in a humid environment.']
      ],
      out: [
        ['Y1', 'pwm', 'Belt speed setpoint', 'The motor drive analog setpoint'],
        ['Y2', 'dout', 'Belt enable', 'Enables the conveyor drive'],
        ['Y3', 'trig', 'Station 1 camera trigger', 'Hardware trigger pulse derived from the encoder count, not from software timing'],
        ['Y4', 'trig', 'Station 2 optical trigger', 'Hardware trigger for the transillumination measurement cycle']
      ],
      steps: [
        ['Assemble the conveyor frame and fit the belt', 'Spirit level, straightedge', 'Belt tracking stable with no edge contact over a continuous run', 'Belt tracking is set by pulley alignment and even tension, not by guides. Guides that hold a mistracking belt wear it out.'],
        ['Mount the encoder on a belt-driven measuring wheel', 'Hand tools, feeler gauge', 'Wheel contacts the belt with even spring pressure and no slip under acceleration', 'Mounting the encoder on the motor instead makes belt slip invisible, which turns a mechanical fault into an unexplained software error.'],
        ['Wire the encoder through a differential receiver on screened cable', 'Multimeter, oscilloscope', 'Clean quadrature edges at full speed with the drive running', 'Earth the screen at one end only. Earthing both ends near a motor drive creates the loop that produces the intermittent count errors.'],
        ['Fit the detection and station sensors and the lane guides', 'Alignment jig', 'A clean edge from each sensor at every lateral position inside the lane', 'Align first, threshold second. Always.'],
        ['Configure the counter input and verify the count rate at design speed', 'Serial terminal, tachometer', 'Counts accumulate at about 6,366 per second at 300 mm/s with no missed counts', 'Check the counter against the input’s maximum frequency before trusting it. A counter that silently saturates loses position slowly.'],
        ['Calibrate counts against a measured travel', 'Steel rule or laser distance meter over at least 1,000 mm', 'Measured millimetres per count recorded, with the deviation from the nominal 0.0471 noted', 'This is the step that turns resolution into accuracy. Record the constant with a date so its drift becomes a wear measurement.'],
        ['Derive and verify the station offsets in counts', 'Known cocoon or marker, the controller log', 'Each station offset established by measurement, not by tape measure arithmetic', 'An offset taken from the drawing rather than from the belt is wrong by whatever the build tolerance was.'],
        ['Generate the camera triggers from the encoder and verify timing', 'Logic analyser', 'Trigger pulses occur at the configured counts, repeatably, independent of controller load', 'A trigger generated in software jitters with the controller’s workload, which appears later as an unexplained position error.'],
        ['Run a loaded soak and reconcile detections against station arrivals', 'The controller log', 'Detections and arrivals reconcile for every cocoon, or the difference is logged as an event', 'Reconciliation is the only way a lost cocoon is noticed. Without it, loss is silent.']
      ],
      tests: [
        ['Belt tracking', 'Straightedge and feeler gauge along the run; measure drift over a long continuous run', 'No measurable drift and no edge contact over the agreed run length'],
        ['Encoder resolution', 'Count pulses over a measured travel of at least 1,000 mm', 'Measured millimetres per count within the agreed tolerance of the nominal figure'],
        ['Belt slip', 'Repeat the calibration at the start and end of a long run at design speed', 'Calibration constant unchanged within tolerance; any progressive change reported as slip, not corrected in software'],
        ['Count integrity at speed', 'Accumulate counts over many belt revolutions and compare with the expected total', 'No accumulated loss; a counter that drops counts under load is replaced, not compensated'],
        ['Detection repeatability', 'Pass a marker repeatedly at several lateral positions', 'Latched count spread within the agreed budget, with lateral sensitivity quantified'],
        ['Trigger timing', 'Logic-analyser capture of trigger pulses against encoder counts under varying controller load', 'Pulses at the configured counts with jitter inside the agreed budget and no dependence on load'],
        ['Reconciliation', 'Compare detections, station arrivals and records for a counted batch', 'Every detection accounted for; discrepancies logged as events rather than absorbed'],
        ['Fail-safe', 'Disconnect the encoder during a run', 'Belt stops, position is marked invalid rather than frozen, and an alarm is raised']
      ],
      safety: ['The conveyor motor and its drive are mains equipment. Supply, protection, earthing and the drive installation are an electrician’s work and are not designed here.',
        'A conveyor nip point at the pulleys will take a finger or a sleeve. Guard both pulley ends before the first run and keep the guards in place for every subsequent one.',
        'Lock out the drive before touching the belt, the encoder wheel or the guides. A belt that is merely stopped is not a belt that is safe.',
        'A moving belt carrying light objects generates and distributes fine dust. Keep it out of the encoder optics and the enclosure.'],
      hazard: ['Mains electricity at the motor drive', 'Nip points at both pulleys', 'Entanglement with a moving belt', 'Fine organic dust'],
      calc: ['ics-belt-speed', 'ics-encoder', 'ics-robot-cycle'],
      ref: ['borangiu2002', 'lin2016'],
      modules: ['ICS-C04-01', 'ICS-C04-02', 'ICS-C04-03', 'ICS-C04-06', 'ICS-C18-02']
    });

  /* ------------------------------------------------------------------ P3 */
  P('ICS-P3', 'vision-station', 'Vision Inspection Station', 'bi-camera', 'One camera position', 'Machine vision',
    'Advanced', '4 weeks',
    'One camera position built properly: a triggered industrial camera, a strobed LED with a hardware current limit, a grey reference patch inside the field of view, and a focus metric recorded with every frame. Every number from the machine vision and lighting courses lands here — millimetres per pixel, the exposure that holds blur to one pixel, depth of field at the chosen aperture, and the bandwidth the station consumes.',
    {
      geom: [
        ['Sensor', '2,448 × 2,048 px, 3.45 µm pitch — 8.4456 mm × 7.0656 mm', 'A 5 MP global-shutter class sensor, which the document’s 2–5 MP range allows.'],
        ['Working distance', '400 mm', 'Far enough to keep the lens and the lighting clear of the belt and the guarding, close enough for a useful field of view at a standard focal length.'],
        ['Lens focal length', '12.5 mm', 'The ideal for a 250 mm field of view is 13.51 mm; rounding down to the standard 12.5 mm widens the field, which fails safe.'],
        ['Field of view', '270.3 mm × 226.1 mm', '8.4456 × 400 / 12.5 = 270.3 mm wide. Covers the 225 mm pitch with margin so one cocoon is alone in the frame.'],
        ['Resolution', '0.1104 mm per pixel', '270.3 / 2,448. The smallest reliably detectable feature at three pixels across is about 0.33 mm.'],
        ['Maximum exposure', '368 µs', '0.1104 mm per pixel ÷ 300 mm/s for a one-pixel blur budget. This is why the illumination is strobed rather than continuous.'],
        ['Depth of field', 'About 81.6 mm at f/5.6', 'At a magnification of 0.0312 with a two-pixel circle of confusion. Far more than a 20 mm cocoon needs, so focus is not the constraint here.'],
        ['Station bandwidth', '6.68 MB/s triggered', 'One 5,013,504-byte frame at 1.333 per second. Free-running at 60 fps would be 300.8 MB/s, which does not fit a gigabit link.']
      ],
      mats: [
        ['Industrial camera', '2,448 × 2,048, global shutter, GigE Vision, hardware trigger input', '1', 'Triggered acquisition tied to the encoder'],
        ['Lens', '12.5 mm, C-mount, resolving the 3.45 µm pixel pitch, lockable iris and focus', '1', 'Sets the field of view and must hold its setting'],
        ['LED strobe head', 'Matched wavelength, rated for pulsed operation at the chosen current', '1', 'Delivers the full exposure inside 368 µs'],
        ['Strobe driver', 'Constant-current pulsed driver with a hardware current limit and pulse-width limit', '1', 'The hardware limit is what protects the LED when the timing fails'],
        ['Diffuser or ring adapter', 'Matched to the head; a backlight panel for the silhouette configuration', '1 set', 'Different defect classes need different illumination geometry'],
        ['Grey reference patch', 'Calibrated diffuse grey target, mounted inside the field of view', '1', 'Makes illumination a measured value on every frame'],
        ['Calibration target', 'Dot or checkerboard target of certified pitch', '1', 'Establishes real scale and lens distortion, which the thin-lens arithmetic cannot'],
        ['Semi-kinematic camera mount', 'Located by features, adjust-then-lock', '1', 'The camera returns to the same position after service, so calibration survives'],
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Trigger sequencing, strobe gating, reference and temperature channels'],
        ['Enclosure', 'IP-rated, with a protected optical window and an accessible lens door', '1', 'Dust is the enemy, and an inaccessible lens is an uncleaned lens']
      ],
      ch: [
        ['P1', 'an', 'Strobe current monitor', 'Across the driver sense resistor', 'Confirms the pulse actually delivered the current it was commanded to; a dim strobe and a short exposure look identical in the image.'],
        ['R1', 'an', 'Reference patch photodiode', 'Viewing the illuminated grey patch', 'An independent measurement of illumination on every frame, so LED decay becomes a trend instead of a mystery.'],
        ['F1', 'din', 'Trigger acknowledge from the camera', 'Camera strobe-out or exposure-active line', 'Proves the camera actually exposed. A trigger issued is not a frame captured.'],
        ['V1', 'ds18b20', 'LED head temperature', 'On the LED head heatsink', 'LED output falls as the junction heats, so this channel explains a drifting reference patch.'],
        ['T1', 'sht', 'Enclosure temperature and humidity', 'Inside the camera enclosure', 'Condensation on an optical window is the failure that looks like a focus problem.'],
        ['A1', 'an', 'Ambient light monitor', 'Looking away from the strobe, into the station ambient', 'Quantifies the ambient the bandpass filter has to reject, including mains-frequency flicker.']
      ],
      out: [
        ['Y1', 'trig', 'Camera trigger', 'The camera hardware trigger input, gated from the encoder count'],
        ['Y2', 'dout', 'Strobe fire', 'The strobe driver trigger, timed inside the camera exposure window'],
        ['Y3', 'pwm', 'Strobe current setpoint', 'The driver current setpoint, below the hardware limit at all times'],
        ['Y4', 'dout', 'Station fault indicator', 'A local beacon for a failed trigger acknowledge or a reference patch out of range']
      ],
      steps: [
        ['Mount the camera on its semi-kinematic mount at the design working distance', 'Tape measure, spirit level', 'Camera square to the belt plane at 400 mm, repeatably removable', 'Square it before focusing. A tilted camera gives a field of view that varies across the frame and a calibration that cannot fix it.'],
        ['Fit the lens, set the field of view and lock the focus and iris', 'Calibration target, hex key', 'Field of view 270.3 mm wide, focus and iris locked', 'Lock both rings. An unlocked iris drifts with vibration and takes the exposure budget with it.'],
        ['Install the strobe head and the diffuser, and set the geometry for the defect class', 'Hand tools', 'Illumination even across the field with no specular hotspot in the lane', 'Decide the illumination geometry against real cocoons before anything is trained on the images. Lighting is not a parameter to tune later.'],
        ['Wire the strobe driver with its hardware current and pulse-width limits set', 'Multimeter, oscilloscope on the sense resistor', 'Measured pulse current and width inside the device’s pulsed rating with the hardware limit proven by test', 'Prove the hardware limit by commanding an over-long pulse with the LED replaced by a dummy load. A limit that has never been tested is not a limit.'],
        ['Mount the grey reference patch inside the field of view', 'Hand tools', 'Patch visible in every frame, outside the cocoon lane, evenly illuminated', 'Put it where a cocoon can never cover it, or the measurement it provides becomes intermittent.'],
        ['Generate the trigger from the encoder count and verify the acknowledge', 'Logic analyser', 'One trigger per cocoon at the configured count, with an acknowledge for every trigger', 'An unacknowledged trigger must be an event, not a silently missing frame.'],
        ['Time the strobe pulse inside the exposure window', 'Oscilloscope on trigger, exposure-active and strobe fire', 'Strobe pulse fully contained within the exposure, with margin at both ends', 'A strobe that fires partly outside the exposure gives an under-exposed frame that looks like a lighting failure.'],
        ['Calibrate scale and distortion with the certified target', 'Calibration target, analysis script', 'Measured millimetres per pixel and a distortion model, recorded with a date and a version', 'Calibrate in the working plane at the working distance. A target at the wrong height calibrates the wrong magnification.'],
        ['Measure the achieved resolution against a known feature', 'Resolution target or a feature of certified size', 'Smallest resolvable feature measured and compared with the 0.33 mm arithmetic', 'Report what you measured, not what the arithmetic predicted. The difference is the information.'],
        ['Record a focus metric and the patch level with every frame and soak', 'Acquisition script', 'Both logged per frame; a long soak shows the trend and its noise', 'These two numbers are the cheapest predictive maintenance in the machine, and they only exist if you log them from the first day.']
      ],
      tests: [
        ['Geometric calibration', 'Image a certified target in the working plane', 'Measured millimetres per pixel within tolerance of the design figure; distortion model recorded'],
        ['Achieved resolution', 'Image a resolution target or a feature of certified size', 'Smallest resolvable feature measured and reported, with the comparison against the 0.33 mm arithmetic'],
        ['Motion blur', 'Image a moving feature at design belt speed at the configured exposure', 'Measured blur within the one-pixel budget'],
        ['Depth of field', 'Image the target at several heights spanning the cocoon thickness and beyond', 'Acceptable sharpness across at least the cocoon thickness plus the belt height variation'],
        ['Lighting uniformity', 'Image a flat diffuse target filling the field of view', 'Illumination variation across the lane within the agreed limit'],
        ['Strobe integrity', 'Oscilloscope capture of pulse current and width over many cycles', 'Current and width within the pulsed rating, stable, and the hardware limit demonstrated'],
        ['Trigger reliability', 'Run a long batch and count triggers against acknowledges and frames', 'Every trigger acknowledged and every frame accounted for; discrepancies logged as events'],
        ['Illumination stability', 'Log the reference patch level and LED temperature over a long soak', 'Drift within the agreed limit, with any temperature correlation reported'],
        ['Bandwidth', 'Measure the actual data rate at the design trigger rate', 'Within the budget, with headroom for the other stations on the link']
      ],
      safety: ['High-intensity pulsed LED illumination is an optical radiation hazard, and near-infrared sources are worse because the blink reflex does not respond to them. Assessing and controlling that hazard is specialist work; no exposure limits or classifications are given here.',
        'Never look into a strobe head, and never run one with the diffuser removed while anybody can see the emitter.',
        'The strobe driver stores energy and delivers high pulse currents. Discharge and isolate before working on it.',
        'The camera and lighting are mounted over a moving belt. Lock out the conveyor before any work inside the station.'],
      hazard: ['Optical radiation from pulsed LED illumination, visible and near-infrared', 'High pulse currents in the strobe driver', 'Moving conveyor beneath the station', 'Fine organic dust on optical surfaces'],
      calc: ['ics-mm-per-px', 'ics-lens', 'ics-motion-blur', 'ics-dof', 'ics-strobe', 'ics-bandwidth'],
      ref: ['zheng2018', 'li2013', 'nagato2013', 'lan2025'],
      modules: ['ICS-C08-02', 'ICS-C08-03', 'ICS-C08-05', 'ICS-C09-03', 'ICS-C09-04', 'ICS-C18-03']
    });

  /* ------------------------------------------------------------------ P4 */
  P('ICS-P4', 'transillumination-head', 'Transillumination Inspection Head', 'bi-lightbulb', 'One optical station', 'Optical measurement',
    'Advanced', '4 weeks',
    'The internal inspection front end: a wavelength-selected LED with a pulsed driver, a photodiode behind a matched bandpass filter, a transimpedance amplifier with its feedback network, an ADC, and the dark–reference–sample measurement cycle that cancels source and detector drift. It is the project with the most electronics and the most careful layout, because a megohm feedback resistor and two picofarads of intentional capacitance are easily swamped by stray capacitance on a careless board.',
    {
      geom: [
        ['Optical axis', 'Vertical through the cocoon, source below and detector above', 'A vertical path is the shortest and most repeatable through a cocoon lying on its side, and it keeps the detector away from belt dust.'],
        ['Source aperture', '6 mm diameter', 'Smaller than the 20 mm cocoon cross-section, so the whole beam passes through the cocoon rather than around it.'],
        ['Detector active area', '1 mm², silicon PIN photodiode', 'Large enough to collect usefully, small enough to keep junction capacitance down, which is what sets the amplifier’s stability requirement.'],
        ['Source–detector separation', '60 mm', 'Leaves room for the cocoon, the belt aperture and both optical windows without an unnecessarily long path.'],
        ['Wavelength', '850 nm, with a 10 nm bandpass filter at the detector', 'Near-infrared, where the published cocoon work operates and where silicon responsivity is near its peak. The filter rejects ambient and mains-frequency flicker.'],
        ['Transimpedance gain', '1 MΩ', 'Turns a 550 nA photocurrent into 0.55 V, comfortable for a 12-bit converter on a 3.3 V reference.'],
        ['Signal bandwidth', '79.6 kHz at 2 pF feedback, reducible to 7.96 kHz at 20 pF', 'The signal changes at the cocoon rate of a few hertz, so bandwidth is deliberately reduced to cut noise.'],
        ['Measurement cycle', 'Dark, reference, sample — three readings per cocoon', 'The ratio cancels LED output drift, detector responsivity drift and amplifier offset. The cost is two extra readings and it is worth it.']
      ],
      mats: [
        ['LED, 850 nm', 'Narrow-beam near-infrared emitter rated for pulsed operation', '1', 'The source, at the wavelength the measurement is designed around'],
        ['Pulsed LED driver', 'Constant-current with hardware current and pulse-width limits', '1', 'Repeatable pulse energy, with the hardware limit protecting the device'],
        ['Silicon PIN photodiode', '1 mm², low capacitance, responsivity near 0.5–0.6 A/W at 850 nm', '1', 'Converts transmitted light to photocurrent'],
        ['Bandpass filter', '850 nm centre, about 10 nm bandwidth, mounted at the detector', '1', 'Rejects ambient light and factory lighting flicker'],
        ['Transimpedance amplifier', 'FET-input op-amp, low bias current, adequate gain-bandwidth product', '1', 'Converts hundreds of nanoamps into a readable voltage'],
        ['Feedback network', '1 MΩ precision resistor and a 2 pF C0G capacitor, guarded layout', '1 set', 'Gain and stability; the guard ring is part of the component, not decoration'],
        ['ADC', '12-bit or better, differential input, with its own reference', '1', 'Digitises the amplifier output with a known reference'],
        ['Optical windows', 'Near-infrared transmitting, replaceable, in both apertures', '2', 'Protects the optics from belt dust and is a consumable'],
        ['Light-tight enclosure', 'Matte black internal finish, baffled apertures', '1', 'Stray light inside the head is a direct offset on a small signal'],
        ['Calibration references', 'Neutral density references of known transmittance', '1 set', 'Independent check of the measurement chain against a known attenuation'],
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Sequences the measurement cycle, reads the ADC and streams the record'],
        ['Guarded PCB', 'Four-layer with a guard ring around the amplifier input node', '1', 'At megohm impedances the board is part of the circuit']
      ],
      ch: [
        ['O1', 'an:photo', 'Photodiode signal via the transimpedance amplifier', 'At the ADC input, amplifier output', 'The measurement itself. Read three times per cocoon — dark, reference, sample — so that source and detector drift cancel in the ratio.'],
        ['P1', 'an', 'LED drive current monitor', 'Across the driver sense resistor', 'A dim pulse and an absorbing cocoon produce the same low reading. This channel tells them apart.'],
        ['V1', 'ds18b20', 'Photodiode temperature', 'On the detector mount', 'Dark current roughly doubles every 8 to 10 °C, so a dark reading without a temperature is half a measurement.'],
        ['V2', 'ds18b20', 'LED head temperature', 'On the LED heatsink', 'Output falls as the junction heats, which shows up in the reference reading and is explained by this one.'],
        ['S1', 'din', 'Cocoon-in-station confirmation', 'At the optical station aperture', 'Proves a cocoon was actually in the path. A sample reading taken with an empty path is a reference reading, not a sample.'],
        ['T1', 'sht', 'Enclosure temperature and humidity', 'Inside the head enclosure', 'Condensation on an optical window attenuates, and it attenuates the reference and the sample unequally if it is uneven.']
      ],
      out: [
        ['Y1', 'dout', 'LED pulse fire', 'The pulsed driver trigger, one pulse per reading'],
        ['Y2', 'pwm', 'LED current setpoint', 'The driver current setpoint, always below the hardware limit'],
        ['Y3', 'dout', 'ADC conversion start', 'Synchronises the conversion to the pulse'],
        ['Y4', 'dout', 'Station fault indicator', 'A local beacon for a dark reading out of range or a missing current monitor']
      ],
      steps: [
        ['Lay out and build the amplifier board with a guard ring at the input node', 'Fine-tip iron, flux remover, magnifier', 'Clean board with a continuous guard ring, no flux residue anywhere near the input', 'Flux residue across a megohm input is a resistor you did not design. Clean the board properly and measure the input leakage before trusting it.'],
        ['Fit the 1 MΩ feedback resistor and the 2 pF capacitor with minimum stray capacitance', 'Tweezers, oscilloscope', 'Step response with no sustained ringing and the expected bandwidth', 'Keep the resistor elevated and the tracks short. Stray capacitance across it is comparable to the 2 pF you intended.'],
        ['Verify the amplifier with a known current source before any light', 'Precision current source or a large resistor from a known voltage', 'Output equals current times 1 MΩ across the working range, within tolerance', 'Characterise the electronics before introducing optics. Debugging both at once takes four times as long.'],
        ['Assemble the light-tight head with baffled apertures and matte internal finish', 'Hand tools', 'Dark reading at the noise floor with the source off and the station illuminated from outside', 'Stray light inside the head is an offset that looks exactly like a transparent cocoon.'],
        ['Fit the bandpass filter at the detector and verify ambient rejection', 'Multimeter, a mains-powered lamp', 'Dark reading unaffected by ambient and by a flickering mains lamp held at the aperture', 'Test with a real flickering lamp, not in a dark room. The darkened lab hides the interference the factory will supply.'],
        ['Wire the LED driver with its hardware limits set and verified', 'Oscilloscope on the sense resistor, dummy load', 'Measured pulse current and width within the pulsed rating, hardware limit proven by an over-long command', 'Prove the limit with a dummy load, before the real LED is connected.'],
        ['Implement and time the dark–reference–sample cycle', 'Logic analyser, serial terminal', 'Three readings per cocoon, each with the LED state it belongs to, all inside the takt', 'Record all three values. A stored ratio with discarded inputs cannot be reprocessed and cannot be diagnosed.'],
        ['Verify the chain against the neutral density references', 'ND references of known transmittance', 'Measured transmittance matches the reference values within the agreed tolerance', 'This is the one check that tests the whole chain at once. A chain that cannot read a known filter will not read a cocoon.'],
        ['Characterise repeatability and positional sensitivity', 'A single cocoon, repositioned between readings', 'Electronic noise and repositioning spread reported separately, not combined into one figure', 'Separating them matters: electronic noise is fixed by the circuit and repositioning spread by the mechanics, and conflating them sends you to the wrong place.'],
        ['Log dark, reference and sample with temperatures over a long soak', 'The controller log', 'Trends in dark current and reference level recorded against temperature', 'A dark reading that trends with temperature is not a fault; a dark reading nobody logged is an unexplained drift later.']
      ],
      tests: [
        ['Amplifier transfer function', 'Inject known currents and measure the output', 'Output equals current × 1 MΩ across the range, within the agreed tolerance'],
        ['Bandwidth and stability', 'Step response and small-signal frequency response', 'No sustained ringing; measured bandwidth at the designed value'],
        ['Input leakage', 'Measure the output with the detector disconnected after cleaning', 'Offset within the budget, confirming no residue path across the input'],
        ['Dark reading', 'Read with the source off and the station ambient lit', 'At the noise floor, with no dependence on external light'],
        ['Ambient and flicker rejection', 'Read with a flickering mains lamp at the aperture', 'Dark and reference readings unchanged within tolerance'],
        ['Known-transmittance check', 'Measure calibrated neutral density references', 'Measured transmittance within the agreed tolerance of the reference values'],
        ['Ratio immunity to source drift', 'Reduce the LED current by a known fraction and re-measure a reference', 'Computed transmittance unchanged, confirming the ratio cancels source drift'],
        ['Repeatability', 'Measure one cocoon repeatedly, repositioning between readings', 'Electronic noise and repositioning spread reported separately'],
        ['Temperature behaviour', 'Log dark current against detector temperature over a soak', 'Relationship recorded; dark readings are compensated by measurement rather than by assumption'],
        ['Relationship to verified condition', 'Measure a counted sample, then verify each cocoon independently', 'A stated relationship with its uncertainty — or an honest report that none was found. Not attempted here.']
      ],
      safety: ['The 850 nm source is invisible and the blink reflex does not respond to it. Near-infrared optical radiation can injure the retina without any sensation of brightness. Never operate the head with the enclosure open, and treat the aperture as live whenever power is applied.',
        'Assessing and classifying an optical radiation hazard is specialist work. This academy gives no exposure limits, no hazard classification and no safe viewing distances.',
        'The LED driver delivers high pulse currents and stores energy. Isolate and discharge before working on it.',
        'The head sits over a moving belt with an aperture through it. Lock out the conveyor before any work on the optics or the windows.'],
      hazard: ['Invisible near-infrared optical radiation', 'High pulse currents in the LED driver', 'Moving conveyor at the station aperture', 'Fine organic dust on optical windows'],
      calc: ['ics-photocurrent', 'ics-tia', 'ics-transmission', 'ics-strobe'],
      ref: ['jin1995', 'paul2006', 'thomas2024', 'wang2022'],
      modules: ['ICS-C10-02', 'ICS-C10-03', 'ICS-C10-04', 'ICS-C10-05', 'ICS-C10-06', 'ICS-C18-04']
    });

  /* ------------------------------------------------------------------ P5 */
  P('ICS-P5', 'delta-testbed', 'Delta Kinematics Testbed', 'bi-triangle', '600 mm working diameter', 'Robotics',
    'Advanced', '5 weeks',
    'The robot as software and instrumentation before it is an arm: three servo axes with encoder feedback, the portable control core implementing the closed-form inverse solution, the three-sphere forward solution and workspace validation, and a test harness that drives the round-trip and the refusal cases. It is the only project in this academy whose core function has been numerically verified — and the verification is arithmetic, not mechanics.',
    {
      geom: [
        ['Base triangle side f', '350 mm', 'One of the four dimensions that define the entire kinematic behaviour. Stated openly so every figure in the kinematics course can be checked.'],
        ['Platform triangle side e', '100 mm', 'Small relative to the base, which is what keeps the lower links close to parallel and the workspace wide.'],
        ['Upper arm length rf', '300 mm', 'The driven link. Its length sets the angular range needed for a given vertical travel.'],
        ['Lower link length re', '700 mm', 'The parallel links. Long relative to rf, which widens the workspace and reduces the link angles at the extremes.'],
        ['Home position', '(0, 0, −592.866) mm', 'The forward solution of all three arms at 0°: √(700² − (0.5·tan30°·(350−100) + 300)²) = √(490,000 − 138,509.8) = 592.866 mm below the base.'],
        ['Usable cylinder', 'Radius 300 mm, z from −400.0 to −923.5 mm', 'Solved on a 0.5 mm grid at twelve angular positions per radius. A 600 mm working diameter with 523.5 mm of travel available at every point inside it.'],
        ['Applied working band', 'z from −420 to −900 mm', '480 mm of vertical travel after margin, which exceeds the document’s 250–400 mm vertical reach requirement.'],
        ['Round-trip agreement', '1.7 × 10⁻¹³ mm worst case', 'Inverse then forward over a set of workspace points, in double precision. That is the floating-point floor, not a residual error.']
      ],
      mats: [
        ['Fixed upper platform', 'Machined or laser-cut plate, three motor mounts at 120°', '1', 'Carries the three servos and defines the base triangle'],
        ['Servo motors with encoders', 'Three matched units with absolute or incremental encoders and gearboxes', '3', 'The driven joints; matched so the three axes behave alike'],
        ['Servo drives', 'Three drives on a deterministic fieldbus', '3', 'Execute the motion controller’s commands'],
        ['Motion controller', 'Industrial controller with a deterministic cycle and three coordinated axes', '1', 'Owns the kinematics, the trajectory and the conveyor-tracking transform'],
        ['Upper arms', 'Three arms of 300 mm effective length, stiff and light', '3', 'The driven links; stiffness here is accuracy at the tool'],
        ['Lower links', 'Six carbon or aluminium rods of 700 mm with ball joints at both ends', '6', 'Three parallelograms, which is what keeps the platform parallel to the base'],
        ['Ball joints and retention', 'Magnetic or sprung ball cups, matched pairs', '12', 'Parallelogram geometry depends on the joint centres, and a joint that pops under load is a dropped platform'],
        ['Moving platform', 'Machined plate with a 100 mm triangle and a tool mount', '1', 'Carries the gripper head'],
        ['Frame and robot mount', 'Stiff mounting structure above the working volume', '1', 'Compliance here appears directly as tool position error'],
        ['Home and limit switches', 'Three home sensors and three hard limits', '6', 'Establishes the joint zeros that calibration depends on'],
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Runs the portable control core for bench testing and streams the record'],
        ['Calibration artefact', 'A plate with features at certified positions in the working plane', '1', 'Establishes the seven calibration parameters that no encoder can see']
      ],
      ch: [
        ['Q1', 'enc', 'Axis 1 joint encoder', 'On servo axis 1', 'Joint angle for arm 1. Tool position is inferred from the three angles through the forward kinematics, never measured directly.'],
        ['Q2', 'enc', 'Axis 2 joint encoder', 'On servo axis 2', 'Joint angle for arm 2, offset 120° about the vertical axis from arm 1.'],
        ['Q3', 'enc', 'Axis 3 joint encoder', 'On servo axis 3', 'Joint angle for arm 3, offset a further 120°.'],
        ['H1', 'din', 'Axis 1 home sensor', 'At the axis 1 home position', 'Establishes the joint zero, which is one of the seven calibration parameters the encoders cannot determine.'],
        ['H2', 'din', 'Axis 2 home sensor', 'At the axis 2 home position', 'The same for axis 2. A wrong home offset is a systematic position error invisible to any repeatability test.'],
        ['H3', 'din', 'Axis 3 home sensor', 'At the axis 3 home position', 'The same for axis 3.'],
        ['F1', 'din', 'Motion controller fault', 'From the controller fault output', 'A following error on one axis must stop all three together, because the arms are coupled through the platform.'],
        ['T1', 'sht', 'Enclosure temperature and humidity', 'Inside the control enclosure', 'Thermal growth of a 300 mm arm is a real contribution to position error over a shift.']
      ],
      out: [
        ['Y1', 'dout', 'Drive enable', 'Enables all three servo drives together, never individually'],
        ['Y2', 'dout', 'Motion permission', 'The handshake signal from the PLC that grants permission to move'],
        ['Y3', 'dout', 'Fault indicator', 'A local beacon for a following error or a refused target']
      ],
      steps: [
        ['Build and square the fixed platform with its three motor mounts at 120°', 'Precision square, dial indicator', 'The three mounts at 120° within tolerance and coplanar', 'The base triangle is one of the four dimensions the kinematics depend on. An error here is a systematic error in every computed position.'],
        ['Mount the robot structure and measure its compliance under load', 'Dial indicator, known load', 'Deflection at the mount within the budget set by the required tool accuracy', 'Measure it, do not assume it. Mount compliance is added directly to every tool position.'],
        ['Fit the arms, links and ball joints and measure the actual lengths', 'Callipers, measuring plate', 'Measured f, e, rf and re recorded, with deviations from nominal', 'Measure what you built, not what you ordered. The kinematics use these four numbers and nothing checks them.'],
        ['Wire the drives, encoders and home sensors at the controller', 'Multimeter, oscilloscope', 'All three axes read and move, with home sensors detected', 'Keep encoder cables screened and away from the drive cables. Servo drives are the noise source in this machine.'],
        ['Home all three axes and record the joint zeros', 'Serial terminal, the motion controller', 'Repeatable home position on every axis, with the offsets recorded and versioned', 'A home offset is a calibration parameter. Record it with a date; re-homing without recording loses the calibration silently.'],
        ['Implement the inverse and forward solutions in the control core and run the round-trip', 'The generated test program, a host or the board', 'Round-trip agreement to within the stated tolerance across the workspace', 'This is arithmetic verification and it is worth doing before the arms move. A sign error found on a bench is free.'],
        ['Verify that unreachable targets are refused rather than clamped', 'The test program with out-of-envelope points', 'A refusal for every unreachable point; no clamped or fabricated value appears', 'A clamped target is a motion nobody commanded. This test is the difference between refusing and guessing.'],
        ['Sweep the workspace with the inverse solution and compare with the solved envelope', 'Analysis script', 'The applied working band lies wholly inside the solved envelope with margin', 'Check the whole cylinder, not the axis. The upper limit comes from a small off-axis radius, not from the centre.'],
        ['Calibrate the seven parameters against the certified artefact', 'Calibration plate, analysis script', 'Four lengths and three joint zeros established by measurement and recorded as a calibration version', 'Repeatability tests cannot find errors in these. Only an external reference can.'],
        ['Measure repeatability at several workspace points', 'Dial indicator or measuring probe', 'Scatter within the figure quoted for the selected hardware, reported per point rather than averaged', 'Report per point. An averaged repeatability hides a region where the robot is poor.']
      ],
      tests: [
        ['Inverse kinematics', 'Solve for a grid of targets including points outside the envelope', 'Every reachable point solved; every unreachable point refused, never clamped'],
        ['Forward kinematics', 'Compute tool position from known angles and compare with the inverse solution', 'Round-trip agreement within 1 × 10⁻⁶ mm'],
        ['Hand-calculated home', 'Forward solution of (0°, 0°, 0°) against √(re² − (0.5·tan30°·(f−e) + rf)²)', 'Agreement with the closed-form hand result at (0, 0, −592.866) mm'],
        ['Symmetry', 'Inverse solution for points on the central axis', 'All three joint angles equal within floating-point tolerance'],
        ['Workspace envelope', 'Sweep the inverse solution on a grid at several radii and angles', 'The applied working band lies inside the solved envelope with the stated margin'],
        ['Cross-implementation agreement', 'Compare the C++ control core, the Python service and the browser calculator on the same inputs', 'All three agree within the stated tolerance'],
        ['Position repeatability', 'Return to several workspace points many times and measure the scatter', 'Within the figure quoted for the selected hardware, reported per point'],
        ['Accuracy after calibration', 'Measure tool position against the certified artefact at several points', 'Within the agreed accuracy budget, with the residual reported rather than tuned away'],
        ['Coordinated fault stop', 'Force a following error on one axis during a move', 'All three axes brought to a coordinated stop; the event logged with the axis that faulted'],
        ['Mount compliance under cycle', 'Dial indicator on the robot mount during a worst-case cycle', 'Deflection within the budget set by the required tool accuracy']
      ],
      safety: ['A Delta robot accelerates fast enough that a person cannot withdraw from its envelope in time. It is guarded, interlocked work and the guarding, its safety distances and the required performance level are determined by a formal risk assessment of the real machine. None of that is designed or specified here.',
        'The three arms are mechanically coupled through the platform. A single axis losing torque or stopping loads the other two, so stopping functions must be coordinated — and arranging that correctly is part of the safety design, not of the application program.',
        'Ball joints under spring or magnetic retention can release under load. A released joint drops the platform and whatever it carries.',
        'Servo drives and their supplies are mains equipment. Their installation, protection and earthing are an electrician’s work.',
        'Never enter the envelope with drives enabled, and never rely on a software permission as a safety measure.'],
      hazard: ['High-speed robot motion inside a guarded envelope', 'Coupled-axis loading on a single-axis fault', 'Stored energy in sprung or magnetic ball joints', 'Mains electricity at the servo drives'],
      calc: ['ics-delta-ik', 'ics-delta-fk', 'ics-delta-reach', 'ics-servo-torque', 'ics-robot-cycle'],
      ref: ['szep2011', 'su2023', 'lin2016'],
      modules: ['ICS-C06-01', 'ICS-C06-02', 'ICS-C06-03', 'ICS-C06-04', 'ICS-C06-08', 'ICS-C18-05']
    });

  /* ------------------------------------------------------------------ P6 */
  P('ICS-P6', 'vacuum-gripper', 'Soft Vacuum Gripper Head', 'bi-magnet', '8 mm cup, 60 kPa', 'Pneumatics',
    'Intermediate', '3 weeks',
    'The gripper as an instrument rather than an actuator: a soft silicone cup, a venturi generator mounted close to it, a valve, a vacuum pressure sensor, a release valve with a blow-off pulse, and the verify-grip and verify-release logic implemented in the control core. The design content is the pneumatic volume — minimise it to protect the cycle time — and recording the achieved vacuum as a value rather than a boolean.',
    {
      geom: [
        ['Cup diameter', '8 mm effective sealing diameter', 'Small enough to seal on the curvature of a 20 mm cocoon, giving a sealed area of 5.0265 × 10⁻⁵ m².'],
        ['Working vacuum', '60 kPa below atmosphere', 'Develops 3.016 N before any safety factor, against the 0.12 N a 2 g cocoon needs at 50 m/s². Force is not the constraint; sealing is.'],
        ['Allowable holding force', '1.508 N at a safety factor of 2', 'Still more than twelve times the requirement, which is the signal that this calculation is not the one that decides the outcome.'],
        ['Pneumatic volume', '3 cm³ total, cup plus tube', 'Evacuation to 60 kPa takes (3 × 10⁻⁶ / 1.667 × 10⁻⁴) × ln(101.3/41.3) = 16 ms. Tripling the volume triples that to 48 ms, which is 6 % of the takt.'],
        ['Generator flow', '10 L/min free air', 'A venturi generator sized so that evacuation time is dominated by volume rather than by flow.'],
        ['Generator position', 'On the moving platform, within 40 mm of the cup', 'Mounted close despite the moving-mass penalty, because tubing volume costs cycle time directly.'],
        ['Verify threshold', 'Configured, with the achieved value recorded on every pick', 'Placed against the measured distribution of achieved vacuum rather than guessed — which requires a representative batch nobody here has.'],
        ['Blow-off pulse', 'Short positive pressure pulse on release', 'A dry silk shell clings. A positive pulse plus release verification is what stops a retained cocoon contaminating the next cycle.']
      ],
      mats: [
        ['Soft suction cup', 'Silicone bellows or flat cup, about 8 mm effective sealing diameter', '3', 'Conforms to a curved shell; a consumable, so buy spares'],
        ['Venturi vacuum generator', 'About 10 L/min free air, compact enough to mount on the platform', '1', 'Generates vacuum close to the cup to keep the volume small'],
        ['Vacuum valve', 'Fast-acting, close-coupled to the generator', '1', 'Switches vacuum on and off within the cycle'],
        ['Release valve with blow-off', 'Positive pressure pulse on release', '1', 'Breaks the seal positively rather than waiting for it to decay'],
        ['Vacuum pressure sensor', 'Analog output, 0 to −100 kPa, fast response', '1', 'The measuring element of the verify step — the feature that makes this a gripper rather than a hope'],
        ['Tubing', 'Short, small-bore, stiff-walled', '1 set', 'Volume is cycle time; compliant tubing adds both volume and delay'],
        ['Gripper mounting bracket', 'Light, stiff, with a repeatable tool interface', '1', 'Tool mass dominates the servo torque budget, so lightness here is cycle time'],
        ['Filter and silencer', 'Inline filter on the vacuum path, silencer on the exhaust', '1 set', 'Fine organic dust will reach the generator unless something stops it'],
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Sequences the grip cycle, reads the vacuum channel and streams the record'],
        ['Compressed air supply', 'Clean, dry, regulated, with a lockable isolator', '1', 'The generator’s motive supply; stored energy that must be isolable']
      ],
      ch: [
        ['K1', 'an:vac', 'Vacuum pressure at the cup', 'Close-coupled to the cup, not at the generator', 'The verify-grip measurement. Measured at the cup because the pressure at the generator says nothing about whether the cup sealed.'],
        ['K2', 'an', 'Supply air pressure', 'At the regulator outlet', 'A falling supply reduces generator performance, which appears as a rising grip failure rate with no gripper fault.'],
        ['C1', 'din', 'Cup contact confirmation', 'At the compliant tool interface', 'Confirms the cup actually touched down. A grip that failed because the approach was short is a different fault from one that failed to seal.'],
        ['T1', 'sht', 'Enclosure temperature and humidity', 'Inside the gripper control enclosure', 'Condensation in the pneumatic path is a real failure in a humid reeling environment.']
      ],
      out: [
        ['Y1', 'dout', 'Vacuum valve', 'Applies vacuum to the cup'],
        ['Y2', 'dout', 'Release valve and blow-off pulse', 'Breaks the seal positively on release'],
        ['Y3', 'dout', 'Generator enable', 'Enables the venturi generator so it does not consume air continuously'],
        ['Y4', 'dout', 'Grip fault indicator', 'A local beacon for a failed verify-grip or verify-release']
      ],
      steps: [
        ['Mount the generator, valve and sensor on the platform with the shortest possible path to the cup', 'Hand tools, tube cutter', 'Total pneumatic volume measured or estimated at about 3 cm³', 'Every extra centimetre of tube is cycle time. Measure the volume rather than guessing it.'],
        ['Fit the vacuum sensor close-coupled to the cup', 'Hand tools', 'Sensor reads cup pressure, not generator pressure', 'A sensor at the generator reports that the generator works. It says nothing about the cup, which is the only thing in question.'],
        ['Wire the controller and verify the vacuum channel against a reference gauge', 'Reference vacuum gauge, multimeter', 'Channel reading agrees with the gauge across the working range', 'Calibrate against a gauge before trusting a threshold. A mis-scaled channel passes bad grips confidently.'],
        ['Measure evacuation time on a sealed blank', 'Oscilloscope on the vacuum channel', 'Time to the working vacuum recorded and compared with the 16 ms arithmetic', 'Use a sealed blank first. A porous cocoon gives an equilibrium rather than a target, and you need the floor before the real case.'],
        ['Measure evacuation and achieved vacuum on real cocoons across the size range', 'The controller log, a counted batch', 'Distribution of achieved vacuum recorded by size class', 'This is the measurement that actually decides whether the gripper works. Nothing before it does.'],
        ['Set the verify threshold against the measured distribution with a stated margin', 'Analysis of the logged distribution', 'Threshold placed with a recorded margin, and the margin justified by the data', 'A threshold chosen before the distribution is measured is a guess that will either reject good grips or pass bad ones.'],
        ['Implement verify-grip and verify-release with a timeout and a retry to REVIEW', 'Serial terminal', 'Both verifications enforced, with the retry path leading to REVIEW and never to a silent completion', 'An unverified pick produces a confident wrong record. That is worse than a detected failure.'],
        ['Tune the blow-off pulse and verify release', 'High-speed camera or the vacuum channel trace', 'Every release confirmed, with no cocoon retained into the next cycle', 'A retained cocoon contaminates the next decision as well as this one.'],
        ['Verify grip under the full trajectory acceleration', 'The robot or a shaker rig at the design acceleration', 'No losses in traverse; any static grip that fails under load is detected rather than silent', 'A static threshold passes marginal seals. Test under load, or accept losses mid-traverse.'],
        ['Run a wear soak and repeat the grip success measurement', 'Counted batches before and after a long run', 'Degradation within the interval the maintenance schedule assumes', 'Cup wear is gradual and invisible. The grip failure trend is the wear measurement.']
      ],
      tests: [
        ['Vacuum channel calibration', 'Compare against a reference gauge across the range', 'Agreement within the agreed tolerance, recorded as a calibration version'],
        ['Evacuation time on a blank', 'Time from valve command to working vacuum on a sealed blank', 'Within the agreed budget and consistent with the volume and flow arithmetic'],
        ['Achieved vacuum distribution', 'Record the vacuum value on every pick across a counted batch', 'Distribution clear of the threshold with a stated margin, reported by size class'],
        ['Grip success by size class', 'Repeated picks across a batch binned by cocoon size', 'Success rate above the agreed figure in every class, not only on average'],
        ['Grip under acceleration', 'Full trajectory at design speed and acceleration', 'No losses in traverse; load failures detected rather than silent'],
        ['Release success', 'Verify release on every pick, including after a long run', 'Every release confirmed; no retained cocoons'],
        ['Supply sensitivity', 'Reduce supply pressure in steps and repeat the grip test', 'Degradation characterised, and a low-supply condition alarmed rather than tolerated'],
        ['Cocoon damage', 'Inspect a counted sample for cup marking, deformation and shell damage', 'No increase in damage beyond the agreed limit'],
        ['Wear', 'Repeat the grip success test after a long run', 'Degradation within the assumed maintenance interval'],
        ['Fail-safe', 'Disconnect the vacuum sensor during a run', 'Picking stops, the channel is recorded as invalid rather than as zero, and an alarm is raised']
      ],
      safety: ['Compressed air is stored energy. Isolate and vent the supply with a lockable isolator before any work on the pneumatics, and never direct an open line at anyone.',
        'The gripper is mounted on a robot that accelerates hard inside a guarded envelope. Every hazard of that robot applies whenever the drives are enabled.',
        'A blow-off pulse ejects whatever is in the cup, together with any dust in the path. Expect it to be directional and keep faces away from the tool.',
        'Fine organic dust reaches the generator and the exhaust. Fit the filter and the silencer from the first run, not after the first failure.'],
      hazard: ['Stored energy in the compressed air supply', 'High-speed robot motion carrying the tool', 'Directional ejection from the blow-off pulse', 'Fine organic dust in the pneumatic path'],
      calc: ['ics-vacuum-force', 'ics-vacuum-evac', 'ics-robot-cycle'],
      ref: ['jiang2024', 'wangz2021'],
      modules: ['ICS-C07-02', 'ICS-C07-03', 'ICS-C07-04', 'ICS-C07-05', 'ICS-C18-06']
    });

  /* ------------------------------------------------------------------ P7 */
  P('ICS-P7', 'safety-sorting-cell', 'Safety Monitoring and Sorting Cell', 'bi-shield-check', 'Three output bins', 'Integration',
    'Advanced', '4 weeks',
    'The integration cell: emergency stop and interlock monitoring at extra-low voltage, the PLC-to-robot permission handshake, bin occupancy and sort confirmation sensing, and the controlled shutdown that leaves the tracking record consistent. Its generated hardware stops firmly at the mains boundary — it monitors and signals, and every contactor and every mains circuit in it is named as an electrician’s work. Nothing generated here is a safety device.',
    {
      geom: [
        ['Bin positions', 'Three bins at 420 mm radius, 120° apart about the robot axis', 'All three place positions and the pick region lie inside the 600 mm working diameter cylinder of the kinematics testbed.'],
        ['Bin drop height', '120 mm above the bin rim', 'Short enough that a 2 g cocoon is not damaged on landing, high enough to clear a filling bin.'],
        ['REVIEW bin capacity', 'Sized for the expected REVIEW rate over a shift', 'The REVIEW rate is unknown until the machine runs, so this is deliberately left as a sizing procedure rather than a number.'],
        ['Guard interlock count', 'Two interlocked access doors', 'One for the inspection stations, one for the robot and bins — so routine optical maintenance does not require opening the robot guard.'],
        ['Emergency stop devices', 'Three: HMI panel, robot guard, feeder end', 'Reachable from everywhere an operator stands, which is the whole requirement.'],
        ['Monitoring voltage', '24 V DC throughout', 'Everything built here is extra-low voltage. The contactors it monitors are mains devices installed by others.'],
        ['Record closure point', 'At bin confirmation, not at the place command', 'The tracking record closes when the cocoon is confirmed in a bin, so a failed place leaves an open record rather than a false one.']
      ],
      mats: [
        ['Safety relay or safety controller', 'Dual-channel monitoring with forced-guided contacts, selected per the risk assessment', '1', 'The safety function itself — selected, installed and validated by qualified people, not by this academy'],
        ['Emergency stop devices', 'Dual-channel, latching, twist-release', '3', 'One at each place an operator stands'],
        ['Guard interlock switches', 'Coded, dual-channel, tamper-resistant', '2', 'Opening a guard removes the hazard; these are how that is detected'],
        ['Bin occupancy sensors', 'Through-beam or diffuse photoelectric at each bin mouth', '3', 'Confirms a cocoon actually arrived in the bin it was sent to'],
        ['Bin level sensors', 'Ultrasonic or capacitive at each bin', '3', 'A full bin stops the line; a REVIEW bin that fills unnoticed stops it unexpectedly'],
        ['Status beacon', 'Multi-colour stack light with sounder', '1', 'Machine state visible from across the room, which is the only place it is useful'],
        ['Monitoring controller', 'ESP32-WROOM-32 development board', '1', 'Monitors and records the safety and bin channels and streams the record — it does not implement the safety function'],
        ['Opto-isolated input module', 'Isolated 24 V inputs for the monitored contacts', '1', 'Monitoring a safety circuit without loading or influencing it'],
        ['Enclosure', 'IP-rated, lockable, with a separate compartment for any mains terminals', '1', 'Separation of the extra-low-voltage and mains sides is a physical requirement, not a convention'],
        ['Labels and lockout devices', 'Circuit labels, lockout hasps and padlocks', '1 set', 'Lockout is a procedure that needs equipment, and the equipment has to be there before it is needed']
      ],
      ch: [
        ['X1', 'din', 'Emergency stop circuit healthy', 'Monitored contact from the safety relay', 'Records the state of the safety circuit for the production record. It monitors; it does not form part of the safety function.'],
        ['X2', 'din', 'Inspection guard closed', 'Monitored contact from the inspection door interlock', 'Tells the record why production stopped, and distinguishes a guard opening from a fault.'],
        ['X3', 'din', 'Robot guard closed', 'Monitored contact from the robot door interlock', 'The same for the robot enclosure, which is the one that governs whether the arm may move at all.'],
        ['B1', 'din', 'PASS bin arrival', 'At the PASS bin mouth', 'Confirms the cocoon arrived where the decision sent it. Without this, a failed place closes a record falsely.'],
        ['B2', 'din', 'FAIL bin arrival', 'At the FAIL bin mouth', 'The same for FAIL.'],
        ['B3', 'din', 'REVIEW bin arrival', 'At the REVIEW bin mouth', 'The same for REVIEW — and the channel whose count is the machine’s health indicator.'],
        ['N1', 'an', 'PASS bin level', 'Above the PASS bin', 'A full bin stops production; knowing in advance turns a stoppage into a planned change.'],
        ['N2', 'an', 'FAIL bin level', 'Above the FAIL bin', 'The same for FAIL.'],
        ['N3', 'an', 'REVIEW bin level', 'Above the REVIEW bin', 'The REVIEW bin fills at a rate nobody can predict before the machine runs, which is exactly why it is measured.'],
        ['T1', 'sht', 'Cabinet temperature and humidity', 'Inside the control enclosure', 'Condensation in a control enclosure in a humid environment is a slow, expensive failure.']
      ],
      out: [
        ['Y1', 'dout', 'Robot motion permission', 'The handshake signal granting the robot permission to move, continuously asserted and never latched'],
        ['Y2', 'dout', 'Production enable', 'Enables feeder, conveyor and inspection together'],
        ['Y3', 'dout', 'Status beacon, running', 'Green element of the stack light'],
        ['Y4', 'dout', 'Status beacon, attention', 'Amber element, for a filling bin or a rising REVIEW rate'],
        ['Y5', 'dout', 'Status beacon, stopped', 'Red element and sounder'],
        ['Y6', 'dout', 'Controlled shutdown request', 'Requests an orderly stop that leaves the tracking record consistent']
      ],
      steps: [
        ['Plan the guarding and access with the people who will do the risk assessment', 'Drawings, the standards those people hold', 'An agreed guarding and access arrangement, with the two doors serving different maintenance tasks', 'This step comes first and it is not a design step for this academy. The guarding arrangement is an output of a risk assessment performed by qualified people on the real machine.'],
        ['Have the safety circuit installed and validated by qualified people', 'Their tools and their standards', 'A validated safety circuit with its monitored contacts brought out', 'Nothing in this project implements a safety function. It monitors one that somebody else installed and validated, and that distinction is the whole design.'],
        ['Mount the emergency stops within reach of every operator position', 'Hand tools, tape measure', 'Each operator position has a reachable device', 'Reachability is the requirement. A device behind a guard is not reachable from in front of it.'],
        ['Wire the monitored contacts into the opto-isolated inputs', 'Multimeter, ferrules', 'Each state readable without loading or influencing the safety circuit', 'Monitoring must not become part of the circuit. Isolation is what keeps the two separate.'],
        ['Mount and align the bin arrival and level sensors', 'Alignment jig', 'A clean arrival edge from each bin and a usable level reading', 'Align the arrival sensors so a cocoon cannot pass unseen at any point across the bin mouth.'],
        ['Implement the permission handshake as a continuously asserted signal', 'Logic analyser, serial terminal', 'Permission present only while every condition holds; removing any one condition removes permission', 'Do not latch it. A latched permission survives the very faults it exists to protect against, and it is the classic way a machine moves unexpectedly.'],
        ['Close the tracking record on bin confirmation rather than on the place command', 'The controller log', 'A failed place leaves an open record and an event, never a closed record', 'This single choice is what stops the record from being confidently wrong when a pick or place fails.'],
        ['Implement controlled shutdown and verify the record is left consistent', 'The controller log, a counted batch', 'After a controlled stop, no record is open without a destination and every cocoon is accounted for', 'An emergency stop makes no such promise and is not supposed to. Reconcile explicitly after one.'],
        ['Test every stop and interlock with the machine running', 'Their validation procedure', 'Each device stops the machine as designed, and restart requires a deliberate reset', 'Test each device individually, every one, and record the result with a date. A device nobody has tested is a device nobody should rely on.'],
        ['Reconcile a full production run end to end', 'The controller log, hand counts', 'Detections, decisions, robot actions and bin arrivals reconcile, or every difference is accounted for by a logged event', 'This is the test that says whether the machine can be trusted. It is also the only one that tests all seven projects at once.']
      ],
      tests: [
        ['Emergency stop function', 'Operate each device with the machine running', 'Machine stops as designed; restart requires a deliberate reset. Validated by the qualified people who installed it'],
        ['Interlock function', 'Open each guard with the machine running', 'The hazard is removed, not merely alarmed. Validated by the qualified people who installed it'],
        ['Monitoring independence', 'Disconnect the monitoring controller with the machine running', 'The safety circuit is unaffected — monitoring is not part of the safety function'],
        ['Permission handshake', 'Remove each granting condition in turn', 'Permission is removed in every case; no latched state survives'],
        ['Bin arrival confirmation', 'Place a counted number of cocoons into each bin', 'Every arrival detected; no double counts and no misses'],
        ['Bin level warning', 'Fill each bin progressively', 'Warning arrives with enough margin to change the bin without stopping production'],
        ['Record closure', 'Force a failed place during a run', 'The record stays open and an event is logged; no record closes with a destination the cocoon did not reach'],
        ['Controlled shutdown', 'Request an orderly stop mid-production', 'No record left open without a destination; every cocoon in flight accounted for'],
        ['Emergency stop reconciliation', 'Trigger an emergency stop mid-production', 'Cocoons in flight are reconciled explicitly afterwards rather than assumed'],
        ['End-to-end reconciliation', 'Run a counted batch through all seven subsystems', 'Detections, decisions, robot actions and bin arrivals reconcile, with every difference explained by an event']
      ],
      safety: ['Nothing built in this project is a safety device. It monitors a safety circuit that qualified people selected, installed and validated against a formal risk assessment of the real machine. Treating a monitoring channel as a protective function is the most dangerous mistake available here.',
        'Every contactor, every mains circuit and the cabinet itself are an electrician’s work. This build provides extra-low-voltage monitoring and signalling and nothing else.',
        'The required performance level of safety-related control functions comes out of a risk assessment. No level, category or architecture is specified anywhere on this site.',
        'Testing stops and interlocks means operating a machine that is expected to stop. Plan the test, agree who stands where, and never test a stop with somebody inside the envelope.',
        'Lockout equipment must be present and labelled before the first commissioning run, not after the first time somebody needs it.'],
      hazard: ['Mains electricity at the contactors and in the cabinet', 'High-speed robot motion inside the guarded envelope', 'Testing of stopping functions on a live machine', 'Manual handling of filled bins'],
      calc: ['ics-takt', 'ics-confusion'],
      ref: ['su2023'],
      modules: ['ICS-C15-02', 'ICS-C15-06', 'ICS-C15-07', 'ICS-C17-07', 'ICS-C18-07', 'ICS-C18-10']
    });

  /* ---------------------------------------------------------------- exports */
  G.projects = PROJECTS;
  G.project = function (key) {
    var k = String(key || '').toLowerCase();
    for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].slug === k || PROJECTS[i].id.toLowerCase() === k) return PROJECTS[i];
    return null;
  };
  G.projectCount = function () { return PROJECTS.length; };
  G.channelCount = function (p) { return (p.ch || []).length + (p.out || []).length; };

  /* The channel kinds these projects use, and how each one becomes a number in the record. */
  G.kinds = {
    sht: ['SHT31 temperature and humidity', 'I²C digital sensor; the conversion happens in the sensor and the node reads engineering units directly.'],
    ds18b20: ['DS18B20 temperature', 'One-wire digital sensor; each device has a unique address which must be recorded against its position before installation.'],
    an: ['Analog input', 'Voltage into an ADC channel, converted with a stated reference and a calibration version.'],
    'an:vac': ['Vacuum pressure', 'Analog sensor close-coupled to the cup, calibrated against a reference gauge; the value is recorded, not just the pass or fail.'],
    'an:photo': ['Photodiode via transimpedance amplifier', 'Photocurrent converted to voltage by the feedback resistor, then digitised; read three times per cocoon as dark, reference and sample.'],
    enc: ['Quadrature encoder', 'Counted in hardware, never in software; decoded 4× and converted to millimetres by a calibration measured against a known travel.'],
    din: ['Digital input', 'An isolated contact or sensor output, debounced in hardware where it matters and latched where timing matters.'],
    dout: ['Digital output', 'A driven output through an isolating driver; the mains side of any contactor it operates is an electrician’s work.'],
    pwm: ['Analog setpoint output', 'A filtered PWM or DAC output forming a 0–10 V or 4–20 mA setpoint for a drive, with its readback as a separate channel.'],
    trig: ['Hardware trigger output', 'A pulse generated from the encoder count rather than from software timing, so the acquisition is tied to a position.']
  };

  G.projectNote = 'Every project record here is a teaching design. Nothing has been built, nothing has been inspected and no cocoon has passed through any of it. The dimensions are arithmetically consistent with the reference machine stated above and with the document’s own ranges, and that is the whole of the claim. Every project stops at the mains boundary: the feeder drive, the conveyor motor, the servo drives, the contactors and the cabinet are named as an electrician’s work and are not designed anywhere on this site. Project ICS-P7 monitors a safety circuit and does not implement one.';
})();
