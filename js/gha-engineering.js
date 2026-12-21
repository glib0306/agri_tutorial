/* AgroRobot Academy — Greenhouse IIMS Academy: the engineering generator.

   One function turns a project record from data-gha-projects.js into the ten artefacts a build
   needs: a parametric enclosure macro, a netlist, a simulation deck, a portable C++ core with a
   compile check and a host test, ESP32 firmware with its build configuration, a Raspberry Pi
   recording service with its unit and installer, and a bill of materials.

   Everything here is generated from the channel list, so a project cannot have a pin table that
   disagrees with its own sensors. What was actually done to each generated file is stated by
   files() and recorded with hashes in data-gha-builds.js; the short version is that the C++ core
   was compiled and the Python was run, and nothing else was.

   Every formula in the generated core comes from the independent Python reference that was
   written and run before any of these pages, and the expected values in the generated host test
   come from that same reference. The test itself has never been executed.

   Exposes AR.ghaEng = { build, files, sha256, board, roles, version, revision, pins, kinds }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.gha = AR.gha || {});

  var VERSION = '1.0.0';     /* generator version */
  var REV = '0.1.0';         /* revision of the generated designs */

  /* ESP32-WROOM-32 pin budget. The constraints belong to the module, not to a preference:
     34/35/36/39 are input only and have no internal pull-ups, which suits an optocoupler with an
     external pull-up and suits nothing else; 0/2/4/5/12/15 are strapping pins that decide the boot
     mode; ADC2 cannot be read while Wi-Fi is active, which is why every analogue channel in every
     one of these builds goes to an external ADS1115; 6 to 11 are the flash interface. */
  var PINS = {
    sda: 21, scl: 22,
    uartRx: 16, uartTx: 17,                 /* NDIR carbon dioxide module, UART */
    hx711: [[25, 26], [32, 33]],            /* [DT, SCK] pairs for load cell amplifiers */
    din: [14, 13, 27, 34, 35, 36, 39],      /* the last four are input only, external pull-up */
    dout: [23, 19, 18, 33, 32, 5],
    led: 2,
    inputOnly: [34, 35, 36, 39],
    strapping: [0, 2, 4, 5, 12, 15],
    adc2: [0, 2, 4, 12, 13, 14, 15, 25, 26, 27],
    flash: [6, 7, 8, 9, 10, 11]
  };
  var SHT_ADDR = ['0x44', '0x45'];
  var MUX_ADDR = '0x70';
  var ADC_ADDR = ['0x48', '0x49', '0x4A', '0x4B'];

  /* What each channel kind is, electrically and in the record. The reference column says why the
     channel is in the design at all, which is the part a parts list never carries. */
  var KIND = {
    rad: { part: 'Thermopile pyranometer, ISO 9060 class', iface: 'ads1115', quantity: 'global radiation', unit: 'W/m²',
      range: '0 to 1500 W/m²', acc: 'class dependent, with a stated directional and temperature response', cond: 'Microvolt output through an instrumentation amplifier into the external converter',
      ref: 'The radiation sum drives both the irrigation schedule and the screen decision, so it is measured once and shared' },
    tmp: { part: 'SHT35 for air, MLX90614 for leaf, sealed digital probe for substrate', iface: 'i2c', quantity: 'temperature', unit: '°C',
      range: '-40 to 125 °C', acc: '±0.1 to ±0.2 °C for the air part; the infrared part depends on emissivity and field of view', cond: 'I²C; where more than two devices share an address, a TCA9548A multiplexer at ' + MUX_ADDR,
      ref: 'Air, leaf and substrate temperature are three different measurements and the control sequence needs all three' },
    rh: { part: 'SHT35, factory calibrated', iface: 'i2c', quantity: 'relative humidity', unit: '%RH',
      range: '0 to 100 %RH', acc: '±1.5 %RH typical', cond: 'Same device as the air temperature, so both come from one point',
      ref: 'Humidity is never a setpoint here: it is an input to the vapour pressure deficit, which is what the crop responds to' },
    co2: { part: 'NDIR carbon dioxide module', iface: 'uart', quantity: 'carbon dioxide', unit: 'ppm',
      range: '0 to 5000 ppm', acc: 'typically ±(50 ppm + 3 per cent of reading)', cond: 'UART at 9600 baud; automatic baseline correction disabled',
      ref: 'An enriched house never sees outside-air baseline, so automatic correction drifts the reading low' },
    par: { part: 'Quantum sensor, individually calibrated', iface: 'ads1115', quantity: 'photosynthetic photon flux density', unit: 'µmol/m²s',
      range: '0 to 2000 µmol/m²s', acc: 'per-unit calibration certificate', cond: 'A few millivolts at full scale, amplified at the sensor, into the external converter',
      ref: 'A lux meter cannot be converted to this without knowing the spectrum, so the quantum sensor is not optional' },
    wgt: { part: 'Shear-beam load cells through an HX711', iface: 'hx711', quantity: 'mass', unit: 'kg',
      range: '0 to the summed cell capacity', acc: 'assembly calibration against dead weights', cond: '24-bit bridge amplifier at 10 or 80 SPS, cells in one plane',
      ref: 'A weighing gutter measures uptake and drain directly, where a drain tray measures only what escaped' },
    img: { part: 'Fixed RGB camera', iface: 'csi', quantity: 'image', unit: 'frame',
      range: 'fixed geometry', acc: 'a calibration bar of known length measured in every frame', cond: 'Raspberry Pi class computer, not the microcontroller',
      ref: 'An image is an instrument only when the geometry is fixed and the scale is in the frame' },
    mqtt: { part: 'Broker subscription', iface: 'software', quantity: 'published node records', unit: 'messages',
      range: 'whatever the nodes publish', acc: 'the quality flags the node attached, carried through unchanged', cond: 'Local broker, authenticated, on the plant room network',
      ref: 'The server adds no quality it did not receive, and it never silently repairs a flagged reading' },
    modbus: { part: 'RS-485 Modbus RTU master', iface: 'rs485', quantity: 'register values from panel equipment', unit: 'registers',
      range: 'per device register map', acc: 'as the device reports it', cond: 'Two-wire RS-485, biased and terminated once at each end of the segment',
      ref: 'The boiler, the drive and the energy meter already hold the numbers: polling them beats adding sensors' },
    din: { part: 'Isolated digital input', iface: 'gpio', quantity: 'contact state', unit: '0 or 1',
      range: '0 or 1', acc: 'debounced in firmware over a stated window', cond: '24 V field signal through an optocoupler; never a bare contact on a 3.3 V pin',
      ref: 'Limit switches, flow switches and panel healthy contacts are the only proof that a commanded thing moved' },
    'an:wind': { part: 'Cup or ultrasonic anemometer', iface: 'ads1115', quantity: 'wind speed', unit: 'm/s',
      range: '0 to 60 m/s', acc: 'instrument dependent', cond: 'Analogue output into the external converter; mounted clear of the ridge by the standard height',
      ref: 'The vent lockout depends on this one channel, so its failure mode has to close the vents, not open them' },
    'an:vane': { part: 'Wind direction vane', iface: 'ads1115', quantity: 'wind direction', unit: 'degree',
      range: '0 to 360 degrees', acc: 'instrument dependent', cond: 'Potentiometric or analogue output into the external converter',
      ref: 'Which vent is the leeward one is a direction question, and opening the windward vent in a gust tears the film' },
    'an:rain': { part: 'Tipping bucket or optical rain detector', iface: 'ads1115', quantity: 'rainfall state and rate', unit: 'mm',
      range: '0 to 200 mm/h', acc: 'bucket resolution, typically 0.2 mm', cond: 'Heated in frost, levelled, clear of the roof run-off',
      ref: 'Rain closes the vents whatever the temperature says, and a frozen gauge reports a dry night' },
    'an:batt': { part: 'Supply rail divider', iface: 'ads1115', quantity: 'supply voltage', unit: 'V',
      range: '0 to 30 V', acc: 'divider tolerance', cond: 'Resistive divider into the external converter, with the divider referenced to the same ground as the converter',
      ref: 'The channel that predicts the death of a node about a week in advance' },
    'an:pos': { part: 'Vent or screen position feedback', iface: 'ads1115', quantity: 'position', unit: '%',
      range: '0 to 100 per cent', acc: 'linear potentiometer or drive feedback tolerance', cond: 'Analogue feedback from the drive into the external converter',
      ref: 'A commanded position is not a position: a slipped drive or a jammed rack reports open while being shut' },
    'an:fan': { part: 'Aspirator fan tachometer, conditioned to a voltage', iface: 'ads1115', quantity: 'fan speed', unit: 'rev/min',
      range: '0 to 6000 rev/min', acc: 'pulse conditioning dependent', cond: 'Tachometer output conditioned to an analogue level into the external converter',
      ref: 'An aspirated screen with a stopped fan is an unaspirated screen that still reports a number' },
    'an:flow': { part: 'Impeller or magnetic flow meter', iface: 'ads1115', quantity: 'flow rate', unit: 'm³/h',
      range: '0 to 20 m³/h', acc: 'meter dependent, worse at the low end of the range', cond: '4 to 20 mA into a 150 Ω sense resistor at the converter',
      ref: 'The applied volume is the one irrigation number that must be measured rather than inferred from run time' },
    'an:ec': { part: 'Conductivity cell with temperature compensation', iface: 'ads1115', quantity: 'electrical conductivity', unit: 'mS/cm',
      range: '0 to 10 mS/cm', acc: 'cell constant and temperature compensation dependent', cond: 'Transmitter output into the external converter; the cell needs the solution temperature from the same point',
      ref: 'Feed and drain conductivity are two channels, not one, because the difference is the whole measurement' },
    'an:ph': { part: 'Glass pH electrode with a transmitter', iface: 'ads1115', quantity: 'pH', unit: 'pH',
      range: '0 to 14 pH', acc: 'two-point buffer calibration, which drifts from the day it is done', cond: 'High-impedance transmitter close to the electrode; never a long cable from a bare electrode',
      ref: 'A pH electrode is a consumable with a shelf life, and an old one reads plausibly and wrongly' },
    'an:press': { part: 'Pressure transmitter', iface: 'ads1115', quantity: 'pressure', unit: 'bar',
      range: '0 to 6 bar', acc: 'typically 0.5 per cent of span', cond: '4 to 20 mA into a 150 Ω sense resistor at the converter',
      ref: 'Pressure before and after the filter is how a blocking filter announces itself days early' },
    'an:level': { part: 'Submersible or ultrasonic level transmitter', iface: 'ads1115', quantity: 'tank level', unit: 'm',
      range: '0 to 3 m', acc: 'transmitter dependent', cond: '4 to 20 mA into the converter; ultrasonic needs a clear path and a still surface',
      ref: 'A dry pump destroys itself quietly, and the level channel is what stops it starting' },
    'an:drain': { part: 'Drain conductivity and volume station', iface: 'ads1115', quantity: 'drain conductivity', unit: 'mS/cm',
      range: '0 to 15 mS/cm', acc: 'cell dependent', cond: 'Transmitter output into the external converter, on a tray that represents the block',
      ref: 'Drain conductivity against feed conductivity is the salt balance, and it is the earliest warning the root zone gives' },
    'an:moist': { part: 'Substrate water content probe', iface: 'ads1115', quantity: 'volumetric water content', unit: '%',
      range: '0 to 100 per cent', acc: 'needs a substrate-specific calibration, not the factory mineral-soil one', cond: 'Analogue output into the external converter, probe fully inserted with no air gap',
      ref: 'A factory calibration for mineral soil is wrong in rockwool and coir by a wide margin' },
    'an:tens': { part: 'Tensiometer with a pressure transducer', iface: 'ads1115', quantity: 'matric potential', unit: 'kPa',
      range: '0 to -85 kPa', acc: 'transducer dependent; the instrument fails by losing water', cond: 'Analogue output into the external converter, ceramic in firm contact with the substrate',
      ref: 'Water content says how much is there and matric potential says how hard the plant has to pull for it' },
    'an:led': { part: 'Illumination feedback photodiode', iface: 'ads1115', quantity: 'illumination level during capture', unit: 'relative',
      range: '0 to full scale', acc: 'relative, used only to accept or reject a frame', cond: 'Photodiode and amplifier facing the illuminated scene, into the external converter',
      ref: 'A vision frame taken under different light is a different measurement, so the frame is rejected rather than corrected' }
  };

  /* Outputs. Every one of them stops at a coil or a driver input: nothing here switches a motor. */
  var OUTKIND = {
    dout: { part: 'Isolating output driver into a relay or contactor coil', drives: 'a 24 V coil, a pilot relay or a panel input',
      note: 'The motor circuit beyond the coil is the work of the electrician who signs the panel, and it is not designed here.' }
  };

  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
  function kindOf(c) { return String(c[0]); }
  function chOf(p, kind) { return (p.ch || []).filter(function (c) { return kindOf(c) === kind; }); }
  function analogCh(p) {
    return (p.ch || []).filter(function (c) { return kindOf(c).indexOf('an:') === 0; });
  }
  function hasKind(p, kind) { return chOf(p, kind).length > 0; }
  function anyKind(p, list) { return list.some(function (k) { return hasKind(p, k); }); }
  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function slugVar(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }
  function colName(c, seen) {
    var base = slugVar(c[1]), n = base;
    seen = seen || {};
    if (seen[base]) { n = base + '_' + (seen[base] + 1); }
    seen[base] = (seen[base] || 0) + 1;
    return n;
  }

  /* ---------------------------------------------------------------- board plan
     Which controller the build needs, and why. A project with a camera is not an ESP32 project,
     and a project with no channels at all is not an electronics project; saying so here is
     cheaper than discovering it half way through a firmware. */
  function board(p) {
    var cam = hasKind(p, 'img');
    var server = p.kind === 'Software';
    var an = analogCh(p);
    var tmp = chOf(p, 'tmp');
    var rh = chOf(p, 'rh');
    var i2cCount = tmp.length + rh.length;
    var load = chOf(p, 'wgt');
    var din = chOf(p, 'din');
    var co2 = chOf(p, 'co2');
    var bus = chOf(p, 'modbus');
    var sub = chOf(p, 'mqtt');
    var adcs = Math.max(an.length > 0 ? 1 : 0, Math.ceil(an.length / 4));
    var none = (p.ch || []).length === 0 && (p.out || []).length === 0;
    return {
      controller: none ? 'No controller: this build has no channels and no outputs'
        : (server ? 'Local server (x86-64), with an ESP32-WROOM-32 cabinet monitor on USB'
          : (cam ? 'Raspberry Pi class single-board computer' : 'ESP32-WROOM-32')),
      why: none
        ? 'This build is a structure, not an instrument. It declares no sensors and no outputs, so there is no pin table, no netlist and no firmware, and the pages below say so rather than inventing a controller for it. What it does have is geometry, a materials list and a set of acceptance tests.'
        : (server
          ? 'The application, the database and the model service are confined units on one x86-64 machine, so the server itself is not a microcontroller project. The cabinet channels are a separate small matter: a server has no safe way to read a 24 V contact or drive a beacon, so those channels belong to a small ESP32 monitor on a USB cable. The pin table below is that monitor, not the server.'
          : (cam
            ? 'Capturing, storing and measuring a frame needs a filesystem, a camera stack and real memory. An ESP32 cannot hold a usable frame, and a measurement made from a frame it cannot hold is not a measurement.'
            : 'Every channel here is a digital bus, an isolated contact or an analogue signal on an external converter, which fits an ESP32 with margin and keeps the node cheap enough to have one per zone.')),
      adcs: adcs,
      adcAddr: ADC_ADDR.slice(0, Math.max(1, adcs)),
      i2cCount: i2cCount,
      mux: i2cCount > 2,
      hx711: load.length,
      din: din.length,
      co2: co2.length,
      modbus: bus.length,
      subscribe: sub.length,
      dout: (p.out || []).filter(function (o) { return o[0] === 'dout'; }).length,
      analog: an.length,
      camera: cam,
      server: server,
      none: none
    };
  }

  /* ---------------------------------------------------------------- architecture */
  function architecture(p, b) {
    var rows = [];
    if (b.none) {
      rows.push(['Field devices', 'None declared',
        'The project record carries no channels, so every electrical table below is empty by construction rather than by omission.']);
      rows.push(['Geometry', (p.geom || []).length + ' dimensioned decisions',
        'The geometry is the deliverable here, and each row says what the figure is and why it is that figure.']);
      rows.push(['Verification', (p.tests || []).length + ' acceptance tests',
        'A structure is accepted by measurement and load, not by a power-up test.']);
      return rows;
    }
    rows.push(['Field devices', (p.ch || []).length + ' input channels across ' + uniq((p.ch || []).map(kindOf)).length + ' kinds',
      'Each one declared in the project record, which is what generates every table below.']);
    if (b.i2cCount) rows.push(['Temperature and humidity', b.i2cCount + ' device' + (b.i2cCount === 1 ? '' : 's') + ' on I²C' + (b.mux ? ' through a TCA9548A at ' + MUX_ADDR : ' at ' + SHT_ADDR.slice(0, Math.min(2, b.i2cCount)).join(' and ')),
      b.mux ? 'More than two devices cannot share the two addresses the part offers, so the multiplexer is a requirement and not a tidiness.' : 'Within the two addresses the part provides.']);
    if (b.co2) rows.push(['Carbon dioxide', b.co2 + ' NDIR module on UART2 at 9600 baud',
      'A hardware UART, because a software serial port drops frames under load and an NDIR module answers slowly.']);
    if (b.analog) rows.push(['Analogue', b.analog + ' channel' + (b.analog === 1 ? '' : 's') + ' on ' + b.adcs + ' ADS1115 at ' + b.adcAddr.join(', '),
      'ADC2 on the ESP32 is unusable while the radio is active, and ADC1 is not good enough for a pyranometer or a quantum sensor.']);
    if (b.hx711) rows.push(['Weighing', b.hx711 + ' HX711 bridge amplifier' + (b.hx711 === 1 ? '' : 's'),
      'A 24-bit bridge amplifier at the cells, so the millivolt run is short and the long run is digital.']);
    if (b.din) rows.push(['Contacts', b.din + ' isolated digital input' + (b.din === 1 ? '' : 's'),
      'Limit switches and panel healthy contacts are 24 V field signals, and they reach a 3.3 V pin only through an optocoupler.']);
    if (b.dout) rows.push(['Outputs', b.dout + ' driven output' + (b.dout === 1 ? '' : 's') + ' into coils',
      'Every one stops at a coil or a panel input. No motor circuit is designed here.']);
    if (b.modbus) rows.push(['Panel equipment', b.modbus + ' RS-485 Modbus RTU segment',
      'The boiler, the drive and the energy meter already hold their numbers, and polling them is cheaper and more honest than adding sensors beside them.']);
    if (b.subscribe) rows.push(['Node records', 'Subscription to the local broker',
      'The server adds no quality it did not receive and never silently repairs a flagged reading.']);
    if (b.camera) rows.push(['Imaging', 'Fixed camera with a calibration bar in frame',
      'Fixed geometry and a known length in the frame are what separate an instrument from a photograph.']);
    rows.push(['Record', 'One row per sample or per event, with a client-generated identifier',
      'The identifier is what makes a resend after a reconnection idempotent, which is the whole of the offline-first design.']);
    rows.push(['Quality', 'Every channel reports ok, missing, stale, range or uncalibrated',
      'A value with no quality attached gets averaged into somebody’s decision downstream.']);
    rows.push(['Autonomy', 'The sequence and the interlocks run on the node',
      'A greenhouse controller that stops controlling when the network stops is not a controller.']);
    return rows;
  }

  /* ---------------------------------------------------------------- roles */
  function roles(p, b) {
    var out = [];
    (p.ch || []).forEach(function (c) {
      var k = KIND[kindOf(c)];
      out.push([c[1], kindOf(c), k ? k.part : '—', k ? k.quantity : '—', k ? k.unit : '—', c[2]]);
    });
    (p.out || []).forEach(function (o) {
      var k = OUTKIND[o[0]];
      out.push([o[1], o[0], k ? k.part : '—', 'output', '—', o[2]]);
    });
    return out;
  }

  /* ---------------------------------------------------------------- CAD
     Two macros, chosen by what the project actually is: a parametric tunnel frame for the
     structure build, a parametric field enclosure for everything else. Both are Python, both are
     valid Python, and neither has ever been opened, because FreeCAD is not installed on the
     machine that generated them. */
  function cadKind(p) { return (p.ch || []).length === 0 ? 'frame' : 'enclosure'; }

  function cadParts(p, b) {
    if (cadKind(p) === 'frame') {
      return [
        ['Hoop', 'Galvanised tube, bent to a constant radius', 'A constant radius is what lets one jig make every hoop and one cover pattern fit them all'],
        ['Ridge purlin', 'Continuous along the ridge, spliced over a hoop', 'A splice between hoops is a hinge, and a hinge is where the frame folds in a gust'],
        ['Side purlins', 'Two per side, bolted at every hoop', 'They carry the cover load into the hoops and stop the hoops twisting'],
        ['Ground post', 'Driven or concreted, to the depth the uplift case needs', 'The uplift case governs a film house, not the downward load'],
        ['Base rail', 'Along each side at 400 mm, cover fixed to it', 'The cover has to be clamped to something straight or it flogs'],
        ['Gable frame', 'Posts and door opening at each end', 'The gable is the surface that takes the full wind pressure, so it is framed and not just covered'],
        ['Cover film clamp', 'Spring and channel along every fixed edge', 'A clamped edge releases evenly; a stapled edge tears from the first hole'],
        ['Door', 'Hinged, opening outwards, latched both sides', 'An inward door in a wind pressure case is a door that will not open']
      ];
    }
    var rows = [
      ['Enclosure body', 'Polycarbonate, IP65 as a minimum, IP66 where the house is washed down', 'Holds the controller, the isolation board and the terminal rail'],
      ['Lid with gasket', 'Captive screws, continuous gasket', 'A lid with four loose screws loses one at the first service'],
      ['DIN rail', '35 mm, horizontal', 'Everything that can mount on rail does, so a field replacement is a clip rather than a drill'],
      ['Gland plate', 'Bottom face only, glands pointing down', 'Water runs down a cable and sits on an upward-facing gland'],
      ['Breather plug', 'Gore-type vent, one per enclosure', 'Condensation inside a sealed box is what kills greenhouse electronics, and a greenhouse is a condensing environment by design'],
      ['Desiccant pocket', 'Serviceable, with a replacement date on the label', 'A desiccant nobody replaces is a decoration']
    ];
    if (b.i2cCount) rows.push(['Aspirated screen', 'Drawn-draught shield at crop height, fan exhausting away from the element', 'A blown aspirator warms the air with its own motor before the element sees it']);
    if (b.hx711) rows.push(['Amplifier sub-enclosure', 'Small sealed box at the cells', 'Keeps the millivolt run short so the long run can be digital']);
    if (b.camera) rows.push(['Optical window', 'Heated, anti-reflective, replaceable', 'A fogged window gives plausible wrong measurements, which is worse than giving none']);
    if (b.analog) rows.push(['Screened gland set', 'EMC glands for screened field cable, screen bonded at one end only', 'A screen bonded at both ends in a house with a drive in it becomes an aerial between two earths']);
    return rows;
  }

  function freecad(p, b) {
    if (cadKind(p) === 'frame') return freecadFrame(p, b);
    return freecadBox(p, b);
  }

  function freecadFrame(p, b) {
    var params = [
      ['span', 8.0, 'm', 'Clear span between the ground posts'],
      ['bay', 3.0, 'm', 'Hoop spacing along the length'],
      ['bays', 10, '—', 'Number of bays, so the length is bay times bays'],
      ['side_h', 0.0, 'm', 'Straight side height before the arch begins; zero for the pure semicircle of the reference tunnel'],
      ['tube_od', 32.0, 'mm', 'Hoop tube outside diameter'],
      ['tube_wall', 1.5, 'mm', 'Hoop tube wall thickness'],
      ['purlins', 5, '—', 'Purlin runs: one ridge and two per side'],
      ['post_depth', 0.8, 'm', 'Ground post embedment, set by the uplift case and not by habit']
    ];
    var L = [];
    L.push('# ' + p.id + '-MEC-000.FCMacro — ' + p.name + ' frame');
    L.push('# Generated by AgroRobot Academy, Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('#');
    L.push('# This macro has never been opened. FreeCAD is not installed on the machine that');
    L.push('# generated it, so no solid has ever been produced from these lines, no interference');
    L.push('# has been checked and no member has been sized. It was checked as Python only.');
    L.push('#');
    L.push('# It draws geometry. It performs no structural analysis whatsoever: the loads are in');
    L.push('# the calculators and the design itself belongs to an engineer who signs it.');
    L.push('');
    L.push('import math');
    L.push('import FreeCAD as App');
    L.push('import Part');
    L.push('from FreeCAD import Vector');
    L.push('');
    L.push('# ---- parameters ----------------------------------------------------------');
    params.forEach(function (r) {
      if (typeof r[1] === 'number') L.push(pad(r[0] + ' = ' + r[1], 24) + '# ' + r[3] + ' (' + r[2] + ')');
    });
    L.push('');
    L.push('DOC_NAME = "' + p.id + '_frame"');
    L.push('MM = 1000.0                # FreeCAD works in millimetres; the parameters are in metres');
    L.push('');
    L.push('');
    L.push('def arch_radius():');
    L.push('    """Radius of a semicircular arch over the span. One radius, one bending jig."""');
    L.push('    return span / 2.0');
    L.push('');
    L.push('');
    L.push('def cover_width():');
    L.push('    """Developed width of the cover: two straight sides plus the arc over the top."""');
    L.push('    return 2.0 * side_h + math.pi * arch_radius()');
    L.push('');
    L.push('');
    L.push('def cover_area():');
    L.push('    """Curved area plus two semicircular gables, square metres.');
    L.push('');
    L.push('    At side_h = 0 and span = 8 m over a 30 m length this is 427.256601 m2,');
    L.push('    which is the figure the project drawings and the calculators use.');
    L.push('    """');
    L.push('    r = arch_radius()');
    L.push('    curved = cover_width() * bay * bays');
    L.push('    gables = math.pi * r * r          # two semicircles make one circle');
    L.push('    return curved + gables');
    L.push('');
    L.push('');
    L.push('def make_hoop(y):');
    L.push('    """One hoop: two straight legs and a semicircular arch, swept as a tube."""');
    L.push('    r = arch_radius()');
    L.push('    pts = []');
    L.push('    pts.append(Vector(0.0, y * MM, 0.0))');
    L.push('    pts.append(Vector(0.0, y * MM, side_h * MM))');
    L.push('    steps = 24');
    L.push('    for i in range(steps + 1):');
    L.push('        a = math.pi * i / steps');
    L.push('        x = r * MM - r * MM * math.cos(a)');
    L.push('        z = side_h * MM + r * MM * math.sin(a)');
    L.push('        pts.append(Vector(x, y * MM, z))');
    L.push('    pts.append(Vector(span * MM, y * MM, 0.0))');
    L.push('    path = Part.makePolygon(pts)');
    L.push('    profile = Part.Wire(Part.makeCircle(tube_od / 2.0, pts[0], Vector(0, 1, 0)))');
    L.push('    return Part.Wire(path.Edges), profile');
    L.push('');
    L.push('');
    L.push('def make_purlin(x_frac, z):');
    L.push('    """A purlin run along the whole length at one position on the arch."""');
    L.push('    return Part.makeCylinder(tube_od / 2.0, bay * bays * MM,');
    L.push('                             Vector(x_frac * span * MM, 0.0, z * MM),');
    L.push('                             Vector(0, 1, 0))');
    L.push('');
    L.push('');
    L.push('def build():');
    L.push('    doc = App.newDocument(DOC_NAME)');
    L.push('    for i in range(bays + 1):');
    L.push('        path, profile = make_hoop(i * bay)');
    L.push('        Part.show(path, "hoop_%02d" % i)');
    L.push('    Part.show(make_purlin(0.5, side_h + arch_radius()), "purlin_ridge")');
    L.push('    Part.show(make_purlin(0.15, side_h + arch_radius() * 0.6), "purlin_left_upper")');
    L.push('    Part.show(make_purlin(0.85, side_h + arch_radius() * 0.6), "purlin_right_upper")');
    L.push('    Part.show(make_purlin(0.02, side_h * 0.6), "purlin_left_lower")');
    L.push('    Part.show(make_purlin(0.98, side_h * 0.6), "purlin_right_lower")');
    L.push('    doc.recompute()');
    L.push('    App.Console.PrintMessage(');
    L.push('        "' + p.id + ': %.1f m span, %d bays of %.1f m, cover %.3f m2\\n"');
    L.push('        % (span, bays, bay, cover_area()))');
    L.push('    App.Console.PrintWarning(');
    L.push('        "Geometry only. No load case has been applied to any member here.\\n")');
    L.push('    return doc');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    build()');
    L.push('');
    return { src: L.join('\n'), params: params };
  }

  function freecadBox(p, b) {
    var w = b.camera ? 260 : (b.hx711 ? 250 : (b.analog > 8 ? 300 : 200));
    var h = b.camera ? 200 : (b.analog > 8 ? 250 : 150);
    var d = b.camera ? 140 : (b.analog > 8 ? 150 : 100);
    var glands = Math.max(3, Math.ceil(((p.ch || []).length + (p.out || []).length) / 3) + 1);
    var params = [
      ['body_w', w, 'mm', 'Internal width; set by the DIN rail length the build needs'],
      ['body_h', h, 'mm', 'Internal height'],
      ['body_d', d, 'mm', 'Internal depth; the isolation board and the terminal rail stack'],
      ['wall', 3.0, 'mm', 'Polycarbonate wall thickness'],
      ['lid_lip', 4.0, 'mm', 'Gasket groove depth'],
      ['rail_len', w - 30, 'mm', 'DIN rail cut length'],
      ['gland_n', glands, '—', 'Gland count, one per three field channels plus the supply'],
      ['gland_d', 16.0, 'mm', 'M16 gland hole diameter'],
      ['vent_d', 12.0, 'mm', 'Breather plug hole'],
      ['ip', b.server ? 'IP20 cabinet' : 'IP65', '—', b.server ? 'Indoor lockable cabinet in the plant room, not a field enclosure' : 'Field enclosure in a condensing environment']
    ];
    var L = [];
    L.push('# ' + p.id + '-MEC-000.FCMacro — ' + p.name + ' enclosure');
    L.push('# Generated by AgroRobot Academy, Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('#');
    L.push('# This macro has never been opened. FreeCAD is not installed on the machine that');
    L.push('# generated it, so no solid has ever been produced from these lines and no fit,');
    L.push('# interference or manufacturability has been checked. It was checked as Python only.');
    L.push('#');
    L.push('# Edit the parameters, run the macro in FreeCAD, and read what it makes before cutting.');
    L.push('');
    L.push('import FreeCAD as App');
    L.push('import Part');
    L.push('from FreeCAD import Vector');
    L.push('');
    L.push('# ---- parameters ----------------------------------------------------------');
    params.forEach(function (r) {
      if (typeof r[1] === 'number') L.push(pad(r[0] + ' = ' + r[1], 28) + '# ' + r[3] + ' (' + r[2] + ')');
    });
    L.push('');
    L.push('DOC_NAME = "' + p.id + '_enclosure"');
    L.push('');
    L.push('');
    L.push('def make_body():');
    L.push('    """Outer shell, hollowed to the wall thickness, lid face open."""');
    L.push('    outer = Part.makeBox(body_w + 2 * wall, body_d + 2 * wall, body_h + 2 * wall)');
    L.push('    inner = Part.makeBox(body_w, body_d, body_h, Vector(wall, wall, wall))');
    L.push('    shell = outer.cut(inner)');
    L.push('    opening = Part.makeBox(body_w, body_d, wall * 2, Vector(wall, wall, body_h))');
    L.push('    return shell.cut(opening)');
    L.push('');
    L.push('');
    L.push('def make_glands():');
    L.push('    """Cable glands, bottom face only. An upward-facing gland collects water."""');
    L.push('    holes = []');
    L.push('    span = body_w / float(gland_n + 1)');
    L.push('    for i in range(gland_n):');
    L.push('        x = wall + span * (i + 1)');
    L.push('        cyl = Part.makeCylinder(gland_d / 2.0, wall * 3,');
    L.push('                                Vector(x, body_d / 2.0 + wall, -wall),');
    L.push('                                Vector(0, 0, 1))');
    L.push('        holes.append(cyl)');
    L.push('    return holes');
    L.push('');
    L.push('');
    L.push('def make_vent():');
    L.push('    """One breather plug. In a greenhouse the box breathes or it fills with water."""');
    L.push('    return Part.makeCylinder(vent_d / 2.0, wall * 3,');
    L.push('                             Vector(body_w + wall - 20, wall * 0.5, body_h / 2.0),');
    L.push('                             Vector(0, 1, 0))');
    L.push('');
    L.push('');
    L.push('def make_rail():');
    L.push('    """35 mm DIN rail, represented as its envelope rather than its profile."""');
    L.push('    return Part.makeBox(rail_len, 15.0, 7.5,');
    L.push('                        Vector(wall + 15, wall + 10, wall + 10))');
    L.push('');
    L.push('');
    L.push('def build():');
    L.push('    doc = App.newDocument(DOC_NAME)');
    L.push('    body = make_body()');
    L.push('    for h in make_glands():');
    L.push('        body = body.cut(h)');
    L.push('    body = body.cut(make_vent())');
    L.push('    Part.show(body, "body")');
    L.push('    Part.show(make_rail(), "din_rail")');
    L.push('    doc.recompute()');
    L.push('    App.Console.PrintMessage(');
    L.push('        "' + p.id + ': body %dx%dx%d mm internal, %d glands\\n"');
    L.push('        % (body_w, body_d, body_h, gland_n))');
    L.push('    App.Console.PrintWarning(');
    L.push('        "This macro has never been opened before. Check every dimension.\\n")');
    L.push('    return doc');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    build()');
    L.push('');
    return { src: L.join('\n'), params: params };
  }

  /* ---------------------------------------------------------------- netlist
     A KiCad-format netlist built from the channel list. Never imported, no footprint checked to
     exist in any library, no electrical rule check run. It is checked here for balanced
     parentheses only, and that check is in the build record. */
  function netlist(p, b) {
    var comps = [], nets = [], refN = { U: 0, J: 0, R: 0, C: 0, D: 0, K: 0 };
    function ref(pfx) { refN[pfx] = (refN[pfx] || 0) + 1; return pfx + refN[pfx]; }
    function comp(r, value, fp, note) { comps.push({ ref: r, value: value, fp: fp, note: note }); return r; }
    function net(name, nodes, note) { nets.push({ name: name, nodes: nodes, note: note }); }
    /* A pin tied to a rail belongs to that rail's net. An earlier revision of this generator
       gave such a pin a net of its own and listed the rail itself as the other node, which
       emitted (node (ref "GND") (pin "1")) into the file: a node naming a component that is
       not in the component list. A netlist-balance check added to the test page found it.
       Joining the existing net is what the schematic actually means. */
    function joinNet(name, node, why) {
      for (var i = 0; i < nets.length; i++) {
        if (nets[i].name === name) {
          nets[i].nodes.push(node);
          if (why) nets[i].note += '; ' + why;
          return;
        }
      }
      net(name, [node], why || '');
    }

    if (b.none) {
      var L0 = [];
      L0.push('(export (version D)');
      L0.push('  (design');
      L0.push('    (source "' + p.id + ' ' + p.name + '")');
      L0.push('    (date "no netlist: this build declares no channels and no outputs")');
      L0.push('    (tool "AgroRobot Academy Greenhouse IIMS generator ' + VERSION + ' rev ' + REV + '")');
      L0.push('    (comment (number "1") (value "This project is a structure. It has no sensors, no outputs and no controller.")))');
      L0.push('  (components)');
      L0.push('  (nets)');
      L0.push(')');
      return { src: L0.join('\n'), comps: comps, nets: nets };
    }

    var mcu = comp(ref('U'), b.camera ? 'Raspberry Pi 40-pin header' : 'ESP32-WROOM-32',
      b.camera ? 'Connector:Raspberry_Pi_2_3' : 'RF_Module:ESP32-WROOM-32',
      b.server ? 'The cabinet monitor, on a USB cable to the server' : 'The controller');
    var pwr = comp(ref('J'), '24V supply in', 'TerminalBlock:TerminalBlock_bornier-2', 'Extra-low voltage from a supply an electrician installed');
    var reg = comp(ref('U'), '24V to 5V buck', 'Converter_DCDC:Converter_DCDC_XP-Power', 'Field voltage to logic voltage');
    net('GND', [pwr + '-2', reg + '-2', mcu + '-GND'], 'One ground, star point at the regulator');
    net('+24V', [pwr + '-1', reg + '-1'], 'Field supply rail');
    net('+5V', [reg + '-3'], 'Logic supply');
    net('+3V3', [mcu + '-3V3'], 'Sensor supply, from the module regulator');

    var needI2c = b.i2cCount > 0 || b.analog > 0;
    if (needI2c) {
      var rp1 = comp(ref('R'), '4k7', 'Resistor_SMD:R_0805_2012Metric', 'SDA pull-up');
      var rp2 = comp(ref('R'), '4k7', 'Resistor_SMD:R_0805_2012Metric', 'SCL pull-up');
      net('SDA', [mcu + '-IO' + PINS.sda, rp1 + '-1'], 'I²C data, GPIO' + PINS.sda);
      net('SCL', [mcu + '-IO' + PINS.scl, rp2 + '-1'], 'I²C clock, GPIO' + PINS.scl);
    }

    /* Temperature and humidity devices, with a multiplexer beyond two addresses */
    var i2cCh = (p.ch || []).filter(function (c) { return kindOf(c) === 'tmp' || kindOf(c) === 'rh'; });
    if (i2cCh.length) {
      if (b.mux) {
        var mux = comp(ref('U'), 'TCA9548A', 'Package_SO:TSSOP-24_4.4x7.8mm_P0.65mm', 'Multiplexer at ' + MUX_ADDR + '; more devices than the two addresses the parts offer');
        joinNet('GND', mux + '-A0', 'A0 strapped low, which puts the multiplexer at ' + MUX_ADDR);
        i2cCh.forEach(function (c, i) {
          var u = comp(ref('U'), kindOf(c) === 'rh' ? 'SHT35' : (/leaf/i.test(c[1]) ? 'MLX90614' : 'SHT35'),
            kindOf(c) === 'rh' ? 'Sensor:SHT3x' : 'Sensor:SHT3x', c[1]);
          net('I2C' + (i + 1) + '_SDA', [mux + '-SD' + i, u + '-SDA'], c[1] + ' on multiplexer channel ' + i);
          net('I2C' + (i + 1) + '_SCL', [mux + '-SC' + i, u + '-SCL'], c[1] + ' clock');
        });
      } else {
        i2cCh.forEach(function (c, i) {
          var u2 = comp(ref('U'), /leaf/i.test(c[1]) ? 'MLX90614' : 'SHT35', 'Sensor:SHT3x', c[1] + ' at ' + SHT_ADDR[Math.min(i, 1)]);
          net('SDA', [u2 + '-SDA'], c[1] + ' at ' + SHT_ADDR[Math.min(i, 1)]);
        });
      }
    }

    /* External converters for every analogue channel */
    var an = analogCh(p);
    if (an.length) {
      for (var a = 0; a < b.adcs; a++) {
        var adc = comp(ref('U'), 'ADS1115', 'Package_SO:MSOP-10_3x3mm_P0.5mm', 'External converter at ' + b.adcAddr[a] + '; ADC2 is unusable with the radio active');
        an.slice(a * 4, a * 4 + 4).forEach(function (c, i) {
          var j = comp(ref('J'), c[1], 'TerminalBlock:TerminalBlock_bornier-2', c[2]);
          var hot = /press|flow|level/i.test(c[1]);
          if (hot) {
            var rs = comp(ref('R'), '150R 0.1%', 'Resistor_SMD:R_1206_3216Metric', 'Sense resistor: 4 to 20 mA becomes 0.6 to 3.0 V');
            net('AIN' + (a * 4 + i), [adc + '-AIN' + i, rs + '-1', j + '-1'], c[1] + ' as a current loop across the sense resistor');
          } else {
            net('AIN' + (a * 4 + i), [adc + '-AIN' + i, j + '-1'], c[1] + ' into converter ' + b.adcAddr[a] + ' channel ' + i);
          }
        });
      }
    }

    /* Carbon dioxide module on a hardware UART */
    chOf(p, 'co2').forEach(function (c) {
      var j2 = comp(ref('J'), c[1], 'TerminalBlock:TerminalBlock_bornier-4', c[2]);
      net('CO2_RX', [mcu + '-IO' + PINS.uartRx, j2 + '-1'], c[1] + ' into GPIO' + PINS.uartRx + ' (hardware UART)');
      net('CO2_TX', [mcu + '-IO' + PINS.uartTx, j2 + '-2'], 'Controller to the module on GPIO' + PINS.uartTx);
      joinNet('+5V', j2 + '-3', 'the CO2 module supply, which is on 5 V and not 3V3 because of the lamp current');
    });

    /* Weighing gutters */
    chOf(p, 'wgt').forEach(function (c, i) {
      var hx = comp(ref('U'), 'HX711', 'Package_SO:SOIC-16_3.9x9.9mm_P1.27mm', '24-bit bridge amplifier for ' + c[1]);
      var jb = comp(ref('J'), 'Load cell summing box', 'TerminalBlock:TerminalBlock_bornier-6', c[2]);
      net('BRIDGE' + (i + 1) + '_EXC', [hx + '-E+', jb + '-1'], 'Bridge excitation');
      net('BRIDGE' + (i + 1) + '_SIG', [hx + '-A+', jb + '-3'], 'Millivolt signal; keep this run short and screened');
      if (PINS.hx711[i]) {
        net('HX' + (i + 1) + '_DT', [mcu + '-IO' + PINS.hx711[i][0], hx + '-DOUT'], 'Data on GPIO' + PINS.hx711[i][0]);
        net('HX' + (i + 1) + '_SCK', [mcu + '-IO' + PINS.hx711[i][1], hx + '-PD_SCK'], 'Clock on GPIO' + PINS.hx711[i][1]);
      }
    });

    /* RS-485 segment to panel equipment */
    chOf(p, 'modbus').forEach(function (c) {
      var tx = comp(ref('U'), 'RS-485 transceiver, isolated', 'Package_SO:SOIC-16W_7.5x10.3mm_P1.27mm', c[2]);
      var jr = comp(ref('J'), c[1], 'TerminalBlock:TerminalBlock_bornier-3', 'Two-wire RS-485 plus a reference conductor');
      var rt = comp(ref('R'), '120R', 'Resistor_SMD:R_1206_3216Metric', 'Termination, fitted at each end of the segment and nowhere else');
      net('RS485_A', [tx + '-A', jr + '-1', rt + '-1'], 'Bus A');
      net('RS485_B', [tx + '-B', jr + '-2', rt + '-2'], 'Bus B');
      net('RS485_REF', [jr + '-3'], 'Signal reference; a two-wire bus with no reference works until it does not');
    });

    /* Digital inputs */
    chOf(p, 'din').forEach(function (c, i) {
      var jd = comp(ref('J'), c[1], 'TerminalBlock:TerminalBlock_bornier-2', c[2]);
      var oc2 = comp(ref('U'), 'Optocoupler', 'Package_DIP:DIP-4_W7.62mm', '24 V contact to a 3.3 V pin');
      if (PINS.din[i] !== undefined) net('DIN' + (i + 1), [mcu + '-IO' + PINS.din[i], oc2 + '-4'], c[1] + ' on GPIO' + PINS.din[i]);
      net('DIN' + (i + 1) + '_F', [jd + '-1', oc2 + '-1'], 'Field side of ' + c[1]);
    });

    /* Outputs */
    (p.out || []).forEach(function (o, i) {
      var jo = comp(ref('J'), o[1], 'TerminalBlock:TerminalBlock_bornier-2', o[2]);
      var drv = comp(ref('U'), 'Isolating output driver', 'Package_SO:SOIC-8_3.9x4.9mm_P1.27mm', 'Drives ' + o[1]);
      var fw = comp(ref('D'), 'Flyback diode', 'Diode_SMD:D_SMA', 'A relay coil without one destroys the driver');
      if (PINS.dout[i] !== undefined) net('DOUT' + (i + 1), [mcu + '-IO' + PINS.dout[i], drv + '-IN'], o[1] + ' on GPIO' + PINS.dout[i]);
      net('DOUT' + (i + 1) + '_F', [drv + '-OUT', jo + '-1', fw + '-A'], 'Field side of ' + o[1] + ': a coil, not a motor');
    });

    var L = [];
    L.push('(export (version D)');
    L.push('  (design');
    L.push('    (source "' + p.id + ' ' + p.name + '")');
    L.push('    (date "generated, never imported")');
    L.push('    (tool "AgroRobot Academy Greenhouse IIMS generator ' + VERSION + ' rev ' + REV + '")');
    L.push('    (comment (number "1") (value "Generated from the project channel list. Never imported into KiCad."))');
    L.push('    (comment (number "2") (value "No footprint here has been verified to exist in any library."))');
    L.push('    (comment (number "3") (value "No electrical rule check has been run and no board has been laid out.")))');
    L.push('  (components');
    comps.forEach(function (c) {
      L.push('    (comp (ref "' + c.ref + '")');
      L.push('      (value "' + c.value + '")');
      L.push('      (footprint "' + c.fp + '")');
      L.push('      (fields (field (name "Note") "' + c.note.replace(/"/g, '’') + '")))');
    });
    L.push('  )');
    L.push('  (nets');
    nets.forEach(function (n, i) {
      L.push('    (net (code "' + (i + 1) + '") (name "' + n.name + '")');
      n.nodes.forEach(function (nd) {
        var parts = String(nd).split('-');
        L.push('      (node (ref "' + parts[0] + '") (pin "' + (parts.slice(1).join('-') || '1') + '"))');
      });
      L.push('    )');
    });
    L.push('  )');
    L.push(')');
    return { src: L.join('\n'), comps: comps, nets: nets };
  }

  function pcbRules(p, b) {
    if (b.none) {
      return [['No board', 'This build has no electronics, so there are no layout rules to state',
        'Saying nothing here is better than inventing rules for a board that does not exist']];
    }
    var rows = [
      ['Field and logic separation', 'Keep the 24 V field side and the 3.3 V logic side on opposite sides of the optocouplers, with no copper crossing between them', 'The isolation is only worth having if the layout preserves it'],
      ['Ground', 'One ground plane on the logic side, star point at the regulator', 'Several ground paths through a damp enclosure give a reading that follows the weather'],
      ['Supply decoupling', '100 nF at every integrated circuit supply pin, 10 µF bulk at the regulator', 'Standard practice, left out often enough to be worth stating'],
      ['Creepage at the field terminals', 'At least 3 mm between 24 V terminals and anything else', 'A greenhouse enclosure gets damp inside whatever its rating says'],
      ['Conformal coating', 'Coat the assembled board, masking the connectors and the breather', 'Condensation forms on the coldest surface in the box, and that is the board']
    ];
    if (b.hx711) rows.push(['Bridge signal routing', 'Differential pair, guarded, away from any switching node, as short as the mechanics allow', 'A load cell signal is millivolts; a switching regulator 10 mm away becomes part of the weight']);
    if (b.analog) rows.push(['Converter reference', 'Separate analogue ground return to the converter, joined at the star point only', 'A shared return turns every digital edge into an analogue offset']);
    if (b.modbus) rows.push(['Bus isolation', 'Isolated transceiver with its own supply, termination at the segment ends only', 'A drive in the same panel puts hundreds of volts of common mode on a bus that is not isolated']);
    if (b.co2) rows.push(['Module supply', 'The NDIR lamp current comes from the 5 V rail with its own bulk capacitance', 'The lamp pulses, and a shared 3V3 rail pulses with it']);
    rows.push(['What this is not', 'There is no board. No layout has been produced, no design rule check run and no manufacturer consulted', 'These are the rules a layout would have to meet, written before any layout exists']);
    return rows;
  }

  function wiring(p, b) {
    var rows = [];
    (p.ch || []).forEach(function (c) {
      var k = KIND[kindOf(c)] || {};
      rows.push([c[1], k.iface || '—', k.cond || '—', c[2]]);
    });
    (p.out || []).forEach(function (o) {
      var k = OUTKIND[o[0]] || {};
      rows.push([o[1], o[0], k.drives || '—', k.note || '']);
    });
    return rows;
  }

  /* The pin table is generated, so it cannot disagree with the channel list, and every assignment
     is checked against the constraints of the module before it is emitted. */
  function pinTable(p, b) {
    var rows = [];
    function note(gpio) {
      var n = [];
      if (PINS.inputOnly.indexOf(gpio) >= 0) n.push('input only, no internal pull-up: the optocoupler needs an external one');
      if (PINS.strapping.indexOf(gpio) >= 0) n.push('strapping pin: must not be held at boot');
      if (PINS.adc2.indexOf(gpio) >= 0) n.push('ADC2, unusable with the radio active, so digital use only here');
      if (PINS.flash.indexOf(gpio) >= 0) n.push('FLASH: never use');
      return n.join('; ') || '—';
    }
    if (b.none) {
      return [['—', 'No pins', 'This build declares no channels and no outputs, so it has no controller and no pin assignment',
        'An empty table by construction, not by omission']];
    }
    if (b.i2cCount || b.analog) {
      rows.push(['GPIO' + PINS.sda, 'I²C SDA', 'Shared bus: ' + (b.i2cCount ? b.i2cCount + ' temperature or humidity device' + (b.i2cCount === 1 ? '' : 's') : '') + (b.i2cCount && b.analog ? ' and ' : '') + (b.analog ? b.adcs + ' ADS1115' : ''), note(PINS.sda)]);
      rows.push(['GPIO' + PINS.scl, 'I²C SCL', 'Same bus', note(PINS.scl)]);
    }
    chOf(p, 'co2').forEach(function (c) {
      rows.push(['GPIO' + PINS.uartRx, 'UART RX', c[1] + ': module into the controller', note(PINS.uartRx)]);
      rows.push(['GPIO' + PINS.uartTx, 'UART TX', c[1] + ': controller to module', note(PINS.uartTx)]);
    });
    chOf(p, 'wgt').forEach(function (c, i) {
      if (!PINS.hx711[i]) return;
      rows.push(['GPIO' + PINS.hx711[i][0], 'HX711 DT', c[1] + ' data', note(PINS.hx711[i][0])]);
      rows.push(['GPIO' + PINS.hx711[i][1], 'HX711 SCK', c[1] + ' clock', note(PINS.hx711[i][1])]);
    });
    chOf(p, 'din').forEach(function (c, i) {
      if (PINS.din[i] === undefined) return;
      rows.push(['GPIO' + PINS.din[i], 'Digital input', c[1] + ' through an optocoupler', note(PINS.din[i])]);
    });
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) return;
      rows.push(['GPIO' + PINS.dout[i], 'Digital output', o[1] + ' into a coil', note(PINS.dout[i])]);
    });
    analogCh(p).forEach(function (c, i) {
      rows.push(['ADS1115 ' + b.adcAddr[Math.floor(i / 4)] + ' AIN' + (i % 4), 'External converter', c[1],
        'Not a module pin: every analogue channel is external because ADC2 is unusable with Wi-Fi and ADC1 is not good enough for these sensors']);
    });
    if (b.modbus) rows.push(['UART1 TX and RX with a direction pin', 'RS-485', 'Modbus RTU master to the panel equipment',
      'On the cabinet monitor this is a separate isolated transceiver, not a shared port']);
    if (b.camera) rows.push(['CSI ribbon', 'Camera', 'Fixed camera with the calibration bar in frame',
      'A camera interface, which is one of the reasons this build is not an ESP32 build']);
    rows.push(['GPIO' + PINS.led, 'Status LED', 'Heartbeat; a node showing a steady LED has stopped', note(PINS.led)]);
    return rows;
  }

  /* Every GPIO assigned in a build must be assigned once. The generator checks itself rather than
     trusting the tables above, and the test suite calls this for every project. */
  function pinConflicts(p, b) {
    var used = {}, bad = [];
    function take(gpio, what) {
      if (gpio === undefined) return;
      if (used[gpio]) bad.push('GPIO' + gpio + ' used by both ' + used[gpio] + ' and ' + what);
      else used[gpio] = what;
      if (PINS.flash.indexOf(gpio) >= 0) bad.push('GPIO' + gpio + ' is the flash interface and must never be used (' + what + ')');
    }
    if (b.none) return bad;
    if (b.i2cCount || b.analog) { take(PINS.sda, 'I²C SDA'); take(PINS.scl, 'I²C SCL'); }
    if (b.co2) { take(PINS.uartRx, 'UART RX'); take(PINS.uartTx, 'UART TX'); }
    chOf(p, 'wgt').forEach(function (c, i) {
      if (!PINS.hx711[i]) { bad.push('more weighing channels than HX711 pin pairs'); return; }
      take(PINS.hx711[i][0], 'HX711 DT ' + (i + 1));
      take(PINS.hx711[i][1], 'HX711 SCK ' + (i + 1));
    });
    chOf(p, 'din').forEach(function (c, i) {
      if (PINS.din[i] === undefined) { bad.push('more digital inputs than allocated pins'); return; }
      take(PINS.din[i], 'digital input ' + (i + 1));
    });
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) { bad.push('more outputs than allocated pins'); return; }
      take(PINS.dout[i], 'output ' + (i + 1));
    });
    take(PINS.led, 'status LED');
    return bad;
  }

  /* ---------------------------------------------------------------- simulation
     An ngspice deck for whatever analogue front end the build actually has. Never simulated:
     ngspice is not installed here, and every expected value in the deck was computed by hand from
     the component values, which is an arithmetic claim and not a simulation result. */
  function simKind(p, b) {
    if (b.none) return 'none';
    if (anyKind(p, ['an:press', 'an:flow', 'an:level'])) return 'current loop sense';
    if (anyKind(p, ['rad', 'par'])) return 'millivolt sensor amplifier';
    if (b.hx711) return 'load cell bridge';
    if (b.analog > 1) return 'analogue input conditioning';
    return 'supply divider';
  }

  function spice(p, b) {
    var kind = simKind(p, b);
    var L = [];
    L.push('* ' + p.id + '-SIM-001.cir — ' + p.name);
    L.push('* Generated by the Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('*');
    L.push('* NEVER SIMULATED. ngspice is not installed on the machine that generated this deck.');
    L.push('* Every expected value in the comments was computed by hand from the component values');
    L.push('* and is an arithmetic claim, not a simulation result.');
    L.push('*');

    if (kind === 'none') {
      L.push('* This build has no electronics at all: it declares no channels and no outputs. There');
      L.push('* is nothing to simulate, and the deck below exists only so that the file list is');
      L.push('* complete. It models a resistor.');
      L.push('');
      L.push('V1 a 0 DC 1');
      L.push('R1 a 0 1k');
      L.push('* Expected: 1 mA. This says nothing about the project.');
      L.push('.op');
      L.push('.end');
      return { src: L.join('\n'), kind: kind };
    }

    if (kind === 'current loop sense') {
      L.push('* Two-wire 4 to 20 mA transmitter, sense resistor at the converter, long field run.');
      L.push('* The loop current is the signal, so the cable resistance does not change the reading;');
      L.push('* it only eats into the compliance voltage the transmitter needs.');
      L.push('');
      L.push('V24 sup 0 DC 24');
      L.push('* Field cable: 180 m of 1.5 mm2 copper, out and back.');
      L.push('* R = 2 * 180 * 0.0172 / 1.5 = 4.128 ohm');
      L.push('RCAB sup tx 4.128');
      L.push('* The transmitter as an ideal current sink at mid scale.');
      L.push('ITX tx rtn DC 0.012');
      L.push('RSENSE rtn 0 150');
      L.push('* Expected at the sense resistor:');
      L.push('*   4 mA  -> 0.004 * 150 = 0.600000 V');
      L.push('*   12 mA -> 0.012 * 150 = 1.800000 V');
      L.push('*   20 mA -> 0.020 * 150 = 3.000000 V');
      L.push('* All three sit inside the 4.096 V reference of the converter with headroom, so a');
      L.push('* transmitter driving slightly over range still reads rather than clipping.');
      L.push('* Cable drop at full scale: 0.020 * 4.128 = 0.082560 V, which the transmitter must');
      L.push('* give up out of its compliance. 24 V in, 3.0 V across the sense resistor and 0.083 V');
      L.push('* in the cable leaves about 20.9 V, far above the 10 V a typical transmitter needs.');
      L.push('* A reading below 3.6 mA (0.540 V) or above 21 mA (3.150 V) is a fault, not a value.');
      L.push('.op');
      L.push('.dc ITX 0.0035 0.0215 0.0005');
      L.push('.end');
      return { src: L.join('\n'), kind: kind };
    }

    if (kind === 'millivolt sensor amplifier') {
      L.push('* Pyranometer or quantum sensor: a few millivolts at full scale, amplified at the');
      L.push('* sensor and then carried as a volt-level signal to the converter.');
      L.push('* Quantum sensor sensitivity 5.2 mV per 1000 umol/m2s:');
      L.push('*   150 umol/m2s  -> 0.780 mV');
      L.push('*   1200 umol/m2s -> 6.240 mV');
      L.push('*   2000 umol/m2s -> 10.400 mV');
      L.push('');
      L.push('VSENS in 0 DC 0.00624      ; 1200 umol/m2s on a 5.2 mV/1000 sensor');
      L.push('* Non-inverting gain stage: G = 1 + RF/RG.');
      L.push('RG fb 0 1k');
      L.push('RF out fb 199k             ; G = 1 + 199 = 200');
      L.push('EAMP out 0 in fb 1meg      ; ideal amplifier, open loop gain 1e6');
      L.push('* Expected: 6.24 mV * 200 = 1.248000 V at out.');
      L.push('* At the 2000 umol/m2s end: 10.4 mV * 200 = 2.080000 V, inside the 4.096 V reference.');
      L.push('* Offset is what matters at this gain: a 100 uV amplifier offset becomes 20 mV at the');
      L.push('* converter, which is about 19 umol/m2s of apparent light in the dark. Choose a chopper or');
      L.push('* zero-drift part and measure the dark reading as a calibration step.');
      L.push('CF out fb 100n             ; feedback roll-off, f = 1/(2*pi*199k*100n)');
      L.push('* Corner: 1/(2*pi*199000*100e-9) = 7.997 Hz, far above a 60 s sample and far below');
      L.push('* anything a drive in the house can inject.');
      L.push('.op');
      L.push('.ac dec 20 0.1 1k');
      L.push('.end');
      return { src: L.join('\n'), kind: kind };
    }

    if (kind === 'load cell bridge') {
      L.push('* Weighing gutter: four 350 ohm shear-beam cells in parallel, 2 mV/V output.');
      L.push('* Excitation 5 V, so full scale is 10 mV differential at the summed cell capacity.');
      L.push('');
      L.push('VEXC exc 0 DC 5');
      L.push('RA exc sigp 87.5      ; 350 ohm / 4 cells in parallel');
      L.push('RB sigp 0 87.5');
      L.push('RC exc sign 87.5');
      L.push('RD sign 0 87.5');
      L.push('VSIG sigp sigm 0.005  ; 5 mV = half of the 10 mV full scale');
      L.push('* Expected: 5 mV differential at half the summed capacity, 10 mV at full.');
      L.push('* The HX711 at gain 128 maps +/-20 mV onto the full 24-bit range, so half scale is');
      L.push('* about 0.25 of full code: 5 mV / 20 mV = 0.250000.');
      L.push('');
      L.push('* Cable: 8 m of screened pair at 0.08 ohm/m per conductor.');
      L.push('RCAB1 sigp amp_p 0.64');
      L.push('RCAB2 sign amp_n 0.64');
      L.push('RIN amp_p amp_n 10meg');
      L.push('* Expected: 0.64 ohm against a 10 Mohm input divides the signal by about 1.3e-7,');
      L.push('* which is six orders of magnitude below the 24-bit resolution.');
      L.push('* What does matter in a greenhouse is temperature: the gutter, the cells and the');
      L.push('* substrate all expand, so the zero is taken at a stated temperature and rechecked.');
      L.push('.op');
      L.push('.end');
      return { src: L.join('\n'), kind: kind };
    }

    if (kind === 'analogue input conditioning') {
      L.push('* Analogue input conditioning for the ' + b.analog + ' analogue channel' + (b.analog === 1 ? '' : 's') + ' of this build.');
      L.push('* Each sensor presents 0 to 5 V; the converter has a 4.096 V reference, so every');
      L.push('* channel is divided before it reaches the converter.');
      L.push('');
      L.push('VSENS in 0 DC 5');
      L.push('R1 in mid 10k');
      L.push('R2 mid 0 15k');
      L.push('C1 mid 0 100n        ; anti-alias; R1 in parallel with R2 is 6k');
      L.push('* Expected: 5 * 15k / 25k = 3.000000 V at mid, inside the 4.096 V range with margin.');
      L.push('* Corner: 1/(2*pi*6000*100e-9) = 265.258 Hz, far above a 60 s sample and far below');
      L.push('* any switching noise in the house.');
      L.push('.op');
      L.push('.ac dec 20 1 10k');
      L.push('.end');
      return { src: L.join('\n'), kind: kind };
    }

    L.push('* This build has one analogue channel, the supply rail monitor, so the deck models the');
    L.push('* divider that reads it and nothing else.');
    L.push('');
    L.push('V24 in 0 DC 24');
    L.push('R1 in mid 100k      ; top of the divider');
    L.push('R2 mid 0 10k        ; bottom');
    L.push('* Expected: 24 * 10k / 110k = 2.181818 V at mid, inside the 4.096 V range.');
    L.push('* At 30 V, the top of the stated channel range, it reads 2.727273 V, still inside.');
    L.push('.op');
    L.push('.end');
    return { src: L.join('\n'), kind: kind };
  }

  function simSteps(p, b, kind) {
    if (kind === 'none') {
      return [['Nothing to simulate', 'A 1 mA resistor',
        'This build has no electronics. The deck exists so the file list is complete and it claims nothing about the project.']];
    }
    if (kind === 'current loop sense') {
      return [
        ['Zero scale', '4 mA across 150 Ω is 0.600000 V', 'Computed by hand. Never simulated.'],
        ['Mid scale', '12 mA is 1.800000 V', 'Arithmetic from the same two numbers.'],
        ['Full scale', '20 mA is 3.000000 V', 'Inside the 4.096 V reference with 1.096 V of headroom.'],
        ['Cable drop at full scale', '0.020 A × 4.128 Ω = 0.082560 V', '180 m of 1.5 mm² out and back; it costs compliance, not accuracy.'],
        ['Fault band', 'Below 0.540 V or above 3.150 V', 'A reading outside 3.6 to 21 mA is a wiring fault and is published as a fault, not clamped.']
      ];
    }
    if (kind === 'millivolt sensor amplifier') {
      return [
        ['Operating point', '6.24 mV × 200 = 1.248000 V', 'A 1200 µmol/m²s reading on a 5.2 mV per 1000 sensor. Computed by hand.'],
        ['Full scale', '10.4 mV × 200 = 2.080000 V', 'The 2000 µmol/m²s end of the range, inside the 4.096 V reference.'],
        ['Offset sensitivity', '100 µV of offset becomes 20 mV, or about 19 µmol/m²s', 'Which is why the dark reading is a calibration step and not an assumption.'],
        ['Feedback corner', '1/(2π × 199 kΩ × 100 nF) = 7.997 Hz', 'Arithmetic only. Far above the sample rate, far below any injected noise.']
      ];
    }
    if (kind === 'load cell bridge') {
      return [
        ['Operating point', 'Differential 5 mV at half scale', 'From 2 mV/V at 5 V excitation. Never simulated.'],
        ['Cable loading', 'Signal loss below one part in 10⁶', '0.64 Ω of cable against a 10 MΩ input. Arithmetic, not a simulation.'],
        ['Full scale', '10 mV differential at the summed cell capacity', 'The number the HX711 gain is chosen against.'],
        ['What the deck cannot show', 'Thermal drift of the gutter and the cells', 'The zero is taken at a stated temperature and rechecked, because no circuit model fixes expansion.']
      ];
    }
    if (kind === 'analogue input conditioning') {
      return [
        ['Operating point', 'Divided output 3.000000 V from a 5 V sensor', 'Computed by hand: 5 × 15k / 25k. Never simulated.'],
        ['Anti-alias corner', '265.258 Hz', '1/(2π × 6 kΩ × 100 nF), with 6 kΩ the parallel combination. Arithmetic only.'],
        ['Headroom', '1.096 V below the 4.096 V reference', 'So a sensor that overshoots its range still reads rather than clipping.']
      ];
    }
    return [
      ['Operating point', 'Divider output 2.181818 V at 24 V', 'Computed by hand: 24 × 10k / 110k. Never simulated.'],
      ['Top of range', '2.727273 V at 30 V', 'Still inside the 4.096 V reference, so a high supply reads rather than clips.']
    ];
  }

  /* ---------------------------------------------------------------- C++ core
     The one artefact here that was compiled. Portable, no dynamic allocation, no I/O, so the same
     header is used by the firmware, by the host test and by the generated check translation unit.
     Every formula comes from the independent Python reference that was written and run before
     these pages, and the function that uses it names its source. */
  function core(p, b) {
    var L = [], kind = simKind(p, b);
    var climate = hasKind(p, 'tmp') && (p.out || []).length > 0;
    var water = anyKind(p, ['an:flow', 'an:ec', 'an:press', 'an:level', 'an:drain']);
    var light = anyKind(p, ['rad', 'par']);
    var weigh = b.hx711 > 0;
    var vision = b.camera;
    var bus = b.modbus > 0 || b.subscribe > 0;
    var structure = b.none;

    L.push('/* gha_core.h — portable greenhouse computation and decision core');
    L.push(' * ' + p.id + ' ' + p.name);
    L.push(' * Generated by the AgroRobot Academy Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push(' *');
    L.push(' * Every formula here comes from the independent Python reference written before these');
    L.push(' * pages, and every published source is named at the function that uses it. The core has');
    L.push(' * no I/O, no dynamic allocation and no platform dependency, so the firmware, the host');
    L.push(' * test and the compile check all use this same header.');
    L.push(' *');
    L.push(' * WHAT WAS DONE TO THIS FILE: it was compiled with avr-g++ 7.3.0 at -Wall -Wextra');
    L.push(' * through a generated check translation unit that takes the address of every function.');
    L.push(' * That proves it compiles and that every signature is usable. It does not prove that');
    L.push(' * any value it computes is right; the host test that would prove that has never been');
    L.push(' * run, because there is no host C++ compiler on the machine that generated it.');
    L.push(' */');
    L.push('#ifndef GHA_CORE_H');
    L.push('#define GHA_CORE_H');
    L.push('');
    L.push('#include <math.h>');
    L.push('');
    L.push('/* Quality of a single channel reading. A value with no quality attached gets averaged');
    L.push(' * into somebody else decision, which is the failure this enum exists to prevent. */');
    L.push('enum GhaQuality {');
    L.push('  GHA_OK = 0,       /* converted, in range, fresh, calibration current */');
    L.push('  GHA_MISSING,      /* the channel produced nothing */');
    L.push('  GHA_STALE,        /* older than the agreed interval for that channel */');
    L.push('  GHA_RANGE,        /* outside the stated range of the sensor */');
    L.push('  GHA_UNCAL         /* past its calibration or electrode replacement date */');
    L.push('};');
    L.push('');
    L.push('/* ---------------------------------------------------------------- quality helpers */');
    L.push('');
    L.push('/* A reading outside its stated range is a fault, not a measurement. */');
    L.push('inline GhaQuality gha_range_flag(double v, double lo, double hi) {');
    L.push('  if (!(v == v)) return GHA_MISSING;   /* NaN compares false with itself */');
    L.push('  if (v < lo || v > hi) return GHA_RANGE;');
    L.push('  return GHA_OK;');
    L.push('}');
    L.push('');
    L.push('/* A reading older than its agreed interval must not drive a decision. In a greenhouse');
    L.push(' * the interval is short: a two-minute-old temperature is already describing a different');
    L.push(' * house on a sunny morning. */');
    L.push('inline GhaQuality gha_age_flag(long age_s, long max_age_s) {');
    L.push('  if (age_s < 0) return GHA_MISSING;');
    L.push('  if (age_s > max_age_s) return GHA_STALE;');
    L.push('  return GHA_OK;');
    L.push('}');
    L.push('');
    L.push('/* A pH electrode or a conductivity cell past its calibration reads plausibly and');
    L.push(' * wrongly, which is the worst failure mode an instrument has. */');
    L.push('inline GhaQuality gha_cal_flag(long days_since_cal, long cal_interval_days) {');
    L.push('  if (days_since_cal < 0) return GHA_MISSING;');
    L.push('  if (days_since_cal > cal_interval_days) return GHA_UNCAL;');
    L.push('  return GHA_OK;');
    L.push('}');
    L.push('');
    L.push('/* The worst of two flags, so a channel built from two devices reports the worse one');
    L.push(' * rather than the more convenient one. The enum order is the severity order. */');
    L.push('inline GhaQuality gha_worst(GhaQuality a, GhaQuality bq) {');
    L.push('  return (a == GHA_OK) ? bq : ((bq == GHA_OK) ? a : ((a > bq) ? a : bq));');
    L.push('}');
    L.push('');
    L.push('/* A sensor that has not moved at all across a window is reporting its last value, not');
    L.push(' * the house. Detecting it needs the window span and the resolution of the channel. */');
    L.push('inline bool gha_stuck(double span, double resolution, long samples, long min_samples) {');
    L.push('  if (samples < min_samples) return false;        /* not enough evidence yet */');
    L.push('  if (!(span == span)) return false;');
    L.push('  return span < resolution;');
    L.push('}');
    L.push('');
    L.push('/* ---------------------------------------------------------------- psychrometry */');
    L.push('');
    L.push('/* Saturation vapour pressure over water, kPa.');
    L.push(' *   e_s(T) = 0.61121 * exp((18.678 - T/234.5) * (T / (257.14 + T)))');
    L.push(' * Buck (1981), J. Appl. Meteorol. 20, 1527, equation 4a.');
    L.push(' * Reference values: e_s(24) = 2.984488 kPa, e_s(18) = 2.063909 kPa. */');
    L.push('inline double gha_svp(double t_c) {');
    L.push('  return 0.61121 * exp((18.678 - t_c / 234.5) * (t_c / (257.14 + t_c)));');
    L.push('}');
    L.push('');
    L.push('/* Vapour pressure deficit of the air, kPa: the saturation pressure less what is there.');
    L.push(' * Reference value: 24 C at 70 %RH gives 0.895346 kPa. */');
    L.push('inline double gha_vpd_air(double t_c, double rh_pct) {');
    L.push('  double es = gha_svp(t_c);');
    L.push('  return es * (1.0 - rh_pct / 100.0);');
    L.push('}');
    L.push('');
    L.push('/* Leaf-to-air vapour pressure deficit, kPa. The leaf is assumed saturated inside, so the');
    L.push(' * driving difference is the saturation pressure at leaf temperature less the actual');
    L.push(' * vapour pressure of the air. This is the quantity the crop responds to, and a warm leaf');
    L.push(' * in humid air can be transpiring hard while the air deficit looks safe.');
    L.push(' * Reference value: leaf 26 C, air 24 C at 70 %RH gives 1.273261 kPa. */');
    L.push('inline double gha_vpd_leaf(double t_leaf_c, double t_air_c, double rh_pct) {');
    L.push('  double ea = gha_svp(t_air_c) * rh_pct / 100.0;');
    L.push('  return gha_svp(t_leaf_c) - ea;');
    L.push('}');
    L.push('');
    L.push('/* Dew point, C, by bisection on the saturation curve. Inverting Buck in closed form');
    L.push(' * needs an approximation; bisecting the function that is already here does not, and it');
    L.push(' * is bounded at 60 iterations so it cannot run away on an embedded target.');
    L.push(' * Reference value: 24 C at 70 %RH gives 18.193319 C. */');
    L.push('inline double gha_dewpoint(double t_c, double rh_pct) {');
    L.push('  if (rh_pct <= 0.0) return -60.0;');
    L.push('  double target = gha_svp(t_c) * rh_pct / 100.0;');
    L.push('  double lo = -60.0, hi = t_c, mid = t_c;');
    L.push('  for (int i = 0; i < 60; ++i) {');
    L.push('    mid = 0.5 * (lo + hi);');
    L.push('    if (gha_svp(mid) < target) lo = mid; else hi = mid;');
    L.push('  }');
    L.push('  return mid;');
    L.push('}');
    L.push('');
    L.push('/* Absolute humidity, grams of water per cubic metre of air, from the ideal gas law');
    L.push(' * for water vapour:');
    L.push(' *   AH = 1000 * e / (Rv * T)   with e in Pa and Rv = 461.5 J/kgK');
    L.push(' * Rv is the specific gas constant for water vapour, and 461.5 is the conventional');
    L.push(' * value; the same figure is used by the calculators, so the two agree.');
    L.push(' * Reference value: 24 C at 70 %RH gives 15.234225 g/m3. */');
    L.push('inline double gha_abs_humidity(double t_c, double rh_pct) {');
    L.push('  double e_pa = gha_svp(t_c) * 1000.0 * rh_pct / 100.0;');
    L.push('  return 1000.0 * e_pa / (461.5 * (t_c + 273.15));');
    L.push('}');
    L.push('');
    L.push('/* Humidity deficit in grams per cubic metre: how much more water this air could hold.');
    L.push(' * The quantity a grower uses to decide whether a screen can stay shut. */');
    L.push('inline double gha_humidity_deficit(double t_c, double rh_pct) {');
    L.push('  return gha_abs_humidity(t_c, 100.0) - gha_abs_humidity(t_c, rh_pct);');
    L.push('}');
    L.push('');

    if (climate || structure) {
      L.push('/* ---------------------------------------------------------------- heat and air */');
      L.push('');
      L.push('/* Steady-state transmission loss through the cover, watts.');
      L.push(' *   Q = U * A * dT');
      L.push(' * Transmission only: infiltration, soil exchange and the latent load are separate');
      L.push(' * terms and are not in this figure.');
      L.push(' * Reference value: U 7.0, A 427.3 m2, dT 20 K gives 59822 W. */');
      L.push('inline double gha_heat_loss(double u, double area_m2, double dt_k) {');
      L.push('  return u * area_m2 * dt_k;');
      L.push('}');
      L.push('');
      L.push('/* Buoyancy-driven ventilation through an opening, cubic metres per second.');
      L.push(' *   Q = Cd * A * sqrt(g * h * dT / T)   with T taken as 298.15 K');
      L.push(' * The stack term alone, with no wind, which is the still-air floor rather than the');
      L.push(' * usual case. Reference value: Cd 0.6, A 20 m2, h 2 m, dT 6 K gives 7.539018 m3/s. */');
      L.push('inline double gha_vent_rate(double cd, double area_m2, double height_m, double dt_k) {');
      L.push('  if (dt_k <= 0.0) return 0.0;');
      L.push('  return cd * area_m2 * sqrt(9.80665 * height_m * dt_k / 298.15);');
      L.push('}');
      L.push('');
      L.push('/* Air changes per hour from a volume flow and a house volume. */');
      L.push('inline double gha_air_changes(double q_m3_s, double volume_m3) {');
      L.push('  if (volume_m3 <= 0.0) return 0.0;');
      L.push('  return q_m3_s * 3600.0 / volume_m3;');
      L.push('}');
      L.push('');
      L.push('/* Air temperature leaving an evaporative pad, C.');
      L.push(' *   T_out = T_db - efficiency * (T_db - T_wb)');
      L.push(' * No pad can go below the wet bulb, whatever is spent on it.');
      L.push(' * Reference value: 38 C dry, 22 C wet, 80 per cent gives 25.2 C. */');
      L.push('inline double gha_pad_outlet(double tdb_c, double twb_c, double eff_pct) {');
      L.push('  return tdb_c - (eff_pct / 100.0) * (tdb_c - twb_c);');
      L.push('}');
      L.push('');
    }

    if (light) {
      L.push('/* ---------------------------------------------------------------- light */');
      L.push('');
      L.push('/* Daily light integral, mol/m2day, from an average photon flux density and a span.');
      L.push(' *   DLI = PPFD * hours * 3600 / 1e6');
      L.push(' * Reference value: 180 umol/m2s for 10 h gives 6.48 mol/m2day. */');
      L.push('inline double gha_dli(double ppfd, double hours) {');
      L.push('  return ppfd * hours * 3600.0 / 1.0e6;');
      L.push('}');
      L.push('');
      L.push('/* Accumulate a photon flux reading into a running daily integral. The interval is the');
      L.push(' * time since the previous sample, so a missed sample does not silently become zero');
      L.push(' * light; the caller passes the real interval and the sum stays honest. */');
      L.push('inline double gha_dli_accumulate(double sum_mol, double ppfd, double interval_s) {');
      L.push('  if (!(ppfd == ppfd) || interval_s <= 0.0) return sum_mol;');
      L.push('  return sum_mol + ppfd * interval_s / 1.0e6;');
      L.push('}');
      L.push('');
      L.push('/* Radiation sum in joules per square metre, the quantity an irrigation schedule');
      L.push(' * integrates. One watt per square metre for one second is one joule per square metre,');
      L.push(' * so this is a sum and not a conversion. */');
      L.push('inline double gha_rad_accumulate(double sum_j, double w_m2, double interval_s) {');
      L.push('  if (!(w_m2 == w_m2) || interval_s <= 0.0) return sum_j;');
      L.push('  return sum_j + w_m2 * interval_s;');
      L.push('}');
      L.push('');
      L.push('/* Transpiration depth from radiation, mm/day.');
      L.push(' *   depth = f * tau * Rg / 2.45   with Rg in MJ/m2day');
      L.push(' * 2.45 MJ/kg is the latent heat of vaporisation near 20 C, and one kilogram of water');
      L.push(' * per square metre is one millimetre.');
      L.push(' * Reference value: Rg 18, tau 0.65, f 0.70 gives 3.342857 mm/day. */');
      L.push('inline double gha_et_radiation(double rg_mj, double tau, double f) {');
      L.push('  return f * tau * rg_mj / 2.45;');
      L.push('}');
      L.push('');
    }

    if (water) {
      L.push('/* ---------------------------------------------------------------- water and feed */');
      L.push('');
      L.push('/* Irrigation run time in minutes for a volume per plant at an emitter flow rate. */');
      L.push('inline double gha_run_minutes(double volume_l, double flow_l_h) {');
      L.push('  if (flow_l_h <= 0.0) return 0.0;');
      L.push('  return volume_l / flow_l_h * 60.0;');
      L.push('}');
      L.push('');
      L.push('/* Leaching fraction: drained over applied. Reference value: 1.0 of 4.0 gives 0.25. */');
      L.push('inline double gha_leach_fraction(double applied_l, double drained_l) {');
      L.push('  if (applied_l <= 0.0) return 0.0;');
      L.push('  return drained_l / applied_l;');
      L.push('}');
      L.push('');
      L.push('/* Conductivity referred to 25 C by linear compensation.');
      L.push(' *   EC25 = EC / (1 + alpha * (T - 25))');
      L.push(' * Two per cent per kelvin is the usual default for a dilute salt solution and it is an');
      L.push(' * approximation. A meter that compensates internally must not be compensated twice.');
      L.push(' * Reference value: 1.9 mS/cm at 14 C with alpha 2 per cent gives 2.435897 mS/cm. */');
      L.push('inline double gha_ec25(double ec, double t_c, double alpha_pct_per_k) {');
      L.push('  double f = 1.0 + (alpha_pct_per_k / 100.0) * (t_c - 25.0);');
      L.push('  if (f == 0.0) return ec;');
      L.push('  return ec / f;');
      L.push('}');
      L.push('');
      L.push('/* Emitter discharge against pressure head: q = k * h^x. The exponent is the emitter');
      L.push(' * type, near 0.5 for an orifice and near 0 for a pressure-compensating one.');
      L.push(' * Reference value: k 0.60, x 0.50, h 10 m gives 1.897367 L/h. */');
      L.push('inline double gha_emitter_flow(double k, double x, double head_m) {');
      L.push('  if (head_m <= 0.0) return 0.0;');
      L.push('  return k * pow(head_m, x);');
      L.push('}');
      L.push('');
      L.push('/* Acid volume in millilitres to take bicarbonate from one concentration to another,');
      L.push(' * for a monoprotic acid, which neutralises bicarbonate mole for mole.');
      L.push(' * Reference value: 2.8 to 0.5 mmol/L in 1000 L with 68 per cent nitric acid at');
      L.push(' * 1.40 kg/L and 63.01 g/mol gives 152.230042 mL. */');
      L.push('inline double gha_acid_ml(double hco3_in, double hco3_out, double volume_l,');
      L.push('                          double strength_pct, double density_kg_l, double molar_g) {');
      L.push('  double d = hco3_in - hco3_out;');
      L.push('  if (d <= 0.0 || strength_pct <= 0.0 || density_kg_l <= 0.0) return 0.0;');
      L.push('  double moles = d * volume_l / 1000.0;');
      L.push('  double pure_g = moles * molar_g;');
      L.push('  return pure_g / (strength_pct / 100.0) / density_kg_l;');
      L.push('}');
      L.push('');
      L.push('/* Nitrogen the acid adds, mg/L. Nitric acid is a fertiliser as well as an acid, and');
      L.push(' * this nitrogen comes off the recipe rather than being free. */');
      L.push('inline double gha_acid_nitrogen(double hco3_in, double hco3_out) {');
      L.push('  double d = hco3_in - hco3_out;');
      L.push('  return (d > 0.0) ? d * 14.007 : 0.0;');
      L.push('}');
      L.push('');
    }

    if (weigh) {
      L.push('/* ---------------------------------------------------------------- weighing */');
      L.push('');
      L.push('/* Mass from a raw bridge count, using a two-point calibration taken on the installed');
      L.push(' * assembly. The cells are not calibrated: the gutter with the cells under it is. */');
      L.push('inline double gha_mass_from_counts(long counts, long zero_counts, double span_kg,');
      L.push('                                   long span_counts) {');
      L.push('  if (span_counts == zero_counts) return 0.0;');
      L.push('  return span_kg * (double)(counts - zero_counts) / (double)(span_counts - zero_counts);');
      L.push('}');
      L.push('');
      L.push('/* Water balance over an irrigation event from the gutter mass, litres. One kilogram of');
      L.push(' * water is one litre, so the difference in mass is the volume that went in or out. */');
      L.push('inline double gha_uptake_l(double mass_before_kg, double mass_after_kg, double drained_l) {');
      L.push('  return (mass_before_kg - mass_after_kg) + drained_l;');
      L.push('}');
      L.push('');
      L.push('/* A gutter reading that moved less than the resolution across a whole irrigation event');
      L.push(' * is a stuck amplifier or a jammed gutter, not a crop that drank nothing. */');
      L.push('inline bool gha_gutter_suspect(double delta_kg, double resolution_kg) {');
      L.push('  if (!(delta_kg == delta_kg)) return true;');
      L.push('  return fabs(delta_kg) < resolution_kg;');
      L.push('}');
      L.push('');
    }

    if (structure) {
      L.push('/* ---------------------------------------------------------------- structure');
      L.push(' * This build has no sensors, so its core computes the geometry and the load figures');
      L.push(' * that the drawings and the acceptance tests are checked against. It performs no');
      L.push(' * structural design: the member sizes belong to an engineer who signs for them. */');
      L.push('');
      L.push('/* Arc length over one semicircular hoop, metres: the developed width of the film');
      L.push(' * over the curved part. Reference value: an 8 m span gives 12.566371 m. */');
      L.push('inline double gha_arc_length(double span_m) {');
      L.push('  return 3.14159265358979323846 * (span_m / 2.0);');
      L.push('}');
      L.push('');
      L.push('/* Cover area of a semicircular tunnel, square metres: the curved area plus two');
      L.push(' * semicircular gables, which together make one circle of the hoop radius. This is the');
      L.push(' * geometric area and not the film to buy, which needs the overlaps and the burial.');
      L.push(' * Reference value: an 8 m span over 30 m gives 427.256601 m2. */');
      L.push('inline double gha_cover_area(double span_m, double length_m) {');
      L.push('  double r = span_m / 2.0;');
      L.push('  return gha_arc_length(span_m) * length_m + 3.14159265358979323846 * r * r;');
      L.push('}');
      L.push('');
      L.push('/* Wind velocity pressure, pascals: q = 0.5 * rho * v^2.');
      L.push(' * Reference value: 28 m/s at 1.25 kg/m3 gives 490 Pa. */');
      L.push('inline double gha_velocity_pressure(double v_m_s, double rho) {');
      L.push('  return 0.5 * rho * v_m_s * v_m_s;');
      L.push('}');
      L.push('');
      L.push('/* Anchor mass in kilograms needed against uplift on a tributary area, at a stated');
      L.push(' * factor of safety. Soil friction and the weight of soil above a widened base both');
      L.push(' * help and both need a geotechnical basis, so neither is counted here.');
      L.push(' * Reference value: 343 Pa over 24 m2 at a factor of 1.5 gives 1259.145580 kg. */');
      L.push('inline double gha_uplift_mass(double uplift_pa, double area_m2, double fos) {');
      L.push('  return uplift_pa * area_m2 * fos / 9.80665;');
      L.push('}');
      L.push('');
      L.push('/* Footing area in square metres from a column load and an allowable bearing pressure.');
      L.push(' * Reference value: 42 kN at 150 kPa gives 0.28 m2. */');
      L.push('inline double gha_footing_area(double load_kn, double bearing_kpa) {');
      L.push('  if (bearing_kpa <= 0.0) return 0.0;');
      L.push('  return load_kn / bearing_kpa;');
      L.push('}');
      L.push('');
    }

    if (bus) {
      L.push('/* ---------------------------------------------------------------- bus health */');
      L.push('');
      L.push('/* Modbus RTU character time in milliseconds: eleven bits per character. */');
      L.push('inline double gha_modbus_char_ms(long baud) {');
      L.push('  if (baud <= 0) return 0.0;');
      L.push('  return 11.0 / (double)baud * 1000.0;');
      L.push('}');
      L.push('');
      L.push('/* Inter-frame silence in milliseconds: 3.5 characters, fixed at 1.750 ms above');
      L.push(' * 19200 baud by the specification. Reference value: 9600 baud gives 4.010417 ms. */');
      L.push('inline double gha_modbus_silence_ms(long baud) {');
      L.push('  if (baud > 19200) return 1.75;');
      L.push('  return 3.5 * gha_modbus_char_ms(baud);');
      L.push('}');
      L.push('');
      L.push('/* Whether the poll cycle fits inside the control period, with one device timeout');
      L.push(' * allowed for. A budget that only fits when every device answers is not a budget. */');
      L.push('inline bool gha_poll_fits(long devices, double transaction_ms, double timeout_ms,');
      L.push('                          double period_ms) {');
      L.push('  return (double)devices * transaction_ms + timeout_ms <= period_ms;');
      L.push('}');
      L.push('');
    }

    if (vision) {
      L.push('/* ---------------------------------------------------------------- vision gate */');
      L.push('');
      L.push('/* Millimetres per pixel from a calibration bar of known length measured in the frame.');
      L.push(' * Without this the frame is a photograph and not a measurement. */');
      L.push('inline double gha_mm_per_px(double bar_mm, double bar_px) {');
      L.push('  if (bar_px <= 0.0) return 0.0;');
      L.push('  return bar_mm / bar_px;');
      L.push('}');
      L.push('');
      L.push('/* A frame is accepted only when the illumination during capture was inside the band');
      L.push(' * the model was trained under and the calibration bar was found. A frame outside the');
      L.push(' * band is rejected rather than corrected, because correcting it invents data. */');
      L.push('inline bool gha_frame_acceptable(double light_level, double light_lo, double light_hi,');
      L.push('                                 bool bar_found) {');
      L.push('  if (!bar_found) return false;');
      L.push('  if (!(light_level == light_level)) return false;');
      L.push('  return light_level >= light_lo && light_level <= light_hi;');
      L.push('}');
      L.push('');
    }
    return { lines: L, flags: { climate: climate, water: water, light: light, weigh: weigh, vision: vision, bus: bus, structure: structure }, kind: kind };
  }

  /* ---------------------------------------------------------------- the decisions
     The part of the core that decides something. Everything above computes a number; these
     functions turn numbers and quality flags into an action, and they are written so that a bad
     reading produces a safe state rather than a confident wrong one. */
  function coreDecisions(p, b, f) {
    var L = [];
    L.push('/* ---------------------------------------------------------------- decisions */');
    L.push('');
    L.push('/* Why a decision came out the way it did. A controller that acts without saying why');
    L.push(' * cannot be argued with at eight in the morning when the crop looks wrong. */');
    L.push('enum GhaReason {');
    L.push('  GHA_R_DEADBAND = 0,   /* ordinary control inside the stated band */');
    L.push('  GHA_R_SENSOR_FAULT,   /* the controlling sensor is not trustworthy */');
    L.push('  GHA_R_WIND_LOCKOUT,   /* wind above the limit, or the wind channel itself faulty */');
    L.push('  GHA_R_RAIN_LOCKOUT,   /* rain detected */');
    L.push('  GHA_R_HUMIDITY,       /* the humidity deficit will not allow it */');
    L.push('  GHA_R_INTERVAL,       /* too soon after the last event */');
    L.push('  GHA_R_INTERLOCK,      /* a hard interlock: level, pressure or a limit switch */');
    L.push('  GHA_R_TRIGGER         /* the accumulated trigger was reached */');
    L.push('};');
    L.push('');

    if (f.climate) {
      L.push('/* What the climate side of the controller wants the house to do. The three vent and');
      L.push(' * screen fields are separate because they are separate pieces of equipment: a wind');
      L.push(' * lockout closes the vents and does not stop the heating. */');
      L.push('struct GhaClimateDecision {');
      L.push('  bool heat;          /* call for heat */');
      L.push('  bool vent_open;     /* drive the vents open */');
      L.push('  bool vent_close;    /* drive the vents shut, and keep them there */');
      L.push('  GhaQuality worst;   /* the worst quality among the channels this used */');
      L.push('  GhaReason reason;   /* why */');
      L.push('};');
      L.push('');
      L.push('/* The climate decision.');
      L.push(' *');
      L.push(' * Order matters and is tested. A faulty controlling sensor comes first, then the');
      L.push(' * mechanical lockouts, then ordinary deadband control. Heating and venting can never');
      L.push(' * both be commanded, which is what the deadband is for.');
      L.push(' *');
      L.push(' * On a faulty air temperature the vents are driven shut and the heating is left off.');
      L.push(' * Closing the vents is the mechanically safe state; heating without a temperature is');
      L.push(' * not a safe state at all, it is an oven. A house that must survive a sensor failure');
      L.push(' * on a frosty night needs a second sensor, and that is a design decision rather than');
      L.push(' * something this function can rescue. */');
      L.push('inline GhaClimateDecision gha_climate(double t_air, GhaQuality q_air,');
      L.push('                                      double setpoint, double band, double hyst,');
      L.push('                                      double wind_m_s, GhaQuality q_wind,');
      L.push('                                      double wind_limit, bool raining) {');
      L.push('  GhaClimateDecision d;');
      L.push('  d.heat = false; d.vent_open = false; d.vent_close = false;');
      L.push('  d.worst = gha_worst(q_air, q_wind);');
      L.push('  d.reason = GHA_R_DEADBAND;');
      L.push('');
      L.push('  if (q_air != GHA_OK) {');
      L.push('    d.vent_close = true;');
      L.push('    d.reason = GHA_R_SENSOR_FAULT;');
      L.push('    return d;');
      L.push('  }');
      L.push('');
      L.push('  double half = band / 2.0;');
      L.push('  bool cold = t_air < setpoint - half;');
      L.push('  bool hot = t_air > setpoint + half;');
      L.push('  (void)hyst;   /* the hysteresis belongs to the caller holding the previous state */');
      L.push('');
      L.push('  if (q_wind != GHA_OK || wind_m_s > wind_limit) {');
      L.push('    d.vent_close = true;');
      L.push('    d.heat = cold;');
      L.push('    d.reason = GHA_R_WIND_LOCKOUT;');
      L.push('    return d;');
      L.push('  }');
      L.push('  if (raining) {');
      L.push('    d.vent_close = true;');
      L.push('    d.heat = cold;');
      L.push('    d.reason = GHA_R_RAIN_LOCKOUT;');
      L.push('    return d;');
      L.push('  }');
      L.push('');
      L.push('  d.heat = cold;');
      L.push('  d.vent_open = hot;');
      L.push('  return d;');
      L.push('}');
      L.push('');
      L.push('/* Whether a thermal screen may stay closed. A closed screen saves heat and traps the');
      L.push(' * humidity under it, so the humidity deficit is the constraint rather than the');
      L.push(' * temperature. Below the stated deficit the screen is gapped, which costs heat and');
      L.push(' * saves the crop from a night at saturation. */');
      L.push('inline bool gha_screen_may_close(double t_air, double rh_pct, double deficit_min,');
      L.push('                                 double rad_w_m2, double rad_limit) {');
      L.push('  if (!(t_air == t_air) || !(rh_pct == rh_pct)) return false;');
      L.push('  if (rad_w_m2 > rad_limit) return false;            /* daylight: the screen is for night */');
      L.push('  return gha_humidity_deficit(t_air, rh_pct) >= deficit_min;');
      L.push('}');
      L.push('');
    }

    if (f.water) {
      L.push('/* What the irrigation side wants. */');
      L.push('struct GhaIrrigDecision {');
      L.push('  bool start;         /* start an irrigation event now */');
      L.push('  double trigger_j;   /* the radiation trigger actually used, after the drain nudge */');
      L.push('  GhaReason reason;');
      L.push('};');
      L.push('');
      L.push('/* The irrigation decision.');
      L.push(' *');
      L.push(' * Radiation-sum scheduling: the event starts when the accumulated radiation since the');
      L.push(' * last event reaches a trigger, because radiation is what drives transpiration. The');
      L.push(' * measured drain fraction from the previous event nudges that trigger by a bounded');
      L.push(' * 15 per cent in either direction, which is a correction and not a control loop: the');
      L.push(' * grower sets the trigger and the strategy, and this only keeps the drain from');
      L.push(' * drifting between visits.');
      L.push(' *');
      L.push(' * The hard interlocks come first and none of them can be overridden here. A dry tank');
      L.push(' * destroys a pump quietly, and a pressure above the filter limit means the filter is');
      L.push(' * blocking, so running the event would push dirt into every emitter in the block. */');
      L.push('inline GhaIrrigDecision gha_irrigation(double rad_sum_j, double trigger_j,');
      L.push('                                       double last_drain_frac,');
      L.push('                                       double drain_min, double drain_max,');
      L.push('                                       double level_m, double level_min,');
      L.push('                                       double pressure_bar, double pressure_max,');
      L.push('                                       GhaQuality q_press,');
      L.push('                                       long since_last_s, long min_interval_s) {');
      L.push('  GhaIrrigDecision d;');
      L.push('  d.start = false;');
      L.push('  d.trigger_j = trigger_j;');
      L.push('  d.reason = GHA_R_INTERLOCK;');
      L.push('');
      L.push('  if (q_press != GHA_OK) return d;                 /* no pressure reading, no event */');
      L.push('  if (!(level_m == level_m) || level_m < level_min) return d;');
      L.push('  if (pressure_bar > pressure_max) return d;       /* the filter is blocking */');
      L.push('');
      L.push('  if (since_last_s < min_interval_s) { d.reason = GHA_R_INTERVAL; return d; }');
      L.push('');
      L.push('  if (last_drain_frac > drain_max) d.trigger_j = trigger_j * 1.15;');
      L.push('  else if (last_drain_frac < drain_min) d.trigger_j = trigger_j * 0.85;');
      L.push('');
      L.push('  if (rad_sum_j >= d.trigger_j) { d.start = true; d.reason = GHA_R_TRIGGER; }');
      L.push('  else d.reason = GHA_R_DEADBAND;');
      L.push('  return d;');
      L.push('}');
      L.push('');
      L.push('/* Whether the feed matches what was asked for, within the stated tolerances. A feed');
      L.push(' * outside tolerance stops the event rather than continuing and hoping: a dosing fault');
      L.push(' * delivers the wrong solution to the whole block within minutes. */');
      L.push('inline bool gha_feed_in_tolerance(double ec_measured, double ec_target, double ec_tol,');
      L.push('                                  double ph_measured, double ph_target, double ph_tol) {');
      L.push('  if (!(ec_measured == ec_measured) || !(ph_measured == ph_measured)) return false;');
      L.push('  return fabs(ec_measured - ec_target) <= ec_tol &&');
      L.push('         fabs(ph_measured - ph_target) <= ph_tol;');
      L.push('}');
      L.push('');
    }

    L.push('/* ---------------------------------------------------------------- the record */');
    L.push('');
    L.push('/* One stored reading. The identifier is generated on the node, which is what makes a');
    L.push(' * resend after a reconnection idempotent: the server stores the first copy and refuses');
    L.push(' * the second by its identifier rather than by guessing from the timestamp. */');
    L.push('struct GhaSample {');
    L.push('  unsigned long seq;    /* monotonic sequence on this node, part of the identifier */');
    L.push('  long t_s;             /* seconds since the epoch, from the node clock */');
    L.push('  double value;         /* converted, in engineering units */');
    L.push('  GhaQuality q;         /* never absent, and never silently repaired */');
    L.push('};');
    L.push('');
    L.push('/* A record is publishable when it carries a sequence, a plausible clock and a quality.');
    L.push(' * A node whose clock has never been set publishes with a flag rather than with a lie,');
    L.push(' * because a reading timestamped 1970 that is quietly renumbered on arrival is worse');
    L.push(' * than one that admits it does not know when it happened. */');
    L.push('inline bool gha_publishable(const GhaSample &s, long min_epoch_s) {');
    L.push('  if (s.seq == 0UL) return false;');
    L.push('  if (s.t_s < min_epoch_s) return false;');
    L.push('  return true;');
    L.push('}');
    L.push('');
    L.push('#endif  /* GHA_CORE_H */');
    L.push('');
    return L;
  }

  function coreSrc(p, b) {
    var c = core(p, b);
    return { src: c.lines.concat(coreDecisions(p, b, c.flags)).join('\n'), flags: c.flags, kind: c.kind };
  }

  /* ---------------------------------------------------------------- compile check
     A translation unit whose only job is to prove the header compiles and that every signature is
     usable. It takes the address of each function so that nothing can be optimised away, and it
     asserts no value at all. This is the file that was actually compiled. */
  function coreCheck(p, b) {
    var f = coreSrc(p, b).flags, low = p.id.toLowerCase().replace(/-/g, '_');
    var L = [];
    L.push('/* ' + low + '_core_check.cpp — compile-only check for gha_core.h');
    L.push(' * ' + p.id + ' ' + p.name);
    L.push(' *');
    L.push(' * This file proves two things and nothing else: that the header compiles under');
    L.push(' * -Wall -Wextra, and that every function in it has a usable signature. It asserts no');
    L.push(' * value. The file that would check the values is the host test, and that has never');
    L.push(' * been run because there is no host C++ compiler here.');
    L.push(' */');
    L.push('#include "gha_core.h"');
    L.push('');
    L.push('/* Taking the address of a function forces the compiler to instantiate it and stops it');
    L.push(' * being discarded, which is what makes this a real check rather than a parse. */');
    L.push('namespace {');
    L.push('');
    L.push('typedef GhaQuality (*range_fn)(double, double, double);');
    L.push('typedef GhaQuality (*age_fn)(long, long);');
    L.push('typedef GhaQuality (*cal_fn)(long, long);');
    L.push('typedef GhaQuality (*worst_fn)(GhaQuality, GhaQuality);');
    L.push('typedef bool (*stuck_fn)(double, double, long, long);');
    L.push('typedef double (*d1_fn)(double);');
    L.push('typedef double (*d2_fn)(double, double);');
    L.push('typedef double (*d3_fn)(double, double, double);');
    L.push('typedef double (*d6_fn)(double, double, double, double, double, double);');
    L.push('');
    L.push('range_fn  f_range = &gha_range_flag;');
    L.push('age_fn    f_age   = &gha_age_flag;');
    L.push('cal_fn    f_cal   = &gha_cal_flag;');
    L.push('worst_fn  f_worst = &gha_worst;');
    L.push('stuck_fn  f_stuck = &gha_stuck;');
    L.push('d1_fn     f_svp   = &gha_svp;');
    L.push('d2_fn     f_vpda  = &gha_vpd_air;');
    L.push('d3_fn     f_vpdl  = &gha_vpd_leaf;');
    L.push('d2_fn     f_dew   = &gha_dewpoint;');
    L.push('d2_fn     f_ah    = &gha_abs_humidity;');
    L.push('d2_fn     f_hd    = &gha_humidity_deficit;');
    if (f.climate || f.structure) {
      L.push('d3_fn     f_loss  = &gha_heat_loss;');
      L.push('d2_fn     f_ach   = &gha_air_changes;');
      L.push('d3_fn     f_pad   = &gha_pad_outlet;');
      L.push('typedef double (*d4_fn)(double, double, double, double);');
      L.push('d4_fn     f_vent  = &gha_vent_rate;');
    }
    if (f.light) {
      L.push('d2_fn     f_dli   = &gha_dli;');
      L.push('d3_fn     f_dlia  = &gha_dli_accumulate;');
      L.push('d3_fn     f_rada  = &gha_rad_accumulate;');
      L.push('d3_fn     f_et    = &gha_et_radiation;');
    }
    if (f.water) {
      L.push('d2_fn     f_run   = &gha_run_minutes;');
      L.push('d2_fn     f_leach = &gha_leach_fraction;');
      L.push('d3_fn     f_ec25  = &gha_ec25;');
      L.push('d3_fn     f_emit  = &gha_emitter_flow;');
      L.push('d6_fn     f_acid  = &gha_acid_ml;');
      L.push('d2_fn     f_acidn = &gha_acid_nitrogen;');
    }
    if (f.weigh) {
      L.push('typedef double (*mass_fn)(long, long, double, long);');
      L.push('mass_fn   f_mass  = &gha_mass_from_counts;');
      L.push('d3_fn     f_upt   = &gha_uptake_l;');
      L.push('typedef bool (*gut_fn)(double, double);');
      L.push('gut_fn    f_gut   = &gha_gutter_suspect;');
    }
    if (f.structure) {
      L.push('d1_fn     f_cw    = &gha_arc_length;');
      L.push('d2_fn     f_ca    = &gha_cover_area;');
      L.push('d2_fn     f_vp    = &gha_velocity_pressure;');
      L.push('d3_fn     f_up    = &gha_uplift_mass;');
      L.push('d2_fn     f_foot  = &gha_footing_area;');
    }
    if (f.bus) {
      L.push('typedef double (*baud_fn)(long);');
      L.push('baud_fn   f_char  = &gha_modbus_char_ms;');
      L.push('baud_fn   f_sil   = &gha_modbus_silence_ms;');
      L.push('typedef bool (*poll_fn)(long, double, double, double);');
      L.push('poll_fn   f_poll  = &gha_poll_fits;');
    }
    if (f.vision) {
      L.push('d2_fn     f_mmpx  = &gha_mm_per_px;');
      L.push('typedef bool (*frame_fn)(double, double, double, bool);');
      L.push('frame_fn  f_frame = &gha_frame_acceptable;');
    }
    if (f.climate) {
      L.push('typedef GhaClimateDecision (*clim_fn)(double, GhaQuality, double, double, double,');
      L.push('                                      double, GhaQuality, double, bool);');
      L.push('clim_fn   f_clim  = &gha_climate;');
      L.push('typedef bool (*scr_fn)(double, double, double, double, double);');
      L.push('scr_fn    f_scr   = &gha_screen_may_close;');
    }
    if (f.water) {
      L.push('typedef GhaIrrigDecision (*irr_fn)(double, double, double, double, double, double,');
      L.push('                                   double, double, double, GhaQuality, long, long);');
      L.push('irr_fn    f_irr   = &gha_irrigation;');
      L.push('typedef bool (*feed_fn)(double, double, double, double, double, double);');
      L.push('feed_fn   f_feed  = &gha_feed_in_tolerance;');
    }
    L.push('typedef bool (*pub_fn)(const GhaSample &, long);');
    L.push('pub_fn    f_pub   = &gha_publishable;');
    L.push('');
    L.push('}  /* namespace */');
    L.push('');
    L.push('/* One function that touches every pointer, so -Wunused-variable has nothing to say and');
    L.push(' * the linker cannot drop any of them. It still asserts nothing. */');
    L.push('bool gha_core_check_addresses() {');
    L.push('  const void *v[] = {');
    L.push('    (const void *)f_range, (const void *)f_age, (const void *)f_cal,');
    L.push('    (const void *)f_worst, (const void *)f_stuck, (const void *)f_svp,');
    L.push('    (const void *)f_vpda, (const void *)f_vpdl, (const void *)f_dew,');
    L.push('    (const void *)f_ah, (const void *)f_hd,');
    if (f.climate || f.structure) L.push('    (const void *)f_loss, (const void *)f_ach, (const void *)f_pad, (const void *)f_vent,');
    if (f.light) L.push('    (const void *)f_dli, (const void *)f_dlia, (const void *)f_rada, (const void *)f_et,');
    if (f.water) L.push('    (const void *)f_run, (const void *)f_leach, (const void *)f_ec25, (const void *)f_emit, (const void *)f_acid, (const void *)f_acidn,');
    if (f.weigh) L.push('    (const void *)f_mass, (const void *)f_upt, (const void *)f_gut,');
    if (f.structure) L.push('    (const void *)f_cw, (const void *)f_ca, (const void *)f_vp, (const void *)f_up, (const void *)f_foot,');
    if (f.bus) L.push('    (const void *)f_char, (const void *)f_sil, (const void *)f_poll,');
    if (f.vision) L.push('    (const void *)f_mmpx, (const void *)f_frame,');
    if (f.climate) L.push('    (const void *)f_clim, (const void *)f_scr,');
    if (f.water) L.push('    (const void *)f_irr, (const void *)f_feed,');
    L.push('    (const void *)f_pub');
    L.push('  };');
    L.push('  const unsigned n = sizeof(v) / sizeof(v[0]);');
    L.push('  for (unsigned i = 0; i < n; ++i) if (v[i] == 0) return false;');
    L.push('  return true;');
    L.push('}');
    L.push('');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- host test
     The test that would prove the values are right. It has never been run: there is no host C++
     compiler on the machine that generated it. Every expected number below was produced by the
     independent Python reference (coreref.py), which was run, and that is a different and weaker
     claim than a passing test. */
  function coreTest(p, b) {
    var f = coreSrc(p, b).flags, low = p.id.toLowerCase().replace(/-/g, '_');
    var cases = [];
    function C(call, expect, note) { cases.push([call, expect, note]); }

    C('gha_svp(24.0)', 2.9844875173134047, 'Buck 1981 eq. 4a at 24 C, kPa');
    C('gha_svp(18.0)', 2.063908611967011, 'Buck 1981 eq. 4a at 18 C, kPa');
    C('gha_svp(0.0)', 0.61121, 'At 0 C the exponent is zero, so the result is the leading constant exactly');
    C('gha_vpd_air(24.0, 70.0)', 0.8953462551940216, 'Air deficit at 24 C and 70 %RH, kPa');
    C('gha_vpd_leaf(26.0, 24.0, 70.0)', 1.2732605697615478, 'Leaf 2 K above air: the deficit the crop sees, kPa');
    C('gha_dewpoint(24.0, 70.0)', 18.19331899508, 'Bisection on the saturation curve, C');
    C('gha_abs_humidity(24.0, 70.0)', 15.234225044892046, 'Grams of water per cubic metre');
    C('gha_humidity_deficit(24.0, 70.0)', 6.528953590668021, 'How much more this air could hold, g/m3');
    C('gha_humidity_deficit(18.0, 90.0)', 1.536038012645717, 'A cold humid night: almost no capacity left');

    if (f.climate || f.structure) {
      C('gha_heat_loss(7.0, 427.3, 20.0)', 59822.0, 'Single film cover, 20 K difference, watts');
      C('gha_vent_rate(0.6, 20.0, 2.0, 6.0)', 7.539018343598068, 'Stack ventilation, still air, m3/s');
      C('gha_air_changes(7.539018343598068, 2000.0)', 13.570233018476522, 'Air changes per hour from that flow');
      C('gha_pad_outlet(38.0, 22.0, 80.0)', 25.2, 'Evaporative pad outlet temperature, C');
    }
    if (f.light) {
      C('gha_dli(180.0, 10.0)', 6.48, 'Daily light integral, mol/m2day');
      C('gha_dli_accumulate(0.0, 180.0, 60.0)', 0.0108, 'One 60 s sample at 180 umol/m2s');
      C('gha_rad_accumulate(0.0, 450.0, 60.0)', 27000.0, 'One 60 s sample at 450 W/m2, J/m2');
      C('gha_et_radiation(18.0, 0.65, 0.70)', 3.3428571428571425, 'Radiation-only transpiration, mm/day');
    }
    if (f.water) {
      C('gha_run_minutes(1.8, 2.0)', 54.0, 'Run time for 1.8 L at 2 L/h, minutes');
      C('gha_leach_fraction(4.0, 1.0)', 0.25, 'One litre drained of four applied');
      C('gha_ec25(1.9, 14.0, 2.0)', 2.4358974358974357, 'A cold tank reads low until it is compensated');
      C('gha_emitter_flow(0.60, 0.50, 10.0)', 1.8973665961010275, 'Orifice emitter at 10 m head, L/h');
      C('gha_emitter_flow(0.60, 0.50, 20.0)', 2.6832815729997477, 'Double the head is 41 per cent more flow');
      C('gha_acid_ml(2.8, 0.5, 1000.0, 68.0, 1.40, 63.01)', 152.2300420168067, 'Nitric acid for 1 m3, millilitres');
      C('gha_acid_nitrogen(2.8, 0.5)', 32.2161, 'Nitrogen that acid adds, mg/L, which comes off the recipe');
    }
    if (f.weigh) {
      C('gha_mass_from_counts(420000L, 120000L, 50.0, 720000L)', 25.0, 'Half way up a two-point calibration');
      C('gha_uptake_l(18.40, 16.95, 0.40)', 1.8499999999999992, 'Mass lost plus what drained away, litres');
    }
    if (f.structure) {
      C('gha_arc_length(8.0)', 12.566370614359172, 'Arc over one 8 m hoop, metres');
      C('gha_cover_area(8.0, 30.0)', 427.25660088821184, 'Curved area plus two gables, m2');
      C('gha_velocity_pressure(28.0, 1.25)', 490.0, 'Design wind velocity pressure, pascals');
      C('gha_uplift_mass(343.0, 24.0, 1.5)', 1259.1455797851459, 'Anchor mass against uplift, kilograms');
      C('gha_footing_area(42.0, 150.0)', 0.28, 'Footing area from bearing pressure, m2');
    }
    if (f.bus) {
      C('gha_modbus_char_ms(9600L)', 1.1458333333333333, 'Eleven bits at 9600 baud, milliseconds');
      C('gha_modbus_silence_ms(9600L)', 4.010416666666666, 'Three and a half characters');
      C('gha_modbus_silence_ms(115200L)', 1.75, 'Fixed by the specification above 19200 baud');
    }
    if (f.vision) {
      C('gha_mm_per_px(200.0, 512.0)', 0.390625, 'Scale from a 200 mm bar measured as 512 px');
    }

    var L = [];
    L.push('/* ' + low + '_core_test.cpp — host test for gha_core.h');
    L.push(' * ' + p.id + ' ' + p.name);
    L.push(' *');
    L.push(' * NEVER RUN. There is no host C++ compiler on the machine that generated this file,');
    L.push(' * so not one of the assertions below has ever been evaluated. Every expected value');
    L.push(' * came from the independent Python reference coreref.py, which was run; that proves');
    L.push(' * the arithmetic of the reference and says nothing about this C++.');
    L.push(' *');
    L.push(' * Build and run it:   g++ -std=c++11 -Wall -Wextra -o test ' + low + '_core_test.cpp && ./test');
    L.push(' */');
    L.push('#include <cstdio>');
    L.push('#include <cmath>');
    L.push('#include "gha_core.h"');
    L.push('');
    L.push('static int failures = 0;');
    L.push('static int checks = 0;');
    L.push('');
    L.push('/* A relative tolerance, because these span nine orders of magnitude, with an absolute');
    L.push(' * floor so that a value near zero does not need infinite precision. */');
    L.push('static void near(const char *what, double got, double want, const char *note) {');
    L.push('  ++checks;');
    L.push('  double scale = fabs(want) > 1.0 ? fabs(want) : 1.0;');
    L.push('  double err = fabs(got - want) / scale;');
    L.push('  if (err > 1e-9) {');
    L.push('    ++failures;');
    L.push('    printf("FAIL %-52s got %.12g want %.12g  (%s)\\n", what, got, want, note);');
    L.push('  } else {');
    L.push('    printf("ok   %-52s %.12g  (%s)\\n", what, got, note);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('static void truth(const char *what, bool got, bool want, const char *note) {');
    L.push('  ++checks;');
    L.push('  if (got != want) {');
    L.push('    ++failures;');
    L.push('    printf("FAIL %-52s got %d want %d  (%s)\\n", what, (int)got, (int)want, note);');
    L.push('  } else {');
    L.push('    printf("ok   %-52s %d  (%s)\\n", what, (int)got, note);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('int main() {');
    L.push('  printf("' + p.id + ' core test — ' + cases.length + ' reference values plus the decision branches\\n");');
    L.push('');
    cases.forEach(function (c) {
      L.push('  near("' + c[0].replace(/"/g, '') + '", ' + c[0] + ', ' + c[1] + ', "' + c[2] + '");');
    });
    L.push('');
    L.push('  /* ---- quality flags: every branch, including the one nobody tests ---- */');
    L.push('  truth("range: inside", gha_range_flag(20.0, -10.0, 50.0) == GHA_OK, true, "an ordinary reading");');
    L.push('  truth("range: above", gha_range_flag(99.0, -10.0, 50.0) == GHA_RANGE, true, "over range is a fault, not a value");');
    L.push('  truth("range: NaN", gha_range_flag(NAN, -10.0, 50.0) == GHA_MISSING, true, "NaN compares false with itself");');
    L.push('  truth("age: fresh", gha_age_flag(30L, 120L) == GHA_OK, true, "inside the agreed interval");');
    L.push('  truth("age: stale", gha_age_flag(300L, 120L) == GHA_STALE, true, "a five-minute-old reading of a sunny morning");');
    L.push('  truth("age: negative", gha_age_flag(-1L, 120L) == GHA_MISSING, true, "a clock that went backwards");');
    L.push('  truth("cal: current", gha_cal_flag(10L, 30L) == GHA_OK, true, "calibrated inside the interval");');
    L.push('  truth("cal: overdue", gha_cal_flag(40L, 30L) == GHA_UNCAL, true, "an old electrode reads plausibly and wrongly");');
    L.push('  truth("worst: ok and stale", gha_worst(GHA_OK, GHA_STALE) == GHA_STALE, true, "the worse of the two");');
    L.push('  truth("worst: range and stale", gha_worst(GHA_RANGE, GHA_STALE) == GHA_RANGE, true, "enum order is severity order");');
    L.push('  truth("stuck: too few samples", gha_stuck(0.0, 0.1, 3L, 10L) == false, true, "not enough evidence yet");');
    L.push('  truth("stuck: flat line", gha_stuck(0.02, 0.1, 30L, 10L) == true, true, "a span below the channel resolution");');
    L.push('  truth("stuck: moving", gha_stuck(1.4, 0.1, 30L, 10L) == false, true, "a channel that is doing its job");');
    L.push('');
    if (f.climate) {
      L.push('  /* ---- the climate decision, in the order the interlocks apply ---- */');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(16.0, GHA_OK, 20.0, 2.0, 0.5, 2.0, GHA_OK, 15.0, false);');
      L.push('    truth("climate: cold calls for heat", d.heat && !d.vent_open, true, "below the band with no lockout");');
      L.push('    truth("climate: reason is deadband", d.reason == GHA_R_DEADBAND, true, "ordinary control");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(24.0, GHA_OK, 20.0, 2.0, 0.5, 2.0, GHA_OK, 15.0, false);');
      L.push('    truth("climate: hot opens the vents", d.vent_open && !d.heat, true, "above the band with no lockout");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(20.0, GHA_OK, 20.0, 2.0, 0.5, 2.0, GHA_OK, 15.0, false);');
      L.push('    truth("climate: inside the band does nothing", !d.heat && !d.vent_open, true, "which is what the band is for");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(26.0, GHA_OK, 20.0, 2.0, 0.5, 22.0, GHA_OK, 15.0, false);');
      L.push('    truth("climate: wind shuts the vents", d.vent_close && !d.vent_open, true, "hot and windy still means shut");');
      L.push('    truth("climate: wind reason", d.reason == GHA_R_WIND_LOCKOUT, true, "and it says so");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(16.0, GHA_OK, 20.0, 2.0, 0.5, 22.0, GHA_OK, 15.0, false);');
      L.push('    truth("climate: lockout still heats", d.heat && d.vent_close, true, "a wind lockout is about vents, not heat");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(26.0, GHA_OK, 20.0, 2.0, 0.5, 2.0, GHA_OK, 15.0, true);');
      L.push('    truth("climate: rain shuts the vents", d.vent_close, true, "rain closes them whatever the temperature says");');
      L.push('    truth("climate: rain reason", d.reason == GHA_R_RAIN_LOCKOUT, true, "and it says so");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(26.0, GHA_OK, 20.0, 2.0, 0.5, 2.0, GHA_STALE, 15.0, false);');
      L.push('    truth("climate: stale wind is a lockout", d.vent_close, true, "an unknown wind speed is treated as a high one");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaClimateDecision d = gha_climate(16.0, GHA_RANGE, 20.0, 2.0, 0.5, 2.0, GHA_OK, 15.0, false);');
      L.push('    truth("climate: faulty sensor shuts vents", d.vent_close, true, "the mechanically safe state");');
      L.push('    truth("climate: faulty sensor does not heat", !d.heat, true, "heating without a temperature is an oven");');
      L.push('    truth("climate: fault reason", d.reason == GHA_R_SENSOR_FAULT, true, "named, not hidden");');
      L.push('  }');
      L.push('  truth("screen: dry night may close", gha_screen_may_close(18.0, 70.0, 1.5, 0.0, 50.0), true, "deficit above the limit");');
      L.push('  truth("screen: humid night may not", gha_screen_may_close(18.0, 95.0, 1.5, 0.0, 50.0) == false, true, "the deficit has gone");');
      L.push('  truth("screen: daylight may not", gha_screen_may_close(18.0, 70.0, 1.5, 400.0, 50.0) == false, true, "a screen is for the night");');
      L.push('');
    }
    if (f.water) {
      L.push('  /* ---- the irrigation decision, interlocks first ---- */');
      L.push('  {');
      L.push('    GhaIrrigDecision d = gha_irrigation(1.2e6, 1.0e6, 0.25, 0.20, 0.30, 1.5, 0.3, 2.0, 3.0, GHA_OK, 3600L, 900L);');
      L.push('    truth("irrigation: trigger reached", d.start, true, "the radiation sum passed the trigger");');
      L.push('    near("irrigation: trigger unchanged", d.trigger_j, 1.0e6, "drain inside the band, so no nudge");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaIrrigDecision d = gha_irrigation(1.2e6, 1.0e6, 0.40, 0.20, 0.30, 1.5, 0.3, 2.0, 3.0, GHA_OK, 3600L, 900L);');
      L.push('    near("irrigation: wet raises the trigger", d.trigger_j, 1.15e6, "too much drain, so wait longer");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaIrrigDecision d = gha_irrigation(0.9e6, 1.0e6, 0.10, 0.20, 0.30, 1.5, 0.3, 2.0, 3.0, GHA_OK, 3600L, 900L);');
      L.push('    near("irrigation: dry lowers the trigger", d.trigger_j, 0.85e6, "too little drain, so go sooner");');
      L.push('    truth("irrigation: and that starts it", d.start, true, "0.9 MJ passes the lowered trigger");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaIrrigDecision d = gha_irrigation(5.0e6, 1.0e6, 0.25, 0.20, 0.30, 0.1, 0.3, 2.0, 3.0, GHA_OK, 3600L, 900L);');
      L.push('    truth("irrigation: low tank blocks", !d.start, true, "a dry pump destroys itself quietly");');
      L.push('    truth("irrigation: interlock reason", d.reason == GHA_R_INTERLOCK, true, "named, not hidden");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaIrrigDecision d = gha_irrigation(5.0e6, 1.0e6, 0.25, 0.20, 0.30, 1.5, 0.3, 4.0, 3.0, GHA_OK, 3600L, 900L);');
      L.push('    truth("irrigation: blocked filter blocks", !d.start, true, "running it pushes dirt into every emitter");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaIrrigDecision d = gha_irrigation(5.0e6, 1.0e6, 0.25, 0.20, 0.30, 1.5, 0.3, 2.0, 3.0, GHA_STALE, 3600L, 900L);');
      L.push('    truth("irrigation: no pressure reading blocks", !d.start, true, "no instrument, no event");');
      L.push('  }');
      L.push('  {');
      L.push('    GhaIrrigDecision d = gha_irrigation(5.0e6, 1.0e6, 0.25, 0.20, 0.30, 1.5, 0.3, 2.0, 3.0, GHA_OK, 300L, 900L);');
      L.push('    truth("irrigation: too soon holds", !d.start, true, "the substrate has not drained yet");');
      L.push('    truth("irrigation: interval reason", d.reason == GHA_R_INTERVAL, true, "and it says which rule stopped it");');
      L.push('  }');
      L.push('  truth("feed: inside tolerance", gha_feed_in_tolerance(2.2, 2.2, 0.1, 5.6, 5.6, 0.2), true, "what was asked for");');
      L.push('  truth("feed: EC drifted", gha_feed_in_tolerance(2.6, 2.2, 0.1, 5.6, 5.6, 0.2) == false, true, "stop the event, do not hope");');
      L.push('  truth("feed: pH drifted", gha_feed_in_tolerance(2.2, 2.2, 0.1, 6.4, 5.6, 0.2) == false, true, "an acid fault reaches the whole block in minutes");');
      L.push('');
    }
    if (f.weigh) {
      L.push('  truth("gutter: no movement is suspect", gha_gutter_suspect(0.01, 0.05), true, "a crop that drank nothing did not happen");');
      L.push('  truth("gutter: real movement is not", gha_gutter_suspect(1.45, 0.05) == false, true, "an ordinary event");');
      L.push('');
    }
    if (f.vision) {
      L.push('  truth("frame: good light and bar", gha_frame_acceptable(0.60, 0.40, 0.80, true), true, "inside the band the model was trained under");');
      L.push('  truth("frame: no bar", gha_frame_acceptable(0.60, 0.40, 0.80, false) == false, true, "no scale means no measurement");');
      L.push('  truth("frame: too bright", gha_frame_acceptable(0.95, 0.40, 0.80, true) == false, true, "rejected rather than corrected");');
      L.push('');
    }
    if (f.bus) {
      L.push('  truth("poll: budget fits", gha_poll_fits(12L, 20.0, 500.0, 1000.0), true, "twelve devices and one timeout inside a second");');
      L.push('  truth("poll: budget does not fit", gha_poll_fits(12L, 20.0, 500.0, 600.0) == false, true, "a budget that only fits when nothing fails is not a budget");');
      L.push('');
    }
    L.push('  /* ---- the record ---- */');
    L.push('  {');
    L.push('    GhaSample s; s.seq = 1UL; s.t_s = 1700000000L; s.value = 21.4; s.q = GHA_OK;');
    L.push('    truth("record: publishable", gha_publishable(s, 1600000000L), true, "sequence, clock and quality all present");');
    L.push('    s.seq = 0UL;');
    L.push('    truth("record: no sequence", gha_publishable(s, 1600000000L) == false, true, "without it a resend duplicates");');
    L.push('    s.seq = 2UL; s.t_s = 100L;');
    L.push('    truth("record: unset clock", gha_publishable(s, 1600000000L) == false, true, "a 1970 timestamp admits it does not know when");');
    L.push('  }');
    L.push('');
    L.push('  printf("\\n%d checks, %d failures\\n", checks, failures);');
    L.push('  printf("Reminder: these expected values came from an independent Python reference.\\n");');
    L.push('  return failures == 0 ? 0 : 1;');
    L.push('}');
    L.push('');
    return { src: L.join('\n'), cases: cases };
  }

  /* ---------------------------------------------------------------- firmware
     ESP32 firmware for the node. NEVER COMPILED: PlatformIO on the machine that generated this
     has the AVR toolchain only, so there is no Xtensa compiler here and not one library name in
     the build configuration has been resolved against a real package. */
  function firmware(p, b) {
    var f = coreSrc(p, b).flags;
    var cols = [], seen = {};
    (p.ch || []).forEach(function (c) {
      var k = KIND[kindOf(c)] || {};
      cols.push([colName(c, seen), k.unit || '—', c[1], 'quality flag published beside it']);
    });
    (p.out || []).forEach(function (o) {
      cols.push([slugVar(o[1]) + '_cmd', '0 or 1', o[1], 'the command, which is not the same as the state']);
    });
    cols.push(['seq', '—', 'Node sequence number', 'part of the identifier that makes a resend idempotent']);
    cols.push(['t_s', 's', 'Node clock', 'flagged rather than repaired when the clock has never been set']);

    if (b.none) {
      var S = [];
      S.push('/* main.cpp — ' + p.id + ' ' + p.name);
      S.push(' * Generated by the AgroRobot Academy Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
      S.push(' *');
      S.push(' * There is no firmware for this build, and this file exists only to say so.');
      S.push(' *');
      S.push(' * The project declares no sensors and no outputs: it is a structure, accepted by');
      S.push(' * measurement and by load rather than by a power-up test. Generating a controller');
      S.push(' * for it would be inventing a requirement, so the generator does not.');
      S.push(' *');
      S.push(' * The core header that goes with this build is not empty: it computes the cover');
      S.push(' * geometry and the load figures that the drawings and the acceptance tests are');
      S.push(' * checked against, and it was compiled.');
      S.push(' */');
      S.push('#include "gha_core.h"');
      S.push('');
      S.push('int main() { return 0; }');
      S.push('');
      return { src: S.join('\n'), cols: cols };
    }

    var L = [];
    L.push('/* main.cpp — ' + p.id + ' ' + p.name);
    L.push(' * Generated by the AgroRobot Academy Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push(' *');
    L.push(' * NEVER COMPILED. PlatformIO on the machine that generated this file has the AVR');
    L.push(' * toolchain only: there is no Xtensa compiler here, so not one library name below has');
    L.push(' * been resolved against a real package and not one API call has been checked against a');
    L.push(' * real header. Treat every include as a claim to verify, not a fact.');
    L.push(' *');
    L.push(' * What the structure is for: the node holds the sequence and the interlocks and keeps');
    L.push(' * running when the network and the server are gone. Publishing is the last thing it');
    L.push(' * does and the first thing it gives up.');
    L.push(' */');
    L.push('#include <Arduino.h>');
    if (b.i2cCount || b.analog) L.push('#include <Wire.h>');
    L.push('#include <WiFi.h>');
    L.push('#include <PubSubClient.h>');
    L.push('#include <esp_task_wdt.h>');
    if (b.i2cCount) L.push('#include <SHT31.h>                 /* unverified: name and API both */');
    if (b.analog) L.push('#include <Adafruit_ADS1X15.h>       /* unverified */');
    if (b.hx711) L.push('#include <HX711.h>                   /* unverified */');
    L.push('#include "gha_core.h"');
    L.push('');
    L.push('/* ---- configuration -------------------------------------------------------');
    L.push(' * Everything a commissioning engineer changes is here and nowhere else. */');
    L.push('static const char  *NODE_ID        = "' + p.id + '";');
    L.push('static const unsigned long SAMPLE_MS = ' + (b.hx711 ? '30000UL' : '60000UL') + ';   /* the published sample interval */');
    L.push('static const unsigned long LOOP_MS   = 1000UL;    /* the control loop, which is faster */');
    L.push('static const long   CLOCK_FLOOR_S  = 1600000000L; /* below this the clock was never set */');
    L.push('static const int    WDT_SECONDS    = 30;');
    if (f.climate) {
      L.push('static const double SETPOINT_C     = 20.0;        /* day setpoint; the schedule overrides it */');
      L.push('static const double DEADBAND_K     = 2.0;');
      L.push('static const double HYSTERESIS_K   = 0.5;');
      L.push('static const double WIND_LIMIT_MS  = 15.0;        /* above this the vents shut and stay shut */');
      if (!hasKind(p, 'an:wind')) {
        L.push('static const long   WEATHER_MAX_AGE_S = 120L;     /* a weather message older than this is stale */');
      }
    }
    if (f.water) {
      L.push('static const double TRIGGER_J      = 1.0e6;       /* radiation sum per irrigation event */');
      L.push('static const double DRAIN_MIN      = 0.20;');
      L.push('static const double DRAIN_MAX      = 0.30;');
      L.push('static const double LEVEL_MIN_M    = 0.30;        /* below this the pump must not start */');
      L.push('static const double PRESSURE_MAX_B = 3.0;         /* above this the filter is blocking */');
      L.push('static const long   MIN_INTERVAL_S = 900L;');
    }
    L.push('');
    L.push('/* ---- pin map, generated from the channel list ---------------------------- */');
    if (b.i2cCount || b.analog) {
      L.push('static const int PIN_SDA = ' + PINS.sda + ';');
      L.push('static const int PIN_SCL = ' + PINS.scl + ';');
    }
    if (b.co2) {
      L.push('static const int PIN_CO2_RX = ' + PINS.uartRx + ';');
      L.push('static const int PIN_CO2_TX = ' + PINS.uartTx + ';');
    }
    chOf(p, 'wgt').forEach(function (c, i) {
      if (!PINS.hx711[i]) return;
      L.push('static const int PIN_HX' + (i + 1) + '_DT  = ' + PINS.hx711[i][0] + ';   /* ' + c[1] + ' */');
      L.push('static const int PIN_HX' + (i + 1) + '_SCK = ' + PINS.hx711[i][1] + ';');
    });
    chOf(p, 'din').forEach(function (c, i) {
      if (PINS.din[i] === undefined) return;
      L.push('static const int PIN_DIN' + (i + 1) + ' = ' + PINS.din[i] + ';   /* ' + c[1] + ' */');
    });
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) return;
      L.push('static const int PIN_DOUT' + (i + 1) + ' = ' + PINS.dout[i] + ';   /* ' + o[1] + ' */');
    });
    L.push('static const int PIN_LED = ' + PINS.led + ';');
    L.push('');
    L.push('/* ---- state --------------------------------------------------------------- */');
    L.push('static WiFiClient net_client;');
    L.push('static PubSubClient mqtt(net_client);');
    L.push('static unsigned long seq = 0UL;');
    L.push('static unsigned long last_sample_ms = 0UL;');
    L.push('static unsigned long last_loop_ms = 0UL;');
    if (f.climate && !hasKind(p, 'an:wind')) {
      L.push('/* Wind speed received from the site weather station, with the moment it arrived.');
      L.push(' * Initialised so that it is stale until the first message, which keeps the vents');
      L.push(' * shut rather than opening them on an assumption. */');
      L.push('static double weather_wind_m_s = 0.0;');
      L.push('static unsigned long weather_rx_ms = 0UL;');
    }
    if (f.light) L.push('static double rad_sum_j = 0.0;        /* reset at every irrigation event */');
    if (f.water) L.push('static long last_event_s = 0L;');
    if (f.water) L.push('static double last_drain_frac = 0.25;');
    L.push('');
    L.push('/* The last reading of each channel, with its quality. A reading is never overwritten');
    L.push(' * by a worse one silently: the quality travels with the value. */');
    L.push('struct Channel {');
    L.push('  const char *name;');
    L.push('  const char *unit;');
    L.push('  double value;');
    L.push('  GhaQuality q;');
    L.push('  double lo;');
    L.push('  double hi;');
    L.push('  long max_age_s;');
    L.push('  long age_s;');
    L.push('};');
    L.push('');
    L.push('static Channel channels[] = {');
    (p.ch || []).forEach(function (c, i) {
      var k = KIND[kindOf(c)] || {};
      var lo = '0.0', hi = '100.0';
      var kk = kindOf(c);
      if (kk === 'tmp') { lo = '-40.0'; hi = '125.0'; }
      else if (kk === 'rh') { lo = '0.0'; hi = '100.0'; }
      else if (kk === 'co2') { lo = '0.0'; hi = '5000.0'; }
      else if (kk === 'par') { lo = '0.0'; hi = '2000.0'; }
      else if (kk === 'rad') { lo = '0.0'; hi = '1500.0'; }
      else if (kk === 'wgt') { lo = '0.0'; hi = '200.0'; }
      else if (kk === 'an:wind') { lo = '0.0'; hi = '60.0'; }
      else if (kk === 'an:vane') { lo = '0.0'; hi = '360.0'; }
      else if (kk === 'an:batt') { lo = '0.0'; hi = '30.0'; }
      else if (kk === 'an:press') { lo = '0.0'; hi = '6.0'; }
      else if (kk === 'an:flow') { lo = '0.0'; hi = '20.0'; }
      else if (kk === 'an:level') { lo = '0.0'; hi = '3.0'; }
      else if (kk === 'an:ec' || kk === 'an:drain') { lo = '0.0'; hi = '15.0'; }
      else if (kk === 'an:ph') { lo = '0.0'; hi = '14.0'; }
      else if (kk === 'an:tens') { lo = '-85.0'; hi = '0.0'; }
      else if (kk === 'din') { lo = '0.0'; hi = '1.0'; }
      L.push('  { "' + cols[i][0] + '", "' + (k.unit || '-') + '", 0.0, GHA_MISSING, ' + lo + ', ' + hi + ', ' +
        (kindOf(c) === 'wgt' ? '90L' : '180L') + ', 0L },   /* ' + c[1] + ' */');
    });
    L.push('};');
    L.push('static const int CHANNEL_N = sizeof(channels) / sizeof(channels[0]);');
    L.push('');
    L.push('/* ---- the safe state ------------------------------------------------------');
    L.push(' * Called on a watchdog reset, on a failed self test and before any long operation.');
    L.push(' * It is the state the house can sit in unattended: vents shut, nothing driven. */');
    L.push('static void safe_state() {');
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) return;
      L.push('  digitalWrite(PIN_DOUT' + (i + 1) + ', LOW);   /* ' + o[1] + ' */');
    });
    L.push('  digitalWrite(PIN_LED, LOW);');
    L.push('}');
    L.push('');
    L.push('/* ---- channel reading -----------------------------------------------------');
    L.push(' * Each read sets the value AND the quality together. A function that returns a value');
    L.push(' * without a quality is the bug this structure exists to prevent. */');
    L.push('static void read_channels() {');
    L.push('  for (int i = 0; i < CHANNEL_N; ++i) {');
    L.push('    /* TO BE WRITTEN AGAINST THE REAL DEVICES. Each entry needs its own read; this');
    L.push('     * loop marks every channel missing so that an unimplemented channel publishes as');
    L.push('     * missing rather than as zero, which is the failure that looks like data. */');
    L.push('    channels[i].value = 0.0;');
    L.push('    channels[i].q = GHA_MISSING;');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('/* Applies the range and age tests to every channel after it has been read. */');
    L.push('static void qualify_channels() {');
    L.push('  for (int i = 0; i < CHANNEL_N; ++i) {');
    L.push('    if (channels[i].q == GHA_MISSING) continue;');
    L.push('    GhaQuality r = gha_range_flag(channels[i].value, channels[i].lo, channels[i].hi);');
    L.push('    GhaQuality a = gha_age_flag(channels[i].age_s, channels[i].max_age_s);');
    L.push('    channels[i].q = gha_worst(r, a);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('static const Channel *channel(const char *name) {');
    L.push('  for (int i = 0; i < CHANNEL_N; ++i) {');
    L.push('    const char *a = channels[i].name, *bn = name;');
    L.push('    while (*a && *a == *bn) { ++a; ++bn; }');
    L.push('    if (*a == 0 && *bn == 0) return &channels[i];');
    L.push('  }');
    L.push('  return 0;');
    L.push('}');
    L.push('');
    L.push('/* ---- publishing ----------------------------------------------------------');
    L.push(' * One row per sample. If the broker is unreachable the row goes to the buffer and is');
    L.push(' * sent on reconnection; the identifier is what lets the server refuse the second copy');
    L.push(' * of a row that arrived twice. */');
    L.push('static bool publish_sample(const GhaSample &s, const char *name) {');
    L.push('  if (!gha_publishable(s, CLOCK_FLOOR_S)) return false;');
    L.push('  char topic[96];');
    L.push('  snprintf(topic, sizeof(topic), "gha/%s/%s", NODE_ID, name);');
    L.push('  char body[160];');
    L.push('  snprintf(body, sizeof(body),');
    L.push('           "{\\"id\\":\\"%s-%lu\\",\\"t\\":%ld,\\"v\\":%.4f,\\"q\\":%d}",');
    L.push('           NODE_ID, s.seq, s.t_s, s.value, (int)s.q);');
    L.push('  if (!mqtt.connected()) return false;   /* the caller buffers it */');
    L.push('  return mqtt.publish(topic, body);');
    L.push('}');
    L.push('');
    L.push('/* ---- setup ---------------------------------------------------------------- */');
    L.push('void setup() {');
    L.push('  Serial.begin(115200);');
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) return;
      L.push('  pinMode(PIN_DOUT' + (i + 1) + ', OUTPUT);');
    });
    chOf(p, 'din').forEach(function (c, i) {
      if (PINS.din[i] === undefined) return;
      L.push('  pinMode(PIN_DIN' + (i + 1) + ', INPUT);' + (PINS.inputOnly.indexOf(PINS.din[i]) >= 0 ? '   /* input only: the pull-up is external */' : ''));
    });
    L.push('  pinMode(PIN_LED, OUTPUT);');
    L.push('  safe_state();   /* before anything else can go wrong */');
    if (b.i2cCount || b.analog) L.push('  Wire.begin(PIN_SDA, PIN_SCL);');
    if (b.co2) L.push('  Serial2.begin(9600, SERIAL_8N1, PIN_CO2_RX, PIN_CO2_TX);');
    L.push('  esp_task_wdt_init(WDT_SECONDS, true);');
    L.push('  esp_task_wdt_add(NULL);');
    L.push('  WiFi.mode(WIFI_STA);');
    L.push('  WiFi.begin();   /* credentials from the provisioning step, not from this file */');
    L.push('  mqtt.setServer("broker.local", 1883);');
    L.push('  Serial.println("' + p.id + ' starting; the node runs with or without the network");');
    L.push('}');
    L.push('');
    L.push('/* ---- loop ------------------------------------------------------------------');
    L.push(' * Two rates: the control loop runs every second and the published sample every');
    L.push(' * minute. Control is not slowed down by publishing and publishing cannot block it. */');
    L.push('void loop() {');
    L.push('  esp_task_wdt_reset();');
    L.push('  unsigned long now = millis();');
    L.push('');
    L.push('  if (now - last_loop_ms >= LOOP_MS) {');
    L.push('    last_loop_ms = now;');
    L.push('    read_channels();');
    L.push('    qualify_channels();');
    if (f.climate) {
      L.push('');
      L.push('    const Channel *t_air = channel("' + (cols[0] ? cols[0][0] : 'air_temperature') + '");');
      if (hasKind(p, 'an:wind')) {
        L.push('    const Channel *wind = channel("wind_speed");');
        L.push('    double wind_v = wind ? wind->value : 0.0;');
        L.push('    GhaQuality wind_q_now = wind ? wind->q : GHA_MISSING;');
      } else {
        L.push('    /* This node has no anemometer of its own. The wind speed arrives from the site');
        L.push('     * weather station over the broker, and it carries its own age: a weather message');
        L.push('     * older than WEATHER_MAX_AGE_S is stale, and a stale wind speed shuts the vents.');
        L.push('     * That means the vents stay shut from power-up until the first weather message');
        L.push('     * arrives, which is the conservative behaviour and is intended. A house whose');
        L.push('     * vents must open before the weather station is reachable needs its own');
        L.push('     * anemometer, and that is a design decision rather than a firmware one. */');
        L.push('    double wind_v = weather_wind_m_s;');
        L.push('    GhaQuality wind_q_now = gha_age_flag((long)((now - weather_rx_ms) / 1000UL),');
        L.push('                                         WEATHER_MAX_AGE_S);');
      }
      L.push('    GhaClimateDecision d = gha_climate(');
      L.push('        t_air ? t_air->value : NAN, t_air ? t_air->q : GHA_MISSING,');
      L.push('        SETPOINT_C, DEADBAND_K, HYSTERESIS_K,');
      L.push('        wind_v, wind_q_now,');
      L.push('        WIND_LIMIT_MS, false);');
      (p.out || []).forEach(function (o, i) {
        if (PINS.dout[i] === undefined) return;
        var nm = o[1].toLowerCase();
        var expr = /heat/.test(nm) ? 'd.heat' : (/open/.test(nm) ? 'd.vent_open' : (/close/.test(nm) ? 'd.vent_close' : 'false'));
        L.push('    digitalWrite(PIN_DOUT' + (i + 1) + ', ' + expr + ' ? HIGH : LOW);   /* ' + o[1] + ' */');
      });
      L.push('    if (d.reason != GHA_R_DEADBAND) {');
      L.push('      Serial.print("climate reason "); Serial.println((int)d.reason);');
      L.push('    }');
    }
    if (f.water) {
      L.push('');
      L.push('    const Channel *lev = channel("tank_level");');
      L.push('    const Channel *pre = channel("filter_inlet_pressure");');
      L.push('    GhaIrrigDecision ir = gha_irrigation(');
      L.push('        rad_sum_j, TRIGGER_J, last_drain_frac, DRAIN_MIN, DRAIN_MAX,');
      L.push('        lev ? lev->value : 0.0, LEVEL_MIN_M,');
      L.push('        pre ? pre->value : 0.0, PRESSURE_MAX_B,');
      L.push('        pre ? pre->q : GHA_MISSING,');
      L.push('        (long)((now / 1000UL)) - last_event_s, MIN_INTERVAL_S);');
      L.push('    if (ir.start) {');
      L.push('      /* The event itself is a sequence with its own timing and its own interlocks,');
      L.push('       * and it is not written here. What is written here is the decision to start. */');
      L.push('      last_event_s = (long)(now / 1000UL);');
      L.push('      rad_sum_j = 0.0;');
      L.push('      Serial.println("irrigation event start");');
      L.push('    }');
    }
    L.push('  }');
    L.push('');
    L.push('  if (now - last_sample_ms >= SAMPLE_MS) {');
    L.push('    last_sample_ms = now;');
    L.push('    ++seq;');
    L.push('    for (int i = 0; i < CHANNEL_N; ++i) {');
    L.push('      GhaSample s;');
    L.push('      s.seq = seq;');
    L.push('      s.t_s = (long)time(NULL);');
    L.push('      s.value = channels[i].value;');
    L.push('      s.q = channels[i].q;');
    L.push('      if (!publish_sample(s, channels[i].name)) {');
    L.push('        /* BUFFER IT. The buffer is not written here; the Raspberry Pi service shows');
    L.push('         * the same idea implemented, and the sizing is in the calculators. */');
    L.push('      }');
    L.push('    }');
    L.push('    digitalWrite(PIN_LED, !digitalRead(PIN_LED));   /* heartbeat: steady means stopped */');
    L.push('  }');
    L.push('');
    L.push('  if (!mqtt.connected()) mqtt.connect(NODE_ID);');
    L.push('  mqtt.loop();');
    L.push('}');
    L.push('');
    return { src: L.join('\n'), cols: cols };
  }

  function platformio(p, b) {
    var L = [];
    L.push('; platformio.ini — ' + p.id + ' ' + p.name);
    L.push('; Generated by the Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push(';');
    L.push('; NEVER BUILT. The PlatformIO installation on the machine that generated this has the');
    L.push('; AVR toolchain only, so the esp32 platform below has never been downloaded and none of');
    L.push('; the library versions has been resolved. They are a starting point, not a combination');
    L.push('; that has been seen to work together.');
    L.push('');
    L.push('[platformio]');
    L.push('default_envs = ' + (b.camera ? 'native_test' : 'node'));
    L.push('');
    if (!b.camera) {
      L.push('[env:node]');
      L.push('platform = espressif32');
      L.push('board = esp32dev');
      L.push('framework = arduino');
      L.push('monitor_speed = 115200');
      L.push('build_flags =');
      L.push('    -Wall');
      L.push('    -Wextra');
      L.push('    -D GHA_NODE_ID=\\"' + p.id + '\\"');
      L.push('lib_deps =');
      L.push('    knolleary/PubSubClient @ ^2.8');
      if (b.i2cCount) L.push('    robtillaart/SHT31 @ ^0.3');
      if (b.analog) L.push('    adafruit/Adafruit ADS1X15 @ ^2.4');
      if (b.hx711) L.push('    bogde/HX711 @ ^0.7');
      L.push('');
    }
    L.push('[env:native_test]');
    L.push('; The host test for the core. It has never been run here either: there is no host C++');
    L.push('; compiler on this machine, only the AVR cross compiler.');
    L.push('platform = native');
    L.push('build_flags = -std=c++11 -Wall -Wextra');
    L.push('test_framework = custom');
    L.push('');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- Pi service
     The recording service. This is the artefact that was actually run: byte-compiled with
     py_compile, then --selftest and --replay were both executed against real SQLite on
     Python 3.7.9, and the counts they printed are in the build record. */
  function piCode(p, b) {
    var mod = 'gha_' + slugVar(p.slug);
    var f = coreSrc(p, b).flags;
    var cols = [], seen = {};
    (p.ch || []).forEach(function (c) {
      var k = KIND[kindOf(c)] || {};
      cols.push([colName(c, seen), k.unit || '-', c[1]]);
    });
    var L = [];
    L.push('#!/usr/bin/env python3');
    L.push('"""' + mod + '_service.py - recording service for ' + p.id + ' ' + p.name);
    L.push('');
    L.push('Generated by the AgroRobot Academy Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('WHAT WAS DONE TO THIS FILE: it was byte-compiled with py_compile and then run twice,');
    L.push('once with --selftest and once with --replay, against real SQLite on Python 3.7.9. The');
    L.push('counts both runs printed are recorded with the file hash in the build record. It has');
    L.push('never run against a sensor, because there is no sensor and no Raspberry Pi here.');
    L.push('');
    L.push('What it does: it converts readings, attaches a quality flag to every one of them,');
    L.push('stores them with a client-generated identifier so that a resend after a reconnection');
    L.push('is idempotent, and refuses a duplicate by that identifier rather than by guessing from');
    L.push('the timestamp.');
    L.push('"""');
    L.push('');
    L.push('import argparse');
    L.push('import json');
    L.push('import math');
    L.push('import os');
    L.push('import sqlite3');
    L.push('import sys');
    L.push('import tempfile');
    L.push('');
    L.push('NODE = "' + p.id + '"');
    L.push('GENERATOR = "AgroRobot Academy Greenhouse IIMS generator ' + VERSION + ' rev ' + REV + '"');
    L.push('CLOCK_FLOOR_S = 1600000000');
    L.push('');
    L.push('OK, MISSING, STALE, RANGE, UNCAL = 0, 1, 2, 3, 4');
    L.push('QUALITY_NAME = {OK: "ok", MISSING: "missing", STALE: "stale",');
    L.push('                RANGE: "range", UNCAL: "uncalibrated"}');
    L.push('');
    L.push('# name, unit, low, high, maximum age in seconds, description');
    L.push('CHANNELS = [');
    (p.ch || []).forEach(function (c, i) {
      var kk = kindOf(c), lo = 0, hi = 100;
      if (kk === 'tmp') { lo = -40; hi = 125; }
      else if (kk === 'rh') { lo = 0; hi = 100; }
      else if (kk === 'co2') { lo = 0; hi = 5000; }
      else if (kk === 'par') { lo = 0; hi = 2000; }
      else if (kk === 'rad') { lo = 0; hi = 1500; }
      else if (kk === 'wgt') { lo = 0; hi = 200; }
      else if (kk === 'an:wind') { lo = 0; hi = 60; }
      else if (kk === 'an:vane') { lo = 0; hi = 360; }
      else if (kk === 'an:batt') { lo = 0; hi = 30; }
      else if (kk === 'an:press') { lo = 0; hi = 6; }
      else if (kk === 'an:flow') { lo = 0; hi = 20; }
      else if (kk === 'an:level') { lo = 0; hi = 3; }
      else if (kk === 'an:ec' || kk === 'an:drain') { lo = 0; hi = 15; }
      else if (kk === 'an:ph') { lo = 0; hi = 14; }
      else if (kk === 'an:tens') { lo = -85; hi = 0; }
      else if (kk === 'din') { lo = 0; hi = 1; }
      L.push('    ("' + cols[i][0] + '", "' + cols[i][1] + '", ' + lo + '.0, ' + hi + '.0, ' +
        (kk === 'wgt' ? '90' : '180') + ', "' + c[1].replace(/"/g, '') + '"),');
    });
    L.push(']');
    L.push('');
    L.push('SCHEMA = """');
    L.push('CREATE TABLE IF NOT EXISTS sample (');
    L.push('    id       TEXT PRIMARY KEY,   -- node id and sequence: what makes a resend idempotent');
    L.push('    node     TEXT NOT NULL,');
    L.push('    channel  TEXT NOT NULL,');
    L.push('    t_s      INTEGER NOT NULL,');
    L.push('    value    REAL,');
    L.push('    quality  INTEGER NOT NULL,');
    L.push('    unit     TEXT NOT NULL');
    L.push(');');
    L.push('CREATE INDEX IF NOT EXISTS sample_ch_t ON sample(channel, t_s);');
    L.push('CREATE TABLE IF NOT EXISTS event (');
    L.push('    id       TEXT PRIMARY KEY,');
    L.push('    node     TEXT NOT NULL,');
    L.push('    t_s      INTEGER NOT NULL,');
    L.push('    kind     TEXT NOT NULL,');
    L.push('    detail   TEXT NOT NULL');
    L.push(');');
    L.push('CREATE TABLE IF NOT EXISTS refused (');
    L.push('    id       TEXT NOT NULL,');
    L.push('    t_s      INTEGER NOT NULL,');
    L.push('    reason   TEXT NOT NULL');
    L.push(');');
    L.push('"""');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- conversions');
    L.push('# The same relations as the C++ core, from the same published sources. They are');
    L.push('# duplicated rather than shared because the two run on different machines, and the');
    L.push('# duplication is checked: both were written from the independent Python reference.');
    L.push('');
    L.push('def svp(t_c):');
    L.push('    """Saturation vapour pressure over water, kPa. Buck (1981) eq. 4a."""');
    L.push('    return 0.61121 * math.exp((18.678 - t_c / 234.5) * (t_c / (257.14 + t_c)))');
    L.push('');
    L.push('');
    L.push('def vpd_air(t_c, rh_pct):');
    L.push('    """Air vapour pressure deficit, kPa."""');
    L.push('    return svp(t_c) * (1.0 - rh_pct / 100.0)');
    L.push('');
    L.push('');
    L.push('def vpd_leaf(t_leaf_c, t_air_c, rh_pct):');
    L.push('    """Leaf-to-air vapour pressure deficit, kPa: what the crop actually responds to."""');
    L.push('    return svp(t_leaf_c) - svp(t_air_c) * rh_pct / 100.0');
    L.push('');
    L.push('');
    L.push('def abs_humidity(t_c, rh_pct):');
    L.push('    """Absolute humidity, g/m3, ideal gas law with Rv = 461.5 J/kgK."""');
    L.push('    e_pa = svp(t_c) * 1000.0 * rh_pct / 100.0');
    L.push('    return 1000.0 * e_pa / (461.5 * (t_c + 273.15))');
    L.push('');
    L.push('');
    L.push('def humidity_deficit(t_c, rh_pct):');
    L.push('    """How much more water this air could hold, g/m3: the screen constraint."""');
    L.push('    return abs_humidity(t_c, 100.0) - abs_humidity(t_c, rh_pct)');
    L.push('');
    L.push('');
    L.push('def ec25(ec, t_c, alpha_pct_per_k=2.0):');
    L.push('    """Conductivity referred to 25 C. A meter that compensates must not be done twice."""');
    L.push('    f = 1.0 + (alpha_pct_per_k / 100.0) * (t_c - 25.0)');
    L.push('    return ec if f == 0.0 else ec / f');
    L.push('');
    L.push('');
    L.push('def leach_fraction(applied_l, drained_l):');
    L.push('    """Drained over applied."""');
    L.push('    return 0.0 if applied_l <= 0.0 else drained_l / applied_l');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- quality');
    L.push('');
    L.push('def range_flag(value, lo, hi):');
    L.push('    """A reading outside its stated range is a fault, not a measurement."""');
    L.push('    if value is None:');
    L.push('        return MISSING');
    L.push('    if value != value:');
    L.push('        return MISSING');
    L.push('    if value < lo or value > hi:');
    L.push('        return RANGE');
    L.push('    return OK');
    L.push('');
    L.push('');
    L.push('def age_flag(age_s, max_age_s):');
    L.push('    """A reading older than its interval must not drive a decision."""');
    L.push('    if age_s is None or age_s < 0:');
    L.push('        return MISSING');
    L.push('    return STALE if age_s > max_age_s else OK');
    L.push('');
    L.push('');
    L.push('def worst(a, b):');
    L.push('    """The worse of two flags. The constant order is the severity order."""');
    L.push('    if a == OK:');
    L.push('        return b');
    L.push('    if b == OK:');
    L.push('        return a');
    L.push('    return a if a > b else b');
    L.push('');
    L.push('');
    L.push('def qualify(name, value, age_s):');
    L.push('    """Range and age together, for a channel named in CHANNELS."""');
    L.push('    for (ch, _unit, lo, hi, max_age, _desc) in CHANNELS:');
    L.push('        if ch == name:');
    L.push('            return worst(range_flag(value, lo, hi), age_flag(age_s, max_age))');
    L.push('    return MISSING');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- storage');
    L.push('');
    L.push('class Store(object):');
    L.push('    """SQLite storage. Every write is idempotent by the client-generated identifier."""');
    L.push('');
    L.push('    def __init__(self, path):');
    L.push('        self.conn = sqlite3.connect(path)');
    L.push('        self.conn.executescript(SCHEMA)');
    L.push('        self.conn.commit()');
    L.push('');
    L.push('    def close(self):');
    L.push('        self.conn.close()');
    L.push('');
    L.push('    def put_sample(self, rec):');
    L.push('        """Stores one reading. Returns True if stored, False if already present.');
    L.push('');
    L.push('        A refusal is recorded rather than discarded, because a node that resends the');
    L.push('        same identifier repeatedly is telling you something about the network.');
    L.push('        """');
    L.push('        if rec.get("t_s", 0) < CLOCK_FLOOR_S:');
    L.push('            self.conn.execute("INSERT INTO refused (id, t_s, reason) VALUES (?, ?, ?)",');
    L.push('                              (rec.get("id", ""), rec.get("t_s", 0), "clock never set"))');
    L.push('            self.conn.commit()');
    L.push('            return False');
    L.push('        try:');
    L.push('            self.conn.execute(');
    L.push('                "INSERT INTO sample (id, node, channel, t_s, value, quality, unit)"');
    L.push('                " VALUES (?, ?, ?, ?, ?, ?, ?)",');
    L.push('                (rec["id"], rec["node"], rec["channel"], rec["t_s"],');
    L.push('                 rec.get("value"), rec["quality"], rec.get("unit", "-")))');
    L.push('        except sqlite3.IntegrityError:');
    L.push('            self.conn.execute("INSERT INTO refused (id, t_s, reason) VALUES (?, ?, ?)",');
    L.push('                              (rec["id"], rec["t_s"], "duplicate identifier"))');
    L.push('            self.conn.commit()');
    L.push('            return False');
    L.push('        self.conn.commit()');
    L.push('        return True');
    L.push('');
    L.push('    def count(self, table):');
    L.push('        cur = self.conn.execute("SELECT COUNT(*) FROM " + table)');
    L.push('        return cur.fetchone()[0]');
    L.push('');
    L.push('    def quality_counts(self):');
    L.push('        cur = self.conn.execute(');
    L.push('            "SELECT quality, COUNT(*) FROM sample GROUP BY quality ORDER BY quality")');
    L.push('        return dict(cur.fetchall())');
    L.push('');
    L.push('');
    L.push('def make_record(seq, channel, unit, t_s, value, quality):');
    L.push('    """One stored reading, with the identifier generated here on the node."""');
    L.push('    return {"id": "%s-%d-%s" % (NODE, seq, channel), "node": NODE,');
    L.push('            "channel": channel, "t_s": t_s, "value": value,');
    L.push('            "quality": quality, "unit": unit}');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- self test');
    L.push('');
    L.push('def selftest():');
    L.push('    """Checks the conversions, the quality rules and the idempotent write.');
    L.push('');
    L.push('    Expected values come from the independent Python reference written before this');
    L.push('    file. Returns the number of failures.');
    L.push('    """');
    L.push('    failures = [0]');
    L.push('    checks = [0]');
    L.push('');
    L.push('    def near(what, got, want, tol=1e-9):');
    L.push('        checks[0] += 1');
    L.push('        scale = abs(want) if abs(want) > 1.0 else 1.0');
    L.push('        if abs(got - want) / scale > tol:');
    L.push('            failures[0] += 1');
    L.push('            print("FAIL %-44s got %.12g want %.12g" % (what, got, want))');
    L.push('        else:');
    L.push('            print("ok   %-44s %.12g" % (what, got))');
    L.push('');
    L.push('    def truth(what, got, want=True):');
    L.push('        checks[0] += 1');
    L.push('        if bool(got) != bool(want):');
    L.push('            failures[0] += 1');
    L.push('            print("FAIL %-44s got %r want %r" % (what, got, want))');
    L.push('        else:');
    L.push('            print("ok   %-44s %r" % (what, got))');
    L.push('');
    L.push('    print("%s self test" % NODE)');
    L.push('    near("svp(24 C)", svp(24.0), 2.9844875173134047)');
    L.push('    near("svp(18 C)", svp(18.0), 2.063908611967011)');
    L.push('    near("vpd air 24 C 70 %RH", vpd_air(24.0, 70.0), 0.8953462551940216)');
    L.push('    near("vpd leaf 26 C over 24 C 70 %RH", vpd_leaf(26.0, 24.0, 70.0), 1.2732605697615478)');
    L.push('    near("absolute humidity 24 C 70 %RH", abs_humidity(24.0, 70.0), 15.234225044892046)');
    L.push('    near("humidity deficit 24 C 70 %RH", humidity_deficit(24.0, 70.0), 6.528953590668021)');
    L.push('    near("humidity deficit 18 C 90 %RH", humidity_deficit(18.0, 90.0), 1.536038012645717)');
    L.push('    near("EC 1.9 at 14 C to 25 C", ec25(1.9, 14.0), 2.4358974358974357)');
    L.push('    near("leaching fraction 1 of 4", leach_fraction(4.0, 1.0), 0.25)');
    L.push('');
    L.push('    truth("range: inside", range_flag(20.0, -10.0, 50.0) == OK)');
    L.push('    truth("range: above", range_flag(99.0, -10.0, 50.0) == RANGE)');
    L.push('    truth("range: none", range_flag(None, -10.0, 50.0) == MISSING)');
    L.push('    truth("range: nan", range_flag(float("nan"), -10.0, 50.0) == MISSING)');
    L.push('    truth("age: fresh", age_flag(30, 180) == OK)');
    L.push('    truth("age: stale", age_flag(600, 180) == STALE)');
    L.push('    truth("age: negative", age_flag(-1, 180) == MISSING)');
    L.push('    truth("worst: ok and stale", worst(OK, STALE) == STALE)');
    L.push('    truth("worst: range beats stale", worst(RANGE, STALE) == RANGE)');
    L.push('');
    L.push('    first = CHANNELS[0][0] if CHANNELS else "none"');
    L.push('    if CHANNELS:');
    L.push('        lo, hi = CHANNELS[0][2], CHANNELS[0][3]');
    L.push('        truth("channel in range", qualify(first, (lo + hi) / 2.0, 10) == OK)');
    L.push('        truth("channel over range", qualify(first, hi + 1000.0, 10) == RANGE)');
    L.push('        truth("channel stale", qualify(first, (lo + hi) / 2.0, 100000) == STALE)');
    L.push('    truth("unknown channel is missing", qualify("not_a_channel", 1.0, 1) == MISSING)');
    L.push('');
    L.push('    path = os.path.join(tempfile.mkdtemp(prefix="gha_selftest_"), "store.sqlite")');
    L.push('    store = Store(path)');
    L.push('    rec = make_record(1, first, "-", 1700000000, 21.4, OK)');
    L.push('    truth("first write stored", store.put_sample(rec) is True)');
    L.push('    truth("same identifier refused", store.put_sample(rec) is False)');
    L.push('    truth("one row stored", store.count("sample") == 1)');
    L.push('    truth("one refusal recorded", store.count("refused") == 1)');
    L.push('    stale_clock = make_record(2, first, "-", 100, 21.4, OK)');
    L.push('    truth("unset clock refused", store.put_sample(stale_clock) is False)');
    L.push('    truth("still one row", store.count("sample") == 1)');
    L.push('    truth("two refusals recorded", store.count("refused") == 2)');
    L.push('    store.close()');
    L.push('    os.remove(path)');
    L.push('');
    L.push('    print("")');
    L.push('    print("%d checks, %d failures" % (checks[0], failures[0]))');
    L.push('    return failures[0]');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- replay');
    L.push('');
    L.push('def synthetic_batch(n):');
    L.push('    """A deterministic batch of readings, for the replay check.');
    L.push('');
    L.push('    These are generated numbers and not measurements: the point of the exercise is the');
    L.push('    storage behaviour under a resend, not the values.');
    L.push('    """');
    L.push('    rows = []');
    L.push('    t0 = 1700000000');
    L.push('    for i in range(n):');
    L.push('        for (ch, unit, lo, hi, max_age, _desc) in CHANNELS:');
    L.push('            span = hi - lo');
    L.push('            value = lo + span * (0.5 + 0.25 * math.sin(i / 7.0))');
    L.push('            age = 30 if i % 11 else 100000      # one in eleven arrives stale');
    L.push('            q = qualify(ch, value, age)');
    L.push('            rows.append(make_record(i + 1, ch, unit, t0 + i * 60, value, q))');
    L.push('    return rows');
    L.push('');
    L.push('');
    L.push('def replay(n):');
    L.push('    """Stores a batch, then stores it again, and checks that nothing was duplicated."""');
    L.push('    path = os.path.join(tempfile.mkdtemp(prefix="gha_replay_"), "store.sqlite")');
    L.push('    store = Store(path)');
    L.push('    rows = synthetic_batch(n)');
    L.push('    first_pass = sum(1 for r in rows if store.put_sample(r))');
    L.push('    second_pass = sum(1 for r in rows if store.put_sample(r))');
    L.push('    stored = store.count("sample")');
    L.push('    refused = store.count("refused")');
    L.push('    counts = store.quality_counts()');
    L.push('    store.close()');
    L.push('    os.remove(path)');
    L.push('');
    L.push('    print("%s replay of %d samples over %d channels" % (NODE, len(rows), len(CHANNELS)))');
    L.push('    print("  stored on the first pass : %d" % first_pass)');
    L.push('    print("  stored on the second pass: %d" % second_pass)');
    L.push('    print("  rows in the table        : %d" % stored)');
    L.push('    print("  refusals recorded        : %d" % refused)');
    L.push('    for q in sorted(counts):');
    L.push('        print("  quality %-13s: %d" % (QUALITY_NAME.get(q, str(q)), counts[q]))');
    L.push('    ok = (second_pass == 0 and stored == first_pass and refused == len(rows))');
    L.push('    print("  idempotent               : %s" % ("yes" if ok else "NO"))');
    L.push('    return 0 if ok else 1');
    L.push('');
    L.push('');
    L.push('def describe():');
    L.push('    """Prints the channel table, so the record can be checked against the design."""');
    L.push('    print("%s - %s" % (NODE, "' + p.name.replace(/"/g, '') + '"))');
    L.push('    print("%-28s %-10s %10s %10s %8s  %s"');
    L.push('          % ("channel", "unit", "low", "high", "max age", "description"))');
    L.push('    for (ch, unit, lo, hi, max_age, desc) in CHANNELS:');
    L.push('        print("%-28s %-10s %10.2f %10.2f %8d  %s" % (ch, unit, lo, hi, max_age, desc))');
    L.push('    print("%d channels" % len(CHANNELS))');
    L.push('');
    L.push('');
    L.push('def main(argv):');
    L.push('    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])');
    L.push('    ap.add_argument("--selftest", action="store_true",');
    L.push('                    help="check the conversions, the quality rules and the writes")');
    L.push('    ap.add_argument("--replay", type=int, metavar="N", default=0,');
    L.push('                    help="store N synthetic samples twice and check idempotence")');
    L.push('    ap.add_argument("--describe", action="store_true",');
    L.push('                    help="print the channel table")');
    L.push('    args = ap.parse_args(argv[1:])');
    L.push('    if args.describe:');
    L.push('        describe()');
    L.push('        return 0');
    L.push('    if args.selftest:');
    L.push('        return selftest()');
    L.push('    if args.replay:');
    L.push('        return replay(args.replay)');
    L.push('    ap.print_help()');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    sys.exit(main(sys.argv))');
    L.push('');
    return { src: L.join('\n'), cols: cols, mod: mod };
  }

  function systemd(p) {
    var mod = 'gha_' + slugVar(p.slug);
    var L = [];
    L.push('# gha-' + p.slug + '.service');
    L.push('# Generated by the Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('#');
    L.push('# NEVER LOADED. There is no systemd on the machine that generated this file, so the');
    L.push('# unit has never been started, enabled or validated by systemd-analyze.');
    L.push('');
    L.push('[Unit]');
    L.push('Description=' + p.id + ' ' + p.name + ' recording service');
    L.push('After=network-online.target');
    L.push('Wants=network-online.target');
    L.push('');
    L.push('# The acquisition loop is deliberately not written: there is no sensor and no');
    L.push('# Raspberry Pi on the machine that generated this, so a loop here would be fiction.');
    L.push('# As generated the unit runs the self test once and stays marked active, which is');
    L.push('# useful at commissioning and is not a recording service. Replace ExecStart with the');
    L.push('# acquisition entry point once it exists, and change Type back to simple.');
    L.push('');
    L.push('[Service]');
    L.push('Type=oneshot');
    L.push('RemainAfterExit=yes');
    L.push('User=gha');
    L.push('Group=gha');
    L.push('WorkingDirectory=/opt/gha');
    L.push('ExecStart=/usr/bin/python3 /opt/gha/' + mod + '_service.py --selftest');
    L.push('Restart=no');
    L.push('# A greenhouse node loses power. Journald must not fill the card while it is away.');
    L.push('StandardOutput=journal');
    L.push('StandardError=journal');
    L.push('# The service writes one directory and reads nothing else.');
    L.push('ProtectSystem=strict');
    L.push('ProtectHome=yes');
    L.push('PrivateTmp=yes');
    L.push('NoNewPrivileges=yes');
    L.push('ReadWritePaths=/var/lib/gha');
    L.push('');
    L.push('[Install]');
    L.push('WantedBy=multi-user.target');
    L.push('');
    return L.join('\n');
  }

  function piInstall(p) {
    var mod = 'gha_' + slugVar(p.slug);
    var L = [];
    L.push('#!/bin/sh');
    L.push('# install.sh - ' + p.id + ' ' + p.name);
    L.push('# Generated by the Greenhouse IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('#');
    L.push('# CHECKED WITH sh -n AND NEVER EXECUTED. It has never created a user, copied a file or');
    L.push('# started a service, because there is no Raspberry Pi and no systemd here.');
    L.push('#');
    L.push('# Read it before running it. It creates a system user, installs one Python file and one');
    L.push('# unit, and starts the service.');
    L.push('set -eu');
    L.push('');
    L.push('PREFIX=/opt/gha');
    L.push('STATE=/var/lib/gha');
    L.push('UNIT=gha-' + p.slug + '.service');
    L.push('SERVICE=' + mod + '_service.py');
    L.push('');
    L.push('if [ "$(id -u)" -ne 0 ]; then');
    L.push('    echo "This installer must run as root." >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('');
    L.push('if ! command -v python3 >/dev/null 2>&1; then');
    L.push('    echo "python3 is not installed." >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('');
    L.push('if ! id gha >/dev/null 2>&1; then');
    L.push('    useradd --system --home "$STATE" --shell /usr/sbin/nologin gha');
    L.push('fi');
    L.push('');
    L.push('mkdir -p "$PREFIX" "$STATE"');
    L.push('install -o root -g root -m 0644 "$SERVICE" "$PREFIX/$SERVICE"');
    L.push('install -o root -g root -m 0644 "$UNIT" "/etc/systemd/system/$UNIT"');
    L.push('chown gha:gha "$STATE"');
    L.push('chmod 0750 "$STATE"');
    L.push('');
    L.push('# Run the self test before enabling anything. An installer that starts a service it has');
    L.push('# not checked is how a broken node gets into a greenhouse.');
    L.push('if ! python3 "$PREFIX/$SERVICE" --selftest; then');
    L.push('    echo "Self test failed. Nothing has been enabled." >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('');
    L.push('systemctl daemon-reload');
    L.push('systemctl enable "$UNIT"');
    L.push('systemctl restart "$UNIT"');
    L.push('systemctl --no-pager status "$UNIT" || true');
    L.push('');
    L.push('echo "Installed. Check the journal: journalctl -u $UNIT -f"');
    L.push('');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- bill of materials */
  function bom(p, b) {
    var rows = (p.mats || []).map(function (m) { return { item: m[0], spec: m[1], qty: m[2], why: m[3] }; });
    if (b.none) {
      rows.push({ item: 'Fixings and fasteners', spec: 'Galvanised, to the fastener schedule on the drawing', qty: 'by schedule',
        why: 'A galvanised frame assembled with plain bolts rusts at every joint within a season' });
      return rows;
    }
    rows.push({ item: 'Terminal rail and terminals', spec: '35 mm DIN rail with fused field terminals', qty: '1 set',
      why: 'Field wiring lands on terminals, not on a board, so a field replacement is a screwdriver' });
    rows.push({ item: 'Cable glands', spec: 'M16, bottom face only', qty: String(Math.max(3, Math.ceil(((p.ch || []).length + (p.out || []).length) / 3) + 1)),
      why: 'One per three field channels plus the supply, all pointing down' });
    rows.push({ item: 'Screened field cable', spec: 'Twisted pair, foil screen, outdoor rated', qty: 'by run length',
      why: 'Every analogue and serial run is screened, with the screen earthed at one end only' });
    rows.push({ item: 'Breather and desiccant', spec: 'Gore-type vent plus a serviceable desiccant pocket', qty: '1 each',
      why: 'A greenhouse is a condensing environment, and condensation inside the box is what kills the board' });
    return rows;
  }
  function sha256(msg) {
    function rotr(n, x) { return (x >>> n) | (x << (32 - n)); }
    var K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var bytes = [], i;
    for (i = 0; i < msg.length; i++) {
      var c = msg.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) { bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
      else { bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push((i < 4 ? Math.floor(bitLen / Math.pow(2, 8 * i)) : 0) & 0xff);
    var W = new Array(64);
    for (var off = 0; off < bytes.length; off += 64) {
      for (i = 0; i < 16; i++) {
        W[i] = (bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3];
      }
      for (i = 16; i < 64; i++) {
        var s0 = rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3);
        var s1 = rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
      }
      var a = H[0], bq = H[1], cq = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
        var chv = (e & f) ^ (~e & g);
        var t1 = (h + S1 + chv + K[i] + W[i]) | 0;
        var S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
        var maj = (a & bq) ^ (a & cq) ^ (bq & cq);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = cq; cq = bq; bq = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + bq) | 0; H[2] = (H[2] + cq) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }

  /* ---------------------------------------------------------------- build
     One project record in, the ten artefacts out. Nothing here is cached: the tables and the
     source are regenerated from the channel list every time, which is why a pin table cannot
     drift away from the sensors it belongs to. */
  function build(item) {
    var p = typeof item === 'string' ? G.project(item) : item;
    if (!p) return null;
    var b = board(p);
    var fc = freecad(p, b);
    var nl = netlist(p, b);
    var sp = spice(p, b);
    var cr = coreSrc(p, b);
    var ct = coreTest(p, b);
    var fwd = firmware(p, b);
    var pid = piCode(p, b);
    var low = p.id.toLowerCase().replace(/-/g, '_');
    return {
      project: p, prefix: p.id, version: VERSION, revision: REV, board: b,
      architecture: architecture(p, b), roles: roles(p, b),
      cad: { parts: cadParts(p, b), macro: fc.src, params: fc.params, kind: cadKind(p),
        file: p.id + '-MEC-000.FCMacro' },
      pcb: { netlist: nl.src, comps: nl.comps, nets: nl.nets, rules: pcbRules(p, b),
        wiring: wiring(p, b), pins: pinTable(p, b), conflicts: pinConflicts(p, b),
        file: p.id + '-ELE-001.net' },
      sim: { spice: sp.src, kind: sp.kind, steps: simSteps(p, b, sp.kind), file: p.id + '-SIM-001.cir' },
      core: { src: cr.src, flags: cr.flags, test: ct.src, cases: ct.cases, check: coreCheck(p, b),
        file: 'src/gha_core.h', testFile: 'src/' + low + '_core_test.cpp',
        checkFile: 'src/' + low + '_core_check.cpp' },
      fw: { src: fwd.src, cols: fwd.cols, ini: platformio(p, b), file: 'src/main.cpp' },
      pi: { src: pid.src, unit: systemd(p), install: piInstall(p), cols: pid.cols,
        file: pid.mod + '_service.py', unitFile: 'gha-' + p.slug + '.service' },
      bom: bom(p, b)
    };
  }

  /* The ten files, with what each one is and what was actually done to it. The third column is
     the honest status, and it is the reason this table exists at all. */
  function files(c) {
    var struct = c.board.none;
    return [
      [c.cad.file, 'FreeCAD macro, Python, parametric ' + (c.cad.kind === 'frame' ? 'tunnel frame' : 'field enclosure'),
        'Checked as Python only, with py_compile. FreeCAD is not installed on the machine that generated it, so it has never been opened and no solid has ever been produced from it.'],
      [c.pcb.file, struct ? 'KiCad netlist, empty: this build declares no channels and no outputs'
        : 'KiCad netlist, ' + c.pcb.comps.length + ' components and ' + c.pcb.nets.length + ' named nets',
        struct ? 'Generated empty on purpose. There is nothing to import and nothing to check.'
          : 'Checked for balanced parentheses only. Never imported into KiCad, no footprint verified to exist in any library, no electrical rule check run, no board laid out.'],
      [c.sim.file, 'ngspice deck for the ' + c.sim.kind,
        'Never simulated: ngspice is not installed here. Every expected value in the deck was computed by hand from the component values.'],
      [c.core.file, 'Portable C++ core: psychrometry, ' + (struct ? 'geometry and loads' : 'the channel conversions') + ' and the decisions',
        'COMPILED. avr-g++ 7.3.0 at -Wall -Wextra, through the generated check translation unit which takes the address of every function. The result is in the build record.'],
      [c.core.checkFile, 'Compile-only check translation unit',
        'COMPILED, and with the header the only C++ here that was. It proves the header compiles and that every signature is usable. It asserts no value.'],
      [c.core.testFile, 'Host test, ' + c.core.cases.length + ' reference values plus every decision branch',
        'NEVER RUN. There is no host C++ compiler on this machine. The expected values come from an independent Python reference that was run, which is a different and weaker claim.'],
      [c.fw.file, struct ? 'ESP32 firmware: none, because this build has no channels'
        : 'ESP32 firmware, ' + c.fw.cols.length + ' published columns',
        struct ? 'Generated as a stub that says so. There is nothing for a controller to do here.'
          : 'NEVER COMPILED. PlatformIO here has the AVR toolchain only; there is no Xtensa compiler, so not one library name was resolved.'],
      ['platformio.ini', 'Build configuration for the board and for the native core test',
        'Never built. The library versions are a starting point, not a combination seen to work together.'],
      [c.pi.file, 'Recording service: conversions, quality, storage, duplicate refusal, self test, replay',
        'RUN. Byte-compiled with py_compile, then --selftest and --replay were both executed against real SQLite on Python 3.7.9. The counts are in the build record.'],
      [c.pi.unitFile + ' and install.sh', 'systemd unit and installer',
        'The unit was never loaded: there is no systemd here. install.sh was checked with sh -n and never executed.']
    ];
  }

  AR.ghaEng = {
    build: build, files: files, sha256: sha256, board: board, roles: roles,
    cadKind: cadKind, simKind: simKind, pinConflicts: pinConflicts,
    version: VERSION, revision: REV, pins: PINS, kinds: KIND, outKinds: OUTKIND,
    shtAddr: SHT_ADDR, muxAddr: MUX_ADDR, adcAddr: ADC_ADDR
  };
})();
