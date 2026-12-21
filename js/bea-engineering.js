/* AgroRobot Academy — BioEnergy Academy engineering generator.
   For each project in AR.bea.projects it builds the engineering files the SRS asks for (FR-012):
   system architecture, CAD (SolidWorks naming plan + a parametric FreeCAD macro), electronics
   (KiCad netlist and a connection table), simulation (Proteus build steps and a runnable ngspice
   netlist), Arduino firmware and Raspberry Pi software, all from the project's own channel list.
   Nothing here has been built. Firmware and Python are syntax/compile-checked only; see js/data-bea-builds.js.
   Exposes AR.beaEng = { build(project), files(project), sha256 }. No DOM code. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  if (!AR.bea) return;
  var VERSION = '1.0.0', REV = '0.1.0';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function prefix(p) { return 'BEA' + (p.n < 10 ? '0' : '') + p.n; }
  function pyName(p) { return p.slug.replace(/-/g, '_'); }
  function chOf(p, kind) { return p.ch.filter(function (c) { return c[2] === kind; }); }

  /* ---------------------------------------------------------------- pin and address map */
  /* Fixed allocation, so the firmware, the netlist and the wiring table always agree. */
  var PINS = {
    onewire: 4,        // DS18B20 1-Wire bus (4.7 kΩ pull-up to 3.3 V)
    pulse: 2,          // gas counter, INT0, pulled up, switch to GND
    ph: 'A0',          // pH amplifier output
    light: 'A1',       // light sensor output
    aux: 'A2',         // spare analog (soil moisture, pressure transmitter via 250 Ω)
    relayIn: 3,        // volt-free alarm contact, pulled up
    led: 13,           // heartbeat
    sda: 'SDA (Mega 20, Uno A4)', scl: 'SCL (Mega 21, Uno A5)'
  };
  var ADS_ADDR = ['0x48', '0x49'];   // ADDR to GND, ADDR to VDD
  function cellMap(p) {
    return chOf(p, 'cell').map(function (c, i) {
      return { key: c[0], label: c[1], note: c[3], board: i < 2 ? 0 : 1, mux: i % 2, addr: ADS_ADDR[i < 2 ? 0 : 1], in: 'AIN' + (i % 2 ? '2/AIN3' : '0/AIN1') };
    });
  }
  function board(p) {
    var cells = cellMap(p);
    return {
      cells: cells, adsCount: Math.min(2, Math.max(1, Math.ceil(cells.length / 2))),
      temps: chOf(p, 'temp').length, hasPh: chOf(p, 'ph').length > 0, hasGas: chOf(p, 'gas').length > 0,
      hasLight: chOf(p, 'light').length > 0, hasRelay: chOf(p, 'relay').length > 0,
      hasAux: chOf(p, 'an').length > 0, aux: chOf(p, 'an'),
      mcu: p.ch.length > 5 ? 'Arduino Mega 2560 Rev3' : 'Arduino Uno Rev3'
    };
  }

  /* ---------------------------------------------------------------- 1. system architecture */
  function architecture(p) {
    var b = board(p), rows = [], L = [];
    b.cells.forEach(function (c) { rows.push([c.label, 'load resistor', 'ADS1115 ' + c.addr + ' ' + c.in]); });
    if (b.temps) rows.push(['Temperature probe' + (b.temps > 1 ? 's (' + b.temps + ')' : ''), '1-Wire bus', 'D' + PINS.onewire + ' (4.7 k' + '\u03a9' + ' pull-up)']);
    if (b.hasPh) rows.push(['pH electrode', 'pH amplifier board', PINS.ph]);
    if (b.hasGas) rows.push(['Gas counter', 'volt-free contact', 'D' + PINS.pulse + ' (INT0)']);
    if (b.hasLight) rows.push(['Light sensor', 'analog output', PINS.light]);
    if (b.hasAux) rows.push([b.aux[0][1], 'analog output', PINS.aux]);
    if (b.hasRelay) rows.push(['Alarm contact (monitoring)', 'volt-free contact', 'D' + PINS.relayIn]);

    var w1 = 10, w2 = 10, w3 = 10;
    rows.forEach(function (r) { w1 = Math.max(w1, r[0].length); w2 = Math.max(w2, r[1].length); w3 = Math.max(w3, r[2].length); });
    function line(a, b2, c2) { return '  | ' + pad(a, w1) + ' | ' + pad(b2, w2) + ' | ' + pad(c2, w3) + ' |'; }
    function rule() { return '  +' + Array(w1 + 3).join('-') + '+' + Array(w2 + 3).join('-') + '+' + Array(w3 + 3).join('-') + '+'; }

    L.push(p.title + ' — signal architecture (rev ' + REV + ', generated)');
    L.push('');
    L.push('  WHAT IS MEASURED              THROUGH                 ARRIVES AT');
    L.push(rule());
    L.push(line('In the experiment', 'Via', 'On the ' + b.mcu.replace('Arduino ', '')));
    L.push(rule());
    rows.forEach(function (r) { L.push(line(r[0], r[1], r[2])); });
    L.push(rule());
    L.push('');
    L.push('  ' + b.mcu + '  --USB serial, 115200 baud-->  Raspberry Pi 4');
    L.push('');
    L.push('  The Pi stores every sample twice and shows it on the local network:');
    L.push('    - one CSV file per day, appended and flushed after every line');
    L.push('    - a SQLite database (the database the SRS recommends)');
    L.push('    - a small web page on the local network; no internet is used');
    L.push('');
    L.push('  Power:   5 V over USB from the Pi. Nothing mains-powered in the wet area.');
    L.push('  Grounds: one star point at the logger; every cell ground returns there.');
    L.push('  Missing readings are written as NA, never as a made-up number.');
    if (p.risk !== 'low') L.push('  Safety:  gas detection and pressure relief are separate certified devices, not this logger.');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- 2. CAD */
  function cadParts(p) {
    var b = board(p), P = prefix(p), rows = [];
    function add(n, t, d) { rows.push([P + '-MEC-' + n, t, d]); }
    add('001', 'part', 'Reactor vessel envelope (bought: ' + (p.bom[0] ? p.bom[0][0] : 'vessel') + ')');
    add('002', 'part', 'Electrode plate / felt, with collector slot');
    add('003', 'part', 'Electrode holder, 3D printed PETG');
    add('004', 'part', 'Lid with sensor and cable openings');
    add('005', 'part', 'Logger enclosure with gland plate');
    if (b.temps) add('006', 'part', 'Probe clamp for the temperature probe');
    add('100', 'assembly', 'Reactor assembly');
    add('200', 'assembly', 'Measurement assembly (enclosure, board, glands)');
    add('900', 'drawing', 'Dimensioned drawings, one sheet per made part');
    return rows;
  }
  function freecad(p) {
    var b = board(p), P = prefix(p);
    var vol = /digester|dual/.test(p.slug) ? 1 : /algae|enzym/.test(p.slug) ? 0.1 : 10;   // litres, nominal
    var d = Math.round(Math.cbrt(vol * 1e6 / Math.PI * 4 / 1.4) );                        // ~1.4 : 1 height : diameter
    var h = Math.round(d * 1.4);
    var pr = [['vessel_d', d], ['vessel_h', h], ['wall_t', 3], ['electrode_w', /algae|enzym/.test(p.slug) ? 50 : 100], ['electrode_h', /algae|enzym/.test(p.slug) ? 50 : 100],
      ['electrode_t', 5], ['electrode_gap', /dual/.test(p.slug) ? 20 : 100], ['box_l', 200], ['box_w', 150], ['box_h', 100], ['gland_d', 12.5]];
    var L = ['"""' + p.title + ' — FreeCAD parametric layout macro, rev ' + REV + ' (generated).',
      '', 'STATUS: generated and syntax-checked; not yet run in FreeCAD. Run it from Macro > Macros… in FreeCAD 1.0.',
      'It builds envelope solids driven by a Params spreadsheet: the vessel, the two electrodes at their',
      'spacing, and the logger enclosure. Replace each envelope with the real part model as the design settles.',
      'Nominal working volume: ' + vol + ' L. Change vessel_d and vessel_h for your own vessel.', '"""',
      'import FreeCAD as App', '', 'DOC_NAME = "' + P + '_MEC_000_layout"', 'PARAMS = [',
      pr.map(function (x) { return '    ("' + x[0] + '", ' + x[1] + '),'; }).join('\n'), ']', '',
      'doc = App.newDocument(DOC_NAME)', 'sheet = doc.addObject("Spreadsheet::Sheet", "Params")',
      'for row, (name, value) in enumerate(PARAMS, start=1):', '    sheet.set("A%d" % row, name)',
      '    sheet.set("B%d" % row, "%s mm" % value)', '    sheet.setAlias("B%d" % row, name)', 'doc.recompute()', '',
      'def cyl(name, r, h, z):', '    o = doc.addObject("Part::Cylinder", name)',
      '    o.setExpression("Radius", "Params.%s" % r)', '    o.setExpression("Height", "Params.%s" % h)',
      '    o.Placement.Base.z = z', '    return o', '',
      'def box(name, l, w, h, x, y, z):', '    o = doc.addObject("Part::Box", name)',
      '    for attr, expr in (("Length", l), ("Width", w), ("Height", h)):', '        o.setExpression(attr, expr)',
      '    o.setExpression("Placement.Base.x", x)', '    o.setExpression("Placement.Base.y", y)',
      '    o.setExpression("Placement.Base.z", z)', '    return o', '',
      '# Vessel envelope (outer): radius is half the diameter.',
      'vessel = doc.addObject("Part::Cylinder", "Vessel")',
      'vessel.setExpression("Radius", "Params.vessel_d / 2")',
      'vessel.setExpression("Height", "Params.vessel_h")', '',
      '# Electrodes: anode low, cathode above it, separated by electrode_gap.',
      'box("Anode", "Params.electrode_w", "Params.electrode_t", "Params.electrode_h",',
      '    "-Params.electrode_w / 2", "-Params.electrode_t / 2", "Params.wall_t + 10 mm")',
      'box("Cathode", "Params.electrode_w", "Params.electrode_t", "Params.electrode_h",',
      '    "-Params.electrode_w / 2", "-Params.electrode_t / 2", "Params.wall_t + 10 mm + Params.electrode_gap")', '',
      '# Logger enclosure, offset beside the vessel; gland holes go in the bottom face only.',
      'box("Enclosure", "Params.box_l", "Params.box_w", "Params.box_h",',
      '    "Params.vessel_d / 2 + 80 mm", "-Params.box_w / 2", "0 mm")', '',
      'doc.recompute()', 'try:', '    import FreeCADGui', '    FreeCADGui.activeDocument().activeView().viewAxonometric()',
      '    FreeCADGui.SendMsgToActiveView("ViewFit")', 'except Exception:', '    pass',
      'print("Built %s: vessel %s x %s mm, electrode gap %s mm" % (DOC_NAME, ' + d + ', ' + h + ', ' + pr[6][1] + '))', ''];
    return { src: L.join('\n'), params: pr, vol: vol };
  }

  /* ---------------------------------------------------------------- 3. electronics: KiCad netlist */
  function netlist(p) {
    var b = board(p), P = prefix(p), comps = [], nets = {};
    function C(ref, val, foot, desc) { comps.push({ ref: ref, val: val, foot: foot, desc: desc }); }
    function N(name, pins) { nets[name] = pins; }
    C('A1', b.mcu, 'Module:Arduino', 'Microcontroller board, 5 V');
    for (var i = 0; i < b.adsCount; i++) C('U' + (i + 1), 'ADS1115', 'Module:ADS1115_breakout', '16-bit ADC, I2C address ' + ADS_ADDR[i] + ', differential inputs');
    b.cells.forEach(function (c, i) {
      C('R' + (i + 1), '1k 1% metal film', 'Terminal:screw_2', 'External load resistor for ' + c.label);
      C('J' + (i + 1), 'Screw terminal 2-way', 'Terminal:screw_2', 'Electrodes: ' + c.note);
    });
    var jn = b.cells.length;
    if (b.temps) { C('R' + (b.cells.length + 1), '4k7', 'R_0805', '1-Wire pull-up to +3V3'); C('J' + (++jn), 'Screw terminal 3-way', 'Terminal:screw_3', 'DS18B20 bus: +3V3, DQ, GND'); }
    if (b.hasPh) C('J' + (++jn), 'pH amplifier header', 'PinHeader_1x03', 'pH board: VCC, OUT, GND');
    if (b.hasGas) { C('J' + (++jn), 'Screw terminal 2-way', 'Terminal:screw_2', 'Gas counter contact'); C('C1', '100n', 'C_0805', 'Debounce capacitor on the pulse input'); }
    if (b.hasLight) C('J' + (++jn), 'Screw terminal 3-way', 'Terminal:screw_3', 'Light sensor: VCC, OUT, GND');
    if (b.hasAux) C('J' + (++jn), 'Screw terminal 3-way', 'Terminal:screw_3', b.aux[0][1] + ': VCC, OUT, GND');
    if (b.hasRelay) C('J' + (++jn), 'Screw terminal 2-way', 'Terminal:screw_2', 'Volt-free alarm contact (monitoring only)');
    C('J' + (++jn), 'USB-B', 'USB_B', 'Power and serial to the Raspberry Pi');

    N('GND', ['A1 GND'].concat(b.cells.map(function (c, i) { return 'J' + (i + 1) + ' 2'; })));
    N('+5V', ['A1 5V', 'J' + jn + ' VBUS']);
    N('+3V3', ['A1 3V3'].concat(b.temps ? ['R' + (b.cells.length + 1) + ' 1'] : []));
    N('SDA', ['A1 ' + PINS.sda].concat(comps.filter(function (c) { return c.val === 'ADS1115'; }).map(function (c) { return c.ref + ' SDA'; })));
    N('SCL', ['A1 ' + PINS.scl].concat(comps.filter(function (c) { return c.val === 'ADS1115'; }).map(function (c) { return c.ref + ' SCL'; })));
    b.cells.forEach(function (c, i) {
      N('CELL' + (i + 1) + '_P', ['J' + (i + 1) + ' 1', 'R' + (i + 1) + ' 1', 'U' + (c.board + 1) + ' ' + c.in.split('/')[0]]);
      N('CELL' + (i + 1) + '_N', ['J' + (i + 1) + ' 2', 'R' + (i + 1) + ' 2', 'U' + (c.board + 1) + ' ' + c.in.split('/')[1]]);
    });
    if (b.temps) N('OW_DQ', ['A1 D' + PINS.onewire, 'R' + (b.cells.length + 1) + ' 2', 'J' + (b.cells.length + 1) + ' 2']);
    if (b.hasPh) N('PH_OUT', ['A1 ' + PINS.ph]);
    if (b.hasGas) N('PULSE', ['A1 D' + PINS.pulse, 'C1 1']);
    if (b.hasLight) N('LIGHT_OUT', ['A1 ' + PINS.light]);
    if (b.hasAux) N('AUX_OUT', ['A1 ' + PINS.aux]);
    if (b.hasRelay) N('ALARM_IN', ['A1 D' + PINS.relayIn]);

    var L = ['(export (version "E")', '  (design', '    (source "' + P + '-ELE-001.kicad_sch")', '    (date "generated, rev ' + REV + '")',
      '    (tool "AgroRobot BEA engineering generator ' + VERSION + '")', '    (sheet (number "1") (name "/") (tstamps "/")))', '  (components'];
    comps.forEach(function (c) {
      L.push('    (comp (ref "' + c.ref + '")', '      (value "' + c.val + '")', '      (footprint "' + c.foot + '")', '      (description "' + c.desc + '")) ');
    });
    L.push('  )', '  (nets');
    Object.keys(nets).forEach(function (n, i) {
      L.push('    (net (code "' + (i + 1) + '") (name "' + n + '")');
      nets[n].forEach(function (pin) { var s = pin.split(' '); L.push('      (node (ref "' + s[0] + '") (pin "' + s.slice(1).join(' ') + '"))'); });
      L.push('    )');
    });
    L.push('  )', ')', '');
    return { src: L.join('\n'), comps: comps, nets: nets };
  }
  var PCB_RULES = [
    'Two layers are enough. Keep the analog section (ADS1115, load resistors, cell terminals) on one side of the board and the USB and power on the other.',
    'One ground pour, with the analog returns joined to it at a single point beside the ADC. Do not run digital tracks under the ADC inputs.',
    'Cell inputs: differential pairs routed together, as short as the layout allows, with no via in one line of the pair only.',
    'Track width: 0.25 mm for signals, 0.5 mm or wider for 5 V and ground. Clearance 0.2 mm (easily made by any board house).',
    'Put the load resistors on screw terminals or sockets, not soldered: a polarisation sweep means changing them.',
    'Label every terminal in the silkscreen with the channel name used in the firmware and the CSV header.',
    'Add two mounting holes with a ground connection for the enclosure standoffs, and a test point for 5 V, 3V3 and GND.'
  ];

  /* ---------------------------------------------------------------- 4. simulation: Proteus + ngspice */
  function proteusSteps(p) {
    var b = board(p);
    return ['Open Proteus and start a new project with a schematic sheet; no PCB layout is needed for the simulation.',
      'Place the ' + (b.mcu.indexOf('Mega') !== -1 ? 'ARDUINO MEGA2560' : 'ARDUINO UNO') + ' model from the Proteus Arduino library (Proteus VSM licence required).',
      'Model each cell as a voltage source in series with a resistor: the source is the open-circuit voltage you measured, the resistor is the internal resistance from the polarisation curve. This is the Thévenin model; it reproduces the electrical behaviour, not the biology.',
      'Place the load resistor across each source and connect the pair to the analog input used in the firmware.',
      'Proteus has no ADS1115 model in the standard libraries. For the simulation, feed the signal to an analog pin of the Arduino instead and build the sketch with BEA_SIM_ANALOG defined, so the same code reads analogRead() instead of the I2C ADC.',
      'Add a DC voltmeter at each node and a virtual terminal on the serial port, set to ' + '115200' + ' baud, to see the CSV output.',
      (b.hasGas ? 'Model the gas counter with a square-wave generator on the pulse input at a known frequency; the firmware should report the same count rate.' : 'Model the pH or light sensor output with a DC source swept over the sensor range.'),
      'Load the compiled .hex file into the Arduino model (its Program File property) and run.',
      'Check three things: the CSV header appears, the reported voltages match the sources within the ADC resolution, and the reading changes when you change a source.'];
  }
  function spice(p) {
    var cells = cellMap(p), L = [];
    L.push('* ' + p.title + ' — cell front-end check (generated, rev ' + REV + ')');
    L.push('* Thévenin model of a bioelectrochemical cell into the measuring input.');
    L.push('* Run with ngspice (free):   ngspice ' + prefix(p) + '-SIM-001.cir');
    L.push('* Replace VOC and RINT with your own measured values before drawing conclusions.');
    L.push('*');
    L.push('* Parameters: open-circuit voltage, internal resistance, load, ADC input resistance');
    L.push('.param voc=0.6 rint=1000 rload=1000 radc=10e6');
    L.push('');
    L.push('VOC  n_oc 0     {voc}');
    L.push('RINT n_oc n_out {rint}');
    L.push('RLOAD n_out 0   {rload}');
    L.push('RADC n_out 0    {radc}');
    L.push('');
    L.push('* 1. Operating point: what the logger reads at the chosen load.');
    L.push('.op');
    L.push('');
    L.push('* 2. Load sweep = the polarisation and power curves the project measures.');
    L.push('.control');
    L.push('  let r = 100');
    L.push('  echo "R_load(ohm)  V_cell(V)  I(uA)  P(uW)"');
    L.push('  while r le 100000');
    L.push('    alter rload = r');
    L.push('    op');
    L.push('    let v = v(n_out)');
    L.push('    let i = v / r');
    L.push('    echo "$&r  $&v  $&i  $&v"');
    L.push('    let r = r * 2');
    L.push('  end');
    L.push('.endc');
    L.push('');
    L.push('.end');
    L.push('');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- 5. Arduino firmware */
  function firmware(p) {
    var b = board(p), L = [], i;
    L.push('/* ' + p.title + ' — BEA logger firmware, rev ' + REV + ' (generated by the AgroRobot BEA generator ' + VERSION + ').');
    L.push(' *');
    L.push(' * Target: ' + b.mcu + '. Core libraries only (Wire); no external library to install,');
    L.push(' * so it builds offline. Prints one CSV line per sample on the serial port at 115200 baud.');
    L.push(' *');
    L.push(' * STATUS: compiled, never run on hardware. Check every channel against a calibrated meter');
    L.push(' * before you trust a reading (project 8, "Channel accuracy").');
    L.push(' *');
    L.push(' * Build for Proteus with -DBEA_SIM_ANALOG to read analogRead() instead of the ADS1115.');
    L.push(' */');
    L.push('#include <Arduino.h>');
    if (b.cells.length) L.push('#include <Wire.h>');
    L.push('');
    L.push('static const char PROJECT[] = "' + p.slug + '";');
    L.push('static const char REVISION[] = "' + REV + '";');
    L.push('static const unsigned long SAMPLE_MS = 1000UL;   // one sample per second');
    L.push('');
    L.push('/* ---- pin map (keep in step with the netlist and the wiring table) ---- */');
    if (b.temps) L.push('static const uint8_t PIN_OW    = ' + PINS.onewire + ';   // DS18B20 1-Wire bus');
    if (b.hasGas) L.push('static const uint8_t PIN_PULSE = ' + PINS.pulse + ';   // gas counter, INT0');
    if (b.hasPh) L.push('static const uint8_t PIN_PH    = ' + PINS.ph + ';  // pH amplifier output');
    if (b.hasLight) L.push('static const uint8_t PIN_LIGHT = ' + PINS.light + ';  // light sensor output');
    if (b.hasAux) L.push('static const uint8_t PIN_AUX   = ' + PINS.aux + ';  // ' + b.aux[0][1] + ' (analog)');
    if (b.hasRelay) L.push('static const uint8_t PIN_ALARM = ' + PINS.relayIn + ';   // volt-free contact (monitoring only)');
    L.push('static const uint8_t PIN_LED   = ' + PINS.led + ';');
    L.push('');
    if (b.cells.length) L.push('/* ---- load resistors, ohms: change these when you change the physical resistor ---- */');
    if (b.cells.length) {
      L.push('static const float R_LOAD[] = {' + b.cells.map(function () { return '1000.0'; }).join(', ') + '};');
      L.push('static const uint8_t N_CELL = ' + b.cells.length + ';');
      L.push('');
    }
    if (b.cells.length) {
      L.push('/* ================= ADS1115 (16-bit differential ADC) over I2C =================');
      L.push('   Config: single shot, PGA ±1.024 V (cells stay below 1 V), 128 SPS.');
      L.push('   Resolution at this range: 31.25 microvolts per count. */');
      L.push('static const uint16_t ADS_CFG_BASE = 0x8000  /* start single conversion */');
      L.push('                                   | 0x0400  /* PGA ±1.024 V            */');
      L.push('                                   | 0x0100  /* single-shot mode        */');
      L.push('                                   | 0x0080  /* 128 SPS                 */');
      L.push('                                   | 0x0003; /* disable comparator      */');
      L.push('static const float ADS_LSB_V = 1.024f / 32768.0f;');
      L.push('');
      L.push('static bool adsWrite(uint8_t addr, uint8_t reg, uint16_t value) {');
      L.push('  Wire.beginTransmission(addr);');
      L.push('  Wire.write(reg);');
      L.push('  Wire.write((uint8_t)(value >> 8));');
      L.push('  Wire.write((uint8_t)(value & 0xFF));');
      L.push('  return Wire.endTransmission() == 0;');
      L.push('}');
      L.push('');
      L.push('static bool adsRead16(uint8_t addr, uint8_t reg, int16_t *out) {');
      L.push('  Wire.beginTransmission(addr);');
      L.push('  Wire.write(reg);');
      L.push('  if (Wire.endTransmission() != 0) return false;');
      L.push('  if (Wire.requestFrom((int)addr, 2) != 2) return false;');
      L.push('  uint16_t hi = Wire.read(), lo = Wire.read();');
      L.push('  *out = (int16_t)((hi << 8) | lo);');
      L.push('  return true;');
      L.push('}');
      L.push('');
      L.push('/* Reads one differential pair. mux 0 = AIN0/AIN1, mux 1 = AIN2/AIN3.');
      L.push('   Returns NAN if the ADC does not answer, so a dead board is visible in the CSV. */');
      L.push('static float readCell(uint8_t addr, uint8_t mux) {');
      L.push('#ifdef BEA_SIM_ANALOG');
      L.push('  (void)addr;');
      L.push('  return analogRead(A3 + mux) * (5.0f / 1023.0f);');
      L.push('#else');
      L.push('  uint16_t cfg = ADS_CFG_BASE | (mux == 0 ? 0x0000 : 0x3000);');
      L.push('  if (!adsWrite(addr, 0x01, cfg)) return NAN;');
      L.push('  delay(9);                       // 128 SPS -> 7.8 ms, plus margin');
      L.push('  int16_t raw = 0;');
      L.push('  if (!adsRead16(addr, 0x00, &raw)) return NAN;');
      L.push('  return raw * ADS_LSB_V;');
      L.push('#endif');
      L.push('}');
      L.push('');
    }
    if (b.temps) {
      L.push('/* ================= DS18B20 on a bit-banged 1-Wire bus =================');
      L.push('   Written out here so the sketch needs no external library. Skip-ROM is used, so');
      L.push('   ONE probe per bus gives a reading; for several probes, read their ROM codes and');
      L.push('   address them individually (see the project page). */');
      L.push('static bool owReset() {');
      L.push('  pinMode(PIN_OW, OUTPUT);');
      L.push('  digitalWrite(PIN_OW, LOW);');
      L.push('  delayMicroseconds(480);');
      L.push('  pinMode(PIN_OW, INPUT_PULLUP);');
      L.push('  delayMicroseconds(70);');
      L.push('  bool present = (digitalRead(PIN_OW) == LOW);');
      L.push('  delayMicroseconds(410);');
      L.push('  return present;');
      L.push('}');
      L.push('');
      L.push('static void owWriteBit(uint8_t bit) {');
      L.push('  pinMode(PIN_OW, OUTPUT);');
      L.push('  digitalWrite(PIN_OW, LOW);');
      L.push('  delayMicroseconds(bit ? 6 : 60);');
      L.push('  pinMode(PIN_OW, INPUT_PULLUP);');
      L.push('  delayMicroseconds(bit ? 64 : 10);');
      L.push('}');
      L.push('');
      L.push('static uint8_t owReadBit() {');
      L.push('  pinMode(PIN_OW, OUTPUT);');
      L.push('  digitalWrite(PIN_OW, LOW);');
      L.push('  delayMicroseconds(6);');
      L.push('  pinMode(PIN_OW, INPUT_PULLUP);');
      L.push('  delayMicroseconds(9);');
      L.push('  uint8_t bit = digitalRead(PIN_OW) ? 1 : 0;');
      L.push('  delayMicroseconds(55);');
      L.push('  return bit;');
      L.push('}');
      L.push('');
      L.push('static void owWrite(uint8_t value) {');
      L.push('  for (uint8_t i = 0; i < 8; i++) { owWriteBit(value & 1); value >>= 1; }');
      L.push('}');
      L.push('');
      L.push('static uint8_t owRead() {');
      L.push('  uint8_t value = 0;');
      L.push('  for (uint8_t i = 0; i < 8; i++) if (owReadBit()) value |= (1 << i);');
      L.push('  return value;');
      L.push('}');
      L.push('');
      L.push('static uint8_t owCrc8(const uint8_t *data, uint8_t len) {');
      L.push('  uint8_t crc = 0;');
      L.push('  while (len--) {');
      L.push('    uint8_t inbyte = *data++;');
      L.push('    for (uint8_t i = 8; i; i--) {');
      L.push('      uint8_t mix = (crc ^ inbyte) & 0x01;');
      L.push('      crc >>= 1;');
      L.push('      if (mix) crc ^= 0x8C;');
      L.push('      inbyte >>= 1;');
      L.push('    }');
      L.push('  }');
      L.push('  return crc;');
      L.push('}');
      L.push('');
      L.push('/* Starts a conversion; call readTempC() at least 750 ms later (12-bit resolution). */');
      L.push('static void startTempConversion() {');
      L.push('  if (!owReset()) return;');
      L.push('  owWrite(0xCC);      // SKIP ROM');
      L.push('  owWrite(0x44);      // CONVERT T');
      L.push('}');
      L.push('');
      L.push('static float readTempC() {');
      L.push('  uint8_t sp[9];');
      L.push('  if (!owReset()) return NAN;');
      L.push('  owWrite(0xCC);      // SKIP ROM');
      L.push('  owWrite(0xBE);      // READ SCRATCHPAD');
      L.push('  for (uint8_t i = 0; i < 9; i++) sp[i] = owRead();');
      L.push('  if (owCrc8(sp, 8) != sp[8]) return NAN;          // bad CRC: report nothing, not a wrong number');
      L.push('  int16_t raw = (int16_t)((sp[1] << 8) | sp[0]);');
      L.push('  if (raw == 0x0550) return NAN;                   // power-on value: no conversion yet');
      L.push('  return raw / 16.0f;');
      L.push('}');
      L.push('');
    }
    if (b.hasGas) {
      L.push('/* ================= gas counter =================');
      L.push('   One pulse per tip or per litre, depending on your counter. The ISR only counts;');
      L.push('   debouncing is done by ignoring pulses closer together than PULSE_MIN_MS. */');
      L.push('static const unsigned long PULSE_MIN_MS = 50UL;');
      L.push('static volatile unsigned long pulseCount = 0;');
      L.push('static volatile unsigned long lastPulseMs = 0;');
      L.push('');
      L.push('static void onPulse() {');
      L.push('  unsigned long now = millis();');
      L.push('  if (now - lastPulseMs >= PULSE_MIN_MS) { pulseCount++; lastPulseMs = now; }');
      L.push('}');
      L.push('');
    }
    if (b.hasPh) {
      L.push('/* ================= pH =================');
      L.push('   Two-point calibration: pH = slope * volts + offset. The values below are placeholders.');
      L.push('   Calibrate with buffers (project 8) and put YOUR numbers here; an uncalibrated pH');
      L.push('   reading is not data. */');
      L.push('static float phSlope  = -5.70f;   // placeholder, must be measured');
      L.push('static float phOffset = 21.34f;   // placeholder, must be measured');
      L.push('');
      L.push('static float readPh() {');
      L.push('  int raw = analogRead(PIN_PH);');
      L.push('  float volts = raw * (5.0f / 1023.0f);');
      L.push('  return phSlope * volts + phOffset;');
      L.push('}');
      L.push('');
    }
    L.push('/* ================= CSV output ================= */');
    L.push('static void printHeader() {');
    var cols = ['millis'].concat(b.cells.map(function (c) { return c.key + '_V'; }));
    if (b.cells.length) cols = cols.concat(b.cells.map(function (c) { return c.key + '_uA'; }));
    if (b.temps) cols.push('temp_C');
    if (b.hasPh) cols.push('pH');
    if (b.hasGas) cols.push('gas_pulses');
    if (b.hasLight) cols.push('light_raw');
    if (b.hasAux) cols.push(b.aux[0][0] + '_raw');
    if (b.hasRelay) cols.push('alarm');
    L.push('  Serial.print(F("# project="));  Serial.print(PROJECT);');
    L.push('  Serial.print(F(" rev="));       Serial.print(REVISION);');
    L.push('  Serial.println(F(" units: V=volts, uA=microamps, C=celsius"));');
    L.push('  Serial.println(F("' + cols.join(',') + '"));');
    L.push('}');
    L.push('');
    L.push('static void printValue(float v, int digits) {');
    L.push('  if (isnan(v)) Serial.print(F("NA"));            // never print a made-up number');
    L.push('  else Serial.print(v, digits);');
    L.push('  Serial.print(\',\');');
    L.push('}');
    L.push('');
    L.push('void setup() {');
    L.push('  Serial.begin(115200);');
    L.push('  pinMode(PIN_LED, OUTPUT);');
    if (b.hasGas) { L.push('  pinMode(PIN_PULSE, INPUT_PULLUP);'); L.push('  attachInterrupt(digitalPinToInterrupt(PIN_PULSE), onPulse, FALLING);'); }
    if (b.hasRelay) L.push('  pinMode(PIN_ALARM, INPUT_PULLUP);');
    if (b.cells.length) {
      L.push('#ifndef BEA_SIM_ANALOG');
      L.push('  Wire.begin();');
      L.push('#endif');
    }
    L.push('  printHeader();');
    if (b.temps) L.push('  startTempConversion();');
    L.push('}');
    L.push('');
    L.push('void loop() {');
    L.push('  static unsigned long nextSample = 0;');
    L.push('  if ((long)(millis() - nextSample) < 0) return;');
    L.push('  nextSample = millis() + SAMPLE_MS;');
    L.push('  digitalWrite(PIN_LED, !digitalRead(PIN_LED));   // heartbeat: the loop is alive');
    L.push('');
    if (b.cells.length) L.push('  float cellV[' + b.cells.length + '];');
    b.cells.forEach(function (c, i) {
      L.push('  cellV[' + i + '] = readCell(' + c.addr + ', ' + c.mux + ');   // ' + c.label);
    });
    if (b.temps) { L.push('  float tempC = readTempC();'); L.push('  startTempConversion();                         // ready for the next sample'); }
    L.push('');
    L.push('  Serial.print(millis()); Serial.print(\',\');');
    if (b.cells.length) {
      L.push('  for (uint8_t i = 0; i < N_CELL; i++) printValue(cellV[i], 6);');
      L.push('  for (uint8_t i = 0; i < N_CELL; i++) {');
      L.push('    float ua = isnan(cellV[i]) ? NAN : (cellV[i] / R_LOAD[i]) * 1.0e6f;   // I = V / R');
      L.push('    printValue(ua, 3);');
      L.push('  }');
    }
    if (b.temps) L.push('  printValue(tempC, 2);');
    if (b.hasPh) L.push('  printValue(readPh(), 2);');
    if (b.hasGas) { L.push('  noInterrupts(); unsigned long pulses = pulseCount; interrupts();'); L.push('  Serial.print(pulses); Serial.print(\',\');'); }
    if (b.hasLight) L.push('  Serial.print(analogRead(PIN_LIGHT)); Serial.print(\',\');');
    if (b.hasAux) L.push('  Serial.print(analogRead(PIN_AUX)); Serial.print(\',\');');
    if (b.hasRelay) L.push('  Serial.print(digitalRead(PIN_ALARM) == LOW ? 1 : 0); Serial.print(\',\');');
    L.push('  Serial.println();');
    L.push('}');
    L.push('');
    return { src: L.join('\n'), cols: cols };
  }
  function platformio(p) {
    var b = board(p);
    return ['; ' + p.title + ' — PlatformIO project file (generated, rev ' + REV + ')',
      '; Build:   pio run', '; Upload:  pio run -t upload', '; Monitor: pio device monitor -b 115200', '',
      '[env:' + (b.mcu.indexOf('Mega') !== -1 ? 'megaatmega2560' : 'uno') + ']',
      'platform = atmelavr',
      'board = ' + (b.mcu.indexOf('Mega') !== -1 ? 'megaatmega2560' : 'uno'),
      'framework = arduino',
      'monitor_speed = 115200',
      '; Core libraries only (Wire); nothing to download, so this builds offline.',
      '', '; Proteus build: reads analogRead() instead of the I2C ADC',
      '[env:' + (b.mcu.indexOf('Mega') !== -1 ? 'megaatmega2560' : 'uno') + '_sim]',
      'extends = env:' + (b.mcu.indexOf('Mega') !== -1 ? 'megaatmega2560' : 'uno'),
      'build_flags = -DBEA_SIM_ANALOG', ''].join('\n');
  }

  /* ---------------------------------------------------------------- 6. Raspberry Pi software */
  function piCode(p) {
    var b = board(p), fw = firmware(p), L = [];
    L.push('#!/usr/bin/env python3');
    L.push('"""' + p.title + ' — BEA data logger for the Raspberry Pi, rev ' + REV + ' (generated).');
    L.push('');
    L.push('Reads the CSV lines the Arduino prints, validates them, and stores every sample twice:');
    L.push('a daily CSV file (never rewritten) and a SQLite database (SRS 5.3). It also serves a');
    L.push('small page on the local network with the latest readings (FR-014: no internet needed).');
    L.push('');
    L.push('STATUS: syntax-checked only; it has never run against hardware.');
    L.push('Standard library only, so there is nothing to install on a fresh Raspberry Pi OS.');
    L.push('');
    L.push('Usage:');
    L.push('    python3 ' + pyName(p) + '_logger.py --port /dev/ttyACM0');
    L.push('    python3 ' + pyName(p) + '_logger.py --replay sample.csv   # no hardware needed');
    L.push('"""');
    L.push('');
    L.push('import argparse');
    L.push('import csv');
    L.push('import datetime');
    L.push('import json');
    L.push('import os');
    L.push('import sqlite3');
    L.push('import sys');
    L.push('import threading');
    L.push('from http.server import BaseHTTPRequestHandler, HTTPServer');
    L.push('');
    L.push('PROJECT = "' + p.slug + '"');
    L.push('REVISION = "' + REV + '"');
    L.push('COLUMNS = ' + JSON.stringify(fw.cols) + '');
    L.push('DATA_DIR = os.path.expanduser("~/bea/" + PROJECT)');
    L.push('DB_PATH = os.path.join(DATA_DIR, "measurements.sqlite3")');
    L.push('');
    L.push('# Plausibility limits. A reading outside its range is stored as NULL with a note:');
    L.push('# bad data is dropped, never silently corrected (NFR-003).');
    L.push('LIMITS = {');
    b.cells.forEach(function (c) { L.push('    "' + c.key + '_V": (-1.5, 1.5),'); });
    b.cells.forEach(function (c) { L.push('    "' + c.key + '_uA": (-100000.0, 100000.0),'); });
    if (b.temps) L.push('    "temp_C": (-10.0, 90.0),');
    if (b.hasPh) L.push('    "pH": (0.0, 14.0),');
    if (b.hasGas) L.push('    "gas_pulses": (0.0, 1e9),');
    if (b.hasLight) L.push('    "light_raw": (0.0, 1023.0),');
    if (b.hasAux) L.push('    "' + b.aux[0][0] + '_raw": (0.0, 1023.0),');
    if (b.hasRelay) L.push('    "alarm": (0.0, 1.0),');
    L.push('}');
    L.push('');
    L.push('latest = {"project": PROJECT, "revision": REVISION, "time": None, "values": {}, "rejected": 0}');
    L.push('latest_lock = threading.Lock()');
    L.push('');
    L.push('');
    L.push('def ensure_db():');
    L.push('    """Create the data directory and the table if they are not there yet."""');
    L.push('    os.makedirs(DATA_DIR, exist_ok=True)');
    L.push('    conn = sqlite3.connect(DB_PATH)');
    L.push('    cols = ", ".join(\'"%s" REAL\' % c for c in COLUMNS if c != "millis")');
    L.push('    conn.execute(');
    L.push('        \'CREATE TABLE IF NOT EXISTS samples (\'');
    L.push('        \'id INTEGER PRIMARY KEY AUTOINCREMENT, \'');
    L.push('        \'recorded_at TEXT NOT NULL, device_millis INTEGER, \' + cols + \')\'');
    L.push('    )');
    L.push('    conn.execute(');
    L.push('        "CREATE INDEX IF NOT EXISTS samples_time ON samples (recorded_at)"');
    L.push('    )');
    L.push('    conn.commit()');
    L.push('    return conn');
    L.push('');
    L.push('');
    L.push('def parse_line(line):');
    L.push('    """Turn one CSV line into a dict. Returns None for comments and malformed lines."""');
    L.push('    line = line.strip()');
    L.push('    if not line or line.startswith("#") or line.startswith("millis"):');
    L.push('        return None');
    L.push('    fields = [f.strip() for f in line.split(",") if f.strip() != ""]');
    L.push('    if len(fields) != len(COLUMNS):');
    L.push('        return None');
    L.push('    row = {}');
    L.push('    for name, text in zip(COLUMNS, fields):');
    L.push('        if text == "NA":');
    L.push('            row[name] = None');
    L.push('            continue');
    L.push('        try:');
    L.push('            value = float(text)');
    L.push('        except ValueError:');
    L.push('            return None');
    L.push('        low, high = LIMITS.get(name, (float("-inf"), float("inf")))');
    L.push('        row[name] = value if low <= value <= high else None');
    L.push('    return row');
    L.push('');
    L.push('');
    L.push('def store(conn, writer, row):');
    L.push('    """Write one validated sample to the CSV file and the database."""');
    L.push('    now = datetime.datetime.now().isoformat(timespec="seconds")');
    L.push('    names = [c for c in COLUMNS if c != "millis"]');
    L.push('    conn.execute(');
    L.push('        "INSERT INTO samples (recorded_at, device_millis, %s) VALUES (%s)"');
    L.push('        % (", ".join(\'"%s"\' % n for n in names), ", ".join("?" * (len(names) + 2))),');
    L.push('        [now, int(row.get("millis") or 0)] + [row.get(n) for n in names],');
    L.push('    )');
    L.push('    conn.commit()');
    L.push('    writer.writerow([now] + [row.get(c) for c in COLUMNS])');
    L.push('    with latest_lock:');
    L.push('        latest["time"] = now');
    L.push('        latest["values"] = {k: v for k, v in row.items() if k != "millis"}');
    L.push('');
    L.push('');
    L.push('class Handler(BaseHTTPRequestHandler):');
    L.push('    """Tiny local page: the latest sample as JSON and as readable text."""');
    L.push('');
    L.push('    def do_GET(self):   # noqa: N802 (name fixed by the base class)');
    L.push('        with latest_lock:');
    L.push('            snapshot = json.dumps(latest, indent=2)');
    L.push('        if self.path.startswith("/api"):');
    L.push('            body, ctype = snapshot, "application/json"');
    L.push('        else:');
    L.push('            body = (');
    L.push('                "<!DOCTYPE html><meta charset=utf-8>"');
    L.push('                "<title>%s</title>"');
    L.push('                "<h1>%s</h1><p>Latest sample (refresh for a new one):</p><pre>%s</pre>"');
    L.push('                % (PROJECT, PROJECT, snapshot)');
    L.push('            )');
    L.push('            ctype = "text/html; charset=utf-8"');
    L.push('        data = body.encode("utf-8")');
    L.push('        self.send_response(200)');
    L.push('        self.send_header("Content-Type", ctype)');
    L.push('        self.send_header("Content-Length", str(len(data)))');
    L.push('        self.end_headers()');
    L.push('        self.wfile.write(data)');
    L.push('');
    L.push('    def log_message(self, fmt, *args):');
    L.push('        pass        # keep the console clean for the logger output');
    L.push('');
    L.push('');
    L.push('def serve(port):');
    L.push('    server = HTTPServer(("0.0.0.0", port), Handler)');
    L.push('    thread = threading.Thread(target=server.serve_forever, daemon=True)');
    L.push('    thread.start()');
    L.push('    print("Local page on http://<this-pi>:%d/ (no internet needed)" % port)');
    L.push('');
    L.push('');
    L.push('def open_source(args):');
    L.push('    """Serial port, or a file for replay so the logger can be tested without hardware."""');
    L.push('    if args.replay:');
    L.push('        return open(args.replay, "r", encoding="utf-8")');
    L.push('    try:');
    L.push('        import serial     # pyserial, only needed for real hardware');
    L.push('    except ImportError:');
    L.push('        sys.exit("pyserial is not installed: sudo apt install python3-serial")');
    L.push('    return serial.serial_for_url(args.port, baudrate=args.baud, timeout=5)');
    L.push('');
    L.push('');
    L.push('def main():');
    L.push('    parser = argparse.ArgumentParser(description="BEA logger for " + PROJECT)');
    L.push('    parser.add_argument("--port", default="/dev/ttyACM0")');
    L.push('    parser.add_argument("--baud", type=int, default=115200)');
    L.push('    parser.add_argument("--replay", help="read a saved CSV file instead of the serial port")');
    L.push('    parser.add_argument("--http", type=int, default=8080)');
    L.push('    args = parser.parse_args()');
    L.push('');
    L.push('    conn = ensure_db()');
    L.push('    serve(args.http)');
    L.push('    source = open_source(args)');
    L.push('    day = None');
    L.push('    handle = None');
    L.push('    writer = None');
    L.push('    rejected = 0');
    L.push('    try:');
    L.push('        for raw in source:');
    L.push('            if isinstance(raw, bytes):');
    L.push('                raw = raw.decode("utf-8", "replace")');
    L.push('            row = parse_line(raw)');
    L.push('            if row is None:');
    L.push('                rejected += 1');
    L.push('                with latest_lock:');
    L.push('                    latest["rejected"] = rejected');
    L.push('                continue');
    L.push('            today = datetime.date.today().isoformat()');
    L.push('            if today != day:');
    L.push('                if handle:');
    L.push('                    handle.close()');
    L.push('                path = os.path.join(DATA_DIR, "%s_%s.csv" % (PROJECT, today))');
    L.push('                new_file = not os.path.exists(path)');
    L.push('                handle = open(path, "a", newline="", encoding="utf-8")');
    L.push('                writer = csv.writer(handle)');
    L.push('                if new_file:');
    L.push('                    writer.writerow(["recorded_at"] + COLUMNS)');
    L.push('                day = today');
    L.push('            store(conn, writer, row)');
    L.push('            handle.flush()      # survive a power cut: never buffer a sample away');
    L.push('    except KeyboardInterrupt:');
    L.push('        print("\\nStopped by the user. %d lines rejected." % rejected)');
    L.push('    finally:');
    L.push('        if handle:');
    L.push('            handle.close()');
    L.push('        conn.close()');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    main()');
    L.push('');
    return L.join('\n');
  }
  function systemd(p) {
    return ['# /etc/systemd/system/bea-' + p.slug + '.service', '# sudo systemctl enable --now bea-' + p.slug,
      '', '[Unit]', 'Description=BEA logger for ' + p.title, 'After=multi-user.target', '',
      '[Service]', 'Type=simple', 'User=pi',
      'ExecStart=/usr/bin/python3 /home/pi/bea/' + pyName(p) + '_logger.py --port /dev/ttyACM0',
      'Restart=always', 'RestartSec=10', '',
      '[Install]', 'WantedBy=multi-user.target', ''].join('\n');
  }
  function piInstall(p) {
    return ['# Raspberry Pi OS Bookworm — one-time setup (no internet needed after this step)',
      'sudo apt update && sudo apt install -y python3-serial',
      'mkdir -p ~/bea && cd ~/bea',
      '# copy ' + pyName(p) + '_logger.py here, then test without hardware:',
      'printf \'# test\\n' + '1000,0.512345\\n\' > sample.csv    # one line per column set',
      'python3 ' + pyName(p) + '_logger.py --replay sample.csv',
      '# with the Arduino connected:',
      'ls /dev/ttyACM*          # find the port',
      'python3 ' + pyName(p) + '_logger.py --port /dev/ttyACM0',
      ''].join('\n');
  }

  /* ---------------------------------------------------------------- wiring table and BOM */
  function wiring(p) {
    var b = board(p), rows = [];
    b.cells.forEach(function (c, i) {
      rows.push(['J' + (i + 1) + '.1', c.label + ' (+, cathode)', 'ADS1115 ' + c.addr + ' ' + c.in.split('/')[0] + ', via R' + (i + 1), 'Keep the pair twisted; seal the electrode joint']);
      rows.push(['J' + (i + 1) + '.2', c.label + ' (−, anode)', 'ADS1115 ' + c.addr + ' ' + c.in.split('/')[1] + ', star ground', c.note]);
    });
    if (b.temps) rows.push(['J' + (b.cells.length + 1), 'DS18B20 data', 'D' + PINS.onewire + ' with 4.7 kΩ to +3V3', 'Red +3V3, yellow data, black GND']);
    if (b.hasPh) rows.push(['pH header', 'pH amplifier OUT', PINS.ph, 'Amplifier powered from 5 V; electrode on its BNC']);
    if (b.hasGas) rows.push(['Gas counter', 'Volt-free pulse contact', 'D' + PINS.pulse + ' (INT0), pulled up', 'Other side to star ground']);
    if (b.hasLight) rows.push(['Light sensor', 'Analog OUT', PINS.light, 'Mount at the illuminated face']);
    if (b.hasAux) rows.push([b.aux[0][1], 'Analog OUT', PINS.aux, b.aux[0][3]]);
    if (b.hasRelay) rows.push(['Alarm contact', 'Volt-free contact from the certified detector', 'D' + PINS.relayIn, 'Monitoring only: it must not be the protection']);
    rows.push(['USB', '5 V and serial', 'Raspberry Pi USB', 'The only supply; keep it out of the wet area']);
    return rows;
  }
  function bom(p) {
    var b = board(p), rows = p.bom.map(function (r) { return [r[0], r[1], 'Experiment']; });
    rows.push([b.mcu, 1, 'Electronics']);
    for (var i = 0; i < b.adsCount; i++) rows.push(['ADS1115 16-bit ADC breakout (address ' + ADS_ADDR[i] + ')', 1, 'Electronics']);
    rows.push(['Raspberry Pi 4 Model B + 32 GB microSD + 5 V supply', 1, 'Electronics']);
    rows.push(['Screw terminal blocks and 2.54 mm headers', 1, 'Electronics']);
    rows.push(['Load resistors, 1 % metal film, 100 Ω – 10 kΩ', b.cells.length || 1, 'Electronics']);
    if (b.temps) rows.push(['4.7 kΩ resistor (1-Wire pull-up)', 1, 'Electronics']);
    if (b.hasGas) rows.push(['100 nF capacitor (pulse debounce)', 1, 'Electronics']);
    rows.push(['IP54 enclosure, glands, labels and ferrules', 1, 'Mechanical']);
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
      var s = w.slice(i * 16, i * 16 + 16), a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (j = 0; j < 64; j++) {
        if (j >= 16) {
          var s0 = rotr(s[j - 15], 7) ^ rotr(s[j - 15], 18) ^ (s[j - 15] >>> 3);
          var s1 = rotr(s[j - 2], 17) ^ rotr(s[j - 2], 19) ^ (s[j - 2] >>> 10);
          s[j] = (s[j - 16] + s0 + s[j - 7] + s1) >>> 0;
        }
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25), ch = (e & f) ^ (~e & g);
        var t1 = (hh + S1 + ch + K[j] + s[j]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h = [(h[0] + a) >>> 0, (h[1] + b) >>> 0, (h[2] + c) >>> 0, (h[3] + d) >>> 0, (h[4] + e) >>> 0, (h[5] + f) >>> 0, (h[6] + g) >>> 0, (h[7] + hh) >>> 0];
    }
    return h.map(function (x) { return ('00000000' + x.toString(16)).slice(-8); }).join('');
  }

  /* ---------------------------------------------------------------- assembly */
  function build(p) {
    if (typeof p === 'string' || typeof p === 'number') p = AR.bea.project(p);
    if (!p) return null;
    var b = board(p), fc = freecad(p), nl = netlist(p), fw = firmware(p), P = prefix(p);
    return {
      project: p, prefix: P, version: VERSION, revision: REV, board: b,
      architecture: architecture(p),
      cad: { parts: cadParts(p), macro: fc.src, params: fc.params, volume: fc.vol, file: P + '-MEC-000-layout.FCMacro' },
      pcb: { netlist: nl.src, comps: nl.comps, rules: PCB_RULES, wiring: wiring(p), file: P + '-ELE-001.net' },
      sim: { proteus: proteusSteps(p), spice: spice(p), file: P + '-SIM-001.cir' },
      fw: { src: fw.src, cols: fw.cols, ini: platformio(p), file: 'main.cpp' },
      pi: { src: piCode(p), unit: systemd(p), install: piInstall(p), file: pyName(p) + '_logger.py' },
      bom: bom(p)
    };
  }
  function files(c) {
    return [[c.prefix + '-MEC-000-layout.FCMacro', c.cad.macro, 'FreeCAD parametric layout macro'],
      [c.prefix + '-ELE-001.net', c.pcb.netlist, 'KiCad netlist (schematic connectivity)'],
      [c.prefix + '-SIM-001.cir', c.sim.spice, 'ngspice netlist: front-end and load sweep'],
      ['src/main.cpp', c.fw.src, 'Arduino firmware'],
      ['platformio.ini', c.fw.ini, 'PlatformIO project file'],
      [c.pi.file, c.pi.src, 'Raspberry Pi logger (CSV + SQLite + local page)'],
      ['bea-' + c.project.slug + '.service', c.pi.unit, 'systemd unit']];
  }

  AR.beaEng = { build: build, files: files, sha256: sha256, version: VERSION, revision: REV, esc: esc, pins: PINS };
})();
