/* AgroRobot Academy — section outlines for tutorials that are not written yet.
   Built ONLY from the robot's catalogue data (js/data-robots.js) plus the template's required-content list.
   An outline is not a tutorial: it is labelled as such, carries no invented numbers, and links to the
   pilot's worked example of the same section. Written sections always take precedence. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var PILOT = 'soil-analysis-rover';

  function esc(s) { return AR.esc(s); }
  function list(arr) { return arr && arr.length ? arr.map(esc).join(', ') : '—'; }
  function table(head, rows) {
    return '<div class="table-wrap"><table><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  }
  function tbd(what) { return '<span class="text-secondary">TBD: ' + esc(what) + '</span>'; }

  var LEVEL_PREREQ = {
    beginner: ['Arduino basics: digital/analog I/O and serial', 'Safe use of a multimeter and soldering iron'],
    intermediate: ['Arduino PWM, interrupts and non-blocking code', 'Linux command line and Python basics', 'Reading datasheets; sizing fuses and wire'],
    advanced: ['Embedded C++ and Python at project level', 'Control theory basics (PID, kinematics)', 'ROS 2 or equivalent middleware where listed', 'Risk assessment of powered machinery']
  };

  /* Data-derived body for the sections where catalogue data says something real. */
  var BUILDERS = {
    '01': function (r) {
      var d = AR.departmentByKey(r.dept);
      return '<p>' + esc(r.summary) + '</p>' + table(['Item', 'From the catalogue'], [
        ['Department', esc(r.dept + ' — ' + (d ? d.title : ''))],
        ['Target crops', list(r.crops)],
        ['Environment', list(r.environment)],
        ['Difficulty / intended learner', esc(r.difficulty)],
        ['Controllers', list(r.controllers)],
        ['Validation status', esc(AR.validationLabel ? AR.validationLabel[r.validation] : r.validation) + ': not built or tested']
      ]);
    },
    '02': function (r) {
      var img = AR.imageFor && AR.imageFor('robot:' + r.slug);
      return img ? '<p>Reference photo from the catalogue. The written section must add sources and a design comparison.</p>' + AR.figureHtml(img, 'compact')
        : '<p class="text-secondary">No licensed reference photo is available for this robot yet.</p>';
    },
    '03': function (r) {
      var pre = LEVEL_PREREQ[r.difficulty] || [];
      return '<h3>Prerequisites for the ' + esc(r.difficulty) + ' level</h3><ul class="tight">' + pre.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
        '<h3>Tools this tutorial will use</h3><p>' + list((r.tools || []).map(function (t) { return AR.toolNames[t] || t; })) + '</p>';
    },
    '04': function (r) {
      var rows = [
        ['Footprint and mass', tbd('set from the use case')],
        ['Payload / speed / duty cycle', tbd('set from the use case')],
        ['Operating environment', list(r.environment)],
        ['Target budget', '$' + esc(r.targetCost) + ' (screening estimate, Band ' + esc(r.band) + ')']
      ];
      if (r.hazards.indexOf('moving') !== -1) rows.push(['Emergency stop', 'Required: hardware power cut, with a stop time to be specified and tested']);
      if (r.hazards.indexOf('rf') !== -1 || r.hazards.indexOf('flight') !== -1) rows.push(['Link loss', 'Required: defined failsafe on loss of radio link']);
      if (r.hazards.indexOf('water') !== -1) rows.push(['Ingress protection', 'Required: IP rating for the electronics enclosure']);
      return '<p>Requirements implied by the catalogue entry. Each one still needs a number and an acceptance test.</p>' + table(['Requirement', 'Status'], rows);
    },
    '06': function (r) {
      var c = r.controllers || [];
      return '<p>Controllers listed in the catalogue: <strong>' + list(c) + '</strong>.</p>' +
        (c.length > 1 ? '<p>The pilot uses the usual split: the microcontroller handles real-time I/O and safety interlocks, and the single-board computer handles logging, the operator interface and higher-level logic. ' +
          'The written section must confirm or change this split for this robot.</p>' : '') +
        (c.indexOf('ROS 2') !== -1 ? '<p>ROS 2 is listed, so section 17 (ROS 2 / Gazebo) applies to this robot.</p>' : '');
    },
    '10': function (r) {
      return table(['Item', 'Value'], [
        ['Target cost', '$' + esc(r.targetCost) + ' USD, a screening estimate, not a quotation'],
        ['Budget band', esc(r.band) + ': ' + esc(AR.budgetBands[r.band] || '')]
      ]) + '<p>No BOM yet. Build one in the <a href="bom-calculator.html">BOM calculator</a>. Every line needs a part number, a price with date and source, and an alternative.</p>';
    },
    '21': function (r) {
      return '<p>Hazards flagged in the catalogue for this robot. The written section must add a risk table with controls and residual risk.</p>' +
        table(['Hazard', 'Minimum controls'], r.hazards.map(function (h) { return ['<strong>' + esc(h) + '</strong>', esc(AR.hazards[h] || '')]; }));
    },
    '22': function (r) {
      return '<div class="code-box"><div class="code-head"><span><strong>manifest.yaml</strong> · skeleton</span></div><pre><code>' + esc(
        'schemaVersion: 1\nproject:\n  slug: ' + r.slug + '\n  title: ' + r.title + '\n  revision: ' + r.revision +
        '\n  validationStatus: ' + r.validation + '\n  targetBudget: { amount: ' + r.targetCost + ', currency: ' + r.currency + ' }' +
        '\n  controllers: [' + (r.controllers || []).join(', ') + ']\n  assets: []   # none published yet') + '</code></pre></div>';
    }
  };

  /** Returns HTML for a section that has no written content. */
  AR.outlineSectionHtml = function (robot, sec) {
    var isPilot = robot.slug === PILOT;
    var build = BUILDERS[sec.key];
    var h = '<div class="info"><p><strong>Outline only: this section is not written yet.</strong> ' +
      (build ? 'What appears below comes from this robot\'s catalogue entry. It is not a reviewed tutorial.' : 'No catalogue data applies to this section yet.') + '</p></div>';
    if (build) h += build(robot);
    h += '<h3>The written section must cover</h3><ul class="tight">' +
      sec.required.replace(/\.$/, '').split(/,\s*(?:and\s+)?|\s+and\s+/).map(function (x) { return '<li>' + esc(x.charAt(0).toUpperCase() + x.slice(1)) + '</li>'; }).join('') + '</ul>';
    var ex = !isPilot && AR.tutorials[PILOT] && AR.tutorials[PILOT].sections[sec.key];
    if (ex) h += '<p><a class="btn btn-soft btn-sm" href="tutorial.html?robot=' + PILOT + '&s=' + sec.key + '"><i class="bi bi-journal-text"></i> See the worked example in the pilot tutorial</a></p>';
    h += '<p class="small text-secondary">Content is added through the review workflow. Concept designs move to Prototype Verified only with build evidence and reviewer sign-off.</p>';
    return h;
  };
})();
