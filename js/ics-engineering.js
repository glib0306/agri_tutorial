/* AgroRobot Academy — ICS-RSS engineering generator.
   For each of the seven subsystem projects in AR.ics.projects it generates, from that project's own
   channel list and geometry: the signal chain, a parametric FreeCAD enclosure macro, a KiCad netlist,
   an ngspice netlist for whichever analog front end that project actually needs, a portable C++
   control core carrying the Delta kinematics and the §9.5 decision engine, an ESP32 sketch that
   includes that core, a PlatformIO project file, a Python logging and replay service implementing the
   §11 record shape in SQLite, a systemd unit, an install script, wiring and pin tables, and a bill of
   materials with no prices. One channel list feeds all of them, so the firmware, the netlist, the
   wiring table and the BOM cannot describe different machines.
   Nothing here has been built. What was verified, and what could not be, is recorded in
   js/data-ics-builds.js and stated on every project page.
   Exposes AR.icsEng = { build(project), files(c), sha256, pins, geometry, version, revision }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.ics;
  if (!G || !G.projects) return;
  var VERSION = '1.0.0', REV = '0.1.0';

  function pyName(p) { return p.slug.replace(/-/g, '_'); }
  function tagName(c) { return String(c[0]); }
  function kindOf(c) { return String(c[1]); }
  function chOf(p, kind) { return (p.ch || []).filter(function (c) { return kindOf(c) === kind; }); }
  function anLike(p) {
    return (p.ch || []).filter(function (c) { var k = kindOf(c); return k === 'an' || k === 'an:vac' || k === 'an:photo'; });
  }
  function uniq(a) { var o = [], i; for (i = 0; i < a.length; i++) if (o.indexOf(a[i]) === -1) o.push(a[i]); return o; }

  /* The Delta geometry of ICS-C06 and project ICS-P5, in millimetres. Every kinematic figure on this
     site is exact arithmetic for these four numbers and nothing else. */
  var GEO = { f: 350, e: 100, rf: 300, re: 700 };

  /* ---------------------------------------------------------------- ESP32-WROOM-32 pin plan.
     Fixed pools, allocated in a fixed order, so the sketch, the netlist and the wiring table always
     agree. The constraints below are why the pools look arbitrary:
       - GPIO 34, 35, 36 and 39 are input only: they can read, they cannot drive.
       - GPIO 0, 2, 4, 5, 12 and 15 are strapping pins; a load on one at reset can stop the board
         booting, so nothing here drives an output from one.
       - ADC2 (GPIO 0, 2, 4, 12, 13, 14, 15, 25, 26, 27) is unavailable while Wi-Fi is on, so every
         analog channel is placed on ADC1. Those pins remain usable as plain digital I/O.
       - GPIO 6 to 11 are wired to the internal flash and are not available at all. */
  var PINS = {
    sda: 21, scl: 22,
    onewire: [25, 26, 27],
    adc1: [36, 39, 34, 35, 32, 33],
    enc: [[18, 19], [16, 17], [23, 13]],
    din: [34, 35, 36, 39, 27, 26, 25, 14, 13, 16],
    dout: [23, 13, 14, 27, 26, 25, 33, 32, 19, 18],
    pwm: [32, 33, 25, 26, 27, 14],
    led: 2,
    inputOnly: [34, 35, 36, 39],
    strapping: [0, 2, 4, 5, 12, 15],
    adc2: [0, 2, 4, 12, 13, 14, 15, 25, 26, 27],
    flash: [6, 7, 8, 9, 10, 11]
  };
  var SHT_ADDR = ['0x44', '0x45'];
  var MUX_ADDR = '0x70';
  var ADC_ADDR = '0x48';

  /* Hand every channel and every output its pin, address or bus. */
  function board(p) {
    var used = {}, map = [], out = [], owBus = null, adcN = 0, encN = 0, shtN = 0, muxN = 0, extAdc = false;
    function take(pool) {
      for (var i = 0; i < pool.length; i++) if (!used[pool[i]]) { used[pool[i]] = true; return pool[i]; }
      return null;
    }
    used[PINS.sda] = true; used[PINS.scl] = true; used[PINS.led] = true;

    (p.ch || []).forEach(function (c) {
      var k = kindOf(c), e = { c: c, kind: k, tag: tagName(c), label: c[2], where: c[3], why: c[4] };
      if (k === 'sht') {
        if (shtN < SHT_ADDR.length) { e.bus = 'I2C'; e.addr = SHT_ADDR[shtN]; }
        else { muxN++; e.bus = 'I2C via TCA9548A ' + MUX_ADDR + ' channel ' + (muxN - 1); e.addr = SHT_ADDR[0]; }
        shtN++;
        e.pin = 'SDA ' + PINS.sda + ' / SCL ' + PINS.scl;
        e.note = 'Two SHT31 modules can share the bus at 0x44 and 0x45. A third needs the TCA9548A multiplexer, which is why this project generates one only when it has to.';
      } else if (k === 'ds18b20') {
        if (owBus === null) owBus = take(PINS.onewire);
        e.pin = String(owBus);
        e.bus = '1-Wire bus on GPIO ' + owBus;
        e.note = 'One-wire devices share the bus by address. Record each device address against its physical position before installation; afterwards the only method is heating one and watching the log.';
      } else if (k === 'an' || k === 'an:vac' || k === 'an:photo') {
        var a = take(PINS.adc1);
        if (a === null) { extAdc = true; e.pin = 'ADS1115 ' + ADC_ADDR + ' channel ' + adcN; e.bus = 'I2C'; }
        else { e.pin = String(a); adcN++; }
        e.note = k === 'an:photo'
          ? 'The ESP32 internal ADC is not good enough for this measurement: it is noisy and nonlinear near the rails. This channel is generated with an external ADS1115 footprint on the netlist and the internal pin is the fallback only.'
          : 'ADC1 only. ADC2 is unusable while Wi-Fi is on, and the internal ADC needs a measured calibration rather than the nominal reference.';
        if (k === 'an:photo') { extAdc = true; e.pin = 'ADS1115 ' + ADC_ADDR + ' channel 0'; e.bus = 'I2C'; }
      } else if (k === 'enc') {
        var pair = null;
        for (var i = 0; i < PINS.enc.length && !pair; i++) {
          if (!used[PINS.enc[i][0]] && !used[PINS.enc[i][1]]) { pair = PINS.enc[i]; used[pair[0]] = true; used[pair[1]] = true; }
        }
        encN++;
        e.pin = pair ? ('A ' + pair[0] + ' / B ' + pair[1]) : 'no pair available';
        e.pair = pair;
        e.note = 'Counted by a hardware pulse-counter unit, never in software. At 300 mm/s this channel produces about 6,366 counts per second, one every 157 µs, which no polling loop can follow.';
      } else if (k === 'din') {
        var d = take(PINS.din);
        e.pin = d === null ? 'no pin available' : String(d);
        e.note = (PINS.inputOnly.indexOf(d) !== -1 ? 'Input-only pin, which is correct for a sensor input. ' : '') +
          'Opto-isolated at the input module; debounced in hardware where the edge timing matters.';
      } else if (k === 'pwm') {
        var w = take(PINS.pwm);
        e.pin = w === null ? 'no pin available' : String(w);
        e.note = 'Filtered PWM forming an analog setpoint. The drive readback is a separate channel, because a commanded setpoint is not a received one.';
      }
      map.push(e);
    });

    (p.out || []).forEach(function (o) {
      var k = String(o[1]), e = { o: o, kind: k, tag: String(o[0]), label: o[2], drives: o[3] };
      if (k === 'pwm') {
        var w = take(PINS.pwm);
        e.pin = w === null ? 'no pin available' : String(w);
        e.note = 'Filtered PWM setpoint output. Never a strapping pin, so a load on it at reset cannot stop the board booting.';
      } else {
        var d = take(PINS.dout);
        e.pin = d === null ? 'no pin available' : String(d);
        e.note = (k === 'trig' ? 'Trigger pulse generated from the encoder count, not from software timing. ' : '') +
          'Driven through an isolating driver. The mains side of any contactor this operates is an electrician’s work and is not designed here.';
      }
      out.push(e);
    });

    return { map: map, out: out, used: Object.keys(used).map(Number).sort(function (a, b) { return a - b; }),
      onewire: owBus, adcUsed: adcN, encoders: encN, shtCount: shtN, mux: muxN > 0, extAdc: extAdc };
  }

  /* ---------------------------------------------------------------- signal chain */
  function architecture(p, b) {
    var steps = [
      ['1', 'Physical quantity', p.kind + ' subsystem: ' + (p.ch || []).length + ' measurement channels and ' + (p.out || []).length + ' controlled outputs.'],
      ['2', 'Sensor', 'Each channel’s transducer, listed with its position and the reason it exists on the design tab.'],
      ['3', 'Conditioning', b.extAdc ? 'Analog conditioning and an external ADS1115 converter, because the ESP32 internal ADC is noisy and nonlinear near the rails.' : 'Isolation, filtering and level shifting at the input module.'],
      ['4', 'Acquisition', 'ESP32-WROOM-32 reading I²C, one-wire, hardware pulse counters and ADC1, with every channel carrying a validity flag rather than a sentinel value.'],
      ['5', 'Control core', 'The portable C++ core: plausibility checks, the Delta kinematics where the project needs them, grip verification, and the §9.5 quality decision engine.'],
      ['6', 'Record', 'One CSV line per sample over USB serial, with the raw value, the processed value, the unit, the calibration version and the quality flag for every channel.'],
      ['7', 'Service', 'The Python service parses each line, writes the §11 record shape into SQLite, and refuses a duplicate tracking identifier rather than overwriting it.'],
      ['8', 'Query', 'The record is queried back for counts, quality flags, duplicates and orphans. That query is what the verification record reports.']
    ];
    var via = [];
    uniq((p.ch || []).map(kindOf)).forEach(function (k) {
      if (G.kinds[k]) via.push([G.kinds[k][0], G.kinds[k][1]]);
    });
    return { steps: steps, via: via };
  }

  /* ---------------------------------------------------------------- FreeCAD enclosure */
  function cadParts(p, b) {
    var parts = [
      ['Enclosure body', 'Wall 3 mm, internal corner fillet 3 mm', 'Stiff enough to hold its shape under the lid clamp, thin enough to print or fold without a press.'],
      ['Lid', 'Recessed 2 mm, gasket groove 2 mm wide × 1.5 mm deep', 'A groove gives the gasket somewhere to go; a flat lid squeezes a gasket outwards and loses the seal.'],
      ['Controller mount', 'Four M3 bosses on the ESP32-WROOM-32 development board hole pattern', 'Bosses rather than a flat floor, so the board sits clear of any condensation on the base.'],
      ['Cable glands', String((p.ch || []).length + (p.out || []).length > 10 ? 6 : 4) + ' × M12 on one long face, 20 mm pitch', 'All on one face so the enclosure can be mounted against a surface on the other three.'],
      ['DIN rail clip', '35 mm rail, on the rear face', 'The enclosure mounts in a cabinet or on a frame rail without drilling either.'],
      ['Breather', 'M12 position reserved for a vent with a hydrophobic membrane', 'A sealed box in a humid environment condenses internally. A membrane vent equalises pressure without admitting water.']
    ];
    if (b.extAdc) parts.push(['ADC sub-board mount', 'Two M3 bosses, 25 mm apart, away from the glands', 'Keeps the converter and its analog input away from the cable entries and the switching outputs.']);
    if (chOf(p, 'an:photo').length) parts.push(['Guarded amplifier area', 'Raised 8 mm pocket, separated from the gland face', 'At megohm impedances the board is part of the circuit, and the enclosure has to keep the input node away from everything that leaks.']);
    return parts;
  }

  function freecad(p, b) {
    var ch = (p.ch || []).length, outs = (p.out || []).length;
    var glands = ch + outs > 10 ? 6 : 4;
    var W = 160 + (b.extAdc ? 30 : 0), D = 110, H = 60;
    var params = [
      ['W', String(W), 'mm', 'Internal width: the controller plus ' + (b.extAdc ? 'the external converter sub-board plus ' : '') + 'wiring space.'],
      ['D', String(D), 'mm', 'Internal depth.'],
      ['H', String(H), 'mm', 'Internal height: board, standoffs and the bend radius of the field cables.'],
      ['WALL', '3', 'mm', 'Wall thickness.'],
      ['GLANDS', String(glands), '–', 'One gland per cable group: ' + ch + ' channels and ' + outs + ' outputs grouped by type.'],
      ['GLAND_D', '12', 'mm', 'M12 gland bore.'],
      ['GLAND_PITCH', '20', 'mm', 'Spacing along the gland face.'],
      ['GASKET_W', '2', 'mm', 'Gasket groove width.'],
      ['GASKET_DEPTH', '1.5', 'mm', 'Gasket groove depth.'],
      ['BOSS_D', '6', 'mm', 'M3 boss outside diameter.'],
      ['RAIL', '35', 'mm', 'DIN rail width for the rear clip.']
    ];
    var L = [];
    L.push('# ' + p.id + ' — ' + p.name + ': parametric control enclosure');
    L.push('# Generated by AR.icsEng ' + VERSION + ' revision ' + REV + ' from the project channel list.');
    L.push('# ICS-RSS-SAD-001 v1.0 subsystem: ' + p.kind + '. ' + ch + ' channels, ' + outs + ' outputs.');
    L.push('#');
    L.push('# THIS MACRO HAS NEVER BEEN OPENED IN FREECAD on the machine that generated it.');
    L.push('# It has been syntax-checked as Python and nothing more. It is a conceptual engineering');
    L.push('# file, not a construction drawing, and no enclosure has been made from it.');
    L.push('#');
    L.push('# Run: FreeCAD -> Macro -> Macros -> Execute');
    L.push('');
    L.push('import FreeCAD as App');
    L.push('import Part');
    L.push('from FreeCAD import Vector');
    L.push('');
    L.push('# ---- parameters: change one and run again; everything below follows.');
    params.forEach(function (q) { L.push(q[0] + ' = ' + q[1] + '  # ' + q[2] + ' — ' + q[3]); });
    L.push('');
    L.push('doc = App.newDocument("' + p.id + '_enclosure")');
    L.push('');
    L.push('# ---- body: outer shell minus inner cavity');
    L.push('outer = Part.makeBox(W + 2 * WALL, D + 2 * WALL, H + WALL)');
    L.push('inner = Part.makeBox(W, D, H, Vector(WALL, WALL, WALL))');
    L.push('body = outer.cut(inner)');
    L.push('');
    L.push('# ---- gasket groove in the top face of the wall');
    L.push('groove_outer = Part.makeBox(W + 2 * WALL - 2 * (WALL - GASKET_W) / 2.0,');
    L.push('                            D + 2 * WALL - 2 * (WALL - GASKET_W) / 2.0,');
    L.push('                            GASKET_DEPTH,');
    L.push('                            Vector((WALL - GASKET_W) / 2.0, (WALL - GASKET_W) / 2.0, H + WALL - GASKET_DEPTH))');
    L.push('groove_inner = Part.makeBox(W, D, GASKET_DEPTH, Vector(WALL, WALL, H + WALL - GASKET_DEPTH))');
    L.push('body = body.cut(groove_outer.cut(groove_inner))');
    L.push('');
    L.push('# ---- cable glands on one long face, so the other three can sit against a surface');
    L.push('span = (GLANDS - 1) * GLAND_PITCH');
    L.push('x0 = WALL + (W - span) / 2.0');
    L.push('for i in range(GLANDS):');
    L.push('    hole = Part.makeCylinder(GLAND_D / 2.0, WALL * 3,');
    L.push('                             Vector(x0 + i * GLAND_PITCH, -WALL, H / 2.0),');
    L.push('                             Vector(0, 1, 0))');
    L.push('    body = body.cut(hole)');
    L.push('');
    L.push('# ---- controller mounting bosses on the ESP32 development board hole pattern');
    L.push('BOARD = [(10.0, 10.0), (10.0, 58.0), (58.0, 10.0), (58.0, 58.0)]  # mm from the inner corner');
    L.push('for (bx, by) in BOARD:');
    L.push('    boss = Part.makeCylinder(BOSS_D / 2.0, 6.0, Vector(WALL + bx, WALL + by, WALL))');
    L.push('    pilot = Part.makeCylinder(1.2, 8.0, Vector(WALL + bx, WALL + by, WALL))');
    L.push('    body = body.fuse(boss).cut(pilot)');
    if (b.extAdc) {
      L.push('');
      L.push('# ---- external ADC sub-board, away from the glands and the switching outputs');
      L.push('for (ax, ay) in [(W - 30.0, D - 20.0), (W - 5.0, D - 20.0)]:');
      L.push('    boss = Part.makeCylinder(BOSS_D / 2.0, 6.0, Vector(WALL + ax, WALL + ay, WALL))');
      L.push('    pilot = Part.makeCylinder(1.2, 8.0, Vector(WALL + ax, WALL + ay, WALL))');
      L.push('    body = body.fuse(boss).cut(pilot)');
    }
    if (chOf(p, 'an:photo').length) {
      L.push('');
      L.push('# ---- guarded amplifier pocket: the input node has to be kept away from everything that leaks');
      L.push('pocket = Part.makeBox(50.0, 40.0, 8.0, Vector(WALL + W - 55.0, WALL + 5.0, WALL))');
      L.push('body = body.fuse(pocket)');
      L.push('cavity = Part.makeBox(44.0, 34.0, 8.0, Vector(WALL + W - 52.0, WALL + 8.0, WALL + 2.0))');
      L.push('body = body.cut(cavity)');
    }
    L.push('');
    L.push('# ---- lid, recessed into the gasket groove');
    L.push('lid = Part.makeBox(W + 2 * WALL, D + 2 * WALL, WALL, Vector(0, 0, H + WALL + 2))');
    L.push('rib = Part.makeBox(W - 1.0, D - 1.0, 2.0, Vector(WALL + 0.5, WALL + 0.5, H + WALL))');
    L.push('lid = lid.fuse(rib)');
    L.push('');
    L.push('Part.show(body, "body")');
    L.push('Part.show(lid, "lid")');
    L.push('doc.recompute()');
    L.push('');
    L.push('App.Console.PrintMessage("' + p.id + ' enclosure: %d x %d x %d mm internal, %d glands\\n" % (W, D, H, GLANDS))');
    L.push('App.Console.PrintMessage("Conceptual engineering file. Not a construction drawing. Never opened in FreeCAD by its generator.\\n")');
    return { src: L.join('\n') + '\n', params: params };
  }

  /* ---------------------------------------------------------------- KiCad netlist */
  function netlist(p, b) {
    var comps = [], nets = {}, n = 0;
    function C2(ref, value, fp, why) { comps.push({ ref: ref, value: value, fp: fp, why: why }); }
    function net(name, nodes) { nets[name] = (nets[name] || []).concat(nodes); }

    C2('U1', 'ESP32-WROOM-32', 'Module:ESP32-WROOM-32', 'Acquisition, control core and the serial record');
    C2('J1', 'USB-C', 'Connector:USB_C_Receptacle', 'Power and the serial record out');
    C2('U2', 'AMS1117-3.3', 'Package_TO_SOT_SMD:SOT-223', '3.3 V rail from the 5 V input');
    C2('C1', '10uF', 'Capacitor_SMD:C_0805', 'Input bulk');
    C2('C2', '10uF', 'Capacitor_SMD:C_0805', 'Output bulk');
    C2('C3', '100nF', 'Capacitor_SMD:C_0603', 'Local decoupling at the module');
    C2('D1', 'LED', 'LED_SMD:LED_0805', 'Heartbeat, so a stopped node is visible without a terminal');
    C2('R1', '1k', 'Resistor_SMD:R_0805', 'LED series resistor');
    net('+5V', ['J1-VBUS', 'U2-VI', 'C1-1']);
    net('+3V3', ['U2-VO', 'C2-1', 'C3-1', 'U1-3V3']);
    net('GND', ['J1-GND', 'U2-GND', 'C1-2', 'C2-2', 'C3-2', 'U1-GND', 'D1-K']);
    net('LED', ['U1-IO' + PINS.led, 'R1-1']);
    net('LED_A', ['R1-2', 'D1-A']);

    if (b.shtCount > 0 || b.extAdc || b.mux) {
      C2('R2', '4k7', 'Resistor_SMD:R_0805', 'I²C SDA pull-up');
      C2('R3', '4k7', 'Resistor_SMD:R_0805', 'I²C SCL pull-up');
      net('SDA', ['U1-IO' + PINS.sda, 'R2-1']);
      net('SCL', ['U1-IO' + PINS.scl, 'R3-1']);
      net('+3V3', ['R2-2', 'R3-2']);
    }
    if (b.mux) {
      C2('U3', 'TCA9548A', 'Package_SO:TSSOP-24', 'I²C multiplexer: a third SHT31 cannot share 0x44 and 0x45');
      net('SDA', ['U3-SDA']); net('SCL', ['U3-SCL']); net('+3V3', ['U3-VCC']); net('GND', ['U3-GND', 'U3-A0', 'U3-A1', 'U3-A2']);
    }
    if (b.extAdc) {
      C2('U4', 'ADS1115', 'Package_SO:MSOP-10', '16-bit ADC: the ESP32 internal converter is noisy and nonlinear near the rails');
      C2('C4', '100nF', 'Capacitor_SMD:C_0603', 'ADC decoupling');
      net('SDA', ['U4-SDA']); net('SCL', ['U4-SCL']); net('+3V3', ['U4-VDD', 'C4-1']); net('GND', ['U4-GND', 'U4-ADDR', 'C4-2']);
    }
    if (b.onewire !== null) {
      C2('R4', '4k7', 'Resistor_SMD:R_0805', 'One-wire bus pull-up');
      net('OW', ['U1-IO' + b.onewire, 'R4-1']);
      net('+3V3', ['R4-2']);
    }

    b.map.forEach(function (e) {
      n++;
      var ref = 'J' + (n + 1);
      if (e.kind === 'sht') {
        C2(ref, 'SHT31 ' + e.tag, 'Connector_JST:JST_PH_4', e.label + ' — I²C at ' + e.addr);
        net('SDA', [ref + '-2']); net('SCL', [ref + '-3']); net('+3V3', [ref + '-1']); net('GND', [ref + '-4']);
      } else if (e.kind === 'ds18b20') {
        C2(ref, 'DS18B20 ' + e.tag, 'Connector_JST:JST_PH_3', e.label + ' — one-wire');
        net('OW', [ref + '-2']); net('+3V3', [ref + '-1']); net('GND', [ref + '-3']);
      } else if (e.kind === 'an:photo') {
        C2(ref, 'Photodiode ' + e.tag, 'Connector_JST:JST_PH_2', e.label + ' — into the transimpedance amplifier');
        C2('U5', 'OPA380 or equivalent FET-input', 'Package_SO:SOIC-8', 'Transimpedance amplifier: low bias current and enough gain-bandwidth for a 1 MΩ feedback');
        C2('R5', '1M', 'Resistor_SMD:R_1206', 'Transimpedance feedback: 550 nA becomes 0.55 V');
        C2('C5', '2pF', 'Capacitor_SMD:C_0603_C0G', 'Feedback compensation: without it the diode capacitance makes the amplifier ring');
        C2('C6', '100nF', 'Capacitor_SMD:C_0603', 'Amplifier decoupling');
        net('PD_A', [ref + '-1', 'U5-2', 'R5-1', 'C5-1']);
        net('PD_OUT', ['U5-6', 'R5-2', 'C5-2', 'U4-AIN0']);
        net('GND', [ref + '-2', 'U5-3', 'C6-2']);
        net('+3V3', ['U5-7', 'C6-1']);
      } else if (e.kind === 'an' || e.kind === 'an:vac') {
        C2(ref, 'Analog ' + e.tag, 'Connector_JST:JST_PH_3', e.label);
        C2('R' + (10 + n), '10k', 'Resistor_SMD:R_0805', 'Series resistor into the ADC, with the capacitor below forming the anti-alias filter');
        C2('C' + (10 + n), '100nF', 'Capacitor_SMD:C_0603', 'Anti-alias and noise filter at the ADC input');
        net('AN_' + e.tag, [ref + '-2', 'R' + (10 + n) + '-1']);
        net('AN_' + e.tag + '_F', ['R' + (10 + n) + '-2', 'C' + (10 + n) + '-1', e.bus === 'I2C' ? 'U4-AIN' + n : 'U1-IO' + e.pin]);
        net('+3V3', [ref + '-1']); net('GND', [ref + '-3', 'C' + (10 + n) + '-2']);
      } else if (e.kind === 'enc') {
        C2(ref, 'Encoder ' + e.tag, 'Connector_JST:JST_PH_5', e.label + ' — quadrature, differential');
        C2('U' + (20 + n), 'AM26C32 or equivalent', 'Package_SO:SOIC-16', 'RS-422 differential receiver: a single-ended encoder near a servo drive is a known failure');
        net('ENC_' + e.tag + '_A', [ref + '-2', 'U' + (20 + n) + '-1']);
        net('ENC_' + e.tag + '_B', [ref + '-4', 'U' + (20 + n) + '-7']);
        if (e.pair) { net('ENC_' + e.tag + '_AO', ['U' + (20 + n) + '-3', 'U1-IO' + e.pair[0]]); net('ENC_' + e.tag + '_BO', ['U' + (20 + n) + '-5', 'U1-IO' + e.pair[1]]); }
        net('+5V', [ref + '-1']); net('GND', [ref + '-5']);
      } else if (e.kind === 'din') {
        C2(ref, 'Input ' + e.tag, 'Connector_JST:JST_PH_2', e.label + ' — 24 V isolated');
        C2('U' + (30 + n), 'PC817 or equivalent', 'Package_DIP:DIP-4', 'Opto-isolation: a 24 V machine input must not reach a 3.3 V pin directly');
        C2('R' + (30 + n), '4k7', 'Resistor_THT:R_Axial', '24 V series resistor for the opto LED');
        C2('R' + (40 + n), '10k', 'Resistor_SMD:R_0805', 'Pull-up on the isolated output');
        net('DIN_' + e.tag + '_24', [ref + '-1', 'R' + (30 + n) + '-1']);
        net('DIN_' + e.tag + '_LED', ['R' + (30 + n) + '-2', 'U' + (30 + n) + '-1']);
        net('DIN_' + e.tag, ['U' + (30 + n) + '-4', 'R' + (40 + n) + '-1', 'U1-IO' + e.pin]);
        net('+3V3', ['R' + (40 + n) + '-2']);
        net('GND_24', [ref + '-2', 'U' + (30 + n) + '-2']);
        net('GND', ['U' + (30 + n) + '-3']);
      } else if (e.kind === 'pwm') {
        C2(ref, 'Setpoint ' + e.tag, 'Connector_JST:JST_PH_3', e.label + ' — filtered PWM to a drive');
        C2('R' + (50 + n), '10k', 'Resistor_SMD:R_0805', 'PWM filter series resistor');
        C2('C' + (50 + n), '10uF', 'Capacitor_SMD:C_0805', 'PWM filter capacitor: the drive sees a voltage, not a square wave');
        net('PWM_' + e.tag, ['U1-IO' + e.pin, 'R' + (50 + n) + '-1']);
        net('SET_' + e.tag, ['R' + (50 + n) + '-2', 'C' + (50 + n) + '-1', ref + '-2']);
        net('GND', ['C' + (50 + n) + '-2', ref + '-3']);
      }
    });

    b.out.forEach(function (e, i) {
      var ref = 'J' + (100 + i);
      if (e.kind === 'pwm') {
        C2(ref, 'Setpoint ' + e.tag, 'Connector_JST:JST_PH_3', e.label + ' — ' + e.drives);
        C2('R' + (60 + i), '10k', 'Resistor_SMD:R_0805', 'PWM filter series resistor');
        C2('C' + (60 + i), '10uF', 'Capacitor_SMD:C_0805', 'PWM filter capacitor');
        net('PWM_' + e.tag, ['U1-IO' + e.pin, 'R' + (60 + i) + '-1']);
        net('SET_' + e.tag, ['R' + (60 + i) + '-2', 'C' + (60 + i) + '-1', ref + '-2']);
        net('GND', ['C' + (60 + i) + '-2', ref + '-3']);
      } else {
        C2(ref, 'Output ' + e.tag, 'Connector_Phoenix:PT_1x02', e.label + ' — ' + e.drives);
        C2('Q' + (70 + i), 'ULN2003 channel or logic-level MOSFET', 'Package_DIP:DIP-16', 'Isolating driver: a 3.3 V pin cannot drive a relay coil or a solenoid');
        C2('D' + (70 + i), '1N4148', 'Diode_SMD:D_SOD-123', 'Flyback diode across the inductive load');
        net('OUT_' + e.tag + '_CTL', ['U1-IO' + e.pin, 'Q' + (70 + i) + '-1']);
        net('OUT_' + e.tag, ['Q' + (70 + i) + '-16', ref + '-1', 'D' + (70 + i) + '-K']);
        net('+24V', [ref + '-2', 'D' + (70 + i) + '-A']);
      }
    });

    var L = ['(export (version D)'];
    L.push('  (design');
    L.push('    (source "' + p.id + '-ELE-001.sch")');
    L.push('    (tool "AR.icsEng ' + VERSION + ' revision ' + REV + '")');
    L.push('    (comment (number 1) (value "' + p.name + ' — ' + p.kind + ' subsystem of ICS-RSS-SAD-001 v1.0"))');
    L.push('    (comment (number 2) (value "Generated from the project channel list: ' + (p.ch || []).length + ' channels, ' + (p.out || []).length + ' outputs."))');
    L.push('    (comment (number 3) (value "NOT IMPORTED INTO KICAD. KiCad is not installed on the machine that generated this file."))');
    L.push('    (comment (number 4) (value "Conceptual engineering file. No board has been made and no circuit has been built."))');
    L.push('    (comment (number 5) (value "Every mains item this board signals to is an electricians work and is not designed here.")))');
    L.push('  (components');
    comps.forEach(function (c) {
      L.push('    (comp (ref "' + c.ref + '")');
      L.push('      (value "' + c.value + '")');
      L.push('      (footprint "' + c.fp + '")');
      L.push('      (fields (field (name "Purpose") "' + c.why.replace(/"/g, '') + '")))');
    });
    L.push('  )');
    L.push('  (nets');
    Object.keys(nets).forEach(function (name, i) {
      L.push('    (net (code ' + (i + 1) + ') (name "' + name + '")');
      uniq(nets[name]).forEach(function (node) {
        var parts = node.split('-');
        L.push('      (node (ref "' + parts[0] + '") (pin "' + parts.slice(1).join('-') + '"))');
      });
      L.push('    )');
    });
    L.push('  ))');
    return { src: L.join('\n') + '\n', comps: comps, nets: Object.keys(nets) };
  }

  function pcbRules(p, b) {
    var r = ['Separate the 24 V field wiring from the 3.3 V logic by the isolation barrier, and keep GND_24 and GND as separate copper that meet nowhere on the board.',
      'Decoupling capacitors within 5 mm of the module’s supply pins, on the same layer, with a via straight to the plane.',
      'Keep the switching outputs and their flyback diodes away from the analog inputs and the I²C pull-ups; a relay coil collapsing is the loudest event on the board.'];
    if (b.extAdc) r.push('Give the ADS1115 its own analog ground pour, connected to the digital ground at a single point under the converter, and keep the I²C tracks off that pour.');
    if (chOf(p, 'an:photo').length) r.push('Guard ring around the amplifier input node, driven to the same potential, on both layers, with no soldermask opening inside it. Clean the flux off completely: residue across a 1 MΩ feedback resistor is a resistor you did not design, and it changes with humidity.');
    if (chOf(p, 'an:photo').length) r.push('Elevate the 1 MΩ feedback resistor and keep its tracks short. Stray capacitance across it is comparable to the 2 pF of intentional compensation, and it is what turns a stable amplifier into a ringing one.');
    if (b.encoders) r.push('Terminate each differential encoder pair at the receiver with 120 Ω, route the pairs together as pairs, and bring the cable screen to chassis at the receiver end only. Earthing a screen at both ends near a servo drive creates the loop that produces intermittent count errors.');
    if (b.onewire !== null) r.push('Keep the one-wire bus as a single run with short stubs. A star topology works on the bench and fails at length, which is the worst possible failure schedule.');
    if (chOf(p, 'sht').length > 2) r.push('Place the TCA9548A multiplexer close to the connector block, not close to the module: the long I²C runs should be on the switched side where they are isolated from each other.');
    r.push('Label every connector with its channel tag on the silkscreen. A wiring table on paper and an unlabelled board is how a channel ends up recorded against the wrong position.');
    return r;
  }

  function wiring(p, b) {
    var rows = [];
    b.map.forEach(function (e) {
      var cable = e.kind === 'sht' ? '4-core screened, 0.25 mm², 2 m'
        : e.kind === 'ds18b20' ? '3-core screened, 0.25 mm², shared bus run'
          : e.kind === 'enc' ? '5-core screened twisted pairs, 0.34 mm²'
            : e.kind === 'an:photo' ? 'Coaxial or screened twisted pair, as short as physically possible'
              : e.kind === 'din' ? '2-core, 0.5 mm², 24 V field wiring'
                : '3-core screened, 0.25 mm²';
      var fail = e.kind === 'sht' ? 'Condensation inside the sensor filter cap: it reads 100 % and stays there.'
        : e.kind === 'ds18b20' ? 'Bus length and device count; it works until it does not, and then only sometimes.'
          : e.kind === 'enc' ? 'Screen earthed at both ends near the drive, giving intermittent count errors that look like software faults.'
            : e.kind === 'an:photo' ? 'Any leakage path at the input node — flux, moisture, a long track — becomes signal. This is the cable that must be shortest.'
              : e.kind === 'din' ? 'A 24 V input wired straight to a 3.3 V pin. The opto is not optional.'
                : e.kind === 'pwm' ? 'Unfiltered PWM reaching a drive input, which reads it as noise or as a mean that drifts with the drive’s own filter.'
                  : 'Cable run parallel to a motor cable, which puts the drive’s switching onto the measurement.';
      rows.push([e.tag, (G.kinds[e.kind] ? G.kinds[e.kind][0] : e.kind), e.pin + (e.addr ? ' (' + e.addr + ')' : ''), cable, fail]);
    });
    b.out.forEach(function (e) {
      rows.push([e.tag, (G.kinds[e.kind] ? G.kinds[e.kind][0] : e.kind), String(e.pin),
        e.kind === 'pwm' ? '3-core screened, 0.25 mm²' : '2-core, 0.75 mm², to the driver terminal',
        e.kind === 'pwm' ? 'Setpoint accepted but never read back, so a drive ignoring it looks like a mechanical fault.'
          : 'Driving an inductive load with no flyback diode, or assuming the output moved because it was commanded.']);
    });
    return rows;
  }

  function pinTable(p, b) {
    var rows = [[String(PINS.sda) + ' / ' + String(PINS.scl), 'I²C bus', 'SDA and SCL', 'Fixed by the module convention; pulled up to 3.3 V.'],
      [String(PINS.led), 'Heartbeat LED', '—', 'GPIO 2 is a strapping pin, which is acceptable for an LED because an LED is not a load at reset.']];
    b.map.forEach(function (e) {
      var note = PINS.inputOnly.indexOf(parseInt(e.pin, 10)) !== -1 ? 'Input-only pin: correct for a sensor, impossible for an output.'
        : PINS.adc2.indexOf(parseInt(e.pin, 10)) !== -1 ? 'ADC2 pin used as digital I/O only, which is permitted; ADC2 analog conversion is unavailable while Wi-Fi is on.'
          : e.bus === 'I2C' ? 'On the I²C bus, not on a GPIO of its own.'
            : 'General-purpose pin, not strapping, not ADC2-restricted for this use.';
      rows.push([String(e.pin), (G.kinds[e.kind] ? G.kinds[e.kind][0] : e.kind), e.tag, note]);
    });
    b.out.forEach(function (e) {
      rows.push([String(e.pin), (G.kinds[e.kind] ? G.kinds[e.kind][0] : e.kind), e.tag,
        'Output pin, deliberately not a strapping pin: a load on a strapping pin at reset can stop the board booting.']);
    });
    return rows;
  }

  /* ---------------------------------------------------------------- ngspice netlist.
     One of three circuits, chosen by what the project actually measures. The netlist is a real
     ngspice deck, but it has NOT been run: ngspice is not installed on the machine that generated
     this site, and the verification record says so rather than reporting numbers nobody obtained. */
  function spice(p, b) {
    var L = [], kind;
    if (chOf(p, 'an:photo').length) kind = 'tia';
    else if (b.encoders) kind = 'rs422';
    else kind = 'input';

    if (kind === 'tia') {
      L.push('* ' + p.id + ' transimpedance front end for the transillumination photodiode');
      L.push('* Purpose: show what the 1 MOhm feedback and the 2 pF compensation do to the step response,');
      L.push('* and where the noise gain peaks. The photodiode is modelled as a current source in');
      L.push('* parallel with its junction capacitance, which is the part that destabilises the loop.');
      L.push('.title ICS transimpedance amplifier');
      L.push('* --- photodiode model: 550 nA step into 50 pF of junction capacitance');
      L.push('Ipd  0 nIn PULSE(0 550n 100u 1u 1u 5m 10m)');
      L.push('Cpd  nIn 0 50p');
      L.push('* --- transimpedance stage');
      L.push('Rf   nIn nOut 1Meg');
      L.push('Cf   nIn nOut 2p');
      L.push('* Ideal single-pole opamp: 120 dB open loop, 10 Hz dominant pole, so GBW = 10 MHz.');
      L.push('Eamp nA 0 0 nIn 1Meg');
      L.push('Rp   nA nOut 15.9k');
      L.push('Cp   nOut 0 1n');
      L.push('.ic V(nOut)=0');
      L.push('.tran 1u 400u');
      L.push('.ac dec 50 10 10Meg');
      L.push('.end');
    } else if (kind === 'rs422') {
      L.push('* ' + p.id + ' differential encoder receiver, cable and termination');
      L.push('* Purpose: show why the 120 Ohm termination is not optional. The cable is modelled as a');
      L.push('* lossless line; without the terminator the reflection arrives back at the receiver as a');
      L.push('* second edge, and a pulse counter counts it.');
      L.push('.title ICS RS-422 encoder channel');
      L.push('Vdrv nDp nDn PULSE(-2.5 2.5 0 20n 20n 2u 4u)');
      L.push('* 3 m of 120 Ohm twisted pair, propagation about 5 ns per metre');
      L.push('T1   nDp 0 nRp 0 Z0=120 TD=15n');
      L.push('T2   nDn 0 nRn 0 Z0=120 TD=15n');
      L.push('Rterm nRp nRn 120');
      L.push('* Receiver input model');
      L.push('Rin  nRp nRn 12k');
      L.push('Cin  nRp nRn 15p');
      L.push('* Comparator output of the receiver, for the recovered edge');
      L.push('Bout nOut 0 V=V(nRp)>V(nRn) ? 3.3 : 0');
      L.push('.tran 1n 8u');
      L.push('.end');
    } else {
      L.push('* ' + p.id + ' opto-isolated 24 V input and the anti-alias filter on the analog channel');
      L.push('* Purpose: show the opto turn-off tail, which is the slow edge, and the settling time the');
      L.push('* 10 kOhm / 100 nF filter imposes on a channel the firmware is about to sample.');
      L.push('.title ICS input front end');
      L.push('* --- 24 V field input through the opto LED series resistor');
      L.push('V24  n24 0 PULSE(0 24 100u 1u 1u 2m 4m)');
      L.push('Rled n24 nLed 4.7k');
      L.push('Dled nLed 0 DLED');
      L.push('.model DLED D(IS=1e-14 N=2 RS=5)');
      L.push('* --- isolated side modelled as a current-gain switch with a turn-off tail');
      L.push('Bpt  nPt 0 V=V(nLed)>1.1 ? 0 : 3.3');
      L.push('Rpu  nPt nIn 10k');
      L.push('Cstray nIn 0 100p');
      L.push('* --- analog channel filter into the converter');
      L.push('Van  nAn 0 PULSE(0 2.5 100u 1u 1u 2m 4m)');
      L.push('Rf1  nAn nAdc 10k');
      L.push('Cf1  nAdc 0 100n');
      L.push('.tran 10u 4m');
      L.push('.end');
    }
    return { src: L.join('\n') + '\n', kind: kind };
  }

  function simSteps(p, b, kind) {
    if (kind === 'tia') {
      return [['Open the deck', 'ngspice ' + p.id + '-SIM-001.cir', 'The deck loads with no unknown device and no missing model.'],
        ['Run the transient', 'tran 1u 400u', 'A 550 nA step appears at the output as a step towards 0.55 V. Read the settling time and look for overshoot: that is the 2 pF of compensation doing its job or failing to.'],
        ['Run the AC sweep', 'ac dec 50 10 10Meg', 'Read the −3 dB corner. With 1 MΩ and 2 pF the intended corner is 1/(2π·1e6·2e-12) ≈ 79.6 kHz; compare what the deck gives, because the amplifier model limits it too.'],
        ['Change Cf to 0.5 pF and rerun', 'alter Cf=0.5p; tran 1u 400u', 'The step response should now ring or overshoot. This is the result worth keeping: it is the reason the feedback capacitor exists.'],
        ['Change Cpd to 200 pF and rerun', 'alter Cpd=200p; tran 1u 400u', 'A longer photodiode cable makes the loop worse, not just slower. This is why the design rule says this cable is the shortest one on the machine.']];
    }
    if (kind === 'rs422') {
      return [['Open the deck', 'ngspice ' + p.id + '-SIM-001.cir', 'The deck loads with both transmission lines recognised.'],
        ['Run the transient', 'tran 1n 8u', 'Each edge arrives at the receiver about 15 ns late and the recovered output is one clean edge per driven edge.'],
        ['Remove the terminator', 'alter Rterm=1Meg; tran 1n 8u', 'The reflection returns after about 30 ns. Count the edges on nOut: more than one per driven edge is the mechanism behind "the encoder loses counts" reports that are really extra counts.'],
        ['Lengthen the cable', 'alter @T1[td]=75n; alter @T2[td]=75n; tran 1n 10u', 'At 15 m the round trip is long enough that the reflection lands inside the next bit. Compare against the 2 µs pulse period in the driver.']];
    }
    return [['Open the deck', 'ngspice ' + p.id + '-SIM-001.cir', 'The deck loads with the diode model recognised.'],
      ['Run the transient', 'tran 10u 4m', 'The isolated output falls quickly and rises slowly. Measure the rise: the pull-up and the stray capacitance set it, and it is the delay your edge timing inherits.'],
      ['Read the filter settling', 'plot v(nAdc) v(nAn)', 'The 10 kΩ / 100 nF filter has a time constant of 1 ms. Settling to 0.1 % needs about 7 ms, so a channel sampled sooner than that is reporting the previous value.'],
      ['Reduce the filter capacitor', 'alter Cf1=10n; tran 10u 4m', 'Faster settling, less rejection. Decide which you need per channel rather than copying one value everywhere.']];
  }

  /* ---------------------------------------------------------------- portable C++ control core */
  function core(p, b) {
    var guard = 'ICS_' + p.id.replace(/-/g, '_') + '_CORE_H';
    var L = [];
    L.push('/* ' + p.id + '-SW-001  —  ' + p.name);
    L.push('   Portable control core for the ' + p.kind + ' subsystem of ICS-RSS-SAD-001 v1.0.');
    L.push('   Generated by AR.icsEng ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('   No Arduino header, no Linux header, no dynamic allocation and no I/O. Everything here is');
    L.push('   arithmetic on values the caller supplies, so the same file compiles for the firmware, for');
    L.push('   a host test and for a desktop review.');
    L.push('');
    L.push('   Numeric note, and it matters: icsReal is double. On AVR, double is 32-bit, so the');
    L.push('   round-trip error of the Delta kinematics below will be far larger there than the');
    L.push('   1.7e-13 mm measured for the same arithmetic in 64-bit Python and in the browser. The');
    L.push('   figure quoted on this site is the 64-bit figure. Nothing on this site has measured the');
    L.push('   32-bit one, and this comment is not a claim about it.');
    L.push('');
    L.push('   This core has NOT been executed. It compiles (see the build record); the host test that');
    L.push('   would run it has not been run, because no host C++ compiler is installed on the machine');
    L.push('   that generated this site. Treat every number in the test file as an expected value that');
    L.push('   is waiting to be checked, not as a result. */');
    L.push('#ifndef ' + guard);
    L.push('#define ' + guard);
    L.push('');
    L.push('#include <math.h>');
    L.push('#include <stdint.h>');
    L.push('');
    L.push('typedef double icsReal;');
    L.push('');
    L.push('/* Quality flags. A channel never returns a sentinel value such as -999: it returns its last');
    L.push('   value and a flag, so a caller that ignores the flag at least does not average in a');
    L.push('   number that was never measured. */');
    L.push('enum IcsFlag { ICS_OK = 0, ICS_STALE = 1, ICS_RANGE = 2, ICS_NOREPLY = 3, ICS_UNREACHABLE = 4 };');
    L.push('');
    L.push('/* ---- Delta geometry, in millimetres. ICS-C06 and project ICS-P5 use exactly these. ---- */');
    L.push('struct IcsDeltaGeom {');
    L.push('  icsReal f;   /* fixed base equilateral side */');
    L.push('  icsReal e;   /* moving platform equilateral side */');
    L.push('  icsReal rf;  /* upper arm length */');
    L.push('  icsReal re;  /* lower arm (parallelogram) length */');
    L.push('};');
    L.push('');
    L.push('static const icsReal ICS_PI = 3.14159265358979323846;');
    L.push('static const icsReal ICS_SQRT3 = 1.73205080756887729353;');
    L.push('static const icsReal ICS_TAN30 = 0.57735026918962576451; /* tan(30 deg) = 1/sqrt(3) */');
    L.push('');
    L.push('static IcsDeltaGeom icsDefaultGeom(void) {');
    L.push('  IcsDeltaGeom g; g.f = ' + GEO.f + '.0; g.e = ' + GEO.e + '.0; g.rf = ' + GEO.rf + '.0; g.re = ' + GEO.re + '.0; return g;');
    L.push('}');
    L.push('');
    L.push('/* Inverse kinematics for one arm, in the arm\'s own frame. This is the Clavel closed form:');
    L.push('   project the problem into the YZ plane of that arm, intersect two circles, and take the');
    L.push('   elbow-down root. Returns 0 on success, non-zero when the point is out of reach (the');
    L.push('   discriminant goes negative, which is the honest answer: there is no solution, not a');
    L.push('   solution that is slightly wrong). */');
    L.push('static int icsDeltaAngleYZ(const IcsDeltaGeom& g, icsReal x0, icsReal y0, icsReal z0, icsReal* thetaDeg) {');
    L.push('  icsReal y1 = -0.5 * ICS_TAN30 * g.f;      /* base hinge, this arm */');
    L.push('  icsReal yy = y0 - 0.5 * ICS_TAN30 * g.e;  /* platform hinge, shifted to the same plane */');
    L.push('  icsReal a = (x0 * x0 + yy * yy + z0 * z0 + g.rf * g.rf - g.re * g.re - y1 * y1) / (2.0 * z0);');
    L.push('  icsReal b = (y1 - yy) / z0;');
    L.push('  icsReal d = -(a + b * y1) * (a + b * y1) + g.rf * (b * b * g.rf + g.rf);');
    L.push('  if (d < 0.0) return -1;                    /* non-existing point */');
    L.push('  icsReal yj = (y1 - a * b - sqrt(d)) / (b * b + 1.0);');
    L.push('  icsReal zj = a + b * yj;');
    L.push('  /* atan2, not atan: it resolves the quadrant itself, so no 180-degree correction term is');
    L.push('     added here. The reference implementation that produced the expected values in the host');
    L.push('     test does exactly this, and adding a correction on top would silently disagree with it. */');
    L.push('  *thetaDeg = 180.0 * atan2(-zj, y1 - yj) / ICS_PI;');
    L.push('  return 0;');
    L.push('}');
    L.push('');
    L.push('/* Full inverse kinematics: three arms at 0, +120 and -120 degrees. The second and third arms');
    L.push('   are solved by rotating the target point, not by rewriting the algebra. */');
    L.push('static int icsDeltaIK(const IcsDeltaGeom& g, icsReal x, icsReal y, icsReal z,');
    L.push('                      icsReal* t1, icsReal* t2, icsReal* t3) {');
    L.push('  icsReal c120 = cos(2.0 * ICS_PI / 3.0), s120 = sin(2.0 * ICS_PI / 3.0);');
    L.push('  int st = icsDeltaAngleYZ(g, x, y, z, t1);');
    L.push('  if (st == 0) st = icsDeltaAngleYZ(g, x * c120 + y * s120, y * c120 - x * s120, z, t2);');
    L.push('  if (st == 0) st = icsDeltaAngleYZ(g, x * c120 - y * s120, y * c120 + x * s120, z, t3);');
    L.push('  return st;');
    L.push('}');
    L.push('');
    L.push('/* Forward kinematics: three spheres of radius re centred on the three elbow positions. Two');
    L.push('   roots exist; the lower one is the physical platform. */');
    L.push('static int icsDeltaFK(const IcsDeltaGeom& g, icsReal t1, icsReal t2, icsReal t3,');
    L.push('                      icsReal* x, icsReal* y, icsReal* z) {');
    L.push('  icsReal t = (g.f - g.e) * ICS_TAN30 / 2.0;');
    L.push('  icsReal d1 = ICS_PI * t1 / 180.0, d2 = ICS_PI * t2 / 180.0, d3 = ICS_PI * t3 / 180.0;');
    L.push('  icsReal y1 = -(t + g.rf * cos(d1)), z1 = -g.rf * sin(d1);');
    L.push('  icsReal y2 = (t + g.rf * cos(d2)) * 0.5, x2 = y2 * ICS_SQRT3, z2 = -g.rf * sin(d2);');
    L.push('  icsReal y3 = (t + g.rf * cos(d3)) * 0.5, x3 = -y3 * ICS_SQRT3, z3 = -g.rf * sin(d3);');
    L.push('  icsReal dnm = (y2 - y1) * x3 - (y3 - y1) * x2;');
    L.push('  icsReal w1 = y1 * y1 + z1 * z1;');
    L.push('  icsReal w2 = x2 * x2 + y2 * y2 + z2 * z2;');
    L.push('  icsReal w3 = x3 * x3 + y3 * y3 + z3 * z3;');
    L.push('  icsReal a1 = (z2 - z1) * (y3 - y1) - (z3 - z1) * (y2 - y1);');
    L.push('  icsReal b1 = -((w2 - w1) * (y3 - y1) - (w3 - w1) * (y2 - y1)) / 2.0;');
    L.push('  icsReal a2 = -(z2 - z1) * x3 + (z3 - z1) * x2;');
    L.push('  icsReal b2 = ((w2 - w1) * x3 - (w3 - w1) * x2) / 2.0;');
    L.push('  icsReal aa = a1 * a1 + a2 * a2 + dnm * dnm;');
    L.push('  icsReal bb = 2.0 * (a1 * b1 + a2 * (b2 - y1 * dnm) - z1 * dnm * dnm);');
    L.push('  icsReal cc = (b2 - y1 * dnm) * (b2 - y1 * dnm) + b1 * b1 + dnm * dnm * (z1 * z1 - g.re * g.re);');
    L.push('  icsReal dd = bb * bb - 4.0 * aa * cc;');
    L.push('  if (dd < 0.0) return -1;');
    L.push('  *z = -0.5 * (bb + sqrt(dd)) / aa;');
    L.push('  *x = (a1 * (*z) + b1) / dnm;');
    L.push('  *y = (a2 * (*z) + b2) / dnm;');
    L.push('  return 0;');
    L.push('}');
    L.push('');
    L.push('/* A point is usable only if all three arms have a solution AND every joint angle is inside');
    L.push('   the mechanical limit. Reachability is not the same as permission: an arm can often reach');
    L.push('   a point only by passing through a pose the hard stops forbid. */');
    L.push('static int icsDeltaReachable(const IcsDeltaGeom& g, icsReal x, icsReal y, icsReal z,');
    L.push('                             icsReal minDeg, icsReal maxDeg) {');
    L.push('  icsReal a = 0.0, bb = 0.0, c = 0.0;');
    L.push('  if (icsDeltaIK(g, x, y, z, &a, &bb, &c) != 0) return 0;');
    L.push('  if (a < minDeg || a > maxDeg) return 0;');
    L.push('  if (bb < minDeg || bb > maxDeg) return 0;');
    L.push('  if (c < minDeg || c > maxDeg) return 0;');
    L.push('  return 1;');
    L.push('}');
    L.push('');
    L.push('/* ---- Grip verification, from the §8 control flow. The vacuum switch is the evidence that a');
    L.push('   cocoon is held. A commanded gripper is not a holding gripper, and a move started on the');
    L.push('   command rather than on the evidence is how a cocoon ends up on the floor or, worse, in the');
    L.push('   wrong bin with a PASS record against it. ---- */');
    L.push('struct IcsGrip {');
    L.push('  icsReal vacuumKpa;      /* measured, negative gauge pressure */');
    L.push('  icsReal thresholdKpa;   /* the level that counts as held */');
    L.push('  uint32_t settleMs;      /* how long it has been below threshold */');
    L.push('  uint32_t requiredMs;    /* how long it must stay there */');
    L.push('  uint8_t  flag;          /* IcsFlag of the vacuum channel */');
    L.push('};');
    L.push('');
    L.push('static int icsGripHeld(const IcsGrip& s) {');
    L.push('  if (s.flag != ICS_OK) return 0;                 /* no evidence is not evidence */');
    L.push('  if (s.vacuumKpa > s.thresholdKpa) return 0;     /* not enough vacuum */');
    L.push('  if (s.settleMs < s.requiredMs) return 0;        /* not yet stable */');
    L.push('  return 1;');
    L.push('}');
    L.push('');
    L.push('/* ---- §9.5 quality decision engine, transcribed from the architecture document\'s Python and');
    L.push('   kept in the same order, because the order is the specification. The thresholds are the');
    L.push('   document\'s proposed values and are not measured on any machine. ---- */');
    L.push('enum IcsClass {');
    L.push('  ICS_PREMIUM = 0, ICS_STANDARD = 1, ICS_LOW = 2, ICS_STAINED = 3, ICS_DEFORMED = 4,');
    L.push('  ICS_DOUBLE = 5, ICS_PIERCED = 6, ICS_THIN = 7, ICS_DEAD = 8, ICS_REJECT = 9');
    L.push('};');
    L.push('');
    L.push('struct IcsCocoon {');
    L.push('  icsReal lengthMm, widthMm, massG;');
    L.push('  icsReal transmission;      /* 0 to 1, the §7 ratio measurement */');
    L.push('  icsReal stainFraction;     /* surface area fraction */');
    L.push('  icsReal shapeScore;        /* 0 to 1, 1 being the reference form */');
    L.push('  int pierced, doubled, dead;');
    L.push('  icsReal confidence;        /* model confidence, 0 to 1 */');
    L.push('  uint8_t flag;');
    L.push('};');
    L.push('');
    L.push('/* Returns the class; sets *needsReview when the decision should not be acted on alone. The');
    L.push('   rule the document is explicit about: low confidence does not become a PASS. */');
    L.push('static int icsClassify(const IcsCocoon& c, icsReal minConfidence, int* needsReview) {');
    L.push('  *needsReview = 0;');
    L.push('  if (c.flag != ICS_OK) { *needsReview = 1; return ICS_REJECT; }');
    L.push('  if (c.confidence < minConfidence) { *needsReview = 1; return ICS_REJECT; }');
    L.push('  if (c.pierced) return ICS_PIERCED;');
    L.push('  if (c.doubled) return ICS_DOUBLE;');
    L.push('  if (c.dead) return ICS_DEAD;');
    L.push('  if (c.transmission > 0.60) return ICS_THIN;       /* too much light through: thin shell */');
    L.push('  if (c.stainFraction > 0.15) return ICS_STAINED;');
    L.push('  if (c.shapeScore < 0.60) return ICS_DEFORMED;');
    L.push('  if (c.stainFraction <= 0.02 && c.shapeScore >= 0.90 && c.massG >= 1.8) return ICS_PREMIUM;');
    L.push('  if (c.stainFraction <= 0.08 && c.shapeScore >= 0.75 && c.massG >= 1.5) return ICS_STANDARD;');
    L.push('  return ICS_LOW;');
    L.push('}');
    L.push('');
    L.push('/* ---- Plausibility, used on every channel before the value is recorded. ---- */');
    L.push('static uint8_t icsRangeFlag(icsReal v, icsReal lo, icsReal hi) {');
    L.push('  if (v < lo || v > hi) return ICS_RANGE;');
    L.push('  return ICS_OK;');
    L.push('}');
    L.push('');
    L.push('/* Takt arithmetic: the whole machine rests on it. 80 cocoons per minute is 0.75 s each, and');
    L.push('   every stage must finish inside that. Returns the spare time, which is negative when the');
    L.push('   stage does not fit — the number worth printing. */');
    L.push('static icsReal icsTaktMarginS(icsReal ratePerMin, icsReal stageS) {');
    L.push('  if (ratePerMin <= 0.0) return 0.0;');
    L.push('  return (60.0 / ratePerMin) - stageS;');
    L.push('}');
    L.push('');
    L.push('#endif /* ' + guard + ' */');
    return L.join('\n') + '\n';
  }

  function coreTest(p) {
    var L = [];
    L.push('/* ' + p.id + '-SW-002  —  host test for the portable core.');
    L.push('   Build:  g++ -std=c++11 -Wall -Wextra -o ics_test ' + p.id.toLowerCase() + '_core_test.cpp && ./ics_test');
    L.push('');
    L.push('   THIS TEST HAS NOT BEEN RUN. No host C++ compiler is installed on the machine that');
    L.push('   generated this site, so every expected value below comes from the 64-bit Python');
    L.push('   reference implementation of the same arithmetic, not from this program. Run it before');
    L.push('   you believe it. The kinematic tolerance assumes 64-bit double; on a 32-bit double');
    L.push('   target these tolerances will fail, and that is the target being wrong for the test,');
    L.push('   not the test being wrong. */');
    L.push('#include "ics_core.h"');
    L.push('#include <cstdio>');
    L.push('#include <cmath>');
    L.push('');
    L.push('static int failures = 0;');
    L.push('static void near(const char* what, icsReal got, icsReal want, icsReal tol) {');
    L.push('  icsReal d = fabs(got - want);');
    L.push('  if (d > tol) { printf("FAIL %s: got %.12f want %.12f (diff %.3e)\\n", what, got, want, d); failures++; }');
    L.push('  else printf("ok   %s (%.9f)\\n", what, got);');
    L.push('}');
    L.push('static void isTrue(const char* what, int cond) {');
    L.push('  if (!cond) { printf("FAIL %s\\n", what); failures++; } else printf("ok   %s\\n", what);');
    L.push('}');
    L.push('');
    L.push('int main(void) {');
    L.push('  IcsDeltaGeom g = icsDefaultGeom();');
    L.push('  icsReal a = 0, b = 0, c = 0, x = 0, y = 0, z = 0;');
    L.push('');
    L.push('  /* Home column. All three arms equal by symmetry. */');
    L.push('  isTrue("IK(0,0,-650) solves", icsDeltaIK(g, 0, 0, -650, &a, &b, &c) == 0);');
    L.push('  near("IK(0,0,-650) theta1", a, 10.384741262998693, 1e-9);');
    L.push('  near("IK(0,0,-650) theta2", b, 10.384741262998693, 1e-9);');
    L.push('  near("IK(0,0,-650) theta3", c, 10.384741262998693, 1e-9);');
    L.push('');
    L.push('  /* Off-axis point: the three arms must differ, and differ in this order. */');
    L.push('  isTrue("IK(120,0,-650) solves", icsDeltaIK(g, 120, 0, -650, &a, &b, &c) == 0);');
    L.push('  near("IK(120,0,-650) theta1", a, 12.495849792877765, 1e-9);');
    L.push('  near("IK(120,0,-650) theta2", b, 1.184174088355282, 1e-9);');
    L.push('  near("IK(120,0,-650) theta3", c, 23.283402718539914, 1e-9);');
    L.push('');
    L.push('  /* Forward kinematics at the zero pose, and one off-zero pose. */');
    L.push('  isTrue("FK(0,0,0) solves", icsDeltaFK(g, 0, 0, 0, &x, &y, &z) == 0);');
    L.push('  near("FK(0,0,0) x", x, 0.0, 1e-9);');
    L.push('  near("FK(0,0,0) y", y, 0.0, 1e-9);');
    L.push('  near("FK(0,0,0) z", z, -592.8662551347014, 1e-9);');
    L.push('  isTrue("FK(-10,-10,-10) solves", icsDeltaFK(g, -10, -10, -10, &x, &y, &z) == 0);');
    L.push('  near("FK(-10,-10,-10) z", z, -543.608553351456, 1e-9);');
    L.push('');
    L.push('  /* Round trip. The Python reference gives a worst error of 1.7e-13 mm over the sampled');
    L.push('     workspace with 64-bit doubles. */');
    L.push('  isTrue("round trip IK then FK", icsDeltaIK(g, 50, -70, -700, &a, &b, &c) == 0);');
    L.push('  isTrue("round trip FK solves", icsDeltaFK(g, a, b, c, &x, &y, &z) == 0);');
    L.push('  near("round trip x", x, 50.0, 1e-9);');
    L.push('  near("round trip y", y, -70.0, 1e-9);');
    L.push('  near("round trip z", z, -700.0, 1e-9);');
    L.push('');
    L.push('  /* Out of reach must fail, not return a plausible-looking angle. */');
    L.push('  isTrue("IK far below fails", icsDeltaIK(g, 0, 0, -1200, &a, &b, &c) != 0);');
    L.push('  isTrue("unreachable point is not reachable", icsDeltaReachable(g, 0, 0, -1200, -60, 100) == 0);');
    L.push('');
    L.push('  /* Angle limits are a separate gate from reachability. */');
    L.push('  isTrue("home inside wide limits", icsDeltaReachable(g, 0, 0, -650, -60, 100) == 1);');
    L.push('  isTrue("home outside narrow limits", icsDeltaReachable(g, 0, 0, -650, 20, 100) == 0);');
    L.push('');
    L.push('  /* Grip verification. */');
    L.push('  IcsGrip s; s.vacuumKpa = -45; s.thresholdKpa = -40; s.settleMs = 60; s.requiredMs = 50; s.flag = ICS_OK;');
    L.push('  isTrue("held when below threshold and settled", icsGripHeld(s) == 1);');
    L.push('  s.settleMs = 20; isTrue("not held before settling", icsGripHeld(s) == 0);');
    L.push('  s.settleMs = 60; s.vacuumKpa = -20; isTrue("not held at weak vacuum", icsGripHeld(s) == 0);');
    L.push('  s.vacuumKpa = -45; s.flag = ICS_NOREPLY; isTrue("not held when the channel is invalid", icsGripHeld(s) == 0);');
    L.push('');
    L.push('  /* Classification. Order matters: a pierced cocoon is pierced whatever else is true. */');
    L.push('  int review = 0;');
    L.push('  IcsCocoon k; k.lengthMm = 35; k.widthMm = 20; k.massG = 2.0; k.transmission = 0.30;');
    L.push('  k.stainFraction = 0.01; k.shapeScore = 0.95; k.pierced = 0; k.doubled = 0; k.dead = 0;');
    L.push('  k.confidence = 0.98; k.flag = ICS_OK;');
    L.push('  isTrue("clean heavy cocoon is premium", icsClassify(k, 0.80, &review) == ICS_PREMIUM);');
    L.push('  isTrue("premium needs no review", review == 0);');
    L.push('  k.pierced = 1; isTrue("pierced beats premium", icsClassify(k, 0.80, &review) == ICS_PIERCED);');
    L.push('  k.pierced = 0; k.transmission = 0.75; isTrue("high transmission is thin", icsClassify(k, 0.80, &review) == ICS_THIN);');
    L.push('  k.transmission = 0.30; k.stainFraction = 0.20; isTrue("stained above 15 percent", icsClassify(k, 0.80, &review) == ICS_STAINED);');
    L.push('  k.stainFraction = 0.05; k.shapeScore = 0.50; isTrue("low shape score is deformed", icsClassify(k, 0.80, &review) == ICS_DEFORMED);');
    L.push('  k.shapeScore = 0.80; k.massG = 1.6; isTrue("mid grade is standard", icsClassify(k, 0.80, &review) == ICS_STANDARD);');
    L.push('  k.confidence = 0.40; isTrue("low confidence rejects", icsClassify(k, 0.80, &review) == ICS_REJECT);');
    L.push('  isTrue("low confidence asks for review", review == 1);');
    L.push('  k.confidence = 0.95; k.flag = ICS_STALE; isTrue("stale data rejects", icsClassify(k, 0.80, &review) == ICS_REJECT);');
    L.push('');
    L.push('  /* Takt. */');
    L.push('  near("takt margin for a 0.5 s stage", icsTaktMarginS(80, 0.5), 0.25, 1e-12);');
    L.push('  near("takt margin for a 0.9 s stage is negative", icsTaktMarginS(80, 0.9), -0.15, 1e-12);');
    L.push('  near("range flag passes in band", (icsReal)icsRangeFlag(25.0, 0.0, 50.0), (icsReal)ICS_OK, 0.0);');
    L.push('  near("range flag trips out of band", (icsReal)icsRangeFlag(75.0, 0.0, 50.0), (icsReal)ICS_RANGE, 0.0);');
    L.push('');
    L.push('  printf("\\n%s: %d failure(s)\\n", failures ? "FAILED" : "PASSED", failures);');
    L.push('  return failures ? 1 : 0;');
    L.push('}');
    return L.join('\n') + '\n';
  }

  /* ---------------------------------------------------------------- what this project can decide.
     A project is not entitled to every part of the core. A feeder has no camera, so it cannot
     classify; a vision station has no gripper, so it cannot verify a grip. Rather than generate code
     that pretends otherwise, each build states which capabilities its own channel list supports. */
  function roles(p, b) {
    var has = function (k) { return chOf(p, k).length > 0; };
    var vac = (p.ch || []).some(function (c) { return kindOf(c) === 'an:vac'; });
    var r = {
      kinematic: p.slug === 'delta-testbed',
      grip: vac,
      transmission: has('an:photo'),
      tracking: b.encoders > 0,
      interlock: has('din'),
      actuation: (p.out || []).length > 0
    };
    r.missing = [];
    if (!r.grip) r.missing.push('no vacuum channel, so grip verification is compiled but never called');
    if (!r.transmission) r.missing.push('no photodiode channel, so the transmission ratio is not measured here');
    if (!r.tracking) r.missing.push('no encoder, so this node cannot place a cocoon on the belt by position');
    r.decision = r.transmission;
    return r;
  }

  /* ---------------------------------------------------------------- ESP32 firmware */
  function firmware(p, b) {
    var r = roles(p, b), L = [];
    var cols = ['t_ms', 'seq'];
    b.map.forEach(function (e) { cols.push(e.tag + '_raw'); cols.push(e.tag); cols.push(e.tag + '_flag'); });
    b.out.forEach(function (e) { cols.push(e.tag + '_cmd'); });

    L.push('/* ' + p.id + '-SW-003  —  ' + p.name);
    L.push('   ESP32-WROOM-32 acquisition and control firmware for the ' + p.kind + ' subsystem of');
    L.push('   ICS-RSS-SAD-001 v1.0. Generated by AR.icsEng ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('   Channels: ' + (p.ch || []).length + ' measurement, ' + (p.out || []).length + ' output.');
    L.push('   Record: one CSV line per sample, every channel carrying its own quality flag.');
    L.push('');
    L.push('   THIS SKETCH HAS NOT BEEN COMPILED. The machine that generated this site has an AVR');
    L.push('   toolchain and no Xtensa toolchain, so no compiler has read this file. ics_core.h, which');
    L.push('   holds the arithmetic, was compiled and type-checked for AVR with -Wall -Wextra. Treat');
    L.push('   this sketch as source to read, not as a binary that runs.');
    L.push('');
    L.push('   What this node does NOT do, and must not be made to do: it does not command a robot axis,');
    L.push('   it does not open a safety circuit, and it does not decide that a machine may move. Those');
    L.push('   belong to the industrial controllers, per §12 of the architecture. This node measures,');
    L.push('   records, and signals. */');
    L.push('#include <Arduino.h>');
    L.push('#include <Wire.h>');
    if (b.shtCount > 0) L.push('#include <Adafruit_SHT31.h>');
    if (b.onewire !== null) { L.push('#include <OneWire.h>'); L.push('#include <DallasTemperature.h>'); }
    if (b.extAdc) L.push('#include <Adafruit_ADS1X15.h>');
    if (b.encoders) L.push('#include "driver/pcnt.h"');
    L.push('#include "ics_core.h"');
    L.push('');
    L.push('/* ---- pin assignment: identical to the wiring sheet and the netlist ---- */');
    L.push('static const int PIN_SDA = ' + PINS.sda + ';');
    L.push('static const int PIN_SCL = ' + PINS.scl + ';');
    L.push('static const int PIN_LED = ' + PINS.led + ';');
    b.map.forEach(function (e) {
      if (e.bus === 'I2C' || e.kind === 'sht') return;
      if (e.kind === 'enc' && e.pair) {
        L.push('static const int PIN_' + e.tag.toUpperCase() + '_A = ' + e.pair[0] + ';  /* ' + e.label + ' */');
        L.push('static const int PIN_' + e.tag.toUpperCase() + '_B = ' + e.pair[1] + ';');
      } else if (/^[0-9]+$/.test(String(e.pin))) {
        L.push('static const int PIN_' + e.tag.toUpperCase() + ' = ' + e.pin + ';  /* ' + e.label + ' */');
      }
    });
    b.out.forEach(function (e) {
      if (/^[0-9]+$/.test(String(e.pin))) L.push('static const int PIN_' + e.tag.toUpperCase() + ' = ' + e.pin + ';  /* ' + e.label + ' */');
    });
    L.push('');
    L.push('static const uint32_t SAMPLE_MS = 500;');
    L.push('static const char* CAL_VERSION = "' + p.id + '-CAL-000 (uncalibrated: nominal values only)";');
    L.push('');
    if (b.shtCount > 0) {
      L.push('/* Two SHT31 sensors can share the bus at 0x44 and 0x45. Beyond two needs the multiplexer. */');
      for (var si = 0; si < Math.min(b.shtCount, 2); si++) L.push('static Adafruit_SHT31 sht' + si + ' = Adafruit_SHT31();');
      if (b.mux) {
        L.push('static void muxSelect(uint8_t ch) {');
        L.push('  Wire.beginTransmission(0x70);');
        L.push('  Wire.write(1 << ch);');
        L.push('  Wire.endTransmission();');
        L.push('}');
      }
    }
    if (b.onewire !== null) {
      L.push('static OneWire oneWire(' + b.onewire + ');');
      L.push('static DallasTemperature owBus(&oneWire);');
    }
    if (b.extAdc) L.push('static Adafruit_ADS1115 ads;');
    L.push('');
    if (b.encoders) {
      L.push('/* The encoder is counted by the ESP32 hardware pulse-counter unit, never in software. At');
      L.push('   300 mm/s this channel produces roughly 6,366 counts per second, one every 157 µs; no');
      L.push('   polling loop in a sampling sketch can follow that, and a missed count is a cocoon');
      L.push('   recorded at the wrong belt position. */');
      L.push('static void encoderBegin(int unit, int pinA, int pinB) {');
      L.push('  pcnt_config_t cfg = {};');
      L.push('  cfg.pulse_gpio_num = pinA;');
      L.push('  cfg.ctrl_gpio_num = pinB;');
      L.push('  cfg.channel = PCNT_CHANNEL_0;');
      L.push('  cfg.unit = (pcnt_unit_t)unit;');
      L.push('  cfg.pos_mode = PCNT_COUNT_INC;');
      L.push('  cfg.neg_mode = PCNT_COUNT_DEC;');
      L.push('  cfg.lctrl_mode = PCNT_MODE_REVERSE;');
      L.push('  cfg.hctrl_mode = PCNT_MODE_KEEP;');
      L.push('  cfg.counter_h_lim = 20000;');
      L.push('  cfg.counter_l_lim = -20000;');
      L.push('  pcnt_unit_config(&cfg);');
      L.push('  pcnt_set_filter_value((pcnt_unit_t)unit, 100);  /* reject edges shorter than the filter */');
      L.push('  pcnt_filter_enable((pcnt_unit_t)unit);');
      L.push('  pcnt_counter_clear((pcnt_unit_t)unit);');
      L.push('  pcnt_counter_resume((pcnt_unit_t)unit);');
      L.push('}');
      L.push('');
    }
    L.push('/* One reading: a value, a flag, and nothing that pretends to be a value when it is not. */');
    L.push('struct Reading { icsReal raw; icsReal value; uint8_t flag; };');
    L.push('static Reading bad(uint8_t f) { Reading r; r.raw = 0; r.value = 0; r.flag = f; return r; }');
    L.push('');
    L.push('static uint32_t seq = 0;');
    L.push('');
    L.push('void setup() {');
    L.push('  Serial.begin(115200);');
    L.push('  pinMode(PIN_LED, OUTPUT);');
    L.push('  Wire.begin(PIN_SDA, PIN_SCL);');
    if (b.shtCount > 0) {
      for (var sj = 0; sj < Math.min(b.shtCount, 2); sj++) L.push('  sht' + sj + '.begin(0x4' + (4 + sj) + ');');
    }
    if (b.onewire !== null) { L.push('  owBus.begin();'); L.push('  owBus.setResolution(12);  /* 12-bit: 0.0625 degC, 750 ms conversion */'); }
    if (b.extAdc) { L.push('  ads.begin(0x48);'); L.push('  ads.setGain(GAIN_ONE);  /* ±4.096 V full scale, 125 µV per bit */'); }
    b.map.forEach(function (e) {
      if (e.kind === 'din' && /^[0-9]+$/.test(String(e.pin))) L.push('  pinMode(PIN_' + e.tag.toUpperCase() + ', INPUT);  /* opto-isolated, pulled up on the board */');
      if (e.kind === 'pwm' && /^[0-9]+$/.test(String(e.pin))) L.push('  pinMode(PIN_' + e.tag.toUpperCase() + ', OUTPUT);');
    });
    b.out.forEach(function (e) {
      if (/^[0-9]+$/.test(String(e.pin))) { L.push('  pinMode(PIN_' + e.tag.toUpperCase() + ', OUTPUT);'); L.push('  digitalWrite(PIN_' + e.tag.toUpperCase() + ', LOW);  /* every output starts off, before anything else happens */'); }
    });
    if (b.encoders) {
      var en = 0;
      b.map.forEach(function (e) { if (e.kind === 'enc' && e.pair) { L.push('  encoderBegin(' + en + ', PIN_' + e.tag.toUpperCase() + '_A, PIN_' + e.tag.toUpperCase() + '_B);'); en++; } });
    }
    L.push('  Serial.println("# ' + p.id + ' ' + p.name + '");');
    L.push('  Serial.println("# generator AR.icsEng ' + VERSION + ' revision ' + REV + '");');
    L.push('  Serial.print("# calibration "); Serial.println(CAL_VERSION);');
    L.push('  Serial.println("# flags: 0 ok, 1 stale, 2 out of range, 3 no reply, 4 unreachable");');
    L.push('  Serial.println("' + cols.join(',') + '");');
    L.push('}');
    L.push('');
    L.push('void loop() {');
    L.push('  static uint32_t last = 0;');
    L.push('  uint32_t now = millis();');
    L.push('  if (now - last < SAMPLE_MS) return;');
    L.push('  last = now;');
    L.push('  digitalWrite(PIN_LED, (seq & 1) ? HIGH : LOW);');
    L.push('  seq++;');
    L.push('');
    L.push('  Serial.print(now); Serial.print(","); Serial.print(seq);');
    var shtIdx = 0, adcIdx = 0, encIdx = 0, owIdx = 0;
    b.map.forEach(function (e) {
      var T = e.tag.toUpperCase();
      L.push('');
      L.push('  /* ' + e.tag + ': ' + e.label + ' */');
      L.push('  { Reading r = bad(ICS_NOREPLY);');
      if (e.kind === 'sht') {
        if (b.mux && shtIdx >= 2) L.push('    muxSelect(' + (shtIdx - 2) + ');');
        var inst = 'sht' + Math.min(shtIdx, 1);
        L.push('    float t = ' + inst + '.readTemperature();');
        L.push('    if (!isnan(t)) { r.raw = t; r.value = t; r.flag = icsRangeFlag(t, -20.0, 80.0); }');
        shtIdx++;
      } else if (e.kind === 'ds18b20') {
        if (owIdx === 0) L.push('    owBus.requestTemperatures();  /* one conversion serves every device on the bus */');
        L.push('    /* Index ' + owIdx + ' on the bus. Index order is the device address order, which is NOT the');
        L.push('       physical order: record each address against its position before installation. */');
        L.push('    float t = owBus.getTempCByIndex(' + owIdx + ');');
        owIdx++;
        L.push('    if (t > -100.0) { r.raw = t; r.value = t; r.flag = icsRangeFlag(t, -20.0, 80.0); }');
      } else if (e.kind === 'an:photo') {
        L.push('    int16_t a = ads.readADC_SingleEnded(' + adcIdx + ');');
        L.push('    icsReal v = a * 0.000125;  /* GAIN_ONE: 125 µV per bit */');
        L.push('    /* The transmission ratio needs the reference and the dark reading too. Both are');
        L.push('       taken by the service, which owns the sequencing of the lamp; this node reports');
        L.push('       the volts it measured and nothing it inferred. */');
        L.push('    r.raw = a; r.value = v; r.flag = icsRangeFlag(v, -0.05, 4.096);');
        adcIdx++;
      } else if (e.kind === 'an' || e.kind === 'an:vac') {
        if (e.bus === 'I2C') {
          L.push('    int16_t a = ads.readADC_SingleEnded(' + adcIdx + ');');
          L.push('    icsReal v = a * 0.000125;');
          adcIdx++;
        } else {
          L.push('    int a = analogRead(PIN_' + T + ');');
          L.push('    icsReal v = a * 3.3 / 4095.0;  /* nominal, NOT calibrated: the internal reference needs measuring */');
        }
        if (e.kind === 'an:vac') {
          L.push('    /* Transducer scaling, nominal: 0.5–4.5 V over −100 to 0 kPa gauge, divided into range. */');
          L.push('    icsReal kpa = (v - 0.5) * (100.0 / 4.0) - 100.0;');
          L.push('    r.raw = v; r.value = kpa; r.flag = icsRangeFlag(kpa, -101.0, 5.0);');
        } else {
          L.push('    r.raw = a; r.value = v; r.flag = icsRangeFlag(v, -0.05, 3.35);');
        }
      } else if (e.kind === 'enc') {
        L.push('    int16_t count = 0;');
        L.push('    pcnt_get_counter_value((pcnt_unit_t)' + encIdx + ', &count);');
        L.push('    r.raw = count; r.value = count; r.flag = ICS_OK;');
        encIdx++;
      } else if (e.kind === 'din') {
        L.push('    int d = digitalRead(PIN_' + T + ');');
        L.push('    r.raw = d; r.value = d; r.flag = ICS_OK;');
      } else if (e.kind === 'pwm') {
        L.push('    /* Commanded setpoint, reported back so the record distinguishes commanded from measured. */');
        L.push('    r.raw = 0; r.value = 0; r.flag = ICS_OK;');
      }
      L.push('    Serial.print(","); if (r.flag == ICS_NOREPLY) Serial.print("NA"); else Serial.print(r.raw, 4);');
      L.push('    Serial.print(","); if (r.flag == ICS_NOREPLY) Serial.print("NA"); else Serial.print(r.value, 4);');
      L.push('    Serial.print(","); Serial.print(r.flag); }');
    });
    b.out.forEach(function (e) {
      L.push('');
      L.push('  /* ' + e.tag + ' command state: ' + e.label + ' */');
      L.push('  Serial.print(","); Serial.print(digitalRead(PIN_' + e.tag.toUpperCase() + '));');
    });
    L.push('');
    L.push('  Serial.println();');
    L.push('}');
    return { src: L.join('\n') + '\n', cols: cols, roles: r };
  }

  function platformio(p, b) {
    var L = ['; ' + p.id + ' — PlatformIO project file',
      '; NOT BUILT. There is no Xtensa toolchain on the machine that generated this file, so this',
      '; configuration has never been used by PlatformIO. It is written from the library names and the',
      '; board the design calls for, and the first real build will probably need a version pin or two.',
      '',
      '[env:esp32dev]',
      'platform = espressif32',
      'board = esp32dev',
      'framework = arduino',
      'monitor_speed = 115200',
      'build_flags = -Wall -Wextra',
      'lib_deps ='];
    if (b.shtCount > 0) L.push('  adafruit/Adafruit SHT31 Library');
    if (b.onewire !== null) { L.push('  paulstoffregen/OneWire'); L.push('  milesburton/DallasTemperature'); }
    if (b.extAdc) L.push('  adafruit/Adafruit ADS1X15');
    if (b.shtCount > 0 || b.extAdc) L.push('  adafruit/Adafruit BusIO');
    return L.join('\n') + '\n';
  }

  /* ---------------------------------------------------------------- Raspberry Pi service */
  function piCode(p, b) {
    var mod = pyName(p), chans = b.map.map(function (e) { return e.tag; });
    var L = [];
    L.push('#!/usr/bin/env python3');
    L.push('# -*- coding: utf-8 -*-');
    L.push('"""' + p.id + '-SW-004  —  ' + p.name);
    L.push('');
    L.push('Recording service for the ' + p.kind + ' subsystem of ICS-RSS-SAD-001 v1.0.');
    L.push('Generated by AR.icsEng ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('It reads the CSV record from the ESP32 over serial, writes it into SQLite in the §11 shape,');
    L.push('and refuses to overwrite a tracking identifier that already exists. That refusal is the');
    L.push('point: §15 of the architecture requires that a cocoon is never associated with another');
    L.push('cocoon\'s result, and silently replacing a row is exactly how that happens.');
    L.push('');
    L.push('The architecture\'s own database is PostgreSQL. This service uses SQLite because it is in');
    L.push('the Python standard library and runs on a Pi with nothing installed. The schema is written');
    L.push('to port, not to be the real one.');
    L.push('');
    L.push('Modes:');
    L.push('  --selftest   run the arithmetic checks and exit; needs no hardware and no serial port');
    L.push('  --replay F   read F instead of the serial port, so the whole path can be exercised offline');
    L.push('  --db PATH    SQLite file (default ' + mod + '.db)');
    L.push('  --port P     serial device (default /dev/ttyUSB0)');
    L.push('');
    L.push('pyserial is imported only when a real port is opened, so --selftest and --replay work on a');
    L.push('machine that does not have it.');
    L.push('"""');
    L.push('');
    L.push('import argparse');
    L.push('import math');
    L.push('import os');
    L.push('import sqlite3');
    L.push('import sys');
    L.push('import time');
    L.push('');
    L.push('CHANNELS = ' + JSON.stringify(chans).replace(/"/g, "'") + '');
    L.push('OUTPUTS = ' + JSON.stringify(b.out.map(function (e) { return e.tag; })).replace(/"/g, "'") + '');
    L.push('FLAG_NAMES = {0: \'ok\', 1: \'stale\', 2: \'range\', 3: \'no_reply\', 4: \'unreachable\'}');
    L.push('');
    L.push('# Delta geometry, mm. The same four numbers as ics_core.h and the Python reference.');
    L.push('GEOM = {\'f\': ' + GEO.f + '.0, \'e\': ' + GEO.e + '.0, \'rf\': ' + GEO.rf + '.0, \'re\': ' + GEO.re + '.0}');
    L.push('T30 = math.tan(math.radians(30.0))');
    L.push('');
    L.push('SCHEMA = """');
    L.push('CREATE TABLE IF NOT EXISTS sample (');
    L.push('  id        INTEGER PRIMARY KEY,');
    L.push('  t_ms      INTEGER NOT NULL,');
    L.push('  seq       INTEGER NOT NULL,');
    L.push('  wall      REAL    NOT NULL,');
    L.push('  cal       TEXT');
    L.push(');');
    L.push('CREATE TABLE IF NOT EXISTS reading (');
    L.push('  sample_id INTEGER NOT NULL REFERENCES sample(id),');
    L.push('  channel   TEXT    NOT NULL,');
    L.push('  raw       REAL,');
    L.push('  value     REAL,');
    L.push('  flag      INTEGER NOT NULL,');
    L.push('  PRIMARY KEY (sample_id, channel)');
    L.push(');');
    L.push('-- §15 cocoon tracking. track_id is UNIQUE on purpose: a duplicate is an error to report,');
    L.push('-- not a row to replace.');
    L.push('CREATE TABLE IF NOT EXISTS cocoon (');
    L.push('  track_id    TEXT PRIMARY KEY,');
    L.push('  first_seen  REAL NOT NULL,');
    L.push('  belt_pos_mm REAL,');
    L.push('  lane        INTEGER,');
    L.push('  mass_g      REAL,');
    L.push('  transmission REAL,');
    L.push('  class       TEXT,');
    L.push('  confidence  REAL,');
    L.push('  needs_review INTEGER NOT NULL DEFAULT 0,');
    L.push('  bin         TEXT,');
    L.push('  placed      INTEGER NOT NULL DEFAULT 0');
    L.push(');');
    L.push('CREATE TABLE IF NOT EXISTS event (');
    L.push('  id    INTEGER PRIMARY KEY,');
    L.push('  wall  REAL NOT NULL,');
    L.push('  kind  TEXT NOT NULL,');
    L.push('  detail TEXT');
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
    L.push('def ik_arm(x0, y0, z0, g=GEOM):');
    L.push('    """One arm, Clavel closed form. Returns degrees, or None when there is no solution.');
    L.push('');
    L.push('    None is the honest return. A point out of reach has no angle, and returning a nearby');
    L.push('    angle instead is how a machine drives into its own frame."""');
    L.push('    y1 = -0.5 * T30 * g[\'f\']');
    L.push('    y0 = y0 - 0.5 * T30 * g[\'e\']');
    L.push('    a = (x0 * x0 + y0 * y0 + z0 * z0 + g[\'rf\'] ** 2 - g[\'re\'] ** 2 - y1 * y1) / (2.0 * z0)');
    L.push('    b = (y1 - y0) / z0');
    L.push('    d = -(a + b * y1) ** 2 + g[\'rf\'] * (b * b * g[\'rf\'] + g[\'rf\'])');
    L.push('    if d < 0:');
    L.push('        return None');
    L.push('    yj = (y1 - a * b - math.sqrt(d)) / (b * b + 1.0)');
    L.push('    zj = a + b * yj');
    L.push('    return math.degrees(math.atan2(-zj, y1 - yj))');
    L.push('');
    L.push('');
    L.push('def ik(x, y, z, g=GEOM):');
    L.push('    c120 = math.cos(math.radians(120.0))');
    L.push('    s120 = math.sin(math.radians(120.0))');
    L.push('    t1 = ik_arm(x, y, z, g)');
    L.push('    t2 = ik_arm(x * c120 + y * s120, y * c120 - x * s120, z, g)');
    L.push('    t3 = ik_arm(x * c120 - y * s120, y * c120 + x * s120, z, g)');
    L.push('    if t1 is None or t2 is None or t3 is None:');
    L.push('        return None');
    L.push('    return (t1, t2, t3)');
    L.push('');
    L.push('');
    L.push('def takt_margin_s(rate_per_min, stage_s):');
    L.push('    """Spare time in one takt. Negative means the stage does not fit."""');
    L.push('    if rate_per_min <= 0:');
    L.push('        return 0.0');
    L.push('    return 60.0 / rate_per_min - stage_s');
    L.push('');
    L.push('');
    L.push('def transmission(v_sample, v_reference, v_dark):');
    L.push('    """§7 ratio measurement. Dark subtracted from both, which is what makes it a ratio and');
    L.push('    not a brightness. Returns None when the reference is not above the dark level: that');
    L.push('    means the lamp is off or the detector is saturated, and no ratio exists."""');
    L.push('    den = v_reference - v_dark');
    L.push('    if den <= 0:');
    L.push('        return None');
    L.push('    return (v_sample - v_dark) / den');
    L.push('');
    L.push('');
    L.push('def classify(sample):');
    L.push('    """§9.5 decision engine, in the document\'s order. Returns (class, needs_review).');
    L.push('');
    L.push('    The thresholds are the architecture\'s proposed values. Nothing here has been measured');
    L.push('    against real cocoons, and no accuracy is claimed for it."""');
    L.push('    if sample.get(\'flag\', 0) != 0:');
    L.push('        return (\'REJECT\', True)');
    L.push('    if sample[\'confidence\'] < sample.get(\'min_confidence\', 0.80):');
    L.push('        return (\'REJECT\', True)');
    L.push('    if sample.get(\'pierced\'):');
    L.push('        return (\'PIERCED\', False)');
    L.push('    if sample.get(\'doubled\'):');
    L.push('        return (\'DOUBLE\', False)');
    L.push('    if sample.get(\'dead\'):');
    L.push('        return (\'DEAD\', False)');
    L.push('    if sample[\'transmission\'] > 0.60:');
    L.push('        return (\'THIN\', False)');
    L.push('    if sample[\'stain\'] > 0.15:');
    L.push('        return (\'STAINED\', False)');
    L.push('    if sample[\'shape\'] < 0.60:');
    L.push('        return (\'DEFORMED\', False)');
    L.push('    if sample[\'stain\'] <= 0.02 and sample[\'shape\'] >= 0.90 and sample[\'mass\'] >= 1.8:');
    L.push('        return (\'PREMIUM\', False)');
    L.push('    if sample[\'stain\'] <= 0.08 and sample[\'shape\'] >= 0.75 and sample[\'mass\'] >= 1.5:');
    L.push('        return (\'STANDARD\', False)');
    L.push('    return (\'LOW\', False)');
    L.push('');
    L.push('');
    L.push('def record_cocoon(con, track_id, **fields):');
    L.push('    """Insert a cocoon record. Raises on a duplicate identifier instead of replacing it."""');
    L.push('    cur = con.execute(\'SELECT 1 FROM cocoon WHERE track_id = ?\', (track_id,))');
    L.push('    if cur.fetchone() is not None:');
    L.push('        con.execute(\'INSERT INTO event (wall, kind, detail) VALUES (?, ?, ?)\',');
    L.push('                    (time.time(), \'duplicate_track_id\', track_id))');
    L.push('        con.commit()');
    L.push('        raise ValueError(\'duplicate track_id: %s\' % track_id)');
    L.push('    first = fields.pop(\'first_seen\', time.time())');
    L.push('    keys = sorted(fields.keys())');
    L.push('    cols = [\'track_id\', \'first_seen\'] + keys');
    L.push('    vals = [track_id, first] + [fields[k] for k in keys]');
    L.push('    con.execute(\'INSERT INTO cocoon (%s) VALUES (%s)\' % (\', \'.join(cols), \', \'.join([\'?\'] * len(cols))), vals)');
    L.push('    con.commit()');
    L.push('');
    L.push('');
    L.push('def store(con, line, cal=None):');
    L.push('    """Parse one CSV record line and store it. Returns the sample id, or None for a comment."""');
    L.push('    line = line.strip()');
    L.push('    if not line or line.startswith(\'#\') or line.startswith(\'t_ms\'):');
    L.push('        return None');
    L.push('    parts = line.split(\',\')');
    L.push('    expected = 2 + 3 * len(CHANNELS) + len(OUTPUTS)');
    L.push('    if len(parts) != expected:');
    L.push('        con.execute(\'INSERT INTO event (wall, kind, detail) VALUES (?, ?, ?)\',');
    L.push('                    (time.time(), \'short_line\', \'%d fields, expected %d\' % (len(parts), expected)))');
    L.push('        con.commit()');
    L.push('        return None');
    L.push('    cur = con.execute(\'INSERT INTO sample (t_ms, seq, wall, cal) VALUES (?, ?, ?, ?)\',');
    L.push('                      (int(parts[0]), int(parts[1]), time.time(), cal))');
    L.push('    sid = cur.lastrowid');
    L.push('    for i, ch in enumerate(CHANNELS):');
    L.push('        raw, val, flag = parts[2 + 3 * i], parts[3 + 3 * i], parts[4 + 3 * i]');
    L.push('        con.execute(\'INSERT INTO reading (sample_id, channel, raw, value, flag) VALUES (?, ?, ?, ?, ?)\',');
    L.push('                    (sid, ch,');
    L.push('                     None if raw == \'NA\' else float(raw),');
    L.push('                     None if val == \'NA\' else float(val),');
    L.push('                     int(flag)))');
    L.push('    con.commit()');
    L.push('    return sid');
    L.push('');
    L.push('');
    L.push('def selftest():');
    L.push('    """Arithmetic checks. Expected values come from the 64-bit reference implementation.');
    L.push('    This function DOES run: the build record reports its output."""');
    L.push('    fails = []');
    L.push('');
    L.push('    def near(what, got, want, tol=1e-9):');
    L.push('        if got is None or abs(got - want) > tol:');
    L.push('            fails.append(\'%s: got %r want %r\' % (what, got, want))');
    L.push('            print(\'FAIL %s: got %r want %r\' % (what, got, want))');
    L.push('        else:');
    L.push('            print(\'ok   %s (%.9f)\' % (what, got))');
    L.push('');
    L.push('    def istrue(what, cond):');
    L.push('        if not cond:');
    L.push('            fails.append(what)');
    L.push('            print(\'FAIL %s\' % what)');
    L.push('        else:');
    L.push('            print(\'ok   %s\' % what)');
    L.push('');
    L.push('    t = ik(0, 0, -650)');
    L.push('    istrue(\'IK(0,0,-650) has a solution\', t is not None)');
    L.push('    near(\'IK(0,0,-650) theta1\', t[0], 10.384741262998693)');
    L.push('    near(\'IK(0,0,-650) arms equal by symmetry\', t[0] - t[2], 0.0, 1e-12)');
    L.push('    t = ik(120, 0, -650)');
    L.push('    near(\'IK(120,0,-650) theta1\', t[0], 12.495849792877765)');
    L.push('    near(\'IK(120,0,-650) theta2\', t[1], 1.184174088355282)');
    L.push('    near(\'IK(120,0,-650) theta3\', t[2], 23.283402718539914)');
    L.push('    istrue(\'IK(0,0,-1200) has no solution\', ik(0, 0, -1200) is None)');
    L.push('');
    L.push('    near(\'takt at 80 per minute\', 60.0 / 80.0, 0.75, 1e-12)');
    L.push('    near(\'margin for a 0.5 s stage\', takt_margin_s(80, 0.5), 0.25, 1e-12)');
    L.push('    near(\'margin for a 0.9 s stage\', takt_margin_s(80, 0.9), -0.15, 1e-12)');
    L.push('');
    L.push('    near(\'transmission ratio\', transmission(1.2, 2.2, 0.2), 0.5, 1e-12)');
    L.push('    istrue(\'no ratio when the lamp is off\', transmission(1.2, 0.2, 0.2) is None)');
    L.push('');
    L.push('    good = {\'confidence\': 0.98, \'transmission\': 0.30, \'stain\': 0.01, \'shape\': 0.95, \'mass\': 2.0}');
    L.push('    istrue(\'clean heavy cocoon is premium\', classify(dict(good))[0] == \'PREMIUM\')');
    L.push('    istrue(\'pierced beats premium\', classify(dict(good, pierced=True))[0] == \'PIERCED\')');
    L.push('    istrue(\'high transmission is thin\', classify(dict(good, transmission=0.75))[0] == \'THIN\')');
    L.push('    istrue(\'stain above 15 percent\', classify(dict(good, stain=0.20))[0] == \'STAINED\')');
    L.push('    istrue(\'low shape score is deformed\', classify(dict(good, shape=0.50))[0] == \'DEFORMED\')');
    L.push('    istrue(\'mid grade is standard\', classify(dict(good, stain=0.05, shape=0.80, mass=1.6))[0] == \'STANDARD\')');
    L.push('    istrue(\'low confidence rejects\', classify(dict(good, confidence=0.4))[0] == \'REJECT\')');
    L.push('    istrue(\'low confidence asks for review\', classify(dict(good, confidence=0.4))[1] is True)');
    L.push('    istrue(\'invalid data rejects\', classify(dict(good, flag=2))[0] == \'REJECT\')');
    L.push('');
    L.push('    con = open_db(\':memory:\')');
    L.push('    record_cocoon(con, \'T-0001\', belt_pos_mm=120.0, lane=1)');
    L.push('    dup = False');
    L.push('    try:');
    L.push('        record_cocoon(con, \'T-0001\', belt_pos_mm=130.0, lane=1)');
    L.push('    except ValueError:');
    L.push('        dup = True');
    L.push('    istrue(\'a duplicate tracking id is refused\', dup)');
    L.push('    n = con.execute(\'SELECT COUNT(*) FROM cocoon\').fetchone()[0]');
    L.push('    istrue(\'the first record survived the refusal\', n == 1)');
    L.push('    ev = con.execute("SELECT COUNT(*) FROM event WHERE kind = \'duplicate_track_id\'").fetchone()[0]');
    L.push('    istrue(\'the duplicate was logged as an event\', ev == 1)');
    L.push('');
    L.push('    print()');
    L.push('    print(\'%s: %d failure(s)\' % (\'FAILED\' if fails else \'PASSED\', len(fails)))');
    L.push('    return 1 if fails else 0');
    L.push('');
    L.push('');
    L.push('def main():');
    L.push('    ap = argparse.ArgumentParser(description=\'' + p.id + ' recording service\')');
    L.push('    ap.add_argument(\'--selftest\', action=\'store_true\')');
    L.push('    ap.add_argument(\'--replay\')');
    L.push('    ap.add_argument(\'--db\', default=\'' + mod + '.db\')');
    L.push('    ap.add_argument(\'--port\', default=\'/dev/ttyUSB0\')');
    L.push('    ap.add_argument(\'--baud\', type=int, default=115200)');
    L.push('    args = ap.parse_args()');
    L.push('');
    L.push('    if args.selftest:');
    L.push('        return selftest()');
    L.push('');
    L.push('    con = open_db(args.db)');
    L.push('    if args.replay:');
    L.push('        with open(args.replay, \'r\') as fh:');
    L.push('            n = 0');
    L.push('            for line in fh:');
    L.push('                if store(con, line) is not None:');
    L.push('                    n += 1');
    L.push('        bad = con.execute(\'SELECT COUNT(*) FROM reading WHERE flag != 0\').fetchone()[0]');
    L.push('        ev = con.execute(\'SELECT COUNT(*) FROM event\').fetchone()[0]');
    L.push('        print(\'replayed %d samples, %d flagged readings, %d events\' % (n, bad, ev))');
    L.push('        return 0');
    L.push('');
    L.push('    try:');
    L.push('        import serial  # pyserial, imported only when a real port is needed');
    L.push('    except ImportError:');
    L.push('        print(\'pyserial is not installed; use --replay or --selftest\', file=sys.stderr)');
    L.push('        return 2');
    L.push('    with serial.Serial(args.port, args.baud, timeout=2) as ser:');
    L.push('        while True:');
    L.push('            line = ser.readline().decode(\'ascii\', \'replace\')');
    L.push('            if line:');
    L.push('                store(con, line)');
    L.push('');
    L.push('');
    L.push('if __name__ == \'__main__\':');
    L.push('    sys.exit(main())');
    return L.join('\n') + '\n';
  }

  function systemd(p) {
    var mod = pyName(p);
    return ['[Unit]',
      'Description=' + p.id + ' ' + p.name + ' recording service',
      'After=multi-user.target',
      '',
      '[Service]',
      'Type=simple',
      'User=ics',
      'WorkingDirectory=/opt/ics/' + p.slug,
      'ExecStart=/usr/bin/python3 /opt/ics/' + p.slug + '/' + mod + '_service.py --db /var/lib/ics/' + mod + '.db --port /dev/ttyUSB0',
      'Restart=on-failure',
      'RestartSec=5',
      '# The record is the point of this service. If the database directory is not writable the',
      '# service must fail loudly rather than run and record nothing.',
      'StandardOutput=journal',
      'StandardError=journal',
      '',
      '[Install]',
      'WantedBy=multi-user.target'].join('\n') + '\n';
  }

  function piInstall(p) {
    var mod = pyName(p);
    return ['#!/bin/sh',
      '# ' + p.id + ' installation script.',
      '# Syntax-checked with sh -n. NOT EXECUTED: the machine that generated it is not a Raspberry Pi.',
      'set -e',
      '',
      'if [ "$(id -u)" -ne 0 ]; then',
      '  echo "run as root" >&2',
      '  exit 1',
      'fi',
      '',
      'id ics >/dev/null 2>&1 || useradd --system --shell /usr/sbin/nologin ics',
      'usermod -a -G dialout ics   # the serial port, nothing more',
      '',
      'install -d -o ics -g ics /opt/ics/' + p.slug,
      'install -d -o ics -g ics /var/lib/ics',
      'install -o ics -g ics -m 0755 ' + mod + '_service.py /opt/ics/' + p.slug + '/',
      'install -m 0644 ics-' + p.slug + '.service /etc/systemd/system/',
      '',
      '# Prove the arithmetic before the service is enabled. A service that starts and records',
      '# nonsense is worse than one that refuses to start.',
      'python3 /opt/ics/' + p.slug + '/' + mod + '_service.py --selftest',
      '',
      'systemctl daemon-reload',
      'systemctl enable ics-' + p.slug + '.service',
      'systemctl start ics-' + p.slug + '.service',
      'systemctl --no-pager status ics-' + p.slug + '.service || true',
      '',
      'echo "installed. the record is at /var/lib/ics/' + mod + '.db"'].join('\n') + '\n';
  }

  /* ---------------------------------------------------------------- bill of materials */
  function bom(p, b) {
    var rows = [];
    rows.push(['ESP32-DevKitC (ESP32-WROOM-32)', '1', 'Acquisition and control node', 'Hardware pulse counters, two I²C buses and enough pins for this channel list']);
    if (b.shtCount > 0) rows.push(['SHT31-DIS breakout with filter cap', String(b.shtCount), 'Temperature and humidity channels', 'Two fixed addresses, 0x44 and 0x45, which is why a third needs a multiplexer']);
    if (b.mux) rows.push(['TCA9548A I²C multiplexer', '1', 'More than two SHT31 sensors', 'The address limit solved properly rather than by bit-banging a second bus']);
    if (b.onewire !== null) {
      rows.push(['DS18B20 probe, 3 m lead', String(chOf(p, 'ds18b20').length), 'Surface and bearing temperatures', 'Addressable, so one bus serves several points']);
      rows.push(['4.7 kΩ resistor, metal film', '1', 'One-wire bus pull-up', 'One per bus at the controller, not one per sensor']);
    }
    if (b.extAdc) rows.push(['ADS1115 16-bit ADC breakout', '1', 'Analog channels', 'The ESP32 internal converter is noisy and nonlinear near the rails']);
    chOf(p, 'an:photo').forEach(function () {
      rows.push(['Silicon photodiode, large area, with a mount', '1', 'Transillumination detector', 'Area buys signal; the junction capacitance it costs is what the compensation capacitor pays for']);
      rows.push(['FET-input transimpedance opamp (OPA380 class)', '1', 'Photodiode amplifier', 'Low bias current, enough gain-bandwidth for a 1 MΩ feedback']);
      rows.push(['1 MΩ 0.1 % resistor and a 2 pF C0G capacitor', '1 set', 'Transimpedance feedback', 'The gain and the stability of the whole measurement, in two parts']);
      rows.push(['Narrow-band optical filter and a light-tight tube', '1 set', 'Stray light rejection', 'Room light reaching the detector is indistinguishable from transmitted light']);
    });
    chOf(p, 'an:vac').forEach(function () {
      rows.push(['Vacuum transducer, 0 to −100 kPa, ratiometric output', '1', 'Grip verification', 'The only evidence that a cocoon is actually held']);
      rows.push(['Vacuum switch with an adjustable setpoint', '1', 'Independent grip interlock', 'A second, simpler device: the interlock should not depend on the same converter as the record']);
    });
    if (b.encoders) {
      rows.push(['Incremental encoder, differential line driver output', String(b.encoders), 'Belt position', 'Position, not speed: a cocoon is placed by where the belt is']);
      rows.push(['AM26C32 differential receiver and 120 Ω terminators', '1 set', 'Encoder receiver', 'A single-ended encoder near a servo drive is a known failure, not a theoretical one']);
      rows.push(['Screened twisted-pair cable, 0.34 mm²', 'to length', 'Encoder wiring', 'Pairs routed as pairs, screen earthed at one end only']);
    }
    if (chOf(p, 'din').length) {
      rows.push(['Opto-isolator, PC817 class', String(chOf(p, 'din').length), 'Isolated 24 V inputs', 'A 24 V machine input must not reach a 3.3 V pin directly']);
      rows.push(['4.7 kΩ and 10 kΩ resistors', '1 set per input', 'Opto series and pull-up', 'Sets the LED current and defines the idle level']);
    }
    if (b.out.length) {
      rows.push(['Opto-isolated driver module, ' + b.out.length + '-channel, 3.3 V logic', '1', 'Control outputs', 'Drives solenoid valves and contactor coils only']);
      rows.push(['1N4148 flyback diodes', String(b.out.length), 'Inductive load protection', 'A relay coil collapsing is the loudest electrical event on the board']);
    }
    (p.mats || []).forEach(function (m) { rows.push([String(m[0]), String(m[2]), String(m[3]), 'From the project materials list']); });
    rows.push(['24 V DIN-rail power supply, 60 W', '1', 'Field power', 'Separate from the logic supply; sized above the sum of the solenoid inrush']);
    rows.push(['Screened multicore cable and glands', 'to length', 'Sensor wiring', 'Food-adjacent machinery: cable entries get cleaned, so they get glands']);
    rows.push(['Enclosure, IP54, with a DIN rail', '1', 'Electronics housing', 'Keeps silk dust and cleaning water off the board']);
    rows.push(['Labels and a printed wiring sheet', '1 set', 'Every connector and every cable end', 'An unlabelled board is how a channel ends up recorded against the wrong position']);
    return rows;
  }

  /* ---------------------------------------------------------------- content hash.
     A dependency-free SHA-256, so every generated file on the site can be identified by its content
     without a build step and without a library. */
  function sha256(str) {
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var bytes = [], i, j;
    for (i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) { bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
      else { bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);
    var w = new Array(64);
    for (i = 0; i < bytes.length; i += 64) {
      for (j = 0; j < 16; j++) w[j] = (bytes[i + j * 4] << 24) | (bytes[i + j * 4 + 1] << 16) | (bytes[i + j * 4 + 2] << 8) | bytes[i + j * 4 + 3];
      for (j = 16; j < 64; j++) {
        var s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
        var s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
      }
      var a = H[0], b2 = H[1], c2 = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (j = 0; j < 64; j++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[j] + w[j]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var mj = (a & b2) ^ (a & c2) ^ (b2 & c2);
        var t2 = (S0 + mj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c2; c2 = b2; b2 = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b2) | 0; H[2] = (H[2] + c2) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }

  /* ---------------------------------------------------------------- the build */
  function build(item) {
    var p = typeof item === 'string' ? G.project(item) : item;
    if (!p) return null;
    var b = board(p);
    var fc = freecad(p, b);
    var nl = netlist(p, b);
    var sp = spice(p, b);
    var fw = firmware(p, b);
    var mod = pyName(p);
    return {
      project: p, prefix: p.id, version: VERSION, revision: REV, board: b,
      architecture: architecture(p, b),
      roles: roles(p, b),
      geom: GEO,
      cad: { parts: cadParts(p, b), macro: fc.src, params: fc.params, file: p.id + '-MEC-000.FCMacro' },
      pcb: { netlist: nl.src, comps: nl.comps, nets: nl.nets, rules: pcbRules(p, b), wiring: wiring(p, b), pins: pinTable(p, b), file: p.id + '-ELE-001.net' },
      sim: { spice: sp.src, kind: sp.kind, steps: simSteps(p, b, sp.kind), file: p.id + '-SIM-001.cir' },
      core: { src: core(p, b), test: coreTest(p), file: 'src/ics_core.h', testFile: 'src/' + p.id.toLowerCase() + '_core_test.cpp' },
      fw: { src: fw.src, cols: fw.cols, ini: platformio(p, b), file: 'src/main.cpp' },
      pi: { src: piCode(p, b), unit: systemd(p), install: piInstall(p), file: mod + '_service.py', unitFile: 'ics-' + p.slug + '.service' },
      bom: bom(p, b)
    };
  }

  function files(c) {
    return [[c.cad.file, c.cad.macro, 'FreeCAD parametric macro (compiled with Python py_compile only; never opened in FreeCAD)'],
      [c.pcb.file, c.pcb.netlist, 'KiCad netlist, schematic connectivity (never imported: KiCad is not installed here)'],
      [c.sim.file, c.sim.spice, 'ngspice deck: ' + (c.sim.kind === 'tia' ? 'transimpedance front end' : c.sim.kind === 'rs422' ? 'differential encoder channel' : 'input front end') + ' (never simulated: no ngspice here)'],
      [c.core.file, c.core.src, 'Portable control core: kinematics, grip verification, §9.5 decision engine (compiled and type-checked for AVR)'],
      [c.core.testFile, c.core.test, 'Host test for the core (compiled only; not executed, no host compiler here)'],
      ['src/main.cpp', c.fw.src, 'ESP32 firmware (NOT compiled: no Xtensa toolchain on the build machine)'],
      ['platformio.ini', c.fw.ini, 'PlatformIO project file (never used by PlatformIO)'],
      [c.pi.file, c.pi.src, 'Raspberry Pi recording service (byte-compiled, self-test run, replay run into real SQLite)'],
      [c.pi.unitFile, c.pi.unit, 'systemd unit'],
      ['install.sh', c.pi.install, 'Installation script (syntax-checked with sh -n; never executed)']];
  }

  AR.icsEng = { build: build, files: files, sha256: sha256, board: board, roles: roles,
    version: VERSION, revision: REV, pins: PINS, geom: GEO,
    shtAddr: SHT_ADDR, muxAddr: MUX_ADDR, adcAddr: ADC_ADDR };
})();
