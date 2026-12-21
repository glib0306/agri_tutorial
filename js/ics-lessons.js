/* AgroRobot Academy — ICS-RSS lesson renderer.
   Renders every module in AR.ics.courses as a lesson under the same nineteen-section authoring
   standard this site uses for its other academies. That standard is the site's own: ICS-RSS-SAD-001
   specifies a machine and contains no curriculum, no section list and no content rules, and
   AR.ics.standard.note says so on the page rather than only here.

   Every section is built from that module's own content. Where a module genuinely has nothing for a
   section — no parts list, no procedure — the section says so in a sentence instead of being
   padded. The architecture document is a baseline, not a workshop manual: most of its lessons are
   about why a thing is designed the way it is, and inventing a bill of materials for an argument
   would be inventing content.
   Exposes AR.icsLesson = { sections(module), icons, titles, archetypes, objectives, h }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.ics;
  if (!G || !G.courses) return;
  var esc = AR.esc || function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------------------------------------------------------------- small builders */
  function p(t) { return '<p>' + t + '</p>'; }
  function h(n, t) { return '<h' + n + '>' + esc(t) + '</h' + n + '>'; }
  function ul(items) {
    if (!items || !items.length) return '';
    return '<ul class="tight">' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }
  function ol(items) {
    if (!items || !items.length) return '';
    return '<ol class="tight">' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ol>';
  }
  function table(head, rows) {
    if (!rows || !rows.length) return '';
    return '<div class="table-wrap"><table class="table table-sm align-top">' +
      '<thead><tr>' + head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function box(kind, title, body) {
    return '<div class="' + kind + '">' + (title ? '<strong>' + esc(title) + '</strong> ' : '') + body + '</div>';
  }
  function none(text) { return '<p class="text-muted mb-0"><em>' + esc(text) + '</em></p>'; }
  function calcChip(id) {
    var c = AR.calc && AR.calc.get ? AR.calc.get(id) : null;
    var label = c ? (c.title || c.name || id) : id;
    return '<a class="chip" href="tools.html#calc-' + esc(id) + '"><i class="bi bi-calculator"></i> ' + esc(label) + '</a>';
  }
  function refChip(id) {
    var r = G.ref ? G.ref(id) : null;
    if (!r) return '';
    return '<a class="chip" href="cocoon.html?t=refs#ref-' + esc(id) + '"><i class="bi bi-journal-text"></i> ' + esc(r.a.split(',')[0] + ' ' + r.y) + '</a>';
  }
  function refItem(id) {
    var r = G.ref ? G.ref(id) : null;
    if (!r) return '';
    return '<li id="ref-' + esc(id) + '">' + esc(r.a) + ' (' + esc(r.y) + '). ' + esc(r.t) + '. <em>' + esc(r.j) + '</em>' +
      (r.v && r.v !== '—' ? ', ' + esc(r.v) : '') + (r.p && r.p !== '—' ? ', ' + esc(r.p) : '') +
      '. <span class="text-muted">' + esc(r.cls) + '. DOI ' + esc(r.doi) + ', metadata checked against Crossref on ' + esc(G.refChecked) + '.</span></li>';
  }
  function quiz(qs, idBase) {
    if (!qs || !qs.length) return '';
    return qs.map(function (q, i) {
      var name = idBase + '-q' + i;
      return '<div class="panel mb-2"><p class="mb-2"><strong>' + esc(q.q) + '</strong></p>' +
        '<ol type="a" class="tight">' + q.o.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol>' +
        '<details id="' + esc(name) + '"><summary>Answer</summary><div class="quiz-a">' +
        '<p class="mb-1"><strong>' + esc(String.fromCharCode(97 + q.a) + ') ' + q.o[q.a]) + '</strong></p>' +
        '<p class="mb-0">' + esc(q.why) + '</p></div></details></div>';
    }).join('');
  }

  /* ---------------------------------------------------------------- course archetypes.
     Each course belongs to a family, and the family supplies what is true of every lesson in it:
     the kind of reasoning it rests on, how a learner checks their own understanding, the faults
     that recur in that discipline, and the hazards that belong to the subject rather than to one
     procedure. The faults are the ones this machine's subsystems actually produce, not generic
     advice: a cocoon mis-sorted by a tracking error is a different failure from a cocoon
     mis-classified by a model, and they are diagnosed differently. */
  var ARCH = {
    system: {
      principle: 'This is a systems lesson. The machine is a decision machine with a robot attached: feeding, singulation, imaging and optics exist so that one defensible decision per cocoon can be made and recorded. Every rate, every buffer and every interface follows from that, and from the 0.75 s takt that 80 cocoons a minute implies.',
      validate: 'Trace one cocoon end to end on paper: where it is seen, where it is decided, where it is placed, and which record carries the result. A system you cannot trace for one unit you cannot debug for thousands.',
      faults: [['Throughput below the target with every subsystem apparently working', 'One stage exceeds the takt and the rest wait on it. The slowest stage sets the rate, and it is rarely the one being optimised', 'Time each stage separately against the 0.75 s takt and fix the one that does not fit'],
        ['The machine runs but the records do not add up', 'Cocoons enter or leave the tracked region without a record: a fall, a jam clearance, a manual removal', 'Reconcile input count, decision count and bin counts every shift; an unexplained difference is a tracking fault, not a rounding error'],
        ['A figure from the architecture quoted as a measurement', 'The document labels its throughput, dimensions and AI targets as proposed; the labels get lost when the numbers are copied', 'Keep the label with the number. An unlabelled proposed figure becomes a specification nobody agreed to']],
      hazards: ['Nothing in this course is a safety function. Reading an architecture does not make a machine safe, and no arrangement described here replaces a risk assessment by a competent person.']
    },
    structure: {
      principle: 'This is a mechanical lesson. A machine that inspects a 2 g object at 80 a minute is a machine whose frame must not move: deflection under a moving robot shows up directly as a measurement error and as a placement error, both of which look like software faults.',
      validate: 'Measure, do not assume. Put a dial indicator on the camera mount and move the robot through its cycle. Deflection you can see on an indicator is deflection the vision system is already paying for.',
      faults: [['Measurements drift with the robot cycle', 'The frame or the camera mount deflects as the robot accelerates; the camera is measuring its own movement', 'Stiffen the mount and decouple it from the robot frame, then repeat the indicator test'],
        ['Vibration that appears only at production rate', 'A resonance excited by the takt frequency or a harmonic of it', 'Change the stiffness or the mass rather than the speed; a machine detuned by slowing down is a machine that has lost its throughput'],
        ['Silk dust and fibre everywhere within a week', 'Open structure with horizontal surfaces in a dusty process', 'Design for cleaning: sloped surfaces, no horizontal ledges, and access to everything that will need wiping']],
      hazards: ['Frame assembly: lifting, pinch points, and parts that are stable only once bolted. The dimensional envelope in the architecture is preliminary and is not a structural design.',
        'Any guard or enclosure described here is described, not validated. Guarding validation is qualified work this academy does not do.']
    },
    mechanism: {
      principle: 'This is a mechanism lesson. Singulation — turning a heap into a stream of one object at a time — is the hardest mechanical problem in the machine, because it depends on the variability of a natural product rather than on a tolerance you can specify.',
      validate: 'Count. Run a known number of cocoons through and count singles, doubles and jams. A singulation mechanism without a counted success rate is an opinion about a mechanism.',
      faults: [['Doubles reaching the inspection station', 'The gap or the step is set for the average cocoon, and cocoons are not average', 'Set it for the smallest cocoon you will accept and reject the rest upstream, rather than passing doubles downstream for the vision system to catch'],
        ['Periodic jamming at one point', 'A geometry that arches: the opening is too small for two and too large for one', 'Change the geometry, not the vibration amplitude; vibration clears an arch, geometry prevents it'],
        ['Cocoon damage in the feeder', 'Drop height, pinch or a sharp transition', 'Reduce the drop, round the transitions, and inspect a sample for pierced or crushed shells after the feeder alone']],
      hazards: ['Vibratory feeders and moving hoppers have pinch points and stored energy. Lock out before clearing a jam: clearing a jam by hand while the drive is live is the commonest mechanism injury there is.']
    },
    motion: {
      principle: 'This is a motion lesson. On a moving belt, a cocoon is placed by position, not by time: the encoder is the clock. Anything timed in software drifts with belt speed, load and temperature, and drift puts cocoons in the wrong bin.',
      validate: 'Mark a known position, run the belt, and check that the machine reports the mark where it actually is. Repeat at two speeds: a position system that only works at one speed is a timer in disguise.',
      faults: [['Placement error that grows with belt speed', 'The latency chain is being treated as fixed when the distance it represents scales with speed', 'Express every latency as a distance at the current speed, and correct for it from the encoder'],
        ['Counts lost or gained near a servo drive', 'Single-ended encoder signalling, an unterminated line, or a screen earthed at both ends', 'Differential signalling, 120 Ω at the receiver, screen earthed at one end only'],
        ['Occasional large position jumps', 'A software counter missing edges; at 300 mm/s an edge arrives every 157 µs', 'Use the hardware pulse-counter unit; no polling loop can follow that rate']],
      hazards: ['Belt nips at every roller, and an entanglement at a nip is fast. Guard the nips and keep gloves and sleeves out of the zone.']
    },
    robotics: {
      principle: 'This is a robot lesson. A Delta parallel robot is fast because its motors are on the frame and only light arms move, and it is limited because its workspace is awkward, its stiffness varies across that workspace, and its accuracy depends on calibrated geometry rather than on encoder resolution.',
      validate: 'Command a square, measure the square. A robot that repeats to 0.05 mm and places 3 mm off is a robot with a geometry error, and only a measurement against a physical reference will show it.',
      faults: [['Repeatable but wrong placement', 'Geometry error: the arm lengths or platform dimensions in the controller are not the ones on the machine', 'Calibrate the kinematic parameters against measured points, not against the drawing'],
        ['Accuracy that varies across the workspace', 'Stiffness and the Jacobian both vary with pose. Near the workspace edge a small joint error becomes a large tool error', 'Keep the working region away from the edge, and verify accuracy at the corners rather than at the centre'],
        ['Arms that collide with the frame on a path that the endpoints allow', 'Reachability was checked only at the endpoints; the path between them left the permitted region', 'Validate the whole path, not the targets']],
      hazards: ['A Delta robot moves faster than a person can react and its workspace is not intuitive. Nobody is inside the envelope while power is on. The risk assessment, the performance level and the guard validation for such a cell are qualified work this academy names and does not do.']
    },
    kinematics: {
      principle: 'This is a mathematics lesson with a mechanical consequence. The inverse kinematics has a closed form per arm, and a point either has a solution or it does not. Code that returns a nearby angle instead of no solution is code that will eventually drive the machine into itself.',
      validate: 'Round trip. Take a point, solve for angles, solve back for the point, and look at the difference. The 64-bit reference implementation on this site worst-cases at 1.7 × 10⁻¹³ mm over the sampled workspace; a figure far larger than that is arithmetic, not geometry.',
      faults: [['A solution that exists mathematically but not mechanically', 'Reachability is not permission: the joint limits are a separate check from the discriminant', 'Check both, in that order, and say which one failed'],
        ['Round-trip error of millimetres', 'Single precision, or 32-bit double as on AVR', 'Do the kinematics in 64-bit arithmetic; the quoted error figure is a 64-bit figure and nothing on this site has measured a 32-bit one'],
        ['The reachable volume is smaller than expected', 'The cylinder common to every radius is smaller than the on-axis scan suggests: the upper limit dips near the centre and the lower limit rises with radius', 'Compute the usable cylinder with angular samples at each radius, not a single-direction scan']],
      hazards: ['A kinematics error reaches the physical machine directly. Test a new solver against a model and against limits in software before it commands a motor.']
    },
    pneumatics: {
      principle: 'This is a pneumatics lesson. A vacuum gripper holds by pressure difference over an area, and the only honest evidence that it is holding is a measured vacuum level that has settled. A commanded gripper is not a holding gripper.',
      validate: 'Measure the vacuum, not the valve state. Pick up, hold, log the level, and try it on the smallest and most irregular cocoon you will handle rather than on a flat test piece.',
      faults: [['Cocoons dropped in transit', 'The move started on the command rather than on the settled vacuum signal', 'Gate the move on the measured level and a settling time; this is the whole point of the verify-grip step'],
        ['A grip that works on some cocoons and not others', 'Surface irregularity and cup compliance: a rigid cup cannot seal on a textured shell', 'Use a compliant cup sized to the smallest cocoon, and accept a lower vacuum with a better seal over the reverse'],
        ['Cocoon deformation or shell damage', 'Vacuum level higher than the product needs, or a cup edge pressing into the shell', 'Set the level from the required holding force with a margin, not from the pump maximum']],
      hazards: ['Compressed air and vacuum: stored energy, and an ejector is loud enough to need hearing protection over a shift. Never test a vacuum cup against skin or an eye.']
    },
    vision: {
      principle: 'This is a machine vision lesson. The image is the measurement, and almost every vision problem is a lighting, optics or motion problem rather than an algorithm problem. Resolution, blur and depth of field are arithmetic you do before you buy a lens.',
      validate: 'Photograph a known target at the working distance and measure it in pixels. Millimetres per pixel is a number you check, not a number you assume, and it is the scale every downstream measurement inherits.',
      faults: [['Edges that look soft at production speed and sharp when stopped', 'Motion blur: travel during exposure divided by millimetres per pixel', 'Shorten the exposure and add light, or strobe; blur cannot be recovered by processing'],
        ['Results that change with the time of day', 'Ambient light reaching the scene', 'Enclose the station and rely on controlled illumination only'],
        ['Features in focus at the centre and not at the edge of the cocoon', 'Depth of field too shallow for the object depth', 'Stop down and add light, or accept the measurement only in the plane that is in focus']],
      hazards: ['High-intensity LED illumination, especially strobed, is a photobiological hazard at close range. Do not look into the source, and do not rely on the blink reflex with a strobe.']
    },
    optics: {
      principle: 'This is an optics and photometry lesson. Light through a material follows Beer–Lambert, and what a detector produces is a current proportional to power, which becomes a voltage only through an amplifier you must design. A ratio against a reference and a dark reading is a measurement; a raw brightness is not.',
      validate: 'Take three readings — dark, reference, sample — and form the ratio. If the reference is not comfortably above the dark reading, there is no measurement to report, and the honest return is no value rather than a number.',
      faults: [['Transmission readings that drift over an hour', 'Lamp output and detector temperature both drift. Without a reference channel the drift is indistinguishable from the sample', 'Measure a reference path in the same sequence and ratio against it'],
        ['An amplifier that rings or oscillates', 'Photodiode capacitance with a large feedback resistor, or stray capacitance across it', 'Compensate with a small feedback capacitor, keep the input node tiny, and guard it'],
        ['A reading that changes with humidity', 'Flux residue across a 1 MΩ feedback resistor: an unintended resistor in parallel with the intended one', 'Clean the board properly and keep the input node off the board surface where you can']],
      hazards: ['Transillumination means a bright source close to the product and close to the operator. Shield it, and treat any source you cannot look at comfortably as one you must not look at.',
        'Optical transmission alone is not proof of what is inside a cocoon. The architecture says so explicitly, and this academy does not quietly upgrade an indication into a diagnosis.']
    },
    ai: {
      principle: 'This is a machine learning lesson. A model learns the distribution it was trained on: its performance on your cocoons, your lighting and your camera is unknown until you measure it on your own held-out data. No figure on this site is a measured accuracy, because nothing here has been trained or tested.',
      validate: 'Hold out data the model never saw, and report per-class performance with a confidence interval. A single accuracy number over an unbalanced set hides exactly the failure that matters.',
      faults: [['Excellent validation scores and poor production behaviour', 'Leakage or distribution shift: the validation set shared cocoons, lighting or a session with training', 'Split by batch and by session, not by image, and re-measure'],
        ['Good overall accuracy, bad on the rare class', 'Class imbalance. The rare defect is the one worth catching and the one the loss function cares least about', 'Report per-class recall, and weight or resample so that the rare class is actually learned'],
        ['Confident wrong answers', 'A classifier that cannot say it does not know', 'Threshold on confidence and route low-confidence cocoons to review; a low-confidence PASS is the one failure mode a sorting machine must not have']],
      hazards: ['An unverified model used as if it were verified is the real hazard here. A classification is a decision about someone\'s product, and a false PASS is a claim about quality that the machine cannot support.']
    },
    decision: {
      principle: 'This is a decision lesson. Several sensors see the same cocoon and they will sometimes disagree. The rule that resolves the disagreement is the specification, and its order is part of it: a pierced cocoon is pierced regardless of how clean it looks.',
      validate: 'Write the decision as code and test the order with cases that conflict on purpose. A decision table nobody has tried to break is a decision table that has not been tested.',
      faults: [['A clean-looking cocoon passed when one channel said otherwise', 'The combination rule averaged evidence that should have vetoed', 'Separate vetoes from scores; some findings are not votes'],
        ['Decisions that change when nothing changed', 'A threshold sitting exactly where the data sits, so noise crosses it', 'Add hysteresis or a margin, and measure how close the population sits to each threshold'],
        ['An unknown cocoon recorded as acceptable', 'No reject path for low confidence or invalid data', 'Make REJECT and needs-review real outcomes with real destinations']],
      hazards: ['Grading decides what someone gets paid. A decision engine with no review path and no audit trail is a commercial hazard before it is a technical one.']
    },
    software: {
      principle: 'This is a software architecture lesson. Layers exist so that a change in one does not propagate: the model can be replaced without touching motion control, and the user interface cannot reach the machine except through an interface that refuses what it must refuse.',
      validate: 'Try to break the layering on purpose. If the interface layer can command an axis, the layering is decoration.',
      faults: [['A user interface that can move the machine directly', 'The API exposed motion because it was convenient', 'Safety-critical movement goes through the industrial controllers; the architecture states this and it is not negotiable'],
        ['A system that cannot be upgraded without stopping production', 'State held in the process rather than in the database', 'Keep the authoritative record outside the process that happens to be running'],
        ['Localhost security treated as no security', 'Offline is not the same as inaccessible: anyone at the console is on localhost', 'Authenticate and log at the API, even on one machine']],
      hazards: ['A control interface that can be reached by anyone standing at the console is a control interface anyone standing at the console can misuse.']
    },
    data: {
      principle: 'This is a data lesson. The record is the product of the machine as much as the sorted cocoons are: it is what a buyer, an auditor or an engineer reads afterwards. A record that can lose or mix up an identity is worse than no record, because it is believed.',
      validate: 'Query the record back. Count what went in, count what came out, and look for duplicates and orphans. The service on this site refuses a duplicate tracking identifier and logs the refusal, and the build record reports that refusal being exercised.',
      faults: [['Two cocoons with the same identifier', 'An identifier derived from position or time rather than issued once and owned', 'Make it unique in the schema so a duplicate is an error to report, never a row to replace'],
        ['Readings with no sample, or samples with no readings', 'Partial writes without a transaction', 'Write the sample and its readings together, and query for orphans as a routine check'],
        ['A number in the database with no units and no calibration version', 'The schema recorded the value and not the method', 'Store the raw value, the processed value, the unit, the calibration version and the quality flag']],
      hazards: ['A grading record is a commercial document. Losing it, or silently overwriting it, is a dispute waiting to happen.']
    },
    electrical: {
      principle: 'This is a controls lesson. Industrial controllers exist for determinism and for safety integrity: a general-purpose computer does not guarantee when it will act, and a safety function has to be guaranteed. The division of responsibility is the design, not an implementation detail.',
      validate: 'Ask what happens on a power loss, a network loss and a controller stop, for each output in turn. An output whose safe state you cannot name is an output that has not been designed.',
      faults: [['A machine that moves after a stop command', 'The stop was a software request on a non-deterministic path', 'Stop functions are wired and rated, not requested over a socket'],
        ['Outputs energised at boot', 'A load on a strapping pin, or an output defaulting high before the program runs', 'Define the de-energised state as the safe state and check it at power-up'],
        ['Intermittent faults that follow the motor starting', 'Shared grounds, unscreened signal runs beside motor cables, no isolation', 'Separate the field wiring from the logic, isolate the inputs, and keep the grounds apart']],
      hazards: ['Mains and three-phase work is for a licensed electrician. The cabinet design, the protective device coordination and the earthing arrangement for a machine like this are qualified work this academy names and does not attempt.']
    },
    network: {
      principle: 'This is a communications lesson. Protocols differ in determinism, not mainly in speed: a protocol with a bounded worst case can carry a control loop, and one without cannot, whatever its average throughput.',
      validate: 'Measure the worst case, not the average. Load the link, then measure the latency distribution and look at the tail. The tail is what breaks a cycle.',
      faults: [['A control loop that works until the network is busy', 'A protocol with no bounded delivery time carrying something that needs one', 'Move the loop onto a deterministic link, or move it into the controller'],
        ['Intermittent communication faults near drives', 'Electrical noise, or a topology that was never terminated properly', 'Terminate, screen, and route away from drive cables; this is wiring, not configuration'],
        ['Two devices that agree on the protocol and not on the meaning', 'Register maps and scaling documented by assumption', 'Write the register map down with units and test each value against a known physical input']],
      hazards: ['An offline machine is not an isolated machine. A maintenance laptop is a network connection, and it arrives from somewhere.']
    },
    safety: {
      principle: 'This is a safety lesson about what safety engineering is, not a substitute for it. Standards define a method — identify hazards, estimate risk, assign a required performance level, verify the implementation reaches it — and the method is carried out by competent people with the standards in hand.',
      validate: 'Check the chain, not the component: a stop button is not a safety function. The sensor, the logic, the output and the diagnostics together achieve a performance level, and every part of the chain has to be rated.',
      faults: [['A safety relay fitted and nothing determined', 'Hardware bought before the required performance level was assessed', 'Assess first; the assessment decides the hardware, not the other way round'],
        ['A guard that is defeated daily', 'The guard made a necessary task impossible, so the task defeated the guard', 'Design the access the job actually needs, with interlocking that suits it'],
        ['A safety function with no proof test', 'It was installed and never verified again', 'Schedule the proof test and record it; an unverified safety function is an assumption']],
      hazards: ['This academy does not determine a performance level, does not carry out a risk assessment and does not validate guarding. Those are the qualified activities the architecture names, and naming them here is the point: the standards are cited so you know which document to open, not so this site can appear to have complied with them.']
    },
    project: {
      principle: 'This is a build lesson. It rests on the courses before it, and it is judged not by whether it works on the bench but by whether it still works, and can still be inspected and explained, after a month in a dusty room.',
      validate: 'Commission it: verify every channel against a reference, run it empty, then run it loaded, and record what you found rather than what you expected. The build record for this academy reports exactly which checks were run and which could not be.',
      faults: [['Works on the bench, fails on the machine', 'Cable length, dust, vibration, noise from drives: the machine is a harsher place than the bench', 'Soak-test in place and audit the record before anything downstream depends on it'],
        ['A channel that cannot be identified after assembly', 'Device addresses were never recorded against physical positions', 'Record them on the bench; afterwards the only method is disturbing one and watching the log'],
        ['The record disagrees with what the machine did', 'Commanded values logged as measured ones', 'Log both, and name them differently; a setpoint is not a measurement']],
      hazards: ['During a build the mechanical, electrical and robot hazards are all live at once, and the guards are not finished. Plan the lockout, the access and the test sequence before the first part is fitted.',
        'Nothing in these projects has been built. No file here has been checked by an electrician, a structural engineer or a safety assessor.']
    }
  };
  function arch(course) { return ARCH[course.arch] || ARCH.system; }

  /* ---------------------------------------------------------------- the nineteen sections */
  var ICONS = ['bi-info-circle', 'bi-bullseye', 'bi-door-open', 'bi-rulers', 'bi-box-seam',
    'bi-diagram-3', 'bi-pencil-square', 'bi-list-ol', 'bi-calculator', 'bi-sliders',
    'bi-clipboard-check', 'bi-tools', 'bi-shield-exclamation', 'bi-hammer', 'bi-question-circle',
    'bi-card-text', 'bi-diagram-2', 'bi-journal-text', 'bi-clock-history'];
  var TITLES = ['Lesson information', 'Learning objectives', 'Introduction', 'Engineering principles',
    'Materials and equipment', 'Engineering design', 'Drawings and generated files', 'Step-by-step implementation',
    'Engineering calculations', 'Interactive example', 'Testing and validation', 'Troubleshooting',
    'Safety requirements', 'Practical exercise', 'Knowledge assessment', 'Summary', 'Related lessons',
    'References', 'Revision history'];

  function objectives(m, c) {
    var out = ['Explain ' + m.t.toLowerCase().replace(/\.$/, '') + ' and why the architecture specifies it that way.'];
    if (m.f) out.push('Work through the calculation “' + m.f.n + '” to produce a number, with its units, its assumptions and its limits stated.');
    if (m.test) out.push('Verify the result against a stated pass criterion rather than an impression.');
    if (m.safety) out.push('Identify the hazards of this work and the precautions that control them.');
    if (m.project) out.push('Apply this to ' + (G.project && G.project(m.project) ? G.project(m.project).name : m.project) + '.');
    if (m.calc && m.calc.length) out.push('Run the calculation with your own figures and say what changes when each input changes.');
    out.push('State what this lesson does not claim, and which figures would have to be measured on a real machine before they could be trusted.');
    return out;
  }

  /* The exercise a lesson gets when it has no `ex` of its own. It is derived from what the lesson
     actually contains — a formula, a calculator, a project, a decision rule — rather than invented,
     and a lesson with none of those gets no exercise and says so. */
  function exercise(m, c, proj) {
    if (m.f) {
      return 'Work the ' + m.f.n.toLowerCase() + ' through once with the figures in the worked example, then again with figures from a machine or a product you can actually measure — a different cocoon size, a different belt speed, a different working distance. Write down which input the result is most sensitive to. That sensitivity, not the result, is what you will need when something has to be changed on a real machine.';
    }
    if (m.calc && m.calc.length) {
      return 'Open the calculator linked below and move one input at a time across its permitted range, recording the output each time. Then say, in one sentence per input, which ones the design is sensitive to and which ones barely matter. A design whose sensitivities you cannot name is a design you cannot tune.';
    }
    if (proj) {
      return 'Read the generated files for ' + proj.name + ' and find where the subject of this lesson appears in them: a pin, a net, a channel, a line of the control core, or a row of the wiring table. Then write down one thing in those files that this lesson says should be checked before anything is built.';
    }
    return null;
  }

  function sections(m) {
    var c = G.course(m.course), a = arch(c), idx = c.modules.indexOf(m);
    var prev = idx > 0 ? c.modules[idx - 1] : null, next = idx < c.modules.length - 1 ? c.modules[idx + 1] : null;
    var proj = m.project && G.project ? G.project(m.project) : null;
    var S = [];

    /* 1 — lesson information */
    S.push(table(['Field', 'Value'], [
      ['Course', c.code + ' — ' + c.title],
      ['Module', String(m.n) + ' of ' + c.modules.length],
      ['Lesson ID', m.id],
      ['Title', m.t],
      ['Difficulty', c.level],
      ['Estimated learning time', (m.f ? '45–60 minutes' : '25–40 minutes') + ', longer with the exercise'],
      ['Prerequisites', prev ? prev.t + ' (' + prev.id + ')' : 'None beyond the course introduction'],
      ['Source document', G.doc.id + ' v' + G.doc.version + ', supplied ' + G.doc.supplied],
      ['Content version', '0.1.0, ' + G.doc.supplied],
      ['Last reviewed', 'Not independently reviewed. Written and self-checked for this edition; no technical, engineering, safety or editorial reviewer has signed it.']
    ]));

    /* 2 — learning objectives */
    S.push(p('After this lesson you should be able to:') + ul(objectives(m, c)));

    /* 3 — introduction */
    S.push(p(esc(m.x)));

    /* 4 — engineering principles */
    S.push((m.pts && m.pts.length ? p('The principles this lesson rests on:') + ul(m.pts) : '') +
      box('info', 'Course family:', esc(a.principle)));

    /* 5 — materials and equipment */
    S.push(proj
      ? p('This lesson has no parts list of its own. The materials and the instrumentation for the build it belongs to are listed on the project page: ' +
        '<a href="cocoon-projects.html?p=' + esc(proj.slug) + '#s-materials">' + esc(proj.name) + '</a>.')
      : none('This lesson explains why something is designed the way it is rather than how to build it, so it has no materials list. The architecture document is a baseline and contains no bill of materials for a lesson like this; inventing one would be inventing content.'));

    /* 6 — engineering design */
    S.push(proj
      ? p('The design consequence of this lesson is visible in <a href="cocoon-projects.html?p=' + esc(proj.slug) + '">' + esc(proj.name) + '</a>: ' +
        esc(proj.cap) + ', ' + esc(proj.kind.toLowerCase()) + ', ' + esc(String((proj.ch || []).length)) + ' measurement channels and ' + esc(String((proj.out || []).length)) + ' controlled outputs. ' +
        'The geometry, the materials, the channel list and the generated code there all come from the same record, so they cannot disagree with each other.') +
        table(['Dimension', 'Value', 'Why it is that value'], (proj.geom || []).slice(0, 5))
      : p('This lesson does not specify a structure of its own. What it constrains is the design of whatever is built around it: ' +
        esc(m.pts && m.pts.length ? m.pts[0] : m.t) +
        ' A design decision that ignores this is the kind that has to be undone later, usually after the frame is welded.'));

    /* 7 — drawings and generated files */
    S.push(proj
      ? p('Generated engineering files for the build this lesson belongs to:') +
        '<div class="chips">' +
        '<a class="chip" href="cocoon-projects.html?p=' + esc(proj.slug) + '&t=cad">FreeCAD macro</a>' +
        '<a class="chip" href="cocoon-projects.html?p=' + esc(proj.slug) + '&t=pcb">Netlist and wiring table</a>' +
        '<a class="chip" href="cocoon-projects.html?p=' + esc(proj.slug) + '&t=pcb#pins">Pin assignment</a>' +
        '<a class="chip" href="cocoon-projects.html?p=' + esc(proj.slug) + '&t=code">Control core and firmware</a>' +
        '</div>' +
        box('warning', 'Not a construction drawing.', 'Every generated file in this academy is a conceptual engineering file. None has been built, and each one states on its own page which tool has and has not opened it: no KiCad, no ngspice, no FreeCAD and no Xtensa compiler exists on the machine that generated them.')
      : none('No drawing belongs to this lesson. Where a lesson does carry one, it is labelled a conceptual engineering file and never an approved construction drawing.'));

    /* 8 — step-by-step implementation */
    S.push(proj
      ? p('The procedure for this work is the build sequence on the project page: ' +
        '<a href="cocoon-projects.html?p=' + esc(proj.slug) + '#s-steps">' + esc(proj.name) + '</a>, where every step carries its tool, its expected result and its warning.')
      : (m.test
        ? p('This lesson has no build procedure. What it does have is a verification procedure, in the testing section below: the steps that show whether the thing this lesson describes is actually doing what it claims.')
        : none('This lesson has no procedure to carry out. It is the understanding that the procedures in the other lessons depend on, and padding it with invented steps would make it look like a manual it is not.')));

    /* 9 — engineering calculations */
    if (m.f) {
      var f = m.f;
      S.push(h(4, f.n) +
        '<div class="code-box"><code>' + esc(f.e) + '</code></div>' +
        table(['Symbol', 'Meaning', 'Unit'], f.v) +
        h(4, 'Worked example') + ol(f.w) +
        box('note', 'Limits:', esc(f.lim)));
    } else {
      S.push(none('This lesson has no formula of its own. The site has ' + G.formulaCount() + ' worked formulas across this academy, and the lessons that use arithmetic carry it where it belongs rather than attaching an equation to every page.'));
    }

    /* 10 — interactive example */
    S.push(m.calc && m.calc.length
      ? p('Run the arithmetic of this lesson with your own numbers:') +
        '<div class="chips">' + m.calc.map(calcChip).join('') + '</div>' +
        p('Each calculator states its units, its assumptions and its validation rules, and each carries a reference case that the site test suite checks on every run.')
      : (proj ? p('The interactive part of this lesson is the generated code on the project page: the control core, the firmware and the recording service, all readable in the browser and all downloadable.')
        : none('No calculator belongs to this lesson. Where one does, it is linked here and runs offline in the browser with no network of any kind.')));

    /* 11 — testing and validation */
    S.push(m.test
      ? table(['What you are testing', 'How', 'Pass criterion'], m.test)
      : p(esc(a.validate)));

    /* 12 — troubleshooting */
    S.push(table(['Symptom', 'Likely cause', 'What to do'], (m.tr || []).concat(a.faults)));

    /* 13 — safety requirements */
    var haz = (m.safety ? [m.safety] : []).concat(a.hazards);
    S.push(box('warning', 'Hazards and precautions', ul(haz)) +
      (/robot|delta|gripper|pick|place/i.test(m.t)
        ? box('warning', 'Robot cell.', 'A Delta robot reaches its workspace faster than a person can withdraw. This academy does not carry out the risk assessment, does not determine the required performance level and does not validate the guarding for such a cell. Those are the qualified activities the architecture names, and they are named here so you know which document to open.')
        : '') +
      (/electric|wiring|cabinet|plc|motion controller|drive/i.test(m.t)
        ? box('warning', 'Electrical work.', 'This lesson describes what a compliant installation contains. A licensed electrician designs, installs and tests it, and the mains cabinet of a machine like this is not designed anywhere on this site.')
        : '') +
      (/light|illuminat|strobe|transillum|led/i.test(m.t)
        ? box('warning', 'Optical radiation.', 'High-intensity and strobed illumination is a photobiological hazard at close range. Do not look into a source you cannot look at comfortably, and do not rely on the blink reflex with a strobe.')
        : '') +
      (/standard|iso|iec|performance level|risk/i.test(m.t)
        ? box('warning', 'Standards.', 'The standards cited in this academy are cited by number and title so you know which document governs the work. No clause text is reproduced and no compliance is claimed: a standard is complied with by a competent person with the standard in hand, not by a website that cites it.')
        : ''));

    /* 14 — practical exercise */
    var ex = m.ex || exercise(m, c, proj);
    S.push(ex
      ? p(esc(ex)) + box('note', 'What to record:', 'Write down what you measured, where you measured it, with what instrument, and the date. An exercise with no record teaches half as much, and a figure with no method behind it is not a measurement.')
      : none('This lesson has no practical task. The exercises in this academy are placed where they can be done with equipment a learner actually has, and a cocoon sorting machine is not that equipment.'));

    /* 15 — knowledge assessment */
    S.push(m.q && m.q.length
      ? quiz(m.q, m.id) + box('note', 'About the question count:', 'The nineteen-section standard and any question target are this site\'s conventions, not the architecture document\'s: ICS-RSS-SAD-001 specifies a machine and contains no curriculum at all. This lesson has ' + m.q.length + ' questions and this academy has ' + G.quizCount() + ' across ' + G.moduleCount() + ' lessons. Where that falls short of the site\'s own convention, the acceptance page says so in numbers rather than filling the gap with generated questions.')
      : none('No question has been written for this lesson yet. This academy has ' + G.quizCount() + ' questions across ' + G.moduleCount() + ' lessons, and the gap is reported on the acceptance page rather than padded.'));

    /* 16 — summary */
    S.push((m.pts && m.pts.length
      ? p('What to take away:') + ul(m.pts.slice(0, 4))
      : p(esc(m.x.split('. ').slice(0, 2).join('. ') + '.'))) +
      box('note', 'Honest limit:', 'This lesson was written from ' + G.doc.id + ' v' + G.doc.version + ' and self-checked for this edition. It has not been reviewed by an independent engineering or safety reviewer, no part of the machine it describes has been built, and no performance figure anywhere in this academy has been measured.'));

    /* 17 — related lessons */
    var rel = [];
    if (prev) rel.push(['Prerequisite', prev.id, prev.t]);
    if (next) rel.push(['Next', next.id, next.t]);
    if (proj) rel.push(['Project', proj.id, proj.name]);
    (G.modules() || []).forEach(function (o) {
      if (o.id === m.id || rel.length > 7) return;
      var shareCalc = (m.calc || []).some(function (x) { return (o.calc || []).indexOf(x) !== -1; });
      var shareRef = (m.ref || []).some(function (x) { return (o.ref || []).indexOf(x) !== -1; });
      if ((shareCalc || shareRef) && o.course !== m.course) rel.push([shareCalc ? 'Shares a calculation' : 'Shares a source', o.id, o.t]);
    });
    S.push(rel.length
      ? '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Relation</th><th>Lesson</th><th>Title</th></tr></thead><tbody>' +
        rel.map(function (r) {
          return '<tr><td>' + esc(r[0]) + '</td><td><code>' + esc(r[1]) + '</code></td><td><a href="cocoon-lesson.html?m=' + esc(r[1]) + '">' + esc(r[2]) + '</a></td></tr>';
        }).join('') + '</tbody></table></div>'
      : none('This lesson stands on its own in this edition.'));

    /* 18 — references */
    S.push(m.ref && m.ref.length
      ? '<ol class="tight">' + m.ref.map(refItem).join('') + '</ol>' +
        box('note', 'About the sources:', 'This academy cites ' + G.refCount() + ' works, every one with its metadata checked against Crossref on ' + G.refChecked + '. The architecture document itself cites none, so these are sources found for this edition rather than sources it supplied. Citing more would mean citing work nobody here has read.')
      : none('This lesson cites no source, because it states no measured claim that needs one: it explains how something is arranged rather than what was measured. The ' + G.refCount() + ' references of this edition are listed on the academy references tab.'));

    /* 19 — revision history */
    S.push(table(['Version', 'Date', 'Reviewer', 'Changes'], [
      ['0.1.0', G.doc.supplied, 'None — not independently reviewed', 'First edition of this lesson, written from ' + G.doc.id + ' v' + G.doc.version + ' for module ' + m.id + '.']
    ]));

    return S.map(function (html, i) {
      return { id: 's' + ('0' + (i + 1)).slice(-2), n: i + 1, title: TITLES[i], icon: ICONS[i], html: html };
    });
  }

  AR.icsLesson = { sections: sections, icons: ICONS, titles: TITLES, archetypes: ARCH,
    objectives: objectives, exercise: exercise,
    h: { p: p, ul: ul, ol: ol, table: table, box: box, quiz: quiz, refItem: refItem, calcChip: calcChip, refChip: refChip, none: none } };
})();
