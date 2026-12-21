/* AgroRobot Academy — Livestock IIMS Academy: the engineering generator.

   One function turns a project record from data-lia-projects.js into the ten artefacts a build
   needs: a parametric enclosure macro, a netlist, a simulation deck, a portable C++ core with a
   compile check and a host test, ESP32 firmware with its build configuration, a Raspberry Pi
   recording service with its unit and installer, and a bill of materials.

   Everything here is generated from the channel list, so a project cannot have a pin table that
   disagrees with its own sensors. What was actually done to each generated file is stated by
   files() and recorded with hashes in data-lia-builds.js; the short version is that the C++ core
   was compiled and the Python was run, and nothing else was.

   Exposes AR.liaEng = { build, files, sha256, board, roles, version, revision, pins, kinds }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.lia = AR.lia || {});

  var VERSION = '1.0.0';     /* generator version */
  var REV = '0.1.0';         /* revision of the generated designs */

  /* ESP32-WROOM-32 pin budget. The constraints are the module's, not a preference:
     34/35/36/39 are input only and have no pull-ups; 0/2/4/5/12/15 are strapping pins that decide
     the boot mode; ADC2 cannot be read while Wi-Fi is active, which is why every analogue channel
     in every one of these builds goes to an external ADS1115; 6-11 are the flash interface. */
  var PINS = {
    sda: 21, scl: 22,
    uartRx: [16, 4], uartTx: [17, 2],       /* EID readers: UART2 first, then a second port */
    hx711: [[25, 26], [32, 33]],            /* [DT, SCK] pairs for load cell amplifiers */
    pulse: [18, 19],                        /* hardware PCNT units */
    din: [14, 13, 5, 15, 12, 27],
    dout: [23, 19, 18, 5, 17, 13, 14, 27],
    led: 2,
    inputOnly: [34, 35, 36, 39],
    strapping: [0, 2, 4, 5, 12, 15],
    adc2: [0, 2, 4, 12, 13, 14, 15, 25, 26, 27],
    flash: [6, 7, 8, 9, 10, 11]
  };
  var SHT_ADDR = ['0x44', '0x45'];
  var MUX_ADDR = '0x70';
  var ADC_ADDR = ['0x48', '0x49'];

  /* What each channel kind is, electrically and in the record. */
  var KIND = {
    eid: { part: 'ISO 11784/11785 reader module', iface: 'uart', quantity: 'identification', unit: 'digits',
      range: '15 decimal digits', acc: 'read or no read; never partial', cond: 'RS-232 at 9 600 baud over a shielded pair',
      ref: 'ISO 11784:1996 code structure; ISO 11785:1996 air interface' },
    load: { part: 'Shear-beam load cells through an HX711', iface: 'hx711', quantity: 'mass', unit: 'kg',
      range: '0 to the summed cell capacity', acc: 'assembly calibration, three dead weights', cond: '24-bit bridge amplifier, 80 SPS',
      ref: 'Calibration belongs to the installed platform, not to the cells' },
    sht: { part: 'SHT31', iface: 'i2c', quantity: 'air temperature and relative humidity', unit: '°C and %RH',
      range: '-40 to 125 °C, 0 to 100 %RH', acc: '±0.2 °C, ±2 %RH', cond: 'I²C at 0x44 or 0x45; beyond two, a TCA9548A multiplexer',
      ref: 'Digital output, so there is no analogue calibration to drift' },
    'an:nh3': { part: 'Electrochemical ammonia cell', iface: 'ads1115', quantity: 'ammonia', unit: 'ppm',
      range: '0 to 100 ppm', acc: 'cell dependent, degrading with age', cond: 'Analogue output into the external converter',
      ref: 'Carries a replacement date; reads uncalibrated after it, because an aged cell reads low' },
    'an:co2': { part: 'NDIR carbon dioxide sensor', iface: 'ads1115', quantity: 'carbon dioxide', unit: 'ppm',
      range: '0 to 5 000 ppm', acc: 'typically ±(50 ppm + 3% of reading)', cond: 'Automatic baseline correction disabled',
      ref: 'A stocked barn never sees outside-air baseline, so automatic correction drifts low' },
    'an:air': { part: 'Hot-wire air speed sensor', iface: 'ads1115', quantity: 'air speed', unit: 'm/s',
      range: '0 to 5 m/s', acc: 'sensor dependent', cond: 'Analogue output into the external converter',
      ref: 'Measured at animal height, in the airflow path' },
    'an:light': { part: 'Illumination sensor', iface: 'ads1115', quantity: 'illuminance', unit: 'lx',
      range: '0 to 20 000 lx', acc: 'sensor dependent', cond: 'Analogue output into the external converter',
      ref: 'Proves the lighting was on and constant during a vision capture' },
    'an:current': { part: 'Current measurement', iface: 'ads1115', quantity: 'current', unit: 'A',
      range: '0 to 5 A', acc: 'transformer and burden dependent', cond: 'Burden resistor and bias into the external converter',
      ref: 'Proves a thing is drawing power, where a command state proves only a request' },
    'an:batt': { part: 'Supply rail divider', iface: 'ads1115', quantity: 'supply voltage', unit: 'V',
      range: '0 to 30 V', acc: 'divider tolerance', cond: 'Resistive divider into the external converter',
      ref: 'The channel that predicts a node\'s death a week in advance' },
    pulse: { part: 'Pulse-output meter', iface: 'pcnt', quantity: 'accumulated count', unit: 'pulses',
      range: 'monotonic', acc: 'one pulse', cond: 'Hardware pulse counter, never a software count',
      ref: 'Software counting loses pulses during a sleep or a busy loop' },
    din: { part: 'Isolated digital input', iface: 'gpio', quantity: 'contact state', unit: '0 or 1',
      range: '0 or 1', acc: 'debounced in firmware', cond: '24 V field signal through an optocoupler',
      ref: 'A 24 V field signal reaches a 3.3 V pin only through isolation' },
    cam: { part: 'Fixed RGB camera', iface: 'csi', quantity: 'image', unit: 'frame',
      range: 'fixed geometry', acc: 'calibration bar measured in every frame', cond: 'Raspberry Pi class computer, not the microcontroller',
      ref: 'An instrument only because the geometry is fixed and the scale is in frame' },
    depth: { part: 'Depth camera', iface: 'usb', quantity: 'depth frame', unit: 'frame',
      range: '0.5 to 4 m', acc: 'range dependent', cond: 'Registered to the colour frame',
      ref: 'Turns a silhouette into a surface' }
  };
  var OUTKIND = {
    dout: { part: 'Isolating output driver', drives: 'a 24 V beacon or sounder',
      note: 'The mains side of anything downstream is an electrician\'s work and is not designed here.' },
    pwm: { part: 'Filtered PWM to a 0–10 V buffer', drives: 'an advisory setpoint into a panel',
      note: 'Advisory only. It is not a control loop and owns no safety function.' }
  };

  function uniq(a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
  function kindOf(c) { return String(c[0]); }
  function chOf(p, kind) { return (p.ch || []).filter(function (c) { return kindOf(c) === kind; }); }
  function analogCh(p) {
    return (p.ch || []).filter(function (c) { return kindOf(c).indexOf('an:') === 0; });
  }
  function hasKind(p, kind) { return chOf(p, kind).length > 0; }
  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function slugVar(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }

  /* ---------------------------------------------------------------- board plan
     Which controller the build needs, and why. A project with a camera is not an ESP32 project,
     and saying so here is cheaper than discovering it during the firmware. */
  function board(p) {
    var cam = hasKind(p, 'cam') || hasKind(p, 'depth');
    var server = p.kind === 'Server';
    var an = analogCh(p);
    var sht = chOf(p, 'sht');
    var eid = chOf(p, 'eid');
    var load = chOf(p, 'load');
    var pulse = chOf(p, 'pulse');
    var din = chOf(p, 'din');
    var adcs = Math.max(an.length > 0 ? 1 : 0, Math.ceil(an.length / 4));
    return {
      controller: server ? 'Local server (x86-64), with an ESP32-WROOM-32 cabinet monitor on USB' : (cam ? 'Raspberry Pi class single-board computer' : 'ESP32-WROOM-32'),
      why: server
        ? 'The application, the database and the AI service are three confined units on one x86-64 machine, so the server itself is not a microcontroller project. The cabinet channels are a separate small matter: a server has no safe way to read a 24 V contact or drive a beacon, so the eight monitoring channels and the three beacons belong to a small ESP32 monitor on a USB cable. The pin table below is that monitor, not the server.'
        : (cam
          ? 'Image and depth capture need storage, a filesystem and a USB stack. An ESP32 cannot hold a frame, let alone a registered pair of them.'
          : 'Every channel here is a digital bus, a counted pulse or an isolated contact, with the analogue channels on an external converter. That fits an ESP32 with margin and keeps the node cheap enough to have several.'),
      adcs: adcs,
      adcAddr: ADC_ADDR.slice(0, Math.max(1, adcs)),
      shtCount: sht.length,
      mux: sht.length > 2,
      eidPorts: eid.length,
      hx711: load.length,
      pcnt: pulse.length,
      din: din.length,
      dout: (p.out || []).filter(function (o) { return o[0] === 'dout'; }).length,
      pwm: (p.out || []).filter(function (o) { return o[0] === 'pwm'; }).length,
      analog: an.length,
      camera: cam,
      server: server
    };
  }

  /* ---------------------------------------------------------------- architecture */
  function architecture(p, b) {
    var rows = [];
    rows.push(['Field devices', (p.ch || []).length + ' input channels across ' + uniq((p.ch || []).map(kindOf)).length + ' kinds',
      'Each one declared in the project record, which is what generates every table below.']);
    if (b.eidPorts) rows.push(['Identification', b.eidPorts + ' reader port' + (b.eidPorts > 1 ? 's' : '') + ' on hardware UARTs',
      'A software serial port drops frames at 9 600 baud under load. The reader gets a real UART.']);
    if (b.hx711) rows.push(['Weighing', b.hx711 + ' HX711 bridge amplifier' + (b.hx711 > 1 ? 's' : ''),
      'A dedicated 24-bit bridge amplifier; a general-purpose converter has neither the gain nor the noise floor.']);
    if (b.analog) rows.push(['Analogue', b.analog + ' channel' + (b.analog > 1 ? 's' : '') + ' on ' + b.adcs + ' ADS1115 at ' + b.adcAddr.join(' and '),
      'ADC2 on the ESP32 is unusable while the radio is active, and ADC1 is not accurate enough for these sensors.']);
    if (b.shtCount) rows.push(['Temperature and humidity', b.shtCount + ' SHT31' + (b.mux ? ' through a TCA9548A at ' + MUX_ADDR : ' at ' + SHT_ADDR.slice(0, b.shtCount).join(' and ')),
      b.mux ? 'More than two SHT31s cannot share the part\'s two addresses.' : 'Within the two addresses the part provides.']);
    if (b.pcnt) rows.push(['Pulse counting', b.pcnt + ' hardware PCNT unit' + (b.pcnt > 1 ? 's' : ''),
      'Counted in hardware so that pulses during a sleep or a busy loop are not lost.']);
    if (b.din) rows.push(['Contacts', b.din + ' isolated digital input' + (b.din > 1 ? 's' : ''),
      '24 V field devices reach a 3.3 V pin only through an optocoupler.']);
    if (b.dout || b.pwm) rows.push(['Outputs', b.dout + ' driven output' + (b.dout === 1 ? '' : 's') + (b.pwm ? ' and ' + b.pwm + ' advisory setpoint' + (b.pwm === 1 ? '' : 's') : ''),
      'Indication and advisory only. Nothing here owns a safety function.']);
    rows.push(['Record', 'One row per sample or per event, with a client-generated identifier',
      'The identifier is what makes a resend after a reconnection idempotent, which is the whole of the offline-first design in Module 15.']);
    rows.push(['Quality', 'Every channel reports ok, missing, stale, range or uncalibrated',
      'A value with no quality gets averaged into a decision by somebody downstream.']);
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
     A parametric enclosure macro. It is Python, it is valid Python, and it has never been opened
     in FreeCAD because FreeCAD is not installed on the machine that generated it. */
  function cadParts(p, b) {
    var rows = [
      ['Enclosure body', 'Polycarbonate, IP66 where the build is washed down', 'Holds the controller, the isolation board and the terminal rail'],
      ['Lid with gasket', 'Captive screws, continuous gasket', 'A lid that needs four loose screws loses one in the first service'],
      ['DIN rail', '35 mm, horizontal', 'Everything that can mount on rail does, so a field replacement is a clip rather than a drill'],
      ['Gland plate', 'Bottom face only, glands pointing down', 'Water runs down a cable and sits on an upward-facing gland'],
      ['Breather plug', 'Gore-type vent, one per enclosure', 'Condensation inside a sealed box is what kills farm electronics, not ingress'],
      ['Desiccant pocket', 'Serviceable, with a replacement date', 'A desiccant nobody replaces is a decoration']
    ];
    if (b.eidPorts) rows.push(['Antenna bracket', 'Non-ferrous, 150 mm clearance from steel', 'Steel in the antenna field shortens the read range and looks like a failing reader']);
    if (b.hx711) rows.push(['Amplifier sub-enclosure', 'Separate small box at the cells', 'Keeps the millivolt run short; the long run is then a digital one']);
    if (b.camera) rows.push(['Optical window', 'Heated, anti-reflective, replaceable', 'A fogged window produces plausible wrong measurements, which is worse than none']);
    return rows;
  }

  function freecad(p, b) {
    var w = b.camera ? 260 : (b.hx711 ? 250 : 200);
    var h = b.camera ? 200 : (b.hx711 ? 200 : 150);
    var d = b.camera ? 140 : (b.hx711 ? 120 : 100);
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
      ['ip', b.server ? 'IP20 cabinet' : 'IP66', '—', b.server ? 'Indoor lockable cabinet, not a field enclosure' : 'Washed-down field enclosure']
    ];
    var L = [];
    L.push('# ' + p.id + '-MEC-000.FCMacro — ' + p.name + ' enclosure');
    L.push('# Generated by AgroRobot Academy, Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('#');
    L.push('# This macro has never been opened. FreeCAD is not installed on the machine that');
    L.push('# generated it, so no solid has ever been produced from these lines and no fit,');
    L.push('# interference or manufacturability has been checked. It was checked as Python only.');
    L.push('#');
    L.push('# Edit the parameters, run the macro in FreeCAD, and read what it makes before you cut.');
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
    L.push('    opening = Part.makeBox(body_w, body_d, wall * 2,');
    L.push('                           Vector(wall, wall, body_h + wall - wall))');
    L.push('    return shell.cut(opening)');
    L.push('');
    L.push('');
    L.push('def make_glands():');
    L.push('    """Cable glands, bottom face only. Upward-facing glands collect water."""');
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
    L.push('    """One breather plug. Condensation, not ingress, is what kills these boxes."""');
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
     exist, no electrical rule check run. It is checked here for balanced parentheses only. */
  function netlist(p, b) {
    var comps = [], nets = [], refN = { U: 0, J: 0, R: 0, C: 0, D: 0, K: 0 };
    function ref(pfx) { refN[pfx] = (refN[pfx] || 0) + 1; return pfx + refN[pfx]; }
    function comp(r, value, fp, note) { comps.push({ ref: r, value: value, fp: fp, note: note }); return r; }
    function net(name, nodes, note) { nets.push({ name: name, nodes: nodes, note: note }); }

    var mcu = comp(ref('U'), b.camera ? 'Raspberry Pi 40-pin header' : 'ESP32-WROOM-32',
      b.camera ? 'Connector:Raspberry_Pi_2_3' : 'RF_Module:ESP32-WROOM-32',
      b.server ? 'The cabinet monitor, on a USB cable to the server' : 'The controller');
    var pwr = comp(ref('J'), '24V supply in', 'TerminalBlock:TerminalBlock_bornier-2', 'Extra-low voltage from a supply an electrician installed');
    var reg = comp(ref('U'), '24V to 5V buck', 'Converter_DCDC:Converter_DCDC_XP-Power', 'Field voltage to logic voltage');
    net('GND', [pwr + '-2', reg + '-2', mcu + '-GND'], 'One ground, star point at the regulator');
    net('+24V', [pwr + '-1', reg + '-1'], 'Field supply rail');
    net('+5V', [reg + '-3'], 'Logic supply');
    net('+3V3', [mcu + '-3V3'], 'Sensor supply, from the module regulator');

    /* I2C bus where anything needs it */
    var needI2c = b.shtCount > 0 || b.analog > 0;
    if (needI2c && mcu) {
      var rp1 = comp(ref('R'), '4k7', 'Resistor_SMD:R_0805_2012Metric', 'SDA pull-up');
      var rp2 = comp(ref('R'), '4k7', 'Resistor_SMD:R_0805_2012Metric', 'SCL pull-up');
      net('SDA', [mcu + '-IO' + PINS.sda, rp1 + '-1'], 'I²C data, GPIO' + PINS.sda);
      net('SCL', [mcu + '-IO' + PINS.scl, rp2 + '-1'], 'I²C clock, GPIO' + PINS.scl);
    }
    /* SHT31s, with a multiplexer beyond two */
    var shts = chOf(p, 'sht');
    if (shts.length && mcu) {
      if (b.mux) {
        var mux = comp(ref('U'), 'TCA9548A', 'Package_SO:TSSOP-24_4.4x7.8mm_P0.65mm', 'Multiplexer at ' + MUX_ADDR + '; three SHT31s cannot share two addresses');
        net('MUX_ADDR_' + MUX_ADDR.replace('0x', ''), [mux + '-A0', 'GND'], 'Address straps for ' + MUX_ADDR);
        shts.forEach(function (c, i) {
          var u = comp(ref('U'), 'SHT31', 'Sensor:SHT31', c[1]);
          net('SHT' + (i + 1) + '_SDA', [mux + '-SD' + i, u + '-SDA'], c[1] + ' on multiplexer channel ' + i);
          net('SHT' + (i + 1) + '_SCL', [mux + '-SC' + i, u + '-SCL'], c[1] + ' clock');
        });
      } else {
        shts.forEach(function (c, i) {
          var u = comp(ref('U'), 'SHT31', 'Sensor:SHT31', c[1] + ' at ' + SHT_ADDR[i]);
          net('SDA', [u + '-SDA'], c[1] + ' at ' + SHT_ADDR[i]);
        });
      }
    }
    /* External converters for every analogue channel */
    var an = analogCh(p);
    if (an.length && mcu) {
      for (var a = 0; a < b.adcs; a++) {
        var adc = comp(ref('U'), 'ADS1115', 'Package_SO:MSOP-10_3x3mm_P0.5mm', 'External converter at ' + b.adcAddr[a] + '; ADC2 is unusable with the radio active');
        an.slice(a * 4, a * 4 + 4).forEach(function (c, i) {
          var j = comp(ref('J'), c[1], 'TerminalBlock:TerminalBlock_bornier-2', c[2]);
          net('AIN' + (a * 4 + i), [adc + '-AIN' + i, j + '-1'], c[1] + ' into converter ' + b.adcAddr[a] + ' channel ' + i);
        });
      }
    }
    /* EID reader ports */
    chOf(p, 'eid').forEach(function (c, i) {
      var j = comp(ref('J'), 'EID reader ' + (i + 1), 'TerminalBlock:TerminalBlock_bornier-4', c[2]);
      var lvl = comp(ref('U'), 'RS-232 transceiver', 'Package_SO:SOIC-16_3.9x9.9mm_P1.27mm', 'The reader speaks RS-232; the controller does not');
      {
        net('EID' + (i + 1) + '_RX', [mcu + '-IO' + PINS.uartRx[i], lvl + '-R1OUT'], 'Reader ' + (i + 1) + ' into GPIO' + PINS.uartRx[i] + ' (hardware UART)');
        net('EID' + (i + 1) + '_TX', [mcu + '-IO' + PINS.uartTx[i], lvl + '-T1IN'], 'Controller to reader ' + (i + 1) + ' on GPIO' + PINS.uartTx[i]);
      }
      net('EID' + (i + 1) + '_A', [j + '-1', lvl + '-R1IN'], 'Shielded pair to the reader, 8 m maximum');
    });
    /* Load cells */
    chOf(p, 'load').forEach(function (c, i) {
      var hx = comp(ref('U'), 'HX711', 'Package_SO:SOIC-16_3.9x9.9mm_P1.27mm', '24-bit bridge amplifier for ' + c[1]);
      var jb = comp(ref('J'), 'Load cell summing box', 'TerminalBlock:TerminalBlock_bornier-6', c[2]);
      net('BRIDGE' + (i + 1) + '_EXC', [hx + '-E+', jb + '-1'], 'Bridge excitation, monitored on its own channel');
      net('BRIDGE' + (i + 1) + '_SIG', [hx + '-A+', jb + '-3'], 'Millivolt signal; keep this run short and shielded');
      {
        net('HX' + (i + 1) + '_DT', [mcu + '-IO' + PINS.hx711[i][0], hx + '-DOUT'], 'Data on GPIO' + PINS.hx711[i][0]);
        net('HX' + (i + 1) + '_SCK', [mcu + '-IO' + PINS.hx711[i][1], hx + '-PD_SCK'], 'Clock on GPIO' + PINS.hx711[i][1]);
      }
    });
    /* Pulse inputs */
    chOf(p, 'pulse').forEach(function (c, i) {
      var j = comp(ref('J'), c[1], 'TerminalBlock:TerminalBlock_bornier-2', c[2]);
      var oc = comp(ref('U'), 'Optocoupler', 'Package_DIP:DIP-4_W7.62mm', 'Field meter to logic');
      net('PULSE' + (i + 1), [mcu + '-IO' + PINS.pulse[i], oc + '-4'], c[1] + ' into hardware counter on GPIO' + PINS.pulse[i]);
      net('PULSE' + (i + 1) + '_F', [j + '-1', oc + '-1'], 'Field side of ' + c[1]);
    });
    /* Digital inputs */
    chOf(p, 'din').forEach(function (c, i) {
      var j = comp(ref('J'), c[1], 'TerminalBlock:TerminalBlock_bornier-2', c[2]);
      var oc2 = comp(ref('U'), 'Optocoupler', 'Package_DIP:DIP-4_W7.62mm', '24 V contact to a 3.3 V pin');
      if (PINS.din[i] !== undefined) net('DIN' + (i + 1), [mcu + '-IO' + PINS.din[i], oc2 + '-4'], c[1] + ' on GPIO' + PINS.din[i]);
      net('DIN' + (i + 1) + '_F', [j + '-1', oc2 + '-1'], 'Field side of ' + c[1]);
    });
    /* Outputs */
    (p.out || []).forEach(function (o, i) {
      var j = comp(ref('J'), o[1], 'TerminalBlock:TerminalBlock_bornier-2', o[2]);
      if (o[0] === 'dout') {
        var drv = comp(ref('U'), 'Isolating output driver', 'Package_SO:SOIC-8_3.9x4.9mm_P1.27mm', 'Drives ' + o[1]);
        var fw = comp(ref('D'), 'Flyback diode', 'Diode_SMD:D_SMA', 'Inductive load protection');
        if (PINS.dout[i] !== undefined) net('DOUT' + (i + 1), [mcu + '-IO' + PINS.dout[i], drv + '-IN'], o[1] + ' on GPIO' + PINS.dout[i]);
        net('DOUT' + (i + 1) + '_F', [drv + '-OUT', j + '-1', fw + '-A'], 'Field side of ' + o[1]);
      } else {
        var buf = comp(ref('U'), '0–10 V buffer', 'Package_SO:SOIC-8_3.9x4.9mm_P1.27mm', 'Advisory setpoint buffer');
        var rc = comp(ref('R'), '10k', 'Resistor_SMD:R_0805_2012Metric', 'PWM filter resistor');
        var cc = comp(ref('C'), '10u', 'Capacitor_SMD:C_0805_2012Metric', 'PWM filter capacitor');
        net('PWM' + (i + 1), [mcu + '-IO' + PINS.dout[i], rc + '-1'], o[1] + ' PWM source');
        net('PWM' + (i + 1) + '_F', [buf + '-OUT', j + '-1', cc + '-1'], 'Advisory 0–10 V output; not a control loop');
      }
    });

    var L = [];
    L.push('(export (version D)');
    L.push('  (design');
    L.push('    (source "' + p.id + ' ' + p.name + '")');
    L.push('    (date "generated, never imported")');
    L.push('    (tool "AgroRobot Academy Livestock IIMS generator ' + VERSION + ' rev ' + REV + '")');
    L.push('    (comment (number "1") (value "Generated from the project channel list. Never imported into KiCad."))');
    L.push('    (comment (number "2") (value "No footprint here has been verified to exist in any library."))');
    L.push('    (comment (number "3") (value "No electrical rule check has been run and no board has been laid out.")))');
    L.push('  (components');
    comps.forEach(function (c) {
      L.push('    (comp (ref "' + c.ref + '")');
      L.push('      (value "' + c.value + '")');
      L.push('      (footprint "' + c.fp + '")');
      L.push('      (fields (field (name "Note") "' + c.note.replace(/"/g, "'") + '")))');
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
    var rows = [
      ['Field and logic separation', 'Keep the 24 V field side and the 3.3 V logic side on opposite sides of the optocouplers, with no copper crossing between them', 'The isolation is only worth having if the layout preserves it'],
      ['Ground', 'One ground plane on the logic side, star point at the regulator', 'Multiple ground paths through a damp enclosure produce a reading that follows the weather'],
      ['Supply decoupling', '100 nF at every integrated circuit supply pin, 10 µF bulk at the regulator', 'Standard practice, omitted often enough to be worth stating'],
      ['Creepage at the field terminals', 'At least 3 mm between 24 V terminals and anything else', 'A washed-down enclosure gets damp inside whatever the rating says']
    ];
    if (b.hx711) rows.push(['Bridge signal routing', 'Differential pair, guarded, away from any switching node, and as short as the mechanics allow', 'A load cell signal is millivolts; a switching regulator 10 mm away is a weight that follows the supply']);
    if (b.eidPorts) rows.push(['Reader antenna drive', 'No ground pour under the antenna connector, no switching node within 20 mm', 'The antenna is a tuned circuit and copper near it detunes it']);
    if (b.analog) rows.push(['Converter reference', 'Separate analogue ground return to the converter, joined at the star point only', 'A shared return turns every digital edge into an analogue offset']);
    rows.push(['What this is not', 'There is no board. No layout has been produced, no design rule check run and no manufacturer consulted', 'These are the rules a layout would have to meet, written before the layout exists']);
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
     is checked against the module's own constraints before it is emitted. */
  function pinTable(p, b) {
    var rows = [];
    function note(gpio) {
      var n = [];
      if (PINS.inputOnly.indexOf(gpio) >= 0) n.push('input only, no pull-up');
      if (PINS.strapping.indexOf(gpio) >= 0) n.push('strapping pin: must not be held at boot');
      if (PINS.adc2.indexOf(gpio) >= 0) n.push('ADC2, unusable with the radio active — digital use only here');
      if (PINS.flash.indexOf(gpio) >= 0) n.push('FLASH — never use');
      return n.join('; ') || '—';
    }
    if (b.shtCount || b.analog) {
      rows.push(['GPIO' + PINS.sda, 'I²C SDA', 'Shared bus: ' + (b.shtCount ? b.shtCount + ' SHT31' : '') + (b.shtCount && b.analog ? ' and ' : '') + (b.analog ? b.adcs + ' ADS1115' : ''), note(PINS.sda)]);
      rows.push(['GPIO' + PINS.scl, 'I²C SCL', 'Same bus', note(PINS.scl)]);
    }
    chOf(p, 'eid').forEach(function (c, i) {
      rows.push(['GPIO' + PINS.uartRx[i], 'UART RX', c[1] + ' — reader into the controller', note(PINS.uartRx[i])]);
      rows.push(['GPIO' + PINS.uartTx[i], 'UART TX', c[1] + ' — controller to reader', note(PINS.uartTx[i])]);
    });
    chOf(p, 'load').forEach(function (c, i) {
      rows.push(['GPIO' + PINS.hx711[i][0], 'HX711 DT', c[1] + ' data', note(PINS.hx711[i][0])]);
      rows.push(['GPIO' + PINS.hx711[i][1], 'HX711 SCK', c[1] + ' clock', note(PINS.hx711[i][1])]);
    });
    chOf(p, 'pulse').forEach(function (c, i) {
      rows.push(['GPIO' + PINS.pulse[i], 'PCNT input', c[1] + ' — hardware counter unit ' + i, note(PINS.pulse[i])]);
    });
    chOf(p, 'din').forEach(function (c, i) {
      if (PINS.din[i] === undefined) return;
      rows.push(['GPIO' + PINS.din[i], 'Digital input', c[1] + ' through an optocoupler', note(PINS.din[i])]);
    });
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) return;
      rows.push(['GPIO' + PINS.dout[i], o[0] === 'pwm' ? 'PWM output' : 'Digital output', o[1], note(PINS.dout[i])]);
    });
    analogCh(p).forEach(function (c, i) {
      rows.push(['ADS1115 ' + b.adcAddr[Math.floor(i / 4)] + ' AIN' + (i % 4), 'External converter', c[1], 'Not a module pin: every analogue channel is external because ADC2 is unusable with Wi-Fi and ADC1 is not good enough']);
    });
    rows.push(['GPIO' + PINS.led, 'Status LED', 'Heartbeat; a node with a steady LED has stopped', note(PINS.led)]);
    return rows;
  }

  /* ---------------------------------------------------------------- simulation
     An ngspice deck for whatever analogue front end the build actually has. Never simulated:
     ngspice is not installed here, and every expected value in the deck was computed by hand. */
  function spice(p, b) {
    var kind = b.hx711 ? 'load cell bridge' : (b.analog ? 'analogue input conditioning' : 'none');
    var L = [];
    L.push('* ' + p.id + '-SIM-001.cir — ' + p.name);
    L.push('* Generated by the Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('*');
    L.push('* NEVER SIMULATED. ngspice is not installed on the machine that generated this deck.');
    L.push('* Every expected value in the comments was computed by hand from the component values');
    L.push('* and is an arithmetic claim, not a simulation result.');
    L.push('*');
    if (kind === 'none') {
      L.push('* This build has no analogue front end: every channel is a digital bus, a counted');
      L.push('* pulse or an isolated contact. The deck below therefore models the only analogue');
      L.push('* thing present, the supply rail divider, and nothing else.');
      L.push('');
      L.push('V24 in 0 DC 24');
      L.push('R1 in mid 100k      ; top of the divider');
      L.push('R2 mid 0 10k        ; bottom');
      L.push('* Expected: 24 * 10k / 110k = 2.181818 V at mid, inside the ADS1115 4.096 V range.');
      L.push('.op');
      L.push('.end');
      return { src: L.join('\n'), kind: kind };
    }
    if (b.hx711) {
      L.push('* Load cell bridge, four 350 ohm shear-beam cells in parallel, 2 mV/V output.');
      L.push('* Excitation 5 V, so full scale is 10 mV differential at the summed cell capacity.');
      L.push('');
      L.push('VEXC exc 0 DC 5');
      L.push('* Bridge modelled as two dividers; the imbalance is the signal.');
      L.push('RA exc sigp 87.5      ; 350 ohm / 4 cells in parallel');
      L.push('RB sigp 0 87.5');
      L.push('RC exc sign 87.5');
      L.push('RD sign 0 87.5');
      L.push('* Signal source representing the strain-induced imbalance at half scale.');
      L.push('VSIG sigp sigm 0.005  ; 5 mV = half of the 10 mV full scale');
      L.push('* Expected: 5 mV differential at half of the summed capacity, 10 mV at full.');
      L.push('* The HX711 at gain 128 maps +/-20 mV onto the full 24-bit range, so half scale');
      L.push('* is about 0.25 of full code: 5 mV / 20 mV = 0.25.');
      L.push('');
      L.push('* Cable model: 8 m of shielded pair, 0.08 ohm/m per conductor.');
      L.push('RCAB1 sigp amp_p 0.64');
      L.push('RCAB2 sign amp_n 0.64');
      L.push('RIN amp_p amp_n 10meg  ; HX711 input impedance, so the cable drop is negligible');
      L.push('* Expected: the 0.64 ohm cable resistance against a 10 Mohm input divides the');
      L.push('* signal by about 1.3e-7, which is six orders below the 24-bit resolution.');
      L.push('.op');
      L.push('.end');
      return { src: L.join('\n'), kind: kind };
    }
    L.push('* Analogue input conditioning for the ' + b.analog + ' analogue channel' + (b.analog > 1 ? 's' : '') + ' of this build.');
    L.push('* Each sensor presents 0-5 V; the ADS1115 runs from 3.3 V with a 4.096 V reference,');
    L.push('* so every channel is divided before it reaches the converter.');
    L.push('');
    L.push('VSENS in 0 DC 5');
    L.push('R1 in mid 10k');
    L.push('R2 mid 0 15k');
    L.push('C1 mid 0 100n        ; anti-alias, -3 dB at 1/(2*pi*R*C) with R = 6k parallel');
    L.push('* Expected: 5 * 15k / 25k = 3.000000 V at mid, inside the 4.096 V range with margin.');
    L.push('* Corner: R1 || R2 = 6k, so f = 1/(2*pi*6000*100e-9) = 265.258 Hz.');
    L.push('* That is far above the 60 s sampling interval and far below any switching noise.');
    L.push('.op');
    L.push('.ac dec 20 1 10k');
    L.push('.end');
    return { src: L.join('\n'), kind: kind };
  }

  function simSteps(p, b, kind) {
    if (kind === 'none') {
      return [['Operating point', 'Divider output 2.181818 V', 'Computed by hand: 24 V × 10k / 110k. Never simulated.']];
    }
    if (b.hx711) {
      return [
        ['Operating point', 'Differential 5 mV at half scale', 'Computed by hand from 2 mV/V at 5 V excitation. Never simulated.'],
        ['Cable loading', 'Signal loss below 1 part in 10⁶', '0.64 Ω of cable against a 10 MΩ input. Arithmetic, not a simulation.'],
        ['Full scale', '10 mV differential at the summed cell capacity', 'The number the HX711 gain is chosen against.']
      ];
    }
    return [
      ['Operating point', 'Divided output 3.000000 V from a 5 V sensor', 'Computed by hand: 5 × 15k / 25k. Never simulated.'],
      ['Anti-alias corner', '265.258 Hz', '1/(2π × 6 kΩ × 100 nF), with 6 kΩ the parallel combination. Arithmetic only.'],
      ['Headroom', '1.096 V below the 4.096 V reference', 'So a sensor that overshoots its range is still readable rather than clipped.']
    ];
  }

  /* ---------------------------------------------------------------- C++ core
     The one artefact here that was compiled. Portable, no dynamic allocation, no I/O, so the same
     header is used by the firmware, by the host test and by the generated check translation unit. */
  function core(p, b) {
    var eid = hasKind(p, 'eid');
    var load = hasKind(p, 'load');
    var sht = hasKind(p, 'sht');
    var pulse = hasKind(p, 'pulse');
    var L = [];
    L.push('/* lia_core.h — portable livestock computation and decision core');
    L.push(' * ' + p.id + ' ' + p.name);
    L.push(' * Generated by the AgroRobot Academy Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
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
    L.push('#ifndef LIA_CORE_H');
    L.push('#define LIA_CORE_H');
    L.push('');
    L.push('#include <math.h>');
    L.push('');
    L.push('/* Quality of a single channel reading. A value without one of these gets averaged into');
    L.push(' * somebody\'s decision, which is the failure this enum exists to prevent. */');
    L.push('enum LiaQuality {');
    L.push('  LIA_OK = 0,       /* converted, in range, fresh, calibration current */');
    L.push('  LIA_MISSING,      /* the channel produced nothing */');
    L.push('  LIA_STALE,        /* older than the channel\'s agreed interval */');
    L.push('  LIA_RANGE,        /* outside the sensor\'s stated range */');
    L.push('  LIA_UNCAL         /* past its calibration or cell replacement date */');
    L.push('};');
    L.push('');
    if (eid) {
      L.push('/* The outcome of an attempt to identify an animal. The order matters and is tested. */');
      L.push('enum LiaRead {');
      L.push('  LIA_READ_OK = 0,      /* one animal present, one valid code */');
      L.push('  LIA_READ_SERVICE,     /* the station is out of service; nothing is published */');
      L.push('  LIA_READ_AMBIGUOUS,   /* more than one animal in the read zone */');
      L.push('  LIA_READ_ABSENT,      /* no animal in the read zone */');
      L.push('  LIA_READ_INVALID,     /* an animal is present and the code did not validate */');
      L.push('  LIA_READ_NONE         /* an animal is present and nothing was read at all */');
      L.push('};');
      L.push('');
    }
    if (load) {
      L.push('/* The outcome of an attempt to record a weight. */');
      L.push('enum LiaWeigh {');
      L.push('  LIA_WEIGH_OK = 0,        /* settled, identified, gates closed */');
      L.push('  LIA_WEIGH_SERVICE,       /* out of service */');
      L.push('  LIA_WEIGH_GATE_OPEN,     /* a gate is open, so the platform is not carrying one animal */');
      L.push('  LIA_WEIGH_NO_ID,         /* a weight with no animal attached is not a record */');
      L.push('  LIA_WEIGH_OVERLOAD,      /* above the platform rating; the reading is not trustworthy */');
      L.push('  LIA_WEIGH_UNSETTLED,     /* the spread over the window exceeded the limit */');
      L.push('  LIA_WEIGH_OPERATOR       /* unsettled, but the operator accepted it; recorded as such */');
      L.push('};');
      L.push('');
    }
    L.push('/* ---------------------------------------------------------------- quality helpers */');
    L.push('');
    L.push('/* A reading outside its stated range is a fault, not a measurement. */');
    L.push('inline LiaQuality lia_range_flag(double v, double lo, double hi) {');
    L.push('  if (!(v == v)) return LIA_MISSING;   /* NaN compares false with itself */');
    L.push('  if (v < lo || v > hi) return LIA_RANGE;');
    L.push('  return LIA_OK;');
    L.push('}');
    L.push('');
    L.push('/* A reading older than its agreed interval is stale and must not drive a decision. */');
    L.push('inline LiaQuality lia_age_flag(long age_s, long max_age_s) {');
    L.push('  if (age_s < 0) return LIA_MISSING;');
    L.push('  if (age_s > max_age_s) return LIA_STALE;');
    L.push('  return LIA_OK;');
    L.push('}');
    L.push('');
    L.push('/* A calibration or an electrochemical cell past its date reads plausibly and wrongly. */');
    L.push('inline LiaQuality lia_cal_flag(long days_since_cal, long cal_interval_days) {');
    L.push('  if (days_since_cal < 0) return LIA_MISSING;');
    L.push('  if (days_since_cal > cal_interval_days) return LIA_UNCAL;');
    L.push('  return LIA_OK;');
    L.push('}');
    L.push('');
    L.push('/* ---------------------------------------------------------------- environment */');
    L.push('');
    L.push('/* Temperature-humidity index.');
    L.push(' *   THI = (1.8*T + 32) - (0.55 - 0.0055*RH) * (1.8*T - 26)');
    L.push(' * NRC (1971), the form used in most dairy heat-stress work.');
    L.push(' * Checks: at RH = 100 the result is exactly 1.8*T + 32; at 30 C and 50 %% RH it is 78.3. */');
    L.push('inline double lia_thi(double t_c, double rh_pct) {');
    L.push('  const double tf = 1.8 * t_c + 32.0;');
    L.push('  return tf - (0.55 - 0.0055 * rh_pct) * (1.8 * t_c - 26.0);');
    L.push('}');
    L.push('');
    L.push('/* Milk loss above a heat-stress threshold. The threshold and the slope are herd-specific');
    L.push(' * management figures, NOT measured constants, and every page that shows this says so. */');
    L.push('inline double lia_thi_loss(double thi, double threshold, double kg_per_unit) {');
    L.push('  const double over = thi - threshold;');
    L.push('  return over > 0.0 ? over * kg_per_unit : 0.0;');
    L.push('}');
    L.push('');
    L.push('/* ---------------------------------------------------------------- milk */');
    L.push('');
    L.push('/* 4%% fat-corrected milk, kg/day. Gaines (1928); reproduced in NRC (2001).');
    L.push(' * Check: milk already at 4.0 %% fat corrects to itself. */');
    L.push('inline double lia_fcm4(double milk_kg, double fat_pct) {');
    L.push('  const double fat_kg = milk_kg * fat_pct / 100.0;');
    L.push('  return 0.4 * milk_kg + 15.0 * fat_kg;');
    L.push('}');
    L.push('');
    L.push('/* Energy-corrected milk, kg/day: 0.327*M + 12.95*F + 7.20*P, F and P in kg. */');
    L.push('inline double lia_ecm(double milk_kg, double fat_pct, double protein_pct) {');
    L.push('  const double f = milk_kg * fat_pct / 100.0;');
    L.push('  const double pr = milk_kg * protein_pct / 100.0;');
    L.push('  return 0.327 * milk_kg + 12.95 * f + 7.20 * pr;');
    L.push('}');
    L.push('');
    L.push('/* Net energy of lactation in one kg of milk, Mcal/kg. NRC (2001). */');
    L.push('inline double lia_nel_milk(double fat_pct, double protein_pct, double lactose_pct) {');
    L.push('  return 0.0929 * fat_pct + 0.0547 * protein_pct + 0.0395 * lactose_pct;');
    L.push('}');
    L.push('');
    L.push('/* Wood\'s lactation curve, kg/day at t days in milk. Wood (1967) Nature 216:164-165. */');
    L.push('inline double lia_wood(double a, double bb, double c, double t) {');
    L.push('  if (t <= 0.0) return 0.0;');
    L.push('  return a * pow(t, bb) * exp(-c * t);');
    L.push('}');
    L.push('');
    L.push('/* Day of peak yield: the derivative of Wood\'s curve is zero at t = b/c. */');
    L.push('inline double lia_wood_peak_day(double bb, double c) {');
    L.push('  if (c <= 0.0) return 0.0;');
    L.push('  return bb / c;');
    L.push('}');
    L.push('');
    L.push('/* Peak yield: a*(b/c)^b*exp(-b). Must equal lia_wood evaluated at the peak day. */');
    L.push('inline double lia_wood_peak(double a, double bb, double c) {');
    L.push('  const double tp = lia_wood_peak_day(bb, c);');
    L.push('  if (tp <= 0.0) return 0.0;');
    L.push('  return a * pow(tp, bb) * exp(-bb);');
    L.push('}');
    L.push('');
    L.push('/* ---------------------------------------------------------------- intake */');
    L.push('');
    L.push('/* Dry matter intake of a lactating dairy cow, kg/day. NRC (2001) eq. 9-1.');
    L.push(' * Fitted to Holstein-type dairy cattle. It is not a sheep, beef or buffalo equation. */');
    L.push('inline double lia_dmi_lactating(double bw_kg, double fcm_kg, double week_of_lactation) {');
    L.push('  const double mbw = pow(bw_kg, 0.75);');
    L.push('  const double lag = 1.0 - exp(-0.192 * (week_of_lactation + 3.67));');
    L.push('  return (0.372 * fcm_kg + 0.0968 * mbw) * lag;');
    L.push('}');
    L.push('');
    L.push('/* Free water intake of a lactating cow, kg/day.');
    L.push(' * Murphy, Davis & McCoy (1983) J. Dairy Sci. 66:35-38. Fitted to Holsteins in early');
    L.push(' * lactation; outside that population this is extrapolation. */');
    L.push('inline double lia_water_intake(double dmi_kg, double milk_kg, double t_min_c, double na_g) {');
    L.push('  return 15.99 + 1.58 * dmi_kg + 0.90 * milk_kg + 0.05 * na_g + 1.20 * t_min_c;');
    L.push('}');
    L.push('');
    L.push('/* Feed conversion ratio, kg feed per kg gain. Returns a negative sentinel on zero gain,');
    L.push(' * because an infinite ratio printed as a number is how a report becomes nonsense. */');
    L.push('inline double lia_fcr(double feed_kg, double gain_kg) {');
    L.push('  if (!(gain_kg > 0.0)) return -1.0;');
    L.push('  return feed_kg / gain_kg;');
    L.push('}');
    L.push('');
    L.push('/* Average daily gain, kg/day. One weighing cannot produce a gain, so days must exceed 0. */');
    L.push('inline double lia_adg(double start_kg, double end_kg, double days) {');
    L.push('  if (!(days > 0.0)) return 0.0;');
    L.push('  return (end_kg - start_kg) / days;');
    L.push('}');
    L.push('');
    L.push('/* ---------------------------------------------------------------- herd */');
    L.push('');
    L.push('/* Effective population size for separate sexes. Wright (1931) Genetics 16:97-159.');
    L.push(' * Dominated by the scarcer sex: 2 males and 50 females give 7.692308, not 52. */');
    L.push('inline double lia_ne(double n_male, double n_female) {');
    L.push('  const double tot = n_male + n_female;');
    L.push('  if (!(tot > 0.0)) return 0.0;');
    L.push('  return 4.0 * n_male * n_female / tot;');
    L.push('}');
    L.push('');
    L.push('/* Rate of inbreeding per generation: dF = 1/(2*Ne). Wright (1931). */');
    L.push('inline double lia_delta_f(double ne) {');
    L.push('  if (!(ne > 0.0)) return 0.0;');
    L.push('  return 1.0 / (2.0 * ne);');
    L.push('}');
    L.push('');
    L.push('/* One path contribution to Wright\'s coefficient of inbreeding:');
    L.push(' *   (1/2)^(n1+n2+1) * (1 + F_A).  Wright (1922) Am. Nat. 56:330-338.');
    L.push(' * Full sibs are two such paths with n1 = n2 = 1 and sum to 0.25. */');
    L.push('inline double lia_inbreeding_path(int n1, int n2, double f_ancestor) {');
    L.push('  return pow(0.5, (double)(n1 + n2 + 1)) * (1.0 + f_ancestor);');
    L.push('}');
    L.push('');
    L.push('/* An indicator is a count over a denominator. A count on its own is not one. */');
    L.push('inline double lia_rate_pct(double count, double denominator) {');
    L.push('  if (!(denominator > 0.0)) return -1.0;');
    L.push('  return 100.0 * count / denominator;');
    L.push('}');
    L.push('');
    L.push('/* Hen-day production: eggs over bird-days actually present, not birds placed. */');
    L.push('inline double lia_hen_day_pct(double eggs, double bird_days) {');
    L.push('  return lia_rate_pct(eggs, bird_days);');
    L.push('}');
    L.push('');
    L.push('/* Liveweight in pounds from heart girth and body length, both in inches.');
    L.push(' * Schaeffer\'s rule, divisor 300 for cattle and 400 for pigs. An extension rule of thumb');
    L.push(' * for a yard with no scale, NOT a calibrated instrument. */');
    L.push('inline double lia_schaeffer_lb(double girth_in, double length_in, double divisor) {');
    L.push('  if (!(divisor > 0.0)) return 0.0;');
    L.push('  return girth_in * girth_in * length_in / divisor;');
    L.push('}');
    L.push('');
    if (pulse) {
      L.push('/* ---------------------------------------------------------------- metering */');
      L.push('');
      L.push('/* Litres from a hardware pulse count difference. The count is monotonic and wraps at');
      L.push(' * the counter width, so the difference is taken modulo that width. */');
      L.push('inline double lia_pulse_litres(unsigned long now, unsigned long then,');
      L.push('                               unsigned long wrap, double litres_per_pulse) {');
      L.push('  const unsigned long d = (now >= then) ? (now - then) : (wrap - then + now);');
      L.push('  return (double)d * litres_per_pulse;');
      L.push('}');
      L.push('');
    }
    if (eid) {
      L.push('/* ---------------------------------------------------------------- identification */');
      L.push('');
      L.push('/* An ISO 11784 code arrives from the reader as fifteen decimal digits: three for the');
      L.push(' * country code and twelve for the national identification number. A short, long or');
      L.push(' * non-numeric read is refused, because a truncated code can coincidentally match a');
      L.push(' * different animal and attaching a record to the wrong animal is silent. */');
      L.push('inline bool lia_eid_valid(const char *code, int len) {');
      L.push('  if (code == 0 || len != 15) return false;');
      L.push('  for (int i = 0; i < len; ++i) {');
      L.push('    if (code[i] < \'0\' || code[i] > \'9\') return false;');
      L.push('  }');
      L.push('  return true;');
      L.push('}');
      L.push('');
      L.push('/* The country code is the first three digits. ISO 11784 allocates ten bits to it. */');
      L.push('inline int lia_eid_country(const char *code, int len) {');
      L.push('  if (!lia_eid_valid(code, len)) return -1;');
      L.push('  return (code[0] - \'0\') * 100 + (code[1] - \'0\') * 10 + (code[2] - \'0\');');
      L.push('}');
      L.push('');
      L.push('/* The identification decision. The order is fixed and every branch is tested:');
      L.push(' *   out of service -> ambiguous -> absent -> nothing read -> invalid -> ok.');
      L.push(' * Service comes first because a station taken out of service must publish nothing at');
      L.push(' * all, including faults. Ambiguity comes before absence because two animals in the');
      L.push(' * zone is a worse condition than none and must not be masked by a beam bounce. */');
      L.push('inline LiaRead lia_decide_read(bool in_service, bool entry_beam, bool exit_beam,');
      L.push('                               const char *code, int len, bool read_happened) {');
      L.push('  if (!in_service) return LIA_READ_SERVICE;');
      L.push('  if (entry_beam && exit_beam) return LIA_READ_AMBIGUOUS;');
      L.push('  if (!entry_beam && !exit_beam) return LIA_READ_ABSENT;');
      L.push('  if (!read_happened) return LIA_READ_NONE;');
      L.push('  if (!lia_eid_valid(code, len)) return LIA_READ_INVALID;');
      L.push('  return LIA_READ_OK;');
      L.push('}');
      L.push('');
    }
    if (load) {
      L.push('/* ---------------------------------------------------------------- weighing */');
      L.push('');
      L.push('/* Median of a sample window, computed in place by selection so that no allocation and');
      L.push(' * no sort library are needed. n is small (a 3 s window at 80 Hz is 240 samples) and');
      L.push(' * the cost is irrelevant beside the settling wait. */');
      L.push('inline double lia_median(double *v, int n) {');
      L.push('  if (v == 0 || n <= 0) return 0.0;');
      L.push('  for (int i = 0; i < n; ++i) {');
      L.push('    int m = i;');
      L.push('    for (int j = i + 1; j < n; ++j) { if (v[j] < v[m]) m = j; }');
      L.push('    const double t = v[i]; v[i] = v[m]; v[m] = t;');
      L.push('  }');
      L.push('  if (n % 2) return v[n / 2];');
      L.push('  return 0.5 * (v[n / 2 - 1] + v[n / 2]);');
      L.push('}');
      L.push('');
      L.push('/* Spread over the window: max minus min. This is the number recorded beside every');
      L.push(' * weight, because it is what tells a later reader whether the animal was standing. */');
      L.push('inline double lia_spread(const double *v, int n) {');
      L.push('  if (v == 0 || n <= 0) return 0.0;');
      L.push('  double lo = v[0], hi = v[0];');
      L.push('  for (int i = 1; i < n; ++i) { if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]; }');
      L.push('  return hi - lo;');
      L.push('}');
      L.push('');
      L.push('/* An animal on a crate never stands still, so a weight is a settled-window statistic');
      L.push(' * rather than a sample. Returns true when the spread is within the limit. */');
      L.push('inline bool lia_settled(const double *v, int n, double spread_limit) {');
      L.push('  if (v == 0 || n <= 0) return false;');
      L.push('  return lia_spread(v, n) <= spread_limit;');
      L.push('}');
      L.push('');
      L.push('/* The weighing decision. The order is fixed and every branch is tested:');
      L.push(' *   service -> gate open -> overload -> no identification -> unsettled -> ok.');
      L.push(' * Overload comes before identification because an overloaded platform is a reading');
      L.push(' * that must not be recorded against anybody, and after the gate check because an open');
      L.push(' * gate explains an apparent overload. Operator acceptance can rescue only the');
      L.push(' * unsettled case, and the result says so rather than reporting a settled weight. */');
      L.push('inline LiaWeigh lia_decide_weigh(bool in_service, bool gates_closed, double mass_kg,');
      L.push('                                 double capacity_kg, bool identified,');
      L.push('                                 const double *window, int n, double spread_limit,');
      L.push('                                 bool operator_accept) {');
      L.push('  if (!in_service) return LIA_WEIGH_SERVICE;');
      L.push('  if (!gates_closed) return LIA_WEIGH_GATE_OPEN;');
      L.push('  if (mass_kg > capacity_kg) return LIA_WEIGH_OVERLOAD;');
      L.push('  if (!identified) return LIA_WEIGH_NO_ID;');
      L.push('  if (!lia_settled(window, n, spread_limit)) {');
      L.push('    return operator_accept ? LIA_WEIGH_OPERATOR : LIA_WEIGH_UNSETTLED;');
      L.push('  }');
      L.push('  return LIA_WEIGH_OK;');
      L.push('}');
      L.push('');
    }
    if (sht) {
      L.push('/* ---------------------------------------------------------------- heat stress state */');
      L.push('');
      L.push('/* The heat-stress state is computed only from channels whose quality is LIA_OK. A state');
      L.push(' * derived from two of three sensors with no notice is worse than no state at all, so');
      L.push(' * this returns false and leaves the previous state standing. */');
      L.push('inline bool lia_heat_state(LiaQuality t_q, LiaQuality rh_q, double t_c, double rh_pct,');
      L.push('                           double threshold, double *thi_out, bool *stressed_out) {');
      L.push('  if (t_q != LIA_OK || rh_q != LIA_OK) return false;');
      L.push('  const double v = lia_thi(t_c, rh_pct);');
      L.push('  if (thi_out) *thi_out = v;');
      L.push('  if (stressed_out) *stressed_out = (v >= threshold);');
      L.push('  return true;');
      L.push('}');
      L.push('');
    }
    L.push('#endif /* LIA_CORE_H */');
    return L.join('\n');
  }

  /* The compile check: a translation unit whose only job is to include the header and take the
     address of every function in it, which forces the compiler to parse and emit each one. It
     asserts no value. It is the one C++ artefact here that was actually compiled. */
  function coreCheck(p) {
    var eid = hasKind(p, 'eid');
    var load = hasKind(p, 'load');
    var sht = hasKind(p, 'sht');
    var pulse = hasKind(p, 'pulse');
    var L = [];
    L.push('/* ' + p.id.toLowerCase() + '_core_check.cpp — compile-only check for lia_core.h');
    L.push(' * Generated by the Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push(' *');
    L.push(' * This file exists to be compiled and nothing else. It takes the address of every');
    L.push(' * function in the header, which forces the compiler to parse and emit each one, so a');
    L.push(' * successful compile means the header is well formed and every signature is usable.');
    L.push(' *');
    L.push(' * It asserts no value. Compiling is not testing, and this file is careful not to');
    L.push(' * suggest otherwise. The host test next to it is what would check the values, and it');
    L.push(' * has never been run because there is no host C++ compiler on this machine. The AVR');
    L.push(' * compiler that compiled this one cannot run what it produces.');
    L.push(' */');
    L.push('#include "lia_core.h"');
    L.push('');
    L.push('/* A pointer per function. Marking them used keeps -Wall -Wextra quiet without');
    L.push(' * suppressing any warning that would matter. */');
    L.push('#define LIA_TAKE(name, type) static type lia_p_##name __attribute__((used)) = &name;');
    L.push('');
    L.push('typedef LiaQuality (*fn_q3d)(double, double, double);');
    L.push('typedef LiaQuality (*fn_q2d)(double, double);');
    L.push('typedef LiaQuality (*fn_q2l)(long, long);');
    L.push('typedef double (*fn_d1)(double);');
    L.push('typedef double (*fn_d2)(double, double);');
    L.push('typedef double (*fn_d3)(double, double, double);');
    L.push('typedef double (*fn_d4)(double, double, double, double);');
    L.push('');
    L.push('LIA_TAKE(lia_range_flag, fn_q3d)');
    L.push('LIA_TAKE(lia_age_flag, fn_q2l)');
    L.push('LIA_TAKE(lia_cal_flag, fn_q2l)');
    L.push('LIA_TAKE(lia_thi, fn_d2)');
    L.push('LIA_TAKE(lia_thi_loss, fn_d3)');
    L.push('LIA_TAKE(lia_fcm4, fn_d2)');
    L.push('LIA_TAKE(lia_ecm, fn_d3)');
    L.push('LIA_TAKE(lia_nel_milk, fn_d3)');
    L.push('LIA_TAKE(lia_wood, fn_d4)');
    L.push('LIA_TAKE(lia_wood_peak_day, fn_d2)');
    L.push('LIA_TAKE(lia_wood_peak, fn_d3)');
    L.push('LIA_TAKE(lia_dmi_lactating, fn_d3)');
    L.push('LIA_TAKE(lia_water_intake, fn_d4)');
    L.push('LIA_TAKE(lia_fcr, fn_d2)');
    L.push('LIA_TAKE(lia_adg, fn_d3)');
    L.push('LIA_TAKE(lia_ne, fn_d2)');
    L.push('LIA_TAKE(lia_delta_f, fn_d1)');
    L.push('LIA_TAKE(lia_rate_pct, fn_d2)');
    L.push('LIA_TAKE(lia_hen_day_pct, fn_d2)');
    L.push('LIA_TAKE(lia_schaeffer_lb, fn_d3)');
    L.push('');
    L.push('typedef double (*fn_inb)(int, int, double);');
    L.push('LIA_TAKE(lia_inbreeding_path, fn_inb)');
    if (pulse) {
      L.push('');
      L.push('typedef double (*fn_pulse)(unsigned long, unsigned long, unsigned long, double);');
      L.push('LIA_TAKE(lia_pulse_litres, fn_pulse)');
    }
    if (eid) {
      L.push('');
      L.push('typedef bool (*fn_eidv)(const char *, int);');
      L.push('typedef int (*fn_eidc)(const char *, int);');
      L.push('typedef LiaRead (*fn_read)(bool, bool, bool, const char *, int, bool);');
      L.push('LIA_TAKE(lia_eid_valid, fn_eidv)');
      L.push('LIA_TAKE(lia_eid_country, fn_eidc)');
      L.push('LIA_TAKE(lia_decide_read, fn_read)');
    }
    if (load) {
      L.push('');
      L.push('typedef double (*fn_med)(double *, int);');
      L.push('typedef double (*fn_spr)(const double *, int);');
      L.push('typedef bool (*fn_set)(const double *, int, double);');
      L.push('typedef LiaWeigh (*fn_weigh)(bool, bool, double, double, bool, const double *, int, double, bool);');
      L.push('LIA_TAKE(lia_median, fn_med)');
      L.push('LIA_TAKE(lia_spread, fn_spr)');
      L.push('LIA_TAKE(lia_settled, fn_set)');
      L.push('LIA_TAKE(lia_decide_weigh, fn_weigh)');
    }
    if (sht) {
      L.push('');
      L.push('typedef bool (*fn_heat)(LiaQuality, LiaQuality, double, double, double, double *, bool *);');
      L.push('LIA_TAKE(lia_heat_state, fn_heat)');
    }
    L.push('');
    L.push('/* No main(). This translation unit is compiled, not linked and not run. */');
    return L.join('\n');
  }

  /* The host test. Every expected value comes from the independent Python reference, which was
     run; this file has not been, because there is no host C++ compiler here. That distinction is
     printed by the test itself so a reader cannot mistake one for the other. */
  function coreTest(p) {
    var eid = hasKind(p, 'eid');
    var load = hasKind(p, 'load');
    var sht = hasKind(p, 'sht');
    var cases = [
      ['lia_thi(30, 50)', '78.300000', 'NRC (1971) index at 30 °C and 50 %RH'],
      ['lia_thi(25, 100)', '77.000000', 'Invariant: at 100 %RH the index is exactly 1.8T + 32'],
      ['lia_thi(26, 70)', '75.368000', 'A second point, to catch a sign error the first would pass'],
      ['lia_thi(35, 40)', '82.790000', 'Well into the heat-stress range'],
      ['lia_fcm4(30, 4.0)', '30.000000', 'Invariant: 4 % milk corrects to itself'],
      ['lia_fcm4(30, 3.5)', '27.750000', 'Gaines (1928)'],
      ['lia_fcm4(28, 4.6)', '30.520000', 'A richer milk correcting upward'],
      ['lia_ecm(30, 4.0, 3.3)', '32.478000', 'Energy-corrected milk at reference composition'],
      ['lia_ecm(30, 3.5, 3.1)', '30.103500', 'A second composition'],
      ['lia_nel_milk(4.0, 3.3, 4.9)', '0.745660', 'NRC (2001) milk energy, about 0.74 Mcal/kg'],
      ['lia_nel_milk(3.5, 3.1, 4.8)', '0.684320', 'Lower-solids milk'],
      ['lia_wood(18, 0.22, 0.004, 60)', '34.852594', 'Wood (1967) at day 60'],
      ['lia_wood_peak_day(0.22, 0.004)', '55.000000', 'Peak at b/c'],
      ['lia_wood_peak(18, 0.22, 0.004)', '34.882493', 'Peak yield at that day'],
      ['lia_wood(18, 0.22, 0.004, 305)', '18.705926', 'End of a 305-day lactation'],
      ['lia_dmi_lactating(600, 30, 10)', '21.236037', 'NRC (2001) eq. 9-1, week 10'],
      ['lia_dmi_lactating(650, 40, 6)', '23.070611', 'A bigger cow earlier in lactation'],
      ['lia_dmi_lactating(600, 30, 1)', '13.555350', 'Week 1: the intake lag the exponential term exists for'],
      ['lia_water_intake(22, 30, 15, 0)', '95.750000', 'Murphy, Davis & McCoy (1983)'],
      ['lia_water_intake(24, 38, 24, 40)', '118.910000', 'Hot day, higher yield, salt in the ration'],
      ['lia_fcr(2400, 850)', '2.823529', 'Feed conversion ratio'],
      ['lia_adg(220, 480, 240)', '1.083333', 'Average daily gain over 240 days'],
      ['lia_ne(2, 50)', '7.692308', 'Effective population size is dominated by the scarcer sex'],
      ['lia_ne(25, 25)', '50.000000', 'Equal sexes: Ne equals the headcount'],
      ['lia_delta_f(7.692308)', '0.065000', '6.5 % inbreeding per generation'],
      ['lia_inbreeding_path(1, 1, 0.0)', '0.125000', 'One half-sib path'],
      ['2 * lia_inbreeding_path(1, 1, 0.0)', '0.250000', 'Full sibs: two such paths'],
      ['lia_inbreeding_path(0, 1, 0.0)', '0.250000', 'Parent × offspring'],
      ['2 * lia_inbreeding_path(2, 2, 0.0)', '0.062500', 'First cousins'],
      ['lia_inbreeding_path(1, 1, 0.25)', '0.156250', 'Half sibs with an inbred common ancestor'],
      ['lia_hen_day_pct(7320, 8400)', '87.142857', 'Hen-day production over bird-days present'],
      ['lia_schaeffer_lb(70, 60, 300)', '980.000000', 'Cattle heart-girth rule'],
      ['lia_schaeffer_lb(44, 42, 400)', '203.280000', 'Pig heart-girth rule'],
      ['lia_rate_pct(14, 640)', '2.187500', 'Mortality with its denominator stated'],
      ['lia_thi_loss(78.3, 72.0, 0.26)', '1.638000', 'Illustrative loss above an illustrative threshold']
    ];
    var low = p.id.toLowerCase();
    var L = [];
    L.push('/* ' + low + '_core_test.cpp — host test for lia_core.h');
    L.push(' * ' + p.id + ' ' + p.name);
    L.push(' * Generated by the Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push(' *');
    L.push(' * THIS FILE HAS NEVER BEEN RUN. There is no host C++ compiler on the machine that');
    L.push(' * generated it, and the AVR compiler that did compile the header cannot run what it');
    L.push(' * produces. Every expected value below comes from an independent Python reference that');
    L.push(' * WAS run. That is a real check of the arithmetic and a weaker claim than a passing');
    L.push(' * test, and the difference is printed by this program when somebody finally runs it.');
    L.push(' *');
    L.push(' * Build:  g++ -std=c++11 -Wall -Wextra -o ' + low + '_core_test ' + low + '_core_test.cpp');
    L.push(' * Run:    ./' + low + '_core_test');
    L.push(' */');
    L.push('#include <cstdio>');
    L.push('#include <cmath>');
    L.push('#include "lia_core.h"');
    L.push('');
    L.push('static int failures = 0;');
    L.push('static int checks = 0;');
    L.push('');
    L.push('static void expect(const char *expr, double got, double want, const char *why) {');
    L.push('  ++checks;');
    L.push('  const double tol = 1e-6 * (fabs(want) > 1.0 ? fabs(want) : 1.0);');
    L.push('  if (fabs(got - want) > tol) {');
    L.push('    ++failures;');
    L.push('    std::printf("FAIL %-36s got %.6f want %.6f  (%s)\\n", expr, got, want, why);');
    L.push('  } else {');
    L.push('    std::printf("ok   %-36s %.6f  (%s)\\n", expr, got, why);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('static void expect_i(const char *expr, long got, long want, const char *why) {');
    L.push('  ++checks;');
    L.push('  if (got != want) {');
    L.push('    ++failures;');
    L.push('    std::printf("FAIL %-36s got %ld want %ld  (%s)\\n", expr, got, want, why);');
    L.push('  } else {');
    L.push('    std::printf("ok   %-36s %ld  (%s)\\n", expr, got, why);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('int main() {');
    L.push('  std::printf("' + p.id + ' core test — expected values from the independent Python reference\\n");');
    L.push('  std::printf("Reference values were computed and checked. THIS TEST HAS NEVER BEEN RUN BEFORE NOW.\\n\\n");');
    L.push('');
    L.push('  /* ---- published and reference values ---- */');
    cases.forEach(function (c) {
      L.push('  expect("' + c[0].replace(/"/g, "'") + '", ' + c[0] + ', ' + c[1] + ', "' + c[2].replace(/"/g, "'") + '");');
    });
    L.push('');
    L.push('  /* ---- invariants that no reference is needed for ---- */');
    L.push('  expect("wood at peak day == peak", lia_wood(18, 0.22, 0.004, lia_wood_peak_day(0.22, 0.004)),');
    L.push('         lia_wood_peak(18, 0.22, 0.004), "the curve at its peak day must equal the computed peak");');
    L.push('  expect("fcr on zero gain", lia_fcr(100.0, 0.0), -1.0, "a sentinel, not an infinity printed as a number");');
    L.push('  expect("adg on zero days", lia_adg(100.0, 200.0, 0.0), 0.0, "one weighing cannot produce a gain");');
    L.push('  expect("rate with no denominator", lia_rate_pct(5.0, 0.0), -1.0, "a count without a denominator is not an indicator");');
    L.push('');
    L.push('  /* ---- quality flags ---- */');
    L.push('  expect_i("range flag in range", lia_range_flag(20.0, 0.0, 50.0), LIA_OK, "inside the stated range");');
    L.push('  expect_i("range flag above", lia_range_flag(60.0, 0.0, 50.0), LIA_RANGE, "a reading outside its range is a fault");');
    L.push('  expect_i("age flag fresh", lia_age_flag(30, 120), LIA_OK, "within the agreed interval");');
    L.push('  expect_i("age flag stale", lia_age_flag(300, 120), LIA_STALE, "older than the agreed interval");');
    L.push('  expect_i("age flag negative", lia_age_flag(-1, 120), LIA_MISSING, "a negative age is a missing reading");');
    L.push('  expect_i("cal flag expired", lia_cal_flag(400, 365), LIA_UNCAL, "past its calibration date");');
    if (eid) {
      L.push('');
      L.push('  /* ---- identification ---- */');
      L.push('  const char good[] = "826012345678901";');
      L.push('  const char shortc[] = "82601234567890";');
      L.push('  const char alpha[] = "82601234567890A";');
      L.push('  expect_i("valid 15-digit code", lia_eid_valid(good, 15) ? 1 : 0, 1, "fifteen decimal digits");');
      L.push('  expect_i("short code refused", lia_eid_valid(shortc, 14) ? 1 : 0, 0, "a truncated read can match another animal");');
      L.push('  expect_i("non-numeric refused", lia_eid_valid(alpha, 15) ? 1 : 0, 0, "a framing error produces plausible rubbish");');
      L.push('  expect_i("country code", lia_eid_country(good, 15), 826, "first three digits, ISO 3166 numeric");');
      L.push('');
      L.push('  /* Every branch of the read decision, in the documented order. */');
      L.push('  expect_i("read: out of service", lia_decide_read(false, true, false, good, 15, true), LIA_READ_SERVICE, "service suppresses everything, including faults");');
      L.push('  expect_i("read: two animals", lia_decide_read(true, true, true, good, 15, true), LIA_READ_AMBIGUOUS, "both beams broken is two animals");');
      L.push('  expect_i("read: nobody there", lia_decide_read(true, false, false, good, 15, true), LIA_READ_ABSENT, "no animal in the zone");');
      L.push('  expect_i("read: nothing read", lia_decide_read(true, true, false, good, 15, false), LIA_READ_NONE, "an animal with no tag, or a dead reader");');
      L.push('  expect_i("read: invalid code", lia_decide_read(true, true, false, shortc, 14, true), LIA_READ_INVALID, "refuse rather than guess");');
      L.push('  expect_i("read: good", lia_decide_read(true, true, false, good, 15, true), LIA_READ_OK, "one animal, one valid code");');
    }
    if (load) {
      L.push('');
      L.push('  /* ---- weighing ---- */');
      L.push('  double steady[] = {480.2, 480.9, 480.4, 480.7, 480.5};');
      L.push('  double moving[] = {470.0, 492.0, 455.0, 501.0, 480.0};');
      L.push('  expect("median of a steady window", lia_median(steady, 5), 480.5, "median, not mean: one outlier must not move it");');
      L.push('  expect("spread of a moving window", lia_spread(moving, 5), 46.0, "max minus min, recorded beside every weight");');
      L.push('  expect_i("steady window settles", lia_settled(steady, 5, 2.0) ? 1 : 0, 1, "within the 2 kg limit");');
      L.push('  expect_i("moving window does not", lia_settled(moving, 5, 2.0) ? 1 : 0, 0, "an animal fighting the crush");');
      L.push('');
      L.push('  /* Every branch of the weighing decision, in the documented order. */');
      L.push('  double w[] = {480.2, 480.9, 480.4, 480.7, 480.5};');
      L.push('  double m[] = {470.0, 492.0, 455.0, 501.0, 480.0};');
      L.push('  expect_i("weigh: out of service", lia_decide_weigh(false, true, 480, 1500, true, w, 5, 2.0, false), LIA_WEIGH_SERVICE, "nothing is published out of service");');
      L.push('  expect_i("weigh: gate open", lia_decide_weigh(true, false, 480, 1500, true, w, 5, 2.0, false), LIA_WEIGH_GATE_OPEN, "an open gate is part of an animal on the platform");');
      L.push('  expect_i("weigh: overload", lia_decide_weigh(true, true, 1600, 1500, true, w, 5, 2.0, false), LIA_WEIGH_OVERLOAD, "above the rating the reading is not trustworthy");');
      L.push('  expect_i("weigh: no identity", lia_decide_weigh(true, true, 480, 1500, false, w, 5, 2.0, false), LIA_WEIGH_NO_ID, "a weight with no animal is not a record");');
      L.push('  expect_i("weigh: unsettled", lia_decide_weigh(true, true, 480, 1500, true, m, 5, 2.0, false), LIA_WEIGH_UNSETTLED, "the spread exceeded the limit");');
      L.push('  expect_i("weigh: operator accepted", lia_decide_weigh(true, true, 480, 1500, true, m, 5, 2.0, true), LIA_WEIGH_OPERATOR, "accepted, and recorded as accepted rather than settled");');
      L.push('  expect_i("weigh: good", lia_decide_weigh(true, true, 480, 1500, true, w, 5, 2.0, false), LIA_WEIGH_OK, "settled, identified, gates closed");');
    }
    if (sht) {
      L.push('');
      L.push('  /* ---- heat stress state ---- */');
      L.push('  double thi_v = 0.0; bool stressed = false;');
      L.push('  expect_i("state computed from good inputs", lia_heat_state(LIA_OK, LIA_OK, 30.0, 50.0, 72.0, &thi_v, &stressed) ? 1 : 0, 1, "both channels ok");');
      L.push('  expect("state index value", thi_v, 78.300000, "the same index as above");');
      L.push('  expect_i("state is stressed", stressed ? 1 : 0, 1, "78.3 is above the 72 threshold");');
      L.push('  expect_i("state refused on a stale input", lia_heat_state(LIA_OK, LIA_STALE, 30.0, 50.0, 72.0, &thi_v, &stressed) ? 1 : 0, 0, "a state from a stale sensor is worse than none");');
    }
    L.push('');
    L.push('  std::printf("\\n%d checks, %d failures\\n", checks, failures);');
    L.push('  if (failures == 0) {');
    L.push('    std::printf("All reference values reproduced. Note what this does and does not mean:\\n");');
    L.push('    std::printf("the arithmetic agrees with an independent implementation; nothing here has\\n");');
    L.push('    std::printf("been measured on an animal, and no number on these pages came from a farm.\\n");');
    L.push('  }');
    L.push('  return failures == 0 ? 0 : 1;');
    L.push('}');
    return { src: L.join('\n'), cases: cases };
  }

  /* ---------------------------------------------------------------- firmware
     ESP32 firmware, generated from the channel list. NEVER COMPILED: PlatformIO on the machine
     that generated this has the AVR toolchain only, so not even the library names were resolved. */
  function firmware(p, b) {
    var eid = chOf(p, 'eid');
    var load = chOf(p, 'load');
    var shts = chOf(p, 'sht');
    var pulses = chOf(p, 'pulse');
    var dins = chOf(p, 'din');
    var ans = analogCh(p);
    var cols = ['record_id', 'node', 'seq', 'uptime_s'];
    shts.forEach(function (c, i) { cols.push(slugVar(c[1]) + '_t_c', slugVar(c[1]) + '_rh_pct', slugVar(c[1]) + '_q'); });
    ans.forEach(function (c) { cols.push(slugVar(c[1]) + '_v', slugVar(c[1]) + '_q'); });
    pulses.forEach(function (c) { cols.push(slugVar(c[1]) + '_count'); });
    dins.forEach(function (c) { cols.push(slugVar(c[1])); });
    eid.forEach(function (c) { cols.push(slugVar(c[1]) + '_code', slugVar(c[1]) + '_result'); });
    load.forEach(function (c) { cols.push(slugVar(c[1]) + '_kg', slugVar(c[1]) + '_spread_kg', slugVar(c[1]) + '_result'); });
    (p.out || []).forEach(function (o) { cols.push(slugVar(o[1]) + '_state'); });

    var L = [];
    L.push('/* main.cpp — ' + p.id + ' ' + p.name);
    L.push(' * ESP32-WROOM-32 firmware, generated by the Livestock IIMS generator ' + VERSION + ' rev ' + REV + '.');
    L.push(' *');
    L.push(' * NEVER COMPILED. The machine that generated this has the AVR toolchain only: there is');
    L.push(' * no Xtensa compiler here, so not one library name below was resolved and not one line');
    L.push(' * was parsed by a compiler that understands this target. Treat every include as a');
    L.push(' * claim to be checked, not as a working build.');
    L.push(' *');
    L.push(' * The computation it uses is in lia_core.h, which WAS compiled. The parts that were not');
    L.push(' * checked at all are the drivers and the radio.');
    L.push(' */');
    L.push('#include <Arduino.h>');
    L.push('#include <Wire.h>');
    if (shts.length) L.push('#include <Adafruit_SHT31.h>');
    if (ans.length) L.push('#include <Adafruit_ADS1X15.h>');
    if (load.length) L.push('#include <HX711.h>');
    if (pulses.length) L.push('#include <driver/pcnt.h>');
    L.push('#include "lia_core.h"');
    L.push('');
    L.push('/* ---- node identity and timing ---- */');
    L.push('static const char *NODE_ID = "' + p.id + '";');
    L.push('static const uint32_t SAMPLE_MS = ' + (p.kind === 'Intake' ? '10000' : '60000') + ';');
    L.push('static uint32_t seq = 0;');
    L.push('');
    L.push('/* A record identifier generated here, before the first send. It is what makes a resend');
    L.push(' * after a reconnection idempotent: the server recognises the same record rather than');
    L.push(' * inserting a second one. This is the whole of the offline-first design in Module 15. */');
    L.push('static void make_record_id(char *out, size_t n, uint32_t s) {');
    L.push('  snprintf(out, n, "%s-%08lx-%08lx", NODE_ID, (unsigned long)esp_random(), (unsigned long)s);');
    L.push('}');
    L.push('');
    if (shts.length) {
      L.push('/* ---- temperature and humidity ---- */');
      shts.forEach(function (c, i) {
        L.push('static Adafruit_SHT31 sht' + (i + 1) + ';   /* ' + c[1] + ' */');
      });
      if (b.mux) {
        L.push('static const uint8_t MUX_ADDR_7BIT = ' + MUX_ADDR + ';');
        L.push('static void mux_select(uint8_t ch) {');
        L.push('  Wire.beginTransmission(MUX_ADDR_7BIT);');
        L.push('  Wire.write(1 << ch);');
        L.push('  Wire.endTransmission();');
        L.push('}');
      }
      L.push('');
    }
    if (ans.length) {
      L.push('/* ---- analogue, all external ----');
      L.push(' * Every analogue channel goes to an ADS1115. ADC2 on this module cannot be read while');
      L.push(' * Wi-Fi is active, and ADC1 is not accurate enough for these sensors. */');
      for (var a = 0; a < b.adcs; a++) L.push('static Adafruit_ADS1115 adc' + (a + 1) + ';  /* ' + b.adcAddr[a] + ' */');
      L.push('');
    }
    if (load.length) {
      L.push('/* ---- weighing ---- */');
      load.forEach(function (c, i) {
        L.push('static HX711 scale' + (i + 1) + ';   /* ' + c[1] + ' */');
      });
      L.push('static const int WINDOW_N = 240;        /* 3 s at 80 samples per second */');
      L.push('static const double SPREAD_LIMIT_KG = 2.0;  /* a parameter, not a constant of nature */');
      L.push('static const double CAPACITY_KG = 1500.0;');
      L.push('static double window[WINDOW_N];');
      L.push('');
    }
    if (eid.length) {
      L.push('/* ---- identification ---- */');
      eid.forEach(function (c, i) {
        L.push('static HardwareSerial &reader' + (i + 1) + ' = Serial' + (i + 1) + ';   /* ' + c[1] + ' */');
      });
      L.push('static char code_buf[32];');
      L.push('static int code_len = 0;');
      L.push('');
      L.push('/* Read one framed code from the reader. A frame that does not terminate within the');
      L.push(' * buffer is discarded rather than truncated, because a truncated code can match a');
      L.push(' * different animal. */');
      L.push('static bool read_code(HardwareSerial &s) {');
      L.push('  code_len = 0;');
      L.push('  const uint32_t deadline = millis() + 200;');
      L.push('  while (millis() < deadline) {');
      L.push('    while (s.available()) {');
      L.push('      const int ch = s.read();');
      L.push('      if (ch == \'\\r\' || ch == \'\\n\') {');
      L.push('        if (code_len == 0) continue;');
      L.push('        code_buf[code_len] = 0;');
      L.push('        return true;');
      L.push('      }');
      L.push('      if (code_len >= (int)sizeof(code_buf) - 1) { code_len = 0; return false; }');
      L.push('      code_buf[code_len++] = (char)ch;');
      L.push('    }');
      L.push('  }');
      L.push('  return false;');
      L.push('}');
      L.push('');
    }
    if (pulses.length) {
      L.push('/* ---- pulse counting ----');
      L.push(' * In hardware, never in software. A software count loses pulses during a sleep or a');
      L.push(' * busy loop, and nobody notices until the water figures stop reconciling. */');
      pulses.forEach(function (c, i) {
        L.push('static const pcnt_unit_t PCNT' + (i + 1) + ' = PCNT_UNIT_' + i + ';   /* ' + c[1] + ' */');
      });
      L.push('static void pcnt_setup(pcnt_unit_t unit, int gpio) {');
      L.push('  pcnt_config_t cfg = {};');
      L.push('  cfg.pulse_gpio_num = gpio;');
      L.push('  cfg.ctrl_gpio_num = PCNT_PIN_NOT_USED;');
      L.push('  cfg.channel = PCNT_CHANNEL_0;');
      L.push('  cfg.unit = unit;');
      L.push('  cfg.pos_mode = PCNT_COUNT_INC;');
      L.push('  cfg.neg_mode = PCNT_COUNT_DIS;');
      L.push('  cfg.counter_h_lim = 32767;');
      L.push('  cfg.counter_l_lim = 0;');
      L.push('  pcnt_unit_config(&cfg);');
      L.push('  pcnt_set_filter_value(unit, 1000);   /* debounce a mechanical reed contact */');
      L.push('  pcnt_filter_enable(unit);');
      L.push('  pcnt_counter_clear(unit);');
      L.push('  pcnt_counter_resume(unit);');
      L.push('}');
      L.push('');
    }
    L.push('/* ---- pin map, generated from the channel list ---- */');
    if (shts.length || ans.length) {
      L.push('static const int PIN_SDA = ' + PINS.sda + ';');
      L.push('static const int PIN_SCL = ' + PINS.scl + ';');
    }
    eid.forEach(function (c, i) {
      L.push('static const int PIN_EID' + (i + 1) + '_RX = ' + PINS.uartRx[i] + ';   /* ' + c[1] + ' */');
      L.push('static const int PIN_EID' + (i + 1) + '_TX = ' + PINS.uartTx[i] + ';');
    });
    load.forEach(function (c, i) {
      L.push('static const int PIN_HX' + (i + 1) + '_DT = ' + PINS.hx711[i][0] + ';   /* ' + c[1] + ' */');
      L.push('static const int PIN_HX' + (i + 1) + '_SCK = ' + PINS.hx711[i][1] + ';');
    });
    pulses.forEach(function (c, i) { L.push('static const int PIN_PULSE' + (i + 1) + ' = ' + PINS.pulse[i] + ';   /* ' + c[1] + ' */'); });
    dins.forEach(function (c, i) { if (PINS.din[i] !== undefined) L.push('static const int PIN_DIN' + (i + 1) + ' = ' + PINS.din[i] + ';   /* ' + c[1] + ' */'); });
    (p.out || []).forEach(function (o, i) { if (PINS.dout[i] !== undefined) L.push('static const int PIN_OUT' + (i + 1) + ' = ' + PINS.dout[i] + ';   /* ' + o[1] + ' */'); });
    L.push('static const int PIN_LED = ' + PINS.led + ';');
    L.push('');
    L.push('void setup() {');
    L.push('  Serial.begin(115200);');
    L.push('  pinMode(PIN_LED, OUTPUT);');
    if (shts.length || ans.length) L.push('  Wire.begin(PIN_SDA, PIN_SCL);');
    shts.forEach(function (c, i) {
      if (b.mux) {
        L.push('  mux_select(' + i + ');');
        L.push('  if (!sht' + (i + 1) + '.begin(' + SHT_ADDR[0] + ')) Serial.println("' + c[1] + ' not found");');
      } else {
        L.push('  if (!sht' + (i + 1) + '.begin(' + SHT_ADDR[i] + ')) Serial.println("' + c[1] + ' not found");');
      }
    });
    for (var ai = 0; ai < b.adcs; ai++) {
      L.push('  adc' + (ai + 1) + '.setGain(GAIN_ONE);        /* 4.096 V full scale */');
      L.push('  if (!adc' + (ai + 1) + '.begin(' + b.adcAddr[ai] + ')) Serial.println("ADC ' + b.adcAddr[ai] + ' not found");');
    }
    load.forEach(function (c, i) {
      L.push('  scale' + (i + 1) + '.begin(PIN_HX' + (i + 1) + '_DT, PIN_HX' + (i + 1) + '_SCK);');
      L.push('  /* The scale factor belongs to the installed assembly and is set at commissioning. */');
    });
    eid.forEach(function (c, i) {
      L.push('  reader' + (i + 1) + '.begin(9600, SERIAL_8N1, PIN_EID' + (i + 1) + '_RX, PIN_EID' + (i + 1) + '_TX);');
    });
    pulses.forEach(function (c, i) { L.push('  pcnt_setup(PCNT' + (i + 1) + ', PIN_PULSE' + (i + 1) + ');'); });
    dins.forEach(function (c, i) { if (PINS.din[i] !== undefined) L.push('  pinMode(PIN_DIN' + (i + 1) + ', INPUT);   /* optocoupler output, already isolated */'); });
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) return;
      L.push('  pinMode(PIN_OUT' + (i + 1) + ', OUTPUT);');
      L.push('  digitalWrite(PIN_OUT' + (i + 1) + ', LOW);   /* fail-safe state at power-up */');
    });
    L.push('');
    L.push('  Serial.print("header:");');
    L.push('  Serial.println("' + cols.join(',') + '");');
    L.push('}');
    L.push('');
    L.push('void loop() {');
    L.push('  static uint32_t next = 0;');
    L.push('  if ((int32_t)(millis() - next) < 0) return;');
    L.push('  next = millis() + SAMPLE_MS;');
    L.push('  digitalWrite(PIN_LED, !digitalRead(PIN_LED));   /* a steady LED means the node has stopped */');
    L.push('');
    L.push('  char rid[48];');
    L.push('  make_record_id(rid, sizeof(rid), ++seq);');
    L.push('  Serial.print(rid); Serial.print(\',\');');
    L.push('  Serial.print(NODE_ID); Serial.print(\',\');');
    L.push('  Serial.print(seq); Serial.print(\',\');');
    L.push('  Serial.print(millis() / 1000UL);');
    L.push('');
    shts.forEach(function (c, i) {
      if (b.mux) L.push('  mux_select(' + i + ');');
      L.push('  { /* ' + c[1] + ' */');
      L.push('    const float t = sht' + (i + 1) + '.readTemperature();');
      L.push('    const float rh = sht' + (i + 1) + '.readHumidity();');
      L.push('    const LiaQuality q = (isnan(t) || isnan(rh)) ? LIA_MISSING');
      L.push('                       : lia_range_flag(t, -40.0, 125.0);');
      L.push('    Serial.print(\',\'); Serial.print(t, 2);');
      L.push('    Serial.print(\',\'); Serial.print(rh, 2);');
      L.push('    Serial.print(\',\'); Serial.print((int)q);');
      L.push('  }');
    });
    ans.forEach(function (c, i) {
      var dev = Math.floor(i / 4) + 1, chn = i % 4;
      L.push('  { /* ' + c[1] + ' */');
      L.push('    const int16_t raw = adc' + dev + '.readADC_SingleEnded(' + chn + ');');
      L.push('    const double v = adc' + dev + '.computeVolts(raw);');
      L.push('    const LiaQuality q = lia_range_flag(v, -0.1, 4.2);');
      L.push('    Serial.print(\',\'); Serial.print(v, 5);');
      L.push('    Serial.print(\',\'); Serial.print((int)q);');
      L.push('  }');
    });
    pulses.forEach(function (c, i) {
      L.push('  { /* ' + c[1] + ' — read the hardware counter, never a software one */');
      L.push('    int16_t n = 0;');
      L.push('    pcnt_get_counter_value(PCNT' + (i + 1) + ', &n);');
      L.push('    Serial.print(\',\'); Serial.print(n);');
      L.push('  }');
    });
    dins.forEach(function (c, i) {
      if (PINS.din[i] === undefined) return;
      L.push('  Serial.print(\',\'); Serial.print(digitalRead(PIN_DIN' + (i + 1) + '));   /* ' + c[1] + ' */');
    });
    if (eid.length) {
      eid.forEach(function (c, i) {
        L.push('  { /* ' + c[1] + ' */');
        L.push('    const bool got = read_code(reader' + (i + 1) + ');');
        var entry = dins.length > 0 ? 'digitalRead(PIN_DIN1)' : 'true';
        var exitb = dins.length > 1 ? 'digitalRead(PIN_DIN2)' : 'false';
        L.push('    const LiaRead r = lia_decide_read(true, ' + entry + ', ' + exitb + ',');
        L.push('                                      code_buf, code_len, got);');
        L.push('    Serial.print(\',\'); Serial.print(r == LIA_READ_OK ? code_buf : "");');
        L.push('    Serial.print(\',\'); Serial.print((int)r);');
        L.push('  }');
      });
    }
    if (load.length) {
      load.forEach(function (c, i) {
        L.push('  { /* ' + c[1] + ' */');
        L.push('    for (int k = 0; k < WINDOW_N; ++k) window[k] = scale' + (i + 1) + '.get_units(1);');
        L.push('    const double spread = lia_spread(window, WINDOW_N);');
        L.push('    const double kg = lia_median(window, WINDOW_N);');
        var gates = dins.length > 1 ? '(digitalRead(PIN_DIN1) && digitalRead(PIN_DIN2))' : 'true';
        L.push('    const LiaWeigh wres = lia_decide_weigh(true, ' + gates + ', kg, CAPACITY_KG,');
        L.push('                                          ' + (eid.length ? 'code_len == 15' : 'true') + ', window, WINDOW_N,');
        L.push('                                          SPREAD_LIMIT_KG, false);');
        L.push('    Serial.print(\',\'); Serial.print(wres == LIA_WEIGH_OK ? kg : 0.0, 2);');
        L.push('    Serial.print(\',\'); Serial.print(spread, 2);');
        L.push('    Serial.print(\',\'); Serial.print((int)wres);');
        L.push('  }');
      });
    }
    (p.out || []).forEach(function (o, i) {
      if (PINS.dout[i] === undefined) { L.push('  Serial.print(",0");   /* ' + o[1] + ' — no pin assigned */'); return; }
      L.push('  Serial.print(\',\'); Serial.print(digitalRead(PIN_OUT' + (i + 1) + '));   /* ' + o[1] + ' */');
    });
    L.push('');
    L.push('  Serial.println();');
    L.push('}');
    return { src: L.join('\n'), cols: cols };
  }

  function platformio(p, b) {
    var low = p.id.toLowerCase();
    var L = [];
    L.push('; platformio.ini — ' + p.id + ' ' + p.name);
    L.push('; Generated by the Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push(';');
    L.push('; NEVER BUILT. The PlatformIO installation on the machine that generated this has the');
    L.push('; AVR toolchain only, so the esp32 platform below has never been downloaded and the');
    L.push('; library versions have never been resolved against each other. They are a starting');
    L.push('; point, not a combination anybody has seen work together.');
    L.push('');
    L.push('[env:' + low + ']');
    L.push('platform = espressif32');
    L.push('board = esp32dev');
    L.push('framework = arduino');
    L.push('monitor_speed = 115200');
    L.push('build_flags =');
    L.push('    -Wall');
    L.push('    -Wextra');
    L.push('    -DNODE_ID=\\"' + p.id + '\\"');
    L.push('lib_deps =');
    if (chOf(p, 'sht').length) L.push('    adafruit/Adafruit SHT31 Library');
    if (analogCh(p).length) L.push('    adafruit/Adafruit ADS1X15');
    if (chOf(p, 'load').length) L.push('    bogde/HX711');
    L.push('');
    L.push('; The native environment builds the host test, which has never been run here because');
    L.push('; there is no host C++ compiler on this machine.');
    L.push('[env:native]');
    L.push('platform = native');
    L.push('build_flags = -std=c++11 -Wall -Wextra');
    L.push('build_src_filter = +<' + low + '_core_test.cpp>');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- Pi service
     The recording service. This one was actually run: byte-compiled, then --selftest and
     --replay were both executed against real SQLite on Python 3.7.9. */
  function piCode(p, b) {
    var mod = p.slug.replace(/-/g, '_');
    var eid = chOf(p, 'eid');
    var load = chOf(p, 'load');
    var shts = chOf(p, 'sht');
    var pulses = chOf(p, 'pulse');
    var dins = chOf(p, 'din');
    var ans = analogCh(p);
    var cols = [];
    shts.forEach(function (c) { cols.push([slugVar(c[1]) + '_t_c', 'REAL'], [slugVar(c[1]) + '_rh_pct', 'REAL'], [slugVar(c[1]) + '_q', 'INTEGER']); });
    ans.forEach(function (c) { cols.push([slugVar(c[1]) + '_v', 'REAL'], [slugVar(c[1]) + '_q', 'INTEGER']); });
    pulses.forEach(function (c) { cols.push([slugVar(c[1]) + '_count', 'INTEGER']); });
    dins.forEach(function (c) { cols.push([slugVar(c[1]), 'INTEGER']); });
    eid.forEach(function (c) { cols.push([slugVar(c[1]) + '_code', 'TEXT'], [slugVar(c[1]) + '_result', 'INTEGER']); });
    load.forEach(function (c) { cols.push([slugVar(c[1]) + '_kg', 'REAL'], [slugVar(c[1]) + '_spread_kg', 'REAL'], [slugVar(c[1]) + '_result', 'INTEGER']); });
    (p.out || []).forEach(function (o) { cols.push([slugVar(o[1]) + '_state', 'INTEGER']); });

    var L = [];
    var Q = "'";
    L.push('#!/usr/bin/env python3');
    L.push('# -*- coding: utf-8 -*-');
    L.push('"""' + mod + '_service.py — ' + p.id + ' ' + p.name);
    L.push('');
    L.push('Recording service for the ' + p.name + '. Reads framed records from the node, converts');
    L.push('them, applies the same quality rules as the C++ core, and stores them in a local SQLite');
    L.push('database, refusing a record whose identifier has already been stored.');
    L.push('');
    L.push('Generated by the AgroRobot Academy Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('WHAT WAS DONE TO THIS FILE: it was byte-compiled with py_compile, and then --selftest');
    L.push('and --replay were both executed against a real SQLite database on Python 3.7.9. The');
    L.push('counts those runs produced are in the build record. What was NOT done: it has never');
    L.push('read a real serial port, never seen a real node, and never recorded a real animal.');
    L.push('');
    L.push('Usage:');
    L.push('    python3 ' + mod + '_service.py --selftest');
    L.push('    python3 ' + mod + '_service.py --replay 500 --db /var/lib/lia/' + mod + '.db');
    L.push('    python3 ' + mod + '_service.py --port /dev/ttyUSB0 --db /var/lib/lia/' + mod + '.db');
    L.push('"""');
    L.push('');
    L.push('from __future__ import print_function');
    L.push('');
    L.push('import argparse');
    L.push('import math');
    L.push('import os');
    L.push('import random');
    L.push('import sqlite3');
    L.push('import sys');
    L.push('import time');
    L.push('');
    L.push('NODE_ID = ' + Q + p.id + Q);
    L.push('VERSION = ' + Q + VERSION + Q);
    L.push('REVISION = ' + Q + REV + Q);
    L.push('');
    L.push('# Quality values, in the same order as LiaQuality in lia_core.h. The two must agree, and');
    L.push('# the self test below checks the ones that produce a value rather than only a name.');
    L.push('LIA_OK = 0');
    L.push('LIA_MISSING = 1');
    L.push('LIA_STALE = 2');
    L.push('LIA_RANGE = 3');
    L.push('LIA_UNCAL = 4');
    L.push('');
    if (eid.length) {
      L.push('# LiaRead');
      L.push('LIA_READ_OK = 0');
      L.push('LIA_READ_SERVICE = 1');
      L.push('LIA_READ_AMBIGUOUS = 2');
      L.push('LIA_READ_ABSENT = 3');
      L.push('LIA_READ_INVALID = 4');
      L.push('LIA_READ_NONE = 5');
      L.push('');
    }
    if (load.length) {
      L.push('# LiaWeigh');
      L.push('LIA_WEIGH_OK = 0');
      L.push('LIA_WEIGH_SERVICE = 1');
      L.push('LIA_WEIGH_GATE_OPEN = 2');
      L.push('LIA_WEIGH_NO_ID = 3');
      L.push('LIA_WEIGH_OVERLOAD = 4');
      L.push('LIA_WEIGH_UNSETTLED = 5');
      L.push('LIA_WEIGH_OPERATOR = 6');
      L.push('');
    }
    L.push('');
    L.push('# ----------------------------------------------------------------- computation');
    L.push('# These are the same formulas as lia_core.h and as the independent Python reference.');
    L.push('# Three implementations of one set of equations is deliberate: each is checked against');
    L.push('# the reference rather than against the others, so a shared mistake cannot hide.');
    L.push('');
    L.push('');
    L.push('def range_flag(v, lo, hi):');
    L.push('    """A reading outside its stated range is a fault, not a measurement."""');
    L.push('    if v is None:');
    L.push('        return LIA_MISSING');
    L.push('    try:');
    L.push('        if math.isnan(v):');
    L.push('            return LIA_MISSING');
    L.push('    except TypeError:');
    L.push('        return LIA_MISSING');
    L.push('    if v < lo or v > hi:');
    L.push('        return LIA_RANGE');
    L.push('    return LIA_OK');
    L.push('');
    L.push('');
    L.push('def age_flag(age_s, max_age_s):');
    L.push('    if age_s is None or age_s < 0:');
    L.push('        return LIA_MISSING');
    L.push('    if age_s > max_age_s:');
    L.push('        return LIA_STALE');
    L.push('    return LIA_OK');
    L.push('');
    L.push('');
    L.push('def thi(t_c, rh_pct):');
    L.push('    """NRC (1971) temperature-humidity index."""');
    L.push('    tf = 1.8 * t_c + 32.0');
    L.push('    return tf - (0.55 - 0.0055 * rh_pct) * (1.8 * t_c - 26.0)');
    L.push('');
    L.push('');
    L.push('def fcm4(milk_kg, fat_pct):');
    L.push('    """4% fat-corrected milk, Gaines (1928)."""');
    L.push('    return 0.4 * milk_kg + 15.0 * (milk_kg * fat_pct / 100.0)');
    L.push('');
    L.push('');
    L.push('def ecm(milk_kg, fat_pct, protein_pct):');
    L.push('    f = milk_kg * fat_pct / 100.0');
    L.push('    pr = milk_kg * protein_pct / 100.0');
    L.push('    return 0.327 * milk_kg + 12.95 * f + 7.20 * pr');
    L.push('');
    L.push('');
    L.push('def nel_milk(fat_pct, protein_pct, lactose_pct):');
    L.push('    return 0.0929 * fat_pct + 0.0547 * protein_pct + 0.0395 * lactose_pct');
    L.push('');
    L.push('');
    L.push('def wood(a, b, c, t):');
    L.push('    """Wood (1967) lactation curve."""');
    L.push('    if t <= 0:');
    L.push('        return 0.0');
    L.push('    return a * (t ** b) * math.exp(-c * t)');
    L.push('');
    L.push('');
    L.push('def wood_peak_day(b, c):');
    L.push('    return 0.0 if c <= 0 else b / c');
    L.push('');
    L.push('');
    L.push('def wood_peak(a, b, c):');
    L.push('    tp = wood_peak_day(b, c)');
    L.push('    return 0.0 if tp <= 0 else a * (tp ** b) * math.exp(-b)');
    L.push('');
    L.push('');
    L.push('def dmi_lactating(bw_kg, fcm_kg, week_of_lactation):');
    L.push('    """NRC (2001) eq. 9-1. Fitted to Holstein-type dairy cattle only."""');
    L.push('    lag = 1.0 - math.exp(-0.192 * (week_of_lactation + 3.67))');
    L.push('    return (0.372 * fcm_kg + 0.0968 * bw_kg ** 0.75) * lag');
    L.push('');
    L.push('');
    L.push('def water_intake(dmi_kg, milk_kg, t_min_c, na_g=0.0):');
    L.push('    """Murphy, Davis and McCoy (1983)."""');
    L.push('    return 15.99 + 1.58 * dmi_kg + 0.90 * milk_kg + 0.05 * na_g + 1.20 * t_min_c');
    L.push('');
    L.push('');
    L.push('def ne(n_male, n_female):');
    L.push('    """Wright (1931) effective population size."""');
    L.push('    tot = n_male + n_female');
    L.push('    return 0.0 if tot <= 0 else 4.0 * n_male * n_female / tot');
    L.push('');
    L.push('');
    L.push('def delta_f(ne_value):');
    L.push('    return 0.0 if ne_value <= 0 else 1.0 / (2.0 * ne_value)');
    L.push('');
    L.push('');
    L.push('def inbreeding_path(n1, n2, f_ancestor):');
    L.push('    """One path contribution to Wright (1922) F."""');
    L.push('    return (0.5 ** (n1 + n2 + 1)) * (1.0 + f_ancestor)');
    L.push('');
    L.push('');
    L.push('def rate_pct(count, denominator):');
    L.push('    """An indicator is a count over a denominator. A count alone is not one."""');
    L.push('    return -1.0 if denominator <= 0 else 100.0 * count / denominator');
    L.push('');
    L.push('');
    L.push('def schaeffer_lb(girth_in, length_in, divisor):');
    L.push('    return 0.0 if divisor <= 0 else girth_in * girth_in * length_in / divisor');
    L.push('');
    if (eid.length) {
      L.push('');
      L.push('def eid_valid(code):');
      L.push('    """Fifteen decimal digits. A short or non-numeric read is refused rather than');
      L.push('    repaired, because a truncated code can coincidentally match another animal."""');
      L.push('    return isinstance(code, str) and len(code) == 15 and code.isdigit()');
      L.push('');
      L.push('');
      L.push('def eid_country(code):');
      L.push('    return int(code[:3]) if eid_valid(code) else -1');
      L.push('');
      L.push('');
      L.push('def decide_read(in_service, entry_beam, exit_beam, code, read_happened):');
      L.push('    """Fixed order: service, ambiguous, absent, nothing read, invalid, ok."""');
      L.push('    if not in_service:');
      L.push('        return LIA_READ_SERVICE');
      L.push('    if entry_beam and exit_beam:');
      L.push('        return LIA_READ_AMBIGUOUS');
      L.push('    if not entry_beam and not exit_beam:');
      L.push('        return LIA_READ_ABSENT');
      L.push('    if not read_happened:');
      L.push('        return LIA_READ_NONE');
      L.push('    if not eid_valid(code):');
      L.push('        return LIA_READ_INVALID');
      L.push('    return LIA_READ_OK');
      L.push('');
    }
    if (load.length) {
      L.push('');
      L.push('def median(values):');
      L.push('    v = sorted(values)');
      L.push('    n = len(v)');
      L.push('    if n == 0:');
      L.push('        return 0.0');
      L.push('    if n % 2:');
      L.push('        return v[n // 2]');
      L.push('    return 0.5 * (v[n // 2 - 1] + v[n // 2])');
      L.push('');
      L.push('');
      L.push('def spread(values):');
      L.push('    return 0.0 if not values else max(values) - min(values)');
      L.push('');
      L.push('');
      L.push('def settled(values, spread_limit):');
      L.push('    return bool(values) and spread(values) <= spread_limit');
      L.push('');
      L.push('');
      L.push('def decide_weigh(in_service, gates_closed, mass_kg, capacity_kg, identified,');
      L.push('                 window, spread_limit, operator_accept):');
      L.push('    """Fixed order: service, gate, overload, identity, settling, ok."""');
      L.push('    if not in_service:');
      L.push('        return LIA_WEIGH_SERVICE');
      L.push('    if not gates_closed:');
      L.push('        return LIA_WEIGH_GATE_OPEN');
      L.push('    if mass_kg > capacity_kg:');
      L.push('        return LIA_WEIGH_OVERLOAD');
      L.push('    if not identified:');
      L.push('        return LIA_WEIGH_NO_ID');
      L.push('    if not settled(window, spread_limit):');
      L.push('        return LIA_WEIGH_OPERATOR if operator_accept else LIA_WEIGH_UNSETTLED');
      L.push('    return LIA_WEIGH_OK');
      L.push('');
    }
    L.push('');
    L.push('# ----------------------------------------------------------------- storage');
    L.push('');
    L.push('COLUMNS = [');
    cols.forEach(function (c) { L.push('    (' + Q + c[0] + Q + ', ' + Q + c[1] + Q + '),'); });
    L.push(']');
    L.push('');
    L.push('SCHEMA = """');
    L.push('CREATE TABLE IF NOT EXISTS reading (');
    L.push('    record_id   TEXT PRIMARY KEY,');
    L.push('    node        TEXT NOT NULL,');
    L.push('    seq         INTEGER NOT NULL,');
    L.push('    received_at REAL NOT NULL,');
    L.push('    uptime_s    INTEGER');
    cols.forEach(function (c) { L.push('    , ' + pad(c[0] + ' ', 29) + c[1]); });
    L.push(');');
    L.push('CREATE INDEX IF NOT EXISTS reading_node_seq ON reading(node, seq);');
    L.push('CREATE TABLE IF NOT EXISTS rejected (');
    L.push('    at      REAL NOT NULL,');
    L.push('    reason  TEXT NOT NULL,');
    L.push('    line    TEXT NOT NULL');
    L.push(');');
    L.push('"""');
    L.push('');
    L.push('');
    L.push('def open_db(path):');
    L.push('    """The record_id primary key is what makes a resend idempotent: the node generates');
    L.push('    the identifier before its first send, so the same record arriving twice is refused');
    L.push('    by the database rather than counted twice."""');
    L.push('    d = os.path.dirname(os.path.abspath(path))');
    L.push('    if d and not os.path.isdir(d):');
    L.push('        os.makedirs(d)');
    L.push('    con = sqlite3.connect(path)');
    L.push('    con.executescript(SCHEMA)');
    L.push('    con.commit()');
    L.push('    return con');
    L.push('');
    L.push('');
    L.push('def store(con, row):');
    L.push('    """Returns True if stored, False if the identifier was already present."""');
    L.push('    names = [' + Q + 'record_id' + Q + ', ' + Q + 'node' + Q + ', ' + Q + 'seq' + Q + ', ' + Q + 'received_at' + Q + ', ' + Q + 'uptime_s' + Q + '] + [c[0] for c in COLUMNS]');
    L.push('    values = [row.get(n) for n in names]');
    L.push('    marks = ", ".join(["?"] * len(names))');
    L.push('    sql = "INSERT INTO reading (" + ", ".join(names) + ") VALUES (" + marks + ")"');
    L.push('    try:');
    L.push('        con.execute(sql, values)');
    L.push('        con.commit()');
    L.push('        return True');
    L.push('    except sqlite3.IntegrityError:');
    L.push('        return False');
    L.push('');
    L.push('');
    L.push('def reject(con, reason, line):');
    L.push('    """Every input line is accounted for: stored, refused as a duplicate, or rejected');
    L.push('    here with a reason. A loader that silently skips lines loses animals."""');
    L.push('    con.execute("INSERT INTO rejected (at, reason, line) VALUES (?, ?, ?)",');
    L.push('                (time.time(), reason, line[:500]))');
    L.push('    con.commit()');
    L.push('');
    L.push('');
    L.push('FIELDS = [' + Q + 'record_id' + Q + ', ' + Q + 'node' + Q + ', ' + Q + 'seq' + Q + ', ' + Q + 'uptime_s' + Q + '] + [c[0] for c in COLUMNS]');
    L.push('');
    L.push('');
    L.push('def parse_line(line):');
    L.push('    """Parse one framed record. Returns (row, None) or (None, reason)."""');
    L.push('    parts = line.strip().split(",")');
    L.push('    if len(parts) != len(FIELDS):');
    L.push('        return None, "expected %d fields, got %d" % (len(FIELDS), len(parts))');
    L.push('    row = {"received_at": time.time()}');
    L.push('    for name, raw in zip(FIELDS, parts):');
    L.push('        raw = raw.strip()');
    L.push('        kind = "TEXT"');
    L.push('        for cname, ctype in COLUMNS:');
    L.push('            if cname == name:');
    L.push('                kind = ctype');
    L.push('                break');
    L.push('        if name in ("record_id", "node"):');
    L.push('            if not raw:');
    L.push('                return None, "missing " + name');
    L.push('            row[name] = raw');
    L.push('        elif name in ("seq", "uptime_s") or kind == "INTEGER":');
    L.push('            try:');
    L.push('                row[name] = int(raw) if raw else None');
    L.push('            except ValueError:');
    L.push('                return None, "non-integer in " + name');
    L.push('        elif kind == "REAL":');
    L.push('            try:');
    L.push('                row[name] = float(raw) if raw else None');
    L.push('            except ValueError:');
    L.push('                return None, "non-numeric in " + name');
    L.push('        else:');
    L.push('            row[name] = raw or None');
    L.push('    return row, None');
    L.push('');
    L.push('');
    L.push('# ----------------------------------------------------------------- self test');
    L.push('');
    L.push('CASES = [');
    L.push('    ("thi(30, 50)", thi, (30.0, 50.0), 78.300000, "NRC (1971) at 30 C and 50 %RH"),');
    L.push('    ("thi(25, 100)", thi, (25.0, 100.0), 77.000000, "invariant: equals 1.8T+32 at saturation"),');
    L.push('    ("thi(26, 70)", thi, (26.0, 70.0), 75.368000, "a second point"),');
    L.push('    ("thi(35, 40)", thi, (35.0, 40.0), 82.790000, "well into heat stress"),');
    L.push('    ("fcm4(30, 4.0)", fcm4, (30.0, 4.0), 30.000000, "invariant: 4% milk corrects to itself"),');
    L.push('    ("fcm4(30, 3.5)", fcm4, (30.0, 3.5), 27.750000, "Gaines (1928)"),');
    L.push('    ("fcm4(28, 4.6)", fcm4, (28.0, 4.6), 30.520000, "richer milk corrects upward"),');
    L.push('    ("ecm(30, 4.0, 3.3)", ecm, (30.0, 4.0, 3.3), 32.478000, "energy-corrected milk"),');
    L.push('    ("ecm(30, 3.5, 3.1)", ecm, (30.0, 3.5, 3.1), 30.103500, "a second composition"),');
    L.push('    ("nel_milk(4.0, 3.3, 4.9)", nel_milk, (4.0, 3.3, 4.9), 0.745660, "NRC (2001) milk energy"),');
    L.push('    ("nel_milk(3.5, 3.1, 4.8)", nel_milk, (3.5, 3.1, 4.8), 0.684320, "lower solids"),');
    L.push('    ("wood(18, .22, .004, 60)", wood, (18.0, 0.22, 0.004, 60.0), 34.852594, "Wood (1967) at day 60"),');
    L.push('    ("wood_peak_day(.22, .004)", wood_peak_day, (0.22, 0.004), 55.000000, "peak at b/c"),');
    L.push('    ("wood_peak(18, .22, .004)", wood_peak, (18.0, 0.22, 0.004), 34.882493, "peak yield"),');
    L.push('    ("wood(18, .22, .004, 305)", wood, (18.0, 0.22, 0.004, 305.0), 18.705926, "end of lactation"),');
    L.push('    ("dmi_lactating(600, 30, 10)", dmi_lactating, (600.0, 30.0, 10.0), 21.236037, "NRC (2001) eq. 9-1"),');
    L.push('    ("dmi_lactating(650, 40, 6)", dmi_lactating, (650.0, 40.0, 6.0), 23.070611, "bigger cow, earlier"),');
    L.push('    ("dmi_lactating(600, 30, 1)", dmi_lactating, (600.0, 30.0, 1.0), 13.555350, "the week-1 intake lag"),');
    L.push('    ("water_intake(22, 30, 15)", water_intake, (22.0, 30.0, 15.0), 95.750000, "Murphy et al. (1983)"),');
    L.push('    ("water_intake(24, 38, 24, 40)", water_intake, (24.0, 38.0, 24.0, 40.0), 118.910000, "hot day with salt"),');
    L.push('    ("ne(2, 50)", ne, (2.0, 50.0), 7.692308, "dominated by the scarcer sex"),');
    L.push('    ("ne(25, 25)", ne, (25.0, 25.0), 50.000000, "equal sexes: Ne equals headcount"),');
    L.push('    ("delta_f(7.692308)", delta_f, (7.692308,), 0.065000, "6.5% per generation"),');
    L.push('    ("inbreeding_path(1, 1, 0)", inbreeding_path, (1, 1, 0.0), 0.125000, "one half-sib path"),');
    L.push('    ("inbreeding_path(0, 1, 0)", inbreeding_path, (0, 1, 0.0), 0.250000, "parent x offspring"),');
    L.push('    ("inbreeding_path(2, 2, 0)", inbreeding_path, (2, 2, 0.0), 0.031250, "one first-cousin path"),');
    L.push('    ("inbreeding_path(1, 1, .25)", inbreeding_path, (1, 1, 0.25), 0.156250, "inbred common ancestor"),');
    L.push('    ("rate_pct(7320, 8400)", rate_pct, (7320.0, 8400.0), 87.142857, "hen-day over bird-days"),');
    L.push('    ("rate_pct(14, 640)", rate_pct, (14.0, 640.0), 2.187500, "mortality with a denominator"),');
    L.push('    ("schaeffer_lb(70, 60, 300)", schaeffer_lb, (70.0, 60.0, 300.0), 980.000000, "cattle girth rule"),');
    L.push('    ("schaeffer_lb(44, 42, 400)", schaeffer_lb, (44.0, 42.0, 400.0), 203.280000, "pig girth rule"),');
    L.push(']');
    L.push('');
    L.push('');
    L.push('def selftest():');
    L.push('    """Checks every formula against the values from the independent Python reference,');
    L.push('    then the invariants and every branch of each decision. Returns the failure count."""');
    L.push('    checks = 0');
    L.push('    failures = 0');
    L.push('');
    L.push('    def near(label, got, want, why):');
    L.push('        nonlocal checks, failures');
    L.push('        checks += 1');
    L.push('        tol = 1e-6 * max(1.0, abs(want))');
    L.push('        if abs(got - want) > tol:');
    L.push('            failures += 1');
    L.push('            print("FAIL %-34s got %.6f want %.6f  (%s)" % (label, got, want, why))');
    L.push('        else:');
    L.push('            print("ok   %-34s %.6f  (%s)" % (label, got, why))');
    L.push('');
    L.push('    def same(label, got, want, why):');
    L.push('        nonlocal checks, failures');
    L.push('        checks += 1');
    L.push('        if got != want:');
    L.push('            failures += 1');
    L.push('            print("FAIL %-34s got %r want %r  (%s)" % (label, got, want, why))');
    L.push('        else:');
    L.push('            print("ok   %-34s %r  (%s)" % (label, got, why))');
    L.push('');
    L.push('    print("%s self test — generator %s revision %s" % (NODE_ID, VERSION, REVISION))');
    L.push('    print("Expected values come from the independent Python reference, not from this file.")');
    L.push('    print("")');
    L.push('');
    L.push('    for label, fn, args, want, why in CASES:');
    L.push('        near(label, fn(*args), want, why)');
    L.push('');
    L.push('    near("wood at peak day == peak",');
    L.push('         wood(18.0, 0.22, 0.004, wood_peak_day(0.22, 0.004)),');
    L.push('         wood_peak(18.0, 0.22, 0.004),');
    L.push('         "the curve at its peak day must equal the computed peak")');
    L.push('    near("full sibs", 2 * inbreeding_path(1, 1, 0.0), 0.25, "two paths through two parents")');
    L.push('    near("first cousins", 2 * inbreeding_path(2, 2, 0.0), 0.0625, "two paths, two generations each")');
    L.push('    near("rate with no denominator", rate_pct(5.0, 0.0), -1.0, "a count alone is not an indicator")');
    L.push('');
    L.push('    same("range flag in range", range_flag(20.0, 0.0, 50.0), LIA_OK, "inside the stated range")');
    L.push('    same("range flag above", range_flag(60.0, 0.0, 50.0), LIA_RANGE, "a reading outside its range is a fault")');
    L.push('    same("range flag on None", range_flag(None, 0.0, 50.0), LIA_MISSING, "no reading is not a reading of zero")');
    L.push('    same("age flag fresh", age_flag(30, 120), LIA_OK, "within the agreed interval")');
    L.push('    same("age flag stale", age_flag(300, 120), LIA_STALE, "older than the agreed interval")');
    L.push('    same("age flag negative", age_flag(-1, 120), LIA_MISSING, "a negative age is missing")');
    if (eid.length) {
      L.push('');
      L.push('    same("valid code", eid_valid("826012345678901"), True, "fifteen decimal digits")');
      L.push('    same("short code refused", eid_valid("82601234567890"), False, "a truncated read can match another animal")');
      L.push('    same("non-numeric refused", eid_valid("82601234567890A"), False, "a framing error produces plausible rubbish")');
      L.push('    same("country code", eid_country("826012345678901"), 826, "first three digits")');
      L.push('    same("read: out of service", decide_read(False, True, False, "826012345678901", True), LIA_READ_SERVICE, "service suppresses everything")');
      L.push('    same("read: two animals", decide_read(True, True, True, "826012345678901", True), LIA_READ_AMBIGUOUS, "both beams is two animals")');
      L.push('    same("read: nobody there", decide_read(True, False, False, "826012345678901", True), LIA_READ_ABSENT, "no animal in the zone")');
      L.push('    same("read: nothing read", decide_read(True, True, False, "826012345678901", False), LIA_READ_NONE, "untagged animal or dead reader")');
      L.push('    same("read: invalid code", decide_read(True, True, False, "8260123456789", True), LIA_READ_INVALID, "refuse rather than guess")');
      L.push('    same("read: good", decide_read(True, True, False, "826012345678901", True), LIA_READ_OK, "one animal, one valid code")');
    }
    if (load.length) {
      L.push('');
      L.push('    steady = [480.2, 480.9, 480.4, 480.7, 480.5]');
      L.push('    moving = [470.0, 492.0, 455.0, 501.0, 480.0]');
      L.push('    near("median of a steady window", median(steady), 480.5, "median, not mean")');
      L.push('    near("spread of a moving window", spread(moving), 46.0, "max minus min, recorded with every weight")');
      L.push('    same("steady window settles", settled(steady, 2.0), True, "within the 2 kg limit")');
      L.push('    same("moving window does not", settled(moving, 2.0), False, "an animal fighting the crush")');
      L.push('    same("weigh: out of service", decide_weigh(False, True, 480, 1500, True, steady, 2.0, False), LIA_WEIGH_SERVICE, "nothing published out of service")');
      L.push('    same("weigh: gate open", decide_weigh(True, False, 480, 1500, True, steady, 2.0, False), LIA_WEIGH_GATE_OPEN, "an open gate is part of an animal")');
      L.push('    same("weigh: overload", decide_weigh(True, True, 1600, 1500, True, steady, 2.0, False), LIA_WEIGH_OVERLOAD, "above the rating, untrustworthy")');
      L.push('    same("weigh: no identity", decide_weigh(True, True, 480, 1500, False, steady, 2.0, False), LIA_WEIGH_NO_ID, "a weight with no animal is not a record")');
      L.push('    same("weigh: unsettled", decide_weigh(True, True, 480, 1500, True, moving, 2.0, False), LIA_WEIGH_UNSETTLED, "spread exceeded the limit")');
      L.push('    same("weigh: operator accepted", decide_weigh(True, True, 480, 1500, True, moving, 2.0, True), LIA_WEIGH_OPERATOR, "recorded as accepted, not as settled")');
      L.push('    same("weigh: good", decide_weigh(True, True, 480, 1500, True, steady, 2.0, False), LIA_WEIGH_OK, "settled, identified, gates closed")');
    }
    L.push('');
    L.push('    print("")');
    L.push('    print("%d checks, %d failures" % (checks, failures))');
    L.push('    if failures == 0:');
    L.push('        print("Note what this means: the arithmetic agrees with an independent")');
    L.push('        print("implementation. Nothing here has been measured on an animal.")');
    L.push('    return failures');
    L.push('');
    L.push('');
    L.push('# ----------------------------------------------------------------- replay');
    L.push('');
    L.push('');
    L.push('def synth_line(seq, rng):');
    L.push('    """One plausible framed record, for exercising the parser and the store without a');
    L.push('    node. These are synthetic values and nothing about them came from an animal."""');
    L.push('    rid = "%s-%08x-%08x" % (NODE_ID, rng.getrandbits(32), seq)');
    L.push('    out = [rid, NODE_ID, str(seq), str(seq * 60)]');
    cols.forEach(function (c) {
      var n = c[0];
      if (/_t_c$/.test(n)) L.push('    out.append("%.2f" % (18.0 + rng.random() * 12.0))');
      else if (/_rh_pct$/.test(n)) L.push('    out.append("%.2f" % (45.0 + rng.random() * 40.0))');
      else if (/_q$/.test(n)) L.push('    out.append("0")');
      else if (/_v$/.test(n)) L.push('    out.append("%.5f" % (0.4 + rng.random() * 3.0))');
      else if (/_count$/.test(n)) L.push('    out.append(str(seq * 3 + rng.randint(0, 2)))');
      else if (/_code$/.test(n)) L.push('    out.append("826%012d" % rng.randint(1, 999999999999))');
      else if (/_result$/.test(n)) L.push('    out.append("0")');
      else if (/_kg$/.test(n)) L.push('    out.append("%.2f" % (420.0 + rng.random() * 160.0))');
      else if (/_spread_kg$/.test(n)) L.push('    out.append("%.2f" % (rng.random() * 1.8))');
      else if (/_state$/.test(n)) L.push('    out.append(str(rng.randint(0, 1)))');
      else L.push('    out.append(str(rng.randint(0, 1)))');
    });
    L.push('    return ",".join(out)');
    L.push('');
    L.push('');
    L.push('def replay(db_path, n):');
    L.push('    """Generate n synthetic records, store them, then send every one of them a second');
    L.push('    time. The second pass must store nothing: that is the idempotency the whole');
    L.push('    offline-first design rests on."""');
    L.push('    rng = random.Random(20261216)');
    L.push('    con = open_db(db_path)');
    L.push('    lines = [synth_line(i + 1, rng) for i in range(n)]');
    L.push('    stored = 0');
    L.push('    rejected = 0');
    L.push('    for line in lines:');
    L.push('        row, reason = parse_line(line)');
    L.push('        if row is None:');
    L.push('            reject(con, reason, line)');
    L.push('            rejected += 1');
    L.push('            continue');
    L.push('        if store(con, row):');
    L.push('            stored += 1');
    L.push('    refused = 0');
    L.push('    for line in lines:');
    L.push('        row, reason = parse_line(line)');
    L.push('        if row is not None and not store(con, row):');
    L.push('            refused += 1');
    L.push('    bad, reason = parse_line("not,enough,fields")');
    L.push('    malformed_rejected = 1 if bad is None else 0');
    L.push('    if bad is None:');
    L.push('        reject(con, reason, "not,enough,fields")');
    L.push('    total = con.execute("SELECT COUNT(*) FROM reading").fetchone()[0]');
    L.push('    con.close()');
    L.push('    print("replay: generated %d, stored %d, rejected %d" % (n, stored, rejected))');
    L.push('    print("replay: second pass refused %d duplicates" % refused)');
    L.push('    print("replay: malformed line rejected %d" % malformed_rejected)');
    L.push('    print("replay: rows in database %d" % total)');
    L.push('    ok = (stored == n and refused == n and total == n and malformed_rejected == 1)');
    L.push('    print("replay: %s" % ("consistent" if ok else "INCONSISTENT"))');
    L.push('    return 0 if ok else 1');
    L.push('');
    L.push('');
    L.push('# ----------------------------------------------------------------- serial');
    L.push('');
    L.push('');
    L.push('def run_serial(port, baud, db_path):');
    L.push('    """Read framed records from the node. This path has never been exercised: there is');
    L.push('    no node, no serial port and no pyserial on the machine that generated this."""');
    L.push('    try:');
    L.push('        import serial');
    L.push('    except ImportError:');
    L.push('        print("pyserial is not installed. Install it, or use --replay.", file=sys.stderr)');
    L.push('        return 2');
    L.push('    con = open_db(db_path)');
    L.push('    with serial.Serial(port, baud, timeout=5) as s:');
    L.push('        while True:');
    L.push('            raw = s.readline().decode("ascii", "replace")');
    L.push('            if not raw.strip():');
    L.push('                continue');
    L.push('            if raw.startswith("header:"):');
    L.push('                continue');
    L.push('            row, reason = parse_line(raw)');
    L.push('            if row is None:');
    L.push('                reject(con, reason, raw)');
    L.push('                continue');
    L.push('            store(con, row)');
    L.push('');
    L.push('');
    L.push('def main(argv=None):');
    L.push('    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])');
    L.push('    ap.add_argument("--selftest", action="store_true", help="check every formula and decision")');
    L.push('    ap.add_argument("--replay", type=int, metavar="N", help="generate, store and re-send N synthetic records")');
    L.push('    ap.add_argument("--db", default="' + mod + '.db", help="SQLite database path")');
    L.push('    ap.add_argument("--port", help="serial port of the node")');
    L.push('    ap.add_argument("--baud", type=int, default=115200)');
    L.push('    a = ap.parse_args(argv)');
    L.push('    if a.selftest:');
    L.push('        return 1 if selftest() else 0');
    L.push('    if a.replay:');
    L.push('        return replay(a.db, a.replay)');
    L.push('    if a.port:');
    L.push('        return run_serial(a.port, a.baud, a.db)');
    L.push('    ap.print_help()');
    L.push('    return 2');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    sys.exit(main())');
    return { src: L.join('\n'), mod: mod, cols: cols };
  }

  function systemd(p) {
    var mod = p.slug.replace(/-/g, '_');
    var L = [];
    L.push('# lia-' + p.slug + '.service — ' + p.id + ' ' + p.name);
    L.push('# Generated by the Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('#');
    L.push('# NEVER LOADED. There is no systemd on the machine that generated this file, so it has');
    L.push('# not been parsed by systemd, not enabled and not started. The directives below are');
    L.push('# written from the documentation and have not been exercised.');
    L.push('');
    L.push('[Unit]');
    L.push('Description=' + p.name + ' recording service (' + p.id + ')');
    L.push('After=network-online.target');
    L.push('Wants=network-online.target');
    L.push('');
    L.push('[Service]');
    L.push('Type=simple');
    L.push('User=lia');
    L.push('Group=lia');
    L.push('ExecStart=/usr/local/bin/' + mod + '_service.py --port /dev/ttyUSB0 --db /var/lib/lia/' + mod + '.db');
    L.push('Restart=on-failure');
    L.push('RestartSec=10');
    L.push('# The service reads one serial port and writes one database. Everything else is denied,');
    L.push('# which matters more than usual on a stack whose runtimes are past end of life.');
    L.push('NoNewPrivileges=true');
    L.push('PrivateTmp=true');
    L.push('ProtectSystem=strict');
    L.push('ProtectHome=true');
    L.push('ReadWritePaths=/var/lib/lia');
    L.push('DeviceAllow=/dev/ttyUSB0 rw');
    L.push('RestrictAddressFamilies=AF_UNIX');
    L.push('');
    L.push('[Install]');
    L.push('WantedBy=multi-user.target');
    return L.join('\n');
  }

  function piInstall(p) {
    var mod = p.slug.replace(/-/g, '_');
    var L = [];
    L.push('#!/bin/sh');
    L.push('# install.sh — ' + p.id + ' ' + p.name);
    L.push('# Generated by the Livestock IIMS generator ' + VERSION + ', revision ' + REV + '.');
    L.push('#');
    L.push('# CHECKED FOR SYNTAX ONLY, with sh -n. It has never been executed: there is no systemd,');
    L.push('# no lia user and no /var/lib/lia on the machine that generated it. Read every line');
    L.push('# before running it, because it creates a user and installs a service.');
    L.push('set -eu');
    L.push('');
    L.push('SERVICE=lia-' + p.slug);
    L.push('SCRIPT=' + mod + '_service.py');
    L.push('DATA=/var/lib/lia');
    L.push('');
    L.push('if [ "$(id -u)" -ne 0 ]; then');
    L.push('    echo "Run this as root." >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('');
    L.push('if ! id lia >/dev/null 2>&1; then');
    L.push('    echo "Creating the lia service account."');
    L.push('    useradd --system --home "$DATA" --shell /usr/sbin/nologin lia');
    L.push('fi');
    L.push('');
    L.push('install -d -o lia -g lia -m 0750 "$DATA"');
    L.push('install -o root -g root -m 0755 "$SCRIPT" /usr/local/bin/"$SCRIPT"');
    L.push('install -o root -g root -m 0644 "$SERVICE".service /etc/systemd/system/"$SERVICE".service');
    L.push('');
    L.push('echo "Checking the service before enabling it."');
    L.push('if ! /usr/local/bin/"$SCRIPT" --selftest; then');
    L.push('    echo "Self test failed. Not enabling the service." >&2');
    L.push('    exit 1');
    L.push('fi');
    L.push('');
    L.push('# The serial device is only readable by the dialout group on most distributions.');
    L.push('usermod -a -G dialout lia');
    L.push('');
    L.push('systemctl daemon-reload');
    L.push('systemctl enable "$SERVICE"');
    L.push('systemctl start "$SERVICE"');
    L.push('systemctl --no-pager status "$SERVICE" || true');
    L.push('');
    L.push('echo "Installed. The database is at $DATA/' + mod + '.db"');
    L.push('echo "Remember: this stack runs end-of-life runtimes. Keep it off the internet."');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- bill of materials */
  function bom(p, b) {
    var rows = (p.mats || []).map(function (m) { return { item: m[0], spec: m[1], qty: m[2], why: m[3] }; });
    rows.push({ item: 'Terminal rail and terminals', spec: '35 mm DIN rail with fused field terminals', qty: '1 set',
      why: 'Field wiring lands on terminals, not on a board; a field replacement is then a screwdriver' });
    rows.push({ item: 'Cable glands', spec: 'M16, bottom face only', qty: String(Math.max(3, Math.ceil(((p.ch || []).length + (p.out || []).length) / 3) + 1)),
      why: 'One per three field channels plus the supply, all pointing down' });
    rows.push({ item: 'Shielded field cable', spec: 'Twisted pair, foil screen, outdoor rated', qty: 'by run length',
      why: 'Every analogue and serial run is shielded, with the screen grounded at one end only' });
    return rows;
  }

  /* ---------------------------------------------------------------- SHA-256
     A plain implementation, so the hashes shown in the browser can be compared with the ones the
     build recorded without trusting either. The site test suite checks it against the published
     test vectors for the empty string and for "abc". */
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
        file: 'src/lia_core.h', testFile: 'src/' + low + '_core_test.cpp',
        checkFile: 'src/' + low + '_core_check.cpp' },
      fw: { src: fwd.src, cols: fwd.cols, ini: platformio(p, b), file: 'src/main.cpp' },
      pi: { src: pid.src, unit: systemd(p), install: piInstall(p), cols: pid.cols,
        file: pid.mod + '_service.py', unitFile: 'lia-' + p.slug + '.service' },
      bom: bom(p, b)
    };
  }

  /* The ten files, with what each one is and what was actually done to it. The third column is the
     honest status, and it is the reason this table exists at all. */
  function files(c) {
    return [
      [c.cad.file, 'FreeCAD macro, Python, parametric enclosure',
        'Checked as Python only, with py_compile. FreeCAD is not installed on the machine that generated it, so it has never been opened and no solid has ever been produced from it.'],
      [c.pcb.file, 'KiCad netlist, ' + c.pcb.comps.length + ' components and ' + c.pcb.nets.length + ' named nets',
        'Checked for balanced parentheses only. Never imported into KiCad, no footprint verified to exist in any library, no electrical rule check run, no board laid out.'],
      [c.sim.file, 'ngspice deck for the ' + (c.sim.kind === 'none' ? 'supply divider (this build has no analogue front end)' : c.sim.kind),
        'Never simulated: ngspice is not installed here. Every expected value in the deck was computed by hand from the component values.'],
      [c.core.file, 'Portable C++ core: index, milk, intake, genetics, identification and the decisions',
        'COMPILED. avr-g++ 7.3.0 at -Wall -Wextra, through the generated check translation unit which takes the address of every function. The result is in the build record.'],
      [c.core.checkFile, 'Compile-only check translation unit',
        'COMPILED, and the only C++ artefact here that was. It proves the header compiles and that every signature is usable. It asserts no value.'],
      [c.core.testFile, 'Host test, ' + c.core.cases.length + ' reference values plus every decision branch',
        'NEVER RUN. There is no host C++ compiler on this machine. The expected values come from an independent Python reference that was run, which is a different and weaker claim.'],
      [c.fw.file, 'ESP32 firmware, ' + c.fw.cols.length + ' published columns',
        'NEVER COMPILED. PlatformIO here has the AVR toolchain only; there is no Xtensa compiler, so not one library name was resolved.'],
      ['platformio.ini', 'Build configuration for the board and for the native core test',
        'Never built. The library versions are a starting point, not a combination seen to work.'],
      [c.pi.file, 'Recording service: conversion, quality, storage, duplicate refusal, self test, replay',
        'RUN. Byte-compiled with py_compile, then --selftest and --replay were both executed against real SQLite on Python 3.7.9. The counts are in the build record.'],
      [c.pi.unitFile + ' and install.sh', 'systemd unit and installer',
        'The unit was never loaded: there is no systemd here. install.sh was checked with sh -n and never executed.']
    ];
  }

  AR.liaEng = {
    build: build, files: files, sha256: sha256, board: board, roles: roles,
    version: VERSION, revision: REV, pins: PINS, kinds: KIND, outKinds: OUTKIND,
    shtAddr: SHT_ADDR, muxAddr: MUX_ADDR, adcAddr: ADC_ADDR
  };
})();
