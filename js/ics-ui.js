/* AgroRobot Academy — Cocoon Sorting Academy pages: cocoon.html (overview and ?c=course),
   cocoon-lesson.html (?m=module, the nineteen-section lesson), cocoon-projects.html (index and
   ?p=project, with the generated engineering files) and cocoon-architecture.html (every one of the
   twenty-five sections of ICS-RSS-SAD-001, with what this edition does and does not do at each).
   Content comes from js/data-ics*.js, the lessons from js/ics-lessons.js, the engineering files
   from js/ics-engineering.js and the verification record from js/data-ics-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, G = AR.ics, esc = AR.esc;
  if (!G || !AR.icsLesson) return;
  var L = AR.icsLesson, H = L.h, E = AR.icsEng;
  var ul = H.ul, table = H.table, box = H.box, none = H.none;
  var STATUS = { done: ['Done in this edition', 'ok'], partial: ['Partly done', 'warn'],
    todo: ['Not done here', 'muted'], server: ['Needs real hardware', 'info'], na: ['Does not apply here', 'muted'] };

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
  function chain(steps) {
    return '<div class="ar-chain">' + steps.map(function (s, i) {
      return '<div class="ar-chain-step"><span class="ar-chain-n">' + (i + 1) + '</span><span class="ar-chain-t">' + esc(s) + '</span></div>' +
        (i < steps.length - 1 ? '<span class="ar-chain-arrow"><i class="bi bi-arrow-down"></i></span>' : '');
    }).join('') + '</div>';
  }
  function pairs(head, rows) { return table(head, rows); }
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

  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches <em>' + esc(G.source.spec) + '</em> (supplied ' + esc(G.doc.supplied) + '). ' +
    'The document specifies an industrial machine: it contains no curriculum, no lesson structure and no content rules, so the courses, the nineteen-section lesson format and the question counts here are this site’s own conventions and are labelled as such. ' +
    'Section titles, the workflow, the unit list, the classification categories, the decision engine, the entity list, the protocol list, the standards list and the roadmap keep the document’s wording. ' +
    '<strong>Nothing here has been built or measured:</strong> no cocoon has been imaged, no robot has moved, and every throughput, accuracy and dimensional figure the document labels as proposed is still labelled as proposed here.</div>';

  /* ---------------------------------------------------------------- overview tabs */
  function courseCard(c) {
    var q = c.modules.reduce(function (a, m) { return a + (m.q || []).length; }, 0);
    return '<div class="col"><section class="panel h-100" id="course-' + esc(c.slug) + '">' +
      '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + esc(c.icon) + '"></i></span>' +
      '<div><h3 class="h6 mb-0">' + esc(c.title) + '</h3>' +
      '<div class="small text-secondary"><code>' + esc(c.code) + '</code> · ' + c.modules.length + ' lessons · ' + esc(c.level) + '</div></div></div>' +
      '<p class="small mb-2">' + esc(c.about) + '</p>' +
      '<div class="small text-secondary mb-2">' + q + ' assessment question' + (q === 1 ? '' : 's') + '</div>' +
      '<a class="btn btn-sm btn-light" href="cocoon.html?c=' + esc(c.slug) + '"><i class="bi bi-arrow-right-short"></i> Open course</a>' +
      '</section></div>';
  }

  function coursesTab() {
    return '<h2 class="h5">The eighteen courses</h2>' +
      '<p>The curriculum runs from what the machine is for to the seven subsystem builds. It follows the order of the architecture document: mechanics, feeding, conveying, the robot, its kinematics, the gripper, vision, lighting, internal inspection, the models, the decision, the software, the record, the controls, the network and safety.</p>' +
      '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + G.courses.map(courseCard).join('') + '</div>';
  }

  function curriculumTab() {
    var rows = G.modules().map(function (m) {
      var c = G.course(m.course);
      return '<tr data-course="' + esc(m.course) + '" data-text="' + esc((m.id + ' ' + m.t + ' ' + m.x + ' ' + c.title).toLowerCase()) + '">' +
        '<td class="small text-secondary"><code>' + esc(m.id) + '</code></td>' +
        '<td class="fw-semibold"><a href="cocoon-lesson.html?m=' + esc(m.id) + '">' + esc(m.t) + '</a></td>' +
        '<td class="small">' + esc(c.title) + '</td>' +
        '<td class="small text-center">' + (m.f ? '<i class="bi bi-calculator" title="has a formula"></i>' : '') +
        ((m.calc || []).length ? ' <i class="bi bi-sliders" title="has a calculator"></i>' : '') +
        (m.test ? ' <i class="bi bi-clipboard-check" title="has tests"></i>' : '') +
        (m.safety ? ' <i class="bi bi-shield-exclamation" title="has specific safety requirements"></i>' : '') +
        (m.project ? ' <i class="bi bi-hammer" title="feeds a practical project"></i>' : '') + '</td>' +
        '<td class="small text-center">' + ((m.q || []).length || '') + '</td></tr>';
    }).join('');
    return '<h2 class="h5">Every lesson in the academy</h2>' +
      '<p>One lesson per module: ' + G.moduleCount() + ' of them across ' + G.courses.length + ' courses, with ' + G.quizCount() + ' assessment questions and ' + G.formulaCount() + ' worked formulas. The architecture document contains no curriculum, so this division is this edition’s and the <a href="cocoon-architecture.html?t=accept">acceptance tab</a> says so.</p>' +
      '<div class="row g-2 align-items-end mb-3"><div class="col-sm-6 col-lg-4"><label class="form-label small mb-1" for="ics-filter">Search the curriculum</label>' +
      '<input id="ics-filter" class="form-control form-control-sm" type="search" placeholder="takt, singulation, transillumination, delta, recall…"></div>' +
      '<div class="col-sm-6 col-lg-4"><label class="form-label small mb-1" for="ics-course">Course</label><select id="ics-course" class="form-select form-select-sm">' +
      '<option value="">All courses</option>' + G.courses.map(function (c) { return '<option value="' + esc(c.slug) + '">' + esc(c.code + ' — ' + c.title) + '</option>'; }).join('') +
      '</select></div><div class="col-lg-4"><div class="small text-secondary" id="ics-count"></div></div></div>' +
      '<div class="table-wrap"><table class="table table-sm align-middle" id="ics-curriculum"><thead><tr>' +
      '<th>ID</th><th>Lesson</th><th>Course</th><th class="text-center">Contains</th><th class="text-center">Questions</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function projectsTab() {
    return '<h2 class="h5">The seven subsystem projects</h2>' +
      '<p>One buildable project per subsystem of the machine. Each carries its geometry, materials, channel list, build sequence, commissioning tests, hazards and a set of generated engineering files. They are teaching designs: nothing has been built.</p>' +
      '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + G.projects.map(function (p) {
        return '<div class="col"><section class="panel h-100">' +
          '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + esc(p.icon) + '"></i></span>' +
          '<div><h3 class="h6 mb-0">' + esc(p.name) + '</h3><div class="small text-secondary">' + esc(p.cap + ' · ' + p.kind + ' · ' + p.level) + '</div></div></div>' +
          '<p class="small mb-2">' + esc(p.about.split('. ')[0]) + '.</p>' +
          '<div class="small text-secondary mb-2">' + (p.ch || []).length + ' channels · ' + (p.out || []).length + ' outputs · ' + p.steps.length + ' build steps · ' + p.tests.length + ' tests</div>' +
          '<a class="btn btn-sm btn-light" href="cocoon-projects.html?p=' + esc(p.slug) + '"><i class="bi bi-arrow-right-short"></i> Open project</a>' +
          '</section></div>';
      }).join('') + '</div>';
  }

  function calcTab() {
    var ids = {};
    G.modules().forEach(function (m) { (m.calc || []).forEach(function (c) { ids[c] = (ids[c] || 0) + 1; }); });
    G.projects.forEach(function (p) { (p.calc || []).forEach(function (c) { ids[c] = (ids[c] || 0) + 1; }); });
    var keys = Object.keys(ids).sort();
    var rows = keys.map(function (id) {
      var c = AR.calc && AR.calc.get(id);
      return [id, c ? c.title : 'not implemented', String(ids[id]), c ? (c.cases || []).length + ' reference case(s) checked by the test suite' : '—'];
    });
    return '<h2 class="h5">Calculators</h2>' +
      '<p>' + rows.length + ' calculators for this academy, each with its units, its assumptions, input validation, worked steps and at least one reference case that the site test suite checks on every run. The Delta kinematics calculators are checked against values produced by an independent 64-bit reference implementation, not against themselves.</p>' +
      '<div class="chips mb-3">' + keys.map(H.calcChip).join('') + '</div>' +
      table(['Calculator id', 'Title', 'Lessons and projects using it', 'Verification'], rows) +
      box('note', 'What a calculator here is not.', 'None of them contains a measured property of a cocoon, a lens, a pump, a motor or a model. They are arithmetic on the numbers you enter, and the assumptions panel on each one says where the arithmetic stops being a good description of the world.');
  }

  function buildsTab() {
    var B = G.builds;
    if (!B) return none('No verification record is loaded.');
    var rows = G.projects.map(function (p) {
      var r = B.projects[p.id] || {};
      return [p.id,
        r.core && r.core.ok ? 'compiled, ' + r.core.warnings + ' warnings' : 'not compiled',
        r.py && r.py.ok ? 'byte-compiled' : 'failed',
        r.selftest && r.selftest.ok ? r.selftest.checks + ' checks passed' : 'failed',
        r.replay && r.replay.ok ? r.replay.query : 'not run',
        'not compiled — no Xtensa toolchain'];
    });
    return '<h2 class="h5">What was actually verified</h2>' +
      box('warning', 'The ESP32 firmware has not been compiled.', 'The machine this academy was built on has an AVR toolchain and no Xtensa toolchain, so the generated ESP32 sketches have not been through a compiler at all. What was compiled is the portable control core each sketch includes, built for AVR with <code>-Wall -Wextra</code> through a translation unit that takes the address of every function in it, so nothing was silently discarded as an unused static.') +
      table(['Project', 'Control core (AVR, -Wall -Wextra)', 'Service', 'Service self-test', 'Replay run queried back', 'ESP32 sketch'], rows) +
      '<h3 class="h6 mt-4">Tools on the build machine</h3>' +
      table(['Tool', 'Version or status'], [['avr-g++', B.tools['avr-g++']], ['Python', B.tools.python], ['SQLite', B.tools.sqlite], ['Shell', B.tools.sh],
        ['Not installed', B.tools.missing.join(', ')]]) +
      '<h3 class="h6 mt-4">Totals</h3>' +
      table(['Measure', 'Result'], [['Projects', String(B.summary.projects)],
        ['Control cores compiled clean', B.summary.coresCompiled + ' of ' + B.summary.projects + ', with ' + B.summary.coreWarnings + ' warnings'],
        ['Services byte-compiled', String(B.summary.pyCompiled)],
        ['Service self-tests passed', B.summary.selftestsPassed + ', ' + B.summary.selftestChecks + ' checks in total'],
        ['Replay runs completed', String(B.summary.replaysRun)],
        ['Rows written to real SQLite databases', String(B.summary.rowsWritten)],
        ['Readings correctly carried a quality flag', String(B.summary.flaggedReadings)],
        ['Malformed lines logged as events rather than stored', String(B.summary.eventsLogged)],
        ['Orphan rows found', String(B.summary.orphanRows)],
        ['Duplicate tracking identifiers refused', String(B.summary.duplicatesRefused)],
        ['FreeCAD macros byte-compiled', String(B.summary.macrosCompiled)],
        ['FreeCAD macros actually opened in FreeCAD', String(B.summary.macrosOpened) + ' — FreeCAD not installed'],
        ['Install scripts checked with sh -n', String(B.summary.installChecked)],
        ['Host tests of the control core executed', String(B.summary.hostTestsRun) + ' — no host C++ compiler'],
        ['ESP32 firmware compiled', String(B.summary.firmwareCompiled) + ' — no Xtensa toolchain'],
        ['ngspice decks simulated', String(B.summary.spiceRun) + ' — ngspice not installed'],
        ['Netlists imported into KiCad', String(B.summary.netImported) + ' — KiCad not installed']]) +
      box('note', 'What a replay run proves.', 'It proves the service parses the node’s output, writes one row per reading, keeps the raw value as well as the processed one, flags a bad channel rather than storing a zero, logs a malformed line as an event instead of silently dropping it, refuses a duplicate tracking identifier, and produces a database that queries back with no orphan rows. It proves nothing whatever about a sensor, because no sensor was involved.') +
      box('warning', 'And what none of it proves.', 'Not one figure in the architecture document has been verified here. Eighty cocoons a minute, the classification accuracy, the dimensional envelope, the robot specification: all of them are the document’s proposed values, and this academy has measured none of them. A compiler accepting a file says the file is syntactically valid C++. That is all it says.');
  }

  function refsTab() {
    var ids = Object.keys(G.refs).sort(function (a, b) { return G.refs[a].y - G.refs[b].y; });
    return '<h2 class="h5">References</h2>' +
      '<p>' + ids.length + ' sources, every one with its metadata checked against Crossref on ' + esc(G.refChecked) + '. The architecture document cites none, so these were found for this edition: the robotics, vision, photometry, machine-learning and silk literature behind the claims the lessons make.</p>' +
      '<ol class="tight">' + ids.map(function (id) {
        var r = G.refs[id];
        return '<li id="ref-' + esc(id) + '"><span class="fw-semibold">' + esc(r.a) + ' (' + r.y + ').</span> ' + esc(r.t) + '. <em>' + esc(r.j) + '</em>' +
          (r.v && r.v !== '—' ? ', ' + esc(r.v) : '') + (r.p && r.p !== '—' ? ', ' + esc(r.p) : '') + '. ' +
          '<a href="https://doi.org/' + esc(r.doi) + '" target="_blank" rel="noopener">doi:' + esc(r.doi) + '</a>' +
          '<div class="small text-secondary">' + esc(r.cls) + ' · ' + esc(r.ev) + '</div>' +
          '<div class="small text-secondary">Cited by: ' + (G.modules().filter(function (m) { return (m.ref || []).indexOf(id) !== -1; })
            .map(function (m) { return '<a href="cocoon-lesson.html?m=' + esc(m.id) + '">' + esc(m.id) + '</a>'; }).join(', ') || 'no lesson yet') + '</div></li>';
      }).join('') + '</ol>' +
      box('note', 'Two entries that look odd, and why they are left that way.', 'One title in this list is a single word and another has no issue date, because that is what Crossref holds for those records. Tidying either one would mean writing metadata this site has not verified, so the evidence line under each says what was found instead.');
  }

  function acceptTab() {
    return '<h2 class="h5">Against the document</h2>' +
      '<p>' + esc(G.standard.note) + '</p>' +
      ul(G.standard.rules) +
      '<h3 class="h6 mt-4">Numeric baseline</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Item</th><th>Target</th><th>This edition</th><th>Status</th></tr></thead><tbody>' +
      G.baseline.map(function (r) {
        return '<tr><td class="fw-semibold">' + esc(r[0]) + '</td><td class="small">' + esc(r[1]) + '</td><td class="small">' + esc(r[2]) + '</td><td>' + pill(r[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h3 class="h6 mt-4">The document’s own twelve acceptance criteria</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Criterion</th><th>Status</th><th>Evidence</th></tr></thead><tbody>' +
      G.acceptance.map(function (r) {
        return '<tr><td class="small">' + esc(r[0]) + '</td><td>' + pill(r[1]) + '</td><td class="small">' + esc(r[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('warning', 'The plain count.', 'Of the document’s twelve final acceptance criteria, one is met outright, three are partly met and eight are not met at all. Every unmet one needs a physical machine, and no amount of writing on a website moves any of them.') +
      '<h3 class="h6 mt-4">Section by section</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Document section</th><th>What it specifies</th><th>Status</th><th>Where it stands here</th></tr></thead><tbody>' +
      G.trace.map(function (r) {
        return '<tr><td class="fw-semibold small">' + esc(r[0]) + '</td><td class="small">' + esc(r[1]) + '</td><td>' + pill(r[2]) + '</td><td class="small">' + esc(r[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function reviewTab() {
    return '<h2 class="h5">Review notes</h2>' +
      '<p>Everything found while building this that a reader should know, including the places where this edition does less than the document describes.</p>' +
      G.review.map(function (r) {
        return '<section class="panel mb-3"><h3 class="h6">' + esc(r.h) + '</h3><p class="mb-0 small">' + esc(r.x) + '</p></section>';
      }).join('') +
      box('note', 'Why these are on the site rather than in a commit message.', 'A reader who finds that the firmware was never compiled, that no cocoon was ever imaged, or that the 0.75 s takt is a target rather than a measurement, should find it from the site itself rather than by discovering it later.');
  }

  /* ---------------------------------------------------------------- overview page */
  function overview() {
    var mods = G.moduleCount(), q = G.quizCount();
    var calcs = {};
    G.modules().forEach(function (m) { (m.calc || []).forEach(function (c) { calcs[c] = 1; }); });
    G.projects.forEach(function (p) { (p.calc || []).forEach(function (c) { calcs[c] = 1; }); });
    $('#content').html(
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">Cocoon Sorting Academy</h1>' +
      '<p class="lead mb-0">Eighteen courses and ' + mods + ' lessons on an industrial machine that inspects silkworm cocoons and sorts them with a Delta robot: the mechanics, the optics, the models, the decision, the record and the safety reasoning behind all of it.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-light" href="cocoon-projects.html"><i class="bi bi-hammer"></i> Projects</a>' +
      '<a class="btn btn-light" href="cocoon-architecture.html"><i class="bi bi-diagram-3"></i> Architecture</a></div></div>' +
      NOTICE +
      '<div class="row row-cols-2 row-cols-md-3 row-cols-lg-6 g-2 my-3">' +
      [['Courses', G.courses.length], ['Lessons', mods], ['Projects', G.projects.length],
        ['Calculators', Object.keys(calcs).length], ['Questions', q], ['References', G.refCount()]].map(function (s) {
        return '<div class="col"><div class="panel text-center py-2"><div class="h4 mb-0">' + s[1] + '</div><div class="small text-secondary">' + esc(s[0]) + '</div></div></div>';
      }).join('') + '</div>' +
      tabs([['courses', 'Courses', 'bi-mortarboard'], ['curriculum', 'Curriculum', 'bi-list-ul'], ['projects', 'Projects', 'bi-hammer'],
        ['calcs', 'Calculators', 'bi-calculator'], ['builds', 'Verification', 'bi-clipboard-check'],
        ['refs', 'References', 'bi-journal-text'], ['accept', 'Acceptance', 'bi-check2-square'], ['review', 'Review notes', 'bi-exclamation-diamond']]) +
      '<div class="tab-content">' + pane('courses', coursesTab(), true) + pane('curriculum', curriculumTab()) +
      pane('projects', projectsTab()) + pane('calcs', calcTab()) + pane('builds', buildsTab()) +
      pane('refs', refsTab()) + pane('accept', acceptTab()) + pane('review', reviewTab()) + '</div>');
    filterWire();
    openTabParam();
    openHash();
  }

  function filterWire() {
    var $t = $('#ics-filter'), $c = $('#ics-course'), $rows = $('#ics-curriculum tbody tr'), $n = $('#ics-count');
    if (!$rows.length) return;
    function apply() {
      var q = String($t.val() || '').toLowerCase().trim(), course = String($c.val() || ''), shown = 0;
      $rows.each(function () {
        var $r = $(this);
        var hit = (!q || $r.attr('data-text').indexOf(q) !== -1) && (!course || $r.attr('data-course') === course);
        $r.toggle(hit);
        if (hit) shown++;
      });
      $n.text(shown + ' of ' + $rows.length + ' lessons shown');
    }
    $t.on('input', apply); $c.on('change', apply); apply();
  }

  /* ---------------------------------------------------------------- course page */
  function coursePage(c) {
    var q = c.modules.reduce(function (a, m) { return a + (m.q || []).length; }, 0);
    var withF = c.modules.filter(function (m) { return m.f; }).length;
    var projects = {};
    c.modules.forEach(function (m) { if (m.project) projects[m.project] = true; });
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Cocoon Sorting Academy', 'cocoon.html'], [c.title, '']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div>' +
      '<h1 class="mb-1"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h1>' +
      '<p class="lead mb-0">' + esc(c.about) + '</p></div>' +
      '<div class="small text-secondary text-end"><code>' + esc(c.code) + '</code><br>' + esc(c.level) + '<br>' + c.modules.length + ' lessons</div></div>' +
      (c.arch ? box('info', 'What kind of reasoning this course asks for.', esc((L.archetypes[c.arch] || {}).principle || '')) : '') +
      '<div class="row row-cols-2 row-cols-md-4 g-2 my-3">' +
      [['Lessons', c.modules.length], ['With a formula', withF], ['Questions', q], ['Linked projects', Object.keys(projects).length]].map(function (s) {
        return '<div class="col"><div class="panel text-center py-2"><div class="h4 mb-0">' + s[1] + '</div><div class="small text-secondary">' + esc(s[0]) + '</div></div></div>';
      }).join('') + '</div>' +
      '<ol class="lesson-list">' + c.modules.map(function (m) {
        var pr = m.project ? G.project(m.project) : null;
        return '<li><a href="cocoon-lesson.html?m=' + esc(m.id) + '"><strong>' + esc(m.t) + '</strong></a>' +
          '<div class="small text-secondary">' + esc(m.x.split('. ')[0]) + '.</div>' +
          '<div class="small">' + (m.f ? '<span class="chip">formula</span> ' : '') +
          ((m.calc || []).length ? '<span class="chip">calculator</span> ' : '') +
          (m.test ? '<span class="chip">tests</span> ' : '') + (m.safety ? '<span class="chip">safety</span> ' : '') +
          (pr ? '<a class="chip" href="cocoon-projects.html?p=' + esc(pr.slug) + '">' + esc(pr.id) + '</a> ' : '') +
          ((m.q || []).length ? '<span class="chip">' + (m.q || []).length + ' question' + ((m.q || []).length === 1 ? '' : 's') + '</span>' : '') + '</div></li>';
      }).join('') + '</ol>' +
      box('note', 'How these lessons are written.', 'Every lesson follows a nineteen-section structure: lesson information, objectives, introduction, engineering principles, materials, design, drawings and generated files, procedure, calculations, interactive example, testing, troubleshooting, safety, exercise, assessment, summary, related lessons, references and revision history. That structure is this site’s convention, not the architecture document’s, and sections that do not apply to a given lesson say so rather than being padded.')
    );
    scrollToHash();
  }

  /* ---------------------------------------------------------------- lesson page */
  function lessonPage(m) {
    var c = G.course(m.course), S = L.sections(m), idx = c.modules.indexOf(m);
    var prev = idx > 0 ? c.modules[idx - 1] : null, next = idx < c.modules.length - 1 ? c.modules[idx + 1] : null;
    var side = '<div class="side-label">' + esc(c.code) + '</div><ol class="lesson-list">' +
      S.map(function (s) { return '<li><a href="#' + s.id + '"><i class="bi ' + s.icon + '"></i> ' + esc(s.title) + '</a></li>'; }).join('') +
      '</ol><div class="side-label mt-3">In this course</div><ol class="lesson-list">' +
      c.modules.map(function (o) {
        return '<li><a href="cocoon-lesson.html?m=' + esc(o.id) + '"' + (o.id === m.id ? ' class="fw-semibold"' : '') + '>' + esc(o.t) + '</a></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Cocoon Sorting Academy', 'cocoon.html'], [c.title, 'cocoon.html?c=' + c.slug], [m.t, '']]) +
      '<h1 class="mb-1">' + esc(m.t) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(m.id) + '</code> · ' + esc(c.title) + ' · module ' + m.n + ' of ' + c.modules.length + ' · ' + esc(c.level) + '</p>' +
      S.map(function (s) {
        return '<section class="panel mb-3" id="' + s.id + '"><h2 class="h5"><i class="bi ' + s.icon + '"></i> ' + s.n + '. ' + esc(s.title) + '</h2>' + s.html + '</section>';
      }).join('') +
      '<nav class="d-flex justify-content-between gap-2 my-3">' +
      (prev ? '<a class="btn btn-light" href="cocoon-lesson.html?m=' + esc(prev.id) + '"><i class="bi bi-arrow-left"></i> ' + esc(prev.t) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-light ms-auto" href="cocoon-lesson.html?m=' + esc(next.id) + '">' + esc(next.t) + ' <i class="bi bi-arrow-right"></i></a>' : '') +
      '</nav>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side + '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- project pages */
  function projectIndex() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Cocoon Sorting Academy', 'cocoon.html'], ['Projects', '']]) +
      '<h1 class="mb-1">Subsystem projects</h1>' +
      '<p class="lead">Seven builds, one per subsystem of the machine: the feeder and its singulation, the tracked conveyor, the vision station, the transillumination head, a Delta testbed, the vacuum gripper, and the sorting cell that brings them together.</p>' +
      box('warning', 'Teaching designs, not construction drawings.', 'Nothing here has been built, wired, powered or tested. No file has been checked by an electrician, a structural engineer or a safety assessor. The dimensions are arithmetically consistent with the stated rate and the cocoon size, and that is the whole of the claim.') +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Project</th><th>Role</th><th>Type</th><th>Level</th><th>Time</th><th class="text-center">Channels</th><th class="text-center">Steps</th><th class="text-center">Tests</th></tr></thead><tbody>' +
      G.projects.map(function (p) {
        return '<tr><td class="fw-semibold"><a href="cocoon-projects.html?p=' + esc(p.slug) + '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' +
          '<div class="small text-secondary"><code>' + esc(p.id) + '</code></div></td>' +
          '<td class="small">' + esc(p.cap) + '</td><td class="small">' + esc(p.kind) + '</td><td class="small">' + esc(p.level) + '</td>' +
          '<td class="small">' + esc(p.weeks) + '</td><td class="text-center small">' + ((p.ch || []).length + (p.out || []).length) + '</td>' +
          '<td class="text-center small">' + p.steps.length + '</td><td class="text-center small">' + p.tests.length + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('note', 'The machine these designs assume.', 'A rate of ' + G.machine.rate + ' cocoons per minute, which is a takt of ' + G.machine.takt + ' s; a belt pitch of ' + G.machine.pitch + ' mm at ' + G.machine.belt + ' mm/s; a cocoon of ' + esc(G.machine.cocoon) + '. ' + esc(G.machine.cocoonNote) + ' ' + esc(G.machine.rateNote)) +
      box('info', 'How the seven fit together.', esc(G.projectNote))
    );
    scrollToHash();
  }

  function projOverviewTab(p, c) {
    var a = c.architecture;
    return '<p>' + esc(p.about) + '</p>' +
      '<h3 class="h6">Geometry</h3>' +
      table(['Dimension', 'Value', 'Why it is that value'], p.geom) +
      '<h3 class="h6 mt-4">Measurement channels</h3>' +
      table(['Tag', 'Channel', 'Where', 'Why this channel exists'], (p.ch || []).map(function (ch) {
        return [ch[0], ch[2] + ' (' + (G.kinds[ch[1]] ? G.kinds[ch[1]][0] : ch[1]) + ')', ch[3], ch[4]];
      })) +
      ((p.out || []).length ? '<h3 class="h6 mt-4">Controlled outputs</h3>' +
        table(['Tag', 'Output', 'What it drives'], (p.out || []).map(function (o) { return [o[0], o[2], o[3]]; })) : '') +
      '<h3 class="h6 mt-4">Signal chain</h3>' +
      '<div class="ar-chain">' + a.steps.map(function (s, i) {
        return '<div class="ar-chain-step"><span class="ar-chain-n">' + esc(s[0]) + '</span><span class="ar-chain-t"><strong>' + esc(s[1]) + '</strong><br><span class="small">' + esc(s[2]) + '</span></span></div>' +
          (i < a.steps.length - 1 ? '<span class="ar-chain-arrow"><i class="bi bi-arrow-down"></i></span>' : '');
      }).join('') + '</div>' +
      (a.via.length ? '<h3 class="h6 mt-4">How each kind of channel gets its number</h3>' + table(['Channel kind', 'Path from the quantity to the record'], a.via) : '') +
      '<h3 class="h6 mt-4">Lessons that feed this project</h3>' +
      '<div class="chips">' + (p.modules || []).map(function (id) {
        var m = G.module(id);
        return m ? '<a class="chip" href="cocoon-lesson.html?m=' + esc(id) + '"><i class="bi bi-mortarboard"></i> ' + esc(m.t) + '</a>' : '';
      }).join('') + '</div>' +
      '<h3 class="h6 mt-4">Calculators for this build</h3><div class="chips">' + (p.calc || []).map(H.calcChip).join('') + '</div>' +
      ((p.ref || []).length ? '<h3 class="h6 mt-4">Sources behind this design</h3><div class="chips">' + (p.ref || []).map(H.refChip).join('') + '</div>' : '');
  }

  function projBuildTab(p) {
    return '<h3 class="h6" id="s-materials">Materials and equipment</h3>' +
      table(['Item', 'Specification', 'Quantity', 'Purpose'], p.mats) +
      '<h3 class="h6 mt-4" id="s-steps">Build sequence</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:4%">#</th><th>Step</th><th>Tool</th><th>Expected result</th><th>Warning</th></tr></thead><tbody>' +
      p.steps.map(function (s, i) {
        return '<tr><td class="text-secondary">' + (i + 1) + '</td><td>' + esc(s[0]) + '</td><td class="small">' + esc(s[1]) + '</td>' +
          '<td class="small">' + esc(s[2]) + '</td><td class="small text-danger-emphasis">' + esc(s[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function projTestTab(p) {
    return '<h3 class="h6">Commissioning and validation</h3>' +
      '<p>Each test states what is being tested, how, and the criterion that decides whether it passed. Record the result, not the impression.</p>' +
      table(['What you are testing', 'How', 'Pass criterion'], p.tests) +
      '<h3 class="h6 mt-4">Hazards</h3>' +
      box('warning', 'Before anyone starts', ul(p.safety)) +
      table(['Hazard class'], (p.hazard || []).map(function (h) { return [h]; })) +
      box('note', 'What this project will not teach you.', 'Mains cabinet design, the robot cell risk assessment, the determination of a required performance level and the validation of guarding are named here as the qualified work they are. This academy states the requirement and stops.');
  }

  function projCadTab(p, c) {
    return '<h3 class="h6">Mechanical parts</h3>' +
      table(['Part', 'Specification', 'Why it is there'], c.cad.parts) +
      '<h3 class="h6 mt-4">Parameters</h3>' +
      table(['Parameter', 'Value', 'Unit', 'Meaning'], c.cad.params) +
      codeBox(c.cad.file, 'FreeCAD macro (Python)', c.cad.macro, 'FreeCAD → Macro → Macros → Execute') +
      box('info', 'Why a macro and not a drawing.', 'Every dimension is a named parameter at the top of the file. Change one, run it again, and the brackets, the mounts and the clearances follow. A static drawing cannot be rechecked for a clash after you change a number.') +
      box('warning', 'Conceptual.', 'This macro has been byte-compiled as Python and never opened in FreeCAD: FreeCAD is not installed on the machine that generated it. No geometry has been built from it and no interference has been checked. It is a conceptual engineering file, not a construction drawing.');
  }

  function projPcbTab(p, c) {
    return '<h3 class="h6" id="pins">Pin assignment</h3>' +
      '<p>The ESP32 pin pools are constrained: GPIO 34, 35, 36 and 39 are input only, GPIO 0, 2, 4, 5, 12 and 15 are strapping pins, ADC2 cannot convert while Wi-Fi is on, and GPIO 6 to 11 belong to the flash. The allocation below respects all four, and the site test suite checks that it does.</p>' +
      table(['Pin or bus', 'Channel', 'Tag', 'Constraint note'], c.pcb.pins) +
      '<h3 class="h6 mt-4">Wiring schedule</h3>' +
      table(['Tag', 'Channel', 'At the controller', 'Field cable', 'What goes wrong here'], c.pcb.wiring) +
      '<h3 class="h6 mt-4">Layout rules</h3>' + ul(c.pcb.rules) +
      '<h3 class="h6 mt-4">Netlist</h3>' +
      '<p class="small text-secondary">' + c.pcb.comps.length + ' components, ' + c.pcb.nets.length + ' nets, generated from this project’s own channel list.</p>' +
      codeBox(c.pcb.file, 'KiCad netlist', c.pcb.netlist, 'Import into KiCad: File → Import → Netlist') +
      box('warning', 'Not imported.', 'KiCad is not installed on the machine that generated this. The netlist is well-formed by construction and has never been read back by the tool it is written for.');
  }

  function projSimTab(p, c) {
    var what = c.sim.kind === 'tia'
      ? 'What the 1 MΩ feedback and the 2 pF compensation do to the step response of the photodiode amplifier, and where the loop starts to ring when either one is changed. This is the circuit the whole transillumination measurement rests on.'
      : c.sim.kind === 'rs422'
        ? 'Whether the differential encoder channel delivers one clean edge per driven edge — and what arrives instead when the 120 Ω terminator is left off, which is the reflection that a pulse counter counts as a real edge.'
        : 'How slowly the opto-isolated input turns off, and how long the 10 kΩ / 100 nF filter makes an analog channel take to settle. Both are delays the firmware inherits whether or not it accounts for them.';
    return '<h3 class="h6">What the simulation answers</h3>' +
      '<p>' + esc(what) + '</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Step</th><th>Command</th><th>What to look for</th></tr></thead><tbody>' +
      c.sim.steps.map(function (s) {
        return '<tr><td class="small fw-semibold">' + esc(s[0]) + '</td><td class="small"><code>' + esc(s[1]) + '</code></td><td class="small">' + esc(s[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      codeBox(c.sim.file, 'ngspice netlist', c.sim.spice, 'Run: ngspice -b ' + c.sim.file) +
      box('warning', 'Not run.', 'ngspice is not installed on the machine that generated this deck, so it has never been simulated here. No corner frequency, settling time or waveform anywhere on this site is a simulated result: the figures in the text are hand arithmetic, and the calculators show their working.');
  }

  function projCodeTab(p, c) {
    var B = G.builds && G.builds.projects[p.id];
    return '<h3 class="h6">Portable control core</h3>' +
      '<p>Every decision this node makes lives in one header with no Arduino and no Linux in it: the Delta kinematics, the workspace check, grip verification, the §9.5 decision engine and the takt arithmetic. That is what makes it compilable and reviewable without the board, and it is the only part of the firmware that has been through a compiler.</p>' +
      (B ? box(B.core.ok ? 'info' : 'warning', 'Compiled.', 'avr-g++ 7.3.0, <code>' + esc(B.core.cmd) + '</code>, ' + B.core.errors + ' errors and ' + B.core.warnings + ' warnings. Source ' + B.core.bytes + ' bytes, hash <code>' + esc(B.core.hash) + '</code>.') : '') +
      codeBox(c.core.file, 'C++ header', c.core.src, 'Compiled for AVR as a type and syntax check') +
      '<h3 class="h6 mt-4">Host test for the core</h3>' +
      codeBox(c.core.testFile, 'C++', c.core.test, 'Never compiled and never run') +
      (B ? box('warning', 'Written, not run.', esc(B.core.testWhy)) : '') +
      '<h3 class="h6 mt-4">ESP32 firmware</h3>' +
      box('warning', 'Not compiled.', 'No Xtensa toolchain on the build machine. This sketch has not been through a compiler at all. Read it; do not assume it builds.') +
      codeBox(c.fw.file, 'C++ (Arduino, ESP32)', c.fw.src, (p.ch || []).length + ' channels, ' + c.fw.cols.length + ' CSV columns') +
      codeBox('platformio.ini', 'INI', c.fw.ini, 'Never used by PlatformIO') +
      '<h3 class="h6 mt-4">Raspberry Pi recording service</h3>' +
      (B ? box('info', 'Checked and run.', 'Byte-compiled, self-test run (' + B.selftest.checks + ' checks, ' + B.selftest.failures + ' failures), and run in replay mode against a generated fixture. Queried back: ' + esc(B.replay.query) + '. Source hash <code>' + esc(B.py.hash) + '</code>.') : '') +
      codeBox(c.pi.file, 'Python 3', c.pi.src, 'Run: python3 ' + c.pi.file + ' --selftest') +
      codeBox(c.pi.unitFile, 'systemd unit', c.pi.unit) +
      codeBox('install.sh', 'Shell', c.pi.install, 'Checked with sh -n; never executed') +
      '<h3 class="h6 mt-4">Record shape</h3>' +
      box('note', 'Why the record looks like that.', 'One row per reading, carrying the raw value as it arrived, the processed value, the unit, the calibration version and a quality flag; and a cocoon table whose tracking identifier is unique, so a duplicate is an error to report rather than a row to replace. A record that can quietly reassign an identity is worse than no record, because it is believed.') +
      table(['CSV column', 'Meaning'], c.fw.cols.map(function (col) {
        return [col, col === 't_ms' ? 'Node uptime in milliseconds, which survives a change of the host clock'
          : col === 'seq' ? 'Sample sequence number, so a gap in the record is visible as a gap'
            : /_flag$/.test(col) ? 'Quality flag for that channel: 0 ok, 1 stale, 2 out of range, 3 no reply, 4 unreachable'
              : /_raw$/.test(col) ? 'The value as the sensor gave it, before any scaling — kept so the record can be reprocessed when a calibration turns out to be wrong'
                : /_cmd$/.test(col) ? 'The commanded state of that output, recorded separately from anything measured'
                  : 'Processed channel reading in its own unit, or NA when that channel did not answer'];
      }));
  }

  function projBomTab(p, c) {
    return '<h3 class="h6">Bill of materials, instrumentation</h3>' +
      '<p>Quantities and the reason each item is there. No prices and no supplier part numbers: prices go stale, and a part number here would read as a recommendation nobody has tested.</p>' +
      table(['Item', 'Quantity', 'For', 'Why this one'], c.bom) +
      box('note', 'The machine’s own bill of materials.', 'The architecture document carries a thirty-line bill of materials for the whole machine, with its own note that final quantities and specifications are to be decided at detailed design. It is on the <a href="cocoon-architecture.html?t=bom">architecture page</a>; this table is the instrumentation for this one subsystem.');
  }

  function projectPage(p) {
    var c = E ? E.build(p) : null;
    if (!c) { $('#content').addClass('container ar-page').html(box('warning', 'Engineering generator not loaded.', 'This page needs js/ics-engineering.js.')); return; }
    var r = c.roles;
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Cocoon Sorting Academy', 'cocoon.html'], ['Projects', 'cocoon-projects.html'], [p.name, '']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div>' +
      '<h1 class="mb-1"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</h1>' +
      '<p class="lead mb-0">' + esc(p.cap) + ' · ' + esc(p.kind) + ' · ' + esc(p.level) + ' · about ' + esc(p.weeks) + '</p></div>' +
      '<div class="small text-secondary text-end"><code>' + esc(p.id) + '</code><br>' + (p.ch || []).length + ' channels, ' + (p.out || []).length + ' outputs<br>generator ' + esc(c.version) + ', revision ' + esc(c.revision) + '</div></div>' +
      box('warning', 'Read this before the files.', 'This is a teaching design. Nothing has been built, nothing has been wired, and no file here has been checked by an electrician, a structural engineer or a safety assessor. The ESP32 firmware has never been compiled, the ngspice deck has never been simulated, the netlist has never been imported and the FreeCAD macro has never been opened — because none of those tools exists on the machine that generated them. The verification tab on the academy page lists exactly what was and was not checked.') +
      (r.missing.length ? box('info', 'What this node cannot do, by its own channel list.', ul(r.missing) + '<p class="mb-0 small">The control core is still included in full, because a project that gains those channels should gain the behaviour without a rewrite. What the firmware does not do is call code for evidence it does not have.</p>') : '') +
      tabs([['over', 'Design', 'bi-diagram-2'], ['build', 'Materials and build', 'bi-hammer'], ['test', 'Testing and safety', 'bi-shield-check'],
        ['cad', 'Mechanics', 'bi-box'], ['pcb', 'Electronics', 'bi-cpu'], ['sim', 'Simulation', 'bi-activity'],
        ['code', 'Firmware and service', 'bi-code-slash'], ['bom', 'Bill of materials', 'bi-list-check']]) +
      '<div class="tab-content">' + pane('over', projOverviewTab(p, c), true) + pane('build', projBuildTab(p)) +
      pane('test', projTestTab(p)) + pane('cad', projCadTab(p, c)) + pane('pcb', projPcbTab(p, c)) +
      pane('sim', projSimTab(p, c)) + pane('code', projCodeTab(p, c)) + pane('bom', projBomTab(p, c)) + '</div>');
    openTabParam();
    openHash();
    $('#content').data('files', E.files(c));
  }

  /* ---------------------------------------------------------------- architecture page.
     The document's twenty-five sections, each with its own content and a "here" note saying what
     this edition does with it. The notes are the honest part: most of these sections describe
     behaviour a website cannot have. */
  function hereBox(text) { return box('note', 'In this edition.', esc(text)); }
  function listCols(head, rows) {
    return '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>' + esc(head[0]) + '</th><th>' + esc(head[1]) + '</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td class="fw-semibold small">' + esc(r[0]) + '</td><td class="small">' +
          (Array.isArray(r[1]) ? '<ul class="tight mb-0">' + r[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : esc(r[1])) +
          '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function archOverTab() {
    return '<h2 class="h5">What the document specifies</h2>' +
      table(['Field', 'Value'], [['Document', G.doc.id + ' version ' + G.doc.version],
        ['Status', G.doc.status], ['System', G.doc.name + ' (' + G.doc.abbr + ')'],
        ['Type', G.doc.type], ['Deployment', G.doc.deployment], ['Target throughput', G.doc.throughput],
        ['Robot', G.doc.robot], ['Classification', G.doc.classification], ['Sorting', G.doc.sorting],
        ['Supplied', G.doc.supplied]]) +
      '<p>' + esc(G.doc.purpose) + '</p>' + hereBox(G.doc.here) +
      '<h3 class="h6 mt-4">The fifteen architectural objectives</h3>' + ul(G.objectives) +
      '<h3 class="h6 mt-4">Scope</h3>' + ul(G.scope) +
      '<h3 class="h6 mt-4">The fourteen-step production workflow</h3>' + chain(G.workflow) +
      '<h3 class="h6 mt-4">Capacity</h3>' + pairs(['Measure', 'Value'], G.capacity) +
      box('warning', 'Theoretical, and labelled so in the document itself.', esc(G.capacityNote)) +
      '<h3 class="h6 mt-4">The thirteen physical units</h3>' + listCols(['Unit', 'What it does'], G.physical);
  }

  function archMechTab() {
    var M = G.mech, Gr = G.gripper;
    return '<h2 class="h5">Mechanical architecture</h2>' +
      '<h3 class="h6">Frame</h3>' + ul(M.frame) +
      '<h3 class="h6 mt-3">Materials</h3>' + ul(M.materials) +
      '<h3 class="h6 mt-3">Feeding unit</h3>' + ul(M.feeding) +
      '<h3 class="h6 mt-3">Feeding sequence</h3>' + chain(M.feedSeq) +
      '<h3 class="h6 mt-3">Singulation</h3>' + ul(M.singulation) +
      '<h3 class="h6 mt-3">Conveyor</h3>' + ul(M.conveyor) +
      '<h3 class="h6 mt-3">Preliminary dimensional envelope</h3>' + pairs(['Dimension', 'Value'], M.dims) +
      box('warning', 'Preliminary, and not a design.', esc(M.dimsNote)) +
      hereBox(M.here) +
      '<h2 class="h5 mt-4">End effector</h2>' +
      '<p><strong>' + esc(Gr.type) + '</strong></p>' + ul(Gr.components) +
      '<h3 class="h6 mt-3">Grip control flow</h3>' + chain(Gr.flow) +
      box('info', 'The step that matters.', esc(Gr.note)) +
      hereBox(Gr.here);
  }

  function archRobotTab() {
    var R = G.robot;
    return '<h2 class="h5">Delta robot architecture</h2>' +
      '<h3 class="h6">Components</h3>' + ul(R.components) +
      '<h3 class="h6 mt-3">Specification</h3>' + pairs(['Parameter', 'Value'], R.spec) +
      '<h3 class="h6 mt-3">Control chain</h3>' + chain(R.chain) +
      box('note', 'Who commands what.', esc(R.chainNote)) +
      '<h3 class="h6 mt-3">Kinematics the document lists</h3>' + ul(R.kinematics) +
      box('info', 'The equations, as the document leaves them.', esc(R.equations)) +
      hereBox(R.here) +
      '<div class="chips mt-2">' +
      '<a class="chip" href="tools.html#calc-ics-delta-ik"><i class="bi bi-calculator"></i> Inverse kinematics</a>' +
      '<a class="chip" href="tools.html#calc-ics-delta-fk"><i class="bi bi-calculator"></i> Forward kinematics</a>' +
      '<a class="chip" href="tools.html#calc-ics-delta-reach"><i class="bi bi-calculator"></i> Workspace check</a>' +
      '<a class="chip" href="cocoon-projects.html?p=delta-testbed"><i class="bi bi-hammer"></i> Delta testbed project</a></div>';
  }

  function archVisionTab() {
    var V = G.vision, In = G.internal;
    return '<h2 class="h5">Machine vision architecture</h2>' +
      '<h3 class="h6">Cameras</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Camera</th><th>Position</th><th>What it is for</th></tr></thead><tbody>' +
      V.cameras.map(function (c) { return '<tr><td class="small"><code>' + esc(c[0]) + '</code></td><td class="small">' + esc(c[1]) + '</td><td class="small">' + esc(c[2]) + '</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      '<h3 class="h6 mt-3">Hardware</h3>' + ul(V.hardware) +
      '<h3 class="h6 mt-3">Lighting</h3>' + ul(V.lighting) +
      '<h3 class="h6 mt-3">Image processing pipeline</h3>' + chain(V.pipeline) +
      '<h3 class="h6 mt-3">Processing functions</h3>' + ul(V.functions) +
      hereBox(V.here) +
      '<h2 class="h5 mt-4">Internal inspection</h2>' +
      '<p><strong>' + esc(In.method) + '</strong></p>' +
      '<h3 class="h6 mt-3">Hardware</h3>' + ul(In.hardware) +
      '<h3 class="h6 mt-3">Measurement chain</h3>' + chain(In.chain) +
      '<h3 class="h6 mt-3">Parameters derived</h3>' + ul(In.params) +
      box('warning', 'The caution the document states, kept here word for word in substance.', esc(In.caution)) +
      hereBox(In.here);
  }

  function archAiTab() {
    var A = G.ai;
    return '<h2 class="h5">AI and machine learning architecture</h2>' +
      '<h3 class="h6">Subsystems</h3>' + ul(A.subsystem) +
      '<h3 class="h6 mt-3">Recommended models</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Model</th><th>Function</th><th>Source</th></tr></thead><tbody>' +
      A.models.map(function (m) {
        var r = m[2] && G.ref(m[2]);
        return '<tr><td class="fw-semibold small">' + esc(m[0]) + '</td><td class="small">' + esc(m[1]) + '</td>' +
          '<td class="small">' + (r ? '<a href="cocoon.html?t=refs#ref-' + esc(m[2]) + '">' + esc(r.a.split(',')[0] + ' ' + r.y) + '</a>' : '<span class="text-secondary">no DOI for the canonical publication</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('note', 'About this table.', esc(A.modelNote)) +
      '<h3 class="h6 mt-3">Inference pipeline</h3>' + chain(A.pipeline) +
      '<h3 class="h6 mt-3">Classification categories</h3>' + listCols(['Category', 'Meaning'], A.classes) +
      '<h3 class="h6 mt-3">What the decision engine reads</h3>' + ul(A.decisionInputs) +
      '<h3 class="h6 mt-3">The decision engine, as the document specifies it</h3>' +
      codeBox('classify_cocoon', 'Python', A.decisionCode, 'Transcribed from §9.5; the order is part of the specification') +
      box('warning', 'Thresholds, not results.', esc(A.decisionNote)) +
      hereBox(A.here) +
      '<div class="chips mt-2"><a class="chip" href="tools.html#calc-ics-confusion"><i class="bi bi-calculator"></i> Confusion matrix</a>' +
      '<a class="chip" href="tools.html#calc-ics-recall-ci"><i class="bi bi-calculator"></i> Sample size for a measured rate</a></div>';
  }

  function archSoftTab() {
    var S = G.software, D = G.db, A = G.api;
    return '<h2 class="h5">Software architecture</h2>' +
      listCols(['Layer', 'What lives there'], S.tree) +
      '<h3 class="h6 mt-3">Technology stack</h3>' + pairs(['Component', 'Technology'], S.stack) +
      hereBox(S.here) +
      '<h2 class="h5 mt-4">Database</h2>' +
      '<p>' + esc(D.engine) + '</p>' +
      '<h3 class="h6">Entities</h3>' + listCols(['Entity', 'What it holds'], D.entities) +
      '<h3 class="h6 mt-3">Key relations</h3>' + ul(D.relations) +
      '<h3 class="h6 mt-3">Image and data storage</h3>' + ul(D.storage) +
      box('note', 'Storage.', esc(D.storageNote)) +
      hereBox(D.here) +
      '<h2 class="h5 mt-4">Local API</h2>' +
      '<p>Base URL <code>' + esc(A.base) + '</code>. Localhost only: there is no internet in this architecture at all.</p>' +
      listCols(['Module', 'Endpoints'], A.modules) +
      box('warning', 'The rule that is not negotiable.', esc(A.rule) + ' ' + esc(A.ruleWhy)) +
      hereBox(A.here);
  }

  function archCtrlTab() {
    var P = G.plc, C2 = G.comms, T = G.tracking, F = G.perf;
    return '<h2 class="h5">PLC, motion and electrical architecture</h2>' +
      '<h3 class="h6">PLC responsibilities</h3>' + ul(P.plcResp) +
      '<h3 class="h6 mt-3">Motion controller responsibilities</h3>' + ul(P.motionResp) +
      '<h3 class="h6 mt-3">Electrical architecture</h3>' + ul(P.electrical) +
      '<h3 class="h6 mt-3">Safety components</h3>' + ul(P.safetyComponents) +
      box('warning', 'Where the safety function lives.', esc(P.safetyRule)) +
      hereBox(P.here) +
      '<h2 class="h5 mt-4">Communication</h2>' +
      pairs(['Protocol', 'Used for'], C2.protocols) +
      '<h3 class="h6 mt-3">Topology</h3>' + ul(C2.topology) +
      box('note', 'Determinism, not speed.', esc(C2.rule) + ' ' + esc(C2.ruleWhy)) +
      hereBox(C2.here) +
      '<h2 class="h5 mt-4">Cocoon tracking</h2>' +
      '<h3 class="h6">What is recorded for each cocoon</h3>' + ul(T.fields) +
      '<h3 class="h6 mt-3">Tracking flow</h3>' + chain(T.flow) +
      box('warning', 'The anti-misassociation rule.', esc(T.rule) + ' ' + esc(T.ruleWhy)) +
      hereBox(T.here) +
      '<h2 class="h5 mt-4">Performance</h2>' +
      '<p>' + esc(F.takt) + '</p>' +
      '<h3 class="h6">Pipeline stages</h3>' + chain(F.pipeline) +
      box('note', 'Why a pipeline.', esc(F.pipelineRule)) +
      '<h3 class="h6 mt-3">Proposed performance targets</h3>' + pairs(['Measure', 'Proposed target'], F.targets) +
      box('warning', 'Proposed, every one of them.', esc(F.targetNote) + ' ' + esc(F.robotNote)) +
      hereBox(F.here) +
      '<div class="chips mt-2"><a class="chip" href="tools.html#calc-ics-takt"><i class="bi bi-calculator"></i> Takt time</a>' +
      '<a class="chip" href="tools.html#calc-ics-robot-cycle"><i class="bi bi-calculator"></i> Pick-and-place cycle</a>' +
      '<a class="chip" href="tools.html#calc-ics-encoder"><i class="bi bi-calculator"></i> Encoder resolution</a></div>';
  }

  function archSafeTab() {
    var S = G.safety, Se = G.security;
    return '<h2 class="h5">Safety architecture</h2>' +
      '<h3 class="h6">Standards the document cites</h3>' +
      pairs(['Standard', 'Title'], S.standards) +
      box('warning', 'Cited, not complied with.', esc(S.standardsNote)) +
      '<h3 class="h6 mt-3">Safety requirements</h3>' + ul(S.requirements) +
      box('warning', 'Performance level.', esc(S.plRule) + ' ' + esc(S.plWhy)) +
      hereBox(S.here) +
      '<h2 class="h5 mt-4">Security</h2>' +
      '<h3 class="h6">Authentication and access</h3>' + ul(Se.auth) +
      '<h3 class="h6 mt-3">Data</h3>' + ul(Se.data) +
      '<h3 class="h6 mt-3">Network</h3>' + ul(Se.network) +
      hereBox(Se.here);
  }

  function archBomTab() {
    var D = G.deploy;
    return '<h2 class="h5">Bill of materials</h2>' +
      '<p>The document’s thirty line items for the whole machine, with its own note about what is still to be decided.</p>' +
      pairs(['Item', 'Quantity'], G.bom) +
      box('warning', 'Not a purchase list.', esc(G.bomNote)) +
      '<h2 class="h5 mt-4">Offline deployment</h2>' +
      '<p>' + esc(D.model) + '</p>' +
      '<h3 class="h6">Components installed locally</h3>' + ul(D.components) +
      '<h3 class="h6 mt-3">Installation</h3>' + chain(D.install) +
      box('note', 'Licensing.', esc(D.licenceNote)) +
      hereBox(D.here);
  }

  function archTestTab() {
    return '<h2 class="h5">Testing architecture</h2>' +
      '<p>Thirty-five tests in five groups: seven mechanical, six vision, seven AI, eight robot and seven industrial. They are the document’s tests, for a machine that does not exist yet; none of them has been run.</p>' +
      listCols(['Group', 'Tests'], G.testing) +
      box('warning', 'What was actually run for this site.', esc(G.testingHere)) +
      '<p class="small mb-0">The full record of what this edition compiled, ran and could not run is on the <a href="cocoon.html?t=builds">verification tab</a>.</p>';
  }

  function archRoadTab() {
    return '<h2 class="h5">Development roadmap</h2>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Phase</th><th>Deliverable</th><th>Status here</th><th>What that means</th></tr></thead><tbody>' +
      G.phases.map(function (p) {
        return '<tr><td class="small fw-semibold">' + p.n + '. ' + esc(p.t) + '</td><td class="small">' + esc(p.del) + '</td>' +
          '<td>' + pill(p.here) + '</td><td class="small">' + esc(p.note) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('note', 'Duration.', esc(G.roadmapNote)) +
      '<h3 class="h6 mt-4">Future expansion</h3>' + ul(G.expansion) +
      box('note', 'On expansion.', esc(G.expansionNote)) +
      '<h3 class="h6 mt-4">What this edition treats as its own release criteria</h3>' + ul(G.release);
  }

  function architecturePage() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Cocoon Sorting Academy', 'cocoon.html'], ['Architecture', '']]) +
      '<h1 class="mb-1">' + esc(G.doc.abbr) + ' system architecture</h1>' +
      '<p class="lead">Every section of ' + esc(G.doc.id) + ' version ' + esc(G.doc.version) + ', taught in full, with what this offline edition does and does not do at each layer.</p>' +
      NOTICE +
      tabs([['over', 'System', 'bi-diagram-3'], ['mech', 'Mechanics and gripper', 'bi-gear-wide-connected'],
        ['robot', 'Delta robot', 'bi-robot'], ['vision', 'Vision and optics', 'bi-camera'],
        ['ai', 'AI and decision', 'bi-cpu'], ['soft', 'Software and data', 'bi-window-stack'],
        ['ctrl', 'Control and performance', 'bi-sliders'], ['safe', 'Safety and security', 'bi-shield-exclamation'],
        ['bom', 'Materials and deployment', 'bi-list-check'], ['test', 'Testing', 'bi-clipboard-check'],
        ['road', 'Roadmap', 'bi-signpost-split']]) +
      '<div class="tab-content">' + pane('over', archOverTab(), true) + pane('mech', archMechTab()) +
      pane('robot', archRobotTab()) + pane('vision', archVisionTab()) + pane('ai', archAiTab()) +
      pane('soft', archSoftTab()) + pane('ctrl', archCtrlTab()) + pane('safe', archSafeTab()) +
      pane('bom', archBomTab()) + pane('test', archTestTab()) + pane('road', archRoadTab()) + '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'cocoon') {
      var c = AR.param('c') && G.course(AR.param('c'));
      if (c) { coursePage(c); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'cocoon-lesson') {
      var m = AR.param('m') && G.module(AR.param('m'));
      if (m) lessonPage(m);
      else {
        $('#content').addClass('container ar-page').html(
          crumbs([['Home', 'index.html'], ['Cocoon Sorting Academy', 'cocoon.html'], ['Lesson', '']]) +
          '<h1>Pick a lesson</h1>' + box('info', 'No lesson named.', 'This page needs a lesson id, for example <code>cocoon-lesson.html?m=ICS-C01-01</code>. The full list is on the <a href="cocoon.html?t=curriculum">curriculum tab</a>.'));
      }
    }
    if (page === 'cocoon-projects') {
      var p = AR.param('p') && G.project(AR.param('p'));
      if (p) projectPage(p); else projectIndex();
    }
    if (page === 'cocoon-architecture') architecturePage();
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
})(jQuery);
