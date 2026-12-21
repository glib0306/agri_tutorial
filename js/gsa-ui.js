/* AgroRobot Academy — GrainStorage Academy pages: grainstorage.html (overview and ?c=course),
   grainstorage-lesson.html (?m=module, the 19-section lesson), grainstorage-projects.html
   (index and ?p=project, with the generated engineering files) and grainstorage-platform.html
   (the SRS, architecture, database, UI, CMS, authoring standard, roadmap and traceability).
   Content comes from js/data-gsa*.js, the lessons from js/gsa-lessons.js, the engineering files
   from js/gsa-engineering.js and the verification record from js/data-gsa-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, G = AR.gsa, esc = AR.esc;
  if (!G || !AR.gsaLesson) return;
  var L = AR.gsaLesson, H = L.h, E = AR.gsaEng;
  var ul = H.ul, table = H.table, box = H.box, none = H.none;
  var STATUS = { done: ['Done in this edition', 'ok'], partial: ['Partly done', 'warn'],
    todo: ['Not done here', 'muted'], server: ['Needs the server edition', 'info'], na: ['Does not apply here', 'muted'] };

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

  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches the curriculum of <em>' + esc(G.source.spec) + '</em> (supplied ' + esc(G.source.supplied) + '). ' +
    'Course titles, module titles, the curriculum order, the requirement and table names, the 19-section lesson structure and the acceptance targets keep the specification’s wording. ' +
    'Every explanation, formula, procedure, exercise, quiz, engineering file and project design is written for this site. ' +
    '<strong>Nothing here has been built or measured:</strong> the projects are teaching designs, no drawing here is an approved construction drawing, and the verification record says exactly which files went through a compiler and which did not.</div>';

  /* ---------------------------------------------------------------- overview */
  function courseCard(c) {
    var q = c.modules.reduce(function (a, m) { return a + (m.q || []).length; }, 0);
    return '<div class="col"><section class="panel h-100" id="course-' + esc(c.slug) + '">' +
      '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + esc(c.icon) + '"></i></span>' +
      '<div><h3 class="h6 mb-0">' + esc(c.title) + '</h3>' +
      '<div class="small text-secondary"><code>' + esc(c.code) + '</code> · ' + c.modules.length + ' lessons · ' + c.level + '</div></div></div>' +
      '<p class="small mb-2">' + esc(c.about) + '</p>' +
      '<div class="small text-secondary mb-2">' + q + ' assessment question' + (q === 1 ? '' : 's') + '</div>' +
      '<a class="btn btn-sm btn-light" href="grainstorage.html?c=' + esc(c.slug) + '"><i class="bi bi-arrow-right-short"></i> Open course</a>' +
      '</section></div>';
  }

  function coursesTab() {
    return '<h2 class="h5">The fifteen courses</h2>' +
      '<p>The curriculum runs from why grain spoils to a 10-tonne instrumented store. Each course states its level, and the lessons inside it follow the 19-section structure the specification sets out.</p>' +
      '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + G.courses.map(courseCard).join('') + '</div>';
  }

  function curriculumTab() {
    var rows = G.modules().map(function (m) {
      var c = G.course(m.course);
      return '<tr data-course="' + esc(m.course) + '" data-text="' + esc((m.id + ' ' + m.t + ' ' + m.x + ' ' + c.title).toLowerCase()) + '">' +
        '<td class="small text-secondary"><code>' + esc(m.id) + '</code></td>' +
        '<td class="fw-semibold"><a href="grainstorage-lesson.html?m=' + esc(m.id) + '">' + esc(m.t) + '</a></td>' +
        '<td class="small">' + esc(c.title) + '</td>' +
        '<td class="small text-center">' + (m.f ? '<i class="bi bi-calculator" title="has a formula"></i>' : '') +
        (m.steps ? ' <i class="bi bi-list-ol" title="has a procedure"></i>' : '') +
        (m.safety ? ' <i class="bi bi-shield-exclamation" title="has specific safety requirements"></i>' : '') +
        (m.project ? ' <i class="bi bi-hammer" title="feeds a practical project"></i>' : '') + '</td>' +
        '<td class="small text-center">' + ((m.q || []).length || '') + '</td></tr>';
    }).join('');
    return '<h2 class="h5">Every lesson in the academy</h2>' +
      '<p>One lesson per module: ' + G.moduleCount() + ' of them. The specification plans 139 modules and its own course lists number ' + G.moduleCount() + '; this edition builds all of them and reports the difference rather than dropping six.</p>' +
      '<div class="row g-2 align-items-end mb-3"><div class="col-sm-6 col-lg-4"><label class="form-label small mb-1" for="gs-filter">Search the curriculum</label>' +
      '<input id="gs-filter" class="form-control form-control-sm" type="search" placeholder="hermetic, aeration, mycotoxin, load cell…"></div>' +
      '<div class="col-sm-6 col-lg-4"><label class="form-label small mb-1" for="gs-course">Course</label><select id="gs-course" class="form-select form-select-sm">' +
      '<option value="">All courses</option>' + G.courses.map(function (c) { return '<option value="' + esc(c.slug) + '">' + esc(c.code + ' — ' + c.title) + '</option>'; }).join('') +
      '</select></div><div class="col-lg-4"><div class="small text-secondary" id="gs-count"></div></div></div>' +
      '<div class="table-wrap"><table class="table table-sm align-middle" id="gs-curriculum"><thead><tr>' +
      '<th>ID</th><th>Lesson</th><th>Course</th><th class="text-center">Contains</th><th class="text-center">Questions</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function projectsTab() {
    return '<h2 class="h5">The seven practical projects</h2>' +
      '<p>Each project carries its geometry, materials, channel list, build sequence, commissioning tests, hazards and a set of generated engineering files. They are teaching designs: nothing has been built.</p>' +
      '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + G.projects.map(function (p) {
        return '<div class="col"><section class="panel h-100">' +
          '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + esc(p.icon) + '"></i></span>' +
          '<div><h3 class="h6 mb-0">' + esc(p.name) + '</h3><div class="small text-secondary">' + esc(p.cap + ' · ' + p.kind + ' · ' + p.level) + '</div></div></div>' +
          '<p class="small mb-2">' + esc(p.about.split('. ')[0]) + '.</p>' +
          '<div class="small text-secondary mb-2">' + (p.ch || []).length + ' channels · ' + (p.out || []).length + ' outputs · ' + p.steps.length + ' build steps · ' + p.tests.length + ' tests</div>' +
          '<a class="btn btn-sm btn-light" href="grainstorage-projects.html?p=' + esc(p.slug) + '"><i class="bi bi-arrow-right-short"></i> Open project</a>' +
          '</section></div>';
      }).join('') + '</div>';
  }

  function calcTab() {
    var ids = {};
    G.modules().forEach(function (m) { (m.calc || []).forEach(function (c) { ids[c] = (ids[c] || 0) + 1; }); });
    G.projects.forEach(function (p) { (p.calc || []).forEach(function (c) { ids[c] = (ids[c] || 0) + 1; }); });
    var rows = Object.keys(ids).sort().map(function (id) {
      var c = AR.calc && AR.calc.get(id);
      return [id, c ? c.title : 'not implemented', String(ids[id]), c ? (c.cases || []).length + ' reference case(s) checked by the test suite' : '—'];
    });
    return '<h2 class="h5">Calculators</h2>' +
      '<p>The specification names twelve interactive calculators. The lessons needed more calculation areas than that, so this edition has ' + rows.length + ', each with its units, its assumptions, input validation, worked steps and at least one reference case that the site test suite checks on every run.</p>' +
      '<div class="chips mb-3">' + Object.keys(ids).sort().map(H.calcChip).join('') + '</div>' +
      table(['Calculator id', 'Title', 'Lessons and projects using it', 'Verification'], rows);
  }

  function buildsTab() {
    var B = G.builds;
    if (!B) return none('No verification record is loaded.');
    var rows = G.projects.map(function (p) {
      var r = B.projects[p.id] || {};
      return [p.id,
        r.core && r.core.ok ? 'compiled, 0 warnings' : 'not compiled',
        r.py && r.py.ok ? 'syntax ok' : 'failed',
        r.selftest && r.selftest.ok ? 'passed' : 'failed',
        r.replay && r.replay.ok ? r.replay.rows + ' readings written' : 'not run',
        'not compiled'];
    });
    return '<h2 class="h5">What was actually verified</h2>' +
      box('warning', 'The ESP32 firmware has not been compiled.', 'The machine this academy was built on has an AVR toolchain and no Xtensa toolchain. The generated ESP32 sketches have not been through a compiler at all. What was compiled is the portable control core that each sketch includes, built for AVR with <code>-Wall -Wextra</code>. Reading a sketch is not the same as building one, and this page will keep saying so until a real build happens.') +
      table(['Project', 'Control core (AVR, -Wall -Wextra)', 'Pi service syntax', 'Service self-test', 'Replay run into SQLite', 'ESP32 sketch'], rows) +
      '<h3 class="h6 mt-4">Tools on the build machine</h3>' +
      table(['Tool', 'Version or status'], [['avr-g++', B.tools['avr-g++']], ['Python', B.tools.python], ['SQLite', B.tools.sqlite],
        ['Not installed', B.tools.missing.join(', ')]]) +
      '<h3 class="h6 mt-4">Totals</h3>' +
      table(['Measure', 'Result'], [['Projects', String(B.summary.projects)],
        ['Control cores compiled clean', B.summary.coresCompiled + ' of ' + B.summary.projects + ', with ' + B.summary.coreWarnings + ' warnings'],
        ['Pi services syntax-checked', String(B.summary.pyCompiled)],
        ['Service self-tests passed', String(B.summary.selftestsPassed)],
        ['Replay runs completed', String(B.summary.replaysRun)],
        ['Readings written to real SQLite databases', String(B.summary.rowsWritten)],
        ['CAD macros syntax-checked', String(B.summary.cadChecked)],
        ['Install scripts checked with sh -n', String(B.summary.installChecked)],
        ['ESP32 firmware compiled', String(B.summary.firmwareCompiled) + ' — no Xtensa toolchain'],
        ['ngspice simulations run', String(B.summary.spiceRun) + ' — ngspice not installed']]) +
      box('note', 'What a replay run proves.', 'It proves the service parses the node’s output, writes one row per reading, keeps the raw value, flags a missing channel as missing rather than as zero, logs a malformed line as an event and produces a database you can query. It proves nothing at all about a sensor, because no sensor was involved.');
  }

  function refsTab() {
    var ids = Object.keys(G.refs).sort(function (a, b) { return G.refs[a].y - G.refs[b].y; });
    return '<h2 class="h5">References</h2>' +
      '<p>' + ids.length + ' sources, every one with its metadata checked against Crossref on ' + esc(G.refChecked) + '. The specification targets 200 or more; reaching that honestly means reading 200 papers, and listing 200 would mean citing work nobody here has read.</p>' +
      '<ol class="tight">' + ids.map(function (id) {
        var r = G.refs[id];
        return '<li id="ref-' + esc(id) + '"><span class="fw-semibold">' + esc(r.a) + ' (' + r.y + ').</span> ' + esc(r.t) + '. <em>' + esc(r.j) + '</em>' +
          (r.v && r.v !== '—' ? ', ' + esc(r.v) : '') + (r.p && r.p !== '—' ? ', ' + esc(r.p) : '') + '. ' +
          '<a href="https://doi.org/' + esc(r.doi) + '" target="_blank" rel="noopener">doi:' + esc(r.doi) + '</a>' +
          '<div class="small text-secondary">' + esc(r.cls) + ' · ' + esc(r.ev) + '</div>' +
          '<div class="small text-secondary">Cited by: ' + (G.modules().filter(function (m) { return (m.ref || []).indexOf(id) !== -1; })
            .map(function (m) { return '<a href="grainstorage-lesson.html?m=' + esc(m.id) + '">' + esc(m.id) + '</a>'; }).join(', ') || 'no lesson yet') + '</div></li>';
      }).join('') + '</ol>';
  }

  function acceptTab() {
    return '<h2 class="h5">Against the specification</h2>' +
      '<p>The specification ends with a numeric acceptance baseline. Here is this edition measured against it, including where it falls short.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Item</th><th>Target</th><th>This edition</th><th>Status</th></tr></thead><tbody>' +
      G.baseline.map(function (r) {
        return '<tr><td class="fw-semibold">' + esc(r[0]) + '</td><td class="small">' + esc(r[1]) + '</td><td class="small">' + esc(r[2]) + '</td><td>' + pill(r[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h3 class="h6 mt-4">Section by section</h3>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Specification section</th><th>What it asks for</th><th>Status</th><th>Where it stands here</th></tr></thead><tbody>' +
      G.trace.map(function (r) {
        return '<tr><td class="fw-semibold small">' + esc(r[0]) + '</td><td class="small">' + esc(r[1]) + '</td><td>' + pill(r[2]) + '</td><td class="small">' + esc(r[3]) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('warning', 'The acceptance criterion that is not met.', 'The specification requires technical, scientific, safety and editorial review before anything is published. No lesson here has had any of that. Everything on this site is at the DRAFT state of the specification’s own publication workflow, and the lesson pages say so in their first and last sections.');
    }

  function reviewTab() {
    return '<h2 class="h5">Review notes</h2>' +
      '<p>Everything found while building this that a reader should know, including the places where this edition does not do what the specification asks.</p>' +
      G.review.map(function (r) {
        return '<section class="panel mb-3"><h3 class="h6">' + esc(r.h) + '</h3><p class="mb-0 small">' + esc(r.x) + '</p></section>';
      }).join('') +
      box('note', 'Why these are on the site rather than in a commit message.', 'A learner who finds the module count does not match, or that the firmware was never compiled, should find it from the site itself rather than by discovering it. The specification’s content rules require stated assumptions and identified limitations; this page is where the ones that apply to the whole academy live.');
  }

  function overview() {
    var mods = G.moduleCount(), q = G.quizCount();
    $('#content').html(
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">GrainStorage Academy</h1>' +
      '<p class="lead mb-0">Fifteen courses, ' + mods + ' lessons and seven buildable projects on keeping harvested grain alive: drying it, sealing it, cooling it, measuring it and knowing when it is going wrong.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-light" href="grainstorage-projects.html"><i class="bi bi-hammer"></i> Projects</a>' +
      '<a class="btn btn-light" href="grainstorage-platform.html"><i class="bi bi-diagram-3"></i> Platform</a></div></div>' +
      NOTICE +
      '<div class="row row-cols-2 row-cols-md-3 row-cols-lg-6 g-2 my-3">' +
      [['Courses', G.courses.length], ['Lessons', mods], ['Projects', G.projects.length],
        ['Calculators', 18], ['Questions', q], ['References', G.refCount()]].map(function (s) {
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
    var $t = $('#gs-filter'), $c = $('#gs-course'), $rows = $('#gs-curriculum tbody tr'), $n = $('#gs-count');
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
      crumbs([['Home', 'index.html'], ['GrainStorage Academy', 'grainstorage.html'], [c.title, '']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div>' +
      '<h1 class="mb-1"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h1>' +
      '<p class="lead mb-0">' + esc(c.about) + '</p></div>' +
      '<div class="small text-secondary text-end"><code>' + esc(c.code) + '</code><br>' + esc(c.level) + '<br>' + c.modules.length + ' lessons</div></div>' +
      '<div class="row row-cols-2 row-cols-md-4 g-2 my-3">' +
      [['Lessons', c.modules.length], ['With a formula', withF], ['Questions', q], ['Linked projects', Object.keys(projects).length]].map(function (s) {
        return '<div class="col"><div class="panel text-center py-2"><div class="h4 mb-0">' + s[1] + '</div><div class="small text-secondary">' + esc(s[0]) + '</div></div></div>';
      }).join('') + '</div>' +
      '<ol class="lesson-list">' + c.modules.map(function (m) {
        var pr = m.project ? G.project(m.project) : null;
        return '<li><a href="grainstorage-lesson.html?m=' + esc(m.id) + '"><strong>' + esc(m.t) + '</strong></a>' +
          '<div class="small text-secondary">' + esc(m.x.split('. ')[0]) + '.</div>' +
          '<div class="small">' + (m.f ? '<span class="chip">formula</span> ' : '') + (m.steps ? '<span class="chip">procedure</span> ' : '') +
          (m.test ? '<span class="chip">tests</span> ' : '') + (m.safety ? '<span class="chip">safety</span> ' : '') +
          (pr ? '<a class="chip" href="grainstorage-projects.html?p=' + esc(pr.slug) + '">' + esc(pr.id) + '</a> ' : '') +
          ((m.q || []).length ? '<span class="chip">' + (m.q || []).length + ' question' + ((m.q || []).length === 1 ? '' : 's') + '</span>' : '') + '</div></li>';
      }).join('') + '</ol>' +
      box('note', 'How these lessons are written.', 'Every lesson in this course follows the 19-section authoring standard of the specification: lesson information, objectives, introduction, principles, materials, design, drawings, procedure, calculations, interactive example, testing, troubleshooting, safety, exercise, assessment, summary, related lessons, references and revision history. Sections that do not apply to a given lesson say so rather than being padded.')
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
        return '<li><a href="grainstorage-lesson.html?m=' + esc(o.id) + '"' + (o.id === m.id ? ' class="fw-semibold"' : '') + '>' + esc(o.t) + '</a></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['GrainStorage Academy', 'grainstorage.html'], [c.title, 'grainstorage.html?c=' + c.slug], [m.t, '']]) +
      '<h1 class="mb-1">' + esc(m.t) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(m.id) + '</code> · ' + esc(c.title) + ' · module ' + m.n + ' of ' + c.modules.length + ' · ' + esc(c.level) + '</p>' +
      S.map(function (s) {
        return '<section class="panel mb-3" id="' + s.id + '"><h2 class="h5"><i class="bi ' + s.icon + '"></i> ' + s.n + '. ' + esc(s.title) + '</h2>' + s.html + '</section>';
      }).join('') +
      '<nav class="d-flex justify-content-between gap-2 my-3">' +
      (prev ? '<a class="btn btn-light" href="grainstorage-lesson.html?m=' + esc(prev.id) + '"><i class="bi bi-arrow-left"></i> ' + esc(prev.t) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-light ms-auto" href="grainstorage-lesson.html?m=' + esc(next.id) + '">' + esc(next.t) + ' <i class="bi bi-arrow-right"></i></a>' : '') +
      '</nav>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side + '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- project pages */
  function projectIndex() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['GrainStorage Academy', 'grainstorage.html'], ['Projects', '']]) +
      '<h1 class="mb-1">Practical projects</h1>' +
      '<p class="lead">Seven builds, from a 100 kg sealed drum to a 10-tonne instrumented store. Each one carries its geometry, its materials, a build sequence with a warning on every step, commissioning tests with pass criteria, its hazards, and generated engineering files.</p>' +
      box('warning', 'Teaching designs, not construction drawings.', 'Nothing here has been built, load-tested, or checked by a structural engineer or an electrician. The dimensions are arithmetically consistent with the stated capacity and bulk density, and that is the whole of the claim.') +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Project</th><th>Capacity</th><th>Type</th><th>Level</th><th>Time</th><th class="text-center">Channels</th><th class="text-center">Steps</th><th class="text-center">Tests</th></tr></thead><tbody>' +
      G.projects.map(function (p) {
        return '<tr><td class="fw-semibold"><a href="grainstorage-projects.html?p=' + esc(p.slug) + '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' +
          '<div class="small text-secondary"><code>' + esc(p.id) + '</code></div></td>' +
          '<td class="small">' + esc(p.cap) + '</td><td class="small">' + esc(p.kind) + '</td><td class="small">' + esc(p.level) + '</td>' +
          '<td class="small">' + esc(p.weeks) + '</td><td class="text-center small">' + ((p.ch || []).length + (p.out || []).length) + '</td>' +
          '<td class="text-center small">' + p.steps.length + '</td><td class="text-center small">' + p.tests.length + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('note', 'The grain these designs assume.', esc(G.grain.crop) + ' at ' + G.grain.moist + ' % wet basis or drier, bulk density ' + G.grain.bulk + ' kg/m³. ' + esc(G.grain.bulkNote) + ' ' + esc(G.grain.moistNote))
    );
    scrollToHash();
  }

  function projOverviewTab(p, c) {
    var a = c.architecture;
    return '<p>' + esc(p.about) + '</p>' +
      '<h3 class="h6">Geometry and capacity</h3>' +
      table(['Dimension', 'Value', 'Why it is that value'], p.geom) +
      '<h3 class="h6 mt-4">Measurement channels</h3>' +
      table(['Tag', 'Channel', 'Where', 'Why this channel exists'], (p.ch || []).map(function (ch) {
        return [ch[0], ch[2] + ' (' + (G.kinds[ch[1]] ? G.kinds[ch[1]][0] : ch[1]) + ')', ch[3], ch[4]];
      })) +
      ((p.out || []).length ? '<h3 class="h6 mt-4">Control outputs</h3>' +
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
        return m ? '<a class="chip" href="grainstorage-lesson.html?m=' + esc(id) + '"><i class="bi bi-mortarboard"></i> ' + esc(m.t) + '</a>' : '';
      }).join('') + '</div>' +
      '<h3 class="h6 mt-4">Calculators for this build</h3><div class="chips">' + (p.calc || []).map(H.calcChip).join('') + '</div>';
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
      box('note', 'What this project will not teach you.', 'Confined-space entry procedure, fumigant application, structural design and mains installation are named here as the qualified work they are. The academy states the requirement and stops.');
  }

  function projCadTab(p, c) {
    return '<h3 class="h6">Enclosure design</h3>' +
      table(['Part', 'Specification', 'Why it is there'], c.cad.parts) +
      '<h3 class="h6 mt-4">Parameters</h3>' +
      table(['Parameter', 'Value', 'Unit', 'Meaning'], c.cad.params) +
      codeBox(c.cad.file, 'FreeCAD macro (Python)', c.cad.macro, 'FreeCAD → Macro → Macros → Execute') +
      box('info', 'Why a macro and not a drawing.', 'Every dimension is a named parameter at the top of the file. Change one, run it again, and the box, the gland row and the relay footprints all follow. A static drawing cannot be checked for a clash after you change it.') +
      box('warning', 'Conceptual.', 'This macro has been syntax-checked as Python and never opened in FreeCAD on the machine that generated it. It is a conceptual engineering file, not a construction drawing.');
  }

  function projPcbTab(p, c) {
    return '<h3 class="h6" id="pins">Pin assignment</h3>' +
      '<p>The ESP32 pin pools are constrained: GPIO 34, 35, 36 and 39 are input only, GPIO 0, 2, 4, 5, 12 and 15 are strapping pins, ADC2 is unusable while Wi-Fi is on, and GPIO 6 to 11 belong to the flash. The allocation below respects all four constraints, and the site test suite checks that it does.</p>' +
      table(['Pin or bus', 'Channel', 'Tag', 'Constraint note'], c.pcb.pins) +
      '<h3 class="h6 mt-4">Wiring schedule</h3>' +
      table(['Tag', 'Channel', 'At the controller', 'Field cable', 'What goes wrong here'], c.pcb.wiring) +
      '<h3 class="h6 mt-4">Layout rules</h3>' + ul(c.pcb.rules) +
      '<h3 class="h6 mt-4">Netlist</h3>' +
      '<p class="small text-secondary">' + c.pcb.comps.length + ' components, ' + c.pcb.nets.length + ' nets, generated from the channel list.</p>' +
      codeBox(c.pcb.file, 'KiCad netlist', c.pcb.netlist, 'Import into KiCad: File → Import → Netlist') +
      box('warning', 'Not imported.', 'KiCad is not installed on the machine that generated this. The netlist is well-formed by construction and has not been opened by the tool it is written for.');
  }

  function projSimTab(p, c) {
    return '<h3 class="h6">What the simulation answers</h3>' +
      '<p>One question, and it is the question that decides whether a long temperature string works at all: can the 1-Wire bus rise to a valid logic high inside its timing window, with the cable capacitance and the device count of this design?</p>' +
      '<ol class="tight">' + c.sim.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      codeBox(c.sim.file, 'ngspice netlist', c.sim.spice, 'Run: ngspice -b ' + c.sim.file) +
      box('warning', 'Not run.', 'ngspice is not installed on the machine that generated this netlist, so it has not been simulated here. The circuit it models is simple enough to check by hand, and the rise-time arithmetic is also in the pull-up calculator.');
  }

  function projCodeTab(p, c) {
    var B = G.builds && G.builds.projects[p.id];
    var out = '<h3 class="h6">Portable control core</h3>' +
      '<p>Every decision the controller makes lives in one header with no Arduino and no ESP32 in it. That is what makes it compilable, readable and testable without the board — and it is the only part of the firmware that has been through a compiler.</p>' +
      (B ? box(B.core.ok ? 'info' : 'warning', 'Compiled.', 'avr-g++ 7.3.0, <code>-Wall -Wextra</code>, ' + B.core.errors + ' errors and ' + B.core.warnings + ' warnings. Object file ' + B.core.bytes + ' bytes. Source hash <code>' + esc(B.core.hash) + '</code>.') : '') +
      codeBox(c.core.file, 'C++ header', c.core.src, 'Compiled for AVR as a type and syntax check') +
      '<h3 class="h6 mt-4">Core test program</h3>' +
      codeBox(c.core.testFile, 'C++', c.core.test, 'Compiled for AVR; not executed here — no host compiler') +
      box('warning', 'Compiled, not run.', 'There is no host C++ compiler and no AVR simulator on the build machine, so this program has never executed as C++. The same arithmetic is implemented again in the Python service, whose self-test did run and did pass, and a third time in this site’s calculators, which the test suite checks.') +
      '<h3 class="h6 mt-4">ESP32 firmware</h3>' +
      box('warning', 'Not compiled.', 'No Xtensa toolchain on the build machine. This sketch has not been through a compiler at all. Read it; do not assume it builds.') +
      codeBox(c.fw.file, 'C++ (Arduino, ESP32)', c.fw.src, (p.ch || []).length + ' channels, ' + c.fw.cols.length + ' CSV columns') +
      codeBox('platformio.ini', 'INI', c.fw.ini) +
      '<h3 class="h6 mt-4">Raspberry Pi logging service</h3>' +
      (B ? box('info', 'Checked and run.', 'Syntax-checked with py_compile, self-test passed, and run in replay mode against a generated fixture: ' +
        (B.replay.rows || 0) + ' readings written into a real SQLite database across ' + (B.replay.channels || 0) + ' channels, ' +
        ((B.replay.quality && B.replay.quality.missing) || 0) + ' of them recorded as missing rather than as zero, and ' +
        ((B.replay.events && B.replay.events.parse_error) || 0) + ' malformed line logged as an event. Source hash <code>' + esc(B.py.hash) + '</code>.') : '') +
      codeBox(c.pi.file, 'Python 3', c.pi.src, 'Run: python3 ' + c.pi.file + ' --selftest') +
      codeBox('grainstorage-' + p.slug + '.service', 'systemd unit', c.pi.unit) +
      codeBox('install.sh', 'Shell', c.pi.install, 'Checked with sh -n') +
      '<h3 class="h6 mt-4">Record shape</h3>' +
      box('note', 'Why the database looks like that.', 'One row per reading, carrying the raw value as it arrived, the processed value, the unit, the calibration version and a quality flag. A database holding only processed values cannot be reprocessed when the calibration turns out to be wrong, and the calibration always turns out to be wrong at least once.') +
      table(['CSV column', 'Meaning'], c.fw.cols.map(function (col) {
        return [col, col === 't_ms' ? 'Node uptime in milliseconds, which survives a change of the Pi clock'
          : col === 'rh_at_grain_pct' ? 'The ambient humidity referred to grain temperature: the number the aeration decision is made on'
            : col === 'aerate' ? 'The decision the node made, recorded so it can be audited against the conditions'
              : 'Channel reading, or NA when that channel did not answer'];
      }));
    return out;
  }

  function projBomTab(p, c) {
    return '<h3 class="h6">Bill of materials, instrumentation</h3>' +
      '<p>Quantities and the reason each item is there. No prices and no supplier part numbers: prices go stale, and a part number here would read as a recommendation nobody has tested.</p>' +
      table(['Item', 'Quantity', 'For', 'Why this one'], c.bom) +
      box('note', 'Structure and materials.', 'The bin, the floor, the liner and the timber are in the materials table on the build tab. This table is the instrumentation.');
  }

  function projectPage(p) {
    var c = E ? E.build(p) : null;
    if (!c) { $('#content').addClass('container ar-page').html(box('warning', 'Engineering generator not loaded.', 'This page needs js/gsa-engineering.js.')); return; }
    var r = c.roles;
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['GrainStorage Academy', 'grainstorage.html'], ['Projects', 'grainstorage-projects.html'], [p.name, '']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div>' +
      '<h1 class="mb-1"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</h1>' +
      '<p class="lead mb-0">' + esc(p.cap) + ' · ' + esc(p.kind) + ' · ' + esc(p.level) + ' · about ' + esc(p.weeks) + '</p></div>' +
      '<div class="small text-secondary text-end"><code>' + esc(p.id) + '</code><br>' + (p.ch || []).length + ' channels, ' + (p.out || []).length + ' outputs<br>generator ' + esc(c.version) + ', revision ' + esc(c.revision) + '</div></div>' +
      box('warning', 'Read this before the drawings.', 'This is a teaching design. No unit has been built, no structure has been load-tested, and no file here has been checked by a structural engineer or an electrician. The ESP32 firmware has never been compiled, because the machine that generated it has no Xtensa toolchain. The verification tab on the academy page lists exactly what was and was not checked.') +
      (r.complete ? '' : box('info', 'No automatic aeration decision in this project.', 'It has no ' + esc(r.missing.join(' and ')) + ', so the generated firmware does not make an aeration decision: a controller without the channels a decision needs is a controller guessing. The control core is still included, because the humidity conversion and the plausibility checks are used, and a project that gains those channels gains the decision without a rewrite.')) +
      tabs([['over', 'Design', 'bi-diagram-2'], ['build', 'Materials and build', 'bi-hammer'], ['test', 'Testing and safety', 'bi-shield-check'],
        ['cad', 'Enclosure', 'bi-box'], ['pcb', 'Electronics', 'bi-cpu'], ['sim', 'Simulation', 'bi-activity'],
        ['code', 'Firmware and service', 'bi-code-slash'], ['bom', 'Bill of materials', 'bi-list-check']]) +
      '<div class="tab-content">' + pane('over', projOverviewTab(p, c), true) + pane('build', projBuildTab(p)) +
      pane('test', projTestTab(p)) + pane('cad', projCadTab(p, c)) + pane('pcb', projPcbTab(p, c)) +
      pane('sim', projSimTab(p, c)) + pane('code', projCodeTab(p, c)) + pane('bom', projBomTab(p, c)) + '</div>');
    openTabParam();
    openHash();
    $('#content').data('files', E.files(c));
  }

  /* ---------------------------------------------------------------- platform page */
  function reqTab() {
    return '<h2 class="h5">Functional requirements</h2>' +
      '<p>Fifteen requirements, each with where it stands in this edition. Two of them need a server and an account system, which a static site does not have and should not pretend to have.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>ID</th><th>Requirement</th><th>Status</th><th>Where it stands here</th></tr></thead><tbody>' +
      G.fr.map(function (r) {
        return '<tr id="' + esc(r.id.toLowerCase()) + '"><td class="small"><code>' + esc(r.id) + '</code></td>' +
          '<td><strong>' + esc(r.title) + '</strong><div class="small text-secondary">' + esc(r.text) + '</div></td>' +
          '<td>' + pill(r.status) + '</td><td class="small">' + esc(r.here) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h2 class="h5 mt-4">Non-functional requirements</h2>' +
      G.nfr.map(function (n) {
        return '<section class="panel mb-2"><h3 class="h6">' + esc(n[0]) + '</h3>' + ul(n[1]) +
          '<div class="small text-secondary"><strong>Here:</strong> ' + esc(n[2]) + '</div></section>';
      }).join('') +
      '<h2 class="h5 mt-4">User roles</h2>' +
      G.roles.map(function (r) {
        return '<section class="panel mb-2"><h3 class="h6">' + esc(r[0]) + '</h3>' + ul(r[1]) +
          '<div class="small text-secondary"><strong>Here:</strong> ' + esc(r[2]) + '</div></section>';
      }).join('') +
      '<h2 class="h5 mt-4">Acceptance criteria</h2>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th>Criterion</th><th>Status</th><th>Evidence</th></tr></thead><tbody>' +
      G.acceptance.map(function (a) {
        return '<tr><td>' + esc(a[0]) + '</td><td>' + pill(a[1]) + '</td><td class="small">' + esc(a[2]) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function sadTab() {
    var s = G.sad;
    return '<h2 class="h5">Architecture objectives</h2>' + ul(s.objectives) +
      '<h2 class="h5 mt-4">The chain the specification describes</h2>' +
      '<div class="ar-chain">' + s.chain.map(function (c, i) {
        return '<div class="ar-chain-step"><span class="ar-chain-n">' + (i + 1) + '</span><span class="ar-chain-t">' + esc(c) + '</span></div>' +
          (i < s.chain.length - 1 ? '<span class="ar-chain-arrow"><i class="bi bi-arrow-down"></i></span>' : '');
      }).join('') + '</div>' +
      box('info', 'The chain in this edition.', esc(s.hereChain)) +
      '<h2 class="h5 mt-4">Frontend modules</h2>' + ul(s.frontend) +
      '<h2 class="h5 mt-4">Shared UI components</h2>' +
      '<p class="small text-secondary">Fifteen components the specification names. This edition has the equivalent of twelve of them as rendering functions rather than React components; the three that are missing are the administration ones.</p>' + ul(s.components) +
      '<h2 class="h5 mt-4">Backend services</h2>' + table(['Service', 'Responsibility'], s.services) +
      box('info', 'None of these services exists here.', 'A static site has no backend. What each service would do is what one of the data files or rendering functions does instead, with no network in between and no administration at all.') +
      '<h2 class="h5 mt-4">Lesson rendering pipeline</h2>' +
      '<ol class="tight">' + s.pipeline.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      box('note', 'In this edition.', esc(s.pipelineNote)) +
      '<h2 class="h5 mt-4">Offline architecture</h2>' + ul(s.offline) + box('info', 'Here.', esc(s.offlineHere)) +
      '<h2 class="h5 mt-4">Security architecture</h2>' + ul(s.security) + box('info', 'Here.', esc(s.securityHere)) +
      '<h2 class="h5 mt-4">Deployment architecture</h2>' + ul(s.deployment) + box('info', 'Here.', esc(s.deploymentHere));
  }

  function dbTab() {
    return '<h2 class="h5">Database: ' + esc(G.db.name) + '</h2>' +
      '<p>Fifteen tables, taught with the reason each one exists. None of them is implemented here, because this edition has no database: the content lives in JavaScript data files and the browser stores nothing but your theme and your progress.</p>' +
      ul(G.db.engine) +
      G.db.tables.map(function (t) {
        return '<section class="panel mb-2" id="tbl-' + esc(t.n) + '"><h3 class="h6"><code>' + esc(t.n) + '</code> <span class="small text-secondary">' + esc(t.k) + '</span></h3>' +
          '<p class="small mb-2">' + esc(t.why) + '</p>' +
          table(['Column', 'Type'], t.cols) + '</section>';
      }).join('') +
      box('info', 'Here.', esc(G.db.here));
  }

  function uiTab() {
    return '<h2 class="h5">Interface concept</h2>' + p0(G.ui.concept) +
      '<h2 class="h5 mt-4">Routes</h2>' +
      table(['Specification route', 'Page', 'Where it is in this edition'], G.ui.routes) +
      '<h2 class="h5 mt-4">Interface requirements</h2>' + ul(G.ui.reqs) +
      box('info', 'Here.', esc(G.ui.here));
  }
  function p0(t) { return '<p>' + esc(t) + '</p>'; }

  function cmsTab() {
    var c = G.cms;
    return '<h2 class="h5">Content management</h2>' + p0(c.objective) +
      c.managers.map(function (m) {
        return '<section class="panel mb-2"><h3 class="h6">' + esc(m[0]) + '</h3>' + ul(m[1]) + '</section>';
      }).join('') +
      '<h2 class="h5 mt-4">Publication workflow</h2>' +
      '<div class="ar-chain">' + c.workflow.map(function (w, i) {
        return '<div class="ar-chain-step' + (i === 0 ? '' : '') + '"><span class="ar-chain-n">' + (i + 1) + '</span><span class="ar-chain-t">' + esc(w) + '</span></div>' +
          (i < c.workflow.length - 1 ? '<span class="ar-chain-arrow"><i class="bi bi-arrow-down"></i></span>' : '');
      }).join('') + '</div>' +
      box('warning', 'Where this academy sits in that workflow.', esc(c.workflowHere)) +
      '<h2 class="h5 mt-4">Versioning</h2>' + ul(c.versioning) +
      '<h2 class="h5 mt-4">Publication quality controls</h2>' + ul(c.quality) + box('info', 'Here.', esc(c.qualityHere)) +
      '<h2 class="h5 mt-4">Assets, export and backup</h2>' +
      p0('Permitted asset types: ' + c.assetTypes.join(', ') + '.') + ul(c.exportItems) +
      box('note', 'References.', esc(c.referenceNote));
  }

  function authoringTab() {
    return '<h2 class="h5">The 19-section lesson standard</h2>' +
      '<p>Every one of the ' + G.moduleCount() + ' lessons on this site is rendered under all nineteen sections. Where a lesson has nothing for a section, it says so: the specification asks for the structure, and its own content rules forbid inventing the content.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr><th style="width:4%">#</th><th>Section</th><th>What the specification requires</th><th>How this edition fills it</th></tr></thead><tbody>' +
      G.sections.map(function (s) {
        return '<tr><td class="text-secondary">' + s.n + '</td><td class="fw-semibold">' + esc(s.title) + '</td>' +
          '<td class="small">' + esc(s.req) + '</td><td class="small">' + esc(s.how) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h2 class="h5 mt-4">Content quality rules</h2>' + ul(G.contentRules) +
      '<h2 class="h5 mt-4">Topics needing special review</h2>' + ul(G.specialTopics) +
      box('warning', 'What this academy will not do.', esc(G.specialTopicNote)) +
      '<h2 class="h5 mt-4">Review stages</h2>' +
      '<ol class="tight">' + G.reviewStages.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>' +
      box('warning', 'None of these has happened.', 'Everything here was written and self-checked for this edition. No independent technical, scientific, safety or editorial reviewer has read it, so nothing here is published in the sense the specification means.') +
      '<h2 class="h5 mt-4">Critical safety topics</h2>' + ul(G.criticalSafety) +
      box('warning', 'The drawing rule.', esc(G.drawingRule));
  }

  function roadmapTab() {
    return '<h2 class="h5">Implementation roadmap</h2>' +
      '<p>Nine phases. Three of them are done in this edition, four do not apply to a static site at all, and two are partly done — which is a more useful thing to know than a percentage.</p>' +
      G.phases.map(function (ph) {
        return '<section class="panel mb-2"><div class="d-flex justify-content-between align-items-start gap-2">' +
          '<h3 class="h6 mb-1">Phase ' + ph.n + ': ' + esc(ph.t) + ' <span class="small text-secondary">' + esc(ph.d) + '</span></h3>' + pill(ph.here) + '</div>' +
          ul(ph.items) + '<div class="small text-secondary"><strong>Deliverables:</strong> ' + esc(ph.del.join(' ')) + '</div></section>';
      }).join('') +
      '<h2 class="h5 mt-4">Project directory</h2>' + ul(G.directory) + box('info', 'Here.', esc(G.directoryHere)) +
      '<h2 class="h5 mt-4">Release checklist</h2>' + ul(G.release);
  }

  function platformPage() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['GrainStorage Academy', 'grainstorage.html'], ['Platform', '']]) +
      '<h1 class="mb-1">GrainStorage platform specification</h1>' +
      '<p class="lead">The requirements, architecture, database, interface, content system, authoring standard and roadmap the specification sets out — taught in full, with what this offline edition does instead at every layer that needs a server.</p>' +
      NOTICE +
      tabs([['req', 'Requirements', 'bi-list-check'], ['sad', 'Architecture', 'bi-diagram-3'], ['db', 'Database', 'bi-database'],
        ['ui', 'Interface', 'bi-window'], ['cms', 'Content system', 'bi-pencil-square'],
        ['auth', 'Authoring standard', 'bi-journal-code'], ['road', 'Roadmap', 'bi-signpost-split']]) +
      '<div class="tab-content">' + pane('req', reqTab(), true) + pane('sad', sadTab()) + pane('db', dbTab()) +
      pane('ui', uiTab()) + pane('cms', cmsTab()) + pane('auth', authoringTab()) + pane('road', roadmapTab()) + '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'grainstorage') {
      var c = AR.param('c') && G.course(AR.param('c'));
      if (c) { coursePage(c); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'grainstorage-lesson') {
      var m = AR.param('m') && G.module(AR.param('m'));
      if (m) lessonPage(m);
      else {
        $('#content').addClass('container ar-page').html(
          crumbs([['Home', 'index.html'], ['GrainStorage Academy', 'grainstorage.html'], ['Lesson', '']]) +
          '<h1>Pick a lesson</h1>' + box('info', 'No lesson named.', 'This page needs a lesson id, for example <code>grainstorage-lesson.html?m=GSA-C01-01</code>. The full list is on the <a href="grainstorage.html?t=curriculum">curriculum tab</a>.'));
      }
    }
    if (page === 'grainstorage-projects') {
      var p = AR.param('p') && G.project(AR.param('p'));
      if (p) projectPage(p); else projectIndex();
    }
    if (page === 'grainstorage-platform') platformPage();
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
})(jQuery);
