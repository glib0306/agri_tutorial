/* AgroRobot Academy — BioEnergy Academy pages: bioenergy.html (overview, ?m=NN module, ?p=N project)
   and bioenergy-hardware.html. Content comes from js/data-bea.js; the engineering files for each
   project come from js/bea-engineering.js and the recorded build results from js/data-bea-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, B = AR.bea, esc = AR.esc;
  if (!B) return;
  var E = AR.beaEng, BUILDS = (AR.beaBuilds || {});
  var COURSES = (AR.agri && AR.agri.COURSE_TITLES) || {};
  var STATUS = { done: ['Implemented here', 'ok'], partial: ['Partly implemented', 'warn'], server: ['Needs the BEA server', 'info'], todo: ['Not built yet', 'muted'] };
  var RISK = { low: ['Safe to build', 'ok'], lab: ['Supervised laboratory only', 'warn'], pro: ['Professional design and installation', 'info'] };

  /* ------------------------------------------------------------ helpers */
  function crumbs(items) {
    return '<nav aria-label="breadcrumb"><ol class="breadcrumb">' + items.map(function (it, i) {
      return i === items.length - 1 ? '<li class="breadcrumb-item active">' + esc(it[0]) + '</li>'
        : '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>';
    }).join('') + '</ol></nav>';
  }
  function pill(st, map) { var s = (map || STATUS)[st] || [st, 'muted']; return '<span class="st-pill st-' + s[1] + '">' + esc(s[0]) + '</span>'; }
  function tabs(list) {
    return '<ul class="nav nav-pills gap-1 my-3 samea-tabs" role="tablist">' + list.map(function (t, i) {
      return '<li class="nav-item" role="presentation"><button class="nav-link' + (i ? '' : ' active') + '" data-bs-toggle="pill" data-bs-target="#t-' + t[0] + '" type="button" role="tab" aria-controls="t-' + t[0] + '"><i class="bi ' + t[2] + '"></i> ' + esc(t[1]) + '</button></li>';
    }).join('') + '</ul>';
  }
  function pane(id, html, first) { return '<div class="tab-pane fade' + (first ? ' show active' : '') + '" id="t-' + id + '" role="tabpanel">' + html + '</div>'; }
  function codeBox(title, lang, src, meta) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' + esc(lang) + (meta ? ' · <span class="text-secondary">' + esc(meta) + '</span>' : '') +
      '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy><i class="bi bi-clipboard"></i> Copy</button>' + AR.downloadBtnHtml(title) +
      '</span></div><pre><code>' + esc(src) + '</code></pre></div>';
  }
  function table(head, rows) {
    return '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i === 0 ? ' class="fw-semibold"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function ul(items) { return '<ul class="tight">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function calcChip(id) { var c = AR.calc && AR.calc.get(id); return c ? '<a class="chip" href="tools.html#calc-' + id + '"><i class="bi bi-calculator"></i> ' + esc(c.title) + '</a>' : ''; }
  function courseChip(id) { return COURSES[id] ? '<a class="chip" href="learn.html?c=' + id + '"><i class="bi bi-mortarboard"></i> ' + esc(COURSES[id]) + '</a>' : ''; }
  function lessonChip(pair) {
    var t = AR.learn && AR.learn.lessonById && AR.learn.lessonById(pair[1]);
    var label = t && t.title ? t.title : (COURSES[pair[0]] || pair[1]);
    return '<a class="chip" href="learn.html?c=' + pair[0] + '&amp;l=' + pair[1] + '"><i class="bi bi-journal-text"></i> ' + esc(label) + '</a>';
  }
  function explainerChip(id) { var e = AR.explainerById && AR.explainerById(id); return e ? '<a class="chip" href="explainers.html#ex-' + id + '"><i class="bi bi-easel"></i> ' + esc(e.title) + '</a>' : ''; }
  function stageChip(id) { var s = AR.agri && AR.agri.byId(id); return s ? '<a class="chip" href="agriculture.html?s=' + id + '"><i class="bi ' + s.icon + '"></i> Stage ' + s.n + ': ' + esc(s.short) + '</a>' : ''; }
  function refItem(id) {
    var r = B.ref(id); if (!r) return '';
    return '<li><span class="fw-semibold">' + esc(r.a) + ' (' + r.y + ').</span> ' + esc(r.t) + '. <em>' + esc(r.j) + '</em>, ' + esc(r.v) + '. ' +
      '<a href="https://doi.org/' + esc(r.doi) + '" target="_blank" rel="noopener">doi:' + esc(r.doi) + '</a><div class="small text-secondary">' + esc(r.cls) + ' · ' + esc(r.ev) + ' · metadata checked ' + esc(B.refChecked) + '</div></li>';
  }
  function quiz(list) {
    return '<div class="learn-box"><div class="fw-semibold mb-2"><i class="bi bi-patch-question"></i> Check your understanding</div>' +
      list.map(function (q, k) {
        return '<details class="quiz"><summary><span class="me-1 fw-semibold">Q' + (k + 1) + '.</span> ' + esc(q.q) + '</summary><div class="quiz-a">' +
          '<div class="mb-1">' + q.o.map(function (o, i) { return '<div' + (i === q.a ? ' class="fw-semibold"' : '') + '>' + (i === q.a ? '<i class="bi bi-check-circle-fill text-success"></i> ' : '<i class="bi bi-circle"></i> ') + esc(o) + '</div>'; }).join('') + '</div>' +
          '<div class="small text-secondary">' + esc(q.why) + '</div></div></details>';
      }).join('') + '</div>';
  }
  function moduleDone(id) { return !!AR.store.get('bea', {})[id]; }
  function doneCount() { return B.modules.filter(function (m) { return moduleDone(m.id); }).length; }
  function openHash() {
    var h = location.hash; if (!h || h.length < 2) return;
    var el = document.getElementById(h.slice(1)); if (!el) return;
    var p = el.classList.contains('tab-pane') ? el : $(el).closest('.tab-pane')[0];
    if (p) { var b = document.querySelector('[data-bs-target="#' + p.id + '"]'); if (b) window.bootstrap.Tab.getOrCreateInstance(b).show(); }
    if (p !== el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 200);
  }

  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches the content of <em>' + esc(B.source.srs) + '</em> and <em>' + esc(B.source.hrs) + '</em> (supplied ' + esc(B.source.supplied) + '). ' +
    'Module titles, topic names, requirement wording, hardware values and acceptance criteria keep the documents’ wording. Explanations, quizzes, project write-ups and the engineering files are written for this site. ' +
    'BEA as specified needs a Node.js server with SQLite; this site is the static, offline edition, so it <strong>teaches</strong> the server parts instead of running them. ' +
    'Nothing here has been built or measured: every number is a calculation or a cited source.</div>';

  /* ------------------------------------------------------------ diagrams (FR-004) */
  function svgMfc() {
    return '<svg class="hw-svg" viewBox="0 0 640 300" role="img" aria-labelledby="bea-mfc-t" xmlns="http://www.w3.org/2000/svg">' +
      '<title id="bea-mfc-t">Microbial fuel cell: bacteria on the anode release electrons that flow through the load to the cathode, where oxygen is reduced to water; protons move through the separator</title>' +
      '<defs><marker id="bea-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0,0L10,5L0,10z" class="hw-head"/></marker></defs>' +
      '<rect x="40" y="70" width="230" height="180" rx="8" class="hw-box"/><rect x="370" y="70" width="230" height="180" rx="8" class="hw-box"/>' +
      '<rect x="300" y="70" width="40" height="180" rx="4" class="hw-group"/><text x="320" y="268" text-anchor="middle" class="hw-s">separator</text>' +
      '<rect x="150" y="100" width="18" height="120" class="hw-box hw-dev"/><text x="159" y="238" text-anchor="middle" class="hw-s">anode (−)</text>' +
      '<rect x="472" y="100" width="18" height="120" class="hw-box hw-lab"/><text x="481" y="238" text-anchor="middle" class="hw-s">cathode (+)</text>' +
      '<text x="90" y="110" class="hw-t">bacteria</text><text x="90" y="130" class="hw-s">oxidise fuel</text>' +
      '<text x="520" y="110" class="hw-t">O₂ + 4H⁺ + 4e⁻</text><text x="520" y="130" class="hw-s">→ 2H₂O</text>' +
      '<line x1="159" y1="100" x2="159" y2="40" class="hw-line"/><line x1="481" y1="100" x2="481" y2="40" class="hw-line"/>' +
      '<line x1="159" y1="40" x2="280" y2="40" class="hw-line" marker-end="url(#bea-a)"/><line x1="360" y1="40" x2="481" y2="40" class="hw-line"/>' +
      '<rect x="280" y="22" width="80" height="36" rx="6" class="hw-box hw-svc"/><text x="320" y="45" text-anchor="middle" class="hw-t">load R</text>' +
      '<text x="220" y="30" class="hw-s">e⁻</text>' +
      '<line x1="275" y1="160" x2="330" y2="160" class="hw-line" marker-end="url(#bea-a)"/><text x="302" y="152" text-anchor="middle" class="hw-s">H⁺</text>' +
      '<text x="320" y="292" text-anchor="middle" class="hw-s">Electrons go the long way round, through the load: that is the electricity.</text></svg>';
  }
  function svgAd() {
    var steps = [['Complex organic matter', 'proteins, fats, carbohydrates'], ['Sugars, amino acids, fatty acids', 'hydrolysis'], ['Volatile fatty acids, alcohols, H₂, CO₂', 'acidogenesis'], ['Acetate, H₂, CO₂', 'acetogenesis'], ['Methane + CO₂ (biogas)', 'methanogenesis']];
    var out = '<svg class="hw-svg" viewBox="0 0 700 360" role="img" aria-labelledby="bea-ad-t" xmlns="http://www.w3.org/2000/svg">' +
      '<title id="bea-ad-t">The four steps of anaerobic digestion: hydrolysis, acidogenesis, acetogenesis and methanogenesis, turning organic matter into biogas</title>' +
      '<defs><marker id="bea-a2" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0,0L10,5L0,10z" class="hw-head"/></marker></defs>';
    steps.forEach(function (s, i) {
      var y = 14 + i * 68;
      out += '<rect x="90" y="' + y + '" width="430" height="46" rx="10" class="hw-box' + (i === 4 ? ' hw-lab' : i === 0 ? ' hw-dev' : '') + '"/>' +
        '<text x="305" y="' + (y + 28) + '" text-anchor="middle" class="hw-t"' + (s[0].length > 30 ? ' style="font-size:11.5px"' : '') + '>' + esc(s[0]) + '</text>';
      if (i) out += '<text x="540" y="' + (y + 28) + '" class="hw-s">' + esc(s[1]) + '</text>';
      if (i < steps.length - 1) out += '<line x1="305" y1="' + (y + 46) + '" x2="305" y2="' + (y + 66) + '" class="hw-line" marker-end="url(#bea-a2)"/>';
    });
    return out + '<text x="305" y="352" text-anchor="middle" class="hw-s">Each step depends on the one before it. Overload the fast early steps and acid builds up, stopping the slow last one.</text></svg>';
  }
  function svgChain() {
    var boxes = [['Biogas', '100 %'], ['Engine', '≈ 38 %'], ['Generator', '≈ 95 %'], ['Electricity', '≈ 36 %']];
    var out = '<svg class="hw-svg" viewBox="0 0 700 200" role="img" aria-labelledby="bea-ch-t" xmlns="http://www.w3.org/2000/svg">' +
      '<title id="bea-ch-t">Energy chain from biogas to electricity: the engine and generator efficiencies multiply, and the rest leaves as heat</title>' +
      '<defs><marker id="bea-a3" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0,0L10,5L0,10z" class="hw-head"/></marker></defs>';
    boxes.forEach(function (b, i) {
      var x = 20 + i * 172;
      out += '<rect x="' + x + '" y="50" width="140" height="56" rx="10" class="hw-box' + (i === 3 ? ' hw-lab' : i === 0 ? ' hw-dev' : '') + '"/>' +
        '<text x="' + (x + 70) + '" y="76" text-anchor="middle" class="hw-t">' + esc(b[0]) + '</text>' +
        '<text x="' + (x + 70) + '" y="94" text-anchor="middle" class="hw-s">' + esc(b[1]) + '</text>';
      if (i < 3) out += '<line x1="' + (x + 140) + '" y1="78" x2="' + (x + 168) + '" y2="78" class="hw-line" marker-end="url(#bea-a3)"/>';
    });
    out += '<text x="350" y="150" text-anchor="middle" class="hw-s">Efficiencies in series multiply: 0.38 × 0.95 ≈ 0.36. The missing 64 % leaves as heat, usable in a CHP unit.</text>';
    return out + '<text x="350" y="172" text-anchor="middle" class="hw-s">Illustrative efficiencies: use your own engine and generator data sheets.</text></svg>';
  }
  var DIAGRAMS = { mfc: svgMfc, ad: svgAd, chain: svgChain };

  /* ------------------------------------------------------------ overview */
  function moduleCard(m) {
    var done = moduleDone(m.id);
    return '<div class="col"><a class="ar-card h-100 text-decoration-none d-block p-3" href="bioenergy.html?m=' + m.id + '">' +
      '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + m.icon + '"></i></span>' +
      '<span class="small text-secondary">Module ' + m.id + '</span>' + (done ? '<span class="pill plain ms-auto"><i class="bi bi-check-circle-fill text-success"></i> Studied</span>' : '') + '</div>' +
      '<div class="fw-semibold mb-1">' + esc(m.title) + '</div><div class="small text-secondary">' + esc(m.about.slice(0, 120)) + (m.about.length > 120 ? '…' : '') + '</div>' +
      '<div class="small text-secondary mt-2">' + m.topics.length + ' topics' + (m.projects.length ? ' · ' + m.projects.length + ' project' + (m.projects.length > 1 ? 's' : '') : '') + '</div></a></div>';
  }
  function projectCard(p) {
    return '<div class="col"><a class="ar-card h-100 text-decoration-none d-block p-3" href="bioenergy.html?p=' + p.n + '">' +
      '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile amber"><i class="bi ' + p.icon + '"></i></span><span class="small text-secondary">Project ' + p.n + '</span>' +
      '<span class="ms-auto">' + pill(p.risk, RISK) + '</span></div>' +
      '<div class="fw-semibold mb-1">' + esc(p.title) + '</div><div class="small text-secondary">' + esc(p.objective) + '</div>' +
      '<div class="small text-secondary mt-2"><i class="bi bi-calendar3"></i> ' + esc(p.days) + '</div></a></div>';
  }
  function overview() {
    var done = doneCount(), pct = Math.round(done / B.modules.length * 100);
    var byPart = B.parts.map(function (part) {
      var ms = B.modules.filter(function (m) { return m.part === part.n; });
      return '<section class="mb-4" id="part-' + part.n + '"><div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile sky"><i class="bi ' + part.icon + '"></i></span>' +
        '<h3 class="h5 m-0">Part ' + part.n + ': ' + esc(part.title) + '</h3><span class="small text-secondary ms-auto">' + ms.length + ' modules</span></div>' +
        '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + ms.map(moduleCard).join('') + '</div></section>';
    }).join('');

    var counts = {}; B.trace.forEach(function (t) { counts[t[2]] = (counts[t[2]] || 0) + 1; });
    var traceTab = '<h2 class="h5">What this static edition implements</h2>' +
      '<p>Every requirement of the SRS, with an honest status for this site. Use it as a model for a traceability matrix: one row per requirement, the evidence, and what is missing.</p>' +
      '<div class="d-flex flex-wrap gap-2 mb-3">' + ['done', 'partial', 'server', 'todo'].map(function (k) {
        return '<span class="d-inline-flex align-items-center gap-1">' + pill(k) + '<span class="small fw-semibold">' + (counts[k] || 0) + '</span></span>';
      }).join('') + '</div>' +
      table(['Ref.', 'Requirement', 'Status', 'Evidence or gap'], B.trace.map(function (t) { return [esc(t[0]), esc(t[1]), pill(t[2]), '<span class="small">' + esc(t[3]) + '</span>']; }));

    var dataTab = '<h2 class="h5">Database and API (SRS 5.3 and 6)</h2>' +
      '<p>BEA as specified stores everything in SQLite and serves it over a REST API. None of this runs here; it is taught so that you could build it.</p>' +
      '<h3 class="h6 mt-3">' + B.db.length + ' main entities</h3><div class="d-flex flex-wrap gap-1 mb-3">' + B.db.map(function (t) { return '<code class="chip">' + esc(t) + '</code>'; }).join('') + '</div>' +
      '<h3 class="h6">' + B.apiCount() + ' REST endpoints</h3>' + B.api.map(function (g) {
        return '<div class="mb-2"><div class="fw-semibold small">' + esc(g.g) + '</div>' + g.e.map(function (e) {
          return '<div class="small"><span class="api-m api-' + e[0].toLowerCase() + '">' + e[0] + '</span> <code>' + esc(e[1]) + '</code></div>';
        }).join('') + '</div>';
      }).join('') +
      '<div class="note small">A static site has no server, so none of these endpoints exists here. Progress is stored in your browser instead, and nothing leaves this computer.</div>';

    var refTab = '<h2 class="h5">Scientific references (FR-015)</h2>' +
      '<p>Every reference below was checked against Crossref on ' + esc(B.refChecked) + ': authors, title, journal, volume, pages and DOI come from the publisher’s own record. ' +
      'Each one carries a source classification and an evidence quality, as FR-015 requires.</p><ol class="tight ref-list">' + Object.keys(B.refs).map(refItem).join('') + '</ol>';

    var acceptTab = '<h2 class="h5">Acceptance criteria (SRS 10)</h2><p>The twelve criteria the SRS lists, and how this edition stands against each one.</p>' +
      table(['Criterion', 'Here'], B.accept.map(function (a) { return [esc(a[0]), '<span class="small">' + esc(a[1]) + '</span>']; }));

    var reviewTab = '<h2 class="h5">Review notes</h2><p>Where reading the specification carefully raised a question. These are engineering notes on the documents, written for this site.</p>' +
      B.review.map(function (r) { return '<section class="panel mb-3"><h3 class="h6">' + esc(r.h) + '</h3><p class="mb-0 small">' + esc(r.x) + '</p></section>'; }).join('');

    $('#content').html(
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">BioEnergy Academy</h1>' +
      '<p class="lead mb-0">Electricity from living things: microbial fuel cells, plant and algal cells, enzymes, and the biogas route that actually powers farms today. ' +
      B.modules.length + ' modules, ' + B.topicCount() + ' topics and ' + B.projects.length + ' engineering projects.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-primary" href="bioenergy.html?m=01"><i class="bi bi-play-fill"></i> Start at module 01</a>' +
      '<a class="btn btn-light" href="bioenergy-hardware.html"><i class="bi bi-pc-display"></i> Hardware and labs</a></div></div>' +
      NOTICE +
      '<div class="panel my-3"><div class="d-flex justify-content-between small mb-1"><span class="fw-semibold">Modules studied</span><span>' + done + '/' + B.modules.length + '</span></div>' +
      '<div class="progress" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:' + pct + '%"></div></div>' +
      '<div class="small text-secondary mt-1">Stored only in this browser.</div></div>' +
      tabs([['modules', '20 modules', 'bi-journals'], ['projects', '8 projects', 'bi-hammer'], ['data', 'Database and API', 'bi-database'], ['refs', 'References', 'bi-journal-bookmark'], ['trace', 'Built here', 'bi-check2-square'], ['accept', 'Acceptance', 'bi-clipboard-check'], ['review', 'Review notes', 'bi-search']]) +
      '<div class="tab-content">' +
      pane('modules', '<h2 class="h5">The 20-module curriculum (SRS 2)</h2><p>Five parts, from the science to a professional capstone. Each module explains every topic the SRS lists.</p>' + byPart, true) +
      pane('projects', '<h2 class="h5">Engineering projects (SRS module 19 and FR-012)</h2>' +
        '<p>Each project is written under the fourteen headings the SRS requires, and each one carries its own generated engineering files: CAD macro, PCB netlist, simulation, Arduino firmware and Raspberry Pi software. ' +
        'The low-voltage projects include construction steps; the gas projects are a supervised laboratory test and a professional design study, because SRS 8 and HRS 8.7 require engineered equipment.</p>' +
        '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + B.projects.map(projectCard).join('') + '</div>') +
      pane('data', dataTab) + pane('refs', refTab) + pane('trace', traceTab) + pane('accept', acceptTab) + pane('review', reviewTab) +
      '</div>');
    openHash();
  }

  /* ------------------------------------------------------------ module page */
  function modulePage(m) {
    var i = B.modules.indexOf(m), prev = B.modules[i - 1], next = B.modules[i + 1], done = moduleDone(m.id), part = B.partOf(m.part);
    var side = B.modules.map(function (x) {
      return '<a href="bioenergy.html?m=' + x.id + '" class="' + (x === m ? 'active' : '') + '"><span class="n">' + (moduleDone(x.id) ? '<i class="bi bi-check2"></i>' : x.id) + '</span>' + esc(x.title) + '</a>';
    }).join('');
    var links = (m.calcs || []).map(calcChip).concat((m.lessons || []).map(lessonChip), (m.explainers || []).map(explainerChip), (m.stages || []).map(stageChip)).join('');
    var projs = (m.projects || []).map(function (n) {
      var p = B.project(n);
      return p ? '<a class="chip" href="bioenergy.html?p=' + p.n + '"><i class="bi ' + p.icon + '"></i> Project ' + p.n + ': ' + esc(p.title) + '</a>' : '';
    }).join('');
    document.title = 'Module ' + m.id + ': ' + m.title + ' · BioEnergy Academy · AgroRobot Academy';
    $('#content').html('<div class="ar-docs"><aside class="ar-sidebar"><a class="small text-decoration-none d-inline-block mb-3" href="bioenergy.html"><i class="bi bi-arrow-left"></i> BioEnergy Academy</a>' +
      '<div class="side-label">20 modules</div><nav class="lesson-list">' + side + '</nav></aside><main class="ar-main">' +
      crumbs([['BioEnergy Academy', 'bioenergy.html'], ['Module ' + m.id]]) +
      '<div class="d-flex align-items-center gap-2 mb-1"><span class="icon-tile"><i class="bi ' + m.icon + '"></i></span>' +
      '<span class="text-secondary">Module ' + m.id + ' of 20 · Part ' + m.part + ': ' + esc(part ? part.title : '') + '</span></div><h1 class="h2">' + esc(m.title) + '</h1>' +
      '<div class="learn-plain"><div class="fw-semibold mb-1"><i class="bi bi-lightbulb"></i> In plain words</div>' + esc(m.about) + '</div>' +
      (m.diagram && DIAGRAMS[m.diagram] ? '<div class="my-3">' + DIAGRAMS[m.diagram]() + '</div>' : '') +
      '<h2 class="h5 mt-4">What the SRS lists, explained</h2><dl class="samea-dl">' +
      m.topics.map(function (t) { return '<dt>' + esc(t.t.replace(/\.$/, '')) + '</dt><dd>' + esc(t.x) + '</dd>'; }).join('') + '</dl>' +
      (m.safety ? '<div class="warning"><p class="mb-0"><strong>Safety.</strong> ' + esc(m.safety) + '</p></div>' : '') +
      (projs ? '<h2 class="h5 mt-4">Build it</h2><div class="d-flex flex-wrap gap-2 mb-3">' + projs + '</div>' : '') +
      (links ? '<h2 class="h5 mt-4">Go deeper</h2><div class="d-flex flex-wrap gap-2 mb-3">' + links + '</div>' : '') +
      ((m.refs || []).length ? '<h2 class="h5 mt-4">References (FR-015)</h2><ol class="tight ref-list">' + m.refs.map(refItem).join('') + '</ol>' : '') +
      quiz(m.quiz) +
      '<hr class="my-4"><div class="panel d-flex flex-wrap justify-content-between align-items-center gap-2"><div><div class="fw-semibold">Studied this module?</div><div class="small text-secondary">Stored only in this browser.</div></div>' +
      '<button type="button" id="bea-done" class="btn ' + (done ? 'btn-soft' : 'btn-primary') + '">' + (done ? '<i class="bi bi-check-circle-fill"></i> Completed (undo)' : '<i class="bi bi-check2"></i> Mark as complete') + '</button></div>' +
      '<div class="d-flex justify-content-between mt-3">' + (prev ? '<a class="btn btn-light" href="bioenergy.html?m=' + prev.id + '"><i class="bi bi-chevron-left"></i> ' + esc(prev.id + ' ' + prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="bioenergy.html?m=' + next.id + '">' + esc(next.id + ' ' + next.title) + ' <i class="bi bi-chevron-right"></i></a>' : '<a class="btn btn-primary" href="bioenergy-hardware.html">Next: hardware and labs <i class="bi bi-chevron-right"></i></a>') +
      '</div></main></div>');
  }

  /* ------------------------------------------------------------ project page (FR-012 + engineering files) */
  function buildNote(p) {
    var b = (BUILDS.projects || {})[p.n];
    if (!b) return '<div class="info small">Generated files, revision ' + E.revision + '. Not built, run or measured.</div>';
    var t = BUILDS.tools || {};
    return '<div class="info small"><strong>Generated design, revision ' + E.revision + '.</strong> Produced by the BEA engineering generator ' + E.version + ' from this project’s own channel list, ' +
      'so the firmware, the netlist, the wiring table and the bill of materials always describe the same design. ' +
      'The firmware was compiled on ' + esc(BUILDS.date) + ' with ' + esc(t['avr-gcc'] || 'avr-g++') + ' for the ' + esc(b.fw.board === 'mega' ? 'Arduino Mega 2560' : 'Arduino Uno') + ': ' +
      b.fw.errors + ' errors, ' + b.fw.warnings + ' warnings, flash ' + b.fw.flashPct + ' %, RAM ' + b.fw.ramPct + ' %. ' +
      'The Raspberry Pi program passed <code>py_compile</code> (' + esc(t.python || 'Python 3') + '), which checks syntax only. ' +
      '<strong>Compiling is not testing:</strong> nothing here has been run on hardware or measured.</div>';
  }
  function projectPage(p) {
    var c = E.build(p.n), b = c.board;
    var i = B.projects.indexOf(p), prev = B.projects[i - 1], next = B.projects[i + 1];
    var mod = B.module(p.module);
    var side = B.projects.map(function (x) {
      return '<a href="bioenergy.html?p=' + x.n + '" class="' + (x === p ? 'active' : '') + '"><span class="n">' + x.n + '</span>' + esc(x.title) + '</a>';
    }).join('');
    document.title = 'Project ' + p.n + ': ' + p.title + ' · BioEnergy Academy · AgroRobot Academy';

    var secs = [];
    function sec(id, title, html) { secs.push({ id: id, title: title, html: html }); }

    sec('objective', '1. Project objectives', '<p>' + esc(p.objective) + '</p><div class="d-flex flex-wrap gap-2">' +
      (mod ? '<a class="chip" href="bioenergy.html?m=' + mod.id + '"><i class="bi ' + mod.icon + '"></i> Module ' + mod.id + ': ' + esc(mod.title) + '</a>' : '') +
      '<span class="chip"><i class="bi bi-calendar3"></i> ' + esc(p.days) + '</span>' + '<span class="chip">' + pill(p.risk, RISK) + '</span></div>');
    sec('background', '2. Scientific background', '<p>' + esc(p.background) + '</p>' +
      ((mod && mod.refs || []).length ? '<ol class="tight ref-list small">' + mod.refs.map(refItem).join('') + '</ol>' : ''));
    sec('architecture', '3. System architecture', '<p>Which signal goes where. The firmware, the netlist and the wiring table below are all generated from this same channel list, so they cannot drift apart.</p>' +
      codeBox(c.prefix + '-ARCH-001.txt', 'diagram', c.architecture) +
      table(['Channel', 'What it measures', 'Where it goes'], c.pcb.wiring.map(function (w) { return [esc(w[0]), esc(w[1]) + '<div class="small text-secondary">' + esc(w[3]) + '</div>', '<code>' + esc(w[2]) + '</code>']; })));
    sec('mech', '4. Mechanical design (SolidWorks / FreeCAD)', '<p>' + esc(p.mech) + '</p>' +
      '<p class="small text-secondary">Part numbering follows the same scheme as the robot tutorials, so a drawing can be found from its number alone. SolidWorks is one option; the macro below builds the same layout in FreeCAD, which is free and runs offline.</p>' +
      table(['Number', 'Type', 'What it is'], c.cad.parts.map(function (r) { return [esc(r[0]), esc(r[1]), esc(r[2])]; })) +
      '<h4 class="h6 mt-3">Parametric layout macro</h4><p class="small">Nominal working volume ' + c.cad.volume + ' L. Every dimension comes from the Params spreadsheet, so changing a vessel size changes the model.</p>' +
      codeBox(c.cad.file, 'Python (FreeCAD macro)', c.cad.macro, 'rev ' + E.revision + ' · syntax-checked, not yet run in FreeCAD'));
    sec('bio', '5. Biological design', '<p>' + esc(p.biology) + '</p>');
    sec('ele', '6. Electrical design and PCB', '<p>The measuring board: ' + esc(b.mcu) + ', ' + (b.cells.length ? b.adsCount + ' × ADS1115 16-bit ADC for the ' + b.cells.length + ' cell channel' + (b.cells.length > 1 ? 's' : '') : 'analog and digital inputs only') +
      ', with every input brought out to screw terminals. The netlist below is the schematic connectivity in KiCad format: import it, place the parts, and the ratsnest is already correct.</p>' +
      table(['Reference', 'Value', 'What it is'], c.pcb.comps.map(function (x) { return ['<code>' + esc(x.ref) + '</code>', esc(x.val), esc(x.desc)]; })) +
      '<h4 class="h6 mt-3">Layout rules</h4>' + ul(c.pcb.rules.map(esc)) +
      codeBox(c.pcb.file, 'KiCad netlist', c.pcb.netlist, 'rev ' + E.revision + ' · generated from the channel list'));
    sec('sim', '7. Simulation (Proteus and ngspice)', '<p>Two ways to check the design before you build it. Proteus can run the real firmware against a model of the board; ngspice checks the analog front end and reproduces the polarisation sweep the project measures.</p>' +
      '<h4 class="h6">Proteus setup</h4><ol class="steps">' + c.sim.proteus.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="note small">Proteus design files are a binary, licensed format, so no <code>.DSN</code> file is generated here: the steps above build the same simulation in your own copy. The ngspice netlist below is plain text and runs in a free tool.</div>' +
      codeBox(c.sim.file, 'ngspice netlist', c.sim.spice, 'rev ' + E.revision + ' · generated, not yet run'));
    sec('fw', '8. Arduino firmware', '<p>Core libraries only, so it builds with nothing to download. It prints one CSV line per second, uses <code>NA</code> for a reading it could not take, and never invents a number.</p>' +
      codeBox('main.cpp', 'C++ (Arduino)', c.fw.src, 'rev ' + E.revision) + codeBox('platformio.ini', 'INI', c.fw.ini) +
      '<p class="small"><strong>CSV columns:</strong> <code>' + esc(c.fw.cols.join(', ')) + '</code></p>');
    sec('pi', '9. Raspberry Pi software', '<p>Standard library only: it stores every sample in a daily CSV file and in a SQLite database (the database the SRS recommends), and serves a small page on the local network. It can also replay a saved file, so you can test it with no hardware at all.</p>' +
      codeBox(c.pi.file, 'Python', c.pi.src, 'rev ' + E.revision) + codeBox('bea-' + p.slug + '.service', 'INI (systemd)', c.pi.unit) + codeBox('install.sh', 'bash', c.pi.install));
    sec('bom', '10. Components and bill of materials', '<p class="small text-secondary">Quantities are per build. No prices are given here: supplier prices for laboratory items change constantly, and an estimate presented as a quotation would be a fiction. Get your own quotes.</p>' +
      table(['Item', 'Qty', 'Group'], c.bom.map(function (r) { return [esc(r[0]), String(r[1]), esc(r[2])]; })));
    sec('build', '11. Construction procedures', '<ol class="steps">' + p.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>');
    sec('safety', '12. Safety instructions', '<div class="warning"><ul class="tight mb-0">' + p.safety.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>');
    sec('test', '13. Testing procedures and calculations', table(['Test', 'How'], p.tests.map(function (t) { return [esc(t[0]), '<span class="small">' + esc(t[1]) + '</span>']; })) +
      '<h4 class="h6 mt-3">Calculators for this project</h4><div class="d-flex flex-wrap gap-2">' + p.calcs.map(calcChip).join('') + '</div>' +
      '<h4 class="h6 mt-3">Troubleshooting</h4>' + table(['Symptom', 'Likely cause'], p.troubles.map(function (t) { return [esc(t[0]), '<span class="small">' + esc(t[1]) + '</span>']; })));
    sec('eval', '14. Final evaluation', '<p>' + esc(p.evaluation) + '</p>' +
      '<h4 class="h6">Release package</h4><p class="small">Checksums are computed in your browser from the files above, so if the generator changes a file its checksum changes too.</p>' +
      table(['File', 'What it is', 'SHA-256'], E.files(c).map(function (f) { return ['<code>' + esc(f[0]) + '</code>', esc(f[2]), '<code class="small">' + E.sha256(f[1]).slice(0, 16) + '…</code>']; })));

    $('#content').html('<div class="ar-docs"><aside class="ar-sidebar"><a class="small text-decoration-none d-inline-block mb-3" href="bioenergy.html"><i class="bi bi-arrow-left"></i> BioEnergy Academy</a>' +
      '<div class="side-label">8 projects</div><nav class="lesson-list">' + side + '</nav>' +
      '<div class="side-label mt-3">On this page</div><nav class="lesson-list">' + secs.map(function (s) { return '<a href="#s-' + s.id + '">' + esc(s.title) + '</a>'; }).join('') + '</nav></aside><main class="ar-main">' +
      crumbs([['BioEnergy Academy', 'bioenergy.html'], ['Project ' + p.n]]) +
      '<div class="d-flex align-items-center gap-2 mb-1"><span class="icon-tile amber"><i class="bi ' + p.icon + '"></i></span><span class="text-secondary">Project ' + p.n + ' of 8 · SRS module 19</span>' +
      '<span class="ms-auto">' + pill(p.risk, RISK) + '</span></div><h1 class="h2">' + esc(p.title) + '</h1>' +
      buildNote(p) +
      (p.risk === 'pro' ? '<div class="warning"><p class="mb-0"><strong>This is a design study, not a build.</strong> Gas systems, engines and grid connection must be designed, installed and inspected by qualified professionals under local law (SRS 8, HRS 8.7).</p></div>' :
        p.risk === 'lab' ? '<div class="warning"><p class="mb-0"><strong>Supervised laboratory work.</strong> This project needs a laboratory, supervision, and the safety data sheet for every chemical or culture used.</p></div>' : '') +
      secs.map(function (s) { return '<section id="s-' + s.id + '" class="mb-4"><h2 class="h5 mt-4">' + esc(s.title) + '</h2>' + s.html + '</section>'; }).join('') +
      '<div class="d-flex justify-content-between mt-3">' + (prev ? '<a class="btn btn-light" href="bioenergy.html?p=' + prev.n + '"><i class="bi bi-chevron-left"></i> Project ' + prev.n + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="bioenergy.html?p=' + next.n + '">Project ' + next.n + ': ' + esc(next.title) + ' <i class="bi bi-chevron-right"></i></a>' : '<a class="btn btn-primary" href="bioenergy-hardware.html">Hardware and labs <i class="bi bi-chevron-right"></i></a>') +
      '</div></main></div>');
  }

  /* ------------------------------------------------------------ hardware page */
  function specTable(rows) { return '<table class="table table-sm mb-0"><tbody>' + rows.map(function (r) { return '<tr><th class="fw-normal text-secondary" style="width:42%">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function hardwarePage() {
    var H = B.hw;
    var devTab = '<h2 class="h5">Development workstation (HRS 2)</h2><div class="row row-cols-1 row-cols-lg-2 g-3">' +
      '<div class="col"><section class="panel h-100"><h3 class="h6">Minimum</h3>' + specTable(H.dev.min) + '</section></div>' +
      '<div class="col"><section class="panel h-100"><h3 class="h6">Recommended</h3>' + specTable(H.dev.rec) + '</section></div></div>' +
      '<h2 class="h5 mt-4">Local server (HRS 3)</h2><div class="row row-cols-1 row-cols-lg-3 g-3">' +
      H.servers.map(function (s) {
        return '<div class="col"><section class="panel h-100"><div class="d-flex justify-content-between"><h3 class="h6">' + esc(s.title) + '</h3><span class="small text-secondary">HRS ' + esc(s.srs) + '</span></div>' +
          specTable(s.rows) + '<div class="small fw-semibold mt-2">Suitable for</div><ul class="tight small mb-0">' + s.fit.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
          (s.note ? '<div class="note small mt-2">' + esc(s.note) + '</div>' : '') + '</section></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Configuration profiles (HRS 12)</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">' +
      H.profiles.map(function (p) {
        return '<div class="col"><section class="panel h-100"><h3 class="h6">Profile ' + esc(p.id) + ': ' + esc(p.title) + '</h3><ul class="tight small mb-0">' + p.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></section></div>';
      }).join('') + '</div>' +
      '<div class="note small mt-3">This static edition needs none of this: it opens from a folder in any browser. The requirements describe the server edition of BEA, and they are taught here so you could specify it.</div>';

    var clientTab = '<h2 class="h5">Student devices (HRS 4)</h2>' + table(['Device', 'Requirement'], H.clients.map(function (c) { return [esc(c[0]), esc(c[1])]; })) +
      '<h3 class="h6 mt-3">Supported browsers</h3><div class="d-flex flex-wrap gap-2">' + H.browsers.map(function (b) { return '<span class="chip">' + esc(b) + '</span>'; }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Network (HRS 5)</h2>' + table(['Component', 'Requirement'], H.network.map(function (n) { return [esc(n[0]), esc(n[1])]; })) +
      '<h2 class="h5 mt-4">Backup (HRS 6.3)</h2>' + ul(H.backup.map(esc)) +
      '<h2 class="h5 mt-4">Environment (HRS 7.2)</h2>' + table(['Parameter', 'Requirement'], H.environment.map(function (e) { return [esc(e[0]), esc(e[1])]; })) +
      '<div class="d-flex flex-wrap gap-2 mt-3">' + calcChip('hw-ups') + '</div>';

    var labTab = '<h2 class="h5">Laboratory equipment (HRS 8)</h2>' +
      '<p>Optional: the web application needs none of it. Where this site has a project for a laboratory, it is linked.</p>' +
      '<div class="row row-cols-1 row-cols-lg-2 g-3">' + H.labs.map(function (l) {
        var p = l.project ? B.project(l.project) : null;
        return '<div class="col"><section class="panel h-100" id="lab-' + l.id.replace('.', '-') + '"><div class="d-flex justify-content-between gap-2"><h3 class="h6 mb-2">' + esc(l.title) + '</h3><span class="small text-secondary">HRS ' + esc(l.id) + '</span></div>' +
          '<div class="small fw-semibold">Required</div><ul class="tight small">' + l.req.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
          (l.rec.length ? '<div class="small fw-semibold">Recommended measurement equipment</div><ul class="tight small">' + l.rec.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') +
          (l.warn ? '<div class="warning small mb-2"><i class="bi bi-exclamation-triangle"></i> ' + esc(l.warn) + '</div>' : '') +
          (p ? '<a class="btn btn-sm btn-light" href="bioenergy.html?p=' + p.n + '"><i class="bi ' + p.icon + '"></i> Project ' + p.n + ': ' + esc(p.title) + '</a>' : '<div class="small text-secondary">No project on this site: the principles are taught in the modules.</div>') +
          '</section></div>';
      }).join('') + '</div>';

    var instTab = '<h2 class="h5">Instrumentation (HRS 9)</h2>' + table(['Sensor', 'Measurement'], H.sensors.map(function (s) { return [esc(s[0]), esc(s[1])]; })) +
      '<h3 class="h6 mt-3">Communication interfaces</h3><div class="d-flex flex-wrap gap-2 mb-3">' + H.interfaces.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('') + '</div>' +
      '<h3 class="h6">Data acquisition requirements (HRS 9.4)</h3>' + ul(H.daq.map(esc)) +
      '<div class="note small">Project 8 implements all nine of these points in generated code you can read: validation limits, timestamps, local storage, a local page and CSV export.</div>' +
      '<h3 class="h6 mt-3">Power measurement equipment (HRS 10)</h3><div class="d-flex flex-wrap gap-2">' + H.instruments.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('') + '</div>';

    var safeTab = '<h2 class="h5">Hardware safety requirements (HRS 11)</h2><div class="warning"><ol class="tight mb-0">' + H.safety.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
      '<div class="note small mt-3">Two of these rules shape this site: hydrogen generation (module 09) is taught without build instructions, and the biogas generator (project 7) is a design study that ends with a professional installation.</div>';

    var acceptTab = '<h2 class="h5">Hardware acceptance testing (HRS 13)</h2>' + table(['Test', 'How to run it'], H.accept.map(function (a) { return [esc(a[0]), '<span class="small">' + esc(a[1]) + '</span>']; })) +
      '<h2 class="h5 mt-4">Final hardware acceptance (HRS 15)</h2>' + ul(H.finalAccept.map(esc)) + quiz(H.quiz);

    $('#content').html(
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">BioEnergy hardware and laboratories</h1>' +
      '<p class="lead mb-0">What it takes to host the academy on a local network, and to equip the laboratories where the eight projects are built.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-light" href="bioenergy.html"><i class="bi bi-arrow-left"></i> BioEnergy Academy</a>' +
      '<a class="btn btn-light" href="tools.html#calc-hw-ups"><i class="bi bi-battery-charging"></i> UPS calculator</a></div></div>' +
      '<div class="info small"><strong>About this section.</strong> It teaches the content of <em>' + esc(B.source.hrs) + '</em>. Hardware values, equipment lists and acceptance tests keep the document’s wording; ' +
      'how to run each test and the links to the projects are written for this site.</div>' +
      tabs([['dev', 'Workstation and server', 'bi-pc-display'], ['clients', 'Clients, network, backup', 'bi-diagram-3'], ['labs', 'Laboratories', 'bi-eyedropper'], ['inst', 'Instrumentation', 'bi-speedometer2'], ['safety', 'Safety', 'bi-shield-check'], ['accept', 'Acceptance', 'bi-clipboard-check']]) +
      '<div class="tab-content">' + pane('dev', devTab, true) + pane('clients', clientTab) + pane('labs', labTab) + pane('inst', instTab) + pane('safety', safeTab) + pane('accept', acceptTab) + '</div>');
    openHash();
  }

  /* ------------------------------------------------------------ boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'bioenergy') {
      var m = B.module(AR.param('m')), p = AR.param('p') && B.project(AR.param('p'));
      if (p) { projectPage(p); }
      else if (m) {
        modulePage(m);
        $('#content').on('click', '#bea-done', function () {
          var s = AR.store.get('bea', {});
          if (s[m.id]) delete s[m.id]; else s[m.id] = new Date().toISOString().slice(0, 10);
          AR.store.set('bea', s);
          AR.toast(s[m.id] ? 'Module ' + m.id + ' marked as studied' : 'Mark removed');
          modulePage(m);
        });
      } else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'bioenergy-hardware') { $('#content').addClass('container ar-page'); hardwarePage(); }
    $(window).on('hashchange', openHash);
  });
})(jQuery);
