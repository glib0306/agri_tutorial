/* AgroRobot Academy — ARSTNR: the loader that joins the curriculum to the specification.

   js/data-arstnr-srs.js holds ARSTNR-SRS-001. js/data-arstnr-c1.js to c4.js hold the 307
   lessons. This file is what makes the two answerable to each other: it walks clause 3 level
   by level, topic line by topic line, and pairs each topic with the lesson written for it. A
   lesson that answers to a topic the specification does not list, a topic with no lesson, a
   lesson out of order, a duplicate slug or a malformed figure all stop the load with a thrown
   error, so a page never renders a curriculum that has quietly drifted from the document it
   claims to implement.

   It also derives everything a page would otherwise be tempted to type: lesson counts,
   chapter membership, estimated hours, the glossary, the calculator list, the figure kinds in
   use and the previous and next links. No figure anywhere on this site is a number somebody
   wrote down twice.

   Exposes AR.arstnr. Throws on load if its self-check fails. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var S = AR.arstnrSrs;
  var L = AR.arstnrLessons;
  if (!S) throw new Error('data-arstnr.js: load js/data-arstnr-srs.js first');
  if (!L) throw new Error('data-arstnr.js: load js/data-arstnr-c1.js to c4.js first');

  var G = (AR.arstnr = {});

  G.course = {
    key: 'arstnr',
    name: S.doc.title,
    full: S.doc.full,
    abbr: S.doc.abbr,
    project: S.doc.project,
    spec: S.doc.id + ' v' + S.doc.version
  };

  /* ---------------------------------------------------------------- the join
     Every lesson is given its level, chapter and topic from the specification rather than
     from anything written in the lesson itself, so the two cannot disagree silently: where
     they do, the error below names the clause and stops the load. */
  var errs = [];
  var levels = [];
  var lessons = [];

  S.levels.forEach(function (lv) {
    var src = L[lv.key];
    var level = {
      no: lv.no, code: lv.code, key: lv.key, name: lv.name, clause: lv.clause,
      icon: lv.icon, note: lv.note || null, practicals: lv.practicals.slice(),
      chapters: [], lessons: []
    };
    if (!src) {
      errs.push('level ' + lv.code + ' (' + lv.key + ') has no lessons at all');
      levels.push(level);
      return;
    }
    if (src.length !== lv.topics.length) {
      errs.push('level ' + lv.code + ': clause ' + lv.clause + ' lists ' + lv.topics.length +
        ' topics and the curriculum has ' + src.length + ' lessons');
    }
    /* Chapter boundaries come from the specification side, by walking the chapter sizes. */
    var bounds = [], at = 0;
    lv.chapters.forEach(function (c) { bounds.push([at, at + c.topics]); at += c.topics; });

    src.forEach(function (ls, li) {
      var want = lv.topics[li];
      if (!want) {
        errs.push('level ' + lv.code + ' lesson ' + (li + 1) + ' ("' + ls.slug +
          '") is beyond the ' + lv.topics.length + ' topics clause ' + lv.clause + ' lists');
        return;
      }
      if (ls.topic !== want[0]) {
        errs.push('level ' + lv.code + ' lesson ' + (li + 1) + ' answers to "' + ls.topic +
          '" where clause ' + lv.clause + ' puts "' + want[0] + '"');
      }
      if (ls.slug !== want[1]) {
        errs.push('level ' + lv.code + ' lesson ' + (li + 1) + ' has slug "' + ls.slug +
          '" where the topic slug is "' + want[1] + '"');
      }
      var ci = 0;
      for (var b = 0; b < bounds.length; b += 1) { if (li >= bounds[b][0] && li < bounds[b][1]) ci = b; }
      var ch = lv.chapters[ci];
      ls.level = lv.key;
      ls.levelNo = lv.no;
      ls.levelCode = lv.code;
      ls.levelName = lv.name;
      ls.levelIcon = lv.icon;
      ls.clause = lv.clause;
      ls.chapterNo = ch.no;
      ls.chapter = ch.title;
      ls.topicNo = li + 1;
      ls.index = li;
      ls.id = lv.code + '-C' + ch.no + '-T' + (li + 1 - bounds[ci][0]);
      level.lessons.push(ls);
      lessons.push(ls);
    });

    lv.chapters.forEach(function (c, ci) {
      level.chapters.push({
        no: c.no, title: c.title,
        lessons: level.lessons.slice(bounds[ci][0], bounds[ci][1])
      });
    });
    levels.push(level);
  });

  /* Running number across the whole academy, and the previous and next links the lesson
     page needs. These cross level boundaries, so a reader can start at lesson 1 and reach
     lesson 307 without ever choosing a level. */
  lessons.forEach(function (ls, i) {
    ls.no = i + 1;
    ls.prev = i > 0 ? lessons[i - 1] : null;
    ls.next = i + 1 < lessons.length ? lessons[i + 1] : null;
  });

  G.levels = levels;
  G.lessons = lessons;
  G.level = function (key) {
    for (var i = 0; i < levels.length; i += 1) {
      if (levels[i].key === key || levels[i].code === key ||
          String(levels[i].no) === String(key)) return levels[i];
    }
    return null;
  };
  /* One argument searches the whole academy, which is what a search result needs; two
     narrow it to a level, which is what a lesson URL carries. */
  G.lesson = function (levelKey, slug) {
    if (slug === undefined) {
      for (var i = 0; i < lessons.length; i += 1) if (lessons[i].slug === levelKey) return lessons[i];
      return null;
    }
    var lv = G.level(levelKey);
    if (!lv) return null;
    for (var j = 0; j < lv.lessons.length; j += 1) if (lv.lessons[j].slug === slug) return lv.lessons[j];
    return null;
  };
  G.byId = function (id) {
    for (var i = 0; i < lessons.length; i += 1) if (lessons[i].id === id) return lessons[i];
    return null;
  };

  G.lessonCount = function () { return lessons.length; };
  G.levelCount = function () { return levels.length; };
  G.chapterCount = function () {
    return levels.reduce(function (n, lv) { return n + lv.chapters.length; }, 0);
  };
  G.minutes = function () {
    return lessons.reduce(function (n, ls) { return n + (ls.minutes || 0); }, 0);
  };
  G.hours = function () { return Math.round(G.minutes() / 60); };

  /* ---------------------------------------------------------------- derived catalogues */
  G.calcIds = function () {
    var seen = {}, out = [];
    lessons.forEach(function (ls) {
      (ls.calcs || []).forEach(function (c) { if (!seen[c]) { seen[c] = 1; out.push(c); } });
    });
    return out;
  };

  /* The glossary is assembled from the terms the lessons define, never kept as a second
     list that could fall out of step with them. */
  G.glossary = function () {
    var by = {};
    lessons.forEach(function (ls) {
      (ls.terms || []).forEach(function (t) {
        var k = t[0].toLowerCase();
        if (!by[k]) by[k] = { term: t[0], def: t[1], lessons: [] };
        by[k].lessons.push(ls);
      });
    });
    return Object.keys(by).sort().map(function (k) { return by[k]; });
  };
  G.glossaryCount = function () { return G.glossary().length; };

  G.figKinds = function () {
    var seen = {};
    lessons.forEach(function (ls) { if (ls.fig) seen[ls.fig.k] = (seen[ls.fig.k] || 0) + 1; });
    return seen;
  };

  /* Which of the 23 items of clause 5.1 a lesson actually carries. An item that is empty is
     empty for a stated reason, and the lesson page says so rather than hiding the heading. */
  G.coverage = function () {
    var n = {
      code: 0, formulas: 0, steps: 0, experiment: 0, trouble: 0, safety: 0,
      tools: 0, parts: 0, terms: 0
    };
    lessons.forEach(function (ls) {
      if (ls.code) n.code += 1;
      if ((ls.formulas || []).length) n.formulas += 1;
      if ((ls.steps || []).length) n.steps += 1;
      if (ls.experiment) n.experiment += 1;
      if ((ls.trouble || []).length) n.trouble += 1;
      if ((ls.safety || []).length) n.safety += 1;
      if ((ls.tools || []).length) n.tools += 1;
      if ((ls.parts || []).length) n.parts += 1;
      if ((ls.terms || []).length) n.terms += 1;
    });
    return n;
  };

  /* Every lesson must carry the items clause 5.1 makes unconditional. The four that clause
     5.1 itself qualifies with "where applicable" or that only a practical lesson needs are
     not required here, and G.coverage reports how many lessons carry each of those. */
  var REQUIRED = ['title', 'intro', 'objectives', 'minutes', 'explain', 'fig', 'exercises',
    'quiz', 'summary', 'refs', 'done'];

  G.selfCheck = function () {
    var out = errs.slice();
    /* A slug is unique within its level, not across the academy: the specification itself
       lists "Conditions", "Loops" and "Functions" as topics of both clause 3.5 and clause
       3.6, so the slugs collide by design. What must be unique academy-wide is the lesson
       id, which carries the level code, and that is checked separately below. */
    var slugs = {};
    var ids = {};
    lessons.forEach(function (ls) {
      var where = ls.levelCode + '/' + ls.slug;
      REQUIRED.forEach(function (k) {
        var v = ls[k];
        if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) {
          out.push(where + ': clause 5.1 item "' + k + '" is missing');
        }
      });
      var key = ls.levelCode + '/' + ls.slug;
      if (slugs[key]) out.push('duplicate slug within level ' + ls.levelCode + ': ' + ls.slug);
      slugs[key] = 1;
      if (ids[ls.id]) out.push('duplicate lesson id across the academy: ' + ls.id);
      ids[ls.id] = 1;
      if (typeof ls.minutes !== 'number' || ls.minutes <= 0) {
        out.push(where + ': estimated time is not a positive number');
      }
      (ls.quiz || []).forEach(function (q, qi) {
        if (!q.options || q.options.length < 2) out.push(where + ' q' + (qi + 1) + ': needs at least two options');
        if (typeof q.a !== 'number' || q.a < 0 || q.a >= (q.options || []).length) {
          out.push(where + ' q' + (qi + 1) + ': answer index ' + q.a + ' is outside the options');
        }
        if (!q.why) out.push(where + ' q' + (qi + 1) + ': clause FR-102 wants an explanation');
      });
      if (ls.fig && !ls.fig.k) out.push(where + ': figure has no kind');
    });
    return out;
  };

  var problems = G.selfCheck();
  if (problems.length) {
    throw new Error('data-arstnr.js self-check failed (' + problems.length + '):\n  ' +
      problems.slice(0, 40).join('\n  '));
  }
}());
