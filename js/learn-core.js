/* AgroRobot Academy — Learn: course index, learning paths, exercise grading, progress, notes,
   reading history, completion records and search. Pure logic (no DOM) so tests can run it.
   Data: js/courses/*.js (schema: docs/course-schema.md). Storage: localStorage via AR.store, keys "agrobot.learn.*". */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var L = (AR.learn = {});
  var courses = AR.courses || [];

  L.SUBJECTS = { electrical: 'Electrical', programming: 'Programming', embedded: 'Embedded systems', communication: 'Communication', web: 'Web',
    bioenergy: 'Bioenergy', agriculture: 'Agriculture', mechanical: 'Mechanical', mathematics: 'Mathematics' };
  L.LEVELS = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  L.REVIEW = { draft: 'Draft · not yet reviewed', 'in-review': 'In review', approved: 'Approved', published: 'Published' };

  /* ---------------------------------------------------------------- index */
  var byCourse = {}, lessonById = {}, exById = {};
  courses.forEach(function (c) {
    byCourse[c.slug] = c;
    c._lessons = [];
    c.modules.forEach(function (m, mi) {
      m.lessons.forEach(function (l) {
        l._course = c; l._module = mi; l._index = c._lessons.length;
        c._lessons.push(l); lessonById[l.id] = l;
        (l.exercises || []).forEach(function (e) { e._lesson = l; exById[e.id] = e; });
      });
    });
  });
  L.courses = function () { return courses.slice(); };
  L.course = function (slug) { return byCourse[slug] || null; };
  L.lesson = function (course, slug) { var c = typeof course === 'string' ? byCourse[course] : course; if (!c) return null; for (var i = 0; i < c._lessons.length; i++) if (c._lessons[i].slug === slug) return c._lessons[i]; return null; };
  L.lessonById = function (id) { return lessonById[id] || null; };
  L.exercise = function (id) { return exById[id] || null; };
  L.exerciseCount = function (c) { return c._lessons.reduce(function (n, l) { return n + (l.exercises || []).length; }, 0); };

  /* ---------------------------------------------------------------- learning paths (prerequisite order) */
  /** Courses in prerequisite order (Kahn's algorithm). Throws if prerequisites form a cycle. */
  L.order = function () {
    var indeg = {}, out = {}, res = [];
    courses.forEach(function (c) { indeg[c.slug] = 0; out[c.slug] = []; });
    courses.forEach(function (c) { (c.prerequisites || []).forEach(function (p) { if (byCourse[p]) { indeg[c.slug]++; out[p].push(c.slug); } }); });
    var q = courses.filter(function (c) { return indeg[c.slug] === 0; }).map(function (c) { return c.slug; }).sort();
    while (q.length) {
      var s = q.shift(); res.push(byCourse[s]);
      out[s].sort().forEach(function (t) { if (--indeg[t] === 0) q.push(t); });
    }
    if (res.length !== courses.length) throw new Error('Course prerequisites form a cycle');
    return res;
  };
  /** Every course needed before `slug` (transitively), in study order, ending with the course itself. */
  L.path = function (slug) {
    var need = {};
    (function visit(s) { if (need[s] || !byCourse[s]) return; need[s] = 1; (byCourse[s].prerequisites || []).forEach(visit); })(slug);
    return L.order().filter(function (c) { return need[c.slug]; });
  };
  /** Named paths shown on the Learn page. Each is a target course; the path is its prerequisite chain. */
  L.PATHS = [
    { title: 'Build a Bluetooth sensor', target: 'arduino-bluetooth-sensor', why: 'From Ohm’s law to an Arduino that sends sensor readings to a phone.' },
    { title: 'Robot communication', target: 'communication-protocols', why: 'UART, I²C, SPI, RS-485/Modbus, Bluetooth and MQTT for robot sensors.' },
    { title: 'Bioenergy engineer', target: 'bioenergy-engineering', why: 'Energy balances, biogas sizing and the limits of biological electricity.' },
    { title: 'Field robot mechanics', target: 'mechanical-basics', why: 'Forces, torque, beams and motors: the maths behind section 07 of every tutorial.' },
    { title: 'Water and soil', target: 'agri-water-soil', why: 'Soil water, irrigation scheduling and sensor calibration.' }
  ];

  /* ---------------------------------------------------------------- exercise grading (pure) */
  function norm(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' '); }
  L.parseNumber = function (s) {
    s = String(s == null ? '' : s).trim().replace(/\s/g, '');
    if (s.indexOf(',') !== -1 && s.indexOf('.') === -1) s = s.replace(',', '.');   // "0,25" → 0.25
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
    return parseFloat(s);
  };
  /** Grades one answer. Returns { ok, valid, message }. `valid` is false for empty or unparsable input (not counted as an attempt). */
  L.grade = function (ex, answer) {
    switch (ex.type) {
      case 'mc':
        if (answer == null || answer === '') return { ok: false, valid: false, message: 'Choose an answer.' };
        return { ok: +answer === ex.answer, valid: true };
      case 'multi': {
        var a = (answer || []).map(Number).sort(), b = ex.answer.slice().sort();
        if (!a.length) return { ok: false, valid: false, message: 'Select at least one option.' };
        return { ok: a.length === b.length && a.every(function (v, i) { return v === b[i]; }), valid: true };
      }
      case 'numeric': {
        var n = L.parseNumber(answer);
        if (n === null) return { ok: false, valid: false, message: 'Enter a number' + (ex.unit ? ' in ' + ex.unit : '') + ' (no units in the box).' };
        return { ok: Math.abs(n - ex.answer) <= ex.tolerance + 1e-12, valid: true };
      }
      case 'short': case 'fill': {
        var t = norm(answer);
        if (!t) return { ok: false, valid: false, message: 'Type an answer.' };
        return { ok: ex.accept.map(norm).indexOf(t) !== -1, valid: true };
      }
      default: return { ok: false, valid: false, message: 'Unknown exercise type' };
    }
  };

  /* ---------------------------------------------------------------- storage */
  var S = AR.store;
  L.progress = {
    all: function () { return S.get('learn.progress', {}); },
    isDone: function (lessonId) { return !!L.progress.all()[lessonId]; },
    set: function (lessonId, done) { var a = L.progress.all(); if (done) a[lessonId] = new Date().toISOString(); else delete a[lessonId]; S.set('learn.progress', a); },
    courseDone: function (c) { var a = L.progress.all(); return c._lessons.filter(function (l) { return a[l.id]; }).length; },
    reset: function (c) { var a = L.progress.all(), t = L.attempts.all(); c._lessons.forEach(function (l) { delete a[l.id]; (l.exercises || []).forEach(function (e) { delete t[e.id]; }); }); S.set('learn.progress', a); S.set('learn.attempts', t); }
  };
  L.attempts = {
    all: function () { return S.get('learn.attempts', {}); },
    get: function (id) { return L.attempts.all()[id] || null; },
    record: function (id, ok, answer) {
      var a = L.attempts.all(), r = a[id] || { tries: 0, correct: false };
      r.tries++; r.correct = r.correct || ok; r.last = answer; r.at = new Date().toISOString();
      a[id] = r; S.set('learn.attempts', a); return r;
    },
    correctIn: function (c) { var a = L.attempts.all(); return c._lessons.reduce(function (n, l) { return n + (l.exercises || []).filter(function (e) { return a[e.id] && a[e.id].correct; }).length; }, 0); }
  };
  L.notes = {
    get: function (lessonId) { return (S.get('learn.notes', {})[lessonId]) || ''; },
    set: function (lessonId, text) { var a = S.get('learn.notes', {}); if (text) a[lessonId] = { text: String(text).slice(0, 20000), at: new Date().toISOString() }; else delete a[lessonId]; S.set('learn.notes', a); },
    all: function () { return S.get('learn.notes', {}); }
  };
  L.marks = {
    all: function () { return S.get('learn.bookmarks', []); },
    has: function (id) { return L.marks.all().indexOf(id) !== -1; },
    toggle: function (id) { var a = L.marks.all(), i = a.indexOf(id); if (i === -1) a.push(id); else a.splice(i, 1); S.set('learn.bookmarks', a); return i === -1; }
  };
  L.history = {
    all: function () { return S.get('learn.history', []); },
    visit: function (lessonId) { var a = L.history.all().filter(function (h) { return h.id !== lessonId; }); a.unshift({ id: lessonId, at: new Date().toISOString() }); S.set('learn.history', a.slice(0, 20)); }
  };

  /* ---------------------------------------------------------------- completion records (not accredited) */
  L.canComplete = function (c) { return L.progress.courseDone(c) === c._lessons.length && L.attempts.correctIn(c) === L.exerciseCount(c); };
  function randomId() {
    var b = new Uint8Array(6);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(b); else for (var i = 0; i < 6; i++) b[i] = Math.floor(Math.random() * 256);
    return Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').toUpperCase();
  }
  L.records = {
    all: function () { return S.get('learn.records', []); },
    forCourse: function (slug) { return L.records.all().filter(function (r) { return r.course === slug; })[0] || null; },
    issue: function (c, name) {
      if (!L.canComplete(c)) throw new Error('Course not complete');
      var existing = L.records.forCourse(c.slug); if (existing) return existing;
      var rec = { id: 'ARA-' + randomId(), course: c.slug, title: c.title, revision: c.revision, name: String(name || '').trim().slice(0, 80),
        lessons: c._lessons.length, exercises: L.exerciseCount(c), issued: new Date().toISOString(), accredited: false };
      var a = L.records.all(); a.push(rec); S.set('learn.records', a); return rec;
    }
  };

  /* ---------------------------------------------------------------- authoring: lesson validation (docs/course-schema.md) */
  var ALLOWED = ['p', 'h3', 'h4', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'strong', 'em', 'code', 'sub', 'sup', 'a', 'br', 'div', 'pre', 'span'];
  /** Checks one lesson object against the schema rules. Returns a list of problems (empty = valid). */
  L.validateLesson = function (l) {
    var p = [];
    function need(k, t) { if (t === 'array' ? !Array.isArray(l[k]) : typeof l[k] !== t || (t === 'string' && !l[k].trim())) p.push('Missing or invalid "' + k + '" (' + t + ')'); }
    if (!l || typeof l !== 'object') return ['Lesson must be an object'];
    need('id', 'string'); need('slug', 'string'); need('title', 'string'); need('minutes', 'number'); need('objectives', 'array'); need('body', 'string'); need('summary', 'string'); need('exercises', 'array');
    if (typeof l.slug === 'string' && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(l.slug)) p.push('slug must be lower-case words joined by hyphens');
    if (typeof l.body === 'string') {
      var re = /<\/?([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g, m;
      while ((m = re.exec(l.body))) {
        var tag = m[1].toLowerCase(), attrs = m[2];
        if (ALLOWED.indexOf(tag) === -1) p.push('Tag <' + tag + '> is not allowed in a lesson body');
        if (/\son\w+\s*=/i.test(attrs)) p.push('Inline event handler in <' + tag + '>');
        if (/\sstyle\s*=/i.test(attrs)) p.push('style attribute in <' + tag + '>');
        if (/javascript:/i.test(attrs)) p.push('javascript: URL in <' + tag + '>');
        if (tag === 'div' && m[0].charAt(1) !== '/' && !/class\s*=\s*"(note|warning|danger|info|table-wrap|diagram)"/.test(attrs)) p.push('<div> needs class note, warning, danger, info, table-wrap or diagram');
      }
    }
    var ex = Array.isArray(l.exercises) ? l.exercises : [];
    if (ex.length < 2) p.push('A lesson needs at least two exercises');
    ex.forEach(function (e, i) {
      var w = 'Exercise ' + (i + 1) + ': ';
      if (!e || !e.id) p.push(w + 'missing id');
      if (!e || !e.prompt) p.push(w + 'missing prompt');
      if (!e || !e.explanation) p.push(w + 'missing explanation');
      if (!e) return;
      if (e.type === 'mc' && !(Array.isArray(e.options) && Number.isInteger(e.answer) && e.answer >= 0 && e.answer < e.options.length)) p.push(w + 'mc needs options and a valid answer index');
      else if (e.type === 'multi' && !(Array.isArray(e.options) && Array.isArray(e.answer) && e.answer.length && e.answer.every(function (a) { return Number.isInteger(a) && a >= 0 && a < e.options.length; }))) p.push(w + 'multi needs options and valid answer indices');
      else if (e.type === 'numeric' && !(typeof e.answer === 'number' && isFinite(e.answer) && typeof e.tolerance === 'number' && e.tolerance >= 0)) p.push(w + 'numeric needs a number answer and a tolerance ≥ 0');
      else if ((e.type === 'short' || e.type === 'fill') && !(Array.isArray(e.accept) && e.accept.length)) p.push(w + e.type + ' needs accepted answers');
      else if (['mc', 'multi', 'numeric', 'short', 'fill'].indexOf(e.type) === -1) p.push(w + 'unknown type "' + e.type + '"');
      if (e.type === 'fill' && (String(e.prompt).split('___').length !== 2)) p.push(w + 'fill prompt must contain ___ exactly once');
    });
    (l.references || []).forEach(function (r, i) { if (!r || !/^https:\/\//.test(r.url || '')) p.push('Reference ' + (i + 1) + ' needs an https URL'); });
    return p;
  };
  /** Allowed review workflow moves. Static site: the reviewer name is self-declared, not an authenticated role. */
  L.WORKFLOW = { draft: ['in-review'], 'in-review': ['draft', 'approved'], approved: ['draft', 'published'], published: ['draft'] };

  /* ---------------------------------------------------------------- export */
  L.exportJson = function () {
    return JSON.stringify({ exported: new Date().toISOString(), progress: L.progress.all(), attempts: L.attempts.all(), notes: L.notes.all(), bookmarks: L.marks.all(), records: L.records.all() }, null, 2);
  };
  function csvCell(v) { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  L.toCsv = function (rows) { return rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n') + '\r\n'; };
  L.exportCsv = function () {
    var p = L.progress.all(), t = L.attempts.all(), rows = [['course', 'lesson_id', 'lesson', 'completed_at', 'exercises', 'exercises_correct']];
    courses.forEach(function (c) { c._lessons.forEach(function (l) {
      var ex = l.exercises || [];
      rows.push([c.slug, l.id, l.title, p[l.id] || '', ex.length, ex.filter(function (e) { return t[e.id] && t[e.id].correct; }).length]);
    }); });
    return L.toCsv(rows);
  };

  /* ---------------------------------------------------------------- search */
  function text(html) { return String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); }
  L.text = text;
  /** Parses a query: "quoted phrases" stay together; other words must all appear. */
  L.parseQuery = function (q) {
    var terms = [], re = /"([^"]+)"|(\S+)/g, m;
    while ((m = re.exec(String(q || '')))) { var t = (m[1] || m[2]).toLowerCase(); if (t.length > 1 || m[1]) terms.push(t); }
    return terms;
  };
  var idx = null;
  function index() {
    if (idx) return idx;
    idx = [];
    courses.forEach(function (c) { c._lessons.forEach(function (l) {
      idx.push({ kind: 'lesson', lesson: l, course: c, title: l.title, hay: (l.title + ' ' + l.summary + ' ' + (l.objectives || []).join(' ') + ' ' + text(l.body) + ' ' + (l.formulas || []).map(function (f) { return f.name + ' ' + f.expression; }).join(' ')).toLowerCase(),
        raw: l.summary + ' ' + text(l.body) });
    }); });
    Object.keys(AR.glossary || {}).forEach(function (k) { var g = AR.glossary[k]; idx.push({ kind: 'term', id: k, title: g.term, hay: (g.term + ' ' + g.definition).toLowerCase(), raw: g.definition }); });
    return idx;
  }
  /** Search lessons and glossary. opts: { subject, level }. Returns [{ kind, title, score, snippet, ... }]. */
  L.search = function (q, opts) {
    opts = opts || {};
    var terms = L.parseQuery(q);
    if (!terms.length) return [];
    return index().filter(function (e) {
      if (e.kind === 'lesson' && ((opts.subject && e.course.subject !== opts.subject) || (opts.level && e.course.level !== opts.level))) return false;
      if (e.kind === 'term' && (opts.subject || opts.level)) return false;
      return terms.every(function (t) { return e.hay.indexOf(t) !== -1; });
    }).map(function (e) {
      var score = terms.reduce(function (s, t) { return s + (e.title.toLowerCase().indexOf(t) !== -1 ? 10 : 0) + (e.hay.split(t).length - 1); }, 0);
      var low = e.raw.toLowerCase(), at = low.indexOf(terms[0]), from = Math.max(0, at - 70);
      var snip = (from > 0 ? '… ' : '') + e.raw.slice(from, from + 220) + (from + 220 < e.raw.length ? ' …' : '');
      return Object.assign({}, e, { score: score, snippet: snip, terms: terms });
    }).sort(function (a, b) { return b.score - a.score; });
  };
  /** Escapes text and wraps each search term in <mark>. */
  L.highlight = function (s, terms) {
    var out = AR.esc(s);
    (terms || []).forEach(function (t) {
      var e = AR.esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp('(' + e + ')(?![^<]*>)', 'gi'), '<mark>$1</mark>');
    });
    return out;
  };
  /** Lessons that use a glossary term (backlinks). */
  L.backlinks = function (termId) {
    var res = [];
    courses.forEach(function (c) { c._lessons.forEach(function (l) { if ((l.glossary || []).indexOf(termId) !== -1) res.push(l); }); });
    return res;
  };
})();
