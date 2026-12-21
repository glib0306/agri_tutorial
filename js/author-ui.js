/* AgroRobot Academy — local author workspace (author.html).
   Drafts live in localStorage ("agrobot.author.items"). Workflow: draft → in-review → approved → published (L.WORKFLOW).
   Moving to "in-review" requires a lesson that passes L.validateLesson. No authentication: see the notice on the page. */
(function ($) {
  'use strict';
  var AR = window.AR, L = AR.learn, esc = AR.esc;
  var STATUS_CLS = { draft: 'concept', 'in-review': 'prototype', approved: 'band-A', published: 'field' };
  var sel = null;

  function items() { return AR.store.get('author.items', []); }
  function save(a) { AR.store.set('author.items', a); }
  function find(id) { return items().filter(function (x) { return x.id === id; })[0] || null; }
  function put(it) { var a = items(), i = a.map(function (x) { return x.id; }).indexOf(it.id); it.updated = new Date().toISOString(); if (i === -1) a.unshift(it); else a[i] = it; save(a); }
  function uid() { return 'ls-draft-' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); }
  function blank() {
    var id = uid();
    return { id: id, course: '', status: 'draft', history: [{ status: 'draft', at: new Date().toISOString(), note: 'created' }],
      lesson: { id: id, slug: 'new-lesson', title: 'New lesson', minutes: 20, objectives: ['…'], body: '<p>Write the lesson here.</p>', summary: '…',
        exercises: [
          { id: id + '-q1', type: 'mc', prompt: 'Question?', options: ['A', 'B'], answer: 0, explanation: 'Why A is right.' },
          { id: id + '-q2', type: 'numeric', prompt: 'Calculate …', answer: 1, tolerance: 0.01, unit: 'V', explanation: 'Worked answer with units.' }],
        references: [] } };
  }

  function list() {
    var a = items();
    $('#au-list').html('<div class="side-label ms-0">My drafts (' + a.length + ')</div>' + (a.length ? '<div class="list-group">' + a.map(function (it) {
      return '<button type="button" class="list-group-item list-group-item-action' + (sel === it.id ? ' active' : '') + '" data-id="' + esc(it.id) + '"><div class="d-flex justify-content-between gap-2"><strong class="text-truncate">' + esc(it.lesson.title) + '</strong><span class="pill ' + STATUS_CLS[it.status] + '">' + esc(it.status) + '</span></div><div class="small opacity-75">' + esc(it.course || 'no course chosen') + ' · ' + esc(new Date(it.updated).toLocaleDateString()) + '</div></button>';
    }).join('') + '</div>' : '<div class="panel small text-secondary">No drafts yet. Click <strong>New lesson</strong>.</div>'));
  }

  function editor(it) {
    if (!it) { $('#au-edit').html('<div class="panel text-secondary">Select a draft or create a new lesson.</div>'); return; }
    var l = it.lesson, problems = L.validateLesson(l);
    var courses = L.courses().map(function (c) { return '<option value="' + c.slug + '"' + (c.slug === it.course ? ' selected' : '') + '>' + esc(c.title) + '</option>'; }).join('');
    var moves = (L.WORKFLOW[it.status] || []).map(function (s) { return '<button type="button" class="btn btn-sm ' + (s === 'draft' ? 'btn-light' : 'btn-soft') + '" data-move="' + s + '">' + (s === 'draft' ? 'Back to draft' : 'Move to ' + s) + '</button>'; }).join('');
    function ta(id, label, val, rows, help) { return '<div class="col-12"><label class="form-label" for="' + id + '">' + label + '</label><textarea class="form-control font-monospace small" id="' + id + '" rows="' + rows + '" spellcheck="false">' + esc(val) + '</textarea>' + (help ? '<div class="small text-secondary">' + help + '</div>' : '') + '</div>'; }
    $('#au-edit').html('<div class="panel"><div class="d-flex flex-wrap justify-content-between gap-2 align-items-center mb-3"><div><span class="pill ' + STATUS_CLS[it.status] + '">' + esc(it.status) + '</span><code class="small">' + esc(l.id) + '</code></div><div class="d-flex flex-wrap gap-1">' + moves + '</div></div>' +
      (it.status !== 'draft' ? '<div class="info small">This draft is <strong>' + esc(it.status) + '</strong>. Fields are read-only; move it back to draft to edit.</div>' : '') +
      '<form id="au-form" class="row g-2"><fieldset class="contents" ' + (it.status !== 'draft' ? 'disabled' : '') + ' style="display:contents">' +
      '<div class="col-md-6"><label class="form-label" for="au-title">Title</label><input class="form-control form-control-sm" id="au-title" value="' + esc(l.title) + '"></div>' +
      '<div class="col-md-4"><label class="form-label" for="au-slug">Slug</label><input class="form-control form-control-sm" id="au-slug" value="' + esc(l.slug) + '"></div>' +
      '<div class="col-md-2"><label class="form-label" for="au-min">Minutes</label><input class="form-control form-control-sm" id="au-min" type="number" min="1" max="600" value="' + esc(l.minutes) + '"></div>' +
      '<div class="col-md-6"><label class="form-label" for="au-course">Course</label><select class="form-select form-select-sm" id="au-course"><option value="">— new or undecided —</option>' + courses + '</select></div>' +
      ta('au-obj', 'Objectives (one per line)', (l.objectives || []).join('\n'), 3) +
      ta('au-body', 'Body (HTML)', l.body, 10, 'Allowed: p h3 h4 ul ol li table tr th td strong em code sub sup a br pre span, and div with class note / warning / danger / info / table-wrap / diagram. No scripts, event handlers or style attributes.') +
      ta('au-sum', 'Summary', l.summary, 2) +
      ta('au-ex', 'Exercises (JSON array)', JSON.stringify(l.exercises, null, 2), 10, 'Types: mc, multi, numeric (answer, tolerance, unit), short and fill (accept: [...]). See docs/course-schema.md.') +
      ta('au-ref', 'References (JSON array of {title, url})', JSON.stringify(l.references || [], null, 2), 3) +
      '</fieldset></form>' +
      '<div id="au-problems" class="mt-3"></div>' +
      '<div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn btn-sm btn-light" id="au-preview"><i class="bi bi-eye"></i> Preview</button><button type="button" class="btn btn-sm btn-light" id="au-export"><i class="bi bi-download"></i> Export JSON</button><button type="button" class="btn btn-sm btn-light text-danger ms-auto" id="au-del"><i class="bi bi-trash3"></i> Delete</button></div>' +
      '<div id="au-prev" class="mt-3"></div>' +
      '<h3 class="h6 mt-4">History</h3><ol class="small mb-0">' + it.history.map(function (h) { return '<li>' + esc(new Date(h.at).toLocaleString()) + ' · <strong>' + esc(h.status) + '</strong>' + (h.note ? ' · ' + esc(h.note) : '') + '</li>'; }).join('') + '</ol></div>');
    showProblems(problems);
  }
  function showProblems(p) {
    $('#au-problems').html(p.length ? '<div class="warning small mb-0"><strong>' + p.length + ' problem' + (p.length === 1 ? '' : 's') + ' to fix before review:</strong><ul class="mb-0">' + p.slice(0, 30).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : '<div class="note small mb-0">The lesson passes the content checks. A person still has to check the facts.</div>');
  }
  function readForm(it) {
    var l = it.lesson, errs = [];
    l.title = $('#au-title').val().trim(); l.slug = $('#au-slug').val().trim(); l.minutes = +$('#au-min').val();
    l.objectives = $('#au-obj').val().split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    l.body = $('#au-body').val(); l.summary = $('#au-sum').val().trim(); it.course = $('#au-course').val();
    try { l.exercises = JSON.parse($('#au-ex').val()); } catch (e) { errs.push('Exercises are not valid JSON: ' + e.message); }
    try { l.references = JSON.parse($('#au-ref').val() || '[]'); } catch (e) { errs.push('References are not valid JSON: ' + e.message); }
    return errs;
  }

  $(function () {
    list(); editor(null);
    $('#au-new').on('click', function () { var it = blank(); put(it); sel = it.id; list(); editor(it); });
    $('#au-list').on('click', '[data-id]', function () { sel = $(this).data('id'); list(); editor(find(sel)); });
    var t;
    $('#au-edit').on('input change', '#au-form :input', function () {
      clearTimeout(t);
      t = setTimeout(function () { var it = find(sel); if (!it || it.status !== 'draft') return; var errs = readForm(it); put(it); list(); showProblems(errs.concat(L.validateLesson(it.lesson))); }, 300);
    });
    $('#au-edit').on('click', '[data-move]', function () {
      var it = find(sel), to = $(this).data('move'), note = '';
      if (to === 'in-review') { var p = L.validateLesson(it.lesson); if (p.length) { showProblems(p); AR.toast('Fix the problems before review'); return; } note = prompt('Note for the reviewer (optional)', '') || ''; }
      if (to === 'approved') { var who = prompt('Reviewer name (self-declared; this site cannot check who you are)', ''); if (!who || !who.trim()) return; note = 'approved by ' + who.trim(); it.reviewer = who.trim(); }
      if (to === 'published') note = 'exported for the maintainer';
      if (to === 'draft') { note = prompt('Why is it going back to draft?', '') || ''; delete it.reviewer; }
      it.status = to; it.history.push({ status: to, at: new Date().toISOString(), note: note }); put(it); list(); editor(it);
      if (to === 'published') $('#au-export').trigger('click');
    });
    $('#au-edit').on('click', '#au-del', function () { if (!confirm('Delete this draft from this browser?')) return; save(items().filter(function (x) { return x.id !== sel; })); sel = null; list(); editor(null); });
    $('#au-edit').on('click', '#au-export', function () {
      var it = find(sel), out = { format: 'agrorobot-lesson-draft', version: 1, course: it.course, status: it.status, reviewer: it.reviewer || null, history: it.history, lesson: it.lesson };
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' })); a.download = it.lesson.slug + '.lesson.json';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
    $('#au-edit').on('click', '#au-preview', function () {
      var it = find(sel), l = it.lesson, p = L.validateLesson(l);
      if (p.some(function (x) { return /not allowed|handler|style attribute|javascript:/.test(x); })) { $('#au-prev').html('<div class="danger small">Preview blocked: the body contains markup that is not allowed.</div>'); return; }
      var f = document.createElement('iframe'); f.setAttribute('sandbox', ''); f.className = 'play-frame';
      f.srcdoc = '<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><style>body{font:16px/1.65 system-ui,sans-serif;margin:24px;color:#17211a}.note,.warning,.danger,.info{padding:12px 16px;border-radius:10px;margin:14px 0;border:1px solid #d3dcd2}.warning{background:#fffbeb}.danger{background:#fef2f2}.info{background:#eff6ff}.note{background:#ecfdf3}table{border-collapse:collapse}td,th{border:1px solid #d3dcd2;padding:4px 8px}code,pre{font-family:Consolas,monospace}</style>' +
        '<h1 style="font-size:1.5rem">' + esc(l.title) + '</h1>' + l.body;
      $('#au-prev').empty().append(f);
    });
    $('#au-import').on('change', function () {
      var file = this.files[0]; if (!file) return; var input = this;
      file.text().then(function (txt) {
        var d = JSON.parse(txt);
        if (!d || d.format !== 'agrorobot-lesson-draft' || !d.lesson) throw new Error('Not an AgroRobot lesson draft file');
        var it = { id: d.lesson.id || uid(), course: d.course || '', status: 'draft', history: (d.history || []).concat([{ status: 'draft', at: new Date().toISOString(), note: 'imported from ' + file.name }]), lesson: d.lesson };
        put(it); sel = it.id; list(); editor(it); AR.toast('Imported as a draft');
      }).catch(function (e) { AR.toast('Import failed: ' + e.message); }).then(function () { input.value = ''; });
    });
  });
})(jQuery);
