/* AgroRobot Academy — SF-IIMS engineering generator.
   For each of the seven projects this builds, from that project's own channel list and nothing
   else: a parametric FreeCAD enclosure macro, a KiCad netlist, an ngspice deck for its analogue
   front end, a portable C++ control core and its host test, ESP32 firmware and a PlatformIO file,
   a Raspberry Pi recording service with a systemd unit and an install script, and a bill of
   materials. One channel list in, ten artefacts out, so that the firmware, the netlist, the wiring
   table, the pin table, the CSV header and the bill of materials cannot drift apart.

   What was actually compiled, byte-compiled, run or never touched is recorded in AR.sf.builds with
   a hash of the exact source. Nothing here has been installed on a farm.
   Exposes AR.sfEng = { build, files, sha256, board, roles, version, revision, pins }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.sf;
  if (!G || !G.projects) return;

  var VERSION = '1.0.0';     /* generator version */
  var REV = '0.1.0';         /* revision of the generated designs */

  /* ESP32-WROOM-32 pin reality. These are hardware facts, not preferences, and the assignment
     below refuses to violate any of them. */
  var PINS = {
    sda: 21, scl: 22,
    onewire: [25, 26, 27],
    adc1: [36, 39, 34, 35, 32, 33],          /* the only converter usable while Wi-Fi is active */
    pulse: [18, 19, 16, 17],                 /* hardware PCNT units; never counted in software */
    din: [14, 13, 5, 4, 15, 12],
    dout: [23, 19, 18, 5, 17, 16, 4, 13, 14, 27],
    pwm: [32, 33, 25, 26],
    led: 2,
    inputOnly: [34, 35, 36, 39],
    strapping: [0, 2, 4, 5, 12, 15],
    adc2: [0, 2, 4, 12, 13, 14, 15, 25, 26, 27],
    flash: [6, 7, 8, 9, 10, 11]
  };
  var SHT_ADDR = ['0x44', '0x45'];
  var MUX_ADDR = '0x70';
  var ADC_ADDR = ['0x48', '0x49'];

  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
  function kindOf(c) { return String(c[1]); }
  function chOf(p, kind) { return (p.ch || []).filter(function (c) { return kindOf(c) === kind; }); }
  function analogCh(p) {
    return (p.ch || []).filter(function (c) { return kindOf(c).indexOf('an') === 0; });
  }
  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }

  /* ---------------------------------------------------------------- board assignment.
     Every analogue channel in these projects goes to an external ADS1115, not to the ESP32's own
     converter: half the ESP32 channels are unusable with the radio on, and the on-chip reference
     is not good enough for a pH electrode, a PAR sensor or a 4-20 mA loop. That decision is made
     here once rather than argued about per project. */
  function board(p) {
    var map = [], used = {}, owIdx = 0, adcUsed = [], shtCount = 0, pulseUsed = 0;
    var din = PINS.din.slice(), dout = PINS.dout.slice(), pwm = PINS.pwm.slice(), pulse = PINS.pulse.slice();

    function take(list, tag) {
      while (list.length) {
        var pin = list.shift();
        if (used[pin]) continue;
        used[pin] = tag;
        return pin;
      }
      return null;
    }

    (p.ch || []).forEach(function (c) {
      var k = kindOf(c), e = { c: c, kind: k, tag: String(c[0]), label: c[2], where: c[3], why: c[4] };
      if (k === 'sht') {
        shtCount++;
        /* Only two I2C addresses exist for this part. The third identical sensor forces a
           multiplexer, and the generator says so rather than producing a silent address clash. */
        e.addr = shtCount <= 2 ? SHT_ADDR[shtCount - 1] : MUX_ADDR + ' ch' + (shtCount - 3);
        e.pin = 'SDA ' + PINS.sda + ' / SCL ' + PINS.scl;
        e.bus = shtCount <= 2 ? 'I2C direct' : 'I2C via TCA9548A';
      } else if (k === 'ds18b20') {
        e.pin = PINS.onewire[Math.min(owIdx, PINS.onewire.length - 1)];
        e.owIndex = owIdx;
        owIdx++;
        e.bus = '1-Wire';
      } else if (k.indexOf('an') === 0) {
        var n = adcUsed.length;
        e.adc = ADC_ADDR[Math.floor(n / 4)] || ADC_ADDR[ADC_ADDR.length - 1];
        e.adcCh = 'AIN' + (n % 4);
        e.pin = 'ADS1115 ' + e.adc + ' ' + e.adcCh;
        e.bus = 'I2C';
        adcUsed.push(e);
      } else if (k === 'pulse') {
        e.pin = take(pulse, e.tag);
        e.pcnt = pulseUsed++;
        e.bus = 'PCNT unit ' + e.pcnt;
      } else if (k === 'din') {
        e.pin = take(din, e.tag);
        e.bus = 'Isolated digital input';
      }
      map.push(e);
    });

    var out = (p.out || []).map(function (o) {
      var k = String(o[1]), e = { o: o, kind: k, tag: String(o[0]), label: o[2], drives: o[3] };
      e.pin = k === 'pwm' ? take(pwm, e.tag) : take(dout, e.tag);
      e.bus = k === 'pwm' ? 'Filtered PWM to a 0-10 V / 4-20 mA setpoint stage' : 'Isolated driver';
      return e;
    });

    return {
      map: map, out: out, used: used,
      onewire: owIdx, adcUsed: adcUsed, shtCount: shtCount, pulse: pulseUsed,
      mux: shtCount > 2,
      adcChips: Math.max(1, Math.ceil(adcUsed.length / 4)),
      extAdc: adcUsed.length > 0
    };
  }

  /* ---------------------------------------------------------------- architecture summary */
  function architecture(p, b) {
    return [
      ['1', 'Physical quantity', p.kind + ' subsystem: ' + (p.ch || []).length + ' measurement channels and ' + (p.out || []).length + ' controlled outputs.'],
      ['2', 'Transducer', 'Each channel converts its quantity to a voltage, a current, a pulse train or a digital word. The conversion is where most of the error is, and it is stated per channel in the wiring table.'],
      ['3', 'Conditioning', (b.extAdc ? b.adcChips + ' × ADS1115 16-bit converter' + (b.adcChips > 1 ? 's' : '') + ' at ' + ADC_ADDR.slice(0, b.adcChips).join(' and ') + ', with sense resistors for any current loop.' : 'Digital sensors only; no analogue conditioning in this build.')],
      ['4', 'Acquisition', 'ESP32-WROOM-32. ' + (b.pulse ? b.pulse + ' hardware pulse counter channel' + (b.pulse > 1 ? 's' : '') + ', so counts are not lost during sleep or a busy loop. ' : '') + (b.mux ? 'A TCA9548A multiplexer at ' + MUX_ADDR + ', because more than two identical I2C sensors cannot share two addresses.' : '')],
      ['5', 'Control core', 'A portable C++ header with no board dependency, so the decision logic can be compiled and tested away from the hardware.'],
      ['6', 'Transport', 'One record per sample, with the raw value, the processed value, the unit, the calibration version and a quality flag. A channel that did not answer is transmitted as missing, never as zero.'],
      ['7', 'Recording', 'A Raspberry Pi service writes one row per reading into SQLite, refuses duplicates on the device sequence number, and keeps both the device time and its own receive time.'],
      ['8', 'Action', (p.out || []).length ? 'Outputs are driven through an isolating stage with a defined safe state, a watchdog and a hand override at the equipment.' : 'This build has no actuating outputs beyond annunciation.']
    ];
  }

  function roles(p, b) {
    var r = [];
    r.push(['ESP32-WROOM-32', 'Acquisition and control core', 'Reads every channel, runs the control core, drives the outputs and publishes the record. Chosen for its hardware pulse counters and its radio, and constrained by its pin rules.']);
    if (b.extAdc) r.push(['ADS1115 × ' + b.adcChips, 'Analogue front end', '16-bit conversion with a stable reference. The ESP32\'s own converter is not used at all here: ADC2 is unavailable with the radio active and ADC1 is not accurate enough for these channels.']);
    if (b.mux) r.push(['TCA9548A', 'I2C multiplexer', b.shtCount + ' identical sensors cannot share the two addresses the part offers. Without this the third sensor is simply invisible.']);
    if (b.onewire) r.push(['1-Wire bus', 'Temperature chain', b.onewire + ' DS18B20 device' + (b.onewire > 1 ? 's' : '') + '. Each has a unique 64-bit address which must be recorded against its physical position: the bus order is address order, not position order.']);
    if (b.pulse) r.push(['PCNT counters', 'Pulse acquisition', b.pulse + ' hardware counter channel' + (b.pulse > 1 ? 's' : '') + '. Counting in software loses pulses during sleep and during any long operation.']);
    r.push(['Raspberry Pi service', 'Recording and forwarding', 'Writes one row per reading into SQLite with the raw value preserved, refuses duplicate sequence numbers, and buffers through an outage.']);
    return r;
  }

  /* ---------------------------------------------------------------- enclosure (FreeCAD) */
  function cadParts(p, b) {
    var ch = (p.ch || []).length, out = (p.out || []).length;
    var glands = Math.max(2, Math.ceil((ch + out) / 2));
    return [
      ['Enclosure body', '160 × 120 × 90 mm internal, IP65', 'Sized from the DIN rail length the modules need plus 25 mm of clearance for cable bend radius.'],
      ['DIN rail', '35 mm × ' + (90 + 18 * b.adcChips) + ' mm', 'Carries the controller carrier, the converter' + (b.adcChips > 1 ? 's' : '') + (b.mux ? ', the multiplexer' : '') + ' and the terminal blocks.'],
      ['Cable glands', 'M16, × ' + glands + ', on the lower face only', 'On the lower face so that water runs away from the entry rather than into it.'],
      ['Breather', 'M12 breathable vent plug with a silica desiccant pack', 'A sealed enclosure in an agricultural building pumps moist air in and out with every temperature cycle until it rains inside.'],
      ['Mounting', '4 × M5 through the back face, 140 × 100 mm centres', 'Through the back, not through the lid, so the seal is never broken to remove the enclosure.'],
      ['Gland plate thickness', '3 mm', 'Thick enough to thread an M16 gland without a locknut backing it out under vibration.']
    ];
  }

  function freecad(p, b) {
    var ch = (p.ch || []).length, out = (p.out || []).length;
    var glands = Math.max(2, Math.ceil((ch + out) / 2));
    var params = [['body_l', 160, 'mm'], ['body_w', 120, 'mm'], ['body_h', 90, 'mm'],
      ['wall', 3, 'mm'], ['gland_d', 16, 'mm'], ['gland_n', glands, '—'],
      ['rail_l', 90 + 18 * b.adcChips, 'mm'], ['mount_x', 140, 'mm'], ['mount_y', 100, 'mm']];
    var L = [];
    L.push('# ' + p.id + '-MEC-000.FCMacro — parametric enclosure for ' + p.name);
    L.push('# Generated by AR.sfEng ' + VERSION + ', design revision ' + REV + ', from the channel list of ' + p.id + '.');
    L.push('#');
    L.push('# THIS MACRO HAS NEVER BEEN OPENED IN FreeCAD. FreeCAD is not installed on the machine');
    L.push('# that generated it. It was checked only as Python, with py_compile, which proves that it');
    L.push('# parses and nothing whatever about whether it produces a usable solid. Treat every');
    L.push('# dimension as a starting point to be checked against the parts you actually buy.');
    L.push('#');
    L.push('# Channels driving the size: ' + ch + ' inputs, ' + out + ' outputs, ' + glands + ' glands.');
    L.push('');
    L.push('import FreeCAD as App');
    L.push('import Part');
    L.push('from FreeCAD import Vector');
    L.push('');
    L.push('# --- parameters -------------------------------------------------------------');
    params.forEach(function (q) { L.push(pad(q[0] + ' =', 12) + ' ' + q[1] + (q[2] === 'mm' ? '    # mm' : '')); });
    L.push('');
    L.push('doc = App.newDocument("' + p.id + '_enclosure")');
    L.push('');
    L.push('# Outer shell, then the cavity, so the wall thickness is a parameter and not a drawing.');
    L.push('outer = Part.makeBox(body_l, body_w, body_h)');
    L.push('inner = Part.makeBox(body_l - 2 * wall, body_w - 2 * wall, body_h - wall,');
    L.push('                     Vector(wall, wall, wall))');
    L.push('shell = outer.cut(inner)');
    L.push('');
    L.push('# Cable glands on the lower face only: water runs away from a downward entry.');
    L.push('pitch = body_l / float(gland_n + 1)');
    L.push('for i in range(gland_n):');
    L.push('    x = pitch * (i + 1)');
    L.push('    hole = Part.makeCylinder(gland_d / 2.0, wall * 3,');
    L.push('                             Vector(x, -wall, body_h * 0.35), Vector(0, 1, 0))');
    L.push('    shell = shell.cut(hole)');
    L.push('');
    L.push('# Breather on the opposite face from the glands, high, so condensate cannot reach it.');
    L.push('breather = Part.makeCylinder(6.0, wall * 3,');
    L.push('                             Vector(body_l / 2.0, body_w + wall, body_h * 0.8),');
    L.push('                             Vector(0, -1, 0))');
    L.push('shell = shell.cut(breather)');
    L.push('');
    L.push('# Mounting holes through the back face only, so the lid seal is never disturbed.');
    L.push('for dx in (-mount_x / 2.0, mount_x / 2.0):');
    L.push('    for dy in (-mount_y / 2.0, mount_y / 2.0):');
    L.push('        m = Part.makeCylinder(2.6, wall * 3,');
    L.push('                              Vector(body_l / 2.0 + dx, body_w / 2.0 + dy, -wall),');
    L.push('                              Vector(0, 0, 1))');
    L.push('        shell = shell.cut(m)');
    L.push('');
    L.push('Part.show(shell, "' + p.id + '_body")');
    L.push('doc.recompute()');
    L.push('');
    L.push('# DIN rail seat: a slot, not a rail. The rail itself is a bought part.');
    L.push('rail = Part.makeBox(rail_l, 35.0, 2.0, Vector((body_l - rail_l) / 2.0, (body_w - 35.0) / 2.0, wall))');
    L.push('Part.show(rail, "' + p.id + '_rail_seat")');
    L.push('doc.recompute()');
    L.push('');
    L.push('print("' + p.id + ' enclosure built: %d x %d x %d mm, %d glands" % (body_l, body_w, body_h, gland_n))');
    return { src: L.join('\n') + '\n', params: params };
  }

  /* ---------------------------------------------------------------- channel dictionary.
     One row per channel kind used anywhere in the seven projects. Everything downstream — the
     netlist, the wiring table, the BOM, the firmware's conversion code, the CSV header — reads
     from this one table, so a part cannot be described one way in the wiring and another way in
     the bill of materials. */
  var KIND = {
    'sht':        { part: 'SHT31-DIS-B', iface: 'I2C', quantity: 'Air temperature and relative humidity', unit: 'degC / %RH', range: '-40 to +125 degC, 0 to 100 %RH', acc: '+/-0.2 degC, +/-2 %RH (datasheet, typical, not verified here)', cond: 'None. Digital part with on-chip conversion.', ref: 'A filter cap of 100 nF at the part and nothing else.' },
    'ds18b20':    { part: 'DS18B20', iface: '1-Wire', quantity: 'Temperature at a point', unit: 'degC', range: '-55 to +125 degC', acc: '+/-0.5 degC between -10 and +85 degC (datasheet)', cond: '4.7 kOhm pull-up on the data line, one per bus not one per device.', ref: 'Parasite power is not used: three wires, always.' },
    'an:soil':    { part: 'Capacitive soil probe, 0-3 V output', iface: 'Analogue voltage', quantity: 'Soil permittivity, converted to volumetric water content', unit: 'percent v/v', range: '0 to 60 % v/v after conversion', acc: 'Depends entirely on calibration; Topp is a general curve, not a calibration', cond: 'RC low pass, 10 kOhm and 100 nF, then straight into the converter.', ref: 'Needs a two-point calibration in the soil it will live in.' },
    'an:ec':      { part: 'Four-ring EC cell with an excitation board', iface: 'Analogue voltage', quantity: 'Electrical conductivity of a solution', unit: 'mS/cm', range: '0 to 10 mS/cm', acc: '+/-2 % of reading after calibration against a standard', cond: 'AC excitation in the sensor board; DC into the converter.', ref: 'Must be temperature compensated to 25 degC or the reading means nothing.' },
    'an:ph':      { part: 'Glass pH electrode with a high-impedance board', iface: 'Analogue voltage', quantity: 'pH of a solution', unit: 'pH', range: '0 to 14 pH', acc: '+/-0.1 pH after a two-point calibration, for a few weeks', cond: 'The electrode is a 100 MOhm source. The board is a buffer amplifier and it is not optional.', ref: 'Two-point calibration at pH 7 and pH 4, logged with its date.' },
    'an:do':      { part: 'Optical dissolved-oxygen probe, 4-20 mA', iface: 'Current loop', quantity: 'Dissolved oxygen in water', unit: 'mg/L', range: '0 to 20 mg/L', acc: '+/-0.1 mg/L or 1 % of reading (manufacturer claim)', cond: '150 Ohm 0.1 % sense resistor to ground; 4-20 mA becomes 0.6-3.0 V.', ref: 'Saturation is computed from Benson and Krause so the percentage can be checked against the reading.' },
    'an:level':   { part: 'Submersible level transmitter, 4-20 mA', iface: 'Current loop', quantity: 'Liquid depth', unit: 'm', range: '0 to 5 m', acc: '+/-0.5 % of span', cond: '150 Ohm 0.1 % sense resistor to ground.', ref: 'Vented cable: an unvented transmitter reads the weather as well as the water.' },
    'an:pressure': { part: 'Pressure transmitter, 4-20 mA', iface: 'Current loop', quantity: 'Line pressure', unit: 'bar', range: '0 to 10 bar', acc: '+/-0.5 % of span', cond: '150 Ohm 0.1 % sense resistor to ground.', ref: 'Mounted with a snubber: a pump start is a hammer, not a step.' },
    'an:current': { part: 'Split-core CT with a burden board', iface: 'Analogue voltage', quantity: 'AC current drawn by a motor', unit: 'A rms', range: '0 to 30 A rms', acc: '+/-2 % of reading', cond: 'Burden resistor and a 1.65 V bias, so the converter sees a sine about mid-rail.', ref: 'The CT is the galvanic isolation. Nothing mains-side enters the enclosure.' },
    'an:co2':     { part: 'NDIR CO2 sensor, 0-3 V or UART', iface: 'Analogue voltage', quantity: 'Carbon dioxide concentration', unit: 'ppm', range: '0 to 5000 ppm', acc: '+/-(50 ppm + 3 % of reading)', cond: 'RC low pass; the part is slow and does not need bandwidth.', ref: 'Automatic baseline correction assumes the room reaches 400 ppm each week. A sealed greenhouse does not.' },
    'an:par':     { part: 'Quantum PAR sensor, 0-40 mV or amplified', iface: 'Analogue voltage', quantity: 'Photosynthetically active radiation', unit: 'umol/m2/s', range: '0 to 2500 umol/m2/s', acc: '+/-5 % (field), per manufacturer', cond: 'Instrumentation amplifier if the raw millivolt output is used; the converter gain is set to +/-0.256 V.', ref: 'Levelled and cleaned, or it measures dust.' },
    'an:batt':    { part: 'Resistive divider on the battery', iface: 'Analogue voltage', quantity: 'Battery terminal voltage', unit: 'V', range: '0 to 16 V', acc: 'Set by the divider tolerance; 1 % parts give about +/-1 %', cond: '100 kOhm over 22 kOhm, 1 %, with 100 nF across the lower leg.', ref: 'High-value divider so it does not flatten the battery it measures.' },
    'pulse':      { part: 'Flow meter or encoder, open-collector output', iface: 'Pulse train', quantity: 'Accumulated volume or rotation', unit: 'L or counts', range: 'Up to 2 kHz', acc: 'Set by the K-factor, which must be measured not assumed', cond: '10 kOhm pull-up, 100 nF debounce; counted in hardware.', ref: 'A pulse counter must survive a reset: the total is kept in flash, not only in RAM.' },
    'din':        { part: 'Volt-free contact', iface: 'Digital input', quantity: 'State of a switch, float or relay', unit: 'boolean', range: 'Open or closed', acc: 'Exact, if the contact is clean', cond: 'Optocoupler with a 2.2 kOhm series resistor; the field side never touches the logic side.', ref: 'Wired so that a broken wire reads as the alarm state, not as healthy.' }
  };
  var OUTKIND = {
    'dout': { part: 'Opto-isolated MOSFET or relay driver', drives: 'A contactor coil or a solenoid valve', note: 'A flyback diode across every inductive load. Without it the driver dies on the first switch-off.' },
    'pwm':  { part: 'PWM to 0-10 V stage', drives: 'A variable-speed drive or a proportional valve', note: 'Two-pole RC filter then a rail-to-rail buffer; a drive input is not a load a GPIO can carry.' }
  };

  /* ---------------------------------------------------------------- KiCad netlist */
  function netlist(p, b) {
    var comps = [], nets = [], n = 0, cref = { R: 0, C: 0, U: 0, J: 0, D: 0, Q: 0 };
    function ref(pre) { cref[pre]++; return pre + cref[pre]; }
    function comp(r, value, fp, note) { comps.push([r, value, fp, note]); return r; }
    function net(name, nodes, note) { n++; nets.push([n, name, nodes, note]); }

    comp(ref('U'), 'ESP32-WROOM-32', 'RF_Module:ESP32-WROOM-32', 'Acquisition and control core');
    comp(ref('U'), 'AMS1117-3.3', 'Package_TO_SOT_SMD:SOT-223-3_TabPin2', '12 V to 3.3 V, with a 12 V to 5 V buck ahead of it');
    net('GND', 'U1 pin 1, U2 pin 1, every return', 'One ground, star point at the supply, not daisy-chained');
    net('+3V3', 'U1 pin 2, U2 pin 2', 'Logic supply');
    net('+12V', 'J1 pin 1, U2 input', 'Field supply, fused at 2 A');

    if (b.extAdc) {
      for (var a = 0; a < b.adcChips; a++) {
        var u = comp(ref('U'), 'ADS1115', 'Package_SO:TSSOP-10_3x3mm_P0.5mm', 'Converter at ' + ADC_ADDR[a]);
        comp(ref('C'), '100nF', 'Capacitor_SMD:C_0603_1608Metric', 'Decoupling at ' + u);
        net('I2C_SDA_' + u, u + ' pin 9, U1 GPIO' + PINS.sda, 'Shared bus, 4.7 kOhm pull-up once per bus');
        net('I2C_SCL_' + u, u + ' pin 10, U1 GPIO' + PINS.scl, 'Shared bus');
      }
      comp(ref('R'), '4k7', 'Resistor_SMD:R_0603_1608Metric', 'SDA pull-up, one per bus');
      comp(ref('R'), '4k7', 'Resistor_SMD:R_0603_1608Metric', 'SCL pull-up, one per bus');
    }
    if (b.mux) {
      var um = comp(ref('U'), 'TCA9548A', 'Package_SO:TSSOP-24_4.4x7.8mm_P0.65mm', 'I2C multiplexer at ' + MUX_ADDR);
      net('MUX_EN', um + ' reset, U1 GPIO' + PINS.sda, 'Held high in normal operation');
    }

    b.map.forEach(function (e) {
      var k = KIND[e.kind] || {};
      var j = comp(ref('J'), 'Field terminal, ' + e.tag, 'TerminalBlock:TerminalBlock_bornier-3_P5.08mm', k.part + ' — ' + e.label);
      if (e.kind === 'sht') {
        net('SHT_' + e.tag, j + ' pins 1-4 to SDA, SCL, 3V3, GND', 'Address ' + e.addr + '. ' + (b.mux ? 'Behind the multiplexer where the address repeats.' : 'Direct on the bus.'));
        comp(ref('C'), '100nF', 'Capacitor_SMD:C_0603_1608Metric', 'Local decoupling for ' + e.tag);
      } else if (e.kind === 'ds18b20') {
        net('OW_' + e.tag, j + ' pin 2 to U1 GPIO' + e.pin, '1-Wire data, device index ' + e.owIndex + '; the pull-up is per bus');
        if (e.owIndex === 0) comp(ref('R'), '4k7', 'Resistor_SMD:R_0603_1608Metric', '1-Wire pull-up, one per bus');
      } else if (e.kind.indexOf('an') === 0) {
        var cur = e.kind === 'an:do' || e.kind === 'an:level' || e.kind === 'an:pressure';
        if (cur) {
          comp(ref('R'), '150R 0.1%', 'Resistor_SMD:R_1206_3216Metric', 'Sense resistor for the ' + e.tag + ' current loop');
        } else if (e.kind === 'an:batt') {
          comp(ref('R'), '100k 1%', 'Resistor_SMD:R_0603_1608Metric', 'Upper leg of the ' + e.tag + ' divider');
          comp(ref('R'), '22k 1%', 'Resistor_SMD:R_0603_1608Metric', 'Lower leg of the ' + e.tag + ' divider');
        } else {
          comp(ref('R'), '10k', 'Resistor_SMD:R_0603_1608Metric', 'RC series resistor for ' + e.tag);
        }
        comp(ref('C'), '100nF', 'Capacitor_SMD:C_0603_1608Metric', 'RC capacitor for ' + e.tag);
        comp(ref('D'), 'BAT54S', 'Diode_SMD:D_SOD-323', 'Clamp on ' + e.tag + ' to the rails; a field wire will one day see more than 3.3 V');
        net('AN_' + e.tag, j + ' pin 1 through the network to ' + e.adc + ' ' + e.adcCh, k.cond);
      } else if (e.kind === 'pulse') {
        comp(ref('R'), '10k', 'Resistor_SMD:R_0603_1608Metric', 'Pull-up for the ' + e.tag + ' open-collector output');
        comp(ref('C'), '100nF', 'Capacitor_SMD:C_0603_1608Metric', 'Debounce for ' + e.tag);
        net('PULSE_' + e.tag, j + ' pin 2 to U1 GPIO' + e.pin, 'PCNT unit ' + e.pcnt + ', counted in hardware');
      } else if (e.kind === 'din') {
        var uo = comp(ref('U'), 'PC817', 'Package_DIP:DIP-4_W7.62mm', 'Optocoupler for ' + e.tag);
        comp(ref('R'), '2k2', 'Resistor_SMD:R_1206_3216Metric', 'LED series resistor for ' + e.tag);
        net('DIN_' + e.tag, j + ' through ' + uo + ' to U1 GPIO' + e.pin, 'Fail-safe sense: a broken wire reads as the alarm state');
      }
    });

    b.out.forEach(function (e) {
      var jo = comp(ref('J'), 'Output terminal, ' + e.tag, 'TerminalBlock:TerminalBlock_bornier-3_P5.08mm', e.label);
      if (e.kind === 'dout') {
        var q = comp(ref('Q'), 'AQY212GH', 'Package_SO:SOP-4_4.4x3.6mm_P2.54mm', 'Solid-state relay for ' + e.tag);
        comp(ref('D'), '1N4007', 'Diode_THT:D_DO-41_SOD81_P10.16mm', 'Flyback across the ' + e.tag + ' coil');
        net('OUT_' + e.tag, 'U1 GPIO' + e.pin + ' to ' + q + ' to ' + jo, e.drives + '. Safe state is de-energised.');
      } else {
        comp(ref('U'), 'MCP6002', 'Package_SO:SOIC-8_3.9x4.9mm_P1.27mm', 'Buffer for the ' + e.tag + ' 0-10 V stage');
        comp(ref('R'), '10k', 'Resistor_SMD:R_0603_1608Metric', 'PWM filter, first pole, ' + e.tag);
        comp(ref('C'), '1uF', 'Capacitor_SMD:C_0805_2012Metric', 'PWM filter, first pole, ' + e.tag);
        net('PWM_' + e.tag, 'U1 GPIO' + e.pin + ' through the filter and buffer to ' + jo, e.drives + '. Setpoint zero is the safe state.');
      }
    });

    var L = [];
    L.push('(export (version D)');
    L.push('  (design');
    L.push('    (source "' + p.id + '-ELE-001.sch")');
    L.push('    (date "generated by AR.sfEng ' + VERSION + ', design revision ' + REV + '")');
    L.push('    (tool "AR.sfEng — NOT KiCad. This file has never been opened in KiCad, which is not');
    L.push('           installed on the machine that generated it. It is written to the netlist');
    L.push('           s-expression format from the channel list of ' + p.id + ' and has been checked');
    L.push('           only for balanced parentheses. No footprint has been verified to exist in any');
    L.push('           library, no electrical rule check has been run, and no board has been laid out.")');
    L.push('    (sheet (number 1) (name "/") (tstamps "/")))');
    L.push('  (components');
    comps.forEach(function (c) {
      L.push('    (comp (ref "' + c[0] + '")');
      L.push('      (value "' + c[1] + '")');
      L.push('      (footprint "' + c[2] + '")');
      L.push('      (fields (field (name "Note") "' + c[3].replace(/"/g, '\'') + '")))');
    });
    L.push('  )');
    L.push('  (nets');
    nets.forEach(function (q) {
      L.push('    (net (code "' + q[0] + '") (name "' + q[1] + '")');
      L.push('      (node (ref "see note") (pin "1") (pinfunction "' + q[2].replace(/"/g, '\'') + '"))');
      L.push('      (fields (field (name "Why") "' + q[3].replace(/"/g, '\'') + '")))');
    });
    L.push('  ))');
    return { src: L.join('\n') + '\n', comps: comps, nets: nets };
  }

  function pcbRules(p, b) {
    return [
      ['Field and logic separation', '8 mm creepage between any field terminal and the logic section', 'A wet greenhouse and a 230 V contactor are in the same cabinet. The gap is the protection.'],
      ['Analogue return', 'Every sense resistor returns to the converter ground pin, not to the nearest ground pour', 'Shared return current in a ground pour is the most common cause of a drifting analogue reading.'],
      ['I2C length', 'Bus kept under 300 mm on the board; field I2C runs use a differential extender', 'I2C was designed for a board, not for a polytunnel.'],
      ['Current-loop sense', '150 Ohm 0.1 % metal film, 1206, with a copper area of at least 25 mm2 around it', 'The sense resistor is the calibration. A 1 % part is a 1 % reading error you cannot trim out later.'],
      ['Pulse input', 'Clamp diodes within 5 mm of the terminal', 'A flow meter cable is an antenna fifty metres long.'],
      ['Supply', '12 V in, fused at 2 A, reverse-protected by a P-channel MOSFET not a series diode', 'A series diode wastes half a watt and drops the rail when the radio transmits.'],
      ['Test points', 'One per analogue channel, one per rail, labelled with the channel tag', 'Commissioning without test points means cutting tracks.']
    ].concat(b.mux ? [['Multiplexer', 'Each multiplexer leg brought to its own terminal pair', 'Otherwise the three identical sensors can only be told apart by unplugging them.']] : []);
  }

  function wiring(p, b) {
    var rows = [];
    b.map.forEach(function (e) {
      var k = KIND[e.kind] || {};
      rows.push([e.tag, k.part, e.label, String(e.pin), k.iface, k.range, k.cond]);
    });
    b.out.forEach(function (e) {
      var o = OUTKIND[e.kind] || {};
      rows.push([e.tag, o.part, e.label, String(e.pin), e.kind === 'pwm' ? '0-10 V setpoint' : 'Dry contact', o.drives, o.note]);
    });
    return rows;
  }

  function pinTable(p, b) {
    var rows = [], seen = {};
    rows.push(['GPIO ' + PINS.sda, 'I2C SDA', 'Converter' + (b.mux ? ', multiplexer' : '') + ' and digital sensors', 'Fixed by the bus; 4.7 kOhm pull-up']);
    rows.push(['GPIO ' + PINS.scl, 'I2C SCL', 'Same bus', 'Fixed by the bus']);
    b.map.forEach(function (e) {
      if (typeof e.pin !== 'number') return;
      if (seen[e.pin]) { rows.push(['GPIO ' + e.pin, 'CLASH', e.tag, 'Generator fault: this pin is already assigned to ' + seen[e.pin]]); return; }
      seen[e.pin] = e.tag;
      var why = [];
      if (PINS.inputOnly.indexOf(e.pin) >= 0) why.push('input only, which is acceptable here');
      if (PINS.strapping.indexOf(e.pin) >= 0) why.push('strapping pin: must not be pulled at boot');
      if (e.kind === 'pulse') why.push('hardware PCNT unit ' + e.pcnt);
      rows.push(['GPIO ' + e.pin, e.kind === 'ds18b20' ? '1-Wire' : e.kind === 'pulse' ? 'Pulse count' : 'Digital in', e.tag + ' — ' + e.label, why.length ? why.join('; ') : 'Free general-purpose pin']);
    });
    b.out.forEach(function (e) {
      if (typeof e.pin !== 'number') return;
      if (seen[e.pin]) { rows.push(['GPIO ' + e.pin, 'CLASH', e.tag, 'Generator fault: already assigned to ' + seen[e.pin]]); return; }
      seen[e.pin] = e.tag;
      var w = [];
      if (PINS.strapping.indexOf(e.pin) >= 0) w.push('strapping pin: the external pull must not fight the boot level');
      if (e.kind === 'pwm') w.push('LEDC channel, filtered to a setpoint voltage');
      rows.push(['GPIO ' + e.pin, e.kind === 'pwm' ? 'PWM out' : 'Digital out', e.tag + ' — ' + e.label, w.length ? w.join('; ') : 'Free general-purpose pin']);
    });
    rows.push(['GPIO ' + PINS.led, 'Status LED', 'Heartbeat and fault code', 'Strapping pin; the LED is driven low-side so it does not hold it at boot']);
    PINS.flash.forEach(function (f, i) { if (i === 0) rows.push(['GPIO 6-11', 'Not available', 'Internal flash', 'Using these bricks the module. They are listed so nobody tries.']); });
    rows.push(['ADC2 pins', 'Not used for measurement', '—', 'ADC2 cannot be read while the radio is active. Every analogue channel here goes to the external converter instead.']);
    return rows;
  }

  /* ---------------------------------------------------------------- ngspice deck */
  function spice(p, b) {
    var first = b.adcUsed[0];
    var kind = !first ? 'none'
      : (first.kind === 'an:do' || first.kind === 'an:level' || first.kind === 'an:pressure') ? 'loop'
      : first.kind === 'an:batt' ? 'divider'
      : first.kind === 'an:current' ? 'ct'
      : 'rc';
    var L = [];
    L.push('* ' + p.id + '-SIM-001.cir — analogue front end for ' + (first ? first.tag + ' (' + first.label + ')' : 'this build'));
    L.push('* Generated by AR.sfEng ' + VERSION + ', design revision ' + REV + '.');
    L.push('*');
    L.push('* THIS DECK HAS NEVER BEEN SIMULATED. ngspice is not installed on the machine that');
    L.push('* generated it. Every number below is a design intention computed by hand from the');
    L.push('* component values, not a simulator result. Run it yourself before you trust it.');
    L.push('*');
    if (kind === 'none') {
      L.push('* This build has no analogue channels: there is nothing to simulate. The deck is kept');
      L.push('* so the file list is the same for every project and its absence is explicit.');
      L.push('.end');
      return { src: L.join('\n') + '\n', kind: kind };
    }
    L.push('.title ' + p.id + ' front end');
    L.push('');
    if (kind === 'loop') {
      L.push('* 4-20 mA loop into a 150 ohm sense resistor. 4 mA -> 0.6 V, 20 mA -> 3.0 V.');
      L.push('* The converter is set to the +/-4.096 V range so 3.0 V is inside the span with headroom.');
      L.push('Iloop 0 in PWL(0 4m 1 4m 2 12m 3 20m 4 20m)');
      L.push('Rsense in 0 150');
      L.push('Rser    in mid 10k        ; anti-alias, first pole');
      L.push('Cfilt   mid 0 100n        ; fc = 1/(2*pi*10k*100n) = 159 Hz');
      L.push('Cin     mid 0 10p         ; converter input capacitance, nominal');
      L.push('.tran 1m 4');
      L.push('.print tran v(in) v(mid)');
      L.push('* Expected: v(in) steps 0.600, 1.800, 3.000 V; v(mid) follows with a 1 ms time constant.');
    } else if (kind === 'divider') {
      L.push('* Battery divider: 100k over 22k, so 16.0 V in gives 2.885 V at the tap.');
      L.push('Vbat bat 0 PWL(0 10 1 12 2 14 3 16)');
      L.push('Rtop bat tap 100k');
      L.push('Rbot tap 0  22k');
      L.push('Cfilt tap 0 100n');
      L.push('.tran 1m 4');
      L.push('.print tran v(bat) v(tap)');
      L.push('* Expected ratio 22/122 = 0.180328: 12 V -> 2.164 V, 14 V -> 2.525 V, 16 V -> 2.885 V.');
      L.push('* Quiescent drain 16 V / 122 k = 131 uA, which the battery will not notice.');
    } else if (kind === 'ct') {
      L.push('* Split-core CT, 30 A : 1 A nominal, 1:1000, into a burden resistor, biased to mid-rail.');
      L.push('Isec 0 burden SIN(0 42.4m 50)   ; 30 A rms primary -> 30 mA rms sec -> 42.4 mA peak');
      L.push('Rburden burden bias 33');
      L.push('Vbias bias 0 1.65');
      L.push('Cdc burden mid 10u');
      L.push('Rin mid 0 1Meg');
      L.push('.tran 100u 100m');
      L.push('.print tran v(burden) v(mid)');
      L.push('* Expected peak across the burden 42.4 mA x 33 ohm = 1.40 V, riding on 1.65 V, so the');
      L.push('* converter sees 0.25 to 3.05 V at full scale. Sampling must be fast enough for 50 Hz:');
      L.push('* the firmware takes 128 samples over four cycles and computes the rms.');
    } else {
      L.push('* Voltage-output sensor into an RC anti-alias network and the converter input.');
      L.push('Vsens in 0 PWL(0 0 1 1.5 2 3.0 3 0.3)');
      L.push('Rser in mid 10k');
      L.push('Cfilt mid 0 100n');
      L.push('Cin mid 0 10p');
      L.push('Rleak mid 0 10Meg          ; converter input leakage, worst case');
      L.push('.tran 1m 4');
      L.push('.print tran v(in) v(mid)');
      L.push('* Expected: 1 ms time constant, so a step settles to 0.1 % in about 7 ms; the firmware');
      L.push('* waits 20 ms after switching the multiplexer before it reads.');
      L.push('* The 10 Mohm leakage with a 10 k series resistor costs 0.1 % of reading, which is');
      L.push('* below the conversion noise and is therefore ignored.');
    }
    L.push('');
    L.push('.end');
    return { src: L.join('\n') + '\n', kind: kind };
  }

  function simSteps(p, b, kind) {
    var base = [
      ['1', 'Install ngspice', 'It is not installed here. On Debian: apt install ngspice. The deck is plain text and needs nothing else.'],
      ['2', 'Run the deck', 'ngspice -b ' + p.id + '-SIM-001.cir > ' + p.id + '-SIM-001.out'],
      ['3', 'Compare against the comments', 'Every expected value in the deck was computed by hand. If the simulator disagrees, one of the two is wrong and it matters which.']
    ];
    if (kind === 'loop') base.push(['4', 'Check the 3.0 V point', 'A 20 mA reading must not clip the converter. If it does, the sense resistor is too large for the range selected in firmware.']);
    if (kind === 'ct') base.push(['4', 'Check the sampling rate', 'Sweep the source frequency to 60 Hz and confirm the rms window still covers whole cycles.']);
    if (kind === 'rc' || kind === 'divider') base.push(['4', 'Check the settling time', 'Confirm the firmware\'s 20 ms settle is at least seven time constants of whatever network you actually fit.']);
    base.push([String(base.length + 1), 'Record what you got', 'Put the real output next to the generated deck. This site records that it was never run; your copy should record that it was.']);
    return base;
  }

  /* ---------------------------------------------------------------- portable control core.
     Everything the system decides lives here: the psychrometry, the dissolved-oxygen saturation,
     the soil-moisture conversion, the water balance and the irrigation decision with its limits
     and its three fail-safe paths. It depends on math.h and stdint.h and nothing else, so it can
     be compiled for the ESP32, for an AVR, or for a desktop and tested there.

     The same formulas exist in four places on this site: here, in the Python recording service,
     in the browser calculators, and in the lesson text. All four were checked against one
     independent Python reference, not against each other. */
  function core(p, b) {
    var L = [];
    var guard = 'SF_' + p.id.replace(/[^A-Z0-9]/gi, '_').toUpperCase() + '_CORE_H';
    L.push('/* src/sf_core.h — portable control core for ' + p.id + ' (' + p.name + ').');
    L.push('   Generated by AR.sfEng ' + VERSION + ', design revision ' + REV + '.');
    L.push('');
    L.push('   No board, no Arduino, no operating system: math.h and stdint.h only. Compile it for');
    L.push('   the ESP32, for an AVR, or for your desktop and run the host test beside it.');
    L.push('');
    L.push('   Units are stated on every function and are not negotiable: temperature in degrees');
    L.push('   Celsius, vapour pressure in kilopascals, depth in millimetres, volume in cubic metres,');
    L.push('   dissolved oxygen in milligrams per litre, time in seconds.');
    L.push('');
    L.push('   On an 8-bit AVR, double is 32-bit. The reference values in the host test are given to');
    L.push('   six decimals and will NOT match at 32-bit precision; the test uses a tolerance that');
    L.push('   says so. On the ESP32, double is 64-bit and they do match. */');
    L.push('#ifndef ' + guard);
    L.push('#define ' + guard);
    L.push('');
    L.push('#include <math.h>');
    L.push('#include <stdint.h>');
    L.push('');
    L.push('typedef double sf_real;');
    L.push('');
    L.push('/* Quality of a single reading. A channel that did not answer is MISSING, never zero:');
    L.push('   zero soil moisture and a dead sensor are not the same thing and must never be');
    L.push('   averaged together. */');
    L.push('enum SfQuality {');
    L.push('  SF_OK      = 0,  /* in range, fresh, calibration current */');
    L.push('  SF_MISSING = 1,  /* the sensor did not answer at all */');
    L.push('  SF_STALE   = 2,  /* the last good value is older than the allowed age */');
    L.push('  SF_RANGE   = 3,  /* answered, but outside what the transducer can mean */');
    L.push('  SF_UNCAL   = 4   /* answered and in range, but the calibration has expired */');
    L.push('};');
    L.push('');
    L.push('/* ---- psychrometry ------------------------------------------------------- */');
    L.push('');
    L.push('/* Saturation vapour pressure over water, kPa, from air temperature in degC.');
    L.push('   Buck (1981), equation 4a for water, the form used over the range -20 to +50 degC. */');
    L.push('static sf_real sf_es(sf_real t_c) {');
    L.push('  return 0.61121 * exp((18.678 - t_c / 234.5) * (t_c / (257.14 + t_c)));');
    L.push('}');
    L.push('');
    L.push('/* Vapour-pressure deficit referred to air, kPa. */');
    L.push('static sf_real sf_vpd(sf_real t_c, sf_real rh_pct) {');
    L.push('  return sf_es(t_c) * (1.0 - rh_pct / 100.0);');
    L.push('}');
    L.push('');
    L.push('/* Vapour-pressure deficit referred to the LEAF, kPa: saturation at leaf temperature');
    L.push('   minus the actual vapour pressure of the air. This is the one the plant experiences,');
    L.push('   and on a sunny morning it differs from the air-referred figure by a third. */');
    L.push('static sf_real sf_vpd_leaf(sf_real t_air_c, sf_real rh_pct, sf_real t_leaf_c) {');
    L.push('  return sf_es(t_leaf_c) - sf_es(t_air_c) * rh_pct / 100.0;');
    L.push('}');
    L.push('');
    L.push('/* Dew point, degC, by inverting Buck. Below this the glass, the fruit and the');
    L.push('   controller enclosure all get wet. */');
    L.push('static sf_real sf_dew_point(sf_real t_c, sf_real rh_pct) {');
    L.push('  const sf_real b = 18.678, c = 257.14, d = 234.5;');
    L.push('  sf_real gamma = log(rh_pct / 100.0) + (b - t_c / d) * (t_c / (c + t_c));');
    L.push('  return c * gamma / (b - gamma);');
    L.push('}');
    L.push('');
    L.push('/* ---- soil ---------------------------------------------------------------- */');
    L.push('');
    L.push('/* Volumetric water content, percent v/v, from relative permittivity.');
    L.push('   Topp, Davis and Annan (1980). A general curve for mineral soils, NOT a calibration:');
    L.push('   in an organic or a very saline soil it can be out by ten points. */');
    L.push('static sf_real sf_topp_vwc(sf_real er) {');
    L.push('  return (-5.3e-2 + 2.92e-2 * er - 5.5e-4 * er * er + 4.3e-6 * er * er * er) * 100.0;');
    L.push('}');
    L.push('');
    L.push('/* Total available water in the root zone, mm, from field capacity and permanent');
    L.push('   wilting point as percent by WEIGHT, bulk density in g/cm3 and root depth in cm. */');
    L.push('static sf_real sf_taw_mm(sf_real fc_pct, sf_real pwp_pct, sf_real bd, sf_real depth_cm) {');
    L.push('  return (fc_pct - pwp_pct) / 100.0 * bd * depth_cm * 10.0;');
    L.push('}');
    L.push('');
    L.push('/* Readily available water, mm: the fraction of TAW that may be used before the crop');
    L.push('   is stressed. p is typically 0.4 to 0.6 depending on crop and demand. */');
    L.push('static sf_real sf_raw_mm(sf_real taw_mm, sf_real p) { return taw_mm * p; }');
    L.push('');
    L.push('/* ---- water balance ------------------------------------------------------- */');
    L.push('');
    L.push('/* Crop evapotranspiration, mm/day. */');
    L.push('static sf_real sf_etc(sf_real eto_mm, sf_real kc) { return eto_mm * kc; }');
    L.push('');
    L.push('/* Net irrigation requirement, mm: what the crop needs less effective rainfall.');
    L.push('   Clamped at zero, because a wet week does not create credit for a dry one. */');
    L.push('static sf_real sf_net_mm(sf_real etc_mm, sf_real rain_eff_mm) {');
    L.push('  sf_real n = etc_mm - rain_eff_mm;');
    L.push('  return n > 0.0 ? n : 0.0;');
    L.push('}');
    L.push('');
    L.push('/* Gross depth, mm, from the net depth and the system application efficiency.');
    L.push('   eff is a fraction: 0.85 for a well-maintained drip system, 0.65 for a sprinkler. */');
    L.push('static sf_real sf_gross_mm(sf_real net_mm, sf_real eff) {');
    L.push('  if (eff <= 0.0) return 0.0;');
    L.push('  return net_mm / eff;');
    L.push('}');
    L.push('');
    L.push('/* Volume for an area, cubic metres. 1 mm over 1 ha is 10 m3. */');
    L.push('static sf_real sf_volume_m3(sf_real gross_mm, sf_real area_ha) {');
    L.push('  return gross_mm * area_ha * 10.0;');
    L.push('}');
    L.push('');
    L.push('/* Drip run time, seconds, for a required depth over the area one emitter wets.');
    L.push('   q_lph is the emitter flow rate; area_m2 is the area served by one emitter. */');
    L.push('static sf_real sf_run_seconds(sf_real depth_mm, sf_real area_m2, sf_real q_lph) {');
    L.push('  if (q_lph <= 0.0) return 0.0;');
    L.push('  return depth_mm * area_m2 / q_lph * 3600.0;');
    L.push('}');
    L.push('');
    L.push('/* ---- water quality ------------------------------------------------------- */');
    L.push('');
    L.push('/* Dissolved-oxygen saturation, mg/L, at a water temperature in degC, a salinity in');
    L.push('   parts per thousand and an altitude in metres. Benson and Krause (1984), the form');
    L.push('   adopted by APHA Standard Methods. At 20 degC, zero salinity, sea level this returns');
    L.push('   9.09 mg/L, which is the value in every table. A pond reading is meaningless without');
    L.push('   it: 6 mg/L is comfortable at 10 degC and an emergency at 32 degC. */');
    L.push('static sf_real sf_do_saturation(sf_real t_c, sf_real salinity_ppt, sf_real altitude_m) {');
    L.push('  sf_real tk = t_c + 273.15;');
    L.push('  sf_real ln_c = -139.34411');
    L.push('               + 1.575701e5 / tk');
    L.push('               - 6.642308e7 / (tk * tk)');
    L.push('               + 1.243800e10 / (tk * tk * tk)');
    L.push('               - 8.621949e11 / (tk * tk * tk * tk);');
    L.push('  if (salinity_ppt > 0.0) {');
    L.push('    ln_c -= salinity_ppt * (1.7674e-2 - 1.0754e1 / tk + 2.1407e3 / (tk * tk));');
    L.push('  }');
    L.push('  sf_real c = exp(ln_c);');
    L.push('  if (altitude_m != 0.0) {');
    L.push('    /* Barometric ratio from the standard atmosphere. Oxygen solubility follows the');
    L.push('       partial pressure, so a pond at 1500 m holds about 17 percent less than the table. */');
    L.push('    sf_real ratio = pow(1.0 - altitude_m / 44307.69231, 5.25328);');
    L.push('    c *= ratio;');
    L.push('  }');
    L.push('  return c;');
    L.push('}');
    L.push('');
    L.push('/* ---- production ---------------------------------------------------------- */');
    L.push('');
    L.push('/* Growing degree days for one day, with an upper cap. Both the base and the cap are');
    L.push('   crop properties: 10 and 30 for maize, 0 and 25 for wheat. */');
    L.push('static sf_real sf_gdd(sf_real tmax, sf_real tmin, sf_real base, sf_real cap) {');
    L.push('  if (tmax > cap) tmax = cap;');
    L.push('  if (tmin > cap) tmin = cap;');
    L.push('  if (tmax < base) tmax = base;');
    L.push('  if (tmin < base) tmin = base;');
    L.push('  return (tmax + tmin) / 2.0 - base;');
    L.push('}');
    L.push('');
    L.push('/* Average daily gain, grams per day. */');
    L.push('static sf_real sf_adg_g(sf_real start_kg, sf_real end_kg, sf_real days) {');
    L.push('  if (days <= 0.0) return 0.0;');
    L.push('  return (end_kg - start_kg) * 1000.0 / days;');
    L.push('}');
    L.push('');
    L.push('/* Feed conversion ratio: kilograms of feed per kilogram of gain. */');
    L.push('static sf_real sf_fcr(sf_real feed_kg, sf_real gain_kg) {');
    L.push('  if (gain_kg <= 0.0) return 0.0;');
    L.push('  return feed_kg / gain_kg;');
    L.push('}');
    L.push('');
    L.push('/* ---- quality flags ------------------------------------------------------- */');
    L.push('');
    L.push('/* A reading that is outside what the transducer can physically mean is RANGE, not a');
    L.push('   number to average. */');
    L.push('static int sf_range_flag(sf_real v, sf_real lo, sf_real hi) {');
    L.push('  if (v < lo || v > hi) return (int) SF_RANGE;');
    L.push('  return (int) SF_OK;');
    L.push('}');
    L.push('');
    L.push('/* Age check in seconds. age_s is now minus the timestamp of the last good value. */');
    L.push('static int sf_age_flag(int32_t age_s, int32_t max_age_s) {');
    L.push('  if (age_s < 0) return (int) SF_MISSING;');
    L.push('  if (age_s > max_age_s) return (int) SF_STALE;');
    L.push('  return (int) SF_OK;');
    L.push('}');
    L.push('');
    L.push('/* ---- the irrigation decision -------------------------------------------- */');
    L.push('');
    L.push('/* Why the controller did what it did. Every run and every refusal carries one of these,');
    L.push('   and it is written into the record. A system that cannot say why it did not water is a');
    L.push('   system nobody will trust after the first dry week. */');
    L.push('enum SfDecision {');
    L.push('  SF_RUN            = 0,  /* irrigate, for the computed number of seconds */');
    L.push('  SF_HOLD_WET       = 1,  /* soil above the refill point: nothing is needed */');
    L.push('  SF_HOLD_NO_DATA   = 2,  /* a required input is missing or stale: FAIL SAFE, do not run */');
    L.push('  SF_HOLD_NO_WATER  = 3,  /* source below its reserve: protect the pump */');
    L.push('  SF_HOLD_LOCKOUT   = 4,  /* minimum interval since the last run has not elapsed */');
    L.push('  SF_HOLD_MANUAL    = 5,  /* hand override at the equipment: the field always wins */');
    L.push('  SF_RUN_CLAMPED    = 6   /* run, but shortened by the maximum run time or volume */');
    L.push('};');
    L.push('');
    L.push('struct SfIrrigationInputs {');
    L.push('  sf_real depletion_mm;    /* current soil water depletion in the root zone */');
    L.push('  sf_real raw_mm;          /* readily available water: the refill point */');
    L.push('  sf_real eto_mm;          /* reference evapotranspiration for the period */');
    L.push('  sf_real kc;              /* crop coefficient for the growth stage */');
    L.push('  sf_real rain_eff_mm;     /* effective rainfall over the same period */');
    L.push('  sf_real eff;             /* system application efficiency, a fraction */');
    L.push('  sf_real area_m2;         /* area served by one emitter */');
    L.push('  sf_real q_lph;           /* emitter flow rate */');
    L.push('  sf_real tank_m3;         /* water available in the source */');
    L.push('  sf_real tank_reserve_m3; /* reserve that must not be drawn down */');
    L.push('  sf_real zone_area_ha;    /* area of the zone being watered */');
    L.push('  int32_t since_last_s;    /* seconds since the last run ended */');
    L.push('  int32_t min_interval_s;  /* minimum permitted interval */');
    L.push('  int32_t max_run_s;       /* maximum permitted single run */');
    L.push('  int     soil_quality;    /* SfQuality of the soil reading */');
    L.push('  int     tank_quality;    /* SfQuality of the source level reading */');
    L.push('  int     manual_override; /* non-zero if a hand switch is held at the equipment */');
    L.push('};');
    L.push('');
    L.push('struct SfIrrigationResult {');
    L.push('  int     decision;        /* SfDecision */');
    L.push('  int32_t run_s;           /* seconds to run; zero on any hold */');
    L.push('  sf_real net_mm;          /* net requirement computed */');
    L.push('  sf_real gross_mm;        /* gross depth after efficiency */');
    L.push('  sf_real volume_m3;       /* volume the run will draw */');
    L.push('};');
    L.push('');
    L.push('/* The decision, in a fixed order that must not be rearranged. Safety first, then the');
    L.push('   equipment, then the crop. The order is the specification: an implementation that');
    L.push('   checks the soil before it checks whether the data is real will water a dry field');
    L.push('   forever when a sensor cable is cut. */');
    L.push('static struct SfIrrigationResult sf_decide(const struct SfIrrigationInputs* in) {');
    L.push('  struct SfIrrigationResult r;');
    L.push('  r.decision = (int) SF_HOLD_NO_DATA;');
    L.push('  r.run_s = 0;');
    L.push('  r.net_mm = 0.0;');
    L.push('  r.gross_mm = 0.0;');
    L.push('  r.volume_m3 = 0.0;');
    L.push('  if (!in) return r;');
    L.push('');
    L.push('  /* 1. A person at the machine outranks the controller, always. */');
    L.push('  if (in->manual_override) { r.decision = (int) SF_HOLD_MANUAL; return r; }');
    L.push('');
    L.push('  /* 2. FAIL SAFE. Without a trustworthy soil reading or source level the controller does');
    L.push('        not guess. The cost of not watering for one cycle is small; the cost of emptying');
    L.push('        a tank through a burst line onto a dry field is not. */');
    L.push('  if (in->soil_quality != (int) SF_OK && in->soil_quality != (int) SF_UNCAL) return r;');
    L.push('  if (in->tank_quality != (int) SF_OK && in->tank_quality != (int) SF_UNCAL) return r;');
    L.push('');
    L.push('  /* 3. Protect the pump: never draw the source below its reserve. */');
    L.push('  if (in->tank_m3 <= in->tank_reserve_m3) { r.decision = (int) SF_HOLD_NO_WATER; return r; }');
    L.push('');
    L.push('  /* 4. Minimum interval, so a noisy sensor cannot cycle the pump to death. */');
    L.push('  if (in->since_last_s < in->min_interval_s) { r.decision = (int) SF_HOLD_LOCKOUT; return r; }');
    L.push('');
    L.push('  /* 5. Is anything needed at all? The refill point, not a calendar, decides. */');
    L.push('  if (in->depletion_mm < in->raw_mm) { r.decision = (int) SF_HOLD_WET; return r; }');
    L.push('');
    L.push('  /* 6. How much. */');
    L.push('  r.net_mm = sf_net_mm(sf_etc(in->eto_mm, in->kc), in->rain_eff_mm);');
    L.push('  if (r.net_mm <= 0.0) { r.decision = (int) SF_HOLD_WET; return r; }');
    L.push('  r.gross_mm = sf_gross_mm(r.net_mm, in->eff);');
    L.push('  r.volume_m3 = sf_volume_m3(r.gross_mm, in->zone_area_ha);');
    L.push('');
    L.push('  /* 7. Clamp to the volume actually available above the reserve. */');
    L.push('  {');
    L.push('    sf_real usable = in->tank_m3 - in->tank_reserve_m3;');
    L.push('    int clamped = 0;');
    L.push('    sf_real depth = r.gross_mm;');
    L.push('    sf_real secs;');
    L.push('    if (r.volume_m3 > usable && r.volume_m3 > 0.0) {');
    L.push('      depth = r.gross_mm * (usable / r.volume_m3);');
    L.push('      r.volume_m3 = usable;');
    L.push('      clamped = 1;');
    L.push('    }');
    L.push('    secs = sf_run_seconds(depth, in->area_m2, in->q_lph);');
    L.push('    if (in->max_run_s > 0 && secs > (sf_real) in->max_run_s) {');
    L.push('      secs = (sf_real) in->max_run_s;');
    L.push('      clamped = 1;');
    L.push('    }');
    L.push('    r.run_s = (int32_t) (secs + 0.5);');
    L.push('    r.decision = clamped ? (int) SF_RUN_CLAMPED : (int) SF_RUN;');
    L.push('    if (r.run_s <= 0) { r.decision = (int) SF_HOLD_WET; r.run_s = 0; }');
    L.push('  }');
    L.push('  return r;');
    L.push('}');
    L.push('');
    if (chOf(p, 'an:do').length) {
      L.push('/* ---- dissolved-oxygen alarm --------------------------------------------- */');
      L.push('');
      L.push('/* Two stages, because one threshold is useless. Fish are uncomfortable well before');
      L.push('   they die, and the aerator must start at the first stage, not the second. */');
      L.push('enum SfDoStage { SF_DO_NORMAL = 0, SF_DO_WARN = 1, SF_DO_CRITICAL = 2, SF_DO_UNKNOWN = 3 };');
      L.push('');
      L.push('static int sf_do_stage(sf_real do_mgl, sf_real water_t_c, sf_real salinity_ppt,');
      L.push('                       sf_real altitude_m, int quality) {');
      L.push('  sf_real sat, pct;');
      L.push('  if (quality != (int) SF_OK && quality != (int) SF_UNCAL) return (int) SF_DO_UNKNOWN;');
      L.push('  sat = sf_do_saturation(water_t_c, salinity_ppt, altitude_m);');
      L.push('  if (sat <= 0.0) return (int) SF_DO_UNKNOWN;');
      L.push('  pct = do_mgl / sat * 100.0;');
      L.push('  /* Absolute and relative together: 4 mg/L is critical whatever the saturation says,');
      L.push('     and 40 percent of saturation is a failing pond even if the absolute figure looks');
      L.push('     survivable on a cold morning. */');
      L.push('  if (do_mgl < 4.0 || pct < 40.0) return (int) SF_DO_CRITICAL;');
      L.push('  if (do_mgl < 5.0 || pct < 60.0) return (int) SF_DO_WARN;');
      L.push('  return (int) SF_DO_NORMAL;');
      L.push('}');
      L.push('');
    }
    L.push('#endif /* ' + guard + ' */');
    return L.join('\n') + '\n';
  }

  /* The type-check translation unit. avr-libc has no <cstdio> and no host runtime, so the only
     thing that can be proved on this machine is that the header compiles and that every function
     in it has a usable signature. Taking the address of each one forces the compiler to generate
     and check it; a declared-but-never-instantiated function proves nothing. */
  function coreCheck(p) {
    var hasDo = chOf(p, 'an:do').length > 0;
    var L = [];
    L.push('/* ' + p.id.toLowerCase() + '_core_check.cpp — compile-only check for sf_core.h.');
    L.push('   This is NOT the host test. It runs no arithmetic and asserts no value. It proves');
    L.push('   exactly one thing: that the header compiles clean for a freestanding target and that');
    L.push('   every function in it exists with the signature the firmware expects. It is the only');
    L.push('   check that can be run on the machine that generated this site, which has avr-g++ and');
    L.push('   no host C++ compiler at all. */');
    L.push('#include "sf_core.h"');
    L.push('');
    L.push('typedef sf_real (*fn2)(sf_real, sf_real);');
    L.push('typedef sf_real (*fn3)(sf_real, sf_real, sf_real);');
    L.push('typedef sf_real (*fn4)(sf_real, sf_real, sf_real, sf_real);');
    L.push('typedef sf_real (*fn1)(sf_real);');
    L.push('');
    L.push('fn1 t_es          = &sf_es;');
    L.push('fn1 t_topp        = &sf_topp_vwc;');
    L.push('fn2 t_vpd         = &sf_vpd;');
    L.push('fn2 t_dew         = &sf_dew_point;');
    L.push('fn2 t_etc         = &sf_etc;');
    L.push('fn2 t_net         = &sf_net_mm;');
    L.push('fn2 t_gross       = &sf_gross_mm;');
    L.push('fn2 t_vol         = &sf_volume_m3;');
    L.push('fn2 t_raw         = &sf_raw_mm;');
    L.push('fn2 t_fcr         = &sf_fcr;');
    L.push('fn3 t_vpdleaf     = &sf_vpd_leaf;');
    L.push('fn3 t_run         = &sf_run_seconds;');
    L.push('fn3 t_do          = &sf_do_saturation;');
    L.push('fn3 t_adg         = &sf_adg_g;');
    L.push('fn4 t_taw         = &sf_taw_mm;');
    L.push('fn4 t_gdd         = &sf_gdd;');
    L.push('');
    L.push('int (*t_rangeflag)(sf_real, sf_real, sf_real) = &sf_range_flag;');
    L.push('int (*t_ageflag)(int32_t, int32_t) = &sf_age_flag;');
    L.push('struct SfIrrigationResult (*t_decide)(const struct SfIrrigationInputs*) = &sf_decide;');
    if (hasDo) L.push('int (*t_dostage)(sf_real, sf_real, sf_real, sf_real, int) = &sf_do_stage;');
    L.push('');
    L.push('/* The enumerations must stay stable: the recording service decodes these integers. */');
    L.push('static const int t_enum_ok    = (int) SF_OK;');
    L.push('static const int t_enum_run   = (int) SF_RUN;');
    L.push('static const int t_enum_nodat = (int) SF_HOLD_NO_DATA;');
    L.push('const int* t_enums[] = { &t_enum_ok, &t_enum_run, &t_enum_nodat };');
    return L.join('\n') + '\n';
  }

  /* The host test. It asserts every reference value against the independent Python reference.
     It has never been run: there is no host C++ compiler on this machine. */
  function coreTest(p) {
    var cases = [
      ['sf_es(25)', 'sf_es(25.0)', 3.168531, 'Buck 1981 saturation vapour pressure at 25 degC, kPa'],
      ['sf_vpd(25,60)', 'sf_vpd(25.0, 60.0)', 1.267413, 'Air-referred VPD, kPa'],
      ['sf_vpd_leaf(25,60,23)', 'sf_vpd_leaf(25.0, 60.0, 23.0)', 0.908729, 'Leaf-referred VPD with the leaf 2 degC below air, kPa'],
      ['sf_dew_point(25,60)', 'sf_dew_point(25.0, 60.0)', 16.632699, 'Dew point, degC'],
      ['sf_topp_vwc(16)', 'sf_topp_vwc(16.0)', 29.101280, 'Topp 1980, percent v/v at a permittivity of 16'],
      ['sf_taw_mm(28,13,1.35,60)', 'sf_taw_mm(28.0, 13.0, 1.35, 60.0)', 121.5, 'Total available water, mm'],
      ['sf_raw_mm(121.5,0.5)', 'sf_raw_mm(121.5, 0.5)', 60.75, 'Readily available water, mm'],
      ['sf_etc(5.8,1.15)', 'sf_etc(5.8, 1.15)', 6.670000, 'Crop ET, mm/day'],
      ['sf_net_mm(6.736047,1.5)', 'sf_net_mm(6.736047, 1.5)', 5.236047, 'Net requirement, mm'],
      ['sf_gross_mm(5.236047,0.85)', 'sf_gross_mm(5.236047, 0.85)', 6.160055, 'Gross depth, mm'],
      ['sf_volume_m3(6.160055,2.0)', 'sf_volume_m3(6.160055, 2.0)', 123.201102, 'Volume over 2 ha, m3'],
      ['sf_run_seconds(6,1.5,2)', 'sf_run_seconds(6.0, 1.5, 2.0)', 16200.0, 'Drip run time, seconds (1.8 h)'],
      ['sf_do_saturation(20,0,0)', 'sf_do_saturation(20.0, 0.0, 0.0)', 9.092426, 'DO saturation at 20 degC, mg/L — the textbook 9.09'],
      ['sf_do_saturation(30,0,0)', 'sf_do_saturation(30.0, 0.0, 0.0)', 7.558796, 'DO saturation at 30 degC, mg/L — the textbook 7.56'],
      ['sf_do_saturation(28,0,500)', 'sf_do_saturation(28.0, 0.0, 500.0)', 7.374737, 'DO saturation at 28 degC and 500 m, mg/L'],
      ['sf_gdd(31,17,10,30)', 'sf_gdd(31.0, 17.0, 10.0, 30.0)', 13.5, 'GDD with the maximum capped at 30'],
      ['sf_adg_g(4,5,35)', 'sf_adg_g(4.0, 5.0, 35.0)', 28.571429, 'Average daily gain, g/day'],
      ['sf_fcr(4200,1500)', 'sf_fcr(4200.0, 1500.0)', 2.8, 'Feed conversion ratio']
    ];
    var L = [];
    L.push('/* src/' + p.id.toLowerCase() + '_core_test.cpp — host test for the ' + p.id + ' control core.');
    L.push('   Generated by AR.sfEng ' + VERSION + '.');
    L.push('');
    L.push('   THIS TEST HAS NEVER BEEN RUN. The machine that generated this site has avr-g++ for');
    L.push('   the AVR target and no host C++ compiler, so there is nothing here to run it on. The');
    L.push('   expected values are not guesses: every one comes from an independent Python');
    L.push('   implementation of the same published formula, and the two were compared before this');
    L.push('   file was written. But a value checked in Python and a value checked in C++ are not');
    L.push('   the same claim, and this site does not make the second one.');
    L.push('');
    L.push('   Build:  g++ -std=c++11 -Wall -Wextra -O2 -o core_test ' + p.id.toLowerCase() + '_core_test.cpp -lm');
    L.push('   Run:    ./core_test                 (exit status 0 means every case passed) */');
    L.push('#include <cstdio>');
    L.push('#include <cmath>');
    L.push('#include "sf_core.h"');
    L.push('');
    L.push('static int failures = 0;');
    L.push('static int checks = 0;');
    L.push('');
    L.push('/* 1e-6 relative. On a 64-bit double this is comfortable. On an AVR, where double is');
    L.push('   32 bits, it will fail, and that failure is correct information: do not run the');
    L.push('   water balance on an 8-bit part. */');
    L.push('static void expect(const char* what, double got, double want, const char* why) {');
    L.push('  double scale = std::fabs(want) > 1.0 ? std::fabs(want) : 1.0;');
    L.push('  checks++;');
    L.push('  if (std::fabs(got - want) > 1e-6 * scale) {');
    L.push('    failures++;');
    L.push('    std::printf("FAIL %-34s got %.6f want %.6f   (%s)\\n", what, got, want, why);');
    L.push('  } else {');
    L.push('    std::printf("ok   %-34s %.6f   (%s)\\n", what, got, why);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('int main() {');
    L.push('  /* --- published formulas against the independent reference ---------------- */');
    cases.forEach(function (c) {
      L.push('  expect("' + c[0] + '", ' + c[1] + ', ' + c[2].toFixed(6) + ',');
      L.push('         "' + c[3] + '");');
    });
    L.push('');
    L.push('  /* --- the decision, path by path ----------------------------------------- */');
    L.push('  {');
    L.push('    struct SfIrrigationInputs in;');
    L.push('    struct SfIrrigationResult r;');
    L.push('    /* A zone that needs water and can have it. */');
    L.push('    in.depletion_mm = 70.0; in.raw_mm = 60.75;');
    L.push('    in.eto_mm = 5.8; in.kc = 1.15; in.rain_eff_mm = 1.5; in.eff = 0.85;');
    L.push('    in.area_m2 = 1.5; in.q_lph = 2.0;');
    L.push('    in.tank_m3 = 50.0; in.tank_reserve_m3 = 5.0; in.zone_area_ha = 0.2;');
    L.push('    in.since_last_s = 86400; in.min_interval_s = 21600; in.max_run_s = 0;');
    L.push('    in.soil_quality = (int) SF_OK; in.tank_quality = (int) SF_OK;');
    L.push('    in.manual_override = 0;');
    L.push('');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: run", (double) r.decision, (double) SF_RUN,');
    L.push('           "dry soil, water available, interval elapsed");');
    L.push('    expect("decide: net mm", r.net_mm, 5.170000,');
    L.push('           "5.8 x 1.15 = 6.67 ETc, less 1.5 mm effective rain");');
    L.push('    expect("decide: gross mm", r.gross_mm, 6.082353,');
    L.push('           "5.17 mm at 85 percent application efficiency");');
    L.push('');
    L.push('    /* A missing soil reading must NOT water. This is the whole point. */');
    L.push('    in.soil_quality = (int) SF_MISSING;');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: no data holds", (double) r.decision, (double) SF_HOLD_NO_DATA,');
    L.push('           "a cut sensor cable must never cause irrigation");');
    L.push('    expect("decide: no data run_s", (double) r.run_s, 0.0, "and it runs for zero seconds");');
    L.push('    in.soil_quality = (int) SF_OK;');
    L.push('');
    L.push('    /* A stale reading is treated exactly like a missing one. */');
    L.push('    in.tank_quality = (int) SF_STALE;');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: stale holds", (double) r.decision, (double) SF_HOLD_NO_DATA,');
    L.push('           "an old level reading is not a level reading");');
    L.push('    in.tank_quality = (int) SF_OK;');
    L.push('');
    L.push('    /* The source at its reserve protects the pump. */');
    L.push('    in.tank_m3 = 5.0;');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: no water", (double) r.decision, (double) SF_HOLD_NO_WATER,');
    L.push('           "never draw the tank below its reserve");');
    L.push('    in.tank_m3 = 50.0;');
    L.push('');
    L.push('    /* Lockout stops short cycling. */');
    L.push('    in.since_last_s = 600;');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: lockout", (double) r.decision, (double) SF_HOLD_LOCKOUT,');
    L.push('           "a noisy sensor must not cycle the pump");');
    L.push('    in.since_last_s = 86400;');
    L.push('');
    L.push('    /* Wet soil needs nothing. */');
    L.push('    in.depletion_mm = 10.0;');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: wet", (double) r.decision, (double) SF_HOLD_WET,');
    L.push('           "depletion below the refill point");');
    L.push('    in.depletion_mm = 70.0;');
    L.push('');
    L.push('    /* The hand switch outranks everything above. */');
    L.push('    in.manual_override = 1;');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: manual", (double) r.decision, (double) SF_HOLD_MANUAL,');
    L.push('           "a person at the machine always wins");');
    L.push('    in.manual_override = 0;');
    L.push('');
    L.push('    /* The maximum run time clamps and says that it clamped. */');
    L.push('    in.max_run_s = 1800;');
    L.push('    r = sf_decide(&in);');
    L.push('    expect("decide: clamped", (double) r.decision, (double) SF_RUN_CLAMPED,');
    L.push('           "a long computed run is shortened, not silently obeyed");');
    L.push('    expect("decide: clamped run_s", (double) r.run_s, 1800.0, "to exactly the limit");');
    L.push('  }');
    if (chOf(p, 'an:do').length) {
      L.push('');
      L.push('  /* --- the dissolved-oxygen alarm ----------------------------------------- */');
      L.push('  expect("do_stage: healthy", (double) sf_do_stage(7.0, 28.0, 0.0, 500.0, (int) SF_OK),');
      L.push('         (double) SF_DO_NORMAL, "7.0 mg/L against 7.375 saturation is 94.9 percent");');
      L.push('  expect("do_stage: warn", (double) sf_do_stage(4.3, 28.0, 0.0, 500.0, (int) SF_OK),');
      L.push('         (double) SF_DO_WARN, "4.3 mg/L is 58.3 percent: start the aerator now");');
      L.push('  expect("do_stage: critical", (double) sf_do_stage(3.5, 28.0, 0.0, 500.0, (int) SF_OK),');
      L.push('         (double) SF_DO_CRITICAL, "below 4 mg/L absolute, whatever the percentage says");');
      L.push('  expect("do_stage: unknown", (double) sf_do_stage(7.0, 28.0, 0.0, 500.0, (int) SF_MISSING),');
      L.push('         (double) SF_DO_UNKNOWN, "a dead probe is not a healthy pond");');
    }
    L.push('');
    L.push('  std::printf("\\n%d checks, %d failures\\n", checks, failures);');
    L.push('  return failures == 0 ? 0 : 1;');
    L.push('}');
    return { src: L.join('\n') + '\n', cases: cases };
  }

  /* ---------------------------------------------------------------- ESP32 firmware */
  function firmware(p, b) {
    var cols = ['device', 'seq', 'uptime_s', 'vbat_v'];
    b.map.forEach(function (e) { cols.push(e.tag + '_raw'); cols.push(e.tag + '_q'); });
    b.out.forEach(function (e) { cols.push(e.tag + '_state'); });
    cols.push('decision');
    cols.push('run_s');

    var L = [];
    L.push('/* src/main.cpp — ' + p.id + ' ' + p.name + ', ESP32-WROOM-32 firmware.');
    L.push('   Generated by AR.sfEng ' + VERSION + ', design revision ' + REV + ', from the channel list');
    L.push('   of ' + p.id + '. The pin numbers below are the same assignment as the pin table, the');
    L.push('   wiring table and the netlist, because all four are generated from that one list.');
    L.push('');
    L.push('   THIS FIRMWARE HAS NEVER BEEN COMPILED. There is no Xtensa toolchain on the machine');
    L.push('   that generated it: PlatformIO here has the AVR toolchain only. Expect to fix things.');
    L.push('   What HAS been compiled is sf_core.h, which is where all the arithmetic lives.');
    L.push('');
    L.push('   Sampling: every channel is read, then the core decides, then one line is published.');
    L.push('   A channel that does not answer is published with a quality flag, never as zero. */');
    L.push('#include <Arduino.h>');
    L.push('#include <Wire.h>');
    if (b.onewire) { L.push('#include <OneWire.h>'); L.push('#include <DallasTemperature.h>'); }
    if (b.shtCount) L.push('#include <Adafruit_SHT31.h>');
    if (b.extAdc) L.push('#include <Adafruit_ADS1X15.h>');
    if (b.pulse) L.push('#include "driver/pcnt.h"');
    L.push('#include "sf_core.h"');
    L.push('');
    L.push('static const char* DEVICE = "' + p.id + '";');
    L.push('static const uint32_t SAMPLE_MS = 60000;   /* one record a minute */');
    L.push('static const uint32_t SETTLE_MS = 20;      /* seven time constants of the 10k/100n network */');
    L.push('');
    L.push('/* ---- pin and address map, generated, do not edit by hand ---------------- */');
    L.push('static const int PIN_SDA = ' + PINS.sda + ';');
    L.push('static const int PIN_SCL = ' + PINS.scl + ';');
    L.push('static const int PIN_LED = ' + PINS.led + ';');
    b.map.forEach(function (e) {
      if (typeof e.pin === 'number') L.push('static const int PIN_' + e.tag + ' = ' + e.pin + ';   /* ' + e.label + ' */');
      else L.push('/* ' + e.tag + ': ' + e.pin + ' — ' + e.label + ' */');
    });
    b.out.forEach(function (e) {
      L.push('static const int PIN_' + e.tag + ' = ' + e.pin + ';   /* ' + e.label + ', drives ' + e.drives + ' */');
    });
    L.push('');
    if (b.shtCount) {
      for (var s = 0; s < b.shtCount; s++) L.push('static Adafruit_SHT31 sht' + s + ' = Adafruit_SHT31();');
    }
    if (b.extAdc) {
      for (var a = 0; a < b.adcChips; a++) L.push('static Adafruit_ADS1115 adc' + a + ';');
    }
    if (b.onewire) {
      b.map.filter(function (e) { return e.kind === 'ds18b20'; }).forEach(function (e, i) {
        if (i === 0) { L.push('static OneWire ow(PIN_' + e.tag + ');'); L.push('static DallasTemperature ds(&ow);'); }
      });
    }
    L.push('');
    L.push('static uint32_t g_seq = 0;');
    L.push('static int32_t  g_last_run_s = -1;');
    L.push('');
    L.push('/* ---- helpers ------------------------------------------------------------ */');
    L.push('');
    L.push('/* A reading and whether it means anything. The pair travels together everywhere.');
    L.push('   Separating them is how a dead sensor becomes a zero in a database. */');
    L.push('struct Reading { float v; int q; };');
    L.push('static Reading bad() { Reading r; r.v = 0.0f; r.q = (int) SF_MISSING; return r; }');
    L.push('');
    if (b.extAdc) {
      L.push('/* Volts from a converter channel. The ADS1115 at gain 1 spans +/-4.096 V with a');
      L.push('   resolution of 125 uV, which is why no analogue channel here uses the ESP32 ADC. */');
      L.push('static Reading adc_volts(int chip, int ch) {');
      L.push('  int16_t raw;');
      L.push('  Reading r;');
      L.push('  delay(SETTLE_MS);');
      L.push('  switch (chip) {');
      for (var ai = 0; ai < b.adcChips; ai++) {
        L.push('    case ' + ai + ': raw = adc' + ai + '.readADC_SingleEnded(ch); break;');
      }
      L.push('    default: return bad();');
      L.push('  }');
      L.push('  r.v = (float) (raw * 0.0001875);   /* gain 1: 4.096 V over 32768 counts */');
      L.push('  r.q = (int) SF_OK;');
      L.push('  /* A rail-to-rail reading is a disconnected or shorted input, not a measurement. */');
      L.push('  if (raw <= 2 || raw >= 32760) r.q = (int) SF_RANGE;');
      L.push('  return r;');
      L.push('}');
      L.push('');
    }
    if (b.pulse) {
      L.push('/* Hardware pulse counters. Counting in software loses pulses the moment anything');
      L.push('   else takes longer than a pulse period, and a flow meter at 2 kHz leaves 500 us. */');
      L.push('static void pcnt_setup(pcnt_unit_t unit, int pin) {');
      L.push('  pcnt_config_t c = {};');
      L.push('  c.pulse_gpio_num = pin;');
      L.push('  c.ctrl_gpio_num = PCNT_PIN_NOT_USED;');
      L.push('  c.channel = PCNT_CHANNEL_0;');
      L.push('  c.unit = unit;');
      L.push('  c.pos_mode = PCNT_COUNT_INC;');
      L.push('  c.neg_mode = PCNT_COUNT_DIS;');
      L.push('  c.counter_h_lim = 30000;');
      L.push('  c.counter_l_lim = 0;');
      L.push('  pcnt_unit_config(&c);');
      L.push('  pcnt_set_filter_value(unit, 100);   /* reject anything shorter than 1.25 us */');
      L.push('  pcnt_filter_enable(unit);');
      L.push('  pcnt_counter_clear(unit);');
      L.push('  pcnt_counter_resume(unit);');
      L.push('}');
      L.push('');
    }
    L.push('void setup() {');
    L.push('  Serial.begin(115200);');
    L.push('  pinMode(PIN_LED, OUTPUT);');
    L.push('  Wire.begin(PIN_SDA, PIN_SCL);');
    L.push('  Wire.setClock(100000);   /* 100 kHz: field cabling will not carry 400 kHz */');
    b.out.forEach(function (e) {
      if (e.kind === 'dout') {
        L.push('  pinMode(PIN_' + e.tag + ', OUTPUT);');
        L.push('  digitalWrite(PIN_' + e.tag + ', LOW);   /* safe state first, before anything else can go wrong */');
      } else {
        L.push('  ledcSetup(' + (b.out.indexOf(e)) + ', 1000, 12);');
        L.push('  ledcAttachPin(PIN_' + e.tag + ', ' + (b.out.indexOf(e)) + ');');
        L.push('  ledcWrite(' + (b.out.indexOf(e)) + ', 0);   /* zero setpoint is the safe state */');
      }
    });
    b.map.filter(function (e) { return e.kind === 'din'; }).forEach(function (e) {
      L.push('  pinMode(PIN_' + e.tag + ', INPUT_PULLUP);   /* fail-safe: a broken wire reads as the alarm */');
    });
    if (b.shtCount) {
      for (var s2 = 0; s2 < b.shtCount; s2++) {
        var addr = s2 < 2 ? SHT_ADDR[s2] : SHT_ADDR[0];
        L.push('  if (!sht' + s2 + '.begin(' + addr + ')) Serial.println("SHT' + s2 + ' not found");' + (s2 >= 2 ? '   /* behind the multiplexer: select the leg first */' : ''));
      }
    }
    if (b.extAdc) {
      for (var a2 = 0; a2 < b.adcChips; a2++) {
        L.push('  if (!adc' + a2 + '.begin(' + ADC_ADDR[a2] + ')) Serial.println("ADC' + a2 + ' not found");');
        L.push('  adc' + a2 + '.setGain(GAIN_ONE);   /* +/-4.096 V */');
      }
    }
    if (b.onewire) L.push('  ds.begin();');
    if (b.pulse) {
      b.map.filter(function (e) { return e.kind === 'pulse'; }).forEach(function (e) {
        L.push('  pcnt_setup((pcnt_unit_t) ' + e.pcnt + ', PIN_' + e.tag + ');');
      });
    }
    L.push('  Serial.print("# ");');
    L.push('  Serial.println("' + cols.join(',') + '");');
    L.push('}');
    L.push('');
    L.push('void loop() {');
    L.push('  static uint32_t next = 0;');
    L.push('  if ((int32_t) (millis() - next) < 0) return;');
    L.push('  next = millis() + SAMPLE_MS;');
    L.push('  digitalWrite(PIN_LED, HIGH);');
    L.push('');
    L.push('  g_seq++;');
    L.push('  Serial.print(DEVICE); Serial.print(",");');
    L.push('  Serial.print(g_seq); Serial.print(",");');
    L.push('  Serial.print(millis() / 1000); Serial.print(",");');
    var battCh = b.map.filter(function (e) { return e.kind === 'an:batt'; })[0];
    if (battCh) {
      L.push('  { /* battery first: every other reading is suspect on a sagging rail */');
      L.push('    Reading r = adc_volts(0, ' + Number(battCh.adcCh.slice(3)) + ');');
      L.push('    Serial.print(r.q == (int) SF_OK ? r.v * 122.0f / 22.0f : -1.0f, 3);');
      L.push('    Serial.print(",");');
      L.push('  }');
    } else {
      L.push('  Serial.print("-1.000,");   /* this build has no battery channel */');
    }
    L.push('');
    b.map.forEach(function (e) {
      L.push('  /* ' + e.tag + ': ' + e.label + ' (' + (KIND[e.kind] || {}).quantity + ') */');
      L.push('  {');
      L.push('    Reading r = bad();');
      if (e.kind === 'sht') {
        var si = b.map.filter(function (x) { return x.kind === 'sht'; }).indexOf(e);
        L.push('    float t = sht' + si + '.readTemperature();');
        L.push('    if (!isnan(t)) { r.v = t; r.q = sf_range_flag(t, -40.0, 125.0); }');
      } else if (e.kind === 'ds18b20') {
        L.push('    ds.requestTemperatures();');
        L.push('    float t = ds.getTempCByIndex(' + e.owIndex + ');');
        L.push('    if (t > -100.0f) { r.v = t; r.q = sf_range_flag(t, -55.0, 125.0); }');
      } else if (e.kind.indexOf('an') === 0) {
        var chip = ADC_ADDR.indexOf(e.adc); if (chip < 0) chip = 0;
        L.push('    r = adc_volts(' + chip + ', ' + Number(e.adcCh.slice(3)) + ');');
        L.push('    /* Raw volts are published. The conversion to ' + (KIND[e.kind] || {}).unit + ' happens on the');
        L.push('       recording side, where the calibration record lives and can be corrected after');
        L.push('       the fact without reflashing anything in a field. */');
      } else if (e.kind === 'pulse') {
        L.push('    int16_t c = 0;');
        L.push('    if (pcnt_get_counter_value((pcnt_unit_t) ' + e.pcnt + ', &c) == ESP_OK) {');
        L.push('      r.v = (float) c; r.q = (int) SF_OK;');
        L.push('      pcnt_counter_clear((pcnt_unit_t) ' + e.pcnt + ');');
        L.push('    }');
      } else if (e.kind === 'din') {
        L.push('    r.v = digitalRead(PIN_' + e.tag + ') ? 1.0f : 0.0f;');
        L.push('    r.q = (int) SF_OK;');
      }
      L.push('    Serial.print(r.v, 4); Serial.print(",");');
      L.push('    Serial.print(r.q); Serial.print(",");');
      L.push('  }');
    });
    b.out.forEach(function (e) {
      if (e.kind === 'dout') L.push('  Serial.print(digitalRead(PIN_' + e.tag + ')); Serial.print(",");');
      else L.push('  Serial.print(ledcRead(' + b.out.indexOf(e) + ')); Serial.print(",");');
    });
    L.push('');
    L.push('  /* The decision is taken here, on the device, so the system keeps working when the');
    L.push('     network does not. The server can override it, but it is never required for it. */');
    L.push('  {');
    L.push('    struct SfIrrigationInputs in;');
    L.push('    struct SfIrrigationResult d;');
    L.push('    in.depletion_mm = 0.0; in.raw_mm = 0.0;');
    L.push('    in.eto_mm = 0.0; in.kc = 1.0; in.rain_eff_mm = 0.0; in.eff = 0.85;');
    L.push('    in.area_m2 = 1.5; in.q_lph = 2.0;');
    L.push('    in.tank_m3 = 0.0; in.tank_reserve_m3 = 0.0; in.zone_area_ha = 0.0;');
    L.push('    in.since_last_s = g_last_run_s < 0 ? 2147483647 : g_last_run_s;');
    L.push('    in.min_interval_s = 21600; in.max_run_s = 3600;');
    L.push('    /* Until the setpoints arrive from the server the quality is MISSING, so the core');
    L.push('       holds. An unconfigured controller must not irrigate on power-up. */');
    L.push('    in.soil_quality = (int) SF_MISSING;');
    L.push('    in.tank_quality = (int) SF_MISSING;');
    L.push('    in.manual_override = 0;');
    L.push('    d = sf_decide(&in);');
    L.push('    Serial.print(d.decision); Serial.print(",");');
    L.push('    Serial.println(d.run_s);');
    L.push('  }');
    L.push('');
    L.push('  digitalWrite(PIN_LED, LOW);');
    L.push('}');
    return { src: L.join('\n') + '\n', cols: cols };
  }

  function platformio(p, b) {
    var L = [];
    L.push('; platformio.ini — ' + p.id + ' ' + p.name);
    L.push('; Generated by AR.sfEng ' + VERSION + '.');
    L.push(';');
    L.push('; NEVER BUILT. The PlatformIO installation on the machine that generated this has the');
    L.push('; AVR toolchain only; there is no Xtensa compiler here, so no ESP32 target could be');
    L.push('; built even to check that the library names resolve. Library versions below are the');
    L.push('; ones to start from, not ones that have been seen to work together.');
    L.push('');
    L.push('[env:esp32dev]');
    L.push('platform = espressif32');
    L.push('board = esp32dev');
    L.push('framework = arduino');
    L.push('monitor_speed = 115200');
    L.push('build_flags =');
    L.push('    -Wall');
    L.push('    -Wextra');
    L.push('    -DSF_DEVICE=\\"' + p.id + '\\"');
    L.push('lib_deps =');
    if (b.shtCount) L.push('    adafruit/Adafruit SHT31 Library@^2.2.0');
    if (b.extAdc) L.push('    adafruit/Adafruit ADS1X15@^2.4.0');
    if (b.onewire) { L.push('    paulstoffregen/OneWire@^2.3.7'); L.push('    milesburton/DallasTemperature@^3.11.0'); }
    if (b.shtCount || b.extAdc) L.push('    adafruit/Adafruit BusIO@^1.14.1');
    L.push('');
    L.push('; The control core is compiled and tested away from the board. This environment exists');
    L.push('; so that a change to sf_core.h is checked before anyone waits for a flash cycle.');
    L.push('[env:core_test]');
    L.push('platform = native');
    L.push('build_flags = -std=c++11 -Wall -Wextra -O2');
    L.push('test_build_src = yes');
    return L.join('\n') + '\n';
  }

  /* ---------------------------------------------------------------- recording service.
     Python 3, standard library only: sqlite3, argparse, math, json, csv. It accepts the device's
     one-line records, converts raw readings to engineering units using a stored calibration,
     writes one row per reading, and refuses a sequence number it has already seen.

     --selftest checks every formula against the same reference values as the C++ host test.
     --replay runs a deterministic synthetic stream through the whole path into a real database,
     so the claim "the pipeline works" means something that was actually executed. */
  function piCode(p, b) {
    var mod = 'sf_' + p.slug.replace(/-/g, '_');
    var L = [];
    var chRows = b.map.map(function (e) {
      var k = KIND[e.kind] || {};
      return { tag: e.tag, kind: e.kind, label: e.label, unit: k.unit || '', part: k.part || '' };
    });

    L.push('#!/usr/bin/env python3');
    L.push('# -*- coding: utf-8 -*-');
    L.push('"""' + mod + '_service.py - recording service for ' + p.id + ' (' + p.name + ').');
    L.push('');
    L.push('Generated by AR.sfEng ' + VERSION + ', design revision ' + REV + ', from the channel list of');
    L.push(p.id + '. Standard library only: no pip install, because a farm office is not a place to');
    L.push('debug a dependency tree.');
    L.push('');
    L.push('What this does:');
    L.push('  * accepts one line per sample from the device, in the order the firmware prints it');
    L.push('  * converts each raw reading to its engineering unit with a stored calibration');
    L.push('  * writes ONE ROW PER READING, keeping the raw value beside the converted one, so a');
    L.push('    calibration found to be wrong next month can be reapplied to old data');
    L.push('  * refuses a (device, sequence, channel) it has already stored, instead of silently');
    L.push('    doubling a total when a retry arrives');
    L.push('  * records the device clock and its own receive clock separately, because the device');
    L.push('    clock will be wrong');
    L.push('');
    L.push('Modes:');
    L.push('  --selftest   check every formula against the reference values, and every path of the');
    L.push('               irrigation decision. Writes nothing. Exit 0 if all pass.');
    L.push('  --replay N   push N deterministic synthetic samples through the whole path into a');
    L.push('               real SQLite file, then audit what landed. This is the mode that makes');
    L.push('               "the pipeline works" a statement about something that ran.');
    L.push('  --serve      read lines from stdin and store them. Intended to be the systemd unit.');
    L.push('  --export F   write every stored reading to CSV.');
    L.push('"""');
    L.push('');
    L.push('import argparse');
    L.push('import csv');
    L.push('import math');
    L.push('import os');
    L.push('import sqlite3');
    L.push('import sys');
    L.push('import time');
    L.push('');
    L.push('DEVICE = "' + p.id + '"');
    L.push('CAL_VERSION = "' + REV + '"');
    L.push('');
    L.push('# ---- channel table, generated from the project definition -------------------');
    L.push('# tag, kind, unit, label, part');
    L.push('CHANNELS = [');
    chRows.forEach(function (c) {
      L.push('    ("' + c.tag + '", "' + c.kind + '", "' + c.unit + '", "' + c.label.replace(/"/g, "'") + '", "' + c.part.replace(/"/g, "'") + '"),');
    });
    L.push(']');
    L.push('');
    L.push('OUTPUTS = [');
    b.out.forEach(function (e) {
      L.push('    ("' + e.tag + '", "' + e.kind + '", "' + e.label.replace(/"/g, "'") + '"),');
    });
    L.push(']');
    L.push('');
    L.push('# Quality codes. These integers are the same ones sf_core.h defines and the firmware');
    L.push('# prints. Changing one without changing the other silently corrupts a whole season.');
    L.push('SF_OK, SF_MISSING, SF_STALE, SF_RANGE, SF_UNCAL = 0, 1, 2, 3, 4');
    L.push('QUALITY_NAME = {0: "ok", 1: "missing", 2: "stale", 3: "range", 4: "uncalibrated"}');
    L.push('');
    L.push('# Decision codes, likewise shared with sf_core.h.');
    L.push('SF_RUN, SF_HOLD_WET, SF_HOLD_NO_DATA = 0, 1, 2');
    L.push('SF_HOLD_NO_WATER, SF_HOLD_LOCKOUT, SF_HOLD_MANUAL, SF_RUN_CLAMPED = 3, 4, 5, 6');
    L.push('DECISION_NAME = {');
    L.push('    0: "run", 1: "hold: soil wet", 2: "hold: no trustworthy data",');
    L.push('    3: "hold: source at reserve", 4: "hold: minimum interval", 5: "hold: hand override",');
    L.push('    6: "run, clamped by a limit",');
    L.push('}');
    L.push('');
    L.push('# ---- calibration ------------------------------------------------------------');
    L.push('# ILLUSTRATIVE VALUES. Every slope and offset below is a plausible starting point taken');
    L.push('# from the sensor datasheets, not a measurement of any particular sensor. A pH');
    L.push('# electrode and a soil probe MUST be calibrated in place, and the result stored here');
    L.push('# with its date, before any reading from them means anything at all.');
    L.push('CAL = {');
    L.push('    "an:soil":     {"mode": "topp",  "er_a": 1.0,  "er_b": 8.0,   "lo": 0.0,  "hi": 60.0},');
    L.push('    "an:ec":       {"mode": "lin",   "slope": 3.3333, "offset": 0.0, "lo": 0.0, "hi": 10.0},');
    L.push('    "an:ph":       {"mode": "lin",   "slope": -5.5648, "offset": 15.347, "lo": 0.0, "hi": 14.0},');
    L.push('    "an:do":       {"mode": "loop",  "span_lo": 0.0, "span_hi": 20.0, "lo": 0.0, "hi": 20.0},');
    L.push('    "an:level":    {"mode": "loop",  "span_lo": 0.0, "span_hi": 5.0,  "lo": 0.0, "hi": 5.0},');
    L.push('    "an:pressure": {"mode": "loop",  "span_lo": 0.0, "span_hi": 10.0, "lo": 0.0, "hi": 10.0},');
    L.push('    "an:current":  {"mode": "lin",   "slope": 21.212, "offset": -35.0, "lo": 0.0, "hi": 30.0},');
    L.push('    "an:co2":      {"mode": "lin",   "slope": 1666.67, "offset": 0.0, "lo": 0.0, "hi": 5000.0},');
    L.push('    "an:par":      {"mode": "lin",   "slope": 833.33, "offset": 0.0, "lo": 0.0, "hi": 2500.0},');
    L.push('    "an:batt":     {"mode": "lin",   "slope": 5.5455, "offset": 0.0, "lo": 9.0, "hi": 16.0},');
    L.push('    "sht":         {"mode": "none",  "lo": -40.0, "hi": 125.0},');
    L.push('    "ds18b20":     {"mode": "none",  "lo": -55.0, "hi": 125.0},');
    L.push('    "pulse":       {"mode": "kfact", "k": 450.0, "lo": 0.0, "hi": 1e9},');
    L.push('    "din":         {"mode": "none",  "lo": 0.0, "hi": 1.0},');
    L.push('}');
    L.push('');
    L.push('');
    L.push('def convert(kind, raw):');
    L.push('    """Raw device value to engineering unit. Returns (value, quality)."""');
    L.push('    c = CAL.get(kind)');
    L.push('    if c is None:');
    L.push('        return raw, SF_UNCAL');
    L.push('    mode = c["mode"]');
    L.push('    if mode == "none":');
    L.push('        v = raw');
    L.push('    elif mode == "lin":');
    L.push('        v = raw * c["slope"] + c["offset"]');
    L.push('    elif mode == "loop":');
    L.push('        # 150 ohm sense resistor: volts back to milliamps, then milliamps to span.');
    L.push('        ma = raw / 150.0 * 1000.0');
    L.push('        if ma < 3.5:');
    L.push('            # Below 3.5 mA the loop is broken, not reading low. This is the whole');
    L.push('            # reason 4-20 mA exists and it must not be thrown away here.');
    L.push('            return 0.0, SF_MISSING');
    L.push('        v = c["span_lo"] + (ma - 4.0) / 16.0 * (c["span_hi"] - c["span_lo"])');
    L.push('    elif mode == "topp":');
    L.push('        er = c["er_a"] + c["er_b"] * raw');
    L.push('        v = topp_vwc(er)');
    L.push('    elif mode == "kfact":');
    L.push('        v = raw / c["k"]');
    L.push('    else:');
    L.push('        return raw, SF_UNCAL');
    L.push('    q = SF_OK if c["lo"] <= v <= c["hi"] else SF_RANGE');
    L.push('    return v, q');
    L.push('');
    L.push('');
    L.push('# ---- the formulas, identical to sf_core.h -----------------------------------');
    L.push('# These exist in four places on this site: here, in sf_core.h, in the browser');
    L.push('# calculators, and in the lesson text. All four were checked against one independent');
    L.push('# Python reference implementation, not against each other.');
    L.push('');
    L.push('def es(t_c):');
    L.push('    """Saturation vapour pressure over water, kPa. Buck (1981) equation 4a."""');
    L.push('    return 0.61121 * math.exp((18.678 - t_c / 234.5) * (t_c / (257.14 + t_c)))');
    L.push('');
    L.push('');
    L.push('def vpd(t_c, rh_pct):');
    L.push('    """Air-referred vapour-pressure deficit, kPa."""');
    L.push('    return es(t_c) * (1.0 - rh_pct / 100.0)');
    L.push('');
    L.push('');
    L.push('def vpd_leaf(t_air_c, rh_pct, t_leaf_c):');
    L.push('    """Leaf-referred VPD, kPa: what the plant actually experiences."""');
    L.push('    return es(t_leaf_c) - es(t_air_c) * rh_pct / 100.0');
    L.push('');
    L.push('');
    L.push('def dew_point(t_c, rh_pct):');
    L.push('    """Dew point, degC, by inverting Buck."""');
    L.push('    b, c, d = 18.678, 257.14, 234.5');
    L.push('    gamma = math.log(rh_pct / 100.0) + (b - t_c / d) * (t_c / (c + t_c))');
    L.push('    return c * gamma / (b - gamma)');
    L.push('');
    L.push('');
    L.push('def topp_vwc(er):');
    L.push('    """Volumetric water content, percent v/v, from permittivity. Topp et al. (1980)."""');
    L.push('    return (-5.3e-2 + 2.92e-2 * er - 5.5e-4 * er ** 2 + 4.3e-6 * er ** 3) * 100.0');
    L.push('');
    L.push('');
    L.push('def taw_mm(fc_pct, pwp_pct, bd, depth_cm):');
    L.push('    """Total available water in the root zone, mm."""');
    L.push('    return (fc_pct - pwp_pct) / 100.0 * bd * depth_cm * 10.0');
    L.push('');
    L.push('');
    L.push('def do_saturation(t_c, salinity_ppt=0.0, altitude_m=0.0):');
    L.push('    """Dissolved-oxygen saturation, mg/L. Benson and Krause (1984)."""');
    L.push('    tk = t_c + 273.15');
    L.push('    ln_c = (-139.34411');
    L.push('            + 1.575701e5 / tk');
    L.push('            - 6.642308e7 / tk ** 2');
    L.push('            + 1.243800e10 / tk ** 3');
    L.push('            - 8.621949e11 / tk ** 4)');
    L.push('    if salinity_ppt > 0.0:');
    L.push('        ln_c -= salinity_ppt * (1.7674e-2 - 1.0754e1 / tk + 2.1407e3 / tk ** 2)');
    L.push('    c = math.exp(ln_c)');
    L.push('    if altitude_m:');
    L.push('        c *= (1.0 - altitude_m / 44307.69231) ** 5.25328');
    L.push('    return c');
    L.push('');
    L.push('');
    L.push('def decide(inp):');
    L.push('    """The irrigation decision. Same order as sf_decide() in sf_core.h, and the order');
    L.push('    is the specification: safety, then equipment, then crop."""');
    L.push('    out = {"decision": SF_HOLD_NO_DATA, "run_s": 0, "net_mm": 0.0,');
    L.push('           "gross_mm": 0.0, "volume_m3": 0.0}');
    L.push('    if inp.get("manual_override"):');
    L.push('        out["decision"] = SF_HOLD_MANUAL');
    L.push('        return out');
    L.push('    if inp["soil_quality"] not in (SF_OK, SF_UNCAL):');
    L.push('        return out');
    L.push('    if inp["tank_quality"] not in (SF_OK, SF_UNCAL):');
    L.push('        return out');
    L.push('    if inp["tank_m3"] <= inp["tank_reserve_m3"]:');
    L.push('        out["decision"] = SF_HOLD_NO_WATER');
    L.push('        return out');
    L.push('    if inp["since_last_s"] < inp["min_interval_s"]:');
    L.push('        out["decision"] = SF_HOLD_LOCKOUT');
    L.push('        return out');
    L.push('    if inp["depletion_mm"] < inp["raw_mm"]:');
    L.push('        out["decision"] = SF_HOLD_WET');
    L.push('        return out');
    L.push('    net = inp["eto_mm"] * inp["kc"] - inp["rain_eff_mm"]');
    L.push('    net = net if net > 0.0 else 0.0');
    L.push('    out["net_mm"] = net');
    L.push('    if net <= 0.0:');
    L.push('        out["decision"] = SF_HOLD_WET');
    L.push('        return out');
    L.push('    gross = net / inp["eff"] if inp["eff"] > 0 else 0.0');
    L.push('    vol = gross * inp["zone_area_ha"] * 10.0');
    L.push('    out["gross_mm"] = gross');
    L.push('    usable = inp["tank_m3"] - inp["tank_reserve_m3"]');
    L.push('    clamped = False');
    L.push('    depth = gross');
    L.push('    if vol > usable and vol > 0.0:');
    L.push('        depth = gross * (usable / vol)');
    L.push('        vol = usable');
    L.push('        clamped = True');
    L.push('    out["volume_m3"] = vol');
    L.push('    secs = depth * inp["area_m2"] / inp["q_lph"] * 3600.0 if inp["q_lph"] > 0 else 0.0');
    L.push('    if inp["max_run_s"] > 0 and secs > inp["max_run_s"]:');
    L.push('        secs = float(inp["max_run_s"])');
    L.push('        clamped = True');
    L.push('    out["run_s"] = int(secs + 0.5)');
    L.push('    out["decision"] = SF_RUN_CLAMPED if clamped else SF_RUN');
    L.push('    if out["run_s"] <= 0:');
    L.push('        out["decision"] = SF_HOLD_WET');
    L.push('        out["run_s"] = 0');
    L.push('    return out');
    L.push('');
    L.push('');
    L.push('# ---- storage ----------------------------------------------------------------');
    L.push('');
    L.push('SCHEMA = """');
    L.push('CREATE TABLE IF NOT EXISTS reading (');
    L.push('    id          INTEGER PRIMARY KEY,');
    L.push('    device      TEXT    NOT NULL,');
    L.push('    seq         INTEGER NOT NULL,');
    L.push('    channel     TEXT    NOT NULL,');
    L.push('    kind        TEXT    NOT NULL,');
    L.push('    raw         REAL,');
    L.push('    value       REAL,');
    L.push('    unit        TEXT,');
    L.push('    quality     INTEGER NOT NULL,');
    L.push('    cal_version TEXT    NOT NULL,');
    L.push('    device_s    INTEGER,');
    L.push('    recv_s      REAL    NOT NULL,');
    L.push('    UNIQUE (device, seq, channel)');
    L.push(');');
    L.push('CREATE INDEX IF NOT EXISTS reading_ch ON reading (device, channel, seq);');
    L.push('');
    L.push('CREATE TABLE IF NOT EXISTS decision (');
    L.push('    id       INTEGER PRIMARY KEY,');
    L.push('    device   TEXT    NOT NULL,');
    L.push('    seq      INTEGER NOT NULL,');
    L.push('    code     INTEGER NOT NULL,');
    L.push('    reason   TEXT    NOT NULL,');
    L.push('    run_s    INTEGER NOT NULL,');
    L.push('    recv_s   REAL    NOT NULL,');
    L.push('    UNIQUE (device, seq)');
    L.push(');');
    L.push('"""');
    L.push('');
    L.push('');
    L.push('def open_db(path):');
    L.push('    con = sqlite3.connect(path)');
    L.push('    con.executescript(SCHEMA)');
    L.push('    con.commit()');
    L.push('    return con');
    L.push('');
    L.push('');
    L.push('def parse_line(line):');
    L.push('    """One firmware line to a dict. The column order is the one the firmware prints;');
    L.push('    both come from the same channel list, which is why they cannot drift apart."""');
    L.push('    parts = [x.strip() for x in line.strip().split(",")]');
    L.push('    want = 4 + 2 * len(CHANNELS) + len(OUTPUTS) + 2');
    L.push('    if len(parts) != want:');
    L.push('        raise ValueError("expected %d fields, got %d" % (want, len(parts)))');
    L.push('    rec = {"device": parts[0], "seq": int(parts[1]), "uptime_s": int(parts[2]),');
    L.push('           "vbat_v": float(parts[3]), "ch": [], "out": []}');
    L.push('    i = 4');
    L.push('    for tag, kind, unit, label, part in CHANNELS:');
    L.push('        raw = float(parts[i])');
    L.push('        q = int(parts[i + 1])');
    L.push('        i += 2');
    L.push('        if q == SF_OK:');
    L.push('            value, q = convert(kind, raw)');
    L.push('            # A device-side OK can still be out of range after conversion, and a reading');
    L.push('            # outside what the transducer can physically mean has no engineering value.');
    L.push('            # The raw figure is kept; the converted one is NULL, so no query can average');
    L.push('            # it in by accident.');
    L.push('            if q != SF_OK:');
    L.push('                value = None');
    L.push('        else:');
    L.push('            value = None');
    L.push('        rec["ch"].append({"tag": tag, "kind": kind, "unit": unit,');
    L.push('                          "raw": raw, "value": value, "quality": q})');
    L.push('    for tag, kind, label in OUTPUTS:');
    L.push('        rec["out"].append({"tag": tag, "state": float(parts[i])})');
    L.push('        i += 1');
    L.push('    rec["decision"] = int(parts[i])');
    L.push('    rec["run_s"] = int(parts[i + 1])');
    L.push('    return rec');
    L.push('');
    L.push('');
    L.push('def store(con, rec):');
    L.push('    """Store one record. Returns (rows_written, rows_rejected_as_duplicate)."""');
    L.push('    now = time.time()');
    L.push('    written = 0');
    L.push('    dup = 0');
    L.push('    cur = con.cursor()');
    L.push('    for c in rec["ch"]:');
    L.push('        cur.execute(');
    L.push('            "INSERT OR IGNORE INTO reading (device, seq, channel, kind, raw, value,"');
    L.push('            " unit, quality, cal_version, device_s, recv_s)"');
    L.push('            " VALUES (?,?,?,?,?,?,?,?,?,?,?)",');
    L.push('            (rec["device"], rec["seq"], c["tag"], c["kind"], c["raw"], c["value"],');
    L.push('             c["unit"], c["quality"], CAL_VERSION, rec["uptime_s"], now))');
    L.push('        if cur.rowcount == 1:');
    L.push('            written += 1');
    L.push('        else:');
    L.push('            dup += 1');
    L.push('    cur.execute(');
    L.push('        "INSERT OR IGNORE INTO decision (device, seq, code, reason, run_s, recv_s)"');
    L.push('        " VALUES (?,?,?,?,?,?)",');
    L.push('        (rec["device"], rec["seq"], rec["decision"],');
    L.push('         DECISION_NAME.get(rec["decision"], "unknown"), rec["run_s"], now))');
    L.push('    con.commit()');
    L.push('    return written, dup');
    L.push('');
    L.push('');
    L.push('# ---- self test ---------------------------------------------------------------');
    L.push('');
    L.push('_checks = [0, 0]');
    L.push('');
    L.push('');
    L.push('def expect(what, got, want, why, tol=1e-6):');
    L.push('    _checks[0] += 1');
    L.push('    scale = abs(want) if abs(want) > 1.0 else 1.0');
    L.push('    if abs(got - want) > tol * scale:');
    L.push('        _checks[1] += 1');
    L.push('        print("FAIL %-32s got %.6f want %.6f  (%s)" % (what, got, want, why))');
    L.push('    else:');
    L.push('        print("ok   %-32s %.6f  (%s)" % (what, got, why))');
    L.push('');
    L.push('');
    L.push('def selftest():');
    L.push('    print("# " + DEVICE + " formula self test")');
    L.push('    expect("es(25)", es(25.0), 3.168531, "Buck 1981, kPa")');
    L.push('    expect("vpd(25,60)", vpd(25.0, 60.0), 1.267413, "air-referred, kPa")');
    L.push('    expect("vpd_leaf(25,60,23)", vpd_leaf(25.0, 60.0, 23.0), 0.908729,');
    L.push('           "leaf 2 degC below air, kPa")');
    L.push('    expect("dew_point(25,60)", dew_point(25.0, 60.0), 16.632699, "degC")');
    L.push('    expect("topp_vwc(16)", topp_vwc(16.0), 29.101280, "percent v/v")');
    L.push('    expect("taw_mm(28,13,1.35,60)", taw_mm(28.0, 13.0, 1.35, 60.0), 121.5, "mm")');
    L.push('    expect("do_sat(20)", do_saturation(20.0), 9.092426, "mg/L, the textbook 9.09")');
    L.push('    expect("do_sat(30)", do_saturation(30.0), 7.558796, "mg/L, the textbook 7.56")');
    L.push('    expect("do_sat(28,0,500)", do_saturation(28.0, 0.0, 500.0), 7.374737,');
    L.push('           "mg/L at 500 m: 5.8 percent less than at sea level")');
    L.push('');
    L.push('    print("# decision paths")');
    L.push('    base = {"depletion_mm": 70.0, "raw_mm": 60.75, "eto_mm": 5.8, "kc": 1.15,');
    L.push('            "rain_eff_mm": 1.5, "eff": 0.85, "area_m2": 1.5, "q_lph": 2.0,');
    L.push('            "tank_m3": 50.0, "tank_reserve_m3": 5.0, "zone_area_ha": 0.2,');
    L.push('            "since_last_s": 86400, "min_interval_s": 21600, "max_run_s": 0,');
    L.push('            "soil_quality": SF_OK, "tank_quality": SF_OK, "manual_override": 0}');
    L.push('');
    L.push('    d = decide(dict(base))');
    L.push('    expect("decide: run", d["decision"], SF_RUN, "dry, water available, interval elapsed")');
    L.push('    expect("decide: net mm", d["net_mm"], 5.170000, "6.67 ETc less 1.5 mm rain")');
    L.push('    expect("decide: gross mm", d["gross_mm"], 6.082353, "at 85 percent efficiency")');
    L.push('');
    L.push('    for field, value, want, why in [');
    L.push('        ("soil_quality", SF_MISSING, SF_HOLD_NO_DATA,');
    L.push('         "a cut sensor cable must never cause irrigation"),');
    L.push('        ("soil_quality", SF_STALE, SF_HOLD_NO_DATA,');
    L.push('         "an old reading is not a reading"),');
    L.push('        ("tank_quality", SF_MISSING, SF_HOLD_NO_DATA,');
    L.push('         "no level reading means no run"),');
    L.push('        ("tank_m3", 5.0, SF_HOLD_NO_WATER, "never draw below the reserve"),');
    L.push('        ("since_last_s", 600, SF_HOLD_LOCKOUT, "no short cycling"),');
    L.push('        ("depletion_mm", 10.0, SF_HOLD_WET, "depletion below the refill point"),');
    L.push('        ("manual_override", 1, SF_HOLD_MANUAL, "a person at the machine wins"),');
    L.push('    ]:');
    L.push('        t = dict(base)');
    L.push('        t[field] = value');
    L.push('        expect("decide: %s=%s" % (field, value), decide(t)["decision"], want, why)');
    L.push('');
    L.push('    t = dict(base)');
    L.push('    t["max_run_s"] = 1800');
    L.push('    d = decide(t)');
    L.push('    expect("decide: clamped", d["decision"], SF_RUN_CLAMPED, "a limit shortens the run")');
    L.push('    expect("decide: clamped run_s", d["run_s"], 1800, "to exactly the limit")');
    L.push('');
    L.push('    print("# 4-20 mA loop break detection")');
    L.push('    for kind in [k for _, k, _, _, _ in CHANNELS if CAL.get(k, {}).get("mode") == "loop"]:');
    L.push('        v, q = convert(kind, 0.0)');
    L.push('        expect("loop break %s" % kind, q, SF_MISSING,');
    L.push('               "0 V is a broken loop, not a zero reading")');
    L.push('        v, q = convert(kind, 0.6)');
    L.push('        expect("loop zero %s" % kind, v, CAL[kind]["span_lo"],');
    L.push('               "4 mA is the bottom of the span")');
    L.push('        v, q = convert(kind, 3.0)');
    L.push('        expect("loop span %s" % kind, v, CAL[kind]["span_hi"],');
    L.push('               "20 mA is the top of the span")');
    L.push('        break');
    L.push('');
    L.push('    print("\\n%d checks, %d failures" % (_checks[0], _checks[1]))');
    L.push('    return 0 if _checks[1] == 0 else 1');
    L.push('');
    L.push('');
    L.push('# ---- replay --------------------------------------------------------------------');
    L.push('');
    L.push('# Plausible terminal voltages per channel kind, used only to generate the synthetic');
    L.push('# replay stream. These are the voltages a healthy sensor of that kind would produce in');
    L.push('# ordinary conditions, so the replay exercises the normal path and not a wall of');
    L.push('# out-of-range flags. They are NOT measurements of anything.');
    L.push('SYNTH_V = {');
    L.push('    "an:soil":     (1.20, 2.80),   # permittivity 10.6 to 23.4, so 22 to 39 percent v/v');
    L.push('    "an:ec":       (0.30, 2.40),   # 1.0 to 8.0 mS/cm');
    L.push('    "an:ph":       (1.20, 1.80),   # pH 8.7 down to 5.3');
    L.push('    "an:do":       (0.90, 2.40),   # 6 to 16 mA, so 2.5 to 15 mg/L');
    L.push('    "an:level":    (0.75, 2.70),   # 5 to 18 mA, so 0.3 to 4.4 m');
    L.push('    "an:pressure": (0.75, 2.10),   # 5 to 14 mA, so 0.6 to 6.3 bar');
    L.push('    "an:current":  (1.65, 2.60),   # mid-rail bias: 0 to 20 A rms');
    L.push('    "an:co2":      (0.24, 1.80),   # 400 to 3000 ppm');
    L.push('    "an:par":      (0.00, 2.40),   # 0 to 2000 umol/m2/s');
    L.push('    "an:batt":     (2.20, 2.85),   # 12.2 to 15.8 V at the battery');
    L.push('}');
    L.push('');
    L.push('');
    L.push('def synth(n):');
    L.push('    """A deterministic synthetic stream. A linear congruential generator, not the');
    L.push('    random module, so this produces the same bytes on every machine and a recorded');
    L.push('    replay result can be reproduced by anyone."""');
    L.push('    state = 20251216');
    L.push('    lines = []');
    L.push('    for seq in range(1, n + 1):');
    L.push('        fields = [DEVICE, str(seq), str(seq * 60), "12.6"]');
    L.push('        for tag, kind, unit, label, part in CHANNELS:');
    L.push('            state = (1103515245 * state + 12345) % 2147483648');
    L.push('            u = state / 2147483648.0');
    L.push('            if kind == "sht" or kind == "ds18b20":');
    L.push('                raw, q = 18.0 + 12.0 * u, SF_OK');
    L.push('            elif kind == "pulse":');
    L.push('                raw, q = float(int(400 * u)), SF_OK');
    L.push('            elif kind == "din":');
    L.push('                raw, q = float(int(u + 0.5)), SF_OK');
    L.push('            else:');
    L.push('                lo, hi = SYNTH_V.get(kind, (0.6, 3.0))');
    L.push('                raw, q = lo + (hi - lo) * u, SF_OK');
    L.push('            # Every fiftieth sample, one channel does not answer. A pipeline that has');
    L.push('            # never seen a missing reading has not been tested.');
    L.push('            if seq % 50 == 0 and tag == CHANNELS[0][0]:');
    L.push('                raw, q = 0.0, SF_MISSING');
    L.push('            fields.append("%.4f" % raw)');
    L.push('            fields.append(str(q))');
    L.push('        for tag, kind, label in OUTPUTS:');
    L.push('            fields.append("0")');
    L.push('        fields.append(str(SF_HOLD_NO_DATA))');
    L.push('        fields.append("0")');
    L.push('        lines.append(",".join(fields))');
    L.push('    return lines');
    L.push('');
    L.push('');
    L.push('def replay(path, n):');
    L.push('    if os.path.exists(path):');
    L.push('        os.remove(path)');
    L.push('    con = open_db(path)');
    L.push('    lines = synth(n)');
    L.push('    written = dup = 0');
    L.push('    for line in lines:');
    L.push('        w, d = store(con, parse_line(line))');
    L.push('        written += w');
    L.push('        dup += d');
    L.push('    # Send the whole batch a second time. A retry after a network outage is normal and');
    L.push('    # must not double any total.');
    L.push('    redup = 0');
    L.push('    for line in lines:');
    L.push('        w, d = store(con, parse_line(line))');
    L.push('        redup += d');
    L.push('        written += w');
    L.push('');
    L.push('    cur = con.cursor()');
    L.push('    rows = cur.execute("SELECT COUNT(*) FROM reading").fetchone()[0]');
    L.push('    decs = cur.execute("SELECT COUNT(*) FROM decision").fetchone()[0]');
    L.push('    missing = cur.execute("SELECT COUNT(*) FROM reading WHERE quality = ?",');
    L.push('                          (SF_MISSING,)).fetchone()[0]');
    L.push('    zeroed = cur.execute("SELECT COUNT(*) FROM reading WHERE quality != ?"');
    L.push('                         " AND value IS NOT NULL", (SF_OK,)).fetchone()[0]');
    L.push('    orphan = cur.execute("SELECT COUNT(*) FROM decision d WHERE NOT EXISTS"');
    L.push('                         " (SELECT 1 FROM reading r WHERE r.device = d.device"');
    L.push('                         " AND r.seq = d.seq)").fetchone()[0]');
    L.push('    chans = cur.execute("SELECT COUNT(DISTINCT channel) FROM reading").fetchone()[0]');
    L.push('    con.close()');
    L.push('');
    L.push('    expected_rows = n * len(CHANNELS)');
    L.push('    print("# " + DEVICE + " replay: %d samples, %d channels" % (n, len(CHANNELS)))');
    L.push('    print("rows written          %d" % written)');
    L.push('    print("rows in database      %d (expected %d)" % (rows, expected_rows))');
    L.push('    print("distinct channels     %d (expected %d)" % (chans, len(CHANNELS)))');
    L.push('    print("decisions             %d (expected %d)" % (decs, n))');
    L.push('    print("duplicates refused    %d on the first pass, %d on the retry"');
    L.push('          % (dup, redup))');
    L.push('    print("missing readings kept %d (stored as missing, not as zero)" % missing)');
    L.push('    print("non-ok with a value   %d (must be 0: a bad reading has no value)" % zeroed)');
    L.push('    print("orphan decisions      %d (must be 0)" % orphan)');
    L.push('');
    L.push('    ok = (rows == expected_rows and decs == n and dup == 0');
    L.push('          and redup == expected_rows and orphan == 0 and zeroed == 0');
    L.push('          and chans == len(CHANNELS) and missing > 0)');
    L.push('    print("RESULT                %s" % ("pass" if ok else "FAIL"))');
    L.push('    return 0 if ok else 1');
    L.push('');
    L.push('');
    L.push('def export(path, out):');
    L.push('    con = open_db(path)');
    L.push('    cur = con.execute("SELECT device, seq, channel, kind, raw, value, unit, quality,"');
    L.push('                      " cal_version, device_s, recv_s FROM reading ORDER BY seq, channel")');
    L.push('    with open(out, "w", newline="") as fh:');
    L.push('        w = csv.writer(fh)');
    L.push('        w.writerow(["device", "seq", "channel", "kind", "raw", "value", "unit",');
    L.push('                    "quality", "quality_name", "cal_version", "device_s", "recv_s"])');
    L.push('        n = 0');
    L.push('        for r in cur:');
    L.push('            w.writerow(list(r[:8]) + [QUALITY_NAME.get(r[7], "?")] + list(r[8:]))');
    L.push('            n += 1');
    L.push('    con.close()');
    L.push('    print("%d rows written to %s" % (n, out))');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('def serve(path):');
    L.push('    con = open_db(path)');
    L.push('    for line in sys.stdin:');
    L.push('        line = line.strip()');
    L.push('        if not line or line.startswith("#"):');
    L.push('            continue');
    L.push('        try:');
    L.push('            rec = parse_line(line)');
    L.push('        except ValueError as exc:');
    L.push('            # A malformed line is logged and dropped. It is never guessed at.');
    L.push('            sys.stderr.write("bad line: %s\\n" % exc)');
    L.push('            continue');
    L.push('        w, d = store(con, rec)');
    L.push('        sys.stderr.write("seq %d: %d stored, %d duplicate\\n" % (rec["seq"], w, d))');
    L.push('    con.close()');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('def main(argv=None):');
    L.push('    ap = argparse.ArgumentParser(description=DEVICE + " recording service")');
    L.push('    ap.add_argument("--db", default="' + mod + '.sqlite3")');
    L.push('    ap.add_argument("--selftest", action="store_true")');
    L.push('    ap.add_argument("--replay", type=int, metavar="N")');
    L.push('    ap.add_argument("--serve", action="store_true")');
    L.push('    ap.add_argument("--export", metavar="FILE")');
    L.push('    a = ap.parse_args(argv)');
    L.push('    if a.selftest:');
    L.push('        return selftest()');
    L.push('    if a.replay:');
    L.push('        return replay(a.db, a.replay)');
    L.push('    if a.export:');
    L.push('        return export(a.db, a.export)');
    L.push('    if a.serve:');
    L.push('        return serve(a.db)');
    L.push('    ap.print_help()');
    L.push('    return 2');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    sys.exit(main())');
    return { src: L.join('\n') + '\n', mod: mod };
  }

  function systemd(p) {
    var mod = 'sf_' + p.slug.replace(/-/g, '_');
    var L = [];
    L.push('# /etc/systemd/system/sf-' + p.slug + '.service');
    L.push('# Generated by AR.sfEng ' + VERSION + '. Never installed on a real machine by this site.');
    L.push('[Unit]');
    L.push('Description=' + p.id + ' ' + p.name + ' recording service');
    L.push('Documentation=file:///opt/sf/' + p.slug + '/README');
    L.push('After=network-online.target');
    L.push('Wants=network-online.target');
    L.push('');
    L.push('[Service]');
    L.push('Type=simple');
    L.push('# The service reads the device on a serial line and writes SQLite. It needs dialout for');
    L.push('# the port and nothing else: no root, because a data logger that can rewrite the system');
    L.push('# is a data logger that will.');
    L.push('User=sf');
    L.push('Group=dialout');
    L.push('WorkingDirectory=/opt/sf/' + p.slug);
    L.push('ExecStart=/bin/sh -c \'stty -F /dev/ttyUSB0 115200 raw -echo; exec /usr/bin/python3 /opt/sf/' + p.slug + '/' + mod + '_service.py --serve --db /var/lib/sf/' + p.slug + '.sqlite3 < /dev/ttyUSB0\'');
    L.push('Restart=always');
    L.push('RestartSec=10');
    L.push('# A restart loop must not fill the disk with journal.');
    L.push('StartLimitIntervalSec=300');
    L.push('StartLimitBurst=10');
    L.push('');
    L.push('# Hardening. None of this is optional on a machine that sits in a farm office with a');
    L.push('# forwarded port on it.');
    L.push('NoNewPrivileges=yes');
    L.push('PrivateTmp=yes');
    L.push('ProtectSystem=strict');
    L.push('ProtectHome=yes');
    L.push('ReadWritePaths=/var/lib/sf');
    L.push('ProtectKernelTunables=yes');
    L.push('ProtectControlGroups=yes');
    L.push('RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6');
    L.push('MemoryMax=256M');
    L.push('');
    L.push('[Install]');
    L.push('WantedBy=multi-user.target');
    return L.join('\n') + '\n';
  }

  function piInstall(p) {
    var mod = 'sf_' + p.slug.replace(/-/g, '_');
    var L = [];
    L.push('#!/bin/sh');
    L.push('# install.sh — ' + p.id + ' ' + p.name + ' recording service.');
    L.push('# Generated by AR.sfEng ' + VERSION + '.');
    L.push('#');
    L.push('# CHECKED ONLY WITH sh -n ON THE MACHINE THAT GENERATED IT. It has never been run: there');
    L.push('# is no Raspberry Pi and no systemd here. Read it before you run it, as you should read');
    L.push('# any install script you did not write.');
    L.push('#');
    L.push('# Run as root on Raspberry Pi OS (Debian 12) or any systemd Debian.');
    L.push('set -eu');
    L.push('');
    L.push('SLUG=' + p.slug);
    L.push('MOD=' + mod);
    L.push('DEST=/opt/sf/$SLUG');
    L.push('DATA=/var/lib/sf');
    L.push('');
    L.push('if [ "$(id -u)" -ne 0 ]; then');
    L.push('    echo "run as root" >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('');
    L.push('# A dedicated unprivileged account. It gets dialout for the serial port and no shell.');
    L.push('if ! id sf >/dev/null 2>&1; then');
    L.push('    useradd --system --home-dir "$DEST" --shell /usr/sbin/nologin --groups dialout sf');
    L.push('fi');
    L.push('');
    L.push('install -d -o root -g root -m 0755 "$DEST"');
    L.push('install -d -o sf   -g sf   -m 0750 "$DATA"');
    L.push('install -o root -g root -m 0755 "$MOD"_service.py "$DEST/"');
    L.push('install -o root -g root -m 0644 sf-$SLUG.service /etc/systemd/system/');
    L.push('');
    L.push('# Prove the code runs on THIS machine before it is enabled to start on boot. An install');
    L.push('# script that enables a broken service has made the problem harder to find, not easier.');
    L.push('echo "--- self test ---"');
    L.push('if ! python3 "$DEST/$MOD"_service.py --selftest; then');
    L.push('    echo "self test failed: not enabling the service" >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('');
    L.push('echo "--- replay into a scratch database ---"');
    L.push('if ! python3 "$DEST/$MOD"_service.py --replay 100 --db /tmp/$SLUG-install-check.sqlite3; then');
    L.push('    echo "replay failed: not enabling the service" >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('rm -f /tmp/$SLUG-install-check.sqlite3');
    L.push('');
    L.push('systemctl daemon-reload');
    L.push('systemctl enable sf-$SLUG.service');
    L.push('systemctl restart sf-$SLUG.service');
    L.push('systemctl --no-pager status sf-$SLUG.service || true');
    L.push('');
    L.push('echo');
    L.push('echo "Installed. Data: $DATA/$SLUG.sqlite3"');
    L.push('echo "Logs:  journalctl -u sf-$SLUG -f"');
    L.push('echo');
    L.push('echo "The serial device is hard-coded to /dev/ttyUSB0 in the unit file. If the adapter"');
    L.push('echo "enumerates somewhere else, write a udev rule rather than editing the unit: USB"');
    L.push('echo "device numbering is not stable across reboots."');
    return L.join('\n') + '\n';
  }

  /* ---------------------------------------------------------------- bill of materials */
  function bom(p, b) {
    var rows = [], counts = {};
    (p.ch || []).forEach(function (c) { counts[kindOf(c)] = (counts[kindOf(c)] || 0) + 1; });
    (p.out || []).forEach(function (o) { counts['out:' + o[1]] = (counts['out:' + o[1]] || 0) + 1; });

    rows.push([1, 'ESP32-WROOM-32 devkit or carrier', 'Acquisition and control core', 'A carrier with screw terminals, not a breadboard module, if it is going in a building.']);
    rows.push([1, 'Enclosure, 160 × 120 × 90 mm, IP65, with a gland plate', 'Houses everything', 'Lid gasket intact and glands on the bottom face only.']);
    rows.push([1, 'DIN rail, 35 mm, ' + (90 + 18 * b.adcChips) + ' mm', 'Carries the modules', '']);
    rows.push([Math.max(2, Math.ceil(((p.ch || []).length + (p.out || []).length) / 2)), 'Cable gland, M16, IP68', 'Field cable entry', 'One per two cables at most; a gland with two cables in it does not seal.']);
    rows.push([1, 'Breather vent plug, M12, with desiccant', 'Pressure equalisation', 'Without it, the enclosure breathes moist air in and condenses it on the board.']);
    rows.push([1, '12 V 2 A supply, DIN mount', 'Field supply', '']);
    rows.push([1, 'Buck converter, 12 V to 5 V, 1 A', 'Logic supply', 'A linear regulator from 12 V wastes more than the radio uses.']);
    rows.push([1, 'Fuse holder and 2 A fuse', 'Supply protection', '']);
    rows.push([1, 'Terminal blocks, 3-way, 5.08 mm, pack', 'Field terminations', 'One per channel plus spares. Buy more than you think.']);

    if (b.extAdc) rows.push([b.adcChips, 'ADS1115 16-bit converter module', 'Analogue front end', 'Four channels each. The ESP32\'s own converter is not used: ADC2 is dead with the radio on.']);
    if (b.mux) rows.push([1, 'TCA9548A I2C multiplexer module', 'Address expansion', b.shtCount + ' identical sensors cannot share two addresses.']);

    Object.keys(counts).forEach(function (k) {
      if (k.indexOf('out:') === 0) {
        var ok = OUTKIND[k.slice(4)] || {};
        rows.push([counts[k], ok.part, 'Output stage', ok.note]);
        if (k === 'out:dout') rows.push([counts[k], 'Flyback diode, 1N4007', 'Across every inductive load', 'Not optional. The first switch-off without one kills the driver.']);
      } else {
        var kk = KIND[k] || {};
        rows.push([counts[k], kk.part, kk.quantity, kk.ref]);
      }
    });

    if (analogCh(p).length) rows.push([analogCh(p).length, 'Passive set: 10 kΩ, 100 nF, BAT54S per channel', 'Anti-alias and clamp', 'A field wire will one day see more than 3.3 V, and then the clamp is the only thing between it and the converter.']);
    var loops = (p.ch || []).filter(function (c) { return ['an:do', 'an:level', 'an:pressure'].indexOf(kindOf(c)) >= 0; }).length;
    if (loops) rows.push([loops, 'Sense resistor, 150 Ω 0.1 % metal film, 1206', 'Current-loop sensing', 'The resistor IS the calibration. A 1 % part is a 1 % error you cannot trim out later.']);
    if (chOf(p, 'ds18b20').length || chOf(p, 'pulse').length) rows.push([1 + (chOf(p, 'pulse').length ? 1 : 0), 'Pull-up resistor, 4.7 kΩ / 10 kΩ', '1-Wire and open-collector pull-ups', 'One per bus, not one per device.']);
    if (chOf(p, 'din').length) rows.push([chOf(p, 'din').length, 'PC817 optocoupler and 2.2 kΩ resistor', 'Isolated digital input', 'The field side never touches the logic side.']);

    rows.push([1, 'Raspberry Pi 4, 2 GB, with a quality power supply and an A2 card', 'Recording and forwarding', 'The card is the part that fails. Buy an endurance-rated one and expect to replace it.']);
    rows.push([1, 'USB to TTL serial adapter, 3.3 V logic', 'Device to Pi link', 'Check it is 3.3 V. A 5 V adapter will eventually destroy the ESP32 receive pin.']);
    rows.push([1, 'UPS or 12 V battery with a charge controller', 'Ride through outages', 'A logger that loses the data during the storm it was installed to measure is not a logger.']);
    rows.push(['as needed', 'Shielded instrument cable, 2 or 4 core, screened', 'Field wiring', 'Screen earthed at the enclosure end only. Earthed at both ends it becomes an aerial.']);
    rows.push([1, 'Surge protection on any run leaving a building', 'Lightning', 'A 1.2 km cable run is a lightning collector. This is the cheapest insurance on the list.']);

    return rows;
  }

  /* ---------------------------------------------------------------- SHA-256.
     Dependency-free, so a reader can verify that the file the build record hashes is the file the
     page is showing, with no network and no library. */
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
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i] + W[i]) | 0;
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

  /* ---------------------------------------------------------------- build */
  function build(item) {
    var p = typeof item === 'string' ? G.project(item) : item;
    if (!p) return null;
    var b = board(p);
    var fc = freecad(p, b);
    var nl = netlist(p, b);
    var sp = spice(p, b);
    var ct = coreTest(p);
    var fwd = firmware(p, b);
    var pid = piCode(p, b);
    var low = p.id.toLowerCase();
    return {
      project: p, prefix: p.id, version: VERSION, revision: REV, board: b,
      architecture: architecture(p, b), roles: roles(p, b),
      cad: { parts: cadParts(p, b), macro: fc.src, params: fc.params, file: p.id + '-MEC-000.FCMacro' },
      pcb: { netlist: nl.src, comps: nl.comps, nets: nl.nets, rules: pcbRules(p, b),
             wiring: wiring(p, b), pins: pinTable(p, b), file: p.id + '-ELE-001.net' },
      sim: { spice: sp.src, kind: sp.kind, steps: simSteps(p, b, sp.kind), file: p.id + '-SIM-001.cir' },
      core: { src: core(p, b), test: ct.src, cases: ct.cases, check: coreCheck(p),
              file: 'src/sf_core.h', testFile: 'src/' + low + '_core_test.cpp',
              checkFile: 'src/' + low + '_core_check.cpp' },
      fw: { src: fwd.src, cols: fwd.cols, ini: platformio(p, b), file: 'src/main.cpp' },
      pi: { src: pid.src, unit: systemd(p), install: piInstall(p),
            file: pid.mod + '_service.py', unitFile: 'sf-' + p.slug + '.service' },
      bom: bom(p, b)
    };
  }

  /* The ten files, with what each one actually is and what was actually done to it. The third
     column is the honest status and it is the reason this table exists. */
  function files(c) {
    var p = c.project;
    return [
      [c.cad.file, 'FreeCAD macro, Python, parametric enclosure',
       'Checked as Python only, with py_compile. FreeCAD is not installed on the machine that generated it, so it has never been opened and no solid has ever been produced from it.'],
      [c.pcb.file, 'KiCad netlist, ' + c.pcb.comps.length + ' components and ' + c.pcb.nets.length + ' named nets',
       'Checked for balanced parentheses only. Never imported into KiCad, no footprint verified to exist in any library, no electrical rule check run, no board laid out.'],
      [c.sim.file, 'ngspice deck for the ' + (c.sim.kind === 'none' ? 'analogue front end (this build has none)' : c.sim.kind + ' front end'),
       'Never simulated: ngspice is not installed here. Every expected value in the deck was computed by hand from the component values.'],
      [c.core.file, 'Portable C++ control core: psychrometry, soil, water balance, dissolved oxygen, the decision',
       'COMPILED. avr-g++ 7.3.0, -Wall -Wextra, through the generated check translation unit which takes the address of every function. The result is in the build record.'],
      [c.core.checkFile, 'Compile-only check translation unit',
       'COMPILED, and the only C++ artefact here that was. It proves the header compiles and every signature is usable. It asserts no value.'],
      [c.core.testFile, 'Host test, ' + c.core.cases.length + ' reference values plus every decision path',
       'NEVER RUN. There is no host C++ compiler on this machine. The expected values come from an independent Python reference that was run, which is a different claim and a weaker one.'],
      [c.fw.file, 'ESP32 firmware, ' + c.fw.cols.length + ' published columns',
       'NEVER COMPILED. PlatformIO here has the AVR toolchain only; there is no Xtensa compiler, so not even the library names could be resolved.'],
      ['platformio.ini', 'Build configuration for the board and for the native core test',
       'Never built. The library versions are starting points, not a combination seen to work.'],
      [c.pi.file, 'Raspberry Pi recording service: conversion, storage, duplicate refusal, self test, replay',
       'RUN. Byte-compiled with py_compile, then --selftest and --replay were both executed against real SQLite on Python 3.7.9. Counts are in the build record.'],
      [c.pi.unitFile + ' and install.sh', 'systemd unit and installer',
       'The unit was never loaded: there is no systemd here. install.sh was checked with sh -n and never executed.']
    ];
  }

  AR.sfEng = {
    build: build, files: files, sha256: sha256, board: board, roles: roles,
    version: VERSION, revision: REV, pins: PINS, kinds: KIND, outKinds: OUTKIND,
    shtAddr: SHT_ADDR, muxAddr: MUX_ADDR, adcAddr: ADC_ADDR
  };
})();
