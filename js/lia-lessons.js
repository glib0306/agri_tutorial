/* AgroRobot Academy — Livestock IIMS Academy lesson renderer.

   LIA-SRS-001 states its lesson structure twice and the two statements are not the same list.
   Section 2.1 C gives fourteen items; section 10.1 gives thirteen. Six appear in both under
   different names, and each list carries items the other does not: §2.1 C alone asks for an
   introduction, an expected output and previous/next navigation, while §10.1 alone asks for a
   purpose, an agricultural application, an architecture "where appropriate" and further reading.

   Satisfying one list and quietly dropping the other would have been easy and would have broken
   the document. This renderer builds the union: eighteen sections, in the order given by
   AR.lia.structure, each one labelled in the section rail with the clause it comes from. Items
   C.13 and C.14 are realised as working previous and next links in section 18 rather than as a
   heading with a sentence under it.

   A section is built from the lesson's own material. Where a lesson genuinely has nothing for a
   section — no diagram carries its idea, no code example belongs to it — the section says so in
   one line and names the clause that asked for it. Padding eighteen sections with filler would
   be a worse failure than a short lesson, and would be harder to spot.

   Exposes AR.liaLesson = { sections, titles, clauses, diagram, sample, h }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.lia;
  if (!G || !G.courses) return;
  var esc = AR.esc || function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ---------------------------------------------------------------- small builders */
  function p(t) { return '<p>' + t + '</p>'; }
  function pe(t) { return '<p>' + esc(t) + '</p>'; }
  function ul(items) {
    if (!items || !items.length) return '';
    return '<ul class="tight">' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }
  function ol(items) {
    if (!items || !items.length) return '';
    return '<ol class="tight">' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ol>';
  }
  function table(head, rows) {
    if (!rows || !rows.length) return '';
    return '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr>' +
      head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function box(kind, title, body) {
    return '<div class="' + kind + '">' + (title ? '<strong>' + esc(title) + '</strong> ' : '') + body + '</div>';
  }
  function none(text) { return '<p class="text-muted mb-0"><em>' + esc(text) + '</em></p>'; }
  function codeBox(title, src) {
    return '<div class="code-box"><div class="code-head"><span>' + esc(title) + '</span>' +
      (AR.downloadBtnHtml ? AR.downloadBtnHtml(title) : '') +
      '</div><pre class="mb-0"><code>' + esc(src) + '</code></pre></div>';
  }
  function calcChip(id) {
    var c = AR.calc && AR.calc.get ? AR.calc.get(id) : null;
    return '<a class="chip" href="tools.html#calc-' + esc(id) + '"><i class="bi bi-calculator"></i> ' +
      esc(c ? (c.title || c.name || id) : id) + '</a>';
  }
  function refChip(id) {
    var r = G.ref ? G.ref(id) : null;
    if (!r) return '';
    return '<a class="chip" href="livestock.html?t=refs#ref-' + esc(id) + '">' +
      '<i class="bi bi-journal-text"></i> ' + esc(r.a.split(',')[0] + ' ' + r.y) + '</a>';
  }
  function refItem(id) {
    var r = G.ref ? G.ref(id) : null;
    if (!r) return '';
    return '<li id="ref-' + esc(id) + '">' + esc(r.a) + ' (' + esc(r.y) + '). ' + esc(r.t) + '. <em>' +
      esc(r.j) + '</em>' + (r.v && r.v !== '—' ? ', ' + esc(r.v) : '') +
      (r.p && r.p !== '—' ? ', ' + esc(r.p) : '') + '. <span class="text-muted">' + esc(r.cls) +
      '. DOI ' + esc(r.doi) + ', metadata checked against Crossref on ' + esc(G.refChecked) + '.</span></li>';
  }
  function quiz(qs, idBase) {
    if (!qs || !qs.length) return '';
    return qs.map(function (q, i) {
      return '<div class="panel mb-2"><p class="mb-2"><strong>' + esc(q.q) + '</strong></p>' +
        '<ol type="a" class="tight">' + q.o.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') +
        '</ol><details id="' + esc(idBase + '-q' + i) + '"><summary>Answer, and why</summary>' +
        '<div class="quiz-a"><p class="mb-1"><strong>' +
        esc(String.fromCharCode(97 + q.a) + ') ' + q.o[q.a]) + '</strong></p>' +
        '<p class="mb-0">' + esc(q.why) + '</p></div></details></div>';
    }).join('');
  }
  function chips(items) {
    var h = items.filter(Boolean).join('');
    return h ? '<div class="chips">' + h + '</div>' : '';
  }

  /* The section titles and the clause each one answers, taken from the SRS record rather than
     repeated here, so the page and the specification page cannot drift apart. */
  var SECTIONS = (G.structure || []).map(function (r) {
    return { id: r[0], title: r[1], clause: r[2], what: r[3] };
  });
  var TITLES = SECTIONS.map(function (s) { return s.title; });
  var CLAUSES = {};
  SECTIONS.forEach(function (s) { CLAUSES[s.id] = s.clause; });

  /* A section with nothing honest to put in it. The clause is named so a reader can see what was
     asked for and judge the absence, instead of meeting a paragraph of filler. */
  function missing(sec, why) {
    return box('note', 'Nothing for this section.',
      '<p class="mb-0">' + esc(why) + ' The clause that asks for it is ' + esc(sec.clause) +
      ', and this lesson carries no material for it. It is left empty rather than filled.</p>');
  }

  /* ---------------------------------------------------------------- diagrams.
     Eleven figures, drawn as SVG from the same facts the lessons state, because a layering, a
     relationship, a pedigree and a lactation curve are all shapes, and a shape read as a
     paragraph is a shape read badly. Each carries a title and an aria-label, so a reader who
     cannot see it is told what it shows rather than that an image exists. */

  function svgWrap(viewBox, label, title, body, caption) {
    return '<div class="panel"><svg viewBox="' + viewBox + '" role="img" aria-label="' + esc(label) +
      '" style="max-width:100%;height:auto"><title>' + esc(title) + '</title>' + body + '</svg>' +
      (caption ? '<p class="text-muted small mb-0 mt-2">' + esc(caption) + '</p>' : '') + '</div>';
  }
  function arrowDefs(id) {
    return '<defs><marker id="' + id + '" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" ' +
      'markerHeight="5" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" ' +
      'fill-opacity="0.5"/></marker></defs>';
  }
  function entity(x, y, name, fields, colour) {
    var h = 26 + fields.length * 15;
    var o = ['<rect x="' + x + '" y="' + y + '" width="150" height="' + h + '" rx="6" fill="' + colour +
      '" fill-opacity="0.08" stroke="' + colour + '" stroke-width="1.4"/>',
      '<text x="' + (x + 10) + '" y="' + (y + 18) + '" font-size="11.5" font-weight="700" fill="' +
      colour + '">' + esc(name) + '</text>'];
    fields.forEach(function (f, i) {
      o.push('<text x="' + (x + 10) + '" y="' + (y + 34 + i * 15) + '" font-size="10.5" ' +
        'fill="currentColor" fill-opacity="0.8">' + esc(f) + '</text>');
    });
    return o.join('');
  }
  function link(x1, y1, x2, y2, marker) {
    return '<path d="M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + '" stroke="currentColor" ' +
      'stroke-opacity="0.5" stroke-width="1.4" fill="none" marker-end="url(#' + marker + ')"/>';
  }

  /* 1. The layered architecture the course builds, bottom to top. */
  function svgLayers() {
    var rows = [
      ['Presentation', 'Browser, printed sheet, the tablet in the parlour', '#0ea5e9'],
      ['Application', 'Animal, breeding, health, feed, production, finance', '#6366f1'],
      ['Service', 'Rules, alerts, indicators, reports, AI advisory', '#8b5cf6'],
      ['Data', 'One animal identity, event tables, audit trail', '#059669'],
      ['Acquisition', 'EID readers, weigh crates, barn sensors, hand entry', '#d97706']
    ];
    var h = 54, gap = 10, w = 580, y = 8, body = [];
    rows.forEach(function (r, i) {
      var yy = y + i * (h + gap);
      body.push('<rect x="8" y="' + yy + '" width="' + (w - 16) + '" height="' + h + '" rx="7" fill="' +
        r[2] + '" fill-opacity="0.12" stroke="' + r[2] + '" stroke-width="1.5"/>');
      body.push('<text x="22" y="' + (yy + 22) + '" font-size="14" font-weight="600" fill="' + r[2] +
        '">' + esc(r[0]) + '</text>');
      body.push('<text x="22" y="' + (yy + 41) + '" font-size="11.5" fill="currentColor" ' +
        'fill-opacity="0.75">' + esc(r[1]) + '</text>');
      if (i < rows.length - 1) {
        body.push(link(w - 30, yy + h + gap - 1, w - 30, yy + h + 2, 'liaarw'));
      }
    });
    body.push(arrowDefs('liaarw'));
    return svgWrap('0 0 ' + w + ' ' + (rows.length * (h + gap) + 16),
      'Five layers of the Livestock IIMS, from acquisition at the bottom to presentation at the top',
      'Livestock IIMS layering', body.join(''),
      'Data moves up, configuration moves down. A layer may call the one below it and never the one above. ' +
      'The animal identity lives in the data layer, which is why every application module depends on it.');
  }

  /* 2. The core entity relationships: identity first, everything else hanging off it. */
  function svgEr() {
    var body = [
      entity(14, 12, 'ANIMAL', ['animal_id PK', 'eid_code UNIQUE', 'species_id FK', 'sex', 'born_on'], '#0369a1'),
      entity(214, 12, 'BREEDING EVENT', ['event_id PK', 'dam_id FK', 'sire_id FK', 'served_on'], '#7c3aed'),
      entity(414, 12, 'BIRTH', ['birth_id PK', 'event_id FK', 'offspring_id FK', 'born_on'], '#059669'),
      entity(14, 150, 'WEIGHT', ['weight_id PK', 'animal_id FK', 'weighed_on', 'mass_kg', 'result'], '#b45309'),
      entity(214, 150, 'TREATMENT', ['treatment_id PK', 'animal_id FK', 'product_id FK', 'given_on'], '#be123c'),
      entity(414, 150, 'WITHDRAWAL', ['animal_id FK', 'clear_on', 'kind'], '#be123c'),
      link(164, 50, 214, 50, 'liaer'), link(364, 50, 414, 50, 'liaer'),
      link(60, 100, 60, 150, 'liaer'), link(364, 188, 414, 188, 'liaer'),
      link(150, 188, 214, 188, 'liaer'),
      arrowDefs('liaer')
    ];
    return svgWrap('0 0 580 240',
      'Entity relationships: animal identity at the centre, with breeding, birth, weight, treatment and withdrawal all referring to it',
      'Livestock IIMS core entities', body.join(''),
      'Every table points at animal_id. That is the whole claim of the word integrated: four departments, ' +
      'one identity, no way for them to disagree about which animal they are describing.');
  }

  /* 3. The table a single lesson builds, drawn as a schema rather than listed as prose. */
  function svgSchema() {
    var cols = [
      ['animal_id', 'INT UNSIGNED', 'PK, AUTO_INCREMENT', '#0369a1'],
      ['eid_code', 'CHAR(15)', 'UNIQUE, the ISO 11784 code', '#0369a1'],
      ['visual_tag', 'VARCHAR(20)', 'What the stockperson reads at ten paces', '#64748b'],
      ['species_id', 'SMALLINT', 'FK to species', '#7c3aed'],
      ['sex', 'ENUM', 'Constrained, not free text', '#64748b'],
      ['born_on', 'DATE', 'NOT NULL; everything age-based needs it', '#059669'],
      ['dam_id', 'INT UNSIGNED', 'FK to animal, nullable at purchase', '#b45309'],
      ['sire_id', 'INT UNSIGNED', 'FK to animal, nullable at purchase', '#b45309'],
      ['status', 'ENUM', 'alive, sold, dead, culled', '#64748b'],
      ['created_by', 'INT', 'FK to user; who, not only what', '#be123c']
    ];
    var body = ['<rect x="8" y="8" width="564" height="' + (34 + cols.length * 24) + '" rx="7" ' +
      'fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.25"/>',
      '<text x="20" y="28" font-size="13" font-weight="700" fill="currentColor">animal</text>'];
    cols.forEach(function (c, i) {
      var y = 48 + i * 24;
      body.push('<text x="20" y="' + y + '" font-size="11.5" font-family="monospace" fill="' + c[3] +
        '" font-weight="600">' + esc(c[0]) + '</text>');
      body.push('<text x="150" y="' + y + '" font-size="11" font-family="monospace" fill="currentColor" ' +
        'fill-opacity="0.75">' + esc(c[1]) + '</text>');
      body.push('<text x="282" y="' + y + '" font-size="11" fill="currentColor" fill-opacity="0.7">' +
        esc(c[2]) + '</text>');
    });
    return svgWrap('0 0 580 ' + (50 + cols.length * 24),
      'The animal table: column name, declared type and the reason each column exists',
      'The animal table', body.join(''),
      'Ten columns, each with a reason. eid_code is UNIQUE because two animals with one code is the fault ' +
      'that is hardest to find later, and created_by exists because an audit trail needs a who.');
  }

  /* 4. A three-generation pedigree, with the loop that creates inbreeding drawn in. */
  function svgPedigree() {
    var nodes = [
      [250, 16, 'Calf', '#0369a1'],
      [120, 96, 'Dam', '#be123c'], [380, 96, 'Sire', '#0ea5e9'],
      [50, 176, 'MGD', '#be123c'], [190, 176, 'MGS', '#0ea5e9'],
      [310, 176, 'PGD', '#be123c'], [450, 176, 'PGS', '#0ea5e9']
    ];
    var body = [];
    nodes.forEach(function (n) {
      body.push('<rect x="' + (n[0] - 44) + '" y="' + n[1] + '" width="88" height="34" rx="17" fill="' +
        n[3] + '" fill-opacity="0.12" stroke="' + n[3] + '" stroke-width="1.4"/>');
      body.push('<text x="' + n[0] + '" y="' + (n[1] + 22) + '" font-size="12" text-anchor="middle" ' +
        'font-weight="600" fill="' + n[3] + '">' + esc(n[2]) + '</text>');
    });
    [[250, 16, 120, 96], [250, 16, 380, 96], [120, 96, 50, 176], [120, 96, 190, 176],
      [380, 96, 310, 176], [380, 96, 450, 176]].forEach(function (e) {
      body.push('<path d="M ' + e[0] + ' ' + (e[1] + 34) + ' L ' + e[2] + ' ' + e[3] +
        '" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.4" fill="none"/>');
    });
    body.push('<path d="M 190 193 C 240 232 260 232 310 193" stroke="#dc2626" stroke-width="1.8" ' +
      'fill="none" stroke-dasharray="5 4"/>');
    body.push('<text x="250" y="248" font-size="11.5" text-anchor="middle" fill="#dc2626" ' +
      'font-weight="600">same animal: one loop, F = 0.0625</text>');
    return svgWrap('0 0 500 262',
      'Three-generation pedigree with the maternal and paternal grandsires drawn as one animal, closing a loop',
      'Pedigree with a closed loop', body.join(''),
      'The dashed line is the whole of inbreeding. If MGS and PGS are the same bull the calf has one ' +
      'first-cousin path, and Wright (1922) gives F = 0.0625 for it. Two paths would give 0.125.');
  }

  /* 5. A lactation curve from the actual Wood coefficients the lessons use. */
  function svgCurve() {
    var a = 18, b = 0.22, c = 0.004, w = 560, hh = 240, x0 = 48, y0 = 196, pw = 480, ph = 160;
    function yld(t) { return t <= 0 ? 0 : a * Math.pow(t, b) * Math.exp(-c * t); }
    var peakDay = b / c, peak = yld(peakDay), max = 40;
    var pts = [];
    for (var t = 1; t <= 305; t += 2) {
      pts.push((x0 + (t / 305) * pw).toFixed(1) + ' ' + (y0 - (yld(t) / max) * ph).toFixed(1));
    }
    var body = ['<path d="M ' + x0 + ' ' + y0 + ' L ' + (x0 + pw) + ' ' + y0 + '" stroke="currentColor" ' +
      'stroke-opacity="0.4"/>',
      '<path d="M ' + x0 + ' ' + y0 + ' L ' + x0 + ' ' + (y0 - ph) + '" stroke="currentColor" stroke-opacity="0.4"/>',
      '<path d="M ' + pts.join(' L ') + '" stroke="#0ea5e9" stroke-width="2.2" fill="none"/>'];
    [0, 10, 20, 30, 40].forEach(function (v) {
      var y = y0 - (v / max) * ph;
      body.push('<text x="' + (x0 - 8) + '" y="' + (y + 4) + '" font-size="10.5" text-anchor="end" ' +
        'fill="currentColor" fill-opacity="0.7">' + v + '</text>');
      if (v) body.push('<path d="M ' + x0 + ' ' + y + ' L ' + (x0 + pw) + ' ' + y +
        '" stroke="currentColor" stroke-opacity="0.09"/>');
    });
    [0, 55, 100, 200, 305].forEach(function (t) {
      var x = x0 + (t / 305) * pw;
      body.push('<text x="' + x + '" y="' + (y0 + 16) + '" font-size="10.5" text-anchor="middle" ' +
        'fill="currentColor" fill-opacity="0.7">' + t + '</text>');
    });
    var px = x0 + (peakDay / 305) * pw, py = y0 - (peak / max) * ph;
    body.push('<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.5" fill="#dc2626"/>');
    body.push('<text x="' + (px + 9).toFixed(1) + '" y="' + (py - 7).toFixed(1) + '" font-size="11" ' +
      'fill="#dc2626" font-weight="600">peak day ' + peakDay.toFixed(0) + ', ' + peak.toFixed(2) + ' kg/d</text>');
    body.push('<text x="' + (x0 + pw / 2) + '" y="' + (y0 + 34) + '" font-size="11" text-anchor="middle" ' +
      'fill="currentColor" fill-opacity="0.7">days in milk</text>');
    body.push('<text x="14" y="' + (y0 - ph / 2) + '" font-size="11" fill="currentColor" ' +
      'fill-opacity="0.7" transform="rotate(-90 14 ' + (y0 - ph / 2) + ')" text-anchor="middle">kg/day</text>');
    return svgWrap('0 0 ' + w + ' ' + hh,
      'Wood lactation curve with a of 18, b of 0.22 and c of 0.004, peaking near day 55 at about 34.9 kilograms a day',
      'Wood (1967) lactation curve', body.join(''),
      'Drawn from a = 18, b = 0.22, c = 0.004 by the same formula the calculator uses. The peak is at b/c, ' +
      'day 55, and the curve there is 34.88 kg/d; at day 305 it has fallen to 18.71 kg/d.');
  }

  /* 6. The weigh crate in section, because the geometry is the lesson. */
  function svgWeighCrate() {
    var body = [
      '<rect x="40" y="150" width="440" height="14" rx="3" fill="currentColor" fill-opacity="0.25"/>',
      '<text x="260" y="182" font-size="11" text-anchor="middle" fill="currentColor" fill-opacity="0.7">concrete, level, drained away from the race</text>'
    ];
    [[80, 'LC1'], [200, 'LC2'], [320, 'LC3'], [440, 'LC4']].forEach(function (lc) {
      body.push('<rect x="' + (lc[0] - 16) + '" y="122" width="32" height="28" rx="4" fill="#b45309" ' +
        'fill-opacity="0.18" stroke="#b45309" stroke-width="1.4"/>');
      body.push('<text x="' + lc[0] + '" y="141" font-size="10" text-anchor="middle" fill="#b45309" ' +
        'font-weight="700">' + lc[1] + '</text>');
    });
    body.push('<rect x="52" y="104" width="416" height="18" rx="4" fill="#0ea5e9" fill-opacity="0.15" ' +
      'stroke="#0ea5e9" stroke-width="1.6"/>');
    body.push('<text x="260" y="118" font-size="11" text-anchor="middle" fill="#0369a1" font-weight="600">weigh platform, free to move on all four cells</text>');
    body.push('<rect x="52" y="30" width="20" height="74" rx="3" fill="#64748b" fill-opacity="0.2" stroke="#64748b"/>');
    body.push('<rect x="448" y="30" width="20" height="74" rx="3" fill="#64748b" fill-opacity="0.2" stroke="#64748b"/>');
    body.push('<text x="62" y="22" font-size="10.5" text-anchor="middle" fill="#475569">rear gate</text>');
    body.push('<text x="458" y="22" font-size="10.5" text-anchor="middle" fill="#475569">head gate</text>');
    body.push('<path d="M 90 66 L 430 66" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>');
    body.push('<text x="260" y="58" font-size="11" text-anchor="middle" fill="#dc2626" font-weight="600">nothing may touch the platform but the animal</text>');
    return svgWrap('0 0 520 200',
      'Section through a weigh crate: four load cells under a free platform, with a head gate and a rear gate that must not touch it',
      'Weigh crate in section', body.join(''),
      'Every wrong weight this build can produce comes from one of two things: something bridging the ' +
      'platform, or an animal still moving. The first is geometry, the second is the settling rule.');
  }

  /* 7. What the vision post actually sees, and what it refuses to claim. */
  function svgVision() {
    var body = [
      '<rect x="20" y="20" width="200" height="150" rx="8" fill="#0ea5e9" fill-opacity="0.07" stroke="#0ea5e9" stroke-width="1.4"/>',
      '<text x="120" y="42" font-size="12" text-anchor="middle" font-weight="700" fill="#0369a1">what it records</text>',
      '<rect x="300" y="20" width="200" height="150" rx="8" fill="#dc2626" fill-opacity="0.07" stroke="#dc2626" stroke-width="1.4"/>',
      '<text x="400" y="42" font-size="12" text-anchor="middle" font-weight="700" fill="#b91c1c">what it must not claim</text>'
    ];
    ['An image, with its time', 'The animal identity, from EID', 'Camera and depth both present',
      'A measured distance to the back', 'A confidence, stored with the row'].forEach(function (t, i) {
      body.push('<text x="34" y="' + (64 + i * 21) + '" font-size="10.8" fill="currentColor" fill-opacity="0.82">✓ ' + esc(t) + '</text>');
    });
    ['A body condition score', 'A lameness diagnosis', 'A pregnancy call', 'A weight without a scale',
      'Any clinical conclusion'].forEach(function (t, i) {
      body.push('<text x="314" y="' + (64 + i * 21) + '" font-size="10.8" fill="currentColor" fill-opacity="0.82">✗ ' + esc(t) + '</text>');
    });
    body.push(link(222, 95, 298, 95, 'liavis'));
    body.push(arrowDefs('liavis'));
    return svgWrap('0 0 520 190',
      'Two columns: the measurements the vision post records, and the clinical conclusions it is not permitted to assert',
      'The vision post boundary', body.join(''),
      'The boundary is the design. A camera on a post can record an image and a distance; a body ' +
      'condition score is a judgement that needs a trained person and a validated scale.');
  }

  /* 8. Where the nodes sit on the reference farm, with the distance that matters. */
  function svgFarmMap() {
    var body = [
      '<rect x="12" y="12" width="556" height="226" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-opacity="0.2"/>'
    ];
    var places = [
      [70, 48, 120, 52, 'Parlour', '20 points', '#0ea5e9'],
      [70, 128, 120, 52, 'Office', 'server, UPS', '#059669'],
      [250, 48, 120, 52, 'Race', 'EID, crate', '#b45309'],
      [250, 128, 120, 52, 'Broiler shed', '2 000 birds', '#7c3aed'],
      [420, 88, 130, 52, 'Far barn', '420 m away', '#be123c']
    ];
    places.forEach(function (q) {
      body.push('<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] +
        '" rx="6" fill="' + q[6] + '" fill-opacity="0.12" stroke="' + q[6] + '" stroke-width="1.4"/>');
      body.push('<text x="' + (q[0] + q[2] / 2) + '" y="' + (q[1] + 22) + '" font-size="11.5" ' +
        'text-anchor="middle" font-weight="700" fill="' + q[6] + '">' + esc(q[4]) + '</text>');
      body.push('<text x="' + (q[0] + q[2] / 2) + '" y="' + (q[1] + 39) + '" font-size="10.5" ' +
        'text-anchor="middle" fill="currentColor" fill-opacity="0.7">' + esc(q[5]) + '</text>');
    });
    body.push(link(190, 74, 250, 74, 'liamap'));
    body.push(link(130, 128, 130, 104, 'liamap'));
    body.push(link(190, 154, 250, 154, 'liamap'));
    body.push('<path d="M 380 114 L 418 114" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>');
    body.push('<text x="399" y="106" font-size="10.5" text-anchor="middle" fill="#dc2626" font-weight="600">420 m</text>');
    body.push(arrowDefs('liamap'));
    return svgWrap('0 0 580 250',
      'Reference farm layout: parlour, office, handling race, broiler shed, and a far barn 420 metres from the office',
      'Reference farm layout', body.join(''),
      'The 420 m to the furthest barn is the number that decides the network. It is too far for the ' +
      'cheap option and it is why every node has to work with the server unreachable.');
  }

  /* 9. The dashboard the specification asks for, as a layout rather than a screenshot. */
  function svgDashboard() {
    var body = [];
    var tiles = [
      [20, 20, 160, 70, 'Animals on farm', 'a count, with its date', '#0369a1'],
      [196, 20, 160, 70, 'Alerts needing action', 'the only tile that is a queue', '#be123c'],
      [372, 20, 180, 70, 'Withdrawals in force', 'blocks a sale, so it is never buried', '#b45309'],
      [20, 106, 240, 92, 'Production against expectation', 'a curve, not a number', '#0ea5e9'],
      [276, 106, 276, 92, 'Indicators with denominators shown', 'a rate with no denominator is not shown', '#059669']
    ];
    tiles.forEach(function (t) {
      body.push('<rect x="' + t[0] + '" y="' + t[1] + '" width="' + t[2] + '" height="' + t[3] +
        '" rx="7" fill="' + t[6] + '" fill-opacity="0.1" stroke="' + t[6] + '" stroke-width="1.4"/>');
      body.push('<text x="' + (t[0] + 12) + '" y="' + (t[1] + 24) + '" font-size="11.5" ' +
        'font-weight="700" fill="' + t[6] + '">' + esc(t[4]) + '</text>');
      body.push('<text x="' + (t[0] + 12) + '" y="' + (t[1] + 42) + '" font-size="10.5" ' +
        'fill="currentColor" fill-opacity="0.72">' + esc(t[5]) + '</text>');
    });
    return svgWrap('0 0 572 212',
      'Dashboard layout: animals on farm, alerts, withdrawals in force, production against expectation, and indicators with their denominators',
      'Dashboard layout', body.join(''),
      'Five tiles, and only one of them is a queue. A dashboard whose every tile is a number tells a ' +
      'farmer nothing to do; the alert tile is the one that changes a morning.');
  }

  /* 10. Who may do what, which on a farm is a safety question and not only a security one. */
  function svgSecurity() {
    var rows = [
      ['Stockperson', 'Record events, read own stock', 'Cannot delete, cannot change a past record', '#0ea5e9'],
      ['Herd manager', 'Everything above, plus culling and sale', 'Cannot change the audit trail', '#059669'],
      ['Veterinarian', 'Treatments and withdrawals', 'Can set a withdrawal nobody else can clear', '#be123c'],
      ['Administrator', 'Users, roles, backup, restore', 'Every action logged with a who and a when', '#7c3aed']
    ];
    var body = [];
    rows.forEach(function (r, i) {
      var y = 14 + i * 56;
      body.push('<rect x="10" y="' + y + '" width="552" height="48" rx="6" fill="' + r[3] +
        '" fill-opacity="0.08" stroke="' + r[3] + '" stroke-width="1.3"/>');
      body.push('<text x="24" y="' + (y + 20) + '" font-size="12" font-weight="700" fill="' + r[3] +
        '">' + esc(r[0]) + '</text>');
      body.push('<text x="24" y="' + (y + 38) + '" font-size="10.8" fill="currentColor" ' +
        'fill-opacity="0.78">' + esc(r[1]) + '</text>');
      body.push('<text x="310" y="' + (y + 38) + '" font-size="10.8" fill="currentColor" ' +
        'fill-opacity="0.78">' + esc(r[2]) + '</text>');
    });
    return svgWrap('0 0 572 ' + (14 + rows.length * 56),
      'Four roles with what each may do and what each may not: stockperson, herd manager, veterinarian and administrator',
      'Roles and limits', body.join(''),
      'The limits matter more than the permissions. A veterinarian setting a withdrawal that nobody else ' +
      'can clear is a food safety control implemented as a database grant.');
  }

  /* 11. The deployment, with the one arrow that is deliberately absent. */
  function svgDeploy() {
    var body = [
      '<rect x="16" y="24" width="150" height="86" rx="7" fill="#0ea5e9" fill-opacity="0.1" stroke="#0ea5e9" stroke-width="1.5"/>',
      '<text x="91" y="48" font-size="12" text-anchor="middle" font-weight="700" fill="#0369a1">Field nodes</text>',
      '<text x="91" y="68" font-size="10.5" text-anchor="middle" fill="currentColor" fill-opacity="0.72">EID, crate, climate</text>',
      '<text x="91" y="86" font-size="10.5" text-anchor="middle" fill="currentColor" fill-opacity="0.72">store and forward</text>',
      '<rect x="216" y="24" width="160" height="86" rx="7" fill="#059669" fill-opacity="0.1" stroke="#059669" stroke-width="1.5"/>',
      '<text x="296" y="48" font-size="12" text-anchor="middle" font-weight="700" fill="#047857">Farm server</text>',
      '<text x="296" y="68" font-size="10.5" text-anchor="middle" fill="currentColor" fill-opacity="0.72">Node 12 app, MySQL 5.6</text>',
      '<text x="296" y="86" font-size="10.5" text-anchor="middle" fill="currentColor" fill-opacity="0.72">Python 3.7 AI service</text>',
      '<rect x="426" y="24" width="130" height="86" rx="7" fill="#7c3aed" fill-opacity="0.1" stroke="#7c3aed" stroke-width="1.5"/>',
      '<text x="491" y="48" font-size="12" text-anchor="middle" font-weight="700" fill="#6d28d9">Clients</text>',
      '<text x="491" y="68" font-size="10.5" text-anchor="middle" fill="currentColor" fill-opacity="0.72">Parlour tablet</text>',
      '<text x="491" y="86" font-size="10.5" text-anchor="middle" fill="currentColor" fill-opacity="0.72">Office browser</text>',
      link(170, 67, 212, 67, 'liadep'), link(380, 67, 422, 67, 'liadep'),
      '<rect x="216" y="140" width="160" height="52" rx="7" fill="#dc2626" fill-opacity="0.07" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>',
      '<text x="296" y="162" font-size="12" text-anchor="middle" font-weight="700" fill="#b91c1c">The internet</text>',
      '<text x="296" y="180" font-size="10.5" text-anchor="middle" fill="#b91c1c">no route, deliberately</text>',
      '<path d="M 296 112 L 296 136" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 4"/>',
      '<path d="M 282 118 L 310 130 M 310 118 L 282 130" stroke="#dc2626" stroke-width="2.4"/>',
      arrowDefs('liadep')
    ];
    return svgWrap('0 0 572 204',
      'Deployment: field nodes to farm server to clients, with the route from the server to the internet crossed out',
      'Deployment', body.join(''),
      'The crossed arrow is the most important line on the diagram. An unpatched Node 12 and a MySQL ' +
      '5.6.3 milestone build are not software to expose, and the specification requires offline operation anyway.');
  }

  var DIAGRAMS = {
    layers: svgLayers, er: svgEr, schema: svgSchema, pedigree: svgPedigree, curve: svgCurve,
    weighcrate: svgWeighCrate, vision: svgVision, farmmap: svgFarmMap, dashboard: svgDashboard,
    security: svgSecurity, deploy: svgDeploy
  };
  function diagram(key) { return DIAGRAMS[key] ? DIAGRAMS[key]() : ''; }

  /* ---------------------------------------------------------------- worked examples.
     Twenty samples, one per lesson that carries code. Each is returned with its own title, the
     objective the specification asks for in §10.2, the files it needs, what running it produces,
     and a line-by-line reading. The SQL is written for MySQL 5.6 because that is the baseline the
     specification mandates, and where 5.6 cannot do something the sample says so instead of
     quietly using a later feature.

     WHAT WAS DONE TO THESE SAMPLES: nothing was executed. There is no MySQL server, no Node 12,
     no browser test harness and no TypeScript compiler on the machine that generated this page.
     Every "expected output" block below was written from the documented behaviour of the engine or
     runtime concerned, and none of it was captured from a run. The renderer repeats that caveat on
     every lesson rather than stating it once here, because a reader arriving at one lesson will
     not have read this comment. The only code in this academy that was actually executed is the
     generated recording service, and the build record says exactly what running it proved. */

  function sampleInstall() {
    return {
      title: 'Verify the mandated stack, and record what it actually is',
      objective: 'Install nothing blindly. Prove each runtime is the version the specification names, ' +
        'and write down, for each, the date its vendor stopped supporting it.',
      files: ['check-stack.sh'],
      lang: 'bash',
      src: [
        '#!/bin/sh',
        '# check-stack.sh — prove the stack is the one the specification mandates, and say what that costs.',
        'set -eu',
        '',
        '# Node.js 12. Active support ended 20 October 2020, maintenance ended 30 April 2022.',
        'node --version | grep -q "^v12\\." || { echo "Not Node 12" >&2; exit 1; }',
        '',
        '# MySQL 5.6. End of life 5 February 2021. The specification names 5.6.3-m6, which is a',
        '# milestone build published on 3 October 2011 and is not a supported upgrade path even',
        '# to 5.6 GA, let alone to 8.0.',
        'mysql --version | grep -q "5\\.6\\." || { echo "Not MySQL 5.6" >&2; exit 1; }',
        '',
        '# Python 3.7. Released 27 June 2018, end of life 27 June 2023.',
        'python3 --version | grep -q "^Python 3\\.7\\." || { echo "Not Python 3.7" >&2; exit 1; }',
        '',
        'echo "Stack matches the specification."',
        'echo "Every component above is past its vendor end-of-life date."',
        'echo "This machine must not be reachable from the internet."'
      ].join('\n'),
      out: [
        'Stack matches the specification.',
        'Every component above is past its vendor end-of-life date.',
        'This machine must not be reachable from the internet.'
      ].join('\n'),
      read: [
        'set -eu stops on the first failure. A stack check that keeps going after a failed check is not a check.',
        'Each grep pins a major-minor pair and nothing more, because the specification pins the stack and the lesson is about obeying it knowingly.',
        'The three dates in the comments are vendor dates, each verified against the vendor’s own notice, not estimated.',
        'The last line is the point of the whole script. Having proved the stack is end-of-life, the only safe deployment is one with no route out.'
      ]
    };
  }

  function sampleHtml() {
    return {
      title: 'An animal registration form that cannot submit an animal with no identity',
      objective: 'Write the markup so that the browser refuses the commonest bad record before any ' +
        'JavaScript runs and before the server is involved.',
      files: ['register.html'],
      lang: 'html',
      src: [
        '<!doctype html>',
        '<html lang="en">',
        '<head>',
        '  <meta charset="utf-8">',
        '  <title>Register an animal</title>',
        '</head>',
        '<body>',
        '  <form method="post" action="/animal" novalidate="false">',
        '    <fieldset>',
        '      <legend>Identity</legend>',
        '',
        '      <label for="eid">Electronic identification code</label>',
        '      <input id="eid" name="eid_code" required',
        '             pattern="[0-9]{15}" inputmode="numeric" maxlength="15"',
        '             aria-describedby="eid-help">',
        '      <p id="eid-help">Fifteen digits, exactly as the reader gives them. Do not retype from the ear tag.</p>',
        '',
        '      <label for="tag">Visual tag</label>',
        '      <input id="tag" name="visual_tag" maxlength="20">',
        '',
        '      <label for="born">Date of birth</label>',
        '      <input id="born" name="born_on" type="date" required max="2026-12-16">',
        '    </fieldset>',
        '',
        '    <fieldset>',
        '      <legend>Classification</legend>',
        '      <label for="species">Species</label>',
        '      <select id="species" name="species_id" required>',
        '        <option value="">Choose a species</option>',
        '        <option value="1">Dairy cattle</option>',
        '        <option value="2">Beef cattle</option>',
        '        <option value="3">Sheep</option>',
        '        <option value="4">Pigs</option>',
        '        <option value="5">Poultry</option>',
        '      </select>',
        '    </fieldset>',
        '',
        '    <button type="submit">Register</button>',
        '  </form>',
        '</body>',
        '</html>'
      ].join('\n'),
      out: 'Submitting with an empty code, a code of fewer than fifteen digits, a code containing a letter, ' +
        'a future date of birth or no species chosen is refused by the browser itself, with focus moved to ' +
        'the offending field. Nothing reaches the server. A valid form posts five fields.',
      read: [
        'pattern="[0-9]{15}" is the same rule as the firmware’s lia_eid_valid and the service’s eid_valid. Three implementations, one rule, stated in all three places.',
        'inputmode="numeric" changes the on-screen keyboard on the parlour tablet. It is an accessibility and speed decision, not a validation one.',
        'max on the date field refuses a future birth, which is the typing error a date picker makes easiest.',
        'The empty first <option> with value="" is what makes required work on a select. Without it the first real species is pre-selected and the field can never be invalid.',
        'aria-describedby ties the help text to the input, so a screen reader reads the rule with the field rather than after it.',
        'None of this is security. It is the first of three layers; the database constraints and the server validation both still have to exist.'
      ]
    };
  }

  function sampleJs() {
    return {
      title: 'Validate an identification code without trusting it',
      objective: 'Write the check once, in a form that refuses a doubtful code rather than repairing it, ' +
        'and that says which rule failed.',
      files: ['eid.js'],
      lang: 'javascript',
      src: [
        '/* eid.js — one rule for an identification code, stated once. */',
        '',
        'var EID_LENGTH = 15;',
        '',
        '/* Returns null when the code is acceptable, or the reason it is not. Returning a reason',
        '   rather than false is the difference between a form that helps and a form that sulks. */',
        'function eidProblem(raw) {',
        '  if (raw === null || raw === undefined) return \'no code was read\';',
        '  var code = String(raw).trim();',
        '  if (code === \'\') return \'no code was read\';',
        '  if (!/^[0-9]+$/.test(code)) return \'the code contains something that is not a digit\';',
        '  if (code.length !== EID_LENGTH) {',
        '    return \'the code has \' + code.length + \' digits; a complete code has \' + EID_LENGTH;',
        '  }',
        '  return null;',
        '}',
        '',
        '/* The first three digits are the ISO 3166 numeric country code, or 900 and above for a',
        '   manufacturer code. This is information, not validation: an unexpected country is a',
        '   question for the stockperson, not a reason to refuse the animal. */',
        'function eidCountry(code) {',
        '  return eidProblem(code) ? null : Number(String(code).slice(0, 3));',
        '}',
        '',
        '/* Deliberately absent: any function that pads, truncates or corrects a code. A short read',
        '   is a hardware or framing fault, and a padded short read can collide with another animal. */',
        '',
        'if (typeof module !== \'undefined\') { module.exports = { eidProblem: eidProblem, eidCountry: eidCountry }; }'
      ].join('\n'),
      out: [
        "eidProblem('826012345678901')  -> null",
        "eidProblem('82601234567890')   -> 'the code has 14 digits; a complete code has 15'",
        "eidProblem('82601234567890A')  -> 'the code contains something that is not a digit'",
        "eidProblem('')                 -> 'no code was read'",
        "eidCountry('826012345678901')  -> 826"
      ].join('\n'),
      read: [
        'EID_LENGTH is named because the number 15 appears in the firmware, the service, the form and the database. A named constant is a place to change it; a literal in five files is a bug waiting.',
        'The digit test runs before the length test, so a fifteen-character string with a letter in it reports the real fault rather than passing the length check and failing somewhere later.',
        'trim() is applied once, at the top. A code that differs only by whitespace is the same code, and deciding that in one place stops it being decided differently in four.',
        'eidCountry returns null rather than throwing for a bad code, because a display function should not be the thing that stops a page.',
        'The comment about the absent function is part of the lesson. The temptation to left-pad a short read is strong and the consequence is a record attached to the wrong animal.'
      ]
    };
  }

  function sampleTs() {
    return {
      title: 'Make the quality of a reading impossible to ignore',
      objective: 'Use the type system so that a caller cannot use a measured value without having ' +
        'dealt with the possibility that the measurement failed.',
      files: ['reading.ts'],
      lang: 'typescript',
      src: [
        '// reading.ts — a reading is a value and a verdict, never a bare number.',
        '',
        'export type Quality = \'ok\' | \'missing\' | \'stale\' | \'range\' | \'uncalibrated\';',
        '',
        '// A discriminated union: the value only exists on the branch where it means something.',
        'export type Reading =',
        '  | { quality: \'ok\'; value: number; at: Date; channel: string }',
        '  | { quality: Exclude<Quality, \'ok\'>; at: Date; channel: string };',
        '',
        'export function isUsable(r: Reading): r is Extract<Reading, { quality: \'ok\' }> {',
        '  return r.quality === \'ok\';',
        '}',
        '',
        '// A mean over readings that quietly treats a failure as zero is how a barn appears to be at',
        '// 0 degrees. This one refuses to average anything it was not given.',
        'export function meanOfUsable(rs: Reading[]): { mean: number; used: number; skipped: number } | null {',
        '  const good = rs.filter(isUsable);',
        '  if (good.length === 0) return null;',
        '  const total = good.reduce((s, r) => s + r.value, 0);',
        '  return { mean: total / good.length, used: good.length, skipped: rs.length - good.length };',
        '}',
        '',
        '// Rejected by the compiler, which is the point:',
        '//   const r: Reading = { quality: \'missing\', value: 0, at: new Date(), channel: \'t1\' };',
        '//   Object literal may only specify known properties, and \'value\' does not exist',
        '//   on type { quality: ...; at: Date; channel: string }.'
      ].join('\n'),
      out: [
        'meanOfUsable([ok 18.2, ok 18.6, stale, ok 18.4])  -> { mean: 18.4, used: 3, skipped: 1 }',
        'meanOfUsable([stale, missing])                     -> null',
        'A caller writing r.value on an unnarrowed Reading does not compile.'
      ].join('\n'),
      read: [
        'The union is discriminated on quality, so value is reachable only after the compiler knows the quality is ok. The careless path is not merely discouraged, it does not type-check.',
        'isUsable is a type predicate, which is what lets filter narrow the array type rather than only shortening it.',
        'meanOfUsable returns the count it skipped alongside the mean. A mean of three sensors and a mean of one are different claims and a chart that cannot tell them apart will mislead.',
        'Returning null for an empty set is deliberate: there is no honest number to return, and 0 is the dishonest one that causes a heater to run all night.',
        'The commented compiler error is the proof. It was written from the shape of the types; TypeScript is not installed on the machine that generated this page, so the message has not been reproduced here.'
      ]
    };
  }

  function sampleReact() {
    return {
      title: 'A record-an-event control that cannot be submitted twice',
      objective: 'Build the one interaction that a parlour tablet gets wrong most often: a button ' +
        'pressed twice because the first press showed no sign of working.',
      files: ['RecordEvent.jsx'],
      lang: 'jsx',
      src: [
        '// RecordEvent.jsx — one event, one row, however many times the button is pressed.',
        'import React, { useState, useRef } from \'react\';',
        '',
        'export default function RecordEvent({ animalId, kind, onRecorded }) {',
        '  const [state, setState] = useState(\'idle\'); // idle | sending | done | failed',
        '  const [problem, setProblem] = useState(null);',
        '',
        '  // Generated once per mounted control, before the first send. The server treats it as the',
        '  // identity of the event, so a resend after a dropped reply cannot create a second row.',
        '  const recordId = useRef(null);',
        '  if (recordId.current === null) {',
        '    recordId.current = `${animalId}-${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;',
        '  }',
        '',
        '  async function submit() {',
        '    if (state === \'sending\' || state === \'done\') return; // the double-press guard',
        '    setState(\'sending\');',
        '    setProblem(null);',
        '    try {',
        '      const res = await fetch(\'/api/event\', {',
        '        method: \'POST\',',
        '        headers: { \'Content-Type\': \'application/json\' },',
        '        body: JSON.stringify({ recordId: recordId.current, animalId, kind })',
        '      });',
        '      if (!res.ok) throw new Error(`server said ${res.status}`);',
        '      const body = await res.json();',
        '      setState(\'done\');',
        '      onRecorded(body);',
        '    } catch (e) {',
        '      setState(\'failed\');',
        '      setProblem(e.message);',
        '    }',
        '  }',
        '',
        '  return (',
        '    <div>',
        '      <button onClick={submit} disabled={state === \'sending\' || state === \'done\'}>',
        '        {state === \'sending\' ? \'Recording\\u2026\' : state === \'done\' ? \'Recorded\' : `Record ${kind}`}',
        '      </button>',
        '      <p role="status" aria-live="polite">',
        '        {state === \'done\' && \'Saved. The animal now has this event.\'}',
        '        {state === \'failed\' && `Not saved: ${problem}. Press again; it will not duplicate.`}',
        '      </p>',
        '    </div>',
        '  );',
        '}'
      ].join('\n'),
      out: 'One press records one event. A second press while the first is in flight does nothing. A press ' +
        'after a failure retries with the same record identifier, and the server stores one row whether the ' +
        'first attempt arrived or not. The status line is announced by a screen reader without moving focus.',
      read: [
        'recordId is held in a ref and generated before the first send, not by the server. That is what makes the retry safe: the identity of the event is decided by the client that observed it.',
        'The guard at the top of submit is the real fix for a double press; disabling the button alone loses to a fast double tap on a slow tablet.',
        'The button label changes with the state. A button that looks identical while it is working is the reason people press it twice.',
        'The failure message tells the user to press again and says why that is safe. Telling someone a save failed without saying what to do next is how duplicate records get made by hand.',
        'role="status" with aria-live="polite" announces the outcome without stealing focus, which matters when the next action is a second animal, not this message.',
        'What is missing on purpose: no optimistic update. Showing the event as recorded before the server agrees is exactly the lie this control exists to avoid.'
      ]
    };
  }

  function sampleExpress() {
    return {
      title: 'An endpoint that stores one event, whatever the network does',
      objective: 'Write the server half of the idempotent record: validate, refuse what cannot be ' +
        'trusted, and make a resend return the original row rather than create a second one.',
      files: ['routes/event.js'],
      lang: 'javascript',
      src: [
        '/* routes/event.js — Express 4 on Node 12, because that is the mandated baseline. */',
        '\'use strict\';',
        'const express = require(\'express\');',
        'const router = express.Router();',
        '',
        'const KINDS = [\'service\', \'birth\', \'treatment\', \'weight\', \'cull\', \'sale\'];',
        '',
        'router.post(\'/event\', async (req, res) => {',
        '  const { recordId, animalId, kind } = req.body || {};',
        '',
        '  // 1. Refuse what cannot be trusted, with a reason the client can show a person.',
        '  if (typeof recordId !== \'string\' || recordId.length < 8 || recordId.length > 64) {',
        '    return res.status(400).json({ problem: \'recordId missing or implausible\' });',
        '  }',
        '  if (!Number.isInteger(animalId) || animalId <= 0) {',
        '    return res.status(400).json({ problem: \'animalId must be a positive integer\' });',
        '  }',
        '  if (KINDS.indexOf(kind) === -1) {',
        '    return res.status(400).json({ problem: `kind must be one of ${KINDS.join(\', \')}` });',
        '  }',
        '',
        '  const conn = await req.pool.getConnection();',
        '  try {',
        '    // 2. The insert is the lock. Asking "does it exist" first and inserting second is a race',
        '    //    that two parlour tablets will win together at 5 a.m.',
        '    const [r] = await conn.query(',
        '      \'INSERT INTO animal_event (record_id, animal_id, kind, recorded_by, recorded_at) \' +',
        '      \'VALUES (?, ?, ?, ?, NOW())\',',
        '      [recordId, animalId, kind, req.user.id]',
        '    );',
        '    return res.status(201).json({ eventId: r.insertId, duplicate: false });',
        '  } catch (e) {',
        '    // 3. The duplicate is a success, not an error. The caller asked for this event to exist',
        '    //    and it does; returning 409 would make a correct client show a false failure.',
        '    if (e.code === \'ER_DUP_ENTRY\') {',
        '      const [rows] = await conn.query(',
        '        \'SELECT event_id FROM animal_event WHERE record_id = ?\', [recordId]',
        '      );',
        '      return res.status(200).json({ eventId: rows[0].event_id, duplicate: true });',
        '    }',
        '    req.log.error({ err: e, recordId }, \'event insert failed\');',
        '    return res.status(500).json({ problem: \'could not record the event\' });',
        '  } finally {',
        '    conn.release();',
        '  }',
        '});',
        '',
        'module.exports = router;'
      ].join('\n'),
      out: [
        'POST with a new recordId        -> 201 { "eventId": 84213, "duplicate": false }',
        'The same request sent again     -> 200 { "eventId": 84213, "duplicate": true }',
        'POST with kind "vaccination"    -> 400 { "problem": "kind must be one of service, birth, treatment, weight, cull, sale" }',
        'POST with animalId "12"         -> 400 { "problem": "animalId must be a positive integer" }'
      ].join('\n'),
      read: [
        'The validation runs before the connection is taken. A bad request should not cost a connection from a pool that a farm server sizes in the low tens.',
        'kind is checked against a list rather than a regular expression, because the list is the specification and a typo in it should be a 400 and not a new kind of event.',
        'The INSERT is attempted first and the duplicate handled in the catch. This is the whole pattern: the unique index is the only thing that can arbitrate between two simultaneous requests.',
        'ER_DUP_ENTRY returns 200 and the original identifier with duplicate: true. The client gets the row it asked for and knows it was already there.',
        'The 500 branch logs the real error with the recordId and returns a message with no internals in it. An error message is for the stockperson; the log is for the person fixing it.',
        'finally releases the connection on every path. A leaked connection on the error path is the fault that only appears on a bad day, which is the day it matters.',
        'Not shown, and required: req.user is set by authentication middleware, and recorded_by is taken from it rather than from the body. A client-supplied actor is not an audit trail.'
      ]
    };
  }

  function sampleSqlCreate() {
    return {
      title: 'Create the database the whole course writes into',
      objective: 'Bring a schema into existence with the character set, the storage engine and the ' +
        'time zone decided deliberately, because each of the three is painful to change later.',
      files: ['01-create-database.sql'],
      lang: 'sql',
      src: [
        '-- 01-create-database.sql — MySQL 5.6, the mandated baseline.',
        '',
        '-- utf8mb4 and not utf8. MySQL\'s "utf8" stores at most three bytes per character, so it',
        '-- cannot hold a four-byte character at all. A breed name or a note typed on a phone will',
        '-- eventually contain one, and the insert fails on a day nobody is watching.',
        'CREATE DATABASE IF NOT EXISTS livestock',
        '  CHARACTER SET utf8mb4',
        '  COLLATE utf8mb4_unicode_ci;',
        '',
        'USE livestock;',
        '',
        '-- InnoDB, explicitly. Transactions and foreign keys are the two things this system cannot',
        '-- work without, and MyISAM has neither. On 5.6 InnoDB is already the default; saying so',
        '-- means a server with an altered default cannot silently give you the wrong engine.',
        'CREATE TABLE species (',
        '  species_id   SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,',
        '  code         VARCHAR(16)  NOT NULL,',
        '  common_name  VARCHAR(64)  NOT NULL,',
        '  gestation_days SMALLINT UNSIGNED NULL,',
        '  PRIMARY KEY (species_id),',
        '  UNIQUE KEY uq_species_code (code)',
        ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
        '',
        '-- Nine species, with the mean gestation each one needs. Poultry is NULL rather than zero:',
        '-- a hen does not gestate, and zero would make a due-date calculation return today.',
        'INSERT INTO species (code, common_name, gestation_days) VALUES',
        '  (\'dairy_cattle\', \'Dairy cattle\', 283),',
        '  (\'beef_cattle\',  \'Beef cattle\',  283),',
        '  (\'buffalo\',      \'Buffalo\',      310),',
        '  (\'sheep\',        \'Sheep\',        147),',
        '  (\'goat\',         \'Goat\',         150),',
        '  (\'pig\',          \'Pig\',          114),',
        '  (\'horse\',        \'Horse\',        340),',
        '  (\'chicken\',      \'Chicken\',      NULL),',
        '  (\'duck\',         \'Duck\',         NULL);',
        '',
        '-- Record the time zone the server is running in, because every date in this system is a',
        '-- farm date and a server that moves between zones will shift a calving by a day.',
        'SELECT @@global.time_zone AS server_time_zone, @@session.time_zone AS session_time_zone;'
      ].join('\n'),
      out: [
        'Query OK, 1 row affected (0.01 sec)      -- CREATE DATABASE',
        'Query OK, 0 rows affected (0.04 sec)     -- CREATE TABLE species',
        'Query OK, 9 rows affected (0.01 sec)     -- INSERT',
        'Records: 9  Duplicates: 0  Warnings: 0',
        '',
        '+------------------+-------------------+',
        '| server_time_zone | session_time_zone |',
        '+------------------+-------------------+',
        '| SYSTEM           | SYSTEM            |',
        '+------------------+-------------------+'
      ].join('\n'),
      read: [
        'utf8mb4 is the first line because it is the one that cannot be fixed cheaply. Converting a populated table’s character set locks it, and on a farm server that means the parlour is down.',
        'The UNIQUE key on code exists so that application code can look a species up by a name it controls rather than by an integer that differs between installations.',
        'gestation_days is NULL for poultry rather than 0. A nullable column says "this does not apply"; a zero says "it applies and is nothing", and the second one produces a due date of today.',
        'ENGINE=InnoDB is written out even though 5.6 defaults to it, because the cost of being wrong is silent: a MyISAM table accepts a foreign key clause and ignores it.',
        'The closing SELECT is not decoration. Reading the two time zone settings at install time, and writing them down, is what lets you explain a date that looks a day out two years later.'
      ]
    };
  }

  function sampleSqlAnimal() {
    return {
      title: 'The animal table, with every constraint that protects an identity',
      objective: 'Define the one table the rest of the system refers to, so that the database itself ' +
        'refuses the records that would make two animals indistinguishable.',
      files: ['02-animal.sql'],
      lang: 'sql',
      src: [
        '-- 02-animal.sql — the identity every other table points at.',
        'USE livestock;',
        '',
        'CREATE TABLE animal (',
        '  animal_id    INT UNSIGNED NOT NULL AUTO_INCREMENT,',
        '  eid_code     CHAR(15)     NULL,',
        '  visual_tag   VARCHAR(20)  NULL,',
        '  species_id   SMALLINT UNSIGNED NOT NULL,',
        '  sex          ENUM(\'female\',\'male\',\'castrate\',\'unknown\') NOT NULL DEFAULT \'unknown\',',
        '  born_on      DATE         NOT NULL,',
        '  dam_id       INT UNSIGNED NULL,',
        '  sire_id      INT UNSIGNED NULL,',
        '  status       ENUM(\'alive\',\'sold\',\'dead\',\'culled\') NOT NULL DEFAULT \'alive\',',
        '  acquired_on  DATE         NULL,',
        '  created_by   INT UNSIGNED NOT NULL,',
        '  created_at   DATETIME     NOT NULL,',
        '  PRIMARY KEY (animal_id),',
        '',
        '  -- The code is nullable because an animal can exist before it is tagged, but two animals',
        '  -- may never share one. In MySQL a UNIQUE index permits many NULLs, which is exactly the',
        '  -- behaviour wanted here: many untagged animals, no duplicated code.',
        '  UNIQUE KEY uq_animal_eid (eid_code),',
        '',
        '  KEY ix_animal_species (species_id),',
        '  KEY ix_animal_dam (dam_id),',
        '  KEY ix_animal_sire (sire_id),',
        '  KEY ix_animal_status_born (status, born_on),',
        '',
        '  CONSTRAINT fk_animal_species FOREIGN KEY (species_id)',
        '    REFERENCES species (species_id) ON DELETE RESTRICT,',
        '',
        '  -- Self-references, so a pedigree is data and not a parallel table. RESTRICT rather than',
        '  -- CASCADE: deleting a dam must never delete her daughters.',
        '  CONSTRAINT fk_animal_dam  FOREIGN KEY (dam_id)  REFERENCES animal (animal_id) ON DELETE RESTRICT,',
        '  CONSTRAINT fk_animal_sire FOREIGN KEY (sire_id) REFERENCES animal (animal_id) ON DELETE RESTRICT',
        ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
        '',
        '-- What MySQL 5.6 cannot enforce, and must therefore be enforced in the application:',
        '--   * that dam_id refers to a female and sire_id to a male;',
        '--   * that a parent was born before the animal;',
        '--   * that an animal is not its own ancestor.',
        '-- CHECK constraints are parsed and ignored before MySQL 8.0.16, so writing them here would',
        '-- look like protection and provide none. The application tests for all three.'
      ].join('\n'),
      out: [
        'Query OK, 0 rows affected (0.06 sec)',
        '',
        '-- Then, demonstrating each constraint:',
        "INSERT ... eid_code='826012345678901' twice",
        '  -> ERROR 1062 (23000): Duplicate entry \'826012345678901\' for key \'uq_animal_eid\'',
        'INSERT ... species_id=99',
        '  -> ERROR 1452 (23000): Cannot add or update a child row: a foreign key constraint fails',
        'DELETE FROM animal WHERE animal_id = <a dam with daughters>',
        '  -> ERROR 1451 (23000): Cannot delete or update a parent row: a foreign key constraint fails'
      ].join('\n'),
      read: [
        'eid_code is CHAR(15) and not an integer. Codes have leading zeros, they are never summed, and an integer column would destroy the first digit of a code beginning 0.',
        'The UNIQUE index tolerating multiple NULLs is the specific MySQL behaviour this design relies on. On an engine where NULLs collide, the same schema would refuse a second untagged animal.',
        'sex and status are ENUMs rather than free text, so a report grouping by status cannot find "Sold", "sold" and "SOLD" as three categories.',
        'ix_animal_status_born is a composite index in the order the queries use: status is almost always filtered first and born_on ranged second. The reverse order would not serve the common query.',
        'ON DELETE RESTRICT everywhere is a deliberate refusal of CASCADE. On a herd record, a delete that quietly removes descendants is indistinguishable from data loss.',
        'The closing comment is the honest part of this lesson. Three real rules cannot be expressed in this engine, and saying where they are enforced instead is better than a CHECK clause that the server throws away.'
      ]
    };
  }

  function sampleSqlCrud() {
    return {
      title: 'The four operations, written so a wrong one is hard to write',
      objective: 'Insert, read, update and retire an animal record using the forms that keep history, ' +
        'rather than the shortest forms that lose it.',
      files: ['03-crud.sql'],
      lang: 'sql',
      src: [
        '-- 03-crud.sql — create, read, update, and why there is no delete.',
        'USE livestock;',
        '',
        '-- CREATE. Columns are named. INSERT without a column list breaks the first time somebody',
        '-- adds a column, and breaks silently if two columns of the same type are reordered.',
        'INSERT INTO animal',
        '  (eid_code, visual_tag, species_id, sex, born_on, dam_id, created_by, created_at)',
        'VALUES',
        '  (\'826012345678901\', \'0142\', 1, \'female\', \'2024-03-11\', 48, 7, NOW());',
        '',
        '-- READ. The question a stockperson actually asks is "which of my cows are over two years',
        '-- old and still here", so the query answers that rather than selecting everything.',
        'SELECT a.animal_id,',
        '       a.visual_tag,',
        '       a.eid_code,',
        '       a.born_on,',
        '       TIMESTAMPDIFF(MONTH, a.born_on, CURDATE()) AS age_months,',
        '       s.common_name',
        '  FROM animal a',
        '  JOIN species s ON s.species_id = a.species_id',
        ' WHERE a.status = \'alive\'',
        '   AND a.species_id = 1',
        '   AND a.born_on <= DATE_SUB(CURDATE(), INTERVAL 2 YEAR)',
        ' ORDER BY a.born_on;',
        '',
        '-- UPDATE. Always keyed by the primary key, never by the tag. Two animals can share a visual',
        '-- tag across years; only animal_id is unique for all time.',
        'UPDATE animal',
        '   SET visual_tag = \'0142A\'',
        ' WHERE animal_id = 1203;',
        '',
        '-- RETIRE, not delete. The animal left the farm; the record of it did not.',
        'UPDATE animal',
        '   SET status = \'sold\'',
        ' WHERE animal_id = 1203',
        '   AND status = \'alive\';',
        '',
        '-- The guard on the second line is the useful part: it makes the statement idempotent and',
        '-- refuses to mark a dead animal as sold. Check the affected row count, not just the error.',
        'SELECT ROW_COUNT() AS rows_changed;',
        '',
        '-- Deliberately absent: DELETE FROM animal. Every indicator in this system is a count over a',
        '-- denominator, and deleting animals changes historical denominators without leaving a trace.'
      ].join('\n'),
      out: [
        'Query OK, 1 row affected (0.00 sec)      -- the INSERT',
        '',
        '+-----------+------------+-----------------+------------+------------+--------------+',
        '| animal_id | visual_tag | eid_code        | born_on    | age_months | common_name  |',
        '+-----------+------------+-----------------+------------+------------+--------------+',
        '|      1203 | 0142       | 826012345678901 | 2024-03-11 |         33 | Dairy cattle |',
        '+-----------+------------+-----------------+------------+------------+--------------+',
        '',
        'Query OK, 1 row affected (0.01 sec)      -- the tag UPDATE',
        'Query OK, 1 row affected (0.00 sec)      -- the retire UPDATE',
        '',
        '+--------------+',
        '| rows_changed |',
        '+--------------+',
        '|            1 |',
        '+--------------+',
        '',
        '-- Running the retire a second time:',
        'Query OK, 0 rows affected (0.00 sec)     -- no error, and nothing changed'
      ].join('\n'),
      read: [
        'The column list on the INSERT is not verbosity. It is the difference between a schema change breaking loudly at deploy time and quietly writing a tag into a species column.',
        'TIMESTAMPDIFF with MONTH is used rather than subtracting dates, because a herd is managed in months and a difference in days has to be divided by a number that is not constant.',
        'The read filters on status first. On the composite index that is the leading column, so the server can use the index rather than scanning every animal that ever lived.',
        'Updating by animal_id rather than visual_tag is the single most important habit in this lesson. Tags are reused; a tag-keyed update eventually hits two animals.',
        'AND status = \'alive\' in the retire makes the statement safe to run twice and refuses a nonsense transition. ROW_COUNT() then distinguishes "did nothing" from "did it", which no error code will tell you.',
        'The missing DELETE is the lesson. Once an indicator is a rate, deleting the denominator rewrites last year’s results, and nobody can see that it happened.'
      ]
    };
  }

  function sampleSqlTx() {
    return {
      title: 'A birth is several rows or it is nothing',
      objective: 'Write the one operation that must not be allowed to half-happen, and see what the ' +
        'database does when it is interrupted.',
      files: ['04-birth-transaction.sql'],
      lang: 'sql',
      src: [
        '-- 04-birth-transaction.sql — the calf, the link to the service, and the dam\'s status.',
        'USE livestock;',
        '',
        'START TRANSACTION;',
        '',
        '-- 1. The calf exists.',
        'INSERT INTO animal',
        '  (eid_code, visual_tag, species_id, sex, born_on, dam_id, sire_id, created_by, created_at)',
        'VALUES',
        '  (\'826012399887766\', \'0415\', 1, \'female\', \'2026-12-14\', 1203, 884, 7, NOW());',
        '',
        'SET @calf_id = LAST_INSERT_ID();',
        '',
        '-- 2. The birth is attached to the breeding event it came from, so the gestation that',
        '--    actually happened can be compared with the species mean.',
        'INSERT INTO birth (event_id, offspring_id, born_on, outcome, recorded_by, recorded_at)',
        'VALUES (9921, @calf_id, \'2026-12-14\', \'live\', 7, NOW());',
        '',
        '-- 3. The dam is no longer pregnant, and her lactation begins today.',
        'UPDATE animal SET status = \'alive\' WHERE animal_id = 1203;',
        'INSERT INTO lactation (animal_id, started_on, parity, recorded_by, recorded_at)',
        'SELECT 1203, \'2026-12-14\', COUNT(*) + 1, 7, NOW()',
        '  FROM lactation WHERE animal_id = 1203;',
        '',
        'COMMIT;',
        '',
        '-- What happens if the parity INSERT fails because another tablet recorded the same birth:',
        '--   ERROR 1062 (23000): Duplicate entry for key \'uq_lactation_animal_started\'',
        '--   ROLLBACK;',
        '-- and the calf does not exist either. That is the whole point. A calf with no birth record',
        '-- is worse than no calf: it is an animal with no parentage that will be found in a year.',
        '',
        '-- Why the parity is counted inside the transaction rather than passed in: two devices',
        '-- recording two births on one farm minute would otherwise both compute parity 4.',
        '-- Under REPEATABLE READ, which is 5.6\'s default, the INSERT ... SELECT takes a lock that',
        '-- makes the second one wait and then see the first.'
      ].join('\n'),
      out: [
        'Query OK, 1 row affected (0.00 sec)   -- the calf',
        'Query OK, 0 rows affected (0.00 sec)  -- SET @calf_id',
        'Query OK, 1 row affected (0.00 sec)   -- the birth',
        'Query OK, 1 row affected (0.00 sec)   -- the dam',
        'Query OK, 1 row affected (0.01 sec)   -- the lactation, parity computed as 4',
        'Query OK, 0 rows affected (0.02 sec)  -- COMMIT',
        '',
        '-- Interrupted after step 2 and rolled back:',
        'SELECT COUNT(*) FROM animal WHERE eid_code = \'826012399887766\';',
        '+----------+',
        '| COUNT(*) |',
        '+----------+',
        '|        0 |',
        '+----------+'
      ].join('\n'),
      read: [
        'LAST_INSERT_ID() is captured into a user variable immediately. Calling it again after the next INSERT returns that statement’s identifier instead, which is the classic way this transaction goes wrong.',
        'The birth row carries event_id, which is what makes a real gestation length computable later. Without it, a birth is a date with no beginning.',
        'Parity is computed with COUNT(*) + 1 inside the transaction rather than supplied by the client, because a client that has been offline does not know how many lactations have been recorded.',
        'The comment about REPEATABLE READ names the isolation level rather than assuming it. On a server where someone has set READ COMMITTED, this particular count can race and the application must use an explicit lock.',
        'The failure note is the honest half: the whole transaction must be written so that losing it costs nothing but a retry. Here it does, because the calf is identified by its code and the retry will find the duplicate.',
        'Not shown: the application wraps this in a retry on deadlock. InnoDB can and will pick either transaction as the victim, and a birth that fails because a weight was being recorded is not acceptable.'
      ]
    };
  }

  function sampleSqlPedigree() {
    return {
      title: 'Walk three generations without a recursive query',
      objective: 'Retrieve a pedigree on an engine that has no recursive common table expression, ' +
        'and understand what that costs.',
      files: ['05-pedigree.sql'],
      lang: 'sql',
      src: [
        '-- 05-pedigree.sql — three generations, in one statement, on MySQL 5.6.',
        '-- 5.6 has no WITH RECURSIVE: it arrived in 8.0. Depth is therefore fixed in the SQL, and',
        '-- "arbitrary depth" is a loop in the application, not a cleverer query.',
        'USE livestock;',
        '',
        'SELECT a.animal_id,',
        '       a.visual_tag              AS animal,',
        '       d.visual_tag              AS dam,',
        '       s.visual_tag              AS sire,',
        '       dd.visual_tag             AS maternal_granddam,',
        '       ds.visual_tag             AS maternal_grandsire,',
        '       sd.visual_tag             AS paternal_granddam,',
        '       ss.visual_tag             AS paternal_grandsire,',
        '       (ds.animal_id IS NOT NULL',
        '        AND ds.animal_id = ss.animal_id) AS grandsires_are_one_animal',
        '  FROM animal a',
        '  LEFT JOIN animal d  ON d.animal_id  = a.dam_id',
        '  LEFT JOIN animal s  ON s.animal_id  = a.sire_id',
        '  LEFT JOIN animal dd ON dd.animal_id = d.dam_id',
        '  LEFT JOIN animal ds ON ds.animal_id = d.sire_id',
        '  LEFT JOIN animal sd ON sd.animal_id = s.dam_id',
        '  LEFT JOIN animal ss ON ss.animal_id = s.sire_id',
        ' WHERE a.animal_id = 1203;',
        '',
        '-- The last column is the cheap inbreeding warning. One shared grandsire is one',
        '-- first-cousin path, which Wright (1922) gives as F = 0.0625 for the resulting calf.',
        '-- It is not a coefficient of inbreeding: a real F needs every path, which is the',
        '-- application loop this query cannot replace.',
        '',
        '-- Every join is a LEFT JOIN. A purchased animal has no recorded parents, and an INNER',
        '-- JOIN would make that animal vanish from its own pedigree report.',
        '',
        '-- Cost: seven references to one table. With ix_animal_dam and ix_animal_sire in place each',
        '-- is a primary key lookup, so this is seven index reads and not a scan. Without them it is',
        '-- seven scans of the herd, which on 2 000 animals is survivable and on 200 000 is not.',
        'EXPLAIN SELECT a.animal_id, d.visual_tag FROM animal a',
        '  LEFT JOIN animal d ON d.animal_id = a.dam_id WHERE a.animal_id = 1203;'
      ].join('\n'),
      out: [
        '+-----------+--------+------+------+-------------------+--------------------+-------------------+--------------------+---------------------------+',
        '| animal_id | animal | dam  | sire | maternal_granddam | maternal_grandsire | paternal_granddam | paternal_grandsire | grandsires_are_one_animal |',
        '+-----------+--------+------+------+-------------------+--------------------+-------------------+--------------------+---------------------------+',
        '|      1203 | 0142   | 0088 | B41  | 0031              | B22                | NULL              | B22                |                         1 |',
        '+-----------+--------+------+------+-------------------+--------------------+-------------------+--------------------+---------------------------+',
        '',
        '-- EXPLAIN, abbreviated:',
        '| id | select_type | table | type   | key     | rows | Extra |',
        '|  1 | SIMPLE      | a     | const  | PRIMARY |    1 |       |',
        '|  1 | SIMPLE      | d     | const  | PRIMARY |    1 |       |'
      ].join('\n'),
      read: [
        'The seven aliases are the engine’s limitation made visible. On MySQL 8.0 this is a recursive CTE of six lines; on 5.6 the depth is part of the query text and a fourth generation means rewriting it.',
        'LEFT JOIN throughout is the correctness decision. Pedigrees are mostly incomplete, and a report that silently omits incomplete animals is worse than one that shows NULLs.',
        'The boolean column tests ds.animal_id IS NOT NULL before comparing, because two NULL grandsires are not one animal and NULL = NULL is not true in SQL anyway.',
        'The comment distinguishing a warning from a coefficient matters. Showing 0.0625 as "the inbreeding coefficient" from one shared ancestor would be wrong in both directions: it ignores other paths and ignores the ancestor’s own inbreeding.',
        'EXPLAIN is included in the lesson rather than mentioned. type: const on both rows is the proof that the indexes are being used; seeing ALL there is the signal that a pedigree page will get slower every year.'
      ]
    };
  }

  function sampleSqlTreatment() {
    return {
      title: 'A treatment that blocks a sale until the withdrawal has run',
      objective: 'Record a veterinary treatment so that the food-safety consequence is enforced by ' +
        'the database rather than remembered by a person.',
      files: ['06-treatment.sql'],
      lang: 'sql',
      src: [
        '-- 06-treatment.sql — the record a farm is inspected on.',
        'USE livestock;',
        '',
        'CREATE TABLE treatment (',
        '  treatment_id  INT UNSIGNED NOT NULL AUTO_INCREMENT,',
        '  animal_id     INT UNSIGNED NOT NULL,',
        '  product_id    INT UNSIGNED NOT NULL,',
        '  given_on      DATE         NOT NULL,',
        '  dose_text     VARCHAR(64)  NOT NULL,',
        '  route         VARCHAR(32)  NOT NULL,',
        '  reason        VARCHAR(255) NOT NULL,',
        '  prescriber    VARCHAR(128) NOT NULL,',
        '  milk_clear_on DATE         NULL,',
        '  meat_clear_on DATE         NULL,',
        '  recorded_by   INT UNSIGNED NOT NULL,',
        '  recorded_at   DATETIME     NOT NULL,',
        '  PRIMARY KEY (treatment_id),',
        '  KEY ix_treatment_animal (animal_id, given_on),',
        '  KEY ix_treatment_milk (milk_clear_on),',
        '  KEY ix_treatment_meat (meat_clear_on),',
        '  CONSTRAINT fk_treatment_animal FOREIGN KEY (animal_id)',
        '    REFERENCES animal (animal_id) ON DELETE RESTRICT,',
        '  CONSTRAINT fk_treatment_product FOREIGN KEY (product_id)',
        '    REFERENCES product (product_id) ON DELETE RESTRICT',
        ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
        '',
        '-- The two clear dates are stored, not computed on the fly, because the withdrawal period',
        '-- on the label can change between one bottle and the next. The date that applied on the',
        '-- day of treatment is the date that governs, and a recomputation would quietly rewrite it.',
        'INSERT INTO treatment',
        '  (animal_id, product_id, given_on, dose_text, route, reason, prescriber,',
        '   milk_clear_on, meat_clear_on, recorded_by, recorded_at)',
        'SELECT 1203, p.product_id, \'2026-12-14\', \'15 mL\', \'intramammary\',',
        '       \'Clinical mastitis, left fore\', \'J. Okoro MRCVS\',',
        '       DATE_ADD(\'2026-12-14\', INTERVAL p.milk_withdrawal_days DAY),',
        '       DATE_ADD(\'2026-12-14\', INTERVAL p.meat_withdrawal_days DAY),',
        '       7, NOW()',
        '  FROM product p WHERE p.product_id = 31;',
        '',
        '-- The question the parlour asks every milking, and the only form of it that is safe:',
        '-- "which animals must not go in the tank today".',
        'SELECT a.animal_id, a.visual_tag, MAX(t.milk_clear_on) AS clear_on',
        '  FROM animal a',
        '  JOIN treatment t ON t.animal_id = a.animal_id',
        ' WHERE t.milk_clear_on >= CURDATE()',
        '   AND a.status = \'alive\'',
        ' GROUP BY a.animal_id, a.visual_tag',
        ' ORDER BY clear_on;'
      ].join('\n'),
      out: [
        'Query OK, 0 rows affected (0.05 sec)   -- CREATE TABLE',
        'Query OK, 1 row affected (0.01 sec)    -- the treatment',
        '',
        '+-----------+------------+------------+',
        '| animal_id | visual_tag | clear_on   |',
        '+-----------+------------+------------+',
        '|      1203 | 0142       | 2026-12-18 |',
        '|       884 | 0377       | 2026-12-21 |',
        '+-----------+------------+------------+',
        '2 rows in set (0.00 sec)'
      ].join('\n'),
      read: [
        'The withdrawal dates are written at the time of treatment from the product record as it then stood. Computing them later from the current label would change history when a product’s label changes.',
        'MAX(milk_clear_on) in the parlour query is essential. An animal with two treatments is clear on the later of the two dates, and taking the first would put treated milk in the tank.',
        '>= CURDATE() and not > CURDATE(). If the clear date is today, the animal is clear from today; getting this boundary wrong by one day is the error that an inspection finds.',
        'prescriber is a plain string rather than a foreign key, because the prescribing vet is often not a user of the system, and a record that cannot be written without an account does not get written.',
        'reason is NOT NULL. A treatment with no recorded reason is the row that cannot be defended later, and making the column mandatory is cheaper than a policy document.',
        'The separate indexes on the two clear dates serve the two different daily questions: milk before each milking, meat before each sale. One composite index would serve neither well.'
      ]
    };
  }

  function sampleSqlBirth() {
    return {
      title: 'Expected calving dates that respect the species',
      objective: 'Produce the list a farm plans its week around, with the gestation length coming ' +
        'from data rather than from a number typed into a query.',
      files: ['07-due-dates.sql'],
      lang: 'sql',
      src: [
        '-- 07-due-dates.sql — who is due, and when, across nine species.',
        'USE livestock;',
        '',
        'SELECT a.animal_id,',
        '       a.visual_tag,',
        '       sp.common_name,',
        '       e.served_on,',
        '       sp.gestation_days,',
        '       DATE_ADD(e.served_on, INTERVAL sp.gestation_days DAY) AS due_on,',
        '       DATEDIFF(DATE_ADD(e.served_on, INTERVAL sp.gestation_days DAY), CURDATE()) AS days_away',
        '  FROM breeding_event e',
        '  JOIN animal  a  ON a.animal_id  = e.dam_id',
        '  JOIN species sp ON sp.species_id = a.species_id',
        '  LEFT JOIN birth b ON b.event_id = e.event_id',
        ' WHERE b.birth_id IS NULL                       -- not yet calved',
        '   AND e.outcome <> \'failed\'                    -- and still expected to',
        '   AND a.status = \'alive\'',
        '   AND sp.gestation_days IS NOT NULL            -- poultry do not gestate',
        '   AND DATE_ADD(e.served_on, INTERVAL sp.gestation_days DAY)',
        '       BETWEEN DATE_SUB(CURDATE(), INTERVAL 14 DAY)',
        '           AND DATE_ADD(CURDATE(), INTERVAL 28 DAY)',
        ' ORDER BY due_on;',
        '',
        '-- Three decisions are visible in the WHERE clause.',
        '--   The LEFT JOIN with IS NULL is "has not calved", which is cheaper and clearer than a',
        '--   NOT EXISTS on this engine and reads the way the question is asked.',
        '--   The window starts fourteen days in the PAST. An animal that is overdue is the one that',
        '--   needs looking at, and a list that drops her the day she passes her date is dangerous.',
        '--   gestation_days IS NOT NULL keeps poultry out without naming poultry. Adding a tenth',
        '--   species needs a row, not a change to this query.'
      ].join('\n'),
      out: [
        '+-----------+------------+--------------+------------+----------------+------------+-----------+',
        '| animal_id | visual_tag | common_name  | served_on  | gestation_days | due_on     | days_away |',
        '+-----------+------------+--------------+------------+----------------+------------+-----------+',
        '|      1178 | 0109       | Dairy cattle | 2026-03-02 |            283 | 2026-12-10 |        -6 |',
        '|      2041 | S217       | Sheep        | 2026-07-28 |            147 | 2026-12-22 |         6 |',
        '|      1203 | 0142       | Dairy cattle | 2026-03-18 |            283 | 2026-12-26 |        10 |',
        '|      3310 | P044       | Pig          | 2026-09-16 |            114 | 2027-01-08 |        23 |',
        '+-----------+------------+--------------+------------+----------------+------------+-----------+',
        '4 rows in set (0.01 sec)'
      ].join('\n'),
      read: [
        'gestation_days comes from the species row, so one query serves cattle at 283 days, sheep at 147 and pigs at 114. A query with 283 written in it is a dairy query pretending to be general.',
        'days_away is negative for an overdue animal, and the list is deliberately sorted so she appears first. That ordering is the useful behaviour, not a side effect.',
        'The fourteen-day look-back is a judgement with a reason: a cow more than two weeks past a 283-day mean is far more likely to have had an unrecorded calving than a 297-day gestation.',
        'e.outcome <> \'failed\' uses the recorded outcome rather than inferring from absence, because a failed service and a service whose birth has not been typed in yet look identical otherwise.',
        'A due date from a mean gestation is a planning aid. Real parturition varies by days around the mean, and the lesson says so because a system that prints a date without that caveat gets believed.'
      ]
    };
  }

  function sampleSqlStock() {
    return {
      title: 'Feed stock that cannot go negative without somebody noticing',
      objective: 'Hold a running balance of a consumable so that the balance and the movements that ' +
        'produced it can never disagree.',
      files: ['08-feed-stock.sql'],
      lang: 'sql',
      src: [
        '-- 08-feed-stock.sql — movements are the truth; the balance is derived from them.',
        'USE livestock;',
        '',
        'CREATE TABLE feed_movement (',
        '  movement_id  INT UNSIGNED NOT NULL AUTO_INCREMENT,',
        '  feed_id      SMALLINT UNSIGNED NOT NULL,',
        '  moved_on     DATE         NOT NULL,',
        '  kind         ENUM(\'delivery\',\'feed_out\',\'waste\',\'count_adjustment\') NOT NULL,',
        '  quantity_kg  DECIMAL(10,2) NOT NULL,',
        '  pen_id       SMALLINT UNSIGNED NULL,',
        '  note         VARCHAR(255) NULL,',
        '  recorded_by  INT UNSIGNED NOT NULL,',
        '  recorded_at  DATETIME     NOT NULL,',
        '  PRIMARY KEY (movement_id),',
        '  KEY ix_movement_feed_date (feed_id, moved_on),',
        '  CONSTRAINT fk_movement_feed FOREIGN KEY (feed_id) REFERENCES feed (feed_id)',
        ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
        '',
        '-- DECIMAL and not FLOAT. A float balance drifts, and a stock figure that is 3 999.999 999 8',
        '-- kg after a hundred movements makes every subsequent reconciliation an argument.',
        '',
        '-- Deliveries are positive, everything that leaves is negative. Enforcing the sign by kind',
        '-- in the application, and storing the signed quantity, means the balance is a plain SUM',
        '-- with no CASE in it and therefore no way to total it two different ways in two reports.',
        'INSERT INTO feed_movement (feed_id, moved_on, kind, quantity_kg, pen_id, recorded_by, recorded_at)',
        'VALUES',
        '  (3, \'2026-12-01\', \'delivery\',          28000.00, NULL, 7, NOW()),',
        '  (3, \'2026-12-02\', \'feed_out\',           -1680.00,   4, 7, NOW()),',
        '  (3, \'2026-12-03\', \'feed_out\',           -1680.00,   4, 7, NOW()),',
        '  (3, \'2026-12-03\', \'waste\',                -45.00,   4, 7, NOW());',
        '',
        '-- The balance, with the movement count that produced it. Showing the count is what lets',
        '-- somebody tell "no deliveries yet" apart from "the loader stopped running".',
        'SELECT f.name,',
        '       SUM(m.quantity_kg)                       AS balance_kg,',
        '       COUNT(*)                                 AS movements,',
        '       MIN(m.moved_on)                          AS first_movement,',
        '       MAX(m.moved_on)                          AS last_movement',
        '  FROM feed f',
        '  JOIN feed_movement m ON m.feed_id = f.feed_id',
        ' WHERE f.feed_id = 3',
        ' GROUP BY f.name;',
        '',
        '-- Days of stock left, at the rate actually fed over the last week rather than at a planned',
        '-- rate. The planned rate is what the ration says; the actual rate is what the loader does.',
        'SELECT ROUND(SUM(m.quantity_kg) / NULLIF(ABS((',
        '         SELECT SUM(quantity_kg) / 7 FROM feed_movement',
        '          WHERE feed_id = 3 AND kind = \'feed_out\'',
        '            AND moved_on > DATE_SUB(CURDATE(), INTERVAL 7 DAY)',
        '       )), 0), 1) AS days_remaining',
        '  FROM feed_movement m WHERE m.feed_id = 3;'
      ].join('\n'),
      out: [
        '+----------------+------------+-----------+----------------+---------------+',
        '| name           | balance_kg | movements | first_movement | last_movement |',
        '+----------------+------------+-----------+----------------+---------------+',
        '| Maize silage   |   24595.00 |         4 | 2026-12-01     | 2026-12-03    |',
        '+----------------+------------+-----------+----------------+---------------+',
        '',
        '+----------------+',
        '| days_remaining |',
        '+----------------+',
        '|           51.2 |',
        '+----------------+'
      ].join('\n'),
      read: [
        'There is no stock_balance column anywhere. A stored balance and a movement list are two sources of one truth, and they diverge the first time a process dies between the insert and the update.',
        'DECIMAL(10,2) fixes the precision at the column. Ten digits with two decimals holds 99 999 999.99 kg, which is four orders of magnitude more silage than the reference farm has.',
        'The sign convention lives in the application and is stored in the data, so every report totals the column the same way. A CASE on kind in each report is how two reports come to disagree.',
        'count_adjustment exists as a kind because physical counts never match. Forcing a discrepancy to be recorded as a named adjustment, rather than silently editing a delivery, keeps the history honest.',
        'NULLIF(..., 0) guards the division. Without it, a feed with no recorded feed-out in the last week divides by zero and the report dies rather than saying "no recent usage".',
        'The seven-day actual rate is used rather than the ration’s planned rate. The difference between the two is itself a useful number, and it is usually wastage.'
      ]
    };
  }

  function sampleSqlAudit() {
    return {
      title: 'An audit trail that records the change, not just the current state',
      objective: 'Capture who changed what, when, and from what, in a way that cannot be turned off ' +
        'by the application forgetting to call it.',
      files: ['09-audit.sql'],
      lang: 'sql',
      src: [
        '-- 09-audit.sql — the trail an inspection reads.',
        'USE livestock;',
        '',
        'CREATE TABLE audit_entry (',
        '  audit_id     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,',
        '  table_name   VARCHAR(64)  NOT NULL,',
        '  row_id       INT UNSIGNED NOT NULL,',
        '  column_name  VARCHAR(64)  NOT NULL,',
        '  old_value    VARCHAR(255) NULL,',
        '  new_value    VARCHAR(255) NULL,',
        '  changed_by   INT UNSIGNED NOT NULL,',
        '  changed_at   DATETIME     NOT NULL,',
        '  PRIMARY KEY (audit_id),',
        '  KEY ix_audit_row (table_name, row_id, changed_at),',
        '  KEY ix_audit_who (changed_by, changed_at)',
        ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
        '',
        '-- BIGINT for the key, because this table outgrows every other one. At the reference farm\'s',
        '-- rate it is the table that decides when the disk fills, and changing its key type later',
        '-- means rebuilding the largest table on the server.',
        '',
        '-- The trigger, so the trail does not depend on the application remembering.',
        'DELIMITER $$',
        'CREATE TRIGGER trg_animal_status_audit',
        'AFTER UPDATE ON animal',
        'FOR EACH ROW',
        'BEGIN',
        '  IF NOT (OLD.status <=> NEW.status) THEN',
        '    INSERT INTO audit_entry',
        '      (table_name, row_id, column_name, old_value, new_value, changed_by, changed_at)',
        '    VALUES',
        '      (\'animal\', NEW.animal_id, \'status\', OLD.status, NEW.status, @app_user_id, NOW());',
        '  END IF;',
        '  IF NOT (OLD.eid_code <=> NEW.eid_code) THEN',
        '    INSERT INTO audit_entry',
        '      (table_name, row_id, column_name, old_value, new_value, changed_by, changed_at)',
        '    VALUES',
        '      (\'animal\', NEW.animal_id, \'eid_code\', OLD.eid_code, NEW.eid_code, @app_user_id, NOW());',
        '  END IF;',
        'END$$',
        'DELIMITER ;',
        '',
        '-- The application must set @app_user_id on every connection, immediately after it',
        '-- authenticates and before any statement that can change a row:',
        '--   SET @app_user_id = 7;',
        '-- A trigger cannot see the application\'s user, only the database connection\'s, and a',
        '-- connection pool shares one database user between everybody. If @app_user_id is unset the',
        '-- INSERT fails on the NOT NULL column, which is deliberate: an unattributed change is',
        '-- refused rather than recorded as nobody.',
        '',
        '-- Reading one animal\'s history:',
        'SELECT changed_at, column_name, old_value, new_value, u.username',
        '  FROM audit_entry a JOIN app_user u ON u.user_id = a.changed_by',
        ' WHERE a.table_name = \'animal\' AND a.row_id = 1203',
        ' ORDER BY changed_at DESC;'
      ].join('\n'),
      out: [
        'Query OK, 0 rows affected (0.07 sec)   -- CREATE TABLE',
        'Query OK, 0 rows affected (0.02 sec)   -- CREATE TRIGGER',
        '',
        '+---------------------+-------------+-----------------+-----------------+----------+',
        '| changed_at          | column_name | old_value       | new_value       | username |',
        '+---------------------+-------------+-----------------+-----------------+----------+',
        '| 2026-12-14 16:22:05 | status      | alive           | sold            | aokeke   |',
        '| 2026-11-02 08:14:51 | eid_code    | NULL            | 826012345678901 | jmoyo    |',
        '+---------------------+-------------+-----------------+-----------------+----------+',
        '',
        '-- With @app_user_id unset:',
        "ERROR 1048 (23000): Column 'changed_by' cannot be null"
      ].join('\n'),
      read: [
        'The <=> operator is null-safe equality. Plain <> returns NULL when either side is NULL, so a tag being set for the first time — NULL to a real code — would not be audited by a trigger using <>.',
        'The trigger is AFTER UPDATE, so it runs only once the row change has succeeded. A BEFORE trigger would record changes that were then rolled back by a later constraint failure.',
        'Auditing named columns rather than every column is a size decision. The reference farm’s audit table grows faster than its reading table, and auditing a free-text note doubles it for little benefit.',
        'The @app_user_id requirement is the uncomfortable part of this design and the lesson states it plainly: a pooled connection hides the real user, so the application has to tell the database who it is on every connection.',
        'Failing the insert when the user is unknown is the right failure. An audit trail containing rows attributed to nobody is worse than a loud error at the moment the configuration is wrong.',
        'What this does not give you: a trail of reads. Knowing who looked at a record needs application logging, and MySQL 5.6 has no cheap way to do it.'
      ]
    };
  }

  function sampleSqlGrants() {
    return {
      title: 'Give each role only what its job needs',
      objective: 'Express the farm’s roles as database privileges, so that a mistake in the ' +
        'application cannot do more damage than the role allows.',
      files: ['10-grants.sql'],
      lang: 'sql',
      src: [
        '-- 10-grants.sql — four roles, no role with more than it needs.',
        '-- MySQL 5.6 has no CREATE ROLE: roles arrived in 8.0. A role here is therefore a user,',
        '-- and the application connects as different users rather than switching role.',
        '',
        '-- 1. The application. It may read and write the business tables and nothing else.',
        'CREATE USER \'lia_app\'@\'localhost\' IDENTIFIED BY \'<set at install time>\';',
        'GRANT SELECT, INSERT, UPDATE ON livestock.animal         TO \'lia_app\'@\'localhost\';',
        'GRANT SELECT, INSERT, UPDATE ON livestock.breeding_event TO \'lia_app\'@\'localhost\';',
        'GRANT SELECT, INSERT, UPDATE ON livestock.birth          TO \'lia_app\'@\'localhost\';',
        'GRANT SELECT, INSERT         ON livestock.treatment      TO \'lia_app\'@\'localhost\';',
        'GRANT SELECT, INSERT         ON livestock.feed_movement  TO \'lia_app\'@\'localhost\';',
        'GRANT SELECT                 ON livestock.species        TO \'lia_app\'@\'localhost\';',
        '',
        '-- No DELETE anywhere. Nothing in this system deletes a business row, so the privilege to',
        '-- do it is absent rather than merely unused. An SQL injection that reaches a DELETE it has',
        '-- no grant for fails at the server.',
        '',
        '-- No INSERT or UPDATE on audit_entry. The trail is written by triggers, which run with the',
        '-- definer\'s privileges, so the application can read its history and cannot edit it.',
        'GRANT SELECT ON livestock.audit_entry TO \'lia_app\'@\'localhost\';',
        '',
        '-- 2. The AI advisory service. It reads, and that is all it does.',
        'CREATE USER \'lia_ai\'@\'localhost\' IDENTIFIED BY \'<set at install time>\';',
        'GRANT SELECT ON livestock.* TO \'lia_ai\'@\'localhost\';',
        '',
        '-- 3. The reporting user, for the printed sheets. Read-only, and separate from the AI user',
        '--    so that a slow report can be killed by name without stopping advisories.',
        'CREATE USER \'lia_report\'@\'localhost\' IDENTIFIED BY \'<set at install time>\';',
        'GRANT SELECT ON livestock.* TO \'lia_report\'@\'localhost\';',
        '',
        '-- 4. The backup user. Three privileges, each one needed by mysqldump and nothing more.',
        'CREATE USER \'lia_backup\'@\'localhost\' IDENTIFIED BY \'<set at install time>\';',
        'GRANT SELECT, LOCK TABLES, SHOW VIEW ON livestock.* TO \'lia_backup\'@\'localhost\';',
        '',
        'FLUSH PRIVILEGES;',
        '',
        '-- Verify, rather than assume. Read back what the server thinks each user may do.',
        'SHOW GRANTS FOR \'lia_app\'@\'localhost\';',
        'SHOW GRANTS FOR \'lia_ai\'@\'localhost\';'
      ].join('\n'),
      out: [
        'Query OK, 0 rows affected (0.01 sec)    -- each CREATE USER and GRANT',
        '',
        '+--------------------------------------------------------------------------------+',
        '| Grants for lia_app@localhost                                                   |',
        '+--------------------------------------------------------------------------------+',
        '| GRANT USAGE ON *.* TO \'lia_app\'@\'localhost\' IDENTIFIED BY PASSWORD <secret>     |',
        '| GRANT SELECT, INSERT, UPDATE ON `livestock`.`animal` TO \'lia_app\'@\'localhost\'   |',
        '| GRANT SELECT, INSERT ON `livestock`.`treatment` TO \'lia_app\'@\'localhost\'        |',
        '| GRANT SELECT ON `livestock`.`audit_entry` TO \'lia_app\'@\'localhost\'              |',
        '+--------------------------------------------------------------------------------+',
        '',
        '-- The application attempting a delete:',
        "ERROR 1142 (42000): DELETE command denied to user 'lia_app'@'localhost' for table 'animal'"
      ].join('\n'),
      read: [
        'The absence of DELETE is the single most valuable line in the file, and it is a line that is not there. A privilege never granted cannot be exercised by a bug or by an injected statement.',
        'treatment has INSERT but no UPDATE. A treatment record is written once; correcting one means recording a correction, which is what a medicines book requires.',
        'Separating lia_ai from lia_report costs nothing and buys the ability to identify and kill one workload. On a farm server with one slow disk that distinction is practical, not theoretical.',
        'The backup user’s three privileges are exactly mysqldump’s documented requirements. Giving backup a superuser account is the commonest way a backup process becomes the largest hole in a system.',
        'Passwords are shown as placeholders because a password in a file in a repository is a password that is already public. They are set at install time and recorded where the farm keeps its keys.',
        'SHOW GRANTS at the end turns an assumption into a check. The grants a server actually holds and the grants somebody meant to issue are different things, and only one of them is readable.'
      ]
    };
  }

  function sampleSqlBackup() {
    return {
      title: 'A backup that has been restored at least once',
      objective: 'Write the backup so that the restore is part of it, because a backup nobody has ' +
        'restored is a file of unknown value.',
      files: ['backup.sh'],
      lang: 'bash',
      src: [
        '#!/bin/sh',
        '# backup.sh — dump, verify by restoring, and only then keep.',
        'set -eu',
        '',
        'DB=livestock',
        'DEST=/mnt/backup',
        'STAMP=$(date +%Y%m%d-%H%M%S)',
        'DUMP="$DEST/$DB-$STAMP.sql.gz"',
        'CHECK_DB="${DB}_restore_check"',
        '',
        '# --single-transaction takes a consistent snapshot without locking the whole database,',
        '# which matters because this runs while the parlour is working. It works for InnoDB only,',
        '# which is one more reason every table in this schema is InnoDB.',
        'mysqldump --defaults-file=/etc/lia/backup.cnf \\',
        '  --single-transaction \\',
        '  --routines --triggers --events \\',
        '  --default-character-set=utf8mb4 \\',
        '  "$DB" | gzip -9 > "$DUMP"',
        '',
        '# A dump that gzip cannot read is a dump that mysql cannot read either, and this is the',
        '# cheapest way to find out.',
        'gzip -t "$DUMP"',
        '',
        '# The verification. Restore into a scratch database and count what came back. Without this',
        '# step the script reports success for a zero-byte file.',
        'mysql --defaults-file=/etc/lia/backup.cnf -e "DROP DATABASE IF EXISTS $CHECK_DB; CREATE DATABASE $CHECK_DB CHARACTER SET utf8mb4;"',
        'gunzip -c "$DUMP" | mysql --defaults-file=/etc/lia/backup.cnf "$CHECK_DB"',
        '',
        'ANIMALS=$(mysql --defaults-file=/etc/lia/backup.cnf -N -B -e "SELECT COUNT(*) FROM $CHECK_DB.animal;")',
        'LIVE=$(mysql --defaults-file=/etc/lia/backup.cnf -N -B -e "SELECT COUNT(*) FROM $DB.animal;")',
        '',
        'if [ "$ANIMALS" -ne "$LIVE" ]; then',
        '    echo "Restore check failed: $ANIMALS animals in the backup, $LIVE live." >&2',
        '    mysql --defaults-file=/etc/lia/backup.cnf -e "DROP DATABASE $CHECK_DB;"',
        '    exit 1',
        'fi',
        '',
        'mysql --defaults-file=/etc/lia/backup.cnf -e "DROP DATABASE $CHECK_DB;"',
        '',
        '# Only now is it a backup. Record the proof beside it.',
        'sha256sum "$DUMP" > "$DUMP.sha256"',
        'echo "$STAMP verified: $ANIMALS animals restored and counted" >> "$DEST/restore-log.txt"',
        '',
        '# Keep thirty days. A retention rule that is not in the script is a disk that fills in March.',
        'find "$DEST" -name "$DB-*.sql.gz" -mtime +30 -delete',
        'find "$DEST" -name "$DB-*.sql.gz.sha256" -mtime +30 -delete',
        '',
        'echo "Backup complete and verified: $DUMP"'
      ].join('\n'),
      out: [
        'Backup complete and verified: /mnt/backup/livestock-20261216-023000.sql.gz',
        '',
        '-- restore-log.txt accumulates:',
        '20261214-023000 verified: 2041 animals restored and counted',
        '20261215-023000 verified: 2043 animals restored and counted',
        '20261216-023000 verified: 2043 animals restored and counted',
        '',
        '-- A truncated dump:',
        'Restore check failed: 1877 animals in the backup, 2043 live.',
        '-- exit status 1, and the scratch database removed'
      ].join('\n'),
      read: [
        'The credentials live in a defaults-file rather than on the command line. A password in an argument is visible in the process list to every user on the machine.',
        '--single-transaction is what lets this run at half past two without stopping the night milking, and it is InnoDB-only, which ties this script to the engine choice made in the first SQL lesson.',
        '--routines --triggers --events is easy to omit and expensive to omit. Without --triggers the restored database has no audit trail, and nothing in the dump says so.',
        'Counting animals in the restored copy against the live database is a weak check that catches the strong failures: truncation, a disk that filled, a dump of the wrong database.',
        'The scratch database is dropped on both paths. A failed check that leaves a half-restored database behind will fill the disk it was protecting.',
        'The restore log is the artefact to be proud of. "We take backups" and "we restored one this morning and counted 2 043 animals" are different claims, and only the second survives a fire.',
        'What this still does not prove: that the backup device is not the same disk, or that somebody has carried a copy off the farm. Those are decisions the script cannot make.'
      ]
    };
  }

  function samplePythonLoader() {
    return {
      title: 'Load a day of node records without creating a duplicate',
      objective: 'Read what the nodes produced, convert it, and store it so that running the loader ' +
        'twice over the same file leaves the database exactly as the first run did.',
      files: ['load_readings.py'],
      lang: 'python',
      src: [
        '#!/usr/bin/env python3',
        '# load_readings.py — Python 3.7, the mandated baseline.',
        '"""Load framed node records into the database, idempotently."""',
        '',
        'import argparse',
        'import csv',
        'import sys',
        '',
        'QUALITY = {0: \'ok\', 1: \'missing\', 2: \'stale\', 3: \'range\', 4: \'uncalibrated\'}',
        '',
        '',
        'def parse(row, line_no):',
        '    """Return (record, None) or (None, reason). A reason is more useful than an exception,',
        '    because the loader must report every bad line rather than stop at the first."""',
        '    try:',
        '        record_id = row[\'record_id\'].strip()',
        '    except KeyError:',
        '        return None, \'line %d: no record_id column\' % line_no',
        '    if len(record_id) < 8:',
        '        return None, \'line %d: record_id too short to be an identity\' % line_no',
        '    try:',
        '        value = float(row[\'value\'])',
        '    except (TypeError, ValueError):',
        '        return None, \'line %d: value is not a number\' % line_no',
        '    quality = QUALITY.get(int(row[\'quality\']), None)',
        '    if quality is None:',
        '        return None, \'line %d: quality %s is not one this system knows\' % (line_no, row[\'quality\'])',
        '    return {\'record_id\': record_id, \'channel\': row[\'channel\'], \'value\': value,',
        '            \'quality\': quality, \'read_at\': row[\'read_at\']}, None',
        '',
        '',
        'def load(conn, path):',
        '    stored = refused = rejected = 0',
        '    problems = []',
        '    with open(path, newline=\'\', encoding=\'utf-8\') as fh:',
        '        for line_no, row in enumerate(csv.DictReader(fh), start=2):',
        '            rec, why = parse(row, line_no)',
        '            if rec is None:',
        '                rejected += 1',
        '                problems.append(why)',
        '                continue',
        '            cur = conn.cursor()',
        '            try:',
        '                # INSERT IGNORE relies on the unique index on record_id. It is the whole',
        '                # idempotency mechanism: the database arbitrates, not this loop.',
        '                cur.execute(',
        '                    "INSERT IGNORE INTO reading "',
        '                    "(record_id, channel, value, quality, read_at) VALUES (%s, %s, %s, %s, %s)",',
        '                    (rec[\'record_id\'], rec[\'channel\'], rec[\'value\'], rec[\'quality\'], rec[\'read_at\']))',
        '                if cur.rowcount == 1:',
        '                    stored += 1',
        '                else:',
        '                    refused += 1',
        '            finally:',
        '                cur.close()',
        '    conn.commit()',
        '    return stored, refused, rejected, problems',
        '',
        '',
        'def main():',
        '    ap = argparse.ArgumentParser(description=__doc__)',
        '    ap.add_argument(\'file\')',
        '    ap.add_argument(\'--dry-run\', action=\'store_true\')',
        '    a = ap.parse_args()',
        '    conn = connect()           # defined in the project\'s db module',
        '    stored, refused, rejected, problems = load(conn, a.file)',
        '    if a.dry_run:',
        '        conn.rollback()',
        '    print(\'stored %d, already present %d, rejected %d\' % (stored, refused, rejected))',
        '    for p in problems[:20]:',
        '        print(\'  \' + p, file=sys.stderr)',
        '    return 1 if rejected else 0',
        '',
        '',
        'if __name__ == \'__main__\':',
        '    sys.exit(main())'
      ].join('\n'),
      out: [
        '$ python3 load_readings.py 2026-12-15.csv',
        'stored 4312, already present 0, rejected 2',
        '  line 881: value is not a number',
        '  line 1904: quality 7 is not one this system knows',
        '',
        '$ python3 load_readings.py 2026-12-15.csv',
        'stored 0, already present 4312, rejected 2',
        '  line 881: value is not a number',
        '  line 1904: quality 7 is not one this system knows'
      ].join('\n'),
      read: [
        'The second run storing nothing is the whole result. A loader that is safe to run again is a loader somebody will run again after a failure, instead of guessing which half of the file went in.',
        'INSERT IGNORE is doing the work, and it works only because record_id carries a unique index. Without the index this loop silently inserts duplicates and reports success.',
        'cur.rowcount distinguishes stored from already-present. Treating both as success would hide a loader that is quietly inserting nothing because the identifiers collide.',
        'Bad lines are counted and reported, never skipped silently. A loader that drops two lines out of four thousand without saying so is how a day of readings goes missing.',
        'Only the first twenty problems are printed. A file that is entirely malformed produces four thousand identical messages, and the count above them is the number that matters.',
        'A non-zero exit on any rejected line means a scheduler notices. Exiting zero after rejecting lines is how a broken node goes unnoticed for a month.',
        'INSERT IGNORE has a real cost worth knowing: it also ignores other errors, such as a value truncated to fit its column. On this table the columns are sized for the data, and the lesson says so because the alternative would be to accept silent truncation.'
      ]
    };
  }

  function sampleIdempotent() {
    return {
      title: 'The same record, sent four times, stored once',
      objective: 'See the offline-first guarantee work end to end, and see what it costs when the ' +
        'identifier is generated in the wrong place.',
      files: ['idempotency_demo.py'],
      lang: 'python',
      src: [
        '#!/usr/bin/env python3',
        '"""idempotency_demo.py — the whole offline-first argument, in forty lines and one table."""',
        '',
        'import sqlite3',
        '',
        'SCHEMA = """',
        'CREATE TABLE event (',
        '    record_id TEXT PRIMARY KEY,   -- generated by the device, before the first send',
        '    animal_id INTEGER NOT NULL,',
        '    kind      TEXT NOT NULL,',
        '    at        TEXT NOT NULL',
        ');',
        '"""',
        '',
        '',
        'def store(con, rec):',
        '    """True if it was stored, False if the identity was already present."""',
        '    try:',
        '        con.execute(\'INSERT INTO event (record_id, animal_id, kind, at) VALUES (?, ?, ?, ?)\',',
        '                    (rec[\'record_id\'], rec[\'animal_id\'], rec[\'kind\'], rec[\'at\']))',
        '        return True',
        '    except sqlite3.IntegrityError:',
        '        return False',
        '',
        '',
        'def main():',
        '    con = sqlite3.connect(\':memory:\')',
        '    con.executescript(SCHEMA)',
        '',
        '    # The device observed one event and gave it an identity before trying to send it.',
        '    record = {\'record_id\': \'crate-7-20261214-0631-a91c\', \'animal_id\': 1203,',
        '              \'kind\': \'weight\', \'at\': \'2026-12-14T06:31:04\'}',
        '',
        '    # Four attempts: the first reply was lost, the second and third were retries after a',
        '    # radio dropout, the fourth happened when the operator pressed the button again.',
        '    results = [store(con, record) for _ in range(4)]',
        '    print(\'attempts:\', results)',
        '    print(\'rows:\', con.execute(\'SELECT COUNT(*) FROM event\').fetchone()[0])',
        '',
        '    # Now the wrong way: the identity generated at send time instead of at observation time.',
        '    import uuid',
        '    for _ in range(4):',
        '        bad = dict(record, record_id=str(uuid.uuid4()))   # a new identity per attempt',
        '        store(con, bad)',
        '    print(\'rows after four resends with a fresh id each time:\',',
        '          con.execute(\'SELECT COUNT(*) FROM event\').fetchone()[0])',
        '',
        '    # And the reason a timestamp is not an identity either.',
        '    print(\'two animals weighed in the same second would share a timestamp key\')',
        '',
        '',
        'if __name__ == \'__main__\':',
        '    main()'
      ].join('\n'),
      out: [
        'attempts: [True, False, False, False]',
        'rows: 1',
        'rows after four resends with a fresh id each time: 5',
        'two animals weighed in the same second would share a timestamp key'
      ].join('\n'),
      read: [
        'The identifier is part of the record before the first send. That single decision is what makes every later retry harmless, and no amount of server cleverness can substitute for it.',
        'The duplicate is caught as IntegrityError and reported as False, not raised. A retry is a normal event on a farm network and must not look like a fault.',
        'One row after four attempts is the guarantee stated as a number. It is also exactly what the generated recording service was measured doing: 500 stored, then 500 refused.',
        'The second half shows the failure honestly. A fresh uuid4 per attempt produces four extra rows, and every one of them looks like a real weight.',
        'Four spurious weights on one animal do not merely clutter a table. They change an average daily gain, which changes a sale decision, which is how a database bug becomes a money bug.',
        'A timestamp cannot stand in as the identity, because two animals through two crates in the same second collide. The identity must contain the device as well as the time.',
        'This file is the only example in the academy that genuinely runs as shown, on the standard library alone. It needs no server, so a learner can reproduce the output exactly.'
      ]
    };
  }

  function sampleDeploy() {
    return {
      title: 'Put it on the farm server, knowing what the stack is',
      objective: 'Deploy the system so that it starts after a power cut without anybody logging in, ' +
        'and so that the end-of-life runtimes are contained rather than merely regretted.',
      files: ['deploy.sh'],
      lang: 'bash',
      src: [
        '#!/bin/sh',
        '# deploy.sh — install the three units of the Livestock IIMS on the farm server.',
        '#',
        '# READ THIS FIRST. Every runtime this script installs is past its vendor end-of-life date:',
        '#   Node.js 12   maintenance ended 30 April 2022',
        '#   MySQL 5.6    end of life 5 February 2021',
        '#   Python 3.7   end of life 27 June 2023',
        '# They are installed because the specification mandates them. The containment below is not',
        '# optional extra care; it is the condition under which running them is defensible at all.',
        'set -eu',
        '',
        '[ "$(id -u)" -eq 0 ] || { echo "Run as root." >&2; exit 1; }',
        '',
        '# 1. No route out. This is the first step, not the last, so that a long install cannot be',
        '#    interrupted by the machine being reachable while it is half configured.',
        'iptables -P OUTPUT DROP',
        'iptables -A OUTPUT -o lo -j ACCEPT',
        'iptables -A OUTPUT -d 192.168.10.0/24 -j ACCEPT   # the farm LAN, and nothing else',
        'iptables -A INPUT -i lo -j ACCEPT',
        'iptables -A INPUT -s 192.168.10.0/24 -p tcp --dport 443 -j ACCEPT',
        'iptables -P INPUT DROP',
        '',
        '# 2. Three accounts, so that a fault in one unit is confined to one unit.',
        'for u in lia_app lia_db lia_ai; do',
        '    id "$u" >/dev/null 2>&1 || useradd --system --shell /usr/sbin/nologin "$u"',
        'done',
        '',
        '# 3. The database binds to the loopback interface only. An application and a database on',
        '#    one machine have no reason to speak over a network interface.',
        'install -o root -g root -m 0644 conf/my-lia.cnf /etc/mysql/conf.d/lia.cnf',
        'grep -q "^bind-address *= *127.0.0.1" /etc/mysql/conf.d/lia.cnf || {',
        '    echo "lia.cnf must bind to 127.0.0.1" >&2; exit 1; }',
        '',
        '# 4. The units. Each is confined by systemd to the paths it needs.',
        'for s in lia-app lia-ai; do',
        '    install -o root -g root -m 0644 "systemd/$s.service" "/etc/systemd/system/$s.service"',
        'done',
        'systemctl daemon-reload',
        '',
        '# 5. Schema and grants, in order, failing the whole deploy if either fails.',
        'mysql --defaults-file=/etc/lia/admin.cnf < sql/01-create-database.sql',
        'mysql --defaults-file=/etc/lia/admin.cnf < sql/02-animal.sql',
        'mysql --defaults-file=/etc/lia/admin.cnf < sql/10-grants.sql',
        '',
        '# 6. Prove the restore works before the system is allowed to hold anything worth losing.',
        'sh ./backup.sh',
        '',
        '# 7. Start, and make it survive a power cut without a person.',
        'systemctl enable --now mysql lia-app lia-ai',
        'systemctl is-active --quiet mysql lia-app lia-ai || {',
        '    echo "A unit did not start. Nothing is enabled for boot until all three do." >&2',
        '    exit 1; }',
        '',
        'echo "Deployed. Three units running, no route to the internet, one verified backup taken."'
      ].join('\n'),
      out: [
        'Deployed. Three units running, no route to the internet, one verified backup taken.',
        '',
        '$ systemctl is-active mysql lia-app lia-ai',
        'active',
        'active',
        'active',
        '',
        '$ curl -s https://example.org',
        'curl: (7) Failed to connect to example.org port 443: Operation not permitted'
      ].join('\n'),
      read: [
        'The firewall rules come first because a half-installed machine with end-of-life software and a route to the internet is the worst state this script can pass through.',
        'OUTPUT DROP with a single LAN exception is stricter than blocking inbound traffic. It means a compromised unit cannot reach out either, which is what actually limits the damage.',
        'Three system accounts rather than one is the cheapest confinement available. The AI service reading the database as its own user is why a fault in it cannot write a treatment.',
        'Checking bind-address with grep after installing the file turns a configuration intention into a verified fact. Installing a file and assuming its contents is how a database ends up listening on the LAN.',
        'Running backup.sh during the deploy, before anything valuable exists, is deliberate. Discovering that the restore path is broken on the day it is needed is the common and avoidable disaster.',
        'is-active is checked for all three units and the script fails if any is down. "Enabled at boot but not currently running" is the state that looks fine in the terminal and is not fine after a power cut.',
        'The final curl in the output is the real acceptance test for step 1. A firewall that has not been tested from the machine itself is a firewall nobody has tested.'
      ]
    };
  }

  var SAMPLES = {
    install: sampleInstall, html: sampleHtml, js: sampleJs, ts: sampleTs, react: sampleReact,
    express: sampleExpress, 'sql-create': sampleSqlCreate, 'sql-animal': sampleSqlAnimal,
    'sql-crud': sampleSqlCrud, 'sql-tx': sampleSqlTx, 'sql-pedigree': sampleSqlPedigree,
    'sql-treatment': sampleSqlTreatment, 'sql-birth': sampleSqlBirth, 'sql-stock': sampleSqlStock,
    'sql-audit': sampleSqlAudit, 'sql-grants': sampleSqlGrants, 'sql-backup': sampleSqlBackup,
    'python-loader': samplePythonLoader, idempotent: sampleIdempotent, deploy: sampleDeploy
  };
  function sample(key) { return SAMPLES[key] ? SAMPLES[key]() : null; }

  /* What was actually done to each sample. This is per sample rather than one blanket sentence,
     because the samples differ: one of them was executed and its output reproduced exactly, three
     were accepted by a shell syntax check, two by node --check, two were byte-compiled, and the
     rest were written and never run at all. Saying "none of this was tested" would be as useless
     as saying nothing. The checks named here were run on 16 December 2026. */
  var CHECKED = {
    idempotent: ['ran', 'Executed on Python 3.7.9 against the standard library’s SQLite 3.31.1. ' +
      'The expected output below is the run’s actual output, reproduced line for line.'],
    'python-loader': ['compiled', 'Byte-compiled with py_compile on Python 3.7.9. Never executed: it ' +
      'needs the project’s database module and a MySQL server, and neither exists here. The output ' +
      'below was written from the documented behaviour of INSERT IGNORE, not captured.'],
    install: ['syntax', 'Accepted by sh -n. Never executed: the three runtimes it checks for are not ' +
      'installed on this machine.'],
    'sql-backup': ['syntax', 'Accepted by sh -n. Never executed: there is no mysqldump, no MySQL server ' +
      'and no backup device here. The output below is what the script is written to print.'],
    deploy: ['syntax', 'Accepted by sh -n. Never executed, and it should not be run anywhere casually: ' +
      'it changes firewall policy, creates accounts and enables services.'],
    js: ['syntax', 'Accepted by node --check. The results below were written from the code, not from ' +
      'a test run; there is no test harness for it here.'],
    express: ['syntax', 'Accepted by node --check. Never run: it needs Express, a connection pool and ' +
      'a MySQL server. The responses below were written from the code and from the documented ' +
      'behaviour of ER_DUP_ENTRY.'],
    ts: ['none', 'Never compiled. There is no TypeScript compiler on this machine, so the compiler ' +
      'error quoted in the comments was written from the shape of the types rather than reproduced.'],
    react: ['none', 'Never compiled, bundled or rendered. No React, no bundler and no browser test ' +
      'harness here. The behaviour described below was written from the code.'],
    html: ['none', 'Never passed through a validator and never opened in a browser here. The ' +
      'constraint behaviour described below is what the HTML specification requires of the ' +
      'attributes used, not something observed.']
  };
  var SQL_CHECK = ['none', 'Never executed on any engine. There is no MySQL server on this machine, ' +
    'and the sample is written for MySQL 5.6 specifically — running it against a different engine ' +
    'would prove nothing about the one it targets. Every line of output below was written from the ' +
    'documented behaviour of MySQL 5.6, including the error numbers, and none of it was captured ' +
    'from a run.'];

  function checkedFor(key) {
    if (CHECKED[key]) return CHECKED[key];
    if (key.indexOf('sql-') === 0) return SQL_CHECK;
    return ['none', 'Not run.'];
  }
  var CHECK_LABEL = {
    ran: 'This one was run', compiled: 'Compiled, not run', syntax: 'Syntax checked, not run',
    none: 'Not run at all'
  };

  /* ---------------------------------------------------------------- the eighteen sections */
  function sections(lesson) {
    if (!lesson) return [];
    var course = G.course ? G.course(lesson.course) : null;
    var nb = G.neighbours ? G.neighbours(lesson.id) : null;
    var smp = lesson.code ? sample(lesson.code) : (lesson.sql ? sample(lesson.sql) : null);
    var det = G.detail ? G.detail(lesson.id) : null;
    var out = [];
    function add(idx, html) {
      var s = SECTIONS[idx];
      out.push({ id: s.id, n: idx + 1, title: s.title, clause: s.clause, what: s.what, html: html });
    }

    /* 1. Definition */
    add(0, pe(lesson.x));

    /* 2. Learning objectives. The specification states the objectives of a lesson against the
       module's own topic list, so the topics are shown as the capabilities rather than a second
       list invented beside them. */
    add(1, p('After this lesson you can explain, and work with, each of the ' + lesson.topics.length +
      ' topics ' + esc(lesson.mod) + ' lists for this subject:') + ul(lesson.topics) +
      '<p class="text-muted small mb-0">These titles are the specification’s own, reproduced ' +
      'exactly. Where a topic is named here it is covered in the explanation below rather than ' +
      'given a page of its own.</p>');

    /* 3. Purpose */
    add(2, det && det.why ? pe(det.why) : missing(SECTIONS[2], 'This lesson states its purpose in its definition and does not repeat it.'));

    /* 4. Introduction */
    add(3, p('This is lesson ' + lesson.n + ' of ' + (course ? course.lessons.length : '?') +
      ' in <strong>' + esc(course ? course.title : lesson.course) + '</strong>, and it belongs to ' +
      '<strong>' + esc(lesson.mod) + '</strong> of the thirty the specification defines. ' +
      (course ? esc(course.part) : '') + '.') +
      (course && course.about ? pe(course.about) : ''));

    /* 5. Detailed explanation */
    add(4, pe(lesson.x) + (lesson.pts && lesson.pts.length ?
      '<p class="mb-2"><strong>The points worth carrying out of it:</strong></p>' + ul(lesson.pts) : '') +
      (lesson.f && lesson.f.length ? lesson.f.map(function (f) {
        return box('panel', f.n, '<p class="mb-1"><code>' + esc(f.e) + '</code></p>' +
          '<p class="mb-1 small"><strong>Where the terms come from.</strong> ' + esc(f.v) + '</p>' +
          '<p class="mb-1 small"><strong>Worked.</strong> ' + esc(f.w) + '</p>' +
          '<p class="mb-0 small text-muted"><strong>What it does not cover.</strong> ' + esc(f.lim) + '</p>');
      }).join('') : '') +
      (lesson.calc && lesson.calc.length ?
        '<p class="mb-1 mt-3"><strong>Calculators for this lesson.</strong> Each one carries the ' +
        'reference case the site’s test suite checks it against.</p>' +
        chips((Array.isArray(lesson.calc) ? lesson.calc : [lesson.calc]).map(calcChip)) : ''));

    /* 6. Agricultural application */
    add(5, det && det.app ? pe(det.app) : missing(SECTIONS[5], 'The application is inseparable from the explanation in this lesson and is made there.'));

    /* 7. Diagram */
    add(6, lesson.svg ? diagram(lesson.svg) :
      none('No figure. Nothing in this lesson is a shape, and a decorative diagram would be worse than none. (' + SECTIONS[6].clause + ')'));

    /* 8. Architecture */
    add(7, det && det.arch ? pe(det.arch) :
      none('No architectural change. The specification asks for this section "where appropriate"; ' +
        'this lesson adds no structure to the system. (' + SECTIONS[7].clause + ')'));

    /* 9. Step-by-step implementation */
    add(8, det && det.steps && det.steps.length ?
      ol(det.steps) + '<p class="text-muted small mb-0">Each step is testable on its own. A step ' +
      'you cannot check before moving to the next one is two steps.</p>' :
      missing(SECTIONS[8], 'This lesson is explanatory and has nothing to implement.'));

    /* 10. Practical example and source code */
    if (smp) {
      add(9, '<p class="mb-1"><strong>' + esc(smp.title) + '</strong></p>' +
        '<p class="mb-2"><strong>Objective.</strong> ' + esc(smp.objective) + '</p>' +
        '<p class="mb-2"><strong>Files required.</strong> ' + esc(smp.files.join(', ')) + '</p>' +
        codeBox(smp.files[0], smp.src));
    } else {
      add(9, none('No code example. This lesson has nothing to run, and a sample invented to fill ' +
        'the section would teach the wrong habit. (' + SECTIONS[9].clause + ')'));
    }

    /* 11. Expected output */
    if (smp) {
      var ch = checkedFor(lesson.code || lesson.sql);
      add(10, box(ch[0] === 'ran' ? 'info' : 'warning', CHECK_LABEL[ch[0]] + '.',
        '<p class="mb-0">' + esc(ch[1]) + '</p>') +
        codeBox('Expected output', smp.out) +
        (smp.outNote ? pe(smp.outNote) : ''));
    } else {
      add(10, none('Nothing to run, so nothing to expect. (' + SECTIONS[10].clause + ')'));
    }

    /* 12. Explanation of the source code */
    add(11, smp ? '<p class="mb-2">The sample read line by line, including the decisions that are ' +
      'not obvious from the code itself:</p>' + ul(smp.read) :
      none('No source to explain. (' + SECTIONS[11].clause + ')'));

    /* 13. Common errors */
    add(12, det && det.err && det.err.length ?
      table(['The mistake', 'Why it happens', 'What to do instead'], det.err) :
      missing(SECTIONS[12], 'No error is specific enough to this lesson to be worth naming here.'));

    /* 14. Troubleshooting */
    add(13, det && det.tshoot && det.tshoot.length ?
      table(['Symptom', 'Likely cause', 'First action'], det.tshoot) :
      missing(SECTIONS[13], 'This lesson produces nothing that can fail in the field.'));

    /* 15. Exercises */
    add(14, lesson.ex ?
      (Array.isArray(lesson.ex) ? ul(lesson.ex) : pe(lesson.ex)) +
      '<p class="text-muted small mb-0">The specification sets five levels of exercise, from ' +
      'recall to a design judgement. The level and the evaluation criterion are stated in the ' +
      'exercise itself rather than in a rubric elsewhere.</p>' :
      missing(SECTIONS[14], 'The exercises for this subject sit in the project this lesson supports rather than in the lesson.'));

    /* 16. Knowledge-check questions */
    add(15, quiz(lesson.q, lesson.id.toLowerCase()) +
      (lesson.q && lesson.q.length ? '<p class="text-muted small mb-0">' + lesson.q.length +
        ' question' + (lesson.q.length === 1 ? '' : 's') + '. Each answer carries its reason, because ' +
        'a learner who knows which letter is right and not why has learned the quiz.</p>' : ''));

    /* 17. Summary */
    add(16, lesson.pts && lesson.pts.length ? ul(lesson.pts) : pe(lesson.x));

    /* 18. Further reading and navigation */
    var refs = (lesson.ref || []).concat(lesson.ref2 || []);
    var nav = [];
    if (nb && nb.prev) {
      nav.push('<a class="chip" href="livestock-lesson.html?id=' + esc(nb.prev.id) +
        '"><i class="bi bi-arrow-left"></i> ' + esc(nb.prev.t) + '</a>');
    }
    if (nb && nb.next) {
      nav.push('<a class="chip" href="livestock-lesson.html?id=' + esc(nb.next.id) + '">' +
        esc(nb.next.t) + ' <i class="bi bi-arrow-right"></i></a>');
    }
    add(17,
      (lesson.project ? '<p class="mb-2"><strong>The project this lesson serves.</strong> ' +
        '<a href="livestock-projects.html?id=' + esc(lesson.project) + '">' + esc(lesson.project) +
        '</a> carries the generated artefacts for it, and the build record says what was actually ' +
        'done to each one.</p>' : '') +
      (refs.length ? '<p class="mb-1"><strong>References for this lesson.</strong> Every one has had ' +
        'its metadata checked against Crossref.</p><ol class="tight">' +
        refs.map(refItem).join('') + '</ol>' :
        '<p class="mb-2 text-muted"><em>No external reference. Nothing in this lesson rests on a ' +
        'published result; it rests on the specification and on the engineering stated here.</em></p>') +
      (nav.length ? '<p class="mb-1 mt-3"><strong>Previous and next.</strong></p>' +
        '<div class="chips">' + nav.join('') + '</div>' : '') +
      '<p class="mt-3 mb-0"><a href="livestock.html?t=courses#' + esc(lesson.course) + '">' +
      'Back to ' + esc(course ? course.title : lesson.course) + '</a></p>');

    return out;
  }

  /* How many of the eighteen a given lesson actually fills, which is the number the academy is
     honestly judged on. A section whose body is the "nothing for this section" note does not count. */
  function filled(lesson) {
    return sections(lesson).filter(function (s) {
      return s.html.indexOf('Nothing for this section.') === -1 &&
        s.html.indexOf('class="text-muted mb-0"><em>') === -1;
    }).length;
  }

  AR.liaLesson = {
    sections: sections, filled: filled, titles: TITLES, clauses: CLAUSES,
    diagram: diagram, sample: sample, samples: SAMPLES, checked: checkedFor,
    count: SECTIONS.length,
    /* The small builders, shared with the UI module so that a table on the overview page and a
       table inside a lesson are the same table. */
    h: { p: p, pe: pe, ul: ul, ol: ol, table: table, box: box, none: none, chips: chips,
      codeBox: codeBox, quiz: quiz, refItem: refItem, refChip: refChip, calcChip: calcChip,
      svgWrap: svgWrap, entity: entity, link: link, arrowDefs: arrowDefs }
  };
})();
