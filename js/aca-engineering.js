/* AgroRobot Academy — AgriMaker Academy engineering generator.
   For every record in AR.aca.equipment it builds the engineering files ACA-TMP-001 §4 asks for:
   signal architecture, CAD (part plan and a parametric FreeCAD macro), electronics (KiCad netlist,
   wiring table, pin assignment, layout rules), simulation (Proteus steps and a runnable ngspice
   netlist), Arduino firmware and Raspberry Pi software — all from the item's own channel list, so the
   firmware, the netlist, the wiring table and the bill of materials cannot describe different designs.
   Nothing here has been built. Firmware is compile-checked and Python syntax-checked only; the recorded
   results are in js/data-aca-builds.js.
   Exposes AR.acaEng = { build(item), files(c), sha256, pins, version, revision }. No DOM code. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var A = AR.aca;
  if (!A) return;
  var VERSION = '1.0.0', REV = '0.1.0';

  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function prefix(e) { return e.id; }
  function pyName(e) { return e.id.toLowerCase().replace(/-/g, '_'); }
  function kindOf(c) { return c[2]; }
  function baseKind(c) { return String(c[2]).split(':')[0]; }
  function chOf(e, kind) { return e.ch.filter(function (c) { return kindOf(c) === kind; }); }
  function chBase(e, kind) { return e.ch.filter(function (c) { return baseKind(c) === kind; }); }

  /* ---------------------------------------------------------------- pin and address map.
     One fixed allocation per board type. The firmware, the netlist and the wiring table all read it,
     so a pin can never be documented in one place and used in another. */
  var PINS = {
    unoAnalog: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5'],          // A4/A5 are SDA/SCL on an Uno: not used when an ADS1115 is fitted
    megaAnalog: ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7'],
    onewire: 4,
    unoPulse: [2, 3],
    megaPulse: [2, 3, 18, 19],
    hx: [[5, 6], [7, 8]],                                      // [DT, SCK]
    us: [[9, 10], [11, 12]],                                   // [TRIG, ECHO]
    unoDin: [7, 8, 11, 12],
    megaDin: [22, 23, 24, 25, 26, 27],
    unoDout: [5, 6, 9],
    megaDout: [30, 31, 32, 33, 34, 35],
    led: 13,
    sdaUno: 'A4 (SDA)', sclUno: 'A5 (SCL)',
    sdaMega: '20 (SDA)', sclMega: '21 (SCL)'
  };
  var ADS_ADDR = ['0x48', '0x49'];           // ADDR to GND, ADDR to VDD
  var SERIALS = ['Serial1', 'Serial2', 'Serial3'];

  /* Decide the board and hand every channel its pin, address or port. */
  function board(e) {
    var ads = chOf(e, 'ads'), an = chOf(e, 'an'), ow = chOf(e, 'ow'), pulse = chOf(e, 'pulse'),
      hx = chOf(e, 'hx'), us = chOf(e, 'us'), din = chOf(e, 'din'), dout = chOf(e, 'dout'),
      uart = chBase(e, 'uart'), pi = chOf(e, 'pi');
    var needMega = uart.length > 0 || an.length > 4 || din.length > 4 || dout.length > 3 || pulse.length > 2 || e.ch.length > 9;
    var mcu = needMega ? 'Arduino Mega 2560 Rev3' : 'Arduino Uno Rev3';
    var mega = needMega;
    var anPins = mega ? PINS.megaAnalog : PINS.unoAnalog.slice(0, ads.length ? 4 : 6);
    var map = [];

    ads.forEach(function (c, i) {
      map.push({ c: c, kind: 'ads', key: c[0], label: c[1], note: c[3], unit: 'V',
        addr: ADS_ADDR[Math.floor(i / 4)], mux: i % 4, at: 'ADS1115 ' + ADS_ADDR[Math.floor(i / 4)] + ' AIN' + (i % 4) });
    });
    an.forEach(function (c, i) {
      map.push({ c: c, kind: 'an', key: c[0], label: c[1], note: c[3], unit: 'V', pin: anPins[i % anPins.length], at: anPins[i % anPins.length] });
    });
    ow.forEach(function (c, i) {
      map.push({ c: c, kind: 'ow', key: c[0], label: c[1], note: c[3], unit: 'degC', index: i, pin: 'D' + PINS.onewire, at: 'D' + PINS.onewire + ' (1-Wire, probe ' + (i + 1) + ')' });
    });
    pulse.forEach(function (c, i) {
      var p = (mega ? PINS.megaPulse : PINS.unoPulse)[i % (mega ? 4 : 2)];
      map.push({ c: c, kind: 'pulse', key: c[0], label: c[1], note: c[3], unit: 'counts', pin: 'D' + p, at: 'D' + p + ' (interrupt)' });
    });
    hx.forEach(function (c, i) {
      var p = PINS.hx[i % 2];
      map.push({ c: c, kind: 'hx', key: c[0], label: c[1], note: c[3], unit: 'counts', pin: 'D' + p[0] + '/D' + p[1], dt: p[0], sck: p[1], at: 'HX711 on D' + p[0] + ' (DT) and D' + p[1] + ' (SCK)' });
    });
    us.forEach(function (c, i) {
      var p = PINS.us[i % 2];
      map.push({ c: c, kind: 'us', key: c[0], label: c[1], note: c[3], unit: 'mm', trig: p[0], echo: p[1], pin: 'D' + p[0] + '/D' + p[1], at: 'D' + p[0] + ' (TRIG), D' + p[1] + ' (ECHO)' });
    });
    uart.forEach(function (c, i) {
      var sub = String(c[2]).split(':')[1] || 'raw';
      map.push({ c: c, kind: 'uart', sub: sub, key: c[0], label: c[1], note: c[3],
        unit: sub === 'nmea' ? 'deg' : sub === 'ndir' ? 'ppm' : 'raw', port: SERIALS[i % 3], at: SERIALS[i % 3] + ' (' + (sub === 'nmea' ? '9600' : '9600') + ' baud)' });
    });
    din.forEach(function (c, i) {
      var p = (mega ? PINS.megaDin : PINS.unoDin)[i % (mega ? 6 : 4)];
      map.push({ c: c, kind: 'din', key: c[0], label: c[1], note: c[3], unit: 'state', pin: 'D' + p, at: 'D' + p + ' (input, pulled up)' });
    });
    dout.forEach(function (c, i) {
      var p = (mega ? PINS.megaDout : PINS.unoDout)[i % (mega ? 6 : 3)];
      map.push({ c: c, kind: 'dout', key: c[0], label: c[1], note: c[3], unit: 'state', pin: 'D' + p, at: 'D' + p + ' (output, through a driver)' });
    });
    pi.forEach(function (c) {
      map.push({ c: c, kind: 'pi', key: c[0], label: c[1], note: c[3], unit: 'image', at: 'Raspberry Pi (camera or USB device)' });
    });

    return {
      mcu: mcu, mega: mega, map: map,
      ads: map.filter(function (m) { return m.kind === 'ads'; }),
      an: map.filter(function (m) { return m.kind === 'an'; }),
      ow: map.filter(function (m) { return m.kind === 'ow'; }),
      pulse: map.filter(function (m) { return m.kind === 'pulse'; }),
      hx: map.filter(function (m) { return m.kind === 'hx'; }),
      us: map.filter(function (m) { return m.kind === 'us'; }),
      uart: map.filter(function (m) { return m.kind === 'uart'; }),
      din: map.filter(function (m) { return m.kind === 'din'; }),
      dout: map.filter(function (m) { return m.kind === 'dout'; }),
      pi: map.filter(function (m) { return m.kind === 'pi'; }),
      adsCount: Math.ceil(chOf(e, 'ads').length / 4),
      sda: mega ? PINS.sdaMega : PINS.sdaUno,
      scl: mega ? PINS.sclMega : PINS.sclUno,
      hasPi: pi.length > 0
    };
  }

  /* ---------------------------------------------------------------- 1. signal architecture */
  var KIND_VIA = {
    ads: 'signal conditioning', an: 'divider or amplifier', ow: '1-Wire bus (4.7 kΩ pull-up)',
    pulse: 'volt-free contact', hx: 'HX711 24-bit amplifier', us: 'trigger and echo',
    uart: 'serial frame', din: 'volt-free contact', dout: 'driver and flyback diode', pi: 'USB or camera ribbon'
  };
  function architecture(e) {
    var b = board(e), L = [], rows = [];
    b.map.forEach(function (m) { rows.push([m.label, KIND_VIA[m.kind] || 'direct', m.at]); });

    var w1 = 10, w2 = 10, w3 = 10;
    rows.forEach(function (r) { w1 = Math.max(w1, r[0].length); w2 = Math.max(w2, r[1].length); w3 = Math.max(w3, r[2].length); });
    function line(a, b2, c2) { return '  | ' + pad(a, w1) + ' | ' + pad(b2, w2) + ' | ' + pad(c2, w3) + ' |'; }
    function rule() { return '  +' + Array(w1 + 3).join('-') + '+' + Array(w2 + 3).join('-') + '+' + Array(w3 + 3).join('-') + '+'; }

    L.push(e.id + ' ' + e.title + ' — signal architecture (rev ' + REV + ', generated)');
    L.push('');
    L.push(rule());
    L.push(line('WHAT IS MEASURED', 'THROUGH', 'ARRIVES AT'));
    L.push(rule());
    rows.forEach(function (r) { L.push(line(r[0], r[1], r[2])); });
    L.push(rule());
    L.push('');
    L.push('  ' + b.mcu + '  --USB serial, 115200 baud-->  Raspberry Pi' + (b.hasPi ? ' (also the camera host)' : ''));
    L.push('');
    L.push('  The Raspberry Pi keeps every sample twice and serves it on the local network:');
    L.push('    - one CSV file per day, appended and flushed after every line');
    L.push('    - a SQLite database holding the full measurement object (ICD §6):');
    L.push('      raw value, processed value, unit, calibration version, quality status and source');
    L.push('    - a page and a JSON endpoint on the local network. No internet is used.');
    L.push('');
    L.push('  Power:   5 V over USB from the Pi for the logic.' + (b.dout.length ? ' Switched loads have their own supply.' : ''));
    L.push('  Grounds: one star point at the logger; every sensor ground returns there.');
    L.push('  Missing or implausible readings are written as NA and marked, never replaced by a guess.');
    if (/mains|oven|heater|heat/.test(JSON.stringify(e.ch)) || e.arch === 'mech') {
      L.push('  Safety:  mains heating is switched through its own contactor with an independent');
      L.push('           over-temperature cut-out in series. This logger is not the protection.');
    }
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- 2. CAD */
  function cadParts(e) {
    var b = board(e), P = prefix(e), rows = [], n = 0;
    function add(num, type, what) { rows.push([P + '-MEC-' + num, type, what]); }
    add('001', 'part', 'Sensor head or probe body (' + (b.ow.length ? 'probe sheath, ' : '') + 'the part that touches the sample)');
    add('002', 'part', 'Electronics enclosure with gland plate');
    add('003', 'part', 'Board mounting plate with standoff pattern');
    if (b.hx.length) add('004', 'part', 'Load cell mounting block and overload stop');
    if (b.pi.length) add('005', 'part', 'Camera mount at the recorded working distance');
    if (b.us.length) add('006', 'part', 'Distance sensor bracket, square to the reference plane');
    if (b.pulse.length) add('007', 'part', 'Rotating or tipping element with its pivot');
    add('010', 'part', 'Calibration fixture: holds the reference and the sensor in the same place every time');
    add('100', 'assembly', 'Instrument assembly');
    add('200', 'assembly', 'Measurement assembly (enclosure, board, glands, labels)');
    add('900', 'drawing', 'Dimensioned drawings, one sheet per made part, with tolerances on fits only');
    n = rows.length;
    return rows;
  }
  /* Enclosure size follows the board and the number of field terminals, so the macro is not arbitrary. */
  function cadParams(e) {
    var b = board(e);
    var terminals = b.ads.length + b.an.length + b.ow.length + b.pulse.length + b.din.length + b.dout.length + b.hx.length * 2 + b.us.length * 2;
    var boardL = b.mega ? 102 : 69, boardW = b.mega ? 54 : 54;
    var boxL = Math.max(160, boardL + 60 + Math.ceil(terminals / 6) * 20);
    var boxW = Math.max(120, boardW + 50);
    var boxH = 80 + (b.hasPi ? 30 : 0);
    var glands = Math.max(2, Math.ceil(terminals / 4) + 1);
    return [['board_l', boardL], ['board_w', boardW], ['box_l', boxL], ['box_w', boxW], ['box_h', boxH],
      ['wall_t', 3], ['standoff_d', 6], ['standoff_h', 8], ['gland_d', 12.5], ['gland_count', glands],
      ['probe_d', 12], ['probe_l', e.arch === 'capacitive' || e.arch === 'thermal' ? 300 : 120], ['plate_t', 4]];
  }
  function freecad(e) {
    var b = board(e), P = prefix(e), pr = cadParams(e);
    var L = ['"""' + e.id + ' ' + e.title + ' — FreeCAD parametric layout macro, rev ' + REV + ' (generated).',
      '',
      'STATUS: generated and syntax-checked. It has not been run in FreeCAD, and no part has been made.',
      'Run it from Macro > Macros... in FreeCAD 1.0. It builds envelope solids driven by a Params',
      'spreadsheet: the enclosure, the board plate with its standoffs, the gland row and the probe.',
      'Replace each envelope with the real part model as the design settles; the dimensions stay linked',
      'to the spreadsheet, so changing a board or adding a channel changes the model.',
      '',
      'Enclosure size comes from the board (' + b.mcu + ') and from ' + (pr[9][1]) + ' cable glands,',
      'which is what this instrument’s channel list actually needs.',
      '"""',
      'import FreeCAD as App', '',
      'DOC_NAME = "' + P + '_MEC_000_layout"',
      'PARAMS = [',
      pr.map(function (x) { return '    ("' + x[0] + '", ' + x[1] + '),'; }).join('\n'),
      ']', '',
      'doc = App.newDocument(DOC_NAME)',
      'sheet = doc.addObject("Spreadsheet::Sheet", "Params")',
      'for row, (name, value) in enumerate(PARAMS, start=1):',
      '    sheet.set("A%d" % row, name)',
      '    sheet.set("B%d" % row, "%s mm" % value)',
      '    sheet.setAlias("B%d" % row, name)',
      'doc.recompute()', '',
      'def box(name, length, width, height, x, y, z):',
      '    """One parametric box. Every dimension is an expression, never a number."""',
      '    o = doc.addObject("Part::Box", name)',
      '    for attr, expr in (("Length", length), ("Width", width), ("Height", height)):',
      '        o.setExpression(attr, expr)',
      '    o.setExpression("Placement.Base.x", x)',
      '    o.setExpression("Placement.Base.y", y)',
      '    o.setExpression("Placement.Base.z", z)',
      '    return o', '',
      'def cyl(name, radius, height, x, y, z):',
      '    o = doc.addObject("Part::Cylinder", name)',
      '    o.setExpression("Radius", radius)',
      '    o.setExpression("Height", height)',
      '    o.setExpression("Placement.Base.x", x)',
      '    o.setExpression("Placement.Base.y", y)',
      '    o.setExpression("Placement.Base.z", z)',
      '    return o', '',
      '# 1. Enclosure envelope.',
      'box("Enclosure", "Params.box_l", "Params.box_w", "Params.box_h", "0 mm", "0 mm", "0 mm")', '',
      '# 2. Board mounting plate, centred, lifted on standoffs.',
      'box("BoardPlate", "Params.board_l + 20 mm", "Params.board_w + 20 mm", "Params.plate_t",',
      '    "(Params.box_l - Params.board_l - 20 mm) / 2", "(Params.box_w - Params.board_w - 20 mm) / 2",',
      '    "Params.wall_t + Params.standoff_h")', '',
      '# 3. Standoffs at the board corners.',
      'for ix, iy in ((0, 0), (1, 0), (0, 1), (1, 1)):',
      '    cyl("Standoff_%d%d" % (ix, iy), "Params.standoff_d / 2", "Params.standoff_h",',
      '        "(Params.box_l - Params.board_l) / 2 + %d * Params.board_l" % ix,',
      '        "(Params.box_w - Params.board_w) / 2 + %d * Params.board_w" % iy,',
      '        "Params.wall_t")', '',
      '# 4. Cable glands along the lower face: holes go downward so water cannot sit on a seal.',
      'for i in range(int(' + pr[9][1] + ')):',
      '    cyl("Gland_%d" % i, "Params.gland_d / 2", "Params.wall_t * 3",',
      '        "25 mm + %d * 25 mm" % i, "0 mm", "Params.box_h / 3")', '',
      '# 5. Probe or sensor head, on the axis of the first gland.',
      'cyl("Probe", "Params.probe_d / 2", "Params.probe_l", "25 mm", "-Params.probe_l", "Params.box_h / 3")', '',
      'doc.recompute()',
      'try:',
      '    import FreeCADGui',
      '    FreeCADGui.activeDocument().activeView().viewAxonometric()',
      '    FreeCADGui.SendMsgToActiveView("ViewFit")',
      'except Exception:',
      '    pass',
      'print("Built %s: enclosure %s x %s x %s mm, %s glands" % (DOC_NAME, ' + pr[2][1] + ', ' + pr[3][1] + ', ' + pr[4][1] + ', ' + pr[9][1] + '))',
      ''];
    return { src: L.join('\n'), params: pr };
  }

  /* ---------------------------------------------------------------- 3. electronics: KiCad netlist */
  function netlist(e) {
    var b = board(e), P = prefix(e), comps = [], nets = {}, jn = 0, rn = 0, cn = 0, un = 0;
    function C(ref, val, foot, desc) { comps.push({ ref: ref, val: val, foot: foot, desc: desc }); return ref; }
    function N(name, pins) { nets[name] = (nets[name] || []).concat(pins); }
    function J(ways, desc) { return C('J' + (++jn), 'Screw terminal ' + ways + '-way', 'Terminal:screw_' + ways, desc); }

    C('A1', b.mcu, 'Module:Arduino', 'Microcontroller board, 5 V logic');
    var usb = C('J0', 'USB-B', 'USB_B', 'Power and serial to the Raspberry Pi');
    N('+5V', ['A1 5V', 'J0 VBUS']);
    N('GND', ['A1 GND', 'J0 GND']);
    N('+3V3', ['A1 3V3']);

    /* ADS1115 precision channels */
    for (var i = 0; i < b.adsCount; i++) {
      C('U' + (++un), 'ADS1115', 'Module:ADS1115_breakout', '16-bit ADC, I2C address ' + ADS_ADDR[i] + ', 4 single-ended inputs');
      N('SDA', ['U' + un + ' SDA']); N('SCL', ['U' + un + ' SCL']);
      N('+5V', ['U' + un + ' VDD']); N('GND', ['U' + un + ' GND']);
    }
    if (b.adsCount) { N('SDA', ['A1 ' + b.sda]); N('SCL', ['A1 ' + b.scl]); }
    b.ads.forEach(function (m, k) {
      var j = J(3, m.label + ': supply, signal, ground');
      var r = C('R' + (++rn), '10k', 'R_0805', 'Series protection on ' + m.label);
      var c = C('C' + (++cn), '100n', 'C_0805', 'Anti-alias filter on ' + m.label);
      N(m.key.toUpperCase() + '_IN', [j + ' 2', r + ' 1']);
      N(m.key.toUpperCase() + '_ADC', [r + ' 2', c + ' 1', 'U' + (Math.floor(k / 4) + 1) + ' AIN' + (k % 4)]);
      N('+5V', [j + ' 1']); N('GND', [j + ' 3', c + ' 2']);
    });

    /* Plain analog channels */
    b.an.forEach(function (m) {
      var j = J(3, m.label + ': supply, signal, ground');
      var r = C('R' + (++rn), '10k', 'R_0805', 'Series protection on ' + m.label);
      var c = C('C' + (++cn), '100n', 'C_0805', 'Filter on ' + m.label);
      N(m.key.toUpperCase() + '_IN', [j + ' 2', r + ' 1']);
      N(m.key.toUpperCase() + '_ADC', [r + ' 2', c + ' 1', 'A1 ' + m.pin]);
      N('+5V', [j + ' 1']); N('GND', [j + ' 3', c + ' 2']);
    });

    /* 1-Wire temperature bus */
    if (b.ow.length) {
      var rp = C('R' + (++rn), '4k7', 'R_0805', '1-Wire pull-up to +5V');
      var jw = J(3, b.ow.length === 1 ? b.ow[0].label + ': +5V, DQ, GND' : b.ow.length + ' temperature probes on one bus: +5V, DQ, GND');
      N('OW_DQ', ['A1 D' + PINS.onewire, rp + ' 2', jw + ' 2']);
      N('+5V', [rp + ' 1', jw + ' 1']); N('GND', [jw + ' 3']);
    }

    /* Pulse inputs */
    b.pulse.forEach(function (m) {
      var j = J(2, m.label + ': volt-free contact');
      var c = C('C' + (++cn), '100n', 'C_0805', 'Hardware debounce on ' + m.label);
      var r = C('R' + (++rn), '10k', 'R_0805', 'Pull-up on ' + m.label + ' (the internal pull-up is weak for a long cable)');
      N(m.key.toUpperCase() + '_PULSE', [j + ' 1', c + ' 1', r + ' 2', 'A1 ' + m.pin]);
      N('GND', [j + ' 2', c + ' 2']); N('+5V', [r + ' 1']);
    });

    /* Load cell amplifiers */
    b.hx.forEach(function (m) {
      var u = C('U' + (++un), 'HX711', 'Module:HX711_breakout', '24-bit bridge amplifier for ' + m.label);
      var j = J(4, m.label + ': E+, E-, A+, A- (load cell bridge)');
      N(m.key.toUpperCase() + '_DT', [u + ' DOUT', 'A1 D' + m.dt]);
      N(m.key.toUpperCase() + '_SCK', [u + ' PD_SCK', 'A1 D' + m.sck]);
      N('+5V', [u + ' VCC', j + ' 1']); N('GND', [u + ' GND', j + ' 2']);
      N(m.key.toUpperCase() + '_SIGP', [j + ' 3', u + ' A+']);
      N(m.key.toUpperCase() + '_SIGN', [j + ' 4', u + ' A-']);
    });

    /* Ultrasonic distance */
    b.us.forEach(function (m) {
      var j = J(4, m.label + ': VCC, TRIG, ECHO, GND');
      N(m.key.toUpperCase() + '_TRIG', [j + ' 2', 'A1 D' + m.trig]);
      N(m.key.toUpperCase() + '_ECHO', [j + ' 3', 'A1 D' + m.echo]);
      N('+5V', [j + ' 1']); N('GND', [j + ' 4']);
    });

    /* Serial sensors */
    b.uart.forEach(function (m) {
      var j = J(4, m.label + ': VCC, TX, RX, GND (' + m.sub.toUpperCase() + ')');
      if (m.sub === 'modbus') {
        var u = C('U' + (++un), 'MAX3485', 'SOIC-8', 'RS485 transceiver for ' + m.label);
        var rt = C('R' + (++rn), '120', 'R_0805', 'Bus termination (fit at the two ends of the line only)');
        N(m.key.toUpperCase() + '_A', [u + ' A', rt + ' 1', j + ' 2']);
        N(m.key.toUpperCase() + '_B', [u + ' B', rt + ' 2', j + ' 3']);
        N(m.key.toUpperCase() + '_TX', [u + ' DI', 'A1 TX' + (m.port.slice(-1))]);
        N(m.key.toUpperCase() + '_RX', [u + ' RO', 'A1 RX' + (m.port.slice(-1))]);
        N('+5V', [u + ' VCC', j + ' 1']); N('GND', [u + ' GND', j + ' 4']);
      } else {
        N(m.key.toUpperCase() + '_TX', [j + ' 2', 'A1 RX' + (m.port.slice(-1))]);
        N(m.key.toUpperCase() + '_RX', [j + ' 3', 'A1 TX' + (m.port.slice(-1))]);
        N('+5V', [j + ' 1']); N('GND', [j + ' 4']);
      }
    });

    /* Digital inputs */
    b.din.forEach(function (m) {
      var j = J(2, m.label + ': volt-free contact');
      var r = C('R' + (++rn), '10k', 'R_0805', 'Pull-up on ' + m.label);
      N(m.key.toUpperCase() + '_IN', [j + ' 1', r + ' 2', 'A1 ' + m.pin]);
      N('GND', [j + ' 2']); N('+5V', [r + ' 1']);
    });

    /* Digital outputs */
    b.dout.forEach(function (m) {
      var q = C('Q' + (++un), '2N7002 or ULN2003 channel', 'SOT-23', 'Low-side driver for ' + m.label);
      var d = C('D' + (++cn), '1N4007', 'D_SMA', 'Flyback diode across the ' + m.label + ' load');
      var j = J(2, m.label + ': load supply and switched return');
      var rg = C('R' + (++rn), '220', 'R_0805', 'Gate resistor for ' + m.label);
      N(m.key.toUpperCase() + '_GATE', ['A1 ' + m.pin, rg + ' 1']);
      N(m.key.toUpperCase() + '_G', [rg + ' 2', q + ' G']);
      N(m.key.toUpperCase() + '_LOAD', [q + ' D', d + ' A', j + ' 2']);
      N('VLOAD', [d + ' K', j + ' 1']);
      N('GND', [q + ' S']);
    });

    /* Heartbeat and test points */
    C('D' + (++cn), 'LED green', 'LED_0805', 'Heartbeat indicator on D' + PINS.led);
    C('R' + (++rn), '1k', 'R_0805', 'LED series resistor');
    C('TP1', 'Test point +5V', 'TestPoint', 'Measure before fitting any sensor');
    C('TP2', 'Test point GND', 'TestPoint', 'Star ground reference');
    C('TP3', 'Test point +3V3', 'TestPoint', 'Confirms the regulator on the board');
    N('LED_A', ['A1 D' + PINS.led, 'R' + rn + ' 1']);
    N('LED_K', ['R' + rn + ' 2', 'D' + cn + ' A']);
    N('GND', ['D' + cn + ' K', 'TP2 1']);
    N('+5V', ['TP1 1']); N('+3V3', ['TP3 1']);

    var L = ['(export (version "E")', '  (design',
      '    (source "' + P + '-ELE-001.kicad_sch")',
      '    (date "generated, rev ' + REV + '")',
      '    (tool "AgroRobot ACA engineering generator ' + VERSION + '")',
      '    (sheet (number "1") (name "/") (tstamps "/")))',
      '  (components'];
    comps.forEach(function (c) {
      L.push('    (comp (ref "' + c.ref + '")', '      (value "' + c.val + '")', '      (footprint "' + c.foot + '")', '      (description "' + c.desc + '")) ');
    });
    L.push('  )', '  (nets');
    Object.keys(nets).forEach(function (n, k) {
      L.push('    (net (code "' + (k + 1) + '") (name "' + n + '")');
      nets[n].forEach(function (pin) { var s = pin.split(' '); L.push('      (node (ref "' + s[0] + '") (pin "' + s.slice(1).join(' ') + '"))'); });
      L.push('    )');
    });
    L.push('  )', ')', '');
    return { src: L.join('\n'), comps: comps, nets: nets };
  }

  function pcbRules(e) {
    var b = board(e), r = [
      'Two layers are enough for every instrument in this catalog. Keep the analog inputs on one side of the board and the USB, the power and any switched load on the other.',
      'One ground pour, with the analog returns joined to it at a single point beside the ADC. Never run a digital track under an analog input.',
      'Track width 0.25 mm for signals and 0.5 mm or wider for 5 V and ground; clearance 0.2 mm. Any board house can make that, so there is no reason to go finer.',
      'Put a test point on +5 V, +3.3 V and ground, and label them in the silkscreen. Bring-up starts there, before any sensor is fitted.',
      'Label every field terminal in the silkscreen with the channel name used in the firmware and in the CSV header. A mislabelled terminal is a wrong measurement, not an inconvenience.',
      'Two mounting holes minimum, matching the enclosure standoff pattern in the FreeCAD macro.'
    ];
    if (b.ads.length) r.push('Precision channels: keep the ADS1115 and its input filters together, with the series resistor close to the terminal and the capacitor close to the ADC pin.');
    if (b.hx.length) r.push('Load cell: route the bridge pair as a differential pair away from everything else, and keep the HX711 within 30 mm of the terminal. The 10 mV it measures is smaller than the noise on a careless layout.');
    if (b.dout.length) r.push('Switched loads: keep the load current path off the signal ground entirely, and fit the flyback diode physically across the load terminals, not near the microcontroller.');
    if (b.uart.filter(function (m) { return m.sub === 'modbus'; }).length) r.push('RS485: route A and B as a pair, fit the 120 Ω termination on a jumper, and bring the cable screen to a separate screen terminal that connects to ground at one end of the line only.');
    if (b.pulse.length) r.push('Pulse inputs: the debounce capacitor goes at the terminal, not at the pin, so the bounce energy never reaches the board.');
    return r;
  }

  /* ---------------------------------------------------------------- 4. simulation */
  function proteusSteps(e) {
    var b = board(e), s = [
      'Open Proteus and start a new project with a schematic sheet. No PCB layout is needed for the simulation.',
      'Place the ' + (b.mega ? 'ARDUINO MEGA2560' : 'ARDUINO UNO') + ' model from the Proteus Arduino library. Proteus VSM and the Arduino library are licensed products; this step needs your own copy.',
      'Build the firmware and set the Arduino model’s Program File property to the resulting .hex file.',
      'Add a virtual terminal on the serial port at 115200 baud: that is where the CSV output appears.'
    ];
    if (b.ads.length) s.push('Proteus has no ADS1115 model in the standard libraries. Build the firmware with -DACA_SIM_ANALOG so the same code reads analogRead() on A3 onwards instead of the I2C ADC, and drive those pins from DC sources.');
    if (b.an.length) s.push('Model each analog sensor as a DC voltage source, or a potentiometer, on its pin: ' + b.an.map(function (m) { return m.pin + ' (' + m.label + ')'; }).join(', ') + '. Sweep it across the sensor’s output range and check the reported value follows.');
    if (b.ow.length) s.push('Proteus does have a DS18B20 model. Place ' + b.ow.length + ' of them on D' + PINS.onewire + ' with a 4.7 kΩ pull-up, give each a different ROM code, and confirm the firmware finds all ' + b.ow.length + ' and reports them in a stable order.');
    if (b.pulse.length) s.push('Model each pulse input with a square-wave generator at a known frequency on ' + b.pulse.map(function (m) { return m.pin; }).join(' and ') + '. The reported count rate must match the generator; if it reads double, the debounce is too short.');
    if (b.hx.length) s.push('There is no usable HX711 model. Simulate the load path in ngspice instead (below), and test the firmware’s HX711 timing on real hardware with a logic analyser.');
    if (b.us.length) s.push('Model the ultrasonic sensor with a pulse generator on the echo pin whose width equals the expected round-trip time: 5.8 µs per millimetre of distance, there and back.');
    if (b.uart.length) s.push('Feed the serial sensor port from a second virtual terminal and type or paste real frames into it: ' + (b.uart[0].sub === 'nmea' ? 'a captured NMEA sentence, including a deliberately corrupted one to prove the checksum check works.' : b.uart[0].sub === 'ndir' ? 'a captured sensor frame, including one with a wrong checksum.' : 'a captured Modbus response, including one with a wrong CRC.'));
    if (b.din.length) s.push('Model the digital inputs with switches to ground on ' + b.din.map(function (m) { return m.pin; }).join(', ') + '.');
    if (b.dout.length) s.push('Put an LED and a resistor on each output pin so the switching can be seen: ' + b.dout.map(function (m) { return m.pin + ' (' + m.label + ')'; }).join(', ') + '.');
    s.push('Check four things before you believe the simulation: the CSV header appears, the column count matches the header, each reading moves when its source moves, and a disconnected or corrupted input gives NA rather than a number.');
    return s;
  }

  var SPICE = {
    ads: ['* Precision input: sensor source, series protection and anti-alias filter into the ADC.',
      '.param vsrc=2.5 rsrc=1k rser=10k cfilt=100n radc=10e6',
      'VS   n_src 0     {vsrc}',
      'RSRC n_src n_in  {rsrc}',
      'RSER n_in  n_adc {rser}',
      'CF   n_adc 0     {cfilt}',
      'RADC n_adc 0     {radc}'],
    an: ['* Analog input: sensor output, series protection and filter into the microcontroller ADC.',
      '.param vsrc=2.5 rsrc=100 rser=10k cfilt=100n radc=100e6',
      'VS   n_src 0     {vsrc}',
      'RSRC n_src n_in  {rsrc}',
      'RSER n_in  n_adc {rser}',
      'CF   n_adc 0     {cfilt}',
      'RADC n_adc 0     {radc}'],
    hx: ['* Load cell bridge: 2 mV/V at full load on a 5 V excitation gives 10 mV differential.',
      '.param vexc=5 rbridge=1k vfull=10m',
      'VEXC n_exc 0     {vexc}',
      'RB1  n_exc n_sp  {rbridge}',
      'RB2  n_sp  0     {rbridge}',
      'VSIG n_adc n_sp  {vfull}',
      'RIN  n_adc 0     10e6'],
    pulse: ['* Pulse input: contact to ground, pull-up and debounce capacitor.',
      '.param rpull=10k cdeb=100n vcc=5',
      'VCC  n_vcc 0     {vcc}',
      'RPU  n_vcc n_adc {rpull}',
      'CDEB n_adc 0     {cdeb}',
      'RSW  n_adc 0     1e9    ; contact open; set to 1 to close it']
  };
  function spice(e) {
    var b = board(e), kind = b.ads.length ? 'ads' : b.hx.length ? 'hx' : b.an.length ? 'an' : b.pulse.length ? 'pulse' : 'an';
    var L = ['* ' + e.id + ' ' + e.title + ' — analog front end check (generated, rev ' + REV + ')',
      '* Run with ngspice, which is free:   ngspice ' + prefix(e) + '-SIM-001.cir',
      '* STATUS: generated, never run. Replace the parameters with your own sensor values first.',
      '*'];
    L = L.concat(SPICE[kind]);
    L.push('');
    L.push('* 1. Operating point: what the input stage settles at.');
    L.push('.op');
    L.push('');
    L.push('* 2. Step response: how long the filter takes to settle, which sets the minimum');
    L.push('*    delay between switching a channel and reading it.');
    L.push('.tran 10u 20m');
    L.push('');
    L.push('* 3. Source resistance sweep: how much of the signal the series resistor loses.');
    L.push('*    This is the check that matters for a high-impedance sensor.');
    L.push('.control');
    L.push('  let rs = 100');
    L.push('  echo "R_source(ohm)   V_at_ADC(V)"');
    L.push('  while rs le 10e6');
    if (kind === 'hx') {
      L.push('    alter rin = rs');
    } else {
      L.push('    alter rsrc = rs');
    }
    L.push('    op');
    L.push('    let v = v(n_adc)');
    L.push('    echo "$&rs   $&v"');
    L.push('    let rs = rs * 10');
    L.push('  end');
    L.push('.endc');
    L.push('');
    L.push('.end');
    L.push('');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- 5. Arduino firmware.
     Core libraries only (Arduino.h and Wire). Every driver the instrument needs is written out here
     rather than imported, so the sketch builds on a machine with no library manager and every step can
     be read. Missing or failed readings print NA. */
  function columns(e) {
    var b = board(e), cols = [];
    b.map.forEach(function (m) {
      if (m.kind === 'pi') return;
      if (m.kind === 'ads' || m.kind === 'an') cols.push([m.key + '_V', 'V', m.label]);
      else if (m.kind === 'ow') cols.push([m.key + '_C', 'degC', m.label]);
      else if (m.kind === 'pulse') cols.push([m.key + '_count', 'counts', m.label]);
      else if (m.kind === 'hx') cols.push([m.key + '_counts', 'counts', m.label]);
      else if (m.kind === 'us') cols.push([m.key + '_mm', 'mm', m.label]);
      else if (m.kind === 'din') cols.push([m.key + '_state', 'state', m.label]);
      else if (m.kind === 'dout') cols.push([m.key + '_cmd', 'state', m.label]);
      else if (m.kind === 'uart' && m.sub === 'nmea') {
        cols.push([m.key + '_lat', 'deg', m.label + ' latitude']);
        cols.push([m.key + '_lon', 'deg', m.label + ' longitude']);
        cols.push([m.key + '_fix', 'fix type', m.label + ' fix quality (0 none, 1 GNSS, 2 DGNSS, 4 RTK fixed, 5 RTK float)']);
        cols.push([m.key + '_sats', 'count', m.label + ' satellites used']);
      } else if (m.kind === 'uart' && m.sub === 'ndir') cols.push([m.key + '_ppm', 'ppm', m.label]);
      else if (m.kind === 'uart') cols.push([m.key + '_reg', 'raw register', m.label]);
    });
    return cols;
  }

  function firmware(e) {
    var b = board(e), cols = columns(e), L = [];
    function P(s) { L.push(s); }

    P('/* ' + e.id + ' ' + e.title + ' — measurement firmware, rev ' + REV);
    P(' * Generated by the AgroRobot ACA engineering generator ' + VERSION + ' from this instrument\u2019s channel list.');
    P(' *');
    P(' * Target: ' + b.mcu + '. Core libraries only' + (b.ads.length ? ' (Wire)' : '') + ': there is nothing to install,');
    P(' * so it builds offline. One CSV line per sample on the serial port at 115200 baud.');
    P(' *');
    P(' * STATUS: compiled with warnings enabled, never run on hardware and never compared with a');
    P(' * calibrated instrument. Compiling is not testing. Check every channel against a reference');
    P(' * before you believe a reading (section 15 of the tutorial).');
    P(' *');
    P(' * Raw values only. Calibration coefficients live on the Raspberry Pi, where they can be');
    P(' * changed without reflashing and where the raw value is kept beside the processed one,');
    P(' * as the interface control document requires.');
    if (b.ads.length) P(' *\n * Build for Proteus with -DACA_SIM_ANALOG to read analogRead() instead of the I2C ADC.');
    P(' */');
    P('#include <Arduino.h>');
    if (b.ads.length) P('#include <Wire.h>');
    P('');
    P('static const char EQUIPMENT[] = "' + e.id + '";');
    P('static const char REVISION[]  = "' + REV + '";');
    P('static const unsigned long SAMPLE_MS = 1000UL;    /* one sample per second */');
    P('');
    P('/* ---- pin map: the same allocation as the netlist and the wiring table ---- */');
    if (b.ow.length) P('static const uint8_t PIN_OW    = ' + PINS.onewire + ';   /* 1-Wire bus, 4.7 kOhm pull-up to +5V */');
    b.an.forEach(function (m) { P('static const uint8_t PIN_' + m.key.toUpperCase() + ' = ' + m.pin + ';   /* ' + m.label + ' */'); });
    b.pulse.forEach(function (m) { P('static const uint8_t PIN_' + m.key.toUpperCase() + ' = ' + m.pin.slice(1) + ';   /* ' + m.label + ', interrupt */'); });
    b.hx.forEach(function (m) { P('static const uint8_t PIN_' + m.key.toUpperCase() + '_DT = ' + m.dt + ', PIN_' + m.key.toUpperCase() + '_SCK = ' + m.sck + ';   /* ' + m.label + ' */'); });
    b.us.forEach(function (m) { P('static const uint8_t PIN_' + m.key.toUpperCase() + '_TRIG = ' + m.trig + ', PIN_' + m.key.toUpperCase() + '_ECHO = ' + m.echo + ';   /* ' + m.label + ' */'); });
    b.din.forEach(function (m) { P('static const uint8_t PIN_' + m.key.toUpperCase() + ' = ' + m.pin.slice(1) + ';   /* ' + m.label + ', pulled up */'); });
    b.dout.forEach(function (m) { P('static const uint8_t PIN_' + m.key.toUpperCase() + ' = ' + m.pin.slice(1) + ';   /* ' + m.label + ', through a driver */'); });
    P('static const uint8_t PIN_HEARTBEAT = ' + PINS.led + ';   /* heartbeat; named so it cannot clash with a channel called led */');
    P('');

    /* ---------------- ADS1115 ---------------- */
    if (b.ads.length) {
      P('/* ================= ADS1115, 16-bit ADC over I2C =================');
      P('   Single-shot, single-ended, PGA +/-4.096 V, 128 samples per second.');
      P('   One count is 125 microvolts at this range. Returns NAN if the device does not answer,');
      P('   so a dead board shows as NA in the CSV instead of as a plausible zero. */');
      P('static const uint16_t ADS_CFG_BASE = 0x8000   /* start a single conversion */');
      P('                                   | 0x4000   /* single-ended input        */');
      P('                                   | 0x0200   /* PGA +/-4.096 V            */');
      P('                                   | 0x0100   /* single-shot mode          */');
      P('                                   | 0x0080   /* 128 SPS                   */');
      P('                                   | 0x0003;  /* comparator disabled       */');
      P('static const float ADS_LSB_V = 4.096f / 32768.0f;');
      P('');
      P('static bool adsWrite(uint8_t addr, uint8_t reg, uint16_t value) {');
      P('  Wire.beginTransmission(addr);');
      P('  Wire.write(reg);');
      P('  Wire.write((uint8_t)(value >> 8));');
      P('  Wire.write((uint8_t)(value & 0xFF));');
      P('  return Wire.endTransmission() == 0;');
      P('}');
      P('');
      P('static bool adsRead16(uint8_t addr, uint8_t reg, int16_t *out) {');
      P('  Wire.beginTransmission(addr);');
      P('  Wire.write(reg);');
      P('  if (Wire.endTransmission() != 0) return false;');
      P('  if (Wire.requestFrom((int)addr, 2) != 2) return false;');
      P('  uint16_t hi = Wire.read(), lo = Wire.read();');
      P('  *out = (int16_t)((hi << 8) | lo);');
      P('  return true;');
      P('}');
      P('');
      P('static float adsRead(uint8_t addr, uint8_t channel) {');
      P('#ifdef ACA_SIM_ANALOG');
      P('  (void)addr;');
      P('  return analogRead(A3 + channel) * (5.0f / 1023.0f);   /* Proteus has no ADS1115 model */');
      P('#else');
      P('  uint16_t cfg = ADS_CFG_BASE | ((uint16_t)(channel & 0x03) << 12);');
      P('  if (!adsWrite(addr, 0x01, cfg)) return NAN;');
      P('  delay(9);                        /* 128 SPS is 7.8 ms, plus margin */');
      P('  int16_t raw = 0;');
      P('  if (!adsRead16(addr, 0x00, &raw)) return NAN;');
      P('  return raw * ADS_LSB_V;');
      P('#endif');
      P('}');
      P('');
    }

    /* ---------------- 1-Wire ---------------- */
    if (b.ow.length) {
      P('/* ================= DS18B20 on a bit-banged 1-Wire bus =================');
      P('   Written out so the sketch needs no external library. ' + (b.ow.length > 1 ? 'With ' + b.ow.length + ' probes on one bus,' : 'With one probe,'));
      P('   the ROM search below finds every device and the probes are then addressed individually by');
      P('   ROM code, which keeps their order stable between power cycles. Record which physical probe');
      P('   has which ROM code: the firmware cannot know that, and the CSV column order depends on it. */');
      P('#define OW_MAX_DEVICES ' + Math.max(1, b.ow.length));
      P('static uint8_t owRom[OW_MAX_DEVICES][8];');
      P('static uint8_t owCount = 0;');
      P('');
      P('static bool owReset() {');
      P('  pinMode(PIN_OW, OUTPUT);');
      P('  digitalWrite(PIN_OW, LOW);');
      P('  delayMicroseconds(480);');
      P('  pinMode(PIN_OW, INPUT_PULLUP);');
      P('  delayMicroseconds(70);');
      P('  bool present = (digitalRead(PIN_OW) == LOW);');
      P('  delayMicroseconds(410);');
      P('  return present;');
      P('}');
      P('');
      P('static void owWriteBit(uint8_t bit) {');
      P('  pinMode(PIN_OW, OUTPUT);');
      P('  digitalWrite(PIN_OW, LOW);');
      P('  delayMicroseconds(bit ? 6 : 60);');
      P('  pinMode(PIN_OW, INPUT_PULLUP);');
      P('  delayMicroseconds(bit ? 64 : 10);');
      P('}');
      P('');
      P('static uint8_t owReadBit() {');
      P('  pinMode(PIN_OW, OUTPUT);');
      P('  digitalWrite(PIN_OW, LOW);');
      P('  delayMicroseconds(6);');
      P('  pinMode(PIN_OW, INPUT_PULLUP);');
      P('  delayMicroseconds(9);');
      P('  uint8_t bit = digitalRead(PIN_OW) ? 1 : 0;');
      P('  delayMicroseconds(55);');
      P('  return bit;');
      P('}');
      P('');
      P('static void owWrite(uint8_t value) {');
      P('  for (uint8_t i = 0; i < 8; i++) { owWriteBit(value & 1); value >>= 1; }');
      P('}');
      P('');
      P('static uint8_t owRead() {');
      P('  uint8_t value = 0;');
      P('  for (uint8_t i = 0; i < 8; i++) if (owReadBit()) value |= (uint8_t)(1 << i);');
      P('  return value;');
      P('}');
      P('');
      P('static uint8_t owCrc8(const uint8_t *data, uint8_t len) {');
      P('  uint8_t crc = 0;');
      P('  while (len--) {');
      P('    uint8_t inbyte = *data++;');
      P('    for (uint8_t i = 8; i; i--) {');
      P('      uint8_t mix = (uint8_t)((crc ^ inbyte) & 0x01);');
      P('      crc >>= 1;');
      P('      if (mix) crc ^= 0x8C;');
      P('      inbyte >>= 1;');
      P('    }');
      P('  }');
      P('  return crc;');
      P('}');
      P('');
      P('/* Standard 1-Wire ROM search. Call owSearchAll() once at start-up. */');
      P('static uint8_t owLastDiscrepancy = 0;');
      P('static bool owLastDevice = false;');
      P('static uint8_t owRomBuf[8];');
      P('');
      P('static bool owSearchNext() {');
      P('  uint8_t idBit, cmpBit, searchDir, lastZero = 0, romByte = 0;');
      P('  uint8_t romMask = 1;');
      P('  uint8_t idBitNumber = 1;');
      P('  if (owLastDevice || !owReset()) { owLastDiscrepancy = 0; owLastDevice = false; return false; }');
      P('  owWrite(0xF0);                       /* SEARCH ROM */');
      P('  do {');
      P('    idBit = owReadBit();');
      P('    cmpBit = owReadBit();');
      P('    if (idBit && cmpBit) return false;              /* no device answered */');
      P('    if (idBit != cmpBit) {');
      P('      searchDir = idBit;                            /* all devices agree here */');
      P('    } else if (idBitNumber < owLastDiscrepancy) {');
      P('      searchDir = (owRomBuf[romByte] & romMask) ? 1 : 0;');
      P('    } else {');
      P('      searchDir = (idBitNumber == owLastDiscrepancy) ? 1 : 0;');
      P('    }');
      P('    if (idBit == cmpBit && searchDir == 0) lastZero = idBitNumber;');
      P('    if (searchDir) owRomBuf[romByte] |= romMask; else owRomBuf[romByte] &= (uint8_t)~romMask;');
      P('    owWriteBit(searchDir);');
      P('    idBitNumber++;');
      P('    romMask <<= 1;');
      P('    if (romMask == 0) { romByte++; romMask = 1; }');
      P('  } while (romByte < 8);');
      P('  if (idBitNumber < 65) return false;');
      P('  owLastDiscrepancy = lastZero;');
      P('  if (owLastDiscrepancy == 0) owLastDevice = true;');
      P('  return owCrc8(owRomBuf, 7) == owRomBuf[7];        /* a bad CRC is not a device */');
      P('}');
      P('');
      P('static void owSearchAll() {');
      P('  owCount = 0;');
      P('  owLastDiscrepancy = 0;');
      P('  owLastDevice = false;');
      P('  for (uint8_t i = 0; i < 8; i++) owRomBuf[i] = 0;');
      P('  while (owCount < OW_MAX_DEVICES && owSearchNext()) {');
      P('    for (uint8_t i = 0; i < 8; i++) owRom[owCount][i] = owRomBuf[i];');
      P('    owCount++;');
      P('  }');
      P('}');
      P('');
      P('static void owStartAllConversions() {');
      P('  if (!owReset()) return;');
      P('  owWrite(0xCC);                       /* SKIP ROM: every probe converts together */');
      P('  owWrite(0x44);                       /* CONVERT T, 750 ms at 12-bit */');
      P('}');
      P('');
      P('static float owReadTempC(uint8_t index) {');
      P('  uint8_t sp[9];');
      P('  if (index >= owCount) return NAN;    /* probe not found at start-up */');
      P('  if (!owReset()) return NAN;');
      P('  owWrite(0x55);                       /* MATCH ROM */');
      P('  for (uint8_t i = 0; i < 8; i++) owWrite(owRom[index][i]);');
      P('  owWrite(0xBE);                       /* READ SCRATCHPAD */');
      P('  for (uint8_t i = 0; i < 9; i++) sp[i] = owRead();');
      P('  if (owCrc8(sp, 8) != sp[8]) return NAN;');
      P('  int16_t raw = (int16_t)(((uint16_t)sp[1] << 8) | sp[0]);');
      P('  if (raw == 0x0550) return NAN;       /* power-on value: no conversion has finished yet */');
      P('  return raw / 16.0f;');
      P('}');
      P('');
    }

    /* ---------------- HX711 ---------------- */
    if (b.hx.length) {
      P('/* ================= HX711 24-bit bridge amplifier =================');
      P('   Clocked by hand: 24 data bits, then extra pulses that select the gain for the next');
      P('   conversion. 25 pulses means channel A at gain 128, which is what a load cell needs.');
      P('   Raw counts are reported. The conversion to mass is a calibration, and it lives on the Pi. */');
      P('static const uint8_t HX_GAIN_PULSES = 25;');
      P('');
      P('static bool hxReady(uint8_t dt) { return digitalRead(dt) == LOW; }');
      P('');
      P('static float hxRead(uint8_t dt, uint8_t sck) {');
      P('  unsigned long start = millis();');
      P('  while (!hxReady(dt)) {');
      P('    if (millis() - start > 400UL) return NAN;      /* amplifier not answering */');
      P('  }');
      P('  uint32_t value = 0;');
      P('  noInterrupts();');
      P('  for (uint8_t i = 0; i < 24; i++) {');
      P('    digitalWrite(sck, HIGH);');
      P('    delayMicroseconds(1);');
      P('    value = (value << 1) | (uint32_t)digitalRead(dt);');
      P('    digitalWrite(sck, LOW);');
      P('    delayMicroseconds(1);');
      P('  }');
      P('  for (uint8_t i = 24; i < HX_GAIN_PULSES; i++) {');
      P('    digitalWrite(sck, HIGH);');
      P('    delayMicroseconds(1);');
      P('    digitalWrite(sck, LOW);');
      P('    delayMicroseconds(1);');
      P('  }');
      P('  interrupts();');
      P('  if (value & 0x800000UL) value |= 0xFF000000UL;    /* sign-extend the 24-bit value */');
      P('  return (float)(int32_t)value;');
      P('}');
      P('');
      P('/* Median of three reads: a load cell channel is noisy and the median rejects a single spike');
      P('   without the lag of an average. */');
      P('static float hxReadMedian(uint8_t dt, uint8_t sck) {');
      P('  float a = hxRead(dt, sck), b2 = hxRead(dt, sck), c = hxRead(dt, sck);');
      P('  if (isnan(a) || isnan(b2) || isnan(c)) return NAN;');
      P('  float hi = max(a, max(b2, c)), lo = min(a, min(b2, c));');
      P('  return a + b2 + c - hi - lo;');
      P('}');
      P('');
    }

    /* ---------------- Ultrasonic ---------------- */
    if (b.us.length) {
      P('/* ================= Ultrasonic distance =================');
      P('   Time of flight there and back. The speed of sound changes by about 0.17 % per degree C,');
      P('   so a 20 degree error is a 3 % distance error: ' + (b.ow.length ? 'the temperature channel on this instrument' : 'a temperature measurement'));
      P('   ' + (b.ow.length ? 'is used for the correction below.' : 'should be added before the reading is trusted.'));
      P('   Returns NAN on timeout, which is what an out-of-range or absent echo really is. */');
      P('static const unsigned long US_TIMEOUT_US = 30000UL;   /* about 5 m there and back */');
      P('');
      P('static float usDistanceMm(uint8_t trig, uint8_t echo, float tempC) {');
      P('  digitalWrite(trig, LOW);');
      P('  delayMicroseconds(4);');
      P('  digitalWrite(trig, HIGH);');
      P('  delayMicroseconds(10);');
      P('  digitalWrite(trig, LOW);');
      P('  unsigned long us = pulseIn(echo, HIGH, US_TIMEOUT_US);');
      P('  if (us == 0) return NAN;');
      P('  float t = isnan(tempC) ? 20.0f : tempC;');
      P('  float speed_mm_us = (331.3f + 0.606f * t) / 1000.0f;   /* mm per microsecond */');
      P('  return (float)us * speed_mm_us / 2.0f;');
      P('}');
      P('');
    }

    /* ---------------- NMEA ---------------- */
    if (b.uart.filter(function (m) { return m.sub === 'nmea'; }).length) {
      P('/* ================= NMEA 0183 from a GNSS receiver =================');
      P('   Only the GGA sentence is used: it carries the fix quality and the satellite count, which');
      P('   the interface control document requires to be stored with every position. The checksum is');
      P('   verified; a corrupted sentence is discarded rather than parsed. A position without its fix');
      P('   type is not a position, so all four fields travel together. */');
      P('struct NmeaFix { float lat; float lon; int quality; int sats; bool valid; };');
      P('static NmeaFix nmeaFix = { NAN, NAN, 0, 0, false };');
      P('static char nmeaBuf[96];');
      P('static uint8_t nmeaLen = 0;');
      P('');
      P('static float nmeaDegrees(const char *field, char hemi) {');
      P('  /* NMEA gives degrees and minutes stuck together: ddmm.mmmm or dddmm.mmmm. */');
      P('  float raw = atof(field);');
      P('  if (raw == 0.0f) return NAN;');
      P('  int deg = (int)(raw / 100.0f);');
      P('  float minutes = raw - deg * 100.0f;');
      P('  float value = deg + minutes / 60.0f;');
      P('  if (hemi == \'S\' || hemi == \'W\') value = -value;');
      P('  return value;');
      P('}');
      P('');
      P('static void nmeaParse(char *sentence) {');
      P('  /* $xxGGA,time,lat,N,lon,E,quality,sats,... */');
      P('  char *star = strchr(sentence, \'*\');');
      P('  if (!star) return;');
      P('  uint8_t sum = 0;');
      P('  for (char *p = sentence + 1; p < star; p++) sum ^= (uint8_t)*p;');
      P('  uint8_t given = (uint8_t)strtol(star + 1, NULL, 16);');
      P('  if (sum != given) return;                    /* bad checksum: throw it away */');
      P('  *star = 0;');
      P('  if (!strstr(sentence, "GGA")) return;');
      P('  char *fields[16];');
      P('  uint8_t n = 0;');
      P('  char *p = sentence;');
      P('  fields[n++] = p;');
      P('  while (*p && n < 16) { if (*p == \',\') { *p = 0; fields[n++] = p + 1; } p++; }');
      P('  if (n < 8) return;');
      P('  nmeaFix.lat = nmeaDegrees(fields[2], fields[3][0]);');
      P('  nmeaFix.lon = nmeaDegrees(fields[4], fields[5][0]);');
      P('  nmeaFix.quality = atoi(fields[6]);');
      P('  nmeaFix.sats = atoi(fields[7]);');
      P('  nmeaFix.valid = (nmeaFix.quality > 0);');
      P('}');
      P('');
      P('static void nmeaPoll(Stream &port) {');
      P('  while (port.available()) {');
      P('    char ch = (char)port.read();');
      P('    if (ch == \'$\') { nmeaLen = 0; nmeaBuf[nmeaLen++] = ch; }');
      P('    else if (nmeaLen > 0 && nmeaLen < sizeof(nmeaBuf) - 1) {');
      P('      if (ch == \'\\r\' || ch == \'\\n\') { nmeaBuf[nmeaLen] = 0; nmeaParse(nmeaBuf); nmeaLen = 0; }');
      P('      else nmeaBuf[nmeaLen++] = ch;');
      P('    }');
      P('  }');
      P('}');
      P('');
    }

    /* ---------------- NDIR ---------------- */
    if (b.uart.filter(function (m) { return m.sub === 'ndir'; }).length) {
      P('/* ================= NDIR gas module on a serial port =================');
      P('   Several common NDIR carbon dioxide modules use the same nine-byte request and response,');
      P('   with a checksum of 0xFF minus the sum of bytes 1 to 7, plus one. Check your own module\u2019s');
      P('   data sheet before trusting these bytes: the frame is common but not universal.');
      P('   A bad checksum returns NAN, because a wrong concentration is worse than none. */');
      P('static const uint8_t NDIR_READ[9] = { 0xFF, 0x01, 0x86, 0x00, 0x00, 0x00, 0x00, 0x00, 0x79 };');
      P('');
      P('static uint8_t ndirChecksum(const uint8_t *frame) {');
      P('  uint8_t sum = 0;');
      P('  for (uint8_t i = 1; i < 8; i++) sum += frame[i];');
      P('  return (uint8_t)(0xFF - sum + 1);');
      P('}');
      P('');
      P('static float ndirReadPpm(Stream &port) {');
      P('  while (port.available()) port.read();              /* discard anything stale */');
      P('  port.write(NDIR_READ, 9);');
      P('  uint8_t frame[9];');
      P('  unsigned long start = millis();');
      P('  uint8_t got = 0;');
      P('  while (got < 9) {');
      P('    if (millis() - start > 1000UL) return NAN;        /* no answer */');
      P('    if (port.available()) frame[got++] = (uint8_t)port.read();');
      P('  }');
      P('  if (frame[0] != 0xFF || frame[1] != 0x86) return NAN;');
      P('  if (frame[8] != ndirChecksum(frame)) return NAN;');
      P('  return (float)((uint16_t)frame[2] << 8 | frame[3]);');
      P('}');
      P('');
    }

    /* ---------------- Modbus ---------------- */
    if (b.uart.filter(function (m) { return m.sub === 'modbus'; }).length) {
      P('/* ================= Modbus RTU master =================');
      P('   Function 0x03, read holding registers, with the standard CRC-16. The scaling factor, the');
      P('   data type and the byte order come from the device\u2019s own register map and are applied on');
      P('   the Raspberry Pi, not here: this firmware moves raw registers and nothing else.');
      P('   Read an identity or version register first. A measurement register read with the wrong map');
      P('   returns a plausible wrong number, which is the hardest kind of fault to notice. */');
      P('static const uint8_t MODBUS_SLAVE = 1;');
      P('static const uint16_t MODBUS_REG = 0;        /* first register to read */');
      P('');
      P('static uint16_t modbusCrc(const uint8_t *buf, uint8_t len) {');
      P('  uint16_t crc = 0xFFFF;');
      P('  for (uint8_t i = 0; i < len; i++) {');
      P('    crc ^= buf[i];');
      P('    for (uint8_t b2 = 0; b2 < 8; b2++) {');
      P('      if (crc & 1) crc = (uint16_t)((crc >> 1) ^ 0xA001);');
      P('      else crc >>= 1;');
      P('    }');
      P('  }');
      P('  return crc;');
      P('}');
      P('');
      P('static float modbusReadRegister(Stream &port, uint8_t slave, uint16_t reg) {');
      P('  uint8_t req[8];');
      P('  req[0] = slave;');
      P('  req[1] = 0x03;');
      P('  req[2] = (uint8_t)(reg >> 8);');
      P('  req[3] = (uint8_t)(reg & 0xFF);');
      P('  req[4] = 0x00;');
      P('  req[5] = 0x01;                              /* one register */');
      P('  uint16_t crc = modbusCrc(req, 6);');
      P('  req[6] = (uint8_t)(crc & 0xFF);');
      P('  req[7] = (uint8_t)(crc >> 8);');
      P('  while (port.available()) port.read();');
      P('  port.write(req, 8);');
      P('  uint8_t resp[7];');
      P('  uint8_t got = 0;');
      P('  unsigned long start = millis();');
      P('  while (got < 7) {');
      P('    if (millis() - start > 500UL) return NAN;  /* no reply: log it, invent nothing */');
      P('    if (port.available()) resp[got++] = (uint8_t)port.read();');
      P('  }');
      P('  if (resp[0] != slave || resp[1] != 0x03 || resp[2] != 2) return NAN;');
      P('  uint16_t rcrc = modbusCrc(resp, 5);');
      P('  if (resp[5] != (uint8_t)(rcrc & 0xFF) || resp[6] != (uint8_t)(rcrc >> 8)) return NAN;');
      P('  return (float)((uint16_t)resp[3] << 8 | resp[4]);');
      P('}');
      P('');
    }

    /* ---------------- pulse counters ---------------- */
    if (b.pulse.length) {
      P('/* ================= pulse counters =================');
      P('   The interrupt only counts. Debouncing is done by ignoring pulses closer together than');
      P('   PULSE_MIN_MS, which is the difference between measuring rainfall and measuring contact');
      P('   bounce. Counts are cumulative: rate is computed on the Pi from the difference and the time. */');
      P('static const unsigned long PULSE_MIN_MS = 50UL;');
      b.pulse.forEach(function (m) {
        var u = m.key.toUpperCase();
        P('static volatile unsigned long count' + u + ' = 0;');
        P('static volatile unsigned long last' + u + ' = 0;');
        P('static void onPulse' + u + '() {');
        P('  unsigned long now = millis();');
        P('  if (now - last' + u + ' >= PULSE_MIN_MS) { count' + u + '++; last' + u + ' = now; }');
        P('}');
      });
      P('');
    }

    /* ---------------- CSV ---------------- */
    P('/* ================= CSV output ================= */');
    P('static void printHeader() {');
    P('  Serial.print(F("# equipment=")); Serial.print(EQUIPMENT);');
    P('  Serial.print(F(" rev="));        Serial.print(REVISION);');
    P('  Serial.println(F(" raw values only; NA means no reading was taken"));');
    P('  Serial.println(F("# units: ' + cols.map(function (c) { return c[0] + '=' + c[1]; }).join(' ') + '"));');
    P('  Serial.println(F("millis,' + cols.map(function (c) { return c[0]; }).join(',') + '"));');
    P('}');
    P('');
    /* printValue is emitted only when at least one channel is a floating-point reading. An
       instrument with nothing but counters and contacts would otherwise carry an unused function. */
    var hasFloat = b.ads.length || b.an.length || b.ow.length || b.hx.length || b.us.length ||
      b.uart.filter(function (m) { return m.sub !== 'raw'; }).length;
    if (hasFloat) {
      P('static void printValue(float v, int digits) {');
      P('  if (isnan(v)) Serial.print(F("NA"));     /* never print a number that was not measured */');
      P('  else Serial.print(v, digits);');
      P('  Serial.print(\',\');');
      P('}');
      P('');
    }
    P('void setup() {');
    P('  Serial.begin(115200);');
    P('  pinMode(PIN_HEARTBEAT, OUTPUT);');
    b.an.forEach(function (m) { P('  pinMode(PIN_' + m.key.toUpperCase() + ', INPUT);'); });
    b.din.forEach(function (m) { P('  pinMode(PIN_' + m.key.toUpperCase() + ', INPUT_PULLUP);'); });
    b.dout.forEach(function (m) { P('  pinMode(PIN_' + m.key.toUpperCase() + ', OUTPUT);'); P('  digitalWrite(PIN_' + m.key.toUpperCase() + ', LOW);   /* ' + m.label + ' starts off */'); });
    b.hx.forEach(function (m) {
      P('  pinMode(PIN_' + m.key.toUpperCase() + '_DT, INPUT);');
      P('  pinMode(PIN_' + m.key.toUpperCase() + '_SCK, OUTPUT);');
      P('  digitalWrite(PIN_' + m.key.toUpperCase() + '_SCK, LOW);');
    });
    b.us.forEach(function (m) {
      P('  pinMode(PIN_' + m.key.toUpperCase() + '_TRIG, OUTPUT);');
      P('  pinMode(PIN_' + m.key.toUpperCase() + '_ECHO, INPUT);');
    });
    b.pulse.forEach(function (m) {
      var u = m.key.toUpperCase();
      P('  pinMode(PIN_' + u + ', INPUT_PULLUP);');
      P('  attachInterrupt(digitalPinToInterrupt(PIN_' + u + '), onPulse' + u + ', FALLING);');
    });
    b.uart.forEach(function (m) { P('  ' + m.port + '.begin(9600);   /* ' + m.label + ' */'); });
    if (b.ads.length) { P('#ifndef ACA_SIM_ANALOG'); P('  Wire.begin();'); P('#endif'); }
    P('  printHeader();');
    if (b.ow.length) {
      P('  owSearchAll();');
      P('  Serial.print(F("# 1-Wire probes found: ")); Serial.println(owCount);');
      if (b.ow.length > 1) P('  if (owCount < ' + b.ow.length + ') Serial.println(F("# WARNING: fewer probes than channels; the missing ones report NA"));');
      P('  owStartAllConversions();');
    }
    P('}');
    P('');
    P('void loop() {');
    P('  static unsigned long nextSample = 0;');
    if (b.uart.filter(function (m) { return m.sub === 'nmea'; }).length) {
      b.uart.filter(function (m) { return m.sub === 'nmea'; }).forEach(function (m) { P('  nmeaPoll(' + m.port + ');     /* read continuously, not only at sample time */'); });
    }
    P('  if ((long)(millis() - nextSample) < 0) return;');
    P('  nextSample = millis() + SAMPLE_MS;');
    P('  digitalWrite(PIN_HEARTBEAT, !digitalRead(PIN_HEARTBEAT));    /* heartbeat: the loop is alive */');
    P('');
    if (b.ow.length) {
      P('  float tempC[OW_MAX_DEVICES];');
      P('  for (uint8_t i = 0; i < OW_MAX_DEVICES; i++) tempC[i] = owReadTempC(i);');
      P('  owStartAllConversions();                        /* ready for the next sample */');
      P('');
    }
    P('  Serial.print(millis()); Serial.print(\',\');');
    b.map.forEach(function (m) {
      var u = m.key.toUpperCase();
      if (m.kind === 'ads') P('  printValue(adsRead(' + m.addr + ', ' + m.mux + '), 6);                /* ' + m.label + ' */');
      else if (m.kind === 'an') P('  printValue(analogRead(PIN_' + u + ') * (5.0f / 1023.0f), 4);   /* ' + m.label + ' */');
      else if (m.kind === 'ow') P('  printValue(tempC[' + m.index + '], 2);                           /* ' + m.label + ' */');
      else if (m.kind === 'pulse') { P('  noInterrupts(); unsigned long n' + u + ' = count' + u + '; interrupts();'); P('  Serial.print(n' + u + '); Serial.print(\',\');                 /* ' + m.label + ' */'); }
      else if (m.kind === 'hx') P('  printValue(hxReadMedian(PIN_' + u + '_DT, PIN_' + u + '_SCK), 0); /* ' + m.label + ' */');
      else if (m.kind === 'us') P('  printValue(usDistanceMm(PIN_' + u + '_TRIG, PIN_' + u + '_ECHO, ' + (b.ow.length ? 'tempC[0]' : 'NAN') + '), 1);   /* ' + m.label + ' */');
      else if (m.kind === 'din') P('  Serial.print(digitalRead(PIN_' + u + ') == LOW ? 1 : 0); Serial.print(\',\');   /* ' + m.label + ' */');
      else if (m.kind === 'dout') P('  Serial.print(digitalRead(PIN_' + u + ') ? 1 : 0); Serial.print(\',\');         /* ' + m.label + ' commanded state */');
      else if (m.kind === 'uart' && m.sub === 'nmea') {
        P('  printValue(nmeaFix.valid ? nmeaFix.lat : NAN, 6);');
        P('  printValue(nmeaFix.valid ? nmeaFix.lon : NAN, 6);');
        P('  Serial.print(nmeaFix.quality); Serial.print(\',\');       /* fix type travels with the position */');
        P('  Serial.print(nmeaFix.sats); Serial.print(\',\');');
      } else if (m.kind === 'uart' && m.sub === 'ndir') P('  printValue(ndirReadPpm(' + m.port + '), 0);                /* ' + m.label + ' */');
      else if (m.kind === 'uart') P('  printValue(modbusReadRegister(' + m.port + ', MODBUS_SLAVE, MODBUS_REG), 0);   /* ' + m.label + ' */');
    });
    P('  Serial.println();');
    P('}');
    P('');
    return { src: L.join('\n'), cols: cols };
  }

  function platformio(e) {
    var b = board(e), env = b.mega ? 'megaatmega2560' : 'uno';
    return ['; ' + e.id + ' ' + e.title + ' — PlatformIO project file (generated, rev ' + REV + ')',
      '; Build:   pio run', '; Upload:  pio run -t upload', '; Monitor: pio device monitor -b 115200', '',
      '[env:' + env + ']', 'platform = atmelavr', 'board = ' + env, 'framework = arduino',
      'monitor_speed = 115200',
      'build_flags = -Wall -Wextra',
      '; Core libraries only' + (b.ads.length ? ' (Wire)' : '') + ': nothing to download, so this builds offline.',
      '', '; Proteus build: reads analogRead() instead of the I2C ADC',
      '[env:' + env + '_sim]', 'extends = env:' + env, 'build_flags = -Wall -Wextra -DACA_SIM_ANALOG', ''].join('\n');
  }

  /* ---------------------------------------------------------------- 6. Raspberry Pi software.
     Standard library only. It implements the ICD §6 measurement object in full: raw value, processed
     value, unit, calibration version, quality status and source, stored in SQLite and in a daily CSV,
     and served as a local page and a JSON endpoint. */
  function piCode(e) {
    var b = board(e), cols = columns(e), L = [];
    function P(s) { L.push(s); }
    var dev = e.id.toLowerCase();

    P('#!/usr/bin/env python3');
    P('"""' + e.id + ' ' + e.title + ' — measurement service for the Raspberry Pi, rev ' + REV + ' (generated).');
    P('');
    P('Reads the CSV lines the ' + b.mcu + ' prints, validates them, applies the calibration, and stores');
    P('every reading as a full measurement object (ACA-ICD-001 section 6): raw value, processed value,');
    P('unit, calibration version, quality status and source. Nothing is overwritten and nothing is');
    P('silently corrected: a reading outside its plausibility limits is stored with the status');
    P('out_of_range and its raw value intact, so a calibration can be corrected later and the whole');
    P('record recomputed.');
    P('');
    P('Storage, all local (ACA-ICD-001 section 17: interfaces work without internet access):');
    P('  - one CSV file per day, appended and flushed after every line');
    P('  - a SQLite database with one row per reading');
    P('  - a page and a JSON endpoint on the local network');
    P('');
    P('STATUS: syntax-checked only. It has never run against hardware, and no reading it produces has');
    P('been compared with a calibrated instrument.');
    P('');
    P('Usage:');
    P('    python3 ' + pyName(e) + '_service.py --port /dev/ttyACM0');
    P('    python3 ' + pyName(e) + '_service.py --replay sample.csv     # no hardware needed');
    P('"""');
    P('');
    P('import argparse');
    P('import csv');
    P('import datetime');
    P('import json');
    P('import os');
    P('import sqlite3');
    P('import sys');
    P('import threading');
    P('import uuid');
    P('from http.server import BaseHTTPRequestHandler, HTTPServer');
    P('');
    P('EQUIPMENT_ID = "' + e.id + '"');
    P('EQUIPMENT_NAME = "' + e.title.replace(/"/g, '') + '"');
    P('DEVICE_ID = "' + dev + '-001"');
    P('REVISION = "' + REV + '"');
    P('DATA_DIR = os.path.expanduser("~/agrimaker/" + EQUIPMENT_ID)');
    P('DB_PATH = os.path.join(DATA_DIR, "measurements.sqlite3")');
    P('CAL_PATH = os.path.join(DATA_DIR, "calibration.json")');
    P('');
    P('# One entry per CSV column: the sensor it came from, what it measures, and its unit.');
    P('# Generated from the same channel list as the firmware, so the two cannot disagree.');
    P('CHANNELS = [');
    cols.forEach(function (c) {
      P('    {"column": "' + c[0] + '", "sensor_id": "' + c[0].replace(/_[^_]+$/, '') + '", "parameter": "' + c[2].replace(/"/g, '') + '", "unit": "' + c[1] + '"},');
    });
    P(']');
    P('COLUMNS = ["millis"] + [c["column"] for c in CHANNELS]');
    P('');
    P('# Plausibility limits per column. A value outside its limits is kept, with its raw value, and');
    P('# marked out_of_range. Widen these for your own installation rather than deleting them.');
    P('LIMITS = {');
    cols.forEach(function (c) {
      var lim = c[1] === 'V' ? '(-0.5, 5.5)' : c[1] === 'degC' ? '(-55.0, 125.0)' : c[1] === 'counts' ? '(-8388608.0, 8388607.0)'
        : c[1] === 'mm' ? '(0.0, 5000.0)' : c[1] === 'ppm' ? '(0.0, 10000.0)' : c[1] === 'deg' ? '(-180.0, 180.0)'
        : c[1] === 'fix type' ? '(0.0, 8.0)' : c[1] === 'count' ? '(0.0, 64.0)' : c[1] === 'state' ? '(0.0, 1.0)' : '(-1e9, 1e9)';
      P('    "' + c[0] + '": ' + lim + ',');
    });
    P('}');
    P('');
    P('# Default calibration: identity, and honestly labelled as uncalibrated. Edit calibration.json');
    P('# after section 15 of the tutorial; the service reloads it at start-up.');
    P('DEFAULT_CALIBRATION = {');
    P('    "version": "UNCALIBRATED",');
    P('    "date": None,');
    P('    "channels": {');
    cols.forEach(function (c) { P('        "' + c[0] + '": {"slope": 1.0, "offset": 0.0, "unit": "' + c[1] + '"},'); });
    P('    },');
    P('}');
    P('');
    P('latest = {');
    P('    "equipment": EQUIPMENT_ID,');
    P('    "name": EQUIPMENT_NAME,');
    P('    "revision": REVISION,');
    P('    "time": None,');
    P('    "measurements": [],');
    P('    "rejected_lines": 0,');
    P('}');
    P('latest_lock = threading.Lock()');
    P('');
    P('');
    P('def load_calibration():');
    P('    """Read calibration.json, or write the identity default the first time."""');
    P('    os.makedirs(DATA_DIR, exist_ok=True)');
    P('    if not os.path.exists(CAL_PATH):');
    P('        with open(CAL_PATH, "w", encoding="utf-8") as handle:');
    P('            json.dump(DEFAULT_CALIBRATION, handle, indent=2)');
    P('        return DEFAULT_CALIBRATION');
    P('    with open(CAL_PATH, "r", encoding="utf-8") as handle:');
    P('        return json.load(handle)');
    P('');
    P('');
    P('def ensure_db():');
    P('    """Create the measurement table. One row per reading, not per sample: that is what lets a');
    P('    single channel be re-processed without touching the others."""');
    P('    os.makedirs(DATA_DIR, exist_ok=True)');
    P('    conn = sqlite3.connect(DB_PATH)');
    P('    conn.execute(');
    P('        "CREATE TABLE IF NOT EXISTS measurements ("');
    P('        "measurement_id TEXT PRIMARY KEY, device_id TEXT NOT NULL, sensor_id TEXT NOT NULL, "');
    P('        "parameter TEXT NOT NULL, raw_value REAL, processed_value REAL, unit TEXT, "');
    P('        "recorded_at TEXT NOT NULL, device_millis INTEGER, calibration_version TEXT, "');
    P('        "quality_status TEXT NOT NULL, source TEXT NOT NULL)"');
    P('    )');
    P('    conn.execute("CREATE INDEX IF NOT EXISTS measurements_time ON measurements (recorded_at)")');
    P('    conn.execute("CREATE INDEX IF NOT EXISTS measurements_sensor ON measurements (sensor_id)")');
    P('    conn.commit()');
    P('    return conn');
    P('');
    P('');
    P('def parse_line(line):');
    P('    """One CSV line to a dict of raw values. None for comments and malformed lines."""');
    P('    line = line.strip()');
    P('    if not line or line.startswith("#") or line.startswith("millis"):');
    P('        return None');
    P('    fields = [f.strip() for f in line.split(",")]');
    P('    while fields and fields[-1] == "":');
    P('        fields.pop()');
    P('    if len(fields) != len(COLUMNS):');
    P('        return None               # wrong column count: the firmware and this file disagree');
    P('    row = {}');
    P('    for name, text in zip(COLUMNS, fields):');
    P('        if text == "NA":');
    P('            row[name] = None      # the firmware could not take this reading');
    P('            continue');
    P('        try:');
    P('            row[name] = float(text)');
    P('        except ValueError:');
    P('            return None');
    P('    return row');
    P('');
    P('');
    P('def quality_of(column, raw, calibration):');
    P('    """The ICD quality states, decided in the order that matters."""');
    P('    if raw is None:');
    P('        return "sensor_fault"');
    P('    low, high = LIMITS.get(column, (float("-inf"), float("inf")))');
    P('    if not low <= raw <= high:');
    P('        return "out_of_range"');
    P('    if calibration.get("version", "UNCALIBRATED") == "UNCALIBRATED":');
    P('        return "uncalibrated"');
    P('    return "valid"');
    P('');
    P('');
    P('def process(column, raw, calibration):');
    P('    """Apply the linear calibration. The raw value is never modified or discarded."""');
    P('    if raw is None:');
    P('        return None');
    P('    coefficients = calibration.get("channels", {}).get(column, {})');
    P('    slope = float(coefficients.get("slope", 1.0))');
    P('    offset = float(coefficients.get("offset", 0.0))');
    P('    return raw * slope + offset');
    P('');
    P('');
    P('def build_measurements(row, calibration, source):');
    P('    """One sample becomes one measurement object per channel (ICD section 6)."""');
    P('    now = datetime.datetime.now().isoformat(timespec="seconds")');
    P('    out = []');
    P('    for channel in CHANNELS:');
    P('        column = channel["column"]');
    P('        raw = row.get(column)');
    P('        status = quality_of(column, raw, calibration)');
    P('        out.append({');
    P('            "measurementId": str(uuid.uuid4()),');
    P('            "deviceId": DEVICE_ID,');
    P('            "sensorId": channel["sensor_id"],');
    P('            "parameter": channel["parameter"],');
    P('            "rawValue": raw,');
    P('            "processedValue": process(column, raw, calibration) if status in ("valid", "uncalibrated") else None,');
    P('            "unit": channel["unit"],');
    P('            "timestamp": now,');
    P('            "deviceMillis": int(row.get("millis") or 0),');
    P('            "calibrationVersion": calibration.get("version", "UNCALIBRATED"),');
    P('            "qualityStatus": status,');
    P('            "source": source,');
    P('        })');
    P('    return now, out');
    P('');
    P('');
    P('def store(conn, writer, now, measurements, row):');
    P('    """Write to the database and the daily CSV. Both, every time."""');
    P('    conn.executemany(');
    P('        "INSERT INTO measurements (measurement_id, device_id, sensor_id, parameter, raw_value, "');
    P('        "processed_value, unit, recorded_at, device_millis, calibration_version, quality_status, "');
    P('        "source) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",');
    P('        [(m["measurementId"], m["deviceId"], m["sensorId"], m["parameter"], m["rawValue"],');
    P('          m["processedValue"], m["unit"], m["timestamp"], m["deviceMillis"],');
    P('          m["calibrationVersion"], m["qualityStatus"], m["source"]) for m in measurements],');
    P('    )');
    P('    conn.commit()');
    P('    writer.writerow([now] + [row.get(c) if row.get(c) is not None else "NA" for c in COLUMNS])');
    P('    with latest_lock:');
    P('        latest["time"] = now');
    P('        latest["measurements"] = measurements');
    P('');
    P('');
    P('class Handler(BaseHTTPRequestHandler):');
    P('    """A page and a JSON endpoint on the local network. No internet is used or needed."""');
    P('');
    P('    def do_GET(self):   # noqa: N802 (the name is fixed by the base class)');
    P('        with latest_lock:');
    P('            snapshot = json.dumps(latest, indent=2)');
    P('            rows = list(latest["measurements"])');
    P('            when = latest["time"]');
    P('        if self.path.startswith("/api"):');
    P('            body, ctype = snapshot, "application/json"');
    P('        else:');
    P('            cells = "".join(');
    P('                "<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>"');
    P('                % (m["parameter"], m["rawValue"], m["processedValue"], m["unit"], m["qualityStatus"])');
    P('                for m in rows');
    P('            )');
    P('            body = (');
    P('                "<!DOCTYPE html><meta charset=utf-8><title>%s</title>"');
    P('                "<h1>%s</h1><p>Equipment %s, revision %s. Last sample: %s</p>"');
    P('                "<table border=1 cellpadding=4><tr><th>Parameter</th><th>Raw</th>"');
    P('                "<th>Processed</th><th>Unit</th><th>Quality</th></tr>%s</table>"');
    P('                "<p>Refresh for the next sample. Values marked uncalibrated have had no "');
    P('                "calibration applied, and must not be reported as measurements.</p>"');
    P('                % (EQUIPMENT_NAME, EQUIPMENT_NAME, EQUIPMENT_ID, REVISION, when, cells)');
    P('            )');
    P('            ctype = "text/html; charset=utf-8"');
    P('        data = body.encode("utf-8")');
    P('        self.send_response(200)');
    P('        self.send_header("Content-Type", ctype)');
    P('        self.send_header("Content-Length", str(len(data)))');
    P('        self.end_headers()');
    P('        self.wfile.write(data)');
    P('');
    P('    def log_message(self, fmt, *args):');
    P('        pass        # keep the console clear for the measurement output');
    P('');
    P('');
    P('def serve(port):');
    P('    server = HTTPServer(("0.0.0.0", port), Handler)');
    P('    thread = threading.Thread(target=server.serve_forever, daemon=True)');
    P('    thread.start()');
    P('    print("Local page on http://<this-pi>:%d/  (JSON at /api)" % port)');
    P('');
    P('');
    P('def open_source(args):');
    P('    """The serial port, or a saved file so the service can be tested with no hardware."""');
    P('    if args.replay:');
    P('        return open(args.replay, "r", encoding="utf-8"), "simulated"');
    P('    try:');
    P('        import serial          # pyserial, needed only for real hardware');
    P('    except ImportError:');
    P('        sys.exit("pyserial is not installed: sudo apt install python3-serial")');
    P('    return serial.serial_for_url(args.port, baudrate=args.baud, timeout=5), "physical"');
    P('');
    P('');
    P('def main():');
    P('    parser = argparse.ArgumentParser(description="AgriMaker measurement service for " + EQUIPMENT_ID)');
    P('    parser.add_argument("--port", default="/dev/ttyACM0")');
    P('    parser.add_argument("--baud", type=int, default=115200)');
    P('    parser.add_argument("--replay", help="read a saved CSV file instead of the serial port")');
    P('    parser.add_argument("--http", type=int, default=8080)');
    P('    args = parser.parse_args()');
    P('');
    P('    calibration = load_calibration()');
    P('    print("Calibration version: %s" % calibration.get("version"))');
    P('    conn = ensure_db()');
    P('    serve(args.http)');
    P('    source_handle, source_kind = open_source(args)');
    P('    day = None');
    P('    handle = None');
    P('    writer = None');
    P('    rejected = 0');
    P('    try:');
    P('        for raw_line in source_handle:');
    P('            if isinstance(raw_line, bytes):');
    P('                raw_line = raw_line.decode("utf-8", "replace")');
    P('            row = parse_line(raw_line)');
    P('            if row is None:');
    P('                rejected += 1');
    P('                with latest_lock:');
    P('                    latest["rejected_lines"] = rejected');
    P('                continue');
    P('            today = datetime.date.today().isoformat()');
    P('            if today != day:');
    P('                if handle:');
    P('                    handle.close()');
    P('                path = os.path.join(DATA_DIR, "%s_%s.csv" % (EQUIPMENT_ID, today))');
    P('                new_file = not os.path.exists(path)');
    P('                handle = open(path, "a", newline="", encoding="utf-8")');
    P('                writer = csv.writer(handle)');
    P('                if new_file:');
    P('                    writer.writerow(["recorded_at"] + COLUMNS)');
    P('                day = today');
    P('            now, measurements = build_measurements(row, calibration, source_kind)');
    P('            store(conn, writer, now, measurements, row)');
    P('            handle.flush()      # survive a power cut: never buffer a sample away');
    P('    except KeyboardInterrupt:');
    P('        print("\\nStopped by the user. %d lines rejected." % rejected)');
    P('    finally:');
    P('        if handle:');
    P('            handle.close()');
    P('        conn.close()');
    P('');
    P('');
    P('if __name__ == "__main__":');
    P('    main()');
    P('');
    return L.join('\n');
  }

  function systemd(e) {
    return ['# /etc/systemd/system/agrimaker-' + e.id.toLowerCase() + '.service',
      '# sudo systemctl enable --now agrimaker-' + e.id.toLowerCase(),
      '', '[Unit]', 'Description=AgriMaker measurement service for ' + e.title + ' (' + e.id + ')',
      'After=multi-user.target', '',
      '[Service]', 'Type=simple', 'User=pi',
      'ExecStart=/usr/bin/python3 /home/pi/agrimaker/' + pyName(e) + '_service.py --port /dev/ttyACM0',
      'Restart=always', 'RestartSec=10', '',
      '[Install]', 'WantedBy=multi-user.target', ''].join('\n');
  }
  function piInstall(e) {
    var cols = columns(e);
    var sample = ['1000'].concat(cols.map(function (c) { return c[1] === 'V' ? '2.5000' : c[1] === 'degC' ? '21.50' : c[1] === 'state' ? '0' : c[1] === 'fix type' ? '1' : '0'; })).join(',');
    return ['# Raspberry Pi OS — one-time setup. Nothing is downloaded after this step.',
      'sudo apt update && sudo apt install -y python3-serial',
      'mkdir -p ~/agrimaker && cd ~/agrimaker',
      '# copy ' + pyName(e) + '_service.py here, then test it with no hardware at all:',
      'printf \'millis,' + cols.map(function (c) { return c[0]; }).join(',') + '\\n' + sample + '\\n\' > sample.csv',
      'python3 ' + pyName(e) + '_service.py --replay sample.csv',
      '# with the ' + board(e).mcu + ' connected:',
      'ls /dev/ttyACM*            # find the port',
      'python3 ' + pyName(e) + '_service.py --port /dev/ttyACM0',
      '# the calibration file is created on first run; edit it after section 15:',
      'cat ~/agrimaker/' + e.id + '/calibration.json',
      ''].join('\n');
  }

  /* ---------------------------------------------------------------- wiring, pins, BOM */
  function wiring(e) {
    var b = board(e), rows = [];
    b.map.forEach(function (m) {
      if (m.kind === 'pi') { rows.push([m.label, 'USB or camera ribbon to the Raspberry Pi', m.at, m.note]); return; }
      if (m.kind === 'ads') rows.push([m.label, 'Signal, supply and ground on a 3-way terminal', m.at + ' via a 10 k\u03a9 series resistor', m.note]);
      else if (m.kind === 'an') rows.push([m.label, 'Signal, supply and ground on a 3-way terminal', m.at + ' via a 10 k\u03a9 series resistor', m.note]);
      else if (m.kind === 'ow') rows.push([m.label, 'Red +5 V, yellow data, black ground', m.at + ', 4.7 k\u03a9 pull-up', m.note]);
      else if (m.kind === 'pulse') rows.push([m.label, 'Volt-free contact, two wires', m.at + ', pulled up, 100 nF at the terminal', m.note]);
      else if (m.kind === 'hx') rows.push([m.label, 'Load cell bridge: E+, E\u2212, A+, A\u2212', m.at, m.note]);
      else if (m.kind === 'us') rows.push([m.label, 'VCC, TRIG, ECHO, GND', m.at, m.note]);
      else if (m.kind === 'uart' && m.sub === 'modbus') rows.push([m.label, 'RS485 pair A and B, plus screen', m.at + ' through the transceiver', m.note]);
      else if (m.kind === 'uart') rows.push([m.label, 'VCC, TX, RX, GND — sensor TX to board RX', m.at, m.note]);
      else if (m.kind === 'din') rows.push([m.label, 'Volt-free contact to ground', m.at, m.note]);
      else if (m.kind === 'dout') rows.push([m.label, 'Load supply and switched return', m.at + ', flyback diode at the load', m.note]);
    });
    rows.push(['Heartbeat LED', 'On the board', 'D' + PINS.led, 'If it stops blinking the loop has stopped, whatever the last reading said']);
    rows.push(['USB', '5 V and serial', 'Raspberry Pi USB port', 'The only supply for the logic; keep it out of any wet area']);
    return rows;
  }
  function pinTable(e) {
    var b = board(e), rows = [];
    b.map.forEach(function (m) { if (m.kind !== 'pi') rows.push([m.at, m.label, m.kind === 'dout' ? 'Output' : m.kind === 'din' || m.kind === 'pulse' ? 'Input, pulled up' : m.kind === 'ads' ? 'ADC input (external)' : m.kind === 'an' ? 'Analog input' : m.kind === 'ow' ? 'Bidirectional (1-Wire)' : m.kind === 'uart' ? 'Serial port' : 'Digital', m.unit]); });
    rows.push(['D' + PINS.led, 'Heartbeat indicator', 'Output', 'state']);
    if (b.adsCount) rows.push([b.sda + ' / ' + b.scl, 'I2C bus to the ADS1115 board' + (b.adsCount > 1 ? 's' : ''), 'Bidirectional', '\u2014']);
    return rows;
  }
  function bom(e) {
    var b = board(e), rows = [];
    function add(item, qty, group, why) { rows.push([item, qty, group, why]); }
    add(b.mcu, 1, 'Electronics', 'Chosen for the channel count: ' + e.ch.length + ' channels' + (b.mega ? ', and a Mega is needed for the serial ports and the pin count' : ' fit on an Uno'));
    for (var i = 0; i < b.adsCount; i++) add('ADS1115 16-bit ADC breakout, address ' + ADS_ADDR[i], 1, 'Electronics', 'Precision channels: 125 \u00b5V per count instead of 4.9 mV');
    if (b.ow.length) add('DS18B20 digital temperature probe, stainless sheath', b.ow.length, 'Sensors', 'One per temperature channel, each with its own ROM code');
    if (b.ow.length) add('4.7 k\u03a9 resistor', 1, 'Electronics', '1-Wire pull-up');
    if (b.hx.length) add('HX711 load cell amplifier board', b.hx.length, 'Electronics', '24-bit bridge amplifier');
    if (b.hx.length) add('Load cell with its rated capacity and overload stops', b.hx.length, 'Sensors', 'Sized for the measurement range, not for the sample');
    if (b.us.length) add('Ultrasonic distance module', b.us.length, 'Sensors', 'Non-contact distance');
    if (b.uart.filter(function (m) { return m.sub === 'modbus'; }).length) { add('RS485 transceiver board', 1, 'Electronics', 'Industrial bus interface'); add('120 \u03a9 termination resistor', 2, 'Electronics', 'One at each end of the line, and nowhere else'); }
    if (b.uart.filter(function (m) { return m.sub === 'nmea'; }).length) add('GNSS receiver with antenna', 1, 'Sensors', 'NMEA output; the antenna position is the measurement');
    if (b.uart.filter(function (m) { return m.sub === 'ndir'; }).length) add('NDIR gas module with a serial output', 1, 'Sensors', 'Selective and stable, with a documented frame');
    if (b.an.length) add('Analog sensor modules for: ' + b.an.map(function (m) { return m.label; }).join(', '), b.an.length, 'Sensors', 'One per analog channel');
    if (b.dout.length) { add('Low-side driver (MOSFET or ULN2003) and flyback diode', b.dout.length, 'Electronics', 'Nothing is switched directly from a microcontroller pin'); add('Separate supply for the switched loads', 1, 'Electronics', 'Load current must not share the signal ground'); }
    if (b.pulse.length) add('100 nF capacitor and 10 k\u03a9 pull-up per pulse input', b.pulse.length, 'Electronics', 'Hardware debounce at the terminal');
    if (b.pi.length) add('Raspberry Pi camera or USB camera, with its mount', b.pi.length, 'Sensors', 'Imaging channel; the mount is part of the calibration');
    add('Raspberry Pi 4 Model B, 32 GB card and 5 V supply', 1, 'Electronics', 'Runs the measurement service, the database and the local page');
    add('Screw terminal blocks, 2.54 mm headers and ferrules', 1, 'Electronics', 'Every field wire on a terminal, never soldered to the board');
    add('Prototype or made PCB with test points', 1, 'Electronics', 'From the generated netlist');
    add('Enclosure, cable glands, labels and standoffs', 1, 'Mechanical', 'Sized by the FreeCAD macro from this channel list');
    add('Calibration references for this measurement', 1, 'Calibration', 'See section 15: without them the instrument produces numbers, not measurements');
    return rows;
  }

  /* ---------------------------------------------------------------- hashes for the release manifest */
  function sha256(str) {
    /* Small, dependency-free SHA-256 over the UTF-8 bytes of str. */
    var K = [], H = [], i, j, p = 2, n = 0;
    function frac(x, bits) { return Math.floor((x - Math.floor(x)) * Math.pow(2, bits)) >>> 0; }
    while (n < 64) {
      var isPrime = true;
      for (j = 2; j * j <= p; j++) if (p % j === 0) { isPrime = false; break; }
      if (isPrime) { if (n < 8) H[n] = frac(Math.pow(p, 1 / 2), 32); K[n] = frac(Math.pow(p, 1 / 3), 32); n++; }
      p++;
    }
    var bytes = unescape(encodeURIComponent(str)), len = bytes.length, words = [];
    for (i = 0; i < len; i++) words[i >> 2] = (words[i >> 2] || 0) | (bytes.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
    words[len >> 2] = (words[len >> 2] || 0) | 0x80 << (24 - (len % 4) * 8);
    var total = ((len + 8) >> 6) + 1, w = new Array(total * 16);
    for (i = 0; i < total * 16; i++) w[i] = words[i] || 0;
    w[total * 16 - 1] = len * 8;
    var h = H.slice();
    function rotr(x, k) { return (x >>> k) | (x << (32 - k)); }
    for (i = 0; i < total; i++) {
      var s = w.slice(i * 16, i * 16 + 16), a = h[0], b = h[1], c = h[2], d = h[3], ee = h[4], f = h[5], g = h[6], hh = h[7];
      for (j = 0; j < 64; j++) {
        if (j >= 16) {
          var s0 = rotr(s[j - 15], 7) ^ rotr(s[j - 15], 18) ^ (s[j - 15] >>> 3);
          var s1 = rotr(s[j - 2], 17) ^ rotr(s[j - 2], 19) ^ (s[j - 2] >>> 10);
          s[j] = (s[j - 16] + s0 + s[j - 7] + s1) >>> 0;
        }
        var S1 = rotr(ee, 6) ^ rotr(ee, 11) ^ rotr(ee, 25), chv = (ee & f) ^ (~ee & g);
        var t1 = (hh + S1 + chv + K[j] + s[j]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        hh = g; g = f; f = ee; ee = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h = [(h[0] + a) >>> 0, (h[1] + b) >>> 0, (h[2] + c) >>> 0, (h[3] + d) >>> 0, (h[4] + ee) >>> 0, (h[5] + f) >>> 0, (h[6] + g) >>> 0, (h[7] + hh) >>> 0];
    }
    return h.map(function (x) { return ('00000000' + x.toString(16)).slice(-8); }).join('');
  }

  /* ---------------------------------------------------------------- assembly */
  function build(item) {
    var e = typeof item === 'string' ? A.item(item) : item;
    if (!e) return null;
    var b = board(e), fc = freecad(e), nl = netlist(e), fw = firmware(e), P = prefix(e);
    return {
      item: e, prefix: P, version: VERSION, revision: REV, board: b, arch: A.arch[e.arch] || null,
      architecture: architecture(e),
      cad: { parts: cadParts(e), macro: fc.src, params: fc.params, file: P + '-MEC-000-layout.FCMacro' },
      pcb: { netlist: nl.src, comps: nl.comps, rules: pcbRules(e), wiring: wiring(e), pins: pinTable(e), file: P + '-ELE-001.net' },
      sim: { proteus: proteusSteps(e), spice: spice(e), file: P + '-SIM-001.cir' },
      fw: { src: fw.src, cols: fw.cols, ini: platformio(e), file: 'src/main.cpp' },
      pi: { src: piCode(e), unit: systemd(e), install: piInstall(e), file: pyName(e) + '_service.py' },
      bom: bom(e)
    };
  }
  function files(c) {
    return [[c.prefix + '-MEC-000-layout.FCMacro', c.cad.macro, 'FreeCAD parametric layout macro'],
      [c.prefix + '-ELE-001.net', c.pcb.netlist, 'KiCad netlist (schematic connectivity)'],
      [c.prefix + '-SIM-001.cir', c.sim.spice, 'ngspice netlist: analog front end'],
      ['src/main.cpp', c.fw.src, 'Arduino firmware'],
      ['platformio.ini', c.fw.ini, 'PlatformIO project file'],
      [c.pi.file, c.pi.src, 'Raspberry Pi measurement service'],
      ['agrimaker-' + c.item.id.toLowerCase() + '.service', c.pi.unit, 'systemd unit']];
  }

  AR.acaEng = { build: build, files: files, sha256: sha256, columns: columns, board: board,
    version: VERSION, revision: REV, pins: PINS, adsAddr: ADS_ADDR };
})();
