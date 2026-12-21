/* AgroRobot Academy — GrainStorage Academy engineering generator.
   For each of the seven practical projects in AR.gsa.projects it generates, from that project's own
   channel list and geometry: the signal chain, a parametric FreeCAD enclosure macro, a KiCad netlist,
   an ngspice netlist for the one-wire bus front end, a portable C++ control core, an ESP32 sketch that
   includes that core, a PlatformIO project file, a Raspberry Pi logging service with the SQLite schema
   the specification asks for, a systemd unit, an install script, wiring and pin tables and a bill of
   materials with no prices. One channel list feeds all of them, so the firmware, the netlist, the
   wiring table and the BOM cannot describe different machines.
   Nothing here has been built. What was verified, and what could not be, is recorded in
   js/data-gsa-builds.js and stated on every project page.
   Exposes AR.gsaEng = { build(project), files(c), sha256, pins, version, revision }. No DOM code. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.gsa;
  if (!G || !G.projects) return;
  var VERSION = '1.0.0', REV = '0.1.0';

  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function pyName(p) { return p.slug.replace(/-/g, '_'); }
  function tagName(c) { return String(c[0]); }
  function kindOf(c) { return String(c[1]); }
  function chOf(p, kind) { return (p.ch || []).filter(function (c) { return kindOf(c) === kind; }); }
  function anLike(p) {
    return (p.ch || []).filter(function (c) { var k = kindOf(c); return k === 'an' || k === 'an:moisture' || k === 'o2' || k === 'dp'; });
  }
  function devCount(c) {
    var m = /(\d+)\s*points?/.exec(String(c[2]));
    return m ? parseInt(m[1], 10) : 1;
  }
  function uniq(a) { var o = [], i; for (i = 0; i < a.length; i++) if (o.indexOf(a[i]) === -1) o.push(a[i]); return o; }

  /* ---------------------------------------------------------------- ESP32-WROOM-32 pin plan.
     Fixed pools, allocated in a fixed order, so the sketch, the netlist and the wiring table always
     agree. The constraints below are the reason the pools look arbitrary:
       - GPIO 34, 35, 36 and 39 are input only: they can read, they cannot drive.
       - GPIO 0, 2, 4, 5, 12 and 15 are strapping pins: a load on them at reset can stop the board
         booting, so nothing here drives a relay from one.
       - ADC2 (GPIO 0, 2, 4, 12, 13, 14, 15, 25, 26, 27) is unavailable while Wi-Fi is on, so every
         analog channel is placed on ADC1.
       - GPIO 6 to 11 are wired to the internal flash and are not available at all. */
  var PINS = {
    sda: 21, scl: 22,
    onewire: [25, 26, 27],
    uartNum: 2, uartRx: 16, uartTx: 17,
    adc1: [36, 39, 34, 35, 32, 33],
    hx: [[18, 19], [4, 23]],
    din: [13, 14, 35, 34],
    dout: [23, 13, 14, 32, 33, 27],
    led: 2,
    inputOnly: [34, 35, 36, 39],
    strapping: [0, 2, 4, 5, 12, 15],
    adc2: [0, 2, 4, 12, 13, 14, 15, 25, 26, 27],
    flash: [6, 7, 8, 9, 10, 11]
  };
  var SHT_ADDR = ['0x44', '0x45'];
  var MUX_ADDR = '0x70';

  /* Hand every channel its pin, address, bus or port. */
  function board(p) {
    var used = {}, map = [], owBus = 0, adcN = 0, hxN = 0, dinN = 0, doutN = 0, shtN = 0, muxN = 0;
    function take(pool, from) {
      for (var i = from; i < pool.length; i++) if (!used[pool[i]]) { used[pool[i]] = true; return pool[i]; }
      return null;
    }
    used[PINS.sda] = true; used[PINS.scl] = true; used[PINS.led] = true;

    (p.ch || []).forEach(function (c) {
      var k = kindOf(c), e = { c: c, kind: k, tag: tagName(c), label: c[2], where: c[3], why: c[4], n: 1 };
      if (k === 'sht') {
        e.n = 1;
        if (shtN < 2) { e.addr = SHT_ADDR[shtN]; e.at = 'I²C ' + SHT_ADDR[shtN] + ' (SDA ' + PINS.sda + ', SCL ' + PINS.scl + ')'; }
        else { e.addr = SHT_ADDR[0]; e.mux = muxN; e.at = 'I²C ' + SHT_ADDR[0] + ' behind TCA9548A ' + MUX_ADDR + ' channel ' + muxN; muxN++; }
        e.unit = 'degC and %RH'; e.vals = 2; shtN++;
      } else if (k === 'ds18b20') {
        e.n = devCount(c);
        e.pin = PINS.onewire[owBus % PINS.onewire.length];
        used[e.pin] = true;
        e.bus = owBus; owBus++;
        e.at = 'GPIO ' + e.pin + ' (1-Wire bus ' + e.bus + ', ' + e.n + ' device' + (e.n === 1 ? '' : 's') + ', 4.7 kΩ pull-up)';
        e.unit = 'degC'; e.vals = e.n;
      } else if (k === 'ndir') {
        e.at = 'UART' + PINS.uartNum + ' (RX GPIO ' + PINS.uartRx + ', TX GPIO ' + PINS.uartTx + ')';
        used[PINS.uartRx] = true; used[PINS.uartTx] = true;
        e.unit = 'ppm'; e.vals = 1;
      } else if (k === 'hx') {
        var h = PINS.hx[hxN % PINS.hx.length]; hxN++;
        used[h[0]] = true; used[h[1]] = true;
        e.dt = h[0]; e.sck = h[1];
        e.at = 'HX711 on GPIO ' + h[0] + ' (DT) and GPIO ' + h[1] + ' (SCK)';
        e.unit = 'kg'; e.vals = 1;
      } else if (k === 'an' || k === 'an:moisture' || k === 'o2' || k === 'dp') {
        e.pin = take(PINS.adc1, adcN); adcN = PINS.adc1.indexOf(e.pin) + 1;
        e.at = 'GPIO ' + e.pin + ' (ADC1)';
        e.unit = k === 'o2' ? '%' : (k === 'dp' ? 'Pa' : (k === 'an:moisture' ? '% wb' : 'V'));
        e.vals = 1;
      } else if (k === 'din') {
        e.pin = take(PINS.din, dinN); dinN = PINS.din.indexOf(e.pin) + 1;
        e.at = 'GPIO ' + e.pin + ' (digital input, pull-up, debounced)';
        e.unit = 'state'; e.vals = 1;
      }
      if (e.at) map.push(e);
    });

    (p.out || []).forEach(function (c) {
      var pin = take(PINS.dout, doutN); doutN = PINS.dout.indexOf(pin) + 1;
      map.push({ c: c, kind: 'dout', tag: tagName(c), label: c[2], why: c[3], pin: pin, out: true,
        at: 'GPIO ' + pin + ' (relay channel, opto-isolated)', unit: 'state', vals: 1, n: 1 });
    });

    var devices = 0, values = 0;
    map.forEach(function (e) { if (!e.out) { devices += e.n; values += e.vals || 1; } });
    return {
      mcu: 'ESP32-WROOM-32 (ESP32-DevKitC)', map: map, used: Object.keys(used).map(Number).sort(function (a, b) { return a - b; }),
      mux: muxN > 0, muxAddr: MUX_ADDR, i2c: { sda: PINS.sda, scl: PINS.scl },
      devices: devices, values: values,
      ow: map.filter(function (e) { return e.kind === 'ds18b20'; }),
      sht: map.filter(function (e) { return e.kind === 'sht'; }),
      ndir: map.filter(function (e) { return e.kind === 'ndir'; }),
      hxc: map.filter(function (e) { return e.kind === 'hx'; }),
      anc: map.filter(function (e) { return e.kind === 'an' || e.kind === 'an:moisture' || e.kind === 'o2' || e.kind === 'dp'; }),
      dinc: map.filter(function (e) { return e.kind === 'din'; }),
      doutc: map.filter(function (e) { return e.out; })
    };
  }

  /* ---------------------------------------------------------------- signal chain */
  var VIA = {
    sht: 'Sensor element → on-chip 16-bit ADC → I²C → ESP32',
    ds18b20: 'Sensor die → on-chip conversion → 1-Wire bus with 4.7 kΩ pull-up → ESP32 GPIO',
    ndir: 'Optical bench → sensor microcontroller → UART frame → ESP32 UART2',
    o2: 'Electrochemical cell → transimpedance amplifier → ADC1 → ESP32',
    'an:moisture': 'Capacitive probe → oscillator and detector → ADC1 → ESP32 → calibration curve',
    an: 'Transducer → signal conditioning → ADC1 → ESP32',
    dp: 'Differential pressure cell → amplifier → ADC1 → ESP32',
    hx: 'Strain gauge bridge → HX711 24-bit amplifier → serial clock and data → ESP32',
    din: 'Contact → pull-up and RC filter → GPIO → debounce in firmware',
    dout: 'ESP32 GPIO → opto-isolator → relay coil → contactor coil → load'
  };
  function architecture(p, b) {
    var steps = [
      ['1', 'Sense', 'Each quantity is measured by the device chosen for it: ' + b.devices + ' sensing devices across ' + (p.ch || []).length + ' channels.'],
      ['2', 'Condition', 'Digital sensors deliver their own conversion; analog channels pass through an amplifier or divider sized for the 0–3.3 V ADC1 range.'],
      ['3', 'Acquire', 'The ESP32 samples every channel on its own interval, averages where averaging helps and marks a channel NA when it did not answer.'],
      ['4', 'Decide', 'The portable control core refers the ambient humidity to grain temperature, makes the aeration decision and tracks the temperature trend. It is plain C++ with no Arduino dependency, which is what makes it compilable and testable away from the board.'],
      ['5', 'Act', (p.out || []).length ? 'Relay outputs drive contactor coils only: ' + (p.out || []).map(function (o) { return o[2]; }).join(', ') + '.' : 'This project has no control outputs: it measures and records only.'],
      ['6', 'Report', 'One CSV line per sample interval over USB serial, with NA for any channel that did not answer.'],
      ['7', 'Store', 'The Raspberry Pi service parses each line and writes one row per reading, carrying the raw value, the processed value, the unit, the calibration version and a quality flag.'],
      ['8', 'Review', 'The lessons, the calculators and the alarm rules all read that table. Nothing downstream re-derives a value from a number whose origin it cannot see.']
    ];
    var via = uniq((p.ch || []).concat(p.out || []).map(function (c) { return kindOf(c); }))
      .filter(function (k) { return VIA[k]; })
      .map(function (k) { return [G.kinds[k] ? G.kinds[k][0] : k, VIA[k]]; });
    return { steps: steps, via: via };
  }

  /* ---------------------------------------------------------------- CAD */
  function cadParts(p) {
    var parts = [
      ['Enclosure body', 'IP65 polycarbonate, 300 × 300 × 150 mm', 'Houses the node, the power supply, the surge protection and the relay module'],
      ['Gland plate', 'Bottom face, drilled for the cable entries this project needs', 'Glands on the bottom face so water runs away from the entry rather than into it'],
      ['DIN rail', '35 mm, 260 mm long, on standoffs', 'Power supply, terminals and relay module'],
      ['Node carrier', '3 mm plate with ESP32 standoffs and a cut-out for the USB connector', 'Keeps the board off the enclosure wall and the USB port reachable without opening glands'],
      ['Terminal field', 'Spring terminals, two per conductor pair plus a shield bar', 'Every field conductor terminated, ferruled and labelled']
    ];
    if (p.ch.some(function (c) { return kindOf(c) === 'ds18b20'; })) {
      parts.push(['Sensor string anchor', 'Stainless eye plate at the top of the structure with a strain relief', 'Grain flow during discharge is strong enough to break an unanchored cable and bury the sensor']);
    }
    if (p.ch.some(function (c) { return kindOf(c) === 'ndir' || kindOf(c) === 'o2'; })) {
      parts.push(['Gas sample port', '6 mm bulkhead fitting with an in-line dust filter', 'The gas sensor stays outside the grain in clean air; only the sample goes in']);
    }
    if (p.ch.some(function (c) { return kindOf(c) === 'hx'; })) {
      parts.push(['Load cell mounting kit', 'Shear-beam mounts with a lateral restraint, one per leg', 'A load cell carries vertical load only: any side load is an error and eventually a failure']);
    }
    if (p.ch.some(function (c) { return kindOf(c) === 'sht'; })) {
      parts.push(['Radiation shield', 'Stacked-plate shield for the ambient sensor', 'An ambient sensor in the sun reads the sun, and every aeration decision then starts from a wrong number']);
    }
    return parts;
  }
  function cadParams(p, b) {
    return [
      ['BOX_L', '300', 'mm', 'Enclosure length'],
      ['BOX_W', '300', 'mm', 'Enclosure width'],
      ['BOX_H', '150', 'mm', 'Enclosure depth'],
      ['WALL', '3', 'mm', 'Wall thickness'],
      ['RAIL_L', '260', 'mm', 'DIN rail length'],
      ['GLANDS', String(Math.max(4, (p.ch || []).length + (p.out || []).length + 2)), 'count', 'One entry per field cable, plus power and spare'],
      ['GLAND_D', '20', 'mm', 'M20 gland hole diameter'],
      ['NODE_W', '28', 'mm', 'ESP32-DevKitC board width'],
      ['NODE_L', '55', 'mm', 'ESP32-DevKitC board length'],
      ['RELAYS', String((p.out || []).length), 'count', 'Relay channels to make room for']
    ];
  }
  function freecad(p, b) {
    var params = cadParams(p, b), lines = [];
    lines.push('# ' + p.id + ' — ' + p.name);
    lines.push('# FreeCAD parametric layout macro for the controller enclosure.');
    lines.push('# Generated by AgroRobot Academy, GrainStorage engineering generator ' + VERSION + '.');
    lines.push('# This is a conceptual engineering file. It has not been built, checked or approved,');
    lines.push('# and it is not a construction drawing.');
    lines.push('#');
    lines.push('# Run: FreeCAD → Macro → create a new macro, paste this in, execute.');
    lines.push('');
    lines.push('import FreeCAD as App');
    lines.push('import Part');
    lines.push('');
    params.forEach(function (r) { lines.push(r[0] + ' = ' + r[1] + '  # ' + r[2] + ' — ' + r[3]); });
    lines.push('');
    lines.push('doc = App.newDocument("' + p.slug + '_enclosure")');
    lines.push('');
    lines.push('def box(name, l, w, h, x=0, y=0, z=0):');
    lines.push('    s = Part.makeBox(l, w, h, App.Vector(x, y, z))');
    lines.push('    o = doc.addObject("Part::Feature", name)');
    lines.push('    o.Shape = s');
    lines.push('    return o');
    lines.push('');
    lines.push('# Enclosure shell: outer box less an inner box, so the wall thickness is a parameter');
    lines.push('outer = Part.makeBox(BOX_L, BOX_W, BOX_H)');
    lines.push('inner = Part.makeBox(BOX_L - 2 * WALL, BOX_W - 2 * WALL, BOX_H - WALL, App.Vector(WALL, WALL, WALL))');
    lines.push('shell = doc.addObject("Part::Feature", "enclosure")');
    lines.push('shell.Shape = outer.cut(inner)');
    lines.push('');
    lines.push('# Gland holes along the bottom face, evenly spaced across the usable width');
    lines.push('pitch = (BOX_L - 2 * (WALL + GLAND_D)) / max(1, GLANDS - 1)');
    lines.push('holes = []');
    lines.push('for i in range(GLANDS):');
    lines.push('    x = WALL + GLAND_D + i * pitch');
    lines.push('    c = Part.makeCylinder(GLAND_D / 2.0, WALL * 3, App.Vector(x, BOX_W / 2.0, -WALL), App.Vector(0, 0, 1))');
    lines.push('    holes.append(c)');
    lines.push('if holes:');
    lines.push('    cut = holes[0]');
    lines.push('    for h in holes[1:]:');
    lines.push('        cut = cut.fuse(h)');
    lines.push('    shell.Shape = shell.Shape.cut(cut)');
    lines.push('');
    lines.push('# DIN rail, node carrier and relay module footprints, placed as solids so a clash is visible');
    lines.push('box("din_rail", RAIL_L, 35, 7.5, (BOX_L - RAIL_L) / 2.0, BOX_W - 60, WALL + 8)');
    lines.push('box("node_carrier", NODE_L + 10, NODE_W + 10, 3, 20, 20, WALL + 8)');
    if ((p.out || []).length) {
      lines.push('for i in range(RELAYS):');
      lines.push('    box("relay_%d" % (i + 1), 25, 18, 16, 20 + i * 30, 90, WALL + 8)');
    }
    lines.push('');
    lines.push('doc.recompute()');
    lines.push('print("' + p.id + ' enclosure layout: %d gland entries, %d relay channels" % (GLANDS, RELAYS))');
    return { src: lines.join('\n'), params: params };
  }

  /* ---------------------------------------------------------------- KiCad netlist */
  function netlist(p, b) {
    var comps = [], nets = {}, refN = { R: 0, C: 0, U: 0, J: 0, D: 0, K: 0 };
    function ref(pre) { refN[pre]++; return pre + refN[pre]; }
    function net(name, nodes) { nets[name] = (nets[name] || []).concat(nodes); }

    var u1 = ref('U');
    comps.push([u1, 'ESP32-WROOM-32', 'Module_ESP32-WROOM-32', 'Measurement and control node']);
    net('+3V3', [[u1, '3V3']]); net('GND', [[u1, 'GND']]);

    var j1 = ref('J');
    comps.push([j1, 'Conn_01x04', 'TerminalBlock_4pin', 'Instrument power in: +5 V, +3V3, GND, shield']);
    net('+5V', [[j1, '1']]); net('+3V3', [[j1, '2']]); net('GND', [[j1, '3']]); net('SHIELD', [[j1, '4']]);

    var c1 = ref('C');
    comps.push([c1, '100uF', 'C_Radial_D6.3mm', 'Bulk decoupling at the node supply']);
    net('+3V3', [[c1, '1']]); net('GND', [[c1, '2']]);

    if (b.sht.length) {
      var r1 = ref('R'), r2 = ref('R');
      comps.push([r1, '4k7', 'R_0805', 'I²C SDA pull-up']);
      comps.push([r2, '4k7', 'R_0805', 'I²C SCL pull-up']);
      net('SDA', [[u1, 'IO' + PINS.sda], [r1, '1']]); net('+3V3', [[r1, '2']]);
      net('SCL', [[u1, 'IO' + PINS.scl], [r2, '1']]); net('+3V3', [[r2, '2']]);
      if (b.mux) {
        var um = ref('U');
        comps.push([um, 'TCA9548A', 'SOIC-24', 'I²C multiplexer: this project has more SHT31 sensors than the two fixed addresses allow']);
        net('SDA', [[um, 'SDA']]); net('SCL', [[um, 'SCL']]); net('+3V3', [[um, 'VCC']]); net('GND', [[um, 'GND']]);
      }
      b.sht.forEach(function (e, i) {
        var us = ref('U'), jc = ref('J');
        comps.push([us, 'SHT31-DIS', 'DFN-8', 'Temperature and humidity: ' + e.label + ' (' + e.addr + (e.mux !== undefined ? ', mux channel ' + e.mux : '') + ')']);
        comps.push([jc, 'Conn_01x04', 'TerminalBlock_4pin', 'Field cable to ' + e.label]);
        var sdaNet = e.mux !== undefined ? 'SDA_MUX' + e.mux : 'SDA';
        var sclNet = e.mux !== undefined ? 'SCL_MUX' + e.mux : 'SCL';
        net(sdaNet, [[us, 'SDA'], [jc, '1']]); net(sclNet, [[us, 'SCL'], [jc, '2']]);
        net('+3V3', [[us, 'VDD'], [jc, '3']]); net('GND', [[us, 'VSS'], [jc, '4']]);
      });
    }
    b.ow.forEach(function (e) {
      var rp = ref('R'), jd = ref('J'), dd = ref('D');
      comps.push([rp, '4k7', 'R_0805', '1-Wire bus ' + e.bus + ' pull-up — without it the bus reads as all ones']);
      comps.push([jd, 'Conn_01x03', 'TerminalBlock_3pin', 'Field cable: ' + e.label + ' (' + e.n + ' device' + (e.n === 1 ? '' : 's') + ')']);
      comps.push([dd, 'ESD_protection', 'SOT-23', 'ESD clamp on a long field run']);
      net('OW' + e.bus, [[u1, 'IO' + e.pin], [rp, '1'], [jd, '2'], [dd, '1']]);
      net('+3V3', [[rp, '2'], [jd, '3']]);
      net('GND', [[jd, '1'], [dd, '2']]);
    });
    b.ndir.forEach(function (e) {
      var ju = ref('J');
      comps.push([ju, 'Conn_01x04', 'TerminalBlock_4pin', 'NDIR CO₂ sensor: ' + e.label]);
      net('U2_RX', [[u1, 'IO' + PINS.uartRx], [ju, '1']]);
      net('U2_TX', [[u1, 'IO' + PINS.uartTx], [ju, '2']]);
      net('+5V', [[ju, '3']]); net('GND', [[ju, '4']]);
    });
    b.anc.forEach(function (e) {
      var ra = ref('R'), rb = ref('R'), ca = ref('C'), ja = ref('J');
      comps.push([ra, '10k', 'R_0805', 'Series resistor into the ADC for ' + e.label]);
      comps.push([rb, '10k', 'R_0805', 'Lower leg of the divider for ' + e.label]);
      comps.push([ca, '100nF', 'C_0805', 'Anti-alias and noise filter at the ADC pin']);
      comps.push([ja, 'Conn_01x03', 'TerminalBlock_3pin', 'Field cable: ' + e.label]);
      net('AIN_' + e.tag, [[u1, 'IO' + e.pin], [rb, '1'], [ca, '1'], [ra, '2']]);
      net('AIN_RAW_' + e.tag, [[ra, '1'], [ja, '1']]);
      net('GND', [[rb, '2'], [ca, '2'], [ja, '3']]);
      net('+5V', [[ja, '2']]);
    });
    b.hxc.forEach(function (e) {
      var uh = ref('U'), jh = ref('J');
      comps.push([uh, 'HX711', 'SOP-16', '24-bit bridge amplifier: ' + e.label]);
      comps.push([jh, 'Conn_01x05', 'TerminalBlock_5pin', 'Load cell cable: excitation, signal and shield']);
      net('HX_DT' + e.dt, [[u1, 'IO' + e.dt], [uh, 'DOUT']]);
      net('HX_SCK' + e.sck, [[u1, 'IO' + e.sck], [uh, 'PD_SCK']]);
      net('E+', [[uh, 'E+'], [jh, '1']]); net('E-', [[uh, 'E-'], [jh, '2']]);
      net('A+', [[uh, 'A+'], [jh, '3']]); net('A-', [[uh, 'A-'], [jh, '4']]);
      net('SHIELD', [[jh, '5']]); net('+5V', [[uh, 'VCC']]); net('GND', [[uh, 'GND']]);
    });
    b.dinc.forEach(function (e) {
      var rd = ref('R'), cd = ref('C'), jj = ref('J');
      comps.push([rd, '10k', 'R_0805', 'Pull-up for ' + e.label]);
      comps.push([cd, '100nF', 'C_0805', 'Contact bounce filter']);
      comps.push([jj, 'Conn_01x02', 'TerminalBlock_2pin', 'Field contact: ' + e.label]);
      net('DIN_' + e.tag, [[u1, 'IO' + e.pin], [rd, '1'], [cd, '1'], [jj, '1']]);
      net('+3V3', [[rd, '2']]); net('GND', [[cd, '2'], [jj, '2']]);
    });
    b.doutc.forEach(function (e) {
      var uo = ref('U'), kk = ref('K'), jk = ref('J');
      comps.push([uo, 'PC817', 'DIP-4', 'Opto-isolator: ' + e.label]);
      comps.push([kk, 'Relay_SPDT', 'Relay_DIN', 'Relay for ' + e.label + ' — switches a contactor coil, never a motor']);
      comps.push([jk, 'Conn_01x03', 'TerminalBlock_3pin', 'Contactor coil connection: ' + e.label]);
      net('DOUT_' + e.tag, [[u1, 'IO' + e.pin], [uo, '1']]);
      net('GND', [[uo, '2']]);
      net('K' + e.tag + '_COIL', [[uo, '4'], [kk, 'A1']]);
      net('+5V', [[kk, 'A2']]);
      net('K' + e.tag + '_NO', [[kk, 'NO'], [jk, '1']]);
      net('K' + e.tag + '_COM', [[kk, 'COM'], [jk, '2']]);
      net('GND', [[jk, '3']]);
    });
    var dl = ref('D'), rl = ref('R');
    comps.push([dl, 'LED', 'LED_0805', 'Heartbeat LED: a node that has stopped sampling stops blinking']);
    comps.push([rl, '330R', 'R_0805', 'LED series resistor']);
    net('LED', [[u1, 'IO' + PINS.led], [rl, '1']]);
    net('LED_K', [[rl, '2'], [dl, 'A']]);
    net('GND', [[dl, 'K']]);

    var out = [];
    out.push('(export (version D)');
    out.push('  (design');
    out.push('    (source "' + p.id + ' — ' + p.name + '")');
    out.push('    (date "generated by AgroRobot Academy GrainStorage generator ' + VERSION + '")');
    out.push('    (tool "AgroRobot Academy ' + VERSION + ', revision ' + REV + '")');
    out.push('    (sheet (number 1) (name /) (tstamps /)))');
    out.push('  (components');
    comps.forEach(function (c) {
      out.push('    (comp (ref ' + c[0] + ')');
      out.push('      (value "' + c[1] + '")');
      out.push('      (footprint "' + c[2] + '")');
      out.push('      (fields (field (name Purpose) "' + c[3].replace(/"/g, '') + '")))');
    });
    out.push('  )');
    out.push('  (nets');
    Object.keys(nets).forEach(function (n, i) {
      out.push('    (net (code ' + (i + 1) + ') (name "' + n + '")');
      nets[n].forEach(function (nd) { out.push('      (node (ref ' + nd[0] + ') (pin ' + nd[1] + '))'); });
      out.push('    )');
    });
    out.push('  )');
    out.push(')');
    return { src: out.join('\n'), comps: comps, nets: Object.keys(nets) };
  }

  function pcbRules(p, b) {
    var r = [
      'Keep the ADC1 analog group away from the relay group. A contactor coil switching beside an analog track puts a step on the reading that looks exactly like the measurand changing.',
      'One star ground point at the supply terminal. Sensor shields land there and nowhere else: a shield earthed at both ends is a ground loop with a long aerial attached.',
      'Field cable shields terminate at the controller end only.',
      'Keep the I²C bus short inside the enclosure and run field I²C sensors on shielded cable with their own pull-ups considered — I²C was designed for a circuit board, not for a 20 m run.',
      'Every 1-Wire bus gets its own 4.7 kΩ pull-up at the controller. Do not fit one per sensor.',
      'Relay coil tracks get a flyback diode at the coil and clearance from logic: 2.5 mm minimum at extra-low voltage, and the mains side is not on this board at all.',
      'Power the node from the instrument supply, not from the motor circuit. They share only the earth.'
    ];
    if (b.hxc.length) r.push('Route the HX711 bridge inputs as a differential pair, guarded by ground, and keep the excitation away from them.');
    if (b.ndir.length) r.push('Give the NDIR sensor its own 5 V feed and bulk capacitance: its lamp current pulses, and that pulse on a shared rail shows up on every analog channel.');
    return r;
  }

  /* ---------------------------------------------------------------- ngspice */
  function spice(p, b) {
    var L = [];
    L.push('* ' + p.id + ' — ' + p.name);
    L.push('* 1-Wire bus front end: pull-up resistor against the cable capacitance of a field run.');
    L.push('* The question this answers is the one that decides whether a long string works:');
    L.push('* can the bus rise to a valid logic high inside the 1-Wire timing window?');
    L.push('* Generated by AgroRobot Academy GrainStorage generator ' + VERSION + '. Run: ngspice -b this-file.cir');
    L.push('');
    L.push('.title one-wire bus rise time, ' + p.id);
    L.push('V1 vdd 0 DC 3.3');
    L.push('Rpu vdd bus 4.7k            ; the one pull-up this design fits at the controller');
    L.push('* Field cable modelled as a lumped capacitance: about 100 pF per metre for shielded 4-core');
    var owLen = b.ow.length ? 20 : 5;
    L.push('Ccable bus 0 ' + (owLen * 100) + 'p        ; ' + owLen + ' m of field cable');
    L.push('Cdev bus 0 ' + (Math.max(1, b.ow.reduce(function (a, e) { return a + e.n; }, 0)) * 30) + 'p          ; DS18B20 pin capacitance, about 30 pF per device');
    L.push('* The sensor pulls the bus low with an open-drain output, then releases it');
    L.push('S1 bus 0 ctl 0 sw');
    L.push('.model sw SW vt=1.5 ron=20 roff=1e9');
    L.push('Vctl ctl 0 PULSE(0 3.3 0 1n 1n 6u 60u)');
    L.push('');
    L.push('.tran 100n 120u');
    L.push('.measure tran trise TRIG v(bus) VAL=0.33 RISE=1 TARG v(bus) VAL=2.31 RISE=1');
    L.push('.print tran v(bus) v(ctl)');
    L.push('.end');
    L.push('');
    L.push('* What to look for: the bus must reach a valid high well inside the 1-Wire recovery time.');
    L.push('* If trise is long, the answer is a shorter cable or fewer devices per bus, not a smaller');
    L.push('* pull-up — a 1 kΩ pull-up exceeds what the DS18B20 open-drain output can sink cleanly.');
    return L.join('\n');
  }
  function simSteps(p, b) {
    return [
      'Run the netlist in ngspice: ngspice -b ' + p.id + '-SIM-001.cir',
      'Read the measured rise time. Compare it with the 1-Wire recovery time of 1 µs minimum and the sampling window of the master.',
      'Raise Ccable to the length you actually plan to run and re-measure. This is the whole point of the simulation: it tells you the cable length at which the bus stops working before you bury it in grain.',
      'Raise Cdev for the number of devices on the bus (' + b.ow.reduce(function (a, e) { return a + e.n; }, 0) + ' in this design) and re-measure.',
      'Change Rpu to 2.2 kΩ and watch the rise time improve and the low-level margin get worse. The 4.7 kΩ value is a compromise, and the simulation shows both sides of it.',
      'The simulation models the bus electrically. It does not model the 1-Wire protocol, the parasite-power mode or a sensor with a damaged pin, so a clean simulation is not a working bus.'
    ];
  }

  /* ---------------------------------------------------------------- CSV columns */
  function columns(p, b) {
    var cols = ['t_ms'];
    b.map.forEach(function (e) {
      if (e.out) { cols.push(e.tag + '_state'); return; }
      if (e.kind === 'sht') { cols.push(e.tag + '_t_C'); cols.push(e.tag + '_rh_pct'); return; }
      if (e.kind === 'ds18b20') { for (var i = 0; i < e.n; i++) cols.push(e.tag + '_' + (i + 1) + '_t_C'); return; }
      if (e.kind === 'ndir') { cols.push(e.tag + '_co2_ppm'); return; }
      if (e.kind === 'o2') { cols.push(e.tag + '_o2_pct'); return; }
      if (e.kind === 'dp') { cols.push(e.tag + '_dp_Pa'); return; }
      if (e.kind === 'an:moisture') { cols.push(e.tag + '_m_pct'); return; }
      if (e.kind === 'an') { cols.push(e.tag + '_v'); return; }
      if (e.kind === 'hx') { cols.push(e.tag + '_kg'); return; }
      if (e.kind === 'din') { cols.push(e.tag + '_state'); return; }
    });
    cols.push('rh_at_grain_pct');
    cols.push('aerate');
    return cols;
  }

  /* ---------------------------------------------------------------- channel roles.
     The control core needs to know which channel is ambient air, which is the headspace above the
     grain and which is grain temperature. Those roles come from the project's own channel list rather
     than from a hand-written constant, so a project without one of them generates a core that says so
     instead of a core that pretends. */
  function roles(p, b) {
    function find(list, re) { for (var i = 0; i < list.length; i++) if (re.test(list[i].label + ' ' + list[i].where)) return list[i]; return null; }
    var amb = find(b.sht, /ambient|outside|radiation shield/i);
    var inlet = find(b.sht, /plenum|inlet|after the fan/i);
    var head = find(b.sht, /headspace|under the (roof|lid|sealed)/i);
    var grain = b.ow.length ? b.ow[0] : null;
    var air = inlet || amb;
    return { amb: amb, inlet: inlet, head: head, grain: grain, air: air,
      /* The decision needs air and grain. A headspace channel makes it better, because the air can
         then be compared with the grain's own equilibrium rather than with a fixed ceiling. */
      complete: !!(air && grain),
      headKnown: !!head,
      usesInlet: !!inlet,
      missing: [air ? null : 'an ambient or plenum air channel', grain ? null : 'a grain temperature channel']
        .filter(function (x) { return x; }) };
  }

  /* ---------------------------------------------------------------- portable control core.
     Plain C++ with no Arduino, no ESP32 and no floating-point library assumptions beyond <math.h>.
     It is a separate file for one reason: it can be compiled and reasoned about without the board,
     and the same arithmetic is implemented again in the Python service and a third time in the site's
     calculators, so three independent implementations have to agree. */
  function core(p, b) {
    var r = roles(p, b), L = [];
    L.push('/* gsa_core.h — ' + p.id + ' ' + p.name);
    L.push('   Portable measurement and control core for the GrainStorage Academy.');
    L.push('   Generated by AgroRobot Academy GrainStorage generator ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('   No Arduino, no ESP32, no dynamic allocation: this header compiles against any C++ toolchain,');
    L.push('   which is how it gets checked at all. It holds every decision the controller makes, so the');
    L.push('   decisions can be read, compiled and argued about without a board in front of you.');
    L.push('');
    L.push('   The physics here is saturation vapour pressure by the Magnus form with the Buck/WMO');
    L.push('   coefficients. It is standard, it is accurate to a fraction of a per cent over the range a');
    L.push('   grain store sees, and it is deliberately the only physics in this file: no equilibrium');
    L.push('   moisture coefficients are built in, because those are grain-specific and have to come from');
    L.push('   a published isotherm for your grain, not from a controller. */');
    L.push('#ifndef GSA_CORE_H');
    L.push('#define GSA_CORE_H');
    L.push('');
    L.push('#include <math.h>');
    L.push('');
    L.push('namespace gsa {');
    L.push('');
    L.push('/* A reading that knows whether it is a reading. Every channel returns one of these, and a');
    L.push('   channel that did not answer returns ok = false rather than a plausible number. */');
    L.push('struct Reading {');
    L.push('  float v;');
    L.push('  bool ok;');
    L.push('};');
    L.push('');
    L.push('inline Reading missing() { Reading r; r.v = 0.0f; r.ok = false; return r; }');
    L.push('inline Reading value(float v) { Reading r; r.v = v; r.ok = true; return r; }');
    L.push('');
    L.push('/* A reading outside the physically possible range is a fault, not a measurement. */');
    L.push('inline Reading plausible(Reading r, float lo, float hi) {');
    L.push('  if (!r.ok) return r;');
    L.push('  if (r.v < lo || r.v > hi) return missing();');
    L.push('  return r;');
    L.push('}');
    L.push('');
    L.push('/* Saturation vapour pressure over water, hPa, from temperature in degrees Celsius.');
    L.push('   Magnus form: es = 6.112 * exp(17.62 t / (243.12 + t)). */');
    L.push('inline float satVapourPressure(float tC) {');
    L.push('  return 6.112f * expf(17.62f * tC / (243.12f + tC));');
    L.push('}');
    L.push('');
    L.push('/* Actual vapour pressure, hPa, from temperature and relative humidity. */');
    L.push('inline float vapourPressure(float tC, float rhPct) {');
    L.push('  return satVapourPressure(tC) * (rhPct / 100.0f);');
    L.push('}');
    L.push('');
    L.push('/* The central conversion of the whole controller: what relative humidity does this air have');
    L.push('   once it reaches grain temperature? Air carries its vapour pressure with it; only the');
    L.push('   saturation value changes with temperature. Cold humid night air warmed by grain is dry air;');
    L.push('   warm dry afternoon air cooled by grain may be wet air. Aerating on the unconverted ambient');
    L.push('   humidity is the commonest way to add water to a dry bin with a working fan. */');
    L.push('inline float rhAtTemperature(float tSrcC, float rhSrcPct, float tDstC) {');
    L.push('  float e = vapourPressure(tSrcC, rhSrcPct);');
    L.push('  float es = satVapourPressure(tDstC);');
    L.push('  if (es <= 0.0f) return 0.0f;');
    L.push('  float rh = 100.0f * e / es;');
    L.push('  if (rh < 0.0f) rh = 0.0f;');
    L.push('  if (rh > 100.0f) rh = 100.0f;');
    L.push('  return rh;');
    L.push('}');
    L.push('');
    L.push('/* Dew point, degrees Celsius, inverted from the same Magnus form. Used for the condensation');
    L.push('   check: air whose dew point is above the roof sheet temperature will wet the grain surface. */');
    L.push('inline float dewPoint(float tC, float rhPct) {');
    L.push('  if (rhPct <= 0.0f) return -273.15f;');
    L.push('  float g = logf(rhPct / 100.0f) + (17.62f * tC) / (243.12f + tC);');
    L.push('  return (243.12f * g) / (17.62f - g);');
    L.push('}');
    L.push('');
    L.push('/* Aeration configuration. Every one of these is a judgement, so every one of them is here');
    L.push('   rather than buried in the decision function. */');
    L.push('struct AerationConfig {');
    L.push('  float fanHeatC;      /* temperature the fan itself adds to the air, typically 0.5 to 2 C */');
    L.push('  float rhMarginPct;   /* how much drier the air must be than the grain surface before running */');
    L.push('  float tMarginC;      /* how much cooler the air must be than the grain before running */');
    L.push('  float maxGrainC;     /* above this, run to cool regardless of the humidity margin */');
    L.push('  float minRunMin;     /* minimum run once started, so the fan does not short-cycle */');
    L.push('  float maxInletRhPct; /* ceiling used only when there is no headspace channel to compare with */');
    L.push('};');
    L.push('');
    L.push('inline AerationConfig defaultAerationConfig() {');
    L.push('  AerationConfig c;');
    L.push('  c.fanHeatC = 1.0f;');
    L.push('  c.rhMarginPct = 3.0f;');
    L.push('  c.tMarginC = 2.0f;');
    L.push('  c.maxGrainC = 30.0f;');
    L.push('  c.minRunMin = 30.0f;');
    L.push('  c.maxInletRhPct = 65.0f;');
    L.push('  return c;');
    L.push('}');
    L.push('');
    L.push('enum AerationReason {');
    L.push('  AER_NO_DATA = 0,     /* a channel the decision needs did not answer */');
    L.push('  AER_TOO_HUMID = 1,   /* the air would add water to the grain */');
    L.push('  AER_TOO_WARM = 2,    /* the air is not cool enough to be worth the energy */');
    L.push('  AER_COOLING = 3,     /* run: the air is cooler and drier than the grain */');
    L.push('  AER_OVERHEAT = 4,    /* run: the grain is above the maximum, cooling beats drying */');
    L.push('  AER_HOLDING = 5      /* run continues: the minimum run time has not elapsed */');
    L.push('};');
    L.push('');
    L.push('struct AerationResult {');
    L.push('  bool run;');
    L.push('  AerationReason reason;');
    L.push('  float rhAtGrain;     /* the converted ambient humidity, which is the number to log */');
    L.push('};');
    L.push('');
    L.push('inline const char* aerationReasonText(AerationReason r) {');
    L.push('  switch (r) {');
    L.push('    case AER_NO_DATA:   return "no data";');
    L.push('    case AER_TOO_HUMID: return "air too humid for the grain";');
    L.push('    case AER_TOO_WARM:  return "air not cool enough";');
    L.push('    case AER_COOLING:   return "cooling";');
    L.push('    case AER_OVERHEAT:  return "grain above maximum";');
    L.push('    case AER_HOLDING:   return "minimum run time";');
    L.push('  }');
    L.push('  return "unknown";');
    L.push('}');
    L.push('');
    L.push('/* The aeration decision.');
    L.push('     ambT, ambRH  — the air outside, as measured');
    L.push('     grainT       — grain temperature, from the string');
    L.push('     headRH       — headspace humidity, which is the air already in equilibrium with the grain');
    L.push('     runMinutes   — how long the fan has been running, for the minimum-run rule');
    L.push('   The comparison is made at grain temperature, with the fan heating added to the air first. */');
    L.push('inline AerationResult aerationDecide(Reading ambT, Reading ambRH, Reading grainT, Reading headRH,');
    L.push('                                    float runMinutes, const AerationConfig& cfg) {');
    L.push('  AerationResult out;');
    L.push('  out.run = false;');
    L.push('  out.reason = AER_NO_DATA;');
    L.push('  out.rhAtGrain = -1.0f;');
    L.push('  if (!ambT.ok || !ambRH.ok || !grainT.ok) return out;');
    L.push('');
    L.push('  float inletT = ambT.v + cfg.fanHeatC;');
    L.push('  out.rhAtGrain = rhAtTemperature(inletT, ambRH.v, grainT.v);');
    L.push('');
    L.push('  /* Minimum run: once started, keep going briefly rather than short-cycling the motor. */');
    L.push('  if (runMinutes > 0.0f && runMinutes < cfg.minRunMin) {');
    L.push('    out.run = true;');
    L.push('    out.reason = AER_HOLDING;');
    L.push('    return out;');
    L.push('  }');
    L.push('  if (grainT.v > cfg.maxGrainC && inletT < grainT.v) {');
    L.push('    out.run = true;');
    L.push('    out.reason = AER_OVERHEAT;');
    L.push('    return out;');
    L.push('  }');
    L.push('  /* With a headspace channel, compare the air with the grain\'s own equilibrium. Without one,');
    L.push('     fall back to a fixed ceiling — never skip the humidity test, because skipping it is how a');
    L.push('     working fan rewets a dry bin. */');
    L.push('  float ceiling = headRH.ok ? (headRH.v - cfg.rhMarginPct) : cfg.maxInletRhPct;');
    L.push('  if (out.rhAtGrain > ceiling) {');
    L.push('    out.reason = AER_TOO_HUMID;');
    L.push('    return out;');
    L.push('  }');
    L.push('  if (inletT > grainT.v - cfg.tMarginC) {');
    L.push('    out.reason = AER_TOO_WARM;');
    L.push('    return out;');
    L.push('  }');
    L.push('  out.run = true;');
    L.push('  out.reason = AER_COOLING;');
    L.push('  return out;');
    L.push('}');
    L.push('');
    L.push('/* Temperature trend. Grain cools and warms with the season, so an absolute threshold either');
    L.push('   alarms every summer or never alarms at all. What matters is a sensor rising against the');
    L.push('   slow average of its neighbours. */');
    L.push('struct Trend {');
    L.push('  float ema;');
    L.push('  bool init;');
    L.push('};');
    L.push('');
    L.push('inline Trend newTrend() { Trend t; t.ema = 0.0f; t.init = false; return t; }');
    L.push('');
    L.push('inline void trendUpdate(Trend& t, float v, float alpha) {');
    L.push('  if (!t.init) { t.ema = v; t.init = true; return; }');
    L.push('  t.ema = t.ema + alpha * (v - t.ema);');
    L.push('}');
    L.push('');
    L.push('/* An alarm when a sensor is above the slow average of the whole string by more than the band.');
    L.push('   bandC of 3 C is a starting point, not a published figure: published work puts respiration');
    L.push('   heating well below that before it becomes visible, which is why CO2 is the earlier warning. */');
    L.push('inline bool hotSpot(float sensorC, float stringMeanC, float bandC) {');
    L.push('  return (sensorC - stringMeanC) > bandC;');
    L.push('}');
    L.push('');
    L.push('inline float mean(const float* v, const bool* ok, int n) {');
    L.push('  float s = 0.0f;');
    L.push('  int c = 0;');
    L.push('  for (int i = 0; i < n; i++) { if (ok[i]) { s += v[i]; c++; } }');
    L.push('  return c ? (s / (float)c) : 0.0f;');
    L.push('}');
    L.push('');
    L.push('inline int countOk(const bool* ok, int n) {');
    L.push('  int c = 0;');
    L.push('  for (int i = 0; i < n; i++) if (ok[i]) c++;');
    L.push('  return c;');
    L.push('}');
    L.push('');
    L.push('} /* namespace gsa */');
    L.push('');
    L.push('#endif /* GSA_CORE_H */');
    return { src: L.join('\n'), roles: r };
  }

  /* A standalone test program for the core. It compiles and runs on any host toolchain, and it
     compiles (without running) for AVR, which is how it was checked on the build machine: see
     js/data-gsa-builds.js for what was actually done. */
  function coreTest(p, b) {
    var L = [];
    L.push('/* core_test.cpp — ' + p.id);
    L.push('   Checks the portable core against values worked out by hand. It takes no board and no');
    L.push('   sensors: compile it and run it. On the machine that generated this it was compiled for AVR');
    L.push('   and not run, because there is no host compiler and no simulator here. A failure prints the');
    L.push('   expected and the actual value and');
    L.push('   returns non-zero, so it can sit in a build script. */');
    L.push('#include "gsa_core.h"');
    L.push('#include <stdio.h>');
    L.push('#include <math.h>');
    L.push('');
    L.push('static int failures = 0;');
    L.push('');
    L.push('static void near(const char* what, float got, float want, float tol) {');
    L.push('  if (fabsf(got - want) > tol) {');
    L.push('    printf("FAIL %s: got %.4f, expected %.4f\\n", what, (double)got, (double)want);');
    L.push('    failures++;');
    L.push('  } else {');
    L.push('    printf("ok   %s: %.4f\\n", what, (double)got);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('static void truth(const char* what, bool got, bool want) {');
    L.push('  if (got != want) {');
    L.push('    printf("FAIL %s: got %d, expected %d\\n", what, (int)got, (int)want);');
    L.push('    failures++;');
    L.push('  } else {');
    L.push('    printf("ok   %s\\n", what);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('int main() {');
    L.push('  using namespace gsa;');
    L.push('');
    L.push('  /* Saturation vapour pressure at 0 C is the Magnus constant itself. */');
    L.push('  near("es(0 C)", satVapourPressure(0.0f), 6.112f, 0.001f);');
    L.push('');
    L.push('  /* Saturated air stays saturated when its temperature does not change. */');
    L.push('  near("rh 20->20 at 100%", rhAtTemperature(20.0f, 100.0f, 20.0f), 100.0f, 0.01f);');
    L.push('');
    L.push('  /* Warming air lowers its relative humidity: this is the single fact aeration rests on. */');
    L.push('  truth("warming dries", rhAtTemperature(10.0f, 90.0f, 25.0f) < 40.0f, true);');
    L.push('');
    L.push('  /* Cooling air raises it, and the function clamps at saturation rather than exceeding it. */');
    L.push('  near("cooling clamps at 100", rhAtTemperature(25.0f, 90.0f, 5.0f), 100.0f, 0.01f);');
    L.push('');
    L.push('  /* Dew point of saturated air is its own temperature. */');
    L.push('  near("dewpoint at saturation", dewPoint(15.0f, 100.0f), 15.0f, 0.05f);');
    L.push('');
    L.push('  AerationConfig cfg = defaultAerationConfig();');
    L.push('');
    L.push('  /* Cool dry air against warm grain: run. */');
    L.push('  AerationResult a = aerationDecide(value(12.0f), value(55.0f), value(25.0f), value(65.0f), 0.0f, cfg);');
    L.push('  truth("cool dry air runs the fan", a.run, true);');
    L.push('  truth("reason is cooling", a.reason == AER_COOLING, true);');
    L.push('');
    L.push('  /* Warm humid air against dry grain: do not run. Note what it takes to get here: 12 C air at');
    L.push('     98 percent RH is NOT this case, because warming it to grain temperature makes it dry —');
    L.push('     that is the conversion the whole controller exists to do, and guessing by eye gets it');
    L.push('     wrong. Air that genuinely wets this grain has to be warm and humid. */');
    L.push('  AerationResult b = aerationDecide(value(22.0f), value(95.0f), value(25.0f), value(60.0f), 0.0f, cfg);');
    L.push('  truth("warm humid air is refused", b.run, false);');
    L.push('  truth("reason is humidity", b.reason == AER_TOO_HUMID, true);');
    L.push('');
    L.push('  /* A missing channel produces no decision at all, not a default one. */');
    L.push('  AerationResult c = aerationDecide(missing(), value(55.0f), value(25.0f), value(65.0f), 0.0f, cfg);');
    L.push('  truth("missing channel blocks the decision", c.run, false);');
    L.push('  truth("reason is no data", c.reason == AER_NO_DATA, true);');
    L.push('');
    L.push('  /* With no headspace channel the fixed ceiling applies: the humidity test is never skipped. */');
    L.push('  AerationResult e = aerationDecide(value(20.0f), value(95.0f), value(25.0f), missing(), 0.0f, cfg);');
    L.push('  truth("no headspace still refuses humid air", e.run, false);');
    L.push('  truth("reason is humidity", e.reason == AER_TOO_HUMID, true);');
    L.push('  AerationResult f = aerationDecide(value(10.0f), value(60.0f), value(25.0f), missing(), 0.0f, cfg);');
    L.push('  truth("no headspace still allows dry air", f.run, true);');
    L.push('');
    L.push('  /* Overheating grain is cooled even when the air is not ideal. */');
    L.push('  AerationResult d = aerationDecide(value(28.0f), value(90.0f), value(34.0f), value(70.0f), 0.0f, cfg);');
    L.push('  truth("overheating grain is cooled", d.run, true);');
    L.push('  truth("reason is overheat", d.reason == AER_OVERHEAT, true);');
    L.push('');
    L.push('  /* Plausibility: a grain temperature of 300 C is a broken sensor. */');
    L.push('  truth("implausible reading is dropped", plausible(value(300.0f), -20.0f, 60.0f).ok, false);');
    L.push('');
    L.push('  /* Hot spot detection against the string mean. */');
    L.push('  truth("hot spot found", hotSpot(29.0f, 25.0f, 3.0f), true);');
    L.push('  truth("normal spread is not a hot spot", hotSpot(27.0f, 25.0f, 3.0f), false);');
    L.push('');
    L.push('  /* The mean ignores channels that did not answer rather than counting them as zero. */');
    L.push('  float v[4] = { 20.0f, 22.0f, 0.0f, 24.0f };');
    L.push('  bool okv[4] = { true, true, false, true };');
    L.push('  near("mean skips missing", mean(v, okv, 4), 22.0f, 0.001f);');
    L.push('  truth("countOk", countOk(okv, 4) == 3, true);');
    L.push('');
    L.push('  printf("\\n%s: %d failure(s)\\n", "' + p.id + '", failures);');
    L.push('  return failures ? 1 : 0;');
    L.push('}');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- ESP32 firmware */
  function firmware(p, b) {
    var cols = columns(p, b), r = roles(p, b), L = [];
    var owTotal = b.ow.reduce(function (a, e) { return a + e.n; }, 0);
    L.push('/* ' + p.id + ' — ' + p.name);
    L.push('   ESP32 measurement and control firmware, generated by AgroRobot Academy');
    L.push('   GrainStorage engineering generator ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('   Channels: ' + (p.ch || []).length + ' measurement, ' + (p.out || []).length + ' output, ' + b.devices + ' sensing devices.');
    L.push('   Output: one CSV line per sample interval, NA for any channel that did not answer.');
    L.push('');
    L.push('   IMPORTANT, and stated here rather than only on the website:');
    L.push('   THIS SKETCH HAS NOT BEEN COMPILED. The machine this academy was built on has an AVR');
    L.push('   toolchain and no Xtensa toolchain, so nothing in this file has been through a compiler.');
    L.push('   The control logic it depends on, gsa_core.h, was compiled and type-checked for AVR with');
    L.push('   -Wall -Wextra, and core_test.cpp was compiled too but never executed: there is no host');
    L.push('   compiler and no simulator here. The same arithmetic is executed by the Python service');
    L.push('   self-test, which did run and did pass. The sketch around that core is unverified source:');
    L.push('   treat it as a reading, not as a binary.');
    L.push('*/');
    L.push('#include <Arduino.h>');
    L.push('#include <Wire.h>');
    if (b.ow.length) { L.push('#include <OneWire.h>'); L.push('#include <DallasTemperature.h>'); }
    if (b.sht.length) L.push('#include <Adafruit_SHT31.h>');
    if (b.hxc.length) L.push('#include "HX711.h"');
    L.push('#include "gsa_core.h"');
    L.push('');
    L.push('using namespace gsa;');
    L.push('');
    L.push('/* ---- pin assignment: the same table as the wiring sheet and the netlist ---- */');
    L.push('static const int PIN_SDA = ' + PINS.sda + ';');
    L.push('static const int PIN_SCL = ' + PINS.scl + ';');
    L.push('static const int PIN_LED = ' + PINS.led + ';');
    b.ow.forEach(function (e) { L.push('static const int PIN_OW_' + e.tag + ' = ' + e.pin + ';   /* ' + e.label + ', ' + e.n + ' device(s) */'); });
    b.anc.forEach(function (e) { L.push('static const int PIN_AN_' + e.tag + ' = ' + e.pin + ';   /* ' + e.label + ' (ADC1) */'); });
    b.hxc.forEach(function (e) { L.push('static const int PIN_HX_DT_' + e.tag + ' = ' + e.dt + ', PIN_HX_SCK_' + e.tag + ' = ' + e.sck + ';'); });
    b.dinc.forEach(function (e) { L.push('static const int PIN_DIN_' + e.tag + ' = ' + e.pin + ';   /* ' + e.label + ' */'); });
    b.doutc.forEach(function (e) { L.push('static const int PIN_OUT_' + e.tag + ' = ' + e.pin + ';   /* ' + e.label + ' */'); });
    if (b.ndir.length) {
      L.push('static const int PIN_U2_RX = ' + PINS.uartRx + ', PIN_U2_TX = ' + PINS.uartTx + ';');
    }
    L.push('');
    L.push('static const unsigned long SAMPLE_MS = 60000UL;      /* 60 s: grain does not move faster */');
    if (b.ndir.length) L.push('static const unsigned long CO2_EVERY = 5;            /* CO2 every 5th sample, 300 s */');
    if (b.hxc.length) L.push('static const unsigned long MASS_EVERY = 60;          /* mass every 60th sample, 1 h */');
    L.push('static const char* CAL_VERSION = "' + p.slug + '-cal-0.1.0";  /* travels with every row */');
    L.push('');
    L.push('/* ---- devices ---- */');
    b.ow.forEach(function (e) {
      L.push('static OneWire ow_' + e.tag + '(PIN_OW_' + e.tag + ');');
      L.push('static DallasTemperature ds_' + e.tag + '(&ow_' + e.tag + ');');
    });
    b.sht.forEach(function (e, i) { L.push('static Adafruit_SHT31 sht_' + e.tag + ' = Adafruit_SHT31();   /* ' + e.addr + (e.mux !== undefined ? ', behind the multiplexer on channel ' + e.mux : '') + ' */'); });
    b.hxc.forEach(function (e) { L.push('static HX711 hx_' + e.tag + ';'); });
    L.push('');
    b.sht.forEach(function (e) { L.push('static bool sht_' + e.tag + '_ok = false;'); });
    b.ow.forEach(function (e) { L.push('static int ow_' + e.tag + '_found = 0;'); });
    L.push('static unsigned long sampleNo = 0;');
    L.push('static float fanRunMinutes = 0.0f;');
    L.push('static AerationConfig aerCfg;');
    L.push('');
    if (b.mux) {
      L.push('/* The two SHT31 addresses run out at two sensors, so the rest sit behind a TCA9548A. */');
      L.push('static void muxSelect(uint8_t channel) {');
      L.push('  Wire.beginTransmission(' + MUX_ADDR + ');');
      L.push('  Wire.write(1 << channel);');
      L.push('  Wire.endTransmission();');
      L.push('}');
      L.push('');
    }
    L.push('/* Print a value or NA. Every channel goes through this: there is no path in this firmware');
    L.push('   that prints a number the sensor did not provide. */');
    L.push('static void emit(Reading r, int decimals) {');
    L.push('  if (r.ok) Serial.print(r.v, decimals); else Serial.print("NA");');
    L.push('}');
    L.push('');
    if (b.ow.length) {
      L.push('static Reading readOw(DallasTemperature& bus, int index) {');
      L.push('  float t = bus.getTempCByIndex(index);');
      L.push('  if (t == DEVICE_DISCONNECTED_C) return missing();');
      L.push('  return plausible(value(t), -40.0f, 85.0f);');
      L.push('}');
      L.push('');
    }
    if (b.anc.length) {
      L.push('/* The ESP32 ADC is not linear and not consistent between chips. Averaging removes noise;');
      L.push('   it does not remove the non-linearity, which needs a calibration curve per board. */');
      L.push('static Reading readAdcVolts(int pin) {');
      L.push('  long sum = 0;');
      L.push('  const int n = 16;');
      L.push('  for (int i = 0; i < n; i++) { sum += analogRead(pin); delay(2); }');
      L.push('  float counts = (float)sum / (float)n;');
      L.push('  if (counts <= 0.0f || counts >= 4094.0f) return missing();   /* rail to rail is a fault, not a reading */');
      L.push('  float volts = counts * (3.3f / 4095.0f);');
      L.push('  return value(volts);');
      L.push('}');
      L.push('');
    }
    if (b.ndir.length) {
      L.push('/* NDIR CO2 over UART2. The frame format belongs to the sensor you fit: this reads the');
      L.push('   common 9-byte request and response and checks the checksum, and a sensor that answers');
      L.push('   differently needs this function changed rather than the rest of the firmware. */');
      L.push('static Reading readCo2() {');
      L.push('  const uint8_t req[9] = { 0xFF, 0x01, 0x86, 0x00, 0x00, 0x00, 0x00, 0x00, 0x79 };');
      L.push('  while (Serial2.available()) Serial2.read();');
      L.push('  Serial2.write(req, 9);');
      L.push('  unsigned long t0 = millis();');
      L.push('  uint8_t resp[9];');
      L.push('  int got = 0;');
      L.push('  while (got < 9 && millis() - t0 < 1000UL) {');
      L.push('    if (Serial2.available()) resp[got++] = (uint8_t)Serial2.read();');
      L.push('  }');
      L.push('  if (got < 9 || resp[0] != 0xFF || resp[1] != 0x86) return missing();');
      L.push('  uint8_t sum = 0;');
      L.push('  for (int i = 1; i < 8; i++) sum += resp[i];');
      L.push('  uint8_t checksum = (uint8_t)(0xFF - sum + 1);');
      L.push('  if (checksum != resp[8]) return missing();');
      L.push('  float ppm = (float)((resp[2] << 8) | resp[3]);');
      L.push('  return plausible(value(ppm), 300.0f, 10000.0f);');
      L.push('}');
      L.push('');
    }
    if (b.hxc.length) {
      L.push('/* Load cells: average several conversions, and report NA if the amplifier is not ready.');
      L.push('   The scale factor and tare belong to the installation and are set at commissioning. */');
      L.push('static Reading readMass(HX711& hx) {');
      L.push('  if (!hx.is_ready()) return missing();');
      L.push('  long raw = hx.read_average(8);');
      L.push('  float kg = hx.get_units(8);');
      L.push('  (void)raw;');
      L.push('  return plausible(value(kg), -100.0f, 20000.0f);');
      L.push('}');
      L.push('');
    }
    L.push('static void printHeader() {');
    L.push('  Serial.println();');
    L.push('  Serial.println(F("# ' + p.id + ' ' + p.name + '"));');
    L.push('  Serial.print(F("# generator ' + VERSION + ', calibration "));');
    L.push('  Serial.println(CAL_VERSION);');
    L.push('  Serial.println(F("# NA means the channel did not answer. It never means zero."));');
    L.push('  Serial.println(F("' + cols.join(',') + '"));');
    L.push('}');
    L.push('');
    L.push('void setup() {');
    L.push('  Serial.begin(115200);');
    L.push('  delay(200);');
    L.push('  pinMode(PIN_LED, OUTPUT);');
    L.push('  Wire.begin(PIN_SDA, PIN_SCL);');
    if (b.ndir.length) L.push('  Serial2.begin(9600, SERIAL_8N1, PIN_U2_RX, PIN_U2_TX);');
    L.push('  aerCfg = defaultAerationConfig();');
    if (r.usesInlet) {
      L.push('  aerCfg.fanHeatC = 0.0f;   /* the plenum sensor already reads the air after the fan has heated it */');
    }
    if (r.complete && !r.headKnown) {
      L.push('  /* No headspace channel in this project, so the humidity test uses the fixed ceiling.');
      L.push('     Lower maxInletRhPct if the grain is drier than the ceiling assumes. */');
    }
    L.push('');
    b.doutc.forEach(function (e) {
      L.push('  pinMode(PIN_OUT_' + e.tag + ', OUTPUT);');
      L.push('  digitalWrite(PIN_OUT_' + e.tag + ', LOW);        /* every output starts off: ' + e.label + ' */');
    });
    b.dinc.forEach(function (e) { L.push('  pinMode(PIN_DIN_' + e.tag + ', INPUT_PULLUP);'); });
    b.ow.forEach(function (e) {
      L.push('  ds_' + e.tag + '.begin();');
      L.push('  ds_' + e.tag + '.setResolution(12);');
      L.push('  ow_' + e.tag + '_found = ds_' + e.tag + '.getDeviceCount();');
      L.push('  Serial.print(F("# 1-Wire ' + e.tag + ': expected ' + e.n + ', found ")); Serial.println(ow_' + e.tag + '_found);');
    });
    b.sht.forEach(function (e) {
      if (e.mux !== undefined) L.push('  muxSelect(' + e.mux + ');');
      L.push('  sht_' + e.tag + '_ok = sht_' + e.tag + '.begin(' + e.addr + ');');
      L.push('  if (!sht_' + e.tag + '_ok) Serial.println(F("# SHT31 ' + e.tag + ' did not answer at ' + e.addr + '"));');
    });
    b.hxc.forEach(function (e) {
      L.push('  hx_' + e.tag + '.begin(PIN_HX_DT_' + e.tag + ', PIN_HX_SCK_' + e.tag + ');');
      L.push('  /* Scale and tare are set at commissioning against known masses, not guessed here. */');
    });
    L.push('  printHeader();');
    L.push('}');
    L.push('');
    L.push('void loop() {');
    L.push('  unsigned long t0 = millis();');
    L.push('  digitalWrite(PIN_LED, HIGH);');
    L.push('  sampleNo++;');
    L.push('');
    /* read block */
    b.ow.forEach(function (e) { L.push('  ds_' + e.tag + '.requestTemperatures();'); });
    b.sht.forEach(function (e) {
      L.push('  Reading ' + e.tag + '_t = missing(), ' + e.tag + '_rh = missing();');
      if (e.mux !== undefined) L.push('  muxSelect(' + e.mux + ');');
      L.push('  if (sht_' + e.tag + '_ok) {');
      L.push('    float tt = sht_' + e.tag + '.readTemperature();');
      L.push('    float hh = sht_' + e.tag + '.readHumidity();');
      L.push('    if (!isnan(tt)) ' + e.tag + '_t = plausible(value(tt), -40.0f, 90.0f);');
      L.push('    if (!isnan(hh)) ' + e.tag + '_rh = plausible(value(hh), 0.0f, 100.0f);');
      L.push('  }');
    });
    b.ow.forEach(function (e) {
      L.push('  Reading ' + e.tag + '_v[' + e.n + '];');
      L.push('  for (int i = 0; i < ' + e.n + '; i++) ' + e.tag + '_v[i] = (i < ow_' + e.tag + '_found) ? readOw(ds_' + e.tag + ', i) : missing();');
    });
    b.anc.forEach(function (e) {
      L.push('  Reading ' + e.tag + '_raw = readAdcVolts(PIN_AN_' + e.tag + ');');
      if (e.kind === 'o2') {
        L.push('  /* Oxygen cell: a linear conversion with a span set at commissioning in fresh air (20.9 %).');
        L.push('     The span here is a placeholder and must be replaced at calibration: an uncalibrated');
        L.push('     electrochemical cell is not a measurement, and the cell also ages and expires. */');
        L.push('  Reading ' + e.tag + ' = ' + e.tag + '_raw.ok ? plausible(value(' + e.tag + '_raw.v * (20.9f / 1.0f)), 0.0f, 25.0f) : missing();');
      } else if (e.kind === 'an:moisture') {
        L.push('  /* Capacitive moisture probe: the conversion is a per-grain calibration curve established');
        L.push('     against an oven reference. Until that curve is measured for your grain, this channel is');
        L.push('     a trend indicator, and it is logged as volts raw with the processed value left NA. */');
        L.push('  Reading ' + e.tag + ' = missing();');
      } else if (e.kind === 'dp') {
        L.push('  /* Differential pressure: 0–500 Pa over 0.5–4.5 V, divided to the ADC range. The divider');
        L.push('     ratio is 10k/10k, so the volts measured are half the sensor output. */');
        L.push('  Reading ' + e.tag + ' = ' + e.tag + '_raw.ok ? plausible(value((' + e.tag + '_raw.v * 2.0f - 0.5f) * (500.0f / 4.0f)), -50.0f, 600.0f) : missing();');
      } else {
        L.push('  Reading ' + e.tag + ' = ' + e.tag + '_raw;');
      }
    });
    if (b.ndir.length) {
      b.ndir.forEach(function (e) {
        L.push('  static Reading ' + e.tag + '_last = missing();');
        L.push('  if (sampleNo % CO2_EVERY == 1) ' + e.tag + '_last = readCo2();');
        L.push('  Reading ' + e.tag + ' = ' + e.tag + '_last;');
      });
    }
    b.hxc.forEach(function (e) {
      L.push('  static Reading ' + e.tag + '_last = missing();');
      L.push('  if (sampleNo % MASS_EVERY == 1) ' + e.tag + '_last = readMass(hx_' + e.tag + ');');
      L.push('  Reading ' + e.tag + ' = ' + e.tag + '_last;');
    });
    b.dinc.forEach(function (e) {
      L.push('  /* Debounce: two agreeing reads 20 ms apart, which is enough for a lid switch. */');
      L.push('  int ' + e.tag + '_a = digitalRead(PIN_DIN_' + e.tag + '); delay(20);');
      L.push('  int ' + e.tag + '_b = digitalRead(PIN_DIN_' + e.tag + ');');
      L.push('  Reading ' + e.tag + ' = (' + e.tag + '_a == ' + e.tag + '_b) ? value((float)(' + e.tag + '_a == LOW ? 1 : 0)) : missing();');
    });
    L.push('');
    L.push('  /* ---- decide ---- */');
    if (r.complete) {
      L.push('  float gmean_v[' + r.grain.n + '];');
      L.push('  bool gmean_ok[' + r.grain.n + '];');
      L.push('  for (int i = 0; i < ' + r.grain.n + '; i++) { gmean_v[i] = ' + r.grain.tag + '_v[i].v; gmean_ok[i] = ' + r.grain.tag + '_v[i].ok; }');
      L.push('  int gok = countOk(gmean_ok, ' + r.grain.n + ');');
      L.push('  Reading grainT = gok ? value(mean(gmean_v, gmean_ok, ' + r.grain.n + ')) : missing();');
      if (r.usesInlet) {
        L.push('  /* This project measures the air in the plenum, after the fan, so the decision uses the air');
        L.push('     that actually enters the grain and fanHeatC is set to zero rather than estimated. */');
      }
      L.push('  AerationResult aer = aerationDecide(' + r.air.tag + '_t, ' + r.air.tag + '_rh, grainT, ' +
        (r.headKnown ? r.head.tag + '_rh' : 'missing()') + ', fanRunMinutes, aerCfg);');
    } else {
      L.push('  /* This project does not have ' + r.missing.join(' and ') + ', so no aeration decision is');
      L.push('     made here. The core is still included, because the humidity conversion and the');
      L.push('     plausibility checks are used above, and because a project that gains those channels');
      L.push('     gains the decision without a rewrite. */');
      L.push('  AerationResult aer;');
      L.push('  aer.run = false;');
      L.push('  aer.reason = AER_NO_DATA;');
      L.push('  aer.rhAtGrain = -1.0f;');
    }
    if (b.doutc.length) {
      var fan = b.doutc.filter(function (e) { return /fan/i.test(e.label); })[0];
      if (fan && r.complete) {
        L.push('  digitalWrite(PIN_OUT_' + fan.tag + ', aer.run ? HIGH : LOW);');
        L.push('  if (aer.run) fanRunMinutes += (float)SAMPLE_MS / 60000.0f; else fanRunMinutes = 0.0f;');
      } else if (fan) {
        L.push('  /* The fan output stays off in firmware: without the channels the decision needs, a');
        L.push('     controller that runs a fan is a controller guessing. It is switched by hand. */');
        L.push('  digitalWrite(PIN_OUT_' + fan.tag + ', LOW);');
      }
      b.doutc.filter(function (e) { return /alarm|beacon/i.test(e.label); }).forEach(function (e) {
        if (r.complete) {
          L.push('  bool spot = false;');
          L.push('  for (int i = 0; i < ' + r.grain.n + '; i++) {');
          L.push('    if (gmean_ok[i] && grainT.ok && hotSpot(gmean_v[i], grainT.v, 3.0f)) spot = true;');
          L.push('  }');
          L.push('  bool sensorFault = (gok < ' + r.grain.n + ');');
          L.push('  digitalWrite(PIN_OUT_' + e.tag + ', (spot || sensorFault) ? HIGH : LOW);');
        } else {
          L.push('  digitalWrite(PIN_OUT_' + e.tag + ', LOW);   /* no trend data in this project */');
        }
      });
    }
    L.push('');
    L.push('  /* ---- report: one CSV line, in the order of the header ---- */');
    L.push('  Serial.print(t0);');
    b.map.forEach(function (e) {
      if (e.out) { L.push('  Serial.print(","); Serial.print(digitalRead(PIN_OUT_' + e.tag + ') == HIGH ? 1 : 0);'); return; }
      if (e.kind === 'sht') {
        L.push('  Serial.print(","); emit(' + e.tag + '_t, 2);');
        L.push('  Serial.print(","); emit(' + e.tag + '_rh, 1);');
        return;
      }
      if (e.kind === 'ds18b20') {
        L.push('  for (int i = 0; i < ' + e.n + '; i++) { Serial.print(","); emit(' + e.tag + '_v[i], 2); }');
        return;
      }
      if (e.kind === 'ndir') { L.push('  Serial.print(","); emit(' + e.tag + ', 0);'); return; }
      if (e.kind === 'o2') { L.push('  Serial.print(","); emit(' + e.tag + ', 2);'); return; }
      if (e.kind === 'dp') { L.push('  Serial.print(","); emit(' + e.tag + ', 1);'); return; }
      if (e.kind === 'an:moisture') { L.push('  Serial.print(","); emit(' + e.tag + ', 2);'); return; }
      if (e.kind === 'an') { L.push('  Serial.print(","); emit(' + e.tag + ', 4);'); return; }
      if (e.kind === 'hx') { L.push('  Serial.print(","); emit(' + e.tag + ', 1);'); return; }
      if (e.kind === 'din') { L.push('  Serial.print(","); emit(' + e.tag + ', 0);'); return; }
    });
    L.push('  Serial.print(",");');
    L.push('  if (aer.rhAtGrain >= 0.0f) Serial.print(aer.rhAtGrain, 1); else Serial.print("NA");');
    L.push('  Serial.print(",");');
    L.push('  Serial.print(aer.run ? 1 : 0);');
    L.push('  Serial.println();');
    L.push('');
    L.push('  digitalWrite(PIN_LED, LOW);');
    L.push('  unsigned long spent = millis() - t0;');
    L.push('  if (spent < SAMPLE_MS) delay(SAMPLE_MS - spent);');
    L.push('}');
    return { src: L.join('\n'), cols: cols, roles: r, owTotal: owTotal };
  }

  function platformio(p, b) {
    var L = [];
    L.push('; ' + p.id + ' — ' + p.name);
    L.push('; PlatformIO project file, generated by AgroRobot Academy ' + VERSION + '.');
    L.push('; The esp32dev environment below has NOT been built on the machine that generated this:');
    L.push('; it has no Xtensa toolchain. The core_avr environment at the bottom WAS built here: that is');
    L.push('; the whole of the compiler evidence behind these files. The core_native environment needs a');
    L.push('; host compiler, which the build machine does not have, so the test program was compiled but');
    L.push('; never executed as C++. The same arithmetic is executed in Python and in the site tests.');
    L.push('');
    L.push('[platformio]');
    L.push('default_envs = esp32dev');
    L.push('');
    L.push('[env:esp32dev]');
    L.push('platform = espressif32');
    L.push('board = esp32dev');
    L.push('framework = arduino');
    L.push('monitor_speed = 115200');
    L.push('build_flags = -Wall -Wextra');
    var libs = [];
    if (b.ow.length) { libs.push('paulstoffregen/OneWire'); libs.push('milesburton/DallasTemperature'); }
    if (b.sht.length) libs.push('adafruit/Adafruit SHT31 Library');
    if (b.hxc.length) libs.push('bogde/HX711');
    if (libs.length) {
      L.push('lib_deps =');
      libs.forEach(function (l) { L.push('  ' + l); });
    }
    L.push('');
    L.push('; The core on its own, for a host compiler: this is how you run core_test.cpp, if you have one.');
    L.push('[env:core_native]');
    L.push('platform = native');
    L.push('build_flags = -Wall -Wextra -std=c++11');
    L.push('build_src_filter = +<gsa_core.h> +<core_test.cpp>');
    L.push('');
    L.push('; The core compiled for AVR: a type and syntax check on a toolchain this academy has.');
    L.push('[env:core_avr]');
    L.push('platform = atmelavr');
    L.push('board = uno');
    L.push('build_flags = -Wall -Wextra');
    L.push('build_src_filter = +<gsa_core.h> +<core_test.cpp>');
    return L.join('\n');
  }

  /* ---------------------------------------------------------------- Raspberry Pi service */
  function piCode(p, b) {
    var cols = columns(p, b), r = roles(p, b), L = [];
    var chanMeta = [];
    b.map.forEach(function (e) {
      if (e.out) { chanMeta.push([e.tag + '_state', e.label, 'state', 'output']); return; }
      if (e.kind === 'sht') {
        chanMeta.push([e.tag + '_t_C', e.label + ' — temperature', 'degC', 'sht31']);
        chanMeta.push([e.tag + '_rh_pct', e.label + ' — relative humidity', '%RH', 'sht31']);
        return;
      }
      if (e.kind === 'ds18b20') {
        for (var i = 0; i < e.n; i++) chanMeta.push([e.tag + '_' + (i + 1) + '_t_C', e.label + ' — device ' + (i + 1), 'degC', 'ds18b20']);
        return;
      }
      if (e.kind === 'ndir') { chanMeta.push([e.tag + '_co2_ppm', e.label, 'ppm', 'ndir']); return; }
      if (e.kind === 'o2') { chanMeta.push([e.tag + '_o2_pct', e.label, '%', 'electrochemical']); return; }
      if (e.kind === 'dp') { chanMeta.push([e.tag + '_dp_Pa', e.label, 'Pa', 'pressure']); return; }
      if (e.kind === 'an:moisture') { chanMeta.push([e.tag + '_m_pct', e.label, '% wb', 'capacitive probe']); return; }
      if (e.kind === 'an') { chanMeta.push([e.tag + '_v', e.label, 'V', 'analog']); return; }
      if (e.kind === 'hx') { chanMeta.push([e.tag + '_kg', e.label, 'kg', 'load cell']); return; }
      if (e.kind === 'din') { chanMeta.push([e.tag + '_state', e.label, 'state', 'contact']); return; }
    });
    chanMeta.push(['rh_at_grain_pct', 'Ambient humidity referred to grain temperature', '%RH', 'derived']);
    chanMeta.push(['aerate', 'Aeration decision as the node made it', 'state', 'derived']);

    L.push('#!/usr/bin/env python3');
    L.push('"""' + p.id + ' — ' + p.name);
    L.push('');
    L.push('Raspberry Pi logging service for the GrainStorage Academy.');
    L.push('Generated by AgroRobot Academy GrainStorage generator ' + VERSION + ', revision ' + REV + '.');
    L.push('');
    L.push('It reads the CSV lines the ESP32 node prints, and writes ONE ROW PER READING into SQLite,');
    L.push('carrying the raw value as it arrived, the processed value, the unit, the calibration version');
    L.push('and a quality flag. That shape is deliberate and it is the part you cannot change later:');
    L.push('a database holding only processed values cannot be reprocessed when you discover the');
    L.push('calibration was wrong, and you will discover that.');
    L.push('');
    L.push('Modes:');
    L.push('  --serial PORT     read from the node over USB serial (needs pyserial)');
    L.push('  --replay FILE     read lines from a file instead, for testing with no hardware attached');
    L.push('  --selftest        run the built-in checks on the parsing and the control arithmetic');
    L.push('');
    L.push('The control arithmetic below is a second implementation of gsa_core.h. Two implementations');
    L.push('that agree are evidence; one implementation is a hope. The site calculators are a third.');
    L.push('"""');
    L.push('');
    L.push('import argparse');
    L.push('import math');
    L.push('import os');
    L.push('import sqlite3');
    L.push('import sys');
    L.push('import time');
    L.push('from datetime import datetime, timezone');
    L.push('');
    L.push('PROJECT = "' + p.id + '"');
    L.push('PROJECT_NAME = "' + p.name.replace(/"/g, '') + '"');
    L.push('CAL_VERSION = "' + p.slug + '-cal-0.1.0"');
    L.push('GENERATOR = "AgroRobot Academy GrainStorage ' + VERSION + '"');
    L.push('DB_DEFAULT = os.path.expanduser("~/grainstorage/' + p.slug + '.sqlite3")');
    L.push('');
    L.push('COLUMNS = [');
    cols.forEach(function (c) { L.push('    "' + c + '",'); });
    L.push(']');
    L.push('');
    L.push('# channel name -> (description, unit, sensor kind)');
    L.push('CHANNELS = {');
    chanMeta.forEach(function (m) {
      L.push('    "' + m[0] + '": ("' + m[1].replace(/"/g, '') + '", "' + m[2] + '", "' + m[3] + '"),');
    });
    L.push('}');
    L.push('');
    L.push('SCHEMA = """');
    L.push('CREATE TABLE IF NOT EXISTS channels (');
    L.push('    name TEXT PRIMARY KEY,');
    L.push('    description TEXT NOT NULL,');
    L.push('    unit TEXT NOT NULL,');
    L.push('    sensor_kind TEXT NOT NULL');
    L.push(');');
    L.push('');
    L.push('CREATE TABLE IF NOT EXISTS readings (');
    L.push('    id INTEGER PRIMARY KEY AUTOINCREMENT,');
    L.push('    recorded_at TEXT NOT NULL,          -- ISO 8601, UTC, from the Pi clock');
    L.push('    node_ms INTEGER,                    -- the node millis() value, which survives a Pi clock change');
    L.push('    project TEXT NOT NULL,');
    L.push('    channel TEXT NOT NULL REFERENCES channels(name),');
    L.push('    raw_value TEXT,                     -- exactly what arrived, including the string NA');
    L.push('    processed_value REAL,               -- NULL when the reading is missing or not convertible');
    L.push('    unit TEXT NOT NULL,');
    L.push('    calibration_version TEXT NOT NULL,');
    L.push('    quality_status TEXT NOT NULL        -- ok | missing | out_of_range | stale | suspect');
    L.push(');');
    L.push('');
    L.push('CREATE INDEX IF NOT EXISTS idx_readings_channel_time ON readings(channel, recorded_at);');
    L.push('');
    L.push('CREATE TABLE IF NOT EXISTS events (');
    L.push('    id INTEGER PRIMARY KEY AUTOINCREMENT,');
    L.push('    recorded_at TEXT NOT NULL,');
    L.push('    project TEXT NOT NULL,');
    L.push('    kind TEXT NOT NULL,                 -- start | stop | parse_error | sensor_missing | alarm');
    L.push('    detail TEXT NOT NULL');
    L.push(');');
    L.push('');
    L.push('CREATE TABLE IF NOT EXISTS calibrations (');
    L.push('    id INTEGER PRIMARY KEY AUTOINCREMENT,');
    L.push('    channel TEXT NOT NULL REFERENCES channels(name),');
    L.push('    version TEXT NOT NULL,');
    L.push('    applied_at TEXT NOT NULL,');
    L.push('    method TEXT NOT NULL,');
    L.push('    offset_value REAL NOT NULL DEFAULT 0.0,');
    L.push('    scale_value REAL NOT NULL DEFAULT 1.0,');
    L.push('    note TEXT NOT NULL DEFAULT \'\'');
    L.push(');');
    L.push('"""');
    L.push('');
    L.push('# Plausible ranges per unit. A reading outside its range is recorded with its raw value and a');
    L.push('# quality flag, never silently dropped and never silently corrected.');
    L.push('RANGES = {');
    L.push('    "degC": (-40.0, 85.0),');
    L.push('    "%RH": (0.0, 100.0),');
    L.push('    "ppm": (300.0, 10000.0),');
    L.push('    "%": (0.0, 25.0),');
    L.push('    "Pa": (-50.0, 600.0),');
    L.push('    "% wb": (5.0, 40.0),');
    L.push('    "V": (0.0, 3.3),');
    L.push('    "kg": (-100.0, 20000.0),');
    L.push('    "state": (0.0, 1.0),');
    L.push('}');
    L.push('');
    L.push('');
    L.push('def now_iso():');
    L.push('    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- control arithmetic');
    L.push('# The same functions as gsa_core.h, in Python, so the two can be compared on the same inputs.');
    L.push('');
    L.push('def sat_vapour_pressure(t_c):');
    L.push('    """Saturation vapour pressure over water, hPa, Magnus form."""');
    L.push('    return 6.112 * math.exp(17.62 * t_c / (243.12 + t_c))');
    L.push('');
    L.push('');
    L.push('def vapour_pressure(t_c, rh_pct):');
    L.push('    return sat_vapour_pressure(t_c) * (rh_pct / 100.0)');
    L.push('');
    L.push('');
    L.push('def rh_at_temperature(t_src_c, rh_src_pct, t_dst_c):');
    L.push('    """What relative humidity this air has once it reaches t_dst_c."""');
    L.push('    es = sat_vapour_pressure(t_dst_c)');
    L.push('    if es <= 0.0:');
    L.push('        return 0.0');
    L.push('    rh = 100.0 * vapour_pressure(t_src_c, rh_src_pct) / es');
    L.push('    return max(0.0, min(100.0, rh))');
    L.push('');
    L.push('');
    L.push('def dew_point(t_c, rh_pct):');
    L.push('    if rh_pct <= 0.0:');
    L.push('        return float("-inf")');
    L.push('    g = math.log(rh_pct / 100.0) + (17.62 * t_c) / (243.12 + t_c)');
    L.push('    return (243.12 * g) / (17.62 - g)');
    L.push('');
    L.push('');
    L.push('AER_DEFAULTS = {');
    L.push('    "fan_heat_c": 1.0,');
    L.push('    "rh_margin_pct": 3.0,');
    L.push('    "t_margin_c": 2.0,');
    L.push('    "max_grain_c": 30.0,');
    L.push('    "min_run_min": 30.0,');
    L.push('    "max_inlet_rh_pct": 65.0,   # used only when there is no headspace channel to compare with');
    L.push('}');
    L.push('');
    L.push('');
    L.push('def aeration_decide(amb_t, amb_rh, grain_t, head_rh, run_minutes=0.0, cfg=None):');
    L.push('    """Returns (run, reason, rh_at_grain). None for any input means that channel is missing."""');
    L.push('    cfg = dict(AER_DEFAULTS) if cfg is None else cfg');
    L.push('    if amb_t is None or amb_rh is None or grain_t is None:');
    L.push('        return (False, "no data", None)');
    L.push('    inlet_t = amb_t + cfg["fan_heat_c"]');
    L.push('    rh_at_grain = rh_at_temperature(inlet_t, amb_rh, grain_t)');
    L.push('    if 0.0 < run_minutes < cfg["min_run_min"]:');
    L.push('        return (True, "minimum run time", rh_at_grain)');
    L.push('    if grain_t > cfg["max_grain_c"] and inlet_t < grain_t:');
    L.push('        return (True, "grain above maximum", rh_at_grain)');
    L.push('    # With a headspace channel, compare against the grain own equilibrium; without one, against a');
    L.push('    # fixed ceiling. The humidity test is never skipped.');
    L.push('    ceiling = (head_rh - cfg["rh_margin_pct"]) if head_rh is not None else cfg["max_inlet_rh_pct"]');
    L.push('    if rh_at_grain > ceiling:');
    L.push('        return (False, "air too humid for the grain", rh_at_grain)');
    L.push('    if inlet_t > grain_t - cfg["t_margin_c"]:');
    L.push('        return (False, "air not cool enough", rh_at_grain)');
    L.push('    return (True, "cooling", rh_at_grain)');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- parsing');
    L.push('');
    L.push('def classify(channel, text):');
    L.push('    """Turn one CSV field into (processed_value, quality_status), keeping the raw text intact."""');
    L.push('    meta = CHANNELS.get(channel)');
    L.push('    unit = meta[1] if meta else ""');
    L.push('    if text is None or text == "" or text == "NA":');
    L.push('        return (None, "missing")');
    L.push('    try:');
    L.push('        v = float(text)');
    L.push('    except ValueError:');
    L.push('        return (None, "suspect")');
    L.push('    lo, hi = RANGES.get(unit, (float("-inf"), float("inf")))');
    L.push('    if v < lo or v > hi:');
    L.push('        return (v, "out_of_range")');
    L.push('    return (v, "ok")');
    L.push('');
    L.push('');
    L.push('def parse_line(line):');
    L.push('    """Split one node line into a dict of channel -> raw text. Returns None for comments."""');
    L.push('    line = line.strip()');
    L.push('    if not line or line.startswith("#"):');
    L.push('        return None');
    L.push('    parts = line.split(",")');
    L.push('    if len(parts) != len(COLUMNS):');
    L.push('        raise ValueError("expected %d fields, got %d" % (len(COLUMNS), len(parts)))');
    L.push('    if parts[0] == COLUMNS[0]:');
    L.push('        return None   # the header line repeated after a node restart');
    L.push('    return dict(zip(COLUMNS, parts))');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- database');
    L.push('');
    L.push('def open_db(path):');
    L.push('    directory = os.path.dirname(os.path.abspath(path))');
    L.push('    if directory and not os.path.isdir(directory):');
    L.push('        os.makedirs(directory)');
    L.push('    conn = sqlite3.connect(path)');
    L.push('    conn.executescript(SCHEMA)');
    L.push('    for name, meta in CHANNELS.items():');
    L.push('        conn.execute(');
    L.push('            "INSERT OR REPLACE INTO channels (name, description, unit, sensor_kind) VALUES (?, ?, ?, ?)",');
    L.push('            (name, meta[0], meta[1], meta[2]),');
    L.push('        )');
    L.push('    conn.commit()');
    L.push('    return conn');
    L.push('');
    L.push('');
    L.push('def log_event(conn, kind, detail):');
    L.push('    conn.execute(');
    L.push('        "INSERT INTO events (recorded_at, project, kind, detail) VALUES (?, ?, ?, ?)",');
    L.push('        (now_iso(), PROJECT, kind, detail),');
    L.push('    )');
    L.push('    conn.commit()');
    L.push('');
    L.push('');
    L.push('def store(conn, fields):');
    L.push('    """One row per reading. Written in a single transaction so a sample is all or nothing."""');
    L.push('    stamp = now_iso()');
    L.push('    try:');
    L.push('        node_ms = int(float(fields.get("t_ms", "0")))');
    L.push('    except ValueError:');
    L.push('        node_ms = None');
    L.push('    rows = []');
    L.push('    for channel in COLUMNS:');
    L.push('        if channel == "t_ms":');
    L.push('            continue');
    L.push('        raw = fields.get(channel)');
    L.push('        processed, quality = classify(channel, raw)');
    L.push('        meta = CHANNELS.get(channel, ("", "", ""))');
    L.push('        rows.append((stamp, node_ms, PROJECT, channel, raw, processed, meta[1], CAL_VERSION, quality))');
    L.push('    conn.executemany(');
    L.push('        "INSERT INTO readings (recorded_at, node_ms, project, channel, raw_value,"');
    L.push('        " processed_value, unit, calibration_version, quality_status)"');
    L.push('        " VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",');
    L.push('        rows,');
    L.push('    )');
    L.push('    conn.commit()');
    L.push('    return len(rows)');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- runners');
    L.push('');
    L.push('def run_lines(conn, lines, verbose=False):');
    L.push('    samples = 0');
    L.push('    written = 0');
    L.push('    for line in lines:');
    L.push('        try:');
    L.push('            fields = parse_line(line)');
    L.push('        except ValueError as exc:');
    L.push('            log_event(conn, "parse_error", str(exc))');
    L.push('            continue');
    L.push('        if fields is None:');
    L.push('            continue');
    L.push('        written += store(conn, fields)');
    L.push('        samples += 1');
    L.push('        if verbose:');
    L.push('            missing = [c for c in COLUMNS if fields.get(c) == "NA"]');
    L.push('            print("sample %d: %d readings, %d missing" % (samples, len(COLUMNS) - 1, len(missing)))');
    L.push('    return samples, written');
    L.push('');
    L.push('');
    L.push('def run_serial(conn, port, baud=115200):');
    L.push('    try:');
    L.push('        import serial  # pyserial, installed by the install script');
    L.push('    except ImportError:');
    L.push('        print("pyserial is not installed: python3 -m pip install pyserial", file=sys.stderr)');
    L.push('        return 2');
    L.push('    log_event(conn, "start", "serial %s at %d" % (port, baud))');
    L.push('    with serial.Serial(port, baud, timeout=120) as ser:');
    L.push('        while True:');
    L.push('            raw = ser.readline()');
    L.push('            if not raw:');
    L.push('                log_event(conn, "sensor_missing", "no line from the node within the timeout")');
    L.push('                continue');
    L.push('            try:');
    L.push('                line = raw.decode("ascii", "replace")');
    L.push('            except Exception as exc:          # a cable fault can produce anything');
    L.push('                log_event(conn, "parse_error", "decode: %s" % exc)');
    L.push('                continue');
    L.push('            run_lines(conn, [line])');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('def run_replay(conn, path, verbose=True):');
    L.push('    log_event(conn, "start", "replay %s" % path)');
    L.push('    with open(path, "r") as handle:');
    L.push('        samples, written = run_lines(conn, handle, verbose=verbose)');
    L.push('    log_event(conn, "stop", "replay finished: %d samples" % samples)');
    L.push('    print("replayed %d samples, wrote %d readings" % (samples, written))');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- self test');
    L.push('');
    L.push('def selftest():');
    L.push('    """Checks the arithmetic and the parsing against values worked out by hand."""');
    L.push('    failures = []');
    L.push('');
    L.push('    def near(what, got, want, tol):');
    L.push('        if abs(got - want) > tol:');
    L.push('            failures.append("%s: got %r, expected %r" % (what, got, want))');
    L.push('');
    L.push('    def truth(what, got, want):');
    L.push('        if got != want:');
    L.push('            failures.append("%s: got %r, expected %r" % (what, got, want))');
    L.push('');
    L.push('    near("es(0 C)", sat_vapour_pressure(0.0), 6.112, 1e-6)');
    L.push('    near("rh 20->20", rh_at_temperature(20.0, 100.0, 20.0), 100.0, 1e-6)');
    L.push('    truth("warming dries air", rh_at_temperature(10.0, 90.0, 25.0) < 40.0, True)');
    L.push('    near("cooling clamps", rh_at_temperature(25.0, 90.0, 5.0), 100.0, 1e-6)');
    L.push('    near("dew point of saturated air", dew_point(15.0, 100.0), 15.0, 0.02)');
    L.push('');
    L.push('    run, reason, _ = aeration_decide(12.0, 55.0, 25.0, 65.0)');
    L.push('    truth("cool dry air runs", (run, reason), (True, "cooling"))');
    L.push('    # 12 C air at 98 percent RH is dry once it reaches 25 C grain: the fan should run.');
    L.push('    run, reason, _ = aeration_decide(12.0, 98.0, 25.0, 60.0)');
    L.push('    truth("cold saturated air is dry at grain temperature", (run, reason), (True, "cooling"))');
    L.push('    # Air that genuinely wets dry grain is warm and humid, not cold and saturated.');
    L.push('    run, reason, _ = aeration_decide(22.0, 95.0, 25.0, 60.0)');
    L.push('    truth("warm humid air refused", (run, reason), (False, "air too humid for the grain"))');
    L.push('    run, reason, _ = aeration_decide(None, 55.0, 25.0, 65.0)');
    L.push('    truth("missing channel blocks", (run, reason), (False, "no data"))');
    L.push('    run, reason, _ = aeration_decide(28.0, 90.0, 34.0, 70.0)');
    L.push('    truth("overheating grain cooled", (run, reason), (True, "grain above maximum"))');
    L.push('    run, reason, _ = aeration_decide(20.0, 95.0, 25.0, None)');
    L.push('    truth("no headspace still refuses humid air", (run, reason), (False, "air too humid for the grain"))');
    L.push('    run, reason, _ = aeration_decide(10.0, 60.0, 25.0, None)');
    L.push('    truth("no headspace allows dry air", (run, reason), (True, "cooling"))');
    L.push('');
    L.push('    truth("NA is missing", classify(COLUMNS[1], "NA"), (None, "missing"))');
    L.push('    truth("text is suspect", classify(COLUMNS[1], "fault"), (None, "suspect"))');
    L.push('');
    L.push('    good = ",".join(["1000"] + ["20.0"] * (len(COLUMNS) - 1))');
    L.push('    fields = parse_line(good)');
    L.push('    truth("a full line parses", fields is not None and len(fields), len(COLUMNS))');
    L.push('    truth("comments are skipped", parse_line("# header"), None)');
    L.push('    try:');
    L.push('        parse_line("1,2,3")');
    L.push('        failures.append("a short line should raise")');
    L.push('    except ValueError:');
    L.push('        pass');
    L.push('');
    L.push('    for line in failures:');
    L.push('        print("FAIL " + line)');
    L.push('    print("%s selftest: %d check failures" % (PROJECT, len(failures)))');
    L.push('    return 1 if failures else 0');
    L.push('');
    L.push('');
    L.push('def main(argv=None):');
    L.push('    ap = argparse.ArgumentParser(description="%s logging service" % PROJECT)');
    L.push('    ap.add_argument("--serial", help="serial port of the node, for example /dev/ttyUSB0")');
    L.push('    ap.add_argument("--baud", type=int, default=115200)');
    L.push('    ap.add_argument("--replay", help="read node lines from a file instead of a port")');
    L.push('    ap.add_argument("--db", default=DB_DEFAULT)');
    L.push('    ap.add_argument("--selftest", action="store_true")');
    L.push('    args = ap.parse_args(argv)');
    L.push('');
    L.push('    if args.selftest:');
    L.push('        return selftest()');
    L.push('    if not args.serial and not args.replay:');
    L.push('        ap.error("give --serial, --replay or --selftest")');
    L.push('');
    L.push('    conn = open_db(args.db)');
    L.push('    try:');
    L.push('        if args.replay:');
    L.push('            return run_replay(conn, args.replay)');
    L.push('        return run_serial(conn, args.serial, args.baud)');
    L.push('    except KeyboardInterrupt:');
    L.push('        log_event(conn, "stop", "interrupted")');
    L.push('        return 0');
    L.push('    finally:');
    L.push('        conn.close()');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    sys.exit(main())');
    return L.join('\n');
  }

  function systemd(p) {
    var n = pyName(p);
    return ['[Unit]',
      'Description=' + p.id + ' ' + p.name + ' logging service',
      'Documentation=AgroRobot Academy, GrainStorage Academy project page',
      'After=multi-user.target',
      '',
      '[Service]',
      'Type=simple',
      'User=pi',
      'WorkingDirectory=/opt/grainstorage',
      'ExecStart=/usr/bin/python3 /opt/grainstorage/' + n + '_service.py --serial /dev/ttyUSB0 --db /var/lib/grainstorage/' + p.slug + '.sqlite3',
      'Restart=always',
      'RestartSec=10',
      '# A logger that dies quietly is worse than no logger: let systemd restart it and record why.',
      'StandardOutput=journal',
      'StandardError=journal',
      '',
      '[Install]',
      'WantedBy=multi-user.target'].join('\n');
  }

  function piInstall(p) {
    var n = pyName(p);
    return ['#!/bin/sh',
      '# ' + p.id + ' — install the logging service on a Raspberry Pi.',
      '# Generated by AgroRobot Academy GrainStorage generator ' + VERSION + '.',
      '# Run with: sudo sh install.sh',
      'set -e',
      '',
      'echo "Installing ' + p.id + ' logging service"',
      '',
      'apt-get update',
      'apt-get install -y python3 python3-pip sqlite3',
      'python3 -m pip install pyserial',
      '',
      'install -d /opt/grainstorage',
      'install -d /var/lib/grainstorage',
      'install -m 755 ' + n + '_service.py /opt/grainstorage/' + n + '_service.py',
      'install -m 644 grainstorage-' + p.slug + '.service /etc/systemd/system/grainstorage-' + p.slug + '.service',
      '',
      '# The node appears as a USB serial device. Give the service user access to it.',
      'usermod -a -G dialout pi',
      '',
      '# Prove the service runs before enabling it: a failing unit in a loop is hard to read.',
      'python3 /opt/grainstorage/' + n + '_service.py --selftest',
      '',
      'systemctl daemon-reload',
      'systemctl enable grainstorage-' + p.slug + '.service',
      'systemctl start grainstorage-' + p.slug + '.service',
      'systemctl --no-pager status grainstorage-' + p.slug + '.service || true',
      '',
      '# Nightly backup. A backup that has never been restored is not a backup: restore it once.',
      'cat > /etc/cron.daily/grainstorage-backup <<\'EOF\'',
      '#!/bin/sh',
      'set -e',
      'stamp=$(date +%Y%m%d)',
      'mkdir -p /var/backups/grainstorage',
      'sqlite3 /var/lib/grainstorage/' + p.slug + '.sqlite3 ".backup /var/backups/grainstorage/' + p.slug + '-$stamp.sqlite3"',
      'find /var/backups/grainstorage -name "' + p.slug + '-*.sqlite3" -mtime +30 -delete',
      'EOF',
      'chmod 755 /etc/cron.daily/grainstorage-backup',
      '',
      'echo "Done. Logs: journalctl -u grainstorage-' + p.slug + ' -f"'].join('\n');
  }

  /* ---------------------------------------------------------------- tables */
  function wiring(p, b) {
    var rows = [];
    b.map.forEach(function (e) {
      if (e.out) {
        rows.push([e.tag, e.label, 'ESP32 GPIO ' + e.pin, 'Opto-isolator input, relay coil, contactor coil',
          'The node switches a coil. The load is on the contactor, and the contactor is wired by an electrician.']);
        return;
      }
      if (e.kind === 'sht') {
        rows.push([e.tag, e.label, e.at, '4-core shielded: SDA, SCL, 3V3, GND, shield to the controller star point',
          'I²C over a field cable is beyond what the bus was designed for. Keep it short, shielded and slow.']);
        return;
      }
      if (e.kind === 'ds18b20') {
        rows.push([e.tag, e.label + ' (' + e.n + ' devices)', e.at, '3-core shielded: data, 3V3, GND, with one 4.7 kΩ pull-up at the controller',
          'Record each ROM address against its depth before the string goes into the grain.']);
        return;
      }
      if (e.kind === 'ndir') {
        rows.push([e.tag, e.label, e.at, '4-core: RX, TX, 5V, GND, plus a 6 mm sample tube with a dust filter',
          'The sensor stays outside the grain. Only the gas sample goes in.']);
        return;
      }
      if (e.kind === 'hx') {
        rows.push([e.tag, e.label, e.at, 'Load cell 4-wire plus shield: E+, E−, A+, A−, shield',
          'Bridge inputs as a differential pair. Never extend a load cell cable with a terminal block in a damp place.']);
        return;
      }
      if (e.kind === 'din') {
        rows.push([e.tag, e.label, e.at, '2-core: contact and GND, pull-up at the controller', 'Volt-free contacts only. No field voltage into a GPIO.']);
        return;
      }
      rows.push([e.tag, e.label, e.at, '3-core shielded: signal, supply, GND, divided to the 0–3.3 V ADC range',
        'Keep this cable away from any motor cable. A parallel run next to a fan feeder looks like a signal.']);
    });
    rows.push(['LED', 'Heartbeat indicator', 'GPIO ' + PINS.led, 'On-board LED and 330 Ω', 'A node that has stopped sampling stops blinking, which is the cheapest diagnostic there is.']);
    rows.push(['PWR', 'Instrument supply', 'Terminal J1', '+5 V, +3V3, GND, shield bar', 'Instrument power is separate from the motor circuit. They share only the earth.']);
    return rows;
  }

  function pinTable(p, b) {
    var rows = [];
    rows.push(['GPIO ' + PINS.sda, 'I²C SDA', 'Shared', 'General purpose: safe for I²C']);
    rows.push(['GPIO ' + PINS.scl, 'I²C SCL', 'Shared', 'General purpose: safe for I²C']);
    b.map.forEach(function (e) {
      var note = '';
      if (PINS.inputOnly.indexOf(e.pin) !== -1) note = 'Input only: it can read, it cannot drive';
      else if (PINS.adc2.indexOf(e.pin) !== -1) note = 'On ADC2, which is unavailable while Wi-Fi is on, so this pin is used as a digital pin only';
      else note = 'General purpose';
      if (PINS.strapping.indexOf(e.pin) !== -1) note += '. Strapping pin: a load here at reset can stop the board booting';
      if (e.kind === 'sht') { rows.push([e.at, e.label, e.tag, 'On the shared I²C bus' + (e.mux !== undefined ? ', behind the multiplexer' : '')]); return; }
      if (e.kind === 'ndir') { rows.push(['GPIO ' + PINS.uartRx + ' / ' + PINS.uartTx, e.label, e.tag, 'UART' + PINS.uartNum + ', 9600 baud']); return; }
      if (e.kind === 'hx') { rows.push(['GPIO ' + e.dt + ' / ' + e.sck, e.label, e.tag, 'HX711 data and clock']); return; }
      rows.push(['GPIO ' + e.pin, e.label, e.tag, note]);
    });
    rows.push(['GPIO ' + PINS.led, 'Heartbeat LED', 'LED', 'Strapping pin, driven only after boot']);
    return rows;
  }

  function bom(p, b) {
    var rows = [];
    rows.push(['ESP32-DevKitC (ESP32-WROOM-32)', '1', 'Measurement and control node', 'Chosen for the number of channels and the UART the gas sensor needs']);
    b.ow.forEach(function (e) {
      rows.push(['DS18B20 waterproof probe, 3 m lead', String(e.n), e.label, 'One per measurement depth on this string']);
      rows.push(['4.7 kΩ resistor, metal film', '1', '1-Wire bus ' + e.bus + ' pull-up', 'One per bus at the controller, not one per sensor']);
    });
    if (b.sht.length) rows.push(['SHT31-DIS breakout with filter cap', String(b.sht.length), 'Temperature and humidity channels', 'Two fixed I²C addresses, which is why a third needs a multiplexer']);
    if (b.mux) rows.push(['TCA9548A I²C multiplexer', '1', 'More than two SHT31 sensors', 'The address limit, solved properly rather than by bit-banging a second bus']);
    if (b.ndir.length) rows.push(['NDIR CO₂ sensor, 0–10 000 ppm, UART', String(b.ndir.length), 'Early spoilage indicator', 'CO₂ rises before temperature does']);
    b.anc.forEach(function (e) {
      if (e.kind === 'o2') rows.push(['Electrochemical oxygen cell with amplifier, 0–25 %', '1', e.label, 'The direct proof that a hermetic seal is working — and a consumable with an expiry date']);
      else if (e.kind === 'dp') rows.push(['Differential pressure sensor, 0–500 Pa', '1', e.label, 'Plenum static pressure, which is how a blinding floor shows up']);
      else if (e.kind === 'an:moisture') rows.push(['Capacitive grain moisture probe with analog output', '1', e.label, 'Trend until calibrated against an oven reference for your grain']);
      else rows.push(['Analog transducer for ' + e.label, '1', e.label, 'Conditioned to the 0–3.3 V ADC1 range']);
      rows.push(['10 kΩ resistors and a 100 nF capacitor', '1 set', 'Divider and filter for ' + e.tag, 'Divides the sensor output into the ADC range and filters it']);
    });
    b.hxc.forEach(function (e) {
      rows.push(['Shear beam load cell, 2 t, IP67, with mounting kit', '4', e.label, 'One per leg: four cells summed give bin mass']);
      rows.push(['HX711 24-bit amplifier board', '1', 'Load cell conditioning', 'Averaged over several conversions, sampled slowly']);
    });
    if (b.dinc.length) rows.push(['Volt-free contacts and 10 kΩ pull-ups', String(b.dinc.length), 'Digital inputs', 'Lid switches, interlocks and fan run feedback']);
    if (b.doutc.length) {
      rows.push(['Opto-isolated relay module, ' + b.doutc.length + '-channel, 3.3 V logic', '1', 'Control outputs', 'Drives contactor coils only']);
      rows.push(['Contactor with thermal overload, sized to the motor', String(b.doutc.filter(function (e) { return /fan/i.test(e.label); }).length || 1), 'Fan switching', 'Set the overload to the motor nameplate, by an electrician']);
    }
    rows.push(['IP65 enclosure, 300 × 300 × 150 mm, with gland plate', '1', 'Controller housing', 'Dust and water matter here, and grain dust is explosible']);
    rows.push(['Cable glands, M16 and M20, IP68', String(Math.max(4, (p.ch || []).length + (p.out || []).length + 2)), 'Sealed cable entries', 'One per field cable, plus power, plus a blanked spare']);
    rows.push(['Shielded instrument cable, 4-core 0.5 mm², UV stable', '50 m', 'Field wiring', 'Shield landed at the controller end only']);
    rows.push(['DIN rail, terminals and ferrules', '1 set', 'Termination', 'Ferruled conductors, labelled at both ends']);
    rows.push(['DIN power supply, 24 V and a 5 V step-down', '1', 'Instrument power', 'Separate from the motor supply']);
    rows.push(['Type 2 surge protector and gas discharge tubes', '1 set', 'Surge protection', 'A metal store in an open field is a lightning target']);
    rows.push(['DS3231 real-time clock with battery', '1', 'Timestamps', 'An offline logger has no network time: the clock is not free']);
    rows.push(['Raspberry Pi with industrial SD card and hold-up supply', '1', 'Logging service and SQLite database', 'An SD card corrupted by a hard power cut is the usual way a Pi logger dies']);
    return rows;
  }

  /* ---------------------------------------------------------------- hashing */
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
      var s = w.slice(i * 16, i * 16 + 16), a = h[0], b2 = h[1], c = h[2], d = h[3], ee = h[4], f = h[5], g = h[6], hh = h[7];
      for (j = 0; j < 64; j++) {
        if (j >= 16) {
          var s0 = rotr(s[j - 15], 7) ^ rotr(s[j - 15], 18) ^ (s[j - 15] >>> 3);
          var s1 = rotr(s[j - 2], 17) ^ rotr(s[j - 2], 19) ^ (s[j - 2] >>> 10);
          s[j] = (s[j - 16] + s0 + s[j - 7] + s1) >>> 0;
        }
        var S1 = rotr(ee, 6) ^ rotr(ee, 11) ^ rotr(ee, 25), chv = (ee & f) ^ (~ee & g);
        var t1 = (hh + S1 + chv + K[j] + s[j]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), maj = (a & b2) ^ (a & c) ^ (b2 & c);
        var t2 = (S0 + maj) >>> 0;
        hh = g; g = f; f = ee; ee = (d + t1) >>> 0; d = c; c = b2; b2 = a; a = (t1 + t2) >>> 0;
      }
      h = [(h[0] + a) >>> 0, (h[1] + b2) >>> 0, (h[2] + c) >>> 0, (h[3] + d) >>> 0, (h[4] + ee) >>> 0, (h[5] + f) >>> 0, (h[6] + g) >>> 0, (h[7] + hh) >>> 0];
    }
    return h.map(function (x) { return ('00000000' + x.toString(16)).slice(-8); }).join('');
  }

  /* ---------------------------------------------------------------- assembly */
  function build(item) {
    var p = typeof item === 'string' ? G.project(item) : item;
    if (!p) return null;
    var b = board(p), fc = freecad(p, b), nl = netlist(p, b), co = core(p, b), fw = firmware(p, b);
    return {
      project: p, prefix: p.id, version: VERSION, revision: REV, board: b,
      architecture: architecture(p, b),
      roles: co.roles,
      cad: { parts: cadParts(p), macro: fc.src, params: fc.params, file: p.id + '-MEC-000-enclosure.FCMacro' },
      pcb: { netlist: nl.src, comps: nl.comps, nets: nl.nets, rules: pcbRules(p, b), wiring: wiring(p, b), pins: pinTable(p, b), file: p.id + '-ELE-001.net' },
      sim: { spice: spice(p, b), steps: simSteps(p, b), file: p.id + '-SIM-001.cir' },
      core: { src: co.src, test: coreTest(p, b), file: 'src/gsa_core.h', testFile: 'src/core_test.cpp' },
      fw: { src: fw.src, cols: fw.cols, ini: platformio(p, b), file: 'src/main.cpp' },
      pi: { src: piCode(p, b), unit: systemd(p), install: piInstall(p), file: pyName(p) + '_service.py' },
      bom: bom(p, b)
    };
  }

  function files(c) {
    return [[c.prefix + '-MEC-000-enclosure.FCMacro', c.cad.macro, 'FreeCAD parametric enclosure macro'],
      [c.prefix + '-ELE-001.net', c.pcb.netlist, 'KiCad netlist (schematic connectivity)'],
      [c.prefix + '-SIM-001.cir', c.sim.spice, 'ngspice netlist: 1-Wire bus front end'],
      ['src/gsa_core.h', c.core.src, 'Portable control core (compiled and type-checked)'],
      ['src/core_test.cpp', c.core.test, 'Control core test program (compiled for AVR, not executed: no host compiler here)'],
      ['src/main.cpp', c.fw.src, 'ESP32 firmware (NOT compiled: no Xtensa toolchain on the build machine)'],
      ['platformio.ini', c.fw.ini, 'PlatformIO project file'],
      [c.pi.file, c.pi.src, 'Raspberry Pi logging service (syntax-checked and run in replay mode)'],
      ['grainstorage-' + c.project.slug + '.service', c.pi.unit, 'systemd unit'],
      ['install.sh', c.pi.install, 'Installation script']];
  }

  AR.gsaEng = { build: build, files: files, sha256: sha256, columns: columns, board: board, roles: roles,
    version: VERSION, revision: REV, pins: PINS, shtAddr: SHT_ADDR, muxAddr: MUX_ADDR };
})();
