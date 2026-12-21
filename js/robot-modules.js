/* AgroRobot Academy — functional module library for the robot generator (js/robot-generator.js).
   A module describes one function of a robot (drive, probe actuator, pump, rail …) completely:
   parts it needs, controller pins, firmware code fragments, telemetry fields, faults, electrical loads,
   calibration, tests, assembly steps and maintenance. The generator composes modules into a robot.

   Firmware fragments are C++ for the Arduino framework (PlatformIO, atmelavr). Names are prefixed with the
   module id (e.g. PRB, PMP) so several modules of one type can coexist. Every generated firmware is compiled
   with PlatformIO before release; the build record is in js/data-builds.js. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var M = {};

  function arr(n, f) { var a = []; for (var i = 0; i < n; i++) a.push(f(i)); return a; }
  function list(prefix, n) { return arr(n, function (i) { return 'PIN_' + prefix + '_' + (i + 1); }).join(', '); }
  function lc(s) { return s.toLowerCase(); }

  /* ---------------------------------------------------------------- e-stop (added to every robot with motors) */
  M.estop = function () {
    return {
      label: 'Emergency stop', parts: [['estop', 1, 'Physical e-stop: contact 1 cuts the relay coil, contact 2 is sensed by the controller'], ['relay', 1, 'Cuts actuator power when the e-stop is pressed']],
      io: [['ESTOP', 'in', 'E-stop 2nd NC contact to GND; open (HIGH) = STOP']],
      setup: '  pinMode(PIN_ESTOP, INPUT_PULLUP);\n',
      faults: [['estop', 'E-stop pressed or its sense wire is broken', 'Make the area safe, twist to release, find the cause, then send A to re-arm.'],
        ['estop_active', 'A (arm) was sent while the e-stop was pressed', 'Release the e-stop first.']],
      tests: [['E-stop cuts power', 'Press the e-stop while a motor turns (wheels off the ground)', 'Motor stops within 0.5 s; relay audibly drops; telemetry shows estop 1 and armed 0'],
        ['Broken sense wire', 'Unplug the e-stop sense connector', 'Same as pressing the e-stop (fault estop)']],
      sim: [['E-stop', 'Open the switch on the ESTOP pin while outputs are active', 'All outputs 0 within one loop; fault "estop"; armed 0']],
      asm: ['Mount the e-stop on top at the rear where it can be reached without leaning over moving parts. Wire contact 1 in series with the relay coil, contact 2 to the controller sense pin and GND.'],
      maint: [['Before each session', 'Press the e-stop with a motor running: it must stop. Never operate with a failed e-stop.']]
    };
  };

  /* ---------------------------------------------------------------- battery / supply voltage monitor */
  M.vbat = function (o) {
    var psu = !!o.psu;
    var name = psu ? 'VSUP' : 'VBAT', key = psu ? 'vsup' : 'vbat', min = psu ? '10.5f' : '11.6f';
    return {
      label: psu ? 'Supply voltage monitor' : 'Battery voltage monitor',
      io: [[name, 'ana', 'Divider 30 kΩ / 10 kΩ from the 12 V bus (÷4)']],
      consts: 'const float ' + name + '_PER_COUNT = (5.0f / 1023.0f) * 4.0f; // divider (30k+10k)/10k; CALIBRATE (section 19)\n' +
        'const float ' + name + '_MIN = ' + min + ';' + (psu ? '   // 12 V supply sagging or failing\n' : '   // LiFePO4 4S: stop well before the BMS cut-off\n'),
      globals: 'float ' + key + ' = 0;\n',
      update: '  ' + key + ' = analogRead(PIN_' + name + ') * ' + name + '_PER_COUNT;\n',
      stopConds: [[key + ' < ' + name + '_MIN', psu ? 'supply_low' : 'low_battery', false]],
      tele: ['  Serial.print(F(",\\"' + key + '\\":")); Serial.print(' + key + ', 2);\n'],
      fields: [key],
      faults: [[psu ? 'supply_low' : 'low_battery', psu ? 'Supply below 10.5 V' : 'Battery below 11.6 V under load', psu ? 'Check the mains supply and its fuse.' : 'Stop work and charge the battery (LiFePO4 charger only).']],
      calib: [['Voltage divider', '<p>Measure the bus with a multimeter and compare with telemetry <code>' + key + '</code>. Adjust <code>' + name + '_PER_COUNT</code> so they agree within ±0.05 V. Record both readings.</p>']],
      tests: [['Voltage reading', 'Compare telemetry ' + key + ' with a multimeter at three supply levels (bench supply)', 'Within ±0.1 V'],
        ['Low-voltage stop', 'Lower a bench supply below ' + (psu ? '10.5' : '11.6') + ' V', 'Outputs stop; fault ' + (psu ? 'supply_low' : 'low_battery')]],
      sim: [['Low voltage', 'Set the divider input to give ' + (psu ? '10.4' : '11.5') + ' V', 'Outputs stop; fault "' + (psu ? 'supply_low' : 'low_battery') + '"']],
      maint: psu ? [] : [['Weekly', 'Check the battery case for swelling or heat; check terminal tightness.'], ['Storage > 1 month', 'Store LiFePO4 at about 50–60 % charge, 10–25 °C; top up every 3 months.']]
    };
  };

  /* ---------------------------------------------------------------- skid-steer drive */
  M.drive = function (o, c) {
    var g2 = c.driver === 'g2_18v18';
    var io = [['L_PWM', 'pwm', 'Left motors PWM (driver channel 1)'], ['L_DIR', 'dig', 'Left motors direction'],
      ['R_PWM', 'pwm', 'Right motors PWM (driver channel 2)'], ['R_DIR', 'dig', 'Right motors direction']];
    if (g2) io.push(['DRV_EN', 'dig', 'G2 SLP pins (both channels): HIGH = driver awake']);
    return {
      label: 'Skid-steer drive (4 motors, 2 per driver channel)',
      io: io,
      globals: 'int16_t  cmdLeft = 0, cmdRight = 0;\n',
      funcs: 'void setSide(uint8_t pwmPin, uint8_t dirPin, int16_t v) {\n  v = constrain(v, -255, 255);\n  digitalWrite(dirPin, v >= 0 ? HIGH : LOW);\n  analogWrite(pwmPin, abs(v));\n}\n',
      setup: '  pinMode(PIN_L_PWM, OUTPUT); pinMode(PIN_L_DIR, OUTPUT);\n  pinMode(PIN_R_PWM, OUTPUT); pinMode(PIN_R_DIR, OUTPUT);\n' + (g2 ? '  pinMode(PIN_DRV_EN, OUTPUT);\n' : ''),
      stop: '  setSide(PIN_L_PWM, PIN_L_DIR, 0);\n  setSide(PIN_R_PWM, PIN_R_DIR, 0);\n  cmdLeft = cmdRight = 0;\n' + (g2 ? '  digitalWrite(PIN_DRV_EN, LOW);      // driver asleep (outputs off)\n' : ''),
      cmds: [{ op: 'D', args: '<left> <right>', doc: 'drive, -255..255 per side',
        code: '    long l, r;\n    if (!nextInt(&l) || !nextInt(&r)) { fault = "bad_args"; return; }\n    l = constrain(l, -255, 255); r = constrain(r, -255, 255);\n' +
          '    if ((l != 0 || r != 0) && workBusy()) { fault = "busy_work"; return; }  // interlock: finish work first\n__ONDRIVE__    cmdLeft = (int16_t)l; cmdRight = (int16_t)r;\n' }],
      apply: (g2 ? '    digitalWrite(PIN_DRV_EN, HIGH);\n' : '') + '    setSide(PIN_L_PWM, PIN_L_DIR, cmdLeft);\n    setSide(PIN_R_PWM, PIN_R_DIR, cmdRight);\n', applyPri: 50,
      tele: ['  Serial.print(F(",\\"l\\":")); Serial.print(cmdLeft);\n  Serial.print(F(",\\"r\\":")); Serial.print(cmdRight);\n'],
      fields: ['l', 'r'],
      faults: [['busy_work', 'D refused because a work function (probe, arm, auger …) is active', 'Finish or stop the work function, then drive.'],
        ['not_armed', 'A motion command arrived before A', 'Send A after checking the area.'], ['bad_args', 'Command arguments missing or out of range', 'Check the command format (section 14).'],
        ['unknown_cmd', 'Command letter not recognised', 'Check the command list in section 14.'], ['line_too_long', 'Serial line over 39 characters', 'The line is discarded; check the sender.']],
      calib: [['Motor direction', '<p>Wheels off the ground. Send <code>A</code>, then <code>D 80 80</code> with heartbeats. All four wheels must turn forward. If one side turns backwards, swap that side’s motor leads at the driver (not in software). If one motor of a pair opposes the other, swap that motor’s leads.</p>'],
        ['Speed vs PWM', '<p>On flat ground, time 5 m at PWM 80, 120, 160, 200. Plot speed against PWM; use it to choose the command for the target speed. Record the battery voltage with each run.</p>']],
      tests: [['Link-loss stop', 'Drive at PWM 100 (wheels up), stop sending heartbeats', 'Motors stop within 0.5 s (CMD_TIMEOUT_MS)'],
        ['Straight-line drift', 'Drive 10 m at the working PWM', 'Record lateral drift; acceptance set per robot (typ. < 0.5 m without guidance)'],
        ['Slope', 'Climb and turn on the design slope with full payload', 'Climbs and turns without stalling; motor case < 60 °C after 10 min']],
      sim: [['Heartbeat timeout', 'Send A, D 100 100, then stop sending', 'PWM pins fall to 0 about 500 ms after the last command'],
        ['Drive command', 'Send A, D 120 -120 with heartbeats', 'L_PWM duty ≈ 47 %, L_DIR HIGH; R_PWM ≈ 47 %, R_DIR LOW']],
      asm: ['Fit the motors in their brackets, wheels on hubs, Loctite (medium) on grub screws. Check every wheel spins freely by hand.',
        'Mount the motor driver near the motors, on the metal frame for cooling. Run motor wires in pairs, twisted, 16 AWG or heavier.'],
      maint: [['Weekly', 'Check wheel hubs and grub screws; check motor wires for chafing.'], ['Monthly', 'Clean mud from wheels and motor housings; inspect gearbox for play or noise.']]
    };
  };

  /* ---------------------------------------------------------------- wheel encoders */
  M.encoders = function (o, c) {
    var quad = o.quad !== false;
    var io = [['ENC_L_A', 'irq', 'Left encoder channel A (interrupt)']];
    if (quad) io.push(['ENC_L_B', 'in', 'Left encoder channel B']);
    io.push(['ENC_R_A', 'irq', 'Right encoder channel A (interrupt)']);
    if (quad) io.push(['ENC_R_B', 'in', 'Right encoder channel B']);
    return {
      label: quad ? 'Wheel encoders (quadrature, one per side)' : 'Wheel encoders (channel A only, one per side)',
      io: io,
      globals: 'volatile int32_t encL = 0, encR = 0;\n',
      funcs: (quad
        ? 'void isrEncL() { encL += digitalRead(PIN_ENC_L_B) ? 1 : -1; }\nvoid isrEncR() { encR += digitalRead(PIN_ENC_R_B) ? -1 : 1; }  // mirrored side\n'
        : 'void isrEncL() { encL += (cmdLeft >= 0) ? 1 : -1; }   // direction from the command (single channel)\nvoid isrEncR() { encR += (cmdRight >= 0) ? 1 : -1; }\n') +
        'int32_t readEnc(volatile int32_t* e) { noInterrupts(); int32_t v = *e; interrupts(); return v; }\n' +
        'int32_t encAvg() { return (readEnc(&encL) + readEnc(&encR)) / 2; }\n',
      setup: '  pinMode(PIN_ENC_L_A, INPUT_PULLUP); pinMode(PIN_ENC_R_A, INPUT_PULLUP);\n' + (quad ? '  pinMode(PIN_ENC_L_B, INPUT_PULLUP); pinMode(PIN_ENC_R_B, INPUT_PULLUP);\n' : '') +
        '  attachInterrupt(digitalPinToInterrupt(PIN_ENC_L_A), isrEncL, RISING);\n  attachInterrupt(digitalPinToInterrupt(PIN_ENC_R_A), isrEncR, RISING);\n',
      tele: ['  Serial.print(F(",\\"enc_l\\":")); Serial.print(readEnc(&encL));\n  Serial.print(F(",\\"enc_r\\":")); Serial.print(readEnc(&encR));\n'],
      fields: ['enc_l', 'enc_r'],
      calib: [['Counts per metre', '<p>Mark the floor, drive 5.00 m straight, read <code>enc_l</code> and <code>enc_r</code>. Counts per metre = counts ÷ 5. The predicted value is in section 07; a difference over 5 % usually means wheel slip or a different wheel diameter. Repeat 3 times and use the mean.</p>']],
      tests: [['Encoder sign', 'Drive forward (wheels up)', 'enc_l and enc_r both increase'], ['Odometry', 'Drive 10 m measured with a tape', 'Odometry error < 2 % on firm ground (record the surface)']],
      sim: [['Encoder count', 'Feed 1 kHz square waves to ENC_L_A' + (quad ? ' with ENC_L_B HIGH' : '') + ' for 1 s', 'enc_l increases by 1000 ± 1']],
      asm: ['Connect each encoder (one motor per side) with shielded or twisted cable, away from motor power wires. Encoder supply 5 V from the controller.'],
      maint: [['Monthly', 'Check encoder connectors are seated and cables are clipped away from wheels.']]
    };
  };

  /* ---------------------------------------------------------------- linear actuator on a BTS7960 */
  M.actuator = function (o) {
    var X = o.id, L = o.letter, x = lc(X), lim = o.interlock;
    return {
      label: o.label, letter: L,
      parts: [['linAct', 1, o.label], ['bts7960', 1, o.label + ' driver']],
      io: [[X + '_RPWM', 'pwm', o.label + ': extend PWM (BTS7960 RPWM)'], [X + '_LPWM', 'pwm', o.label + ': retract PWM (BTS7960 LPWM)'], [X + '_EN', 'dig', 'BTS7960 R_EN + L_EN']],
      consts: 'const uint32_t ' + X + '_MAX_MS = ' + (o.maxMs || 8000) + ';   // run limit per command (full stroke + margin; VERIFY)\nconst uint8_t  ' + X + '_PWM = 200;\n',
      globals: 'int8_t   dir' + X + ' = 0;\nuint32_t start' + X + ' = 0;\n',
      funcs: 'void set' + X + '(int8_t d) {\n  analogWrite(PIN_' + X + '_RPWM, d > 0 ? ' + X + '_PWM : 0);\n  analogWrite(PIN_' + X + '_LPWM, d < 0 ? ' + X + '_PWM : 0);\n}\n',
      setup: '  pinMode(PIN_' + X + '_RPWM, OUTPUT); pinMode(PIN_' + X + '_LPWM, OUTPUT); pinMode(PIN_' + X + '_EN, OUTPUT);\n  digitalWrite(PIN_' + X + '_EN, HIGH);   // half-bridges enabled; PWM inputs are 0\n',
      stop: '  set' + X + '(0); dir' + X + ' = 0;\n',
      cmds: [{ op: L, args: '<dir>', doc: o.label + ': 1 extend, -1 retract, 0 stop',
        code: '    long d;\n    if (!nextInt(&d) || d < -1 || d > 1) { fault = "bad_args"; return; }\n' +
          (lim ? '    if (d != 0 && driving()) { fault = "busy_drive"; return; }  // interlock: stop before working\n' : '') +
          '    if (d != 0 && d != dir' + X + ') start' + X + ' = millis();\n    dir' + X + ' = (int8_t)d;\n' }],
      timeouts: '  if (dir' + X + ' != 0 && now - start' + X + ' > ' + X + '_MAX_MS) { dir' + X + ' = 0; fault = "' + x + '_timeout"; }\n',
      apply: '    set' + X + '(dir' + X + ');\n', applyPri: 60,
      busy: lim ? 'dir' + X + ' != 0' : null,
      tele: ['  Serial.print(F(",\\"' + x + '\\":")); Serial.print(dir' + X + ');\n'], fields: [x],
      loads: [{ what: o.label, v: 12, i: 2.5, iPk: 2.5, mode: lim ? 'work' : 'conc' }],
      faults: [[x + '_timeout', o.label + ' ran longer than ' + X + '_MAX_MS', 'Check for a jam or a missing limit switch; the actuator has internal limits, so a timeout means it never reached one.']]
        .concat(lim ? [['busy_drive', 'Work command refused while driving', 'Stop (D 0 0) first.']] : []),
      calib: [[o.label + ' stroke time', '<p>Time a full extend and a full retract at the working PWM (no load and loaded). Set <code>' + X + '_MAX_MS</code> to the longer time + 30 %.</p>']],
      tests: [[o.label + ' run limit', 'Command ' + L + ' 1 and hold the actuator from moving (or disconnect it)', 'Stops after ' + X + '_MAX_MS; fault ' + x + '_timeout']]
        .concat(lim ? [['Interlock', 'Send D 80 80 then ' + L + ' 1', L + ' refused with busy_drive; and D refused while the ' + o.label + ' runs (busy_work)']] : []),
      sim: [[o.label + ' timeout', 'Send A, ' + L + ' 1 and keep heartbeats for ' + ((o.maxMs || 8000) / 1000 + 1) + ' s', X + '_RPWM duty 78 % then 0 after ' + X + '_MAX_MS; fault "' + x + '_timeout"']],
      asm: ['Mount the ' + o.label + ' with its clevis pins; check it reaches both ends without binding. Fuse its supply via the motor bus (after the relay).'],
      maint: [['Monthly', 'Clean and inspect the ' + o.label + ' rod and seals; check the mounting pins.']]
    };
  };

  /* ---------------------------------------------------------------- one-direction motor tool on a BTS7960, with guard switch */
  M.tool = function (o, c) {
    var X = o.id, L = o.letter, x = lc(X), lim = o.interlock, mp = AR.parts[o.motor];
    var iCont = mp ? Math.round((mp.i0 + (mp.iStall - mp.i0) * 0.25) * 10) / 10 : 1.5, iPk = mp ? mp.iStall : 5.5;
    return {
      label: o.label, letter: L,
      parts: [[o.motor, 1, o.label], ['bts7960', 1, o.label + ' driver'], ['limitSw', 1, o.label + ' guard switch']],
      io: [[X + '_PWM', 'pwm', o.label + ' PWM (BTS7960 RPWM; LPWM tied to GND)'], [X + '_EN', 'dig', 'BTS7960 R_EN + L_EN'], [X + '_GUARD', 'in', 'Guard switch NC to GND; open (HIGH) = guard removed']],
      globals: 'uint8_t  pwm' + X + ' = 0;\n',
      funcs: 'bool guardOpen' + X + '() { return digitalRead(PIN_' + X + '_GUARD) == HIGH; }\n',
      setup: '  pinMode(PIN_' + X + '_PWM, OUTPUT); pinMode(PIN_' + X + '_EN, OUTPUT); pinMode(PIN_' + X + '_GUARD, INPUT_PULLUP);\n  digitalWrite(PIN_' + X + '_EN, HIGH);\n',
      stop: '  analogWrite(PIN_' + X + '_PWM, 0); pwm' + X + ' = 0;\n',
      cmds: [{ op: L, args: '<pwm>', doc: o.label + ': 0 stop, 1..255 run',
        code: '    long p;\n    if (!nextInt(&p) || p < 0 || p > 255) { fault = "bad_args"; return; }\n' +
          '    if (p > 0 && guardOpen' + X + '()) { fault = "' + x + '_guard_open"; return; }\n' +
          (lim ? '    if (p > 0 && driving()) { fault = "busy_drive"; return; }\n' : '') + '    pwm' + X + ' = (uint8_t)p;\n' }],
      stopConds: [['pwm' + X + ' > 0 && guardOpen' + X + '()', x + '_guard_open', true]],
      apply: '    analogWrite(PIN_' + X + '_PWM, pwm' + X + ');\n', applyPri: 60,
      busy: lim ? 'pwm' + X + ' > 0' : null,
      tele: ['  Serial.print(F(",\\"' + x + '\\":")); Serial.print(pwm' + X + ');\n  Serial.print(F(",\\"' + x + '_guard\\":")); Serial.print(guardOpen' + X + '() ? 1 : 0);\n'], fields: [x, x + '_guard'],
      loads: [{ what: o.label + ' (' + (mp ? mp.pn : 'motor') + ')', v: 12, i: iCont, iPk: iPk, mode: lim ? 'work' : 'conc' }],
      faults: [[x + '_guard_open', 'Guard removed while the ' + o.label + ' ran (or a start was refused with the guard open)', 'Everything stops and disarms. Refit the guard; check nobody is near the tool; re-arm.']],
      calib: [[o.label + ' speed', '<p>Measure tool speed (tachometer or video) at PWM 100, 180, 255. Choose the lowest PWM that does the job; record current with a clamp meter (' + (mp ? 'stall ' + mp.iStall + ' A per the supplier page' : 'see datasheet') + ').</p>']],
      tests: [['Guard interlock', 'Run the ' + o.label + ' and open the guard', 'Stops immediately; armed 0; fault ' + x + '_guard_open'], ['Start with guard open', 'Open the guard, send ' + L + ' 120', 'Refused with ' + x + '_guard_open']],
      sim: [['Guard switch', 'Run ' + L + ' 150, then open ' + X + '_GUARD', 'PWM 0 in the same loop; armed 0; fault "' + x + '_guard_open"']],
      asm: ['Build the ' + o.label + ' guard so fingers cannot reach the moving part (mesh or solid cover). Mount the guard switch so it opens when the guard is lifted by more than a few millimetres.'],
      maint: [['Before each session', 'Check the ' + o.label + ' guard is fitted and its switch stops the tool.'], ['After each session', 'Power off, lock out (remove the main fuse), then clean the ' + o.label + '. Never clean it powered.']]
    };
  };

  /* ---------------------------------------------------------------- diaphragm pump on a BTS7960 (+ dosing, + over-pressure) */
  M.pump = function (o, c) {
    var X = o.id, L = o.letter, x = lc(X), lim = o.interlock, dose = c.has('flow') && c.opt('flow').dose;
    var press = c.has('pressure');
    var cmds = [{ op: L, args: '<pwm>', doc: o.label + ': 0 stop, 1..255 run (max ' + (o.maxMs / 1000) + ' s per command)',
      code: '    long p;\n    if (!nextInt(&p) || p < 0 || p > 255) { fault = "bad_args"; return; }\n' + (lim ? '    if (p > 0 && driving()) { fault = "busy_drive"; return; }\n' : '') +
        '    if (p > 0 && pwm' + X + ' == 0) start' + X + ' = millis();\n    pwm' + X + ' = (uint8_t)p;' + (dose ? ' dosing = false;' : '') + '\n' }];
    if (dose) cmds.push({ op: 'Q', args: '<pulses>', doc: 'dose: run the pump until the flow meter counts this many pulses',
      code: '    long n;\n    if (!nextInt(&n) || n < 1 || n > (long)DOSE_MAX_PULSES) { fault = "bad_args"; return; }\n' + (lim ? '    if (driving()) { fault = "busy_drive"; return; }\n' : '') +
        '    doseStart = flowCopy(); doseTarget = (uint32_t)n; dosing = true; doseStartMs = millis();\n    pwm' + X + ' = DOSE_PWM; start' + X + ' = millis();\n' });
    return {
      label: o.label, letter: L,
      parts: [['pumpDia', 1, o.label], ['bts7960', 1, o.label + ' driver']],
      io: [[X + '_PWM', 'pwm', o.label + ' PWM (BTS7960 RPWM; LPWM tied to GND)'], [X + '_EN', 'dig', 'BTS7960 R_EN + L_EN']],
      consts: 'const uint32_t ' + X + '_MAX_MS = ' + o.maxMs + ';   // longest run per command\n' +
        (dose ? 'const uint8_t  DOSE_PWM = 200;\nconst uint32_t DOSE_MAX_MS = 60000;     // no flow for this long = dry tank or blockage\nconst uint32_t DOSE_MAX_PULSES = 20000;\n' : ''),
      globals: 'uint8_t  pwm' + X + ' = 0;\nuint32_t start' + X + ' = 0;\n' + (dose ? 'bool     dosing = false;\nuint32_t doseStart = 0, doseTarget = 0, doseStartMs = 0;\n' : ''),
      setup: '  pinMode(PIN_' + X + '_PWM, OUTPUT); pinMode(PIN_' + X + '_EN, OUTPUT);\n  digitalWrite(PIN_' + X + '_EN, HIGH);\n',
      stop: '  analogWrite(PIN_' + X + '_PWM, 0); pwm' + X + ' = 0;' + (dose ? ' dosing = false;' : '') + '\n',
      cmds: cmds,
      timeouts: '  if (pwm' + X + ' > 0 && now - start' + X + ' > ' + X + '_MAX_MS) { pwm' + X + ' = 0;' + (dose ? ' dosing = false;' : '') + ' fault = "' + x + '_timeout"; }\n' +
        (dose ? '  if (dosing) {\n    if (flowCopy() - doseStart >= doseTarget) { dosing = false; pwm' + X + ' = 0; }\n    else if (now - doseStartMs > DOSE_MAX_MS) { dosing = false; pwm' + X + ' = 0; fault = "dose_timeout"; }\n  }\n' : '') +
        (press ? '  if (pwm' + X + ' > 0 && pressRaw > PRESS_MAX_RAW) { pwm' + X + ' = 0;' + (dose ? ' dosing = false;' : '') + ' fault = "over_pressure"; }\n' : ''),
      apply: '    analogWrite(PIN_' + X + '_PWM, pwm' + X + ');\n', applyPri: 60,
      busy: lim ? 'pwm' + X + ' > 0' : null,
      tele: ['  Serial.print(F(",\\"' + x + '\\":")); Serial.print(pwm' + X + ');\n' + (dose ? '  Serial.print(F(",\\"dosing\\":")); Serial.print(dosing ? 1 : 0);\n' : '')],
      fields: [x].concat(dose ? ['dosing'] : []),
      loads: [{ what: o.label, v: 12, i: 3.0, iPk: 5.0, mode: lim ? 'work' : 'conc' }],
      faults: [[x + '_timeout', 'Pump ran longer than ' + X + '_MAX_MS', 'Normal if a long run was intended; resend the command. Otherwise check the sender.']]
        .concat(dose ? [['dose_timeout', 'Dose not reached within 60 s', 'Tank empty, filter blocked, kinked hose or flow meter unplugged.']] : []),
      calib: [['Pump output', '<p>With clean water, run the pump at PWM 200 into a measuring jug for 30 s. Record litres per minute' + (press ? ' and the pressure reading' : '') + '. Repeat at PWM 150 and 255.</p>']],
      tests: [['Pump run limit', 'Send ' + L + ' 200 and keep heartbeats', 'Stops after ' + X + '_MAX_MS; fault ' + x + '_timeout']]
        .concat(dose ? [['Dose accuracy', 'Dose 1.00 L five times into a measuring cylinder (Q pulses for 1 L from the flow calibration)', 'Each dose within ±5 % (record all five)']] : []),
      sim: dose ? [['Dose stop', 'Send Q 100 and feed 100 pulses to the FLOW pin', 'Pump PWM 0 after the 100th pulse; dosing 0'], ['Dry tank', 'Send Q 100 with no pulses', 'Pump stops after 60 s; fault "dose_timeout"']] : [],
      asm: ['Mount the pump below the tank outlet (it primes better), with a strainer before it. Use hose clamps on every joint. Keep the pump and hoses away from the electronics box; drip loops on every cable.'],
      maint: [['After each session', 'Flush the pump and lines with clean water.'], ['Monthly', 'Clean the strainer; check hoses and clamps for leaks and cracks.']]
    };
  };

  /* ---------------------------------------------------------------- liquid flow meter (Hall effect pulses) */
  M.flow = function () {
    return {
      label: 'Liquid flow meter',
      parts: [['flow', 1, 'Flow meter (pulses)']],
      io: [['FLOW', 'irq', 'Flow meter pulse output (interrupt)']],
      globals: 'volatile uint32_t flowCount = 0;\n',
      funcs: 'void isrFlow() { flowCount++; }\nuint32_t flowCopy() { noInterrupts(); uint32_t c = flowCount; interrupts(); return c; }\n',
      setup: '  pinMode(PIN_FLOW, INPUT_PULLUP);\n  attachInterrupt(digitalPinToInterrupt(PIN_FLOW), isrFlow, FALLING);\n',
      tele: ['  Serial.print(F(",\\"flow\\":")); Serial.print(flowCopy());\n'], fields: ['flow'],
      calib: [['Flow meter K-factor', '<p>Fill a measuring container to exactly 2.00 L through the meter at working flow. K = pulse difference ÷ 2.00 (pulses per litre). Repeat three times; use the mean. The K-factor changes with flow rate, so calibrate at the flow you use.</p>']],
      tests: [['Flow count', 'Pass 2 L through the meter', 'Count matches K × 2 ± 3 %']],
      sim: [['Flow pulses', 'Feed 200 pulses', 'flow increases by 200']],
      asm: ['Fit the flow meter in the direction of its arrow, in a straight run of hose. Seal the cable entry.'],
      maint: [['Monthly', 'Check the flow meter for debris (it should spin freely).']]
    };
  };

  /* ---------------------------------------------------------------- pressure transducer 0.5–4.5 V, 0–100 psi */
  M.pressure = function () {
    return {
      label: 'Line pressure sensor',
      parts: [['pressure', 1, 'Line pressure (over-pressure stop)']],
      io: [['PRS_1', 'ana', 'Pressure transducer 0.5–4.5 V']],
      consts: 'const int16_t PRESS_MAX_RAW = 458;   // 3.0 bar (43.5 psi): 0.5 V + 4.0 V × 43.5/100 = 2.24 V → 458 counts. CALIBRATE\n',
      globals: 'int16_t  pressRaw = 0;\n',
      update: '  pressRaw = analogRead(PIN_PRS_1);\n',
      tele: ['  Serial.print(F(",\\"press_raw\\":")); Serial.print(pressRaw);\n'], fields: ['press_raw'],
      faults: [['over_pressure', 'Line pressure above 3.0 bar (PRESS_MAX_RAW)', 'Pump stopped. Check for a closed valve or blocked nozzle before restarting.']],
      calib: [['Pressure sensor', '<p>Fit a mechanical gauge next to the transducer. Record raw counts at 0, 1, 2 and 3 bar (water only). Fit a straight line; check <code>PRESS_MAX_RAW</code> is the count at your limit.</p>']],
      tests: [['Over-pressure stop', 'Close all valves and run the pump', 'Pump stops at ≈ 3 bar; fault over_pressure']],
      sim: [['Over-pressure', 'Run the pump and raise the PRS input above 2.24 V', 'Pump PWM 0; fault "over_pressure"']],
      asm: ['Fit the transducer after the pump on a tee with PTFE tape. Never exceed its rated pressure during tests.'],
      maint: [['Monthly', 'Compare the reading with a gauge at one pressure.']]
    };
  };

  /* ---------------------------------------------------------------- MOSFET outputs: valves (timed) or a lamp (latched) */
  M.outputs = function (o) {
    var X = o.id, L = o.letter, x = lc(X), n = o.n || 1, timed = o.kind === 'timed';
    var p = AR.parts[o.part];
    var io = arr(n, function (i) { return [X + '_' + (i + 1), 'dig', o.label + ' ' + (i + 1) + ' (MOSFET board gate)']; });
    var m = {
      label: o.label, letter: L,
      parts: [[o.part, n, o.label], ['mosfet', n, o.label + ' switching']],
      io: io,
      consts: 'const uint8_t ' + X + '_N = ' + n + ';\nconst uint8_t ' + X + '_PINS[' + X + '_N] = {' + list(X, n) + '};\n' + (timed ? 'const uint32_t ' + X + '_MAX_MS = ' + o.maxMs + ';\n' : ''),
      globals: 'bool     on' + X + '[' + X + '_N];\n' + (timed ? 'uint32_t start' + X + '[' + X + '_N], dur' + X + '[' + X + '_N];\n' : ''),
      setup: '  for (uint8_t i = 0; i < ' + X + '_N; i++) { pinMode(' + X + '_PINS[i], OUTPUT); on' + X + '[i] = false; }\n',
      stop: '  for (uint8_t i = 0; i < ' + X + '_N; i++) { on' + X + '[i] = false; digitalWrite(' + X + '_PINS[i], LOW); }\n',
      apply: '    for (uint8_t i = 0; i < ' + X + '_N; i++) digitalWrite(' + X + '_PINS[i], on' + X + '[i] ? HIGH : LOW);\n', applyPri: 60,
      loads: [{ what: n + ' × ' + p.name, v: 12, i: p.i * n, iPk: (p.iPk || p.i) * n, mode: 'conc' }],
      asm: ['Fit a flyback diode across each ' + (timed ? 'valve' : 'load') + ' coil if the MOSFET board has none. Mount the MOSFET board inside the enclosure; route ' + o.label + ' wires through cable glands.']
    };
    if (timed) {
      m.funcs = 'void open' + X + '(uint8_t i, uint32_t ms) { on' + X + '[i] = ms > 0; start' + X + '[i] = millis(); dur' + X + '[i] = ms; }\n';
      m.cmds = [{ op: L, args: '<i> <ms>', doc: o.label + ' i (0..' + (n - 1) + '): open for ms (0 closes; max ' + o.maxMs + ')',
        code: '    long i, ms;\n    if (!nextInt(&i) || !nextInt(&ms) || i < 0 || i >= ' + X + '_N || ms < 0 || ms > (long)' + X + '_MAX_MS) { fault = "bad_args"; return; }\n    open' + X + '((uint8_t)i, (uint32_t)ms);\n' }];
      m.timeouts = '  for (uint8_t i = 0; i < ' + X + '_N; i++) if (on' + X + '[i] && now - start' + X + '[i] >= dur' + X + '[i]) on' + X + '[i] = false;\n';
      m.tele = ['  { uint8_t mask = 0; for (uint8_t i = 0; i < ' + X + '_N; i++) if (on' + X + '[i]) mask |= (1 << i);\n    Serial.print(F(",\\"' + x + '\\":")); Serial.print(mask); }\n'];
      m.fields = [x];
      m.tests = [[o.label + ' time limit', 'Send ' + L + ' 0 ' + Math.min(o.maxMs, 2000), 'Opens, then closes after the time (±50 ms)'], [o.label + ' range check', 'Send ' + L + ' 0 ' + (o.maxMs + 1), 'Refused with bad_args']];
      m.sim = [[o.label + ' pulse', 'Send ' + L + ' 0 ' + Math.min(o.maxMs, 300), X + '_1 HIGH for ' + Math.min(o.maxMs, 300) + ' ms (±2 ms on the scope)']];
      m.maint = [['Monthly', 'Operate each ' + o.label + ' and check it closes fully (no drips).']];
      m.calib = o.part === 'valve' ? [['Valve response', '<p>Water only. Measure opening and closing delay at working pressure (video at 240 fps or a pressure trace). Use the delay to time spray pulses ahead of the target.</p>']] : [];
    } else {
      m.cmds = [{ op: L, args: '<0|1>', doc: o.label + ' off/on', code: '    long v;\n    if (!nextInt(&v) || v < 0 || v > 1) { fault = "bad_args"; return; }\n    on' + X + '[0] = v == 1;\n' }];
      m.tele = ['  Serial.print(F(",\\"' + x + '\\":")); Serial.print(on' + X + '[0] ? 1 : 0);\n'];
      m.fields = [x];
      m.tests = [[o.label, 'Send ' + L + ' 1 then ' + L + ' 0', 'Switches on and off; off after a link-loss stop']];
      m.sim = [];
      m.maint = [['Monthly', 'Clean the ' + o.label + ' lens or cover.']];
    }
    return m;
  };

  /* ---------------------------------------------------------------- hobby servos (arm, probe arm, diverter …) */
  M.servo = function (o) {
    var X = o.id, L = o.letter, x = lc(X), j = o.joints, n = j.length;
    var p = AR.parts[o.part || 'servoHT'];
    var col = function (k) { return j.map(function (q) { return q[k]; }).join(', '); };
    return {
      label: o.label, letter: L, servo: true, servoN: n, servoPart: o.part || 'servoHT',
      parts: [[o.part || 'servoHT', n, o.label + (n > 1 ? ' joints' : '')]],
      io: j.map(function (q, i) { return [X + '_' + (i + 1), 'dig', o.label + ': ' + q[0] + ' servo signal']; }),
      inc: ['#include <Servo.h>'], libs: ['arduino-libraries/Servo@1.3.0'],
      consts: 'const uint8_t ' + X + '_N = ' + n + ';\nconst uint8_t ' + X + '_PINS[' + X + '_N] = {' + list(X, n) + '};\n' +
        'const int16_t ' + X + '_MIN[' + X + '_N] = {' + col(1) + '};   // degrees; set from the mechanism (section 19)\n' +
        'const int16_t ' + X + '_MAX[' + X + '_N] = {' + col(2) + '};\nconst int16_t ' + X + '_HOME[' + X + '_N] = {' + col(3) + '};\n' +
        'const uint8_t ' + X + '_SLEW_DEG = 2;    // per 20 ms = 100 °/s maximum\n',
      globals: 'Servo    sv' + X + '[' + X + '_N];\nint16_t  pos' + X + '[' + X + '_N], tgt' + X + '[' + X + '_N];\nuint32_t slew' + X + 'Ms = 0;\n',
      funcs: 'bool atHome' + X + '() { for (uint8_t i = 0; i < ' + X + '_N; i++) if (pos' + X + '[i] != ' + X + '_HOME[i]) return false; return true; }\n',
      setup: '  for (uint8_t i = 0; i < ' + X + '_N; i++) { pos' + X + '[i] = tgt' + X + '[i] = ' + X + '_HOME[i]; sv' + X + '[i].attach(' + X + '_PINS[i]); sv' + X + '[i].write(' + X + '_HOME[i]); }\n',
      stop: '  for (uint8_t i = 0; i < ' + X + '_N; i++) tgt' + X + '[i] = pos' + X + '[i];   // freeze (servo power is cut by the e-stop relay)\n',
      cmds: [{ op: L, args: '<joint> <deg>', doc: o.label + (n > 1 ? ': joint 0..' + (n - 1) : ': joint 0 (single joint)') + ' to an angle inside its limits',
        code: '    long i, d;\n    if (!nextInt(&i) || !nextInt(&d) || i < 0 || i >= ' + X + '_N) { fault = "bad_args"; return; }\n' +
          '    if (d < ' + X + '_MIN[i] || d > ' + X + '_MAX[i]) { fault = "' + x + '_limit"; return; }\n' +
          (o.interlock ? '    if (driving()) { fault = "busy_drive"; return; }\n' : '') + '    tgt' + X + '[i] = (int16_t)d;\n' }],
      apply: '    if (now - slew' + X + 'Ms >= 20) {\n      slew' + X + 'Ms = now;\n      for (uint8_t i = 0; i < ' + X + '_N; i++) {\n' +
        '        int16_t e = tgt' + X + '[i] - pos' + X + '[i];\n        if (e != 0) { pos' + X + '[i] += constrain(e, -' + X + '_SLEW_DEG, ' + X + '_SLEW_DEG); sv' + X + '[i].write(pos' + X + '[i]); }\n      }\n    }\n', applyPri: 60,
      busy: o.interlock ? '!atHome' + X + '()' : null,
      tele: ['  Serial.print(F(",\\"' + x + '\\":["));\n  for (uint8_t i = 0; i < ' + X + '_N; i++) { if (i) Serial.print(\',\'); Serial.print(pos' + X + '[i]); }\n  Serial.print(\']\');\n'], fields: [x],
      loads: [{ what: n + ' × servo (' + p.name + ')', v: 5, i: p.i * n, iPk: p.iPk * n, mode: o.interlock ? 'work' : 'conc', servo: true }],
      faults: [[x + '_limit', 'Requested angle outside ' + X + '_MIN/MAX', 'Check the target; limits protect the mechanism.']].concat(o.interlock ? [['busy_drive', 'Work command refused while driving', 'Stop (D 0 0) first; the base cannot drive until the ' + o.label + ' is back at home.']] : []),
      calib: [[o.label + ' limits', '<p>With the servo horns off, power up (servos go to HOME). Fit horns at the home pose. Then move each joint 5° at a time to find the safe range without collisions; write it into <code>' + X + '_MIN/MAX</code>.</p>']],
      tests: [[o.label + ' limits', 'Command each joint to MIN−1 and MAX+1', 'Refused with ' + x + '_limit']].concat(o.interlock ? [['Arm/drive interlock', 'Move a joint away from home, then send D 80 80', 'D refused with busy_work until the joint is back at home']] : []),
      sim: [[o.label + ' slew', 'Send ' + L + ' 0 ' + j[0][2], 'Servo pulse width rises gradually (≈ 2° per 20 ms), not in one jump']],
      asm: ['Mount the ' + o.label + ' servos with the horns at the home pose. Power servos from their own 5 V regulator (not the controller’s 5 V pin); join grounds at one point.'],
      maint: [['Monthly', 'Check ' + o.label + ' linkages and screws; listen for gear noise; replace a servo that buzzes at rest.']]
    };
  };

  /* ---------------------------------------------------------------- stepper on an A4988 (seed meter, metering auger) */
  M.stepper = function (o, c) {
    var X = o.id, L = o.letter, x = lc(X), spacing = !!o.spacing && c.has('encoders'), rate = !!o.rate;
    var cmds = [{ op: L, args: '<steps>', doc: o.label + ': move this many steps (1..2000)',
      code: '    long n;\n    if (!nextInt(&n) || n < 1 || n > 2000) { fault = "bad_args"; return; }\n    stepsLeft' + X + ' += n;\n' }];
    if (rate) cmds.push({ op: 'R', args: '<steps/s>', doc: o.label + ': continuous rate 0..' + 1000 + ' steps/s (0 stops)',
      code: '    long s;\n    if (!nextInt(&s) || s < 0 || s > 1000) { fault = "bad_args"; return; }\n    rate' + X + ' = (uint16_t)s;\n' });
    if (spacing) cmds.push({ op: 'K', args: '<counts>', doc: 'drop one seed every this many encoder counts (0 stops)',
      code: '    long k;\n    if (!nextInt(&k) || k < 0 || k > 100000L) { fault = "bad_args"; return; }\n    spacing' + X + ' = k; nextDrop' + X + ' = encAvg() + k;\n' });
    return {
      label: o.label, letter: L,
      parts: [['stepper17', o.drivers || 1, o.label + ' stepper'], ['a4988', o.drivers || 1, o.label + ' driver']],
      io: [[X + '_STEP', 'dig', 'A4988 STEP' + (o.drivers > 1 ? ' (to both drivers)' : '')], [X + '_DIR', 'dig', 'A4988 DIR'], [X + '_EN', 'dig', 'A4988 ENABLE (LOW = on)']],
      consts: 'const uint16_t ' + X + '_STEP_US = 2000;    // 500 steps/s for index moves\nconst uint16_t ' + X + '_SEED_STEPS = ' + (o.seedSteps || 10) + ';   // full steps per seed cell (20-cell plate = 10). CALIBRATE\n',
      globals: 'int32_t  stepsLeft' + X + ' = 0;\nuint16_t rate' + X + ' = 0;\nuint32_t lastStep' + X + ' = 0, stepCount' + X + ' = 0;\n' + (spacing ? 'int32_t  spacing' + X + ' = 0, nextDrop' + X + ' = 0;\n' : ''),
      funcs: 'void service' + X + '() {\n  uint32_t us = micros();\n  uint32_t interval = rate' + X + ' ? 1000000UL / rate' + X + ' : ' + X + '_STEP_US;\n' +
        '  if ((stepsLeft' + X + ' > 0 || rate' + X + ' > 0) && us - lastStep' + X + ' >= interval) {\n    lastStep' + X + ' = us;\n' +
        '    digitalWrite(PIN_' + X + '_STEP, HIGH); delayMicroseconds(2); digitalWrite(PIN_' + X + '_STEP, LOW);\n    if (stepsLeft' + X + ' > 0) stepsLeft' + X + '--;\n    stepCount' + X + '++;\n  }\n}\n',
      setup: '  pinMode(PIN_' + X + '_STEP, OUTPUT); pinMode(PIN_' + X + '_DIR, OUTPUT); pinMode(PIN_' + X + '_EN, OUTPUT);\n  digitalWrite(PIN_' + X + '_DIR, HIGH);\n  digitalWrite(PIN_' + X + '_EN, HIGH);   // disabled until armed\n',
      stop: '  digitalWrite(PIN_' + X + '_EN, HIGH); stepsLeft' + X + ' = 0; rate' + X + ' = 0;' + (spacing ? ' spacing' + X + ' = 0;' : '') + '\n',
      cmds: cmds,
      apply: '    digitalWrite(PIN_' + X + '_EN, LOW);\n' + (spacing ? '    if (spacing' + X + ' > 0 && encAvg() >= nextDrop' + X + ') { stepsLeft' + X + ' += ' + X + '_SEED_STEPS; nextDrop' + X + ' += spacing' + X + '; }\n' : '') + '    service' + X + '();\n', applyPri: 60,
      tele: ['  Serial.print(F(",\\"' + x + '_steps\\":")); Serial.print(stepCount' + X + ');\n'], fields: [x + '_steps'],
      loads: [{ what: (o.drivers || 1) + ' × NEMA-17 stepper (driver current-limited)', v: 12, i: 0.7 * (o.drivers || 1), iPk: 0.7 * (o.drivers || 1), mode: 'conc' }],
      calib: [['A4988 current limit', '<p>Set the A4988 reference voltage for the motor’s 350 mA rating (Pololu gives VREF = I<sub>max</sub> × 8 × R<sub>cs</sub>; check the sense resistor on your board). Measure VREF with the driver powered and the motor unplugged.</p>'],
        [o.label + (rate ? ' (g per step)' : ' (one seed per cell)'), rate ? '<p>Inert material of similar density. Run 2000 steps into a tray five times, weigh each. g/step = mean mass ÷ 2000. The Pi converts the target kg/ha and ground speed into steps/s with this figure.</p>'
          : '<p>Run 100 seed cells (M ' + 100 * (o.seedSteps || 10) + ') over a tray. Count empty cells (misses) and doubles. Adjust the seed brush or plate until misses + doubles ≤ 5 %.</p>']],
      tests: [[o.label + ' steps', 'Send ' + L + ' 200', 'Exactly one revolution (mark the shaft)']].concat(spacing ? [['Seed spacing', 'K counts for 100 mm, drive 5 m over a flat board', 'Mean spacing within ±10 %; record misses and doubles']] : []),
      sim: [[o.label + ' step pulses', 'Send ' + L + ' 100', '100 pulses on ' + X + '_STEP at 2 ms intervals; EN LOW while armed']],
      asm: ['Set the A4988 current limit before connecting the motor. Mount the stepper so the ' + o.label + ' can be removed for cleaning. MS1–MS3 left unconnected = full step.'],
      maint: [['After each session', 'Empty and clean the ' + o.label + '; seed or fertiliser left inside absorbs moisture and jams.']]
    };
  };

  /* ---------------------------------------------------------------- belt-driven rail (gantry) with homing */
  M.rail = function (o, c) {
    var len = c.spec.rail.lenMm;
    return {
      label: 'Belt-driven rail carriage', letter: 'X',
      parts: [['rail', 1, 'Linear rail and carriage'], ['belt', 1, 'GT2 belt drive'], ['stepper17', 1, 'Rail stepper'], ['a4988', 1, 'Rail stepper driver'], ['limitSw', 2, 'Home and end limit switches']],
      io: [['RAIL_STEP', 'dig', 'A4988 STEP'], ['RAIL_DIR', 'dig', 'A4988 DIR (HIGH = away from home)'], ['RAIL_EN', 'dig', 'A4988 ENABLE (LOW = on)'],
        ['RAIL_HOME', 'in', 'Home limit switch NC to GND; open (HIGH) = at home'], ['RAIL_END', 'in', 'End limit switch NC to GND; open (HIGH) = at end']],
      consts: 'const float    RAIL_STEPS_PER_MM = 40.0f;   // 200 steps × 1/8 microstep ÷ (20 teeth × 2 mm GT2 pitch)\nconst int32_t  RAIL_LEN_MM = ' + len + ';\n' +
        'const uint16_t RAIL_STEP_US = 1250;         // 800 steps/s = 20 mm/s\nconst uint16_t RAIL_HOME_US = 2500;         // 10 mm/s while homing\n',
      globals: 'bool     homed = false, homing = false;\nint32_t  posSteps = 0, tgtSteps = 0;\nuint32_t lastRailUs = 0, homeSteps = 0;\n',
      funcs: 'bool homeHit() { return digitalRead(PIN_RAIL_HOME) == HIGH; }\nbool endHit() { return digitalRead(PIN_RAIL_END) == HIGH; }\n' +
        'void railStep(bool fwd) {\n  digitalWrite(PIN_RAIL_DIR, fwd ? HIGH : LOW);\n  delayMicroseconds(2);\n  digitalWrite(PIN_RAIL_STEP, HIGH); delayMicroseconds(2); digitalWrite(PIN_RAIL_STEP, LOW);\n}\n' +
        'bool railBusy() { return homing || (homed && posSteps != tgtSteps); }\n',
      setup: '  pinMode(PIN_RAIL_STEP, OUTPUT); pinMode(PIN_RAIL_DIR, OUTPUT); pinMode(PIN_RAIL_EN, OUTPUT);\n  pinMode(PIN_RAIL_HOME, INPUT_PULLUP); pinMode(PIN_RAIL_END, INPUT_PULLUP);\n  digitalWrite(PIN_RAIL_EN, HIGH);\n',
      stop: '  digitalWrite(PIN_RAIL_EN, HIGH); homing = false; homed = false;   // re-home after every disarm\n',
      cmds: [{ op: 'G', args: '', doc: 'home the carriage', code: '    homing = true; homed = false; homeSteps = 0;\n' },
        { op: 'X', args: '<mm>', doc: 'move carriage to position (0..' + len + ' mm), after homing',
          code: '    long mm;\n    if (!nextInt(&mm) || mm < 0 || mm > RAIL_LEN_MM) { fault = "bad_args"; return; }\n    if (!homed) { fault = "not_homed"; return; }\n    tgtSteps = (int32_t)(mm * RAIL_STEPS_PER_MM);\n' }],
      apply: '    digitalWrite(PIN_RAIL_EN, LOW);\n    {\n      uint32_t us = micros();\n      if (homing) {\n' +
        '        if (homeHit()) { homing = false; homed = true; posSteps = 0; tgtSteps = 0; }\n' +
        '        else if (homeSteps > (uint32_t)((RAIL_LEN_MM + 100) * RAIL_STEPS_PER_MM)) { homing = false; fault = "home_fail"; }\n' +
        '        else if (us - lastRailUs >= RAIL_HOME_US) { lastRailUs = us; railStep(false); homeSteps++; }\n' +
        '      } else if (homed && posSteps != tgtSteps) {\n        bool fwd = tgtSteps > posSteps;\n' +
        '        if (fwd && endHit()) { homed = false; tgtSteps = posSteps; fault = "end_limit"; }\n' +
        '        else if (!fwd && homeHit()) { if (posSteps > (int32_t)(2 * RAIL_STEPS_PER_MM)) fault = "rail_drift"; posSteps = 0; tgtSteps = 0; }\n' +
        '        else if (us - lastRailUs >= RAIL_STEP_US) { lastRailUs = us; railStep(fwd); posSteps += fwd ? 1 : -1; }\n      }\n    }\n', applyPri: 60,
      tele: ['  Serial.print(F(",\\"homed\\":")); Serial.print(homed ? 1 : 0);\n  Serial.print(F(",\\"x_mm\\":")); Serial.print((long)(posSteps / RAIL_STEPS_PER_MM));\n  Serial.print(F(",\\"rail_busy\\":")); Serial.print(railBusy() ? 1 : 0);\n'],
      fields: ['homed', 'x_mm', 'rail_busy'],
      loads: [{ what: 'Rail stepper (driver current-limited)', v: 12, i: 0.7, iPk: 0.7, mode: 'conc' }],
      faults: [['not_homed', 'X sent before homing (homing is lost at every disarm)', 'Send G and wait for homed 1.'], ['home_fail', 'Home switch not found within the rail length + 100 mm', 'Check the home switch wiring and that the belt is not slipping.'],
        ['end_limit', 'End switch reached while moving out', 'Carriage stopped; check RAIL_LEN_MM and steps/mm; re-home.'], ['rail_drift', 'Home switch reached more than 2 mm early', 'Missed steps: lower speed, check belt tension and A4988 current.']],
      calib: [['Steps per mm', '<p>Home, command X 1000, measure the actual travel with a steel rule. Steps/mm = 40 × 1000 ÷ measured mm. Set the A4988 to 1/8 microstep (MS1 and MS2 HIGH, MS3 LOW) to match the 40 steps/mm in the code.</p>']],
      tests: [['Homing', 'Arm, send G', 'Carriage moves to home, stops on the switch; homed 1'], ['End limit', 'Press the end switch by hand during a move out', 'Stops; fault end_limit; homed 0'],
        ['Repeatability', 'Move X 0 → X ' + Math.round(len / 2) + ' ten times; mark the position', 'Spread ≤ ±1 mm']],
      sim: [['Homing', 'Send G; open RAIL_HOME after 200 step pulses', 'Pulses stop; homed 1'], ['End limit', 'Move X ' + len + '; open RAIL_END early', 'Pulses stop; fault "end_limit"']],
      asm: ['Fix the rail level and straight (string line). Tension the GT2 belt until it deflects about 5 mm under a light finger press at mid-span. Mount the home switch so the carriage opens it before hitting any end stop.'],
      maint: [['Monthly', 'Check belt tension and wear; clean the rail; check the limit switches.']]
    };
  };

  /* ---------------------------------------------------------------- QTR-MD-08A line following (Mega analog pins) */
  M.line = function () {
    return {
      label: 'Line following (QTR-MD-08A)', letter: 'F',
      parts: [['qtr8', 1, 'Floor line sensor']],
      io: arr(8, function (i) { return ['LINE_' + (i + 1), 'ana', 'QTR sensor ' + (i + 1)]; }),
      consts: 'const uint8_t  LINE_PINS[8] = {' + list('LINE', 8) + '};\nconst int16_t  LINE_THRESH = 500;   // between floor and line readings. CALIBRATE\n' +
        'const int16_t  LINE_MAX_PWM = 150;\nconst float    LINE_KP = 0.04f;     // PWM per position unit. TUNE (swap the sign if it steers away)\nconst uint32_t LINE_LOST_MS = 300;\n',
      globals: 'bool     following = false;\nint16_t  followPwm = 0, linePos = -1;\nuint32_t lineSeenMs = 0;\n',
      funcs: 'int16_t readLine() {   // 0..7000, 3500 = centred, -1 = no line\n  int32_t sum = 0, wsum = 0;\n  for (uint8_t i = 0; i < 8; i++) {\n    int16_t v = analogRead(LINE_PINS[i]);\n' +
        '    if (v > LINE_THRESH) { sum += v; wsum += (int32_t)v * i * 1000L; }\n  }\n  return sum ? (int16_t)(wsum / sum) : -1;\n}\n',
      update: '  linePos = readLine();\n  if (linePos >= 0) lineSeenMs = now;\n',
      cmds: [{ op: 'F', args: '<pwm>', doc: 'follow the floor line at this base PWM (0 stops following)',
        code: '    long p;\n    if (!nextInt(&p) || p < 0 || p > LINE_MAX_PWM) { fault = "bad_args"; return; }\n    if (p == 0) { following = false; cmdLeft = cmdRight = 0; }\n    else { following = true; followPwm = (int16_t)p; lineSeenMs = millis(); }\n' }],
      onDrive: '    following = false;\n',
      stopConds: [['following && now - lineSeenMs > LINE_LOST_MS', 'line_lost', false]],
      apply: '    if (following && linePos >= 0) {\n      int16_t c = (int16_t)(LINE_KP * (linePos - 3500));\n      cmdLeft = constrain(followPwm + c, -255, 255);\n      cmdRight = constrain(followPwm - c, -255, 255);\n    }\n', applyPri: 40,
      stop: '  following = false;\n',
      tele: ['  Serial.print(F(",\\"line\\":")); Serial.print(linePos);\n  Serial.print(F(",\\"follow\\":")); Serial.print(following ? 1 : 0);\n'], fields: ['line', 'follow'],
      faults: [['line_lost', 'No line seen for 300 ms while following (end of line or lost)', 'Normal at the end of a route. Otherwise check floor tape, sensor height (3 mm) and LINE_THRESH.']],
      calib: [['Line sensor', '<p>Read raw values over the floor and over the line (temporary debug print or a multimeter on each output). Set <code>LINE_THRESH</code> midway. Mount the array 3 mm above the floor, centred.</p>']],
      tests: [['Line following', 'Follow a 10 m loop with two 90° bends at the working PWM', 'Stays on the line; max deviation recorded'], ['Line end', 'Follow to the end of the tape', 'Stops with line_lost within 300 ms']],
      sim: [['Line lost', 'F 100 with all sensor inputs at 0 V', 'Drive outputs fall to 0 after 300 ms; fault "line_lost"']],
      asm: ['Mount the QTR array at the front, 3 mm above the floor, square to the direction of travel. Use 19–25 mm black tape on a light floor.'],
      maint: [['Weekly', 'Wipe the sensor windows; repair worn floor tape.']]
    };
  };

  /* ---------------------------------------------------------------- HC-SR04 obstacle stop */
  M.sonar = function () {
    return {
      label: 'Ultrasonic obstacle stop (front)',
      parts: [['sonar', 1, 'Front obstacle sensor']],
      io: [['SON_TRIG', 'dig', 'HC-SR04 TRIG'], ['SON_ECHO', 'in', 'HC-SR04 ECHO (5 V)']],
      consts: 'const int16_t OBST_CM = 40;   // stop distance: ≥ stopping distance + margin (section 19)\n',
      globals: 'int16_t  distCm = -1;\nuint32_t lastPingMs = 0;\n',
      funcs: 'void ping() {\n  digitalWrite(PIN_SON_TRIG, LOW); delayMicroseconds(2);\n  digitalWrite(PIN_SON_TRIG, HIGH); delayMicroseconds(10);\n  digitalWrite(PIN_SON_TRIG, LOW);\n' +
        '  unsigned long us = pulseIn(PIN_SON_ECHO, HIGH, 25000UL);   // ~4 m maximum; 0 = no echo\n  distCm = us ? (int16_t)(us / 58UL) : -1;\n}\n',
      setup: '  pinMode(PIN_SON_TRIG, OUTPUT); pinMode(PIN_SON_ECHO, INPUT);\n',
      update: '  if (now - lastPingMs >= 100) { lastPingMs = now; ping(); }\n',
      stopConds: [['cmdLeft > 0 && cmdRight > 0 && distCm > 0 && distCm < OBST_CM', 'obstacle', false]],
      tele: ['  Serial.print(F(",\\"dist_cm\\":")); Serial.print(distCm);\n'], fields: ['dist_cm'],
      faults: [['obstacle', 'Something within OBST_CM ahead while driving forward', 'Wait for it to move; the robot may reverse or turn away. Never rely on the sonar for people safety: soft or angled objects can be missed.']],
      calib: [['Obstacle distance', '<p>Measure stopping distance from full speed (brake to D 0 0) five times. Set <code>OBST_CM</code> ≥ the longest stop + 20 cm. Check readings against a tape at 30, 60 and 100 cm.</p>']],
      tests: [['Obstacle stop', 'Drive slowly toward a 300 × 300 mm board', 'Stops before OBST_CM; fault obstacle'], ['Soft target', 'Repeat with a coat hung on a stand', 'Record result; sonar may miss soft targets, which is why bumpers and the e-stop remain']],
      sim: [['Obstacle', 'Drive forward; return a 1.5 ms echo (≈ 26 cm)', 'Drive outputs 0; fault "obstacle"']],
      asm: ['Mount the sonar at the front centre, 150–300 mm above ground, facing straight ahead, away from wheels that would echo.'],
      maint: [['Weekly', 'Clean the sonar faces.']]
    };
  };

  /* ---------------------------------------------------------------- bumper switches */
  M.bump = function (o) {
    var n = o.n || 2;
    return {
      label: 'Bumper switches',
      parts: [['bumpSw', n, 'Bumper switches']],
      io: arr(n, function (i) { return ['BMP_' + (i + 1), 'in', 'Bumper ' + (i + 1) + ' NC to GND; open (HIGH) = contact']; }),
      funcs: 'bool bumped() {\n  return ' + arr(n, function (i) { return 'digitalRead(PIN_BMP_' + (i + 1) + ') == HIGH'; }).join(' || ') + ';\n}\n',
      setup: arr(n, function (i) { return '  pinMode(PIN_BMP_' + (i + 1) + ', INPUT_PULLUP);\n'; }).join(''),
      stopConds: [['bumped()', 'bump', true]],
      tele: ['  Serial.print(F(",\\"bump\\":")); Serial.print(bumped() ? 1 : 0);\n'], fields: ['bump'],
      faults: [['bump', 'A bumper was pressed (or its wire is broken)', 'Stops and disarms. Clear the contact, check for damage, re-arm.']],
      tests: [['Bumper stop', 'Drive slowly into a foam block', 'Stops on contact; armed 0; fault bump'], ['Broken wire', 'Unplug a bumper connector', 'Same as contact']],
      sim: [['Bumper', 'Open BMP_1 while driving', 'Outputs 0; armed 0; fault "bump"']],
      asm: ['Fit a sprung bumper bar across the front (and rear if it reverses) that presses the switches before the frame touches anything.'],
      maint: [['Before each session', 'Press each bumper: the robot must stop.']]
    };
  };

  /* ---------------------------------------------------------------- analog sensors (moisture, pH, EC, ammonia) */
  var ANALOG = {
    moist: { part: 'moist', label: 'Capacitive soil moisture', key: 'moist', unit: 'raw ADC (higher = drier)' },
    ph: { part: 'phKit', label: 'pH probe', key: 'ph', unit: 'raw ADC (converted on the Pi)' },
    ec: { part: 'ecKit', label: 'EC probe', key: 'ec', unit: 'raw ADC (converted on the Pi)' },
    nh3: { part: 'nh3', label: 'MQ-137 ammonia (indicative)', key: 'nh3', unit: 'raw ADC (indicative only)' }
  };
  var ANALOG_CAL = {
    moist: '<p>For each sensor record raw counts in air (dry) and in water to the line (wet). Then calibrate in your soil: take readings at 3–5 moisture levels and gravimetric samples (oven-dry 105 °C, 24 h). Fit θ<sub>v</sub> ≈ a·raw + b. Report θ<sub>v</sub> only with the calibration ID.</p>',
    ph: '<p>Two-point calibration with pH 4.01 and 6.86 (or 7.00) buffers at 25 °C. Rinse with distilled water between buffers. slope = (pH₂ − pH₁)/(raw₂ − raw₁). Check with a third buffer (9.18): accept ±0.1 pH. Recalibrate before each session; store the probe in storage solution, never dry.</p>',
    ec: '<p>Calibrate with a 1413 µS/cm standard at 25 °C; check at 12.88 mS/cm if available. Apply temperature compensation on the Pi: EC25 = EC / (1 + 0.02 × (T − 25)) using the DS18B20 reading.</p>',
    nh3: '<p>MQ-series sensors need a long burn-in (the module datasheet states the preheat time) and drift with temperature and humidity. Use the reading as a relative indicator only. Compare with a calibrated handheld ammonia meter at the same spot and record both.</p>'
  };
  M.analog = function (o) {
    var k = ANALOG[o.kind], X = o.id, n = o.n || 1;
    var key = n > 1 ? k.key : k.key + '_raw';
    return {
      label: (n > 1 ? n + ' × ' : '') + k.label,
      parts: [[k.part, n, k.label]],
      io: arr(n, function (i) { return [X + '_' + (i + 1), 'ana', k.label + (n > 1 ? ' ' + (i + 1) : '')]; }),
      consts: 'const uint8_t ' + X + '_N = ' + n + ';\nconst uint8_t ' + X + '_PINS[' + X + '_N] = {' + list(X, n) + '};\n',
      tele: [n > 1 ? '  Serial.print(F(",\\"' + key + '\\":["));\n  for (uint8_t i = 0; i < ' + X + '_N; i++) { if (i) Serial.print(\',\'); Serial.print(analogRead(' + X + '_PINS[i])); }\n  Serial.print(\']\');\n'
        : '  Serial.print(F(",\\"' + key + '\\":")); Serial.print(analogRead(' + X + '_PINS[0]));\n'],
      fields: [key],
      calib: [[k.label, ANALOG_CAL[o.kind]]],
      tests: [[k.label + ' reading', 'Compare with a reference instrument at 3 points', o.kind === 'nh3' ? 'Record both; indicative only' : 'Within the tolerance of the calibration (record residuals)']],
      sim: [[k.label, 'Sweep the input 0–5 V', 'Raw value 0–1023 in telemetry']],
      asm: ['Mount the ' + k.label + ' sensor' + (n > 1 ? 's' : '') + ' with strain relief; seal the electronics end (conformal coat or heat-shrink).'],
      maint: o.kind === 'ph' ? [['After each use', 'Rinse the pH probe; store wet in storage solution.']] : [['Monthly', 'Clean the ' + k.label + ' sensor; check the cable.']]
    };
  };

  /* ---------------------------------------------------------------- DS18B20 temperature */
  M.ds18b20 = function () {
    return {
      label: 'DS18B20 temperature probe',
      parts: [['ds18b20', 1, 'Soil / liquid temperature']],
      io: [['ONEWIRE', 'dig', 'DS18B20 data, 4.7 kΩ pull-up to 5 V']],
      inc: ['#include <OneWire.h>', '#include <DallasTemperature.h>'], libs: ['paulstoffregen/OneWire@2.3.8', 'milesburton/DallasTemperature@3.11.0'],
      globals: 'OneWire oneWire(PIN_ONEWIRE);\nDallasTemperature tempBus(&oneWire);\nfloat    tempC = NAN;\nuint32_t tempReqMs = 0;\n',
      setup: '  tempBus.begin();\n  tempBus.setWaitForConversion(false);   // non-blocking\n  tempBus.requestTemperatures();\n  tempReqMs = millis();\n',
      update: '  if (now - tempReqMs >= 1000) {        // 12-bit conversion needs up to 750 ms\n    float t = tempBus.getTempCByIndex(0);\n    tempC = (t == DEVICE_DISCONNECTED_C) ? NAN : t;\n    tempBus.requestTemperatures();\n    tempReqMs = now;\n  }\n',
      tele: ['  Serial.print(F(",\\"temp_c\\":")); printFloatOrNull(tempC, 2);\n'], fields: ['temp_c'],
      calib: [['DS18B20', '<p>Check against a reference thermometer in an ice-water bath (0 °C) and at room temperature. The DS18B20 is specified ±0.5 °C from −10 to +85 °C.</p>']],
      tests: [['Temperature', 'Ice bath and room temperature', 'Within ±0.5 °C of the reference'], ['Disconnected probe', 'Unplug the probe', 'temp_c null (not a stale number)']],
      sim: [['DS18B20', 'Proteus DS18B20 model set to 21.5 °C', 'temp_c 21.50 after ≤ 2 s']],
      asm: ['Fit the 4.7 kΩ pull-up between data and 5 V at the controller end.'],
      maint: []
    };
  };

  /* ---------------------------------------------------------------- HX711 load cell */
  M.hx711 = function () {
    return {
      label: 'Load cell (HX711)',
      parts: [['hx711', 1, 'Load cell amplifier'], ['loadcell20', 1, 'Load cell (single point, 20 kg)']],
      io: [['HX_DT', 'in', 'HX711 DOUT'], ['HX_SCK', 'dig', 'HX711 SCK']],
      inc: ['#include <HX711.h>'], libs: ['bogde/HX711@0.7.5'],
      globals: 'HX711    scale;\nlong     loadRaw = 0;\nbool     loadOk = false;\nuint32_t loadMs = 0;\n',
      setup: '  scale.begin(PIN_HX_DT, PIN_HX_SCK);\n',
      update: '  if (scale.is_ready()) { loadRaw = scale.read(); loadOk = true; loadMs = now; }\n  else if (now - loadMs > 1000) loadOk = false;\n',
      tele: ['  Serial.print(F(",\\"load_raw\\":")); if (loadOk) Serial.print(loadRaw); else Serial.print(F("null"));\n'], fields: ['load_raw'],
      calib: [['Load cell', '<p>Empty: record raw (offset). Add known masses (e.g. 1, 5, 10 kg checked on a kitchen or shop scale). scale = (raw − offset) / kg. Check linearity; repeat after temperature changes. Conversion is done on the Pi.</p>']],
      tests: [['Load reading', 'Known masses 1, 5, 10 kg', 'Within ±2 % of reading after calibration'], ['Unplugged', 'Disconnect the HX711', 'load_raw null after 1 s']],
      sim: [['HX711', 'Not simulated (no model); test on the bench', '—']],
      asm: ['Mount the load cell between the platform and the frame so all load passes through it, with the arrow pointing in the load direction. Keep its cable away from motor wires.'],
      maint: [['Monthly', 'Check zero with the platform empty; re-tare if it drifted.']]
    };
  };

  /* ---------------------------------------------------------------- IR break-beam counter */
  M.beam = function () {
    return {
      label: 'Break-beam item detector',
      parts: [['beam', 1, 'Item detection on the conveyor']],
      io: [['BEAM', 'in', 'Break-beam receiver (open collector, pull-up)']],
      globals: 'uint32_t beamCount = 0, beamChangeMs = 0;\nbool     beamPrev = false;\n',
      funcs: 'bool beamBroken() { return digitalRead(PIN_BEAM) == LOW; }   // receiver pulls LOW when the beam is broken\n',
      setup: '  pinMode(PIN_BEAM, INPUT_PULLUP);\n',
      update: '  { bool b = beamBroken();\n    if (b != beamPrev && now - beamChangeMs > 20) { beamChangeMs = now; beamPrev = b; if (b) beamCount++; } }\n',
      tele: ['  Serial.print(F(",\\"beam\\":")); Serial.print(beamPrev ? 1 : 0);\n  Serial.print(F(",\\"items\\":")); Serial.print(beamCount);\n'], fields: ['beam', 'items'],
      tests: [['Item count', 'Pass 50 fruit at working conveyor speed', 'Count = 50 (record misses/doubles)']],
      sim: [['Beam count', 'Pull BEAM LOW 10 times for 100 ms', 'items increases by 10']],
      asm: ['Mount emitter and receiver either side of the belt at fruit mid-height, aligned; shield the receiver from sunlight.'],
      maint: [['Weekly', 'Wipe the beam lenses.']]
    };
  };

  /* ---------------------------------------------------------------- START push button (standalone robots) */
  M.start = function () {
    return {
      label: 'START push button',
      parts: [['startBtn', 1, 'Start / stop a run']],
      io: [['START', 'in', 'START button NO to GND (pressed = LOW)']],
      setup: '  pinMode(PIN_START, INPUT_PULLUP);\n',
      tests: [['Start/stop', 'Press START, then press again during the run', 'Run starts; second press stops and disarms']],
      asm: ['Mount the START button next to the e-stop, recessed so it cannot be pressed by accident.']
    };
  };

  /* ---------------------------------------------------------------- standalone apps */
  M.app_seeder = function (o, c) {
    var mot = c.motor, r = c.wheelR;
    var cpr = mot.encoderCpr / 4 * mot.ratio;                      // rising edges of channel A per wheel revolution
    var perM = cpr / (2 * Math.PI * r);
    var seed = Math.round(perM * 0.10), row = Math.round(perM * 10);
    return {
      label: 'Standalone row-seeding sequence',
      consts: 'const int16_t  RUN_PWM = 120;            // working speed; set from the speed-vs-PWM test\nconst int32_t  SEED_COUNTS = ' + seed + ';      // 100 mm spacing: ' + cpr + ' counts/rev ÷ (2π × ' + r + ' m) × 0.10 m\n' +
        'const int32_t  ROW_COUNTS = ' + row + ';      // 10 m row\nconst float    SEED_KP = 2.0f;           // PWM per count of left/right difference. TUNE\n',
      globals: 'bool     running = false, btnPrev = false;\nuint32_t btnMs = 0;\nint32_t  nextSeed = 0;\n',
      appRunning: 'running',
      update: '  { bool b = digitalRead(PIN_START) == LOW;\n    if (b && !btnPrev && now - btnMs > 50) {\n' +
        '      if (!running) {\n        if (estopActive() || vbat < VBAT_MIN) fault = "cannot_start";\n' +
        '        else { noInterrupts(); encL = 0; encR = 0; interrupts(); nextSeed = SEED_COUNTS; stepCountMTR = 0; armed = true; running = true; }\n' +
        '      } else { running = false; armed = false; }\n    }\n    if (b != btnPrev) { btnPrev = b; btnMs = now; } }\n',
      apply: '    if (running) {\n      int32_t l = readEnc(&encL), r = readEnc(&encR), avg = (l + r) / 2;\n' +
        '      if (avg >= ROW_COUNTS) { running = false; armed = false; cmdLeft = cmdRight = 0; }\n' +
        '      else {\n        int16_t c = (int16_t)constrain((l - r) * SEED_KP, -60, 60);\n        cmdLeft = RUN_PWM - c; cmdRight = RUN_PWM + c;\n' +
        '        if (avg >= nextSeed) { stepsLeftMTR += MTR_SEED_STEPS; nextSeed += SEED_COUNTS; }\n      }\n    }\n', applyPri: 30,
      stop: '  running = false;\n',
      tele: ['  Serial.print(F(",\\"running\\":")); Serial.print(running ? 1 : 0);\n'], fields: ['running'],
      faults: [['cannot_start', 'START pressed with the e-stop pressed or the battery low', 'Release the e-stop / charge the battery.']],
      calib: [['Seed spacing counts', '<p>Predicted: ' + Math.round(perM) + ' counts per metre (encoder ' + mot.encoderCpr + ' CPR, channel A rising edges only = ' + mot.encoderCpr / 4 + ' per motor revolution × ' + mot.ratio + ':1, wheel radius ' + r + ' m). Measure it (encoder calibration) and set <code>SEED_COUNTS</code> = counts/m × spacing in m, <code>ROW_COUNTS</code> = counts/m × row length.</p>']],
      tests: [['Row run', 'Press START on a 10 m test strip', 'Stops at 10 m ± 0.2 m; ' + 100 + ' seeds ± 5; spacing recorded'], ['Straightness', 'Measure lateral offset at the row end', '< 0.2 m (record)']],
      sim: [['Row end', 'Press START; feed ' + row + ' pulses to each encoder input', 'Drive stops and armed 0 at ROW_COUNTS; ' + Math.floor(row / seed) + ' metering moves']]
    };
  };

  M.app_drip = function () {
    return {
      label: 'Standalone zone irrigation controller', letter: 'M',
      consts: 'const int16_t  DRY_RAW[4] = {520, 520, 520, 520};   // open above this (drier). CALIBRATE per zone\n' +
        'const int16_t  WET_RAW[4] = {440, 440, 440, 440};   // close below this (hysteresis)\nconst uint32_t MIN_GAP_MS = 3600000UL;   // at least 1 h between waterings of one zone\n' +
        'const uint32_t NO_FLOW_MS = 20000;       // valve open but no flow for 20 s = blocked or supply off\nconst uint32_t MIN_FLOW_PULSES = 20;\nconst uint32_t LEAK_PULSES = 50;         // pulses per minute with every valve shut\n',
      globals: 'bool     autoMode = true;\nint8_t   activeZone = -1;\nuint32_t zoneStart = 0, zoneFlow0 = 0, lastEndZ[4];\nbool     wateredZ[4];\nuint32_t leakWinMs = 0, leakCnt0 = 0;\n',
      appRunning: 'autoMode',
      setupEnd: '  for (uint8_t z = 0; z < 4; z++) { wateredZ[z] = false; lastEndZ[z] = 0; }\n  armed = true;              // stationary controller: automatic mode at power-up\n',
      cmds: [{ op: 'M', args: '<0|1>', doc: 'mode: 1 automatic (default), 0 manual (V commands, heartbeat required)',
        code: '    long v;\n    if (!nextInt(&v) || v < 0 || v > 1) { fault = "bad_args"; return; }\n    autoMode = v == 1; activeZone = -1;\n' }],
      update: '  { bool anyOpen = false; for (uint8_t i = 0; i < VLV_N; i++) if (onVLV[i]) anyOpen = true;\n' +
        '    if (anyOpen) { leakWinMs = now; leakCnt0 = flowCopy(); }\n' +
        '    else if (now - leakWinMs >= 60000UL) { if (flowCopy() - leakCnt0 > LEAK_PULSES) fault = "leak"; leakWinMs = now; leakCnt0 = flowCopy(); } }\n',
      apply: '    if (autoMode) {\n      if (activeZone < 0) {\n        for (uint8_t z = 0; z < 4; z++) {\n' +
        '          if (analogRead(MST_PINS[z]) > DRY_RAW[z] && (!wateredZ[z] || now - lastEndZ[z] >= MIN_GAP_MS)) {\n' +
        '            activeZone = z; zoneStart = now; zoneFlow0 = flowCopy(); openVLV(z, VLV_MAX_MS); break;\n          }\n        }\n' +
        '      } else {\n        uint8_t z = (uint8_t)activeZone;\n        bool done = analogRead(MST_PINS[z]) < WET_RAW[z];\n' +
        '        if (!done && !onVLV[z]) { fault = "zone_timeout"; done = true; }\n' +
        '        if (!done && now - zoneStart > NO_FLOW_MS && flowCopy() - zoneFlow0 < MIN_FLOW_PULSES) { fault = "no_flow"; done = true; }\n' +
        '        if (done) { onVLV[z] = false; activeZone = -1; lastEndZ[z] = now; wateredZ[z] = true; }\n      }\n    }\n', applyPri: 30,
      stop: '  activeZone = -1;\n',
      tele: ['  Serial.print(F(",\\"auto\\":")); Serial.print(autoMode ? 1 : 0);\n  Serial.print(F(",\\"zone\\":")); Serial.print(activeZone);\n'], fields: ['auto', 'zone'],
      faults: [['zone_timeout', 'Zone still dry after VLV_MAX_MS (30 min)', 'Check the drip line for blockage, the sensor placement and the thresholds.'],
        ['no_flow', 'Valve open but < 20 pulses in 20 s', 'Supply off, filter blocked or valve failed.'], ['leak', 'Flow counted while every valve was shut', 'Find the leak upstream of the valves (or a valve not closing).']],
      calib: [['Zone thresholds', '<p>For each zone, log raw moisture for a few days of normal manual watering. Set DRY_RAW where you would water and WET_RAW about 60–100 counts lower (hysteresis stops the valve chattering).</p>']],
      tests: [['Automatic watering', 'Put one sensor in dry soil, others in wet', 'Only that zone opens; closes when the soil is wet'], ['No-flow fault', 'Close the supply tap, force a zone dry', 'Valve closes after 20 s; fault no_flow'],
        ['Leak detection', 'Open a bypass tap with all valves shut for 2 min', 'fault leak']],
      sim: [['Zone open/close', 'Set MST_1 above DRY_RAW, then below WET_RAW', 'VLV_1 HIGH, then LOW']]
    };
  };

  AR.robotModules = M;
})();
