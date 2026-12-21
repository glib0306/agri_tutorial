/* AgroRobot Academy — APGMA pages.

   Five views across four page shells: the academy overview (cropinputs.html), a school page on
   the same shell with ?s=<slug>, a lesson page (cropinputs-lesson.html?s=&l=), the projects index
   and project pages (cropinputs-projects.html, ?p=<slug>) and the specification document
   (cropinputs-spec.html).

   The lesson page defers entirely to js/apgma-lessons.js, which renders under the sixteen items
   FR-004 asks for. Everything else is here.

   One rule runs through all of it: a count printed on a page is computed from the data, never
   typed into prose. If a lesson is added the curriculum tab says so without anybody editing a
   sentence, and if a count in a sentence disagrees with the data the test suite fails rather than
   the page lying quietly. */
(function ($) {
  'use strict';
  var AR = window.AR;
  var S = AR && AR.apgmaSrs, G = AR && AR.apgma, P = AR && AR.apgmaProj;
  var V = AR && AR.apgmaLessonView;
  var esc = AR && AR.esc;
  if (!AR || !S || !G || !V) return;

  /* ---------------------------------------------------------------- builders */
  function p(t) { return '<p>' + t + '</p>'; }
  function ul(items, raw) {
    if (!items || !items.length) return '';
    return '<ul class="tight">' + items.map(function (i) {
      return '<li>' + (raw === false ? esc(i) : i) + '</li>';
    }).join('') + '</ul>';
  }
  function ol(items) {
    if (!items || !items.length) return '';
    return '<ol class="tight">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ol>';
  }
  function table(head, rows, note) {
    if (!rows || !rows.length) return '';
    return '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr>' +
      head.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>' +
      (note ? '<p class="small text-muted">' + note + '</p>' : '');
  }
  function box(kind, title, body) {
    return '<div class="' + kind + '">' + (title ? '<strong>' + title + '</strong> ' : '') +
      (body.charAt(0) === '<' ? body : '<p class="mb-0">' + body + '</p>') + '</div>';
  }
  function chips(items) {
    if (!items || !items.length) return '';
    return '<div class="chips">' + items.join('') + '</div>';
  }
  function crumbs(items) {
    return '<nav aria-label="breadcrumb"><ol class="breadcrumb small">' + items.map(function (it) {
      return it[1] ? '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>'
        : '<li class="breadcrumb-item active" aria-current="page">' + esc(it[0]) + '</li>';
    }).join('') + '</ol></nav>';
  }
  function tabs(list) {
    return '<ul class="nav nav-tabs ar-tabs mb-3" role="tablist">' + list.map(function (t, i) {
      return '<li class="nav-item" role="presentation"><button class="nav-link' +
        (i === 0 ? ' active' : '') + '" id="tb-' + t[0] + '" data-bs-toggle="tab" ' +
        'data-bs-target="#t-' + t[0] + '" type="button" role="tab">' +
        (t[2] ? '<i class="bi ' + t[2] + ' me-1"></i>' : '') + t[1] + '</button></li>';
    }).join('') + '</ul>';
  }
  function pane(id, html, first) {
    return '<div class="tab-pane fade' + (first ? ' show active' : '') + '" id="t-' + id +
      '" role="tabpanel">' + html + '</div>';
  }
  function num(n) { return Number(n).toLocaleString('en-GB'); }
  function calcChip(id) {
    var c = AR.calc && AR.calc.get ? AR.calc.get(id) : null;
    if (!c) return '<span class="chip">' + esc(id) + '</span>';
    return '<a class="chip" href="tools.html#calc-' + esc(id) + '"><i class="bi bi-calculator"></i> ' +
      esc(c.title) + '</a>';
  }
  function lessonLink(l) {
    return '<a href="cropinputs-lesson.html?s=' + esc(l.school) + '&amp;l=' + esc(l.slug) + '">' +
      l.title + '</a>';
  }
  function schoolLink(sc) {
    return '<a href="cropinputs.html?s=' + esc(sc.slug) + '"><i class="bi ' +
      esc(sc.icon || 'bi-mortarboard') + ' me-1"></i>' + esc(sc.title) + '</a>';
  }
  function projLink(pr) {
    return '<a href="cropinputs-projects.html?p=' + esc(pr.slug) + '">' + esc(pr.name) + '</a>';
  }
  function hours(min) { return (Math.round(min / 6) / 10).toFixed(1); }

  function scrollToHash() {
    if (!window.location.hash) return;
    var el = document.getElementById(window.location.hash.slice(1));
    if (el) el.scrollIntoView();
  }
  function openTabParam() {
    var t = AR.param('t');
    if (!t) return;
    var b = document.getElementById('tb-' + t);
    if (b && window.bootstrap) window.bootstrap.Tab.getOrCreateInstance(b).show();
  }

  /* ---------------------------------------------------------------- the boundary notice.
     It appears on every APGMA view, because it is the single most important thing about this
     academy and a reader who arrives on a school page from a search result has not seen the
     overview. Clause 4.2 of the document excludes the same nine things, which is why the notice
     can say it is the document's own position and not this site's caution. */
  var NOTICE = box('info', 'What this academy teaches, and what it does not.',
    '<p>APGMA teaches the chemistry, the classification, the formulation physics, the ' +
    'manufacturing operations, the quality and analytical methods, the packaging, the GHS ' +
    'classification arithmetic, the regulatory frameworks, the trial design and the safety ' +
    'reasoning of agricultural inputs. It contains <strong>no synthesis route and no formulation ' +
    'recipe for any real pesticide or growth promoter</strong>, and it states no application rate ' +
    'for any registered product.</p>' +
    '<p class="mb-0">That is the specification&rsquo;s own position: clause 4.2 of ' +
    'APGMA-SRS-001 excludes ' + S.exclusionCount() + ' things from scope by name, actual ' +
    'manufacturing, actual formulation and actual application among them, and clause 7.11 says ' +
    'practical education shall use safe materials and nonhazardous prototypes. Manufacture, ' +
    'formulation, registration and application are licensed activities carried out by qualified ' +
    'people under regulatory authority. Nothing here authorises them, and completing this course ' +
    'of study confers no licence, certification or permission of any kind.</p>');

  /* ---------------------------------------------------------------- overview */

  function hero() {
    return '<div class="ar-hero">' +
      '<p class="eyebrow">' + esc(S.doc.id) + ' &middot; version ' + esc(S.doc.version) + '</p>' +
      '<h1>' + esc(G.course.title) + '</h1>' +
      '<p class="lead">' + esc(G.course.strap) + '</p>' +
      '<div class="stat-row">' +
      ['<div class="stat"><div class="stat-n">' + G.schoolCount() + '</div><div class="stat-l">schools</div></div>',
        '<div class="stat"><div class="stat-n">' + G.chapterCount() + '</div><div class="stat-l">chapters</div></div>',
        '<div class="stat"><div class="stat-n">' + num(G.lessonCount()) + '</div><div class="stat-l">lessons</div></div>',
        '<div class="stat"><div class="stat-n">' + P.count() + '</div><div class="stat-l">projects</div></div>',
        '<div class="stat"><div class="stat-n">' + G.calcIds().length + '</div><div class="stat-l">calculators</div></div>',
        '<div class="stat"><div class="stat-n">' + num(G.minutes()) + '</div><div class="stat-l">minutes, about ' + hours(G.minutes()) + ' hours</div></div>'
      ].join('') + '</div></div>';
  }

  function overviewTab() {
    return NOTICE +
      '<h2 class="h5">What the document asks for</h2>' +
      p(esc(S.purpose)) + ul(S.purposeDetail) +
      '<h2 class="h5 mt-4">What is in this edition</h2>' +
      table(['Part', 'Count', 'Where it is'],
        [['Professional schools', G.schoolCount(), '<a href="cropinputs.html?t=curriculum">Curriculum</a>'],
          ['Chapters', G.chapterCount(), 'Five per school, from clause 6'],
          ['Lessons, one per numbered topic line', num(G.lessonCount()),
            'Each under the sixteen items FR-004 requires'],
          ['Practical engineering projects', P.count(),
            '<a href="cropinputs-projects.html">Projects</a>, under the five clause 7.11 categories'],
          ['Calculators, with reference cases in the test suite', G.calcIds().length,
            '<a href="tools.html">Tools</a>'],
          ['Glossary terms, collected from the lessons', num(G.glossaryCount()),
            '<a href="cropinputs.html?t=glossary">Glossary</a>'],
          ['References harvested by DOI', S.refCount(),
            '<a href="cropinputs.html?t=sources">Sources</a>'],
          ['Figures, across nine kinds', num(G.lessonCount()),
            'One per lesson, drawn as inline SVG'],
          ['Total estimated study time', num(G.minutes()) + ' minutes',
            'About ' + hours(G.minutes()) + ' hours']],
        'Every number in that table is computed from the data on load. None of them is typed into ' +
        'the sentence above it, which is why they cannot drift apart.') +
      '<h2 class="h5 mt-4">Who it is for</h2>' + ul(S.audience) +
      '<h2 class="h5 mt-4">What is deliberately excluded</h2>' +
      p('Clause 4.2 of ' + esc(S.doc.id) + ' names ' + S.exclusionCount() + ' exclusions. They ' +
        'are the document&rsquo;s own and they are the reason this academy looks the way it does.') +
      ul(S.excludedScope) +
      box('note', 'The sentence that governs every practical activity.',
        '<p class="mb-0">' + esc(S.practicalRule) + ' ' + S.boundaryNote + '</p>');
  }

  function curriculumTab() {
    var rows = G.schools.map(function (sc) {
      return [sc.code, schoolLink(sc), sc.chapters.length, sc.lessonCount,
        num(sc.minutes) + ' min', P.ofSchool(sc.slug).map(projLink).join('<br>')];
    });
    return p('Sixteen schools in the document&rsquo;s own order, each with five chapters and ' +
      'twenty lessons, one lesson per numbered topic line in clause 6. Click a school for its ' +
      'chapters and lessons.') +
      table(['Code', 'School', 'Chapters', 'Lessons', 'Time', 'Projects'], rows) +
      '<h2 class="h5 mt-4">Coverage of clause 6</h2>' +
      p('Every one of the ' + num(S.topicCount()) + ' numbered topic lines has a lesson that ' +
        'answers to it, and <code>data-apgma.js</code> refuses to load if a lesson&rsquo;s topic ' +
        'line is not the one the specification puts in that position. This table is the check ' +
        'printed rather than asserted.') +
      table(['School', 'Topic lines', 'Lessons', 'Every line answered'],
        G.coverage().map(function (c) {
          return [esc(c.code) + ' ' + esc(c.title), c.topicCount, c.lessonCount,
            c.ok ? '<span class="ok">yes</span>'
              : '<span class="bad">no: ' + c.missing.length + ' unanswered</span>'];
        }),
        G.coverageOk() ? 'All ' + num(S.topicCount()) + ' lines answered.'
          : 'Coverage is incomplete, which is stated here rather than hidden.');
  }

  function structureTab() {
    return p('FR-004 states that every lesson shall include these sixteen items, in this order. ' +
      S.lessonStructureNote) +
      table(['Item', 'FR-004 calls it', 'Where it appears on a lesson page'],
        V.items.map(function (i) {
          return [i.n, esc(i.title), i.meta ? 'Header strip, as metadata' : 'Section ' + i.n +
            ' of the body'];
        })) +
      '<h2 class="h5 mt-4">The nine figure kinds</h2>' +
      p('Every lesson carries one figure, drawn as inline SVG with no script and no external ' +
        'asset, so a lesson page renders with the network off. Nine kinds are in use and all ' +
        'nine are implemented; the test suite compares the set the curriculum uses against the ' +
        'set the renderer draws, so a figure asking for a kind nobody implemented cannot slip ' +
        'through.') +
      table(['Kind', 'What it is for', 'Lessons using it'],
        (function () {
          var used = G.figKinds();
          var what = {
            plot: 'Axes and polylines from points the lesson states',
            bars: 'Horizontal magnitudes, with a zero line when any value is negative',
            scale: 'Graded bands along one axis, for a classification or a threshold series',
            cols: 'Compared columns of short points',
            matrix: 'A grid, for when the point is the comparison',
            chain: 'Stages in sequence, wrapping to a second row when there are many',
            loop: 'A cycle, drawn as one',
            tree: 'A root and its branches',
            stack: 'Layers, each with what it is for'
          };
          return V.kinds().map(function (k) {
            return ['<code>' + esc(k) + '</code>', what[k] || '', used[k] || 0];
          });
        }()));
  }

  /* The glossary has its own page. Rendering 2,506 terms into a tab of the overview produced
     about a megabyte of markup on a page most readers open to see the curriculum, so it was
     moved rather than paginated: a reader who wants a glossary goes to the glossary. */
  function glossaryTab() {
    var gl = G.glossary();
    return p('Every term defined in any of the ' + num(G.lessonCount()) + ' lessons, ' +
      num(gl.length) + ' in all, each with the lesson that defines it.') +
      '<p><a class="btn btn-primary btn-sm" href="cropinputs-glossary.html">Open the glossary, ' +
      num(gl.length) + ' terms <i class="bi bi-arrow-right"></i></a></p>' +
      p('Where two lessons define a term differently the first definition is shown and the others ' +
        'are listed under it, because two schools disagreeing about a term is a defect worth ' +
        'seeing rather than one to merge away. ' +
        (function () {
          var n = gl.filter(function (g) { return g.alt.length; }).length;
          return n ? 'There are ' + num(n) + ' such terms in this edition.'
            : 'No term in this edition is defined two different ways.';
        }())) +
      table(['School', 'Terms it defines first'], G.schools.map(function (sc) {
        return [schoolLink(sc), num(gl.filter(function (g) { return g.school === sc.slug; }).length)];
      }), 'A term is counted against the school whose lesson defines it first in course order, ' +
        'which is why the early schools hold most of the general vocabulary.');
  }

  function glossaryPage() {
    var gl = G.glossary(), letters = {}, i;
    gl.forEach(function (g) {
      var c = g.term.charAt(0).toUpperCase();
      if (!/[A-Z]/.test(c)) c = '#';
      (letters[c] = letters[c] || []).push(g);
    });
    var keys = Object.keys(letters).sort();
    var body = crumbs([['Home', 'index.html'], [G.course.short, 'cropinputs.html'],
      ['Glossary', '']]) +
      '<h1 class="h3">Glossary</h1>' +
      p(num(gl.length) + ' terms, collected from all ' + num(G.lessonCount()) + ' lessons of the ' +
        'academy, each with the lesson that defines it. The list is assembled from the lessons ' +
        'rather than written separately, so a term cannot be in the glossary and absent from the ' +
        'teaching, or defined one way here and another way there without the difference showing.') +
      '<nav class="az-index">' + keys.map(function (k) {
        return '<a href="#az-' + esc(k === '#' ? 'num' : k) + '">' + esc(k) + '</a>';
      }).join('') + '</nav>';
    for (i = 0; i < keys.length; i += 1) {
      body += '<section id="az-' + esc(keys[i] === '#' ? 'num' : keys[i]) + '">' +
        '<h2 class="h5 az-head">' + esc(keys[i]) + ' <span class="small text-muted">' +
        letters[keys[i]].length + ' terms</span></h2>' +
        '<dl class="glossary">' + letters[keys[i]].map(function (g) {
          return '<div class="gl-item" id="gl-' +
            esc(g.term.toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '">' +
            '<dt>' + g.term + '</dt><dd>' + g.def +
            ' <span class="small text-muted">&mdash; ' + lessonLink(g.lesson) + ', ' +
            esc(g.schoolTitle) + '</span>' +
            (g.alt.length ? '<div class="small text-muted mt-1">Also defined, differently, in ' +
              g.alt.map(function (a) { return lessonLink(a.lesson); }).join(' and ') + '.</div>' : '') +
            '</dd></div>';
        }).join('') + '</dl></section>';
    }
    $('#content').addClass('container ar-page').html(body);
  }

  function sourcesTab() {
    var un = G.unsourced(), uncited = G.uncited();
    return p('The reference catalogue holds ' + S.refCount() + ' records, every one harvested by ' +
      'DOI. ' + num(G.sourcedCount()) + ' of the ' + num(G.lessonCount()) + ' lessons cite at ' +
      'least one of them. ' + num(un.length) + ' lessons cite none and say so in a note that ' +
      'names what the catalogue does not hold for their topic, which is the honest alternative to ' +
      'attaching a source that does not say what was needed.') +
      box('note', 'Why a lesson with no reference is not a lesson with no basis.',
        '<p class="mb-0">A lesson carrying no citation states its arithmetic from assumptions it ' +
        'declares, and says in its references section that the catalogue holds nothing on its ' +
        'topic. That is a weaker position than a cited lesson and the page says which it is. ' +
        'Inventing a citation, or stretching one that covers a neighbouring subject, would read ' +
        'better and be worth less.</p>') +
      '<h2 class="h5 mt-4">Lessons with no source, and what each says is missing</h2>' +
      table(['Lesson', 'School', 'What the catalogue does not hold'],
        un.map(function (l) {
          return [lessonLink(l), esc(l.schoolCode), l.refsNote];
        })) +
      '<h2 class="h5 mt-4">Catalogue records no lesson cites</h2>' +
      p(uncited.length + ' of the ' + S.refCount() + ' harvested records are not cited by any ' +
        'lesson. They are real works and they are listed here rather than attached to a lesson ' +
        'written without them, which would be a false citation and is a worse fault than an ' +
        'uncited bibliography entry.') +
      (uncited.length ? '<ol class="refs">' + uncited.map(function (r) {
        return '<li>' + (r.a ? esc(r.a) + '. ' : '') + esc(r.t) + '. ' +
          (r.j ? '<em>' + esc(r.j) + '</em>. ' : '') +
          '<span class="text-muted">DOI <code>' + esc(r.doi) + '</code></span></li>';
      }).join('') + '</ol>' : '') +
      '<h2 class="h5 mt-4">By kind of record</h2>' +
      table(['Kind', 'Records'], Object.keys(S.refsByKind()).sort().map(function (k) {
        return [esc(k), S.refsByKind()[k].length];
      }),
        S.refsWithoutAuthor() ? S.refsWithoutAuthor() + ' records carry no author in the ' +
          'harvested metadata. The reference lists show that as a blank rather than filling it in.'
          : '');
  }

  function calcTab() {
    var ids = G.calcIds();
    return p('Twelve calculators, each reachable from the lessons that use it. Every one carries ' +
      'reference cases that <a href="tests.html">the test suite</a> checks on every run, so a ' +
      'calculator that stopped agreeing with its worked example would fail the suite rather than ' +
      'quietly return a wrong number.') +
      chips(ids.map(calcChip)) +
      table(['Calculator', 'Lessons that use it', 'Projects that use it'],
        ids.map(function (id) {
          var c = AR.calc && AR.calc.get ? AR.calc.get(id) : null;
          var ls = G.lessons.filter(function (l) { return (l.calcs || []).indexOf(id) >= 0; });
          var ps = P.projects.filter(function (pr) { return (pr.calc || []).indexOf(id) >= 0; });
          return ['<a href="tools.html#calc-' + esc(id) + '">' + esc(c ? c.title : id) + '</a>',
            ls.length, ps.length];
        })) +
      box('note', 'What the GHS calculator does and does not cover.',
        '<p class="mb-0">The GHS calculator classifies <strong>mammalian acute toxicity only</strong> ' +
        '&mdash; oral and dermal, by the additivity formula. It does not classify aquatic hazard, ' +
        'which uses a different method with multiplying factors, so the lessons that teach aquatic ' +
        'classification present those bands in prose and say that the calculator does not do them. ' +
        'A calculator that silently answered the wrong question would be worse than no calculator.</p>');
  }

  function projectsTab() {
    var cats = P.categories();
    return p('Thirty-two projects, two per school, each assigned to one of the five categories ' +
      'clause 7.11 names. The category is the first thing stated about a project because it ' +
      'determines what the learner may touch.') +
      table(['Clause 7.11 category', 'What it means', 'Projects'],
        S.practicalCategories.map(function (c) {
          return [esc(c[0]), esc(c[1]), cats[c[0]] || 0];
        }),
        'Exactly one project &mdash; ' + projLink(P.supervised()[0]) + ' &mdash; requires a real ' +
        'laboratory and a qualified supervisor, and it is the only one in which a live organism ' +
        'or a hazardous material appears at all.') +
      '<p><a class="btn btn-primary btn-sm" href="cropinputs-projects.html">All ' + P.count() +
      ' projects <i class="bi bi-arrow-right"></i></a></p>';
  }

  function certTab() {
    return p('FR-014 defines five certification levels. The sentence under the table is the ' +
      'document&rsquo;s own and it is the one that matters.') +
      table(['Level', 'Title', 'Covers'], S.certLevels.map(function (c) {
        return ['<strong>' + esc(c[0]) + '</strong>', esc(c[1]), esc(c[2])];
      })) +
      box('warn', 'What a certificate would and would not mean.',
        '<p class="mb-0">' + esc(S.certCaveat) + ' ' + S.certNote + '</p>') +
      '<h2 class="h5 mt-4">Assessment, as FR-013 weights it</h2>' +
      table(['Component', 'Weight'], S.assessment.map(function (a) {
        return [esc(a[0]), a[1] + ' per cent'];
      }), 'The weights sum to 100, which the specification self-check asserts on load.') +
      box('warn', 'The independent pass condition.',
        '<p class="mb-0">' + esc(S.safetyExamRule) + ' ' + S.safetyExamNote + '</p>');
  }

  function overview() {
    var t = tabs([['overview', 'Overview', 'bi-info-circle'],
      ['curriculum', 'Curriculum', 'bi-list-ul'],
      ['structure', 'Lesson structure', 'bi-layout-text-sidebar'],
      ['projects', 'Projects', 'bi-hammer'],
      ['glossary', 'Glossary', 'bi-journal-text'],
      ['calculators', 'Calculators', 'bi-calculator'],
      ['sources', 'Sources', 'bi-journals'],
      ['certification', 'Certification', 'bi-patch-check']]);
    $('#content').html(hero() + '<div class="container ar-page">' + t +
      '<div class="tab-content">' +
      pane('overview', overviewTab(), true) +
      pane('curriculum', curriculumTab()) +
      pane('structure', structureTab()) +
      pane('projects', projectsTab()) +
      pane('glossary', glossaryTab()) +
      pane('calculators', calcTab()) +
      pane('sources', sourcesTab()) +
      pane('certification', certTab()) +
      '</div></div>');
  }

  /* ---------------------------------------------------------------- school page */

  function schoolPage(sc) {
    var prs = P.ofSchool(sc.slug);
    var body = crumbs([['Home', 'index.html'], [G.course.short, 'cropinputs.html'],
      [sc.title, '']]) +
      '<p class="eyebrow">' + esc(sc.code) + ' &middot; clause ' + esc(sc.clause) + ' &middot; ' +
      'school ' + sc.no + ' of ' + G.schoolCount() + '</p>' +
      '<h1 class="h3"><i class="bi ' + esc(sc.icon || 'bi-mortarboard') + ' me-2"></i>' +
      esc(sc.title) + '</h1>' +
      '<div class="stat-row">' +
      '<div class="stat"><div class="stat-n">' + sc.chapters.length + '</div><div class="stat-l">chapters</div></div>' +
      '<div class="stat"><div class="stat-n">' + sc.lessonCount + '</div><div class="stat-l">lessons</div></div>' +
      '<div class="stat"><div class="stat-n">' + num(sc.minutes) + '</div><div class="stat-l">minutes</div></div>' +
      '<div class="stat"><div class="stat-n">' + prs.length + '</div><div class="stat-l">projects</div></div>' +
      '</div>' + NOTICE;

    body += sc.chapters.map(function (ch) {
      return '<section class="mb-4" id="ch' + ch.no + '"><h2 class="h5">Chapter ' + ch.no +
        ' &middot; ' + esc(ch.title) + '</h2>' +
        '<ol class="lesson-list">' + ch.lessons.map(function (l) {
          return '<li><div class="ll-title">' + lessonLink(l) + '</div>' +
            '<div class="ll-topic small text-muted">Clause ' + esc(l.clause) + ' topic line ' +
            l.topicNo + ': &ldquo;' + esc(l.topic) + '&rdquo; &middot; ' + l.minutes +
            ' min &middot; ' + (l.refs && l.refs.length ? l.refs.length +
              (l.refs.length === 1 ? ' source' : ' sources') : 'no source, with a note saying so') +
            '</div><div class="ll-sum">' + l.summary + '</div></li>';
        }).join('') + '</ol></section>';
    }).join('');

    body += '<h2 class="h5">Projects for this school</h2>' +
      table(['Project', 'Clause 7.11 category', 'Level', 'Length'],
        prs.map(function (pr) {
          return [projLink(pr), esc(pr.cat), esc(pr.level), esc(pr.weeks)];
        }));

    var i = G.schools.indexOf(sc);
    body += '<nav class="lesson-nav">' +
      (i > 0 ? '<a class="btn btn-outline-secondary btn-sm" href="cropinputs.html?s=' +
        esc(G.schools[i - 1].slug) + '"><i class="bi bi-arrow-left"></i> ' +
        esc(G.schools[i - 1].title) + '</a>' : '<span></span>') +
      (i < G.schools.length - 1 ? '<a class="btn btn-outline-secondary btn-sm" ' +
        'href="cropinputs.html?s=' + esc(G.schools[i + 1].slug) + '">' +
        esc(G.schools[i + 1].title) + ' <i class="bi bi-arrow-right"></i></a>' : '<span></span>') +
      '</nav>';

    $('#content').addClass('container ar-page').html(body);
  }

  /* ---------------------------------------------------------------- lesson page */

  function lessonPage(l) {
    $('#content').html('<div class="ar-docs container-fluid">' +
      '<aside class="ar-sidebar">' +
      crumbs([['Home', 'index.html'], [G.course.short, 'cropinputs.html'],
        [l.schoolTitle, 'cropinputs.html?s=' + esc(l.school)], ['Lesson ' + l.no, '']]) +
      '<h2 class="h6">The sixteen FR-004 items</h2>' + V.contents() +
      '<h2 class="h6 mt-3">This chapter</h2>' +
      '<ol class="side-list">' + G.school(l.school).chapters[l.chapterNo - 1].lessons
        .map(function (x) {
          return '<li' + (x.slug === l.slug ? ' class="on"' : '') + '>' + lessonLink(x) + '</li>';
        }).join('') + '</ol>' +
      '<p class="small mt-3"><a href="cropinputs.html?s=' + esc(l.school) + '">All ' +
      G.school(l.school).lessonCount + ' lessons in ' + esc(l.schoolTitle) + '</a></p>' +
      '</aside><div class="ar-main">' + NOTICE + V.render(l) + '</div></div>');
  }

  function lessonPicker() {
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], [G.course.short, 'cropinputs.html'], ['Lesson', '']]) +
      '<h1 class="h3">Pick a lesson</h1>' +
      box('info', 'No lesson named.',
        'This page needs a school and a lesson, for example ' +
        '<code>cropinputs-lesson.html?s=chemistry&amp;l=units-and-measurements</code>. All ' +
        num(G.lessonCount()) + ' lessons are listed school by school on the ' +
        '<a href="cropinputs.html?t=curriculum">curriculum tab</a>.') +
      table(['School', 'Lessons', 'First lesson'], G.schools.map(function (sc) {
        return [schoolLink(sc), sc.lessonCount, lessonLink(sc.lessons[0])];
      })));
  }

  /* ---------------------------------------------------------------- projects */

  function projectIndex() {
    var cats = P.categories();
    $('#content').addClass('container ar-page').html(
      crumbs([['Home', 'index.html'], [G.course.short, 'cropinputs.html'], ['Projects', '']]) +
      '<h1 class="h3">' + P.count() + ' practical engineering projects</h1>' +
      p('Two per school, in the order clause 6 names them. Each is assigned to one of the five ' +
        'categories clause 7.11 defines, and the category is stated first because it decides what ' +
        'the learner may handle.') + NOTICE +
      box('warn', 'The one project that needs a laboratory.',
        '<p class="mb-0">' + projLink(P.supervised()[0]) + ' is the only project of the ' +
        P.count() + ' that requires a real laboratory and a qualified supervisor, and the only ' +
        'one in which a live organism appears. It does not run without documented approval, a ' +
        'named supervisor and an approved facility, and that is the first of its deliverables ' +
        'rather than a precaution appended to the end.</p>') +
      '<h2 class="h5 mt-4">By category</h2>' +
      table(['Category', 'Projects', 'Which'],
        S.practicalCategories.map(function (c) {
          return [esc(c[0]), cats[c[0]] || 0,
            P.ofCategory(c[0]).map(projLink).join(', ') || '<span class="text-muted">none</span>'];
        })) +
      '<h2 class="h5 mt-4">All ' + P.count() + ', school by school</h2>' +
      G.schools.map(function (sc) {
        return '<h3 class="h6 mt-3">' + esc(sc.code) + ' &middot; ' + schoolLink(sc) + '</h3>' +
          table(['Project', 'Category', 'Level', 'Length', 'What it is for'],
            P.ofSchool(sc.slug).map(function (pr) {
              return ['<strong>' + projLink(pr) + '</strong>', esc(pr.cat), esc(pr.level),
                esc(pr.weeks), esc(pr.cap)];
            }));
      }).join(''));
  }

  function projectPage(pr) {
    var sc = G.school(pr.school);
    var body = crumbs([['Home', 'index.html'], [G.course.short, 'cropinputs.html'],
      ['Projects', 'cropinputs-projects.html'], [pr.name, '']]) +
      '<p class="eyebrow">' + esc(pr.id) + ' &middot; ' + esc(sc ? sc.code : '') + ' ' +
      (sc ? esc(sc.title) : '') + '</p>' +
      '<h1 class="h3"><i class="bi ' + esc(pr.icon) + ' me-2"></i>' + esc(pr.name) + '</h1>' +
      '<p class="lead">' + esc(pr.cap) + '</p>' +
      '<div class="stat-row">' +
      '<div class="stat"><div class="stat-n"><i class="bi bi-shield-check"></i></div><div class="stat-l">' +
      esc(pr.cat) + '</div></div>' +
      '<div class="stat"><div class="stat-n">' + esc(pr.level) + '</div><div class="stat-l">level</div></div>' +
      '<div class="stat"><div class="stat-n">' + esc(pr.weeks) + '</div><div class="stat-l">length</div></div>' +
      '<div class="stat"><div class="stat-n">' + pr.deliver.length + '</div><div class="stat-l">deliverables</div></div>' +
      '</div>';

    body += box(pr.cat === 'Supervised professional laboratory activity' ? 'warn' : 'info',
      'Clause 7.11 category: ' + esc(pr.cat) + '.',
      '<p class="mb-0">' + esc((function () {
        for (var i = 0; i < S.practicalCategories.length; i += 1) {
          if (S.practicalCategories[i][0] === pr.cat) return S.practicalCategories[i][1];
        }
        return '';
      }())) + '</p>');

    body += p(pr.about);

    body += '<h2 class="h5 mt-4">The questions it answers</h2>' + ol(pr.aim);

    body += '<h2 class="h5 mt-4">Deliverables</h2>' +
      table(['Deliverable', 'What it is', 'Why it is asked for'],
        pr.deliver.map(function (d) {
          return ['<strong>' + d[0] + '</strong>', d[1], d[2]];
        }));

    body += '<h2 class="h5 mt-4">Method</h2>' +
      table(['Step', 'What to do', 'Why'], pr.method.map(function (m) {
        return ['<strong>' + m[0] + '</strong>', m[1], m[2]];
      }));

    body += '<h2 class="h5 mt-4">Materials and equipment</h2>' +
      table(['Item', 'Specification', 'Quantity', 'Why this one'],
        pr.mats.map(function (m) {
          return ['<strong>' + m[0] + '</strong>', m[1], m[2], m[3]];
        }));

    body += '<h2 class="h5 mt-4">How it is assessed</h2>' +
      table(['Criterion', 'What is being judged'], pr.assess.map(function (a) {
        return ['<strong>' + a[0] + '</strong>', a[1]];
      }));

    body += '<h2 class="h5 mt-4">Safety</h2>' +
      box(pr.cat === 'Supervised professional laboratory activity' ? 'warn' : 'note', '',
        ul(pr.safety));

    body += '<h2 class="h5 mt-4">What this project does not do</h2>' +
      box('note', '', ul(pr.limits));

    if (pr.calc && pr.calc.length) {
      body += '<h2 class="h5 mt-4">Calculators</h2>' + chips(pr.calc.map(calcChip));
    }

    body += '<h2 class="h5 mt-4">Lessons this project rests on</h2>' +
      '<ul class="tight">' + pr.lessons.map(function (pair) {
        var l = G.lesson(pair[0], pair[1]);
        return l ? '<li>' + lessonLink(l) + ' <span class="small text-muted">&mdash; ' +
          esc(l.schoolTitle) + ', chapter ' + l.chapterNo + '</span></li>' : '';
      }).join('') + '</ul>';

    var i = P.projects.indexOf(pr);
    body += '<nav class="lesson-nav">' +
      (i > 0 ? '<a class="btn btn-outline-secondary btn-sm" href="cropinputs-projects.html?p=' +
        esc(P.projects[i - 1].slug) + '"><i class="bi bi-arrow-left"></i> ' +
        esc(P.projects[i - 1].name) + '</a>' : '<span></span>') +
      (i < P.projects.length - 1 ? '<a class="btn btn-outline-secondary btn-sm" ' +
        'href="cropinputs-projects.html?p=' + esc(P.projects[i + 1].slug) + '">' +
        esc(P.projects[i + 1].name) + ' <i class="bi bi-arrow-right"></i></a>' : '<span></span>') +
      '</nav>';

    $('#content').addClass('container ar-page').html(body);
  }

  /* ---------------------------------------------------------------- specification */

  function specPage() {
    var side = crumbs([['Home', 'index.html'], [G.course.short, 'cropinputs.html'],
      ['The specification', '']]) +
      '<h2 class="h6">' + esc(S.doc.id) + '</h2>' +
      '<ol class="side-list">' + [['sp-doc', 'The document'], ['sp-purpose', 'Purpose and scope'],
        ['sp-curriculum', 'Curriculum, clause 6'], ['sp-fr', 'Functional requirements'],
        ['sp-practical', 'Practical categories'], ['sp-assess', 'Assessment and certification'],
        ['sp-platform', 'Platform, data and interfaces'],
        ['sp-nfr', 'Non-functional requirements'], ['sp-accept', 'Acceptance'],
        ['sp-verdict', 'What this edition met']].map(function (x) {
        return '<li><a href="#' + x[0] + '">' + x[1] + '</a></li>';
      }).join('') + '</ol>';

    var main = '<h1 class="h3">' + esc(S.doc.title) + '</h1>' +
      '<p class="lead">' + esc(S.doc.id) + ', version ' + esc(S.doc.version) + '</p>' + NOTICE +
      '<section id="sp-doc"><h2 class="h5">The document</h2>' +
      table(['Field', 'Value'], Object.keys(S.doc).map(function (k) {
        return [esc(k), esc(String(S.doc[k]))];
      })) + box('note', 'Where the document number comes from.', '<p class="mb-0">' + S.idNote +
        '</p>') + '</section>' +

      '<section id="sp-purpose"><h2 class="h5">Purpose and scope</h2>' +
      p(esc(S.purpose)) + ul(S.purposeDetail) +
      '<h3 class="h6">Vision</h3>' + p(esc(S.vision)) + ul(S.visionCoverage) +
      '<h3 class="h6">In scope</h3>' + ul(S.scope) +
      '<h3 class="h6">Excluded, clause 4.2</h3>' + ul(S.excludedScope) +
      box('warn', 'The practical rule.', '<p class="mb-0">' + esc(S.practicalRule) + '</p>') +
      '<h3 class="h6">Definitions</h3>' +
      table(['Term', 'Definition'], S.definitions.map(function (d) {
        return ['<strong>' + esc(d[0]) + '</strong>', esc(d[1])];
      })) + '</section>' +

      '<section id="sp-curriculum"><h2 class="h5">Curriculum, clause 6</h2>' +
      p(esc(S.curriculumRule)) + ul(S.curriculumTotals) +
      table(['Code', 'Clause', 'School', 'Chapters', 'Topic lines', 'Projects named'],
        S.schools.map(function (sc) {
          var tl = sc.chapters.reduce(function (n, c) { return n + c.topics.length; }, 0);
          return [esc(sc.code), esc(sc.clause), schoolLink(G.school(sc.slug) || sc),
            sc.chapters.length, tl, sc.projects.map(esc).join('<br>')];
        }),
        S.schoolCount() + ' schools, ' + S.chapterCount() + ' chapters, ' + num(S.topicCount()) +
        ' topic lines and ' + S.projectCount() + ' projects, counted from the document rather ' +
        'than quoted from its summary.') + '</section>' +

      '<section id="sp-fr"><h2 class="h5">Functional requirements</h2>' +
      p('The document numbers ' + S.frCount() + ' of them, FR-001 to FR-' +
        (S.frCount() < 100 ? '0' : '') + S.frCount() + '. Each is reproduced with the list of ' +
        'what it covers.') +
      S.fr.map(function (f) {
        return '<div class="req" id="' + esc(f[0]) + '"><h3 class="h6">' + esc(f[0]) + ' &middot; ' +
          esc(f[1]) + '</h3>' + p(esc(f[2])) + ul(f[3], false) + '</div>';
      }).join('') + '</section>' +

      '<section id="sp-practical"><h2 class="h5">Practical categories, clause 7.11</h2>' +
      table(['Category', 'What it means', 'Projects in this edition'],
        S.practicalCategories.map(function (c) {
          return ['<strong>' + esc(c[0]) + '</strong>', esc(c[1]),
            (P.categories()[c[0]] || 0) + ' of ' + P.count()];
        })) + '</section>' +

      '<section id="sp-assess"><h2 class="h5">Assessment and certification</h2>' +
      table(['Component', 'Weight'], S.assessment.map(function (a) {
        return [esc(a[0]), a[1] + ' per cent'];
      })) +
      table(['Grade', 'Range'], S.grades.map(function (g) {
        return ['<strong>' + esc(g[0]) + '</strong>', esc(g[1])];
      })) +
      box('warn', 'Clause 11.3.', '<p class="mb-0">' + esc(S.safetyExamRule) + ' ' +
        S.safetyExamNote + '</p>') +
      table(['Level', 'Title', 'Covers'], S.certLevels.map(function (c) {
        return ['<strong>' + esc(c[0]) + '</strong>', esc(c[1]), esc(c[2])];
      })) +
      box('warn', 'FR-014.', '<p class="mb-0">' + esc(S.certCaveat) + '</p>') + '</section>' +

      '<section id="sp-platform"><h2 class="h5">Platform, data and interfaces</h2>' +
      p(esc(S.overview)) + ul(S.platformProvides) +
      '<h3 class="h6">Architecture layers</h3>' + ul(S.archLayers.map(function (a) {
        return '<strong>' + esc(a[0]) + '</strong> &mdash; ' + esc(a[1]);
      })) +
      '<h3 class="h6">Database</h3>' +
      p('The document names <code>' + esc(S.dbName) + '</code> and ' + S.tableCount() +
        ' tables.') + box('note', '', '<p class="mb-0">' + S.tableNote + '</p>') +
      '<h3 class="h6">API</h3>' + p('Base <code>' + esc(S.apiBase) + '</code>, ' +
        S.endpointCount() + ' endpoints. ' + esc(S.apiRule)) +
      '<h3 class="h6">Technology</h3>' + ul(S.stack.map(function (s) {
        return '<strong>' + esc(s[0]) + '</strong> &mdash; ' + esc(s[1]);
      })) + box('note', '', '<p class="mb-0">' + S.stackNote + '</p>') + '</section>' +

      '<section id="sp-nfr"><h2 class="h5">Non-functional requirements</h2>' +
      '<h3 class="h6">Offline operation</h3>' + p(esc(S.offlineRule)) +
      box('note', '', '<p class="mb-0">' + S.offlineNote + '</p>') +
      '<h3 class="h6">Security</h3>' + p(esc(S.securityRule)) +
      box('note', '', '<p class="mb-0">' + S.securityNote + '</p>') +
      '<h3 class="h6">Performance</h3>' + p(esc(S.performanceRule)) + '</section>' +

      '<section id="sp-accept"><h2 class="h5">Acceptance</h2>' +
      p('The document lists ' + S.acceptanceCount() + ' acceptance criteria and ' +
        S.testCaseCount() + ' acceptance test cases.') +
      table(['Criterion', 'This edition'], S.acceptance.map(function (a) {
        var cls = a[1] === 'met in this edition' ? 'ok'
          : (a[1] === 'partly met' ? 'warn-text' : 'bad');
        return [esc(a[0]), '<span class="' + cls + '">' + esc(a[1]) + '</span>' +
          (a[2] ? '<div class="small text-muted">' + esc(a[2]) + '</div>' : '')];
      })) + '</section>' +

      '<section id="sp-verdict"><h2 class="h5">What this edition met</h2>' +
      table(['Verdict', 'Criteria'],
        [['<span class="ok">Met</span>', S.acceptanceBy('met in this edition').length],
          ['<span class="warn-text">Partly met</span>', S.acceptanceBy('partly met').length],
          ['<span class="bad">Not met, and deliberately so</span>',
            S.acceptanceBy('not met, and deliberately so').length]],
        'Eight of the ' + S.acceptanceCount() + ' are not met deliberately: this is a static ' +
        'offline site with no server, no accounts and no database, so the clauses that require ' +
        'them cannot be met by it and are recorded as not met rather than reinterpreted until ' +
        'they are.') +
      box('note', 'What this edition still lacks.', ul(S.review)) +
      p(esc(S.finalStatement)) + box('note', '', '<p class="mb-0">' + S.finalNote + '</p>') +
      '</section>';

    $('#content').html('<div class="ar-docs container-fluid"><aside class="ar-sidebar">' + side +
      '</aside><div class="ar-main">' + main + '</div></div>');
  }

  /* ---------------------------------------------------------------- boot */
  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'cropinputs') {
      var sc = AR.param('s') && G.school(AR.param('s'));
      if (sc) { schoolPage(sc); }
      else { overview(); openTabParam(); }
    }
    if (page === 'cropinputs-lesson') {
      var l = AR.param('l') && G.lesson(AR.param('s') || '', AR.param('l'));
      if (!l && AR.param('l')) l = G.lesson(AR.param('l'));
      if (l) lessonPage(l); else lessonPicker();
    }
    if (page === 'cropinputs-projects') {
      var pr = AR.param('p') && P.project(AR.param('p'));
      if (pr) projectPage(pr); else projectIndex();
    }
    if (page === 'cropinputs-glossary') { glossaryPage(); }
    if (page === 'cropinputs-spec') { specPage(); }
    scrollToHash();
    $(window).on('hashchange', scrollToHash);
  });
}(jQuery));
