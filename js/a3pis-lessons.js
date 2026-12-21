/* AgroRobot Academy — A3PIS lesson renderer.

   A3PIS is a software and manufacturing specification. It contains no curriculum: no lesson
   titles, no section list, no teaching requirements of any kind. So the nineteen sections this
   renderer builds are not taken from the document and are not presented as though they were.
   They are the authoring standard this site already uses for the Cocoon Sorting and GrainStorage
   academies, recorded in AR.a3pisSrs.sectionStandard, and every lesson page names that fact.

   Where a section genuinely has nothing — no procedure belongs to a theory lesson, no parts list
   belongs to a lesson with no build — it says so in a sentence and names what was asked for, so a
   reader can see the absence and judge it. Padding nineteen sections with filler would be a worse
   failure than a short lesson and much harder to notice.

   Section 7, drawings and generated files, is the one section that is never empty and never
   illustrated by a photograph. There are no photographs of a farm workshop on this site, because
   this site has never been inside one; the figure in section 6 is drawn from the same numbers the
   lesson states, which no photograph could be.

   Exposes AR.a3pLesson = { sections, filled, titles, structure, diagram, diagramKinds, h }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.a3pis;
  var S = AR.a3pisSrs;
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
  /* Table cells are escaped, which is what a table of prose wants. A cell that has to carry a
     link or a code span is passed as { raw: html } or { code: text }, so opting out of the
     escaping is deliberate and visible rather than accidental. */
  function cell(c) {
    if (c && typeof c === 'object' && c.raw !== undefined) return c.raw;
    if (c && typeof c === 'object' && c.code !== undefined) return '<code>' + esc(c.code) + '</code>';
    return esc(c);
  }
  function table(head, rows) {
    if (!rows || !rows.length) return '';
    return '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr>' +
      head.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + cell(c) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function box(kind, title, body) {
    return '<div class="' + kind + '">' + (title ? '<strong>' + esc(title) + '</strong> ' : '') + body + '</div>';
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
  /* Every reference record carries exactly what the Crossref record held: a authors, y year,
     t title, j container, v volume, p pages, doi, kind. Nothing was filled in by hand, so a field
     the catalogue did not give is simply absent from the line rather than guessed at. */
  function refItem(id) {
    var r = S && S.ref ? S.ref(id) : null;
    if (!r) return '';
    var bits = [r.a ? esc(r.a) : '<span class="text-muted">[no author in the catalogue record]</span>',
      r.y ? '(' + esc(r.y) + ').' : '(no year in the catalogue record).',
      esc(r.t) + '.'];
    if (r.j) bits.push('<em>' + esc(r.j) + '</em>' + (r.v ? ', ' + esc(r.v) : '') +
      (r.p ? ', ' + esc(r.p) : '') + '.');
    return '<li id="ref-' + esc(id) + '">' + bits.join(' ') +
      ' <span class="text-muted">' + esc(r.kind || 'record') + '. DOI <code>' + esc(r.doi) +
      '</code></span></li>';
  }
  function refChip(id) {
    var r = S && S.ref ? S.ref(id) : null;
    if (!r) return '';
    var first = String(r.a).split(';')[0].trim();
    return '<a class="chip" href="printing.html?t=refs#ref-' + esc(id) + '">' +
      '<i class="bi bi-journal-text"></i> ' + esc(first + (r.y ? ' ' + r.y : '')) + '</a>';
  }
  function quiz(qs, base) {
    if (!qs || !qs.length) return '';
    return qs.map(function (q, i) {
      return '<div class="panel mb-2"><p class="mb-2"><strong>' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>' +
        '<ol type="a" class="tight">' + q.o.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol>' +
        '<details id="' + esc(base + '-q' + i) + '"><summary>Answer</summary><div class="quiz-a">' +
        '<p class="mb-1"><strong>' + esc(String.fromCharCode(97 + q.a) + ') ' + q.o[q.a]) + '</strong></p>' +
        '<p class="mb-0">' + esc(q.why) + '</p></div></details></div>';
    }).join('');
  }

  /* ---------------------------------------------------------------- the nineteen sections */
  var CLAUSE = 'this site has its own authoring standard, item ';
  var SECTIONS = (S && S.sectionStandard ? S.sectionStandard : []).map(function (t, i) {
    return { id: 's' + (i + 1 < 10 ? '0' : '') + (i + 1), n: i + 1, title: t, clause: CLAUSE + (i + 1) };
  });
  var TITLES = SECTIONS.map(function (s) { return s.title; });

  function missing(sec, why) {
    return box('note', 'Nothing for this section.',
      '<p class="mb-0">' + esc(why) + ' It is item ' + sec.n + ' of the nineteen, and this lesson ' +
      'carries no material for it, so it is left empty rather than filled.</p>');
  }

  /* ---------------------------------------------------------------- figure toolkit.
     Fifty-one figures are asked for, one per lesson, and fifty-one hand-cut drawings would be
     fifty-one chances to draw something the text contradicts. So the shapes that recur — a layered
     stack, a chain of stages, compared columns, a bar chart, a plotted curve, an entity sketch, a
     closed loop, a matrix — are generators fed from the same numbers the lesson states. A figure
     that is a sketch of a real thing is drawn by hand, because a generator would only blur it.

     Every curve that can be computed is computed here, at render time, from the published relation
     rather than traced from a picture, so a curve and the calculator behind it cannot drift apart.
     Where a figure carries numbers chosen for illustration rather than measured, its caption says
     so in those words. */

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
      (rx === undefined ? 6 : rx) + '" fill="' + colour + '" fill-opacity="' +
      (fillOp === undefined ? 0.12 : fillOp) + '" stroke="' + colour + '" stroke-width="1.4"/>';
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

  /* A layered stack, top row first. rows = [name, detail] */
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

  /* A chain of stages, left to right, wrapped into rows of per. nodes = [name, detail] */
  function chain(nodes, opts) {
    opts = opts || {};
    var per = opts.per || 4, bw = opts.bw || 132, bh = opts.bh || 74, gx = 26, gy = 30;
    var w = per * bw + (per - 1) * gx + 16, body = [arrowDefs('a3pA')];
    var rows = Math.ceil(nodes.length / per);
    nodes.forEach(function (nd, i) {
      var r = Math.floor(i / per), c = i % per;
      var x = 8 + c * (bw + gx), y = 8 + r * (bh + gy), col = PAL[i % PAL.length];
      body.push(rect(x, y, bw, bh, col, 0.12, 7));
      body.push(tx(x + 9, y + 18, nd[0], 11.5, 700, col));
      body.push(lines(x + 9, y + 34, nd[1], 20, 9.5, 11));
      if (i < nodes.length - 1) {
        if (c < per - 1) body.push(arrow(x + bw + 3, y + bh / 2, x + bw + gx - 3, y + bh / 2, 'a3pA'));
        else body.push('<path d="M ' + (x + bw / 2) + ' ' + (y + bh + 3) + ' v ' + (gy - 10) +
          ' H ' + (8 + bw / 2) + ' v 7" stroke="currentColor" stroke-opacity="0.5" ' +
          'stroke-width="1.4" fill="none" marker-end="url(#a3pA)"/>');
      }
    });
    var hh = 8 + rows * (bh + gy) - gy + 8;
    return svgWrap('0 0 ' + w + ' ' + hh, opts.label, opts.title, body.join(''), opts.caption);
  }

  /* Columns compared side by side. groups = { title, items } */
  function cols(groups, opts) {
    opts = opts || {};
    var cw = opts.cw || 150, gx = 14, maxItems = 0, rowsTall = 0;
    groups.forEach(function (g) {
      if (g.items.length > maxItems) maxItems = g.items.length;
      var t = 0;
      g.items.forEach(function (it) { t += wrap(it, 22).length; });
      if (t > rowsTall) rowsTall = t;
    });
    var h = 34 + rowsTall * 13 + maxItems * 5 + 10, body = [];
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
    var lw = opts.lw || 190, bw = 290, bh = 20, gap = 10, body = [];
    rows.forEach(function (r, i) {
      var y = 14 + i * (bh + gap), c = PAL[i % PAL.length];
      body.push(tx(lw - 8, y + 14, r[0], 10.5, null, null, 'end'));
      body.push(rect(lw, y, bw, bh, 'currentColor', 0.05, 3));
      body.push(rect(lw, y, Math.max(2, bw * (r[1] / max)), bh, c, 0.55, 3));
      body.push(tx(lw + bw + 8, y + 14, r[2], 10.5, 600, c));
    });
    return svgWrap('0 0 ' + (lw + bw + 130) + ' ' + (14 + rows.length * (bh + gap) + 10), opts.label,
      opts.title, body.join(''), opts.caption);
  }

  /* An xy plot. series = { name, pts, colour, dash } */
  function plot(series, opts) {
    var W = opts.w || 560, H = opts.h || 290, L = 64, R = 18, T = 16, B = 46;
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
      body.push('<polyline points="' + s.pts.map(function (q) {
        return px(q[0]).toFixed(1) + ',' + py(q[1]).toFixed(1);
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

  /* Entity sketch, for the schema and API figures. */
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
    var body = [arrowDefs('a3pL'), '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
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
      var a3 = -Math.PI / 2 + (i + 0.62) * 2 * Math.PI / n;
      body.push(arrow(cx + rx * Math.cos(a2), cy + ry * Math.sin(a2),
        cx + rx * Math.cos(a3), cy + ry * Math.sin(a3), 'a3pL'));
    });
    if (opts.middle) {
      body.push(tx(cx, cy - 6, opts.middle[0], 11.5, 700, null, 'middle'));
      wrap(opts.middle[1], 30).forEach(function (l, k) {
        body.push(tx(cx, cy + 12 + k * 12, l, 9.8, null, null, 'middle'));
      });
    }
    return svgWrap('0 0 ' + W + ' ' + H, opts.label, opts.title, body.join(''), opts.caption);
  }

  /* A grid with row and column headings, for the figures that are really a matrix. */
  function matrix(colsIn, rowsIn, cells, opts) {
    opts = opts || {};
    var cw = opts.cw || 118, rh = opts.rh || 46, lw = opts.lw || 136;
    var W = lw + colsIn.length * cw + 10, H = 34 + rowsIn.length * rh + 10, body = [];
    colsIn.forEach(function (c, j) {
      body.push(tx(lw + j * cw + cw / 2, 24, c, 10.8, 700, PAL[j % PAL.length], 'middle'));
    });
    rowsIn.forEach(function (r, i) {
      var y = 34 + i * rh;
      body.push(tx(lw - 8, y + rh / 2 + 4, r, 10.5, 600, null, 'end'));
      colsIn.forEach(function (c, j) {
        var x = lw + j * cw, v = (cells[i] || [])[j] || '';
        body.push(rect(x + 2, y + 2, cw - 4, rh - 4, PAL[j % PAL.length], 0.07, 5));
        wrap(v, 18).slice(0, 3).forEach(function (l, k) {
          body.push(tx(x + cw / 2, y + 18 + k * 11, l, 9.4, null, null, 'middle'));
        });
      });
    });
    return svgWrap('0 0 ' + W + ' ' + H, opts.label, opts.title, body.join(''), opts.caption);
  }

  /* The relations the figures share with the calculators, evaluated here rather than traced. */
  function esHpa(t) { return 6.112 * Math.exp((17.62 * t) / (243.12 + t)); }
  function dewpoint(t, rh) {
    var g = Math.log(rh / 100) + (17.62 * t) / (243.12 + t);
    return (243.12 * g) / (17.62 - g);
  }

  var D = {};

  /* ---------------------------------------------------------------- C01 foundations */

  D.families = function () {
    return cols([
      { title: 'Material extrusion', items: ['FDM and FFF', 'Thermoplastic filament',
        'Cheapest consumables', 'Anisotropic by layer', 'The only family A3PIS integrates first'] },
      { title: 'Vat photopolymer', items: ['SLA, DLP, LCD', 'Liquid resin cured by light',
        'Finest detail of the five', 'Resin is a skin and eye hazard', 'Phase 2 in the roadmap'] },
      { title: 'Powder bed fusion', items: ['SLS and MJF for polymer', 'No support structure needed',
        'Strongest polymer parts', 'Loose powder is explosible', 'Needs a sealed room, not a shed'] },
      { title: 'Metal and the rest', items: ['DMLS, binder jetting, sheet',
        'Inert gas and heat treatment', 'Highest capital cost by far',
        'Not a farm workshop process', 'Later phases or never'] }
    ], {
      title: 'The process families, and why a farm starts with extrusion',
      label: 'Four compared columns: material extrusion, vat photopolymer, powder bed fusion, and metal processes.',
      caption: 'The ordering is an argument, not a preference. Extrusion is the only family whose ' +
        'consumables, ventilation and failure modes a workshop can own without a separate safety case.'
    });
  };

  D.extrusion = function () {
    /* The volumetric limit is the same relation the flow-limit calculator uses: Q equals width
       times height times speed. The curve is the speed that one nozzle can sustain at a stated
       volumetric ceiling, so it is computed, not drawn. */
    var qmax = 11, pts1 = [], pts2 = [], pts3 = [];
    for (var i = 1; i <= 60; i++) {
      var w = 0.2 + i * 0.01;
      pts1.push([w, qmax / (w * 0.12)]);
      pts2.push([w, qmax / (w * 0.2)]);
      pts3.push([w, qmax / (w * 0.3)]);
    }
    return plot([
      { name: '0.12 mm layer', pts: pts1 },
      { name: '0.20 mm layer', pts: pts2 },
      { name: '0.30 mm layer', pts: pts3 }
    ], {
      x0: 0.2, x1: 0.8, y0: 0, y1: 260,
      xticks: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8], yticks: [0, 50, 100, 150, 200, 250],
      xlabel: 'Extrusion width (mm)',
      ylabel: 'Highest sustainable speed (mm/s)',
      marks: [[0.45, qmax / (0.45 * 0.2), 'a common setting, about 122 mm/s']],
      title: 'What a hot end can actually sustain, at a volumetric ceiling of 11 cubic mm per second',
      label: 'Three falling curves of sustainable speed against extrusion width, one per layer height.',
      caption: 'Computed from Q = w h v at a volumetric ceiling of 11 cubic mm per second, which is ' +
        'an illustrative figure for a typical 0.4 mm brass nozzle and not a measurement of any hot ' +
        'end. The shape is the lesson: speed, width and layer height are one setting with three names.'
    });
  };

  D.domains = function () {
    return chain([
      ['Irrigation', 'Emitters, filters, manifolds, fittings'],
      ['Greenhouse', 'Clips, hinges, gutters, vent hardware'],
      ['Hydroponics', 'Net pots, channels, lids, spray bars'],
      ['Livestock', 'Feeders, drinkers, tags, gate parts'],
      ['Crop equipment', 'Seed plates, guards, brackets'],
      ['Robotics', 'Mounts, housings, grippers, covers'],
      ['Tools and jigs', 'Templates, fixtures, handles'],
      ['Sensor housings', 'Enclosures, glands, sun shields']
    ], {
      per: 4,
      title: 'The eight equipment domains A3PIS names, and what each wants printed',
      label: 'Eight chained domains, from irrigation through to sensor housings.',
      caption: 'Each domain gets its own design studio in the specification. The common thread is ' +
        'that the part is small, polymeric, and standing between a machine and a season.'
    });
  };

  D.repository = function () {
    return stack([
      ['Documents and standards', 'Specifications, handbooks and procedures held as files, not as links'],
      ['Design library', 'Parametric models, approved revisions and their engineering record'],
      ['Material database', 'Polymer properties, batch records, drying and storage rules'],
      ['Calculation and simulation', 'Deterministic engines, their inputs, their versions and their outputs'],
      ['Local file repository', 'Every artefact on disk, addressed by hash, never by a remote URL'],
      ['Offline package mirror', 'The dependency set the whole platform installs from, with no network']
    ], {
      title: 'An offline repository is six stores, not one folder',
      label: 'Six stacked layers of the offline repository, from documents down to the package mirror.',
      caption: 'The last layer is the one that is usually forgotten and the one that decides whether ' +
        'the system can be rebuilt after a disk failure with no internet in reach.'
    });
  };

  D.roles = function () {
    var r = (S.roles || []).map(function (x) { return String(x).replace(/\.$/, ''); });
    return cols([
      { title: 'Administer', items: r.slice(0, 2).concat(['Hold the keys, not the work']) },
      { title: 'Design', items: r.slice(2, 7) },
      { title: 'Produce', items: r.slice(7, 11) },
      { title: 'Use and read', items: r.slice(11) }
    ], {
      cw: 158,
      title: 'The fourteen roles A3PIS names, grouped by what they are allowed to break',
      label: 'Fourteen roles sorted into four columns: administer, design, produce, and use and read.',
      caption: 'The grouping is this academy, not the document; the fourteen names are the document. ' +
        'A role is a list of things somebody may change, and every one of them is a way to break a crop.'
    });
  };

  /* ---------------------------------------------------------------- C02 geometry */

  D.brep = function () {
    return cols([
      { title: 'Boundary representation', items: ['Faces, edges and vertices with exact surfaces',
        'A sphere is a sphere, not a polygon', 'Booleans are exact and expensive',
        'The format CAD exchange is built on', 'STEP, IGES, BREP'] },
      { title: 'Constructive solid geometry', items: ['A tree of primitives and set operations',
        'Always a valid solid by construction', 'Cheap to edit, hard to fillet',
        'Lives inside the feature history', 'The idea behind parametric modelling'] },
      { title: 'Mesh', items: ['A triangle soup approximating a surface', 'Cheap, universal, lossy',
        'Can be invalid in ways a solid cannot', 'What the printer eventually needs',
        'STL, 3MF, OBJ'] },
      { title: 'Voxel and implicit', items: ['A field evaluated at a point',
        'Lattices and gradients come free', 'Resolution is memory',
        'Rare in agricultural parts', 'Mentioned, not integrated'] }
    ], {
      title: 'Four ways to say what a solid is, and what each one gives up',
      label: 'Four compared columns: boundary representation, constructive solid geometry, mesh, and voxel and implicit.',
      caption: 'A3PIS keeps the exact representation as the master and treats the mesh as an export. ' +
        'Reversing that is the single most common way a design library loses the ability to be edited.'
    });
  };

  D.parametric = function () {
    return chain([
      ['Sketch', 'Profile with dimensions and constraints'],
      ['Feature', 'Pad, pocket, revolve, loft'],
      ['History', 'Ordered tree, each step on the last'],
      ['Parameters', 'Named values the whole tree reads'],
      ['Rebuild', 'Change a value, re-run the tree'],
      ['Failure', 'A later feature loses its reference'],
      ['Repair', 'Re-attach, or reorder the tree'],
      ['Revision', 'The rebuilt model, recorded and approved']
    ], {
      per: 4,
      title: 'The feature history, and the failure that comes with it',
      label: 'Eight chained stages from sketch to revision, including feature failure and repair.',
      caption: 'The sixth box is the price of the first five. A parametric model is a program, and a ' +
        'program that references a face by its position will break the day a feature is inserted above it.'
    });
  };

  D.assembly = function () {
    /* Worst-case against statistical, computed from the same relation as the tolerance calculator:
       the arithmetic sum against the root sum of squares, for n identical parts. */
    var t = 0.2, wc = [], rss = [];
    for (var n = 1; n <= 12; n++) {
      wc.push([n, n * t]);
      rss.push([n, Math.sqrt(n) * t]);
    }
    return plot([
      { name: 'Worst case, arithmetic sum', pts: wc },
      { name: 'Statistical, root sum of squares', pts: rss }
    ], {
      x0: 1, x1: 12, y0: 0, y1: 2.6,
      xticks: [1, 2, 4, 6, 8, 10, 12], yticks: [0, 0.5, 1, 1.5, 2, 2.5],
      xlabel: 'Number of parts in the stack',
      ylabel: 'Stack tolerance (mm)',
      marks: [[6, 6 * t, 'worst case at six parts, 1.20 mm'],
        [6, Math.sqrt(6) * t, 'statistical at six parts, 0.49 mm', '#059669']],
      title: 'Two ways to add up a tolerance stack, and why the answer matters',
      label: 'Two rising curves of stack tolerance against part count: a straight line for worst case and a square-root curve for the statistical sum.',
      caption: 'Computed for twelve identical parts each held to plus or minus 0.2 mm. The statistical ' +
        'sum is only honest when the parts really are independent and centred, which for a short print ' +
        'run of one machine they usually are not.'
    });
  };

  D.mesh = function () {
    var body = [arrowDefs('a3pM')];
    body.push(tx(16, 22, 'A closed triangulated surface, and the four ways it goes wrong', 12.5, 700));
    var shapes = [
      ['Closed and manifold', 'Every edge has exactly two faces. V - E + F = 2.', '#059669'],
      ['Hole', 'An edge with one face. The slicer cannot tell inside from outside.', '#dc2626'],
      ['Non-manifold edge', 'An edge shared by three faces. Two solids meet at a seam.', '#d97706'],
      ['Flipped normal', 'A face pointing inward. The surface is closed and still wrong.', '#6366f1'],
      ['Self-intersection', 'Two faces crossing. Valid topology, impossible solid.', '#8b5cf6']
    ];
    shapes.forEach(function (s, i) {
      var x = 12 + (i % 3) * 196, y = 38 + Math.floor(i / 3) * 112;
      body.push(rect(x, y, 186, 100, s[2], 0.08, 7));
      body.push(tx(x + 10, y + 20, s[0], 11, 700, s[2]));
      body.push(lines(x + 10, y + 38, s[1], 26, 9.6, 12));
      /* A small triangle pair, drawn once and annotated differently in each panel. */
      var tx0 = x + 118, ty0 = y + 64;
      body.push('<path d="M ' + tx0 + ' ' + ty0 + ' l 26 0 l -13 -22 z" fill="' + s[2] +
        '" fill-opacity="0.2" stroke="' + s[2] + '" stroke-width="1.3"/>');
      if (i !== 1) body.push('<path d="M ' + tx0 + ' ' + ty0 + ' l 26 0 l 13 22 l -26 0 z" fill="' +
        s[2] + '" fill-opacity="0.12" stroke="' + s[2] + '" stroke-width="1.3"/>');
    });
    return svgWrap('0 0 600 262', 'Five panels showing a valid closed mesh and the four invalid cases: hole, non-manifold edge, flipped normal and self-intersection.',
      'Mesh validity: what the Euler test catches and what it does not', body.join(''),
      'The Euler relation catches the first two cases and is blind to the last two. A mesh that ' +
      'passes V - E + F = 2 has been checked for one thing only, which is why the repair pipeline ' +
      'has more stages than that one test.');
  };

  D.formats = function () {
    var f = (S.formats || []);
    return table(['Format', 'What A3PIS uses it for'], f.map(function (r) { return [r[0], r[1]]; })) +
      cols([
        { title: 'Keeps the solid', items: ['STEP', 'IGES', 'BREP',
          'Exact surfaces survive', 'No feature history survives'] },
        { title: 'Keeps a surface', items: ['STL', '3MF', 'OBJ', 'AMF',
          'Triangles only, chord error forever'] },
        { title: 'Keeps a drawing', items: ['DXF', 'SVG', 'Two dimensions, annotated',
          'For the sheet, not the machine'] },
        { title: 'Keeps instructions', items: ['G-code', 'One machine, one material, one setting',
          'Nothing in it can be re-sliced'] }
      ], {
        title: 'Twelve formats, four things they can carry',
        label: 'Four columns grouping the twelve exchange formats by what survives the export.',
        caption: 'Reading the table and the columns together is the lesson: the question is never ' +
          'which format is best but which loss you can afford at that point in the pipeline.'
      });
  };

  D.dfam = function () {
    /* Cusp height against wall angle, the same relation as the tolerance calculator:
       cusp = layer height times the cosine of the angle from vertical. */
    var out = [];
    [0.1, 0.2, 0.3].forEach(function (h) {
      var pts = [];
      for (var a = 0; a <= 85; a += 1) pts.push([a, h * Math.cos(a * Math.PI / 180)]);
      out.push({ name: h.toFixed(2) + ' mm layer', pts: pts });
    });
    return plot(out, {
      x0: 0, x1: 85, y0: 0, y1: 0.32,
      xticks: [0, 15, 30, 45, 60, 75], yticks: [0, 0.1, 0.2, 0.3],
      xlabel: 'Wall angle from vertical (degrees)',
      ylabel: 'Staircase cusp height (mm)',
      marks: [[45, 0.2 * Math.cos(Math.PI / 4), 'at 45 degrees, 0.141 mm on a 0.2 mm layer']],
      title: 'Why a sloped face is rougher than a vertical one, and by exactly how much',
      label: 'Three falling curves of cusp height against wall angle, one per layer height.',
      caption: 'Computed from cusp = h cos(theta), the standard staircase relation. It says something ' +
        'a surface finish table cannot: the finish of a face is decided when the part is oriented, ' +
        'not when the layer height is chosen.'
    });
  };

  /* ---------------------------------------------------------------- C03 library and AI */

  D.catalogue = function () {
    return matrix(
      ['Identity', 'Geometry', 'Evidence'],
      ['A part worth keeping', 'A part not worth keeping'],
      [['Part number, revision, owner, approval date',
        'Parametric master plus every export, each hashed',
        'Calculation, material, test record, print history'],
        ['A filename and a date modified',
          'One STL, origin unknown, units guessed',
          'Somebody remembers that it worked once']],
      {
        cw: 160, rh: 72,
        title: 'What separates a design library from a folder of STL files',
        label: 'A two by three matrix comparing a catalogued part with an uncatalogued one across identity, geometry and evidence.',
        caption: 'The second row is not a straw man. It is what every workshop folder looks like after ' +
          'two years, and it is why the specification spends twenty-four requirements on the library.'
      });
  };

  D.approval = function () {
    return chain([
      ['Draft', 'Author works, nobody else may print it'],
      ['Submitted', 'Frozen for review, inputs recorded'],
      ['Under review', 'A second engineer reads it, not the author'],
      ['Approved', 'Revision fixed, release recorded'],
      ['Released', 'Printable, orderable, countable'],
      ['Superseded', 'A later revision replaces it, it is not deleted'],
      ['Withdrawn', 'A fault was found, with the reason on the record']
    ], {
      per: 4,
      title: 'The engineering record is a state machine, and deletion is not one of its states',
      label: 'Seven chained states from draft through released to superseded and withdrawn.',
      caption: 'Nothing leaves the record. A part that failed in a field is more valuable to the next ' +
        'engineer than a part that succeeded, and deleting it is the one irreversible mistake a ' +
        'library can make.'
    });
  };

  D.aimodels = function () {
    var m = (S.aiModels || []).map(function (x) {
      return { title: x.name, items: (x.items || []).slice(0, 6).map(function (i) { return String(i).replace(/\.$/, ''); }) };
    });
    return cols(m, {
      cw: 124,
      title: 'The five models A3PIS specifies, and what each one is fed',
      label: 'Five columns, one per specified AI model, listing the inputs each one takes.',
      caption: 'Every one of these is a recommendation to a person, never a command to a machine. ' +
        'That boundary is in the specification and it is the reason none of the five can stop a print.'
    });
  };

  D.lifecycle = function () {
    /* Precision, recall and F1 computed across a sweep of a decision threshold on an illustrative
       score distribution, so the trade-off is shown rather than asserted. */
    var pr = [], rc = [], f1 = [];
    for (var i = 0; i <= 100; i++) {
      var th = i / 100;
      /* Illustrative: positives score around 0.7, negatives around 0.35, both spread 0.18. */
      var tp = 100 * (1 - cdf(th, 0.70, 0.18));
      var fp = 400 * (1 - cdf(th, 0.35, 0.18));
      var fn = 100 - tp;
      var precision = tp + fp > 0 ? tp / (tp + fp) : 1;
      var recall = tp / (tp + fn);
      pr.push([th, precision]);
      rc.push([th, recall]);
      f1.push([th, precision + recall > 0 ? 2 * precision * recall / (precision + recall) : 0]);
    }
    var best = f1.reduce(function (a, b) { return b[1] > a[1] ? b : a; }, f1[0]);
    return plot([
      { name: 'Precision', pts: pr }, { name: 'Recall', pts: rc }, { name: 'F1', pts: f1 }
    ], {
      x0: 0, x1: 1, y0: 0, y1: 1.05,
      xticks: [0, 0.2, 0.4, 0.6, 0.8, 1], yticks: [0, 0.25, 0.5, 0.75, 1],
      xlabel: 'Decision threshold',
      ylabel: 'Precision, recall and F1',
      marks: [[best[0], best[1], 'best F1 at a threshold of ' + best[0].toFixed(2)]],
      title: 'Accuracy is the wrong number: what a defect detector is really traded against',
      label: 'Three curves against decision threshold: precision rising, recall falling, and F1 peaking between them.',
      caption: 'Computed from an illustrative score distribution with one defect in five parts, not ' +
        'from any measured model. Five in six parts are good, so a model that says good every time ' +
        'scores 83 per cent accuracy and finds nothing. That is why the specification names precision, ' +
        'recall and F1 and not accuracy.'
    });
  };

  /* A normal cumulative distribution, for the illustrative threshold sweep above. The error
     function is approximated with the Abramowitz and Stegun 7.1.26 form, which is accurate to
     about 1.5e-7 and is far more than this figure needs. */
  function cdf(x, mu, sigma) {
    var z = (x - mu) / (sigma * Math.SQRT2), s = z < 0 ? -1 : 1;
    z = Math.abs(z);
    var t = 1 / (1 + 0.3275911 * z);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t +
      0.254829592) * t * Math.exp(-z * z);
    return 0.5 * (1 + s * y);
  }

  D.optimise = function () {
    return cols([
      { title: 'Topology', items: ['Removes material where stress is low',
        'Needs loads and supports stated first', 'Gives an organic shape no sketch produces',
        'Output is a mesh, not a feature tree', 'Must be re-modelled to stay editable'] },
      { title: 'Orientation', items: ['Decides strength, finish and support',
        'The layer plane is the weak plane', 'Changes print time by a factor of two',
        'Costs nothing to get right', 'Costs a whole print to get wrong'] },
      { title: 'Support', items: ['Holds overhangs above about 45 degrees',
        'Every support is material and time', 'Leaves a scar on the face it touches',
        'Often removable by one design change', 'The cheapest optimisation is needing none'] },
      { title: 'What it cannot do', items: ['Know a load you did not state',
        'Know that the part is food contact', 'Know the printer is out of tolerance',
        'Replace a test coupon', 'Be approved on its own'] }
    ], {
      title: 'Three optimisations, and the fourth column nobody prints',
      label: 'Four columns: topology, orientation, support, and the limits of optimisation.',
      caption: 'Orientation is first in practice and last in most software. It is free, it is decided ' +
        'in a second, and it sets the two properties, strength and finish, that a farm part is judged on.'
    });
  };

  /* ---------------------------------------------------------------- C04 agricultural studios */

  D.crop = function () {
    return matrix(
      ['What it does', 'What loads it', 'Why printing suits it'],
      ['Seed metering plate', 'Guard or shield', 'Bracket and mount', 'Hand tool and jig'],
      [['Meters one seed per cell at a known rate',
        'Abrasion from seed and dust, light torque',
        'Cell geometry is the whole part, and it changes with every crop'],
        ['Keeps a hand or a belt out of a moving part',
          'Impact, vibration, weather',
          'Shape follows an existing machine nobody has drawings for'],
        ['Holds a sensor or a tool in a known place',
          'Static load plus vibration, sometimes a shock',
          'One-off geometry, low load, needed this week'],
        ['Positions a repeated operation',
          'Hand force only',
          'Accuracy comes from the jig, not from the hand']],
      {
        cw: 168, rh: 66,
        title: 'Four kinds of crop-equipment part, and the honest reason each is printed',
        label: 'A four by three matrix of crop equipment parts against function, loading and the reason for printing.',
        caption: 'None of these is printed because printing is cheap. They are printed because the ' +
          'geometry is specific, the quantity is one, and the alternative is a machine standing still.'
      });
  };

  D.emitter = function () {
    /* The emitter discharge law q = k h^x, computed for three exponents at the same nominal
       duty point, which is the comparison the lesson is about. */
    var out = [];
    [[0.5, 'Fully turbulent, x = 0.5'], [0.2, 'Partly compensating, x = 0.2'],
      [0.03, 'Pressure compensating, x = 0.03']].forEach(function (c) {
      var x = c[0], k = 4 / Math.pow(10, x), pts = [];
      for (var h = 4; h <= 30; h += 0.5) pts.push([h, k * Math.pow(h, x)]);
      out.push({ name: c[1], pts: pts });
    });
    return plot(out, {
      x0: 4, x1: 30, y0: 0, y1: 7.5,
      xticks: [4, 8, 12, 16, 20, 24, 28], yticks: [0, 2, 4, 6],
      xlabel: 'Pressure head at the emitter (m)',
      ylabel: 'Discharge (litres per hour)',
      marks: [[10, 4, 'all three rated 4 L/h at 10 m']],
      title: 'Why the emitter exponent decides whether a long lateral waters evenly',
      label: 'Three discharge curves against pressure head for emitter exponents of 0.5, 0.2 and 0.03, crossing at the nominal duty point.',
      caption: 'Computed from q = k h^x with k set so each emitter delivers its rated 4 litres per hour ' +
        'at 10 m. Read the curves at 4 m, which is a lateral that has lost 6 m of its head: the ' +
        'turbulent emitter there delivers 37 per cent less than the first one on the line, the ' +
        'partly compensating one 17 per cent less, and the compensating one 2.7 per cent less.'
    });
  };

  D.pressure = function () {
    /* Hoop stress against wall thickness at a working pressure, with the layer-plane strength of a
       printed wall drawn across it as the limit that actually governs. */
    var pr = 0.6, di = 50, pts = [];
    for (var t = 0.8; t <= 5.001; t += 0.05) pts.push([t, pr * di / (2 * t)]);
    var allow = 6;
    var tmin = pr * di / (2 * allow);
    return plot([
      { name: 'Hoop stress at 6 bar', pts: pts },
      { name: 'Z strength, about 18 MPa', pts: [[0.8, 18], [5, 18]], colour: '#dc2626', dash: '6 4' },
      { name: 'That strength over 3', pts: [[0.8, allow], [5, allow]], colour: '#d97706', dash: '6 4' }
    ], {
      x0: 0.8, x1: 5, y0: 0, y1: 20,
      xticks: [0.8, 1.5, 2.5, 3.5, 4.5], yticks: [0, 6, 12, 18],
      xlabel: 'Wall thickness (mm)',
      ylabel: 'Stress (MPa)',
      marks: [[tmin, allow, 'a safety factor of 3 needs ' + tmin.toFixed(2) + ' mm of wall', '#059669']],
      title: 'Sizing a printed pipe wall: the layer plane, not the polymer, is the limit',
      label: 'A falling hoop stress curve against wall thickness, crossed by two horizontal limits for layer-plane strength and for that strength divided by three.',
      caption: 'Hoop stress computed from the thin-wall relation at 6 bar in a 50 mm bore. The 18 MPa ' +
        'line is an illustrative layer-plane strength for a well-printed PETG wall, roughly half its ' +
        'in-plane strength; use the number from your own coupon, because a printed wall fails between ' +
        'its layers long before the polymer itself fails.'
    });
  };

  D.greenhouse = function () {
    /* Fully restrained thermal stress, sigma = E alpha dT, for three polymers over a day-night
       swing. The moduli and expansion coefficients are typical published values for printed
       filament and vary by grade, which the caption states. */
    var mats = [['PLA', 3300, 68e-6], ['PETG', 2100, 70e-6], ['ABS', 2000, 90e-6]];
    var out = mats.map(function (m) {
      var pts = [];
      for (var dT = 0; dT <= 50; dT += 1) pts.push([dT, m[1] * m[2] * dT]);
      return { name: m[0], pts: pts };
    });
    return plot(out, {
      x0: 0, x1: 50, y0: 0, y1: 12,
      xticks: [0, 10, 20, 30, 40, 50], yticks: [0, 3, 6, 9, 12],
      xlabel: 'Temperature change (K)',
      ylabel: 'Stress if fully restrained (MPa)',
      marks: [[35, 2000 * 90e-6 * 35, 'ABS over a 35 K swing, 6.3 MPa']],
      title: 'A greenhouse part that cannot move is a part that cracks',
      label: 'Three rising straight lines of restrained thermal stress against temperature change, one per polymer.',
      caption: 'Computed from sigma = E alpha dT with typical published moduli and expansion ' +
        'coefficients for printed filament, which vary by grade and must be taken from the batch ' +
        'datasheet. The point is the design rule, not the numbers: give the part a slot and it carries ' +
        'no thermal stress at all.'
    });
  };

  D.hydro = function () {
    return cols([
      { title: 'What wet service does', items: ['Water at every joint, always',
        'Nutrient solution is a salt solution', 'Light plus water equals algae',
        'Biofilm in any dead leg', 'Temperature cycles every single day'] },
      { title: 'What it does to a print', items: ['Water wicks along layer lines',
        'A 0.1 mm gap is a capillary', 'PLA hydrolyses in warm water over months',
        'Nylon swells and changes dimension', 'UV embrittles anything unpigmented'] },
      { title: 'Design answers', items: ['Over-extrude the first perimeter slightly',
        'Four perimeters minimum on anything wet', 'Seal with a gasket, not with a print',
        'No horizontal ledge inside a channel', 'Make it openable for cleaning'] },
      { title: 'Material answers', items: ['PETG or PP for solution contact',
        'Pigmented filament outdoors', 'Avoid PLA in anything warm and wet',
        'Avoid nylon where dimension matters', 'Check the grade, never the family'] }
    ], {
      title: 'Wet service: four columns that have to be read together',
      label: 'Four columns on hydroponic service: what it does, what it does to a print, design answers and material answers.',
      caption: 'Only one of the design answers is about the printer. The rest are about accepting that ' +
        'an extruded wall leaks along its layer lines unless the design stops needing it not to.'
    });
  };

  D.livestock = function () {
    return matrix(
      ['Hygiene', 'Mechanical', 'Material'],
      ['Feeder and trough part', 'Drinker and nipple part', 'Tag, clip and marker', 'Gate and pen hardware'],
      [['Washed daily, so no crevice and no internal corner',
        'Abrasion from feed, impact from an animal that leans on it',
        'Feed contact: a grade with a food-contact statement, or do not print it'],
        ['Standing water, biofilm, chlorine or peroxide dosing',
          'Low force, high cycle count, failure floods a pen',
          'PETG or PP; the elastomer seal is bought, never printed'],
        ['Carried on an animal, cleaned rarely',
          'Snag load, UV, freeze and thaw',
          'Pigmented, tough and cheap enough to lose'],
        ['Hosed, splashed, fouled',
          'High static load, shock from a 600 kg animal',
          'Printing is for the small fitting, not the latch that holds the gate']],
      {
        cw: 168, rh: 66,
        title: 'Four livestock part families, and the question that disqualifies most of them',
        label: 'A four by three matrix of livestock parts against hygiene, mechanical and material requirements.',
        caption: 'The last cell is the one that matters: a printed part can hold a gate shut until the ' +
          'day an animal leans on it, and nothing on this site should be load-bearing between an ' +
          'animal and a person.'
      });
  };

  D.robot = function () {
    /* Tip deflection of a cantilever under an end load, computed for three wall thicknesses of a
       printed square tube, which is the comparison the sensor-arm lesson turns on. */
    var out = [];
    [1.2, 2.0, 3.0].forEach(function (t) {
      var b = 25, bi = 25 - 2 * t;
      var I = (Math.pow(b, 4) - Math.pow(bi, 4)) / 12;
      var E = 2100, pts = [];
      for (var L = 50; L <= 400; L += 5) pts.push([L, 10 * Math.pow(L, 3) / (3 * E * I)]);
      out.push({ name: t.toFixed(1) + ' mm wall', pts: pts });
    });
    return plot(out, {
      x0: 50, x1: 400, y0: 0, y1: 14,
      xticks: [50, 100, 200, 300, 400], yticks: [0, 2, 5, 8, 11, 14],
      xlabel: 'Arm length (mm)',
      ylabel: 'Tip deflection under a 10 N end load (mm)',
      marks: [[300, 10 * Math.pow(300, 3) / (3 * 2100 * ((Math.pow(25, 4) - Math.pow(22.6, 4)) / 12)), 'a 300 mm arm on a 1.2 mm wall']],
      title: 'Length cubed: why a printed sensor arm is short or it is useless',
      label: 'Three rising curves of tip deflection against arm length, one per wall thickness.',
      caption: 'Computed from the cantilever relation with a 25 mm square section, a 10 N end load, ' +
        'and an illustrative modulus of 2100 MPa for printed PETG. Doubling the length multiplies the ' +
        'deflection by eight, which no amount of infill will undo.'
    });
  };

  /* ---------------------------------------------------------------- C05 materials */

  D.polymers = function () {
    return cols([
      { title: 'PLA', items: ['Easiest to print of all',
        'Softens near 60 C, so no closed cab and no greenhouse',
        'Stiff and brittle', 'Hydrolyses in warm water',
        'Jigs, templates, indoor fittings'] },
      { title: 'PETG', items: ['Prints almost as easily',
        'Service to roughly 70 to 75 C', 'Tough rather than stiff',
        'Good with water and dilute salts', 'The default for a wet farm part'] },
      { title: 'ABS and ASA', items: ['Needs an enclosure or it warps',
        'Service near 90 C', 'ASA holds up outdoors, ABS does not',
        'Styrene fume while printing', 'Outdoor brackets and housings'] },
      { title: 'PP, PA and TPU', items: ['PP: chemical resistance, hard to stick down',
        'PA: tough and strongly hygroscopic', 'TPU: flexible, slow to print',
        'All three need a dry box', 'Specific jobs, not general use'] }
    ], {
      title: 'Five polymer families, and the one property that rules each out',
      label: 'Four columns on the common printed polymers and their limits.',
      caption: 'Temperatures are typical figures quoted for printed filament and vary considerably by ' +
        'grade and by filler; take the number from the batch datasheet, not from this figure. Each ' +
        'column is written around its disqualifying property, because that is the one a part fails on.'
    });
  };

  D.moisture = function () {
    /* Dew point against air temperature at three humidities, from the same Magnus relation the
       dew point calculator uses, so the curve and the calculator cannot disagree. */
    var out = [];
    [30, 50, 70].forEach(function (rh) {
      var pts = [];
      for (var t = 0; t <= 45; t += 1) pts.push([t, dewpoint(t, rh)]);
      out.push({ name: rh + ' per cent RH', pts: pts });
    });
    return plot(out, {
      x0: 0, x1: 45, y0: -15, y1: 40,
      xticks: [0, 10, 20, 30, 40], yticks: [-15, 0, 10, 20, 30, 40],
      xlabel: 'Air temperature (C)',
      ylabel: 'Dew point (C)',
      marks: [[25, dewpoint(25, 50), 'a 25 C workshop at 50 per cent RH: dew at ' + dewpoint(25, 50).toFixed(1) + ' C']],
      title: 'Why a dry box is a dew point, not a humidity reading',
      label: 'Three rising curves of dew point against air temperature, one per relative humidity.',
      caption: 'Computed from the Magnus relation with the coefficients the dew point calculator on ' +
        'this site uses. A sealed box with desiccant lowers the dew point; a heated box raises the ' +
        'temperature and lowers the relative humidity without removing one gram of water, which is why ' +
        'both numbers have to be recorded.'
    });
  };

  D.coupon = function () {
    return chain([
      ['Specimen', 'ISO 527 or ASTM D638 shape, printed as a batch'],
      ['Orientation', 'Flat, on edge and upright, at least five each'],
      ['Conditioning', 'Recorded temperature and humidity, recorded time'],
      ['Test', 'Rate, grips, extensometer, all recorded'],
      ['Result', 'Mean and spread, never a single number'],
      ['Record', 'Printer, material batch, profile, date, operator'],
      ['Use', 'A design value, with a factor on top of it']
    ], {
      per: 4,
      title: 'What it takes before a number is allowed into a calculation',
      label: 'Seven chained stages from specimen to design value.',
      caption: 'Steps three and six are the ones that get skipped, and skipping either makes the other ' +
        'five worthless: a strength with no batch and no profile behind it cannot be reproduced and ' +
        'therefore cannot be trusted.'
    });
  };

  D.batches = function () {
    return stack([
      ['Material class', 'PETG. A family, not a product. Tells you almost nothing on its own'],
      ['Grade', 'A named product from one maker, with a datasheet and a process window'],
      ['Batch or lot', 'One production run. The unit a property is actually measured on'],
      ['Spool', 'What is in the dry box, with its opened date and its hours of exposure'],
      ['Print', 'One job, on one machine, from one spool, with one profile'],
      ['Part', 'What leaves the workshop, carrying every layer above it on the record']
    ], {
      title: 'Six levels of traceability, and the one a property belongs to',
      label: 'Six stacked levels of material traceability, from class down to the individual part.',
      caption: 'A tensile strength belongs to the third row. Quoting it against the first row is the ' +
        'most common error in printed-part engineering, and it is how a part that passed a test fails ' +
        'in a field.'
    });
  };

  D.contact = function () {
    return cols([
      { title: 'What the polymer says', items: ['A food-contact statement for the grade',
        'Pigment and additive also in scope', 'The statement covers the pellet, not the print',
        'A spool sold for prototyping has none', 'No statement means no contact use'] },
      { title: 'What the print does', items: ['Layer lines are a biofilm habitat',
        'Internal voids cannot be cleaned', 'Nozzle wear leaves metal in the part',
        'A reused nozzle carries the last material', 'Heat above 100 C is not available for sterilising'] },
      { title: 'What is still possible', items: ['Dry feed contact, cleaned and inspected',
        'A part outside the food path', 'A mould or former for food, not a food surface',
        'A guard, cover or handle', 'Anything replaced on a schedule'] },
      { title: 'What this site will not do', items: ['Call any printed part food safe',
        'Reproduce a regulation as advice', 'Name a grade as approved',
        'Substitute for a supplier statement', 'Pretend the print is the pellet'] }
    ], {
      title: 'Food and feed contact: four columns, and the fourth is the honest one',
      label: 'Four columns on food contact: the polymer statement, the effect of printing, what remains possible, and the limits of this site.',
      caption: 'The gap between column one and column two is the whole subject. A compliant pellet ' +
        'extruded into a porous wall with a worn brass nozzle is not a compliant part, and no page on ' +
        'this site says which regulation applies to you.'
    });
  };

  /* ---------------------------------------------------------------- C06 slicing and production */

  D.slicer = function () {
    /* Mass of one part against infill, computed from the same shell-and-core decomposition the
       infill-mass calculator uses, so the figure and the calculator agree by construction. */
    var L = 80, W = 60, H = 50, wall = 1.6, rho = 1.27;
    var outer = L * W * H;
    var inner = Math.max(0, (L - 2 * wall) * (W - 2 * wall) * (H - 2 * wall));
    var shell = (outer - inner) / 1000;
    var core = inner / 1000;
    var pts = [], ptsPla = [];
    for (var f = 0; f <= 100; f += 1) {
      pts.push([f, (shell + core * f / 100) * rho]);
      ptsPla.push([f, (shell + core * f / 100) * 1.24]);
    }
    return plot([
      { name: 'PETG, 1.27 g/cc', pts: pts },
      { name: 'PLA, 1.24 g/cc', pts: ptsPla, dash: '5 4' }
    ], {
      x0: 0, x1: 100, y0: 0, y1: 320,
      xticks: [0, 20, 40, 60, 80, 100], yticks: [0, 80, 160, 240, 320],
      xlabel: 'Infill (per cent)',
      ylabel: 'Mass of the part (g)',
      marks: [[20, (shell + core * 0.2) * rho, '20 per cent infill: ' + ((shell + core * 0.2) * rho).toFixed(0) + ' g'],
        [0, shell * rho, 'the shell alone is already ' + (shell * rho).toFixed(0) + ' g', '#059669']],
      title: 'Where the mass of a printed part actually goes',
      label: 'Two rising straight lines of part mass against infill percentage, one per polymer, with the shell mass marked at zero infill.',
      caption: 'Computed for an 80 by 60 by 50 mm box with a 1.6 mm wall, the same decomposition the ' +
        'infill-mass calculator on this site uses. The intercept is the lesson: the shell is ' +
        (shell * rho).toFixed(0) + ' g before any infill is added, so halving the infill saves far ' +
        'less than people expect and adding a perimeter costs far more.'
    });
  };

  D.gcode = function () {
    return chain([
      ['Parse', 'Every line, every word, no silent skipping'],
      ['Command set', 'Reject any code the printer does not implement'],
      ['Envelope', 'No move outside the stated build volume'],
      ['Temperature', 'Nozzle and bed inside the printer limits'],
      ['Material', 'Profile material matches the loaded spool'],
      ['Feed rate', 'No commanded rate above the machine maximum'],
      ['Checksum', 'Hash recorded with the job, start to finish'],
      ['Verdict', 'Accept, warn with a reason, or reject with a reason']
    ], {
      per: 4,
      title: 'Pre-flight validation: eight checks before any heater turns on',
      label: 'Eight chained validation stages from parsing to verdict.',
      caption: 'Each check exists because of a specific failure. The envelope check exists because a ' +
        'gantry driven into a frame does not stop; the material check exists because PETG at a PLA ' +
        'temperature does not stick and ABS at a PETG temperature fills a room with styrene.'
    });
  };

  D.printers = function () {
    return stack([
      ['Identity', 'Make, model, serial, location, and who is responsible for it'],
      ['Capability', 'Build volume, nozzle, maximum temperatures, materials, enclosure, filtration'],
      ['State', 'Idle, printing, paused, faulted, offline, with the time it entered that state'],
      ['Calibration', 'Bed level, flow factor, dimensional check, each with a date and an owner'],
      ['History', 'Every job, every failure, every maintenance action, kept and never pruned'],
      ['Queue', 'What it is allowed to be given, which follows from all five rows above']
    ], {
      title: 'A printer is six records, and the queue is the last of them',
      label: 'Six stacked records held per printer, from identity down to the job queue.',
      caption: 'The queue sits at the bottom deliberately. Scheduling a job onto a machine whose ' +
        'calibration date and material compatibility are unknown is how a farm loses a day and a spool ' +
        'at the same time.'
    });
  };

  D.comms = function () {
    var ad = (S.adapterContract || []).map(function (x) { return String(x).replace(/\.$/, ''); });
    var saf = (S.printerSafety || []).map(function (x) { return String(x).replace(/\.$/, ''); });
    return cols([
      { title: 'Interfaces named', items: (S.commInterfaces || []).map(function (x) { return String(x).replace(/\.$/, ''); }) },
      { title: 'Adapter contract, first half', items: ad.slice(0, 6) },
      { title: 'Adapter contract, rest', items: ad.slice(6) },
      { title: 'Safety requirements', items: saf }
    ], {
      cw: 150,
      title: 'One contract, four transports, and a safety clause that is not software',
      label: 'Four columns: the named printer interfaces, the eleven adapter operations in two parts, and the six safety requirements.',
      caption: 'The last item in the fourth column is the important one: emergency stop is required to ' +
        'be a hardware and firmware mechanism. No part of this academy stops a machine, and nothing ' +
        'built here should ever be relied on to.'
    });
  };

  D.monitor = function () {
    /* A hysteresis band on a monitored value, drawn against a synthetic trace. The point is the
       rule, so the trace is explicitly synthetic and the band is the same two-threshold rule the
       firmware in the projects implements. */
    var warn = 55, clear = 50, pts = [];
    for (var t = 0; t <= 120; t += 1) {
      pts.push([t, 44 + 13 * Math.sin(t / 17) + 3 * Math.sin(t / 2.3)]);
    }
    return plot([
      { name: 'Monitored value', pts: pts },
      { name: 'Raise at 55', pts: [[0, warn], [120, warn]], colour: '#dc2626', dash: '6 4' },
      { name: 'Clear at 50', pts: [[0, clear], [120, clear]], colour: '#059669', dash: '6 4' }
    ], {
      x0: 0, x1: 120, y0: 25, y1: 65,
      xticks: [0, 20, 40, 60, 80, 100, 120], yticks: [25, 35, 45, 50, 55, 65],
      xlabel: 'Time (minutes, synthetic trace)',
      ylabel: 'Monitored value',
      title: 'Two thresholds, not one: the difference between an alarm and a nuisance',
      label: 'A fluctuating synthetic trace crossing a raise threshold at 55 and a clear threshold at 50.',
      caption: 'The trace is synthetic and labelled as such: no printer on this site has ever been ' +
        'monitored. The rule is real and is the one the project firmware implements. A single ' +
        'threshold on this trace would raise and clear eleven times; the band raises once and clears once.'
    });
  };

  D.orders = function () {
    return chain([
      ['Request', 'Somebody needs a part, with a date and a reason'],
      ['Design chosen', 'An approved revision from the library, not a file'],
      ['Material reserved', 'A batch, from stock, with the amount committed'],
      ['Scheduled', 'A machine that is capable, calibrated and free'],
      ['Printed', 'Job recorded: profile, duration, energy, operator'],
      ['Inspected', 'Measured against the drawing, pass or fail recorded'],
      ['Delivered', 'To the person who asked, with the record attached'],
      ['Closed', 'Including the failures, which are the useful half']
    ], {
      per: 4,
      title: 'A production order, end to end, and why the last box says failures',
      label: 'Eight chained production stages from request to closure.',
      caption: 'A workshop that records only its successes cannot calculate a yield, and without a ' +
        'yield every cost it quotes is wrong by the failure rate, which for a new material is rarely ' +
        'under ten per cent.'
    });
  };

  D.cost = function () {
    /* Cost of an accepted part against yield, from the same relation as the cost calculator: the
       cost of every attempt divided by the number that are accepted. */
    var direct = 3.4, pts = [], ptsFixed = [];
    for (var y = 50; y <= 100; y += 1) {
      pts.push([y, direct / (y / 100)]);
      ptsFixed.push([y, direct]);
    }
    return plot([
      { name: 'Cost per accepted part', pts: pts },
      { name: 'Cost per attempt', pts: ptsFixed, dash: '5 4' }
    ], {
      x0: 50, x1: 100, y0: 0, y1: 7.5,
      xticks: [50, 60, 70, 80, 90, 100], yticks: [0, 2, 3.4, 5, 7],
      xlabel: 'Yield (per cent accepted)',
      ylabel: 'Cost in currency units',
      marks: [[80, direct / 0.8, 'at 80 per cent yield the part costs ' + (direct / 0.8).toFixed(2)]],
      title: 'The failure rate is the cost, and it is the one nobody measures',
      label: 'A falling curve of cost per accepted part against yield, against a flat line for the cost of one attempt.',
      caption: 'Computed from cost divided by yield, with an illustrative direct cost of 3.40 per ' +
        'attempt made of material, energy and labour. No price on this site is quoted with a supplier ' +
        'or a date, because a price without both is worse than no price at all.'
    });
  };

  /* ---------------------------------------------------------------- C07 calculation */

  D.determinism = function () {
    return matrix(
      ['A deterministic engine', 'A spreadsheet on a laptop'],
      ['Inputs', 'Method', 'Version', 'Output', 'Reproducible'],
      [['Named, typed, range-checked, stored', 'Typed into cells, units in the heading if at all'],
        ['One published relation, cited', 'Whatever the author remembered that morning'],
        ['Recorded with the result', 'The file date, maybe'],
        ['Stored with its inputs and its version', 'A number copied into an email'],
        ['The same inputs give the same answer, for ever', 'Nobody can reproduce it and nobody tries']],
      {
        cw: 206, rh: 50, lw: 120,
        title: 'Why A3PIS insists every calculation engine be deterministic and recorded',
        label: 'A five by two matrix comparing a deterministic calculation engine with an ad-hoc spreadsheet.',
        caption: 'Every calculator on this site keeps its inputs, its assumptions, its version and its ' +
          'reference cases, and the test page re-checks those cases. That is the whole of the left-hand ' +
          'column and it is not a high bar.'
      });
  };

  D.mechanics = function () {
    /* Euler critical load against slenderness for a printed strut, with the material squash load
       drawn across it: the two limits a compression member has, and where they cross. */
    var E = 2100, b = 12, A = b * b, I = Math.pow(b, 4) / 12, sy = 45;
    var pts = [], squash = [];
    for (var L = 70; L <= 400; L += 5) {
      pts.push([L, Math.PI * Math.PI * E * I / (L * L)]);
      squash.push([L, sy * A]);
    }
    var Lc = Math.PI * Math.sqrt(E * I / (sy * A));
    return plot([
      { name: 'Euler critical load', pts: pts },
      { name: 'Squash load, 45 MPa', pts: squash, colour: '#dc2626', dash: '6 4' }
    ], {
      x0: 70, x1: 400, y0: 0, y1: 9000,
      xticks: [70, 100, 200, 300, 400], yticks: [0, 2000, 4000, 6480, 9000],
      xlabel: 'Pinned length of a 12 mm square strut (mm)',
      ylabel: 'Failure load (N)',
      marks: [[Lc, sy * A, 'the two limits cross at ' + Lc.toFixed(0) + ' mm']],
      title: 'A strut has two failure loads, and the shorter answer is the one that governs',
      label: 'A falling Euler buckling curve against length, crossed by a flat squash-load limit.',
      caption: 'Computed from the Euler relation for a pinned strut with an illustrative modulus of ' +
        '2100 MPa and a compressive limit of 45 MPa, both typical for printed PETG and both varying by ' +
        'grade. Above the crossing the strut buckles elastically, below it the material yields; a ' +
        'calculation that reports only one of the two is wrong half the time.'
    });
  };

  D.hydraulics = function () {
    /* Darcy-Weisbach head loss against flow in a 16 mm lateral, laminar and turbulent branches
       taken from the same friction-factor rules as the pipe-loss calculator. */
    var d = 0.016, L = 100, nu = 1.004e-6, g = 9.80665, pts = [], re = [];
    for (var q = 10; q <= 1200; q += 10) {
      var Q = q / 3600 / 1000;
      var v = Q / (Math.PI * d * d / 4);
      var Re = v * d / nu;
      var f = Re < 2300 ? 64 / Re : 0.3164 / Math.pow(Re, 0.25);
      pts.push([q, f * (L / d) * v * v / (2 * g)]);
      re.push([q, Re / 1000]);
    }
    var h300 = (function () {
      var Q = 300 / 3600 / 1000, v = Q / (Math.PI * d * d / 4), Re = v * d / nu;
      var f = Re < 2300 ? 64 / Re : 0.3164 / Math.pow(Re, 0.25);
      return f * (L / d) * v * v / (2 * g);
    }());
    return plot([
      { name: 'Head loss over 100 m (m)', pts: pts },
      { name: 'Reynolds number in thousands', pts: re, dash: '5 4' }
    ], {
      x0: 0, x1: 1200, y0: 0, y1: 30,
      xticks: [0, 200, 400, 600, 800, 1000, 1200], yticks: [0, 5, 10, 15, 20, 25, 30],
      xlabel: 'Flow (litres per hour)',
      ylabel: 'Head loss (m) and Reynolds number (thousands)',
      marks: [[300, h300, '300 L/h loses ' + h300.toFixed(2) + ' m over 100 m']],
      title: 'Head loss in a 16 mm lateral, and the kink where the flow goes turbulent',
      label: 'A rising head loss curve against flow in a 16 mm pipe, with the Reynolds number plotted alongside.',
      caption: 'Computed from the Darcy-Weisbach relation with 64/Re below a Reynolds number of 2300 ' +
        'and the Blasius form above it, at 20 C. The kink is real and is why a lateral sized on a ' +
        'laminar rule of thumb runs dry at its far end once the flow rises.'
    });
  };

  D.mfgcalc = function () {
    /* Filament length for a given part mass, computed from the same relation as the filament
       calculator, for the two common diameters. */
    var out = [];
    [[1.75, '1.75 mm filament'], [2.85, '2.85 mm filament']].forEach(function (c) {
      var a = Math.PI * c[0] * c[0] / 4, pts = [];
      for (var m = 0; m <= 500; m += 5) pts.push([m, (m / 1.27) * 1000 / a / 1000]);
      out.push({ name: c[1], pts: pts });
    });
    return plot(out, {
      x0: 0, x1: 500, y0: 0, y1: 170,
      xticks: [0, 100, 200, 300, 400, 500], yticks: [0, 40, 80, 120, 160],
      xlabel: 'Mass of the part (g)',
      ylabel: 'Filament consumed (m)',
      marks: [[250, (250 / 1.27) * 1000 / (Math.PI * 1.75 * 1.75 / 4) / 1000, '250 g is about 82 m of 1.75 mm']],
      title: 'Mass, length and what is left on the spool',
      label: 'Two rising straight lines of filament length against part mass, one per filament diameter.',
      caption: 'Computed from mass over density over cross-sectional area, at 1.27 g per cubic ' +
        'centimetre for PETG. A 1 kg spool of 1.75 mm filament holds about 330 m, which is the number ' +
        'that decides whether a job can start tonight.'
    });
  };

  D.fea = function () {
    return cols([
      { title: 'What FEA adds', items: ['Stress where no hand formula reaches',
        'A field, not a single number', 'Where it will crack, not just whether',
        'Comparison between two designs', 'A record of the load case'] },
      { title: 'What it assumes', items: ['Isotropic material, which a print is not',
        'Perfect bonding between layers', 'The load case you entered',
        'No void, no stringing, no under-extrusion', 'A mesh fine enough, which it may not be'] },
      { title: 'How it misleads', items: ['A singularity at a sharp internal corner',
        'Stress that rises for ever as the mesh refines', 'A pretty plot with no convergence study',
        'Units entered wrongly, nothing complains', 'Confidence out of all proportion to the input'] },
      { title: 'What it cannot replace', items: ['A printed test coupon',
        'A layer-plane strength measured on your machine',
        'A safety factor', 'An engineer signing the drawing',
        'A part that has survived a season'] }
    ], {
      title: 'Simulation of a printed part: four columns, read left to right',
      label: 'Four columns on finite element analysis: what it adds, what it assumes, how it misleads and what it cannot replace.',
      caption: 'The second column is why A3PIS treats simulation as advisory. An isotropic model of an ' +
        'anisotropic part can be out by a factor of two in the direction that matters, and it will not ' +
        'say so.'
    });
  };

  /* ---------------------------------------------------------------- C08 platform */

  D.schema = function () {
    /* Five of the thirteen domains, drawn with their real entity names from the specification, so
       the sketch cannot drift from the table on the specification page. */
    var pick = ['Identity', 'Design library', 'Materials', 'Manufacturing', 'Quality'];
    var found = pick.map(function (name) {
      var hit = null;
      (S.dbDomains || []).forEach(function (d) {
        if (String(d[0]).toLowerCase().indexOf(name.toLowerCase().split(' ')[0]) === 0) hit = d;
      });
      return hit;
    }).filter(Boolean);
    var body = [arrowDefs('a3pS')];
    body.push(tx(14, 20, 'Five of the thirteen domains, with the entity names the specification gives', 12, 700));
    found.slice(0, 5).forEach(function (d, i) {
      var x = 12 + (i % 3) * 196, y = 34 + Math.floor(i / 3) * 132;
      body.push(entity(x, y, d[0], d[1].slice(0, 6), PAL[i % PAL.length], 186));
      if (d[1].length > 6) body.push(tx(x + 9, y + 32 + 6 * 14, 'and ' + (d[1].length - 6) + ' more', 9.2));
    });
    body.push(tx(14, 300, 'Thirteen domains and ' + (S.entityCount ? S.entityCount() : 0) +
      ' entities in all. Every table above has a foreign key into Identity, which is what makes the ' +
      'audit log possible.', 10, null));
    return svgWrap('0 0 600 312',
      'Five entity sketches, one per database domain, each listing its table names.',
      'The database architecture, domain by domain', body.join(''),
      'Entity names are reproduced from the specification exactly. The design is domain-first, which ' +
      'is why a part, its material batch, its print job and its inspection can be joined into one ' +
      'history without a single denormalised column.');
  };

  D.api = function () {
    var groups = (S.api || []).slice(0, 8);
    return barsH(groups.map(function (gp) {
      return [gp[0], gp[1].length, gp[1].length + ' endpoints'];
    }), {
      lw: 200,
      title: 'Where the ' + (S.endpointCount ? S.endpointCount() : 0) + ' endpoints actually are',
      label: 'A horizontal bar chart of endpoint counts per API group.',
      caption: 'Counted from the specification. The distribution is the lesson: the groups with the ' +
        'most endpoints are the ones that hold engineering state, and every one of them needs the ' +
        'same authorisation, validation and audit treatment as the smallest.'
    });
  };

  D.security = function () {
    return cols([
      { title: 'Offline removes', items: ['Remote exploitation from the internet',
        'Credential stuffing from a breach list', 'Dependency fetched at build time',
        'Telemetry leaving the farm', 'Most of the threat model, honestly'] },
      { title: 'Offline does not remove', items: ['A USB stick carried in from anywhere',
        'A laptop that leaves and comes back', 'An operator who shares a password',
        'A disgruntled person with a login', 'Physical access to the server'] },
      { title: 'Offline makes worse', items: ['No patch arrives unless somebody carries it',
        'No revocation list, no clock sync', 'Backup is the only copy there is',
        'Nobody is watching the logs', 'A forgotten admin password is terminal'] },
      { title: 'What is required anyway', items: ['Argon2id for every password',
        'HTTPS even on one LAN', 'An audit log that cannot be edited',
        'Signed packages and checksummed models', 'Encrypted backups, tested'] }
    ], {
      title: 'The offline threat model: three columns of change and one of constants',
      label: 'Four columns on offline security: what going offline removes, does not remove, makes worse, and what is required regardless.',
      caption: 'The third column is the one that surprises people. An air gap is a real security ' +
        'control and it is also a commitment to carry every patch in by hand, for years, which almost ' +
        'nobody does.'
    });
  };

  D.dashboard = function () {
    return matrix(
      ['Answers', 'Refreshes', 'Who reads it'],
      ['Operations view', 'Engineering view', 'Materials view', 'Management view'],
      [['What is printing, what failed, what is queued', 'Seconds', 'Printer operator, on a wall screen'],
        ['What is awaiting review, what was approved', 'Minutes', 'Engineers, at a desk'],
        ['What stock is left, what is drying, what expires', 'Hours', 'Material and inventory managers'],
        ['Yield, cost per accepted part, machine hours', 'Days', 'Farm manager, once a week']],
      {
        cw: 174, rh: 56,
        title: 'Four dashboards, because one dashboard serves nobody',
        label: 'A four by three matrix of dashboard views against what each answers, how often it refreshes, and who reads it.',
        caption: 'The refresh column is the design. A view that refreshes every second is useless for ' +
          'a weekly decision and a view that refreshes daily is useless beside a printer, and building ' +
          'one screen for both produces a screen nobody trusts.'
      });
  };

  D.stack = function () {
    var ds = (S.devStack || []);
    return table(['Layer', 'What the specification names'], ds.map(function (r) {
      return [r[0], r[1]];
    })) + chain([
      ['Pin', 'Exact version of every dependency, recorded'],
      ['Mirror', 'Every package pulled once, onto local disk'],
      ['Sign', 'Each package signed, each model checksummed'],
      ['Carry', 'One medium, one time, verified on arrival'],
      ['Install', 'From the mirror only, with the network down'],
      ['Verify', 'The install reproduces, byte for byte'],
      ['Record', 'A release manifest that can be audited later']
    ], {
      per: 4,
      title: 'How an offline platform is actually installed',
      label: 'Seven chained packaging stages from pinning versions to recording a release manifest.',
      caption: 'Six of the seven are usually skipped because they are invisible when they work. The ' +
        'day a farm reinstalls after a disk failure, they are the only thing that matters.'
    });
  };

  /* ---------------------------------------------------------------- C09 delivery */

  D.inspect = function () {
    /* Cp and Cpk against a shifting process mean, from the same relations as the capability
       calculator: capability and centring are two different questions. */
    var usl = 20.2, lsl = 19.8, sigma = 0.05, cp = (usl - lsl) / (6 * sigma);
    var pts = [], flat = [];
    for (var mu = 19.8; mu <= 20.2; mu += 0.005) {
      pts.push([mu, Math.min((usl - mu), (mu - lsl)) / (3 * sigma)]);
      flat.push([mu, cp]);
    }
    return plot([
      { name: 'Cpk, which moves', pts: pts },
      { name: 'Cp, which does not', pts: flat, dash: '5 4' },
      { name: 'Cpk = 1.33', pts: [[19.8, 1.33], [20.2, 1.33]], colour: '#dc2626', dash: '6 4' }
    ], {
      x0: 19.8, x1: 20.2, y0: 0, y1: 1.6,
      xticks: [19.8, 19.9, 20, 20.1, 20.2], yticks: [0, 0.5, 1, 1.33, 1.5],
      xlabel: 'Process mean (mm) in a 20.0 plus or minus 0.2 mm tolerance',
      ylabel: 'Capability index',
      marks: [[20, cp, 'centred: Cpk equals Cp at ' + cp.toFixed(2)]],
      title: 'Cp says the spread is fine, Cpk says where the parts actually are',
      label: 'A tent-shaped Cpk curve against process mean, under a flat Cp line and a horizontal threshold at 1.33.',
      caption: 'Computed for a 20.0 plus or minus 0.2 mm feature with an illustrative standard ' +
        'deviation of 0.05 mm. The spread never changes across this figure; only the centring does, ' +
        'and a process at Cp 1.33 can still send scrap out of the door.'
    });
  };

  D.twin = function () {
    return cols([
      { title: 'What A3PIS specifies', items: ['An equipment record per machine',
        'Telemetry stored against it', 'Condition and maintenance history',
        'A model of the installed part', 'A view that puts the three together'] },
      { title: 'What that honestly is', items: ['A very good maintenance record',
        'With geometry attached', 'And a timeline that can be queried',
        'Which is worth building', 'And is not a simulation of anything'] },
      { title: 'What a twin would also need', items: ['A validated physical model',
        'Calibrated against this machine', 'Sensors dense enough to constrain it',
        'A state estimator that runs continuously', 'Evidence that its predictions hold'] },
      { title: 'Where this site stands', items: ['Seven projects record and warn',
        'None predicts a failure', 'None controls a machine',
        'The build record names every step not run', 'The gap is stated, not hidden'] }
    ], {
      title: 'Digital twin is a word that has to be unpacked before it is used',
      label: 'Four columns: what the specification asks for, what that amounts to, what a true digital twin needs, and where this site stands.',
      caption: 'Columns one and two are not a criticism of the specification: a well-kept equipment ' +
        'record with geometry and history attached is genuinely valuable. It is simply not what the ' +
        'literature means by a twin, and calling it one costs trust later.'
    });
  };

  D.inventory = function () {
    /* A sawtooth stock trace against a reorder point, computed from the same reorder arithmetic
       the lesson states: usage per week, lead time, and the safety stock that covers the gap. */
    var start = 24, use = 3.2, lead = 3, safety = 4, rop = use * lead + safety;
    var pts = [], level = start;
    for (var w = 0; w <= 40; w += 1) {
      pts.push([w, level]);
      level -= use;
      if (level <= rop && (w % 7 === 6)) level += 20;
      if (level < 0) level = 0;
    }
    return plot([
      { name: 'Spools in stock', pts: pts },
      { name: 'Reorder point, ' + rop.toFixed(1), pts: [[0, rop], [40, rop]], colour: '#d97706', dash: '6 4' },
      { name: 'Safety stock, ' + safety, pts: [[0, safety], [40, safety]], colour: '#dc2626', dash: '6 4' }
    ], {
      x0: 0, x1: 40, y0: 0, y1: 30,
      xticks: [0, 10, 20, 30, 40], yticks: [0, 4, 13.6, 20, 30],
      xlabel: 'Week (illustrative usage, not a measured series)',
      ylabel: 'Spools held',
      title: 'Why the reorder point is lead time, not a round number',
      label: 'A sawtooth stock level trace against a reorder point and a safety stock line.',
      caption: 'Computed from 3.2 spools a week, a three week lead time and four spools of safety ' +
        'stock, all illustrative. The reorder point is 13.6 spools because that is what three weeks of ' +
        'use plus the safety stock comes to; ordering at ten would stop the workshop for a week.'
    });
  };

  D.testing = function () {
    var t = (S.testing || []);
    return barsH(t.map(function (gp) {
      return [String(gp[0]).replace(/^[\d.]+\s*/, ''), gp[1].length, gp[1].length + ' items'];
    }), {
      lw: 230,
      title: 'What the specification asks to be tested, counted',
      label: 'A horizontal bar chart of the item counts in each testing group.',
      caption: 'Counted from the specification. Reading this beside the acceptance table on the ' +
        'specification page is the honest exercise: three of the twenty-one acceptance criteria are ' +
        'met by this academy, and the figure above is most of the reason why.'
    });
  };

  D.roadmap = function () {
    var r = (S.roadmap || []);
    return barsH(r.map(function (ph) {
      return [ph[0] + ', ' + ph[1], ph[3] ? ph[3].length : 0, (ph[2] || '') + ', ' + (ph[3] ? ph[3].length : 0) + ' items'];
    }), {
      lw: 220,
      title: 'Ten phases over eighteen months, sized by what each one carries',
      label: 'A horizontal bar chart of the ten roadmap phases and the number of items in each.',
      caption: 'The order is the argument. Foundation and CAD come before agricultural design because ' +
        'a design studio with no repository behind it produces files nobody can find, and manufacturing ' +
        'comes after design because a printer with nothing approved to print is an expensive heater.'
    });
  };

  D.backup = function () {
    var sc = (S.backupScope || []).map(function (x) { return String(x).replace(/\.$/, ''); });
    var rec = (S.recovery || []);
    return cols([
      { title: 'In scope', items: sc.slice(0, 5) },
      { title: 'Also in scope', items: sc.slice(5) },
      { title: 'The two numbers', items: rec.map(function (x) { return x[0] + ': ' + x[1]; }).concat(
        ['RPO is how much work you agree to lose', 'RTO is how long you agree to be stopped',
          'Both are promises, not settings']) },
      { title: 'The only real test', items: ['Restore onto different hardware',
        'With the network down', 'From the medium you actually keep',
        'By somebody who did not write it', 'On a date you wrote down'] }
    ], {
      cw: 152,
      title: 'Ten things to back up, two numbers to promise, one test that counts',
      label: 'Four columns: the backup scope in two parts, the recovery objectives, and what a real restore test involves.',
      caption: 'A backup that has never been restored is a hypothesis. The fourth column is the ' +
        'experiment, and the last line of it is the part that makes the result checkable a year later.'
    });
  };

  var KINDS = Object.keys(D);
  function diagram(key) { return D[key] ? D[key]() : null; }

  /* ---------------------------------------------------------------- course archetypes.
     Twelve of the nineteen sections are built from the lesson record itself. The rest — the faults
     that recur, the hazards that belong to a subject rather than to one procedure, how a learner
     checks their own understanding — are true of a whole course rather than of one lesson, so they
     are written once per course family and named as such on the page. Inventing a different
     troubleshooting table for each of fifty-one lessons would have meant inventing most of them. */
  var ARCH = {
    foundations: {
      principle: 'This is an orientation lesson. It rests on process physics and on the economics of ' +
        'making a part where it is needed, and the numbers behave the same way in every workshop, ' +
        'which is why they are worth learning before any particular machine is.',
      validate: 'Check it against equipment you can actually see. A process limit you have not met ' +
        'on a real part is a limit you half believe.',
      faults: [
        ['A printed part costs more than the bought one and still saved money',
          'The comparison left out the days the machine stood still waiting for the bought part',
          'Compare availability, not unit price, and write down both numbers'],
        ['A part that printed beautifully failed in a week',
          'The load was in the layer direction, or the part lives in sunlight, or it lives in water',
          'Decide the orientation and the environment before the material']
      ],
      hazards: ['Hot ends reach 250 C and beds reach 110 C, and both look cold.',
        'Ultrafine particles and volatile organics are emitted while printing, more from ABS than from PLA. Ventilation is not optional in an occupied room.']
    },
    geometry: {
      principle: 'This is a geometry lesson. A solid has an exact representation and an approximate ' +
        'one, and almost every CAD failure in a workshop is a place where the approximate one was ' +
        'mistaken for the master.',
      validate: 'Export, re-import, and measure. If the round trip changes a dimension you care ' +
        'about, the pipeline is wrong and no amount of care at the printer will fix it.',
      faults: [
        ['The model rebuilds with a feature error after a small change',
          'A later feature references a face or an edge by position, and the position moved',
          'Reference sketches and datums, not faces; reorder the tree so the reference comes first'],
        ['The part is the right shape and the wrong size',
          'Units lost in an export: STL carries no unit, so millimetres and inches look identical',
          'State the unit in the filename and measure one known dimension after every import'],
        ['The slicer reports a non-manifold mesh',
          'A hole, a duplicated face or a self-intersection from a boolean on a tessellated body',
          'Repair at the solid, re-export, and never repair the mesh and keep only the mesh']
      ],
      hazards: ['No physical hazard in this lesson. The hazard is a part that is geometrically ' +
        'perfect and dimensionally wrong, fitted to a machine that is running.']
    },
    library: {
      principle: 'This is a records lesson. What makes a design library useful is not its models but ' +
        'the evidence attached to them: who approved which revision, on what calculation, from which ' +
        'material, measured how.',
      validate: 'Pick a part at random and try to answer four questions about it: which revision is ' +
        'current, who approved it, what it was calculated against, and what material it was printed ' +
        'from. A library that cannot answer all four is a folder.',
      faults: [
        ['Two people print different parts from the same part number',
          'Revision control exists in the filename only, and one of them has an older copy',
          'One source of truth with an approval state, and no printing from a local copy'],
        ['A model cannot be edited any more, only re-printed',
          'The parametric master was lost and only the mesh export survives',
          'Keep the master, hash it, and treat every mesh as disposable'],
        ['An AI recommendation was followed and the part failed',
          'A recommendation was treated as an approval',
          'Every model output is advisory; the approval is a person and stays a person']
      ],
      hazards: ['No physical hazard. The hazard is organisational: a part released on nobody in ' +
        'particular is a part nobody will check.']
    },
    agricultural: {
      principle: 'This is an applications lesson. Each equipment domain has a different dominant ' +
        'failure mode — wear, pressure, ultraviolet, hygiene, impact, fatigue — and therefore a ' +
        'different material and orientation decision from the same polymer list.',
      validate: 'Put the part in its real environment and leave it there, then measure it again. ' +
        'Sunlight, water and cleaning chemistry do in a season what no bench test does in a day.',
      faults: [
        ['A printed fitting weeps rather than bursts',
          'Water tracking along layer lines, which is seepage through the wall, not a joint failure',
          'More perimeters, a slight over-extrusion on the first perimeter, and a bought gasket at the joint'],
        ['A part outdoors turns chalky and snaps',
          'Ultraviolet embrittlement, worst in unpigmented filament',
          'Pigmented filament, ASA rather than ABS, and treat any outdoor part as a consumable'],
        ['A part that fitted in the workshop will not fit in the field',
          'Thermal expansion, or a wet nylon part that has taken up water and grown',
          'Allow a clearance for the real temperature range, and dry hygroscopic materials before printing']
      ],
      hazards: ['A pressure boundary stores energy and fails suddenly. Test behind a barrier, with water, never with air.',
        'Nothing printed here belongs in a lifting path, a guard with a certification, or a food-contact surface.',
        'Animals apply loads people do not expect, repeatedly, and overnight.']
    },
    materials: {
      principle: 'This is a materials lesson. A polymer property belongs to a batch of a grade, ' +
        'measured by a stated method, in a stated orientation, after stated conditioning. A number ' +
        'without those four is not a property but a slogan.',
      validate: 'Print coupons in the orientation the part will be loaded in, measure them, and ' +
        'compare with the datasheet. The gap between the two is the number you design with.',
      faults: [
        ['The same filament prints well one week and badly the next',
          'Moisture. An opened spool reaches equilibrium with the room in days, and nylon in hours',
          'Dry it, record the dew point rather than the humidity, and keep it sealed with desiccant'],
        ['Strength is a third of the datasheet figure',
          'The datasheet is injection-moulded, in-plane; the part is printed and loaded across layers',
          'Measure your own layer-plane strength and design to that'],
        ['Two spools of the same colour behave differently',
          'Different batch, different filler, sometimes a different base resin under the same name',
          'Record the batch on every print, and re-qualify when it changes']
      ],
      hazards: ['Drying ovens and heated boxes: a one-shot thermal fuse in series, never software alone.',
        'Fine particles and volatile organics while printing, and more from a dryer than people assume.',
        'Chemical contact: read the safety data sheet for the grade, not for the family.']
    },
    manufacturing: {
      principle: 'This is a production lesson. A slicer turns a shape into instructions, and every ' +
        'instruction is a decision about strength, finish, time and cost that cannot be revisited ' +
        'once the G-code exists.',
      validate: 'Weigh the part and compare with what the slicer predicted, then measure a known ' +
        'dimension. Mass and one dimension catch most of what goes wrong between the file and the part.',
      faults: [
        ['The first layer does not stick',
          'Bed distance, bed temperature or a dirty surface, in that order of likelihood',
          'Level, clean with isopropanol, and change one variable at a time'],
        ['The print fails at the same height every time',
          'Something geometric: an overhang, a bridge, or a retraction loop in one layer',
          'Look at the layer preview at that exact Z before changing any temperature'],
        ['The queue is full and nothing comes out',
          'Jobs scheduled onto machines whose calibration or material compatibility nobody checked',
          'Capability and calibration state gate the queue, not the other way round']
      ],
      hazards: ['Hot end, bed and dryer: burns are the commonest injury in a print workshop by a wide margin.',
        'Emissions: ventilate, and keep ABS out of an occupied room without filtration.',
        'Emergency stop is hardware and firmware. Nothing in this academy stops a machine.']
    },
    calculation: {
      principle: 'This is a calculation lesson. A relation has a derivation, a validity range and a ' +
        'set of assumptions, and the assumptions are the part that decides whether the answer means ' +
        'anything.',
      validate: 'Work the example by hand, then run the calculator, then change one input and check ' +
        'that the answer moves in the direction and by the order you expected.',
      faults: [
        ['The calculator and the hand working disagree',
          'Units, nine times in ten: millimetres against metres, bar against pascals',
          'Carry units through every line of the working, and check the order of magnitude first'],
        ['The answer is precise and wrong',
          'A relation used outside its range, most often a laminar friction factor in turbulent flow',
          'Check the regime before trusting the formula'],
        ['A simulation disagrees with a hand calculation by a factor of two',
          'Usually the load case, sometimes an isotropic model of an anisotropic printed part',
          'Trust neither until the hand calculation and the model agree on a simplified case']
      ],
      hazards: ['No physical hazard in the calculation. The hazard is a wrong number carried into a ' +
        'pressure part, a lifting part or a guard, where it becomes a physical hazard immediately.']
    },
    platform: {
      principle: 'This is a software lesson. The architecture question for A3PIS is not which ' +
        'framework but what survives: an offline system is judged on whether it can be reinstalled, ' +
        'restored and audited years later with no network in reach.',
      validate: 'Try to answer, from the records alone, who changed what and when. If the audit log ' +
        'cannot answer it, the audit log is decoration.',
      faults: [
        ['A dependency cannot be installed on the farm machine',
          'It was never mirrored, and the build machine had a network',
          'Pin, mirror and install from the mirror with the network physically down'],
        ['An endpoint returns data to the wrong role',
          'Authorisation checked in the interface and not in the service',
          'Check the role in the service, every time, and test it with a role that should fail'],
        ['Nobody can say which version is running',
          'No release manifest, so the installed set is whatever accumulated',
          'One signed manifest per release, recorded, and verified on arrival']
      ],
      hazards: ['No physical hazard. The hazard is a printer command accepted from a surface that ' +
        'was never authorised, which is why the specification requires an allowlist.']
    },
    delivery: {
      principle: 'This is an operations lesson. A workshop is judged over seasons, not over prints: ' +
        'by its yield, its records, its stock, and whether it can be restored after a disk fails.',
      validate: 'Restore the backup onto different hardware, with the network down, and write the ' +
        'date on it. Everything else in this course is a claim until that has been done once.',
      faults: [
        ['Parts pass inspection and fail in service',
          'Inspection measures the dimensions and the service load is in the layer direction',
          'Add a function test to the acceptance, not just a caliper'],
        ['The workshop stops for a week waiting for filament',
          'A reorder point picked as a round number rather than from the lead time',
          'Reorder at usage times lead time plus safety stock, and record the lead time you actually see'],
        ['The backup exists and the restore does not work',
          'It was never tried, or it was tried on the same machine with the same network',
          'Restore onto different hardware, offline, and date it']
      ],
      hazards: ['Measuring equipment is not a hazard; the parts being measured can be sharp.',
        'A restore test on live data is a real hazard: do it on a copy, always.']
    }
  };
  function arch(c) { return ARCH[c.slug] || ARCH.foundations; }

  /* ---------------------------------------------------------------- section bodies */

  function information(l, c) {
    var pr = l.project ? G.project(l.project) : null;
    return table(['', ''], [
      ['Lesson', l.n + ' of ' + c.n + ' in ' + c.title],
      ['Part', c.part + ', ' + c.modules],
      ['Specification module', l.mod],
      ['Level', c.level],
      ['Topics', l.topics.length + ' listed in the next section'],
      ['Figure', 'Section 6 carries the ' + l.svg + ' figure, drawn from this lesson own numbers'],
      ['Project', pr ? { raw: '<a href="printing-projects.html?id=' + esc(pr.id) + '">' + esc(pr.id) +
        ', ' + esc(pr.name) + '</a>' } : 'None. This lesson is theory that other lessons build on.'],
      ['Calculators', l.calc && l.calc.length ? l.calc.length + ' on this site, listed in section 9' :
        'None for this lesson.']
    ]) + p('<strong>About this part.</strong> ' + esc(c.about));
  }

  function objectives(l) {
    return p('<strong>' + l.topics.length + ' topics</strong>, taken from ' + esc(l.mod) +
      ' of the specification. By the end of this lesson you should be able to explain, calculate or ' +
      'carry out each of them.') + ul(l.topics);
  }

  function introduction(l, c) {
    return pe(l.x) + p('This lesson belongs to <strong>' + esc(c.title) + '</strong>, which covers ' +
      esc(c.modules) + ' of A3PIS at ' + esc(c.level) + ' level.');
  }

  function principles(l, c) {
    var a = arch(c), o = [];
    o.push(p('<strong>' + esc(a.principle.split('.')[0]) + '.</strong> ' +
      esc(a.principle.slice(a.principle.indexOf('.') + 1).trim())));
    if (l.pts && l.pts.length) {
      o.push(p('<strong>What this lesson turns on.</strong>'));
      o.push(ul(l.pts));
    }
    if (l.ref && l.ref.length) {
      o.push(p('The published work behind this lesson, listed in full in section 18:'));
      o.push(chips(l.ref.map(refChip)));
    }
    return o.join('');
  }

  function materials(l) {
    var pr = l.project ? G.project(l.project) : null;
    if (!pr || !pr.mats || !pr.mats.length) return null;
    return p('<strong>From ' + esc(pr.id) + ', ' + esc(pr.name) + '.</strong> These are the parts ' +
      'that build needs, one build per column of quantity. No price appears, because a price with ' +
      'no supplier and no date is worse than no price at all.') +
      table(['Item', 'Specification', 'Qty', 'Why it is in the list'], pr.mats.map(function (m) {
        return [m[0], m[1], m[2], m[3]];
      }));
  }

  function design(l) {
    var fig = diagram(l.svg);
    if (!fig) return null;
    return fig;
  }

  function generated(l) {
    var pr = l.project ? G.project(l.project) : null;
    if (!pr) return null;
    var B = AR.a3pBuild;
    var o = [p('<strong>' + esc(pr.id) + ' generates ' + (B && B.hashesFor ? B.hashesFor(pr.id).length : 0) +
      ' files.</strong> Every one of them is produced by the generator in your browser, from the ' +
      'project record, when you open the project page; nothing here was typed by hand. The table ' +
      'below is the record of what a real tool did to each file on the machine that generated it.')];
    if (B && B.hashesFor) {
      var rows = B.hashesFor(pr.id).map(function (hsh) {
        return [{ code: hsh.name }, hsh.bytes + ' bytes', hsh.lines + ' lines',
          { raw: '<code class="small">' + esc(hsh.sha256.slice(0, 16)) + '…</code>' }];
      });
      o.push(table(['Generated file', 'Size', 'Lines', 'SHA-256, first 16 hex digits'], rows));
      var st = B.stepsFor(pr.id) || [];
      var ran = st.filter(function (s) { return s.status === 'pass'; }).length;
      var na = st.filter(function (s) { return s.status === 'na'; }).length;
      var bad = st.filter(function (s) { return s.status === 'fail'; }).length;
      o.push(box('note', 'What was really done to these files.',
        '<p class="mb-0">' + ran + ' verification steps ran a real tool and passed, ' + bad +
        ' failed, and ' + na + ' could not run on that machine and are recorded with the reason. ' +
        'The full table, step by step, is on the ' +
        '<a href="printing-projects.html?id=' + esc(pr.id) + '#build">project page</a>. ' +
        'The hashes above were computed twice, once by the recording script and once by the SHA-256 ' +
        'implementation this site ships, and the two agreed on every file.</p>'));
    } else {
      o.push(none('The build record is not loaded on this page. It is on the project page, where the ' +
        'files themselves are generated and can be downloaded.'));
    }
    o.push(box('warn', 'There are no photographs on this site.',
      '<p class="mb-0">There is no photograph of a farm workshop here because this site has never ' +
      'been inside one, and a stock image would be a picture of somebody else workshop offered as ' +
      'evidence. The figure in section 6 is drawn from the same numbers this lesson states, which ' +
      'no photograph could be.</p>'));
    return o.join('');
  }

  function implementation(l) {
    var pr = l.project ? G.project(l.project) : null;
    if (!pr || !pr.steps || !pr.steps.length) return null;
    return p('<strong>Building ' + esc(pr.id) + ', ' + esc(pr.name) + '.</strong> ' +
      esc(pr.weeks) + ' at ' + esc(pr.level) + ' level. Read every step before starting the first.') +
      ol(pr.steps);
  }

  function calculations(l) {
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
      o.push(p('<strong>Calculators for this lesson.</strong> Each carries its own inputs, ' +
        'assumptions, version and reference cases, and every reference case is re-checked by the ' +
        'test page on this site.'));
      o.push(chips(l.calc.map(calcChip)));
    }
    if (!o.length) return null;
    return o.join('');
  }

  /* The interactive section runs the first calculator of the lesson on its own first reference
     case, here, at render time. The numbers below are therefore computed by the same code the
     tools page runs rather than copied from it, and if the calculator ever changed its answer this
     section would change with it. */
  function interactive(l) {
    if (!l.calc || !l.calc.length || !AR.calc || !AR.calc.get || !AR.calc.run) return null;
    var id = l.calc[0], c = AR.calc.get(id);
    if (!c || !c.cases || !c.cases.length) return null;
    var kase = c.cases[0], res;
    try { res = AR.calc.run(id, kase.in); } catch (e) { res = null; }
    if (!res || !res.ok || !res.out) return null;
    var inRows = (c.inputs || []).map(function (i) {
      return [i.label, String(kase.in[i.name]), i.unit || ''];
    });
    var outRows = res.out.map(function (r) {
      return [r[0], typeof r[1] === 'number' ? r[1].toPrecision(6).replace(/\.?0+$/, '') : String(r[1]), r[2] || ''];
    });
    return p('<strong>' + esc(c.title) + ', run on its own first reference case.</strong> ' +
      'The outputs below were computed when this page loaded, by the same calculator the tools page ' +
      'runs. Change any input there and the whole working changes with it.') +
      table(['Input', 'Value', 'Unit'], inRows) +
      table(['Output', 'Value', 'Unit'], outRows) +
      (res.work && res.work.length ? box('example', 'The working, step by step.',
        ul(res.work)) : '') +
      chips([calcChip(id)]);
  }

  function testing(l) {
    var pr = l.project ? G.project(l.project) : null;
    if (!pr || !pr.tests || !pr.tests.length) return null;
    return p('<strong>Acceptance for ' + esc(pr.id) + '.</strong> Each test states what is measured ' +
      'and what the result has to be before the build is called finished.') +
      table(['Test', 'What has to be true', 'Why it is in the list'], pr.tests.map(function (t) {
        return [t[0], t[1], t[2]];
      }));
  }

  function troubleshooting(l, c) {
    var a = arch(c);
    return p('<strong>Faults that recur across ' + esc(c.title) + '.</strong> These belong to the ' +
      'course rather than to this one lesson, which is why they are written once and shown on every ' +
      'lesson in it.') +
      table(['What you see', 'What it usually is', 'What to do'], a.faults);
  }

  function safety(l, c) {
    var a = arch(c), pr = l.project ? G.project(l.project) : null, o = [];
    o.push(p('<strong>Hazards of this subject.</strong>') + ul(a.hazards));
    if (pr && pr.hazard && pr.hazard.length) {
      o.push(p('<strong>Hazards of ' + esc(pr.id) + ' specifically, and the control for each.</strong>'));
      o.push(table(['Hazard', 'Control'], pr.hazard.map(function (hz) { return [hz[0], hz[1]]; })));
    }
    if (pr && pr.safety && pr.safety.length) o.push(ul(pr.safety));
    return o.join('');
  }

  function exercise(l) {
    if (!l.ex) return null;
    return box('example', 'Practical exercise.', pe(l.ex));
  }

  function assessment(l) {
    if (!l.q || !l.q.length) return null;
    return p('<strong>' + l.q.length + ' questions.</strong> Each answer says why, because a right ' +
      'answer with the wrong reason is worth very little.') + quiz(l.q, l.id);
  }

  function summary(l, c) {
    var pr = l.project ? G.project(l.project) : null;
    var bits = [l.topics.length + ' topics from ' + l.mod];
    if (l.f) bits.push('one relation, ' + l.f.n.toLowerCase());
    if (l.calc && l.calc.length) bits.push(l.calc.length + ' calculator' + (l.calc.length > 1 ? 's' : ''));
    if (pr) bits.push('one build, ' + pr.id);
    if (l.ref && l.ref.length) bits.push(l.ref.length + ' published sources');
    if (l.q && l.q.length) bits.push(l.q.length + ' questions');
    return p('<strong>This lesson in one line.</strong> ' + esc(l.x)) +
      p('<strong>What it contained.</strong> ' + esc(bits.join(', ')) + '.') +
      box('note', 'The one thing to carry out of it.',
        '<p class="mb-0">' + esc(l.pts && l.pts.length ? l.pts[0] : arch(c).validate) + '</p>') +
      p('<strong>How to check you have it.</strong> ' + esc(arch(c).validate));
  }

  function related(l, c) {
    var nb = G.neighbours ? G.neighbours(l.id) : {};
    var o = [], items = [];
    if (nb && nb.prev) items.push('<a class="chip" href="printing-lesson.html?id=' + esc(nb.prev.id) +
      '"><i class="bi bi-arrow-left"></i> ' + esc(nb.prev.t) + '</a>');
    if (nb && nb.next) items.push('<a class="chip" href="printing-lesson.html?id=' + esc(nb.next.id) +
      '">' + esc(nb.next.t) + ' <i class="bi bi-arrow-right"></i></a>');
    if (items.length) o.push(p('<strong>In this course.</strong>') + chips(items));
    var same = (G.lessonsOfModule ? G.lessonsOfModule(l.mod) : []).filter(function (x) {
      return x.id !== l.id;
    });
    if (same.length) {
      o.push(p('<strong>Other lessons built on ' + esc(l.mod) + '.</strong>'));
      o.push(chips(same.map(function (x) {
        return '<a class="chip" href="printing-lesson.html?id=' + esc(x.id) + '">' + esc(x.t) + '</a>';
      })));
    }
    var prj = G.projectsForLesson ? G.projectsForLesson(l.id) : [];
    if (prj && prj.length) {
      o.push(p('<strong>Builds that cite this lesson.</strong>'));
      o.push(chips(prj.map(function (pp) {
        return '<a class="chip" href="printing-projects.html?id=' + esc(pp.id) + '">' +
          '<i class="bi bi-tools"></i> ' + esc(pp.id) + ', ' + esc(pp.name) + '</a>';
      })));
    }
    if (!o.length) return null;
    return o.join('');
  }

  function references(l) {
    if (!l.ref || !l.ref.length) return null;
    return p('<strong>' + l.ref.length + ' sources.</strong> Every field below came from the ' +
      'catalogue record for that DOI and nothing in it was filled in by hand, so a field the ' +
      'catalogue did not give is absent rather than guessed.') +
      '<ol class="tight">' + l.ref.map(refItem).join('') + '</ol>';
  }

  function revision(l, c) {
    var B = AR.a3pBuild;
    var rows = [
      ['Lesson', l.id + ', revision 1.0.0, first published with this academy'],
      ['Specification', (S.doc && S.doc.id ? S.doc.id : 'A3PIS-SRS-001') + ', version ' +
        (S.doc && S.doc.version ? S.doc.version : '1.0') + ', reproduced without amendment'],
      ['Section standard', 'Nineteen sections, this site own standard, not taken from the specification'],
      ['Generator', G.engVersion ? 'Artefact generator ' + G.engVersion + ', designs at revision ' +
        G.engRevision : 'Not loaded on this page'],
      ['Build record', B && B.when ? 'Tools run on ' + B.when + ': ' + B.totals.ran +
        ' steps ran, ' + B.totals.failures + ' failed, ' + B.totals.na + ' recorded as not applicable' :
        'Not loaded on this page']
    ];
    return table(['', ''], rows) +
      p('Nothing on this page has been revised since it was written. When a figure, a reference or a ' +
        'build step changes, this table is where the change will be recorded.');
  }

  /* ---------------------------------------------------------------- assembly */

  var WHYEMPTY = {
    s05: 'This lesson has no build attached, so there is no parts list to give.',
    s07: 'This lesson has no build attached, so no files are generated from it.',
    s08: 'This lesson is theory. Nothing is assembled from it, so there is no procedure.',
    s09: 'No relation and no calculator belong to this lesson.',
    s10: 'This lesson has no calculator, so there is nothing to run here.',
    s11: 'This lesson has no build attached, so there is no acceptance test to list.',
    s14: 'No exercise is written for this lesson.',
    s15: 'No questions are written for this lesson.',
    s17: 'This lesson is the only one in its module and no build cites it.',
    s18: 'No published sources are listed against this lesson.'
  };

  function bodyFor(sec, l, c) {
    switch (sec.id) {
      case 's01': return information(l, c);
      case 's02': return objectives(l);
      case 's03': return introduction(l, c);
      case 's04': return principles(l, c);
      case 's05': return materials(l);
      case 's06': return design(l);
      case 's07': return generated(l);
      case 's08': return implementation(l);
      case 's09': return calculations(l);
      case 's10': return interactive(l);
      case 's11': return testing(l);
      case 's12': return troubleshooting(l, c);
      case 's13': return safety(l, c);
      case 's14': return exercise(l);
      case 's15': return assessment(l);
      case 's16': return summary(l, c);
      case 's17': return related(l, c);
      case 's18': return references(l);
      case 's19': return revision(l, c);
      default: return null;
    }
  }

  function sections(l) {
    if (!l) return [];
    var c = G.course(l.course) ||
      { title: '', part: '', modules: '', level: '', about: '', n: 0, slug: 'foundations' };
    return SECTIONS.map(function (sec) {
      var html = null;
      try { html = bodyFor(sec, l, c); } catch (e) { html = null; }
      if (!html) html = missing(sec, WHYEMPTY[sec.id] || 'This section has no material in this lesson.');
      return { id: sec.id, n: sec.n, title: sec.title, clause: sec.clause, html: html };
    });
  }

  /* How many of the nineteen carry material, for the count the lesson page prints. A page that
     says eighteen of nineteen can be checked; a page that says nothing cannot. */
  function filled(l) {
    var c = G.course(l.course) || { slug: 'foundations', n: 0 }, n = 0;
    SECTIONS.forEach(function (sec) {
      var html = null;
      try { html = bodyFor(sec, l, c); } catch (e) { html = null; }
      if (html) n++;
    });
    return { filled: n, total: SECTIONS.length, empty: SECTIONS.length - n };
  }

  AR.a3pLesson = {
    sections: sections,
    filled: filled,
    titles: TITLES,
    structure: SECTIONS,
    diagram: diagram,
    diagramKinds: KINDS,
    h: { p: p, pe: pe, ul: ul, ol: ol, table: table, box: box, none: none, chips: chips,
      calcChip: calcChip, refChip: refChip, refItem: refItem, quiz: quiz, svgWrap: svgWrap }
  };
}());
