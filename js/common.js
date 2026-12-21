/* AgroRobot Academy — shared helpers (jQuery + Bootstrap 5).
   Works from file:// (double-click index.html) and from any static web server. No network calls. */
(function ($) {
  'use strict';
  var AR = (window.AR = window.AR || {});

  /** Escape text for safe insertion into HTML. Use for ALL user-entered or URL-derived values. */
  AR.esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  AR.param = function (name) { return new URLSearchParams(window.location.search).get(name); };

  /* ---------- Local storage: progress, bookmarks, saved BOMs. Data never leaves this browser. ---------- */
  var PREFIX = 'agrobot.';
  AR.store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; } catch (e) { return false; }
    },
    remove: function (key) { try { window.localStorage.removeItem(PREFIX + key); } catch (e) { /* ignore */ } }
  };

  AR.bookmarks = {
    all: function () { return AR.store.get('bookmarks', []); },
    has: function (slug) { return AR.bookmarks.all().indexOf(slug) !== -1; },
    toggle: function (slug) {
      var list = AR.bookmarks.all();
      var i = list.indexOf(slug);
      if (i === -1) list.push(slug); else list.splice(i, 1);
      AR.store.set('bookmarks', list);
      return i === -1;
    }
  };

  AR.progress = {
    all: function () { return AR.store.get('progress', {}); },
    forRobot: function (slug) { return AR.progress.all()[slug] || {}; },
    isDone: function (slug, key) { return !!AR.progress.forRobot(slug)[key]; },
    setDone: function (slug, key, done) {
      var all = AR.progress.all();
      all[slug] = all[slug] || {};
      if (done) all[slug][key] = new Date().toISOString(); else delete all[slug][key];
      if (!Object.keys(all[slug]).length) delete all[slug];
      AR.store.set('progress', all);
    },
    count: function (slug) { return Object.keys(AR.progress.forRobot(slug)).length; }
  };

  /* ---------- Display helpers ---------- */
  AR.validationLabel = { concept: 'Concept', prototype: 'Prototype Verified', field: 'Field Validated' };
  AR.deptIcons = { A: 'bi-moisture', B: 'bi-flower1', C: 'bi-droplet-half', D: 'bi-scissors', E: 'bi-camera',
    F: 'bi-cloud-drizzle', G: 'bi-basket', H: 'bi-truck', I: 'bi-heart-pulse', J: 'bi-cpu' };
  AR.deptTones = { A: '', B: 'teal', C: 'sky', D: 'amber', E: 'violet', F: 'sky', G: 'rose', H: 'amber', I: 'rose', J: 'violet' };

  AR.deptIconHtml = function (key) {
    return '<span class="icon-tile ' + (AR.deptTones[key] || '') + '"><i class="bi ' + (AR.deptIcons[key] || 'bi-robot') + '"></i></span>';
  };

  AR.badgeHtml = function (r) {
    var b = '';
    if (r.pilot) b += '<span class="pill pilot">Pilot</span>';
    b += '<span class="pill ' + AR.esc(r.validation) + '">' + AR.esc(AR.validationLabel[r.validation]) + '</span>';
    b += '<span class="pill band-' + AR.esc(r.band) + '">Band ' + AR.esc(r.band) + '</span>';
    b += '<span class="pill plain text-capitalize">' + AR.esc(r.difficulty) + '</span>';
    return b;
  };

  AR.targetText = function (r) {
    return '$' + r.targetCost.toLocaleString('en-US') + (r.band === 'D' ? '+' : '');
  };

  AR.bookmarkBtnHtml = function (slug, size) {
    var on = AR.bookmarks.has(slug);
    return '<button type="button" class="btn ' + (size || 'btn-sm') + ' ' + (on ? 'btn-soft' : 'btn-light') + ' bookmark-btn" data-bookmark="' + AR.esc(slug) +
      '" aria-pressed="' + on + '" title="' + (on ? 'Remove bookmark' : 'Bookmark') + '">' +
      '<i class="bi ' + (on ? 'bi-bookmark-fill' : 'bi-bookmark') + '"></i>' + (size === 'btn-md' ? (on ? ' Saved' : ' Save') : '') + '</button>';
  };

  /* ---------- Images (real photos from Wikimedia Commons, stored locally; see js/data-images.js) ---------- */
  AR.imageFor = function (key) { return (AR.images && AR.images[key]) || null; };

  AR.kindLabel = { reference: 'Real-world reference', context: 'Context photo', component: 'Component photo', historic: 'Historic document' };

  /** One-line credit: "Photo: Author · CC BY-SA 4.0 · Wikimedia Commons" with links. */
  AR.creditHtml = function (img) {
    if (!img) return '';
    return 'Photo: ' + AR.esc(img.author) + ' · ' +
      (img.licenseUrl ? '<a href="' + AR.esc(img.licenseUrl) + '" target="_blank" rel="noopener license">' + AR.esc(img.license) + '</a>' : AR.esc(img.license)) +
      ' · <a href="' + AR.esc(img.source) + '" target="_blank" rel="noopener">Wikimedia Commons</a>';
  };

  AR.figureHtml = function (img, extraClass) {
    if (!img) return '';
    return '<figure class="ar-figure ' + (extraClass || '') + '"><img src="' + AR.esc(img.src) + '" alt="' + AR.esc(img.alt) + '" loading="lazy">' +
      '<figcaption><span class="pill plain">' + AR.esc(AR.kindLabel[img.kind] || 'Photo') + '</span> ' + AR.esc(img.caption) +
      '<span class="credit">' + AR.creditHtml(img) + '</span></figcaption></figure>';
  };

  AR.robotCardHtml = function (r) {
    var dept = AR.departmentByKey(r.dept);
    var done = AR.progress.count(r.slug);
    var img = AR.imageFor('robot:' + r.slug);
    return '<div class="col fade-up"><article class="ar-card' + (img ? ' has-img' : '') + '">' +
      (img ? '<div class="ar-card-img"><img src="' + AR.esc(img.src) + '" alt="' + AR.esc(img.alt) + '" loading="lazy">' +
        '<span class="kind">' + AR.esc(AR.kindLabel[img.kind] || 'Photo') + '</span></div>' : '') +
      '<div class="d-flex align-items-start justify-content-between gap-2">' + AR.deptIconHtml(r.dept) +
      '<div class="ms-auto">' + AR.bookmarkBtnHtml(r.slug) + '</div></div>' +
      '<h3><a class="stretched-link" href="robot.html?slug=' + encodeURIComponent(r.slug) + '">' + AR.esc(r.title) + '</a></h3>' +
      '<div class="num mb-2">#' + AR.esc(r.no) + ' · ' + AR.esc(dept ? dept.title : '') + '</div>' +
      '<p>' + AR.esc(r.summary) + '</p>' +
      '<div>' + AR.badgeHtml(r) + '</div>' +
      '<div class="meta"><span><i class="bi bi-cash-coin"></i> ≈ ' + AR.esc(AR.targetText(r)) + '</span>' +
      '<span><i class="bi bi-geo-alt"></i> ' + AR.esc(r.environment.join(', ')) + '</span>' +
      (done ? '<span class="text-success"><i class="bi bi-check2-circle"></i> ' + done + '/22</span>' : '') + '</div>' +
      '</article></div>';
  };

  /* ---------- Toast ---------- */
  AR.toast = function (message) {
    var $wrap = $('#ar-toasts');
    if (!$wrap.length) $wrap = $('<div id="ar-toasts" class="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3"></div>').appendTo('body');
    var $t = $('<div class="toast align-items-center" role="status" aria-live="polite" aria-atomic="true"><div class="toast-body px-3 py-2"></div></div>');
    $t.find('.toast-body').text(message);
    $wrap.append($t);
    var toast = new bootstrap.Toast($t[0], { delay: 2200 });
    $t.on('hidden.bs.toast', function () { $t.remove(); });
    toast.show();
  };

  /* ---------- Clipboard (works on file:// and http) ---------- */
  /** Download button for a code box whose title is a file name (SAMEA FR-019: downloadable documents). */
  AR.downloadBtnHtml = function (title) {
    var name = String(title || '').split('/').pop();
    return /^[\w.-]+\.[A-Za-z0-9]{1,8}$/.test(name) ? '<button type="button" class="btn btn-sm btn-light ms-1" data-download="' + AR.esc(name) + '"><i class="bi bi-download"></i> Download</button>' : '';
  };
  AR.copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  };
  function fallbackCopy(text) {
    var $ta = $('<textarea readonly style="position:fixed;opacity:0"></textarea>').val(text).appendTo('body');
    $ta[0].select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    $ta.remove();
    return ok;
  }

  /* ---------- Display settings: theme and text size (stored locally) ---------- */
  var SIZES = [100, 112.5, 125];
  AR.applyDisplay = function () {
    var theme = AR.store.get('theme', 'light'), size = AR.store.get('textSize', 100);
    document.documentElement.setAttribute('data-bs-theme', theme);
    document.documentElement.style.fontSize = size === 100 ? '' : size + '%';
    $('#ar-theme').html('<i class="bi ' + (theme === 'dark' ? 'bi-sun' : 'bi-moon-stars') + '"></i>').attr('aria-pressed', theme === 'dark');
    $('#ar-text').attr('title', 'Text size ' + size + ' %');
  };
  $(document).on('click', '#ar-theme', function () { AR.store.set('theme', AR.store.get('theme', 'light') === 'dark' ? 'light' : 'dark'); AR.applyDisplay(); });
  $(document).on('click', '#ar-text', function () { var i = SIZES.indexOf(AR.store.get('textSize', 100)); var n = SIZES[(i + 1) % SIZES.length]; AR.store.set('textSize', n); AR.applyDisplay(); AR.toast('Text size ' + n + ' %'); });
  try { var th = JSON.parse(localStorage.getItem('agrobot.theme')); if (th === 'dark') document.documentElement.setAttribute('data-bs-theme', 'dark'); var ts = JSON.parse(localStorage.getItem('agrobot.textSize')); if (ts && ts !== 100) document.documentElement.style.fontSize = ts + '%'; } catch (e) { /* storage unavailable */ }

  /* ---------- Site chrome ---------- */
  var NAV = [
    ['agriculture.html', 'Agriculture', 'agriculture', 'bi-flower2'],
    ['robots.html', 'Robots', 'robots', 'bi-grid'],
    ['#', 'Machinery', 'machinery-menu', 'bi-gear-wide-connected', [
      ['machinery.html', 'Machinery academy', 'machinery', 'bi-gear-wide-connected'],
      ['machinery.html#t-depts', '15 engineering departments', 'mcdepts', 'bi-grid-3x3-gap'],
      ['hardware.html', 'Hardware and laboratories', 'hardware', 'bi-pc-display'],
      ['tools.html#calc-mc-torque', 'Machinery calculators', 'mccalc', 'bi-calculator']]],
    ['#', 'BioEnergy', 'bea-menu', 'bi-lightning-charge', [
      ['bioenergy.html', 'BioEnergy Academy', 'bioenergy', 'bi-lightning-charge'],
      ['bioenergy.html#t-projects', '8 engineering projects', 'beaproj', 'bi-hammer'],
      ['bioenergy-hardware.html', 'Hardware and laboratories', 'bioenergy-hardware', 'bi-pc-display'],
      ['tools.html#calc-be-mfc', 'BioEnergy calculators', 'becalc', 'bi-calculator']]],
    ['#', 'AgriMaker', 'aca-menu', 'bi-cpu', [
      ['agrimaker.html', 'AgriMaker Academy', 'agrimaker', 'bi-cpu'],
      ['agrimaker.html#t-schools', '15 engineering schools', 'acaschools', 'bi-mortarboard'],
      ['agrimaker.html#t-catalog', 'Equipment catalog', 'acacatalog', 'bi-list-check'],
      ['agrimaker-hardware.html', 'Hardware and laboratories', 'agrimaker-hardware', 'bi-hdd-stack'],
      ['agrimaker-interfaces.html', 'Interfaces', 'agrimaker-interfaces', 'bi-ethernet'],
      ['tools.html#calc-aca-divider-hiz', 'AgriMaker calculators', 'acacalc', 'bi-calculator']]],
    ['#', 'GrainStore', 'gsa-menu', 'bi-basket', [
      ['grainstorage.html', 'GrainStorage Academy', 'grainstorage', 'bi-basket'],
      ['grainstorage.html#t-curriculum', '15 courses, 145 lessons', 'gsacurr', 'bi-list-ul'],
      ['grainstorage-projects.html', '7 practical projects', 'grainstorage-projects', 'bi-hammer'],
      ['grainstorage-platform.html', 'Platform specification', 'grainstorage-platform', 'bi-diagram-3'],
      ['grainstorage.html#t-builds', 'What was verified', 'gsabuilds', 'bi-clipboard-check'],
      ['tools.html#calc-gs-emc', 'GrainStorage calculators', 'gsacalc', 'bi-calculator']]],
    ['#', 'Smart farm', 'sf-menu', 'bi-house-gear', [
      ['smartfarm.html', 'Smart Farm IIMS Academy', 'smartfarm', 'bi-house-gear'],
      ['smartfarm.html#t-curriculum', '10 courses, 81 lessons', 'sfcurr', 'bi-list-ul'],
      ['smartfarm-projects.html', '7 builds', 'smartfarm-projects', 'bi-hammer'],
      ['smartfarm-spec.html', 'The specification', 'smartfarm-spec', 'bi-file-earmark-text'],
      ['smartfarm.html#t-builds', 'What was verified', 'sfbuilds', 'bi-clipboard-check'],
      ['tools.html#calc-sf-vpd', 'Smart farm calculators', 'sfcalc', 'bi-calculator']]],
    ['#', 'Livestock', 'lia-menu', 'bi-piggy-bank', [
      ['livestock.html', 'Livestock IIMS Academy', 'livestock', 'bi-piggy-bank'],
      ['livestock.html#t-curriculum', '9 courses, 79 lessons', 'liacurr', 'bi-list-ul'],
      ['livestock-projects.html', '7 builds', 'livestock-projects', 'bi-hammer'],
      ['livestock-spec.html', 'The specification', 'livestock-spec', 'bi-file-earmark-text'],
      ['livestock.html#t-trace', 'What was done', 'liatrace', 'bi-clipboard-check'],
      ['tools.html#calc-lia-fcm', 'Livestock calculators', 'liacalc', 'bi-calculator']]],
    ['#', 'Greenhouse', 'gha-menu', 'bi-flower1', [
      ['greenhouse.html', 'Greenhouse IIMS Academy', 'greenhouse', 'bi-flower1'],
      ['greenhouse.html#t-curriculum', '9 courses, 51 lessons', 'ghacurr', 'bi-list-ul'],
      ['greenhouse-projects.html', '7 builds', 'greenhouse-projects', 'bi-hammer'],
      ['greenhouse-spec.html', 'The specification', 'greenhouse-spec', 'bi-file-earmark-text'],
      ['greenhouse.html#t-trace', 'What was done', 'ghatrace', 'bi-clipboard-check'],
      ['tools.html#calc-gha-vpd', 'Greenhouse calculators', 'ghacalc', 'bi-calculator']]],
    ['#', '3D printing', 'a3p-menu', 'bi-printer', [
      ['printing.html', 'Agricultural 3D Printing Academy', 'printing', 'bi-printer'],
      ['printing.html#t-curriculum', '9 courses, 51 lessons', 'a3pcurr', 'bi-list-ul'],
      ['printing-projects.html', '7 builds', 'printing-projects', 'bi-hammer'],
      ['printing-spec.html', 'The specification', 'printing-spec', 'bi-file-earmark-text'],
      ['printing.html#t-record', 'What was run', 'a3precord', 'bi-clipboard-check'],
      ['tools.html#calc-a3p-flow-limit', '3D printing calculators', 'a3pcalc', 'bi-calculator']]],
    ['#', 'Industrial', 'icaa-menu', 'bi-diagram-3', [
      ['industrial.html', 'Industrial Automation Academy', 'industrial', 'bi-diagram-3'],
      ['industrial.html#t-curriculum', '15 schools, 62 lessons', 'icaacurr', 'bi-list-ul'],
      ['industrial-projects.html', '7 builds', 'industrial-projects', 'bi-hammer'],
      ['industrial-spec.html', 'The specification', 'industrial-spec', 'bi-file-earmark-text'],
      ['industrial.html#t-done', 'What was done', 'icaadone', 'bi-clipboard-check'],
      ['tools.html#calc-icaa-crc16', 'Industrial calculators', 'icaacalc', 'bi-calculator']]],
    ['#', 'Cocoon', 'ics-menu', 'bi-bug', [
      ['cocoon.html', 'Cocoon Sorting Academy', 'cocoon', 'bi-bug'],
      ['cocoon.html#t-curriculum', '18 courses, 134 lessons', 'icscurr', 'bi-list-ul'],
      ['cocoon-projects.html', '7 subsystem projects', 'cocoon-projects', 'bi-hammer'],
      ['cocoon-architecture.html', 'System architecture', 'cocoon-architecture', 'bi-diagram-3'],
      ['cocoon.html#t-builds', 'What was verified', 'icsbuilds', 'bi-clipboard-check'],
      ['tools.html#calc-ics-takt', 'Cocoon calculators', 'icscalc', 'bi-calculator']]],
    ['#', 'Rice robot', 'arstnr-menu', 'bi-robot', [
      ['ricerobot.html', 'Rice Transplanting Robot Academy', 'ricerobot', 'bi-robot'],
      ['ricerobot.html?t=curriculum', '16 levels, 307 lessons', 'arstnrcurr', 'bi-list-ol'],
      ['ricerobot-projects.html', '70 practicals', 'ricerobot-projects', 'bi-hammer'],
      ['ricerobot-glossary.html', 'Glossary', 'ricerobot-glossary', 'bi-journal-text'],
      ['ricerobot-spec.html', 'The specification', 'ricerobot-spec', 'bi-file-earmark-text'],
      ['ricerobot-records.html', 'Records and corrections', 'ricerobot-records', 'bi-clipboard-check'],
      ['tools.html#calc-arstnr-ground-pressure', 'Rice robot calculators', 'arstnrcalc', 'bi-calculator']]],
    ['#', 'Crop inputs', 'apgma-menu', 'bi-droplet', [
      ['cropinputs.html', 'Pesticide and Growth Promoter Academy', 'cropinputs', 'bi-droplet'],
      ['cropinputs.html?t=curriculum', '16 schools, 320 lessons', 'apgmacurr', 'bi-list-ul'],
      ['cropinputs-projects.html', '32 practical projects', 'cropinputs-projects', 'bi-hammer'],
      ['cropinputs-glossary.html', 'Glossary', 'cropinputs-glossary', 'bi-journal-text'],
      ['cropinputs-spec.html', 'The specification', 'cropinputs-spec', 'bi-file-earmark-text'],
      ['cropinputs.html?t=sources', 'Sources, and the gaps', 'apgmasrc', 'bi-journals'],
      ['tools.html#calc-apgma-dilution', 'Crop input calculators', 'apgmacalc', 'bi-calculator']]],
    ['#', 'Biomass', 'biomass-menu', 'bi-fire', [
      ['biomass.html', 'Biomass factory academy', 'biomass', 'bi-fire'],
      ['equipment.html', 'Equipment', 'equipment', 'bi-gear-wide-connected'],
      ['factory.html', 'Factory process map', 'factory', 'bi-diagram-3'],
      ['tools.html#calc-bm-mass', 'Biomass calculators', 'bmcalc', 'bi-calculator']]],
    ['tutorial.html', 'Tutorials', 'tutorials', 'bi-journal-code'],
    ['#', 'Learn', 'learn', 'bi-mortarboard', [
      ['learn.html', 'Courses and paths', 'learn', 'bi-mortarboard'],
      ['explainers.html', 'Illustrated explainers', 'explainers', 'bi-easel']]],
    ['reference.html', 'Reference', 'reference', 'bi-book'],
    ['#', 'Tools', 'tools', 'bi-tools', [
      ['tools.html', 'Engineering calculators', 'calculators', 'bi-calculator'],
      ['bom-calculator.html', 'BOM calculator', 'bom', 'bi-receipt'],
      ['practice.html', 'Web playground', 'practice', 'bi-code-square'],
      ['tools.html#lab', 'Lab records', 'lab', 'bi-clipboard-data'],
      ['tools.html#serial', 'Serial monitor', 'serial', 'bi-usb-symbol'],
      ['author.html', 'Author workspace', 'author', 'bi-pencil-square']]],
    ['dashboard.html', 'My Learning', 'dashboard', 'bi-person-workspace'],
    ['about.html', 'About', 'about', 'bi-info-circle']
  ];

  /* ---------- The top navigation strip ----------
     The strip of menus stays on one line at full size and scrolls, the way W3Schools scrolls its
     topic bar, because shrinking the type to fit stops working somewhere around twenty menus.
     Its height is therefore a measurement rather than the 64 px default of --ar-header-h: the
     sticky sidebar, the outline rail and the scroll-margin on every heading all read that
     variable, so measuring it keeps them correct at any width and any text-size setting. */
  /* The menu strip is one line that scrolls, so the two end buttons have to know whether there is
     anything to scroll to. Reading scrollWidth, clientWidth and scrollLeft forces layout, so the
     work is throttled to one call per animation frame and the three elements are looked up once. */
  var navEls = null;
  var navPending = false;

  function navParts() {
    if (navEls && navEls.ul && navEls.ul.isConnected) return navEls;
    var ul = document.querySelector('.ar-navbar .navbar-nav');
    var prev = document.getElementById('ar-nav-prev');
    var next = document.getElementById('ar-nav-next');
    navEls = (ul && prev && next) ? { ul: ul, prev: prev, next: next } : null;
    return navEls;
  }

  function navArrowsNow() {
    var e = navParts();
    if (!e) return;
    var max = e.ul.scrollWidth - e.ul.clientWidth;
    var over = max > 2;
    e.prev.classList.toggle('on', over);
    e.next.classList.toggle('on', over);
    if (!over) return;
    e.prev.disabled = e.ul.scrollLeft <= 1;
    e.next.disabled = e.ul.scrollLeft >= max - 1;
  }

  AR.navArrows = function () {
    if (navPending) return;
    navPending = true;
    var run = function () { navPending = false; navArrowsNow(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else setTimeout(run, 16);
  };

  /* Bound directly to the strip, because scroll events do not bubble and a handler delegated from
     the document would never fire. Called once, when the bar is built. */
  AR.bindNavScroll = function () {
    var e = navParts();
    if (!e || e.ul.__arBound) return;
    e.ul.__arBound = true;
    e.ul.addEventListener('scroll', function () {
      AR.navArrows();
      var open = document.querySelector('.ar-navbar .nav-item.dropdown .dropdown-toggle.show');
      if (open && window.bootstrap) window.bootstrap.Dropdown.getOrCreateInstance(open).hide();
    }, { passive: true });
  };

  /* A dropdown inside a strip with overflow-x would be clipped by the strip. Bootstrap is told not
     to position these with Popper (data-bs-display="static"), and the open menu is lifted out to
     the body and placed under its own toggle in document coordinates, then put back on close. */
  AR.detachMenu = function (li) {
    var menu = li.querySelector(':scope > .dropdown-menu');
    if (!menu || menu.classList.contains('ar-detached')) return;
    var tog = li.querySelector(':scope > .dropdown-toggle');
    var r = tog.getBoundingClientRect();
    menu.__home = li;
    menu.classList.add('ar-detached');
    document.body.appendChild(menu);
    var left = r.left + window.pageXOffset;
    var w = menu.offsetWidth || 220;
    if (left + w > document.documentElement.clientWidth - 8) {
      left = Math.max(8, document.documentElement.clientWidth - w - 8);
    }
    menu.style.left = left + 'px';
    menu.style.top = (r.bottom + window.pageYOffset + 4) + 'px';
  };
  AR.reattachMenu = function (li) {
    var menu = document.querySelector('.dropdown-menu.ar-detached');
    if (!menu) return;
    menu.classList.remove('ar-detached');
    menu.style.left = menu.style.top = '';
    (menu.__home || li).appendChild(menu);
    menu.__home = null;
  };

  AR.measureHeader = function () {
    var nav = document.querySelector('.ar-navbar');
    if (!nav) return;
    var h = Math.round(nav.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--ar-header-h', h + 'px');
  };

  AR.renderChrome = function () {
    var current = $('body').data('page');
    var links = NAV.map(function (n) {
      if (n[4]) {
        var sub = n[4], on = sub.some(function (x) { return typeof x !== 'string' && x[2] === current; });
        return '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle' + (on ? ' active' : '') + '" href="#" role="button" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false"><i class="bi ' + n[3] + ' d-xl-none me-2"></i>' + n[1] + '</a><ul class="dropdown-menu">' +
          sub.map(function (x) { if (typeof x === 'string') return '<li><h6 class="dropdown-header">' + x + '</h6></li>'; return '<li><a class="dropdown-item' + (x[2] === current ? ' active' : '') + '" href="' + x[0] + '"><i class="bi ' + x[3] + ' me-2"></i>' + x[1] + '</a></li>'; }).join('') + '</ul></li>';
      }
      var active = n[2] === current;
      return '<li class="nav-item"><a class="nav-link' + (active ? ' active' : '') + '"' + (active ? ' aria-current="page"' : '') +
        ' href="' + n[0] + '"><i class="bi ' + n[3] + ' d-xl-none me-2"></i>' + n[1] + '</a></li>';
    }).join('');

    $('#site-header').html(
      '<a class="visually-hidden-focusable position-absolute m-2 p-2 bg-white rounded" href="#content">Skip to content</a>' +
      '<nav class="navbar navbar-expand-xl ar-navbar sticky-top" aria-label="Main">' +
      '<div class="container-fluid px-3 px-lg-4">' +
      '<a class="navbar-brand" href="index.html"><span class="brand-mark"><i class="bi bi-flower3"></i></span>AgroRobot <span class="light">Academy</span></a>' +
      '<button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#ar-nav" aria-controls="ar-nav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>' +
      '<div class="collapse navbar-collapse bg-white bg-xl-transparent rounded-3 py-2 py-xl-0" id="ar-nav">' +
      '<div class="ar-navwrap ms-xl-3 me-auto">' +
      '<button class="ar-navscroll" type="button" id="ar-nav-prev" aria-label="Scroll the menu left">\u2039</button>' +
      '<ul class="navbar-nav gap-xl-1">' + links + '</ul>' +
      '<button class="ar-navscroll" type="button" id="ar-nav-next" aria-label="Scroll the menu right">\u203a</button>' +
      '</div>' +
      '<form class="ar-search mt-2 mt-xl-0" action="search.html" method="get" role="search">' +
      '<i class="bi bi-search"></i><label for="site-q" class="visually-hidden">Search the site</label>' +
      '<input class="form-control form-control-sm" type="search" id="site-q" name="q" placeholder="Search the site…" autocomplete="off"><kbd>/</kbd>' +
      '</form>' +
      '<div class="d-flex gap-1 ms-xl-2 mt-2 mt-xl-0" role="group" aria-label="Display settings">' +
      '<button class="btn btn-sm btn-light" type="button" id="ar-text" title="Text size" aria-label="Change text size"><i class="bi bi-fonts"></i></button>' +
      '<button class="btn btn-sm btn-light" type="button" id="ar-theme" title="Light or dark theme" aria-label="Switch light or dark theme"><i class="bi bi-moon-stars"></i></button></div>' +
      '</div></div></nav>');
    AR.applyDisplay();
    AR.measureHeader();
    AR.bindNavScroll();
    AR.navArrows();

    $('#site-footer').addClass('ar-footer').html(
      '<div class="container d-flex flex-column flex-md-row gap-2 justify-content-between align-items-md-center">' +
      '<div><span class="fw-semibold text-body">AgroRobot Academy</span> · offline-first agricultural robotics learning</div>' +
      '<div class="small">Concept designs are not built or tested. Prices are dated quotes or marked estimates. ' +
      '<a href="credits.html">Photo credits</a></div></div>');
  };

  /* ---------- Global behaviours ---------- */
  $(function () {
    AR.renderChrome();

    // The strip re-measures when the window changes width or the text size changes.
    var reflow = null;
    function reflowNav() { AR.measureHeader(); AR.navArrows(); }
    $(window).on('resize', function () {
      clearTimeout(reflow);
      reflow = setTimeout(reflowNav, 80);
    });
    $(document).on('shown.bs.collapse hidden.bs.collapse', '#ar-nav', reflowNav);

    // The two end buttons scroll the strip by most of its visible width.
    $(document).on('click', '#ar-nav-prev, #ar-nav-next', function () {
      var ul = document.querySelector('.ar-navbar .navbar-nav');
      if (!ul) return;
      var step = Math.max(160, Math.round(ul.clientWidth * 0.8));
      ul.scrollLeft += (this.id === 'ar-nav-prev' ? -step : step);
    });
    // Lift an opening menu out of the scrolling strip, and put it back when it closes.
    $(document).on('show.bs.dropdown', '.ar-navbar .nav-item.dropdown', function () {
      if (window.innerWidth >= 1200) AR.detachMenu(this);
    });
    $(document).on('hidden.bs.dropdown', '.ar-navbar .nav-item.dropdown', function () {
      AR.reattachMenu(this);
    });

    // "/" focuses search (unless typing in a field)
    $(document).on('keydown', function (e) {
      if (e.key === '/' && !$(e.target).is('input, textarea, select, [contenteditable]')) {
        e.preventDefault();
        $('#site-q').trigger('focus');
      }
    });

    // Bookmark buttons anywhere on the page
    $(document).on('click', '[data-bookmark]', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var slug = $(this).data('bookmark');
      var on = AR.bookmarks.toggle(String(slug));
      var size = $(this).hasClass('btn-md') ? 'btn-md' : 'btn-sm';
      $('[data-bookmark="' + slug + '"]').each(function () {
        $(this).replaceWith(AR.bookmarkBtnHtml(String(slug), $(this).hasClass('btn-md') ? 'btn-md' : size));
      });
      AR.toast(on ? 'Saved to My Learning' : 'Bookmark removed');
    });

    // Download buttons inside code boxes: saves the listing under its file name
    $(document).on('click', '[data-download]', function () {
      var name = $(this).attr('data-download'), text = $(this).closest('.code-box').find('pre').text();
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })); a.download = name;
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    });
    // Copy buttons inside code boxes
    $(document).on('click', '[data-copy]', function () {
      var $btn = $(this);
      AR.copyText($btn.closest('.code-box').find('pre').text()).then(function (ok) {
        AR.toast(ok ? 'Code copied' : 'Copy failed: select the code manually');
      });
    });
  });
})(jQuery);
