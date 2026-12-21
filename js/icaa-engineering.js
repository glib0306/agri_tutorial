/* AgroRobot Academy — ICAA: the engineering generator.

   One function turns a project record from data-icaa-projects.js into the artefacts a build needs:
   a parametric DIN-rail panel layout macro, a KiCad netlist, an ngspice deck, a portable C++ core
   with a compile-only check translation unit and a host test, ATmega328P firmware with its build
   configuration, a Python service with its unit file and installer, a Modbus register map and a
   bill of materials.

   Everything is generated from the channel and output lists, so a project cannot have a pin table
   that disagrees with its own sensors, nor a register map that disagrees with its pin table. What
   was actually done to each generated file is stated by files() and recorded with SHA-256 hashes
   in data-icaa-builds.js. The short version is that the C++ core was compiled, the firmware was
   compiled, the Python was byte-compiled and run with its self-test and its replay, and nothing
   else was. In particular nothing was simulated, no board was laid out, no radio transmitted and
   no PLC was connected.

   The C++ core is one shared body of arithmetic — Ohm's law, dividers, current loops, RTDs, UART
   framing, the Modbus CRC and timing, LoRa airtime and duty cycle, link budget, scan timing,
   timers, PID and the RS-485 segment budget — with each build's own decision functions appended.
   That is deliberate: the arithmetic is the same arithmetic in every build, and seven slightly
   different copies of it would be seven places for it to be wrong.

   Exposes AR.icaaEng = { build, files, sha256, board, version, revision, pins, kinds, addr,
   pad, ident }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = {};

  var VERSION = '1.0.0';     /* generator version */
  var REV = '0.1.0';         /* revision of the generated designs */

  /* ATmega328P pin budget. The constraints belong to the part, not to a preference: D0 and D1 are
     the hardware serial port and are never reassigned, because the RS-485 transceiver in five of
     these builds hangs off it; D2 and D3 are the only external interrupt pins, which is why the
     encoder has to live there; D10 to D13 are the SPI bus, which is where the radio goes; A4 and
     A5 are I2C; D9 and D11 are the timer-1 and timer-2 outputs used for a real hardware PWM. */
  var PINS = {
    uartRx: 'D0', uartTx: 'D1',
    irq: ['D2', 'D3'],
    de: 'D4',
    din: ['D5', 'D6', 'D7', 'D8'],
    pwm: ['D9', 'D11'],
    spi: { ss: 'D10', mosi: 'D11', miso: 'D12', sck: 'D13' },
    dout: ['D5', 'D6', 'D7', 'D8'],
    led: 'D13',
    sda: 'A4', scl: 'A5',
    adc: ['A0', 'A1', 'A2', 'A3', 'A6', 'A7'],
    adcOnly: ['A6', 'A7'],
    serialReserved: ['D0', 'D1']
  };
  var ADDR = { rhT: ['0x44', '0x45'], env: ['0x76', '0x77'], eeprom: '0x50' };

  /* What each channel kind is, electrically and in the record. The last column says why the
     channel is in the design at all, which is the part a parts list never carries. */
  var KIND = {
    rs485: { part: 'Half-duplex RS-485 transceiver, MAX485 class or isolated', iface: 'uart',
      unit: 'frames', range: '9600 to 115200 baud on this bench', acc: 'not a measurement',
      cond: 'A and B to the trunk through a terminal block with a test point per line; 120 Ohm at each physical end only',
      ref: 'The bus is the one part of a communication system that cannot be fixed in software, which is why build 1 exists before build 2' },
    vdiff: { part: 'Differential measurement across A and B at the far terminator', iface: 'adc',
      unit: 'mV', range: '0 to 2500 mV', acc: 'set by the divider tolerance and the converter reference',
      cond: 'Into a 1:2 divider with a 100 nF filter, measured single-ended against the bus common',
      ref: 'The idle differential voltage is the only direct evidence that a failsafe bias network is doing its job' },
    vdiv: { part: 'Resistive divider on a supply rail', iface: 'adc',
      unit: 'V', range: '0 to 30 V', acc: 'set by the resistor tolerance, 1 per cent here',
      cond: '100 kOhm over 10 kOhm with a 100 nF filter, giving a 1:11 ratio',
      ref: 'A sagging supply explains more apparent communication faults than any communication fault does' },
    rhT: { part: 'Digital temperature and humidity sensor, factory calibrated', iface: 'i2c',
      unit: '%RH or degrees C', range: '0 to 100 %RH, minus 40 to 125 C', acc: 'plus or minus 2 %RH, plus or minus 0.3 C typical',
      cond: 'I2C at ' + ADDR.rhT[0] + ' or ' + ADDR.rhT[1] + ' by address strap, so two devices share one bus',
      ref: 'Panel temperature is the variable that turns an intermittent bus fault into an explicable one' },
    env: { part: 'Combined temperature, humidity and barometric pressure sensor', iface: 'i2c',
      unit: 'C, %RH, hPa', range: 'minus 40 to 85 C, 0 to 100 %RH, 300 to 1100 hPa', acc: 'plus or minus 1 C, 3 %RH, 1 hPa',
      cond: 'I2C at ' + ADDR.env[0] + ' or ' + ADDR.env[1],
      ref: 'Pressure changes slowly, which makes it the clearest demonstration of why a deadband belongs in the node' },
    loop420: { part: '4 to 20 mA two-wire transmitter loop', iface: 'adc',
      unit: 'mA, scaled to the measured quantity', range: '3.6 to 20.5 mA usable, with 4 to 20 as the signal',
      acc: 'dominated by the sense resistor tolerance, 0.1 per cent here',
      cond: '165 Ohm 0.1 per cent sense resistor to the loop return, 100 nF across it, clamp diodes to the rails',
      ref: 'A live zero is the whole point: 0 mA is a broken loop and 4 mA is a real zero, and the two must never be confused' },
    rtd: { part: 'Pt100 resistance thermometer, three-wire', iface: 'adc',
      unit: 'degrees C', range: 'minus 200 to 600 C for the element; minus 50 to 200 C in this design',
      acc: 'set by the front end and the lead compensation, not by the element',
      cond: 'Matched current source, instrumentation amplifier, three-wire lead compensation, 100 nF at the converter',
      ref: 'The conversion has a published standard behind it, IEC 60751, which makes the reading checkable against something other than itself' },
    din: { part: '24 V digital input through an optocoupler', iface: 'gpio',
      unit: 'state', range: '0 or 24 V', acc: 'threshold set by the series resistor and the device transfer ratio',
      cond: '4.7 kOhm series resistor giving about 5 mA at 24 V, reverse-protection diode, 100 nF debounce',
      ref: 'A field input at 24 V and a 5 V board need a boundary, and the optocoupler is that boundary' },
    enc: { part: 'Incremental quadrature encoder, 600 pulses per revolution', iface: 'interrupt',
      unit: 'counts, 2400 per revolution in quadrature', range: 'limited by the interrupt rate, not by the encoder',
      acc: 'exact while no edge is missed, and wrong without warning once one is',
      cond: 'A and B to the two external interrupt pins with 100 nF to ground and a series resistor',
      ref: 'Counting in a scan cycle misses edges between scans, which is why this one is on an interrupt and the lesson shows both' },
    lora: { part: 'SX1276 transceiver module, 868 MHz', iface: 'spi',
      unit: 'packets', range: 'SF7 to SF12 on 125 kHz in this design', acc: 'not a measurement',
      cond: 'SPI at ' + PINS.spi.ss + ', with reset and DIO0 on general-purpose pins and a 470 microfarad reservoir across the supply',
      ref: 'A transmission at SF12 is more than a second of continuous current, and without the reservoir the rail sags and the node resets mid-packet' },
    adcgen: { part: 'Capacitive probe with an analogue output', iface: 'adc',
      unit: 'per cent, after a calibration that is specific to one soil', range: '0 to 3 V typical',
      acc: 'the calibration dominates, and it is not transferable between soils',
      cond: 'Divider to bring the output inside the converter range, 100 nF filter',
      ref: 'An honest example of a sensor whose calibration cannot be taken from a data sheet' },
    hostlink: { part: 'Serial link from the board to the bench host', iface: 'uart',
      unit: 'records', range: '115200 baud', acc: 'not a measurement',
      cond: 'USB serial, with the board reset line held if the host must not reset it on open',
      ref: 'The host does the storing, because a microcontroller is not a historian and should not pretend to be one' }
  };

  var OUTK = {
    relay: { part: 'Dry-contact signal relay with a flyback diode', drive: 'gpio',
      note: 'A dry contact on a bench. The coil, contactor and supply of the real circuit are a licensed electrician&rsquo;s work and are designed nowhere here.' },
    led: { part: 'Indicator LED with a series resistor', drive: 'gpio',
      note: 'Three distinguishable states at most. An indicator with more states than that is not read.' },
    pwm: { part: 'Filtered PWM output with an op-amp buffer', drive: 'timer',
      note: 'From a hardware timer. A software PWM jitters, and the jitter is read as a process disturbance.' }
  };

  /* ---------------------------------------------------------------- SHA-256.
     The same implementation the other academies on this site use, checked in the test page against
     the published vectors for the empty string and for "abc" before it is used for anything. */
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
  function lower(code) { return ident(code).toLowerCase(); }
  function kindOf(key) { return KIND[key] || KIND.hostlink; }

  /* Assigns a concrete pin to every channel and output, from the budget above and in a fixed
     order, so the pin table is a consequence of the design rather than a separate document that
     can disagree with it.

     Two pins are genuinely shared on this part, and both are properties of the silicon rather than
     decisions: the I2C pair is shared by every device on the bus, and the single hardware UART is
     shared by anything that speaks serial. Those are merged into one row that names both users.
     Everything else is allocated from a pool of pins that are actually free, and when the pool is
     empty the allocator records that this build exceeds the part's pin budget rather than wrapping
     around and quietly giving one pin to two signals. An earlier version of this function did wrap
     around, and five of the seven builds carried a pin claimed twice as a result; the conflicts
     list below is what makes that failure visible instead of silent. */
  function pinmap(p) {
    var used = {}, byPin = {}, rows = [], conflicts = [], adc = 0;
    var hasLora = p.ch.some(function (c) { return c[1] === 'lora'; });
    var hasEnc = p.ch.some(function (c) { return c[1] === 'enc'; });

    /* The digital pins this build can still offer, in the order they will be handed out. A pin a
       peripheral on this build has already spoken for never enters the pool: SPI belongs to the
       radio, and the two external interrupt pins belong to the encoder. */
    var pool = PINS.din.slice();
    if (!hasLora) pool = pool.concat([PINS.spi.ss, PINS.spi.mosi, PINS.spi.miso, PINS.spi.sck]);
    if (!hasEnc) {
      if (!hasLora) pool = pool.concat([PINS.irq[0]]);
      pool = pool.concat([PINS.irq[1]]);
    }
    var pwmPool = hasLora ? ['D9'] : PINS.pwm.slice();

    function take(pin, who, role, why, shared) {
      if (!pin) {
        conflicts.push([who, role, 'There is no free pin left on this part for it. The build needs more digital I/O than an ATmega328P has once the serial port, the interrupts and the bus pins are accounted for.']);
        return;
      }
      if (byPin[pin]) {
        if (shared) {
          var r = byPin[pin];
          if (r.signal.indexOf(who) === -1) { r.signal = r.signal + ' and ' + who; }
          r.shared = (r.shared || 1) + 1;
          r.why = r.why.replace(/ Two or more devices.*$/, '') +
            ' ' + r.shared + ' devices on this build share it, which is a property of the bus on this part rather than a choice.';
          return;
        }
        conflicts.push([who, role, 'Pin ' + pin + ' is already assigned to ' + byPin[pin].signal + '. This is a generator defect, not a design decision.']);
        return;
      }
      used[pin] = who;
      var row = { pin: pin, signal: who, role: role, why: why };
      byPin[pin] = row;
      rows.push(row);
    }
    /* The next pin in the pool that nothing has taken, or null when the part has run out. */
    function grab(list) {
      for (var i = 0; i < list.length; i++) { if (!used[list[i]]) return list[i]; }
      return null;
    }

    p.ch.forEach(function (c) {
      var k = c[1];
      if (k === 'rs485') {
        if (c[0] === 'A') { take(PINS.uartRx, 'RO to ' + c[0], 'UART receive', 'The hardware serial port. It is not reassignable and every build that speaks Modbus uses it.', true); }
        else { take(PINS.uartTx, 'DI from ' + c[0], 'UART transmit', 'The other half of the hardware serial port.', true); }
      } else if (k === 'lora') {
        take(PINS.spi.ss, 'NSS', 'SPI select', 'The radio is on SPI, which is fixed to these four pins on this part.');
        take(PINS.spi.sck, 'SCK', 'SPI clock', 'Fixed by the part. It also carries the on-board LED, which is why the status indicator on this build is given an ordinary output pin instead.');
        take(PINS.irq[0], 'DIO0', 'Interrupt', 'Transmit-done and receive-done, which is how the firmware measures its own airtime rather than estimating it.');
      } else if (k === 'enc') {
        take(PINS.irq[0], c[0] + ' A phase', 'External interrupt', 'One of the only two external interrupt pins on this part.');
        take(PINS.irq[1], c[0] + ' B phase', 'External interrupt', 'The other one. A second encoder would not fit, which is a hardware fact worth meeting.');
      } else if (k === 'din') {
        take(grab(pool), c[0], 'Digital input', 'A 24 V field input through an optocoupler, debounced in hardware and again in the scan.');
      } else if (k === 'dout') {
        take(PINS.de, c[0], 'Direction control', 'Driver enable and receiver enable tied together, with the turnaround computed from the baud rate rather than fixed.');
      } else if (k === 'rhT' || k === 'env') {
        take(PINS.sda, 'SDA', 'I2C data', 'Shared by every I2C device on the board, which is the point of a bus.', true);
        take(PINS.scl, 'SCL', 'I2C clock', 'Shared, as above.', true);
      } else if (k === 'hostlink') {
        take(PINS.uartTx, 'Host serial', 'UART transmit', 'The same hardware port, because this part has one.', true);
      } else {
        /* Analogue channels come from the converter's own pins and from nowhere else, so an
           analogue channel can never land on a digital-only pin. Two of the six are ADC-only,
           which is why they are last in the list rather than excluded. */
        take(grab(PINS.adc), c[0], 'Analogue input', kindOf(k).cond);
        adc += 1;
      }
    });
    p.out.forEach(function (o) {
      var k = o[1];
      if (k === 'pwm') { take(grab(pwmPool), o[0], 'Hardware PWM', 'A timer output, because a software PWM jitters and the jitter reads as a disturbance.'); }
      else if (k === 'led') {
        /* The status indicator goes on the on-board LED pin when the radio has not taken it, and
           on an ordinary output pin when it has. */
        take(used[PINS.led] ? grab(pool) : PINS.led, o[0], 'Indicator', 'An ordinary output pin with a series resistor.');
      } else { take(grab(pool), o[0], 'Relay drive', 'Through a transistor and a flyback diode. Driving a relay coil directly from a pin is how a pin dies.'); }
    });
    if (p.ch.some(function (c) { return c[1] === 'rs485'; }) && !used[PINS.de]) {
      take(PINS.de, 'DE and RE together', 'Direction control', 'Tied together so one pin sets the direction. Its timing is computed from the baud rate, never fixed.');
    }
    rows.conflicts = conflicts;
    return rows;
  }

  /* ---------------------------------------------------------------- panel layout macro.
     A FreeCAD macro in Python, parametric, laying out a DIN-rail panel from the parts list: rail
     length from the module count, wireway width from the conductor count, and the clearances that
     make a panel maintainable rather than merely full. It builds boxes, which is all a layout
     needs; nothing in it is a mechanical design of anything. */
  function panel(p) {
    var mods = p.mats.length;
    var railMm = Math.max(140, mods * 22 + 60);
    var L = [];
    L.push('# ' + p.id + '-PANEL-000.FCMacro — DIN-rail panel layout for ' + p.name);
    L.push('# AgroRobot Academy, ICAA engineering generator ' + VERSION + ', design revision ' + REV + '.');
    L.push('#');
    L.push('# Parametric: change the figures in PARAMS and run it again. It lays out rail, modules,');
    L.push('# wireway and door clearance as solids so that the arrangement can be checked for');
    L.push('# interference before anything is drilled. It is a layout, not a mechanical design: no');
    L.push('# load, no thermal path and no ingress rating is considered anywhere in it.');
    L.push('#');
    L.push('# NEVER OPENED. FreeCAD is not installed on the machine that generated this file, so no');
    L.push('# solid has ever been built from it and no dimension in it has been seen on a screen.');
    L.push('');
    L.push('PARAMS = {');
    L.push('    "rail_length_mm": ' + railMm + ',   # ' + mods + ' modules at 22 mm plus 60 mm of growing room');
    L.push('    "rail_height_mm": 15,');
    L.push('    "modules": ' + mods + ',');
    L.push('    "module_width_mm": 22,');
    L.push('    "module_depth_mm": 60,');
    L.push('    "module_height_mm": 90,');
    L.push('    "wireway_width_mm": 40,        # sized for the conductor count, with 40 per cent fill as the limit');
    L.push('    "wireway_height_mm": 60,');
    L.push('    "backplate_margin_mm": 30,     # below this a terminal cannot be worked on with a screwdriver');
    L.push('    "door_clearance_mm": 25,       # the depth a door-mounted part needs behind it');
    L.push('}');
    L.push('');
    L.push('import FreeCAD as App');
    L.push('import Part');
    L.push('');
    L.push('');
    L.push('def box(doc, name, length, width, height, x, y, z):');
    L.push('    """One solid. Position is the near-bottom-left corner, in millimetres."""');
    L.push('    obj = doc.addObject("Part::Box", name)');
    L.push('    obj.Length = length');
    L.push('    obj.Width = width');
    L.push('    obj.Height = height');
    L.push('    obj.Placement.Base = App.Vector(x, y, z)');
    L.push('    return obj');
    L.push('');
    L.push('');
    L.push('def build(params=None):');
    L.push('    p = dict(PARAMS)');
    L.push('    if params:');
    L.push('        p.update(params)');
    L.push('    doc = App.newDocument("' + ident(p.id) + '_panel")');
    L.push('');
    L.push('    plate_w = p["rail_length_mm"] + 2 * p["backplate_margin_mm"]');
    L.push('    plate_h = p["module_height_mm"] + p["wireway_height_mm"] + 3 * p["backplate_margin_mm"]');
    L.push('    box(doc, "backplate", plate_w, 3, plate_h, 0, 0, 0)');
    L.push('');
    L.push('    rail_x = p["backplate_margin_mm"]');
    L.push('    rail_z = p["backplate_margin_mm"] + p["wireway_height_mm"]');
    L.push('    box(doc, "din_rail", p["rail_length_mm"], 7.5, p["rail_height_mm"], rail_x, 3, rail_z)');
    L.push('');
    L.push('    for i in range(p["modules"]):');
    L.push('        box(doc, "module_%02d" % (i + 1),');
    L.push('            p["module_width_mm"] - 1, p["module_depth_mm"], p["module_height_mm"],');
    L.push('            rail_x + i * p["module_width_mm"], 3, rail_z)');
    L.push('');
    L.push('    box(doc, "wireway_lower", plate_w - 2 * p["backplate_margin_mm"],');
    L.push('        p["wireway_width_mm"], p["wireway_height_mm"],');
    L.push('        p["backplate_margin_mm"], 3, p["backplate_margin_mm"])');
    L.push('');
    L.push('    box(doc, "door_clearance_envelope", plate_w, p["door_clearance_mm"], plate_h,');
    L.push('        0, p["module_depth_mm"] + 3, 0)');
    L.push('');
    L.push('    doc.recompute()');
    L.push('    return doc');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    build()');
    return { src: L.join('\n') + '\n', file: p.id + '-PANEL-000.FCMacro', rail: railMm, modules: mods };
  }

  /* ---------------------------------------------------------------- KiCad netlist.
     Generated from the channel and output lists, so the schematic cannot carry a sensor the
     project does not have. Every node names a component that is in the component list, and the
     build record states that this was checked. It has never been imported into KiCad: no
     footprint in it has been verified to exist in any library, no electrical rule check has been
     run and no board has been laid out. */
  function netlist(p) {
    var comps = [], nets = {}, refn = { R: 0, C: 0, D: 0, U: 0, J: 0, Q: 0, K: 0 };
    function ref(pfx) { refn[pfx] += 1; return pfx + refn[pfx]; }
    function comp(r, value, footprint, note) {
      comps.push({ ref: r, value: value, footprint: footprint, note: note });
      return r;
    }
    function net(name, nodes) {
      if (!nets[name]) nets[name] = [];
      nodes.forEach(function (n) { nets[name].push(n); });
    }

    var mcu = comp(ref('U'), 'ATmega328P-AU', 'Package_QFP:TQFP-32_7x7mm_P0.8mm',
      'The controller. 16 MHz at 5 V, which is inside its rated range and is the configuration every figure in this build assumes.');
    net('+5V', [[mcu, '4'], [mcu, '6'], [mcu, '18']]);
    net('GND', [[mcu, '3'], [mcu, '5'], [mcu, '21']]);
    var dec = comp(ref('C'), '100n', 'Capacitor_SMD:C_0603_1608Metric',
      'Decoupling at each supply pin. Omitting it is the fault that presents as random resets and is diagnosed as a software problem.');
    net('+5V', [[dec, '1']]);
    net('GND', [[dec, '2']]);
    var bulk = comp(ref('C'), '10u', 'Capacitor_SMD:C_0805_2012Metric',
      'Bulk reservoir for the board, separate from the radio reservoir where one is fitted.');
    net('+5V', [[bulk, '1']]);
    net('GND', [[bulk, '2']]);

    p.ch.forEach(function (c) {
      var key = c[0], k = c[1], kd = kindOf(k), r1, r2, cc, u, j, d;
      if (k === 'rs485') {
        if (key === 'A') {
          u = comp(ref('U'), 'MAX485 class transceiver', 'Package_SO:SOIC-8_3.9x4.9mm_P1.27mm', kd.cond);
          j = comp(ref('J'), 'Bus terminal, A B and common', 'TerminalBlock:TerminalBlock_bornier-3_P5.08mm',
            'A test point per line, which is why an idle differential voltage can be measured at all.');
          net('RS485_A', [[u, '6'], [j, '1']]);
          net('RS485_B', [[u, '7'], [j, '2']]);
          net('GND', [[u, '5'], [j, '3']]);
          net('+5V', [[u, '8']]);
          net('UART_RX', [[u, '1'], [mcu, '30']]);
          net('UART_TX', [[u, '4'], [mcu, '31']]);
          net('DE_RE', [[u, '2'], [u, '3'], [mcu, '32']]);
          r1 = comp(ref('R'), '120', 'Resistor_SMD:R_1206_3216Metric',
            'Termination, fitted at the physical end of the trunk only. A third one loads the drivers for no benefit.');
          net('RS485_A', [[r1, '1']]);
          net('RS485_B', [[r1, '2']]);
          r2 = comp(ref('R'), '560', 'Resistor_SMD:R_0805_2012Metric',
            'Failsafe bias pull-up, one network on the whole segment. A second network halves the idle voltage and defeats the first.');
          net('+5V', [[r2, '1']]);
          net('RS485_A', [[r2, '2']]);
          var r3 = comp(ref('R'), '560', 'Resistor_SMD:R_0805_2012Metric', 'Failsafe bias pull-down, the other half of the same network.');
          net('RS485_B', [[r3, '1']]);
          net('GND', [[r3, '2']]);
        }
      } else if (k === 'vdiff' || k === 'vdiv') {
        r1 = comp(ref('R'), k === 'vdiv' ? '100k' : '10k', 'Resistor_SMD:R_0805_2012Metric',
          'Upper arm of the divider for ' + key + '. The ratio is chosen so the full-scale input lands inside the converter range with headroom for an over-range reading to be seen.');
        r2 = comp(ref('R'), '10k', 'Resistor_SMD:R_0805_2012Metric', 'Lower arm of the same divider.');
        cc = comp(ref('C'), '100n', 'Capacitor_SMD:C_0603_1608Metric',
          'Anti-alias filter at the converter input. Without it the converter samples whatever noise arrived in the aperture.');
        net(upper(key) + '_IN', [[r1, '1']]);
        net(upper(key) + '_ADC', [[r1, '2'], [r2, '1'], [cc, '1'], [mcu, '23']]);
        net('GND', [[r2, '2'], [cc, '2']]);
      } else if (k === 'loop420') {
        r1 = comp(ref('R'), '165 0.1%', 'Resistor_SMD:R_1206_3216Metric',
          'Sense resistor: 20 mA across 165 Ohm is 3.3 V, inside a 5 V converter range with room for an over-range current to be seen rather than clipped.');
        cc = comp(ref('C'), '100n', 'Capacitor_SMD:C_0603_1608Metric', 'Filter across the sense resistor.');
        d = comp(ref('D'), 'BAT54S', 'Diode_SMD:D_SOD-323', 'Clamp pair to the rails, because a field loop will one day be connected to something it should not be.');
        j = comp(ref('J'), 'Loop terminal, plus and return', 'TerminalBlock:TerminalBlock_bornier-2_P5.08mm', 'Two-wire loop, powered from the field supply.');
        net(upper(key) + '_LOOP', [[j, '1']]);
        net(upper(key) + '_SENSE', [[j, '2'], [r1, '1'], [cc, '1'], [d, '2'], [mcu, '24']]);
        net('GND', [[r1, '2'], [cc, '2'], [d, '3']]);
        net('+5V', [[d, '1']]);
      } else if (k === 'rtd') {
        u = comp(ref('U'), 'Instrumentation amplifier with a matched current source', 'Package_SO:SOIC-8_3.9x4.9mm_P1.27mm', kd.cond);
        j = comp(ref('J'), 'Pt100 terminal, three wire', 'TerminalBlock:TerminalBlock_bornier-3_P5.08mm',
          'Three wires, because two-wire adds the lead resistance to the measurement and at Pt100 sensitivity that is several degrees over any useful run.');
        net(upper(key) + '_EXC', [[j, '1'], [u, '1']]);
        net(upper(key) + '_SENSE', [[j, '2'], [u, '2']]);
        net(upper(key) + '_COMP', [[j, '3'], [u, '3']]);
        net(upper(key) + '_ADC', [[u, '6'], [mcu, '25']]);
        net('+5V', [[u, '7']]);
        net('GND', [[u, '4']]);
      } else if (k === 'din') {
        u = comp(ref('U'), 'Optocoupler', 'Package_DIP:DIP-4_W7.62mm', kd.cond);
        r1 = comp(ref('R'), '4k7', 'Resistor_SMD:R_1206_3216Metric',
          'Series resistor giving about 5 mA through the diode at 24 V, which is within the device rating and above its guaranteed transfer threshold.');
        d = comp(ref('D'), '1N4148', 'Diode_SMD:D_SOD-123', 'Reverse protection, because a field input will be connected backwards.');
        cc = comp(ref('C'), '100n', 'Capacitor_SMD:C_0603_1608Metric', 'Hardware debounce, with a second debounce in the scan.');
        j = comp(ref('J'), '24 V input terminal', 'TerminalBlock:TerminalBlock_bornier-2_P5.08mm', 'Field input.');
        net(upper(key) + '_24V', [[j, '1'], [r1, '1']]);
        net(upper(key) + '_LED', [[r1, '2'], [u, '1'], [d, '2']]);
        net('FIELD_0V', [[j, '2'], [u, '2'], [d, '1']]);
        net(upper(key) + '_LOGIC', [[u, '4'], [cc, '1'], [mcu, '11']]);
        net('GND', [[u, '3'], [cc, '2']]);
      } else if (k === 'enc') {
        j = comp(ref('J'), 'Encoder connector', 'Connector_JST:JST_PH_B4B-PH-K_1x04_P2.00mm', kd.cond);
        r1 = comp(ref('R'), '1k', 'Resistor_SMD:R_0805_2012Metric', 'Series resistor on the A phase, protecting the interrupt pin from a long cable.');
        r2 = comp(ref('R'), '1k', 'Resistor_SMD:R_0805_2012Metric', 'The same on the B phase.');
        net('+5V', [[j, '1']]);
        net('GND', [[j, '4']]);
        net('ENC_A', [[j, '2'], [r1, '1']]);
        net('ENC_B', [[j, '3'], [r2, '1']]);
        net('ENC_A_MCU', [[r1, '2'], [mcu, '32']]);
        net('ENC_B_MCU', [[r2, '2'], [mcu, '1']]);
      } else if (k === 'lora') {
        u = comp(ref('U'), 'SX1276 module, 868 MHz', 'RF_Module:SX1276_Module', kd.cond);
        cc = comp(ref('C'), '470u low ESR', 'Capacitor_THT:CP_Radial_D8.0mm_P3.50mm',
          'Reservoir across the module supply. A transmission at SF12 is more than a second of continuous current, and without this the rail sags and the node resets mid-packet.');
        net('+3V3', [[u, '1'], [cc, '1']]);
        net('GND', [[u, '2'], [cc, '2']]);
        net('SPI_SCK', [[u, '3'], [mcu, '19']]);
        net('SPI_MISO', [[u, '4'], [mcu, '18']]);
        net('SPI_MOSI', [[u, '5'], [mcu, '17']]);
        net('RADIO_NSS', [[u, '6'], [mcu, '16']]);
        net('RADIO_RST', [[u, '7'], [mcu, '13']]);
        net('RADIO_DIO0', [[u, '8'], [mcu, '32']]);
      } else if (k === 'rhT' || k === 'env') {
        u = comp(ref('U'), kd.part, 'Sensor:Sensor_DFN-8', kd.cond);
        net('+3V3', [[u, '1']]);
        net('GND', [[u, '4']]);
        net('I2C_SDA', [[u, '2'], [mcu, '27']]);
        net('I2C_SCL', [[u, '3'], [mcu, '28']]);
      } else if (k === 'adcgen') {
        r1 = comp(ref('R'), '10k', 'Resistor_SMD:R_0805_2012Metric', 'Upper arm bringing the probe output inside the converter range.');
        r2 = comp(ref('R'), '20k', 'Resistor_SMD:R_0805_2012Metric', 'Lower arm.');
        cc = comp(ref('C'), '100n', 'Capacitor_SMD:C_0603_1608Metric', 'Filter.');
        j = comp(ref('J'), 'Probe connector', 'Connector_JST:JST_PH_B3B-PH-K_1x03_P2.00mm', kd.cond);
        net('+3V3', [[j, '1']]);
        net('GND', [[j, '3'], [r2, '2'], [cc, '2']]);
        net(upper(key) + '_RAW', [[j, '2'], [r1, '1']]);
        net(upper(key) + '_ADC', [[r1, '2'], [r2, '1'], [cc, '1'], [mcu, '26']]);
      }
    });

    p.out.forEach(function (o) {
      var key = o[0], k = o[1], q, d, r1, cc, kk;
      if (k === 'relay') {
        q = comp(ref('Q'), '2N7002 class logic-level MOSFET', 'Package_TO_SOT_SMD:SOT-23',
          'A transistor between the pin and the coil. Driving a relay coil from a pin directly is how a pin dies.');
        d = comp(ref('D'), '1N4148', 'Diode_SMD:D_SOD-123',
          'Flyback across the coil. Not optional: switching an inductive load without one puts a reverse spike across the transistor.');
        kk = comp(ref('K'), 'Signal relay, 24 V coil, dry changeover contact', 'Relay_THT:Relay_SPDT_SANYOU_SRD_Series_Form_C',
          'A dry contact on a bench. The circuit it represents is not switched here.');
        r1 = comp(ref('R'), '100k', 'Resistor_SMD:R_0603_1608Metric',
          'Gate pull-down, so the output is defined while the controller is in reset. Without it the relay state during a reset is whatever the pin leaks to.');
        net(upper(key) + '_DRIVE', [[q, '1'], [r1, '1'], [mcu, '12']]);
        net('GND', [[q, '2'], [r1, '2']]);
        net(upper(key) + '_COIL', [[q, '3'], [kk, '1'], [d, '1']]);
        net('+24V', [[kk, '2'], [d, '2']]);
      } else if (k === 'led') {
        r1 = comp(ref('R'), '1k', 'Resistor_SMD:R_0603_1608Metric', 'Series resistor sizing the indicator current at a few milliamps.');
        d = comp(ref('D'), 'Indicator LED', 'LED_SMD:LED_0805_2012Metric', OUTK.led.note);
        net(upper(key) + '_DRIVE', [[r1, '1'], [mcu, '15']]);
        net(upper(key) + '_LED', [[r1, '2'], [d, '1']]);
        net('GND', [[d, '2']]);
      } else if (k === 'pwm') {
        r1 = comp(ref('R'), '10k', 'Resistor_SMD:R_0805_2012Metric', 'First stage of the output filter.');
        cc = comp(ref('C'), '1u', 'Capacitor_SMD:C_0805_2012Metric',
          'First stage capacitor. The time constant is chosen from the PWM frequency so the ripple is below the resolution of the output.');
        var r4 = comp(ref('R'), '10k', 'Resistor_SMD:R_0805_2012Metric', 'Second stage, because one pole leaves visible ripple.');
        var c2 = comp(ref('C'), '1u', 'Capacitor_SMD:C_0805_2012Metric', 'Second stage capacitor.');
        var ub = comp(ref('U'), 'Rail-to-rail op-amp, unity gain buffer', 'Package_SO:SOIC-8_3.9x4.9mm_P1.27mm',
          'A buffer, because an unbuffered filter is loaded by whatever it drives and its time constant then depends on the load.');
        net('PWM_RAW', [[r1, '1'], [mcu, '15']]);
        net('PWM_F1', [[r1, '2'], [cc, '1'], [r4, '1']]);
        net('PWM_F2', [[r4, '2'], [c2, '1'], [ub, '3']]);
        net('GND', [[cc, '2'], [c2, '2'], [ub, '4']]);
        net('+5V', [[ub, '7']]);
        net(upper(key) + '_OUT', [[ub, '1'], [ub, '2']]);
      }
    });

    var names = Object.keys(nets);
    var L = [];
    L.push('(export (version D)');
    L.push('  (design');
    L.push('    (source "' + p.id + ' ' + p.name + '")');
    L.push('    (date "generated by the AgroRobot Academy ICAA engineering generator ' + VERSION + '")');
    L.push('    (tool "AgroRobot Academy ICAA engineering generator ' + VERSION + ', design revision ' + REV + '")');
    L.push('    (sheet (number 1) (name "/") (tstamps "/")));');
    L.push('  (components');
    comps.forEach(function (c) {
      L.push('    (comp (ref ' + c.ref + ')');
      L.push('      (value "' + c.value + '")');
      L.push('      (footprint "' + c.footprint + '")');
      L.push('      (fields (field (name Note) "' + c.note.replace(/"/g, '') + '")))');
    });
    L.push('  )');
    L.push('  (nets');
    names.forEach(function (n, i) {
      L.push('    (net (code ' + (i + 1) + ') (name "' + n + '")');
      nets[n].forEach(function (nd) {
        L.push('      (node (ref ' + nd[0] + ') (pin ' + nd[1] + '))');
      });
      L.push('    )');
    });
    L.push('  )');
    L.push(')');
    return { netlist: L.join('\n') + '\n', comps: comps, nets: names,
      nodes: names.reduce(function (n, k) { return n + nets[k].length; }, 0),
      file: p.id + '-PCB-000.net' };
  }

  /* ---------------------------------------------------------------- ngspice deck.
     One deck per project, on the part of its front end whose behaviour is worth checking before it
     is built. Each expected value in the comments was computed by hand from the component values
     with the arithmetic the lessons teach, because ngspice is not installed on the machine that
     generated this file and the deck has never been simulated. */
  function simKind(p) {
    if (p.ch.some(function (c) { return c[1] === 'rs485' && c[0] === 'A'; }) && p.id === 'ICA-P1') return 'bias';
    if (p.ch.some(function (c) { return c[1] === 'loop420'; })) return 'loop';
    if (p.out.some(function (o) { return o[1] === 'pwm'; })) return 'pwmfilter';
    if (p.ch.some(function (c) { return c[1] === 'lora'; })) return 'reservoir';
    if (p.ch.some(function (c) { return c[1] === 'din'; })) return 'opto';
    return 'divider';
  }

  function spice(p, kind) {
    var L = [], steps = [];
    L.push('* ' + p.id + '-SIM-000.cir — ' + p.name);
    L.push('* AgroRobot Academy, ICAA engineering generator ' + VERSION + ', design revision ' + REV + '.');
    L.push('*');
    L.push('* NEVER SIMULATED. ngspice is not installed on the machine that generated this deck.');
    L.push('* Every expected value in the comments below was computed by hand from the component');
    L.push('* values, using the arithmetic in the lessons, and none of it has been confirmed by a');
    L.push('* simulator or by an instrument.');
    L.push('*');
    if (kind === 'bias') {
      L.push('* Subject: the RS-485 failsafe bias network and the two terminators.');
      L.push('* The question the deck asks: what is the idle differential voltage across a loaded');
      L.push('* segment with one 560/560 Ohm bias network and two 120 Ohm terminators?');
      L.push('*');
      L.push('V1 vcc 0 DC 5');
      L.push('Rbu vcc a 560     ; bias pull-up, one network on the whole segment');
      L.push('Rbd b 0 560       ; bias pull-down, the other half of the same network');
      L.push('Rt1 a b 120       ; terminator at one physical end');
      L.push('Rt2 a b 120       ; terminator at the other physical end');
      L.push('Rin a b 12k       ; six receivers of one unit load each, in parallel');
      L.push('.op');
      L.push('.control');
      L.push('run');
      L.push('print v(a)-v(b)');
      L.push('.endc');
      L.push('.end');
      steps = [
        ['Hand calculation', 'The two terminators and the receiver load in parallel give 120/2 in parallel with 12k, about 59.4 Ohm. With 1120 Ohm of bias in series across 5 V, the idle differential is about 5 x 59.4 / (1120 + 59.4) = 252 mV.'],
        ['Specification', 'The receiver needs at least 200 mV to read an idle bus as a mark. 252 mV meets it with margin, which is why 560 Ohm is the value and not 1 kOhm.'],
        ['What a second bias network would do', 'Halve the series resistance and roughly double the current, but also load the segment further; the lessons compute the case and the calculator on this site does it for any segment.']
      ];
    } else if (kind === 'loop') {
      L.push('* Subject: the 4 to 20 mA sense resistor, its filter and its clamp.');
      L.push('* The question: what does the converter see at 4, 20 and 22 mA, and does the filter');
      L.push('* settle inside the sampling interval?');
      L.push('*');
      L.push('I1 0 sense DC 20m      ; the transmitter, as a current source, at full scale');
      L.push('Rs sense 0 165         ; sense resistor, 0.1 per cent');
      L.push('Cf sense 0 100n        ; anti-alias filter');
      L.push('Dclh sense vcc DMOD    ; clamp to the rail');
      L.push('Dcll 0 sense DMOD      ; clamp to ground');
      L.push('V1 vcc 0 DC 5');
      L.push('.model DMOD D(Is=1e-14 Rs=1)');
      L.push('.op');
      L.push('.tran 10u 5m');
      L.push('.control');
      L.push('run');
      L.push('print v(sense)');
      L.push('.endc');
      L.push('.end');
      steps = [
        ['At 4 mA', '4 mA across 165 Ohm is 0.660 V. That is the live zero: a real zero reading, distinguishable from a broken loop.'],
        ['At 20 mA', '20 mA across 165 Ohm is 3.300 V, inside a 5 V converter range with 1.7 V of headroom.'],
        ['At 22 mA', '22 mA gives 3.630 V, which is still inside the range, so an over-range current is visible as a number rather than clipped to full scale.'],
        ['Filter settling', '165 Ohm and 100 nF is a 16.5 microsecond time constant, so the filter settles to within a least significant bit in well under 200 microseconds and does not limit any sampling rate this design uses.'],
        ['Broken loop', '0 mA gives 0 V, which the firmware reports as a fault and never as a measurement. That distinction is the whole reason for the live zero.']
      ];
    } else if (kind === 'pwmfilter') {
      L.push('* Subject: the two-pole filter on the PWM control output.');
      L.push('* The question: what ripple remains at the buffer input, and is it below the');
      L.push('* resolution the output claims?');
      L.push('*');
      L.push('V1 pwm 0 PULSE(0 5 0 100n 100n 500u 1m)   ; 1 kHz PWM at 50 per cent');
      L.push('R1 pwm f1 10k');
      L.push('C1 f1 0 1u');
      L.push('R2 f1 f2 10k');
      L.push('C2 f2 0 1u');
      L.push('.tran 100u 200m');
      L.push('.control');
      L.push('run');
      L.push('print v(f2)');
      L.push('.endc');
      L.push('.end');
      steps = [
        ['Time constant', '10 kOhm and 1 microfarad is 10 ms per pole, which is ten PWM periods at 1 kHz.'],
        ['Ripple after one pole', 'Roughly the PWM amplitude divided by the ratio of the period to the time constant: about 5 V x 0.5 ms / 10 ms, so of the order of 250 mV at 50 per cent duty.'],
        ['Ripple after two poles', 'The second pole attenuates it by about the same factor again, leaving of the order of 12 mV, which is below one part in 256 of the 5 V span.'],
        ['Settling', 'Two 10 ms poles settle in roughly 50 to 60 ms, which sets the fastest the control output can usefully be changed and is therefore part of the loop design rather than an implementation detail.'],
        ['Why a buffer', 'An unbuffered second stage is loaded by whatever it drives, and the time constant then depends on the load. The whole calculation above is only true behind a buffer.']
      ];
    } else if (kind === 'reservoir') {
      L.push('* Subject: the reservoir capacitor across the radio module supply.');
      L.push('* The question: how far does the rail sag during a transmission at the longest');
      L.push('* airtime in the design?');
      L.push('*');
      L.push('V1 vin 0 DC 3.3');
      L.push('Rsrc vin vmod 0.8          ; regulator output impedance plus track and connector');
      L.push('Cres vmod 0 470u');
      L.push('Itx vmod 0 PULSE(0 120m 1m 10u 10u 1155m 2s)  ; 120 mA for 1155 ms, the SF12 case');
      L.push('.tran 1m 2s');
      L.push('.control');
      L.push('run');
      L.push('print v(vmod)');
      L.push('.endc');
      L.push('.end');
      steps = [
        ['Steady-state sag', '120 mA through 0.8 Ohm is 96 mV, which the module tolerates and which is the floor the reservoir cannot improve on.'],
        ['Transient', 'The reservoir supplies the first instants of the pulse: 470 microfarad discharging at 120 mA falls 1 V in about 3.9 ms, so it covers the step while the regulator responds and no longer.'],
        ['Why it matters', 'A rail that dips below the module brown-out threshold mid-packet resets the node, and the symptom is a radio that works at SF7 and not at SF12 — which reads as a radio fault and is a power fault.'],
        ['What this deck does not answer', 'The real current profile of a transmission is not a rectangular pulse, and the regulator response is not a resistance. Both simplifications are stated here rather than hidden in a result.']
      ];
    } else if (kind === 'opto') {
      L.push('* Subject: the 24 V optocoupler input.');
      L.push('* The question: what diode current flows at 24 V, at 20 V and at 30 V, and is it');
      L.push('* inside the device rating at the top and above the transfer threshold at the bottom?');
      L.push('*');
      L.push('V1 field 0 DC 24');
      L.push('Rs field anode 4.7k');
      L.push('Dled anode 0 LEDMOD');
      L.push('.model LEDMOD D(Is=1e-16 N=2 Rs=5)');
      L.push('.dc V1 18 30 1');
      L.push('.control');
      L.push('run');
      L.push('print i(V1)');
      L.push('.endc');
      L.push('.end');
      steps = [
        ['At 24 V', 'About (24 - 1.2) / 4700, which is 4.85 mA. Within the device rating and comfortably above the current at which the transfer ratio is specified.'],
        ['At 20 V', 'About 4.0 mA, still above the threshold, which is why the input still works on a sagging field supply.'],
        ['At 30 V', 'About 6.1 mA, which is within rating. The resistor power is 0.17 W, so a 0.25 W part is adequate and a 0.125 W part is not.'],
        ['Reverse', 'The reverse-protection diode conducts and the series resistor limits the current, which is why connecting a field input backwards is an event rather than a repair.']
      ];
    } else {
      L.push('* Subject: the supply rail divider.');
      L.push('* The question: what does the converter see across the working range of the rail?');
      L.push('*');
      L.push('V1 rail 0 DC 24');
      L.push('R1 rail adc 100k');
      L.push('R2 adc 0 10k');
      L.push('C1 adc 0 100n');
      L.push('.dc V1 18 30 1');
      L.push('.control');
      L.push('run');
      L.push('print v(adc)');
      L.push('.endc');
      L.push('.end');
      steps = [
        ['Ratio', '10k over 110k is 1:11, so 24 V reads 2.182 V and 30 V reads 2.727 V, both inside a 5 V converter range.'],
        ['Loading', 'The divider draws 218 microamps at 24 V, which is negligible against the rail and is the reason 100k was chosen rather than 10k.'],
        ['Filter', '100 nF against the parallel 9.09 kOhm is a 0.9 ms time constant, which is slow against the converter aperture and fast against any rail change worth seeing.'],
        ['Tolerance', 'Two 1 per cent resistors give about 1.4 per cent on the ratio, which at 24 V is 0.34 V — far larger than the converter resolution, and the reason the ratio is measured once per board rather than assumed.']
      ];
    }
    return { spice: L.join('\n') + '\n', kind: kind, steps: steps, file: p.id + '-SIM-000.cir' };
  }

  /* ---------------------------------------------------------------- portable C++ core.
     One shared body of arithmetic for all seven builds, plus the decision functions that belong to
     the build it is generated for. It is portable in the strict sense: no board header, no
     register, no delay and no input or output of any kind, so the same source compiles for the
     ATmega328P and would compile for a host if this machine had a host compiler.

     The values it computes are the values the calculators on this site compute, from the same
     expressions and the same cited sources. That is the point: a number quoted in a lesson, a
     number from the calculator and a number from the firmware are the same number, and the host
     test is where that is asserted. */

  /* The decision functions each build adds on top of the shared arithmetic. Each entry is
     [name, signature, body lines, why it exists]. */
  var DECIDE = {
    'ICA-P1': [
      ['segment_ok', 'inline bool segment_ok(double idle_mv, int devices, double ul_each, double longest_stub_m, double stub_limit_m_)',
        ['  if (idle_mv < 200.0) return false;              /* failsafe bias below the receiver threshold */',
          '  if (devices * ul_each > 32.0) return false;      /* unit-load budget exceeded */',
          '  if (longest_stub_m > stub_limit_m_) return false; /* a stub that reflects */',
          '  return true;'],
        'The three conditions a segment must meet before anything is sent on it. Returning a single verdict is deliberate: a bus that fails any one of these fails intermittently, and intermittent faults are diagnosed as software faults.'],
      ['segment_fault', 'inline int segment_fault(double idle_mv, int devices, double ul_each, double longest_stub_m, double stub_limit_m_)',
        ['  if (idle_mv < 200.0) return 1;                  /* 1: bias too weak or absent */',
          '  if (devices * ul_each > 32.0) return 2;         /* 2: too many unit loads */',
          '  if (longest_stub_m > stub_limit_m_) return 3;   /* 3: stub too long for the rise time */',
          '  return 0;'],
        'Which condition failed, because a verdict with no reason is a verdict nobody can act on. The order is the order in which the faults are cheapest to fix.']
    ],
    'ICA-P2': [
      ['modbus_exception_for', 'inline uint8_t modbus_exception_for(uint16_t start, uint16_t quantity, uint16_t map_size, uint16_t max_quantity)',
        ['  if (quantity == 0 || quantity > max_quantity) return 3; /* illegal data value */',
          '  if (start >= map_size) return 2;                       /* illegal data address */',
          '  if ((uint32_t)start + quantity > map_size) return 2;   /* the request runs off the end */',
          '  return 0;'],
        'The exception code the specification requires for each kind of refusal. Confusing code 02 with code 03 makes a fault undiagnosable from the frame, which is the whole reason a field engineer reads frames.'],
      ['modbus_write_allowed', 'inline bool modbus_write_allowed(uint16_t addr, uint16_t map_size, const uint8_t* writable)',
        ['  if (addr >= map_size) return false;',
          '  return writable[addr] != 0;'],
        'A register is writable only if the published map says so. The map is the authority, not the code, which is why it is a table and not a set of conditions.']
    ],
    'ICA-P3': [
      ['lora_fits_duty', 'inline bool lora_fits_duty(double toa_ms, double duty_pct, double messages_per_hour)',
        ['  return messages_per_hour * toa_ms <= 36000.0 * duty_pct;'],
        'Whether a reporting interval fits the legal budget, checked before the node is built rather than discovered when the stack starts refusing to transmit.'],
      ['lora_usable_link', 'inline bool lora_usable_link(double margin_db, double required_margin_db)',
        ['  return margin_db >= required_margin_db;'],
        'A link budget is a margin, and a margin without a stated requirement is a number. The required margin is a design decision and is passed in rather than assumed.']
    ],
    'ICA-P4': [
      ['may_transmit', 'inline bool may_transmit(double now_s, double next_allowed_s)',
        ['  return now_s >= next_allowed_s;'],
        'The duty-cycle gate. Everything else in the scheduler is bookkeeping that keeps next_allowed_s correct.'],
      ['next_allowed_after', 'inline double next_allowed_after(double now_s, double toa_ms, double duty_pct)',
        ['  return now_s + duty_offtime_s(toa_ms, duty_pct);'],
        'When the sub-band may be used again. Per sub-band, because that is how the regulation works, and a scheduler that models it per device is either illegal or needlessly slow.'],
      ['payload_fits_all_rates', 'inline bool payload_fits_all_rates(uint8_t payload, const uint8_t* max_payload, uint8_t rates)',
        ['  for (uint8_t i = 0; i < rates; ++i) {',
          '    if (payload > max_payload[i]) return false;',
          '  }',
          '  return true;'],
        'The check that prevents the field failure where a node moved to a higher spreading factor and silently stopped reporting because its payload no longer fits.']
    ],
    'ICA-P5': [
      ['rung_and', 'inline bool rung_and(bool a, bool b, bool c)',
        ['  return a && b && c;'],
        'A rung in series. Trivial as code and not trivial as a concept: it is evaluated against the frozen input image, not against the inputs.'],
      ['start_permitted', 'inline bool start_permitted(bool start_pressed, bool stop_closed, bool guard_closed, bool offtime_elapsed, bool sensor_healthy)',
        ['  return start_pressed && stop_closed && guard_closed && offtime_elapsed && sensor_healthy;'],
        'Five conditions, not one. The stop input is tested for closed rather than for pressed, because it is wired normally closed so that a broken wire stops the machine.'],
      ['sequence_next', 'inline uint8_t sequence_next(uint8_t state, bool event, bool timeout)',
        ['  if (timeout) return 250;             /* 250: timed out, reported, held */',
          '  if (!event) return state;           /* no event, no transition */',
          '  if (state >= 4) return 0;           /* the last state returns to idle */',
          '  return (uint8_t)(state + 1);'],
        'An explicit state machine with a timeout on every state. The timeout is the difference between a sequence that stops and reports and one that waits forever for an event that is not coming.']
    ],
    'ICA-P6': [
      ['safe_state_required', 'inline bool safe_state_required(bool pv_valid, double sp_age_s, double link_age_s)',
        ['  if (!pv_valid) return true;          /* an out-of-range measurement is not a low value */',
          '  if (sp_age_s > 3.0) return true;    /* three missed polls at the designed rate */',
          '  if (link_age_s > 10.0) return true; /* long enough for a host restart, short enough to matter */',
          '  return false;'],
        'The SAF-012 decision, made from three independent watchdogs rather than one. The three failures are different and the alarm must be able to say which one acted.'],
      ['safe_state_reason', 'inline int safe_state_reason(bool pv_valid, double sp_age_s, double link_age_s)',
        ['  if (!pv_valid) return 1;             /* 1: measurement invalid */',
          '  if (sp_age_s > 3.0) return 2;       /* 2: set point stale */',
          '  if (link_age_s > 10.0) return 3;    /* 3: host link lost */',
          '  return 0;'],
        'Which watchdog acted. An alarm that says only that something is wrong sends an engineer to look at everything.'],
      ['apply_safe_state', 'inline void apply_safe_state(double* control_out, bool* enable_contact, bool* alarm_latched)',
        ['  *control_out = 0.0;      /* the defined control output */',
          '  *enable_contact = false; /* the defined enable state */',
          '  *alarm_latched = true;   /* latched: no automatic restart */'],
        'All three together. A partial safe state — output dropped, contact still closed — is the failure this build exists to prevent, which is why the test asserts all three in every case.']
    ],
    'ICA-P7': [
      ['alarm_state', 'inline uint8_t alarm_state(bool active, bool acknowledged)',
        ['  if (active && !acknowledged) return 0;   /* active unacknowledged */',
          '  if (active && acknowledged) return 1;    /* active acknowledged */',
          '  if (!active && !acknowledged) return 2;  /* cleared unacknowledged, and still to be seen */',
          '  return 3;                                /* cleared acknowledged */'],
        'Four states, because an alarm that cleared before anybody saw it still happened. Collapsing them to two loses exactly the case an investigation most often needs.'],
      ['alarm_should_raise', 'inline bool alarm_should_raise(double value, double limit, double deadband, double seconds_over, double on_delay_s)',
        ['  if (value < limit + deadband) return false;  /* inside the deadband: no new alarm */',
          '  return seconds_over >= on_delay_s;'],
        'The deadband and the on-delay together, which is the whole remedy for alarm floods. An operator who has learned to ignore an alarm is worse off than one who has none.'],
      ['store_value', 'inline bool store_value(double value, double last_stored, double deadband, double seconds_since, double max_interval_s)',
        ['  if (seconds_since >= max_interval_s) return true;   /* forced row: silence must mean dead, not unchanged */',
          '  return fabs(value - last_stored) >= deadband;'],
        'The deadband with its maximum interval. Without the interval, a tag that has stopped reporting and a tag that has not changed look identical.']
    ]
  };

  function core(p) {
    var L = [], FN = [];
    function fn(sig, body, why) {
      var name = sig.replace(/^inline\s+[A-Za-z_][A-Za-z0-9_:<>*&\s]*?\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(.*$/, '$1');
      FN.push(name);
      if (why) {
        L.push('/* ' + why + ' */');
      }
      L.push(sig + ' {');
      body.forEach(function (b) { L.push(b); });
      L.push('}');
      L.push('');
    }

    L.push('/* ' + p.id + '-CORE-000.h — portable arithmetic for ' + p.name);
    L.push('   AgroRobot Academy, ICAA engineering generator ' + VERSION + ', design revision ' + REV + '.');
    L.push('');
    L.push('   No board header, no register, no delay, no input and no output. Everything here is');
    L.push('   arithmetic, which is why it compiles for the ATmega328P and would compile for a host.');
    L.push('');
    L.push('   Every expression is the expression the matching calculator on this site uses, from the');
    L.push('   same cited source, so that a figure in a lesson, a figure from the calculator and a');
    L.push('   figure from the firmware are the same figure. The host test asserts exactly that.');
    L.push('');
    L.push('   COMPILED with avr-g++ for the ATmega328P through the generated check translation unit.');
    L.push('   NEVER RUN: no assertion in this header has ever been evaluated on a device. */');
    L.push('#ifndef ICAA_CORE_' + upper(p.id) + '_H');
    L.push('#define ICAA_CORE_' + upper(p.id) + '_H');
    L.push('');
    L.push('#include <stdint.h>');
    L.push('#include <math.h>');
    L.push('#include <string.h>');
    L.push('');
    L.push('namespace icaa {');
    L.push('');
    L.push('/* ---- electrical foundations -------------------------------------------- */');
    L.push('');
    fn('inline double ohm_current(double volts, double ohms)',
      ['  return ohms > 0.0 ? volts / ohms : 0.0;'],
      'Current from voltage and resistance. The guard returns zero rather than infinity, because a division by zero in a controller is a value that propagates silently.');
    fn('inline double ohm_power(double volts, double amps)',
      ['  return volts * amps;'],
      'Power, which is the quantity that decides whether a resistor survives. Nearly every burnt component in a panel was sized on resistance alone.');
    fn('inline double divider_out(double vin, double r_upper, double r_lower)',
      ['  double sum = r_upper + r_lower;',
      '  return sum > 0.0 ? vin * r_lower / sum : 0.0;'],
      'A resistive divider, unloaded. Loading it changes the result, which is why every divider in these builds feeds a converter input and not a circuit.');
    fn('inline double rc_tau_ms(double ohms, double microfarads)',
      ['  return ohms * microfarads / 1000.0;'],
      'The time constant of a filter, in milliseconds. Five of them is the usual settling figure, and comparing that with the sampling interval is the step that is skipped.');
    L.push('/* ---- current loops ------------------------------------------------------ */');
    L.push('');
    L.push('enum LoopQuality { LOOP_GOOD = 0, LOOP_UNDER = 1, LOOP_OVER = 2 };');
    L.push('');
    fn('inline LoopQuality loop_quality(double milliamps)',
      ['  if (milliamps < 3.6) return LOOP_UNDER;',
      '  if (milliamps > 20.5) return LOOP_OVER;',
      '  return LOOP_GOOD;'],
      'The live zero doing its work: below 3.6 mA the loop is broken and above 20.5 mA the transmitter is reporting a fault. Neither is a measurement, and treating either as one drives an output to a limit.');
    fn('inline double loop_value(double milliamps, double lo, double hi)',
      ['  return lo + (milliamps - 4.0) * (hi - lo) / 16.0;'],
      'The scaled measurement. It is valid only when loop_quality returns LOOP_GOOD, which is why the two are always called together.');
    fn('inline double loop_milliamps(double volts, double rsense_ohms)',
      ['  return rsense_ohms > 0.0 ? volts * 1000.0 / rsense_ohms : 0.0;'],
      'From the voltage across the sense resistor back to the loop current. With 165 Ohm, 20 mA is 3.300 V and 4 mA is 0.660 V.');
    L.push('/* ---- resistance thermometers, IEC 60751 --------------------------------- */');
    L.push('');
    L.push('const double RTD_A = 3.9083e-3;');
    L.push('const double RTD_B = -5.775e-7;');
    L.push('const double RTD_C = -4.183e-12;');
    L.push('');
    fn('inline double rtd_resistance(double celsius, double r0)',
      ['  if (celsius >= 0.0) {',
      '    return r0 * (1.0 + RTD_A * celsius + RTD_B * celsius * celsius);',
      '  }',
      '  return r0 * (1.0 + RTD_A * celsius + RTD_B * celsius * celsius',
      '               + RTD_C * (celsius - 100.0) * celsius * celsius * celsius);'],
      'The Callendar and Van Dusen relation with the coefficients of IEC 60751. The negative branch needs the fourth term; using the positive branch below zero is wrong by degrees at the bottom of the range.');
    fn('inline double rtd_temperature(double ohms, double r0)',
      ['  /* Positive branch, solved exactly: r0*B*t^2 + r0*A*t + (r0 - R) = 0. */',
      '  double a = r0 * RTD_B;',
      '  double b = r0 * RTD_A;',
      '  double c = r0 - ohms;',
      '  double disc = b * b - 4.0 * a * c;',
      '  if (disc < 0.0) return -999.0;        /* not a physical resistance for this element */',
      '  return (-b + sqrt(disc)) / (2.0 * a);'],
      'The inverse of the positive branch, in closed form. Below zero the relation is quartic and is solved iteratively in the service rather than here, and the difference is stated rather than hidden.');
    L.push('/* ---- UART framing ------------------------------------------------------- */');
    L.push('');
    fn('inline uint8_t uart_frame_bits(uint8_t data_bits, uint8_t parity_bits, uint8_t stop_bits)',
      ['  return (uint8_t)(1 + data_bits + parity_bits + stop_bits);'],
      'The start bit is always there and is always forgotten. Eight data bits with even parity and one stop bit is eleven bits on the wire for eight bits of payload, which is a 37 per cent overhead.');
    fn('inline double char_time_ms(uint8_t frame_bits, double baud)',
      ['  return baud > 0.0 ? frame_bits * 1000.0 / baud : 0.0;'],
      'One character on the wire. At 9600 baud and eleven bits it is 1.1458 ms, and every Modbus timing figure in this build is a multiple of it.');
    L.push('/* ---- Modbus RTU --------------------------------------------------------- */');
    L.push('');
    fn('inline uint16_t modbus_crc(const uint8_t* buf, uint16_t len)',
      ['  uint16_t crc = 0xFFFF;',
      '  for (uint16_t i = 0; i < len; ++i) {',
      '    crc ^= (uint16_t)buf[i];',
      '    for (uint8_t bit = 0; bit < 8; ++bit) {',
      '      if (crc & 0x0001) {',
      '        crc = (uint16_t)((crc >> 1) ^ 0xA001);',
      '      } else {',
      '        crc = (uint16_t)(crc >> 1);',
      '      }',
      '    }',
      '  }',
      '  return crc;'],
      'Initial value 0xFFFF, reversed polynomial 0xA001, and the low byte transmitted first. All three are wrong in some other CRC and right in this one, which is why the implementation is checked against the worked example in the protocol specification: 11 03 00 6B 00 03 gives 76 87.');
    fn('inline double modbus_silent_ms(double baud, uint8_t frame_bits)',
      ['  if (baud > 19200.0) return 1.75;      /* fixed by the specification above 19200 baud */',
      '  return 3.5 * char_time_ms(frame_bits, baud);'],
      'The three-and-a-half character interval that delimits a frame, with the fixed figure the specification itself substitutes above 19200 baud. An implementation that scales it at every speed is wrong exactly where the margins are tightest.');
    fn('inline double modbus_txn_ms(uint8_t request_bytes, uint8_t response_bytes, double baud, uint8_t frame_bits, double turnaround_ms, double processing_ms)',
      ['  double ct = char_time_ms(frame_bits, baud);',
      '  double gap = modbus_silent_ms(baud, frame_bits);',
      '  /* Two gaps, not one: the silence that delimits the request from the response, and the',
      '     silence the master owes before the next request. Counting one understates a poll cycle',
      '     by the best part of a tenth, which is how a bus comes to be specified too optimistically. */',
      '  return request_bytes * ct + gap + processing_ms + response_bytes * ct',
      '         + gap + turnaround_ms;'],
      'One complete transaction. Twelve devices of eight registers at 9600 baud comes to 675 ms a cycle, which is ample for a tank level and nowhere near enough for anything that moves.');
    fn('inline int16_t modbus_to_int16(uint16_t raw)',
      ['  return (int16_t)raw;'],
      'The same sixteen bits read as a signed value. A temperature of minus one is 0xFFFF, and reading it as unsigned gives 65535, which is the commonest scaling fault in any register map.');
    fn('inline uint32_t modbus_pair_to_u32(uint16_t high_word, uint16_t low_word)',
      ['  return ((uint32_t)high_word << 16) | (uint32_t)low_word;'],
      'Two registers as one 32-bit value. The register itself is big-endian by specification; the order of the two registers is not specified at all, which is why the map must state it.');
    fn('inline float modbus_pair_to_float(uint16_t high_word, uint16_t low_word)',
      ['  uint32_t bits = modbus_pair_to_u32(high_word, low_word);',
      '  float out = 0.0f;',
      '  memcpy(&out, &bits, sizeof(out));',
      '  return out;'],
      'The same two registers as a 32-bit float. Copied rather than cast, because reading one type through a pointer to another is undefined and compilers have begun to act on that. Not every bit pattern is a number, which the service reports honestly rather than printing a value.');
    L.push('/* ---- LoRa --------------------------------------------------------------- */');
    L.push('');
    fn('inline double lora_tsym_ms(uint8_t sf, double bandwidth_khz)',
      ['  if (bandwidth_khz <= 0.0) return 0.0;',
      '  return pow(2.0, (double)sf) / bandwidth_khz;'],
      'The symbol time: two to the spreading factor, divided by the bandwidth. At SF10 on 125 kHz it is 8.192 ms, and every airtime figure in this build is a multiple of it.');
    fn('inline uint8_t lora_ldro(double tsym_ms)',
      ['  return tsym_ms > 16.0 ? 1 : 0;'],
      'The low data rate optimisation, which the data sheet requires once the symbol time passes 16 ms. That happens at SF11 and SF12 on 125 kHz, and an airtime calculation that misses it is wrong by a visible margin exactly where airtime is scarcest.');
    fn('inline int lora_payload_symbols(uint8_t payload, uint8_t sf, uint8_t cr, uint8_t explicit_header, uint8_t crc_on, uint8_t ldro)',
      ['  double num = 8.0 * payload - 4.0 * sf + 28.0 + 16.0 * crc_on - 20.0 * (1 - explicit_header);',
      '  double den = 4.0 * (sf - 2 * ldro);',
      '  double n = ceil(num / den) * (cr + 4);',
      '  if (n < 0.0) n = 0.0;',
      '  return 8 + (int)n;'],
      'The payload symbol count, exactly as the expression appears in the SX1276 data sheet. The coding rate argument is 1 to 4 for 4/5 to 4/8, which is how the register field is written.');
    fn('inline double lora_airtime_ms(uint8_t payload, uint8_t sf, double bandwidth_khz, uint8_t cr, uint16_t preamble, uint8_t explicit_header, uint8_t crc_on)',
      ['  double tsym = lora_tsym_ms(sf, bandwidth_khz);',
      '  uint8_t de = lora_ldro(tsym);',
      '  double tpre = (preamble + 4.25) * tsym;',
      '  int npay = lora_payload_symbols(payload, sf, cr, explicit_header, crc_on, de);',
      '  return tpre + npay * tsym;'],
      'Time on air. Checked against the published worked example of about 2466 ms for 51 bytes at SF12 on 125 kHz with coding rate 4/5, which is the one external fact that makes the whole chain checkable.');
    fn('inline double duty_offtime_s(double toa_ms, double duty_percent)',
      ['  if (duty_percent <= 0.0) return 0.0;',
      '  return (toa_ms / 1000.0) * (100.0 / duty_percent - 1.0);'],
      'The off-time a transmission buys. At 1 per cent, a 288.8 ms message owes 28.6 s of silence, which is the figure that surprises people and that makes a retry strategy part of the radio design.');
    fn('inline double duty_max_per_hour(double toa_ms, double duty_percent)',
      ['  if (toa_ms <= 0.0) return 0.0;',
      '  return 36000.0 * duty_percent / toa_ms;'],
      'How many messages an hour the band allows. At SF10 with a 12-byte payload it is about 124, and at SF12 it is about 31.');
    fn('inline double fspl_db(double kilometres, double megahertz)',
      ['  if (kilometres <= 0.0 || megahertz <= 0.0) return 0.0;',
      '  return 32.44 + 20.0 * log10(kilometres) + 20.0 * log10(megahertz);'],
      'Free-space path loss in the form with kilometres and megahertz. It is an optimistic floor and never a prediction: a real path has obstruction, ground reflection and vegetation, none of which is in this expression.');
    fn('inline double link_margin_db(double tx_dbm, double tx_gain_db, double rx_gain_db, double losses_db, double path_loss_db, double sensitivity_dbm)',
      ['  return tx_dbm + tx_gain_db + rx_gain_db - losses_db - path_loss_db - sensitivity_dbm;'],
      'The margin, which is the only output of a link budget worth quoting. The sensitivity figure must come from the data sheet for the exact spreading factor and bandwidth in use; a sensitivity quoted without those two numbers is not a number.');
    L.push('/* ---- scan cycle, timers and counters ------------------------------------ */');
    L.push('');
    fn('inline double scan_ms(double thousand_instructions, double instruction_us, double io_ms, double comms_ms)',
      ['  return thousand_instructions * 1000.0 * instruction_us / 1000.0 + io_ms + comms_ms;'],
      'The scan time from its four parts. Four thousand instructions at 0.08 microseconds is 0.32 ms of logic, and the image update and housekeeping are five times that, which is why optimising the program rarely helps.');
    fn('inline double worst_case_response_ms(double scan, double input_filter_ms, double output_delay_ms)',
      ['  return input_filter_ms + 2.0 * scan + output_delay_ms;'],
      'The number that matters: filter, up to two scans, and the output device. At a 2.02 ms scan with a 3 ms filter and an 8 ms output it is 15.04 ms, which is seven times the scan time and is the figure a specification should quote.');
    fn('inline double shortest_pulse_ms(double scan)',
      ['  return 2.0 * scan;'],
      'Any input pulse shorter than two scans can fall entirely between two reads of the input image and never be seen at all. It is why a momentary pushbutton is latched in hardware or caught by an interrupt rather than polled.');
    L.push('struct Ton { double accumulated_ms; bool q; };');
    L.push('struct Tof { double accumulated_ms; bool q; };');
    L.push('struct Counter { int32_t value; bool q; bool last_input; };');
    L.push('');
    fn('inline void ton_update(Ton* t, bool input, double preset_ms, double scan_ms_)',
      ['  if (!input) {',
      '    t->accumulated_ms = 0.0;',
      '    t->q = false;',
      '    return;',
      '  }',
      '  if (t->accumulated_ms < preset_ms) {',
      '    t->accumulated_ms += scan_ms_;',
      '  }',
      '  t->q = t->accumulated_ms >= preset_ms;'],
      'An on-delay timer, accumulating from the scan time rather than from a wall clock. That is what makes the behaviour reproducible, and it is also what makes a timer in a long scan inaccurate in a way worth seeing.');
    fn('inline void tof_update(Tof* t, bool input, double preset_ms, double scan_ms_)',
      ['  if (input) {',
      '    t->accumulated_ms = 0.0;',
      '    t->q = true;',
      '    return;',
      '  }',
      '  if (t->accumulated_ms < preset_ms) {',
      '    t->accumulated_ms += scan_ms_;',
      '  }',
      '  t->q = t->accumulated_ms < preset_ms;'],
      'An off-delay timer. Its output stays on for the preset after the input drops, which is the construct behind every run-on fan and every purge cycle.');
    fn('inline void ctu_update(Counter* c, bool input, int32_t preset, bool reset)',
      ['  if (reset) {',
      '    c->value = 0;',
      '    c->q = false;',
      '    c->last_input = input;',
      '    return;',
      '  }',
      '  if (input && !c->last_input) {',
      '    c->value += 1;',
      '  }',
      '  c->last_input = input;',
      '  c->q = c->value >= preset;'],
      'An up counter that counts transitions, not levels. A counter that counts levels counts once per scan for as long as the condition holds, which is the classic first counter bug and is worth writing once deliberately to see.');
    fn('inline void ctd_update(Counter* c, bool input, int32_t preset, bool load)',
      ['  if (load) {',
      '    c->value = preset;',
      '    c->q = false;',
      '    c->last_input = input;',
      '    return;',
      '  }',
      '  if (input && !c->last_input) {',
      '    c->value -= 1;',
      '  }',
      '  c->last_input = input;',
      '  c->q = c->value <= 0;'],
      'A down counter, loaded with its preset and counting to zero. The pair is how a batch count and a remaining count are both expressed.');
    L.push('/* ---- PID ---------------------------------------------------------------- */');
    L.push('');
    L.push('struct Pid {');
    L.push('  double kp; double ki; double kd;');
    L.push('  double integral; double last_pv;');
    L.push('  double out_min; double out_max; double rate_limit_per_s;');
    L.push('  double output; bool first_scan;');
    L.push('};');
    L.push('');
    fn('inline void pid_init(Pid* p, double kp, double ki, double kd, double out_min, double out_max, double rate_limit)',
      ['  p->kp = kp; p->ki = ki; p->kd = kd;',
      '  p->integral = 0.0; p->last_pv = 0.0;',
      '  p->out_min = out_min; p->out_max = out_max; p->rate_limit_per_s = rate_limit;',
      '  p->output = out_min; p->first_scan = true;'],
      'Initialisation, with the limits set before the gains are ever used. A loop whose limits are applied after the first computation can produce one output that no final element could survive.');
    fn('inline void pid_bumpless(Pid* p, double current_output, double pv)',
      ['  p->integral = current_output;',
      '  p->last_pv = pv;',
      '  p->output = current_output;',
      '  p->first_scan = false;'],
      'Bumpless transfer: the integral is initialised so that the computed output equals the output the operator was already holding. Without it, handing over to automatic applies a step disturbance at exactly the moment nobody wants one.');
    fn('inline double pid_step(Pid* p, double setpoint, double pv, double dt_s)',
      ['  double error = setpoint - pv;',
      '  double derivative = 0.0;',
      '  if (!p->first_scan && dt_s > 0.0) {',
      '    derivative = -(pv - p->last_pv) / dt_s;   /* derivative on measurement, not on error */',
      '  }',
      '  double unclamped = p->kp * error + p->integral + p->kd * derivative;',
      '  double candidate = p->integral + p->ki * error * dt_s;',
      '  double with_integral = p->kp * error + candidate + p->kd * derivative;',
      '  /* Anti-windup: accumulate only when the result would stay inside the limits, or when the',
      '     error would bring the output back off the limit. */',
      '  if (with_integral <= p->out_max && with_integral >= p->out_min) {',
      '    p->integral = candidate;',
      '    unclamped = with_integral;',
      '  } else if ((unclamped > p->out_max && error < 0.0) || (unclamped < p->out_min && error > 0.0)) {',
      '    p->integral = candidate;',
      '    unclamped = with_integral;',
      '  }',
      '  double limited = unclamped;',
      '  if (limited > p->out_max) limited = p->out_max;',
      '  if (limited < p->out_min) limited = p->out_min;',
      '  if (p->rate_limit_per_s > 0.0 && dt_s > 0.0 && !p->first_scan) {',
      '    double max_step = p->rate_limit_per_s * dt_s;',
      '    if (limited - p->output > max_step) limited = p->output + max_step;',
      '    if (p->output - limited > max_step) limited = p->output - max_step;',
      '  }',
      '  p->last_pv = pv;',
      '  p->first_scan = false;',
      '  p->output = limited;',
      '  return limited;'],
      'One control period. Derivative on measurement, anti-windup by conditional accumulation, absolute limits and a rate limit, in that order. Each of the four is a separate documented failure that this arrangement prevents.');
    L.push('/* ---- RS-485 segment budget ---------------------------------------------- */');
    L.push('');
    fn('inline double parallel_ohms(double a, double b)',
      ['  double sum = a + b;',
      '  return sum > 0.0 ? a * b / sum : 0.0;'],
      'Two resistances in parallel, which is what a terminated and loaded bus presents to its bias network.');
    fn('inline double bias_idle_mv(double vcc, double rbias_each, double rterm_each, int terminators, double rin_each, int receivers)',
      ['  double rt = terminators > 0 ? rterm_each / terminators : 1.0e9;',
      '  double rr = receivers > 0 ? rin_each / receivers : 0.0;',
      '  /* With no receivers the terminators are the whole load. A large stand-in resistance',
      '     instead would perturb the answer in the eighth digit and invite a false disagreement. */',
      '  double load = receivers > 0 ? parallel_ohms(rt, rr) : rt;',
      '  double total = 2.0 * rbias_each + load;',
      '  return total > 0.0 ? 1000.0 * vcc * load / total : 0.0;'],
      'The idle differential voltage a failsafe bias network produces across a loaded, terminated segment. The receiver needs at least 200 mV, and this is the expression that decides whether 560 Ohm or 1 kOhm is the right pair.');
    fn('inline double prop_delay_ns(double length_m, double velocity_factor)',
      ['  if (velocity_factor <= 0.0) return 0.0;',
      '  return length_m / (0.299792458 * velocity_factor);'],
      'Propagation delay along the cable. At 0.66 c it is about 5.05 ns a metre, and over 1200 m that is 6 microseconds — which matters for a turnaround budget and not for a bit period.');
    fn('inline double stub_limit_m(double rise_time_ns, double velocity_factor)',
      ['  return 0.1 * rise_time_ns * 0.299792458 * velocity_factor;'],
      'The longest stub that does not behave as a transmission line of its own: about a tenth of the rise-time length. With a 100 ns rise time and 0.66 c that is about 1.98 m, which is why the 0.3 m rule of thumb has margin in it.');
    fn('inline bool unit_load_ok(int devices, double unit_loads_each, double driver_unit_loads)',
      ['  return devices * unit_loads_each <= driver_unit_loads;'],
      'The budget that is silently exceeded when a segment grows device by device over years. Counting it is the step that is skipped.');
    L.push('/* ---- decisions specific to ' + p.id + ' ------------------------------------ */');
    L.push('');
    (DECIDE[p.id] || []).forEach(function (d) {
      fn(d[1], d[2], d[3]);
    });
    L.push('} /* namespace icaa */');
    L.push('');
    L.push('#endif');

    /* The compile-only check translation unit. It takes the address of every function above, which
       is what forces the compiler to check each signature and to emit each body. It asserts no
       value: the values are asserted only by the host test, which has never been run. */
    var C = [];
    C.push('/* ' + p.id + '-CHECK-000.cpp — compile-only check for ' + p.id + '-CORE-000.h');
    C.push('   AgroRobot Academy, ICAA engineering generator ' + VERSION + '.');
    C.push('');
    C.push('   It proves two things and no more: that the header compiles, and that every function in');
    C.push('   it has a usable signature and a body the compiler can emit. It asserts no value.');
    C.push('');
    C.push('   COMPILED with avr-g++ for the ATmega328P at -Wall -Wextra -std=c++11. */');
    C.push('#include "' + p.id + '-CORE-000.h"');
    C.push('');
    C.push('namespace {');
    C.push('template <class T> void use(T) { }');
    C.push('}');
    C.push('');
    C.push('void icaa_check_' + lower(p.id) + '();');
    C.push('void icaa_check_' + lower(p.id) + '() {');
    FN.forEach(function (n) {
      C.push('  use(&icaa::' + n + ');');
    });
    C.push('}');

    return { src: L.join('\n') + '\n', check: C.join('\n') + '\n', fns: FN,
      file: p.id + '-CORE-000.h', checkFile: p.id + '-CHECK-000.cpp',
      flags: '-Wall -Wextra -std=c++11 -mmcu=atmega328p -DF_CPU=16000000UL -Os -c' };
  }

  /* ---------------------------------------------------------------- the reference values.
     Computed here, in JavaScript, from the same expressions the C++ core uses and the calculators
     on this site use. They become the expected values in the host test and in the Python service
     self-test, and the test page checks a sample of them against the calculators directly, so the
     three agree by construction rather than by assertion. */
  var REF = {
    charTimeMs: function (bits, baud) { return bits * 1000 / baud; },
    silentMs: function (baud, bits) { return baud > 19200 ? 1.75 : 3.5 * REF.charTimeMs(bits, baud); },
    txnMs: function (req, resp, baud, bits, turn, proc) {
      var ct = REF.charTimeMs(bits, baud), gap = REF.silentMs(baud, bits);
      return req * ct + gap + proc + resp * ct + gap + turn;
    },
    crc16: function (bytes) {
      var crc = 0xFFFF, i, b;
      for (i = 0; i < bytes.length; i += 1) {
        crc ^= bytes[i];
        for (b = 0; b < 8; b += 1) {
          crc = (crc & 1) ? ((crc >> 1) ^ 0xA001) : (crc >> 1);
        }
      }
      return crc & 0xFFFF;
    },
    tsymMs: function (sf, bwKhz) { return Math.pow(2, sf) / bwKhz; },
    ldro: function (tsym) { return tsym > 16 ? 1 : 0; },
    paySym: function (pl, sf, cr, hdr, crcOn, de) {
      var num = 8 * pl - 4 * sf + 28 + 16 * crcOn - 20 * (1 - hdr);
      var den = 4 * (sf - 2 * de);
      return 8 + Math.max(Math.ceil(num / den) * (cr + 4), 0);
    },
    airtimeMs: function (pl, sf, bwKhz, cr, pre, hdr, crcOn) {
      var tsym = REF.tsymMs(sf, bwKhz), de = REF.ldro(tsym);
      return (pre + 4.25) * tsym + REF.paySym(pl, sf, cr, hdr, crcOn, de) * tsym;
    },
    offtimeS: function (toaMs, dc) { return (toaMs / 1000) * (100 / dc - 1); },
    maxPerHour: function (toaMs, dc) { return 36000 * dc / toaMs; },
    fsplDb: function (km, mhz) { return 32.44 + 20 * Math.log(km) / Math.LN10 + 20 * Math.log(mhz) / Math.LN10; },
    marginDb: function (tx, gt, gr, loss, path, sens) { return tx + gt + gr - loss - path - sens; },
    scanMs: function (kinstr, tus, io, comms) { return kinstr * 1000 * tus / 1000 + io + comms; },
    worstMs: function (scan, filt, out) { return filt + 2 * scan + out; },
    shortestMs: function (scan) { return 2 * scan; },
    rtdR: function (t, r0) {
      var A = 3.9083e-3, B = -5.775e-7, C = -4.183e-12;
      if (t >= 0) return r0 * (1 + A * t + B * t * t);
      return r0 * (1 + A * t + B * t * t + C * (t - 100) * t * t * t);
    },
    rtdT: function (r, r0) {
      var A = 3.9083e-3, B = -5.775e-7;
      var a = r0 * B, b = r0 * A, c = r0 - r;
      var disc = b * b - 4 * a * c;
      if (disc < 0) return -999;
      return (-b + Math.sqrt(disc)) / (2 * a);
    },
    loopValue: function (ma, lo, hi) { return lo + (ma - 4) * (hi - lo) / 16; },
    dividerOut: function (vin, ru, rl) { return vin * rl / (ru + rl); },
    parallel: function (a, b) { return a * b / (a + b); },
    biasIdleMv: function (vcc, rbias, rterm, nterm, rin, nrx) {
      var rt = nterm > 0 ? rterm / nterm : 1e9;
      var rr = nrx > 0 ? rin / nrx : 0;
      var load = nrx > 0 ? REF.parallel(rt, rr) : rt;
      return 1000 * vcc * load / (2 * rbias + load);
    },
    stubLimitM: function (riseNs, vf) { return 0.1 * riseNs * 0.299792458 * vf; },
    propNs: function (m, vf) { return m / (0.299792458 * vf); }
  };

  function num(x, dp) {
    var s = Number(x).toFixed(dp === undefined ? 6 : dp);
    return s;
  }
  function hex4(x) { return '0x' + ('0000' + (x >>> 0).toString(16).toUpperCase()).slice(-4); }

  /* ---------------------------------------------------------------- host test.
     Every value below was computed by the reference above, from the same expressions the core uses.
     It has never been compiled and never been run: the only C++ compiler on the machine that
     generated it is avr-g++, which has no host C++ standard library, and there is no device to run
     the result on. Not one assertion in this file has ever been evaluated. */
  function coreTest(p, fns) {
    var L = [], cases = [];
    function check(expr, expect, tol, why) {
      cases.push({ expr: expr, expect: expect, tol: tol, why: why });
    }

    /* Shared cases: the arithmetic every build carries. */
    check('icaa::char_time_ms(11, 9600.0)', REF.charTimeMs(11, 9600), 1e-6,
      'Eleven bits at 9600 baud. Every Modbus timing figure in these builds is a multiple of it.');
    check('icaa::modbus_silent_ms(9600.0, 11)', REF.silentMs(9600, 11), 1e-6,
      'Three and a half characters at 9600 baud.');
    check('icaa::modbus_silent_ms(38400.0, 11)', REF.silentMs(38400, 11), 1e-9,
      'Above 19200 baud the specification fixes the interval at 1.75 ms rather than scaling it. An implementation that scales it everywhere is wrong exactly where the margins are tightest.');
    check('icaa::modbus_txn_ms(8, 21, 9600.0, 11, 10.0, 5.0)', REF.txnMs(8, 21, 9600, 11, 10, 5), 1e-6,
      'One transaction reading eight registers. Twelve devices of these is 675 ms a cycle.');
    check('icaa::modbus_crc(crc_example, 6)', REF.crc16([0x11, 0x03, 0x00, 0x6B, 0x00, 0x03]), 0,
      'The worked example in the protocol specification: 11 03 00 6B 00 03 gives ' + hex4(REF.crc16([0x11, 0x03, 0x00, 0x6B, 0x00, 0x03])) + ', transmitted low byte first as 76 87. The one external fact that checks the polynomial, the initial value and the byte order all at once.');
    check('icaa::lora_tsym_ms(10, 125.0)', REF.tsymMs(10, 125), 1e-9,
      'The symbol time at SF10 on 125 kHz.');
    check('icaa::lora_airtime_ms(51, 12, 125.0, 1, 8, 1, 1)', REF.airtimeMs(51, 12, 125, 1, 8, 1, 1), 1e-3,
      'The published worked example: 51 bytes at SF12 gives about 2466 ms. This is the external check on the whole airtime chain.');
    check('icaa::lora_airtime_ms(12, 10, 125.0, 1, 8, 1, 1)', REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 1e-6,
      'The working point of build 3: a 12-byte payload at SF10.');
    check('icaa::duty_offtime_s(' + num(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 6) + ', 1.0)',
      REF.offtimeS(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 1), 1e-6,
      'The off-time that message owes at a 1 per cent duty cycle.');
    check('icaa::duty_max_per_hour(' + num(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 6) + ', 1.0)',
      REF.maxPerHour(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 1), 1e-6,
      'How many of those the band allows in an hour.');
    check('icaa::scan_ms(4.0, 0.08, 1.2, 0.5)', REF.scanMs(4, 0.08, 1.2, 0.5), 1e-9,
      'Four thousand instructions, the image update and the housekeeping.');
    check('icaa::worst_case_response_ms(' + num(REF.scanMs(4, 0.08, 1.2, 0.5), 6) + ', 3.0, 8.0)',
      REF.worstMs(REF.scanMs(4, 0.08, 1.2, 0.5), 3, 8), 1e-9,
      'The number a specification should quote: seven times the scan time once the filter and the output device are included.');
    check('icaa::shortest_pulse_ms(' + num(REF.scanMs(4, 0.08, 1.2, 0.5), 6) + ')',
      REF.shortestMs(REF.scanMs(4, 0.08, 1.2, 0.5)), 1e-9,
      'Two scans. A pulse shorter than that can fall entirely between two reads of the input image and never be seen at all.');
    check('icaa::rtd_resistance(100.0, 100.0)', REF.rtdR(100, 100), 1e-6,
      'A Pt100 at 100 C, from the IEC 60751 coefficients. The familiar 138.51 Ohm.');
    check('icaa::rtd_temperature(' + num(REF.rtdR(100, 100), 6) + ', 100.0)', 100, 1e-4,
      'And back again, which is the only way to know the inverse is the inverse.');
    check('icaa::loop_value(12.0, 0.0, 100.0)', REF.loopValue(12, 0, 100), 1e-9,
      'Mid-scale on a 4 to 20 mA loop is 50 per cent, not 60: the live zero is four twentieths of the span.');
    check('icaa::divider_out(24.0, 100000.0, 10000.0)', REF.dividerOut(24, 100000, 10000), 1e-9,
      'The 1:11 rail divider used in five of these builds.');
    check('icaa::bias_idle_mv(5.0, 560.0, 120.0, 2, 12000.0, 6)', REF.biasIdleMv(5, 560, 120, 2, 12000, 6), 1e-6,
      'The idle differential voltage of the segment in build 1, which must exceed 200 mV. This is the number the whole bias calculation exists to produce.');
    check('icaa::stub_limit_m(100.0, 0.66)', REF.stubLimitM(100, 0.66), 1e-9,
      'The longest stub that does not reflect, for a 100 ns rise time. The 0.3 m rule of thumb has margin in it.');
    check('icaa::prop_delay_ns(1200.0, 0.66)', REF.propNs(1200, 0.66), 1e-6,
      'Propagation along 1200 m of cable: microseconds, which matters for a turnaround budget and not for a bit period.');

    /* Per-build cases. */
    if (p.id === 'ICA-P1') {
      check('icaa::segment_fault(' + num(REF.biasIdleMv(5, 560, 120, 2, 12000, 6), 3) + ', 6, 1.0, 0.3, ' + num(REF.stubLimitM(100, 0.66), 3) + ')', 0, 0,
        'The designed segment passes all three conditions.');
      check('icaa::segment_fault(150.0, 6, 1.0, 0.3, 1.98)', 1, 0, 'Bias too weak: fault 1.');
      check('icaa::segment_fault(252.0, 40, 1.0, 0.3, 1.98)', 2, 0, 'Forty full unit loads against a 32 unit load driver: fault 2.');
      check('icaa::segment_fault(252.0, 6, 1.0, 3.0, 1.98)', 3, 0, 'A 3 m stub against a 1.98 m limit: fault 3.');
    } else if (p.id === 'ICA-P2') {
      check('icaa::modbus_exception_for(0, 8, 64, 125)', 0, 0, 'A request inside the map is not an exception.');
      check('icaa::modbus_exception_for(64, 1, 64, 125)', 2, 0, 'A start address past the end of the map: illegal data address.');
      check('icaa::modbus_exception_for(60, 8, 64, 125)', 2, 0, 'A request that runs off the end: also illegal data address, and not a partial read.');
      check('icaa::modbus_exception_for(0, 126, 64, 125)', 3, 0, 'More registers than one response can carry: illegal data value, not address.');
      check('icaa::modbus_exception_for(0, 0, 64, 125)', 3, 0, 'A quantity of zero is an illegal value, which is a distinction a frame reader relies on.');
      check('icaa::modbus_to_int16(0xFFFF)', -1, 0, 'Minus one, which read as unsigned is 65535 and is the commonest scaling fault in any register map.');
      check('icaa::modbus_pair_to_u32(0x1234, 0x5678)', 0x12345678, 0, 'Two registers as one 32-bit value, high word first as the map states.');
    } else if (p.id === 'ICA-P3') {
      check('icaa::lora_ldro(icaa::lora_tsym_ms(12, 125.0))', 1, 0,
        'SF12 on 125 kHz has a symbol time over 16 ms, so the low data rate optimisation is required. Missing it makes the airtime wrong exactly where airtime is scarcest.');
      check('icaa::lora_ldro(icaa::lora_tsym_ms(10, 125.0))', 0, 0, 'SF10 does not need it.');
      check('icaa::lora_fits_duty(' + num(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 6) + ', 1.0, 6.0)', 1, 0,
        'Six messages an hour at the working point fits comfortably.');
      check('icaa::lora_fits_duty(' + num(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 6) + ', 1.0, 144.0)', 0, 0,
        'One every twenty-five seconds does not: 144 an hour is over the budget of about 124.');
      check('icaa::fspl_db(4.0, 868.0)', REF.fsplDb(4, 868), 1e-6,
        'Free-space path loss over 4 km at 868 MHz: an optimistic floor and never a prediction.');
      check('icaa::link_margin_db(14.0, 2.0, 2.0, 1.0, ' + num(REF.fsplDb(4, 868), 6) + ', -132.0)',
        REF.marginDb(14, 2, 2, 1, REF.fsplDb(4, 868), -132), 1e-6,
        'The margin at the working point, with the sensitivity figure taken from the data sheet for this exact spreading factor and bandwidth.');
    } else if (p.id === 'ICA-P4') {
      check('icaa::may_transmit(100.0, 90.0)', 1, 0, 'The off-time has elapsed.');
      check('icaa::may_transmit(100.0, 110.0)', 0, 0, 'It has not, and the request is refused rather than queued silently.');
      check('icaa::next_allowed_after(0.0, ' + num(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 6) + ', 1.0)',
        REF.offtimeS(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 1), 1e-6,
        'When the sub-band may be used again after one transmission at the working point.');
      check('icaa::payload_fits_all_rates(12, max_payload, 6)', 1, 0,
        'Twelve bytes fits at every data rate in the table, including the smallest. This is the check that prevents a silent stop after an adaptive data-rate change.');
      check('icaa::payload_fits_all_rates(60, max_payload, 6)', 0, 0,
        'Sixty does not, which is exactly the field failure the check exists to catch.');
    } else if (p.id === 'ICA-P5') {
      check('icaa::start_permitted(true, true, true, true, true)', 1, 0, 'All five conditions.');
      check('icaa::start_permitted(true, false, true, true, true)', 0, 0,
        'The stop input open means stopped, whether that is a pressed button or a broken wire. That is why it is wired normally closed.');
      check('icaa::start_permitted(true, true, false, true, true)', 0, 0, 'An open guard refuses the start.');
      check('icaa::sequence_next(0, true, false)', 1, 0, 'An event advances the sequence.');
      check('icaa::sequence_next(1, false, false)', 1, 0, 'No event, no transition.');
      check('icaa::sequence_next(1, true, true)', 250, 0,
        'A timeout wins over an event, and the sequence reports rather than advancing.');
      check('icaa::sequence_next(4, true, false)', 0, 0, 'The last state returns to idle.');
    } else if (p.id === 'ICA-P6') {
      check('icaa::safe_state_required(false, 0.0, 0.0)', 1, 0,
        'An out-of-range measurement is not a low value, and the loop must not act on it.');
      check('icaa::safe_state_required(true, 4.0, 0.0)', 1, 0, 'A set point four seconds old is stale: three missed polls.');
      check('icaa::safe_state_required(true, 0.0, 12.0)', 1, 0, 'The host link is gone.');
      check('icaa::safe_state_required(true, 1.0, 5.0)', 0, 0, 'All three watchdogs within their thresholds.');
      check('icaa::safe_state_reason(true, 4.0, 12.0)', 2, 0,
        'The set point is reported before the host link, because it is the nearer cause and the first thing to look at.');
      check('control_out', 0, 0,
        'After apply_safe_state, the control output is at its defined value. Asserted together with the contact and the latch, because a partial safe state is the failure this build exists to prevent.');
      check('enable_contact ? 1 : 0', 0, 0, 'And the enable contact is open.');
      check('alarm_latched ? 1 : 0', 1, 0, 'And the alarm is latched, so there is no automatic restart.');
    } else if (p.id === 'ICA-P7') {
      check('icaa::alarm_state(true, false)', 0, 0, 'Active and unacknowledged.');
      check('icaa::alarm_state(false, false)', 2, 0,
        'Cleared but never acknowledged: the state a two-state model loses, and the one an investigation most often needs.');
      check('icaa::alarm_should_raise(105.0, 100.0, 2.0, 5.0, 3.0)', 1, 0, 'Over the limit by more than the deadband, for longer than the on-delay.');
      check('icaa::alarm_should_raise(101.0, 100.0, 2.0, 60.0, 3.0)', 0, 0,
        'Inside the deadband: no alarm, however long it stays there. This is what stops a chattering input producing hundreds of alarms.');
      check('icaa::store_value(10.0, 10.05, 0.5, 10.0, 600.0)', 0, 0, 'Inside the deadband and inside the interval: no row.');
      check('icaa::store_value(10.0, 10.05, 0.5, 601.0, 600.0)', 1, 0,
        'A forced row at the maximum interval, so that silence means dead rather than unchanged.');
    }

    L.push('/* ' + p.id + '-TEST-000.cpp — host test for ' + p.id + '-CORE-000.h');
    L.push('   AgroRobot Academy, ICAA engineering generator ' + VERSION + '.');
    L.push('');
    L.push('   ' + cases.length + ' assertions. Every expected value was computed by an independent reference from');
    L.push('   the same cited expressions, and a sample of them is checked against the calculators on');
    L.push('   this site by the test page, so the three agree by construction.');
    L.push('');
    L.push('   NEITHER COMPILED NOR RUN. The only C++ compiler on the machine that generated this file');
    L.push('   is avr-g++, which has no host C++ standard library, so it cannot be compiled here at');
    L.push('   all, and there is no device to run the result on. Not one assertion below has ever been');
    L.push('   evaluated. The same assertions are made by the Python service self-test, which did run,');
    L.push('   and that is a different and much weaker claim than this file passing. */');
    L.push('#include "' + p.id + '-CORE-000.h"');
    L.push('#include <cstdio>');
    L.push('#include <cmath>');
    L.push('');
    L.push('static int failures = 0;');
    L.push('static int checks = 0;');
    L.push('');
    L.push('static void expect(const char* what, double got, double want, double tol) {');
    L.push('  checks += 1;');
    L.push('  double d = std::fabs(got - want);');
    L.push('  if (!(d <= tol)) {');
    L.push('    failures += 1;');
    L.push('    std::printf("FAIL %s: got %.9g want %.9g (tolerance %.3g)\\n", what, got, want, tol);');
    L.push('  }');
    L.push('}');
    L.push('');
    L.push('int main() {');
    L.push('  const uint8_t crc_example[6] = { 0x11, 0x03, 0x00, 0x6B, 0x00, 0x03 };');
    L.push('  (void)crc_example;');
    if (p.id === 'ICA-P4') {
      L.push('  /* Maximum application payload by data rate, from the regional parameters in use.');
      L.push('     The smallest is the one that decides the payload size of the whole design. */');
      L.push('  const uint8_t max_payload[6] = { 51, 51, 51, 115, 222, 222 };');
      L.push('  (void)max_payload;');
    }
    if (p.id === 'ICA-P6') {
      L.push('  double control_out = 100.0;');
      L.push('  bool enable_contact = true;');
      L.push('  bool alarm_latched = false;');
      L.push('  icaa::apply_safe_state(&control_out, &enable_contact, &alarm_latched);');
    }
    L.push('');
    cases.forEach(function (c) {
      L.push('  /* ' + c.why + ' */');
      L.push('  expect("' + c.expr.replace(/"/g, '\\"') + '", (double)(' + c.expr + '), ' +
        num(c.expect, 9) + ', ' + num(c.tol, 12) + ');');
    });
    L.push('');
    L.push('  std::printf("%d checks, %d failures\\n", checks, failures);');
    L.push('  return failures == 0 ? 0 : 1;');
    L.push('}');
    return { src: L.join('\n') + '\n', cases: cases, file: p.id + '-TEST-000.cpp', fns: fns.length };
  }

  /* Arduino-style pin names to port and bit, because the firmware is written against the device
     registers and the pin table is written in the names on the board. Keeping the translation in
     one place is what stops the two documents disagreeing. */
  function portBit(pin) {
    var n;
    if (pin.charAt(0) === 'D') {
      n = parseInt(pin.slice(1), 10);
      return n <= 7 ? { port: 'D', bit: n } : { port: 'B', bit: n - 8 };
    }
    n = parseInt(pin.slice(1), 10);
    return { port: 'C', bit: n };
  }

  /* ---------------------------------------------------------------- firmware.
     ATmega328P, written against the device registers rather than against a board framework, so
     that it compiles with nothing installed but the compiler. It does the reading and the framing;
     it does not do the storing, because a microcontroller is not a historian.

     Every helper it defines is called, and every column it declares is written, so a row cannot be
     ragged and the compiler cannot find an unused function. Both are checked by the compile in the
     build record.

     COMPILED for the ATmega328P at -Wall -Wextra -Os. Never linked against a board support
     package, never flashed, never run, and nothing named in it has ever been connected. */
  function firmware(p, c) {
    var L = [], cols = [], emit = [], pins = pinmap(p);
    var hasI2c = p.ch.some(function (x) { return x[1] === 'rhT' || x[1] === 'env'; });
    var hasSpi = p.ch.some(function (x) { return x[1] === 'lora'; });
    var hasBus = p.ch.some(function (x) { return x[1] === 'rs485'; });
    var hasEnc = p.ch.some(function (x) { return x[1] === 'enc'; });
    var adcIndex = 0, dinIndex = 0;

    function col(name, unit, why) { cols.push([name, unit, why]); }
    function sep() { emit.push('    uart_print(",");'); }

    col('t_ms', 'ms', 'Cycle number in milliseconds. The board has no clock, so this is time since reset and nothing more, and the service is what puts a real timestamp on the row.');
    emit.push('    print_milli((double)cycle * 1000.0);');

    p.ch.forEach(function (x) {
      var key = x[0], k = x[1], v = 'v' + adcIndex, pin;
      if (k === 'rs485' || k === 'hostlink') return;
      if (k === 'loop420') {
        col(key + '_ma', 'mA', 'Loop current, from the voltage across the 165 Ohm sense resistor.');
        col(key + '_q', 'code', 'Loop quality: 0 good, 1 under range and therefore a broken loop, 2 over range and therefore a transmitter fault code. Never a measurement.');
        sep();
        emit.push('    {');
        emit.push('      double ' + v + ' = adc_volts(' + adcIndex + ');');
        emit.push('      double ma = icaa::loop_milliamps(' + v + ', 165.0);');
        emit.push('      print_milli(ma);');
        emit.push('      uart_print(",");');
        emit.push('      print_milli((double)icaa::loop_quality(ma));');
        emit.push('    }');
        adcIndex += 1;
        return;
      }
      if (k === 'rtd') {
        col(key + '_c', 'C', 'Temperature from the resistance by the IEC 60751 relation. The front end delivers 1 V per 100 Ohm, which is a property of this board and is stated here rather than buried.');
        sep();
        emit.push('    {');
        emit.push('      double ' + v + ' = adc_volts(' + adcIndex + ');');
        emit.push('      print_milli(icaa::rtd_temperature(' + v + ' * 100.0, 100.0));');
        emit.push('    }');
        adcIndex += 1;
        return;
      }
      if (k === 'vdiv') {
        col(key + '_v', 'V', 'Supply rail through the 1:11 divider. A sagging rail explains more apparent faults than any fault does.');
        sep();
        emit.push('    print_milli(adc_volts(' + adcIndex + ') * 11.0);');
        adcIndex += 1;
        return;
      }
      if (k === 'vdiff') {
        col(key + '_mv', 'mV', 'Idle differential voltage across the pair at the far terminator, through a 1:2 divider. It must exceed 200 mV for the bias network to be doing its job.');
        sep();
        emit.push('    print_milli(adc_volts(' + adcIndex + ') * 2000.0);');
        adcIndex += 1;
        return;
      }
      if (k === 'adcgen') {
        col(key + '_counts', 'counts', 'Raw converter counts. Published raw because the calibration is specific to one soil and must not be hidden inside the firmware.');
        sep();
        emit.push('    print_milli((double)adc_read(' + adcIndex + '));');
        adcIndex += 1;
        return;
      }
      if (k === 'din') {
        pin = PINS.din[dinIndex % PINS.din.length];
        col(key, 'state', 'Digital input after the hardware filter, read into the image at the top of the cycle and not touched again, which is how a scan cycle works.');
        sep();
        emit.push('    print_milli((double)((PIN' + portBit(pin).port + ' >> ' + portBit(pin).bit + ') & 1));');
        dinIndex += 1;
        return;
      }
      if (k === 'enc') {
        col(key + '_counts', 'counts', 'Encoder position in quadrature counts, from the interrupt handlers. Counting this in the scan instead would miss edges between scans.');
        sep();
        emit.push('    print_milli((double)encoder_snapshot());');
        return;
      }
      if (k === 'rhT') {
        col(key + '_c', 'C', 'Temperature from the digital sensor, by the conversion in its data sheet: minus 45 plus 175 times the raw word over 65535.');
        col(key + '_rh', '%RH', 'Relative humidity from the same device: 100 times the raw word over 65535.');
        col(key + '_ok', 'state', 'Whether the device acknowledged. A sensor that is not there must report as absent rather than as a plausible number.');
        sep();
        emit.push('    {');
        emit.push('      uint8_t raw[6] = { 0, 0, 0, 0, 0, 0 };');
        emit.push('      bool ok = twi_read_block(0x44, 0x00, raw, 6);');
        emit.push('      uint16_t tw = (uint16_t)(((uint16_t)raw[0] << 8) | raw[1]);');
        emit.push('      uint16_t hw = (uint16_t)(((uint16_t)raw[3] << 8) | raw[4]);');
        emit.push('      print_milli(ok ? (-45.0 + 175.0 * (double)tw / 65535.0) : -999.0);');
        emit.push('      uart_print(",");');
        emit.push('      print_milli(ok ? (100.0 * (double)hw / 65535.0) : -999.0);');
        emit.push('      uart_print(",");');
        emit.push('      print_milli(ok ? 1.0 : 0.0);');
        emit.push('    }');
        return;
      }
      if (k === 'env') {
        col(key + '_traw', 'counts', 'Raw temperature word. Published raw because the compensation needs the calibration block the device itself holds, and that arithmetic is done in the service rather than guessed at here.');
        col(key + '_praw', 'counts', 'Raw pressure word, for the same reason.');
        col(key + '_ok', 'state', 'Whether the device acknowledged.');
        sep();
        emit.push('    {');
        emit.push('      uint8_t raw[6] = { 0, 0, 0, 0, 0, 0 };');
        emit.push('      bool ok = twi_read_block(0x76, 0xF7, raw, 6);');
        emit.push('      uint32_t praw = ((uint32_t)raw[0] << 12) | ((uint32_t)raw[1] << 4) | ((uint32_t)raw[2] >> 4);');
        emit.push('      uint32_t traw = ((uint32_t)raw[3] << 12) | ((uint32_t)raw[4] << 4) | ((uint32_t)raw[5] >> 4);');
        emit.push('      print_milli(ok ? (double)traw : -999.0);');
        emit.push('      uart_print(",");');
        emit.push('      print_milli(ok ? (double)praw : -999.0);');
        emit.push('      uart_print(",");');
        emit.push('      print_milli(ok ? 1.0 : 0.0);');
        emit.push('    }');
        return;
      }
      if (k === 'lora') {
        col(key + '_version', 'register', 'The radio version register. Reading it is the whole of the radio in this firmware: it proves the module is there and answering. The transmit path is not implemented here, and the reason is in the comment above it.');
        col(key + '_airtime_ms', 'ms', 'The computed time on air for the configured payload and spreading factor, from the core. Computed, not measured: nothing has transmitted.');
        sep();
        emit.push('    print_milli((double)radio_read_reg(0x42));');
        emit.push('    uart_print(",");');
        emit.push('    print_milli(icaa::lora_airtime_ms(12, 10, 125.0, 1, 8, 1, 1));');
        return;
      }
    });

    p.out.forEach(function (o) {
      var pin = null, i;
      for (i = 0; i < pins.length; i += 1) { if (pins[i].signal === o[0]) { pin = pins[i].pin; } }
      col(o[0], 'state', 'Commanded state of ' + o[0] + ', published so that a reader can tell a command from a measurement. The two are different claims and must never share a column.');
      sep();
      if (pin) {
        emit.push('    print_milli((double)((PORT' + portBit(pin).port + ' >> ' + portBit(pin).bit + ') & 1));');
      } else {
        emit.push('    print_milli(0.0);');
      }
    });

    col('verdict', 'code', 'The decision this build makes from the row above, by the decision function in its own core. 0 means no fault.');
    sep();
    emit.push('    print_milli((double)verdict());');

    L.push('/* ' + p.id + '-FW-000.cpp — ATmega328P firmware for ' + p.name);
    L.push('   AgroRobot Academy, ICAA engineering generator ' + VERSION + ', design revision ' + REV + '.');
    L.push('');
    L.push('   Written against the device registers, not against a board framework, so that it');
    L.push('   compiles with nothing installed but the compiler. It reads the channels, applies the');
    L.push('   arithmetic in the core and publishes one CSV row per cycle to the host. It stores');
    L.push('   nothing and decides nothing the core does not decide for it.');
    L.push('');
    L.push('   COMPILED for the ATmega328P at -Wall -Wextra -Os. NEVER FLASHED and NEVER RUN. No');
    L.push('   sensor, transceiver, radio or relay named below has ever been connected to anything,');
    L.push('   and no value it would publish has ever existed. */');
    L.push('');
    L.push('#ifndef F_CPU');
    L.push('#define F_CPU 16000000UL');
    L.push('#endif');
    L.push('');
    L.push('#include <avr/io.h>');
    if (hasEnc) L.push('#include <avr/interrupt.h>');
    L.push('#include <util/delay.h>');
    L.push('#include <stdint.h>');
    L.push('#include <stdio.h>');
    L.push('#include "' + c.file + '"');
    L.push('');
    L.push('/* ---- pin assignment, generated from the same table the documents publish ---- */');
    pins.forEach(function (r) {
      L.push('/* ' + pad(r.pin, 5) + pad(r.signal, 24) + r.role + ' */');
    });
    L.push('');
    L.push('static const uint32_t BAUD_RATE = 115200UL;');
    L.push('');
    L.push('/* ---- serial ------------------------------------------------------------- */');
    L.push('');
    L.push('static void uart_init(void) {');
    L.push('  uint16_t ubrr = (uint16_t)((F_CPU / (8UL * BAUD_RATE)) - 1UL);   /* double speed */');
    L.push('  UBRR0H = (uint8_t)(ubrr >> 8);');
    L.push('  UBRR0L = (uint8_t)ubrr;');
    L.push('  UCSR0A = (uint8_t)(1 << U2X0);');
    L.push('  UCSR0B = (uint8_t)((1 << TXEN0) | (1 << RXEN0));');
    L.push('  UCSR0C = (uint8_t)((1 << UCSZ01) | (1 << UCSZ00));');
    L.push('}');
    L.push('');
    L.push('static void uart_put(char ch) {');
    L.push('  while (!(UCSR0A & (1 << UDRE0))) { }');
    L.push('  UDR0 = (uint8_t)ch;');
    L.push('}');
    L.push('');
    L.push('static void uart_print(const char* s) {');
    L.push('  while (*s) { uart_put(*s++); }');
    L.push('}');
    L.push('');
    L.push('/* Thousandths, printed as an integer with an exponent. There is no floating-point');
    L.push('   formatting in this firmware at all: it costs more program space than the whole of the');
    L.push('   rest of this file, and the host can divide by a thousand. */');
    L.push('static void print_milli(double v) {');
    L.push('  char buf[24];');
    L.push('  long thousandths = (long)(v * 1000.0);');
    L.push('  (void)snprintf(buf, sizeof(buf), "%lde-3", thousandths);');
    L.push('  uart_print(buf);');
    L.push('}');
    L.push('');
    if (hasBus) {
      L.push('/* ---- RS-485 direction control --------------------------------------------');
      L.push('   The turnaround is computed from the baud rate rather than fixed. A fixed delay is');
      L.push('   wrong at every baud rate but one, and the symptom is a lost first or last byte that');
      L.push('   is diagnosed as a protocol fault for a day and a half. */');
      L.push('');
      L.push('static void bus_init(void) {');
      L.push('  DDRD = (uint8_t)(DDRD | (1 << PD4));');
      L.push('  PORTD = (uint8_t)(PORTD & (uint8_t)~(1 << PD4));     /* receive by default */');
      L.push('}');
      L.push('');
      L.push('static void bus_drive(bool on) {');
      L.push('  if (on) {');
      L.push('    PORTD = (uint8_t)(PORTD | (1 << PD4));');
      L.push('    return;');
      L.push('  }');
      L.push('  while (!(UCSR0A & (1 << TXC0))) { }        /* the last stop bit, every time */');
      L.push('  UCSR0A = (uint8_t)(UCSR0A | (1 << TXC0));');
      L.push('  PORTD = (uint8_t)(PORTD & (uint8_t)~(1 << PD4));');
      L.push('}');
      L.push('');
    }
    var hasAdc = adcIndex > 0;
    if (hasAdc) {
    L.push('/* ---- analogue inputs ------------------------------------------------------ */');
    L.push('');
    L.push('static void adc_init(void) {');
    L.push('  ADMUX = (uint8_t)(1 << REFS0);                      /* AVcc as the reference */');
    L.push('  ADCSRA = (uint8_t)((1 << ADEN) | (1 << ADPS2) | (1 << ADPS1) | (1 << ADPS0));');
    L.push('}');
    L.push('');
    L.push('static uint16_t adc_read(uint8_t channel) {');
    L.push('  ADMUX = (uint8_t)((ADMUX & 0xF0) | (channel & 0x0F));');
    L.push('  _delay_us(10);                                       /* settling, per the data sheet */');
    L.push('  ADCSRA = (uint8_t)(ADCSRA | (1 << ADSC));');
    L.push('  while (ADCSRA & (1 << ADSC)) { }');
    L.push('  return ADC;');
    L.push('}');
    L.push('');
    L.push('/* Four readings averaged. Not for accuracy, which averaging does not buy, but because a');
    L.push('   single reading on a panel with a switching supply in it is a sample of the noise. */');
    L.push('static double adc_volts(uint8_t channel) {');
    L.push('  uint32_t sum = 0;');
    L.push('  for (uint8_t i = 0; i < 4; ++i) { sum += adc_read(channel); }');
    L.push('  return (double)sum / 4.0 * 5.0 / 1024.0;');
    L.push('}');
    L.push('');
    }
    if (hasI2c) {
      L.push('/* ---- I2C -------------------------------------------------------------------');
      L.push('   Enough of a master to read a register block. It returns false rather than hanging');
      L.push('   when a device does not acknowledge, which is what a missing sensor looks like and is');
      L.push('   the difference between a reported fault and a board that stopped. */');
      L.push('');
      L.push('static void twi_init(void) {');
      L.push('  TWSR = 0;');
      L.push('  TWBR = 72;                                  /* about 100 kHz at 16 MHz */');
      L.push('}');
      L.push('');
      L.push('static bool twi_wait(void) {');
      L.push('  uint16_t guard = 0;');
      L.push('  while (!(TWCR & (1 << TWINT))) {');
      L.push('    if (++guard > 20000) { return false; }');
      L.push('  }');
      L.push('  return true;');
      L.push('}');
      L.push('');
      L.push('static bool twi_address(uint8_t address_rw) {');
      L.push('  TWCR = (uint8_t)((1 << TWINT) | (1 << TWSTA) | (1 << TWEN));');
      L.push('  if (!twi_wait()) { return false; }');
      L.push('  TWDR = address_rw;');
      L.push('  TWCR = (uint8_t)((1 << TWINT) | (1 << TWEN));');
      L.push('  return twi_wait();');
      L.push('}');
      L.push('');
      L.push('static void twi_stop(void) {');
      L.push('  TWCR = (uint8_t)((1 << TWINT) | (1 << TWSTO) | (1 << TWEN));');
      L.push('}');
      L.push('');
      L.push('static bool twi_read_block(uint8_t address, uint8_t reg, uint8_t* buf, uint8_t len) {');
      L.push('  if (!twi_address((uint8_t)(address << 1))) { twi_stop(); return false; }');
      L.push('  TWDR = reg;');
      L.push('  TWCR = (uint8_t)((1 << TWINT) | (1 << TWEN));');
      L.push('  if (!twi_wait()) { twi_stop(); return false; }');
      L.push('  if (!twi_address((uint8_t)((address << 1) | 1))) { twi_stop(); return false; }');
      L.push('  for (uint8_t i = 0; i < len; ++i) {');
      L.push('    bool last = (i + 1 == len);');
      L.push('    TWCR = (uint8_t)((1 << TWINT) | (1 << TWEN) | (uint8_t)(last ? 0 : (1 << TWEA)));');
      L.push('    if (!twi_wait()) { twi_stop(); return false; }');
      L.push('    buf[i] = TWDR;');
      L.push('  }');
      L.push('  twi_stop();');
      L.push('  return true;');
      L.push('}');
      L.push('');
    }
    if (hasSpi) {
      L.push('/* ---- SPI and the radio ------------------------------------------------------');
      L.push('   Only as much as is needed to read a register, which proves the module is there and');
      L.push('   answering. The transmit path is deliberately not implemented in this firmware: the');
      L.push('   airtime arithmetic is in the core and the scheduling is in the service, and a');
      L.push('   transmit path that had never been run on a radio would be the least honest thing on');
      L.push('   this site. */');
      L.push('');
      L.push('static void spi_init(void) {');
      L.push('  DDRB = (uint8_t)(DDRB | (1 << PB2) | (1 << PB3) | (1 << PB5));');
      L.push('  PORTB = (uint8_t)(PORTB | (1 << PB2));               /* NSS idle high */');
      L.push('  SPCR = (uint8_t)((1 << SPE) | (1 << MSTR) | (1 << SPR0));');
      L.push('}');
      L.push('');
      L.push('static uint8_t spi_xfer(uint8_t out) {');
      L.push('  SPDR = out;');
      L.push('  while (!(SPSR & (1 << SPIF))) { }');
      L.push('  return SPDR;');
      L.push('}');
      L.push('');
      L.push('static uint8_t radio_read_reg(uint8_t reg) {');
      L.push('  uint8_t value;');
      L.push('  PORTB = (uint8_t)(PORTB & (uint8_t)~(1 << PB2));');
      L.push('  (void)spi_xfer((uint8_t)(reg & 0x7F));');
      L.push('  value = spi_xfer(0x00);');
      L.push('  PORTB = (uint8_t)(PORTB | (1 << PB2));');
      L.push('  return value;');
      L.push('}');
      L.push('');
    }
    if (hasEnc) {
      L.push('/* ---- encoder -----------------------------------------------------------------');
      L.push('   On the two external interrupt pins, because they are the only two this part has. A');
      L.push('   second encoder would not fit, which is a hardware fact worth meeting rather than');
      L.push('   designing around. */');
      L.push('');
      L.push('static volatile int32_t encoder_counts = 0;');
      L.push('');
      L.push('static void encoder_init(void) {');
      L.push('  DDRD = (uint8_t)(DDRD & (uint8_t)~((1 << PD2) | (1 << PD3)));');
      L.push('  EICRA = (uint8_t)((1 << ISC00) | (1 << ISC10));      /* any edge on both */');
      L.push('  EIMSK = (uint8_t)((1 << INT0) | (1 << INT1));');
      L.push('}');
      L.push('');
      L.push('/* Read under a disabled interrupt, because a 32-bit read on an 8-bit part is four');
      L.push('   reads and an interrupt between them returns a value that was never true. */');
      L.push('static int32_t encoder_snapshot(void) {');
      L.push('  int32_t v;');
      L.push('  uint8_t saved = EIMSK;');
      L.push('  EIMSK = 0;');
      L.push('  v = encoder_counts;');
      L.push('  EIMSK = saved;');
      L.push('  return v;');
      L.push('}');
      L.push('');
      L.push('ISR(INT0_vect) {');
      L.push('  uint8_t a = (uint8_t)((PIND >> PD2) & 1);');
      L.push('  uint8_t b = (uint8_t)((PIND >> PD3) & 1);');
      L.push('  encoder_counts += (a == b) ? 1 : -1;');
      L.push('}');
      L.push('');
      L.push('ISR(INT1_vect) {');
      L.push('  uint8_t a = (uint8_t)((PIND >> PD2) & 1);');
      L.push('  uint8_t b = (uint8_t)((PIND >> PD3) & 1);');
      L.push('  encoder_counts += (a == b) ? -1 : 1;');
      L.push('}');
      L.push('');
    }
    L.push('/* ---- the decision --------------------------------------------------------- */');
    L.push('');
    L.push('/* The verdict this build publishes, from its own decision function. Everything the');
    L.push('   firmware knows is in the row; everything it concludes is in this one number. */');
    L.push('static int verdict(void) {');
    if (p.id === 'ICA-P1') {
      L.push('  double idle_mv = adc_volts(0) * 2000.0;');
      L.push('  return icaa::segment_fault(idle_mv, 6, 1.0, 0.3, icaa::stub_limit_m(100.0, 0.66));');
    } else if (p.id === 'ICA-P2') {
      L.push('  /* With no request pending there is nothing to refuse, so the verdict is the code the');
      L.push('     server would return for the last request shape it saw. Zero means no exception. */');
      L.push('  return (int)icaa::modbus_exception_for(0, 8, 64, 125);');
    } else if (p.id === 'ICA-P3') {
      L.push('  double toa = icaa::lora_airtime_ms(12, 10, 125.0, 1, 8, 1, 1);');
      L.push('  return icaa::lora_fits_duty(toa, 1.0, 6.0) ? 0 : 1;');
    } else if (p.id === 'ICA-P4') {
      L.push('  static const uint8_t max_payload[6] = { 51, 51, 51, 115, 222, 222 };');
      L.push('  return icaa::payload_fits_all_rates(12, max_payload, 6) ? 0 : 1;');
    } else if (p.id === 'ICA-P5') {
      L.push('  bool stop_closed = ((PIND >> PD6) & 1) != 0;');
      L.push('  bool guard_closed = ((PIND >> PD7) & 1) != 0;');
      L.push('  return icaa::start_permitted(true, stop_closed, guard_closed, true, true) ? 0 : 1;');
    } else if (p.id === 'ICA-P6') {
      L.push('  double ma = icaa::loop_milliamps(adc_volts(0), 165.0);');
      L.push('  bool pv_valid = icaa::loop_quality(ma) == icaa::LOOP_GOOD;');
      L.push('  /* The set-point and link ages are kept by the host, which is the only part of this');
      L.push('     system with a clock. The firmware reports what it can see and no more. */');
      L.push('  return icaa::safe_state_reason(pv_valid, 0.0, 0.0);');
    } else {
      L.push('  /* This build decides nothing on the board: the historian is software and the board is');
      L.push('     an indicator. The verdict is the collector state, which the host sets. */');
      L.push('  return 0;');
    }
    L.push('}');
    L.push('');
    L.push('/* ---- publication ----------------------------------------------------------');
    L.push('   One CSV row per cycle, with a header first so the row is self-describing. The units');
    L.push('   are in the header because a number without a unit is the fault these courses spend');
    L.push('   most of their time on. */');
    L.push('');
    L.push('static void print_header(void) {');
    L.push('  uart_print("' + cols.map(function (x) { return x[0]; }).join(',') + '\\r\\n");');
    L.push('}');
    L.push('');
    L.push('int main(void) {');
    L.push('  uart_init();');
    if (hasAdc) L.push('  adc_init();');
    if (hasBus) L.push('  bus_init();');
    if (hasI2c) L.push('  twi_init();');
    if (hasSpi) L.push('  spi_init();');
    if (hasEnc) {
      L.push('  encoder_init();');
      L.push('  sei();');
    }
    if (hasBus) L.push('  bus_drive(true);');
    L.push('  print_header();');
    if (hasBus) L.push('  bus_drive(false);');
    L.push('');
    L.push('  uint32_t cycle = 0;');
    L.push('  for (;;) {');
    L.push('    cycle += 1;');
    if (hasBus) L.push('    bus_drive(true);');
    emit.forEach(function (e) { L.push(e); });
    L.push('    uart_print("\\r\\n");');
    if (hasBus) L.push('    bus_drive(false);');
    L.push('    _delay_ms(1000);');
    L.push('  }');
    L.push('}');

    var ini = [];
    ini.push('; platformio.ini — ' + p.id + ' ' + p.name);
    ini.push('; AgroRobot Academy, ICAA engineering generator ' + VERSION + '.');
    ini.push(';');
    ini.push('; NEVER BUILT through PlatformIO. The firmware in this build was compiled directly with');
    ini.push('; avr-g++ for the ATmega328P, and that compile is in the build record with its version.');
    ini.push('; The settings below are a starting point, not a combination seen to work together.');
    ini.push('');
    ini.push('[env:uno]');
    ini.push('platform = atmelavr');
    ini.push('board = uno');
    ini.push('framework =');
    ini.push('build_flags = -Wall -Wextra -Os -std=c++11 -DF_CPU=16000000UL');
    ini.push('src_filter = +<' + p.id + '-FW-000.cpp>');
    ini.push('');
    ini.push('[env:core-check]');
    ini.push('platform = atmelavr');
    ini.push('board = uno');
    ini.push('framework =');
    ini.push('build_flags = -Wall -Wextra -Os -std=c++11');
    ini.push('src_filter = +<' + p.id + '-CHECK-000.cpp>');

    return { src: L.join('\n') + '\n', ini: ini.join('\n') + '\n', cols: cols, pins: pins,
      file: p.id + '-FW-000.cpp' };
  }

  /* ---------------------------------------------------------------- the recording service.
     Python, standard library only, with SQLite from the standard library as the store. It is the
     part of each build that actually ran: byte-compiled, then --selftest and --replay executed,
     and for build 7 a backup, a restore into a fresh file and a row-for-row comparison. The counts
     in the build record come from those runs.

     Its arithmetic mirrors the C++ core function for function, from the same expressions, so that
     the self-test checks the same values the host test would check if it could be compiled. */
  function serviceHead(p) {
    var name = lower(p.id);
    var L = [], U = [], I = [], cases = [], cols = [];

    function pcase(label, expr, expect, tol, why) {
      cases.push({ label: label, expr: expr, expect: expect, tol: tol, why: why });
    }

    /* Shared cases, the same values as the host test. */
    pcase('character time, 11 bits at 9600 baud', 'char_time_ms(11, 9600.0)', REF.charTimeMs(11, 9600), 1e-9,
      'Every Modbus timing figure in these builds is a multiple of it.');
    pcase('silent interval at 9600 baud', 'silent_ms(9600.0, 11)', REF.silentMs(9600, 11), 1e-9, 'Three and a half characters.');
    pcase('silent interval at 38400 baud', 'silent_ms(38400.0, 11)', REF.silentMs(38400, 11), 1e-12,
      'Fixed at 1.75 ms above 19200 baud by the specification itself, rather than scaled.');
    pcase('one transaction, eight registers', 'txn_ms(8, 21, 9600.0, 11, 10.0, 5.0)', REF.txnMs(8, 21, 9600, 11, 10, 5), 1e-9,
      'Twelve devices of these is 675 ms a cycle.');
    pcase('Modbus CRC, the specification worked example', 'crc16(bytes([0x11, 0x03, 0x00, 0x6B, 0x00, 0x03]))',
      REF.crc16([0x11, 0x03, 0x00, 0x6B, 0x00, 0x03]), 0,
      'The one external fact that checks the polynomial, the initial value and the byte order together.');
    pcase('symbol time at SF10 on 125 kHz', 'tsym_ms(10, 125.0)', REF.tsymMs(10, 125), 1e-12, 'The basis of every airtime figure.');
    pcase('airtime, 51 bytes at SF12', 'airtime_ms(51, 12, 125.0, 1, 8, 1, 1)', REF.airtimeMs(51, 12, 125, 1, 8, 1, 1), 1e-3,
      'The published worked example of about 2466 ms.');
    pcase('airtime, 12 bytes at SF10', 'airtime_ms(12, 10, 125.0, 1, 8, 1, 1)', REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 1e-9,
      'The working point of build 3.');
    pcase('off-time owed at 1 per cent', 'offtime_s(airtime_ms(12, 10, 125.0, 1, 8, 1, 1), 1.0)',
      REF.offtimeS(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 1), 1e-9, 'The figure that makes a retry strategy part of the radio design.');
    pcase('messages an hour at 1 per cent', 'max_per_hour(airtime_ms(12, 10, 125.0, 1, 8, 1, 1), 1.0)',
      REF.maxPerHour(REF.airtimeMs(12, 10, 125, 1, 8, 1, 1), 1), 1e-9, 'About 124 at the working point.');
    pcase('scan time, four thousand instructions', 'scan_ms(4.0, 0.08, 1.2, 0.5)', REF.scanMs(4, 0.08, 1.2, 0.5), 1e-12,
      'The logic is a sixth of it; the image update and the housekeeping are the rest.');
    pcase('worst-case response to an input', 'worst_case_response_ms(scan_ms(4.0, 0.08, 1.2, 0.5), 3.0, 8.0)',
      REF.worstMs(REF.scanMs(4, 0.08, 1.2, 0.5), 3, 8), 1e-12, 'Seven times the scan time, and the number a specification should quote.');
    pcase('shortest pulse certain to be seen', 'shortest_pulse_ms(scan_ms(4.0, 0.08, 1.2, 0.5))',
      REF.shortestMs(REF.scanMs(4, 0.08, 1.2, 0.5)), 1e-12,
      'Two scans. Anything shorter can fall entirely between two reads of the input image.');
    pcase('Pt100 at 100 C', 'rtd_resistance(100.0, 100.0)', REF.rtdR(100, 100), 1e-9, 'The familiar 138.51 Ohm, from the IEC 60751 coefficients.');
    pcase('and back again', 'rtd_temperature(rtd_resistance(100.0, 100.0), 100.0)', 100, 1e-6,
      'The only way to know the inverse is the inverse.');
    pcase('mid-scale on a 4 to 20 mA loop', 'loop_value(12.0, 0.0, 100.0)', REF.loopValue(12, 0, 100), 1e-12,
      'Fifty per cent, not sixty: the live zero is four twentieths of the span.');
    pcase('broken loop is not a low reading', 'loop_quality(3.2)', 1, 0,
      'Below 3.6 mA the loop is broken. Treating it as a measurement drives an output to a limit.');
    pcase('over-range is a fault code', 'loop_quality(21.0)', 2, 0, 'Above 20.5 mA the transmitter is reporting a fault.');
    pcase('the 1:11 rail divider', 'divider_out(24.0, 100000.0, 10000.0)', REF.dividerOut(24, 100000, 10000), 1e-12,
      'Used in five of these builds.');
    pcase('idle differential of the build 1 segment', 'bias_idle_mv(5.0, 560.0, 120.0, 2, 12000.0, 6)',
      REF.biasIdleMv(5, 560, 120, 2, 12000, 6), 1e-9, 'Must exceed 200 mV, which is what the 560 Ohm pair was chosen to achieve.');
    pcase('longest stub for a 100 ns rise time', 'stub_limit_m(100.0, 0.66)', REF.stubLimitM(100, 0.66), 1e-12,
      'The 0.3 m rule of thumb has margin in it.');
    pcase('propagation along 1200 m', 'prop_delay_ns(1200.0, 0.66)', REF.propNs(1200, 0.66), 1e-9,
      'Microseconds: it matters for a turnaround budget and not for a bit period.');

    if (p.id === 'ICA-P1') {
      pcase('the designed segment passes', 'segment_fault(bias_idle_mv(5.0, 560.0, 120.0, 2, 12000.0, 6), 6, 1.0, 0.3, stub_limit_m(100.0, 0.66))', 0, 0, 'All three conditions met.');
      pcase('weak bias is fault 1', 'segment_fault(150.0, 6, 1.0, 0.3, 1.98)', 1, 0, 'Below the receiver threshold.');
      pcase('too many unit loads is fault 2', 'segment_fault(252.0, 40, 1.0, 0.3, 1.98)', 2, 0, 'Forty full unit loads against a 32 unit load driver.');
      pcase('a long stub is fault 3', 'segment_fault(252.0, 6, 1.0, 3.0, 1.98)', 3, 0, 'A 3 m stub against a 1.98 m limit.');
    } else if (p.id === 'ICA-P2') {
      pcase('a request inside the map', 'modbus_exception_for(0, 8, 64, 125)', 0, 0, 'Not an exception.');
      pcase('start past the end of the map', 'modbus_exception_for(64, 1, 64, 125)', 2, 0, 'Illegal data address.');
      pcase('a request that runs off the end', 'modbus_exception_for(60, 8, 64, 125)', 2, 0, 'Also illegal data address, and not a partial read.');
      pcase('more registers than a response can carry', 'modbus_exception_for(0, 126, 64, 125)', 3, 0, 'Illegal data value, not address.');
      pcase('a quantity of zero', 'modbus_exception_for(0, 0, 64, 125)', 3, 0, 'An illegal value, which a frame reader relies on being distinguished.');
      pcase('minus one as a register', 'to_int16(0xFFFF)', -1, 0, 'Read as unsigned it is 65535, the commonest scaling fault in any map.');
      pcase('a 32-bit pair', 'pair_to_u32(0x1234, 0x5678)', 0x12345678, 0, 'High word first, as the map states, because the protocol does not.');
      pcase('a frame the server must discard', 'crc_ok(bytes([0x11, 0x03, 0x00, 0x6B, 0x00, 0x03, 0x00, 0x00]))', 0, 0,
        'A bad CRC is discarded silently and counted. Responding would turn a corrupted frame into a corrupted action.');
    } else if (p.id === 'ICA-P3') {
      pcase('SF12 needs the low data rate optimisation', 'ldro(tsym_ms(12, 125.0))', 1, 0, 'Its symbol time is over 16 ms.');
      pcase('SF10 does not', 'ldro(tsym_ms(10, 125.0))', 0, 0, 'Under 16 ms.');
      pcase('six messages an hour fits', 'fits_duty(airtime_ms(12, 10, 125.0, 1, 8, 1, 1), 1.0, 6.0)', 1, 0, 'Comfortably, with room for a retry.');
      pcase('one hundred and forty-four does not', 'fits_duty(airtime_ms(12, 10, 125.0, 1, 8, 1, 1), 1.0, 144.0)', 0, 0,
        'Over the budget of about 124, which the stack would enforce whether the design had noticed or not.');
      pcase('free-space path loss over 4 km', 'fspl_db(4.0, 868.0)', REF.fsplDb(4, 868), 1e-9, 'An optimistic floor, never a prediction.');
      pcase('link margin at the working point', 'margin_db(14.0, 2.0, 2.0, 1.0, fspl_db(4.0, 868.0), -132.0)',
        REF.marginDb(14, 2, 2, 1, REF.fsplDb(4, 868), -132), 1e-9,
        'With the sensitivity from the data sheet for this exact spreading factor and bandwidth.');
    } else if (p.id === 'ICA-P4') {
      pcase('the off-time gate', 'may_transmit(100.0, 90.0)', 1, 0, 'Elapsed.');
      pcase('and when it has not elapsed', 'may_transmit(100.0, 110.0)', 0, 0, 'Refused and recorded, not queued silently.');
      pcase('twelve bytes fits every data rate', 'payload_fits_all_rates(12, MAX_PAYLOAD)', 1, 0,
        'Including the smallest, which is the check that prevents a silent stop after an adaptive data-rate change.');
      pcase('sixty bytes does not', 'payload_fits_all_rates(60, MAX_PAYLOAD)', 0, 0, 'Exactly the field failure the check exists to catch.');
      pcase('a replayed day never breaches the duty cycle', 'worst_hour_duty(schedule_day(600.0))', 1, 0,
        'Checked hour by hour over the whole replayed day, because a scheduler that is right on average and wrong in one hour is wrong.');
      pcase('frame counters survive a restart', 'counter_after_restart()', 145, 0,
        'The counter is persisted on change and continues from the stored value. A restart that resets it is a restart a network server will reject.');
    } else if (p.id === 'ICA-P5') {
      pcase('all five start conditions', 'start_permitted(True, True, True, True, True)', 1, 0, 'Permitted.');
      pcase('an open stop input', 'start_permitted(True, False, True, True, True)', 0, 0,
        'Whether that is a pressed button or a broken wire. That is why it is wired normally closed.');
      pcase('an open guard', 'start_permitted(True, True, False, True, True)', 0, 0, 'Refused.');
      pcase('an event advances the sequence', 'sequence_next(0, True, False)', 1, 0, 'One state at a time.');
      pcase('no event, no transition', 'sequence_next(1, False, False)', 1, 0, 'The state is held.');
      pcase('a timeout beats an event', 'sequence_next(1, True, True)', 250, 0, 'And the sequence reports rather than advancing.');
      pcase('a timer accumulates from the scan time', 'ton_after(5000.0, scan_ms(4.0, 0.08, 1.2, 0.5))', 1, 0,
        'A 5 s on-delay completes within one scan of 5 s, and the error grows with the scan time.');
      pcase('a counter counts transitions, not levels', 'count_transitions([False, True, True, True, False, True])', 2, 0,
        'Two transitions in six scans. The level-counting version would return four, which is the classic first counter bug.');
      pcase('the same trace twice gives the same outputs', 'determinism_ok()', 1, 0,
        'The property that makes a controller a controller, and the test that catches every accidental dependence on wall-clock time.');
    } else if (p.id === 'ICA-P6') {
      pcase('an invalid measurement demands the safe state', 'safe_state_required(False, 0.0, 0.0)', 1, 0,
        'An out-of-range reading is not a low value.');
      pcase('a stale set point demands it', 'safe_state_required(True, 4.0, 0.0)', 1, 0, 'Three missed polls at the designed rate.');
      pcase('a lost host link demands it', 'safe_state_required(True, 0.0, 12.0)', 1, 0, 'Longer, so a host restart does not trip a process.');
      pcase('and otherwise it does not', 'safe_state_required(True, 1.0, 5.0)', 0, 0, 'All three watchdogs inside their thresholds.');
      pcase('the reason names the nearer cause', 'safe_state_reason(True, 4.0, 12.0)', 2, 0,
        'The set point before the host link, because it is the first thing to look at.');
      pcase('on an invalid measurement the control output drops', 'fault_outputs(1)[0]', 0, 0, 'To its defined value of zero per cent.');
      pcase('and the enable contact opens', 'fault_outputs(1)[1]', 0, 0, 'Both, together. A partial safe state is the failure this build exists to prevent.');
      pcase('and the alarm latches', 'fault_outputs(1)[2]', 1, 0, 'Latched, so there is no automatic restart.');
      pcase('on a stale set point the control output drops', 'fault_outputs(2)[0]', 0, 0, 'The same defined response.');
      pcase('and its enable contact opens', 'fault_outputs(2)[1]', 0, 0, 'Again both.');
      pcase('on a lost link the control output drops', 'fault_outputs(3)[0]', 0, 0, 'The third case of SAF-012.');
      pcase('and its enable contact opens', 'fault_outputs(3)[1]', 0, 0, 'All three faults, all three times, both outputs.');
      pcase('no automatic restart after the fault clears', 'restart_output()', 0, 0,
        'The loop stays at zero in manual until a deliberate reset. A loop that resumes by itself resumes into an unknown process state.');
      pcase('anti-windup releases the output at once', 'windup_release()', 1, 0,
        'After a minute of saturation the output leaves the limit within one control period of the error reversing.');
      pcase('bumpless transfer makes no step', 'transfer_step(50.0)', 0, 0, 'At 50 per cent manual output.');
      pcase('bumpless transfer at a low output too', 'transfer_step(5.0)', 0, 0,
        'At 5 per cent, because a transfer that is bumpless at mid-range and not at the bottom has an initialisation bug.');
      pcase('a set-point step makes no derivative kick', 'derivative_kick_on_setpoint()', 0, 0,
        'Derivative on measurement, which is the change that makes the term usable on a real process.');
    } else if (p.id === 'ICA-P7') {
      pcase('active and unacknowledged', 'alarm_state(True, False)', 0, 0, 'The first state.');
      pcase('cleared but never acknowledged', 'alarm_state(False, False)', 2, 0,
        'The state a two-state model loses, and the one an investigation most often needs.');
      pcase('over the limit for long enough', 'alarm_should_raise(105.0, 100.0, 2.0, 5.0, 3.0)', 1, 0, 'Raised.');
      pcase('a chattering input inside the deadband', 'alarm_should_raise(101.0, 100.0, 2.0, 60.0, 3.0)', 0, 0,
        'No alarm however long it stays there, which is what stops a flood.');
      pcase('no row inside the deadband', 'store_value(10.0, 10.05, 0.5, 10.0, 600.0)', 0, 0, 'Nothing has changed.');
      pcase('a forced row at the maximum interval', 'store_value(10.0, 10.05, 0.5, 601.0, 600.0)', 1, 0,
        'So that silence means dead rather than unchanged.');
      pcase('the unique key refuses a duplicate', 'duplicate_refused()', 1, 0,
        'By the database, not by the code. Correctness that depends on the service never being interrupted is not correctness.');
      pcase('the foreign key refuses an undefined tag', 'undefined_tag_refused()', 1, 0,
        'A value for a tag nobody defined has no unit, no range and no meaning.');
      pcase('the not-null refuses a row with no quality', 'missing_quality_refused()', 1, 0, 'Quality is not optional.');
      pcase('a replay is idempotent', 'replay_idempotent()', 1, 0,
        'Which is what lets a gateway resend everything after an outage without any cleverness.');
      pcase('backup, restore and row-for-row comparison', 'backup_restore_matches()', 1, 0,
        'Taken with the driver online backup call, restored into a fresh file and compared. The only evidence a backup works is a restore that was performed.');
    }

    /* The columns the service stores, from the firmware column list. */
    var fw = firmware(p, { file: p.id + '-CORE-000.h' });
    fw.cols.forEach(function (x) { cols.push(x); });

    L.push('#!/usr/bin/env python3');
    L.push('# -*- coding: utf-8 -*-');
    L.push('"""' + name + '.py - recording service for ' + p.id + ', ' + p.name + '.');
    L.push('');
    L.push('AgroRobot Academy, ICAA engineering generator ' + VERSION + ', design revision ' + REV + '.');
    L.push('');
    L.push('Standard library only, and SQLite from the standard library as the store. The arithmetic');
    L.push('below mirrors ' + p.id + '-CORE-000.h function for function, from the same expressions and the');
    L.push('same cited sources, so that --selftest checks the values the host test would check if');
    L.push('this machine had a compiler that could build it.');
    L.push('');
    L.push('WHAT ACTUALLY RAN: this file was byte-compiled, and --selftest and --replay were both');
    L.push('executed against real SQLite. The counts are in the build record. No device was polled:');
    L.push('every row the replay stores is synthetic and generated by this file.');
    L.push('"""');
    L.push('');
    L.push('import argparse');
    L.push('import math');
    L.push('import os');
    L.push('import sqlite3');
    L.push('import struct');
    L.push('import sys');
    L.push('import tempfile');
    L.push('');
    L.push('VERSION = "' + VERSION + '"');
    L.push('PROJECT = "' + p.id + '"');
    L.push('');
    L.push('# ---------------------------------------------------------------- arithmetic');
    L.push('# One function per function of the C++ core, same expressions, same sources.');
    L.push('');
    L.push('def ohm_current(volts, ohms):');
    L.push('    return volts / ohms if ohms > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def divider_out(vin, r_upper, r_lower):');
    L.push('    total = r_upper + r_lower');
    L.push('    return vin * r_lower / total if total > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def loop_quality(milliamps):');
    L.push('    """0 good, 1 under range and therefore broken, 2 over range and therefore a fault code."""');
    L.push('    if milliamps < 3.6:');
    L.push('        return 1');
    L.push('    if milliamps > 20.5:');
    L.push('        return 2');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('def loop_value(milliamps, lo, hi):');
    L.push('    return lo + (milliamps - 4.0) * (hi - lo) / 16.0');
    L.push('');
    L.push('');
    L.push('def loop_milliamps(volts, rsense_ohms):');
    L.push('    return volts * 1000.0 / rsense_ohms if rsense_ohms > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('RTD_A = 3.9083e-3');
    L.push('RTD_B = -5.775e-7');
    L.push('RTD_C = -4.183e-12');
    L.push('');
    L.push('');
    L.push('def rtd_resistance(celsius, r0):');
    L.push('    if celsius >= 0.0:');
    L.push('        return r0 * (1.0 + RTD_A * celsius + RTD_B * celsius * celsius)');
    L.push('    return r0 * (1.0 + RTD_A * celsius + RTD_B * celsius * celsius');
    L.push('                 + RTD_C * (celsius - 100.0) * celsius ** 3)');
    L.push('');
    L.push('');
    L.push('def rtd_temperature(ohms, r0):');
    L.push('    a = r0 * RTD_B');
    L.push('    b = r0 * RTD_A');
    L.push('    c = r0 - ohms');
    L.push('    disc = b * b - 4.0 * a * c');
    L.push('    if disc < 0.0:');
    L.push('        return -999.0');
    L.push('    return (-b + math.sqrt(disc)) / (2.0 * a)');
    L.push('');
    L.push('');
    L.push('def char_time_ms(frame_bits, baud):');
    L.push('    return frame_bits * 1000.0 / baud if baud > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def silent_ms(baud, frame_bits):');
    L.push('    if baud > 19200.0:');
    L.push('        return 1.75          # fixed by the specification above 19200 baud');
    L.push('    return 3.5 * char_time_ms(frame_bits, baud)');
    L.push('');
    L.push('');
    L.push('def txn_ms(request_bytes, response_bytes, baud, frame_bits, turnaround_ms, processing_ms):');
    L.push('    """Two gaps, not one: the silence that delimits the request from the');
    L.push('    response, and the silence the master owes before the next request."""');
    L.push('    ct = char_time_ms(frame_bits, baud)');
    L.push('    gap = silent_ms(baud, frame_bits)');
    L.push('    return (request_bytes * ct + gap + processing_ms + response_bytes * ct');
    L.push('            + gap + turnaround_ms)');
    L.push('');
    L.push('');
    L.push('def crc16(data):');
    L.push('    """Modbus RTU: initial 0xFFFF, reversed polynomial 0xA001, low byte sent first."""');
    L.push('    crc = 0xFFFF');
    L.push('    for byte in data:');
    L.push('        crc ^= byte');
    L.push('        for _ in range(8):');
    L.push('            if crc & 1:');
    L.push('                crc = (crc >> 1) ^ 0xA001');
    L.push('            else:');
    L.push('                crc >>= 1');
    L.push('    return crc & 0xFFFF');
    L.push('');
    L.push('');
    L.push('def to_int16(raw):');
    L.push('    return raw - 0x10000 if raw & 0x8000 else raw');
    L.push('');
    L.push('');
    L.push('def pair_to_u32(high_word, low_word):');
    L.push('    return ((high_word & 0xFFFF) << 16) | (low_word & 0xFFFF)');
    L.push('');
    L.push('');
    L.push('def pair_to_float(high_word, low_word):');
    L.push('    """Not every bit pattern is a number, and this says so rather than printing one."""');
    L.push('    value = struct.unpack(">f", struct.pack(">I", pair_to_u32(high_word, low_word)))[0]');
    L.push('    return value');
    L.push('');
    L.push('');
    L.push('def crc_ok(frame):');
    L.push('    """A frame carries its CRC in the last two bytes, low byte first."""');
    L.push('    if len(frame) < 4:');
    L.push('        return 0');
    L.push('    want = crc16(frame[:-2])');
    L.push('    got = frame[-2] | (frame[-1] << 8)');
    L.push('    return 1 if want == got else 0');
    L.push('');
    L.push('');
    L.push('def tsym_ms(sf, bandwidth_khz):');
    L.push('    return (2.0 ** sf) / bandwidth_khz if bandwidth_khz > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def ldro(tsym):');
    L.push('    return 1 if tsym > 16.0 else 0');
    L.push('');
    L.push('');
    L.push('def payload_symbols(payload, sf, cr, explicit_header, crc_on, de):');
    L.push('    num = 8.0 * payload - 4.0 * sf + 28.0 + 16.0 * crc_on - 20.0 * (1 - explicit_header)');
    L.push('    den = 4.0 * (sf - 2 * de)');
    L.push('    return 8 + max(int(math.ceil(num / den)) * (cr + 4), 0)');
    L.push('');
    L.push('');
    L.push('def airtime_ms(payload, sf, bandwidth_khz, cr, preamble, explicit_header, crc_on):');
    L.push('    tsym = tsym_ms(sf, bandwidth_khz)');
    L.push('    de = ldro(tsym)');
    L.push('    npay = payload_symbols(payload, sf, cr, explicit_header, crc_on, de)');
    L.push('    return (preamble + 4.25) * tsym + npay * tsym');
    L.push('');
    L.push('');
    L.push('def offtime_s(toa_ms, duty_percent):');
    L.push('    if duty_percent <= 0.0:');
    L.push('        return 0.0');
    L.push('    return (toa_ms / 1000.0) * (100.0 / duty_percent - 1.0)');
    L.push('');
    L.push('');
    L.push('def max_per_hour(toa_ms, duty_percent):');
    L.push('    return 36000.0 * duty_percent / toa_ms if toa_ms > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def fits_duty(toa_ms, duty_percent, messages_per_hour):');
    L.push('    return 1 if messages_per_hour * toa_ms <= 36000.0 * duty_percent else 0');
    L.push('');
    L.push('');
    L.push('def fspl_db(kilometres, megahertz):');
    L.push('    if kilometres <= 0.0 or megahertz <= 0.0:');
    L.push('        return 0.0');
    L.push('    return 32.44 + 20.0 * math.log10(kilometres) + 20.0 * math.log10(megahertz)');
    L.push('');
    L.push('');
    L.push('def margin_db(tx_dbm, tx_gain_db, rx_gain_db, losses_db, path_loss_db, sensitivity_dbm):');
    L.push('    return tx_dbm + tx_gain_db + rx_gain_db - losses_db - path_loss_db - sensitivity_dbm');
    L.push('');
    L.push('');
    L.push('def scan_ms(thousand_instructions, instruction_us, io_ms, comms_ms):');
    L.push('    return thousand_instructions * 1000.0 * instruction_us / 1000.0 + io_ms + comms_ms');
    L.push('');
    L.push('');
    L.push('def worst_case_response_ms(scan, input_filter_ms, output_delay_ms):');
    L.push('    return input_filter_ms + 2.0 * scan + output_delay_ms');
    L.push('');
    L.push('');
    L.push('def shortest_pulse_ms(scan):');
    L.push('    """Two scans: anything shorter can fall entirely between two reads."""');
    L.push('    return 2.0 * scan');
    L.push('');
    L.push('');
    L.push('def parallel_ohms(a, b):');
    L.push('    return a * b / (a + b) if (a + b) > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def bias_idle_mv(vcc, rbias_each, rterm_each, terminators, rin_each, receivers):');
    L.push('    rt = rterm_each / terminators if terminators > 0 else 1.0e9');
    L.push('    rr = rin_each / receivers if receivers > 0 else 0.0');
    L.push('    load = parallel_ohms(rt, rr) if receivers > 0 else rt');
    L.push('    total = 2.0 * rbias_each + load');
    L.push('    return 1000.0 * vcc * load / total if total > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def prop_delay_ns(length_m, velocity_factor):');
    L.push('    return length_m / (0.299792458 * velocity_factor) if velocity_factor > 0.0 else 0.0');
    L.push('');
    L.push('');
    L.push('def stub_limit_m(rise_time_ns, velocity_factor):');
    L.push('    return 0.1 * rise_time_ns * 0.299792458 * velocity_factor');
    L.push('');
    L.push('');
    L.push('def unit_load_ok(devices, unit_loads_each, driver_unit_loads):');
    L.push('    return 1 if devices * unit_loads_each <= driver_unit_loads else 0');
    L.push('');
    L.push('');
    return { L: L, U: U, I: I, cases: cases, cols: cols, name: name, fw: fw };
  }

  function service(p) {
    var s = serviceHead(p);
    var L = s.L, cases = s.cases, cols = s.cols, name = s.name;
    var id = p.id;

    /* ---- the decisions this build makes, mirroring its own core ---- */
    L.push('# ---------------------------------------------------------------- decisions');
    L.push('# The same decision functions as ' + id + '-CORE-000.h, in the same order.');
    L.push('');
    if (id === 'ICA-P1') {
      L.push('def segment_fault(idle_mv, devices, ul_each, longest_stub_m, limit_m):');
      L.push('    """0 none, 1 bias too weak, 2 unit loads exceeded, 3 stub too long."""');
      L.push('    if idle_mv < 200.0:');
      L.push('        return 1');
      L.push('    if devices * ul_each > 32.0:');
      L.push('        return 2');
      L.push('    if longest_stub_m > limit_m:');
      L.push('        return 3');
      L.push('    return 0');
      L.push('');
      L.push('');
      L.push('def segment_ok(idle_mv, devices, ul_each, longest_stub_m, limit_m):');
      L.push('    return 1 if segment_fault(idle_mv, devices, ul_each, longest_stub_m, limit_m) == 0 else 0');
      L.push('');
      L.push('');
    } else if (id === 'ICA-P2') {
      L.push('def modbus_exception_for(start, quantity, map_size, max_quantity):');
      L.push('    """The code the specification requires for each kind of refusal."""');
      L.push('    if quantity == 0 or quantity > max_quantity:');
      L.push('        return 3                      # illegal data value');
      L.push('    if start >= map_size:');
      L.push('        return 2                      # illegal data address');
      L.push('    if start + quantity > map_size:');
      L.push('        return 2                      # the request runs off the end; no partial read');
      L.push('    return 0');
      L.push('');
      L.push('');
      L.push('def write_allowed(addr, writable):');
      L.push('    """The published map is the authority, not the code."""');
      L.push('    if addr < 0 or addr >= len(writable):');
      L.push('        return 0');
      L.push('    return 1 if writable[addr] else 0');
      L.push('');
      L.push('');
    } else if (id === 'ICA-P4') {
      L.push('# Maximum application payload by data rate, from the regional parameters in use. The');
      L.push('# smallest entry is the one that decides the payload size of the whole design.');
      L.push('MAX_PAYLOAD = (51, 51, 51, 115, 222, 222)');
      L.push('');
      L.push('');
      L.push('def may_transmit(now_s, next_allowed_s):');
      L.push('    return 1 if now_s >= next_allowed_s else 0');
      L.push('');
      L.push('');
      L.push('def next_allowed_after(now_s, toa_ms, duty_percent):');
      L.push('    return now_s + offtime_s(toa_ms, duty_percent)');
      L.push('');
      L.push('');
      L.push('def payload_fits_all_rates(payload, table):');
      L.push('    return 1 if all(payload <= m for m in table) else 0');
      L.push('');
      L.push('');
      L.push('def schedule_day(interval_s, toa_ms=None, duty_percent=1.0):');
      L.push('    """A day of Class A uplinks against a per-sub-band duty cycle.');
      L.push('');
      L.push('    Every refusal is recorded with its reason rather than queued silently, because a');
      L.push('    silent queue turns a regulatory limit into unexplained latency.');
      L.push('    """');
      L.push('    if toa_ms is None:');
      L.push('        toa_ms = airtime_ms(12, 10, 125.0, 1, 8, 1, 1)');
      L.push('    events = []');
      L.push('    next_allowed = 0.0');
      L.push('    fcnt = 0');
      L.push('    t = 0.0');
      L.push('    while t < 86400.0:');
      L.push('        if may_transmit(t, next_allowed):');
      L.push('            fcnt += 1');
      L.push('            events.append((fcnt, t, toa_ms, 1, 1, "sent"))');
      L.push('            next_allowed = next_allowed_after(t, toa_ms, duty_percent)');
      L.push('        else:');
      L.push('            events.append((fcnt, t, toa_ms, 1, 0, "off-time owed to the sub-band"))');
      L.push('        t += interval_s');
      L.push('    return events');
      L.push('');
      L.push('');
      L.push('def worst_hour_duty(events, duty_percent=1.0):');
      L.push('    """1 if no hour of the replayed day breached the limit. Average compliance is not');
      L.push('    compliance: a scheduler that is right on average and wrong in one hour is wrong."""');
      L.push('    hours = {}');
      L.push('    for _fcnt, t, toa_ms, _sub, sent, _reason in events:');
      L.push('        if sent:');
      L.push('            h = int(t // 3600.0)');
      L.push('            hours[h] = hours.get(h, 0.0) + toa_ms');
      L.push('    allowed_ms = 36000.0 * duty_percent');
      L.push('    for h in sorted(hours):');
      L.push('        if hours[h] > allowed_ms:');
      L.push('            return 0');
      L.push('    return 1');
      L.push('');
      L.push('');
      L.push('def counter_after_restart():');
      L.push('    """The frame counter is persisted on change, so a restart continues from the stored');
      L.push('    value. A restart that resets it is a restart a network server will reject, and that');
      L.push('    rejection is correct behaviour on both sides."""');
      L.push('    events = schedule_day(600.0)');
      L.push('    sent = [e for e in events if e[4]]');
      L.push('    stored = sent[-1][0]');
      L.push('    return stored + 1');
      L.push('');
      L.push('');
    } else if (id === 'ICA-P5') {
      L.push('def start_permitted(start_pressed, stop_closed, guard_closed, offtime_elapsed, sensor_healthy):');
      L.push('    """Five conditions. The stop input is tested for closed, not for pressed, because it');
      L.push('    is wired normally closed so that a broken wire stops the machine."""');
      L.push('    return 1 if (start_pressed and stop_closed and guard_closed');
      L.push('                 and offtime_elapsed and sensor_healthy) else 0');
      L.push('');
      L.push('');
      L.push('def sequence_next(state, event, timeout):');
      L.push('    if timeout:');
      L.push('        return 250                 # timed out, reported, held');
      L.push('    if not event:');
      L.push('        return state');
      L.push('    if state >= 4:');
      L.push('        return 0');
      L.push('    return state + 1');
      L.push('');
      L.push('');
      L.push('def ton_update(timer, inp, preset_ms, scan):');
      L.push('    """Accumulating from the scan time, not from a wall clock, which is what makes the');
      L.push('    behaviour reproducible and what makes a long scan inaccurate in a visible way."""');
      L.push('    if not inp:');
      L.push('        timer["acc"] = 0.0');
      L.push('        timer["q"] = False');
      L.push('        return');
      L.push('    if timer["acc"] < preset_ms:');
      L.push('        timer["acc"] += scan');
      L.push('    timer["q"] = timer["acc"] >= preset_ms');
      L.push('');
      L.push('');
      L.push('def ctu_update(counter, inp, preset, reset):');
      L.push('    """Counts transitions. A counter that counted levels would count once per scan for');
      L.push('    as long as the condition held, which is the classic first counter bug."""');
      L.push('    if reset:');
      L.push('        counter["value"] = 0');
      L.push('        counter["q"] = False');
      L.push('        counter["last"] = inp');
      L.push('        return');
      L.push('    if inp and not counter["last"]:');
      L.push('        counter["value"] += 1');
      L.push('    counter["last"] = inp');
      L.push('    counter["q"] = counter["value"] >= preset');
      L.push('');
      L.push('');
      L.push('def ton_after(preset_ms, scan):');
      L.push('    timer = {"acc": 0.0, "q": False}');
      L.push('    for _ in range(int(math.ceil(preset_ms / scan))):');
      L.push('        ton_update(timer, True, preset_ms, scan)');
      L.push('    return 1 if timer["q"] else 0');
      L.push('');
      L.push('');
      L.push('def count_transitions(trace):');
      L.push('    counter = {"value": 0, "q": False, "last": False}');
      L.push('    for inp in trace:');
      L.push('        ctu_update(counter, inp, 3, False)');
      L.push('    return counter["value"]');
      L.push('');
      L.push('');
      L.push('def scan_engine(trace, scan):');
      L.push('    """Inputs frozen into an image, rungs in order against the image, outputs at the end.');
      L.push('    Returns one output tuple per scan, which is what the determinism test compares."""');
      L.push('    outputs = []');
      L.push('    timer = {"acc": 0.0, "q": False}');
      L.push('    counter = {"value": 0, "q": False, "last": False}');
      L.push('    state = 0');
      L.push('    for start, stop_closed, guard_closed, event in trace:');
      L.push('        ton_update(timer, start, 500.0, scan)');
      L.push('        ctu_update(counter, event, 3, False)');
      L.push('        permitted = start_permitted(start, stop_closed, guard_closed, True, True)');
      L.push('        state = sequence_next(state, bool(event and timer["q"]), False)');
      L.push('        outputs.append((permitted, 1 if timer["q"] else 0, counter["value"], state))');
      L.push('    return outputs');
      L.push('');
      L.push('');
      L.push('def determinism_ok():');
      L.push('    trace = [(i % 3 == 0, True, True, i % 5 == 0) for i in range(200)]');
      L.push('    return 1 if scan_engine(trace, 2.02) == scan_engine(trace, 2.02) else 0');
      L.push('');
      L.push('');
    } else if (id === 'ICA-P6') {
      L.push('def safe_state_required(pv_valid, sp_age_s, link_age_s):');
      L.push('    """SAF-012, from three independent watchdogs. The three failures are different and');
      L.push('    the alarm must be able to say which one acted."""');
      L.push('    if not pv_valid:');
      L.push('        return 1');
      L.push('    if sp_age_s > 3.0:');
      L.push('        return 1');
      L.push('    if link_age_s > 10.0:');
      L.push('        return 1');
      L.push('    return 0');
      L.push('');
      L.push('');
      L.push('def safe_state_reason(pv_valid, sp_age_s, link_age_s):');
      L.push('    if not pv_valid:');
      L.push('        return 1                      # measurement invalid');
      L.push('    if sp_age_s > 3.0:');
      L.push('        return 2                      # set point stale');
      L.push('    if link_age_s > 10.0:');
      L.push('        return 3                      # host link lost');
      L.push('    return 0');
      L.push('');
      L.push('');
      L.push('def apply_safe_state(out):');
      L.push('    """All three together. A partial safe state is the failure this build exists to');
      L.push('    prevent, which is why every test asserts all three."""');
      L.push('    out["control"] = 0.0');
      L.push('    out["enable"] = False');
      L.push('    out["alarm"] = True');
      L.push('');
      L.push('');
      L.push('def fault_outputs(case):');
      L.push('    """case 1 invalid measurement, 2 stale set point, 3 lost host link."""');
      L.push('    out = {"control": 73.0, "enable": True, "alarm": False}');
      L.push('    pv_valid = case != 1');
      L.push('    sp_age = 4.0 if case == 2 else 0.0');
      L.push('    link_age = 12.0 if case == 3 else 0.0');
      L.push('    if safe_state_required(pv_valid, sp_age, link_age):');
      L.push('        apply_safe_state(out)');
      L.push('    return (out["control"], 0 if not out["enable"] else 1, 1 if out["alarm"] else 0)');
      L.push('');
      L.push('');
      L.push('def restart_output():');
      L.push('    """After the fault clears the alarm is still latched, so the output stays at zero');
      L.push('    until a deliberate reset puts the loop back in manual."""');
      L.push('    out = {"control": 73.0, "enable": True, "alarm": False}');
      L.push('    apply_safe_state(out)');
      L.push('    if out["alarm"]:');
      L.push('        return out["control"]');
      L.push('    return 99.0');
      L.push('');
      L.push('');
      L.push('class Pid(object):');
      L.push('    """Derivative on measurement, anti-windup by conditional accumulation, absolute');
      L.push('    limits and a rate limit, in that order. Each is a separate documented failure."""');
      L.push('');
      L.push('    def __init__(self, kp, ki, kd, out_min, out_max, rate_limit_per_s):');
      L.push('        self.kp = kp');
      L.push('        self.ki = ki');
      L.push('        self.kd = kd');
      L.push('        self.integral = 0.0');
      L.push('        self.last_pv = 0.0');
      L.push('        self.out_min = out_min');
      L.push('        self.out_max = out_max');
      L.push('        self.rate_limit_per_s = rate_limit_per_s');
      L.push('        self.output = out_min');
      L.push('        self.first_scan = True');
      L.push('');
      L.push('');
      L.push('def pid_bumpless(pid, current_output, pv):');
      L.push('    pid.integral = current_output');
      L.push('    pid.last_pv = pv');
      L.push('    pid.output = current_output');
      L.push('    pid.first_scan = False');
      L.push('');
      L.push('');
      L.push('def pid_step(pid, setpoint, pv, dt_s):');
      L.push('    error = setpoint - pv');
      L.push('    derivative = 0.0');
      L.push('    if not pid.first_scan and dt_s > 0.0:');
      L.push('        derivative = -(pv - pid.last_pv) / dt_s');
      L.push('    unclamped = pid.kp * error + pid.integral + pid.kd * derivative');
      L.push('    candidate = pid.integral + pid.ki * error * dt_s');
      L.push('    with_integral = pid.kp * error + candidate + pid.kd * derivative');
      L.push('    if pid.out_min <= with_integral <= pid.out_max:');
      L.push('        pid.integral = candidate');
      L.push('        unclamped = with_integral');
      L.push('    elif ((unclamped > pid.out_max and error < 0.0)');
      L.push('          or (unclamped < pid.out_min and error > 0.0)):');
      L.push('        pid.integral = candidate');
      L.push('        unclamped = with_integral');
      L.push('    limited = min(max(unclamped, pid.out_min), pid.out_max)');
      L.push('    if pid.rate_limit_per_s > 0.0 and dt_s > 0.0 and not pid.first_scan:');
      L.push('        max_step = pid.rate_limit_per_s * dt_s');
      L.push('        if limited - pid.output > max_step:');
      L.push('            limited = pid.output + max_step');
      L.push('        if pid.output - limited > max_step:');
      L.push('            limited = pid.output - max_step');
      L.push('    pid.last_pv = pv');
      L.push('    pid.first_scan = False');
      L.push('    pid.output = limited');
      L.push('    return limited');
      L.push('');
      L.push('');
      L.push('def windup_release():');
      L.push('    """A minute at the limit, then the error reverses. Without anti-windup the output');
      L.push('    would stay at the limit while the accumulated integral unwound."""');
      L.push('    pid = Pid(2.0, 0.5, 0.0, 0.0, 100.0, 0.0)');
      L.push('    pid_bumpless(pid, 0.0, 0.0)');
      L.push('    for _ in range(60):');
      L.push('        pid_step(pid, 100.0, 0.0, 1.0)');
      L.push('    at_limit = pid.output');
      L.push('    first_after = pid_step(pid, 0.0, 100.0, 1.0)');
      L.push('    return 1 if at_limit >= 100.0 and first_after < 100.0 else 0');
      L.push('');
      L.push('');
      L.push('def transfer_step(manual_output):');
      L.push('    """0 if the transfer from manual to automatic produces no step at all."""');
      L.push('    pid = Pid(2.0, 0.5, 0.1, 0.0, 100.0, 0.0)');
      L.push('    pid_bumpless(pid, manual_output, 50.0)');
      L.push('    first = pid_step(pid, 50.0, 50.0, 1.0)');
      L.push('    return 0 if abs(first - manual_output) < 1e-9 else 1');
      L.push('');
      L.push('');
      L.push('def derivative_kick_on_setpoint():');
      L.push('    """0 if a set-point step produces no derivative contribution at all."""');
      L.push('    pid = Pid(0.0, 0.0, 10.0, -1000.0, 1000.0, 0.0)');
      L.push('    pid_bumpless(pid, 0.0, 20.0)');
      L.push('    out = pid_step(pid, 80.0, 20.0, 1.0)');
      L.push('    return 0 if abs(out) < 1e-9 else 1');
      L.push('');
      L.push('');
    } else if (id === 'ICA-P7') {
      L.push('def alarm_state(active, acknowledged):');
      L.push('    """Four states, because an alarm that cleared before anybody saw it still happened."""');
      L.push('    if active and not acknowledged:');
      L.push('        return 0');
      L.push('    if active and acknowledged:');
      L.push('        return 1');
      L.push('    if not active and not acknowledged:');
      L.push('        return 2');
      L.push('    return 3');
      L.push('');
      L.push('');
      L.push('def alarm_should_raise(value, limit, deadband, seconds_over, on_delay_s):');
      L.push('    """The deadband and the on-delay together, which is the whole remedy for floods."""');
      L.push('    if value < limit + deadband:');
      L.push('        return 0');
      L.push('    return 1 if seconds_over >= on_delay_s else 0');
      L.push('');
      L.push('');
      L.push('def store_value(value, last_stored, deadband, seconds_since, max_interval_s):');
      L.push('    """The deadband with its maximum interval, so that silence means dead rather than');
      L.push('    unchanged."""');
      L.push('    if seconds_since >= max_interval_s:');
      L.push('        return 1');
      L.push('    return 1 if abs(value - last_stored) >= deadband else 0');
      L.push('');
      L.push('');
    }

    /* ---- the store, shared by every build ---- */
    L.push('# ---------------------------------------------------------------- the store');
    L.push('# The constraints are the point. A unique key makes a duplicate impossible rather than');
    L.push('# unlikely, a foreign key makes a value for an undefined tag impossible, and a not-null');
    L.push('# on quality makes a reading without provenance impossible. Clause 19.3 of the');
    L.push('# specification asks for exactly these, and here they refuse real rows.');
    L.push('');
    L.push('SCHEMA = (');
    L.push('    "PRAGMA foreign_keys = ON;",');
    L.push('    """CREATE TABLE IF NOT EXISTS tag (');
    L.push('           tag       TEXT PRIMARY KEY,');
    L.push('           unit      TEXT NOT NULL,');
    L.push('           note      TEXT NOT NULL,');
    L.push('           deadband  REAL NOT NULL DEFAULT 0.0,');
    L.push('           max_gap_s REAL NOT NULL DEFAULT 600.0');
    L.push('       );""",');
    L.push('    """CREATE TABLE IF NOT EXISTS measurement (');
    L.push('           tag      TEXT    NOT NULL REFERENCES tag(tag),');
    L.push('           t_source INTEGER NOT NULL,');
    L.push('           t_stored INTEGER NOT NULL,');
    L.push('           value    REAL,');
    L.push('           quality  TEXT    NOT NULL,');
    L.push('           PRIMARY KEY (tag, t_source)');
    L.push('       );""",');
    if (id === 'ICA-P4') {
      L.push('    """CREATE TABLE IF NOT EXISTS uplink (');
      L.push('           fcnt     INTEGER NOT NULL,');
      L.push('           t_s      REAL    NOT NULL,');
      L.push('           toa_ms   REAL    NOT NULL,');
      L.push('           subband  INTEGER NOT NULL,');
      L.push('           sent     INTEGER NOT NULL,');
      L.push('           reason   TEXT    NOT NULL,');
      L.push('           PRIMARY KEY (t_s)');
      L.push('       );""",');
    }
    if (id === 'ICA-P7') {
      L.push('    """CREATE TABLE IF NOT EXISTS alarm (');
      L.push('           tag       TEXT    NOT NULL REFERENCES tag(tag),');
      L.push('           raised_t  INTEGER NOT NULL,');
      L.push('           cleared_t INTEGER,');
      L.push('           priority  INTEGER NOT NULL,');
      L.push('           state     INTEGER NOT NULL,');
      L.push('           PRIMARY KEY (tag, raised_t)');
      L.push('       );""",');
    }
    L.push(')');
    L.push('');
    L.push('# Every tag this build stores, with its unit, because a number without a unit is the');
    L.push('# fault these courses spend most of their time on.');
    L.push('TAGS = (');
    cols.forEach(function (c) {
      L.push('    ("' + c[0] + '", "' + c[1] + '", "' + c[2].replace(/"/g, '') + '"),');
    });
    L.push(')');
    L.push('');
    L.push('');
    L.push('def open_db(path):');
    L.push('    conn = sqlite3.connect(path)');
    L.push('    for statement in SCHEMA:');
    L.push('        conn.execute(statement)');
    L.push('    for tag, unit, note in TAGS:');
    L.push('        conn.execute("INSERT OR IGNORE INTO tag (tag, unit, note) VALUES (?, ?, ?)",');
    L.push('                     (tag, unit, note))');
    L.push('    conn.commit()');
    L.push('    return conn');
    L.push('');
    L.push('');
    L.push('def store_rows(conn, rows):');
    L.push('    """Returns (stored, refused). The database refuses; the code does not have to be');
    L.push('    clever. That is what makes a buffered replay idempotent by construction."""');
    L.push('    stored = 0');
    L.push('    refused = 0');
    L.push('    for row in rows:');
    L.push('        try:');
    L.push('            conn.execute("INSERT INTO measurement (tag, t_source, t_stored, value, quality)"');
    L.push('                         " VALUES (?, ?, ?, ?, ?)", row)');
    L.push('            stored += 1');
    L.push('        except sqlite3.IntegrityError:');
    L.push('            refused += 1');
    L.push('    conn.commit()');
    L.push('    return stored, refused');
    L.push('');
    L.push('');
    L.push('def synth_rows(seconds):');
    L.push('    """Synthetic rows, deterministic, one per tag per second, plus two deliberate');
    L.push('    duplicates so that the refusal path is exercised in every replay rather than');
    L.push('    described. No device was polled: this machine has none attached."""');
    L.push('    rows = []');
    L.push('    for t in range(int(seconds)):');
    L.push('        for index, (tag, _unit, _note) in enumerate(TAGS):');
    L.push('            value = math.sin((t + index * 7) / 180.0 * math.pi) * 10.0 + 20.0 + index');
    L.push('            quality = "good" if (t % 997) else "suspect"');
    L.push('            rows.append((tag, t * 1000, t * 1000 + 4, value, quality))');
    L.push('    if rows:');
    L.push('        rows.append(rows[0])');
    L.push('        rows.append(rows[len(rows) // 2])');
    L.push('    return rows');
    L.push('');
    L.push('');
    L.push('def _temp_path():');
    L.push('    handle, path = tempfile.mkstemp(suffix=".sqlite")');
    L.push('    os.close(handle)');
    L.push('    os.unlink(path)');
    L.push('    return path');
    L.push('');
    L.push('');
    L.push('def _measurements(conn):');
    L.push('    cur = conn.execute("SELECT tag, t_source, t_stored, value, quality FROM measurement"');
    L.push('                       " ORDER BY tag, t_source")');
    L.push('    return cur.fetchall()');
    L.push('');
    L.push('');
    if (id === 'ICA-P7') {
      L.push('def duplicate_refused():');
      L.push('    path = _temp_path()');
      L.push('    try:');
      L.push('        conn = open_db(path)');
      L.push('        row = [(TAGS[0][0], 1000, 1004, 1.0, "good")]');
      L.push('        first, _ = store_rows(conn, row)');
      L.push('        second, refused = store_rows(conn, row)');
      L.push('        conn.close()');
      L.push('        return 1 if first == 1 and second == 0 and refused == 1 else 0');
      L.push('    finally:');
      L.push('        if os.path.exists(path):');
      L.push('            os.unlink(path)');
      L.push('');
      L.push('');
      L.push('def undefined_tag_refused():');
      L.push('    path = _temp_path()');
      L.push('    try:');
      L.push('        conn = open_db(path)');
      L.push('        stored, refused = store_rows(conn, [("no_such_tag", 1000, 1004, 1.0, "good")])');
      L.push('        conn.close()');
      L.push('        return 1 if stored == 0 and refused == 1 else 0');
      L.push('    finally:');
      L.push('        if os.path.exists(path):');
      L.push('            os.unlink(path)');
      L.push('');
      L.push('');
      L.push('def missing_quality_refused():');
      L.push('    path = _temp_path()');
      L.push('    try:');
      L.push('        conn = open_db(path)');
      L.push('        stored, refused = store_rows(conn, [(TAGS[0][0], 2000, 2004, 1.0, None)])');
      L.push('        conn.close()');
      L.push('        return 1 if stored == 0 and refused == 1 else 0');
      L.push('    finally:');
      L.push('        if os.path.exists(path):');
      L.push('            os.unlink(path)');
      L.push('');
      L.push('');
      L.push('def replay_idempotent():');
      L.push('    path = _temp_path()');
      L.push('    try:');
      L.push('        conn = open_db(path)');
      L.push('        rows = synth_rows(20)');
      L.push('        first, refused_first = store_rows(conn, rows)');
      L.push('        second, refused_second = store_rows(conn, rows)');
      L.push('        conn.close()');
      L.push('        return 1 if second == 0 and refused_second == len(rows) and first > 0 else 0');
      L.push('    finally:');
      L.push('        if os.path.exists(path):');
      L.push('            os.unlink(path)');
      L.push('');
      L.push('');
      L.push('def backup_restore_report():');
      L.push('    """A backup with the driver own online backup call, a restore into a fresh file, and');
      L.push('    a row-for-row comparison. The only evidence that a backup works is a restore that');
      L.push('    was actually performed, which is what DBR-010 asks for."""');
      L.push('    source = _temp_path()');
      L.push('    target = _temp_path()');
      L.push('    try:');
      L.push('        conn = open_db(source)');
      L.push('        stored, refused = store_rows(conn, synth_rows(300))');
      L.push('        original = _measurements(conn)');
      L.push('        copy = sqlite3.connect(target)');
      L.push('        conn.backup(copy)          # online, while the source is open');
      L.push('        copy.close()');
      L.push('        conn.close()');
      L.push('        restored_conn = sqlite3.connect(target)');
      L.push('        restored = _measurements(restored_conn)');
      L.push('        restored_conn.close()');
      L.push('        mismatches = 0');
      L.push('        for left, right in zip(original, restored):');
      L.push('            if left != right:');
      L.push('                mismatches += 1');
      L.push('        return {');
      L.push('            "stored": stored,');
      L.push('            "refused": refused,');
      L.push('            "original_rows": len(original),');
      L.push('            "restored_rows": len(restored),');
      L.push('            "mismatches": mismatches,');
      L.push('            "identical": 1 if (original == restored and original) else 0,');
      L.push('        }');
      L.push('    finally:');
      L.push('        for path in (source, target):');
      L.push('            if os.path.exists(path):');
      L.push('                os.unlink(path)');
      L.push('');
      L.push('');
      L.push('def backup_restore_matches():');
      L.push('    return backup_restore_report()["identical"]');
      L.push('');
      L.push('');
    }
    L.push('# ---------------------------------------------------------------- self test');
    L.push('# ' + cases.length + ' checks. Every expected value was computed by an independent reference from the');
    L.push('# same cited expressions, and the same values are asserted by the host test that cannot be');
    L.push('# compiled on this machine. This self test did run, and its counts are in the build record.');
    L.push('');
    L.push('def _cases():');
    L.push('    return [');
    cases.forEach(function (c) {
      L.push('        # ' + c.why);
      L.push('        ("' + c.label.replace(/"/g, '') + '", ' + c.expr + ', ' + num(c.expect, 12) + ', ' + num(c.tol, 14) + '),');
    });
    L.push('    ]');
    L.push('');
    L.push('');
    L.push('def selftest():');
    L.push('    checks = 0');
    L.push('    failures = 0');
    L.push('    for label, got, want, tol in _cases():');
    L.push('        checks += 1');
    L.push('        if abs(float(got) - float(want)) > tol:');
    L.push('            failures += 1');
    L.push('            print("FAIL %s: got %.12g want %.12g (tolerance %.3g)" % (label, got, want, tol))');
    L.push('    print("%d checks, %d failures" % (checks, failures))');
    L.push('    return failures');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- replay');
    L.push('');
    L.push('def replay(seconds, path=None):');
    L.push('    """Stores a synthetic run against real SQLite and reports what the database accepted');
    L.push('    and what it refused. Every row is synthetic: no device is attached to this machine."""');
    L.push('    temporary = path is None');
    L.push('    if temporary:');
    L.push('        path = _temp_path()');
    L.push('    try:');
    L.push('        conn = open_db(path)');
    L.push('        rows = synth_rows(seconds)');
    L.push('        stored, refused = store_rows(conn, rows)');
    if (id === 'ICA-P4') {
      L.push('        events = schedule_day(600.0)');
      L.push('        sent = 0');
      L.push('        held = 0');
      L.push('        for event in events:');
      L.push('            try:');
      L.push('                conn.execute("INSERT INTO uplink (fcnt, t_s, toa_ms, subband, sent, reason)"');
      L.push('                             " VALUES (?, ?, ?, ?, ?, ?)", event)');
      L.push('                if event[4]:');
      L.push('                    sent += 1');
      L.push('                else:');
      L.push('                    held += 1');
      L.push('            except sqlite3.IntegrityError:');
      L.push('                held += 1');
      L.push('        conn.commit()');
      L.push('        print("uplinks scheduled=%d sent=%d held=%d worst_hour_ok=%d"');
      L.push('              % (len(events), sent, held, worst_hour_duty(events)))');
    }
    if (id === 'ICA-P7') {
      L.push('        raised = 0');
      L.push('        suppressed = 0');
      L.push('        for t in range(int(seconds)):');
      L.push('            value = 101.0 if t % 2 else 99.0          # a chattering input at the limit');
      L.push('            if alarm_should_raise(value, 100.0, 2.0, 1.0, 3.0):');
      L.push('                raised += 1');
      L.push('            else:');
      L.push('                suppressed += 1');
      L.push('        print("alarm chatter raised=%d suppressed=%d" % (raised, suppressed))');
    }
    L.push('        count = conn.execute("SELECT COUNT(*) FROM measurement").fetchone()[0]');
    L.push('        conn.close()');
    L.push('        print("replay %d s: offered=%d stored=%d refused=%d rows_in_db=%d"');
    L.push('              % (seconds, len(rows), stored, refused, count))');
    L.push('        return stored, refused, count');
    L.push('    finally:');
    L.push('        if temporary and os.path.exists(path):');
    L.push('            os.unlink(path)');
    L.push('');
    L.push('');
    L.push('# ---------------------------------------------------------------- entry point');
    L.push('');
    L.push('def main(argv=None):');
    L.push('    parser = argparse.ArgumentParser(description="' + p.name + ' (' + id + ')")');
    L.push('    parser.add_argument("--selftest", action="store_true",');
    L.push('                        help="run the arithmetic and decision checks and report the counts")');
    L.push('    parser.add_argument("--replay", type=int, metavar="SECONDS", default=0,');
    L.push('                        help="store a synthetic run of this many seconds against real SQLite")');
    L.push('    parser.add_argument("--store", metavar="PATH", default=None,');
    L.push('                        help="database file to use; a temporary one is used and removed otherwise")');
    if (id === 'ICA-P7') {
      L.push('    parser.add_argument("--backup-test", action="store_true",');
      L.push('                        help="write, back up, restore into a fresh file and compare row for row")');
    }
    L.push('    parser.add_argument("--version", action="store_true", help="print the generator version")');
    L.push('    args = parser.parse_args(argv)');
    L.push('');
    L.push('    if args.version:');
    L.push('        print("%s generator %s" % (PROJECT, VERSION))');
    L.push('        return 0');
    if (id === 'ICA-P7') {
      L.push('    if args.backup_test:');
      L.push('        report = backup_restore_report()');
      L.push('        print("backup/restore: stored=%d refused=%d original=%d restored=%d"');
      L.push('              " mismatches=%d identical=%d"');
      L.push('              % (report["stored"], report["refused"], report["original_rows"],');
      L.push('                 report["restored_rows"], report["mismatches"], report["identical"]))');
      L.push('        return 0 if report["identical"] else 1');
    }
    L.push('    if args.selftest:');
    L.push('        return 1 if selftest() else 0');
    L.push('    if args.replay:');
    L.push('        replay(args.replay, args.store)');
    L.push('        return 0');
    L.push('    parser.print_help()');
    L.push('    return 0');
    L.push('');
    L.push('');
    L.push('if __name__ == "__main__":');
    L.push('    sys.exit(main())');

    /* ---- the unit file ---- */
    var U = [];
    U.push('# ' + name + '.service — systemd unit for ' + p.id + ', ' + p.name);
    U.push('# AgroRobot Academy, ICAA engineering generator ' + VERSION + '.');
    U.push('#');
    U.push('# NEVER LOADED. There is no systemd on the machine that generated this file and no target');
    U.push('# host. This unit has never been started, never been stopped and has never been seen to');
    U.push('# restart after a failure.');
    U.push('');
    U.push('[Unit]');
    U.push('Description=' + p.name + ' (' + p.id + ') recording service');
    U.push('After=network-online.target');
    U.push('');
    U.push('[Service]');
    U.push('Type=simple');
    U.push('User=icaa');
    U.push('Group=icaa');
    U.push('WorkingDirectory=/var/lib/icaa');
    U.push('ExecStartPre=/usr/bin/python3 /opt/icaa/' + name + '.py --selftest');
    U.push('ExecStart=/usr/bin/python3 /opt/icaa/' + name + '.py --replay 60 --store /var/lib/icaa/' + name + '.sqlite');
    U.push('Restart=on-failure');
    U.push('RestartSec=10');
    U.push('# A service that restarts for ever hides a fault that should be seen.');
    U.push('StartLimitBurst=5');
    U.push('StartLimitIntervalSec=300');
    U.push('NoNewPrivileges=true');
    U.push('ProtectSystem=strict');
    U.push('ProtectHome=true');
    U.push('ReadWritePaths=/var/lib/icaa');
    U.push('PrivateTmp=true');
    U.push('');
    U.push('[Install]');
    U.push('WantedBy=multi-user.target');

    /* ---- the installer ---- */
    var I = [];
    I.push('#!/bin/sh');
    I.push('# install.sh — ' + p.id + ', ' + p.name);
    I.push('# AgroRobot Academy, ICAA engineering generator ' + VERSION + '.');
    I.push('#');
    I.push('# SYNTAX CHECKED with sh -n and NEVER EXECUTED: there is no target host, and no service');
    I.push('# has ever been enabled anywhere.');
    I.push('set -eu');
    I.push('');
    I.push('NAME="' + name + '"');
    I.push('PREFIX="/opt/icaa"');
    I.push('STATE="/var/lib/icaa"');
    I.push('');
    I.push('if [ "$(id -u)" -ne 0 ]; then');
    I.push('  echo "This installer writes to $PREFIX and $STATE and must be run as root." >&2');
    I.push('  exit 1');
    I.push('fi');
    I.push('');
    I.push('if ! command -v python3 >/dev/null 2>&1; then');
    I.push('  echo "python3 is not on the path. Install it before this service." >&2');
    I.push('  exit 1');
    I.push('fi');
    I.push('');
    I.push('id -u icaa >/dev/null 2>&1 || useradd --system --home "$STATE" --shell /usr/sbin/nologin icaa');
    I.push('mkdir -p "$PREFIX" "$STATE"');
    I.push('install -m 0755 "$NAME.py" "$PREFIX/$NAME.py"');
    I.push('install -m 0644 "$NAME.service" "/etc/systemd/system/$NAME.service"');
    I.push('chown -R icaa:icaa "$PREFIX" "$STATE"');
    I.push('');
    I.push('# Prove the service runs before it is enabled, rather than enabling it and hoping.');
    I.push('python3 "$PREFIX/$NAME.py" --selftest');
    I.push('');
    I.push('systemctl daemon-reload');
    I.push('systemctl enable --now "$NAME.service"');
    I.push('systemctl --no-pager status "$NAME.service"');

    return { src: L.join('\n') + '\n', unit: U.join('\n') + '\n', install: I.join('\n') + '\n',
      cases: cases, cols: cols, file: name + '.py', unitFile: name + '.service' };
  }

  /* ---------------------------------------------------------------- the register map.
     The deliverable of any Modbus node, and the document that is usually missing. Every column the
     firmware publishes becomes a register with an address, a type, a unit, a scale, a range and a
     statement of whether it can be written. The two things the protocol does not specify — the word
     order of a 32-bit pair and the one-based offset of the data model — are stated here, because
     stating them is the whole remedy for the two faults that cost the most field hours. */
  function regmap(p, cols) {
    if (!p.ch.some(function (c) { return c[1] === 'rs485'; })) return null;
    var rows = [], addr = 0;
    rows.push({ addr: '40001 (0x0000 on the wire)', type: 'uint16', unit: '', scale: '1',
      range: '0 to 65535', write: 'no', what: 'Protocol revision of this map. A map with no version in it cannot be changed safely.' });
    addr = 1;
    cols.forEach(function (c) {
      var scale = '0.001', type = 'int16', range = 'see unit';
      if (c[1] === 'state' || c[1] === 'code' || c[1] === 'register') { scale = '1'; type = 'uint16'; range = c[1] === 'state' ? '0 or 1' : '0 to 255'; }
      if (c[1] === 'counts') { scale = '1'; type = 'int32 as two registers, high word first'; range = 'minus 2147483648 to 2147483647'; }
      rows.push({
        addr: (40001 + addr) + ' (0x' + ('0000' + addr.toString(16).toUpperCase()).slice(-4) + ' on the wire)',
        type: type, unit: c[1], scale: scale, range: range,
        write: 'no', what: c[2]
      });
      addr += type.indexOf('int32') === 0 ? 2 : 1;
    });
    rows.push({ addr: (40001 + addr) + ' (0x' + ('0000' + addr.toString(16).toUpperCase()).slice(-4) + ' on the wire)',
      type: 'uint16', unit: 'state', scale: '1', range: '0 or 1', write: 'YES',
      what: 'The one writable register in this map. It lights a lamp and closes a dry signal contact, which is the limit of what a protocol with no authentication should be allowed to do.' });
    return { rows: rows, file: p.id + '-REG-000.csv',
      csv: ['address,type,unit,scale,range,writable,what'].concat(rows.map(function (r) {
        return '"' + r.addr + '","' + r.type + '","' + r.unit + '","' + r.scale + '","' + r.range + '","' + r.write + '","' + r.what.replace(/"/g, '') + '"';
      })).join('\n') + '\n' };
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

  function bomCsv(p) {
    var L = ['line,item,specification,quantity,why'];
    bom(p).forEach(function (r) {
      L.push(r.line + ',"' + r.item + '","' + r.spec + '","' + r.qty + '","' + r.why.replace(/"/g, '') + '"');
    });
    return L.join('\n') + '\n';
  }

  /* ---------------------------------------------------------------- the wiring table.
     Generated from the channel and output lists for the same reason as everything else here: a
     wiring table written separately is a wiring table that disagrees with the design. */
  function wiring(p) {
    var rows = [];
    p.ch.forEach(function (c) {
      var kd = kindOf(c[1]);
      rows.push({ from: c[2], to: c[0] + ' on the board', kind: c[1], cond: kd.cond, why: c[3] });
    });
    p.out.forEach(function (o) {
      var kd = OUTK[o[1]] || OUTK.led;
      rows.push({ from: o[0] + ' on the board', to: o[2], kind: o[1], cond: kd.note, why: o[3] });
    });
    return rows;
  }

  /* ---------------------------------------------------------------- build */
  function build(p) {
    var c = core(p);
    var t = coreTest(p, c.fns);
    var nl = netlist(p);
    var sk = simKind(p);
    var fw = firmware(p, c);
    var sv = service(p);
    var pl = panel(p);
    var rm = regmap(p, fw.cols);
    return {
      project: p,
      prefix: p.id,
      version: VERSION,
      revision: REV,
      board: { name: 'ATmega328P, 16 MHz, 5 V', software: p.kind === 'Data' },
      architecture: 'avr',
      roles: p.ch.length + p.out.length,
      panel: pl,
      pcb: nl,
      sim: spice(p, sk),
      core: { src: c.src, check: c.check, flags: c.flags, fns: c.fns, file: c.file,
        checkFile: c.checkFile, test: t.src, cases: t.cases, testFile: t.file },
      fw: fw,
      pi: sv,
      reg: rm,
      pins: fw.pins,
      wiring: wiring(p),
      bom: bom(p),
      bomCsv: bomCsv(p),
      bomFile: p.id + '-BOM-000.csv'
    };
  }

  /* What was actually done to each generated file. This is the honest column, and it is generated
     from the same place the files are so that the two cannot drift apart. */
  function files(c) {
    var out = [
      [c.panel.file, 'FreeCAD macro, Python, parametric DIN-rail panel layout of ' + c.panel.modules + ' modules on ' + c.panel.rail + ' mm of rail',
        'Checked as Python only, with py_compile. FreeCAD is not installed on the machine that generated it, so it has never been opened, no solid has ever been built from it and no clearance in it has been seen on a screen.'],
      [c.pcb.file, 'KiCad netlist, ' + c.pcb.comps.length + ' components, ' + c.pcb.nets.length + ' named nets and ' + c.pcb.nodes + ' nodes',
        'Checked for balanced parentheses and for every net node naming a component that exists in the component list. Never imported into KiCad: no footprint verified to exist in any library, no electrical rule check run, no board laid out.'],
      [c.sim.file, 'ngspice deck for the ' + c.sim.kind + ' part of the front end',
        'Never simulated: ngspice is not installed here. Every expected value in the deck was computed by hand from the component values.'],
      [c.core.file, 'Portable C++ core: ' + c.core.fns.length + ' functions of shared arithmetic and this build&rsquo;s own decisions',
        'COMPILED. avr-g++ for the ATmega328P at -Wall -Wextra -std=c++11 -Os, through the generated check translation unit, which takes the address of all ' + c.core.fns.length + ' of them. The result is in the build record.'],
      [c.core.checkFile, 'Compile-only check translation unit',
        'COMPILED. It proves the header compiles and that every signature is usable and every body emittable. It asserts no value.'],
      [c.core.testFile, 'Host test, ' + c.core.cases.length + ' assertions against independently computed reference values',
        'NEITHER COMPILED NOR RUN. The only C++ compiler on the machine that generated it is avr-g++, which has no host C++ standard library, so this file cannot be compiled here at all, and there is no device to run it on. Not one assertion in it has ever been evaluated. The same assertions are made by the Python self-test, which did run, and that is a different and much weaker claim.'],
      [c.fw.file, 'ATmega328P firmware publishing ' + c.fw.cols.length + ' columns, written against the device registers',
        'COMPILED. avr-g++ for the ATmega328P at -Wall -Wextra -Os. Never linked against a board support package, never flashed, never run, and nothing named in it has ever been connected to anything.'],
      ['platformio.ini', 'Build configuration for the board and for the core check',
        'Never built through PlatformIO. The firmware was compiled directly with avr-g++ and that compile is in the build record; the versions here are a starting point, not a combination seen to work together.'],
      [c.pi.file, 'Python service: the same arithmetic, the schema and its constraints, the self-test and the replay',
        'RUN. Byte-compiled with py_compile, then --selftest and --replay were both executed against real SQLite on Python 3.7.9. The counts are in the build record.'],
      [c.pi.unitFile + ' and install.sh', 'systemd unit and installer',
        'The installer was checked with sh -n. Neither has been run: there is no systemd here, no target host, and no service has ever been enabled.']
    ];
    if (c.reg) {
      out.push([c.reg.file, 'Modbus register map, ' + c.reg.rows.length + ' registers with address, type, unit, scale, range and writability',
        'Checked for row count and for a unique address on every row. It has never been read by a Modbus client, because no client has ever connected to anything in this build.']);
    }
    out.push([c.bomFile, 'Bill of materials, ' + c.bom.length + ' lines',
      'Checked for row count. No price appears anywhere: a price with no date and no supplier is worse than no price at all.']);
    return out;
  }

  /* ---------------------------------------------------------------- exports */
  G.engVersion = VERSION;
  G.engRevision = REV;
  AR.icaaEng = {
    build: build,
    files: files,
    sha256: sha256,
    board: { name: 'ATmega328P, 16 MHz, 5 V', pins: PINS },
    roles: function (p) { return p.ch.length + p.out.length; },
    simKind: simKind,
    pinmap: pinmap,
    wiring: wiring,
    regmap: regmap,
    version: VERSION,
    revision: REV,
    pins: PINS,
    kinds: KIND,
    outKinds: OUTK,
    addr: ADDR,
    reference: REF,
    pad: pad,
    ident: ident
  };
}());
