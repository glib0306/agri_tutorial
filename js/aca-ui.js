/* AgroRobot Academy — AgriMaker Academy pages: agrimaker.html (overview, ?s=school, ?e=equipment),
   agrimaker-hardware.html and agrimaker-interfaces.html. Content comes from js/data-aca*.js; the 25
   tutorial sections of each equipment page come from js/aca-sections.js and the engineering files from
   js/aca-engineering.js, with the recorded builds in js/data-aca-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, A = AR.aca, esc = AR.esc;
  if (!A || !AR.acaSec) return;
  var E = AR.acaEng, S = AR.acaSec, H = S.h;
  var ul = H.ul, ol = H.ol, table = H.table, codeBox = H.codeBox, box = H.box, quiz = H.quiz;
  var STATUS = { done: ['Implemented here', 'ok'], partial: ['Partly implemented', 'warn'], todo: ['Not built here', 'muted'], server: ['Needs the server edition', 'info'] };
  var EQ_STATUS = { DESIGN_IN_PROGRESS: ['Design in progress', 'warn'], REQUIREMENTS_DEFINED: ['Requirements defined', 'info'] };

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
  function specTable(rows) { return '<table class="table table-sm mb-0"><tbody>' + rows.map(function (r) { return '<tr><th class="fw-normal text-secondary" style="width:42%">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function calcChip(id) { var c = AR.calc && AR.calc.get(id); return c ? '<a class="chip" href="tools.html#calc-' + id + '"><i class="bi bi-calculator"></i> ' + esc(c.title) + '</a>' : ''; }
  function courseChip(id) { var t = AR.agri && AR.agri.COURSE_TITLES && AR.agri.COURSE_TITLES[id]; return t ? '<a class="chip" href="learn.html?c=' + id + '"><i class="bi bi-mortarboard"></i> ' + esc(t) + '</a>' : ''; }
  function refItem(id) {
    var r = A.ref(id); if (!r) return '';
    return '<li id="ref-' + esc(id) + '"><span class="fw-semibold">' + esc(r.a) + ' (' + r.y + ').</span> ' + esc(r.t) + '. <em>' + esc(r.j) + '</em>, ' + esc(r.v) + '. ' +
      '<a href="https://doi.org/' + esc(r.doi) + '" target="_blank" rel="noopener">doi:' + esc(r.doi) + '</a>' +
      '<div class="small text-secondary">' + esc(r.cls) + ' · ' + esc(r.ev) + ' · metadata checked ' + esc(A.refChecked) + '</div></li>';
  }
  /** Scrolls to the section named in the URL fragment, on a page that has no tabs. */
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

  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches the content of <em>' + esc(A.source.cat) + '</em>, <em>' + esc(A.source.tmp) + '</em>, <em>' + esc(A.source.had) + '</em> and <em>' + esc(A.source.icd) + '</em> (supplied ' + esc(A.source.supplied) + '). ' +
    'School names, course sequences, equipment names, purposes, measurement principles, component families, development levels, interface specifications and acceptance tests keep the documents’ wording. ' +
    'The physics, the measurement targets, the channel designs, the engineering files, the exercises and every explanation are written for this site. ' +
    '<strong>Nothing here has been built or measured:</strong> every accuracy figure is a design target, and the publication state of each record says so.</div>';

  /* ---------------------------------------------------------------- overview */
  function schoolCard(s) {
    var items = A.itemsOf(s.key);
    return '<div class="col"><section class="panel h-100" id="sch-' + esc(s.key) + '">' +
      '<div class="d-flex align-items-center gap-2 mb-2"><span class="icon-tile"><i class="bi ' + esc(s.icon) + '"></i></span>' +
      '<div><h3 class="h6 mb-0">' + esc(s.title) + '</h3><div class="small text-secondary">' + esc(s.sch) + ' · ' + items.length + ' equipment projects</div></div></div>' +
      '<p class="small mb-2">' + esc(s.about) + '</p>' +
      '<div class="small"><strong>Flagship:</strong> ' + esc(s.flagship) + '</div>' +
      '<a class="btn btn-sm btn-light mt-2" href="agrimaker.html?s=' + esc(s.key) + '"><i class="bi bi-arrow-right-short"></i> School ' + esc(s.id) + '</a>' +
      '</section></div>';
  }

  function catalogTab() {
    var rows = A.equipment.map(function (e) {
      var sch = A.school(e.school);
      return '<tr data-school="' + esc(e.school) + '" data-text="' + esc((e.id + ' ' + e.title + ' ' + e.purpose + ' ' + (sch ? sch.title : '')).toLowerCase()) + '">' +
        '<td class="text-secondary small">' + e.n + '</td>' +
        '<td class="fw-semibold"><a href="agrimaker.html?e=' + esc(e.id) + '">' + esc(e.title) + '</a><div class="small text-secondary"><code>' + esc(e.id) + '</code></div></td>' +
        '<td class="small">' + esc(sch ? sch.title : e.school) + '</td>' +
        '<td class="small">' + esc(e.cat) + '</td>' +
        '<td class="small">' + esc(e.level) + '</td>' +
        '<td class="small">' + esc(e.params.map(function (q) { return q[0]; }).join(', ')) + '</td>' +
        '<td>' + pill(e.status, EQ_STATUS) + '</td></tr>';
    }).join('');
    return '<h2 class="h5">Master equipment catalog</h2>' +
      '<p>Every numbered record in ACA-CAT-001, with the page that builds it. ' + A.count() + ' records, each with its own firmware, schematic, enclosure, simulation and Raspberry Pi service.</p>' +
      '<div class="row g-2 align-items-center mb-2"><div class="col-sm-6"><label class="form-label small mb-1" for="aca-q">Filter</label>' +
      '<input class="form-control form-control-sm" id="aca-q" type="search" placeholder="Name, ID, measurement…" autocomplete="off"></div>' +
      '<div class="col-sm-6"><label class="form-label small mb-1" for="aca-school">School</label><select class="form-select form-select-sm" id="aca-school">' +
      '<option value="">All 15 schools</option>' + A.schools.map(function (s) { return '<option value="' + esc(s.key) + '">' + esc(s.id + ' · ' + s.title) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="small text-secondary mb-2" id="aca-count">' + A.count() + ' of ' + A.count() + ' records</div>' +
      '<div class="table-wrap"><table class="table table-sm align-middle" id="aca-catalog"><thead><tr><th>#</th><th>Equipment</th><th>School</th><th>Category</th><th>Level</th><th>Measures</th><th>State</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      box('warning', 'A counting discrepancy, reported rather than hidden.', 'ACA-CAT-001 §18 states 125 equipment projects. Counting the numbered records in §2 to §16 gives ' + A.count() + '. This site builds all ' + A.count() + ' of them; the discrepancy is noted here and in the review notes rather than quietly resolved by dropping three.') +
      '<h3 class="h6 mt-4">Development levels</h3>' +
      table(['Level', 'What it means'], [['B1', 'Beginner: breadboard, development board, basic sensors.'], ['B2', 'Intermediate: soldered board, signal conditioning, calibration.'],
        ['B3', 'Advanced: designed PCB, enclosure, validated conversion.'], ['B4', 'Expert: workshop construction, mechanical systems, professional installation where required.']]) +
      '<h3 class="h6 mt-4">Publication states</h3>' +
      '<div class="chips mb-2">' + A.eqStates.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>' +
      box('note', 'Why nothing here is VALIDATED.', esc(A.stateNote));
  }

  function curriculumTab() {
    return '<h2 class="h5">The 25-section tutorial structure</h2>' +
      '<p>ACA-TMP-001 §4 fixes the structure of every equipment tutorial. Each section below lists what the plan requires, and how this edition fills it.</p>' +
      '<div class="accordion" id="aca-sections">' + A.sections.map(function (s, i) {
        return '<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#sec-' + s.id + '">' +
          '<i class="bi ' + esc(S.icons[s.id] || 'bi-dot') + ' me-2"></i> SECTION ' + esc(s.id) + ' · ' + esc(s.title) + '</button></h3>' +
          '<div class="accordion-collapse collapse" id="sec-' + s.id + '" data-bs-parent="#aca-sections"><div class="accordion-body">' +
          '<div class="small fw-semibold">Required contents</div>' + ul(s.req.map(esc)) +
          '<div class="small fw-semibold">How this edition fills it</div><p class="small mb-0">' + esc(s.how) + '</p></div></div></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Reusable content blocks</h2>' +
      table(['Block', 'What it is', 'Where it is used'], A.blocks.map(function (b) { return ['<i class="bi ' + esc(b[2]) + '"></i> ' + esc(b[0]), esc(b[1]), esc(b[3])]; })) +
      '<h2 class="h5 mt-4">Learner levels</h2><div class="row row-cols-1 row-cols-lg-3 g-3">' + A.learners.map(function (l) {
        return '<div class="col"><section class="panel h-100"><h3 class="h6"><i class="bi ' + esc(l.icon) + '"></i> ' + esc(l.title) + '</h3>' +
          '<div class="small fw-semibold">Who</div>' + ul(l.who.map(esc)) +
          '<div class="small fw-semibold">Prerequisites</div>' + ul(l.pre.map(esc)) +
          '<div class="small fw-semibold">Outcomes</div>' + ul(l.out.map(esc)) + '</section></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Practical project levels</h2><div class="row row-cols-1 row-cols-lg-3 g-3">' + A.levels.map(function (l) {
        return '<div class="col"><section class="panel h-100"><h3 class="h6"><i class="bi ' + esc(l.icon) + '"></i> ' + esc(l.id) + ': ' + esc(l.title) + '</h3>' +
          '<div class="small fw-semibold">Requires</div>' + ul(l.req.map(esc)) +
          '<div class="small fw-semibold">Deliverables</div>' + ul(l.del.map(esc)) +
          '<div class="note small mb-0">' + esc(l.here) + '</div></section></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Assessment</h2>' +
      '<p>ACA-TMP-001 §8 sets both the parts and their weighting. Note where the weight sits: a quarter of the mark is the physical build, and only 15 % is theory.</p>' +
      table(['Assessment area', 'Weight'], A.assessWeights.map(function (w) { return [esc(w[0]), w[1] + ' %']; })) +
      '<div class="chips mt-2">' + A.assessParts.map(function (p) { return '<span class="chip">' + esc(p) + '</span>'; }).join('') + '</div>' +
      box('note', 'Assessment is not automated here.', 'This edition has quizzes and exercises on every equipment page, but no marking, no score and no certificate: that needs the server edition and a human marker for the practical parts.');
  }

  function productionTab() {
    return '<h2 class="h5">Content production workflow</h2>' +
      '<p>Twenty steps per equipment project, from ACA-TMP-001 §10.</p>' +
      '<ol class="tight">' + A.workflow.map(function (w, i) {
        var done = i < 14 || i === 16;
        return '<li class="' + (done ? '' : 'text-secondary') + '">' + esc(w) + ' ' + (done ? '<span class="st-pill st-ok">Done here</span>' : '<span class="st-pill st-muted">Not done</span>') + '</li>';
      }).join('') + '</ol>' +
      box('warning', 'Where this edition stops.', esc(A.workflowHere)) +
      '<h2 class="h5 mt-4">Quality assurance gates</h2>' +
      table(['Gate', 'Check', 'Status here'], A.qa.map(function (q) { return [esc(q[0]), esc(q[1]), '<span class="small">' + esc(q[2]) + '</span>']; })) +
      '<h2 class="h5 mt-4">Production waves</h2>' +
      '<div class="row row-cols-1 row-cols-lg-2 g-3">' + A.waves.map(function (w) {
        return '<div class="col"><section class="panel h-100"><h3 class="h6"><i class="bi ' + esc(w.icon) + '"></i> Wave ' + esc(w.id) + ': ' + esc(w.title) + '</h3>' +
          ul(w.items.map(esc)) +
          '<div class="small fw-semibold">Equipment in this wave</div><div class="chips">' + w.eq.map(function (id) {
            var e = A.item(id);
            return e ? '<a class="chip" href="agrimaker.html?e=' + esc(e.id) + '"><i class="bi bi-cpu"></i> ' + esc(e.title) + '</a>' : '';
          }).join('') + '</div></section></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Tutorial publication states</h2>' +
      '<div class="chips">' + A.tutStates.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>';
  }

  function governanceTab() {
    return '<h2 class="h5">Offline content package</h2>' +
      '<p>ACA-TMP-001 §13 asks for an offline package with these fields:</p>' +
      '<div class="chips mb-2">' + A.packageFields.map(function (f) { return '<span class="chip">' + esc(f) + '</span>'; }).join('') + '</div>' +
      box('info', 'This site is that package.', esc(A.packageHere)) +
      '<h2 class="h5 mt-4">Progress tracking</h2>' +
      '<p>Seven levels are required. This edition keeps progress in your own browser only — nothing leaves the machine, and nothing is reported to anyone.</p>' +
      table(['Level', 'Kept here?'], A.progressLevels.map(function (l, i) {
        return [esc(l), i < 2 ? '<span class="st-pill st-ok">Yes, in this browser</span>' : '<span class="st-pill st-muted">Needs the server edition</span>'];
      })) +
      '<h2 class="h5 mt-4">Content metrics</h2>' +
      table(['Metric', 'Value here'], [['Total engineering schools', String(A.schools.length)],
        ['Total equipment projects', String(A.count())],
        ['Total tutorial sections', String(A.count() * 25) + ' (25 per project)'],
        ['Generated engineering files', String(A.count() * 7) + ' (7 per project)'],
        ['Published tutorials', '0 — publication requires the reviews in the QA gates'],
        ['Practically validated projects', '0 — none has been built'],
        ['Course sequences', String(A.schools.reduce(function (n, s) { return n + s.courses.length; }, 0)) + ' courses across the 15 schools'],
        ['References with checked metadata', String(A.refCount())]]) +
      '<div class="chips mt-2">' + A.metrics.map(function (m) { return '<span class="chip">' + esc(m) + '</span>'; }).join('') + '</div>';
  }

  function traceTab() {
    return '<h2 class="h5">Traceability</h2>' +
      '<p>Every numbered part of the four documents, and what this site does about it. The honest answer is in the status column.</p>' +
      table(['Document section', 'What it asks for', 'Status', 'Where it is'], A.trace.map(function (t) {
        return [esc(t[0]), esc(t[1]), pill(t[2]), '<span class="small">' + esc(t[3]) + '</span>'];
      }));
  }

  function acceptTab() {
    return '<h2 class="h5">Master acceptance criteria</h2>' +
      '<p>ACA-TMP-001 §15 lists fifteen. Each is marked with what is actually true of this edition.</p>' +
      table(['Criterion', 'Status', 'Evidence'], A.accept.map(function (a) {
        return [esc(a[0]), pill(a[1]), '<span class="small">' + esc(a[2]) + '</span>'];
      })) +
      quiz([
        { q: 'A tutorial for an instrument is complete, and the simulation runs. What state may the record take?', o: ['PUBLISHED', 'VALIDATED', 'No higher than DESIGN_IN_PROGRESS, because nothing was built or measured', 'TECHNICALLY_APPROVED'], a: 2, why: 'ACA-CAT-001 §19 ties VALIDATED to physical construction and documented test evidence, and both documents say a finished tutorial is not enough.' },
        { q: 'Every accuracy figure on an equipment page is…', o: ['A measured specification', 'A design target written for this site', 'Taken from the manufacturer’s datasheet', 'The result of the acceptance tests'], a: 1, why: 'The catalog requires the field but supplies no values. Each page says so beside the table.' },
        { q: 'What does the firmware on an equipment page print?', o: ['Converted readings in engineering units', 'Raw values only, with the conversion left to the Raspberry Pi service', 'Both, so they can be compared', 'Whatever the calibration file says'], a: 1, why: 'Raw on the board, conversion on the Pi: a recalibration never needs the board reflashed, and the original number survives.' }
      ]);
  }

  function refsTab() {
    return '<h2 class="h5">References</h2>' +
      '<p>' + A.refCount() + ' papers behind the measurement physics on the equipment pages. Every DOI and every piece of metadata was checked against Crossref on ' + esc(A.refChecked) + '. Opening a link needs an internet connection; the rest of this site does not.</p>' +
      '<ol class="tight">' + Object.keys(A.refs).map(refItem).join('') + '</ol>' +
      '<h3 class="h6 mt-4">Which measurement each one supports</h3>' +
      table(['Measurement archetype', 'References'], Object.keys(A.arch).filter(function (k) { return (A.archRefs[k] || []).length; }).map(function (k) {
        return [esc(A.arch[k].title), (A.archRefs[k] || []).map(function (id) {
          var r = A.ref(id);
          return r ? '<a class="chip" href="#ref-' + esc(id) + '">' + esc(r.a.split(',')[0].split(' ')[0] + ' ' + r.y) + '</a>' : '';
        }).join(' ')];
      }));
  }

  function reviewTab() {
    return '<h2 class="h5">Review notes</h2>' +
      '<p>What was found while turning the four documents into this site, including where the documents disagree with themselves and where a project is not what its name suggests. Written down so nobody has to discover it twice.</p>' +
      A.review.map(function (r, i) {
        return '<section class="panel mb-3" id="rev-' + (i + 1) + '"><h3 class="h6"><i class="bi bi-flag"></i> ' + esc(r.h) + '</h3><p class="mb-0 small">' + esc(r.x) + '</p></section>';
      }).join('');
  }

  function overview() {
    var eqCount = A.count(), chCount = A.equipment.reduce(function (n, e) { return n + e.ch.length; }, 0);
    $('#content').html(
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div>' +
      '<h1 class="mb-1">AgriMaker Academy</h1>' +
      '<p class="lead mb-0">Fifteen engineering schools and ' + eqCount + ' agricultural instruments you can build, each with its own physics, schematic, enclosure, firmware, software and calibration procedure.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-light" href="agrimaker-hardware.html"><i class="bi bi-hdd-stack"></i> Hardware</a>' +
      '<a class="btn btn-light" href="agrimaker-interfaces.html"><i class="bi bi-ethernet"></i> Interfaces</a></div></div>' + NOTICE +
      '<div class="row row-cols-2 row-cols-lg-4 g-2 my-3">' +
      [['bi-mortarboard', A.schools.length, 'engineering schools'], ['bi-cpu', eqCount, 'equipment projects'],
        ['bi-list-ol', eqCount * 25, 'tutorial sections'], ['bi-plug', chCount, 'measurement channels']].map(function (s) {
        return '<div class="col"><div class="panel text-center h-100"><i class="bi ' + s[0] + ' fs-4"></i><div class="h4 mb-0">' + s[1].toLocaleString() + '</div><div class="small text-secondary">' + esc(s[2]) + '</div></div></div>';
      }).join('') + '</div>' +
      tabs([['schools', 'Schools', 'bi-mortarboard'], ['catalog', 'Equipment catalog', 'bi-list-check'], ['curriculum', 'Curriculum', 'bi-journal-text'],
        ['production', 'Production and QA', 'bi-gear-wide-connected'], ['governance', 'Governance', 'bi-shield-check'], ['trace', 'Traceability', 'bi-diagram-2'],
        ['accept', 'Acceptance', 'bi-clipboard-check'], ['refs', 'References', 'bi-journal-bookmark'], ['review', 'Review notes', 'bi-flag']]) +
      '<div class="tab-content">' +
      pane('schools', '<h2 class="h5">The fifteen engineering schools</h2><p>Each school has its own course sequence, a flagship project, and the equipment records that belong to it.</p>' +
        '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + A.schools.map(schoolCard).join('') + '</div>', true) +
      pane('catalog', catalogTab()) + pane('curriculum', curriculumTab()) + pane('production', productionTab()) +
      pane('governance', governanceTab()) + pane('trace', traceTab()) + pane('accept', acceptTab()) +
      pane('refs', refsTab()) + pane('review', reviewTab()) + '</div>');
    filterWire();
    openTabParam();
    openHash();
  }

  function filterWire() {
    function apply() {
      var q = String($('#aca-q').val() || '').toLowerCase().trim(), s = String($('#aca-school').val() || ''), shown = 0;
      $('#aca-catalog tbody tr').each(function () {
        var row = $(this), ok = (!s || row.attr('data-school') === s) && (!q || row.attr('data-text').indexOf(q) >= 0);
        row.toggle(ok); if (ok) shown++;
      });
      $('#aca-count').text(shown + ' of ' + A.count() + ' records');
    }
    $('#content').on('input', '#aca-q', apply).on('change', '#aca-school', apply);
  }

  /* ---------------------------------------------------------------- school page */
  function schoolSide(active) {
    return A.schools.map(function (s) {
      return '<a href="agrimaker.html?s=' + esc(s.key) + '"' + (s.key === active ? ' class="active"' : '') + '><i class="bi ' + esc(s.icon) + ' me-1"></i>' + esc(s.id + '. ' + s.title) + '<span class="float-end small text-secondary">' + A.itemsOf(s.key).length + '</span></a>';
    }).join('');
  }

  function schoolPage(s) {
    var items = A.itemsOf(s.key), i = A.schools.indexOf(s), prev = A.schools[i - 1], next = A.schools[i + 1];
    var labs = A.had.labs.filter(function (l) { return l.schools.indexOf(s.key) >= 0; });
    var group = A.had.sensorGroups.filter(function (g) { return g[2] === s.key; })[0];
    var flagship = items.filter(function (e) { return s.flagship.toLowerCase().indexOf(e.title.toLowerCase()) >= 0; })[0] || items[0];
    var main = crumbs([['AgriMaker Academy', 'agrimaker.html'], ['School ' + s.id]]) +
      '<div class="d-flex align-items-center gap-2 mb-1"><span class="icon-tile"><i class="bi ' + esc(s.icon) + '"></i></span>' +
      '<span class="text-secondary">School ' + esc(s.id) + ' of 15 · ' + esc(s.sch) + '</span></div>' +
      '<h1 class="h2">' + esc(s.title) + '</h1><p class="lead">' + esc(s.about) + '</p>' +
      box('info', 'Flagship project.', esc(s.flagship) + (flagship ? ' <a href="agrimaker.html?e=' + esc(flagship.id) + '">Open ' + esc(flagship.title) + '</a>.' : '')) +
      '<h2 class="h5 mt-4">Course sequence</h2>' +
      '<p class="small text-secondary">ACA-TMP-001 §6 fixes the order. Each course is taught here through the equipment projects below rather than as a separate lesson series.</p>' +
      '<ol class="tight">' + s.courses.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol>' +
      '<h2 class="h5 mt-4">Equipment in this school (' + items.length + ')</h2>' +
      table(['#', 'Equipment', 'Measures', 'Level', 'Channels', 'State'], items.map(function (e) {
        return ['<span class="text-secondary">' + e.n + '</span>',
          '<a href="agrimaker.html?e=' + esc(e.id) + '">' + esc(e.title) + '</a><div class="small text-secondary"><code>' + esc(e.id) + '</code> · ' + esc(e.purpose) + '</div>',
          '<span class="small">' + esc(e.params.map(function (q) { return q[0] + ' (' + q[1] + ')'; }).join(', ')) + '</span>',
          '<span class="small">' + esc(e.level) + '</span>',
          '<span class="small">' + e.ch.length + '</span>', pill(e.status, EQ_STATUS)];
      }));
    if (group) {
      main += '<h2 class="h5 mt-4">Sensor families (ACA-HAD-001 §9)</h2>' +
        '<div class="chips">' + group[1].map(function (g) { return '<span class="chip">' + esc(g.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>';
    }
    if (labs.length) {
      main += '<h2 class="h5 mt-4">Laboratory this school needs</h2>' + labs.map(function (l) {
        return '<section class="panel mb-3"><h3 class="h6"><i class="bi ' + esc(l.icon) + '"></i> ' + esc(l.title) + ' <span class="small text-secondary">' + esc(l.id) + '</span></h3>' +
          '<div class="small fw-semibold">Required</div><div class="chips mb-2">' + l.req.map(function (r) { return '<span class="chip">' + esc(r.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>' +
          (l.warn ? '<div class="warning small mb-0">' + esc(l.warn) + '</div>' : '') +
          '<a class="btn btn-sm btn-light mt-2" href="agrimaker-hardware.html?t=labs#lab-' + esc(l.id) + '">Laboratory details</a></section>';
      }).join('');
    }
    main += '<div class="d-flex justify-content-between mt-4">' +
      (prev ? '<a class="btn btn-light" href="agrimaker.html?s=' + esc(prev.key) + '"><i class="bi bi-chevron-left"></i> ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="agrimaker.html?s=' + esc(next.key) + '">' + esc(next.title) + ' <i class="bi bi-chevron-right"></i></a>' : '<a class="btn btn-primary" href="agrimaker-hardware.html">Hardware <i class="bi bi-chevron-right"></i></a>') + '</div>';

    $('#content').html('<div class="ar-docs"><aside class="ar-sidebar">' +
      '<a class="small text-decoration-none d-inline-block mb-3" href="agrimaker.html"><i class="bi bi-arrow-left"></i> AgriMaker Academy</a>' +
      '<div class="side-label">15 schools</div><nav class="lesson-list">' + schoolSide(s.key) + '</nav></aside>' +
      '<main class="ar-main">' + main + '</main></div>');
  }

  /* ---------------------------------------------------------------- equipment page */
  function equipmentPage(e) {
    var sch = A.school(e.school), items = A.itemsOf(e.school), i = items.indexOf(e);
    var prev = items[i - 1], next = items[i + 1];
    var secs = S.sections(e), c = E.build(e), rec = (AR.acaBuilds && AR.acaBuilds.equipment) ? AR.acaBuilds.equipment[e.id] : null;
    var side = items.map(function (x) {
      return '<a href="agrimaker.html?e=' + esc(x.id) + '"' + (x.id === e.id ? ' class="active"' : '') + '>' + esc(x.title) + '</a>';
    }).join('');
    var head = crumbs([['AgriMaker Academy', 'agrimaker.html'], [sch ? sch.title : e.school, 'agrimaker.html?s=' + (sch ? sch.key : '')], [e.id]]) +
      '<div class="d-flex align-items-center flex-wrap gap-2 mb-1"><span class="icon-tile"><i class="bi ' + esc(sch ? sch.icon : 'bi-cpu') + '"></i></span>' +
      '<span class="text-secondary">Project ' + e.n + ' of ' + A.count() + ' · ' + esc(e.id) + ' · level ' + esc(e.level) + '</span>' +
      '<span class="ms-auto">' + pill(e.status, EQ_STATUS) + '</span></div>' +
      '<h1 class="h2">' + esc(e.title) + '</h1>' +
      '<p class="lead">' + esc(e.purpose) + '</p>' +
      '<div class="row row-cols-2 row-cols-lg-4 g-2 mb-3">' +
      [['bi-cpu', c.board.mega ? 'Mega 2560' : 'Uno', 'board, chosen by rule'],
        ['bi-plug', String(e.ch.length), 'measurement channels'],
        ['bi-file-earmark-code', String(E.files(c).length), 'generated files'],
        ['bi-check2-square', rec && rec.fw.ok ? rec.fw.flashPct + ' %' : '—', rec && rec.fw.ok ? 'of program memory used' : 'no build record']].map(function (s) {
        return '<div class="col"><div class="panel text-center h-100"><i class="bi ' + s[0] + '"></i><div class="fw-semibold">' + esc(s[1]) + '</div><div class="small text-secondary">' + esc(s[2]) + '</div></div></div>';
      }).join('') + '</div>' +
      box('warning', 'Nothing here has been built.', 'The firmware compiles and the Raspberry Pi program parses — section 24 has the record — but no instrument from this page exists, no sensor has been connected, and every accuracy figure is a design target rather than a measurement.');

    $('#content').html('<div class="ar-docs"><aside class="ar-sidebar">' +
      '<a class="small text-decoration-none d-inline-block mb-2" href="agrimaker.html?s=' + esc(sch ? sch.key : '') + '"><i class="bi bi-arrow-left"></i> ' + esc(sch ? sch.title : 'Catalog') + '</a>' +
      '<div class="side-label">' + items.length + ' in this school</div><nav class="lesson-list">' + side + '</nav>' +
      '<div class="side-label mt-3">25 sections</div><nav class="lesson-list">' + secs.map(function (s) {
        return '<a href="#s-' + s.id + '"><i class="bi ' + esc(s.icon) + ' me-1"></i>' + esc(s.id + ' ' + s.title) + '</a>';
      }).join('') + '</nav></aside><main class="ar-main">' + head +
      secs.map(function (s) {
        return '<section id="s-' + s.id + '" class="mb-4"><h2 class="h5 mt-4"><i class="bi ' + esc(s.icon) + ' me-1"></i> SECTION ' + esc(s.id) + ' · ' + esc(s.title) + '</h2>' + s.html + '</section>';
      }).join('') +
      '<div class="d-flex justify-content-between mt-3">' +
      (prev ? '<a class="btn btn-light" href="agrimaker.html?e=' + esc(prev.id) + '"><i class="bi bi-chevron-left"></i> ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="agrimaker.html?e=' + esc(next.id) + '">' + esc(next.title) + ' <i class="bi bi-chevron-right"></i></a>'
        : '<a class="btn btn-primary" href="agrimaker.html?s=' + esc(sch ? sch.key : '') + '">Back to ' + esc(sch ? sch.title : 'the catalog') + ' <i class="bi bi-chevron-right"></i></a>') +
      '</div></main></div>');
  }

  /* ---------------------------------------------------------------- hardware page */
  function hardwarePage() {
    var D = A.had;
    var archTab = '<h2 class="h5">Objectives (ACA-HAD-001 §1)</h2>' + ol(D.objectives.map(esc)) +
      '<h2 class="h5 mt-4">Design principles (§2)</h2><div class="chips">' + D.principles.map(function (p) { return '<span class="chip">' + esc(p.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Subsystems (§3)</h2>' +
      '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + D.subsystems.map(function (s) {
        return '<div class="col"><section class="panel h-100"><h3 class="h6"><i class="bi ' + esc(s[2]) + '"></i> ' + esc(s[1]) + '</h3>' +
          '<div class="small text-secondary mb-1">' + esc(s[0]) + '</div><p class="small mb-0">' + esc(s[3]) + '</p></section></div>';
      }).join('') + '</div>' +
      box('note', 'This edition.', esc(D.staticNote));

    var compTab = '<h2 class="h5">Development workstation (§4)</h2><div class="row row-cols-1 row-cols-lg-2 g-3">' +
      '<div class="col"><section class="panel h-100"><h3 class="h6">Minimum</h3>' + specTable(D.dev.min) + '</section></div>' +
      '<div class="col"><section class="panel h-100"><h3 class="h6">Recommended</h3>' + specTable(D.dev.rec) + '</section></div></div>' +
      '<div class="small fw-semibold mt-2">What it is for</div>' + ul(D.dev.duties.map(esc)) +
      '<h2 class="h5 mt-4">AI workstation (§4)</h2><section class="panel">' + specTable(D.ai.rows) + '<div class="small fw-semibold mt-2">What it is for</div>' + ul(D.ai.duties.map(esc)) +
      '<div class="note small mb-0">' + esc(D.ai.note) + '</div></section>' +
      '<h2 class="h5 mt-4">Local server (§4)</h2><section class="panel">' + specTable(D.server.rows) + '<div class="small fw-semibold mt-2">What it is for</div>' + ul(D.server.duties.map(esc)) + '</section>' +
      '<h2 class="h5 mt-4">Storage (§5)</h2><div class="chips mb-2">' + D.storageClasses.map(function (s) { return '<span class="chip">' + esc(s.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>' +
      '<div class="small fw-semibold">Requirements</div>' + ul(D.storageReq.map(esc));

    var platTab = '<h2 class="h5">Embedded platforms (§7)</h2>' +
      '<div class="row row-cols-1 row-cols-lg-2 g-3">' + D.platforms.map(function (p) {
        return '<div class="col"><section class="panel h-100" id="plat-' + esc(p.id) + '"><h3 class="h6"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.title) + '</h3>' +
          '<div class="chips mb-2">' + p.boards.map(function (b) { return '<span class="chip">' + esc(b) + '</span>'; }).join('') + '</div>' +
          '<div class="small fw-semibold">Used for</div>' + ul(p.apps.map(function (a) { return esc(a.replace(/\.$/, '')); })) +
          '<div class="note small mb-0">' + esc(p.here) + '</div></section></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Sensor families (§9)</h2>' +
      '<div class="row row-cols-1 row-cols-lg-2 g-3">' + D.sensorGroups.map(function (g) {
        var sch = A.school(g[2]);
        return '<div class="col"><section class="panel h-100"><h3 class="h6">' + esc(g[0]) + '</h3>' +
          '<div class="chips mb-2">' + g[1].map(function (x) { return '<span class="chip">' + esc(x.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>' +
          (sch ? '<a class="btn btn-sm btn-light" href="agrimaker.html?s=' + esc(sch.key) + '"><i class="bi ' + esc(sch.icon) + '"></i> ' + esc(sch.title) + ' — ' + A.itemsOf(sch.key).length + ' projects</a>' : '') +
          '</section></div>';
      }).join('') + '</div>' +
      '<h2 class="h5 mt-4">Hardware development levels (§16)</h2>' +
      '<div class="row row-cols-1 row-cols-lg-3 g-3">' + A.hwLevels.map(function (l) {
        return '<div class="col"><section class="panel h-100"><h3 class="h6">' + esc(l[0]) + '</h3><div class="chips mb-0">' +
          l[1].map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></section></div>';
      }).join('') + '</div>' +
      box('note', 'Where the catalog levels meet these.', 'The catalog’s B1 to B4 development levels and the hardware levels above are two views of the same thing: B1 and B2 records are built at hardware level 1 or 2, B3 at level 2 or 3, and B4 needs a workshop. Every equipment page states its catalog level in the header.');

    var labTab = '<h2 class="h5">Laboratories (§6, §8, §10 to §13)</h2>' +
      '<p>Seven laboratories. None of them is needed to read this site; they are what a school would need to build the equipment in the catalog.</p>' +
      '<div class="row row-cols-1 row-cols-lg-2 g-3">' + D.labs.map(function (l) {
        return '<div class="col"><section class="panel h-100" id="lab-' + esc(l.id) + '"><div class="d-flex justify-content-between gap-2">' +
          '<h3 class="h6 mb-2"><i class="bi ' + esc(l.icon) + '"></i> ' + esc(l.title) + '</h3><span class="small text-secondary">' + esc(l.id) + ' ' + esc(l.srs) + '</span></div>' +
          '<div class="small fw-semibold">Required</div><ul class="tight small">' + l.req.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
          (l.rec && l.rec.length ? '<div class="small fw-semibold">Recommended</div><ul class="tight small">' + l.rec.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') +
          (l.warn ? '<div class="warning small mb-2">' + esc(l.warn) + '</div>' : '') +
          '<div class="chips">' + (l.schools || []).map(function (k) {
            var s = A.school(k);
            return s ? '<a class="chip" href="agrimaker.html?s=' + esc(k) + '"><i class="bi ' + esc(s.icon) + '"></i> ' + esc(s.title) + '</a>' : '';
          }).join('') + '</div></section></div>';
      }).join('') + '</div>';

    var gwTab = '<h2 class="h5">Hardware gateway (§13)</h2>' +
      '<p>The piece of software that sits between the instruments and everything else. This edition has no gateway: each instrument’s own Raspberry Pi service does the same ten jobs for one device.</p>' +
      '<div class="row g-3"><div class="col-lg-6"><section class="panel h-100"><h3 class="h6">What it must do</h3>' + ol(D.gateway.duties.map(function (d) { return esc(d.replace(/\.$/, '')); })) + '</section></div>' +
      '<div class="col-lg-6"><section class="panel h-100"><h3 class="h6">Interfaces it must support</h3><div class="chips">' + D.gateway.interfaces.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('') + '</div>' +
      '<h3 class="h6 mt-3">What it records per device</h3><div class="chips">' + D.gateway.deviceFields.map(function (f) { return '<span class="chip">' + esc(f) + '</span>'; }).join('') + '</div></section></div></div>' +
      box('info', 'Why it matters here.', esc(D.gateway.note)) +
      '<h2 class="h5 mt-4">Power architecture (§14)</h2>' +
      '<div class="row g-3"><div class="col-lg-6"><section class="panel h-100"><h3 class="h6">Sources</h3><div class="chips">' + D.power.sources.map(function (s) { return '<span class="chip">' + esc(s.replace(/\.$/, '')) + '</span>'; }).join('') + '</div></section></div>' +
      '<div class="col-lg-6"><section class="panel h-100"><h3 class="h6">Requirements</h3>' + ul(D.power.req.map(function (r) { return esc(r.replace(/\.$/, '')); })) + '</section></div></div>' +
      '<div class="small fw-semibold mt-2">What the power documentation must contain</div>' + ul(D.power.doc.map(esc)) +
      '<div class="chips mt-2">' + calcChip('hw-ups') + '</div>';

    var safeTab = '<h2 class="h5">Hardware safety requirements (§15)</h2><div class="warning"><ol class="tight mb-0">' + D.safety.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
      box('note', 'What these rules changed on this site.', esc(D.safetyNote)) +
      '<h2 class="h5 mt-4">Environmental requirements</h2><div class="chips mb-2">' + D.environment.map(function (e) { return '<span class="chip">' + esc(e.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>' +
      box('info', 'Enclosure protection.', esc(D.environmentNote));

    var acceptTab2 = '<h2 class="h5">Hardware acceptance tests (§17)</h2>' +
      table(['Test', 'Name', 'How to run it'], D.accept.map(function (a) { return [esc(a[0]), esc(a[1]), '<span class="small">' + esc(a[2]) + '</span>']; })) +
      box('warning', 'Not run.', 'These are the tests a built instrument must pass. None has been run on this site, because nothing has been built. When you build one, run them in order: the power test first, because every other result is meaningless on a sagging supply.') +
      '<h2 class="h5 mt-4">Deliverables (§18)</h2>' + ul(D.deliverables.map(esc));

    $('#content').html(
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">AgriMaker hardware and laboratories</h1>' +
      '<p class="lead mb-0">What the academy runs on, what the embedded platforms are for, and what each laboratory needs to build the equipment in the catalog.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-light" href="agrimaker.html"><i class="bi bi-arrow-left"></i> AgriMaker Academy</a>' +
      '<a class="btn btn-light" href="agrimaker-interfaces.html"><i class="bi bi-ethernet"></i> Interfaces</a></div></div>' +
      '<div class="info small"><strong>About this section.</strong> It teaches the content of <em>' + esc(A.source.had) + '</em>. Objectives, principles, subsystem names, specifications, laboratory equipment lists, safety requirements and acceptance tests keep the document’s wording; the notes on what this edition actually needs are written for this site.</div>' +
      tabs([['arch', 'Architecture', 'bi-diagram-3'], ['comp', 'Computing and storage', 'bi-pc-display'], ['plat', 'Platforms and sensors', 'bi-cpu'],
        ['labs', 'Laboratories', 'bi-eyedropper'], ['gw', 'Gateway and power', 'bi-hdd-network'], ['safety', 'Safety', 'bi-shield-check'], ['accept', 'Acceptance', 'bi-clipboard-check']]) +
      '<div class="tab-content">' + pane('arch', archTab, true) + pane('comp', compTab) + pane('plat', platTab) +
      pane('labs', labTab) + pane('gw', gwTab) + pane('safety', safeTab) + pane('accept', acceptTab2) + '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- interfaces page */
  function interfacesPage() {
    var I = A.icd;
    var overTab = '<h2 class="h5">Interface categories (ACA-ICD-001 §1)</h2><div class="chips mb-3">' + I.categories.map(function (c) { return '<span class="chip">' + esc(c.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>' +
      '<h2 class="h5">The chain a measurement travels (§2)</h2>' +
      '<div class="ar-chain mb-3">' + I.chain.map(function (step, i) {
        return '<div class="ar-chain-step"><span class="ar-chain-n">' + (i + 1) + '</span><span class="ar-chain-t">' + esc(step) + '</span></div>' +
          (i < I.chain.length - 1 ? '<div class="ar-chain-arrow"><i class="bi bi-arrow-down"></i></div>' : '');
      }).join('') + '</div>' +
      box('info', 'Why the order matters.', 'Each arrow is a place a reading can be lost, delayed or silently changed. An interface document exists so that when a number looks wrong, you can say which arrow to check first.') +
      '<h2 class="h5 mt-4">Interface versioning (§17)</h2>' + ul(I.versioning.map(esc)) +
      '<h2 class="h5 mt-4">File formats (§15)</h2>' + table(['Kind', 'Formats'], I.files.map(function (f) { return [esc(f[0]), esc(f[1])]; })) +
      ul(I.fileRules.map(esc)) +
      '<h2 class="h5 mt-4">Database requirements (§16)</h2>' + ul(I.dbReq.map(esc)) +
      box('note', 'In this edition.', 'The Raspberry Pi service on every equipment page uses parameterised SQL statements for exactly the reason §16 asks for them: a sensor label that contains a quote mark must never be able to change the shape of a query.');

    var elecTab = '<h2 class="h5">Electrical interfaces (§3)</h2>' +
      '<p>Five buses, and what each one needs configured before it works. The "why" column is why the configuration line is there.</p>' +
      I.electrical.map(function (x) {
        return '<section class="panel mb-3" id="if-' + esc(x.id) + '"><div class="d-flex justify-content-between gap-2"><h3 class="h6"><i class="bi ' + esc(x.icon) + '"></i> ' + esc(x.title) + '</h3>' +
          '<span class="small text-secondary">' + esc(x.srs) + '</span></div>' +
          '<div class="small fw-semibold">Used for</div><div class="chips mb-2">' + x.uses.map(function (u) { return '<span class="chip">' + esc(u.replace(/\.$/, '')) + '</span>'; }).join('') + '</div>' +
          '<div class="small fw-semibold">Required configuration</div>' + ul(x.cfg.map(esc)) +
          (x.why ? '<div class="note small mb-0">' + esc(x.why) + '</div>' : '') + '</section>';
      }).join('') +
      '<h2 class="h5 mt-4">Modbus RTU (§4)</h2><section class="panel">' +
      '<div class="small fw-semibold">What a register map must state</div>' + ul(I.modbusRtu.fields.map(esc)) +
      '<div class="warning small mb-2">' + esc(I.modbusRtu.note) + '</div>' +
      '<div class="small fw-semibold">In the generated firmware</div><p class="small mb-0">' + esc(I.modbusRtu.fw) + '</p></section>' +
      '<h2 class="h5 mt-4">Modbus TCP (§4)</h2>' + ul(I.modbusTcp.map(esc)) +
      '<h2 class="h5 mt-4">USB (§5)</h2>' + ul(I.usb.map(esc)) +
      '<h3 class="h6 mt-3">Device frame</h3>' +
      '<div class="code-box"><div class="code-head"><span><strong>Frame</strong> · ACA-ICD-001 §5</span></div><pre><code>' + esc(I.frame.spec) + '</code></pre></div>' +
      ul(I.frame.fields.map(esc)) + box('note', 'The field people leave out.', esc(I.frame.note));

    var measTab = '<h2 class="h5">The standard measurement object (§6)</h2>' +
      '<p>Eleven mandatory fields. This is the one part of the interface document that the generated Raspberry Pi service implements in full, because it is the part that decides whether a stored number can still be interpreted next year.</p>' +
      codeBox('measurement.json', 'JSON', I.measurement.example, 'ACA-ICD-001 §6') +
      ul(I.measurement.fields.map(esc)) +
      '<h3 class="h6 mt-3">Quality statuses</h3><div class="chips mb-2">' + I.measurement.quality.map(function (q) { return '<span class="chip">' + esc(q) + '</span>'; }).join('') + '</div>' +
      '<h3 class="h6">Measurement sources</h3><div class="chips mb-2">' + I.measurement.sources.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>' +
      box('warning', 'Why both values are kept.', esc(I.measurement.note)) +
      box('info', 'In this edition.', esc(I.measurement.here)) +
      '<h2 class="h5 mt-4">Calibration interface (§14)</h2>' + ul(I.calIn.map(esc)) +
      box('note', 'The rule that makes a calibration a record.', esc(I.calNote));

    var apiTab = '<h2 class="h5">Hardware gateway API (§7)</h2>' + ul(I.gatewayApi.map(esc)) +
      I.gatewayExamples.map(function (x) { return codeBox(x[0].toLowerCase().replace(/\s+/g, '-') + '.json', 'JSON', x[1], 'ACA-ICD-001 §7'); }).join('') +
      '<h2 class="h5 mt-4">REST API (§8)</h2>' +
      '<p>Base: <code>' + esc(I.restBase) + '</code> — a local address, on the machine itself. Eighteen groups:</p>' +
      '<div class="chips mb-3">' + I.restGroups.map(function (g) { return '<span class="chip"><code>' + esc(g) + '</code></span>'; }).join('') + '</div>' +
      '<h2 class="h5">WebSocket channels (§9)</h2>' +
      '<div class="chips mb-2">' + I.wsChannels.map(function (c) { return '<span class="chip"><code>' + esc(c) + '</code></span>'; }).join('') + '</div>' +
      codeBox('event.json', 'JSON', I.wsExample, 'ACA-ICD-001 §9') + ul(I.wsReq.map(esc)) +
      '<h2 class="h5 mt-4">MQTT (§4)</h2>' +
      '<div class="chips mb-2">' + I.mqtt.topics.map(function (t) { return '<span class="chip"><code>' + esc(t) + '</code></span>'; }).join('') + '</div>' +
      codeBox('telemetry.json', 'JSON', I.mqtt.example, 'ACA-ICD-001 §4') +
      box('note', 'Optional here.', esc(I.mqtt.note)) +
      box('warning', 'None of this runs in this edition.', 'The REST API, the WebSocket channels and the gateway belong to the server edition of AgriMaker. They are documented here so you could build against them, and so the local Raspberry Pi service on each equipment page can be recognised as the small, offline version of the same contract.');

    var aiSimTab = '<h2 class="h5">AI service contract (§10)</h2>' + codeBox('ai-request.json', 'JSON', I.aiExample, 'ACA-ICD-001 §10') +
      '<div class="small fw-semibold">An answer must separate</div>' + ul(I.aiDistinguish.map(esc)) +
      box('info', 'Why that matters.', esc(I.aiNote)) +
      '<h2 class="h5 mt-4">Simulator interface (§11 to §13)</h2>' +
      '<div class="row g-3"><div class="col-lg-6"><section class="panel h-100"><h3 class="h6">Inputs</h3>' + ul(I.simIn.map(esc)) + '</section></div>' +
      '<div class="col-lg-6"><section class="panel h-100"><h3 class="h6">Outputs</h3>' + ul(I.simOut.map(esc)) + '</section></div></div>' +
      box('note', 'In this edition.', 'Every equipment page carries an ngspice netlist and a Proteus procedure, and the firmware has a simulation build. Simulated readings are marked SIMULATED in the quality status, which is the output field §12 asks for and the one that keeps a simulation out of a measurement record.');

    var testTab = '<h2 class="h5">Interface tests (§18)</h2>' +
      table(['Test', 'Name', 'How to run it'], I.tests.map(function (t) { return [esc(t[0]), esc(t[1]), '<span class="small">' + esc(t[2]) + '</span>']; })) +
      box('warning', 'Not run.', 'Fifteen tests, none of them performed: they need the hardware and the server edition. Four of them can be run against any instrument built from an equipment page — the USB connection test, the serial frame test, the measurement object test and the loss-of-device test — and section 10 of each equipment tutorial says how.') +
      '<h2 class="h5 mt-4">Acceptance criteria (§19)</h2>' + ul(I.accept.map(esc)) +
      '<h2 class="h5 mt-4">Deliverables (§20)</h2>' + ul(I.deliverables.map(esc)) +
      quiz([
        { q: 'A stored reading has a processed value, a unit and a timestamp, but no calibration version. What is wrong with it?', o: ['Nothing, those three are enough', 'Nobody can tell what curve produced the number, so it cannot be reinterpreted or corrected later', 'It will not display', 'The unit is redundant'], a: 1, why: 'ACA-ICD-001 §6 makes the calibration version mandatory for exactly this reason: a processed value without it is a number of unknown provenance.' },
        { q: 'A Modbus register reads 2345. Without the register map, what do you know?', o: ['The value is 2345 in engineering units', 'Nothing useful: it could be 23.45, 234.5, 2345, or half of a 32-bit float', 'It is a 16-bit signed integer', 'It is an error code'], a: 1, why: 'Scaling factor and byte order are part of the interface, not an optional extra.' },
        { q: 'Why does the serial frame in §5 carry a sequence number?', o: ['To order the fields', 'So a lost sample can be told apart from a sample that was never taken', 'For the checksum', 'To identify the device'], a: 1, why: 'Without it, a gap in the data is indistinguishable from a device that was idle — and the two call for completely different repairs.' }
      ]);

    $('#content').html(
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-2"><div><h1 class="mb-1">AgriMaker interfaces</h1>' +
      '<p class="lead mb-0">How a reading gets from a sensor to a stored record, and what every interface in the chain must state before anyone can trust the number at the end of it.</p></div>' +
      '<div class="d-flex gap-2"><a class="btn btn-light" href="agrimaker.html"><i class="bi bi-arrow-left"></i> AgriMaker Academy</a>' +
      '<a class="btn btn-light" href="agrimaker-hardware.html"><i class="bi bi-hdd-stack"></i> Hardware</a></div></div>' +
      '<div class="info small"><strong>About this section.</strong> It teaches the content of <em>' + esc(A.source.icd) + '</em>. Interface names, required configuration, topic trees, object fields, endpoint groups and test names keep the document’s wording; the explanations of why each requirement is there, and the notes on what this offline edition implements, are written for this site.</div>' +
      tabs([['over', 'Overview', 'bi-diagram-2'], ['elec', 'Electrical buses', 'bi-plug'], ['meas', 'Measurement object', 'bi-database-check'],
        ['api', 'APIs and messaging', 'bi-hdd-network'], ['aisim', 'AI and simulation', 'bi-cpu'], ['tests', 'Tests and acceptance', 'bi-clipboard-check']]) +
      '<div class="tab-content">' + pane('over', overTab, true) + pane('elec', elecTab) + pane('meas', measTab) +
      pane('api', apiTab) + pane('aisim', aiSimTab) + pane('tests', testTab) + '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'agrimaker') {
      var e = AR.param('e') && A.item(AR.param('e')), s = AR.param('s') && A.school(AR.param('s'));
      if (e) { equipmentPage(e); scrollToHash(); }
      else if (s) { schoolPage(s); scrollToHash(); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'agrimaker-hardware') { $('#content').addClass('container ar-page'); hardwarePage(); }
    if (page === 'agrimaker-interfaces') { $('#content').addClass('container ar-page'); interfacesPage(); }
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
})(jQuery);
