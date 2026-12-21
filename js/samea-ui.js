/* AgroRobot Academy — SAMEA pages: machinery.html (SRS: departments, 30-section template, curriculum, reading the SRS,
   database and API, traceability, review notes) and hardware.html (HRS: architecture, computers, storage, labs, prototypes,
   safety, acceptance). Content: js/data-samea.js. Progress and checklists are stored in this browser only. */
(function ($) {
  'use strict';
  var AR = window.AR, S = AR.samea, esc = AR.esc;
  var COURSES = (AR.agri && AR.agri.COURSE_TITLES) || {};
  var STATUS = { done: ['Implemented here', 'ok'], partial: ['Partly implemented', 'warn'], server: ['Needs the SAMEA server', 'info'], todo: ['Not built yet', 'muted'],
    mapped: ['Covered', 'ok'], gap: ['Not covered', 'muted'], pcover: ['Partly covered', 'warn'], avail: ['Tutorial available', 'ok'] };

  /* ------------------------------------------------------------ shared helpers */
  function crumbs(items) { return '<nav aria-label="breadcrumb"><ol class="breadcrumb">' + items.map(function (it, i) { return i === items.length - 1 ? '<li class="breadcrumb-item active">' + esc(it[0]) + '</li>' : '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>'; }).join('') + '</ol></nav>'; }
  function pill(st) { var s = STATUS[st] || [st, 'muted']; return '<span class="st-pill st-' + s[1] + '">' + esc(s[0]) + '</span>'; }
  function calcChip(id) { var c = AR.calc && AR.calc.get(id); return c ? '<a class="chip" href="tools.html#calc-' + id + '"><i class="bi bi-calculator"></i> ' + esc(c.title) + '</a>' : ''; }
  function courseChip(id) { return COURSES[id] ? '<a class="chip" href="learn.html?c=' + id + '"><i class="bi bi-mortarboard"></i> ' + esc(COURSES[id]) + '</a>' : ''; }
  function explainerChip(id) { var e = AR.explainerById && AR.explainerById(id); return e ? '<a class="chip" href="explainers.html#ex-' + id + '"><i class="bi bi-easel"></i> ' + esc(e.title) + '</a>' : ''; }
  function stageChip(id) { var s = AR.agri && AR.agri.byId(id); return s ? '<a class="chip" href="agriculture.html?s=' + id + '"><i class="bi ' + s.icon + '"></i> Stage ' + s.n + ': ' + esc(s.short) + '</a>' : ''; }
  function robotLink(slug) { var r = AR.robotBySlug(slug); return r ? '<a href="robot.html?slug=' + slug + '">' + esc(r.title) + '</a>' : ''; }
  function sectionLink(slug, key) { var t = AR.tutorialTemplate.filter(function (s) { return s.key === key; })[0]; return t ? '<a class="text-nowrap" href="tutorial.html?robot=' + slug + '&amp;s=' + key + '">' + key + ' ' + esc(t.title) + '</a>' : ''; }
  function linkChip(l) { return l[0] === 'calc' ? calcChip(l[1]) : l[0] === 'course' ? courseChip(l[1]) : l[0] === 'explainer' ? explainerChip(l[1]) : ''; }
  function quiz(list) {
    return '<div class="learn-box"><div class="fw-semibold mb-2"><i class="bi bi-patch-question"></i> Check your understanding</div>' +
      list.map(function (q, k) { return '<details class="quiz"><summary><span class="me-1 fw-semibold">Q' + (k + 1) + '.</span> ' + esc(q[0]) + '</summary><div class="quiz-a">' + esc(q[1]) + '</div></details>'; }).join('') + '</div>';
  }
  function tabs(list) {
    return '<ul class="nav nav-pills gap-1 my-3 samea-tabs" role="tablist">' + list.map(function (t, i) {
      return '<li class="nav-item" role="presentation"><button class="nav-link' + (i ? '' : ' active') + '" data-bs-toggle="pill" data-bs-target="#t-' + t[0] + '" type="button" role="tab" aria-controls="t-' + t[0] + '"><i class="bi ' + t[2] + '"></i> ' + t[1] + '</button></li>'; }).join('') + '</ul>';
  }
  function pane(id, html, first) { return '<div class="tab-pane fade' + (first ? ' show active' : '') + '" id="t-' + id + '" role="tabpanel">' + html + '</div>'; }
  /* open the tab named in the hash (#t-x) or the tab that contains an element (#c-mech) */
  function openHash() {
    var h = location.hash; if (!h || h.length < 2) return;
    var el = document.getElementById(h.slice(1)); if (!el) return;
    var p = el.classList.contains('tab-pane') ? el : $(el).closest('.tab-pane')[0];
    if (p) { var b = document.querySelector('[data-bs-target="#' + p.id + '"]'); if (b) window.bootstrap.Tab.getOrCreateInstance(b).show(); }
    if (p !== el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 200);
  }
  function codeBox(title, lang, src) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' + esc(lang) + '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy><i class="bi bi-clipboard"></i> Copy</button>' + AR.downloadBtnHtml(title) + '</span></div><pre><code>' + esc(src) + '</code></pre></div>';
  }
  /* checklist stored in localStorage under agrobot.samea-check.<key> */
  function checklist(key, items) {
    var st = AR.store.get('samea-check', {}), done = st[key] || {};
    var n = items.filter(function (it, i) { return done[i]; }).length;
    return '<div class="panel" data-check="' + key + '"><div class="d-flex justify-content-between small mb-2"><span class="text-secondary">Your checklist (saved in this browser)</span><span class="fw-semibold" data-check-count>' + n + '/' + items.length + '</span></div>' +
      items.map(function (it, i) {
        return '<div class="form-check mb-2"><input class="form-check-input" type="checkbox" id="ck-' + key + '-' + i + '" data-i="' + i + '"' + (done[i] ? ' checked' : '') + '>' +
          '<label class="form-check-label" for="ck-' + key + '-' + i + '"><span class="fw-semibold">' + (i + 1) + '.</span> ' + esc(it[0]) + (it[1] ? '<div class="small text-secondary">How to test: ' + esc(it[1]) + '</div>' : '') + '</label></div>';
      }).join('') + '</div>';
  }
  $(document).on('change', '[data-check] input[type=checkbox]', function () {
    var $p = $(this).closest('[data-check]'), key = $p.attr('data-check'), st = AR.store.get('samea-check', {});
    st[key] = st[key] || {}; if (this.checked) st[key][$(this).attr('data-i')] = 1; else delete st[key][$(this).attr('data-i')];
    AR.store.set('samea-check', st);
    $p.find('[data-check-count]').text($p.find('input:checked').length + '/' + $p.find('input').length);
  });
  var NOTICE = '<div class="info small"><strong>About this section.</strong> It teaches the content of <em>' + esc(S.source.srs) + '</em> and <em>' + esc(S.source.hrs) + '</em>. Requirement wording, department topics, table names and hardware values are kept as supplied. Explanations, links, review notes and the implementation status are written for this site. SAMEA as specified needs a Node.js, Express and MySQL server; this site is the static, offline edition, so it teaches the server parts instead of running them.</div>';

  /* ============================================================ machinery.html */
  var AREA_LINKS = {
    mech: { calcs: ['mc-beam', 'mc-shaft', 'mc-bearing', 'mc-gear', 'mc-hydraulic'], courses: ['crs-mechanical-basics'], explainers: ['slope', 'skidsteer'], sections: [['universal-agricultural-rover', '07'], ['universal-agricultural-rover', '08']] },
    elec: { calcs: ['ohm', 'power', 'battery', 'divider'], courses: ['crs-electricity'], explainers: ['fuse', 'estop', 'hbridge', 'pwm'], sections: [['universal-agricultural-rover', '09'], ['universal-agricultural-rover', '11']] },
    elx: { calcs: ['adc', 'cal-2pt', 'led'], courses: ['crs-arduino', 'crs-communication-protocols'], explainers: ['encoder', 'divider', 'heartbeat'], sections: [['universal-agricultural-rover', '14'], ['universal-agricultural-rover', '15']] },
    ai: { calcs: [], courses: ['crs-engineering-maths'], explainers: ['precrec'], sections: [['crop-inspection-rover', '16'], ['ai-weed-detection-robot', '16']] },
    nav: { calcs: ['mc-velocity', 'mc-field'], courses: ['crs-engineering-maths'], explainers: ['encoder', 'skidsteer', 'heartbeat'], sections: [['universal-agricultural-rover', '17'], ['field-mapping-robot', '16']] },
    mfg: { calcs: ['mc-beam', 'mc-shaft'], courses: ['crs-mechanical-basics'], explainers: [], sections: [['universal-agricultural-rover', '08'], ['universal-agricultural-rover', '18']] }
  };
  /* SRS 4.13 calculator list → calculators on this site */
  var CALC_MAP = [['Torque', ['mc-torque']], ['Power', ['mc-torque', 'power']], ['Speed', ['mc-torque', 'mc-gear']], ['Gear ratios', ['mc-gear']], ['Velocity', ['mc-velocity']], ['Mechanical efficiency', ['mc-efficiency']],
    ['Battery capacity', ['battery']], ['Energy consumption', ['power', 'energy']], ['Structural loading', ['mc-beam']], ['Shaft sizing', ['mc-shaft']], ['Bearing loading', ['mc-bearing']],
    ['Hydraulic pressure', ['mc-hydraulic']], ['Pump flow rate', ['mc-pump', 'mc-water-pump']], ['Conveyor capacity', ['mc-conveyor']], ['Agricultural field capacity', ['mc-field']]];
  var ROADMAP = ['Project foundation and environment.', 'Homepage and navigation.', 'W3Schools-style tutorial engine.', 'Machine encyclopedia.', 'Engineering reference library.', 'Component database and BOM.', 'Engineering calculations.',
    'Interactive examples and exercises.', '3D visualization and simulation.', 'Learning management.', 'Examination and certification.', 'Administration.', 'AI laboratory.', 'Offline deployment and testing.'];
  var SECURITY = [['Secure password hashing.', 'Store only a slow, salted hash (for example bcrypt), never the password.'], ['Role-based access control.', 'Permissions belong to roles; users get roles (tables user_roles, role_permissions).'],
    ['Session management.', 'Random session IDs, expiry, and HttpOnly cookies.'], ['Input validation.', 'Check type, length and range on the server, even when the browser already checked.'],
    ['Output encoding.', 'Escape text before putting it into HTML, which prevents cross-site scripting (XSS).'], ['SQL injection prevention.', 'Parameterised queries only; never build SQL by joining strings.'],
    ['CSRF protection where applicable.', 'A per-session token on every form that changes data.'], ['File upload validation.', 'Check type and size; store uploads outside the web root under generated names.'],
    ['Authentication rate limiting.', 'Slow down or block repeated failed logins.'], ['Audit logging.', 'Record who changed what and when (table audit_logs).'],
    ['Administrative access restrictions.', 'Admin pages only for admin roles, and only from trusted addresses.'], ['Local network access restrictions.', 'Firewall the server so only the LAN can reach it.'],
    ['Database backup.', 'Scheduled dumps, kept away from the server.'], ['Secure restoration procedures.', 'A tested, documented restore process with access control.']];
  var ACCEPT_SRS = ['The application runs locally.', 'Essential functions work offline.', 'Frontend uses only the mandatory technologies.', 'The W3Schools-style interface is implemented.', 'All 15 engineering departments exist.', 'Machine tutorials are searchable.',
    'Administrators can manage educational content.', 'Lessons support multimedia and technical documents.', 'Engineering references work.', 'Component database works.', 'BOM functionality works.', 'Engineering calculators work.',
    'Exercises and examinations work.', 'Learning progress is recorded.', 'User permissions work.', 'Local files are accessible.', 'Backup and restoration work.', 'Responsive layouts work.', 'Security tests pass.', 'Offline tests pass.'];

  function deptDone(id) { return !!(AR.store.get('samea', {})[id]); }
  function robotsOf(d) { return d.robots.map(AR.robotBySlug).filter(Boolean); }

  function deptCards() {
    return '<div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-3">' + S.departments.map(function (d) {
      var nr = robotsOf(d).length;
      return '<div class="col"><a class="card h-100 text-decoration-none text-body lift" href="machinery.html?d=' + d.id + '"><div class="card-body">' +
        '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + d.icon + '"></i></span><span class="small text-secondary">Department ' + d.id + '</span>' + (deptDone(d.id) ? '<span class="pill plain ms-auto"><i class="bi bi-check2"></i> done</span>' : '') + '</div>' +
        '<h3 class="h6 mb-1">' + esc(d.title) + '</h3><p class="small text-secondary mb-2">' + esc(d.about) + '</p>' +
        '<div class="small text-secondary">' + d.topics.length + ' topics · ' + (nr ? nr + ' robot' + (nr > 1 ? 's' : '') + ' on this site' : 'no robot yet') + '</div></div></a></div>';
    }).join('') + '</div>';
  }

  function machineryOverview() {
    var nDone = S.departments.filter(function (d) { return deptDone(d.id); }).length;
    var counts = {}; S.trace.forEach(function (t) { counts[t.status] = (counts[t.status] || 0) + 1; });

    var depts = '<h2 class="h5">The 15 engineering departments</h2><p class="text-secondary">From SRS section 4.4. Each department page explains every topic the SRS lists, then links the robots, farm stages, calculators, diagrams and courses on this site that teach it.</p>' +
      '<div class="d-flex justify-content-between small mb-1" style="max-width:420px"><span class="text-secondary">Departments studied</span><span class="fw-semibold">' + nDone + '/' + S.departments.length + '</span></div>' +
      '<div class="progress mb-3" style="max-width:420px" role="progressbar" aria-label="Departments studied" aria-valuenow="' + nDone + '" aria-valuemin="0" aria-valuemax="' + S.departments.length + '"><div class="progress-bar" style="width:' + Math.round(nDone / S.departments.length * 100) + '%"></div></div>' + deptCards() +
      '<h2 class="h5 mt-5">Six difficulty levels</h2><p class="small text-secondary">SAMEA defines six levels (SRS 5). The robot tutorials here use three; the last column shows how they line up.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Level</th><th>Name</th><th>What it means (written for this site)</th><th>This site</th></tr></thead><tbody>' +
      S.levels.map(function (l) { return '<tr><td>' + l[0] + '</td><td class="fw-semibold">' + esc(l[1]) + '</td><td class="small">' + esc(l[2]) + '</td><td class="small">' + (l[3] ? '<a href="robots.html?difficulty=' + l[3] + '">' + esc(l[3]) + '</a>' : '<span class="text-secondary">no tutorials yet</span>') + '</td></tr>'; }).join('') + '</tbody></table></div>';

    var tpl = '<h2 class="h5">The standard 30-section machine tutorial</h2><p>SRS section 5 says every machine tutorial shall contain these 30 sections. The robot tutorials on this site use a 22-section template. The table shows which of this site’s sections cover each SAMEA item, with links into the Universal Agricultural Rover tutorial as an example.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>#</th><th>SAMEA section</th><th>What it should contain</th><th>Covered here by</th><th>Status</th></tr></thead><tbody>' +
      S.template.map(function (t) {
        return '<tr><td>' + t.n + '</td><td class="fw-semibold">' + esc(t.title) + '</td><td class="small">' + esc(t.what) + '</td><td class="small">' + (t.map.length ? t.map.map(function (k) { return sectionLink('universal-agricultural-rover', k); }).join('<br>') : '<span class="text-secondary">—</span>') + '</td><td>' + pill(t.cover === 'partial' ? 'pcover' : t.cover) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<div class="note small"><strong>18 Manufacturing procedures</strong> is in section 18 of each generated tutorial, for the parts that design makes (cutting, drilling, 3D printing, harness); welding and machining are taught only in general in the <a href="#c-mfg">manufacturing curriculum</a>. <strong>29 Industrial improvement</strong> is a table of proposals at the end of section 22. The hand-written soil analysis rover pilot has neither. Three more are only partly covered: historical background, material selection and troubleshooting.</div>';

    var cur = '<h2 class="h5">Engineering curriculum</h2><p class="text-secondary">SRS sections 4.7 to 4.12 list what the platform shall teach. Each topic is explained in plain words, and each area links the calculators, diagrams, courses and robot-tutorial sections that go deeper.</p>' +
      '<div class="d-flex flex-wrap gap-2 mb-3">' + S.curriculum.map(function (a) { return '<a class="chip" href="#c-' + a.id + '"><i class="bi ' + a.icon + '"></i> ' + esc(a.title) + '</a>'; }).join('') + '<a class="chip" href="#c-calcs"><i class="bi bi-calculator"></i> Calculators (4.13)</a></div>' +
      S.curriculum.map(function (a) {
        var L = AREA_LINKS[a.id] || {};
        var links = (L.calcs || []).map(calcChip).concat((L.explainers || []).map(explainerChip), (L.courses || []).map(courseChip)).join('');
        return '<section class="panel mb-3" id="c-' + a.id + '"><div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + a.icon + '"></i></span><h3 class="h5 m-0">' + esc(a.title) + '</h3><span class="small text-secondary ms-auto">SRS ' + a.srs + '</span></div>' +
          '<dl class="samea-dl">' + a.topics.map(function (t) { return '<dt>' + esc(t.t.replace(/\.$/, '')) + '</dt><dd>' + esc(t.x) + '</dd>'; }).join('') + '</dl>' +
          (links ? '<div class="small fw-semibold mt-3 mb-1">Go deeper</div><div class="d-flex flex-wrap gap-2">' + links + '</div>' : '') +
          ((L.sections || []).length ? '<div class="small mt-2">In a robot tutorial: ' + L.sections.map(function (s) { return robotLink(s[0]) + ' · ' + sectionLink(s[0], s[1]); }).join('; ') + '</div>' : '') + '</section>';
      }).join('') +
      '<section class="panel mb-3" id="c-calcs"><div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile amber"><i class="bi bi-calculator"></i></span><h3 class="h5 m-0">Engineering calculators</h3><span class="small text-secondary ms-auto">SRS 4.13</span></div>' +
      '<p class="small">“All calculators shall display formulas, inputs, units, and results.” Every calculator below does, shows its working, checks input ranges and is tested against a worked reference case.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-middle mb-0"><thead><tr><th>SRS calculator</th><th>On this site</th></tr></thead><tbody>' + CALC_MAP.map(function (m) { return '<tr><td class="fw-semibold">' + esc(m[0]) + '</td><td><div class="d-flex flex-wrap gap-1">' + m[1].map(calcChip).join('') + '</div></td></tr>'; }).join('') + '</tbody></table></div></section>';

    var read = '<h2 class="h5">How to read a requirements specification</h2><p class="text-secondary">Using SAMEA as the example. Engineers read an SRS to build to it; testers read it to check every promise.</p>' +
      S.reading.map(function (r) { return '<div class="mb-3"><h3 class="h6 mb-1">' + esc(r.h) + '</h3><p class="mb-0">' + esc(r.x) + '</p></div>'; }).join('') +
      '<h3 class="h6 mt-4">Exercise: classify each statement</h3><p class="small text-secondary">Decide first, then open the answer.</p>' +
      S.classify.map(function (c, k) { return '<details class="quiz"><summary><span class="me-1 fw-semibold">' + (k + 1) + '.</span> ' + esc(c[0]) + '</summary><div class="quiz-a">' + esc(c[1]) + '</div></details>'; }).join('') +
      '<h3 class="h6 mt-4">The implementation roadmap (SRS 13)</h3><ol class="small">' + ROADMAP.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
      '<h3 class="h6 mt-4">User roles (SRS 11)</h3><p class="small">Super Administrator, Administrator, Instructor, Engineering Contributor, Student and Guest. Permissions are assigned per role, not per user, which keeps them manageable as the number of users grows.</p>' + quiz(S.quiz);

    var apiGroups = []; S.api.forEach(function (a) { if (apiGroups.indexOf(a[0]) === -1) apiGroups.push(a[0]); });
    var data = '<h2 class="h5">Database (SRS 6)</h2><p>MySQL 5.6.3, with tables in eleven groups. The table names are the SRS’s own; the notes explain what each group is for.</p>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>SRS</th><th>Group</th><th>Tables</th><th>Purpose</th></tr></thead><tbody>' +
      S.db.map(function (g) { return '<tr><td>' + g[0] + '</td><td class="fw-semibold">' + esc(g[1]) + '</td><td class="small">' + g[2].map(function (t) { return '<code>' + esc(t) + '</code>'; }).join(' ') + '</td><td class="small">' + esc(g[3]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h3 class="h6 mt-4">Worked example: from requirements to tables</h3><p class="small">How FR-011 (archive), FR-022 (mark as completed) and the department structure turn into MySQL 5.6 tables. The composite primary key <code>(user_id, lesson_id)</code> makes “completed twice” impossible.</p>' +
      '<div class="warning small"><strong>Proposed, not reviewed.</strong> A teaching example for four of the tables, not the SAMEA schema.</div>' + codeBox('samea-starter-schema.sql', 'SQL', S.ddl) +
      '<h2 class="h5 mt-5">REST API (SRS 7)</h2><p>Base URL <code>/api/v1/</code>. “All protected endpoints shall enforce authorization and validate input.” The SRS does not say which endpoints are protected; the access column is this site’s reading (<span class="st-pill st-ok">public</span> anyone, <span class="st-pill st-info">user</span> logged in, <span class="st-pill st-warn">admin</span> administrator role).</p>' +
      '<div class="row row-cols-1 row-cols-lg-2 g-3">' + apiGroups.map(function (g) {
        return '<div class="col"><div class="panel h-100"><h3 class="h6">' + esc(g) + '</h3><table class="table table-sm mb-0"><tbody>' + S.api.filter(function (a) { return a[0] === g; }).map(function (a) {
          return '<tr><td class="text-nowrap"><span class="api-m api-' + a[1].toLowerCase() + '">' + a[1] + '</span></td><td><code>' + esc(a[2]) + '</code></td><td class="text-end"><span class="st-pill st-' + ({ public: 'ok', user: 'info', admin: 'warn' })[a[3]] + '">' + a[3] + '</span></td></tr>'; }).join('') + '</tbody></table></div></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-5">Security requirements (SRS 8)</h2><div class="table-wrap"><table class="table table-sm"><thead><tr><th>#</th><th>Requirement</th><th>What it means in practice</th></tr></thead><tbody>' +
      SECURITY.map(function (s, i) { return '<tr><td>' + (i + 1) + '</td><td class="fw-semibold">' + esc(s[0]) + '</td><td class="small">' + esc(s[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="small">“Educational code shall not execute automatically. Interactive code execution shall be isolated from the main application.” The <a href="practice.html">web playground</a> follows this: code runs only when you press Run, inside a sandboxed frame.</p>';

    var trace = '<h2 class="h5">What this static edition implements</h2><p>Each requirement, with an honest status for this site. Use it as a model for a traceability matrix: one row per requirement, the evidence, and what is missing.</p>' +
      '<div class="d-flex flex-wrap gap-2 mb-3">' + ['done', 'partial', 'server', 'todo'].map(function (k) { return '<span class="d-inline-flex align-items-center gap-1">' + pill(k) + '<span class="small fw-semibold">' + (counts[k] || 0) + '</span></span>'; }).join('') + '</div>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Ref.</th><th>Requirement (SRS wording)</th><th>Status</th><th>Evidence or gap</th></tr></thead><tbody>' +
      S.trace.map(function (t) { return '<tr><td class="text-nowrap"><code>' + esc(t.ref) + '</code></td><td class="small">' + esc(t.req) + '</td><td>' + pill(t.status) + '</td><td class="small">' + esc(t.note) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h2 class="h5 mt-4">Acceptance criteria (SRS 14)</h2><p class="small text-secondary">Use this checklist when you build or review a full SAMEA installation. Ticks are saved in this browser only.</p>' + checklist('srs', ACCEPT_SRS.map(function (a) { return [a, '']; }));

    var review = '<h2 class="h5">Review notes on the specification</h2><p>Reviewing a specification before building is part of the engineering. These notes were written for this site; they are points to raise with the client, not changes to the SRS.</p>' +
      '<div class="row row-cols-1 row-cols-md-2 g-3">' + S.review.map(function (r) { return '<div class="col"><div class="panel h-100"><h3 class="h6"><i class="bi bi-search text-success"></i> ' + esc(r.h) + '</h3><p class="small mb-0">' + esc(r.x) + '</p></div></div>'; }).join('') + '</div>';

    $('#content').html(crumbs([['Home', 'index.html'], ['Machinery academy']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">Smart Agricultural Machinery Engineering Academy</h1><p class="lead mb-0">Learn the SAMEA specification: 15 engineering departments, the 30-section machine tutorial, the engineering curriculum, and how such a platform is specified, built and accepted.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-primary" href="machinery.html?d=01"><i class="bi bi-play-fill"></i> Start at department 01</a><a class="btn btn-light" href="hardware.html"><i class="bi bi-pc-display"></i> Hardware and labs</a></div></div>' + NOTICE +
      tabs([['depts', 'Departments', 'bi-grid-3x3-gap'], ['template', '30-section tutorial', 'bi-list-ol'], ['curriculum', 'Curriculum', 'bi-mortarboard'], ['read', 'Reading the SRS', 'bi-file-earmark-text'], ['data', 'Database and API', 'bi-database'], ['trace', 'Built here', 'bi-check2-square'], ['review', 'Review notes', 'bi-search']]) +
      '<div class="tab-content">' + pane('depts', depts, true) + pane('template', tpl) + pane('curriculum', cur) + pane('read', read) + pane('data', data) + pane('trace', trace) + pane('review', review) + '</div>');
    openHash();
  }

  function deptPage(d) {
    var i = S.departments.indexOf(d), prev = S.departments[i - 1], next = S.departments[i + 1], done = deptDone(d.id);
    var robots = robotsOf(d);
    var exps = d.explainers.map(function (id) { return AR.explainerById(id); }).filter(Boolean)
      .map(function (e) { return '<details class="ex-wrap"><summary>' + esc(e.title) + '</summary>' + AR.explainerHtml(e, true) + '</details>'; }).join('');
    var areas = d.areas.map(S.area).filter(Boolean);
    var side = S.departments.map(function (x) {
      return '<a href="machinery.html?d=' + x.id + '" class="' + (x === d ? 'active' : '') + '"><span class="n">' + (deptDone(x.id) ? '<i class="bi bi-check2"></i>' : x.id) + '</span>' + esc(x.title) + '</a>'; }).join('');
    document.title = 'Department ' + d.id + ': ' + d.title + ' · SAMEA · AgroRobot Academy';
    var links = d.calcs.map(calcChip).concat(d.courses.map(courseChip)).join('');
    $('#content').html('<div class="ar-docs"><aside class="ar-sidebar"><a class="small text-decoration-none d-inline-block mb-3" href="machinery.html"><i class="bi bi-arrow-left"></i> Machinery academy</a>' +
      '<div class="side-label">15 departments</div><nav class="lesson-list">' + side + '</nav></aside><main class="ar-main">' +
      crumbs([['Machinery academy', 'machinery.html'], ['Department ' + d.id]]) +
      '<div class="d-flex align-items-center gap-2 mb-1"><span class="icon-tile"><i class="bi ' + d.icon + '"></i></span><span class="text-secondary">Department ' + d.id + ' of 15 · SRS 4.4</span></div><h1 class="h2">' + esc(d.title) + '</h1>' +
      '<div class="learn-plain"><div class="fw-semibold mb-1"><i class="bi bi-lightbulb"></i> In plain words</div>' + esc(d.about) + '</div>' +
      '<h2 class="h5 mt-4">What the SRS lists, explained</h2><dl class="samea-dl">' + d.topics.map(function (t) { return '<dt>' + esc(t.t.replace(/\.$/, '')) + '</dt><dd>' + esc(t.x) + '</dd>'; }).join('') + '</dl>' +
      (d.note ? '<div class="note small">' + esc(d.note) + '</div>' : '') +
      '<h2 class="h5 mt-4">Build one: robot tutorials in this department</h2>' +
      (robots.length ? '<p class="small text-secondary">Each has a full 22-section tutorial that maps onto all 30 SAMEA tutorial sections, four of them only in part (see the <a href="machinery.html#t-template">mapping</a>).</p><div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 mb-3">' + robots.map(AR.robotCardHtml).join('') + '</div>' : '<p class="text-secondary">No robot on this site belongs to this department yet.</p>') +
      (d.stages.length ? '<h2 class="h5 mt-4">Where it fits on the farm</h2><div class="d-flex flex-wrap gap-2 mb-3">' + d.stages.map(stageChip).join('') + (d.biomass ? '<a class="chip" href="biomass.html"><i class="bi bi-fire"></i> Biomass factory academy</a>' : '') + '</div>' : '') +
      '<h2 class="h5 mt-4">Engineering behind it</h2><div class="d-flex flex-wrap gap-2 mb-3">' + areas.map(function (a) { return '<a class="chip" href="machinery.html#c-' + a.id + '"><i class="bi ' + a.icon + '"></i> ' + esc(a.title) + '</a>'; }).join('') + '</div>' +
      (exps ? '<h3 class="h6">Illustrated explainers</h3><div class="learn-box mb-3">' + exps + '</div>' : '') +
      (links ? '<h3 class="h6">Calculators and courses</h3><div class="d-flex flex-wrap gap-2 mb-3">' + links + '</div>' : '') +
      '<hr class="my-4"><div class="panel d-flex flex-wrap justify-content-between align-items-center gap-2"><div><div class="fw-semibold">Studied this department?</div><div class="small text-secondary">Stored only in this browser.</div></div>' +
      '<button type="button" id="samea-done" class="btn ' + (done ? 'btn-soft' : 'btn-primary') + '">' + (done ? '<i class="bi bi-check-circle-fill"></i> Completed (undo)' : '<i class="bi bi-check2"></i> Mark as complete') + '</button></div>' +
      '<div class="d-flex justify-content-between mt-3">' + (prev ? '<a class="btn btn-light" href="machinery.html?d=' + prev.id + '"><i class="bi bi-chevron-left"></i> ' + esc(prev.id + ' ' + prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="machinery.html?d=' + next.id + '">' + esc(next.id + ' ' + next.title) + ' <i class="bi bi-chevron-right"></i></a>' : '<a class="btn btn-primary" href="hardware.html">Next: hardware and labs <i class="bi bi-chevron-right"></i></a>') + '</div></main></div>');
    if (AR.initExplainers) AR.initExplainers($('#content'));
  }

  /* ============================================================ hardware.html */
  function archSvg() {
    var svc = ['Frontend services', 'Express backend', 'Python AI services', 'MySQL database', 'Local file storage'];
    var cli = ['Desktop computers', 'Laptop computers', 'Tablets', 'Smartphones', 'Engineering laboratory'];
    function box(x, y, w, h, t, cls) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" class="' + (cls || 'hw-box') + '"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" class="hw-t"' + (t.length > 18 ? ' style="font-size:11.5px"' : '') + '>' + esc(t) + '</text>'; }
    var out = '<svg class="hw-svg" viewBox="0 0 760 440" role="img" aria-labelledby="hw-t1" xmlns="http://www.w3.org/2000/svg"><title id="hw-t1">SAMEA hardware architecture: development workstation, local application server with five services, local area network, clients and laboratory</title>' +
      '<defs><marker id="hw-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0,0L10,5L0,10z" class="hw-head"/></marker></defs>';
    out += box(270, 14, 220, 44, 'Development workstation', 'hw-box hw-dev');
    out += '<line x1="380" y1="58" x2="380" y2="92" class="hw-line" marker-end="url(#hw-a)"/>';
    out += '<rect x="20" y="96" width="720" height="128" rx="14" class="hw-group"/><text x="38" y="122" class="hw-g">Local application server</text>';
    svc.forEach(function (s, i) { out += box(34 + i * 141, 140, 129, 66, s, 'hw-box hw-svc'); });
    out += '<line x1="380" y1="224" x2="380" y2="258" class="hw-line" marker-end="url(#hw-a)"/>';
    out += '<rect x="20" y="262" width="720" height="40" rx="10" class="hw-lan"/><text x="380" y="287" text-anchor="middle" class="hw-t">Local area network · Gigabit switch · Wi-Fi 5 or newer · no internet needed</text>';
    cli.forEach(function (c, i) { var x = 34 + i * 141; out += '<line x1="' + (x + 64.5) + '" y1="302" x2="' + (x + 64.5) + '" y2="350" class="hw-line" marker-end="url(#hw-a)"/>' + box(x, 354, 129, 54, c, i === 4 ? 'hw-box hw-lab' : 'hw-box'); });
    return out + '<text x="380" y="432" text-anchor="middle" class="hw-s">After the HRS 2.1 figure. UPS and backup storage are added in HRS 10.</text></svg>';
  }
  function specTable(rows) { return '<table class="table table-sm mb-0"><tbody>' + rows.map(function (r) { return '<tr><th class="fw-normal text-secondary" style="width:38%">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }

  function hardwarePage() {
    var H = S.hw, st = S.storageTotal(H.storage, 0);
    var arch = '<div class="row g-4 align-items-start"><div class="col-xl-7"><div class="panel p-2">' + archSvg() + '</div></div><div class="col-xl-5">' +
      '<h2 class="h5">How the pieces fit</h2><p>Everything runs on one local server, or on several machines on the same local network (HRS 2, 16). Clients only need a browser. No part needs the internet, which is the core rule of HRS 1.3 and 7.3.</p>' +
      '<dl class="samea-dl"><dt>Development workstation</dt><dd>Where the site is written and tested before it is copied to the server.</dd><dt>Application server</dt><dd>Runs the web front end, the Express API and the optional Python AI service.</dd><dt>MySQL and file storage</dt><dd>Can stay on the application server at first and move to their own machines later (HRS 16).</dd><dt>LAN</dt><dd>Gigabit Ethernet for the server; Wi-Fi 5 or newer for tablets and phones.</dd></dl></div></div>' +
      '<h2 class="h5 mt-4">Reaching the server</h2><div class="table-wrap"><table class="table table-sm"><thead><tr><th>Access</th><th>Example</th><th>Notes (written for this site)</th></tr></thead><tbody>' + H.access.map(function (a) { return '<tr><td class="fw-semibold">' + esc(a[0]) + '</td><td><code>' + esc(a[1]) + '</code></td><td class="small">' + esc(a[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="note small">This static site itself needs none of this: it opens from a folder. The server is needed only for the SAMEA features listed as “Needs the SAMEA server” in the <a href="machinery.html#t-trace">traceability table</a>.</div>';

    var comp = H.tiers.map(function (t) {
      return '<section class="mb-4" id="h-' + t.id + '"><div class="d-flex align-items-baseline gap-2"><h2 class="h5 mb-1">' + esc(t.title) + '</h2><span class="small text-secondary">' + esc(t.srs) + '</span></div><p class="small text-secondary">' + esc(t.why) + '</p>' +
        '<div class="row g-3"><div class="col-lg-6"><div class="panel h-100"><div class="fw-semibold mb-2">Minimum</div>' + specTable(t.min) + '</div></div><div class="col-lg-6"><div class="panel h-100 border-success-subtle"><div class="fw-semibold mb-2">Recommended</div>' + specTable(t.rec) + '</div></div></div></section>';
    }).join('') +
      '<h2 class="h5">Client devices (HRS 8)</h2><div class="table-wrap"><table class="table table-sm"><thead><tr><th>Device</th><th>Minimum</th><th>Recommended</th></tr></thead><tbody>' + H.clients.map(function (c) { return '<tr><td class="fw-semibold">' + esc(c[0]) + '</td><td class="small">' + esc(c[1]) + '</td><td class="small">' + esc(c[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="small"><strong>Browser must support:</strong> ' + H.browser.map(esc).join(', ') + '.</p>' +
      '<div class="note small"><strong>Recommended initial configuration (HRS 18–19):</strong> one main computer with 8 or more CPU cores, 32 GB RAM, a 1 TB NVMe SSD, a 2 TB HDD for media, Gigabit Ethernet, dual Full HD monitors and a UPS sized for the actual load, plus separate backup storage.</div>';

    var store = '<h2 class="h5">Storage plan (HRS 6)</h2><p>The HRS suggests separate areas with these starting sizes. Change any value to plan your own installation; the headroom adds space for growth.</p>' +
      '<div class="row g-4"><div class="col-lg-6"><div class="panel"><table class="table table-sm align-middle mb-2" id="store-tbl"><thead><tr><th>Storage category</th><th style="width:150px">GB</th></tr></thead><tbody>' +
      H.storage.map(function (r, i) { return '<tr><td>' + esc(r[0]) + '</td><td><div class="input-group input-group-sm"><input class="form-control" type="number" min="0" step="10" value="' + r[1] + '" data-store="' + i + '" aria-label="' + esc(r[0]) + ' GB"><span class="input-group-text">GB</span></div></td></tr>'; }).join('') +
      '<tr><td>Growth headroom</td><td><div class="input-group input-group-sm"><input class="form-control" type="number" min="0" max="500" step="5" value="0" id="store-head" aria-label="Growth headroom percent"><span class="input-group-text">%</span></div></td></tr></tbody></table>' +
      '<div class="d-flex justify-content-between fw-semibold"><span>Total</span><span id="store-out"></span></div></div></div>' +
      '<div class="col-lg-6"><ul class="small"><li>SSD for application and database; HDD or NAS for large media (HRS 6.3).</li><li>Backups on a separate device, never on the primary disk.</li><li>The HRS table totals <strong>' + st.sum.toLocaleString('en') + ' GB</strong>; the text rounds this to “approximately 1.5 TB or more”.</li><li>Videos and backups are the two largest items. If the backup must hold a full copy of everything, its size must exceed all the other categories together.</li></ul></div></div>' +
      '<h2 class="h5 mt-4">Network equipment (HRS 7.1)</h2>' + specTable(H.network) +
      '<h2 class="h5 mt-4">Backup policy (HRS 10.3)</h2><div class="table-wrap"><table class="table table-sm"><tbody>' + H.backup.map(function (b) { return '<tr><td class="fw-semibold" style="width:34%">' + esc(b[0]) + '</td><td class="small">' + esc(b[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="small">A common rule of thumb that fits these requirements is <strong>3-2-1</strong>: three copies of the data, on two different kinds of media, with one copy kept elsewhere.</p>' +
      '<h2 class="h5 mt-4">UPS (HRS 10.1)</h2><p>“UPS capacity shall be calculated based on actual server power consumption and required backup runtime.” Measure the load first, then estimate the rating and the battery.</p><div class="d-flex flex-wrap gap-2">' + calcChip('hw-ups') + calcChip('battery') + '</div>';

    var labs = '<p>The laboratories are optional (HRS 11): the website runs without them. They let learners build what the tutorials teach. Each lab lists the equipment the HRS names, with its purpose, a safety note written for this site, and where the site teaches it.</p>' +
      '<div class="row row-cols-1 row-cols-lg-2 g-3">' + H.labs.map(function (l) {
        return '<div class="col"><section class="panel h-100" id="lab-' + l.id + '"><div class="d-flex justify-content-between gap-2"><h2 class="h6 mb-2">' + esc(l.title) + '</h2><span class="small text-secondary">HRS ' + l.srs + '</span></div>' +
          '<table class="table table-sm mb-2"><tbody>' + l.items.map(function (it) { return '<tr><td>' + esc(it[0]) + '</td><td class="small text-secondary">' + esc(it[1]) + '</td></tr>'; }).join('') + '</tbody></table>' +
          '<div class="warning small mb-2"><i class="bi bi-exclamation-triangle"></i> ' + esc(l.safety) + '</div><div class="d-flex flex-wrap gap-1">' + l.links.map(linkChip).join('') + '</div></section></div>';
      }).join('') + '</div>';

    var protos = '<p>HRS 12 names five prototype machines that SAMEA shall teach. Each list is the HRS’s; the right-hand side shows how close this site’s tutorials come.</p>' +
      H.prototypes.map(function (p) {
        return '<section class="panel mb-3" id="p-' + p.id + '"><div class="row g-3"><div class="col-lg-5"><div class="small text-secondary">HRS ' + p.srs + '</div><h2 class="h5">' + esc(p.title) + '</h2><ul class="small mb-0 cols-2">' + p.parts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="col-lg-7"><div class="mb-2">' + pill(p.match === 'close' ? 'avail' : 'pcover') + '</div><p class="small">' + esc(p.note) + '</p>' +
          '<div class="d-flex flex-wrap gap-2">' + p.robots.map(function (s) { var r = AR.robotBySlug(s); return r ? '<a class="btn btn-sm btn-light" href="tutorial.html?robot=' + s + '&amp;s=01"><i class="bi bi-journal-code"></i> ' + esc(r.title) + '</a>' : ''; }).join('') + '</div></div></div></section>';
      }).join('');

    var safety = '<div class="danger small mb-3"><strong>HRS 13:</strong> prototype machinery shall undergo appropriate safety validation before operation. High-power machinery, drones and industrial robots need additional risk assessments and qualified supervision.</div>' +
      '<h2 class="h5">Safety guidance topics</h2><div class="table-wrap"><table class="table table-sm"><thead><tr><th>HRS topic</th><th>Basic control (written for this site)</th></tr></thead><tbody>' + H.hazards.map(function (h) { return '<tr><td class="fw-semibold">' + esc(h[0]) + '</td><td class="small">' + esc(h[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="d-flex flex-wrap gap-2 mb-4">' + ['estop', 'fuse', 'heartbeat'].map(explainerChip).join('') + '</div>' +
      '<div class="row g-3"><div class="col-md-6"><div class="panel h-100"><h2 class="h6">Server environment (HRS 14)</h2><ul class="small mb-0">' + H.environment.server.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
      '<div class="col-md-6"><div class="panel h-100"><h2 class="h6">Laboratory environment (HRS 14)</h2><ul class="small mb-0">' + H.environment.lab.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div></div>' +
      '<h2 class="h5 mt-4">Maintenance (HRS 15)</h2><div class="table-wrap"><table class="table table-sm"><thead><tr><th>Activity (HRS)</th><th>Suggested starting interval</th></tr></thead><tbody>' + H.maintenance.map(function (m) { return '<tr><td>' + esc(m[0]) + '</td><td class="small">' + esc(m[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="small text-secondary">The HRS lists the activities but not the intervals. The intervals here are a starting point written for this site; replace them with the equipment makers’ guidance.</p>';

    var accept = '<h2 class="h5">Hardware acceptance criteria (HRS 17)</h2><p class="small text-secondary">Tick each criterion once its test has passed. Saved in this browser only.</p>' + checklist('hrs', H.acceptance) + '<div class="mt-4">' + quiz(H.quiz) + '</div>';

    $('#content').html(crumbs([['Home', 'index.html'], ['Machinery academy', 'machinery.html'], ['Hardware and labs']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">SAMEA hardware and laboratories</h1><p class="lead mb-0">What it takes to run the academy on a local network, and to equip the labs where learners build agricultural machines.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-light" href="machinery.html"><i class="bi bi-arrow-left"></i> Machinery academy</a><a class="btn btn-light" href="tools.html#calc-hw-ups"><i class="bi bi-battery-charging"></i> UPS calculator</a></div></div>' + NOTICE +
      tabs([['arch', 'Architecture', 'bi-diagram-3'], ['computers', 'Computers', 'bi-pc-display'], ['storage', 'Storage, network, backup', 'bi-hdd-stack'], ['labs', 'Laboratories', 'bi-tools'], ['protos', 'Prototype machines', 'bi-robot'], ['safety', 'Safety and maintenance', 'bi-shield-check'], ['accept', 'Acceptance', 'bi-check2-square']]) +
      '<div class="tab-content">' + pane('arch', arch, true) + pane('computers', comp) + pane('storage', store) + pane('labs', labs) + pane('protos', protos) + pane('safety', safety) + pane('accept', accept) + '</div>');

    function updateStore() {
      var rows = H.storage.map(function (r, i) { var v = parseFloat($('[data-store="' + i + '"]').val()); return [r[0], isFinite(v) && v >= 0 ? v : 0]; });
      var h = parseFloat($('#store-head').val()), t = S.storageTotal(rows, isFinite(h) && h >= 0 ? h : 0);
      $('#store-out').text(Math.round(t.total).toLocaleString('en') + ' GB ≈ ' + (t.total / 1000).toFixed(2) + ' TB');
    }
    $('#content').on('input', '[data-store], #store-head', updateStore); updateStore();
    openHash();
  }

  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'machinery') {
      var d = S.dept(AR.param('d'));
      if (d) {
        deptPage(d);
        $('#content').on('click', '#samea-done', function () { var s = AR.store.get('samea', {}); if (s[d.id]) delete s[d.id]; else s[d.id] = new Date().toISOString().slice(0, 10); AR.store.set('samea', s); AR.toast(s[d.id] ? 'Department ' + d.id + ' completed' : 'Marked as not complete'); deptPage(d); });
      } else { $('#content').addClass('container ar-page'); machineryOverview(); }
    }
    if (page === 'hardware') { $('#content').addClass('container ar-page'); hardwarePage(); }
    $(window).on('hashchange', openHash);
  });
})(jQuery);
