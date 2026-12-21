/* AgroRobot Academy — ICAA: the lesson renderer.

   Clause 5 of ICAA-SRS-001 states, in the document itself, the thirteen things every lesson shall
   include, in order. This file renders every ICAA lesson under exactly those thirteen headings and
   names clause 5 on each one, which is why ICAA lesson pages do not follow this site&rsquo;s own
   nineteen-section authoring standard: the document asked for something specific and this is it.

   Where a lesson genuinely has nothing for a heading — no programming exercise belongs to a lesson
   on cable shielding — the heading says so in a sentence and names what clause 5 asked for, rather
   than being padded or quietly dropped.

   The figures are declared as data on each lesson and drawn here by twelve generators, one per
   kind. That is deliberate: sixty-two hand-cut drawings would be sixty-two chances to draw
   something the text contradicts, and every curve that can be computed is computed from the
   published relation at render time rather than traced from a picture.

   Exposes AR.icaaLesson = { sections, titles, structure, diagram, diagramKinds, h }. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var S = AR.icaaSrs;

  var esc = AR.esc || function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ---------------------------------------------------------------- small builders.
     Lesson prose is written with HTML entities in it — &rsquo;, &mdash;, &deg; — because this site
     is read in a browser and an apostrophe should look like one. So prose goes through p() and is
     not escaped; anything that came from the specification document or from a data field that
     could contain a bracket goes through pe() and is. */
  function p(t) { return '<p>' + t + '</p>'; }
  function pe(t) { return '<p>' + esc(t) + '</p>'; }
  function ul(items, raw) {
    if (!items || !items.length) return '';
    return '<ul class="tight">' + items.map(function (i) {
      return '<li>' + (raw ? i : esc(i)) + '</li>';
    }).join('') + '</ul>';
  }
  function ol(items, raw) {
    if (!items || !items.length) return '';
    return '<ol class="tight">' + items.map(function (i) {
      return '<li>' + (raw ? i : esc(i)) + '</li>';
    }).join('') + '</ol>';
  }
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
  function refItem(id) {
    var r = S && S.ref ? S.ref(id) : null;
    if (!r) return '';
    var bits = [r.a ? esc(r.a) : '<span class="text-muted">[no author in the catalogue record]</span>',
      r.y ? '(' + esc(r.y) + ').' : '(no year in the catalogue record).',
      esc(r.t) + '.'];
    if (r.j) {
      bits.push('<em>' + esc(r.j) + '</em>' + (r.v ? ', ' + esc(r.v) : '') + (r.p ? ', ' + esc(r.p) : '') + '.');
    }
    return '<li id="ref-' + esc(id) + '">' + bits.join(' ') +
      ' <span class="text-muted">' + esc(r.kind || 'record') + '. DOI <code>' + esc(r.doi) + '</code></span></li>';
  }

  /* ---------------------------------------------------------------- the thirteen headings.
     Straight from AR.icaaSrs.lessonStructure, which is clause 5 of the document reproduced in the
     order the document gives. Nothing here is this site&rsquo;s own invention, and the clause string
     on each section says as much on the page. */
  var SECTIONS = (S && S.lessonStructure ? S.lessonStructure : []).map(function (t, i) {
    return {
      id: 's' + (i + 1 < 10 ? '0' : '') + (i + 1),
      n: i + 1,
      title: String(t).replace(/\.$/, ''),
      clause: 'clause 5 of ICAA-SRS-001, item ' + (i + 1) + ' of thirteen'
    };
  });
  var TITLES = SECTIONS.map(function (s) { return s.title; });

  function missing(sec, why) {
    return box('note', 'Nothing for this heading.',
      '<p class="mb-0">' + esc(why) + ' It is item ' + sec.n + ' of the thirteen that clause 5 of ' +
      'ICAA-SRS-001 asks every lesson to carry, so it is named and left empty rather than padded.</p>');
  }

  /* ---------------------------------------------------------------- figure toolkit */
  var PAL = ['#0ea5e9', '#6366f1', '#8b5cf6', '#059669', '#d97706', '#dc2626', '#0891b2', '#7c3aed'];
  var INK = '#1f2937';
  var MUTED = '#6b7280';

  function svgWrap(viewBox, label, title, body, caption) {
    return '<figure class="panel mb-3"><svg viewBox="' + viewBox + '" role="img" aria-label="' +
      esc(label) + '" style="max-width:100%;height:auto"><title>' + esc(title) + '</title>' + body +
      '</svg>' + (caption ? '<figcaption class="small text-muted mt-2">' + caption + '</figcaption>' : '') +
      '</figure>';
  }
  function defs() {
    return '<defs><marker id="icaa-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" ' +
      'markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="' + MUTED +
      '"/></marker></defs>';
  }
  function tx(x, y, s, size, weight, colour, anchor) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '" font-weight="' +
      (weight || 400) + '" fill="' + (colour || INK) + '" text-anchor="' + (anchor || 'start') +
      '" font-family="system-ui,Segoe UI,sans-serif">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, colour, fillOp, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' +
      (rx === undefined ? 4 : rx) + '" fill="' + colour + '" fill-opacity="' +
      (fillOp === undefined ? 0.1 : fillOp) + '" stroke="' + colour + '" stroke-width="1"/>';
  }
  function line(x1, y1, x2, y2, colour, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' +
      (colour || MUTED) + '" stroke-width="' + (w || 1) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function arrow(x1, y1, x2, y2, colour, w) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' +
      (colour || MUTED) + '" stroke-width="' + (w || 1.2) + '" marker-end="url(#icaa-ar)"/>';
  }
  /* Wraps a string to lines of at most n characters, on word boundaries, so a box label does not
     run out of its box. It is the one piece of layout that cannot be done in CSS inside an SVG. */
  function wrap(s, n) {
    var words = String(s).split(/\s+/), out = [], cur = '';
    words.forEach(function (w) {
      if (!cur.length) { cur = w; return; }
      if ((cur + ' ' + w).length <= n) { cur += ' ' + w; return; }
      out.push(cur); cur = w;
    });
    if (cur.length) out.push(cur);
    return out;
  }
  function textLines(x, y, s, n, size, dy, colour, weight, anchor) {
    return wrap(s, n).map(function (l, i) {
      return tx(x, y + i * (dy || 13), l, size, weight, colour, anchor);
    }).join('');
  }
  function fmt(v) {
    var a = Math.abs(v);
    if (a >= 1000) return String(Math.round(v));
    if (a >= 100) return v.toFixed(0);
    if (a >= 10) return v.toFixed(1);
    if (a >= 1) return v.toFixed(2);
    if (a === 0) return '0';
    return v.toPrecision(3);
  }

  /* ---- plot: axes and polylines, computed from the points the lesson states ---- */
  function figPlot(f) {
    var W = 760, H = 330, L = 70, R = 24, T = 18, B = 64;
    var xs = [], ys = [];
    f.series.forEach(function (s) {
      s.pts.forEach(function (pt) { xs.push(pt[0]); ys.push(pt[1]); });
    });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    var y0 = Math.min(0, Math.min.apply(null, ys)), y1 = Math.max.apply(null, ys);
    if (y1 === y0) y1 = y0 + 1;
    function px(x) { return L + (x - x0) / (x1 - x0) * (W - L - R); }
    function py(y) { return H - B - (y - y0) / (y1 - y0) * (H - T - B); }
    var b = [defs()];
    var i, gx, gy;
    for (i = 0; i <= 4; i += 1) {
      gy = y0 + (y1 - y0) * i / 4;
      b.push(line(L, py(gy), W - R, py(gy), '#e5e7eb', 1));
      b.push(tx(L - 8, py(gy) + 4, fmt(gy), 10, 400, MUTED, 'end'));
    }
    for (i = 0; i <= 5; i += 1) {
      gx = x0 + (x1 - x0) * i / 5;
      b.push(tx(px(gx), H - B + 16, fmt(gx), 10, 400, MUTED, 'middle'));
    }
    b.push(line(L, T, L, H - B, MUTED, 1.2));
    b.push(line(L, H - B, W - R, H - B, MUTED, 1.2));
    f.series.forEach(function (s, si) {
      var colour = PAL[si % PAL.length];
      b.push('<polyline fill="none" stroke="' + colour + '" stroke-width="2" points="' +
        s.pts.map(function (pt) { return px(pt[0]) + ',' + py(pt[1]); }).join(' ') + '"/>');
      b.push('<circle cx="' + px(s.pts[s.pts.length - 1][0]) + '" cy="' +
        py(s.pts[s.pts.length - 1][1]) + '" r="3" fill="' + colour + '"/>');
      b.push(rect(L + 6 + si * 240, T, 10, 10, colour, 1, 2));
      b.push(tx(L + 22 + si * 240, T + 9, s.name, 10, 500, INK));
    });
    b.push(tx((L + W - R) / 2, H - 8, f.xlabel, 11, 500, MUTED, 'middle'));
    b.push('<text x="14" y="' + (T + (H - T - B) / 2) + '" font-size="11" font-weight="500" fill="' +
      MUTED + '" text-anchor="middle" transform="rotate(-90 14 ' + (T + (H - T - B) / 2) +
      ')" font-family="system-ui,Segoe UI,sans-serif">' + esc(f.ylabel) + '</text>');
    return { vb: '0 0 ' + W + ' ' + H, body: b.join('') };
  }

  /* ---- cols: compared columns of bullet points ---- */
  function figCols(f) {
    var W = 760, n = f.groups.length, gw = (W - 20 - (n - 1) * 12) / n;
    var b = [defs()], maxY = 0;
    f.groups.forEach(function (g, gi) {
      var x = 10 + gi * (gw + 12), colour = PAL[gi % PAL.length], y = 34;
      var items = g[1] || [];
      var lines = items.map(function (it) { return wrap(it, Math.floor(gw / 6.2)); });
      var hgt = 34 + lines.reduce(function (a, l) { return a + l.length * 13 + 8; }, 0) + 10;
      maxY = Math.max(maxY, hgt);
      b.push(rect(x, 6, gw, hgt - 6, colour, 0.07, 6));
      b.push(textLines(x + 10, 24, g[0], Math.floor(gw / 6.0), 12, 13, colour, 700));
      y = 24 + wrap(g[0], Math.floor(gw / 6.0)).length * 14;
      lines.forEach(function (l) {
        b.push('<circle cx="' + (x + 13) + '" cy="' + (y - 4) + '" r="2" fill="' + colour + '"/>');
        l.forEach(function (t, li) { b.push(tx(x + 21, y + li * 13, t, 10.5, 400, INK)); });
        y += l.length * 13 + 8;
      });
    });
    return { vb: '0 0 ' + W + ' ' + (maxY + 10), body: b.join('') };
  }

  /* ---- frame: a protocol frame drawn byte by byte, widths in proportion ---- */
  function figFrame(f) {
    var W = 760, total = f.fields.reduce(function (a, x) { return a + x[1]; }, 0);
    var b = [defs()], x = 10, unit = (W - 20) / total, y = 26, h = 44;
    f.fields.forEach(function (fl, i) {
      var w = fl[1] * unit, colour = PAL[i % PAL.length];
      b.push(rect(x, y, w - 2, h, colour, 0.14, 4));
      b.push(textLines(x + w / 2, y + 18, fl[0], Math.max(6, Math.floor(w / 6.4)), 10.5, 12, INK, 600, 'middle'));
      b.push(tx(x + w / 2, y + h - 6, fl[1] + (fl[1] === 1 ? ' byte' : ' bytes'), 9.5, 400, MUTED, 'middle'));
      x += w;
    });
    b.push(tx(10, 18, total + ' bytes on the wire', 11, 600, MUTED));
    var ey = y + h + 14;
    (f.extra || []).forEach(function (e) {
      b.push(tx(10, ey + 11, e[0] + ':', 10.5, 700, INK));
      b.push(textLines(120, ey + 11, e[1], 100, 10.5, 13, MUTED));
      ey += Math.max(1, wrap(e[1], 100).length) * 13 + 8;
    });
    return { vb: '0 0 ' + W + ' ' + (ey + 10), body: b.join('') };
  }

  /* ---- tree: one root and its branches, each branch a short list ---- */
  function figTree(f) {
    var W = 760, n = f.children.length, bw = (W - 20 - (n - 1) * 12) / n;
    var b = [defs()], rootH = 20 + wrap(f.root, 90).length * 14, maxY = 0;
    b.push(rect(10, 6, W - 20, rootH, PAL[0], 0.12, 6));
    b.push(textLines(W / 2, 24, f.root, 90, 12, 14, INK, 700, 'middle'));
    f.children.forEach(function (c, ci) {
      var x = 10 + ci * (bw + 12), colour = PAL[(ci + 1) % PAL.length];
      var items = c[1] || [];
      var top = rootH + 28;
      b.push(arrow(W / 2, rootH + 8, x + bw / 2, top - 4, colour, 1.2));
      var head = wrap(c[0], Math.floor(bw / 6.2));
      var lines = items.map(function (it) { return wrap(it, Math.floor(bw / 5.8)); });
      var hgt = 10 + head.length * 14 + lines.reduce(function (a, l) { return a + l.length * 12 + 6; }, 0) + 10;
      maxY = Math.max(maxY, top + hgt);
      b.push(rect(x, top, bw, hgt, colour, 0.07, 6));
      head.forEach(function (t, i) { b.push(tx(x + 9, top + 18 + i * 14, t, 11, 700, colour)); });
      var y = top + 18 + head.length * 14 + 4;
      lines.forEach(function (l) {
        b.push('<circle cx="' + (x + 12) + '" cy="' + (y - 4) + '" r="1.8" fill="' + colour + '"/>');
        l.forEach(function (t, li) { b.push(tx(x + 19, y + li * 12, t, 10, 400, INK)); });
        y += l.length * 12 + 6;
      });
    });
    return { vb: '0 0 ' + W + ' ' + (maxY + 10), body: b.join('') };
  }

  /* ---- loop: nodes round a circle, arrows following them, which is what a loop is ---- */
  function figLoop(f) {
    var W = 760, H = 380, cx = W / 2, cy = H / 2, rx = 250, ry = 140;
    var b = [defs()], n = f.nodes.length;
    var pts = f.nodes.map(function (name, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), name: name };
    });
    pts.forEach(function (pt, i) {
      var nx = pts[(i + 1) % n];
      var dx = nx.x - pt.x, dy = nx.y - pt.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
      b.push(arrow(pt.x + dx / len * 58, pt.y + dy / len * 26, nx.x - dx / len * 58, nx.y - dy / len * 26,
        PAL[i % PAL.length], 1.4));
    });
    pts.forEach(function (pt, i) {
      var colour = PAL[i % PAL.length];
      var lines = wrap(pt.name, 16);
      var w = 120, h = 16 + lines.length * 14;
      b.push(rect(pt.x - w / 2, pt.y - h / 2, w, h, colour, 0.14, 6));
      lines.forEach(function (t, li) {
        b.push(tx(pt.x, pt.y - h / 2 + 16 + li * 14, t, 10.5, 600, INK, 'middle'));
      });
    });
    return { vb: '0 0 ' + W + ' ' + H, body: b.join('') };
  }

  /* ---- chain: stages left to right, wrapping into rows when there are many ---- */
  function figChain(f) {
    var W = 760, perRow = f.nodes.length > 5 ? Math.ceil(f.nodes.length / 2) : f.nodes.length;
    var gap = 16, bw = (W - 20 - (perRow - 1) * gap) / perRow;
    var rows = Math.ceil(f.nodes.length / perRow);
    var b = [defs()], rowH = 0, heights = [];
    f.nodes.forEach(function (node) {
      heights.push(16 + wrap(node, Math.floor(bw / 5.6)).length * 13);
    });
    rowH = Math.max.apply(null, heights) + 10;
    f.nodes.forEach(function (node, i) {
      var r = Math.floor(i / perRow), c = i % perRow;
      var x = 10 + c * (bw + gap), y = 10 + r * (rowH + 34);
      var colour = PAL[i % PAL.length];
      var lines = wrap(node, Math.floor(bw / 5.6));
      b.push(rect(x, y, bw, rowH, colour, 0.12, 6));
      lines.forEach(function (t, li) {
        b.push(tx(x + bw / 2, y + 17 + li * 13, t, 10.5, 600, INK, 'middle'));
      });
      if (i < f.nodes.length - 1) {
        if (c === perRow - 1) {
          b.push(arrow(x + bw / 2, y + rowH + 2, 10 + bw / 2, y + rowH + 30, MUTED, 1.2));
        } else {
          b.push(arrow(x + bw + 2, y + rowH / 2, x + bw + gap - 2, y + rowH / 2, MUTED, 1.2));
        }
      }
    });
    return { vb: '0 0 ' + W + ' ' + (10 + rows * (rowH + 34)), body: b.join('') };
  }

  /* ---- matrix: a grid, which is the right shape when the point is the comparison ---- */
  function figMatrix(f) {
    var W = 760, labelW = 190, n = f.cols.length;
    var cw = (W - 20 - labelW) / n;
    var b = [defs()], y = 10, headLines = f.cols.map(function (c) { return wrap(c, Math.floor(cw / 5.6)); });
    var headH = 8 + Math.max.apply(null, headLines.map(function (l) { return l.length; })) * 13 + 6;
    f.cols.forEach(function (c, ci) {
      var x = 10 + labelW + ci * cw;
      b.push(rect(x, y, cw - 2, headH, PAL[ci % PAL.length], 0.14, 4));
      headLines[ci].forEach(function (t, li) {
        b.push(tx(x + cw / 2 - 1, y + 17 + li * 13, t, 10.5, 700, INK, 'middle'));
      });
    });
    y += headH + 4;
    f.rows.forEach(function (rowName, ri) {
      var cells = f.cells[ri] || [];
      var rowLines = cells.map(function (c) { return wrap(c, Math.floor(cw / 5.3)); });
      var nameLines = wrap(rowName, Math.floor(labelW / 5.6));
      var h = 8 + Math.max(nameLines.length, Math.max.apply(null, rowLines.map(function (l) { return l.length; }))) * 13 + 6;
      b.push(rect(10, y, labelW - 2, h, MUTED, 0.06, 4));
      nameLines.forEach(function (t, li) { b.push(tx(18, y + 17 + li * 13, t, 10.5, 700, INK)); });
      cells.forEach(function (c, ci) {
        var x = 10 + labelW + ci * cw;
        b.push(rect(x, y, cw - 2, h, PAL[ci % PAL.length], 0.04, 4));
        rowLines[ci].forEach(function (t, li) { b.push(tx(x + 8, y + 17 + li * 13, t, 10, 400, INK)); });
      });
      y += h + 4;
    });
    return { vb: '0 0 ' + W + ' ' + (y + 6), body: b.join('') };
  }

  /* ---- bars: horizontal, with the figure and its note beside each ---- */
  function figBars(f) {
    var W = 760, labelW = 230, barW = 300, noteX = labelW + barW + 30;
    var b = [defs()], y = 24;
    var max = Math.max.apply(null, f.rows.map(function (r) { return r[1]; })) || 1;
    b.push(tx(10, 14, f.unit, 10.5, 600, MUTED));
    f.rows.forEach(function (r, i) {
      var colour = PAL[i % PAL.length];
      var nameLines = wrap(r[0], Math.floor(labelW / 5.6));
      var noteLines = wrap(r[2] || '', 52);
      var h = Math.max(nameLines.length, noteLines.length) * 13 + 10;
      nameLines.forEach(function (t, li) { b.push(tx(10, y + 12 + li * 13, t, 10.5, 500, INK)); });
      var w = Math.max(2, r[1] / max * barW);
      b.push(rect(labelW, y + 2, w, 14, colour, 0.75, 3));
      b.push(tx(labelW + w + 6, y + 13, fmt(r[1]), 10, 700, colour));
      noteLines.forEach(function (t, li) { b.push(tx(noteX, y + 12 + li * 13, t, 10, 400, MUTED)); });
      y += h;
    });
    return { vb: '0 0 ' + W + ' ' + (y + 8), body: b.join('') };
  }

  /* ---- stack: layers, each with what it is for ---- */
  function figStack(f) {
    var W = 760, b = [defs()], y = 8;
    f.rows.forEach(function (r, i) {
      var colour = PAL[i % PAL.length];
      var nameLines = wrap(r[0], 26);
      var textLinesArr = wrap(r[1], 78);
      var h = Math.max(nameLines.length, textLinesArr.length) * 13 + 12;
      b.push(rect(10, y, W - 20, h, colour, 0.1, 5));
      nameLines.forEach(function (t, li) { b.push(tx(20, y + 17 + li * 13, t, 11, 700, colour)); });
      textLinesArr.forEach(function (t, li) { b.push(tx(190, y + 17 + li * 13, t, 10.5, 400, INK)); });
      y += h + 5;
    });
    return { vb: '0 0 ' + W + ' ' + (y + 4), body: b.join('') };
  }

  /* ---- timing: a digital waveform from the bit pattern the lesson states ---- */
  function figTiming(f) {
    var W = 760, L = 150, b = [defs()];
    var bits = Math.max.apply(null, f.signals.map(function (s) { return s[1].length; }));
    var bw = (W - L - 20) / bits, y = 30, rowH = 52;
    (f.labels || []).forEach(function (lab, i) {
      if (!lab) return;
      b.push(tx(L + i * bw + bw / 2, 16, lab, 9.5, 500, MUTED, 'middle'));
    });
    f.signals.forEach(function (sig, si) {
      var colour = PAL[si % PAL.length], hi = y + 6, lo = y + 30, prev = null, path = [];
      b.push(textLines(10, y + 20, sig[0], 22, 10.5, 12, INK, 600));
      sig[1].split('').forEach(function (ch, i) {
        var x = L + i * bw;
        if (ch === 'P') {
          b.push(line(x, hi, x + bw, lo, colour, 1.6));
          b.push(line(x, lo, x + bw, hi, colour, 1.6));
          prev = null;
          return;
        }
        var lvl = (ch === '1') ? hi : lo;
        if (prev !== null && prev !== lvl) b.push(line(x, prev, x, lvl, colour, 1.6));
        b.push(line(x, lvl, x + bw, lvl, colour, 1.6));
        if (ch === 'S') b.push(tx(x + bw / 2, lo + 13, 'start', 9, 600, colour, 'middle'));
        prev = lvl;
        path.push(x);
      });
      for (var i = 0; i <= bits; i += 1) {
        b.push(line(L + i * bw, y, L + i * bw, y + 36, '#e5e7eb', 1, '2 3'));
      }
      y += rowH;
    });
    return { vb: '0 0 ' + W + ' ' + (y + 6), body: b.join('') };
  }

  /* ---- bus: a trunk, its drops, its terminators and its one bias network ---- */
  function figBus(f) {
    var W = 760, H = 230, b = [defs()];
    var n = f.nodes.length, span = W - 120, step = span / (n - 1), yTrunk = 110;
    b.push(line(60, yTrunk, 60 + span, yTrunk, INK, 2.2));
    b.push(line(60, yTrunk + 10, 60 + span, yTrunk + 10, INK, 2.2));
    b.push(tx(60, yTrunk - 12, 'A', 10.5, 700, INK));
    b.push(tx(60, yTrunk + 32, 'B', 10.5, 700, INK));
    (f.terms || []).forEach(function (on, i) {
      if (!on) return;
      var x = i === 0 ? 46 : 60 + span + 14;
      b.push(rect(x - 10, yTrunk - 4, 20, 22, PAL[5], 0.5, 3));
      b.push(tx(x, yTrunk + 42, '120 ' + 'Ω', 9.5, 700, PAL[5], 'middle'));
      b.push(tx(x, yTrunk + 54, 'terminator', 9, 400, MUTED, 'middle'));
    });
    f.nodes.forEach(function (name, i) {
      var x = 60 + i * step, up = i % 2 === 0;
      var ny = up ? 36 : 164;
      b.push(line(x, up ? yTrunk : yTrunk + 10, x, up ? ny + 30 : ny, PAL[i % PAL.length], 1.6));
      b.push(rect(x - 52, ny, 104, 30, PAL[i % PAL.length], 0.12, 5));
      b.push(tx(x, ny + 19, name, 10.5, 600, INK, 'middle'));
      b.push(tx(x + 6, up ? yTrunk - 16 : yTrunk + 28, 'drop ' + '≤' + ' 0.3 m', 8.5, 400, MUTED));
    });
    var bx = 60 + (f.bias || 0) * step;
    b.push(line(bx + 14, yTrunk, bx + 14, yTrunk - 44, PAL[3], 1.4, '4 3'));
    b.push(tx(bx + 20, yTrunk - 48, '560 ' + 'Ω' + ' to 5 V, 560 ' + 'Ω' + ' to 0 V: one bias network, here only', 10, 600, PAL[3]));
    return { vb: '0 0 ' + W + ' ' + H, body: b.join('') };
  }

  /* ---- ladder: either a real rung diagram, or an annotated list of rungs.
     Both shapes appear in the curriculum: a rung written as contacts and a coil is drawn as one,
     and a rung described in words with a reason is drawn as an annotated row. The shape is read
     from the data rather than configured, so the two cannot be mixed up. ---- */
  function figLadder(f) {
    var W = 760, b = [defs()], y = 14;
    var contactForm = f.rungs.length && Array.isArray(f.rungs[0][0]);
    if (contactForm) {
      /* A real rung: the first group is in parallel (a start button and its seal-in), the second
         group is in series (the interlocks), and the third is the coil. Drawing the parallel group
         in series would turn an OR into an AND, which is the one mistake a ladder diagram must not
         make, so the two groups are drawn differently rather than concatenated. */
      var rowH = 86, top = 14;
      var height = top + f.rungs.length * rowH + 10;
      b.push(line(24, top, 24, top + f.rungs.length * rowH, INK, 2));
      b.push(line(W - 24, top, W - 24, top + f.rungs.length * rowH, INK, 2));
      function contact(x, yy, w, label, neg) {
        var out = line(x, yy, x + w * 0.36, yy, INK, 1.6) +
          line(x + w * 0.36, yy - 9, x + w * 0.36, yy + 9, INK, 1.8) +
          line(x + w * 0.5, yy - 9, x + w * 0.5, yy + 9, INK, 1.8) +
          line(x + w * 0.5, yy, x + w, yy, INK, 1.6) +
          tx(x + w * 0.43, yy - 14, label, 9.5, 600, INK, 'middle');
        if (neg) out += line(x + w * 0.33, yy + 12, x + w * 0.53, yy - 12, PAL[5], 1.6);
        return out;
      }
      function draw(x, yy, w, raw) {
        var neg = /^NOT /.test(raw);
        return contact(x, yy, w, neg ? raw.replace(/^NOT /, '') : raw, neg);
      }
      f.rungs.forEach(function (rung, ri) {
        var par = rung[0] || [], ser = rung[1] || [], coil = rung[2];
        var yy = top + ri * rowH + 34;
        var xLeft = 40, pw = par.length > 1 ? 160 : 150, xCur = xLeft;
        b.push(line(24, yy, xLeft, yy, INK, 1.6));
        if (par.length > 1) {
          var span = (par.length - 1) * 22;
          par.forEach(function (c, k) {
            var sy = yy - span / 2 + k * 22;
            b.push(draw(xLeft, sy, pw, c));
          });
          b.push(line(xLeft, yy - span / 2, xLeft, yy + span / 2, INK, 1.6));
          b.push(line(xLeft + pw, yy - span / 2, xLeft + pw, yy + span / 2, INK, 1.6));
          b.push(tx(xLeft + pw / 2, yy + span / 2 + 16, 'in parallel: either one', 9, 400, MUTED, 'middle'));
          xCur = xLeft + pw;
        } else if (par.length === 1) {
          b.push(draw(xLeft, yy, pw, par[0]));
          xCur = xLeft + pw;
        }
        if (ser.length) {
          var sw = (W - 110 - xCur) / ser.length;
          ser.forEach(function (c, k) { b.push(draw(xCur + k * sw, yy, sw, c)); });
          xCur += ser.length * sw;
        }
        b.push(line(xCur, yy, W - 70, yy, INK, 1.6));
        b.push('<circle cx="' + (W - 60) + '" cy="' + yy + '" r="9" fill="none" stroke="' + PAL[3] +
          '" stroke-width="1.8"/>');
        b.push(line(W - 51, yy, W - 24, yy, INK, 1.6));
        b.push(tx(W - 60, yy - 16, String(coil), 9.5, 700, PAL[3], 'middle'));
        b.push(tx(28, yy + 30, 'rung ' + (ri + 1), 9, 400, MUTED));
      });
      return { vb: '0 0 ' + W + ' ' + height, body: b.join('') };
    }
    b.push(line(24, 8, 24, 8 + 1, INK, 1));
    f.rungs.forEach(function (rung, ri) {
      var colour = PAL[ri % PAL.length];
      var nameLines = wrap(rung[0], 44);
      var noteLines = wrap(rung[1], 58);
      var h = Math.max(nameLines.length, noteLines.length) * 13 + 14;
      b.push(rect(10, y, W - 20, h, colour, 0.08, 5));
      b.push(tx(22, y + 18, String(ri + 1), 11, 700, colour));
      nameLines.forEach(function (t, li) { b.push(tx(40, y + 18 + li * 13, t, 10.5, 600, INK)); });
      noteLines.forEach(function (t, li) { b.push(tx(330, y + 18 + li * 13, t, 10, 400, MUTED)); });
      y += h + 5;
    });
    return { vb: '0 0 ' + W + ' ' + (y + 4), body: b.join('') };
  }

  var KINDS = {
    plot: figPlot, cols: figCols, frame: figFrame, tree: figTree, loop: figLoop,
    chain: figChain, matrix: figMatrix, bars: figBars, stack: figStack,
    timing: figTiming, bus: figBus, ladder: figLadder
  };

  function diagram(f) {
    if (!f || !KINDS[f.k]) {
      return box('warn', 'No diagram.', '<p class="mb-0">This lesson declares a figure of a kind ' +
        'this renderer does not implement, which is a fault in the site and not in the lesson.</p>');
    }
    var r = KINDS[f.k](f);
    return svgWrap(r.vb, f.title.replace(/&[a-z]+;/g, ' '), f.title.replace(/&[a-z]+;/g, ' '),
      r.body, (f.caption || '')) +
      '<p class="small text-muted">' + f.title + '</p>';
  }

  /* ---------------------------------------------------------------- the knowledge checks.
     The lesson data gives a question, an answer and the reason the answer is what it is. There are
     no multiple-choice options, deliberately: a question with four options is answered by
     elimination, and the reason is the part worth reading. */
  function checks(qs, base) {
    if (!qs || !qs.length) return '';
    return qs.map(function (q, i) {
      return '<div class="panel mb-2"><p class="mb-2"><strong>' + (i + 1) + '.</strong> ' + q.q + '</p>' +
        '<details id="' + esc(base + '-q' + (i + 1)) + '"><summary>Answer</summary>' +
        '<div class="quiz-a"><p class="mb-1"><strong>' + q.a + '</strong></p>' +
        '<p class="mb-0">' + q.why + '</p></div></details></div>';
    }).join('');
  }

  /* ---------------------------------------------------------------- the thirteen sections.
     One function per heading, in the order clause 5 gives them. Each returns HTML or an empty
     string; an empty string is turned into the honest "nothing for this heading" note by
     sections(), which also says which item of the thirteen it was. */

  function introduction(l) {
    var topics = (l.topics || []).map(function (t) { return t; });
    return p(l.summary) +
      box('note', 'What clause 6 asks of this lesson.',
        '<p class="mb-1">This lesson teaches ' + topics.length + ' of the ' +
        esc(String((AR.icaa.school(l.school) || {}).topicCount)) + ' topic lines that clause ' +
        esc(l.clause) + ' of ICAA-SRS-001 lists for ' + esc(l.schoolTitle) + ', reproduced here ' +
        'word for word so the coverage can be checked rather than taken on trust:</p>' + ul(topics));
  }

  function objectives(l) {
    return p('By the end of this lesson you should be able to do each of the following. They are ' +
      'written as things you can do, not things you have seen, because that is the only form in ' +
      'which an objective can be checked.') + ol(l.objectives, true);
  }

  function prerequisites(l) {
    var bits = [];
    if (l.prev) {
      bits.push('<li>The lesson before it, <a href="industrial-lesson.html?l=' + esc(l.prev.slug) +
        '">' + l.prev.title + '</a>, in ' + esc(l.prev.schoolTitle) + '. The courses are ordered, ' +
        'and each takes the one before it as read.</li>');
    } else {
      bits.push('<li>Nothing. This is the first lesson of the first school, and it assumes no ' +
        'electronics, no programming and no industrial experience at all.</li>');
    }
    if (l.schoolNo > 1) {
      bits.push('<li>The schools before this one, whose subjects this lesson uses without ' +
        're-explaining: schools 1 to ' + (l.schoolNo - 1) + ' of the fifteen.</li>');
    }
    if (l.calcs && l.calcs.length) {
      bits.push('<li>Arithmetic to the level the calculators on this page use: multiplication, ' +
        'division, powers and logarithms. Every figure on this site is computed rather than ' +
        'asserted, and the working is shown so it can be followed.</li>');
    }
    return p('Clause 5 asks each lesson to state what it depends on. For this one:') +
      '<ul class="tight">' + bits.join('') + '</ul>';
  }

  function explanation(l) {
    return l.explain.map(function (para) { return p(para); }).join('');
  }

  function diagrams(l) { return diagram(l.fig); }

  function applications(l) {
    if (!l.apps || !l.apps.length) return '';
    return p('Where this appears in real plant, and what it decides there.') +
      table(['Situation', 'What follows from this lesson'], l.apps.map(function (a) {
        return [a[0], { raw: a[1] }];
      }));
  }

  function examples(l) {
    if (!l.examples || !l.examples.length) return '';
    return l.examples.map(function (ex) {
      return '<div class="panel mb-3"><p class="mb-2"><strong>' + ex.title + '</strong></p>' +
        '<ul class="tight mb-0">' + ex.lines.map(function (line) {
          return '<li>' + line + '</li>';
        }).join('') + '</ul></div>';
    }).join('');
  }

  /* Clause 5 says "programming exercises where applicable", and the "where applicable" is doing
     real work: a lesson on cable shielding has no program in it. Where a lesson has calculators,
     the exercise is to run them against its own figures and check the working, because every
     calculator on this site publishes the expression it used. Where a lesson is carried by one of
     the seven builds, the exercise is to read that build&rsquo;s real, compiled source. */
  function programming(l) {
    var out = [], projects = (AR.icaaProj && AR.icaaProj.forLesson) ? AR.icaaProj.forLesson(l.slug) : [];
    if (l.calcs && l.calcs.length) {
      out.push(p('Work each of these with the figures from your own installation, then read the ' +
        'working it prints. Every calculator on this site states the expression it used and the ' +
        'source that expression came from, so the result can be checked rather than believed:'));
      out.push(chips(l.calcs.map(calcChip)));
      out.push(p('Then do the harder half: change one input at a time and watch which outputs move ' +
        'and by how much. A figure you cannot predict the direction of is a figure you do not yet ' +
        'understand, and finding that out at a calculator costs nothing.'));
    }
    if (projects.length) {
      out.push(p('This lesson is carried by ' + (projects.length === 1 ? 'a build' : 'builds') +
        ' in the engineering section, whose source was compiled and whose tests were run. Read the ' +
        'core header and the service, and then the build record, which says what ran and what did not:'));
      out.push(chips(projects.map(function (pr) {
        return '<a class="chip" href="industrial-projects.html?p=' + esc(pr.slug) + '">' +
          '<i class="bi bi-cpu"></i> ' + esc(pr.id + ' ' + pr.name) + '</a>';
      })));
    }
    if (!out.length) {
      return '';
    }
    return out.join('');
  }

  function laboratory(l) {
    if (!l.lab || !l.lab.length) return '';
    return p('A bench exercise, in order. Everything in it runs at extra-low voltage; anything ' +
      'above 50 V, and any work on a machine, is named in the courses as a licensed ' +
      'electrician&rsquo;s work and is not attempted here.') + ol(l.lab, true);
  }

  function troubleshooting(l) {
    if (!l.faults || !l.faults.length) return '';
    return p('Read this table the way a fault is actually met: from the symptom, not from the ' +
      'cause. The middle column is what is really happening and the last is what to do about it.') +
      table(['What you see', 'What it is', 'What to do'], l.faults.map(function (f) {
        return [{ raw: f[0] }, { raw: f[1] }, { raw: f[2] }];
      }));
  }

  function knowledge(l) {
    return p('Answer each one before opening it. An answer you can state in a sentence is an ' +
      'answer you have; one you recognise when you see it is not.') + checks(l.quiz, l.slug);
  }

  function references(l) {
    var out = [];
    if (l.refs && l.refs.length) {
      out.push(p('Every one of these is a real catalogue record: the authors, year, title, ' +
        'container and DOI are reproduced as the catalogue holds them, and a field the record did ' +
        'not carry is absent rather than guessed at. This site does not hold the papers themselves.'));
      out.push('<ol class="tight">' + l.refs.map(refItem).join('') + '</ol>');
    }
    if (l.std && l.std.length) {
      out.push(box('warn', 'Standards named in this lesson.',
        '<p class="mb-1">These are pointers, not citations. This site does not hold any of these ' +
        'documents and has not read them; where a lesson states a figure that comes from one, the ' +
        'figure came from a published secondary source that names it, and the lesson says so.</p>' +
        ul(l.std)));
    }
    return out.join('');
  }

  function next(l) {
    if (l.next) {
      return p('The next lesson is <a href="industrial-lesson.html?l=' + esc(l.next.slug) + '">' +
        l.next.title + '</a>' + (l.next.school === l.school ? ', in this school.'
          : ', which begins ' + esc(l.next.schoolTitle) + '.')) +
        p('It is lesson ' + (l.next.no) + ' of the ' + AR.icaa.lessonCount() + ' in this academy.');
    }
    return p('This is the last of the ' + AR.icaa.lessonCount() + ' lessons. What follows it is ' +
      'the engineering section: seven builds whose source was compiled, whose self-tests ran and ' +
      'whose build record says, file by file, what was done and what was not.') +
      p('<a class="btn btn-sm btn-primary" href="industrial-projects.html">The seven builds</a> ' +
        '<a class="btn btn-sm btn-outline-secondary" href="industrial-spec.html">The specification, ' +
        'and what this edition does not meet</a>');
  }

  var BUILDERS = [introduction, objectives, prerequisites, explanation, diagrams, applications,
    examples, programming, laboratory, troubleshooting, knowledge, references, next];

  var EMPTY_WHY = [
    'This lesson carries no introduction of its own.',
    'This lesson states no objectives.',
    'This lesson states no prerequisites.',
    'This lesson carries no technical explanation.',
    'This lesson declares no diagram.',
    'This lesson names no real-world application, which for a lesson in this academy would be unusual.',
    'This lesson carries no worked example.',
    'No program belongs to this lesson: it carries no calculator and is not implemented by any of the seven builds, and clause 5 asks for a programming exercise only where one is applicable.',
    'This lesson has no bench exercise.',
    'This lesson lists no faults.',
    'This lesson carries no knowledge checks.',
    'This lesson cites nothing, which for a lesson in this academy would be a fault.',
    'This lesson names no next lesson.'
  ];

  /* Returns the thirteen sections for a lesson, each with its number, its title, the clause that
     asked for it, and its HTML. A section with nothing in it is returned with the note rather than
     omitted, because omitting it would hide the gap that clause 5 makes visible. */
  function sections(l) {
    return SECTIONS.map(function (sec, i) {
      var html = '';
      try {
        html = BUILDERS[i](l) || '';
      } catch (e) {
        html = box('warn', 'This section failed to render.',
          '<p class="mb-0">' + esc(String(e && e.message ? e.message : e)) + '</p>');
      }
      return {
        id: sec.id, n: sec.n, title: sec.title, clause: sec.clause,
        html: html || missing(sec, EMPTY_WHY[i]),
        filled: !!html
      };
    });
  }

  function filled(l) {
    return sections(l).filter(function (s) { return s.filled; }).length;
  }

  AR.icaaLesson = {
    sections: sections,
    filled: filled,
    titles: TITLES,
    structure: SECTIONS,
    diagram: diagram,
    diagramKinds: Object.keys(KINDS),
    h: { p: p, pe: pe, ul: ul, ol: ol, table: table, box: box, chips: chips,
      calcChip: calcChip, refItem: refItem, checks: checks, esc: esc }
  };
}());
