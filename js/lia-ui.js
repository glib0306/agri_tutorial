/* AgroRobot Academy — Livestock IIMS Academy pages.

   Four pages:
     livestock.html           overview, curriculum, modules, trace, references
     livestock-lesson.html    ?id=LIA-C01-01 — one lesson under the eighteen-section standard
     livestock-projects.html  index and ?id=LIA-P1, with the generated engineering files
     livestock-spec.html      LIA-SRS-001 clause by clause, with what this edition did at each

   Content comes from js/data-lia-srs.js, js/data-lia.js, js/data-lia-projects.js and
   js/data-lia-lessons.js; the lesson rendering from js/lia-lessons.js; the generated files from
   js/lia-engineering.js; and the verification record from js/data-lia-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, G = AR && AR.lia, esc = AR && AR.esc;
  if (!G || !AR.liaLesson) return;
  var L = AR.liaLesson, H = L.h, E = AR.liaEng, B = AR.liaBuild;
  var ul = H.ul, ol = H.ol, box = H.box, chips = H.chips;

  /* The lesson renderer's table escapes every cell, which is right inside a lesson where every
     cell is prose. These pages need links, pills and <code> in cells, so this one takes a cell
     either as a string — escaped, same as before — or as raw(html), which is not. Nothing is
     emitted unescaped unless the call site said so. */
  function raw(html) { return { h: html }; }
  function cell(c) {
    return '<td>' + (c && typeof c === 'object' && typeof c.h === 'string' ? c.h : esc(c)) + '</td>';
  }
  function table(head, rows) {
    if (!rows || !rows.length) return '';
    return '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr>' +
      head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(cell).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function none(text) { return '<p class="text-muted mb-0"><em>' + esc(text) + '</em></p>'; }
  function code(s) { return raw('<code>' + esc(s) + '</code>'); }

  var STATUS = {
    done: ['Done in this edition', 'ok'], partial: ['Partly done', 'warn'],
    todo: ['Not done here', 'muted'], server: ['Needs a server', 'info'],
    na: ['Could not be done here', 'muted'], met: ['Met', 'ok'],
    unmet: ['Not met', 'muted'], 'not met': ['Not met', 'muted'],
    ran: ['Ran', 'ok'], notrun: ['Could not run here', 'muted'],
    compiled: ['Compiled', 'ok'], syntax: ['Syntax checked', 'warn'],
    none: ['Never run', 'muted']
  };

  function crumbs(items) {
    return '<nav aria-label="breadcrumb"><ol class="breadcrumb">' + items.map(function (it, i) {
      return i === items.length - 1
        ? '<li class="breadcrumb-item active">' + esc(it[0]) + '</li>'
        : '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>';
    }).join('') + '</ol></nav>';
  }
  function pill(st) {
    var s = STATUS[st] || [st, 'muted'];
    return '<span class="st-pill st-' + s[1] + '">' + esc(s[0]) + '</span>';
  }
  function tabs(list) {
    return '<ul class="nav nav-pills gap-1 my-3 samea-tabs" role="tablist">' + list.map(function (t, i) {
      return '<li class="nav-item" role="presentation"><button class="nav-link' + (i ? '' : ' active') +
        '" data-bs-toggle="pill" data-bs-target="#t-' + t[0] + '" type="button" role="tab" ' +
        'aria-controls="t-' + t[0] + '"><i class="bi ' + t[2] + '"></i> ' + esc(t[1]) + '</button></li>';
    }).join('') + '</ul>';
  }
  function pane(id, html, first) {
    return '<div class="tab-pane fade' + (first ? ' show active' : '') + '" id="t-' + id +
      '" role="tabpanel">' + html + '</div>';
  }
  function codeBox(title, lang, src, meta) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' +
      esc(lang) + (meta ? ' · <span class="text-secondary">' + esc(meta) + '</span>' : '') +
      '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy>' +
      '<i class="bi bi-clipboard"></i> Copy</button>' + AR.downloadBtnHtml(title) +
      '</span></div><pre><code>' + esc(src) + '</code></pre></div>';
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
    if (p) {
      var b = document.querySelector('[data-bs-target="#' + p.id + '"]');
      if (b) window.bootstrap.Tab.getOrCreateInstance(b).show();
    }
    if (p !== el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 200);
  }
  function openTabParam() {
    var t = AR.param('t'); if (!t) return;
    var b = document.querySelector('[data-bs-target="#t-' + t + '"]');
    if (b) window.bootstrap.Tab.getOrCreateInstance(b).show();
  }
  function liaCalcs() {
    if (!AR.calc || !AR.calc.list) return [];
    return AR.calc.list.filter(function (c) { return c.id.indexOf('lia-') === 0; });
  }
  function calcCount() { return liaCalcs().length; }
  function calcCaseCount() {
    return liaCalcs().reduce(function (a, c) { return a + ((c.cases || []).length); }, 0);
  }

  /* The one notice that belongs on every page of this academy: what the document supplied, what
     the site wrote, and what nobody measured. */
  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches ' +
    esc(G.doc.id) + ' v' + esc(G.doc.version) + ', <em>' + esc(G.doc.title) + '</em>, supplied ' +
    esc(G.doc.supplied) + ' as a ' + esc(G.doc.status.toLowerCase()) + '. ' +
    'The document states its lesson structure twice and the two statements differ: §2.1 C gives ' +
    'fourteen items and §10.1 gives thirteen, each containing items the other omits. Every lesson ' +
    'here is rendered under the <strong>union of both — eighteen sections</strong> — each labelled with ' +
    'the clause it answers, rather than satisfying one list and quietly dropping the other. ' +
    'The document supplies ' + G.topicTotal() + ' topic titles and no lesson text, so every ' +
    'explanation, figure, formula, worked example, exercise and question here was written for this ' +
    'site. <strong>Nothing here has been measured on an animal:</strong> no herd, flock or shed has ' +
    'been instrumented, no weight has been taken, and no yield, fertility, mortality or accuracy ' +
    'figure anywhere on this site is a measurement.</div>';

  var LEGACY = box('warning', 'The stack this specification mandates is past end of life',
    '<p class="mb-2">§3 of the document pins Node.js 12, MySQL 5.6.3-M6 and Python 3.7, and asks the ' +
    'course to teach them. The vendors’ own published support dates say this:</p>' +
    table(['Component', 'Support ended', 'What it means', 'Source'], G.legacy) +
    '<p class="mb-0 small">' + esc(G.legacyNote) + '</p>');

  /* ---------------------------------------------------------------- overview page */
  function hero() {
    return '<div class="hero"><div class="container-fluid px-0">' +
      '<p class="eyebrow mb-1">' + esc(G.doc.id) + ' v' + esc(G.doc.version) + '</p>' +
      '<h1 class="mb-2">Livestock IIMS Academy</h1>' +
      '<p class="lead mb-3">' + esc(G.vision) + '</p>' +
      chips([
        '<span class="chip"><i class="bi bi-diagram-3"></i> ' + G.moduleCount() + ' modules in ' + G.parts.length + ' parts</span>',
        '<span class="chip"><i class="bi bi-journals"></i> ' + G.courses.length + ' courses</span>',
        '<span class="chip"><i class="bi bi-file-text"></i> ' + G.lessonCount() + ' lessons</span>',
        '<span class="chip"><i class="bi bi-list-check"></i> ' + G.topicTotal() + ' topic titles</span>',
        '<span class="chip"><i class="bi bi-cpu"></i> ' + G.projectCount() + ' engineering projects</span>',
        '<span class="chip"><i class="bi bi-calculator"></i> ' + calcCount() + ' calculators</span>',
        '<span class="chip"><i class="bi bi-patch-question"></i> ' + G.quizCount() + ' quiz questions</span>',
        '<span class="chip"><i class="bi bi-journal-text"></i> ' + G.refCount() + ' checked references</span>'
      ]) + '</div></div>';
  }

  function overviewTab() {
    return hero() + NOTICE + LEGACY +
      '<h2 id="who">Who it is for</h2>' + ul(G.audience) +
      '<h2 id="objectives">What a learner should be able to do at the end</h2>' + ul(G.objectives) +
      '<h2 id="scope">The environments it has to serve</h2>' +
      ul(G.scope) + '<p class="small">' + esc(G.scopeNote) + '</p>' +
      '<h2 id="parts">The six parts</h2>' +
      table(['Part', 'Title', 'Modules', 'Topic titles'], G.parts.map(function (pt) {
        return [pt.n, pt.title, String(pt.modules.length),
          String(pt.modules.reduce(function (a, m) { return a + m[2]; }, 0))];
      })) +
      '<h2 id="standard">' + esc(G.standard.title) + '</h2>' +
      '<p>' + esc(G.standard.note) + '</p>' + ul(G.standard.counts) +
      '<h2 id="structure">The eighteen-section lesson standard</h2>' +
      '<p>' + esc(G.structureNote) + '</p>' +
      table(['#', 'Section', 'Clause it answers', 'What it carries'],
        G.structure.map(function (r, i) { return [String(i + 1), r[1], r[2], r[3]]; })) +
      '<h2 id="capstone">The capstone</h2>' +
      '<p><strong>' + esc(G.capstone.name) + '.</strong> ' + esc(G.capstone.objective) + '</p>' +
      '<p>' + G.capstone.modules.length + ' modules and ' + G.capstone.deliverables.length +
      ' deliverables, all of them the learner’s work:</p>' +
      '<div class="row g-3"><div class="col-md-6"><h3 class="h6">Modules</h3>' + ul(G.capstone.modules) +
      '</div><div class="col-md-6"><h3 class="h6">Deliverables</h3>' + ul(G.capstone.deliverables) +
      '</div></div>' +
      box('note', 'What the academy deliberately does not do for you',
        '<p class="mb-0">' + esc(G.capstoneNote) + '</p>');
  }

  function curriculumTab() {
    var out = ['<h2>The nine courses</h2>',
      '<p>Thirty modules in six parts, divided into nine courses and ' + G.lessonCount() +
      ' lessons. Every one of the ' + G.topicTotal() + ' topic titles the specification lists is ' +
      'named inside the lesson that covers it; those titles are the document’s own, reproduced ' +
      'exactly. The count beside each lesson is how many of the eighteen sections carry real ' +
      'material rather than a note saying that clause has nothing for this lesson.</p>'];
    G.courses.forEach(function (c) {
      out.push('<h3 id="' + esc(c.slug) + '"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h3>');
      out.push('<p class="small text-muted mb-2">' + esc(c.code) + ' · ' + esc(c.part) + ' · ' +
        esc(c.modules) + ' · ' + esc(c.level) + '</p>');
      out.push('<p>' + esc(c.about) + '</p>');
      out.push('<ol class="lesson-list">' + c.lessons.map(function (l) {
        return '<li><a href="livestock-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>' +
          '<span class="side-label">' + esc(l.mod) + ' · ' + l.topics.length + ' topic titles · ' +
          L.filled(l) + ' of 18 sections</span></li>';
      }).join('') + '</ol>');
    });
    return out.join('');
  }

  function modulesTab() {
    return '<h2>The thirty modules</h2>' +
      '<p>As the specification numbers them, with the practical project it names for each and the ' +
      'lesson that covers it.</p>' +
      table(['Module', 'Title', 'Topics', 'Covered by', 'The project the document names'],
        G.moduleRows().map(function (m) {
          return [m.no, m.title, String(m.topics),
            raw(G.lessonsForModule(m.no).map(function (l) {
              return '<a href="livestock-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>';
            }).join('<br>') || '—'),
            m.project || '—'];
        })) +
      '<h2 id="fr">The twenty functional requirements</h2>' +
      table(['Id', 'Requirement', 'Priority'], G.fr) +
      '<h2 id="nfr">Non-functional requirements</h2>' +
      G.nfr.map(function (grp) { return '<h3>' + esc(grp[0]) + '</h3>' + ul(grp[1]); }).join('') +
      '<h2 id="entities">The ' + G.entities.length + ' course-platform entities</h2>' +
      '<p>' + esc(G.entitiesNote) + '</p>' +
      '<div class="chips">' + G.entities.map(function (e) {
        return '<span class="chip"><code>' + esc(e) + '</code></span>';
      }).join('') + '</div>';
  }

  function traceTab() {
    return '<h2>Clause by clause, what was done</h2>' +
      '<p>' + G.trace.length + ' rows, one per clause of the specification that asks for something. ' +
      'The status is the honest one and the last column says what was actually built. Nothing is ' +
      'marked done because it was attempted.</p>' +
      table(['Status', 'Rows'], ['done', 'partial', 'server', 'todo'].map(function (s) {
        return [raw(pill(s)), String(G.traceCount(s))];
      })) +
      table(['Clause', 'What it requires', 'Status', 'What this edition did'],
        G.trace.map(function (r) { return [r[0], r[1], raw(pill(r[2])), r[3]]; })) +
      '<h2 id="acceptance">The ' + G.acceptance.length + ' acceptance criteria</h2>' +
      '<p>' + esc(G.acceptanceNote) + '</p>' +
      table(['Criterion', 'Status', 'Note'],
        G.acceptance.map(function (r) { return [r[0], raw(pill(r[1])), r[2]]; }));
  }

  function refsTab() {
    return '<h2>References</h2>' +
      '<p>' + esc(G.refNote) + '</p>' +
      '<ol class="tight">' + G.refIds().map(function (id) { return H.refItem(id); }).join('') + '</ol>';
  }

  function calcTab() {
    var list = liaCalcs();
    return '<h2>The ' + list.length + ' livestock calculators</h2>' +
      '<p>Each one is referenced by a lesson or a build, and each carries its own assumptions and ' +
      'reference cases. The ' + calcCaseCount() + ' reference cases were computed independently in ' +
      'Python from published formulae and are re-checked by the site’s own test page, so a ' +
      'calculator that silently changes behaviour fails a test rather than quietly giving a new ' +
      'answer.</p>' +
      box('warning', 'A calculator is arithmetic, not advice',
        'Every figure these produce is arithmetic on numbers you type. None of them has been ' +
        'validated against a herd, and none of them replaces a veterinarian, a nutritionist or a ' +
        'breeding adviser. Where a formula has more than one published convention — animal units ' +
        'is the clearest case — the calculator says which convention it uses and what the other ' +
        'one would give.') +
      table(['Calculator', 'What it computes', 'Reference cases'], list.map(function (c) {
        return [raw('<a href="tools.html#calc-' + esc(c.id) + '">' + esc(c.title) + '</a>'),
          (c.assumptions && c.assumptions[0]) || '', String((c.cases || []).length)];
      }));
  }

  function overview() {
    $('#content').html(
      crumbs([['Home', 'index.html'], ['Livestock IIMS Academy', '']]) +
      tabs([['overview', 'Overview', 'bi-info-circle'],
        ['curriculum', 'Curriculum', 'bi-journals'],
        ['modules', 'Modules and requirements', 'bi-list-check'],
        ['calc', 'Calculators', 'bi-calculator'],
        ['trace', 'What was done', 'bi-clipboard-check'],
        ['refs', 'References', 'bi-journal-text']]) +
      '<div class="tab-content">' +
      pane('overview', overviewTab(), true) +
      pane('curriculum', curriculumTab()) +
      pane('modules', modulesTab()) +
      pane('calc', calcTab()) +
      pane('trace', traceTab()) +
      pane('refs', refsTab()) +
      '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- course page */
  function coursePage(c) {
    var side = '<div class="side-label">The nine courses</div><ol class="lesson-list">' +
      G.courses.map(function (o) {
        return '<li><a href="livestock.html?c=' + esc(o.slug) + '"' +
          (o.slug === c.slug ? ' class="fw-semibold"' : '') + '>' + esc(o.title) + '</a>' +
          '<span class="side-label">' + esc(o.code) + ' · ' + o.lessons.length + ' lessons</span></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Livestock IIMS Academy', 'livestock.html'], [c.title, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(c.code) + '</code> · ' + esc(c.part) +
      ' · ' + esc(c.modules) + ' · ' + esc(c.level) + ' · ' + c.lessons.length + ' lessons</p>' +
      '<p class="lead">' + esc(c.about) + '</p>' +
      (c.arch ? box('note', 'Where this course sits in the system', '<p class="mb-0">' + esc(c.arch) + '</p>') : '') +
      '<h2>Lessons</h2>' +
      '<ol class="lesson-list">' + c.lessons.map(function (l) {
        return '<li><a href="livestock-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>' +
          '<span class="side-label">' + esc(l.mod) + ' · ' + l.topics.length + ' topic titles · ' +
          (l.q ? l.q.length : 0) + ' quiz questions · ' + L.filled(l) + ' of 18 sections</span></li>';
      }).join('') + '</ol>' +
      '<h2>The topic titles this course covers</h2>' +
      '<p>The document’s own titles, reproduced exactly, grouped by the lesson that covers them.</p>' +
      c.lessons.map(function (l) {
        return '<h3 class="h6 mt-3">' + esc(l.t) + ' <span class="text-secondary fw-normal small">' +
          esc(l.mod) + '</span></h3>' + ul(l.topics);
      }).join('');
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- lesson page */
  function lessonPage(m) {
    var c = G.course(m.course), S = L.sections(m), idx = c.lessons.indexOf(m);
    var nb = G.neighbours(m.id);
    var side = '<div class="side-label">On this page · ' + L.filled(m) + ' of 18 filled</div>' +
      '<ol class="lesson-list">' + S.map(function (s) {
        return '<li><a href="#' + s.id + '">' + esc(s.title) + '</a>' +
          '<span class="side-label">' + esc(s.clause) + '</span></li>';
      }).join('') + '</ol>' +
      '<div class="side-label mt-3">In this course</div><ol class="lesson-list">' +
      c.lessons.map(function (o) {
        return '<li><a href="livestock-lesson.html?id=' + esc(o.id) + '"' +
          (o.id === m.id ? ' class="fw-semibold"' : '') + '>' + esc(o.t) + '</a></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Livestock IIMS Academy', 'livestock.html'],
      [c.title, 'livestock.html?c=' + c.slug], [m.t, '']]) +
      '<h1 class="mb-1">' + esc(m.t) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(m.id) + '</code> · ' + esc(c.title) +
      ' · lesson ' + (idx + 1) + ' of ' + c.lessons.length + ' · ' + esc(m.mod) + ' · ' +
      esc(c.level) + ' · ' + m.topics.length + ' topic titles</p>' +
      S.map(function (s) {
        return '<section class="panel mb-3" id="' + s.id + '">' +
          '<div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">' +
          '<h2 class="h5 mb-0">' + s.n + '. ' + esc(s.title) + '</h2>' +
          '<span class="side-label">' + esc(s.clause) + '</span></div>' + s.html + '</section>';
      }).join('') +
      '<nav class="d-flex justify-content-between gap-2 my-3">' +
      (nb.prev ? '<a class="btn btn-light" href="livestock-lesson.html?id=' + esc(nb.prev.id) +
        '"><i class="bi bi-arrow-left"></i> ' + esc(nb.prev.t) + '</a>' : '<span></span>') +
      (nb.next ? '<a class="btn btn-light ms-auto" href="livestock-lesson.html?id=' + esc(nb.next.id) +
        '">' + esc(nb.next.t) + ' <i class="bi bi-arrow-right"></i></a>' : '') +
      '</nav>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- project pages */
  function projectIndex() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Livestock IIMS Academy', 'livestock.html'], ['Builds', '']]) +
      '<h1 class="mb-1">Seven builds</h1>' +
      '<p class="lead">One for each place the reference holding has to be identified, weighed, ' +
      'measured or recorded. Every artefact on these pages — the enclosure macro, the netlist, the ' +
      'simulation deck, the control core, the firmware, the recording service, the bill of ' +
      'materials — is generated from that build’s own channel list, so none of them can contradict ' +
      'another.</p>' +
      box('warning', 'Teaching designs, not construction drawings',
        'Nothing here has been built, wired, powered or installed on a farm, and no animal has been ' +
        'near any of it. No file has been checked by an electrician, a structural engineer or a ' +
        'safety assessor. Each build page states, artefact by artefact, which tool has and has not ' +
        'read it.') +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr>' +
      '<th>Build</th><th>Role</th><th>Type</th><th>Level</th><th>Time</th>' +
      '<th class="text-center">In</th><th class="text-center">Out</th>' +
      '<th class="text-center">Steps</th><th class="text-center">Tests</th>' +
      '<th class="text-center">Files</th></tr></thead><tbody>' +
      G.projects.map(function (p) {
        var r = B.run(p.id);
        return '<tr><td class="fw-semibold"><a href="livestock-projects.html?id=' + esc(p.slug) +
          '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' +
          '<div class="small text-secondary"><code>' + esc(p.id) + '</code></div></td>' +
          '<td class="small">' + esc(p.cap) + '</td><td class="small">' + esc(p.kind) + '</td>' +
          '<td class="small">' + esc(p.level) + '</td><td class="small">' + esc(p.weeks) + '</td>' +
          '<td class="text-center small">' + (p.ch || []).length + '</td>' +
          '<td class="text-center small">' + (p.out || []).length + '</td>' +
          '<td class="text-center small">' + p.steps.length + '</td>' +
          '<td class="text-center small">' + p.tests.length + '</td>' +
          '<td class="text-center small">' + (r ? r.files.length : 0) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('note', 'The reference holding these builds assume',
        esc(G.farm.herd) + '. ' + esc(G.farm.handling) + '. ' + esc(G.farm.span) + '. Sampling: ' +
        esc(G.farm.sample) + '. ' + esc(G.farm.note)) +
      box('info', 'How the seven fit together', esc(G.projectNote)) +
      '<h2 class="mt-4">What was actually run</h2>' +
      '<p>' + B.totals.files + ' files were emitted across the seven builds, ' +
      B.totals.lines.toLocaleString() + ' lines and ' + B.totals.bytes.toLocaleString() +
      ' bytes in all. Of ' + B.totals.steps + ' build steps, <strong>' + B.totals.ran +
      ' ran</strong> and <strong>' + B.totals.couldNotRun +
      ' could not be run</strong> because the tool is not installed on the machine that generated ' +
      'them. The full record, step by step and file by file with its SHA-256, is on every build ' +
      'page under <em>Verification</em>.</p>' +
      table(['Tool', 'Version as reported', 'What it did'], B.tools) +
      table(['Tool not present', 'What that absence means'], B.absent) +
      box('warning', 'A defect this found', esc(B.firstFix))
    );
    scrollToHash();
  }

  /* ---------------------------------------------------------------- one build */
  function projOverviewTab(p, c) {
    return '<p class="lead">' + esc(p.about) + '</p>' +
      table(['Property', 'Value'], [
        ['Build id', code(p.id)],
        ['Drawing prefix', code(c.prefix)],
        ['What it does', p.cap],
        ['Type', p.kind],
        ['Level', p.level],
        ['Indicative time', p.weeks],
        ['Controller', c.board.controller],
        ['Artefact version', c.version + ', revision ' + c.revision],
        ['Input channels', String((p.ch || []).length)],
        ['Outputs', String((p.out || []).length)]
      ]) +
      '<h3>Why that controller</h3><p>' + esc(c.board.why) + '</p>' +
      '<h3>The layers this build touches</h3>' +
      table(['Layer', 'In this build', 'Why'], c.architecture) +
      '<h3>What each channel is for</h3>' +
      table(['Channel', 'Key', 'Device', 'Kind', 'Unit', 'What it means'],
        c.roles.map(function (r) { return [r[0], code(r[1]), r[2], r[3], r[4], r[5]]; })) +
      (p.out && p.out.length
        ? '<h3>Outputs</h3>' + table(['Key', 'Output', 'What one activation means'],
          p.out.map(function (o) { return [code(o[0]), o[1], o[2]]; }))
        : '') +
      '<h3>Geometry and placement</h3>' +
      table(['Dimension', 'Value', 'Why that value'], p.geom) +
      '<h3>Build steps</h3>' + ol(p.steps) +
      '<h3>Acceptance tests</h3>' +
      table(['Test', 'Pass condition', 'Why it matters'], p.tests) +
      '<h3>Safety</h3>' + ul(p.safety) +
      table(['Hazard', 'How this design addresses it'], p.hazard) +
      box('warning', 'None of these tests has been run',
        'The acceptance tests above are the tests this build <em>would</em> have to pass. Nothing ' +
        'has been constructed, so none of them has been performed and no result exists for any of ' +
        'them.') +
      (p.calc && p.calc.length
        ? '<h3>Calculators this build uses</h3><div class="chips">' +
          p.calc.map(function (id) { return H.calcChip(id); }).join('') + '</div>'
        : '') +
      (p.lessons && p.lessons.length
        ? '<h3>Lessons that teach it</h3><ul class="tight">' + p.lessons.map(function (id) {
          var l = G.lesson(id);
          return '<li><a href="livestock-lesson.html?id=' + esc(id) + '">' +
            esc(l ? l.t : id) + '</a>' + (l ? ' <span class="text-secondary small">' + esc(l.mod) + '</span>' : '') + '</li>';
        }).join('') + '</ul>'
        : '') +
      (p.ref && p.ref.length
        ? '<h3>References</h3><div class="chips">' + p.ref.map(function (id) { return H.refChip(id); }).join('') + '</div>'
        : '');
  }

  function cadTab(p, c) {
    return '<h3>Mechanical</h3>' +
      '<p>A parametric enclosure, written as a FreeCAD macro. The parameters below are the macro’s ' +
      'own, so changing one in the file changes the solid; nothing in the table is a separate ' +
      'transcription that could drift from the code.</p>' +
      table(['Part', 'Material and rating', 'What it holds'], c.cad.parts) +
      table(['Parameter', 'Value', 'Unit', 'What sets it'], c.cad.params) +
      codeBox(c.cad.file, 'Python (FreeCAD macro)', c.cad.macro,
        c.cad.macro.split('\n').length + ' lines') +
      box('warning', 'FreeCAD has never opened this file',
        'It was byte-compiled as Python, which proves it parses. No solid has been produced from ' +
        'it, no interference has been checked, and no drawing has been generated. The dimensions ' +
        'are arithmetically consistent with the channel list and with each other, and that is the ' +
        'whole of the claim.');
  }

  function pcbTab(p, c) {
    return '<h3>Electronics</h3>' +
      '<p>A KiCad-format netlist with ' + c.pcb.comps.length + ' components on ' + c.pcb.nets.length +
      ' nets, generated from the channel list. Every component below appears in the netlist and ' +
      'every net node names a component that exists, because both tables and the file are built ' +
      'from one structure.</p>' +
      table(['Ref', 'Value', 'Footprint', 'What it is'],
        c.pcb.comps.map(function (k) { return [code(k.ref), k.value, code(k.fp), k.note]; })) +
      table(['Net', 'Nodes', 'Note'],
        c.pcb.nets.map(function (n) { return [code(n.name), n.nodes.join(', '), n.note]; })) +
      '<h3>Layout rules</h3>' +
      table(['Rule', 'What to do', 'Why'], c.pcb.rules) +
      '<h3>Field wiring</h3>' +
      table(['Channel', 'Kind', 'Cable and interface', 'What travels on it'], c.pcb.wiring) +
      '<h3>Pin assignment</h3>' +
      table(['Pin', 'Function', 'Connected to', 'Note'], c.pcb.pins) +
      codeBox(c.pcb.file, 'KiCad netlist (S-expression)', c.pcb.netlist,
        c.pcb.netlist.split('\n').length + ' lines') +
      box('warning', 'KiCad has never opened this file',
        'No electrical rule check has been run, no footprint has been verified against a real part, ' +
        'and no board has been laid out or manufactured. The netlist is well-formed by ' +
        'construction, not by a tool’s confirmation.');
  }

  function simTab(p, c) {
    return '<h3>Simulation deck</h3>' +
      '<p>An ngspice deck for the ' + esc(c.sim.kind) + ' on this build.</p>' +
      table(['Step', 'Expected result', 'How that number was obtained'], c.sim.steps) +
      codeBox(c.sim.file, 'SPICE netlist', c.sim.spice, c.sim.spice.split('\n').length + ' lines') +
      box('warning', 'ngspice is not installed on the machine that generated this deck',
        'The deck has never been simulated. Every expected result above was computed by hand from ' +
        'the component values in the deck, and the table says so for each one. A deck that has not ' +
        'been run can still contain a node that is never connected; nothing here rules that out.');
  }

  function coreTab(p, c) {
    return '<h3>Portable control core</h3>' +
      '<p>The decision logic as plain C++ with no hardware in it, so it can be compiled and tested ' +
      'on a desktop and then compiled unchanged for the controller. ' + c.core.cases.length +
      ' cases are asserted in the test file.</p>' +
      codeBox(c.core.file, 'C++', c.core.src, c.core.src.split('\n').length + ' lines') +
      '<h3>Test cases</h3>' +
      table(['Expression', 'Expected', 'Where the expected value comes from'], c.core.cases) +
      codeBox(c.core.testFile, 'C++ (host test)', c.core.test, c.core.test.split('\n').length + ' lines') +
      codeBox(c.core.checkFile, 'C++ (compile check)', c.core.check,
        c.core.check.split('\n').length + ' lines') +
      box('warning', 'Compiled, not executed',
        'The core was compiled with avr-g++ 7.3.0 through the compile-check translation unit, so it ' +
        'is known to compile for the target family. There is no host C++ compiler on this machine, ' +
        'so the host test has never been linked or run and not one of the ' + c.core.cases.length +
        ' assertions above has ever been evaluated. A case whose expected value is wrong would not ' +
        'have been caught.');
  }

  function fwTab(p, c) {
    return '<h3>Controller firmware</h3>' +
      '<p>Arduino-framework firmware for the ' + esc(c.board.controller) + ', emitting one CSV ' +
      'record per sample with ' + c.fw.cols.length + ' columns.</p>' +
      '<div class="chips">' + c.fw.cols.map(function (k) {
        return '<span class="chip"><code>' + esc(k) + '</code></span>';
      }).join('') + '</div>' +
      codeBox(c.fw.file, 'C++ (Arduino framework)', c.fw.src, c.fw.src.split('\n').length + ' lines') +
      codeBox('platformio.ini', 'INI', c.fw.ini, c.fw.ini.split('\n').length + ' lines') +
      box('warning', 'Never compiled for this target',
        'There is no Xtensa toolchain and no PlatformIO installation on the machine that generated ' +
        'this, so the firmware has never been compiled for the ' + esc(c.board.controller) +
        ', never flashed and never run. It has been checked only as text.');
  }

  function piTab(p, c) {
    return '<h3>Recording service</h3>' +
      '<p>A Python service that reads the controller’s CSV records, refuses duplicates and stores ' +
      'them in SQLite. The table has ' + c.pi.cols.length + ' columns, one per field the firmware ' +
      'emits plus the record key.</p>' +
      table(['Column', 'Type'], c.pi.cols.map(function (k) {
        return [code(k[0]), code(k[1])];
      })) +
      codeBox(c.pi.file, 'Python 3', c.pi.src, c.pi.src.split('\n').length + ' lines') +
      codeBox(c.pi.unitFile, 'systemd unit', c.pi.unit, c.pi.unit.split('\n').length + ' lines') +
      codeBox('install.sh', 'Shell', c.pi.install, c.pi.install.split('\n').length + ' lines') +
      box('note', 'This one was actually run',
        'The service was executed against generated records on this machine: it created the ' +
        'database, stored the rows, and refused every duplicate on replay. The step-by-step figures ' +
        'are in the <em>Verification</em> tab. The systemd unit and the install script were ' +
        'syntax-checked only — there is no systemd here and no Raspberry Pi, so neither has ever ' +
        'been installed or started.');
  }

  function bomTab(p, c) {
    return '<h3>Bill of materials</h3>' +
      '<p>' + c.bom.length + ' lines, generated from the channel list and the component list, so ' +
      'the quantities match the netlist rather than being counted by hand.</p>' +
      table(['Item', 'Specification', 'Qty', 'Why it is there'],
        c.bom.map(function (b) { return [b.item, b.spec, b.qty, b.why]; })) +
      box('warning', 'No price, no supplier, no availability',
        'This list carries no cost of any kind. Nothing has been quoted, sourced or purchased, and ' +
        'no part number here has been checked against a distributor’s catalogue.');
  }

  function verifyTab(p, c) {
    var r = B.run(p.id);
    if (!r) return none('No verification record was generated for this build.');
    var rows = E.files(c);
    return '<h3>What was run, and what could not be</h3>' +
      '<p>The build that produced every file on this page was run on ' + esc(B.when) + ' on ' +
      esc(B.machine) + '. Of ' + r.steps.length + ' steps for this build, ' +
      r.steps.filter(function (s) { return s[1] === 'done'; }).length + ' ran and ' +
      r.steps.filter(function (s) { return s[1] !== 'done'; }).length + ' could not.</p>' +
      table(['Step', 'Status', 'What happened'],
        r.steps.map(function (s) {
          return [s[0], raw(pill(s[1] === 'done' ? 'ran' : 'notrun')), s[2]];
        })) +
      '<h3>The ten artefacts and what has read each one</h3>' +
      table(['File', 'What it is', 'What was actually done to it'], rows) +
      '<h3>Self-test and replay</h3>' +
      table(['Measure', 'Result'], [
        ['Compile-check object produced', r.objBytes ? r.objBytes.toLocaleString() + ' bytes' : 'not produced'],
        ['Self-test checks run', String(r.selftest.checks)],
        ['Self-test failures', String(r.selftest.failures)],
        ['Records generated', String(r.replay.generated)],
        ['Records stored on first pass', String(r.replay.stored)],
        ['Records rejected as malformed', String(r.replay.malformedRejected)],
        ['Duplicates refused on replay', String(r.replay.duplicatesRefused)],
        ['Rows in the database afterwards', String(r.replay.rows)],
        ['Database size', r.replay.dbBytes ? r.replay.dbBytes.toLocaleString() + ' bytes' : '—']
      ]) +
      '<h3>File hashes</h3>' +
      '<p>Each hash was computed twice: once by Python’s <code>hashlib</code> on the machine that ' +
      'wrote the file, and once by this site’s own JavaScript implementation from the text shown ' +
      'on this page. The last column is whether the two agreed. A mismatch would mean the page and ' +
      'the recorded build have drifted apart.</p>' +
      table(['File', 'Bytes', 'Lines', 'SHA-256', 'Agreed'],
        r.files.map(function (f) {
          return [f[0], f[1].toLocaleString(), String(f[2]),
            raw('<code class="small">' + esc(f[3]) + '</code>'),
            raw(f[4] ? pill('met') : pill('unmet'))];
        })) +
      box('info', 'Tools present and tools absent',
        table(['Tool', 'Version as reported', 'What it did'], B.tools) +
        table(['Tool not present', 'What that absence means'], B.absent)) +
      box('warning', 'A defect this run found', esc(B.firstFix)) +
      '<p class="small text-muted mb-0">' + esc(B.note) + '</p>';
  }

  function projectPage(p) {
    var c = E.build(p);
    var side = '<div class="side-label">The seven builds</div><ol class="lesson-list">' +
      G.projects.map(function (o) {
        return '<li><a href="livestock-projects.html?id=' + esc(o.slug) + '"' +
          (o.id === p.id ? ' class="fw-semibold"' : '') + '><i class="bi ' + esc(o.icon) + '"></i> ' +
          esc(o.name) + '</a><span class="side-label">' + esc(o.id) + ' · ' + esc(o.kind) + '</span></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Livestock IIMS Academy', 'livestock.html'],
      ['Builds', 'livestock-projects.html'], [p.name, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(p.id) + '</code> · ' + esc(p.kind) +
      ' · ' + esc(p.level) + ' · ' + esc(p.weeks) + ' · prefix <code>' + esc(c.prefix) +
      '</code></p>' +
      tabs([['overview', 'The build', 'bi-clipboard-data'],
        ['cad', 'Mechanical', 'bi-box'],
        ['pcb', 'Electronics', 'bi-cpu'],
        ['sim', 'Simulation', 'bi-activity'],
        ['core', 'Control core', 'bi-code-square'],
        ['fw', 'Firmware', 'bi-usb-drive'],
        ['pi', 'Recording service', 'bi-hdd-stack'],
        ['bom', 'Bill of materials', 'bi-list-ul'],
        ['verify', 'Verification', 'bi-patch-check']]) +
      '<div class="tab-content">' +
      pane('overview', projOverviewTab(p, c), true) +
      pane('cad', cadTab(p, c)) +
      pane('pcb', pcbTab(p, c)) +
      pane('sim', simTab(p, c)) +
      pane('core', coreTab(p, c)) +
      pane('fw', fwTab(p, c)) +
      pane('pi', piTab(p, c)) +
      pane('bom', bomTab(p, c)) +
      pane('verify', verifyTab(p, c)) +
      '</div>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- spec page */
  var SPEC = [
    ['s1', '1', 'Purpose, objectives and audience'],
    ['s2', '2', 'The tutorial format the document specifies'],
    ['s3', '3', 'The technology baseline'],
    ['s4', '4', 'The thirty modules'],
    ['s5', '5', 'The capstone'],
    ['s6', '6', 'Course platform requirements'],
    ['s7', '7', 'Learning management and certification'],
    ['s8', '8', 'Non-functional requirements'],
    ['s9', '9', 'AI, review and quality'],
    ['s10', '10', 'The lesson standard'],
    ['s11', '11', 'Acceptance and release']
  ];

  function traceFor(clause) {
    var rows = G.trace.filter(function (r) {
      return r[0] === '§' + clause || r[0].indexOf('§' + clause + '.') === 0;
    });
    if (!rows.length) return '';
    return '<h3 class="h6 mt-3">What this edition did at this clause</h3>' +
      table(['Clause', 'What it requires', 'Status', 'What this edition did'],
        rows.map(function (r) { return [r[0], r[1], raw(pill(r[2])), r[3]]; }));
  }

  function specSection(id, no, title, html) {
    return '<section class="panel mb-3" id="' + id + '"><h2 class="h5">§' + no + ' · ' +
      esc(title) + '</h2>' + html + '</section>';
  }

  function specPage() {
    var side = '<div class="side-label">' + esc(G.doc.id) + ' v' + esc(G.doc.version) +
      '</div><ol class="lesson-list">' + SPEC.map(function (s) {
        return '<li><a href="#' + s[0] + '">§' + s[1] + ' ' + esc(s[2]) + '</a></li>';
      }).join('') + '</ol>';

    var main = crumbs([['Home', 'index.html'], ['Livestock IIMS Academy', 'livestock.html'],
      ['The specification', '']]) +
      '<h1 class="mb-1">' + esc(G.doc.id) + ' v' + esc(G.doc.version) + '</h1>' +
      '<p class="small text-secondary mb-3">' + esc(G.doc.title) + '</p>' +
      '<p class="lead">' + esc(G.doc.sub) + '</p>' + NOTICE +
      table(['Field', 'As the document states it'], [
        ['Document', G.source.spec],
        ['Supplied', G.source.supplied],
        ['Status', G.doc.status],
        ['Kind', G.doc.kind],
        ['Levels', G.doc.levels],
        ['Delivery model', G.doc.model],
        ['Deployment', G.doc.deployment],
        ['IDE', G.doc.ide],
        ['Target system', G.doc.target]
      ]) +

      specSection('s1', '1', 'Purpose, objectives and audience',
        '<p>' + esc(G.vision) + '</p>' +
        '<h3 class="h6 mt-3">Objectives</h3>' + ul(G.objectives) +
        '<h3 class="h6 mt-3">Audience</h3>' + ul(G.audience) +
        '<h3 class="h6 mt-3">The environments it must serve</h3>' + ul(G.scope) +
        '<p class="small">' + esc(G.scopeNote) + '</p>' +
        '<h3 class="h6 mt-3">The three fields it has to bridge</h3>' + ul(G.bridge) +
        traceFor('1')) +

      specSection('s2', '2', 'The tutorial format the document specifies',
        '<p>§2.1 gives the shape every lesson must take, §2.2 gives a worked example of that shape ' +
        'in fourteen steps, and §2.3 lists what makes a lesson interactive.</p>' +
        '<h3 class="h6 mt-3">§2.1 C — the fourteen-part lesson</h3>' + ol(G.lessonParts) +
        '<h3 class="h6 mt-3">§2.2 — the fourteen-step worked example</h3>' + ol(G.tutorialFormat) +
        box('note', 'How this edition reads §2.2',
          '<p class="mb-0">' + esc(G.tutorialFormatNote) + '</p>') +
        '<h3 class="h6 mt-3">The example standard</h3>' + ol(G.exampleStandard) +
        '<h3 class="h6 mt-3">The diagram standard</h3>' + ul(G.diagramStandard) +
        '<h3 class="h6 mt-3">Exercise levels</h3>' +
        table(['Level', 'Name'], G.exerciseLevels) +
        '<p class="small">' + esc(G.exerciseRule) + '</p>' +
        '<h3 class="h6 mt-3">§2.3 — interactive features</h3>' + ul(G.interactive) +
        traceFor('2')) +

      specSection('s3', '3', 'The technology baseline',
        '<p>§3 pins sixteen components. The course "shall preserve the specified legacy versions and ' +
        'teach compatibility testing, dependency pinning and upgrade planning".</p>' +
        table(['Component', 'Version the document requires'], G.baseline) +
        '<p class="small">' + esc(G.baselineRule) + '</p>' + LEGACY +
        '<h3 class="h6 mt-3">Deployment environment</h3>' + ul(G.deploymentEnv) +
        '<p class="small">' + esc(G.deploymentRule) + '</p>' +
        traceFor('3')) +

      specSection('s4', '4', 'The thirty modules',
        '<p>Six parts, thirty modules, ' + G.topicTotal() + ' topic titles, and one practical ' +
        'project named per module.</p>' +
        G.parts.map(function (pt) {
          return '<h3 class="h6 mt-3">' + esc(pt.n) + ' · ' + esc(pt.title) + '</h3>' +
            table(['Module', 'Title', 'Topics', 'The project the document names'],
              pt.modules.map(function (m) { return [m[0], m[1], String(m[2]), m[3] || '—']; }));
        }).join('') +
        traceFor('4')) +

      specSection('s5', '5', 'The capstone',
        '<p><strong>' + esc(G.capstone.name) + '.</strong> ' + esc(G.capstone.objective) + '</p>' +
        '<h3 class="h6 mt-3">The ' + G.capstone.modules.length + ' modules</h3>' + ul(G.capstone.modules) +
        '<h3 class="h6 mt-3">The ' + G.capstone.deliverables.length + ' deliverables</h3>' +
        ul(G.capstone.deliverables) +
        box('note', 'What this academy supplies and what it does not',
          '<p class="mb-0">' + esc(G.capstoneNote) + '</p>') +
        traceFor('5')) +

      specSection('s6', '6', 'Course platform requirements',
        '<p>These are requirements on the teaching platform, not on the livestock system the learner ' +
        'builds. The document is explicit about the difference, and so is this site.</p>' +
        '<p>' + esc(G.entitiesNote) + '</p>' +
        '<h3 class="h6 mt-3">The ' + G.entities.length + ' entities</h3>' +
        '<div class="chips">' + G.entities.map(function (e) {
          return '<span class="chip"><code>' + esc(e) + '</code></span>';
        }).join('') + '</div>' +
        '<h3 class="h6 mt-3">Navigation</h3>' + ul(G.navigation) +
        '<p class="small">' + esc(G.navigationNote) + '</p>' +
        '<h3 class="h6 mt-3">The right-hand panel</h3>' + ul(G.rightPanel) +
        '<p class="small">' + esc(G.rightPanelNote) + '</p>' +
        '<h3 class="h6 mt-3">The twenty functional requirements</h3>' +
        table(['Id', 'Requirement', 'Priority'], G.fr) +
        traceFor('6')) +

      specSection('s7', '7', 'Learning management and certification',
        '<h3 class="h6">Student management</h3>' + ul(G.lms.management) +
        '<h3 class="h6 mt-3">Assessment</h3>' + ul(G.lms.assessment) +
        '<h3 class="h6 mt-3">Assessment rules</h3>' + ul(G.lms.rules) +
        '<h3 class="h6 mt-3">Progress tracking</h3>' + ul(G.lms.progress) +
        '<h3 class="h6 mt-3">Certification</h3>' + ul(G.lms.certification) +
        '<p class="small">' + esc(G.lms.certRule) + '</p>' +
        box('warning', 'This edition issues nothing and remembers nothing',
          '<p class="mb-0">' + esc(G.lmsNote) + '</p>') +
        traceFor('7')) +

      specSection('s8', '8', 'Non-functional requirements',
        G.nfr.map(function (grp) { return '<h3 class="h6 mt-3">' + esc(grp[0]) + '</h3>' + ul(grp[1]); }).join('') +
        box('note', 'Sandboxing', '<p class="mb-0">' + esc(G.sandboxRule) + ' ' + esc(G.sandboxNote) + '</p>') +
        traceFor('8')) +

      specSection('s9', '9', 'AI, review and quality',
        '<h3 class="h6">The AI rules the document sets</h3>' + ul(G.aiRules) +
        '<p class="small">' + esc(G.aiNote) + '</p>' +
        '<h3 class="h6 mt-3">The review this content has not had</h3>' +
        '<p>The document requires expert review. This is who would have to read it, and nobody ' +
        'has:</p>' + ul(G.review) +
        box('warning', 'Not one of those reviews has happened',
          'Every lesson, formula, figure and recommendation on this site was written without ' +
          'veterinary, animal-science, security or software review. Where something is wrong, ' +
          'nothing here has caught it.') +
        traceFor('9')) +

      specSection('s10', '10', 'The lesson standard',
        '<p>§10.1 states the lesson structure a second time, as thirteen items. It is not the same ' +
        'list as §2.1 C’s fourteen.</p>' +
        '<div class="row g-3"><div class="col-md-6"><h3 class="h6">§2.1 C — fourteen items</h3>' +
        ol(G.lessonParts) + '</div><div class="col-md-6"><h3 class="h6">§10.1 — thirteen items</h3>' +
        ol(G.lessonStandard) + '</div></div>' +
        box('note', 'How this edition resolves the two lists',
          '<p class="mb-2">' + esc(G.structureNote) + '</p>' +
          table(['#', 'Section', 'Clause it answers', 'What it carries'],
            G.structure.map(function (r, i) { return [String(i + 1), r[1], r[2], r[3]]; }))) +
        traceFor('10')) +

      specSection('s11', '11', 'Acceptance and release',
        '<h3 class="h6">What success means, as the document defines it</h3>' +
        '<p>' + esc(G.success) + '</p>' +
        '<h3 class="h6 mt-3">The ' + G.acceptance.length + ' acceptance criteria</h3>' +
        '<p>' + esc(G.acceptanceNote) + '</p>' +
        table(['Criterion', 'Status', 'Note'],
          G.acceptance.map(function (r) { return [r[0], raw(pill(r[1])), r[2]]; })) +
        '<h3 class="h6 mt-3">The eight-phase roadmap</h3>' +
        table(['Phase', 'Name', 'Work', 'Deliverable'], G.roadmap.map(function (r) {
          return [r[0], r[1], raw(ul(r[2])), r[3]];
        })) +
        '<p class="small">' + esc(G.roadmapNote) + '</p>' +
        '<h3 class="h6 mt-3">Release 1.0, item by item</h3>' +
        table(['Item', 'State', 'What exists'], G.release.map(function (r) {
          return [r[0], raw('<span class="st-pill st-info">' + esc(r[1]) + '</span>'), r[2]];
        })) +
        box('warning', 'Release 1.0 is not claimed', '<p class="mb-0">' + esc(G.releaseNote) + '</p>') +
        '<h3 class="h6 mt-3">The document’s closing statement</h3>' +
        '<p class="mb-0">' + esc(G.finalVision) + '</p>');

    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'livestock') {
      var c = AR.param('c') && G.course(AR.param('c'));
      if (c) { coursePage(c); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'livestock-lesson') {
      var m = AR.param('id') && G.lesson(AR.param('id'));
      if (m) lessonPage(m);
      else {
        $('#content').addClass('container ar-page').html(
          crumbs([['Home', 'index.html'], ['Livestock IIMS Academy', 'livestock.html'], ['Lesson', '']]) +
          '<h1>Pick a lesson</h1>' +
          box('info', 'No lesson named',
            'This page needs a lesson id, for example ' +
            '<code>livestock-lesson.html?id=LIA-C01-01</code>. The full list of ' + G.lessonCount() +
            ' lessons is on the <a href="livestock.html?t=curriculum">curriculum tab</a>.'));
      }
    }
    if (page === 'livestock-projects') {
      var p = AR.param('id') && G.project(AR.param('id'));
      if (p) projectPage(p); else projectIndex();
    }
    if (page === 'livestock-spec') { $('#content').addClass('container-fluid'); specPage(); }
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
}(jQuery));
