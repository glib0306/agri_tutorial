/* AgroRobot Academy — ARSTNR lesson renderer.

   Renders one lesson of the autonomous rice transplanting robot curriculum against the
   twenty-three item lesson standard of clause 5.1 of ARSTNR-SRS-001. Four of the twenty-three
   are metadata rather than prose, items 1, 2, 6 and 23, and they sit in the header and footer
   where a reader can see them at once.

   Every heading is printed whether or not the lesson has anything for it. An item with nothing
   behind it says so and names its clause number, because a standard that is quietly skipped is
   not a standard, and a reader comparing two lessons should be able to see which one is thinner.

   The nine figure kinds, the SVG helpers, the table and list builders and the knowledge-check
   logic are shared with the APGMA renderer, which draws the same kinds against a different
   standard. Keeping one visual language across the academies is deliberate: a plot means the
   same thing on every page of this site.

   Exposes AR.arstnrLessonView. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.arstnr || {};
  var S = AR.arstnrSrs;
  var G = AR.arstnr;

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
     Straight from AR.arstnrSrs.lessonStandard, which is clause 5.1 reproduced in its own
     order. `meta` marks the three that are rendered in the header strip rather than as a section. */
  var META_ITEMS = { 1: 1, 2: 1, 6: 1 };
  var ITEMS = (S && S.lessonStandard ? S.lessonStandard : []).map(function (t, i) {
    return {
      n: i + 1,
      id: 'i' + (i + 1 < 10 ? '0' : '') + (i + 1),
      title: String(t).replace(/\.$/, ''),
      meta: !!META_ITEMS[i + 1],
      clause: 'clause 5.1 of ARSTNR-SRS-001, item ' + (i + 1) + ' of twenty-three'
    };
  });

  function missing(item, why) {
    return box('note', 'Nothing for this heading.',
      '<p class="mb-0">' + why + ' It is item ' + item.n + ' of the twenty-three that clause 5.1 ' +
      'of ARSTNR-SRS-001 asks every lesson to carry, so it is named and left empty rather than ' +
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
    return '<figure class="panel mb-3"><svg class="arstnr-svg" viewBox="' + viewBox + '" role="img" aria-label="' +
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

  /* ---------------------------------------------------------------- the twenty-three items

     Each function below answers one line of clause 5.1 and returns '' when the lesson carries
     nothing for it, so render() can print the heading and say plainly that it is empty. */

  function itemIntro(l) { return l.intro ? pe(l.intro) : ''; }

  function itemObjectives(l) {
    if (!l.objectives || !l.objectives.length) return '';
    return '<p>By the end of this lesson a reader should be able to:</p>' +
      ul(l.objectives.map(String));
  }

  function itemPre(l) {
    if (!l.pre || !l.pre.length) return '';
    return '<p>Read these first. Each one carries a figure or a result this lesson uses.</p>' +
      ul(l.pre.map(String));
  }

  function itemTools(l) {
    if (!l.tools || !l.tools.length) return '';
    return ul(l.tools.map(String));
  }

  function itemParts(l) {
    if (!l.parts || !l.parts.length) return '';
    return ul(l.parts.map(String));
  }

  /* Item 9 is the lesson. Each entry is a heading and a paragraph, and the heading is the claim
     while the paragraph is the evidence for it, which is why they are rendered as a definition
     list rather than as prose: a reader scanning only the headings gets the argument. */
  function itemExplain(l) {
    if (!l.explain || !l.explain.length) return '';
    if (typeof l.explain[0] === 'string') { return l.explain.map(pe).join(''); }
    return '<dl class="lesson-explain">' + l.explain.map(function (e) {
      return '<dt>' + esc(e[0]) + '</dt><dd>' + esc(e[1]) + '</dd>';
    }).join('') + '</dl>';
  }

  function itemFig(l) {
    if (!l.fig) return '';
    var d = diagram(l.fig);
    return d || box('note', 'Figure kind not recognised.',
      '<p class="mb-0">The lesson carries a figure of kind <code>' + esc(String(l.fig.k)) +
      '</code>, which this renderer does not draw. It is named rather than dropped.</p>');
  }

  function itemFormulas(l) {
    if (!l.formulas || !l.formulas.length) return '';
    return l.formulas.map(function (f) {
      return '<div class="formula-card">' +
        '<div class="formula-name">' + esc(f.name) + '</div>' +
        '<div class="formula-expr"><code>' + esc(f.expr) + '</code></div>' +
        (f.note ? '<div class="formula-note">' + esc(f.note) + '</div>' : '') +
        '</div>';
    }).join('');
  }

  function itemSteps(l) {
    if (!l.steps || !l.steps.length) return '';
    return ol(l.steps.map(String));
  }

  function itemCode(l) {
    if (!l.code || !l.code.lines || !l.code.lines.length) return '';
    var c = l.code;
    return '<figure class="code-block">' +
      '<figcaption><code>' + esc(c.file || 'source') + '</code>' +
      (c.lang ? ' <span class="code-lang">' + esc(c.lang) + '</span>' : '') +
      ' <span class="code-count">' + c.lines.length + ' lines</span></figcaption>' +
      '<pre><code>' + c.lines.map(esc).join('\n') + '</code></pre>' +
      '</figure>';
  }

  /* Item 14 asks for an explanation of the code. Most lessons carry it as a note on the code
     block; the rest explain it in item 9, and saying which is more useful than repeating it. */
  function itemCodeNote(l) {
    if (!l.code || !l.code.lines || !l.code.lines.length) return '';
    if (l.code.note) return pe(l.code.note);
    var n = l.code.lines.length;
    return p('The ' + n + ' lines above are explained in item 9 rather than here: the headings ' +
      'in that list follow the order of the file. The first line of the source is a docstring ' +
      'stating what the artefact computes and, where it matters, what it did not measure.');
  }

  function itemExperiment(l) {
    if (!l.experiment) return '';
    if (typeof l.experiment === 'string') { return pe(l.experiment); }
    return l.experiment.length ? ol(l.experiment.map(String)) : '';
  }

  function itemExpect(l) {
    if (!l.expect || !l.expect.length) return '';
    return ul(l.expect.map(String));
  }

  /* Item 17 takes `trouble` where a lesson has it and `pitfalls` otherwise. The two are not the
     same thing and the heading says which is being shown: trouble is what goes wrong with the
     apparatus, pitfalls are what goes wrong with the reasoning. */
  function itemTrouble(l) {
    if (l.trouble && l.trouble.length) {
      if (l.trouble[0].length >= 3) {
        return table(['Symptom', 'Likely cause', 'What to do'], l.trouble.map(function (t) {
          return [esc(t[0]), esc(t[1]), esc(t[2])];
        }));
      }
      return table(['Symptom', 'What to check'], l.trouble.map(function (t) {
        return [esc(t[0]), esc(t[1] || '')];
      }));
    }
    if (l.pitfalls && l.pitfalls.length) {
      return '<p>This lesson has no apparatus to troubleshoot. What it has instead is a list of ' +
        'ways the reasoning goes wrong, which is the same item answered for a lesson that ' +
        'calculates rather than builds.</p>' +
        table(['The mistake', 'What is actually true'], l.pitfalls.map(function (t) {
          return [esc(t[0]), esc(t[1])];
        }));
    }
    return '';
  }

  function itemSafety(l) {
    if (!l.safety || !l.safety.length) return '';
    return box('warn', 'Safety instructions', ul(l.safety.map(String)));
  }

  function itemExercises(l) {
    if (!l.exercises || !l.exercises.length) return '';
    return ol(l.exercises.map(function (e) {
      return Array.isArray(e) ? String(e[0]) : String(e);
    }));
  }

  function itemSummary(l) { return l.summary ? pe(l.summary) : ''; }

  function itemRefs(l) {
    if (!l.refs || !l.refs.length) return '';
    if (typeof l.refs[0] === 'string') { return ul(l.refs); }
    return table(['Source', 'What it carries'], l.refs.map(function (rf) {
      return [esc(rf[0]), esc(rf[1] || '')];
    }), 'Every entry is an artefact or a record inside this academy. Where a figure came from ' +
      'outside it, the lesson says so beside the figure and names the class of source.');
  }

  function itemDone(l) {
    if (!l.done || !l.done.length) return '';
    return '<p>A reader has finished this lesson when each of these is true. They are written ' +
      'in the first person because they are things to have done, not things to have read.</p>' +
      ul(l.done.map(String));
  }

  /* Outside the twenty-three. A lesson that states what it did not establish should not have
     that paragraph buried inside the one that states what it did. */
  function itemLimits(l) {
    if (!l.limits || !l.limits.length) return '';
    return '<section class="lesson-section" id="limits">' +
      '<h2 class="h5"><span class="sec-n">&mdash;</span> What this lesson does not establish</h2>' +
      '<p class="sec-clause">Outside the twenty-three items of clause 5.1, and printed anyway</p>' +
      box('note', 'Limits of this lesson', ul(l.limits.map(String))) +
      '</section>';
  }

  function itemCalcs(l) {
    if (!l.calcs || !l.calcs.length) return '';
    return '<section class="lesson-section" id="calcs">' +
      '<h2 class="h5"><span class="sec-n">&mdash;</span> Calculators for this lesson</h2>' +
      '<p class="sec-clause">Outside the twenty-three items, and linked so a figure can be ' +
      'recomputed rather than trusted</p>' +
      chips(l.calcs.map(calcChip)) +
      '</section>';
  }

  var BODY = {
    3: itemIntro, 4: itemObjectives, 5: itemPre, 7: itemTools, 8: itemParts,
    9: itemExplain, 10: itemFig, 11: itemFormulas, 12: itemSteps, 13: itemCode,
    14: itemCodeNote, 15: itemExperiment, 16: itemExpect, 17: itemTrouble,
    18: itemSafety, 19: itemExercises, 20: null, 21: itemSummary, 22: itemRefs,
    23: itemDone
  };

  var WHY_EMPTY = {
    7: 'This lesson needs no tool beyond the one the reader is reading it on.',
    8: 'This lesson builds nothing, so it needs no components.',
    11: 'This lesson carries no formula: its argument is in counts and comparisons rather ' +
      'than in algebra.',
    12: 'This lesson is not a procedure. What it has instead is an argument, in item 9.',
    13: 'This lesson carries no source code.',
    14: 'There is no code in this lesson to explain.',
    15: 'This lesson runs no experiment. Nothing in this academy has been built, and a lesson ' +
      'that calculates says so rather than describing an experiment nobody performed.',
    16: 'With no experiment there is no expected result. The figures this lesson does produce ' +
      'are in items 9 and 10, each with the artefact that computed it.',
    17: 'This lesson carries neither a troubleshooting table nor a list of pitfalls.',
    18: 'This lesson involves no apparatus, no power and no moving part, so it carries no ' +
      'safety instruction. A lesson that did would carry one here.'
  };

  /* ---------------------------------------------------------------- the page */

  function header(l) {
    var mins = l.minutes || 0;
    return '<div class="lesson-head">' +
      '<div class="lesson-head-meta">' +
      '<span class="badge-soft"><i class="bi ' + esc(l.levelIcon || 'bi-mortarboard') +
      '"></i> ' + esc(l.levelCode) + ' &middot; ' + esc(l.levelName) + '</span>' +
      '<span class="badge-soft">Chapter ' + l.chapterNo + ' &middot; ' + esc(l.chapter) +
      '</span>' +
      '<span class="badge-soft">Clause ' + esc(l.clause) + '</span>' +
      '</div>' +
      '<h1 class="h3 mt-2">' + esc(l.title) + '</h1>' +
      '<p class="lesson-topic">Answers to the clause ' + esc(l.clause) + ' topic line ' +
      '&ldquo;' + esc(l.topic) + '&rdquo;, topic ' + l.topicNo + ' of level ' + l.levelNo +
      '.</p>' +
      '<dl class="lesson-ids">' +
      '<div><dt>Item 1, lesson title</dt><dd>' + esc(l.title) + '</dd></div>' +
      '<div><dt>Item 2, lesson identification</dt><dd><code>' + esc(l.id) +
      '</code> &middot; lesson ' + l.no + ' of ' + G.lessonCount() + '</dd></div>' +
      '<div><dt>Item 6, estimated learning time</dt><dd>' + mins + ' minutes</dd></div>' +
      '</dl>' +
      '<p class="small text-muted mb-0">Items 1, 2 and 6 of the twenty-three clause 5.1 asks ' +
      'for are metadata rather than prose, so they sit here where they can be seen at once. ' +
      'The twenty that follow are the lesson.</p>' +
      '</div>';
  }

  function render(l) {
    if (!l) return '<div class="warn"><strong>No such lesson.</strong></div>';
    var out = [header(l)];
    ITEMS.forEach(function (item) {
      if (item.meta) return;
      var body;
      if (item.n === 20) {
        body = checks(l.quiz, 'l' + l.no);
        if (!body) body = missing(item, 'This lesson carries no knowledge check.');
      } else {
        var fn = BODY[item.n];
        body = fn ? fn(l, item) : '';
        if (!body) {
          body = missing(item, WHY_EMPTY[item.n] ||
            'The curriculum carries nothing for this item.');
        }
      }
      out.push('<section class="lesson-section" id="' + item.id + '">' +
        '<h2 class="h5"><span class="sec-n">' + item.n + '</span> ' + esc(item.title) + '</h2>' +
        '<p class="sec-clause">' + esc(item.clause) + '</p>' +
        body + '</section>');
    });
    out.push(itemLimits(l));
    out.push(itemCalcs(l));
    out.push('<nav class="lesson-nav">' +
      (l.prev ? '<a class="btn btn-outline-secondary btn-sm" href="ricerobot-lesson.html?v=' +
        esc(l.prev.level) + '&amp;l=' + esc(l.prev.slug) +
        '"><i class="bi bi-arrow-left"></i> ' + esc(l.prev.title) + '</a>' : '<span></span>') +
      (l.next ? '<a class="btn btn-outline-secondary btn-sm" href="ricerobot-lesson.html?v=' +
        esc(l.next.level) + '&amp;l=' + esc(l.next.slug) + '">' + esc(l.next.title) +
        ' <i class="bi bi-arrow-right"></i></a>' : '<span></span>') +
      '</nav>');
    return out.join('');
  }

  /* A contents strip for the twenty body items. The numbers are written out rather than left to
     the list, because an automatic list would number them 1 to 20 while the sections themselves
     carry their clause 5.1 numbers, and a reader clicking "1" would land on a heading marked
     "3". */
  function contents() {
    return '<ul class="lesson-toc">' + ITEMS.filter(function (i) { return !i.meta; })
      .map(function (i) {
        return '<li><a href="#' + i.id + '"><span class="toc-n">' + i.n + '</span> ' +
          esc(i.title) + '</a></li>';
      }).join('') + '</ul>';
  }

  AR.arstnrLessonView = {
    render: render,
    contents: contents,
    items: ITEMS,
    kinds: kinds,
    diagram: diagram,
    checks: checks
  };
}());
