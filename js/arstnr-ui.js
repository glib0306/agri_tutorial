/* AgroRobot Academy — ARSTNR pages.

   Builds the six pages of the autonomous rice transplanting robot academy: the overview with its
   tabs, one page per level, one per lesson, one per practical, the glossary, and the
   specification. Every page is built in the browser from the data files. Nothing is fetched,
   nothing is stored, and the page renders identically with the network unplugged.

   The academy has sixteen LEVELS in a fixed progression, not parallel schools: level 2 assumes
   level 1 and level 16 assumes all fifteen before it. The navigation reflects that, which is why
   a level page shows what comes before and after rather than a flat index.

   Reads AR.arstnr, AR.arstnrSrs, AR.arstnrProj, AR.arstnrLessonView and AR.calc. */
(function ($) {
  'use strict';
  var AR = window.AR;
  var S = AR && AR.arstnrSrs, G = AR && AR.arstnr, P = AR && AR.arstnrProj;
  var V = AR && AR.arstnrLessonView;
  var esc = AR && AR.esc;
  if (!AR || !S || !G || !V) { return; }

  /* ---------------------------------------------------------------- builders */

  function p(t) { return '<p>' + t + '</p>'; }
  function ul(items, raw) {
    if (!items || !items.length) { return ''; }
    return '<ul class="tight">' + items.map(function (i) {
      return '<li>' + (raw === false ? esc(i) : i) + '</li>';
    }).join('') + '</ul>';
  }
  function ol(items) {
    if (!items || !items.length) { return ''; }
    return '<ol class="tight">' + items.map(function (i) {
      return '<li>' + esc(i) + '</li>';
    }).join('') + '</ol>';
  }
  function table(head, rows, note) {
    if (!rows || !rows.length) { return ''; }
    return '<div class="table-responsive"><table class="table table-sm align-top">' +
      '<thead><tr>' + head.map(function (h) {
        return '<th scope="col">' + esc(h) + '</th>';
      }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table>' +
      (note ? '<p class="small text-muted">' + esc(note) + '</p>' : '') + '</div>';
  }
  function box(kind, title, body) {
    return '<div class="' + kind + '"><strong>' + esc(title) + '</strong>' + body + '</div>';
  }
  function chips(items) {
    if (!items || !items.length) { return ''; }
    return '<div class="chip-row">' + items.join('') + '</div>';
  }
  function crumbs(items) {
    return '<nav class="crumbs">' + items.map(function (c, i) {
      return i === items.length - 1 ? '<span>' + esc(c[0]) + '</span>'
        : '<a href="' + c[1] + '">' + esc(c[0]) + '</a>';
    }).join('<i class="bi bi-chevron-right"></i>') + '</nav>';
  }
  function tabs(list) {
    return '<ul class="nav nav-tabs" role="tablist">' + list.map(function (t, i) {
      return '<li class="nav-item" role="presentation">' +
        '<button class="nav-link' + (i === 0 ? ' active' : '') + '" data-bs-toggle="tab" ' +
        'data-bs-target="#tab-' + t[0] + '" type="button" role="tab">' + esc(t[1]) +
        '</button></li>';
    }).join('') + '</ul>';
  }
  function pane(id, html, first) {
    return '<div class="tab-pane fade' + (first ? ' show active' : '') + '" id="tab-' + id +
      '" role="tabpanel">' + html + '</div>';
  }
  function num(n) { return Number(n).toLocaleString('en-GB'); }
  function hours(min) { return (Math.round(min / 6) / 10).toFixed(1); }

  function calcChip(id) {
    var c = AR.calc && AR.calc.get && AR.calc.get(id);
    if (!c) { return '<span class="chip chip-missing">' + esc(id) + ' (no calculator)</span>'; }
    return '<a class="chip" href="tools.html#calc-' + esc(id) + '">' +
      '<i class="bi bi-calculator"></i> ' + esc(c.title) + '</a>';
  }
  function lessonLink(l) {
    return '<a href="ricerobot-lesson.html?v=' + esc(l.level) + '&amp;l=' + esc(l.slug) + '">' +
      esc(l.topic) + '</a>';
  }
  function levelLink(lv) {
    return '<a href="ricerobot.html?v=' + esc(lv.key) + '">' + esc(lv.name) + '</a>';
  }
  function projLink(pr) {
    return '<a href="ricerobot-projects.html?p=' + esc(pr.slug) + '">' + esc(pr.name) + '</a>';
  }

  function scrollToHash() {
    var h = window.location.hash;
    if (!h || h.length < 2) { return; }
    var el = document.getElementById(h.slice(1));
    if (el) { el.scrollIntoView(); }
  }
  function openTabParam() {
    var t = AR.param('t');
    if (!t) { return; }
    var btn = $('[data-bs-target="#tab-' + t + '"]')[0];
    if (btn) { btn.click(); }
  }

  /* ---------------------------------------------------------------- the overview */

  function hero() {
    return '<section class="hero">' +
      '<p class="eyebrow">' + esc(S.doc.id) + ' &middot; version ' + esc(S.doc.version) +
      ' &middot; ' + esc(S.doc.status) + '</p>' +
      '<h1 class="h2">' + esc(S.doc.full || S.doc.title) + '</h1>' +
      p('Sixteen levels, ' + num(G.lessonCount()) + ' lessons and ' + num(G.hours()) +
        ' hours on the engineering of an autonomous rice transplanting robot: the mechanics, ' +
        'the electronics, the firmware, the perception, the navigation, the construction, the ' +
        'testing and the final project. It runs in this browser from files on this machine, ' +
        'and no part of it needs a network.') +
      box('warn', 'No such machine has been built here. ',
        p('Every figure in this academy is either computed from stated assumptions by an ' +
          'artefact you can read and rerun, or labelled as an illustrative teaching value. ' +
          'Clause 5.3 of ' + esc(S.doc.id) + ' governs throughout: unverified experimental ' +
          'results shall not be presented as established performance. Where a lesson reached a ' +
          'conclusion its own output then refuted, both are kept, and the build records list ' +
          'fifty-one such corrections.')) +
      '</section>';
  }

  function statRow() {
    var stats = [
      [num(G.levelCount()), 'levels'],
      [num(G.chapterCount()), 'chapters'],
      [num(G.lessonCount()), 'lessons'],
      [num(G.hours()), 'hours'],
      [num(P ? P.count() : 0), 'practicals'],
      [num(G.glossaryCount()), 'glossary terms'],
      [num(G.calcIds().length), 'calculators']
    ];
    return '<div class="stat-row">' + stats.map(function (s2) {
      return '<div class="stat"><div class="stat-n">' + s2[0] + '</div>' +
        '<div class="stat-l">' + esc(s2[1]) + '</div></div>';
    }).join('') + '</div>';
  }

  function overviewTab() {
    return statRow() +
      '<h2 class="h5 mt-4">What this academy is for</h2>' +
      p(esc(S.success)) +
      '<h2 class="h5 mt-4">Who it is written for</h2>' +
      ul(S.audience.map(esc)) +
      '<h2 class="h5 mt-4">The disciplines it covers</h2>' +
      ul(S.disciplines.map(esc)) +
      '<h2 class="h5 mt-4">What it deliberately does not use</h2>' +
      p('Clause 2 of ' + esc(S.doc.id) + ' rules these out, and the reason is the same in ' +
        'every case: a field has no network and a learner should not need an account.') +
      ul(S.noCloud.map(esc));
  }

  function curriculumTab() {
    var rows = G.levels.map(function (lv) {
      return ['<code>' + esc(lv.code) + '</code>', levelLink(lv),
        num(lv.lessons.length), num(lv.chapters ? lv.chapters.length : 0),
        hours(lv.lessons.reduce(function (n, l) { return n + l.minutes; }, 0)),
        num(P ? P.ofLevel(lv.key).length : 0)];
    });
    return p('The sixteen levels run in order. Level 2 assumes level 1, and level 16 assumes ' +
      'all fifteen before it, which is why they are numbered rather than named: this is a ' +
      'progression and not a menu.') +
      table(['Code', 'Level', 'Lessons', 'Chapters', 'Hours', 'Practicals'], rows,
        'Clause 3 of ' + S.doc.id + ' names the levels and their topics. A lesson whose topic ' +
        'is not in that list, or a topic with no lesson, stops data-arstnr.js from loading.');
  }

  function structureTab() {
    var items = V.items.map(function (i) {
      return ['<code>' + i.n + '</code>', esc(i.title),
        i.meta ? 'metadata, shown in the lesson header' : 'a section of the lesson body'];
    });
    return p('Clause 5.1 of ' + esc(S.doc.id) + ' asks every lesson to carry twenty-three ' +
      'items. Four of them are metadata and sit in the lesson header; the rest are sections of ' +
      'the body, printed in order, whether or not the lesson has anything for them.') +
      table(['Item', 'What clause 5.1 asks for', 'Where it appears'], items) +
      box('note', 'An empty heading is printed rather than hidden. ',
        p('A standard that is quietly skipped is not a standard. Across all ' +
          num(G.lessonCount()) + ' lessons the average is about two and a half empty headings ' +
          'of twenty, and they cluster where you would expect: a lesson that calculates has no ' +
          'experiment and a lesson with no apparatus has no safety instruction.'));
  }

  function qualityTab() {
    return p('Clause 5.2 sets what a lesson has to do beyond carrying its twenty-three items.') +
      ul(S.lessonQuality.map(esc)) +
      '<h2 class="h5 mt-4">How a calculated figure is reported</h2>' +
      p('Clause 6 requires every calculated figure to carry these with it.') +
      ul(S.accuracy.map(esc)) +
      '<h2 class="h5 mt-4">The rule that governs the whole academy</h2>' +
      box('warn', 'Clause 5.3. ', p(esc(S.safetyRule)));
  }

  function glossaryBody(limit) {
    var gl = G.glossary();
    var rows = (limit ? gl.slice(0, limit) : gl).map(function (t) {
      return ['<strong>' + esc(t.term) + '</strong>', esc(t.def),
        t.lesson ? lessonLink(t.lesson) : ''];
    });
    return table(['Term', 'Definition', 'Defined in'], rows);
  }

  function glossaryTab() {
    return p(num(G.glossaryCount()) + ' terms, each defined in the lesson that first needs it. ' +
      'The first forty are below; the rest are on the glossary page.') +
      glossaryBody(40) +
      p('<a class="btn btn-outline-secondary btn-sm" href="ricerobot-glossary.html">' +
        'The whole glossary <i class="bi bi-arrow-right"></i></a>');
  }

  function calcTab() {
    var ids = G.calcIds();
    return p('Every figure a lesson computes can be recomputed here with your own inputs. ' +
      'Each calculator prints its working and its assumptions, and each carries reference cases ' +
      'the test suite checks on every load.') +
      chips(ids.map(calcChip)) +
      box('note', 'Why a calculator rather than a number. ',
        p('A frozen figure has to be trusted. A figure with the calculator beside it can be ' +
          'checked, and a reader who disagrees with an assumption can change it and see what ' +
          'happens. That is the only honest answer to a figure nobody measured.'));
  }

  function projectsTab() {
    if (!P) { return p('The practicals are not loaded on this page.'); }
    var cats = P.categories().map(function (c) {
      return [esc(c[0]), num(c[1])];
    });
    return p('Clause 10 names seventy practicals, one per entry, distributed across the first ' +
      'thirteen levels. None of them asks a learner to build the machine, and none involves a ' +
      '12 V motor bus, a 422 Wh pack, or anything heavy enough to injure somebody.') +
      table(['Kind of practical', 'How many'], cats,
        'Nothing in the list needs a qualified supervisor: ' + P.supervised().length +
        ' of ' + P.count() + '.') +
      p('<a class="btn btn-outline-secondary btn-sm" href="ricerobot-projects.html">' +
        'All seventy practicals <i class="bi bi-arrow-right"></i></a>');
  }

  function recordsTab() {
    return p('This academy keeps its own corrections. Where a lesson reached a conclusion that ' +
      'its own output then refuted, both are kept and the refutation sits beside the claim.') +
      table(['What is recorded', 'Where'], [
        ['Fifty-one corrections, each with what caught it',
          '<code>docs/arstnr/l13-build-record.md</code>'],
        ['Every figure classified by provenance',
          '<code>docs/arstnr/</code>, one sources record per level'],
        ['Artefact hashes and run times, three runs each',
          'the build record of each level'],
        ['What was verified and what was not',
          'the closing sections of every build record']
      ]) +
      box('note', 'The largest class of correction was behavioural. ',
        p('Eleven of the fifty-one were caught because a number BEHAVED wrongly rather than ' +
          'looked wrong: it moved where it should have held, stayed flat across a wide sweep, ' +
          'trended the wrong way, or did not finish. Every one of them looked entirely ' +
          'reasonable on the page, which is the argument for printing every run rather than ' +
          'summarising.'));
  }

  function overview() {
    var html = hero() +
      tabs([['overview', 'Overview'], ['curriculum', 'Curriculum'],
        ['structure', 'Lesson standard'], ['quality', 'Quality rules'],
        ['practicals', 'Practicals'], ['calculators', 'Calculators'],
        ['glossary', 'Glossary'], ['records', 'Records']]) +
      '<div class="tab-content">' +
      pane('overview', overviewTab(), true) +
      pane('curriculum', curriculumTab()) +
      pane('structure', structureTab()) +
      pane('quality', qualityTab()) +
      pane('practicals', projectsTab()) +
      pane('calculators', calcTab()) +
      pane('glossary', glossaryTab()) +
      pane('records', recordsTab()) +
      '</div>';
    $('#content').html(html);
  }

  /* ---------------------------------------------------------------- one level */

  function levelPage(lv) {
    var mins = lv.lessons.reduce(function (n, l) { return n + l.minutes; }, 0);
    var i = G.levels.indexOf(lv);
    var prev = i > 0 ? G.levels[i - 1] : null;
    var next = i < G.levels.length - 1 ? G.levels[i + 1] : null;
    var byChapter = {};
    lv.lessons.forEach(function (l) {
      (byChapter[l.chapterNo] = byChapter[l.chapterNo] || { name: l.chapter, items: [] })
        .items.push(l);
    });
    var chapters = Object.keys(byChapter).sort(function (a, b) { return a - b; })
      .map(function (k) {
        var c = byChapter[k];
        return '<section class="chapter"><h3 class="h6">Chapter ' + k + ' &middot; ' +
          esc(c.name) + '</h3>' +
          '<ol class="lesson-list">' + c.items.map(function (l) {
            return '<li>' + lessonLink(l) + ' <span class="mins">' + l.minutes +
              ' min</span></li>';
          }).join('') + '</ol></section>';
      }).join('');
    var pracs = P ? P.ofLevel(lv.key) : [];
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        [lv.name, '']]) +
      '<h1 class="h3"><i class="bi ' + esc(lv.icon || 'bi-mortarboard') + '"></i> ' +
      esc(lv.code) + ' &middot; ' + esc(lv.name) + '</h1>' +
      p('Level ' + lv.no + ' of sixteen. ' + lv.lessons.length + ' lessons, ' +
        hours(mins) + ' hours, ' + pracs.length + ' practicals.') +
      (lv.about ? p(esc(lv.about)) : '') +
      chapters +
      (pracs.length ? '<h2 class="h5 mt-4">Practicals for this level</h2>' +
        ul(pracs.map(function (pr) {
          return projLink(pr) + ' <span class="small text-muted">' + esc(pr.cat) + '</span>';
        })) : '') +
      '<nav class="lesson-nav">' +
      (prev ? '<a class="btn btn-outline-secondary btn-sm" href="ricerobot.html?v=' +
        esc(prev.key) + '"><i class="bi bi-arrow-left"></i> ' + esc(prev.name) + '</a>'
        : '<span></span>') +
      (next ? '<a class="btn btn-outline-secondary btn-sm" href="ricerobot.html?v=' +
        esc(next.key) + '">' + esc(next.name) + ' <i class="bi bi-arrow-right"></i></a>'
        : '<span></span>') +
      '</nav>');
  }

  /* ---------------------------------------------------------------- one lesson */

  function lessonPage(l) {
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        [l.levelName, 'ricerobot.html?v=' + l.level], [l.topic, '']]) +
      '<div class="lesson-layout"><aside class="lesson-aside"><h2 class="h6">In this lesson' +
      '</h2>' + V.contents() + '</aside><article class="lesson-body">' + V.render(l) +
      '</article></div>');
  }

  function lessonPicker() {
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        ['Lessons', '']]) +
      '<h1 class="h3">Every lesson</h1>' +
      p(num(G.lessonCount()) + ' lessons across sixteen levels. Pick a level to see its ' +
        'chapters, or a lesson to read it.') +
      G.levels.map(function (lv) {
        return '<section class="chapter"><h3 class="h6">' + esc(lv.code) + ' &middot; ' +
          levelLink(lv) + '</h3><ol class="lesson-list">' +
          lv.lessons.map(function (l) {
            return '<li>' + lessonLink(l) + ' <span class="mins">' + l.minutes +
              ' min</span></li>';
          }).join('') + '</ol></section>';
      }).join(''));
  }

  /* ---------------------------------------------------------------- practicals */

  function projectIndex() {
    if (!P) { $('#content').html(p('The practicals are not loaded.')); return; }
    var byLevel = G.levels.map(function (lv) {
      var list = P.ofLevel(lv.key);
      if (!list.length) { return ''; }
      return '<section class="chapter"><h3 class="h6">' + esc(lv.code) + ' &middot; ' +
        esc(lv.name) + '</h3><ul class="tight">' + list.map(function (pr) {
          return '<li><code>' + esc(pr.id) + '</code> ' + projLink(pr) +
            ' <span class="small text-muted">' + esc(pr.cat) + ' &middot; ' +
            esc(pr.weeks) + '</span></li>';
        }).join('') + '</ul></section>';
    }).join('');
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        ['Practicals', '']]) +
      '<h1 class="h3">Seventy practicals</h1>' +
      p('Clause 10 of ' + esc(S.doc.id) + ' names them. None asks a learner to build the ' +
        'machine, and ' + P.supervised().length + ' of ' + P.count() + ' need a qualified ' +
        'supervisor.') +
      table(['Kind of practical', 'How many'],
        P.categories().map(function (c) { return [esc(c[0]), num(c[1])]; })) +
      byLevel);
  }

  function projectPage(pr) {
    var lv = G.level(pr.level);
    function pairTable(head, rows) {
      return table(head, rows.map(function (r) {
        return [Array.isArray(r) ? '<strong>' + esc(r[0]) + '</strong>' : esc(r),
          Array.isArray(r) && r[1] ? esc(r[1]) : ''];
      }));
    }
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        ['Practicals', 'ricerobot-projects.html'], [pr.name, '']]) +
      '<h1 class="h3"><i class="bi ' + esc(pr.icon) + '"></i> ' + esc(pr.name) + '</h1>' +
      '<p class="lesson-topic">' + esc(pr.cap) + '</p>' +
      '<dl class="lesson-ids">' +
      '<div><dt>Identifier</dt><dd><code>' + esc(pr.id) + '</code> &middot; practical ' +
      pr.no + ' of ' + P.count() + '</dd></div>' +
      '<div><dt>Level</dt><dd>' + (lv ? levelLink(lv) : esc(pr.level)) + '</dd></div>' +
      '<div><dt>Kind</dt><dd>' + esc(pr.cat) + '</dd></div>' +
      '<div><dt>Suggested time</dt><dd>' + esc(pr.weeks) + '</dd></div>' +
      '</dl>' +
      p(esc(pr.about)) +
      '<h2 class="h5 mt-4">Aims</h2>' + ol(pr.aim) +
      '<h2 class="h5 mt-4">Deliverables</h2>' +
      pairTable(['Deliverable', 'What it has to show'], pr.deliver) +
      '<h2 class="h5 mt-4">Method</h2>' +
      pairTable(['Step', 'What to do'], pr.method) +
      '<h2 class="h5 mt-4">Materials</h2>' +
      table(['Item', 'Description', 'Quantity', 'Note'], pr.mats.map(function (m) {
        return [esc(m[0]), esc(m[1] || ''), esc(m[2] || ''), esc(m[3] || '')];
      })) +
      '<h2 class="h5 mt-4">How it is assessed</h2>' +
      pairTable(['Criterion', 'What counts'], pr.assess) +
      '<h2 class="h5 mt-4">Safety</h2>' +
      box('warn', 'Before starting. ', ul(pr.safety.map(esc))) +
      (pr.calc && pr.calc.length ? '<h2 class="h5 mt-4">Calculators</h2>' +
        chips(pr.calc.map(calcChip)) : '') +
      '<h2 class="h5 mt-4">Lessons this draws on</h2>' +
      ul(pr.lessons.map(function (r) {
        var l = G.lesson(r[0], r[1]);
        return l ? lessonLink(l) + ' <span class="small text-muted">' + esc(l.levelCode) +
          '</span>' : esc(r.join('/'));
      })) +
      '<h2 class="h5 mt-4">What this practical does not establish</h2>' +
      box('note', 'Limits. ', ul(pr.limits.map(esc))));
  }

  /* ---------------------------------------------------------------- glossary */

  function glossaryPage() {
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        ['Glossary', '']]) +
      '<h1 class="h3">Glossary</h1>' +
      p(num(G.glossaryCount()) + ' terms, each defined in the lesson that first needs it. ' +
        'A term defined twice in two lessons appears twice, because the two definitions are ' +
        'written for different readers and collapsing them would lose that.') +
      glossaryBody(0));
  }

  /* ---------------------------------------------------------------- the specification */

  function specPage() {
    var acc = S.acceptance.map(function (a) {
      return ['<code>' + esc(a[0]) + '</code>', esc(a[1]),
        a[2] === 'met' ? '<span class="verdict-ok">met</span>'
          : '<span class="verdict-no">' + esc(a[2]) + '</span>', esc(a[3] || '')];
    });
    var env = S.environments.map(function (e) {
      return ['<code>' + esc(e[0]) + '</code>', esc(e[1]), esc(e[2])];
    });
    var labs = S.labs.map(function (l) {
      return ['<code>' + esc(l[0]) + '</code>', esc(l[1]), esc(l[3].join(', '))];
    });
    var fin = S.finalProject.map(function (f) {
      return ['<code>' + esc(f[0]) + '</code>', esc(f[1]), esc(f[2].join(', '))];
    });
    var ph = S.phases.map(function (x) {
      return ['<code>' + esc(x[0]) + '</code>', esc(x[1]), esc(x[2])];
    });
    var sf = S.safety.map(function (x) {
      return ['<code>' + esc(x[0]) + '</code>', esc(x[1]), esc(x[2].join(', '))];
    });
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        ['Specification', '']]) +
      '<h1 class="h3">' + esc(S.doc.id) + '</h1>' +
      p(esc(S.doc.full || S.doc.title) + ', version ' + esc(S.doc.version) + ', ' +
        esc(S.doc.status) + '.') +
      '<h2 class="h5 mt-4">Acceptance criteria</h2>' +
      table(['Id', 'Criterion', 'Verdict', 'Evidence'], acc,
        'Every verdict here is this project own assessment of its own work, which is worth ' +
        'saying plainly: nobody outside it has reviewed any of them.') +
      '<h2 class="h5 mt-4">Operating environments</h2>' +
      table(['Id', 'Environment', 'What it means'], env) +
      '<h2 class="h5 mt-4">Laboratories</h2>' +
      table(['Clause', 'Laboratory', 'Topics it covers'], labs) +
      '<h2 class="h5 mt-4">The final project</h2>' +
      table(['Clause', 'Group', 'Items'], fin) +
      '<h2 class="h5 mt-4">Safety topics</h2>' +
      table(['Clause', 'Area', 'What it covers'], sf) +
      '<h2 class="h5 mt-4">Delivery phases</h2>' +
      table(['Phase', 'Name', 'What it covers'], ph) +
      '<h2 class="h5 mt-4">Design principles</h2>' + ul(S.principles.map(esc)) +
      '<h2 class="h5 mt-4">What the specification excludes</h2>' + ul(S.noCloud.map(esc)) +
      '<h2 class="h5 mt-4">Success criterion</h2>' + box('note', 'Clause 20. ',
        p(esc(S.success))));
  }

  /* ---------------------------------------------------------------- the records */

  /* The corrections ledger, the provenance classes and the verification records, summarised.
     This page exists because an academy that records fifty-one corrections against itself should
     put them where a reader can find them rather than inside a markdown file nobody opens. */
  function recordsPage() {
    var classes = [
      ['Behaviour', 11, 'a number moved where it should have held, stayed flat, trended the ' +
        'wrong way, or did not finish'],
      ['Implied arithmetic', 9, 'the claim was followed into the calculation it implied'],
      ['Measurement and sweep', 7, 'measured or swept rather than reasoned about'],
      ['Cross-artefact search', 5, 'the same constant checked across every artefact at once'],
      ['Asking the unaskable', 5, 'a question the document was not built to answer'],
      ['Reading', 4, 'read against a table, a comment or a figure already there'],
      ['External', 3, 'checked against a vendor or a quoted figure'],
      ['Explanation', 2, 'the number was right and the reason given for it was not'],
      ['Unclassified', 3, 'printed rather than forced into a nearest match']
    ];
    var provenance = [
      ['Defined values', 'Known exactly by definition. Standard gravity and water density.'],
      ['Real measurements', 'From this project own tool output: heartbeat jitter, alarm rates, ' +
        'compiled section sizes, artefact hashes. None is a measurement of a machine.'],
      ['Design of record', 'Project figures carried across levels and never measured: the ' +
        '26.60 kg mass, the 0.080 m wheel, the 0.60 m row.'],
      ['Published and contradictory', 'Five battery packs whose specifications disagree.'],
      ['Typical values', 'Cited as general knowledge and not checked against a source here.'],
      ['Illustrative', 'Chosen to make a calculation possible, and labelled in place.'],
      ['Computed', 'Everything else, by arithmetic that is in the artefact.'],
      ['Absent', 'Named as absent: prices, acceptance thresholds, an emergency stop, a ' +
        'contactor, current sensing, every consumable, any load spectrum.']
    ];
    $('#content').html(
      crumbs([['AgroRobot Academy', 'index.html'], ['ARSTNR', 'ricerobot.html'],
        ['Records', '']]) +
      '<h1 class="h3">Build records and corrections</h1>' +
      p('This academy keeps a ledger of its own mistakes. Fifty-one corrections are recorded, ' +
        'each with the topic it affected, what was claimed, what turned out to be true, and ' +
        'what caught it. Where a lesson reached a conclusion its own output then refuted, both ' +
        'are kept and the refutation sits beside the claim.') +
      '<h2 class="h5 mt-4">What caught the fifty-one</h2>' +
      p('Classified by detection mechanism rather than by what the defect was, because the ' +
        'mechanism is the only part a reader can apply to a different machine.') +
      table(['Class', 'How many', 'What it means'], classes.map(function (c) {
        return ['<strong>' + esc(c[0]) + '</strong>', num(c[1]), esc(c[2])];
      }), 'Thirteen of the fifty-one came from the two cheapest classes, which need no tool at ' +
        'all: following a claim into the arithmetic it implies, and reading the printed table ' +
        'before writing the paragraph under it.') +
      '<h2 class="h5 mt-4">How every figure is classified</h2>' +
      p('Each level carries a sources record placing every figure it used into one of these ' +
        'classes. A reader who wants to know how much to trust a number can find out.') +
      table(['Class', 'What it covers'], provenance.map(function (c) {
        return ['<strong>' + esc(c[0]) + '</strong>', esc(c[1])];
      })) +
      '<h2 class="h5 mt-4">Verification</h2>' +
      p('Every artefact in levels 14, 15 and 16 is run three times, hashed, and measured for ' +
        'source and output width. The build record of each level carries the table.') +
      table(['Level', 'Artefacts', 'Source lines', 'Problems'], [
        ['14, Physical robot construction', '19', '5469', '0'],
        ['15, Testing and commissioning', '18', '4452', '0'],
        ['16, Final engineering project', '17', '3403', '0']
      ], 'A problem means an artefact that failed to run, produced different output on a second ' +
        'run, or exceeded the source or output width limits.') +
      box('warn', 'What none of this establishes. ',
        p('No machine has been built, nothing has been measured with an instrument, and every ' +
          'acceptance criterion in level 16 was written by this project about its own work. ' +
          'Nobody outside it has reviewed any of it, and level 16 topic 14 found that outside ' +
          'review is the detection class responsible for five of the fifty-one corrections.')));
  }

  /* ---------------------------------------------------------------- boot */

  $(function () {
    var page = $('body').attr('data-page');
    if (page === 'ricerobot') {
      var lv = AR.param('v') && G.level(AR.param('v'));
      if (lv) { levelPage(lv); } else { overview(); openTabParam(); }
    }
    if (page === 'ricerobot-lesson') {
      var l = AR.param('l') && G.lesson(AR.param('v') || '', AR.param('l'));
      if (!l && AR.param('l')) { l = G.byId(AR.param('l')); }
      if (l) { lessonPage(l); } else { lessonPicker(); }
    }
    if (page === 'ricerobot-projects') {
      var pr = AR.param('p') && P && P.project(AR.param('p'));
      if (pr) { projectPage(pr); } else { projectIndex(); }
    }
    if (page === 'ricerobot-glossary') { glossaryPage(); }
    if (page === 'ricerobot-spec') { specPage(); }
    if (page === 'ricerobot-records') { recordsPage(); }
    scrollToHash();
    $(window).on('hashchange', scrollToHash);
  });
}(jQuery));
