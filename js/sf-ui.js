/* AgroRobot Academy — Smart Farm IIMS Academy pages: smartfarm.html (overview and ?c=course),
   smartfarm-lesson.html (?m=lesson, the sixteen-section lesson the SRS itself specifies),
   smartfarm-projects.html (index and ?p=project, with the generated engineering files) and
   smartfarm-spec.html (the specification itself, section by section, with what this edition does
   and does not do at each).
   Content comes from js/data-sf-srs.js, js/data-sf.js and js/data-sf-projects.js, the lessons from
   js/sf-lessons.js, the engineering files from js/sf-engineering.js and the verification record
   from js/data-sf-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, G = AR.sf, esc = AR.esc;
  if (!G || !AR.sfLesson) return;
  var L = AR.sfLesson, H = L.h, E = AR.sfEng;
  var ul = H.ul, table = H.table, box = H.box, none = H.none;
  var STATUS = { done: ['Done in this edition', 'ok'], partial: ['Partly done', 'warn'],
    todo: ['Not done here', 'muted'], server: ['Needs a server', 'info'], na: ['Does not apply here', 'muted'] };

  function crumbs(items) {
    return '<nav aria-label="breadcrumb"><ol class="breadcrumb">' + items.map(function (it, i) {
      return i === items.length - 1 ? '<li class="breadcrumb-item active">' + esc(it[0]) + '</li>'
        : '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>';
    }).join('') + '</ol></nav>';
  }
  function pill(st) { var s = STATUS[st] || [st, 'muted']; return '<span class="st-pill st-' + s[1] + '">' + esc(s[0]) + '</span>'; }
  function tabs(list) {
    return '<ul class="nav nav-pills gap-1 my-3 samea-tabs" role="tablist">' + list.map(function (t, i) {
      return '<li class="nav-item" role="presentation"><button class="nav-link' + (i ? '' : ' active') + '" data-bs-toggle="pill" data-bs-target="#t-' + t[0] + '" type="button" role="tab" aria-controls="t-' + t[0] + '"><i class="bi ' + t[2] + '"></i> ' + esc(t[1]) + '</button></li>';
    }).join('') + '</ul>';
  }
  function pane(id, html, first) { return '<div class="tab-pane fade' + (first ? ' show active' : '') + '" id="t-' + id + '" role="tabpanel">' + html + '</div>'; }
  function codeBox(title, lang, src, meta) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' + esc(lang) +
      (meta ? ' · <span class="text-secondary">' + esc(meta) + '</span>' : '') +
      '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy><i class="bi bi-clipboard"></i> Copy</button>' +
      AR.downloadBtnHtml(title) + '</span></div><pre><code>' + esc(src) + '</code></pre></div>';
  }
  function scrollToHash() {
    var hash = location.hash; if (!hash || hash.length < 2) return;
    var el = document.getElementById(hash.slice(1)); if (!el) return;
    setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 50);
  }
  function openHash() {
    var hash = location.hash; if (!hash || hash.length < 2) return;
    var el = document.getElementById(hash.slice(1)); if (!el) return;
    var p = el.classList.contains('tab-pane') ? el : $(el).closest('.tab-pane')[0];
    if (p) { var b = document.querySelector('[data-bs-target="#' + p.id + '"]'); if (b) window.bootstrap.Tab.getOrCreateInstance(b).show(); }
    if (p !== el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 200);
  }
  function openTabParam() {
    var t = AR.param('t'); if (!t) return;
    var b = document.querySelector('[data-bs-target="#t-' + t + '"]');
    if (b) window.bootstrap.Tab.getOrCreateInstance(b).show();
  }

  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches <em>' + esc(G.doc.name) + ' (' + esc(G.doc.abbr) + ')</em>, ' +
    esc(G.doc.type) + ' ' + esc(G.doc.id) + ' v' + esc(G.doc.version) + ', supplied ' + esc(G.doc.supplied) + ' with the status “' + esc(G.doc.status) + '”. ' +
    'Unlike the other specifications on this site, this one states its own lesson structure, so every lesson here is rendered under the document’s sixteen sections in the document’s order rather than under this site’s usual nineteen. ' +
    'The division of its forty-six modules into ten courses follows its own ten parts; every explanation, formula, worked example, exercise and question is written for this site, because the document supplies topic titles and no lesson text. ' +
    '<strong>Nothing here has been installed or measured:</strong> no greenhouse, field, pond or shed has been instrumented, no valve has opened, and no yield, water saving, accuracy or uptime figure on this site is a measurement.</div>';

  /* ---------------------------------------------------------------- overview tabs */
  function courseCard(c) {
    var q = c.lessons.reduce(function (a, m) { return a + (m.q || []).length; }, 0);
    var topics = c.lessons.reduce(function (a, m) { return a + (m.topics || []).length; }, 0);
    return '<div class="col"><section class="panel h-100" id="' + esc(c.slug) + '">' +
      '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + esc(c.icon) + '"></i></span>' +
      '<div><h3 class="h6 mb-0">' + esc(c.title) + '</h3>' +
      '<div class="small text-secondary"><code>' + esc(c.code) + '</code> · ' + esc(c.part) + ' · ' + c.lessons.length + ' lessons · ' + esc(c.level) + '</div></div></div>' +
      '<p class="small mb-2">' + esc(c.about) + '</p>' +
      '<div class="small text-secondary mb-2">' + topics + ' specification topics · ' + q + ' question' + (q === 1 ? '' : 's') + '</div>' +
      '<a class="btn btn-sm btn-light" href="smartfarm.html?c=' + esc(c.slug) + '"><i class="bi bi-arrow-right-short"></i> Open course</a>' +
      '</section></div>';
  }

  function overTab() {
    var b = G.builds;
    return '<div class="row g-3 mb-3">' +
      [['bi-mortarboard', G.courses.length + ' courses', G.lessonCount() + ' lessons across the document’s ten parts'],
        ['bi-list-ol', G.moduleCount() + ' modules', G.topicCount() + ' numbered topics, every one named in the lesson that covers it'],
        ['bi-calculator', '22 calculators', 'Each with reference cases the site test suite re-runs on every load'],
        ['bi-hammer', G.projectCount() + ' builds', G.projects.reduce(function (a, p) { return a + (p.ch || []).length; }, 0) + ' measurement channels and ' + G.projects.reduce(function (a, p) { return a + (p.out || []).length; }, 0) + ' controlled outputs in total']
      ].map(function (t) {
        return '<div class="col-md-6 col-xl-3"><section class="panel h-100"><span class="icon-tile"><i class="bi ' + t[0] + '"></i></span>' +
          '<h3 class="h6 mt-2 mb-1">' + esc(t[1]) + '</h3><p class="small mb-0">' + esc(t[2]) + '</p></section></div>';
      }).join('') + '</div>' +
      '<h2 class="h5">What the system is</h2>' +
      '<p>' + esc(G.vision) + '</p>' +
      '<h2 class="h5 mt-4">What the course sets out to do</h2>' +
      '<p>The specification lists eighteen objectives in §1.2. They are the document’s own words:</p>' + ul(G.objectives) +
      '<h2 class="h5 mt-4">Who it is for</h2>' +
      '<div class="chips">' + G.audience.map(function (a) { return '<span class="chip">' + esc(a) + '</span>'; }).join('') + '</div>' +
      '<p class="mt-3">' + esc(G.prereq) + '</p>' +
      '<h2 class="h5 mt-4">The reference farm every build assumes</h2>' +
      table(['Aspect', 'Value'], [['Area and structures', G.farm.area], ['Water supply', G.farm.supply],
        ['Distances', G.farm.span], ['Sampling', G.farm.sample]]) +
      box('warning', 'It is a teaching figure.', esc(G.farm.note)) +
      (b ? '<h2 class="h5 mt-4">What was actually run</h2>' +
        table(['Check', 'Result'], [
          ['Control cores compiled for AVR', b.summary.coresCompiled + ' of ' + b.summary.projects + ', with ' + b.summary.coreWarnings + ' warnings'],
          ['Python files byte-compiled', String(b.summary.pythonByteCompiled)],
          ['Formula self-test checks', b.summary.selftestChecks + ' checks, ' + b.summary.selftestFailures + ' failures'],
          ['Replay into real SQLite', b.summary.replayRowsWritten + ' rows written, ' + b.summary.duplicatesRefused + ' duplicates refused on retry'],
          ['ESP32 firmware compiled', String(b.summary.firmwareCompiled) + ' — there is no Xtensa toolchain on the machine that generated this'],
          ['Host C++ tests run', String(b.summary.hostTestsRun) + ' — there is no host C++ compiler either'],
          ['ngspice decks simulated', String(b.summary.decksSimulated)],
          ['KiCad netlists imported', String(b.summary.netlistsImported)],
          ['FreeCAD macros opened', String(b.summary.macrosOpened)],
          ['Hardware built', String(b.summary.hardwareBuilt)],
          ['Farms instrumented', String(b.summary.farmsInstrumented)]
        ]) +
        '<p class="small"><a href="smartfarm.html?t=builds">The whole verification record, project by project, with the hash of every file</a>.</p>' : '');
  }

  function curriculumTab() {
    return '<h2 class="h5">Ten courses, ' + G.lessonCount() + ' lessons</h2>' +
      '<p>The curriculum follows the specification’s own ten parts, in its order: the agricultural domain first, then programming, databases, the web, the farm management modules themselves, the hardware, the spatial layer, the models, engineering practice and finally the capstone. Part V is the largest because the domain modules are what the system is for; everything before it exists to build them and everything after to make them survive a season.</p>' +
      box('note', 'About the scale of this edition.', esc(G.standard.counts)) +
      '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 my-3">' + G.courses.map(courseCard).join('') + '</div>' +
      '<h3 class="h6 mt-4">Every lesson</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Course</th><th>#</th><th>Lesson</th><th>SRS module</th><th class="text-center">Topics</th><th class="text-center">Questions</th><th>Build</th></tr></thead><tbody>' +
      G.courses.map(function (c) {
        return c.lessons.map(function (m, i) {
          return '<tr>' + (i === 0 ? '<td rowspan="' + c.lessons.length + '" class="align-top small fw-semibold"><a href="smartfarm.html?c=' + esc(c.slug) + '">' + esc(c.code) + '</a><div class="text-secondary fw-normal">' + esc(c.part) + '</div></td>' : '') +
            '<td class="text-secondary small">' + m.n + '</td>' +
            '<td class="small"><a href="smartfarm-lesson.html?m=' + esc(m.id) + '">' + esc(m.t) + '</a><div class="text-secondary"><code>' + esc(m.id) + '</code></div></td>' +
            '<td class="small text-secondary">' + esc(m.mod) + '</td>' +
            '<td class="text-center small">' + (m.topics || []).length + '</td>' +
            '<td class="text-center small">' + (m.q || []).length + '</td>' +
            '<td class="small">' + (m.project ? '<a href="smartfarm-projects.html?p=' + esc((G.project(m.project) || {}).slug) + '">' + esc(m.project) + '</a>' : '<span class="text-secondary">—</span>') + '</td></tr>';
        }).join('');
      }).join('') + '</tbody></table></div>';
  }

  function stagesTab() {
    return '<h2 class="h5">Twelve learning stages</h2>' +
      '<p>Section 2.1 of the specification sets out a twelve-stage progression, and §3 sets out ten curriculum parts. They do not map one to one, and this edition keeps both rather than forcing them together: the courses follow the ten parts, and every course records which stages it covers.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Stage</th><th>What it covers</th><th>Courses in this edition</th></tr></thead><tbody>' +
      G.stages.map(function (s) {
        var cs = G.courses.filter(function (c) { return (c.stages || []).indexOf(s[0]) >= 0; });
        return '<tr><td class="small fw-semibold text-nowrap">' + esc(s[0]) + '</td><td class="small">' + esc(s[1]) + '</td>' +
          '<td class="small">' + (cs.length ? cs.map(function (c) { return '<a href="smartfarm.html?c=' + esc(c.slug) + '">' + esc(c.code) + '</a>'; }).join(', ') : '<span class="text-secondary">—</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h3 class="h6 mt-4">The sixteen sections of every lesson</h3>' +
      '<p>' + esc(G.structureNote) + '</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:4rem">#</th><th>Section, in the document’s own words</th><th>What this edition puts there</th></tr></thead><tbody>' +
      G.structure.map(function (s, i) {
        var what = [
          'A table: course, lesson number, identifier, the SRS module it comes from, the topic count, difficulty, estimated time, prerequisites, source, and the fact that nobody has reviewed it.',
          'What you should be able to do afterwards, generated from the lesson’s own topics, formula and design points.',
          'Why the subject exists and what breaks without it.',
          'The ideas the lesson rests on, the course family’s governing principle, and every one of the specification’s numbered topics this lesson covers.',
          'The formula with its symbols, units, worked example and what it assumes; the calculators that compute it; and any qualified-work warning.',
          'A drawn SVG where the lesson is about an arrangement of parts. Six lessons have one; the rest say plainly that they have no architecture to draw.',
          'A worked example with the arithmetic shown, or the build this lesson governs, or the farm record it would replace.',
          'The build sequence where there is one, otherwise the order in which to approach this kind of work without having to undo it.',
          'A checked code example for the courses whose subject is code. Each one states what was done to it: compiled, executed, or neither.',
          'What a correct result looks like and how you would know — a verification table where the lesson has one, otherwise the test the learner can apply to themselves.',
          'The mistakes this discipline actually produces, why they are made, and what to do instead.',
          'Symptom, likely cause and action, plus the hazards that belong to the subject rather than to a procedure.',
          'One exercise, in one of the specification’s eight categories, that uses figures you can actually obtain.',
          'Multiple-choice questions with the answer and the reason for it on the page.',
          'The lesson in a sentence, then its design points, then the next lesson.',
          'The sources this lesson cites with their Crossref-checked metadata, and where to go next on this site.'
        ][i];
        return '<tr><td class="text-secondary small">' + (i + 1) + '</td><td class="small fw-semibold">' + esc(s) + '</td><td class="small">' + esc(what) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function projectsTab() {
    return '<h2 class="h5">Seven builds</h2>' +
      '<p>One per place the reference farm has to be measured or controlled: the greenhouse climate, an open-field station, the irrigation and fertigation controller, the long-range gateway, the pond, the livestock shed, and the farm server that holds the record. Each is generated from its own channel list, so the firmware, the netlist, the wiring table, the pin table, the CSV header and the bill of materials cannot drift apart.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Build</th><th>Role</th><th>Level</th><th>Time</th><th class="text-center">In</th><th class="text-center">Out</th><th class="text-center">Steps</th><th class="text-center">Tests</th></tr></thead><tbody>' +
      G.projects.map(function (p) {
        return '<tr><td class="fw-semibold"><a href="smartfarm-projects.html?p=' + esc(p.slug) + '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' +
          '<div class="small text-secondary"><code>' + esc(p.id) + '</code> · ' + esc(p.kind) + '</div></td>' +
          '<td class="small">' + esc(p.cap) + '</td><td class="small">' + esc(p.level) + '</td><td class="small">' + esc(p.weeks) + '</td>' +
          '<td class="text-center small">' + (p.ch || []).length + '</td><td class="text-center small">' + (p.out || []).length + '</td>' +
          '<td class="text-center small">' + p.steps.length + '</td><td class="text-center small">' + p.tests.length + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('info', 'How the seven fit together.', esc(G.projectNote)) +
      box('warning', 'Teaching designs, not construction drawings.', 'Nothing here has been built, wired, powered or installed. No file has been checked by an electrician, a structural engineer or a safety assessor. The channel lists, the pin assignments and the generated code are internally consistent with each other, and that is the whole of the claim.');
  }

  function platformTab() {
    var l = G.lms;
    return '<h2 class="h5">What the specification asks the platform to do</h2>' +
      '<p>Section 5 describes a learning management system: progress tracking, quiz scoring, grading weights, certificates. This site is a folder of files opened by double-clicking, with no server and no account, so some of that is met, some is met differently, and some is not met at all. The table says which is which rather than leaving it to be discovered.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Requirement group</th><th>What the document asks for</th><th>Here</th></tr></thead><tbody>' +
      [['Dashboard', l.dashboard, 'server', 'Counts of modules and lessons are on this page and are computed from the data. Per-learner completion, position and results need an account, and there is no account.'],
        ['Search', l.search, 'done', 'The site search indexes every course, lesson, topic, calculator and project across all academies, and runs entirely in the browser.'],
        ['Exercise types', l.exercises, 'partial', 'Multiple-choice questions are implemented with their answers shown. Programming, SQL, calculation and laboratory exercises are set as written exercises for you to do; nothing is submitted, marked or checked.'],
        ['Assessment', l.assessment, 'todo', 'No quiz is scored, no project is assessed, no examination exists and no certificate is issued. A certificate from a static page would be worth nothing and it is better not to print one.'],
        ['Progress tracking', l.progress, 'todo', 'Nothing is stored between visits. There is no profile to store it in and nothing here writes to your machine.']
      ].map(function (r) {
        return '<tr><td class="small fw-semibold">' + esc(r[0]) + '<div class="mt-1">' + pill(r[2]) + '</div></td>' +
          '<td class="small">' + r[1].map(esc).join(', ') + '</td><td class="small">' + esc(r[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h3 class="h6 mt-4">The grading scheme it specifies</h3>' +
      table(['Component', 'Weight'], l.grading) +
      box('warning', 'Not implemented.', esc(l.pass) + ' Nothing on this site computes a score, so no learner can pass or fail it here. ' + esc(G.lmsNote)) +
      '<h3 class="h6 mt-4">Navigation the document asks for</h3>' +
      '<div class="chips">' + G.navigation.map(function (n) { return '<span class="chip">' + esc(n) + '</span>'; }).join('') + '</div>' +
      '<p class="mt-3 small">' + esc(G.navigationNote) + '</p>' +
      '<h3 class="h6 mt-4">Content management</h3>' +
      '<p>Section 8 asks for an authoring interface with fifteen capabilities: ' + G.cms.map(esc).join(', ') + '.</p>' +
      box('note', 'How content is managed here instead.', esc(G.cmsNote)) +
      '<h3 class="h6 mt-4">Non-functional requirements</h3>' +
      G.nfr.map(function (n) {
        return '<h4 class="h6 mt-3">' + esc(n[0]) + '</h4>' + ul(n[1]);
      }).join('') +
      '<h3 class="h6 mt-4">Lesson metadata and content requirements</h3>' +
      '<div class="row g-3"><div class="col-md-4"><section class="panel h-100"><h4 class="h6">Metadata, §4.1</h4>' + ul(G.meta) + '</section></div>' +
      '<div class="col-md-4"><section class="panel h-100"><h4 class="h6">Content, §4.2</h4>' + ul(G.content) + '</section></div>' +
      '<div class="col-md-4"><section class="panel h-100"><h4 class="h6">Code examples, §4.3</h4>' + ul(G.codeReq) + '</section></div></div>' +
      box('note', 'About the code requirements.', esc(G.codeNote));
  }

  function standardTab() {
    return '<h2 class="h5">' + esc(G.standard.title) + '</h2>' +
      '<p>' + esc(G.standard.note) + '</p>' +
      box('info', 'Scale.', esc(G.standard.counts)) +
      '<h3 class="h6 mt-4">Deliverables the specification lists</h3>' +
      '<p>Section 9 names twenty-nine deliverables in three groups. Most of them are documents this edition does not produce, and the traceability tab says so item by item.</p>' +
      G.deliverables.map(function (d) {
        return '<h4 class="h6 mt-3">' + esc(d[0]) + '</h4>' + ul(d[1]);
      }).join('') +
      '<h3 class="h6 mt-4">What the document says completion means</h3>' +
      ul(G.completion) +
      box('warning', 'Nothing here is completed in that sense.', esc(G.completionNote || 'Completion as the document defines it requires assessment, submission and certification. None of those exists on a static site, and this edition issues nothing.')) +
      '<h3 class="h6 mt-4">Release criteria</h3>' + ul(G.release) +
      box('note', 'Against those criteria.', esc(G.releaseNote)) +
      '<h3 class="h6 mt-4">What reading the document carefully turned up</h3>' +
      '<p>Eight observations from working through the specification. They are not complaints: a specification that is internally inconsistent in a few places is a normal specification, and the useful thing is to record which way each inconsistency was resolved.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:18rem">Observation</th><th>What was done about it</th></tr></thead><tbody>' +
      G.review.map(function (r) { return '<tr><td class="small fw-semibold">' + esc(r[0]) + '</td><td class="small">' + esc(r[1]) + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
  }

  function traceTab() {
    var counts = { done: 0, partial: 0, todo: 0, server: 0, na: 0 };
    G.trace.forEach(function (t) { counts[t[2]] = (counts[t[2]] || 0) + 1; });
    return '<h2 class="h5">Traceability: every section of the specification against this edition</h2>' +
      '<p>' + G.trace.length + ' rows. ' + counts.done + ' done, ' + counts.partial + ' partly done, ' +
      (counts.server || 0) + ' needing a server, ' + (counts.todo || 0) + ' not done here, ' + (counts.na || 0) + ' not applicable. A requirement with no row is a requirement nobody checked, which is why every section of the document has one.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:5rem">Section</th><th style="width:16rem">Requirement</th><th style="width:9rem">Status</th><th>What was actually done</th></tr></thead><tbody>' +
      G.trace.map(function (t) {
        return '<tr><td class="small text-secondary">' + esc(t[0]) + '</td><td class="small fw-semibold">' + esc(t[1]) + '</td>' +
          '<td>' + pill(t[2]) + '</td><td class="small">' + esc(t[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function acceptanceTab() {
    var counts = { done: 0, partial: 0, todo: 0 };
    G.acceptance.forEach(function (a) { counts[a[1]] = (counts[a[1]] || 0) + 1; });
    return '<h2 class="h5">Course quality requirements, judged line by line</h2>' +
      '<p>The specification has no acceptance-criteria section. What it has is §7, fifteen requirements for what every course must be, and those are used here as the acceptance baseline because they are the closest thing the document offers to a test. ' +
      counts.done + ' met, ' + counts.partial + ' partly met, ' + (counts.todo || 0) + ' not met.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:18rem">The requirement, in the document’s words</th><th style="width:9rem">Met?</th><th>Honestly</th></tr></thead><tbody>' +
      G.acceptance.map(function (a) {
        return '<tr><td class="small fw-semibold">' + esc(a[0]) + '</td><td>' + pill(a[1]) + '</td><td class="small">' + esc(a[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('warning', 'The summary, stated plainly.', esc(G.acceptanceNote));
  }

  function buildsTab() {
    var b = G.builds;
    if (!b) return none('The verification record is not loaded.');
    return '<h2 class="h5">Build and verification record</h2>' +
      '<p>Generated by a script from what the tools reported, on ' + esc(b.date) + '. Every number below is the output of something that ran; the rows that say a thing was not done are the ones worth reading.</p>' +
      '<h3 class="h6 mt-4">Tools present on the machine that generated this</h3>' +
      table(['Tool', 'Version'], [["avr-g++", b.tools['avr-g++']], ['Python', b.tools.python],
        ['SQLite', b.tools.sqlite], ['Shell', b.tools.sh]]) +
      box('warning', 'Tools NOT present.', b.tools.missing.map(esc).join(' · ') + '. Every claim on this site is bounded by that list.') +
      '<h3 class="h6 mt-4">Totals</h3>' +
      table(['Measure', 'Value'], [
        ['Projects', String(b.summary.projects)],
        ['Files generated', b.summary.filesGenerated + ' files, ' + b.summary.bytesGenerated.toLocaleString() + ' bytes'],
        ['SHA-256 agreement between Python and this page’s own implementation', b.summary.hashesAgreeing + ' of ' + b.summary.filesGenerated],
        ['Control cores compiled for AVR', b.summary.coresCompiled + ', with ' + b.summary.coreWarnings + ' warnings'],
        ['Python files byte-compiled', String(b.summary.pythonByteCompiled)],
        ['Formula and decision self-test checks', b.summary.selftestChecks + ' checks, ' + b.summary.selftestFailures + ' failures'],
        ['Replays run against real SQLite', String(b.summary.replaysRun)],
        ['Rows written by those replays', b.summary.replayRowsWritten.toLocaleString()],
        ['Duplicate rows refused on retry', b.summary.duplicatesRefused.toLocaleString()],
        ['Install scripts checked with sh -n', String(b.summary.installScriptsChecked)],
        ['Netlists checked for balanced parentheses', String(b.summary.netlistsBalanced)],
        ['Firmware compiled', String(b.summary.firmwareCompiled)],
        ['Host C++ tests run', String(b.summary.hostTestsRun)],
        ['ngspice decks simulated', String(b.summary.decksSimulated)],
        ['KiCad netlists imported', String(b.summary.netlistsImported)],
        ['FreeCAD macros opened', String(b.summary.macrosOpened)],
        ['Install scripts executed', String(b.summary.installScriptsRun)],
        ['systemd units loaded', String(b.summary.unitsLoaded)],
        ['Hardware built', String(b.summary.hardwareBuilt)],
        ['Farms instrumented', String(b.summary.farmsInstrumented)]
      ]) +
      '<h3 class="h6 mt-4">Project by project</h3>' +
      G.projects.map(function (p) {
        var r = b.projects[p.id];
        if (!r) return '';
        return '<section class="panel mb-3" id="build-' + esc(p.id) + '"><h4 class="h6"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.id) + ' — ' + esc(p.name) + '</h4>' +
          '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:12rem">Artefact</th><th style="width:7rem">Bytes</th><th>What was done, and what was not</th><th style="width:16rem">SHA-256</th></tr></thead><tbody>' +
          [['Enclosure macro', r.cad.file, r.cad.bytes, (r.cad.pyCompiled ? 'Checked as Python with py_compile. ' : 'py_compile FAILED. ') + r.cad.why, r.cad.sha256],
            ['Netlist', r.net.file, r.net.bytes, (r.net.parensBalanced ? 'Parentheses balanced. ' : 'Parentheses NOT balanced. ') + r.net.why, r.net.sha256],
            ['Simulation deck', r.sim.file, r.sim.bytes, r.sim.why, r.sim.sha256],
            ['Control core', r.core.file, r.core.bytes, (r.core.compiled ? 'COMPILED with ' + r.core.cmd + ', ' + r.core.warnings + ' warnings. ' : 'Compilation FAILED. ') + 'The check translation unit takes the address of every function, so nothing was discarded as an unused static.', r.core.sha256],
            ['Host test', r.core.testFile, r.core.testBytes, r.core.testWhy, r.core.testSha256],
            ['ESP32 firmware', r.fw.file, r.fw.bytes, r.fw.why, r.fw.sha256],
            ['Recording service', r.service.file, r.service.bytes, (r.service.pyCompiled ? 'Byte-compiled. ' : 'Byte-compile FAILED. ') +
              'Self-test ' + r.service.selftestChecks + ' checks, ' + r.service.selftestFailures + ' failures. ' +
              'Replay of ' + r.service.replaySamples + ' samples wrote ' + r.service.replayRows + ' rows, refused ' + r.service.replayDupRetry + ' duplicates on the retry, and kept ' + r.service.replayMissingKept + ' missing readings as missing rather than as zero. ' +
              (r.service.replayOk ? 'The replay audit passed.' : 'THE REPLAY AUDIT FAILED.'), r.service.sha256],
            ['Install script', r.install.file, r.install.bytes, (r.install.shnOk ? 'sh -n clean. ' : 'sh -n FAILED. ') + r.install.why, r.install.sha256],
            ['systemd unit', r.install.unitFile, '—', r.install.unitWhy, r.install.unitSha256]
          ].map(function (row) {
            return '<tr><td class="small fw-semibold">' + esc(row[0]) + '<div class="text-secondary fw-normal"><code>' + esc(row[1]) + '</code></div></td>' +
              '<td class="small text-secondary">' + esc(String(row[2])) + '</td><td class="small">' + esc(row[3]) + '</td>' +
              '<td class="small text-secondary" style="word-break:break-all"><code>' + esc(row[4]) + '</code></td></tr>';
          }).join('') + '</tbody></table></div>' +
          '<details class="mt-2"><summary class="small">The replay output as it was printed</summary><pre class="mb-0 mt-2"><code>' + esc(r.service.replayReport) + '</code></pre></details>' +
          '</section>';
      }).join('');
  }

  function refsTab() {
    return '<h2 class="h5">' + G.refCount() + ' sources</h2>' +
      '<p>' + esc(G.refNote) + '</p>' +
      '<ol class="tight">' + Object.keys(G.refs).sort().map(function (k) { return H.refItem(k); }).join('') + '</ol>';
  }

  /* ---------------------------------------------------------------- overview page */
  function overview() {
    $('#content').html(
      crumbs([['Home', 'index.html'], ['Smart Farm IIMS Academy', '']]) +
      '<h1 class="mb-1">Smart Farm Integrated Information Management System</h1>' +
      '<p class="lead">A whole farm as one record: the greenhouse, the field, the pond, the shed, the store and the books, with the sensors that feed them and the arithmetic that makes the records worth keeping. ' +
      G.courses.length + ' courses, ' + G.lessonCount() + ' lessons, ' + G.projectCount() + ' builds and 22 calculators, from the specification ' + esc(G.doc.id) + ' v' + esc(G.doc.version) + '.</p>' +
      NOTICE +
      tabs([['over', 'Overview', 'bi-grid-1x2'], ['curriculum', 'Curriculum', 'bi-mortarboard'],
        ['stages', 'Stages and lesson format', 'bi-signpost-split'], ['projects', 'Builds', 'bi-hammer'],
        ['platform', 'Platform requirements', 'bi-window-stack'], ['standard', 'How this was built', 'bi-rulers'],
        ['trace', 'Traceability', 'bi-diagram-3'], ['accept', 'Quality requirements', 'bi-clipboard-check'],
        ['builds', 'Verification record', 'bi-shield-check'], ['refs', 'References', 'bi-journal-text']]) +
      '<div class="tab-content">' + pane('over', overTab(), true) + pane('curriculum', curriculumTab()) +
      pane('stages', stagesTab()) + pane('projects', projectsTab()) + pane('platform', platformTab()) +
      pane('standard', standardTab()) + pane('trace', traceTab()) + pane('accept', acceptanceTab()) +
      pane('builds', buildsTab()) + pane('refs', refsTab()) + '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- course page */
  function coursePage(c) {
    var topics = c.lessons.reduce(function (a, m) { return a + (m.topics || []).length; }, 0);
    var q = c.lessons.reduce(function (a, m) { return a + (m.q || []).length; }, 0);
    var projs = [];
    c.lessons.forEach(function (m) { if (m.project && projs.indexOf(m.project) < 0) projs.push(m.project); });
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Smart Farm IIMS Academy', 'smartfarm.html'], [c.title, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h1>' +
      '<p class="small text-secondary"><code>' + esc(c.code) + '</code> · ' + esc(c.part) + ' · ' + esc(c.level) + ' · ' +
      c.lessons.length + ' lessons · ' + topics + ' specification topics · ' + q + ' questions</p>' +
      '<p class="lead">' + esc(c.about) + '</p>' +
      box('info', 'What this family of courses is about:', esc((L.archetypes[c.arch] || {}).principle || '')) +
      '<h2 class="h5 mt-4">Lessons</h2>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:3rem">#</th><th>Lesson</th><th>SRS module</th><th class="text-center">Topics</th><th class="text-center">Formula</th><th class="text-center">Questions</th></tr></thead><tbody>' +
      c.lessons.map(function (m) {
        return '<tr><td class="text-secondary small">' + m.n + '</td>' +
          '<td><a href="smartfarm-lesson.html?m=' + esc(m.id) + '">' + esc(m.t) + '</a>' +
          '<div class="small text-secondary">' + esc(m.x.split('. ')[0]) + '.</div></td>' +
          '<td class="small text-secondary">' + esc(m.mod) + '</td>' +
          '<td class="text-center small">' + (m.topics || []).length + '</td>' +
          '<td class="text-center small">' + (m.f ? '<i class="bi bi-check-lg"></i>' : '—') + '</td>' +
          '<td class="text-center small">' + (m.q || []).length + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      (projs.length ? '<h2 class="h5 mt-4">Builds this course feeds</h2><div class="chips">' +
        projs.map(function (id) { var p = G.project(id); return p ? '<a class="chip" href="smartfarm-projects.html?p=' + esc(p.slug) + '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' : ''; }).join('') + '</div>' : '') +
      '<p class="mt-4"><a class="btn btn-light" href="smartfarm.html?t=curriculum"><i class="bi bi-arrow-left"></i> All courses</a></p>'
    );
    scrollToHash();
  }

  /* ---------------------------------------------------------------- lesson page */
  function lessonPage(m) {
    var c = G.course(m.course), S = L.sections(m), idx = c.lessons.indexOf(m);
    var prev = idx > 0 ? c.lessons[idx - 1] : null, next = idx < c.lessons.length - 1 ? c.lessons[idx + 1] : null;
    var side = '<div class="side-label">' + esc(c.code) + '</div><ol class="lesson-list">' +
      S.map(function (s) { return '<li><a href="#' + s.id + '"><i class="bi ' + s.icon + '"></i> ' + esc(s.title) + '</a></li>'; }).join('') +
      '</ol><div class="side-label mt-3">In this course</div><ol class="lesson-list">' +
      c.lessons.map(function (o) {
        return '<li><a href="smartfarm-lesson.html?m=' + esc(o.id) + '"' + (o.id === m.id ? ' class="fw-semibold"' : '') + '>' + esc(o.t) + '</a></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Smart Farm IIMS Academy', 'smartfarm.html'], [c.title, 'smartfarm.html?c=' + c.slug], [m.t, '']]) +
      '<h1 class="mb-1">' + esc(m.t) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(m.id) + '</code> · ' + esc(c.title) + ' · lesson ' + m.n + ' of ' + c.lessons.length + ' · ' + esc(m.mod) + ' · ' + esc(c.level) + '</p>' +
      S.map(function (s) {
        return '<section class="panel mb-3" id="' + s.id + '"><h2 class="h5"><i class="bi ' + s.icon + '"></i> ' + s.n + '. ' + esc(s.title) + '</h2>' + s.html + '</section>';
      }).join('') +
      '<nav class="d-flex justify-content-between gap-2 my-3">' +
      (prev ? '<a class="btn btn-light" href="smartfarm-lesson.html?m=' + esc(prev.id) + '"><i class="bi bi-arrow-left"></i> ' + esc(prev.t) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-light ms-auto" href="smartfarm-lesson.html?m=' + esc(next.id) + '">' + esc(next.t) + ' <i class="bi bi-arrow-right"></i></a>' : '') +
      '</nav>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side + '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- project pages */
  function projectIndex() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Smart Farm IIMS Academy', 'smartfarm.html'], ['Builds', '']]) +
      '<h1 class="mb-1">Seven builds</h1>' +
      '<p class="lead">One for each place the reference farm has to be measured or controlled. Every artefact on these pages — the enclosure macro, the netlist, the simulation deck, the control core, the firmware, the recording service, the bill of materials — is generated from that build’s own channel list, so none of them can contradict another.</p>' +
      box('warning', 'Teaching designs, not construction drawings.', 'Nothing here has been built, wired, powered or installed on a farm. No file has been checked by an electrician, a structural engineer or a safety assessor. Each page states, artefact by artefact, which tool has and has not read it.') +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Build</th><th>Role</th><th>Type</th><th>Level</th><th>Time</th><th class="text-center">In</th><th class="text-center">Out</th><th class="text-center">Steps</th><th class="text-center">Tests</th></tr></thead><tbody>' +
      G.projects.map(function (p) {
        return '<tr><td class="fw-semibold"><a href="smartfarm-projects.html?p=' + esc(p.slug) + '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' +
          '<div class="small text-secondary"><code>' + esc(p.id) + '</code></div></td>' +
          '<td class="small">' + esc(p.cap) + '</td><td class="small">' + esc(p.kind) + '</td><td class="small">' + esc(p.level) + '</td>' +
          '<td class="small">' + esc(p.weeks) + '</td><td class="text-center small">' + (p.ch || []).length + '</td>' +
          '<td class="text-center small">' + (p.out || []).length + '</td>' +
          '<td class="text-center small">' + p.steps.length + '</td><td class="text-center small">' + p.tests.length + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('note', 'The reference farm these builds assume.', esc(G.farm.area) + '. ' + esc(G.farm.supply) + '. ' + esc(G.farm.span) + '. ' + esc(G.farm.sample) + ' ' + esc(G.farm.note)) +
      box('info', 'How the seven fit together.', esc(G.projectNote))
    );
    scrollToHash();
  }

  function projOverviewTab(p, c) {
    return '<p>' + esc(p.about) + '</p>' +
      '<h3 class="h6">Geometry and sizing</h3>' +
      table(['Dimension', 'Value', 'Why it is that value'], p.geom) +
      '<h3 class="h6 mt-4">Measurement channels</h3>' +
      table(['Tag', 'Channel', 'Where', 'Why this channel exists'], (p.ch || []).map(function (ch) {
        return [ch[0], ch[2] + ' (' + (G.kinds[ch[1]] ? G.kinds[ch[1]][0] : ch[1]) + ')', ch[3], ch[4]];
      })) +
      ((p.out || []).length ? '<h3 class="h6 mt-4">Controlled outputs</h3>' +
        table(['Tag', 'Output', 'What it drives'], (p.out || []).map(function (o) { return [o[0], o[2], o[3]]; })) : '') +
      '<h3 class="h6 mt-4">Signal chain</h3>' +
      '<div class="ar-chain">' + c.architecture.map(function (s, i) {
        return '<div class="ar-chain-step"><span class="ar-chain-n">' + esc(s[0]) + '</span><span class="ar-chain-t"><strong>' + esc(s[1]) + '</strong><br><span class="small">' + esc(s[2]) + '</span></span></div>' +
          (i < c.architecture.length - 1 ? '<span class="ar-chain-arrow"><i class="bi bi-arrow-down"></i></span>' : '');
      }).join('') + '</div>' +
      '<h3 class="h6 mt-4">What each part is for, and why it was chosen</h3>' +
      table(['Part', 'Role', 'Why'], c.roles) +
      '<h3 class="h6 mt-4">Lessons that feed this build</h3>' +
      '<div class="chips">' + (p.lessons || []).map(function (id) {
        var m = G.lesson(id);
        return m ? '<a class="chip" href="smartfarm-lesson.html?m=' + esc(id) + '"><i class="bi bi-mortarboard"></i> ' + esc(m.t) + '</a>' : '';
      }).join('') + '</div>' +
      '<h3 class="h6 mt-4">Calculators for this build</h3><div class="chips">' + (p.calc || []).map(H.calcChip).join('') + '</div>' +
      ((p.ref || []).length ? '<h3 class="h6 mt-4">Sources behind this design</h3><div class="chips">' + (p.ref || []).map(H.refChip).join('') + '</div>' : '');
  }

  function projBuildTab(p) {
    return '<h3 class="h6" id="s-materials">Materials and equipment</h3>' +
      table(['Item', 'Specification', 'Quantity', 'Purpose'], p.mats) +
      '<h3 class="h6 mt-4" id="s-build">Build sequence</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:4%">#</th><th>Step</th><th>Tool</th><th>Expected result</th><th>What goes wrong</th></tr></thead><tbody>' +
      p.steps.map(function (s, i) {
        return '<tr><td class="text-secondary">' + (i + 1) + '</td><td>' + esc(s[0]) + '</td><td class="small">' + esc(s[1]) + '</td>' +
          '<td class="small">' + esc(s[2]) + '</td><td class="small text-danger-emphasis">' + esc(s[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function projTestTab(p) {
    return '<h3 class="h6">Commissioning and validation</h3>' +
      '<p>Each test states what is being tested, how, and the criterion that decides whether it passed. Write down the result, not the impression. A commissioning record is the only evidence you will have in a year that the system was ever right.</p>' +
      table(['What you are testing', 'How', 'Pass criterion'], p.tests) +
      '<h3 class="h6 mt-4">Hazards</h3>' +
      box('warning', 'Before anyone starts', ul(p.safety)) +
      ((p.hazard || []).length ? table(['Hazard present on this build'], (p.hazard || []).map(function (h) { return [h]; })) : '') +
      box('note', 'What this build will not teach you.', 'Mains and three-phase cabinet design, pump starter protection, the earthing of metalwork in wet locations, confined-space entry and the structural design of anything that holds water are named here as the qualified work they are. This academy states the requirement and stops.');
  }

  function projCadTab(p, c, B) {
    return '<h3 class="h6">Enclosure parts</h3>' +
      table(['Part', 'Specification', 'Why it is there'], c.cad.parts) +
      '<h3 class="h6 mt-4">Parameters</h3>' +
      table(['Parameter', 'Value', 'Unit'], c.cad.params) +
      codeBox(c.cad.file, 'FreeCAD macro (Python)', c.cad.macro, 'FreeCAD → Macro → Macros → Execute') +
      box('info', 'Why a macro and not a drawing.', 'Every dimension is a named parameter at the top of the file. Change one, run it again, and the holes, the rail seat and the clearances follow. A static drawing cannot be rechecked after you change a number, and the number always changes.') +
      (B ? box('warning', 'Conceptual.', esc(B.cad.why) + ' Source ' + B.cad.bytes + ' bytes, SHA-256 <code>' + esc(B.cad.sha256) + '</code>.') : '');
  }

  function projPcbTab(p, c, B) {
    return '<h3 class="h6" id="pins">Pin assignment</h3>' +
      '<p>The ESP32 pin pools are constrained, and these are hardware facts rather than preferences: GPIO 34, 35, 36 and 39 are input only; GPIO 0, 2, 4, 5, 12 and 15 are strapping pins read at boot; ADC2 cannot convert while Wi-Fi is active; GPIO 6 to 11 belong to the flash. The allocation below respects all four, every analogue channel goes to an external converter rather than to the chip’s own, and the site test suite checks that no two channels share a pin.</p>' +
      table(['Pin or bus', 'Function', 'Channel', 'Constraint note'], c.pcb.pins) +
      '<h3 class="h6 mt-4">Wiring schedule</h3>' +
      table(['Tag', 'Part', 'Channel', 'At the controller', 'Interface', 'Range or load', 'What matters here'], c.pcb.wiring) +
      '<h3 class="h6 mt-4">Layout rules</h3>' +
      table(['Rule', 'Value', 'Why'], c.pcb.rules) +
      '<h3 class="h6 mt-4">Netlist</h3>' +
      '<p class="small text-secondary">' + c.pcb.comps.length + ' components, ' + c.pcb.nets.length + ' named nets, generated from this build’s own channel list.</p>' +
      codeBox(c.pcb.file, 'KiCad netlist', c.pcb.netlist, 'Import into KiCad: File → Import → Netlist') +
      (B ? box('warning', 'Not imported.', esc(B.net.why) + ' SHA-256 <code>' + esc(B.net.sha256) + '</code>.') : '');
  }

  function projSimTab(p, c, B) {
    var what = c.sim.kind === 'loop'
      ? 'What a 4–20 mA loop does across a 150 Ω sense resistor: 4 mA becomes 0.600 V and 20 mA becomes 3.000 V, which has to stay inside the converter range the firmware selects. It also shows what a broken loop looks like, which is the whole reason the current loop is used instead of a voltage.'
      : c.sim.kind === 'divider'
        ? 'What the battery divider does across its range, and what it costs: 22 kΩ over 122 kΩ gives a ratio of 0.180328 and draws 131 µA, which is a drain the battery will not notice. A lower-value divider measures the battery by flattening it.'
        : c.sim.kind === 'ct'
          ? 'What a split-core current transformer delivers into its burden resistor, biased to mid-rail, and how fast the firmware has to sample to compute a true rms from a 50 Hz waveform.'
          : c.sim.kind === 'none'
            ? 'Nothing: this build has no analogue channels. The deck is kept so that the file list is the same for every build and its absence is explicit rather than quietly missing.'
            : 'How long the 10 kΩ / 100 nF anti-alias network takes to settle, and therefore how long the firmware has to wait after switching channels before a reading means anything. The firmware waits 20 ms, which is about seven time constants.';
    return '<h3 class="h6">What the simulation would answer</h3>' +
      '<p>' + esc(what) + '</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:3rem">Step</th><th>What to do</th><th>What to look for</th></tr></thead><tbody>' +
      c.sim.steps.map(function (s) {
        return '<tr><td class="small text-secondary">' + esc(s[0]) + '</td><td class="small fw-semibold">' + esc(s[1]) + '</td><td class="small">' + esc(s[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      codeBox(c.sim.file, 'ngspice deck', c.sim.spice, 'Run: ngspice -b ' + c.sim.file) +
      (B ? box('warning', 'Not run.', esc(B.sim.why) + ' SHA-256 <code>' + esc(B.sim.sha256) + '</code>.') : '');
  }

  function projCodeTab(p, c, B) {
    return '<h3 class="h6">Portable control core</h3>' +
      '<p>Every decision this node makes lives in one header with no Arduino and no operating system in it: Buck saturation vapour pressure and both vapour-pressure deficits, the dew point, the Topp conversion, available water, the crop water balance, Benson and Krause dissolved-oxygen saturation, the quality flags, and the irrigation decision with its fixed order and its three fail-safe paths. That is what makes it compilable and reviewable away from the board, and it is the only part of the firmware that has been through a compiler.</p>' +
      (B ? box(B.core.compiled ? 'info' : 'warning', B.core.compiled ? 'Compiled.' : 'Compilation failed.',
        esc(B.core.cmd) + ', ' + B.core.warnings + ' warnings. Source ' + B.core.bytes + ' bytes, SHA-256 <code>' + esc(B.core.sha256) + '</code>. ' +
        'The compiler read a generated check translation unit that takes the address of every function in the header, because a function that is only declared proves nothing.') : '') +
      codeBox(c.core.file, 'C++ header', c.core.src, 'Compiled for AVR as a type and syntax check') +
      '<h3 class="h6 mt-4">Compile-only check</h3>' +
      codeBox(c.core.checkFile, 'C++', c.core.check, 'This is the file that was actually compiled') +
      '<h3 class="h6 mt-4">Host test for the core</h3>' +
      '<p class="small text-secondary">' + c.core.cases.length + ' published-formula cases plus every path of the irrigation decision.</p>' +
      codeBox(c.core.testFile, 'C++', c.core.test, 'Never compiled and never run') +
      (B ? box('warning', 'Written, not run.', esc(B.core.testWhy)) : '') +
      '<h3 class="h6 mt-4">ESP32 firmware</h3>' +
      (B ? box('warning', 'Not compiled.', esc(B.fw.why)) : '') +
      codeBox(c.fw.file, 'C++ (Arduino, ESP32)', c.fw.src, (p.ch || []).length + ' channels, ' + c.fw.cols.length + ' published columns') +
      codeBox('platformio.ini', 'INI', c.fw.ini, 'Never used by PlatformIO') +
      '<h3 class="h6 mt-4">Raspberry Pi recording service</h3>' +
      (B ? box(B.service.replayOk ? 'info' : 'warning', 'Checked and run.',
        'Byte-compiled, then <code>--selftest</code> (' + B.service.selftestChecks + ' checks, ' + B.service.selftestFailures + ' failures) and <code>--replay ' + B.service.replaySamples + '</code> were both executed against real SQLite. ' +
        'The replay wrote ' + B.service.replayRows + ' rows, refused ' + B.service.replayDupRetry + ' duplicates when the whole batch was sent again, and kept ' + B.service.replayMissingKept + ' missing readings as missing rather than as zero. ' +
        'SHA-256 <code>' + esc(B.service.sha256) + '</code>.') : '') +
      codeBox(c.pi.file, 'Python 3', c.pi.src, 'Run: python3 ' + c.pi.file + ' --selftest') +
      codeBox(c.pi.unitFile, 'systemd unit', c.pi.unit, 'Never loaded') +
      codeBox('install.sh', 'Shell', c.pi.install, 'Checked with sh -n; never executed') +
      '<h3 class="h6 mt-4">The record this build produces</h3>' +
      box('note', 'Why the record looks like that.', 'One row per reading, carrying the raw value as it arrived, the converted value, the unit, the calibration version, a quality flag, the device clock and the receiving clock separately. A reading that did not answer is stored as missing and never as zero, and a reading outside what the transducer can physically mean keeps its raw figure and gets no converted value at all, so no query can average it in by accident. The sequence number is unique per channel, so a retry after an outage is refused rather than doubling a total.') +
      table(['Published column', 'Meaning'], c.fw.cols.map(function (col) {
        return [col, col === 'device' ? 'Which node produced the record'
          : col === 'seq' ? 'Sample sequence number, so a gap in the record is visible as a gap'
          : col === 'uptime_s' ? 'Node uptime in seconds, which survives a change of the host clock'
          : col === 'vbat_v' ? 'Battery terminal voltage, or −1 when this build has no battery channel; every other reading is suspect on a sagging rail'
          : col === 'decision' ? 'The control decision as an integer, decoded by the recording service into a reason in words'
          : col === 'run_s' ? 'Seconds the decision calls for; zero on any hold'
          : /_q$/.test(col) ? 'Quality flag for ' + col.replace(/_q$/, '') + ': 0 ok, 1 missing, 2 stale, 3 out of range, 4 uncalibrated'
          : /_raw$/.test(col) ? 'The value as the sensor gave it, before any scaling — kept so the record can be reprocessed when a calibration turns out to have been wrong'
          : /_state$/.test(col) ? 'The commanded state of that output, recorded separately from anything measured'
          : 'Channel reading'];
      }));
  }

  function projBomTab(p, c) {
    return '<h3 class="h6">Bill of materials</h3>' +
      '<p>Quantities and the reason each item is there. No prices and no supplier part numbers: prices go stale, and a part number here would read as a recommendation nobody has tested.</p>' +
      table(['Quantity', 'Item', 'For', 'Why this one'], c.bom) +
      box('note', 'What is not on this list.', 'The pipework, the pumps, the valves, the structure and the mains distribution. Those are the farm’s, not the instrument’s, and specifying them is work for the trades named in the hazards tab.');
  }

  function projectPage(p) {
    var c = E.build(p);
    var B = G.builds && G.builds.projects[p.id];
    var files = E.files(c);
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Smart Farm IIMS Academy', 'smartfarm.html'], ['Builds', 'smartfarm-projects.html'], [p.name, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</h1>' +
      '<p class="small text-secondary"><code>' + esc(p.id) + '</code> · ' + esc(p.kind) + ' · ' + esc(p.level) + ' · ' + esc(p.weeks) + ' · ' +
      (p.ch || []).length + ' measurement channels · ' + (p.out || []).length + ' controlled outputs</p>' +
      '<p class="lead">' + esc(p.cap) + '</p>' +
      '<div class="table-wrap mb-3"><table class="table table-sm align-top"><thead><tr><th style="width:14rem">Generated file</th><th style="width:16rem">What it is</th><th>What was done to it</th></tr></thead><tbody>' +
      files.map(function (f) {
        return '<tr><td class="small"><code>' + esc(f[0]) + '</code></td><td class="small">' + esc(f[1]) + '</td><td class="small">' + esc(f[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      tabs([['over', 'Overview', 'bi-grid-1x2'], ['build', 'Materials and build', 'bi-tools'],
        ['test', 'Commissioning and hazards', 'bi-clipboard-check'], ['cad', 'Enclosure', 'bi-box'],
        ['pcb', 'Wiring and netlist', 'bi-cpu'], ['sim', 'Simulation deck', 'bi-activity'],
        ['code', 'Code', 'bi-code-slash'], ['bom', 'Bill of materials', 'bi-list-check']]) +
      '<div class="tab-content">' + pane('over', projOverviewTab(p, c), true) + pane('build', projBuildTab(p)) +
      pane('test', projTestTab(p)) + pane('cad', projCadTab(p, c, B)) + pane('pcb', projPcbTab(p, c, B)) +
      pane('sim', projSimTab(p, c, B)) + pane('code', projCodeTab(p, c, B)) + pane('bom', projBomTab(p, c)) + '</div>'
    );
    $('#content').data('files', files);
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- the specification */
  function specSection(num, title, body) {
    return '<section class="panel mb-3" id="s' + num.replace(/\./g, '-') + '">' +
      '<h2 class="h5">§' + esc(num) + ' — ' + esc(title) + '</h2>' + body + '</section>';
  }

  function specPage() {
    var rows = function (prefix) {
      return G.trace.filter(function (t) { return t[0].indexOf('§' + prefix) === 0; });
    };
    var traceFor = function (prefix) {
      var r = rows(prefix);
      if (!r.length) return '';
      return '<h3 class="h6 mt-3">What this edition does about it</h3>' +
        '<div class="table-wrap"><table class="table table-sm align-top"><tbody>' +
        r.map(function (t) {
          return '<tr><td class="small text-secondary" style="width:4rem">' + esc(t[0]) + '</td><td class="small fw-semibold" style="width:14rem">' + esc(t[1]) + '</td>' +
            '<td style="width:9rem">' + pill(t[2]) + '</td><td class="small">' + esc(t[3]) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    };
    var side = '<div class="side-label">The specification</div><ol class="lesson-list">' +
      [['s1', '§1 Purpose and scope'], ['s2', '§2 Stages and lesson structure'], ['s3', '§3 Curriculum'],
        ['s4', '§4 Lesson requirements'], ['s5', '§5 Platform'], ['s6', '§6 Non-functional'],
        ['s7', '§7 Course quality'], ['s8', '§8 Content management'], ['s9', '§9 Deliverables'],
        ['s10', '§10 Completion'], ['s11', 'Vision and release']].map(function (s) {
        return '<li><a href="#' + s[0] + '">' + esc(s[1]) + '</a></li>';
      }).join('') + '</ol>';

    var main = crumbs([['Home', 'index.html'], ['Smart Farm IIMS Academy', 'smartfarm.html'], ['The specification', '']]) +
      '<h1 class="mb-1">' + esc(G.doc.id) + ' v' + esc(G.doc.version) + ', section by section</h1>' +
      '<p class="small text-secondary">' + esc(G.doc.type) + ' · ' + esc(G.doc.status) + ' · supplied ' + esc(G.doc.supplied) + '</p>' +
      '<p class="lead">The document on the left, this edition on the right, section by section. Where something was not done, the row says so and says why; where the document contradicts itself, the “How this was built” tab on the academy page records which way it was resolved.</p>' +
      box('info', 'What kind of document this is.', 'A software requirements specification for a course, not for the farm system the course teaches. It specifies what must be taught, how a lesson must be laid out, what the learning platform must do, and what must be delivered. It supplies topic titles and no lesson text, so every word of every lesson on this site was written for it.') +

      specSection('1', 'Purpose, scope and audience', table(['Field', 'Value'], [
        ['System', G.doc.name + ' (' + G.doc.abbr + ')'], ['Document', G.doc.id + ' v' + G.doc.version],
        ['Type', G.doc.type], ['Status', G.doc.status], ['Level', G.doc.level],
        ['Model', G.doc.model], ['Delivery', G.doc.delivery], ['Language', G.doc.language],
        ['Scope', G.doc.scope], ['Supplied', G.doc.supplied]]) +
        '<h3 class="h6 mt-3">The eighteen objectives, §1.2</h3>' + ul(G.objectives) +
        '<h3 class="h6 mt-3">Audience, §1.3</h3><div class="chips">' + G.audience.map(function (a) { return '<span class="chip">' + esc(a) + '</span>'; }).join('') + '</div>' +
        '<p class="mt-3">' + esc(G.prereq) + '</p>' + traceFor('1')) +

      specSection('2', 'Learning stages and lesson structure',
        '<h3 class="h6">The twelve stages, §2.1</h3>' +
        table(['Stage', 'Title'], G.stages.map(function (s) { return [s[0], s[1]]; })) +
        '<h3 class="h6 mt-3">The sixteen sections of a lesson, §2.2</h3>' +
        '<p>' + esc(G.structureNote) + '</p>' +
        '<ol class="tight">' + G.structure.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
        traceFor('2')) +

      specSection('3', 'Curriculum: ten parts, forty-six modules',
        table(['Part', 'Course', 'Modules', 'Lessons here', 'Level'], G.courses.map(function (c) {
          var mods = {}; c.lessons.forEach(function (m) { mods[m.mod] = 1; });
          return [c.part, c.code + ' — ' + c.title, String(Object.keys(mods).length), String(c.lessons.length), c.level];
        })) +
        box('note', 'Modules against lessons.', esc(G.standard.counts)) + traceFor('3')) +

      specSection('4', 'What every lesson must contain',
        '<div class="row g-3"><div class="col-md-4"><section class="panel h-100"><h3 class="h6">Metadata, §4.1</h3>' + ul(G.meta) + '</section></div>' +
        '<div class="col-md-4"><section class="panel h-100"><h3 class="h6">Content, §4.2</h3>' + ul(G.content) + '</section></div>' +
        '<div class="col-md-4"><section class="panel h-100"><h3 class="h6">Code examples, §4.3</h3>' + ul(G.codeReq) + '</section></div></div>' +
        box('note', 'About the code requirements.', esc(G.codeNote)) +
        '<h3 class="h6 mt-3">Exercise types, §4.4</h3><div class="chips">' + G.exerciseKinds.map(function (k) { return '<span class="chip">' + esc(k) + '</span>'; }).join('') + '</div>' +
        traceFor('4')) +

      specSection('5', 'The learning platform',
        '<p>Section 5 describes a learning management system with accounts, progress, scoring and certificates. This site is a folder of files opened by double-clicking, so some of that is met, some is met differently, and some is not met at all.</p>' +
        '<div class="row g-3"><div class="col-md-6"><section class="panel h-100"><h3 class="h6">Dashboard</h3>' + ul(G.lms.dashboard) + '</section></div>' +
        '<div class="col-md-6"><section class="panel h-100"><h3 class="h6">Search</h3>' + ul(G.lms.search) + '</section></div>' +
        '<div class="col-md-6"><section class="panel h-100"><h3 class="h6">Exercise types</h3>' + ul(G.lms.exercises) + '</section></div>' +
        '<div class="col-md-6"><section class="panel h-100"><h3 class="h6">Assessment</h3>' + ul(G.lms.assessment) + '</section></div>' +
        '<div class="col-md-6"><section class="panel h-100"><h3 class="h6">Progress tracking</h3>' + ul(G.lms.progress) + '</section></div>' +
        '<div class="col-md-6"><section class="panel h-100"><h3 class="h6">Grading weights</h3>' + table(['Component', 'Weight'], G.lms.grading) +
        '<p class="small mb-0">' + esc(G.lms.pass) + '</p></section></div></div>' +
        box('warning', 'Not implemented here.', esc(G.lmsNote)) +
        '<h3 class="h6 mt-3">Navigation, §5.2</h3><div class="chips">' + G.navigation.map(function (n) { return '<span class="chip">' + esc(n) + '</span>'; }).join('') + '</div>' +
        '<p class="mt-3 small">' + esc(G.navigationNote) + '</p>' +
        '<p class="small"><a href="smartfarm.html?t=platform">The same requirements with a status against each</a>.</p>' +
        traceFor('5')) +

      specSection('6', 'Non-functional requirements',
        G.nfr.map(function (n) { return '<h3 class="h6 mt-3">' + esc(n[0]) + '</h3>' + ul(n[1]); }).join('') + traceFor('6')) +

      specSection('7', 'Course quality requirements',
        '<p>Fifteen requirements for what every course must be. The document has no acceptance-criteria section, so these are used as the acceptance baseline, judged line by line.</p>' +
        '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:18rem">The requirement, in the document’s words</th><th style="width:9rem">Met?</th><th>Honestly</th></tr></thead><tbody>' +
        G.acceptance.map(function (a) {
          return '<tr><td class="small fw-semibold">' + esc(a[0]) + '</td><td>' + pill(a[1]) + '</td><td class="small">' + esc(a[2]) + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        box('warning', 'The summary, stated plainly.', esc(G.acceptanceNote)) + traceFor('7')) +

      specSection('8', 'Content management',
        ul(G.cms) + box('note', 'How content is managed here instead.', esc(G.cmsNote)) + traceFor('8')) +

      specSection('9', 'Deliverables',
        G.deliverables.map(function (d) { return '<h3 class="h6 mt-3">' + esc(d[0]) + '</h3>' + ul(d[1]); }).join('') + traceFor('9')) +

      specSection('10', 'What completion means',
        ul(G.completion) +
        box('warning', 'Nothing here is completed in that sense.', 'Completion as the document defines it requires assessment, submission and certification. None of those exists on a static site opened by double-clicking a file, and this edition issues nothing.') +
        traceFor('10')) +

      '<section class="panel mb-3" id="s11"><h2 class="h5">Vision and release criteria</h2>' +
      '<p>' + esc(G.vision) + '</p>' +
      '<h3 class="h6 mt-3">Release criteria</h3>' + ul(G.release) +
      box('note', 'Against those criteria.', esc(G.releaseNote)) + '</section>';

    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side + '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'smartfarm') {
      var c = AR.param('c') && G.course(AR.param('c'));
      if (c) { coursePage(c); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'smartfarm-lesson') {
      var m = AR.param('m') && G.lesson(AR.param('m'));
      if (m) lessonPage(m);
      else {
        $('#content').addClass('container ar-page').html(
          crumbs([['Home', 'index.html'], ['Smart Farm IIMS Academy', 'smartfarm.html'], ['Lesson', '']]) +
          '<h1>Pick a lesson</h1>' + box('info', 'No lesson named.', 'This page needs a lesson id, for example <code>smartfarm-lesson.html?m=SF-C01-01</code>. The full list is on the <a href="smartfarm.html?t=curriculum">curriculum tab</a>.'));
      }
    }
    if (page === 'smartfarm-projects') {
      var p = AR.param('p') && G.project(AR.param('p'));
      if (p) projectPage(p); else projectIndex();
    }
    if (page === 'smartfarm-spec') specPage();
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
})(jQuery);
