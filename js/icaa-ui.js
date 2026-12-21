/* AgroRobot Academy — Industrial Communication and PLC Automation Academy (ICAA) pages.

   Four pages:
     industrial.html           overview, the fifteen schools, requirements, calculators, trace, references
     industrial-lesson.html    ?l=<slug> — one lesson under the thirteen headings clause 5 names
     industrial-projects.html  index and ?p=<slug|id>, with the generated engineering files
     industrial-spec.html      ICAA-SRS-001 v1.1 clause by clause, with what this edition did at each

   Content comes from js/data-icaa-srs.js, js/data-icaa.js and js/data-icaa-projects.js; the lesson
   rendering from js/icaa-lessons.js; the generated engineering files from js/icaa-engineering.js;
   and the verification record from js/data-icaa-builds.js.

   One structural note that matters for this academy. Most specifications this site has been given
   leave the shape of a lesson to the implementer, or state it twice and contradict themselves.
   ICAA-SRS-001 states it once, in clause 5, as thirteen numbered items. Every lesson page here is
   therefore rendered under exactly those thirteen headings, each labelled with its item number,
   rather than under this site's own nineteen-section standard. Where a lesson has nothing for one
   of the thirteen, the heading still appears and says why, because silently dropping a heading
   would misreport how much of clause 5 is answered. */
