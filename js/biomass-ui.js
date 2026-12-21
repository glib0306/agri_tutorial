/* AgroRobot Academy — Smart Biomass Factory Academy pages: biomass.html, equipment.html (?id=), factory.html.
   Content: js/data-biomass.js. Calculators: js/calc.js (group "Biomass factory"). */
(function ($) {
  'use strict';
  var AR = window.AR, B = AR.biomass, esc = AR.esc, L = AR.learn;
  var SD = 'Source-derived — not independently verified';

  function label(k, extra) { var l = B.labels[k]; return '<span class="pill ' + l.cls + '" title="' + esc(l.meaning) + '">' + esc(extra || l.name) + '</span>'; }
  function crumbs(items) { return '<nav aria-label="breadcrumb"><ol class="breadcrumb">' + items.map(function (it, i) { return i === items.length - 1 ? '<li class="breadcrumb-item active">' + esc(it[0]) + '</li>' : '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>'; }).join('') + '</ol></nav>'; }
  function eq(id) { return B.equipment.filter(function (e) { return e.id === id; })[0] || null; }
  function stage(id) { return B.stages.filter(function (s) { return s.id === id; })[0] || null; }
  function calcLink(id) { var c = AR.calc && AR.calc.get(id); return c ? '<a class="pill plain text-decoration-none" href="tools.html#calc-' + id + '"><i class="bi bi-calculator"></i> ' + esc(c.title) + '</a>' : ''; }
  var NOTICE = '<div class="warning small"><strong>Learning material, not a design.</strong> This section is an educational visualization. It is not a digital twin, has no connection to real machines and cannot start, stop or change any equipment. Process values from the supplied notes are shown as <em>' + SD + '</em>. Building or operating a biomass, thermal-treatment or gasification plant needs qualified engineers, a hazard analysis and the permits required where you are.</div>';
  function stageTable(list) {
    return '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Stage</th><th>Parameter or statement in supplied notes</th><th>SBFA handling</th></tr></thead><tbody>' +
      list.map(function (s) {
        return '<tr id="st-' + s.id + '"><td class="fw-semibold">' + esc(s.stage) + (s.safety ? '<div>' + label('safety-critical') + '</div>' : '') + '</td><td>' + esc(s.statement) + '<div class="mt-1">' + label('source-derived', SD) + (s.unverified ? label('unverified') : '') + '</div></td><td class="small">' + esc(s.handling) +
          (s.equipment.length ? '<div class="mt-1">' + s.equipment.map(function (id) { return '<a class="small me-2" href="equipment.html?id=' + id + '">' + esc(eq(id).title) + '</a>'; }).join('') + '</div>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* ------------------------------------------------------------ biomass.html */
  function overview() {
    var depts = B.departments.map(function (d) {
      var courses = (d.learn || []).map(function (s) { return L && L.course(s); }).filter(Boolean);
      return '<div class="col"><div class="panel h-100" id="d-' + d.id + '"><div class="d-flex justify-content-between gap-2"><h3 class="h6 mb-1">' + esc(d.id + '. ' + d.title) + '</h3>' + (d.safety ? label('safety-critical') : '') + '</div><p class="small text-secondary mb-2">' + esc(d.topics) + '</p>' +
        '<div class="small">' + (courses.length ? 'Start with: ' + courses.map(function (c) { return '<a href="learn.html?c=' + c.slug + '">' + esc(c.title) + '</a>'; }).join(', ') : '<span class="text-secondary">Department lessons not written yet.</span>') + '</div></div></div>';
    }).join('');
    var paths = B.paths.map(function (p) {
      var eqs = p.equipment ? p.equipment.map(eq) : B.equipment;
      return '<div class="col"><div class="panel h-100"><h3 class="h6"><i class="bi bi-signpost-split text-success"></i> ' + esc(p.title) + '</h3><div class="small mb-2"><strong>Departments:</strong> ' + p.depts.map(function (d) { return '<a href="#d-' + d + '">' + d + '</a>'; }).join(', ') + '</div>' +
        '<div class="small"><strong>Equipment:</strong> ' + eqs.map(function (e) { return '<a href="equipment.html?id=' + e.id + '">' + esc(e.title) + '</a>'; }).join(', ') + '</div></div></div>';
    }).join('');
    $('#content').html(crumbs([['Home', 'index.html'], ['Biomass factory academy']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">Smart Biomass Factory Academy</h1><p class="text-secondary mb-0">Learning paths for a biomass fuel factory combined with smart manufacturing and renewable electricity: from feedstock to pellets, and from fuel to power. Built from the SBFA specification (v1.0, ' + esc(B.source.date) + ').</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-primary" href="factory.html"><i class="bi bi-diagram-3"></i> Process map</a><a class="btn btn-light" href="equipment.html"><i class="bi bi-gear-wide-connected"></i> Equipment</a><a class="btn btn-light" href="tools.html#calc-bm-mass"><i class="bi bi-calculator"></i> Calculators</a></div></div>' +
      NOTICE +
      '<ul class="nav nav-pills gap-1 my-3" role="tablist">' + [['paths', 'Paths and departments', 'bi-signpost-split'], ['baseline', 'Process baseline', 'bi-clipboard-data'], ['safety', 'Safety and governance', 'bi-shield-exclamation'], ['standard', 'Content standard', 'bi-patch-check']].map(function (t, i) {
        return '<li class="nav-item" role="presentation"><button class="nav-link' + (i ? '' : ' active') + '" data-bs-toggle="pill" data-bs-target="#t-' + t[0] + '" type="button" role="tab"><i class="bi ' + t[2] + '"></i> ' + t[1] + '</button></li>'; }).join('') + '</ul>' +
      '<div class="tab-content">' +
      '<div class="tab-pane fade show active" id="t-paths" role="tabpanel"><h2 class="h5">Learning journey</h2><ol class="small">' + B.journey.map(function (j) { return '<li>' + esc(j) + '</li>'; }).join('') + '</ol>' +
      '<h2 class="h5 mt-4">Guided pathways</h2><div class="row row-cols-1 row-cols-md-2 g-3">' + paths + '</div>' +
      '<h2 class="h5 mt-4">Learning levels</h2><div class="table-wrap"><table class="table table-sm"><thead><tr><th>Level</th><th>Learning treatment</th><th>Expected outcome</th></tr></thead><tbody>' + B.levels.map(function (l) { return '<tr><td class="fw-semibold">' + esc(l[0]) + '</td><td>' + esc(l[1]) + '</td><td>' + esc(l[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h2 class="h5 mt-4">Curriculum departments</h2><p class="small text-secondary">Where an existing course on this site already teaches part of a department, it is linked. Department-specific biomass lessons are not written yet.</p><div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + depts + '</div></div>' +

      '<div class="tab-pane fade" id="t-baseline" role="tabpanel"><p>Source: <em>' + esc(B.source.title) + '</em>, as transcribed in ' + esc(B.source.via) + '. The wording is kept as supplied. Every value carries the label ' + label('source-derived', SD) + ' until a qualified reviewer checks it; any correction will be a separate, cited revision.</p>' +
      '<h2 class="h5">Feedstocks named in the supplied notes</h2><ul>' + B.feedstocks.map(function (f) { return '<li><strong>' + esc(f.group) + ':</strong> ' + esc(f.items) + ' ' + label('source-derived', SD) + (f.note ? '<div class="small text-secondary">' + esc(f.note) + '</div>' : '') + '</li>'; }).join('') + '</ul>' +
      '<h2 class="h5 mt-4">Process stages and stated parameters</h2>' + stageTable(B.stages) +
      '<h2 class="h5 mt-4">Patent references as transcribed</h2><p>' + B.patents.map(function (p) { return '<code class="me-2">' + esc(p) + '</code>'; }).join('') + label('unverified') + '</p><p class="small">' + esc(B.patentNote) + '</p>' +
      '<h2 class="h5 mt-4">Important missing engineering information</h2><div class="info small">The supplied notes do not give the following. Without them no machine can be sized or specified, so this site does not give machine capacities.</div><ul>' + B.missing.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +

      '<div class="tab-pane fade" id="t-safety" role="tabpanel"><div class="danger"><strong>Hazard topics that need dedicated, reviewed lessons before any equipment lesson is published.</strong><ul class="mb-0 mt-2">' + B.hazards.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul></div>' +
      '<h2 class="h5 mt-4">Content governance</h2><ul>' + B.governance.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul>' +
      '<h2 class="h5 mt-4">Compliance approach</h2><p>' + esc(B.compliance) + '</p><p class="small text-secondary">See also the general list of machinery-safety standards in the <a href="reference.html?tab=standards">Reference library</a>.</p></div>' +

      '<div class="tab-pane fade" id="t-standard" role="tabpanel"><h2 class="h5">Evidence and technical status labels</h2><div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Label</th><th>Meaning</th><th>Publication rule</th></tr></thead><tbody>' +
      Object.keys(B.labels).map(function (k) { return '<tr><td>' + label(k) + '</td><td>' + esc(B.labels[k].meaning) + '</td><td>' + esc(B.labels[k].rule) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h2 class="h5 mt-4">Standard lesson template</h2><p class="small text-secondary">Every biomass lesson will cover these 14 items.</p><ol>' + B.lessonTemplate.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' +
      '<h2 class="h5 mt-4">What this static edition does not include</h2><ul class="small"><li><strong>3D factory:</strong> not built. The SRS requires a 2D map as the fallback (FR-054); the <a href="factory.html">process map</a> is that fallback.</li><li><strong>Offline AI assistant:</strong> not built. It needs a locally installed model and a server process, which a double-click static site cannot run.</li><li><strong>Accounts, roles, review sign-off and audit log:</strong> need a server. Use the local <a href="author.html">author workspace</a> for drafts.</li></ul></div>' +
      '</div>');
    if (location.hash) { var m = location.hash.match(/^#t-\w+/); if (m) { var b = document.querySelector('[data-bs-target="' + m[0] + '"]'); if (b) window.bootstrap.Tab.getOrCreateInstance(b).show(); } }
  }

  /* ------------------------------------------------------------ equipment.html */
  function equipmentList() {
    $('#content').html(crumbs([['Biomass', 'biomass.html'], ['Equipment']]) + '<h1 class="mb-1">Equipment</h1><p class="text-secondary">The SBFA machine catalogue in ten groups, in process order. It is not a statement that every machine is suitable for every feedstock or production capacity.</p>' + NOTICE +
      '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + B.equipment.map(function (e, i) {
        return '<div class="col"><a class="card h-100 text-decoration-none text-body lift" href="equipment.html?id=' + e.id + '"><div class="card-body"><div class="small text-secondary mb-1">' + (i + 1) + ' · ' + esc(e.zone) + '</div><h2 class="h6 mb-1">' + esc(e.title) + '</h2><p class="small text-secondary mb-2">' + esc(e.catalogue) + '</p>' + (e.safety ? label('safety-critical') : '') + '</div></a></div>';
      }).join('') + '</div>');
  }
  function equipmentDetail(e) {
    var i = B.equipment.indexOf(e), prev = B.equipment[i - 1], next = B.equipment[i + 1];
    var stages = e.stages.map(stage).filter(Boolean);
    var depts = e.depts.map(function (d) { return B.departments.filter(function (x) { return x.id === d; })[0]; }).filter(Boolean);
    var upstream = B.map.flows.filter(function (f) { return f[1] === e.id; }).map(function (f) { return eq(f[0]); });
    var downstream = B.map.flows.filter(function (f) { return f[0] === e.id; }).map(function (f) { return eq(f[1]); });
    document.title = e.title + ' · Biomass equipment · AgroRobot Academy';
    $('#content').html(crumbs([['Biomass', 'biomass.html'], ['Equipment', 'equipment.html'], [e.title]]) +
      '<div class="small text-secondary">Equipment group ' + (i + 1) + ' of ' + B.equipment.length + ' · zone: ' + esc(e.zone) + ' · id <code>' + esc(e.id) + '</code></div><h1 class="h3">' + esc(e.title) + '</h1>' +
      '<p><strong>Catalogue (SRS 5.4):</strong> ' + esc(e.catalogue) + '</p>' + (e.safety ? '<div class="danger small"><strong>Safety-critical.</strong> Lessons on this equipment need both technical and safety review before publication. Do not use this page to build or operate it.</div>' : '') +
      '<div class="row g-4"><div class="col-lg-8">' +
      '<h2 class="h5">Role in the process</h2><p>' + esc(e.role) + '</p>' +
      '<h2 class="h5">Working principle ' + label('illustrative') + '</h2><p>' + esc(e.principle) + '</p><p class="small text-secondary">Illustrative: explains the method, not a construction specification.</p>' +
      '<h2 class="h5">Capacity</h2><p><strong>Not specified.</strong> The supplied notes give no machine capacities, duty cycles or motor powers (see <a href="biomass.html#t-baseline">missing information</a>). Capacity must come from feedstock trials and manufacturer data. Use the <a href="tools.html#calc-bm-capacity">capacity calculator</a> to explore assumptions.</p>' +
      '<h2 class="h5">Utilities</h2><p>' + esc(e.utilities) + '</p>' +
      '<h2 class="h5">Main hazards</h2><ul>' + e.hazards.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' +
      (stages.length ? '<h2 class="h5">Values from the supplied notes</h2>' + stageTable(stages) : '') +
      '</div><div class="col-lg-4"><div class="panel"><h2 class="h6">Process flow</h2><div class="small"><strong>From:</strong> ' + (upstream.length ? upstream.map(function (x) { return '<a href="equipment.html?id=' + x.id + '">' + esc(x.title) + '</a>'; }).join(', ') : '— (start)') + '</div>' +
      '<div class="small"><strong>To:</strong> ' + (downstream.length ? downstream.map(function (x) { return '<a href="equipment.html?id=' + x.id + '">' + esc(x.title) + '</a>'; }).join(', ') : '—') + '</div><a class="btn btn-sm btn-soft mt-2" href="factory.html#' + e.id + '"><i class="bi bi-diagram-3"></i> Show on map</a></div>' +
      '<div class="panel mt-3"><h2 class="h6">Calculators</h2>' + e.calcs.map(calcLink).join('') + '</div>' +
      '<div class="panel mt-3"><h2 class="h6">Departments</h2><ul class="small mb-0">' + depts.map(function (d) { return '<li><a href="biomass.html#d-' + d.id + '">' + esc(d.id + '. ' + d.title) + '</a></li>'; }).join('') + '</ul></div></div></div>' +
      '<div class="d-flex justify-content-between mt-4 pt-3 border-top">' + (prev ? '<a class="btn btn-light" href="equipment.html?id=' + prev.id + '"><i class="bi bi-arrow-left"></i> ' + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a class="btn btn-light" href="equipment.html?id=' + next.id + '">' + esc(next.title) + ' <i class="bi bi-arrow-right"></i></a>' : '') + '</div>');
  }

  /* ------------------------------------------------------------ factory.html: 2D process-flow map (FR-054 fallback) */
  var W = 150, H = 56;
  function mapSvg() {
    var N = B.map.nodes;
    function c(id) { return [N[id][0] + W / 2, N[id][1] + H / 2]; }
    function edge(a, b) {   // from box edge to box edge
      var p = c(a), q = c(b), dx = q[0] - p[0], dy = q[1] - p[1];
      function cut(pt, sx, sy) { var tx = sx ? (W / 2) / Math.abs(sx) : Infinity, ty = sy ? (H / 2) / Math.abs(sy) : Infinity, t = Math.min(tx, ty); return [pt[0] + sx * t, pt[1] + sy * t]; }
      var len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
      var s = cut(p, ux, uy), t = cut(q, -ux, -uy);
      // two-way pairs (e.g. product down, fines return up): shift each direction to its own side
      if (B.map.flows.some(function (f) { return f[0] === b && f[1] === a; })) { var ox = -uy * 9, oy = ux * 9; s = [s[0] + ox, s[1] + oy]; t = [t[0] + ox, t[1] + oy]; }
      return [s, t];
    }
    var lines = B.map.flows.map(function (f) {
      var e = edge(f[0], f[1]), side = f[2];
      var cls = side === 'heat' ? '#d97706' : side === 'electricity' ? '#2563eb' : side ? '#6b776d' : '#16a34a';
      return '<g class="flow" data-a="' + f[0] + '" data-b="' + f[1] + '"><line x1="' + e[0][0].toFixed(1) + '" y1="' + e[0][1].toFixed(1) + '" x2="' + e[1][0].toFixed(1) + '" y2="' + e[1][1].toFixed(1) + '" stroke="' + cls + '" stroke-width="2.5"' + (side ? ' stroke-dasharray="6 5"' : '') + ' marker-end="url(#arr-' + (side === 'heat' ? 'h' : side === 'electricity' ? 'e' : side ? 'f' : 'm') + ')"/>' +
        (side ? '<text x="' + ((e[0][0] + e[1][0]) / 2 + 6).toFixed(1) + '" y="' + ((e[0][1] + e[1][1]) / 2 - 6).toFixed(1) + '" font-size="12" fill="' + cls + '">' + esc(side) + '</text>' : '') + '</g>';
    }).join('');
    var nodes = B.equipment.map(function (e) {
      var p = N[e.id];
      return '<g class="node" tabindex="0" role="button" data-id="' + e.id + '" aria-label="' + esc(e.title) + '"><rect x="' + p[0] + '" y="' + p[1] + '" width="' + W + '" height="' + H + '" rx="10"/>' +
        '<text x="' + (p[0] + W / 2) + '" y="' + (p[1] + 22) + '" text-anchor="middle" font-size="12.5" font-weight="600">' + esc(short(e.title)[0]) + '</text>' +
        '<text x="' + (p[0] + W / 2) + '" y="' + (p[1] + 40) + '" text-anchor="middle" font-size="12.5" font-weight="600">' + esc(short(e.title)[1]) + '</text>' + (e.safety ? '<circle cx="' + (p[0] + W - 10) + '" cy="' + (p[1] + 10) + '" r="5" fill="#dc2626"><title>Safety-critical</title></circle>' : '') + '</g>';
    }).join('');
    function mk(id, col) { return '<marker id="arr-' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + col + '"/></marker>'; }
    return '<svg viewBox="0 0 1000 420" class="w-100 factory-map" role="group" aria-label="Biomass factory process-flow map"><defs>' + mk('m', '#16a34a') + mk('f', '#6b776d') + mk('h', '#d97706') + mk('e', '#2563eb') + '</defs>' + lines + nodes + '</svg>';
  }
  function short(t) {   // split a title into two lines for the map boxes
    var w = t.split(' '), a = '', b = '';
    w.forEach(function (x) { if ((a + ' ' + x).trim().length <= 20 && !b) a = (a + ' ' + x).trim(); else b = (b + ' ' + x).trim(); });
    if (b.length > 21) b = b.slice(0, 20) + '…';
    return [a, b];
  }
  function panel(id) {
    var e = eq(id); if (!e) return;
    $('.factory-map .node').removeClass('sel').filter('[data-id="' + id + '"]').addClass('sel');
    $('.factory-map .flow').removeClass('sel').filter('[data-a="' + id + '"], [data-b="' + id + '"]').addClass('sel');
    $('#fx-panel').html('<div class="small text-secondary">' + esc(e.zone) + '</div><h2 class="h5">' + esc(e.title) + '</h2>' + (e.safety ? label('safety-critical') : '') + '<p class="small mt-2">' + esc(e.role) + '</p>' +
      '<div class="small mb-2"><strong>Hazards:</strong> ' + e.hazards.map(esc).join('; ') + '</div><div class="mb-2">' + e.calcs.map(calcLink).join('') + '</div>' +
      '<a class="btn btn-sm btn-primary" href="equipment.html?id=' + e.id + '">Open equipment page <i class="bi bi-arrow-right"></i></a>');
    history.replaceState(null, '', '#' + id);
  }
  var TOUR = B.paths[0].equipment;
  function factory() {
    $('#content').html(crumbs([['Biomass', 'biomass.html'], ['Factory process map']]) + '<h1 class="mb-1">Factory process map</h1><p class="text-secondary">A simplified flow of a representative biomass fuel factory with its energy area. Select a box to see the equipment, its hazards and calculators.</p>' + NOTICE +
      '<div class="d-flex flex-wrap gap-2 mb-2"><button class="btn btn-sm btn-light" id="fx-tour"><i class="bi bi-play-circle"></i> Guided tour: biomass fuel manufacturing</button><span class="small text-secondary align-self-center">Legend: <span style="color:#16a34a">━ material</span> · <span style="color:#6b776d">╌ fines return</span> · <span style="color:#d97706">╌ heat</span> · <span style="color:#2563eb">╌ electricity</span> · <span class="text-danger">●</span> safety-critical</span></div>' +
      '<div class="row g-3"><div class="col-xl-8"><div class="panel p-2">' + mapSvg() + '</div></div><div class="col-xl-4"><div class="panel" id="fx-panel" aria-live="polite"><p class="text-secondary small mb-0">Select equipment on the map or in the list below.</p></div></div></div>' +
      '<h2 class="h5 mt-4">Equipment list (text alternative)</h2><ol>' + B.equipment.map(function (e) {
        var to = B.map.flows.filter(function (f) { return f[0] === e.id; }).map(function (f) { return eq(f[1]).title + (f[2] ? ' (' + f[2] + ')' : ''); });
        return '<li><button class="btn btn-link p-0 align-baseline" data-pick="' + e.id + '">' + esc(e.title) + '</button>' + (to.length ? ' <span class="small text-secondary">→ ' + esc(to.join(', ')) + '</span>' : '') + '</li>';
      }).join('') + '</ol>' +
      '<div class="info small"><strong>Why a 2D map?</strong> The SBFA specification asks for a 3D factory with a 2D map or list as the fallback. This offline edition provides the 2D map and the list. A 3D model (glTF) would need real equipment models and a 3D library, which are not part of this project yet.</div>');
    $('#content').on('click', '.factory-map .node, [data-pick]', function () { panel($(this).data('id') || $(this).data('pick')); })
      .on('keydown', '.factory-map .node', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); panel($(this).data('id')); } });
    var t = null;
    $('#fx-tour').on('click', function () {
      if (t) { clearInterval(t); t = null; $(this).html('<i class="bi bi-play-circle"></i> Guided tour: biomass fuel manufacturing'); return; }
      var i = 0; panel(TOUR[0]); $(this).html('<i class="bi bi-stop-circle"></i> Stop tour');
      var $b = $(this);
      t = setInterval(function () { i++; if (i >= TOUR.length) { clearInterval(t); t = null; $b.html('<i class="bi bi-play-circle"></i> Guided tour: biomass fuel manufacturing'); return; } panel(TOUR[i]); }, 4000);
    });
    var h = location.hash.slice(1); if (h && eq(h)) panel(h);
  }

  $(function () {
    var page = $('body').data('page');
    if (page === 'equipment') { var e = eq(AR.param('id')); return e ? equipmentDetail(e) : equipmentList(); }
    if (page === 'factory') return factory();
    overview();
  });
})(jQuery);
