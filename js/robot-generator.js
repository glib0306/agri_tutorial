/* AgroRobot Academy — robot generator, v1.0.0.
   Builds sections 06, 07, 09–15 and 18–20 for every robot that has a design spec (js/data-designs.js):
   motor/driver/battery/fuse selection (js/design-engine.js on supplier data), pin allocation, BOM,
   complete Arduino firmware, Raspberry Pi software, test plans and maintenance — all derived from the
   module library (js/robot-modules.js). Pure string generation; works in the browser and in Node
   (the build script compiles every generated firmware with PlatformIO and syntax-checks every Pi script). */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var GEN_VERSION = '1.0.0', FW_REV = '0.1.0', DATE = AR.PRICE_DATE || '2026-12-14';
  var MODS = AR.robotModules;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sig(x, n) { return AR.design.sig(x, n || 3); }
  function money(c) { return '$' + (c / 100).toFixed(2); }
  function code(lang, title, src, meta) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' + esc(lang) + (meta ? ' · ' + esc(meta) : '') +
      '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy><i class="bi bi-clipboard"></i> Copy</button>' + (AR.downloadBtnHtml ? AR.downloadBtnHtml(title) : '') + '</span></div><pre><code>' + esc(src.replace(/^\n/, '')) + '</code></pre></div>';
  }
  function table(head, rows, cls) {
    return '<div class="table-wrap"><table' + (cls ? ' class="' + cls + '"' : '') + '><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function flat(a) { return [].concat.apply([], a); }

  var INDOOR = ['greenhouse', 'barn', 'warehouse', 'packhouse', 'poultry house', 'lab'];
  var FUSES = [3, 5, 7.5, 10, 15, 20, 25, 30, 40];
  var PI_PINS = { L_PWM: 12, L_DIR: 5, R_PWM: 13, R_DIR: 6, DRV_EN: 25, ESTOP: 26, LAMP: 16 };

  /* ================================================================ drive selection */
  function driveInput(robot, spec) {
    var d = spec.drive, indoor = robot.environment.every(function (e) { return INDOOR.indexOf(e) !== -1; });
    return { massKg: d.mass, slopeDeg: d.slope, crr: indoor ? 0.06 : 0.15, muT: indoor ? 0.6 : 0.5, wheelR: AR.parts[d.wheel].radius,
      track: d.track, base: d.base, speed: d.speed, drawbarN: d.drawbar || 0 };
  }
  function chooseMotor(input, family) {
    var tried = [], fams = family === '5203' ? ['5203'] : [family, '5203'];
    for (var i = 0; i < fams.length; i++) {
      var p = AR.design.pickMotor(input, fams[i]);
      tried.push({ family: fams[i], ok: !!p, key: p && p.key });
      if (p) return { key: p.key, family: fams[i], tried: tried, fellBack: i > 0 };
    }
    return { key: null, tried: tried };
  }

  /* ================================================================ context */
  function buildCtx(robot) {
    var spec = AR.designs[robot.slug];
    var c = { robot: robot, spec: spec, ctrl: spec.ctrl, piOnly: !spec.ctrl, errors: [], notes: [] };
    var list = spec.mods.slice();
    c.has = function (t) { return list.some(function (m) { return m[0] === t; }); };
    c.opt = function (t) { for (var i = 0; i < list.length; i++) if (list[i][0] === t) return list[i][1]; return {}; };

    /* drive */
    if (spec.base === 'rover') {
      c.driveIn = driveInput(robot, spec);
      var ch = chooseMotor(c.driveIn, spec.drive.family);
      if (!ch.key) { c.errors.push('No listed motor passes the drive check: reduce mass, slope or speed.'); ch.key = spec.drive.family === '5203' ? 'gb_188' : 'm37_131'; }
      c.choice = ch; c.motorKey = ch.key; c.motor = AR.parts[ch.key]; c.wheelR = AR.parts[spec.drive.wheel].radius;
      c.encFamily = c.motor.family === '5203' ? '5203' : (spec.drive.family === '37De' || c.has('encoders') ? '37De' : '37D');
      if (c.encFamily === '37De' && !/^m37e_/.test(c.motorKey)) {          // need the encoder version of the chosen ratio
        var ek = 'm37e_' + c.motor.ratio;
        if (AR.parts[ek]) { c.motorKeyEnc = ek; c.motor = AR.parts[ek]; } else c.errors.push('No encoder version of ' + c.motor.ratio + ':1 is listed.');
      } else if (/^m37e_/.test(c.motorKey)) c.motorKeyEnc = c.motorKey;
    }
    /* modules (instantiate after drive so they can read c.motor) */
    var inst = [];
    function add(type, o) { var f = MODS[type]; if (!f) throw new Error('Unknown module ' + type); var m = f(o || {}, c); m.type = type; m.opts = o || {}; inst.push(m); return m; }
    var moving = spec.base === 'rover' || spec.base === 'rail' || list.some(function (m) { return ['actuator', 'tool', 'pump', 'servo', 'stepper', 'rail'].indexOf(m[0]) !== -1; });
    c.hasEstop = moving;
    if (!c.piOnly) {
      if (moving) add('estop');
      add('vbat', { psu: spec.power === 'psu' });
    }
    if (spec.base === 'rover') {
      var probe = c.driveIn && AR.design.driveCheck(Object.assign({}, c.driveIn, { motor: c.motorKey, otherA: 0, fuseA: 199, bmsA: 199 }));
      var chPk = 2 * probe.iPeak;
      c.driver = chPk <= AR.parts.mdd10a.iCont ? 'mdd10a' : chPk <= AR.parts.g2_18v18.iCont ? 'g2_18v18' : null;
      if (!c.driver) { c.errors.push('Channel peak ' + sig(chPk) + ' A exceeds the listed drivers.'); c.driver = 'g2_18v18'; }
      c.chPk = chPk;
      if (!c.piOnly) add('drive');
    }
    list.forEach(function (m) { if (!c.piOnly || m[0] === 'outputs') add(m[0], m[1]); });
    if (spec.standalone) add('app_' + spec.standalone);
    c.mods = inst;
    c.letters = {};
    inst.forEach(function (m) { (m.cmds || []).forEach(function (k) { if (c.letters[k.op]) c.errors.push('Command letter ' + k.op + ' used twice'); c.letters[k.op] = m.label; }); });
    electrical(c);
    if (!c.piOnly) allocatePins(c); else piPins(c);
    c.bom = buildBom(c);
    return c;
  }

  /* ================================================================ electrical: loads, battery, fuse */
  function electrical(c) {
    var spec = c.spec, sbc = spec.sbc && AR.parts[spec.sbc];
    var loads = [];
    var i5 = (sbc ? sbc.i : 0) + (spec.ctrl ? AR.parts[spec.ctrl].i : 0) + 0.1;
    var piDev = (spec.pi || []).map(function (k) { return AR.parts[k === 'npk' ? 'npk' : k]; }).filter(Boolean);
    piDev.forEach(function (p) { if (p.v !== 12) i5 += p.i || 0; });
    loads.push({ what: 'Logic: ' + [sbc && sbc.name, spec.ctrl && AR.parts[spec.ctrl].name, 'sensors'].filter(Boolean).join(' + ') + ' (5 V via buck, 90 %)', v: 5, i: i5, iPk: i5 * 1.3, mode: 'conc' });
    c.mods.forEach(function (m) { (m.loads || []).forEach(function (l) { loads.push(l); }); });
    if (spec.pi && spec.pi.indexOf('npk') !== -1) loads.push({ what: 'RS-485 NPK probe', v: 12, i: 0.05, iPk: 0.05, mode: 'conc' });
    function at12(l, k) { return l.v === 12 ? l[k] : l[k] * l.v / (12 * 0.9); }
    var conc = loads.filter(function (l) { return l.mode === 'conc'; }), work = loads.filter(function (l) { return l.mode === 'work'; });
    var concPk = conc.reduce(function (s, l) { return s + at12(l, 'iPk'); }, 0);
    var concTyp = conc.reduce(function (s, l) { return s + at12(l, 'i'); }, 0);
    var workPk = work.reduce(function (s, l) { return s + at12(l, 'iPk'); }, 0);
    c.loads = loads; c.at12 = at12; c.concPk = concPk; c.workPk = workPk;
    c.servoA = loads.filter(function (l) { return l.servo; }).reduce(function (s, l) { return s + l.i; }, 0);
    c.servoRegs = c.servoA > 0 ? Math.ceil(c.servoA / 4) : 0;
    c.i5 = i5;

    var need, drivePk = 0;
    if (spec.base === 'rover') {
      var r0 = AR.design.driveCheck(Object.assign({}, c.driveIn, { motor: c.motorKey, otherA: concPk, fuseA: 199, bmsA: 199 }));
      drivePk = r0.battPeak; c.motorICont = r0.iCont;
    }
    need = Math.max(drivePk, workPk + concPk, concPk);
    c.needA = need;
    c.fuseA = FUSES.filter(function (f) { return f > need; })[0] || null;
    if (!c.fuseA) c.errors.push('Peak current ' + sig(need) + ' A is above the largest fuse considered (40 A).');
    var avg = concTyp + (spec.base === 'rover' ? 4 * c.motorICont * 0.5 : 0) + work.reduce(function (s, l) { return s + at12(l, 'i') * 0.2; }, 0);
    c.avgA = avg;
    if (spec.power === 'psu') {
      c.supply = 'psu12'; c.bmsA = AR.parts.psu12.iCont;
      if (c.fuseA > c.bmsA) c.errors.push('Fuse ' + c.fuseA + ' A exceeds the 10 A supply.');
    } else {
      var batts = ['batt6', 'batt20', 'batt40'], target = spec.base === 'rover' ? 1.0 : (spec.solar ? 12 : 24);   // station with solar: one night
      c.runTarget = target;
      for (var i = 0; i < batts.length; i++) {
        var b = AR.parts[batts[i]], run = 0.8 * b.ah / avg;
        if (b.iCont >= c.fuseA && (run >= target || i === batts.length - 1)) { c.supply = batts[i]; c.bmsA = b.iCont; c.runtimeH = run; break; }
      }
      if (!c.supply) { c.supply = 'batt40'; c.bmsA = 40; c.errors.push('No listed battery meets the fuse rating.'); }
      if (c.runtimeH < target) c.notes.push('Estimated runtime ' + sig(c.runtimeH, 2) + ' h is below the ' + target + ' h target with the largest listed battery.');
    }
    if (spec.base === 'rover') {
      c.drive = AR.design.driveCheck(Object.assign({}, c.driveIn, { motor: c.motorKey, otherA: concPk, fuseA: c.fuseA || 40, bmsA: c.bmsA }));
      if (!c.drive.pass) c.errors.push('Drive check fails: ' + c.drive.checks.filter(function (k) { return !k.ok; }).map(function (k) { return k.id; }).join(', '));
    }
    c.gauge = c.fuseA <= 15 ? '16 AWG' : c.fuseA <= 20 ? '14 AWG' : c.fuseA <= 30 ? '12 AWG' : '10 AWG';
  }

  /* ================================================================ pins */
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function allocatePins(c) {
    var mega = c.ctrl === 'mega', servo = c.mods.some(function (m) { return m.servo; });
    var pools = mega
      ? { irq: [2, 3, 18, 19], pwm: [4, 5, 6, 7, 8, 9, 10, 11, 12].concat(servo ? [] : [44, 45, 46]), ana: range(0, 15).map(function (i) { return 'A' + i; }), dig: range(22, 49).concat(servo ? [44, 45, 46] : []).concat([14, 15, 16, 17]) }
      : { irq: [2, 3], pwm: [3, 5, 6, 11].concat(servo ? [] : [9, 10]), ana: range(0, 5).map(function (i) { return 'A' + i; }), dig: [4, 7, 8, 12].concat(servo ? [9, 10] : []) };
    var used = {}, pins = [];
    function take(pool) { while (pool.length) { var p = pool.shift(); if (!used[p]) { used[p] = 1; return p; } } return null; }
    var reqs = flat(c.mods.map(function (m) { return (m.io || []).map(function (q) { return { name: q[0], t: q[1], desc: q[2], mod: m.label }; }); }));
    ['irq', 'pwm', 'ana', 'dig'].forEach(function (t) {
      reqs.filter(function (q) { return (q.t === 'in' ? 'dig' : q.t) === t; }).forEach(function (q) {
        var p = take(pools[t]);
        if (p == null && t === 'dig') p = take(pools.pwm) || take(pools.ana) || take(pools.irq);
        if (p == null) { c.errors.push('Out of ' + t + ' pins for ' + q.name); p = '??'; }
        q.pin = p; pins.push(q);
      });
    });
    c.pins = reqs;
    c.servoTimerNote = servo ? (mega ? 'The Servo library uses Timer5 on the Mega, so pins 44–46 are not used for PWM.' : 'The Servo library uses Timer1 on the Uno, so pins 9 and 10 are not used for PWM.') : '';
  }
  function piPins(c) {
    c.pins = [];
    if (c.spec.base === 'rover') {
      ['L_PWM', 'L_DIR', 'R_PWM', 'R_DIR'].forEach(function (n) { c.pins.push({ name: n, pin: 'GPIO' + PI_PINS[n], t: n.indexOf('PWM') > 0 ? 'pwm' : 'dig', desc: 'Motor driver ' + n.replace('_', ' '), mod: 'Drive (Pi GPIO, 3.3 V logic)' }); });
      if (c.driver === 'g2_18v18') c.pins.push({ name: 'DRV_EN', pin: 'GPIO' + PI_PINS.DRV_EN, t: 'dig', desc: 'G2 SLP (HIGH = awake)', mod: 'Drive' });
      c.pins.push({ name: 'ESTOP', pin: 'GPIO' + PI_PINS.ESTOP, t: 'in', desc: 'E-stop 2nd NC contact to GND (pull-up)', mod: 'Emergency stop' });
    }
    if (c.has('outputs')) c.pins.push({ name: 'LAMP', pin: 'GPIO' + PI_PINS.LAMP, t: 'dig', desc: 'Light bar MOSFET gate', mod: 'LED light bar' });
  }

  /* ================================================================ BOM */
  function buildBom(c) {
    var spec = c.spec, rows = {}, order = [];
    function put(key, qty, why) {
      if (!AR.parts[key]) { c.errors.push('Unknown part ' + key); return; }
      if (!rows[key]) { rows[key] = { key: key, qty: 0, why: [] }; order.push(key); }
      rows[key].qty += qty; if (why && rows[key].why.indexOf(why) === -1) rows[key].why.push(why);
    }
    if (spec.ctrl) put(spec.ctrl, 1, 'Real-time controller');
    if (spec.sbc) { put(spec.sbc, 1, 'Supervisor computer'); put('sd', 1, 'OS card'); }
    if (spec.base === 'rover') {
      var m = c.motor, ratio = m.ratio;
      if (m.family === '5203') { put(c.motorKey, 4, 'Drive motors (built-in encoders)'); put('gbHub', 2, 'Motor mounts and hubs'); }
      else {
        if (c.motorKeyEnc) { put(c.motorKeyEnc, 2, 'Drive motors with encoder (one per side)'); put('m37_' + ratio, 2, 'Drive motors'); }
        else put('m37_' + ratio, 4, 'Drive motors');
        put('bracket37', 2, 'Motor brackets (pairs)'); put('hub6', 2, 'Wheel hubs (2-packs)');
      }
      put(spec.drive.wheel, 4, 'Wheels'); put(c.driver, 1, 'Drive motor driver');
      put(spec.drive.mass > 15 ? 'frameL' : 'plate', 1, 'Chassis');
    } else if (spec.base === 'station') put(c.has('tool') ? 'frameL' : 'plate', 1, 'Frame / mounting plate');
    c.mods.forEach(function (mm) { (mm.parts || []).forEach(function (p) { put(p[0], p[1], p[2]); }); });
    (spec.extraParts || []).forEach(function (p) { put(p[0], p[1], p[2]); });
    (spec.pi || []).forEach(function (k) { if (k === 'npk') { put('npk', 1, 'NPK/pH/EC probe (RS-485)'); put('usb485', 1, 'RS-485 link to the Pi'); } else put(k, 1, 'Pi sensor'); });
    if (c.supply === 'psu12') put('psu12', 1, 'Mains-powered 12 V supply'); else { put(c.supply, 1, 'Battery'); put('charger', 1, 'LiFePO4 charger'); }
    if (spec.solar) { put('solar', 1, 'Solar charging'); put('mppt', 1, 'Solar charge controller'); }
    if (spec.sbc) put('reg5v5a', 1, 'Pi 5 V supply');
    else if (spec.ctrl) put('reg5v25', 1, 'Controller 5 V supply');
    if (c.servoRegs) put('reg5v5a', c.servoRegs, 'Servo 5 V supply');
    put(c.fuseA > 20 ? 'mainSw50' : 'mainSw', 1, 'Main switch'); put('fuses', 1, 'Main ' + c.fuseA + ' A + logic 3 A fuses'); put('wiring', 1, 'Wiring');
    if (c.fuseA > 15) put('wireHeavy', 1, 'Battery and motor leads');
    put('enclosure', 1, 'Electronics box'); put('gland', 4, 'Cable entries'); put('printed', 1, 'Brackets and covers');
    return order.map(function (k) {
      var p = AR.parts[k], r = rows[k];
      var note = [p.note, p.stock === 'out' ? 'Listed as out of stock on ' + DATE + '.' : ''].filter(Boolean).join(' ');
      return { key: k, why: r.why.join('; '), description: p.name, partNumber: p.pn, qty: String(r.qty), unit: 'pcs', unitPrice: p.price, currency: 'USD',
        priceDate: p.basis === 'quote' ? p.priceDate : null, basis: p.basis, source: p.basis === 'quote' ? p.supplier : 'Estimate: generic part, verify with supplier',
        url: p.url || '', alternative: '', note: note, optional: false };
    });
  }

  /* ================================================================ firmware */
  function cmdDocs(c) {
    var base = [['A', '', c.hasEstop ? 'arm (only if the e-stop is released)' : 'arm'], ['S', '', 'stop and disarm'], ['H', '', 'heartbeat (send every 200 ms)']];
    return base.concat(flat(c.mods.map(function (m) { return (m.cmds || []).map(function (k) { return [k.op, k.args, k.doc]; }); })));
  }
  function firmware(c) {
    var r = c.robot, mods = c.mods, B = c.ctrl === 'mega' ? 'Arduino Mega 2560' : 'Arduino Uno';
    function cat(k) { return mods.map(function (m) { return m[k] || ''; }).join(''); }
    var inc = []; mods.forEach(function (m) { (m.inc || []).forEach(function (s) { if (inc.indexOf(s) === -1) inc.push(s); }); });
    var hasDrive = c.has('drive') || mods.some(function (m) { return m.type === 'drive'; });
    var busy = mods.filter(function (m) { return m.busy; }).map(function (m) { return m.busy; });
    var app = mods.filter(function (m) { return m.appRunning; })[0];
    var onDrive = cat('onDrive');
    var pinW = Math.max.apply(null, c.pins.map(function (p) { return p.name.length; }));
    var pinLines = c.pins.map(function (p) { var n = 'PIN_' + p.name; return 'const uint8_t ' + n + new Array(pinW - p.name.length + 2).join(' ') + '= ' + p.pin + ';   // ' + p.desc; }).join('\n');
    var docs = cmdDocs(c).map(function (d) { return '//   ' + (d[0] + ' ' + d[1]).trim() + new Array(Math.max(2, 18 - (d[0] + ' ' + d[1]).trim().length)).join(' ') + d[2]; }).join('\n');
    var cmds = flat(mods.map(function (m) { return m.cmds || []; })).map(function (k) {
      return '  if (strcmp(op, "' + k.op + '") == 0) {\n' + k.code.replace('__ONDRIVE__', onDrive) + '    return;\n  }\n';
    }).join('');
    var stopConds = flat(mods.map(function (m) { return m.stopConds || []; })).map(function (s) {
      return '  if (!stop && (' + s[0] + ')) { stop = true; ' + (s[2] ? 'armed = false; ' : '') + 'fault = "' + s[1] + '"; }\n';
    }).join('');
    var apply = mods.filter(function (m) { return m.apply; }).sort(function (a, b) { return (a.applyPri || 50) - (b.applyPri || 50); }).map(function (m) { return m.apply; }).join('');
    var libs = []; mods.forEach(function (m) { (m.libs || []).forEach(function (s) { if (libs.indexOf(s) === -1) libs.push(s); }); });
    c.libs = libs;

    return '// ' + r.title + ' — ' + B + ' firmware, rev ' + FW_REV + '\n' +
      '// Generated by AgroRobot Academy robot generator ' + GEN_VERSION + ' from js/data-designs.js + js/robot-modules.js.\n' +
      '// STATUS: compiles (build record in section 14); NOT run on hardware. Review before use.\n' +
      (c.hasEstop ? '// The physical emergency stop cuts actuator power through a relay; this firmware is a\n// SECOND layer of protection, never the only one.\n' : '') +
      '#include <Arduino.h>\n#include <avr/wdt.h>\n' + inc.join('\n') + (inc.length ? '\n' : '') +
      '\n// ---- Pin map (must match section 11) ----\n' + pinLines + '\nconst uint8_t PIN_LED = 13;\n' +
      '\n// ---- Limits and timing ----\nconst uint32_t CMD_TIMEOUT_MS = 500;   // stop if no command/heartbeat for this long\nconst uint32_t TELEMETRY_MS   = 1000;\n' + cat('consts') +
      '\n// ---- State ----\n' + cat('globals') +
      'bool     armed = false;\nuint32_t lastCmdMs = 0, lastTelemetryMs = 0;\nconst char* fault = "";                 // last fault, reported once in telemetry\nchar     line[40];\nuint8_t  lineLen = 0;\nbool     discarding = false;            // true after an overflow, until the next newline\n' +
      '\nbool driving();\nbool workBusy();\nbool estopActive();\n\n' + cat('funcs') +
      '\nbool driving() { return ' + (hasDrive ? 'cmdLeft != 0 || cmdRight != 0' : 'false') + '; }\n' +
      'bool workBusy() { return ' + (busy.length ? busy.join(' || ') : 'false') + '; }\n' +
      'bool estopActive() { return ' + (c.hasEstop ? 'digitalRead(PIN_ESTOP) == HIGH' : 'false') + '; }' + (c.hasEstop ? '   // broken wire also = STOP' : '   // no e-stop: stationary, no moving parts') + '\n' +
      'bool appRunning() { return ' + (app ? app.appRunning : 'false') + '; }   // a local sequence that does not need the heartbeat\n' +
      '\nvoid printFloatOrNull(float v, uint8_t digits) {\n  if (isnan(v)) Serial.print(F("null")); else Serial.print(v, digits);\n}\n' +
      '\nvoid allStop() {\n' + cat('stop') + '}\n' +
      '\n// Read the next integer argument; false if missing or not a whole number.\nbool nextInt(long* out) {\n  char* t = strtok(NULL, " ");\n  if (!t) return false;\n  char* end;\n  long v = strtol(t, &end, 10);\n  if (end == t || *end != \'\\0\') return false;\n  *out = v;\n  return true;\n}\n' +
      '\n// Commands (ASCII, newline-terminated):\n' + docs + '\nvoid handleCommand(char* s) {\n  char* op = strtok(s, " ");\n  if (!op) return;\n  lastCmdMs = millis();\n' +
      '  if (strcmp(op, "H") == 0) return;\n  if (strcmp(op, "S") == 0) { allStop(); armed = false; return; }\n  if (strcmp(op, "A") == 0) { if (estopActive()) fault = "estop_active"; else armed = true; return; }\n' +
      '  if (!armed) { fault = "not_armed"; return; }\n' + cmds + '  fault = "unknown_cmd";\n}\n' +
      '\nvoid readSerial() {\n  while (Serial.available()) {\n    char c = (char)Serial.read();\n    if (c == \'\\r\') continue;\n    if (c == \'\\n\') {\n      if (!discarding) { line[lineLen] = \'\\0\'; handleCommand(line); }\n      discarding = false; lineLen = 0;\n' +
      '    } else if (discarding) {\n      continue;                          // drop the rest of an over-long line\n    } else if (lineLen < sizeof(line) - 1) {\n      line[lineLen++] = c;\n    } else {\n      lineLen = 0; discarding = true; fault = "line_too_long";\n    }\n  }\n}\n' +
      '\nvoid sendTelemetry() {\n  Serial.print(F("{\\"v\\":1,\\"type\\":\\"telemetry\\",\\"ms\\":")); Serial.print(millis());\n' + mods.map(function (m) { return (m.tele || []).join(''); }).join('') +
      '  Serial.print(F(",\\"armed\\":")); Serial.print(armed ? 1 : 0);\n' + (c.hasEstop ? '  Serial.print(F(",\\"estop\\":")); Serial.print(estopActive() ? 1 : 0);\n' : '') +
      '  Serial.print(F(",\\"fault\\":\\"")); Serial.print(fault);\n  Serial.println(F("\\"}"));\n  fault = "";\n}\n' +
      '\nvoid setup() {\n  uint8_t resetFlags = MCUSR;   // record why we reset (watchdog, brown-out, power-on)\n  MCUSR = 0;\n  wdt_disable();\n\n' + cat('setup') +
      '  pinMode(PIN_LED, OUTPUT);\n  allStop();                       // safe outputs first\n\n  Serial.begin(115200);\n' +
      '  Serial.print(F("{\\"v\\":1,\\"type\\":\\"boot\\",\\"robot\\":\\"' + r.slug + '\\",\\"fw\\":\\"' + FW_REV + '\\",\\"reset_flags\\":"));\n  Serial.print(resetFlags);\n  Serial.println(F("}"));\n' +
      cat('setupEnd') + '  wdt_enable(WDTO_1S);\n}\n' +
      '\nvoid loop() {\n  wdt_reset();\n  readSerial();\n  uint32_t now = millis();\n' + cat('update') +
      '\n  bool stop = false;\n  if (estopActive()) { stop = true; armed = false; fault = "estop"; }\n  else if (!appRunning() && now - lastCmdMs > CMD_TIMEOUT_MS) { stop = true; }   // link lost\n' + stopConds +
      cat('timeouts') + '\n  if (stop || !armed) {\n    allStop();\n  } else {\n' + apply + '  }\n  digitalWrite(PIN_LED, armed && !stop ? HIGH : LOW);\n\n' +
      '  if (now - lastTelemetryMs >= TELEMETRY_MS) {\n    lastTelemetryMs = now;\n    sendTelemetry();\n  }\n}\n';
  }
  function platformio(c) {
    var env = c.ctrl === 'mega' ? 'megaatmega2560' : 'uno', b = AR.builds && AR.builds[c.robot.slug];
    return '; firmware/arduino/platformio.ini — ' + c.robot.title + ' (generated)\n[env:' + env + ']\nplatform = atmelavr@4.2.0' +
      (b && b.fw && b.fw.ok ? '          ; compiled OK with this version on ' + b.date : '') + '\nboard = ' + env + '\nframework = arduino\nmonitor_speed = 115200\n' +
      (c.libs.length ? 'lib_deps =\n' + c.libs.map(function (l) { return '    ' + l; }).join('\n') + '\n' : '');
  }
  function telemetryFields(c) {
    return flat(c.mods.map(function (m) { return m.fields || []; })).concat(['armed']).concat(c.hasEstop ? ['estop'] : []).concat(['fault']);
  }

  /* ================================================================ Raspberry Pi software */
  var PIP = { base: ['pyserial==3.5'], i2c: ['adafruit-blinka==10.4.0'], sht31: ['adafruit-circuitpython-sht31d==2.3.31'], bme280: ['adafruit-circuitpython-bme280==2.6.32'],
    scd41: ['adafruit-circuitpython-scd4x==1.4.13'], tof: ['adafruit-circuitpython-vl53l1x==1.2.9'], ina260: ['adafruit-circuitpython-ina260==1.3.22'],
    thermal: ['adafruit-circuitpython-mlx90640==1.3.9'], npk: ['minimalmodbus==2.1.1'], gpio: ['gpiozero==2.0.1.post3', 'lgpio==0.2.2.0'] };
  var PI_FIELDS = { gps: ['lat', 'lon', 'fix', 'sats', 'hdop'], rtk: ['lat', 'lon', 'fix', 'sats', 'hdop'], sht31: ['air_c', 'rh'], bme280: ['air_c', 'rh', 'hpa'],
    scd41: ['co2_ppm'], tof: ['tof_mm'], ina260: ['bus_v', 'bus_ma', 'bus_mw'], thermal: ['th_min', 'th_max', 'th_mean', 'th_file'], cam: ['image'], npk: ['npk'] };
  function piFields(c) {
    var f = [];
    (c.spec.pi || []).forEach(function (k) { (PI_FIELDS[k] || []).forEach(function (x) { if (f.indexOf(x) === -1) f.push(x); }); });
    return f;
  }
  function pyList(a) { return '[' + a.map(function (s) { return '"' + s + '"'; }).join(', ') + ']'; }

  var PY = {};
  PY.gnss = '\n\ndef _deg(value, hemi):\n    d = int(float(value) / 100)\n    m = float(value) - d * 100\n    x = d + m / 60.0\n    return -x if hemi in ("S", "W") else x\n\n\n' +
    'class GnssReader:\n    """Reads NMEA GGA sentences from a USB GNSS receiver without blocking."""\n\n    def __init__(self, port_name, baud=9600):\n' +
    '        self.port = serial.Serial(port_name, baud, timeout=0)\n        self.buf = b""\n        self.fix = {"lat": None, "lon": None, "fix": 0, "sats": 0, "hdop": None}\n\n' +
    '    def poll(self):\n        self.buf += self.port.read(512)\n        while b"\\n" in self.buf:\n            raw, self.buf = self.buf.split(b"\\n", 1)\n            self._parse(raw.decode("ascii", errors="replace").strip())\n' +
    '        if len(self.buf) > 4096:\n            self.buf = b""\n        return dict(self.fix)\n\n' +
    '    def _parse(self, s):\n        if not s.startswith("$") or s[3:6] != "GGA" or "*" not in s:\n            return\n        body, given = s[1:].split("*", 1)\n        calc = 0\n        for ch in body:\n            calc ^= ord(ch)\n' +
    '        if "%02X" % calc != given[:2].upper():\n            return                      # corrupted sentence\n        p = body.split(",")\n        if len(p) < 10:\n            return\n' +
    '        quality = int(p[6] or 0)        # 0 none, 1 GPS, 2 DGPS, 4 RTK fixed, 5 RTK float\n        self.fix["fix"] = quality\n        self.fix["sats"] = int(p[7] or 0)\n        self.fix["hdop"] = float(p[8]) if p[8] else None\n' +
    '        if quality > 0 and p[2] and p[4]:\n            self.fix["lat"] = round(_deg(p[2], p[3]), 7)\n            self.fix["lon"] = round(_deg(p[4], p[5]), 7)\n        else:\n            self.fix["lat"] = self.fix["lon"] = None\n';
  PY.npk = '\n\nclass NpkReader:\n    """Reads the registers listed in npk.json over Modbus RTU.\n\n    npk.json MUST come from YOUR probe\'s datasheet (register numbers, scaling and\n    baud rate differ between makers). Example layout:\n' +
    '    {"port": "/dev/ttyUSB1", "address": 1, "baud": 9600,\n     "registers": {"n_mgkg": [30, 0], "p_mgkg": [31, 0], "k_mgkg": [32, 0]}}\n    """\n\n' +
    '    def __init__(self, cfg_path):\n        import minimalmodbus\n        cfg = json.loads(Path(cfg_path).read_text())\n        self.inst = minimalmodbus.Instrument(cfg["port"], int(cfg["address"]))\n' +
    '        self.inst.serial.baudrate = int(cfg["baud"])\n        self.inst.serial.timeout = 0.5\n        self.regs = cfg["registers"]\n\n' +
    '    def read(self):\n        out = {}\n        for name, (reg, decimals) in self.regs.items():\n            try:\n                out[name] = self.inst.read_register(int(reg), int(decimals), functioncode=3)\n' +
    '            except (IOError, ValueError) as exc:\n                logging.warning("NPK register %s: %s", name, exc)\n                out[name] = None\n        return out\n';

  function piSensorsClass(c) {
    var pi = c.spec.pi || [], i2c = pi.filter(function (k) { return ['sht31', 'bme280', 'scd41', 'tof', 'ina260', 'thermal'].indexOf(k) !== -1; });
    var s = '\n\nclass PiSensors:\n    """Sensors attached to the Raspberry Pi. A sensor that fails to open is logged and skipped."""\n\n' +
      '    def __init__(self, args, out_dir):\n        self.values = {k: None for k in PI_FIELDS}\n        self.last_i2c = 0.0\n        self.last_image = 0.0\n        self.image_period = args.image_period\n        self.out_dir = out_dir\n        self.light = None              # optional callable(on) for a lamp\n        self.dev = {}\n';
    if (pi.indexOf('gps') !== -1 || pi.indexOf('rtk') !== -1) s += '        try:\n            self.gnss = GnssReader(args.gnss_port)\n        except serial.SerialException as exc:\n            logging.error("GNSS unavailable: %s", exc)\n            self.gnss = None\n';
    if (pi.indexOf('npk') !== -1) s += '        try:\n            self.npk = NpkReader(args.npk_config)\n        except (OSError, ValueError, KeyError, ImportError) as exc:\n            logging.error("NPK probe disabled (%s). Create npk.json from the datasheet.", exc)\n            self.npk = None\n';
    if (i2c.length) {
      s += '        try:\n            import board\n            i2c = board.I2C()\n        except Exception as exc:   # no I2C on this machine\n            logging.error("I2C unavailable: %s", exc)\n            i2c = None\n';
      var open = {
        sht31: '            import adafruit_sht31d\n            self.dev["sht31"] = adafruit_sht31d.SHT31D(i2c)\n',
        bme280: '            from adafruit_bme280 import basic as adafruit_bme280\n            self.dev["bme280"] = adafruit_bme280.Adafruit_BME280_I2C(i2c)\n',
        scd41: '            import adafruit_scd4x\n            scd = adafruit_scd4x.SCD4X(i2c)\n            scd.start_periodic_measurement()\n            self.dev["scd41"] = scd\n',
        tof: '            import adafruit_vl53l1x\n            tof = adafruit_vl53l1x.VL53L1X(i2c)\n            tof.start_ranging()\n            self.dev["tof"] = tof\n',
        ina260: '            import adafruit_ina260\n            self.dev["ina260"] = adafruit_ina260.INA260(i2c)\n',
        thermal: '            import adafruit_mlx90640\n            mlx = adafruit_mlx90640.MLX90640(i2c)\n            mlx.refresh_rate = adafruit_mlx90640.RefreshRate.REFRESH_2_HZ\n            self.dev["thermal"] = mlx\n'
      };
      i2c.forEach(function (k) { s += '        if i2c is not None:\n            try:\n    ' + open[k].replace(/\n(?=.)/g, '\n    ') + '            except Exception as exc:\n                logging.error("' + k + ' disabled: %s", exc)\n'; });
    }
    if (pi.indexOf('cam') !== -1) s += '        self.camera = None\n        if self.image_period > 0:\n            try:\n                from picamera2 import Picamera2\n                cam = Picamera2()\n                cam.configure(cam.create_still_configuration())\n' +
      '                cam.start()\n                time.sleep(2.0)             # let auto-exposure settle\n                self.camera = cam\n                (out_dir / "images").mkdir(exist_ok=True)\n            except Exception as exc:\n                logging.error("Camera disabled: %s", exc)\n';
    s += '\n    def poll(self):\n        now = time.monotonic()\n';
    if (pi.indexOf('gps') !== -1 || pi.indexOf('rtk') !== -1) s += '        if self.gnss is not None:\n            self.values.update(self.gnss.poll())\n';
    s += '        if now - self.last_i2c >= 1.0:\n            self.last_i2c = now\n            self._read_slow()\n';
    if (pi.indexOf('cam') !== -1) s += '        self.values["image"] = None\n        if self.camera is not None and now - self.last_image >= self.image_period:\n            self.last_image = now\n            self.values["image"] = self.capture()\n';
    s += '        return dict(self.values)\n\n    def _read_slow(self):\n        d = self.dev\n';
    var reads = {
      sht31: '        if "sht31" in d:\n            self.values["air_c"] = round(d["sht31"].temperature, 2)\n            self.values["rh"] = round(d["sht31"].relative_humidity, 1)\n',
      bme280: '        if "bme280" in d:\n            self.values["air_c"] = round(d["bme280"].temperature, 2)\n            self.values["rh"] = round(d["bme280"].relative_humidity, 1)\n            self.values["hpa"] = round(d["bme280"].pressure, 1)\n',
      scd41: '        if "scd41" in d and d["scd41"].data_ready:\n            self.values["co2_ppm"] = d["scd41"].CO2\n',
      tof: '        if "tof" in d and d["tof"].data_ready:\n            cm = d["tof"].distance\n            d["tof"].clear_interrupt()\n            self.values["tof_mm"] = None if cm is None else round(cm * 10)\n',
      ina260: '        if "ina260" in d:\n            self.values["bus_v"] = round(d["ina260"].voltage, 3)\n            self.values["bus_ma"] = round(d["ina260"].current, 1)\n            self.values["bus_mw"] = round(d["ina260"].power, 1)\n',
      thermal: '        if "thermal" in d:\n            frame = [0.0] * 768\n            try:\n                d["thermal"].getFrame(frame)\n            except ValueError:\n                return                      # frame read error: retry next second\n' +
        '            self.values["th_min"] = round(min(frame), 2)\n            self.values["th_max"] = round(max(frame), 2)\n            self.values["th_mean"] = round(sum(frame) / len(frame), 2)\n            self.values["th_file"] = None\n'
    };
    var any = false;
    pi.forEach(function (k) { if (reads[k]) { s += reads[k]; any = true; } });
    if (pi.indexOf('npk') !== -1) { s += '        if self.npk is not None:\n            self.values["npk"] = json.dumps(self.npk.read())\n'; any = true; }
    if (!any) s += '        return\n';
    if (pi.indexOf('cam') !== -1) s += '\n    def capture(self):\n        stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")\n        name = "img-%s.jpg" % stamp\n' +
      '        try:\n            if self.light is not None:\n                self.light(True)\n                time.sleep(0.5)             # lamp to full brightness\n            self.camera.capture_file(str(self.out_dir / "images" / name))\n' +
      '        except Exception as exc:\n            logging.error("Capture failed: %s", exc)\n            return None\n        finally:\n            if self.light is not None:\n                self.light(False)\n        return name\n';
    return s;
  }

  function piArgs(c, indent) {
    var pi = c.spec.pi || [], s = '';
    if (pi.indexOf('gps') !== -1 || pi.indexOf('rtk') !== -1) s += indent + 'parser.add_argument("--gnss-port", default="/dev/ttyUSB0", help="use /dev/serial/by-id/... for a stable name")\n';
    if (pi.indexOf('npk') !== -1) s += indent + 'parser.add_argument("--npk-config", default=str(Path.home() / "npk.json"))\n';
    s += indent + 'parser.add_argument("--image-period", type=float, default=' + (pi.indexOf('cam') !== -1 ? (c.spec.base === 'station' ? '3600.0' : '10.0') : '0.0') + ', help="seconds between images, 0 = off")\n';
    return s;
  }

  function piScript(c) {
    var r = c.robot, pi = c.spec.pi || [], fw = telemetryFields(c), pf = piFields(c), short = r.slug.replace(/-/g, '_');
    var head = '"""' + r.title + ' — Raspberry Pi ' + (c.piOnly ? 'controller and logger' : 'logger') + ', rev ' + FW_REV + ' (generated).\n\n' +
      'STATUS: syntax-checked only (py_compile); not run on a Raspberry Pi. Review before use.\n' +
      (c.piOnly ? 'Pi-only design: no Arduino. Motors are driven from Pi GPIO through SafeDrive, which stops\nthem 0.5 s after the last command and whenever the e-stop is pressed. The physical e-stop\nalso cuts motor power through a relay: software is the second layer, never the only one.\n'
        : 'Keeps the serial link alive (heartbeat) and logs firmware telemetry' + (pf.length ? ' and Pi sensors' : '') + ' to CSV.\nIt never arms the robot or commands motion; motion commands come from a separate,\noperator-supervised tool using the command list in section 14.\n') + '"""\n';
    var imports = 'import argparse\nimport csv\nimport json\nimport logging\nimport signal\nimport sys\nimport threading\nimport time\nfrom datetime import datetime, timezone\nfrom pathlib import Path\n\nimport serial  # pyserial\n';
    if (!c.piOnly) imports = imports.replace('import threading\n', '');
    var consts = '\nHEARTBEAT_S = 0.2          # firmware stops after 0.5 s without traffic\nMAX_RECONNECTS = 5\n' +
      (c.piOnly ? '' : 'FW_FIELDS = ' + pyList(fw) + '\n') + 'PI_FIELDS = ' + pyList(pf) + '\n' +
      'FIELDS = ["utc"] + ' + (c.piOnly ? 'PI_FIELDS' + (c.spec.base === 'rover' ? ' + ["estop_ok"]' : '') : 'FW_FIELDS + PI_FIELDS') + '\nrunning = True\n\n\n' +
      'def request_stop(signum, frame):\n    global running\n    running = False\n\n\ndef cell(v):\n    return json.dumps(v) if isinstance(v, (list, dict)) else v\n';
    var classes = (pi.indexOf('gps') !== -1 || pi.indexOf('rtk') !== -1 ? PY.gnss : '') + (pi.indexOf('npk') !== -1 ? PY.npk : '') + piSensorsClass(c);
    var body;
    if (!c.piOnly) {
      body = '\n\ndef log_session(args, sensors, out_dir):\n    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")\n    csv_path = out_dir / ("telemetry-%s.csv" % stamp)\n' +
        '    with serial.Serial(args.port, args.baud, timeout=0.1) as port, csv_path.open("w", newline="") as f:\n        time.sleep(2.0)            # opening the port resets the board; wait for boot\n        port.reset_input_buffer()\n' +
        '        writer = csv.DictWriter(f, fieldnames=FIELDS)\n        writer.writeheader()\n        logging.info("Logging to %s", csv_path)\n        last_hb = 0.0\n        try:\n            while running:\n                now = time.monotonic()\n' +
        '                if now - last_hb >= HEARTBEAT_S:\n                    port.write(b"H\\n")\n                    last_hb = now\n                pi_values = sensors.poll()\n                raw = port.readline()\n                if not raw:\n                    continue\n' +
        '                try:\n                    msg = json.loads(raw.decode("utf-8", errors="replace"))\n                except json.JSONDecodeError:\n                    logging.warning("Discarded malformed line: %r", raw[:80])\n                    continue\n' +
        '                if msg.get("v") != 1:\n                    continue\n                if msg.get("type") == "boot":\n                    logging.info("Firmware boot: %s", msg)\n                elif msg.get("type") == "telemetry":\n' +
        '                    row = {k: cell(msg.get(k)) for k in FW_FIELDS}\n                    row.update(pi_values)\n                    row["utc"] = datetime.now(timezone.utc).isoformat(timespec="seconds")\n                    writer.writerow(row)\n                    f.flush()\n' +
        '                    if msg.get("fault"):\n                        logging.warning("Firmware fault: %s", msg["fault"])\n        finally:\n            port.write(b"S\\n")     # stop and disarm on any exit path\n' +
        '\n\ndef main():\n    parser = argparse.ArgumentParser(description=__doc__)\n    parser.add_argument("--port", default="/dev/ttyACM0")\n    parser.add_argument("--baud", type=int, default=115200)\n' +
        '    parser.add_argument("--out", type=Path, default=Path.home() / "' + r.slug + '" / "data")\n' + piArgs(c, '    ') +
        '    args = parser.parse_args()\n    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")\n    signal.signal(signal.SIGTERM, request_stop)\n    signal.signal(signal.SIGINT, request_stop)\n' +
        '    args.out.mkdir(parents=True, exist_ok=True)\n    sensors = PiSensors(args, args.out)\n\n    for attempt in range(1, MAX_RECONNECTS + 1):\n        try:\n            log_session(args, sensors, args.out)\n            return 0\n' +
        '        except serial.SerialException as exc:\n            logging.error("Serial error (attempt %d/%d): %s", attempt, MAX_RECONNECTS, exc)\n            if not running:\n                return 0\n            time.sleep(min(2 ** attempt, 30))\n    return 1  # let systemd restart us\n';
    } else {
      var rover = c.spec.base === 'rover', lamp = c.has('outputs');
      var pinsPy = '\nPINS = {' + c.pins.map(function (p) { return '"' + p.name + '": ' + String(p.pin).replace('GPIO', ''); }).join(', ') + '}   # BCM numbers (section 11)\n';
      body = pinsPy + (rover ? '\n\nclass SafeDrive:\n    """Skid-steer drive with a software watchdog and e-stop check.\n\n    set(left, right) takes -1.0..1.0 per side. Motors stop if set() is not called\n    for TIMEOUT_S, or whenever the e-stop is pressed.\n    """\n\n    TIMEOUT_S = 0.5\n\n' +
        '    def __init__(self, pins):\n        from gpiozero import Button, DigitalOutputDevice, PWMOutputDevice\n        self.l_pwm = PWMOutputDevice(pins["L_PWM"], frequency=1000)\n        self.l_dir = DigitalOutputDevice(pins["L_DIR"])\n' +
        '        self.r_pwm = PWMOutputDevice(pins["R_PWM"], frequency=1000)\n        self.r_dir = DigitalOutputDevice(pins["R_DIR"])\n' +
        (c.driver === 'g2_18v18' ? '        self.enable = DigitalOutputDevice(pins["DRV_EN"])\n' : '        self.enable = None\n') +
        '        # E-stop 2nd NC contact to GND with pull-up: contact closed (is_pressed) = e-stop RELEASED.\n        self.estop_contact = Button(pins["ESTOP"], pull_up=True)\n' +
        '        self.lock = threading.Lock()\n        self.last = 0.0\n        self.done = threading.Event()\n        self.thread = threading.Thread(target=self._watchdog, daemon=True)\n        self.thread.start()\n\n' +
        '    def estop_ok(self):\n        return self.estop_contact.is_pressed\n\n    @staticmethod\n    def _side(pwm, direction, value):\n        value = max(-1.0, min(1.0, float(value)))\n        direction.value = 1 if value >= 0 else 0\n        pwm.value = abs(value)\n\n' +
        '    def _stop(self):\n        self.l_pwm.value = 0\n        self.r_pwm.value = 0\n        if self.enable is not None:\n            self.enable.off()\n\n' +
        '    def set(self, left, right):\n        with self.lock:\n            if not self.estop_ok():\n                self._stop()\n                raise RuntimeError("e-stop pressed")\n            if self.enable is not None:\n                self.enable.on()\n' +
        '            self._side(self.l_pwm, self.l_dir, left)\n            self._side(self.r_pwm, self.r_dir, right)\n            self.last = time.monotonic()\n\n' +
        '    def stop(self):\n        with self.lock:\n            self.last = 0.0\n            self._stop()\n\n' +
        '    def _watchdog(self):\n        while not self.done.is_set():\n            time.sleep(0.05)\n            with self.lock:\n                if time.monotonic() - self.last > self.TIMEOUT_S or not self.estop_ok():\n                    self._stop()\n\n' +
        '    def close(self):\n        self.done.set()\n        self.stop()\n\n\n' +
        'def drive_test(drive):\n    """Wheels OFF the ground: 1 s forward at 30 %, 1 s stop, 1 s reverse at 30 %."""\n    for left, right in ((0.3, 0.3), (0.0, 0.0), (-0.3, -0.3)):\n        end = time.monotonic() + 1.0\n' +
        '        while time.monotonic() < end and running:\n            drive.set(left, right)\n            time.sleep(0.1)\n    drive.stop()\n' : '') +
        '\n\ndef main():\n    parser = argparse.ArgumentParser(description=__doc__)\n    parser.add_argument("--out", type=Path, default=Path.home() / "' + r.slug + '" / "data")\n' + piArgs(c, '    ') +
        (rover ? '    parser.add_argument("--drive-test", action="store_true", help="run the wheels-up motor test and exit")\n' : '') +
        '    args = parser.parse_args()\n    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")\n    signal.signal(signal.SIGTERM, request_stop)\n    signal.signal(signal.SIGINT, request_stop)\n    args.out.mkdir(parents=True, exist_ok=True)\n' +
        (rover ? '    drive = SafeDrive(PINS)\n    if args.drive_test:\n        try:\n            drive_test(drive)\n        except RuntimeError as exc:\n            logging.error("Drive test stopped: %s", exc)\n            return 1\n        finally:\n            drive.close()\n        return 0\n' : '') +
        (lamp ? '    from gpiozero import DigitalOutputDevice\n    lamp = DigitalOutputDevice(PINS["LAMP"])\n' : '') +
        '    sensors = PiSensors(args, args.out)\n' + (lamp && pi.indexOf('cam') !== -1 ? '    sensors.light = lambda on: lamp.on() if on else lamp.off()\n' : '') +
        '    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")\n    csv_path = args.out / ("log-%s.csv" % stamp)\n    with csv_path.open("w", newline="") as f:\n        writer = csv.DictWriter(f, fieldnames=FIELDS)\n        writer.writeheader()\n        logging.info("Logging to %s", csv_path)\n' +
        '        try:\n            while running:\n                row = sensors.poll()\n' +
        (rover ? '                row["estop_ok"] = int(drive.estop_ok())\n' : '') +
        '                row["utc"] = datetime.now(timezone.utc).isoformat(timespec="seconds")\n                writer.writerow({k: cell(row.get(k)) for k in FIELDS})\n                f.flush()\n                time.sleep(1.0)\n' +
        '        finally:\n' + (rover ? '            drive.close()\n' : '') + (lamp ? '            lamp.off()\n' : '') + '            logging.info("Stopped")\n    return 0\n';
    }
    return head + imports + consts + classes + body + '\n\nif __name__ == "__main__":\n    sys.exit(main())\n';
  }
  function piInstall(c) {
    var pi = c.spec.pi || [], pk = PIP.base.slice(), apt = ['python3-venv'];
    if (pi.some(function (k) { return ['sht31', 'bme280', 'scd41', 'tof', 'ina260', 'thermal'].indexOf(k) !== -1; })) pk = pk.concat(PIP.i2c);
    pi.forEach(function (k) { if (PIP[k]) pk = pk.concat(PIP[k]); });
    if (c.piOnly) pk = pk.concat(PIP.gpio);
    var cam = pi.indexOf('cam') !== -1;
    if (cam) apt.push('python3-picamera2');
    var dir = '~/' + c.robot.slug;
    return '# Raspberry Pi OS (64-bit, Bookworm). Python 3.11 is the OS default.\n# Versions below were the current PyPI releases on ' + DATE + '.\nsudo apt update && sudo apt install -y ' + apt.join(' ') + '\n' +
      (c.piOnly ? '' : 'sudo usermod -aG dialout rover          # serial port access; log out and back in\n') +
      (pi.some(function (k) { return ['sht31', 'bme280', 'scd41', 'tof', 'ina260', 'thermal'].indexOf(k) !== -1; }) ? 'sudo raspi-config nonint do_i2c 0       # enable I2C\n' : '') +
      'mkdir -p ' + dir + ' && cd ' + dir + '\npython3 -m venv ' + (cam ? '--system-site-packages ' : '') + '.venv' + (cam ? '   # picamera2 comes from apt' : '') + '\n' +
      '.venv/bin/pip install ' + pk.map(function (p) { return '"' + p + '"'; }).join(' ') + '\n.venv/bin/pip freeze > requirements.lock   # keep with the release package\n';
  }
  function systemd(c) {
    var n = c.robot.slug;
    return '# /etc/systemd/system/' + n + '.service\n[Unit]\nDescription=' + c.robot.title + ' ' + (c.piOnly ? 'controller and logger' : 'telemetry logger') + '\nAfter=multi-user.target\n\n[Service]\nUser=rover\nWorkingDirectory=/home/rover/' + n + '\n' +
      'ExecStart=/home/rover/' + n + '/.venv/bin/python /home/rover/' + n + '/robot_pi.py' + (c.piOnly ? '' : ' --port /dev/ttyACM0') + '\nRestart=on-failure\nRestartSec=5\n\n[Install]\nWantedBy=multi-user.target\n';
  }

  /* ================================================================ public build */
  var cache = {};
  function build(slug) {
    if (cache[slug]) return cache[slug];
    var robot = AR.robotBySlug(slug);
    if (!robot || !AR.designs[slug]) return null;
    var c = buildCtx(robot);
    if (!c.piOnly) { c.firmware = firmware(c); c.platformio = platformio(c); c.fwFields = telemetryFields(c); }
    if (c.spec.sbc) { c.pi = piScript(c); c.piInstall = piInstall(c); c.systemd = systemd(c); }
    cache[slug] = c;
    return c;
  }

  /** FNV-1a 32-bit hash: ties a build record to the exact generated text that was compiled. */
  function hash(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  AR.gen = { hash: hash, version: GEN_VERSION, fwRev: FW_REV, build: build, esc: esc, code: code, table: table, cmdDocs: cmdDocs, piFields: piFields, sig: sig, money: money, flat: flat, PI_PINS: PI_PINS };
})();
