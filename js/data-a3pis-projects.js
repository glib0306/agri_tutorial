/* AgroRobot Academy — A3PIS: the seven practical engineering projects.

   A3PIS-SRS-001 specifies a software system. It names no practical project, and the hardware it
   does name — an application server, an AI workstation, user workstations and manufacturing
   equipment — is bought rather than built. These seven projects are this site's own, and they were
   chosen on one test: can the thing be built from parts, bench-tested at extra-low voltage, and
   used to answer a question the specification actually asks?

   What that leaves out is as important as what it keeps. There is no project here that prints
   anything, because the academy has no printer. There is no vision inspection project, because a
   detector with no training data is a guess. There is no printer adapter, because an adapter can
   only be validated against a machine. Every project stops at the mains boundary: enclosure
   heaters, dryer elements, extraction fans and workshop supplies are named as a licensed
   electrician's work and are designed nowhere here.

   Every dimension, part, channel and step below is a worked teaching design. Nothing has been
   built, nothing has been wired, nothing has been measured, and no number anywhere on this site
   came from an instrument. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.a3pis = AR.a3pis || {});

  var PROJECTS = [];
  function P(id, slug, name, icon, cap, kind, level, weeks, about, o) {
    o = o || {};
    o.id = id; o.slug = slug; o.name = name; o.icon = icon; o.cap = cap; o.kind = kind;
    o.level = level; o.weeks = weeks; o.about = about;
    o.geom = o.geom || []; o.mats = o.mats || []; o.ch = o.ch || []; o.out = o.out || [];
    o.steps = o.steps || []; o.tests = o.tests || []; o.safety = o.safety || [];
    o.calc = o.calc || []; o.ref = o.ref || []; o.hazard = o.hazard || []; o.lessons = o.lessons || [];
    PROJECTS.push(o);
    return o;
  }

  /* The reference workshop every project is dimensioned against, stated once so that seven builds
     cannot quietly assume seven different workshops. Every worked example in the nine courses uses
     these figures, which is why a number computed in Part V reappears in Part VI and again in
     Part VII without being re-derived. */
  G.shop = {
    machines: 'Three material-extrusion printers: two 250 × 210 × 220 mm and one 300 × 300 × 400 mm, all 0.4 mm nozzle as standard with 0.6 mm available',
    materials: 'Six qualified filaments — PLA, PETG, ASA, PA6-CF, TPU 95A and PC — on 1.75 mm spools of 1 kg net',
    output: 'About 40 kg of accepted parts a year across roughly 900 jobs, at a measured failure rate of 12 per cent',
    power: '230 V single phase to the room; every project in this academy runs on 24 V or 5 V extra-low voltage taken from a listed supply',
    environment: 'An unheated outbuilding: 2 °C to 34 °C over the year, 35 to 85 per cent relative humidity, no air conditioning',
    data: 'One low-power host on the bench; climate every 60 s, power every 1 s, inspection records per part, no connection to anything outside the building',
    note: 'This reference workshop is a teaching figure, not a real workshop. It exists so that the ' +
      'seven projects are dimensioned consistently with each other and with the worked examples in ' +
      'the courses. No measurement anywhere on this site came from it, because it does not exist.'
  };

  /* ------------------------------------------------------------------ P1 */
  P('A3P-P1', 'filament-conditioning', 'Filament Conditioning and Dry Box', 'bi-moisture',
    'Keeping the material fit to print', 'Materials', 'Beginner', '2 weeks',
    'The first project, because a wet spool defeats every other project in the academy. A sealed ' +
    'box with a measured dew point, a desiccant charge sized from the air volume and the leak rate, ' +
    'a spool weighing record, and a controller that logs rather than guesses. The hard part is not ' +
    'the box; it is noticing that heating the air lowers the relative humidity reading without ' +
    'removing a single gram of water, so a box that reads dry can be drying almost nothing.',
    {
      geom: [
        ['Enclosure', 'Sealed polypropylene box of 55 L internal volume, 480 × 360 × 320 mm, single gasketed lid',
          'Volume sets the desiccant charge. A box twice the size needs twice the charge for the same dew point and takes twice as long to pull down.'],
        ['Spool capacity', 'Four 1 kg spools on two 10 mm stainless rods, 230 mm apart',
          'Rods rather than bearings: a bearing in a desiccated box is a part that will seize and be blamed on the filament.'],
        ['Feed exit', 'Two PTFE bowden exits with rubber grommets, 4 mm bore, on the short face',
          'Every penetration is a leak path. Two is the fewest that lets a spool feed a machine while a second stays sealed.'],
        ['Desiccant bay', 'Removable 1.2 L tray for regenerable silica gel with indicator, under the spool rods',
          'Below the spools because dry air falls. Removable because regeneration happens in an oven, not in the box.'],
        ['Sensor position', 'Digital temperature and humidity sensor mid-height on the long face, 60 mm from the wall',
          'Not next to the desiccant, which reads dry, and not next to the lid, which reads the room.'],
        ['Heater provision', 'Mounting for a 24 V 40 W silicone pad on the base plate, thermally fused at 70 °C',
          'Provision only. The pad, its fuse and its control are specified; the mains supply that feeds the 24 V unit is not designed here.'],
        ['Air circulation', '24 V 40 mm fan on a baffle, moving air across the desiccant tray and back under the spools',
          'Without circulation the gradient across the box is several degrees of dew point and the sensor reads one corner.'],
        ['Access for weighing', 'Spool rods lift out through the lid without tools',
          'Spool mass before and after a job is the only direct measurement of material consumption this academy can actually make.']
      ],
      mats: [
        ['Sealed box', 'Polypropylene case, 55 L, with a continuous lid gasket and four over-centre catches', '1',
          'The gasket is the whole specification. A box with four clips and no gasket is a shelf.'],
        ['Temperature and humidity sensor', 'Digital sensor with I²C interface, ±2 per cent relative humidity, ±0.3 °C', '2',
          'Two: one inside, one in the room. Without the room reading there is nothing to compare the box against.'],
        ['Microcontroller board', '8-bit AVR board, 16 MHz, with I²C and a serial link to the host', '1',
          'Chosen because its toolchain is the one this academy can actually compile with, and the compile is shown in the build record.'],
        ['Desiccant', 'Regenerable silica gel with colour indicator, 1 kg', '2',
          'Two charges so one is drying in the oven while the other works. A single charge means the box is open for hours.'],
        ['Heater pad', '24 V silicone heater, 40 W, 100 × 100 mm, adhesive backed', '1',
          'Sized to lift 55 L by 20 K against the leak rate, not to dry the filament by force.'],
        ['Thermal fuse', 'One-shot thermal cut-out, 70 °C, in series with the pad', '1',
          'A heater with no independent cut-out is a fire in a sealed plastic box. This is not optional.'],
        ['Temperature sensor for the pad', 'Thermistor, 100 kΩ at 25 °C, with a 4.7 kΩ divider', '1',
          'Separate from the humidity sensor, in contact with the plate, because control and measurement must not share a device.'],
        ['Fan', '24 V axial fan, 40 mm, ball bearing, 0.8 W', '1',
          'Ball bearing rather than sleeve: the box is dry and warm, which is the worst case for a sleeve bearing.'],
        ['Power supply', 'Listed 24 V 2.5 A external supply with a 2.5 A fuse at the box', '1',
          'External and listed, so no mains enters the enclosure and no mains design appears in this project.'],
        ['PTFE tube and grommets', '4 mm bore PTFE, 2 m, with 8 mm rubber grommets', '2',
          'The grommet, not the tube, is what seals the penetration.'],
        ['Spool rods and collars', '10 mm stainless rod, 400 mm, with shaft collars', '2',
          'Stainless because a rusting rod marks the filament it carries.'],
        ['Bench scale', 'Digital scale, 5 kg capacity, 1 g resolution', '1',
          'One gram on a 1 kg spool is 0.1 per cent, which is enough to see purge and support consumption.'],
        ['Wiring and connectors', '24 AWG wire, JST connectors, ferrules and a small terminal block', '1 set',
          'Connectors rather than solder joints inside the box, so a failed sensor is a two-minute swap.'],
        ['Enclosure for the electronics', 'ABS box, 120 × 80 × 55 mm, mounted outside the sealed box', '1',
          'Outside, because electronics in a desiccated warm box is a reliability experiment nobody asked for.']
      ],
      ch: [
        ['rh_in', 'Box relative humidity', 'Digital sensor inside the box, converted to dew point in the firmware because dew point is the figure that does not move when the air warms'],
        ['t_in', 'Box temperature', 'From the same device, and the input the dew point conversion needs'],
        ['rh_room', 'Room relative humidity', 'The comparison. A box reading 20 per cent in a room reading 40 per cent is working; in a room reading 18 per cent it is not'],
        ['t_room', 'Room temperature', 'For the room dew point, and for the heating demand calculation'],
        ['t_plate', 'Heater plate temperature', 'Thermistor in contact with the plate, used for control and for the over-temperature trip'],
        ['v_supply', 'Supply voltage', 'Divider on the 24 V rail; a sagging supply is the commonest cause of a heater that never reaches setpoint']
      ],
      out: [
        ['heat', 'Heater pad', 'Low-side switch with a flyback diode, software-limited to 70 per cent duty, behind the one-shot thermal fuse'],
        ['fan', 'Circulation fan', 'Low-side switch, run continuously whenever the heater has been on in the last five minutes'],
        ['led', 'Status indicator', 'Three states only: dry and holding, pulling down, or fault. Readable without opening anything']
      ],
      steps: [
        'Decide what the box is for before buying it: storage of a dry spool, or active drying of a wet one. They need different desiccant charges and only the second needs a heater.',
        'Measure the room first. A week of temperature and humidity logged in the room, converted to dew point, is the baseline every later claim is made against.',
        'Build the box dry: gasket, catches, penetrations with grommets, and nothing else. Close it with a hygrometer inside and leave it 24 hours to find the leak rate before any desiccant goes in.',
        'Fit the desiccant tray and the circulation fan, and measure the pull-down: dew point against time with the fan running and the heater off. This is the curve the heater is later judged against.',
        'Mount the electronics enclosure outside the box and run only sensor wiring through the grommets. No power switching inside the sealed volume.',
        'Wire the heater through the one-shot thermal fuse first and the switching device second, so a software failure cannot bypass the fuse.',
        'Flash the firmware with the heater output disabled, and verify every channel reads sensibly against the room instrument before anything is allowed to heat.',
        'Enable the heater with the duty limit at 30 per cent and watch the plate thermistor for a full cycle. Raise the limit only after the trip has been tested by unplugging the thermistor.',
        'Calibrate the weighing procedure, not the scale: spool on, tare, spool off, repeat five times, and record the spread. That spread is the resolution of every material measurement afterwards.',
        'Run a full conditioning cycle on one genuinely wet spool and record dew point, plate temperature and spool mass throughout. The mass change is the only evidence that drying happened.'
      ],
      tests: [
        ['Leak rate with no desiccant', 'Dew point inside returns to within 2 K of the room within 24 hours, and the time constant is recorded',
          'A box that equalises in two hours cannot be dried by any desiccant charge; the gasket has to be fixed first.'],
        ['Sensor agreement in the room', 'Both sensors read within 3 per cent relative humidity and 0.5 K of each other when side by side',
          'Two sensors that disagree in free air will disagree in the box, and the comparison is the whole measurement.'],
        ['Dew-point conversion against the reference', 'Firmware dew point matches the Magnus relation computed on the host to within 0.05 K across the range',
          'The conversion is arithmetic and must be verified as arithmetic, separately from the sensor.'],
        ['Pull-down with one desiccant charge', 'Dew point falls below the target and the time to reach it is recorded',
          'The target is a number you chose. Recording the time is what lets a later charge be compared with this one.'],
        ['Thermal fuse interruption', 'With the thermistor disconnected, the plate reaches the fuse temperature and the fuse opens, and the firmware reports a fault',
          'A protection device that has never operated is an assumption. This test destroys one fuse on purpose.'],
        ['Over-temperature trip in software', 'Plate above the software limit switches the heater off within one control period and latches',
          'Latching rather than cycling, because a thermal fault that clears itself hides a real problem.'],
        ['Duty limit enforcement', 'Commanded duty above the limit is clamped, and the clamp is visible in the log',
          'A limit that is applied silently cannot be audited, and a limit that can be exceeded is not a limit.'],
        ['Supply sag behaviour', 'With the supply dropped to 20 V the heater duty rises, the plate still reaches setpoint, and the undervoltage is logged',
          'A heater that quietly fails to reach setpoint on a weak supply looks like a desiccant problem.'],
        ['Weighing repeatability', 'Five repeats of the spool weighing procedure agree within 2 g',
          'The repeatability of the procedure, not the resolution of the scale, is what bounds a consumption measurement.'],
        ['Mass loss on a wet spool', 'A spool conditioned for the full cycle loses mass, and the loss is recorded against time',
          'This is the only test in the project that demonstrates drying rather than dryness.'],
        ['Recovery after a lid opening', 'Dew point after a 60 second opening returns to target within the recorded recovery time',
          'The recovery time is the figure that decides whether the box can be used during a job or only between jobs.']
      ],
      safety: [
        'The heater pad is the hazard in this project. It runs inside a sealed plastic box, and it must have a one-shot thermal fuse in series that no software path can bypass.',
        'Only a listed external supply feeds the box. No mains wiring, no mains terminals and no mains design appear anywhere in this project.',
        'Regenerating silica gel means an oven at a controlled temperature. Indicator gel contains a dye and the regeneration must follow the supplier instruction, not a guess.',
        'A sealed box that has been heated holds pressure. Open the catches on the hinge side first and let it equalise before lifting the lid fully.'
      ],
      hazard: [
        ['Heater runaway in a sealed plastic enclosure', 'One-shot thermal fuse in series with the pad, an independent plate thermistor, a software duty limit, and a latching over-temperature trip.'],
        ['Mains fault at the supply', 'Listed external supply only, fused at the box, with no mains inside the enclosure and no mains design in this project.'],
        ['Oven burn during desiccant regeneration', 'Gloves, a tray with a lip, and a written cool-down time before the gel is handled.'],
        ['Filament dust and fine desiccant particles', 'The desiccant stays in its tray in a bag; the tray is removed closed and opened outside.'],
        ['False confidence from a relative humidity reading', 'Dew point is the logged quantity and the room comparison is logged beside it, so a heated box cannot read dry by arithmetic alone.']
      ],
      calc: ['a3p-dewpoint', 'a3p-filament-length', 'a3p-energy'],
      ref: ['valerga2018', 'mendenhall2023', 'turner2015', 'mackay2018', 'ashby2011'],
      lessons: ['A3P-C01-01', 'A3P-C05-01', 'A3P-C05-02', 'A3P-C05-04', 'A3P-C09-03']
    });

  /* ------------------------------------------------------------------ P2 */
  P('A3P-P2', 'chamber-monitor', 'Print Chamber Environment and Power Monitor', 'bi-speedometer2',
    'What the machine is actually doing', 'Monitoring', 'Intermediate', '3 weeks',
    'A monitoring node for one printer that measures what matters and nothing else: chamber air, ' +
    'bed plate, ambient, door state, and real electrical power at the socket. It is the project ' +
    'that makes the rule-based failure detection of P5 possible, and it is also the project that ' +
    'produces the energy figures every cost calculation in Part VI depends on. The hard part is the ' +
    'power measurement: a heated bed cycles hard, so a reading taken once a minute is a reading of ' +
    'the duty cycle rather than of the power.',
    {
      geom: [
        ['Node position', 'DIN rail inside a vented ABS enclosure, 200 × 150 × 75 mm, mounted on the printer frame away from the heated bed',
          'On the frame rather than on the bench so the sensor leads are short and the enclosure moves with the machine.'],
        ['Chamber sensor', 'Digital temperature and humidity sensor on a 300 mm lead, mid-chamber, shielded from direct radiation',
          'Shielded because an unshielded sensor in line of sight of a 100 °C bed reads the bed, not the air.'],
        ['Plate sensor', 'Thermistor bonded to the underside of the bed plate at a corner, with strain relief',
          'The corner, because the corner is the coldest part of the plate and the part that lets a print go.'],
        ['Ambient sensor', 'Second digital sensor outside the enclosure on a 500 mm lead',
          'The chamber reading means nothing without the room it sits in; this is the same lesson as the dry box.'],
        ['Door switch', 'Reed switch on the frame with a magnet on the door, normally closed',
          'A door opened mid-print is a thermal event, and it has to be in the log before it is in the explanation.'],
        ['Current measurement', 'Split-core current transformer, 20 A, around the live conductor only, inside the socket enclosure',
          'Around the live only: both conductors through the core reads zero, which is the classic first mistake.'],
        ['Voltage reference', 'Isolated AC voltage module from a listed transformer unit, for power factor rather than voltage display',
          'Without a voltage phase reference the current transformer gives apparent power, and a cycling heater is exactly where real and apparent power differ.'],
        ['Cable routing', 'Sensor leads on the frame, power leads separated by at least 100 mm and crossing at right angles',
          'The thermistor lead is a high-impedance analogue signal running beside a switching load; separation is not tidiness.']
      ],
      mats: [
        ['Microcontroller board', '8-bit AVR board, 16 MHz, with I²C, three analogue inputs and a serial link', '1',
          'The same board as P1 for the same reason: this academy can compile for it and the compile is in the record.'],
        ['Chamber and ambient sensors', 'Digital temperature and humidity sensors, I²C, with distinct addresses', '2',
          'Distinct addresses, or an address-select strap, or a multiplexer. Two identical devices on one bus is the commonest build error here.'],
        ['Thermistor', '100 kΩ NTC glass bead with a 4.7 kΩ divider, 2 m lead', '1',
          'Glass bead for the temperature range, and a long lead because the plate moves.'],
        ['Current transformer', 'Split-core, 20 A to 1 V output, with a burden resistor fitted', '1',
          'Split-core so the socket circuit never has to be broken to fit it.'],
        ['AC voltage module', 'Listed isolated AC voltage sensing module with a 2 V output', '1',
          'Listed and isolated. This is the only part of the project anywhere near mains, and it is bought rather than made.'],
        ['Analogue front end', 'Dual rail-to-rail op-amp with a 1.65 V bias network and anti-alias filtering', '1',
          'The current transformer output swings both sides of zero; without a bias it is half a waveform.'],
        ['Reed switch and magnet', 'Normally closed reed switch with a mounting bracket', '1',
          'Normally closed, so a broken wire reads as an open door rather than as a closed one.'],
        ['Enclosure', 'Vented ABS enclosure, 200 × 150 × 75 mm, with cable glands', '1',
          'Vented because an enclosure strapped to a warm printer frame is an oven with electronics in it.'],
        ['Power supply', 'Listed 5 V 2 A external supply with a 1 A fuse at the node', '1',
          'External and listed. The node takes no power from the printer, so a printer fault does not take the monitor with it.'],
        ['Socket enclosure', 'Listed in-line socket enclosure with an IP rating, for the current transformer', '1',
          'The current transformer goes inside a proper enclosure fitted by a competent person; it does not hang on a lead.'],
        ['Wiring', 'Screened cable for the analogue leads, 24 AWG for digital, ferrules throughout', '1 set',
          'Screened on the analogue side, grounded at one end only, because grounding both makes a loop.'],
        ['Mounting hardware', 'M4 T-slot nuts, brackets and cable ties', '1 set',
          'T-slot mounting because the printer frame already has the slots and drilling it is a bad habit.']
      ],
      ch: [
        ['t_chamber', 'Chamber air temperature', 'Shielded digital sensor mid-chamber; the figure that governs interlayer bonding and warping'],
        ['rh_chamber', 'Chamber relative humidity', 'From the same device; a rising figure in a closed chamber means the material is outgassing water'],
        ['t_plate', 'Bed plate temperature', 'Corner thermistor, which reads the coldest part of the plate rather than the hottest'],
        ['t_ambient', 'Room temperature', 'The baseline. A chamber at 38 °C in a 32 °C room is not a heated chamber'],
        ['rh_ambient', 'Room relative humidity', 'The comparison for the chamber figure, and the input for the dew point of the room'],
        ['i_rms', 'Supply current', 'Current transformer sampled fast enough to resolve the waveform, reduced to a root-mean-square value per second'],
        ['v_rms', 'Supply voltage', 'Isolated module, used for power factor and real power rather than for a voltage display'],
        ['p_real', 'Real power', 'Computed from the instantaneous product of current and voltage over a whole number of cycles, which is the only way to get it right on a cycling load'],
        ['door', 'Door state', 'Normally closed reed switch, debounced, logged as an event rather than as a sample']
      ],
      out: [
        ['led', 'Status indicator', 'Logging, degraded, or fault. Three states, visible from across the room'],
        ['buzz', 'Local alert', 'A short pattern on a logged fault, because a monitor nobody notices is a log file']
      ],
      steps: [
        'Decide what each channel is for before fitting it. Chamber air for bonding, plate corner for adhesion, room for context, power for cost and for failure detection. A channel with no question attached gets dropped.',
        'Fit the sensors with the node unpowered and verify every lead with a meter before anything is energised.',
        'Bring up the two digital sensors on the bus one at a time, and confirm the addresses differ before both are connected. A bus with two identical devices reads one of them twice.',
        'Characterise the thermistor divider against a reference thermometer at three temperatures and store the coefficients, rather than trusting a generic curve.',
        'Have a competent person fit the current transformer inside a listed socket enclosure. Nothing in this project involves opening mains equipment.',
        'Bias and filter the current transformer output, then verify the analogue chain by injecting a known signal before the transformer is connected.',
        'Sample current and voltage together at a rate that resolves the waveform, and compute real power over a whole number of mains cycles. Verify against a plug meter on a resistive load.',
        'Log a complete successful print: every channel, every second for power, every ten seconds for temperature, with the door events in the same stream.',
        'Repeat with the door opened deliberately for one minute mid-print, and confirm the thermal excursion and the event both appear.',
        'Cross-check the energy total for the job against the plug meter reading and against the energy calculator. Three figures that agree are a measurement; two are an argument.'
      ],
      tests: [
        ['Bus address check', 'Both digital sensors enumerate at distinct addresses and both respond independently',
          'The failure mode of a duplicated address is a channel that silently mirrors another, which is worse than a dead channel.'],
        ['Thermistor against a reference', 'Indicated plate temperature matches a reference thermometer within 1 K at three points',
          'A generic curve on a real thermistor is routinely several kelvin out at the ends of the range.'],
        ['Analogue chain with an injected signal', 'A known injected amplitude reproduces within 1 per cent at the converter',
          'The amplifier and the converter have to be verified before the transducer in front of them is trusted.'],
        ['Real power against a plug meter, resistive load', 'Computed real power matches a plug meter within 3 per cent on a resistive heater',
          'A resistive load has a power factor of one, so any difference is the instrument rather than the physics.'],
        ['Real power on the cycling bed', 'Computed power tracks the bed duty cycle and the one-second mean is stable',
          'This is the case a slow sampler gets wrong, and the reason the project samples fast.'],
        ['Current transformer orientation', 'With both conductors through the core the reading is near zero, and with the live only it is not',
          'Performing the wrong case deliberately is what makes the right case convincing.'],
        ['Door event capture', 'Every door opening appears once, debounced, with a timestamp in the same stream as the samples',
          'An event in a separate file with a separate clock cannot be correlated with a thermal excursion.'],
        ['Thermal excursion on an opened door', 'Chamber temperature falls measurably and recovers, and the recovery time is recorded',
          'The recovery time is the figure that decides whether a door opening mid-print matters on this machine.'],
        ['Energy total against three sources', 'Job energy from the node, from a plug meter and from the energy calculator agree within 5 per cent',
          'Agreement across independent methods is the only evidence a derived quantity is right.'],
        ['Supply independence', 'Cycling the printer power leaves the node logging continuously',
          'A monitor powered from the thing it monitors cannot record the thing it most needs to record.'],
        ['Lead separation', 'With the bed cycling, the plate channel shows no step correlated with the switching',
          'Coupling from the switching load into the high-impedance analogue lead is the commonest noise fault in this build.']
      ],
      safety: [
        'The current transformer is fitted inside a listed socket enclosure by a competent person. Nothing in this project opens mains equipment, and no mains circuit is designed here.',
        'The AC voltage sensing module is a bought, listed, isolated unit. Making one from a transformer and two resistors is outside the scope of this academy.',
        'The node runs on 5 V from a listed external supply and takes no power from the printer, so a printer fault cannot energise the monitor.',
        'The enclosure is mounted clear of the heated bed and the hot end. A plastic enclosure touching a 100 °C plate is a fire, not a monitor.',
        'Screened analogue leads are grounded at one end only. Grounding both ends makes a loop that will be blamed on the sensor.'
      ],
      hazard: [
        ['Contact with mains while fitting the current transformer', 'Split-core transformer inside a listed enclosure, fitted by a competent person, with the circuit isolated and proven dead first.'],
        ['Non-isolated voltage sensing', 'Bought listed isolated module only; no home-made voltage divider from mains appears anywhere in this project.'],
        ['Enclosure or lead contacting a hot surface', 'Mounting positions specified clear of bed and hot end, leads routed on the frame, and a visual check after the first job.'],
        ['Misleading power figures from slow sampling', 'Whole-cycle real power computation, verified against a plug meter on a resistive load and on the cycling bed.'],
        ['Monitor losing power with the machine it monitors', 'Separate listed supply for the node, fused at the node, verified by cycling the printer power while logging.']
      ],
      calc: ['a3p-energy', 'a3p-material-cost', 'a3p-flow-limit'],
      ref: ['delli2018', 'jin2019', 'kellens2017', 'yoon2014', 'mendenhall2023'],
      lessons: ['A3P-C06-01', 'A3P-C06-03', 'A3P-C06-04', 'A3P-C06-05', 'A3P-C08-02', 'A3P-C08-03']
    });

  /* ------------------------------------------------------------------ P3 */
  P('A3P-P3', 'flow-test-bench', 'Emitter and Nozzle Flow Test Bench', 'bi-droplet-half',
    'Measuring what a printed part actually does', 'Hydraulics', 'Intermediate', '3 weeks',
    'The bench that turns a printed irrigation part from a hope into a characterised device. A ' +
    'regulated pressure source, a calibrated gauge, a timed collection, and enough repeats to fit ' +
    'the discharge exponent rather than assume it. It is also the pressure-test rig for printed ' +
    'fittings, which is the only honest way to decide whether one may go on a line. The hard part ' +
    'is discipline: five pressures, timed collections, and the temperature written down, because ' +
    'an exponent fitted from three points and no temperature is a number with no range of validity.',
    {
      geom: [
        ['Bench layout', 'Bench-top frame 900 × 400 mm: supply tank, pump, regulator, gauge, test station, collection station',
          'Left to right in flow order so a reader can follow the circuit without a drawing.'],
        ['Supply', '30 L tank with a filtered suction, 120 mesh, and a return line',
          'Filtered because a single particle through a 0.8 mm printed passage ends the test and looks like a design fault.'],
        ['Pump and regulator', '24 V diaphragm pump with a bypass regulator and an accumulator',
          'The accumulator is what turns a pulsing diaphragm pump into a steady pressure; without it the gauge is unreadable.'],
        ['Pressure measurement', 'Calibrated 0 to 6 bar gauge of 1.6 accuracy class, plus a 0 to 10 bar transducer at the same tapping',
          'Both at the same tapping, so the transducer can be checked against the gauge rather than against an assumption.'],
        ['Test station', 'Quick-connect manifold taking a single emitter, a nozzle, or a printed fitting under test',
          'One device at a time. A manifold of four emitters measures the manifold.'],
        ['Collection', '1000 mL and 100 mL measuring cylinders of class B, on a drip tray, with a stopwatch',
          'Two sizes because a 2 L/h emitter and a 50 L/h nozzle cannot share a cylinder and keep their accuracy.'],
        ['Burst shield', '10 mm polycarbonate shield around the test station, hinged, with an interlock on the pump',
          'The shield is for the pressure test, and the interlock is what makes it more than decoration.'],
        ['Temperature', 'Thermometer in the tank, read and recorded at every point',
          'Viscosity changes the coefficient for a laminar-path device, so a characterisation with no temperature has no range of validity.']
      ],
      mats: [
        ['Tank', '30 L food-grade polyethylene tank with a drain and a lid', '1',
          'Lidded, because an open tank in a workshop collects filament dust.'],
        ['Pump', '24 V diaphragm pump, 6 bar maximum, 5 L/min, with internal bypass', '1',
          'Diaphragm for self-priming and dry-run tolerance; the pulsation is dealt with downstream.'],
        ['Accumulator', '0.5 L pre-charged accumulator with an isolating valve', '1',
          'Pre-charge is set to about two-thirds of the working pressure, and it has to be checked, not assumed.'],
        ['Pressure regulator', 'Adjustable bypass regulator, 0 to 6 bar, with a locking adjuster', '1',
          'Locking, so a pressure that has been set for a test series stays set.'],
        ['Pressure gauge', 'Calibrated bourdon gauge, 0 to 6 bar, accuracy class 1.6, 100 mm dial, glycerine filled', '1',
          'Glycerine filled so a pulsing needle can be read; calibrated with a certificate, or the whole bench is uncalibrated.'],
        ['Pressure transducer', '0 to 10 bar, 4 to 20 mA or 0.5 to 4.5 V, with a stainless diaphragm', '1',
          'For logging. It is checked against the gauge at every session rather than trusted.'],
        ['Filter', '120 mesh in-line filter with a flushable bowl', '1',
          'Flushable, because a filter nobody can clean is a filter nobody cleans.'],
        ['Quick connects', 'Barbed and threaded quick connects with shut-off, 8 mm', '6',
          'Shut-off type so a device can be changed without draining the bench.'],
        ['Measuring cylinders', 'Class B glass or polypropylene, 1000 mL and 100 mL', '2',
          'Class B is about 1 per cent, which is comparable with the timing error and good enough; class A is not the limiting factor here.'],
        ['Stopwatch', 'Digital stopwatch with 0.01 s resolution', '1',
          'The timing error over a 60 second collection is dominated by the operator, which is why the collection is long.'],
        ['Burst shield', '10 mm polycarbonate sheet, 400 × 300 mm, hinged, with a safety interlock switch', '1',
          'Polycarbonate rather than acrylic: acrylic shatters, which is the opposite of what a shield is for.'],
        ['Tubing and fittings', '8 mm reinforced PVC hose, hose clips, tees and a drain valve', '1 set',
          'Reinforced because a collapsing suction hose looks exactly like a failing pump.'],
        ['Microcontroller and logger', 'AVR board with an analogue input for the transducer and a serial link to the host', '1',
          'The same board again, so there is one firmware pattern and one compile check across the academy.'],
        ['Thermometer', 'Digital thermometer with a stainless probe, 0.1 K resolution', '1',
          'In the tank, not in the room; it is the water temperature that changes the viscosity.']
      ],
      ch: [
        ['p_line', 'Line pressure', 'Transducer at the gauge tapping, logged and cross-checked against the calibrated gauge at every session'],
        ['t_water', 'Water temperature', 'Tank probe, recorded with every point because viscosity sets the coefficient for a laminar-path device'],
        ['v_supply', 'Supply voltage', 'Divider on the 24 V rail; a sagging supply changes the pump output and therefore the pressure'],
        ['shield', 'Burst shield interlock', 'Normally closed switch in series with the pump enable, so an open shield cannot be pressurised']
      ],
      out: [
        ['pump', 'Pump enable', 'Low-side switch through the shield interlock, so software cannot run the pump with the shield open'],
        ['led', 'Status indicator', 'Idle, pressurised, or interlock open']
      ],
      steps: [
        'Decide what is being characterised before building: an emitter over its working range, a nozzle at a working pressure, or a fitting to destruction. The third needs the shield and the interlock; the first two need the gauge.',
        'Plumb the circuit in flow order, with the filter upstream of everything and a drain at the lowest point.',
        'Set the accumulator pre-charge with the system empty and record it. An accumulator at the wrong pre-charge is a pressure vessel doing nothing.',
        'Verify the transducer against the calibrated gauge at five pressures across the range, and record the differences rather than adjusting either.',
        'Characterise one bought emitter of known rating before touching a printed one. If the bench cannot reproduce a known device, the bench is what is wrong.',
        'Run the emitter characterisation: five pressures, a 60 second timed collection at each, three repeats, water temperature recorded at every point.',
        'Fit k and x by least squares on the logarithms, and state the pressure range of validity as the range you actually tested.',
        'Repeat the whole series on the printed part under test and compare the exponent with the bought device of the same class.',
        'For a pressure test, fit the shield, close the interlock, fill completely so no air remains, and raise the pressure in steps with a hold at each.',
        'Burst at least five nominally identical fittings, record each pressure, and report the mean and the spread. One burst is an anecdote.'
      ],
      tests: [
        ['Transducer against the calibrated gauge', 'Agreement within 2 per cent of full scale at five pressures, differences recorded',
          'Recording the differences rather than adjusting preserves the evidence that the check was done.'],
        ['Known emitter reproduction', 'A bought emitter of known rating reproduces its nominal discharge within 5 per cent at its nominal pressure',
          'This is the bench calibrating itself against the world before it is used to judge anything.'],
        ['Exponent fit quality', 'The fitted exponent has a coefficient of determination above 0.99 across the tested range',
          'A poor fit usually means the device changed régime inside the range, which is a result rather than an error.'],
        ['Repeatability at one pressure', 'Three repeats at the same pressure agree within 3 per cent',
          'Repeatability bounds everything else; a bench that cannot repeat cannot compare.'],
        ['Temperature sensitivity', 'A series repeated after a 10 K change in water temperature shows the expected shift for a laminar device and little for an orifice',
          'This is the test that demonstrates why temperature is recorded, rather than merely asserting it.'],
        ['Collection timing error', 'Timing the same collection five times gives a spread below 1 per cent of the collection period',
          'The operator is the instrument here, and the instrument has to be characterised.'],
        ['Shield interlock', 'Opening the shield stops the pump within one control period and the pump cannot be re-enabled while it is open',
          'Hardware in series with the enable, not a software check, because the software is the thing that might be wrong.'],
        ['Air-free fill before a pressure test', 'The highest point vents water with no air, verified before every pressure test',
          'Trapped air turns a hydrostatic test into a pneumatic one, which is the difference between a leak and an explosion.'],
        ['Stepped hold during a pressure test', 'Pressure holds at each step for the stated period without falling, and any fall is recorded',
          'A falling hold is a leak, and a leak found at 2 bar is far better news than one found at 8.'],
        ['Burst spread across five parts', 'Five identical fittings give a mean burst pressure and a spread, both reported',
          'The spread is the engineering result; the mean on its own invites a safety factor that is not supported.'],
        ['Printed passage dimension check', 'The smallest passage in a printed device is measured with pin gauges and compared with the model',
          'Below about two extrusion widths the passage is set by the process, not by the model, and the discharge law is then being applied to a diameter you do not have.'],
        ['Clean-water discipline', 'The filter is flushed and the tank checked before every series, and the check is logged',
          'A partially clogged device gives a plausible wrong exponent, and nothing in the data will show it.']
      ],
      safety: [
        'Pressure testing is done with water, behind a fitted shield, with the interlock closed and nobody in line with the test piece. A gas at the same pressure stores far more energy and the failure is an explosion rather than a leak.',
        'The shield interlock is wired in series with the pump enable in hardware. A software interlock on a pressure test is not an interlock.',
        'Fill completely and vent all air before raising pressure. Trapped air is what turns a hydrostatic test into a pneumatic one.',
        'The pump and all controls run at 24 V from a listed external supply. No mains appears in this project, and water and mains are never in the same enclosure.',
        'Measuring cylinders are glass or polypropylene on a drip tray. A broken cylinder on a wet floor is the most likely injury on this bench and the least discussed.'
      ],
      hazard: [
        ['Fitting bursting during a pressure test', 'Water only, hinged polycarbonate shield, hardware interlock in series with the pump enable, stepped pressure with holds, and nobody in line with the test piece.'],
        ['Pneumatic energy from trapped air', 'Complete fill with a verified vent at the highest point before every test, checked and logged.'],
        ['Water near electrical equipment', '24 V extra-low voltage throughout, listed external supply outside the wet area, drip tray under the collection station.'],
        ['Broken glassware on a wet floor', 'Polypropylene cylinders where accuracy allows, drip tray, and a spill procedure written before the first session.'],
        ['Wrong conclusion from a clogged device', 'Filtered supply, flushed filter and a logged cleanliness check before every series, and a passage dimension check on every printed part.']
      ],
      calc: ['a3p-emitter-flow', 'a3p-nozzle-discharge', 'a3p-pipe-loss', 'a3p-pressure-pipe'],
      ref: ['karmeli1977', 'keller1974', 'ahn2002', 'essaid2000', 'cantrell2017', 'hanisch2022'],
      lessons: ['A3P-C04-02', 'A3P-C04-03', 'A3P-C04-05', 'A3P-C05-05', 'A3P-C07-03']
    });

  /* ------------------------------------------------------------------ P4 */
  P('A3P-P4', 'inspection-station', 'Printed-Part Dimensional Inspection Station', 'bi-rulers',
    'Deciding accept from reject with evidence', 'Quality', 'Advanced', '4 weeks',
    'The station that answers the only question quality control actually asks: is this part inside ' +
    'the tolerance, and how sure are we? A fixtured measurement position, a digital indicator with ' +
    'a data output, a gauge repeatability study built into the procedure, and a capability record ' +
    'per feature. It is the most software-heavy project in the academy, because the mesh integrity ' +
    'checker and the dimensional record both live here. The hard part is not measuring; it is ' +
    'proving the measurement system can decide anything at all before it is allowed to.',
    {
      geom: [
        ['Base', 'Granite or cast iron surface plate, 300 × 300 mm, grade 1, on three support points',
          'Three points because four cannot all touch, and a plate on four feet rocks measurably at this resolution.'],
        ['Indicator column', 'Rigid column with a fine-adjust carriage, 250 mm travel, clamped to the plate',
          'Column stiffness is the measurement. A flexible column reads the operator leaning on it.'],
        ['Digital indicator', '12.7 mm travel, 0.001 mm resolution, with a serial data output',
          'Data output rather than a display, because a reading transcribed by hand is a reading with a transcription error in it.'],
        ['Fixture plate', 'Aluminium tooling plate, 200 × 150 mm, with a 25 mm hole grid and two datum pins',
          'Two pins and a face give a repeatable location; a part held by hand is measured in a different place each time.'],
        ['Bore and slot gauging', 'Pin gauge set 0.5 to 10 mm in 0.01 mm steps, and a small-hole gauge set',
          'Pin gauges, because a caliper inside a printed bore measures the two highest layer lines.'],
        ['Thermal soak position', 'A shelf beside the plate where parts rest for a stated soak time before measurement',
          'A part straight off a bed is 40 K above the plate and several hundredths oversize for a while.'],
        ['Camera position', 'Fixed macro camera on a bracket, 180 mm from the plate, with diffuse ring lighting',
          'Fixed, because a photograph for a record is only comparable if the geometry does not move. This is documentation, not inspection.'],
        ['Host position', 'Low-power host on a shelf below, with the indicator and camera on short leads',
          'Short leads so the measurement is not a function of cable dressing.']
      ],
      mats: [
        ['Surface plate', 'Granite surface plate, 300 × 300 mm, grade 1, with three support pads', '1',
          'Grade 1 is far better than the parts being measured need, and that is the point: the reference must not be the limit.'],
        ['Indicator stand', 'Rigid column stand with fine adjustment and a magnetic or bolted base', '1',
          'Bolted to the plate for preference. A magnetic base on granite holds nothing.'],
        ['Digital indicator', '12.7 mm travel, 0.001 mm resolution, serial output, with a flat anvil and a ball anvil', '1',
          'Two anvils because a flat anvil on a curved surface and a ball anvil on a flat one are different measurements.'],
        ['Micrometer', 'Digital external micrometer, 0 to 25 mm, 0.001 mm, with a ratchet thimble', '1',
          'The ratchet is the repeatability. A micrometer without one measures grip strength.'],
        ['Caliper', 'Digital caliper, 150 mm, 0.01 mm', '1',
          'For survey work only. Nothing that decides accept or reject is measured with a caliper in this station.'],
        ['Pin gauge set', 'Class ZZ pin gauges, 0.5 to 10.0 mm in 0.01 mm steps', '1 set',
          'The right tool for a printed bore, and the only practical way to measure a small flow passage.'],
        ['Gauge blocks', 'Grade 2 gauge block set, metric, 1 to 100 mm', '1 set',
          'The reference the indicator and the micrometer are both checked against at every session.'],
        ['Fixture plate and pins', 'Aluminium tooling plate with a hole grid, two hardened datum pins and clamps', '1',
          'The fixture is what makes two measurements of the same feature comparable.'],
        ['Camera', 'USB macro camera, fixed focus, with a diffuse ring light', '1',
          'For the record, not for a decision. Nothing in this academy classifies a defect from an image automatically.'],
        ['Host computer', 'Low-power single-board host with storage for the records', '1',
          'The same host pattern as the other projects, running the same kind of logging service.'],
        ['Thermometer and hygrometer', 'Digital instrument for the measurement room', '1',
          'Twenty degrees is the metrology reference temperature and this room will not be at it; recording the difference is the honest alternative.'],
        ['Record forms and labels', 'Printed measurement sheets and part labels with a batch field', '1 set',
          'Paper first. A record system that only exists in software cannot be used when the software is being written.']
      ],
      ch: [
        ['dim', 'Indicated dimension', 'Digital indicator over serial, read directly into the record so no reading is transcribed by hand'],
        ['t_room', 'Room temperature', 'Recorded with every measurement session, because the reference temperature for dimensional metrology is 20 °C and this room is not at it'],
        ['rh_room', 'Room relative humidity', 'Recorded because several printable polymers absorb water and change dimension with it'],
        ['part', 'Part and batch identity', 'Entered once per part from the label, so a measurement can be traced to a spool and a job']
      ],
      out: [
        ['led', 'Session indicator', 'Reference check passed, measuring, or reference check overdue'],
        ['print', 'Record output', 'A measurement record written to local storage and printable, with the inputs, the instrument and the operator on it']
      ],
      steps: [
        'Establish the reference before measuring anything: check the indicator and the micrometer against gauge blocks at three sizes and record the differences.',
        'Build the fixture so that one feature can be presented the same way every time, and prove it by measuring the same feature ten times with the part removed and replaced between readings.',
        'Run a gauge repeatability and reproducibility study: three operators, ten parts, two repeats each, before any tolerance is policed.',
        'Compute the measurement variation as a fraction of the tolerance band. If it exceeds about a third, stop and improve the measurement rather than the process.',
        'Agree the soak time by measuring one part at intervals from the bed until the reading stops moving, and write the soak time into the procedure.',
        'Measure thirty parts of one feature and compute the mean, the standard deviation, Cp and Cpk. Report both indices, because the gap between them is the aim rather than the spread.',
        'Where Cpk is poor and Cp is adequate, compute the dimensional correction, apply it in the model, print again and measure again. Confirm the correction rather than assume it.',
        'Write the mesh integrity checker and run it on every model that reaches the station: vertex, edge and triangle counts, the Euler relation per shell, boundary edges, degenerate triangles and normal consistency.',
        'Deliberately corrupt three models — an open boundary, a duplicated vertex set and an inverted shell — and confirm the checker catches each and reports what it cannot see.',
        'Produce one complete inspection record for one batch: the reference check, the gauge study, the measurements, the capability figures and the accept or reject decision for each part.'
      ],
      tests: [
        ['Reference check against gauge blocks', 'Indicator and micrometer agree with grade 2 blocks within their stated accuracy at three sizes',
          'An instrument that has not been checked this session is an instrument with an unknown error.'],
        ['Fixture repeatability', 'Ten remove-and-replace cycles on one feature give a spread below a quarter of the tolerance band',
          'If the fixture cannot repeat, no amount of instrument resolution helps.'],
        ['Gauge repeatability and reproducibility', 'Measurement system variation is below about a third of the tolerance band, and the figure is recorded',
          'This is the test that decides whether the station may police the tolerance at all.'],
        ['Soak time determination', 'A part measured at intervals from the bed shows a settling curve, and the soak time is taken from it',
          'The soak time is a measured property of the part and the room, not a convention.'],
        ['Capability on thirty parts', 'Cp and Cpk are both computed and reported, with the sample size stated',
          'Reporting one index without the other is how an off-centre process passes a review.'],
        ['Correction confirmed by reprinting', 'After a dimensional correction, the mean moves to within a tenth of the tolerance of nominal',
          'A correction that is not confirmed by a second measurement is a guess with arithmetic attached.'],
        ['Pin gauge versus caliper on a bore', 'The two methods differ, and the difference is explained by the layer structure',
          'Doing the wrong measurement deliberately is what makes the right one convincing.'],
        ['Mesh checker on a known-good model', 'Counts satisfy the Euler relation per shell, boundary edges are zero and normals are consistent',
          'A checker that has only ever been run on broken files has not been shown to pass anything.'],
        ['Mesh checker on three corrupted models', 'Each injected defect is detected and named, and the report states what the checker cannot detect',
          'Self-intersection and inverted normals leave the counts intact, and the report has to say so.'],
        ['Record completeness', 'Every record carries the part, the batch, the instrument, the operator, the room conditions and the decision',
          'A measurement without its conditions cannot be reused, which is the same failure as a calculation without its assumptions.'],
        ['Traceability to a spool', 'A part picked off the shelf is traced back to its batch and the batch property record',
          'This is what turns one failure into a population question instead of a mystery.'],
        ['Room condition logging', 'Temperature and humidity are recorded for every session and deviations from 20 °C are stated rather than corrected silently',
          'Correcting silently hides the size of the effect; stating it lets a reader judge.']
      ],
      safety: [
        'The hazards here are mechanical and small: a 300 mm granite plate is heavy enough to break a foot, and it is lifted by two people onto its supports.',
        'Pin gauges and gauge blocks are hardened steel with sharp edges. They are handled with a cloth, kept oiled, and never dropped on the plate.',
        'The ring light is bright at close range. It is switched off between photographs rather than left on.',
        'No mains work and no pressure appears in this project. Everything runs from listed low-voltage supplies.'
      ],
      hazard: [
        ['Dropping the surface plate during installation', 'Two-person lift onto pre-positioned supports, with the route cleared and the plate never carried over a foot.'],
        ['Cuts from gauge blocks and pin gauges', 'Cloth handling, oiled storage, and a rule that nothing hardened is placed loose on the plate.'],
        ['Eye strain or dazzle from the ring light', 'Light switched on only for the exposure, and diffused rather than direct.'],
        ['Wrong accept decision from an unproven measurement system', 'A gauge study before any tolerance is policed, a reference check every session, and the measurement variation reported as a fraction of the tolerance.'],
        ['False confidence in an automatic mesh check', 'The checker reports what it cannot detect alongside what it did, and the corrupted-model test is part of the acceptance.']
      ],
      calc: ['a3p-tolerance', 'a3p-shrinkage', 'a3p-beam-stress', 'a3p-layer-count'],
      ref: ['mohamed2017', 'mishra2023', 'pandey2003', 'attene2013', 'ju2004', 'livesu2017'],
      lessons: ['A3P-C02-03', 'A3P-C02-04', 'A3P-C04-01', 'A3P-C07-01', 'A3P-C09-01']
    });

  /* ------------------------------------------------------------------ P5 */
  P('A3P-P5', 'warning-node', 'Rule-Based Print Failure Early-Warning Node', 'bi-exclamation-triangle',
    'Catching a failure without a model', 'Monitoring', 'Advanced', '4 weeks',
    'A detector built from rules rather than from a model, because this academy has no training ' +
    'data and will not pretend otherwise. Accelerometer, thermistors, filament motion and the power ' +
    'signal from P2, combined into a small set of conditions that each have a physical ' +
    'explanation and a defined response. The hard part is restraint: a rule that fires on every ' +
    'third job is worse than no rule, and the only way to know is to log a lot of successful ' +
    'prints before writing any.',
    {
      geom: [
        ['Node position', 'Enclosure on the printer frame near the gantry, with the accelerometer bolted rigidly to the frame',
          'Bolted, not taped. An accelerometer on foam measures the foam.'],
        ['Accelerometer', 'Three-axis digital accelerometer, ±8 g, bolted to the frame upright with its axes aligned to the machine',
          'Aligned axes, because a diagonal mounting turns a one-axis fault into three ambiguous signals.'],
        ['Filament motion sensor', 'Optical or magnetic encoder wheel on the filament path between spool and extruder',
          'Between spool and extruder, so it sees filament actually moving rather than the extruder commanding it to.'],
        ['Runout switch', 'Lever microswitch in the filament path, normally closed',
          'Normally closed, so a broken wire reads as runout rather than as filament present.'],
        ['Thermistor taps', 'Two additional thermistors: one on the hot-end heatbreak, one on the extruder motor body',
          'The heatbreak catches heat creep and the motor body catches a stalling extruder, and both precede a visible failure.'],
        ['Power input', 'Real power from the P2 monitor over the serial link, not re-measured here',
          'Measured once and shared. Two independent power measurements on one machine invite an argument about which is right.'],
        ['Enclosure', 'Vented ABS, 160 × 120 × 60 mm, with the accelerometer on a separate rigid bracket',
          'Separate bracket because an accelerometer inside a plastic box on a bracket measures the box.'],
        ['Indicator position', 'Status indicator and buzzer on the enclosure face, visible and audible from the bench',
          'The response to a detection has to reach a person, or the detector is a log file.']
      ],
      mats: [
        ['Microcontroller board', 'AVR board, 16 MHz, with I²C, SPI, two analogue inputs and interrupt-capable pins', '1',
          'Interrupt pins for the encoder, because polling an encoder at print speeds misses counts.'],
        ['Accelerometer', 'Three-axis digital accelerometer, ±8 g, I²C or SPI, with a mounting bracket', '1',
          'Digital rather than analogue so the sampling is deterministic and the range is set in software.'],
        ['Encoder wheel', 'Optical encoder module with a knurled wheel and an idler, or a magnetic encoder on a shaft', '1',
          'Knurled, because a smooth wheel slips on filament and reads a stopped extruder as running.'],
        ['Microswitch', 'Lever microswitch, normally closed, with a filament guide', '1',
          'Guided, so the filament cannot miss the lever on a spool change.'],
        ['Thermistors', '100 kΩ NTC with 4.7 kΩ dividers, with high-temperature lead insulation', '2',
          'High-temperature insulation because one of them is bolted to a heatbreak.'],
        ['Enclosure and bracket', 'Vented ABS enclosure with a separate aluminium accelerometer bracket', '1',
          'The bracket is a structural part of the measurement and is specified as such.'],
        ['Power supply', 'Listed 5 V 2 A external supply, fused at the node', '1',
          'Independent of the printer, for the same reason as P2.'],
        ['Buzzer and indicator', 'Piezo buzzer and a three-colour indicator', '1',
          'Audible as well as visible, because the workshop is not always facing the machine.'],
        ['Wiring', 'Screened cable for the thermistors, shielded twisted pair for the encoder, ferrules throughout', '1 set',
          'The encoder runs beside stepper cabling, which is the single worst electrical environment on the machine.'],
        ['Host logging service', 'The same host as P2, running an additional logging channel', '1',
          'One host, one clock. Correlating two logs with two clocks is a day of work nobody plans for.']
      ],
      ch: [
        ['acc_x', 'Frame acceleration, X', 'Bolted three-axis accelerometer aligned to the machine; a step change in the vibration signature is the earliest sign of a shifted layer'],
        ['acc_y', 'Frame acceleration, Y', 'The second motion axis, read from the same device at the same instant'],
        ['acc_z', 'Frame acceleration, Z', 'Mostly a check on the mounting: a Z channel that moves like X means the bracket is flexing'],
        ['fil_count', 'Filament movement', 'Interrupt-driven encoder counts per interval; zero counts while power says the extruder is working is the clearest rule in the set'],
        ['runout', 'Filament present', 'Normally closed switch, debounced, logged as an event'],
        ['t_break', 'Heatbreak temperature', 'Thermistor on the heatbreak; a rising figure is heat creep, which precedes a jam by minutes'],
        ['t_motor', 'Extruder motor temperature', 'Thermistor on the motor body; a stalling extruder warms before it skips audibly'],
        ['p_real', 'Real power from P2', 'Taken over the serial link rather than re-measured, so there is one power figure on the machine']
      ],
      out: [
        ['led', 'Status indicator', 'Watching, rule armed, or rule fired'],
        ['buzz', 'Audible alert', 'A distinct pattern per rule, so the operator knows which rule fired before walking over'],
        ['relay', 'Advisory output', 'A dry contact for an external annunciator. It is explicitly not wired to stop the printer, because stopping a printer safely is a firmware and hardware matter']
      ],
      steps: [
        'Log twenty successful prints before writing a single rule. Every rule in this project is a threshold on a distribution, and there is no distribution until there is data.',
        'Mount the accelerometer and verify the mounting by tapping the frame: a rigid mount gives a sharp decaying response and a soft one gives a smeared one.',
        'Fit the encoder with the idler tensioned so the wheel cannot slip, and verify counts against a measured length of filament pulled through by hand.',
        'Fit the heatbreak and motor thermistors with high-temperature lead and verify each against a reference at two temperatures.',
        'Bring in the real power channel from P2 over the serial link and confirm both nodes share one clock to within a second.',
        'Characterise the baseline: the vibration signature, the filament rate, the heatbreak temperature and the power profile of a normal job, with their spreads.',
        'Write no more than five rules, each with a physical explanation, a threshold taken from the baseline, a dwell time and a defined response.',
        'Test every rule against the logged successful prints and count the false positives. A rule that fires on a successful print is removed or re-thresholded, not kept with a shrug.',
        'Induce each failure deliberately — loosen a belt, let the filament run out, block the cooling to provoke heat creep, and stall the extruder — and confirm the right rule fires and the others do not.',
        'Write down, for each rule, what it does when it fires: notify only, notify and pause by operator action, or notify and record for review. A rule with no response is an alarm.'
      ],
      tests: [
        ['Accelerometer mounting quality', 'A frame tap gives a sharp decaying response, and the Z channel does not mirror X',
          'The mounting is part of the sensor, and a flexing bracket invalidates every later threshold.'],
        ['Encoder count against measured filament', 'Counts over a hand-pulled 500 mm of filament match the expected count within 1 per cent',
          'An encoder that slips reads a running extruder as stopped, which is the rule most likely to fire falsely.'],
        ['Runout fail-safe', 'Disconnecting the switch lead reports runout rather than filament present',
          'Normally closed wiring is only fail-safe if the fail case has been tried.'],
        ['Thermistor agreement', 'Both added thermistors match a reference within 1.5 K at two temperatures',
          'A heatbreak threshold set from an uncalibrated thermistor is a threshold on an unknown quantity.'],
        ['Clock agreement between nodes', 'Events logged by both nodes for the same physical event are within one second',
          'Correlation across channels is the whole method, and it needs one clock.'],
        ['Baseline characterisation', 'Each channel has a recorded mean and spread over at least twenty successful jobs',
          'Thresholds come from this, and a threshold with no baseline is a number somebody liked.'],
        ['False positive count on logged successes', 'No rule fires on any of the twenty logged successful prints',
          'A detector that cries wolf is switched off within a week, which is worse than never fitting it.'],
        ['Induced belt looseness', 'The vibration rule fires and the others do not, within the stated dwell time',
          'Specificity matters as much as sensitivity: a rule set where everything fires together diagnoses nothing.'],
        ['Induced runout', 'The runout event is logged and the filament movement rule fires if the switch is bypassed',
          'Two independent indications of the same failure, which is what makes the detection trustworthy.'],
        ['Induced heat creep', 'The heatbreak temperature rule fires before the extruder audibly skips',
          'The whole value of the rule is the warning time, and the warning time has to be measured.'],
        ['Induced extruder stall', 'The filament movement rule and the motor temperature rule both fire, in that order',
          'The order is a physical prediction and confirming it confirms the mechanism.'],
        ['Defined response per rule', 'Every rule has a written response, and the advisory relay is confirmed not to be wired to any printer input',
          'A monitoring node that can stop a printer is a safety system, and this one is deliberately not.']
      ],
      safety: [
        'This node is advisory. Its relay output is not wired to any printer input, and nothing in this project stops a printer: stopping a printer safely is a firmware and hardware matter, as clause 12.3 of the specification says.',
        'Inducing failures deliberately means running a machine in a known-bad state. Do it with the operator present, on a scrap part, never unattended.',
        'The heatbreak thermistor is fitted to a part that reaches 250 °C or more. High-temperature lead insulation and a mechanical fixing, not tape.',
        'Provoking heat creep by blocking cooling risks a jam and, in the worst case, filament leaking around the heatbreak. Keep the test short and stay with it.',
        'The node runs on 5 V from a listed external supply, independent of the printer, and no mains appears in this project.'
      ],
      hazard: [
        ['Burn from the hot end while fitting the heatbreak thermistor', 'Fitted cold only, with the machine isolated, and verified cold with the thermistor itself before work starts.'],
        ['Jam or filament leak during an induced heat-creep test', 'Short test, operator present throughout, scrap material, and a written abort condition before starting.'],
        ['A monitoring node being mistaken for a safety system', 'The advisory relay is not wired to any printer input, the test confirms it, and every page about this project says so.'],
        ['Thresholds that fire falsely and get the system ignored', 'Twenty logged successful prints before any rule is written, and a zero-false-positive test against them.'],
        ['Electrical noise from stepper cabling corrupting the encoder', 'Shielded twisted pair, grounded at one end, separated from power cabling, and a count check against measured filament.']
      ],
      calc: ['a3p-energy', 'a3p-flow-limit', 'a3p-print-time'],
      ref: ['delli2018', 'jin2019', 'brion2022', 'baumann2016', 'kritzinger2018', 'tao2017'],
      lessons: ['A3P-C01-02', 'A3P-C03-03', 'A3P-C03-04', 'A3P-C06-05', 'A3P-C09-02']
    });

  /* ------------------------------------------------------------------ P6 */
  P('A3P-P6', 'workshop-ledger', 'Production, Cost and Inventory Ledger', 'bi-journal-check',
    'Knowing what the workshop did and what it cost', 'Software', 'Advanced', '4 weeks',
    'The only project in the academy with no sensor in it, and the one that answers the largest ' +
    'number of the specification’s clauses. A local store of jobs, materials, batches, ' +
    'measurements and costs, with migrations, checksums for every stored engineering file, and ' +
    'reports that can be traced back to a record. It is where the fifty-four entities of section 6 ' +
    'stop being a list. The hard part is scope: a ledger that tries to be the whole of A3PIS ' +
    'finishes nothing, and one that records jobs, material and cost honestly is immediately useful.',
    {
      geom: [
        ['Host', 'Low-power single-board host with a local disk, on the bench, with no network route off the premises',
          'Offline by construction rather than by configuration: there is nothing to misconfigure.'],
        ['Store', 'Relational database file on local disk, with the schema created and changed only by numbered migrations',
          'Numbered migrations because a hand-edited schema cannot be recreated at a second bench.'],
        ['File repository', 'A directory tree beside the database holding models, G-code and photographs, each with a recorded SHA-256',
          'Clause 6.4: binary engineering files on the file system, metadata and checksums in the database.'],
        ['Backup target', 'Two removable disks in rotation, each holding a full copy of the database and the file tree',
          'Two in rotation, because one disk is a single point of failure dressed as a backup policy.'],
        ['Interface', 'A local command-line tool and a set of printable report templates',
          'Command line first. A ledger that needs a web stack before it records anything records nothing for three months.'],
        ['Identity', 'A single operator field per record, entered explicitly, with no authentication',
          'Honest about what it is: a record of who did it, not a control over who may. The specification asks for Argon2id and role-based access, and this project does not implement them.'],
        ['Reporting', 'Reports generated to plain text and to comma-separated values, with the query that produced them recorded',
          'The query is part of the report, because a figure nobody can reproduce is a figure nobody can challenge.']
      ],
      mats: [
        ['Host computer', 'Single-board computer with 4 GB memory and a 256 GB solid-state disk', '1',
          'Modest on purpose: the whole point is that this runs on what a workshop already has.'],
        ['Removable backup disks', 'Two external disks of at least 1 TB, labelled and rotated', '2',
          'Labelled, because an unlabelled backup disk is restored to the wrong place exactly once.'],
        ['Uninterruptible supply', 'Small UPS sized for a clean shutdown of the host', '1',
          'Not for uptime. For a clean shutdown, because a database interrupted mid-write is the failure this prevents.'],
        ['Database engine', 'A file-backed relational engine available in the host’s standard library', '1',
          'Chosen because it needs no server to administer and no network port to secure. The specification names PostgreSQL 18 for the real system; this project is not that system and says so.'],
        ['Migration tool', 'A numbered migration runner, either a small script or an established tool', '1',
          'The runner matters less than the numbering and the record of which migrations have been applied.'],
        ['Checksum utility', 'SHA-256 from the host’s standard library, with its output stored per file', '1',
          'Standard library rather than a dependency, so the offline install has nothing to fetch.'],
        ['Report templates', 'Plain-text and comma-separated templates for production, cost, material and inspection reports', '1 set',
          'Plain text because it can be read, diffed, archived and printed without any software being available.'],
        ['Label printer or sheets', 'Printed labels for spool and part identifiers', '1 set',
          'Traceability starts at the label. Without one, batch traceability is a column nobody can fill in.']
      ],
      ch: [
        ['job', 'Production job record', 'Part, quantity, machine, material batch, profile, start and finish, outcome, and the operator who ran it'],
        ['batch', 'Material batch record', 'Spool identifier, material, supplier lot, received mass, measured properties and current remaining mass'],
        ['file', 'Stored engineering file', 'Path, size, SHA-256, the job or model it belongs to, and the version it supersedes'],
        ['measure', 'Inspection record', 'Part, feature, instrument, reading, room conditions and the accept or reject decision from P4'],
        ['cost', 'Cost record', 'Material, energy, machine and labour for a job, and the failure rate applied to reach a cost per accepted part']
      ],
      out: [
        ['report', 'Printable reports', 'Production, cost, material consumption and inspection, each carrying the query that produced it'],
        ['backup', 'Backup record', 'Date, target disk, byte count, file count and a verification result from a restore test']
      ],
      steps: [
        'Write the schema for the five record types above and nothing else. Every additional table is a table somebody has to fill in.',
        'Create the schema with a numbered migration from the first day, including the migration that creates the migration table.',
        'Build the file repository rule into the code, not into a convention: a file is only recorded once its SHA-256 has been computed and stored.',
        'Implement the three reads a workshop actually needs before any write convenience: what did we make, what did it cost, and what is left on the shelf.',
        'Enter one month of real jobs by hand. The friction of doing this is the specification for whatever interface comes next.',
        'Add the cost model with the failure rate as an explicit input, and reconcile its output against a hand calculation for three jobs.',
        'Add the material reconciliation: received mass minus consumed mass against weighed remaining mass, with the discrepancy reported rather than hidden.',
        'Take a backup to each disk in turn and record the byte and file counts.',
        'Restore one backup onto a different machine, verify every checksum, and time the whole operation. That time is the recovery time objective, measured rather than claimed.',
        'Write the operating procedure: what is recorded, by whom, when, what the backup rotation is, and when the restore test is repeated.'
      ],
      tests: [
        ['Schema created only by migrations', 'A fresh database built from the migrations alone matches the working schema exactly',
          'This is the test that proves the schema can be recreated at a second bench.'],
        ['Checksum recorded for every stored file', 'No file exists in the repository without a stored SHA-256, and the check is enforced in code',
          'A convention is broken within a week; a constraint is not.'],
        ['Checksum verification on read', 'A deliberately modified file is detected on the next verification run',
          'Corruption in an engineering file produces a plausible wrong part rather than an error, so detection is the only defence.'],
        ['Referential integrity', 'A job cannot reference a material batch that does not exist, and the attempt fails rather than inserting null',
          'Silent null is how a traceability chain acquires a gap nobody notices.'],
        ['Cost model against a hand calculation', 'Three jobs reconcile with the cost calculator to the last unit',
          'The ledger and the calculator implement the same arithmetic and must be checked against each other.'],
        ['Material reconciliation', 'Received minus consumed against weighed remaining agrees within the weighing repeatability, and the discrepancy is reported',
          'A reconciliation that always balances is a reconciliation that is not being done.'],
        ['Report reproducibility', 'Re-running a report from its recorded query reproduces the figures exactly',
          'A figure that cannot be reproduced cannot be defended.'],
        ['Backup completeness', 'A backup contains the database and every file in the repository, with counts matching the live system',
          'A database-only backup restores a system that knows about files it no longer has.'],
        ['Restore onto different hardware', 'A full restore on a second machine passes every checksum and the time is recorded',
          'The recovery time objective is a measurement, and section 18.3 of the specification requires it to be verified by restoration tests.'],
        ['Clean shutdown on power loss', 'Pulling the mains with the UPS fitted gives a clean shutdown and an intact database',
          'This is the failure the UPS is for, and it has to be tried.'],
        ['Traceability round trip', 'A part on the shelf is traced to its job, its spool, its supplier lot and its inspection record',
          'The round trip is the only proof the chain has no gap.'],
        ['Honest scope statement', 'Every report and every page states that this ledger implements no authentication and no role-based access control',
          'The specification asks for both; this project provides neither, and saying so is part of the deliverable.']
      ],
      safety: [
        'There is no electrical, pressure or thermal hazard in this project. The risks are all to the records.',
        'The backup disks hold the entire engineering history of the workshop. They are labelled, stored apart from the host, and the specification asks for them to be encrypted.',
        'A restore test overwrites whatever is on the target. It is done on a second machine or a scratch disk, never on the live host.',
        'The ledger records who did what. It does not control who may do what, and it must not be presented as if it did.'
      ],
      hazard: [
        ['Database corruption from an unclean shutdown', 'Uninterruptible supply sized for a clean shutdown, with the power-loss test performed and recorded.'],
        ['Silent corruption of a stored engineering file', 'SHA-256 stored at write, verified on a schedule, and a detection test performed on a deliberately modified file.'],
        ['A restore test destroying live data', 'Restores performed only on a second machine or a scratch disk, with the target named in the written procedure.'],
        ['Backup disk loss or theft', 'Two disks in rotation, labelled, stored apart from the host, and encrypted as section 18 of the specification requires.'],
        ['A record system being mistaken for an access control', 'Stated on every report and every page: no authentication, no role-based access control, and the operator field is a record rather than a credential.']
      ],
      calc: ['a3p-material-cost', 'a3p-energy', 'a3p-print-time', 'a3p-filament-length', 'a3p-infill-mass'],
      ref: ['wittbrodt2013', 'petersen2017', 'gwamuri2014', 'pearce2012', 'kellens2017', 'gibson2015'],
      lessons: ['A3P-C06-06', 'A3P-C06-07', 'A3P-C08-01', 'A3P-C08-05', 'A3P-C09-04', 'A3P-C09-06']
    });

  /* ------------------------------------------------------------------ P7 */
  P('A3P-P7', 'air-quality-monitor', 'Printer Room Air Quality and Safety Monitor', 'bi-wind',
    'The hazard nobody puts in the specification', 'Safety', 'Intermediate', '3 weeks',
    'Material extrusion emits ultrafine particles and volatile organic compounds, and the ' +
    'specification mentions neither. This node measures particulate and total volatile organic ' +
    'compound trends in the room, logs them against which machines were running, and drives an ' +
    'extraction interlock advisory. It is deliberately a trend monitor and not an exposure ' +
    'measurement: a low-cost sensor cannot give a defensible exposure figure, and claiming it can ' +
    'is the dishonest version of this project.',
    {
      geom: [
        ['Node position', 'Wall-mounted enclosure at breathing height, 1.5 m, two metres from the nearest printer',
          'Breathing height because that is the question being asked, and two metres back so it measures the room rather than one nozzle.'],
        ['Particulate sensor', 'Laser scattering sensor with a fan, mounted with its inlet clear and pointing down',
          'Pointing down so settling dust does not accumulate on the inlet and read as a rising trend.'],
        ['Volatile compound sensor', 'Metal-oxide total volatile organic compound sensor on a separate standoff',
          'Separate standoff because the particulate sensor fan warms the air it passes and the metal-oxide device is temperature sensitive.'],
        ['Reference sensors', 'Temperature, humidity and barometric pressure in the same enclosure',
          'All three are needed to interpret either gas or particulate reading, and all three are cheap.'],
        ['Machine state inputs', 'Three opto-isolated inputs, one per printer, taken from the P2 node rather than from the machines',
          'Opto-isolated and taken from the monitor, so the air-quality node has no electrical connection to any printer.'],
        ['Extraction advisory output', 'Dry contact for an extraction fan controller, clearly labelled as advisory',
          'Advisory, because switching an extraction fan on a mains circuit is a licensed electrician’s work and is designed nowhere here.'],
        ['Enclosure', 'Vented ABS, 180 × 130 × 60 mm, with a filtered inlet and a separate outlet',
          'Inlet and outlet separated so the sensor does not re-read its own exhaust.'],
        ['Calibration position', 'A bracket for a side-by-side comparison with a borrowed reference instrument',
          'The only honest way to say anything quantitative is to put a real instrument beside it for a day.']
      ],
      mats: [
        ['Microcontroller board', 'AVR board, 16 MHz, with I²C, a hardware serial port and three isolated inputs', '1',
          'Hardware serial for the particulate sensor, because a software serial port drops frames at this rate.'],
        ['Particulate sensor', 'Laser scattering particulate sensor with a serial interface and a fan', '1',
          'Laser scattering is a trend instrument at this price. It is not a gravimetric measurement and this project never calls it one.'],
        ['Volatile compound sensor', 'Metal-oxide total volatile organic compound sensor, I²C, with a burn-in requirement', '1',
          'Metal-oxide devices drift, need a burn-in, and respond to humidity. All three are recorded as limitations rather than ignored.'],
        ['Environment sensor', 'Combined temperature, humidity and pressure sensor, I²C', '1',
          'The interpretation of both other sensors depends on these three values.'],
        ['Opto-isolators', 'Four-channel opto-isolator module for the machine state inputs', '1',
          'Isolation, so that a fault on a printer monitor cannot reach the air-quality node.'],
        ['Relay module', 'Single dry-contact relay module rated well above the signal it switches', '1',
          'Dry contact only. It carries a signal to a controller; it does not switch a fan.'],
        ['Enclosure', 'Vented ABS enclosure with a filtered inlet and separate outlet', '1',
          'The filter protects the sensor from workshop dust and is a consumable with a replacement interval.'],
        ['Power supply', 'Listed 5 V 3 A external supply, fused at the node', '1',
          'Three amps because the particulate sensor fan and the metal-oxide heater together are not a trivial load.'],
        ['Mounting hardware', 'Wall bracket, standoffs and cable glands', '1 set',
          'Standoffs so the enclosure does not sit against a cold wall and condense.'],
        ['Reference instrument', 'A borrowed or hired calibrated particulate instrument for the comparison day', '1',
          'Borrowed. Buying one would cost more than the whole academy, and a single comparison day is what makes the trend interpretable.']
      ],
      ch: [
        ['pm25', 'Particulate, fine fraction', 'Laser scattering sensor reported as a trend in its own units, never as a compliance figure'],
        ['pm10', 'Particulate, coarse fraction', 'From the same device; a rising coarse fraction with a flat fine fraction is usually sweeping, not printing'],
        ['tvoc', 'Total volatile organic compounds', 'Metal-oxide sensor, reported as a trend with its burn-in state and its drift noted in the record'],
        ['t_room', 'Room temperature', 'Needed to interpret the metal-oxide reading and to spot an enclosure that is self-heating'],
        ['rh_room', 'Room relative humidity', 'Metal-oxide sensors respond strongly to humidity, so the reading is meaningless without it'],
        ['p_room', 'Barometric pressure', 'For the particulate concentration conversion and to identify a door-open event'],
        ['m1', 'Machine 1 running', 'Opto-isolated input from the P2 monitor; the correlation between machines running and the trend is the whole result'],
        ['m2', 'Machine 2 running', 'The second machine, same arrangement'],
        ['m3', 'Machine 3 running', 'The third machine, same arrangement']
      ],
      out: [
        ['fanadv', 'Extraction advisory', 'Dry contact to an extraction controller, labelled advisory, with the threshold and dwell recorded in the log'],
        ['led', 'Status indicator', 'Normal, elevated trend, or sensor fault'],
        ['buzz', 'Audible alert', 'Sounds only on a sustained elevated trend, because an alert that sounds on every job is switched off']
      ],
      steps: [
        'Be clear in writing, before building, that this is a trend monitor and not an exposure measurement, and put that statement on every report it produces.',
        'Burn in the metal-oxide sensor for the period its manufacturer requires, with the clock running, and record the burn-in completion.',
        'Establish a room baseline over a week with every printer off, including the cleaning and the coming and going, because that is what a trend is measured against.',
        'Bring in the three machine-state inputs through the opto-isolators and verify isolation with a meter before connecting anything.',
        'Log a week with normal production and correlate the trends against machine state rather than against time of day.',
        'Run the comparison day with a borrowed calibrated instrument side by side, and record the relationship between the two as a scatter rather than as a correction factor.',
        'Set the advisory threshold from the baseline and the comparison, with a dwell time long enough that a single sweeping event does not fire it.',
        'Verify the advisory contact drives only the external controller, and that nothing in this project switches a mains load.',
        'Write the filter replacement interval into the maintenance schedule, and record the first replacement.',
        'Produce one report covering a full production week: the trends, the machine correlation, the comparison result, and an explicit statement of what the figures cannot be used for.'
      ],
      tests: [
        ['Burn-in completion recorded', 'The metal-oxide sensor has completed its required burn-in and the completion is in the record',
          'A reading taken during burn-in is a reading of the burn-in.'],
        ['Room baseline with all machines off', 'A week of baseline exists, with its mean and spread, before any threshold is set',
          'Without a baseline, a threshold is a number somebody liked.'],
        ['Opto-isolation verified', 'No continuity between the machine-state inputs and the node ground',
          'Isolation claimed and not measured is isolation that will be found absent by a fault.'],
        ['Machine correlation', 'The trends correlate with machine running state more strongly than with time of day',
          'This is the result the project exists to produce; without it the node is measuring the street.'],
        ['Side-by-side comparison', 'A full day beside a calibrated reference, reported as a scatter with its spread',
          'A single correction factor from a one-day comparison is the overclaim this test exists to prevent.'],
        ['Humidity sensitivity of the gas channel', 'A deliberate humidity change moves the metal-oxide reading, and the effect is recorded',
          'Demonstrating the limitation is more useful than asserting it.'],
        ['Threshold dwell behaviour', 'A short sweeping event does not fire the advisory and a sustained elevation does',
          'The dwell is what separates a useful advisory from a nuisance.'],
        ['Advisory contact scope', 'The relay drives only the external controller and switches no mains load anywhere in the build',
          'The boundary of this project is a boundary, and it is tested rather than asserted.'],
        ['Sensor fault detection', 'Disconnecting each sensor in turn is detected and reported as a fault rather than as a zero reading',
          'A zero reading from a dead sensor is the most dangerous possible output of an air-quality monitor.'],
        ['Filter interval', 'The inlet filter is replaced at the stated interval and the replacement is logged',
          'A clogging filter produces a falling trend, which reads as an improvement.'],
        ['Honest reporting statement', 'Every report states that the figures are trends and not exposure measurements, and names what they cannot be used for',
          'The statement is part of the deliverable, not a disclaimer appended to it.']
      ],
      safety: [
        'This node measures a real hazard and cannot quantify it. Nothing it produces may be used as an exposure measurement, a compliance figure or evidence that a room is safe to work in.',
        'If the trends are elevated, the response is extraction and ventilation and a competent occupational hygiene assessment, not a better sensor.',
        'The advisory output is a dry contact to an external controller. Switching an extraction fan on a mains circuit is a licensed electrician’s work and is designed nowhere in this project.',
        'Machine state inputs are opto-isolated, so the air-quality node has no electrical connection to any printer or to any printer monitor.',
        'The laser in the particulate sensor is enclosed in the device. It is not opened, and a device with a damaged housing is discarded rather than repaired.'
      ],
      hazard: [
        ['Ultrafine particle and volatile compound exposure in the workshop', 'Extraction and ventilation as the control, a competent occupational hygiene assessment where trends are elevated, and this node used only to show when and where the trends rise.'],
        ['A trend monitor being read as an exposure measurement', 'An explicit statement on every report and every page, a side-by-side comparison reported as a scatter rather than a factor, and no compliance figure anywhere in the output.'],
        ['A dead sensor reading as clean air', 'Per-sensor fault detection, tested by disconnecting each in turn, with a fault state that is visible and audible.'],
        ['Mains work beyond the scope of this academy', 'Dry contact advisory output only; the extraction controller and its mains circuit are named as a licensed electrician’s work and designed nowhere here.'],
        ['Laser exposure from a damaged sensor', 'The sensor housing is never opened and a damaged device is discarded.']
      ],
      calc: ['a3p-dewpoint', 'a3p-energy'],
      ref: ['oskui2015', 'vanderwalt2022', 'kellens2017', 'gu2020', 'hanisch2022'],
      lessons: ['A3P-C04-04', 'A3P-C04-06', 'A3P-C05-05', 'A3P-C09-01']
    });

  /* ---------------------------------------------------------------- accessors */
  G.projects = PROJECTS;
  G.project = function (key) {
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].id === key || PROJECTS[i].slug === key) return PROJECTS[i];
    }
    return null;
  };
  G.projectCount = function () { return PROJECTS.length; };
  G.projectsForLesson = function (id) {
    return PROJECTS.filter(function (p) { return p.lessons.indexOf(id) !== -1; });
  };
  G.projectNote = 'Seven projects, and the list of what is deliberately absent is as much a part ' +
    'of the design as the list of what is present: nothing here prints, nothing here inspects by ' +
    'camera, nothing here is a printer adapter, and nothing here stops a machine. Each of those ' +
    'four would need a printer, training data, a machine to validate against, or a safety case ' +
    'that software cannot provide.';
}());
