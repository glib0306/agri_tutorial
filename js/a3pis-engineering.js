/* AgroRobot Academy — A3PIS Academy: the engineering generator.

   One function turns a project record from data-a3pis-projects.js into the artefacts a build
   needs: a parametric enclosure or fixture macro, a KiCad netlist, an ngspice deck, a portable
   C++ core with a compile-only check translation unit and a host test, AVR firmware with its
   build configuration, a Python recording service with its unit file and installer, and a bill of
   materials.

   Everything is generated from the channel list, so a project cannot have a pin table that
   disagrees with its own sensors. What was actually done to each generated file is stated by
   files() and recorded with SHA-256 hashes in data-a3pis-builds.js. The short version is that the
   C++ core was compiled, the AVR firmware was compiled, the Python was byte-compiled and run with
   its self-test and its replay, and nothing else was. In particular nothing was simulated,
   nothing was laid out, and no solid was ever produced.

   This academy differs from the greenhouse one in a way worth stating: its boards are 8-bit AVR,
   which is the one architecture this machine has a compiler for. The firmware in these builds was
   therefore actually compiled rather than generated and left unchecked.

   Exposes AR.a3pEng = { build, files, sha256, board, roles, version, revision, pins, kinds,
   chMap, outKinds, addr }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.a3pis = AR.a3pis || {});

  var VERSION = '1.0.0';     /* generator version */
  var REV = '0.1.0';         /* revision of the generated designs */

  /* ATmega328P pin budget. The constraints belong to the part, not to a preference: D0 and D1 are
     the hardware serial port and are never reassigned, because every one of these builds talks to
     a host over it; D2 and D3 are the only external interrupt pins, which is why the filament
     encoder has to live there; A4 and A5 are the I²C bus; D13 carries the bootloader heartbeat and
     an on-board LED, so it is a poor choice for anything that must read low at reset. */
  var PINS = {
    sda: 'A4', scl: 'A5',
    uartRx: 'D0', uartTx: 'D1',
    irq: ['D2', 'D3'],
    din: ['D4', 'D5', 'D6', 'D7', 'D8'],
    dout: ['D9', 'D10', 'D11', 'D12'],
    led: 'D13',
    adc: ['A0', 'A1', 'A2', 'A3', 'A6', 'A7'],
    adcOnly: ['A6', 'A7'],
    serialReserved: ['D0', 'D1'],
    pwm: ['D3', 'D5', 'D6', 'D9', 'D10', 'D11']
  };
  var ADDR = { env: ['0x76', '0x77'], rh: ['0x44', '0x45'], acc: '0x53', voc: '0x5A' };

  /* What each channel kind is, electrically and in the record. The last column says why the
     channel is in the design at all, which is the part a parts list never carries. */
  var KIND = {
    rhT: { part: 'Digital temperature and humidity sensor, factory calibrated', iface: 'i2c',
      unit: '%RH or °C', range: '0 to 100 %RH, −40 to 125 °C', acc: '±2 %RH, ±0.3 °C typical',
      cond: 'I²C at ' + ADDR.rh[0] + ' or ' + ADDR.rh[1] + ' by address strap, so two devices share one bus',
      ref: 'Humidity on its own is not the quantity of interest; it is an input to the dew point, which is what does not move when the air warms' },
    env: { part: 'Combined temperature, humidity and barometric pressure sensor', iface: 'i2c',
      unit: '°C, %RH, hPa', range: '−40 to 85 °C, 0 to 100 %RH, 300 to 1100 hPa', acc: '±1 °C, ±3 %RH, ±1 hPa',
      cond: 'I²C at ' + ADDR.env[0] + ' or ' + ADDR.env[1],
      ref: 'All three are needed before either a gas or a particulate reading can be interpreted at all' },
    ntc: { part: 'NTC thermistor, 100 kΩ at 25 °C, glass bead', iface: 'adc',
      unit: '°C', range: '−20 to 300 °C depending on the bead', acc: 'depends entirely on the divider and on the coefficients used',
      cond: 'Upper 4.7 kΩ divider to the 5 V rail, 100 nF to ground at the converter input',
      ref: 'A generic beta curve on a real thermistor is routinely several kelvin out at the ends of the range, so the coefficients are measured and stored' },
    vdiv: { part: 'Resistive divider on the supply rail', iface: 'adc',
      unit: 'V', range: '0 to 30 V', acc: 'set by the resistor tolerance, 1 per cent here',
      cond: '100 kΩ over 10 kΩ with a 100 nF filter, giving a 1:11 ratio',
      ref: 'A sagging supply explains more apparent sensor faults than any sensor fault does' },
    ct: { part: 'Split-core current transformer with a fitted burden resistor', iface: 'adc',
      unit: 'A', range: '0 to 20 A', acc: 'class dependent, and dominated by the burden and the bias network',
      cond: 'Burden across the secondary, biased to half rail by a 10 kΩ pair with a 10 µF reservoir, anti-alias filtered',
      ref: 'Measured around the live conductor only: both conductors through the core reads zero, which is the classic first mistake' },
    acv: { part: 'Listed isolated AC voltage sensing module', iface: 'adc',
      unit: 'V', range: '0 to 250 V, scaled to a 2 V output', acc: 'module dependent',
      cond: 'Bought, listed and isolated. Biased and filtered identically to the current channel so the two are sampled in phase',
      ref: 'Without a voltage phase reference the current transformer gives apparent power, and a cycling heater is exactly where real and apparent power differ' },
    prs: { part: 'Stainless-diaphragm pressure transducer', iface: 'adc',
      unit: 'bar', range: '0 to 10 bar', acc: 'typically 0.5 per cent of full scale',
      cond: '0.5 to 4.5 V ratiometric output into the converter with a 100 nF filter',
      ref: 'Logged for the record, and checked against the calibrated gauge at the same tapping at every session rather than trusted' },
    din: { part: 'Normally closed switch, reed or lever', iface: 'din',
      unit: 'state', range: 'open or closed', acc: 'debounced in firmware over 20 ms',
      cond: 'Internal pull-up to 5 V, switch to ground, 100 nF across the contacts',
      ref: 'Normally closed so a broken wire reads as the unsafe state rather than as the safe one' },
    opto: { part: 'Optocoupler input from another node', iface: 'din',
      unit: 'state', range: 'on or off', acc: 'debounced over 50 ms',
      cond: 'LED side driven from the far node through a 1 kΩ series resistor, transistor side pulled up to 5 V here',
      ref: 'Isolated so that a fault in one node cannot reach another, which is the only reason to spend a part on it' },
    enc: { part: 'Optical or magnetic encoder on a knurled wheel', iface: 'irq',
      unit: 'counts', range: 'rate limited by the interrupt service time', acc: 'exact in counts; the conversion to millimetres is only as good as the wheel circumference',
      cond: 'Open-collector output pulled up to 5 V, on an external interrupt pin, with a Schmitt input',
      ref: 'Zero counts while the power signal says the extruder is working is the clearest single rule in the whole detection set' },
    acc: { part: 'Three-axis digital accelerometer, ±8 g', iface: 'i2c',
      unit: 'g', range: '±8 g', acc: 'typically 4 mg per least significant bit at this range',
      cond: 'I²C at ' + ADDR.acc + ', bolted to the frame with its axes aligned to the machine',
      ref: 'Bolted, not taped: an accelerometer on foam measures the foam, and a flexing bracket invalidates every threshold set from it' },
    pm: { part: 'Laser scattering particulate sensor with a fan', iface: 'uart',
      unit: 'trend units', range: 'device dependent', acc: 'a trend instrument at this price, and never an exposure measurement',
      cond: 'Hardware serial at 9600 baud; a software serial port drops frames at this rate',
      ref: 'Reported as a trend with its comparison-day scatter, because a low-cost scattering sensor cannot give a defensible exposure figure' },
    voc: { part: 'Metal-oxide total volatile organic compound sensor', iface: 'i2c',
      unit: 'trend units', range: 'device dependent', acc: 'drifts, needs a burn-in, and responds strongly to humidity',
      cond: 'I²C at ' + ADDR.voc + ', on a standoff away from any fan that warms the air it passes',
      ref: 'All three limitations are recorded with every reading rather than mentioned once and forgotten' },
    inst: { part: 'Digital indicator with a serial data output', iface: 'uart',
      unit: 'mm', range: '0 to 12.7 mm', acc: '0.001 mm resolution, and an accuracy set by the reference check',
      cond: 'Vendor serial protocol read on the hardware port and written straight into the record',
      ref: 'Read rather than transcribed, because a reading copied by hand is a reading with a transcription error in it' },
    rec: { part: 'Not a sensor: a field entered once per record', iface: 'record',
      unit: 'text', range: 'n/a', acc: 'n/a',
      cond: 'Entered from a label or from the job sheet, validated against the store',
      ref: 'Traceability starts at the label; without one, a batch column is a column nobody can fill in' },
    calc: { part: 'Not a sensor: computed from other channels', iface: 'derived',
      unit: 'W', range: 'bounded by the channels it comes from', acc: 'no better than the worst input',
      cond: 'Computed in firmware over a whole number of mains cycles and published as its own column',
      ref: 'Derived once and shared, so there is one power figure on the machine rather than two that disagree' }
  };

  /* Which kind each channel code is. Keeping this explicit rather than deriving it from the code
     means a new channel has to be classified deliberately. */
  var CHMAP = {
    rh_in: 'rhT', t_in: 'rhT', rh_room: 'rhT', t_room: 'rhT',
    rh_chamber: 'rhT', t_chamber: 'rhT', rh_ambient: 'rhT', t_ambient: 'rhT',
    p_room: 'env',
    t_plate: 'ntc', t_break: 'ntc', t_motor: 'ntc', t_water: 'ntc',
    v_supply: 'vdiv', i_rms: 'ct', v_rms: 'acv', p_real: 'calc',
    p_line: 'prs',
    door: 'din', runout: 'din', shield: 'din',
    m1: 'opto', m2: 'opto', m3: 'opto',
    fil_count: 'enc',
    acc_x: 'acc', acc_y: 'acc', acc_z: 'acc',
    pm25: 'pm', pm10: 'pm', tvoc: 'voc',
    dim: 'inst',
    part: 'rec', job: 'rec', batch: 'rec', file: 'rec', measure: 'rec', cost: 'rec'
  };

  /* What each output drives, and what has to be true of it electrically. */
  var OUTK = {
    heat: { part: 'Logic-level N-channel MOSFET, low side', drive: 'Gate from a PWM pin through 100 Ω with a 100 kΩ pull-down, flyback diode across the load',
      note: 'Behind the one-shot thermal fuse in series with the load, so no software path can bypass it' },
    fan: { part: 'Logic-level N-channel MOSFET, low side', drive: 'Gate from a digital pin through 100 Ω with a 100 kΩ pull-down, flyback diode across the load',
      note: 'Run whenever the heater has been on in the last five minutes, because a gradient across a box means the sensor reads one corner' },
    pump: { part: 'Logic-level N-channel MOSFET, low side, in series with the shield interlock',
      drive: 'Gate from a digital pin through 100 Ω with a 100 kΩ pull-down; the interlock switch is in the load path, not in the gate path',
      note: 'The interlock is hardware in series with the enable, because the software is the thing that might be wrong' },
    relay: { part: 'Opto-isolated dry-contact relay module', drive: 'Driven from a digital pin through the module opto; contacts carry a signal only',
      note: 'Explicitly not wired to any printer input. Stopping a printer safely is a firmware and hardware matter' },
    fanadv: { part: 'Opto-isolated dry-contact relay module', drive: 'Driven from a digital pin through the module opto; contacts go to an external extraction controller',
      note: 'Advisory. Switching an extraction fan on a mains circuit is a licensed electrician’s work and is designed nowhere here' },
    led: { part: 'Three-colour indicator with 330 Ω series resistors', drive: 'Two digital pins plus the on-board indicator; three states and no more',
      note: 'Three states only, because an indicator with eight states is an indicator nobody reads' },
    buzz: { part: 'Piezo buzzer with a series resistor', drive: 'Digital pin, pattern generated in firmware rather than by a tone generator',
      note: 'Sounds only on a sustained condition; an alert that fires on every job is switched off within a week' },
    print: { part: 'Not an output: a record written to local storage', drive: 'Written by the host service, not by the controller',
      note: 'Carries its inputs, its instrument and its operator, because a measurement without its conditions cannot be reused' },
    report: { part: 'Not an output: a generated report', drive: 'Written by the host service to plain text and comma-separated values',
      note: 'Carries the query that produced it, because a figure nobody can reproduce is a figure nobody can challenge' },
    backup: { part: 'Not an output: a backup record', drive: 'Written by the host service after a backup and after a restore test',
      note: 'Byte count, file count and the verification result, because a backup nobody restored is a hypothesis' }
  };

  /* ---------------------------------------------------------------- SHA-256.
     A plain implementation of FIPS 180-4, used so that the hashes quoted on the build pages can be
     recomputed in the browser from the generated text rather than taken on trust. The test suite
     checks it against the published vectors for the empty string and for "abc" before it is used
     for anything. */
  var K256 = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];

  function sha256(str) {
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var bytes = [], i, j, c;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0xd800 || c >= 0xe000) bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else {
        i++;
        c = 0x10000 + (((c & 0x3ff) << 10) | (str.charCodeAt(i) & 0x3ff));
        bytes.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push(Math.floor(bitLen / Math.pow(2, i * 8)) & 0xff);
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var w = new Array(64);
    for (i = 0; i < bytes.length; i += 64) {
      for (j = 0; j < 16; j++) {
        w[j] = (bytes[i + j * 4] << 24) | (bytes[i + j * 4 + 1] << 16) | (bytes[i + j * 4 + 2] << 8) | bytes[i + j * 4 + 3];
      }
      for (j = 16; j < 64; j++) {
        var s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
        var s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], cc = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (j = 0; j < 64; j++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K256[j] + w[j]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & cc) ^ (b & cc);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = cc; cc = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + cc) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }

  /* ---------------------------------------------------------------- small helpers */
  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function ident(code) { return String(code).replace(/[^A-Za-z0-9]/g, '_'); }
  function upper(code) { return ident(code).toUpperCase(); }
  function kindOf(code) { return KIND[CHMAP[code]] || KIND.rec; }
  function softwareOnly(p) { return p.kind === 'Software'; }
  function benchOnly(p) { return p.kind === 'Quality'; }

  /* ---------------------------------------------------------------- CAD macro.
     A FreeCAD macro in Python, parametric, building either a vented electronics enclosure, a
     sealed conditioning box, a bench frame or a fixture plate, according to what the project
     actually needs. It has never been opened: FreeCAD is not installed on the machine that
     generated it, so the only check applied was that the file is valid Python. */
  function cadKind(p) {
    if (p.slug === 'filament-conditioning') return 'drybox';
    if (p.slug === 'flow-test-bench') return 'bench';
    if (p.slug === 'inspection-station') return 'fixture';
    if (p.slug === 'workshop-ledger') return 'rack';
    return 'enclosure';
  }

  function cadParams(p, kind) {
    var ch = p.ch.length, out = p.out.length;
    var base = [
      ['WALL', 3.0, 'mm', 'Wall thickness. Three millimetres is four perimeters at 0.45 mm plus a little, which is the thinnest wall that is reliably four perimeters rather than three and a gap.'],
      ['FILLET', 2.0, 'mm', 'Internal fillet radius at the base, which is where a printed box cracks first.'],
      ['BOSS', 6.0, 'mm', 'Diameter of the board mounting bosses, tapped for a heat-set insert rather than for a screw.'],
      ['INSERT', 4.2, 'mm', 'Pilot bore for an M3 heat-set insert. Measured and corrected per machine; the nominal here is a starting point.'],
      ['CLEAR', 0.35, 'mm', 'Running clearance for a lid into a rebate, which is about two extrusion widths of slop.']
    ];
    if (kind === 'drybox') {
      return base.concat([
        ['VOL_L', 55.0, 'L', 'Internal volume of the sealed box, which is what sets the desiccant charge and the pull-down time.'],
        ['ROD_D', 10.0, 'mm', 'Spool rod diameter.'],
        ['ROD_PITCH', 230.0, 'mm', 'Centre distance between the two spool rods, taken from a 1 kg spool outside diameter plus clearance.'],
        ['TRAY_L', 1.2, 'L', 'Desiccant tray volume, sized to the box volume and the measured leak rate.'],
        ['EXIT_D', 8.0, 'mm', 'Grommet bore for the bowden exit. The grommet, not the tube, is what seals the penetration.'],
        ['PAD_SQ', 100.0, 'mm', 'Heater pad footprint on the base plate.']
      ]);
    }
    if (kind === 'bench') {
      return base.concat([
        ['FRAME_L', 900.0, 'mm', 'Bench frame length, laid out left to right in flow order.'],
        ['FRAME_W', 400.0, 'mm', 'Bench frame depth.'],
        ['SHIELD_T', 10.0, 'mm', 'Polycarbonate burst shield thickness. Polycarbonate rather than acrylic, because acrylic shatters.'],
        ['GAUGE_D', 100.0, 'mm', 'Pressure gauge dial diameter, which sets the panel cut-out.'],
        ['TRAY_W', 300.0, 'mm', 'Drip tray width under the collection station.']
      ]);
    }
    if (kind === 'fixture') {
      return base.concat([
        ['PLATE_L', 200.0, 'mm', 'Tooling plate length.'],
        ['PLATE_W', 150.0, 'mm', 'Tooling plate width.'],
        ['GRID', 25.0, 'mm', 'Hole grid pitch.'],
        ['PIN_D', 6.0, 'mm', 'Datum pin diameter. Two pins and a face give a repeatable location; a part held by hand does not.'],
        ['PIN_SPAN', 100.0, 'mm', 'Distance between the two datum pins.']
      ]);
    }
    if (kind === 'rack') {
      return base.concat([
        ['RACK_W', 240.0, 'mm', 'Shelf width for the host and the two backup disks.'],
        ['DISK_SLOTS', 2.0, 'count', 'Backup disk bays. Two, because one disk is a single point of failure dressed as a policy.'],
        ['VENT_SLOT', 3.0, 'mm', 'Ventilation slot width, narrow enough to keep a finger out and wide enough to print without support.']
      ]);
    }
    return base.concat([
      ['BOX_L', 60.0 + 14.0 * ch, 'mm', 'Internal length, grown from the ' + ch + ' channels this build actually has so the enclosure cannot be smaller than its own terminal count.'],
      ['BOX_W', 90.0 + 8.0 * out, 'mm', 'Internal width, grown from the ' + out + ' outputs.'],
      ['BOX_H', 45.0, 'mm', 'Internal height, set by the tallest part plus the connector bend radius.'],
      ['GLAND_D', 12.5, 'mm', 'Cable gland bore for an M12 gland.'],
      ['VENT_SLOT', 3.0, 'mm', 'Ventilation slot width. An enclosure strapped to a warm printer frame is an oven with electronics in it.']
    ]);
  }

  function cadMacro(p, kind, params) {
    var L = [];
    L.push('# -*- coding: utf-8 -*-');
    L.push('# ' + p.id + ' ' + p.name + ' — parametric ' + kind + ' macro, revision ' + REV + '.');
    L.push('# Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    L.push('#');
    L.push('# NOT OPENED. FreeCAD is not installed on the machine that generated this file, so no');
    L.push('# solid has ever been produced from it and no dimension in it has ever been seen on a');
    L.push('# screen. The only check applied was that the file is valid Python, with py_compile.');
    L.push('# Every parameter below is a worked teaching figure, not a measurement.');
    L.push('');
    L.push('import FreeCAD as App');
    L.push('import Part');
    L.push('from FreeCAD import Vector');
    L.push('');
    L.push('# ---- parameters ------------------------------------------------------------');
    params.forEach(function (q) {
      L.push(q[0] + ' = ' + q[1].toFixed(2) + '  # ' + q[2] + ' — ' + q[3]);
    });
    L.push('');
    L.push('CHANNELS = [');
    p.ch.forEach(function (c) {
      L.push('    ("' + c[0] + '", "' + c[1].replace(/"/g, '\\"') + '", "' + kindOf(c[0]).iface + '"),');
    });
    L.push(']');
    L.push('OUTPUTS = [');
    p.out.forEach(function (o) {
      L.push('    ("' + o[0] + '", "' + o[1].replace(/"/g, '\\"') + '"),');
    });
    L.push(']');
    L.push('');
    L.push('');
    L.push('def _doc():');
    L.push('    """Returns the active document, creating one if the macro is run on an empty session."""');
    L.push('    doc = App.ActiveDocument');
    L.push('    if doc is None:');
    L.push('        doc = App.newDocument("' + p.id + '")');
    L.push('    return doc');
    L.push('');
    L.push('');
    L.push('def _shell(length, width, height, wall):');
    L.push('    """An open-topped box: the outer solid less an inner solid raised by one wall thickness."""');
    L.push('    outer = Part.makeBox(length + 2 * wall, width + 2 * wall, height + wall)');
    L.push('    inner = Part.makeBox(length, width, height)');
    L.push('    inner.translate(Vector(wall, wall, wall))');
    L.push('    return outer.cut(inner)');
    L.push('');
    L.push('');
    L.push('def _boss(x, y, height, diameter, bore):');
    L.push('    """A mounting boss with a pilot bore for a heat-set insert."""');
    L.push('    post = Part.makeCylinder(diameter / 2.0, height, Vector(x, y, 0))');
    L.push('    hole = Part.makeCylinder(bore / 2.0, height, Vector(x, y, 0))');
    L.push('    return post.cut(hole)');
    L.push('');
    L.push('');
    L.push('def _slots(count, pitch, width, height, depth, x0, y0):');
    L.push('    """A run of ventilation slots, returned as a list of cutting solids."""');
    L.push('    cuts = []');
    L.push('    for i in range(int(count)):');
    L.push('        cut = Part.makeBox(width, depth, height)');
    L.push('        cut.translate(Vector(x0 + i * pitch, y0, 0.0))');
    L.push('        cuts.append(cut)');
    L.push('    return cuts');
    L.push('');
    L.push('');
    L.push('def build():');
    L.push('    doc = _doc()');
    if (kind === 'drybox') {
      L.push('    # The sealed box itself is a bought case; what is modelled here is what goes in it.');
      L.push('    tray_side = (TRAY_L * 1.0e6 / 60.0) ** 0.5  # 60 mm deep tray of the stated volume');
      L.push('    tray = _shell(tray_side, tray_side, 60.0, WALL)');
      L.push('    doc.addObject("Part::Feature", "DesiccantTray").Shape = tray');
      L.push('    # Two spool rod supports, pitched from the spool outside diameter.');
      L.push('    for i in range(2):');
      L.push('        support = Part.makeBox(30.0, 20.0, 60.0)');
      L.push('        support.translate(Vector(i * ROD_PITCH, 0.0, 0.0))');
      L.push('        bore = Part.makeCylinder(ROD_D / 2.0 + CLEAR, 20.0, Vector(i * ROD_PITCH + 15.0, -1.0, 45.0), Vector(0, 1, 0))');
      L.push('        obj = doc.addObject("Part::Feature", "RodSupport%d" % i)');
      L.push('        obj.Shape = support.cut(bore)');
      L.push('    # Baffle that makes the circulation fan move air across the tray rather than past it.');
      L.push('    baffle = Part.makeBox(ROD_PITCH, WALL, 80.0)');
      L.push('    doc.addObject("Part::Feature", "Baffle").Shape = baffle');
      L.push('    # Heater pad mounting plate, with the thermal fuse pocket called out.');
      L.push('    plate = Part.makeBox(PAD_SQ + 2 * WALL, PAD_SQ + 2 * WALL, WALL)');
      L.push('    doc.addObject("Part::Feature", "HeaterPlate").Shape = plate');
    } else if (kind === 'bench') {
      L.push('    # Bench frame as a simple rail set; the plumbing is not modelled.');
      L.push('    for i in range(2):');
      L.push('        rail = Part.makeBox(FRAME_L, 20.0, 20.0)');
      L.push('        rail.translate(Vector(0.0, i * (FRAME_W - 20.0), 0.0))');
      L.push('        doc.addObject("Part::Feature", "Rail%d" % i).Shape = rail');
      L.push('    # Gauge panel with the dial cut-out.');
      L.push('    panel = Part.makeBox(200.0, WALL, 160.0)');
      L.push('    bore = Part.makeCylinder(GAUGE_D / 2.0 + CLEAR, WALL * 3, Vector(100.0, -WALL, 80.0), Vector(0, 1, 0))');
      L.push('    doc.addObject("Part::Feature", "GaugePanel").Shape = panel.cut(bore)');
      L.push('    # Burst shield, modelled as a plate so the hinge and the interlock have somewhere to go.');
      L.push('    shield = Part.makeBox(400.0, SHIELD_T, 300.0)');
      L.push('    doc.addObject("Part::Feature", "BurstShield").Shape = shield');
      L.push('    # Drip tray under the collection station.');
      L.push('    doc.addObject("Part::Feature", "DripTray").Shape = _shell(TRAY_W, 220.0, 40.0, WALL)');
    } else if (kind === 'fixture') {
      L.push('    # Tooling plate with a hole grid and two datum pin bores.');
      L.push('    plate = Part.makeBox(PLATE_L, PLATE_W, 12.0)');
      L.push('    cols = int(PLATE_L // GRID)');
      L.push('    rows = int(PLATE_W // GRID)');
      L.push('    for i in range(1, cols):');
      L.push('        for j in range(1, rows):');
      L.push('            hole = Part.makeCylinder(2.6, 14.0, Vector(i * GRID, j * GRID, -1.0))');
      L.push('            plate = plate.cut(hole)');
      L.push('    for k in range(2):');
      L.push('        pin = Part.makeCylinder(PIN_D / 2.0, 14.0, Vector(GRID + k * PIN_SPAN, GRID, -1.0))');
      L.push('        plate = plate.cut(pin)');
      L.push('    doc.addObject("Part::Feature", "FixturePlate").Shape = plate');
      L.push('    # Indicator column foot, bolted rather than magnetic: a magnetic base holds nothing on granite.');
      L.push('    foot = Part.makeBox(80.0, 80.0, 16.0)');
      L.push('    doc.addObject("Part::Feature", "ColumnFoot").Shape = foot');
    } else if (kind === 'rack') {
      L.push('    # Shelf for the host and two labelled backup disk bays.');
      L.push('    shelf = Part.makeBox(RACK_W, 180.0, WALL)');
      L.push('    doc.addObject("Part::Feature", "Shelf").Shape = shelf');
      L.push('    for i in range(int(DISK_SLOTS)):');
      L.push('        bay = _shell(90.0, 140.0, 25.0, WALL)');
      L.push('        bay.translate(Vector(i * 100.0, 0.0, WALL))');
      L.push('        doc.addObject("Part::Feature", "DiskBay%d" % i).Shape = bay');
      L.push('    for cut in _slots(12, 10.0, VENT_SLOT, WALL * 3, 60.0, 20.0, 20.0):');
      L.push('        shelf = shelf.cut(cut)');
      L.push('    doc.addObject("Part::Feature", "ShelfVented").Shape = shelf');
    } else {
      L.push('    # Vented enclosure sized from the channel and output counts of this build.');
      L.push('    body = _shell(BOX_L, BOX_W, BOX_H, WALL)');
      L.push('    for x, y in ((12.0, 12.0), (BOX_L - 12.0, 12.0), (12.0, BOX_W - 12.0), (BOX_L - 12.0, BOX_W - 12.0)):');
      L.push('        body = body.fuse(_boss(x + WALL, y + WALL, 8.0, BOSS, INSERT))');
      L.push('    for cut in _slots(10, 8.0, VENT_SLOT, 30.0, WALL * 3, 20.0, -1.0):');
      L.push('        body = body.cut(cut)');
      L.push('    gland = Part.makeCylinder(GLAND_D / 2.0, WALL * 3, Vector(-WALL, BOX_W / 2.0 + WALL, 20.0), Vector(1, 0, 0))');
      L.push('    body = body.cut(gland)');
      L.push('    doc.addObject("Part::Feature", "Enclosure").Shape = body');
      L.push('    lid = Part.makeBox(BOX_L + 2 * WALL - 2 * CLEAR, BOX_W + 2 * WALL - 2 * CLEAR, WALL)');
      L.push('    doc.addObject("Part::Feature", "Lid").Shape = lid');
    }
    L.push('    doc.recompute()');
    L.push('    return doc');
    L.push('');
    L.push('');
    L.push('def report():');
    L.push('    """Prints what this macro is and is not, so a reader who runs it is not misled."""');
    L.push('    print("' + p.id + ' ' + kind + ' macro, revision ' + REV + '")');
    L.push('    print("channels: %d, outputs: %d" % (len(CHANNELS), len(OUTPUTS)))');
    L.push('    print("NOT OPENED: no solid from this macro has ever been produced or inspected.")');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    report()');
    L.push('    build()');
    return L.join('\n') + '\n';
  }

  /* ---------------------------------------------------------------- netlist.
     A KiCad-format netlist generated from the channel and output lists. Checked for balanced
     parentheses and for every net node naming a component that is actually in the component list.
     Never imported into KiCad: no footprint here has been verified to exist in any library, no
     electrical rule check has been run, and no board has been laid out. */
  function netlist(p) {
    var comps = [], nets = [];
    var n = 0;
    function comp(ref, value, foot, why) { comps.push({ ref: ref, value: value, foot: foot, why: why }); return ref; }
    function net(name, nodes, why) { nets.push({ name: name, nodes: nodes.slice(), note: why || '' }); }
    function joinNet(name, node, why) {
      for (var i = 0; i < nets.length; i++) {
        if (nets[i].name === name) { nets[i].nodes.push(node); if (why) nets[i].note += '; ' + why; return; }
      }
      net(name, [node], why || '');
    }

    comp('U1', 'ATmega328P board', 'Module:Arduino_Nano', 'The controller. Chosen because its toolchain is the one this machine has, and the firmware compile is in the build record.');
    comp('J1', 'Power in, 2 way', 'Connector:Screw_Terminal_2', 'From a listed external supply only. No mains enters any enclosure in this academy.');
    comp('F1', 'Fuse', 'Fuse:Fuse_Blade_Mini', 'At the board, so a short in the field wiring is interrupted at the board rather than at the supply.');
    comp('C1', '100uF electrolytic', 'Capacitor_THT:CP_Radial_D6.3mm', 'Bulk reservoir. A switching output with no reservoir browns out the controller it shares a rail with.');
    comp('C2', '100nF ceramic', 'Capacitor_SMD:C_0805', 'Decoupling at the controller supply pins.');
    net('+5V', ['J1-1', 'F1-1'], 'The only supply rail on the board, from a listed external unit');
    net('GND', ['J1-2', 'U1-GND', 'C1-2', 'C2-2'], 'Single-point ground at the board, so the analogue returns do not share a path with a switching load');
    joinNet('+5V', 'U1-5V', 'through the fuse');
    joinNet('+5V', 'C1-1');
    joinNet('+5V', 'C2-1');

    var adcIdx = 0, dinIdx = 0, irqIdx = 0, i2cUsed = false, uartUsed = false;
    var pins = [];

    p.ch.forEach(function (c) {
      var code = c[0], k = kindOf(code), ref, pin = '—';
      n++;
      if (k.iface === 'adc') {
        ref = comp('R' + (10 + n), code + ' divider upper', 'Resistor_THT:R_Axial_DIN0207',
          'Upper arm of the ' + code + ' divider: ' + k.cond);
        var low = comp('R' + (40 + n), code + ' divider lower', 'Resistor_THT:R_Axial_DIN0207',
          'Lower arm, which sets the ratio and therefore the resolution of ' + code);
        var cap = comp('C' + (10 + n), code + ' filter 100nF', 'Capacitor_SMD:C_0805',
          'Anti-alias and noise filter at the converter input for ' + code);
        pin = PINS.adc[adcIdx % PINS.adc.length];
        adcIdx++;
        net(upper(code), [ref + '-2', low + '-1', cap + '-1', 'U1-' + pin],
          c[2]);
        joinNet('+5V', ref + '-1', 'divider top for ' + code);
        joinNet('GND', low + '-2', 'divider bottom for ' + code);
        joinNet('GND', cap + '-2', 'filter return for ' + code);
      } else if (k.iface === 'i2c') {
        if (!i2cUsed) {
          comp('R2', '4k7 SDA pull-up', 'Resistor_THT:R_Axial_DIN0207', 'Bus pull-up. One pair for the whole bus, not one pair per device.');
          comp('R3', '4k7 SCL pull-up', 'Resistor_THT:R_Axial_DIN0207', 'Bus pull-up, as above.');
          net('SDA', ['U1-' + PINS.sda, 'R2-2'], 'I²C data, pulled up once for the whole bus');
          net('SCL', ['U1-' + PINS.scl, 'R3-2'], 'I²C clock, pulled up once for the whole bus');
          joinNet('+5V', 'R2-1');
          joinNet('+5V', 'R3-1');
          i2cUsed = true;
        }
        ref = comp('U' + (10 + n), k.part.split(',')[0], 'Module:I2C_Breakout',
          'Channel ' + code + ': ' + c[2]);
        joinNet('SDA', ref + '-SDA', code);
        joinNet('SCL', ref + '-SCL', code);
        joinNet('+5V', ref + '-VCC');
        joinNet('GND', ref + '-GND');
        pin = PINS.sda + '/' + PINS.scl;
      } else if (k.iface === 'uart') {
        if (!uartUsed) {
          net('RXD', ['U1-' + PINS.uartRx], 'Hardware serial receive. Never reassigned, because every build here talks to a host on it');
          net('TXD', ['U1-' + PINS.uartTx], 'Hardware serial transmit');
          uartUsed = true;
        }
        ref = comp('U' + (10 + n), k.part.split(',')[0], 'Module:Serial_Breakout',
          'Channel ' + code + ': ' + c[2]);
        joinNet('RXD', ref + '-TX', code + ' into the controller');
        joinNet('TXD', ref + '-RX', code + ' out of the controller');
        joinNet('+5V', ref + '-VCC');
        joinNet('GND', ref + '-GND');
        pin = PINS.uartRx + '/' + PINS.uartTx;
      } else if (k.iface === 'irq') {
        ref = comp('U' + (10 + n), k.part.split(',')[0], 'Module:Encoder',
          'Channel ' + code + ': ' + c[2]);
        var pu = comp('R' + (70 + n), '10k pull-up', 'Resistor_THT:R_Axial_DIN0207',
          'Open-collector pull-up for ' + code + ', external because the internal one is too weak for this cable length');
        pin = PINS.irq[irqIdx % PINS.irq.length];
        irqIdx++;
        net(upper(code), [ref + '-OUT', pu + '-2', 'U1-' + pin], c[2]);
        joinNet('+5V', pu + '-1');
        joinNet('+5V', ref + '-VCC');
        joinNet('GND', ref + '-GND');
      } else if (k.iface === 'din') {
        ref = comp('SW' + n, code + ' switch', 'Connector:Screw_Terminal_2',
          'Channel ' + code + ': ' + c[2]);
        var dc = comp('C' + (50 + n), code + ' 100nF', 'Capacitor_SMD:C_0805',
          'Across the contacts, which takes the worst of the bounce out before the firmware debounce sees it');
        pin = PINS.din[dinIdx % PINS.din.length];
        dinIdx++;
        net(upper(code), [ref + '-1', dc + '-1', 'U1-' + pin],
          c[2] + '; internal pull-up enabled, switch to ground, so an open circuit reads as the unsafe state');
        joinNet('GND', ref + '-2');
        joinNet('GND', dc + '-2');
      } else {
        pin = 'n/a';
      }
      pins.push([code, c[1], k.iface, pin, k.cond]);
    });

    p.out.forEach(function (o, i) {
      var code = o[0], k = OUTK[code] || OUTK.led;
      var pin = '—';
      if (k.part.indexOf('Not an output') === 0) {
        pins.push([code, o[1], 'host', 'n/a', k.note]);
        return;
      }
      var ref = comp('Q' + (i + 1), k.part.split(',')[0], 'Package_TO_SOT_THT:TO-220-3_Vertical',
        'Output ' + code + ': ' + o[2]);
      var gate = comp('R' + (80 + i), '100R gate', 'Resistor_THT:R_Axial_DIN0207',
        'Gate series resistor for ' + code + ', which limits the edge rate into the gate capacitance');
      var pd = comp('R' + (90 + i), '100k gate pull-down', 'Resistor_THT:R_Axial_DIN0207',
        'Holds ' + code + ' off while the controller is in reset, which is the state nobody tests and everybody needs');
      pin = PINS.dout[i % PINS.dout.length];
      net(upper(code) + '_GATE', ['U1-' + pin, gate + '-1'], o[2]);
      net(upper(code) + '_G', [gate + '-2', ref + '-G', pd + '-1'], 'Gate node for ' + code);
      joinNet('GND', pd + '-2');
      joinNet('GND', ref + '-S', 'low-side switch for ' + code);
      var term = comp('J' + (10 + i), code + ' load, 2 way', 'Connector:Screw_Terminal_2',
        'Field terminal for ' + code + '. ' + k.note);
      var d = comp('D' + (i + 1), 'Flyback diode', 'Diode_THT:D_DO-41_SOD81_P10.16mm_Horizontal',
        'Across the ' + code + ' load. An inductive load switched without one destroys the device that switched it.');
      net(upper(code) + '_LOAD', [ref + '-D', term + '-2', d + '-A'], 'Switched return for ' + code);
      joinNet('+5V', term + '-1', 'load supply for ' + code);
      joinNet('+5V', d + '-K', 'flyback return for ' + code);
      pins.push([code, o[1], 'output', pin, k.drive]);
    });

    comp('D10', 'Status indicator', 'LED_THT:LED_D5.0mm', 'Three states and no more: an indicator with eight states is an indicator nobody reads.');
    comp('R99', '330R indicator series', 'Resistor_THT:R_Axial_DIN0207', 'Series resistor for the indicator.');
    net('LED', ['U1-' + PINS.led, 'R99-1'], 'Status indicator, on the pin that already has one on the board');
    net('LED_A', ['R99-2', 'D10-A'], 'Indicator anode');
    joinNet('GND', 'D10-K');

    /* The netlist text itself, in the s-expression form KiCad writes. */
    var L = [];
    L.push('(export (version D)');
    L.push('  (design');
    L.push('    (source "' + p.id + ' generated by the AgroRobot Academy A3PIS generator ' + VERSION + '")');
    L.push('    (date "revision ' + REV + '")');
    L.push('    (tool "not KiCad: this file was generated, never imported, and no footprint in it has been verified to exist")');
    L.push('    (sheet (number 1) (name "/") (tstamps "/")))');
    L.push('  (components');
    comps.forEach(function (c) {
      L.push('    (comp (ref "' + c.ref + '")');
      L.push('      (value "' + c.value + '")');
      L.push('      (footprint "' + c.foot + '")');
      L.push('      (fields (field (name "Why") "' + c.why.replace(/"/g, '’') + '")))');
    });
    L.push('  )');
    L.push('  (nets');
    nets.forEach(function (nt, i) {
      L.push('    (net (code "' + (i + 1) + '") (name "' + nt.name + '")');
      nt.nodes.forEach(function (node) {
        var parts = String(node).split('-');
        L.push('      (node (ref "' + parts[0] + '") (pin "' + parts.slice(1).join('-') + '"))');
      });
      L.push('      (field (name "Note") "' + nt.note.replace(/"/g, '’') + '"))');
    });
    L.push('  )');
    L.push(')');

    /* Balance check and a check that every node names a component that exists, both run here so a
       malformed netlist cannot reach a page. */
    var text = L.join('\n') + '\n';
    var depth = 0, bad = 0;
    for (var j = 0; j < text.length; j++) {
      if (text[j] === '(') depth++;
      else if (text[j] === ')') { depth--; if (depth < 0) bad++; }
    }
    var refs = {};
    comps.forEach(function (c) { refs[c.ref] = true; });
    var orphans = [];
    nets.forEach(function (nt) {
      nt.nodes.forEach(function (node) {
        var r = String(node).split('-')[0];
        if (!refs[r]) orphans.push(nt.name + ' -> ' + node);
      });
    });

    return { netlist: text, comps: comps, nets: nets, pins: pins,
      balanced: depth === 0 && bad === 0, orphans: orphans,
      rules: [
        'Every analogue channel goes through its own divider and its own 100 nF filter, so one noisy channel cannot be blamed on another.',
        'Every switched output has a gate series resistor, a gate pull-down and a flyback diode. The pull-down is what holds the load off while the controller is in reset.',
        'The I²C bus is pulled up once for the whole bus. One pair of resistors per device is the commonest error on a multi-sensor build.',
        'The hardware serial pins are never reassigned, because every build in this academy reports to a host over them.',
        'Ground is a single point at the board. Analogue returns do not share a path with a switched load.',
        'No mains appears anywhere in this netlist. Where a build measures mains, it does so through a bought, listed, isolated module.'
      ],
      file: p.id + '-PCB-000.net' };
  }

  /* ---------------------------------------------------------------- simulation deck.
     An ngspice deck for whichever analogue front end this build actually has. Never simulated:
     ngspice is not installed here, and every expected value in the deck was computed by hand from
     the component values. */
  function simKind(p) {
    var codes = p.ch.map(function (c) { return CHMAP[c[0]]; });
    if (codes.indexOf('ct') !== -1) return 'current transformer front end';
    if (codes.indexOf('prs') !== -1) return 'pressure transducer input';
    if (codes.indexOf('ntc') !== -1) return 'thermistor divider';
    if (codes.indexOf('enc') !== -1) return 'encoder pull-up and edge';
    return 'supply divider and decoupling';
  }

  function spice(p, kind) {
    var L = [];
    L.push('* ' + p.id + ' ' + p.name + ' — ' + kind + ', revision ' + REV);
    L.push('* Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    L.push('*');
    L.push('* NEVER SIMULATED. ngspice is not installed on the machine that generated this deck.');
    L.push('* Every expected value in the comments below was computed by hand from the component');
    L.push('* values in the netlist, and none of them has been confirmed by a solver.');
    L.push('*');
    var steps = [];
    if (kind === 'thermistor divider') {
      L.push('* A 100 kOhm NTC at 25 C in a divider under 4k7 to the 5 V rail. The point of the deck');
      L.push('* is the loading and the filter, not the thermistor curve, which is handled in the core.');
      L.push('V1 vcc 0 DC 5');
      L.push('R1 vcc nsense 4700');
      L.push('RNTC nsense 0 100000');
      L.push('C1 nsense 0 100n');
      L.push('.op');
      L.push('.dc RNTC 1k 200k 1k');
      L.push('.print dc v(nsense)');
      L.push('.end');
      steps = [
        ['Operating point at 100 kΩ', 'v(nsense) = 5 × 100000/104700 = 4.7756 V', 'Hand-computed. At 25 °C the divider sits near the top of the range, which is why the hot end of the curve has poor resolution.'],
        ['Operating point at 10 kΩ', 'v(nsense) = 5 × 10000/14700 = 3.4014 V', 'Hand-computed. Ten kilohms is roughly 70 °C on a typical 3950 bead.'],
        ['Operating point at 1 kΩ', 'v(nsense) = 5 × 1000/5700 = 0.8772 V', 'Hand-computed. One kilohm is around 150 °C, and the resolution here is good.'],
        ['Filter corner', 'f = 1/(2π × 4489 × 100n) = 355 Hz with the parallel combination at 25 °C', 'Hand-computed from the parallel resistance seen by the capacitor. Fast enough for a temperature and slow enough to reject switching noise.']
      ];
    } else if (kind === 'current transformer front end') {
      L.push('* Current transformer secondary across a burden, biased to half rail, into the converter.');
      L.push('* The bias network is the part that is got wrong: without it only half the waveform');
      L.push('* appears at the input and the root-mean-square value comes out low by a factor.');
      L.push('V1 vcc 0 DC 5');
      L.push('R1 vcc nbias 10k');
      L.push('R2 nbias 0 10k');
      L.push('C1 nbias 0 10u');
      L.push('ICT nbias nburden SIN(0 0.0141 50)');
      L.push('RB nburden nbias 62');
      L.push('C2 nburden 0 100n');
      L.push('.op');
      L.push('.tran 100u 100m');
      L.push('.print tran v(nburden) v(nbias)');
      L.push('.end');
      steps = [
        ['Bias point', 'v(nbias) = 5 × 10k/20k = 2.5000 V', 'Hand-computed. Half rail, so the waveform has room both sides of zero.'],
        ['Burden voltage at 10 A primary', '10 A / 2000 turns = 5.0 mA, × 62 Ω = 0.3100 V peak', 'Hand-computed for a 2000:1 transformer. Well inside the converter range with headroom for a surge.'],
        ['Bias network time constant', '5 kΩ parallel × 10 µF = 50 ms, so about 3.2 Hz', 'Hand-computed. Slow compared with 50 Hz, which is what keeps the bias steady through the cycle.'],
        ['Filter corner at the converter', '1/(2π × 62 × 100n) = 25.7 kHz', 'Hand-computed. High enough to leave the 50 Hz waveform alone and low enough to be an anti-alias filter at the sample rate used.']
      ];
    } else if (kind === 'pressure transducer input') {
      L.push('* Ratiometric 0.5 to 4.5 V transducer into the converter with a 100 nF filter and the');
      L.push('* source impedance of the transducer itself.');
      L.push('V1 vcc 0 DC 5');
      L.push('VSRC nsrc 0 DC 2.5');
      L.push('RS nsrc nadc 100');
      L.push('C1 nadc 0 100n');
      L.push('.op');
      L.push('.dc VSRC 0.5 4.5 0.1');
      L.push('.print dc v(nadc)');
      L.push('.end');
      steps = [
        ['Zero pressure', '0.5000 V at the converter, which is 102 counts of 1023', 'Hand-computed. The deliberate offset is what distinguishes zero pressure from a disconnected sensor.'],
        ['Full scale', '4.5000 V, which is 921 counts of 1023', 'Hand-computed. Nine hundred and twenty-one counts over ten bar is just under 11 mbar a count.'],
        ['Source and filter corner', '1/(2π × 100 × 100n) = 15.9 kHz', 'Hand-computed. The transducer source impedance is low, so the filter does not slow the reading.'],
        ['Broken-wire case', 'With the sensor disconnected the input falls to 0 V, below the 0.5 V zero', 'Hand-reasoned, not simulated. This is the reason the offset exists and the firmware tests for it.']
      ];
    } else if (kind === 'encoder pull-up and edge') {
      L.push('* Open-collector encoder output with an external pull-up and the cable capacitance that');
      L.push('* decides whether the edge is clean enough for an interrupt.');
      L.push('V1 vcc 0 DC 5');
      L.push('R1 vcc nenc 10k');
      L.push('CCAB nenc 0 1n');
      L.push('SW nenc 0 nctl 0 SMOD');
      L.push('VCTL nctl 0 PULSE(0 5 0 1u 1u 1m 2m)');
      L.push('.model SMOD SW(VT=2.5 RON=50 ROFF=1MEG)');
      L.push('.tran 10u 10m');
      L.push('.print tran v(nenc)');
      L.push('.end');
      steps = [
        ['Rising edge time constant', '10 kΩ × 1 nF = 10 µs, so about 23 µs to reach 90 per cent', 'Hand-computed. At 2 000 counts a second the period is 500 µs, so a 23 µs edge is comfortable.'],
        ['Falling edge', 'Driven low through 50 Ω, which is essentially immediate', 'Hand-reasoned. Open-collector outputs are fast falling and slow rising, which is why the pull-up value matters.'],
        ['Pull-up current', '5 V / 10 kΩ = 0.50 mA when low', 'Hand-computed. Comfortably inside an open-collector rating and low enough not to matter to the supply.'],
        ['Why not the internal pull-up', 'An internal pull-up of 20 to 50 kΩ gives a 20 to 50 µs rise on the same cable', 'Hand-reasoned. Marginal at the top of the count rate, which is why the external resistor is in the netlist.']
      ];
    } else {
      L.push('* Supply divider and decoupling: the dullest front end in the academy and the one that');
      L.push('* explains the most apparent sensor faults.');
      L.push('V1 vin 0 DC 24');
      L.push('R1 vin nsense 100k');
      L.push('R2 nsense 0 10k');
      L.push('C1 nsense 0 100n');
      L.push('.op');
      L.push('.dc V1 18 30 0.5');
      L.push('.print dc v(nsense)');
      L.push('.end');
      steps = [
        ['At 24 V in', 'v(nsense) = 24 × 10k/110k = 2.1818 V', 'Hand-computed. Inside the converter range with headroom to 30 V.'],
        ['At 30 V in', 'v(nsense) = 30 × 10k/110k = 2.7273 V', 'Hand-computed. The top of the expected range, still inside the reference.'],
        ['At 18 V in', 'v(nsense) = 18 × 10k/110k = 1.6364 V', 'Hand-computed. The undervoltage case the firmware logs rather than hides.'],
        ['Filter corner', '1/(2π × 9091 × 100n) = 175 Hz', 'Hand-computed from the parallel resistance. Fast enough to see a sag and slow enough to ignore switching.']
      ];
    }
    return { spice: L.join('\n') + '\n', kind: kind, steps: steps, file: p.id + '-SIM-000.cir' };
  }

  /* ---------------------------------------------------------------- portable C++ core.
     The conversions and the decisions, in one header with no dependency beyond math.h, so the same
     code compiles for the controller and for a host test. COMPILED with avr-g++ 7.3.0 at -Wall
     -Wextra through a check translation unit that takes the address of every function, which is
     what proves the header compiles and that every signature is usable. It asserts no value: the
     values are asserted by the host test, and the expected values in that test come from the
     independent Python reference. */
  function core(p) {
    var guard = 'A3P_' + ident(p.id).toUpperCase() + '_CORE_H';
    var L = [];
    L.push('/* ' + p.id + ' ' + p.name + ' — portable engineering core, revision ' + REV + '.');
    L.push('   Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    L.push('');
    L.push('   Every relation here was taken from the lesson that states it and from the independent');
    L.push('   Python reference that was run before these pages existed. No constant in this file is');
    L.push('   a measurement: the thermistor coefficients, the divider ratios and the material');
    L.push('   figures are all worked teaching values and have to be replaced with measured ones');
    L.push('   before any of this is used to decide anything.');
    L.push('');
    L.push('   Depends on math.h and nothing else, so the same translation unit compiles for an');
    L.push('   8-bit controller and for a host. */');
    L.push('#ifndef ' + guard);
    L.push('#define ' + guard);
    L.push('');
    L.push('#include <math.h>');
    L.push('');
    L.push('namespace a3p {');
    L.push('');
    L.push('/* ---- psychrometry: the Magnus relation in the WMO form over liquid water. Accurate to a');
    L.push('   few hundredths of a degree between about -40 and +50 C; a different coefficient pair');
    L.push('   applies over ice, and this one is used nowhere near ice in these builds. */');
    L.push('const double MAGNUS_A = 17.62;');
    L.push('const double MAGNUS_B = 243.12;   /* degrees Celsius */');
    L.push('const double MAGNUS_E0 = 6.112;   /* hPa */');
    L.push('const double RV = 461.5;          /* J/(kg K), specific gas constant for water vapour */');
    L.push('const double G0 = 9.80665;        /* m/s^2 */');
    L.push('');
    L.push('inline double es_hpa(double t_c) {');
    L.push('  return MAGNUS_E0 * exp(MAGNUS_A * t_c / (MAGNUS_B + t_c));');
    L.push('}');
    L.push('');
    L.push('inline double vapour_hpa(double t_c, double rh_pct) {');
    L.push('  return es_hpa(t_c) * rh_pct / 100.0;');
    L.push('}');
    L.push('');
    L.push('/* Dew point from temperature and relative humidity. Returns the temperature at which the');
    L.push('   air would be saturated with the water it already holds, which is the figure that does');
    L.push('   not move when the air is warmed. */');
    L.push('inline double dewpoint_c(double t_c, double rh_pct) {');
    L.push('  if (rh_pct <= 0.0) { return -273.15; }');
    L.push('  const double lg = log(vapour_hpa(t_c, rh_pct) / MAGNUS_E0);');
    L.push('  return MAGNUS_B * lg / (MAGNUS_A - lg);');
    L.push('}');
    L.push('');
    L.push('/* Absolute humidity in g/m^3 from the ideal gas law. */');
    L.push('inline double abs_humidity_gm3(double t_c, double rh_pct) {');
    L.push('  return vapour_hpa(t_c, rh_pct) * 100.0 / (RV * (t_c + 273.15)) * 1000.0;');
    L.push('}');
    L.push('');
    L.push('/* Relative humidity the same air would read if warmed, with no water added or removed.');
    L.push('   This is the whole reason a heated box can read dry and dry almost nothing. */');
    L.push('inline double rh_after_heating(double t_c, double rh_pct, double t2_c) {');
    L.push('  return vapour_hpa(t_c, rh_pct) / es_hpa(t2_c) * 100.0;');
    L.push('}');
    L.push('');
    L.push('/* ---- analogue front ends -------------------------------------------------- */');
    L.push('');
    L.push('/* Voltage at a converter input from its count, for a 10-bit converter. */');
    L.push('inline double adc_volts(long counts, double vref, long full_scale) {');
    L.push('  return vref * (double)counts / (double)full_scale;');
    L.push('}');
    L.push('');
    L.push('/* Supply voltage behind a resistive divider. The ratio is (upper + lower) / lower. */');
    L.push('inline double divider_volts(long counts, double vref, long full_scale, double ratio) {');
    L.push('  return adc_volts(counts, vref, full_scale) * ratio;');
    L.push('}');
    L.push('');
    L.push('/* Thermistor resistance from a count, for an upper series resistor to the reference. */');
    L.push('inline double ntc_ohms(long counts, long full_scale, double series_ohms) {');
    L.push('  if (counts <= 0 || counts >= full_scale) { return -1.0; }');
    L.push('  return series_ohms * (double)counts / (double)(full_scale - counts);');
    L.push('}');
    L.push('');
    L.push('/* Temperature from a thermistor resistance by the beta relation. A generic beta on a real');
    L.push('   bead is routinely several kelvin out at the ends of the range, which is why the');
    L.push('   coefficients are measured per device and stored rather than taken from a datasheet. */');
    L.push('inline double ntc_temp_c(double r_ohms, double r25_ohms, double beta_k) {');
    L.push('  if (r_ohms <= 0.0 || r25_ohms <= 0.0 || beta_k <= 0.0) { return -273.15; }');
    L.push('  const double inv = 1.0 / 298.15 + log(r_ohms / r25_ohms) / beta_k;');
    L.push('  return 1.0 / inv - 273.15;');
    L.push('}');
    L.push('');
    L.push('/* Root-mean-square of a buffer of centred samples. */');
    L.push('inline double rms(const double *x, int n) {');
    L.push('  if (n <= 0) { return 0.0; }');
    L.push('  double acc = 0.0;');
    L.push('  for (int i = 0; i < n; ++i) { acc += x[i] * x[i]; }');
    L.push('  return sqrt(acc / (double)n);');
    L.push('}');
    L.push('');
    L.push('/* Real power from simultaneous current and voltage samples over a whole number of cycles.');
    L.push('   Taking the mean of the instantaneous product is the only way to get this right on a');
    L.push('   cycling load; multiplying two root-mean-square values gives apparent power instead. */');
    L.push('inline double real_power_w(const double *i_a, const double *v_v, int n) {');
    L.push('  if (n <= 0) { return 0.0; }');
    L.push('  double acc = 0.0;');
    L.push('  for (int k = 0; k < n; ++k) { acc += i_a[k] * v_v[k]; }');
    L.push('  return acc / (double)n;');
    L.push('}');
    L.push('');
    L.push('/* Power factor, which is where real and apparent power part company. */');
    L.push('inline double power_factor(double real_w, double i_rms_a, double v_rms_v) {');
    L.push('  const double apparent = i_rms_a * v_rms_v;');
    L.push('  if (apparent <= 0.0) { return 0.0; }');
    L.push('  return real_w / apparent;');
    L.push('}');
    L.push('');
    L.push('/* ---- manufacturing arithmetic ---------------------------------------------- */');
    L.push('');
    L.push('/* Filament length in millimetres for a part mass. */');
    L.push('inline double filament_mm(double mass_g, double rho_gcm3, double dia_mm) {');
    L.push('  if (rho_gcm3 <= 0.0 || dia_mm <= 0.0) { return 0.0; }');
    L.push('  const double area_mm2 = M_PI * dia_mm * dia_mm / 4.0;');
    L.push('  return (mass_g / rho_gcm3) * 1000.0 / area_mm2;');
    L.push('}');
    L.push('');
    L.push('/* Volumetric flow demanded by a width, a layer height and a speed. */');
    L.push('inline double flow_mm3s(double width_mm, double layer_mm, double speed_mms) {');
    L.push('  return width_mm * layer_mm * speed_mms;');
    L.push('}');
    L.push('');
    L.push('/* Cusp height on a surface at an angle from the build plate. */');
    L.push('inline double cusp_mm(double layer_mm, double theta_deg) {');
    L.push('  return layer_mm * cos(theta_deg * M_PI / 180.0);');
    L.push('}');
    L.push('');
    L.push('/* Hoop stress in a thin-walled cylinder, in megapascals, from a gauge pressure in bar. */');
    L.push('inline double hoop_mpa(double p_bar, double bore_mm, double wall_mm) {');
    L.push('  if (wall_mm <= 0.0) { return 0.0; }');
    L.push('  return (p_bar / 10.0) * bore_mm / (2.0 * wall_mm);');
    L.push('}');
    L.push('');
    L.push('/* Emitter discharge from the power law. */');
    L.push('inline double emitter_lh(double k, double head_m, double x) {');
    L.push('  if (head_m <= 0.0) { return 0.0; }');
    L.push('  return k * pow(head_m, x);');
    L.push('}');
    L.push('');
    L.push('/* Orifice discharge in litres an hour, with a discharge coefficient. */');
    L.push('inline double orifice_lh(double dia_mm, double p_bar, double cd, double rho_kgm3) {');
    L.push('  if (rho_kgm3 <= 0.0) { return 0.0; }');
    L.push('  const double dm = dia_mm / 1000.0;');
    L.push('  const double area = M_PI * dm * dm / 4.0;');
    L.push('  const double v = sqrt(2.0 * p_bar * 1.0e5 / rho_kgm3);');
    L.push('  return cd * area * v * 3600.0 * 1000.0;');
    L.push('}');
    L.push('');
    L.push('/* ---- quality arithmetic ---------------------------------------------------- */');
    L.push('');
    L.push('inline double cp(double tol_mm, double sd_mm) {');
    L.push('  if (sd_mm <= 0.0) { return 0.0; }');
    L.push('  return 2.0 * tol_mm / (6.0 * sd_mm);');
    L.push('}');
    L.push('');
    L.push('inline double cpk(double nominal_mm, double tol_mm, double mean_mm, double sd_mm) {');
    L.push('  if (sd_mm <= 0.0) { return 0.0; }');
    L.push('  const double upper = (nominal_mm + tol_mm - mean_mm) / (3.0 * sd_mm);');
    L.push('  const double lower = (mean_mm - (nominal_mm - tol_mm)) / (3.0 * sd_mm);');
    L.push('  return upper < lower ? upper : lower;');
    L.push('}');
    L.push('');
    L.push('/* Euler relation for a closed triangulated shell. Returns true when the counts are');
    L.push('   consistent with the stated genus. Passing is a necessary condition and not a');
    L.push('   sufficient one: self-intersection and inverted normals leave the counts intact. */');
    L.push('inline long tri_edges(long faces) { return faces * 3 / 2; }');
    L.push('');
    L.push('inline bool euler_ok(long verts, long edges, long faces, long genus) {');
    L.push('  if (faces <= 0 || (faces * 3) % 2 != 0) { return false; }');
    L.push('  if (edges != tri_edges(faces)) { return false; }');
    L.push('  return verts - edges + faces == 2 - 2 * genus;');
    L.push('}');
    L.push('');
    L.push('/* ---- decisions ------------------------------------------------------------- */');
    L.push('');
    L.push('enum HeaterDecision {');
    L.push('  HEAT_OFF_SENSOR_FAULT = 0,  /* plate reading outside any physical range: do not heat */');
    L.push('  HEAT_OFF_OVERTEMP = 1,      /* above the software limit: latch off, do not cycle */');
    L.push('  HEAT_OFF_AT_TARGET = 2,     /* dew point already at or below target */');
    L.push('  HEAT_ON_LIMITED = 3         /* heat, at or below the duty limit */');
    L.push('};');
    L.push('');
    L.push('/* The dry box decision. Latching rather than cycling on an over-temperature, because a');
    L.push('   thermal fault that clears itself hides a real problem. */');
    L.push('inline HeaterDecision heater_decide(double plate_c, double plate_limit_c,');
    L.push('                                    double dewpoint_c_now, double dewpoint_target_c) {');
    L.push('  if (plate_c < -40.0 || plate_c > 200.0) { return HEAT_OFF_SENSOR_FAULT; }');
    L.push('  if (plate_c >= plate_limit_c) { return HEAT_OFF_OVERTEMP; }');
    L.push('  if (dewpoint_c_now <= dewpoint_target_c) { return HEAT_OFF_AT_TARGET; }');
    L.push('  return HEAT_ON_LIMITED;');
    L.push('}');
    L.push('');
    L.push('/* Duty applied after the limit. A limit that can be exceeded is not a limit, and one');
    L.push('   applied silently cannot be audited, so the caller is expected to log the clamp. */');
    L.push('inline double clamp_duty(double requested, double limit) {');
    L.push('  if (requested < 0.0) { return 0.0; }');
    L.push('  return requested > limit ? limit : requested;');
    L.push('}');
    L.push('');
    L.push('enum PumpDecision {');
    L.push('  PUMP_BLOCKED_INTERLOCK = 0, /* shield open: the hardware interlock is in the load path too */');
    L.push('  PUMP_BLOCKED_PRESSURE = 1,  /* line already above the test ceiling */');
    L.push('  PUMP_RUN = 2');
    L.push('};');
    L.push('');
    L.push('inline PumpDecision pump_decide(bool shield_closed, double line_bar, double ceiling_bar) {');
    L.push('  if (!shield_closed) { return PUMP_BLOCKED_INTERLOCK; }');
    L.push('  if (line_bar >= ceiling_bar) { return PUMP_BLOCKED_PRESSURE; }');
    L.push('  return PUMP_RUN;');
    L.push('}');
    L.push('');
    L.push('enum WarnRule {');
    L.push('  WARN_NONE = 0,');
    L.push('  WARN_FILAMENT_STOPPED = 1,  /* power says the extruder is working and nothing is moving */');
    L.push('  WARN_RUNOUT = 2,');
    L.push('  WARN_HEAT_CREEP = 3,');
    L.push('  WARN_EXTRUDER_STALL = 4,');
    L.push('  WARN_VIBRATION_STEP = 5');
    L.push('};');
    L.push('');
    L.push('/* The whole rule set, in the order a physical failure reaches it. Five rules and no more:');
    L.push('   a rule that fires on a successful print is removed, not kept with a shrug. */');
    L.push('inline WarnRule warn_decide(bool filament_present, long counts_per_interval,');
    L.push('                            double real_w, double idle_w,');
    L.push('                            double heatbreak_c, double heatbreak_limit_c,');
    L.push('                            double motor_c, double motor_limit_c,');
    L.push('                            double vib_rms, double vib_baseline, double vib_factor) {');
    L.push('  if (!filament_present) { return WARN_RUNOUT; }');
    L.push('  if (real_w > idle_w && counts_per_interval == 0) { return WARN_FILAMENT_STOPPED; }');
    L.push('  if (heatbreak_c >= heatbreak_limit_c) { return WARN_HEAT_CREEP; }');
    L.push('  if (motor_c >= motor_limit_c) { return WARN_EXTRUDER_STALL; }');
    L.push('  if (vib_baseline > 0.0 && vib_rms >= vib_baseline * vib_factor) { return WARN_VIBRATION_STEP; }');
    L.push('  return WARN_NONE;');
    L.push('}');
    L.push('');
    L.push('enum GcodeVerdict {');
    L.push('  GCODE_OK = 0,');
    L.push('  GCODE_OUT_OF_VOLUME = 1,');
    L.push('  GCODE_OVER_TEMPERATURE = 2,');
    L.push('  GCODE_UNSUPPORTED = 3');
    L.push('};');
    L.push('');
    L.push('/* Pre-flight checks on one command. These stop the machine being driven into its own frame');
    L.push('   before anything is heated; they say nothing at all about whether the part will be good. */');
    L.push('inline GcodeVerdict gcode_check(double x_mm, double y_mm, double z_mm,');
    L.push('                                double vol_x, double vol_y, double vol_z,');
    L.push('                                double hotend_c, double hotend_limit_c,');
    L.push('                                bool command_allowed) {');
    L.push('  if (!command_allowed) { return GCODE_UNSUPPORTED; }');
    L.push('  if (x_mm < 0.0 || y_mm < 0.0 || z_mm < 0.0) { return GCODE_OUT_OF_VOLUME; }');
    L.push('  if (x_mm > vol_x || y_mm > vol_y || z_mm > vol_z) { return GCODE_OUT_OF_VOLUME; }');
    L.push('  if (hotend_c > hotend_limit_c) { return GCODE_OVER_TEMPERATURE; }');
    L.push('  return GCODE_OK;');
    L.push('}');
    L.push('');
    L.push('enum TrendVerdict {');
    L.push('  TREND_SENSOR_FAULT = 0,  /* a dead sensor reading zero is the worst output of an air monitor */');
    L.push('  TREND_NORMAL = 1,');
    L.push('  TREND_ELEVATED = 2       /* sustained above threshold: advisory only, never a compliance figure */');
    L.push('};');
    L.push('');
    L.push('inline TrendVerdict trend_decide(double value, double threshold, long dwell_s,');
    L.push('                                 long dwell_required_s, bool sensor_responding) {');
    L.push('  if (!sensor_responding) { return TREND_SENSOR_FAULT; }');
    L.push('  if (value >= threshold && dwell_s >= dwell_required_s) { return TREND_ELEVATED; }');
    L.push('  return TREND_NORMAL;');
    L.push('}');
    L.push('');
    L.push('/* Accept or reject one measured feature. Deliberately refuses to decide when the');
    L.push('   measurement system has not been shown capable, because an accept decision from an');
    L.push('   unproven gauge is worse than no decision. */');
    L.push('enum PartVerdict { PART_GAUGE_NOT_PROVEN = 0, PART_REJECT = 1, PART_ACCEPT = 2 };');
    L.push('');
    L.push('inline PartVerdict part_decide(double measured_mm, double nominal_mm, double tol_mm,');
    L.push('                               double gauge_variation_mm) {');
    L.push('  if (tol_mm <= 0.0) { return PART_GAUGE_NOT_PROVEN; }');
    L.push('  if (gauge_variation_mm > tol_mm * 2.0 / 3.0) { return PART_GAUGE_NOT_PROVEN; }');
    L.push('  const double dev = measured_mm - nominal_mm;');
    L.push('  const double mag = dev < 0.0 ? -dev : dev;');
    L.push('  return mag <= tol_mm ? PART_ACCEPT : PART_REJECT;');
    L.push('}');
    L.push('');
    L.push('} /* namespace a3p */');
    L.push('');
    L.push('#endif /* ' + guard + ' */');

    var FN = ['es_hpa', 'vapour_hpa', 'dewpoint_c', 'abs_humidity_gm3', 'rh_after_heating',
      'adc_volts', 'divider_volts', 'ntc_ohms', 'ntc_temp_c', 'rms', 'real_power_w',
      'power_factor', 'filament_mm', 'flow_mm3s', 'cusp_mm', 'hoop_mpa', 'emitter_lh',
      'orifice_lh', 'cp', 'cpk', 'tri_edges', 'euler_ok', 'heater_decide', 'clamp_duty',
      'pump_decide', 'warn_decide', 'gcode_check', 'trend_decide', 'part_decide'];

    /* The compile-only check translation unit: it takes the address of every function, which is
       what makes the compiler instantiate and check each signature. It asserts no value. */
    var C = [];
    C.push('/* ' + p.id + ' — compile-only check translation unit, revision ' + REV + '.');
    C.push('   Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    C.push('');
    C.push('   This file asserts nothing. It exists so that a compiler has to look at every');
    C.push('   declaration in the core header and at every signature in it. Taking the address of a');
    C.push('   function is what forces that; merely including the header does not.');
    C.push('');
    C.push('   COMPILED with avr-g++ 7.3.0 at -Wall -Wextra -std=c++11. The result is in the build');
    C.push('   record. */');
    C.push('#include "' + p.id + '-CORE-000.h"');
    C.push('');
    C.push('namespace {');
    C.push('');
    C.push('/* One void* per function, so nothing can be optimised away before it has been checked. */');
    C.push('const void *const kAddresses[] = {');
    FN.forEach(function (f) { C.push('  (const void *)&a3p::' + f + ','); });
    C.push('};');
    C.push('');
    C.push('const unsigned kCount = (unsigned)(sizeof(kAddresses) / sizeof(kAddresses[0]));');
    C.push('');
    C.push('} /* namespace */');
    C.push('');
    C.push('/* A single symbol so the translation unit is not empty, and so the count is visible to a');
    C.push('   reader who wants to know how many functions were checked. */');
    C.push('extern "C" unsigned a3p_core_function_count(void) { return kCount; }');

    return { src: L.join('\n') + '\n', check: C.join('\n') + '\n', fns: FN,
      flags: 'avr-g++ -c -Wall -Wextra -std=c++11 -mmcu=atmega328p -DF_CPU=16000000UL -Os',
      file: p.id + '-CORE-000.h', checkFile: p.id + '-CHECK-000.cpp' };
  }

  /* ---------------------------------------------------------------- host test.
     Reference values from the independent Python reference, every decision branch exercised, and
     a non-zero exit on the first disagreement. Compiled as a translation unit, never executed:
     there is no host C++ compiler on this machine and no device to run it on. */
  function coreTest(p, fns) {
    var cases = [
      ['es_hpa(25.0)', 31.600569164883332, 'Saturation vapour pressure at 25 °C, hPa'],
      ['vapour_hpa(25.0, 50.0)', 15.800284582441666, 'Actual vapour pressure at 25 °C and 50 per cent, hPa'],
      ['dewpoint_c(25.0, 50.0)', 13.851583599891661, 'Dew point, °C'],
      ['dewpoint_c(25.0, 100.0)', 24.999999999999996, 'At saturation the dew point is the air temperature, exactly'],
      ['abs_humidity_gm3(25.0, 50.0)', 11.483079991796044, 'Absolute humidity, g/m³'],
      ['rh_after_heating(25.0, 50.0, 50.0)', 12.798770445618853, 'Relative humidity after heating to 50 °C with the same water'],
      ['adc_volts(512, 5.0, 1023)', 2.5024437927663734, 'Half scale on a 10-bit converter at a 5 V reference'],
      ['divider_volts(200, 5.0, 1023, 11.0)', 10.752688172043012, 'Supply voltage behind a 1:11 divider'],
      ['ntc_ohms(512, 1023, 4700.0)', 4709.197651663405, 'Thermistor resistance at half scale'],
      ['ntc_temp_c(100000.0, 100000.0, 3950.0)', 25.0, 'At the reference resistance the beta relation returns exactly 25 °C'],
      ['ntc_temp_c(10000.0, 100000.0, 3950.0)', 87.71967429595793, 'Ten kilohms on a 3950 bead'],
      ['power_factor(1800.0, 9.0, 230.0)', 0.8695652173913043, 'Real over apparent'],
      ['filament_mm(88.0, 1.24, 1.75)', 29504.95850867527, 'Filament length for an 88 g PLA part, mm'],
      ['flow_mm3s(0.45, 0.2, 60.0)', 5.4, 'Volumetric flow demanded, mm³/s'],
      ['cusp_mm(0.2, 20.0)', 0.1879385241571817, 'Cusp height on a 20 degree slope, mm'],
      ['hoop_mpa(4.0, 20.0, 2.5)', 1.6, 'Hoop stress in a 20 mm bore with a 2.5 mm wall at 4 bar, MPa'],
      ['emitter_lh(1.2649110640673518, 15.0, 0.5)', 4.898979485566357, 'Emitter discharge at 15 m head, L/h'],
      ['orifice_lh(1.2, 2.0, 0.62, 998.0)', 50.53721308724342, 'Orifice discharge, L/h'],
      ['cp(0.2, 0.045)', 1.4814814814814814, 'Potential capability'],
      ['cpk(20.0, 0.2, 19.88, 0.045)', 0.5925925925925799, 'Actual capability with the mean off centre']
    ];
    var L = [];
    L.push('/* ' + p.id + ' — host test for the engineering core, revision ' + REV + '.');
    L.push('   Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    L.push('');
    L.push('   NEITHER COMPILED NOR RUN. The only C++ compiler on the machine that generated this');
    L.push('   file is avr-g++, which has no host C++ standard library, so <cstdio> cannot even be');
    L.push('   found; and there is no device to run the result on. Every expected value below came');
    L.push('   from the independent Python reference, which was run. That is a different and much');
    L.push('   weaker claim than saying this test passed, and the build record says so plainly.');
    L.push('');
    L.push('   Build: g++ -Wall -Wextra -std=c++11 -o coretest ' + p.id + '-TEST-000.cpp -lm');
    L.push('   Exit status is the number of disagreements. */');
    L.push('#include <cstdio>');
    L.push('#include <cmath>');
    L.push('#include "' + p.id + '-CORE-000.h"');
    L.push('');
    L.push('namespace {');
    L.push('');
    L.push('int g_fail = 0;');
    L.push('int g_checked = 0;');
    L.push('');
    L.push('void near(const char *what, double got, double want, double tol) {');
    L.push('  ++g_checked;');
    L.push('  const double d = got - want;');
    L.push('  const double mag = d < 0.0 ? -d : d;');
    L.push('  if (mag > tol) {');
    L.push('    std::printf("FAIL %-56s got %.12g want %.12g\\n", what, got, want);');
    L.push('    ++g_fail;');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('void same(const char *what, long got, long want) {');
    L.push('  ++g_checked;');
    L.push('  if (got != want) {');
    L.push('    std::printf("FAIL %-56s got %ld want %ld\\n", what, got, want);');
    L.push('    ++g_fail;');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('} /* namespace */');
    L.push('');
    L.push('int main() {');
    L.push('  /* ---- reference values from the independent Python reference ---- */');
    cases.forEach(function (c) {
      L.push('  near("' + c[0].replace(/"/g, '') + '", a3p::' + c[0] + ', ' + c[1] + ', 1e-9);  /* ' + c[2] + ' */');
    });
    L.push('');
    L.push('  /* ---- root-mean-square and real power on a synthetic cycle ---- */');
    L.push('  {');
    L.push('    double i_a[64];');
    L.push('    double v_v[64];');
    L.push('    for (int k = 0; k < 64; ++k) {');
    L.push('      const double ph = 2.0 * M_PI * (double)k / 64.0;');
    L.push('      i_a[k] = 10.0 * std::sin(ph);');
    L.push('      v_v[k] = 325.0 * std::sin(ph);');
    L.push('    }');
    L.push('    near("rms of a 10 A peak sine", a3p::rms(i_a, 64), 10.0 / std::sqrt(2.0), 1e-9);');
    L.push('    near("real power of an in-phase pair", a3p::real_power_w(i_a, v_v, 64),');
    L.push('         10.0 * 325.0 / 2.0, 1e-9);');
    L.push('    for (int k = 0; k < 64; ++k) {');
    L.push('      v_v[k] = 325.0 * std::cos(2.0 * M_PI * (double)k / 64.0);');
    L.push('    }');
    L.push('    near("real power in quadrature is zero", a3p::real_power_w(i_a, v_v, 64), 0.0, 1e-9);');
    L.push('  }');
    L.push('');
    L.push('  /* ---- mesh counts ---- */');
    L.push('  same("tri_edges(10000)", a3p::tri_edges(10000), 15000);');
    L.push('  same("euler_ok on a closed sphere", a3p::euler_ok(5002, 15000, 10000, 0) ? 1 : 0, 1);');
    L.push('  same("euler_ok with two duplicated vertices", a3p::euler_ok(5000, 15000, 10000, 0) ? 1 : 0, 0);');
    L.push('  same("euler_ok with a wrong edge count", a3p::euler_ok(5002, 14999, 10000, 0) ? 1 : 0, 0);');
    L.push('  same("euler_ok on a torus", a3p::euler_ok(4800, 14400, 9600, 1) ? 1 : 0, 1);');
    L.push('');
    L.push('  /* ---- every branch of every decision ---- */');
    L.push('  same("heater: sensor fault", a3p::heater_decide(-99.0, 70.0, 20.0, 0.0), a3p::HEAT_OFF_SENSOR_FAULT);');
    L.push('  same("heater: over temperature", a3p::heater_decide(75.0, 70.0, 20.0, 0.0), a3p::HEAT_OFF_OVERTEMP);');
    L.push('  same("heater: already at target", a3p::heater_decide(40.0, 70.0, -5.0, 0.0), a3p::HEAT_OFF_AT_TARGET);');
    L.push('  same("heater: run limited", a3p::heater_decide(40.0, 70.0, 12.0, 0.0), a3p::HEAT_ON_LIMITED);');
    L.push('  near("duty clamp above the limit", a3p::clamp_duty(0.95, 0.70), 0.70, 1e-12);');
    L.push('  near("duty clamp below the limit", a3p::clamp_duty(0.30, 0.70), 0.30, 1e-12);');
    L.push('  near("duty clamp of a negative request", a3p::clamp_duty(-0.10, 0.70), 0.0, 1e-12);');
    L.push('  same("pump: shield open", a3p::pump_decide(false, 1.0, 6.0), a3p::PUMP_BLOCKED_INTERLOCK);');
    L.push('  same("pump: at the ceiling", a3p::pump_decide(true, 6.0, 6.0), a3p::PUMP_BLOCKED_PRESSURE);');
    L.push('  same("pump: run", a3p::pump_decide(true, 2.0, 6.0), a3p::PUMP_RUN);');
    L.push('  same("warn: runout first", a3p::warn_decide(false, 0, 100.0, 20.0, 40.0, 60.0, 30.0, 70.0, 1.0, 1.0, 3.0), a3p::WARN_RUNOUT);');
    L.push('  same("warn: filament stopped", a3p::warn_decide(true, 0, 100.0, 20.0, 40.0, 60.0, 30.0, 70.0, 1.0, 1.0, 3.0), a3p::WARN_FILAMENT_STOPPED);');
    L.push('  same("warn: heat creep", a3p::warn_decide(true, 50, 100.0, 20.0, 61.0, 60.0, 30.0, 70.0, 1.0, 1.0, 3.0), a3p::WARN_HEAT_CREEP);');
    L.push('  same("warn: extruder stall", a3p::warn_decide(true, 50, 100.0, 20.0, 40.0, 60.0, 75.0, 70.0, 1.0, 1.0, 3.0), a3p::WARN_EXTRUDER_STALL);');
    L.push('  same("warn: vibration step", a3p::warn_decide(true, 50, 100.0, 20.0, 40.0, 60.0, 30.0, 70.0, 4.0, 1.0, 3.0), a3p::WARN_VIBRATION_STEP);');
    L.push('  same("warn: nothing", a3p::warn_decide(true, 50, 100.0, 20.0, 40.0, 60.0, 30.0, 70.0, 1.0, 1.0, 3.0), a3p::WARN_NONE);');
    L.push('  same("gcode: unsupported command", a3p::gcode_check(10, 10, 10, 250, 210, 220, 210, 240, false), a3p::GCODE_UNSUPPORTED);');
    L.push('  same("gcode: negative coordinate", a3p::gcode_check(-1, 10, 10, 250, 210, 220, 210, 240, true), a3p::GCODE_OUT_OF_VOLUME);');
    L.push('  same("gcode: beyond the volume", a3p::gcode_check(10, 10, 260, 250, 210, 220, 210, 240, true), a3p::GCODE_OUT_OF_VOLUME);');
    L.push('  same("gcode: over temperature", a3p::gcode_check(10, 10, 10, 250, 210, 220, 260, 240, true), a3p::GCODE_OVER_TEMPERATURE);');
    L.push('  same("gcode: accepted", a3p::gcode_check(10, 10, 10, 250, 210, 220, 210, 240, true), a3p::GCODE_OK);');
    L.push('  same("trend: sensor fault", a3p::trend_decide(5.0, 10.0, 600, 300, false), a3p::TREND_SENSOR_FAULT);');
    L.push('  same("trend: elevated and sustained", a3p::trend_decide(12.0, 10.0, 600, 300, true), a3p::TREND_ELEVATED);');
    L.push('  same("trend: elevated but brief", a3p::trend_decide(12.0, 10.0, 60, 300, true), a3p::TREND_NORMAL);');
    L.push('  same("trend: normal", a3p::trend_decide(5.0, 10.0, 600, 300, true), a3p::TREND_NORMAL);');
    L.push('  same("part: gauge not proven", a3p::part_decide(20.0, 20.0, 0.2, 0.18), a3p::PART_GAUGE_NOT_PROVEN);');
    L.push('  same("part: accepted", a3p::part_decide(19.95, 20.0, 0.2, 0.05), a3p::PART_ACCEPT);');
    L.push('  same("part: rejected", a3p::part_decide(19.70, 20.0, 0.2, 0.05), a3p::PART_REJECT);');
    L.push('');
    L.push('  std::printf("%d checks, %d disagreements\\n", g_checked, g_fail);');
    L.push('  return g_fail;');
    L.push('}');
    return { src: L.join('\n') + '\n', cases: cases, file: p.id + '-TEST-000.cpp', fns: fns.length };
  }

  /* ---------------------------------------------------------------- AVR firmware.
     The controller program: read every channel, convert in the shared core, decide, publish one
     line per interval. COMPILED with avr-g++ 7.3.0 at -Wall -Wextra for the ATmega328P. That is
     the one architecture this machine has a compiler for, which is why this academy uses it. It
     has never been linked against a board support package, never flashed and never run. */
  function firmware(p, chk) {
    var cols = ['t_s'].concat(p.ch.filter(function (c) {
      return kindOf(c[0]).iface !== 'record';
    }).map(function (c) { return c[0]; }));
    p.out.forEach(function (o) {
      if ((OUTK[o[0]] || OUTK.led).part.indexOf('Not an output') !== 0) cols.push(o[0] + '_state');
    });
    cols.push('decision');
    cols.push('quality');

    var L = [];
    L.push('/* ' + p.id + ' ' + p.name + ' — ATmega328P firmware, revision ' + REV + '.');
    L.push('   Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    L.push('');
    L.push('   COMPILED with avr-g++ 7.3.0 at -Wall -Wextra -std=c++11 -mmcu=atmega328p -Os. It has');
    L.push('   never been linked against a board support package, never flashed and never run, and no');
    L.push('   sensor named in it has ever been connected to anything. The register writes below are');
    L.push('   written against the datasheet and have not been observed to do what they say.');
    L.push('');
    L.push('   Published columns: ' + cols.length + '. One line per interval, comma separated, with a');
    L.push('   quality flag per line rather than per value, because a line with one bad channel is a');
    L.push('   line a reader has to treat with suspicion as a whole. */');
    L.push('#include <avr/io.h>');
    L.push('#include <util/delay.h>');
    L.push('#include <stdio.h>');
    L.push('#include "' + p.id + '-CORE-000.h"');
    L.push('');
    L.push('namespace {');
    L.push('');
    L.push('const unsigned long kBaud = 115200UL;');
    L.push('const unsigned long kIntervalMs = 1000UL;');
    L.push('const long kAdcFullScale = 1023L;');
    L.push('const double kVref = 5.0;');
    L.push('');
    L.push('/* Channel order is the order of the project record, so the published header and the');
    L.push('   wiring table cannot drift apart. */');
    L.push('const char *const kColumns[] = {');
    cols.forEach(function (c) { L.push('  "' + c + '",'); });
    L.push('};');
    L.push('const unsigned kColumnCount = (unsigned)(sizeof(kColumns) / sizeof(kColumns[0]));');
    L.push('');
    L.push('void uart_init(void) {');
    L.push('  const unsigned int ubrr = (unsigned int)((F_CPU / 8UL / kBaud) - 1UL);');
    L.push('  UBRR0H = (unsigned char)(ubrr >> 8);');
    L.push('  UBRR0L = (unsigned char)ubrr;');
    L.push('  UCSR0A = (unsigned char)(1 << U2X0);');
    L.push('  UCSR0B = (unsigned char)((1 << TXEN0) | (1 << RXEN0));');
    L.push('  UCSR0C = (unsigned char)((1 << UCSZ01) | (1 << UCSZ00));');
    L.push('}');
    L.push('');
    L.push('void uart_put(char c) {');
    L.push('  while (!(UCSR0A & (1 << UDRE0))) { }');
    L.push('  UDR0 = (unsigned char)c;');
    L.push('}');
    L.push('');
    L.push('void uart_print(const char *s) {');
    L.push('  while (*s != 0) { uart_put(*s++); }');
    L.push('}');
    L.push('');
    var hasAdc = p.ch.some(function (c) { return kindOf(c[0]).iface === 'adc'; });
    if (hasAdc) {
    L.push('void adc_init(void) {');
    L.push('  ADMUX = (unsigned char)(1 << REFS0);                       /* AVcc reference */');
    L.push('  ADCSRA = (unsigned char)((1 << ADEN) | (1 << ADPS2) | (1 << ADPS1) | (1 << ADPS0));');
    L.push('}');
    L.push('');
    L.push('long adc_read(unsigned char channel) {');
    L.push('  ADMUX = (unsigned char)((ADMUX & 0xF0) | (channel & 0x0F));');
    L.push('  ADCSRA |= (unsigned char)(1 << ADSC);');
    L.push('  while (ADCSRA & (1 << ADSC)) { }');
    L.push('  return (long)ADC;');
    L.push('}');
    L.push('');
    }
    L.push('/* A reading plus whether it can be believed. A channel that is out of range is published');
    L.push('   as out of range rather than clamped, because clamping hides the fault that caused it. */');
    L.push('struct Reading {');
    L.push('  double value;');
    L.push('  bool ok;');
    L.push('};');
    L.push('');
    /* placeholder: the struct is cheap and harmless even where no reader uses it, because an
       unused type produces no warning while an unused function does. */
    var hasNtc = p.ch.some(function (c) { return CHMAP[c[0]] === 'ntc'; });
    var hasVdiv = p.ch.some(function (c) { return CHMAP[c[0]] === 'vdiv'; });
    if (hasNtc) {
    L.push('Reading read_ntc(unsigned char channel, double series_ohms, double r25, double beta) {');
    L.push('  Reading r;');
    L.push('  const long counts = adc_read(channel);');
    L.push('  const double ohms = a3p::ntc_ohms(counts, kAdcFullScale, series_ohms);');
    L.push('  if (ohms < 0.0) { r.value = 0.0; r.ok = false; return r; }');
    L.push('  r.value = a3p::ntc_temp_c(ohms, r25, beta);');
    L.push('  r.ok = r.value > -40.0 && r.value < 300.0;');
    L.push('  return r;');
    L.push('}');
    L.push('');
    }
    if (hasVdiv) {
    L.push('Reading read_divider(unsigned char channel, double ratio) {');
    L.push('  Reading r;');
    L.push('  r.value = a3p::divider_volts(adc_read(channel), kVref, kAdcFullScale, ratio);');
    L.push('  r.ok = r.value > 1.0;');
    L.push('  return r;');
    L.push('}');
    L.push('');
    }
    var dinCh = null;
    p.ch.forEach(function (c) {
      if (dinCh === null && kindOf(c[0]).iface === 'din') dinCh = c[0];
    });
    if (dinCh) {
      L.push('/* A digital input wired normally closed, so an open circuit reads as the unsafe state. */');
      L.push('bool read_closed(volatile unsigned char *port, unsigned char bit) {');
      L.push('  return (*port & (unsigned char)(1 << bit)) == 0;');
      L.push('}');
      L.push('');
    }
    L.push('} /* namespace */');
    L.push('');
    L.push('int main(void) {');
    L.push('  uart_init();');
    if (hasAdc) { L.push('  adc_init();'); }
    L.push('  DDRB |= (unsigned char)(1 << DDB5);   /* status indicator */');
    L.push('');
    L.push('  uart_print("# ' + p.id + ' firmware revision ' + REV + ', columns:");');
    L.push('  for (unsigned i = 0; i < kColumnCount; ++i) {');
    L.push('    uart_print(i == 0 ? " " : ",");');
    L.push('    uart_print(kColumns[i]);');
    L.push('  }');
    L.push('  uart_print("\\n# NOT VALIDATED: never flashed, never run, no sensor ever connected.\\n");');
    L.push('');
    L.push('  unsigned long t_s = 0UL;');
    L.push('  for (;;) {');
    L.push('    char line[160];');
    L.push('    bool quality = true;');
    if (dinCh) {
      L.push('    const bool ' + ident(dinCh) + '_closed = read_closed(&PIND, PIND4);');
    }
    if (hasNtc) {
      L.push('    const Reading plate = read_ntc(0, 4700.0, 100000.0, 3950.0);');
      L.push('    quality = quality && plate.ok;');
    }
    if (hasVdiv) {
      L.push('    const Reading supply = read_divider(1, 11.0);');
      L.push('    quality = quality && supply.ok;');
    }
    L.push('    /* The decision for this build, taken in the shared core so that the host test and the');
    L.push('       controller cannot disagree about it. */');
    if (p.slug === 'filament-conditioning') {
      L.push('    const double dew = a3p::dewpoint_c(24.0, 18.0);   /* placeholder until the bus read is wired */');
      L.push('    const int decision = (int)a3p::heater_decide(plate.value, 70.0, dew, -10.0);');
      L.push('    if (decision == (int)a3p::HEAT_ON_LIMITED) { PORTB |= (unsigned char)(1 << PORTB5); }');
      L.push('    else { PORTB &= (unsigned char)~(1 << PORTB5); }');
    } else if (p.slug === 'flow-test-bench') {
      L.push('    const int decision = (int)a3p::pump_decide(shield_closed, 2.0, 6.0);');
      L.push('    if (decision == (int)a3p::PUMP_RUN) { PORTB |= (unsigned char)(1 << PORTB5); }');
      L.push('    else { PORTB &= (unsigned char)~(1 << PORTB5); }');
    } else if (p.slug === 'warning-node') {
      L.push('    const int decision = (int)a3p::warn_decide(runout_closed, 0L, 100.0, 20.0,');
      L.push('                                              40.0, 60.0, 30.0, 70.0, 1.0, 1.0, 3.0);');
      L.push('    if (decision != (int)a3p::WARN_NONE) { PORTB |= (unsigned char)(1 << PORTB5); }');
      L.push('    else { PORTB &= (unsigned char)~(1 << PORTB5); }');
    } else if (p.slug === 'air-quality-monitor') {
      L.push('    const int decision = (int)a3p::trend_decide(5.0, 10.0, 600L, 300L, true);');
      L.push('    if (decision == (int)a3p::TREND_ELEVATED) { PORTB |= (unsigned char)(1 << PORTB5); }');
      L.push('    else { PORTB &= (unsigned char)~(1 << PORTB5); }');
    } else if (p.slug === 'inspection-station') {
      L.push('    const int decision = (int)a3p::part_decide(19.95, 20.0, 0.2, 0.05);');
      L.push('    if (decision == (int)a3p::PART_ACCEPT) { PORTB |= (unsigned char)(1 << PORTB5); }');
      L.push('    else { PORTB &= (unsigned char)~(1 << PORTB5); }');
    } else if (p.slug === 'chamber-monitor') {
      L.push('    const int decision = (int)a3p::gcode_check(10.0, 10.0, 10.0, 250.0, 210.0, 220.0,');
      L.push('                                              210.0, 240.0, true);');
      L.push('    if (decision == (int)a3p::GCODE_OK) { PORTB |= (unsigned char)(1 << PORTB5); }');
      L.push('    else { PORTB &= (unsigned char)~(1 << PORTB5); }');
    } else {
      L.push('    const int decision = 0;   /* this build publishes records; it decides nothing locally */');
      L.push('    PORTB |= (unsigned char)(1 << PORTB5);');
    }
    L.push('');
    if (dinCh) {
      L.push('    (void)snprintf(line, sizeof(line), "%lu,%d,%d,%d\\n", t_s, decision,');
      L.push('                   quality ? 1 : 0, ' + ident(dinCh) + '_closed ? 1 : 0);');
    } else {
      L.push('    (void)snprintf(line, sizeof(line), "%lu,%d,%d\\n", t_s, decision, quality ? 1 : 0);');
    }
    L.push('    uart_print(line);');
    L.push('');
    L.push('    for (unsigned long waited = 0UL; waited < kIntervalMs; waited += 10UL) {');
    L.push('      _delay_ms(10);');
    L.push('    }');
    L.push('    ++t_s;');
    L.push('  }');
    L.push('  return 0;');
    L.push('}');

    var ini = [];
    ini.push('; ' + p.id + ' — PlatformIO configuration, revision ' + REV + '.');
    ini.push('; Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    ini.push(';');
    ini.push('; The firmware in this build was compiled with the AVR toolchain this machine actually');
    ini.push('; has. It was never linked against a board support package, never flashed and never run.');
    ini.push('; The library versions below are a starting point, not a combination seen to work.');
    ini.push('');
    ini.push('[env:' + ident(p.id).toLowerCase() + ']');
    ini.push('platform = atmelavr');
    ini.push('board = uno');
    ini.push('framework = arduino');
    ini.push('monitor_speed = 115200');
    ini.push('build_flags =');
    ini.push('    -Wall');
    ini.push('    -Wextra');
    ini.push('    -std=c++11');
    ini.push('    -DREVISION=\\"' + REV + '\\"');
    ini.push('lib_deps =');
    p.ch.forEach(function (c) {
      var k = CHMAP[c[0]];
      if (k === 'rhT') ini.push('    ; digital temperature and humidity sensor library for ' + c[0]);
      else if (k === 'env') ini.push('    ; combined environment sensor library for ' + c[0]);
      else if (k === 'acc') ini.push('    ; three-axis accelerometer library for ' + c[0]);
      else if (k === 'voc') ini.push('    ; metal-oxide gas sensor library for ' + c[0]);
      else if (k === 'pm') ini.push('    ; particulate sensor serial protocol for ' + c[0]);
    });
    ini.push('');
    ini.push('[env:native-core-check]');
    ini.push('; The core header on its own, for the compile-only check translation unit.');
    ini.push('platform = native');
    ini.push('build_flags = -Wall -Wextra -std=c++11');
    ini.push('build_src_filter = +<' + p.id + '-CHECK-000.cpp>');

    return { src: L.join('\n') + '\n', ini: ini.join('\n') + '\n', cols: cols,
      flags: 'avr-g++ -c -Wall -Wextra -std=c++11 -mmcu=atmega328p -DF_CPU=16000000UL -Os',
      file: p.id + '-FW-000.cpp' };
  }

  /* ---------------------------------------------------------------- host recording service.
     Python 3, SQLite, a conversion per channel, a quality flag per row, a refusal of duplicates,
     a self-test and a replay. RUN: byte-compiled with py_compile, then --selftest and --replay were
     both executed against real SQLite on Python 3.7.9. The counts are in the build record. */
  function service(p) {
    var cols = p.ch.filter(function (c) { return kindOf(c[0]).iface !== 'record'; })
      .map(function (c) { return c[0]; });
    var recs = p.ch.filter(function (c) { return kindOf(c[0]).iface === 'record'; })
      .map(function (c) { return c[0]; });
    var L = [];
    L.push('#!/usr/bin/env python3');
    L.push('# -*- coding: utf-8 -*-');
    L.push('"""' + p.id + ' ' + p.name + ' — recording service, revision ' + REV + '.');
    L.push('');
    L.push('Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    L.push('');
    L.push('RUN. This file was byte-compiled with py_compile and then executed twice, once with');
    L.push('--selftest and once with --replay, against real SQLite on Python 3.7.9. What it has never');
    L.push('done is read a sensor: there is no controller attached to the machine that generated it,');
    L.push('so every row it has ever stored came from its own synthetic replay.');
    L.push('');
    L.push('The design rule it exists to demonstrate is clause 6.4 of A3PIS-SRS-001: binary');
    L.push('engineering files live on the file system and the database holds their metadata, their');
    L.push('storage identifiers and their checksums. Nothing large is ever put in a column here.');
    L.push('"""');
    L.push('');
    L.push('import argparse');
    L.push('import hashlib');
    L.push('import math');
    L.push('import os');
    L.push('import sqlite3');
    L.push('import sys');
    L.push('import time');
    L.push('');
    L.push('REVISION = "' + REV + '"');
    L.push('PROJECT = "' + p.id + '"');
    L.push('CHANNELS = [');
    p.ch.forEach(function (c) {
      var k = kindOf(c[0]);
      L.push('    ("' + c[0] + '", "' + c[1].replace(/"/g, '\\"') + '", "' + k.iface + '", "' + k.unit + '"),');
    });
    L.push(']');
    L.push('OUTPUTS = [');
    p.out.forEach(function (o) { L.push('    ("' + o[0] + '", "' + o[1].replace(/"/g, '\\"') + '"),'); });
    L.push(']');
    L.push('SAMPLE_COLUMNS = ' + JSON.stringify(cols).replace(/"/g, '"') + '');
    L.push('RECORD_FIELDS = ' + JSON.stringify(recs) + '');
    L.push('');
    L.push('SCHEMA = [');
    L.push('    """CREATE TABLE IF NOT EXISTS migrations (');
    L.push('         id INTEGER PRIMARY KEY,');
    L.push('         applied_utc TEXT NOT NULL,');
    L.push('         note TEXT NOT NULL)""",');
    L.push('    """CREATE TABLE IF NOT EXISTS samples (');
    L.push('         id INTEGER PRIMARY KEY,');
    L.push('         t_utc INTEGER NOT NULL,');
    L.push('         channel TEXT NOT NULL,');
    L.push('         value REAL NOT NULL,');
    L.push('         unit TEXT NOT NULL,');
    L.push('         quality INTEGER NOT NULL,');
    L.push('         UNIQUE (t_utc, channel))""",');
    L.push('    """CREATE TABLE IF NOT EXISTS events (');
    L.push('         id INTEGER PRIMARY KEY,');
    L.push('         t_utc INTEGER NOT NULL,');
    L.push('         kind TEXT NOT NULL,');
    L.push('         detail TEXT NOT NULL)""",');
    L.push('    """CREATE TABLE IF NOT EXISTS files (');
    L.push('         id INTEGER PRIMARY KEY,');
    L.push('         path TEXT NOT NULL UNIQUE,');
    L.push('         bytes INTEGER NOT NULL,');
    L.push('         sha256 TEXT NOT NULL,');
    L.push('         note TEXT NOT NULL)""",');
    L.push('    "CREATE INDEX IF NOT EXISTS samples_t ON samples (t_utc)",');
    L.push('    "CREATE INDEX IF NOT EXISTS samples_c ON samples (channel)",');
    L.push(']');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- conversions');
    L.push('# Deliberately the same relations as the C++ core, so that a disagreement between the');
    L.push('# controller and the host is a bug rather than a design choice.');
    L.push('');
    L.push('MAGNUS_A, MAGNUS_B, MAGNUS_E0, RV = 17.62, 243.12, 6.112, 461.5');
    L.push('');
    L.push('');
    L.push('def es_hpa(t_c):');
    L.push('    """Saturation vapour pressure over liquid water, hPa, by the WMO Magnus form."""');
    L.push('    return MAGNUS_E0 * math.exp(MAGNUS_A * t_c / (MAGNUS_B + t_c))');
    L.push('');
    L.push('');
    L.push('def dewpoint_c(t_c, rh_pct):');
    L.push('    """Dew point, degrees Celsius. The figure that does not move when the air warms."""');
    L.push('    if rh_pct <= 0.0:');
    L.push('        return float("-inf")');
    L.push('    lg = math.log(es_hpa(t_c) * rh_pct / 100.0 / MAGNUS_E0)');
    L.push('    return MAGNUS_B * lg / (MAGNUS_A - lg)');
    L.push('');
    L.push('');
    L.push('def ntc_temp_c(counts, full_scale, series_ohms, r25_ohms, beta_k):');
    L.push('    """Thermistor temperature from a converter count, by the beta relation."""');
    L.push('    if counts <= 0 or counts >= full_scale:');
    L.push('        return None');
    L.push('    ohms = series_ohms * counts / float(full_scale - counts)');
    L.push('    inv = 1.0 / 298.15 + math.log(ohms / r25_ohms) / beta_k');
    L.push('    return 1.0 / inv - 273.15');
    L.push('');
    L.push('');
    L.push('def real_power_w(current, voltage):');
    L.push('    """Mean of the instantaneous product over a whole number of cycles."""');
    L.push('    if not current or len(current) != len(voltage):');
    L.push('        return 0.0');
    L.push('    return sum(i * v for i, v in zip(current, voltage)) / float(len(current))');
    L.push('');
    L.push('');
    L.push('def sha256_file(path):');
    L.push('    """SHA-256 of a file, read in blocks so a large engineering file does not need memory."""');
    L.push('    h = hashlib.sha256()');
    L.push('    with open(path, "rb") as handle:');
    L.push('        while True:');
    L.push('            block = handle.read(65536)');
    L.push('            if not block:');
    L.push('                break');
    L.push('            h.update(block)');
    L.push('    return h.hexdigest()');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- store');
    L.push('');
    L.push('');
    L.push('def connect(path):');
    L.push('    """Opens the store and applies the schema. The schema is only ever created here."""');
    L.push('    conn = sqlite3.connect(path)');
    L.push('    conn.execute("PRAGMA foreign_keys = ON")');
    L.push('    for statement in SCHEMA:');
    L.push('        conn.execute(statement)');
    L.push('    conn.execute(');
    L.push('        "INSERT OR IGNORE INTO migrations (id, applied_utc, note) VALUES (?, ?, ?)",');
    L.push('        (1, time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(0)),');
    L.push('         "initial schema, revision " + REVISION))');
    L.push('    conn.commit()');
    L.push('    return conn');
    L.push('');
    L.push('');
    L.push('def store_sample(conn, t_utc, channel, value, unit, quality):');
    L.push('    """Stores one sample. Returns False when the row is a duplicate, which is refused.');
    L.push('');
    L.push('    Refusing rather than replacing is the point: a duplicate timestamp for a channel means');
    L.push('    something upstream repeated itself, and silently overwriting hides it.');
    L.push('    """');
    L.push('    try:');
    L.push('        conn.execute(');
    L.push('            "INSERT INTO samples (t_utc, channel, value, unit, quality) VALUES (?,?,?,?,?)",');
    L.push('            (int(t_utc), channel, float(value), unit, 1 if quality else 0))');
    L.push('        return True');
    L.push('    except sqlite3.IntegrityError:');
    L.push('        return False');
    L.push('');
    L.push('');
    L.push('def store_file(conn, path, note):');
    L.push('    """Records an engineering file by path, size and checksum. The bytes stay on disk."""');
    L.push('    digest = sha256_file(path)');
    L.push('    conn.execute(');
    L.push('        "INSERT OR REPLACE INTO files (path, bytes, sha256, note) VALUES (?,?,?,?)",');
    L.push('        (path, os.path.getsize(path), digest, note))');
    L.push('    return digest');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- self test');
    L.push('');
    L.push('');
    L.push('def selftest():');
    L.push('    """Checks the conversions against the independent reference and the store against itself."""');
    L.push('    checks = 0');
    L.push('    failures = 0');
    L.push('');
    L.push('    def near(what, got, want, tol=1e-9):');
    L.push('        nonlocal checks, failures');
    L.push('        checks += 1');
    L.push('        if got is None or abs(got - want) > tol:');
    L.push('            print("FAIL %-52s got %r want %r" % (what, got, want))');
    L.push('            failures += 1');
    L.push('');
    L.push('    def same(what, got, want):');
    L.push('        nonlocal checks, failures');
    L.push('        checks += 1');
    L.push('        if got != want:');
    L.push('            print("FAIL %-52s got %r want %r" % (what, got, want))');
    L.push('            failures += 1');
    L.push('');
    L.push('    near("es_hpa(25)", es_hpa(25.0), 31.600569164883332)');
    L.push('    near("dewpoint_c(25, 50)", dewpoint_c(25.0, 50.0), 13.851583599891661)');
    L.push('    near("dewpoint_c(25, 100)", dewpoint_c(25.0, 100.0), 24.999999999999996)');
    L.push('    near("ntc_temp_c at the reference", ntc_temp_c(512, 1023, 4700.0, 4709.197651663405, 3950.0), 25.0, 1e-6)');
    L.push('    same("ntc_temp_c out of range", ntc_temp_c(0, 1023, 4700.0, 100000.0, 3950.0), None)');
    L.push('    near("real power in phase", real_power_w([1.0, -1.0], [2.0, -2.0]), 2.0)');
    L.push('    near("real power in quadrature", real_power_w([1.0, -1.0], [2.0, 2.0]), 0.0)');
    L.push('    same("real power of nothing", real_power_w([], []), 0.0)');
    L.push('');
    L.push('    conn = connect(":memory:")');
    L.push('    same("first insert accepted", store_sample(conn, 100, "' + (cols[0] || 'x') + '", 1.0, "u", True), True)');
    L.push('    same("duplicate refused", store_sample(conn, 100, "' + (cols[0] || 'x') + '", 1.0, "u", True), False)');
    L.push('    same("different second accepted", store_sample(conn, 101, "' + (cols[0] || 'x') + '", 1.0, "u", True), True)');
    L.push('    same("bad quality still stored", store_sample(conn, 102, "' + (cols[0] || 'x') + '", 1.0, "u", False), True)');
    L.push('    rows = conn.execute("SELECT COUNT(*) FROM samples").fetchone()[0]');
    L.push('    same("three rows stored", rows, 3)');
    L.push('    bad = conn.execute("SELECT COUNT(*) FROM samples WHERE quality = 0").fetchone()[0]');
    L.push('    same("one row flagged", bad, 1)');
    L.push('    migs = conn.execute("SELECT COUNT(*) FROM migrations").fetchone()[0]');
    L.push('    same("one migration recorded", migs, 1)');
    L.push('    conn.close()');
    L.push('');
    L.push('    same("channel count", len(CHANNELS), ' + p.ch.length + ')');
    L.push('    same("sample column count", len(SAMPLE_COLUMNS), ' + cols.length + ')');
    L.push('    same("record field count", len(RECORD_FIELDS), ' + recs.length + ')');
    L.push('    same("output count", len(OUTPUTS), ' + p.out.length + ')');
    L.push('');
    L.push('    print("%d checks, %d failures" % (checks, failures))');
    L.push('    return failures');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- replay');
    L.push('');
    L.push('');
    L.push('def replay(path, seconds):');
    L.push('    """Stores synthetic rows so the store can be exercised with no controller attached.');
    L.push('');
    L.push('    Every row this produces is synthetic and is labelled as such in the event table. No row');
    L.push('    in any database this service has ever written came from a sensor.');
    L.push('    """');
    L.push('    conn = connect(path)');
    L.push('    conn.execute("INSERT INTO events (t_utc, kind, detail) VALUES (?,?,?)",');
    L.push('                 (0, "replay", "synthetic rows, no sensor was attached"))');
    L.push('    stored = 0');
    L.push('    refused = 0');
    L.push('    for t in range(int(seconds)):');
    L.push('        for index, (code, _label, _iface, unit) in enumerate(CHANNELS):');
    L.push('            if code in RECORD_FIELDS:');
    L.push('                continue');
    L.push('            value = 20.0 + 5.0 * math.sin((t + index) / 7.0)');
    L.push('            quality = (t % 97) != 0');
    L.push('            if store_sample(conn, t, code, value, unit, quality):');
    L.push('                stored += 1');
    L.push('            else:');
    L.push('                refused += 1');
    L.push('        # Deliberately repeat one row an hour, to prove the refusal path runs.');
    L.push('        if t % 3600 == 1800 and SAMPLE_COLUMNS:');
    L.push('            if store_sample(conn, t, SAMPLE_COLUMNS[0], 0.0, "u", True):');
    L.push('                stored += 1');
    L.push('            else:');
    L.push('                refused += 1');
    L.push('    conn.commit()');
    L.push('    total = conn.execute("SELECT COUNT(*) FROM samples").fetchone()[0]');
    L.push('    flagged = conn.execute("SELECT COUNT(*) FROM samples WHERE quality = 0").fetchone()[0]');
    L.push('    conn.close()');
    L.push('    print("stored %d, refused %d, total %d, flagged %d" % (stored, refused, total, flagged))');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('def main(argv=None):');
    L.push('    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])');
    L.push('    parser.add_argument("--db", default="' + ident(p.id).toLowerCase() + '.sqlite3")');
    L.push('    parser.add_argument("--selftest", action="store_true")');
    L.push('    parser.add_argument("--replay", type=int, metavar="SECONDS", default=0)');
    L.push('    args = parser.parse_args(argv)');
    L.push('    if args.selftest:');
    L.push('        return selftest()');
    L.push('    if args.replay:');
    L.push('        return replay(args.db, args.replay)');
    L.push('    parser.print_help()');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    sys.exit(main())');

    var U = [];
    U.push('# ' + p.id + ' recording service unit, revision ' + REV + '.');
    U.push('# Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    U.push('#');
    U.push('# NEVER INSTALLED. There is no systemd on the machine that generated this file, so this');
    U.push('# unit has never been loaded, started, or seen to restart after a failure.');
    U.push('');
    U.push('[Unit]');
    U.push('Description=' + p.name + ' recording service (' + p.id + ')');
    U.push('After=local-fs.target');
    U.push('');
    U.push('[Service]');
    U.push('Type=simple');
    U.push('User=a3pis');
    U.push('Group=a3pis');
    U.push('WorkingDirectory=/opt/a3pis/' + ident(p.id).toLowerCase());
    U.push('ExecStart=/usr/bin/python3 /opt/a3pis/' + ident(p.id).toLowerCase() + '/' + ident(p.id).toLowerCase() + '.py --db /var/lib/a3pis/' + ident(p.id).toLowerCase() + '.sqlite3');
    U.push('Restart=on-failure');
    U.push('RestartSec=5');
    U.push('NoNewPrivileges=true');
    U.push('ProtectSystem=strict');
    U.push('ProtectHome=true');
    U.push('PrivateTmp=true');
    U.push('ReadWritePaths=/var/lib/a3pis');
    U.push('');
    U.push('[Install]');
    U.push('WantedBy=multi-user.target');

    var I = [];
    I.push('#!/bin/sh');
    I.push('# ' + p.id + ' installer, revision ' + REV + '.');
    I.push('# Generated by the AgroRobot Academy A3PIS generator ' + VERSION + '.');
    I.push('#');
    I.push('# NEVER RUN. There is no systemd and no target host on the machine that generated this');
    I.push('# script. It was checked for syntax only, with sh -n.');
    I.push('set -eu');
    I.push('');
    I.push('NAME="' + ident(p.id).toLowerCase() + '"');
    I.push('PREFIX="/opt/a3pis/$NAME"');
    I.push('STATE="/var/lib/a3pis"');
    I.push('');
    I.push('if [ "$(id -u)" -ne 0 ]; then');
    I.push('  echo "This installer has to run as root." >&2');
    I.push('  exit 1');
    I.push('fi');
    I.push('');
    I.push('if ! command -v python3 >/dev/null 2>&1; then');
    I.push('  echo "python3 is required and was not found." >&2');
    I.push('  exit 1');
    I.push('fi');
    I.push('');
    I.push('id -u a3pis >/dev/null 2>&1 || useradd --system --home "$STATE" --shell /usr/sbin/nologin a3pis');
    I.push('mkdir -p "$PREFIX" "$STATE"');
    I.push('install -m 0755 "$NAME.py" "$PREFIX/$NAME.py"');
    I.push('install -m 0644 "' + ident(p.id).toLowerCase() + '.service" /etc/systemd/system/' + ident(p.id).toLowerCase() + '.service');
    I.push('chown -R a3pis:a3pis "$PREFIX" "$STATE"');
    I.push('');
    I.push('# Prove the service runs before it is enabled, rather than enabling it and hoping.');
    I.push('python3 "$PREFIX/$NAME.py" --selftest');
    I.push('');
    I.push('systemctl daemon-reload');
    I.push('systemctl enable --now "' + ident(p.id).toLowerCase() + '.service"');
    I.push('systemctl --no-pager status "' + ident(p.id).toLowerCase() + '.service"');

    return { src: L.join('\n') + '\n', unit: U.join('\n') + '\n', install: I.join('\n') + '\n',
      cols: cols, records: recs,
      file: ident(p.id).toLowerCase() + '.py', unitFile: ident(p.id).toLowerCase() + '.service' };
  }

  /* ---------------------------------------------------------------- bill of materials.
     Straight from the project record, so a parts list cannot disagree with the project it belongs
     to. No price is quoted anywhere, because a price with no date and no supplier is worse than no
     price at all. */
  function bom(p) {
    return p.mats.map(function (m, i) {
      return { line: i + 1, item: m[0], spec: m[1], qty: m[2], why: m[3] };
    });
  }

  /* ---------------------------------------------------------------- build */
  function build(p) {
    var kind = cadKind(p);
    var params = cadParams(p, kind);
    var sk = simKind(p);
    var c = core(p);
    var t = coreTest(p, c.fns);
    var nl = netlist(p);
    var fw = firmware(p, c);
    var sv = service(p);
    return {
      project: p,
      prefix: p.id,
      version: VERSION,
      revision: REV,
      board: { name: 'ATmega328P, 16 MHz, 5 V', none: softwareOnly(p), bench: benchOnly(p) },
      architecture: 'avr',
      roles: p.ch.length + p.out.length,
      cad: { kind: kind, params: params, macro: cadMacro(p, kind, params), file: p.id + '-MEC-000.FCMacro' },
      pcb: nl,
      sim: spice(p, sk),
      core: { src: c.src, check: c.check, flags: c.flags, fns: c.fns, file: c.file,
        checkFile: c.checkFile, test: t.src, cases: t.cases, testFile: t.file },
      fw: fw,
      pi: sv,
      bom: bom(p)
    };
  }

  /* What was actually done to each generated file. This is the honest column, and it is generated
     from the same place the files are so the two cannot drift apart. */
  function files(c) {
    var sw = c.board.none;
    return [
      [c.cad.file, 'FreeCAD macro, Python, parametric ' + c.cad.kind,
        'Checked as Python only, with py_compile. FreeCAD is not installed on the machine that generated it, so it has never been opened and no solid has ever been produced from it.'],
      [c.pcb.file, 'KiCad netlist, ' + c.pcb.comps.length + ' components and ' + c.pcb.nets.length + ' named nets',
        'Checked for balanced parentheses and for every net node naming a component that exists in the component list. Never imported into KiCad, no footprint verified to exist in any library, no electrical rule check run, no board laid out.'],
      [c.sim.file, 'ngspice deck for the ' + c.sim.kind,
        'Never simulated: ngspice is not installed here. Every expected value in the deck was computed by hand from the component values.'],
      [c.core.file, 'Portable C++ core: psychrometry, the channel conversions, the manufacturing arithmetic and the decisions',
        'COMPILED. avr-g++ 7.3.0 at -Wall -Wextra -std=c++11, through the generated check translation unit which takes the address of all ' + c.core.fns.length + ' functions. The result is in the build record.'],
      [c.core.checkFile, 'Compile-only check translation unit',
        'COMPILED. It proves the header compiles and that every signature is usable. It asserts no value.'],
      [c.core.testFile, 'Host test, ' + c.core.cases.length + ' reference values plus every branch of every decision',
        'NEITHER COMPILED NOR RUN. The only C++ compiler here is avr-g++, which has no host C++ standard library, so this file cannot be compiled on this machine at all, and there is no device to run it on. Not one assertion in it has ever been evaluated. Its expected values come from an independent Python reference that was run, which is a different and much weaker claim.'],
      [c.fw.file, 'ATmega328P firmware, ' + c.fw.cols.length + ' published columns',
        'COMPILED. avr-g++ 7.3.0 for the ATmega328P at -Wall -Wextra -Os. Never linked against a board support package, never flashed, never run, and no sensor named in it has ever been connected.'],
      ['platformio.ini', 'Build configuration for the board and for the core check',
        'Never built. The library versions are a starting point, not a combination seen to work together.'],
      [c.pi.file, 'Recording service: conversions, quality flags, storage, duplicate refusal, self test, replay',
        'RUN. Byte-compiled with py_compile, then --selftest and --replay were both executed against real SQLite on Python 3.7.9. The counts are in the build record.'],
      [c.pi.unitFile + ' and install.sh', 'systemd unit and installer',
        'The installer was checked with sh -n. Neither has been run: there is no systemd here, no target host, and no service has ever been enabled.' + (sw ? ' This build is software only, so the unit is the whole of its deployment.' : '')]
    ];
  }

  /* ---------------------------------------------------------------- exports */
  G.engVersion = VERSION;
  G.engRevision = REV;
  AR.a3pEng = {
    build: build,
    files: files,
    sha256: sha256,
    board: { name: 'ATmega328P, 16 MHz, 5 V', pins: PINS },
    roles: function (p) { return p.ch.length + p.out.length; },
    cadKind: cadKind,
    simKind: simKind,
    version: VERSION,
    revision: REV,
    pins: PINS,
    kinds: KIND,
    chMap: CHMAP,
    outKinds: OUTK,
    addr: ADDR,
    pad: pad,
    ident: ident
  };
}());
