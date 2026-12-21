/* AgroRobot Academy — interactive widgets for the design engine (jQuery, delegated events).
   A widget is any element with data-drive-calc; its inputs are named after driveCheck() fields. */
(function ($) {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var esc = function (s) { return AR.esc(s); };
  var sig = function (x, n) { return AR.design.sig(x, n || 3); };

  var FIELDS = [
    ['massKg', 'Mass', 'kg', '0.1'], ['slopeDeg', 'Slope', '°', '1'], ['crr', 'Rolling resistance C<sub>rr</sub>', '–', '0.01'],
    ['muT', 'Lateral friction μ<sub>t</sub>', '–', '0.05'], ['wheelR', 'Wheel radius', 'm', '0.001'], ['track', 'Track T', 'm', '0.01'],
    ['base', 'Wheelbase L', 'm', '0.01'], ['speed', 'Target speed', 'm/s', '0.05'], ['otherA', 'Other loads', 'A', '0.1'],
    ['fuseA', 'Main fuse', 'A', '1'], ['bmsA', 'Battery BMS continuous', 'A', '1'], ['drawbarN', 'Tool drawbar force', 'N', '1', 0]
  ];

  /** Results table for a driveCheck() result (also used for static rendering). */
  AR.design.driveResultHtml = function (r) {
    var rows = r.checks.map(function (c) {
      return '<tr><td>' + esc(c.label) + '</td><td class="r">' + sig(c.value) + ' ' + c.unit + '</td><td class="r">' + (c.ge ? '≥ ' : '≤ ') + sig(c.limit) + ' ' + c.unit + '</td>' +
        '<td>' + (c.ok ? '<span class="pill concept" style="background:#e7f6ec;color:#166534">Pass</span>' : '<span class="pill" style="background:#fdecec;color:#b42318">Fail</span>') + '</td></tr>';
    }).join('');
    return '<div class="table-wrap"><table><tr><th>Check</th><th class="r">Value</th><th class="r">Limit</th><th>Result</th></tr>' + rows + '</table></div>' +
      '<p class="small text-secondary mb-0">Motor: ' + esc(r.motor.name) + ' (<a href="' + esc(r.motor.url) + '" target="_blank" rel="noopener">' + esc(r.motor.pn) + '</a>, ' +
      r.motor.rpm + ' rpm no-load, ' + r.motor.stallKgcm + ' kg·cm stall). Current per motor ≈ ' + sig(r.iCont) + ' A continuous, ' + sig(r.iPeak) + ' A peak. ' +
      'Speed needs ' + sig(r.rpmNeed) + ' rpm at the wheel ≈ ' + Math.round(r.pwmPct) + ' % PWM. Engine v' + esc(r.version) + '.</p>';
  };

  AR.design.driveFormHtml = function (defaults) {
    var motors = AR.partKeys.filter(function (k) { return AR.parts[k].cat === 'motor'; });
    return '<form class="panel" data-drive-calc onsubmit="return false" novalidate><div class="row g-2">' +
      FIELDS.map(function (f) {
        return '<div class="col-6 col-md-3"><label class="form-label small mb-1">' + f[1] + ' <span class="text-secondary">(' + f[2] + ')</span></label>' +
          '<input class="form-control form-control-sm" type="number" step="' + f[3] + '" name="' + f[0] + '" value="' + esc(defaults[f[0]] != null ? defaults[f[0]] : (f[4] != null ? f[4] : '')) + '"></div>';
      }).join('') +
      '<div class="col-12 col-md-6"><label class="form-label small mb-1">Motor (12 V: Pololu 37D or goBILDA 5203)</label><select class="form-select form-select-sm" name="motor">' +
      motors.map(function (k) { return '<option value="' + k + '"' + (k === defaults.motor ? ' selected' : '') + '>' + esc(AR.parts[k].name) + '</option>'; }).join('') +
      '</select></div></div><div class="mt-3" data-drive-out></div>' +
      '<div class="d-flex gap-2 mt-2"><button type="button" class="btn btn-sm btn-light" data-drive-reset>Reset to design values</button>' +
      '<button type="button" class="btn btn-sm btn-light" data-drive-pick>Pick the lowest ratio that passes</button></div>' +
      '<script type="application/json" data-drive-defaults>' + JSON.stringify(defaults).replace(/</g, '\\u003c') + '</script></form>';
  };

  function run($f) {
    var input = {};
    $f.find(':input[name]').each(function () { input[this.name] = this.value; });
    var $out = $f.find('[data-drive-out]');
    try { $out.html(AR.design.driveResultHtml(AR.design.driveCheck(input))); }
    catch (e) { $out.html('<div class="warning"><p class="mb-0">' + esc(e.message) + '</p></div>'); }
  }
  AR.design.initWidgets = function (root) { $(root || document).find('[data-drive-calc]').each(function () { run($(this)); }); };

  $(document).on('input change', '[data-drive-calc] :input', function () { run($(this).closest('[data-drive-calc]')); });
  $(document).on('click', '[data-drive-reset]', function () {
    var $f = $(this).closest('[data-drive-calc]'), d = JSON.parse($f.find('[data-drive-defaults]').text());
    $f.find(':input[name]').each(function () { if (d[this.name] != null) this.value = d[this.name]; });
    run($f);
  });
  $(document).on('click', '[data-drive-pick]', function () {
    var $f = $(this).closest('[data-drive-calc]'), input = {};
    $f.find(':input[name]').each(function () { input[this.name] = this.value; });
    try {
      var p = AR.design.pickMotor(input, '37D') || AR.design.pickMotor(input, '5203');
      if (p) $f.find('[name=motor]').val(p.key); else AR.toast && AR.toast('No listed 37D or 5203 gear ratio passes. Reduce mass, slope or speed.');
    } catch (e) { /* invalid inputs are shown by run() */ }
    run($f);
  });
})(window.jQuery);
