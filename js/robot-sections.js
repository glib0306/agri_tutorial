/* AgroRobot Academy — generated tutorial sections (06, 07, 09–15, 18–20; the rest come from js/robot-docs.js) for every robot with a design spec.
   Content comes from AR.gen.build(slug) (js/robot-generator.js). Build results (PlatformIO compile and
   py_compile) come from js/data-builds.js, written by the build script from the tools' own output.
   Registers AR.tutorials[slug] and AR.boms[slug] (BOM calculator presets). */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  if (!AR.gen || !AR.designs) return;
  var G = AR.gen, esc = G.esc, code = G.code, table = G.table, sig = G.sig, flat = G.flat;
  var DATE = AR.PRICE_DATE;

  function mods(c, k) { return flat(c.mods.map(function (m) { return m[k] || []; })); }
  function build(c) { return (AR.builds || {})[c.robot.slug] || null; }
  function genNote(c) {
    return '<div class="info"><p class="mb-0"><strong>Generated design, revision ' + G.fwRev + '.</strong> Produced by the AgroRobot robot generator ' + G.version +
      ' from this robot’s design inputs (js/data-designs.js), the parts library (supplier data dated ' + DATE + ' or marked estimates) and the design engine. ' +
      'It has not been built, measured or reviewed. Numbers marked as assumptions must be confirmed in section 19.</p></div>';
  }
  function errBox(c) {
    var e = c.errors.concat(c.notes);
    return e.length ? '<div class="warning"><p class="mb-0"><strong>Design checks raised:</strong> ' + e.map(esc).join(' ') + '</p></div>' : '';
  }
  function supplyName(c) { return AR.parts[c.supply].name; }
  function ctrlName(c) { return c.ctrl ? AR.parts[c.ctrl].name : 'none (Pi GPIO)'; }

  /* ---------------------------------------------------------------- 06 System architecture */
  function diagram(c) {
    var s = c.spec, L = [], batt = c.supply === 'psu12' ? '12 V 10 A mains supply (IEC inlet, fused)' : supplyName(c).replace(/ with BMS.*| \(BMS.*/, '') + ' (BMS ' + c.bmsA + ' A)';
    L.push('        ┌──── ' + batt + ' ────┐');
    L.push('   [' + c.fuseA + ' A fuse]──[main switch]──┬──' + (c.hasEstop ? '[E-stop NC]──[relay coil]' : ''));
    var outs = [];
    if (s.base === 'rover') outs.push((c.piOnly ? AR.parts[c.driver].name.split(' (')[0] : AR.parts[c.driver].name.split(' (')[0]) + ' ─► 4 × ' + (c.motor.family === '5203' ? 'goBILDA 5203 ' : 'Pololu 37D ') + c.motor.ratio + ':1');
    c.mods.forEach(function (m) {
      if (m.type === 'actuator') outs.push('BTS7960 ─► ' + m.label);
      if (m.type === 'tool') outs.push('BTS7960 ─► ' + m.label);
      if (m.type === 'pump') outs.push('BTS7960 ─► ' + m.label);
      if (m.type === 'outputs') outs.push('MOSFET ×' + (m.opts.n || 1) + ' ─► ' + m.label);
      if (m.type === 'stepper' || m.type === 'rail') outs.push('A4988 ─► ' + (m.type === 'rail' ? 'rail stepper' : m.label));
    });
    if (c.servoRegs) outs.push('5 V servo buck ×' + c.servoRegs + ' ─► ' + c.mods.filter(function (m) { return m.servo; }).map(function (m) { return m.label; }).join(', '));
    outs.forEach(function (o, i) { L.push('                                 ' + (i === 0 ? (c.hasEstop ? '└──[relay 40 A]── MOTOR BUS ─► ' : '└── LOAD BUS ─► ') : (c.hasEstop ? '                                 ─► ' : '              ─► ')) + o); });
    if (!c.hasEstop && outs.length) L.push('                                 (no e-stop: stationary, no moving parts; NC valves close on power loss)');
    L.push('   [3 A fuse]── LOGIC BUS ─► 5 V buck ─► ' + (s.sbc ? AR.parts[s.sbc].name.split(',')[0] + (c.ctrl ? ' ─USB─► ' + ctrlName(c) : '') : ctrlName(c)));
    var piDev = (s.pi || []).map(function (k) { return k === 'npk' ? 'NPK probe (USB-RS485)' : AR.parts[k].name.split(',')[0].split('(')[0].trim(); });
    if (piDev.length) L.push('                                     └─ Pi: ' + piDev.join(' · '));
    if (c.ctrl) {
      var ins = c.pins.filter(function (p) { return ['in', 'ana', 'irq'].indexOf(p.t) !== -1; }).map(function (p) { return p.name; });
      var outsP = c.pins.filter(function (p) { return ['pwm', 'dig'].indexOf(p.t) !== -1; }).map(function (p) { return p.name; });
      L.push('  ' + (c.ctrl === 'mega' ? 'Mega' : 'Uno') + ' ◄── ' + ins.join(' · '));
      L.push('  ' + (c.ctrl === 'mega' ? 'Mega' : 'Uno') + ' ──► ' + outsP.join(' · '));
    }
    return '<div class="diagram">' + esc(L.join('\n')) + '</div>';
  }
  function s06(c) {
    var s = c.spec, r = c.robot;
    var subs = [];
    if (c.ctrl) subs.push([esc(ctrlName(c)), 'Real-time control and the software safety layer: watchdog (1 s), heartbeat timeout (0.5 s), ' + (c.hasEstop ? 'e-stop sense, interlocks, ' : '') + 'run limits' + (s.standalone ? '; runs the ' + esc(c.mods.filter(function (m) { return /^app_/.test(m.type); })[0].label.toLowerCase()) + ' without a computer' : ''), (s.sbc ? 'USB serial to the Pi' : 'USB serial for set-up and logging (PC)')]);
    if (s.sbc) subs.push([esc(AR.parts[s.sbc].name), c.piOnly ? 'Motor control through a software watchdog, sensors, camera, logging' : 'Supervisor: heartbeat, logging' + ((s.pi || []).length ? ', Pi-side sensors' : '') + '; mission logic in an operator-supervised tool', c.piOnly ? 'GPIO, I2C, CSI, USB' : 'USB to the controller; I2C / CSI / USB to its sensors']);
    if (s.base === 'rover') subs.push(['Drive', '4 × ' + esc(c.motor.name) + ', two per channel on ' + esc(AR.parts[c.driver].name.split(' (')[0]), c.piOnly ? 'PWM + DIR from Pi GPIO' : 'PWM + DIR per side']);
    c.mods.forEach(function (m) {
      if (['estop', 'vbat', 'drive'].indexOf(m.type) !== -1) return;
      subs.push([esc(m.label), esc((m.parts || []).map(function (p) { return AR.parts[p[0]].name.split(' (')[0].split(',')[0]; }).join(' + ') || 'Firmware function'), esc((m.io || []).map(function (q) { return q[0]; }).join(', ') || '—')]);
    });
    subs.push(['Power', esc(c.supply === 'psu12' ? 'Mains 12 V supply' : supplyName(c)) + ', ' + c.fuseA + ' A main fuse' + (c.hasEstop ? ', e-stop relay on the actuator bus' : ''), 'Fused buses (section 09)']);
    var faults = mods(c, 'faults');
    var seen = {}; faults = faults.filter(function (f) { if (seen[f[0]]) return false; seen[f[0]] = 1; return true; });
    var generic = [[s.sbc ? 'Link loss (Pi crash, cable out)' : 'Link loss (laptop or cable removed)', 'No command or heartbeat for 0.5 s' + (s.standalone ? ' (not during a local run)' : ''), 'All outputs stop; the robot stays armed but idle until commands resume'],
      ['Controller crash / hang', 'Watchdog not reset for 1 s', 'Board resets and boots disarmed (reset flags reported in the boot message)'],
      ['Power brown-out', 'Supply dips below the board’s brown-out level', 'Board resets and boots disarmed']];
    return genNote(c) + errBox(c) +
      '<p>' + esc(r.summary) + '</p>' + diagram(c) +
      '<h3>Operating cycle</h3><ol class="steps">' + s.cycle.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<h3>Subsystems</h3>' + table(['Subsystem', 'Function', 'Interface'], subs) +
      (c.ctrl ? '<h3>Controller interface</h3><p>USB serial, 115200 baud 8N1. Commands are ASCII lines (newline-terminated, ≤ 39 characters). Telemetry is one JSON object per line, once a second, with <code>"v":1</code> so the protocol can be versioned. The firmware disarms at boot; <code>A</code> arms it.</p>' +
        table(['Command', 'Arguments', 'Action'], G.cmdDocs(c).map(function (d) { return ['<code>' + esc(d[0]) + '</code>', d[1] ? '<code>' + esc(d[1]) + '</code>' : '—', esc(d[2])]; })) +
        '<p class="small text-secondary">Telemetry fields: ' + c.fwFields.map(function (f) { return '<code>' + esc(f) + '</code>'; }).join(' ') + '</p>' : '') +
      '<h3>Power domains</h3><ul class="tight">' +
      (c.hasEstop ? '<li><strong>Actuator bus (12 V)</strong>: after the e-stop relay. Pressing the e-stop removes power from every motor, pump, valve' + (c.servoRegs ? ' and servo' : '') + '.</li>' : '<li><strong>Load bus (12 V)</strong>: valves and pump through MOSFET boards, fused at ' + c.fuseA + ' A.</li>') +
      '<li><strong>Logic bus</strong>: own 3 A fuse' + (c.hasEstop ? ', before the relay, so the computers keep logging and report the e-stop' : '') + '.</li>' +
      (c.servoRegs ? '<li><strong>Servo 5 V rail</strong>: ' + c.servoRegs + ' × ' + esc(AR.parts.reg5v5a.name) + ', fed from the actuator bus.</li>' : '') + '</ul>' +
      '<h3>Failure states</h3>' + table(['Failure / fault code', 'Cause', 'Response'], generic.map(function (g) { return g.map(esc); }).concat(faults.map(function (f) { return ['<code>' + esc(f[0]) + '</code>', esc(f[1]), esc(f[2])]; })));
  }

  /* ---------------------------------------------------------------- 07 Mechanical design */
  function massBudget(c) {
    var rows = [], known = 0, d = c.spec.drive;
    function add(what, kg, src) { rows.push([esc(what), sig(kg) + ' kg', esc(src)]); known += kg; }
    if (c.supply && AR.parts[c.supply].mass) add(supplyName(c), AR.parts[c.supply].mass, AR.parts[c.supply].basis === 'quote' ? 'Supplier page' : 'Estimate');
    if (c.motor && c.motor.mass) add('4 × ' + c.motor.name, 4 * c.motor.mass, 'Supplier page (' + c.motor.mass * 1000 + ' g each)');
    if (d.payload) add('Payload (design value)', d.payload, 'Assumption');
    c.bom.forEach(function (it) { var p = AR.parts[it.key]; if (p.mass && ['batt6', 'batt20', 'batt40'].indexOf(it.key) === -1 && p.cat !== 'motor') add(it.qty + ' × ' + p.name, p.mass * parseFloat(it.qty), p.basis === 'quote' ? 'Supplier data' : 'Estimate'); });
    var rest = d.mass - known;
    rows.push(['Structure, wheels, wiring, ' + (c.motor && !c.motor.mass ? 'motors (no supplier mass listed), ' : '') + 'fasteners (allowance)', sig(rest) + ' kg', 'Remainder of the design mass: weigh the robot (section 19)']);
    rows.push(['<strong>Design mass used in the checks</strong>', '<strong>' + d.mass + ' kg</strong>', 'Assumption']);
    return table(['Item', 'Mass', 'Source'], rows) + (rest < 0 ? '<div class="warning"><p class="mb-0">Listed masses exceed the design mass: raise <code>mass</code> in the design spec.</p></div>' : '');
  }
  /** Why the 37D family failed: the checks failed by its strongest (131:1) and fastest (19:1) ratios. */
  function why37(c) {
    var names = { cont: 'continuous torque', peak: 'peak torque', speed: 'speed' };
    return ['m37_131', 'm37_19'].map(function (k) {
      var r = AR.design.driveCheck(Object.assign({}, c.driveIn, { motor: k, otherA: 0, fuseA: 199, bmsA: 199 }));
      var f = r.checks.filter(function (x) { return !x.ok && names[x.id]; }).map(function (x) { return names[x.id] + ' ' + sig(x.value) + ' vs ' + sig(x.limit) + ' ' + x.unit; });
      return 'the ' + AR.parts[k].ratio + ':1 fails ' + (f.join(', ') || 'no mechanical check');
    }).join('; ') + ' (37D limits: 25 % of stall and the 10 kg·cm gearbox rating).';
  }
  function s07(c) {
    var s = c.spec, out = genNote(c) + errBox(c);
    if (s.base === 'rover') {
      var d = s.drive, i = c.driveIn, w = AR.parts[d.wheel];
      var def = Object.assign({}, i, { otherA: Math.round(c.concPk * 10) / 10, fuseA: c.fuseA, bmsA: c.bmsA, motor: c.motorKey });
      var tried = c.choice.tried.map(function (t) { return (t.family === '5203' ? 'goBILDA 5203' : 'Pololu 37D') + ': ' + (t.ok ? 'lowest passing ratio ' + AR.parts[t.key].ratio + ':1' : 'no ratio passes'); }).join('; ');
      out += '<h3>Design inputs (assumptions)</h3>' + table(['Input', 'Value', 'Basis'], [
        ['Total mass incl. payload', d.mass + ' kg (payload ' + (d.payload || 0) + ' kg)', 'Assumption; weigh in section 19'],
        ['Steepest slope', d.slope + '°', 'Site requirement'],
        ['Rolling resistance C<sub>rr</sub>', i.crr, i.crr > 0.1 ? 'Soft or tilled ground (typical 0.1–0.2)' : 'Concrete or firm floor (typical 0.02–0.08)'],
        ['Lateral friction μ<sub>t</sub> (skid turning)', i.muT, 'Rubber on ' + (i.crr > 0.1 ? 'soil' : 'concrete') + '; measure by dragging the robot sideways'],
        ['Wheel', esc(w.name) + ', r = ' + w.radius * 1000 + ' mm', w.basis === 'quote' ? 'Supplier data' : 'Estimate'],
        ['Track × wheelbase', d.track * 1000 + ' × ' + d.base * 1000 + ' mm', 'Layout'],
        ['Target speed', d.speed + ' m/s', 'Requirement'],
        ['Tool drawbar force', (d.drawbar || 0) + ' N', d.drawbar ? 'Assumption: measure with a spring scale while the tool works' : 'No ground-engaging tool']]) +
        '<h3>Drive check (engine v' + esc(c.drive.version) + ')</h3><p>The engine computes wheel torque straight, turning (skid-steer resistance moment M<sub>r</sub> = μ<sub>t</sub>·W·L/4) and turning on the slope, then checks it against the motor’s supplier figures. Motor families tried: ' + esc(tried) + '.' +
        (c.choice.fellBack ? ' The design asked for Pololu 37D motors, but none passes: ' + why37(c) + ' So the generator moved to the goBILDA 5203 family.' : '') + '</p>' +
        AR.design.driveResultHtml(c.drive) +
        '<p class="small">Per motor: ' + sig(c.drive.tauCont) + ' N·m continuous, ' + sig(c.drive.tauPeak) + ' N·m peak; resistance moment M<sub>r</sub> = ' + sig(c.drive.Mr) + ' N·m; worst-case battery current ' + sig(c.drive.battPeak) + ' A (4 motors at peak + ' + sig(c.concPk) + ' A other loads).</p>' +
        '<h3>Try it</h3><p>Change any input; the checks update. “Reset” restores this robot’s design values.</p>' + AR.design.driveFormHtml(def) +
        '<h3>Frame and materials</h3>' + table(['Part', 'Material', 'Why'], [
          ['Chassis', d.mass > 15 ? 'Aluminium 2020/2040 extrusion frame with corner brackets' : 'Aluminium 5052/6061 plate, 3 mm', d.mass > 15 ? 'Stiff, adjustable, easy to add tool mounts' : 'Stiff enough at this mass, simple to drill'],
          ['Motor mounts', c.motor.family === '5203' ? 'Face-mount bracket for the 5203 motor (8 mm REX shaft)' : 'Pololu stamped L-brackets #1084', 'Match the motor’s mounting holes'],
          ['Wheel hubs', c.motor.family === '5203' ? '8 mm REX bore hubs' : 'Pololu 6 mm hubs #1999', 'Clamp to the motor shaft'],
          ['Covers, sensor holders', 'PETG print', 'Not in the load path; better outdoors than PLA'],
          ['Fasteners', 'Stainless A2, nyloc nuts, medium thread-locker on grub screws', 'Vibration and moisture']]) +
        '<h3>Mass budget</h3>' + massBudget(c);
      var act = c.mods.filter(function (m) { return m.type === 'actuator'; });
      if (act.length) {
        var cb = AR.design.cantilever(200, 60, 25, 3, 160), ce = AR.design.cantilever(200, 60, 3, 25, 160);
        out += '<h3>Actuator bracket</h3><p>Each linear actuator (≥ 200 N, estimate) reacts its full force into its bracket. For a 25 × 3 mm aluminium 6061-T6 flat bar (yield ≈ 240 MPa; 160 MPa used for margin) with the load 60 mm from the support:</p>' +
          table(['Orientation', 'Bending moment', 'Section modulus', 'Stress', 'Result'], [
            ['Flat (bending about the thin axis)', sig(cb.M) + ' N·mm', sig(cb.Z) + ' mm³', sig(cb.stress) + ' MPa', cb.ok ? 'OK' : 'Too high: do not use'],
            ['Edge-on', sig(ce.M) + ' N·mm', sig(ce.Z) + ' mm³', sig(ce.stress) + ' MPa', ce.ok ? 'OK (safety factor ' + sig(ce.sf, 2) + ' on 160 MPa)' : 'Too high']]);
      }
      return out;
    }
    if (s.base === 'rail') {
      var m = s.rail.carriageKg, a = 0.2, mu = 0.1, F = m * a + mu * m * 9.81, rp = 20 * 2 / (2 * Math.PI) / 1000, T = F * rp;
      return out + '<h3>Rail drive check</h3><p>Carriage mass ' + m + ' kg (assumption, includes nozzle/camera and cable chain drag), acceleration 0.2 m/s², friction coefficient 0.1 (carriage on extrusion, assumption).</p>' +
        table(['Quantity', 'Value'], [['Belt force F = m·a + μ·m·g', sig(F) + ' N'], ['GT2 20-tooth pulley pitch radius', sig(rp * 1000) + ' mm'], ['Required motor torque', sig(T) + ' N·m = ' + sig(T / AR.design.KGCM) + ' kg·cm'],
          ['Step rate at 20 mm/s', '800 steps/s (1/8 microstep, 40 steps/mm)']]) +
        '<p>Compare the required torque with the stepper’s holding torque on its datasheet and keep it under about 50 % of the holding torque, because torque falls with speed. If the motor stalls in the repeatability test (section 19), lower <code>RAIL_STEP_US</code> rate or acceleration.</p>' +
        '<h3>Structure</h3><ul class="tight"><li>Rail length ' + s.rail.lenMm + ' mm, fixed level and straight to the bench frame.</li><li>Home and end switches on brackets that can be adjusted by ±10 mm.</li><li>Cable chain sized for the carriage cables, no tighter than their minimum bend radius.</li><li>Electronics box mounted off the floor, away from water spray, IP65.</li></ul>';
    }
    var conv = c.mods.filter(function (m) { return m.type === 'tool'; })[0];
    return out + '<h3>Structure</h3><ul class="tight"><li>' + (conv ? 'Conveyor frame in 2020/2040 aluminium extrusion; belt over two 50 mm rollers. With the ' + esc(AR.parts[conv.opts.motor].name) + ' (' + AR.parts[conv.opts.motor].rpm + ' rpm no-load) driving a 50 mm roller, no-load belt speed is ' + sig(Math.PI * 0.05 * AR.parts[conv.opts.motor].rpm / 60) + ' m/s; the loaded speed is lower.' : 'Wall- or post-mounted enclosure; sensors on cables run to each point.') + '</li>' +
      '<li>IP65 enclosure with cable glands; drip loops on every cable.</li><li>Mount everything above the highest expected water level.</li></ul>';
  }

  /* ---------------------------------------------------------------- 09 Electrical design */
  function s09(c) {
    var rows = c.loads.map(function (l) { return [esc(l.what), l.v + ' V', sig(l.i) + ' A', sig(l.iPk) + ' A', sig(c.at12(l, 'iPk')) + ' A', l.mode === 'work' ? 'Interlocked with driving' : 'Can run with driving']; });
    if (c.drive) rows.unshift(['4 × drive motors (' + esc(c.motor.pn) + ')', '12 V', sig(c.drive.iCont) + ' A each', sig(c.drive.iPeak) + ' A each', sig(4 * c.drive.iPeak) + ' A', 'Drive']);
    var supply = c.supply === 'psu12' ? '<p>Supply: <strong>' + esc(AR.parts.psu12.name) + '</strong> (estimate). Use a listed (CE/UL) enclosed supply; mains wiring only inside its own enclosure and by a competent person. Fit an RCD on the mains circuit, because water is present.</p>'
      : '<p>Battery: <strong>' + esc(supplyName(c)) + '</strong>' + (AR.parts[c.supply].basis === 'quote' ? ' (supplier data)' : ' (estimate)') + '. Chosen as the smallest listed battery whose BMS continuous rating (' + c.bmsA + ' A) is at least the main fuse (' + c.fuseA + ' A) and whose estimated runtime meets the target: ' +
        sig(c.runtimeH, 2) + ' h estimated (80 % usable capacity ÷ average ' + sig(c.avgA) + ' A: motors at half duty at their continuous current, plus typical loads) vs ' + c.runTarget + ' h target.</p>';
    return genNote(c) + errBox(c) +
      '<h3>Power budget</h3>' + table(['Load', 'Voltage', 'Typical', 'Peak', 'Peak at 12 V', 'When'], rows) +
      '<p>Worst case on the main fuse: ' + (c.drive ? 'driving ' + sig(c.drive.battPeak) + ' A (4 motors at peak + other loads), ' : '') + 'working ' + sig(c.workPk + c.concPk) + ' A. Design current ' + sig(c.needA) + ' A → main fuse <strong>' + c.fuseA + ' A</strong> (next standard ATO size above).</p>' + supply +
      (c.drive ? '<h3>Motor driver</h3><p>Each driver channel carries two motors: ' + sig(c.chPk) + ' A at peak torque. <strong>' + esc(AR.parts[c.driver].name) + '</strong> (' + AR.parts[c.driver].iCont + ' A continuous per channel) covers it. Fit the driver on the metal frame for cooling and keep motor leads short and twisted.</p>' : '') +
      '<h3>Rails and protection</h3>' + table(['Rail', 'Source', 'Protection'], [
        ['12 V actuator bus', c.hasEstop ? 'After the 40 A e-stop relay' : 'Direct, via main switch', c.fuseA + ' A main fuse at the ' + (c.supply === 'psu12' ? 'supply' : 'battery') + ' terminal'],
        ['12 V logic bus', 'Before the relay', '3 A fuse'],
        ['5 V logic', c.spec.sbc ? esc(AR.parts.reg5v5a.name) + ' → ' + esc(AR.parts[c.spec.sbc].name.split(',')[0]) + (c.ctrl ? ' (controller powered over USB from the Pi)' : '') : esc(AR.parts.reg5v25.name) + ' → controller 5 V pin', 'Regulator current limit; reverse-polarity protected by the fuse and keyed connectors']]
        .concat(c.servoRegs ? [['5 V servo rail', c.servoRegs + ' × ' + esc(AR.parts.reg5v5a.name) + ' (servos ' + sig(c.servoA) + ' A typical)', 'From the actuator bus, so the e-stop removes servo power']] : [])) +
      '<h3>Grounding and wiring</h3><ul class="tight"><li>Star ground at the battery negative bus bar; logic ground joins the power ground at one point only.</li>' +
      '<li>Main and motor leads: ' + c.gauge + ' (fuse ' + c.fuseA + ' A); signal wiring 22 AWG; sensor cables away from motor leads.</li>' +
      '<li>Flyback diodes on the relay coil and on every valve coil; BTS7960 and the motor driver have internal protection.</li>' +
      '<li>Battery voltage divider 30 kΩ / 10 kΩ (÷4) to an analog input: 14.6 V full charge → 3.65 V at the pin.</li></ul>';
  }

  /* ---------------------------------------------------------------- 10 BOM */
  function bomDoc(c) {
    return { title: c.robot.title + ' — generated rev ' + G.fwRev, currency: 'USD', region: 'US', basis: 'mixed', priceCheckedAt: DATE,
      shippingPct: '5', taxPct: '0', contingencyPct: '5', budget: String(c.robot.targetCost),
      exclusions: 'Excludes sales tax (set your local rate), tools, workshop equipment, labour, consumables and software licences.' + (c.spec.droneExcluded ? ' Excludes the survey drone, which must be a commercial, registered aircraft flown by a licensed pilot.' : '') +
        ' Quoted prices are single-unit list prices on ' + DATE + '; stock and prices change.', items: c.bom };
  }
  function s10(c) {
    var b = bomDoc(c), res = AR.bom ? AR.bom.calculate({ currency: b.currency, items: b.items, shippingPct: b.shippingPct, taxPct: b.taxPct, contingencyPct: b.contingencyPct, budget: b.budget, includeOptional: false }) : null;
    var q = b.items.filter(function (it) { return it.basis === 'quote'; }).length;
    var rows = b.items.map(function (it, i) {
      var p = AR.parts[it.key];
      return [i + 1, esc(it.description) + '<div class="small text-secondary">' + esc(it.why) + (it.note ? ' · ' + esc(it.note) : '') + '</div>', esc(it.partNumber || '—'), it.qty, '$' + it.unitPrice,
        it.basis === 'quote' ? '<span class="pill field">Quote</span><div class="small"><a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.source) + '</a><br><span class="text-secondary">' + esc(it.priceDate) + '</span></div>' : '<span class="pill concept">Estimate</span>'];
    });
    return genNote(c) + '<div class="info"><p class="mb-0"><strong>Price basis:</strong> ' + q + ' of ' + b.items.length + ' lines are supplier quotes dated ' + DATE + '; the rest are marked estimates with no date. ' +
      (res ? 'Parts ' + G.money(res.partsCents) + ' + 5 % shipping + 5 % contingency = <strong>' + G.money(res.totalCents) + '</strong> vs the catalogue’s screening target of $' + c.robot.targetCost + (res.overBudget ? ' (<strong>over</strong>: the target was set before parts were selected and checked).' : ' (within target).') : '') + '</p></div>' +
      table(['#', 'Item', 'Part no.', 'Qty', 'Unit', 'Basis'], rows) +
      '<p><a class="btn btn-sm btn-light" href="bom-calculator.html?preset=' + esc(c.robot.slug) + '"><i class="bi bi-calculator"></i> Open in the BOM calculator</a></p>' +
      '<p class="small text-secondary">' + esc(b.exclusions) + ' Lead times were not checked. Alternatives: any part with the same ratings; re-run the checks in sections 07 and 09 after a substitution.</p>';
  }

  /* ---------------------------------------------------------------- 11 Wiring and pin map */
  function s11(c) {
    var rows = c.pins.map(function (p) { return ['<code>' + esc(String(p.pin)) + '</code>', '<code>' + esc(p.name) + '</code>', esc({ pwm: 'PWM out', dig: 'Digital out', in: 'Digital in', irq: 'Interrupt in', ana: 'Analog in' }[p.t] || p.t), esc(p.desc), esc(p.mod)]; });
    var pw = [['Battery + → main fuse → main switch', c.gauge, c.fuseA + ' A ATO fuse within 150 mm of the terminal'], ['Main switch → e-stop relay → actuator bus', c.gauge, '—'], ['Main switch → logic bus', '18 AWG', '3 A fuse'],
      ['Driver / BTS7960 → motors', c.gauge, 'Driver internal protection'], ['Sensors and signals', '22 AWG, twisted pairs for encoders', '—']];
    if (!c.hasEstop) pw.splice(1, 1);
    return genNote(c) + errBox(c) +
      '<h3>' + (c.ctrl ? esc(ctrlName(c)) + ' pin map' : 'Raspberry Pi GPIO map (BCM numbers)') + '</h3>' + table(['Pin', 'Signal', 'Type', 'Connects to', 'Module'], rows) +
      (c.ctrl ? '<p class="small text-secondary">Allocated by the generator: interrupt pins first (' + (c.ctrl === 'mega' ? '2, 3, 18, 19' : '2, 3') + '), then hardware PWM pins, analog inputs, then digital pins. ' + esc(c.servoTimerNote || '') + ' Pin 13 drives the on-board LED (armed indicator). Pins 0/1 are the USB serial link.</p>'
        : '<p class="small text-secondary">Pi GPIO is 3.3 V: check the driver and MOSFET board accept 3.3 V logic (the Cytron MDD10A does).</p>') +
      '<h3>Power wiring</h3>' + table(['Run', 'Wire', 'Protection'], pw) +
      '<h3>Conventions</h3><ul class="tight"><li>Red +12 V, black 0 V, yellow switched/actuator bus, white/blue signals; label both ends of every cable with its signal name.</li>' +
      '<li>Safety inputs (e-stop, bumpers, guards, limits) use normally-closed contacts to GND: a broken wire reads as “stop”.</li><li>Keyed connectors (JST-XH for signals, XT60/XT90 for power) so nothing can be plugged in reversed.</li></ul>' +
      '<h3>Inspection before first power-on</h3><ol class="steps"><li>Continuity check every signal against this table.</li><li>No continuity between +12 V and 0 V, and between +5 V and 0 V (meter in resistance mode, power off).</li><li>Fuse values match section 09.</li><li>Every safety input reads “stop” when its connector is unplugged (check with the firmware running, section 18).</li></ol>';
  }

  /* ---------------------------------------------------------------- 12 PCB */
  function s12(c) {
    if (!c.ctrl) return genNote(c) + '<p>This design has no microcontroller board: the Raspberry Pi connects to the motor driver and MOSFET board with a short harness (section 11). A PCB is not needed; a Pi prototyping HAT with screw terminals is enough.</p>';
    var groups = {};
    c.pins.forEach(function (p) { (groups[p.mod] = groups[p.mod] || []).push(p); });
    var j = 0, rows = [];
    Object.keys(groups).forEach(function (g) {
      j++;
      var sigs = groups[g].map(function (p) { return p.name + ' (' + p.pin + ')'; });
      rows.push(['J' + j, esc(g), esc(['GND'].concat(sigs).concat(groups[g].some(function (p) { return /^(ENC|SON|HX|LINE|ONEWIRE|BEAM|FLOW|PRS|MST|PH|EC|NH3)/.test(p.name); }) ? ['+5V'] : []).join(', ')), groups[g].length + 1 + (groups[g].some(function (p) { return /^(ENC|SON|HX|LINE|ONEWIRE|BEAM|FLOW|PRS|MST|PH|EC|NH3)/.test(p.name); }) ? 1 : 0)]);
    });
    return genNote(c) + '<p>An optional <strong>logic-only interface shield</strong> for the ' + esc(ctrlName(c)) + ' replaces loose jumper wires with keyed connectors. It carries signals and 5 V sensor power only: no motor current crosses the board.</p>' +
      '<h3>Netlist (one connector per module)</h3>' + table(['Ref', 'Module', 'Nets', 'Pins'], rows) +
      '<h3>Design rules</h3>' + table(['Item', 'Value'], [['Layers', '2, 1.6 mm FR-4, 1 oz copper'], ['Signal tracks', '0.25 mm min, 0.2 mm clearance'], ['+5 V / GND', '1.0 mm tracks; ground pour on the bottom layer'],
        ['Connectors', 'JST-XH 2.5 mm, keyed; label each with its J number and module'], ['Pull-ups', '4.7 kΩ for the 1-Wire bus' + (c.has('ds18b20') ? ' (fitted)' : ' (not used)') + '; safety inputs use the MCU internal pull-ups'],
        ['Divider', c.has('vbat') || c.pins.some(function (p) { return /^V(BAT|SUP)$/.test(p.name); }) ? '30 kΩ / 10 kΩ 1 % for the supply sense input, with 100 nF to GND' : '—']]) +
      '<h3>Outputs to release</h3><ul class="tight"><li>KiCad project (schematic + PCB), ERC/DRC reports with zero errors.</li><li>Gerbers, drill file, BOM and pick-and-place CSV, PDF schematic.</li><li>The netlist above is the source of truth; re-check it against section 11 after any pin change.</li></ul>' +
      '<div class="warning"><p class="mb-0">No PCB files exist yet. This section defines what the board must contain; it has not been drawn or manufactured.</p></div>';
  }

  /* ---------------------------------------------------------------- 13 Proteus simulation */
  function s13(c) {
    if (!c.ctrl) return genNote(c) + '<p>No microcontroller firmware to simulate (Pi-only design). Test the Pi software with the motors disconnected: run <code>robot_pi.py --drive-test</code> with a logic analyser on the PWM/DIR pins and check the watchdog stops PWM 0.5 s after the test ends.</p>';
    var cases = [['Boot', 'Power on, open the Virtual Terminal at 115200', 'Boot JSON with "robot":"' + c.robot.slug + '","fw":"' + G.fwRev + '"; all outputs LOW; armed 0'],
      ['Not armed', 'Send any motion command before A', 'Refused; fault "not_armed"'], ['Bad argument', 'Send a command with a missing or non-numeric argument', 'fault "bad_args"; outputs unchanged'],
      ['Long line', 'Send 60 characters then newline', 'fault "line_too_long"; nothing executed'], ['Watchdog', 'Add an infinite loop temporarily in a test build', 'Board resets within 1 s; boot message shows reset_flags with the watchdog bit (8)']];
    cases = cases.concat(mods(c, 'sim').filter(function (s) { return s[2] !== '—'; }));
    var vrows = [], k = c.pins.some(function (p) { return p.name === 'VSUP'; }) ? 'VSUP' : 'VBAT';
    [14.6, 12.8, 11.6, 11.0].forEach(function (v) { var n = Math.round(v / 4 / 5 * 1023); vrows.push([v.toFixed(1) + ' V', (v / 4).toFixed(3) + ' V', n, (n * 5 / 1023 * 4).toFixed(2) + ' V']); });
    return genNote(c) + '<p><strong>Objective:</strong> check the firmware’s logic (commands, interlocks, timeouts, faults) before any hardware is connected. Proteus has models for the ' + (c.ctrl === 'mega' ? 'ATmega2560' : 'ATmega328P') + ', switches, potentiometers, logic analysers and the Virtual Terminal; it has <em>no</em> models for the BTS7960, A4988, MDD10A or the sensors, so outputs are checked as logic signals on their pins.</p>' +
      '<h3>Model limits</h3><ul class="tight"><li>Motor loads, stall currents and supply sag are not simulated.</li><li>Analog sensors are potentiometers; encoder and flow pulses come from a pulse generator.</li><li>Timing is checked to ±2 ms with the logic analyser.</li></ul>' +
      '<h3>Test cases</h3>' + table(['#', 'Case', 'Stimulus', 'Expected', 'Actual'], cases.map(function (x, i) { return ['S' + (i + 1), esc(x[0]), esc(x[1]), esc(x[2]), '<span class="text-secondary">not yet run</span>']; })) +
      '<h3>Expected supply readings (' + k + ', divider ÷4)</h3>' + table(['Bus', 'Pin voltage', 'ADC count', 'Firmware reading'], vrows) +
      '<p>Save the Virtual Terminal log and a logic-analyser screenshot for each case as <code>sim/S&lt;n&gt;_&lt;date&gt;</code>, and record the Proteus version. A pass in simulation does not replace the hardware tests in section 19.</p>';
  }

  /* ---------------------------------------------------------------- 14 Arduino firmware */
  function s14(c) {
    if (!c.ctrl) return { status: 'na', html: genNote(c) + '<p><strong>Not applicable</strong> (proposed rationale, pending reviewer approval): this is a Pi-only design (the catalogue lists no microcontroller). Motor control and its watchdog run in the Pi software, section 15. If you need hard real-time behaviour (encoders above a few kHz, precise PWM), add an Arduino and reuse the firmware pattern from any tethered robot.</p>' };
    var b = build(c), fw = b && b.fw;
    var status = fw ? (fw.ok ? '<div class="note"><p class="mb-0"><strong>Build status: compiles.</strong> ' + esc(fw.pio) + ', platform atmelavr 4.2.0, env <code>' + (c.ctrl === 'mega' ? 'megaatmega2560' : 'uno') + '</code>, ' + esc(b.date) + ': ' + fw.errors + ' errors, ' + fw.warnings + ' warnings; flash ' + fw.flash.toLocaleString('en-US') + ' bytes (' + fw.flashPct + ' %), RAM ' + fw.ram.toLocaleString('en-US') + ' bytes (' + fw.ramPct + ' %)' +
      (fw.libs.length ? '; libraries ' + esc(fw.libs.join(', ')) : '') + '.</p></div>' : '<div class="warning"><p class="mb-0"><strong>Build failed</strong> on ' + esc(b.date) + ' (' + fw.errors + ' errors). Do not use this firmware.</p></div>')
      : '<div class="warning"><p class="mb-0">No build record yet for this firmware.</p></div>';
    var faults = mods(c, 'faults'), seen = {};
    faults = faults.filter(function (f) { if (seen[f[0]]) return false; seen[f[0]] = 1; return true; });
    return { status: 'draft', html: genNote(c) + status + '<div class="warning"><p class="mb-0"><strong>Not yet run on hardware.</strong> Compiling proves the code is valid C++ for the board; it does not prove the robot behaves safely. Do the simulation (13) and the wheels-up tests (18, 19) first.</p></div>' +
      '<h3>Structure</h3><ul class="tight"><li><code>setup()</code>: safe outputs first, then serial, boot message, watchdog (1 s).</li><li><code>loop()</code>: read serial → update sensors → decide <em>stop</em> (e-stop, link loss, module faults) → enforce run limits → apply outputs only if armed and not stopped → telemetry every second.</li>' +
      '<li>Every work function has a run limit; safety inputs are normally-closed; the link timeout is 500 ms' + (c.spec.standalone ? ' (suspended only while the local sequence runs)' : '') + '.</li></ul>' +
      '<h3>Commands</h3>' + table(['Command', 'Arguments', 'Action'], G.cmdDocs(c).map(function (d) { return ['<code>' + esc(d[0]) + '</code>', d[1] ? '<code>' + esc(d[1]) + '</code>' : '—', esc(d[2])]; })) +
      '<h3>Fault codes</h3>' + table(['Code', 'Meaning'], faults.map(function (f) { return ['<code>' + esc(f[0]) + '</code>', esc(f[1])]; })) +
      code('C++', 'firmware/arduino/src/main.cpp', c.firmware, ctrlName(c) + ' · rev ' + G.fwRev) + code('INI', 'firmware/arduino/platformio.ini', c.platformio) +
      '<h3>Build and flash</h3><ol class="steps"><li>Install VS Code + PlatformIO, open <code>firmware/arduino</code>.</li><li><code>pio run</code> must finish with 0 errors and 0 warnings.</li><li>Unplug the motor power (remove the actuator-bus fuse), connect USB, <code>pio run -t upload</code>.</li><li><code>pio device monitor</code>: check the boot message, then follow section 18.</li></ol>' };
  }

  /* ---------------------------------------------------------------- 15 Raspberry Pi software */
  function s15(c) {
    if (!c.spec.sbc) return { status: 'na', html: genNote(c) + '<p><strong>Not applicable</strong> (proposed rationale, pending reviewer approval): this robot runs stand-alone on its ' + esc(ctrlName(c)) + '. For set-up and logging connect a laptop over USB and use any serial monitor at 115200 baud (for example <code>pio device monitor</code>); the telemetry lines are JSON and can be saved to a file.</p>' };
    var b = build(c), py = b && b.py;
    var status = py ? (py.ok ? '<div class="note"><p class="mb-0"><strong>Syntax check: passed</strong> (' + esc(py.python) + ' <code>py_compile</code>, ' + esc(b.date) + '). Not yet run on a Raspberry Pi; the sensor libraries were not exercised.</p></div>' : '<div class="warning"><p class="mb-0"><strong>Syntax check failed:</strong> ' + esc(py.msg) + '</p></div>') : '<div class="warning"><p class="mb-0">No syntax-check record yet.</p></div>';
    var pf = G.piFields(c);
    return { status: 'draft', html: genNote(c) + status +
      '<h3>What it does</h3><ul class="tight">' + (c.piOnly ? '<li>Drives the motors through <code>SafeDrive</code>: −1…1 per side, stop 0.5 s after the last command or when the e-stop opens. <code>--drive-test</code> runs a wheels-up check.</li>' : '<li>Sends a heartbeat every 200 ms, so the firmware stays enabled only while this program runs.</li><li>Logs every telemetry line to CSV; on any exit it sends <code>S</code> (stop and disarm).</li>') +
      (pf.length ? '<li>Pi-side fields: ' + pf.map(function (f) { return '<code>' + esc(f) + '</code>'; }).join(' ') + '. A sensor that fails to open is logged and left empty; the rest keep working.</li>' : '') +
      ((c.spec.pi || []).indexOf('cam') !== -1 ? '<li>Saves a still image every <code>--image-period</code> seconds to <code>data/images</code> and records the file name in the row.</li>' : '') +
      ((c.spec.pi || []).indexOf('npk') !== -1 ? '<li>Reads the NPK probe only if <code>npk.json</code> exists. The register map must come from your probe’s datasheet; makers differ and none is assumed here.</li>' : '') + '<li>Reconnects after serial errors with back-off; systemd restarts it after a crash.</li></ul>' +
      '<h3>Install</h3>' + code('bash', 'Install (Raspberry Pi OS Bookworm)', c.piInstall) + code('Python', 'robot_pi.py', c.pi, 'rev ' + G.fwRev) + code('INI', 'systemd service', c.systemd) +
      '<h3>Startup and recovery</h3><ol class="steps"><li><code>sudo systemctl enable --now ' + esc(c.robot.slug) + '</code></li><li><code>journalctl -u ' + esc(c.robot.slug) + ' -f</code> shows boot messages and faults.</li><li>Data: <code>~/' + esc(c.robot.slug) + '/data/</code>, one CSV per session. Copy it off before each update.</li></ol>' };
  }

  /* ---------------------------------------------------------------- 18 Manufacturing, assembly and commissioning */
  /* Manufacturing procedures (SAMEA template item 18): only for parts this design makes or modifies in-house. */
  var CUSTOM = {
    tank: 'Tank: drill the outlet with a step drill to the fitting size, fit the fitting with its seal, fill with water and leave it 30 minutes on paper to find leaks.',
    hopper: 'Hopper: cut or drill the outlet to suit the metering auger; deburr so seed cannot catch; check the auger turns freely by hand.',
    seedPlate: 'Seed plate: print it flat (PETG, as below); check each cell against 10 real seeds before fitting. Cells that hold two seeds or none mean the cell size must change in CAD.',
    tines: 'Tine set: mount on the shaft coupler; turn it by hand and check run-out with a fixed pointer. Fit the guard before any powered test.',
    blade: 'Blade: fit the guard housing first, then the blade and coupler; check clearance all round by hand rotation. Wear cut-resistant gloves.',
    scraper: 'Scraper: cut the mounting arms to length from the layout, bolt the rubber edge, and check the edge sits flat on a level floor.',
    binFrame: 'Bin carrier: cut and bolt the aluminium platform; set the picking bin on it and check it cannot slide off on a 10° tilt.',
    wireHeavy: 'Heavy leads: cut 12 AWG and 10 AWG silicone wire to length, solder the XT90 connectors, heat-shrink every joint, and pull-test each joint by hand.'
  };
  function mfg(c) {
    var has = function (k) { return c.bom.some(function (b) { return b.key === k; }); };
    var qty = function (k) { var b = c.bom.filter(function (x) { return x.key === k; })[0]; return b ? +b.qty : 0; };
    var L = {}; ((AR.genDocs && AR.genDocs.layout) ? AR.genDocs.layout(c) : []).forEach(function (x) { L[x[0]] = x[1]; });
    var made = ['plate', 'frameL', 'printed', 'enclosure', 'wiring'].concat(Object.keys(CUSTOM));
    var bought = c.bom.filter(function (b) { return made.indexOf(b.key) === -1; }).length;
    var steps = [];
    if (has('plate') && L.plate_l) steps.push('Base plate: mark out ' + L.plate_l + ' × ' + L.plate_w + ' mm on 3 mm aluminium (sizes from the FreeCAD layout, section 08). Cut, file the edges, and check both diagonals match within 1 mm.');
    if (has('plate') || has('frameL')) steps.push('Holes: do not drill from a drawing you have not checked. Clamp each bought part (brackets, enclosure, sensor mounts) in place, mark through its own holes, centre-punch and drill. Deburr every hole.');
    if (has('frameL')) steps.push('Extrusion frame: cut each length square with a mitre saw and a non-ferrous blade' + (L.plate_l ? ' (outer size about ' + L.plate_l + ' × ' + L.plate_w + ' mm, from the layout)' : L.rail_l ? ' (rail ' + L.rail_l + ' mm, from the layout)' : '') + '. Deburr, fit the brackets loosely, square the frame, then tighten.');
    if (L.rail_l) steps.push('Rail: cut to ' + L.rail_l + ' mm; check it is straight along a string line before mounting.');
    if (has('printed')) steps.push('3D-printed brackets and covers (PETG): print with layers lying so that the main load does not pull layers apart. Starting values to tune for your filament: nozzle 230–250 °C, bed 70–85 °C, 0.2 mm layers, 4 walls, 40 % infill for load-bearing parts. Check the filament maker’s datasheet first.');
    if (has('enclosure')) steps.push('Enclosure: drill the ' + (qty('gland') || 'cable') + ' gland holes in the bottom face only, so water runs off. A PG7 gland has a 12.5 mm thread: use a step drill and test-fit the gland before drilling the next hole. Fit the mounting plate inside before the electronics.');
    Object.keys(CUSTOM).forEach(function (k) { if (has(k)) steps.push(CUSTOM[k]); });
    if (has('wiring')) steps.push('Wiring harness: cut each wire to length from the routing on the real frame, plus 10 % for service loops. Crimp ferrules and connectors, label both ends with the same J number (section 12), heat-shrink, then check each wire end-to-end with a multimeter (continuity) and against its neighbours (no short).');
    steps.push('First-article check: measure every made part against the layout and write the results in the build record. Fix a wrong part now, not after assembly.');
    return '<h3>Manufacturing procedures</h3><p>This design uses ' + bought + ' bought-in items that need no manufacturing. These are the parts you make or modify yourself, taken from this robot’s own parts list (section 10):</p>' +
      '<ol class="steps">' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="info"><p class="mb-0">Settings and tolerances above are starting values for a workshop prototype, not a reviewed process. For production, see “Industrial improvement” in section 22.</p></div>';
  }
  function s18(c) {
    var steps = [];
    if (c.spec.base === 'rover') steps.push('Build the chassis (section 07). Check it is square: diagonals equal within 2 mm.');
    if (c.spec.base === 'rail') steps.push('Install the rail and carriage (section 07); check level and straightness.');
    if (c.spec.base === 'station') steps.push('Mount the frame / enclosure at its final position; check it is level and above any water.');
    steps = steps.concat(mods(c, 'asm'));
    steps.push('Mount the electronics in the IP65 enclosure: controller' + (c.spec.sbc ? ', Pi' : '') + ', regulators, fuse block' + (c.hasEstop ? ', relay' : '') + '. Cables enter through glands from below.');
    steps.push('Wire power exactly as section 11, with every fuse REMOVED. Wire signals, then do the section 11 inspection.');
    var first = ['Bench supply set to 12.0 V with a 1 A current limit instead of the battery. Actuator-bus fuse removed.', 'Fit the logic fuse. Check 5 V at the regulator output (4.9–5.2 V) before connecting the boards.',
      c.ctrl ? 'Flash the firmware (section 14). Open the serial monitor: the boot message must appear, armed 0.' : 'Install the Pi software (section 15); start it in a terminal and check the log.',
      c.hasEstop ? 'Unplug each safety input (e-stop, bumpers, guards, limits) in turn: telemetry must show the matching fault.' : 'Check the supply reading in telemetry against a multimeter.',
      'Raise the robot so the wheels/tools are free. Fit the actuator-bus fuse; switch to the battery (or mains supply).',
      c.ctrl ? 'Arm (A) with heartbeats and run each output at low PWM for 2 s; then stop sending: outputs must stop within 0.5 s.' : 'Run the wheels-up test (robot_pi.py --drive-test).',
      c.hasEstop ? 'Press the e-stop during a run: everything must stop and the relay must drop out.' : 'Switch off at the main switch during a run: everything must stop.',
      'Record the date, firmware/software versions and the results in the commissioning log. Only then continue to section 19.'];
    return genNote(c) + mfg(c) + '<h3>Tools</h3><p>Metric hex keys, screwdrivers, drill with HSS and step drills, file and deburring tool, crimp tool for ferrules and JST-XH, wire strippers, soldering iron, multimeter, bench supply with current limit, heat gun, label printer.</p>' +
      '<h3>Build steps</h3><ol class="steps">' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<h3>First power-on</h3><ol class="steps">' + first.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="warning"><p class="mb-0">No photos yet: none of these robots has been built. Photograph each step during your build and add them to the release package (section 22).</p></div>';
  }

  /* ---------------------------------------------------------------- 19 Calibration and verification */
  function s19(c) {
    var cal = mods(c, 'calib'), tests = mods(c, 'tests');
    if (c.drive) {
      cal.unshift(['Mass', '<p>Weigh the finished robot with its payload on a platform scale. If it differs from the design mass (' + c.spec.drive.mass + ' kg) by more than 10 %, re-run the drive check in section 07 with the measured value.</p>']);
      tests.push(['Runtime', 'Run a typical mission from full charge until low_battery', 'Record the time; compare with the ' + sig(c.runtimeH, 2) + ' h estimate']);
    }
    tests.unshift(['Link-loss stop', 'Stop the heartbeat while outputs run', 'All outputs stop within 0.5 s']);
    var seen = {}; tests = tests.filter(function (t) { var k = t[0] + t[1]; if (seen[k]) return false; seen[k] = 1; return true; });
    return genNote(c) + '<p>Do the calibrations in order, then the verification tests. Record every reading, including failures. A blank “Measured” column means the test has not been done.</p>' +
      '<h3>Calibration</h3>' + cal.map(function (x, i) { return '<h4 class="h6 mt-3">C' + (i + 1) + '. ' + esc(x[0]) + '</h4>' + x[1]; }).join('') +
      '<h3>Verification tests</h3>' + table(['#', 'Test', 'Method', 'Acceptance', 'Measured', 'Pass?'], tests.map(function (t, i) { return ['T' + (i + 1), esc(t[0]), esc(t[1]), esc(t[2]), '', '']; })) +
      '<p class="small text-secondary">Keep the filled-in table, raw logs and photos in the release package (section 22). Change the robot’s validation status only after a reviewer has checked them.</p>';
  }

  /* ---------------------------------------------------------------- 20 Operation and maintenance */
  function s20(c) {
    var maint = mods(c, 'maint'), order = ['Before each session', 'After each use', 'After each session', 'Weekly', 'Monthly', 'Storage > 1 month'];
    maint.sort(function (a, b) { return order.indexOf(a[0]) - order.indexOf(b[0]); });
    var faults = mods(c, 'faults'), seen = {};
    faults = faults.filter(function (f) { if (seen[f[0]]) return false; seen[f[0]] = 1; return true; });
    var spares = ['Main (' + c.fuseA + ' A) and logic (3 A) fuses, two of each'];
    c.bom.forEach(function (it) { var p = AR.parts[it.key]; if (['sensor', 'actuator'].indexOf(p.cat) !== -1 && p.basis) spares.push('1 × ' + p.name); });
    var before = ['Battery charged' + (c.supply === 'psu12' ? ' / supply on' : '') + '; no damage to cables, guards or wheels.'];
    if (c.hasEstop) before.push('E-stop test: press with a motor running; it must stop.');
    before.push('Area clear; people briefed; operator has line of sight and the e-stop within reach.');
    if (c.robot.hazards.indexOf('chemical') !== -1) before.push('Water only, unless calibration in section 19 has passed and the product label allows this use. PPE as the label requires.');
    if (c.robot.hazards.indexOf('animal') !== -1) before.push('Animals calm and not confined in the robot’s path; stockperson present.');
    return genNote(c) +
      '<h3>Operator checklist</h3><h4 class="h6">Before</h4><ul class="tight">' + before.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '<h4 class="h6">During</h4><ul class="tight"><li>Watch the robot, not the screen. Stop on any unexpected movement, noise or smell.</li><li>Watch the fault field in the log; act on faults as listed below.</li></ul>' +
      '<h4 class="h6">After</h4><ul class="tight"><li>Send S (or stop the run), switch off, remove the main fuse before touching tools.</li><li>Clean, charge, copy the data off.</li></ul>' +
      '<h3>Maintenance schedule</h3>' + table(['When', 'Task'], maint.map(function (m) { return [esc(m[0]), esc(m[1])]; })) +
      '<h3>Troubleshooting by fault code</h3>' + table(['Fault', 'Meaning', 'Action'], faults.map(function (f) { return ['<code>' + esc(f[0]) + '</code>', esc(f[1]), esc(f[2])]; }).concat([
        ['No telemetry', 'Controller not running or USB link down', 'Check USB cable and 5 V; look for the boot message; check the logic fuse.'],
        ['Main fuse blows', 'Short circuit or stalled motors', 'Find the cause before replacing it. Never fit a larger fuse than ' + c.fuseA + ' A.']])) +
      '<h3>Spares to keep</h3><ul class="tight">' + spares.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
      '<h3>Cleaning and storage</h3><ul class="tight"><li>Brush off soil; damp cloth only. Never pressure-wash the electronics box or motors.</li>' + (c.robot.hazards.indexOf('chemical') !== -1 || c.has('pump') ? '<li>Flush the liquid system with clean water after every session; dispose of rinse water as the product label requires.</li>' : '') +
      '<li>Store indoors, dry, 10–25 °C' + (c.supply !== 'psu12' ? ', battery at about 50–60 % charge and disconnected' : '') + '.</li></ul>';
  }

  /* ---------------------------------------------------------------- registration */
  AR.tutorials = AR.tutorials || {};
  AR.boms = AR.boms || {};
  var SECTIONS = { '06': s06, '07': s07, '09': s09, '10': s10, '11': s11, '12': s12, '13': s13, '18': s18, '19': s19, '20': s20 };
  Object.keys(AR.designs).forEach(function (slug) {
    if (AR.tutorials[slug] || !AR.robotBySlug(slug)) return;     // never overwrite a hand-written tutorial
    var c;
    try { c = AR.gen.build(slug); } catch (e) { if (window.console) console.error('generator', slug, e); return; }
    AR.boms[slug] = bomDoc(c);
    var sec = {};
    Object.keys(SECTIONS).forEach(function (k) { sec[k] = { status: 'draft', html: function () { return SECTIONS[k](AR.gen.build(slug)); } }; });
    var s14r = null, s15r = null;
    sec['14'] = { status: c.ctrl ? 'draft' : 'na', html: function () { return (s14r = s14r || s14(AR.gen.build(slug))).html; } };
    sec['15'] = { status: c.spec.sbc ? 'draft' : 'na', html: function () { return (s15r = s15r || s15(AR.gen.build(slug))).html; } };
    var D = AR.genDocs;                                          // sections 01–05, 08, 16, 17, 21, 22 (js/robot-docs.js)
    if (D) Object.keys(D.sections).forEach(function (k) {
      var na = (k === '16' || k === '17') && D.sections[k](c) === null;
      sec[k] = na ? { status: 'na', html: '<p><strong>Not applicable in revision ' + G.fwRev + '</strong> (proposed rationale, pending reviewer approval): ' + esc(D.naNote[k]) + '</p>' }
        : { status: 'draft', html: function () { return D.sections[k](AR.gen.build(slug)); } };
    });
    AR.tutorials[slug] = { revision: G.fwRev, updated: DATE, generated: true, sections: sec };
  });
})();
