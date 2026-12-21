/* AgroRobot Academy — Greenhouse IIMS Engineering Academy pages.

   Four pages:
     greenhouse.html           overview, curriculum, the 48 modules, calculators, trace, references
     greenhouse-lesson.html    ?id=GHA-C01-01 — one lesson under the eighteen-section standard
     greenhouse-projects.html  index and ?id=GHA-P1, with the generated engineering files
     greenhouse-spec.html      GHA-SRS-001 clause by clause, with what this edition did at each

   Content comes from js/data-gha-srs.js, js/data-gha.js, js/data-gha-lessons.js and
   js/data-gha-projects.js; the lesson rendering from js/gha-lessons.js; the generated engineering
   files from js/gha-engineering.js; and the verification record from js/data-gha-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, G = AR && AR.gha, esc = AR && AR.esc;
  if (!G || !AR.ghaLesson) return;
  var L = AR.ghaLesson, H = L.h, E = AR.ghaEng, B = AR.ghaBuild;
  var ul = H.ul, ol = H.ol, box = H.box, chips = H.chips;

  /* The lesson renderer's table escapes every cell, which is right inside a lesson where every
     cell is prose. These pages need links, pills and code spans in cells, so this table takes a
     cell either as a string — escaped, same as before — or as raw(html), which is not. Nothing is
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
  function lineCount(s) { return String(s).split('\n').length + ' lines'; }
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
  function ghaCalcs() {
    if (!AR.calc || !AR.calc.list) return [];
    return AR.calc.list.filter(function (c) { return c.id.indexOf('gha-') === 0; });
  }
  function calcCaseCount() {
    return ghaCalcs().reduce(function (a, c) { return a + ((c.cases || []).length); }, 0);
  }
  function quizCount() {
    return G.lessons().reduce(function (a, l) { return a + ((l.q || []).length); }, 0);
  }
  function diagramCount() { return L.diagramKinds.length; }
  /* A build is addressed by id in a link, but a slug is friendlier if somebody types one. */
  function findProject(key) {
    if (!key) return null;
    var p = G.project(key);
    if (p) return p;
    for (var i = 0; i < G.projects.length; i++) {
      if (G.projects[i].slug === key) return G.projects[i];
    }
    return null;
  }

  /* The one notice that belongs on every page of this academy: what the document supplied, what
     this site wrote, and what nobody has measured. */
  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches ' +
    esc(G.doc.id) + ' v' + esc(G.doc.version) + ', <em>' + esc(G.doc.title) + '</em>, supplied ' +
    esc(G.source.supplied) + ' as a ' + esc(G.doc.status.toLowerCase()) + '. ' +
    'The document states its lesson structure twice and the two statements differ: §2.1 gives ' +
    'fourteen items and §2.2 gives twelve, each containing things the other leaves out. Every ' +
    'lesson here is rendered under the <strong>union of both — eighteen sections</strong> — each ' +
    'labelled with the clause it answers, rather than satisfying one list and quietly dropping the ' +
    'other. The document supplies ' + G.topicTotal() + ' numbered lesson titles and no lesson text, ' +
    'so every explanation, figure, formula, worked example, exercise and question here was written ' +
    'for this site. <strong>Nothing here has been measured in a greenhouse:</strong> no house has ' +
    'been built or instrumented, no crop has been grown, and no yield, temperature, humidity, ' +
    'flow or cost figure anywhere on this site is a measurement.</div>';

  var IDNOTE = box('note', 'Where the document number comes from',
    '<p class="mb-0">' + esc(G.idNote) + '</p>');

  /* ---------------------------------------------------------------- overview page */
  function hero() {
    return '<div class="hero"><div class="container-fluid px-0">' +
      '<p class="eyebrow mb-1">' + esc(G.doc.id) + ' v' + esc(G.doc.version) + '</p>' +
      '<h1 class="mb-2">Greenhouse IIMS Engineering Academy</h1>' +
      '<p class="lead mb-3">' + esc(G.purpose) + '</p>' +
      chips([
        '<span class="chip"><i class="bi bi-diagram-3"></i> ' + G.moduleCount() + ' modules in ' + G.parts.length + ' parts</span>',
        '<span class="chip"><i class="bi bi-journals"></i> ' + G.courses.length + ' courses</span>',
        '<span class="chip"><i class="bi bi-file-text"></i> ' + G.lessonCount() + ' lessons</span>',
        '<span class="chip"><i class="bi bi-list-check"></i> ' + G.topicTotal() + ' numbered lesson titles</span>',
        '<span class="chip"><i class="bi bi-cpu"></i> ' + G.projectCount() + ' engineering projects</span>',
        '<span class="chip"><i class="bi bi-calculator"></i> ' + ghaCalcs().length + ' calculators</span>',
        '<span class="chip"><i class="bi bi-easel"></i> ' + diagramCount() + ' drawn figures</span>',
        '<span class="chip"><i class="bi bi-patch-question"></i> ' + quizCount() + ' quiz questions</span>',
        '<span class="chip"><i class="bi bi-journal-text"></i> ' + G.refCount() + ' checked references</span>'
      ]) + '</div></div>';
  }

  function overviewTab() {
    return hero() + NOTICE +
      '<h2 id="who">Who it is for</h2>' + ul(G.audience) +
      '<p class="small">Prerequisites the document sets: ' + esc(G.prerequisites.join(' ')) + ' ' +
      esc(G.prerequisiteRule) + '</p>' +
      '<h2 id="objectives">What a learner should be able to do at the end</h2>' + ul(G.objectives) +
      '<h2 id="lifecycle">The sixteen lifecycle areas it has to cover</h2>' +
      '<p>§1.1 of the document names these, from the first feasibility question to continuous ' +
      'improvement of a running house. They are the reason the curriculum runs from concrete to ' +
      'machine learning.</p>' + ul(G.lifecycle) +
      '<h2 id="parts">The twelve parts</h2>' +
      table(['Part', 'Title', 'Modules', 'Lesson titles', 'Feature lines'], G.parts.map(function (pt) {
        var t = 0, f = 0;
        pt.modules.forEach(function (m) {
          if (m.kind === 'lessons') t += m.items.length; else f += m.items.length;
        });
        return [pt.n, pt.title, String(pt.modules.length), t ? String(t) : '—', f ? String(f) : '—'];
      })) +
      '<h2 id="standard">' + esc(G.standard.title) + '</h2>' +
      '<p>' + esc(G.standard.note) + '</p>' + ul(G.standard.counts) +
      '<h2 id="structure">The eighteen-section lesson standard</h2>' +
      '<p>' + esc(G.structureNote) + '</p>' +
      table(['#', 'Section', 'Clause it answers', 'What it carries'],
        G.structure.map(function (r, i) { return [String(i + 1), r[1], r[2], r[3]]; })) +
      box('warning', 'One of the eighteen is empty in every lesson, on purpose',
        '<p class="mb-0">' + esc(G.photoNote) + '</p>') +
      '<h2 id="modes">The ten delivery modes the document asks for</h2>' +
      ul(G.modes) + '<p class="small">' + esc(G.modeNote) + '</p>' +
      '<h2 id="capstone">The capstone</h2>' +
      '<p><strong>' + esc(G.capstone.name) + '.</strong> ' + esc(G.capstone.intro) + '</p>' +
      '<p>' + G.capstone.stages.length + ' stages and ' + G.capstone.deliverables.length +
      ' deliverables, all of them the learner&rsquo;s own work:</p>' +
      table(['Stage', 'Title', 'What it asks for'], G.capstone.stages.map(function (s) {
        return [String(s.n), s.title, raw(ul(s.items))];
      })) +
      '<h3 class="h6">The ' + G.capstone.deliverables.length + ' deliverables</h3>' +
      ul(G.capstone.deliverables) +
      IDNOTE;
  }

  function curriculumTab() {
    var out = ['<h2>The nine courses</h2>',
      '<p>Forty-eight modules in twelve parts, divided into nine courses and ' + G.lessonCount() +
      ' lessons. Every one of the ' + G.topicTotal() + ' numbered lesson titles the specification ' +
      'lists is named inside the lesson that covers it; those titles are the document&rsquo;s own, ' +
      'reproduced exactly. The count beside each lesson is how many of the eighteen sections carry ' +
      'real material rather than a note saying that clause has nothing for this lesson.</p>'];
    G.courses.forEach(function (c) {
      out.push('<h3 id="' + esc(c.slug) + '"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h3>');
      out.push('<p class="small text-muted mb-2">' + esc(c.code) + ' · ' + esc(c.part) + ' · ' +
        esc(c.modules) + ' · ' + esc(c.level) + '</p>');
      out.push('<p>' + esc(c.about) + '</p>');
      out.push('<ol class="lesson-list">' + c.lessons.map(function (l) {
        return '<li><a href="greenhouse-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>' +
          '<span class="side-label">' + esc(l.mod) + ' · ' + l.topics.length + ' lesson titles · ' +
          L.filled(l).filled + ' of 18 sections</span></li>';
      }).join('') + '</ol>');
    });
    return out.join('');
  }

  function modulesTab() {
    var mods = G.modules();
    return '<h2>The forty-eight modules</h2>' +
      '<p>As the specification numbers them. ' + G.lessonModuleCount() + ' of them carry numbered ' +
      'lesson titles and are taught as lessons; ' + G.featureModuleCount() + ' carry feature lines ' +
      'rather than lesson titles and are listed rather than taught, which the table says plainly ' +
      'for each one.</p>' +
      table(['Module', 'Part', 'Title', 'Kind', 'Items', 'Covered by'],
        mods.map(function (m) {
          var ls = G.lessonsOfModule(m.no) || [];
          return [m.no, m.part, m.title,
            m.kind === 'lessons' ? 'Lesson titles' : 'Feature lines',
            String(m.items.length),
            raw(ls.length
              ? ls.map(function (l) {
                return '<a href="greenhouse-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>';
              }).join('<br>')
              : '<span class="text-muted">Listed on this page, not taught as a lesson</span>')];
        })) +
      '<h2 id="fr">The ' + G.frCount() + ' functional requirements</h2>' +
      '<p>' + esc(G.frNote) + '</p>' +
      G.fr.map(function (grp) {
        return '<h3 class="h6 mt-3">' + esc(grp[0]) + ' · ' + esc(grp[1]) + ' <span class="text-secondary fw-normal">' +
          grp[2].length + ' requirements</span></h3>' + ul(grp[2]);
      }).join('') +
      '<h2 id="nfr">Non-functional requirements</h2>' +
      G.nfr.map(function (grp) { return '<h3 class="h6 mt-3">' + esc(grp[0]) + '</h3>' + ul(grp[1]); }).join('') +
      box('note', 'The one group this edition exceeds',
        '<p class="mb-0">' + esc(G.offlineRule) + ' ' + esc(G.offlineNote) + '</p>') +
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
        G.acceptance.map(function (r) { return [r[0], raw(pill(r[1])), r[2]]; })) +
      '<h2 id="review">The ten reviews this content has not had</h2>' +
      '<p>' + esc(G.reviewRule) + '</p>' + ul(G.reviews) +
      box('warning', 'Not one of those reviews has happened',
        '<p class="mb-0">' + esc(G.reviewNote) + '</p>') +
      '<h2 id="cert">Certification</h2>' +
      table(['Level', 'Title', 'What the document says it requires'], G.levels) +
      '<p class="small">' + esc(G.certRule) + '</p>' +
      box('warning', 'This edition issues nothing',
        '<p class="mb-2">' + esc(G.certNote) + '</p><p class="mb-0">' + esc(G.certWarning) + '</p>');
  }

  function refsTab() {
    return '<h2>References</h2>' +
      '<p>' + esc(G.refNote) + '</p>' +
      '<ol class="tight">' + G.refIds().map(function (id) { return H.refItem(id); }).join('') + '</ol>';
  }

  function calcTab() {
    var list = ghaCalcs();
    return '<h2>The ' + list.length + ' greenhouse calculators</h2>' +
      '<p>Each one is referenced by a lesson or a build, and each carries its own assumptions and ' +
      'reference cases. The ' + calcCaseCount() + ' reference cases were computed first by an ' +
      'independent Python implementation of the same published relation, then compared value by ' +
      'value against the figures stored here, and they are re-checked by this site&rsquo;s own ' +
      '<a href="tests.html">test page</a> every time it is opened. A calculator that silently ' +
      'changes behaviour fails a test rather than quietly giving a new answer.</p>' +
      box('warning', 'A calculator is arithmetic, not advice',
        'Every figure these produce is arithmetic on numbers you type. None of them has been ' +
        'validated against a greenhouse, and none of them replaces a structural engineer, an ' +
        'electrician, an agronomist or a plant pathologist. Where a relation has more than one ' +
        'published form — saturation vapour pressure is the clearest case — the calculator names ' +
        'the form it uses.') +
      table(['Calculator', 'What it assumes', 'Reference cases'], list.map(function (c) {
        return [raw('<a href="tools.html#calc-' + esc(c.id) + '">' + esc(c.title) + '</a>'),
          (c.assumptions && c.assumptions[0]) || '', String((c.cases || []).length)];
      })) +
      '<h2 id="figures">The ' + diagramCount() + ' figures</h2>' +
      '<p>One per lesson, drawn as SVG from the numbers the lessons state. Several are computed ' +
      'when the page opens rather than drawn: the vapour pressure deficit curves come from the same ' +
      'Buck relation the calculators use, the pump duty point is solved exactly, and the three ' +
      'control responses are simulated in the browser from the plant model named in the caption.</p>' +
      '<div class="chips">' + L.diagramKinds.map(function (k) {
        return '<span class="chip"><code>' + esc(k) + '</code></span>';
      }).join('') + '</div>';
  }

  function overview() {
    $('#content').html(
      crumbs([['Home', 'index.html'], ['Greenhouse IIMS Academy', '']]) +
      tabs([['overview', 'Overview', 'bi-info-circle'],
        ['curriculum', 'Curriculum', 'bi-journals'],
        ['modules', 'Modules and requirements', 'bi-list-check'],
        ['calc', 'Calculators and figures', 'bi-calculator'],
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
        return '<li><a href="greenhouse.html?c=' + esc(o.slug) + '"' +
          (o.slug === c.slug ? ' class="fw-semibold"' : '') + '>' + esc(o.title) + '</a>' +
          '<span class="side-label">' + esc(o.code) + ' · ' + o.lessons.length + ' lessons</span></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Greenhouse IIMS Academy', 'greenhouse.html'], [c.title, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(c.code) + '</code> · ' + esc(c.part) +
      ' · ' + esc(c.modules) + ' · ' + esc(c.level) + ' · ' + c.lessons.length + ' lessons</p>' +
      '<p class="lead">' + esc(c.about) + '</p>' +
      (c.lessons[0] && L.diagram(c.lessons[0].svg)
        ? '<h2>The figure this course opens with</h2>' + L.diagram(c.lessons[0].svg) +
          '<p class="small text-muted">It belongs to <a href="greenhouse-lesson.html?id=' +
          esc(c.lessons[0].id) + '">' + esc(c.lessons[0].t) + '</a>. Each of the ' + c.lessons.length +
          ' lessons below carries a figure of its own.</p>'
        : '') +
      '<h2>Lessons</h2>' +
      '<ol class="lesson-list">' + c.lessons.map(function (l) {
        return '<li><a href="greenhouse-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>' +
          '<span class="side-label">' + esc(l.mod) + ' · ' + l.topics.length + ' lesson titles · ' +
          (l.q ? l.q.length : 0) + ' quiz questions · ' + L.filled(l).filled + ' of 18 sections</span></li>';
      }).join('') + '</ol>' +
      '<h2>The lesson titles this course covers</h2>' +
      '<p>The document&rsquo;s own numbered titles, reproduced exactly, grouped by the lesson that ' +
      'covers them.</p>' +
      c.lessons.map(function (l) {
        return '<h3 class="h6 mt-3"><a href="greenhouse-lesson.html?id=' + esc(l.id) + '">' +
          esc(l.t) + '</a> <span class="text-secondary fw-normal small">' + esc(l.mod) + '</span></h3>' +
          ul(l.topics);
      }).join('');
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- lesson page */
  function lessonPage(m) {
    var c = G.course(m.course), S = L.sections(m), f = L.filled(m);
    var idx = c.lessons.indexOf(m), nb = G.neighbours(m.id);
    var side = '<div class="side-label">On this page · ' + f.filled + ' of 18 filled</div>' +
      '<ol class="lesson-list">' + S.map(function (s) {
        return '<li><a href="#' + s.id + '">' + esc(s.title) + '</a>' +
          '<span class="side-label">' + esc(s.clause) + '</span></li>';
      }).join('') + '</ol>' +
      '<div class="side-label mt-3">In this course</div><ol class="lesson-list">' +
      c.lessons.map(function (o) {
        return '<li><a href="greenhouse-lesson.html?id=' + esc(o.id) + '"' +
          (o.id === m.id ? ' class="fw-semibold"' : '') + '>' + esc(o.t) + '</a></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Greenhouse IIMS Academy', 'greenhouse.html'],
      [c.title, 'greenhouse.html?c=' + c.slug], [m.t, '']]) +
      '<h1 class="mb-1">' + esc(m.t) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(m.id) + '</code> · ' + esc(c.title) +
      ' · lesson ' + (idx + 1) + ' of ' + c.lessons.length + ' · ' + esc(m.mod) + ' · ' +
      esc(c.level) + ' · ' + m.topics.length + ' lesson titles</p>' +
      S.map(function (s) {
        return '<section class="panel mb-3" id="' + s.id + '">' +
          '<div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">' +
          '<h2 class="h5 mb-0">' + s.n + '. ' + esc(s.title) + '</h2>' +
          '<span class="side-label">' + esc(s.clause) + '</span></div>' + s.html + '</section>';
      }).join('') +
      '<nav class="d-flex justify-content-between gap-2 my-3">' +
      (nb.prev ? '<a class="btn btn-light" href="greenhouse-lesson.html?id=' + esc(nb.prev.id) +
        '"><i class="bi bi-arrow-left"></i> ' + esc(nb.prev.t) + '</a>' : '<span></span>') +
      (nb.next ? '<a class="btn btn-light ms-auto" href="greenhouse-lesson.html?id=' + esc(nb.next.id) +
        '">' + esc(nb.next.t) + ' <i class="bi bi-arrow-right"></i></a>' : '') +
      '</nav>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- project index */
  function projectIndex() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Greenhouse IIMS Academy', 'greenhouse.html'], ['Builds', '']]) +
      '<h1 class="mb-1">Seven builds</h1>' +
      '<p class="lead">One for each place a greenhouse has to be measured, decided or moved: the ' +
      'frame it all hangs on, the climate node, the weather mast, the irrigation and fertigation ' +
      'controller, the gutter and load monitor, the vision bench and the server that collects them. ' +
      'Every artefact on these pages — the macro, the netlist, the simulation deck, the control ' +
      'core, the firmware, the recording service, the bill of materials — is generated from that ' +
      'build&rsquo;s own channel list, so none of them can contradict another.</p>' +
      box('warning', 'Teaching designs, not construction drawings',
        'Nothing here has been built, wired, powered or installed, and no crop has been near any of ' +
        'it. No file has been checked by an electrician, a structural engineer or a safety ' +
        'assessor. Each build page states, artefact by artefact, which tool has and has not read ' +
        'it.') +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr>' +
      '<th>Build</th><th>What it proves</th><th>Type</th><th>Level</th><th>Time</th>' +
      '<th class="text-center">In</th><th class="text-center">Out</th>' +
      '<th class="text-center">Steps</th><th class="text-center">Tests</th>' +
      '<th class="text-center">Files</th></tr></thead><tbody>' +
      G.projects.map(function (p) {
        var r = B.run(p.id);
        return '<tr><td class="fw-semibold"><a href="greenhouse-projects.html?id=' + esc(p.id) +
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
      box('note', 'The reference house these builds assume',
        table(['', ''], Object.keys(G.house).map(function (k) { return [k, G.house[k]]; }))) +
      '<h2 class="mt-4">What was actually run</h2>' +
      '<p>' + B.totals.files + ' files were emitted across the seven builds, ' +
      B.totals.lines.toLocaleString() + ' lines and ' + B.totals.bytes.toLocaleString() +
      ' bytes in all. Of ' + B.totals.steps + ' build steps, <strong>' + B.totals.ran +
      ' ran</strong> and <strong>' + B.totals.couldNotRun +
      ' could not be run</strong> because the tool is not installed on the machine that generated ' +
      'them. Across the seven, ' + B.totals.selftestChecks + ' self-test checks ran with ' +
      B.totals.selftestFailures + ' failures, ' + B.totals.replayRows.toLocaleString() +
      ' rows were stored in SQLite and ' + B.totals.duplicatesRefused.toLocaleString() +
      ' duplicates were refused on replay, and SHA-256 agreed between Python and this ' +
      'site&rsquo;s own implementation on all ' + B.totals.files + ' files. The full record, step ' +
      'by step and file by file, is on every build page under <em>Verification</em>.</p>' +
      table(['Tool', 'Version as reported', 'What it did'], B.tools) +
      table(['Tool not present', 'What that absence means'], B.absent) +
      (B.firstFix ? box('warning', 'A defect this verification found', esc(B.firstFix)) : '') +
      '<p class="small text-muted mb-0">' + esc(B.note) + '</p>'
    );
    scrollToHash();
  }

  /* ---------------------------------------------------------------- one build */
  function projOverviewTab(p, c) {
    return '<p class="lead">' + esc(p.about) + '</p>' +
      table(['Property', 'Value'], [
        ['Build id', code(p.id)],
        ['Drawing prefix', code(c.prefix)],
        ['What it proves', p.cap],
        ['Type', p.kind],
        ['Level', p.level],
        ['Indicative time', p.weeks],
        ['Controller', c.board.controller],
        ['Artefact version', c.version + ', revision ' + c.revision],
        ['Input channels', String((p.ch || []).length)],
        ['Outputs', String((p.out || []).length)],
        ['Pin conflicts found by the generator', String((c.pcb.conflicts || []).length)]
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
          return '<li><a href="greenhouse-lesson.html?id=' + esc(id) + '">' +
            esc(l ? l.t : id) + '</a>' +
            (l ? ' <span class="text-secondary small">' + esc(l.mod) + '</span>' : '') + '</li>';
        }).join('') + '</ul>'
        : '');
  }

  function cadTab(p, c) {
    return '<h3>Mechanical</h3>' +
      '<p>' + esc(c.cad.kind) + ', written as a FreeCAD macro. The parameters below are the ' +
      'macro&rsquo;s own, so changing one in the file changes the solid; nothing in the table is a ' +
      'separate transcription that could drift from the code.</p>' +
      table(['Part', 'Material and rating', 'What it holds'], c.cad.parts) +
      table(['Parameter', 'Value', 'Unit', 'What sets it'], c.cad.params) +
      codeBox(c.cad.file, 'Python (FreeCAD macro)', c.cad.macro, lineCount(c.cad.macro)) +
      box('warning', 'FreeCAD has never opened this file',
        'It was byte-compiled as Python, which proves it parses. No solid has been produced from ' +
        'it, no interference has been checked, and no drawing has been generated. The dimensions ' +
        'are arithmetically consistent with the channel list and with each other, and that is the ' +
        'whole of the claim.');
  }

  function pcbTab(p, c) {
    if (!c.pcb.comps.length) {
      return '<h3>Electronics</h3>' +
        box('note', 'This build has no electronics, and that is the design',
          '<p class="mb-0">' + esc(p.name) + ' has no input channels and no outputs. The generator ' +
          'therefore emitted an empty netlist rather than inventing a controller for a structure ' +
          'that does not need one. The file is still produced, and still balances, so the same ' +
          'checks run against it as against the other six.</p>') +
        codeBox(c.pcb.file, 'KiCad netlist (S-expression)', c.pcb.netlist, lineCount(c.pcb.netlist));
    }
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
      (c.pcb.conflicts && c.pcb.conflicts.length
        ? box('warning', 'The generator found a pin conflict',
          table(['Pin', 'Claimed by', 'And by'], c.pcb.conflicts))
        : box('note', 'No pin is claimed twice',
          'The generator checks every assignment against every other one in the same build and ' +
          'reports a conflict rather than emitting a netlist that cannot be wired. For this build ' +
          'it found none, which is a statement about the generated file and not about a board that ' +
          'has been made.')) +
      codeBox(c.pcb.file, 'KiCad netlist (S-expression)', c.pcb.netlist, lineCount(c.pcb.netlist)) +
      box('warning', 'KiCad has never opened this file',
        'No electrical rule check has been run, no footprint has been verified against a real part, ' +
        'and no board has been laid out or manufactured. The netlist is well-formed by ' +
        'construction, not by a tool&rsquo;s confirmation.');
  }

  function simTab(p, c) {
    if (!c.sim.spice) {
      return '<h3>Simulation deck</h3>' +
        box('note', 'Nothing on this build has an analogue front end to simulate',
          '<p class="mb-0">A simulation deck is produced for each of the other builds because each ' +
          'has a signal path whose behaviour follows from component values. This one has no ' +
          'electronics, so there is no deck. An empty deck would have been easy to emit and would ' +
          'have meant nothing.</p>');
    }
    return '<h3>Simulation deck</h3>' +
      '<p>An ngspice deck for the ' + esc(c.sim.kind) + ' on this build.</p>' +
      table(['Step', 'Expected result', 'How that number was obtained'], c.sim.steps) +
      codeBox(c.sim.file, 'SPICE netlist', c.sim.spice, lineCount(c.sim.spice)) +
      box('warning', 'ngspice is not installed on the machine that generated this deck',
        'The deck has never been simulated. Every expected result above was computed by hand from ' +
        'the component values in the deck, and the table says so for each one. A deck that has not ' +
        'been run can still contain a node that is never connected; nothing here rules that out.');
  }

  function coreTab(p, c) {
    return '<h3>Portable control core</h3>' +
      '<p>The decision logic as plain C++ with no hardware in it, so it can be compiled and tested ' +
      'on a desktop and then compiled unchanged for the controller. ' + c.core.cases.length +
      ' cases are asserted in the test file, and every expected value in them was computed first by ' +
      'an independent Python implementation written for that purpose.</p>' +
      codeBox(c.core.file, 'C++', c.core.src, lineCount(c.core.src)) +
      '<h3>Test cases</h3>' +
      table(['Expression', 'Expected', 'Where the expected value comes from'], c.core.cases) +
      codeBox(c.core.testFile, 'C++ (host test)', c.core.test, lineCount(c.core.test)) +
      codeBox(c.core.checkFile, 'C++ (compile check)', c.core.check, lineCount(c.core.check)) +
      box('warning', 'Compiled, not executed',
        'The core was compiled with avr-g++ 7.3.0 through the compile-check translation unit at ' +
        '-Wall -Wextra with no warnings, so it is known to compile. There is no host C++ compiler ' +
        'on this machine, so the host test has never been linked or run and not one of the ' +
        c.core.cases.length + ' assertions above has ever been evaluated by a compiler. What they ' +
        'have had is a second pair of eyes: each expected value was produced independently in ' +
        'Python and compared against the figure written in the file.');
  }

  function fwTab(p, c) {
    if (!c.fw.cols.length) {
      return '<h3>Controller firmware</h3>' +
        box('note', 'There is no firmware here, because there is nothing to run it on',
          '<p class="mb-0">' + esc(p.name) + ' has no controller and no channels. The generator ' +
          'emits a stub that says so rather than a sampling loop with nothing to sample, which ' +
          'would compile and would be a lie.</p>') +
        codeBox(c.fw.file, 'C++ (Arduino framework)', c.fw.src, lineCount(c.fw.src));
    }
    return '<h3>Controller firmware</h3>' +
      '<p>Arduino-framework firmware for the ' + esc(c.board.controller) + ', emitting one CSV ' +
      'record per sample with ' + c.fw.cols.length + ' columns.</p>' +
      '<div class="chips">' + c.fw.cols.map(function (k) {
        return '<span class="chip"><code>' + esc(k) + '</code></span>';
      }).join('') + '</div>' +
      codeBox(c.fw.file, 'C++ (Arduino framework)', c.fw.src, lineCount(c.fw.src)) +
      codeBox('platformio.ini', 'INI', c.fw.ini, lineCount(c.fw.ini)) +
      box('warning', 'Never compiled for this target',
        'There is no Xtensa toolchain and no PlatformIO installation on the machine that generated ' +
        'this, so the firmware has never been compiled for the ' + esc(c.board.controller) +
        ', never flashed and never run. It has been checked only as text.');
  }

  function piTab(p, c) {
    return '<h3>Recording service</h3>' +
      '<p>A Python service that reads the controller&rsquo;s CSV records, refuses duplicates and ' +
      'stores them in SQLite. The table has ' + c.pi.cols.length + ' columns, one per field the ' +
      'firmware emits plus the record key.</p>' +
      table(['Column', 'Type'], c.pi.cols.map(function (k) { return [code(k[0]), code(k[1])]; })) +
      codeBox(c.pi.file, 'Python 3', c.pi.src, lineCount(c.pi.src)) +
      codeBox(c.pi.unitFile, 'systemd unit', c.pi.unit, lineCount(c.pi.unit)) +
      codeBox('install.sh', 'Shell', c.pi.install, lineCount(c.pi.install)) +
      box('note', 'This one was actually run',
        'The service was executed against generated records on this machine: it created the ' +
        'database, stored the rows, passed its own self-test, and refused every duplicate on ' +
        'replay. The step-by-step figures are in the <em>Verification</em> tab. The systemd unit ' +
        'and the install script were syntax-checked only — there is no systemd here and no ' +
        'Raspberry Pi, so neither has ever been installed or started.');
  }

  function bomTab(p, c) {
    return '<h3>Bill of materials</h3>' +
      '<p>' + c.bom.length + ' lines, generated from the channel list and the component list, so ' +
      'the quantities match the netlist rather than being counted by hand.</p>' +
      table(['Item', 'Specification', 'Qty', 'Why it is there'],
        c.bom.map(function (b) { return [b.item, b.spec, b.qty, b.why]; })) +
      box('warning', 'No price, no supplier, no availability',
        'This list carries no cost of any kind. Nothing has been quoted, sourced or purchased, and ' +
        'no part number here has been checked against a distributor&rsquo;s catalogue.');
  }

  function verifyTab(p, c) {
    var r = B.run(p.id);
    if (!r) return none('No verification record was generated for this build.');
    var ran = r.steps.filter(function (s) { return s[1] === 'done'; }).length;
    return '<h3>What was run, and what could not be</h3>' +
      '<p>The build that produced every file on this page was run on ' + esc(B.when) + ' on ' +
      esc(B.machine) + '. Of ' + r.steps.length + ' steps for this build, ' + ran + ' ran and ' +
      (r.steps.length - ran) + ' could not.</p>' +
      table(['Step', 'Status', 'What happened'],
        r.steps.map(function (s) {
          return [s[0], raw(pill(s[1] === 'done' ? 'ran' : 'notrun')), s[2]];
        })) +
      '<h3>The artefacts and what has read each one</h3>' +
      table(['File', 'What it is', 'What was actually done to it'], E.files(c)) +
      '<h3>Self-test and replay</h3>' +
      table(['Measure', 'Result'], [
        ['Compile-check object produced', r.objBytes ? r.objBytes.toLocaleString() + ' bytes' : 'not produced'],
        ['Self-test checks run', String(r.selftest.checks)],
        ['Self-test failures', String(r.selftest.failures)],
        ['Sample records generated', String(r.replay.samples)],
        ['Rows stored on the first pass', String(r.replay.rows)],
        ['Rows stored on the second pass', String(r.replay.secondPass)],
        ['Duplicates refused on replay', String(r.replay.duplicatesRefused)],
        ['Records stored with good quality flags', String(r.replay.qualityOk)],
        ['Records stored and flagged stale', String(r.replay.qualityStale)],
        ['Storage idempotent on replay', r.replay.idempotent ? 'yes' : 'no']
      ]) +
      '<h3>File hashes</h3>' +
      '<p>Each hash was computed twice: once by Python&rsquo;s <code>hashlib</code> on the machine ' +
      'that wrote the file, and once by this site&rsquo;s own JavaScript implementation from the ' +
      'text shown on this page. The last column is whether the two agreed. A mismatch would mean ' +
      'the page and the recorded build have drifted apart.</p>' +
      table(['File', 'Bytes', 'Lines', 'SHA-256', 'Agreed'],
        r.files.map(function (f) {
          return [f[0], f[1].toLocaleString(), String(f[2]),
            raw('<code class="small">' + esc(f[3]) + '</code>'),
            raw(f[4] ? pill('met') : pill('unmet'))];
        })) +
      box('info', 'Tools present and tools absent',
        table(['Tool', 'Version as reported', 'What it did'], B.tools) +
        table(['Tool not present', 'What that absence means'], B.absent)) +
      (B.firstFix ? box('warning', 'A defect this verification found', esc(B.firstFix)) : '') +
      '<p class="small text-muted mb-0">' + esc(B.note) + '</p>';
  }

  function projectPage(p) {
    var c = E.build(p);
    var side = '<div class="side-label">The seven builds</div><ol class="lesson-list">' +
      G.projects.map(function (o) {
        return '<li><a href="greenhouse-projects.html?id=' + esc(o.id) + '"' +
          (o.id === p.id ? ' class="fw-semibold"' : '') + '><i class="bi ' + esc(o.icon) + '"></i> ' +
          esc(o.name) + '</a><span class="side-label">' + esc(o.id) + ' · ' + esc(o.kind) + '</span></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Greenhouse IIMS Academy', 'greenhouse.html'],
      ['Builds', 'greenhouse-projects.html'], [p.name, '']]) +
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
    ['s1', '1', 'Purpose, vision, objectives and audience'],
    ['s2', '2', 'The tutorial format the document specifies'],
    ['s3', '3', 'Twelve parts and forty-eight modules'],
    ['s4', '4', 'Functional requirements'],
    ['s5', '5', 'Non-functional requirements'],
    ['s6', '6', 'The technology baseline'],
    ['s7', '7', 'Course-platform entities'],
    ['s8', '8', 'Assessment and certification'],
    ['s9', '9', 'Review and quality'],
    ['s10', '10', 'The development roadmap'],
    ['s11', '11', 'Acceptance criteria'],
    ['s12', '12', 'The final educational outcome']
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

    var main = crumbs([['Home', 'index.html'], ['Greenhouse IIMS Academy', 'greenhouse.html'],
      ['The specification', '']]) +
      '<h1 class="mb-1">' + esc(G.doc.id) + ' v' + esc(G.doc.version) + '</h1>' +
      '<p class="small text-secondary mb-3">' + esc(G.doc.title) + '</p>' +
      '<p class="lead">' + esc(G.doc.sub) + '</p>' + NOTICE + IDNOTE +
      table(['Field', 'As the document states it'], [
        ['Document', G.source.spec],
        ['Supplied', G.source.supplied],
        ['Status', G.doc.status],
        ['Level', G.doc.level],
        ['Format', G.doc.format],
        ['Category', G.doc.category]
      ]) +

      specSection('s1', '1', 'Purpose, vision, objectives and audience',
        '<h3 class="h6">Purpose</h3><p>' + esc(G.purpose) + '</p>' +
        '<h3 class="h6 mt-3">Vision</h3><p>' + esc(G.vision) + '</p>' +
        '<h3 class="h6 mt-3">The sixteen lifecycle areas</h3>' + ul(G.lifecycle) +
        '<h3 class="h6 mt-3">The ten objectives</h3>' + ol(G.objectives) +
        '<h3 class="h6 mt-3">The thirteen audiences</h3>' + ul(G.audience) +
        '<h3 class="h6 mt-3">Prerequisites</h3>' + ul(G.prerequisites) +
        '<p class="small">' + esc(G.prerequisiteRule) + '</p>' +
        traceFor('1')) +

      specSection('s2', '2', 'The tutorial format the document specifies',
        '<p>This is the clause the whole site turns on, and it is the clause that contradicts ' +
        'itself. §2.1 lists fourteen things every topic must contain; §2.2 gives a twelve-heading ' +
        'standard lesson structure. Six headings appear in both under different names, and each ' +
        'list asks for things the other does not.</p>' +
        '<div class="row g-3"><div class="col-md-6"><h3 class="h6">§2.1 — fourteen parts per topic</h3>' +
        ol(G.topicParts) + '</div><div class="col-md-6"><h3 class="h6">§2.2 — the twelve-heading lesson</h3>' +
        ol(G.lessonStructure) + '</div></div>' +
        box('note', 'How this edition resolves the two lists',
          '<p class="mb-2">' + esc(G.structureNote) + '</p>' +
          table(['#', 'Section', 'Clause it answers', 'What it carries'],
            G.structure.map(function (r, i) { return [String(i + 1), r[1], r[2], r[3]]; }))) +
        box('warning', 'Section 7 is empty in all ' + G.lessonCount() + ' lessons',
          '<p class="mb-0">' + esc(G.photoNote) + '</p>') +
        '<h3 class="h6 mt-3">§2.3 — the ten learning modes</h3>' + ul(G.modes) +
        '<p class="small">' + esc(G.modeNote) + '</p>' +
        traceFor('2')) +

      specSection('s3', '3', 'Twelve parts and forty-eight modules',
        '<p>' + G.parts.length + ' parts, ' + G.moduleCount() + ' modules, ' + G.topicTotal() +
        ' numbered lesson titles in ' + G.lessonModuleCount() + ' lesson modules, ' +
        G.featureTotal() + ' feature lines in ' + G.featureModuleCount() + ' feature modules, and ' +
        G.projectCountNamed() + ' named practical projects.</p>' +
        G.parts.map(function (pt) {
          return '<h3 class="h6 mt-3">' + esc(pt.n) + ' · ' + esc(pt.title) + '</h3>' +
            table(['Module', 'Title', 'Kind', 'Items', 'The project the document names'],
              pt.modules.map(function (m) {
                return [m.no, m.title, m.kind === 'lessons' ? 'Lesson titles' : 'Feature lines',
                  String(m.items.length), m.project || '—'];
              }));
        }).join('') +
        traceFor('3')) +

      specSection('s4', '4', 'Functional requirements',
        '<p>' + esc(G.frNote) + '</p>' +
        G.fr.map(function (grp) {
          return '<h3 class="h6 mt-3">§' + esc(grp[0]) + ' · ' + esc(grp[1]) + '</h3>' + ul(grp[2]);
        }).join('') +
        traceFor('4')) +

      specSection('s5', '5', 'Non-functional requirements',
        G.nfr.map(function (grp) {
          return '<h3 class="h6 mt-3">§' + esc(grp[0]) + '</h3>' + ul(grp[1]);
        }).join('') +
        box('note', 'Offline learning, §5.7',
          '<p class="mb-0">' + esc(G.offlineRule) + ' ' + esc(G.offlineNote) + '</p>') +
        traceFor('5')) +

      specSection('s6', '6', 'The technology baseline',
        '<p>' + esc(G.baselineRule) + '</p>' +
        table(['Layer', 'What the document names'], G.baseline) +
        box('note', 'No version is pinned anywhere in this document',
          '<p class="mb-0">' + esc(G.baselineNote) + '</p>') +
        traceFor('6')) +

      specSection('s7', '7', 'Course-platform entities',
        '<p>' + esc(G.entitiesRule) + '</p>' +
        '<p>' + esc(G.entitiesNote) + '</p>' +
        '<div class="chips">' + G.entities.map(function (e) {
          return '<span class="chip"><code>' + esc(e) + '</code></span>';
        }).join('') + '</div>' +
        traceFor('7')) +

      specSection('s8', '8', 'Assessment and certification',
        '<h3 class="h6">§8.1 — the weighted assessment</h3>' +
        table(['Category', 'Weight'], G.assessment) +
        '<p class="small">Total ' + esc(G.assessmentTotal) + '.</p>' +
        '<h3 class="h6 mt-3">§8.2 — the six certification levels</h3>' +
        table(['Level', 'Title', 'What it requires'], G.levels) +
        '<p class="small">' + esc(G.certRule) + '</p>' +
        box('warning', 'This edition issues nothing and remembers nothing',
          '<p class="mb-2">' + esc(G.certNote) + '</p><p class="mb-0">' + esc(G.certWarning) + '</p>') +
        traceFor('8')) +

      specSection('s9', '9', 'Review and quality',
        '<p>' + esc(G.reviewRule) + '</p>' +
        '<h3 class="h6 mt-3">The ten reviews the document requires</h3>' + ul(G.reviews) +
        box('warning', 'Not one of those reviews has happened',
          '<p class="mb-0">' + esc(G.reviewNote) + '</p>') +
        traceFor('9')) +

      specSection('s10', '10', 'The development roadmap',
        '<p>' + G.roadmap.length + ' phases.</p>' +
        table(['Phase', 'Name', 'Work'], G.roadmap.map(function (r) {
          return [r[0], r[1], raw(ul(r[2]))];
        })) +
        '<p class="small">' + esc(G.roadmapNote) + '</p>' +
        traceFor('10')) +

      specSection('s11', '11', 'Acceptance criteria',
        '<p>' + esc(G.acceptanceNote) + '</p>' +
        table(['Status', 'Criteria'], ['met', 'partial', 'unmet'].map(function (s) {
          return [raw(pill(s)), String(G.acceptCount(s))];
        })) +
        table(['Criterion', 'Status', 'Note'],
          G.acceptance.map(function (r) { return [r[0], raw(pill(r[1])), r[2]]; })) +
        traceFor('11')) +

      specSection('s12', '12', 'The final educational outcome',
        '<p>' + esc(G.finalVision) + '</p>' +
        '<h3 class="h6 mt-3">What the document says a graduate can do</h3>' +
        '<p>' + esc(G.finalOutcome) + '</p>' +
        box('warning', 'The qualifying clause matters more than the sentence it qualifies',
          '<p class="mb-0">' + esc(G.outcomeNote) + '</p>') +
        traceFor('12'));

    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'greenhouse') {
      var c = AR.param('c') && G.course(AR.param('c'));
      if (c) { coursePage(c); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'greenhouse-lesson') {
      var m = AR.param('id') && G.lesson(AR.param('id'));
      if (m) lessonPage(m);
      else {
        $('#content').addClass('container ar-page').html(
          crumbs([['Home', 'index.html'], ['Greenhouse IIMS Academy', 'greenhouse.html'], ['Lesson', '']]) +
          '<h1>Pick a lesson</h1>' +
          box('info', 'No lesson named',
            'This page needs a lesson id, for example ' +
            '<code>greenhouse-lesson.html?id=GHA-C01-01</code>. The full list of ' + G.lessonCount() +
            ' lessons is on the <a href="greenhouse.html?t=curriculum">curriculum tab</a>.'));
      }
    }
    if (page === 'greenhouse-projects') {
      var p = findProject(AR.param('id'));
      if (p) projectPage(p); else projectIndex();
    }
    if (page === 'greenhouse-spec') { $('#content').addClass('container-fluid'); specPage(); }
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
}(jQuery));
