/* AgroRobot Academy — robot comparison (SAMEA FR-033), compare.html?r=slug1,slug2,…
   AR.compareRows(slugs) is pure (tests use it); the page renders it as a table. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {}), MAX = 4;

  function design(slug) {
    if (!AR.gen || !AR.gen.build) return null;
    try { return AR.gen.build(slug); } catch (e) { return null; }
  }
  function bomCents(c) {
    if (!c || !c.bom || !AR.bom) return null;
    var res = AR.bom.calculate({ currency: 'USD', items: c.bom, shippingPct: '5', taxPct: '0', contingencyPct: '5', budget: String(c.robot.targetCost), includeOptional: false });
    return res && res.totalCents != null ? res.totalCents : null;
  }
  function num(x, n) { return x == null || !isFinite(x) ? null : +(+x).toFixed(n); }

  /** Returns { robots, groups: [{ title, rows: [{ label, unit, values: [string|number|null], differ }] }] }. */
  AR.compareRows = function (slugs) {
    var robots = slugs.map(AR.robotBySlug).filter(Boolean).slice(0, MAX);
    var ctx = robots.map(function (r) { return design(r.slug); });
    function row(label, unit, f) {
      var values = robots.map(function (r, i) { var v = f(r, ctx[i]); return v === undefined ? null : v; });
      var shown = values.filter(function (v) { return v != null; }).map(String);
      return { label: label, unit: unit, values: values, differ: shown.length > 1 && shown.some(function (v) { return v !== shown[0]; }) };
    }
    var catalog = [
      row('Number', '', function (r) { return '#' + r.no; }),
      row('Department', '', function (r) { var d = AR.departmentByKey(r.dept); return d ? r.dept + ' · ' + d.title : r.dept; }),
      row('Farm stage', '', function (r) { var s = AR.agri && AR.agri.forDept(r.dept); return s ? 'Stage ' + s.n + ': ' + s.short : null; }),
      row('Difficulty', '', function (r) { return r.difficulty; }),
      row('Target cost', 'USD', function (r) { return r.targetCost; }),
      row('Budget band', '', function (r) { return r.band; }),
      row('Validation status', '', function (r) { return AR.validationLabel[r.validation] || r.validation; }),
      row('Environment', '', function (r) { return r.environment.join(', '); }),
      row('Controllers', '', function (r) { return r.controllers.join(', '); }),
      row('Crops', '', function (r) { return r.crops.join(', '); }),
      row('Main hazards', '', function (r) { return r.hazards.join(', '); }),
      row('Pilot project', '', function (r) { return r.pilot ? 'yes' : 'no'; })
    ];
    var gen = [
      row('Platform type', '', function (r, c) { return c ? c.spec.base : null; }),
      row('Robot mass (design)', 'kg', function (r, c) { return c && c.spec.drive ? c.spec.drive.mass : null; }),
      row('Payload (design)', 'kg', function (r, c) { return c && c.spec.drive ? c.spec.drive.payload : null; }),
      row('Design speed', 'm/s', function (r, c) { return c && c.spec.drive ? c.spec.drive.speed : null; }),
      row('Design slope', '°', function (r, c) { return c && c.spec.drive ? c.spec.drive.slope : null; }),
      row('Drive motor', '', function (r, c) { return c && c.motor && c.spec.drive ? c.motor.name : null; }),
      row('Supervisor computer', '', function (r, c) { return c ? (c.spec.sbc ? c.spec.sbc.replace('pi', 'Raspberry Pi ') : 'none') : null; }),
      row('Pi peripherals', '', function (r, c) { return c ? ((c.spec.pi || []).join(', ') || 'none') : null; }),
      row('Emergency stop', '', function (r, c) { return c ? (c.hasEstop ? 'yes' : 'no') : null; }),
      row('Peak current (design)', 'A', function (r, c) { return c ? num(c.needA, 1) : null; }),
      row('Main fuse', 'A', function (r, c) { return c ? c.fuseA : null; }),
      row('Average current (estimate)', 'A', function (r, c) { return c ? num(c.avgA, 1) : null; }),
      row('Battery runtime (estimate)', 'h', function (r, c) { return c && c.runtimeH ? num(c.runtimeH, 1) : null; }),
      row('BOM estimate (+5 % shipping, +5 % contingency, no tax)', 'USD', function (r, c) { var t = bomCents(c); return t == null ? null : num(t / 100, 2); }),
      row('Firmware build', '', function (r) { var b = AR.builds && AR.builds[r.slug]; return b && b.fw ? (b.fw.ok ? 'compiles, ' + b.fw.warnings + ' warnings' : 'fails') : null; })
    ];
    return { robots: robots, hasDesign: ctx.map(Boolean), groups: [{ title: 'Catalogue', rows: catalog }, { title: 'Generated design (calculated, not measured)', rows: gen }] };
  };

  if (typeof document === 'undefined' || !window.jQuery) return;
  jQuery(function ($) {
    if ($('body').attr('data-page') !== 'compare') return;
    var esc = AR.esc;
    var slugs = (AR.param('r') || '').split(',').filter(AR.robotBySlug).slice(0, MAX);
    if (!slugs.length) slugs = ['irrigation-rover', 'drip-irrigation-robot'];
    function go(list) { location.search = '?r=' + list.filter(Boolean).join(','); }
    var opts = AR.robots.map(function (r) { return '<option value="' + r.slug + '">#' + r.no + ' ' + esc(r.title) + '</option>'; }).join('');
    $('#pickers').html([0, 1, 2, 3].map(function (i) {
      return '<div class="col-sm-6 col-lg-3"><label class="form-label small" for="pk' + i + '">Robot ' + (i + 1) + (i > 1 ? ' (optional)' : '') + '</label><select class="form-select form-select-sm" id="pk' + i + '" data-i="' + i + '"><option value="">—</option>' + opts + '</select></div>';
    }).join(''));
    slugs.forEach(function (s, i) { $('#pk' + i).val(s); });
    $('#pickers').on('change', 'select', function () { go($('#pickers select').map(function () { return $(this).val(); }).get()); });

    var d = AR.compareRows(slugs);
    var head = '<tr><th style="width:24%"></th>' + d.robots.map(function (r) {
      var img = AR.imageFor('robot:' + r.slug);
      return '<th>' + (img ? '<img class="cmp-img mb-2" src="' + esc(img.src) + '" alt="' + esc(img.alt) + '">' : '') + '<a href="robot.html?slug=' + r.slug + '">' + esc(r.title) + '</a></th>';
    }).join('') + '</tr>';
    function cell(v, unit) { return v == null ? '<span class="text-secondary">—</span>' : esc(typeof v === 'number' ? v.toLocaleString('en') : v) + (unit && v != null ? ' <span class="text-secondary small">' + esc(unit) + '</span>' : ''); }
    var body = d.groups.map(function (g) {
      return '<tr class="cmp-group"><th colspan="' + (d.robots.length + 1) + '">' + esc(g.title) + '</th></tr>' + g.rows.map(function (r) {
        return '<tr' + (r.differ ? ' class="cmp-diff"' : '') + '><th class="fw-normal text-secondary">' + esc(r.label) + '</th>' + r.values.map(function (v) { return '<td>' + cell(v, r.unit) + '</td>'; }).join('') + '</tr>';
      }).join('');
    }).join('');
    var notes = d.robots.filter(function (r, i) { return !d.hasDesign[i]; }).map(function (r) { return '<li><strong>' + esc(r.title) + '</strong> has a hand-written pilot tutorial instead of a generated design, so its design rows are empty. See its <a href="tutorial.html?robot=' + r.slug + '&amp;s=10">BOM section</a>.</li>'; }).join('');
    $('#cmp').html('<div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" id="only-diff"><label class="form-check-label small" for="only-diff">Show only rows that differ</label></div>' +
      '<div class="table-wrap"><table class="table table-sm align-middle cmp-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
      (notes ? '<ul class="small">' + notes + '</ul>' : '') +
      '<p class="small text-secondary">Highlighted rows differ between the selected robots. BOM estimates use the generated parts list with dated supplier prices where available; they exclude tax, tools and labour.</p>');
    $('#only-diff').on('change', function () { $('.cmp-table tbody tr').not('.cmp-group').not('.cmp-diff').toggle(!this.checked); });
  });
})();
