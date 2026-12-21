/* AgroRobot Academy — sandboxed web playground (practice.html).
   Security model: iframe sandbox="allow-scripts" (opaque origin, no same-origin access), srcdoc, and a CSP meta
   prepended to the learner's document: default-src 'none' blocks all network loads. Console output reaches the
   parent only through postMessage, and the parent accepts messages only from the current frame's window. */
(function ($) {
  'use strict';
  var AR = window.AR, L = AR.learn, esc = AR.esc;
  var CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:";
  var BRIDGE = '<script>(function(){function s(k,a){try{parent.postMessage({__pg:1,k:k,m:Array.prototype.map.call(a,function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ")},"*")}catch(e){}}' +
    '["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){s(k,arguments);o&&o.apply(console,arguments)}});' +
    'window.addEventListener("error",function(e){s("error",[e.message+(e.lineno?" (line "+e.lineno+")":"")])});' +
    'window.addEventListener("securitypolicyviolation",function(e){s("warn",["Blocked by the sandbox (no network): "+e.blockedURI])});})();<\/script>';
  var BLANK = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>My page</title>\n  <style>\n    body { font-family: system-ui, sans-serif; margin: 2rem; }\n  </style>\n</head>\n<body>\n  <h1>Hello, field!</h1>\n  <button id="b">Read sensor</button>\n  <p id="out">No reading yet.</p>\n  <script>\n    document.getElementById("b").addEventListener("click", function () {\n      var t = (18 + Math.random() * 6).toFixed(1);\n      document.getElementById("out").textContent = "Simulated soil temperature: " + t + " °C";\n      console.log("reading", t);\n    });\n  <\/script>\n</body>\n</html>\n';

  var examples = [{ key: 'blank', title: 'Blank page with a button', code: BLANK }];
  L.courses().forEach(function (c) { c._lessons.forEach(function (l) { (l.examples || []).forEach(function (ex, i) { if (ex.runnable === 'web') examples.push({ key: l.id + ':' + i, title: c.title + ' · ' + ex.title, code: ex.code, lesson: l }); }); }); });
  var current = examples[0], draftName = null, frame = null;

  function drafts() { return AR.store.get('playground.drafts', {}); }
  function out(kind, msg) { var $c = $('#pg-console'); $c.append($('<div>').addClass(kind === 'error' ? 'text-danger' : kind === 'warn' ? 'text-warning' : '').text((kind === 'log' || kind === 'info' ? '' : kind + ': ') + msg)); $c.scrollTop($c[0].scrollHeight); }
  function build(src) {
    var head = '<meta http-equiv="Content-Security-Policy" content="' + CSP + '">' + BRIDGE;
    // Put the policy first so it applies before any of the learner's markup is parsed.
    return /<head(\s[^>]*)?>/i.test(src) ? src.replace(/<head(\s[^>]*)?>/i, function (m) { return m + head; }) : head + src;
  }
  function stop(msg) { if (frame) { frame.remove(); frame = null; } $('#pg-frame-wrap').html('<div class="play-frame d-grid place-items-center text-secondary small" style="display:grid;place-items:center">' + esc(msg || 'Stopped. Click Run.') + '</div>'); }
  function run() {
    stop(); $('#pg-frame-wrap').empty(); $('#pg-console').empty();
    frame = document.createElement('iframe');
    frame.className = 'play-frame'; frame.title = 'Playground result';
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.srcdoc = build($('#pg-src').val());
    document.getElementById('pg-frame-wrap').appendChild(frame);
    AR.store.set('playground.last', $('#pg-src').val());
  }
  function load(code, label) { $('#pg-src').val(code); $('#pg-state').text(label); run(); }
  function fillSelects() {
    $('#pg-ex').html(examples.map(function (e) { return '<option value="' + esc(e.key) + '"' + (e === current && !draftName ? ' selected' : '') + '>' + esc(e.title) + '</option>'; }).join(''));
    var d = drafts(), names = Object.keys(d).sort();
    $('#pg-draft').html('<option value="">' + (names.length ? '— choose —' : 'none saved') + '</option>' + names.map(function (n) { return '<option' + (n === draftName ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join(''));
    $('#pg-del').prop('hidden', !draftName);
  }

  $(function () {
    var want = AR.param('ex');
    current = examples.filter(function (e) { return e.key === want; })[0] || examples[0];
    fillSelects();
    var last = AR.store.get('playground.last', null);
    if (want || !last) load(current.code, current.lesson ? 'Example from lesson “' + current.lesson.title + '”' : 'Starter page');
    else load(last, 'Restored your last run');

    window.addEventListener('message', function (e) { if (!frame || e.source !== frame.contentWindow || !e.data || e.data.__pg !== 1) return; out(String(e.data.k), String(e.data.m).slice(0, 2000)); });
    $('#pg-run').on('click', run);
    $('#pg-stop').on('click', function () { stop(); });
    $('#pg-reset').on('click', function () { draftName = null; fillSelects(); load(current.code, 'Reset to “' + current.title + '”'); });
    $('#pg-ex').on('change', function () { var k = this.value; current = examples.filter(function (e) { return e.key === k; })[0]; draftName = null; fillSelects(); load(current.code, current.lesson ? 'Example from lesson “' + current.lesson.title + '”' : 'Starter page'); history.replaceState(null, '', 'practice.html?ex=' + encodeURIComponent(k)); });
    $('#pg-draft').on('change', function () { if (!this.value) return; draftName = this.value; fillSelects(); load(drafts()[draftName].code, 'Draft “' + draftName + '” saved ' + new Date(drafts()[draftName].at).toLocaleString()); });
    $('#pg-save').on('click', function () {
      var n = prompt('Draft name', draftName || current.title.slice(0, 40));
      if (!n) return; n = n.trim().slice(0, 60); if (!n) return;
      var d = drafts(); d[n] = { code: $('#pg-src').val(), at: new Date().toISOString(), from: current.key }; AR.store.set('playground.drafts', d);
      draftName = n; fillSelects(); $('#pg-state').text('Saved draft “' + n + '”'); AR.toast('Draft saved in this browser');
    });
    $('#pg-del').on('click', function () { if (!draftName || !confirm('Delete draft “' + draftName + '”?')) return; var d = drafts(); delete d[draftName]; AR.store.set('playground.drafts', d); draftName = null; fillSelects(); AR.toast('Draft deleted'); });
    $('#pg-dl').on('click', function () {
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('#pg-src').val()], { type: 'text/html' })); a.download = (draftName || 'playground').replace(/[^\w-]+/g, '-') + '.html';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
    $('#pg-src').on('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
      if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey) {   // Tab indents; Esc then Tab leaves the editor
        if (this.dataset.escaped === '1') { this.dataset.escaped = ''; return; }
        e.preventDefault(); var s = this.selectionStart; this.setRangeText('  ', s, this.selectionEnd, 'end');
      }
      if (e.key === 'Escape') this.dataset.escaped = '1';
    });
  });
})(jQuery);