(function ($) {
  'use strict';
  var AR = window.AR, S = AR && AR.icaaSrs, G = AR && AR.icaa, esc = AR && AR.esc;
  if (!S || !G || !AR.icaaLesson) return;
  var L = AR.icaaLesson, H = L.h, P = AR.icaaProj, E = AR.icaaEng, B = AR.icaaBuild;
  var ul = H.ul, ol = H.ol, box = H.box, chips = H.chips;

  /* The lesson renderer's table escapes every cell, which is right inside a lesson, where every
     cell is prose. These pages need links, pills and code spans in cells, so this table takes a
     cell either as a string — escaped, exactly as before — or as raw(html), which is not. Nothing
     is ever emitted unescaped unless the call site said so. */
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
  function num(n) { return Number(n).toLocaleString('en-GB'); }

  var STATUS = {
    /* trace verdicts, as data-icaa-srs.js records them */
    built: ['Built here', 'ok'],
    reproduced: ['Reproduced here', 'ok'],
    partly: ['Partly', 'warn'],
    none: ['Not in this edition', 'muted'],
    /* acceptance verdicts, as the document numbers them */
    'met in this edition': ['Met', 'ok'],
    'partly met': ['Partly met', 'warn'],
    'taught, not built': ['Taught, not built', 'info'],
    'not met, and deliberately so': ['Not met, deliberately', 'muted'],
    /* build-record statuses */
    pass: ['Ran and passed', 'ok'],
    na: ['Could not be run here', 'muted'],
    fail: ['Failed', 'warn'],
    yes: ['Yes', 'ok'], no: ['No', 'muted']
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
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> &middot; ' +
      esc(lang) + (meta ? ' &middot; <span class="text-secondary">' + esc(meta) + '</span>' : '') +
      '</span><span class="text-nowrap"><button type="button" class="btn btn-sm btn-light" data-copy>' +
      '<i class="bi bi-clipboard"></i> Copy</button>' + AR.downloadBtnHtml(title) +
      '</span></div><pre><code>' + esc(src) + '</code></pre></div>';
  }
  function lineCount(s) { return num(String(s).split('\n').length) + ' lines'; }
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
  function icaaCalcs() {
    if (!AR.calc || !AR.calc.list) return [];
    return AR.calc.list.filter(function (c) { return c.id.indexOf('icaa-') === 0; });
  }
  function calcCaseCount() {
    return icaaCalcs().reduce(function (a, c) { return a + ((c.cases || []).length); }, 0);
  }
  function quizCount() {
    return G.lessons.reduce(function (a, l) { return a + ((l.quiz || []).length); }, 0);
  }
  function labCount() {
    return G.lessons.reduce(function (a, l) { return a + ((l.lab || []).length); }, 0);
  }
  function faultCount() {
    return G.lessons.reduce(function (a, l) { return a + ((l.faults || []).length); }, 0);
  }
  function hours(min) { return (Math.round(min / 6) / 10).toFixed(1); }
  /* A build is addressed by slug in a link, but an id is friendlier if somebody types one. */
  function findProject(key) {
    if (!key) return null;
    var p = P.project(key);
    if (p) return p;
    for (var i = 0; i < P.projects.length; i++) {
      if (P.projects[i].slug === key || P.projects[i].id === key) return P.projects[i];
    }
    return null;
  }
  function lessonLink(slug, text) {
    var l = G.lesson(slug);
    return '<a href="industrial-lesson.html?l=' + esc(slug) + '">' + esc(text || (l ? l.title : slug)) + '</a>';
  }

  /* The one notice that belongs on every page of this academy: what the document supplied, what
     this site wrote, and what nobody has measured. */
  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches ' +
    esc(S.doc.id) + ' v' + esc(S.doc.version) + ', <em>' + esc(S.doc.title) + '</em>, supplied ' +
    esc(S.source.supplied) + ' as an ' + esc(S.doc.status.toLowerCase()) + '. The document states ' +
    'its lesson structure once, in clause 5, as <strong>thirteen numbered items</strong>, so every ' +
    'lesson here is rendered under exactly those thirteen headings, each labelled with its item ' +
    'number &mdash; not under this site&rsquo;s own section standard. Clause 6 supplies ' +
    S.topicCount() + ' numbered topic lines across ' + S.schoolCount() + ' schools and no lesson text, ' +
    'so every explanation, figure, formula, worked example, exercise and question here was written ' +
    'for this site, and every number in them is either arithmetic you can repeat or a figure from a ' +
    'named source. <strong>Nothing here has been measured on a plant:</strong> no PLC has been ' +
    'programmed, no RS-485 segment has been wired, no radio has transmitted, and no timing, ' +
    'voltage, range or throughput figure anywhere on this site came from an instrument.</div>';

  var IDNOTE = box('note', 'Where the document number comes from',
    '<p class="mb-0">' + esc(S.idNote) + '</p>');

  /* ---------------------------------------------------------------- overview page */
  function hero() {
    return '<div class="hero"><div class="container-fluid px-0">' +
      '<p class="eyebrow mb-1">' + esc(S.doc.id) + ' v' + esc(S.doc.version) + '</p>' +
      '<h1 class="mb-2">Industrial Communication and PLC Automation Academy</h1>' +
      '<p class="lead mb-3">' + esc(G.course.strap) + '</p>' +
      chips([
        '<span class="chip"><i class="bi bi-mortarboard"></i> ' + G.schoolCount() + ' schools</span>',
        '<span class="chip"><i class="bi bi-diagram-3"></i> ' + G.chapterCount() + ' chapters</span>',
        '<span class="chip"><i class="bi bi-file-text"></i> ' + G.lessonCount() + ' lessons</span>',
        '<span class="chip"><i class="bi bi-clock"></i> ' + num(G.minutes()) + ' minutes, about ' + hours(G.minutes()) + ' hours</span>',
        '<span class="chip"><i class="bi bi-list-check"></i> ' + S.topicCount() + ' topic lines from clause 6</span>',
        '<span class="chip"><i class="bi bi-cpu"></i> ' + P.count + ' engineering builds</span>',
        '<span class="chip"><i class="bi bi-calculator"></i> ' + icaaCalcs().length + ' calculators</span>',
        '<span class="chip"><i class="bi bi-easel"></i> ' + L.diagramKinds.length + ' kinds of drawn figure</span>',
        '<span class="chip"><i class="bi bi-patch-question"></i> ' + quizCount() + ' knowledge checks</span>',
        '<span class="chip"><i class="bi bi-journal-text"></i> ' + S.refCount() + ' checked references</span>'
      ]) + '</div></div>';
  }

  function overviewTab() {
    return hero() + NOTICE +
      '<h2 id="purpose">Purpose</h2>' +
      '<p>' + esc(S.purpose) + '</p>' + ul(S.purposeDetail) +
      '<h2 id="scope">The ' + S.scope.length + ' fields it has to cover</h2>' +
      '<p>Clause 1.3 names these. They are the reason the curriculum starts at what a voltage is ' +
      'and ends at a commissioned plant with a safety case.</p>' + ul(S.scope) +
      '<h2 id="objectives">The ' + S.objectives.length + ' objectives</h2>' + ol(S.objectives) +
      '<h2 id="audience">Who it is for</h2>' + ul(S.audience) +
      '<h2 id="structure">The thirteen headings every lesson is built from</h2>' +
      '<p>' + esc(S.lessonStructureNote) + '</p>' +
      table(['Item', 'Heading', 'Where it comes from'],
        L.structure.map(function (sec, i) {
          return [String(sec.n), sec.title, raw(esc(S.lessonStructure[i]) +
            ' <span class="text-secondary small">' + esc(sec.clause) + '</span>')];
        })) +
      '<h2 id="definitions">Terms the document defines</h2>' +
      table(['Short form', 'What it stands for'], S.definitions) +
      '<h2 id="deployment">How the document expects it to be deployed</h2>' +
      ul(S.deploymentModes) +
      box('note', 'The clause this whole site is built around',
        '<p class="mb-0">' + esc(S.deploymentRule) + ' This site goes further than that clause ' +
        'asks: there is no server here at all. Every page is a file you open from the disk, every ' +
        'calculator runs in the browser, and nothing on any page fetches anything.</p>') +
      '<h3 class="h6">Environments it names</h3>' +
      '<div class="chips">' + S.environments.map(function (e) {
        return '<span class="chip">' + esc(e) + '</span>';
      }).join('') + '</div>' +
      '<h2 id="roles">The ' + S.roles.length + ' roles</h2>' +
      table(['Role', 'What the document gives it'], S.roles) +
      box('warning', 'This edition has no accounts and no roles',
        'There is no login on this site, nothing is stored about anyone, and no page knows who is ' +
        'reading it. The table above is what the document specifies for a platform with a server ' +
        'behind it, reproduced so the gap is visible rather than hidden.') +
      '<h2 id="cert">Certification levels</h2>' +
      '<p>' + esc(S.certCaveatNote) + '</p>' +
      table(['Level', 'Title', 'Schools', 'Covered here by'], S.certLevels.map(function (c) {
        return [String(c[0]), c[1], c[2], raw(c[3].map(function (slug) {
          var sc = G.school(slug);
          return sc ? '<a href="industrial.html?s=' + esc(sc.slug) + '">' + esc(sc.title) + '</a>' : esc(slug);
        }).join('<br>'))];
      })) +
      box('warning', 'Nothing is awarded here',
        '<p class="mb-0">' + esc(S.certCaveat) + ' This site issues no certificate of any kind, ' +
        'records no progress and recognises no achievement. Read the levels as a map of what the ' +
        'curriculum adds up to.</p>') +
      '<h2 id="assessment">The assessment weights the document suggests</h2>' +
      table(['Category', 'Weight'], S.assessment.map(function (a) {
        return [a[0], a[1] + '%'];
      })) +
      '<p class="small">' + esc(S.assessmentNote) + '</p>' +
      IDNOTE;
  }

  function curriculumTab() {
    var out = ['<h2>The fifteen schools</h2>',
      '<p>' + G.chapterCount() + ' chapters and ' + G.lessonCount() + ' lessons, about ' +
      hours(G.minutes()) + ' hours of reading. Every one of the ' + S.topicCount() + ' numbered topic ' +
      'lines clause 6 lists is carried into exactly one lesson and named inside it; those lines are ' +
      'the document&rsquo;s own, reproduced word for word. The figure beside each lesson is how ' +
      'many of the thirteen clause 5 headings carry real material rather than a note saying that ' +
      'heading has nothing for this lesson.</p>',
      box('note', 'Coverage is checked, not claimed',
        '<p class="mb-0">The curriculum data carries the topic index each lesson covers, and the ' +
        'site checks on load that the ' + S.topicCount() + ' lines are covered once each &mdash; no ' +
        'line dropped, no line counted twice. That check is <code>AR.icaa.coverageOk()</code>, and ' +
        'the <a href="tests.html">test page</a> fails if it ever returns false.</p>')];
    G.schools.forEach(function (sc) {
      out.push('<h3 id="' + esc(sc.slug) + '" class="mt-4"><a href="industrial.html?s=' + esc(sc.slug) +
        '">' + esc(sc.no) + '. ' + esc(sc.title) + '</a></h3>');
      out.push('<p class="small text-muted mb-2"><code>' + esc(sc.code) + '</code> &middot; clause ' +
        esc(sc.clause) + ' &middot; ' + sc.topicCount + ' topic lines &middot; ' + sc.chapters.length +
        ' chapters &middot; ' + sc.lessonCount + ' lessons &middot; ' + num(sc.minutes) + ' minutes</p>');
      out.push('<p>' + esc(sc.lead) + '</p>');
      sc.chapters.forEach(function (ch) {
        out.push('<p class="side-label mb-1">Chapter ' + ch.no + ' &middot; ' + esc(ch.title) + '</p>');
        out.push('<ol class="lesson-list">' + ch.lessons.map(function (l) {
          return '<li>' + lessonLink(l.slug) + '<span class="side-label">' + l.minutes +
            ' min &middot; ' + l.topics.length + ' topic lines &middot; ' + L.filled(l) +
            ' of 13 headings filled</span></li>';
        }).join('') + '</ol>');
      });
    });
    return out.join('');
  }

  function reqTab() {
    function group(title, intro, count, groups) {
      return '<h2 id="' + title.toLowerCase().replace(/[^a-z]+/g, '-') + '">' + esc(title) +
        ' <span class="text-secondary fw-normal">' + count + '</span></h2>' +
        (intro ? '<p>' + intro + '</p>' : '') +
        groups.map(function (g) {
          return '<h3 class="h6 mt-3">' + esc(g[0]) + ' <span class="text-secondary fw-normal small">' +
            g[1].length + '</span></h3>' +
            table(['Id', 'What it requires'], g[1].map(function (r) { return [code(r[0]), r[1]]; }));
        }).join('');
    }
    return '<h2>What the document actually asks for</h2>' +
      '<p>' + (S.frCount() + S.nfrCount() + S.dbrCount() + S.safCount() + S.trCount()) +
      ' numbered requirements in five families, reproduced here in the document&rsquo;s own words ' +
      'and with its own identifiers. They are reproduced rather than summarised because most of ' +
      'them describe a multi-user platform with a server, a database and accounts, and this site is ' +
      'none of those things. The honest way to show that is to put the requirement and what was ' +
      'done side by side, which is what the <a href="industrial.html?t=done">What was done</a> tab ' +
      'and the <a href="industrial-spec.html">specification page</a> do, clause by clause.</p>' +
      table(['Family', 'Identifiers', 'Count'], [
        ['Functional requirements', code('FR-001'), String(S.frCount())],
        ['Non-functional requirements', code('NFR-001'), String(S.nfrCount())],
        ['Database rules', code('DBR-001'), String(S.dbrCount())],
        ['Safety requirements', code('SAF-001'), String(S.safCount())],
        ['Testing requirements', code('TR-001'), String(S.trCount())]
      ]) +
      group('Functional requirements', 'Clauses 3 to 16, nineteen groups.', S.frCount(), S.fr) +
      group('Non-functional requirements', 'Clause 17, six groups.', S.nfrCount(), S.nfr) +
      group('Database rules', 'Clause 19.3.', S.dbrCount(), S.dbr) +
      group('Safety requirements', 'Clause 21. This is the family this site takes most seriously, ' +
        'because it is the one where getting it wrong hurts somebody.', S.safCount(), S.saf) +
      box('warning', 'The safety clause this site obeys literally',
        'SAF-004 says practical hazardous-voltage exercises shall be supervised. Every laboratory ' +
        'on this site is specified at extra-low voltage, on a bench, with nothing connected to a ' +
        'machine, and every lesson that touches mains or a motor drive says plainly that the work ' +
        'belongs to a qualified person and not to a reader following a web page.') +
      group('Testing requirements', 'Clause 23.1.', S.trCount(), S.tr) +
      '<h2 id="testcases">The ' + S.testCaseCount() + ' test conditions clause 23 names</h2>' +
      '<p>These are the fault conditions the document wants a simulator to reproduce. This edition ' +
      'has no simulator; what it has instead is a troubleshooting section in every lesson &mdash; ' +
      faultCount() + ' symptom, cause and action rows in all &mdash; and most of the conditions ' +
      'below appear in one of them.</p>' +
      S.testCases.map(function (g) {
        return '<h3 class="h6 mt-3">' + esc(g[0]) + '</h3>' +
          '<div class="chips">' + g[1].map(function (t) {
            return '<span class="chip">' + esc(t) + '</span>';
          }).join('') + '</div>';
      }).join('');
  }

  function platformTab() {
    return '<h2>The platform the document specifies</h2>' +
      '<p>Clauses 18 to 22 and 24 describe a Next.js front end, a Node.js API, a MySQL or SQLite ' +
      'database, a hardware gateway and a local AI service. This site is a folder of static files ' +
      'with no build step, no server and no database. Everything below is the document&rsquo;s own ' +
      'specification, reproduced so that a reader can see exactly which parts of it this edition ' +
      'answers and which it does not.</p>' +
      '<h3 id="hardware">Hardware the laboratory needs</h3>' +
      '<p>' + S.hardwareCount() + ' items in ' + S.hardware.length + ' groups.</p>' +
      S.hardware.map(function (g) {
        return '<h4 class="h6 mt-3">' + esc(g[0]) + ' <span class="text-secondary fw-normal small">' +
          g[1].length + '</span></h4><div class="chips">' + g[1].map(function (i) {
            return '<span class="chip">' + esc(i) + '</span>';
          }).join('') + '</div>';
      }).join('') +
      box('warning', 'None of that hardware is here',
        'Not one item on those lists is present on the machine that generated this site. The seven ' +
        '<a href="industrial-projects.html">engineering builds</a> are dimensioned against a ' +
        'reference bench made of a subset of it, and that bench is a teaching figure: it has never ' +
        'been assembled.') +
      '<h3 id="stack">The technology stack</h3>' +
      table(['Layer', 'What the document names'], S.stack) +
      '<p class="small">' + esc(S.stackNote) + '</p>' +
      '<h3 id="db">Database</h3>' + ul(S.dbTech) +
      '<p class="small">' + esc(S.dbAbstraction) + '</p>' +
      '<h4 class="h6">The ' + S.tableCount() + ' tables, in ' + S.tables.length + ' groups</h4>' +
      S.tables.map(function (g) {
        return '<p class="mb-1"><strong class="small">' + esc(g[0]) + '</strong></p>' +
          '<div class="chips">' + g[1].map(function (t) {
            return '<span class="chip"><code>' + esc(t) + '</code></span>';
          }).join('') + '</div>';
      }).join('') +
      '<h3 id="api">API</h3>' +
      '<p>Base path <code>' + esc(S.apiBase) + '</code>, ' + S.apiModules.length + ' modules.</p>' +
      '<div class="chips">' + S.apiModules.map(function (m) {
        return '<span class="chip">' + esc(m) + '</span>';
      }).join('') + '</div>' +
      '<p class="small mt-2">' + esc(S.apiRealtime) + '</p>' +
      '<h3 id="gateway">The hardware gateway</h3>' +
      '<p>' + esc(S.gatewayRule) + '</p>' + ul(S.gateway) +
      '<h3 id="interfaces">Interfaces</h3>' +
      '<div class="row g-3"><div class="col-md-6">' +
      '<h4 class="h6">User interface screens</h4>' + ul(S.uiScreens) +
      '<h4 class="h6 mt-3">Hardware interfaces</h4>' + ul(S.hwInterfaces) +
      '</div><div class="col-md-6">' +
      '<h4 class="h6">Software interfaces</h4>' + ul(S.swInterfaces) +
      '<h4 class="h6 mt-3">Communication interfaces</h4>' + ul(S.commInterfaces) +
      '</div></div>' +
      '<h3 id="trees">The two directory trees the document draws</h3>' +
      '<p class="small">' + esc(S.treeNote) + '</p>' +
      '<div class="row g-3"><div class="col-md-6">' +
      codeBox('frontend/', 'Directory tree', S.frontendTree.join('\n')) +
      '</div><div class="col-md-6">' +
      codeBox('backend/', 'Directory tree', S.backendTree.join('\n')) +
      '</div></div>' +
      '<h3 id="roadmap">The ' + S.roadmap.length + '-phase roadmap</h3>' +
      '<p>' + S.roadmapStepCount() + ' steps in all.</p>' +
      table(['Phase', 'Name', 'Work'], S.roadmap.map(function (r) {
        return [r[0], r[1], raw(ul(r[2]))];
      })) +
      '<h3 id="deliverables">The ' + S.deliverables.length + ' deliverables</h3>' +
      table(['Id', 'Document'], S.deliverables.map(function (d) {
        return [code(d[0]), d[1]];
      })) +
      '<h3 id="constraints">Constraints</h3>' + ul(S.constraints) +
      '<h3 id="expansion">Future expansion the document lists</h3>' +
      '<div class="chips">' + S.expansion.map(function (e) {
        return '<span class="chip">' + esc(e) + '</span>';
      }).join('') + '</div>' +
      '<p class="small mt-2">None of those is taught here. They are listed because the document ' +
      'lists them, and because a reader deciding whether this academy covers CAN bus or PROFINET ' +
      'deserves a straight answer, which is no.</p>' +
      '<h3 id="docs">Documentation the document requires</h3>' + ul(S.docs) +
      '<p class="small">' + esc(S.docsRule) + '</p>';
  }

  function calcTab() {
    var list = icaaCalcs();
    return '<h2>The ' + list.length + ' industrial calculators</h2>' +
      '<p>Each one is referenced by at least one lesson or build, and each carries its own ' +
      'assumptions and reference cases. The ' + calcCaseCount() + ' reference cases were computed ' +
      'first by an independent Python implementation of the same published relation, then compared ' +
      'value by value against the figures stored here, and they are re-checked by this ' +
      'site&rsquo;s own <a href="tests.html">test page</a> every time it is opened. A calculator ' +
      'that silently changes behaviour fails a test rather than quietly giving a new answer.</p>' +
      box('note', 'Three of them are anchored to a published worked example',
        '<p class="mb-0">The CRC-16 calculator reproduces the worked example in the Modbus ' +
        'specification itself &mdash; the request <code>11 03 00 6B 00 03</code> and its check ' +
        'field &mdash; so a wrong polynomial or a wrong byte order fails immediately rather than ' +
        'producing a plausible number. The time-on-air calculator reproduces the published ' +
        'figure for a 51-byte payload at spreading factor 12 on 125 kHz, 2465.792 ms. The PID ' +
        'calculator reproduces the Ziegler&ndash;Nichols gains from the original 1942 paper. ' +
        'Everything else is arithmetic on relations named in the lesson that uses it.</p>') +
      box('warning', 'A calculator is arithmetic, not advice',
        'Every figure these produce is arithmetic on numbers you type. None of them has been ' +
        'validated against a plant, and none of them replaces an electrician, a controls engineer ' +
        'or a functional safety assessor. Where a relation has more than one published form, the ' +
        'calculator names the form it uses.') +
      table(['Calculator', 'What it assumes', 'Reference cases'], list.map(function (c) {
        return [raw('<a href="tools.html#calc-' + esc(c.id) + '">' + esc(c.title) + '</a>'),
          (c.assumptions && c.assumptions[0]) || '', String((c.cases || []).length)];
      })) +
      '<h2 id="crosscheck">The same arithmetic, three times over</h2>' +
      '<p>The seven builds each carry a portable C++ core that does the same arithmetic as these ' +
      'calculators, and a Python recording service that does it a third time. Agreement between ' +
      'the three is checked rather than assumed, and the check found three real disagreements, all ' +
      'of which were defects in the engineering code rather than in the calculators:</p>' +
      ol(['A Modbus transaction needs <em>two</em> silent intervals of three and a half characters, ' +
        'not one &mdash; one before the request and one after the response. The core was computing ' +
        '52.2396 ms where the calculator gave 56.25 ms, and the calculator was right.',
        'The shortest input pulse a scanning controller is certain to see is twice the scan time, ' +
        'not the input filter plus one scan. The core gave 5.02 ms where the right answer is 4.04 ms.',
        'The idle differential on a biased segment with no receivers connected was being computed ' +
        'through a one-gigaohm stand-in resistance rather than through the terminators alone, ' +
        'which perturbed the answer in the eighth significant figure.']) +
      '<p>After those three fixes the cross-check runs ' +
      '<strong>18 comparisons with no disagreements</strong>, and the ' +
      num(B.totals.selfTestChecks) + ' self-test checks inside the Python services &mdash; which ' +
      'embed the same expected values &mdash; ran with ' + B.totals.selfTestFailures +
      ' failures. That is three independent implementations agreeing, which is worth more than any ' +
      'one of them being asserted to be correct.</p>' +
      '<h2 id="figures">Figures</h2>' +
      '<p>Every lesson carries a figure, drawn as SVG from the numbers that lesson states, in one ' +
      'of ' + L.diagramKinds.length + ' kinds. Nothing is a photograph and nothing is a bitmap: ' +
      'each is generated from data when the page opens, so a figure cannot disagree with the text ' +
      'beside it.</p>' +
      '<div class="chips">' + L.diagramKinds.map(function (k) {
        return '<span class="chip"><code>' + esc(k) + '</code></span>';
      }).join('') + '</div>';
  }

  function doneTab() {
    var tc = {};
    S.trace.forEach(function (r) { tc[r[2]] = (tc[r[2]] || 0) + 1; });
    return '<h2>Clause by clause, what was done</h2>' +
      '<p>' + S.trace.length + ' rows, one per clause of the specification that asks for something. ' +
      'The verdict is the honest one. Nothing is marked built because it was attempted, and six ' +
      'clauses are marked as not answered at all, because they are not.</p>' +
      table(['Verdict', 'Clauses'], ['built', 'reproduced', 'partly', 'none'].map(function (k) {
        return [raw(pill(k)), String(tc[k] || 0)];
      })) +
      table(['Clause', 'What this edition did', 'Verdict'], S.trace.map(function (r) {
        return [r[0], r[1], raw(pill(r[2]))];
      })) +
      '<h2 id="acceptance">The ' + S.acceptance.length + ' acceptance criteria</h2>' +
      '<p>Clause 25 of the document. Each row below is the criterion as the document states it, the ' +
      'verdict, and the reason for that verdict. Twelve are partly met, three are not met and said ' +
      'so deliberately, and the reasons say which part is missing rather than how much was done.</p>' +
      table(['Verdict', 'Criteria'],
        ['met in this edition', 'partly met', 'taught, not built', 'not met, and deliberately so']
          .map(function (v) { return [raw(pill(v)), String(S.acceptanceBy(v).length)]; })) +
      table(['#', 'Criterion', 'Verdict', 'Why'], S.acceptance.map(function (a) {
        return [String(a[0]), a[1], raw(pill(a[2])), a[3]];
      })) +
      '<h2 id="review">What the document is strict about, and what this edition still lacks</h2>' +
      ul(S.review) +
      '<h2 id="build">What was actually run</h2>' +
      '<p>The seven engineering builds emitted ' + B.totals.files + ' files, ' +
      num(B.totals.lines) + ' lines and ' + num(B.totals.bytes) + ' bytes. Of ' + B.totals.steps +
      ' recorded steps, <strong>' + B.totals.ran + ' ran</strong> and <strong>' + B.totals.na +
      ' could not be run</strong> because the tool is not installed on this machine, with ' +
      B.totals.failures + ' failures. The full record, step by step and file by file, is on the ' +
      '<a href="industrial-projects.html">builds pages</a>.</p>' +
      table(['Measure', 'Result'], [
        ['Compile runs of the control cores with avr-g++', String(B.totals.compiles)],
        ['Self-test checks inside the recording services', num(B.totals.selfTestChecks)],
        ['Self-test failures', String(B.totals.selfTestFailures)],
        ['Rows offered to the databases', num(B.totals.rowsOffered)],
        ['Rows stored', num(B.totals.rowsStored)],
        ['Duplicate rows refused on replay', num(B.totals.rowsRefused)],
        ['SHA-256 mismatches between Python and this site', String(B.totals.hashMismatches)]
      ]) +
      box('warning', 'What none of that proves',
        'It proves the files parse, compile and run on a desktop, and that the arithmetic inside ' +
        'them agrees with three independent implementations. It proves nothing about a plant. No ' +
        'file here has been flashed to a board, no segment has been wired, no radio has ' +
        'transmitted, and no electrician, controls engineer or safety assessor has read a line of ' +
        'it.');
  }

  function refsTab() {
    return '<h2>References</h2>' +
      '<p>' + esc(S.refNote) + '</p>' +
      '<ol class="tight">' + S.refs.map(function (r) { return H.refItem(r.id); }).join('') + '</ol>';
  }

  function overview() {
    $('#content').html(
      crumbs([['Home', 'index.html'], ['Industrial Automation Academy', '']]) +
      tabs([['overview', 'Overview', 'bi-info-circle'],
        ['curriculum', 'Curriculum', 'bi-journals'],
        ['req', 'Requirements', 'bi-list-check'],
        ['platform', 'Platform', 'bi-hdd-network'],
        ['calc', 'Calculators and figures', 'bi-calculator'],
        ['done', 'What was done', 'bi-clipboard-check'],
        ['refs', 'References', 'bi-journal-text']]) +
      '<div class="tab-content">' +
      pane('overview', overviewTab(), true) +
      pane('curriculum', curriculumTab()) +
      pane('req', reqTab()) +
      pane('platform', platformTab()) +
      pane('calc', calcTab()) +
      pane('done', doneTab()) +
      pane('refs', refsTab()) +
      '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- school page */
  function schoolSide(active) {
    return '<div class="side-label">The fifteen schools</div><ol class="lesson-list">' +
      G.schools.map(function (o) {
        return '<li><a href="industrial.html?s=' + esc(o.slug) + '"' +
          (active && o.slug === active ? ' class="fw-semibold"' : '') + '>' + esc(o.title) + '</a>' +
          '<span class="side-label">' + esc(o.code) + ' &middot; ' + o.lessonCount + ' lessons</span></li>';
      }).join('') + '</ol>';
  }

  function schoolPage(sc) {
    var builds = P.projects.filter(function (p) {
      return (p.lessons || []).some(function (slug) {
        var l = G.lesson(slug); return l && l.school === sc.slug;
      });
    });
    var first = sc.chapters[0] && sc.chapters[0].lessons[0];
    var main = crumbs([['Home', 'index.html'], ['Industrial Automation Academy', 'industrial.html'],
      [sc.title, '']]) +
      '<h1 class="mb-1">' + esc(sc.no) + '. ' + esc(sc.title) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(sc.code) + '</code> &middot; clause ' +
      esc(sc.clause) + ' of ' + esc(S.doc.id) + ' &middot; ' + sc.topicCount + ' topic lines &middot; ' +
      sc.chapters.length + ' chapters &middot; ' + sc.lessonCount + ' lessons &middot; ' +
      num(sc.minutes) + ' minutes</p>' +
      '<p class="lead">' + esc(sc.lead) + '</p>' +
      (sc.note ? box('note', 'About this school', '<p class="mb-0">' + esc(sc.note) + '</p>') : '') +
      (first && first.fig ? '<h2>The figure this school opens with</h2>' + L.diagram(first.fig) +
        '<p class="small text-muted">It belongs to ' + lessonLink(first.slug) + '. Each of the ' +
        sc.lessonCount + ' lessons below carries a figure of its own.</p>' : '') +
      '<h2>Chapters and lessons</h2>' +
      sc.chapters.map(function (ch) {
        return '<h3 class="h6 mt-3">Chapter ' + ch.no + ' &middot; ' + esc(ch.title) + '</h3>' +
          '<ol class="lesson-list">' + ch.lessons.map(function (l) {
            return '<li>' + lessonLink(l.slug) + '<span class="side-label">' + l.minutes +
              ' min &middot; ' + l.topics.length + ' topic lines &middot; ' +
              (l.quiz || []).length + ' knowledge checks &middot; ' + L.filled(l) +
              ' of 13 headings filled</span>' +
              '<div class="small text-secondary">' + esc(l.summary) + '</div></li>';
          }).join('') + '</ol>';
      }).join('') +
      '<h2>The topic lines clause ' + esc(sc.clause) + ' lists</h2>' +
      '<p>The document&rsquo;s own numbered lines, reproduced word for word, grouped by the lesson ' +
      'that covers them. All ' + sc.topicCount + ' of them are covered.</p>' +
      sc.chapters.map(function (ch) {
        return ch.lessons.map(function (l) {
          return '<h3 class="h6 mt-3">' + lessonLink(l.slug) + '</h3>' + ul(l.topics);
        }).join('');
      }).join('') +
      (sc.projects && sc.projects.length
        ? '<h2>' + esc(sc.projectLabel || 'Projects the document names for this school') + '</h2>' +
          ul(sc.projects) +
          '<p class="small">Those are the document&rsquo;s own project titles for this school. This ' +
          'edition does not build them one for one; it builds ' + P.count + ' engineering projects ' +
          'that cut across the schools, and each one says which lessons teach it.</p>'
        : '') +
      (builds.length
        ? '<h2>Builds that draw on this school</h2><ul class="tight">' + builds.map(function (p) {
          return '<li><a href="industrial-projects.html?p=' + esc(p.slug) + '"><i class="bi ' +
            esc(p.icon) + '"></i> ' + esc(p.name) + '</a> <span class="text-secondary small">' +
            esc(p.id) + ' &middot; ' + esc(p.kind) + '</span></li>';
        }).join('') + '</ul>'
        : '');
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' +
      schoolSide(sc.slug) + '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- lesson page */
  function lessonPage(l) {
    var sc = G.school(l.school), secs = L.sections(l), f = L.filled(l);
    var builds = P.forLesson(l.slug) || [];
    var side = '<div class="side-label">The thirteen headings &middot; ' + f + ' filled</div>' +
      '<ol class="lesson-list">' + secs.map(function (s) {
        return '<li><a href="#' + s.id + '"' + (s.filled ? '' : ' class="text-muted"') + '>' +
          esc(s.title) + '</a><span class="side-label">item ' + s.n + ' of thirteen</span></li>';
      }).join('') + '</ol>' +
      '<div class="side-label mt-3">In ' + esc(sc ? sc.title : '') + '</div><ol class="lesson-list">' +
      sc.chapters.map(function (ch) {
        return ch.lessons.map(function (o) {
          return '<li><a href="industrial-lesson.html?l=' + esc(o.slug) + '"' +
            (o.slug === l.slug ? ' class="fw-semibold"' : '') + '>' + esc(o.title) + '</a></li>';
        }).join('');
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Industrial Automation Academy', 'industrial.html'],
      [sc ? sc.title : 'School', 'industrial.html?s=' + (sc ? sc.slug : '')],
      ['Chapter ' + l.chapterNo, 'industrial.html?s=' + (sc ? sc.slug : '')], [l.title, '']]) +
      '<h1 class="mb-1">' + esc(l.title) + '</h1>' +
      '<p class="small text-secondary mb-3">Lesson ' + l.no + ' of ' + G.lessonCount() +
      ' &middot; <code>' + esc(l.schoolCode) + '</code> ' + esc(l.schoolTitle) +
      ' &middot; chapter ' + l.chapterNo + ', ' + esc(l.chapter) + ' &middot; clause ' +
      esc(l.clause) + ' &middot; ' + l.minutes + ' minutes &middot; ' + l.topics.length +
      ' topic lines</p>' +
      '<p class="lead">' + esc(l.summary) + '</p>' +
      (builds.length
        ? '<p class="small">Builds that use this lesson: ' + builds.map(function (p) {
          return '<a href="industrial-projects.html?p=' + esc(p.slug) + '">' + esc(p.name) + '</a>';
        }).join(', ') + '.</p>'
        : '') +
      secs.map(function (s) {
        return '<section class="panel mb-3" id="' + s.id + '">' +
          '<div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">' +
          '<h2 class="h5 mb-0">' + s.n + '. ' + esc(s.title) + '</h2>' +
          '<span class="side-label">' + esc(s.clause) + '</span></div>' + s.html + '</section>';
      }).join('') +
      '<nav class="d-flex justify-content-between gap-2 my-3">' +
      (l.prev ? '<a class="btn btn-light" href="industrial-lesson.html?l=' + esc(l.prev.slug) +
        '"><i class="bi bi-arrow-left"></i> ' + esc(l.prev.title) + '</a>'
        : '<span></span>') +
      (l.next ? '<a class="btn btn-light ms-auto" href="industrial-lesson.html?l=' + esc(l.next.slug) +
        '">' + esc(l.next.title) + ' <i class="bi bi-arrow-right"></i></a>'
        : '') +
      '</nav>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- build index */
  function benchBox() {
    var keys = [['supply', 'Supply'], ['segment', 'The RS-485 segment'], ['boards', 'Controllers'],
      ['radios', 'Radios'], ['host', 'Host'], ['plc', 'PLC']];
    return box('note', 'The reference bench these seven builds are dimensioned against',
      table(['', ''], keys.map(function (k) { return [k[1], P.bench[k[0]]]; })) +
      '<p class="small mb-0"><strong>' + esc(P.bench.note) + '</strong></p>');
  }

  function buildIndex() {
    var t = P.totals();
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Industrial Automation Academy', 'industrial.html'],
        ['Builds', '']]) +
      '<h1 class="mb-1">Seven engineering builds</h1>' +
      '<p class="lead">One for each thing this academy claims a learner can do: terminate and bias ' +
      'a segment, speak Modbus and get the check field right, close a radio link and know its ' +
      'margin, schedule uplinks inside a duty-cycle limit, run a deterministic scan, hold a loop ' +
      'and drop to a safe state, and keep the record afterwards. Every artefact on these pages ' +
      '&mdash; the panel macro, the netlist, the simulation deck, the control core, the firmware, ' +
      'the recording service, the register map, the bill of materials &mdash; is generated from ' +
      'that build&rsquo;s own channel list, so none of them can contradict another.</p>' +
      box('warning', 'Teaching designs, not construction drawings',
        'Nothing here has been built, wired, powered, flashed or installed. No file has been read ' +
        'by an electrician, a controls engineer or a safety assessor, and no PLC, segment, radio or ' +
        'sensor exists anywhere in this project. Each build page states, artefact by artefact, ' +
        'which tool has and has not read it.') +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr>' +
      '<th>Build</th><th>What it proves</th><th>Type</th><th>Level</th><th>Time</th>' +
      '<th class="text-center">In</th><th class="text-center">Out</th>' +
      '<th class="text-center">Steps</th><th class="text-center">Tests</th>' +
      '<th class="text-center">Files</th></tr></thead><tbody>' +
      P.projects.map(function (p) {
        var r = B.forProject(p.id);
        return '<tr><td class="fw-semibold"><a href="industrial-projects.html?p=' + esc(p.slug) +
          '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' +
          '<div class="small text-secondary"><code>' + esc(p.id) + '</code></div></td>' +
          '<td class="small">' + esc(p.cap) + '</td><td class="small">' + esc(p.kind) + '</td>' +
          '<td class="small">' + esc(p.level) + '</td><td class="small">' + esc(p.weeks) + '</td>' +
          '<td class="text-center small">' + (p.ch || []).length + '</td>' +
          '<td class="text-center small">' + (p.out || []).length + '</td>' +
          '<td class="text-center small">' + p.steps.length + '</td>' +
          '<td class="text-center small">' + p.tests.length + '</td>' +
          '<td class="text-center small">' + (r ? r.files.length : 0) + '</td></tr>';
      }).join('') +
      '<tr class="table-light fw-semibold"><td>' + t.projects + ' builds</td><td colspan="4"></td>' +
      '<td class="text-center small">' + t.channels + '</td>' +
      '<td class="text-center small">' + t.outputs + '</td>' +
      '<td class="text-center small">' + t.steps + '</td>' +
      '<td class="text-center small">' + t.tests + '</td>' +
      '<td class="text-center small">' + B.totals.files + '</td></tr>' +
      '</tbody></table></div>' +
      '<p class="small">Across the seven: ' + t.decisions + ' recorded design decisions, ' +
      t.parts + ' bill-of-materials lines, and ' + t.limits + ' stated limits &mdash; the things ' +
      'each build cannot do, written down by the build itself rather than left for a reader to ' +
      'discover.</p>' +
      benchBox() +
      '<h2 class="mt-4">What was actually run</h2>' +
      '<p>' + B.totals.files + ' files were emitted across the seven builds, ' + num(B.totals.lines) +
      ' lines and ' + num(B.totals.bytes) + ' bytes in all, on ' + esc(B.when) + '. Of ' +
      B.totals.steps + ' build steps, <strong>' + B.totals.ran + ' ran</strong> and <strong>' +
      B.totals.na + ' could not be run</strong> because the tool is not installed on the machine ' +
      'that generated them. There were ' + B.totals.failures + ' failures.</p>' +
      table(['Measure', 'Result'], [
        ['Control cores compiled with avr-g++', String(B.totals.compiles)],
        ['Self-test checks run inside the recording services', num(B.totals.selfTestChecks)],
        ['Self-test failures', String(B.totals.selfTestFailures)],
        ['Rows offered to the databases', num(B.totals.rowsOffered)],
        ['Rows stored', num(B.totals.rowsStored)],
        ['Duplicate rows refused on replay', num(B.totals.rowsRefused)],
        ['Uplinks scheduled against the duty-cycle limit', num(B.totals.uplinksScheduled)],
        ['Uplinks the scheduler permitted', num(B.totals.uplinksSent)],
        ['Rows copied by the backup check', num(B.totals.backupRows)],
        ['Backup mismatches', String(B.totals.backupMismatches)],
        ['SHA-256 mismatches between Python and this site', String(B.totals.hashMismatches)]
      ]) +
      '<h2>The machine that generated them</h2>' +
      table(['', ''], [
        ['Operating system', B.host.os],
        ['Python', B.host.python],
        ['C++ compiler for the target', B.host.avr],
        ['Shell', B.host.shell]
      ]) +
      box('warning', 'What is not on that machine',
        '<p class="mb-0">' + esc(B.host.absent) + '. Every step that needed one of those is ' +
        'recorded as not run, with the reason, rather than quietly omitted. That is why ' +
        B.totals.na + ' of the ' + B.totals.steps + ' steps carry no result.</p>') +
      box('note', 'The compile harness was tested for blindness',
        'A compiler that is never invoked and a compiler that always succeeds look the same from ' +
        'the outside. Before the ' + B.totals.compiles + ' compile runs were trusted, a deliberate ' +
        'error was injected into a core signature and the harness was run again; it reported ' +
        '<code>error: expected initializer before &lsquo;BROKEN&rsquo;</code> and the step failed. ' +
        'The passes above therefore mean something.')
    );
    scrollToHash();
  }

  /* ---------------------------------------------------------------- one build */
  function buildOverviewTab(p, c) {
    return '<p class="lead">' + esc(p.about) + '</p>' +
      table(['Property', 'Value'], [
        ['Build id', code(p.id)],
        ['Drawing prefix', code(c.prefix)],
        ['What it proves', p.cap],
        ['Type', p.kind],
        ['Level', p.level],
        ['Indicative time', p.weeks],
        ['Controller', c.board.name],
        ['Artefact version', c.version + ', design revision ' + c.revision],
        ['Input channels', String((p.ch || []).length)],
        ['Outputs', String((p.out || []).length)],
        ['Generated files', String(E.files(c).length)]
      ]) +
      '<h3>What each channel is for</h3>' +
      table(['Key', 'Kind', 'What it is connected to', 'What it means'],
        (p.ch || []).map(function (r) { return [code(r[0]), code(r[1]), r[2], r[3]]; })) +
      ((p.out || []).length
        ? '<h3>Outputs</h3>' + table(['Key', 'Kind', 'What it drives', 'What one activation means'],
          p.out.map(function (o) { return [code(o[0]), code(o[1]), o[2], o[3]]; }))
        : '') +
      '<h3>Design decisions</h3>' +
      '<p>' + p.design.length + ' of them, each with the reason. A decision without a reason is a ' +
      'preference, and a preference in an industrial design is how a plant gets a fault nobody can ' +
      'explain.</p>' +
      table(['Topic', 'The decision', 'Why'], p.design) +
      '<h3>Build steps</h3>' +
      table(['Step', 'What it involves'], p.steps.map(function (s, i) {
        return [String(i + 1) + '. ' + s[0], s[1]];
      })) +
      '<h3>Acceptance tests</h3>' +
      table(['Test', 'Pass condition', 'Why it matters'], p.tests) +
      box('warning', 'None of these tests has been run',
        'The tests above are the tests this build <em>would</em> have to pass. Nothing has been ' +
        'constructed, so none of them has been performed and no result exists for any of them. ' +
        'What has been run is in the <em>Verification</em> tab, and it is about files, not about ' +
        'hardware.') +
      '<h3>Safety</h3>' + ul(p.safety) +
      '<h3>What this build cannot do</h3>' +
      '<p>Stated by the build itself, so a reader does not have to infer it.</p>' + ul(p.limits) +
      (p.calc && p.calc.length
        ? '<h3>Calculators this build uses</h3><div class="chips">' +
          p.calc.map(function (id) { return H.calcChip(id); }).join('') + '</div>'
        : '') +
      (p.lessons && p.lessons.length
        ? '<h3>Lessons that teach it</h3><ul class="tight">' + p.lessons.map(function (slug) {
          var l = G.lesson(slug);
          return '<li>' + lessonLink(slug) + (l ? ' <span class="text-secondary small">' +
            esc(l.schoolTitle) + '</span>' : '') + '</li>';
        }).join('') + '</ul>'
        : '') +
      (p.srs && p.srs.length
        ? '<h3>Requirements it answers</h3><div class="chips">' + p.srs.map(function (id) {
          return '<span class="chip"><code>' + esc(id) + '</code></span>';
        }).join('') + '</div>' +
          '<p class="small">Those identifiers are the document&rsquo;s own. Answering a requirement ' +
          'here means a learner who does this build does the thing the requirement describes; it ' +
          'does not mean the platform feature behind the requirement exists on this site.</p>'
        : '');
  }

  function panelTab(p, c) {
    return '<h3>Panel layout</h3>' +
      '<p>A parametric DIN-rail layout as a FreeCAD macro: ' + c.panel.modules +
      ' modules on ' + c.panel.rail + ' mm of rail, with the clearances the layout rules in the ' +
      'file state. The module widths and the rail length are the macro&rsquo;s own variables, so ' +
      'changing one in the file changes the layout; nothing here is a separate transcription that ' +
      'could drift from the code.</p>' +
      codeBox(c.panel.file, 'Python (FreeCAD macro)', c.panel.src, lineCount(c.panel.src)) +
      box('warning', 'FreeCAD has never opened this file',
        'It was byte-compiled as Python, which proves it parses. No solid has been produced from ' +
        'it, no interference has been checked and no drawing has been generated. The dimensions ' +
        'are arithmetically consistent with the module list and with each other, and that is the ' +
        'whole of the claim.');
  }

  function pcbTab(p, c) {
    return '<h3>Electronics</h3>' +
      '<p>A KiCad-format netlist with ' + c.pcb.comps.length + ' components on ' +
      c.pcb.nets.length + ' nets and ' + c.pcb.nodes + ' nodes, generated from the channel list. ' +
      'Every component below appears in the netlist and every net node names a component that ' +
      'exists, because the tables and the file are built from one structure.</p>' +
      table(['Ref', 'Value', 'Footprint', 'What it is'],
        c.pcb.comps.map(function (k) { return [code(k.ref), k.value, code(k.footprint), k.note]; })) +
      '<h3>Nets</h3>' +
      '<div class="chips">' + c.pcb.nets.map(function (n) {
        return '<span class="chip"><code>' + esc(n) + '</code></span>';
      }).join('') + '</div>' +
      '<h3>Pin assignment</h3>' +
      '<p>The ' + esc(c.board.name) + ' has a fixed pin budget, and the generator allocates against ' +
      'it rather than against a wish list: it refuses to put an analogue channel on a digital-only ' +
      'pin, and it reports a conflict rather than emitting a netlist that cannot be wired.</p>' +
      table(['Pin', 'Signal', 'Role', 'Why that pin'],
        c.pins.map(function (r) { return [code(r.pin), r.signal, r.role, r.why]; })) +
      ((c.pins.conflicts && c.pins.conflicts.length)
        ? box('warning', 'The allocator could not place everything on this build',
          table(['Signal', 'Role', 'What went wrong'], c.pins.conflicts))
        : box('note', 'No pin is claimed twice on this build',
          'The allocator hands out only pins that nothing has taken, and when the pool is empty it ' +
          'records that the build exceeds the part&rsquo;s budget instead of wrapping around. For ' +
          'this build it placed every signal with nothing left over to report. An earlier version ' +
          'of the allocator did wrap around, and five of the seven builds carried a pin claimed ' +
          'twice as a result; this check is what found it, and the ' +
          '<a href="tests.html">test page</a> now fails if it ever happens again. The two shared ' +
          'rows that remain &mdash; the I2C pair and the single hardware serial port &mdash; are ' +
          'properties of the silicon, and the row says how many devices share them.')) +
      '<h3>Field wiring</h3>' +
      table(['From', 'To', 'Kind', 'Conductor and interface', 'What travels on it'],
        c.wiring.map(function (w) { return [w.from, w.to, code(w.kind), w.cond, w.why]; })) +
      codeBox(c.pcb.file, 'KiCad netlist (S-expression)', c.pcb.netlist, lineCount(c.pcb.netlist)) +
      box('warning', 'KiCad has never opened this file',
        'What was checked is that the parentheses balance and that every net node names a component ' +
        'present in the component list. No footprint has been verified to exist in any library, no ' +
        'electrical rule check has been run, and no board has been laid out or manufactured.');
  }

  function simTab(p, c) {
    return '<h3>Simulation deck</h3>' +
      '<p>An ngspice deck for the ' + esc(c.sim.kind) + ' part of this build&rsquo;s front end.</p>' +
      table(['Where the number comes from', 'The number'], c.sim.steps) +
      codeBox(c.sim.file, 'SPICE netlist', c.sim.spice, lineCount(c.sim.spice)) +
      box('warning', 'ngspice is not installed on the machine that generated this deck',
        'The deck has never been simulated. Every expected value above was computed by hand from ' +
        'the component values in the deck, and the table says so for each one. A deck that has not ' +
        'been run can still contain a node that is never connected; nothing here rules that out.');
  }

  function coreTab(p, c) {
    return '<h3>Portable control core</h3>' +
      '<p>The arithmetic and the decision logic as plain C++ with no hardware in it, so it can be ' +
      'compiled for the controller and read on a desktop. ' + c.core.fns.length + ' functions, of ' +
      'which the shared arithmetic is identical across all seven builds and the rest are this ' +
      'build&rsquo;s own decisions.</p>' +
      '<div class="chips">' + c.core.fns.map(function (f) {
        return '<span class="chip"><code>' + esc(f) + '</code></span>';
      }).join('') + '</div>' +
      codeBox(c.core.file, 'C++ header', c.core.src, lineCount(c.core.src)) +
      '<h3>What the compiler was asked to do</h3>' +
      '<p>The check translation unit takes the address of every one of the ' + c.core.fns.length +
      ' functions, so the compiler cannot discard one as unused and report success on a header it ' +
      'never really read.</p>' +
      codeBox('Compiler flags', 'avr-g++', c.core.flags) +
      codeBox(c.core.checkFile, 'C++ (compile check)', c.core.check, lineCount(c.core.check)) +
      '<h3>Test cases</h3>' +
      '<p>' + c.core.cases.length + ' assertions. Every expected value in them was computed first ' +
      'by an independent implementation &mdash; the site&rsquo;s own calculators and a separate ' +
      'Python reference &mdash; and compared value by value against the figure written into the ' +
      'file.</p>' +
      table(['Expression', 'Expected', 'Tolerance', 'Where the expected value comes from'],
        c.core.cases.map(function (k) {
          return [code(k.expr), raw('<code>' + esc(String(k.expect)) + '</code>'),
            raw('<code>' + esc(String(k.tol)) + '</code>'), k.why];
        })) +
      codeBox(c.core.testFile, 'C++ (host test)', c.core.test, lineCount(c.core.test)) +
      box('warning', 'Compiled, not executed',
        'The core was compiled with ' + esc(B.host.avr) + ' through the compile-check translation ' +
        'unit at <code>' + esc(c.core.flags) + '</code> with no warnings, so it is known to ' +
        'compile. There is no host C++ compiler on this machine, so the host test has never been ' +
        'linked or run and not one of the ' + c.core.cases.length + ' assertions above has ever ' +
        'been evaluated by a compiler. What they have had is a second and a third pair of eyes: ' +
        'each expected value was produced independently in Python and in this site&rsquo;s ' +
        'calculators, and the comparison found three real defects, which were fixed in the core ' +
        'rather than in the comparison.');
  }

  function fwTab(p, c) {
    return '<h3>Controller firmware</h3>' +
      '<p>Firmware for the ' + esc(c.board.name) + ' writing one CSV record per cycle with ' +
      c.fw.cols.length + ' columns. The column list and the statements that print it are built in ' +
      'one pass from the same structure, so the header cannot promise a field the loop never ' +
      'emits.</p>' +
      table(['Column', 'Unit', 'What it is'], c.fw.cols) +
      codeBox(c.fw.file, 'C++ (AVR)', c.fw.src, lineCount(c.fw.src)) +
      codeBox('platformio.ini', 'INI', c.fw.ini, lineCount(c.fw.ini)) +
      box('warning', 'Never built through PlatformIO, never flashed',
        'There is no PlatformIO installation on the machine that generated this, so the ' +
        '<code>platformio.ini</code> has never been used and the firmware has never been built ' +
        'through it, flashed or run. What the firmware shares with the compiled core is the core ' +
        'header, and that header did compile for this target.');
  }

  function serviceTab(p, c) {
    return '<h3>Recording service</h3>' +
      '<p>A Python service that reads the controller&rsquo;s CSV records, refuses duplicates and ' +
      'stores them in SQLite. The table has ' + c.pi.cols.length + ' columns, one per field the ' +
      'firmware emits.</p>' +
      table(['Column', 'Unit', 'What it is'], c.pi.cols) +
      '<h3>Its own self-test</h3>' +
      '<p>' + c.pi.cases.length + ' checks, which the service runs against itself with ' +
      '<code>--selftest</code>. They embed the same expected values as the C++ core, so the two ' +
      'implementations are compared rather than assumed to agree. These checks were run on this ' +
      'machine; the result is in the <em>Verification</em> tab.</p>' +
      table(['Check', 'Expression', 'Expected', 'Why'], c.pi.cases.map(function (k) {
        return [k.label, code(k.expr), raw('<code>' + esc(String(k.expect)) + '</code>'), k.why];
      })) +
      codeBox(c.pi.file, 'Python 3', c.pi.src, lineCount(c.pi.src)) +
      codeBox(c.pi.unitFile, 'systemd unit', c.pi.unit, lineCount(c.pi.unit)) +
      codeBox('install.sh', 'Shell', c.pi.install, lineCount(c.pi.install)) +
      box('note', 'This one was actually run',
        'The service was executed against generated records on this machine with Python ' +
        esc(B.host.python) + ': it created the database, stored the rows, passed its own ' +
        'self-test and refused every duplicate on replay. The step-by-step figures are in the ' +
        '<em>Verification</em> tab. The systemd unit and the install script were checked as text ' +
        'only &mdash; there is no systemd here, so neither has ever been installed or started.');
  }

  function regTab(p, c) {
    if (!c.reg) {
      return '<h3>Register map</h3>' +
        box('note', 'This build is not a Modbus server, so it has no register map',
          '<p class="mb-0">' + esc(p.name) + ' does not answer Modbus requests, so the generator ' +
          'emits no register map for it rather than inventing addresses nobody reads. The builds ' +
          'that do carry one are ' + P.projects.filter(function (o) {
            return !!E.build(o).reg;
          }).map(function (o) {
            return '<a href="industrial-projects.html?p=' + esc(o.slug) + '">' + esc(o.name) + '</a>';
          }).join(', ') + '.</p>');
    }
    return '<h3>Register map</h3>' +
      '<p>' + c.reg.rows.length + ' registers. The map is generated from the channel list, so a ' +
      'channel cannot exist without an address and an address cannot exist without a channel. The ' +
      'first register is the map&rsquo;s own revision, because a register map with no version in it ' +
      'cannot be changed safely once a client is reading it.</p>' +
      table(['Address', 'Type', 'Unit', 'Scale', 'Range', 'Writable', 'What it holds'],
        c.reg.rows.map(function (r) {
          return [code(r.addr), code(r.type), r.unit || '&mdash;', r.scale, r.range,
            raw(pill(r.write === 'no' ? 'no' : 'yes')), r.what];
        })) +
      codeBox(c.reg.file, 'CSV', c.reg.csv, lineCount(c.reg.csv)) +
      box('warning', 'No client has ever read this map',
        'There is no Modbus master on this machine and no device to answer one. The map is ' +
        'consistent with the firmware that would serve it, and that is all that has been checked.');
  }

  function bomTab(p, c) {
    return '<h3>Bill of materials</h3>' +
      '<p>' + c.bom.length + ' lines, generated from the channel list and the component list, so ' +
      'the quantities match the netlist rather than being counted by hand.</p>' +
      table(['#', 'Item', 'Specification', 'Qty', 'Why it is there'],
        c.bom.map(function (b) { return [String(b.line), b.item, b.spec, b.qty, b.why]; })) +
      codeBox(c.bomFile, 'CSV', c.bomCsv, lineCount(c.bomCsv)) +
      box('warning', 'No price, no supplier, no availability',
        'This list carries no cost of any kind. Nothing has been quoted, sourced or purchased, and ' +
        'no part number here has been checked against a distributor&rsquo;s catalogue.');
  }

  function verifyTab(p, c) {
    var r = B.forProject(p.id);
    if (!r) return none('No verification record was generated for this build.');
    var ran = r.steps.filter(function (s) { return s.status === 'pass'; }).length;
    var na = r.steps.filter(function (s) { return s.status === 'na'; }).length;
    var bad = r.steps.filter(function (s) { return s.status === 'fail'; }).length;
    return '<h3>What was run, and what could not be</h3>' +
      '<p>The build that produced every file on this page was run on ' + esc(B.when) + ' on ' +
      esc(B.host.os) + '. Of ' + r.steps.length + ' recorded steps for this build, ' + ran +
      ' ran and passed, ' + na + ' could not be run, and ' + bad + ' failed.</p>' +
      table(['Artefact', 'Tool', 'Result', 'What happened'], r.steps.map(function (s) {
        return [s.name, code(s.tool), raw(pill(s.status)), s.note];
      })) +
      '<h3>The artefacts and what has read each one</h3>' +
      table(['File', 'What it is', 'What was actually done to it'],
        E.files(c).map(function (f) { return [f[0], f[1], raw(f[2])]; })) +
      '<h3>File hashes</h3>' +
      '<p>Each hash was computed twice: once by Python&rsquo;s <code>hashlib</code> on the machine ' +
      'that wrote the file, and once by this site&rsquo;s own JavaScript implementation from the ' +
      'text shown on this page. The last column is whether the two agreed. A mismatch would mean ' +
      'the page and the recorded build have drifted apart, which is the one failure that would ' +
      'make everything else on this page untrustworthy.</p>' +
      table(['File', 'Bytes', 'Lines', 'SHA-256', 'Agreed'], r.files.map(function (f) {
        return [f.name, num(f.bytes), num(f.lines),
          raw('<code class="small">' + esc(f.sha) + '</code>'),
          raw(pill(f.agree ? 'yes' : 'no'))];
      })) +
      box('info', 'The machine, and what is not on it',
        table(['', ''], [['Operating system', B.host.os], ['Python', B.host.python],
          ['C++ compiler for the target', B.host.avr], ['Shell', B.host.shell]]) +
        '<p class="mb-0"><strong>Not present:</strong> ' + esc(B.host.absent) + '.</p>');
  }

  function buildPage(p) {
    var c = E.build(p);
    var side = '<div class="side-label">The seven builds</div><ol class="lesson-list">' +
      P.projects.map(function (o) {
        return '<li><a href="industrial-projects.html?p=' + esc(o.slug) + '"' +
          (o.id === p.id ? ' class="fw-semibold"' : '') + '><i class="bi ' + esc(o.icon) + '"></i> ' +
          esc(o.name) + '</a><span class="side-label">' + esc(o.id) + ' &middot; ' + esc(o.kind) +
          '</span></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Industrial Automation Academy', 'industrial.html'],
      ['Builds', 'industrial-projects.html'], [p.name, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(p.id) + '</code> &middot; ' + esc(p.kind) +
      ' &middot; ' + esc(p.level) + ' &middot; ' + esc(p.weeks) + ' &middot; prefix <code>' +
      esc(c.prefix) + '</code></p>' +
      tabs([['overview', 'The build', 'bi-clipboard-data'],
        ['panel', 'Panel', 'bi-box'],
        ['pcb', 'Electronics', 'bi-cpu'],
        ['sim', 'Simulation', 'bi-activity'],
        ['core', 'Control core', 'bi-code-square'],
        ['fw', 'Firmware', 'bi-usb-drive'],
        ['svc', 'Recording service', 'bi-hdd-stack'],
        ['reg', 'Register map', 'bi-table'],
        ['bom', 'Bill of materials', 'bi-list-ul'],
        ['verify', 'Verification', 'bi-patch-check']]) +
      '<div class="tab-content">' +
      pane('overview', buildOverviewTab(p, c), true) +
      pane('panel', panelTab(p, c)) +
      pane('pcb', pcbTab(p, c)) +
      pane('sim', simTab(p, c)) +
      pane('core', coreTab(p, c)) +
      pane('fw', fwTab(p, c)) +
      pane('svc', serviceTab(p, c)) +
      pane('reg', regTab(p, c)) +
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
    ['s1', '1', 'Purpose, scope, objectives and audience'],
    ['s2', '2', 'Definitions, integrations and deployment'],
    ['s3', '3', 'Roles and functional requirements'],
    ['s4', '4', 'The thirteen-item lesson structure'],
    ['s5', '5', 'The fifteen schools and 288 topic lines'],
    ['s6', '6', 'Simulators, laboratory and hardware'],
    ['s7', '7', 'Examination, progress and certification'],
    ['s8', '8', 'Non-functional requirements'],
    ['s9', '9', 'Architecture, database and interfaces'],
    ['s10', '10', 'Safety and testing'],
    ['s11', '11', 'Roadmap and deliverables'],
    ['s12', '12', 'Acceptance criteria and the final project definition']
  ];

  /* The document's own clause numbering runs 1 to 30 and does not line up with the twelve sections
     this page groups them into, so each section names the clauses it answers and the rows it emits
     are recorded. Whatever is left over is printed at the end rather than silently dropped: all
     thirty rows appear on this page, and traceLeftover() is what guarantees it. */
  var TRACE_USED = {};
  function traceFor(nos) {
    var rows = S.trace.filter(function (r) {
      return nos.some(function (n) { return r[0].indexOf(n + '. ') === 0; });
    });
    rows.forEach(function (r) { TRACE_USED[r[0]] = true; });
    if (!rows.length) return '';
    return '<h3 class="h6 mt-3">What this edition did at ' +
      (rows.length === 1 ? 'this clause' : 'these clauses') + '</h3>' +
      table(['Clause', 'What this edition did', 'Verdict'], rows.map(function (r) {
        return [r[0], r[1], raw(pill(r[2]))];
      }));
  }
  function traceLeftover() {
    var rows = S.trace.filter(function (r) { return !TRACE_USED[r[0]]; });
    if (!rows.length) return '';
    return '<h3 class="h6 mt-3">Clauses not covered by a section above</h3>' +
      table(['Clause', 'What this edition did', 'Verdict'], rows.map(function (r) {
        return [r[0], r[1], raw(pill(r[2]))];
      }));
  }

  function specSection(id, no, title, html) {
    return '<section class="panel mb-3" id="' + id + '"><h2 class="h5">' + esc(title) + '</h2>' +
      html + '</section>';
  }

  function reqGroups(groups) {
    return groups.map(function (g) {
      return '<h3 class="h6 mt-3">' + esc(g[0]) + ' <span class="text-secondary fw-normal small">' +
        g[1].length + '</span></h3>' +
        table(['Id', 'What it requires'], g[1].map(function (r) { return [code(r[0]), r[1]]; }));
    }).join('');
  }

  function specPage() {
    var side = '<div class="side-label">' + esc(S.doc.id) + ' v' + esc(S.doc.version) +
      '</div><ol class="lesson-list">' + SPEC.map(function (s) {
        return '<li><a href="#' + s[0] + '">' + esc(s[2]) + '</a></li>';
      }).join('') + '</ol>';

    var main = crumbs([['Home', 'index.html'], ['Industrial Automation Academy', 'industrial.html'],
      ['The specification', '']]) +
      '<h1 class="mb-1">' + esc(S.doc.id) + ' v' + esc(S.doc.version) + '</h1>' +
      '<p class="small text-secondary mb-3">' + esc(S.doc.title) + '</p>' +
      '<p class="lead">' + esc(S.doc.project) + ' &mdash; ' + esc(S.doc.projectType) + '.</p>' +
      NOTICE + IDNOTE +
      table(['Field', 'As the document states it'], [
        ['Document', S.source.spec],
        ['Supplied', S.source.supplied],
        ['Status', S.doc.status],
        ['Kind', S.doc.kind],
        ['Project type', S.doc.projectType],
        ['Deployment', S.doc.deployment],
        ['Learning model', S.doc.learningModel],
        ['Level', S.doc.learningLevel]
      ]) +

      specSection('s1', '1', '§1 · Purpose, scope, objectives and audience',
        '<h3 class="h6">Purpose</h3><p>' + esc(S.purpose) + '</p>' + ul(S.purposeDetail) +
        '<h3 class="h6 mt-3">Scope &mdash; the ' + S.scope.length + ' fields</h3>' + ul(S.scope) +
        '<h3 class="h6 mt-3">The ' + S.objectives.length + ' objectives</h3>' + ol(S.objectives) +
        '<h3 class="h6 mt-3">The ' + S.audience.length + ' audiences</h3>' + ul(S.audience) +
        '<h3 class="h6 mt-3">The product objective, stated again in clause 26</h3>' +
        '<p>' + esc(S.productObjective) + '</p>' +
        traceFor([1])) +

      specSection('s2', '2', '§2 · Definitions, integrations and deployment',
        '<h3 class="h6">Definitions</h3>' +
        table(['Short form', 'What it stands for'], S.definitions) +
        '<h3 class="h6 mt-3">Integrations the document expects</h3>' + ul(S.integrations) +
        '<h3 class="h6 mt-3">Deployment modes</h3>' + ul(S.deploymentModes) +
        box('note', 'The clause this whole site is built around',
          '<p class="mb-0">' + esc(S.deploymentRule) + '</p>') +
        '<h3 class="h6 mt-3">Environments</h3>' + ul(S.environments) +
        traceFor([2])) +

      specSection('s3', '3', '§3–4, 13–14, 16 · Roles and functional requirements',
        '<h3 class="h6">The ' + S.roles.length + ' roles</h3>' +
        table(['Role', 'What the document gives it'], S.roles) +
        '<h3 class="h6 mt-3">The ' + S.frCount() + ' functional requirements</h3>' +
        reqGroups(S.fr) +
        traceFor([3, 4, 13, 14, 16])) +

      specSection('s4', '4', '§5 · The thirteen-item lesson structure',
        '<p>This is the clause the whole site turns on, and unusually it is unambiguous: thirteen ' +
        'numbered items, stated once, in one order, as what every lesson shall include.</p>' +
        ol(S.lessonStructure) +
        box('note', 'How this edition answers it',
          '<p class="mb-2">' + esc(S.lessonStructureNote) + '</p>' +
          '<p class="mb-0">Every one of the ' + G.lessonCount() + ' lessons is rendered under ' +
          'exactly these thirteen headings, each labelled with its item number, and a heading with ' +
          'nothing for a particular lesson says so rather than disappearing. Across the ' +
          G.lessonCount() + ' lessons that is ' + (G.lessonCount() * 13) + ' headings, and the ' +
          '<a href="tests.html">test page</a> renders all of them on every run and fails if any ' +
          'one of them throws.</p>') +
        traceFor([5])) +

      specSection('s5', '5', '§6 · The fifteen schools and ' + S.topicCount() + ' topic lines',
        '<p>' + S.schoolCount() + ' schools and ' + S.topicCount() + ' numbered topic lines, each one ' +
        'reproduced word for word inside the lesson that covers it. This edition groups them into ' +
        G.chapterCount() + ' chapters and ' + G.lessonCount() + ' lessons; the mapping is checked ' +
        'on load, and every line is covered exactly once.</p>' +
        table(['School', 'Clause', 'Title', 'Topic lines', 'Chapters', 'Lessons', 'Minutes',
          'The project the document names'],
          G.schools.map(function (sc) {
            return [code(sc.code), sc.clause,
              raw('<a href="industrial.html?s=' + esc(sc.slug) + '">' + esc(sc.title) + '</a>'),
              String(sc.topicCount), String(sc.chapters.length), String(sc.lessonCount),
              num(sc.minutes),
              raw((sc.projects || []).map(function (x) { return esc(x); }).join('<br>') || '&mdash;')];
          })) +
        traceFor([6])) +

      specSection('s6', '6', '§7–9, 22 · Simulators, laboratory, programming and hardware',
        '<p>Clause 8 specifies six simulators &mdash; RS485, Modbus, LoRa, LoRaWAN, PLC, and HMI ' +
        'with SCADA &mdash; and clause 8.7 constrains all of them. Clause 7 specifies the ' +
        'laboratory and clause 22 the hardware it needs.</p>' +
        box('warning', 'Clause 8.7 is the most important sentence in the document',
          'It forbids a simulator from activating production machinery. This edition has no ' +
          'simulator at all, so it cannot violate that clause, but the principle behind it runs ' +
          'through every lesson: nothing on this site is connected to anything, and every lesson ' +
          'that touches a machine says that the work belongs to a qualified person.') +
        '<h3 class="h6 mt-3">Hardware &mdash; ' + S.hardwareCount() + ' items in ' +
        S.hardware.length + ' groups</h3>' +
        S.hardware.map(function (g) {
          return '<p class="mb-1"><strong class="small">' + esc(g[0]) + '</strong></p>' + ul(g[1]);
        }).join('') +
        '<h3 class="h6 mt-3">The hardware gateway</h3>' +
        '<p>' + esc(S.gatewayRule) + '</p>' + ul(S.gateway) +
        traceFor([7, 8, 9, 22])) +

      specSection('s7', '7', '§10–12, 15, 25 · Examination, progress, certification and reporting',
        '<h3 class="h6">Assessment weights</h3>' +
        table(['Category', 'Weight'], S.assessment.map(function (a) { return [a[0], a[1] + '%']; })) +
        '<p class="small">' + esc(S.assessmentNote) + '</p>' +
        '<h3 class="h6 mt-3">The six certification levels</h3>' +
        table(['Level', 'Title', 'Schools'], S.certLevels.map(function (c) {
          return [String(c[0]), c[1], c[2]];
        })) +
        box('warning', 'This edition issues nothing and remembers nothing',
          '<p class="mb-2">' + esc(S.certCaveat) + '</p><p class="mb-0">' +
          esc(S.certCaveatNote) + '</p>') +
        traceFor([10, 11, 12, 15, 25])) +

      specSection('s8', '8', '§17 · Non-functional requirements',
        reqGroups(S.nfr) +
        traceFor([17])) +

      specSection('s9', '9', '§18–20 · Architecture, database and interfaces',
        '<h3 class="h6">Stack</h3>' +
        table(['Layer', 'What the document names'], S.stack) +
        '<p class="small">' + esc(S.stackNote) + '</p>' +
        '<h3 class="h6 mt-3">Database</h3>' + ul(S.dbTech) +
        '<p class="small">' + esc(S.dbAbstraction) + '</p>' +
        '<h4 class="h6 mt-3">The ' + S.tableCount() + ' tables</h4>' +
        S.tables.map(function (g) {
          return '<p class="mb-1"><strong class="small">' + esc(g[0]) + '</strong></p>' +
            '<div class="chips">' + g[1].map(function (t) {
              return '<span class="chip"><code>' + esc(t) + '</code></span>';
            }).join('') + '</div>';
        }).join('') +
        '<h4 class="h6 mt-3">Database rules</h4>' + reqGroups(S.dbr) +
        '<h3 class="h6 mt-3">API</h3>' +
        '<p>Base path <code>' + esc(S.apiBase) + '</code>.</p>' + ul(S.apiModules) +
        '<p class="small">' + esc(S.apiRealtime) + '</p>' +
        '<h3 class="h6 mt-3">Interfaces</h3>' +
        '<div class="row g-3"><div class="col-md-6">' +
        '<h4 class="h6">User interface screens</h4>' + ul(S.uiScreens) +
        '<h4 class="h6 mt-3">Hardware interfaces</h4>' + ul(S.hwInterfaces) +
        '</div><div class="col-md-6">' +
        '<h4 class="h6">Software interfaces</h4>' + ul(S.swInterfaces) +
        '<h4 class="h6 mt-3">Communication interfaces</h4>' + ul(S.commInterfaces) +
        '</div></div>' +
        '<h3 class="h6 mt-3">The two directory trees</h3>' +
        '<p class="small">' + esc(S.treeNote) + '</p>' +
        '<div class="row g-3"><div class="col-md-6">' +
        codeBox('frontend/', 'Directory tree', S.frontendTree.join('\n')) +
        '</div><div class="col-md-6">' +
        codeBox('backend/', 'Directory tree', S.backendTree.join('\n')) +
        '</div></div>' +
        traceFor([18, 19, 20])) +

      specSection('s10', '10', '§21, 23 · Safety and testing',
        '<h3 class="h6">The ' + S.safCount() + ' safety requirements</h3>' + reqGroups(S.saf) +
        '<h3 class="h6 mt-3">The ' + S.trCount() + ' testing requirements</h3>' + reqGroups(S.tr) +
        '<h3 class="h6 mt-3">The ' + S.testCaseCount() + ' test conditions</h3>' +
        S.testCases.map(function (g) {
          return '<p class="mb-1"><strong class="small">' + esc(g[0]) + '</strong></p>' + ul(g[1]);
        }).join('') +
        traceFor([21, 23])) +

      specSection('s11', '11', '§24, 26–28 · Roadmap, deliverables and constraints',
        '<h3 class="h6">The ' + S.roadmap.length + ' phases, ' + S.roadmapStepCount() + ' steps</h3>' +
        table(['Phase', 'Name', 'Work'], S.roadmap.map(function (r) {
          return [r[0], r[1], raw(ul(r[2]))];
        })) +
        '<h3 class="h6 mt-3">The ' + S.deliverables.length + ' deliverables</h3>' +
        table(['Id', 'Document'], S.deliverables.map(function (d) { return [code(d[0]), d[1]]; })) +
        '<h3 class="h6 mt-3">Constraints</h3>' + ul(S.constraints) +
        '<h3 class="h6 mt-3">Future expansion</h3>' +
        '<div class="chips">' + S.expansion.map(function (e) {
          return '<span class="chip">' + esc(e) + '</span>';
        }).join('') + '</div>' +
        '<h3 class="h6 mt-3">Documentation</h3>' + ul(S.docs) +
        '<p class="small">' + esc(S.docsRule) + '</p>' +
        traceFor([24, 26, 27, 28])) +

      specSection('s12', '12', '§29–30 · Acceptance criteria and the final project definition',
        '<p>The ' + S.acceptance.length + ' criteria of clause 25, each with the verdict this ' +
        'edition earns and the reason for it.</p>' +
        table(['Verdict', 'Criteria'],
          ['met in this edition', 'partly met', 'taught, not built', 'not met, and deliberately so']
            .map(function (v) { return [raw(pill(v)), String(S.acceptanceBy(v).length)]; })) +
        table(['#', 'Criterion', 'Verdict', 'Why'], S.acceptance.map(function (a) {
          return [String(a[0]), a[1], raw(pill(a[2])), a[3]];
        })) +
        '<h3 class="h6 mt-3">The core technologies clause 26 names</h3>' +
        '<div class="chips">' + S.coreTech.map(function (t) {
          return '<span class="chip">' + esc(t) + '</span>';
        }).join('') + '</div>' +
        '<h3 class="h6 mt-3">The core capabilities</h3>' + ul(S.coreCapabilities) +
        '<h3 class="h6 mt-3">The final objective</h3>' +
        '<p>' + esc(S.finalObjective) + '</p>' +
        box('warning', 'What a reader of this site can and cannot claim afterwards',
          '<p class="mb-2">The sentence above describes somebody who has commissioned a plant. ' +
          'Reading sixty-two lessons is not that, and this site does not pretend otherwise. What ' +
          'the lessons give is the arithmetic, the vocabulary, the failure modes and the order in ' +
          'which to do things &mdash; which is what makes supervised work on real hardware ' +
          'productive rather than dangerous.</p>' +
          '<p class="mb-0">Nothing here substitutes for a licensed electrician, a competent ' +
          'controls engineer, a functional safety assessment, or the instructions of the ' +
          'manufacturer of whatever is actually in front of you.</p>') +
        '<h3 class="h6 mt-3">What this edition still lacks</h3>' + ul(S.review) +
        traceFor([29, 30]) + traceLeftover());

    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'industrial') {
      var sc = AR.param('s') && G.school(AR.param('s'));
      if (sc) { schoolPage(sc); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'industrial-lesson') {
      var l = AR.param('l') && G.lesson(AR.param('l'));
      if (l) lessonPage(l);
      else {
        $('#content').addClass('container ar-page').html(
          crumbs([['Home', 'index.html'], ['Industrial Automation Academy', 'industrial.html'],
            ['Lesson', '']]) +
          '<h1>Pick a lesson</h1>' +
          box('info', 'No lesson named',
            'This page needs a lesson slug, for example ' +
            '<code>industrial-lesson.html?l=why-differential</code>. The full list of ' +
            G.lessonCount() + ' lessons is on the ' +
            '<a href="industrial.html?t=curriculum">curriculum tab</a>.'));
      }
    }
    if (page === 'industrial-projects') {
      var p = findProject(AR.param('p'));
      if (p) buildPage(p); else buildIndex();
    }
    if (page === 'industrial-spec') { $('#content').addClass('container-fluid'); specPage(); }
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
}(jQuery));
