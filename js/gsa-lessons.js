/* AgroRobot Academy — GrainStorage Academy lesson renderer.
   Renders every module in AR.gsa.courses as a lesson under the 19-section authoring standard of the
   GSA specification §9. Each section is built from that module's own content: its explanation, key
   points, formula, materials, procedure, tests, troubleshooting, safety notes, exercise, calculators,
   references, linked project and quiz. Where a module genuinely has no content for a section — no
   procedure, no parts list — the section says so in a sentence instead of being padded, because §9
   asks for the structure and the content rules forbid inventing the content.
   Exposes AR.gsaLesson = { sections(module), icons, archetypes }. No DOM code beyond HTML strings. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.gsa;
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
    return '<a class="chip" href="grainstorage.html?t=refs#ref-' + esc(id) + '"><i class="bi bi-journal-text"></i> ' + esc(r.a.split(',')[0] + ' ' + r.y) + '</a>';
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
     the kind of principle it rests on, how a learner checks their own understanding, the faults that
     recur, and the hazards that come with the subject rather than with one procedure. */
  var ARCH = {
    science: {
      principle: 'This is a physical and biological lesson: respiration, water activity, heat and time. The numbers behave the same way in every store in the world, which is why they are worth learning before any particular structure is.',
      validate: 'Check it on your own grain: measure, write the number down with the date, and measure again later. A principle you have not seen in your own store is a principle you half believe.',
      faults: [['A measurement that contradicts the principle', 'Almost always the measurement: an uncalibrated meter, a sample from one spot, or a reading taken before the sample reached room temperature', 'Repeat with a calibrated instrument and five sample points before doubting the physics'],
        ['A number that looks right but is useless', 'It was measured in the wrong place: the top of a bin is not the bin', 'Sample by depth and by radius, and record where each sample came from']],
      hazards: ['Grain dust and mould spores when sampling: a P2 or N95 mask is the whole precaution, and it is cheap.']
    },
    structure: {
      principle: 'This is a structural lesson. Stored grain behaves partly like a liquid and partly like a solid: it pushes outward on walls, it arches over openings, and it transfers load to the wall by friction. Getting that wrong is not an inefficiency, it is a collapse.',
      validate: 'Measure the structure, calculate the load, and compare the calculation with what the structure is made of. If the two disagree, the structure is wrong, not the arithmetic.',
      faults: [['A bulging or ovalled wall', 'Lateral pressure above what the shell can carry, often because the grain is deeper than the design or the stiffeners were left out', 'Stop filling, empty it, and get a structural engineer to the site before it is refilled'],
        ['Grain bridging over the outlet', 'Fines, moisture, or a hopper angle shallower than the angle of repose', 'Clear from the top with a pole, never from below, and fix the hopper angle rather than living with it'],
        ['Rust from the inside', 'Bare steel at cuts and fasteners where the galvanizing was never restored', 'Restore the coating at every cut, and inspect from the hatch each season']],
      hazards: ['Grain engulfment: a person sinks in flowing grain faster than anyone can pull them out. Nobody enters a bin in this academy.',
        'Structural failure under load: every design here is a teaching design and needs a qualified engineer before it carries grain near people.']
    },
    storage: {
      principle: 'This is a containment lesson. What keeps grain is a barrier — to water, to air, to insects, to rodents — and the barrier is only as good as its worst joint, seal or gap.',
      validate: 'Test the barrier directly rather than assuming it: water on the seams, humidity inside against outside, a tracking patch for rodents, a gas reading for a seal.',
      faults: [['The inside tracks the outside hour by hour', 'The store is not sealed: a port, a gasket, a cable entry or a fold in the liner', 'Find it with a smoke pencil or a pressure test, and reseal rather than accepting it'],
        ['Condensation on the inside of a lid or wall', 'A cold surface above warm, moist grain', 'Shade the surface, insulate it, or cool the grain; wiping it up treats the symptom'],
        ['Rodent damage despite a guard', 'Something bridges the guard: a leaning plank, a stacked bag, a cable', 'Keep the clearance clear, which is a habit rather than a repair']],
      hazards: ['A sealed store develops a low-oxygen atmosphere. That is the design working, and it is also the thing that kills people who climb in.',
        'Manual handling: a 50 kg bag is a two-person lift, and a falling bag from a stack is a serious injury.']
    },
    process: {
      principle: 'This is a process lesson: air, water and energy moving through a bed of grain. The physics is psychrometric — what air can hold at a temperature, and what it gives up when it changes temperature — and the engineering is resistance, airflow and fan power.',
      validate: 'Measure the result rather than the intention: grain temperature and moisture before and after, run hours, and the energy per tonne. A fan that ran is not a bin that cooled.',
      faults: [['The fan runs and nothing cools', 'Airflow is lost: a plenum leak, a blinded floor, a peaked fill full of fines, or a fan fighting more static pressure than it was picked for', 'Measure the plenum pressure and the exhaust airflow before changing anything else'],
        ['The grain gets wetter', 'The control rule is comparing the wrong humidity: ambient relative humidity instead of the humidity that air will have at grain temperature', 'Convert the ambient reading to grain temperature and compare it with the grain equilibrium; this one error has ruined more grain than any other'],
        ['Uneven cooling across the bin', 'Uneven airflow: plenum, floor perimeter, or fines concentrated in the centre of a peaked fill', 'Compare two temperature strings at different radii and level the fill']],
      hazards: ['Grain dust is explosible, and a drying or aeration installation moves dust.',
        'Mains motor circuits: a fan needs a contactor, an overload, a disconnect and an earth, installed by a qualified electrician.',
        'Hot surfaces and burners where a dryer is involved.']
    },
    measurement: {
      principle: 'This is a measurement lesson. A number has a method, an uncertainty and a calibration behind it, and a number without those is not a measurement but an opinion with digits.',
      validate: 'Compare the instrument against a reference at two points, record the offsets with the date, and repeat the measurement enough times to see its spread.',
      faults: [['Two instruments disagree', 'At least one is uncalibrated, or they are measuring different things — surface moisture against whole-kernel moisture, for example', 'Check both against an oven reference and keep the record'],
        ['The reading drifts over the day', 'Temperature: almost every moisture and humidity sensor has a temperature coefficient', 'Record the temperature with every reading and apply the compensation'],
        ['A clean, stable, wrong number', 'A calibration curve for a different grain, or a probe in a spot that is not representative', 'Re-calibrate for your grain and sample at several depths']],
      hazards: ['Oven drying uses temperatures that burn, and sample grinders take fingers.',
        'Sampling dust: mask, and do it outdoors where you can.']
    },
    biology: {
      principle: 'This is a biology lesson. Insects, moulds and the grain itself are organisms with rates: they respond to moisture and temperature, they have life cycles with lengths, and they can be managed by changing the environment rather than by chemistry.',
      validate: 'Count. Sieve a sample, count live insects, and count again after the intervention. A method you cannot count is a method you cannot judge.',
      faults: [['The infestation comes back every season', 'The source is the store, not the grain: residues in corners, cracks and old bags', 'Clean the empty store properly — this is the single most effective pest control step and it costs nothing but time'],
        ['A musty smell with normal temperature', 'Mould at a moisture or a spot the temperature sensors have not reached yet', 'Sample by depth, check moisture, and treat the smell as the earlier warning it is'],
        ['Mortality lower than published trials', 'The seal leaked, or the grain was wetter than the trial grain, or the temperature was lower so the insects respired more slowly', 'Check the seal and the moisture before doubting the method']],
      hazards: ['Mycotoxins are not destroyed by cooking and are not visible in all cases. Suspect grain is tested, not guessed at, and not fed to animals on hope.',
        'Fumigants are regulated, lethal and not in this academy: a licensed operator applies them or nobody does.',
        'Mould spores: respiratory protection when handling spoiled grain.']
    },
    embedded: {
      principle: 'This is an embedded systems lesson. A sensor, a conversion, a pin, a sample interval and a missing-value path: the discipline is that every number the system reports can be traced back to something that was actually measured.',
      validate: 'Unplug the sensor. A system that keeps reporting a plausible number with the sensor disconnected is reporting fiction, and that is the first test to run and the easiest to fail.',
      faults: [['A channel reads a steady, plausible, wrong value', 'The code has a default where it should have a missing value, or the sensor is powered but not answering', 'Trace the path from pin to printed value and make the missing case explicit'],
        ['Intermittent 1-Wire failures', 'Bus length, device count or a marginal pull-up: the bus works until it does not', 'Shorten the run, split the bus, and simulate the rise time before burying the cable'],
        ['Noise on an analog channel when the fan starts', 'The sensor cable runs parallel to the motor cable, or the shield is earthed at both ends', 'Separate the runs, cross at right angles, and earth the shield at one end only'],
        ['The node stops and nobody notices', 'No heartbeat and no alarm on silence', 'Make silence itself an alarm condition']],
      hazards: ['Extra-low voltage on the bench, mains on the other side of the relay: that boundary is the safety-critical part, and the mains side belongs to a qualified electrician.',
        'An output that can start a fan can start it while your hand is in the duct. Lock out before working.']
    },
    electrical: {
      principle: 'This is an electrical installation lesson. Voltage drop, protection, earthing, enclosure rating and the dust environment of a grain store: the rules exist because the failures they prevent are fires and electrocutions.',
      validate: 'Calculate the volt drop and the protective device rating, then compare them with what is installed. Then have a qualified electrician test what you calculated.',
      faults: [['A motor that will not start on a long run', 'Volt drop: starting current across cable resistance', 'Calculate it, and increase the conductor size rather than the breaker'],
        ['Nuisance tripping', 'An overload set to the breaker rating instead of the motor nameplate, or moisture in a junction', 'Set the overload to the nameplate and find the water'],
        ['Equipment damaged after a storm', 'No surge protection on a metal structure in an open field', 'Fit a Type 2 device on the supply and gas discharge tubes on long sensor runs']],
      hazards: ['Mains electricity: everything in this course describes what the installation must contain, and a licensed electrician installs and tests it.',
        'Grain dust is explosible: equipment selection, enclosure rating and cleanliness are part of the electrical safety case.',
        'Earthing and bonding of a metal store is a life-safety matter, not a signal-quality one.']
    },
    software: {
      principle: 'This is a software and data lesson. The schema, the units, the calibration version and the quality flag are the part you cannot fix later: a database that only holds processed values cannot be reprocessed when the calibration turns out to be wrong.',
      validate: 'Re-derive the processed values from the stored raw values with a new calibration version. If you can do that without touching a sensor, the schema is right.',
      faults: [['Gaps in the record that nobody can explain', 'No event log: an outage, a restart or a parse error left no trace', 'Log events as well as readings, and audit the row count per channel per day'],
        ['Timestamps that do not line up with the weather', 'No real-time clock on an offline logger, so the clock restarted at the epoch', 'Fit an RTC with a battery and prove it survives a cold start'],
        ['A corrupted database after a power cut', 'An SD card written at the moment the power went', 'Hold-up supply, clean shutdown, and a nightly backup that you have actually restored once'],
        ['A model that performs beautifully and predicts nothing', 'It was trained and tested on the same store, the same season and the same sensors', 'Hold out a season, and report the honest error rather than the fitted one']],
      hazards: ['No physical hazard in the software itself. The hazard is trust: a number on a screen that nobody can trace is more dangerous than no number, because people act on it.']
    },
    operations: {
      principle: 'This is an operations lesson: throughput, handling, records, people and the costs of running a store rather than building one. The engineering is settled by this point; what remains is doing it the same way every time.',
      validate: 'Audit the records: in, out, moisture, mass, run hours and inspections. If the records do not reconcile, the operation does not either.',
      faults: [['Mass in does not match mass out', 'Handling loss, moisture loss, or records nobody kept', 'Weigh both ways and record moisture with every movement before blaming shrinkage'],
        ['Broken grain increasing', 'Auger speed, drop height or too many transfers', 'Count broken kernels before and after each transfer and remove the transfers you do not need'],
        ['Nobody inspected for a month', 'No inspection record on the store itself', 'Put the logbook on the store, and make the check short enough that it actually happens']],
      hazards: ['Augers and conveyors: entanglement is the mechanical hazard that injures grain workers most often. Guard every intake and lock out before clearing.',
        'Vehicle movement and working at height around bins.',
        'Confined spaces: every store large enough to enter is a permit-required space.']
    },
    project: {
      principle: 'This is a build lesson. It rests on everything in the other fourteen courses, and its measure is not whether it works on the day but whether it still works, and can still be inspected, in six months.',
      validate: 'Commission it: measure every channel against a reference, run it empty, then run it full, and record what you found rather than what you expected.',
      faults: [['It worked on the bench and not in the store', 'Cable length, noise, dust, temperature, condensation — the store is a harsher place than the bench by a long way', 'Install, soak-test for a week and audit the gaps before trusting it'],
        ['A sensor that cannot be identified after filling', 'Addresses were not recorded against positions before installation', 'Record them on the bench; afterwards the only method is heating each one by hand and watching the log'],
        ['Something broke during discharge', 'An unanchored cable: grain flow is strong', 'Anchor at the top, with strain relief, and inspect the anchor each time the store is empty']],
      hazards: ['Every hazard of the structure, the electrical installation and the grain itself applies at once during a build.',
        'The build is also the period when people are inside, above and underneath a structure that is not finished. Plan the lift, the access and the lockout before the first component arrives.']
    }
  };
  function arch(course) { return ARCH[course.arch] || ARCH.science; }

  /* ---------------------------------------------------------------- the 19 sections */
  var ICONS = ['bi-info-circle', 'bi-bullseye', 'bi-door-open', 'bi-thermometer-half', 'bi-box-seam',
    'bi-rulers', 'bi-pencil-square', 'bi-list-ol', 'bi-calculator', 'bi-sliders',
    'bi-clipboard-check', 'bi-tools', 'bi-shield-exclamation', 'bi-hammer', 'bi-question-circle',
    'bi-card-text', 'bi-diagram-2', 'bi-journal-text', 'bi-clock-history'];
  var TITLES = ['Lesson information', 'Learning objectives', 'Introduction', 'Scientific principles',
    'Materials and equipment', 'Engineering design', 'Construction drawings', 'Step-by-step implementation',
    'Engineering calculations', 'Interactive example', 'Testing and validation', 'Troubleshooting',
    'Safety requirements', 'Practical exercise', 'Knowledge assessment', 'Summary', 'Related lessons',
    'References', 'Revision history'];

  function objectives(m, c) {
    var out = ['Explain ' + m.t.toLowerCase() + ' and why it matters in a working store.'];
    if (m.f) out.push('Use the ' + m.f.n.toLowerCase() + ' to produce a number, with its units and its assumptions stated.');
    if (m.steps) out.push('Carry out the procedure in this lesson safely and in order, and say what each step is for.');
    if (m.test) out.push('Verify the result against a stated pass criterion rather than an impression.');
    if (m.safety) out.push('Identify the hazards of this work and the precautions that control them.');
    if (m.project) out.push('Apply this to ' + (G.project(m.project) ? G.project(m.project).name : m.project) + '.');
    out.push('Recognize the limits of what this lesson claims, and what has to be measured locally.');
    return out;
  }

  function sections(m) {
    var c = G.course(m.course), a = arch(c), idx = c.modules.indexOf(m);
    var prev = idx > 0 ? c.modules[idx - 1] : null, next = idx < c.modules.length - 1 ? c.modules[idx + 1] : null;
    var proj = m.project ? G.project(m.project) : null;
    var S = [];

    /* 1 — lesson information */
    S.push(table(['Field', 'Value'], [
      ['Course', c.code + ' — ' + c.title],
      ['Module', String(m.n) + ' of ' + c.modules.length],
      ['Lesson ID', m.id],
      ['Title', m.t],
      ['Difficulty', c.level],
      ['Estimated learning time', (m.f || m.steps ? '45–60 minutes' : '25–40 minutes') + ', longer if you do the exercise'],
      ['Prerequisites', prev ? prev.t + ' (' + prev.id + ')' : 'None beyond the course introduction'],
      ['Content version', '0.1.0, ' + G.source.supplied],
      ['Last reviewed', 'Not independently reviewed. Written and self-checked for this edition; no technical, scientific, safety or editorial reviewer has signed it.']
    ]));

    /* 2 — learning objectives */
    S.push(p('After this lesson you should be able to:') + ul(objectives(m, c)));

    /* 3 — introduction */
    S.push(p(esc(m.x)));

    /* 4 — scientific principles */
    S.push((m.pts && m.pts.length ? p('The principles this lesson rests on:') + ul(m.pts) : '') +
      box('info', 'Course family:', esc(a.principle)));

    /* 5 — materials and equipment */
    S.push(m.mat ? table(['Item', 'Specification', 'Purpose'], m.mat)
      : (proj ? p('This lesson has no parts list of its own. The materials for the build it belongs to are listed on the project page: ' +
        '<a href="grainstorage-projects.html?p=' + esc(proj.slug) + '#s-materials">' + esc(proj.name) + '</a>.')
        : none('This lesson is about a principle rather than a build, so it has no materials list. Inventing one would add length and no information.')));

    /* 6 — engineering design */
    S.push(proj
      ? p('The design consequence of this lesson is visible in ' + '<a href="grainstorage-projects.html?p=' + esc(proj.slug) + '">' + esc(proj.name) + '</a>' +
        ': ' + esc(proj.cap) + ', ' + esc(proj.kind.toLowerCase()) + ', ' + esc((proj.ch || []).length) + ' measurement channels and ' + esc((proj.out || []).length) + ' control outputs. ' +
        'The geometry, the materials and the channel list there were generated from the same record, so they cannot disagree with each other.') +
        table(['Dimension', 'Value', 'Why it is that value'], proj.geom.slice(0, 5))
      : p('This lesson does not specify a structure. What it constrains is the design of whatever structure you build: ' +
        esc(m.pts && m.pts.length ? m.pts[0] : m.t) + ' ' +
        'Design decisions that ignore it are the decisions that have to be undone later.'));

    /* 7 — construction drawings */
    S.push(proj
      ? p('Generated engineering files for the build this lesson belongs to:') +
        '<div class="chips">' +
        '<a class="chip" href="grainstorage-projects.html?p=' + esc(proj.slug) + '&t=cad">Enclosure macro</a>' +
        '<a class="chip" href="grainstorage-projects.html?p=' + esc(proj.slug) + '&t=pcb">Netlist and wiring table</a>' +
        '<a class="chip" href="grainstorage-projects.html?p=' + esc(proj.slug) + '&t=pcb#pins">Pin assignment</a>' +
        '</div>' +
        box('warning', 'Not a construction drawing.', 'Every generated file in this academy is a conceptual engineering file. None has been built, checked, or approved by a structural engineer or an electrician. The specification requires that distinction to be made explicitly, and this is it.')
      : none('No drawing belongs to this lesson. Where a lesson does carry one, it is labelled as a conceptual engineering file and never as an approved construction drawing.'));

    /* 8 — step-by-step implementation */
    S.push(m.steps
      ? table(['Step', 'Tool or instrument', 'Expected result', 'Warning'], m.steps)
      : (proj ? p('The procedure for this work is the build sequence on the project page: ' +
        '<a href="grainstorage-projects.html?p=' + esc(proj.slug) + '#s-steps">' + esc(proj.name) + '</a>, where every step carries its tool, its expected result and its warning.')
        : none('This lesson has no procedure to carry out. It is understanding that the procedures in the other lessons depend on.')));

    /* 9 — engineering calculations */
    if (m.f) {
      var f = m.f;
      S.push(h(4, f.n) +
        '<div class="code-box"><code>' + esc(f.e) + '</code></div>' +
        table(['Symbol', 'Meaning', 'Unit'], f.v) +
        h(4, 'Worked example') + ol(f.w) +
        box('note', 'Limits:', esc(f.lim)));
    } else {
      S.push(none('This lesson has no formula of its own. The calculations that depend on it are linked from the lessons that use them, and the calculator list below shows which.'));
    }

    /* 10 — interactive example */
    S.push(m.calc && m.calc.length
      ? p('Run the arithmetic of this lesson with your own numbers:') +
        '<div class="chips">' + m.calc.map(calcChip).join('') + '</div>' +
        p('Each calculator states its units, its assumptions and its validation rules, and each carries a reference case that the site test suite checks on every run.')
      : (proj ? p('The interactive part of this lesson is the generated code on the project page: firmware, control core and the logging service, all readable in the browser.')
        : none('No calculator belongs to this lesson. Where a lesson has one, it is linked here and runs offline in the browser.')));

    /* 11 — testing and validation */
    S.push(m.test
      ? table(['What you are testing', 'How', 'Pass criterion'], m.test)
      : p(esc(a.validate)));

    /* 12 — troubleshooting */
    S.push(table(['Symptom', 'Likely cause', 'What to do'], (m.tr || []).concat(a.faults)));

    /* 13 — safety requirements */
    var haz = (m.safety ? [m.safety] : []).concat(a.hazards);
    S.push(box('warning', 'Hazards and precautions', ul(haz)) +
      (/fumig/i.test(m.t + ' ' + m.x)
        ? box('warning', 'Fumigation.', 'This academy gives no fumigant doses and no application procedures. Fumigants are lethal, regulated, and applied by licensed operators. What is taught here is what fumigation is, when it is considered, and why you should not do it yourself.')
        : '') +
      (/structur|silo|foundation|wall pressure/i.test(m.t)
        ? box('warning', 'Structural work.', 'The structural content here is a teaching calculation. A qualified engineer must design and approve any structure that carries grain near people.')
        : '') +
      (/electric|wiring|motor|installation/i.test(m.t)
        ? box('warning', 'Electrical work.', 'This lesson describes what a compliant installation contains. A licensed electrician installs and tests it.')
        : ''));

    /* 14 — practical exercise */
    S.push(m.ex ? p(esc(m.ex)) + box('note', 'What to record:', 'Write down what you measured, where you measured it, and the date. An exercise with no record teaches half as much.')
      : none('This lesson has no practical task. The exercises in this course are placed where they can be done with equipment a learner actually has.'));

    /* 15 — knowledge assessment */
    S.push(m.q && m.q.length
      ? quiz(m.q, m.id) + box('note', 'Against the specification:', 'The authoring standard asks for at least five questions per lesson and 750 or more across the site. This lesson has ' + m.q.length + ', and the site has ' + G.quizCount() + '. The shortfall is reported on the acceptance page rather than filled with generated questions.')
      : none('No question has been written for this lesson yet. The site total is ' + G.quizCount() + ' against a target of 750, and the gap is reported rather than padded.'));

    /* 16 — summary */
    S.push((m.pts && m.pts.length
      ? p('What to take away:') + ul(m.pts.slice(0, 4))
      : p(esc(m.x.split('. ').slice(0, 2).join('. ') + '.'))) +
      box('note', 'Honest limit:', 'This lesson was written and self-checked for this edition. It has not been reviewed by an independent technical, scientific or safety reviewer, and the specification requires that review before anything here counts as published.'));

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
          return '<tr><td>' + esc(r[0]) + '</td><td><code>' + esc(r[1]) + '</code></td><td><a href="grainstorage-lesson.html?m=' + esc(r[1]) + '">' + esc(r[2]) + '</a></td></tr>';
        }).join('') + '</tbody></table></div>'
      : none('This lesson stands on its own in this edition.'));

    /* 18 — references */
    S.push(m.ref && m.ref.length
      ? '<ol class="tight">' + m.ref.map(refItem).join('') + '</ol>' +
        box('note', 'Against the specification:', 'The target is 200 or more references across the site. This edition has ' + G.refCount() + ', every one with its metadata checked against Crossref. Listing 200 would mean citing work nobody here has read.')
      : none('This lesson cites no source, because it states no claim that needs one: it explains how something is done rather than what was measured. The ' + G.refCount() + ' references of this edition are listed on the academy references tab.'));

    /* 19 — revision history */
    S.push(table(['Version', 'Date', 'Reviewer', 'Changes'], [
      ['0.1.0', G.source.supplied, 'None — not independently reviewed', 'First edition of this lesson, written from the GSA specification v1.0 curriculum for module ' + m.id + '.']
    ]));

    return S.map(function (html, i) {
      return { id: 's' + ('0' + (i + 1)).slice(-2), n: i + 1, title: TITLES[i], icon: ICONS[i], html: html };
    });
  }

  AR.gsaLesson = { sections: sections, icons: ICONS, titles: TITLES, archetypes: ARCH, objectives: objectives,
    h: { p: p, ul: ul, ol: ol, table: table, box: box, quiz: quiz, refItem: refItem, calcChip: calcChip, refChip: refChip, none: none } };
})();
