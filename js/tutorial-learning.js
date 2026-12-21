/* AgroRobot Academy — learning layer for every tutorial section (all robots, written or generated).
   Adds, around each section: a plain-language summary, key terms with definitions (AR.glossary),
   self-check questions with answers (using the robot's own design numbers when a generated design exists)
   and links to the Learn courses and Reference pages that teach the background.
   Exposes AR.tutorialLearning = { top(robot, key), bottom(robot, key), guide(robot) }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  function esc(s) { return AR.esc ? AR.esc(s) : String(s); }
  function sig(x, n) { return AR.gen && AR.gen.sig ? AR.gen.sig(x, n || 3) : String(Math.round(x * 100) / 100); }
  function ctx(robot) { try { return AR.gen && AR.designs && AR.designs[robot.slug] ? AR.gen.build(robot.slug) : null; } catch (e) { return null; } }

  /* ---------------------------------------------------------------- plain words */
  var PLAIN = {
    '01': ['What the robot is for, who it is for and where it will work. Above all, what it cannot do.', 'Every later decision (size, battery, safety) follows from this page. Read the limitations twice.'],
    '02': ['Machines that already do similar jobs, so you can learn from them instead of starting from nothing.', 'Engineers always study existing solutions first: it shows what works, what it costs and what problems are already solved.'],
    '03': ['What you will be able to do at the end, what you should know before you start, and which software versions to install.', 'If a prerequisite is new to you, take the linked course first. It will save you hours later.'],
    '04': ['The measurable targets the robot must meet, each with a test that proves it.', 'A requirement you cannot test is only a wish. This list is what section 19 checks.'],
    '05': ['The physics and science behind the robot: forces, torque, sensors, with real numbers.', 'These calculations explain why the parts in later sections were chosen. Try redoing one with a calculator.'],
    '06': ['A map of the whole system: which boards, sensors and motors there are, how they connect, and what happens when something fails.', 'Keep this diagram open while you read the electrical, wiring and software sections.'],
    '07': ['The frame, wheels and motors, and the calculation that checks the motors are strong enough.', 'If the robot gets heavier or the ground steeper, this check must be redone.'],
    '08': ['How the 3D models and drawings are organised, named and exported.', 'Good file names and parameters mean anyone can find, change and rebuild the parts later.'],
    '09': ['Where the power comes from, how much each part uses, and how fuses and wires keep it safe.', 'Most electrical fires start with an undersized wire or a missing fuse. This section sizes both.'],
    '10': ['Every part to buy, with price, source and date, and why it was chosen.', 'Prices change: check the date, and always confirm estimates with a supplier before ordering.'],
    '11': ['Exactly which wire goes to which pin, with colours, sizes and checks.', 'Wire with all fuses removed and tick off every row before the first power-on.'],
    '12': ['How the circuit board is drawn, laid out and sent to a manufacturer.', 'A breadboard is fine for learning; a PCB makes the robot reliable in the field.'],
    '13': ['Testing the electronics and firmware on a computer before building them.', 'Simulation catches logic mistakes cheaply. It cannot prove the real robot works.'],
    '14': ['The complete program for the Arduino: reading sensors, driving motors and stopping safely.', 'Notice the safety rules in the code: it starts disarmed and stops if messages stop.'],
    '15': ['The Raspberry Pi program that logs data, keeps the link alive and starts automatically.', 'The Pi does the record-keeping; the Arduino keeps control of safety.'],
    '16': ['How the robot uses images or simple rules to decide things, and how you measure whether that works.', 'A vision result is only as good as its test data. Nothing here may control safety.'],
    '17': ['How to describe the robot for ROS 2 so standard robotics tools and simulators can use it.', 'ROS 2 is optional for building the robot, but it is the common language of research robots.'],
    '18': ['Step-by-step building, and a careful first power-on.', 'Go slowly here. Most damage to new robots happens in the first minutes with power on.'],
    '19': ['Calibrating the sensors and measuring whether the robot meets its requirements.', 'Write down every result, including failures. An empty table means “not tested”.'],
    '20': ['How to use the robot day to day, look after it and fix common faults.', 'A short checklist before every session prevents most accidents and breakdowns.'],
    '21': ['What can hurt people, animals or the robot, and how the design reduces each risk.', 'Read this before you build, not after. Safety controls must be built and tested like any other feature.'],
    '22': ['The complete, versioned set of files for this revision, with checksums and known issues.', 'This is what you hand over so someone else can rebuild exactly the same robot.']
  };

  /* ---------------------------------------------------------------- key terms per section */
  var TERMS = {
    '01': ['r-concept', 'r-payload', 'r-ip-rating', 'r-hazard'],
    '02': ['r-concept', 'r-rtk', 'g-licence'],
    '03': ['r-pinned-version', 'g-platformio', 'r-venv', 'r-sbc'],
    '04': ['r-requirement', 'r-acceptance-test', 'r-payload', 'r-duty-cycle-op'],
    '05': ['g-force', 'g-torque', 'r-rolling-resistance', 'r-skid-steer', 'g-gear-ratio', 'g-stall-torque'],
    '06': ['r-sbc', 'g-microcontroller', 'r-heartbeat', 'r-telemetry', 'g-uart'],
    '07': ['r-gearmotor', 'g-stall-torque', 'r-skid-steer', 'r-centre-of-gravity', 'r-tolerance'],
    '08': ['r-parametric', 'r-step', 'r-revision', 'r-tolerance'],
    '09': ['r-power-budget', 'g-fuse', 'r-wire-gauge', 'r-lifepo4', 'g-bms', 'r-buck', 'r-relay'],
    '10': ['r-bom', 'r-pinned-version'],
    '11': ['r-pin-map', 'r-normally-closed', 'g-pull-up-resistor', 'r-wire-gauge', 'g-flyback-diode'],
    '12': ['r-schematic', 'r-pcb', 'r-footprint', 'r-gerber'],
    '13': ['r-simulation', 'g-pwm', 'r-heartbeat'],
    '14': ['r-firmware', 'r-armed', 'r-heartbeat', 'g-watchdog', 'g-millis', 'g-interrupt', 'g-state-machine'],
    '15': ['r-venv', 'r-systemd', 'g-csv', 'r-telemetry', 'g-baud-rate'],
    '16': ['r-dataset', 'r-precision-recall', 'r-data-leakage', 'r-segmentation', 'r-exg', 'r-otsu'],
    '17': ['r-ros2', 'r-topic', 'r-urdf', 'r-tf', 'r-odometry'],
    '18': ['g-multimeter', 'g-short-circuit', 'r-estop', 'r-armed'],
    '19': ['g-calibration', 'r-verification', 'r-acceptance-test', 'g-least-squares'],
    '20': ['r-lockout', 'r-lifepo4', 'r-encoder'],
    '21': ['r-hazard', 'r-risk', 'r-residual-risk', 'r-interlock', 'r-estop', 'r-ppe', 'r-lockout'],
    '22': ['r-release', 'r-revision', 'r-sha256', 'g-licence']
  };

  /* ---------------------------------------------------------------- background courses and reference pages */
  var C = { el: ['crs-electricity', 'Electricity Foundations'], ard: ['crs-arduino', 'Arduino Programming'], mech: ['crs-mechanical-basics', 'Mechanical Basics for Field Robots'],
    comm: ['crs-communication-protocols', 'Communication protocols'], math: ['crs-engineering-maths', 'Engineering Maths Essentials'], soil: ['crs-agri-water-soil', 'Soil Water and Irrigation Basics'], web: ['crs-web-basics', 'Web Basics'] };
  var MORE = {
    '01': [C.el, C.mech], '02': [], '03': [C.el, C.ard], '04': [C.math], '05': [C.mech, C.math], '06': [C.comm, C.ard], '07': [C.mech], '08': [C.mech], '09': [C.el], '10': [C.el],
    '11': [C.el], '12': [C.el], '13': [C.ard], '14': [C.ard, C.comm], '15': [C.comm], '16': [C.math], '17': [C.comm], '18': [C.el], '19': [C.math], '20': [C.el], '21': [C.el], '22': [C.web]
  };
  var REF = { '05': ['tools.html', 'Calculators'], '09': ['tools.html', 'Calculators (Ohm’s law, battery, power)'], '10': ['bom-calculator.html', 'BOM calculator'], '11': ['reference.html?tab=components', 'Component reference'],
    '14': ['practice.html', 'Code playground'], '19': ['tools.html#lab', 'Lab records'], '21': ['reference.html?tab=standards', 'Standards list'] };

  /* ---------------------------------------------------------------- self-check questions */
  // Each entry: function (robot, c) returning [question, answer HTML] or null when the data is missing.
  function Q(q, a) { return function () { return [q, a]; }; }
  var QUIZ = {
    '01': [function (r) { return ['In one sentence, what is this robot for?', esc(r.summary)]; },
      Q('What does “concept” status mean for the numbers on these pages?', 'They are design values or estimates. Nothing has been built or measured; a number becomes a result only when section 19 records a measurement.'),
      function (r, c) { return c && c.spec.drive ? ['What is the steepest slope this design is meant to handle?', c.spec.drive.slope + '°, at a working speed of ' + c.spec.drive.speed + ' m/s. Beyond that the drive check in section 07 no longer holds.'] : null; }],
    '02': [Q('Why look at existing machines before designing your own?', 'To learn what already works, what it costs, which problems are solved and which remain, and to avoid repeating known mistakes.'),
      Q('A product page says a robot weeds 5 ha a day. Can you put that in your report as a fact?', 'Only with a citation to that source and its date, and preferably as “the maker states”. Marketing figures are claims, not independent measurements.')],
    '03': [Q('Why are software versions written down exactly (for example pyserial==3.5)?', 'So the same code builds and behaves the same way later. A newer library version can change behaviour or break the build.'),
      Q('You have never used a multimeter. Where should you start?', 'With the Electricity Foundations course in Learn: measuring voltage and current safely comes before any wiring in this tutorial.')],
    '04': [Q('What makes “the robot should be safe” a poor requirement?', 'It cannot be tested. A good requirement is measurable, e.g. “all outputs stop within 0.5 s of losing the link”, and has an acceptance test.'),
      function (r, c) { return c && c.ctrl ? ['What must happen when the serial link to the controller is lost?', 'All outputs stop within 0.5 s of the last command or heartbeat (CMD_TIMEOUT_MS = 500 in the firmware). Section 19 tests it.'] : null; }],
    '05': [function (r, c) {
      if (!c || !c.drive) return null;
      var I = c.driveIn, D = c.drive;
      return ['Work it out: rolling resistance for this robot (m = ' + I.massKg + ' kg, C<sub>rr</sub> = ' + I.crr + ', slope ' + I.slopeDeg + '°, g = 9.81 m/s²).',
        'F<sub>rr</sub> = C<sub>rr</sub> × m × g × cos θ = ' + I.crr + ' × ' + I.massKg + ' × 9.81 × cos ' + I.slopeDeg + '° ≈ <strong>' + sig(D.Froll) + ' N</strong>.'];
    }, Q('Why does a skid-steer robot need more torque to turn than to drive straight?', 'When it turns, the wheels slide sideways over the ground. Friction against that sliding adds a large resisting moment (M<sub>r</sub> = μ<sub>t</sub>·W·L/4), which the motors must overcome.'),
      Q('What happens to the needed torque if the wheel diameter doubles, with everything else the same?', 'Wheel torque = force × radius, so it doubles. The robot also goes twice as fast at the same motor speed.')],
    '06': [function (r, c) { return c && c.ctrl && c.spec.sbc ? ['If the Raspberry Pi crashes while the motors are running, what happens?', 'The Pi stops sending heartbeats. The firmware on the ' + (c.ctrl === 'mega' ? 'Mega' : 'Uno') + ' stops all outputs 0.5 s after the last message. Safety never depends on the Pi.'] : null; },
      Q('Why are the motors and the logic boards on separate fused supply buses?', 'Motor current surges and stalls cause voltage dips and noise. Separating them keeps the controllers running, and lets each bus have a fuse sized for its own wires.')],
    '07': [function (r, c) { return c && c.motor ? ['Which motor was chosen, and what ratio?', esc(c.motor.name) + '. The design engine tried the listed motors and picked the first that passes every check in the table (continuous torque, peak torque, speed, fuse and BMS).'] : null; },
      Q('Why is continuous motor torque limited to a fraction of stall torque?', 'Near stall a DC motor draws very high current and overheats. Running well below stall keeps current, heating and gearbox stress in the safe range for long runs.')],
    '08': [Q('Which file format do you send to someone using different CAD software?', 'STEP (ISO 10303). It keeps exact solid geometry; native FCStd or SLDPRT files keep the full parametric history, so release both.'),
      Q('What is the benefit of a parameter sheet driving the model?', 'Change one value (e.g. wheelbase) and every dependent part updates, so the model stays consistent with the calculations.')],
    '09': [function (r, c) { return c && c.fuseA ? ['Why is the main fuse ' + c.fuseA + ' A?', 'The worst-case current is about ' + sig(c.needA) + ' A, so the fuse must be above that to avoid nuisance blowing. It must also be no larger than the battery BMS can supply continuously (' + c.bmsA + ' A) and what the ' + esc(c.gauge) + ' wire can carry.'] : null; },
      function (r, c) { return c && c.runtimeH ? ['Roughly how long will it run on a charge, and how is that estimated?', 'About ' + sig(c.runtimeH, 2) + ' h: usable battery capacity ÷ typical current (' + sig(c.avgA, 2) + ' A). It is an estimate; section 19 measures it.'] : null; },
      Q('Why must the fuse be at the battery terminal and not further along the wire?', 'A fuse protects only the wire after it. A short between the battery and a fuse placed further along would have no protection.')],
    '10': [Q('Why does each BOM line carry a price date and source?', 'Prices and stock change. The date and source let anyone check the price later and see whether it is still valid.'),
      Q('A line is marked “estimate”. What must you do before ordering?', 'Get a real quote for an exact part number from a supplier, and check it meets the same ratings.')],
    '11': [Q('Why are the e-stop and bumpers wired normally closed?', 'A broken wire then looks the same as a pressed switch, so the robot stops. A normally open switch with a broken wire would never signal: that fails dangerously.'),
      function (r, c) { return c && c.gauge ? ['Which wire gauge is used on the main power path, and why does it matter?', esc(c.gauge) + '. The wire must carry the full fuse current without overheating, otherwise the wire, not the fuse, becomes the weak point.'] : null; }],
    '12': [Q('What does a PCB manufacturer need from you?', 'Gerber files for each layer, a drill file, the board outline, and for assembly a BOM and placement (pick-and-place) file.'),
      Q('Why are motor-current tracks wider than signal tracks?', 'Track resistance heats the copper. Wider (or thicker) copper carries more current with a smaller temperature rise.')],
    '13': [Q('Name one thing simulation cannot tell you.', 'For example: real motor stall currents, contact bounce, electrical noise from motors, heat, or whether the robot can climb the slope.')],
    '14': [Q('Why does the firmware start disarmed?', 'After a reset or brown-out nobody may be ready for motion. An explicit arm command (A) after checking the area is required every time.'),
      function (r, c) { return c && c.ctrl && AR.gen.cmdDocs ? ['How many serial commands does this firmware accept, and which one keeps it alive?', AR.gen.cmdDocs(c).length + ' commands (see the list at the top of the source). H is the heartbeat, sent every 200 ms; without it outputs stop after 500 ms.'] : null; },
      Q('Why use millis() timing instead of delay()?', 'delay() blocks the whole program, so it cannot read sensors or check for stop conditions while waiting. millis() lets the loop keep running.')],
    '15': [Q('Why install the Python packages in a virtual environment?', 'So the project’s pinned versions do not conflict with packages the operating system uses, and the set can be recreated exactly.'),
      Q('What does Restart=on-failure in the systemd unit do?', 'If the logger exits with an error, systemd starts it again after RestartSec seconds, so logging recovers without a person.')],
    '16': [Q('Why split images into training and test sets by session, not at random?', 'Neighbouring frames from one session look almost the same. A random split puts near-copies in both sets (data leakage), so the model looks better than it really is.'),
      Q('A detector finds 90 weeds; 72 are real weeds, and 100 weeds were really there. What are precision and recall?', 'Precision = 72/90 = 0.80. Recall = 72/100 = 0.72.'),
      Q('May a vision result switch the sprayer or tool directly in this revision?', 'No. Results are written to CSV for a person to review. Safety and actuation never depend on vision here.')],
    '17': [Q('What is /cmd_vel?', 'The standard ROS 2 topic for velocity commands (geometry_msgs/Twist): linear.x in m/s and angular.z in rad/s.'),
      Q('Why does the bridge node not arm the robot by itself?', 'Arming must be a deliberate operator action after checking the area. A program that arms on start-up could move the robot unexpectedly.')],
    '18': [Q('Why use a current-limited bench supply for the first power-on?', 'If there is a short or a wiring mistake, the current limit stops large currents before parts or wires burn.'),
      Q('What should you check with a multimeter before connecting the boards?', 'That the 5 V regulator output is within 4.9–5.2 V, and that there is no short between supply and ground.')],
    '19': [Q('What is the difference between calibration and verification?', 'Calibration adjusts or records a sensor against known references. Verification then measures whether the whole system meets its requirements.'),
      Q('A test fails. Should you leave it out of the table?', 'No. Record the failure, fix the cause, and record the retest. Failures are evidence too.')],
    '20': [Q('Why not pressure-wash the robot?', 'High-pressure water forces past seals into the electronics box, connectors and motor bearings, even on IP65 parts.'),
      Q('How should a LiFePO4 battery be stored for a month or more?', 'Indoors, dry, at about 50–60 % charge, disconnected from the robot.')],
    '21': [Q('What is the difference between a hazard and a risk?', 'A hazard is a source of harm (a blade). Risk combines how likely harm is with how severe it would be. Controls reduce risk.'),
      Q('Why is the e-stop wired to cut motor power through hardware, not only through software?', 'Software can crash or have bugs. A hardware e-stop works even when the controller has failed.')],
    '22': [Q('What does a matching SHA-256 checksum prove?', 'That the file is exactly the same, byte for byte, as the one listed in the manifest. It says nothing about whether the file is correct.'),
      Q('Why never overwrite a previous release?', 'Robots already built from it must stay traceable: you need to know exactly which files they were made from.')]
  };

  function termsHtml(key) {
    var G = AR.glossary || {};
    var ids = (TERMS[key] || []).filter(function (id) { return G[id]; });
    if (!ids.length) return '';
    return '<details class="learn-box"><summary><i class="bi bi-journal-text"></i> Key terms in this section (' + ids.length + ')</summary><dl class="mb-0 mt-2">' +
      ids.map(function (id) {
        var ex = AR.explainerForTerm && AR.explainerForTerm(id);
        return '<dt>' + esc(G[id].term) + '</dt><dd>' + esc(G[id].definition) + (ex ? ' <a class="small" href="explainers.html#ex-' + ex.id + '"><i class="bi bi-easel"></i> See it illustrated</a>' : '') + '</dd>';
      }).join('') +
      '</dl><p class="small mb-0"><a href="reference.html?tab=glossary">Full glossary</a></p></details>';
  }
  function quizHtml(robot, key, c) {
    var qs = (QUIZ[key] || []).map(function (f) { try { return f(robot, c); } catch (e) { return null; } }).filter(Boolean);
    if (!qs.length) return '';
    return '<div class="learn-box"><div class="fw-semibold mb-2"><i class="bi bi-patch-question"></i> Check your understanding</div><p class="small text-secondary">Answer in your head or on paper first, then open the answer.</p>' +
      qs.map(function (q, i) { return '<details class="quiz"><summary><span class="me-1 fw-semibold">Q' + (i + 1) + '.</span> ' + q[0] + '</summary><div class="quiz-a">' + q[1] + '</div></details>'; }).join('') + '</div>';
  }
  function explainHtml(key, c) {
    if (!AR.explainersFor) return '';
    var list = AR.explainersFor(key, c);
    if (!list.length) return '';
    return '<div class="learn-box"><div class="fw-semibold mb-1"><i class="bi bi-easel"></i> Illustrated explainers</div><p class="small text-secondary mb-1">Diagrams of the ideas behind this section. Open one to see it' + (list.some(function (e) { return e.modes || e.slider; }) ? '; some are interactive' : '') + '.</p>' +
      list.map(function (e) { return '<details class="ex-wrap"><summary>' + esc(e.title) + '</summary>' + AR.explainerHtml(e, true) + '</details>'; }).join('') + '</div>';
  }
  function moreHtml(key, robot) {
    var list = (MORE[key] || []).slice();
    if (key === '01' && ['A', 'C'].indexOf(robot.dept) !== -1) list.push(C.soil);
    var links = list.map(function (k) { return '<a class="chip" href="learn.html?c=' + k[0] + '"><i class="bi bi-mortarboard"></i> ' + esc(k[1]) + '</a>'; });
    if (REF[key]) links.push('<a class="chip" href="' + REF[key][0] + '"><i class="bi bi-tools"></i> ' + esc(REF[key][1]) + '</a>');
    return links.length ? '<div class="learn-box"><div class="fw-semibold mb-2"><i class="bi bi-signpost-split"></i> Learn the background</div><div class="d-flex flex-wrap gap-2">' + links.join('') + '</div></div>' : '';
  }

  AR.tutorialLearning = {
    top: function (robot, key) {
      var p = PLAIN[key];
      return p ? '<div class="learn-plain"><div class="fw-semibold"><i class="bi bi-lightbulb"></i> In plain words</div><p class="mb-1">' + esc(p[0]) + '</p><p class="mb-0 small text-secondary">' + esc(p[1]) + '</p></div>' : '';
    },
    bottom: function (robot, key) {
      var c = ctx(robot);
      return '<section class="learn-layer no-print-break" aria-label="Learning support">' + termsHtml(key) + explainHtml(key, c) + quizHtml(robot, key, c) + moreHtml(key, robot) + '</section>';
    },
    guide: function (robot) {
      var st = AR.agri && (AR.agri.forDept(robot.dept));
      var farm = st ? '<div class="learn-plain"><div class="fw-semibold"><i class="bi bi-flower2"></i> Where this robot fits on the farm</div><p class="mb-0">Stage ' + st.n + ' of the farm cycle: <a href="agriculture.html?s=' + st.id + '">' + esc(st.title) + '</a>. Read that stage first for the farming science behind this robot: ' + esc(st.why) + '</p></div>' : '';
      return farm + '<div class="learn-guide"><div class="fw-semibold mb-2"><i class="bi bi-compass"></i> How to use this tutorial</div><div class="row g-3">' +
        [['bi-person', 'New to robotics', 'Read “In plain words” and the key terms in each section. Take the linked courses when something is new. Sections 01–06 and 21 give the big picture.'],
          ['bi-wrench-adjustable', 'Building it', 'Work through 07 → 20 in order. Do not skip 18 (first power-on) or 21 (safety). Record every result in 19.'],
          ['bi-clipboard-check', 'Reviewing it', 'Start with 04 (requirements), 19 (tests), 21 (risks) and 22 (release package and known issues).']]
          .map(function (x) { return '<div class="col-md-4"><div class="fw-semibold small"><i class="bi ' + x[0] + '"></i> ' + x[1] + '</div><div class="small text-secondary">' + x[2] + '</div></div>'; }).join('') +
        '</div><p class="small mb-0 mt-2">Each section ends with self-check questions. Answer them before you mark the section complete.</p></div>';
    },
    _data: { PLAIN: PLAIN, TERMS: TERMS, QUIZ: QUIZ, MORE: MORE }
  };
})();
