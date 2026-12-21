/* AgroRobot Academy — APGMA lesson renderer.

   FR-004 of APGMA-SRS-001 states that every lesson shall include sixteen items, in a stated
   order. This file renders every APGMA lesson under exactly those sixteen, each labelled with its
   item number, rather than under this site's own section standard. Three of the sixteen are
   metadata rather than prose — the lesson title, the lesson identifier and the estimated duration
   — and those go in the header strip where a reader sees them at once, instead of appearing as
   three nearly empty sections further down. The remaining thirteen are the body.

   Item 3 is "Description" and item 15 is "Summary". The curriculum carries one summary sentence
   per lesson, which serves as the description, so item 15 is assembled from the lesson's own
   material — its formulas, its terms, its figure and the lesson that follows — and the page says
   that it is assembled rather than separately written. Padding it with a paraphrase of item 3
   would satisfy the count and tell a reader nothing.

   Nine figure kinds appear in the curriculum and all nine are drawn here as inline SVG, with no
   script and no external asset, so a lesson page renders from the file itself with the network
   off. The kinds, and what each is for:

     plot    axes and polylines from points the lesson states
     bars    horizontal magnitudes, with a zero line when any value is negative
     scale   graded bands along one axis, for a classification or a threshold series
     cols    compared columns of short points
     matrix  a grid, for when the point is the comparison
     chain   stages in sequence, wrapping to a second row when there are many
     loop    a cycle, drawn as one
     tree    a root and its branches
     stack   layers, each with what it is for

   A figure kind the curriculum does not use is not implemented, and a kind the renderer does not
   know is reported on the page rather than silently dropped; js/tests.js asserts that the set the
   curriculum uses and the set implemented here are the same set.

   Exposes AR.apgmaLessonView. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var S = AR.apgmaSrs;
  var G = AR.apgma;

  var esc = AR.esc || function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ---------------------------------------------------------------- small builders.
     Lesson prose carries HTML entities — &rsquo;, &mdash;, &deg; — because this is read in a
     browser and an apostrophe should look like one. Prose goes through p() unescaped; anything
     from the specification document or from a field that might hold a bracket goes through pe(). */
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
  function table(head, rows, note) {
    if (!rows || !rows.length) return '';
    return '<div class="table-wrap"><table class="table table-sm align-top"><thead><tr>' +
      head.map(function (c) { return '<th>' + c + '</th>'; }).join('') +
      '</tr></thead><tbody>' + rows.map(function (r) {
        return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>' +
      (note ? '<p class="small text-muted mb-0">' + note + '</p>' : '');
  }
  function box(kind, title, body) {
    return '<div class="' + kind + '">' + (title ? '<strong>' + title + '</strong> ' : '') + body + '</div>';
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
    var r = G && G.ref ? G.ref(id) : null;
    if (!r) return '<li>' + esc(id) + ' <span class="text-muted">(not in the catalogue)</span></li>';
    var bits = [r.a ? esc(r.a) : '<span class="text-muted">[no author in the catalogue record]</span>',
      r.y ? '(' + esc(r.y) + ').' : '(no year in the catalogue record).',
      esc(r.t) + '.'];
    if (r.j) {
      bits.push('<em>' + esc(r.j) + '</em>' + (r.v ? ', ' + esc(r.v) : '') +
        (r.p ? ', ' + esc(r.p) : '') + '.');
    }
    return '<li id="ref-' + esc(id) + '">' + bits.join(' ') +
      ' <span class="text-muted">' + esc(r.kind || 'record') + '. DOI <code>' + esc(r.doi) +
      '</code></span></li>';
  }

  /* ---------------------------------------------------------------- the sixteen items.
     Straight from AR.apgmaSrs.lessonStructure, which is FR-004 reproduced in the document's own
     order. `meta` marks the three that are rendered in the header strip rather than as a section. */
  var META_ITEMS = { 1: 1, 2: 1, 16: 1 };
  var ITEMS = (S && S.lessonStructure ? S.lessonStructure : []).map(function (t, i) {
    return {
      n: i + 1,
      id: 'i' + (i + 1 < 10 ? '0' : '') + (i + 1),
      title: String(t).replace(/\.$/, ''),
      meta: !!META_ITEMS[i + 1],
      clause: 'FR-004 of APGMA-SRS-001, item ' + (i + 1) + ' of sixteen'
    };
  });

  function missing(item, why) {
    return box('note', 'Nothing for this heading.',
      '<p class="mb-0">' + why + ' It is item ' + item.n + ' of the sixteen that FR-004 of ' +
      'APGMA-SRS-001 asks every lesson to carry, so it is named and left empty rather than ' +
      'padded.</p>');
  }

  /* ---------------------------------------------------------------- figure toolkit */
  var PAL = ['#0ea5e9', '#6366f1', '#8b5cf6', '#059669', '#d97706', '#dc2626', '#0891b2', '#7c3aed'];
  /* A figure sits on .panel, which is near white in the light theme and near black in the dark
     one, so a fixed ink colour is unreadable in one of the two. INK, MUTED and GRID are
     sentinels rather than paint: the emit helpers below turn them into the classes fi, fm and
     fg, which css/style.css fills from the --ar-* variables so they follow the theme. The hex
     values are kept only so that a figure rendered outside the stylesheet still shows
     something. The series palette is left fixed, because those hues read on both backgrounds. */
  var INK = '#1f2937';
  var MUTED = '#6b7280';
  var GRID = '#e5e7eb';
  var THEMED = { '#1f2937': 'fi', '#6b7280': 'fm', '#e5e7eb': 'fg' };
  /* Returns the attributes an element needs for one colour: a class when the colour is one of
     the three themed sentinels, and a literal fill or stroke otherwise. */
  function paint(colour, fallback) {
    var c = colour || fallback, cls = THEMED[c];
    if (cls) return { cls: ' class="' + cls + '"', fill: '', stroke: '' };
    return { cls: '', fill: ' fill="' + c + '"', stroke: ' stroke="' + c + '"' };
  }

  function svgWrap(viewBox, label, title, body, caption) {
    return '<figure class="panel mb-3"><svg class="apgma-svg" viewBox="' + viewBox + '" role="img" aria-label="' +
      esc(label) + '" style="max-width:100%;height:auto"><title>' + esc(title) + '</title>' + body +
      '</svg>' + (caption ? '<figcaption class="small text-muted mt-2">' + caption +
      '</figcaption>' : '') + '</figure>';
  }
  function defs() {
    return '<defs><marker id="apgma-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" ' +
      'markerHeight="6" orient="auto-start-reverse"><path' + paint(MUTED).cls +
      ' d="M 0 0 L 10 5 L 0 10 z"/></marker></defs>';
  }
  function tx(x, y, s, size, weight, colour, anchor) {
    var p = paint(colour, INK);
    return '<text' + p.cls + ' x="' + x + '" y="' + y + '" font-size="' + (size || 11) +
      '" font-weight="' + (weight || 400) + '"' + p.fill + ' text-anchor="' + (anchor || 'start') +
      '" font-family="system-ui,Segoe UI,sans-serif">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, colour, fillOp, rx) {
    var p = paint(colour, INK);
    return '<rect' + p.cls + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (rx === undefined ? 4 : rx) + '"' + p.fill + ' fill-opacity="' +
      (fillOp === undefined ? 0.1 : fillOp) + '"' + p.stroke + ' stroke-width="1"/>';
  }
  function line(x1, y1, x2, y2, colour, w, dash) {
    var p = paint(colour, MUTED);
    return '<line' + p.cls + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' +
      p.stroke + ' stroke-width="' + (w || 1) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function arrow(x1, y1, x2, y2, colour, w) {
    var p = paint(colour, MUTED);
    return '<line' + p.cls + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' +
      p.stroke + ' stroke-width="' + (w || 1.2) + '" marker-end="url(#apgma-ar)"/>';
  }
  /* Wraps to lines of at most n characters on word boundaries, so a label stays inside its box.
     It is the one piece of layout that cannot be done with CSS inside an SVG. */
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

  /* ---- plot: axes and polylines, computed from the points the lesson states.
     The x guard matters: one curriculum figure draws a vertical segment at a single x, and
     without the guard the scaling divides by zero and the whole figure disappears. ---- */
  function figPlot(f) {
    var W = 760, H = 330, L = 72, R = 24, T = 18, B = 64;
    var xs = [], ys = [];
    f.series.forEach(function (s) {
      s.pts.forEach(function (pt) { xs.push(pt[0]); ys.push(pt[1]); });
    });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    var y0 = Math.min(0, Math.min.apply(null, ys)), y1 = Math.max.apply(null, ys);
    if (x1 === x0) { x0 -= 1; x1 += 1; }
    if (y1 === y0) y1 = y0 + 1;
    function px(x) { return L + (x - x0) / (x1 - x0) * (W - L - R); }
    function py(y) { return H - B - (y - y0) / (y1 - y0) * (H - T - B); }
    var b = [defs()], i, gx, gy;
    for (i = 0; i <= 4; i += 1) {
      gy = y0 + (y1 - y0) * i / 4;
      b.push(line(L, py(gy), W - R, py(gy), GRID, 1));
      b.push(tx(L - 8, py(gy) + 4, fmt(gy), 10, 400, MUTED, 'end'));
    }
    for (i = 0; i <= 5; i += 1) {
      gx = x0 + (x1 - x0) * i / 5;
      b.push(tx(px(gx), H - B + 16, fmt(gx), 10, 400, MUTED, 'middle'));
    }
    b.push(line(L, T, L, H - B, MUTED, 1.2));
    b.push(line(L, H - B, W - R, H - B, MUTED, 1.2));
    f.series.forEach(function (s, si) {
      var colour = PAL[si % PAL.length], last = s.pts[s.pts.length - 1];
      if (s.pts.length === 1) {
        /* A single point has no line to draw, so it is drawn as a point and labelled. */
        b.push('<circle cx="' + px(s.pts[0][0]) + '" cy="' + py(s.pts[0][1]) + '" r="4" fill="' +
          colour + '"/>');
      } else {
        b.push('<polyline fill="none" stroke="' + colour + '" stroke-width="2" points="' +
          s.pts.map(function (pt) { return px(pt[0]) + ',' + py(pt[1]); }).join(' ') + '"/>');
        b.push('<circle cx="' + px(last[0]) + '" cy="' + py(last[1]) + '" r="3" fill="' +
          colour + '"/>');
      }
      b.push(rect(L + 6 + si * 220, T, 10, 10, colour, 1, 2));
      b.push(tx(L + 22 + si * 220, T + 9, s.name, 10, 500, INK));
    });
    b.push(tx((L + W - R) / 2, H - 8, f.xlabel, 11, 500, MUTED, 'middle'));
    b.push('<text' + paint(MUTED).cls + ' x="14" y="' + (T + (H - T - B) / 2) +
      '" font-size="11" font-weight="500" text-anchor="middle" transform="rotate(-90 14 ' +
      (T + (H - T - B) / 2) + ')" font-family="system-ui,Segoe UI,sans-serif">' +
      esc(f.ylabel) + '</text>');
    return { vb: '0 0 ' + W + ' ' + H, body: b.join('') };
  }

  /* ---- bars: horizontal magnitudes with the note beside each. A value of zero draws as a
     tick on the baseline rather than vanishing, and a negative value draws to the left of a
     zero line, because one curriculum figure plots a thermal expansion that is genuinely
     negative below the reference temperature and a bar drawn to the right would state the
     opposite of the data. ---- */
  function figBars(f) {
    var W = 760, labelW = 226, barW = 290, noteX = labelW + barW + 34;
    var b = [defs()], y = 24;
    var vals = f.rows.map(function (r) { return r[1]; });
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    var signed = lo < 0;
    var span = Math.max(Math.abs(lo), Math.abs(hi)) || 1;
    /* With negatives present the axis runs from -span to +span about a centred zero, so the
       two sides are on one scale and a reader can compare them. */
    var zeroX = signed ? labelW + barW / 2 : labelW;
    var unitW = signed ? (barW / 2) / span : barW / span;
    b.push(tx(10, 14, f.unit, 10.5, 600, MUTED));
    f.rows.forEach(function (r, i) {
      var colour = PAL[i % PAL.length];
      var nameLines = wrap(r[0], Math.floor(labelW / 5.6));
      var noteLines = wrap(r[2] || '', 50);
      var h = Math.max(nameLines.length, noteLines.length) * 13 + 10;
      var w = Math.abs(r[1]) * unitW;
      nameLines.forEach(function (t, li) { b.push(tx(10, y + 12 + li * 13, t, 10.5, 500, INK)); });
      if (r[1] === 0) {
        b.push(line(zeroX, y + 1, zeroX, y + 17, colour, 2.5));
      } else if (r[1] < 0) {
        b.push(rect(zeroX - w, y + 2, Math.max(2, w), 14, colour, 0.75, 3));
        b.push(tx(zeroX - w - 6, y + 13, fmt(r[1]), 10, 700, colour, 'end'));
      } else {
        b.push(rect(zeroX, y + 2, Math.max(2, w), 14, colour, 0.75, 3));
        b.push(tx(zeroX + w + 6, y + 13, fmt(r[1]), 10, 700, colour));
      }
      noteLines.forEach(function (t, li) { b.push(tx(noteX, y + 12 + li * 13, t, 10, 400, MUTED)); });
      y += h;
    });
    if (signed) {
      b.push(line(zeroX, 18, zeroX, y, MUTED, 1, '3 3'));
      b.push(tx(zeroX, y + 13, '0', 10, 600, MUTED, 'middle'));
      y += 16;
    }
    return { vb: '0 0 ' + W + ' ' + (y + 8), body: b.join('') };
  }

  /* ---- scale: graded bands along one axis, for a classification or a threshold series. The
     band widths are proportional to the values, so a reader sees that the severe categories are
     narrow and the mild ones wide, which is the point of most classification scales.

     The band itself carries only the number. Band labels in this curriculum run to seventy
     characters — "Severe: extensive marking, stunting or distortion, incomplete recovery" is one
     of them — and no band is wide enough for that, so every label goes to a keyed legend below
     the scale instead of being crushed into its band. Where a label is just the number written
     out, the legend drops it and keeps the note, because printing a figure twice tells a reader
     nothing. A band of value zero is drawn at the minimum width and keeps its key, since a zero
     band is usually a boundary and deleting it would change the scale. ---- */
  function figScale(f) {
    var W = 760, b = [defs()], x = 10, y = 34, h = 34;
    var vals = f.bands.map(function (r) { return Math.abs(r[1]); });
    var total = vals.reduce(function (a, v) { return a + v; }, 0) || 1;
    var n = f.bands.length, minW = 46;
    var free = (W - 20) - n * minW;
    b.push(tx(10, 20, f.unit, 10.5, 600, MUTED));
    f.bands.forEach(function (band, i) {
      var colour = PAL[i % PAL.length];
      var w = minW + (free > 0 ? vals[i] / total * free : 0);
      b.push(rect(x, y, w - 2, h, colour, 0.18, 4));
      b.push(tx(x + w / 2 - 1, y + 15, fmt(band[1]), 10.5, 700, INK, 'middle'));
      b.push(tx(x + w / 2 - 1, y + 28, String(i + 1), 9, 700, colour, 'middle'));
      x += w;
    });
    var noteY = y + h + 20;
    f.bands.forEach(function (band, i) {
      var colour = PAL[i % PAL.length];
      var label = String(band[0]);
      /* A label that is only the value restated adds nothing beside the band that already
         shows it, so the legend keeps the note alone. The comparison is numeric, not textual:
         a label of "0.5" and a formatted value of "0.500" are the same number, and comparing
         the strings would keep one and drop the other on the same scale. */
      var asNum = Number(label.replace(/[\s, ]/g, ''));
      var bare = label.length > 0 && isFinite(asNum) && asNum === band[1];
      var text = bare ? (band[2] || '') : label + (band[2] ? ' — ' + band[2] : '');
      if (!text) text = fmt(band[1]) + ' ' + (f.unit || '');
      var lines = wrap(text, 104);
      b.push('<circle cx="16" cy="' + (noteY - 4) + '" r="7" fill="' + colour +
        '" fill-opacity="0.9"/>');
      b.push(tx(16, noteY - 1, String(i + 1), 9, 700, '#fff', 'middle'));
      lines.forEach(function (t, li) { b.push(tx(30, noteY + li * 13, t, 10, 400, INK)); });
      noteY += lines.length * 13 + 6;
    });
    return { vb: '0 0 ' + W + ' ' + (noteY + 2), body: b.join('') };
  }

  /* ---- cols: compared columns of short points ---- */
  function figCols(f) {
    var W = 760, n = f.groups.length, gw = (W - 20 - (n - 1) * 12) / n;
    var b = [defs()], maxY = 0;
    f.groups.forEach(function (g, gi) {
      var x = 10 + gi * (gw + 12), colour = PAL[gi % PAL.length], y;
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

  /* ---- matrix: a grid, which is the right shape when the point is the comparison ---- */
  function figMatrix(f) {
    var W = 760, labelW = 196, n = f.cols.length;
    var cw = (W - 20 - labelW) / n;
    var b = [defs()], y = 10;
    var headLines = f.cols.map(function (c) { return wrap(c, Math.floor(cw / 5.6)); });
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
      var deep = rowLines.length ? Math.max.apply(null, rowLines.map(function (l) {
        return l.length;
      })) : 1;
      var h = 8 + Math.max(nameLines.length, deep) * 13 + 6;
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

  /* ---- chain: stages left to right, wrapping into a second row when there are many. Forty-two
     of this curriculum's forty-three chains wrap, so the wrap connector matters: drawn as a
     straight line from the end of one row to the start of the next it cuts diagonally across
     every box in between. It is routed instead — down out of the last box, back along the
     channel between the rows, then up into the first box of the next row. ---- */
  function figChain(f) {
    var W = 760, perRow = f.nodes.length > 5 ? Math.ceil(f.nodes.length / 2) : f.nodes.length;
    var gap = 16, bw = (W - 20 - (perRow - 1) * gap) / perRow;
    var rows = Math.ceil(f.nodes.length / perRow);
    var b = [defs()], heights = [];
    f.nodes.forEach(function (node) {
      heights.push(16 + wrap(node, Math.floor(bw / 5.6)).length * 13);
    });
    var rowH = Math.max.apply(null, heights) + 10, rowGap = 40;
    f.nodes.forEach(function (node, i) {
      var r = Math.floor(i / perRow), c = i % perRow;
      var x = 10 + c * (bw + gap), y = 10 + r * (rowH + rowGap);
      var colour = PAL[i % PAL.length];
      b.push(rect(x, y, bw, rowH, colour, 0.12, 6));
      wrap(node, Math.floor(bw / 5.6)).forEach(function (t, li) {
        b.push(tx(x + bw / 2, y + 17 + li * 13, t, 10.5, 600, INK, 'middle'));
      });
      if (i === f.nodes.length - 1) return;
      if (c === perRow - 1) {
        /* Routed through the channel between the rows rather than straight across them. */
        var mid = y + rowH + rowGap / 2;
        b.push(line(x + bw / 2, y + rowH + 2, x + bw / 2, mid, MUTED, 1.2));
        b.push(line(x + bw / 2, mid, 10 + bw / 2, mid, MUTED, 1.2));
        b.push(arrow(10 + bw / 2, mid, 10 + bw / 2, y + rowH + rowGap - 2, MUTED, 1.2));
      } else {
        b.push(arrow(x + bw + 2, y + rowH / 2, x + bw + gap - 2, y + rowH / 2, MUTED, 1.2));
      }
    });
    return { vb: '0 0 ' + W + ' ' + (10 + rows * rowH + (rows - 1) * rowGap + 10),
      body: b.join('') };
  }

  /* ---- loop: a cycle, drawn as one ---- */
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
      b.push(arrow(pt.x + dx / len * 58, pt.y + dy / len * 26,
        nx.x - dx / len * 58, nx.y - dy / len * 26, PAL[i % PAL.length], 1.4));
    });
    pts.forEach(function (pt, i) {
      var colour = PAL[i % PAL.length];
      var lines = wrap(pt.name, 16);
      var w = 124, h = 16 + lines.length * 14;
      b.push(rect(pt.x - w / 2, pt.y - h / 2, w, h, colour, 0.14, 6));
      lines.forEach(function (t, li) {
        b.push(tx(pt.x, pt.y - h / 2 + 16 + li * 14, t, 10.5, 600, INK, 'middle'));
      });
    });
    return { vb: '0 0 ' + W + ' ' + H, body: b.join('') };
  }

  /* ---- tree: one root and its branches, each branch a short list ---- */
  function figTree(f) {
    var W = 760, n = f.children.length, bw = (W - 20 - (n - 1) * 12) / n;
    var b = [defs()], rootH = 20 + wrap(f.root, 90).length * 14, maxY = 0;
    b.push(rect(10, 6, W - 20, rootH, PAL[0], 0.12, 6));
    b.push(textLines(W / 2, 24, f.root, 90, 12, 14, INK, 700, 'middle'));
    f.children.forEach(function (c, ci) {
      var x = 10 + ci * (bw + 12), colour = PAL[(ci + 1) % PAL.length];
      var top = rootH + 28, y;
      var items = c[1] || [];
      var lines = items.map(function (it) { return wrap(it, Math.floor(bw / 5.9)); });
      var titleLines = wrap(c[0], Math.floor(bw / 5.7));
      var hgt = 12 + titleLines.length * 13 +
        lines.reduce(function (a, l) { return a + l.length * 12 + 6; }, 0) + 8;
      maxY = Math.max(maxY, top + hgt);
      b.push(arrow(x + bw / 2, rootH + 8, x + bw / 2, top - 2, MUTED, 1.2));
      b.push(rect(x, top, bw, hgt, colour, 0.08, 6));
      titleLines.forEach(function (t, li) {
        b.push(tx(x + 10, top + 16 + li * 13, t, 10.5, 700, colour));
      });
      y = top + 16 + titleLines.length * 13 + 4;
      lines.forEach(function (l) {
        b.push('<circle cx="' + (x + 13) + '" cy="' + (y - 4) + '" r="2" fill="' + colour + '"/>');
        l.forEach(function (t, li) { b.push(tx(x + 20, y + li * 12, t, 9.8, 400, INK)); });
        y += l.length * 12 + 6;
      });
    });
    return { vb: '0 0 ' + W + ' ' + (maxY + 10), body: b.join('') };
  }

  /* ---- stack: layers, each with what it is for ---- */
  function figStack(f) {
    var W = 760, b = [defs()], y = 8;
    f.rows.forEach(function (r, i) {
      var colour = PAL[i % PAL.length];
      var nameLines = wrap(r[0], 26);
      var bodyLines = wrap(r[1], 76);
      var h = Math.max(nameLines.length, bodyLines.length) * 13 + 12;
      b.push(rect(10, y, W - 20, h, colour, 0.1, 5));
      nameLines.forEach(function (t, li) { b.push(tx(20, y + 17 + li * 13, t, 11, 700, colour)); });
      bodyLines.forEach(function (t, li) { b.push(tx(196, y + 17 + li * 13, t, 10.5, 400, INK)); });
      y += h + 5;
    });
    return { vb: '0 0 ' + W + ' ' + (y + 4), body: b.join('') };
  }

  var KINDS = {
    plot: figPlot, bars: figBars, scale: figScale, cols: figCols, matrix: figMatrix,
    chain: figChain, loop: figLoop, tree: figTree, stack: figStack
  };

  /* The kinds this renderer implements, so the test suite can compare the set against the set
     the curriculum actually uses rather than taking the match on trust. */
  function kinds() { return Object.keys(KINDS).sort(); }

  function diagram(f) {
    if (!f || !f.k) return '';
    var fn = KINDS[f.k];
    if (!fn) {
      return box('warn', 'Figure kind not implemented.',
        '<p class="mb-0">This lesson asks for a figure of kind <code>' + esc(f.k) + '</code>, ' +
        'which this renderer does not draw. It is reported here rather than dropped silently, ' +
        'because a missing figure that says nothing is indistinguishable from a lesson that ' +
        'never had one.</p>');
    }
    var out;
    try {
      out = fn(f);
    } catch (e) {
      return box('warn', 'Figure could not be drawn.',
        '<p class="mb-0">The <code>' + esc(f.k) + '</code> figure for this lesson raised ' +
        esc(String(e && e.message ? e.message : e)) + ' while being drawn. The error is shown ' +
        'rather than swallowed.</p>');
    }
    return svgWrap(out.vb, f.title || 'Figure', f.title || 'Figure', out.body, f.caption || '');
  }

  /* ---------------------------------------------------------------- knowledge checks.
     The answer is in a details element so a reader can try the question first, which is the
     only arrangement in which a knowledge check checks anything. */
  function checks(qs, base) {
    if (!qs || !qs.length) return '';
    return '<div class="qa-list">' + qs.map(function (q, i) {
      return '<details class="qa" id="' + base + '-q' + (i + 1) + '">' +
        '<summary><span class="qa-n">' + (i + 1) + '</span> ' + q.q + '</summary>' +
        '<div class="qa-body">' + p(q.a) +
        (q.why ? '<p class="small text-muted mb-0"><strong>Why it matters.</strong> ' + q.why +
          '</p>' : '') + '</div></details>';
    }).join('') + '</div>';
  }

  /* ---------------------------------------------------------------- the thirteen body items */

  function description(l) { return p(l.summary); }

  function objectives(l) {
    if (!l.objectives || !l.objectives.length) return '';
    return ul(l.objectives, true);
  }

  function prerequisites(l, item) {
    if (l.pre && l.pre.length) {
      return ul(l.pre, true) + (l.prev && l.prev.school === l.school ?
        '<p class="small text-muted mb-0">The lesson immediately before this one in ' +
        esc(l.schoolTitle) + ' is <a href="cropinputs-lesson.html?s=' + esc(l.school) +
        '&amp;l=' + esc(l.prev.slug) + '">' + esc(l.prev.title) + '</a>.</p>' : '');
    }
    return missing(item, 'This lesson opens its chapter and assumes only what the school itself ' +
      'has established so far.');
  }

  function explanation(l) {
    if (!l.explain || !l.explain.length) return '';
    return l.explain.map(p).join('');
  }

  function terminology(l, item) {
    if (!l.terms || !l.terms.length) {
      return missing(item, 'This lesson introduces no term that is not already defined in the ' +
        'school glossary.');
    }
    return table(['Term', 'What it means here'], l.terms.map(function (t) {
      return ['<strong>' + t[0] + '</strong>', t[1]];
    }), 'Every term on this page is also in the <a href="cropinputs-glossary.html">academy glossary</a>, ' +
      'which collects them from all 320 lessons.');
  }

  function examples(l, item) {
    if (!l.examples || !l.examples.length) {
      return missing(item, 'The worked arithmetic for this lesson is in its formulas rather than ' +
        'in a separate example.');
    }
    return l.examples.map(function (ex) {
      return '<div class="example"><h4 class="h6">' + ex.title + '</h4>' +
        ol(ex.lines, true) + '</div>';
    }).join('');
  }

  function illustrations(l, item) {
    if (!l.fig) {
      return missing(item, 'This lesson has no figure; its content is carried by its tables.');
    }
    return diagram(l.fig);
  }

  function tables(l, item) {
    if (!l.tables || !l.tables.length) {
      return missing(item, 'This lesson has no table; its comparisons are carried by its figure.');
    }
    return l.tables.map(function (t) {
      return '<div class="mb-3"><h4 class="h6">' + t.title + '</h4>' +
        table(t.head, t.rows.map(function (r) {
          return r.map(function (c) { return c; });
        }), t.note) + '</div>';
    }).join('');
  }

  function formulas(l, item) {
    var out = '';
    if (l.formulas && l.formulas.length) {
      out += l.formulas.map(function (f) {
        return '<div class="formula"><div class="formula-name">' + f.name + '</div>' +
          '<div class="formula-expr"><code>' + f.expr + '</code></div>' +
          (f.where && f.where.length ? '<ul class="tight small">' + f.where.map(function (w) {
            return '<li>' + w + '</li>';
          }).join('') + '</ul>' : '') +
          (f.note ? '<p class="small text-muted mb-0">' + f.note + '</p>' : '') + '</div>';
      }).join('');
    }
    if (l.calcs && l.calcs.length) {
      out += '<p class="small text-muted mb-1">The calculators that carry out this arithmetic, ' +
        'with their reference cases checked by the <a href="tests.html">test suite</a> on every ' +
        'run:</p>' + chips(l.calcs.map(calcChip));
    }
    if (!out) {
      return missing(item, 'This lesson states no formula; the quantitative work for its topic is ' +
        'in the lessons it points at.');
    }
    return out;
  }

  function exercises(l, item) {
    if (!l.exercises || !l.exercises.length) {
      return missing(item, 'This lesson sets no exercise of its own; its practice is the school ' +
        'project.');
    }
    return ol(l.exercises, true);
  }

  function references(l, item) {
    if (l.refs && l.refs.length) {
      return '<ol class="refs">' + l.refs.map(refItem).join('') + '</ol>' +
        '<p class="small text-muted mb-0">Each record above was harvested by DOI and is listed ' +
        'with the fields the catalogue holds; where a field is blank the record itself is blank, ' +
        'and the page says so rather than filling it in.</p>';
    }
    if (l.refsNote) {
      return box('note', 'No reference for this lesson.', '<p class="mb-0">' + l.refsNote + '</p>');
    }
    return missing(item, 'No source in the harvested catalogue covers this topic.');
  }

  /* Item 15. FR-004 asks for a description and a summary; the curriculum carries one summary
     sentence, which serves as the description at item 3. So this is assembled from the lesson's
     own parts, and says so, rather than paraphrasing item 3 to fill a heading. */
  function summary(l) {
    var bits = [];
    if (l.formulas && l.formulas.length) {
      bits.push('<li><strong>What it gives you to compute.</strong> ' +
        l.formulas.map(function (f) { return esc(f.name); }).join('; ') + '.</li>');
    }
    if (l.terms && l.terms.length) {
      bits.push('<li><strong>Terms introduced.</strong> ' +
        l.terms.map(function (t) { return esc(t[0]); }).join(', ') + '.</li>');
    }
    if (l.fig && l.fig.title) {
      bits.push('<li><strong>What the figure shows.</strong> ' + l.fig.title + '.</li>');
    }
    if (l.quiz && l.quiz.length) {
      bits.push('<li><strong>Check yourself.</strong> ' + l.quiz.length +
        ' knowledge checks, at item 13 above.</li>');
    }
    bits.push('<li><strong>Where this sits.</strong> Lesson ' + l.topicNo + ' of 20 in ' +
      esc(l.schoolTitle) + ', chapter ' + l.chapterNo + ', ' + esc(l.chapter) + '; lesson ' +
      l.no + ' of 320 in the academy.</li>');
    if (l.next) {
      bits.push('<li><strong>Next.</strong> <a href="cropinputs-lesson.html?s=' +
        esc(l.next.school) + '&amp;l=' + esc(l.next.slug) + '">' + esc(l.next.title) +
        '</a>' + (l.next.school !== l.school ? ', which begins ' + esc(l.next.schoolTitle) : '') +
        '.</li>');
    } else {
      bits.push('<li><strong>Next.</strong> Nothing. This is the last lesson of the academy.</li>');
    }
    return '<ul class="tight">' + bits.join('') + '</ul>' +
      '<p class="small text-muted mb-0">FR-004 asks for both a description (item 3) and a ' +
      'summary (item 15). The curriculum carries one summary sentence per lesson, which is used ' +
      'as the description, so this recap is assembled from the lesson&rsquo;s own formulas, ' +
      'terms, figure and position rather than written as a second paraphrase of the first.</p>';
  }

  var BODY = {
    3: description, 4: objectives, 5: prerequisites, 6: explanation, 7: terminology,
    8: examples, 9: illustrations, 10: tables, 11: formulas, 12: exercises, 13: null,
    14: references, 15: summary
  };

  /* ---------------------------------------------------------------- the page */

  function header(l) {
    var mins = l.minutes || 0;
    return '<div class="lesson-head">' +
      '<div class="lesson-head-meta">' +
      '<span class="badge-soft"><i class="bi ' + esc(l.schoolIcon || 'bi-mortarboard') +
      '"></i> ' + esc(l.schoolCode) + ' &middot; ' + esc(l.schoolTitle) + '</span>' +
      '<span class="badge-soft">Chapter ' + l.chapterNo + ' &middot; ' + esc(l.chapter) + '</span>' +
      '<span class="badge-soft">Clause ' + esc(l.clause) + '</span>' +
      '</div>' +
      '<h1 class="h3 mt-2">' + l.title + '</h1>' +
      '<p class="lesson-topic">Answers to the clause ' + esc(l.clause) + ' topic line ' +
      '&ldquo;' + esc(l.topic) + '&rdquo;, which is line ' + l.topicNo + ' of the twenty in this ' +
      'school.</p>' +
      '<dl class="lesson-ids">' +
      '<div><dt>Item 1, lesson title</dt><dd>' + l.title + '</dd></div>' +
      '<div><dt>Item 2, lesson identifier</dt><dd><code>APGMA-' + esc(l.schoolCode) + '-C' +
      l.chapterNo + '-L' + l.topicNo + '</code> &middot; lesson ' + l.no + ' of 320</dd></div>' +
      '<div><dt>Item 16, estimated duration</dt><dd>' + mins + ' minutes</dd></div>' +
      '</dl>' +
      '<p class="small text-muted mb-0">Items 1, 2 and 16 of the sixteen FR-004 asks for are ' +
      'metadata rather than prose, so they are here in the header where they can be seen at ' +
      'once. The thirteen that follow are the lesson.</p>' +
      '</div>';
  }

  function render(l) {
    if (!l) return '<div class="warn"><strong>No such lesson.</strong></div>';
    var out = [header(l)];
    ITEMS.forEach(function (item) {
      if (item.meta) return;
      var body;
      if (item.n === 13) {
        body = checks(l.quiz, 'l' + l.no);
        if (!body) body = missing(item, 'This lesson carries no knowledge check.');
      } else {
        var fn = BODY[item.n];
        body = fn ? fn(l, item) : '';
        if (!body) body = missing(item, 'The curriculum carries nothing for this item.');
      }
      out.push('<section class="lesson-section" id="' + item.id + '">' +
        '<h2 class="h5"><span class="sec-n">' + item.n + '</span> ' + esc(item.title) + '</h2>' +
        '<p class="sec-clause">' + esc(item.clause) + '</p>' +
        body + '</section>');
    });
    out.push('<nav class="lesson-nav">' +
      (l.prev ? '<a class="btn btn-outline-secondary btn-sm" href="cropinputs-lesson.html?s=' +
        esc(l.prev.school) + '&amp;l=' + esc(l.prev.slug) +
        '"><i class="bi bi-arrow-left"></i> ' + esc(l.prev.title) + '</a>' : '<span></span>') +
      (l.next ? '<a class="btn btn-outline-secondary btn-sm" href="cropinputs-lesson.html?s=' +
        esc(l.next.school) + '&amp;l=' + esc(l.next.slug) + '">' + esc(l.next.title) +
        ' <i class="bi bi-arrow-right"></i></a>' : '<span></span>') +
      '</nav>');
    return out.join('');
  }

  /* A contents strip for the thirteen body items, so a long lesson can be navigated. The numbers
     are written out rather than left to the list, because an automatic list would number them 1
     to 13 while the sections themselves are labelled with their FR-004 item numbers, 3 to 15, and
     a reader clicking "1" would land on a heading marked "3". */
  function contents() {
    return '<ul class="lesson-toc">' + ITEMS.filter(function (i) { return !i.meta; })
      .map(function (i) {
        return '<li><a href="#' + i.id + '"><span class="toc-n">' + i.n + '</span> ' +
          esc(i.title) + '</a></li>';
      }).join('') + '</ul>';
  }

  AR.apgmaLessonView = {
    render: render,
    contents: contents,
    items: ITEMS,
    kinds: kinds,
    diagram: diagram,
    checks: checks
  };
}());
