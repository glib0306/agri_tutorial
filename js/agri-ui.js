/* AgroRobot Academy — integrated agriculture tutorial (agriculture.html): farm-cycle overview and stage pages.
   Data: js/data-agri.js. Progress is stored in this browser only (localStorage key agrobot.agri). */
(function () {
  'use strict';
  var AR = window.AR, esc = AR.esc, A = AR.agri;

  function done() { return AR.store.get('agri', {}); }
  function isDone(id) { return !!done()[id]; }
  function setDone(id, v) { var d = done(); if (v) d[id] = new Date().toISOString().slice(0, 10); else delete d[id]; AR.store.set('agri', d); }
  function url(s) { return 'agriculture.html?s=' + s.id; }
  function robotsFor(s) {
    if (s.id === 'residues') return [];
    return (AR.robots || []).filter(function (r) { return r.dept === s.dept; });
  }

  /* ---------------------------------------------------------------- cycle diagram */
  function cycleSvg(current) {
    var cx = 350, cy = 280, R = 185, n = A.stages.length, pts = A.stages.map(function (s, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n; return { s: s, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), a: a };
    });
    var arrows = pts.map(function (p, i) {
      var q = pts[(i + 1) % n], dx = q.x - p.x, dy = q.y - p.y, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      return '<line class="cyc-arrow" x1="' + (p.x + ux * 40).toFixed(1) + '" y1="' + (p.y + uy * 40).toFixed(1) + '" x2="' + (q.x - ux * 42).toFixed(1) + '" y2="' + (q.y - uy * 42).toFixed(1) + '" marker-end="url(#cyc-a)"/>';
    }).join('');
    var nodes = pts.map(function (p) {
      var lx = cx + (R + 58) * Math.cos(p.a), ly = cy + (R + 58) * Math.sin(p.a) + 4, anchor = lx > cx + 25 ? 'start' : lx < cx - 25 ? 'end' : 'middle';
      if (anchor === 'start') lx -= 12; if (anchor === 'end') lx += 12;
      var cls = 'cyc-node' + (isDone(p.s.id) ? ' done' : '') + (current === p.s.id ? ' current' : '');
      return '<a href="' + url(p.s) + '" aria-label="Stage ' + p.s.n + ': ' + esc(p.s.title) + '"><g class="' + cls + '"><circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="32"/>' +
        '<text x="' + p.x.toFixed(1) + '" y="' + (p.y + 6).toFixed(1) + '" text-anchor="middle" class="cyc-n">' + p.s.n + '</text>' +
        '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '" class="cyc-l">' + esc(p.s.short) + '</text></g></a>';
    }).join('');
    return '<svg class="cyc-svg" viewBox="0 0 700 560" role="img" aria-labelledby="cyc-t" xmlns="http://www.w3.org/2000/svg"><title id="cyc-t">The farm cycle: eleven stages from soil back to soil</title>' +
      '<defs><marker id="cyc-a" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto"><path d="M0,0L10,5L0,10z" class="cyc-head"/></marker></defs>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 70) + '" class="cyc-hub"/><text x="' + cx + '" y="' + (cy - 8) + '" text-anchor="middle" class="cyc-title">The farm cycle</text>' +
      '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" class="cyc-sub">soil → crop → harvest</text><text x="' + cx + '" y="' + (cy + 36) + '" text-anchor="middle" class="cyc-sub">→ residues → soil</text>' +
      arrows + nodes + '</svg>';
  }

  /* ---------------------------------------------------------------- overview */
  function overview() {
    var nDone = A.stages.filter(function (s) { return isDone(s.id); }).length, pct = Math.round(nDone / A.stages.length * 100);
    var cards = A.stages.map(function (s) {
      var nr = robotsFor(s).length;
      return '<div class="col"><a class="card h-100 text-decoration-none text-body lift" href="' + url(s) + '"><div class="card-body">' +
        '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + s.icon + '"></i></span><span class="small text-secondary">Stage ' + s.n + '</span>' +
        (isDone(s.id) ? '<span class="pill plain ms-auto"><i class="bi bi-check2"></i> done</span>' : '') + '</div>' +
        '<h3 class="h6 mb-1">' + esc(s.title) + '</h3><p class="small text-secondary mb-2">' + esc(s.why) + '</p>' +
        '<div class="small text-secondary">' + s.concepts.length + ' key ideas · worked example · ' + (nr ? nr + ' robots' : 'biomass academy') + '</div></div></a></div>';
    }).join('');
    return '<nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="index.html">Home</a></li><li class="breadcrumb-item active">Agriculture</li></ol></nav>' +
      '<div class="row g-4 align-items-center"><div class="col-lg-5"><h1>Integrated agriculture tutorial</h1>' +
      '<p class="lead">One journey through the whole farm: know the soil, plant, water, care for the crop, harvest, move the produce, look after animals and return residues to the soil.</p>' +
      '<p class="text-secondary">Each stage teaches the farming science first, with a worked example and self-check questions. Then it connects the robots, sensors, calculators, diagrams and courses on this site that belong to that stage, so the engineering always has a farming purpose.</p>' +
      '<div class="d-flex justify-content-between small mb-1"><span class="text-secondary">Your progress</span><span class="fw-semibold">' + nDone + '/' + A.stages.length + ' stages</span></div>' +
      '<div class="progress mb-3" role="progressbar" aria-label="Agriculture tutorial progress" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:' + pct + '%"></div></div>' +
      '<a class="btn btn-primary" href="' + url(A.stages.filter(function (s) { return !isDone(s.id); })[0] || A.stages[0]) + '"><i class="bi bi-play-fill"></i> ' + (nDone ? 'Continue' : 'Start at stage 1') + '</a></div>' +
      '<div class="col-lg-7"><div class="panel p-2">' + cycleSvg(null) + '</div><p class="small text-secondary text-center mt-1">Click a stage. The cycle closes: residues and manure (stage 10) feed the soil of stage 1.</p></div></div>' +
      '<h2 class="h5 mt-5 mb-3">The eleven stages</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + cards + '</div>' +
      '<div class="note small mt-4"><strong>About this tutorial.</strong> Original teaching material based on established agronomy principles. Worked examples use stated, illustrative numbers, not field data. For real decisions use local advice, laboratory results and product labels. Progress is stored only in this browser.</div>';
  }

  /* ---------------------------------------------------------------- stage page */
  function stage(s) {
    var i = A.stages.indexOf(s), prev = A.stages[i - 1], next = A.byId(s.next), ex = s.example.compute();
    var robots = robotsFor(s).map(function (r) {
      var img = AR.imageFor ? AR.imageFor('robot:' + r.slug) : null, t = (AR.tutorials || {})[r.slug];
      return '<div class="col"><div class="card h-100">' + (img ? '<img src="' + esc(img.src) + '" alt="' + esc(img.alt) + '" class="card-img-top agri-thumb" loading="lazy">' : '') +
        '<div class="card-body"><h4 class="h6 mb-1"><a href="robot.html?slug=' + r.slug + '">' + esc(r.title) + '</a></h4><p class="small text-secondary mb-2">' + esc(r.summary) + '</p>' +
        '<div class="small">' + AR.badgeHtml(r) + (t ? ' <a href="tutorial.html?robot=' + r.slug + '&s=01">Tutorial</a>' : '') + '</div></div></div></div>';
    }).join('');
    var sensors = (s.sensors || []).map(function (id) { return (AR.fieldSensors || []).filter(function (x) { return x.id === id; })[0]; }).filter(Boolean).map(function (x) {
      return '<div class="col"><div class="card h-100">' + (x.img ? '<img src="' + esc(x.img) + '" alt="' + esc(x.alt || x.name) + '" class="card-img-top agri-thumb" loading="lazy">' : '') +
        '<div class="card-body"><h4 class="h6 mb-1">' + esc(x.name) + '</h4><a class="small" href="reference.html?tab=sensors#s-' + x.id + '">In the reference library</a></div></div></div>';
    }).join('');
    var exps = (s.explainers || []).map(function (id) { return AR.explainerById && AR.explainerById(id); }).filter(Boolean)
      .map(function (e) { return '<details class="ex-wrap"><summary>' + esc(e.title) + '</summary>' + AR.explainerHtml(e, true) + '</details>'; }).join('');
    var links = (s.calcs || []).map(function (c) { return '<a class="chip" href="tools.html#calc-' + c[0] + '"><i class="bi bi-calculator"></i> ' + esc(c[1]) + '</a>'; })
      .concat((s.courses || []).map(function (c) { return '<a class="chip" href="learn.html?c=' + c + '"><i class="bi bi-mortarboard"></i> ' + esc(A.COURSE_TITLES[c] || c) + '</a>'; }))
      .concat((s.extra || []).map(function (x) { return '<a class="chip" href="' + x[0] + '"><i class="bi bi-box-arrow-up-right"></i> ' + esc(x[1]) + '</a>'; })).join('');
    var side = A.stages.map(function (x) {
      return '<a class="' + (x === s ? 'active' : '') + (isDone(x.id) ? ' done' : '') + '" href="' + url(x) + '"' + (x === s ? ' aria-current="page"' : '') + '><span class="n">' + (isDone(x.id) ? '<i class="bi bi-check"></i>' : x.n) + '</span><span>' + esc(x.title) + '</span></a>';
    }).join('');
    var d = isDone(s.id);
    return '<div class="ar-docs"><aside class="ar-sidebar" aria-label="Stages"><a class="small text-secondary text-decoration-none d-inline-block mb-2 ms-2" href="agriculture.html"><i class="bi bi-arrow-left"></i> Farm cycle</a>' +
      '<div class="px-2 mb-3">' + cycleSvg(s.id) + '</div><div class="side-label">11 stages</div><nav class="lesson-list">' + side + '</nav></aside>' +
      '<main class="ar-main"><nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="agriculture.html">Agriculture</a></li><li class="breadcrumb-item active">Stage ' + s.n + '</li></ol></nav>' +
      '<h1><span class="text-secondary fw-normal me-2">' + s.n + '</span>' + esc(s.title) + '</h1>' +
      '<div class="learn-plain"><div class="fw-semibold"><i class="bi bi-lightbulb"></i> Why it matters</div><p class="mb-0">' + esc(s.why) + '</p></div>' +
      '<article class="ar-article">' +
      '<h2 class="h5">Key ideas</h2><dl class="agri-dl">' + s.concepts.map(function (c) { return '<dt>' + esc(c[0]) + '</dt><dd>' + esc(c[1]) + '</dd>'; }).join('') + '</dl>' +
      '<h2 class="h5">Worked example: ' + esc(s.example.title) + '</h2><div class="panel"><p class="mb-2"><strong>Given:</strong> ' + esc(s.example.given) + '</p><ol class="steps mb-0">' +
      ex.steps.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol></div><p class="small text-secondary mt-1">Illustrative numbers, not field data.</p>' +
      '<h2 class="h5">Good practice</h2><ul class="tight">' + s.practice.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="warning"><p class="mb-1"><strong>Safety</strong></p><ul class="tight mb-0">' + s.safety.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<h2 class="h5 mt-4">How technology helps at this stage</h2>' +
      (robots ? '<p>Robots on this site for this stage. Each one has a full 22-section tutorial; its section 01 links back here.</p><div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 mb-3">' + robots + '</div>' : '<p>This stage is covered by the biomass factory academy and the bioenergy course rather than a field robot.</p>') +
      (sensors ? '<h3 class="h6">Sensors</h3><div class="row row-cols-1 row-cols-md-3 g-3 mb-3">' + sensors + '</div>' : '') +
      (exps ? '<h3 class="h6">Illustrated explainers</h3><div class="learn-box mb-3">' + exps + '</div>' : '') +
      (links ? '<h3 class="h6">Calculators, courses and more</h3><div class="d-flex flex-wrap gap-2 mb-3">' + links + '</div>' : '') +
      '<div class="learn-box"><div class="fw-semibold mb-2"><i class="bi bi-patch-question"></i> Check your understanding</div>' +
      s.quiz.map(function (q, k) { return '<details class="quiz"><summary><span class="me-1 fw-semibold">Q' + (k + 1) + '.</span> ' + esc(q[0]) + '</summary><div class="quiz-a">' + esc(q[1]) + '</div></details>'; }).join('') + '</div>' +
      '</article><hr class="my-4">' +
      '<div class="panel d-flex flex-wrap gap-3 align-items-center justify-content-between no-print"><div><div class="fw-semibold">Finished this stage?</div><div class="small text-secondary">Stored only in this browser.</div></div>' +
      '<button type="button" id="agri-done" class="btn ' + (d ? 'btn-soft' : 'btn-primary') + '">' + (d ? '<i class="bi bi-check-circle-fill"></i> Completed (undo)' : '<i class="bi bi-check2"></i> Mark as complete') + '</button></div>' +
      '<div class="d-flex justify-content-between mt-3 no-print">' + (prev ? '<a class="btn btn-light" href="' + url(prev) + '"><i class="bi bi-chevron-left"></i> ' + esc(prev.title) + '</a>' : '<span></span>') +
      '<a class="btn btn-primary" href="' + url(next) + '">' + (s.next === 'soil' ? 'Back to stage 1: the cycle closes' : esc(next.title)) + ' <i class="bi bi-chevron-right"></i></a></div></main></div>';
  }

  AR.agriCycleSvg = cycleSvg;
  AR.agriDone = isDone;

  $(function () {
    if ($('body').attr('data-page') !== 'agriculture') return;
    var s = A.byId(AR.param('s'));
    var $c = $('#content');
    if (!s) { $c.addClass('container ar-page').html(overview()); return; }
    document.title = 'Stage ' + s.n + ': ' + s.title + ' · AgroRobot Academy';
    $c.html(stage(s));
    if (AR.initExplainers) AR.initExplainers($c);
    $c.on('click', '#agri-done', function () { setDone(s.id, !isDone(s.id)); AR.toast(isDone(s.id) ? 'Stage ' + s.n + ' completed' : 'Marked as not complete'); $c.html(stage(s)); if (AR.initExplainers) AR.initExplainers($c); });
  });
})();
