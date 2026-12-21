/* AgroRobot Academy — Agricultural 3D Printing Intelligence System (A3PIS) pages.

   Four pages:
     printing.html           overview, curriculum, the 24 modules, calculators, platform, record, refs
     printing-lesson.html    ?id=A3P-C01-01 — one lesson under the nineteen-section standard
     printing-projects.html  index and ?id=A3P-P1, with the generated engineering files
     printing-spec.html      A3PIS-SRS-001 clause by clause, with what this edition did at each

   Content comes from js/data-a3pis-srs.js, js/data-a3pis.js and js/data-a3pis-projects.js; the
   lesson rendering from js/a3pis-lessons.js; the generated engineering files from
   js/a3pis-engineering.js; and the verification record from js/data-a3pis-builds.js. */
(function ($) {
  'use strict';
  var AR = window.AR, G = AR && AR.a3pis, S = AR && AR.a3pisSrs, esc = AR && AR.esc;
  if (!G || !S || !AR.a3pLesson) return;
  var L = AR.a3pLesson, H = L.h, E = AR.a3pEng, B = AR.a3pBuild;
  var ul = H.ul, ol = H.ol, box = H.box, chips = H.chips;

  /* The lesson renderer escapes every table cell, which is right inside a lesson where every cell
     is prose. These pages need links, pills and code spans in cells, so this table takes a cell
     either as a string, escaped exactly as before, or as raw(html), which is not. Nothing is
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
  function nf(n) { return Number(n).toLocaleString('en-GB'); }

  var STATUS = {
    pass: ['Ran and passed', 'ok'], fail: ['Failed', 'muted'],
    na: ['Could not run here', 'muted'], met: ['Agreed', 'ok'], unmet: ['Disagreed', 'muted'],
    'met in this edition': ['Met here', 'ok'],
    'met': ['Met', 'ok'],
    'partly met': ['Partly met', 'warn'],
    'taught, not built': ['Taught, not built', 'info'],
    'out of scope for this edition': ['Out of scope here', 'muted'],
    'not met': ['Not met', 'muted'],
    'not met, and deliberately so': ['Not met, on purpose', 'muted']
  };
  function pill(st) {
    var s = STATUS[st] || [st, 'muted'];
    return '<span class="st-pill st-' + s[1] + '">' + esc(s[0]) + '</span>';
  }

  function crumbs(items) {
    return '<nav aria-label="breadcrumb"><ol class="breadcrumb">' + items.map(function (it, i) {
      return i === items.length - 1
        ? '<li class="breadcrumb-item active">' + esc(it[0]) + '</li>'
        : '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>';
    }).join('') + '</ol></nav>';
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
  function a3pCalcs() {
    if (!AR.calc || !AR.calc.list) return [];
    return AR.calc.list.filter(function (c) { return c.id.indexOf('a3p-') === 0; });
  }
  function caseCount() {
    return a3pCalcs().reduce(function (a, c) { return a + ((c.cases || []).length); }, 0);
  }
  function findProject(key) {
    if (!key) return null;
    var p = G.project(key);
    if (p) return p;
    for (var i = 0; i < G.projects.length; i++) {
      if (G.projects[i].slug === key) return G.projects[i];
    }
    return null;
  }

  /* The one notice that belongs on every page of this academy. A3PIS is a specification for a
     system, not for a course, and saying so once and plainly is the difference between teaching a
     document and pretending the document asked to be taught this way. */
  var NOTICE = '<div class="info small"><strong>About this academy.</strong> It teaches ' +
    esc(S.doc.id) + ' v' + esc(S.doc.version) + ', <em>' + esc(S.doc.title) + '</em>, supplied ' +
    esc(S.source.supplied) + ' as a ' + esc(S.doc.status.toLowerCase()) + '. The document specifies ' +
    'a <strong>system</strong>: ' + S.moduleCount() + ' modules, ' + S.requirementCount() +
    ' requirement items, ' + S.entityCount() + ' database entities, ' + S.endpointCount() +
    ' endpoints and ' + S.nfrCount() + ' non-functional requirements. It contains no curriculum — ' +
    'no lesson titles, no section structure, no teaching requirements — so every lesson title, ' +
    'explanation, figure, worked example, exercise and question here was written for this site, and ' +
    'the nineteen-section lesson standard is <strong>this site&rsquo;s own</strong>, not the ' +
    'document&rsquo;s. <strong>Nothing here has printed anything:</strong> there is no printer, no ' +
    'filament, no dryer and no measured part anywhere behind this academy, and no strength, ' +
    'temperature, dimension or cost figure on any page is a measurement.</div>';

  var IDNOTE = box('note', 'Where the document number comes from',
    '<p class="mb-0">' + esc(S.idNote) + '</p>');

  /* ---------------------------------------------------------------- overview page */
  function hero() {
    return '<div class="hero"><div class="container-fluid px-0">' +
      '<p class="eyebrow mb-1">' + esc(S.doc.id) + ' v' + esc(S.doc.version) + '</p>' +
      '<h1 class="mb-2">Agricultural 3D Printing Intelligence System</h1>' +
      '<p class="lead mb-3">' + esc(S.purpose) + '</p>' +
      chips([
        '<span class="chip"><i class="bi bi-diagram-3"></i> ' + S.moduleCount() + ' modules</span>',
        '<span class="chip"><i class="bi bi-list-check"></i> ' + S.requirementCount() + ' requirement items</span>',
        '<span class="chip"><i class="bi bi-journals"></i> ' + G.courseCount() + ' courses</span>',
        '<span class="chip"><i class="bi bi-file-text"></i> ' + G.lessonCount() + ' lessons</span>',
        '<span class="chip"><i class="bi bi-cpu"></i> ' + G.projectCount() + ' engineering builds</span>',
        '<span class="chip"><i class="bi bi-calculator"></i> ' + a3pCalcs().length + ' calculators</span>',
        '<span class="chip"><i class="bi bi-easel"></i> ' + L.diagramKinds.length + ' drawn figures</span>',
        '<span class="chip"><i class="bi bi-patch-question"></i> ' + G.quizTotal() + ' quiz questions</span>',
        '<span class="chip"><i class="bi bi-journal-text"></i> ' + S.refCount() + ' catalogued references</span>'
      ]) + '</div></div>';
  }

  function overviewTab() {
    return hero() + NOTICE +
      '<h2 id="vision">The vision the document states</h2>' + '<p>' + esc(S.vision) + '</p>' +
      '<h2 id="objectives">The ' + S.objectives.length + ' objectives</h2>' + ul(S.objectives) +
      '<h2 id="scope">The ' + S.scope.length + ' scope statements</h2>' +
      '<p class="small">' + esc(S.scopeNote) + '</p>' + ul(S.scope) +
      '<h2 id="components">The ' + S.components.length + ' system components</h2>' + ul(S.components) +
      '<h2 id="deployment">Deployment</h2>' +
      '<p>' + esc(S.deploymentRule) + '</p>' + ul(S.deploymentModes) +
      '<h2 id="standard">The nineteen-section lesson standard</h2>' +
      '<p>' + esc(S.sectionNote) + '</p>' +
      table(['#', 'Section'], S.sectionStandard.map(function (t, i) {
        return [String(i + 1), t];
      })) +
      box('warning', 'One section is never a photograph',
        '<p class="mb-0">Section 7 carries the generated files and says, on every lesson, that ' +
        'there is no photograph on this site. There has never been a farm workshop behind this ' +
        'academy to photograph, and a stock image would be a picture of somebody else&rsquo;s ' +
        'workshop offered as evidence. The figure in section 6 is drawn from the same numbers the ' +
        'lesson states, which no photograph could be.</p>') +
      '<h2 id="roles">Roles and permissions</h2>' +
      '<p>' + esc(S.roleNote) + '</p>' +
      table(['Roles the document names', 'Permissions it names'], [[
        raw(ul(S.roles)), raw(ul(S.permissions))
      ]]) +
      '<p class="small">' + esc(S.permissionRule) + '</p>' +
      IDNOTE;
  }

  function curriculumTab() {
    var out = ['<h2>The ' + G.courseCount() + ' courses</h2>',
      '<p>' + S.moduleCount() + ' specification modules, read as ' + G.courseCount() + ' courses and ' +
      G.lessonCount() + ' lessons carrying ' + G.topicTotal() + ' topics, ' + G.formulaTotal() +
      ' formula blocks, ' + a3pCalcs().length + ' calculators and ' + G.quizTotal() +
      ' questions. The division into courses is this academy&rsquo;s; the module numbers are the ' +
      'document&rsquo;s.</p>',
      table(['Course', 'Title', 'Modules', 'Level', 'Lessons', 'Topics', 'Questions'],
        G.courses.map(function (c) {
          var t = 0, q = 0;
          c.lessons.forEach(function (l) { t += l.topics.length; q += (l.q || []).length; });
          return [code(c.code),
            raw('<a href="printing.html?c=' + esc(c.slug) + '"><i class="bi ' + esc(c.icon) +
              '"></i> ' + esc(c.title) + '</a>'),
            c.modules, c.level, String(c.lessons.length), String(t), String(q)];
        }))];
    G.courses.forEach(function (c) {
      out.push('<h3 class="h5 mt-4" id="c-' + esc(c.slug) + '"><i class="bi ' + esc(c.icon) +
        '"></i> <a href="printing.html?c=' + esc(c.slug) + '">' + esc(c.title) + '</a></h3>');
      out.push('<p class="small text-secondary mb-2"><code>' + esc(c.code) + '</code> · ' +
        esc(c.part) + ' · ' + esc(c.modules) + ' · ' + esc(c.level) + '</p>');
      out.push('<p>' + esc(c.about) + '</p>');
      out.push('<ol class="lesson-list">' + c.lessons.map(function (l) {
        var f = L.filled(l);
        return '<li><a href="printing-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>' +
          '<span class="side-label">' + esc(l.mod) + ' · ' + l.topics.length + ' topics · ' +
          (l.q ? l.q.length : 0) + ' questions · ' + f.filled + ' of 19 sections' +
          (l.project ? ' · build ' + esc(l.project) : '') + '</span></li>';
      }).join('') + '</ol>');
    });
    return out.join('');
  }

  function modulesTab() {
    var parts = S.moduleParts();
    var out = ['<h2>The ' + S.moduleCount() + ' modules and their ' + S.requirementCount() +
      ' requirement items</h2>',
      '<p>' + esc(S.moduleNote) + '</p>',
      table(['Part', 'Modules', 'Requirement items'], parts.map(function (pt) {
        var n = 0;
        pt.modules.forEach(function (m) {
          (m.groups || []).forEach(function (gp) { n += gp[1].length; });
        });
        return [pt.part, String(pt.modules.length), String(n)];
      }))];
    parts.forEach(function (pt) {
      out.push('<h3 class="h5 mt-4">' + esc(pt.part) + '</h3>');
      pt.modules.forEach(function (m) {
        var taught = G.lessonsOfModule(m.no);
        out.push('<section class="panel mb-3" id="m-' + esc(m.id) + '">' +
          '<div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">' +
          '<h4 class="h6 mb-0">' + esc(m.no) + ' · ' + esc(m.title) + '</h4>' +
          '<span class="side-label"><code>' + esc(m.id) + '</code></span></div>' +
          '<p class="mb-2">' + esc(m.intro) + '</p>' +
          (m.groups || []).map(function (gp) {
            return '<p class="mb-1 small fw-semibold">' + esc(gp[0]) + '</p>' + ul(gp[1]);
          }).join('') +
          (taught.length
            ? '<p class="small mb-0"><strong>Taught by:</strong> ' + taught.map(function (l) {
              return '<a href="printing-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>';
            }).join(', ') + '</p>'
            : '<p class="small text-muted mb-0">No lesson in this academy is built on this module.</p>') +
          '</section>');
      });
    });
    return out.join('');
  }

  function calcTab() {
    var list = a3pCalcs();
    return '<h2 id="calcs">The ' + list.length + ' calculators</h2>' +
      '<p>' + esc(S.calcRule) + '</p>' +
      '<p>' + esc(S.calcNote) + '</p>' +
      '<p>Between them they carry <strong>' + caseCount() + ' reference cases</strong>. Every ' +
      'expected value in those cases was computed first by an independent Python implementation ' +
      'written for the purpose, then embedded here, and the <a href="tests.html">test page</a> ' +
      're-checks every one of them in your browser.</p>' +
      table(['Calculator', 'What it assumes first', 'Reference cases'], list.map(function (c) {
        return [raw('<a href="tools.html#calc-' + esc(c.id) + '">' + esc(c.title) + '</a>'),
          (c.assumptions && c.assumptions[0]) || '', String((c.cases || []).length)];
      })) +
      '<h2 id="figures">The ' + L.diagramKinds.length + ' figures</h2>' +
      '<p>One per lesson, drawn as SVG. Most are computed when the page opens rather than drawn: ' +
      'the dew point curves come from the same Magnus relation the dew point calculator uses, the ' +
      'hot-end speed limit from the same volumetric relation as the flow calculator, the emitter ' +
      'curves from the discharge law, the head loss from Darcy-Weisbach with the regime switch in ' +
      'it, and the capability curve from the same relations as the inspection calculator. A figure ' +
      'that carries illustrative rather than measured numbers says so in its own caption.</p>' +
      '<div class="chips">' + L.diagramKinds.map(function (k) {
        return '<span class="chip"><code>' + esc(k) + '</code></span>';
      }).join('') + '</div>';
  }

  function platformTab() {
    return '<h2 id="db">The database: ' + S.dbDomains.length + ' domains, ' + S.entityCount() +
      ' entities</h2>' +
      '<p>' + esc(S.dbRule) + '</p>' + '<p class="small">' + esc(S.dbNote) + '</p>' +
      table(['Domain', 'Entities'], S.dbDomains.map(function (d) {
        return [d[0], raw(d[1].map(function (e) {
          return '<code class="me-1">' + esc(e) + '</code>';
        }).join(' '))];
      })) +
      '<h2 id="api">The API: ' + S.api.length + ' groups, ' + S.endpointCount() + ' endpoints</h2>' +
      '<p>' + esc(S.apiRule) + ' Base path <code>' + esc(S.apiBase) + '</code>.</p>' +
      table(['Group', 'Endpoints'], S.api.map(function (gp) {
        return [gp[0], raw(ul(gp[1]))];
      })) +
      '<h3 class="h6">Real-time events</h3>' +
      '<div class="chips">' + S.wsEvents.map(function (e) {
        return '<span class="chip"><code>' + esc(e) + '</code></span>';
      }).join('') + '</div>' +
      '<h2 id="ai">The ' + S.aiModels.length + ' AI models</h2>' +
      '<p>' + esc(S.aiRule) + '</p>' + '<p class="small">' + esc(S.aiNote) + '</p>' +
      table(['#', 'Model', 'What it is given'], S.aiModels.map(function (m) {
        return [String(m.n), m.name, raw('<p class="mb-1 small">' + esc(m.what) + '</p>' + ul(m.items))];
      })) +
      '<h3 class="h6">The model lifecycle</h3>' + ol(S.aiLifecycle) +
      '<h3 class="h6">Safety requirements on the models</h3>' + ul(S.aiSafety) +
      '<h2 id="nfr">The ' + S.nfrCount() + ' non-functional requirements</h2>' +
      '<p class="small">' + esc(S.offlineNote) + '</p>' +
      S.nfr.map(function (gp) {
        return '<h3 class="h6 mt-3">' + esc(gp[0]) + '</h3>' +
          table(['Id', 'Requirement'], gp[1].map(function (r) { return [code(r[0]), r[1]]; }));
      }).join('') +
      '<h2 id="hw">Hardware the document specifies</h2>' +
      '<p>' + esc(S.hardwareRule) + '</p>' +
      table(['Class', 'Specification'], S.hardware.map(function (hw) {
        return [hw[0], raw(ul(hw[1]))];
      })) +
      '<h2 id="stack">Development stack and dependency rules</h2>' +
      table(['Layer', 'Named technology'], S.devStack) +
      table(['Test tools the document names', 'Dependency rules it sets'], [[
        raw(ul(S.testTools)), raw(ul(S.depRules))
      ]]) +
      '<h2 id="security">Security</h2>' + ul(S.security) +
      '<h2 id="backup">Backup and recovery</h2>' +
      '<p>' + esc(S.backupPolicy) + '</p>' + ul(S.backupScope) +
      table(['Objective', 'Value'], S.recovery) +
      '<p class="small">' + esc(S.recoveryRule) + '</p>';
  }

  function buildTab() {
    if (!B) return none('The build record is not loaded on this page.');
    return '<h2 id="record">What a real tool actually did</h2>' +
      '<p>Every artefact in the seven builds is generated in your browser from the build&rsquo;s own ' +
      'record. The same generator was run once on the machine that wrote this site, and the real ' +
      'tools were then run against its output on ' + esc(B.when) + '. This is that record.</p>' +
      table(['Measure', 'Result'], [
        ['Files generated', nf(B.totals.files) + ' across ' + B.totals.projects + ' builds'],
        ['Size', nf(B.totals.bytes) + ' bytes, ' + nf(B.totals.lines) + ' lines'],
        ['Verification steps recorded', String(B.totals.steps)],
        ['Steps that ran a real tool and passed', raw('<strong>' + B.totals.ran + '</strong>')],
        ['Steps that failed', raw(B.totals.failures ? '<strong>' + B.totals.failures + '</strong>' : '0')],
        ['Steps that could not run on that machine', String(B.totals.na)],
        ['Self-test checks run, across the seven services', nf(B.totals.selfTestChecks)],
        ['Self-test failures', String(B.totals.selfTestFailures)],
        ['Rows stored in real SQLite on replay', nf(B.totals.rowsStored)],
        ['Duplicate rows refused', String(B.totals.rowsRefused)],
        ['Files where the two SHA-256 implementations disagreed', String(B.totals.hashMismatches)]
      ]) +
      '<h3 class="h6">The machine</h3>' +
      table(['', ''], [
        ['Operating system', B.host.os],
        ['Python', B.host.python],
        ['C++ compiler', B.host.avr],
        ['Shell', B.host.shell],
        ['Not installed', B.host.absent]
      ]) +
      box('warning', 'What was not done, stated plainly',
        '<p class="mb-0">' + esc(B.note) + '</p>') +
      '<h3 class="h6">Step by step, all ' + B.totals.steps + '</h3>' +
      table(['Build', 'File', 'Tool', 'Status', 'What happened'], B.steps.map(function (st) {
        return [raw('<a href="printing-projects.html?id=' + esc(st.project) + '">' + esc(st.project) +
          '</a>'), code(st.name), st.tool, raw(pill(st.status)), st.note];
      }));
  }

  function acceptTab() {
    var counts = {};
    S.acceptance.forEach(function (a) { counts[a.verdict] = (counts[a.verdict] || 0) + 1; });
    return '<h2 id="accept">The ' + S.acceptanceCount() + ' acceptance criteria, judged one by one</h2>' +
      '<p>' + esc(S.acceptanceNote) + '</p>' +
      table(['Verdict', 'Criteria'], Object.keys(counts).map(function (k) {
        return [raw(pill(k)), String(counts[k])];
      })) +
      table(['Id', 'Criterion', 'Verdict', 'Why that verdict'], S.acceptance.map(function (a) {
        return [code(a.id), a.req, raw(pill(a.verdict)), a.note];
      })) +
      '<h2 id="trace">Clause by clause, what this academy did with each</h2>' +
      table(['Clause', 'Title', 'Where it went', 'What was done with it'], S.trace) +
      '<h2 id="review">Ten statements you can check against this folder</h2>' +
      '<p>' + esc(S.reviewNote) + '</p>' + ol(S.review) +
      '<h2 id="risks">Risks the document names, and its own mitigation</h2>' +
      table(['Risk', 'Mitigation the document states'], S.risks) +
      '<h2 id="expansion">Future expansion the document lists</h2>' + ul(S.expansion) +
      '<h2 id="baseline">The engineering baseline</h2>' +
      '<p>' + esc(S.baselineRule) + '</p>' + table(['', ''], S.baseline);
  }

  function refsTab() {
    var cited = G.citedRefs ? G.citedRefs() : [];
    return '<h2 id="refs">' + S.refCount() + ' references</h2>' +
      '<p>' + esc(S.refNote) + '</p>' +
      '<p class="small">' + cited.length + ' of the ' + S.refCount() + ' are cited by name from a ' +
      'lesson; the rest support the specification pages. Every field below is reproduced from the ' +
      'catalogue record for that DOI. Nothing was filled in by hand, so where the catalogue gave no ' +
      'volume, no pages or no year, none is shown.</p>' +
      '<ol class="tight">' + S.refs.map(function (r) {
        return H.refItem(r.id);
      }).join('') + '</ol>';
  }

  function overview() {
    $('#content').html(
      crumbs([['Home', 'index.html'], ['Agricultural 3D Printing Academy', '']]) +
      tabs([['overview', 'Overview', 'bi-info-circle'],
        ['curriculum', 'Curriculum', 'bi-journals'],
        ['modules', 'Modules and requirements', 'bi-list-check'],
        ['calc', 'Calculators and figures', 'bi-calculator'],
        ['platform', 'Platform and data', 'bi-hdd-network'],
        ['record', 'What was run', 'bi-clipboard-check'],
        ['accept', 'Acceptance and trace', 'bi-check2-square'],
        ['refs', 'References', 'bi-journal-text']]) +
      '<div class="tab-content">' +
      pane('overview', overviewTab(), true) +
      pane('curriculum', curriculumTab()) +
      pane('modules', modulesTab()) +
      pane('calc', calcTab()) +
      pane('platform', platformTab()) +
      pane('record', buildTab()) +
      pane('accept', acceptTab()) +
      pane('refs', refsTab()) +
      '</div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- course page */
  function coursePage(c) {
    var side = '<div class="side-label">The ' + G.courseCount() + ' courses</div><ol class="lesson-list">' +
      G.courses.map(function (o) {
        return '<li><a href="printing.html?c=' + esc(o.slug) + '"' +
          (o.slug === c.slug ? ' class="fw-semibold"' : '') + '>' + esc(o.title) + '</a>' +
          '<span class="side-label">' + esc(o.code) + ' · ' + o.lessons.length + ' lessons</span></li>';
      }).join('') + '</ol>';
    var first = c.lessons[0], fig = first ? L.diagram(first.svg) : null;
    var main = crumbs([['Home', 'index.html'], ['Agricultural 3D Printing Academy', 'printing.html'],
      [c.title, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(c.icon) + '"></i> ' + esc(c.title) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(c.code) + '</code> · ' + esc(c.part) +
      ' · ' + esc(c.modules) + ' · ' + esc(c.level) + ' · ' + c.lessons.length + ' lessons</p>' +
      '<p class="lead">' + esc(c.about) + '</p>' +
      (fig ? '<h2>The figure this course opens with</h2>' + fig +
        '<p class="small text-muted">It belongs to <a href="printing-lesson.html?id=' +
        esc(first.id) + '">' + esc(first.t) + '</a>. Each of the ' + c.lessons.length +
        ' lessons below carries a figure of its own.</p>' : '') +
      '<h2>Lessons</h2>' +
      '<ol class="lesson-list">' + c.lessons.map(function (l) {
        return '<li><a href="printing-lesson.html?id=' + esc(l.id) + '">' + esc(l.t) + '</a>' +
          '<span class="side-label">' + esc(l.mod) + ' · ' + l.topics.length + ' topics · ' +
          (l.q ? l.q.length : 0) + ' questions · ' + L.filled(l).filled + ' of 19 sections</span></li>';
      }).join('') + '</ol>' +
      '<h2>The topics this course covers</h2>' +
      c.lessons.map(function (l) {
        return '<h3 class="h6 mt-3"><a href="printing-lesson.html?id=' + esc(l.id) + '">' +
          esc(l.t) + '</a> <span class="text-secondary fw-normal small">' + esc(l.mod) + '</span></h3>' +
          ul(l.topics);
      }).join('');
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- lesson page */
  function lessonPage(m) {
    var c = G.course(m.course), secs = L.sections(m), f = L.filled(m);
    var idx = c.lessons.indexOf(m), nb = G.neighbours(m.id);
    var side = '<div class="side-label">On this page · ' + f.filled + ' of 19 filled</div>' +
      '<ol class="lesson-list">' + secs.map(function (s) {
        return '<li><a href="#' + s.id + '">' + esc(s.title) + '</a></li>';
      }).join('') + '</ol>' +
      '<div class="side-label mt-3">In this course</div><ol class="lesson-list">' +
      c.lessons.map(function (o) {
        return '<li><a href="printing-lesson.html?id=' + esc(o.id) + '"' +
          (o.id === m.id ? ' class="fw-semibold"' : '') + '>' + esc(o.t) + '</a></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Agricultural 3D Printing Academy', 'printing.html'],
      [c.title, 'printing.html?c=' + c.slug], [m.t, '']]) +
      '<h1 class="mb-1">' + esc(m.t) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(m.id) + '</code> · ' + esc(c.title) +
      ' · lesson ' + (idx + 1) + ' of ' + c.lessons.length + ' · ' + esc(m.mod) + ' · ' +
      esc(c.level) + ' · ' + m.topics.length + ' topics</p>' +
      secs.map(function (s) {
        return '<section class="panel mb-3" id="' + s.id + '">' +
          '<div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">' +
          '<h2 class="h5 mb-0">' + s.n + '. ' + esc(s.title) + '</h2>' +
          '<span class="side-label">' + esc(s.clause) + '</span></div>' + s.html + '</section>';
      }).join('') +
      '<nav class="d-flex justify-content-between gap-2 my-3">' +
      (nb.prev ? '<a class="btn btn-light" href="printing-lesson.html?id=' + esc(nb.prev.id) +
        '"><i class="bi bi-arrow-left"></i> ' + esc(nb.prev.t) + '</a>' : '<span></span>') +
      (nb.next ? '<a class="btn btn-light ms-auto" href="printing-lesson.html?id=' + esc(nb.next.id) +
        '">' + esc(nb.next.t) + ' <i class="bi bi-arrow-right"></i></a>' : '') +
      '</nav>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- build index */
  function projectIndex() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], ['Agricultural 3D Printing Academy', 'printing.html'],
        ['Builds', '']]) +
      '<h1 class="mb-1">' + G.projectCount() + ' builds</h1>' +
      '<p class="lead">Not one of them prints anything. A3PIS specifies a platform that drives ' +
      'printers, and a platform is not a thing a learner can build on a bench, so these seven build ' +
      'the parts of it that can honestly be built without a printer: the dry box, the chamber ' +
      'monitor, the flow bench, the inspection station, the warning node, the workshop ledger and ' +
      'the air quality monitor. Every artefact on these pages — the macro, the netlist, the ' +
      'simulation deck, the portable core, the firmware, the recording service, the bill of ' +
      'materials — is generated from that build&rsquo;s own channel list, so none of them can ' +
      'contradict another.</p>' +
      box('warning', 'Teaching designs, not construction drawings',
        'Nothing here has been built, wired, powered or installed. No file has been read by an ' +
        'electrician, a mechanical engineer or a safety assessor. Each build page states, artefact ' +
        'by artefact, which tool has and has not read it.') +
      box('note', 'What is deliberately absent',
        '<p class="mb-0">' + esc(G.projectNote) + '</p>') +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr>' +
      '<th>Build</th><th>What it proves</th><th>Type</th><th>Level</th><th>Time</th>' +
      '<th class="text-center">In</th><th class="text-center">Out</th>' +
      '<th class="text-center">Steps</th><th class="text-center">Tests</th>' +
      '<th class="text-center">Files</th></tr></thead><tbody>' +
      G.projects.map(function (p) {
        var hs = B && B.hashesFor ? B.hashesFor(p.id) : [];
        return '<tr><td class="fw-semibold"><a href="printing-projects.html?id=' + esc(p.id) +
          '"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</a>' +
          '<div class="small text-secondary"><code>' + esc(p.id) + '</code></div></td>' +
          '<td class="small">' + esc(p.cap) + '</td><td class="small">' + esc(p.kind) + '</td>' +
          '<td class="small">' + esc(p.level) + '</td><td class="small">' + esc(p.weeks) + '</td>' +
          '<td class="text-center small">' + (p.ch || []).length + '</td>' +
          '<td class="text-center small">' + (p.out || []).length + '</td>' +
          '<td class="text-center small">' + p.steps.length + '</td>' +
          '<td class="text-center small">' + p.tests.length + '</td>' +
          '<td class="text-center small">' + hs.length + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      box('note', 'The reference workshop these builds assume',
        table(['', ''], Object.keys(G.shop).filter(function (k) { return k !== 'note'; })
          .map(function (k) { return [k, G.shop[k]]; })) +
        '<p class="mb-0 small">' + esc(G.shop.note || '') + '</p>') +
      (B ? '<h2 class="mt-4">What was actually run</h2>' +
        '<p>' + nf(B.totals.files) + ' files were emitted across the ' + B.totals.projects +
        ' builds, ' + nf(B.totals.lines) + ' lines and ' + nf(B.totals.bytes) +
        ' bytes in all. Of ' + B.totals.steps + ' recorded verification steps, <strong>' +
        B.totals.ran + ' ran a real tool</strong>, ' + B.totals.failures + ' failed, and ' +
        B.totals.na + ' could not run because the tool is not installed on the machine that ' +
        'generated them. Across the seven services, ' + nf(B.totals.selfTestChecks) +
        ' self-test checks ran with ' + B.totals.selfTestFailures + ' failures, ' +
        nf(B.totals.rowsStored) + ' rows were stored in real SQLite and ' + B.totals.rowsRefused +
        ' duplicates were refused, and the two independent SHA-256 implementations agreed on all ' +
        nf(B.totals.files) + ' files. The full record is on every build page under ' +
        '<em>Verification</em>.</p>' +
        table(['', ''], [
          ['Operating system', B.host.os], ['Python', B.host.python],
          ['C++ compiler', B.host.avr], ['Shell', B.host.shell], ['Not installed', B.host.absent]
        ]) +
        '<p class="small text-muted mb-0">' + esc(B.note) + '</p>'
        : '')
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
        ['Controller', c.board.name],
        ['Artefact version', c.version + ', designs at revision ' + c.revision],
        ['Input channels', String((p.ch || []).length)],
        ['Outputs', String((p.out || []).length)],
        ['Netlist parentheses balance', c.pcb.balanced ? 'balanced' : 'NOT BALANCED'],
        ['Net nodes naming a component that does not exist', String((c.pcb.orphans || []).length)]
      ]) +
      '<h3>Why an AVR board</h3>' +
      '<p>Every build in this academy targets the ATmega328P, which is not the obvious choice and ' +
      'is a deliberate one: it is the only architecture whose compiler is installed on the machine ' +
      'that generated these files, so the firmware was really compiled rather than generated and ' +
      'left unchecked. A build that claims a compile it never ran is worse than a build that admits ' +
      'it cannot compile.</p>' +
      '<h3>What each channel is for</h3>' +
      table(['Key', 'Channel', 'What it measures and why it is converted that way'],
        (p.ch || []).map(function (ch) { return [code(ch[0]), ch[1], ch[2]]; })) +
      ((p.out || []).length
        ? '<h3>Outputs</h3>' + table(['Key', 'Output', 'What one activation means'],
          p.out.map(function (o) { return [code(o[0]), o[1], o[2]]; }))
        : '') +
      '<h3>Geometry and placement</h3>' +
      table(['Dimension', 'Value', 'Why that value'], p.geom) +
      '<h3>Build steps</h3>' + ol(p.steps) +
      '<h3>Acceptance tests</h3>' +
      table(['Test', 'What has to be true', 'Why it is in the list'], p.tests) +
      box('warning', 'None of these tests has been run',
        'The tests above are the tests this build <em>would</em> have to pass. Nothing has been ' +
        'constructed, so none of them has been performed and no result exists for any of them.') +
      '<h3>Safety</h3>' + ul(p.safety) +
      table(['Hazard', 'Control'], p.hazard) +
      (p.calc && p.calc.length
        ? '<h3>Calculators this build uses</h3><div class="chips">' +
          p.calc.map(function (id) { return H.calcChip(id); }).join('') + '</div>'
        : '') +
      (p.lessons && p.lessons.length
        ? '<h3>Lessons that teach it</h3><ul class="tight">' + p.lessons.map(function (id) {
          var l = G.lesson(id);
          return '<li><a href="printing-lesson.html?id=' + esc(id) + '">' + esc(l ? l.t : id) + '</a>' +
            (l ? ' <span class="text-secondary small">' + esc(l.mod) + '</span>' : '') + '</li>';
        }).join('') + '</ul>'
        : '') +
      (p.ref && p.ref.length
        ? '<h3>References behind it</h3><div class="chips">' +
          p.ref.map(function (id) { return H.refChip(id); }).join('') + '</div>'
        : '');
  }

  function cadTab(p, c) {
    return '<h3>Mechanical</h3>' +
      '<p>A parametric ' + esc(c.cad.kind) + ', written as a FreeCAD macro. The parameters below ' +
      'are the macro&rsquo;s own, so changing one in the file changes the solid; nothing in the ' +
      'table is a separate transcription that could drift from the code.</p>' +
      table(['Parameter', 'Value', 'Unit', 'What sets it'], c.cad.params) +
      codeBox(c.cad.file, 'Python (FreeCAD macro)', c.cad.macro, lineCount(c.cad.macro)) +
      box('warning', 'FreeCAD has never opened this file',
        'It was byte-compiled as Python, which proves only that it parses. No solid has been ' +
        'produced from it, no interference has been checked and no drawing has been generated. The ' +
        'dimensions are arithmetically consistent with the channel list and with each other, and ' +
        'that is the whole of the claim.');
  }

  function pcbTab(p, c) {
    return '<h3>Electronics</h3>' +
      '<p>A KiCad-format netlist with ' + c.pcb.comps.length + ' components on ' + c.pcb.nets.length +
      ' nets, generated from the channel list. Every component below appears in the netlist and ' +
      'every net node names a component that exists, because both tables and the file are built ' +
      'from one structure.</p>' +
      table(['Ref', 'Value', 'Footprint', 'What it is'],
        c.pcb.comps.map(function (k) { return [code(k.ref), k.value, code(k.foot), k.why]; })) +
      table(['Net', 'Nodes', 'Note'],
        c.pcb.nets.map(function (n) { return [code(n.name), n.nodes.join(', '), n.note]; })) +
      '<h3>Layout rules</h3>' + ul(c.pcb.rules) +
      '<h3>Pin assignment</h3>' +
      table(['Key', 'What it is', 'Interface', 'Pin', 'Note'],
        c.pcb.pins.map(function (r) { return [code(r[0]), r[1], code(r[2]), code(r[3]), r[4]]; })) +
      ((c.pcb.orphans || []).length
        ? box('warning', 'The generator found a net node with no component',
          ul(c.pcb.orphans))
        : box('note', 'Every net node names a component that exists',
          'The generator checks each node reference against its own component list and reports a ' +
          'mismatch rather than emitting a netlist that cannot be wired. For this build it found ' +
          'none, and the parentheses balance. Both are statements about the generated file, not ' +
          'about a board that has been made.')) +
      codeBox(c.pcb.file, 'KiCad netlist (S-expression)', c.pcb.netlist, lineCount(c.pcb.netlist)) +
      box('warning', 'KiCad has never opened this file',
        'No electrical rule check has been run, no footprint has been verified against a real part ' +
        'or any library, and no board has been laid out or manufactured. The netlist is well-formed ' +
        'by construction, not by a tool&rsquo;s confirmation.');
  }

  function simTab(p, c) {
    if (!c.sim.spice) {
      return '<h3>Simulation deck</h3>' +
        box('note', 'This build has no analogue front end to simulate',
          '<p class="mb-0">A deck is produced for each build that has a signal path whose behaviour ' +
          'follows from component values. An empty deck would have been easy to emit and would have ' +
          'meant nothing.</p>');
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
    return '<h3>Portable core</h3>' +
      '<p>The psychrometry, the channel conversions, the manufacturing arithmetic and every ' +
      'decision, as plain C++ with no hardware in it: ' + c.core.fns.length + ' functions, so the ' +
      'same code can be compiled for a desktop and compiled unchanged for the controller. ' +
      c.core.cases.length + ' reference values are asserted in the host test, and every one of ' +
      'them was computed first by an independent Python implementation written for the purpose.</p>' +
      codeBox(c.core.file, 'C++', c.core.src, lineCount(c.core.src)) +
      '<h3>Reference values</h3>' +
      table(['Expression', 'Expected', 'What it is'],
        c.core.cases.map(function (k) { return [code(k[0]), String(k[1]), k[2]]; })) +
      codeBox(c.core.testFile, 'C++ (host test)', c.core.test, lineCount(c.core.test)) +
      codeBox(c.core.checkFile, 'C++ (compile check)', c.core.check, lineCount(c.core.check)) +
      box('warning', 'Compiled, not executed',
        'The core was compiled with <code>' + esc(c.core.flags) + '</code> through the compile-check ' +
        'translation unit, which takes the address of all ' + c.core.fns.length + ' functions, with ' +
        'no warnings. There is no host C++ compiler on this machine — avr-g++ has no host C++ ' +
        'standard library — so the host test has never been compiled, never linked and never run, ' +
        'and not one of its ' + c.core.cases.length + ' assertions has ever been evaluated. What ' +
        'they have had is a second pair of eyes: each expected value was produced independently in ' +
        'Python and compared against the figure written into the file.');
  }

  function fwTab(p, c) {
    return '<h3>Controller firmware</h3>' +
      '<p>Firmware for the ' + esc(c.board.name) + ', emitting one record per sample with ' +
      c.fw.cols.length + ' columns.</p>' +
      '<div class="chips">' + c.fw.cols.map(function (k) {
        return '<span class="chip"><code>' + esc(k) + '</code></span>';
      }).join('') + '</div>' +
      codeBox(c.fw.file, 'C++ (AVR)', c.fw.src, lineCount(c.fw.src)) +
      codeBox('platformio.ini', 'INI', c.fw.ini, lineCount(c.fw.ini)) +
      box('note', 'This one really was compiled',
        'Compiled with <code>' + esc(c.fw.flags) + '</code> with no warnings. That is where the ' +
        'claim stops: it has never been linked against a board support package, never flashed and ' +
        'never run, and no sensor named in it has ever been connected to anything. The ' +
        'platformio.ini has never been built, and its library versions are a starting point rather ' +
        'than a combination seen to work together.');
  }

  function piTab(p, c) {
    return '<h3>Recording service</h3>' +
      '<p>A Python service that reads the controller&rsquo;s records, flags quality, refuses ' +
      'duplicates and stores them in SQLite. It records ' + c.pi.cols.length + ' channels, keeps a ' +
      'migrations table so a schema change can be seen rather than guessed, and keeps a files table ' +
      'holding each artefact&rsquo;s path, size, hash and note.</p>' +
      '<div class="chips">' + c.pi.cols.map(function (k) {
        return '<span class="chip"><code>' + esc(k) + '</code></span>';
      }).join('') + '</div>' +
      codeBox(c.pi.file, 'Python 3', c.pi.src, lineCount(c.pi.src)) +
      codeBox(c.pi.unitFile, 'systemd unit', c.pi.unit, lineCount(c.pi.unit)) +
      codeBox('install.sh', 'Shell', c.pi.install, lineCount(c.pi.install)) +
      box('note', 'This one was actually run',
        'The service was byte-compiled, then executed twice on the machine that generated it: once ' +
        'with <code>--selftest</code> and once with a two-hour <code>--replay</code> against a real ' +
        'SQLite database. It created the schema, stored the rows and refused every duplicate. The ' +
        'counts are in the <em>Verification</em> tab. Every row it has ever stored was synthetic: no ' +
        'controller has ever been attached to this machine. The systemd unit was not run at all — ' +
        'there is no systemd here — and the installer was syntax-checked with <code>sh -n</code> ' +
        'and never executed.');
  }

  function bomTab(p, c) {
    return '<h3>Bill of materials</h3>' +
      '<p>' + c.bom.length + ' lines, generated from the channel list and the component list, so ' +
      'the quantities match the netlist rather than being counted by hand.</p>' +
      table(['#', 'Item', 'Specification', 'Qty', 'Why it is there'],
        c.bom.map(function (b) { return [String(b.line), b.item, b.spec, b.qty, b.why]; })) +
      box('warning', 'No price, no supplier, no availability',
        'This list carries no cost of any kind. Nothing has been quoted, sourced or purchased, and ' +
        'no part number here has been checked against a distributor&rsquo;s catalogue.');
  }

  function verifyTab(p, c) {
    if (!B) return none('The build record is not loaded on this page.');
    var st = B.stepsFor(p.id), hs = B.hashesFor(p.id);
    var ran = st.filter(function (s) { return s.status === 'pass'; }).length;
    var bad = st.filter(function (s) { return s.status === 'fail'; }).length;
    var na = st.filter(function (s) { return s.status === 'na'; }).length;
    return '<h3 id="build">What was run, and what could not be</h3>' +
      '<p>The generator that produced every file on this page was run on the machine described ' +
      'below, and the real tools were run against its output on ' + esc(B.when) + '. Of ' +
      st.length + ' recorded steps for this build, <strong>' + ran + ' ran a real tool and ' +
      'passed</strong>, ' + bad + ' failed, and ' + na + ' could not run at all.</p>' +
      table(['File', 'Tool', 'Status', 'What happened'], st.map(function (s) {
        return [code(s.name), s.tool, raw(pill(s.status)), s.note];
      })) +
      '<h3>The artefacts and what has read each one</h3>' +
      table(['File', 'What it is', 'What was actually done to it'], E.files(c)) +
      '<h3>File hashes</h3>' +
      '<p>Each hash was computed twice: once by Python&rsquo;s <code>hashlib</code> on the machine ' +
      'that wrote the file, and once by this site&rsquo;s own JavaScript implementation, which the ' +
      '<a href="tests.html">test page</a> checks against the published vectors for the empty string ' +
      'and for <code>abc</code> before it is used for anything. The last column is whether the two ' +
      'agreed; a disagreement would mean this page and the recorded build have drifted apart.</p>' +
      table(['File', 'Bytes', 'Lines', 'SHA-256', 'Agreed'], hs.map(function (f) {
        return [code(f.name), nf(f.bytes), String(f.lines),
          raw('<code class="small">' + esc(f.sha256) + '</code>'),
          raw(pill(f.agree ? 'met' : 'unmet'))];
      })) +
      box('info', 'The machine these numbers come from',
        table(['', ''], [
          ['Operating system', B.host.os], ['Python', B.host.python],
          ['C++ compiler', B.host.avr], ['Shell', B.host.shell], ['Not installed', B.host.absent]
        ])) +
      '<p class="small text-muted mb-0">' + esc(B.note) + '</p>';
  }

  function projectPage(p) {
    var c = E.build(p);
    var side = '<div class="side-label">The ' + G.projectCount() + ' builds</div><ol class="lesson-list">' +
      G.projects.map(function (o) {
        return '<li><a href="printing-projects.html?id=' + esc(o.id) + '"' +
          (o.id === p.id ? ' class="fw-semibold"' : '') + '><i class="bi ' + esc(o.icon) + '"></i> ' +
          esc(o.name) + '</a><span class="side-label">' + esc(o.id) + ' · ' + esc(o.kind) + '</span></li>';
      }).join('') + '</ol>';
    var main = crumbs([['Home', 'index.html'], ['Agricultural 3D Printing Academy', 'printing.html'],
      ['Builds', 'printing-projects.html'], [p.name, '']]) +
      '<h1 class="mb-1"><i class="bi ' + esc(p.icon) + '"></i> ' + esc(p.name) + '</h1>' +
      '<p class="small text-secondary mb-3"><code>' + esc(p.id) + '</code> · ' + esc(p.kind) +
      ' · ' + esc(p.level) + ' · ' + esc(p.weeks) + ' · ' + (p.ch || []).length + ' channels · ' +
      (p.out || []).length + ' outputs</p>' +
      tabs([['po', 'Overview', 'bi-info-circle'],
        ['pm', 'Mechanical', 'bi-bounding-box'],
        ['pe', 'Electronics', 'bi-cpu'],
        ['ps', 'Simulation', 'bi-activity'],
        ['pc', 'Core', 'bi-braces'],
        ['pf', 'Firmware', 'bi-memory'],
        ['pi', 'Service', 'bi-hdd'],
        ['pb', 'Bill of materials', 'bi-list-ol'],
        ['pv', 'Verification', 'bi-clipboard-check']]) +
      '<div class="tab-content">' +
      pane('po', projOverviewTab(p, c), true) +
      pane('pm', cadTab(p, c)) +
      pane('pe', pcbTab(p, c)) +
      pane('ps', simTab(p, c)) +
      pane('pc', coreTab(p, c)) +
      pane('pf', fwTab(p, c)) +
      pane('pi', piTab(p, c)) +
      pane('pb', bomTab(p, c)) +
      pane('pv', verifyTab(p, c)) +
      '</div>';
    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    openTabParam();
    openHash();
  }

  /* ---------------------------------------------------------------- specification page */
  function traceFor(n) {
    var r = null;
    S.trace.forEach(function (t) { if (String(t[0]) === String(n)) r = t; });
    if (!r) return '';
    return box('note', 'What this academy did with clause ' + n,
      '<p class="mb-1"><strong>Where it went.</strong> ' + esc(r[2]) + '</p>' +
      '<p class="mb-0">' + esc(r[3]) + '</p>');
  }
  function specSection(id, n, title, html) {
    return '<section class="panel mb-3" id="' + id + '">' +
      '<div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">' +
      '<h2 class="h5 mb-0">' + esc(n) + '. ' + esc(title) + '</h2>' +
      '<span class="side-label">A3PIS-SRS-001 §' + esc(n) + '</span></div>' + html + '</section>';
  }

  function specPage() {
    var clauses = S.trace.map(function (t) { return [t[0], t[1]]; });
    var side = '<div class="side-label">' + clauses.length + ' clauses</div><ol class="lesson-list">' +
      clauses.map(function (cl) {
        return '<li><a href="#s' + esc(cl[0]) + '">' + esc(cl[1]) + '</a>' +
          '<span class="side-label">§' + esc(cl[0]) + '</span></li>';
      }).join('') + '</ol>';

    var main = crumbs([['Home', 'index.html'], ['Agricultural 3D Printing Academy', 'printing.html'],
      [S.doc.id, '']]) +
      '<h1 class="mb-1">' + esc(S.doc.id) + '</h1>' +
      '<p class="small text-secondary mb-3">' + esc(S.doc.title) + ' · version ' +
      esc(S.doc.version) + ' · ' + esc(S.doc.status) + ' · supplied ' + esc(S.source.supplied) + '</p>' +
      NOTICE + IDNOTE +

      specSection('s1', '1', 'Introduction',
        '<p>' + esc(S.purpose) + '</p><p>' + esc(S.vision) + '</p>' +
        '<h3 class="h6">The ' + S.objectives.length + ' objectives</h3>' + ul(S.objectives) +
        '<h3 class="h6">The ' + S.scope.length + ' scope statements</h3>' + ul(S.scope) +
        '<h3 class="h6">The ' + S.definitions.length + ' definitions</h3>' +
        table(['Term', 'Meaning'], S.definitions) +
        traceFor('1')) +

      specSection('s2', '2', 'System overview',
        table(['', ''], [
          ['Application type', S.doc.appType], ['Deployment', S.doc.deployment],
          ['Technology', S.doc.technology], ['Architecture', S.doc.architecture]
        ]) +
        '<h3 class="h6">The ' + S.components.length + ' components</h3>' + ul(S.components) +
        '<h3 class="h6">Technology stack</h3>' +
        '<p class="small">' + esc(S.techRule) + '</p>' +
        table(['Layer', 'Named technology'], S.tech) +
        '<p class="small">' + esc(S.techNote) + '</p>' +
        '<h3 class="h6">Deployment modes</h3>' +
        '<p class="small">' + esc(S.deploymentRule) + '</p>' + ul(S.deploymentModes) +
        traceFor('2')) +

      specSection('s3', '3', 'User roles and permissions',
        '<p>' + esc(S.roleNote) + '</p>' +
        table(['Roles', 'Permissions'], [[raw(ul(S.roles)), raw(ul(S.permissions))]]) +
        '<p class="small">' + esc(S.permissionRule) + '</p>' +
        traceFor('3')) +

      specSection('s4', '4', 'Functional modules',
        '<p>' + S.moduleCount() + ' modules carrying ' + S.requirementCount() +
        ' requirement items. Every one of them is reproduced in full on the ' +
        '<a href="printing.html?t=modules">modules tab</a>, together with the lessons built on it.</p>' +
        '<p>' + esc(S.moduleNote) + '</p>' +
        table(['Module', 'Id', 'Title', 'Part', 'Items', 'Taught by'], S.modules.map(function (m) {
          var n = 0;
          (m.groups || []).forEach(function (gp) { n += gp[1].length; });
          var taught = G.lessonsOfModule(m.no);
          return [m.no, code(m.id),
            raw('<a href="printing.html?t=modules#m-' + esc(m.id) + '">' + esc(m.title) + '</a>'),
            m.part, String(n),
            raw(taught.length ? taught.map(function (l) {
              return '<a href="printing-lesson.html?id=' + esc(l.id) + '">' + esc(l.id) + '</a>';
            }).join(', ') : '<span class="text-muted">none</span>')];
        })) +
        traceFor('4')) +

      specSection('s5', '5', 'Engineering requirements',
        '<h3 class="h6">CAD</h3>' + ul(S.cadReq) +
        '<h3 class="h6">Manufacturing</h3>' + ul(S.mfgReq) +
        '<h3 class="h6">Calculation</h3>' +
        '<p class="small">' + esc(S.calcRule) + '</p>' + ul(S.calcReq) +
        '<p class="small">' + esc(S.calcNote) + '</p>' +
        '<h3 class="h6">AI</h3>' +
        '<p class="small">' + esc(S.aiRule) + '</p>' + ul(S.aiReq) +
        traceFor('5')) +

      specSection('s6', '6', 'Database architecture',
        '<p>' + esc(S.dbRule) + ' Platform: ' + esc(S.dbPlatform) + ', database <code>' +
        esc(S.dbName) + '</code>.</p>' +
        table(['Domain', 'Entities'], S.dbDomains.map(function (d) {
          return [d[0], raw(d[1].map(function (e) {
            return '<code class="me-1">' + esc(e) + '</code>';
          }).join(' '))];
        })) +
        '<p class="small">' + esc(S.dbNote) + '</p>' +
        traceFor('6')) +

      specSection('s7', '7', 'API architecture',
        '<p>' + esc(S.apiRule) + ' Base path <code>' + esc(S.apiBase) + '</code>, ' +
        S.endpointCount() + ' endpoints in ' + S.api.length + ' groups.</p>' +
        table(['Group', 'Endpoints'], S.api.map(function (gp) { return [gp[0], raw(ul(gp[1]))]; })) +
        '<h3 class="h6">Real-time events</h3>' +
        '<div class="chips">' + S.wsEvents.map(function (e) {
          return '<span class="chip"><code>' + esc(e) + '</code></span>';
        }).join('') + '</div>' +
        traceFor('7')) +

      specSection('s8', '8', 'AI architecture',
        '<p>Frameworks: ' + esc((S.aiFrameworks || []).join(' ')) + '</p>' +
        table(['#', 'Model', 'What it is given'], S.aiModels.map(function (m) {
          return [String(m.n), m.name, raw('<p class="mb-1 small">' + esc(m.what) + '</p>' + ul(m.items))];
        })) +
        '<h3 class="h6">Lifecycle</h3>' + ol(S.aiLifecycle) +
        '<h3 class="h6">Safety</h3>' + ul(S.aiSafety) +
        '<p class="small">' + esc(S.aiNote) + '</p>' +
        traceFor('8')) +

      specSection('s9', '9', 'Hardware requirements',
        '<p>' + esc(S.hardwareRule) + '</p>' +
        table(['Class', 'Specification'], S.hardware.map(function (hw) {
          return [hw[0], raw(ul(hw[1]))];
        })) +
        traceFor('9')) +

      specSection('s10', '10', 'Non-functional requirements',
        '<p>' + S.nfrCount() + ' requirements in ' + S.nfr.length + ' groups.</p>' +
        S.nfr.map(function (gp) {
          return '<h3 class="h6 mt-3">' + esc(gp[0]) + '</h3>' +
            table(['Id', 'Requirement'], gp[1].map(function (r) { return [code(r[0]), r[1]]; }));
        }).join('') +
        '<p class="small">' + esc(S.offlineNote) + '</p>' +
        traceFor('10')) +

      specSection('s11', '11', 'File format support',
        '<p>' + esc(S.formatRule) + '</p>' +
        table(['Format', 'Purpose'], S.formats) +
        traceFor('11')) +

      specSection('s12', '12', 'Printer communication',
        '<h3 class="h6">Interfaces</h3>' + ul(S.commInterfaces) +
        '<h3 class="h6">The adapter contract</h3>' + ul(S.adapterContract) +
        '<h3 class="h6">Safety requirements</h3>' + ul(S.printerSafety) +
        box('warning', 'The clause this academy will not pretend to satisfy',
          '<p class="mb-0">' + esc(S.safetyNote) + '</p>') +
        traceFor('12')) +

      specSection('s13', '13', 'Software development requirements',
        table(['Layer', 'Named technology'], S.devStack) +
        '<h3 class="h6">Test tools</h3>' + ul(S.testTools) +
        '<h3 class="h6">Dependency rules</h3>' + ul(S.depRules) +
        traceFor('13')) +

      specSection('s14', '14', 'Development roadmap',
        '<p>' + S.roadmap.length + ' phases.</p>' +
        table(['Phase', 'Name', 'Months', 'Work'], S.roadmap.map(function (r) {
          return [r[0], r[1], r[2], raw(ul(r[3]))];
        })) +
        '<p class="small">' + esc(S.roadmapNote) + '</p>' +
        traceFor('14')) +

      specSection('s15', '15', 'Testing requirements',
        S.testing.map(function (gp) {
          return '<h3 class="h6 mt-3">' + esc(gp[0]) + '</h3>' + ul(gp[1]);
        }).join('') +
        '<p class="small">' + esc(S.offlineTestRule) + '</p>' +
        traceFor('15')) +

      specSection('s16', '16', 'Acceptance criteria',
        '<p>' + esc(S.acceptanceNote) + '</p>' +
        table(['Id', 'Criterion', 'Verdict', 'Why that verdict'], S.acceptance.map(function (a) {
          return [code(a.id), a.req, raw(pill(a.verdict)), a.note];
        })) +
        traceFor('16')) +

      specSection('s17', '17', 'Security and risk management',
        '<h3 class="h6">Security requirements</h3>' + ul(S.security) +
        '<h3 class="h6">Risks and the mitigation the document states</h3>' +
        table(['Risk', 'Mitigation'], S.risks) +
        traceFor('17')) +

      specSection('s18', '18', 'Backup and recovery',
        '<p>' + esc(S.backupPolicy) + '</p>' + ul(S.backupScope) +
        table(['Objective', 'Value'], S.recovery) +
        '<p class="small">' + esc(S.recoveryRule) + '</p>' +
        traceFor('18')) +

      specSection('s19', '19', 'Future expansion',
        '<p>' + esc(S.expansionRule) + '</p>' + ul(S.expansion) +
        traceFor('19')) +

      specSection('s20', '20', 'Final baseline',
        '<p>' + esc(S.baselineRule) + '</p>' + table(['', ''], S.baseline) +
        '<p>' + esc(S.finalObjective) + '</p>' +
        box('note', 'Ten statements you can check against this folder',
          '<p class="mb-2">' + esc(S.reviewNote) + '</p>' + ol(S.review)) +
        traceFor('20'));

    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
    scrollToHash();
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'printing') {
      var c = AR.param('c') && G.course(AR.param('c'));
      if (c) { coursePage(c); }
      else { $('#content').addClass('container ar-page'); overview(); }
    }
    if (page === 'printing-lesson') {
      var m = AR.param('id') && G.lesson(AR.param('id'));
      if (m) lessonPage(m);
      else {
        $('#content').addClass('container ar-page').html(
          crumbs([['Home', 'index.html'], ['Agricultural 3D Printing Academy', 'printing.html'],
            ['Lesson', '']]) +
          '<h1>Pick a lesson</h1>' +
          box('info', 'No lesson named',
            'This page needs a lesson id, for example ' +
            '<code>printing-lesson.html?id=A3P-C01-01</code>. The full list of ' + G.lessonCount() +
            ' lessons is on the <a href="printing.html?t=curriculum">curriculum tab</a>.'));
      }
    }
    if (page === 'printing-projects') {
      var p = findProject(AR.param('id'));
      if (p) projectPage(p); else projectIndex();
    }
    if (page === 'printing-spec') { $('#content').addClass('container-fluid'); specPage(); }
    $(window).on('hashchange', function () { openHash(); scrollToHash(); });
  });
}(jQuery));
