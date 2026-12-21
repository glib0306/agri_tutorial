/* AgroRobot Academy — Tools page (tools.html): calculators, lab records, optional Web Serial monitor. */
(function ($) {
  'use strict';
  var AR = window.AR, esc = AR.esc, C = AR.calc;
  function fmt(x, n) { n = n || (cur && cur.sig) || 4; return AR.design ? AR.design.sig(x, n) : String(+x.toPrecision(n)); }
  function download(name, text, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  AR.download = AR.download || download;

  /* ------------------------------------------------------------ calculators */
  var cur = null, last = null;
  function list() {
    var groups = {};
    C.list.forEach(function (c) { (groups[c.group] = groups[c.group] || []).push(c); });
    $('#calc-list').html(Object.keys(groups).map(function (g) {
      return '<div class="side-label">' + esc(g) + '</div>' + groups[g].map(function (c) { return '<a href="#calc-' + c.id + '" data-calc="' + c.id + '" class="' + (cur && cur.id === c.id ? 'active' : '') + '"><span class="n"><i class="bi bi-calculator"></i></span>' + esc(c.title) + '</a>'; }).join('');
    }).join(''));
  }
  function show(id) {
    cur = C.get(id) || C.list[0]; last = null;
    var saved = AR.store.get('calc.' + cur.id, {});
    $('#calc-panel').html('<form class="panel" id="calc-form" novalidate><div class="d-flex justify-content-between flex-wrap gap-2 mb-3"><h3 class="h5 mb-0">' + esc(cur.title) + '</h3><span class="pill plain">version ' + esc(cur.version) + '</span></div><div class="row g-3">' +
      cur.inputs.map(function (f) {
        var v = saved[f.name] != null ? saved[f.name] : f.def;
        if (f.choices) return '<div class="col-sm-6 col-xl-4"><label class="form-label" for="ci-' + f.name + '">' + esc(f.label) + '</label><select class="form-select form-select-sm" id="ci-' + f.name + '" name="' + f.name + '">' +
          f.choices.map(function (c) { return '<option value="' + c[0] + '"' + (String(c[0]) === String(v) ? ' selected' : '') + '>' + esc(c[1]) + '</option>'; }).join('') + '</select><div class="invalid-feedback" id="ce-' + f.name + '"></div></div>';
        return '<div class="col-sm-6 col-xl-4"><label class="form-label" for="ci-' + f.name + '">' + esc(f.label) + '</label><div class="input-group input-group-sm has-validation"><input class="form-control" id="ci-' + f.name + '" name="' + f.name + '" value="' + esc(v) + '" inputmode="decimal" aria-describedby="ce-' + f.name + '">' +
          '<span class="input-group-text">' + esc(f.unit) + '</span><div class="invalid-feedback" id="ce-' + f.name + '"></div></div><div class="small text-secondary mt-1">' + (f.gt ? '&gt; ' : '') + esc(f.min) + ' … ' + esc(f.max) + (f.integer ? ', whole number' : '') + '</div></div>';
      }).join('') + '</div><div class="d-flex gap-2 mt-3"><button class="btn btn-primary btn-sm">Calculate</button><button type="button" class="btn btn-light btn-sm" id="calc-reset">Defaults</button></div>' +
      ((cur.assumptions || []).length ? '<details class="small mt-3"><summary class="fw-semibold">Assumptions</summary><ul class="mt-2 mb-0">' + cur.assumptions.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></details>' : '') +
      (cur.group === 'Biomass factory' ? '<div class="small text-secondary mt-2">Factory capital and operating cost: use the <a href="bom-calculator.html">BOM calculator</a> (BOM lines, labour, installation, contingency).</div>' : '') +
      '<div id="calc-err" class="mt-2" role="alert"></div><div id="calc-out" class="mt-3" aria-live="polite"></div></form>' +
      '<div class="small text-secondary mt-2">Reference cases for this calculator: ' + cur.cases.map(function (k) { return Object.keys(k.in).map(function (n) { return n + ' = ' + k.in[n]; }).join(', ') + ' → ' + Object.keys(k.expect).map(function (n) { return n + ' ≈ ' + k.expect[n]; }).join(', '); }).join(' · ') + '</div>');
    list();
    calc();
  }
  function calc() {
    var raw = {};
    cur.inputs.forEach(function (f) { raw[f.name] = $('#ci-' + f.name).val(); });
    var res = C.run(cur.id, raw);
    $('#calc-form .form-control, #calc-form .form-select').removeClass('is-invalid');
    $('#calc-err').empty();
    if (!res.ok) {
      Object.keys(res.errors).forEach(function (n) { if (n === '_') $('#calc-err').html('<div class="danger small mb-0">' + esc(res.errors._) + '</div>'); else { $('#ci-' + n).addClass('is-invalid'); $('#ce-' + n).text(res.errors[n]); } });
      $('#calc-out').html('<div class="small text-secondary">Fix the highlighted inputs to see a result.</div>'); last = null; return;
    }
    AR.store.set('calc.' + cur.id, raw);
    last = res;
    $('#calc-out').html('<table class="table table-sm calc-out mb-2"><tbody>' + res.out.map(function (o) { return '<tr><th class="fw-semibold">' + esc(o[0]) + '</th><td>' + esc(fmt(o[1])) + '</td><td class="text-secondary">' + esc(o[2]) + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<details open><summary class="small fw-semibold">Working</summary><ol class="small mt-2 mb-2">' + res.work.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ol></details>' +
      '<div class="small text-secondary mb-2">Results are rounded to ' + (cur.sig || 4) + ' significant figures; the inputs rarely justify more.</div>' +
      '<div class="d-flex flex-wrap gap-2"><button type="button" class="btn btn-sm btn-soft" id="calc-lab"><i class="bi bi-clipboard-plus"></i> Add result to lab records</button><button type="button" class="btn btn-sm btn-light" id="calc-report"><i class="bi bi-file-earmark-text"></i> Export calculation report</button></div>');
  }

  /* ------------------------------------------------------------ lab records */
  function labAll() { return AR.store.get('lab.records', []); }
  function labSave(a) { AR.store.set('lab.records', a); labRender(); }
  function labAdd(r) { var a = labAll(); r.at = new Date().toISOString(); a.push(r); labSave(a); }
  function labRender() {
    var a = labAll();
    $('#lab-table').html(a.length ? '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Time</th><th>Experiment</th><th>Quantity</th><th class="text-end">Value</th><th>Unit</th><th>Instrument and notes</th><th></th></tr></thead><tbody>' +
      a.map(function (r, i) { return '<tr><td class="small text-nowrap">' + esc(new Date(r.at).toLocaleString()) + '</td><td>' + esc(r.experiment) + '</td><td>' + esc(r.quantity) + '</td><td class="text-end font-monospace">' + esc(r.value) + '</td><td>' + esc(r.unit) + '</td><td class="small">' + esc(r.notes) + '</td><td><button class="btn btn-sm btn-link text-danger p-0" data-del="' + i + '" aria-label="Delete row ' + (i + 1) + '"><i class="bi bi-x-lg"></i></button></td></tr>'; }).join('') +
      '</tbody></table></div>' : '<div class="small text-secondary">No records yet.</div>');
  }
  function labCsv() {
    return AR.learn.toCsv([['timestamp', 'experiment', 'quantity', 'value', 'unit', 'notes']].concat(labAll().map(function (r) { return [r.at, r.experiment, r.quantity, r.value, r.unit, r.notes]; })));
  }

  /* ------------------------------------------------------------ serial monitor (Web Serial, opt-in) */
  var port = null, reader = null, keepReading = false, logText = '';
  function log(s) { logText += s; if (logText.length > 200000) logText = logText.slice(-150000); var el = document.getElementById('ser-log'); el.textContent = logText; el.scrollTop = el.scrollHeight; }
  function state(s, on) { $('#ser-state').text(s); $('#ser-close').prop('disabled', !on); $('#ser-connect').prop('disabled', on); $('#ser-line, #ser-send-btn').prop('disabled', !on); }
  function connect() {
    if (!('serial' in navigator)) { state('This browser has no Web Serial API. Use Chrome or Edge on a desktop computer.', false); return; }
    navigator.serial.requestPort().then(function (p) { port = p; return port.open({ baudRate: +$('#ser-baud').val() }); }).then(function () {
      state('Connected at ' + $('#ser-baud').val() + ' baud', true); keepReading = true; readLoop();
    }).catch(function (e) { state(e.name === 'NotFoundError' ? 'No port chosen' : 'Could not open port: ' + e.message, false); port = null; });
  }
  function readLoop() {
    var dec = new TextDecoder();
    (function next() {
      if (!keepReading || !port || !port.readable) return;
      reader = port.readable.getReader();
      (function pump() {
        reader.read().then(function (r) { if (r.done) { reader.releaseLock(); return; } log(dec.decode(r.value, { stream: true })); pump(); })
          .catch(function (e) { log('\n[read error: ' + e.message + ']\n'); try { reader.releaseLock(); } catch (x) { /* already released */ } });
      })();
    })();
  }
  function disconnect() {
    keepReading = false;
    var p = port; port = null;
    Promise.resolve(reader && reader.cancel()).catch(function () {}).then(function () { return p && p.close(); }).catch(function () {}).then(function () { state('Disconnected', false); });
  }
  function send(line) {
    if (!port || !port.writable) return;
    var w = port.writable.getWriter();
    w.write(new TextEncoder().encode(line + '\n')).then(function () { w.releaseLock(); log('> ' + line + '\n'); }, function (e) { w.releaseLock(); log('[write error: ' + e.message + ']\n'); });
  }

  $(function () {
    show((location.hash.match(/^#calc-(.+)$/) || [])[1] || (AR.param('calc')) || 'ohm');
    $('#calc-list').on('click', '[data-calc]', function (e) { e.preventDefault(); show($(this).data('calc')); history.replaceState(null, '', '#calc-' + cur.id); });
    $('#calc-panel').on('submit', '#calc-form', function (e) { e.preventDefault(); calc(); })
      .on('input change', '#calc-form input, #calc-form select', function () { calc(); })
      .on('click', '#calc-report', function () { if (last) download(cur.id + '-report-' + new Date().toISOString().slice(0, 10) + '.txt', AR.calc.report(last)); })
      .on('click', '#calc-reset', function () { cur.inputs.forEach(function (f) { $('#ci-' + f.name).val(f.def); }); calc(); })
      .on('click', '#calc-lab', function () {
        if (!last) return;
        var inputs = cur.inputs.map(function (f) { return f.name + '=' + last.values[f.name] + ' ' + f.unit; }).join('; ');
        last.out.forEach(function (o) { labAdd({ experiment: cur.title + ' (calculator v' + cur.version + ')', quantity: o[0], value: fmt(o[1]), unit: o[2], notes: 'calculated from ' + inputs }); });
        AR.toast('Added ' + last.out.length + ' rows to lab records');
      });

    labRender();
    $('#lab-form').on('submit', function (e) {
      e.preventDefault();
      if (!this.checkValidity()) { this.reportValidity(); return; }
      labAdd({ experiment: $('#lab-exp').val().trim(), quantity: $('#lab-q').val().trim(), value: $('#lab-v').val().trim(), unit: $('#lab-u').val().trim(), notes: $('#lab-n').val().trim() });
      $('#lab-q, #lab-v, #lab-n').val(''); $('#lab-q').trigger('focus');
    });
    $('#lab-table').on('click', '[data-del]', function () { var a = labAll(); a.splice(+$(this).data('del'), 1); labSave(a); });
    $('#lab-csv').on('click', function () { download('lab-records-' + new Date().toISOString().slice(0, 10) + '.csv', labCsv(), 'text/csv'); });
    $('#lab-clear').on('click', function () { if (labAll().length && confirm('Erase all lab records in this browser?')) labSave([]); });

    $('#ser-on').prop('checked', false).on('change', function () { $('#ser-ui').prop('hidden', !this.checked); if (!this.checked && port) disconnect(); if (this.checked && !('serial' in navigator)) state('This browser has no Web Serial API. Use Chrome or Edge on a desktop computer.', false); });
    $('#ser-connect').on('click', connect);
    $('#ser-close').on('click', disconnect);
    $('#ser-clr').on('click', function () { logText = ''; log(''); });
    $('#ser-save').on('click', function () { download('serial-log-' + new Date().toISOString().slice(0, 19).replace(/:/g, '') + '.txt', logText); });
    $('#ser-send').on('submit', function (e) { e.preventDefault(); var v = $('#ser-line').val(); if (v) { send(v); $('#ser-line').val(''); } });
    if (location.hash && !/^#calc-/.test(location.hash)) { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  });
})(jQuery);
