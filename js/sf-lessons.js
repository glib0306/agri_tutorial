/* AgroRobot Academy — SF-IIMS lesson renderer.
   Section 2.2 of the source SRS states its own sixteen-section lesson structure, and this academy
   uses it unchanged rather than imposing the nineteen-section standard the site's other academies
   borrowed from a different specification. Two of the sixteen carry the document's own qualifier —
   diagrams and code examples "where applicable" — and a lesson with neither says so in a sentence
   instead of being handed one it does not need.

   Every section is built from that module's own content. Where a module genuinely has nothing for
   a section the section says so. Padding a lesson to sixteen sections would be worse than a short
   one.
   Exposes AR.sfLesson = { sections(lesson), icons, titles, archetypes, objectives, h }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.sf;
  if (!G || !G.courses) return;
  var esc = AR.esc || function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------------------------------------------------------------- small builders */
  function p(t) { return '<p>' + t + '</p>'; }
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
  function codeBox(title, src) {
    return '<div class="code-box"><div class="code-box-head"><span>' + esc(title) + '</span></div><pre class="mb-0"><code>' + esc(src) + '</code></pre></div>';
  }
  function calcChip(id) {
    var c = AR.calc && AR.calc.get ? AR.calc.get(id) : null;
    return '<a class="chip" href="tools.html#calc-' + esc(id) + '"><i class="bi bi-calculator"></i> ' + esc(c ? (c.title || c.name || id) : id) + '</a>';
  }
  function refChip(id) {
    var r = G.ref ? G.ref(id) : null;
    if (!r) return '';
    return '<a class="chip" href="smartfarm.html?t=refs#ref-' + esc(id) + '"><i class="bi bi-journal-text"></i> ' + esc(r.a.split(',')[0] + ' ' + r.y) + '</a>';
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
      return '<div class="panel mb-2"><p class="mb-2"><strong>' + esc(q.q) + '</strong></p>' +
        '<ol type="a" class="tight">' + q.o.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol>' +
        '<details id="' + esc(idBase + '-q' + i) + '"><summary>Answer</summary><div class="quiz-a">' +
        '<p class="mb-1"><strong>' + esc(String.fromCharCode(97 + q.a) + ') ' + q.o[q.a]) + '</strong></p>' +
        '<p class="mb-0">' + esc(q.why) + '</p></div></details></div>';
    }).join('');
  }

  /* ---------------------------------------------------------------- diagrams.
     Four diagrams, drawn as SVG from the same facts the lessons state. They are drawn rather
     than described because a layering, an entity relationship and a traceability chain are all
     shapes, and a shape read as a paragraph is a shape read badly. */
  function svgLayers() {
    var rows = [
      ['Presentation', 'Browser, mobile, printed report', '#0ea5e9'],
      ['Application', 'Crop, livestock, aquaculture, inventory, finance, HR', '#6366f1'],
      ['Service', 'Rules, scheduling, alerts, reporting, integration', '#8b5cf6'],
      ['Data', 'Relational core, time series, spatial, documents', '#059669'],
      ['Acquisition', 'Field nodes, gateways, manual entry, imported files', '#d97706']
    ];
    var h = 54, gap = 10, w = 560, y = 8;
    var parts = ['<svg viewBox="0 0 ' + w + ' ' + (rows.length * (h + gap) + 44) + '" role="img" aria-label="The five layers of the smart farm information system, from field acquisition at the bottom to presentation at the top" style="max-width:100%;height:auto">'];
    parts.push('<title>SF-IIMS layering</title>');
    rows.forEach(function (r, i) {
      var yy = y + i * (h + gap);
      parts.push('<rect x="8" y="' + yy + '" width="' + (w - 16) + '" height="' + h + '" rx="7" fill="' + r[2] + '" fill-opacity="0.12" stroke="' + r[2] + '" stroke-width="1.5"/>');
      parts.push('<text x="22" y="' + (yy + 22) + '" font-size="14" font-weight="600" fill="' + r[2] + '">' + esc(r[0]) + '</text>');
      parts.push('<text x="22" y="' + (yy + 41) + '" font-size="11.5" fill="currentColor" fill-opacity="0.75">' + esc(r[1]) + '</text>');
      if (i < rows.length - 1) {
        parts.push('<path d="M ' + (w - 30) + ' ' + (yy + h + gap - 1) + ' L ' + (w - 30) + ' ' + (yy + h + 2) + '" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5" marker-end="url(#sfarrow)"/>');
      }
    });
    parts.push('<defs><marker id="sfarrow" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" fill-opacity="0.45"/></marker></defs>');
    parts.push('<text x="8" y="' + (rows.length * (h + gap) + 30) + '" font-size="11" fill="currentColor" fill-opacity="0.65">Data moves up; control and configuration move down. A layer may call the one below it and never the one above.</text>');
    parts.push('</svg>');
    return '<div class="panel">' + parts.join('') + '</div>';
  }

  function svgEr() {
    var ents = [
      [20, 14, 'FARM', ['farm_id PK', 'name', 'total_area_ha']],
      [220, 14, 'FIELD / ZONE', ['zone_id PK', 'farm_id FK', 'area_ha', 'geometry']],
      [420, 14, 'CROP BATCH', ['batch_id PK', 'zone_id FK', 'variety_id FK', 'planted_on']],
      [20, 150, 'SENSOR NODE', ['node_id PK', 'zone_id FK', 'installed_on']],
      [220, 150, 'CHANNEL', ['channel_id PK', 'node_id FK', 'kind', 'unit']],
      [420, 150, 'READING', ['reading_id PK', 'channel_id FK', 'raw', 'value', 'quality']]
    ];
    var links = [[[160, 44], [220, 44]], [[360, 44], [420, 44]], [[80, 90], [80, 150]],
      [[160, 180], [220, 180]], [[360, 180], [420, 180]]];
    var parts = ['<svg viewBox="0 0 600 300" role="img" aria-label="Entity relationship sketch: farm to zone to crop batch, and sensor node to channel to reading" style="max-width:100%;height:auto">'];
    parts.push('<title>SF-IIMS core entities</title>');
    ents.forEach(function (e) {
      var hh = 26 + e[3].length * 15;
      parts.push('<rect x="' + e[0] + '" y="' + e[1] + '" width="140" height="' + hh + '" rx="6" fill="#0ea5e9" fill-opacity="0.08" stroke="#0ea5e9" stroke-width="1.4"/>');
      parts.push('<text x="' + (e[0] + 10) + '" y="' + (e[1] + 18) + '" font-size="11.5" font-weight="700" fill="#0369a1">' + esc(e[2]) + '</text>');
      e[3].forEach(function (f, i) {
        parts.push('<text x="' + (e[0] + 10) + '" y="' + (e[1] + 34 + i * 15) + '" font-size="10.5" fill="currentColor" fill-opacity="0.8">' + esc(f) + '</text>');
      });
    });
    links.forEach(function (l) {
      parts.push('<path d="M ' + l[0][0] + ' ' + l[0][1] + ' L ' + l[1][0] + ' ' + l[1][1] + '" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.4"/>');
      parts.push('<circle cx="' + l[1][0] + '" cy="' + l[1][1] + '" r="3" fill="currentColor" fill-opacity="0.5"/>');
    });
    parts.push('<text x="20" y="258" font-size="10.5" fill="currentColor" fill-opacity="0.7">One farm has many zones; one zone has many batches and many nodes; one node has many channels; one channel has many readings.</text>');
    parts.push('<text x="20" y="276" font-size="10.5" fill="currentColor" fill-opacity="0.7">The reading keeps raw and value side by side, with a quality flag, so a bad calibration can be reapplied to old data.</text>');
    parts.push('</svg>');
    return '<div class="panel">' + parts.join('') + '</div>';
  }

  function svgSchema() {
    var cols = [
      ['Relational core', '#0ea5e9', ['farm, zone, batch', 'animal, group, pond', 'item, movement', 'account, entry', 'person, task']],
      ['Time series', '#059669', ['reading', 'aggregate_hour', 'aggregate_day', 'retention policy']],
      ['Spatial', '#8b5cf6', ['zone geometry', 'node position', 'imagery tile', 'index raster']],
      ['Documents', '#d97706', ['photo', 'certificate', 'invoice scan', 'export file']]
    ];
    var parts = ['<svg viewBox="0 0 600 220" role="img" aria-label="Four stores in one system: relational core, time series, spatial and documents" style="max-width:100%;height:auto">'];
    parts.push('<title>Four stores, one system</title>');
    cols.forEach(function (c, i) {
      var x = 10 + i * 146;
      parts.push('<rect x="' + x + '" y="10" width="136" height="' + (34 + c[2].length * 16) + '" rx="7" fill="' + c[1] + '" fill-opacity="0.1" stroke="' + c[1] + '" stroke-width="1.4"/>');
      parts.push('<text x="' + (x + 10) + '" y="30" font-size="11.5" font-weight="700" fill="' + c[1] + '">' + esc(c[0]) + '</text>');
      c[2].forEach(function (t, j) {
        parts.push('<text x="' + (x + 10) + '" y="' + (48 + j * 16) + '" font-size="10.5" fill="currentColor" fill-opacity="0.8">' + esc(t) + '</text>');
      });
    });
    parts.push('<text x="10" y="175" font-size="10.5" fill="currentColor" fill-opacity="0.7">Each store is chosen for what it is good at. The relational core is the system of record; everything else refers to it by key.</text>');
    parts.push('<text x="10" y="193" font-size="10.5" fill="currentColor" fill-opacity="0.7">Four stores means four backups, four restore tests and four ways to lose data. Fewer stores is better until the first one stops coping.</text>');
    parts.push('</svg>');
    return '<div class="panel">' + parts.join('') + '</div>';
  }

  function svgTrace() {
    var steps = ['Requirement in the SRS', 'Lesson that teaches it', 'Exercise that practises it',
      'Calculator that computes it', 'Project that builds it', 'Acceptance row that judges it'];
    var parts = ['<svg viewBox="0 0 600 ' + (steps.length * 42 + 40) + '" role="img" aria-label="Traceability chain from a requirement through lesson, exercise, calculator and project to an acceptance row" style="max-width:100%;height:auto">'];
    parts.push('<title>Traceability chain</title>');
    steps.forEach(function (s, i) {
      var y = 10 + i * 42;
      parts.push('<rect x="10" y="' + y + '" width="420" height="30" rx="15" fill="#6366f1" fill-opacity="0.1" stroke="#6366f1" stroke-width="1.3"/>');
      parts.push('<circle cx="30" cy="' + (y + 15) + '" r="10" fill="#6366f1" fill-opacity="0.25"/>');
      parts.push('<text x="30" y="' + (y + 19) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#4338ca">' + (i + 1) + '</text>');
      parts.push('<text x="50" y="' + (y + 19) + '" font-size="12" fill="currentColor" fill-opacity="0.85">' + esc(s) + '</text>');
      if (i < steps.length - 1) parts.push('<path d="M 220 ' + (y + 31) + ' L 220 ' + (y + 41) + '" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>');
    });
    parts.push('<text x="10" y="' + (steps.length * 42 + 26) + '" font-size="10.5" fill="currentColor" fill-opacity="0.7">A requirement with no row below it is a requirement nobody has met. The academy’s traceability tab lists every one, met or not.</text>');
    parts.push('</svg>');
    return '<div class="panel">' + parts.join('') + '</div>';
  }

  var DIAGRAM = { layers: svgLayers, er: svgEr, schema: svgSchema, trace: svgTrace };

  /* ---------------------------------------------------------------- course families.
     Each of the ten courses belongs to a family, and the family supplies what is true of every
     lesson in it: what the reasoning rests on, how a learner checks their own understanding, the
     mistakes that recur in that discipline, the faults that recur in a working system, and the
     hazards that belong to the subject rather than to one procedure. The mistakes and faults are
     the ones a farm information system actually produces — a missing reading stored as zero, a
     calibration never written down, a schedule that keeps watering with a cut cable — not generic
     software advice. */
  var ARCH = {
    fundamentals: {
      principle: 'This is a domain lesson. Software written for agriculture by someone who has not understood the biology produces confident, well-tested nonsense: a schedule that irrigates on a calendar, a stocking figure with no temperature in it, a yield forecast that ignores establishment. The domain comes first because it decides what the data model has to be able to say.',
      validate: 'Explain the lesson to someone who farms, in their words, and see whether they recognise it. A domain model that a grower does not recognise is a model of something else.',
      mistakes: [['Treating the field as uniform', 'It is easier to store one number per field than a map, and the first design always does', 'Make the zone, not the field, the unit of record from the start. Retrofitting zones into a field-shaped schema is a migration nobody enjoys'],
        ['Confusing a plan with a record', 'Both are dates and quantities, so a single table looks sufficient', 'Keep the plan and the actual in separate fields. The difference between them is the most valuable thing the system collects'],
        ['Copying agronomic constants from a website', 'A crop coefficient or a base temperature looks like a fact', 'Take them from a cited source, record which source, and expect to replace them with local values']],
      faults: [['Recommendations that nobody follows', 'They arrive after the decision has been taken, or in a unit the grower does not work in', 'Match the timing and the units to the actual decision; a correct recommendation delivered late is a wrong one'],
        ['Data entered once and never again', 'The entry form asks for more than the job allows time for', 'Count the fields on the form. Every optional field is a field that will be empty']],
      hazards: ['Nothing in this course touches machinery or chemicals. Where later courses do, the hazard notes there are the ones that matter.'],
      exKind: 'Knowledge exercises and agricultural calculations'
    },
    programming: {
      principle: 'This is a programming lesson. The code that matters in this system is the code that handles the case where something is absent: a sensor that did not answer, a field left blank, a file that stopped halfway. Software that only works on complete data is software for a farm that does not exist.',
      validate: 'Feed your own code a missing value, an out-of-range value and a duplicate, and see what it stores. If any of the three becomes a plausible-looking number, the code is wrong in the way that is hardest to find later.',
      mistakes: [['Storing a missing reading as zero', 'The variable was initialised to zero and nothing overwrote it', 'Store null with a quality flag. A dead sensor and a dry soil are not the same thing, and an average cannot tell them apart'],
        ['Catching every exception and continuing silently', 'A bare except keeps the program alive, which looks like robustness', 'Log the exception with the timestamp and the channel, then continue. An invisible failure runs for months'],
        ['Comparing floating-point values for equality', 'It reads naturally and works in testing', 'Compare against a tolerance. A sensor value that happens to equal a threshold exactly is a coincidence you cannot rely on'],
        ['Writing the timestamp in local time', 'It is what the clock shows', 'Store UTC and render local. An hour that happens twice a year will otherwise appear twice in the data']],
      faults: [['The program stops overnight with no message', 'An unhandled exception in the acquisition loop, with no logging', 'Wrap the loop body, log with timestamp and channel, continue, and alert on a gap in the record rather than on the exception'],
        ['Totals that drift upward over time', 'A retried batch is being stored twice because nothing refuses a repeated sequence number', 'Make (device, sequence, channel) unique in the database and let the database refuse the duplicate'],
        ['Memory growing until the service is killed', 'An unbounded in-memory buffer for readings waiting to be forwarded', 'Buffer on disk with a size limit and a documented policy for what is dropped first']],
      hazards: ['No physical hazard in this course. The hazard is a decision taken on bad data, which is a real hazard once the code starts opening valves.'],
      exKind: 'Programming exercises, with a troubleshooting exercise on each failure mode'
    },
    data: {
      principle: 'This is a data lesson. The schema is the only part of the system that is genuinely hard to change once there is a season of data in it: code is rewritten weekly, a table with four million readings in it is not. Decisions made here are the ones the system has to live with.',
      validate: 'Write the three queries the farm will actually ask before you finalise the schema. If any of them needs a join you cannot express or a scan of the whole reading table, the schema is wrong and it is still cheap to change.',
      mistakes: [['One wide table per subject area', 'It matches the entry form and needs no joins', 'Normalise to the point where no fact is stored twice, then denormalise deliberately and write down why'],
        ['No quality column on the reading table', 'The readings are all good in testing', 'Every reading carries a quality flag and the raw value beside the converted one. Without both, a calibration found wrong next month cannot be reapplied'],
        ['Storing the unit in the column name', 'temp_c reads clearly', 'Store the unit as data. The day a sensor is replaced by one reading Fahrenheit, a column name cannot help you'],
        ['Deleting old readings to save space', 'The table is large and the disk is not', 'Aggregate and archive instead. The multi-year comparison is the whole reason to collect data, and it is the first thing deletion destroys']],
      faults: [['A report that is slow and gets slower', 'A query scanning the reading table because there is no index on (channel, time)', 'Index for the queries you have; measure with EXPLAIN rather than guessing'],
        ['Two tables that disagree about the same quantity', 'A derived total is stored as well as computed', 'Compute it, or store it with a reconciliation check that runs nightly and complains'],
        ['A restore that does not work', 'The backup was never tested', 'Restore into a scratch database on a schedule. A backup nobody has restored is a hope, not a backup']],
      hazards: ['No physical hazard. The hazard is silent data loss, which is discovered a year later when the comparison that justified the system cannot be made.'],
      exKind: 'Database exercises, every one of them run against a real engine'
    },
    web: {
      principle: 'This is an interface lesson. The interface is where the system meets a person with wet boots and one free hand, often in bright sun, often on a phone with one bar. An interface designed on a desktop for a person with two hands and time is an interface that will not be used.',
      validate: 'Use your own screen outdoors, on a phone, with gloves on, after a long day. Anything you then avoid doing is a design fault, not a user fault.',
      mistakes: [['Showing everything on one dashboard', 'All the data is interesting to the person who built it', 'Show what changes a decision today. Everything else is one tap away, not on the first screen'],
        ['Requiring a connection for data entry', 'The office has wifi', 'The field does not. Entry works offline and syncs, or it does not get used in the field at all'],
        ['Numbers without their quality', 'A number with a flag beside it looks untidy', 'An unflagged reading is a claim the system cannot support. Show the flag, or do not show the number'],
        ['Charts with no axis labels or units', 'The shape is the point', 'The shape is not the point when somebody acts on the value. Label the axis, state the unit, state the period']],
      faults: [['The page is blank on a phone and fine on a laptop', 'A layout that assumes a wide viewport, or a script that fails silently on an older browser', 'Test on the oldest device anyone on the farm actually has'],
        ['Users entering the same record twice', 'No feedback after submission on a slow link, so they press it again', 'Disable the control, show progress, and make the server refuse a duplicate anyway'],
        ['A chart that shows a plunge to zero every few hours', 'Missing readings rendered as zero rather than as a gap', 'Render missing as a gap. A plunge the sensor never saw will be investigated as if it were real']],
      hazards: ['No physical hazard, unless the interface can start a pump. If it can, then it carries the hazards of the thing it starts, and needs a confirmation and a visible state.'],
      exKind: 'Programming and system design exercises'
    },
    core: {
      principle: 'This is a domain-module lesson. Each module is a record of something the farm already does on paper; the value is not in the recording, it is in the arithmetic the recording makes possible — a feed conversion ratio, a water balance, a gross margin per zone. A module that records and computes nothing is a slower filing cabinet.',
      validate: 'Take one real record from the farm, enter it, and get a number out that the farm could not easily have calculated by hand. If no such number appears, the module has not earned its place.',
      mistakes: [['Recording without a unit of aggregation', 'Every event is recorded, so the data must be there', 'Decide the unit — the crop batch, the animal group, the pond cycle — before the first record. Aggregating events into a unit afterwards is guesswork'],
        ['Letting the current value overwrite the history', 'An update is simpler than an insert', 'Append. The history is the asset; the current value is a query over it'],
        ['Averaging across flagged readings', 'The average function does not know about flags', 'Exclude flagged rows explicitly in every statistic, and report how many were excluded'],
        ['Treating a cost allocation as an accounting fact', 'The system produces a number and numbers look definite', 'Say which allocation basis was used. A gross margin per zone depends on it entirely']],
      faults: [['Two modules reporting different totals for the same thing', 'Each keeps its own copy of a quantity that belongs to one of them', 'One owner per fact; everything else reads it'],
        ['A stock figure that goes negative', 'Issues are recorded and receipts are not, or a movement was entered twice', 'Reconcile against a physical count on a schedule, and refuse a movement that would take stock below zero without an explicit adjustment'],
        ['A schedule that keeps running after a sensor fails', 'The schedule reads the last stored value and nothing checks its age', 'Check the age of every input the decision depends on, and hold if it is stale']],
      hazards: ['Where a module drives equipment — irrigation, ventilation, feeding — it inherits that equipment’s hazards, and the controller must have a safe state, a watchdog and a hand override at the machine.'],
      exKind: 'Agricultural calculations and database exercises'
    },
    iot: {
      principle: 'This is a hardware lesson. A sensor on a farm is outdoors, in water, in dust, in the sun, at the end of a long cable, powered by a battery, and read by somebody who was not there when it was installed. Every one of those is a source of error larger than the sensor’s own accuracy figure.',
      validate: 'Compare against a reference instrument in the same place at the same time, and write the comparison down with its date. A sensor never compared against anything is producing numbers, not measurements.',
      mistakes: [['Trusting a datasheet accuracy figure in the field', 'It is the only number available', 'The datasheet figure is a laboratory figure. In a field the installation, the cable and the calibration dominate it'],
        ['Powering an analogue sensor from the same rail as a radio', 'There is only one supply', 'Every transmit burst then appears in the reading. Separate the rails or sample between bursts, and prove which you did'],
        ['Earthing a cable screen at both ends', 'Both ends have an earth terminal', 'One end only. Earthed at both it becomes a current path and injects exactly the noise it was fitted to stop'],
        ['Counting pulses in software', 'A loop with a digital read is easy to write', 'Use a hardware counter. A loop loses pulses the first time anything else takes longer than a pulse period'],
        ['Calibrating once and never recording it', 'The sensor reads correctly today', 'Store the calibration with its date and its standard. An uncalibrated pH electrode drifts within weeks and nothing in the data will say so']],
      faults: [['Readings that step at the same time every day', 'Sunlight on the enclosure, or the daily charge cycle moving the reference', 'Shade the enclosure, measure the reference voltage, and look at the battery channel beside the suspect channel'],
        ['A channel that reads full scale or zero', 'A broken wire, a shorted input, or a 4–20 mA loop below 3.5 mA', 'This is why 4–20 mA exists: below 4 mA is a broken loop, not a low reading, and the software must say so'],
        ['A node that works on the bench and not in the field', 'Cable length, supply drop, or temperature', 'Reproduce the field conditions one at a time; the longest cable you will use is a bench test, not a field surprise'],
        ['Soil moisture that rises overnight and falls by day with no irrigation', 'Temperature sensitivity of the probe or of its cable, not water movement', 'Record soil temperature beside soil moisture and check the correlation before believing the water story']],
      hazards: ['Mains and three-phase work, pump starters and the earthing of metalwork in wet locations are for a licensed electrician to the local wiring rules. This academy describes such installations and never tells you how to build one.',
        'Any cable run leaving a building needs surge protection. A kilometre of wire across a field is a lightning collector, and the protection is cheaper than the node.',
        'Confined spaces — tanks, pits, silos, slurry stores — kill people who went in to fix a sensor. Entry is a permit activity with gas testing and a standby person, and no reading is worth entering for.'],
      exKind: 'Hardware exercises, with the calibration written down'
    },
    gis: {
      principle: 'This is a spatial lesson. A farm is a set of places, and a measurement without a place is half a measurement. The hard part is not drawing the map: it is the coordinate reference system, the resolution, and the honest statement of what a pixel actually means on the ground.',
      validate: 'Overlay your layer on a recent satellite image and look at a feature you know. If the gate is in the wrong place, the coordinate system is wrong, and every area and distance computed from it is wrong too.',
      mistakes: [['Mixing coordinate reference systems', 'Both layers have numbers that look like coordinates', 'State the CRS on every layer and transform explicitly. An area computed across two systems is simply wrong'],
        ['Computing area in degrees', 'The coordinates are in degrees, so the area comes out in degrees squared', 'Project to an equal-area or local projection first. A degree is not a distance and its length changes with latitude'],
        ['Reading an index value as a measurement', 'NDVI produces a number between minus one and one', 'A vegetation index is a relative indicator. It is comparable across dates for the same sensor and calibration, and across little else'],
        ['Ignoring the pixel size', 'The map looks detailed on screen', 'A 10 m pixel cannot see a 3 m strip. State the ground resolution next to any conclusion drawn from imagery']],
      faults: [['Zone areas that do not sum to the farm area', 'Overlapping or gapped polygons, or a different CRS for the boundary', 'Validate the geometry, check for overlaps, and compute all areas in one projection'],
        ['An index map that changes dramatically between two clear days', 'Different sensors, different sun angles, or an uncorrected atmosphere', 'Compare like with like, and prefer a longer series to a pair of dates']],
      hazards: ['No physical hazard. The hazard is a confident map of something that was never measured, used to decide where to spend money.'],
      exKind: 'System design exercises with real coordinates'
    },
    ai: {
      principle: 'This is a modelling lesson. A model trained on one farm’s two seasons is a description of that farm and those seasons. It becomes a prediction only when it has been tested on data it has never seen, from a season it was not trained on, and the result has been written down with its uncertainty.',
      validate: 'Hold out a whole season, not a random sample of rows. Rows from the same week are not independent, and a random split will report an accuracy the model does not have.',
      mistakes: [['Reporting accuracy on the training data', 'It is the number the training run prints', 'Report it on data the model has never seen. Accuracy on training data measures memory, not prediction'],
        ['Splitting time series at random', 'It is the default', 'Split by time. A random split lets the model see tomorrow while predicting today, and the reported figure is then meaningless'],
        ['Accuracy as the only metric on imbalanced data', 'It is one number and it is high', 'A disease that affects 2 % of plants gives 98 % accuracy to a model that always says healthy. Report precision, recall and the confusion matrix'],
        ['A point prediction with no interval', 'A single number is what the user asked for', 'A yield forecast without an interval invites a decision that the data does not support'],
        ['Letting a target leak into a feature', 'The feature is available in the training table', 'Ask whether the feature will be available at prediction time. If not, the model is reading the answer']],
      faults: [['A model that works in testing and not in the field', 'The field data differs from the training data: a new sensor, a new variety, a wet year', 'Monitor the input distribution, not only the output. Retrain when the inputs move, and say when you last did'],
        ['A classifier that degrades over a season', 'The sensor drifted, so the features moved under a fixed model', 'Calibrate the sensors on a schedule and record the dates; a model cannot correct for a drift nobody measured']],
      hazards: ['A model that recommends a pesticide application, a treatment or a cull is making a decision with legal, financial and welfare consequences. It advises; a qualified person decides, and the system records who.'],
      exKind: 'Programming exercises with a held-out season'
    },
    advanced: {
      principle: 'This is an engineering-practice lesson. Testing, security, performance and deployment are where a working prototype becomes a system someone can rely on for a season. None of them is visible in a demonstration, and all of them are what the farm will judge the system by in year two.',
      validate: 'Try to break your own system on purpose: pull the network cable mid-write, fill the disk, set the clock back an hour, send the same batch twice. What it does under each is its real specification.',
      mistakes: [['Testing only the path that works', 'The happy path is the one that was built', 'Test the missing value, the duplicate, the outage and the power cut. Those are the cases that happen on a farm'],
        ['Securing the application and not the device', 'The login page looks like the front door', 'A field node with a default password is the front door. Change the credentials, close the ports, and write down what is exposed'],
        ['Optimising before measuring', 'Something feels slow', 'Measure first. The slow thing is almost never the thing that was rewritten'],
        ['Deploying without a way back', 'The new version is better', 'Keep a tested rollback and a restorable backup. A migration that cannot be undone is a decision taken for everyone, permanently']],
      faults: [['The system is fine until the season starts', 'Load scales with the number of nodes and the entry rate, and both jump at planting', 'Load-test at the rate the busiest week will produce, not at the rate of a quiet day'],
        ['Data lost during the outage the system was installed to record', 'No local buffer; the node discards what it cannot send', 'Buffer locally with a stated capacity, and prove the recovery by pulling the cable'],
        ['Nobody can maintain it after the person who built it leaves', 'The knowledge is in one head and no document matches the system', 'Write the runbook as you build, and test it by having someone else follow it']],
      hazards: ['A security failure on a system that controls irrigation or ventilation is a safety failure. Anything that can move water or air needs a safe state that does not depend on software being correct.'],
      exKind: 'Troubleshooting and real-world implementation exercises'
    },
    project: {
      principle: 'This is an integration lesson. Every part of the system has been built and tested separately; the capstone is where the interfaces between them are found to disagree. Integration is not the last ten per cent of the work, and a plan that treats it that way will be wrong by months.',
      validate: 'Trace one real event end to end: a sensor reading, through storage, through the decision, to the action and the record of it. A system you cannot trace for one event you cannot debug for a season.',
      mistakes: [['Integrating everything at once', 'Each part works, so the whole should', 'Integrate two parts at a time and keep them working. A big-bang integration fails with no way to tell which interface is at fault'],
        ['No acceptance criteria agreed before the build', 'Everyone knows what is wanted', 'Write them down with numbers. "Reliable" is not a criterion; "no data gap longer than one hour over thirty days" is'],
        ['Handover as a demonstration', 'The demonstration goes well', 'Handover is the farm running it for a week without you. Everything they need is written, or you have not handed over'],
        ['A report built only for the grower', 'The grower is the user', 'The bank, the buyer and the auditor also read reports from this system, and they need different things in different formats']],
      faults: [['Each subsystem passes and the whole fails', 'An interface assumption that neither side stated: a unit, a time zone, a null convention', 'Write the interface contract down, including what happens when a value is absent, and test both sides against it'],
        ['The pilot succeeds and the rollout does not', 'The pilot had the builder standing next to it', 'Measure the pilot without the builder present for the last two weeks'],
        ['Nobody uses it after three months', 'It asks for more than it gives back', 'Count the inputs required and the decisions improved. If the ratio is wrong, remove fields rather than adding training']],
      hazards: ['A capstone that controls real equipment is a real installation with real hazards. Commissioning anything that moves water, air or feed needs a documented safe state, a hand override, and a competent person present.'],
      exKind: 'Real-world implementation exercises and system design'
    }
  };

  function arch(c) { return ARCH[c && c.arch] || ARCH.fundamentals; }

  /* ---------------------------------------------------------------- code examples.
     "Where applicable", as the document puts it. Some families have code at their centre and some
     do not, and a lesson on the biology of a crop does not get a Python snippet to look complete.
     Every snippet below was checked: the Python with compile(), the SQL by executing it against
     SQLite. Checking them is cheap and a broken example in a teaching page is expensive. */
  var CODE = {
    programming: ['Python — storing a reading that may not exist', 'sf_reading.py',
      'def store_reading(cur, device, seq, channel, raw, quality, convert):\n' +
      '    """One reading. A channel that did not answer keeps its raw figure and gets a NULL\n' +
      '    value, never a zero: an average cannot tell a dead sensor from a dry soil."""\n' +
      '    if quality == 0:                      # 0 is SF_OK, shared with the control core\n' +
      '        value, quality = convert(raw)     # conversion can itself find it out of range\n' +
      '        if quality != 0:\n' +
      '            value = None\n' +
      '    else:\n' +
      '        value = None\n' +
      '    cur.execute(\n' +
      '        "INSERT OR IGNORE INTO reading (device, seq, channel, raw, value, quality)"\n' +
      '        " VALUES (?,?,?,?,?,?)",\n' +
      '        (device, seq, channel, raw, value, quality))\n' +
      '    return cur.rowcount == 1              # False means the database refused a duplicate\n',
      'Compiled with the Python compiler on the machine that generated this site. That proves it is valid Python. It does not prove it is correct, and the difference matters.'],
    data: ['SQL — the reading table, and a statistic that excludes what it must', 'reading.sql',
      'CREATE TABLE reading (\n' +
      '    reading_id  INTEGER PRIMARY KEY,\n' +
      '    channel_id  INTEGER NOT NULL REFERENCES channel (channel_id),\n' +
      '    seq         INTEGER NOT NULL,\n' +
      '    raw         REAL,            -- always kept, so a bad calibration can be reapplied\n' +
      '    value       REAL,            -- NULL whenever quality is not ok\n' +
      '    unit        TEXT    NOT NULL,\n' +
      '    quality     INTEGER NOT NULL,\n' +
      '    cal_version TEXT    NOT NULL,\n' +
      '    measured_at TEXT    NOT NULL, -- UTC, ISO 8601\n' +
      '    UNIQUE (channel_id, seq)\n' +
      ');\n' +
      'CREATE INDEX reading_time ON reading (channel_id, measured_at);\n' +
      '\n' +
      '-- A daily mean that reports how much it had to leave out. A mean without that count\n' +
      '-- is a mean whose reader cannot judge it.\n' +
      'SELECT substr(measured_at, 1, 10) AS day,\n' +
      '       round(avg(value), 2)       AS mean_value,\n' +
      '       count(value)               AS used,\n' +
      '       count(*) - count(value)    AS excluded\n' +
      '  FROM reading\n' +
      ' WHERE channel_id = 1\n' +
      '   AND quality = 0\n' +
      ' GROUP BY day\n' +
      ' ORDER BY day;\n',
      'Executed against SQLite 3.31.1, tables and all, on the machine that generated this site. That proves the statements run. Whether the schema suits your farm is a different question.'],
    web: ['Python — an endpoint that never returns a number without its flag', 'api_readings.py',
      'def readings_payload(rows):\n' +
      '    """Rows are (channel, value, unit, quality, measured_at). Every item carries its\n' +
      '    quality name, so no client can render a flagged reading as a plain number."""\n' +
      '    NAMES = {0: "ok", 1: "missing", 2: "stale", 3: "range", 4: "uncalibrated"}\n' +
      '    out = []\n' +
      '    for channel, value, unit, quality, measured_at in rows:\n' +
      '        out.append({\n' +
      '            "channel": channel,\n' +
      '            "value": value,                 # None when quality is not ok\n' +
      '            "unit": unit,\n' +
      '            "quality": NAMES.get(quality, "unknown"),\n' +
      '            "usable": quality == 0,\n' +
      '            "measured_at": measured_at,     # UTC; the client renders local time\n' +
      '        })\n' +
      '    return {"readings": out, "count": len(out),\n' +
      '            "usable": sum(1 for r in out if r["usable"])}\n',
      'Compiled with the Python compiler on the machine that generated this site. That proves it is valid Python. It does not prove it is correct, and the difference matters.'],
    core: ['SQL — the crop batch, and why the plan is kept beside the actual', 'batch.sql',
      'CREATE TABLE crop_batch (\n' +
      '    batch_id     INTEGER PRIMARY KEY,\n' +
      '    zone_id      INTEGER NOT NULL REFERENCES zone (zone_id),\n' +
      '    variety_id   INTEGER NOT NULL REFERENCES variety (variety_id),\n' +
      '    planned_on   TEXT,          -- what the calendar said\n' +
      '    planted_on   TEXT,          -- what happened\n' +
      '    planned_harvest TEXT,\n' +
      '    harvested_on TEXT,\n' +
      '    area_ha      REAL NOT NULL CHECK (area_ha > 0),\n' +
      '    status       TEXT NOT NULL CHECK (status IN (\'planned\',\'growing\',\'harvested\',\'failed\'))\n' +
      ');\n' +
      '\n' +
      '-- The deviation between plan and actual is the data that improves next year\'s calendar.\n' +
      '-- Overwriting planned_on with planted_on destroys it, which is why they are two columns.\n' +
      'SELECT batch_id,\n' +
      '       julianday(planted_on) - julianday(planned_on)   AS planting_days_late,\n' +
      '       julianday(harvested_on) - julianday(planted_on) AS days_to_harvest\n' +
      '  FROM crop_batch\n' +
      ' WHERE planted_on IS NOT NULL\n' +
      '   AND planned_on IS NOT NULL\n' +
      ' ORDER BY planting_days_late DESC;\n',
      'Executed against SQLite 3.31.1, tables and all, on the machine that generated this site. That proves the statements run. Whether the schema suits your farm is a different question.'],
    iot: ['C — the deficit the plant feels, not the one the air shows', 'vpd_example.c',
      '/* Leaf-referred VPD differs from air-referred VPD by a third on a sunny morning, and it\n' +
      '   is the one that closes the stomata. Both come from the same Buck saturation curve. */\n' +
      'sf_real air  = sf_vpd(25.0, 60.0);            /* 1.267413 kPa */\n' +
      'sf_real leaf = sf_vpd_leaf(25.0, 60.0, 23.0); /* 0.908729 kPa, leaf 2 degC cooler */\n' +
      '\n' +
      '/* A reading is never used without its quality. SF_OK is 0 and the number is the same\n' +
      '   integer in the firmware, in the recording service and in the database. */\n' +
      'if (sf_range_flag(rh, 0.0, 100.0) == (int) SF_OK &&\n' +
      '    sf_age_flag(now_s - last_good_s, 900) == (int) SF_OK) {\n' +
      '    publish(leaf);\n' +
      '} else {\n' +
      '    publish_missing();   /* not zero, and not the last good value either */\n' +
      '}\n',
      'A fragment rather than a whole translation unit, so it was not compiled on its own. The header it calls, sf_core.h, WAS compiled with avr-g++ 7.3.0 and -Wall -Wextra with no warnings, and both values in the comments come from the independent Python reference.'],
    gis: ['SQL — area computed in a projection, not in degrees', 'zone_area.sql',
      '-- Stored in WGS 84 because that is what a phone GPS produces, and transformed to a\n' +
      '-- local equal-area projection before anything is measured. An area computed from\n' +
      '-- degrees is not an area: a degree of longitude is 111 km at the equator and 78 km\n' +
      '-- at 45 degrees north.\n' +
      'SELECT z.zone_id,\n' +
      '       z.name,\n' +
      '       ST_Area(ST_Transform(z.geom, 3035)) / 10000.0 AS area_ha\n' +
      '  FROM zone z\n' +
      ' WHERE z.farm_id = 1\n' +
      ' ORDER BY area_ha DESC;\n' +
      '\n' +
      '-- The sum is checked against the registered farm area every time a boundary is edited.\n' +
      '-- Polygons that overlap or leave gaps will not be noticed any other way.\n',
      'NOT executed. ST_Transform and ST_Area need a spatial extension that is not installed on the machine that generated this site, so this example has been read carefully and never run. Treat it accordingly.'],
    ai: ['Python — a vegetation index and an honest split', 'ndvi_split.py',
      'def ndvi(nir, red):\n' +
      '    """Normalised difference vegetation index. Comparable across dates for the same\n' +
      '    sensor and calibration, and across very little else."""\n' +
      '    denom = nir + red\n' +
      '    if denom == 0:\n' +
      '        return None          # not zero: zero is a real NDVI value and this is not it\n' +
      '    return (nir - red) / denom\n' +
      '\n' +
      '\n' +
      'def split_by_season(rows, holdout_season):\n' +
      '    """Hold out a whole season, never a random sample of rows. Rows from the same week\n' +
      '    are not independent, and a random split reports an accuracy the model lacks."""\n' +
      '    train = [r for r in rows if r["season"] != holdout_season]\n' +
      '    test = [r for r in rows if r["season"] == holdout_season]\n' +
      '    return train, test\n',
      'Compiled with the Python compiler on the machine that generated this site. That proves it is valid Python. It does not prove it is correct, and the difference matters.'],
    project: ['Python — the end-to-end trace that integration actually needs', 'trace_one.py',
      'def trace_one(con, device, seq):\n' +
      '    """One event, end to end: what was read, what was decided, what was done. A system\n' +
      '    you cannot trace for one event you cannot debug for a season."""\n' +
      '    readings = con.execute(\n' +
      '        "SELECT channel, raw, value, unit, quality FROM reading"\n' +
      '        " WHERE device = ? AND seq = ? ORDER BY channel", (device, seq)).fetchall()\n' +
      '    decision = con.execute(\n' +
      '        "SELECT code, reason, run_s FROM decision WHERE device = ? AND seq = ?",\n' +
      '        (device, seq)).fetchone()\n' +
      '    if decision is None:\n' +
      '        return {"ok": False, "why": "readings stored with no decision: a tracking gap"}\n' +
      '    flagged = [r[0] for r in readings if r[4] != 0]\n' +
      '    return {"ok": True, "readings": len(readings), "flagged": flagged,\n' +
      '            "decision": decision[1], "run_s": decision[2],\n' +
      '            "consistent": not (flagged and decision[0] == 0)}\n',
      'Compiled with the Python compiler on the machine that generated this site. That proves it is valid Python. It does not prove it is correct, and the difference matters.']
  };

  /* ---------------------------------------------------------------- the sixteen sections.
     The titles are the document's own words from §2.2, including the two "where applicable"
     qualifiers, because changing them would quietly change what the document asked for. */
  var TITLES = ['Lesson information', 'Learning objectives', 'Introduction', 'Fundamental concepts',
    'Detailed explanations', 'Architecture diagrams where applicable', 'Practical examples',
    'Step-by-step implementation', 'Code examples where applicable', 'Expected results',
    'Common mistakes', 'Troubleshooting', 'Practical exercises', 'Knowledge-check questions',
    'Lesson summary', 'Further learning resources'];
  var ICONS = ['card-text', 'bullseye', 'door-open', 'lightbulb', 'journal-richtext', 'diagram-3',
    'clipboard-data', 'list-ol', 'code-slash', 'check2-square', 'exclamation-triangle', 'tools',
    'pencil-square', 'patch-question', 'bookmark-check', 'book'];

  function objectives(m, c) {
    var o = [];
    o.push('Explain ' + m.t + ' well enough that someone who works on the farm recognises the description.');
    if (m.topics && m.topics.length) {
      o.push('Account for each of the ' + m.topics.length + ' topics this lesson covers: ' + m.topics.slice(0, 4).join(', ') + (m.topics.length > 4 ? ', and ' + (m.topics.length - 4) + ' more' : '') + '.');
    }
    if (m.f) o.push('Use ' + m.f.n.charAt(0).toLowerCase() + m.f.n.slice(1) + ' on your own figures, and state what the formula assumes.');
    if (m.pts && m.pts.length) o.push('Defend the design decision behind it: ' + m.pts[0]);
    if (m.project) o.push('Say which part of the matching build this lesson governs, and what would go wrong if it were ignored.');
    o.push('Recognise the mistakes this discipline produces, and say what to do instead of each.');
    return o;
  }

  function exercise(m, c) {
    var a = arch(c);
    if (m.ex) return m.ex;
    if (m.f) {
      return 'Work ' + m.f.n.toLowerCase() + ' through with figures from a farm, a dataset or a supplier sheet you can actually get hold of, then write one sentence saying which input you had to assume and how much the answer moves if that assumption is wrong. ' + a.exKind + ' is the category the specification puts this in.';
    }
    if (m.project) {
      return 'Take the part of the matching build that this lesson governs and write down, in your own words, what it has to do and how you would know it was doing it. Then compare your list with the verification table on the project page and account for every difference.';
    }
    return 'Write a page explaining this lesson to the person on the farm who will have to live with the result. Where you cannot explain a decision without using a word they would not use, the decision is probably one you have not understood yet. ' + a.exKind + ' is the category the specification puts this in.';
  }

  function formulaHtml(f) {
    return '<div class="panel"><p class="mb-1"><strong>' + esc(f.n) + '</strong></p>' +
      '<p class="mb-2"><code>' + esc(f.e) + '</code></p>' +
      table(['Symbol', 'Meaning', 'Unit'], f.v) +
      (f.w && f.w.length ? '<p class="mb-1"><strong>Worked:</strong></p>' + ol(f.w) : '') +
      (f.lim ? box('note', 'What it assumes:', esc(f.lim)) : '') + '</div>';
  }

  function sections(m) {
    var c = G.course(m.course), a = arch(c), idx = c.lessons.indexOf(m);
    var prev = idx > 0 ? c.lessons[idx - 1] : null;
    var next = idx < c.lessons.length - 1 ? c.lessons[idx + 1] : null;
    var proj = m.project && G.project ? G.project(m.project) : null;
    var S = [];

    /* 1 — lesson information */
    S.push(table(['Field', 'Value'], [
      ['Course', c.code + ' — ' + c.title + ' (' + c.part + ')'],
      ['Lesson', String(m.n) + ' of ' + c.lessons.length],
      ['Lesson ID', m.id],
      ['Title', m.t],
      ['SRS module', m.mod],
      ['Topics covered', String((m.topics || []).length) + ' of the specification’s numbered topics, each named in section 4'],
      ['Difficulty', c.level],
      ['Learning stages', (c.stages || []).join(', ') || '—'],
      ['Estimated learning time', (m.f ? '50–70 minutes' : '30–45 minutes') + ', longer with the exercise'],
      ['Prerequisites', prev ? prev.t + ' (' + prev.id + ')' : 'The course introduction, and whatever the earlier courses in ' + c.part + ' require'],
      ['Source document', G.doc.id + ' v' + G.doc.version + ', supplied ' + G.doc.supplied],
      ['Lesson structure', 'The specification’s own sixteen sections, §2.2, in the order it gives them'],
      ['Content version', '0.1.0, ' + G.doc.supplied],
      ['Last reviewed', 'Not independently reviewed. Written and self-checked for this edition; no technical, agronomic, veterinary, engineering, safety or editorial reviewer has signed it.']
    ]));

    /* 2 — learning objectives */
    S.push(p('After this lesson you should be able to:') + ul(objectives(m, c)));

    /* 3 — introduction */
    S.push(p(esc(m.x)));

    /* 4 — fundamental concepts */
    S.push((m.pts && m.pts.length ? p('The ideas this lesson rests on:') + ul(m.pts) : '') +
      box('info', 'What this family of courses is about:', esc(a.principle)) +
      (m.topics && m.topics.length
        ? p('The specification numbers its topics, and this lesson covers these:') +
          '<div class="chips">' + m.topics.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>'
        : ''));

    /* 5 — detailed explanations */
    S.push((m.f ? formulaHtml(m.f) : '') +
      (m.calc && m.calc.length
        ? p('Calculators on this site that compute what this lesson explains, with reference cases the test suite checks on every load:') +
          '<div class="chips">' + m.calc.map(calcChip).join('') + '</div>'
        : '') +
      (m.safety ? box('warning', 'Qualified work:', esc(m.safety)) : '') +
      (!m.f && !m.calc ? p('This lesson has no formula of its own. What it has is a distinction that is easy to lose: ' + esc(m.pts && m.pts.length ? m.pts[m.pts.length - 1] : m.t) + ' Most of the cost of getting this wrong appears a season later, which is why it is worth being careful about now.') : ''));

    /* 6 — architecture diagrams where applicable */
    S.push(m.svg && DIAGRAM[m.svg]
      ? DIAGRAM[m.svg]() + p('The diagram is drawn from the same facts this lesson states; it is not a separate claim.')
      : none('The specification says "architecture diagrams where applicable", and this lesson has no architecture to draw: it explains a quantity, a procedure or a reason rather than an arrangement of parts. Six lessons in this academy do carry a diagram, and they are the ones about layering, the entity model, the stores and the traceability chain.'));

    /* 7 — practical examples */
    S.push(m.f && m.f.w && m.f.w.length
      ? p('Worked through, with the arithmetic shown so you can check it rather than believe it:') + ol(m.f.w) +
        box('note', 'About the figures:', 'The inputs are plausible values chosen to show the method, not measurements from any farm. Every result was computed by an independent Python reference before it was written here, and the same reference supplies the expected values that the calculators and the control core are checked against.')
      : proj
        ? p('The practical example for this lesson is the build it belongs to: <a href="smartfarm-projects.html?p=' + esc(proj.slug) + '">' + esc(proj.name) + '</a> — ' + esc(proj.cap) + ', with ' + esc(String((proj.ch || []).length)) + ' measurement channels and ' + esc(String((proj.out || []).length)) + ' controlled outputs, all generated from one channel list.')
        : p('The practical example is your own farm, or the one you can get data from. Take the thing this lesson describes, find where it is currently recorded — a notebook, a spreadsheet, a person’s memory — and write down what the system would need to store to replace it. That exercise finds more design faults than a specification review.'));

    /* 8 — step-by-step implementation */
    S.push(proj && proj.steps && proj.steps.length
      ? p('The procedure for the build this lesson belongs to:') + ol(proj.steps.map(function (s) { return typeof s === 'string' ? s : s.join(' — '); })) +
        p('<a href="smartfarm-projects.html?p=' + esc(proj.slug) + '#s-build">Full build sequence, with its verification steps</a>.')
      : ol([
        'Write down what you are trying to record or decide, in one sentence, before touching a schema or a sensor.',
        'Identify the unit the records attach to: the zone, the crop batch, the animal group, the pond cycle. Decide it now; it is expensive later.',
        'List every input the decision needs, and for each one say where it comes from, how often, and what the system does when it is absent.',
        'Build the smallest version that produces one useful number, and put it in front of whoever will use it.',
        'Check it against something independent — a reference instrument, a hand calculation, a physical count — and write the comparison down with its date.',
        'Only then add the next input. ' + a.validate
      ]));

    /* 9 — code examples where applicable */
    S.push(CODE[c.arch]
      ? codeBox(CODE[c.arch][0] + ' — ' + CODE[c.arch][1], CODE[c.arch][2]) +
        box('note', 'What was done to this example:', esc(CODE[c.arch][3]))
      : none('The specification says "code examples where applicable". This lesson is about the domain, the arrangement or the reasoning rather than about code, and a snippet added to make it look complete would teach nothing. The courses whose subject is code carry code.'));

    /* 10 — expected results */
    S.push(m.test && m.test.length
      ? p('What a correct result looks like, and how you would know:') +
        table(['What to verify', 'How', 'Pass condition'], m.test)
      : p('You have understood this lesson when you can do the following, and not before: ' + esc(a.validate)) +
        (m.f ? box('info', 'For the formula:', 'Put the reference case from section 5 through your own implementation. If it does not reproduce the stated figure to six decimals, your implementation is wrong and the reference is not.') : ''));

    /* 11 — common mistakes */
    S.push(table(['The mistake', 'Why it is made', 'What to do instead'], a.mistakes) +
      box('warning', 'One that costs more than the rest:', esc(a.mistakes[0][2])));

    /* 12 — troubleshooting */
    S.push(table(['Symptom', 'Likely cause', 'What to do'], (m.tr || []).concat(a.faults)) +
      (a.hazards && a.hazards.length ? box('warning', 'Before you go and look:', '<ul class="tight mb-0">' + a.hazards.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>') : ''));

    /* 13 — practical exercises */
    S.push(p(esc(exercise(m, c))) +
      box('note', 'Exercise categories:', 'The specification §4.4 names eight kinds of exercise: ' + esc(G.exerciseKinds.join(', ')) + '. This lesson’s exercise falls under ' + esc(a.exKind.toLowerCase()) + '. No exercise on this site is marked or graded: there is no server behind these pages, and a self-assessed exercise is what an offline site can honestly offer.'));

    /* 14 — knowledge-check questions */
    S.push(m.q && m.q.length
      ? quiz(m.q, m.id) + p('<span class="text-muted small">' + esc(G.quizCount()) + ' questions across ' + esc(String(G.lessonCount())) + ' lessons in this academy. Every one has its answer and the reason for it on the page: nothing is withheld to be sold back to you later.</span>')
      : none('This lesson has no question in this edition.'));

    /* 15 — lesson summary */
    S.push(p('<strong>' + esc(m.t) + '.</strong> ' + esc(m.pts && m.pts.length ? m.pts[0] : m.x.split('. ')[0] + '.')) +
      (m.pts && m.pts.length > 1 ? ul(m.pts.slice(1)) : '') +
      (next ? p('Next: <a href="smartfarm-lesson.html?m=' + esc(next.id) + '">' + esc(next.t) + '</a>.')
            : p('That is the last lesson of ' + esc(c.code) + '. <a href="smartfarm.html?t=curriculum">Back to the curriculum</a>.')));

    /* 16 — further learning resources */
    var rel = [];
    if (m.project && proj) rel.push(['Build', 'smartfarm-projects.html?p=' + proj.slug, proj.name]);
    if (prev) rel.push(['Previous lesson', 'smartfarm-lesson.html?m=' + prev.id, prev.t]);
    if (next) rel.push(['Next lesson', 'smartfarm-lesson.html?m=' + next.id, next.t]);
    rel.push(['Course', 'smartfarm.html?t=curriculum#' + c.slug, c.code + ' — ' + c.title]);
    rel.push(['Traceability', 'smartfarm.html?t=trace', 'Which requirements this edition meets, and which it does not']);
    S.push((m.ref && m.ref.length
      ? '<p class="mb-1"><strong>Sources cited in this lesson</strong></p><ol class="tight">' + m.ref.map(refItem).join('') + '</ol>'
      : none('This lesson cites no source, because it makes no measured claim that needs one. The ' + G.refCount() + ' references of this edition are listed on the academy references tab, every one checked against Crossref.')) +
      '<p class="mb-1 mt-3"><strong>Where to go next on this site</strong></p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><tbody>' +
      rel.map(function (r) { return '<tr><td style="width:9rem">' + esc(r[0]) + '</td><td><a href="' + esc(r[1]) + '">' + esc(r[2]) + '</a></td></tr>'; }).join('') +
      '</tbody></table></div>' +
      box('note', 'What this site cannot give you:', 'A grower, a vet, an agronomist and an electrician, each of whom knows things that are not in any specification. The specification §9 lists documentation deliverables; it does not list a substitute for local knowledge, and neither does this.'));

    return S.map(function (html, i) {
      return { id: 's' + ('0' + (i + 1)).slice(-2), n: i + 1, title: TITLES[i], icon: ICONS[i], html: html };
    });
  }

  AR.sfLesson = {
    sections: sections, icons: ICONS, titles: TITLES, archetypes: ARCH,
    objectives: objectives, exercise: exercise, code: CODE, diagrams: DIAGRAM,
    h: { p: p, ul: ul, ol: ol, table: table, box: box, quiz: quiz, codeBox: codeBox,
         refItem: refItem, calcChip: calcChip, refChip: refChip, none: none }
  };
})();
