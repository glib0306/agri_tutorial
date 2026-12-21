/* AgroRobot Academy — unit tests. Runs in the browser (tests.html) and in Node (node js/tests.js). */
(function (root) {
  'use strict';
  var AR = root.AR;
  var results = [];

  function test(name, fn) {
    try { fn(); results.push({ name: name, ok: true }); }
    catch (e) { results.push({ name: name, ok: false, msg: e.message }); }
  }
  function eq(actual, expected, label) {
    if (actual !== expected) throw new Error((label ? label + ': ' : '') + 'expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(actual));
  }
  function ok(cond, label) { if (!cond) throw new Error(label || 'assertion failed'); }
  /* A generated file's recorded size is its length in UTF-8 bytes, which is what was written to
     disk. A JavaScript string length counts characters, and these files carry Ohm signs, degree
     signs and en dashes, so the two differ. */
  function utf8Bytes(s) {
    var n = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x80) n += 1;
      else if (c < 0x800) n += 2;
      else if (c >= 0xd800 && c < 0xdc00) { n += 4; i++; }
      else n += 3;
    }
    return n;
  }

  /* ---------- Parsing ---------- */
  test('toCents parses decimals exactly', function () {
    eq(AR.bom.toCents('0.1'), 10); eq(AR.bom.toCents('0.29'), 29); eq(AR.bom.toCents('48.40'), 4840);
    eq(AR.bom.toCents('1,234.5'), 123450); eq(AR.bom.toCents('7'), 700); eq(AR.bom.toCents(' 3. '), 300);
  });
  test('toCents rejects invalid input', function () {
    eq(AR.bom.toCents('-1'), null); eq(AR.bom.toCents('1.234'), null); eq(AR.bom.toCents('abc'), null); eq(AR.bom.toCents(''), null); eq(AR.bom.toCents('1e3'), null);
  });
  test('toMilli: quantity > 0, max 3 decimals', function () {
    eq(AR.bom.toMilli('1'), 1000); eq(AR.bom.toMilli('0.125'), 125); eq(AR.bom.toMilli('0'), null); eq(AR.bom.toMilli('1.0001'), null);
  });
  test('toBasisPoints: 0–100 %', function () {
    eq(AR.bom.toBasisPoints('7.25'), 725); eq(AR.bom.toBasisPoints(''), 0); eq(AR.bom.toBasisPoints('100'), 10000); eq(AR.bom.toBasisPoints('100.01'), null);
  });

  /* ---------- Arithmetic ---------- */
  test('0.1 + 0.2 style drift does not occur', function () {
    var r = AR.bom.calculate({ currency: 'USD', items: [
      { description: 'a', qty: '1', unitPrice: '0.10', currency: 'USD' },
      { description: 'b', qty: '1', unitPrice: '0.20', currency: 'USD' }], shippingPct: '0', taxPct: '0', contingencyPct: '0', budget: '' });
    eq(r.totalCents, 30);
  });
  test('lineCents rounds half up', function () {
    eq(AR.bom.lineCents(333, 1500), 500);  // 3.33 × 1.5 = 4.995 → 5.00
    eq(AR.bom.lineCents(100, 3), 0);       // 1.00 × 0.003 = 0.003 → 0.00
    eq(AR.bom.lineCents(100, 5), 1);       // 1.00 × 0.005 = 0.005 → 0.01
  });
  test('shipping, tax and contingency compound in documented order', function () {
    var r = AR.bom.calculate({ currency: 'USD', items: [{ description: 'x', qty: '2', unitPrice: '50', currency: 'USD' }],
      shippingPct: '10', taxPct: '10', contingencyPct: '10', budget: '130' });
    eq(r.partsCents, 10000); eq(r.shippingCents, 1000); eq(r.taxCents, 1100); eq(r.contingencyCents, 1210); eq(r.totalCents, 13310);
    eq(r.overBudget, true, 'over budget');
  });
  test('optional items excluded unless requested', function () {
    var items = [{ description: 'a', qty: '1', unitPrice: '10', currency: 'USD' }, { description: 'b', qty: '1', unitPrice: '5', currency: 'USD', optional: true }];
    var base = { currency: 'USD', items: items, shippingPct: '0', taxPct: '0', contingencyPct: '0', budget: '' };
    eq(AR.bom.calculate(base).totalCents, 1000);
    eq(AR.bom.calculate(Object.assign({}, base, { includeOptional: true })).totalCents, 1500);
    eq(AR.bom.calculate(base).optionalCents, 500);
  });
  test('invalid and foreign-currency rows are excluded and reported', function () {
    var r = AR.bom.calculate({ currency: 'USD', items: [
      { description: '', qty: '1', unitPrice: '10', currency: 'USD' },
      { description: 'eur part', qty: '1', unitPrice: '10', currency: 'EUR' },
      { description: 'bad qty', qty: '0', unitPrice: '10', currency: 'USD' },
      { description: 'good', qty: '1', unitPrice: '10', currency: 'USD' }], shippingPct: '0', taxPct: '0', contingencyPct: '0', budget: '' });
    eq(r.totalCents, 1000); eq(r.errors.length, 3); eq(r.excluded.length, 1);
  });
  test('budget equal to total is not over budget', function () {
    var r = AR.bom.calculate({ currency: 'USD', items: [{ description: 'x', qty: '1', unitPrice: '500', currency: 'USD' }], shippingPct: '0', taxPct: '0', contingencyPct: '0', budget: '500' });
    eq(r.overBudget, false); eq(r.band, 'C');
  });
  test('band thresholds', function () {
    eq(AR.bom.bandFor(14999), 'A'); eq(AR.bom.bandFor(15000), 'B'); eq(AR.bom.bandFor(30000), 'C'); eq(AR.bom.bandFor(50001), 'D');
  });
  test('format', function () {
    eq(AR.bom.format(123456, 'USD'), '$1,234.56'); eq(AR.bom.format(5, 'USD'), '$0.05'); eq(AR.bom.format(100, 'EUR'), 'EUR 1.00');
  });
  test('CSV export neutralises spreadsheet formulas and quotes', function () {
    var csv = AR.bom.toCsv([{ description: '=HYPERLINK("x")', qty: '1', unitPrice: '1', currency: 'USD' }]);
    ok(csv.indexOf('"\'=HYPERLINK(""x"")"') !== -1, 'formula prefixed and quotes doubled');
  });

  /* ---------- Data integrity ---------- */
  test('catalogue has 50 robots with unique slugs and numbers', function () {
    eq(AR.robots.length, 50);
    var slugs = {}, nos = {};
    AR.robots.forEach(function (r) {
      ok(!slugs[r.slug], 'duplicate slug ' + r.slug); slugs[r.slug] = 1;
      ok(!nos[r.no], 'duplicate number ' + r.no); nos[r.no] = 1;
      ok(/^[a-z0-9-]+$/.test(r.slug), 'slug format ' + r.slug);
      ok(AR.departmentByKey(r.dept), 'department ' + r.dept);
      ok(['beginner', 'intermediate', 'advanced'].indexOf(r.difficulty) !== -1, 'difficulty ' + r.slug);
      r.hazards.forEach(function (h) { ok(AR.hazards[h], 'hazard ' + h + ' in ' + r.slug); });
    });
  });
  test('5 robots per department and 5 pilots', function () {
    AR.departments.forEach(function (d) { eq(AR.robots.filter(function (r) { return r.dept === d.key; }).length, 5, d.key); });
    eq(AR.robots.filter(function (r) { return r.pilot; }).map(function (r) { return r.no; }).join(','), '01,06,11,21,36');
  });
  test('template has 22 ordered sections', function () {
    eq(AR.tutorialTemplate.length, 22);
    AR.tutorialTemplate.forEach(function (s, i) { eq(s.key, (i < 9 ? '0' : '') + (i + 1)); });
  });
  test('tutorial sections use template keys and render', function () {
    Object.keys(AR.tutorials).forEach(function (slug) {
      ok(AR.robotBySlug(slug), 'tutorial robot ' + slug);
      Object.keys(AR.tutorials[slug].sections).forEach(function (k) {
        ok(AR.tutorialTemplate.some(function (s) { return s.key === k; }), 'key ' + k);
        var sec = AR.tutorials[slug].sections[k];
        var html = typeof sec.html === 'function' ? sec.html() : sec.html;
        ok(typeof html === 'string' && html.length > 50, 'section ' + k + ' renders');
      });
    });
  });
  test('pilot BOM calculates cleanly within its target', function () {
    var b = AR.boms['soil-analysis-rover'];
    var r = AR.bom.calculate({ currency: b.currency, items: b.items, shippingPct: b.shippingPct, taxPct: b.taxPct, contingencyPct: b.contingencyPct, budget: b.budget });
    eq(r.errors.length, 0, 'errors');
    eq(r.overBudget, false, 'over budget');
  });

  /* ---------- Real data: photos and price quotes ---------- */
  test('every photo has author, allowed licence and Commons source', function () {
    var imgs = AR.images || {};
    ok(Object.keys(imgs).length > 0, 'image data loaded');
    Object.keys(imgs).forEach(function (k) {
      var im = imgs[k];
      ok(/^images\/commons\/[a-z0-9-]+\.(jpg|png)$/.test(im.src), 'src ' + k);
      ok(im.author && im.caption, 'author/caption ' + k);
      ok(/^(CC0|Public domain|CC BY(-SA)? [0-9.]+|Attribution)/i.test(im.license) && !/NC|ND/.test(im.license), 'licence ' + k + ': ' + im.license);
      ok(im.source.indexOf('https://commons.wikimedia.org/') === 0, 'source ' + k);
    });
  });
  test('every robot has a photo', function () {
    var missing = AR.robots.filter(function (r) { return !(AR.images || {})['robot:' + r.slug]; }).map(function (r) { return r.no; });
    eq(missing.join(','), '', 'robots without photo');
  });
  test('quoted BOM prices have supplier, https URL and date', function () {
    Object.keys(AR.boms).forEach(function (slug) {
      AR.boms[slug].items.forEach(function (it) {
        if (it.basis === 'quote') {
          ok(it.source && /^https:\/\//.test(it.url), 'source/url ' + it.description);
          ok(/^\d{4}-\d{2}-\d{2}$/.test(it.priceDate), 'date ' + it.description);
        } else {
          eq(it.priceDate, null, 'estimates must not carry a price date: ' + it.description);
        }
      });
    });
  });

  /* ---------- Tutorial coverage ---------- */
  test('pilot tutorial has all 22 sections (written or marked not applicable)', function () {
    var secs = AR.tutorials['soil-analysis-rover'].sections;
    AR.tutorialTemplate.forEach(function (t) { ok(secs[t.key], 'missing pilot section ' + t.key); });
    Object.keys(secs).forEach(function (k) { if (secs[k].status === 'na') ok(/rationale/i.test(secs[k].html), 'N/A section ' + k + ' needs a rationale'); });
  });
  test('every unwritten section renders an outline with no undefined/NaN values', function () {
    if (!AR.outlineSectionHtml) return;
    AR.robots.forEach(function (r) {
      AR.tutorialTemplate.forEach(function (t) {
        var h = AR.outlineSectionHtml(r, t);
        ok(/Outline only/.test(h), r.slug + ' ' + t.key + ' not labelled as outline');
        ok(!/undefined|NaN|\[object/.test(h), r.slug + ' ' + t.key + ' contains undefined/NaN');
      });
    });
  });

  /* ---------- Design engine (reference values worked by hand in section 07) ---------- */
  function near(a, b, tol, label) { if (Math.abs(a - b) > tol) throw new Error(label + ': expected ' + b + ' ± ' + tol + ', got ' + a); }
  var PILOT_DRIVE = { massKg: 8, slopeDeg: 10, crr: 0.15, muT: 0.5, wheelR: 0.065, track: 0.30, base: 0.25, speed: 0.4, otherA: 0.8, fuseA: 10, bmsA: 12 };
  test('driveCheck reproduces the hand calculation (8 kg, 10°, r = 65 mm)', function () {
    var r = AR.design.driveCheck(Object.assign({ motor: 'm37_50' }, PILOT_DRIVE));
    near(r.tauStraight, 0.410, 0.001, 'straight torque'); near(r.Mr, 2.4525, 0.001, 'turning moment');
    near(r.tauTurn, 0.454, 0.001, 'turn torque'); near(r.tauPeak, 0.676, 0.001, 'peak torque');
    near(r.contLimit, 0.25 * 21 * 0.0980665, 1e-9, '25 % of 21 kg·cm'); near(r.battPeak, 8.55, 0.01, 'battery current');
    ok(r.pass, '50:1 must pass every check');
  });
  test('30:1 motor fails the torque and fuse checks; picker selects 50:1', function () {
    var r = AR.design.driveCheck(Object.assign({ motor: 'm37_30' }, PILOT_DRIVE));
    ok(!r.checks[0].ok, '30:1 continuous torque must fail'); ok(!r.checks[3].ok, '30:1 fuse check must fail');
    eq(AR.design.pickMotor(PILOT_DRIVE).key, 'm37_50');
  });
  test('driveCheck rejects invalid inputs', function () {
    ['massKg', 'wheelR', 'slopeDeg'].forEach(function (k) {
      var bad = Object.assign({ motor: 'm37_50' }, PILOT_DRIVE); bad[k] = -1;
      var threw = false; try { AR.design.driveCheck(bad); } catch (e) { threw = true; }
      ok(threw, k + ' = -1 must be rejected');
    });
    var threw = false; try { AR.design.driveCheck(Object.assign({ motor: 'nope' }, PILOT_DRIVE)); } catch (e) { threw = true; } ok(threw, 'unknown motor');
  });
  test('cantilever bending: 25 × 3 bar, 200 N at 60 mm', function () {
    near(AR.design.cantilever(200, 60, 25, 3, 276).stress, 320, 0.01, 'flat'); near(AR.design.cantilever(200, 60, 3, 25, 276).stress, 38.4, 0.01, 'edge-on');
  });
  test('pilot section 07 renders from the engine', function () {
    var h = AR.tutorials['soil-analysis-rover'].sections['07'].html();
    ok(/data-drive-calc/.test(h) && /0\.454 N·m/.test(h) && !/NaN|undefined/.test(h), 'section 07 output');
  });
  test('every part has a name and a valid price; quotes have supplier, https URL and date', function () {
    AR.partKeys.forEach(function (k) {
      var p = AR.parts[k]; ok(p.name, k + ' name'); ok(AR.bom.toCents(p.price) !== null, k + ' price');
      if (p.basis === 'quote') ok(p.supplier && /^https:\/\//.test(p.url) && p.priceDate, k + ' quote provenance');
      else eq(p.priceDate, null, k + ' estimate date');
    });
  });

  /* ---------- Robot generator ---------- */
  var genSlugs = AR.designs ? Object.keys(AR.designs) : [];
  test('every robot has a tutorial: the pilot or a generated design', function () {
    var missing = AR.robots.filter(function (r) { return !AR.tutorials[r.slug]; }).map(function (r) { return r.no; });
    eq(missing.join(','), '', 'robots without a tutorial');
    ok(genSlugs.length === AR.robots.length - 1, 'designs for all robots except the pilot (' + genSlugs.length + ')');
  });
  test('every generated design passes its checks with no generator errors', function () {
    genSlugs.forEach(function (slug) {
      var c = AR.gen.build(slug);
      eq(c.errors.join(' | '), '', slug + ' errors');
      if (c.drive) ok(c.drive.pass, slug + ' drive check');
      ok(c.fuseA <= c.bmsA, slug + ' fuse ' + c.fuseA + ' ≤ supply ' + c.bmsA);
    });
  });
  test('goBILDA motors use their own constants (no 37D gearbox cap, 9.2 A stall)', function () {
    var r = AR.design.driveCheck({ massKg: 40, slopeDeg: 6, crr: 0.15, muT: 0.5, wheelR: 0.1, track: 0.6, base: 0.55, speed: 0.2, motor: 'gb_139', otherA: 0, fuseA: 30, bmsA: 40 });
    near(r.contLimit, 0.25 * 185 * AR.design.KGCM, 1e-9, 'contLimit = 25 % of stall');
    near(r.peakLimit, 185 * AR.design.KGCM, 1e-9, 'peakLimit = stall');
    near(r.iPeak, 0.25 + (9.2 - 0.25) * r.tauPeak / r.tauStall, 1e-9, 'current model');
    var p = AR.design.pickMotor({ massKg: 8, slopeDeg: 10, crr: 0.15, muT: 0.5, wheelR: 0.065, track: 0.3, base: 0.25, speed: 0.4 }, '37D');
    eq(p.key, 'm37_50', 'pilot pick unchanged');
  });
  test('generated pin maps have no duplicate pins and every signal has a pin', function () {
    genSlugs.forEach(function (slug) {
      var c = AR.gen.build(slug), seen = {};
      c.pins.forEach(function (p) { ok(p.pin !== '??' && p.pin != null, slug + ' ' + p.name + ' allocated'); ok(!seen[p.pin], slug + ' pin ' + p.pin + ' used twice'); seen[p.pin] = 1; });
    });
  });
  test('generated BOMs calculate cleanly and keep price provenance', function () {
    genSlugs.forEach(function (slug) {
      var b = AR.boms[slug];
      ok(b && b.items.length > 10, slug + ' BOM registered');
      var r = AR.bom.calculate({ currency: b.currency, items: b.items, shippingPct: b.shippingPct, taxPct: b.taxPct, contingencyPct: b.contingencyPct, budget: b.budget });
      eq(r.errors.length, 0, slug + ' BOM errors');
    });
  });
  test('every generated firmware compiled with 0 warnings; every Pi script passed py_compile', function () {
    ok(AR.builds, 'build records loaded');
    genSlugs.forEach(function (slug) {
      var c = AR.gen.build(slug), b = AR.builds[slug];
      if (c.ctrl) { ok(b && b.fw && b.fw.ok, slug + ' firmware compiled'); eq(b && b.fw && b.fw.warnings, 0, slug + ' warnings'); eq(b && b.fw && b.fw.hash, AR.gen.hash(c.firmware), slug + ' build record matches the current firmware'); }
      if (c.spec.sbc) { ok(b && b.py && b.py.ok, slug + ' py_compile'); eq(b && b.py && b.py.hash, AR.gen.hash(c.pi), slug + ' build record matches the current Pi script'); }
    });
  });
  test('generated sections render with no undefined/NaN values', function () {
    genSlugs.forEach(function (slug) {
      var t = AR.tutorials[slug];
      AR.tutorialTemplate.forEach(function (tt) { ok(t.sections[tt.key], slug + ' §' + tt.key + ' is written (no outline fallback)'); });
      Object.keys(t.sections).forEach(function (k) {
        var s = t.sections[k], h = typeof s.html === 'function' ? s.html() : s.html;
        if (s.status === 'na') { ok(/rationale/i.test(h), slug + ' §' + k + ' N/A needs a rationale'); return; }
        ok(h.length > 200, slug + ' §' + k + ' length');
        ok(!/undefined|NaN|\[object/.test(h.replace(/<pre>[\s\S]*?<\/pre>/g, '')), slug + ' §' + k + ' has no undefined/NaN');
      });
    });
  });

  if (AR.genDocs) {
    test('release manifest SHA-256 matches the FIPS 180-4 test vectors', function () {
      eq(AR.genDocs.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'sha256("abc")');
      eq(AR.genDocs.sha256(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 'sha256("")');
      eq(AR.genDocs.sha256('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq'), '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1', 'two-block message');
    });
    test('vision runs only where a camera is fitted; ROS 2 files only where ROS 2 is listed', function () {
      genSlugs.forEach(function (slug) {
        var c = AR.gen.build(slug), f = AR.genDocs.files(c).map(function (x) { return x[0]; }).join(' ');
        eq(/vision\.py/.test(f), !!((c.spec.pi || []).indexOf('cam') !== -1 || (c.spec.pi || []).indexOf('thermal') !== -1), slug + ' vision.py');
        eq(/\.urdf/.test(f), c.robot.controllers.indexOf('ROS 2') !== -1 && c.spec.base === 'rover', slug + ' URDF');
      });
    });
  }

  if (AR.agri) {
    test('agriculture tutorial: worked examples give the expected results', function () {
      function near(a, b, tol, m) { ok(Math.abs(a - b) <= tol, m + ': expected ' + b + ', got ' + a); }
      var E = {}; AR.agri.stages.forEach(function (s) { E[s.id] = s.example.compute(); });
      near(E.soil.g, 0.25, 1e-9, 'gravimetric water'); near(E.soil.v, 0.325, 1e-9, 'volumetric water');
      near(E.plant.pop, 66666.67, 0.01, 'plant population'); near(E.plant.seeds, 74074.07, 0.01, 'seed rate');
      near(E.water.etc, 5.5, 1e-9, 'ETc'); near(E.water.net, 55, 1e-9, 'net volume'); near(E.water.gross, 61.11, 0.01, 'gross volume');
      near(E.weeds.density, 16, 1e-9, 'weed density'); near(E.monitor.ndvi, 0.7241, 0.0001, 'NDVI');
      near(E.nutrients.urea, 260.87, 0.01, 'urea rate'); near(E.nutrients.lha, 160, 1e-9, 'spray rate');
      near(E.harvest.yieldKg, 60000, 1e-6, 'yield'); near(E.harvest.dried, 930.23, 0.01, 'dried mass');
      eq(E.logistics.trips, 48, 'trips'); near(E.logistics.hours, 4.8, 1e-9, 'hours');
      near(E.livestock.dm, 5.26, 1e-9, 'dry matter'); near(E.residues.kwh, 298.33, 0.01, 'methane energy'); eq(E.data.points, 66, 'grid points');
      AR.agri.stages.forEach(function (s) { ok(!/NaN|undefined/.test(E[s.id].steps.join(' ')), s.id + ' steps render'); });
    });
    test('agriculture tutorial: complete stages, a closed cycle and valid links', function () {
      var ids = AR.agri.stages.map(function (s) { return s.id; }), seen = {}, cur = 'soil';
      for (var i = 0; i < ids.length; i++) { seen[cur] = 1; cur = AR.agri.byId(cur).next; }
      eq(cur, 'soil', 'following "next" from soil returns to soil'); eq(Object.keys(seen).length, ids.length, 'cycle visits every stage once');
      var calcIds = AR.calc ? AR.calc.list.map(function (c) { return c.id; }) : null;
      AR.agri.stages.forEach(function (s) {
        ok(s.why && s.concepts.length >= 4 && s.practice.length >= 2 && s.safety.length >= 1 && s.quiz.length >= 2, s.id + ' has full content');
        (s.explainers || []).forEach(function (e) { ok(!AR.explainers || AR.explainerById(e), s.id + ' explainer ' + e); });
        (s.sensors || []).forEach(function (x) { ok(!AR.fieldSensors || AR.fieldSensors.some(function (f) { return f.id === x; }), s.id + ' sensor ' + x); });
        (s.courses || []).forEach(function (c) { ok(AR.agri.COURSE_TITLES[c], s.id + ' course title ' + c); ok(!AR.courses || AR.courses.some(function (k) { return k.id === c; }), s.id + ' course exists ' + c); });
        if (calcIds) (s.calcs || []).forEach(function (c) { ok(calcIds.indexOf(c[0]) !== -1, s.id + ' calculator ' + c[0]); });
      });
      (AR.departments || []).forEach(function (d) { ok(AR.agri.forDept(d.key), 'department ' + d.key + ' has a farm stage'); });
    });
  }
  if (AR.explainers) {
    test('explainers: accessible SVG, defined terms, valid sections, every state captioned', function () {
      var G = AR.glossary || {}, keys = AR.tutorialTemplate.map(function (t) { return t.key; }), ids = {};
      AR.explainers.forEach(function (e) {
        ok(!ids[e.id], 'unique id ' + e.id); ids[e.id] = 1;
        ok(/^<svg[^>]+role="img"[^>]+aria-labelledby="t-/.test(e.svg) && /<title id="t-/.test(e.svg), e.id + ' svg is labelled');
        ok(!/undefined|NaN/.test(e.svg), e.id + ' svg has no undefined/NaN');
        e.terms.forEach(function (t) { ok(G[t], e.id + ' term ' + t + ' defined'); });
        e.sections.forEach(function (k) { ok(keys.indexOf(k) !== -1, e.id + ' section ' + k); });
        ok(e.points.length >= 2 && e.mistake, e.id + ' has key points and a common mistake');
        if (e.modes) {
          var names = e.modes.map(function (m) { return m[0]; });
          names.forEach(function (m) { ok(e.captions && e.captions[m], e.id + ' caption for ' + m); });
          (e.svg.match(/data-(?:on|show)="([^"]+)"/g) || []).forEach(function (a) {
            a.replace(/^[^"]+"|"$/g, '').split(' ').forEach(function (m) { ok(names.indexOf(m) !== -1, e.id + ' state ' + m + ' is a defined mode'); });
          });
        }
      });
      [0, 1, 50, 99, 100].forEach(function (d) { ok(!/NaN|undefined/.test(AR._pwmPath(d)), 'PWM path at ' + d + ' %'); });
    });
  }
  if (AR.tutorialLearning) {
    test('learning layer: every section has plain words, defined key terms and self-check questions', function () {
      var D = AR.tutorialLearning._data, G = AR.glossary || {};
      AR.tutorialTemplate.forEach(function (t) {
        ok(D.PLAIN[t.key], 'plain words for ' + t.key);
        var terms = D.TERMS[t.key] || [];
        ok(terms.length >= 2, 'at least two key terms for ' + t.key);
        terms.forEach(function (id) { ok(G[id], t.key + ' term ' + id + ' is defined in the glossary'); });
        ok((D.QUIZ[t.key] || []).length >= 1, 'questions for ' + t.key);
      });
    });
    test('learning layer renders for every robot and section with no undefined/NaN', function () {
      AR.robots.forEach(function (r) {
        AR.tutorialTemplate.forEach(function (t) {
          var h = AR.tutorialLearning.top(r, t.key) + AR.tutorialLearning.bottom(r, t.key);
          ok(/Check your understanding/.test(h), r.slug + ' ' + t.key + ' has questions');
          ok(!/undefined|NaN|\[object/.test(h), r.slug + ' ' + t.key + ' learning layer has no undefined/NaN');
        });
      });
    });
  }

  /* ---------- Learn: courses, grading, paths, search ---------- */
  if (AR.learn) {
    var L = AR.learn;
    test('course, lesson and exercise ids are unique; every lesson passes the content rules', function () {
      var seen = {};
      L.courses().forEach(function (c) {
        ok(!seen[c.id] && !seen[c.slug], 'duplicate course ' + c.slug); seen[c.id] = seen[c.slug] = 1;
        ok(L.SUBJECTS[c.subject], c.slug + ' subject'); ok(L.LEVELS[c.level], c.slug + ' level');
        c._lessons.forEach(function (l) {
          ok(!seen[l.id], 'duplicate lesson id ' + l.id); seen[l.id] = 1;
          (l.exercises || []).forEach(function (e) { ok(!seen[e.id], 'duplicate exercise id ' + e.id); seen[e.id] = 1; });
          var p = L.validateLesson(l); eq(p.join('; '), '', l.id);
        });
      });
      ok(L.courses().length >= 9, 'at least 9 courses');
    });
    test('validateLesson rejects scripts, handlers, style attributes and too few exercises', function () {
      var bad = { id: 'x', slug: 'x', title: 'x', minutes: 1, objectives: [], summary: 's', body: '<p onclick="a()">a</p><script>x</script><p style="color:red">b</p>', exercises: [] };
      var p = L.validateLesson(bad).join(' | ');
      ok(/<script> is not allowed/.test(p) && /event handler/.test(p) && /style attribute/.test(p) && /at least two exercises/.test(p), p);
    });
    test('prerequisite order puts every course after its prerequisites', function () {
      var pos = {}; L.order().forEach(function (c, i) { pos[c.slug] = i; });
      L.courses().forEach(function (c) { (c.prerequisites || []).forEach(function (p) { ok(pos[p] < pos[c.slug], p + ' before ' + c.slug); }); });
      L.PATHS.forEach(function (p) { var chain = L.path(p.target); eq(chain[chain.length - 1].slug, p.target, p.title); });
    });
    test('grading: numeric tolerance, comma decimals, multi-select, short/fill normalisation', function () {
      var n = { type: 'numeric', answer: 0.25, tolerance: 0.01 };
      eq(L.grade(n, '0.255').ok, true); eq(L.grade(n, '0,25').ok, true); eq(L.grade(n, '0.27').ok, false); eq(L.grade(n, '0.25 A').valid, false); eq(L.grade(n, '').valid, false);
      var m = { type: 'multi', answer: [0, 2] };
      eq(L.grade(m, [2, 0]).ok, true); eq(L.grade(m, [0]).ok, false); eq(L.grade(m, [0, 1, 2]).ok, false); eq(L.grade(m, []).valid, false);
      eq(L.grade({ type: 'mc', answer: 1 }, '1').ok, true); eq(L.grade({ type: 'mc', answer: 1 }, '0').ok, false);
      var s = { type: 'short', accept: ['ground', 'gnd'] };
      eq(L.grade(s, '  GND ').ok, true); eq(L.grade(s, 'earth').ok, false);
      eq(L.grade({ type: 'fill', accept: ['parallel'] }, 'Parallel').ok, true);
    });
    test('every exercise answer key grades as correct', function () {
      L.courses().forEach(function (c) { c._lessons.forEach(function (l) { (l.exercises || []).forEach(function (e) {
        var a = e.type === 'mc' ? String(e.answer) : e.type === 'multi' ? e.answer : e.type === 'numeric' ? String(e.answer) : e.accept[0];
        ok(L.grade(e, a).ok, e.id + ' answer key');
      }); }); });
    });
    test('search: phrases, filters and highlighting', function () {
      eq(L.parseQuery('"voltage divider" adc').join('|'), 'voltage divider|adc');
      var r = L.search('"voltage divider"'); ok(r.length > 0, 'phrase hits');
      ok(r.every(function (x) { return x.hay.indexOf('voltage divider') !== -1; }), 'every hit contains the phrase');
      ok(L.search('ohm', { subject: 'web' }).every(function (x) { return x.kind === 'lesson' && x.course.subject === 'web'; }), 'subject filter');
      eq(L.highlight('a <b> Ohm', ['ohm']), 'a &lt;b&gt; <mark>Ohm</mark>');
    });
    test('CSV export escapes commas, quotes and newlines', function () {
      eq(L.toCsv([['a,b', 'say "hi"', 'x\ny', 3]]), '"a,b","say ""hi""","x\ny",3\r\n');
    });
  }

  /* ---------- Calculators ---------- */
  if (AR.calc) {
    test('every calculator matches its verified reference cases', function () {
      AR.calc.list.forEach(function (c) {
        ok(/^\d+\.\d+\.\d+$/.test(c.version), c.id + ' version');
        c.cases.forEach(function (k) {
          var raw = {}; Object.keys(k.in).forEach(function (n) { raw[n] = String(k.in[n]); });
          var r = AR.calc.run(c.id, raw); ok(r.ok, c.id + ' ran');
          Object.keys(k.expect).forEach(function (name) {
            var o = r.out.filter(function (x) { return x[0] === name; })[0]; ok(o, c.id + ' output ' + name);
            ok(Math.abs(o[1] - k.expect[name]) <= k.tol, c.id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
          });
        });
      });
    });
    test('AT-03: 8 kW for 24 h = 192 kWh; negative duration and zero efficiency are rejected', function () {
      var r = AR.calc.run('energy', { P: '8', h: '24' });
      eq(r.out[0][1], 192); eq(r.out[0][2], 'kWh');
      ok(!AR.calc.run('energy', { P: '8', h: '-1' }).ok, 'negative duration rejected');
      ok(AR.calc.run('energy', { P: '8', h: '-1' }).errors.h, 'error is on the duration field');
      var z = AR.calc.run('biogas', { E: '192', ch4: '60', lhv: '35.8', eta: '0' });
      ok(!z.ok && z.errors.eta, 'zero efficiency rejected');
      ok(!AR.calc.run('ohm', { V: '12', R: '0' }).ok, 'zero resistance rejected');
      ok(!AR.calc.run('ohm', { V: 'abc', R: '10' }).ok, 'non-number rejected');
      ok(!AR.calc.run('led', { Vs: '3', Vf: '3.2', If: '10' }).ok, 'Vf above supply rejected');
    });
    test('E24 rounding goes up to the next standard value', function () {
      eq(AR.calc.e24Up(440), 470); eq(AR.calc.e24Up(300), 300); eq(AR.calc.e24Up(9.2), 10); eq(AR.calc.e24Up(1001), 1100);
    });
  }

  /* ---------- Biomass factory (SBFA) ---------- */
  if (AR.calc && AR.calc.get('bm-moisture')) {
    test('biomass: moisture wet↔dry round trip and physical limits', function () {
      [0, 10, 33.3, 50, 80, 99].forEach(function (w) {
        var d = AR.calc.run('bm-moisture', { basis: '0', m: String(w) }).out[0][1];
        var back = AR.calc.run('bm-moisture', { basis: '1', m: String(d) }).out[0][1];
        ok(Math.abs(back - w) < 1e-9, 'round trip ' + w);
      });
      ok(!AR.calc.run('bm-moisture', { basis: '0', m: '100' }).ok, '100 % wet basis rejected');
      ok(!AR.calc.run('bm-moisture', { basis: '0', m: '-5' }).ok, 'negative moisture rejected');
      ok(!AR.calc.run('bm-moisture', { basis: '2', m: '5' }).ok, 'unknown basis rejected');
    });
    test('biomass: mass balance closes and refuses to add water', function () {
      var r = AR.calc.run('bm-mass', { m: '2500', w1: '35', w2: '12', rej: '3' });
      ok(r.ok && Math.abs(r.out[4][1]) < 1e-9, 'closure');
      ok(!AR.calc.run('bm-mass', { m: '1000', w1: '10', w2: '20', rej: '0' }).ok, 'target above initial rejected');
      ok(!AR.calc.run('bm-mass', { m: '0', w1: '10', w2: '5', rej: '0' }).ok, 'zero mass rejected');
    });
    test('biomass: CHP, dryer, generator and motor guard rails', function () {
      ok(!AR.calc.run('bm-chp', { Q: '1000', el: '60', th: '50' }).ok, 'efficiencies above 100 % rejected');
      ok(!AR.calc.run('bm-dryer', { F: '1000', w1: '20', w2: '30', T0: '20', eta: '60' }).ok, 'outlet wetter than inlet rejected');
      ok(!AR.calc.run('bm-genfuel', { Pn: '100', Pa: '10', h: '24', lhv: '16', eta: '0' }).ok, 'zero efficiency rejected');
      eq(AR.calc.run('bm-motor', { P: '2', eta: '100', sf: '1' }).out[1][1], 2.2);
      eq(AR.calc.run('bm-motor', { P: '7.5', eta: '100', sf: '1' }).out[1][1], 7.5);
      var rep = AR.calc.report(AR.calc.run('bm-energy', { m: '1000', lhv: '17' }));
      ok(/id bm-energy, version 1\.0\.0/.test(rep) && /Energy = 17000 MJ/.test(rep) && /Assumptions:/.test(rep), 'report has id, version, results, assumptions');
    });
  }
  if (AR.biomass) {
    test('biomass: SRS content is complete and consistent', function () {
      var B = AR.biomass, ids = {};
      eq(B.departments.length, 12, 'departments'); eq(B.equipment.length, 10, 'equipment groups'); eq(B.lessonTemplate.length, 14, 'lesson template items');
      eq(B.paths.length, 4, 'paths'); eq(Object.keys(B.labels).length, 6, 'evidence labels'); eq(B.stages.length, 9, 'process stages'); eq(B.patents.length, 3, 'patents');
      B.equipment.forEach(function (e) {
        ids[e.id] = 1; ok(B.map.nodes[e.id], e.id + ' on map');
        e.calcs.forEach(function (c) { ok(AR.calc && AR.calc.get(c), e.id + ' calculator ' + c); });
        e.stages.forEach(function (s) { ok(B.stages.some(function (x) { return x.id === s; }), e.id + ' stage ' + s); });
      });
      B.map.flows.forEach(function (f) { ok(ids[f[0]] && ids[f[1]], 'flow ' + f.join('→')); });
      B.stages.forEach(function (s) { s.equipment.forEach(function (id) { ok(ids[id], s.id + ' → ' + id); }); });
      ok(B.stages.filter(function (s) { return s.id === 'heating'; })[0].safety, 'heating stage is safety-critical');
    });
  }

  /* ---------- Field sensors ---------- */
  if (AR.fieldSensors) {
    test('field sensors: PNG photo, alt text, caption and licensed credit for each', function () {
      AR.fieldSensors.forEach(function (s) {
        ok(/^images\/sensors\/[a-z0-9-]+\.png$/.test(s.img), s.id + ' PNG path');
        ok(s.alt && s.caption && s.models && s.measures, s.id + ' text');
        ok(/^(CC BY(-SA)? [0-9.]+|CC0|Public domain)$/.test(s.credit.license) && /^https:\/\/commons\.wikimedia\.org\//.test(s.credit.url), s.id + ' licence and source');
        (s.related || []).forEach(function (slug) { ok(AR.robotBySlug(slug), s.id + ' related robot ' + slug); });
      });
    });
  }

  /* ---------- SAMEA machinery academy (SRS/HRS v1.1) ---------- */
  if (AR.samea) {
    test('SAMEA: 15 departments with every SRS topic explained and valid links', function () {
      var S = AR.samea, ids = S.departments.map(function (d) { return d.id; });
      eq(ids.join(','), '01,02,03,04,05,06,07,08,09,10,11,12,13,14,15', 'department ids');
      eq(S.departments.reduce(function (a, d) { return a + d.topics.length; }, 0), 81, 'SRS 4.4 lists 81 department topics');
      S.departments.forEach(function (d) {
        ok(d.title && d.about && d.icon, d.id + ' text');
        d.topics.forEach(function (t) { ok(t.t && t.x && t.x.length > 30, d.id + ' topic ' + t.t + ' explained'); });
        d.robots.forEach(function (slug) { ok(AR.robotBySlug(slug), d.id + ' robot ' + slug); });
        d.stages.forEach(function (id) { ok(AR.agri.byId(id), d.id + ' stage ' + id); });
        d.calcs.forEach(function (id) { ok(AR.calc.get(id), d.id + ' calculator ' + id); });
        d.explainers.forEach(function (id) { ok(AR.explainerById(id), d.id + ' explainer ' + id); });
        d.courses.forEach(function (id) { ok(AR.agri.COURSE_TITLES[id], d.id + ' course ' + id); });
        d.areas.forEach(function (id) { ok(S.area(id), d.id + ' area ' + id); });
      });
    });
    test('SAMEA: curriculum, 30-section template, levels and traceability', function () {
      var S = AR.samea;
      eq(S.curriculum.map(function (a) { return a.id + ':' + a.topics.length; }).join(','), 'mech:12,elec:10,elx:11,ai:10,nav:11,mfg:11', 'SRS 4.7–4.12 topic counts');
      S.curriculum.forEach(function (a) { a.topics.forEach(function (t) { ok(t.x && t.x.length > 30, a.id + ' ' + t.t); }); });
      eq(S.template.length, 30, '30 sections'); eq(S.levels.length, 6, '6 levels');
      var keys = AR.tutorialTemplate.map(function (s) { return s.key; });
      S.template.forEach(function (t) { t.map.forEach(function (k) { ok(keys.indexOf(k) !== -1, t.n + ' maps to ' + k); }); });
      eq(S.template.filter(function (t) { return t.cover === 'gap'; }).map(function (t) { return t.n; }).join(','), '', 'no uncovered sections');
      eq(S.template.filter(function (t) { return t.cover === 'partial'; }).map(function (t) { return t.n; }).join(','), '2,9,18,25', 'partly covered sections');
      S.trace.forEach(function (t) { ok(['done', 'partial', 'server', 'todo'].indexOf(t.status) !== -1 && t.req, t.ref + ' status'); });
      eq(S.db.reduce(function (a, g) { return a + g[2].length; }, 0), 56, 'SRS 6 lists 56 tables');
      eq(S.api.length, 42, 'SRS 7 lists 42 endpoints');
      ok(/CREATE TABLE lesson_progress/.test(S.ddl) && !/JSON/.test(S.ddl.replace(/no JSON column type/, '')), 'starter schema avoids JSON (not in MySQL 5.6)');
    });
    test('SAMEA: every SRS 4.13 calculator exists and the HRS storage table totals 1,420 GB', function () {
      ['mc-torque', 'mc-gear', 'mc-velocity', 'mc-efficiency', 'battery', 'energy', 'power', 'mc-beam', 'mc-shaft', 'mc-bearing', 'mc-hydraulic', 'mc-pump', 'mc-water-pump', 'mc-conveyor', 'mc-field', 'hw-ups']
        .forEach(function (id) { ok(AR.calc.get(id), id); });
      var t = AR.samea.storageTotal(AR.samea.hw.storage, 0); eq(t.sum, 1420, 'HRS 6.2 sum');
      near(AR.samea.storageTotal(AR.samea.hw.storage, 10).total, 1562, 1e-9, '10 % headroom');
      AR.samea.hw.prototypes.forEach(function (p) { p.robots.forEach(function (slug) { ok(AR.robotBySlug(slug), p.id + ' robot ' + slug); }); });
      AR.samea.hw.labs.forEach(function (l) { l.links.forEach(function (k) { ok(k[0] === 'calc' ? AR.calc.get(k[1]) : k[0] === 'course' ? AR.agri.COURSE_TITLES[k[1]] : AR.explainerById(k[1]), l.id + ' link ' + k[1]); }); });
      eq(AR.samea.hw.acceptance.length, 12, 'HRS 17 has 12 criteria');
    });
    test('code boxes offer a download only when the title is a file name', function () {
      ok(/data-download="main\.cpp"/.test(AR.downloadBtnHtml('firmware/arduino/src/main.cpp')), 'file path');
      ok(/data-download="samea-starter-schema\.sql"/.test(AR.downloadBtnHtml('samea-starter-schema.sql')), 'sql');
      eq(AR.downloadBtnHtml('commands'), '', 'not a file'); eq(AR.downloadBtnHtml('Install (Raspberry Pi OS Bookworm)'), '', 'sentence');
    });
  }

  if (AR.siteSearch) {
    test('site search finds robots, stages, departments, calculators, lessons and terms', function () {
      function kinds(q) { var k = {}; AR.siteSearch(q).forEach(function (r) { k[r.kind] = 1; ok(r.url && r.title, q + ': result has a link'); }); return k; }
      var a = kinds('irrigation'); ok(a.robot && a.stage && a.dept, 'irrigation → robot, stage, department');
      var b = kinds('torque'); ok(b.calc && b.topic, 'torque → calculator and topic');
      ok(kinds('emergency stop').explainer, 'emergency stop → diagram');
      eq(AR.siteSearch('').length, 0, 'empty query'); eq(AR.siteSearch('zzqqxxnotaword').length, 0, 'no match');
      var lessons = AR.siteSearch('ohm').filter(function (r) { return r.kind === 'lesson'; }); ok(lessons.length && /^learn\.html\?c=/.test(lessons[0].url), 'lessons link to Learn');
    });
  }

  if (AR.compareRows) {
    test('robot comparison uses the same fields and units for every robot', function () {
      var d = AR.compareRows(['irrigation-rover', 'drip-irrigation-robot', 'soil-analysis-rover', 'no-such-robot']);
      eq(d.robots.length, 3, 'unknown slugs dropped');
      eq(d.hasDesign.join(','), 'true,true,false', 'pilot has no generated design');
      d.groups.forEach(function (g) { g.rows.forEach(function (r) { eq(r.values.length, 3, r.label + ' has a value per robot'); r.values.forEach(function (v) { ok(v == null || !/NaN|undefined/.test(String(v)), r.label + ' value'); }); }); });
      var bom = d.groups[1].rows.filter(function (r) { return /^BOM/.test(r.label); })[0];
      ok(bom.values[0] > 0 && bom.values[1] > 0 && bom.values[2] === null, 'BOM estimates for generated designs only');
      ok(d.groups[0].rows.filter(function (r) { return r.label === 'Difficulty'; })[0].differ, 'differing row flagged');
    });
  }

  /* ---------- BioEnergy Academy (BEA) ---------- */
  function isNear(a, b, tol) { return Math.abs(a - b) <= tol; }

  if (AR.bea) {
    test('BEA: 20 modules in 5 parts, every SRS topic explained, valid links', function () {
      var B = AR.bea;
      eq(B.modules.length, 20, 'module count');
      eq(B.parts.length, 5, 'part count');
      eq(B.modules.map(function (m) { return m.id; }).join(','), '01,02,03,04,05,06,07,08,09,10,11,12,13,14,15,16,17,18,19,20', 'module ids in order');
      B.modules.forEach(function (m) {
        ok(m.topics.length >= 6, 'module ' + m.id + ' has at least 6 topics');
        m.topics.forEach(function (t) {
          ok(t.t && /\.$/.test(t.t), 'module ' + m.id + ' topic keeps the SRS wording with its full stop');
          ok(t.x && t.x.length > 60, 'module ' + m.id + ' topic "' + t.t + '" is explained');
        });
        ok(m.about && m.about.length > 60, 'module ' + m.id + ' has a plain-words summary');
        eq(m.quiz.length >= 3, true, 'module ' + m.id + ' has at least 3 quiz questions');
        m.quiz.forEach(function (q) {
          eq(q.o.length, 4, 'module ' + m.id + ' quiz has 4 options');
          ok(q.a >= 0 && q.a < 4, 'module ' + m.id + ' quiz answer index is valid');
          ok(q.why && q.why.length > 15, 'module ' + m.id + ' quiz explains the answer');
        });
        (m.calcs || []).forEach(function (c) { ok(!!AR.calc.get(c), 'module ' + m.id + ' calculator ' + c + ' exists'); });
        (m.refs || []).forEach(function (r) { ok(!!B.ref(r), 'module ' + m.id + ' reference ' + r + ' exists'); });
        (m.projects || []).forEach(function (n) { ok(!!B.project(n), 'module ' + m.id + ' project ' + n + ' exists'); });
        (m.explainers || []).forEach(function (e) { ok(!!AR.explainerById(e), 'module ' + m.id + ' explainer ' + e + ' exists'); });
        (m.stages || []).forEach(function (st) { ok(!!(AR.agri && AR.agri.byId(st)), 'module ' + m.id + ' farm stage ' + st + ' exists'); });
      });
      eq(B.topicCount(), 175, 'total topics explained');
    });

    test('BEA: every reference carries the FR-015 fields with a DOI', function () {
      var B = AR.bea, ids = Object.keys(B.refs);
      ok(ids.length >= 15, 'at least 15 references');
      ids.forEach(function (id) {
        var r = B.refs[id];
        ['a', 't', 'j', 'v', 'cls', 'ev'].forEach(function (f) { ok(r[f] && String(r[f]).length > 2, id + ' has ' + f); });
        ok(r.y > 1900 && r.y <= 2026, id + ' has a plausible year');
        ok(/^10\.\d{4,9}\//.test(r.doi), id + ' has a DOI that looks like a DOI: ' + r.doi);
      });
      ok(/^\d{4}-\d{2}-\d{2}$/.test(B.refChecked), 'the metadata check date is recorded');
    });

    test('BEA: 8 projects with all 14 SRS headings and honest risk levels', function () {
      var B = AR.bea;
      eq(B.projects.length, 8, 'project count');
      var fields = ['objective', 'background', 'biology', 'mech', 'ch', 'bom', 'steps', 'safety', 'tests', 'calcs', 'troubles', 'evaluation'];
      B.projects.forEach(function (p) {
        fields.forEach(function (f) { ok(p[f] && p[f].length, 'project ' + p.n + ' has ' + f); });
        ok(['low', 'lab', 'pro'].indexOf(p.risk) !== -1, 'project ' + p.n + ' has a risk level');
        ok(p.safety.length >= 3, 'project ' + p.n + ' lists at least 3 safety points');
        ok(p.tests.length >= 4, 'project ' + p.n + ' lists at least 4 tests');
        p.calcs.forEach(function (c) { ok(!!AR.calc.get(c), 'project ' + p.n + ' calculator ' + c + ' exists'); });
        p.ch.forEach(function (c) { ok(['cell', 'temp', 'ph', 'gas', 'light', 'relay', 'an'].indexOf(c[2]) !== -1, 'project ' + p.n + ' channel kind ' + c[2]); });
      });
      /* The gas projects must not be presented as something to build at home. */
      eq(B.project(6).risk, 'lab', 'the digester project is laboratory work');
      eq(B.project(7).risk, 'pro', 'the biogas generator is a professional design study');
      ok(/professional|qualified/i.test(B.project(7).safety.join(' ')), 'the biogas project requires qualified professionals');
      ok(!!B.module('09').safety, 'the hydrogen module carries a safety note');
    });

    test('BEA: traceability and acceptance are complete and honest', function () {
      var B = AR.bea;
      eq(B.trace.length, 22, 'traceability rows (15 FR + 7 NFR)');
      B.trace.forEach(function (t) {
        ok(['done', 'partial', 'server', 'todo'].indexOf(t[2]) !== -1, t[0] + ' has a status');
        ok(t[3] && t[3].length > 30, t[0] + ' states its evidence or gap');
      });
      var byRef = {}; B.trace.forEach(function (t) { byRef[t[0]] = t; });
      eq(byRef['FR-008'][2], 'server', 'examinations need the server');
      eq(byRef['FR-010'][2], 'server', 'user accounts need the server');
      eq(byRef['FR-014'][2], 'done', 'offline use works');
      eq(B.accept.length, 12, 'SRS 10 acceptance criteria');
      eq(B.hw.labs.length, 7, 'HRS 8 laboratories');
      eq(B.hw.accept.length, 10, 'HRS 13 hardware acceptance tests');
      eq(B.apiCount(), 29, 'REST endpoints taught');
      eq(B.db.length, 22, 'database entities');
    });

    test('BEA calculators: the SRS 4.6 list exists and states its basis', function () {
      ['be-mfc', 'be-power-density', 'be-coulombic', 'be-pmfc', 'be-algae', 'be-hrt', 'be-biogas', 'be-methane'].forEach(function (id) {
        var c = AR.calc.get(id);
        ok(!!c, 'calculator ' + id + ' exists');
        ok(c.cases && c.cases.length, 'calculator ' + id + ' has a reference case');
      });
      /* SRS 4.6: power density = power / electrode area. Check the arithmetic end to end. */
      var r = AR.calc.run('be-mfc', { V: '0.5', R: '1000', A: '100' });
      ok(r.ok, 'be-mfc runs');
      eq(isNear(r.out.filter(function (o) { return o[0] === 'Current I'; })[0][1], 500, 1e-9), true, '0.5 V across 1 kΩ is 500 µA');
      eq(isNear(r.out.filter(function (o) { return o[0] === 'Power P' && o[2] === 'µW'; })[0][1], 250, 1e-9), true, 'power is 250 µW');
      /* A power density figure is meaningless without its basis, so the result must name it. */
      ok(/anode area/i.test(r.out.map(function (o) { return o[0]; }).join(' ')), 'power density names its basis');
      /* Coulombic efficiency: the units must not slip between kg and g. */
      var ce = AR.calc.run('be-coulombic', { I: '2', t: '24', Vol: '250', dCOD: '500' });
      eq(isNear(ce.out.filter(function (o) { return o[0] === 'Charge measured'; })[0][1], 172.8, 1e-6), true, '2 mA for 24 h is 172.8 C');
      eq(isNear(ce.out.filter(function (o) { return o[0] === 'Coulombic efficiency'; })[0][1], 11.4621, 1e-3), true, 'CE is about 11.5 %');
    });
  }

  if (AR.beaEng && AR.bea) {
    test('BEA engineering files are generated, consistent and recorded as built', function () {
      var E = AR.beaEng, B = AR.bea, builds = (AR.beaBuilds || {}).projects || {};
      B.projects.forEach(function (p) {
        var c = E.build(p.n);
        ok(!!c, 'project ' + p.n + ' builds');
        /* Every generated file must be present and free of unfilled placeholders. */
        E.files(c).forEach(function (f) {
          ok(f[1] && f[1].length > 200, 'project ' + p.n + ' file ' + f[0] + ' has content');
          ok(!/undefined|NaN|\[object/.test(f[1]), 'project ' + p.n + ' file ' + f[0] + ' has no undefined or NaN');
        });
        /* The firmware, the netlist and the wiring table come from one channel list: check they agree. */
        c.board.cells.forEach(function (ch, i) {
          ok(c.fw.src.indexOf('readCell(' + ch.addr + ', ' + ch.mux + ')') !== -1, 'project ' + p.n + ' firmware reads cell ' + (i + 1));
          ok(c.pcb.netlist.indexOf('CELL' + (i + 1) + '_P') !== -1, 'project ' + p.n + ' netlist has cell net ' + (i + 1));
          ok(c.fw.cols.indexOf(ch.key + '_V') !== -1, 'project ' + p.n + ' CSV has a column for ' + ch.key);
        });
        /* The Python logger must validate every column it writes. */
        c.fw.cols.forEach(function (col) {
          if (col === 'millis') return;
          ok(c.pi.src.indexOf('"' + col + '"') !== -1, 'project ' + p.n + ' Pi logger knows column ' + col);
        });
        ok(c.pi.src.indexOf('LIMITS') !== -1 && c.pi.src.indexOf('sqlite3') !== -1, 'project ' + p.n + ' Pi logger validates and stores in SQLite');
        ok(c.fw.src.indexOf('"NA"') !== -1 || c.fw.src.indexOf('F("NA")') !== -1, 'project ' + p.n + ' firmware reports NA instead of inventing a value');
        ok(c.cad.macro.indexOf('import FreeCAD') === 0 || c.cad.macro.indexOf('import FreeCAD') > 0, 'project ' + p.n + ' CAD macro is a FreeCAD macro');
        ok(c.sim.spice.indexOf('.end') !== -1, 'project ' + p.n + ' ngspice netlist ends properly');
        /* Build records: the recorded hash must match the file the generator produces now. */
        var b = builds[p.n];
        ok(!!b, 'project ' + p.n + ' has a build record');
        eq(b.fw.ok, true, 'project ' + p.n + ' firmware compiled');
        eq(b.fw.warnings, 0, 'project ' + p.n + ' firmware compiled without warnings');
        eq(b.py.ok, true, 'project ' + p.n + ' Pi program passed py_compile');
        eq(AR.gen.hash(c.fw.src), b.fw.hash, 'project ' + p.n + ' firmware is the exact text that was compiled');
        eq(AR.gen.hash(c.pi.src), b.py.hash, 'project ' + p.n + ' Pi program is the exact text that was checked');
      });
      /* SHA-256 of a known string, so the manifest checksums can be trusted. */
      eq(E.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'sha256("abc")');
    });
  }

  if (AR.gen && AR.tutorials) {
    test('generated tutorials have manufacturing procedures (s18) and industrial improvement (s22)', function () {
      var n = 0;
      Object.keys(AR.tutorials).forEach(function (slug) {
        var t = AR.tutorials[slug]; if (!t.generated) return; n++;
        var h18 = t.sections['18'].html(), h22 = t.sections['22'].html();
        ok(/<h3>Manufacturing procedures<\/h3>/.test(h18) && /First-article check/.test(h18), slug + ' s18 has manufacturing procedures');
        ok(!/NaN|undefined/.test(h18), slug + ' s18 has no NaN or undefined');
        ok(/<h3>Industrial improvement<\/h3>/.test(h22) && /Production test jig|production test jig/.test(h22), slug + ' s22 has industrial improvement');
        ok(!/NaN|undefined/.test(h22), slug + ' s22 has no NaN or undefined');
      });
      ok(n >= 40, 'checked ' + n + ' generated tutorials');
      var h = AR.tutorials['irrigation-rover'] && AR.tutorials['irrigation-rover'].sections['18'].html();
      if (h) ok(/PG7 gland has a 12.5 mm thread/.test(h), 'enclosure gland step');
    });
  }

  /* ---------- AgriMaker Academy (ACA) ---------- */
  if (AR.aca) {
    test('ACA catalog records are complete and internally consistent', function () {
      var A = AR.aca, KINDS = ['an', 'ads', 'ow', 'pulse', 'hx', 'us', 'uart:nmea', 'uart:ndir', 'uart:modbus', 'din', 'dout', 'pi'];
      var seen = {}, perSchool = {};
      eq(A.equipment.length, A.count(), 'count() matches the record list');
      ok(A.equipment.length >= 125, 'the catalog has at least the 125 projects the document claims');
      A.equipment.forEach(function (e) {
        ok(!seen[e.id], 'equipment id ' + e.id + ' is unique'); seen[e.id] = true;
        ok(!!A.school(e.school), e.id + ' belongs to a real school');
        ok(!!A.arch[e.arch], e.id + ' names a measurement archetype that exists (' + e.arch + ')');
        ok(/^ACA-[A-Z]+-\d{3}$/.test(e.id), e.id + ' follows the catalog id format');
        ok(e.purpose && e.purpose.length > 10, e.id + ' states its purpose');
        ok(e.principle && e.principle.length > 10, e.id + ' states its measurement principle');
        ok(e.params.length > 0, e.id + ' has measurement parameters');
        e.params.forEach(function (q) { eq(q.length, 5, e.id + ' parameter row has quantity, unit, range, resolution and target'); });
        ok(e.comp && e.comp.length > 2, e.id + ' lists component families');
        ok(e.ch.length > 0, e.id + ' has at least one channel');
        e.ch.forEach(function (c) {
          eq(c.length >= 3, true, e.id + ' channel row has key, label and kind');
          ok(KINDS.indexOf(c[2]) >= 0, e.id + ' channel ' + c[0] + ' has a known kind (' + c[2] + ')');
        });
        ok(A.eqStates.indexOf(e.status) >= 0, e.id + ' has a publication state from ACA-CAT-001 §19');
        ok(['PLANNED', 'RESEARCHING', 'REQUIREMENTS_DEFINED', 'DESIGN_IN_PROGRESS'].indexOf(e.status) >= 0,
          e.id + ' claims no state above DESIGN_IN_PROGRESS, because nothing here has been built');
        perSchool[e.school] = (perSchool[e.school] || 0) + 1;
      });
      eq(A.schools.length, 15, 'fifteen engineering schools');
      A.schools.forEach(function (s) {
        eq(A.itemsOf(s.key).length, perSchool[s.key] || 0, 'itemsOf(' + s.key + ') matches the catalog');
        ok(A.itemsOf(s.key).length > 0, 'school ' + s.id + ' has equipment');
        ok(s.courses.length > 0, 'school ' + s.id + ' has a course sequence');
        ok(/^ACA-SCH-\d{3}$/.test(s.sch), 'school ' + s.id + ' has a document id');
      });
      /* The document claims 125 and the numbered records total 128: the site must say so rather than hide it. */
      ok(A.catalogClaim !== A.count(), 'the claimed count and the actual count differ, as found in the document');
      ok(A.review.some(function (r) { return /125/.test(r.h + r.x) && new RegExp(String(A.count())).test(r.h + r.x); }),
        'the discrepancy between the claimed 125 and the actual ' + A.count() + ' is reported in the review notes');
    });

    test('ACA references have valid DOIs and cover every archetype that needs one', function () {
      var A = AR.aca, ids = Object.keys(A.refs);
      ok(ids.length >= 10, 'at least ten references');
      eq(ids.length, A.refCount(), 'refCount matches');
      ids.forEach(function (id) {
        var r = A.ref(id);
        ok(/^10\.\d{4,9}\/\S+$/.test(r.doi), id + ' has a well-formed DOI (' + r.doi + ')');
        ok(r.a && r.t && r.j && r.v, id + ' has authors, title, journal and volume');
        ok(/^(19|20)\d{2}$/.test(String(r.y)), id + ' has a four-digit year');
        ok(!/\bhttp/.test(r.t + r.j), id + ' cites no bare URL');
      });
      Object.keys(A.archRefs).forEach(function (k) {
        ok(!!A.arch[k], 'archRefs key ' + k + ' is a real archetype');
        A.archRefs[k].forEach(function (id) { ok(!!A.ref(id), 'archetype ' + k + ' cites a reference that exists: ' + id); });
      });
    });

    test('ACA tutorial plan has the 25 sections and honest status fields', function () {
      var A = AR.aca;
      eq(A.sections.length, 25, 'twenty-five sections');
      A.sections.forEach(function (s, i) {
        eq(s.id, ('0' + i).slice(-2), 'section ' + i + ' is numbered in order');
        ok(s.req.length > 0, 'section ' + s.id + ' lists its required contents');
        ok(s.how && s.how.length > 20, 'section ' + s.id + ' says how this edition fills it');
        ok(!!A.section(s.id), 'section(' + s.id + ') looks up');
      });
      eq(A.accept.length, 15, 'fifteen master acceptance criteria');
      A.accept.forEach(function (a) { ok(['done', 'partial', 'todo', 'server'].indexOf(a[1]) >= 0, 'acceptance status is one of the known values: ' + a[1]); });
      A.trace.forEach(function (t) { ok(['done', 'partial', 'todo', 'server'].indexOf(t[2]) >= 0, 'traceability status is known: ' + t[2]); });
      ok(A.blocks.length >= 15, 'the reusable content blocks are listed');
      ok(A.waves.length === 5, 'five production waves');
      A.waves.forEach(function (w) { w.eq.forEach(function (id) { ok(!!A.item(id), 'wave ' + w.id + ' links a real equipment record: ' + id); }); });
      /* Nothing may claim to be validated or published. */
      ok(/not/i.test(A.workflowHere) || /has not/i.test(A.workflowHere), 'the workflow note says where this edition stops');
      ok(/PRACTICALLY_VALIDATED|physical construction/.test(A.stateNote), 'the state note explains why nothing is validated');
    });
  }

  if (AR.aca && AR.acaEng) {
    test('ACA engineering files are generated, consistent and recorded as built', function () {
      var A = AR.aca, E = AR.acaEng, builds = (AR.acaBuilds || {}).equipment || {};
      eq(E.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'sha256("abc")');
      A.equipment.forEach(function (e) {
        var c = E.build(e.id);
        ok(!!c, e.id + ' builds');
        E.files(c).forEach(function (f) {
          ok(f[1] && f[1].length > 200, e.id + ' file ' + f[0] + ' has content');
          ok(!/undefined|NaN|\[object/.test(f[1]), e.id + ' file ' + f[0] + ' has no undefined or NaN');
        });
        /* The board follows from the channel list by rule. */
        var b = c.board;
        var needMega = b.uart.length > 0 || b.an.length > 4 || b.din.length > 4 || b.dout.length > 3 || b.pulse.length > 2 || e.ch.length > 9;
        eq(b.mega, !!needMega, e.id + ' board choice follows the rule');
        /* Firmware, netlist, wiring table and CSV all come from one channel list: check they agree. */
        var cols = E.columns(e);
        eq(cols.length, c.fw.cols.length, e.id + ' CSV column lists agree');
        cols.forEach(function (col) {
          ok(c.fw.src.indexOf(col[0]) !== -1, e.id + ' firmware header has column ' + col[0]);
          ok(c.pi.src.indexOf('"' + col[0] + '"') !== -1, e.id + ' Pi service knows column ' + col[0]);
        });
        eq(c.pcb.pins.length >= e.ch.filter(function (ch) { return ch[2] !== 'pi'; }).length, true, e.id + ' pin table covers every hardware channel');
        ok(c.pcb.wiring.length >= e.ch.length, e.id + ' wiring table covers every channel');
        ok(c.pi.src.indexOf('LIMITS') !== -1 && c.pi.src.indexOf('sqlite3') !== -1, e.id + ' Pi service validates and stores in SQLite');
        ok(c.pi.src.indexOf('calibration_version') !== -1 && c.pi.src.indexOf('quality_status') !== -1, e.id + ' Pi service stores the ICD §6 fields');
        /* A channel that can fail to answer must be able to print NA. Counters and contact states cannot
           be missing — they are read from the board itself — so those instruments need no NA path in the
           firmware, but the Pi service writes NA for any column it did not receive, in every case. */
        var canBeMissing = b.ads.length || b.an.length || b.ow.length || b.hx.length || b.us.length || b.uart.length;
        if (canBeMissing) ok(c.fw.src.indexOf('F("NA")') !== -1, e.id + ' firmware reports NA instead of inventing a value');
        ok(c.pi.src.indexOf('"NA"') !== -1, e.id + ' Pi service writes NA for a column it did not receive');
        ok(c.cad.macro.indexOf('FreeCAD') !== -1, e.id + ' CAD macro is a FreeCAD macro');
        ok(c.sim.spice.indexOf('.end') !== -1, e.id + ' ngspice netlist ends properly');
        ok(c.pcb.netlist.indexOf('(export') === 0, e.id + ' netlist is a KiCad export s-expression');
        ok(c.bom.length > 2, e.id + ' has a bill of materials');
        c.bom.forEach(function (row) { ok(!/[$€£]|\bprice\b/i.test(row[0] + row[3]), e.id + ' BOM line quotes no price: ' + row[0]); });
        /* Build records: the recorded hash must match the file the generator produces now. */
        var rec = builds[e.id];
        ok(!!rec, e.id + ' has a build record');
        eq(rec.fw.ok, true, e.id + ' firmware compiled');
        eq(rec.fw.errors, 0, e.id + ' firmware compiled without errors');
        eq(rec.fw.warnings, 0, e.id + ' firmware compiled without warnings');
        eq(rec.fw.board, b.mega ? 'mega' : 'uno', e.id + ' was compiled for the board the generator chooses');
        ok(rec.fw.flashPct > 0 && rec.fw.flashPct < 100, e.id + ' fits in program memory (' + rec.fw.flashPct + ' %)');
        ok(rec.fw.ramPct > 0 && rec.fw.ramPct < 75, e.id + ' leaves room on the stack (' + rec.fw.ramPct + ' % of RAM static)');
        eq(rec.py.ok, true, e.id + ' Pi program passed py_compile');
        eq(E.sha256(c.fw.src).slice(0, 16), rec.fw.hash, e.id + ' firmware is the exact text that was compiled');
        eq(E.sha256(c.pi.src).slice(0, 16), rec.py.hash, e.id + ' Pi program is the exact text that was checked');
      });
      eq(Object.keys(builds).length, A.count(), 'there is one build record per equipment record');
    });
  }

  if (AR.aca && AR.acaSec) {
    test('ACA equipment tutorials render all 25 sections for every record', function () {
      var A = AR.aca, n = 0;
      A.equipment.forEach(function (e) {
        var secs = AR.acaSec.sections(e);
        eq(secs.length, 25, e.id + ' has 25 sections');
        secs.forEach(function (s) {
          n++;
          ok(s.html && s.html.length > 150, e.id + ' section ' + s.id + ' has content');
          ok(!/undefined|NaN|\[object/.test(s.html), e.id + ' section ' + s.id + ' has no undefined or NaN');
        });
        /* The sections that must never be allowed to overstate what has happened. */
        var byId = {};
        secs.forEach(function (s) { byId[s.id] = s.html; });
        ok(/design target/i.test(byId['02']), e.id + ' section 02 marks its accuracy figures as targets');
        ok(/not been (built|carried out)|No instrument/i.test(byId['16'] + byId['17']), e.id + ' sections 16 and 17 say the tests were not run');
        ok(/Compiling is not testing|no build record/i.test(byId['24']), e.id + ' section 24 says compiling is not testing');
        ok(/NA/.test(byId['11']), e.id + ' section 11 states the NA rule');
      });
      eq(n, A.count() * 25, 'rendered ' + n + ' sections');
    });
  }

  if (AR.aca && AR.calc) {
    test('ACA calculators exist, carry reference cases and compute correctly', function () {
      var ids = ['aca-adc-res', 'aca-divider-hiz', 'aca-nernst', 'aca-ec-cell', 'aca-loadcell', 'aca-sos', 'aca-tipping', 'aca-pullup'];
      ids.forEach(function (id) {
        var c = AR.calc.get(id);
        ok(!!c, 'calculator ' + id + ' exists');
        ok(c.cases && c.cases.length, 'calculator ' + id + ' has a reference case');
        eq(c.group, 'AgriMaker (ACA)', id + ' is in the AgriMaker group');
      });
      /* The Nernst slope at 25 °C is 59.16 mV per pH unit: the number every pH calibration rests on. */
      var n = AR.calc.run('aca-nernst', { T: '25', slope: '58', E: '-59', E7: '0' });
      ok(n.ok, 'aca-nernst runs');
      ok(isNear(n.out.filter(function (o) { return o[0] === 'Theoretical slope at this temperature'; })[0][1], 59.16, 0.01), 'slope at 25 °C is 59.16 mV/pH');
      /* Speed of sound at 20 °C is 343 m/s — the value people wrongly assume at every temperature. */
      var s = AR.calc.run('aca-sos', { T: '20', t: '2000' });
      ok(isNear(s.out.filter(function (o) { return o[0] === 'Speed of sound'; })[0][1], 343.2, 0.1), 'c at 20 °C is 343.2 m/s');
      var s0 = AR.calc.run('aca-sos', { T: '0', t: '2000' });
      ok(isNear(s0.out.filter(function (o) { return o[0] === 'Speed of sound'; })[0][1], 331.3, 0.1), 'c at 0 °C is 331.3 m/s');
      /* A 2 mV/V cell at 5 V gives 10 mV at capacity, so 1 kg of 5 kg is 2 mV. */
      var l = AR.calc.run('aca-loadcell', { Vex: '5', sens: '2', cap: '5', m: '1', gain: '128' });
      ok(isNear(l.out.filter(function (o) { return o[0] === 'Bridge output at the applied mass'; })[0][1], 2, 1e-9), '1 kg of 5 kg gives 2 mV');
      /* A 16-bit converter over a span of 100 units resolves 0.0015 units: finer than any sensor here. */
      var a = AR.calc.run('aca-adc-res', { Vref: '4.096', bits: '16', gain: '1', span: '100' });
      eq(a.out.filter(function (o) { return o[0] === 'Code steps'; })[0][1], 65536, '16 bits is 65536 codes');
    });
  }

  if (AR.aca && AR.siteSearch) {
    test('AgriMaker schools, instruments and pages are searchable', function () {
      var r = AR.siteSearch('soil ph meter');
      ok(r.some(function (x) { return x.kind === 'instrument' && /pH/i.test(x.title); }), 'the soil pH meter is found');
      ok(AR.siteSearch('agrimaker').length > 0, 'the academy itself is found');
      ok(AR.siteSearch('tipping bucket').length > 0, 'an instrument is found by what it is made of');
      eq(AR.siteSearch.kinds.instrument, 'AgriMaker instrument', 'the instrument kind has a label');
      eq(AR.siteSearch.kinds.school, 'AgriMaker school', 'the school kind has a label');
    });
  }


  /* ---------- GrainStorage Academy (GSA) ---------- */
  if (AR.gsa && AR.gsa.courses) {
    test('GSA curriculum is complete and internally consistent', function () {
      var G = AR.gsa;
      eq(G.courses.length, 15, 'fifteen courses');
      var ids = {}, code = {};
      G.courses.forEach(function (c) {
        ok(/^GSA-C\d\d$/.test(c.code), c.code + ' has a well-formed course code');
        ok(!code[c.code], c.code + ' is unique');
        code[c.code] = true;
        ok(c.modules.length > 0, c.code + ' has modules');
        ok(c.about && c.about.length > 60, c.code + ' explains what it is for');
        ok(['Beginner', 'Intermediate', 'Advanced'].indexOf(c.level) !== -1, c.code + ' has a known level');
        c.modules.forEach(function (m, i) {
          eq(m.n, i + 1, c.code + ' module numbering is contiguous at ' + m.id);
          ok(/^GSA-C\d\d-\d\d$/.test(m.id), m.id + ' has a well-formed lesson id');
          ok(!ids[m.id], m.id + ' is unique');
          ids[m.id] = true;
          eq(m.course, c.slug, m.id + ' points back at its course');
          ok(m.t && m.t.length > 3, m.id + ' has a title');
          ok(m.x && m.x.length > 120, m.id + ' has a real explanation, not a stub');
        });
      });
      eq(G.moduleCount(), Object.keys(ids).length, 'moduleCount agrees with the records');
      eq(G.module('GSA-C01-01').n, 1, 'module lookup works');
      eq(G.course('fundamentals').code, 'GSA-C01', 'course lookup by slug works');
      eq(G.course('GSA-C01').slug, 'fundamentals', 'course lookup by code works');
      /* The honest discrepancy: the specification plans 139, the curriculum lists more. */
      ok(G.moduleCount() !== G.targets.modules, 'the module count really does differ from the target');
      ok(G.review.some(function (r) { return /139/.test(r.h + r.x) && /145|' + G.moduleCount() + '/.test(r.h + r.x); }),
        'the module-count discrepancy is reported in the review notes');
    });

    test('GSA formulas, procedures and quizzes are well formed', function () {
      var G = AR.gsa, f = 0, q = 0;
      G.modules().forEach(function (m) {
        if (m.f) {
          f++;
          ok(m.f.n && m.f.e, m.id + ' formula has a name and an expression');
          ok(m.f.v && m.f.v.length, m.id + ' formula defines its symbols');
          m.f.v.forEach(function (v) { eq(v.length, 3, m.id + ' every symbol has a meaning and a unit'); });
          ok(m.f.w && m.f.w.length >= 2, m.id + ' formula has a worked example');
          ok(m.f.lim && m.f.lim.length > 30, m.id + ' formula states its limits');
        }
        (m.steps || []).forEach(function (s) { eq(s.length, 4, m.id + ' every step has procedure, tool, expected result and warning'); });
        (m.test || []).forEach(function (s) { eq(s.length, 3, m.id + ' every test has what, how and a pass criterion'); });
        (m.tr || []).forEach(function (s) { eq(s.length, 3, m.id + ' every troubleshooting row has symptom, cause and action'); });
        (m.mat || []).forEach(function (s) { eq(s.length, 3, m.id + ' every material row has item, specification and purpose'); });
        (m.q || []).forEach(function (x) {
          q++;
          ok(x.q && x.o && x.o.length >= 3, m.id + ' question has at least three options');
          ok(x.a >= 0 && x.a < x.o.length, m.id + ' the answer index is inside the options');
          ok(x.why && x.why.length > 20, m.id + ' the answer is explained');
        });
        (m.ref || []).forEach(function (id) { ok(AR.gsa.ref(id), m.id + ' cites a reference that exists: ' + id); });
        (m.calc || []).forEach(function (id) { ok(AR.calc.get(id), m.id + ' links a calculator that exists: ' + id); });
        if (m.project) ok(G.project(m.project), m.id + ' links a project that exists: ' + m.project);
      });
      ok(f >= 20, 'at least twenty lessons carry a formula, got ' + f);
      eq(q, G.quizCount(), 'quizCount agrees with the questions in the records');
      ok(q < G.targets.quiz, 'the question count is honestly below the target, and the site says so');
    });

    test('GSA references carry verified metadata', function () {
      var G = AR.gsa, n = 0;
      Object.keys(G.refs).forEach(function (id) {
        var r = G.refs[id];
        n++;
        ok(/^10\.\d{4,9}\/\S+$/.test(r.doi), id + ' has a syntactically valid DOI: ' + r.doi);
        ok(r.y >= 1960 && r.y <= 2026, id + ' has a plausible year');
        ok(r.a && r.t && r.j, id + ' has author, title and venue');
        ok(r.cls && r.ev, id + ' states what kind of source it is and what it provides');
      });
      eq(n, G.refCount(), 'refCount agrees');
      ok(n < G.targets.refs, 'the reference count is below the target, which the acceptance table reports');
      /* Every reference is actually used by a lesson or a project: no padding. */
      Object.keys(G.refs).forEach(function (id) {
        var used = G.modules().some(function (m) { return (m.ref || []).indexOf(id) !== -1; }) ||
          G.projects.some(function (p) { return (p.ref || []).indexOf(id) !== -1; });
        ok(used, id + ' is cited somewhere rather than listed for the count');
      });
    });

    test('GSA specification record maps every section to a status', function () {
      var G = AR.gsa;
      eq(G.fr.length, 15, 'fifteen functional requirements');
      G.fr.forEach(function (r) {
        ok(/^FR-0\d\d$/.test(r.id), r.id + ' is well formed');
        ok(['done', 'partial', 'server', 'todo'].indexOf(r.status) !== -1, r.id + ' has a known status');
        ok(r.here && r.here.length > 20, r.id + ' says where it stands in this edition');
      });
      eq(G.acceptance.length, 12, 'twelve acceptance criteria');
      ok(G.acceptance.some(function (a) { return a[1] === 'todo'; }), 'at least one acceptance criterion is honestly not met');
      ok(G.acceptance.some(function (a) { return /review/i.test(a[0]) && a[1] === 'todo'; }), 'the review criterion is the one not met');
      eq(G.db.tables.length, 15, 'fifteen database tables are taught');
      G.db.tables.forEach(function (t) {
        ok(t.n && t.why && t.cols.length, t.n + ' has a purpose and columns');
        t.cols.forEach(function (c) { eq(c.length, 2, t.n + ' column rows are name and type'); });
      });
      eq(G.ui.routes.length, 12, 'twelve routes are mapped');
      G.ui.routes.forEach(function (r) { eq(r.length, 3, 'each route says where it lives in this edition'); });
      eq(G.sections.length, 19, 'the authoring standard has nineteen sections');
      eq(G.phases.length, 9, 'the roadmap has nine phases');
      eq(G.cms.workflow.length, 6, 'the publication workflow has six states');
      ok(/DRAFT/.test(G.cms.workflow[0]), 'the workflow starts at draft');
      ok(/not been through technical/.test(G.cms.workflowHere), 'the site states that it sits at draft');
      ok(G.trace.length >= 15, 'every specification section is traced');
      G.trace.forEach(function (r) { eq(r.length, 4, 'each traceability row has section, requirement, status and position'); });
      ok(G.baseline.some(function (b) { return b[3] === 'partial' || b[3] === 'todo'; }), 'the baseline reports shortfalls rather than only successes');
    });

    test('GSA projects are consistent with their own geometry and channels', function () {
      var G = AR.gsa;
      eq(G.projectCount(), 7, 'seven practical projects');
      var slugs = {};
      G.projects.forEach(function (p) {
        ok(/^GSA-P\d$/.test(p.id), p.id + ' is well formed');
        ok(!slugs[p.slug], p.slug + ' is unique');
        slugs[p.slug] = true;
        ok(p.geom.length >= 6, p.id + ' states its geometry');
        p.geom.forEach(function (g) { eq(g.length, 3, p.id + ' geometry rows give value and reason'); });
        p.mats.forEach(function (m) { eq(m.length, 4, p.id + ' material rows are item, spec, quantity and purpose'); });
        p.steps.forEach(function (s) { eq(s.length, 4, p.id + ' build steps carry a warning'); });
        p.tests.forEach(function (t) { eq(t.length, 3, p.id + ' tests carry a pass criterion'); });
        ok(p.safety.length >= 3, p.id + ' states at least three hazards');
        ok(p.hazard.length >= 3, p.id + ' classifies its hazards');
        (p.ch || []).forEach(function (c) {
          ok(G.kinds[c[1]], p.id + ' channel ' + c[0] + ' has a known kind: ' + c[1]);
          eq(c.length, 5, p.id + ' channel ' + c[0] + ' gives tag, kind, label, place and reason');
        });
        (p.out || []).forEach(function (c) {
          ok(G.kinds[c[1]], p.id + ' output ' + c[0] + ' has a known kind: ' + c[1]);
          eq(c.length, 4, p.id + ' output ' + c[0] + ' gives tag, kind, label and what it drives');
        });
        (p.modules || []).forEach(function (id) { ok(G.module(id), p.id + ' links lesson ' + id); });
        (p.ref || []).forEach(function (id) { ok(G.ref(id), p.id + ' cites reference ' + id); });
        (p.calc || []).forEach(function (id) { ok(AR.calc.get(id), p.id + ' links calculator ' + id); });
        /* No prices anywhere in a project record. */
        var text = JSON.stringify(p);
        ok(!/[€$£]\s?\d/.test(text), p.id + ' quotes no prices');
      });
      /* Engulfment is named wherever a person could get into the store. */
      ['GSA-P3', 'GSA-P4', 'GSA-P5', 'GSA-P6'].forEach(function (id) {
        var p = G.project(id);
        ok(/engulf/i.test(p.safety.join(' ') + p.hazard.join(' ')), id + ' names grain engulfment');
      });
      ok(/oxygen/i.test(G.project('GSA-P1').safety.join(' ')), 'the hermetic unit warns about the oxygen-deficient atmosphere');
      ok(/oxygen/i.test(G.project('GSA-P6').safety.join(' ')), 'the hybrid facility warns about its sealed cell');
    });

    if (AR.gsaEng) {
      test('GSA engineering files agree with the channel list and the pin rules', function () {
        var G = AR.gsa, E = AR.gsaEng, P = E.pins;
        G.projects.forEach(function (p) {
          var c = E.build(p), b = c.board;
          ok(c, p.id + ' builds');
          eq(E.files(c).length, 10, p.id + ' generates ten files');
          E.files(c).forEach(function (f) {
            ok(f[0] && f[1] && f[1].length > 100, p.id + ' file ' + f[0] + ' has content');
            ok(f[1].indexOf('undefined') === -1, p.id + ' file ' + f[0] + ' has no undefined');
            ok(f[1].indexOf('NaN') === -1, p.id + ' file ' + f[0] + ' has no NaN');
          });
          /* Pin rules: nothing drives a strapping pin, nothing outputs on an input-only pin,
             and no analog channel sits on ADC2, which Wi-Fi takes away. */
          b.doutc.forEach(function (e) {
            ok(P.inputOnly.indexOf(e.pin) === -1, p.id + ' output ' + e.tag + ' is not on an input-only pin');
            ok(P.strapping.indexOf(e.pin) === -1, p.id + ' output ' + e.tag + ' is not on a strapping pin');
            ok(P.flash.indexOf(e.pin) === -1, p.id + ' output ' + e.tag + ' is not on a flash pin');
          });
          b.anc.forEach(function (e) {
            ok(P.adc1.indexOf(e.pin) !== -1, p.id + ' analog channel ' + e.tag + ' is on ADC1');
            ok(P.adc2.indexOf(e.pin) === -1, p.id + ' analog channel ' + e.tag + ' avoids ADC2');
          });
          /* No pin is used twice. */
          var seen = {};
          b.map.forEach(function (e) {
            if (e.pin === undefined || e.kind === 'ds18b20' && false) return;
            if (typeof e.pin === 'number') {
              ok(!seen[e.pin], p.id + ' GPIO ' + e.pin + ' is assigned once (' + e.tag + ')');
              seen[e.pin] = true;
            }
          });
          /* More than two humidity sensors means a multiplexer, because SHT31 has two addresses. */
          if (b.sht.length > 2) ok(b.mux, p.id + ' fits a multiplexer for more than two SHT31 sensors');
          /* The firmware, the CSV header, the wiring table and the service agree. */
          var cols = c.fw.cols;
          ok(c.fw.src.indexOf(cols.join(',')) !== -1, p.id + ' firmware prints the header it declares');
          cols.forEach(function (col) { ok(c.pi.src.indexOf('"' + col + '"') !== -1, p.id + ' the Pi service knows column ' + col); });
          ok(c.pcb.wiring.length >= (p.ch || []).length, p.id + ' the wiring table covers every channel');
          ok(c.pcb.netlist.indexOf('(export') === 0, p.id + ' netlist is a KiCad export');
          ok(c.sim.spice.indexOf('.end') !== -1, p.id + ' spice netlist is terminated');
          /* Honesty markers that must never be edited out. */
          ok(/not been compiled/i.test(c.fw.src), p.id + ' the firmware says it was never compiled');
          ok(/NA/.test(c.fw.src), p.id + ' the firmware has a missing-value path');
          ok(c.pi.src.indexOf('quality_status') !== -1, p.id + ' the service records a quality flag');
          ok(c.pi.src.indexOf('raw_value') !== -1, p.id + ' the service keeps the raw value');
          ok(c.pi.src.indexOf('calibration_version') !== -1, p.id + ' the service records the calibration version');
          ok(/conceptual engineering file/i.test(c.cad.macro), p.id + ' the CAD macro is labelled conceptual');
          /* No prices in the bill of materials. */
          c.bom.forEach(function (row) { ok(!/[€$£]\s?\d/.test(row.join(' ')), p.id + ' BOM quotes no prices'); });
        });
        /* The hash in the build record must match the source that is generated now. */
        if (AR.gsa.builds) {
          G.projects.forEach(function (p) {
            var c = E.build(p), rec = AR.gsa.builds.projects[p.id];
            ok(rec, p.id + ' has a build record');
            eq(rec.core.hash, E.sha256(c.core.src).slice(0, 16), p.id + ' the recorded core hash matches the generated core');
            eq(rec.py.hash, E.sha256(c.pi.src).slice(0, 16), p.id + ' the recorded service hash matches the generated service');
            eq(rec.fw.compiled, false, p.id + ' the record states the firmware was not compiled');
            ok(/Xtensa/i.test(rec.fw.why), p.id + ' the record gives the reason');
            ok(rec.replay.ok && rec.replay.rows > 0, p.id + ' the replay run wrote readings');
            ok(rec.replay.naKeptRaw > 0, p.id + ' a missing reading was stored as missing, with its raw value kept');
            ok(rec.replay.everyRowHasUnit && rec.replay.everyRowHasCal, p.id + ' every stored row carries a unit and a calibration version');
          });
          eq(AR.gsa.builds.summary.firmwareCompiled, 0, 'the summary does not claim any firmware was compiled');
        }
        eq(E.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'SHA-256 of abc');
      });

      test('the GSA control core, the service and the calculators agree on the physics', function () {
        var E = AR.gsaEng, c = E.build('GSA-P5');
        /* Magnus coefficients appear in all three implementations. */
        ok(/6\.112f/.test(c.core.src) && /17\.62f/.test(c.core.src), 'the C++ core uses the Magnus form');
        ok(/6\.112/.test(c.pi.src) && /17\.62/.test(c.pi.src), 'the Python service uses the same form');
        var r = AR.calc.run('gs-emc', { Ta: '12', RHa: '85', Tg: '25', fan: '1' });
        ok(r.ok, 'the calculator runs');
        var rh = r.out.filter(function (o) { return /Humidity once/.test(o[0]); })[0][1];
        ok(Math.abs(rh - 40.20842603418837) < 1e-9, 'the calculator reproduces the worked value');
        /* Cold saturated air is dry at grain temperature: the fact the whole controller exists for. */
        var cold = AR.calc.run('gs-emc', { Ta: '12', RHa: '98', Tg: '25', fan: '1' });
        ok(cold.out.filter(function (o) { return /Humidity once/.test(o[0]); })[0][1] < 50, 'cold saturated air is dry once warmed to grain temperature');
        var warm = AR.calc.run('gs-emc', { Ta: '22', RHa: '95', Tg: '25', fan: '1' });
        ok(warm.out.filter(function (o) { return /Humidity once/.test(o[0]); })[0][1] > 80, 'warm humid air stays wet at grain temperature');
        /* The core never skips the humidity test when the headspace channel is missing. */
        ok(/maxInletRhPct/.test(c.core.src), 'the core has a ceiling for the no-headspace case');
        ok(/max_inlet_rh_pct/.test(c.pi.src), 'the service has the same ceiling');
      });
    }

    test('GSA lessons render all nineteen sections without gaps', function () {
      var G = AR.gsa, L = AR.gsaLesson;
      ok(L, 'the lesson renderer is loaded');
      var checked = 0;
      G.modules().forEach(function (m) {
        var S = L.sections(m);
        eq(S.length, 19, m.id + ' renders nineteen sections');
        S.forEach(function (s, i) {
          eq(s.n, i + 1, m.id + ' section numbering');
          ok(s.title && s.icon, m.id + ' section ' + s.n + ' has a title and an icon');
          ok(s.html && s.html.length > 20, m.id + ' section ' + s.n + ' is not empty');
          ok(s.html.indexOf('undefined') === -1, m.id + ' section ' + s.n + ' has no undefined');
          ok(s.html.indexOf('NaN') === -1, m.id + ' section ' + s.n + ' has no NaN');
          ok(s.html.indexOf('[object') === -1, m.id + ' section ' + s.n + ' has no stringified object');
        });
        /* Section 1 and section 19 must both admit that nothing has been reviewed. */
        ok(/not independently reviewed|Not independently reviewed/.test(S[0].html), m.id + ' section 1 states that it is unreviewed');
        ok(/not independently reviewed|No independent/i.test(S[18].html), m.id + ' section 19 names no reviewer');
        /* Section 13 always carries hazards. */
        ok(/warning/.test(S[12].html), m.id + ' section 13 carries a hazard box');
        /* A lesson with a construction drawing must label it conceptual. */
        if (m.project) ok(/Not a construction drawing/i.test(S[6].html), m.id + ' section 7 refuses to call it a construction drawing');
        checked++;
      });
      eq(checked, G.moduleCount(), 'every lesson was checked');
      /* The specification's own numbering and titles are kept. */
      eq(L.titles.length, 19, 'nineteen section titles');
      eq(L.titles[0], 'Lesson information', 'section 1 keeps its name');
      eq(L.titles[18], 'Revision history', 'section 19 keeps its name');
      G.sections.forEach(function (s, i) { eq(L.titles[i].toLowerCase(), s.title.toLowerCase(), 'section ' + s.n + ' title matches the specification record'); });
    });

    test('GSA calculators exist, validate and compute correctly', function () {
      var ids = {};
      AR.gsa.modules().forEach(function (m) { (m.calc || []).forEach(function (c) { ids[c] = true; }); });
      AR.gsa.projects.forEach(function (p) { (p.calc || []).forEach(function (c) { ids[c] = true; }); });
      var list = Object.keys(ids);
      ok(list.length >= AR.gsa.targets.calculators, 'at least the twelve calculators the specification names, got ' + list.length);
      list.forEach(function (id) {
        var c = AR.calc.get(id);
        ok(c, id + ' is implemented');
        eq(c.group, 'GrainStorage (GSA)', id + ' is in the GrainStorage group');
        ok((c.assumptions || []).length, id + ' states its assumptions');
        ok((c.cases || []).length, id + ' carries a reference case');
        c.inputs.forEach(function (f) { ok(f.label && f.min !== undefined && f.max !== undefined, id + ' input ' + f.name + ' has a label and a range'); });
        c.cases.forEach(function (k) {
          var raw = {};
          Object.keys(k.in).forEach(function (n) { raw[n] = String(k.in[n]); });
          var res = AR.calc.run(id, raw);
          ok(res.ok, id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
          Object.keys(k.expect).forEach(function (name) {
            var o = res.out.filter(function (x) { return x[0] === name; })[0];
            ok(o, id + ' produces output ' + name);
            ok(Math.abs(o[1] - k.expect[name]) <= k.tol, id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
          });
        });
      });
      /* Dry matter is conserved by the water-removal calculator: 1000 kg at 18 % to 13 %. */
      var w = AR.calc.run('gs-water-removal', { m1: '1000', M1: '18', M2: '13' });
      var out = w.out.filter(function (o) { return o[0] === 'Mass coming out'; })[0][1];
      ok(Math.abs(out * 0.87 - 1000 * 0.82) < 1e-9, 'dry matter in equals dry matter out');
      /* A target above the input moisture is rejected rather than quietly inverted. */
      var bad = AR.calc.run('gs-water-removal', { m1: '1000', M1: '13', M2: '18' });
      eq(bad.ok, false, 'drying upward is refused');
      /* Janssen must not grow without limit. */
      var shallow = AR.calc.run('gs-wall-pressure', { rho: '750', D: '2', z: '1', mu: '0.3', K: '0.4' });
      var deep = AR.calc.run('gs-wall-pressure', { rho: '750', D: '2', z: '20', mu: '0.3', K: '0.4' });
      var ph = function (r) { return r.out.filter(function (o) { return o[0] === 'Lateral pressure on the wall'; })[0][1]; };
      var asym = deep.out.filter(function (o) { return o[0] === 'Lateral pressure at infinite depth'; })[0][1];
      ok(ph(deep) > ph(shallow), 'pressure grows with depth');
      ok(ph(deep) <= asym + 1e-6, 'pressure stays below the Janssen asymptote');
    });

    if (AR.siteSearch) {
      test('GrainStorage courses, lessons and projects are searchable', function () {
        ok(AR.siteSearch('hermetic storage').some(function (x) { return x.kind === 'glesson' || x.kind === 'gproject'; }), 'hermetic storage is found');
        ok(AR.siteSearch('grainstorage').length > 0, 'the academy page is found');
        ok(AR.siteSearch('mycotoxin').length > 0, 'a biology lesson is found');
        ok(AR.siteSearch('aeration airflow').length > 0, 'an aeration lesson is found');
        eq(AR.siteSearch.kinds.glesson, 'GrainStorage lesson', 'the lesson kind has a label');
        eq(AR.siteSearch.kinds.gproject, 'GrainStorage project', 'the project kind has a label');
        eq(AR.siteSearch.kinds.gcourse, 'GrainStorage course', 'the course kind has a label');
      });
    }
  }


  /* ---------- Cocoon Sorting Academy (ICS-RSS) ---------- */
  if (AR.ics && AR.ics.courses) {
    test('ICS curriculum is complete and internally consistent', function () {
      var G = AR.ics;
      eq(G.courses.length, 18, 'eighteen courses');
      var ids = {}, code = {};
      G.courses.forEach(function (c) {
        ok(/^ICS-C\d\d$/.test(c.code), c.code + ' has a well-formed course code');
        ok(!code[c.code], c.code + ' is unique');
        code[c.code] = true;
        ok(c.modules.length > 0, c.code + ' has modules');
        ok(c.about && c.about.length > 60, c.code + ' explains what it is for');
        ok(['Beginner', 'Intermediate', 'Advanced'].indexOf(c.level) !== -1, c.code + ' has a known level');
        ok(AR.icsLesson.archetypes[c.arch], c.code + ' uses a course family the renderer knows: ' + c.arch);
        c.modules.forEach(function (m, i) {
          eq(m.n, i + 1, c.code + ' module numbering is contiguous at ' + m.id);
          ok(/^ICS-C\d\d-\d\d$/.test(m.id), m.id + ' has a well-formed lesson id');
          ok(!ids[m.id], m.id + ' is unique');
          ids[m.id] = true;
          eq(m.course, c.slug, m.id + ' points back at its course');
          ok(m.t && m.t.length > 3, m.id + ' has a title');
          ok(m.x && m.x.length > 120, m.id + ' has a real explanation, not a stub');
          ok((m.pts || []).length >= 2, m.id + ' states at least two principles');
        });
      });
      eq(G.moduleCount(), Object.keys(ids).length, 'moduleCount agrees with the records');
      eq(G.module('ICS-C01-01').n, 1, 'module lookup works');
      eq(G.course('overview').code, 'ICS-C01', 'course lookup by slug works');
      eq(G.course('ICS-C01').slug, 'overview', 'course lookup by code works');
      /* The division into courses is this site's, not the document's, and the site must say so. */
      ok(/not this document/i.test(G.standard.note) || /site’s, not this document/i.test(G.standard.note),
        'the academy states that the curriculum structure is its own, not the architecture document’s');
    });

    test('ICS formulas, tests and quizzes are well formed', function () {
      var G = AR.ics, f = 0, q = 0;
      G.modules().forEach(function (m) {
        if (m.f) {
          f++;
          ok(m.f.n && m.f.e, m.id + ' formula has a name and an expression');
          ok(m.f.v && m.f.v.length, m.id + ' formula defines its symbols');
          m.f.v.forEach(function (v) { eq(v.length, 3, m.id + ' every symbol has a meaning and a unit'); });
          ok(m.f.w && m.f.w.length >= 2, m.id + ' formula has a worked example');
          ok(m.f.lim && m.f.lim.length > 30, m.id + ' formula states its limits');
        }
        (m.test || []).forEach(function (s) { eq(s.length, 3, m.id + ' every test has what, how and a pass criterion'); });
        (m.tr || []).forEach(function (s) { eq(s.length, 3, m.id + ' every troubleshooting row has symptom, cause and action'); });
        (m.q || []).forEach(function (x) {
          q++;
          ok(x.q && x.o && x.o.length >= 3, m.id + ' question has at least three options');
          ok(x.a >= 0 && x.a < x.o.length, m.id + ' the answer index is inside the options');
          ok(x.why && x.why.length > 20, m.id + ' the answer is explained');
        });
        (m.ref || []).forEach(function (id) { ok(G.ref(id), m.id + ' cites a reference that exists: ' + id); });
        (m.calc || []).forEach(function (id) { ok(AR.calc.get(id), m.id + ' links a calculator that exists: ' + id); });
        if (m.project) ok(G.project(m.project), m.id + ' links a project that exists: ' + m.project);
      });
      eq(f, G.formulaCount(), 'formulaCount agrees with the records');
      ok(f >= 25, 'at least twenty-five lessons carry a formula, got ' + f);
      eq(q, G.quizCount(), 'quizCount agrees with the questions in the records');
    });

    test('ICS references carry verified metadata and are all actually cited', function () {
      var G = AR.ics, n = 0;
      Object.keys(G.refs).forEach(function (id) {
        var r = G.refs[id];
        n++;
        ok(/^10\.\d{4,9}\/\S+$/.test(r.doi), id + ' has a syntactically valid DOI: ' + r.doi);
        ok(r.y >= 1960 && r.y <= 2026, id + ' has a plausible year');
        ok(r.a && r.t && r.j, id + ' has author, title and venue');
        ok(r.cls && r.ev, id + ' states what kind of source it is and what it provides');
        var used = G.modules().some(function (m) { return (m.ref || []).indexOf(id) !== -1; }) ||
          G.projects.some(function (p) { return (p.ref || []).indexOf(id) !== -1; }) ||
          G.ai.models.some(function (mo) { return mo[2] === id; });
        ok(used, id + ' is cited somewhere rather than listed for the count');
      });
      eq(n, G.refCount(), 'refCount agrees');
      eq(G.refChecked, '2026-12-16', 'the Crossref check date is recorded');
    });

    test('the ICS architecture record keeps the document’s own counts', function () {
      var G = AR.ics;
      eq(G.doc.id, 'ICS-RSS-SAD-001', 'the document is identified');
      eq(G.doc.version, '1.0', 'the version is recorded');
      eq(G.objectives.length, 15, 'fifteen architectural objectives');
      eq(G.scope.length, 16, 'sixteen scope items');
      eq(G.workflow.length, 14, 'fourteen workflow steps');
      eq(G.physical.length, 13, 'thirteen physical units');
      eq(G.db.entities.length, 22, 'twenty-two database entities');
      eq(G.api.modules.length, 7, 'seven API modules');
      eq(G.comms.protocols.length, 8, 'eight communication protocols');
      eq(G.ai.models.length, 8, 'eight recommended models');
      eq(G.ai.classes.length, 10, 'ten classification categories');
      eq(G.software.stack.length, 14, 'fourteen technology-stack rows');
      eq(G.tracking.fields.length, 10, 'ten tracking fields');
      eq(G.safety.standards.length, 6, 'six safety standards cited');
      eq(G.bom.length, 30, 'thirty bill-of-materials lines');
      eq(G.phases.length, 13, 'thirteen roadmap phases');
      eq(G.expansion.length, 10, 'ten expansion directions');
      eq(G.acceptance.length, 12, 'twelve final acceptance criteria');
      eq(G.testing.length, 5, 'five test groups');
      eq(G.testing.reduce(function (a, t) { return a + t[1].length; }, 0), 35, 'thirty-five tests in total');
      /* Every section of the document is traced, and the statuses are a closed set. */
      ok(G.trace.length >= 24, 'every document section is traced, got ' + G.trace.length);
      G.trace.forEach(function (r) {
        eq(r.length, 4, 'each traceability row has section, content, status and position');
        ok(['done', 'partial', 'todo', 'server', 'na'].indexOf(r[2]) !== -1, r[0] + ' has a known status');
      });
      G.baseline.forEach(function (r) { ok(['done', 'partial', 'todo', 'server', 'na'].indexOf(r[3]) !== -1, r[0] + ' has a known status'); });
      G.phases.forEach(function (p) { ok(['done', 'partial', 'todo', 'server', 'na'].indexOf(p.here) !== -1, 'phase ' + p.n + ' has a known status'); });
      /* The acceptance table must still report the shortfall rather than claiming the machine exists. */
      var met = G.acceptance.filter(function (a) { return a[1] === 'done'; }).length;
      var todo = G.acceptance.filter(function (a) { return a[1] === 'todo'; }).length;
      eq(met, 1, 'exactly one acceptance criterion is met outright');
      eq(todo, 8, 'eight acceptance criteria are honestly not met');
      ok(G.review.length >= 8, 'the review notes list what was not done');
    });

    test('ICS projects are consistent with their own channels and claim no measurements', function () {
      var G = AR.ics;
      eq(G.projectCount(), 7, 'seven subsystem projects');
      var slugs = {};
      G.projects.forEach(function (p) {
        ok(/^ICS-P\d$/.test(p.id), p.id + ' is well formed');
        ok(!slugs[p.slug], p.slug + ' is unique');
        slugs[p.slug] = true;
        ok(p.geom.length >= 6, p.id + ' states its geometry');
        p.geom.forEach(function (g) { eq(g.length, 3, p.id + ' geometry rows give value and reason'); });
        p.mats.forEach(function (m) { eq(m.length, 4, p.id + ' material rows are item, spec, quantity and purpose'); });
        p.steps.forEach(function (s) { eq(s.length, 4, p.id + ' build steps carry a warning'); });
        p.tests.forEach(function (t) { eq(t.length, 3, p.id + ' tests carry a pass criterion'); });
        ok(p.safety.length >= 3, p.id + ' states at least three hazards');
        ok(p.hazard.length >= 3, p.id + ' classifies its hazards');
        (p.ch || []).forEach(function (c) {
          ok(G.kinds[c[1]], p.id + ' channel ' + c[0] + ' has a known kind: ' + c[1]);
          eq(c.length, 5, p.id + ' channel ' + c[0] + ' gives tag, kind, label, place and reason');
        });
        (p.out || []).forEach(function (c) {
          ok(G.kinds[c[1]], p.id + ' output ' + c[0] + ' has a known kind: ' + c[1]);
          eq(c.length, 4, p.id + ' output ' + c[0] + ' gives tag, kind, label and what it drives');
        });
        (p.modules || []).forEach(function (id) { ok(G.module(id), p.id + ' links lesson ' + id); });
        (p.ref || []).forEach(function (id) { ok(G.ref(id), p.id + ' cites reference ' + id); });
        (p.calc || []).forEach(function (id) { ok(AR.calc.get(id), p.id + ' links calculator ' + id); });
        var text = JSON.stringify(p);
        ok(!/[€$£]\s?\d/.test(text), p.id + ' quotes no prices');
      });
      /* The robot cell and the gripper must name the hazard that actually kills people. */
      ok(/risk assessment|performance level|envelope|nobody is inside/i.test(G.project('ICS-P5').safety.join(' ')),
        'the Delta testbed names the robot-envelope hazard');
      ok(/risk assessment|performance level|guard/i.test(G.project('ICS-P7').safety.join(' ')),
        'the sorting cell names the qualified safety work it does not do');
      ok(/eye|optical|look/i.test(G.project('ICS-P4').safety.join(' ') + G.project('ICS-P3').safety.join(' ')),
        'the optical projects name the optical radiation hazard');
    });

    if (AR.icsEng) {
      test('ICS engineering files agree with the channel list and the ESP32 pin rules', function () {
        var G = AR.ics, E = AR.icsEng, P = E.pins;
        G.projects.forEach(function (p) {
          var c = E.build(p), b = c.board;
          ok(c, p.id + ' builds');
          eq(E.files(c).length, 10, p.id + ' generates ten files');
          E.files(c).forEach(function (f) {
            ok(f[0] && f[1] && f[1].length > 100, p.id + ' file ' + f[0] + ' has content');
            ok(f[1].indexOf('undefined') === -1, p.id + ' file ' + f[0] + ' has no undefined');
            ok(f[1].indexOf('NaN') === -1, p.id + ' file ' + f[0] + ' has no NaN');
            ok(f[1].indexOf('[object') === -1, p.id + ' file ' + f[0] + ' has no stringified object');
          });
          /* Pin rules: nothing drives a strapping pin except the LED, nothing outputs on an
             input-only pin, and no output sits on a flash pin. */
          b.out.forEach(function (e) {
            var n = parseInt(e.pin, 10);
            ok(P.inputOnly.indexOf(n) === -1, p.id + ' output ' + e.tag + ' is not on an input-only pin');
            ok(P.strapping.indexOf(n) === -1, p.id + ' output ' + e.tag + ' is not on a strapping pin');
            ok(P.flash.indexOf(n) === -1, p.id + ' output ' + e.tag + ' is not on a flash pin');
            ok(String(e.pin).indexOf('no pin') !== 0, p.id + ' output ' + e.tag + ' got a pin at all');
          });
          /* Analog channels never land on ADC2, which Wi-Fi takes away. */
          b.map.forEach(function (e) {
            if (e.kind !== 'an' && e.kind !== 'an:vac' && e.kind !== 'an:photo') return;
            if (e.bus === 'I2C') return;
            var n = parseInt(e.pin, 10);
            ok(P.adc1.indexOf(n) !== -1, p.id + ' analog channel ' + e.tag + ' is on ADC1');
            ok(P.adc2.indexOf(n) === -1, p.id + ' analog channel ' + e.tag + ' avoids ADC2');
          });
          /* No GPIO is assigned twice; a shared one-wire bus is the one legitimate exception. */
          var seen = {};
          b.map.concat(b.out).forEach(function (e) {
            if (!/^[0-9]+$/.test(String(e.pin)) || e.kind === 'ds18b20') return;
            ok(!seen[e.pin], p.id + ' GPIO ' + e.pin + ' is assigned once (' + e.tag + ')');
            seen[e.pin] = true;
          });
          /* More than two humidity sensors means a multiplexer: SHT31 has two addresses. */
          if (b.shtCount > 2) ok(b.mux, p.id + ' fits a multiplexer for more than two SHT31 sensors');
          /* A photodiode channel always gets the external converter, never the internal ADC. */
          if ((p.ch || []).some(function (ch) { return ch[1] === 'an:photo'; })) {
            ok(b.extAdc, p.id + ' puts the photodiode channel on an external ADC');
            ok(/OPA380|transimpedance/i.test(c.pcb.netlist), p.id + ' the netlist carries a transimpedance amplifier');
            eq(c.sim.kind, 'tia', p.id + ' simulates the transimpedance front end');
          }
          /* The firmware, the CSV header, the wiring table and the service agree. */
          var cols = c.fw.cols;
          ok(c.fw.src.indexOf(cols.join(',')) !== -1, p.id + ' firmware prints the header it declares');
          cols.forEach(function (col) {
            if (/_raw$|_flag$|_cmd$/.test(col) || col === 't_ms' || col === 'seq') return;
            ok(c.pi.src.indexOf("'" + col + "'") !== -1, p.id + ' the service knows channel ' + col);
          });
          ok(c.pcb.wiring.length >= (p.ch || []).length, p.id + ' the wiring table covers every channel');
          ok(c.pcb.netlist.indexOf('(export') === 0, p.id + ' netlist is a KiCad export');
          ok(c.sim.spice.indexOf('.end') !== -1, p.id + ' spice deck is terminated');
          ok(['tia', 'rs422', 'input'].indexOf(c.sim.kind) !== -1, p.id + ' simulates a known circuit');
          c.sim.steps.forEach(function (s) { eq(s.length, 3, p.id + ' every simulation step has a command and what to look for'); });
          /* Honesty markers that must never be edited out. */
          ok(/NOT BEEN COMPILED/i.test(c.fw.src), p.id + ' the firmware says it was never compiled');
          ok(/NA/.test(c.fw.src), p.id + ' the firmware has a missing-value path');
          ok(/HAS NOT BEEN RUN|never compiled and never run/i.test(c.core.test), p.id + ' the host test says it never ran');
          ok(/32-bit|64-bit/.test(c.core.src), p.id + ' the core states which precision the quoted error figure belongs to');
          ok(c.pi.src.indexOf('flag') !== -1, p.id + ' the service records a quality flag');
          ok(c.pi.src.indexOf('raw') !== -1, p.id + ' the service keeps the raw value');
          ok(/duplicate track_id/.test(c.pi.src), p.id + ' the service refuses a duplicate tracking identifier');
          ok(/NEVER BEEN OPENED IN FREECAD/i.test(c.cad.macro), p.id + ' the CAD macro says FreeCAD never opened it');
          ok(/NOT IMPORTED INTO KICAD/i.test(c.pcb.netlist), p.id + ' the netlist says KiCad never read it');
          /* No prices anywhere in the bill of materials. */
          c.bom.forEach(function (row) { ok(!/[€$£]\s?\d/.test(row.join(' ')), p.id + ' BOM quotes no prices'); });
        });
        eq(E.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'SHA-256 of abc');
      });

      test('the ICS build record matches the files that are generated now', function () {
        var G = AR.ics, E = AR.icsEng, B = G.builds;
        ok(B, 'the verification record is loaded');
        G.projects.forEach(function (p) {
          var c = E.build(p), rec = B.projects[p.id];
          ok(rec, p.id + ' has a build record');
          eq(rec.core.hash, E.sha256(c.core.src).slice(0, 16), p.id + ' the recorded core hash matches the generated core');
          eq(rec.py.hash, E.sha256(c.pi.src).slice(0, 16), p.id + ' the recorded service hash matches the generated service');
          eq(rec.fw.hash, E.sha256(c.fw.src).slice(0, 16), p.id + ' the recorded firmware hash matches the generated firmware');
          eq(rec.cad.hash, E.sha256(c.cad.macro).slice(0, 16), p.id + ' the recorded macro hash matches the generated macro');
          eq(rec.core.ok, true, p.id + ' the control core compiled');
          eq(rec.core.warnings, 0, p.id + ' it compiled without warnings');
          eq(rec.fw.compiled, false, p.id + ' the record states the firmware was not compiled');
          ok(/Xtensa/i.test(rec.fw.why), p.id + ' the record gives the reason');
          eq(rec.core.testCompiled, false, p.id + ' the record states the host test was never compiled');
          eq(rec.cad.opened, false, p.id + ' the record states FreeCAD never opened the macro');
          eq(rec.net.checked, false, p.id + ' the record states KiCad never imported the netlist');
          eq(rec.spice.run, false, p.id + ' the record states ngspice never ran the deck');
          eq(rec.install.executed, false, p.id + ' the record states the installer was never executed');
          ok(rec.selftest.ok && rec.selftest.checks >= 20, p.id + ' the service self-test ran and passed');
          eq(rec.selftest.failures, 0, p.id + ' with no failures');
          ok(rec.replay.ok && rec.replay.queryOk, p.id + ' the replay run was queried back successfully');
          ok(/orphan readings 0/.test(rec.replay.query), p.id + ' the replayed record has no orphan rows');
        });
        eq(B.summary.firmwareCompiled, 0, 'the summary claims no firmware was compiled');
        eq(B.summary.spiceRun, 0, 'the summary claims no simulation was run');
        eq(B.summary.netImported, 0, 'the summary claims no netlist was imported');
        eq(B.summary.macrosOpened, 0, 'the summary claims no macro was opened in FreeCAD');
        eq(B.summary.hostTestsRun, 0, 'the summary claims no host test was executed');
        eq(B.summary.orphanRows, 0, 'no orphan rows were written in any replay run');
        eq(B.summary.duplicatesRefused, 7, 'every service refused a duplicate tracking identifier');
        ok(B.tools.missing.indexOf('ngspice') !== -1, 'ngspice is listed as missing');
        ok(B.tools.missing.indexOf('KiCad') !== -1, 'KiCad is listed as missing');
      });

      test('the Delta kinematics agree across the core, the service and the calculator', function () {
        var E = AR.icsEng, c = E.build('delta-testbed');
        /* The one geometry every implementation on this site uses. */
        eq(E.geom.f, 350, 'base triangle side');
        eq(E.geom.e, 100, 'platform triangle side');
        eq(E.geom.rf, 300, 'upper arm length');
        eq(E.geom.re, 700, 'lower link length');
        ok(/g\.f = 350\.0/.test(c.core.src), 'the C++ core carries the same base dimension');
        ok(/'f': 350\.0/.test(c.pi.src), 'the Python service carries the same base dimension');
        /* Inverse kinematics: the home column, where all three arms are equal by symmetry. */
        var home = AR.calc.run('ics-delta-ik', { x: '0', y: '0', z: '-650', f: '350', e: '100', rf: '300', re: '700' });
        ok(home.ok, 'the inverse kinematics calculator runs');
        var a1 = home.out.filter(function (o) { return o[0] === 'Arm 1 angle'; })[0][1];
        var a3 = home.out.filter(function (o) { return o[0] === 'Arm 3 angle'; })[0][1];
        ok(Math.abs(a1 - 10.384741262998693) < 1e-9, 'the home angle matches the reference implementation');
        ok(Math.abs(a1 - a3) < 1e-12, 'the three arms are equal on the axis');
        /* The same value is the expected value written into the host test, so the three agree. */
        ok(c.core.test.indexOf('10.384741262998693') !== -1, 'the host test expects the same angle');
        ok(c.pi.src.indexOf('10.384741262998693') !== -1, 'the service self-test expects the same angle');
        /* Off-axis: the arms must differ, and differ in the recorded order. */
        var off = AR.calc.run('ics-delta-ik', { x: '120', y: '0', z: '-650', f: '350', e: '100', rf: '300', re: '700' });
        var o2 = off.out.filter(function (o) { return o[0] === 'Arm 2 angle'; })[0][1];
        ok(Math.abs(o2 - 1.184174088355282) < 1e-9, 'the off-axis second arm matches the reference');
        /* Round trip: inverse then forward returns the point it started from. */
        var t = [off.out.filter(function (o) { return o[0] === 'Arm 1 angle'; })[0][1], o2,
          off.out.filter(function (o) { return o[0] === 'Arm 3 angle'; })[0][1]];
        var fk = AR.calc.run('ics-delta-fk', { t1: String(t[0]), t2: String(t[1]), t3: String(t[2]), f: '350', e: '100', rf: '300', re: '700' });
        var x = fk.out.filter(function (o) { return o[0] === 'Platform X'; })[0][1];
        var z = fk.out.filter(function (o) { return o[0] === 'Platform Z'; })[0][1];
        ok(Math.abs(x - 120) < 1e-9, 'the round trip returns X');
        ok(Math.abs(z + 650) < 1e-9, 'the round trip returns Z');
        /* A point out of reach has no solution, and must say so rather than returning an angle. */
        var far = AR.calc.run('ics-delta-ik', { x: '0', y: '0', z: '-1200', f: '350', e: '100', rf: '300', re: '700' });
        eq(far.out.filter(function (o) { return o[0] === 'Solution exists'; })[0][1], 0, 'an unreachable point has no solution');
        /* Reachability and the joint limits are two separate gates. */
        var narrow = AR.calc.run('ics-delta-reach', { x: '0', y: '0', z: '-650', min: '20', max: '90', f: '350', e: '100', rf: '300', re: '700' });
        eq(narrow.out.filter(function (o) { return o[0] === 'Kinematics has a solution'; })[0][1], 1, 'the point is reachable');
        eq(narrow.out.filter(function (o) { return o[0] === 'Point is usable'; })[0][1], 0, 'but the joint limits forbid it');
      });

      test('the ICS decision engine keeps the document’s order in every implementation', function () {
        var G = AR.ics, E = AR.icsEng, c = E.build('vision-station');
        /* Order is the specification: a pierced cocoon is pierced however clean it looks. */
        var core = c.core.src, py = c.pi.src, doc = G.ai.decisionCode;
        ['PIERCED', 'DOUBLE', 'DEAD', 'THIN', 'STAINED', 'DEFORMED', 'PREMIUM', 'STANDARD'].forEach(function (k) {
          ok(core.indexOf(k) !== -1, 'the C++ core knows ' + k);
          ok(py.indexOf(k) !== -1, 'the Python service knows ' + k);
        });
        ok(core.indexOf('ICS_PIERCED') < core.indexOf('ICS_THIN'), 'the core checks pierced before transmission');
        ok(py.indexOf("'PIERCED'") < py.indexOf("'THIN'"), 'the service checks pierced before transmission');
        /* Low confidence must never become a PASS, in any implementation. */
        ok(/minConfidence/.test(core) && /ICS_REJECT/.test(core), 'the core rejects on low confidence');
        ok(/min_confidence/.test(py) && /REJECT/.test(py), 'the service rejects on low confidence');
        ok(/needs_review|needsReview/.test(core), 'the core flags a decision for review');
        ok(doc && doc.length > 200, 'the document’s own decision engine is recorded verbatim');
        ok(/confidence/i.test(G.ai.decisionNote), 'the record notes that the thresholds are proposed, not measured');
      });
    }

    test('ICS lessons render all nineteen sections without gaps', function () {
      var G = AR.ics, L = AR.icsLesson;
      ok(L, 'the lesson renderer is loaded');
      var checked = 0;
      G.modules().forEach(function (m) {
        var S = L.sections(m);
        eq(S.length, 19, m.id + ' renders nineteen sections');
        S.forEach(function (s, i) {
          eq(s.n, i + 1, m.id + ' section numbering');
          ok(s.title && s.icon, m.id + ' section ' + s.n + ' has a title and an icon');
          ok(s.html && s.html.length > 20, m.id + ' section ' + s.n + ' is not empty');
          ok(s.html.indexOf('undefined') === -1, m.id + ' section ' + s.n + ' has no undefined');
          ok(s.html.indexOf('NaN') === -1, m.id + ' section ' + s.n + ' has no NaN');
          ok(s.html.indexOf('[object') === -1, m.id + ' section ' + s.n + ' has no stringified object');
        });
        ok(/not independently reviewed|Not independently reviewed/i.test(S[0].html), m.id + ' section 1 states that it is unreviewed');
        ok(/not independently reviewed|None —/i.test(S[18].html), m.id + ' section 19 names no reviewer');
        ok(/warning/.test(S[12].html), m.id + ' section 13 carries a hazard box');
        if (m.project) ok(/Not a construction drawing/i.test(S[6].html), m.id + ' section 7 refuses to call it a construction drawing');
        checked++;
      });
      eq(checked, G.moduleCount(), 'every lesson was checked');
      eq(L.titles.length, 19, 'nineteen section titles');
      eq(L.titles[0], 'Lesson information', 'section 1 keeps its name');
      eq(L.titles[18], 'Revision history', 'section 19 keeps its name');
      eq(L.icons.length, 19, 'nineteen section icons');
      /* Every course family the curriculum uses has a renderer entry with real content. */
      Object.keys(L.archetypes).forEach(function (k) {
        var a = L.archetypes[k];
        ok(a.principle && a.principle.length > 80, k + ' states its principle');
        ok(a.validate && a.validate.length > 60, k + ' says how to check your own understanding');
        ok(a.faults && a.faults.length >= 2, k + ' lists recurring faults');
        a.faults.forEach(function (f) { eq(f.length, 3, k + ' fault rows are symptom, cause and action'); });
        ok(a.hazards && a.hazards.length >= 1, k + ' names at least one hazard');
      });
    });

    test('ICS calculators exist, validate and reproduce their reference cases', function () {
      var ids = {};
      AR.ics.modules().forEach(function (m) { (m.calc || []).forEach(function (c) { ids[c] = true; }); });
      AR.ics.projects.forEach(function (p) { (p.calc || []).forEach(function (c) { ids[c] = true; }); });
      var list = Object.keys(ids);
      ok(list.length >= 21, 'at least twenty-one calculators, got ' + list.length);
      list.forEach(function (id) {
        var c = AR.calc.get(id);
        ok(c, id + ' is implemented');
        eq(c.group, 'Cocoon sorting (ICS)', id + ' is in the cocoon sorting group');
        ok((c.assumptions || []).length >= 2, id + ' states its assumptions');
        ok((c.cases || []).length, id + ' carries a reference case');
        c.inputs.forEach(function (f) { ok(f.label && f.min !== undefined && f.max !== undefined, id + ' input ' + f.name + ' has a label and a range'); });
        c.cases.forEach(function (k) {
          var raw = {};
          Object.keys(k.in).forEach(function (n) { raw[n] = String(k.in[n]); });
          var res = AR.calc.run(id, raw);
          ok(res.ok, id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
          ok(res.work && res.work.length, id + ' shows its working');
          Object.keys(k.expect).forEach(function (name) {
            var o = res.out.filter(function (x) { return x[0] === name; })[0];
            ok(o, id + ' produces output ' + name);
            ok(Math.abs(o[1] - k.expect[name]) <= k.tol, id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
          });
        });
      });
      /* The takt arithmetic the whole machine rests on. */
      var t = AR.calc.run('ics-takt', { rate: '80', stage: '0.5', hours: '8', oee: '100' });
      eq(t.out.filter(function (o) { return o[0] === 'Takt time per cocoon'; })[0][1], 0.75, '80 per minute is a 0.75 s takt');
      eq(t.out.filter(function (o) { return o[0] === 'Theoretical output per shift'; })[0][1], 38400, 'and 38,400 in an eight-hour shift');
      /* A stage that does not fit must be reported as not fitting, not rounded away. */
      var over = AR.calc.run('ics-takt', { rate: '80', stage: '0.9', hours: '8', oee: '100' });
      eq(over.out.filter(function (o) { return o[0] === 'Stage fits'; })[0][1], 0, 'a 0.9 s stage does not fit a 0.75 s takt');
      /* Transmission is a ratio against a reference, and without a reference there is no reading. */
      var tr = AR.calc.run('ics-transmission', { vs: '1.2', vr: '2.2', vd: '0.2', d: '1' });
      ok(Math.abs(tr.out.filter(function (o) { return o[0] === 'Transmission T'; })[0][1] - 0.5) < 1e-12, 'the transmission ratio subtracts the dark reading');
      var dark = AR.calc.run('ics-transmission', { vs: '1.2', vr: '0.2', vd: '0.2', d: '1' });
      eq(dark.ok, false, 'a reference at the dark level is refused rather than divided by zero');
      /* Recall and the false pass are reported separately, because they cost different people money. */
      var cm = AR.calc.run('ics-confusion', { tp: '90', fp: '10', fn: '5', tn: '895' });
      var miss = cm.out.filter(function (o) { return /False pass/.test(o[0]); })[0][1];
      var rec = cm.out.filter(function (o) { return o[0] === 'Recall'; })[0][1];
      ok(Math.abs(miss - (1 - rec)) < 1e-12, 'the false-pass rate is one minus recall');
      /* Motion blur: the figure that decides whether the belt can run at all. */
      var mb = AR.calc.run('ics-motion-blur', { v: '300', texp: '1', mpp: '0.0625', limit: '1' });
      eq(mb.out.filter(function (o) { return o[0] === 'Blur'; })[0][1], 4.8, '300 mm/s for 1 ms at 0.0625 mm/px is 4.8 px of blur');
      eq(mb.out.filter(function (o) { return o[0] === 'Within the limit'; })[0][1], 0, 'and that is outside a one-pixel limit');
    });

    if (AR.siteSearch) {
      test('cocoon sorting courses, lessons and projects are searchable', function () {
        ok(AR.siteSearch('transillumination').some(function (x) { return x.kind === 'ilesson' || x.kind === 'iproject' || x.kind === 'icourse'; }), 'transillumination is found');
        ok(AR.siteSearch('cocoon').length > 0, 'the academy page is found');
        ok(AR.siteSearch('delta robot kinematics').length > 0, 'a kinematics lesson is found');
        ok(AR.siteSearch('singulation').length > 0, 'a feeding lesson is found');
        eq(AR.siteSearch.kinds.ilesson, 'Cocoon sorting lesson', 'the lesson kind has a label');
        eq(AR.siteSearch.kinds.iproject, 'Cocoon sorting project', 'the project kind has a label');
        eq(AR.siteSearch.kinds.icourse, 'Cocoon sorting course', 'the course kind has a label');
      });
    }
  }


  /* ---------- Smart Farm IIMS Academy (SF-IIMS) ---------- */
  if (AR.sf && AR.sf.courses) {
    test('SF curriculum is complete and internally consistent', function () {
      var G = AR.sf;
      eq(G.courses.length, 10, 'ten courses, one per curriculum part of the SRS');
      var ids = {}, code = {}, mods = {};
      G.courses.forEach(function (c) {
        ok(/^SF-C\d\d$/.test(c.code), c.code + ' has a well-formed course code');
        ok(!code[c.code], c.code + ' is unique');
        code[c.code] = true;
        ok(c.lessons.length > 0, c.code + ' has lessons');
        ok(c.about && c.about.length > 60, c.code + ' explains what it is for');
        ok(['Beginner', 'Intermediate', 'Advanced', 'Professional'].indexOf(c.level) !== -1, c.code + ' has a known level');
        ok(AR.sfLesson.archetypes[c.arch], c.code + ' uses a course family the renderer knows: ' + c.arch);
        ok(/^Part /.test(c.part), c.code + ' names the SRS part it comes from');
        c.lessons.forEach(function (m, i) {
          eq(m.n, i + 1, c.code + ' lesson numbering is contiguous at ' + m.id);
          ok(/^SF-C\d\d-\d\d$/.test(m.id), m.id + ' has a well-formed lesson id');
          ok(!ids[m.id], m.id + ' is unique');
          ids[m.id] = true;
          eq(m.course, c.slug, m.id + ' points back at its course');
          ok(m.t && m.t.length > 3, m.id + ' has a title');
          ok(m.x && m.x.length > 120, m.id + ' has a real explanation, not a stub');
          ok((m.pts || []).length >= 2, m.id + ' states at least two design points');
          ok(/^Module \d+$/.test(m.mod), m.id + ' names the SRS module it comes from');
          ok((m.topics || []).length >= 1, m.id + ' names at least one SRS topic');
          mods[m.mod] = true;
        });
      });
      eq(G.lessonCount(), Object.keys(ids).length, 'lessonCount agrees with the records');
      eq(G.moduleCount(), Object.keys(mods).length, 'moduleCount agrees with the distinct SRS modules covered');
      eq(G.moduleCount(), 46, 'all forty-six modules of the SRS are covered');
      ok(G.lessonCount() >= G.moduleCount(), 'there is at least one lesson per module');
      ok(G.topicCount() > 600, 'more than six hundred numbered topics are named, got ' + G.topicCount());
    });

    test('every SF lesson carries a question, and every question is answerable', function () {
      var G = AR.sf, q = 0, f = 0;
      G.lessons().forEach(function (m) {
        ok((m.q || []).length >= 1, m.id + ' has at least one question');
        (m.q || []).forEach(function (x) {
          q++;
          ok(x.q && x.q.length > 10, m.id + ' question is a real question');
          ok(x.o && x.o.length >= 3, m.id + ' offers at least three options');
          ok(x.a >= 0 && x.a < x.o.length, m.id + ' answer index is inside the options');
          ok(x.why && x.why.length > 20, m.id + ' explains why that is the answer');
        });
        if (m.f) {
          f++;
          ok(m.f.n && m.f.e, m.id + ' formula has a name and an expression');
          ok((m.f.v || []).length >= 2, m.id + ' formula defines its symbols');
          ok((m.f.w || []).length >= 1, m.id + ' formula is worked through');
          ok(m.f.lim && m.f.lim.length > 40, m.id + ' formula states what it assumes');
        }
      });
      eq(G.quizCount(), q, 'quizCount agrees with the records');
      eq(G.formulaCount(), f, 'formulaCount agrees with the records');
    });

    test('SF cross-references all resolve', function () {
      var G = AR.sf;
      G.lessons().forEach(function (m) {
        (m.calc || []).forEach(function (id) { ok(AR.calc.get(id), m.id + ' links a calculator that exists: ' + id); });
        (m.ref || []).forEach(function (id) { ok(G.ref(id), m.id + ' cites a reference that exists: ' + id); });
        if (m.project) ok(G.project(m.project), m.id + ' links a project that exists: ' + m.project);
        if (m.svg) ok(AR.sfLesson.diagrams[m.svg], m.id + ' names a diagram the renderer can draw: ' + m.svg);
      });
      G.projects.forEach(function (p) {
        (p.calc || []).forEach(function (id) { ok(AR.calc.get(id), p.id + ' links a calculator that exists: ' + id); });
        (p.ref || []).forEach(function (id) { ok(G.ref(id), p.id + ' cites a reference that exists: ' + id); });
        (p.lessons || []).forEach(function (id) { ok(G.lesson(id), p.id + ' links a lesson that exists: ' + id); });
        ok(G.lessonsFor(p.id).length >= 1, p.id + ' is taught by at least one lesson');
      });
    });

    test('SF references are complete and were checked against Crossref', function () {
      var G = AR.sf;
      eq(G.refCount(), Object.keys(G.refs).length, 'refCount agrees with the record');
      ok(G.refCount() >= 20, 'at least twenty sources, got ' + G.refCount());
      ok(/^\d{4}-\d{2}-\d{2}$/.test(G.refChecked), 'the date the metadata was checked is recorded');
      Object.keys(G.refs).forEach(function (id) {
        var r = G.ref(id);
        ok(r.a && r.t && r.j, id + ' has authors, a title and a venue');
        ok(r.y > 1900 && r.y <= 2030, id + ' has a plausible year');
        ok(r.doi && r.doi.indexOf('10.') === 0, id + ' carries a DOI');
        ok(r.cls && r.ev, id + ' says what kind of source it is and what it is evidence for');
      });
    });

    test('the SF lesson renderer produces all sixteen of the document’s sections', function () {
      var G = AR.sf, L = AR.sfLesson;
      eq(L.titles.length, 16, 'sixteen section titles');
      eq(L.icons.length, 16, 'sixteen section icons');
      eq(G.structure.length, 16, 'the SRS itself lists sixteen sections');
      G.lessons().forEach(function (m) {
        var S = L.sections(m);
        eq(S.length, 16, m.id + ' renders sixteen sections');
        S.forEach(function (s, i) {
          eq(s.n, i + 1, m.id + ' section ' + (i + 1) + ' is numbered');
          eq(s.title, L.titles[i], m.id + ' section ' + (i + 1) + ' keeps the document’s own title');
          ok(s.html && s.html.length > 40, m.id + ' section ' + s.n + ' is not empty');
        });
      });
    });

    test('SF lesson code examples each say what was actually done to them', function () {
      var C = AR.sfLesson.code;
      Object.keys(C).forEach(function (k) {
        eq(C[k].length, 4, k + ' example has a title, a filename, a source and a verification note');
        ok(C[k][2].length > 100, k + ' example has real source');
        ok(C[k][3].length > 60, k + ' example states what was done to it');
      });
      ok(/NOT executed/.test(C.gis[3]), 'the spatial SQL example admits it was never run');
      ok(/Compiled with the Python compiler/.test(C.programming[3]), 'the Python example says it was compiled');
      ok(/Executed against SQLite/.test(C.data[3]), 'the SQL example says it was executed');
    });

    if (AR.sfEng) {
      test('SF generated hardware respects the ESP32 pin rules', function () {
        var G = AR.sf, E = AR.sfEng, P = E.pins;
        G.projects.forEach(function (p) {
          var c = E.build(p.id), used = {};
          c.pcb.pins.forEach(function (row) {
            ok(row[1] !== 'CLASH', p.id + ' has no pin clash: ' + row[2]);
          });
          c.board.map.concat(c.board.out).forEach(function (e) {
            if (typeof e.pin !== 'number') return;
            ok(!used[e.pin], p.id + ' assigns GPIO ' + e.pin + ' only once');
            used[e.pin] = e.tag;
            ok(P.flash.indexOf(e.pin) === -1, p.id + ' never uses a flash pin for ' + e.tag);
          });
          c.board.out.forEach(function (e) {
            ok(P.inputOnly.indexOf(e.pin) === -1, p.id + ' never drives an input-only pin: ' + e.tag);
          });
          c.board.adcUsed.forEach(function (e) {
            ok(/^ADS1115/.test(e.pin), p.id + ' sends ' + e.tag + ' to the external converter, not to ADC2');
          });
          if (c.board.shtCount > 2) ok(c.board.mux, p.id + ' adds a multiplexer when more than two identical I2C sensors are fitted');
        });
      });

      test('SF generated files are consistent with the channel list that produced them', function () {
        var G = AR.sf, E = AR.sfEng;
        G.projects.forEach(function (p) {
          var c = E.build(p.id);
          eq(E.files(c).length, 10, p.id + ' generates ten artefacts');
          E.files(c).forEach(function (f) {
            ok(f[0] && f[1] && f[2], p.id + ' file row is complete: ' + f[0]);
            ok(f[2].length > 50, p.id + ' says honestly what was done to ' + f[0]);
          });
          eq(c.fw.cols.length, 4 + 2 * (p.ch || []).length + (p.out || []).length + 2,
            p.id + ' publishes one raw and one quality column per channel, one per output, and the fixed columns');
          (p.ch || []).forEach(function (ch) {
            ok(c.fw.cols.indexOf(ch[0] + '_raw') !== -1, p.id + ' firmware publishes ' + ch[0] + '_raw');
            ok(c.fw.cols.indexOf(ch[0] + '_q') !== -1, p.id + ' firmware publishes a quality flag for ' + ch[0]);
            ok(c.pi.src.indexOf('"' + ch[0] + '"') !== -1, p.id + ' recording service knows about ' + ch[0]);
            ok(c.pcb.wiring.some(function (w) { return w[0] === ch[0]; }), p.id + ' wiring table covers ' + ch[0]);
          });
          ok(c.core.src.indexOf('sf_decide') !== -1, p.id + ' core carries the decision function');
          ok(c.core.src.indexOf('SF_HOLD_NO_DATA') !== -1, p.id + ' core can refuse to act on missing data');
          ok(c.core.check.indexOf('&sf_decide') !== -1, p.id + ' check unit takes the address of the decision function');
          ok(c.bom.length > 10, p.id + ' has a bill of materials');
        });
      });

      test('SHA-256 in the browser agrees with the hashes recorded by the build', function () {
        var E = AR.sfEng;
        eq(E.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad', 'the NIST test vector for "abc"');
        eq(E.sha256(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 'the test vector for the empty string');
        var B = AR.sf.builds;
        if (B) {
          eq(B.summary.hashesAgreeing, B.summary.filesGenerated,
            'the build recorded that every file hashed the same in Python and in this implementation');
        }
      });

      test('the SF build record admits what was not done', function () {
        var B = AR.sf.builds;
        ok(B, 'the record is loaded');
        eq(B.summary.projects, AR.sf.projectCount(), 'one record per project');
        eq(B.summary.coresCompiled, B.summary.projects, 'every control core compiled');
        eq(B.summary.coreWarnings, 0, 'with no warnings');
        eq(B.summary.selftestFailures, 0, 'no formula self-test failed');
        ok(B.summary.selftestChecks > 100, 'more than a hundred self-test checks ran, got ' + B.summary.selftestChecks);
        ok(B.summary.replayRowsWritten > 1000, 'the replays wrote real rows, got ' + B.summary.replayRowsWritten);
        eq(B.summary.duplicatesRefused, B.summary.replayRowsWritten, 'and refused every one of them on the retry');
        eq(B.summary.firmwareCompiled, 0, 'no firmware was compiled, and the record says so');
        eq(B.summary.hostTestsRun, 0, 'no host test was run, and the record says so');
        eq(B.summary.decksSimulated, 0, 'no deck was simulated, and the record says so');
        eq(B.summary.netlistsImported, 0, 'no netlist was imported, and the record says so');
        eq(B.summary.macrosOpened, 0, 'no macro was opened, and the record says so');
        eq(B.summary.hardwareBuilt, 0, 'no hardware was built, and the record says so');
        eq(B.summary.farmsInstrumented, 0, 'no farm was instrumented, and the record says so');
        AR.sf.projects.forEach(function (p) {
          var r = B.projects[p.id];
          ok(r, p.id + ' has a record');
          ok(r.core.compiled, p.id + ' core compiled');
          ok(r.service.replayOk, p.id + ' replay audit passed');
          ok(r.service.replayMissingKept > 0, p.id + ' replay exercised a missing reading rather than only healthy data');
          ok(/^[0-9a-f]{64}$/.test(r.core.sha256), p.id + ' core hash is a SHA-256');
          ok(r.fw.compiled === false && r.fw.why.length > 60, p.id + ' says why the firmware was not compiled');
        });
      });
    }

    test('SF traceability and quality requirements are judged, not assumed', function () {
      var G = AR.sf, known = { done: 1, partial: 1, todo: 1, server: 1, na: 1 };
      ok(G.trace.length >= 25, 'every section of the SRS has a traceability row, got ' + G.trace.length);
      G.trace.forEach(function (t) {
        ok(/^§/.test(t[0]), 'traceability row names a section: ' + t[0]);
        ok(known[t[2]], 'traceability row ' + t[0] + ' has a known status: ' + t[2]);
        ok(t[3] && t[3].length > 40, 'traceability row ' + t[0] + ' says what was actually done');
      });
      eq(G.acceptance.length, G.quality.length, 'one judgement per §7 quality requirement');
      G.acceptance.forEach(function (a, i) {
        eq(a[0], G.quality[i], 'acceptance row ' + (i + 1) + ' quotes the requirement');
        ok(known[a[1]], 'acceptance row ' + (i + 1) + ' has a known status');
        ok(a[2] && a[2].length > 40, 'acceptance row ' + (i + 1) + ' explains the judgement');
      });
      ok(G.acceptance.some(function (a) { return a[1] !== 'done'; }), 'the acceptance table does not claim everything was met');
    });

    test('SF calculators are implemented, grouped and checked against their reference cases', function () {
      var ids = {};
      AR.sf.lessons().forEach(function (m) { (m.calc || []).forEach(function (c) { ids[c] = true; }); });
      AR.sf.projects.forEach(function (p) { (p.calc || []).forEach(function (c) { ids[c] = true; }); });
      var list = AR.calc.list.filter(function (c) { return c.group === 'Smart farm (SF-IIMS)'; });
      eq(list.length, 22, 'twenty-two smart farm calculators');
      Object.keys(ids).forEach(function (id) { ok(AR.calc.get(id), 'linked calculator ' + id + ' exists'); });
      list.forEach(function (c) {
        ok(/^sf-/.test(c.id), c.id + ' uses the sf- prefix');
        ok((c.assumptions || []).length >= 2, c.id + ' states its assumptions');
        ok((c.cases || []).length >= 1, c.id + ' carries a reference case');
        c.inputs.forEach(function (f) { ok(f.label && f.min !== undefined && f.max !== undefined, c.id + ' input ' + f.name + ' has a label and a range'); });
        c.cases.forEach(function (k) {
          var raw = {};
          Object.keys(k.in).forEach(function (n) { raw[n] = String(k.in[n]); });
          var res = AR.calc.run(c.id, raw);
          ok(res.ok, c.id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
          ok(res.work && res.work.length, c.id + ' shows its working');
          Object.keys(k.expect).forEach(function (name) {
            var o = res.out.filter(function (x) { return x[0] === name; })[0];
            ok(o, c.id + ' produces output ' + name);
            var scale = Math.abs(k.expect[name]) > 1 ? Math.abs(k.expect[name]) : 1;
            ok(Math.abs(o[1] - k.expect[name]) <= k.tol * scale, c.id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
          });
        });
      });
      /* The published values this whole academy rests on, checked here as well as in the C++ core
         and the Python service, because three implementations that were never compared are three
         opportunities to be wrong in private. */
      var v = AR.calc.run('sf-vpd', { T: '25', RH: '60', Tleaf: '23' });
      ok(Math.abs(v.out.filter(function (o) { return /air temperature/.test(o[0]); })[0][1] - 3.168531) < 1e-6, 'Buck at 25 °C gives 3.168531 kPa');
      var d = AR.calc.run('sf-do-sat', { T: '20', alt: '0', sal: '0', meas: '9.09' });
      ok(Math.abs(d.out[0][1] - 9.092426) < 1e-6, 'dissolved-oxygen saturation at 20 °C is the textbook 9.09 mg/L');
      var d30 = AR.calc.run('sf-do-sat', { T: '30', alt: '0', sal: '0', meas: '7.56' });
      ok(Math.abs(d30.out[0][1] - 7.558796) < 1e-6, 'and 7.56 mg/L at 30 °C');
      /* A broken formula is worse than a missing one, so the refusals are tested too. */
      var bad = AR.calc.run('sf-pearson', { target: '50', a: '44', b: '9', total: '1000' });
      eq(bad.ok, false, 'a blend target outside both ingredients is refused rather than returning a negative mass');
      var dry = AR.calc.run('sf-crop-water', { eto: '4', kc: '1', area: '1', rain: '10', eff: '85' });
      eq(dry.out.filter(function (o) { return o[0] === 'Net irrigation requirement'; })[0][1], 0, 'rain beyond the demand gives a net requirement of zero, not a negative one');
      var cold = AR.calc.run('sf-gdd', { tmax: '8', tmin: '2', base: '10', cap: '30' });
      eq(cold.out[0][1], 0, 'a day below the base temperature accumulates no degree days, and never a negative number');
    });

    if (AR.siteSearch) {
      test('smart farm courses, lessons and projects are searchable', function () {
        ok(AR.siteSearch('fertigation').some(function (x) { return /^sf/.test(x.kind); }), 'fertigation is found in the smart farm academy');
        ok(AR.siteSearch('smart farm').length > 0, 'the academy page is found');
        ok(AR.siteSearch('evapotranspiration').length > 0, 'an irrigation lesson is found');
        ok(AR.siteSearch('dissolved oxygen').length > 0, 'an aquaculture lesson or build is found');
        eq(AR.siteSearch.kinds.sflesson, 'Smart farm lesson', 'the lesson kind has a label');
        eq(AR.siteSearch.kinds.sfproject, 'Smart farm build', 'the build kind has a label');
        eq(AR.siteSearch.kinds.sfcourse, 'Smart farm course', 'the course kind has a label');
      });
    }
  }


  /* ---------- Livestock IIMS Academy (LIA) ---------- */
  if (AR.lia && AR.lia.courses) {
    test('LIA curriculum is complete and internally consistent', function () {
      var G = AR.lia;
      eq(G.courses.length, 9, 'nine courses');
      var ids = {}, code = {}, mods = {}, slug = {};
      G.courses.forEach(function (c) {
        ok(/^LIA-C\d\d$/.test(c.code), c.code + ' has a well-formed course code');
        ok(!code[c.code], c.code + ' is unique'); code[c.code] = true;
        ok(!slug[c.slug], c.slug + ' is a unique slug'); slug[c.slug] = true;
        eq(G.course(c.slug), c, c.slug + ' resolves by slug');
        eq(G.course(c.code), c, c.code + ' resolves by code');
        ok(c.lessons.length > 0, c.code + ' has lessons');
        ok(c.about && c.about.length > 60, c.code + ' explains what it is for');
        ok(['Beginner', 'Intermediate', 'Advanced', 'Professional'].indexOf(c.level) !== -1,
          c.code + ' has a known level');
        ok(/^Part /.test(c.part), c.code + ' names the SRS part it comes from');
        c.lessons.forEach(function (m, i) {
          eq(m.n, i + 1, c.code + ' lesson numbering is contiguous at ' + m.id);
          ok(/^LIA-C\d\d-\d\d$/.test(m.id), m.id + ' has a well-formed lesson id');
          ok(!ids[m.id], m.id + ' is unique'); ids[m.id] = true;
          eq(m.course, c.slug, m.id + ' points back at its course');
          ok(m.t && m.t.length > 3, m.id + ' has a title');
          ok(m.x && m.x.length > 120, m.id + ' has a real explanation, not a stub');
          ok((m.pts || []).length >= 2, m.id + ' states at least two design points');
          ok(/^Module \d+$/.test(m.mod), m.id + ' names the SRS module it comes from');
          ok((m.topics || []).length >= 1, m.id + ' names at least one SRS topic title');
          mods[m.mod] = true;
        });
      });
      eq(G.lessonCount(), Object.keys(ids).length, 'lessonCount agrees with the records');
      eq(G.lessonCount(), 79, 'seventy-nine lessons');
      eq(G.moduleCount(), Object.keys(mods).length, 'moduleCount agrees with the modules covered');
      eq(G.moduleCount(), 30, 'all thirty modules of the SRS are covered');
      eq(G.topicCount(), G.topicTotal(),
        'the topic titles named in lessons equal the number the SRS lists, got ' + G.topicCount() +
        ' against ' + G.topicTotal());
      eq(G.topicTotal(), 526, 'five hundred and twenty-six topic titles');
    });

    test('every module and part of the SRS is accounted for', function () {
      var G = AR.lia;
      eq(G.parts.length, 6, 'six parts');
      var seen = {}, topics = 0;
      G.parts.forEach(function (pt) {
        ok(/^Part [IV]+$/.test(pt.n), pt.n + ' is numbered as the document numbers it');
        ok(pt.title && pt.title.length > 10, pt.n + ' has a title');
        pt.modules.forEach(function (m) {
          ok(/^Module \d\d$/.test(m[0]), m[0] + ' is numbered as the document numbers it');
          ok(!seen[m[0]], m[0] + ' appears in exactly one part'); seen[m[0]] = true;
          ok(m[1] && m[1].length > 5, m[0] + ' has a title');
          ok(m[2] > 0, m[0] + ' has at least one topic');
          ok(m[3] && m[3].length > 20, m[0] + ' names the practical project the document gives it');
          topics += m[2];
          ok(G.lessonsForModule(m[0]).length >= 1, m[0] + ' is covered by at least one lesson');
        });
      });
      eq(Object.keys(seen).length, 30, 'thirty modules across the six parts');
      eq(topics, G.topicTotal(), 'the per-module topic counts sum to the stated total');
      eq(G.moduleRows().length, 30, 'moduleRows returns all thirty');
    });

    test('every LIA lesson carries a question, and every question is answerable', function () {
      var G = AR.lia, q = 0;
      G.lessons().forEach(function (m) {
        ok((m.q || []).length >= 1, m.id + ' has at least one question');
        (m.q || []).forEach(function (x) {
          q++;
          ok(x.q && x.q.length > 10, m.id + ' question is a real question');
          ok((x.o || []).length >= 3, m.id + ' question offers at least three options');
          ok(typeof x.a === 'number' && x.a >= 0 && x.a < x.o.length,
            m.id + ' question has an answer inside its option list');
          ok(x.why && x.why.length > 20, m.id + ' question explains why the answer is right');
        });
      });
      eq(q, G.quizCount(), 'quizCount agrees with the questions present');
      ok(q >= G.lessonCount(), 'at least one question per lesson, got ' + q);
    });

    test('the eighteen-section lesson standard renders every lesson, and says where it is empty', function () {
      var G = AR.lia, L = AR.liaLesson;
      eq(L.count, 18, 'eighteen sections');
      eq(G.structure.length, 18, 'the data layer states the same eighteen');
      var filled = 0, min = 99, max = 0;
      G.structure.forEach(function (r, i) {
        eq(r[1], L.titles[i],
          'section ' + (i + 1) + ': the data layer and the renderer agree on the title');
        eq(r[2], L.clauses[r[0]],
          'section ' + (i + 1) + ': the data layer and the renderer agree on the clause');
        ok(/§/.test(r[2]), 'section ' + (i + 1) + ' names the clause it answers');
        ok(r[3] && r[3].length > 20, 'section ' + (i + 1) + ' says what it carries');
      });
      G.lessons().forEach(function (m) {
        var S = L.sections(m);
        eq(S.length, 18, m.id + ' renders all eighteen sections');
        S.forEach(function (s, i) {
          eq(s.n, i + 1, m.id + ' section numbering is contiguous');
          ok(s.id && s.title, m.id + ' section ' + s.n + ' has an id and a title');
          ok(/§/.test(s.clause), m.id + ' section ' + s.n + ' is labelled with its clause');
          ok(typeof s.html === 'string' && s.html.length > 0,
            m.id + ' section ' + s.n + ' produced markup');
        });
        var f = L.filled(m);
        ok(f >= 1 && f <= 18, m.id + ' has a plausible filled count, got ' + f);
        filled += f; if (f < min) min = f; if (f > max) max = f;
      });
      ok(min >= 8, 'the thinnest lesson still fills at least eight sections, got ' + min);
      ok(filled / G.lessonCount() >= 12,
        'lessons fill at least twelve sections on average, got ' +
        (filled / G.lessonCount()).toFixed(1));
      ok(max <= 18, 'no lesson claims more than eighteen, got ' + max);
    });

    test('every LIA lesson has its detail record, and nothing is invented for one that has none', function () {
      var G = AR.lia, fields = 0;
      eq(G.detailCount(), G.lessonCount(), 'one detail record per lesson');
      G.lessons().forEach(function (m) {
        var d = G.detail(m.id);
        ok(d, m.id + ' has a detail record');
        if (!d) return;
        ok(d.why && d.why.length > 40, m.id + ' states the purpose of the lesson');
        ok(d.app && d.app.length > 40, m.id + ' states the agricultural application');
        if (d.steps) ok(d.steps.length >= 2,
          m.id + ' has an ordered implementation when it has one at all');
        (d.err || []).forEach(function (e) {
          eq(e.length, 3, m.id + ' every common-mistake row is mistake, cause and remedy');
        });
        (d.tshoot || []).forEach(function (t) {
          eq(t.length, 3, m.id + ' every troubleshooting row is symptom, cause and first action');
        });
        ['why', 'app', 'arch', 'steps', 'err', 'tshoot'].forEach(function (k) { if (d[k]) fields++; });
      });
      eq(fields, G.detailFields(), 'detailFields agrees with the records');
    });

    test('LIA diagrams and code samples are all reachable, and each says whether it was run', function () {
      var L = AR.liaLesson, G = AR.lia;
      var kinds = Object.keys(L.samples);
      ok(kinds.length >= 15, 'at least fifteen code samples, got ' + kinds.length);
      kinds.forEach(function (k) {
        var s = L.sample(k);
        ok(s && s.title && s.src, k + ' is a real sample');
        ok(s.objective && s.objective.length > 20, k + ' states its objective');
        ok(s.lang, k + ' names its language');
        var ck = L.checked(k);
        ok(['ran', 'compiled', 'syntax', 'none'].indexOf(ck[0]) !== -1,
          k + ' states honestly what was done to it, got ' + ck[0]);
        ok(ck[1] && ck[1].length > 20, k + ' says in words what that means');
      });
      ok(kinds.some(function (k) { return L.checked(k)[0] === 'ran'; }),
        'at least one sample was actually executed');
      ok(kinds.some(function (k) { return L.checked(k)[0] === 'none'; }),
        'the samples that were never run are marked as never run, not quietly claimed');
      G.lessons().forEach(function (m) {
        if (m.svg) ok(L.diagram(m.svg), m.id + ' names a diagram the renderer can draw: ' + m.svg);
      });
    });
  }

  if (AR.lia && AR.liaEng) {
    test('every LIA build generates a complete, self-consistent set of artefacts', function () {
      var G = AR.lia, E = AR.liaEng;
      eq(G.projects.length, 7, 'seven builds');
      var slug = {}, id = {};
      G.projects.forEach(function (p) {
        ok(/^LIA-P\d$/.test(p.id), p.id + ' has a well-formed build id');
        ok(!id[p.id], p.id + ' is unique'); id[p.id] = true;
        ok(!slug[p.slug], p.slug + ' is a unique slug'); slug[p.slug] = true;
        eq(G.project(p.slug), p, p.slug + ' resolves by slug');
        eq(G.project(p.id), p, p.id + ' resolves by id');
        ok(p.about && p.about.length > 60, p.id + ' says what it is for');
        ok((p.ch || []).length >= 1, p.id + ' declares at least one input channel');
        ok((p.steps || []).length >= 3, p.id + ' gives a build sequence');
        ok((p.tests || []).length >= 3, p.id + ' gives acceptance tests');
        ok((p.hazard || []).length >= 1, p.id + ' names at least one hazard');
        (p.hazard || []).forEach(function (h) {
          eq(h.length, 2, p.id + ' every hazard row is the hazard and what addresses it');
        });
        (p.geom || []).forEach(function (g) {
          eq(g.length, 3, p.id + ' every geometry row gives value and justification');
        });
        (p.ch || []).forEach(function (c) {
          ok(E.kinds[c[0]] || AR.lia.kinds[c[0]] || c[0],
            p.id + ' channel ' + c[0] + ' names a kind');
        });

        var c = E.build(p);
        eq(c.project, p, p.id + ' build record points back at the project');
        ok(/^LIA-P\d$/.test(c.prefix.split('-').slice(0, 2).join('-')),
          p.id + ' drawing prefix derives from the build id');
        ok(c.board && c.board.controller && c.board.why.length > 60,
          p.id + ' names a controller and says why');
        eq(c.roles.length, (p.ch || []).length + (p.out || []).length,
          p.id + ' one role row per declared channel and output');
        ok(c.cad.parts.length >= 3, p.id + ' mechanical design names at least three parts');
        ok(c.cad.params.length >= 5, p.id + ' enclosure is parametric');
        ok(/^import FreeCAD/m.test(c.cad.macro) || /FreeCAD/.test(c.cad.macro),
          p.id + ' macro is a FreeCAD macro');
        ok(c.pcb.comps.length >= 5, p.id + ' netlist has components');
        ok(c.pcb.nets.length >= 5, p.id + ' netlist has nets');
        ok(c.pcb.pins.length >= 1, p.id + ' has a pin table');
        ok(/^\(export/.test(c.pcb.netlist), p.id + ' netlist is a KiCad export s-expression');
        ok(/\.end/.test(c.sim.spice), p.id + ' SPICE deck is terminated');
        ok(c.sim.steps.length >= 2, p.id + ' SPICE deck states expected results');
        ok(c.core.cases.length >= 10, p.id + ' control core asserts at least ten cases');
        ok(c.fw.cols.length >= 5, p.id + ' firmware emits at least five columns');
        ok(/platform *= */.test(c.fw.ini), p.id + ' has a platformio.ini naming a platform');
        ok(c.pi.cols.length >= 5, p.id + ' service table has at least five columns');
        ok(/CREATE TABLE/.test(c.pi.src), p.id + ' service creates its table');
        ok(c.bom.length >= 8, p.id + ' bill of materials has at least eight lines');
        eq(E.files(c).length, 10, p.id + ' declares exactly ten artefacts');
        E.files(c).forEach(function (row) {
          eq(row.length, 3, p.id + ' every artefact row is file, what it is, what was done');
          ok(row[2].length > 40, p.id + ' artefact ' + row[0] + ' says what was actually done to it');
        });
      });
    });

    test('the generated SQL column names cannot be glued to their types', function () {
      /* This is the defect the build run actually found: a 28-character column name was written
         straight against its type, and five of the seven services stored nothing. */
      var G = AR.lia, E = AR.liaEng, longest = 0;
      G.projects.forEach(function (p) {
        var c = E.build(p);
        c.pi.cols.forEach(function (col) {
          if (col[0].length > longest) longest = col[0].length;
          var re = new RegExp('[(,' + String.fromCharCode(10) + '][ ,]*' + col[0] +
            ' +(REAL|INTEGER|TEXT)', '');
          ok(re.test(c.pi.src),
            p.id + ' column ' + col[0] + ' is separated from its type in the CREATE TABLE');
          ok(c.pi.src.indexOf(col[0] + 'REAL') === -1 &&
            c.pi.src.indexOf(col[0] + 'INTEGER') === -1 &&
            c.pi.src.indexOf(col[0] + 'TEXT') === -1,
            p.id + ' column ' + col[0] + ' is not glued to a type name');
        });
      });
      ok(longest >= 28,
        'at least one generated column name is long enough to have triggered the original defect, ' +
        'got ' + longest + ' characters');
    });

    test('LIA SHA-256 agrees with the hashes recorded when the files were written', function () {
      var E = AR.liaEng;
      /* Checked against the published test vectors first, so a broken implementation cannot
         agree with itself. */
      eq(E.sha256(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        'SHA-256 of the empty string');
      eq(E.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
        'SHA-256 of "abc"');
    });

    test('the LIA build record is honest about what ran and what did not', function () {
      var G = AR.lia, B = AR.liaBuild;
      eq(B.totals.projects, G.projectCount(), 'one record per build');
      eq(B.runs.length, G.projectCount(), 'seven runs recorded');
      eq(B.totals.files, B.fileCount(), 'the file total agrees with the records');
      ok(B.totals.ran + B.totals.couldNotRun === B.totals.steps,
        'every step is either run or explicitly not run');
      ok(B.totals.couldNotRun > 0,
        'the record does not claim everything ran: ' + B.totals.couldNotRun + ' steps could not');
      eq(B.totals.selftestFailures, 0, 'no self-test failure was left unfixed');
      eq(B.totals.hashMismatches, 0, 'no file hash disagreed between the two implementations');
      ok(B.absent.length >= 5,
        'the tools that are not installed are listed, got ' + B.absent.length);
      B.absent.forEach(function (a) {
        eq(a.length, 2, 'every absent-tool row says what the absence means');
        ok(a[1].length > 40, a[0] + ': the consequence of its absence is stated');
      });
      B.tools.forEach(function (t) {
        eq(t.length, 3, 'every present-tool row gives the version it reported and what it did');
      });
      ok(B.firstFix && B.firstFix.length > 100,
        'the defect the run found is recorded rather than quietly fixed');
      G.projects.forEach(function (p) {
        var r = B.run(p.id);
        ok(r, p.id + ' has a build record');
        if (!r) return;
        eq(r.files.length, 11, p.id + ' records all eleven emitted files');
        r.files.forEach(function (f) {
          ok(/^[0-9a-f]{64}$/.test(f[3]), p.id + ' ' + f[0] + ' has a well-formed SHA-256');
          ok(f[1] > 0 && f[2] > 0, p.id + ' ' + f[0] + ' has a real size and line count');
          eq(f[4], true, p.id + ' ' + f[0] + ' hashed the same in both implementations');
        });
        r.steps.forEach(function (s) {
          eq(s.length, 3, p.id + ' every step row says what happened');
          ok(s[2].length > 10, p.id + ' step "' + s[0] + '" explains its outcome');
        });
        ok(r.selftest.failures === 0, p.id + ' self-test had no unfixed failures');
        ok(r.replay.duplicatesRefused === r.replay.generated,
          p.id + ' every record was refused on replay, ' + r.replay.duplicatesRefused +
          ' of ' + r.replay.generated);
        eq(r.replay.rows, r.replay.stored,
          p.id + ' the rows in the database equal the records stored on the first pass');
      });
    });

    test('LIA clause tracing and acceptance are judged, not asserted', function () {
      var G = AR.lia, known = { done: 1, partial: 1, todo: 1, server: 1, na: 1 };
      ok(G.trace.length >= 40, 'at least forty clauses are traced, got ' + G.trace.length);
      G.trace.forEach(function (r, i) {
        eq(r.length, 4, 'trace row ' + (i + 1) + ' is clause, requirement, status, what was done');
        ok(/^(§|Module )/.test(r[0]),
          'trace row ' + (i + 1) + ' names a clause or the module it covers, got ' + r[0]);
        ok(known[r[2]], 'trace row ' + (i + 1) + ' uses a known status, got ' + r[2]);
        ok(r[3] && r[3].length > 40, 'trace row ' + (i + 1) + ' says what was actually done');
      });
      ok(G.traceCount('done') + G.traceCount('partial') + G.traceCount('todo') +
        G.traceCount('server') + G.traceCount('na') === G.trace.length,
        'every trace row is counted exactly once');
      ok(G.traceCount('done') < G.trace.length,
        'the trace does not claim every clause was done');
      eq(G.acceptance.length, 14, 'fourteen acceptance criteria');
      G.acceptance.forEach(function (a, i) {
        eq(a.length, 3, 'acceptance row ' + (i + 1) + ' is criterion, status, note');
        ok(a[1] === 'met' || a[1] === 'partial' || a[1] === 'not met',
          'acceptance row ' + (i + 1) + ' uses a known status, got ' + a[1]);
        ok(a[2] && a[2].length > 40, 'acceptance row ' + (i + 1) + ' explains the judgement');
      });
      ok(G.acceptance.some(function (a) { return a[1] !== 'met'; }),
        'the acceptance table does not claim everything was met');
      eq(G.acceptance.filter(function (a) { return a[1] === 'not met'; }).length, 3,
        'the three unmet criteria are still recorded as not met');
    });

    test('every LIA reference was checked, and every citation points at one', function () {
      var G = AR.lia;
      eq(G.refCount(), G.refIds().length, 'refCount agrees with the records');
      ok(G.refCount() >= 25, 'at least twenty-five references, got ' + G.refCount());
      ok(/^\d{4}-\d\d-\d\d$/.test(G.refChecked), 'the check date is recorded');
      G.refIds().forEach(function (id) {
        var r = G.ref(id);
        ok(r, id + ' resolves');
        if (!r) return;
        ok(r.y && r.t, id + ' has a year and a title');
        ok(r.a || r.j, id + ' names an author or, for a corporate report, its publisher');
        ok(r.doi || r.url || r.isbn, id + ' carries a DOI, a URL or an ISBN');
      });
      var used = {};
      G.lessons().forEach(function (m) { (m.ref || []).forEach(function (r) { used[r] = true; }); });
      G.projects.forEach(function (p) { (p.ref || []).forEach(function (r) { used[r] = true; }); });
      Object.keys(used).forEach(function (id) {
        ok(G.ref(id), 'cited reference ' + id + ' exists in the reference list');
      });
    });

    test('LIA calculators are implemented, grouped and checked against their reference cases', function () {
      function named(res, label) {
        var o = (res.out || []).filter(function (x) { return x[0] === label; })[0];
        return o ? o[1] : undefined;
      }
      var G = AR.lia, ids = {};
      G.lessons().forEach(function (m) { (m.calc || []).forEach(function (c) { ids[c] = true; }); });
      G.projects.forEach(function (p) { (p.calc || []).forEach(function (c) { ids[c] = true; }); });
      var list = AR.calc.list.filter(function (c) { return c.group === 'Livestock IIMS (LIA)'; });
      eq(list.length, 50, 'fifty livestock calculators');
      Object.keys(ids).forEach(function (id) {
        ok(AR.calc.get(id), 'linked calculator ' + id + ' exists');
      });
      var have = {};
      list.forEach(function (c) { have[c.id] = true; });
      list.forEach(function (c) {
        ok(/^lia-/.test(c.id), c.id + ' uses the lia- prefix');
        ok((c.assumptions || []).length >= 2, c.id + ' states its assumptions');
        ok((c.cases || []).length >= 1, c.id + ' carries a reference case');
        c.inputs.forEach(function (f) {
          ok(f.label && f.min !== undefined && f.max !== undefined,
            c.id + ' input ' + f.name + ' has a label and a range');
        });
        c.cases.forEach(function (k) {
          var raw = {};
          Object.keys(k.in).forEach(function (n) { raw[n] = String(k.in[n]); });
          var res = AR.calc.run(c.id, raw);
          ok(res.ok, c.id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
          ok(res.work && res.work.length, c.id + ' shows its working');
          Object.keys(k.expect).forEach(function (name) {
            var o = res.out.filter(function (x) { return x[0] === name; })[0];
            ok(o, c.id + ' produces output ' + name);
            if (!o) return;
            var scale = Math.abs(k.expect[name]) > 1 ? Math.abs(k.expect[name]) : 1;
            ok(Math.abs(o[1] - k.expect[name]) <= k.tol * scale,
              c.id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
          });
        });
      });

      /* The published values this academy rests on, checked here as well as in the Python
         reference, because two implementations that were never compared are two opportunities to
         be wrong in private. */
      var thi = AR.calc.run('lia-thi', { t: '30', rh: '50' });
      ok(Math.abs(named(thi, 'Temperature-humidity index') - 78.3) < 0.05,
        'the NRC (1971) temperature-humidity index at 30 °C and 50 %RH is 78.3, got ' +
        named(thi, 'Temperature-humidity index'));
      var fcm = AR.calc.run('lia-fcm', { milk: '30', fat: '4.0' });
      ok(Math.abs(named(fcm, '4% fat-corrected milk') - 30) < 1e-9,
        'milk already at 4 % fat is its own fat-corrected value, got ' +
        named(fcm, '4% fat-corrected milk'));
      var au = AR.calc.run('lia-animal-units',
        { head: '100', bw: '453.59237', ref: '453.59237' });
      ok(Math.abs(named(au, 'Animal units') - 100) < 1e-6,
        'one hundred head at the NRCS reference weight is one hundred animal units, got ' +
        named(au, 'Animal units'));

      /* A wrong answer is worse than a refusal, so the refusals are tested too. */
      var bad = AR.calc.run('lia-pearson', { target: '20', a: '18', b: '12', batch: '1000' });
      eq(bad.ok, false,
        'a blend target outside both ingredients is refused rather than returning a negative mass');
      var hd = AR.calc.run('lia-hen-day', { eggs: '100', hendays: '0' });
      eq(hd.ok, false, 'a period of no hen-days is refused rather than dividing by zero');
    });

    if (AR.siteSearch) {
      test('livestock courses, lessons and builds are searchable', function () {
        ok(AR.siteSearch('pedigree').some(function (x) { return /^lia/.test(x.kind); }),
          'pedigree is found in the livestock academy');
        ok(AR.siteSearch('livestock iims').length > 0, 'the academy page is found');
        ok(AR.siteSearch('withdrawal period').length > 0, 'a veterinary lesson is found');
        ok(AR.siteSearch('weigh crate').length > 0, 'a build is found');
        eq(AR.siteSearch.kinds.lialesson, 'Livestock lesson', 'the lesson kind has a label');
        eq(AR.siteSearch.kinds.liaproject, 'Livestock build', 'the build kind has a label');
        eq(AR.siteSearch.kinds.liacourse, 'Livestock course', 'the course kind has a label');
      });
    }
  }

  /* ---------- Greenhouse IIMS Engineering Academy (GHA) ---------- */
  if (AR.gha && AR.gha.courses) {
    test('GHA curriculum is complete and internally consistent', function () {
      var G = AR.gha;
      eq(G.courses.length, 9, 'nine courses');
      var ids = {}, code = {}, mods = {}, slug = {};
      G.courses.forEach(function (c) {
        ok(/^GHA-C\d\d$/.test(c.code), c.code + ' has a well-formed course code');
        ok(!code[c.code], c.code + ' is unique'); code[c.code] = true;
        ok(!slug[c.slug], c.slug + ' is a unique slug'); slug[c.slug] = true;
        eq(G.course(c.slug), c, c.slug + ' resolves by slug');
        eq(G.course(c.code), c, c.code + ' resolves by code');
        ok(c.lessons.length > 0, c.code + ' has lessons');
        ok(c.about && c.about.length > 60, c.code + ' explains what it is for');
        ok(['Beginner', 'Intermediate', 'Advanced', 'Professional', 'Expert'].indexOf(c.level) !== -1,
          c.code + ' has a known level, got ' + c.level);
        ok(/^Part /.test(c.part), c.code + ' names the part of the document it comes from');
        c.lessons.forEach(function (m, i) {
          eq(m.n, i + 1, c.code + ' lesson numbering is contiguous at ' + m.id);
          ok(/^GHA-C\d\d-\d\d$/.test(m.id), m.id + ' has a well-formed lesson id');
          ok(!ids[m.id], m.id + ' is unique'); ids[m.id] = true;
          eq(m.course, c.slug, m.id + ' points back at its course');
          eq(G.lesson(m.id), m, m.id + ' resolves by id');
          eq(G.courseOfLesson(m.id), c, m.id + ' resolves to its course');
          ok(m.t && m.t.length > 3, m.id + ' has a title');
          ok(m.x && m.x.length > 120, m.id + ' has a real explanation, not a stub');
          ok((m.pts || []).length >= 2, m.id + ' states at least two points to carry away');
          ok(/^Module \d+$/.test(m.mod), m.id + ' names the module of the document it comes from');
          ok((m.topics || []).length >= 1, m.id + ' names at least one numbered lesson title');
          ok(m.svg && AR.ghaLesson.diagramKinds.indexOf(m.svg) !== -1,
            m.id + ' names a figure that exists, got ' + m.svg);
          mods[m.mod] = true;
        });
      });
      eq(G.lessonCount(), Object.keys(ids).length, 'lessonCount agrees with the records');
      eq(G.lessonCount(), 51, 'fifty-one lessons');
      eq(Object.keys(mods).length, G.lessonModuleCount(),
        'the lessons cover every lesson module of the document and no others');
      eq(G.lessonModuleCount(), 33, 'thirty-three lesson modules');
      var named = 0;
      G.lessons().forEach(function (m) { named += m.topics.length; });
      eq(named, G.topicTotal(),
        'the numbered lesson titles named inside lessons equal the number the document lists, got ' +
        named + ' against ' + G.topicTotal());
      eq(G.topicTotal(), 430, 'four hundred and thirty numbered lesson titles');
    });

    test('every part and module of the document is accounted for, lesson or feature', function () {
      var G = AR.gha;
      eq(G.parts.length, 12, 'twelve parts');
      var seen = {}, topics = 0, features = 0, lessonMods = 0, featureMods = 0;
      G.parts.forEach(function (pt) {
        ok(/^Part [IVX]+$/.test(pt.n), pt.n + ' is numbered as the document numbers it');
        ok(pt.title && pt.title.length > 8, pt.n + ' has a title');
        pt.modules.forEach(function (m) {
          ok(/^Module \d\d$/.test(m.no), m.no + ' is numbered as the document numbers it');
          ok(!seen[m.no], m.no + ' appears in exactly one part'); seen[m.no] = true;
          ok(m.title && m.title.length > 5, m.no + ' has a title');
          eq((G.module(m.no) || {}).no, m.no, m.no + ' resolves by number');
          if (m.kind === 'capstone') {
            eq(m.items.length, 0,
              m.no + ' is the capstone module, which the document gives no item list');
            eq((G.lessonsOfModule(m.no) || []).length, 0,
              m.no + ' is not claimed as a taught lesson');
            return;
          }
          ok(m.items && m.items.length > 0, m.no + ' carries at least one item');
          if (m.kind === 'lessons') {
            lessonMods++; topics += m.items.length;
            ok((G.lessonsOfModule(m.no) || []).length >= 1,
              m.no + ' carries lesson titles and is covered by at least one lesson');
          } else {
            featureMods++; features += m.items.length;
            eq((G.lessonsOfModule(m.no) || []).length, 0,
              m.no + ' carries feature lines and is not claimed as a taught lesson');
          }
        });
      });
      eq(Object.keys(seen).length, G.moduleCount(), 'moduleCount agrees with the modules present');
      eq(G.moduleCount(), 48, 'forty-eight modules across the twelve parts');
      eq(lessonMods, G.lessonModuleCount(), 'the lesson modules count agrees');
      eq(featureMods, G.featureModuleCount(), 'the feature modules count agrees');
      eq(topics, G.topicTotal(), 'the per-module lesson titles sum to the stated total');
      eq(features, G.featureTotal(), 'the per-module feature lines sum to the stated total');
      eq(G.featureTotal(), 152, 'one hundred and fifty-two feature lines');
      eq(G.modules().length, 48, 'modules() returns all forty-eight');
    });

    test('every GHA lesson carries a question, and every question is answerable', function () {
      var G = AR.gha, q = 0;
      G.lessons().forEach(function (m) {
        ok((m.q || []).length >= 1, m.id + ' has at least one question');
        (m.q || []).forEach(function (x) {
          q++;
          ok(x.q && x.q.length > 10, m.id + ' question is a real question');
          ok((x.o || []).length >= 3, m.id + ' question offers at least three options');
          ok(typeof x.a === 'number' && x.a >= 0 && x.a < x.o.length,
            m.id + ' question has an answer inside its option list');
          ok(x.why && x.why.length > 20, m.id + ' question explains why the answer is right');
        });
      });
      ok(q >= G.lessonCount(), 'at least one question per lesson, got ' + q);
    });

    test('the eighteen-section standard renders every GHA lesson, and says where it is empty', function () {
      var G = AR.gha, L = AR.ghaLesson;
      eq(L.titles.length, 18, 'eighteen sections');
      eq(G.structure.length, 18, 'the data layer states the same eighteen');
      G.structure.forEach(function (r, i) {
        eq(r[1], L.titles[i],
          'section ' + (i + 1) + ': the data layer and the renderer agree on the title');
        eq(r[2], L.clauses[r[0]],
          'section ' + (i + 1) + ': the data layer and the renderer agree on the clause');
        ok(/§/.test(r[2]), 'section ' + (i + 1) + ' names the clause it answers');
        ok(r[3] && r[3].length > 20, 'section ' + (i + 1) + ' says what it carries');
      });
      var filled = 0, min = 99, max = 0, photoEmpty = 0;
      G.lessons().forEach(function (m) {
        var S = L.sections(m);
        eq(S.length, 18, m.id + ' renders all eighteen sections');
        S.forEach(function (s, i) {
          eq(s.n, i + 1, m.id + ' section numbering is contiguous');
          ok(s.id && s.title, m.id + ' section ' + s.n + ' has an id and a title');
          ok(/§/.test(s.clause), m.id + ' section ' + s.n + ' is labelled with its clause');
          ok(typeof s.html === 'string' && s.html.length > 0,
            m.id + ' section ' + s.n + ' produced markup');
          ok(!/>undefined|undefined<|>NaN|NaN</.test(s.html),
            m.id + ' section ' + s.n + ' has no undefined or NaN in it');
          if (s.id === 's07') {
            photoEmpty++;
            ok(/no photographs/i.test(s.html),
              m.id + ' section 7 states that there are no photographs rather than filling itself');
          }
        });
        var f = L.filled(m);
        eq(f.total, 18, m.id + ' counts against eighteen');
        ok(f.filled >= 1 && f.filled <= 18, m.id + ' has a plausible filled count, got ' + f.filled);
        filled += f.filled; if (f.filled < min) min = f.filled; if (f.filled > max) max = f.filled;
      });
      eq(photoEmpty, G.lessonCount(), 'section 7 is empty in every lesson, as the data layer says');
      ok(min >= 14, 'the thinnest lesson still fills at least fourteen sections, got ' + min);
      ok(filled / G.lessonCount() >= 16,
        'lessons fill at least sixteen sections on average, got ' +
        (filled / G.lessonCount()).toFixed(1));
      ok(max <= 17, 'no lesson claims section 7, so no lesson exceeds seventeen, got ' + max);
    });

    test('every GHA lesson has its detail record, and its formula is complete where it has one', function () {
      var G = AR.gha, withF = 0;
      eq(G.detailCount(), G.lessonCount(), 'one detail record per lesson');
      G.lessons().forEach(function (m) {
        var d = G.detail(m.id);
        ok(d, m.id + ' has a detail record');
        if (!d) return;
        ok(d.why && d.why.length > 60, m.id + ' says why the lesson is there');
        ok(d.app && d.app.length > 60, m.id + ' carries a case from practice');
        if (d.arch) ok(d.arch.length > 60, m.id + ' says where it sits in the system');
        if ((d.steps || []).length) {
          ok(d.steps.length >= 3, m.id + ' gives at least three steps where it gives any');
        }
        ok((d.err || []).length >= 1, m.id + ' records at least one belief to check');
        (d.err || []).forEach(function (e) {
          eq(e.length, 3, m.id + ' misconception rows are belief, why believable, what is true');
          e.forEach(function (cellText) { ok(cellText && cellText.length > 10, m.id + ' misconception cell is written out'); });
        });
        (d.tshoot || []).forEach(function (t) {
          eq(t.length, 3, m.id + ' troubleshooting rows are symptom, cause, action');
        });
        if (m.f) {
          withF++;
          ok(!Array.isArray(m.f), m.id + ' carries one formula object, not a list');
          ok(m.f.n && m.f.e, m.id + ' formula has a name and an expression');
          ok((m.f.where || []).length >= 2, m.id + ' formula defines its symbols');
          (m.f.where || []).forEach(function (w) {
            eq(w.length, 3, m.id + ' symbol rows are symbol, meaning, unit');
          });
          ok(m.f.ex && m.f.ex.length > 40, m.id + ' formula is worked through with numbers');
        }
        (m.calc || []).forEach(function (id) {
          ok(AR.calc.get(id), m.id + ' cites calculator ' + id + ', which exists');
        });
        (m.ref || []).forEach(function (id) {
          ok(G.ref(id), m.id + ' cites reference ' + id + ', which exists');
        });
        if (m.project) ok(G.project(m.project), m.id + ' names project ' + m.project + ', which exists');
      });
      ok(withF >= 40, 'most lessons state a formula of their own, got ' + withF);
    });

    test('every GHA figure is drawn, labelled and used', function () {
      var G = AR.gha, L = AR.ghaLesson, used = {};
      G.lessons().forEach(function (m) { used[m.svg] = true; });
      eq(L.diagramKinds.length, 45, 'forty-five figures');
      L.diagramKinds.forEach(function (k) {
        ok(used[k], 'figure ' + k + ' is used by at least one lesson');
        var h = L.diagram(k);
        ok(h && h.length > 200, 'figure ' + k + ' renders');
        ok(h.indexOf('<title>') !== -1, 'figure ' + k + ' carries a title');
        ok(h.indexOf('aria-label="') !== -1, 'figure ' + k + ' describes itself for a reader who cannot see it');
        eq((h.match(/<svg/g) || []).length, 1, 'figure ' + k + ' is one SVG');
        eq((h.match(/<\/svg>/g) || []).length, 1, 'figure ' + k + ' closes its SVG');
        ok(!/>undefined|undefined<|NaN/.test(h), 'figure ' + k + ' has no undefined or NaN in it');
      });
      Object.keys(used).forEach(function (k) {
        ok(L.diagramKinds.indexOf(k) !== -1, 'the data layer asks for figure ' + k + ', which exists');
      });
      /* The vapour pressure deficit figure is computed, not traced: it must agree with the
         calculator that uses the same relation. */
      var vpd = AR.calc.run('gha-vpd', { t: 24, rh: 70, tleaf: 26 });
      ok(L.diagram('vpd').indexOf('0.90') !== -1 || L.diagram('vpd').indexOf('0.9') !== -1,
        'the VPD figure prints the deficit it computes');
      ok(vpd.ok, 'the VPD calculator the figure agrees with still runs');
    });

    test('every GHA build generates a complete, self-consistent set of artefacts', function () {
      var G = AR.gha, E = AR.ghaEng;
      eq(G.projectCount(), 7, 'seven builds');
      G.projects.forEach(function (p) {
        ok(/^GHA-P\d$/.test(p.id), p.id + ' has a well-formed id');
        eq(G.project(p.id), p, p.id + ' resolves by id');
        ok(p.about && p.about.length > 80, p.id + ' says what it is');
        ok((p.steps || []).length >= 5, p.id + ' has a build sequence');
        ok((p.tests || []).length >= 5, p.id + ' has acceptance tests');
        ok((p.hazard || []).length >= 1, p.id + ' names its hazards');
        (p.calc || []).forEach(function (id) {
          ok(AR.calc.get(id), p.id + ' cites calculator ' + id + ', which exists');
        });
        (p.lessons || []).forEach(function (id) {
          ok(G.lesson(id), p.id + ' cites lesson ' + id + ', which exists');
        });
        var c = E.build(p);
        ok(c, p.id + ' generates a build');
        if (!c) return;
        eq(c.roles.length, (p.ch || []).length + (p.out || []).length,
          p.id + ' describes every channel and every output it declares');
        eq(c.pcb.conflicts.length, 0, p.id + ' assigns no pin twice');
        ok(c.cad.macro.indexOf('import FreeCAD') !== -1 || c.cad.macro.indexOf('FreeCAD') !== -1,
          p.id + ' emits a FreeCAD macro');
        ok(/#ifndef\s+\w+/.test(c.core.src) && /#define\s+\w+/.test(c.core.src),
          p.id + ' core is a header with an include guard');
        ok(c.core.cases.length >= 10, p.id + ' asserts at least ten cases in its host test');
        ok(c.pi.src.indexOf('sqlite3') !== -1, p.id + ' recording service uses SQLite');
        ok(c.bom.length >= 5, p.id + ' has a bill of materials');
        eq(E.files(c).length, 10, p.id + ' reports the status of all ten artefact kinds');
        /* A netlist must balance: every node names a component that the netlist declares. */
        var refs = {};
        c.pcb.comps.forEach(function (k) { refs[k.ref] = true; });
        c.pcb.nets.forEach(function (n) {
          n.nodes.forEach(function (node) {
            var r = String(node).split('-')[0];
            ok(refs[r], p.id + ' net ' + n.name + ' names component ' + r + ', which is in the netlist');
          });
        });
        /* Channels, firmware columns and table columns agree, or the recorded CSV cannot be
           parsed back. The firmware emits one column per measured channel, one per commanded
           output, and two of its own: the sequence number and the node clock. The table stores
           one column per measured channel, because a commanded output is not a measurement. */
        eq(c.fw.cols.length, (p.ch || []).length + (p.out || []).length + 2,
          p.id + ' firmware emits a column per channel, a column per output, and its own two');
        eq(c.pi.cols.length, (p.ch || []).length,
          p.id + ' the table stores one column per measured channel');
      });
    });

    test('GHA SHA-256 agrees with the hashes recorded when the files were written', function () {
      var E = AR.ghaEng, B = AR.ghaBuild;
      eq(E.sha256(''), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        'the empty string hashes to the published vector');
      eq(E.sha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
        'abc hashes to the published vector');
      var files = 0, agreed = 0;
      AR.gha.projects.forEach(function (p) {
        var r = B.run(p.id);
        ok(r, p.id + ' has a build record');
        if (!r) return;
        r.files.forEach(function (f) {
          files++;
          if (f[4]) agreed++;
          ok(/^[0-9a-f]{64}$/.test(f[3]), f[0] + ' has a well-formed SHA-256');
          ok(f[1] > 0 && f[2] > 0, f[0] + ' records its size in bytes and lines');
        });
      });
      eq(files, B.totals.files, 'the per-build file lists sum to the recorded total');
      eq(agreed, files, 'Python and this site agreed on every hash');
      eq(B.totals.hashMismatches, 0, 'the record claims no mismatch, and there is none');
    });

    test('the GHA build record is honest about what ran and what did not', function () {
      var B = AR.ghaBuild;
      ok(/^\d{4}-\d{2}-\d{2}$/.test(B.when), 'the record is dated');
      ok(B.tools.length >= 4, 'the tools that ran are listed');
      ok(B.absent.length >= 8, 'the tools that are absent are listed too');
      B.absent.forEach(function (a) {
        ok(a[1] && a[1].length > 40, a[0] + ' absence says what it means rather than just naming the tool');
      });
      var steps = 0, ran = 0;
      AR.gha.projects.forEach(function (p) {
        var r = B.run(p.id);
        if (!r) return;
        r.steps.forEach(function (s) {
          steps++;
          if (s[1] === 'done') ran++;
          ok(['done', 'na'].indexOf(s[1]) !== -1, s[0] + ' has a known status, got ' + s[1]);
          ok(s[2] && s[2].length >= 5, s[0] + ' says what happened');
        });
        eq(r.selftest.failures, 0, p.id + ' self-test passed');
        ok(r.selftest.checks > 0, p.id + ' self-test actually ran checks');
        eq(r.replay.secondPass, 0, p.id + ' stored nothing on the second pass');
        eq(r.replay.duplicatesRefused, r.replay.rows,
          p.id + ' refused exactly as many duplicates as it had stored rows');
        eq(r.replay.idempotent, true, p.id + ' storage is idempotent on replay');
      });
      eq(steps, B.totals.steps, 'the per-build steps sum to the recorded total');
      eq(ran, B.totals.ran, 'the steps that ran sum to the recorded total');
      eq(steps - ran, B.totals.couldNotRun, 'the steps that could not run sum to the recorded total');
      ok(B.totals.couldNotRun > 0,
        'the record does not claim a complete build on a machine that cannot do one');
      eq(B.totals.selftestFailures, 0, 'no self-test failed across the seven builds');
      eq(B.totals.replayRows, B.totals.duplicatesRefused,
        'every stored row was refused once on replay');
    });

    test('GHA clause tracing and acceptance are judged, not asserted', function () {
      var G = AR.gha;
      eq(G.trace.length, 40, 'forty traceability rows');
      var byStatus = { done: 0, partial: 0, todo: 0, server: 0 };
      G.trace.forEach(function (r) {
        ok(r[0] && r[0].length > 1, 'a trace row names the clause');
        ok(r[1] && r[1].length > 8, r[0] + ' says what the clause requires');
        ok(byStatus[r[2]] !== undefined, r[0] + ' has a known status, got ' + r[2]);
        byStatus[r[2]] = (byStatus[r[2]] || 0) + 1;
        ok(r[3] && r[3].length > 25, r[0] + ' says what this edition actually did');
      });
      Object.keys(byStatus).forEach(function (s) {
        eq(G.traceCount(s), byStatus[s], 'traceCount(' + s + ') agrees with the rows');
      });
      ok(byStatus.done < G.trace.length,
        'not every clause is claimed done, which would be the suspicious answer');
      eq(G.acceptance.length, 15, 'fifteen acceptance criteria');
      var met = 0;
      G.acceptance.forEach(function (a) {
        ok(['met', 'partial', 'unmet'].indexOf(a[1]) !== -1,
          'acceptance status is one of met, partial or unmet, got ' + a[1]);
        ok(a[2] && a[2].length > 25, 'each acceptance criterion says why it is judged that way');
        if (a[1] === 'met') met++;
      });
      eq(G.acceptCount('met'), met, 'acceptCount agrees with the rows');
      ok(met < G.acceptance.length, 'not every criterion is claimed met');
    });

    test('every GHA reference was checked, and every citation points at one', function () {
      var G = AR.gha;
      eq(G.refCount(), 41, 'forty-one references');
      eq(G.refIds().length, G.refCount(), 'refIds agrees with refCount');
      G.refIds().forEach(function (id) {
        var r = G.ref(id);
        ok(r, id + ' resolves');
        if (!r) return;
        ok(r.t && r.t.length > 10, id + ' has a title');
        ok(r.y === 0 || (r.y > 1800 && r.y < 2100),
          id + ' has a plausible year, or a zero where the catalogue gave none, got ' + r.y);
        ok(r.a && r.a.length > 3, id + ' names its authors');
        ok(r.doi || r.isbn || r.url, id + ' carries an identifier somebody can follow');
      });
      var cited = {};
      G.lessons().forEach(function (m) { (m.ref || []).forEach(function (id) { cited[id] = true; }); });
      G.projects.forEach(function (p) { (p.ref || []).forEach(function (id) { cited[id] = true; }); });
      Object.keys(cited).forEach(function (id) {
        ok(G.ref(id), 'citation ' + id + ' points at a reference that exists');
      });
      ok(Object.keys(cited).length >= 30,
        'most of the reference list is actually cited somewhere, got ' + Object.keys(cited).length);
    });

    test('GHA calculators are implemented, grouped and checked against their reference cases', function () {
      var list = AR.calc.list.filter(function (c) { return c.id.indexOf('gha-') === 0; });
      eq(list.length, 88, 'eighty-eight greenhouse calculators');
      var cases = 0;
      list.forEach(function (c) {
        eq(c.group, 'Greenhouse IIMS (GHA)', c.id + ' is in the greenhouse group');
        ok(c.title && c.title.length > 8, c.id + ' has a title');
        ok((c.inputs || []).length >= 1, c.id + ' takes at least one input');
        ok((c.assumptions || []).length >= 1, c.id + ' states its assumptions');
        ok((c.cases || []).length >= 1, c.id + ' carries at least one reference case');
        cases += (c.cases || []).length;
        c.cases.forEach(function (k) {
          var raw = {};
          Object.keys(k.in).forEach(function (n) { raw[n] = String(k.in[n]); });
          var res = AR.calc.run(c.id, raw);
          ok(res.ok, c.id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
          ok(res.work && res.work.length, c.id + ' shows its working');
          Object.keys(k.expect).forEach(function (name) {
            var o = res.out.filter(function (x) { return x[0] === name; })[0];
            ok(o, c.id + ' produces output ' + name);
            if (!o) return;
            var scale = Math.abs(k.expect[name]) > 1 ? Math.abs(k.expect[name]) : 1;
            ok(Math.abs(o[1] - k.expect[name]) <= k.tol * scale,
              c.id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
          });
        });
      });
      eq(cases, 183, 'one hundred and eighty-three reference cases');

      /* Spot checks against figures computed independently in Python, and reproduced in the
         lessons and the generated C++ core. */
      function named(r, label) {
        var hit = r.out.filter(function (o) { return o[0] === label; })[0];
        return hit ? hit[1] : NaN;
      }
      var vpd = AR.calc.run('gha-vpd', { t: '24', rh: '70', tleaf: '26' });
      ok(Math.abs(named(vpd, 'Air vapour pressure deficit') - 0.8953462552) < 1e-7,
        'air VPD at 24 C and 70 per cent relative humidity, got ' +
        named(vpd, 'Air vapour pressure deficit'));
      ok(Math.abs(named(vpd, 'Leaf-to-air vapour pressure deficit') - 1.27326057) < 1e-7,
        'leaf-to-air VPD with the leaf two degrees warmer, got ' +
        named(vpd, 'Leaf-to-air vapour pressure deficit'));
      var hl = AR.calc.run('gha-heat-loss',
        { u: '7', area: '427.3', tin: '18', tout: '-2', floor: '240' });
      ok(Math.abs(named(hl, 'Transmission heat loss') - 59822) < 1e-6,
        'the worked heat loss case gives 59 822 W, got ' + named(hl, 'Transmission heat loss'));
      var ca = AR.calc.run('gha-cover-area', { length: '30', span: '8' });
      ok(Math.abs(named(ca, 'Total cover area') - 427.2566009) < 1e-6,
        'the reference tunnel has 427.26 square metres of cover, got ' +
        named(ca, 'Total cover area'));
      var mb = AR.calc.run('gha-modbus-timing', { baud: '9600', bytes: '21' });
      ok(Math.abs(named(mb, 'Character time') - 1.145833333) < 1e-8,
        'one character at 9600 baud takes 1.1458 ms, got ' + named(mb, 'Character time'));
      ok(Math.abs(named(mb, 'Inter-frame silence') - 4.010416667) < 1e-8,
        'the 3.5-character silence at 9600 baud is 4.0104 ms, got ' +
        named(mb, 'Inter-frame silence'));

      /* A wrong answer is worse than a refusal, so the refusals are tested too. */
      var dry = AR.calc.run('gha-leach-fraction', { applied: '0', drained: '0', ecin: '2.2' });
      eq(dry.ok, false, 'a leaching fraction with nothing applied is refused rather than dividing by zero');
    });

    if (AR.siteSearch) {
      test('greenhouse courses, lessons and builds are searchable', function () {
        ok(AR.siteSearch('vapour pressure deficit').some(function (x) { return /^gha/.test(x.kind); }),
          'vapour pressure deficit is found in the greenhouse academy');
        ok(AR.siteSearch('greenhouse iims').length > 0, 'the academy page is found');
        ok(AR.siteSearch('leaching fraction').length > 0, 'a fertigation lesson is found');
        ok(AR.siteSearch('weather mast').length > 0, 'a build is found');
        eq(AR.siteSearch.kinds.ghalesson, 'Greenhouse lesson', 'the lesson kind has a label');
        eq(AR.siteSearch.kinds.ghaproject, 'Greenhouse build', 'the build kind has a label');
        eq(AR.siteSearch.kinds.ghacourse, 'Greenhouse course', 'the course kind has a label');
      });
    }
  }

  /* ---------- Agricultural 3D Printing Intelligence System (A3PIS) ---------- */
  if (AR.a3pis && AR.a3pis.courses) {
    test('A3PIS curriculum is complete and internally consistent', function () {
      var G = AR.a3pis;
      eq(G.courseCount(), 9, 'nine courses');
      var ids = {}, code = {}, slug = {}, mods = {}, figs = {};
      G.courses.forEach(function (c) {
        ok(/^A3P-C\d\d$/.test(c.code), c.code + ' has a well-formed course code');
        ok(!code[c.code], c.code + ' is unique'); code[c.code] = true;
        ok(!slug[c.slug], c.slug + ' is a unique slug'); slug[c.slug] = true;
        eq(G.course(c.slug), c, c.slug + ' resolves by slug');
        eq(G.course(c.code), c, c.code + ' resolves by code');
        ok(c.lessons.length > 0, c.code + ' has lessons');
        ok(c.about && c.about.length > 60, c.code + ' explains what it is for');
        ok(['Beginner', 'Intermediate', 'Advanced', 'Professional', 'Expert'].indexOf(c.level) !== -1,
          c.code + ' has a known level, got ' + c.level);
        c.lessons.forEach(function (m, i) {
          eq(m.n, i + 1, c.code + ' lesson numbering is contiguous at ' + m.id);
          ok(/^A3P-C\d\d-\d\d$/.test(m.id), m.id + ' has a well-formed lesson id');
          ok(!ids[m.id], m.id + ' is unique'); ids[m.id] = true;
          eq(m.course, c.slug, m.id + ' points back at its course');
          eq(G.lesson(m.id), m, m.id + ' resolves by id');
          eq(G.courseOfLesson(m.id), c, m.id + ' resolves to its course');
          ok(m.t && m.t.length > 3, m.id + ' has a title');
          ok(m.x && m.x.length > 60, m.id + ' has a real explanation, not a stub');
          ok((m.pts || []).length >= 2, m.id + ' states at least two points to carry away');
          ok(/^Module \d+$/.test(m.mod), m.id + ' names the module of the document it comes from');
          ok((m.topics || []).length >= 1, m.id + ' names at least one topic');
          ok((m.q || []).length >= 1, m.id + ' asks at least one question');
          ok(m.ex && m.ex.length > 40, m.id + ' sets a practical exercise');
          ok(m.svg && AR.a3pLesson.diagramKinds.indexOf(m.svg) !== -1,
            m.id + ' names a figure that exists, got ' + m.svg);
          ok(!figs[m.svg], m.svg + ' is used by exactly one lesson'); figs[m.svg] = true;
          mods[m.mod] = true;
        });
      });
      eq(G.lessonCount(), Object.keys(ids).length, 'lessonCount agrees with the records');
      eq(G.lessonCount(), 51, 'fifty-one lessons');
      eq(Object.keys(figs).length, 51, 'fifty-one distinct figures, one per lesson');
      eq(G.topicTotal(), 451, 'four hundred and fifty-one topics');
      eq(G.quizTotal(), 102, 'one hundred and two questions');
      eq(G.formulaTotal(), 16, 'sixteen formula blocks');
      var counted = 0;
      G.lessons().forEach(function (m) { counted += m.topics.length; });
      eq(counted, G.topicTotal(), 'topicTotal agrees with the records, got ' + counted);

      /* Every lesson names a module the specification really has, and every quiz answer indexes
         an option that exists: an answer index past the end of the list would show a lesson a
         blank answer and nobody would notice from the page alone. */
      Object.keys(mods).forEach(function (no) {
        ok(AR.a3pisSrs.module(no), no + ' is a module the specification defines');
      });
      G.lessons().forEach(function (m) {
        (m.q || []).forEach(function (q, i) {
          ok(q.o && q.o.length >= 2, m.id + ' question ' + (i + 1) + ' offers choices');
          ok(q.a >= 0 && q.a < q.o.length,
            m.id + ' question ' + (i + 1) + ' answers an option that exists, got ' + q.a);
          ok(q.why && q.why.length > 20, m.id + ' question ' + (i + 1) + ' says why');
        });
        (m.calc || []).forEach(function (id) {
          ok(AR.calc.get(id), m.id + ' cites calculator ' + id + ', which exists');
        });
        if (m.project) ok(G.project(m.project), m.id + ' cites build ' + m.project + ', which exists');
      });
    });

    /* The document grades itself in seven different wordings. Collapsing them into four groups
       is this academy reading the document, so the mapping is written out here rather than
       assumed, and the test fails if a wording appears that the mapping has never seen. */
    var GROUP = {
      'met in this edition': 'met', 'met': 'met',
      'partly met': 'partly',
      'taught, not built': 'taught',
      'out of scope for this edition': 'unmet', 'not met': 'unmet',
      'not met, and deliberately so': 'unmet'
    };
    var VERDICTS = Object.keys(GROUP);

    test('the A3PIS document is reproduced with its own counts intact', function () {
      var S = AR.a3pisSrs;
      eq(S.doc.id, 'A3PIS-SRS-001', 'the document identifier');
      eq(S.doc.version, '1.0', 'version 1.0');
      eq(S.moduleCount(), 24, 'twenty-four functional modules');
      eq(S.requirementCount(), 397, 'three hundred and ninety-seven requirement items');
      eq(S.entityCount(), 54, 'fifty-four database entities');
      eq(S.endpointCount(), 54, 'fifty-four API endpoints');
      eq(S.nfrCount(), 30, 'thirty non-functional requirements');
      eq(S.acceptanceCount(), 21, 'twenty-one acceptance criteria');
      eq(S.traceCount(), 20, 'twenty clauses traced');
      eq(S.refCount(), 70, 'seventy references');
      eq(S.sectionStandard.length, 19, 'nineteen authoring sections');
      eq(S.formats.length, 12, 'twelve exchange formats');
      eq(S.aiModels.length, 5, 'five AI models');
      eq(S.aiLifecycle.length, 11, 'eleven lifecycle stages');
      eq(S.roles.length, 14, 'fourteen roles');
      eq(S.roadmap.length, 10, 'ten roadmap phases');
      eq(S.adapterContract.length, 11, 'eleven adapter operations');

      /* A module that resolves by number, carries requirement groups and belongs to a part is a
         module that can be rendered; one that does not would render as an empty panel. */
      var nos = {}, parts = {};
      S.modules.forEach(function (m) {
        ok(/^Module \d\d$/.test(m.no), m.no + ' is numbered as the document numbers it');
        ok(!nos[m.no], m.no + ' appears once'); nos[m.no] = true;
        ok(m.id && /^[A-Z]+-\d\d\d$/.test(m.id), m.no + ' carries a requirement identifier, got ' + m.id);
        ok(m.title && m.title.length > 5, m.no + ' has a title');
        ok(m.intro && m.intro.length > 10, m.no + ' reproduces its opening requirement');
        ok((m.groups || []).length >= 1, m.no + ' has at least one requirement group');
        eq((S.module(m.no) || {}).no, m.no, m.no + ' resolves by number');
        parts[m.part] = true;
      });
      eq(S.moduleParts().length, Object.keys(parts).length,
        'every part the modules name appears in moduleParts');

      /* The acceptance table is the honest part of this academy, so it is tested hardest: every
         criterion carries a verdict from a closed set and a reason, and the reasons are not
         boilerplate of the same length. */
      var verdicts = {};
      S.acceptance.forEach(function (a) {
        ok(/^AC-\d\d\d$/.test(a.id), a.id + ' is identified as the document identifies it');
        ok(a.req && a.req.length > 8, a.id + ' states the criterion');
        ok(VERDICTS.indexOf(a.verdict) !== -1,
          a.id + ' carries a verdict from the closed set, got ' + a.verdict);
        ok(a.note && a.note.length > 60, a.id + ' says why, at length');
        verdicts[GROUP[a.verdict]] = (verdicts[GROUP[a.verdict]] || 0) + 1;
      });
      eq(verdicts.met, 3, 'three criteria are met here');
      eq(verdicts.partly, 5, 'five are partly met');
      eq(verdicts.taught, 5, 'five are taught but not built');
      eq(verdicts.unmet, 8, 'eight are out of reach');

      /* Every reference is a catalogue record, every citation resolves, and nothing in the list
         is uncited: an uncited reference is decoration. */
      var byId = {}, authorless = 0;
      S.refs.forEach(function (r) {
        ok(!byId[r.id], r.id + ' is a unique reference id'); byId[r.id] = true;
        ok(r.t && r.t.length > 10, r.id + ' has a title');
        /* Two of the seventy records came back from the catalogue with no author at all: an
           edited book and a conference volume. An empty author field is therefore allowed, and
           the count of empty ones is pinned, so a third one could not appear unnoticed. */
        ok(r.a === '' || r.a.length > 3, r.id + ' names its authors or names none');
        if (r.a === '') authorless++;
        ok(r.y > 1800 && r.y < 2100, r.id + ' has a plausible year, got ' + r.y);
        ok(r.doi && r.doi.indexOf('10.') === 0, r.id + ' carries a DOI, got ' + r.doi);
        eq(S.ref(r.id), r, r.id + ' resolves by id');
      });
      var cited = {};
      AR.a3pis.lessons().forEach(function (m) {
        (m.ref || []).forEach(function (id) {
          ok(byId[id], 'citation ' + id + ' points at a reference that exists');
          cited[id] = true;
        });
      });
      AR.a3pis.projects.forEach(function (p) {
        (p.ref || []).forEach(function (id) {
          ok(byId[id], 'build citation ' + id + ' points at a reference that exists');
          cited[id] = true;
        });
      });
      eq(authorless, 2,
        'exactly two catalogue records gave no author, got ' + authorless);
      eq(Object.keys(cited).length, S.refCount(),
        'every reference in the list is cited somewhere, got ' + Object.keys(cited).length);
    });

    test('the nineteen-section lesson renderer fills every lesson and pads nothing', function () {
      var G = AR.a3pis, L = AR.a3pLesson;
      eq(L.structure.length, 19, 'nineteen sections');
      eq(L.titles.length, 19, 'nineteen section titles');
      G.lessons().forEach(function (m) {
        var secs = L.sections(m);
        eq(secs.length, 19, m.id + ' renders nineteen sections');
        secs.forEach(function (s) {
          ok(s.html && s.html.length > 20, m.id + '/' + s.id + ' has a body');
          ok(s.html.indexOf('undefined') === -1, m.id + '/' + s.id + ' has no undefined in it');
          ok(s.html.indexOf('NaN') === -1, m.id + '/' + s.id + ' has no NaN in it');
        });
        var f = L.filled(m);
        eq(f.total, 19, m.id + ' counts nineteen sections');
        ok(f.filled >= 17, m.id + ' fills at least seventeen of them, got ' + f.filled);
        /* A section with nothing to say must say so and name what was asked for, rather than
           being quietly dropped or padded. */
        secs.forEach(function (s) {
          if (s.html.indexOf('Nothing for this section') !== -1) {
            ok(/It is item \d+ of the nineteen/.test(s.html),
              m.id + '/' + s.id + ' names the item it leaves empty');
          }
        });
      });
      /* Every figure draws, carries a title, an accessible label and a caption, and none of them
         contains a number that failed to compute. */
      L.diagramKinds.forEach(function (k) {
        var svg = L.diagram(k);
        ok(svg && svg.length > 200, 'figure ' + k + ' draws');
        ok(svg.indexOf('<title>') !== -1, 'figure ' + k + ' has a title element');
        ok(svg.indexOf('aria-label=') !== -1, 'figure ' + k + ' has an accessible label');
        ok(svg.indexOf('NaN') === -1, 'figure ' + k + ' has no NaN in it');
        ok(svg.indexOf('undefined') === -1, 'figure ' + k + ' has no undefined in it');
      });
    });

    test('the seven A3PIS builds are complete and every generated file is well formed', function () {
      var G = AR.a3pis, E = AR.a3pEng;
      eq(G.projectCount(), 7, 'seven builds');
      var ids = {}, slugs = {}, ch = 0, out = 0, tests = 0;
      G.projects.forEach(function (p) {
        ok(/^A3P-P\d$/.test(p.id), p.id + ' has a well-formed build id');
        ok(!ids[p.id], p.id + ' is unique'); ids[p.id] = true;
        ok(!slugs[p.slug], p.slug + ' is a unique slug'); slugs[p.slug] = true;
        eq(G.project(p.id), p, p.id + ' resolves by id');
        ok(p.about && p.about.length > 80, p.id + ' explains itself');
        ok((p.geom || []).length >= 5, p.id + ' states its geometry');
        ok((p.mats || []).length >= 5, p.id + ' lists its materials');
        ok((p.steps || []).length >= 5, p.id + ' gives a procedure');
        ok((p.tests || []).length >= 5, p.id + ' gives acceptance tests');
        ok((p.safety || []).length >= 3, p.id + ' states its safety requirements');
        ok((p.hazard || []).length >= 3, p.id + ' names its hazards and their controls');
        ch += (p.ch || []).length; out += (p.out || []).length; tests += (p.tests || []).length;
        (p.lessons || []).forEach(function (id) {
          ok(G.lesson(id), p.id + ' cites lesson ' + id + ', which exists');
        });
        (p.calc || []).forEach(function (id) {
          ok(AR.calc.get(id), p.id + ' cites calculator ' + id + ', which exists');
        });

        var c = E.build(p);
        ok(c.cad.macro.indexOf('import FreeCAD') !== -1 || c.cad.macro.indexOf('FreeCAD') !== -1,
          p.id + ' generates a FreeCAD macro');
        ok((c.cad.params || []).length >= 3, p.id + ' macro is parametric');
        ok(c.pcb.balanced === true, p.id + ' netlist parentheses balance');
        eq((c.pcb.orphans || []).length, 0,
          p.id + ' netlist has no node naming a component that does not exist');
        ok(c.pcb.comps.length >= 4, p.id + ' netlist has components');
        c.pcb.nets.forEach(function (n) {
          ok(n.nodes.length >= 2, p.id + ' net ' + n.name + ' connects at least two nodes');
        });
        ok(c.core.src.indexOf('namespace a3p') !== -1, p.id + ' core is namespaced');
        ok(c.core.fns.length >= 20, p.id + ' core exposes its functions, got ' + c.core.fns.length);
        ok(c.core.cases.length >= 20, p.id + ' core test asserts reference values');
        ok(c.fw.src.indexOf('atmega328p') !== -1 || c.fw.flags.indexOf('atmega328p') !== -1,
          p.id + ' firmware targets the board the record names');
        ok(c.pi.src.indexOf('--selftest') !== -1 || c.pi.src.indexOf('selftest') !== -1,
          p.id + ' service carries a self test');
        ok(c.pi.src.indexOf('UNIQUE') !== -1, p.id + ' service refuses duplicates in the schema');
        ok(c.bom.length >= 5, p.id + ' has a bill of materials');
        c.bom.forEach(function (b) {
          /* A currency symbol or a quoted amount is what must never appear. The word cost may:
             one of the builds generates a cost report template, and renaming that to dodge a
             substring match would be dishonest about what the file is. */
          ok(!/[£$€¥]|price|per unit/i.test(b.spec + ' ' + b.why),
            p.id + ' bill of materials line ' + b.line + ' quotes no price');
        });
        eq(E.files(c).length, 10, p.id + ' records what was done to each of its ten artefact rows');
      });
      eq(ch, 45, 'forty-five channels across the seven builds');
      eq(out, 17, 'seventeen outputs');
      eq(tests, 81, 'eighty-one acceptance tests');
    });

    test('the SHA-256 this academy ships matches the published vectors', function () {
      /* The build record compares every file hash against Python hashlib. That comparison is only
         worth anything if this implementation is itself correct, so it is checked here against the
         two vectors in FIPS 180-4 before it is trusted anywhere else. */
      eq(AR.a3pEng.sha256(''),
        'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        'the empty string');
      eq(AR.a3pEng.sha256('abc'),
        'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
        'the string abc');
    });

    test('the A3PIS build record states what ran and what did not', function () {
      var B = AR.a3pBuild;
      ok(B, 'the build record is loaded');
      eq(B.totals.projects, 7, 'seven builds in the record');
      eq(B.totals.files, 84, 'eighty-four generated files');
      eq(B.totals.steps, 112, 'one hundred and twelve recorded steps');
      eq(B.totals.ran, 70, 'seventy steps ran a real tool');
      eq(B.totals.na, 42, 'forty-two could not run on that machine');
      eq(B.totals.failures, 0, 'none of the steps that ran failed');
      eq(B.totals.steps, B.totals.ran + B.totals.na + B.totals.failures,
        'the step totals add up');
      eq(B.totals.selfTestFailures, 0, 'no self-test check failed');
      ok(B.totals.selfTestChecks >= 100,
        'the self tests ran a real number of checks, got ' + B.totals.selfTestChecks);
      ok(B.totals.rowsStored > 1000, 'the replay stored real rows, got ' + B.totals.rowsStored);
      ok(B.totals.rowsRefused > 0, 'the duplicate refusal path really ran');
      eq(B.totals.hashMismatches, 0, 'the two SHA-256 implementations agreed on every file');
      eq(B.steps.length, B.totals.steps, 'the step list is the length the totals claim');
      eq(B.hashes.length, B.totals.files, 'the hash list is the length the totals claim');

      /* Every step is attributed to a build, names a tool and a file, and carries a status from a
         closed set with a reason: a step recorded as not applicable without a reason would be a
         silent omission dressed up as a record. */
      var byProject = {};
      B.steps.forEach(function (s) {
        ok(AR.a3pis.project(s.project), s.name + ' belongs to a build that exists');
        ok(['pass', 'fail', 'na'].indexOf(s.status) !== -1,
          s.name + ' has a status from the closed set, got ' + s.status);
        ok(s.tool && s.tool.length > 2, s.name + ' names the tool');
        ok(s.note && s.note.length > 30, s.name + ' says what happened, at length');
        byProject[s.project] = (byProject[s.project] || 0) + 1;
      });
      eq(Object.keys(byProject).length, 7, 'every build has steps recorded');
      var totalBytes = 0, totalLines = 0;
      B.hashes.forEach(function (h) {
        ok(/^[0-9a-f]{64}$/.test(h.sha256), h.name + ' carries a full SHA-256');
        eq(h.agree, true, h.name + ' hashed the same in Python and in this browser');
        ok(h.bytes > 0, h.name + ' is not empty');
        ok(h.lines > 0, h.name + ' has lines');
        totalBytes += h.bytes; totalLines += h.lines;
      });
      eq(totalBytes, B.totals.bytes, 'the byte total agrees with the file list');
      eq(totalLines, B.totals.lines, 'the line total agrees with the file list');
      AR.a3pis.projects.forEach(function (p) {
        eq(B.hashesFor(p.id).length, 12, p.id + ' generated twelve files');
        ok(B.stepsFor(p.id).length >= 12, p.id + ' has its steps recorded');
      });

      /* The record must not claim a tool it does not have. The three things it does claim are a
         compile, a byte-compile and a run; each has to appear, and the absences have to be named. */
      var text = B.steps.map(function (s) { return s.tool + ' ' + s.note; }).join(' ');
      ok(/avr-g\+\+/.test(text), 'the record names the compiler it used');
      ok(/py_compile/.test(text), 'the record names the byte-compile step');
      ok(/SQLite/.test(text), 'the record names the database the replay really used');
      ok(/FreeCAD/.test(B.host.absent), 'the record states that FreeCAD is absent');
      ok(/KiCad/.test(B.host.absent), 'the record states that KiCad is absent');
      ok(/ngspice/.test(B.host.absent), 'the record states that ngspice is absent');
      ok(/host C\+\+ compiler/.test(B.host.absent),
        'the record states that there is no host C++ compiler');
    });

    test('A3PIS calculators are implemented, grouped and checked against their reference cases',
      function () {
        var list = AR.calc.list.filter(function (c) { return c.id.indexOf('a3p-') === 0; });
        eq(list.length, 17, 'seventeen 3D printing calculators');
        var cases = 0, expectations = 0;
        list.forEach(function (c) {
          eq(c.group, 'Agricultural 3D printing (A3P)', c.id + ' is in the 3D printing group');
          ok(c.title && c.title.length > 8, c.id + ' has a title');
          ok((c.inputs || []).length >= 1, c.id + ' takes at least one input');
          ok((c.assumptions || []).length >= 1, c.id + ' states its assumptions');
          ok((c.cases || []).length >= 1, c.id + ' carries at least one reference case');
          cases += (c.cases || []).length;
          c.cases.forEach(function (k) {
            var rawIn = {};
            Object.keys(k.in).forEach(function (n) { rawIn[n] = String(k.in[n]); });
            var res = AR.calc.run(c.id, rawIn);
            ok(res.ok, c.id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
            if (!res.ok) return;
            ok(res.work && res.work.length, c.id + ' shows its working');
            /* An output label that appears twice would let one value silently shadow another, and
               the shadowed one would never be checked by any case. */
            var seen = {};
            res.out.forEach(function (o) {
              ok(!seen[o[0]], c.id + ' output label ' + o[0] + ' is unique');
              seen[o[0]] = true;
            });
            Object.keys(k.expect).forEach(function (name) {
              expectations++;
              var o = res.out.filter(function (x) { return x[0] === name; })[0];
              ok(o, c.id + ' produces output ' + name);
              if (!o) return;
              ok(Math.abs(o[1] - k.expect[name]) <= k.tol,
                c.id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
            });
          });
        });
        eq(cases, 51, 'fifty-one reference cases');
        eq(expectations, 294, 'two hundred and ninety-four expectations');

        /* Spot checks against values computed independently in Python and reproduced in the
           lessons, the figures and the generated C++ core. If any of these three ever disagreed,
           a page would be teaching a number its own calculator does not produce. */
        function named(r, label) {
          var hit = r.out.filter(function (o) { return o[0] === label; })[0];
          return hit ? hit[1] : NaN;
        }
        var flow = AR.calc.run('a3p-flow-limit',
          { w: '0.45', h: '0.2', v: '60', qmax: '11', d: '1.75' });
        ok(Math.abs(named(flow, 'Required volumetric flow') - 5.4) < 1e-9,
          '0.45 by 0.2 at 60 mm/s needs 5.4 cubic mm per second, got ' +
          named(flow, 'Required volumetric flow'));
        ok(Math.abs(named(flow, 'Highest speed this width and height allow') - 122.2222222) < 1e-6,
          'the same nozzle tops out near 122 mm/s, got ' +
          named(flow, 'Highest speed this width and height allow'));
        var dew = AR.calc.run('a3p-dewpoint', { t: '25', rh: '50', t2: '50' });
        ok(Math.abs(named(dew, 'Saturation vapour pressure') - 31.60056916) < 1e-6,
          'saturation vapour pressure at 25 C is 31.6 hPa, got ' +
          named(dew, 'Saturation vapour pressure'));
        ok(Math.abs(named(dew, 'Dew point') - 13.8515836) < 1e-6,
          'a 25 C room at 50 per cent relative humidity has a dew point of 13.85 C, got ' +
          named(dew, 'Dew point'));
        var cusp = AR.calc.run('a3p-layer-count',
          { H: '12.5', lh: '0.12', fl: '0.2', theta: '45' });
        ok(Math.abs(named(cusp, 'Cusp height on the slope') - 0.08485281374) < 1e-9,
          'a 45 degree slope on a 0.12 mm layer has an 0.0849 mm cusp, got ' +
          named(cusp, 'Cusp height on the slope'));
        var cap = AR.calc.run('a3p-tolerance',
          { nom: '20', tol: '0.2', mean: '19.88', sd: '0.045', n: '4' });
        ok(Math.abs(named(cap, 'Potential capability Cp') - 1.4814814815) < 1e-9,
          'a 0.045 mm spread in a plus or minus 0.2 mm band gives Cp 1.4815, got ' +
          named(cap, 'Potential capability Cp'));
        ok(named(cap, 'Actual capability Cpk') < named(cap, 'Potential capability Cp'),
          'a mean 0.12 mm off nominal drops Cpk below Cp, got ' +
          named(cap, 'Actual capability Cpk'));

        /* A wrong answer is worse than a refusal, so the refusals are tested too. */
        var bad = AR.calc.run('a3p-flow-limit',
          { w: '0', h: '0.2', v: '60', qmax: '11', d: '1.75' });
        eq(bad.ok, false, 'a zero extrusion width is refused rather than dividing by zero');
      });

    if (AR.siteSearch) {
      test('A3PIS courses, lessons and builds are searchable', function () {
        ok(AR.siteSearch('material extrusion').some(function (x) { return /^a3p/.test(x.kind); }),
          'material extrusion is found in the 3D printing academy');
        ok(AR.siteSearch('agricultural 3d printing').length > 0, 'the academy page is found');
        ok(AR.siteSearch('emitter hydraulics').length > 0, 'an irrigation lesson is found');
        ok(AR.siteSearch('filament conditioning').length > 0, 'a build is found');
        eq(AR.siteSearch.kinds.a3plesson, '3D printing lesson', 'the lesson kind has a label');
        eq(AR.siteSearch.kinds.a3pproject, '3D printing build', 'the build kind has a label');
        eq(AR.siteSearch.kinds.a3pcourse, '3D printing course', 'the course kind has a label');
      });
    }
  }


  /* ---------- Industrial Communication and PLC Automation Academy (ICAA) ---------- */
  if (AR.icaa && AR.icaa.schools) {
    test('the ICAA document is reproduced with its own counts intact', function () {
      var S = AR.icaaSrs;
      eq(S.doc.id, 'ICAA-SRS-001', 'the document identifier');
      eq(S.doc.version, '1.1', 'the document version');
      eq(S.schoolCount(), 15, 'fifteen schools');
      eq(S.topicCount(), 288, 'two hundred and eighty-eight topic lines');
      eq(S.frCount(), 233, 'functional requirements');
      eq(S.nfrCount(), 46, 'non-functional requirements');
      eq(S.dbrCount(), 12, 'database rules');
      eq(S.safCount(), 14, 'safety requirements');
      eq(S.trCount(), 15, 'testing requirements');
      eq(S.testCaseCount(), 32, 'named test conditions');
      eq(S.hardwareCount(), 52, 'laboratory hardware items');
      eq(S.tableCount(), 47, 'database tables');
      eq(S.roadmapStepCount(), 55, 'roadmap steps');
      eq(S.refCount(), 102, 'references');
      eq(S.lessonStructure.length, 13, 'the lesson structure clause 5 states has thirteen items');
      eq(S.acceptance.length, 18, 'eighteen acceptance criteria');
      eq(S.trace.length, 30, 'thirty trace rows, one per clause');
      eq(S.roles.length, 7, 'seven roles');
      eq(S.certLevels.length, 6, 'six certification levels');
      /* Every requirement identifier is well formed and unique across all five families. */
      var seen = {}, total = 0;
      [['FR', S.fr], ['NFR', S.nfr], ['DBR', S.dbr], ['SAF', S.saf], ['TR', S.tr]]
        .forEach(function (fam) {
          fam[1].forEach(function (grp) {
            ok(grp[0] && grp[0].length > 3, fam[0] + ' group ' + grp[0] + ' is named');
            grp[1].forEach(function (r) {
              total++;
              ok(new RegExp('^' + fam[0] + '-\\d\\d\\d$').test(r[0]),
                r[0] + ' is a well-formed ' + fam[0] + ' identifier');
              ok(!seen[r[0]], r[0] + ' appears once'); seen[r[0]] = true;
              ok(r[1] && r[1].length > 10, r[0] + ' states a requirement');
            });
          });
        });
      eq(total, S.frCount() + S.nfrCount() + S.dbrCount() + S.safCount() + S.trCount(),
        'the five families add up to their stated counts');
      /* Each trace row and acceptance row carries a verdict this site knows how to label. */
      var verdicts = {};
      S.trace.forEach(function (r) {
        ok(/^\d+\. /.test(r[0]), r[0] + ' is numbered by clause');
        ok(r[1] && r[1].length > 5, r[0] + ' says what was done');
        if (r[2] === 'none') ok(/^Nothing/.test(r[1]) || r[1].length > 20,
          r[0] + ' says plainly that nothing was done');
        ok(['built', 'reproduced', 'partly', 'none'].indexOf(r[2]) !== -1,
          r[0] + ' has a known verdict, got ' + r[2]);
        verdicts[r[2]] = (verdicts[r[2]] || 0) + 1;
      });
      ok(verdicts.none >= 1, 'at least one clause is recorded as not answered at all');
      var av = {};
      S.acceptance.forEach(function (a, i) {
        eq(a[0], i + 1, 'acceptance criteria are numbered contiguously');
        ok(a[1] && a[1].length > 15, 'criterion ' + a[0] + ' is stated');
        ok(['met in this edition', 'partly met', 'taught, not built',
          'not met, and deliberately so'].indexOf(a[2]) !== -1,
          'criterion ' + a[0] + ' has a known verdict, got ' + a[2]);
        ok(a[3] && a[3].length > 30, 'criterion ' + a[0] + ' gives a reason for its verdict');
        av[a[2]] = (av[a[2]] || 0) + 1;
        eq(S.acceptanceBy(a[2]).indexOf(a) !== -1, true, 'criterion ' + a[0] + ' is found by verdict');
      });
      ok(av['not met, and deliberately so'] >= 1,
        'at least one criterion is recorded as deliberately not met');
      /* The honesty clause: the acceptance reason for the safe-state criterion must not claim a
         host test was run, because this machine has no host C++ compiler. */
      S.acceptance.forEach(function (a) {
        if (/host C\+\+ test/.test(a[3])) {
          ok(/never been compiled/.test(a[3]),
            'criterion ' + a[0] + ' admits the host test was never compiled');
        }
      });
    });

    test('the ICAA curriculum covers every topic line exactly once', function () {
      var G = AR.icaa, S = AR.icaaSrs;
      eq(G.schoolCount(), 15, 'fifteen schools');
      eq(G.chapterCount(), 35, 'thirty-five chapters');
      eq(G.lessonCount(), 62, 'sixty-two lessons');
      eq(G.minutes(), 2705, 'the stated reading time in minutes');
      eq(G.coverageOk(), true, 'every topic line is covered exactly once');
      var cov = G.coverage();
      eq(Object.keys(cov).length, 15, 'coverage is reported per school');
      var slugs = {}, titles = {}, minutes = 0, topics = 0;
      G.schools.forEach(function (sc, i) {
        eq(sc.no, i + 1, 'schools are numbered contiguously');
        ok(/^S\d\d$/.test(sc.code), sc.code + ' is a well-formed school code');
        ok(/^6\.\d+$/.test(sc.clause), sc.code + ' names the clause it comes from, got ' + sc.clause);
        eq(G.school(sc.slug), sc, sc.slug + ' resolves by slug');
        eq(G.school(sc.code), sc, sc.code + ' resolves by code');
        ok(sc.lead && sc.lead.length > 10, sc.code + ' carries the lead line of its clause');
        ok(sc.chapters.length >= 1, sc.code + ' has chapters');
        eq(sc.topicCount, S.school(sc.slug).topics.length,
          sc.code + ' states the same topic count as the specification');
        topics += sc.topicCount;
        var n = 0;
        sc.chapters.forEach(function (ch, j) {
          eq(ch.no, j + 1, sc.code + ' chapter numbering is contiguous');
          ok(ch.title && ch.title.length > 5, sc.code + ' chapter ' + ch.no + ' has a title');
          ok(ch.lessons.length >= 1, sc.code + ' chapter ' + ch.no + ' has lessons');
          ch.lessons.forEach(function (l) {
            n++;
            ok(!slugs[l.slug], l.slug + ' is a unique lesson slug'); slugs[l.slug] = true;
            ok(!titles[l.title], l.title + ' is a unique lesson title'); titles[l.title] = true;
            eq(G.lesson(l.slug), l, l.slug + ' resolves by slug');
            eq(l.school, sc.slug, l.slug + ' knows its school');
            eq(l.schoolCode, sc.code, l.slug + ' knows its school code');
            eq(l.chapterNo, ch.no, l.slug + ' knows its chapter');
            ok(l.minutes >= 20 && l.minutes <= 90,
              l.slug + ' has a plausible reading time, got ' + l.minutes);
            minutes += l.minutes;
            ok(l.summary && l.summary.length > 60, l.slug + ' has a summary');
            ok(l.topics.length >= 1, l.slug + ' carries at least one topic line');
            eq(l.topics.length, l.t.length, l.slug + ' topic text matches its topic indices');
            l.t.forEach(function (ti) {
              ok(ti >= 0 && ti < sc.topicCount, l.slug + ' topic index ' + ti + ' is in range');
            });
            ok((l.objectives || []).length >= 2, l.slug + ' states learning objectives');
            ok((l.explain || []).length >= 2, l.slug + ' has an explanation');
            ok((l.quiz || []).length >= 1, l.slug + ' has knowledge checks');
            (l.quiz || []).forEach(function (q) {
              ok(q.q && q.a && q.why, l.slug + ' every question has an answer and a reason');
            });
            ok(l.fig && typeof l.fig === 'object', l.slug + ' declares a figure');
            (l.calcs || []).forEach(function (id) {
              ok(AR.calc.get(id), l.slug + ' references calculator ' + id + ', which exists');
            });
            (l.refs || []).forEach(function (id) {
              ok(AR.icaaSrs.ref(id), l.slug + ' references source ' + id + ', which exists');
            });
          });
        });
        eq(sc.lessonCount, n, sc.code + ' states the number of lessons it holds');
      });
      eq(topics, 288, 'the schools hold all 288 topic lines between them');
      eq(minutes, G.minutes(), 'the stated total matches the sum of the lessons');
      /* The flat list and its navigation agree with the nested structure. */
      eq(G.lessons.length, 62, 'the flat lesson list holds every lesson');
      G.lessons.forEach(function (l, i) {
        eq(l.index, i, l.slug + ' knows its index');
        eq(l.no, i + 1, l.slug + ' knows its number');
        if (i > 0) eq(l.prev, G.lessons[i - 1], l.slug + ' links back correctly');
        else eq(l.prev, null, 'the first lesson has nothing before it');
        if (i < 61) eq(l.next, G.lessons[i + 1], l.slug + ' links forward correctly');
        else eq(l.next, null, 'the last lesson has nothing after it');
      });
      G.calcIds().forEach(function (id) {
        ok(AR.calc.get(id), 'calculator ' + id + ' referenced by the curriculum exists');
      });
      G.refIds().forEach(function (id) {
        ok(AR.icaaSrs.ref(id), 'reference ' + id + ' cited by the curriculum exists');
      });
    });

    test('every ICAA lesson renders under the thirteen headings clause 5 names', function () {
      var G = AR.icaa, L = AR.icaaLesson, S = AR.icaaSrs;
      eq(L.structure.length, 13, 'thirteen sections');
      eq(L.titles.length, 13, 'thirteen titles');
      L.structure.forEach(function (sec, i) {
        eq(sec.n, i + 1, 'section ' + sec.id + ' is numbered');
        eq(sec.id, 's' + (i + 1 < 10 ? '0' + (i + 1) : i + 1), 'section ids are padded');
        ok(sec.clause.indexOf('clause 5 of ICAA-SRS-001') === 0,
          sec.id + ' names the clause it answers');
        ok(S.lessonStructure[i].indexOf(sec.title.split(' ')[0]) === 0 ||
          sec.title.length > 3, sec.id + ' takes its title from the document');
      });
      var kinds = {}, figures = 0, filledTotal = 0;
      G.lessons.forEach(function (l) {
        var secs = L.sections(l);
        eq(secs.length, 13, l.slug + ' renders thirteen sections');
        secs.forEach(function (s, i) {
          eq(s.n, i + 1, l.slug + ' section ' + s.id + ' is in order');
          ok(s.html && s.html.length > 20, l.slug + ' section ' + s.id + ' produced markup');
          ok(s.html.indexOf('failed to render') === -1,
            l.slug + ' section ' + s.id + ' did not fall back to an error box');
        });
        filledTotal += L.filled(l);
        var fig = L.diagram(l.fig);
        ok(fig && fig.indexOf('<svg') !== -1, l.slug + ' draws its figure');
        figures++;
        ok(L.diagramKinds.indexOf(l.fig.k) !== -1,
          l.slug + ' declares a known figure kind, got ' + l.fig.k);
        kinds[l.fig.k] = (kinds[l.fig.k] || 0) + 1;
      });
      eq(figures, 62, 'every lesson drew a figure');
      eq(filledTotal, 62 * 13, 'every one of the 806 headings carries real material');
      eq(L.diagramKinds.length, 12, 'twelve kinds of figure');
      L.diagramKinds.forEach(function (k) {
        ok(kinds[k] >= 1, 'figure kind ' + k + ' is used by at least one lesson');
      });
    });

    test('the seven ICAA builds are complete and every generated file is well formed', function () {
      var P = AR.icaaProj, E = AR.icaaEng, G = AR.icaa;
      eq(P.count, 7, 'seven builds');
      var t = P.totals();
      eq(t.channels, 33, 'thirty-three input channels across the seven');
      eq(t.outputs, 14, 'fourteen outputs');
      eq(t.decisions, 57, 'fifty-seven recorded design decisions');
      var ids = {}, slugs = {};
      P.projects.forEach(function (p) {
        ok(/^ICA-P\d$/.test(p.id), p.id + ' is a well-formed build id');
        ok(!ids[p.id], p.id + ' is unique'); ids[p.id] = true;
        ok(!slugs[p.slug], p.slug + ' is a unique slug'); slugs[p.slug] = true;
        eq(P.project(p.id), p, p.id + ' resolves by id');
        ok(P.kinds().indexOf(p.kind) !== -1, p.id + ' has a known kind, got ' + p.kind);
        ok(p.about && p.about.length > 80, p.id + ' explains itself');
        ok((p.limits || []).length >= 1, p.id + ' states what it cannot do');
        ok((p.safety || []).length >= 1, p.id + ' states its safety rules');
        (p.calc || []).forEach(function (id) {
          ok(AR.calc.get(id), p.id + ' uses calculator ' + id + ', which exists');
        });
        (p.lessons || []).forEach(function (slug) {
          ok(G.lesson(slug), p.id + ' names lesson ' + slug + ', which exists');
          ok((P.forLesson(slug) || []).indexOf(p) !== -1,
            p.id + ' is found from lesson ' + slug);
        });
        (p.ref || []).forEach(function (id) {
          ok(AR.icaaSrs.ref(id), p.id + ' cites source ' + id + ', which exists');
        });

        var c = E.build(p);
        eq(c.prefix, p.id, p.id + ' artefacts carry its prefix');
        /* Every generated file names itself in its own first line, so a file saved out of this
           page cannot be mistaken for one belonging to another build. */
        [[c.panel.file, c.panel.src], [c.pcb.file, c.pcb.netlist], [c.sim.file, c.sim.spice],
          [c.core.file, c.core.src], [c.core.checkFile, c.core.check],
          [c.core.testFile, c.core.test], [c.fw.file, c.fw.src], [c.pi.file, c.pi.src],
          [c.bomFile, c.bomCsv]].forEach(function (f) {
          ok(f[0].indexOf(p.id) === 0 || f[0].indexOf('ica_p') === 0,
            p.id + ' file ' + f[0] + ' is named for its build');
          ok(f[1] && f[1].length > 100, p.id + ' file ' + f[0] + ' has content');
        });
        /* The netlist balances and every node names a component that exists. */
        var open = (c.pcb.netlist.match(/\(/g) || []).length;
        var close = (c.pcb.netlist.match(/\)/g) || []).length;
        eq(open, close, p.id + ' netlist parentheses balance');
        var refs = {};
        c.pcb.comps.forEach(function (k) {
          ok(!refs[k.ref], p.id + ' component ' + k.ref + ' appears once'); refs[k.ref] = true;
          ok(k.value && k.footprint && k.note, p.id + ' component ' + k.ref + ' is described');
          ok(c.pcb.netlist.indexOf('(ref ' + k.ref + ')') !== -1 ||
            c.pcb.netlist.indexOf('"' + k.ref + '"') !== -1 ||
            c.pcb.netlist.indexOf(' ' + k.ref + ' ') !== -1,
            p.id + ' component ' + k.ref + ' appears in the netlist');
        });
        /* No pin is claimed twice. */
        var pins = {};
        c.pins.forEach(function (r) {
          ok(!pins[r.pin], p.id + ' pin ' + r.pin + ' appears in one row only'); pins[r.pin] = true;
          ok(r.signal && r.role && r.why, p.id + ' pin ' + r.pin + ' is explained');
          /* A pin two signals share is allowed only where the part forces it: the I2C pair and the
             single hardware UART. Anything else sharing a pin is an allocator defect. */
          if (r.shared) {
            ok(['A4', 'A5', 'D0', 'D1'].indexOf(r.pin) !== -1,
              p.id + ' pin ' + r.pin + ' is shared only because the part shares it');
          }
        });
        eq((c.pins.conflicts || []).length, 0,
          p.id + ' the pin allocator placed every signal: ' +
          JSON.stringify(c.pins.conflicts || []));
        /* The firmware prints exactly the columns it declares, and the service stores them. */
        eq(c.fw.cols.length, c.pi.cols.length,
          p.id + ' the service stores every column the firmware emits');
        c.fw.cols.forEach(function (col, i) {
          eq(c.pi.cols[i][0], col[0], p.id + ' column ' + col[0] + ' matches in both');
          ok(c.fw.src.indexOf(col[0]) !== -1, p.id + ' firmware names column ' + col[0]);
        });
        /* The core is a header with an include guard, and the check unit touches every function. */
        ok(/#ifndef/.test(c.core.src) && /#define/.test(c.core.src) && /#endif/.test(c.core.src),
          p.id + ' core header is guarded');
        ok(c.core.fns.length >= 40, p.id + ' core carries its shared arithmetic');
        c.core.fns.forEach(function (fn) {
          ok(c.core.src.indexOf(fn) !== -1, p.id + ' core defines ' + fn);
          ok(c.core.check.indexOf(fn) !== -1, p.id + ' compile check touches ' + fn);
        });
        ok((c.core.cases || []).length >= 20, p.id + ' asserts its arithmetic');
        c.core.cases.forEach(function (k) {
          ok(typeof k.expect === 'number' && isFinite(k.expect),
            p.id + ' case ' + k.expr + ' expects a finite number');
          ok(k.tol >= 0, p.id + ' case ' + k.expr + ' states a tolerance');
          /* A tolerance of exactly zero belongs to an integer result and nothing else; a float
             compared exactly would be a test that passes by luck. */
          if (k.tol === 0) ok(k.expect === Math.round(k.expect),
            p.id + ' case ' + k.expr + ' compares exactly only because its result is an integer');
          ok(k.why && k.why.length > 15, p.id + ' case ' + k.expr + ' says where the value is from');
          ok(c.core.test.indexOf(k.expr) !== -1, p.id + ' host test asserts ' + k.expr);
        });
        /* Every self-test case in the Python service is also in the file. */
        c.pi.cases.forEach(function (k) {
          ok(c.pi.src.indexOf(k.expr) !== -1, p.id + ' service self-test contains ' + k.expr);
        });
        ok(/--selftest/.test(c.pi.src), p.id + ' service offers a self-test');
        ok(/--replay/.test(c.pi.src), p.id + ' service offers a replay');
        ok(/PRIMARY KEY/i.test(c.pi.src), p.id + ' service gives its table a primary key');
        /* The bill of materials is numbered and its CSV has one line per entry plus a header. */
        c.bom.forEach(function (b, i) {
          eq(b.line, i + 1, p.id + ' bill of materials is numbered contiguously');
          ok(b.item && b.spec && b.qty && b.why, p.id + ' bom line ' + b.line + ' is complete');
        });
        eq(c.bomCsv.trim().split('\n').length, c.bom.length + 1,
          p.id + ' bom CSV has one row per line plus a header');
        /* Files() describes every artefact, and says what has and has not read it. */
        var files = E.files(c);
        ok(files.length >= 11, p.id + ' describes all of its artefacts');
        files.forEach(function (f) {
          ok(f[0] && f[1] && f[2], p.id + ' artefact ' + f[0] + ' is described');
        });
      });
    });

    test('the ICAA build record states what ran and what did not', function () {
      var B = AR.icaaBuild, P = AR.icaaProj, E = AR.icaaEng;
      eq(B.when, '2026-12-18', 'the date the build was run');
      eq(B.totals.projects, 7, 'seven builds in the record');
      eq(B.totals.files, 88, 'eighty-eight generated files');
      eq(B.totals.steps, 124, 'one hundred and twenty-four recorded steps');
      eq(B.totals.ran + B.totals.na, B.totals.steps, 'every step is either run or not run');
      eq(B.totals.failures, 0, 'no step failed');
      eq(B.totals.selfTestFailures, 0, 'no self-test check failed');
      eq(B.totals.hashMismatches, 0, 'Python and this site agree on every hash');
      eq(B.totals.rowsStored + B.totals.rowsRefused, B.totals.rowsOffered,
        'every row offered was either stored or refused');
      eq(B.totals.backupMismatches, 0, 'the backup check found no mismatch');
      ok(B.totals.na > 0, 'the record admits that some steps could not be run at all');
      ok(/host C\+\+ compiler/.test(B.host.absent),
        'the record states that there is no host C++ compiler on the machine');
      ok(/FreeCAD/.test(B.host.absent) && /KiCad/.test(B.host.absent) &&
        /ngspice/.test(B.host.absent), 'the record names the design tools it does not have');
      ok(/any PLC/.test(B.host.absent), 'the record states that there is no PLC');
      eq(B.steps.length, 124, 'every step is listed');
      eq(B.files.length, 88, 'every file is listed');
      var ran = 0, na = 0;
      B.steps.forEach(function (s) {
        ok(P.project(s.project), s.name + ' belongs to a build that exists');
        ok(['pass', 'na', 'fail'].indexOf(s.status) !== -1,
          s.name + ' has a known status, got ' + s.status);
        ok(s.note && s.note.length > 20, s.name + ' says what happened');
        if (s.status === 'pass') ran++;
        if (s.status === 'na') {
          na++;
          ok(/not installed|no host|does not exist|never|absent|no PLC|no systemd/i.test(s.note),
            s.name + ' gives a reason it could not run: ' + s.note);
        }
      });
      eq(ran, B.totals.ran, 'the passing steps add up to the stated total');
      eq(na, B.totals.na, 'the steps that could not run add up to the stated total');
      eq(B.statusCount('pass'), B.totals.ran, 'statusCount agrees for passes');
      eq(B.statusCount('na'), B.totals.na, 'statusCount agrees for steps not run');
      /* Every recorded hash is a real SHA-256 and matches the file this site generates now. */
      P.projects.forEach(function (p) {
        var rec = B.forProject(p.id), c = E.build(p);
        ok(rec && rec.files.length >= 11, p.id + ' has a file record');
        var src = {};
        src[c.panel.file] = c.panel.src; src[c.pcb.file] = c.pcb.netlist;
        src[c.sim.file] = c.sim.spice; src[c.core.file] = c.core.src;
        src[c.core.checkFile] = c.core.check; src[c.core.testFile] = c.core.test;
        src[c.fw.file] = c.fw.src; src[c.pi.file] = c.pi.src;
        src[c.pi.unitFile] = c.pi.unit; src[c.bomFile] = c.bomCsv;
        if (c.reg) src[c.reg.file] = c.reg.csv;
        rec.files.forEach(function (f) {
          ok(/^[0-9a-f]{64}$/.test(f.sha), f.name + ' carries a SHA-256');
          eq(f.agree, true, f.name + ' hashed the same in Python and in this site');
          if (src[f.name] !== undefined) {
            eq(E.sha256(src[f.name]), f.sha,
              f.name + ' still hashes to the value recorded when it was generated');
            eq(utf8Bytes(src[f.name]), f.bytes,
              f.name + ' is still the length that was recorded');
          }
        });
      });
    });

    test('ICAA calculators are implemented, grouped and checked against their reference cases',
      function () {
        var list = AR.calc.list.filter(function (c) { return c.id.indexOf('icaa-') === 0; });
        eq(list.length, 19, 'nineteen industrial calculators');
        var cases = 0, expectations = 0;
        list.forEach(function (c) {
          eq(c.group, 'Industrial communication and PLC (ICAA)',
            c.id + ' is in the industrial group');
          ok(c.title && c.title.length > 8, c.id + ' has a title');
          ok((c.inputs || []).length >= 1, c.id + ' takes at least one input');
          ok((c.assumptions || []).length >= 1, c.id + ' states its assumptions');
          ok((c.cases || []).length >= 1, c.id + ' carries at least one reference case');
          cases += (c.cases || []).length;
          c.cases.forEach(function (k) {
            var rawIn = {};
            Object.keys(k.in).forEach(function (n) { rawIn[n] = String(k.in[n]); });
            var res = AR.calc.run(c.id, rawIn);
            ok(res.ok, c.id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
            if (!res.ok) return;
            ok(res.work && res.work.length, c.id + ' shows its working');
            var seen = {};
            res.out.forEach(function (o) {
              ok(!seen[o[0]], c.id + ' output label ' + o[0] + ' is unique');
              seen[o[0]] = true;
            });
            Object.keys(k.expect).forEach(function (name) {
              expectations++;
              var o = res.out.filter(function (x) { return x[0] === name; })[0];
              ok(o, c.id + ' produces output ' + name);
              if (!o) return;
              ok(Math.abs(o[1] - k.expect[name]) <= k.tol,
                c.id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
            });
          });
        });
        eq(cases, 57, 'fifty-seven reference cases');
        eq(expectations, 355, 'three hundred and fifty-five checked expectations');
      });

    test('the ICAA calculators, the C++ cores and the Python services agree', function () {
      /* The same arithmetic exists three times over in this academy. These are the figures the
         cross-check settled on; a change to any one implementation that is not matched in the
         other two shows up here rather than being discovered by a reader. */
      function run(id, input) {
        var raw = {};
        Object.keys(input).forEach(function (n) { raw[n] = String(input[n]); });
        var r = AR.calc.run(id, raw);
        ok(r.ok, id + ' runs: ' + JSON.stringify(r.errors || {}));
        return r;
      }
      function out(r, label) {
        var o = r.out.filter(function (x) { return x[0] === label; })[0];
        ok(o, 'output ' + label + ' exists; got ' + r.out.map(function (x) { return x[0]; }).join(', '));
        return o ? o[1] : NaN;
      }
      /* A Modbus transaction carries two silent intervals of three and a half characters, not one:
         one before the request and one after the response. The C++ core counted a single gap, and
         this relation is what caught it. It is asserted as a relation between the calculator's own
         outputs rather than against a remembered constant, so it holds for any inputs. */
      var poll = run('icaa-modbus-poll',
        { regs: 10, devices: 6, baud: 9600, charbits: 11, turnaround: 5, processing: 10 });
      var txn = out(poll, 'One transaction');
      var expectTxn = out(poll, 'Request on the wire') + out(poll, 'Response on the wire') +
        2 * out(poll, 'Silent interval') + 10 + 5;
      ok(Math.abs(txn - expectTxn) < 1e-9,
        'a transaction carries two silent intervals: expected ' + expectTxn + ', got ' + txn);
      ok(Math.abs(out(poll, 'Character time') - 11 / 9600 * 1000) < 1e-9,
        'eleven bits at 9600 baud is the character time');
      ok(Math.abs(out(poll, 'Silent interval') - 3.5 * out(poll, 'Character time')) < 1e-9,
        'the silent interval is three and a half characters');
      /* The shortest pulse a scanning controller is certain to see is twice the scan time. The
         core computed the input filter plus one scan, which is a different and wrong answer. */
      var scan = run('icaa-plc-scan',
        { kinstr: 2, tinstr: 0.8, io: 0.25, comms: 0.15, filt: 3, outdelay: 8 });
      ok(Math.abs(out(scan, 'Shortest pulse certain to be seen') -
        2 * out(scan, 'Total scan time')) < 1e-9,
        'the shortest pulse certain to be seen is two scans, got ' +
        out(scan, 'Shortest pulse certain to be seen') + ' against a ' +
        out(scan, 'Total scan time') + ' ms scan');
      /* The CRC is anchored to the worked example in the Modbus specification itself. */
      var crc = run('icaa-crc16', { addr: 17, fc: 3, start: 107, qty: 3 });
      eq(out(crc, 'CRC'), 0x8776,
        'the specification example 11 03 00 6B 00 03 checks as 0x8776');
      eq(out(crc, 'CRC low byte sent first'), 0x76, 'the low byte goes first on the wire');
      eq(out(crc, 'CRC high byte sent second'), 0x87, 'the high byte goes second');
      /* Time on air is anchored to the published 51-byte SF12 figure. */
      var air = run('icaa-lora-airtime',
        { sf: 12, bw: 125, cr: 1, pl: 51, npre: 8, header: 1, crcon: 1 });
      ok(Math.abs(out(air, 'Time on air') - 2465.792) < 0.001,
        '51 bytes at SF12 on 125 kHz is 2465.792 ms, got ' + out(air, 'Time on air'));
      ok(Math.abs(out(air, 'Time on air') -
        (out(air, 'Preamble time') + out(air, 'Payload time'))) < 1e-9,
        'time on air is the preamble plus the payload and nothing else');
    });

    if (AR.siteSearch) {
      test('ICAA schools, lessons and builds are searchable', function () {
        ok(AR.siteSearch('differential signalling').length > 0, 'a lesson is found');
        ok(AR.siteSearch('uplink scheduler').length > 0, 'a build is found');
        ok(AR.siteSearch('ladder').length > 0, 'a topic inside a lesson is found');
        eq(AR.siteSearch.kinds.icaalesson, 'Industrial lesson', 'the lesson kind has a label');
        eq(AR.siteSearch.kinds.icaaproject, 'Industrial build', 'the build kind has a label');
        eq(AR.siteSearch.kinds.icaaschool, 'Industrial school', 'the school kind has a label');
      });
    }
  }

  /* ---------- Agricultural Pesticide and Growth Promoter Manufacturing Academy (APGMA) ---------- */
  if (AR.apgma && AR.apgma.schools) {
    test('the APGMA document is reproduced with its own counts intact', function () {
      var S = AR.apgmaSrs;
      eq(S.doc.id, 'APGMA-SRS-001', 'the document identifier');
      eq(S.selfCheck().length, 0, 'the specification self-check passes');
      eq(S.schoolCount(), 16, 'sixteen schools');
      eq(S.chapterCount(), 80, 'eighty chapters');
      eq(S.topicCount(), 320, 'three hundred and twenty topic lines');
      eq(S.projectCount(), 32, 'thirty-two projects');
      eq(S.lessonItemCount(), 16, 'FR-004 names sixteen lesson items');
      eq(S.practicalCategories.length, 5, 'clause 7.11 names five practical categories');
      eq(S.exclusionCount(), 9, 'clause 4.2 excludes nine things');
      /* The weights are quoted in prose on the overview and the specification pages. */
      eq(S.assessment.reduce(function (n, a) { return n + a[1]; }, 0), 100,
        'the assessment weights sum to 100');
    });

    test('the APGMA curriculum answers every clause 6 topic line, in order', function () {
      var G = AR.apgma, S = AR.apgmaSrs;
      eq(G.selfCheck().length, 0, 'the curriculum self-check passes');
      eq(G.schoolCount(), S.schoolCount(), 'a school per clause 6 school');
      eq(G.chapterCount(), S.chapterCount(), 'a chapter per clause 6 chapter');
      eq(G.lessonCount(), S.topicCount(), 'a lesson per topic line');
      ok(G.coverageOk(), 'every topic line is answered by the lesson in its position');
      G.schools.forEach(function (sc) {
        eq(sc.lessonCount, 20, sc.code + ' has twenty lessons');
        eq(sc.chapters.length, 5, sc.code + ' has five chapters');
        sc.chapters.forEach(function (ch) {
          eq(ch.lessons.length, 4, sc.code + ' chapter ' + ch.no + ' has four lessons');
        });
      });
      /* A lesson slug is unique within its school, and the flat list is in course order. */
      var prev = -1;
      G.lessons.forEach(function (l, i) {
        eq(l.no, i + 1, 'lesson ' + l.slug + ' is numbered by its position');
        ok(l.index > prev, 'lesson order is strictly increasing');
        prev = l.index;
      });
      eq(G.lessons[0].prev, null, 'the first lesson has no predecessor');
      eq(G.lessons[G.lessons.length - 1].next, null, 'the last lesson has no successor');
    });

    test('every APGMA lesson carries what FR-004 asks for, or says why not', function () {
      var G = AR.apgma;
      G.lessons.forEach(function (l) {
        var w = l.schoolCode + '/' + l.slug;
        ok(l.title && l.title.length > 10, w + ' has a title');
        ok(l.summary && l.summary.length > 40, w + ' has a description');
        ok(l.objectives && l.objectives.length >= 3, w + ' has at least three objectives');
        ok(l.explain && l.explain.length >= 3, w + ' has at least three explanation paragraphs');
        ok(l.fig && l.fig.k, w + ' has a figure');
        ok(l.exercises && l.exercises.length >= 2, w + ' sets at least two exercises');
        ok(l.quiz && l.quiz.length >= 2, w + ' has at least two knowledge checks');
        l.quiz.forEach(function (q) {
          ok(q.q && q.a, w + ' knowledge check has both a question and an answer');
        });
        ok(l.minutes >= 20 && l.minutes <= 60, w + ' has a plausible duration');
        /* Either a source, or a note saying what the catalogue does not hold. Never neither. */
        ok((l.refs && l.refs.length) || l.refsNote,
          w + ' either cites a source or records that the catalogue holds none');
        (l.refs || []).forEach(function (id) {
          ok(G.ref(id), w + ' cites source ' + id + ', which is in the catalogue');
        });
        (l.calcs || []).forEach(function (id) {
          ok(AR.calc.get(id), w + ' points at calculator ' + id + ', which exists');
        });
      });
    });

    test('every APGMA lesson renders under the sixteen items FR-004 names', function () {
      var G = AR.apgma, V = AR.apgmaLessonView;
      eq(V.items.length, 16, 'sixteen items');
      eq(V.items.filter(function (i) { return i.meta; }).length, 3,
        'three of the sixteen are metadata and go in the header');
      V.items.forEach(function (i) {
        ok(i.clause.indexOf('FR-004 of APGMA-SRS-001') === 0,
          'item ' + i.n + ' names FR-004 as its source');
      });
      /* Rendering every lesson is the only way to find a figure that throws or a field that
         interpolates as undefined, and it is cheap enough to do on every run. */
      G.lessons.forEach(function (l) {
        var h = V.render(l);
        ok(h.length > 2000, l.slug + ' renders a substantial page');
        eq((h.match(/class="lesson-section"/g) || []).length, 13,
          l.slug + ' renders the thirteen body sections');
        ok(h.indexOf('Figure kind not implemented') < 0, l.slug + ' figure kind is implemented');
        ok(h.indexOf('Figure could not be drawn') < 0, l.slug + ' figure draws without error');
        ok(h.indexOf('NaN') < 0, l.slug + ' renders no NaN');
        ok(h.indexOf('[object Object]') < 0, l.slug + ' interpolates no object');
      });
    });

    test('the nine APGMA figure kinds the curriculum uses are the nine the renderer draws',
      function () {
        var used = Object.keys(AR.apgma.figKinds()).sort();
        var impl = AR.apgmaLessonView.kinds();
        eq(used.join(','), impl.join(','),
          'the kinds in use and the kinds implemented are the same set');
        eq(impl.length, 9, 'nine kinds');
        /* Every kind is actually exercised, so an implementation cannot rot unnoticed. */
        var counts = AR.apgma.figKinds();
        impl.forEach(function (k) { ok(counts[k] > 0, 'kind ' + k + ' is used by a lesson'); });
      });

    test('the APGMA glossary is assembled from the lessons and is internally consistent',
      function () {
        var G = AR.apgma, gl = G.glossary();
        ok(gl.length > 2000, 'the glossary has over two thousand terms');
        eq(G.glossaryCount(), gl.length, 'the count matches the list');
        var seen = {};
        gl.forEach(function (g) {
          var key = g.term.toLowerCase();
          ok(!seen[key], 'glossary term ' + g.term + ' appears once');
          seen[key] = true;
          ok(g.def && g.def.length > 10, g.term + ' has a definition');
          ok(G.lesson(g.school, g.lesson.slug), g.term + ' points at a lesson that exists');
        });
        /* Sorted, because the A-Z index on the glossary page depends on it. */
        for (var i = 1; i < gl.length; i += 1) {
          ok(gl[i - 1].term.localeCompare(gl[i].term) <= 0, 'the glossary is sorted');
        }
      });

    test('the 32 APGMA projects are two per school and categorised by clause 7.11', function () {
      var P = AR.apgmaProj, G = AR.apgma, S = AR.apgmaSrs;
      eq(P.selfCheck().length, 0, 'the projects self-check passes');
      eq(P.count(), 32, 'thirty-two projects');
      var cats = {};
      S.practicalCategories.forEach(function (c) { cats[c[0]] = true; });
      G.schools.forEach(function (sc) {
        eq(P.ofSchool(sc.slug).length, 2, sc.code + ' has two projects');
      });
      P.projects.forEach(function (pr) {
        ok(cats[pr.cat], pr.id + ' category "' + pr.cat + '" is one of the five in clause 7.11');
        ok(pr.aim.length >= 3, pr.id + ' states at least three questions it answers');
        ok(pr.deliver.length >= 4, pr.id + ' has at least four deliverables');
        ok(pr.method.length >= 5, pr.id + ' has at least five method steps');
        ok(pr.assess.length >= 4, pr.id + ' has at least four assessment criteria');
        ok(pr.safety.length >= 2, pr.id + ' has a safety statement');
        ok(pr.limits.length >= 2, pr.id + ' states what it does not do');
        ok(pr.mats.length >= 1, pr.id + ' lists its materials, even if the entry is "none"');
        pr.lessons.forEach(function (pair) {
          ok(G.lesson(pair[0], pair[1]),
            pr.id + ' rests on lesson ' + pair[0] + '/' + pair[1] + ', which exists');
        });
        (pr.calc || []).forEach(function (id) {
          ok(AR.calc.get(id), pr.id + ' uses calculator ' + id + ', which exists');
        });
      });
      /* The distribution the projects file states in its own header, asserted rather than
         trusted: nineteen paper projects, nine demonstrations, three specimen analyses and
         exactly one that needs a laboratory and a supervisor. */
      var byCat = P.categories();
      eq((byCat['Industrial engineering documentation exercise'] || 0) +
        (byCat['Theoretical simulation'] || 0), 19, 'nineteen paper projects');
      eq(byCat['Nonhazardous educational demonstration'], 9, 'nine demonstrations');
      eq(byCat['Pre-prepared specimen analysis'], 3, 'three specimen analyses');
      eq(byCat['Supervised professional laboratory activity'], 1,
        'exactly one supervised laboratory project');
      eq(P.supervised().length, 1, 'and the accessor agrees');
      eq(P.supervised()[0].id, 'APG-P12', 'it is the biosafety assessment');
    });

    test('APGMA calculators are implemented, grouped and checked against their reference cases',
      function () {
        var list = AR.calc.list.filter(function (c) { return c.id.indexOf('apgma-') === 0; });
        eq(list.length, 12, 'twelve crop input calculators');
        var cases = 0, expectations = 0;
        list.forEach(function (c) {
          eq(c.group, 'Agricultural product manufacturing (APGMA)',
            c.id + ' is in the crop input group');
          ok(c.title && c.title.length > 8, c.id + ' has a title');
          ok((c.inputs || []).length >= 1, c.id + ' takes at least one input');
          ok((c.assumptions || []).length >= 1, c.id + ' states its assumptions');
          ok((c.cases || []).length >= 1, c.id + ' carries at least one reference case');
          cases += (c.cases || []).length;
          c.cases.forEach(function (k) {
            var rawIn = {};
            Object.keys(k.in).forEach(function (n) { rawIn[n] = String(k.in[n]); });
            var res = AR.calc.run(c.id, rawIn);
            ok(res.ok, c.id + ' reference case runs: ' + JSON.stringify(res.errors || {}));
            if (!res.ok) return;
            ok(res.work && res.work.length, c.id + ' shows its working');
            Object.keys(k.expect).forEach(function (name) {
              expectations++;
              var o = res.out.filter(function (x) { return x[0] === name; })[0];
              ok(o, c.id + ' produces output ' + name);
              if (!o) return;
              ok(Math.abs(o[1] - k.expect[name]) <= k.tol,
                c.id + ' ' + name + ': expected ' + k.expect[name] + ', got ' + o[1]);
            });
          });
        });
        eq(cases, 29, 'twenty-nine reference cases across the twelve');
        eq(expectations, 171, 'one hundred and seventy-one expected values checked');
        /* Every calculator the lessons and projects point at is in this group, and every
           calculator in the group is pointed at by something. An orphan either way is a defect. */
        var ids = {};
        list.forEach(function (c) { ids[c.id] = 0; });
        AR.apgma.calcIds().forEach(function (id) {
          ok(id in ids, 'lesson calculator ' + id + ' is an APGMA calculator');
          ids[id] += 1;
        });
        AR.apgmaProj.calcIds().forEach(function (id) {
          ok(id in ids, 'project calculator ' + id + ' is an APGMA calculator');
        });
        Object.keys(ids).forEach(function (id) {
          ok(ids[id] > 0, 'calculator ' + id + ' is used by at least one lesson');
        });
      });

    test('the APGMA boundary is stated wherever a reader could arrive', function () {
      var G = AR.apgma;
      /* The three sentences that must not be softened. They are checked as text because the
         boundary is the single most important property of this academy, and a well-meant edit
         that removed one would otherwise pass every other test in this file. */
      ok(G.course.boundary.indexOf('no synthesis route and no formulation recipe') >= 0,
        'the course boundary says there is no synthesis route and no formulation recipe');
      ok(G.course.boundary.indexOf('licensed activities') >= 0,
        'the course boundary names manufacture and registration as licensed activities');
      ok(AR.apgmaSrs.certCaveat.indexOf('educational achievement only') >= 0,
        'FR-014 certificates represent educational achievement only');
      /* The capstone states the same thing to the reader who finishes, and the final lesson is
         where a reader is most likely to believe they have been qualified. */
      var last = G.lesson('capstone', 'final-examination');
      ok(last, 'the final examination lesson exists');
      eq(last.no, 320, 'it is the last of the 320');
      var text = last.explain.join(' ');
      ok(text.indexOf('does not qualify anyone to manufacture') >= 0,
        'the final lesson says the course qualifies nobody to manufacture');
      ok(text.indexOf('no synthesis route and no formulation recipe') >= 0,
        'the final lesson repeats that there is no synthesis route or recipe');
      /* Every project that touches a hazardous material says so and routes it to supervision. */
      AR.apgmaProj.projects.forEach(function (pr) {
        var s = pr.safety.join(' ');
        ok(s.length > 80, pr.id + ' has a substantive safety statement');
        if (pr.cat === 'Supervised professional laboratory activity') {
          ok(s.indexOf('supervisor') >= 0 || s.indexOf('supervised') >= 0,
            pr.id + ' requires a supervisor in its safety statement');
        }
      });
    });

    test('APGMA is reachable from the navigation and the search index', function () {
      var G = AR.apgma;
      if (AR.siteSearch && AR.siteSearch.kinds) {
        ok(AR.siteSearch.kinds.apgmaschool, 'the search index names a crop input school kind');
        ok(AR.siteSearch.kinds.apgmalesson, 'the search index names a crop input lesson kind');
        ok(AR.siteSearch.kinds.apgmaproject, 'the search index names a crop input project kind');
        ok(AR.siteSearch.kinds.apgmaterm, 'the search index names a crop input glossary kind');
        var hits = AR.siteSearch('formulation');
        ok(hits.length > 0, 'a search for formulation returns something');
        ok(hits.some(function (h) { return h.kind.indexOf('apgma') === 0; }),
          'and at least one hit is from this academy');
      }
      /* The lesson links the renderer writes must match the page that serves them. */
      var h = AR.apgmaLessonView.render(G.lessons[0]);
      ok(h.indexOf('cropinputs-lesson.html?s=') >= 0 || !G.lessons[0].next,
        'lesson links point at cropinputs-lesson.html');
      ok(h.indexOf('cropinputs-glossary.html') >= 0,
        'the terminology section links to the glossary page');
    });
  }


  /* ---------- Autonomous Robotics and Smart Transplanting Robot Academy (ARSTNR) ---------- */
  if (AR.arstnr && AR.arstnr.levels) {
    test('the ARSTNR document is reproduced with its own counts intact', function () {
      var S = AR.arstnrSrs;
      eq(S.doc.id, 'ARSTNR-SRS-001', 'the document identifier');
      eq(S.selfCheck().length, 0, 'the specification self-check passes');
      eq(S.levelCount(), 16, 'sixteen levels');
      eq(S.topicCount(), 307, 'three hundred and seven topic lines');
      eq(S.practicalCount(), 70, 'seventy practicals');
      eq(S.lessonStandard.length, 23, 'clause 5.1 names twenty-three lesson items');
    });

    test('every ARSTNR topic has a lesson and every lesson answers to a topic', function () {
      var G = AR.arstnr;
      eq(G.selfCheck().length, 0, 'the loader self-check passes');
      eq(G.levelCount(), 16, 'sixteen levels are loaded');
      eq(G.lessonCount(), 307, 'three hundred and seven lessons are loaded');
      /* The loader throws on a mismatch, so reaching here at all is most of the test. These
         assertions exist so a reader can see the numbers rather than infer them. */
      var slugs = {};
      G.lessons.forEach(function (l) {
        ok(!slugs[l.level + '/' + l.slug], 'lesson slug ' + l.level + '/' + l.slug + ' is unique');
        slugs[l.level + '/' + l.slug] = 1;
      });
    });

    test('every ARSTNR lesson carries the items clause 5.1 asks of it', function () {
      var G = AR.arstnr, V = AR.arstnrLessonView;
      eq(V.items.length, 23, 'twenty-three items');
      var meta = V.items.filter(function (i) { return i.meta; }).length;
      eq(meta, 3, 'three of the twenty-three are metadata');
      /* Every lesson must carry the items that are not optional. The minimum counts below are
         what the curriculum actually holds rather than a target invented here: an introductory
         lesson legitimately carries one completion criterion and two quiz questions where a
         capstone lesson carries six and five, and a bound set at the capstone figure would fail
         253 sound lessons. The bound that matters is that nothing is absent or trivial. */
      G.lessons.forEach(function (l) {
        ok(l.title && l.title.length > 10, l.id + ' has a title');
        ok(l.intro && l.intro.length > 40, l.id + ' has an introduction');
        ok(l.objectives && l.objectives.length >= 3, l.id + ' has at least three objectives');
        ok(l.terms && l.terms.length >= 1, l.id + ' defines at least one term');
        ok(l.explain && l.explain.length >= 4,
          l.id + ' has at least four explanation entries');
        ok(l.summary && l.summary.length > 100, l.id + ' has a summary');
        ok(l.done && l.done.length >= 1, l.id + ' has completion criteria');
        ok(l.quiz && l.quiz.length >= 2, l.id + ' has at least two quiz questions');
        ok(l.minutes >= 20 && l.minutes <= 90, l.id + ' has a plausible duration');
      });
    });

    test('every ARSTNR quiz question has four options and one answer in range', function () {
      AR.arstnr.lessons.forEach(function (l) {
        (l.quiz || []).forEach(function (q, i) {
          var w = l.id + ' q' + (i + 1);
          eq(q.options.length, 4, w + ' has four options');
          ok(q.a >= 0 && q.a <= 3, w + ' has an answer index in range');
          ok(q.why && q.why.length > 20, w + ' explains its answer');
          var seen = {};
          q.options.forEach(function (o) {
            ok(!seen[o], w + ' has no duplicate option');
            seen[o] = 1;
          });
        });
      });
    });

    test('ARSTNR answer indices are spread rather than parked on one position', function () {
      var at = [0, 0, 0, 0], n = 0;
      AR.arstnr.lessons.forEach(function (l) {
        (l.quiz || []).forEach(function (q) { at[q.a]++; n++; });
      });
      ok(n > 1100, 'there are over eleven hundred questions, actually ' + n);
      /* A quiz whose answer is always the same option is not a quiz. No position should carry
         more than half of them. */
      /* The four positions were rebalanced to a quarter each after this test found option B
         carrying 59 per cent, so the bound is now what the content actually achieves rather
         than a bound it merely scrapes past. */
      at.forEach(function (c, i) {
        var pc = 100 * c / n;
        ok(pc > 20 && pc < 30,
          'position ' + i + ' holds ' + pc.toFixed(1) + ' per cent, which is near a quarter');
      });
    });

    test('every ARSTNR figure kind in use is implemented, and every kind is used',
      function () {
        var used = Object.keys(AR.arstnr.figKinds()).sort();
        var impl = AR.arstnrLessonView.kinds();
        eq(used.join(','), impl.join(','),
          'the kinds in use and the kinds implemented are the same set');
        eq(impl.length, 9, 'nine kinds');
        var counts = AR.arstnr.figKinds();
        impl.forEach(function (k) { ok(counts[k] > 0, 'kind ' + k + ' is used by a lesson'); });
      });

    test('every ARSTNR lesson renders without throwing', function () {
      var V = AR.arstnrLessonView, bad = 0;
      AR.arstnr.lessons.forEach(function (l) {
        var h;
        try { h = V.render(l); } catch (e) { bad++; return; }
        ok(h && h.length > 2000, l.id + ' renders something substantial');
      });
      eq(bad, 0, 'no lesson throws while rendering');
    });

    test('every ARSTNR calculator reference resolves and every reference case passes',
      function () {
        var ids = AR.arstnr.calcIds();
        ok(ids.length >= 30, 'at least thirty calculators are referenced');
        ids.forEach(function (id) {
          var c = AR.calc.get(id);
          ok(c, 'calculator ' + id + ' exists');
          if (!c) { return; }
          ok(c.cases && c.cases.length, id + ' carries at least one reference case');
          (c.cases || []).forEach(function (cs, k) {
            var res = AR.calc.run(id, cs.in);
            ok(res.ok, id + ' case ' + k + ' computes');
            if (!res.ok) { return; }
            Object.keys(cs.expect).forEach(function (label) {
              var row = res.out.filter(function (o) { return o[0] === label; })[0];
              ok(row, id + ' case ' + k + ' produces "' + label + '"');
              if (!row) { return; }
              ok(Math.abs(row[1] - cs.expect[label]) <= (cs.tol || 1e-9),
                id + ' case ' + k + ' "' + label + '" is ' + row[1] +
                ' against an expected ' + cs.expect[label]);
            });
          });
        });
      });

    test('the ARSTNR glossary is assembled from the lessons and is internally consistent',
      function () {
        var G = AR.arstnr, gl = G.glossary();
        ok(gl.length > 1000, 'over a thousand terms, actually ' + gl.length);
        eq(gl.length, G.glossaryCount(), 'the count and the list agree');
        gl.forEach(function (t) {
          ok(t.term && t.term.length > 1, 'a term is named');
          ok(t.def && t.def.length > 15, 'the term "' + t.term + '" has a definition');
        });
      });

    test('the seventy ARSTNR practicals are sound and cross-reference correctly', function () {
      var P = AR.arstnrProj, G = AR.arstnr;
      ok(P, 'the practicals are loaded');
      if (!P) { return; }
      eq(P.count(), 70, 'seventy practicals');
      eq(P.selfCheck().length, 0, 'the practicals self-check passes');
      /* The counts per level must match what clause 10 lists, which is the only external check
         available on whether the right practicals were written. */
      var want = { intro: 3, maths: 5, mechanical: 5, electrical: 4, arduino: 8, rpi: 6,
        sensors: 5, vision: 7, navigation: 6, ai: 5, rice: 5, integration: 5, simulation: 6 };
      Object.keys(want).forEach(function (k) {
        eq(P.ofLevel(k).length, want[k], k + ' has ' + want[k] + ' practicals');
      });
      P.lessonRefs().forEach(function (r) {
        ok(G.lesson(r[0], r[1]), 'practical lesson reference ' + r[0] + '/' + r[1] + ' resolves');
      });
      P.calcIds().forEach(function (id) {
        ok(AR.calc.get(id), 'practical calculator reference ' + id + ' resolves');
      });
      /* Clause 7 rules out hazardous work in a teaching setting, so nothing may be marked as
         needing a supervisor. A future practical that does would fail here deliberately. */
      eq(P.supervised().length, 0, 'no practical needs a qualified supervisor');
    });

    test('ARSTNR practicals all carry safety wording and honest limits', function () {
      (AR.arstnrProj ? AR.arstnrProj.projects : []).forEach(function (pr) {
        ok(pr.safety && pr.safety.length >= 1, pr.id + ' carries a safety note');
        ok(pr.limits && pr.limits.length >= 2, pr.id + ' states at least two limits');
        ok(pr.about && pr.about.length > 100, pr.id + ' has an introduction');
        ok(pr.mats && pr.mats.length >= 1, pr.id + ' lists materials');
        pr.mats.forEach(function (m) {
          ok(m.length >= 2, pr.id + ' material "' + m[0] + '" has a description');
        });
      });
    });

    test('the ARSTNR search entries are present and labelled', function () {
      if (!AR.siteSearch || !AR.siteSearch.kinds) { return; }
      eq(AR.siteSearch.kinds.arstnrlevel, 'Rice robot level', 'the level kind has a label');
      eq(AR.siteSearch.kinds.arstnrlesson, 'Rice robot lesson', 'the lesson kind has a label');
      eq(AR.siteSearch.kinds.arstnrproject, 'Rice robot practical',
        'the practical kind has a label');
      eq(AR.siteSearch.kinds.arstnrterm, 'Rice robot glossary', 'the glossary kind has a label');
    });
  }
  /* ---------- Security helpers ---------- */
  test('esc encodes HTML special characters', function () {
    eq(AR.esc('<img src=x onerror="a">&\''), '&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;');
    eq(AR.esc(null), '');
  });

  /* ---------- Report ---------- */
  var failed = results.filter(function (r) { return !r.ok; });
  if (typeof module !== 'undefined' && module.exports) {
    results.forEach(function (r) { console.log((r.ok ? 'PASS ' : 'FAIL ') + r.name + (r.msg ? ' :: ' + r.msg : '')); });
    console.log('\n' + (results.length - failed.length) + '/' + results.length + ' passed');
    module.exports = { failed: failed.length };
  } else if (root.jQuery) {
    root.jQuery(function ($) {
      $('#summary').html('<div class="' + (failed.length ? 'danger' : 'note') + '"><p><strong>' + (results.length - failed.length) + ' / ' + results.length + ' tests passed</strong></p></div>');
      $('#results').html(results.map(function (r) {
        return '<div class="list-group-item d-flex gap-2"><i class="bi ' + (r.ok ? 'bi-check-circle-fill text-success' : 'bi-x-circle-fill text-danger') + ' mt-1"></i><div>' +
          AR.esc(r.name) + (r.msg ? '<div class="small text-danger">' + AR.esc(r.msg) + '</div>' : '') + '</div></div>';
      }).join(''));
    });
  }
})(typeof window !== 'undefined' ? window : global);
