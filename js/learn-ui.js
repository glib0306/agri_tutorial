/* AgroRobot Academy — Learn page UI (learn.html). Views chosen by URL:
   (none) catalogue · ?q= search · ?c= course · ?c=&l= lesson reader · ?p= project · ?record= completion record.
   All logic lives in learn-core.js; this file only renders and wires events. */
(function ($) {
  'use strict';
  var AR = window.AR, L = AR.learn, esc = AR.esc;
  var $c;

  function code(lang, title, src, extra) {
    return '<div class="code-box"><div class="code-head"><span><strong>' + esc(title) + '</strong> · ' + esc(lang) + '</span><span class="d-flex gap-1">' + (extra || '') +
      '<button type="button" class="btn btn-sm btn-light" data-copy><i class="bi bi-clipboard"></i> Copy</button></span></div><pre><code>' + esc(String(src).replace(/^\n/, '')) + '</code></pre></div>';
  }
  function bar(pct) { return '<div class="progress" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" style="height:6px"><div class="progress-bar bg-success" style="width:' + pct + '%"></div></div>'; }
  function pct(c) { return c._lessons.length ? Math.round(100 * L.progress.courseDone(c) / c._lessons.length) : 0; }
  function reviewPill(c) { var s = (c.review && c.review.status) || 'draft'; return '<span class="pill ' + (s === 'published' || s === 'approved' ? 'field' : 'concept') + '">' + esc(L.REVIEW[s] || s) + '</span>'; }
  function meta(c) { return '<span class="pill plain">' + esc(L.SUBJECTS[c.subject] || c.subject) + '</span><span class="pill plain">' + esc(L.LEVELS[c.level] || c.level) + '</span><span class="pill plain">' + c.hours + ' h</span>' + reviewPill(c); }
  function lessonUrl(l, extra) { return 'learn.html?c=' + encodeURIComponent(l._course.slug) + '&l=' + encodeURIComponent(l.slug) + (extra || ''); }
  function crumbs(items) { return '<nav aria-label="breadcrumb"><ol class="breadcrumb">' + items.map(function (it, i) { return i === items.length - 1 ? '<li class="breadcrumb-item active">' + esc(it[0]) + '</li>' : '<li class="breadcrumb-item"><a href="' + it[1] + '">' + esc(it[0]) + '</a></li>'; }).join('') + '</ol></nav>'; }
  function page(html) { $c.html('<main id="main" class="container ar-page">' + html + '</main>'); }

  /* ------------------------------------------------------------ search form (shared) */
  function searchForm(q, subject, level) {
    var subj = '<option value="">All subjects</option>' + Object.keys(L.SUBJECTS).map(function (k) { return '<option value="' + k + '"' + (k === subject ? ' selected' : '') + '>' + L.SUBJECTS[k] + '</option>'; }).join('');
    var lev = '<option value="">All levels</option>' + Object.keys(L.LEVELS).map(function (k) { return '<option value="' + k + '"' + (k === level ? ' selected' : '') + '>' + L.LEVELS[k] + '</option>'; }).join('');
    return '<form class="row g-2 align-items-end mb-4" action="learn.html" method="get" role="search">' +
      '<div class="col-md-6"><label class="form-label" for="lq">Search lessons and glossary</label><input class="form-control" id="lq" name="q" value="' + esc(q || '') + '" placeholder="e.g. &quot;voltage divider&quot; adc" autocomplete="off"></div>' +
      '<div class="col-6 col-md-2"><label class="form-label" for="ls">Subject</label><select class="form-select" id="ls" name="subject">' + subj + '</select></div>' +
      '<div class="col-6 col-md-2"><label class="form-label" for="ll">Level</label><select class="form-select" id="ll" name="level">' + lev + '</select></div>' +
      '<div class="col-md-2"><button class="btn btn-primary w-100"><i class="bi bi-search"></i> Search</button></div>' +
      '<div class="col-12 small text-secondary">Put a phrase in "double quotes" to match it exactly. All other words must appear.</div></form>';
  }

  /* ------------------------------------------------------------ catalogue */
  function courseCard(c) {
    var p = pct(c), rec = L.records.forCourse(c.slug);
    return '<div class="col"><a class="card h-100 text-decoration-none text-body lift" href="learn.html?c=' + c.slug + '"><div class="card-body">' +
      '<div class="mb-2">' + meta(c) + '</div><h3 class="h6 mb-1">' + esc(c.title) + '</h3><p class="small text-secondary mb-3">' + esc(c.summary) + '</p>' +
      '<div class="small text-secondary d-flex justify-content-between mb-1"><span>' + c._lessons.length + ' lessons · ' + L.exerciseCount(c) + ' exercises</span><span>' + (rec ? '<i class="bi bi-award text-success"></i> completed' : p + ' %') + '</span></div>' + bar(p) +
      '</div></a></div>';
  }
  function home() {
    var order; try { order = L.order(); } catch (e) { order = L.courses(); }
    var hist = L.history.all().map(function (h) { return L.lessonById(h.id); }).filter(Boolean);
    var cont = hist[0];
    var paths = L.PATHS.filter(function (p) { return L.course(p.target); }).map(function (p) {
      var chain = L.path(p.target);
      return '<div class="col"><div class="panel h-100"><h3 class="h6 mb-1"><i class="bi bi-signpost-split text-success"></i> ' + esc(p.title) + '</h3><p class="small text-secondary">' + esc(p.why) + '</p><ol class="small mb-0 ps-3">' +
        chain.map(function (c) { return '<li><a href="learn.html?c=' + c.slug + '">' + esc(c.title) + '</a>' + (L.records.forCourse(c.slug) ? ' <i class="bi bi-check-circle-fill text-success" title="completed"></i>' : '') + '</li>'; }).join('') + '</ol></div></div>';
    }).join('');
    var projects = (AR.projects || []).map(function (p) {
      return '<div class="col"><a class="card h-100 text-decoration-none text-body lift" href="learn.html?p=' + p.slug + '"><div class="card-body"><div class="mb-2"><span class="pill plain">' + esc(L.SUBJECTS[p.subject] || p.subject) + '</span><span class="pill plain">' + esc(L.LEVELS[p.level] || p.level) + '</span><span class="pill plain">' + p.hours + ' h</span></div>' +
        '<h3 class="h6 mb-1">' + esc(p.title) + '</h3><p class="small text-secondary mb-0">' + esc(p.objective) + '</p></div></a></div>';
    }).join('');
    page(crumbs([['Home', 'index.html'], ['Learn']]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-3"><div><h1 class="mb-1">Learn</h1><p class="text-secondary mb-0">Engineering foundations for agricultural robots: electricity, programming, communication, mechanics, bioenergy and soil. Each lesson has worked examples and graded exercises. Progress stays in this browser.</p></div>' +
      (cont ? '<a class="btn btn-primary" href="' + lessonUrl(cont) + '"><i class="bi bi-play-fill"></i> Continue: ' + esc(cont.title) + '</a>' : '') + '</div>' +
      '<div class="note small"><strong>Status:</strong> lessons are original educational material marked <em>Draft · not yet reviewed</em> until a qualified reviewer signs them off. Completion records are personal study records, <strong>not accredited certificates</strong>.</div>' +
      searchForm() +
      '<a class="panel d-flex align-items-center gap-3 text-decoration-none text-body lift mt-3" href="explainers.html"><i class="bi bi-easel fs-3 text-success"></i><span><span class="fw-semibold d-block">Illustrated explainers</span><span class="small text-secondary">Diagrams, several interactive, of H-bridges, skid steering, slope forces, fuses, encoders, the e-stop, PWM, heartbeats, voltage dividers and precision/recall.</span></span><i class="bi bi-chevron-right ms-auto text-secondary"></i></a>' +
      '<h2 class="h5 mt-4 mb-3">Learning paths</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + paths + '</div>' +
      '<h2 class="h5 mt-5 mb-1">Courses</h2><p class="small text-secondary">Listed in prerequisite order: earlier courses come first.</p><div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">' + order.map(courseCard).join('') + '</div>' +
      (projects ? '<h2 class="h5 mt-5 mb-3">Guided projects</h2><div class="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-3">' + projects + '</div>' : '') +
      (hist.length > 1 ? '<h2 class="h5 mt-5 mb-2">Recently read</h2><ul class="small">' + hist.slice(0, 8).map(function (l) { return '<li><a href="' + lessonUrl(l) + '">' + esc(l.title) + '</a> <span class="text-secondary">· ' + esc(l._course.title) + '</span></li>'; }).join('') + '</ul>' : ''));
  }

  /* ------------------------------------------------------------ search results */
  function results(q) {
    var subject = AR.param('subject') || '', level = AR.param('level') || '';
    var res = L.search(q, { subject: subject, level: level });
    var hl = encodeURIComponent(L.parseQuery(q).join('|'));
    page(crumbs([['Learn', 'learn.html'], ['Search']]) + '<h1 class="h3">Search</h1>' + searchForm(q, subject, level) +
      '<p class="text-secondary small" role="status">' + res.length + ' result' + (res.length === 1 ? '' : 's') + ' for <strong>' + esc(q) + '</strong>' + (subject ? ' in ' + esc(L.SUBJECTS[subject]) : '') + (level ? ' · ' + esc(L.LEVELS[level]) : '') + '</p>' +
      (res.length ? '<div class="list-group">' + res.slice(0, 60).map(function (r) {
        var href = r.kind === 'lesson' ? lessonUrl(r.lesson, '&hl=' + hl) : 'reference.html?tab=glossary#g-' + encodeURIComponent(r.id);
        return '<a class="list-group-item list-group-item-action py-3" href="' + href + '"><div class="d-flex justify-content-between gap-2"><strong>' + L.highlight(r.title, r.terms) + '</strong><span class="pill plain">' + (r.kind === 'lesson' ? esc(r.course.title) : 'Glossary') + '</span></div>' +
          '<div class="small text-secondary mt-1">' + L.highlight(r.snippet, r.terms) + '</div></a>';
      }).join('') + '</div>' : '<div class="panel text-secondary">No matches. Try fewer words, or remove the subject and level filters.</div>'));
  }

  /* ------------------------------------------------------------ course */
  function recordPanel(c) {
    var rec = L.records.forCourse(c.slug);
    if (rec) return '<div class="panel mt-3"><h2 class="h6"><i class="bi bi-award text-success"></i> Completion record</h2><p class="small mb-2">Record <code>' + esc(rec.id) + '</code> issued ' + esc(rec.issued.slice(0, 10)) + '.</p><a class="btn btn-sm btn-soft" href="learn.html?record=' + rec.id + '">View and print</a></div>';
    var done = L.progress.courseDone(c), ok = L.attempts.correctIn(c), nEx = L.exerciseCount(c);
    if (!L.canComplete(c)) return '<div class="panel mt-3"><h2 class="h6"><i class="bi bi-award"></i> Completion record</h2><p class="small text-secondary mb-0">Available when every lesson is marked complete (' + done + '/' + c._lessons.length + ') and every exercise has been answered correctly (' + ok + '/' + nEx + ').</p></div>';
    return '<div class="panel mt-3"><h2 class="h6"><i class="bi bi-award text-success"></i> Completion record</h2><p class="small">You finished every lesson and exercise. The record is stored in this browser and is not an accredited certificate.</p>' +
      '<form id="issue" class="d-flex gap-2"><label class="visually-hidden" for="rname">Name on the record</label><input class="form-control form-control-sm" id="rname" maxlength="80" placeholder="Name on the record (optional)"><button class="btn btn-sm btn-primary text-nowrap">Create record</button></form></div>';
  }
  function course(c) {
    var p = pct(c), first = c._lessons.filter(function (l) { return !L.progress.isDone(l.id); })[0] || c._lessons[0];
    var pre = (c.prerequisites || []).map(L.course).filter(Boolean);
    var mods = c.modules.map(function (m, mi) {
      return '<div class="panel mb-3"><h2 class="h6 mb-2">Module ' + (mi + 1) + ' · ' + esc(m.title) + '</h2><ol class="list-unstyled mb-0">' + m.lessons.map(function (l) {
        var d = L.progress.isDone(l.id);
        return '<li class="d-flex gap-2 align-items-start py-1"><i class="bi ' + (d ? 'bi-check-circle-fill text-success' : 'bi-circle text-secondary') + ' mt-1" aria-label="' + (d ? 'complete' : 'not complete') + '"></i><div><a href="' + lessonUrl(l) + '">' + esc(l.title) + '</a> <span class="small text-secondary">· ' + l.minutes + ' min · ' + (l.exercises || []).length + ' exercises</span><div class="small text-secondary">' + esc(l.summary) + '</div></div></li>';
      }).join('') + '</ol></div>';
    }).join('');
    page(crumbs([['Learn', 'learn.html'], [c.title]]) +
      '<div class="row g-4"><div class="col-lg-8"><div class="mb-2">' + meta(c) + (c.safetyCritical ? '<span class="pill band-D">Safety-critical topics</span>' : '') + '</div><h1 class="h3">' + esc(c.title) + '</h1><p class="lead fs-6 text-secondary">' + esc(c.summary) + '</p>' +
      (pre.length ? '<p class="small">Study first: ' + pre.map(function (x) { return '<a href="learn.html?c=' + x.slug + '">' + esc(x.title) + '</a>'; }).join(', ') + '</p>' : '') + mods + '</div>' +
      '<div class="col-lg-4"><div class="panel"><div class="small text-secondary mb-1">' + L.progress.courseDone(c) + ' of ' + c._lessons.length + ' lessons · ' + L.attempts.correctIn(c) + ' of ' + L.exerciseCount(c) + ' exercises correct</div>' + bar(p) +
      '<a class="btn btn-primary w-100 mt-3" href="' + lessonUrl(first) + '">' + (p ? 'Continue' : 'Start') + ' <i class="bi bi-arrow-right"></i></a>' +
      '<dl class="small mt-3 mb-0 row"><dt class="col-5">Revision</dt><dd class="col-7">' + esc(c.revision) + '</dd><dt class="col-5">Updated</dt><dd class="col-7">' + esc(c.updated) + '</dd><dt class="col-5">Licence</dt><dd class="col-7">' + esc(c.license) + '</dd><dt class="col-5">Review</dt><dd class="col-7">' + esc(L.REVIEW[(c.review || {}).status] || 'Draft') + ((c.review || {}).reviewer ? ' by ' + esc(c.review.reviewer) : '') + '</dd></dl>' +
      '<button class="btn btn-sm btn-link text-danger px-0 mt-2" id="reset-course">Reset my progress in this course</button></div>' + recordPanel(c) + '</div></div>');
    $('#reset-course').on('click', function () { if (confirm('Erase progress and exercise answers for this course? Notes and records are kept.')) { L.progress.reset(c); course(c); } });
    $c.on('submit', '#issue', function (e) { e.preventDefault(); var rec = L.records.issue(c, $('#rname').val()); location.href = 'learn.html?record=' + rec.id; });
  }

  /* ------------------------------------------------------------ exercises */
  function exerciseHtml(ex, n) {
    var att = L.attempts.get(ex.id), name = 'ex-' + ex.id, input;
    if (ex.type === 'mc' || ex.type === 'multi') {
      input = ex.options.map(function (o, i) {
        return '<div class="form-check"><input class="form-check-input" type="' + (ex.type === 'mc' ? 'radio' : 'checkbox') + '" name="' + name + '" id="' + name + '-' + i + '" value="' + i + '"><label class="form-check-label" for="' + name + '-' + i + '">' + esc(o) + '</label></div>';
      }).join('') + (ex.type === 'multi' ? '<div class="small text-secondary">Select all that apply.</div>' : '');
    } else if (ex.type === 'numeric') {
      input = '<div class="input-group" style="max-width:280px"><input class="form-control" name="' + name + '" inputmode="decimal" aria-label="Answer">' + (ex.unit ? '<span class="input-group-text">' + esc(ex.unit) + '</span>' : '') + '</div>';
    } else if (ex.type === 'short') {
      input = '<input class="form-control" name="' + name + '" style="max-width:420px" aria-label="Answer" autocomplete="off">';
    }
    var prompt = ex.type === 'fill'
      ? esc(ex.prompt).replace('___', '<input class="form-control d-inline-block mx-1" name="' + name + '" style="width:12em" aria-label="Missing word" autocomplete="off">')
      : esc(ex.prompt);
    return '<form class="panel mb-3 exercise" data-ex="' + esc(ex.id) + '" novalidate><div class="small text-secondary mb-1">Exercise ' + n + ' · ' + { mc: 'multiple choice', multi: 'multiple select', numeric: 'numeric', short: 'short answer', fill: 'fill in the blank' }[ex.type] +
      (att ? ' · ' + (att.correct ? '<span class="text-success"><i class="bi bi-check-circle-fill"></i> answered correctly</span>' : att.tries + ' attempt' + (att.tries === 1 ? '' : 's')) : '') + '</div>' +
      '<div class="fw-semibold mb-2">' + prompt + '</div>' + (input || '') +
      '<div class="d-flex gap-2 mt-2"><button class="btn btn-sm btn-primary">Check</button><button type="button" class="btn btn-sm btn-light" data-show>Show answer</button></div><div class="feedback mt-2" aria-live="polite"></div></form>';
  }
  function answerOf($f, ex) {
    var name = 'ex-' + ex.id;
    if (ex.type === 'mc') return $f.find('input[name="' + name + '"]:checked').val();
    if (ex.type === 'multi') return $f.find('input[name="' + name + '"]:checked').map(function () { return +this.value; }).get();
    return $f.find('[name="' + name + '"]').val();
  }
  function correctText(ex) {
    if (ex.type === 'mc') return ex.options[ex.answer];
    if (ex.type === 'multi') return ex.answer.map(function (i) { return ex.options[i]; }).join('; ');
    if (ex.type === 'numeric') return ex.answer + (ex.unit ? ' ' + ex.unit : '') + ' (± ' + ex.tolerance + ')';
    return ex.accept[0];
  }
  function wireExercises() {
    $c.on('submit', 'form.exercise', function (e) {
      e.preventDefault();
      var $f = $(this), ex = L.exercise($f.data('ex')), ans = answerOf($f, ex), g = L.grade(ex, ans);
      var $fb = $f.find('.feedback');
      if (!g.valid) { $fb.html('<div class="small text-danger">' + esc(g.message) + '</div>'); return; }
      L.attempts.record(ex.id, g.ok, ans);
      $fb.html('<div class="' + (g.ok ? 'note' : 'warning') + ' small mb-0"><strong>' + (g.ok ? 'Correct.' : 'Not quite. Try again or show the answer.') + '</strong>' + (g.ok ? ' ' + esc(ex.explanation) : '') + '</div>');
      updateSide();
    });
    $c.on('click', 'form.exercise [data-show]', function () {
      var $f = $(this).closest('form'), ex = L.exercise($f.data('ex'));
      $f.find('.feedback').html('<div class="info small mb-0"><strong>Answer:</strong> ' + esc(correctText(ex)) + '<br>' + esc(ex.explanation) + '<div class="text-secondary mt-1">Showing the answer does not count as correct. Type it in and check to record it.</div></div>');
    });
  }

  /* ------------------------------------------------------------ lesson reader */
  function slugify(s) { return String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); }
  function sideHtml(c, cur) {
    return c.modules.map(function (m, mi) {
      return '<div class="side-label mt-3">' + (mi + 1) + ' · ' + esc(m.title) + '</div>' + m.lessons.map(function (l) {
        var d = L.progress.isDone(l.id);
        return '<a href="' + lessonUrl(l) + '" class="' + (l === cur ? 'active ' : '') + (d ? 'done' : '') + '"' + (l === cur ? ' aria-current="page"' : '') + '><span class="n">' + (d ? '<i class="bi bi-check"></i>' : l._index + 1) + '</span>' + esc(l.title) + '</a>';
      }).join('');
    }).join('');
  }
  var curLesson = null;
  function updateSide() {
    if (!curLesson) return;
    var c = curLesson._course;
    $('#lesson-list, #lessons-canvas-body').html(sideHtml(c, curLesson));
    $('#side-progress').html('<div class="small text-secondary mb-1">' + L.progress.courseDone(c) + '/' + c._lessons.length + ' lessons · ' + L.attempts.correctIn(c) + '/' + L.exerciseCount(c) + ' exercises</div>' + bar(pct(c)));
  }
  function formulaHtml(f) {
    return '<div class="panel mb-3 formula" id="f-' + esc(f.id) + '"><div class="d-flex justify-content-between gap-2 flex-wrap"><strong>' + esc(f.name) + '</strong><a class="small" href="reference.html?tab=formulas#f-' + esc(f.id) + '">Formula record</a></div>' +
      '<div class="fs-5 my-2 font-monospace">' + esc(f.expression) + '</div>' +
      '<div class="table-wrap"><table class="table table-sm small mb-2"><thead><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr></thead><tbody>' + (f.variables || []).map(function (v) { return '<tr><td><code>' + esc(v.symbol) + '</code></td><td>' + esc(v.meaning) + '</td><td>' + esc(v.unit) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      ((f.assumptions || []).length ? '<div class="small"><strong>Assumptions:</strong> ' + f.assumptions.map(esc).join('; ') + '</div>' : '') +
      (f.validity ? '<div class="small"><strong>Valid when:</strong> ' + esc(f.validity) + '</div>' : '') + (f.example ? '<div class="small mt-1"><strong>Example:</strong> ' + esc(f.example) + '</div>' : '') + '</div>';
  }
  function exampleHtml(l, ex, i) {
    var extra = ex.runnable === 'web' ? '<a class="btn btn-sm btn-soft" href="practice.html?ex=' + encodeURIComponent(l.id + ':' + i) + '"><i class="bi bi-play-fill"></i> Run in playground</a>' : '';
    var metaTxt = ex.board ? ' (board: ' + ex.board + (ex.libs && ex.libs.length ? '; ' + ex.libs.join(', ') : '') + ')' : '';
    return code(ex.lang, ex.title + metaTxt, ex.code, extra) + (ex.build ? '<div class="small text-secondary mt-n2 mb-3">Build check: ' + esc(ex.build) + '</div>' : '');
  }
  function highlightIn(el, terms) {
    if (!terms.length) return;
    var re = new RegExp('(' + terms.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) if (re.test(n.nodeValue) && !$(n.parentNode).closest('pre, mark, script').length) nodes.push(n);
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment(), parts = node.nodeValue.split(re);
      parts.forEach(function (p, i) { if (!p) return; if (i % 2) { var m = document.createElement('mark'); m.textContent = p; frag.appendChild(m); } else frag.appendChild(document.createTextNode(p)); });
      node.parentNode.replaceChild(frag, node);
    });
    var first = el.querySelector('mark'); if (first) setTimeout(function () { first.scrollIntoView({ block: 'center' }); }, 50);
  }
  function lesson(l) {
    curLesson = l;
    var c = l._course, i = l._index, prev = c._lessons[i - 1], next = c._lessons[i + 1];
    L.history.visit(l.id);
    var $body = $('<div>' + l.body + '</div>');
    var outline = [];
    $body.find('h3').each(function () { var id = 'h-' + slugify($(this).text()); $(this).attr('id', id); outline.push([id, $(this).text()]); });
    var extraOutline = [];
    if ((l.formulas || []).length) extraOutline.push(['sec-formulas', 'Formulas']);
    if ((l.examples || []).length) extraOutline.push(['sec-examples', 'Examples']);
    if ((l.mistakes || []).length) extraOutline.push(['sec-mistakes', 'Common mistakes']);
    if ((l.exercises || []).length) extraOutline.push(['sec-exercises', 'Exercises']);
    extraOutline.push(['sec-notes', 'My notes']);
    var gl = (l.glossary || []).filter(function (g) { return AR.glossary && AR.glossary[g]; });
    var done = L.progress.isDone(l.id), marked = L.marks.has(l.id);

    $c.html('<div class="ar-docs"><aside class="ar-sidebar" aria-label="Course lessons"><a class="small text-secondary text-decoration-none d-inline-block mb-2 ms-2" href="learn.html?c=' + c.slug + '"><i class="bi bi-arrow-left"></i> Course overview</a>' +
      '<div class="fw-bold ms-2 lh-sm">' + esc(c.title) + '</div><div class="mx-2 my-2" id="side-progress"></div><nav class="lesson-list" id="lesson-list"></nav></aside>' +
      '<main id="main" class="ar-main"><div class="d-lg-none mb-3"><button class="btn btn-light btn-sm" type="button" data-bs-toggle="offcanvas" data-bs-target="#lessons-canvas" aria-controls="lessons-canvas"><i class="bi bi-list"></i> Lessons</button></div>' +
      crumbs([['Learn', 'learn.html'], [c.title, 'learn.html?c=' + c.slug], ['Lesson ' + (i + 1)]]) +
      '<div class="d-flex flex-wrap justify-content-between align-items-start gap-2"><div><div class="mb-1">' + meta(c) + '</div><h1 class="h3 mb-1">' + esc(l.title) + '</h1><div class="small text-secondary">Lesson ' + (i + 1) + ' of ' + c._lessons.length + ' · about ' + l.minutes + ' min · revision ' + esc(c.revision) + '</div></div>' +
      '<div class="d-flex gap-2 no-print"><button class="btn btn-light btn-sm" id="mark" aria-pressed="' + marked + '"><i class="bi ' + (marked ? 'bi-bookmark-fill' : 'bi-bookmark') + '"></i> ' + (marked ? 'Bookmarked' : 'Bookmark') + '</button><button class="btn btn-light btn-sm" onclick="window.print()"><i class="bi bi-printer"></i> Print</button></div></div>' +
      '<div class="row g-4 mt-1"><div class="col-xl-9 order-2 order-xl-1 lesson-body">' +
      ((l.objectives || []).length ? '<div class="info"><strong>After this lesson you can:</strong><ul class="mb-0">' + l.objectives.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div id="lbody"></div>' +
      ((l.formulas || []).length ? '<h2 class="h5 mt-4" id="sec-formulas">Formulas</h2>' + l.formulas.map(formulaHtml).join('') : '') +
      ((l.examples || []).length ? '<h2 class="h5 mt-4" id="sec-examples">Examples</h2>' + l.examples.map(function (ex, k) { return exampleHtml(l, ex, k); }).join('') : '') +
      ((l.mistakes || []).length ? '<h2 class="h5 mt-4" id="sec-mistakes">Common mistakes</h2><ul>' + l.mistakes.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' : '') +
      (l.summary ? '<div class="note"><strong>Summary.</strong> ' + esc(l.summary) + '</div>' : '') +
      ((l.exercises || []).length ? '<h2 class="h5 mt-4" id="sec-exercises">Exercises</h2>' + l.exercises.map(function (ex, k) { return exerciseHtml(ex, k + 1); }).join('') : '') +
      (gl.length ? '<h2 class="h6 mt-4">Glossary terms in this lesson</h2><div>' + gl.map(function (g) { return '<a class="pill plain text-decoration-none" href="reference.html?tab=glossary#g-' + esc(g) + '" title="' + esc(AR.glossary[g].definition) + '">' + esc(AR.glossary[g].term) + '</a>'; }).join('') + '</div>' : '') +
      ((l.references || []).length ? '<h2 class="h6 mt-4">References</h2><ul class="small">' + l.references.map(function (r) { return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.title) + '</a></li>'; }).join('') + '</ul>' : '') +
      '<h2 class="h5 mt-4" id="sec-notes">My notes</h2><label class="visually-hidden" for="note">Notes for this lesson</label><textarea class="form-control" id="note" rows="4" placeholder="Notes are saved automatically in this browser.">' + esc((L.notes.get(l.id) || {}).text || '') + '</textarea><div class="small text-secondary mt-1" id="note-state" aria-live="polite"></div>' +
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-4 pt-3 border-top no-print">' +
      (prev ? '<a class="btn btn-light" href="' + lessonUrl(prev) + '"><i class="bi bi-arrow-left"></i> ' + esc(prev.title) + '</a>' : '<span></span>') +
      '<button class="btn ' + (done ? 'btn-soft' : 'btn-primary') + '" id="done"><i class="bi ' + (done ? 'bi-check-circle-fill' : 'bi-check-circle') + '"></i> ' + (done ? 'Completed' : 'Mark complete') + '</button>' +
      (next ? '<a class="btn btn-light" href="' + lessonUrl(next) + '">' + esc(next.title) + ' <i class="bi bi-arrow-right"></i></a>' : '<a class="btn btn-light" href="learn.html?c=' + c.slug + '">Course overview <i class="bi bi-arrow-right"></i></a>') +
      '</div></div>' +
      '<div class="col-xl-3 order-1 order-xl-2 no-print"><nav class="ar-outline small" aria-label="On this page"><div class="side-label ms-0">On this page</div>' +
      outline.concat(extraOutline).map(function (o) { return '<a class="d-block py-1 text-decoration-none" href="#' + o[0] + '">' + esc(o[1]) + '</a>'; }).join('') + '</nav></div></div></main></div>');
    $('#lbody').append($body.children().length ? $body.contents() : $body);
    updateSide();
    document.title = l.title + ' · Learn · AgroRobot Academy';

    var hl = AR.param('hl'); if (hl) highlightIn(document.getElementById('lbody'), hl.split('|').filter(Boolean));
    var t;
    $('#note').on('input', function () { var v = this.value; $('#note-state').text('Saving…'); clearTimeout(t); t = setTimeout(function () { L.notes.set(l.id, v.trim() ? v : ''); $('#note-state').text('Saved ' + new Date().toLocaleTimeString()); }, 400); });
    $('#done').on('click', function () { var d = !L.progress.isDone(l.id); L.progress.set(l.id, d); $(this).toggleClass('btn-soft', d).toggleClass('btn-primary', !d).html('<i class="bi ' + (d ? 'bi-check-circle-fill' : 'bi-check-circle') + '"></i> ' + (d ? 'Completed' : 'Mark complete')); updateSide(); AR.toast(d ? 'Lesson marked complete' : 'Marked as not complete'); });
    $('#mark').on('click', function () { var on = L.marks.toggle(l.id); $(this).attr('aria-pressed', on).html('<i class="bi ' + (on ? 'bi-bookmark-fill' : 'bi-bookmark') + '"></i> ' + (on ? 'Bookmarked' : 'Bookmark')); AR.toast(on ? 'Lesson bookmarked' : 'Bookmark removed'); });
    if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView(); }
  }

  /* ------------------------------------------------------------ project */
  function project(p) {
    var list = function (a) { return '<ul>' + (a || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    page(crumbs([['Learn', 'learn.html'], [p.title]]) + '<div class="mb-2"><span class="pill plain">' + esc(L.SUBJECTS[p.subject] || p.subject) + '</span><span class="pill plain">' + esc(L.LEVELS[p.level] || p.level) + '</span><span class="pill plain">' + p.hours + ' h</span><span class="pill concept">Educational project · not a validated design</span></div>' +
      '<h1 class="h3">' + esc(p.title) + '</h1><p class="lead fs-6">' + esc(p.objective) + '</p>' +
      '<div class="row g-4"><div class="col-lg-8">' +
      '<h2 class="h5">Requirements</h2>' + list(p.requirements) +
      '<h2 class="h5">Architecture</h2><div>' + (p.architecture || '') + '</div>' +
      '<h2 class="h5 mt-3">Milestones</h2>' + (p.milestones || []).map(function (m, i) { return '<div class="panel mb-2"><strong>' + (i + 1) + '. ' + esc(m.title) + '</strong>' + list(m.tasks) + '</div>'; }).join('') +
      '<h2 class="h5 mt-3">Starter code</h2>' + (p.starter || []).map(function (s) { return code(s.lang, s.name, s.code); }).join('') +
      '<h2 class="h5 mt-3">Reference solution</h2><p class="small text-secondary">Try the milestones first. The solution is one possible answer.</p><button class="btn btn-light mb-3" id="reveal"><i class="bi bi-eye"></i> Reveal solution</button><div id="solution" hidden>' + (p.solution || []).map(function (s) { return code(s.lang, s.name, s.code); }).join('') + '</div>' +
      '<h2 class="h5 mt-3">Tests</h2>' + list(p.tests) + '<h2 class="h5">Risks</h2>' + list(p.risks) + '</div>' +
      '<div class="col-lg-4"><div class="panel"><h2 class="h6">Parts</h2><div class="table-wrap"><table class="table table-sm small mb-0"><thead><tr><th>Part</th><th>Qty</th></tr></thead><tbody>' + (p.bom || []).map(function (b) { return '<tr><td>' + esc(b.part) + (b.note ? '<div class="text-secondary">' + esc(b.note) + '</div>' : '') + '</td><td>' + esc(b.qty) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
      '<div class="panel mt-3"><h2 class="h6">Assessment rubric</h2>' + (p.rubric || []).map(function (r) { return '<div class="small mb-2"><strong>' + esc(r.criterion) + '</strong> · ' + r.points + ' pts<div class="text-secondary">' + esc(r.levels) + '</div></div>'; }).join('') + '</div>' +
      '<div class="small text-secondary mt-2">Revision ' + esc(p.revision) + ' · updated ' + esc(p.updated) + ' · ' + esc(p.license) + '</div></div></div>');
    $('#reveal').on('click', function () { $('#solution').prop('hidden', false); $(this).remove(); });
  }

  /* ------------------------------------------------------------ completion record */
  function record(id) {
    var rec = L.records.all().filter(function (r) { return r.id === id; })[0];
    if (!rec) return page(crumbs([['Learn', 'learn.html'], ['Record']]) + '<div class="panel">No record with this ID exists in this browser. Records are stored locally and cannot be verified online.</div>');
    page(crumbs([['Learn', 'learn.html'], ['Completion record']]) + '<div class="panel mx-auto text-center p-5" style="max-width:720px"><i class="bi bi-award text-success" style="font-size:3rem"></i><div class="side-label mt-2">Completion record · not accredited</div>' +
      '<h1 class="h3 mt-2">' + esc(rec.title) + '</h1>' + (rec.name ? '<p class="fs-5 mb-1">' + esc(rec.name) + '</p>' : '') +
      '<p class="text-secondary">completed all ' + rec.lessons + ' lessons and answered all ' + rec.exercises + ' exercises correctly in course revision ' + esc(rec.revision) + '.</p>' +
      '<p class="small mb-1">Issued ' + esc(new Date(rec.issued).toLocaleDateString()) + ' · Record ID <code>' + esc(rec.id) + '</code></p>' +
      '<p class="small text-secondary mb-0">This is a personal study record created in the learner’s own browser. AgroRobot Academy is not an accredited institution, has no server, and cannot verify this record.</p>' +
      '<button class="btn btn-light mt-3 no-print" onclick="window.print()"><i class="bi bi-printer"></i> Print</button></div>');
  }

  $(function () {
    $c = $('#content');
    wireExercises();
    var q = AR.param('q'), cs = AR.param('c'), ls = AR.param('l'), ps = AR.param('p'), rid = AR.param('record');
    if (rid) return record(rid);
    if (ps) { var p = (AR.projects || []).filter(function (x) { return x.slug === ps; })[0]; return p ? project(p) : home(); }
    if (q) return results(q);
    if (cs) {
      var c = L.course(cs);
      if (!c) return home();
      var l = ls ? L.lesson(c, ls) : null;
      return l ? lesson(l) : course(c);
    }
    home();
  });
})(jQuery);
