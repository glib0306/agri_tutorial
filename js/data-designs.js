/* AgroRobot Academy — design specifications for the generated robot tutorials (all robots except the pilot).
   Each spec lists the DESIGN INPUTS only: controller, base type, drive assumptions and functional modules.
   Everything else (motor ratio, driver, battery, fuse, pin map, BOM, firmware, Pi software, tests) is derived by
   js/robot-generator.js from js/data-parts.js and js/design-engine.js, so the numbers on every page trace back to
   supplier data or a marked estimate.

   Drive inputs are ASSUMPTIONS to be confirmed by weighing and testing (section 19):
     mass   total mass including payload (kg)      payload  part of mass that is payload (kg)
     slope  steepest slope to climb (°)            speed    target ground speed (m/s)
     wheel  'wheel84' (Pololu 84 mm, indoor/smooth) or 'wheelOut' (~200 mm outdoor)
     track / base  wheel spacing across / along (m)
     family '37D' (Pololu 37D), '37De' (37D, encoder on one motor per side) or '5203' (goBILDA, all with encoders)
     drawbar  horizontal tool force while working (N), e.g. tines or a scraper
   extraParts: [[part key, qty, purpose]] for the working tool (tank, hopper, tines …) not covered by a module.
   Module list: [type, options]. Types are defined in robot-generator.js (MODULES). */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var S = (AR.designs = {});

  function D(slug, spec) { S[slug] = spec; }
  function arm(n, id, extra) {
    var names = ['base yaw', 'shoulder', 'elbow', 'wrist', 'wrist roll', 'gripper', 'cutter'];
    var j = [];
    for (var i = 0; i < n; i++) j.push([names[i], 10, 170, 90]);
    return ['servo', Object.assign({ id: id || 'ARM', letter: 'J', part: 'servoHT', interlock: true, label: 'robot arm', joints: j }, extra || {})];
  }

  /* ---------------- A — Soil */
  D('soil-moisture-mapping-robot', {
    ctrl: 'uno', sbc: 'pi4', base: 'rover',
    drive: { mass: 6, payload: 0, slope: 10, speed: 0.4, wheel: 'wheelOut', track: 0.34, base: 0.30, family: '37D' },
    mods: [['servo', { id: 'PRB', letter: 'J', part: 'servoHT', interlock: true, label: 'probe arm', joints: [['probe arm', 0, 95, 0]] }],
      ['analog', { id: 'MST', kind: 'moist', n: 1 }]],
    pi: ['gps'],
    cycle: ['Drive to the next grid point (operator or waypoint script).', 'Stop, lower the probe arm into the soil, wait 5 s for the reading to settle.',
      'Log moisture with GNSS position, raise the arm, move on.', 'Export the CSV and interpolate a moisture map on a PC.']
  });
  D('soil-ph-ec-robot', {
    extraParts: [['tank', 1, 'Rinse-water tank']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 10, payload: 0, slope: 10, speed: 0.3, wheel: 'wheelOut', track: 0.38, base: 0.34, family: '37D' },
    mods: [['actuator', { id: 'PRB', letter: 'P', label: 'probe actuator', interlock: true, maxMs: 8000 }],
      ['analog', { id: 'PH', kind: 'ph', n: 1 }], ['analog', { id: 'EC', kind: 'ec', n: 1 }], ['ds18b20', {}],
      ['outputs', { id: 'RNS', letter: 'V', kind: 'timed', n: 1, part: 'pump', label: 'rinse pump', maxMs: 15000 }]],
    pi: ['gps'],
    cycle: ['Stop at the sample point.', 'Lower the pH/EC probe; wait 60 s (pH probes settle slowly in soil).',
      'Log pH, EC and soil temperature (EC is temperature-compensated on the Pi).', 'Raise the probe, run the rinse pump with clean water for 5 s, move on.']
  });
  D('soil-sampling-robot', {
    extraParts: [['augerBit', 1, 'Sampling auger']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 30, payload: 3, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.50, base: 0.45, family: '5203' },
    mods: [['encoders', { quad: true }],
      ['actuator', { id: 'FED', letter: 'P', label: 'auger feed (up/down) actuator', interlock: true, maxMs: 12000 }],
      ['tool', { id: 'AUG', letter: 'U', label: 'auger spin motor', motor: 'm37_70', guard: true, interlock: true }],
      ['servo', { id: 'CAR', letter: 'J', part: 'servoHT', interlock: true, label: 'sample carousel', joints: [['carousel', 0, 180, 0]] }]],
    pi: ['gps'],
    cycle: ['Stop at the sample point and confirm the auger guard is closed.', 'Start the auger, feed down to depth (actuator), stop the auger, feed up.',
      'Rotate the carousel to the next bag and tip the core in; log bag number with GNSS position.', 'Print or write the bag label from the log; move on.']
  });
  D('soil-nutrient-mapping-platform', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 12, payload: 0, slope: 10, speed: 0.4, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37De' },
    mods: [['encoders', { quad: true }], ['actuator', { id: 'PRB', letter: 'P', label: 'probe actuator', interlock: true, maxMs: 8000 }], ['ds18b20', {}]],
    pi: ['gps', 'npk'],
    cycle: ['Drive to the sample point.', 'Lower the NPK probe; wait for the reading interval in the sensor datasheet.',
      'Read NPK/pH/EC over RS-485 (Modbus RTU) on the Pi; log with position.', 'Raise the probe; repeat. Send matched samples to a laboratory for comparison.']
  });

  /* ---------------- B — Seeding */
  D('seed-sowing-robot', {
    extraParts: [['seedPlate', 1, 'Seed meter']],
    ctrl: 'uno', sbc: null, base: 'rover', standalone: 'seeder',
    drive: { mass: 7, payload: 1, slope: 5, speed: 0.25, wheel: 'wheelOut', track: 0.34, base: 0.30, family: '37De' },
    mods: [['encoders', { quad: false }], ['stepper', { id: 'MTR', letter: 'M', label: 'seed metering plate', drivers: 1, seedSteps: 200 }], ['start', {}]],
    pi: [],
    cycle: ['Place the robot at the start of the row, aimed along it.', 'Press START: it drives straight, using encoder counts to hold a straight line.',
      'Every SEED_COUNTS encoder counts the meter plate turns one cell and drops one seed.', 'At ROW_COUNTS it stops and disarms. Press START again for the next row.']
  });
  D('precision-seed-planting-robot', {
    extraParts: [['seedPlate', 1, 'Seed meter']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 11, payload: 2, slope: 8, speed: 0.25, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37De' },
    mods: [['encoders', { quad: true }], ['stepper', { id: 'MTR', letter: 'M', label: 'cell-wheel seed meter', drivers: 1, seedSteps: 200, spacing: true }],
      ['servo', { id: 'OPN', letter: 'J', part: 'servoHT', interlock: false, label: 'furrow opener depth', joints: [['opener depth', 20, 120, 20]] }]],
    pi: ['gps'],
    cycle: ['Set furrow depth with the opener servo (J 0 angle).', 'Set seed spacing in encoder counts (K counts); the firmware drops a seed every K counts.',
      'Drive the row under operator or waypoint control; the Pi logs every drop with position.', 'Raise the opener at the headland; K 0 stops dropping.']
  });
  D('vegetable-transplanting-robot', {
    extraParts: [['gripper', 1, 'Plug gripper']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 18, payload: 2, slope: 5, speed: 0.25, wheel: 'wheelOut', track: 0.50, base: 0.45, family: '37De' },
    mods: [['encoders', { quad: true }], arm(5, 'ARM'), ['actuator', { id: 'DIB', letter: 'P', label: 'dibber (hole maker)', interlock: true, maxMs: 6000 }]],
    pi: ['cam'],
    cycle: ['Stop with the dibber over the planting position.', 'Make the hole (dibber down/up).',
      'The arm picks the next plug from the tray (camera checks the cell is not empty) and places it.', 'Move one plant spacing (encoder counts) and repeat.']
  });
  D('seedling-distribution-robot', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 14, payload: 5, slope: 2, speed: 0.3, wheel: 'wheel84', track: 0.40, base: 0.45, family: '37D' },
    mods: [['line', {}], ['sonar', {}], ['bump', { n: 2 }]],
    pi: [],
    cycle: ['Load trays at the loading bench.', 'The Pi sends F speed: the firmware follows the floor line with the QTR array.',
      'The sonar stops it for obstacles; bumpers stop and disarm it on contact.', 'At the end of the line it stops (line_lost). Unload and send it back.']
  });
  D('precision-row-planting-robot', {
    extraParts: [['seedPlate', 2, 'Seed meters']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 16, payload: 3, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.55, base: 0.40, family: '37De' },
    mods: [['encoders', { quad: true }], ['stepper', { id: 'MTR', letter: 'M', label: 'two-row seed meters (shared STEP)', drivers: 2, seedSteps: 200, spacing: true }]],
    pi: ['cam', 'gps'],
    cycle: ['Align on the first row.', 'Set spacing (K counts). The Pi steers with camera row-following and sends D commands.',
      'Both meters drop together every K counts.', 'At the headland K 0, turn, align on the next pair of rows.']
  });

  /* ---------------- C — Irrigation */
  D('irrigation-rover', {
    extraParts: [['tank', 1, 'Water tank']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 14, payload: 5, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.42, base: 0.38, family: '37D' },
    mods: [['pump', { id: 'PMP', letter: 'W', label: 'diaphragm pump', interlock: true, maxMs: 120000 }], ['flow', { dose: true }],
      ['servo', { id: 'PRB', letter: 'J', part: 'servoHT', interlock: true, label: 'moisture probe arm', joints: [['probe arm', 0, 95, 0]] }],
      ['analog', { id: 'MST', kind: 'moist', n: 1 }]],
    pi: [],
    cycle: ['Stop beside the plant.', 'Lower the probe arm and read moisture.',
      'If dry, dose a metered volume: Q pulses runs the pump until the flow meter counts that many pulses.', 'Raise the arm, move to the next plant. Refill the tank when dose_timeout appears.']
  });
  D('drip-irrigation-robot', {
    ctrl: 'uno', sbc: null, base: 'station', standalone: 'drip', power: 'psu',
    mods: [['outputs', { id: 'VLV', letter: 'V', kind: 'timed', n: 4, part: 'valve', label: 'zone valves', maxMs: 1800000 }],
      ['analog', { id: 'MST', kind: 'moist', n: 4 }], ['flow', { dose: false }]],
    pi: [],
    cycle: ['Each zone has a moisture sensor and a solenoid valve.', 'When a zone reads drier than its DRY threshold, its valve opens (one zone at a time).',
      'It closes at the WET threshold or after MAX_OPEN_MS (then raises zone_timeout).', 'The flow meter detects leaks (flow with all valves shut) and blockages (no flow with a valve open).']
  });
  D('greenhouse-watering-robot', {
    extraParts: [['tank', 1, 'Water tank'], ['nozzles', 1, 'Watering nozzles']],
    ctrl: 'mega', sbc: 'pi4', base: 'rail', power: 'psu',
    rail: { lenMm: 1800, carriageKg: 2.5 },
    mods: [['rail', {}], ['pump', { id: 'PMP', letter: 'W', label: 'diaphragm pump', interlock: false, maxMs: 120000 }], ['flow', { dose: true }]],
    pi: ['cam'],
    cycle: ['Arm and home the carriage (G).', 'Move to each bench position (X mm).',
      'Dose the zone volume (Q pulses); the flow meter stops the pump.', 'Return to park. The Pi logs volume per zone and a photo per bench.']
  });
  D('water-leak-detection-robot', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 9, payload: 0, slope: 10, speed: 0.4, wheel: 'wheelOut', track: 0.38, base: 0.34, family: '37D' },
    mods: [['servo', { id: 'PRB', letter: 'J', part: 'servoHT', interlock: true, label: 'moisture probe arm', joints: [['probe arm', 0, 95, 0]] }],
      ['analog', { id: 'MST', kind: 'moist', n: 1 }], ['sonar', {}]],
    pi: ['cam', 'gps'],
    cycle: ['Patrol along the irrigation line (waypoints from the Pi).', 'Every few metres stop, probe the soil beside the line, photograph the line.',
      'Readings much wetter than the field median are flagged as possible leaks with position and photo.', 'A person confirms each flag; the robot never shuts valves itself.']
  });
  D('water-distribution-robot', {
    extraParts: [['tank', 2, 'Water tanks (2 × 10 L)']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 45, payload: 20, slope: 6, speed: 0.3, wheel: 'wheelOut', track: 0.60, base: 0.55, family: '5203' },
    mods: [['encoders', { quad: true }], ['pump', { id: 'PMP', letter: 'W', label: 'diaphragm pump', interlock: true, maxMs: 300000 }], ['flow', { dose: true }],
      ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['gps'],
    cycle: ['Fill the 20 L tank at the base.', 'Drive to each waypoint (Pi navigation, sonar and bumpers stop it).',
      'Dispense the metered volume (Q pulses).', 'Return to base when the tank is empty (dose_timeout or a volume count).']
  });

  /* ---------------- D — Weeding */
  D('mechanical-weeding-robot', {
    extraParts: [['tines', 1, 'Weeding tines']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 16, payload: 0, slope: 8, speed: 0.2, wheel: 'wheelOut', track: 0.45, base: 0.40, family: '5203', drawbar: 20 },
    mods: [['encoders', { quad: true }], ['tool', { id: 'TIN', letter: 'T', label: 'rotary tines', motor: 'm37_19', guard: true, interlock: false }], ['bump', { n: 2 }]],
    pi: ['cam'],
    cycle: ['Close the tine guard and position between rows.', 'Start the tines (T pwm); drive slowly along the inter-row.',
      'Opening the guard or a bumper stops everything.', 'At the headland stop the tines (T 0) before turning.']
  });
  D('ai-weed-detection-robot', {
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 10, payload: 0, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37De' },
    mods: [['encoders', { quad: true }], ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam', 'gps'],
    cycle: ['Switch on the light bar (constant lighting).', 'Drive the row at a constant speed; the camera captures overlapping frames.',
      'The Pi runs the detector (section 16) and logs crop/weed detections with position.', 'Review detections; the robot takes no action on plants.']
  });
  D('inter-row-cultivation-robot', {
    extraParts: [['tines', 1, 'Cultivator tines']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 32, payload: 0, slope: 8, speed: 0.2, wheel: 'wheelOut', track: 0.55, base: 0.50, family: '5203', drawbar: 40 },
    mods: [['encoders', { quad: true }], ['tool', { id: 'TIN', letter: 'T', label: 'cultivator tines', motor: 'm37_19', guard: true, interlock: false }],
      ['actuator', { id: 'DEP', letter: 'P', label: 'depth actuator', interlock: false, maxMs: 8000 }],
      ['actuator', { id: 'SHF', letter: 'Q', label: 'side-shift actuator', interlock: false, maxMs: 4000 }], ['bump', { n: 2 }]],
    pi: ['cam', 'gps'],
    cycle: ['Lower the tines to depth (P).', 'Start tines and drive; the Pi camera measures row offset and nudges the side-shift (Q).',
      'Bumpers and the guard switch stop everything.', 'Raise the tines at the headland.']
  });
  D('crop-pruning-robot', {
    extraParts: [['gripper', 1, 'Cutter end-effector']],
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 18, payload: 0, slope: 3, speed: 0.2, wheel: 'wheel84', track: 0.50, base: 0.45, family: '37De' },
    mods: [['encoders', { quad: true }], arm(6, 'ARM', { label: 'arm with cutter' }), ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam'],
    cycle: ['Stop at the plant.', 'The camera finds a side shoot; the operator confirms the target on screen.',
      'The arm moves the cutter to the shoot at slew-limited speed and closes the cutter (last joint).', 'Arm returns to home before the base moves (interlock).']
  });
  D('vegetable-thinning-robot', {
    extraParts: [['blade', 1, 'Thinning blade']],
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 13, payload: 0, slope: 8, speed: 0.15, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37De' },
    mods: [['encoders', { quad: true }], ['tool', { id: 'CUT', letter: 'T', label: 'small cutting blade', motor: 'm37_19', guard: true, interlock: false }],
      ['servo', { id: 'LFT', letter: 'J', part: 'servoHT', interlock: false, label: 'blade lift', joints: [['blade lift', 20, 110, 20]] }]],
    pi: ['cam'],
    cycle: ['Drive slowly along the seeded row.', 'The camera measures plant positions; plants closer than the target spacing are marked surplus.',
      'At a surplus plant, lower the blade (J) and run it briefly (T), then lift.', 'Log kept/removed counts for review.']
  });

  /* ---------------- E — Vision */
  D('crop-inspection-rover', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 9, payload: 0, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37De' },
    mods: [['encoders', { quad: true }], ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam', 'gps', 'sht31'],
    cycle: ['Light on; drive the row.', 'Capture an image every N encoder counts (equal spacing).', 'Log position, air temperature and humidity with each image.', 'Copy images off for analysis.']
  });
  D('plant-disease-detection-robot', {
    ctrl: null, sbc: 'pi5', base: 'rover',
    drive: { mass: 8, payload: 0, slope: 3, speed: 0.25, wheel: 'wheel84', track: 0.36, base: 0.32, family: '37D' },
    mods: [['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam'],
    cycle: ['Pi-only design: the Raspberry Pi drives the motors through a watchdog that stops them after 0.5 s without a command.',
      'Drive the aisle; stop at each plant and capture leaf images under the light bar.', 'Run the classifier (section 16) and log the class, the confidence and the image file.', 'A person reviews every flagged plant.']
  });
  D('fruit-counting-robot', {
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 10, payload: 0, slope: 6, speed: 0.3, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37De' },
    mods: [['encoders', { quad: true }], ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam', 'gps'],
    cycle: ['Drive the row at constant speed with the light on.', 'Capture frames; the Pi detects and tracks fruit between frames.',
      'Encoder distance links each count to a position along the row.', 'Compare counts with a hand count on test rows.']
  });
  D('pest-detection-robot', {
    ctrl: null, sbc: 'pi4', base: 'station', solar: true,
    mods: [['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam', 'ina260'],
    cycle: ['Battery-powered camera station facing a sticky trap.', 'Every hour: light on, capture, light off.', 'Count insects in the image on the Pi and log the count and battery state.', 'Replace the trap weekly; compare with manual counts.']
  });
  D('plant-growth-measurement-robot', {
    ctrl: 'uno', sbc: 'pi4', base: 'rail', power: 'psu',
    rail: { lenMm: 1500, carriageKg: 1.0 },
    mods: [['rail', {}]],
    pi: ['cam'],
    cycle: ['Home the carriage (G).', 'Move to each plant position (X mm) and capture an image with the calibration target in view.',
      'Measure height and canopy area in pixels, convert with the target scale.', 'Return to park. Repeat daily at the same time.']
  });

  /* ---------------- F — Spraying (water-only testing first) */
  D('fertilizer-application-robot', {
    extraParts: [['hopper', 1, 'Fertiliser hopper']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 20, payload: 6, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.50, base: 0.45, family: '5203' },
    mods: [['encoders', { quad: true }], ['stepper', { id: 'MTR', letter: 'M', label: 'metering auger (stepper)', drivers: 1, rate: true }]],
    pi: ['gps'],
    cycle: ['Load the prescription map (zones and kg/ha) on the Pi.', 'While driving, the Pi converts target rate and ground speed into stepper steps/s (R).',
      'Calibrate g per step with inert material first (section 19).', 'R 0 at headlands and outside the field boundary.']
  });
  D('liquid-fertilizer-spraying-robot', {
    extraParts: [['tank', 1, 'Spray tank'], ['nozzles', 1, 'Boom nozzles']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 18, payload: 8, slope: 6, speed: 0.3, wheel: 'wheelOut', track: 0.50, base: 0.45, family: '5203' },
    mods: [['encoders', { quad: true }], ['pump', { id: 'PMP', letter: 'W', label: 'diaphragm pump', interlock: false, maxMs: 600000 }], ['pressure', {}],
      ['outputs', { id: 'VLV', letter: 'V', kind: 'timed', n: 2, part: 'valve', label: 'boom section valves', maxMs: 600000 }], ['flow', { dose: false }]],
    pi: ['gps'],
    cycle: ['WATER ONLY until the nozzle calibration in section 19 passes.', 'Start the pump; the firmware stops it above the pressure limit.',
      'Open boom sections (V i ms) while driving; the Pi re-sends to keep them open.', 'Log flow and pressure to check application rate.']
  });
  D('granular-fertilizer-robot', {
    extraParts: [['hopper', 1, 'Fertiliser hopper']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 18, payload: 6, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.50, base: 0.45, family: '5203' },
    mods: [['encoders', { quad: true }], ['stepper', { id: 'MTR', letter: 'M', label: 'metering auger (stepper)', drivers: 1, rate: true }],
      ['tool', { id: 'SPN', letter: 'T', label: 'spinner disc motor', motor: 'm37_19', guard: true, interlock: false }]],
    pi: ['gps'],
    cycle: ['Start the spinner (T).', 'Set the metering rate (R steps/s) from target kg/ha and ground speed measured by encoders.',
      'Stop metering before stopping the spinner.', 'Catch-tray test for spread pattern (section 19).']
  });
  D('spot-spraying-robot', {
    extraParts: [['tank', 1, 'Spray tank'], ['nozzles', 1, 'Spot nozzles']],
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 18, payload: 6, slope: 6, speed: 0.2, wheel: 'wheelOut', track: 0.50, base: 0.45, family: '5203' },
    mods: [['encoders', { quad: true }], ['pump', { id: 'PMP', letter: 'W', label: 'diaphragm pump', interlock: false, maxMs: 600000 }], ['pressure', {}],
      ['outputs', { id: 'VLV', letter: 'V', kind: 'timed', n: 4, part: 'valve', label: 'nozzle valves', maxMs: 500 }],
      ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam', 'gps'],
    cycle: ['WATER ONLY until hit-rate tests pass.', 'Camera detects a target; the Pi computes when it will be under a nozzle from encoder distance.',
      'The Pi opens that nozzle for a short pulse (V i ms, capped at 500 ms in firmware).', 'Log every pulse for coverage checks with water-sensitive paper.']
  });
  D('foliar-feeding-robot', {
    extraParts: [['tank', 1, 'Spray tank'], ['nozzles', 1, 'Mist nozzles']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 14, payload: 5, slope: 2, speed: 0.2, wheel: 'wheel84', track: 0.45, base: 0.40, family: '37D' },
    mods: [['pump', { id: 'PMP', letter: 'W', label: 'diaphragm pump', interlock: false, maxMs: 600000 }], ['pressure', {}],
      ['outputs', { id: 'VLV', letter: 'V', kind: 'timed', n: 2, part: 'valve', label: 'mist bar valves', maxMs: 600000 }], ['flow', { dose: false }]],
    pi: ['sht31'],
    cycle: ['WATER ONLY until coverage tests pass.', 'Check humidity and temperature (SHT31) are inside the product label conditions.',
      'Mist along the aisle at constant speed with valves open.', 'Log flow and conditions; rinse the system with clean water.']
  });

  /* ---------------- G — Harvesting */
  D('tomato-harvesting-robot', {
    extraParts: [['gripper', 1, 'Gripper and cutter']],
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 35, payload: 5, slope: 2, speed: 0.2, wheel: 'wheel84', track: 0.55, base: 0.50, family: '5203' },
    mods: [['encoders', { quad: true }], arm(7, 'ARM', { label: 'arm with gripper and cutter' }), ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam', 'tof'],
    cycle: ['Stop at the truss.', 'Camera finds ripe fruit; ToF gives distance.', 'Arm approaches, gripper closes, cutter cuts the peduncle; fruit placed in the crate.',
      'Arm home before the base moves. Research-grade: expect low success rates at first.']
  });
  D('strawberry-harvesting-robot', {
    extraParts: [['gripper', 1, 'Soft gripper and cutter']],
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 22, payload: 3, slope: 3, speed: 0.2, wheel: 'wheel84', track: 0.50, base: 0.45, family: '37De' },
    mods: [['encoders', { quad: true }], arm(7, 'ARM', { label: 'arm with soft gripper and cutter' })],
    pi: ['cam', 'tof'],
    cycle: ['Drive along the table-top row.', 'Detect ripe berries and their stems.', 'Cut the stem, hold the berry by the stem stub, place it in the punnet.', 'Arm home before moving.']
  });
  D('fruit-sorting-grading-robot', {
    extraParts: [['convBelt', 1, 'Conveyor']],
    ctrl: 'mega', sbc: 'pi4', base: 'station', power: 'psu',
    mods: [['tool', { id: 'CNV', letter: 'T', label: 'conveyor motor', motor: 'm37_100', guard: true, interlock: false }], ['beam', {}],
      ['servo', { id: 'DIV', letter: 'J', part: 'servoHT', interlock: false, label: 'diverter gate', joints: [['diverter', 30, 150, 90]] }],
      ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam'],
    cycle: ['Start the conveyor (T) with the guard closed and the light on.', 'The break-beam detects each fruit; the Pi captures an image and grades size and colour.',
      'The Pi sets the diverter (J 0 angle) before the fruit reaches the gate.', 'Count per grade; check against a hand-graded sample.']
  });
  D('vegetable-harvesting-robot', {
    extraParts: [['blade', 1, 'Harvest blade']],
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 40, payload: 8, slope: 6, speed: 0.2, wheel: 'wheelOut', track: 0.60, base: 0.55, family: '5203' },
    mods: [['encoders', { quad: true }], ['tool', { id: 'CUT', letter: 'T', label: 'cutting blade', motor: 'm37_19', guard: true, interlock: true }],
      ['actuator', { id: 'HGT', letter: 'P', label: 'cutter height actuator', interlock: true, maxMs: 8000 }], ['bump', { n: 2 }]],
    pi: ['cam', 'gps'],
    cycle: ['Stop over a mature head (camera).', 'Lower the cutter (P), run the blade (T), raise.', 'Operator collects the head (manual bin).', 'Move to the next head; blade never runs while driving (interlock).']
  });
  D('orchard-fruit-collection-robot', {
    extraParts: [['binFrame', 1, 'Bin carrier']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 50, payload: 20, slope: 6, speed: 0.2, wheel: 'wheelOut', track: 0.65, base: 0.60, family: '5203' },
    mods: [['encoders', { quad: true }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['gps'],
    cycle: ['Carry an empty bin to the pickers’ row.', 'Wait while pickers fill it.', 'Drive the full bin to the headland (slow, sonar and bumpers active).', 'Return with an empty bin.']
  });

  /* ---------------- H — Transport */
  D('farm-transport-rover', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 18, payload: 5, slope: 8, speed: 0.4, wheel: 'wheelOut', track: 0.50, base: 0.45, family: '5203' },
    mods: [['encoders', { quad: true }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['gps'],
    cycle: ['Load up to the rated payload, centred.', 'Drive by operator command or waypoints; sonar and bumpers stop it.', 'Encoders give odometry; GNSS corrects drift outdoors.', 'Unload; charge after each shift.']
  });
  D('material-handling-robot', {
    extraParts: [['plate', 1, 'Lift platform']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 45, payload: 20, slope: 3, speed: 0.3, wheel: 'wheelOut', track: 0.60, base: 0.60, family: '5203' },
    mods: [['encoders', { quad: true }], ['actuator', { id: 'LFT', letter: 'P', label: 'lift actuator', interlock: true, maxMs: 10000 }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['tof'],
    cycle: ['Approach the sack or crate.', 'Stop; lift (P 1) to raise the platform.', 'Drive to the destination with the load low and centred.', 'Stop; lower (P -1).']
  });
  D('harvest-collection-robot', {
    extraParts: [['plate', 1, 'Crate platform']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 40, payload: 15, slope: 6, speed: 0.25, wheel: 'wheelOut', track: 0.60, base: 0.55, family: '5203' },
    mods: [['encoders', { quad: true }], ['hx711', {}], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['cam', 'gps'],
    cycle: ['Follow the picker (camera tracks a marker vest; sonar keeps ≥ 1 m).', 'The load cell shows crate weight.', 'When full, drive to the collection point.', 'Unload and return.']
  });
  D('greenhouse-logistics-robot', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 25, payload: 10, slope: 2, speed: 0.3, wheel: 'wheel84', track: 0.50, base: 0.50, family: '5203' },
    mods: [['line', {}], ['sonar', {}], ['bump', { n: 2 }]],
    pi: [],
    cycle: ['Load the trolley.', 'F speed: follow the aisle line.', 'Sonar stops it for people or carts; bumpers disarm it.', 'Stop at the end of the line; unload.']
  });
  D('warehouse-transport-robot', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 18, payload: 6, slope: 2, speed: 0.4, wheel: 'wheel84', track: 0.45, base: 0.40, family: '37De' },
    mods: [['encoders', { quad: true }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['cam'],
    cycle: ['Carry a tote between stations.', 'The camera reads fiducial markers on the floor/walls to correct odometry.', 'Sonar and bumpers stop it.', 'Hand-over at each station is manual.']
  });

  /* ---------------- I — Livestock */
  D('livestock-monitoring-robot', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 12, payload: 0, slope: 8, speed: 0.2, wheel: 'wheelOut', track: 0.45, base: 0.40, family: '37De' },
    mods: [['encoders', { quad: true }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['cam', 'bme280'],
    cycle: ['Supervised patrol at walking pace or slower.', 'Log temperature, humidity and images along the route.', 'Stop and wait if an animal is within the sonar distance.', 'Never herd, chase or confine animals.']
  });
  D('animal-feeding-robot', {
    extraParts: [['hopper', 1, 'Feed hopper']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 45, payload: 15, slope: 3, speed: 0.2, wheel: 'wheelOut', track: 0.60, base: 0.60, family: '5203' },
    mods: [['encoders', { quad: true }], ['hx711', {}], ['tool', { id: 'AUG', letter: 'T', label: 'feed dispensing auger', motor: 'm37_70', guard: true, interlock: false }],
      ['sonar', {}], ['bump', { n: 2 }]],
    pi: [],
    cycle: ['Fill the hopper; the load cell records the start weight.', 'Drive along the feed fence at slow speed.', 'Run the auger to dispense; the weight drop gives the amount fed.', 'Return; log kg fed per run.']
  });
  D('poultry-monitoring-robot', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 8, payload: 0, slope: 2, speed: 0.15, wheel: 'wheelOut', track: 0.36, base: 0.32, family: '37De' },
    mods: [['encoders', { quad: true }], ['analog', { id: 'NH3', kind: 'nh3', n: 1 }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['sht31', 'scd41'],
    cycle: ['Slow patrol on a fixed route.', 'Log temperature, humidity, CO₂ and an ammonia indication with odometry position.', 'Stop for birds in the path (sonar).', 'Build a condition map per house.']
  });
  D('barn-cleaning-robot', {
    extraParts: [['scraper', 1, 'Alley scraper']],
    ctrl: 'mega', sbc: 'pi4', base: 'rover',
    drive: { mass: 50, payload: 0, slope: 2, speed: 0.15, wheel: 'wheelOut', track: 0.60, base: 0.50, family: '5203', drawbar: 80 },
    mods: [['encoders', { quad: true }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: [],
    cycle: ['Scrape the alley at slow speed.', 'Bumpers on the scraper and sonar stop it for animals or obstacles.', 'Turn at alley ends.', 'Wash down only with the robot powered off.']
  });
  D('animal-health-inspection-robot', {
    ctrl: null, sbc: 'pi5', base: 'rover',
    drive: { mass: 10, payload: 0, slope: 3, speed: 0.2, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37D' },
    mods: [],
    pi: ['cam', 'thermal'],
    cycle: ['Pi-only design with a drive watchdog.', 'Stop near each animal at the same distance.', 'Capture RGB and thermal images; log min/max/mean temperature.', 'Indicators go to a person or veterinarian; this is not a diagnostic device.']
  });

  /* ---------------- J — Advanced */
  D('universal-agricultural-rover', {
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 45, payload: 15, slope: 8, speed: 0.25, wheel: 'wheelOut', track: 0.65, base: 0.60, family: '5203' },
    mods: [['encoders', { quad: true }], ['actuator', { id: 'HCH', letter: 'P', label: 'tool hitch lift', interlock: false, maxMs: 10000 }],
      ['tool', { id: 'PTO', letter: 'T', label: 'tool drive output (implement motor)', motor: 'm37_70', guard: true, interlock: false }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['gps'],
    cycle: ['Mount an implement on the hitch; connect its guard switch.', 'Lower the hitch (P) and start the tool drive (T).', 'Drive by waypoints; sonar and bumpers stop it.', 'Raise and stop the tool at the headland.']
  });
  D('solar-agricultural-robot', {
    ctrl: 'mega', sbc: 'pi4', base: 'rover', solar: true,
    drive: { mass: 18, payload: 0, slope: 8, speed: 0.3, wheel: 'wheelOut', track: 0.55, base: 0.50, family: '5203' },
    mods: [['encoders', { quad: true }], ['sonar', {}]],
    pi: ['ina260', 'gps', 'bme280'],
    cycle: ['Charge from the 50 W panel through the MPPT controller.', 'Patrol and log climate data with position.', 'The INA260 measures battery power; the energy budget sets how far it may drive.', 'Park facing the sun when battery energy is low.']
  });
  D('greenhouse-inspection-robot', {
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 10, payload: 0, slope: 2, speed: 0.3, wheel: 'wheel84', track: 0.40, base: 0.35, family: '37De' },
    mods: [['encoders', { quad: true }], ['outputs', { id: 'LMP', letter: 'L', kind: 'latch', n: 1, part: 'lamp', label: 'LED light bar' }]],
    pi: ['cam', 'sht31', 'scd41'],
    cycle: ['Drive each aisle (floor) at constant speed.', 'Per bay: image under the light bar plus temperature, humidity and CO₂.', 'Odometry gives bay position.', 'Compare with the greenhouse climate computer.']
  });
  D('drone-ground-coordination', {
    ctrl: null, sbc: 'pi5', base: 'rover', droneExcluded: true,
    drive: { mass: 10, payload: 0, slope: 8, speed: 0.4, wheel: 'wheelOut', track: 0.40, base: 0.35, family: '37D' },
    mods: [],
    pi: ['gps', 'cam'],
    cycle: ['A licensed pilot flies a survey with a commercial drone (not part of this BOM).', 'Zones of interest are exported as GNSS points.',
      'The Pi-only ground rover visits each point and captures close-up images.', 'Results are linked back to the survey map.']
  });
  D('field-mapping-robot', {
    ctrl: 'mega', sbc: 'pi5', base: 'rover',
    drive: { mass: 12, payload: 0, slope: 10, speed: 0.4, wheel: 'wheelOut', track: 0.45, base: 0.40, family: '37De' },
    mods: [['encoders', { quad: true }], ['sonar', {}], ['bump', { n: 2 }]],
    pi: ['rtk'],
    cycle: ['Drive the field boundary under supervision; RTK GNSS logs centimetre-level positions when fixed.', 'Mark obstacles with a button press on the operator laptop.',
      'Drive along rows to record row lines.', 'Export a GeoJSON map.']
  });
})();
