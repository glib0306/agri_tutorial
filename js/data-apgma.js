/* AgroRobot Academy — the APGMA curriculum loader.

   The specification lives in data-apgma-srs.js and the lessons live in the four curriculum
   files data-apgma-c1.js to data-apgma-c4.js, keyed by school slug. This file joins them.

   Clause 6 of APGMA-SRS-001 gives sixteen schools, each with five chapters, each chapter with
   four numbered topic lines: 320 lines in all. The curriculum files hold one lesson per line,
   in the document's order, and each lesson carries the topic line it answers to in its `topic`
   field. This file flattens each school's chapter topics into a list of twenty, walks the
   school's twenty lessons alongside it, and throws on load if a lesson's topic line is not the
   one the specification puts in that position. That check is the whole point of the arrangement:
   the curriculum cannot drift from the document without the site refusing to start.

   Chapters are not stored in the curriculum files. They are derived here, four lessons to a
   chapter, from the specification's own chapter list, so there is one source for a chapter
   title and no chance of two copies disagreeing.

   The boundary stated at the head of data-apgma-srs.js holds throughout: the science, the
   classification, the test methods, the regulatory frameworks and the safety reasoning are
   taught; no synthesis route and no formulation recipe for any real pesticide or plant growth
   regulator appears anywhere in the academy, and manufacture, registration and application are
   named as licensed work throughout.

   Exposes AR.apgma. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var S = AR.apgmaSrs;
  var LS = AR.apgmaLessons || {};
  var G = {};

  if (!S) throw new Error('data-apgma.js: AR.apgmaSrs is not loaded; include data-apgma-srs.js first');

  G.course = {
    id: 'APGMA',
    code: 'APGMA-SRS-001',
    title: 'Agricultural Pesticide and Growth Promoter Manufacturing Academy',
    short: 'Pesticide and Growth Promoter Academy',
    slug: 'apgma',
    strap: 'Sixteen professional schools covering the chemistry, formulation, manufacture, quality, ' +
      'safety, regulation and commerce of agricultural inputs — taught as knowledge, not as a ' +
      'manufacturing instruction.',
    boundary: 'This academy teaches classification, mode of action, formulation physics, quality ' +
      'and analytical methods, packaging, GHS classification, regulatory frameworks, integrated ' +
      'pest management and safety. It contains no synthesis route and no formulation recipe for ' +
      'any real pesticide or growth promoter. Manufacture, formulation, registration and ' +
      'application are licensed activities carried out by qualified people under regulatory ' +
      'authority, and nothing here authorises them.'
  };

  /* ---- Join: schools, chapters, lessons --------------------------------- */

  var errs = [];

  G.schools = S.schools.map(function (src, si) {
    var arr = LS[src.slug];
    if (!arr) {
      errs.push('school ' + src.code + ' (' + src.slug + ') has no lesson array; is its ' +
        'curriculum file loaded?');
      arr = [];
    }

    /* The specification's twenty topic lines for this school, in document order. */
    var want = [];
    src.chapters.forEach(function (ch) {
      ch.topics.forEach(function (t) { want.push({ topic: t, chapter: ch }); });
    });

    if (arr.length !== want.length) {
      errs.push('school ' + src.code + ' has ' + arr.length + ' lessons for ' + want.length +
        ' topic lines');
    }

    var school = {
      no: si + 1,
      code: src.code,
      clause: src.clause,
      slug: src.slug,
      icon: src.icon,
      title: src.title,
      projects: src.projects,
      srsChapters: src.chapters,
      topicCount: want.length,
      chapters: [],
      lessons: [],
      minutes: 0
    };

    src.chapters.forEach(function (ch, ci) {
      school.chapters.push({
        no: ci + 1,
        title: ch.title,
        school: src.slug,
        schoolNo: school.no,
        topics: ch.topics,
        lessons: []
      });
    });

    arr.forEach(function (ls, li) {
      var w = want[li];
      if (!w) {
        errs.push('school ' + src.code + ' lesson ' + (li + 1) + ' (' + ls.slug +
          ') has no topic line in clause 6');
        return;
      }
      if (ls.topic !== w.topic) {
        errs.push('school ' + src.code + ' lesson ' + (li + 1) + ' answers to "' + ls.topic +
          '" where clause ' + src.clause + ' puts "' + w.topic + '"');
      }
      var chNo = Math.floor(li / 4);
      var ch = school.chapters[chNo];
      ls.school = src.slug;
      ls.schoolNo = school.no;
      ls.schoolCode = src.code;
      ls.schoolTitle = src.title;
      ls.schoolIcon = src.icon;
      ls.clause = src.clause;
      ls.chapter = ch ? ch.title : '';
      ls.chapterNo = chNo + 1;
      ls.topicNo = li + 1;
      if (ch) ch.lessons.push(ls);
      school.lessons.push(ls);
      school.minutes += ls.minutes || 0;
    });

    school.lessonCount = school.lessons.length;
    return school;
  });

  /* Any school slug in the curriculum files with no school in the specification is a typo that
     would otherwise go unnoticed, since the join walks the specification and not the files. */
  var known = {};
  G.schools.forEach(function (sc) { known[sc.slug] = 1; });
  Object.keys(LS).forEach(function (k) {
    if (!known[k]) errs.push('curriculum holds lessons for "' + k + '", which clause 6 does not name');
  });

  /* ---- The flat lesson list, in course order ---------------------------- */

  G.lessons = [];
  G.schools.forEach(function (sc) {
    sc.lessons.forEach(function (ls) { G.lessons.push(ls); });
  });
  G.lessons.forEach(function (ls, i) {
    ls.index = i;
    ls.no = i + 1;
    ls.prev = i > 0 ? G.lessons[i - 1] : null;
    ls.next = i < G.lessons.length - 1 ? G.lessons[i + 1] : null;
  });

  var seenSlug = {};
  G.lessons.forEach(function (ls) {
    var key = ls.school + '/' + ls.slug;
    if (seenSlug[key]) errs.push('duplicate lesson slug ' + key);
    seenSlug[key] = 1;
  });

  /* ---- Accessors -------------------------------------------------------- */

  G.school = function (key) {
    for (var i = 0; i < G.schools.length; i += 1) {
      if (G.schools[i].slug === key || G.schools[i].code === key) return G.schools[i];
    }
    return null;
  };

  /* A lesson slug is unique within its school, not across the academy, so the school is part of
     the address. Called with one argument it searches the whole academy and returns the first
     match, which is what a search result link needs. */
  G.lesson = function (schoolKey, slug) {
    var i, sc;
    if (slug === undefined) {
      for (i = 0; i < G.lessons.length; i += 1) {
        if (G.lessons[i].slug === schoolKey) return G.lessons[i];
      }
      return null;
    }
    sc = G.school(schoolKey);
    if (!sc) return null;
    for (i = 0; i < sc.lessons.length; i += 1) {
      if (sc.lessons[i].slug === slug) return sc.lessons[i];
    }
    return null;
  };

  G.lessonCount = function () { return G.lessons.length; };
  G.schoolCount = function () { return G.schools.length; };
  G.chapterCount = function () {
    return G.schools.reduce(function (n, sc) { return n + sc.chapters.length; }, 0);
  };
  G.minutes = function () {
    return G.lessons.reduce(function (n, ls) { return n + (ls.minutes || 0); }, 0);
  };
  G.hours = function () { return Math.round(G.minutes() / 60); };

  /* Every calculator id any lesson points at, de-duplicated, in course order. */
  G.calcIds = function () {
    var seen = {}, out = [];
    G.lessons.forEach(function (ls) {
      (ls.calcs || []).forEach(function (id) {
        if (!seen[id]) { seen[id] = 1; out.push(id); }
      });
    });
    return out;
  };

  /* Every reference id any lesson cites, de-duplicated, in course order. */
  G.refIds = function () {
    var seen = {}, out = [];
    G.lessons.forEach(function (ls) {
      (ls.refs || []).forEach(function (id) {
        if (!seen[id]) { seen[id] = 1; out.push(id); }
      });
    });
    return out;
  };

  G.ref = function (id) {
    for (var i = 0; i < S.refs.length; i += 1) {
      if (S.refs[i].id === id) return S.refs[i];
    }
    return null;
  };

  /* The lessons that record an empty reference list with a note saying what the harvested
     catalogue does not hold. The overview page prints the count rather than hiding it: 102
     references across 320 lessons means many lessons have none, and saying which is more honest
     than citing something that does not say what was needed. */
  G.unsourced = function () {
    return G.lessons.filter(function (ls) {
      return (!ls.refs || ls.refs.length === 0) && ls.refsNote;
    });
  };

  G.sourcedCount = function () {
    return G.lessons.filter(function (ls) { return ls.refs && ls.refs.length; }).length;
  };

  /* Catalogue entries no lesson cites. These are real harvested works that no lesson actually
     rests on, and the specification page lists them as such. Attaching one to a lesson written
     without it would be a false citation, which is worse than an uncited bibliography entry. */
  G.uncited = function () {
    var cited = {};
    G.refIds().forEach(function (id) { cited[id] = 1; });
    return S.refs.filter(function (r) { return !cited[r.id]; });
  };

  /* A glossary assembled from every lesson's `terms`, first definition wins, with a pointer back
     to the lesson that defines it. Collisions between schools are reported rather than merged,
     since two schools defining one term differently is a defect worth seeing. */
  var GLOSS = null;
  G.glossary = function () {
    if (GLOSS) return GLOSS;
    var byTerm = {};
    GLOSS = [];
    G.lessons.forEach(function (ls) {
      (ls.terms || []).forEach(function (t) {
        var term = t[0], def = t[1], key = term.toLowerCase();
        if (byTerm[key]) {
          if (byTerm[key].def !== def) byTerm[key].alt.push({ def: def, lesson: ls });
          return;
        }
        byTerm[key] = {
          term: term, def: def, lesson: ls, school: ls.school,
          schoolTitle: ls.schoolTitle, alt: []
        };
        GLOSS.push(byTerm[key]);
      });
    });
    GLOSS.sort(function (a, b) { return a.term.localeCompare(b.term); });
    return GLOSS;
  };

  G.glossaryCount = function () { return G.glossary().length; };

  /* ---- Coverage, printed on the overview page --------------------------- */

  G.coverage = function () {
    return G.schools.map(function (sc) {
      var want = [];
      sc.srsChapters.forEach(function (ch) {
        ch.topics.forEach(function (t) { want.push(t); });
      });
      var missing = [];
      want.forEach(function (t, i) {
        var ls = sc.lessons[i];
        if (!ls || ls.topic !== t) missing.push({ no: i + 1, topic: t });
      });
      return {
        slug: sc.slug, code: sc.code, clause: sc.clause, title: sc.title,
        topicCount: want.length, lessonCount: sc.lessonCount, minutes: sc.minutes,
        missing: missing, ok: missing.length === 0 && sc.lessonCount === want.length
      };
    });
  };

  G.coverageOk = function () {
    return G.coverage().every(function (c) { return c.ok; });
  };

  /* Which of the nine figure kinds the curriculum uses, and how often. The renderer in
     js/apgma-lessons.js implements all nine; this is how the test suite proves none was left
     unimplemented and none is drawn that the renderer does not know. */
  G.figKinds = function () {
    var out = {};
    G.lessons.forEach(function (ls) {
      if (ls.fig && ls.fig.k) out[ls.fig.k] = (out[ls.fig.k] || 0) + 1;
    });
    return out;
  };

  /* ---- Self-check ------------------------------------------------------- */

  G.selfCheck = function () {
    var out = errs.slice();
    function want(what, got, expect) {
      if (got !== expect) out.push(what + ': ' + got + ', expected ' + expect);
    }
    want('schools', G.schoolCount(), S.schoolCount());
    want('chapters', G.chapterCount(), S.chapterCount());
    want('lessons', G.lessonCount(), S.topicCount());
    G.lessons.forEach(function (ls) {
      var where = ls.schoolCode + '/' + ls.slug;
      if (!ls.title) out.push(where + ' has no title');
      if (!ls.summary) out.push(where + ' has no summary');
      if (!ls.explain || ls.explain.length < 3) out.push(where + ' has fewer than 3 explanation paragraphs');
      if (!ls.fig || !ls.fig.k) out.push(where + ' has no figure');
      if (!ls.quiz || ls.quiz.length < 2) out.push(where + ' has fewer than 2 quiz items');
      if (!ls.minutes) out.push(where + ' has no duration');
      (ls.refs || []).forEach(function (id) {
        if (!G.ref(id)) out.push(where + ' cites unknown reference ' + id);
      });
      if (AR.calc && AR.calc.get) {
        (ls.calcs || []).forEach(function (id) {
          if (!AR.calc.get(id)) out.push(where + ' points at unknown calculator ' + id);
        });
      }
    });
    return out;
  };

  var problems = G.selfCheck();
  if (problems.length) {
    throw new Error('data-apgma.js self-check failed (' + problems.length + '): ' +
      problems.slice(0, 8).join('; '));
  }

  AR.apgma = G;
}());
