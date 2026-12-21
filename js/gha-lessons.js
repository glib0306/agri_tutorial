/* AgroRobot Academy — Greenhouse IIMS Academy lesson renderer.

   The specification states its lesson structure twice and the two statements are not the same
   list. Section 2.1 gives fourteen items; section 2.2 gives twelve. Six appear in both under
   different names, and each list asks for things the other does not: §2.1 alone asks for
   illustrations and photographs, a quiz, downloadable resources, related lessons and advanced
   references, while §2.2 alone asks for engineering theory, components and materials and a
   lesson summary.

   Satisfying one list and quietly dropping the other would have been easy and would have broken
   the document. This renderer builds the union: eighteen sections, in the order given by
   AR.gha.structure, each one labelled in the section rail with the clause it comes from.

   One of the eighteen is permanently empty and says so. Section 7 asks for illustrations and
   photographs; this site has no photographs of a greenhouse, because it has never been inside
   one, and a stock image would be a picture of somebody else house presented as evidence. The
   section states that in one line rather than being filled or dropped.

   Where any other section genuinely has nothing — no diagram carries its idea, no materials
   belong to it — it says so in one line and names the clause that asked for it. Padding eighteen
   sections with filler would be a worse failure than a short lesson, and harder to spot.

   Exposes AR.ghaLesson = { sections, titles, clauses, diagram, diagramKinds, filled, h }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.gha;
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
  /* The lesson tables escape every cell, which is what a table of prose wants. Where a cell has
     to carry a link or a code span the caller passes { raw: html } instead, so the escaping is
     opted out of deliberately and visibly rather than by accident. */
  function cell(c) {
    if (c && typeof c === 'object' && c.raw !== undefined) return c.raw;
    if (c && typeof c === 'object' && c.code !== undefined) return '<code>' + esc(c.code) + '</code>';
    return esc(c);
  }
  function table(head, rows) {
    if (!rows || !rows.length) return '';
    return '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr>' +
      head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + cell(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function box(kind, title, body) {
    return '<div class="' + kind + '"><strong>' + esc(title) + '</strong> ' + body + '</div>';
  }
  function none(text) { return '<p class="text-muted mb-0"><em>' + esc(text) + '</em></p>'; }
  function chips(items) {
    if (!items || !items.length) return '';
    return '<div class="chips">' + items.join('') + '</div>';
  }
  function calcChip(id) {
    var c = AR.calc && AR.calc.get ? AR.calc.get(id) : null;
    if (!c) return '<span class="chip">' + esc(id) + '</span>';
    return '<a class="chip" href="tools.html#calc-' + esc(id) + '"><i class="bi bi-calculator"></i> ' +
      esc(c.title) + '</a>';
  }
  /* The reference records carry the fields the catalogue lookup returned: a authors, y year,
     t title, j journal or publisher, v volume, p pages, doi, kind. Four of the dissertations came
     back with no year at all, which is recorded as 0; a zero is not printed as a year, and the
     line says the catalogue did not give one rather than inventing a date. */
  function refItem(id) {
    var r = G.ref ? G.ref(id) : null;
    if (!r) return '<li>' + esc(id) + '</li>';
    return '<li>' + esc(r.a ? r.a + ', ' : '') + '<em>' + esc(r.t) + '</em>' +
      (r.j ? ', ' + esc(r.j) : '') + (r.v ? ' ' + esc(r.v) : '') +
      (r.p ? ', ' + esc(r.p) : '') + (r.y ? ', ' + esc(r.y) : '') +
      (r.doi ? '. DOI <code>' + esc(r.doi) + '</code>' : '') +
      '<br><span class="text-muted small">' + esc(r.kind || 'reference') +
      (r.y ? '' : ', year not given by the catalogue') + '</span></li>';
  }
  function quiz(qs, idBase) {
    if (!qs || !qs.length) return none('No quiz for this lesson.');
    return qs.map(function (q, i) {
      var name = idBase + '-q' + i;
      var opts = q.o.map(function (o, j) {
        return '<div class="form-check"><input class="form-check-input" type="radio" name="' + name +
          '" id="' + name + '-' + j + '" value="' + j + '"><label class="form-check-label" for="' +
          name + '-' + j + '">' + esc(o) + '</label></div>';
      }).join('');
      return '<div class="panel" data-quiz="' + name + '" data-answer="' + q.a + '">' +
        '<p class="mb-2"><strong>' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>' + opts +
        '<button class="btn btn-sm btn-outline-primary mt-2" data-quiz-check="' + name + '">Check</button>' +
        '<div class="mt-2 small d-none" data-quiz-why="' + name + '"><strong>Answer:</strong> ' +
        esc(q.o[q.a]) + '. ' + esc(q.why) + '</div></div>';
    }).join('');
  }

  /* ---------------------------------------------------------------- the eighteen sections */
  var SECTIONS = (G.structure || []).map(function (r) {
    return { id: r[0], title: r[1], clause: r[2], what: r[3] };
  });
  var TITLES = SECTIONS.map(function (s) { return s.title; });
  var CLAUSES = {};
  SECTIONS.forEach(function (s) { CLAUSES[s.id] = s.clause; });

  /* A section with nothing honest to put in it. The clause is named so that a reader can see what
     was asked for and judge the absence, instead of meeting a paragraph of filler. */
  function missing(sec, why) {
    return box('note', 'Nothing for this section.',
      '<p class="mb-0">' + esc(why) + ' The clause that asks for it is ' + esc(sec.clause) +
      ', and this lesson carries no material for it. It is left empty rather than filled.</p>');
  }

  /* ---------------------------------------------------------------- figure toolkit.
     Forty-five figures are asked for, one per lesson, and forty-five hand-cut drawings would
     have been forty-five chances to draw something that contradicts the text. So the shapes that
     recur — a layered stack, a chain of stages, a set of compared columns, a bar chart, a plotted
     curve, an entity sketch, a closed loop — are generators, fed from the same numbers the lesson
     states. Where a figure is a real sketch of a real thing, a footing section, a single-line
     diagram, a bus topology, it is drawn by hand, because a generator would only blur it.

     Every curve that can be computed is computed here, at render time, from the published
     relation, not traced from a picture. Where a figure carries numbers that are chosen for
     illustration rather than measured, the caption says so in those words. */

  var PAL = ['#0ea5e9', '#6366f1', '#8b5cf6', '#059669', '#d97706', '#dc2626', '#0891b2', '#7c3aed'];

  function svgWrap(viewBox, label, title, body, caption) {
    return '<div class="panel"><svg viewBox="' + viewBox + '" role="img" aria-label="' + esc(label) +
      '" style="max-width:100%;height:auto"><title>' + esc(title) + '</title>' + body + '</svg>' +
      (caption ? '<p class="text-muted small mb-0 mt-2">' + esc(caption) + '</p>' : '') + '</div>';
  }
  function arrowDefs(id, op) {
    return '<defs><marker id="' + id + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" ' +
      'markerHeight="5" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" ' +
      'fill-opacity="' + (op || 0.55) + '"/></marker></defs>';
  }
  function tx(x, y, s, size, weight, colour, anchor) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '"' +
      (weight ? ' font-weight="' + weight + '"' : '') +
      ' fill="' + (colour || 'currentColor') + '"' +
      (colour ? '' : ' fill-opacity="0.85"') +
      (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, colour, fillOp, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' +
      (rx === undefined ? 6 : rx) + '" fill="' + colour + '" fill-opacity="' + (fillOp === undefined ? 0.12 : fillOp) +
      '" stroke="' + colour + '" stroke-width="1.4"/>';
  }
  function line(x1, y1, x2, y2, colour, w, dash) {
    return '<path d="M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + '" stroke="' + (colour || 'currentColor') +
      '" stroke-opacity="' + (colour ? 1 : 0.5) + '" stroke-width="' + (w || 1.3) + '" fill="none"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function arrow(x1, y1, x2, y2, mk, colour, w) {
    return '<path d="M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + '" stroke="' + (colour || 'currentColor') +
      '" stroke-opacity="' + (colour ? 0.9 : 0.5) + '" stroke-width="' + (w || 1.4) +
      '" fill="none" marker-end="url(#' + mk + ')"/>';
  }
  /* Wrap a sentence to a width in characters, so a long label inside a box does not run out of it.
     The figures are read at many widths and SVG text does not wrap by itself. */
  function wrap(s, n) {
    var words = String(s).split(' '), out = [], cur = '';
    words.forEach(function (w) {
      if (!cur.length) cur = w;
      else if ((cur + ' ' + w).length <= n) cur += ' ' + w;
      else { out.push(cur); cur = w; }
    });
    if (cur.length) out.push(cur);
    return out;
  }
  function lines(x, y, s, n, size, dy, colour) {
    return wrap(s, n).map(function (l, i) {
      return tx(x, y + i * (dy || 13), l, size || 10.5, null, colour);
    }).join('');
  }

  /* A layered stack, bottom row last. rows = [name, detail] */
  function stack(rows, opts) {
    opts = opts || {};
    var w = 600, h = opts.h || 50, gap = 9, body = [];
    rows.forEach(function (r, i) {
      var c = PAL[i % PAL.length], y = 8 + i * (h + gap);
      body.push(rect(8, y, w - 16, h, c, 0.12, 7));
      body.push(tx(22, y + 21, r[0], 13, 600, c));
      body.push(tx(22, y + 38, r[1], 10.5));
    });
    return svgWrap('0 0 ' + w + ' ' + (8 + rows.length * (h + gap)), opts.label, opts.title,
      body.join(''), opts.caption);
  }

  /* A chain of stages, left to right, wrapped into rows of `per`. nodes = [name, detail] */
  function chain(nodes, opts) {
    opts = opts || {};
    var per = opts.per || 4, bw = opts.bw || 132, bh = opts.bh || 74, gx = 26, gy = 30;
    var w = per * bw + (per - 1) * gx + 16, body = [arrowDefs('ghaA')];
    var rows = Math.ceil(nodes.length / per);
    nodes.forEach(function (nd, i) {
      var r = Math.floor(i / per), c = i % per;
      var x = 8 + c * (bw + gx), y = 8 + r * (bh + gy), col = PAL[i % PAL.length];
      body.push(rect(x, y, bw, bh, col, 0.12, 7));
      body.push(tx(x + 9, y + 18, nd[0], 11.5, 700, col));
      body.push(lines(x + 9, y + 34, nd[1], 20, 9.5, 11));
      if (i < nodes.length - 1) {
        if (c < per - 1) body.push(arrow(x + bw + 3, y + bh / 2, x + bw + gx - 3, y + bh / 2, 'ghaA'));
        else body.push('<path d="M ' + (x + bw / 2) + ' ' + (y + bh + 3) + ' v ' + (gy - 10) +
          ' H ' + (8 + bw / 2) + ' v ' + 7 + '" stroke="currentColor" stroke-opacity="0.5" ' +
          'stroke-width="1.4" fill="none" marker-end="url(#ghaA)"/>');
      }
    });
    if (opts.back) {
      var yb = 8 + rows * (bh + gy) - gy + 6;
      body.push('<path d="M ' + (8 + (Math.min(nodes.length, per) - 1) * (bw + gx) + bw / 2) + ' ' + yb +
        ' v 16 H ' + (8 + bw / 2) + ' v -10" stroke="currentColor" stroke-opacity="0.45" ' +
        'stroke-width="1.3" stroke-dasharray="5 4" fill="none" marker-end="url(#ghaA)"/>');
      body.push(tx(w / 2, yb + 30, opts.back, 10, null, null, 'middle'));
      yb += 36;
    }
    var hh = 8 + rows * (bh + gy) - gy + 8 + (opts.back ? 40 : 0);
    return svgWrap('0 0 ' + w + ' ' + hh, opts.label, opts.title, body.join(''), opts.caption);
  }

  /* Columns compared side by side. groups = {title, items:[...]} */
  function cols(groups, opts) {
    opts = opts || {};
    var cw = opts.cw || 150, gx = 14, maxItems = 0;
    groups.forEach(function (g) { if (g.items.length > maxItems) maxItems = g.items.length; });
    var rowsTall = 0;
    groups.forEach(function (g) {
      var t = 0; g.items.forEach(function (it) { t += wrap(it, 22).length; });
      if (t > rowsTall) rowsTall = t;
    });
    var h = 34 + rowsTall * 13 + maxItems * 5 + 10;
    var body = [];
    groups.forEach(function (g, i) {
      var c = PAL[i % PAL.length], x = 8 + i * (cw + gx);
      body.push(rect(x, 8, cw, h, c, 0.09, 7));
      body.push(tx(x + 9, 26, g.title, 11.5, 700, c));
      var y = 44;
      g.items.forEach(function (it) {
        var ls = wrap(it, 22);
        body.push('<circle cx="' + (x + 12) + '" cy="' + (y - 4) + '" r="2.2" fill="' + c + '"/>');
        ls.forEach(function (l, k) { body.push(tx(x + 20, y + k * 13, l, 9.8)); });
        y += ls.length * 13 + 5;
      });
    });
    return svgWrap('0 0 ' + (8 + groups.length * (cw + gx)) + ' ' + (h + 16), opts.label, opts.title,
      body.join(''), opts.caption);
  }

  /* Horizontal bars. rows = [label, value, shown] */
  function barsH(rows, opts) {
    opts = opts || {};
    var max = 0;
    rows.forEach(function (r) { if (r[1] > max) max = r[1]; });
    var lw = opts.lw || 180, bw = 300, bh = 20, gap = 10, body = [];
    rows.forEach(function (r, i) {
      var y = 14 + i * (bh + gap), c = PAL[i % PAL.length];
      body.push(tx(lw - 8, y + 14, r[0], 10.5, null, null, 'end'));
      body.push(rect(lw, y, bw, bh, 'currentColor', 0.05, 3));
      body.push(rect(lw, y, Math.max(2, bw * (r[1] / max)), bh, c, 0.55, 3));
      body.push(tx(lw + bw + 8, y + 14, r[2], 10.5, 600, c));
    });
    return svgWrap('0 0 ' + (lw + bw + 110) + ' ' + (14 + rows.length * (bh + gap) + 10), opts.label,
      opts.title, body.join(''), opts.caption);
  }

  /* An xy plot. series = {name, pts:[[x,y]], colour, dash} */
  function plot(series, opts) {
    var W = opts.w || 560, H = opts.h || 290, L = 62, R = 18, T = 16, B = 46;
    var x0 = opts.x0, x1 = opts.x1, y0 = opts.y0, y1 = opts.y1;
    function px(x) { return L + (x - x0) / (x1 - x0) * (W - L - R); }
    function py(y) { return H - B - (y - y0) / (y1 - y0) * (H - T - B); }
    var body = [rect(L, T, W - L - R, H - T - B, 'currentColor', 0.03, 3)];
    (opts.xticks || []).forEach(function (t) {
      body.push(line(px(t), T, px(t), H - B, null, 0.8, '3 4'));
      body.push(tx(px(t), H - B + 16, String(t), 10, null, null, 'middle'));
    });
    (opts.yticks || []).forEach(function (t) {
      body.push(line(L, py(t), W - R, py(t), null, 0.8, '3 4'));
      body.push(tx(L - 8, py(t) + 4, String(t), 10, null, null, 'end'));
    });
    body.push(tx(L + (W - L - R) / 2, H - 8, opts.xlabel, 10.5, 600, null, 'middle'));
    body.push('<text x="14" y="' + (T + (H - T - B) / 2) + '" font-size="10.5" font-weight="600" ' +
      'fill="currentColor" fill-opacity="0.85" text-anchor="middle" transform="rotate(-90 14 ' +
      (T + (H - T - B) / 2) + ')">' + esc(opts.ylabel) + '</text>');
    series.forEach(function (s, i) {
      var c = s.colour || PAL[i % PAL.length];
      body.push('<polyline points="' + s.pts.map(function (p) {
        return px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1);
      }).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="1.9"' +
        (s.dash ? ' stroke-dasharray="' + s.dash + '"' : '') + '/>');
      if (s.name) {
        var last = s.pts[s.pts.length - 1];
        body.push(tx(Math.min(px(last[0]) + 5, W - R - 2), py(last[1]) + 3, s.name, 9.8, 600, c,
          px(last[0]) > W - R - 60 ? 'end' : null));
      }
    });
    (opts.marks || []).forEach(function (m) {
      body.push('<circle cx="' + px(m[0]) + '" cy="' + py(m[1]) + '" r="3.4" fill="' + (m[3] || '#dc2626') + '"/>');
      body.push(tx(px(m[0]) + 7, py(m[1]) - 6, m[2], 9.8, 600, m[3] || '#dc2626'));
    });
    return svgWrap('0 0 ' + W + ' ' + H, opts.label, opts.title, body.join(''), opts.caption);
  }

  /* Entity sketch, for the schema figures. */
  function entity(x, y, name, fields, colour, w) {
    w = w || 148;
    var h = 24 + fields.length * 14;
    var o = [rect(x, y, w, h, colour, 0.08, 6), tx(x + 9, y + 17, name, 11, 700, colour)];
    fields.forEach(function (f, i) { o.push(tx(x + 9, y + 32 + i * 14, f, 9.6)); });
    return o.join('');
  }

  /* A closed loop of stages, drawn round an ellipse. */
  function loop(nodes, opts) {
    opts = opts || {};
    var W = 560, H = opts.h || 300, cx = W / 2, cy = H / 2, rx = 200, ry = H / 2 - 54;
    var body = [arrowDefs('ghaL'), '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
      '" fill="none" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.4"/>'];
    var n = nodes.length;
    nodes.forEach(function (nd, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      var x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
      var c = PAL[i % PAL.length], bw = 126, bh = 48;
      body.push(rect(x - bw / 2, y - bh / 2, bw, bh, c, 0.14, 7));
      body.push(tx(x, y - 4, nd[0], 10.8, 700, c, 'middle'));
      wrap(nd[1], 20).slice(0, 2).forEach(function (l, k) {
        body.push(tx(x, y + 10 + k * 11, l, 9, null, null, 'middle'));
      });
      var a2 = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n;
      var mx = cx + rx * Math.cos(a2) * 1.0, my = cy + ry * Math.sin(a2) * 1.0;
      var a3 = -Math.PI / 2 + (i + 0.62) * 2 * Math.PI / n;
      body.push(arrow(mx, my, cx + rx * Math.cos(a3), cy + ry * Math.sin(a3), 'ghaL'));
    });
    if (opts.middle) {
      body.push(tx(cx, cy - 6, opts.middle[0], 11.5, 700, null, 'middle'));
      wrap(opts.middle[1], 30).forEach(function (l, k) {
        body.push(tx(cx, cy + 12 + k * 12, l, 9.8, null, null, 'middle'));
      });
    }
    return svgWrap('0 0 ' + W + ' ' + H, opts.label, opts.title, body.join(''), opts.caption);
  }

  /* ---------------------------------------------------------------- the forty-five figures */

  /* The saturation vapour pressure used by the VPD figure is the same Buck relation the
     calculators use, evaluated here rather than traced, so the curve and the calculator cannot
     drift apart. */
  function svp(t) { return 0.61121 * Math.exp((18.678 - t / 234.5) * (t / (257.14 + t))); }

  var D = {};

  D.layers = function () {
    return stack([
      ['Presentation', 'Browser, the terminal by the door, the printed irrigation sheet'],
      ['Application', 'Climate, irrigation, fertigation, crop, labour, energy, inventory'],
      ['Service', 'Setpoint rules, interlocks, alarms, reports, advisory models'],
      ['Data', 'One house, zones, sensors, readings, setpoints, events, audit trail'],
      ['Acquisition and actuation', 'Air and root-zone sensors, weather mast, valves, vents, screens, pumps']
    ], {
      title: 'The five layers a greenhouse management system is built from',
      label: 'Five stacked layers, from acquisition and actuation at the bottom to presentation at the top.',
      caption: 'The whole academy is one pass up this stack. Courses 1 to 3 build the house, 4 to 6 the ' +
        'processes inside it, 7 the bottom layer, 8 the three above it and 9 the operation of the whole.'
    });
  };

  D.photo = function () {
    /* A rectangular hyperbola, the standard light-response form: A = (Amax x alpha x I) /
       (Amax + alpha x I) - Rd. The parameters below are illustrative values of the right order
       for a glasshouse tomato leaf, not a measurement of any plant. */
    var Amax = 28, alpha = 0.055, Rd = 1.5, pts = [];
    for (var i = 0; i <= 60; i++) {
      var I = i * 30;
      pts.push([I, (Amax * alpha * I) / (Amax + alpha * I) - Rd]);
    }
    var comp = Rd / (alpha - Rd * alpha / Amax);
    return plot([{ name: 'Net assimilation', pts: pts }], {
      x0: 0, x1: 1800, y0: -4, y1: 30,
      xticks: [0, 300, 600, 900, 1200, 1500, 1800], yticks: [-4, 0, 7, 14, 21, 28],
      xlabel: 'PAR incident on the leaf (micromol per square metre per second)',
      ylabel: 'Net CO2 uptake (micromol per m2 per s)',
      marks: [[Math.round(comp), 0, 'light compensation point, about ' + Math.round(comp)],
        [1500, (Amax * alpha * 1500) / (Amax + alpha * 1500) - Rd, 'near saturation']],
      title: 'The light response of a leaf, and why more lamp is not always more crop',
      label: 'A saturating curve of net CO2 uptake against incident light, crossing zero at the ' +
        'compensation point and flattening above about 1000 micromol per square metre per second.',
      caption: 'Curve computed from the rectangular hyperbola with illustrative parameters, Amax 28, ' +
        'alpha 0.055, dark respiration 1.5. It is the shape that is being taught, not these numbers: ' +
        'below the compensation point the crop loses carbon, and above saturation extra light is paid ' +
        'for and not used.'
    });
  };

  D.structures = function () {
    return cols([
      { title: 'Single tunnel', items: ['Span 6 to 9 m, gutter 0 m', 'Arches on hoops, no gutter',
        'Film cover, 2 to 4 years', 'Natural ventilation by roll-up sides', 'Lowest cost per square metre',
        'Poor at shedding snow'] },
      { title: 'Multi-span tunnel', items: ['Span 8 to 9.6 m, gutter 3 to 4.5 m', 'Bays joined at a gutter',
        'Film or sheet cover', 'Roof vents plus side vents', 'Buried gutters collect water and snow',
        'Needs a drained gutter line'] },
      { title: 'Venlo glasshouse', items: ['Span 3.2, 4.0 or 4.8 m', 'Gutter 4 to 7 m',
        'Single glass on a light truss', 'Continuous ridge vents', 'Highest transmission',
        'Highest cost and the heaviest frame'] },
      { title: 'Covering materials', items: ['PE film about 85 to 90 per cent transmission',
        'Twin-wall polycarbonate about 80', 'Horticultural glass about 90', 'Diffuse glass scatters light',
        'Film is replaced, glass is cleaned', 'Cover choice fixes the frame load'] }
    ], {
      title: 'Three structures and the covers they carry',
      label: 'Four compared columns: single tunnel, multi-span tunnel, Venlo glasshouse and covering materials.',
      caption: 'Spans and transmissions are the ranges stated in the course references. A structure is ' +
        'chosen by the cover it must carry and the climate it must survive, not by its appearance.'
    });
  };

  D.systems = function () {
    return cols([
      { title: 'Soil', items: ['Crop roots in the native profile', 'Buffers water and nutrients',
        'Cheapest to start', 'Cannot be reset between crops', 'Soil-borne disease accumulates'] },
      { title: 'Hydroponic', items: ['Roots in an inert medium or in solution',
        'Nutrition fully controlled', 'Drain can be measured and recycled',
        'No buffer, a dosing fault reaches the crop in minutes', 'Needs power to stay alive'] },
      { title: 'Aeroponic', items: ['Roots in air, misted on a cycle', 'Highest oxygen at the root',
        'Smallest water inventory', 'A blocked nozzle is a dead root in hours',
        'Least forgiving of a control fault'] },
      { title: 'Aquaponic', items: ['Fish waste nitrified into plant feed', 'Two living systems on one loop',
        'Nutrient ratio set by the fish, not by you', 'No acid or pesticide the fish cannot survive',
        'Hardest to balance'] }
    ], {
      title: 'Four production systems, by where the root sits and who controls the feed',
      label: 'Four compared columns: soil, hydroponic, aeroponic and aquaponic production.',
      caption: 'Reading down the columns, control and risk rise together. Every step away from soil ' +
        'buys precision and spends buffer, and the buffer is what keeps a crop alive through a fault.'
    });
  };

  D.layout = function () {
    /* A footprint drawn to scale: a 30 m by 30 m block of four 7.5 m bays with a head house. */
    var body = [], sx = 14, ox = 40, oy = 40;
    body.push(rect(ox, oy, 30 * sx, 30 * sx, '#0ea5e9', 0.05, 4));
    for (var b = 0; b < 4; b++) {
      body.push(rect(ox + b * 7.5 * sx + 3, oy + 3, 7.5 * sx - 6, 30 * sx - 6, '#059669', 0.07, 3));
      body.push(tx(ox + b * 7.5 * sx + 7.5 * sx / 2, oy + 22, 'bay ' + (b + 1), 10.5, 600, '#059669', 'middle'));
      body.push(tx(ox + b * 7.5 * sx + 7.5 * sx / 2, oy + 36, '7.5 m span', 9.5, null, null, 'middle'));
      for (var r = 0; r < 5; r++) {
        var rx2 = ox + b * 7.5 * sx + 12 + r * 24;
        body.push(line(rx2, oy + 52, rx2, oy + 30 * sx - 40, '#059669', 1.1));
      }
    }
    body.push(rect(ox, oy + 30 * sx + 10, 30 * sx, 58, '#d97706', 0.12, 4));
    body.push(tx(ox + 10, oy + 30 * sx + 30, 'Head house: sorting, cold room, dosing room, switchboard', 10.5, 600, '#d97706'));
    body.push(tx(ox + 10, oy + 30 * sx + 48, 'Served by the same path the crop leaves on, 2.5 m wide, hard surfaced', 9.8));
    body.push(line(ox, oy - 14, ox + 30 * sx, oy - 14, null, 1.2));
    body.push(tx(ox + 30 * sx / 2, oy - 20, '30.0 m, four bays of 7.5 m', 10, 600, null, 'middle'));
    body.push('<text x="22" y="' + (oy + 30 * sx / 2) + '" font-size="10" font-weight="600" ' +
      'fill="currentColor" fill-opacity="0.85" text-anchor="middle" transform="rotate(-90 22 ' +
      (oy + 30 * sx / 2) + ')">30.0 m along the ridge</text>');
    body.push(tx(ox + 30 * sx + 12, oy + 20, 'N', 13, 700, '#dc2626'));
    body.push(arrow(ox + 30 * sx + 16, oy + 46, ox + 30 * sx + 16, oy + 24, 'ghaA', '#dc2626'));
    body.push(arrowDefs('ghaA'));
    return svgWrap('0 0 ' + (ox + 30 * sx + 40) + ' ' + (oy + 30 * sx + 80),
      'A 900 square metre footprint of four 7.5 metre bays with crop rows, a head house below and a ' +
      'north arrow, the ridge running north to south.',
      'A 900 square metre footprint, drawn to scale',
      body.join(''),
      'Drawn at 14 pixels to the metre from the worked footprint in this course. The ridge runs ' +
      'north to south so that the shadow of each truss sweeps across the crop instead of standing ' +
      'on one row all day.');
  };

  D.site = function () {
    return stack([
      ['Climate', 'Design wind speed, snow load, design minimum, monthly radiation, frost dates'],
      ['Water', 'Source, yield in cubic metres per day, EC, pH, sodium, chloride, bicarbonate, iron'],
      ['Ground', 'Bearing capacity, water table, slope, drainage, what the ground was used for before'],
      ['Services', 'Grid supply and kVA available, three phase or single, distance to the pole, road access'],
      ['Legal and market', 'Planning, abstraction licence, discharge consent, distance to the buyer']
    ], {
      title: 'A site read as five sets of numbers before anything is drawn',
      label: 'Five stacked bands of site data: climate, water, ground, services, legal and market.',
      caption: 'Each band is a number that can stop the project or change the design. The order is not ' +
        'arbitrary: water quality has cancelled more greenhouses than planning has.'
    });
  };

  D.money = function () {
    return barsH([
      ['Frame and foundations', 38, 'about 38 per cent'],
      ['Covering', 14, 'about 14 per cent'],
      ['Climate plant and screens', 18, 'about 18 per cent'],
      ['Irrigation and fertigation', 12, 'about 12 per cent'],
      ['Electrical and controls', 10, 'about 10 per cent'],
      ['Site works and erection', 8, 'about 8 per cent']
    ], {
      title: 'Where the capital goes, as a share of the build',
      label: 'Six horizontal bars showing an illustrative split of capital cost, largest for frame and ' +
        'foundations at about 38 per cent.',
      caption: 'Illustrative shares, not a quotation. They are here to show the shape of the decision: ' +
        'the frame and the cover are more than half the build, so the structural choice in course 3 ' +
        'commits most of the money before a single sensor is bought.'
    });
  };

  D.loads = function () {
    /* A free body on one arch: windward pressure, leeward suction, snow, and the uplift that
       follows from both faces pulling the same way. */
    var body = [arrowDefs('ghaW', 0.75)], cx = 300, cy = 250, R = 130;
    body.push('<path d="M ' + (cx - R) + ' ' + cy + ' A ' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy +
      '" fill="none" stroke="#0ea5e9" stroke-width="3"/>');
    body.push(line(cx - R - 30, cy, cx + R + 30, cy, null, 1.4));
    for (var i = 0; i < 9; i++) {
      var a = Math.PI - i * Math.PI / 8;
      var x = cx + R * Math.cos(a), y = cy - R * Math.sin(a);
      var into = i <= 3;
      var k = into ? 30 : -30;
      var ex = cx + (R + 34) * Math.cos(a), ey = cy - (R + 34) * Math.sin(a);
      if (into) body.push(arrow(ex, ey, x + 4 * Math.cos(a), y - 4 * Math.sin(a), 'ghaW', '#dc2626', 1.5));
      else body.push(arrow(x, y, ex, ey, 'ghaW', '#6366f1', 1.5));
    }
    body.push(tx(cx - R - 40, cy - 120, 'Windward', 11.5, 700, '#dc2626'));
    body.push(tx(cx - R - 40, cy - 105, 'pressure, pushes in', 9.8));
    body.push(tx(cx + 60, cy - 160, 'Leeward and roof', 11.5, 700, '#6366f1'));
    body.push(tx(cx + 60, cy - 145, 'suction, pulls out', 9.8));
    for (var s = 0; s < 7; s++) {
      var xs = cx - 90 + s * 30;
      body.push(arrow(xs, 22, xs, cy - Math.sqrt(Math.max(0, R * R - (xs - cx) * (xs - cx))) - 6, 'ghaW', '#059669', 1.4));
    }
    body.push(tx(cx - 90, 16, 'Snow, vertical, worst when wet and drifted', 10, 600, '#059669'));
    body.push(arrow(cx - R, cy + 8, cx - R, cy - 40, 'ghaW', '#d97706', 2));
    body.push(arrow(cx + R, cy + 8, cx + R, cy - 40, 'ghaW', '#d97706', 2));
    body.push(tx(cx + R + 12, cy - 20, 'Net uplift at the foot', 10.5, 700, '#d97706'));
    body.push(tx(cx + R + 12, cy - 6, 'resisted by the mass of the footing', 9.8));
    body.push(tx(20, cy + 36, 'The structure is sized by the worst single hour it will ever see, not by the average year.', 10.5, 600));
    body.push(tx(20, cy + 52, 'Wind and snow do not have to arrive together, but each case must be checked on its own.', 9.8));
    return svgWrap('0 0 620 ' + (cy + 66),
      'A semicircular arch with wind pressure arrows pushing into the windward face, suction arrows ' +
      'pulling off the leeward face and roof, vertical snow arrows on top and net uplift at both feet.',
      'The loads on one arch, and where they end up',
      body.join(''),
      'The sign convention is the one the course uses throughout: pressure positive into the surface, ' +
      'suction negative. Both faces pulling outward is what turns a wind case into an uplift case at ' +
      'the footing.');
  };

  D.foundation = function () {
    var body = [], gx = 150, gy = 120;
    body.push(rect(gx + 56, 20, 28, gy - 20, '#0ea5e9', 0.2, 2));
    body.push(tx(gx + 96, 44, 'Column, hot dip galvanised', 10.5, 600, '#0ea5e9'));
    body.push(tx(gx + 96, 58, 'Section sized by the uplift and bending case', 9.8));
    body.push(rect(gx + 36, gy, 68, 10, '#6366f1', 0.3, 1));
    body.push(tx(gx + 118, gy + 8, 'Base plate and holding-down bolts', 10, 600, '#6366f1'));
    body.push(rect(gx, gy + 10, 140, 70, '#8b5cf6', 0.18, 2));
    body.push(tx(gx + 8, gy + 32, 'Concrete pad', 10.5, 600, '#8b5cf6'));
    body.push(tx(gx + 8, gy + 48, 'Area = load / bearing capacity', 9.6));
    body.push(tx(gx + 8, gy + 62, 'Mass must exceed the uplift', 9.6));
    body.push('<rect x="20" y="' + (gy + 80) + '" width="420" height="80" fill="#92400e" ' +
      'fill-opacity="0.12" stroke="#92400e" stroke-width="1.2"/>');
    body.push(tx(30, gy + 100, 'Bearing stratum, capacity from the site investigation', 10, 600, '#92400e'));
    body.push(tx(30, gy + 116, 'Never from a table, never from the neighbour, never assumed', 9.6));
    body.push(line(20, gy + 80, 440, gy + 80, null, 1.6));
    body.push(tx(300, gy + 72, 'Finished ground level', 9.8));
    body.push(line(390, gy + 10, 390, gy + 80, '#dc2626', 1.2, '4 3'));
    body.push(tx(396, gy + 50, 'Founding depth below', 9.8, 600, '#dc2626'));
    body.push(tx(396, gy + 63, 'frost and topsoil', 9.8, 600, '#dc2626'));
    body.push(tx(20, 24, 'Corrosion is the slow load: galvanising, no dissimilar metals in contact,', 10.5, 600));
    body.push(tx(20, 38, 'no steel sitting in standing water, and a drained gutter line above.', 10.5, 600));
    return svgWrap('0 0 480 ' + (gy + 176),
      'A section through a column footing: galvanised column, base plate and bolts, concrete pad, ' +
      'bearing stratum below frost depth.',
      'A section through one footing',
      body.join(''),
      'The two sizing rules are independent and both must pass. The plan area comes from the bearing ' +
      'capacity, the mass from the uplift, and the larger of the two pads is the one that gets built.');
  };

  D.materials = function () {
    return barsH([
      ['Horticultural glass, 4 mm', 90, 'about 90 per cent, 25+ years'],
      ['Diffuse glass', 88, 'about 88 per cent, 25+ years'],
      ['PE film, single, UV stabilised', 88, 'about 88 per cent, 3 to 4 years'],
      ['Twin-wall polycarbonate, 8 mm', 80, 'about 80 per cent, 10 to 15 years'],
      ['Double-inflated PE film', 78, 'about 78 per cent, 3 to 4 years'],
      ['Shade cloth, 30 per cent', 70, 'about 70 per cent, seasonal']
    ], {
      lw: 230,
      title: 'Covering materials: light transmission and service life',
      label: 'Six horizontal bars of light transmission by covering material, from glass at about 90 ' +
        'per cent down to shade cloth at about 70.',
      caption: 'Transmission figures are the ranges given in the course references for new, clean ' +
        'material at normal incidence. Life is the honest reason the cheapest cover is not the ' +
        'cheapest cover: a film at a quarter of the price that is replaced six times is not cheaper.'
    });
  };

  D.bom = function () {
    return chain([
      ['Specify', 'Section, grade, coating, thickness, standard, tolerance, not a trade name'],
      ['Quote', 'Three suppliers on the same specification, or the comparison means nothing'],
      ['Order', 'Purchase order carries the specification and the inspection requirement'],
      ['Receive', 'Count, check the delivery note, check the mill certificate exists'],
      ['Inspect', 'Measure thickness and coating, check the marking, reject or accept in writing'],
      ['Release', 'Only inspected material goes to the frame, the rest stays quarantined']
    ], {
      per: 3,
      title: 'Procurement: six steps, and inspection is one of them',
      label: 'A six step chain from specify to release, with inspection between receive and release.',
      caption: 'The step people drop is inspection, and it is the only one that catches an undersized ' +
        'section or a thin coating while it can still be sent back. After erection it is a repair, not ' +
        'a rejection.'
    });
  };

  D.construct = function () {
    return chain([
      ['Set out', 'Grid pegged from two fixed references, diagonals checked'],
      ['Excavate', 'Pad holes to the designed depth, bearing stratum confirmed'],
      ['Concrete', 'Pads poured with bolts in a template, cured before load'],
      ['Columns', 'Plumbed and levelled to the gutter line, grout after alignment'],
      ['Gutters and trusses', 'Line and fall set first, the roof follows the gutter'],
      ['Purlins and bracing', 'Bracing complete before the cover, never after'],
      ['Cover', 'Fitted in calm weather, tensioned, edges clamped and sealed'],
      ['Services', 'Water, power, controls, then the pressure and insulation tests']
    ], {
      per: 4,
      title: 'Construction in the order the loads demand',
      label: 'An eight step construction chain from setting out to services.',
      caption: 'The order is not a preference. Bracing before cover, because an unbraced frame with a ' +
        'cover on it is a sail; cure before load, because green concrete pulls bolts; gutter line ' +
        'before roof, because a gutter laid to the roof will not drain.'
    });
  };

  D.commission = function () {
    return chain([
      ['Static checks', 'Insulation resistance, earth continuity, torque marks, no live work'],
      ['Dry run', 'Every actuator moved by hand command, direction and end stops confirmed'],
      ['Wet run', 'Water on, leaks found at working pressure, filters flushed, drain clear'],
      ['Calibration', 'Every sensor against a reference, the offset written down, not trimmed away'],
      ['Interlock proof', 'Every interlock deliberately tripped and seen to stop the plant'],
      ['Acceptance test', 'The documented test the contract names, witnessed and signed'],
      ['Handover', 'As-built drawings, setpoint list, calibration records, spares, training']
    ], {
      per: 4,
      title: 'Commissioning: nothing is accepted until it has been proved',
      label: 'A seven step commissioning chain from static checks to handover.',
      caption: 'Every step produces a record. A commissioning without records is an opinion, and the ' +
        'first argument about a fault twelve months later is where that becomes expensive.'
    });
  };

  D.vpd = function () {
    /* Three RH curves, computed from the Buck relation at render time. */
    var series = [];
    [60, 70, 80, 90].forEach(function (rh, i) {
      var pts = [];
      for (var t = 10; t <= 35; t += 0.5) pts.push([t, svp(t) * (1 - rh / 100)]);
      series.push({ name: rh + ' per cent RH', pts: pts, colour: PAL[i] });
    });
    return plot(series, {
      x0: 10, x1: 35, y0: 0, y1: 2.4,
      xticks: [10, 15, 20, 25, 30, 35], yticks: [0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.4],
      xlabel: 'Air temperature (degrees Celsius)',
      ylabel: 'Vapour pressure deficit (kPa)',
      marks: [[24, svp(24) * 0.3, 'house at 24 C and 70 per cent RH, VPD ' + (svp(24) * 0.3).toFixed(2) + ' kPa']],
      title: 'Why relative humidity alone tells you nothing about the crop',
      label: 'Four rising curves of vapour pressure deficit against temperature, one per relative ' +
        'humidity, showing that the same humidity gives very different deficits at different temperatures.',
      caption: 'Computed at render time from the Buck saturation relation, the same one the ' +
        'calculators on this site use. Read it once and the point is permanent: 80 per cent at 15 C ' +
        'and 80 per cent at 30 C are not the same air as far as a leaf is concerned.'
    });
  };

  D.heatbalance = function () {
    var body = [arrowDefs('ghaH', 0.8)];
    body.push(rect(190, 90, 240, 120, '#0ea5e9', 0.08, 8));
    body.push(tx(310, 132, 'The air inside', 13, 700, '#0ea5e9', 'middle'));
    body.push(tx(310, 152, 'Stores almost nothing.', 10, null, null, 'middle'));
    body.push(tx(310, 166, 'What comes in must go out,', 10, null, null, 'middle'));
    body.push(tx(310, 180, 'or the temperature moves.', 10, null, null, 'middle'));
    body.push(arrow(60, 60, 185, 110, 'ghaH', '#d97706', 1.8));
    body.push(tx(16, 48, 'Solar gain', 11, 700, '#d97706'));
    body.push(tx(16, 62, 'Free, uncontrolled, largest term by day', 9.6));
    body.push(arrow(60, 250, 185, 192, 'ghaH', '#dc2626', 1.8));
    body.push(tx(16, 268, 'Heating plant', 11, 700, '#dc2626'));
    body.push(tx(16, 282, 'Paid for, the only term you add on purpose', 9.6));
    body.push(arrow(435, 112, 560, 60, 'ghaH', '#6366f1', 1.8));
    body.push(tx(470, 44, 'Transmission loss', 11, 700, '#6366f1'));
    body.push(tx(470, 58, 'U x A x deltaT, through the cover', 9.6));
    body.push(arrow(435, 150, 560, 150, 'ghaH', '#8b5cf6', 1.8));
    body.push(tx(470, 136, 'Ventilation loss', 11, 700, '#8b5cf6'));
    body.push(tx(470, 170, 'Air changes carrying heat and moisture out', 9.6));
    body.push(arrow(435, 190, 560, 250, 'ghaH', '#059669', 1.8));
    body.push(tx(470, 268, 'Latent transfer', 11, 700, '#059669'));
    body.push(tx(470, 282, 'Transpiration, cools the air and wets it', 9.6));
    body.push(tx(16, 310, 'Worked case from this course: U 6.0, area 427.3 m2 at a 23.3 K difference is 59 822 W,', 10.5, 600));
    body.push(tx(16, 326, 'which is what the heater has to replace on the design night, and nothing less will do it.', 10.5, 600));
    return svgWrap('0 0 700 342',
      'A box of greenhouse air with solar gain and heating entering on the left and transmission, ' +
      'ventilation and latent losses leaving on the right.',
      'The heat balance: five terms, one box, no storage',
      body.join(''),
      'The figure of 59 822 W is the worked example in lesson 4.2 and is reproduced by the heat loss ' +
      'calculator on this site. It is a design calculation, not a measurement of any house.');
  };

  D.control = function () {
    return loop([
      ['Setpoint', 'What the crop needs this hour, from the strategy'],
      ['Controller', 'Compares, decides, respects the interlocks'],
      ['Actuator', 'Valve, vent motor, screen, mixing valve, fan'],
      ['The house', 'Responds slowly, with a lag and a limit'],
      ['Sensor', 'Measures, and may be wrong or stale']
    ], {
      h: 320,
      middle: ['One loop, five places to fail',
        'A wrong setpoint, a stuck output, a jammed vent, a lag mistaken for a fault, a dead sensor'],
      title: 'The control loop every greenhouse subsystem is an instance of',
      label: 'A five stage closed loop: setpoint, controller, actuator, the house, sensor, back to the controller.',
      caption: 'Heating, screens, irrigation and fertigation are all this loop with different hardware ' +
        'in the actuator box. The sensor is drawn inside the loop on purpose: a controller cannot tell ' +
        'a cold house from a sensor reading low, which is why every sensor on this site carries an age ' +
        'and a quality flag.'
    });
  };

  D.light = function () {
    var body = [], y = 24, step = 56;
    var rows = [
      ['Outside the cover', 100, 'Global radiation on the horizontal, the only free input'],
      ['Through the cover', 88, 'Clean new glass, normal incidence, about 12 per cent lost'],
      ['Past the structure', 79, 'Trusses, gutters and gables shade about 10 per cent more'],
      ['Under the screen', 55, 'An energy screen left closed costs light, every hour it is closed'],
      ['At the canopy top', 52, 'Plus dirt, condensation and age, which never go the other way'],
      ['Intercepted by the crop', 47, 'What an incomplete canopy actually catches']
    ];
    rows.forEach(function (r, i) {
      var w = 4.3 * r[1], c = PAL[i % PAL.length];
      body.push(rect(170, y + i * step, w, 34, c, 0.3, 4));
      body.push(tx(162, y + i * step + 22, r[0], 10.8, 600, null, 'end'));
      body.push(tx(176 + w, y + i * step + 15, r[1] + ' per cent of what arrived outside', 10, 600, c));
      body.push(tx(176 + w, y + i * step + 29, r[2], 9.4));
    });
    body.push(tx(20, y + rows.length * step + 16, 'Every loss is permanent for that hour. A lamp buys light back at about 2.5 micromol per joule;', 10.5, 600));
    body.push(tx(20, y + rows.length * step + 32, 'a clean cover and an open screen give it back for nothing.', 10.5, 600));
    return svgWrap('0 0 720 ' + (y + rows.length * step + 48),
      'Six shrinking bars showing light lost at each stage from outside the cover down to interception ' +
      'by the crop, ending near half of what arrived.',
      'Where the light goes between the sky and the leaf',
      body.join(''),
      'Illustrative percentages of the right order for a screened glasshouse, chosen to show the ' +
      'cascade; they are not a measurement of any house. The shape is the lesson, and the shape is ' +
      'that roughly half is gone before a leaf sees it.');
  };

  D.water = function () {
    return chain([
      ['Source', 'Borehole, rain, mains or surface, each with its own analysis'],
      ['Settle and screen', 'Sand and debris out first, or every filter downstream suffers'],
      ['Filter', 'Disc or screen to the emitter requirement, with a pressure gauge each side'],
      ['Disinfect', 'UV, heat, slow sand or peroxide, sized on flow not on tank volume'],
      ['Store', 'Buffer tank, covered, sized for the worst day plus a reserve'],
      ['Dose', 'Acid and nutrient injected and verified by EC and pH downstream'],
      ['Crop', 'Applied by the emitter, uptake measured by what does not drain'],
      ['Drain', 'Collected, filtered, disinfected, analysed, and only then blended back']
    ], {
      per: 4, back: 'The recycle loop closes here, and it only closes if the drain is disinfected and analysed',
      title: 'The water path, from source to crop and back',
      label: 'An eight step water chain from source to drain, with a dashed recycle loop returning to the source.',
      caption: 'Recycling is drawn as a loop that returns through disinfection and analysis, because a ' +
        'drain returned untreated carries root disease to every plant in the house, and a drain ' +
        'returned unanalysed carries sodium that nothing removes.'
    });
  };

  D.hydraulics = function () {
    /* Pump curve H = H0 - a Q^2 against system curve H = Hs + k Q^2, intersection solved exactly.
       Coefficients are illustrative, chosen to put the duty point in a sensible place. */
    var H0 = 48, a = 0.055, Hs = 12, k = 0.028;
    var Qd = Math.sqrt((H0 - Hs) / (a + k));
    var pump = [], sys = [];
    for (var q = 0; q <= 26; q += 0.5) { pump.push([q, H0 - a * q * q]); sys.push([q, Hs + k * q * q]); }
    return plot([
      { name: 'Pump curve', pts: pump, colour: '#0ea5e9' },
      { name: 'System curve', pts: sys, colour: '#d97706' }
    ], {
      x0: 0, x1: 26, y0: 0, y1: 52,
      xticks: [0, 5, 10, 15, 20, 25], yticks: [0, 10, 20, 30, 40, 50],
      xlabel: 'Flow (cubic metres per hour)', ylabel: 'Head (metres)',
      marks: [[Qd, Hs + k * Qd * Qd, 'duty point, ' + Qd.toFixed(1) + ' m3/h at ' + (Hs + k * Qd * Qd).toFixed(1) + ' m']],
      title: 'The duty point is where the pump meets the pipework, and you choose both',
      label: 'A falling pump curve crossing a rising system curve at a marked duty point near 20 cubic ' +
        'metres per hour.',
      caption: 'Curves from H = 48 - 0.055 Q squared and H = 12 + 0.028 Q squared, illustrative ' +
        'coefficients; the intersection is solved exactly, not read off. Narrow the pipe and the system ' +
        'curve steepens, the duty point slides left, and the pump you paid for delivers less.'
    });
  };

  D.irrigation = function () {
    return cols([
      { title: 'Drip', items: ['2 to 8 litres per hour per emitter', 'Pressure compensating above about 1 bar',
        'Highest uniformity, 90 per cent plus', 'Water goes to the root, not the path',
        'Blocks if the filter is neglected'] },
      { title: 'Micro-sprinkler', items: ['20 to 150 litres per hour', 'Wets a patch, useful for propagation',
        'Uniformity falls with wind and spacing', 'Wets the leaf, which invites disease',
        'Easier to see working'] },
      { title: 'Overhead sprinkler', items: ['High flow, low capital', 'Only sensible for benches and nursery',
        'Wastes water between plants', 'Leaf wetness and runoff',
        'Rarely right for a cropping house'] },
      { title: 'Soilless cycles', items: ['Short, frequent, measured by drain', 'Target leach fraction 20 to 30 per cent',
        'Drain EC and volume are the feedback', 'No buffer, so a missed cycle shows in hours',
        'Needs the drain measured, not guessed'] }
    ], {
      title: 'Four ways to apply water, and what each one costs',
      label: 'Four compared columns: drip, micro-sprinkler, overhead sprinkler and soilless cycles.',
      caption: 'Flow ranges are the ones used in this course. The deciding question is not which is ' +
        'best but which failure you can live with, and for a cropping house that answer is almost ' +
        'always drip with a maintained filter.'
    });
  };

  D.fertigation = function () {
    var body = [arrowDefs('ghaF', 0.8)];
    var tanks = [['Stock A', 'Calcium nitrate, iron chelate. Kept apart from B for a reason.', '#0ea5e9'],
      ['Stock B', 'Phosphate and sulphate salts. Mixed with A, they precipitate.', '#6366f1'],
      ['Acid', 'Nitric or phosphoric, to bring bicarbonate down to target.', '#dc2626']];
    tanks.forEach(function (t, i) {
      var y = 20 + i * 78;
      body.push(rect(14, y, 150, 62, t[2], 0.12, 6));
      body.push(tx(24, y + 20, t[0], 11.5, 700, t[2]));
      body.push(lines(24, y + 36, t[1], 24, 9.4, 12));
      body.push(arrow(166, y + 31, 236, 150, 'ghaF', t[2], 1.5));
    });
    body.push(rect(238, 110, 120, 80, '#8b5cf6', 0.14, 6));
    body.push(tx(298, 136, 'Dosers', 11.5, 700, '#8b5cf6', 'middle'));
    body.push(tx(298, 154, 'Each stock on its', 9.6, null, null, 'middle'));
    body.push(tx(298, 166, 'own injector, never', 9.6, null, null, 'middle'));
    body.push(tx(298, 178, 'a shared line', 9.6, null, null, 'middle'));
    body.push(arrow(360, 150, 414, 150, 'ghaF'));
    body.push(rect(416, 110, 116, 80, '#059669', 0.14, 6));
    body.push(tx(474, 136, 'Mixing', 11.5, 700, '#059669', 'middle'));
    body.push(tx(474, 154, 'Dilute, mixed, and', 9.6, null, null, 'middle'));
    body.push(tx(474, 166, 'only now safe to', 9.6, null, null, 'middle'));
    body.push(tx(474, 178, 'measure', 9.6, null, null, 'middle'));
    body.push(arrow(534, 150, 588, 150, 'ghaF'));
    body.push(rect(590, 110, 116, 80, '#d97706', 0.14, 6));
    body.push(tx(648, 132, 'EC and pH', 11.5, 700, '#d97706', 'middle'));
    body.push(tx(648, 150, 'Two sensors, read', 9.6, null, null, 'middle'));
    body.push(tx(648, 162, 'after mixing, with', 9.6, null, null, 'middle'));
    body.push(tx(648, 174, 'a dump valve behind', 9.6, null, null, 'middle'));
    body.push('<path d="M 648 192 v 42 H 298 v -40" stroke="#d97706" stroke-opacity="0.8" ' +
      'stroke-width="1.5" fill="none" stroke-dasharray="5 4" marker-end="url(#ghaF)"/>');
    body.push(tx(420, 248, 'Feedback: out of tolerance longer than the grace period and the batch is dumped, not applied', 10, 600, '#d97706', 'middle'));
    body.push(tx(14, 274, 'The two stock tanks exist because calcium and sulphate in one concentrated tank give gypsum,', 10.5, 600));
    body.push(tx(14, 290, 'and because calcium and phosphate give a precipitate that blocks every emitter downstream.', 10.5, 600));
    return svgWrap('0 0 720 302',
      'Three stock tanks feeding separate dosers into a mixing stage, then EC and pH measurement with ' +
      'a dashed feedback path back to the dosers.',
      'Fertigation: two stocks, one acid, and measurement after mixing',
      body.join(''),
      'Measurement sits after mixing and before the crop, with a dump valve behind it, because a ' +
      'dosing fault detected at the emitter has already been applied.');
  };

  D.media = function () {
    return barsH([
      ['Rockwool slab', 80, 'about 80 per cent water at saturation, 15 per cent air'],
      ['Coir, buffered', 70, 'about 70 per cent water, 20 per cent air'],
      ['Peat mix', 65, 'about 65 per cent water, 20 per cent air'],
      ['Perlite', 50, 'about 50 per cent water, 35 per cent air'],
      ['Sandy loam soil', 35, 'about 35 per cent water, 15 per cent air'],
      ['Expanded clay', 25, 'about 25 per cent water, 45 per cent air']
    ], {
      lw: 170,
      title: 'Growing media, by what they hold at saturation',
      label: 'Six horizontal bars of water held at saturation by medium, from rockwool highest to ' +
        'expanded clay lowest.',
      caption: 'Typical ranges from the course references, not measurements of a particular batch. ' +
        'Read the second number as well: a medium that holds a great deal of water holds little air, ' +
        'and a root in water with no air drowns just as surely as one in a dry pot dies.'
    });
  };

  D.rootzone = function () {
    var body = [arrowDefs('ghaR', 0.8)];
    var frac = [['Solid', 30, '#92400e'], ['Water', 45, '#0ea5e9'], ['Air', 25, '#059669']];
    var x = 60;
    frac.forEach(function (f) {
      var w = 4.2 * f[1];
      body.push(rect(x, 60, w, 110, f[2], 0.35, 0));
      body.push(tx(x + w / 2, 110, f[0], 12, 700, f[2], 'middle'));
      body.push(tx(x + w / 2, 128, f[1] + ' per cent', 10.5, 600, null, 'middle'));
      x += w;
    });
    body.push(tx(60, 44, 'One litre of wet medium, by volume', 11.5, 600));
    body.push(arrow(480, 170, 480, 212, 'ghaR', '#0ea5e9', 1.8));
    body.push(tx(468, 230, 'Drain: the only honest measurement of what the root did not take', 10, 600, '#0ea5e9', 'end'));
    body.push(tx(60, 258, 'Four things the root zone needs, all at once:', 11.5, 700));
    var needs = [
      ['Water', 'enough to transpire, not so much that air is displaced'],
      ['Oxygen', 'from the air fraction, which is the first casualty of over-watering'],
      ['Temperature', 'root growth stalls below about 14 C and above about 28 C'],
      ['Hygiene', 'one infected drain reaches every slab on the line']
    ];
    needs.forEach(function (n, i) {
      body.push('<circle cx="68" cy="' + (276 + i * 20) + '" r="3" fill="' + PAL[i] + '"/>');
      body.push(tx(80, 280 + i * 20, n[0] + ': ' + n[1], 10.2));
    });
    return svgWrap('0 0 720 366',
      'A litre of wet medium split into solid, water and air fractions, with drain leaving the bottom, ' +
      'and the four root zone requirements listed below.',
      'The root zone as three fractions, and what competes for the space',
      body.join(''),
      'Illustrative fractions for a well-managed substrate. The arithmetic is the point: water and air ' +
      'share the same 70 per cent, so every extra millilitre of water is a millilitre of air taken away.');
  };

  D.schedule = function () {
    /* A propagation timeline drawn as bars on a day axis. */
    var stages = [['Sow', 0, 1, 'Seed into plugs, moisture and temperature set'],
      ['Germinate', 1, 6, 'Dark or light as the species needs, high humidity held'],
      ['Cotyledon', 6, 12, 'Light up, humidity down, first feed at low EC'],
      ['First true leaves', 12, 22, 'Spacing out, feed to full EC, temperature to crop target'],
      ['Harden', 22, 30, 'Cooler, drier, stronger. Skipped, the transplant checks'],
      ['Transplant', 30, 32, 'Into the house, root contact and first irrigation the same day']];
    var sx = 19, ox = 150, body = [];
    stages.forEach(function (s, i) {
      var y = 30 + i * 34;
      body.push(tx(ox - 8, y + 15, s[0], 10.8, 600, null, 'end'));
      body.push(rect(ox + s[1] * sx, y, Math.max(8, (s[2] - s[1]) * sx), 22, PAL[i % PAL.length], 0.4, 3));
      body.push(tx(ox + s[2] * sx + 8, y + 15, 'day ' + s[1] + ' to ' + s[2] + ': ' + s[3], 9.4));
    });
    for (var d = 0; d <= 32; d += 4) {
      body.push(line(ox + d * sx, 22, ox + d * sx, 30 + stages.length * 34 - 10, null, 0.7, '3 4'));
      body.push(tx(ox + d * sx, 16, String(d), 9.5, null, null, 'middle'));
    }
    body.push(tx(ox, 30 + stages.length * 34 + 14, 'Days from sowing', 10, 600));
    return svgWrap('0 0 780 ' + (30 + stages.length * 34 + 28),
      'A propagation timeline of six stages on a day axis from sowing at day zero to transplanting at ' +
      'about day thirty.',
      'Seed to transplant, on a calendar',
      body.join(''),
      'An illustrative schedule for a fruiting vegetable in a heated nursery; the actual days belong to ' +
      'the species and the season. What is not illustrative is the direction of the plan: the ' +
      'transplant date is fixed by the market, and the sowing date is counted backwards from it.');
  };

  D.canopy = function () {
    var body = [], ox = 60, gy = 250;
    body.push(line(20, gy, 700, gy, null, 1.6));
    for (var r = 0; r < 5; r++) {
      var x = ox + r * 128;
      body.push(line(x, gy, x, gy - 170, '#059669', 2));
      for (var l = 0; l < 6; l++) {
        var ly = gy - 30 - l * 26, side = l % 2 ? 1 : -1;
        body.push('<ellipse cx="' + (x + side * 26) + '" cy="' + ly + '" rx="24" ry="9" fill="#059669" ' +
          'fill-opacity="0.35" stroke="#059669" stroke-width="1"/>');
      }
      body.push('<circle cx="' + (x + 16) + '" cy="' + (gy - 56) + '" r="6" fill="#dc2626" fill-opacity="0.5"/>');
    }
    body.push(line(ox, gy + 18, ox + 128, gy + 18, '#0ea5e9', 1.4));
    body.push(tx(ox + 64, gy + 34, 'row spacing 1.6 m', 10, 600, '#0ea5e9', 'middle'));
    body.push(tx(ox + 300, gy + 34, 'in-row spacing 0.4 m gives 1.5625 plants per square metre', 10, 600));
    body.push(tx(20, 26, 'Four decisions made on the standing crop, each one a trade:', 11.5, 700));
    var items = [['Spacing', 'more plants per metre, more yield per metre, less light per plant'],
      ['Pruning', 'leaves removed to light the fruit, and photosynthesis removed with them'],
      ['Pollination', 'bumblebees or vibration, and a crop that is not pollinated is not a crop'],
      ['Harvest', 'picked at the stage the buyer pays for, not the stage the plant prefers']];
    items.forEach(function (it, i) {
      body.push('<circle cx="28" cy="' + (44 + i * 20) + '" r="3" fill="' + PAL[i] + '"/>');
      body.push(tx(40, 48 + i * 20, it[0] + ': ' + it[1], 10.2));
    });
    body.push(tx(20, gy + 56, 'Leaf area index is the single number that ties them together: leaf area divided by ground area,', 10.5, 600));
    body.push(tx(20, gy + 72, 'with interception rising fast to about LAI 3 and very little gained after that.', 10.5, 600));
    return svgWrap('0 0 720 ' + (gy + 86),
      'Five crop rows with alternating leaves and a fruit truss, with row and in-row spacing marked ' +
      'below and the four canopy decisions listed above.',
      'The standing crop: spacing, pruning, pollination and harvest',
      body.join(''),
      'Spacings are the worked case from this course, 1.6 m by 0.4 m, which the plant density ' +
      'calculator on this site reproduces as 1.5625 plants per square metre.');
  };

  D.ipm = function () {
    var body = [], cx = 330, top = 24, levels = [
      ['Exclusion', 'Screens, double doors, clean plant material, hygiene. Cheapest control there is.', '#059669'],
      ['Monitoring', 'Sticky traps counted weekly, scouting, thresholds written down in advance.', '#0ea5e9'],
      ['Cultural', 'Climate, spacing, leaf removal, crop hygiene, removing the hosts.', '#6366f1'],
      ['Biological', 'Predators and parasitoids introduced before the pest wins, not after.', '#8b5cf6'],
      ['Chemical', 'Last, targeted, rotated by mode of action, with the re-entry interval respected.', '#dc2626']
    ];
    levels.forEach(function (l, i) {
      var y = top + i * 62, half = 300 - i * 46;
      body.push('<path d="M ' + (cx - half) + ' ' + (y + 54) + ' L ' + (cx - half + 46) + ' ' + y +
        ' L ' + (cx + half - 46) + ' ' + y + ' L ' + (cx + half) + ' ' + (y + 54) + ' z" fill="' + l[2] +
        '" fill-opacity="0.16" stroke="' + l[2] + '" stroke-width="1.4"/>');
      body.push(tx(cx, y + 22, l[0], 12, 700, l[2], 'middle'));
      body.push(tx(cx, y + 40, l[1], 9.3, null, null, 'middle'));
    });
    body.push(tx(20, top + levels.length * 62 + 26, 'The pyramid is upside down in practice, which is the problem: most houses reach for the bottom layer first,', 10.5, 600));
    body.push(tx(20, top + levels.length * 62 + 42, 'because it is the only one that works the same week it is applied. The top layer keeps working for years.', 10.5, 600));
    return svgWrap('0 0 680 ' + (top + levels.length * 62 + 56),
      'A five level pyramid of integrated pest management, from exclusion at the top down to chemical ' +
      'control at the base.',
      'Integrated pest management, in the order that actually works',
      body.join(''),
      'Chemical control is drawn as a layer, not as a failure. It is the layer that must be ' +
      'rotated by mode of action, because a pest population treated repeatedly with one mode of ' +
      'action is a pest population being selected for resistance.');
  };

  D.electrical = function () {
    var body = [arrowDefs('ghaE', 0.7)];
    function node(x, y, w, h, c, t, d) {
      body.push(rect(x, y, w, h, c, 0.12, 5));
      body.push(tx(x + 8, y + 18, t, 10.8, 700, c));
      if (d) body.push(lines(x + 8, y + 33, d, Math.floor(w / 5.6), 9.3, 11));
    }
    node(14, 20, 140, 58, '#dc2626', 'Supply', '400/230 V three phase, kVA agreed with the utility');
    body.push(arrow(154, 49, 196, 49, 'ghaE'));
    node(198, 20, 140, 58, '#d97706', 'Main switch and RCD', 'Isolation, earth fault protection, lockable');
    body.push(arrow(338, 49, 380, 49, 'ghaE'));
    node(382, 20, 150, 58, '#6366f1', 'Distribution board', 'One breaker per circuit, labelled, schedule on the door');
    var ways = [['Pumps', 'Three phase, direct on line or inverter, overload set to the motor'],
      ['Vents and screens', 'Small motors, limit switches, reversing contactors'],
      ['Lighting and lamps', 'Separate circuit, high inrush, contactor controlled'],
      ['Controls and sensors', 'Clean supply, 24 V, uninterruptible supply behind it'],
      ['Sockets', 'Protected by a residual current device, rated for a wet house']];
    ways.forEach(function (w, i) {
      var y = 108 + i * 56;
      body.push('<path d="M 457 78 v ' + (y + 28 - 78) + ' H 536" stroke="currentColor" ' +
        'stroke-opacity="0.45" stroke-width="1.3" fill="none" marker-end="url(#ghaE)"/>');
      node(538, y, 180, 46, PAL[(i + 3) % PAL.length], w[0], w[1]);
    });
    body.push(line(72, 78, 72, 404, '#059669', 1.6));
    body.push(tx(16, 418, 'Protective earth: bonded to the frame, continuous, tested at commissioning, never borrowed as a neutral', 9.8, 600, '#059669'));
    return svgWrap('0 0 740 428',
      'A single line diagram: supply, main switch and residual current device, distribution board, and ' +
      'five final circuits, with a protective earth running the length of the drawing.',
      'The single line diagram of a small greenhouse installation',
      body.join(''),
      'Voltages are the common European 400/230 V arrangement used throughout this course. The earth ' +
      'is drawn as a continuous conductor because that is the only state in which it protects ' +
      'anybody, and the test that proves it is part of commissioning.');
  };

  D.motorctrl = function () {
    var body = [], L = 90, Rr = 470;
    body.push(line(L, 30, L, 330, '#dc2626', 1.8));
    body.push(tx(L - 8, 24, 'L', 11, 700, '#dc2626', 'end'));
    body.push(line(Rr, 30, Rr, 330, '#1e3a8a', 1.8));
    body.push(tx(Rr + 8, 24, 'N', 11, 700, '#1e3a8a'));
    function contact(x, y, label, nc) {
      body.push(line(x - 16, y, x - 4, y, null, 1.5));
      body.push(line(x - 4, y, x + (nc ? 4 : 10), y - (nc ? 0 : 11), null, 1.5));
      if (nc) body.push(line(x + 2, y - 9, x + 2, y + 9, null, 1.5));
      body.push(line(x + 12, y, x + 26, y, null, 1.5));
      body.push(tx(x - 4, y - 16, label, 9.6, 600));
    }
    body.push(line(L, 70, 168, 70, null, 1.5));
    contact(184, 70, 'Stop, normally closed', true);
    body.push(line(210, 70, 268, 70, null, 1.5));
    contact(284, 70, 'Start, normally open');
    body.push(line(310, 70, 356, 70, null, 1.5));
    contact(372, 70, 'Overload, normally closed', true);
    body.push(line(398, 70, Rr, 70, null, 1.5));
    body.push('<circle cx="430" cy="70" r="13" fill="#6366f1" fill-opacity="0.18" stroke="#6366f1" stroke-width="1.6"/>');
    body.push(tx(430, 74, 'K1', 9.6, 700, '#6366f1', 'middle'));
    body.push('<path d="M 268 70 v 48 H 210 v -48" stroke="#059669" stroke-opacity="0.9" ' +
      'stroke-width="1.5" fill="none"/>');
    body.push(tx(238, 134, 'K1 auxiliary: the seal-in contact, the reason the motor stays running', 9.8, 600, '#059669', 'middle'));
    body.push(tx(238, 148, 'after the start button is released, and stops on any loss of control supply', 9.4, null, null, 'middle'));
    body.push(line(L, 200, 160, 200, null, 1.5));
    contact(176, 200, 'K1 main contacts, three poles');
    body.push(line(202, 200, 300, 200, null, 1.5));
    body.push(rect(300, 182, 76, 36, '#d97706', 0.16, 4));
    body.push(tx(338, 204, 'Overload', 9.8, 700, '#d97706', 'middle'));
    body.push(line(376, 200, 408, 200, null, 1.5));
    body.push('<circle cx="430" cy="200" r="20" fill="#0ea5e9" fill-opacity="0.16" stroke="#0ea5e9" stroke-width="1.8"/>');
    body.push(tx(430, 205, 'M', 13, 700, '#0ea5e9', 'middle'));
    body.push(tx(430, 236, 'Motor', 9.8, 600, '#0ea5e9', 'middle'));
    body.push(tx(16, 280, 'Direct-on-line starting draws 6 to 8 times running current for a second or two. That is why the breaker is a motor', 10.3, 600));
    body.push(tx(16, 296, 'breaker, why the overload is set to the nameplate current and not to the breaker, and why a pump that starts', 10.3, 600));
    body.push(tx(16, 312, 'twenty times an hour needs a soft starter or an inverter rather than a bigger contactor.', 10.3, 600));
    return svgWrap('0 0 700 344',
      'A direct on line motor starter: stop and start buttons and an overload contact in the control ' +
      'circuit energising contactor K1, with a seal-in auxiliary contact, and K1 main contacts feeding ' +
      'the motor through the overload.',
      'A direct-on-line starter, and the seal-in contact that makes it safe',
      body.join(''),
      'Drawn in the convention this course uses: control circuit above, power circuit below, contacts ' +
      'shown in the de-energised state. The stop button is normally closed so that a broken wire stops ' +
      'the motor instead of disabling the stop.');
  };

  D.sensorchain = function () {
    return chain([
      ['Measurand', 'The physical quantity. It exists whether or not you measure it'],
      ['Transducer', 'Converts it to electricity, with its own error and drift'],
      ['Conditioning', 'Amplify, filter, protect. Noise rejected here or never'],
      ['Conversion', 'Resolution and reference set the smallest step you can see'],
      ['Scaling', 'Counts to engineering units, by the calibration you recorded'],
      ['Validation', 'Range, rate, age and stuck checks before the value is believed'],
      ['Storage', 'Value, unit, timestamp, quality flag, sensor identity'],
      ['Use', 'A control decision, which is why the quality flag had to travel with it']
    ], {
      per: 4,
      title: 'The measurement chain: eight stages, each able to lie',
      label: 'An eight stage chain from the measurand through transducer, conditioning, conversion, ' +
        'scaling, validation and storage to use.',
      caption: 'The chain is drawn once and used for every sensor in the academy, air, root zone, ' +
        'light, flow, level and pressure. Validation is a stage and not a courtesy: the generated ' +
        'firmware in this section refuses to publish a reading that fails range, rate, age or stuck.'
    });
  };

  D.mcu = function () {
    return cols([
      { title: 'Microcontroller', items: ['Microseconds, deterministic', 'Runs one program, forever',
        'Analogue and digital pins on the chip', 'No operating system to patch',
        'Cheap enough to put one per zone', 'Cannot serve a web application'] },
      { title: 'Single-board computer', items: ['Milliseconds, not deterministic',
        'Full operating system and a database', 'Needs clean power and a reliable card',
        'Serves the dashboard and the API', 'One reboot is a minute of blindness',
        'Should not drive a safety output'] },
      { title: 'Programmable logic controller', items: ['Scan cycle, deterministic by design',
        'Rated for industrial input and output', 'Programmed in ladder or structured text',
        'Diagnostics and redundancy built in', 'Several times the cost',
        'Right where a failure injures somebody'] },
      { title: 'How they are used together', items: ['Microcontroller at the sensor and the valve',
        'A logic controller where safety demands it', 'Single-board computer for data and interface',
        'Hardwired interlocks under all three', 'Each one doing only what it is good at'] }
    ], {
      cw: 155,
      title: 'Three kinds of controller, and the division of labour between them',
      label: 'Four compared columns: microcontroller, single-board computer, programmable logic ' +
        'controller, and how they are used together.',
      caption: 'The last column is the design this academy builds. A single-board computer serving ' +
        'the dashboard and a microcontroller holding the vent closed are not competitors; the mistake ' +
        'is asking either one to do the other job.'
    });
  };

  D.fieldbus = function () {
    var body = [arrowDefs('ghaB', 0.7)];
    body.push(line(70, 120, 690, 120, '#6366f1', 2.4));
    body.push(line(70, 140, 690, 140, '#6366f1', 2.4));
    body.push(tx(70, 108, 'A line, twisted pair, screened, one cable from end to end', 10, 600, '#6366f1'));
    body.push(tx(70, 164, 'B line', 10, 600, '#6366f1'));
    body.push(rect(20, 60, 160, 56, '#dc2626', 0.14, 6));
    body.push(tx(28, 80, 'Master', 11, 700, '#dc2626'));
    body.push(tx(28, 96, 'The only station that speaks first', 9.4));
    body.push(line(100, 116, 100, 120, '#dc2626', 1.6));
    var slaves = [['Climate node', 'address 1'], ['Irrigation node', 'address 2'],
      ['Weather mast', 'address 3'], ['Drive', 'address 4'], ['Energy meter', 'address 5']];
    slaves.forEach(function (s, i) {
      var x = 150 + i * 108;
      body.push(line(x + 50, 140, x + 50, 196, '#6366f1', 1.4));
      body.push(rect(x, 198, 100, 52, PAL[(i + 2) % PAL.length], 0.13, 5));
      body.push(tx(x + 50, 218, s[0], 10, 700, PAL[(i + 2) % PAL.length], 'middle'));
      body.push(tx(x + 50, 234, s[1], 9.4, null, null, 'middle'));
    });
    [[70, 'Terminator, 120 ohm'], [690, 'Terminator, 120 ohm']].forEach(function (t) {
      body.push('<path d="M ' + t[0] + ' 120 v 20" stroke="#059669" stroke-width="3"/>');
      body.push(tx(t[0], 186, t[1], 9.4, 600, '#059669', 'middle'));
    });
    body.push(tx(20, 288, 'Three rules that account for most of the faults people meet on a working bus:', 11, 700));
    body.push(tx(20, 308, '1. One cable, no stars and no spurs longer than a few centimetres, because a stub is a reflection.', 10.2));
    body.push(tx(20, 326, '2. A terminator at each physical end, not three, not one, and not in the middle.', 10.2));
    body.push(tx(20, 344, '3. Every address unique and written on the enclosure, because two nodes on one address is silence, not an error.', 10.2));
    body.push(tx(20, 368, 'At 9600 baud with 8 data bits, no parity and one stop bit, one character takes 1.1458 ms and the silent interval', 10.2, 600));
    body.push(tx(20, 384, 'between frames is 3.5 characters, 4.0104 ms. Both are reproduced by the fieldbus calculators on this site.', 10.2, 600));
    return svgWrap('0 0 720 396',
      'A two wire bus with a master at the left, five addressed slave nodes dropping off it, and a ' +
      '120 ohm terminator at each end.',
      'A two-wire fieldbus: one line, two terminators, unique addresses',
      body.join(''),
      'The timing figures are computed from the frame definition, not quoted from a datasheet, and the ' +
      'same two numbers appear in the generated firmware for the field nodes in this section.');
  };

  D.automation = function () {
    var rows = [
      ['Climate', 'Air temperature, humidity, CO2, outside wind and rain', 'Vents, heating valve, screen, fan'],
      ['Irrigation', 'Substrate moisture, drain volume, line pressure', 'Zone valves, pump, mixing valve'],
      ['Fertigation', 'EC, pH downstream of mixing', 'Dosers, acid pump, dump valve'],
      ['Lighting', 'Radiation outside, accumulated daily light integral', 'Lamp contactors, shade screen'],
      ['Energy', 'Flow and return temperature, buffer level, meter', 'Boiler, circulation pump, buffer valve'],
      ['Safety', 'Wind speed, frost, fire, door, emergency stop', 'Overrides every output above']
    ];
    var body = [arrowDefs('ghaAu', 0.7)];
    rows.forEach(function (r, i) {
      var y = 24 + i * 58, c = i === rows.length - 1 ? '#dc2626' : PAL[i % PAL.length];
      body.push(rect(14, y, 120, 48, c, 0.14, 5));
      body.push(tx(74, y + 29, r[0], 11, 700, c, 'middle'));
      body.push(arrow(136, y + 24, 186, y + 24, 'ghaAu'));
      body.push(rect(188, y, 230, 48, c, 0.07, 5));
      body.push(lines(196, y + 20, r[1], 40, 9.6, 12));
      body.push(arrow(420, y + 24, 470, y + 24, 'ghaAu'));
      body.push(rect(472, y, 230, 48, c, 0.07, 5));
      body.push(lines(480, y + 20, r[2], 40, 9.6, 12));
    });
    body.push(tx(14, 16, 'Subsystem', 10, 700));
    body.push(tx(188, 16, 'What it measures', 10, 700));
    body.push(tx(472, 16, 'What it moves', 10, 700));
    var yb = 24 + rows.length * 58 + 10;
    body.push(tx(14, yb + 8, 'The last row is not a subsystem like the others. Safety reads its own sensors and takes priority over every', 10.3, 600));
    body.push(tx(14, yb + 24, 'output in the five rows above it, in hardware where it can be done in hardware. A screen that will not open in a', 10.3, 600));
    body.push(tx(14, yb + 40, 'gale because the climate program is busy is the failure this row exists to prevent.', 10.3, 600));
    return svgWrap('0 0 720 ' + (yb + 54),
      'Six rows of subsystem, what it measures and what it moves, with safety as the last row ' +
      'overriding the others.',
      'Six greenhouse subsystems, by what each one senses and drives',
      body.join(''),
      'This table is the automation scope of the whole academy on one page. Every project in the ' +
      'engineering section implements part of one row of it.');
  };

  D.pid = function () {
    /* A real simulation, run here at render time: a first order plant with a transport delay,
       driven by P, PI and PID controllers with the gains stated in the caption. The offset under
       pure proportional control and the overshoot under PI are consequences of the arithmetic,
       not shapes drawn to look right. */
    function run(Kc, Ti, Td) {
      var dt = 1, tau = 30, Kp = 1.0, delay = 4, y = 0, I = 0, prevE = 1, out = [[0, 0]];
      var buf = [];
      for (var k = 1; k <= 200; k++) {
        var e = 1 - y;
        I = Ti ? I + e * dt / Ti : 0;
        var Dt = Td ? Td * (e - prevE) / dt : 0;
        prevE = e;
        var u = Kc * (e + I + Dt);
        if (u < 0) u = 0; if (u > 3) u = 3;
        buf.push(u);
        var ud = buf.length > delay ? buf[buf.length - 1 - delay] : 0;
        y = y + dt / tau * (Kp * ud - y);
        out.push([k, y]);
      }
      return out;
    }
    return plot([
      { name: 'Proportional only', pts: run(2.0, 0, 0), colour: '#dc2626' },
      { name: 'Proportional plus integral', pts: run(2.0, 40, 0), colour: '#d97706' },
      { name: 'Full three term', pts: run(2.0, 40, 8), colour: '#059669' },
      { name: 'Setpoint', pts: [[0, 1], [200, 1]], colour: '#0ea5e9', dash: '6 4' }
    ], {
      w: 600, h: 320, x0: 0, x1: 200, y0: 0, y1: 1.6,
      xticks: [0, 40, 80, 120, 160, 200], yticks: [0, 0.4, 0.8, 1.2, 1.6],
      xlabel: 'Time (control cycles)', ylabel: 'Measured value, setpoint = 1',
      title: 'Why the integral term exists, and what it costs',
      label: 'Three step responses: proportional control settling below the setpoint, proportional ' +
        'plus integral reaching it with overshoot, and three term control reaching it with less ' +
        'overshoot.',
      caption: 'Simulated at render time: first order plant with a time constant of 30 cycles and a ' +
        'four cycle transport delay, gain 2.0, integral time 40 cycles, derivative time 8 cycles, ' +
        'output clamped to 0 to 3. The offset left by proportional control is arithmetic, not a ' +
        'drawing: with no integral term a steady error is the only thing that can hold a steady output.'
    });
  };

  D.algo = function () {
    var body = [arrowDefs('ghaAl', 0.7)];
    function bx(x, y, w, h, c, t, d) {
      body.push(rect(x, y, w, h, c, 0.12, 5));
      body.push(tx(x + w / 2, y + (d ? 18 : h / 2 + 4), t, 10.5, 700, c, 'middle'));
      if (d) body.push(tx(x + w / 2, y + 34, d, 9.4, null, null, 'middle'));
    }
    function dia(x, y, w, h, c, t1, t2) {
      body.push('<path d="M ' + (x + w / 2) + ' ' + y + ' L ' + (x + w) + ' ' + (y + h / 2) + ' L ' +
        (x + w / 2) + ' ' + (y + h) + ' L ' + x + ' ' + (y + h / 2) + ' z" fill="' + c +
        '" fill-opacity="0.13" stroke="' + c + '" stroke-width="1.4"/>');
      body.push(tx(x + w / 2, y + h / 2 - 2, t1, 10, 700, c, 'middle'));
      if (t2) body.push(tx(x + w / 2, y + h / 2 + 13, t2, 9.2, null, null, 'middle'));
    }
    bx(250, 14, 160, 44, '#0ea5e9', 'Read the sensors', 'moisture, drain, EC, time');
    body.push(arrow(330, 58, 330, 76, 'ghaAl'));
    dia(230, 78, 200, 62, '#d97706', 'Are the values fresh', 'and in range?');
    body.push(arrow(430, 109, 530, 109, 'ghaAl'));
    bx(532, 86, 170, 46, '#dc2626', 'Refuse to irrigate', 'and raise the alarm');
    body.push(tx(445, 102, 'no', 9.6, 700, '#dc2626'));
    body.push(arrow(330, 140, 330, 158, 'ghaAl'));
    body.push(tx(336, 154, 'yes', 9.6, 700, '#059669'));
    dia(230, 160, 200, 62, '#6366f1', 'Below the start', 'threshold?');
    body.push(arrow(230, 191, 130, 191, 'ghaAl'));
    bx(14, 168, 110, 46, '#8b5cf6', 'Wait', 'and check again');
    body.push(tx(150, 184, 'no', 9.6, 700));
    body.push(arrow(330, 222, 330, 240, 'ghaAl'));
    body.push(tx(336, 236, 'yes', 9.6, 700, '#059669'));
    dia(230, 242, 200, 62, '#059669', 'Lockout expired and', 'daily cap not reached?');
    body.push(arrow(430, 273, 530, 273, 'ghaAl'));
    bx(532, 250, 170, 46, '#dc2626', 'Hold', 'the cap is a safety limit');
    body.push(tx(445, 266, 'no', 9.6, 700, '#dc2626'));
    body.push(arrow(330, 304, 330, 322, 'ghaAl'));
    bx(250, 324, 160, 46, '#0ea5e9', 'Irrigate for the', 'computed run time');
    body.push('<path d="M 124 191 H 90 v 160 H 246" stroke="currentColor" stroke-opacity="0.45" ' +
      'stroke-width="1.3" fill="none" stroke-dasharray="5 4" marker-end="url(#ghaAl)"/>');
    body.push(tx(14, 390, 'Every decision in this flowchart is a guard, and the guards come before the action, not after it. The same shape', 10.3, 600));
    body.push(tx(14, 406, 'appears in the generated C core in this section, where it is a function with the same four tests and is covered by', 10.3, 600));
    body.push(tx(14, 422, 'the host test that the build record reports.', 10.3, 600));
    return svgWrap('0 0 720 436',
      'A flowchart: read the sensors, check freshness and range, check the start threshold, check the ' +
      'lockout and daily cap, then irrigate, with refusal branches to the right and a wait loop to the left.',
      'An irrigation decision as a flowchart: four guards before one action',
      body.join(''),
      'This is the control flow lesson and the irrigation lesson meeting in one figure. The guards are ' +
      'in order of cost: a stale reading is checked before a threshold, because acting on a stale ' +
      'reading is worse than not acting at all.');
  };

  D.webstack = function () {
    return stack([
      ['Markup', 'Semantic HTML: a form is a form, a table is a table, a heading is a heading'],
      ['Styling', 'CSS and a grid system; the layout a grower reads on a tablet in a wet house'],
      ['Script', 'The language the browser runs, and the only one it runs'],
      ['Framework and state', 'Components, routing, and one place that holds what the user is looking at'],
      ['Transport', 'Fetch for requests, a socket for live values, retry and backoff for both']
    ], {
      title: 'The browser side, bottom to top, and why each layer exists',
      label: 'Five stacked layers of the web client: markup, styling, script, framework and state, transport.',
      caption: 'The order matters for a reason this course states plainly: the bottom two layers work ' +
        'with the script disabled, and a greenhouse interface that shows nothing when a script fails to ' +
        'load is an interface that shows nothing on the worst day of the year.'
    });
  };

  D.dashboard = function () {
    var body = [];
    body.push(rect(14, 14, 692, 46, '#6366f1', 0.1, 5));
    body.push(tx(28, 42, 'House 1, Zone 2', 13, 700, '#6366f1'));
    body.push(tx(200, 42, 'Live. Last update 6 s ago', 10.5, 600, '#059669'));
    body.push(tx(430, 42, 'Two alarms, one acknowledged', 10.5, 600, '#dc2626'));
    var tiles = [['Air temperature', '23.8 C', 'setpoint 24.0', '#0ea5e9'],
      ['Relative humidity', '71 per cent', 'VPD 0.87 kPa', '#8b5cf6'],
      ['Substrate moisture', '58 per cent', 'start at 55', '#059669'],
      ['Drain', '22 per cent', 'target 20 to 30', '#d97706']];
    tiles.forEach(function (t, i) {
      var x = 14 + i * 174;
      body.push(rect(x, 70, 164, 78, t[3], 0.1, 5));
      body.push(tx(x + 12, 90, t[0], 9.8, 600));
      body.push(tx(x + 12, 116, t[1], 18, 700, t[3]));
      body.push(tx(x + 12, 136, t[2], 9.4));
    });
    body.push(rect(14, 158, 450, 180, '#0ea5e9', 0.06, 5));
    body.push(tx(28, 180, 'Last 24 hours: temperature, humidity and the setpoint band', 10.5, 600));
    var pts = [];
    for (var i = 0; i <= 96; i++) {
      var h = i / 4;
      pts.push([28 + i * 4.4, 300 - 60 * (0.5 + 0.42 * Math.sin((h - 9) / 24 * 2 * Math.PI))]);
    }
    body.push('<polyline points="' + pts.map(function (p) { return p[0].toFixed(0) + ',' + p[1].toFixed(0); }).join(' ') +
      '" fill="none" stroke="#0ea5e9" stroke-width="1.8"/>');
    body.push(rect(28, 236, 422, 28, '#059669', 0.14, 2));
    body.push(tx(34, 254, 'setpoint band', 9, 600, '#059669'));
    body.push(rect(474, 158, 232, 180, '#dc2626', 0.06, 5));
    body.push(tx(488, 180, 'Alarms, newest first', 10.5, 600));
    var al = [['11:04', 'Drain sensor stale for 14 min', '#dc2626'],
      ['09:52', 'Vent 2 did not reach position', '#d97706'],
      ['06:31', 'Acknowledged: EC high on batch 4', '#64748b']];
    al.forEach(function (a, i) {
      body.push('<circle cx="494" cy="' + (202 + i * 34) + '" r="4" fill="' + a[2] + '"/>');
      body.push(tx(506, 200 + i * 34, a[0], 9.6, 700, a[2]));
      body.push(tx(506, 213 + i * 34, a[1], 9.4));
    });
    body.push(tx(14, 362, 'Four rules this layout follows: the newest number is the biggest thing on the screen; every value carries its age;', 10.3, 600));
    body.push(tx(14, 378, 'an alarm is never only a colour, because a third of the people reading it will not see the colour; and the page says', 10.3, 600));
    body.push(tx(14, 394, 'plainly when it has stopped receiving data, instead of showing the last good value as though it were current.', 10.3, 600));
    return svgWrap('0 0 720 406',
      'A dashboard wireframe: a header with live status and alarm count, four value tiles, a 24 hour ' +
      'chart with a setpoint band, and an alarm list.',
      'A greenhouse dashboard, and the four rules it obeys',
      body.join(''),
      'The numbers on the tiles are an illustration of a layout, not readings from anywhere. The ' +
      'fourth rule is the one that is almost always broken, and it is the one that gets a crop killed ' +
      'by a controller that was already dead at breakfast.');
  };

  D.backend = function () {
    var body = [arrowDefs('ghaBk', 0.7)];
    function bx(x, y, w, h, c, t, d) {
      body.push(rect(x, y, w, h, c, 0.12, 5));
      body.push(tx(x + 10, y + 18, t, 10.6, 700, c));
      if (d) body.push(lines(x + 10, y + 33, d, Math.floor(w / 5.4), 9.3, 11));
    }
    bx(14, 100, 120, 64, '#0ea5e9', 'Browser', 'Dashboard, forms, live values');
    body.push(arrow(136, 132, 178, 132, 'ghaBk'));
    bx(180, 100, 124, 64, '#6366f1', 'Reverse proxy', 'TLS ends here, rate limits applied');
    body.push(arrow(306, 132, 348, 132, 'ghaBk'));
    bx(350, 86, 140, 92, '#8b5cf6', 'API', 'Authentication, then authorisation, then the request');
    body.push(arrow(492, 118, 534, 118, 'ghaBk'));
    bx(536, 86, 170, 46, '#059669', 'Domain services', 'Climate, irrigation, crop, energy');
    body.push(arrow(492, 152, 534, 152, 'ghaBk'));
    bx(536, 140, 170, 46, '#d97706', 'Background work', 'Reports, aggregates, retries');
    body.push(arrow(621, 186, 621, 226, 'ghaBk'));
    bx(536, 228, 170, 52, '#0891b2', 'Database', 'The only durable state in the drawing');
    body.push('<path d="M 420 178 v 76 H 532" stroke="currentColor" stroke-opacity="0.45" ' +
      'stroke-width="1.3" fill="none" marker-end="url(#ghaBk)"/>');
    bx(180, 228, 124, 64, '#7c3aed', 'Message broker', 'Field nodes publish here, not to the API');
    body.push(arrow(306, 258, 348, 258, 'ghaBk'));
    bx(350, 228, 140, 52, '#dc2626', 'Ingest worker', 'Validates, stamps, stores');
    body.push(arrow(490, 254, 532, 254, 'ghaBk'));
    bx(14, 228, 120, 64, '#64748b', 'Field nodes', 'Publish readings, subscribe to commands');
    body.push(arrow(136, 258, 176, 258, 'ghaBk'));
    body.push('<path d="M 74 228 v -40 h 0" stroke="none"/>');
    body.push(arrow(74, 226, 74, 170, 'ghaBk', '#64748b'));
    body.push(tx(14, 310, 'Two paths, on purpose. A person goes through the proxy and the API, where a session can be checked and refused.', 10.3, 600));
    body.push(tx(14, 326, 'A field node goes through the broker, where it can publish while the API is being restarted, and where its messages queue', 10.3, 600));
    body.push(tx(14, 342, 'instead of being lost. Neither path writes to the database directly, and that is what makes the validation unavoidable.', 10.3, 600));
    return svgWrap('0 0 720 356',
      'A backend architecture: browser through reverse proxy to the API, which calls domain services ' +
      'and background work over one database, with field nodes publishing through a message broker to ' +
      'an ingest worker.',
      'The backend: two entry paths, one database, no direct writes',
      body.join(''),
      'The same shape serves both software lessons in this course: the request path is where ' +
      'authorisation and reporting live, and the ingest path is where identity, validation and ' +
      'back-pressure live.');
  };

  D.dbschema = function () {
    var body = [arrowDefs('ghaDb', 0.6)];
    body.push(entity(14, 20, 'house', ['id PK', 'name', 'area_m2', 'built_on'], '#0ea5e9'));
    body.push(entity(14, 130, 'zone', ['id PK', 'house_id FK', 'name', 'crop_id FK'], '#6366f1'));
    body.push(entity(14, 240, 'crop_cycle', ['id PK', 'zone_id FK', 'species', 'sown_on', 'ended_on'], '#059669'));
    body.push(entity(210, 76, 'sensor', ['id PK', 'zone_id FK', 'kind', 'unit', 'serial UNIQUE'], '#8b5cf6'));
    body.push(entity(210, 200, 'calibration', ['id PK', 'sensor_id FK', 'done_on', 'offset', 'slope'], '#0891b2'));
    body.push(entity(406, 20, 'reading', ['id PK', 'sensor_id FK', 'taken_at', 'value', 'quality',
      'UNIQUE(sensor_id,', 'taken_at)'], '#d97706', 160));
    body.push(entity(406, 180, 'setpoint', ['id PK', 'zone_id FK', 'kind', 'value', 'from_at', 'set_by'], '#7c3aed', 160));
    body.push(entity(406, 320, 'event', ['id PK', 'zone_id FK', 'at', 'kind', 'detail', 'actor'], '#dc2626', 160));
    body.push(arrow(90, 86, 90, 126, 'ghaDb'));
    body.push(arrow(90, 196, 90, 236, 'ghaDb'));
    body.push(arrow(166, 160, 206, 120, 'ghaDb'));
    body.push(arrow(284, 158, 284, 196, 'ghaDb'));
    body.push(arrow(360, 110, 402, 86, 'ghaDb'));
    body.push(arrow(166, 170, 402, 220, 'ghaDb'));
    body.push(arrow(166, 180, 402, 352, 'ghaDb'));
    body.push(tx(14, 390, 'Three decisions that are hard to reverse later, so they are made here:', 11, 700));
    body.push(tx(14, 410, 'A reading carries its quality flag in the same row as its value, so a bad reading can never be read as a good one.', 10.2));
    body.push(tx(14, 428, 'The unique constraint on sensor and timestamp is what makes a replayed file idempotent instead of a duplicate.', 10.2));
    body.push(tx(14, 446, 'A setpoint is a row with a start time and an author, not a column that gets overwritten, because the question', 10.2));
    body.push(tx(14, 464, 'asked after a crop is lost is always what the setpoint was last Tuesday and who changed it.', 10.2));
    return svgWrap('0 0 600 478',
      'An entity diagram of eight tables: house, zone, crop cycle, sensor, calibration, reading, ' +
      'setpoint and event, with foreign key arrows between them.',
      'The core schema, and the three constraints that matter most',
      body.join(''),
      'Eight tables of the schema the specification lists, drawn to show the constraints rather than ' +
      'the full column set. The replay demonstration in the build record for this section relies on ' +
      'exactly the unique constraint drawn on the reading table.');
  };

  D.iot = function () {
    return chain([
      ['Node identity', 'A unique client id and its own credential, never a shared one'],
      ['Publish', 'Reading plus unit, timestamp and quality, to a topic per sensor'],
      ['Broker', 'Holds the message until a subscriber has it, survives an API restart'],
      ['Ingest', 'Validates, de-duplicates on sensor and timestamp, stores'],
      ['Command', 'Published back on a separate topic, acknowledged by the node'],
      ['Offline buffer', 'The node keeps readings when the link drops, and replays them'],
      ['Reconcile', 'Replay is idempotent, so a reconnection cannot double a history'],
      ['Detect', 'Last-will message and a staleness check, because silence is a fault']
    ], {
      per: 4,
      title: 'Field to database, and back again, with the failures accounted for',
      label: 'An eight stage chain from node identity through publish, broker, ingest, command, ' +
        'offline buffer, reconcile and detection of silence.',
      caption: 'The last three stages are the ones that separate a demonstration from an ' +
        'installation. A node that cannot buffer loses the storm it was installed to record, and a ' +
        'system that cannot tell silence from stability reports a dead sensor as a stable value.'
    });
  };

  D.ai = function () {
    return chain([
      ['Records', 'The history the house already has: readings, setpoints, yield, labour'],
      ['Features', 'Derived quantities with meaning: light integral, degree days, drain fraction'],
      ['Model', 'Fitted on past seasons, validated on a season it never saw'],
      ['Prediction', 'With an interval, because a number without one invites false confidence'],
      ['Advice', 'A recommendation a grower can read, with the reason attached'],
      ['Decision', 'Taken by a person, who remains accountable for it'],
      ['Outcome', 'Recorded, including the times the advice was refused and why'],
      ['Retrain', 'On the outcomes, which is the only way the model learns this house']
    ], {
      per: 4, back: 'The loop closes only if the outcome of every decision is recorded, refusals included',
      title: 'Where a model can help, and where a person stays in charge',
      label: 'An eight stage chain from records through features, model, prediction, advice, decision ' +
        'and outcome to retraining, with a dashed loop back to records.',
      caption: 'This academy teaches the pipeline and does not ship a trained model, because a model ' +
        'trained on no data from this house would be a confident guess wearing the clothes of a ' +
        'measurement. The decision box is a person for the same reason.'
    });
  };

  D.twin = function () {
    var body = [arrowDefs('ghaT', 0.7)];
    body.push(rect(14, 20, 300, 280, '#0ea5e9', 0.07, 7));
    body.push(tx(28, 44, 'The physical house', 13, 700, '#0ea5e9'));
    var ph = ['Air at 23.8 C, measured by one sensor in one place',
      'A vent at some position, reported by a limit switch',
      'A substrate that is wetter at one end of the row',
      'Weather that arrives whether or not it was forecast',
      'Failures: a blocked emitter, a stuck vent, a dead probe'];
    ph.forEach(function (s, i) {
      body.push('<circle cx="34" cy="' + (68 + i * 44) + '" r="3" fill="#0ea5e9"/>');
      body.push(lines(46, 72 + i * 44, s, 40, 9.8, 12));
    });
    body.push(rect(406, 20, 300, 280, '#8b5cf6', 0.07, 7));
    body.push(tx(420, 44, 'The model of it', 13, 700, '#8b5cf6'));
    var md = ['One air temperature, uniform by assumption',
      'A vent position as a number from 0 to 100',
      'A substrate as one well-mixed volume',
      'Weather as the forecast, until the forecast is wrong',
      'No failures at all, unless a failure was modelled'];
    md.forEach(function (s, i) {
      body.push('<circle cx="426" cy="' + (68 + i * 44) + '" r="3" fill="#8b5cf6"/>');
      body.push(lines(438, 72 + i * 44, s, 40, 9.8, 12));
    });
    body.push(arrow(316, 120, 402, 120, 'ghaT', '#059669', 1.8));
    body.push(tx(359, 110, 'state, every cycle', 9.6, 700, '#059669', 'middle'));
    body.push(arrow(402, 200, 316, 200, 'ghaT', '#d97706', 1.8));
    body.push(tx(359, 190, 'prediction, if trusted', 9.6, 700, '#d97706', 'middle'));
    body.push(tx(359, 230, 'The gap between', 10, 700, null, 'middle'));
    body.push(tx(359, 244, 'the two sides is', 10, 700, null, 'middle'));
    body.push(tx(359, 258, 'the useful part', 10, 700, null, 'middle'));
    body.push(tx(14, 326, 'A twin earns its keep when the gap is watched, not when the picture is pretty. A model that tracks the house to within', 10.3, 600));
    body.push(tx(14, 342, 'half a degree for a week and then drifts two degrees in an afternoon has detected something, and that something is', 10.3, 600));
    body.push(tx(14, 358, 'usually a fault in the house rather than a fault in the model.', 10.3, 600));
    return svgWrap('0 0 720 372',
      'Two panels side by side, the physical house and the model of it, with state flowing right and ' +
      'predictions flowing left, and the gap between them labelled as the useful part.',
      'The digital twin: two columns and the gap between them',
      body.join(''),
      'The right-hand column is written as a list of assumptions rather than a list of features, ' +
      'because every one of them is a place the twin will be wrong, and knowing where it is wrong is ' +
      'what makes it safe to use.');
  };

  D.deploy = function () {
    return chain([
      ['Factory test', 'Panels and nodes proved on the bench, before anything leaves'],
      ['Install', 'Mounted, wired, labelled, and photographed as built'],
      ['Point to point', 'Every signal proved from the field device to the screen value'],
      ['Loop test', 'Every output moved from the interface, and seen to move'],
      ['Calibrate', 'Against a reference, recorded, and the record handed over'],
      ['Soak', 'Days of running with no intervention, logging everything'],
      ['Acceptance', 'The contract test, witnessed, with the result written down'],
      ['Handover', 'Drawings, records, spares, training, and a named support route']
    ], {
      per: 4,
      title: 'Deployment: eight gates, each one with a record behind it',
      label: 'An eight stage deployment chain from factory test to handover.',
      caption: 'Point to point and loop testing are separate stages because they fail differently. ' +
        'A point to point test catches a sensor wired to the wrong input; a loop test catches a valve ' +
        'wired to the wrong zone, which reads perfectly until the day it waters the wrong crop.'
    });
  };

  D.security = function () {
    return stack([
      ['Network', 'The control network is not the office network, and neither faces the internet'],
      ['Identity', 'One account per person, one credential per device, no shared logins'],
      ['Authorisation', 'What each role may change, enforced at the API and not in the interface'],
      ['Audit', 'Who changed which setpoint, when, and what it was before'],
      ['Backup', 'Automatic, off the machine, and encrypted at rest'],
      ['Recovery', 'A restore that has actually been performed, with the time it took recorded']
    ], {
      h: 48,
      title: 'Six layers, and the bottom one is the only one that is ever tested',
      label: 'Six stacked security layers: network, identity, authorisation, audit, backup, recovery.',
      caption: 'The layers are in the order they are usually built and the reverse of the order they ' +
        'are usually tested. A backup nobody has restored is a hope; the course asks for the restore ' +
        'to be done and the elapsed time written on the plan.'
    });
  };

  D.maintain = function () {
    var body = [], periods = [
      ['Every day', '#dc2626', ['Walk the house and look at the crop', 'Check alarms and acknowledge them',
        'Check drain volume and EC', 'Check filter pressure difference']],
      ['Every week', '#d97706', ['Clean filters and flush lines', 'Count sticky traps', 'Check sensor readings against a hand meter',
        'Check vent and screen travel']],
      ['Every month', '#6366f1', ['Calibrate EC and pH against buffers', 'Grease vent gearboxes',
        'Inspect the cover and the clamps', 'Test the emergency stop']],
      ['Every year', '#059669', ['Thermographic check of the switchboard', 'Insulation resistance test',
        'Structural and corrosion inspection', 'Restore a backup and time it']]
    ];
    periods.forEach(function (p, i) {
      var x = 14 + i * 176;
      body.push(rect(x, 20, 166, 42, p[1], 0.16, 6));
      body.push(tx(x + 83, 47, p[0], 12, 700, p[1], 'middle'));
      p[2].forEach(function (t, k) {
        var y = 78 + k * 54;
        body.push(rect(x, y, 166, 46, p[1], 0.06, 5));
        body.push(lines(x + 9, y + 18, t, 27, 9.6, 12));
      });
    });
    body.push(tx(14, 310, 'A maintenance plan is a schedule with names against it, not a list of good intentions. Every line above produces a', 10.3, 600));
    body.push(tx(14, 326, 'record, and the records are what turn a troubleshooting session from guesswork into a comparison with last month.', 10.3, 600));
    return svgWrap('0 0 720 340',
      'Four columns of maintenance tasks by interval: daily, weekly, monthly and annual.',
      'The maintenance plan, by interval',
      body.join(''),
      'The intervals are the ones this course recommends for a small commercial house. The annual ' +
      'column is where the two tests that nobody enjoys live, and both of them are the kind that only ' +
      'matter once.');
  };

  D.operate = function () {
    return loop([
      ['Plan', 'Crop, calendar, targets, budget, labour'],
      ['Operate', 'Climate, water, feed, crop work, to the plan'],
      ['Record', 'What was done, what was measured, what went wrong'],
      ['Review', 'Against the plan and against last season'],
      ['Improve', 'One change at a time, so the result can be attributed']
    ], {
      h: 330,
      middle: ['The professional loop',
        'The only step that is routinely skipped is recording, and it is the one the other four depend on'],
      title: 'Running a greenhouse as a business, not as a series of emergencies',
      label: 'A five stage closed loop: plan, operate, record, review, improve.',
      caption: 'One change at a time is the discipline that makes the loop worth running. Three ' +
        'changes at once and a better season teaches nothing, because nobody can say which change did it.'
    });
  };

  var KINDS = Object.keys(D);
  function diagram(key) { return D[key] ? D[key]() : null; }

  /* ---------------------------------------------------------------- section bodies */

  function learn(l) {
    return p('<strong>' + esc(l.topics.length) + ' topics</strong>, from ' +
      esc(l.mod) + ' of the specification. By the end of this lesson you should be able to ' +
      'explain, calculate or carry out each of them.') + ul(l.topics);
  }

  function intro(l, c) {
    var rows = [
      ['Lesson', l.n + ' of ' + c.n + ' in ' + c.title],
      ['Part', c.part + ', ' + c.modules],
      ['Module', l.mod],
      ['Level', c.level],
      ['Project', l.project ? { raw: '<a href="greenhouse-projects.html?id=' + esc(l.project) + '">' +
        esc(l.project) + '</a>, the build this lesson feeds' } : 'None. This lesson is theory that other lessons build on.']
    ];
    return table(['', ''], rows) + p('<strong>About this part.</strong> ' + esc(c.about));
  }

  function concepts(l) { return pe(l.x); }

  function detail(l, det) {
    if (!det) return null;
    var o = [];
    o.push(p('<strong>Why this lesson is here.</strong> ' + esc(det.why)));
    if (det.arch) o.push(box('note', 'Where this sits in the system.', pe(det.arch)));
    return o.join('');
  }

  function theory(l) {
    var o = [];
    if (l.f) {
      var f = l.f;
      o.push('<h4 class="h6 mt-0">' + esc(f.n) + '</h4>');
      o.push('<div class="formula">' + esc(f.e) + '</div>');
      if (f.where && f.where.length) {
        o.push(table(['Symbol', 'Meaning', 'Unit'], f.where.map(function (w) {
          return [{ code: w[0] }, w[1], w[2]];
        })));
      }
      if (f.ex) o.push(box('example', 'Worked example.', pe(f.ex)));
      if (f.assume) o.push(box('warn', 'What this relation assumes.', pe(f.assume)));
    }
    if (l.calc && l.calc.length) {
      o.push(p('<strong>Calculators for this lesson.</strong> Each one carries its own assumptions and ' +
        'reference cases, and every reference case is checked by the test page on this site.'));
      o.push(chips(l.calc.map(calcChip)));
    }
    if (!o.length) return null;
    return o.join('');
  }

  function materials(l) {
    var pr = l.project && G.project ? G.project(l.project) : null;
    if (!pr || !pr.mats || !pr.mats.length) return null;
    return p('<strong>From ' + esc(pr.id) + ', ' + esc(pr.name) + '.</strong> These are the components ' +
      'the project built from this lesson needs. Quantities are per build.') +
      table(['Item', 'Specification', 'Qty', 'Why it is in the list'], pr.mats.map(function (m) {
        return [m[0], m[1], m[2], m[3]];
      })) +
      p('<span class="text-muted small">No price is given anywhere in this table. Prices move, and a ' +
        'price written in a lesson is wrong within a year.</span>');
  }

  function steps(det) {
    if (!det || !det.steps || !det.steps.length) return null;
    return p('<strong>In order.</strong> Each step assumes the one before it has been finished and ' +
      'checked, not merely started.') + ol(det.steps);
  }

  function practical(l, det) {
    if (!det || !det.app) return null;
    return box('example', 'A case from practice.', pe(det.app));
  }

  function exercise(l) {
    if (!l.ex) return null;
    return box('exercise', 'Engineering exercise.', pe(l.ex));
  }

  function check(det) {
    if (!det) return null;
    var o = [];
    if (det.err && det.err.length) {
      o.push(p('<strong>Three beliefs to check against.</strong> Each of these is believed by somebody ' +
        'competent, for a reason that is not stupid. The third column is what is actually the case.'));
      o.push(table(['The belief', 'Why it is believable', 'What is actually true'],
        det.err.map(function (e) { return [e[0], e[1], e[2]]; })));
    }
    if (det.tshoot && det.tshoot.length) {
      o.push(p('<strong>Troubleshooting.</strong> Symptom, the cause that is usually behind it, and the ' +
        'next thing to do about it.'));
      o.push(table(['Symptom', 'Likely cause', 'What to do'],
        det.tshoot.map(function (t) { return [t[0], t[1], t[2]]; })));
    }
    return o.length ? o.join('') : null;
  }

  function resources(l) {
    var o = [], links = [];
    links.push('<a class="chip" href="greenhouse-spec.html"><i class="bi bi-file-earmark-text"></i> ' +
      'The specification this academy implements</a>');
    if (l.project) {
      links.push('<a class="chip" href="greenhouse-projects.html?id=' + esc(l.project) +
        '"><i class="bi bi-cpu"></i> ' + esc(l.project) + ': generated files, wiring, bill of materials</a>');
    }
    if (l.calc && l.calc.length) {
      links.push('<a class="chip" href="tools.html"><i class="bi bi-calculator"></i> All greenhouse calculators</a>');
    }
    links.push('<a class="chip" href="tests.html"><i class="bi bi-check2-square"></i> The test page, ' +
      'which checks every reference case on this site</a>');
    o.push(p('<strong>What there is to take away.</strong> The downloadable material on this site is the ' +
      'generated engineering output, not a lesson handout: source files, netlists, wiring tables and ' +
      'bills of materials, each with a download button beside it on the project page.'));
    o.push(chips(links));
    o.push(p('<span class="text-muted small">This page prints. Use the browser print command for a paper ' +
      'copy; the navigation, buttons and quiz controls are left out of the printed version.</span>'));
    return o.join('');
  }

  function summary(l) {
    if (!l.pts || !l.pts.length) return null;
    return p('<strong>What to carry out of this lesson.</strong>') + ul(l.pts);
  }

  function related(l) {
    var o = [], sibs = (G.lessonsOfModule ? G.lessonsOfModule(l.mod) : []).filter(function (s) {
      return s.id !== l.id;
    });
    if (sibs.length) {
      o.push(p('<strong>Other lessons in ' + esc(l.mod) + '.</strong>'));
      o.push('<ul class="tight">' + sibs.map(function (s) {
        return '<li><a href="greenhouse-lesson.html?id=' + esc(s.id) + '">' + esc(s.t) + '</a></li>';
      }).join('') + '</ul>');
    }
    var pls = G.projectsForLesson ? G.projectsForLesson(l.id) : [];
    if (pls && pls.length) {
      o.push(p('<strong>Projects that use this lesson.</strong>'));
      o.push('<ul class="tight">' + pls.map(function (pr) {
        return '<li><a href="greenhouse-projects.html?id=' + esc(pr.id) + '">' + esc(pr.id) + ' &mdash; ' +
          esc(pr.name) + '</a>: ' + esc(pr.cap) + '</li>';
      }).join('') + '</ul>');
    }
    var c = G.course(l.course);
    if (c) {
      o.push(p('<strong>The course this lesson belongs to.</strong> <a href="greenhouse.html?course=' +
        esc(c.slug) + '">' + esc(c.title) + '</a>, ' + esc(c.n) + ' lessons.'));
    }
    return o.length ? o.join('') : null;
  }

  function refs(l) {
    if (!l.ref || !l.ref.length) return null;
    return p('<strong>' + esc(l.ref.length) + ' references.</strong> Every one of them is a real ' +
      'publication with a real identifier; the specification list on this site records which ones were ' +
      'checked against a catalogue and which were not.') +
      '<ol class="tight">' + l.ref.map(refItem).join('') + '</ol>';
  }

  function next(l) {
    var nb = G.neighbours ? G.neighbours(l.id) : { prev: null, next: null };
    var o = [];
    if (nb.next) {
      o.push(p('<strong>Next.</strong> <a href="greenhouse-lesson.html?id=' + esc(nb.next.id) + '">' +
        esc(nb.next.t) + '</a> &mdash; ' + esc(nb.next.mod) + '.'));
    } else {
      o.push(p('<strong>This is the last lesson of the academy.</strong> What follows it is not another ' +
        'lesson but the capstone and the engineering projects, where the nine courses are built rather ' +
        'than read.'));
    }
    if (nb.prev) {
      o.push(p('<span class="text-muted small">Previous: <a href="greenhouse-lesson.html?id=' +
        esc(nb.prev.id) + '">' + esc(nb.prev.t) + '</a>.</span>'));
    }
    return o.join('');
  }

  /* ---------------------------------------------------------------- assembly */

  function bodyFor(sec, l, c, det) {
    switch (sec.id) {
      case 's01': return learn(l);
      case 's02': return intro(l, c);
      case 's03': return concepts(l);
      case 's04': return detail(l, det);
      case 's05': return theory(l);
      case 's06': return diagram(l.svg);
      case 's07': return null;   /* always empty, and section() says why in full */
      case 's08': return materials(l);
      case 's09': return steps(det);
      case 's10': return practical(l, det);
      case 's11': return exercise(l);
      case 's12': return check(det);
      case 's13': return quiz(l.q, l.id.toLowerCase());
      case 's14': return resources(l);
      case 's15': return summary(l);
      case 's16': return related(l);
      case 's17': return refs(l);
      case 's18': return next(l);
      default: return null;
    }
  }

  /* Why a section is empty, said in the words that fit that section rather than one phrase reused
     eighteen times. */
  var WHYEMPTY = {
    s04: 'This lesson has no expanded commentary beyond the concepts above.',
    s05: 'This lesson states no formula of its own and has no calculator attached to it.',
    s06: 'No figure on this site carries the idea of this lesson.',
    s08: 'This lesson has no project attached, so there is no bill of materials belonging to it.',
    s09: 'This lesson has no procedure of its own; it is read rather than carried out.',
    s10: 'No case from practice is recorded for this lesson.',
    s11: 'No exercise is set for this lesson.',
    s12: 'No misconception table or troubleshooting table is recorded for this lesson.',
    s13: 'No quiz questions are written for this lesson.',
    s15: 'No summary points are recorded for this lesson.',
    s16: 'This lesson is the only one in its module and no project cites it.',
    s17: 'No references are listed against this lesson.'
  };

  function sections(l) {
    if (!l) return [];
    var c = G.course(l.course) || { title: '', part: '', modules: '', level: '', about: '', n: 0 };
    var det = G.detail ? G.detail(l.id) : null;
    return SECTIONS.map(function (sec) {
      var html;
      if (sec.id === 's07') {
        html = box('note', 'There are no photographs on this site, and that is deliberate.',
          '<p class="mb-0">' + esc(G.photoNote || '') + '</p>' +
          '<p class="mb-0 mt-2">The engineering drawing in section 6 above is the illustration for this ' +
          'lesson. It is drawn from the same numbers the lesson states, which a photograph could not be.</p>');
      } else {
        html = bodyFor(sec, l, c, det);
        if (!html) html = missing(sec, WHYEMPTY[sec.id] || 'This section has no material in this lesson.');
      }
      return { id: sec.id, n: SECTIONS.indexOf(sec) + 1, title: sec.title, clause: sec.clause,
        what: sec.what, html: html };
    });
  }

  /* How many of the eighteen carry material, for the honest count the lesson page prints. */
  function filled(l) {
    var c = G.course(l.course), det = G.detail ? G.detail(l.id) : null, n = 0;
    SECTIONS.forEach(function (sec) {
      if (sec.id === 's07') return;
      if (bodyFor(sec, l, c || {}, det)) n++;
    });
    return { filled: n, total: SECTIONS.length, empty: SECTIONS.length - n };
  }

  AR.ghaLesson = {
    sections: sections,
    filled: filled,
    titles: TITLES,
    clauses: CLAUSES,
    structure: SECTIONS,
    diagram: diagram,
    diagramKinds: KINDS,
    h: { p: p, pe: pe, ul: ul, ol: ol, table: table, box: box, none: none, chips: chips,
      calcChip: calcChip, refItem: refItem, quiz: quiz, svgWrap: svgWrap }
  };
}());
