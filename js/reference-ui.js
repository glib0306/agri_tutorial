/* AgroRobot Academy — Reference library (reference.html): components, formula records, glossary with backlinks, standards. */
(function ($) {
  'use strict';
  var AR = window.AR, L = AR.learn, esc = AR.esc;
  var CAT = { controller: 'Controllers', sbc: 'Single-board computers', motor: 'Motors', driver: 'Motor and load drivers', actuator: 'Actuators', sensor: 'Sensors', camera: 'Cameras',
    power: 'Power', safety: 'Safety', wiring: 'Wiring', interface: 'Interfaces', radio: 'Radio', mech: 'Mechanical' };

  /* Standards and specifications referred to in tutorials and lessons. ISO/IEC documents are sold by the standards bodies:
     no link is given where there is no stable free page. Titles are the official titles. */
  var STANDARDS = [
    ['Machinery safety', 'ISO 12100:2010', 'Safety of machinery — General principles for design — Risk assessment and risk reduction', 'Section 04 (safety) of every robot tutorial follows its hazard-identification → risk-reduction order.', ''],
    ['Machinery safety', 'ISO 13849-1:2023', 'Safety of machinery — Safety-related parts of control systems — Part 1: General principles for design', 'Basis for performance levels (PL). The educational robots do not claim any PL.', ''],
    ['Machinery safety', 'ISO 13850:2015', 'Safety of machinery — Emergency stop function — Principles for design', 'Why the e-stop cuts motor power in hardware instead of asking the software to stop.', ''],
    ['Machinery safety', 'IEC 60204-1', 'Safety of machinery — Electrical equipment of machines — Part 1: General requirements', 'Wire colours, protective bonding, stop categories 0/1/2.', ''],
    ['Agricultural machinery', 'ISO 18497-1:2024', 'Agricultural machinery and tractors — Safety of partially automated, semi-autonomous and autonomous machinery — Part 1: Machine design principles and vocabulary', 'The standard a commercial autonomous field robot would be assessed against.', ''],
    ['Agricultural machinery', 'ISO 25119', 'Tractors and machinery for agriculture and forestry — Safety-related parts of control systems', 'Agricultural counterpart of ISO 13849 (AgPL levels).', ''],
    ['Enclosures', 'IEC 60529', 'Degrees of protection provided by enclosures (IP Code)', 'Meaning of IP54, IP65, IP67 used in the enclosure and maintenance sections.', ''],
    ['Batteries', 'UN 38.3', 'UN Manual of Tests and Criteria, Part III, sub-section 38.3 — lithium battery transport tests', 'Buy LiFePO4 packs that state UN 38.3 compliance.', ''],
    ['Units', 'SI Brochure (9th edition)', 'The International System of Units (BIPM)', 'Unit names, symbols and prefixes used in every calculator.', 'https://www.bipm.org/en/publications/si-brochure'],
    ['Communication', 'Modbus Application Protocol V1.1b3', 'Modbus Application Protocol Specification (Modbus Organization)', 'Function codes and register model used by the RS-485 soil sensors.', 'https://www.modbus.org/specs.php'],
    ['Communication', 'TIA-485-A', 'Electrical characteristics of generators and receivers for use in balanced digital multipoint systems', 'Electrical layer under Modbus RTU: differential pair, termination, 32 unit loads.', ''],
    ['Communication', 'MQTT 5.0', 'MQTT Version 5.0, OASIS Standard', 'Topic, QoS and retained-message rules in the communication course.', 'https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html'],
    ['Communication', 'Bluetooth Core Specification', 'Bluetooth Core Specification (Bluetooth SIG)', 'Classic SPP (HC-05) and BLE GATT basics.', 'https://www.bluetooth.com/specifications/specs/'],
    ['Agronomy', 'FAO Irrigation and Drainage Paper 56', 'Crop evapotranspiration — Guidelines for computing crop water requirements (Allen et al., 1998)', 'ETc = Kc · ET0 and the crop coefficients used in the soil and water course.', 'https://www.fao.org/4/x0490e/x0490e00.htm'],
    ['Web', 'WCAG 2.2', 'Web Content Accessibility Guidelines 2.2 (W3C Recommendation)', 'Accessibility target for this site and for the web course.', 'https://www.w3.org/TR/WCAG22/'],
    ['Web', 'Web Serial API', 'Web Serial API (W3C Community Group draft)', 'Used by the optional serial monitor; works only in Chromium-based browsers.', 'https://wicg.github.io/serial/']
  ];

  var tab = 'components';
  function priceCell(p) {
    if (p.basis === 'quote') return '<span class="font-monospace">$' + esc(p.price) + '</span><div class="small text-secondary">quote ' + esc(p.priceDate) + (p.stock === 'out' ? ' · out of stock' : '') + '</div>';
    return '<span class="font-monospace">≈ $' + esc(p.price) + '</span><div class="small text-secondary">estimate' + (p.note ? ' · ' + esc(p.note) : '') + '</div>';
  }
  function specs(p) {
    var s = [];
    if (p.v) s.push(p.v + ' V'); if (p.i) s.push(p.i + ' A typ'); if (p.iPk) s.push(p.iPk + ' A peak'); if (p.iCont) s.push(p.iCont + ' A cont.');
    if (p.rpm) s.push(p.rpm + ' rpm no-load'); if (p.stallKgcm) s.push(p.stallKgcm + ' kg·cm stall'); if (p.iStall) s.push(p.iStall + ' A stall');
    if (p.ah) s.push(p.ah + ' Ah'); if (p.bmsA) s.push('BMS ' + p.bmsA + ' A'); if (p.mass) s.push((p.mass * 1000).toFixed(0) + ' g');
    if (p.io) s.push('I/O: ' + p.io.join(', ')); if (p.bus) s.push('bus: ' + p.bus);
    return s.join(' · ');
  }
  function components(f, cat) {
    var keys = Object.keys(AR.parts || {}).filter(function (k) { var p = AR.parts[k]; return (!cat || p.cat === cat) && (!f || (p.name + ' ' + p.pn + ' ' + p.supplier + ' ' + k).toLowerCase().indexOf(f) !== -1); });
    keys.sort(function (a, b) { var A = AR.parts[a], B = AR.parts[b]; return (A.cat || '').localeCompare(B.cat || '') || A.name.localeCompare(B.name); });
    $('#rf-count').text(keys.length + ' components · prices dated ' + AR.PRICE_DATE);
    return '<div class="info small">A <strong>quote</strong> was read from the supplier’s own page on the date shown (USD, one unit, before tax and shipping). An <strong>estimate</strong> is a typical price for a generic part with no machine-readable supplier price. Check current prices before ordering.</div>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Component</th><th>Category</th><th>Key data</th><th>Source</th><th class="text-end">Price</th></tr></thead><tbody>' +
      keys.map(function (k) { var p = AR.parts[k]; return '<tr><td><strong>' + esc(p.name) + '</strong><div class="small text-secondary"><code>' + esc(k) + '</code></div></td><td class="small">' + esc(CAT[p.cat] || p.cat || '') + '</td><td class="small">' + esc(specs(p)) + '</td>' +
        '<td class="small">' + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.supplier) + '</a><div class="text-secondary">' + esc(p.pn) + '</div>' : '<span class="text-secondary">generic</span>') + '</td><td class="text-end">' + priceCell(p) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function sensors(f) {
    var list = (AR.fieldSensors || []).filter(function (s) { return !f || (s.name + ' ' + s.measures + ' ' + s.models + ' ' + s.how).toLowerCase().indexOf(f) !== -1; });
    $('#rf-count').text(list.length + ' sensors');
    return '<div class="sensor-list">' + list.map(function (s) {
      var robots = (s.related || []).map(function (slug) { var r = AR.robotBySlug && AR.robotBySlug(slug); return r ? '<a href="robot.html?slug=' + r.slug + '">' + esc(r.title) + '</a>' : ''; }).filter(Boolean);
      return '<article class="sensor-item" id="s-' + esc(s.id) + '"><figure class="sensor-img"><img src="' + esc(s.img) + '" alt="' + esc(s.alt) + '" loading="lazy" width="640"></figure><div>' +
        '<h2 class="h6 mb-1">' + esc(s.name) + '</h2><p class="mb-1">' + esc(s.measures) + '</p><p class="mb-2">' + esc(s.models) + '</p>' +
        '<details class="small"><summary>How it works and about the photo</summary><p class="mt-2 mb-1">' + esc(s.how) + '</p><p class="text-secondary mb-1">Photo: ' + esc(s.caption) + '</p>' +
        '<p class="text-secondary mb-0">' + esc(s.credit.author) + ' · ' + esc(s.credit.license) + ' · <a href="' + esc(s.credit.url) + '" target="_blank" rel="noopener">source</a></p></details>' +
        (robots.length ? '<div class="small mt-1">Used by: ' + robots.join(', ') + '</div>' : '') + '</div></article>';
    }).join('') + '</div>';
  }
  function allFormulas() {
    var out = [];
    L.courses().forEach(function (c) { c._lessons.forEach(function (l) { (l.formulas || []).forEach(function (fm) { out.push({ f: fm, l: l }); }); }); });
    return out;
  }
  function formulas(f) {
    var list = allFormulas().filter(function (x) { return !f || (x.f.name + ' ' + x.f.expression + ' ' + x.l.title).toLowerCase().indexOf(f) !== -1; });
    $('#rf-count').text(list.length + ' formula records');
    return list.map(function (x) {
      var fm = x.f;
      return '<div class="panel mb-3" id="f-' + esc(fm.id) + '"><div class="d-flex justify-content-between flex-wrap gap-2"><h2 class="h6 mb-0">' + esc(fm.name) + '</h2><span class="small text-secondary">Record <code>' + esc(fm.id) + '</code> · used in <a href="learn.html?c=' + x.l._course.slug + '&l=' + x.l.slug + '">' + esc(x.l.title) + '</a></span></div>' +
        '<div class="fs-5 font-monospace my-2">' + esc(fm.expression) + '</div>' +
        '<div class="table-wrap"><table class="table table-sm small mb-2"><thead><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr></thead><tbody>' + (fm.variables || []).map(function (v) { return '<tr><td><code>' + esc(v.symbol) + '</code></td><td>' + esc(v.meaning) + '</td><td>' + esc(v.unit) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        ((fm.assumptions || []).length ? '<div class="small"><strong>Assumptions:</strong> ' + fm.assumptions.map(esc).join('; ') + '</div>' : '') +
        (fm.validity ? '<div class="small"><strong>Valid when:</strong> ' + esc(fm.validity) + '</div>' : '') + (fm.example ? '<div class="small mt-1"><strong>Worked example:</strong> ' + esc(fm.example) + '</div>' : '') + '</div>';
    }).join('') || '<div class="panel text-secondary">No formula matches the filter.</div>';
  }
  function glossary(f) {
    var G = AR.glossary || {};
    var ids = Object.keys(G).filter(function (k) { return !f || (G[k].term + ' ' + G[k].definition).toLowerCase().indexOf(f) !== -1; })
      .sort(function (a, b) { return G[a].term.localeCompare(G[b].term, 'en', { sensitivity: 'base' }); });
    $('#rf-count').text(ids.length + ' terms');
    var letters = {}; ids.forEach(function (k) { var ch = G[k].term.charAt(0).toUpperCase(); if (!/[A-Z]/.test(ch)) ch = '#'; (letters[ch] = letters[ch] || []).push(k); });
    return '<nav class="mb-3 d-flex flex-wrap gap-1" aria-label="Jump to letter">' + Object.keys(letters).map(function (ch) { return '<a class="chip py-1 px-2" href="#letter-' + ch + '">' + ch + '</a>'; }).join('') + '</nav>' +
      Object.keys(letters).map(function (ch) {
        return '<h2 class="h5 mt-4" id="letter-' + ch + '">' + ch + '</h2><dl>' + letters[ch].map(function (k) {
          var g = G[k], back = L.backlinks(k), rel = (g.related || []).filter(function (r) { return G[r]; });
          return '<div class="panel mb-2" id="g-' + esc(k) + '"><dt>' + esc(g.term) + '</dt><dd class="mb-0">' + esc(g.definition) +
            (rel.length ? '<div class="small mt-1">Related: ' + rel.map(function (r) { return '<a href="#g-' + esc(r) + '" data-term>' + esc(G[r].term) + '</a>'; }).join(', ') + '</div>' : '') +
            '<div class="small mt-1 text-secondary">' + (back.length ? 'Used in: ' + back.map(function (l) { return '<a href="learn.html?c=' + l._course.slug + '&l=' + l.slug + '">' + esc(l.title) + '</a>'; }).join(', ') : 'Not yet linked from a lesson.') + '</div></dd></div>';
        }).join('') + '</dl>';
      }).join('');
  }
  function standards(f) {
    var list = STANDARDS.filter(function (s) { return !f || s.join(' ').toLowerCase().indexOf(f) !== -1; });
    var refs = {};
    L.courses().forEach(function (c) { c._lessons.forEach(function (l) { (l.references || []).forEach(function (r) { if (!refs[r.url]) refs[r.url] = { r: r, lessons: [] }; refs[r.url].lessons.push(l); }); }); });
    var rl = Object.keys(refs).map(function (u) { return refs[u]; }).filter(function (x) { return !f || x.r.title.toLowerCase().indexOf(f) !== -1; }).sort(function (a, b) { return a.r.title.localeCompare(b.r.title); });
    $('#rf-count').text(list.length + ' standards · ' + rl.length + ' lesson sources');
    return '<div class="warning small">Standards are listed so you know which documents apply. The educational designs on this site have <strong>not</strong> been assessed against any of them. ISO and IEC standards are sold by those bodies and national standards organisations; read the official text before relying on a requirement.</div>' +
      '<div class="table-wrap"><table class="table table-sm align-middle"><thead><tr><th>Area</th><th>Document</th><th>Why it matters here</th></tr></thead><tbody>' +
      list.map(function (s) { return '<tr><td class="small">' + esc(s[0]) + '</td><td><strong>' + (s[4] ? '<a href="' + esc(s[4]) + '" target="_blank" rel="noopener">' + esc(s[1]) + '</a>' : esc(s[1])) + '</strong><div class="small text-secondary">' + esc(s[2]) + '</div></td><td class="small">' + esc(s[3]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h2 class="h5 mt-4">Sources cited in lessons</h2><ul class="small">' + rl.map(function (x) { return '<li><a href="' + esc(x.r.url) + '" target="_blank" rel="noopener">' + esc(x.r.title) + '</a> <span class="text-secondary">· ' + x.lessons.length + ' lesson' + (x.lessons.length === 1 ? '' : 's') + '</span></li>'; }).join('') + '</ul>';
  }

  function render() {
    var f = String($('#rf').val() || '').trim().toLowerCase();
    var html = tab === 'sensors' ? sensors(f) : tab === 'formulas' ? formulas(f) : tab === 'glossary' ? glossary(f) : tab === 'standards' ? standards(f) : components(f, $('#rf-cat').val());
    $('#ref-body').html(html);
  }
  function setTab(t, keepHash) {
    tab = ['components', 'sensors', 'formulas', 'glossary', 'standards'].indexOf(t) === -1 ? 'components' : t;
    $('#ref-tabs .nav-link').removeClass('active').attr('aria-selected', 'false').filter('[data-tab="' + tab + '"]').addClass('active').attr('aria-selected', 'true');
    $('#rf-extra').html(tab === 'components' ? '<label class="visually-hidden" for="rf-cat">Category</label><select class="form-select" id="rf-cat"><option value="">All categories</option>' + Object.keys(CAT).map(function (k) { return '<option value="' + k + '">' + CAT[k] + '</option>'; }).join('') + '</select>' : '');
    render();
    if (!keepHash) history.replaceState(null, '', 'reference.html?tab=' + tab);
  }

  $(function () {
    $('#ref-tabs').on('click', '[data-tab]', function () { $('#rf').val(''); setTab($(this).data('tab')); });
    $('#rf').on('input', render);
    $(document).on('change', '#rf-cat', render);
    setTab(AR.param('tab') || 'components', true);
    if (location.hash) { var el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) { el.scrollIntoView({ block: 'start' }); $(el).addClass('border-success'); } }
  });
})(jQuery);
