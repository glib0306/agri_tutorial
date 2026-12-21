/* AgroRobot Academy — BOM and cost maths (SRS FR-004, FR-005).
   Money is computed in INTEGER CENTS, never floating-point currency (SRS §8.2).
   Quantities are integer thousandths (3 decimal places), percentages are integer basis points. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});

  /** Parse a non-negative decimal string with at most `places` decimals into a scaled integer.
      Returns null when the input is not a valid number. */
  function parseScaled(text, places) {
    var s = String(text == null ? '' : text).trim().replace(/,/g, '');
    var m = /^(\d+)(?:\.(\d*))?$/.exec(s);
    if (!m) return null;
    var frac = m[2] || '';
    if (frac.length > places) return null;
    while (frac.length < places) frac += '0';
    var value = parseInt(m[1], 10) * Math.pow(10, places) + (frac ? parseInt(frac, 10) : 0);
    return Number.isSafeInteger(value) ? value : null;
  }

  var bom = {};

  /** "12.5" -> 1250 cents. Up to 2 decimal places. */
  bom.toCents = function (text) { return parseScaled(text, 2); };

  /** "1.5" -> 1500 thousandths. Up to 3 decimal places. Must be > 0. */
  bom.toMilli = function (text) {
    var v = parseScaled(text, 3);
    return v === null || v === 0 ? null : v;
  };

  /** "7.25" (%) -> 725 basis points. Up to 2 decimal places, 0–100 %. */
  bom.toBasisPoints = function (text) {
    var v = parseScaled(text === '' ? '0' : text, 2);
    return v === null || v > 10000 ? null : v;
  };

  /** Round-half-up integer division for non-negative integers. */
  function divRound(numerator, denominator) {
    return Math.floor((numerator * 2 + denominator) / (denominator * 2));
  }

  /** Line total in cents for unit price (cents) × quantity (thousandths). */
  bom.lineCents = function (unitCents, qtyMilli) { return divRound(unitCents * qtyMilli, 1000); };

  /** Percentage (basis points) of an amount in cents. */
  bom.percentOf = function (cents, basisPoints) { return divRound(cents * basisPoints, 10000); };

  bom.bandFor = function (cents) {
    return cents < 15000 ? 'A' : cents < 30000 ? 'B' : cents <= 50000 ? 'C' : 'D';
  };

  /**
   * Calculate BOM totals.
   * input = { currency, items: [{ description, qty, unitPrice, currency, optional }],
   *           shippingPct, taxPct, contingencyPct, budget, includeOptional }
   * Assumptions (shown in the UI): shipping is a % of parts; tax is a % of parts + shipping;
   * contingency is a % of parts + shipping + tax. Items in another currency are excluded and reported.
   */
  bom.calculate = function (input) {
    var errors = [];
    var excluded = [];
    var required = 0;
    var optional = 0;
    var lines = (input.items || []).map(function (item, index) {
      var qty = bom.toMilli(item.qty);
      var price = bom.toCents(item.unitPrice);
      var line = { index: index, qtyMilli: qty, unitCents: price, totalCents: null, error: null };
      if (!String(item.description || '').trim()) line.error = 'Description is required';
      else if (qty === null) line.error = 'Quantity must be a number greater than 0 (max 3 decimals)';
      else if (price === null) line.error = 'Unit price must be a number ≥ 0 (max 2 decimals)';
      else if ((item.currency || input.currency) !== input.currency) {
        line.error = 'Currency ' + item.currency + ' differs from project currency ' + input.currency;
        excluded.push(index);
      }
      if (line.error) { errors.push({ index: index, message: line.error }); return line; }
      line.totalCents = bom.lineCents(price, qty);
      if (item.optional) optional += line.totalCents; else required += line.totalCents;
      return line;
    });

    var shipBp = bom.toBasisPoints(input.shippingPct);
    var taxBp = bom.toBasisPoints(input.taxPct);
    var contBp = bom.toBasisPoints(input.contingencyPct);
    if (shipBp === null) errors.push({ field: 'shippingPct', message: 'Shipping must be 0–100 %' });
    if (taxBp === null) errors.push({ field: 'taxPct', message: 'Tax must be 0–100 %' });
    if (contBp === null) errors.push({ field: 'contingencyPct', message: 'Contingency must be 0–100 %' });

    var budgetCents = input.budget === '' || input.budget == null ? null : bom.toCents(input.budget);
    if (input.budget !== '' && input.budget != null && budgetCents === null) {
      errors.push({ field: 'budget', message: 'Budget must be a number ≥ 0' });
    }

    var parts = required + (input.includeOptional ? optional : 0);
    var shipping = bom.percentOf(parts, shipBp || 0);
    var tax = bom.percentOf(parts + shipping, taxBp || 0);
    var contingency = bom.percentOf(parts + shipping + tax, contBp || 0);
    var total = parts + shipping + tax + contingency;

    return {
      lines: lines,
      requiredCents: required,
      optionalCents: optional,
      partsCents: parts,
      shippingCents: shipping,
      taxCents: tax,
      contingencyCents: contingency,
      totalCents: total,
      budgetCents: budgetCents,
      overBudget: budgetCents !== null && total > budgetCents,
      band: bom.bandFor(total),
      errors: errors,
      excluded: excluded
    };
  };

  /** Format cents for display (display only; never fed back into maths). */
  bom.format = function (cents, currency) {
    var negative = cents < 0;
    var abs = Math.abs(cents);
    var whole = Math.floor(abs / 100).toLocaleString('en-US');
    var frac = String(abs % 100);
    if (frac.length < 2) frac = '0' + frac;
    var symbol = currency === 'USD' ? '$' : (currency || '') + ' ';
    return (negative ? '-' : '') + symbol + whole + '.' + frac;
  };

  /** CSV export with formula-injection protection for spreadsheet apps. */
  bom.toCsv = function (items) {
    function cell(v) {
      var s = String(v == null ? '' : v);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    }
    var header = ['Description', 'Part number', 'Quantity', 'Unit', 'Unit price', 'Currency', 'Price date', 'Source', 'Source URL', 'Alternative', 'Optional'];
    var rows = items.map(function (i) {
      return [i.description, i.partNumber, i.qty, i.unit, i.unitPrice, i.currency, i.priceDate || 'estimate', i.source, i.url, i.alternative, i.optional ? 'yes' : 'no'];
    });
    return [header].concat(rows).map(function (r) { return r.map(cell).join(','); }).join('\r\n');
  };

  AR.bom = bom;
})();
