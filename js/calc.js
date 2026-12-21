/* AgroRobot Academy — engineering calculators (pure, versioned, unit-labelled).
   Each calculator declares typed inputs with units and allowed ranges, a compute() that returns
   results AND the working, and reference cases checked by the test suite (results must match
   within tolerance). Educational estimates: not a substitute for a reviewed design calculation. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});

  /* input: [name, label, unit, min, max, default, opts]; opts.gt = strictly greater than min */
  function I(name, label, unit, min, max, def, opts) { return Object.assign({ name: name, label: label, unit: unit, min: min, max: max, def: def }, opts || {}); }
  var E24 = [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1];
  function e24Up(r) { var d = Math.pow(10, Math.floor(Math.log10(r))); for (var i = 0; i < E24.length; i++) if (E24[i] * d >= r * (1 - 1e-9)) return +(E24[i] * d).toPrecision(3); return +(10 * d).toPrecision(3); }
  function r(x, n) { return AR.design ? AR.design.sig(x, n || 4) : String(+x.toPrecision(n || 4)); }

  var C = [
    { id: 'ohm', title: 'Ohm’s law and power', version: '1.0.0', group: 'Electrical',
      inputs: [I('V', 'Voltage', 'V', 0, 1000, 12), I('R', 'Resistance', 'Ω', 0, 1e9, 220, { gt: true })],
      compute: function (v) { var i = v.V / v.R, p = v.V * i; return { out: [['Current I', i, 'A'], ['Power P', p, 'W']], work: ['I = V / R = ' + v.V + ' V / ' + v.R + ' Ω = ' + r(i) + ' A', 'P = V · I = ' + r(p) + ' W'] }; },
      cases: [{ in: { V: 12, R: 220 }, expect: { 'Current I': 0.054545, 'Power P': 0.654545 }, tol: 1e-5 }] },
    { id: 'divider', title: 'Voltage divider', version: '1.0.0', group: 'Electrical',
      inputs: [I('Vin', 'Input voltage', 'V', 0, 1000, 14.6), I('R1', 'R1 (top)', 'Ω', 0, 1e9, 30000, { gt: true }), I('R2', 'R2 (bottom)', 'Ω', 0, 1e9, 10000, { gt: true })],
      compute: function (v) { var o = v.Vin * v.R2 / (v.R1 + v.R2), i = v.Vin / (v.R1 + v.R2); return { out: [['Output Vout', o, 'V'], ['Divider current', i * 1000, 'mA'], ['Ratio Vin/Vout', (v.R1 + v.R2) / v.R2, '–']], work: ['Vout = Vin · R2 / (R1 + R2) = ' + r(o) + ' V', 'Assumes the load on Vout draws much less than ' + r(i * 1000) + ' mA (e.g. an ADC input).'] }; },
      cases: [{ in: { Vin: 14.6, R1: 30000, R2: 10000 }, expect: { 'Output Vout': 3.65, 'Ratio Vin/Vout': 4 }, tol: 1e-9 }] },
    { id: 'led', title: 'LED series resistor', version: '1.0.0', group: 'Electrical',
      inputs: [I('Vs', 'Supply voltage', 'V', 0, 60, 5, { gt: true }), I('Vf', 'LED forward voltage', 'V', 0, 10, 2.0, { gt: true }), I('If', 'LED current', 'mA', 0, 1000, 10, { gt: true })],
      check: function (v) { return v.Vf >= v.Vs ? 'Forward voltage must be below the supply voltage.' : null; },
      compute: function (v) { var R = (v.Vs - v.Vf) / (v.If / 1000), Rs = e24Up(R), I2 = (v.Vs - v.Vf) / Rs, P = I2 * I2 * Rs; return { out: [['Exact resistance', R, 'Ω'], ['Next E24 value up', Rs, 'Ω'], ['Current with E24', I2 * 1000, 'mA'], ['Resistor power', P * 1000, 'mW']], work: ['R = (Vs − Vf) / I = (' + v.Vs + ' − ' + v.Vf + ') / ' + v.If / 1000 + ' A = ' + r(R) + ' Ω', 'Round UP to a standard value so the current stays below the target.'] }; },
      cases: [{ in: { Vs: 5, Vf: 2, If: 10 }, expect: { 'Exact resistance': 300, 'Next E24 value up': 300 }, tol: 1e-9 }, { in: { Vs: 12, Vf: 3.2, If: 20 }, expect: { 'Exact resistance': 440, 'Next E24 value up': 470 }, tol: 1e-9 }] },
    { id: 'power', title: 'Electrical power and energy', version: '1.0.0', group: 'Electrical',
      inputs: [I('V', 'Voltage', 'V', 0, 1000, 12), I('A', 'Current', 'A', 0, 1000, 2.5), I('h', 'Running time', 'h', 0, 8760, 3)],
      compute: function (v) { var p = v.V * v.A, e = p * v.h; return { out: [['Power', p, 'W'], ['Energy', e, 'Wh'], ['Energy', e * 3.6, 'kJ']], work: ['P = V · I = ' + r(p) + ' W', 'E = P · t = ' + r(e) + ' Wh'] }; },
      cases: [{ in: { V: 12, A: 2.5, h: 3 }, expect: { 'Power': 30, 'Energy': 90 }, tol: 1e-9 }] },
    { id: 'battery', title: 'Battery runtime', version: '1.0.0', group: 'Electrical',
      inputs: [I('Ah', 'Capacity', 'Ah', 0, 10000, 6, { gt: true }), I('V', 'Nominal voltage', 'V', 0, 1000, 12.8, { gt: true }), I('W', 'Average load', 'W', 0, 1e6, 20, { gt: true }),
        I('use', 'Usable capacity', '%', 0, 100, 80, { gt: true }), I('eff', 'Converter efficiency', '%', 0, 100, 90, { gt: true })],
      compute: function (v) { var wh = v.Ah * v.V, t = wh * v.use / 100 * v.eff / 100 / v.W; return { out: [['Stored energy', wh, 'Wh'], ['Runtime', t, 'h'], ['Runtime', t * 60, 'min']], work: ['E = Ah · V = ' + r(wh) + ' Wh', 't = E · usable · η / P = ' + r(wh) + ' × ' + v.use / 100 + ' × ' + v.eff / 100 + ' / ' + v.W + ' W = ' + r(t) + ' h', 'Real runtime falls in the cold and as the battery ages.'] }; },
      cases: [{ in: { Ah: 6, V: 12.8, W: 20, use: 80, eff: 90 }, expect: { 'Stored energy': 76.8, 'Runtime': 2.7648 }, tol: 1e-9 }] },
    { id: 'adc', title: 'ADC counts ↔ voltage', version: '1.0.0', group: 'Electrical',
      inputs: [I('bits', 'Resolution', 'bits', 1, 24, 10, { integer: true }), I('vref', 'Reference voltage', 'V', 0, 10, 5, { gt: true }), I('n', 'Reading', 'counts', 0, 16777215, 512, { integer: true })],
      check: function (v) { return v.n > Math.pow(2, v.bits) - 1 ? 'Reading must be at most 2^bits − 1 = ' + (Math.pow(2, v.bits) - 1) + '.' : null; },
      compute: function (v) { var max = Math.pow(2, v.bits) - 1, volt = v.n * v.vref / max; return { out: [['Voltage', volt, 'V'], ['Step size (1 LSB)', v.vref / max * 1000, 'mV'], ['Full scale', max, 'counts']], work: ['V = n · Vref / (2^bits − 1) = ' + v.n + ' × ' + v.vref + ' / ' + max + ' = ' + r(volt) + ' V', 'Arduino’s analogRead() uses this 1023 convention; some datasheets divide by 2^bits instead (difference < 1 LSB).'] }; },
      cases: [{ in: { bits: 10, vref: 5, n: 1023 }, expect: { 'Voltage': 5 }, tol: 1e-12 }, { in: { bits: 10, vref: 5, n: 746 }, expect: { 'Voltage': 3.646139 }, tol: 1e-6 }] },
    { id: 'cal-offset', title: 'Sensor calibration: offset and scale', version: '1.0.0', group: 'Calibration',
      inputs: [I('raw', 'Raw reading', 'counts', -1e9, 1e9, 8421376), I('offset', 'Offset (raw at zero)', 'counts', -1e9, 1e9, 8388608), I('scale', 'Scale', 'units per count', -1e6, 1e6, 0.0005, { nonzero: true })],
      compute: function (v) { var y = (v.raw - v.offset) * v.scale; return { out: [['Calibrated value', y, 'units']], work: ['y = (raw − offset) × scale = (' + v.raw + ' − ' + v.offset + ') × ' + v.scale + ' = ' + r(y)] }; },
      cases: [{ in: { raw: 8421376, offset: 8388608, scale: 0.0005 }, expect: { 'Calibrated value': 16.384 }, tol: 1e-9 }] },
    { id: 'cal-2pt', title: 'Sensor calibration: two-point', version: '1.0.0', group: 'Calibration',
      inputs: [I('r1', 'Raw at point 1', 'counts', -1e9, 1e9, 410), I('y1', 'Reference at point 1', 'units', -1e9, 1e9, 4.01), I('r2', 'Raw at point 2', 'counts', -1e9, 1e9, 512),
        I('y2', 'Reference at point 2', 'units', -1e9, 1e9, 6.86), I('raw', 'Reading to convert', 'counts', -1e9, 1e9, 470)],
      check: function (v) { return v.r1 === v.r2 ? 'The two raw readings must differ.' : null; },
      compute: function (v) { var m = (v.y2 - v.y1) / (v.r2 - v.r1), b = v.y1 - m * v.r1, y = m * v.raw + b; return { out: [['Slope m', m, 'units/count'], ['Intercept b', b, 'units'], ['Converted reading', y, 'units']], work: ['m = (y2 − y1) / (r2 − r1) = ' + r(m), 'b = y1 − m · r1 = ' + r(b), 'y = m · raw + b = ' + r(y), 'Only valid between the two calibration points; check with a third reference.'] }; },
      cases: [{ in: { r1: 410, y1: 4.01, r2: 512, y2: 6.86, raw: 470 }, expect: { 'Slope m': 0.027941176, 'Converted reading': 5.686470588 }, tol: 1e-8 }] },
    { id: 'energy', title: 'Daily energy demand', version: '1.0.0', group: 'Bioenergy',
      inputs: [I('P', 'Average power', 'kW', 0, 1e6, 8), I('h', 'Duration', 'h', 0, 8760, 24)],
      compute: function (v) { var e = v.P * v.h; return { out: [['Energy E', e, 'kWh'], ['Energy E', e * 3.6, 'MJ']], work: ['E = P × t = ' + v.P + ' kW × ' + v.h + ' h = ' + r(e) + ' kWh', '1 kWh = 3.6 MJ → ' + r(e * 3.6) + ' MJ'] }; },
      cases: [{ in: { P: 8, h: 24 }, expect: { 'Energy E': 192 }, tol: 1e-12 }] },
    { id: 'biogas', title: 'Biogas volume for an electricity demand', version: '1.0.0', group: 'Bioenergy',
      inputs: [I('E', 'Electrical energy per day', 'kWh/day', 0, 1e7, 192, { gt: true }), I('ch4', 'Methane fraction in biogas', '%', 0, 100, 60, { gt: true }),
        I('lhv', 'Methane lower heating value', 'MJ/m³', 0, 100, 35.8, { gt: true }), I('eta', 'Generator electrical efficiency', '%', 0, 100, 35, { gt: true })],
      compute: function (v) {
        var hvM = v.lhv / 3.6, hvB = hvM * v.ch4 / 100, fuel = v.E / (v.eta / 100), V = fuel / hvB;
        return { out: [['Biogas heating value', hvB, 'kWh/m³'], ['Fuel energy needed', fuel, 'kWh/day'], ['Biogas volume', V, 'm³/day'], ['Biogas flow', V / 24, 'm³/h'], ['Methane volume', V * v.ch4 / 100, 'm³/day']],
          work: ['Methane: ' + v.lhv + ' MJ/m³ ÷ 3.6 = ' + r(hvM) + ' kWh/m³', 'Biogas: ' + r(hvM) + ' × ' + v.ch4 / 100 + ' = ' + r(hvB) + ' kWh/m³', 'Fuel: ' + v.E + ' kWh ÷ ' + v.eta / 100 + ' = ' + r(fuel) + ' kWh/day', 'V = ' + r(fuel) + ' ÷ ' + r(hvB) + ' = ' + r(V) + ' m³/day (0 °C, 101.325 kPa, LHV basis)'] };
      },
      cases: [{ in: { E: 192, ch4: 60, lhv: 35.8, eta: 35 }, expect: { 'Biogas volume': 91.94, 'Biogas heating value': 5.96667 }, tol: 0.005 }] },

    /* ---------- BioEnergy Academy (BEA SRS 4.6 and 7). Every output is calculated from the
       inputs you type, with the stated equation. None of it is a measurement or a prediction
       of what a real cell will do. ---------- */
    { id: 'be-mfc', title: 'Microbial fuel cell: power from voltage and load', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('V', 'Measured cell voltage across the load', 'V', 0, 10, 0.5), I('R', 'External load resistance', 'Ω', 0, 1e7, 1000, { gt: true }), I('A', 'Anode area (projected)', 'cm²', 0, 1e6, 100, { gt: true })],
      assumptions: ['The current is calculated from the measured voltage and the known load resistor: I = V / R. Measure V with a high-input-resistance meter, or the meter itself becomes part of the load.',
        'Power density is per anode area here. Results normalised to cathode area, membrane area or reactor volume are different numbers: always state the basis (Logan et al., 2006).'],
      compute: function (v) {
        var i = v.V / v.R, p = v.V * i, a = v.A / 1e4, pd = p / a;
        return { out: [['Current I', i * 1e6, 'µA'], ['Power P', p * 1e6, 'µW'], ['Power P', p * 1e3, 'mW'], ['Power density (per anode area)', pd * 1e3, 'mW/m²']],
          work: ['I = V / R = ' + v.V + ' / ' + v.R + ' = ' + r(i * 1e6) + ' µA', 'P = V · I = ' + v.V + ' × ' + r(i * 1e6) + ' µA = ' + r(p * 1e6) + ' µW',
            'Anode area = ' + v.A + ' cm² = ' + r(a) + ' m²', 'Power density = P / A = ' + r(pd * 1e3) + ' mW/m² (per anode area)'] };
      },
      cases: [{ in: { V: 0.5, R: 1000, A: 100 }, expect: { 'Current I': 500, 'Power P': 250, 'Power density (per anode area)': 25 }, tol: 1e-6 }] },
    { id: 'be-power-density', title: 'Power density (per area or per volume)', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('P', 'Electrical power', 'µW', 0, 1e12, 250, { gt: true }), I('basis', 'Normalise by', '', 0, 1, 0, { choices: [[0, 'Electrode area'], [1, 'Reactor volume']] }),
        I('A', 'Electrode area (if by area)', 'cm²', 0, 1e6, 100, { gt: true }), I('Vol', 'Reactor volume (if by volume)', 'mL', 0, 1e7, 500, { gt: true })],
      assumptions: ['SRS 4.6: power density = electrical power / electrode area. A volumetric basis (W/m³) is also common for scaled-up reactors; the two are not comparable.',
        'Say which electrode the area belongs to. Anode-normalised and cathode-normalised figures for the same cell differ.'],
      compute: function (v) {
        var p = v.P / 1e6;
        if (v.basis) { var vol = v.Vol / 1e6, d = p / vol; return { out: [['Power density', d, 'W/m³'], ['Power density', d * 1000, 'mW/m³']], work: ['Volume = ' + v.Vol + ' mL = ' + r(vol) + ' m³', 'Power density = P / V = ' + r(p) + ' W / ' + r(vol) + ' m³ = ' + r(d) + ' W/m³'] }; }
        var a = v.A / 1e4, da = p / a;
        return { out: [['Power density', da * 1e3, 'mW/m²'], ['Power density', da / 1e4 * 1e6, 'µW/cm²']], work: ['Area = ' + v.A + ' cm² = ' + r(a) + ' m²', 'Power density = P / A = ' + r(p) + ' W / ' + r(a) + ' m² = ' + r(da * 1e3) + ' mW/m²'] };
      },
      cases: [{ in: { P: 250, basis: '0', A: 100, Vol: 500 }, expect: { 'Power density': 25 }, tol: 1e-6 },
        { in: { P: 250, basis: '1', A: 100, Vol: 500 }, expect: { 'Power density': 0.5 }, tol: 1e-9 }] },
    { id: 'be-coulombic', title: 'Coulombic efficiency from COD removal', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('I', 'Average current over the batch', 'mA', 0, 1e6, 2, { gt: true }), I('t', 'Batch duration', 'h', 0, 1e4, 24, { gt: true }),
        I('Vol', 'Anode liquid volume', 'mL', 0, 1e7, 250, { gt: true }), I('dCOD', 'COD removed', 'mg/L', 0, 1e6, 500, { gt: true })],
      assumptions: ['CE = M · ∫I dt / (F · b · V · ΔCOD), with M = 32 g/mol (O₂), b = 4 electrons per mole of O₂ and F = 96,485 C/mol (Logan et al., 2006).',
        'A constant average current is assumed. For a varying current, integrate the logged data instead.',
        'A result above 100 % means an error in the current, the volume or the COD measurement, not a discovery.'],
      compute: function (v) {
        var F = 96485, M = 32, b = 4, q = v.I / 1000 * v.t * 3600, vol = v.Vol / 1e6, cod = v.dCOD / 1000, qMax = F * b * (vol * cod * 1000) / M, ce = q / qMax * 100;
        return { out: [['Charge measured', q, 'C'], ['Charge available in the removed COD', qMax, 'C'], ['Coulombic efficiency', ce, '%']],
          work: ['Charge = I · t = ' + v.I + ' mA × ' + v.t + ' h = ' + r(q) + ' C', 'COD removed = ' + v.dCOD + ' mg/L × ' + v.Vol + ' mL = ' + r(vol * cod * 1000) + ' g',
            'Available charge = F · b · V · ΔCOD / M = ' + r(qMax) + ' C', 'CE = ' + r(q) + ' / ' + r(qMax) + ' = ' + r(ce) + ' %'] };
      },
      cases: [{ in: { I: 2, t: 24, Vol: 250, dCOD: 500 }, expect: { 'Charge measured': 172.8, 'Charge available in the removed COD': 1507.578125, 'Coulombic efficiency': 11.4621 }, tol: 1e-3 }] },
    { id: 'be-pmfc', title: 'Plant MFC: energy over a logging period', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('V', 'Mean measured voltage', 'V', 0, 10, 0.3), I('R', 'External load resistance', 'Ω', 0, 1e7, 1000, { gt: true }),
        I('A', 'Planted (footprint) area', 'cm²', 0, 1e7, 500, { gt: true }), I('d', 'Logging period', 'days', 0, 3650, 30, { gt: true })],
      assumptions: ['The mean voltage is used as if it were constant. Plant MFC output changes with light, temperature and water level, so integrate the logged data for a real figure.',
        'Normalised per planted footprint area, which is the basis used for land-area comparisons.'],
      compute: function (v) {
        var i = v.V / v.R, p = v.V * i, a = v.A / 1e4, e = p * v.d * 24, pd = p / a;
        return { out: [['Mean power', p * 1e6, 'µW'], ['Power per footprint area', pd * 1e3, 'mW/m²'], ['Energy over the period', e * 1000, 'mWh'], ['Energy per m² per day', e / a / v.d * 1000, 'mWh/(m²·day)']],
          work: ['I = V / R = ' + r(i * 1e6) + ' µA', 'P = V · I = ' + r(p * 1e6) + ' µW', 'Area = ' + v.A + ' cm² = ' + r(a) + ' m²',
            'E = P · t = ' + r(p * 1e6) + ' µW × ' + (v.d * 24) + ' h = ' + r(e * 1000) + ' mWh'] };
      },
      cases: [{ in: { V: 0.3, R: 1000, A: 500, d: 30 }, expect: { 'Mean power': 90, 'Power per footprint area': 1.8, 'Energy over the period': 64.8 }, tol: 1e-6 }] },
    { id: 'be-algae', title: 'Bio-photovoltaic: light response and efficiency', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('Vl', 'Measured voltage in light', 'V', 0, 10, 0.15), I('Vd', 'Measured voltage in dark', 'V', 0, 10, 0.05),
        I('R', 'External load resistance', 'Ω', 0, 1e8, 100000, { gt: true }), I('A', 'Illuminated electrode area', 'cm²', 0, 1e6, 10, { gt: true }),
        I('E', 'Light irradiance at the cell face', 'W/m²', 0, 5000, 100, { gt: true })],
      assumptions: ['Light-minus-dark power is the part that the illumination caused. Both readings must come from the same cell and load.',
        'Light-to-electricity efficiency = electrical power out / light power on the electrode. Reported BPV efficiencies are far below those of photovoltaic panels (McCormick et al., 2015).',
        'If your light meter reads µmol photons m⁻² s⁻¹, convert it before using this calculator and state the conversion you used.'],
      compute: function (v) {
        var pl = v.Vl * v.Vl / v.R, pd = v.Vd * v.Vd / v.R, dp = pl - pd, a = v.A / 1e4, inP = v.E * a, eff = dp / inP * 100;
        return { out: [['Power in light', pl * 1e6, 'µW'], ['Power in dark', pd * 1e6, 'µW'], ['Light-driven power', dp * 1e6, 'µW'], ['Power density (light-driven)', dp / a * 1e3, 'mW/m²'], ['Light-to-electricity efficiency', eff, '%']],
          work: ['P = V² / R: light ' + r(pl * 1e6) + ' µW, dark ' + r(pd * 1e6) + ' µW', 'Light-driven power = ' + r(dp * 1e6) + ' µW',
            'Light power on the electrode = E · A = ' + v.E + ' W/m² × ' + r(a) + ' m² = ' + r(inP * 1e3) + ' mW', 'Efficiency = ' + r(eff) + ' %'] };
      },
      cases: [{ in: { Vl: 0.15, Vd: 0.05, R: 100000, A: 10, E: 100 }, expect: { 'Light-driven power': 0.2, 'Power density (light-driven)': 0.2 }, tol: 1e-9 }] },
    { id: 'be-hrt', title: 'Hydraulic retention time and organic loading rate', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('Vol', 'Digester working volume', 'm³', 0, 1e6, 20, { gt: true }), I('Q', 'Daily feed flow', 'm³/day', 0, 1e6, 1, { gt: true }),
        I('ts', 'Total solids in the feed', '%', 0, 100, 10, { gt: true }), I('vs', 'Volatile solids (of total solids)', '%', 0, 100, 80, { gt: true })],
      assumptions: ['HRT = V / Q (SRS 4.6). Working volume means the liquid volume, not the vessel volume with its headspace.',
        'OLR = kg volatile solids per m³ of digester per day. Feed density is taken as 1,000 kg/m³, which is close for slurries and wrong for dry stacking materials.'],
      compute: function (v) {
        var hrt = v.Vol / v.Q, vsKg = v.Q * 1000 * v.ts / 100 * v.vs / 100, olr = vsKg / v.Vol;
        return { out: [['Hydraulic retention time', hrt, 'days'], ['Volatile solids fed', vsKg, 'kg VS/day'], ['Organic loading rate', olr, 'kg VS/(m³·day)']],
          work: ['HRT = V / Q = ' + v.Vol + ' / ' + v.Q + ' = ' + r(hrt) + ' days', 'VS = Q · 1000 · TS · VS = ' + r(vsKg) + ' kg/day', 'OLR = VS / V = ' + r(olr) + ' kg VS/(m³·day)'] };
      },
      cases: [{ in: { Vol: 20, Q: 1, ts: 10, vs: 80 }, expect: { 'Hydraulic retention time': 20, 'Volatile solids fed': 80, 'Organic loading rate': 4 }, tol: 1e-9 }] },
    { id: 'be-biogas', title: 'Methane yield to electricity (daily balance)', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('m', 'Feedstock fed per day', 'kg/day', 0, 1e7, 100, { gt: true }), I('ts', 'Total solids', '%', 0, 100, 25, { gt: true }), I('vs', 'Volatile solids (of total solids)', '%', 0, 100, 85, { gt: true }),
        I('y', 'Specific methane yield', 'm³ CH₄/kg VS', 0, 1, 0.3, { gt: true }), I('lhv', 'Methane lower heating value', 'MJ/m³', 0, 100, 35.8, { gt: true }), I('eta', 'Overall electrical efficiency', '%', 0, 100, 35, { gt: true })],
      assumptions: ['Volumes are at normal conditions (0 °C, 101.325 kPa) on a lower heating value basis. Correct your measured gas volumes before using them here.',
        'The specific methane yield must come from a BMP test on your own feedstock (project 6) or from a reviewed source for the same material.',
        'The overall electrical efficiency is engine × generator. Parasitic loads (heating, mixing, pumping) are not subtracted here.'],
      compute: function (v) {
        var vsKg = v.m * v.ts / 100 * v.vs / 100, ch4 = vsKg * v.y, mj = ch4 * v.lhv, kwh = mj / 3.6, el = kwh * v.eta / 100;
        return { out: [['Volatile solids fed', vsKg, 'kg VS/day'], ['Methane produced', ch4, 'm³/day'], ['Fuel energy', mj, 'MJ/day'], ['Fuel energy', kwh, 'kWh/day'], ['Electrical energy', el, 'kWh/day'], ['Average electrical power', el / 24, 'kW']],
          work: ['VS = ' + v.m + ' × ' + v.ts / 100 + ' × ' + v.vs / 100 + ' = ' + r(vsKg) + ' kg VS/day', 'CH₄ = VS · yield = ' + r(ch4) + ' m³/day',
            'Energy = ' + r(ch4) + ' × ' + v.lhv + ' = ' + r(mj) + ' MJ/day = ' + r(kwh) + ' kWh/day', 'Electricity = ' + r(kwh) + ' × ' + v.eta / 100 + ' = ' + r(el) + ' kWh/day'] };
      },
      cases: [{ in: { m: 100, ts: 25, vs: 85, y: 0.3, lhv: 35.8, eta: 35 }, expect: { 'Volatile solids fed': 21.25, 'Methane produced': 6.375, 'Electrical energy': 22.18854167, 'Average electrical power': 0.92452257 }, tol: 1e-4 }] },
    { id: 'be-methane', title: 'Methane energy and electrical output', version: '1.0.0', group: 'BioEnergy (BEA)',
      inputs: [I('V', 'Methane volume', 'm³', 0, 1e7, 100, { gt: true }), I('lhv', 'Methane lower heating value', 'MJ/m³', 0, 100, 35.8, { gt: true }), I('eta', 'Conversion efficiency to electricity', '%', 0, 100, 35, { gt: true })],
      assumptions: ['SRS 4.6: methane energy = methane volume × lower heating value; electrical energy = fuel energy × conversion efficiency.',
        'Volume at normal conditions (0 °C, 101.325 kPa). The higher heating value is about 39.8 MJ/m³ and is not what an engine delivers.'],
      compute: function (v) {
        var mj = v.V * v.lhv, kwh = mj / 3.6, el = kwh * v.eta / 100;
        return { out: [['Fuel energy', mj, 'MJ'], ['Fuel energy', kwh, 'kWh'], ['Electrical energy', el, 'kWh'], ['Heat left in the losses', kwh - el, 'kWh']],
          work: ['E_fuel = V · LHV = ' + v.V + ' × ' + v.lhv + ' = ' + r(mj) + ' MJ = ' + r(kwh) + ' kWh', 'E_el = ' + r(kwh) + ' × ' + v.eta / 100 + ' = ' + r(el) + ' kWh',
            'The rest leaves as heat: usable in a CHP unit if there is a heat demand.'] };
      },
      cases: [{ in: { V: 100, lhv: 35.8, eta: 35 }, expect: { 'Fuel energy': 3580, 'Electrical energy': 348.0555556 }, tol: 1e-4 }] },

    /* ---------- Biomass factory (SBFA SRS 6.1). Results shown to 3 significant figures (sig: 3). ---------- */
    { id: 'bm-moisture', title: 'Moisture conversion (wet ↔ dry basis)', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('basis', 'Value is on', '', 0, 1, 0, { choices: [[0, 'wet basis'], [1, 'dry basis']] }), I('m', 'Moisture', '%', 0, 10000, 50)],
      check: function (v) { return v.basis === 0 && v.m >= 100 ? 'Wet-basis moisture must be below 100 % (water cannot be all of the mass).' : null; },
      assumptions: ['Wet basis w = water / total wet mass; dry basis d = water / dry solids mass.'],
      compute: function (v) {
        if (v.basis === 0) { var w = v.m / 100, d = w / (1 - w); return { out: [['Dry-basis moisture', d * 100, '%'], ['Wet-basis moisture', v.m, '%'], ['Water per kg dry solids', d, 'kg/kg']], work: ['d = w / (1 − w) = ' + r(w) + ' / ' + r(1 - w) + ' = ' + r(d) + ' → ' + r(d * 100) + ' % db'] }; }
        var dd = v.m / 100, ww = dd / (1 + dd); return { out: [['Wet-basis moisture', ww * 100, '%'], ['Dry-basis moisture', v.m, '%'], ['Water per kg dry solids', dd, 'kg/kg']], work: ['w = d / (1 + d) = ' + r(dd) + ' / ' + r(1 + dd) + ' = ' + r(ww) + ' → ' + r(ww * 100) + ' % wb'] };
      },
      cases: [{ in: { basis: 0, m: 50 }, expect: { 'Dry-basis moisture': 100 }, tol: 1e-9 }, { in: { basis: 1, m: 25 }, expect: { 'Wet-basis moisture': 20 }, tol: 1e-9 }] },
    { id: 'bm-mass', title: 'Feedstock mass balance (drying to a target moisture)', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('m', 'Wet feedstock mass', 'kg', 0, 1e9, 1000, { gt: true }), I('w1', 'Initial moisture (wet basis)', '%', 0, 100, 50), I('w2', 'Target moisture (wet basis)', '%', 0, 100, 10),
        I('rej', 'Reject fraction (removed in sorting)', '%', 0, 100, 5)],
      check: function (v) { return v.w1 >= 100 || v.w2 >= 100 ? 'Wet-basis moisture must be below 100 %.' : v.w2 > v.w1 ? 'Target moisture is above the initial moisture: this balance only removes water.' : v.rej >= 100 ? 'Reject fraction must be below 100 %.' : null; },
      assumptions: ['Rejects are removed first and have the same moisture as the feed.', 'Only water leaves in drying; no dry matter is lost as dust or volatiles.', 'All moisture on wet basis.'],
      compute: function (v) {
        var rej = v.m * v.rej / 100, kept = v.m - rej, ds = kept * (1 - v.w1 / 100), prod = ds / (1 - v.w2 / 100), water = kept - prod, closure = v.m - (rej + water + prod);
        return { out: [['Rejects', rej, 'kg'], ['Dry solids in product', ds, 'kg'], ['Water removed', water, 'kg'], ['Product mass', prod, 'kg'], ['Balance closure error', closure, 'kg']],
          work: ['Rejects = ' + v.m + ' × ' + v.rej / 100 + ' = ' + r(rej) + ' kg', 'Dry solids = ' + r(kept) + ' × (1 − ' + v.w1 / 100 + ') = ' + r(ds) + ' kg', 'Product = DS / (1 − ' + v.w2 / 100 + ') = ' + r(prod) + ' kg', 'Water removed = ' + r(kept) + ' − ' + r(prod) + ' = ' + r(water) + ' kg', 'Check: rejects + water + product = ' + r(rej + water + prod) + ' kg = input'] };
      },
      cases: [{ in: { m: 1000, w1: 50, w2: 10, rej: 5 }, expect: { 'Rejects': 50, 'Dry solids in product': 475, 'Product mass': 527.7778, 'Water removed': 422.2222, 'Balance closure error': 0 }, tol: 1e-3 }] },
    { id: 'bm-capacity', title: 'Production capacity', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('rate', 'Machine rate (nameplate)', 'kg/h', 0, 1e6, 500, { gt: true }), I('h', 'Operating hours per day', 'h', 0, 24, 16), I('avail', 'Availability', '%', 0, 100, 85),
        I('yield', 'Yield (good product / input)', '%', 0, 100, 95), I('days', 'Operating days per year', 'days', 0, 366, 300)],
      assumptions: ['Availability covers breakdowns, cleaning and die changes during the operating hours.', 'Yield covers fines and rejects that are not sold.', 'The nameplate rate depends on feedstock and must be confirmed by trials.'],
      compute: function (v) { var hr = v.rate * v.avail / 100 * v.yield / 100, day = hr * v.h, yr = day * v.days; return { out: [['Average output', hr, 'kg/h'], ['Daily output', day, 'kg/day'], ['Annual output', yr / 1000, 't/year']], work: ['Average = ' + v.rate + ' × ' + v.avail / 100 + ' × ' + v.yield / 100 + ' = ' + r(hr) + ' kg/h', 'Daily = ' + r(hr) + ' × ' + v.h + ' h = ' + r(day) + ' kg', 'Annual = ' + r(day) + ' × ' + v.days + ' = ' + r(yr / 1000) + ' t'] }; },
      cases: [{ in: { rate: 500, h: 16, avail: 85, yield: 95, days: 300 }, expect: { 'Daily output': 6460, 'Annual output': 1938 }, tol: 1e-6 }] },
    { id: 'bm-blend', title: 'Pellet blend moisture', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('m1', 'Feedstock A mass', 'kg', 0, 1e9, 600), I('w1', 'Feedstock A moisture (wb)', '%', 0, 100, 12), I('m2', 'Feedstock B mass', 'kg', 0, 1e9, 400), I('w2', 'Feedstock B moisture (wb)', '%', 0, 100, 8),
        I('ma', 'Additive / binder mass', 'kg', 0, 1e9, 20), I('wa', 'Additive moisture (wb)', '%', 0, 100, 10)],
      check: function (v) { return v.m1 + v.m2 + v.ma <= 0 ? 'Enter at least one mass above zero.' : (v.w1 >= 100 || v.w2 >= 100 || v.wa >= 100) ? 'Wet-basis moisture must be below 100 %.' : null; },
      assumptions: ['Mass-weighted mixing; no water is added or evaporated during mixing.', 'Any steam or water added for conditioning must be entered as an extra component.'],
      compute: function (v) { var M = v.m1 + v.m2 + v.ma, W = v.m1 * v.w1 / 100 + v.m2 * v.w2 / 100 + v.ma * v.wa / 100; return { out: [['Blend mass', M, 'kg'], ['Water in blend', W, 'kg'], ['Blend moisture (wb)', W / M * 100, '%'], ['Additive share', v.ma / M * 100, '%']], work: ['Water = Σ mᵢ · wᵢ = ' + r(W) + ' kg', 'w = ' + r(W) + ' / ' + r(M) + ' = ' + r(W / M * 100) + ' %'] }; },
      cases: [{ in: { m1: 600, w1: 12, m2: 400, w2: 8, ma: 20, wa: 10 }, expect: { 'Blend mass': 1020, 'Blend moisture (wb)': 10.392157 }, tol: 1e-5 }] },
    { id: 'bm-dryer', title: 'Dryer energy estimate', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('F', 'Wet feed rate', 'kg/h', 0, 1e6, 1000, { gt: true }), I('w1', 'Inlet moisture (wb)', '%', 0, 100, 40), I('w2', 'Outlet moisture (wb)', '%', 0, 100, 12),
        I('T0', 'Feed temperature', '°C', -30, 99, 20), I('eta', 'Dryer thermal efficiency', '%', 0, 100, 60, { gt: true })],
      check: function (v) { return v.w1 >= 100 || v.w2 >= 100 ? 'Wet-basis moisture must be below 100 %.' : v.w2 >= v.w1 ? 'Outlet moisture must be below inlet moisture.' : null; },
      assumptions: ['Heat per kg water = 4.19 kJ/(kg·K) × (100 − T0) + 2257 kJ/kg (heating to 100 °C and evaporating at atmospheric pressure).', 'Heating of the dry solids, vapour superheat and air losses are inside the efficiency figure.', 'Efficiency is an assumption until measured on the actual dryer.'],
      compute: function (v) {
        var ds = v.F * (1 - v.w1 / 100), out = ds / (1 - v.w2 / 100), mw = v.F - out, q = 4.19 * (100 - v.T0) + 2257, Qth = mw * q / 3600, Q = Qth / (v.eta / 100);
        return { out: [['Water removed', mw, 'kg/h'], ['Dried product', out, 'kg/h'], ['Theoretical heat', Qth, 'kW'], ['Estimated heat duty', Q, 'kW'], ['Specific heat per kg water', q / (v.eta / 100) / 1000, 'MJ/kg']],
          work: ['Dry solids = ' + v.F + ' × (1 − ' + v.w1 / 100 + ') = ' + r(ds) + ' kg/h', 'Product = DS / (1 − ' + v.w2 / 100 + ') = ' + r(out) + ' kg/h → water = ' + r(mw) + ' kg/h', 'q = 4.19 × (100 − ' + v.T0 + ') + 2257 = ' + r(q) + ' kJ/kg', 'Q = ' + r(mw) + ' × ' + r(q) + ' / 3600 / ' + v.eta / 100 + ' = ' + r(Q) + ' kW'] };
      },
      cases: [{ in: { F: 1000, w1: 40, w2: 12, T0: 20, eta: 60 }, expect: { 'Water removed': 318.1818, 'Theoretical heat': 229.1091, 'Estimated heat duty': 381.8485 }, tol: 1e-3 }] },
    { id: 'bm-energy', title: 'Fuel energy', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('m', 'Fuel mass', 'kg', 0, 1e9, 1000), I('lhv', 'Lower heating value (as received)', 'MJ/kg', 0, 50, 17, { gt: true })],
      assumptions: ['Use the LHV of the fuel as received (at its actual moisture). Label it measured or assumed.'],
      compute: function (v) { var mj = v.m * v.lhv; return { out: [['Energy', mj, 'MJ'], ['Energy', mj / 3.6, 'kWh']], work: ['E = m × LHV = ' + v.m + ' × ' + v.lhv + ' = ' + r(mj) + ' MJ', 'kWh = MJ / 3.6 = ' + r(mj / 3.6)] }; },
      cases: [{ in: { m: 1000, lhv: 17 }, expect: { 'Energy': 17000 }, tol: 1e-9 }] },
    { id: 'bm-genfuel', title: 'Generator fuel estimate', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('Pn', 'Net electrical output', 'kW', 0, 1e5, 100), I('Pa', 'Auxiliary / parasitic load', 'kW', 0, 1e5, 15), I('h', 'Operating hours per day', 'h', 0, 24, 24),
        I('lhv', 'Fuel LHV', 'MJ/kg', 0, 50, 16, { gt: true }), I('eta', 'Fuel-to-gross-electric efficiency', '%', 0, 100, 20, { gt: true })],
      assumptions: ['Gross output = net + auxiliary load.', 'Efficiency is from fuel LHV to gross generator terminals; it must be measured on the actual gasifier and engine.'],
      compute: function (v) { var g = v.Pn + v.Pa, rate = g * 3.6 / (v.lhv * v.eta / 100); return { out: [['Gross electrical output', g, 'kW'], ['Fuel rate', rate, 'kg/h'], ['Daily fuel', rate * v.h, 'kg/day'], ['Net energy per day', v.Pn * v.h, 'kWh']], work: ['Gross = ' + v.Pn + ' + ' + v.Pa + ' = ' + g + ' kW', 'Fuel = ' + g + ' × 3.6 / (' + v.lhv + ' × ' + v.eta / 100 + ') = ' + r(rate) + ' kg/h', 'Daily = ' + r(rate) + ' × ' + v.h + ' = ' + r(rate * v.h) + ' kg', 'Actual performance must be measured.'] }; },
      cases: [{ in: { Pn: 100, Pa: 15, h: 24, lhv: 16, eta: 20 }, expect: { 'Fuel rate': 129.375, 'Daily fuel': 3105 }, tol: 1e-9 }] },
    { id: 'bm-chp', title: 'CHP energy balance', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('Q', 'Fuel energy input (LHV)', 'kW', 0, 1e6, 1000, { gt: true }), I('el', 'Electrical efficiency', '%', 0, 100, 25), I('th', 'Useful thermal efficiency', '%', 0, 100, 50)],
      check: function (v) { return v.el + v.th > 100 ? 'Electrical plus thermal efficiency cannot exceed 100 % on an LHV basis here.' : null; },
      assumptions: ['Illustrative allocation; efficiencies should be measured.', 'Losses = 1 − η_el − η_th (exhaust, radiation, unrecovered heat).'],
      compute: function (v) { var e = v.Q * v.el / 100, t = v.Q * v.th / 100, l = v.Q - e - t; return { out: [['Electricity', e, 'kW'], ['Useful heat', t, 'kW'], ['Unaccounted losses', l, 'kW'], ['Total efficiency', v.el + v.th, '%']], work: ['P_el = ' + v.Q + ' × ' + v.el / 100 + ' = ' + r(e) + ' kW', 'Q_th = ' + v.Q + ' × ' + v.th / 100 + ' = ' + r(t) + ' kW', 'Losses = ' + v.Q + ' × (1 − ' + v.el / 100 + ' − ' + v.th / 100 + ') = ' + r(l) + ' kW'] }; },
      cases: [{ in: { Q: 1000, el: 25, th: 50 }, expect: { 'Electricity': 250, 'Useful heat': 500, 'Unaccounted losses': 250 }, tol: 1e-9 }] },
    { id: 'bm-motor', title: 'Motor planning (educational)', version: '1.0.0', group: 'Biomass factory', sig: 3,
      inputs: [I('P', 'Shaft load estimate', 'kW', 0, 10000, 10, { gt: true }), I('eta', 'Drive train efficiency (gearbox, belts)', '%', 0, 100, 90, { gt: true }), I('sf', 'Service factor', '–', 1, 3, 1.25)],
      assumptions: ['Required rating = shaft load / drive efficiency × service factor, rounded up to the next IEC standard motor rating.', 'Starting torque, duty cycle, supply and ambient conditions are not checked: a qualified engineer must review the selection.'],
      compute: function (v) { var req = v.P / (v.eta / 100) * v.sf, std = IEC.filter(function (k) { return k >= req - 1e-9; })[0]; return { out: [['Required motor rating', req, 'kW'], ['Next IEC standard rating', std || NaN, 'kW']], work: ['P = ' + v.P + ' / ' + v.eta / 100 + ' × ' + v.sf + ' = ' + r(req) + ' kW', std ? 'Next standard rating: ' + std + ' kW' : 'Above the largest rating in the list (' + IEC[IEC.length - 1] + ' kW): needs a specialist selection.'] }; },
      cases: [{ in: { P: 10, eta: 90, sf: 1.25 }, expect: { 'Required motor rating': 13.8889, 'Next IEC standard rating': 15 }, tol: 1e-4 }] },
    /* ---- SAMEA SRS 4.13 machinery calculators (standard textbook formulas; reference cases checked by tests) ---- */
    { id: 'mc-torque', title: 'Torque, speed and power', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('T', 'Torque', 'N·m', 0, 1e7, 50), I('n', 'Shaft speed', 'rpm', 0, 1e6, 1500)],
      compute: function (v) { var w = 2 * Math.PI * v.n / 60, p = v.T * w; return { out: [['Angular speed ω', w, 'rad/s'], ['Power P', p, 'W'], ['Power P', p / 1000, 'kW']], work: ['ω = 2π · n / 60 = ' + r(w) + ' rad/s', 'P = T · ω = ' + v.T + ' × ' + r(w) + ' = ' + r(p) + ' W'] }; },
      cases: [{ in: { T: 50, n: 1500 }, expect: { 'Power P': 7853.98163 }, tol: 1e-4 }] },
    { id: 'mc-gear', title: 'Gear ratio: output speed and torque', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('z1', 'Driving gear teeth', 'teeth', 1, 10000, 12, { integer: true }), I('z2', 'Driven gear teeth', 'teeth', 1, 10000, 48, { integer: true }), I('n', 'Input speed', 'rpm', 0, 1e6, 3000), I('T', 'Input torque', 'N·m', 0, 1e7, 2), I('eta', 'Gear efficiency', '%', 0, 100, 95, { gt: true })],
      compute: function (v) { var i = v.z2 / v.z1, n2 = v.n / i, t2 = v.T * i * v.eta / 100; return { out: [['Ratio i', i, '–'], ['Output speed', n2, 'rpm'], ['Output torque', t2, 'N·m']], work: ['i = z2 / z1 = ' + v.z2 + ' / ' + v.z1 + ' = ' + r(i), 'n2 = n1 / i = ' + r(n2) + ' rpm', 'T2 = T1 · i · η = ' + v.T + ' × ' + r(i) + ' × ' + v.eta / 100 + ' = ' + r(t2) + ' N·m', 'Speed falls by the ratio; torque rises by the ratio, less the friction loss.'] }; },
      cases: [{ in: { z1: 12, z2: 48, n: 3000, T: 2, eta: 95 }, expect: { 'Ratio i': 4, 'Output speed': 750, 'Output torque': 7.6 }, tol: 1e-9 }] },
    { id: 'mc-velocity', title: 'Wheel speed to ground velocity', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('D', 'Wheel diameter', 'm', 0, 10, 0.3, { gt: true }), I('n', 'Wheel speed', 'rpm', 0, 1e5, 60), I('slip', 'Wheel slip', '%', 0, 99, 0)],
      compute: function (v) { var vt = Math.PI * v.D * v.n / 60, va = vt * (1 - v.slip / 100); return { out: [['Theoretical velocity', vt, 'm/s'], ['Actual velocity', va, 'm/s'], ['Actual velocity', va * 3.6, 'km/h']], work: ['v = π · D · n / 60 = ' + r(vt) + ' m/s', 'With ' + v.slip + ' % slip: v = ' + r(vt) + ' × (1 − ' + v.slip / 100 + ') = ' + r(va) + ' m/s', 'Soft soil typically gives noticeable slip: measure it on your field surface.'] }; },
      cases: [{ in: { D: 0.3, n: 60, slip: 0 }, expect: { 'Theoretical velocity': 0.942477796, 'Actual velocity': 0.942477796 }, tol: 1e-8 }] },
    { id: 'mc-efficiency', title: 'Mechanical efficiency and losses', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('Pin', 'Input power', 'W', 0, 1e9, 1000, { gt: true }), I('Pout', 'Output power', 'W', 0, 1e9, 850)],
      check: function (v) { return v.Pout > v.Pin ? 'Output power cannot exceed input power.' : null; },
      compute: function (v) { var e = v.Pout / v.Pin; return { out: [['Efficiency η', e * 100, '%'], ['Losses', v.Pin - v.Pout, 'W']], work: ['η = Pout / Pin = ' + v.Pout + ' / ' + v.Pin + ' = ' + r(e * 100) + ' %', 'Losses = Pin − Pout = ' + r(v.Pin - v.Pout) + ' W (mostly heat). In a chain of parts the efficiencies multiply.'] }; },
      cases: [{ in: { Pin: 1000, Pout: 850 }, expect: { 'Efficiency η': 85, 'Losses': 150 }, tol: 1e-9 }] },
    { id: 'mc-beam', title: 'Structural loading: beam with a central load', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('F', 'Central point load', 'N', 0, 1e8, 1000), I('L', 'Span between supports', 'm', 0, 100, 1, { gt: true }), I('b', 'Section width b', 'mm', 0, 5000, 40, { gt: true }), I('h', 'Section height h (load direction)', 'mm', 0, 5000, 60, { gt: true }), I('E', 'Elastic modulus (steel ≈ 200)', 'GPa', 0, 1000, 200, { gt: true })],
      assumptions: ['Simply supported beam, single load at mid-span, solid rectangular section, linear-elastic material, self-weight ignored.', 'Compare the stress with the material’s allowable stress (yield strength / safety factor); check buckling and joints separately.'],
      compute: function (v) { var b = v.b / 1000, h = v.h / 1000, M = v.F * v.L / 4, Z = b * h * h / 6, I2 = b * h * h * h / 12, s = M / Z, d = v.F * Math.pow(v.L, 3) / (48 * v.E * 1e9 * I2); return { out: [['Maximum bending moment', M, 'N·m'], ['Maximum bending stress', s / 1e6, 'MPa'], ['Mid-span deflection', d * 1000, 'mm']], work: ['M = F · L / 4 = ' + r(M) + ' N·m', 'Z = b · h² / 6 = ' + r(Z) + ' m³ → σ = M / Z = ' + r(s / 1e6) + ' MPa', 'I = b · h³ / 12 = ' + r(I2) + ' m⁴ → δ = F · L³ / (48 · E · I) = ' + r(d * 1000) + ' mm'] }; },
      cases: [{ in: { F: 1000, L: 1, b: 40, h: 60, E: 200 }, expect: { 'Maximum bending moment': 250, 'Maximum bending stress': 10.4166667, 'Mid-span deflection': 0.144675926 }, tol: 1e-6 }] },
    { id: 'mc-shaft', title: 'Shaft sizing for torque (solid shaft)', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('T', 'Torque', 'N·m', 0, 1e7, 100, { gt: true }), I('tau', 'Allowable shear stress', 'MPa', 0, 2000, 40, { gt: true })],
      assumptions: ['Pure torsion of a solid round shaft: τ = 16 T / (π d³). Bending, keyways, fatigue and shock loads are not included, so a real design needs a larger diameter.', 'The allowable shear stress already contains your safety factor.'],
      compute: function (v) { var d = Math.cbrt(16 * v.T / (Math.PI * v.tau * 1e6)); return { out: [['Minimum diameter', d * 1000, 'mm']], work: ['d = ∛(16 · T / (π · τ)) = ∛(16 × ' + v.T + ' / (π × ' + v.tau + ' × 10⁶)) = ' + r(d * 1000) + ' mm', 'Round up to a standard size, then check bending and fatigue.'] }; },
      cases: [{ in: { T: 100, tau: 40 }, expect: { 'Minimum diameter': 23.3508865 }, tol: 1e-6 }] },
    { id: 'mc-bearing', title: 'Bearing rating life (L10)', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('C', 'Basic dynamic load rating C', 'kN', 0, 1e5, 10, { gt: true }), I('P', 'Equivalent dynamic load P', 'kN', 0, 1e5, 1, { gt: true }), I('n', 'Speed', 'rpm', 0, 1e6, 1000, { gt: true }),
        I('type', 'Bearing type', '', 0, 1, 0, { choices: [[0, 'Ball bearing (p = 3)'], [1, 'Roller bearing (p = 10/3)']] })],
      assumptions: ['Basic rating life L10 = (C / P)^p million revolutions: 90 % of identical bearings reach it (ISO 281 basic method).', 'Lubrication, contamination and temperature change the real life; use the bearing maker’s method for design.'],
      compute: function (v) { var p = v.type ? 10 / 3 : 3, L = Math.pow(v.C / v.P, p), hrs = L * 1e6 / (60 * v.n); return { out: [['L10 life', L, 'million rev'], ['L10 life', hrs, 'h']], work: ['L10 = (C / P)^p = (' + v.C + ' / ' + v.P + ')^' + r(p, 3) + ' = ' + r(L) + ' × 10⁶ rev', 'L10h = L10 · 10⁶ / (60 · n) = ' + r(hrs) + ' h'] }; },
      cases: [{ in: { C: 10, P: 1, n: 1000, type: 0 }, expect: { 'L10 life': 1000 }, tol: 1e-9 }, { in: { C: 10, P: 1, n: 1000, type: 1 }, expect: { 'L10 life': 2154.43469 }, tol: 1e-4 }] },
    { id: 'mc-hydraulic', title: 'Hydraulic cylinder: pressure, force and speed', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('p', 'Pressure', 'bar', 0, 1000, 100), I('D', 'Bore diameter', 'mm', 0, 2000, 50, { gt: true }), I('Q', 'Flow to the cylinder', 'L/min', 0, 1e5, 10)],
      assumptions: ['Extending stroke (full piston area). On retraction the rod area is subtracted. Friction and pressure losses are ignored.'],
      compute: function (v) { var A = Math.PI * Math.pow(v.D / 1000, 2) / 4, F = v.p * 1e5 * A, s = v.Q / 60000 / A; return { out: [['Piston area', A * 1e6, 'mm²'], ['Force', F, 'N'], ['Force', F / 1000, 'kN'], ['Extension speed', s, 'm/s']], work: ['A = π · D² / 4 = ' + r(A * 1e6) + ' mm²', 'F = p · A = ' + v.p + ' bar × 10⁵ × ' + r(A) + ' m² = ' + r(F) + ' N', 'v = Q / A = ' + r(v.Q / 60000) + ' m³/s / ' + r(A) + ' m² = ' + r(s) + ' m/s'] }; },
      cases: [{ in: { p: 100, D: 50, Q: 10 }, expect: { 'Force': 19634.954, 'Extension speed': 0.0848826 }, tol: 1e-3 }] },
    { id: 'mc-pump', title: 'Pump flow rate and power (positive displacement)', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('Vd', 'Displacement', 'cm³/rev', 0, 1e5, 10, { gt: true }), I('n', 'Pump speed', 'rpm', 0, 1e5, 1500), I('ev', 'Volumetric efficiency', '%', 0, 100, 95, { gt: true }), I('p', 'Working pressure', 'bar', 0, 1000, 100), I('eo', 'Overall efficiency', '%', 0, 100, 85, { gt: true })],
      compute: function (v) { var Q = v.Vd * v.n * v.ev / 100 / 1000, Ph = v.p * 1e5 * Q / 60000, Pin = Ph / (v.eo / 100); return { out: [['Flow rate Q', Q, 'L/min'], ['Hydraulic power', Ph, 'W'], ['Drive power needed', Pin, 'W']], work: ['Q = Vd · n · ηv = ' + v.Vd + ' cm³ × ' + v.n + ' rpm × ' + v.ev / 100 + ' = ' + r(Q) + ' L/min', 'P_hyd = p · Q = ' + r(Ph) + ' W', 'P_in = P_hyd / η_overall = ' + r(Pin) + ' W'] }; },
      cases: [{ in: { Vd: 10, n: 1500, ev: 95, p: 100, eo: 85 }, expect: { 'Flow rate Q': 14.25, 'Hydraulic power': 2375, 'Drive power needed': 2794.11765 }, tol: 1e-4 }] },
    { id: 'mc-water-pump', title: 'Water pump power (irrigation)', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('Q', 'Flow', 'L/s', 0, 1e5, 2), I('H', 'Total head (lift + friction)', 'm', 0, 5000, 30), I('eta', 'Pump efficiency', '%', 0, 100, 60, { gt: true })],
      compute: function (v) { var Pw = 1000 * 9.81 * v.Q / 1000 * v.H, Ps = Pw / (v.eta / 100); return { out: [['Water power', Pw, 'W'], ['Shaft power needed', Ps, 'W'], ['Flow', v.Q * 3.6, 'm³/h']], work: ['P_water = ρ · g · Q · H = 1000 × 9.81 × ' + v.Q / 1000 + ' × ' + v.H + ' = ' + r(Pw) + ' W', 'P_shaft = P_water / η = ' + r(Ps) + ' W'] }; },
      cases: [{ in: { Q: 2, H: 30, eta: 60 }, expect: { 'Water power': 588.6, 'Shaft power needed': 981 }, tol: 1e-6 }] },
    { id: 'mc-conveyor', title: 'Belt conveyor capacity', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('W', 'Loaded belt width', 'm', 0, 10, 0.5, { gt: true }), I('h', 'Mean layer depth', 'm', 0, 2, 0.05, { gt: true }), I('k', 'Fill factor', '%', 0, 100, 80, { gt: true }), I('v', 'Belt speed', 'm/s', 0, 20, 0.5), I('rho', 'Bulk density', 'kg/m³', 0, 5000, 600, { gt: true })],
      assumptions: ['Flat belt with an even layer: Q = 3600 · W · h · k · v · ρ. Troughed belts, inclines and fragile produce need the manufacturer’s method.'],
      compute: function (v) { var A = v.W * v.h * v.k / 100, Q = 3600 * A * v.v * v.rho; return { out: [['Load cross-section', A, 'm²'], ['Capacity', Q, 'kg/h'], ['Capacity', Q / 1000, 't/h']], work: ['A = W · h · k = ' + r(A) + ' m²', 'Q = 3600 · A · v · ρ = ' + r(Q) + ' kg/h'] }; },
      cases: [{ in: { W: 0.5, h: 0.05, k: 80, v: 0.5, rho: 600 }, expect: { 'Capacity': 21600 }, tol: 1e-6 }] },
    { id: 'mc-field', title: 'Field capacity of a machine', version: '1.0.0', group: 'Machinery (SAMEA)',
      inputs: [I('w', 'Working width', 'm', 0, 100, 3, { gt: true }), I('v', 'Working speed', 'km/h', 0, 60, 6, { gt: true }), I('ef', 'Field efficiency', '%', 0, 100, 75, { gt: true }), I('A', 'Field area', 'ha', 0, 1e6, 10)],
      assumptions: ['Field efficiency covers turning at headlands, overlap, filling and stops. It is often well below 100 %; measure it or use a reviewed table for the operation.'],
      compute: function (v) { var t = v.w * v.v / 10, e = t * v.ef / 100; return { out: [['Theoretical field capacity', t, 'ha/h'], ['Effective field capacity', e, 'ha/h'], ['Time for the field', v.A / e, 'h']], work: ['TFC = w · v / 10 = ' + v.w + ' × ' + v.v + ' / 10 = ' + r(t) + ' ha/h', 'EFC = TFC · ηf = ' + r(e) + ' ha/h', 'Time = A / EFC = ' + r(v.A / e) + ' h'] }; },
      cases: [{ in: { w: 3, v: 6, ef: 75, A: 10 }, expect: { 'Theoretical field capacity': 1.8, 'Effective field capacity': 1.35, 'Time for the field': 7.40740741 }, tol: 1e-6 }] },
    /* ---- SAMEA HRS 10.1: UPS sizing (first estimate) ---- */
    { id: 'hw-ups', title: 'UPS sizing (first estimate)', version: '1.0.0', group: 'Hardware (SAMEA HRS)',
      inputs: [I('W', 'Measured load', 'W', 0, 1e6, 300, { gt: true }), I('pf', 'Load power factor', '–', 0, 1, 0.9, { gt: true }), I('m', 'Design margin', '%', 0, 200, 25), I('t', 'Required runtime', 'min', 0, 1440, 15, { gt: true }),
        I('Vb', 'Battery bank voltage', 'V', 0, 1000, 24, { gt: true }), I('eta', 'Inverter efficiency', '%', 0, 100, 90, { gt: true }), I('dod', 'Usable depth of discharge', '%', 0, 100, 80, { gt: true })],
      assumptions: ['HRS 10.1 requires sizing from the actual measured load and runtime. Measure the server, switch and router together with a power meter.', 'Battery capacity falls at high discharge rates and with age: confirm with the UPS maker’s runtime chart.'],
      compute: function (v) { var va = v.W / v.pf * (1 + v.m / 100), wh = v.W * v.t / 60 / (v.eta / 100 * v.dod / 100); return { out: [['UPS rating', va, 'VA'], ['UPS rating (real power)', v.W * (1 + v.m / 100), 'W'], ['Battery energy', wh, 'Wh'], ['Battery capacity', wh / v.Vb, 'Ah']], work: ['VA = W / PF × (1 + margin) = ' + v.W + ' / ' + v.pf + ' × ' + (1 + v.m / 100) + ' = ' + r(va) + ' VA', 'E = W · t / (η · DoD) = ' + v.W + ' × ' + v.t / 60 + ' h / (' + v.eta / 100 + ' × ' + v.dod / 100 + ') = ' + r(wh) + ' Wh', 'Ah = E / V = ' + r(wh / v.Vb) + ' Ah'] }; },
      cases: [{ in: { W: 300, pf: 0.9, m: 25, t: 15, Vb: 24, eta: 90, dod: 80 }, expect: { 'UPS rating': 416.666667, 'Battery energy': 104.166667, 'Battery capacity': 4.34027778 }, tol: 1e-5 }] },
    /* ---- AgriMaker Academy (ACA-CAT-001 / ACA-HAD-001): instrument front-end calculations ---- */
    { id: 'aca-adc-res', title: 'ADC resolution in engineering units', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('Vref', 'Reference or full-scale voltage', 'V', 0, 50, 4.096, { gt: true }), I('bits', 'Converter resolution', 'bit', 6, 24, 16, { integer: true }),
        I('gain', 'Gain in front of the converter', '×', 0, 10000, 1, { gt: true }), I('span', 'Sensor span over the full input range', 'units', 0, 1e9, 100, { gt: true })],
      assumptions: ['One code step is the best the converter can do, not the accuracy of the instrument: noise, drift and calibration error are all larger. Compare the result with the resolution target in section 02 of the equipment tutorial — if the step is larger than the target, no amount of software can reach it.'],
      compute: function (v) {
        var steps = Math.pow(2, v.bits), lsb = v.Vref / steps / v.gain, unit = v.span / steps;
        return { out: [['Code steps', steps, 'codes'], ['Voltage per step at the input', lsb, 'V'], ['Voltage per step at the input', lsb * 1e6, 'µV'], ['Engineering units per step', unit, 'units']],
          work: ['steps = 2^' + v.bits + ' = ' + steps, 'LSB = Vref / steps / gain = ' + v.Vref + ' / ' + steps + ' / ' + v.gain + ' = ' + r(lsb * 1e6) + ' µV', 'units per step = span / steps = ' + v.span + ' / ' + steps + ' = ' + r(unit)] };
      },
      cases: [{ in: { Vref: 4.096, bits: 16, gain: 1, span: 100 }, expect: { 'Code steps': 65536, 'Engineering units per step': 0.00152587890625 }, tol: 1e-9 }] },
    { id: 'aca-divider-hiz', title: 'High-impedance source loading and settling', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('Rs', 'Sensor source resistance', 'MΩ', 0, 1e6, 100, { gt: true }), I('Rin', 'Input resistance of the measuring circuit', 'MΩ', 0, 1e9, 1e6, { gt: true }),
        I('C', 'Capacitance at the input (cable plus sample-and-hold)', 'nF', 0, 1e6, 0.1, { gt: true })],
      assumptions: ['This is why a pH or ion-selective electrode cannot be read by a plain analog pin: the pin’s input resistance loads a source of tens of megohms and the reading is wrong before any software sees it.'],
      compute: function (v) {
        var err = -v.Rs / (v.Rs + v.Rin) * 100, par = v.Rs * v.Rin / (v.Rs + v.Rin) * 1e6, tau = par * v.C * 1e-9;
        return { out: [['Reading error from loading', err, '%'], ['Time constant', tau * 1000, 'ms'], ['Time to settle within 0.1 %', 7 * tau * 1000, 'ms']],
          work: ['error = −Rs / (Rs + Rin) = −' + v.Rs + ' / (' + v.Rs + ' + ' + v.Rin + ') = ' + r(err) + ' %',
            'τ = (Rs ∥ Rin) · C = ' + r(par / 1e6) + ' MΩ × ' + v.C + ' nF = ' + r(tau * 1000) + ' ms',
            'settling to 0.1 % ≈ 7τ = ' + r(7 * tau * 1000) + ' ms'] };
      },
      cases: [{ in: { Rs: 100, Rin: 1000000, C: 0.1 }, expect: { 'Reading error from loading': -0.00999900010 }, tol: 1e-8 }] },
    { id: 'aca-nernst', title: 'Electrode slope and pH from millivolts', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('T', 'Sample temperature', '°C', -5, 100, 25), I('slope', 'Measured slope from calibration', 'mV/pH', 1, 80, 58, { gt: true }),
        I('E', 'Electrode reading for the sample', 'mV', -1000, 1000, -59), I('E7', 'Electrode reading in pH 7.00 buffer', 'mV', -1000, 1000, 0)],
      assumptions: ['The theoretical slope is 2.303 · R · T / F = 0.198415 mV per kelvin per pH unit, which is 59.16 mV/pH at 25 °C. A healthy glass electrode gives 90 to 105 % of it; below that, replace the electrode instead of trusting the fit.'],
      compute: function (v) {
        var theo = 0.1984154 * (v.T + 273.15), eff = v.slope / theo * 100, pH = 7 - (v.E - v.E7) / v.slope;
        return { out: [['Theoretical slope at this temperature', theo, 'mV/pH'], ['Electrode efficiency', eff, '%'], ['Sample pH', pH, 'pH']],
          work: ['theoretical slope = 0.1984154 × (' + v.T + ' + 273.15) = ' + r(theo) + ' mV/pH',
            'efficiency = measured / theoretical = ' + v.slope + ' / ' + r(theo) + ' = ' + r(eff) + ' %',
            'pH = 7 − (E − E7) / slope = 7 − (' + v.E + ' − ' + v.E7 + ') / ' + v.slope + ' = ' + r(pH)] };
      },
      cases: [{ in: { T: 25, slope: 58, E: -59, E7: 0 }, expect: { 'Theoretical slope at this temperature': 59.15755151, 'Sample pH': 8.01724138 }, tol: 1e-5 }] },
    { id: 'aca-ec-cell', title: 'Conductivity cell constant and correction to 25 °C', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('G', 'Measured conductance of the reference solution', 'µS', 0, 1e7, 1000, { gt: true }), I('kref', 'Reference solution conductivity at 25 °C', 'µS/cm', 0, 1e7, 1413, { gt: true }),
        I('T', 'Solution temperature', '°C', 0, 90, 22), I('alpha', 'Temperature coefficient', '%/°C', 0, 10, 1.91, { gt: true })],
      assumptions: ['Conductivity is always reported corrected to 25 °C. The 1.91 %/°C coefficient is the usual value for dilute salt solutions; measure your own for a soil extract if the work demands it.'],
      compute: function (v) {
        var kT = v.kref * (1 + v.alpha / 100 * (v.T - 25)), K = kT / v.G;
        return { out: [['Reference conductivity at the measured temperature', kT, 'µS/cm'], ['Cell constant K', K, 'cm⁻¹'], ['Correction factor applied', kT / v.kref, '–']],
          work: ['κ(T) = κ25 · (1 + α · (T − 25)) = ' + v.kref + ' × (1 + ' + v.alpha / 100 + ' × ' + (v.T - 25) + ') = ' + r(kT) + ' µS/cm',
            'K = κ(T) / G = ' + r(kT) + ' / ' + v.G + ' = ' + r(K) + ' cm⁻¹'] };
      },
      cases: [{ in: { G: 1000, kref: 1413, T: 22, alpha: 1.91 }, expect: { 'Cell constant K': 1.3320351 }, tol: 1e-6 }] },
    { id: 'aca-loadcell', title: 'Load cell output and HX711 counts', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('Vex', 'Bridge excitation voltage', 'V', 0, 15, 5, { gt: true }), I('sens', 'Load cell sensitivity', 'mV/V', 0, 10, 2, { gt: true }),
        I('cap', 'Load cell capacity', 'kg', 0, 1e5, 5, { gt: true }), I('m', 'Applied mass', 'kg', 0, 1e5, 1), I('gain', 'HX711 gain', '×', 1, 128, 128, { choices: [[32, '32'], [64, '64'], [128, '128']] })],
      assumptions: ['The HX711 input range is ±0.5 · AVDD / gain, so at gain 128 and 5 V excitation it is about ±19.5 mV. Counts are the ideal 24-bit figure: real noise is several hundred counts, which is why the firmware takes a median of three.'],
      compute: function (v) {
        var full = v.Vex * v.sens, out = full * v.m / v.cap, fs = 0.5 * v.Vex / v.gain * 1000, counts = Math.pow(2, 23) * out / fs;
        return { out: [['Bridge output at full capacity', full, 'mV'], ['Bridge output at the applied mass', out, 'mV'], ['HX711 input range', fs, 'mV'], ['Counts at the applied mass', counts, 'counts'], ['Counts per gram', counts / (v.m * 1000 || 1), 'counts/g']],
          work: ['full output = Vex · sensitivity = ' + v.Vex + ' × ' + v.sens + ' = ' + r(full) + ' mV',
            'output = full · m / capacity = ' + r(full) + ' × ' + v.m + ' / ' + v.cap + ' = ' + r(out) + ' mV',
            'HX711 range = 0.5 · Vex / gain = ' + r(fs) + ' mV',
            'counts = 2^23 · output / range = ' + r(counts) + ' counts'] };
      },
      cases: [{ in: { Vex: 5, sens: 2, cap: 5, m: 1, gain: 128 }, expect: { 'Bridge output at full capacity': 10, 'Bridge output at the applied mass': 2, 'HX711 input range': 19.53125, 'Counts at the applied mass': 858993.459 }, tol: 1e-3 }] },
    { id: 'aca-sos', title: 'Ultrasonic distance with temperature correction', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('T', 'Air temperature', '°C', -40, 80, 20), I('t', 'Measured echo time', 'µs', 0, 60000, 2000, { gt: true })],
      assumptions: ['c = 331.3 · √(1 + T / 273.15) m/s for dry air. Humidity changes it by well under a tenth of a percent at these temperatures, so it is left out; temperature is not optional.'],
      compute: function (v) {
        var c = 331.3 * Math.sqrt(1 + v.T / 273.15), d = c * (v.t * 1e-6) / 2 * 1000, d343 = 343 * (v.t * 1e-6) / 2 * 1000;
        return { out: [['Speed of sound', c, 'm/s'], ['Distance', d, 'mm'], ['Distance if 343 m/s is assumed', d343, 'mm'], ['Error from assuming 343 m/s', d343 - d, 'mm']],
          work: ['c = 331.3 × √(1 + ' + v.T + ' / 273.15) = ' + r(c) + ' m/s',
            'd = c · t / 2 = ' + r(c) + ' × ' + v.t + ' µs / 2 = ' + r(d) + ' mm',
            'assuming 343 m/s gives ' + r(d343) + ' mm, an error of ' + r(d343 - d) + ' mm'] };
      },
      cases: [{ in: { T: 20, t: 2000 }, expect: { 'Speed of sound': 343.2146227, 'Distance': 343.2146227 }, tol: 1e-5 }] },
    { id: 'aca-tipping', title: 'Tipping-bucket rainfall and rate', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('mm', 'Depth per tip', 'mm', 0, 10, 0.2, { gt: true }), I('n', 'Tips counted', 'tips', 0, 1e6, 15, { integer: true }), I('t', 'Counting interval', 'min', 0, 1440, 10, { gt: true })],
      assumptions: ['A tipping bucket under-reads in heavy rain, because water keeps arriving while the bucket is tipping. Above about 50 mm/h the error is worth correcting from the maker’s curve.'],
      compute: function (v) {
        var total = v.mm * v.n, rate = total / (v.t / 60);
        return { out: [['Rainfall in the interval', total, 'mm'], ['Rainfall rate', rate, 'mm/h'], ['Resolution of the measurement', v.mm, 'mm']],
          work: ['total = depth per tip × tips = ' + v.mm + ' × ' + v.n + ' = ' + r(total) + ' mm',
            'rate = total / interval = ' + r(total) + ' mm / ' + v.t / 60 + ' h = ' + r(rate) + ' mm/h'] };
      },
      cases: [{ in: { mm: 0.2, n: 15, t: 10 }, expect: { 'Rainfall in the interval': 3, 'Rainfall rate': 18 }, tol: 1e-9 }] },
    { id: 'aca-pullup', title: '1-Wire and I2C pull-up resistor', version: '1.0.0', group: 'AgriMaker (ACA)',
      inputs: [I('V', 'Bus supply voltage', 'V', 0, 15, 5, { gt: true }), I('Iol', 'Sink current the device guarantees at its low level', 'mA', 0, 100, 4, { gt: true }),
        I('Vol', 'Permitted low-level voltage', 'V', 0, 5, 0.4, { gt: true }), I('C', 'Total bus capacitance (cable plus devices)', 'pF', 0, 10000, 300, { gt: true }),
        I('R', 'Pull-up resistor you intend to fit', 'kΩ', 0, 1000, 4.7, { gt: true })],
      assumptions: ['One pull-up for the whole bus, fitted once at the controller end — not one per probe, which is the most common 1-Wire wiring mistake. Long cable runs add capacitance and slow the rising edge; if the rise time approaches the bus timing, shorten the cable before lowering the resistor.'],
      compute: function (v) {
        var rmin = (v.V - v.Vol) / (v.Iol / 1000) / 1000, rise = 0.8473 * v.R * 1000 * v.C * 1e-12 * 1e6, ipull = v.V / (v.R * 1000) * 1000;
        return { out: [['Smallest permissible pull-up', rmin, 'kΩ'], ['Rise time with your resistor (30 % to 70 %)', rise, 'µs'], ['Current through the pull-up when the bus is low', ipull, 'mA']],
          work: ['R_min = (V − Vol) / Iol = (' + v.V + ' − ' + v.Vol + ') / ' + v.Iol + ' mA = ' + r(rmin) + ' kΩ',
            't_rise = 0.8473 · R · C = 0.8473 × ' + v.R + ' kΩ × ' + v.C + ' pF = ' + r(rise) + ' µs',
            'I = V / R = ' + r(ipull) + ' mA'] };
      },
      cases: [{ in: { V: 5, Iol: 4, Vol: 0.4, C: 300, R: 4.7 }, expect: { 'Smallest permissible pull-up': 1.15, 'Current through the pull-up when the bus is low': 1.06382979 }, tol: 1e-6 }] },
    /* ---------------------------------------------------------------- GrainStorage (GSA) */
    { id: 'gs-moisture', title: 'Grain moisture: wet basis, dry basis and the water in the lot', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('m', 'Mass of the lot', 'kg', 0, 1e7, 1000, { gt: true }), I('Mwb', 'Moisture content, wet basis', '% wb', 0, 60, 18, { gt: true })],
      assumptions: ['Wet basis is water as a fraction of total mass, which is what trade and every grain meter use. Dry basis is water as a fraction of dry matter, which is what drying models use. They are different numbers for the same grain and mixing them up is the commonest arithmetic error in grain drying.'],
      compute: function (v) {
        var mdb = v.Mwb / (100 - v.Mwb) * 100, water = v.m * v.Mwb / 100, dry = v.m - water;
        return { out: [['Moisture, dry basis', mdb, '% db'], ['Water in the lot', water, 'kg'], ['Dry matter in the lot', dry, 'kg']],
          work: ['M_db = M_wb / (100 − M_wb) × 100 = ' + v.Mwb + ' / (100 − ' + v.Mwb + ') × 100 = ' + r(mdb) + ' % db',
            'water = m × M_wb / 100 = ' + v.m + ' × ' + v.Mwb + ' / 100 = ' + r(water) + ' kg',
            'dry matter = m − water = ' + r(dry) + ' kg'] };
      },
      cases: [{ in: { m: 1000, Mwb: 18 }, expect: { 'Moisture, dry basis': 21.951219512195124, 'Water in the lot': 180, 'Dry matter in the lot': 820 }, tol: 1e-9 }] },

    { id: 'gs-water-removal', title: 'Water to remove to reach a target moisture', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('m1', 'Mass going in', 'kg', 0, 1e7, 1000, { gt: true }), I('M1', 'Moisture going in', '% wb', 0, 60, 18, { gt: true }),
        I('M2', 'Target moisture', '% wb', 0, 60, 13, { gt: true })],
      check: function (v) { return v.M2 >= v.M1 ? 'The target moisture must be below the moisture going in: this calculator removes water, it does not add it.' : null; },
      assumptions: ['Dry matter is conserved: drying removes water and nothing else. The mass that comes out is therefore smaller than the mass that went in, and that shrinkage is a real loss of saleable mass that has to be set against the loss avoided by drying.'],
      compute: function (v) {
        var m2 = v.m1 * (100 - v.M1) / (100 - v.M2), water = v.m1 - m2, pct = water / v.m1 * 100;
        return { out: [['Mass coming out', m2, 'kg'], ['Water removed', water, 'kg'], ['Mass loss', pct, '%']],
          work: ['dry matter is conserved: m1 (100 − M1) = m2 (100 − M2)',
            'm2 = m1 (100 − M1) / (100 − M2) = ' + v.m1 + ' × ' + (100 - v.M1) + ' / ' + (100 - v.M2) + ' = ' + r(m2) + ' kg',
            'water removed = m1 − m2 = ' + r(water) + ' kg',
            'mass loss = ' + r(pct) + ' % of the mass that went in'] };
      },
      cases: [{ in: { m1: 1000, M1: 18, M2: 13 }, expect: { 'Mass coming out': 942.5287356321839, 'Water removed': 57.47126436781609 }, tol: 1e-9 }] },

    { id: 'gs-emc', title: 'Air humidity referred to grain temperature', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('Ta', 'Air temperature', '°C', -30, 60, 12), I('RHa', 'Air relative humidity', '%', 0, 100, 85, { gt: true }),
        I('Tg', 'Grain temperature', '°C', -30, 60, 25), I('fan', 'Temperature the fan adds to the air', '°C', 0, 10, 1)],
      assumptions: ['Saturation vapour pressure by the Magnus form, es = 6.112 · exp(17.62 t / (243.12 + t)) hPa, which is accurate to a fraction of a per cent over the range a grain store sees.',
        'Air carries its vapour pressure with it; only the saturation value changes with temperature. This is the single conversion an aeration controller must do, and the reason a controller comparing raw relative humidity rewets grain.',
        'This gives the humidity of the air at grain temperature. Turning that into an equilibrium moisture content needs an isotherm for your grain, which is grain-specific and is not built into this calculator.'],
      compute: function (v) {
        function es(t) { return 6.112 * Math.exp(17.62 * t / (243.12 + t)); }
        var ti = v.Ta + v.fan, e = es(ti) * v.RHa / 100, rh = Math.max(0, Math.min(100, 100 * e / es(v.Tg)));
        var g = Math.log(v.RHa / 100) + 17.62 * v.Ta / (243.12 + v.Ta), dp = 243.12 * g / (17.62 - g);
        return { out: [['Vapour pressure of the air', e, 'hPa'], ['Humidity once it reaches grain temperature', rh, '%'], ['Dew point of the air', dp, '°C']],
          work: ['inlet temperature = ' + v.Ta + ' + ' + v.fan + ' = ' + r(ti) + ' °C (the fan heats the air it moves)',
            'e = es(' + r(ti) + ') × RH/100 = ' + r(es(ti)) + ' × ' + v.RHa + '/100 = ' + r(e) + ' hPa',
            'es(grain ' + v.Tg + ' °C) = ' + r(es(v.Tg)) + ' hPa',
            'RH at grain temperature = 100 × e / es = ' + r(rh) + ' %',
            'dew point of the air as measured = ' + r(dp) + ' °C'] };
      },
      cases: [{ in: { Ta: 12, RHa: 85, Tg: 25, fan: 1 }, expect: { 'Humidity once it reaches grain temperature': 40.20842603418837 }, tol: 1e-9 }] },

    { id: 'gs-volume', title: 'Store volume and the grain it holds', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('shape', 'Shape', '', 0, 1, 0, { choices: [[0, 'Cylinder'], [1, 'Rectangular']], integer: true }),
        I('a', 'Diameter, or length for a rectangular store', 'm', 0, 50, 2, { gt: true }),
        I('b', 'Width (rectangular only; ignored for a cylinder)', 'm', 0, 50, 2, { gt: true }),
        I('h', 'Grain depth', 'm', 0, 40, 2.5, { gt: true }),
        I('rho', 'Bulk density of the grain', 'kg/m³', 200, 1200, 750, { gt: true })],
      assumptions: ['Grain depth, not store height: the freeboard above the grain holds no grain. Bulk density must be measured for your grain — a 10 % error in bulk density is a 10 % error in every capacity figure, and published figures vary by more than that between varieties and moistures.'],
      compute: function (v) {
        var area = v.shape === 1 ? v.a * v.b : Math.PI * v.a * v.a / 4;
        var vol = area * v.h, mass = vol * v.rho;
        return { out: [['Floor area', area, 'm²'], ['Grain volume', vol, 'm³'], ['Capacity', mass, 'kg'], ['Capacity in tonnes', mass / 1000, 't']],
          work: [v.shape === 1 ? 'area = length × width = ' + v.a + ' × ' + v.b + ' = ' + r(area) + ' m²'
            : 'area = π D² / 4 = π × ' + v.a + '² / 4 = ' + r(area) + ' m²',
            'volume = area × depth = ' + r(area) + ' × ' + v.h + ' = ' + r(vol) + ' m³',
            'capacity = volume × bulk density = ' + r(vol) + ' × ' + v.rho + ' = ' + r(mass) + ' kg'] };
      },
      cases: [{ in: { shape: 0, a: 2, b: 2, h: 2.5, rho: 750 }, expect: { 'Floor area': 3.141592653589793, 'Capacity': 5890.486225480862 }, tol: 1e-9 }] },

    { id: 'gs-density', title: 'Bulk density and test weight from a sample', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('m', 'Mass of the filled container, less the container', 'g', 0, 100000, 760, { gt: true }),
        I('vol', 'Volume of the container', 'L', 0, 1000, 1, { gt: true })],
      assumptions: ['Fill the container the same way every time: poured from a fixed height without shaking. Tapping a sample down raises the figure by several per cent and makes the measurement useless for comparison.',
        'Test weight in kg/hL is the same measurement in trade units: 1 kg/hL = 10 kg/m³.'],
      compute: function (v) {
        var rho = v.m / v.vol, tw = rho / 10;
        return { out: [['Bulk density', rho, 'kg/m³'], ['Test weight', tw, 'kg/hL'], ['Mass per cubic metre', rho, 'kg']],
          work: ['bulk density = mass / volume = ' + v.m + ' g / ' + v.vol + ' L = ' + r(rho) + ' g/L, which is the same number in kg/m³',
            'test weight = bulk density / 10 = ' + r(tw) + ' kg/hL'] };
      },
      cases: [{ in: { m: 760, vol: 1 }, expect: { 'Bulk density': 760, 'Test weight': 76 }, tol: 1e-9 }] },

    { id: 'gs-silo-capacity', title: 'Silo capacity: cylinder plus cone', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('D', 'Shell diameter', 'm', 0, 40, 2, { gt: true }), I('h', 'Grain depth in the cylinder', 'm', 0, 40, 2.12, { gt: true }),
        I('hc', 'Cone depth (0 for a flat floor)', 'm', 0, 20, 0),
        I('d', 'Cone outlet diameter', 'm', 0, 5, 0.15, { gt: true }),
        I('rho', 'Bulk density', 'kg/m³', 200, 1200, 750, { gt: true })],
      assumptions: ['The cone is a frustum between the shell diameter and the outlet diameter. A cone shallower than the angle of repose of the grain will hold a core instead of emptying, so check the angle as well as the volume.',
        'Capacity is a geometric figure. What the silo actually holds also depends on how level the fill is: a peaked fill adds volume and concentrates fines where the airflow is worst.'],
      compute: function (v) {
        var ac = Math.PI * v.D * v.D / 4, vc = ac * v.h;
        var R = v.D / 2, rr = v.d / 2;
        var vcone = v.hc > 0 ? Math.PI * v.hc / 3 * (R * R + R * rr + rr * rr) : 0;
        var vol = vc + vcone, mass = vol * v.rho;
        var angle = v.hc > 0 ? Math.atan(v.hc / (R - rr)) * 180 / Math.PI : 0;
        return { out: [['Cylinder volume', vc, 'm³'], ['Cone volume', vcone, 'm³'], ['Total grain volume', vol, 'm³'],
          ['Capacity', mass, 'kg'], ['Capacity in tonnes', mass / 1000, 't'], ['Cone wall angle from horizontal', angle, '°']],
          work: ['cylinder = π D² / 4 × h = ' + r(ac) + ' × ' + v.h + ' = ' + r(vc) + ' m³',
            v.hc > 0 ? 'cone (frustum) = π h / 3 × (R² + R r + r²) = ' + r(vcone) + ' m³' : 'flat floor: no cone volume',
            'total = ' + r(vol) + ' m³',
            'capacity = ' + r(vol) + ' × ' + v.rho + ' = ' + r(mass) + ' kg = ' + r(mass / 1000) + ' t',
            v.hc > 0 ? 'cone angle = atan(hc / (R − r)) = ' + r(angle) + '° — compare with the angle of repose of your grain, around 27 to 30° for clean maize' : 'no cone: emptying is by sweeping, not by gravity'] };
      },
      cases: [{ in: { D: 1, h: 1.5, hc: 0.5, d: 0.15, rho: 750 }, expect: { 'Cylinder volume': 1.1780972450961724, 'Cone volume': 0.15347989109725133, 'Capacity': 998.6828521450677 }, tol: 1e-9 }] },

    { id: 'gs-hermetic-bag', title: 'Hermetic liner sizing and headspace', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('m', 'Grain to store', 'kg', 0, 100000, 100, { gt: true }), I('rho', 'Bulk density', 'kg/m³', 200, 1200, 750, { gt: true }),
        I('Vc', 'Internal volume of each container', 'L', 0, 5000, 120, { gt: true }), I('layers', 'Liner layers', '', 1, 5, 3, { integer: true })],
      assumptions: ['Headspace is not waste: the liner has to be gathered and twisted above the grain, and a liner stretched tight over a full container tears at the shoulder.',
        'Layers are independent barriers only if each one is closed separately. One tie through three layers is one closure, not three.',
        'The oxygen in the headspace is consumed by respiration within days in an infested lot; the point of the seal is that no more arrives.'],
      compute: function (v) {
        var vol = v.m / v.rho * 1000, n = Math.ceil(vol / (v.Vc * 0.92)), per = vol / n;
        var head = (v.Vc - per) / v.Vc * 100, liners = n * v.layers;
        return { out: [['Grain volume', vol / 1000, 'm³'], ['Containers needed', n, ''], ['Grain per container', per, 'L'],
          ['Headspace per container', head, '%'], ['Liners to buy', liners, '']],
          work: ['grain volume = m / ρ = ' + v.m + ' / ' + v.rho + ' = ' + r(vol / 1000) + ' m³ = ' + r(vol) + ' L',
            'containers = ceil(volume / (container × 0.92)) = ceil(' + r(vol) + ' / ' + r(v.Vc * 0.92) + ') = ' + n + ' — the 8 % allowance is the headspace the closure needs',
            'grain per container = ' + r(per) + ' L, leaving ' + r(head) + ' % headspace',
            'liners = containers × layers = ' + n + ' × ' + v.layers + ' = ' + liners] };
      },
      cases: [{ in: { m: 100, rho: 750, Vc: 120, layers: 3 }, expect: { 'Containers needed': 2, 'Liners to buy': 6 }, tol: 1e-9 }] },

    { id: 'gs-airflow', title: 'Aeration airflow for a store', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('t', 'Grain in store', 't', 0, 10000, 5, { gt: true }), I('rate', 'Aeration rate', 'm³/min per tonne', 0, 5, 0.1, { gt: true }),
        I('area', 'Floor area', 'm²', 0, 2000, 3.142, { gt: true })],
      assumptions: ['Cooling rates are of the order of 0.05 to 0.2 m³/min per tonne; drying needs ten to twenty times that and a different fan. Running a cooling fan for longer does not turn it into a dryer.',
        'Airflow per unit floor area is the figure that goes into a resistance curve, so it is given here as well as the total.'],
      compute: function (v) {
        var q = v.t * v.rate, qh = q * 60, per = q / v.area;
        return { out: [['Airflow', q, 'm³/min'], ['Airflow per hour', qh, 'm³/h'], ['Airflow per unit floor area', per, 'm³/min per m²'],
          ['Air changes through the grain mass per hour, roughly', qh / (v.t * 1.3), 'per h']],
          work: ['Q = tonnes × rate = ' + v.t + ' × ' + v.rate + ' = ' + r(q) + ' m³/min = ' + r(qh) + ' m³/h',
            'per unit area = Q / floor area = ' + r(q) + ' / ' + v.area + ' = ' + r(per) + ' m³/min per m²',
            'the last figure uses about 1.3 m³ of bulk volume per tonne and is an order-of-magnitude check, not a design value'] };
      },
      cases: [{ in: { t: 5, rate: 0.1, area: 3.142 }, expect: { 'Airflow': 0.5, 'Airflow per unit floor area': 0.15913430936346277 }, tol: 1e-9 }] },

    { id: 'gs-fan-power', title: 'Fan power from airflow and static pressure', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('Q', 'Airflow', 'm³/min', 0, 10000, 0.5, { gt: true }), I('dp', 'Total static pressure', 'Pa', 0, 20000, 300, { gt: true }),
        I('eta', 'Fan and motor efficiency together', '%', 1, 95, 45, { gt: true }), I('hours', 'Run time', 'h', 0, 10000, 200, { gt: true }),
        I('t', 'Grain in store', 't', 0, 10000, 5, { gt: true })],
      assumptions: ['Air power is Q · Δp, and everything else is loss. Small fans are inefficient: 35 to 50 % overall for a small centrifugal unit with its motor is realistic, and a figure above 70 % belongs to a large industrial fan.',
        'The static pressure must come from a resistance figure for your grain at your airflow and depth, or from a measurement at the plenum. Fines, packing and a blinded floor all raise it after commissioning.',
        'Pick the fan where your system curve crosses the fan curve. A fan chosen by power rating is a fan chosen by guess.'],
      compute: function (v) {
        var q = v.Q / 60, air = q * v.dp, shaft = air / (v.eta / 100);
        var motor = null;
        for (var i = 0; i < IEC.length; i++) { if (IEC[i] * 1000 >= shaft) { motor = IEC[i]; break; } }
        var kwh = shaft / 1000 * v.hours, perT = kwh / v.t;
        return { out: [['Air power', air, 'W'], ['Shaft and motor input power', shaft, 'W'], ['Next standard motor size', motor === null ? 0 : motor, 'kW'],
          ['Energy for the run time', kwh, 'kWh'], ['Energy per tonne', perT, 'kWh/t']],
          work: ['Q = ' + v.Q + ' m³/min = ' + r(q) + ' m³/s',
            'air power = Q · Δp = ' + r(q) + ' × ' + v.dp + ' = ' + r(air) + ' W',
            'input power = air power / efficiency = ' + r(air) + ' / ' + (v.eta / 100) + ' = ' + r(shaft) + ' W',
            'energy = ' + r(shaft / 1000) + ' kW × ' + v.hours + ' h = ' + r(kwh) + ' kWh, which is ' + r(perT) + ' kWh per tonne stored'] };
      },
      cases: [{ in: { Q: 0.5, dp: 300, eta: 45, hours: 200, t: 5 }, expect: { 'Air power': 2.5, 'Shaft and motor input power': 5.555555555555555, 'Energy per tonne': 0.2222222222222222 }, tol: 1e-9 }] },

    { id: 'gs-drying-energy', title: 'Drying energy for the water removed', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('water', 'Water to evaporate', 'kg', 0, 100000, 57.5, { gt: true }),
        I('L', 'Latent heat of vaporization', 'MJ/kg', 2, 3, 2.26, { gt: true }),
        I('eta', 'Dryer thermal efficiency', '%', 5, 100, 50, { gt: true }),
        I('price', 'Energy price in your own currency per kWh', '/kWh', 0, 100, 0.15, { gt: true })],
      assumptions: ['The latent heat of vaporization of water is about 2.26 MJ/kg at 100 °C and slightly higher at drying temperatures; grain also holds water with a binding energy above the free-water value, which is why the figure rises as the grain gets drier.',
        'Thermal efficiency of 40 to 60 % is typical for a well-run batch dryer and much lower for a poorly managed one. The energy that is not in the water is in the exhaust air.',
        'The price is yours: this calculator holds no prices and the default is only a placeholder for the arithmetic.'],
      compute: function (v) {
        var ideal = v.water * v.L, actual = ideal / (v.eta / 100), kwh = actual / 3.6, cost = kwh * v.price;
        return { out: [['Ideal energy', ideal, 'MJ'], ['Energy at this efficiency', actual, 'MJ'], ['Energy as electricity', kwh, 'kWh'],
          ['Energy per kg of water removed', kwh / v.water, 'kWh/kg'], ['Cost at the price you entered', cost, '']],
          work: ['ideal = water × L = ' + v.water + ' × ' + v.L + ' = ' + r(ideal) + ' MJ',
            'actual = ideal / efficiency = ' + r(ideal) + ' / ' + (v.eta / 100) + ' = ' + r(actual) + ' MJ = ' + r(kwh) + ' kWh',
            'per kg of water = ' + r(kwh / v.water) + ' kWh/kg',
            'cost = ' + r(kwh) + ' kWh × ' + v.price + ' = ' + r(cost) + ' in your own currency'] };
      },
      cases: [{ in: { water: 57.5, L: 2.26, eta: 50, price: 0.15 }, expect: { 'Ideal energy': 129.95, 'Energy at this efficiency': 259.9, 'Energy as electricity': 72.19444444444444 }, tol: 1e-9 }] },

    { id: 'gs-pallet', title: 'Bag stack layout on a pallet', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('pl', 'Pallet length', 'm', 0, 3, 1.2, { gt: true }), I('pw', 'Pallet width', 'm', 0, 3, 1.0, { gt: true }),
        I('bl', 'Bag length lying flat', 'm', 0, 2, 0.9, { gt: true }), I('bw', 'Bag width lying flat', 'm', 0, 2, 0.5, { gt: true }),
        I('bh', 'Bag thickness lying flat', 'm', 0, 1, 0.18, { gt: true }), I('layers', 'Layers high', '', 1, 10, 2, { integer: true }),
        I('mb', 'Mass per bag', 'kg', 0, 100, 50, { gt: true })],
      assumptions: ['Two layers is the working limit for a store that has to be inspected and for bags that have to be lifted by hand. Higher stacks compact the lower bags, trap heat in the middle and cannot be inspected.',
        'Cross-stack the layers: a stack of columns falls, a bonded stack does not.',
        'The bags-per-layer figure here is the simple grid fit. A real cross-stacked pattern alternates orientation and may fit one fewer bag per layer, which is a price worth paying.'],
      compute: function (v) {
        var fitA = Math.floor(v.pl / v.bl) * Math.floor(v.pw / v.bw);
        var fitB = Math.floor(v.pl / v.bw) * Math.floor(v.pw / v.bl);
        var per = Math.max(fitA, fitB), total = per * v.layers, mass = total * v.mb;
        var load = mass / (v.pl * v.pw), height = v.layers * v.bh;
        return { out: [['Bags per layer', per, ''], ['Bags on the pallet', total, ''], ['Mass on the pallet', mass, 'kg'],
          ['Floor loading', load, 'kg/m²'], ['Stack height above the deck', height, 'm']],
          work: ['grid fit along the length = ' + fitA + ' bags, across = ' + fitB + ' bags, so ' + per + ' per layer',
            'bags = per layer × layers = ' + per + ' × ' + v.layers + ' = ' + total,
            'mass = ' + total + ' × ' + v.mb + ' = ' + r(mass) + ' kg',
            'floor loading = mass / pallet area = ' + r(mass) + ' / ' + r(v.pl * v.pw) + ' = ' + r(load) + ' kg/m²'] };
      },
      cases: [{ in: { pl: 1.2, pw: 1.0, bl: 0.9, bw: 0.5, bh: 0.18, layers: 2, mb: 50 }, expect: { 'Bags per layer': 2, 'Mass on the pallet': 200, 'Floor loading': 166.66666666666666 }, tol: 1e-9 }] },

    { id: 'gs-cost', title: 'Storage cost per tonne per year', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('cap', 'Capital cost of the store, in your own currency', '', 0, 1e9, 1000, { gt: true }),
        I('life', 'Expected life', 'years', 1, 50, 10, { gt: true }),
        I('ops', 'Operating cost per year: energy, labour, repairs', '', 0, 1e9, 60),
        I('t', 'Grain stored per year', 't', 0, 100000, 5, { gt: true }),
        I('loss', 'Storage loss avoided, as a share of the crop', '%', 0, 50, 8)],
      assumptions: ['Straight-line depreciation with no interest: a deliberately simple model. If you borrow for the store, add the interest yourself.',
        'This calculator holds no prices. Every money figure is one you enter, in whatever currency you use.',
        'The loss avoided is the reason the store exists. Compare the cost per tonne with the value of the grain the store saves, not with the cost of doing nothing.'],
      compute: function (v) {
        var dep = v.cap / v.life, annual = dep + v.ops, perT = annual / v.t, saved = v.t * v.loss / 100;
        return { out: [['Depreciation per year', dep, ''], ['Total cost per year', annual, ''], ['Cost per tonne per year', perT, '/t'],
          ['Grain saved per year at that loss rate', saved, 't'], ['Cost per tonne of grain saved', saved > 0 ? annual / saved : 0, '/t']],
          work: ['depreciation = capital / life = ' + v.cap + ' / ' + v.life + ' = ' + r(dep) + ' per year',
            'annual cost = depreciation + operating = ' + r(dep) + ' + ' + v.ops + ' = ' + r(annual),
            'cost per tonne = ' + r(annual) + ' / ' + v.t + ' = ' + r(perT),
            'grain saved = ' + v.t + ' × ' + v.loss + ' % = ' + r(saved) + ' t, so the store costs ' + (saved > 0 ? r(annual / saved) : '—') + ' per tonne saved'] };
      },
      cases: [{ in: { cap: 1000, life: 10, ops: 60, t: 5, loss: 8 }, expect: { 'Depreciation per year': 100, 'Total cost per year': 160, 'Cost per tonne per year': 32, 'Grain saved per year at that loss rate': 0.4 }, tol: 1e-9 }] },

    { id: 'gs-storage-time', title: 'Allowable storage time consumed', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('ast', 'Allowable storage time at this moisture and temperature, from a published table for your grain', 'days', 0, 2000, 120, { gt: true }),
        I('days', 'Days already held at this condition', 'days', 0, 2000, 30),
        I('ast2', 'Allowable storage time at the next condition', 'days', 0, 2000, 60, { gt: true }),
        I('days2', 'Days held at that condition', 'days', 0, 2000, 15)],
      assumptions: ['Allowable storage time comes from published deterioration data for a specific grain, moisture and temperature. This calculator does not contain those tables: you supply the figures from a source for your grain, and the calculator does the bookkeeping.',
        'Deterioration accumulates: time spent at a warm, wet condition is not recovered by cooling afterwards. Adding the fractions consumed is the standard way to account for that, and it is an approximation.',
        'The result is a fraction of storage life consumed, not a date on which the grain spoils. Real stores have gradients, varied history and damaged grain, all of which shorten it.'],
      compute: function (v) {
        var f1 = v.days / v.ast, f2 = v.days2 / v.ast2, tot = f1 + f2, left = Math.max(0, (1 - tot) * v.ast2);
        return { out: [['Fraction consumed at the first condition', f1 * 100, '%'], ['Fraction consumed at the second condition', f2 * 100, '%'],
          ['Total storage life consumed', tot * 100, '%'], ['Days remaining if conditions stay at the second', left, 'days']],
          work: ['fraction 1 = days / AST = ' + v.days + ' / ' + v.ast + ' = ' + r(f1 * 100) + ' %',
            'fraction 2 = ' + v.days2 + ' / ' + v.ast2 + ' = ' + r(f2 * 100) + ' %',
            'total consumed = ' + r(tot * 100) + ' %',
            'remaining at the second condition = (1 − ' + r(tot) + ') × ' + v.ast2 + ' = ' + r(left) + ' days',
            tot >= 1 ? 'the budget is already spent: this grain should be moved, cooled, dried or sold' : 'keep the record: the next warm spell spends this budget faster'] };
      },
      cases: [{ in: { ast: 120, days: 30, ast2: 60, days2: 15 }, expect: { 'Total storage life consumed': 50, 'Days remaining if conditions stay at the second': 30 }, tol: 1e-9 }] },

    { id: 'gs-temp-trend', title: 'Hot spot detection against the string', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('s', 'This sensor reading', '°C', -30, 70, 29, { gt: true }), I('mean', 'Mean of the working sensors on the string', '°C', -30, 70, 25, { gt: true }),
        I('band', 'Alarm band above the string mean', '°C', 0.5, 20, 3, { gt: true }),
        I('prev', 'Previous slow average for this sensor', '°C', -30, 70, 25),
        I('alpha', 'Smoothing factor for the slow average', '', 0, 1, 0.1, { gt: true })],
      assumptions: ['Grain cools and warms with the season, so an absolute temperature threshold either alarms every summer or never alarms at all. What matters is one sensor rising against its neighbours.',
        'A band of 3 °C is a starting point, not a published figure. Published work puts respiration heating well below that before it is visible, which is exactly why carbon dioxide is the earlier warning.',
        'A rising trend with no neighbour rising is as likely to be a failing sensor as a hot spot. Check the sensor before you move the grain.'],
      compute: function (v) {
        var dev = v.s - v.mean, ema = v.prev + v.alpha * (v.s - v.prev), rise = ema - v.prev;
        return { out: [['Deviation from the string mean', dev, '°C'], ['Updated slow average', ema, '°C'], ['Change in the slow average', rise, '°C'],
          ['Alarm', dev > v.band ? 1 : 0, '1 = alarm']],
          work: ['deviation = sensor − string mean = ' + v.s + ' − ' + v.mean + ' = ' + r(dev) + ' °C',
            'slow average = prev + α (sensor − prev) = ' + v.prev + ' + ' + v.alpha + ' × (' + v.s + ' − ' + v.prev + ') = ' + r(ema) + ' °C',
            'alarm = deviation > band = ' + r(dev) + ' > ' + v.band + ' → ' + (dev > v.band ? 'yes' : 'no')] };
      },
      cases: [{ in: { s: 29, mean: 25, band: 3, prev: 25, alpha: 0.1 }, expect: { 'Deviation from the string mean': 4, 'Updated slow average': 25.4, 'Alarm': 1 }, tol: 1e-9 }] },

    { id: 'gs-wall-pressure', title: 'Silo wall pressure (Janssen)', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('rho', 'Bulk density', 'kg/m³', 200, 1200, 750, { gt: true }), I('D', 'Silo diameter', 'm', 0, 40, 2, { gt: true }),
        I('z', 'Depth below the grain surface', 'm', 0, 40, 2, { gt: true }),
        I('mu', 'Wall friction coefficient', '', 0.05, 1, 0.3, { gt: true }),
        I('K', 'Ratio of lateral to vertical pressure', '', 0.1, 1, 0.4, { gt: true })],
      assumptions: ['Janssen: the grain transfers part of its weight to the wall by friction, so pressure does not grow without limit with depth — it approaches an asymptote. That is why a tall silo does not need a wall proportional to its height.',
        'Janssen describes a filled, static silo. Discharge raises wall pressure well above the filling value, and design codes apply discharge factors to it. This calculator gives the filling case only.',
        'μ and K are properties of your grain against your wall material and have to come from published data for that pair. The defaults here are mid-range values for cereal grain against steel and are not a substitute for measured ones.',
        'This is a teaching calculation. A qualified structural engineer must design and approve any silo that carries grain near people.'],
      compute: function (v) {
        var g = 9.81, R = v.D / 4, gamma = v.rho * g;
        var pv = gamma * R / (v.mu * v.K) * (1 - Math.exp(-v.mu * v.K * v.z / R));
        var ph = pv * v.K, asym = gamma * R / (v.mu * v.K) * v.K;
        var fric = v.mu * ph * Math.PI * v.D * v.z;
        return { out: [['Hydraulic radius A/U', R, 'm'], ['Vertical pressure at this depth', pv, 'Pa'], ['Lateral pressure on the wall', ph, 'Pa'],
          ['Lateral pressure at infinite depth', asym, 'Pa'], ['Wall friction carried over this depth, roughly', fric / 1000, 'kN']],
          work: ['hydraulic radius R = A / U = D / 4 = ' + r(R) + ' m',
            'γ = ρ g = ' + v.rho + ' × 9.81 = ' + r(gamma) + ' N/m³',
            'p_v = γR/(μK) · (1 − exp(−μKz/R)) = ' + r(pv) + ' Pa',
            'p_h = K p_v = ' + v.K + ' × ' + r(pv) + ' = ' + r(ph) + ' Pa',
            'asymptote = γR/μ = ' + r(asym) + ' Pa — the pressure a very deep silo approaches',
            'friction over the wetted wall = μ p_h π D z ≈ ' + r(fric / 1000) + ' kN (an estimate using the pressure at this depth, not an integral)'] };
      },
      cases: [{ in: { rho: 750, D: 2, z: 2, mu: 0.3, K: 0.4 }, expect: { 'Hydraulic radius A/U': 0.5, 'Lateral pressure at infinite depth': 12262.5 }, tol: 1e-9 }] },

    { id: 'gs-volt-drop', title: 'Cable volt drop to a store', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('L', 'One-way cable run', 'm', 0, 2000, 60, { gt: true }), I('I', 'Load current', 'A', 0, 2000, 6, { gt: true }),
        I('A', 'Conductor cross-section', 'mm²', 0, 500, 2.5, { gt: true }),
        I('V', 'Supply voltage', 'V', 1, 1000, 230, { gt: true }),
        I('phase', 'Circuit', '', 0, 1, 0, { choices: [[0, 'Single phase'], [1, 'Three phase']], integer: true }),
        I('rho', 'Conductor resistivity at working temperature', 'Ω·mm²/m', 0.01, 0.1, 0.0195, { gt: true })],
      assumptions: ['Copper at about 70 °C working temperature is 0.0195 Ω·mm²/m; at 20 °C it is 0.0172. Using the cold figure understates the drop in a loaded cable.',
        'Single phase counts both conductors, so the length is doubled. Three phase uses the √3 factor instead.',
        'Motor starting current is several times running current, so a motor that will not start on a long run is usually a volt drop problem. Check the drop at starting current, not just at running current.',
        'Most installation rules limit volt drop to around 5 % for power circuits. The limit that applies to you is the one in your own wiring rules, and the installation is a licensed electrician job.'],
      compute: function (v) {
        var drop = v.phase === 1 ? Math.sqrt(3) * v.L * v.I * v.rho / v.A : 2 * v.L * v.I * v.rho / v.A;
        var pct = drop / v.V * 100, loss = v.phase === 1 ? Math.sqrt(3) * drop * v.I / Math.sqrt(3) : drop * v.I;
        return { out: [['Volt drop', drop, 'V'], ['Volt drop as a percentage', pct, '%'], ['Voltage at the load', v.V - drop, 'V'], ['Power lost in the cable', loss, 'W'],
          ['Within a 5 % limit', pct <= 5 ? 1 : 0, '1 = yes']],
          work: [v.phase === 1 ? 'Vd = √3 · L · I · ρ / A = 1.732 × ' + v.L + ' × ' + v.I + ' × ' + v.rho + ' / ' + v.A + ' = ' + r(drop) + ' V'
            : 'Vd = 2 · L · I · ρ / A = 2 × ' + v.L + ' × ' + v.I + ' × ' + v.rho + ' / ' + v.A + ' = ' + r(drop) + ' V',
            'as a percentage = ' + r(drop) + ' / ' + v.V + ' = ' + r(pct) + ' %',
            'at the load = ' + r(v.V - drop) + ' V',
            'cable loss ≈ ' + r(loss) + ' W, which is heat in the ground and money on the bill'] };
      },
      cases: [{ in: { L: 60, I: 6, A: 2.5, V: 230, phase: 0, rho: 0.0195 }, expect: { 'Volt drop': 5.616, 'Volt drop as a percentage': 2.4417391304347826 }, tol: 1e-9 }] },

    { id: 'gs-loadcell', title: 'Load cell output and resolution', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('cap', 'Capacity of each cell', 'kg', 0, 50000, 2000, { gt: true }), I('n', 'Number of cells', '', 1, 16, 4, { integer: true }),
        I('sens', 'Rated output', 'mV/V', 0, 10, 2, { gt: true }), I('exc', 'Excitation voltage', 'V', 0, 20, 5, { gt: true }),
        I('load', 'Applied load', 'kg', 0, 200000, 10000), I('bits', 'Converter resolution', 'bit', 10, 32, 24, { integer: true }),
        I('gain', 'Amplifier gain', '×', 1, 1000, 128, { gt: true })],
      assumptions: ['Four cells under four legs share the load, so each sees roughly a quarter of it — roughly, because the structure is never perfectly level and the share is never exactly equal.',
        'The converter resolution below is arithmetic, not accuracy. Creep, temperature drift, side loading and the structure itself are all far larger than one code step, and a 24-bit converter does not make a 1 g scale out of a 2 t cell.',
        'A load cell carries vertical load only. Any side load is an error first and a failure later.'],
      compute: function (v) {
        var total = v.cap * v.n, per = v.load / v.n, full = v.sens * v.exc, out = full * (per / v.cap);
        var span = full * v.gain / 1000, steps = Math.pow(2, v.bits), lsb = full / 1000 / steps * v.gain;
        var perKg = total / steps;
        return { out: [['System capacity', total, 'kg'], ['Load per cell', per, 'kg'], ['Output at full scale', full, 'mV'],
          ['Output at this load', out, 'mV'], ['Amplified full-scale span', span, 'V'], ['Mass per code step', perKg, 'kg']],
          work: ['system capacity = ' + v.cap + ' × ' + v.n + ' = ' + r(total) + ' kg',
            'load per cell = ' + v.load + ' / ' + v.n + ' = ' + r(per) + ' kg',
            'full-scale output = sensitivity × excitation = ' + v.sens + ' × ' + v.exc + ' = ' + r(full) + ' mV',
            'output at this load = ' + r(full) + ' × ' + r(per) + '/' + v.cap + ' = ' + r(out) + ' mV',
            'code steps = 2^' + v.bits + ' = ' + steps + ', so mass per step = ' + r(perKg) + ' kg — arithmetic resolution only',
            'one code step at the amplifier input = ' + r(lsb * 1e6) + ' µV'] };
      },
      cases: [{ in: { cap: 2000, n: 4, sens: 2, exc: 5, load: 10000, bits: 24, gain: 128 }, expect: { 'System capacity': 8000, 'Load per cell': 2500, 'Output at full scale': 10, 'Mass per code step': 0.000476837158203125 }, tol: 1e-12 }] },

    { id: 'gs-auger', title: 'Auger throughput and transfer time', version: '1.0.0', group: 'GrainStorage (GSA)',
      inputs: [I('D', 'Flight diameter', 'm', 0, 1, 0.15, { gt: true }), I('d', 'Shaft diameter', 'm', 0, 1, 0.04, { gt: true }),
        I('pitch', 'Flight pitch', 'm', 0, 1, 0.15, { gt: true }), I('rpm', 'Speed', 'rev/min', 0, 2000, 300, { gt: true }),
        I('fill', 'Fill factor', '', 0.05, 1, 0.35, { gt: true }), I('rho', 'Bulk density', 'kg/m³', 200, 1200, 750, { gt: true }),
        I('m', 'Mass to move', 'kg', 0, 1e6, 6000, { gt: true })],
      check: function (v) { return v.d >= v.D ? 'The shaft diameter must be smaller than the flight diameter.' : null; },
      assumptions: ['Fill factor for grain in an inclined auger is commonly 0.3 to 0.45; a steep incline, a worn flight or a choked intake all reduce it. The calculated figure is an upper bound on a real installation.',
        'Faster is not better: auger speed is the main cause of grain breakage in handling, and every transfer adds broken kernels, which are the fines that block aeration later.',
        'Count transfers as well as hours. Grain that goes through four augers has been broken four times.'],
      compute: function (v) {
        var area = Math.PI / 4 * (v.D * v.D - v.d * v.d);
        var vol = area * v.pitch * v.rpm * 60 * v.fill;
        var tph = vol * v.rho / 1000, hours = v.m / 1000 / tph;
        return { out: [['Annular flight area', area, 'm²'], ['Volumetric throughput', vol, 'm³/h'], ['Mass throughput', tph, 't/h'],
          ['Time to move the lot', hours, 'h'], ['Time to move the lot in minutes', hours * 60, 'min']],
          work: ['area = π/4 (D² − d²) = π/4 × (' + v.D + '² − ' + v.d + '²) = ' + r(area) + ' m²',
            'volume per hour = area × pitch × rpm × 60 × fill = ' + r(area) + ' × ' + v.pitch + ' × ' + v.rpm + ' × 60 × ' + v.fill + ' = ' + r(vol) + ' m³/h',
            'mass per hour = ' + r(vol) + ' × ' + v.rho + ' / 1000 = ' + r(tph) + ' t/h',
            'time = ' + v.m + ' kg / ' + r(tph) + ' t/h = ' + r(hours) + ' h = ' + r(hours * 60) + ' min'] };
      },
      cases: [{ in: { D: 0.15, d: 0.04, pitch: 0.15, rpm: 300, fill: 0.35, rho: 750, m: 6000 }, expect: { 'Annular flight area': 0.016414821615006667, 'Mass throughput': 11.634004819635972 }, tol: 1e-9 }] },

    /* ---------------------------------------------------------------- Cocoon sorting (ICS-RSS).
       Every figure these calculators produce is arithmetic on the inputs you give them. None of
       them contains a measured property of a cocoon, a lens, a pump or a model: the architecture
       document labels its own throughput, dimensions and AI figures as proposed, and nothing here
       quietly removes that label. */
    { id: 'ics-takt', title: 'Takt time and theoretical output', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('rate', 'Target rate', 'cocoons/min', 1, 1000, 80, { gt: true }),
        I('stage', 'Time this stage needs', 's', 0, 60, 0.5),
        I('hours', 'Running hours per shift', 'h', 0, 24, 8, { gt: true }),
        I('oee', 'Share of that time actually producing', '%', 1, 100, 100, { gt: true })],
      assumptions: ['Takt is the ceiling, not the output: it is how long each cocoon may take if the machine never stops. The architecture document calls every figure derived from its 80 per minute target theoretical until verified on a real machine, and so does this calculator.',
        'A stage that exceeds the takt sets the machine rate on its own. Everything else then waits, which is why the margin below matters more than the average cycle time.',
        'The availability figure is yours to supply. At 100 % the result is the theoretical maximum and nothing more; a real machine jams, is cleaned, is adjusted and runs out of cocoons.'],
      compute: function (v) {
        var takt = 60 / v.rate, margin = takt - v.stage, a = v.oee / 100;
        var perHour = v.rate * 60 * a, perShift = perHour * v.hours;
        return { out: [['Takt time per cocoon', takt, 's'], ['Spare time in the takt', margin, 's'],
          ['Stage uses this share of the takt', v.stage / takt * 100, '%'],
          ['Theoretical output per hour', perHour, 'cocoons/h'], ['Theoretical output per shift', perShift, 'cocoons'],
          ['Stage fits', margin >= 0 ? 1 : 0, '1 = yes']],
          work: ['takt = 60 / rate = 60 / ' + v.rate + ' = ' + r(takt) + ' s per cocoon',
            'margin = takt − stage = ' + r(takt) + ' − ' + v.stage + ' = ' + r(margin) + ' s',
            margin >= 0 ? 'the stage fits inside the takt, with ' + r(margin / takt * 100) + ' % of it to spare'
              : 'the stage does NOT fit: this stage alone limits the machine to ' + r(60 / v.stage) + ' cocoons per minute',
            'per hour = rate × 60 × availability = ' + v.rate + ' × 60 × ' + a + ' = ' + r(perHour),
            'per shift = ' + r(perHour) + ' × ' + v.hours + ' h = ' + r(perShift) + ' cocoons — theoretical, not measured'] };
      },
      cases: [{ in: { rate: 80, stage: 0.5, hours: 8, oee: 100 }, expect: { 'Takt time per cocoon': 0.75, 'Spare time in the takt': 0.25, 'Theoretical output per hour': 4800, 'Theoretical output per shift': 38400 }, tol: 1e-9 },
        { in: { rate: 80, stage: 0.9, hours: 8, oee: 100 }, expect: { 'Spare time in the takt': -0.15, 'Stage fits': 0 }, tol: 1e-9 }] },

    { id: 'ics-robot-cycle', title: 'Pick-and-place cycle against the takt', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('down', 'Approach and descend to the cocoon', 's', 0, 10, 0.12),
        I('grip', 'Grip and verify the vacuum', 's', 0, 10, 0.06),
        I('move', 'Transfer to the bin', 's', 0, 10, 0.25),
        I('release', 'Release', 's', 0, 10, 0.05),
        I('ret', 'Return to the pick position', 's', 0, 10, 0.22),
        I('rate', 'Target rate', 'cocoons/min', 1, 1000, 80, { gt: true })],
      assumptions: ['These five times are yours to measure or estimate. The architecture gives a robot specification as ranges and no cycle breakdown, so a breakdown printed here as fact would be invented.',
        'The grip-and-verify time is not optional. Starting the transfer on the valve command rather than on a settled vacuum reading is what drops cocoons, and the time it takes is part of the cycle.',
        'One robot at 80 cocoons a minute has 0.75 s for everything. If the honest cycle does not fit, the answer is more pick heads or more robots, not a faster command.'],
      compute: function (v) {
        var cycle = v.down + v.grip + v.move + v.release + v.ret, takt = 60 / v.rate;
        var maxRate = 60 / cycle, heads = Math.ceil(cycle / takt);
        return { out: [['Cycle time', cycle, 's'], ['Takt time', takt, 's'], ['Spare time per cycle', takt - cycle, 's'],
          ['Maximum rate for one head', maxRate, 'cocoons/min'],
          ['Heads or robots needed for the target', heads, ''],
          ['Transfer share of the cycle', v.move / cycle * 100, '%']],
          work: ['cycle = ' + v.down + ' + ' + v.grip + ' + ' + v.move + ' + ' + v.release + ' + ' + v.ret + ' = ' + r(cycle) + ' s',
            'takt = 60 / ' + v.rate + ' = ' + r(takt) + ' s',
            'one head manages 60 / ' + r(cycle) + ' = ' + r(maxRate) + ' cocoons per minute',
            'heads needed = ceil(cycle / takt) = ceil(' + r(cycle / takt) + ') = ' + heads,
            cycle <= takt ? 'one head fits the target with ' + r(takt - cycle) + ' s to spare'
              : 'one head cannot reach the target: it is short by ' + r(cycle - takt) + ' s per cocoon'] };
      },
      cases: [{ in: { down: 0.12, grip: 0.06, move: 0.25, release: 0.05, ret: 0.22, rate: 80 }, expect: { 'Cycle time': 0.7, 'Takt time': 0.75, 'Spare time per cycle': 0.05, 'Maximum rate for one head': 85.71428571428571, 'Heads or robots needed for the target': 1 }, tol: 1e-9 },
        { in: { down: 0.2, grip: 0.1, move: 0.4, release: 0.1, ret: 0.3, rate: 80 }, expect: { 'Cycle time': 1.1, 'Heads or robots needed for the target': 2 }, tol: 1e-9 }] },

    { id: 'ics-belt-speed', title: 'Belt speed from pitch and rate', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('pitch', 'Spacing between cocoons on the belt', 'mm', 1, 2000, 225, { gt: true }),
        I('rate', 'Rate', 'cocoons/min', 1, 1000, 80, { gt: true }),
        I('fov', 'Field of view along the belt', 'mm', 1, 2000, 120, { gt: true }),
        I('texp', 'Exposure time', 'ms', 0.001, 100, 1, { gt: true })],
      assumptions: ['Pitch is set by singulation, not by the belt. Choosing a speed first and hoping the pitch follows is how a machine ends up with two cocoons in one image.',
        'The time in the field of view is the whole budget for triggering, exposing and reading out. If it is shorter than the camera needs, the camera is the constraint and no software change will fix it.',
        'Belt speed is also the blur term: the same travel that makes the rate makes the smear.'],
      compute: function (v) {
        var speed = v.pitch * v.rate / 60, inView = v.fov / speed, travel = speed * v.texp / 1000;
        return { out: [['Belt speed', speed, 'mm/s'], ['Belt speed', speed * 3.6 / 1000, 'km/h'],
          ['Time a cocoon spends in the field of view', inView, 's'],
          ['Images possible per cocoon at this exposure', Math.floor(inView * 1000 / v.texp), ''],
          ['Travel during one exposure', travel, 'mm']],
          work: ['speed = pitch × rate / 60 = ' + v.pitch + ' × ' + v.rate + ' / 60 = ' + r(speed) + ' mm/s',
            'time in view = field of view / speed = ' + v.fov + ' / ' + r(speed) + ' = ' + r(inView) + ' s',
            'travel during one exposure = ' + r(speed) + ' × ' + v.texp + ' ms = ' + r(travel) + ' mm',
            'that travel is what the motion-blur calculator turns into pixels'] };
      },
      cases: [{ in: { pitch: 225, rate: 80, fov: 120, texp: 1 }, expect: { 'Belt speed': 300, 'Time a cocoon spends in the field of view': 0.4, 'Travel during one exposure': 0.3 }, tol: 1e-9 }] },

    { id: 'ics-encoder', title: 'Encoder resolution and count rate', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('ppr', 'Encoder pulses per revolution', 'ppr', 1, 100000, 1000, { gt: true, integer: true }),
        I('quad', 'Quadrature decoding', '×', 1, 4, 4, { integer: true, choices: [[1, 'One edge (×1)'], [2, 'Both edges on one channel (×2)'], [4, 'All four edges (×4)']] }),
        I('D', 'Diameter of the measuring roller', 'mm', 1, 1000, 60, { gt: true }),
        I('speed', 'Belt speed', 'mm/s', 0, 5000, 300, { gt: true }),
        I('lat', 'Latency from trigger to action', 'ms', 0, 1000, 5)],
      assumptions: ['The encoder is the clock of the machine. A cocoon is placed by belt position, not by elapsed time, so anything timed in software drifts with speed, load and temperature.',
        'Counts must be accumulated by a hardware counter. At the default figures an edge arrives every 157 µs, which no sampling loop in a firmware main loop can follow.',
        'Roller diameter is the usual error: it changes with wear, with a crowned surface and with belt tension. Calibrate counts per millimetre against a measured distance rather than trusting the nominal diameter.'],
      compute: function (v) {
        var circ = Math.PI * v.D, counts = v.ppr * v.quad;
        var perMm = counts / circ, mmPer = circ / counts;
        var rate = v.speed * perMm, period = 1e6 / rate;
        var slip = v.speed * v.lat / 1000;
        return { out: [['Roller circumference', circ, 'mm'], ['Counts per revolution after decoding', counts, 'counts'],
          ['Counts per millimetre', perMm, 'counts/mm'], ['Millimetres per count', mmPer, 'mm'],
          ['Count rate at this speed', rate, 'counts/s'], ['Time between counts', period, 'µs'],
          ['Belt travel during the latency', slip, 'mm']],
          work: ['circumference = π × D = π × ' + v.D + ' = ' + r(circ) + ' mm',
            'counts per revolution = ppr × decoding = ' + v.ppr + ' × ' + v.quad + ' = ' + counts,
            'counts per mm = ' + counts + ' / ' + r(circ) + ' = ' + r(perMm),
            'count rate = speed × counts per mm = ' + v.speed + ' × ' + r(perMm) + ' = ' + r(rate) + ' counts/s, one every ' + r(period) + ' µs',
            'during ' + v.lat + ' ms of latency the belt moves ' + r(slip) + ' mm — correct for this from the count, do not ignore it'] };
      },
      cases: [{ in: { ppr: 1000, quad: 4, D: 60, speed: 300, lat: 5 }, expect: { 'Counts per revolution after decoding': 4000, 'Counts per millimetre': 21.220659078919377, 'Count rate at this speed': 6366.197723675813, 'Belt travel during the latency': 1.5 }, tol: 1e-6 }] },

    { id: 'ics-delta-ik', title: 'Delta robot inverse kinematics', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('x', 'Target X', 'mm', -1000, 1000, 120), I('y', 'Target Y', 'mm', -1000, 1000, 0),
        I('z', 'Target Z, negative is below the base', 'mm', -1500, -1, -650),
        I('f', 'Base triangle side', 'mm', 1, 2000, 350, { gt: true }), I('e', 'Platform triangle side', 'mm', 1, 2000, 100, { gt: true }),
        I('rf', 'Upper arm length', 'mm', 1, 2000, 300, { gt: true }), I('re', 'Lower link length', 'mm', 1, 3000, 700, { gt: true })],
      assumptions: ['This is the Clavel closed form: each arm is solved in its own plane by intersecting two circles and taking the elbow-down root. A point either has a solution or it does not, and when it does not, the honest answer is no angle rather than a nearby one.',
        'Reachability is not permission. These angles may lie outside the mechanical limits of a real machine; check them against the joint limits separately, which is what the reach calculator does.',
        'The arithmetic here is exact for the four geometry figures you enter. It says nothing about a real robot, whose geometry differs from its drawing and must be calibrated against measured points.'],
      check: function (v) { return v.z >= 0 ? 'Z must be below the base plane, which means a negative number.' : null; },
      compute: function (v) {
        var T30 = Math.tan(Math.PI / 6);
        function arm(x0, y0, z0) {
          var y1 = -0.5 * T30 * v.f, yy = y0 - 0.5 * T30 * v.e;
          var a = (x0 * x0 + yy * yy + z0 * z0 + v.rf * v.rf - v.re * v.re - y1 * y1) / (2 * z0);
          var b = (y1 - yy) / z0;
          var d = -(a + b * y1) * (a + b * y1) + v.rf * (b * b * v.rf + v.rf);
          if (d < 0) return null;
          var yj = (y1 - a * b - Math.sqrt(d)) / (b * b + 1), zj = a + b * yj;
          return Math.atan2(-zj, y1 - yj) * 180 / Math.PI;
        }
        var c = Math.cos(2 * Math.PI / 3), s = Math.sin(2 * Math.PI / 3);
        var t1 = arm(v.x, v.y, v.z);
        var t2 = arm(v.x * c + v.y * s, v.y * c - v.x * s, v.z);
        var t3 = arm(v.x * c - v.y * s, v.y * c + v.x * s, v.z);
        var ok = t1 !== null && t2 !== null && t3 !== null;
        return { out: [['Solution exists', ok ? 1 : 0, '1 = yes'],
          ['Arm 1 angle', ok ? t1 : 0, '°'], ['Arm 2 angle', ok ? t2 : 0, '°'], ['Arm 3 angle', ok ? t3 : 0, '°'],
          ['Spread between the arms', ok ? Math.max(t1, t2, t3) - Math.min(t1, t2, t3) : 0, '°'],
          ['Distance from the axis', Math.sqrt(v.x * v.x + v.y * v.y), 'mm']],
          work: ok ? ['each arm: intersect a circle of radius rf about its base hinge with a circle of radius re about the platform hinge, in that arm’s plane',
            'arm 2 and arm 3 are the same solution applied to the target rotated by ±120°',
            'arm 1 = ' + r(t1, 10) + '°, arm 2 = ' + r(t2, 10) + '°, arm 3 = ' + r(t3, 10) + '°',
            'spread = ' + r(Math.max(t1, t2, t3) - Math.min(t1, t2, t3)) + '°; on the axis the three are equal by symmetry']
            : ['the discriminant is negative for at least one arm, so this point has no solution for this geometry',
              'that is the correct answer, not an error: the point is out of reach'] };
      },
      cases: [{ in: { x: 0, y: 0, z: -650, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Solution exists': 1, 'Arm 1 angle': 10.384741262998693, 'Arm 2 angle': 10.384741262998693, 'Arm 3 angle': 10.384741262998693, 'Spread between the arms': 0 }, tol: 1e-9 },
        { in: { x: 120, y: 0, z: -650, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Arm 1 angle': 12.495849792877765, 'Arm 2 angle': 1.184174088355282, 'Arm 3 angle': 23.283402718539914 }, tol: 1e-9 },
        { in: { x: 0, y: 0, z: -1200, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Solution exists': 0 }, tol: 1e-9 }] },

    { id: 'ics-delta-fk', title: 'Delta robot forward kinematics', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('t1', 'Arm 1 angle', '°', -90, 150, 0), I('t2', 'Arm 2 angle', '°', -90, 150, 0), I('t3', 'Arm 3 angle', '°', -90, 150, 0),
        I('f', 'Base triangle side', 'mm', 1, 2000, 350, { gt: true }), I('e', 'Platform triangle side', 'mm', 1, 2000, 100, { gt: true }),
        I('rf', 'Upper arm length', 'mm', 1, 2000, 300, { gt: true }), I('re', 'Lower link length', 'mm', 1, 3000, 700, { gt: true })],
      assumptions: ['The platform centre is the intersection of three spheres of radius re centred on the three elbow positions. Two intersections exist and the lower one is the physical platform; this calculator returns that root.',
        'Equal angles put the platform on the axis. If your three angles are equal and the result is not on the axis, the geometry figures do not describe a symmetric machine.',
        'Running this on the output of the inverse kinematics is the round-trip test. The reference implementation behind this site worst-cases at 1.7 × 10⁻¹³ mm in 64-bit arithmetic; a much larger error means precision, not geometry.'],
      compute: function (v) {
        var T30 = Math.tan(Math.PI / 6), S3 = Math.sqrt(3);
        var t = 0.5 * T30 * (v.f - v.e);
        var d1 = v.t1 * Math.PI / 180, d2 = v.t2 * Math.PI / 180, d3 = v.t3 * Math.PI / 180;
        var y1 = -(t + v.rf * Math.cos(d1)), z1 = -v.rf * Math.sin(d1);
        var y2 = (t + v.rf * Math.cos(d2)) * 0.5, x2 = y2 * S3, z2 = -v.rf * Math.sin(d2);
        var y3 = (t + v.rf * Math.cos(d3)) * 0.5, x3 = -y3 * S3, z3 = -v.rf * Math.sin(d3);
        var dnm = (y2 - y1) * x3 - (y3 - y1) * x2;
        var w1 = y1 * y1 + z1 * z1, w2 = x2 * x2 + y2 * y2 + z2 * z2, w3 = x3 * x3 + y3 * y3 + z3 * z3;
        var a1 = (z2 - z1) * (y3 - y1) - (z3 - z1) * (y2 - y1);
        var b1 = -((w2 - w1) * (y3 - y1) - (w3 - w1) * (y2 - y1)) / 2;
        var a2 = -(z2 - z1) * x3 + (z3 - z1) * x2;
        var b2 = ((w2 - w1) * x3 - (w3 - w1) * x2) / 2;
        var aa = a1 * a1 + a2 * a2 + dnm * dnm;
        var bb = 2 * (a1 * b1 + a2 * (b2 - y1 * dnm) - z1 * dnm * dnm);
        var cc = (b2 - y1 * dnm) * (b2 - y1 * dnm) + b1 * b1 + dnm * dnm * (z1 * z1 - v.re * v.re);
        var dd = bb * bb - 4 * aa * cc;
        if (dd < 0) {
          return { out: [['Solution exists', 0, '1 = yes'], ['Platform X', 0, 'mm'], ['Platform Y', 0, 'mm'], ['Platform Z', 0, 'mm'], ['Distance from the axis', 0, 'mm']],
            work: ['the three spheres do not meet: these three angles are not a pose this geometry can take',
              'that is the correct answer rather than an error'] };
        }
        var z = -0.5 * (bb + Math.sqrt(dd)) / aa, x = (a1 * z + b1) / dnm, y = (a2 * z + b2) / dnm;
        return { out: [['Solution exists', 1, '1 = yes'], ['Platform X', x, 'mm'], ['Platform Y', y, 'mm'], ['Platform Z', z, 'mm'],
          ['Distance from the axis', Math.sqrt(x * x + y * y), 'mm']],
          work: ['elbow positions follow from the three angles and the base geometry',
            'the platform centre is where three spheres of radius re = ' + v.re + ' mm meet',
            'lower root taken: X = ' + r(x, 10) + ', Y = ' + r(y, 10) + ', Z = ' + r(z, 10) + ' mm',
            'feed these back through the inverse kinematics to see the round-trip error for yourself'] };
      },
      cases: [{ in: { t1: 0, t2: 0, t3: 0, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Solution exists': 1, 'Platform X': 0, 'Platform Y': 0, 'Platform Z': -592.8662551347014 }, tol: 1e-9 },
        { in: { t1: -10, t2: -10, t3: -10, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Platform Z': -543.608553351456 }, tol: 1e-9 }] },

    { id: 'ics-delta-reach', title: 'Delta workspace: is this point usable?', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('x', 'Target X', 'mm', -1000, 1000, 150), I('y', 'Target Y', 'mm', -1000, 1000, 0),
        I('z', 'Target Z', 'mm', -1500, -1, -700),
        I('min', 'Minimum joint angle', '°', -90, 90, -30), I('max', 'Maximum joint angle', '°', 0, 150, 90),
        I('f', 'Base triangle side', 'mm', 1, 2000, 350, { gt: true }), I('e', 'Platform triangle side', 'mm', 1, 2000, 100, { gt: true }),
        I('rf', 'Upper arm length', 'mm', 1, 2000, 300, { gt: true }), I('re', 'Lower link length', 'mm', 1, 3000, 700, { gt: true })],
      assumptions: ['Two separate gates: the kinematics must have a solution, and every joint angle must lie inside the mechanical limits. A point can pass the first and fail the second, and the two failures are fixed differently.',
        'A usable region is not the same as a reachable one. Near the workspace edge the same joint error becomes a much larger tool error, so keep the working region inside the boundary rather than on it.',
        'Checking the endpoints of a move is not checking the move. The path between two permitted points can leave the permitted region, and this calculator tests one point at a time.'],
      check: function (v) { return v.min >= v.max ? 'The minimum joint angle must be below the maximum.' : (v.z >= 0 ? 'Z must be negative: below the base plane.' : null); },
      compute: function (v) {
        var T30 = Math.tan(Math.PI / 6);
        function arm(x0, y0, z0) {
          var y1 = -0.5 * T30 * v.f, yy = y0 - 0.5 * T30 * v.e;
          var a = (x0 * x0 + yy * yy + z0 * z0 + v.rf * v.rf - v.re * v.re - y1 * y1) / (2 * z0);
          var b = (y1 - yy) / z0;
          var d = -(a + b * y1) * (a + b * y1) + v.rf * (b * b * v.rf + v.rf);
          if (d < 0) return null;
          var yj = (y1 - a * b - Math.sqrt(d)) / (b * b + 1);
          return Math.atan2(-(a + b * yj), y1 - yj) * 180 / Math.PI;
        }
        var c = Math.cos(2 * Math.PI / 3), s = Math.sin(2 * Math.PI / 3);
        var th = [arm(v.x, v.y, v.z), arm(v.x * c + v.y * s, v.y * c - v.x * s, v.z), arm(v.x * c - v.y * s, v.y * c + v.x * s, v.z)];
        var solved = th.every(function (t) { return t !== null; });
        var inside = solved && th.every(function (t) { return t >= v.min && t <= v.max; });
        var worst = solved ? Math.min.apply(null, th.map(function (t) { return Math.min(t - v.min, v.max - t); })) : 0;
        return { out: [['Kinematics has a solution', solved ? 1 : 0, '1 = yes'],
          ['Inside the joint limits', inside ? 1 : 0, '1 = yes'],
          ['Point is usable', inside ? 1 : 0, '1 = yes'],
          ['Smallest margin to a limit', worst, '°'],
          ['Largest arm angle', solved ? Math.max.apply(null, th) : 0, '°'],
          ['Smallest arm angle', solved ? Math.min.apply(null, th) : 0, '°']],
          work: [solved ? 'all three arms have a solution at this point' : 'at least one arm has no solution: the point is out of reach for this geometry',
            solved ? 'angles: ' + th.map(function (t) { return r(t); }).join('°, ') + '°' : 'no angles to report',
            solved ? (inside ? 'all three lie inside ' + v.min + '° to ' + v.max + '°, with ' + r(worst) + '° to spare at the tightest'
              : 'at least one angle is outside the limits: reachable, not permitted') : 'joint limits not reached as a question',
            'check the path as well as the point: a permitted start and a permitted end do not make a permitted move'] };
      },
      cases: [{ in: { x: 150, y: 0, z: -700, min: -30, max: 90, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Kinematics has a solution': 1, 'Point is usable': 1 }, tol: 1e-9 },
        { in: { x: 0, y: 0, z: -1200, min: -30, max: 90, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Kinematics has a solution': 0, 'Point is usable': 0 }, tol: 1e-9 },
        { in: { x: 0, y: 0, z: -650, min: 20, max: 90, f: 350, e: 100, rf: 300, re: 700 }, expect: { 'Kinematics has a solution': 1, 'Inside the joint limits': 0 }, tol: 1e-9 }] },

    { id: 'ics-vacuum-force', title: 'Vacuum gripper holding force', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('d', 'Sealing diameter of the cup', 'mm', 1, 200, 20, { gt: true }),
        I('dp', 'Vacuum level below atmosphere', 'kPa', 1, 100, 40, { gt: true }),
        I('m', 'Mass of the cocoon', 'g', 0.1, 5000, 2, { gt: true }),
        I('a', 'Peak acceleration during the move', 'm/s²', 0, 200, 20),
        I('sf', 'Safety factor', '×', 1, 10, 4, { gt: true })],
      assumptions: ['Force is pressure difference times sealing area, and the sealing area is the area actually sealed — not the cup’s outside diameter. A textured cocoon shell seals over less than you measure with callipers.',
        'The required force is weight plus the inertia of the move. A gripper sized for a stationary 2 g cocoon will drop it during a 0.25 s transfer.',
        'A safety factor of 2 to 4 is the usual range for vacuum handling, and higher for a porous or irregular product. This is a design margin, not a measurement, and the architecture does not specify one.'],
      compute: function (v) {
        var area = Math.PI / 4 * Math.pow(v.d / 1000, 2);
        var force = v.dp * 1000 * area;
        var need = v.m / 1000 * (9.81 + v.a) * v.sf;
        var hold = force / (9.81 * v.sf);
        return { out: [['Sealing area', area * 1e6, 'mm²'], ['Theoretical holding force', force, 'N'],
          ['Force the move actually needs', need, 'N'], ['Margin', force - need, 'N'],
          ['Mass this cup could hold at this safety factor', hold * 1000, 'g'],
          ['Adequate', force >= need ? 1 : 0, '1 = yes']],
          work: ['area = π/4 × d² = π/4 × (' + v.d + ' mm)² = ' + r(area * 1e6) + ' mm²',
            'force = Δp × A = ' + v.dp + ' kPa × ' + r(area * 1e6) + ' mm² = ' + r(force) + ' N',
            'required = m (g + a) × safety factor = ' + v.m + ' g × (9.81 + ' + v.a + ') × ' + v.sf + ' = ' + r(need) + ' N',
            force >= need ? 'the cup has ' + r(force - need) + ' N in hand' : 'the cup is short by ' + r(need - force) + ' N: increase the sealed area before increasing the vacuum',
            'the gripper still has to prove it is holding: a measured, settled vacuum level, not a valve command'] };
      },
      cases: [{ in: { d: 20, dp: 40, m: 2, a: 20, sf: 4 }, expect: { 'Sealing area': 314.1592653589793, 'Theoretical holding force': 12.566370614359172, 'Force the move actually needs': 0.23848, 'Adequate': 1 }, tol: 1e-6 }] },

    { id: 'ics-vacuum-evac', title: 'Evacuation time for the gripper volume', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('V', 'Volume to evacuate: cup, fitting and hose', 'cm³', 0.1, 10000, 12, { gt: true }),
        I('Q', 'Pump or ejector flow at this vacuum', 'L/min', 0.1, 1000, 15, { gt: true }),
        I('target', 'Target vacuum below atmosphere', 'kPa', 1, 99, 40, { gt: true }),
        I('takt', 'Time available in the cycle', 's', 0.01, 60, 0.06, { gt: true })],
      assumptions: ['An ideal pump removes a fixed volume per unit time, so pressure falls exponentially and the time is (V/Q)·ln(p₀/p). Real ejectors fall short of this as the vacuum deepens, which is why the flow you enter must be the flow at the working vacuum and not the free-air figure on the datasheet.',
        'Hose volume dominates. A long hose to a remote ejector can hold several times the cup volume, and it is evacuated on every pick.',
        'This is the time to reach the level, not the time to prove it. The settling and verification time in the cycle calculator is on top of this.'],
      compute: function (v) {
        var p0 = 101.325, p = p0 - v.target;
        var Vl = v.V / 1000, Qs = v.Q / 60;
        var t = (Vl / Qs) * Math.log(p0 / p);
        return { out: [['Absolute pressure at the target', p, 'kPa'], ['Volume', Vl, 'L'],
          ['Flow', Qs, 'L/s'], ['Evacuation time', t, 's'], ['Evacuation time', t * 1000, 'ms'],
          ['Share of the available time', t / v.takt * 100, '%'],
          ['Fits the cycle', t <= v.takt ? 1 : 0, '1 = yes']],
          work: ['absolute pressure = 101.325 − ' + v.target + ' = ' + r(p) + ' kPa',
            't = (V / Q) · ln(p₀ / p) = (' + r(Vl) + ' L / ' + r(Qs) + ' L/s) × ln(101.325 / ' + r(p) + ') = ' + r(t) + ' s',
            'that is ' + r(t * 1000) + ' ms of the ' + v.takt + ' s available',
            t <= v.takt ? 'it fits, with ' + r((v.takt - t) * 1000) + ' ms left for settling and verification'
              : 'it does not fit: reduce the hose volume before buying a larger ejector'] };
      },
      cases: [{ in: { V: 12, Q: 15, target: 40, takt: 0.06 }, expect: { 'Absolute pressure at the target': 61.325, 'Volume': 0.012, 'Flow': 0.25, 'Evacuation time': 0.024103117386046537 }, tol: 1e-6 }] },

    { id: 'ics-lens', title: 'Lens focal length for a field of view', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('S', 'Sensor dimension along this axis', 'mm', 0.1, 100, 7.1, { gt: true }),
        I('wd', 'Working distance', 'mm', 1, 5000, 300, { gt: true }),
        I('fov', 'Field of view wanted along the same axis', 'mm', 1, 5000, 120, { gt: true }),
        I('px', 'Pixels along that axis', 'px', 16, 20000, 1920, { gt: true, integer: true })],
      assumptions: ['The thin-lens relation fl = S × WD / FOV is close enough to choose a lens with and wrong in detail: it ignores the principal-plane offset, so for a short working distance the real lens sits a little further out than the arithmetic says.',
        'Pick the nearest standard focal length available, then recompute the field of view it actually gives. A 25 mm lens is a real thing; a 17.75 mm lens is not.',
        'Sensor dimension means the active dimension along the axis you care about, not the diagonal and not the marketing format.'],
      compute: function (v) {
        var fl = v.S * v.wd / v.fov, m = v.S / v.fov, mpp = v.fov / v.px;
        var stds = [4, 6, 8, 12, 16, 25, 35, 50, 75, 100];
        var pick = stds.reduce(function (best, s) { return Math.abs(s - fl) < Math.abs(best - fl) ? s : best; }, stds[0]);
        var fovAt = v.S * v.wd / pick;
        return { out: [['Focal length needed', fl, 'mm'], ['Nearest standard focal length', pick, 'mm'],
          ['Field of view with that lens', fovAt, 'mm'], ['Magnification', m, '×'],
          ['Millimetres per pixel', mpp, 'mm/px'], ['Millimetres per pixel with the standard lens', fovAt / v.px, 'mm/px']],
          work: ['fl = S × WD / FOV = ' + v.S + ' × ' + v.wd + ' / ' + v.fov + ' = ' + r(fl) + ' mm',
            'nearest standard lens = ' + pick + ' mm, which gives a field of view of ' + r(fovAt) + ' mm at this distance',
            'magnification = S / FOV = ' + r(m) + '×',
            'scale = FOV / pixels = ' + v.fov + ' / ' + v.px + ' = ' + r(mpp) + ' mm per pixel',
            'check that scale against a measured target before trusting any dimension the vision system reports'] };
      },
      cases: [{ in: { S: 7.1, wd: 300, fov: 120, px: 1920 }, expect: { 'Focal length needed': 17.75, 'Nearest standard focal length': 16, 'Magnification': 0.059166666666666666, 'Millimetres per pixel': 0.0625 }, tol: 1e-9 }] },

    { id: 'ics-mm-per-px', title: 'Millimetres per pixel and feature size', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('fov', 'Field of view along this axis', 'mm', 1, 5000, 120, { gt: true }),
        I('px', 'Pixels along the same axis', 'px', 16, 20000, 1920, { gt: true, integer: true }),
        I('obj', 'Size of the object or feature', 'mm', 0.001, 1000, 35, { gt: true }),
        I('need', 'Pixels you want across the smallest feature', 'px', 1, 500, 10, { gt: true })],
      assumptions: ['Scale is a measurement, not an assumption: photograph a known target at the working distance and count pixels. Every dimension, area and stain fraction the vision system reports inherits this number.',
        'A rule of thumb for reliable detection is several pixels across the smallest feature that matters, and three is usually the floor. One pixel per feature is not detection, it is noise with a name.',
        'This is spatial sampling only. A feature can be well sampled and still invisible because of contrast, blur or depth of field.'],
      compute: function (v) {
        var mpp = v.fov / v.px, pxObj = v.obj / mpp;
        var smallest = v.need * mpp, fovNeeded = v.px * (v.obj / v.need);
        return { out: [['Millimetres per pixel', mpp, 'mm/px'], ['Pixels across the object', pxObj, 'px'],
          ['Smallest feature at your pixel requirement', smallest, 'mm'],
          ['Field of view that would give that on this sensor', fovNeeded, 'mm'],
          ['Pixels per millimetre', 1 / mpp, 'px/mm']],
          work: ['scale = FOV / pixels = ' + v.fov + ' / ' + v.px + ' = ' + r(mpp) + ' mm per pixel',
            'the object covers ' + r(pxObj) + ' pixels along this axis',
            'at ' + v.need + ' pixels per feature the smallest resolvable feature is ' + r(smallest) + ' mm',
            'to resolve a ' + v.obj + ' mm feature at ' + v.need + ' pixels you would need a field of view of ' + r(fovNeeded) + ' mm or narrower'] };
      },
      cases: [{ in: { fov: 120, px: 1920, obj: 35, need: 10 }, expect: { 'Millimetres per pixel': 0.0625, 'Pixels across the object': 560, 'Smallest feature at your pixel requirement': 0.625, 'Pixels per millimetre': 16 }, tol: 1e-9 }] },

    { id: 'ics-motion-blur', title: 'Motion blur on a moving belt', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('v', 'Belt speed', 'mm/s', 0, 5000, 300, { gt: true }),
        I('texp', 'Exposure time', 'ms', 0.001, 100, 1, { gt: true }),
        I('mpp', 'Millimetres per pixel', 'mm/px', 0.0001, 10, 0.0625, { gt: true }),
        I('limit', 'Blur you are willing to accept', 'px', 0.1, 50, 1, { gt: true })],
      assumptions: ['Blur is travel during the exposure divided by the scale. It cannot be removed afterwards: the information was never recorded.',
        'The fix is a shorter exposure, which needs more light, which usually means a strobe. Slowing the belt is the other fix and it costs the throughput the machine exists for.',
        'Sub-pixel blur is not free either — it softens edges that a measurement depends on — but one pixel is a defensible working limit.'],
      compute: function (v) {
        var travel = v.v * v.texp / 1000, blur = travel / v.mpp;
        var maxExp = v.limit * v.mpp / v.v * 1000, maxSpeed = v.limit * v.mpp / (v.texp / 1000);
        return { out: [['Travel during the exposure', travel, 'mm'], ['Blur', blur, 'px'],
          ['Longest exposure at your blur limit', maxExp, 'ms'],
          ['Fastest belt at this exposure and limit', maxSpeed, 'mm/s'],
          ['Within the limit', blur <= v.limit ? 1 : 0, '1 = yes']],
          work: ['travel = v × t = ' + v.v + ' mm/s × ' + v.texp + ' ms = ' + r(travel) + ' mm',
            'blur = travel / scale = ' + r(travel) + ' / ' + v.mpp + ' = ' + r(blur) + ' px',
            'to stay inside ' + v.limit + ' px the exposure must be at most ' + r(maxExp) + ' ms at this speed',
            blur <= v.limit ? 'this combination is inside your limit' : 'this combination is outside your limit by ' + r(blur - v.limit) + ' px: strobe it or slow it'] };
      },
      cases: [{ in: { v: 300, texp: 1, mpp: 0.0625, limit: 1 }, expect: { 'Travel during the exposure': 0.3, 'Blur': 4.8, 'Longest exposure at your blur limit': 0.20833333333333334, 'Within the limit': 0 }, tol: 1e-9 },
        { in: { v: 300, texp: 1, mpp: 0.1104, limit: 3 }, expect: { 'Blur': 2.717391304347826, 'Within the limit': 1 }, tol: 1e-9 }] },

    { id: 'ics-dof', title: 'Depth of field at the inspection station', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('N', 'Aperture f-number', 'f/', 1, 32, 8, { gt: true }),
        I('c', 'Acceptable circle of confusion', 'mm', 0.001, 0.2, 0.005, { gt: true }),
        I('m', 'Magnification', '×', 0.001, 10, 0.0591666667, { gt: true }),
        I('depth', 'Depth of the object you must keep in focus', 'mm', 0.1, 500, 20, { gt: true })],
      assumptions: ['The approximation DOF ≈ 2Nc(1+m)/m² is the standard close-up form. It is an approximation, and at high magnification and small apertures diffraction starts to take back what stopping down gives.',
        'The circle of confusion is yours to choose, and the sensible choice is one or two pixel pitches. A figure borrowed from photography is far too generous for a measurement system.',
        'A cocoon is a three-dimensional object. Keeping its whole depth in focus is what costs aperture, and aperture costs light, which costs exposure, which costs blur.'],
      compute: function (v) {
        var dof = 2 * v.N * v.c * (1 + v.m) / (v.m * v.m);
        var needN = v.depth * v.m * v.m / (2 * v.c * (1 + v.m));
        return { out: [['Depth of field', dof, 'mm'], ['Half either side of focus', dof / 2, 'mm'],
          ['Covers the object depth', dof >= v.depth ? 1 : 0, '1 = yes'],
          ['f-number needed for that depth', needN, 'f/'],
          ['Light cost of going there', Math.pow(needN / v.N, 2), '× the exposure']],
          work: ['DOF ≈ 2 N c (1 + m) / m² = 2 × ' + v.N + ' × ' + v.c + ' × ' + r(1 + v.m) + ' / ' + r(v.m * v.m, 6) + ' = ' + r(dof) + ' mm',
            dof >= v.depth ? 'that covers the ' + v.depth + ' mm object depth' : 'that is short of the ' + v.depth + ' mm object depth',
            'to cover it you would need about f/' + r(needN) + ', which costs ' + r(Math.pow(needN / v.N, 2)) + ' times the exposure',
            'more exposure at the same belt speed means more blur: this is the trade the vision design is actually making'] };
      },
      cases: [{ in: { N: 8, c: 0.005, m: 0.0591666667, depth: 20 }, expect: { 'Depth of field': 24.20472, 'Covers the object depth': 1 }, tol: 1e-4 }] },

    { id: 'ics-strobe', title: 'Strobe duty cycle and average current', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('pw', 'Flash duration', 'µs', 1, 100000, 50, { gt: true }),
        I('rate', 'Flashes per minute', '1/min', 1, 100000, 80, { gt: true }),
        I('ipk', 'Peak LED current', 'A', 0.01, 100, 10, { gt: true }),
        I('icont', 'Continuous current the LED is rated for', 'A', 0.01, 100, 1, { gt: true })],
      assumptions: ['Overdriving an LED far above its continuous rating is normal in strobed machine vision, and it is only safe because the duty cycle is tiny. The manufacturer’s pulsed curve, not this arithmetic, is what permits a given peak.',
        'The failure mode is a stuck strobe: a trigger that stays asserted turns a 10 A pulse into a 10 A continuous current and destroys the array in seconds. Limit the pulse in hardware, not in software.',
        'Average current tells you about heat, not about eye safety. A short, bright pulse is a photobiological hazard regardless of its average.'],
      compute: function (v) {
        var duty = v.pw * 1e-6 * v.rate / 60, avg = v.ipk * duty;
        var over = v.ipk / v.icont, period = 60 / v.rate;
        return { out: [['Duty cycle', duty * 100, '%'], ['Average current', avg, 'A'], ['Average current', avg * 1000, 'mA'],
          ['Peak as a multiple of the continuous rating', over, '×'],
          ['Time between flashes', period, 's'],
          ['Average within the continuous rating', avg <= v.icont ? 1 : 0, '1 = yes']],
          work: ['duty = pulse × rate / 60 = ' + v.pw + ' µs × ' + v.rate + ' / 60 = ' + r(duty * 100, 6) + ' %',
            'average current = peak × duty = ' + v.ipk + ' × ' + r(duty, 6) + ' = ' + r(avg * 1000) + ' mA',
            'the peak is ' + r(over) + '× the continuous rating, which only the pulsed curve can justify',
            'a trigger stuck on puts ' + v.ipk + ' A through the array continuously: limit the pulse width in hardware'] };
      },
      cases: [{ in: { pw: 50, rate: 80, ipk: 10, icont: 1 }, expect: { 'Duty cycle': 0.006666666666666667, 'Average current': 0.0006666666666666666, 'Peak as a multiple of the continuous rating': 10, 'Time between flashes': 0.75 }, tol: 1e-9 }] },

    { id: 'ics-transmission', title: 'Transmission, optical density and the Beer–Lambert product', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('vs', 'Detector voltage with the cocoon in the beam', 'V', -1, 10, 1.2),
        I('vr', 'Detector voltage with the beam clear', 'V', -1, 10, 2.2),
        I('vd', 'Detector voltage with the lamp off', 'V', -1, 10, 0.2),
        I('d', 'Path length through the shell', 'mm', 0.01, 100, 1, { gt: true })],
      assumptions: ['A ratio against a clear reference, with the dark reading subtracted from both, is a measurement. A raw brightness is not: lamp output and detector response both drift, and without the reference the drift is indistinguishable from the sample.',
        'If the reference is not comfortably above the dark reading there is no measurement to report. The honest return in that case is no value, not a number.',
        'Transmission tells you light got through, nothing more. The architecture states explicitly that optical transmission alone is not proof of what is inside a cocoon, and this calculator does not upgrade an indication into a diagnosis.'],
      check: function (v) { return v.vr <= v.vd ? 'The clear-beam reading must be above the dark reading, or there is no measurement to make.' : null; },
      compute: function (v) {
        var den = v.vr - v.vd, T = (v.vs - v.vd) / den;
        var valid = T > 0 && T <= 1.5;
        var od = valid && T > 0 ? -Math.log(T) / Math.LN10 : 0;
        var mud = valid && T > 0 ? -Math.log(T) : 0;
        return { out: [['Transmission T', T, ''], ['Transmission', T * 100, '%'],
          ['Optical density', od, ''], ['Attenuation product µ·d', mud, ''],
          ['Attenuation coefficient µ', mud / v.d, '1/mm'],
          ['Reading is usable', valid ? 1 : 0, '1 = yes']],
          work: ['T = (Vs − Vd) / (Vr − Vd) = (' + v.vs + ' − ' + v.vd + ') / (' + v.vr + ' − ' + v.vd + ') = ' + r(T) + ' = ' + r(T * 100) + ' %',
            valid ? 'OD = −log₁₀ T = ' + r(od) + ', and µ·d = −ln T = ' + r(mud) : 'T is outside the range a real measurement can take: check the dark and reference readings before anything else',
            valid ? 'over a ' + v.d + ' mm path that is µ = ' + r(mud / v.d) + ' per mm, for this wavelength and this shell' : '',
            'a high transmission suggests a thin shell and does not prove one'] };
      },
      cases: [{ in: { vs: 1.2, vr: 2.2, vd: 0.2, d: 1 }, expect: { 'Transmission T': 0.5, 'Transmission': 50, 'Optical density': 0.30102999566398114, 'Attenuation product µ·d': 0.6931471805599453 }, tol: 1e-9 }] },

    { id: 'ics-photocurrent', title: 'Photodiode current from incident power', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('resp', 'Responsivity at this wavelength', 'A/W', 0.01, 1.5, 0.55, { gt: true }),
        I('P', 'Optical power on the detector', 'µW', 0.0001, 100000, 1, { gt: true }),
        I('dark', 'Dark current', 'nA', 0, 10000, 1),
        I('area', 'Active area', 'mm²', 0.01, 1000, 10, { gt: true })],
      assumptions: ['Responsivity is wavelength-dependent. Using the peak figure from a datasheet for light at another wavelength overstates the signal, sometimes by a factor of two.',
        'A larger active area collects more light and brings more junction capacitance with it, and that capacitance is what makes the transimpedance amplifier hard to stabilise. The area is an optical choice and an electrical one at the same time.',
        'Dark current sets the floor in the dark, and it roughly doubles for every 8 to 10 °C. A detector next to a lamp is a detector with a rising floor.'],
      compute: function (v) {
        var i = v.resp * v.P * 1e-6, inA = i * 1e9;
        var ratio = v.dark > 0 ? inA / v.dark : 0;
        var irr = v.P / v.area;
        return { out: [['Photocurrent', i * 1e6, 'µA'], ['Photocurrent', inA, 'nA'],
          ['Signal to dark current ratio', ratio, '×'],
          ['Irradiance on the detector', irr, 'µW/mm²'],
          ['Total current including dark', inA + v.dark, 'nA']],
          work: ['I = ℛ × P = ' + v.resp + ' A/W × ' + v.P + ' µW = ' + r(i * 1e6) + ' µA',
            'that is ' + r(inA) + ' nA against a dark current of ' + v.dark + ' nA, a ratio of ' + r(ratio) + '×',
            'irradiance = ' + v.P + ' µW / ' + v.area + ' mm² = ' + r(irr) + ' µW/mm²',
            'this current is what the transimpedance amplifier has to turn into a voltage'] };
      },
      cases: [{ in: { resp: 0.55, P: 1, dark: 1, area: 10 }, expect: { 'Photocurrent': 0.55, 'Signal to dark current ratio': 550, 'Irradiance on the detector': 0.1 }, tol: 1e-9 }] },

    { id: 'ics-tia', title: 'Transimpedance amplifier gain and bandwidth', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('rf', 'Feedback resistance', 'kΩ', 0.1, 100000, 1000, { gt: true }),
        I('cf', 'Feedback capacitance', 'pF', 0.1, 1000, 2, { gt: true }),
        I('i', 'Photocurrent', 'µA', 0.0001, 10000, 0.55, { gt: true }),
        I('vmax', 'Usable output swing', 'V', 0.1, 50, 3, { gt: true })],
      assumptions: ['The feedback capacitor is not optional. Photodiode capacitance with a large feedback resistor forms a loop that peaks and rings, and the capacitor is what buys the phase margin back. Removing it to gain bandwidth is how a stable amplifier becomes an oscillator.',
        'Stray capacitance across the feedback resistor is comparable to a deliberate 2 pF, so the real corner is usually lower than this arithmetic. Keep the resistor short, elevated and guarded.',
        'Flux residue across a megohm feedback resistor is a resistor you did not design, and it changes with humidity. A clean board is part of the gain specification.'],
      compute: function (v) {
        var R = v.rf * 1000, C = v.cf * 1e-12, I2 = v.i * 1e-6;
        var vout = I2 * R, f = 1 / (2 * Math.PI * R * C), tau = R * C;
        var imax = v.vmax / R;
        return { out: [['Output voltage', vout, 'V'], ['Transimpedance gain', R / 1e6, 'V/µA'],
          ['Bandwidth, −3 dB', f, 'Hz'], ['Time constant', tau * 1e6, 'µs'],
          ['Largest current before the output clips', imax * 1e6, 'µA'],
          ['Output inside the swing', vout <= v.vmax ? 1 : 0, '1 = yes']],
          work: ['Vout = I × Rf = ' + v.i + ' µA × ' + v.rf + ' kΩ = ' + r(vout) + ' V',
            'f−3dB = 1 / (2π Rf Cf) = 1 / (2π × ' + r(R) + ' × ' + v.cf + ' pF) = ' + r(f) + ' Hz',
            'time constant = Rf Cf = ' + r(tau * 1e6) + ' µs, so a step settles in roughly five of those',
            'the output clips at ' + r(imax * 1e6) + ' µA of photocurrent',
            vout <= v.vmax ? 'this current fits the swing' : 'this current clips: reduce the gain or the light, not the capacitor'] };
      },
      cases: [{ in: { rf: 1000, cf: 2, i: 0.55, vmax: 3 }, expect: { 'Output voltage': 0.55, 'Bandwidth, −3 dB': 79577.47154594767, 'Time constant': 2, 'Largest current before the output clips': 3, 'Output inside the swing': 1 }, tol: 1e-6 }] },

    { id: 'ics-confusion', title: 'Classifier confusion matrix: precision, recall and the false pass', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('tp', 'Defects correctly found', '', 0, 1e7, 90, { integer: true }),
        I('fp', 'Good cocoons called defective', '', 0, 1e7, 10, { integer: true }),
        I('fn', 'Defects missed', '', 0, 1e7, 5, { integer: true }),
        I('tn', 'Good cocoons correctly passed', '', 0, 1e7, 895, { integer: true })],
      assumptions: ['These four numbers must come from data the model never saw during training. A confusion matrix on training data describes memory, not performance.',
        'A missed defect and a rejected good cocoon are not equally expensive, and the costs are the customer’s not the engineer’s. Report both rates and let whoever bears the cost choose the threshold.',
        'No figure in this academy is a measured classifier performance. Nothing here has been trained and nothing has been tested, so every number this calculator produces is arithmetic on numbers you supply.'],
      check: function (v) { return (v.tp + v.fp + v.fn + v.tn) === 0 ? 'Enter at least one cocoon.' : null; },
      compute: function (v) {
        var n = v.tp + v.fp + v.fn + v.tn;
        var prec = (v.tp + v.fp) > 0 ? v.tp / (v.tp + v.fp) : 0;
        var rec = (v.tp + v.fn) > 0 ? v.tp / (v.tp + v.fn) : 0;
        var f1 = (prec + rec) > 0 ? 2 * prec * rec / (prec + rec) : 0;
        var acc = n > 0 ? (v.tp + v.tn) / n : 0;
        var missed = (v.tp + v.fn) > 0 ? v.fn / (v.tp + v.fn) : 0;
        var waste = (v.fp + v.tn) > 0 ? v.fp / (v.fp + v.tn) : 0;
        return { out: [['Cocoons in the set', n, ''], ['Precision', prec, ''], ['Recall', rec, ''],
          ['F1', f1, ''], ['Accuracy', acc, ''],
          ['False pass rate: defects missed', missed, ''], ['False reject rate: good cocoons wasted', waste, '']],
          work: ['precision = TP / (TP + FP) = ' + v.tp + ' / ' + (v.tp + v.fp) + ' = ' + r(prec),
            'recall = TP / (TP + FN) = ' + v.tp + ' / ' + (v.tp + v.fn) + ' = ' + r(rec),
            'F1 = 2PR / (P + R) = ' + r(f1),
            'accuracy = ' + (v.tp + v.tn) + ' / ' + n + ' = ' + r(acc) + ' — which hides the rare class, and the rare class is the point',
            'false pass rate = FN / (TP + FN) = ' + r(missed) + ': this is the number a buyer cares about',
            'false reject rate = FP / (FP + TN) = ' + r(waste) + ': this is the number the grower cares about'] };
      },
      cases: [{ in: { tp: 90, fp: 10, fn: 5, tn: 895 }, expect: { 'Cocoons in the set': 1000, 'Precision': 0.9, 'Recall': 0.9473684210526315, 'F1': 0.9230769230769231, 'Accuracy': 0.985, 'False pass rate: defects missed': 0.05263157894736842 }, tol: 1e-9 }] },

    { id: 'ics-recall-ci', title: 'How many cocoons must you test?', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('p', 'Rate you expect to measure, as a fraction', '', 0.001, 0.999, 0.9, { gt: true }),
        I('h', 'Half-width of the interval you want', '', 0.001, 0.5, 0.03, { gt: true }),
        I('conf', 'Confidence level', '%', 50, 99.9, 95, { gt: true }),
        I('prev', 'Share of the set that is the class you are measuring', '', 0.001, 1, 0.1, { gt: true })],
      assumptions: ['The normal approximation n ≈ z²p(1−p)/h² is the textbook figure and it behaves badly near 0 and 1. For a recall of 0.98 use a Wilson or Agresti–Coull interval instead; this calculator gives the normal figure and says so rather than pretending otherwise.',
        'The sample has to contain the class you are measuring. Measuring recall on a rare defect needs enough of that defect, which is why the total below is far larger than the first figure.',
        'A number of samples is not a plan. The samples must be independent, from different batches and sessions, or you have measured one batch very precisely.'],
      compute: function (v) {
        var zs = { 50: 0.674, 80: 1.282, 90: 1.645, 95: 1.96, 98: 2.326, 99: 2.576, 99.9: 3.291 };
        var keys = Object.keys(zs).map(Number);
        var z = zs[keys.reduce(function (b, k) { return Math.abs(k - v.conf) < Math.abs(b - v.conf) ? k : b; }, keys[0])];
        var n = z * z * v.p * (1 - v.p) / (v.h * v.h);
        var need = Math.ceil(n), total = Math.ceil(need / v.prev);
        return { out: [['z for this confidence', z, ''], ['Samples of the class needed', need, ''],
          ['Total cocoons to inspect', total, ''],
          ['Interval you would get from 100 samples of the class', z * Math.sqrt(v.p * (1 - v.p) / 100), '±'],
          ['Unrounded sample size', n, '']],
          work: ['z at about ' + v.conf + ' % confidence = ' + z,
            'n = z² p (1 − p) / h² = ' + z + '² × ' + v.p + ' × ' + r(1 - v.p) + ' / ' + v.h + '² = ' + r(n) + ', so ' + need + ' samples',
            'at a prevalence of ' + v.prev + ' you must inspect about ' + total + ' cocoons to collect them',
            'this is the normal approximation; near 0 or 1 use Wilson or Agresti–Coull, which do not misbehave there'] };
      },
      cases: [{ in: { p: 0.9, h: 0.03, conf: 95, prev: 0.1 }, expect: { 'z for this confidence': 1.96, 'Samples of the class needed': 385, 'Total cocoons to inspect': 3850, 'Unrounded sample size': 384.16 }, tol: 1e-9 }] },

    { id: 'ics-bandwidth', title: 'Camera data rate and storage', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('w', 'Image width', 'px', 16, 20000, 1920, { gt: true, integer: true }),
        I('hgt', 'Image height', 'px', 16, 20000, 1200, { gt: true, integer: true }),
        I('bytes', 'Bytes per pixel', 'B', 1, 8, 1, { integer: true }),
        I('fps', 'Frames per second per camera', '1/s', 0.1, 10000, 30, { gt: true }),
        I('cams', 'Number of cameras', '', 1, 32, 4, { gt: true, integer: true }),
        I('keep', 'Share of images kept', '%', 0, 100, 1)],
      assumptions: ['This is raw sensor data, before compression and before any interface overhead. A link rated for the figure below with nothing to spare is a link that drops frames.',
        'Keeping every image is a storage decision an offline machine cannot afford for long. Keeping the images behind rejects and a sample of the passes is the usual compromise, and it is also what makes a dispute answerable.',
        'Bandwidth is not the only constraint: four cameras at this rate also need the processing to keep up inside the takt, and the processing is usually the first thing to fall behind.'],
      compute: function (v) {
        var perFrame = v.w * v.hgt * v.bytes;
        var bps = perFrame * v.fps * v.cams;
        var kept = bps * v.keep / 100;
        return { out: [['Bytes per frame', perFrame, 'B'], ['Megabytes per frame', perFrame / 1e6, 'MB'],
          ['Total data rate', bps / 1e6, 'MB/s'], ['Total data rate', bps * 8 / 1e6, 'Mbit/s'],
          ['Stored per hour at your keep rate', kept * 3600 / 1e9, 'GB/h'],
          ['Stored per 8-hour shift', kept * 3600 * 8 / 1e9, 'GB']],
          work: ['bytes per frame = ' + v.w + ' × ' + v.hgt + ' × ' + v.bytes + ' = ' + r(perFrame) + ' B',
            'data rate = per frame × fps × cameras = ' + r(perFrame) + ' × ' + v.fps + ' × ' + v.cams + ' = ' + r(bps / 1e6) + ' MB/s',
            'keeping ' + v.keep + ' % of that is ' + r(kept * 3600 / 1e9) + ' GB per hour',
            'over an 8-hour shift that is ' + r(kept * 3600 * 8 / 1e9) + ' GB, on a machine with no cloud to send it to'] };
      },
      cases: [{ in: { w: 1920, hgt: 1200, bytes: 1, fps: 30, cams: 4, keep: 1 }, expect: { 'Bytes per frame': 2304000, 'Total data rate': 276.48, 'Stored per hour at your keep rate': 9.95328 }, tol: 1e-6 }] },

    { id: 'ics-servo-torque', title: 'Servo torque for an acceleration', version: '1.0.0', group: 'Cocoon sorting (ICS)',
      inputs: [I('J', 'Total inertia at the motor shaft', 'kg·m²', 1e-6, 10, 0.0008, { gt: true }),
        I('drpm', 'Speed change', 'rev/min', 1, 20000, 3000, { gt: true }),
        I('t', 'Time to make that change', 's', 0.001, 60, 0.05, { gt: true }),
        I('tf', 'Friction and load torque', 'N·m', 0, 1000, 0.2),
        I('rated', 'Motor continuous torque rating', 'N·m', 0.001, 1000, 2, { gt: true })],
      assumptions: ['Inertia at the motor shaft means everything the motor must accelerate, reflected through the gearing: rotor, coupling, gearbox, arm and payload. Leaving out the arms is the commonest way to undersize a Delta motor, because the arms are most of it.',
        'Peak torque for a short acceleration may exceed the continuous rating, within the motor’s own peak curve and for a limited duty. The continuous rating is what the cycle average must stay under.',
        'A cocoon weighs about 2 g and the arms weigh far more. On this machine the payload is almost never the sizing case; the acceleration is.'],
      compute: function (v) {
        var alpha = 2 * Math.PI * v.drpm / 60 / v.t;
        var ta = v.J * alpha, total = ta + v.tf;
        var ratio = total / v.rated;
        return { out: [['Angular acceleration', alpha, 'rad/s²'], ['Torque to accelerate the inertia', ta, 'N·m'],
          ['Total peak torque', total, 'N·m'], ['Peak as a share of the continuous rating', ratio * 100, '%'],
          ['Power at the end of the ramp', total * 2 * Math.PI * v.drpm / 60, 'W'],
          ['Inside the continuous rating', total <= v.rated ? 1 : 0, '1 = yes']],
          work: ['α = 2π Δn / 60 / t = 2π × ' + v.drpm + ' / 60 / ' + v.t + ' = ' + r(alpha) + ' rad/s²',
            'T = J α = ' + v.J + ' × ' + r(alpha) + ' = ' + r(ta) + ' N·m',
            'plus friction and load = ' + r(total) + ' N·m, which is ' + r(ratio * 100) + ' % of the continuous rating',
            total <= v.rated ? 'inside the continuous rating, so the duty cycle is not the question'
              : 'above the continuous rating: check it against the motor’s peak curve and the duty of your cycle, not against this number alone'] };
      },
      cases: [{ in: { J: 0.0008, drpm: 3000, t: 0.05, tf: 0.2, rated: 2 }, expect: { 'Angular acceleration': 6283.185307179587, 'Torque to accelerate the inertia': 5.02654824574367, 'Total peak torque': 5.22654824574367, 'Inside the continuous rating': 0 }, tol: 1e-9 }] },

    /* ---------------------------------------------------------------- Smart farm (SF-IIMS).
       Twenty-two calculators for the integrated farm information system. Every one of them is
       arithmetic on the inputs you supply: none contains a measured property of any soil, crop,
       animal, pond or pump. The published formulas behind them — Buck for vapour pressure,
       Hargreaves and Samani for reference evapotranspiration, Topp for soil permittivity, Benson
       and Krause for dissolved-oxygen saturation, Hazen-Williams for head loss, Pearson's square
       for a two-ingredient blend — are cited on the academy references tab, and the reference case
       under each calculator was computed by an independent Python implementation before it was
       written here. The site's test suite re-checks every one of those cases on every load.

       What they cannot do is tell you a crop coefficient, a base temperature, a pipe roughness or
       a germination rate for your own farm. Those are local values, and a calculator that supplied
       them would be inventing the only part that matters. */
    { id: 'sf-vpd', title: 'Vapour-pressure deficit, air and leaf', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('T', 'Air temperature', '°C', -20, 60, 25),
        I('RH', 'Relative humidity', '%', 0.1, 100, 60),
        I('Tleaf', 'Leaf temperature', '°C', -20, 60, 23)],
      assumptions: ['Saturation vapour pressure is Buck (1981) equation 4a over water, valid from about −20 to +50 °C. Below freezing the over-ice form is the correct one and this is not it.',
        'The leaf-referred deficit is what the plant experiences, and on a sunny morning a leaf transpiring freely sits below air temperature while one with closed stomata sits above it. The difference between the two columns below is the reason greenhouse control that reads only air humidity under-reacts.',
        'A leaf temperature is a measurement, usually by infrared thermometer. Entering air temperature in both boxes gives you the air-referred figure twice, not a leaf figure.'],
      compute: function (v) {
        function es(t) { return 0.61121 * Math.exp((18.678 - t / 234.5) * (t / (257.14 + t))); }
        var esa = es(v.T), ea = esa * v.RH / 100, vpd = esa - ea, vl = es(v.Tleaf) - ea;
        return { out: [['Saturation vapour pressure at air temperature', esa, 'kPa'],
          ['Actual vapour pressure', ea, 'kPa'],
          ['VPD referred to air', vpd, 'kPa'],
          ['VPD referred to the leaf', vl, 'kPa'],
          ['Leaf figure as a share of the air figure', vpd ? vl / vpd * 100 : 0, '%']],
          work: ['es(T) = 0.61121 · exp((18.678 − T/234.5) · (T/(257.14 + T))) = ' + r(esa) + ' kPa',
            'ea = es(T) · RH/100 = ' + r(esa) + ' × ' + (v.RH / 100) + ' = ' + r(ea) + ' kPa',
            'VPD(air) = es(T) − ea = ' + r(vpd) + ' kPa',
            'VPD(leaf) = es(Tleaf) − ea = ' + r(es(v.Tleaf)) + ' − ' + r(ea) + ' = ' + r(vl) + ' kPa',
            v.Tleaf < v.T ? 'The leaf is cooler than the air, so it sees a SMALLER deficit than the air figure suggests.'
              : v.Tleaf > v.T ? 'The leaf is warmer than the air, so it sees a LARGER deficit than the air figure suggests — the case that damages crops.'
              : 'Leaf and air temperature are equal here, so the two figures agree. On a real sunny day they do not.'] };
      },
      cases: [{ in: { T: 25, RH: 60, Tleaf: 23 }, expect: { 'Saturation vapour pressure at air temperature': 3.168531, 'VPD referred to air': 1.267413, 'VPD referred to the leaf': 0.908729 }, tol: 1e-6 },
        { in: { T: 30, RH: 80, Tleaf: 30 }, expect: { 'VPD referred to air': 0.849025, 'VPD referred to the leaf': 0.849025 }, tol: 1e-6 }] },

    { id: 'sf-dewpoint', title: 'Dew point and the margin to it', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('T', 'Air temperature', '°C', -20, 60, 25),
        I('RH', 'Relative humidity', '%', 0.1, 100, 60),
        I('Tsurf', 'Coldest surface temperature', '°C', -20, 60, 18)],
      assumptions: ['The dew point is Buck equation 4a inverted. It is the temperature at which the air in the house is saturated, and any surface at or below it gets wet.',
        'The coldest surface is usually the glass or the plastic at night, the fruit at dawn, or the inside of an unheated controller enclosure. It is rarely the air sensor, which is the point.',
        'Condensation on a leaf is free water, and free water for a few hours is how most foliar fungal disease starts. The margin below is a disease risk figure, not a comfort figure.'],
      compute: function (v) {
        var g = Math.log(v.RH / 100) + (18.678 - v.T / 234.5) * (v.T / (257.14 + v.T));
        var td = 257.14 * g / (18.678 - g);
        return { out: [['Dew point', td, '°C'], ['Margin of the coldest surface above the dew point', v.Tsurf - td, 'K'],
          ['Condensation expected on that surface', v.Tsurf <= td ? 1 : 0, '1 = yes'],
          ['Depression of the dew point below air temperature', v.T - td, 'K']],
          work: ['γ = ln(RH/100) + (18.678 − T/234.5)·(T/(257.14+T)) = ' + r(g),
            'Td = 257.14 · γ / (18.678 − γ) = ' + r(td) + ' °C',
            'margin = ' + v.Tsurf + ' − ' + r(td) + ' = ' + r(v.Tsurf - td) + ' K',
            v.Tsurf <= td ? 'The surface is at or below the dew point: it is wet, whatever the air sensor reports.'
              : 'The surface is above the dew point by ' + r(v.Tsurf - td) + ' K. A margin under about 2 K is not a margin: sensors have error too.'] };
      },
      cases: [{ in: { T: 25, RH: 60, Tsurf: 18 }, expect: { 'Dew point': 16.632699, 'Condensation expected on that surface': 0 }, tol: 1e-6 },
        { in: { T: 25, RH: 60, Tsurf: 15 }, expect: { 'Condensation expected on that surface': 1 }, tol: 1e-9 }] },

    { id: 'sf-eto', title: 'Reference evapotranspiration (Hargreaves)', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('Tmax', 'Daily maximum temperature', '°C', -20, 60, 34),
        I('Tmin', 'Daily minimum temperature', '°C', -30, 50, 20),
        I('lat', 'Latitude (negative south)', '°', -66, 66, 35),
        I('doy', 'Day of year', '—', 1, 366, 196, { integer: true })],
      assumptions: ['Hargreaves and Samani (1985) needs only temperature and the date, which is why it is the method a farm can actually use. FAO-56 Penman-Monteith is more accurate and needs radiation, humidity and wind that most farms do not measure.',
        'Extraterrestrial radiation Ra is computed from latitude and day of year by FAO-56 equations 21 to 25. It is astronomy, not weather: it is the same every year and carries no uncertainty worth stating.',
        'The temperature range stands in for radiation and humidity, so the method is poorest where that substitution is poorest: humid coasts, and places where a sea breeze compresses the range. Expect 10 to 15 per cent error against Penman-Monteith, and more in those places.'],
      check: function (v) { return v.Tmax < v.Tmin ? 'The maximum temperature must not be below the minimum.' : null; },
      compute: function (v) {
        var phi = v.lat * Math.PI / 180;
        var dr = 1 + 0.033 * Math.cos(2 * Math.PI * v.doy / 365);
        var dec = 0.409 * Math.sin(2 * Math.PI * v.doy / 365 - 1.39);
        var x = Math.max(-1, Math.min(1, -Math.tan(phi) * Math.tan(dec)));
        var ws = Math.acos(x);
        var ra = (24 * 60 / Math.PI) * 0.0820 * dr * (ws * Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.sin(ws));
        var ramm = ra * 0.408, tmean = (v.Tmax + v.Tmin) / 2;
        var eto = 0.0023 * ramm * (tmean + 17.8) * Math.sqrt(Math.max(0, v.Tmax - v.Tmin));
        return { out: [['Extraterrestrial radiation Ra', ra, 'MJ/m²/day'], ['Ra as evaporation equivalent', ramm, 'mm/day'],
          ['Daylight hours', ws * 24 / Math.PI, 'h'], ['Mean temperature', tmean, '°C'],
          ['Reference evapotranspiration ETo', eto, 'mm/day'], ['Over a 7-day week', eto * 7, 'mm']],
          work: ['dr = 1 + 0.033·cos(2π·' + v.doy + '/365) = ' + r(dr),
            'δ = 0.409·sin(2π·' + v.doy + '/365 − 1.39) = ' + r(dec) + ' rad',
            'ωs = arccos(−tan φ · tan δ) = ' + r(ws) + ' rad, so ' + r(ws * 24 / Math.PI) + ' daylight hours',
            'Ra = (24·60/π)·0.0820·dr·(ωs·sinφ·sinδ + cosφ·cosδ·sinωs) = ' + r(ra) + ' MJ/m²/day = ' + r(ramm) + ' mm/day',
            'ETo = 0.0023 · Ra · (Tmean + 17.8) · √(Tmax − Tmin) = ' + r(eto) + ' mm/day'] };
      },
      cases: [{ in: { Tmax: 34, Tmin: 20, lat: 35, doy: 196 }, expect: { 'Extraterrestrial radiation Ra': 40.783620, 'Ra as evaporation equivalent': 16.639717, 'Reference evapotranspiration ETo': 6.415283 }, tol: 1e-5 }] },

    { id: 'sf-crop-water', title: 'Crop water requirement and volume', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('eto', 'Reference evapotranspiration ETo', 'mm/day', 0, 25, 6.415283),
        I('kc', 'Crop coefficient Kc', '—', 0.1, 1.5, 1.05, { gt: true }),
        I('area', 'Irrigated area', 'ha', 0, 10000, 2, { gt: true }),
        I('rain', 'Effective rainfall over the period', 'mm', 0, 500, 1.5),
        I('eff', 'System application efficiency', '%', 1, 100, 85, { gt: true })],
      assumptions: ['The crop coefficient is a property of the crop AND its growth stage, and the single most important number here. FAO-56 tables give starting values; local trials give better ones. A Kc copied from a website for the wrong stage will be wrong by 40 per cent.',
        'Effective rainfall is not measured rainfall. It is the part that reaches the root zone and stays there, which in a heavy storm on a dry soil can be less than half of what the gauge caught.',
        'Application efficiency of 85 to 90 per cent is a well-maintained drip system; 70 to 80 per cent a sprinkler; 50 to 60 per cent surface irrigation. A blocked emitter or a leaking lateral is not in this figure and will not announce itself.',
        'One millimetre over one hectare is ten cubic metres. That conversion is where most arithmetic errors in irrigation planning happen.'],
      compute: function (v) {
        var etc = v.eto * v.kc, net = Math.max(0, etc - v.rain), gross = net / (v.eff / 100);
        var vol = gross * v.area * 10;
        return { out: [['Crop evapotranspiration ETc', etc, 'mm/day'], ['Net irrigation requirement', net, 'mm'],
          ['Gross depth to apply', gross, 'mm'], ['Volume for the area', vol, 'm³'],
          ['Water lost to application inefficiency', vol - net * v.area * 10, 'm³'],
          ['Volume per hectare', gross * 10, 'm³/ha']],
          work: ['ETc = ETo · Kc = ' + r(v.eto) + ' × ' + v.kc + ' = ' + r(etc) + ' mm/day',
            'net = ETc − effective rain = ' + r(etc) + ' − ' + v.rain + ' = ' + r(net) + ' mm',
            'gross = net / efficiency = ' + r(net) + ' / ' + (v.eff / 100) + ' = ' + r(gross) + ' mm',
            'volume = gross × area × 10 = ' + r(gross) + ' × ' + v.area + ' × 10 = ' + r(vol) + ' m³',
            net === 0 ? 'Effective rainfall covered the demand for this period: no irrigation is required, and a calendar-driven system would have watered anyway.' : 'Of that volume, ' + r(vol - net * v.area * 10) + ' m³ is the cost of the application efficiency you entered.'] };
      },
      cases: [{ in: { eto: 6.415283, kc: 1.05, area: 2, rain: 1.5, eff: 85 }, expect: { 'Crop evapotranspiration ETc': 6.736047, 'Net irrigation requirement': 5.236047, 'Gross depth to apply': 6.160055, 'Volume for the area': 123.201102 }, tol: 1e-5 },
        { in: { eto: 4, kc: 1, area: 1, rain: 10, eff: 85 }, expect: { 'Net irrigation requirement': 0, 'Volume for the area': 0 }, tol: 1e-9 }] },

    { id: 'sf-drip-runtime', title: 'Drip run time for a required depth', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('depth', 'Gross depth to apply', 'mm', 0, 200, 6, { gt: true }),
        I('row', 'Row spacing', 'm', 0, 20, 1.5, { gt: true }),
        I('emitter', 'Emitter spacing along the row', 'm', 0, 10, 0.4, { gt: true }),
        I('q', 'Emitter flow rate', 'L/h', 0, 100, 2, { gt: true }),
        I('n', 'Emitters per plant', '—', 1, 20, 1, { integer: true })],
      assumptions: ['The depth is spread over the area one emitter serves — row spacing times emitter spacing — not over the whole field. This is why drip run times look long compared with sprinkler ones.',
        'The emitter flow rate is the rated figure at the rated pressure. A pressure-compensating emitter holds it over a range; a non-compensating one does not, and the far end of a long lateral delivers less than the near end.',
        'A clogged emitter delivers nothing and says nothing. Flushing, filtration and a periodic catch-can check are what keep this calculation true.'],
      compute: function (v) {
        var area = v.row * v.emitter, litres = v.depth * area, hours = litres / (v.q * v.n);
        return { out: [['Area served by one emitter', area, 'm²'], ['Litres needed per emitter', litres, 'L'],
          ['Run time', hours, 'h'], ['Run time', hours * 60, 'min'],
          ['Application rate', v.q * v.n / area, 'mm/h']],
          work: ['area = row × emitter spacing = ' + v.row + ' × ' + v.emitter + ' = ' + r(area) + ' m²',
            'litres = depth × area = ' + v.depth + ' mm × ' + r(area) + ' m² = ' + r(litres) + ' L (1 mm over 1 m² is 1 L)',
            'time = litres / (flow × emitters) = ' + r(litres) + ' / ' + (v.q * v.n) + ' = ' + r(hours) + ' h = ' + r(hours * 60) + ' min',
            'application rate = ' + r(v.q * v.n / area) + ' mm/h, which must not exceed the soil’s infiltration rate or the water runs off'] };
      },
      cases: [{ in: { depth: 6, row: 1.5, emitter: 0.4, q: 2, n: 1 }, expect: { 'Area served by one emitter': 0.6, 'Litres needed per emitter': 3.6, 'Run time': 1.8 }, tol: 1e-9 }] },

    { id: 'sf-soil-water', title: 'Available water in the root zone', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('fc', 'Field capacity', '% by weight', 1, 60, 28, { gt: true }),
        I('pwp', 'Permanent wilting point', '% by weight', 0, 40, 13),
        I('bd', 'Bulk density', 'g/cm³', 0.5, 2, 1.35, { gt: true }),
        I('depth', 'Rooting depth', 'cm', 1, 300, 60, { gt: true }),
        I('p', 'Allowable depletion', '%', 1, 100, 50, { gt: true })],
      assumptions: ['Field capacity and wilting point are properties of your soil, measured in a laboratory or estimated from texture. Published values by texture class vary by a third within the same class name, which is the error you inherit by not measuring.',
        'The allowable depletion fraction is a crop and demand property: 0.4 for a shallow-rooted, high-value crop on a hot day, 0.6 for a deep-rooted crop in mild weather. It is the refill point, and it is what turns a soil moisture reading into an irrigation decision.',
        'Bulk density converts percent by weight to depth of water. Getting it wrong scales every figure below in proportion, and a compacted headland has a different bulk density from the middle of the field.'],
      check: function (v) { return v.pwp >= v.fc ? 'The wilting point must be below field capacity.' : null; },
      compute: function (v) {
        var taw = (v.fc - v.pwp) / 100 * v.bd * v.depth * 10, raw = taw * v.p / 100;
        return { out: [['Total available water TAW', taw, 'mm'], ['Readily available water RAW', raw, 'mm'],
          ['Refill point as depletion', raw, 'mm'], ['Water held per cm of depth', taw / v.depth, 'mm/cm'],
          ['Irrigation interval at 5 mm/day demand', raw / 5, 'days']],
          work: ['TAW = (FC − PWP)/100 × bulk density × depth × 10 = (' + v.fc + ' − ' + v.pwp + ')/100 × ' + v.bd + ' × ' + v.depth + ' × 10 = ' + r(taw) + ' mm',
            'RAW = TAW × p = ' + r(taw) + ' × ' + (v.p / 100) + ' = ' + r(raw) + ' mm',
            'The controller irrigates when depletion reaches RAW, not on a calendar and not when the soil is dry.',
            'At a demand of 5 mm a day that is an interval of about ' + r(raw / 5) + ' days, which is a planning figure and not a schedule.'] };
      },
      cases: [{ in: { fc: 28, pwp: 13, bd: 1.35, depth: 60, p: 50 }, expect: { 'Total available water TAW': 121.5, 'Readily available water RAW': 60.75 }, tol: 1e-9 }] },

    { id: 'sf-topp', title: 'Soil water content from permittivity (Topp)', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('er', 'Relative permittivity', '—', 1, 45, 16, { gt: true })],
      assumptions: ['Topp, Davis and Annan (1980) is a general empirical curve fitted to mineral soils. It is not a calibration, and it is the single most over-trusted equation in agricultural sensing.',
        'In an organic soil, a very fine clay or a saline soil it can be out by ten percentage points, which on a 120 mm root zone is 12 mm of water — more than two days of demand.',
        'A capacitive probe does not measure permittivity directly; it measures something monotonic with it. Converting its raw output to permittivity needs the manufacturer’s curve, and converting permittivity to water content needs this one. Two approximations stack.',
        'The honest use of this equation is as a starting point that a two-point calibration in your own soil then replaces.'],
      compute: function (v) {
        var e = v.er, vwc = (-5.3e-2 + 2.92e-2 * e - 5.5e-4 * e * e + 4.3e-6 * e * e * e) * 100;
        return { out: [['Volumetric water content', vwc, '% v/v'], ['As a fraction', vwc / 100, '—'],
          ['Water in a 60 cm root zone', vwc / 100 * 600, 'mm'],
          ['Inside the fitted range', e >= 3 && e <= 40 ? 1 : 0, '1 = yes']],
          work: ['θ = (−5.3×10⁻² + 2.92×10⁻²·εr − 5.5×10⁻⁴·εr² + 4.3×10⁻⁶·εr³) × 100',
            'θ = (−0.053 + ' + r(2.92e-2 * e) + ' − ' + r(5.5e-4 * e * e) + ' + ' + r(4.3e-6 * e * e * e) + ') × 100 = ' + r(vwc) + ' % v/v',
            'Over a 60 cm root zone that is ' + r(vwc / 100 * 600) + ' mm of water.',
            e < 3 || e > 40 ? 'This permittivity is outside the range the curve was fitted over. The answer is an extrapolation, not a conversion.' : 'This permittivity is inside the range the curve was fitted over, which makes it a usable estimate and still not a calibration.'] };
      },
      cases: [{ in: { er: 16 }, expect: { 'Volumetric water content': 29.101280 }, tol: 1e-6 },
        { in: { er: 25 }, expect: { 'Volumetric water content': 40.043750 }, tol: 1e-6 }] },

    { id: 'sf-fertigation', title: 'Fertigation: mass, stock tank and injector', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('ppm', 'Target nutrient concentration', 'ppm (mg/L)', 0, 2000, 150, { gt: true }),
        I('vol', 'Volume of water to be treated', 'L', 0, 1e7, 1000, { gt: true }),
        I('pct', 'Nutrient content of the product', '%', 0.1, 100, 13, { gt: true }),
        I('stock', 'Stock tank volume', 'L', 0, 10000, 20, { gt: true })],
      assumptions: ['One ppm is one milligram per litre. That identity is the whole calculation and it is where most fertigation errors start.',
        'The nutrient percentage is on the label. For nitrogen in calcium nitrate it is about 15.5 per cent; for potassium in potassium nitrate the label gives K₂O, not K, and converting between them needs a factor of 0.83. Read which one the label states.',
        'Dissolve, do not suspend. A product at 58 g per litre of stock may exceed its solubility in cold water, and an undissolved lump in the bottom of a stock tank delivers nothing and then everything.',
        'Calcium and sulphate, or calcium and phosphate, precipitate in a concentrated stock tank. Two tanks and two injectors, or a precipitate you will find in the filters.'],
      compute: function (v) {
        var ng = v.ppm * v.vol / 1000, fg = ng / (v.pct / 100);
        var spl = fg / v.stock, dil = v.vol / v.stock;
        return { out: [['Nutrient required', ng, 'g'], ['Product required', fg, 'g'],
          ['Product per litre of stock', spl, 'g/L'], ['Injector dilution ratio', dil, ': 1'],
          ['Product required', fg / 1000, 'kg']],
          work: ['nutrient = ppm × volume / 1000 = ' + v.ppm + ' × ' + v.vol + ' / 1000 = ' + r(ng) + ' g',
            'product = nutrient / (content/100) = ' + r(ng) + ' / ' + (v.pct / 100) + ' = ' + r(fg) + ' g',
            'stock strength = ' + r(fg) + ' g / ' + v.stock + ' L = ' + r(spl) + ' g/L',
            'the injector must dilute 1 part stock into ' + r(dil) + ' parts water to deliver it',
            spl > 300 ? 'That stock strength is high enough that solubility must be checked against the product data sheet before mixing.' : 'Check the stock strength against the product’s solubility in the coldest water it will see.'] };
      },
      cases: [{ in: { ppm: 150, vol: 1000, pct: 13, stock: 20 }, expect: { 'Nutrient required': 150, 'Product required': 1153.846154, 'Product per litre of stock': 57.692308, 'Injector dilution ratio': 50 }, tol: 1e-5 }] },

    { id: 'sf-ec-dilution', title: 'Dilution to a target concentration (C₁V₁ = C₂V₂)', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('c1', 'Concentration you have', 'any unit', 0, 1e6, 2.4, { gt: true }),
        I('v1', 'Volume you have', 'L', 0, 1e6, 5, { gt: true }),
        I('c2', 'Concentration you want', 'same unit', 0, 1e6, 1.8, { gt: true })],
      assumptions: ['Both concentrations must be in the same unit. The equation does not care which unit, and it will give a confident wrong answer if one is mS/cm and the other ppm.',
        'Electrical conductivity does not dilute perfectly linearly, because ion mobility changes with concentration. Over the range a nutrient solution uses the error is small; over a tenfold dilution it is not.',
        'EC tells you how much salt is in solution and nothing about which salt. A solution at the right EC can still be short of the nutrient the crop needs and full of the one it does not.'],
      check: function (v) { return v.c2 > v.c1 ? 'You cannot dilute to a stronger concentration than you started with.' : null; },
      compute: function (v) {
        var v2 = v.c1 * v.v1 / v.c2;
        return { out: [['Final volume', v2, 'L'], ['Water to add', v2 - v.v1, 'L'],
          ['Dilution factor', v.c1 / v.c2, '×']],
          work: ['C₁V₁ = C₂V₂, so V₂ = C₁V₁/C₂ = ' + v.c1 + ' × ' + v.v1 + ' / ' + v.c2 + ' = ' + r(v2) + ' L',
            'water to add = ' + r(v2) + ' − ' + v.v1 + ' = ' + r(v2 - v.v1) + ' L',
            'Add the concentrate to the water, not the water to the concentrate, and measure the result rather than trusting it.'] };
      },
      cases: [{ in: { c1: 2.4, v1: 5, c2: 1.8 }, expect: { 'Final volume': 6.666667, 'Water to add': 1.666667 }, tol: 1e-5 }] },

    { id: 'sf-plant-population', title: 'Plant population and seed requirement', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('row', 'Row spacing', 'cm', 1, 500, 75, { gt: true }),
        I('plant', 'Spacing within the row', 'cm', 1, 500, 25, { gt: true }),
        I('area', 'Area', 'ha', 0, 10000, 1.5, { gt: true }),
        I('germ', 'Expected germination', '%', 1, 100, 92, { gt: true }),
        I('n', 'Seeds per station', '—', 1, 10, 1, { integer: true })],
      assumptions: ['Laboratory germination is not field establishment. The figure on the bag was measured in ideal conditions; a cold, wet or crusted seedbed takes a further slice off it, and the gap is why seed rates carry a margin.',
        'This calculation assumes every station that germinates survives to harvest, which no field does. Pests, disease, machinery and weather all take some.',
        'Seed mass per thousand varies by variety and by season, so converting a seed count to kilograms needs the figure from the bag in front of you, not a table.'],
      compute: function (v) {
        var pph = 10000 / ((v.row / 100) * (v.plant / 100));
        var total = pph * v.area, seeds = total * v.n / (v.germ / 100);
        return { out: [['Plants per hectare', pph, 'plants/ha'], ['Plants in total', total, 'plants'],
          ['Seeds required', seeds, 'seeds'], ['Area per plant', (v.row / 100) * (v.plant / 100), 'm²'],
          ['Seeds beyond the plant count', seeds - total * v.n, 'seeds']],
          work: ['area per station = ' + (v.row / 100) + ' m × ' + (v.plant / 100) + ' m = ' + r((v.row / 100) * (v.plant / 100)) + ' m²',
            'plants/ha = 10 000 / ' + r((v.row / 100) * (v.plant / 100)) + ' = ' + r(pph),
            'total plants = ' + r(pph) + ' × ' + v.area + ' ha = ' + r(total),
            'seeds = plants × seeds per station / germination = ' + r(total) + ' × ' + v.n + ' / ' + (v.germ / 100) + ' = ' + r(seeds),
            'The ' + r(seeds - total * v.n) + ' extra seeds are the germination allowance, and they are not a safety margin for a bad seedbed.'] };
      },
      cases: [{ in: { row: 75, plant: 25, area: 1.5, germ: 92, n: 1 }, expect: { 'Plants per hectare': 53333.333333, 'Plants in total': 80000, 'Seeds required': 86956.521739 }, tol: 1e-4 }] },

    { id: 'sf-yield-forecast', title: 'Component yield forecast', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('plants', 'Plants per hectare', 'plants/ha', 1, 1e7, 25000, { gt: true }),
        I('units', 'Harvestable units per plant', '—', 0, 1e4, 30, { gt: true }),
        I('mass', 'Mass per unit', 'g', 0, 1e5, 120, { gt: true }),
        I('loss', 'Post-harvest loss', '%', 0, 100, 12)],
      assumptions: ['A component forecast multiplies three numbers each of which is an average with a wide spread, so the product carries all three spreads. Treat the result as an order of magnitude with a range, never as a figure to sell forward against.',
        'Units per plant and mass per unit trade against each other: a plant carrying more fruit carries smaller fruit. Multiplying the best observed value of each gives a yield nobody has ever harvested.',
        'The post-harvest loss figure is grading, handling and storage. It is not field loss, which has already happened by the time these units were counted.',
        'The honest version of this calculation is done on a measured sample of plants, with the sample size and the spread recorded beside the mean.'],
      compute: function (v) {
        var gross = v.plants * v.units * v.mass / 1000, net = gross * (1 - v.loss / 100);
        return { out: [['Gross yield', gross, 'kg/ha'], ['Net yield after loss', net, 'kg/ha'],
          ['Net yield', net / 1000, 't/ha'], ['Lost to handling and grading', gross - net, 'kg/ha'],
          ['Yield per plant', v.units * v.mass / 1000, 'kg']],
          work: ['gross = plants × units × mass / 1000 = ' + v.plants + ' × ' + v.units + ' × ' + v.mass + ' / 1000 = ' + r(gross) + ' kg/ha',
            'net = gross × (1 − loss) = ' + r(gross) + ' × ' + (1 - v.loss / 100) + ' = ' + r(net) + ' kg/ha = ' + r(net / 1000) + ' t/ha',
            'Each plant carries ' + r(v.units * v.mass / 1000) + ' kg. Check that against a plant you have actually weighed.'] };
      },
      cases: [{ in: { plants: 25000, units: 30, mass: 120, loss: 12 }, expect: { 'Gross yield': 90000, 'Net yield after loss': 79200, 'Net yield': 79.2 }, tol: 1e-6 }] },

    { id: 'sf-gdd', title: 'Growing degree days', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('tmax', 'Daily maximum temperature', '°C', -20, 60, 31),
        I('tmin', 'Daily minimum temperature', '°C', -30, 50, 17),
        I('base', 'Base temperature for the crop', '°C', -5, 25, 10),
        I('cap', 'Upper threshold', '°C', 5, 50, 30)],
      assumptions: ['The base temperature is a crop property: about 10 °C for maize, 0 °C for wheat, 4 °C for potato. Using the wrong base does not shift the answer, it changes the shape of the whole season’s accumulation.',
        'The upper threshold exists because development does not keep accelerating with heat. Above it the plant stops gaining, and a day that reaches 40 °C contributes no more than one that reaches the cap.',
        'This is the simple averaging method, which is the one most published crop-stage tables were built with. More refined methods exist and are not interchangeable with the tables.',
        'Accumulated degree days predict a growth stage far better than a calendar does, which is the whole reason to record them. They do not predict yield.'],
      check: function (v) { return v.cap <= v.base ? 'The upper threshold must be above the base temperature.' : null; },
      compute: function (v) {
        var hi = Math.min(v.tmax, v.cap), lo = Math.min(Math.max(v.tmin, v.base), hi);
        var g = Math.max(0, (hi + lo) / 2 - v.base);
        return { out: [['Growing degree days today', g, '°C·day'], ['Capped maximum used', hi, '°C'],
          ['Floored minimum used', lo, '°C'], ['Uncapped result for comparison', Math.max(0, (v.tmax + Math.max(v.tmin, v.base)) / 2 - v.base), '°C·day'],
          ['Days at this rate to reach 1400 °C·day', g > 0 ? 1400 / g : 0, 'days']],
          work: ['maximum capped at the threshold: min(' + v.tmax + ', ' + v.cap + ') = ' + hi + ' °C',
            'minimum floored at the base: max(' + v.tmin + ', ' + v.base + ') = ' + Math.max(v.tmin, v.base) + ' °C',
            'GDD = (' + hi + ' + ' + lo + ')/2 − ' + v.base + ' = ' + r(g) + ' °C·day',
            v.tmax > v.cap ? 'The cap removed ' + r((v.tmax - v.cap) / 2) + ' °C·day from today. Without it, a heatwave inflates the accumulation and the predicted stage arrives early on paper and not in the field.' : 'The maximum was below the threshold today, so the cap changed nothing.'] };
      },
      cases: [{ in: { tmax: 31, tmin: 17, base: 10, cap: 30 }, expect: { 'Growing degree days today': 13.5, 'Capped maximum used': 30 }, tol: 1e-9 },
        { in: { tmax: 8, tmin: 2, base: 10, cap: 30 }, expect: { 'Growing degree days today': 0 }, tol: 1e-9 }] },

    { id: 'sf-pearson', title: 'Pearson square: two-ingredient feed blend', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('target', 'Target protein in the mix', '%', 0.1, 100, 18, { gt: true }),
        I('a', 'Protein in ingredient A', '%', 0.1, 100, 44, { gt: true }),
        I('b', 'Protein in ingredient B', '%', 0, 100, 9),
        I('total', 'Total mix to make', 'kg', 0, 1e6, 1000, { gt: true })],
      assumptions: ['The Pearson square balances exactly one nutrient. A ration balanced for crude protein can still be wrong on energy, calcium, phosphorus, amino acid profile and fibre, and a diet wrong on those does damage that a protein figure will not show.',
        'The target must lie between the two ingredient values. Outside that range no blend of the two can reach it, and the calculator says so rather than returning a negative quantity.',
        'A real ration for a commercial herd or flock is formulated by a qualified nutritionist with a least-cost program, laboratory analyses of the actual ingredients, and the animals’ stage in front of them. This arithmetic is how the method works, not a ration.'],
      check: function (v) {
        var lo = Math.min(v.a, v.b), hi = Math.max(v.a, v.b);
        return (v.target <= lo || v.target >= hi) ? 'The target must lie strictly between the two ingredient values (' + lo + ' % and ' + hi + ' %).' : null;
      },
      compute: function (v) {
        var pa = Math.abs(v.target - v.b), pb = Math.abs(v.a - v.target), tot = pa + pb;
        var ka = v.total * pa / tot, kb = v.total * pb / tot;
        return { out: [['Parts of ingredient A', pa, 'parts'], ['Parts of ingredient B', pb, 'parts'],
          ['Ingredient A', ka, 'kg'], ['Ingredient B', kb, 'kg'],
          ['Share that is ingredient A', pa / tot * 100, '%'],
          ['Protein in the result (check)', (ka * v.a + kb * v.b) / v.total, '%']],
          work: ['parts of A = |target − B| = |' + v.target + ' − ' + v.b + '| = ' + r(pa),
            'parts of B = |A − target| = |' + v.a + ' − ' + v.target + '| = ' + r(pb),
            'A = total × partsA/(partsA+partsB) = ' + v.total + ' × ' + r(pa) + '/' + r(tot) + ' = ' + r(ka) + ' kg',
            'B = ' + r(kb) + ' kg',
            'check: (' + r(ka) + '×' + v.a + ' + ' + r(kb) + '×' + v.b + ') / ' + v.total + ' = ' + r((ka * v.a + kb * v.b) / v.total) + ' %, which must equal the target'] };
      },
      cases: [{ in: { target: 18, a: 44, b: 9, total: 1000 }, expect: { 'Parts of ingredient A': 9, 'Parts of ingredient B': 26, 'Ingredient A': 257.142857, 'Ingredient B': 742.857143, 'Protein in the result (check)': 18 }, tol: 1e-5 }] },

    { id: 'sf-fcr', title: 'Feed conversion ratio and daily gain', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('feed', 'Feed consumed by the group', 'kg', 0, 1e7, 4200, { gt: true }),
        I('ws', 'Start weight per animal', 'kg', 0, 2000, 1.6, { gt: true }),
        I('we', 'End weight per animal', 'kg', 0, 2000, 2.6, { gt: true }),
        I('days', 'Days in the period', 'days', 1, 2000, 35, { integer: true }),
        I('n', 'Animals in the group', '—', 1, 1e6, 1500, { integer: true })],
      assumptions: ['Feed conversion is only comparable within the same species, the same weight range and the same feed. A broiler FCR of 1.6 and a beef FCR of 6 are not two scores on one scale.',
        'Mortality matters and is not in this arithmetic. Feed eaten by animals that then died is in the numerator and their gain is not in the denominator, which is correct and is also why FCR worsens in a bad batch for reasons other than feeding.',
        'Weigh a sample, not the whole group, and record the sample size. A mean weight from twenty birds out of fifteen hundred has a confidence interval, and FCR differences smaller than that interval are not differences.',
        'Feed wasted on the floor is feed consumed as far as this calculation knows. In many houses it is the largest single term in a poor FCR.'],
      check: function (v) { return v.we <= v.ws ? 'The end weight must be above the start weight.' : null; },
      compute: function (v) {
        var gain = (v.we - v.ws) * v.n, f = v.feed / gain, adg = (v.we - v.ws) * 1000 / v.days;
        return { out: [['Feed conversion ratio', f, 'kg feed / kg gain'], ['Average daily gain', adg, 'g/day'],
          ['Total gain by the group', gain, 'kg'], ['Feed per animal', v.feed / v.n, 'kg'],
          ['Feed per animal per day', v.feed / v.n / v.days, 'kg/day']],
          work: ['gain = (end − start) × animals = (' + v.we + ' − ' + v.ws + ') × ' + v.n + ' = ' + r(gain) + ' kg',
            'FCR = feed / gain = ' + v.feed + ' / ' + r(gain) + ' = ' + r(f),
            'ADG = (end − start) × 1000 / days = ' + r(adg) + ' g/day',
            'Each animal ate ' + r(v.feed / v.n) + ' kg, or ' + r(v.feed / v.n / v.days) + ' kg a day.'] };
      },
      cases: [{ in: { feed: 4200, ws: 1.6, we: 2.6, days: 35, n: 1500 }, expect: { 'Feed conversion ratio': 2.8, 'Average daily gain': 28.571429, 'Total gain by the group': 1500 }, tol: 1e-5 }] },

    { id: 'sf-stocking', title: 'Stocking density and pond capacity', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('n', 'Number of fish', '—', 1, 1e7, 4000, { integer: true }),
        I('mass', 'Average mass', 'g', 0, 1e5, 180, { gt: true }),
        I('vol', 'Water volume', 'm³', 0, 1e6, 120, { gt: true }),
        I('target', 'Target density for this system', 'kg/m³', 0, 500, 15, { gt: true })],
      assumptions: ['The safe density is a property of the SYSTEM, not of the fish: a static pond carries a fraction of what a well-aerated pond carries, and a recirculating system with oxygen injection carries many times more. The target is yours to supply from the system you actually have.',
        'Density rises as the fish grow, so a stocking that is comfortable in week one is the binding constraint in week twenty. Plan for the harvest weight, not the stocking weight.',
        'Oxygen, not space, is almost always what limits a pond, and oxygen demand rises with temperature while solubility falls. Check the dissolved-oxygen saturation calculator beside this one before trusting a density figure.',
        'Ammonia follows feed, and feed follows biomass. A density that oxygen can support can still be one the nitrogen cycle cannot.'],
      compute: function (v) {
        var bio = v.n * v.mass / 1000, d = bio / v.vol, cap = v.target * v.vol;
        return { out: [['Standing biomass', bio, 'kg'], ['Current density', d, 'kg/m³'],
          ['Capacity at the target density', cap, 'kg'], ['Fish of this size the system holds', cap / (v.mass / 1000), 'fish'],
          ['Headroom remaining', cap - bio, 'kg'], ['Share of capacity used', d / v.target * 100, '%']],
          work: ['biomass = ' + v.n + ' × ' + v.mass + ' g / 1000 = ' + r(bio) + ' kg',
            'density = ' + r(bio) + ' / ' + v.vol + ' m³ = ' + r(d) + ' kg/m³',
            'capacity = target × volume = ' + v.target + ' × ' + v.vol + ' = ' + r(cap) + ' kg',
            d > v.target ? 'The pond is ALREADY above the density you entered as its target. Either the aeration has to improve or the fish have to come out.'
              : 'There is ' + r(cap - bio) + ' kg of headroom, which at the current average mass is ' + r((cap - bio) / (v.mass / 1000)) + ' more fish — before considering growth.'] };
      },
      cases: [{ in: { n: 4000, mass: 180, vol: 120, target: 15 }, expect: { 'Standing biomass': 720, 'Current density': 6, 'Capacity at the target density': 1800, 'Fish of this size the system holds': 10000 }, tol: 1e-6 }] },

    { id: 'sf-do-sat', title: 'Dissolved-oxygen saturation and per cent saturation', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('T', 'Water temperature', '°C', 0, 45, 28),
        I('alt', 'Altitude', 'm', 0, 5000, 500),
        I('sal', 'Salinity', 'ppt', 0, 40, 0),
        I('meas', 'Measured dissolved oxygen', 'mg/L', 0, 25, 7)],
      assumptions: ['Benson and Krause (1984), the form adopted by Standard Methods. At 20 °C, fresh water, sea level it returns 9.09 mg/L, which is the value in every published table, and that agreement is how you check an implementation.',
        'A dissolved-oxygen reading without its saturation is nearly meaningless: 6 mg/L is comfortable at 10 °C and an emergency at 32 °C. Per cent saturation is the figure that compares across a season.',
        'Altitude is converted to pressure by the International Standard Atmosphere. A pond at 1500 m holds about 17 per cent less oxygen than the sea-level table says, and a controller using the table will think the pond is healthier than it is.',
        'Oxygen is lowest just before dawn, after a night of respiration with no photosynthesis. A reading taken during the working day tells you about the best part of the cycle, not the worst.'],
      compute: function (v) {
        var tk = v.T + 273.15;
        var ln = -139.34411 + 1.575701e5 / tk - 6.642308e7 / (tk * tk) + 1.243800e10 / (tk * tk * tk) - 8.621949e11 / (tk * tk * tk * tk);
        if (v.sal > 0) ln -= v.sal * (1.7674e-2 - 1.0754e1 / tk + 2.1407e3 / (tk * tk));
        var sea = Math.exp(ln);
        var ratio = v.alt ? Math.pow(1 - v.alt / 44307.69231, 5.25328) : 1;
        var sat = sea * ratio, pct = sat > 0 ? v.meas / sat * 100 : 0;
        return { out: [['Saturation at this temperature and altitude', sat, 'mg/L'],
          ['Saturation at sea level for comparison', sea, 'mg/L'],
          ['Barometric pressure ratio', ratio, '—'],
          ['Measured as a share of saturation', pct, '%'],
          ['Oxygen deficit', sat - v.meas, 'mg/L'],
          ['Alarm stage', (v.meas < 4 || pct < 40) ? 2 : (v.meas < 5 || pct < 60) ? 1 : 0, '0 normal, 1 warn, 2 critical']],
          work: ['ln Cs = −139.34411 + 1.575701×10⁵/T − 6.642308×10⁷/T² + 1.2438×10¹⁰/T³ − 8.621949×10¹¹/T⁴, with T = ' + r(tk) + ' K',
            'Cs at sea level = ' + r(sea) + ' mg/L',
            v.alt ? 'pressure ratio = (1 − ' + v.alt + '/44307.69)^5.25328 = ' + r(ratio) + ', so Cs = ' + r(sat) + ' mg/L' : 'no altitude correction applied',
            'measured / saturation = ' + v.meas + ' / ' + r(sat) + ' = ' + r(pct) + ' %',
            (v.meas < 4 || pct < 40) ? 'CRITICAL: below 4 mg/L absolute or 40 per cent of saturation. Aerate now and find out why.'
              : (v.meas < 5 || pct < 60) ? 'WARNING: start the aerator. Fish are uncomfortable well before they die, and this is that range.'
              : 'Normal for most warm-water species. The figure to watch is the pre-dawn one, not this one.'] };
      },
      cases: [{ in: { T: 28, alt: 500, sal: 0, meas: 7 }, expect: { 'Saturation at this temperature and altitude': 7.374737, 'Saturation at sea level for comparison': 7.827781 }, tol: 1e-5 },
        { in: { T: 20, alt: 0, sal: 0, meas: 9.09 }, expect: { 'Saturation at this temperature and altitude': 9.092426 }, tol: 1e-5 },
        { in: { T: 30, alt: 0, sal: 0, meas: 3 }, expect: { 'Saturation at this temperature and altitude': 7.558796, 'Alarm stage': 2 }, tol: 1e-5 }] },

    { id: 'sf-tank-autonomy', title: 'Storage autonomy', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('vol', 'Tank volume', 'm³', 0, 1e5, 50, { gt: true }),
        I('daily', 'Daily draw', 'm³/day', 0, 1e5, 8, { gt: true }),
        I('reserve', 'Reserve that must not be used', '%', 0, 90, 10)],
      assumptions: ['The reserve is not spare capacity. It is there so the pump never runs dry, so there is water for firefighting or for stock, and so the sediment at the bottom stays at the bottom.',
        'Daily draw is not constant. Peak demand in the hottest week can be twice the seasonal average, and autonomy computed from the average is the number that fails exactly when it is needed.',
        'A tank that refills slowly is not a tank of its nominal size. If the source delivers less than the draw, autonomy is set by the difference and not by the volume.'],
      compute: function (v) {
        var usable = v.vol * (1 - v.reserve / 100), days = usable / v.daily;
        return { out: [['Usable volume', usable, 'm³'], ['Autonomy', days, 'days'], ['Autonomy', days * 24, 'h'],
          ['Reserve held back', v.vol - usable, 'm³'],
          ['Autonomy at double the draw', usable / (2 * v.daily), 'days']],
          work: ['usable = ' + v.vol + ' × (1 − ' + (v.reserve / 100) + ') = ' + r(usable) + ' m³',
            'autonomy = ' + r(usable) + ' / ' + v.daily + ' = ' + r(days) + ' days',
            'At double the draw — a hot week, a burst lateral — that falls to ' + r(usable / (2 * v.daily)) + ' days.',
            'Check this against how long the source has actually been unavailable in the past, not against how long you expect it to be.'] };
      },
      cases: [{ in: { vol: 50, daily: 8, reserve: 10 }, expect: { 'Usable volume': 45, 'Autonomy': 5.625 }, tol: 1e-9 }] },

    { id: 'sf-pipe-friction', title: 'Pipe head loss (Hazen-Williams)', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('q', 'Flow rate', 'L/s', 0, 1000, 6, { gt: true }),
        I('d', 'Internal diameter', 'mm', 1, 2000, 63, { gt: true }),
        I('len', 'Pipe length', 'm', 0, 50000, 180, { gt: true }),
        I('C', 'Hazen-Williams roughness C', '—', 50, 160, 150, { gt: true })],
      assumptions: ['Hazen-Williams is an empirical formula for water at ordinary temperatures in full pipes. It is not valid for other fluids, for partly full pipes, or for laminar flow, and it is the formula irrigation design has used for a century because it is good enough there.',
        'C is about 150 for new PVC or PE, 130 for older plastic or new steel, 100 for older steel, and lower for anything scaled or biofouled. The figure drops over the life of an installation and the pump does not get stronger.',
        'This is friction in the straight pipe only. Fittings, valves, filters and the emitter itself add more — often as much again on a short run with many fittings. A design uses this plus an itemised fittings loss.',
        'Internal diameter, not nominal. A 63 mm PE pipe has an internal diameter near 51 mm in a thick-walled class, and because head loss goes as the diameter to the power 4.87, that difference nearly triples the loss.'],
      compute: function (v) {
        var q = v.q / 1000, d = v.d / 1000;
        var hf = 10.67 * v.len * Math.pow(q, 1.852) / (Math.pow(v.C, 1.852) * Math.pow(d, 4.87));
        var vel = q / (Math.PI * d * d / 4);
        return { out: [['Head loss', hf, 'm'], ['Head loss per 100 m', hf / v.len * 100, 'm/100 m'],
          ['Velocity', vel, 'm/s'], ['Equivalent pressure loss', hf * 0.0981, 'bar'],
          ['Velocity within the usual 0.6–2.0 m/s band', (vel >= 0.6 && vel <= 2.0) ? 1 : 0, '1 = yes']],
          work: ['hf = 10.67 · L · Q^1.852 / (C^1.852 · D^4.87), with Q in m³/s and D in m',
            'hf = 10.67 × ' + v.len + ' × ' + r(Math.pow(q, 1.852)) + ' / (' + r(Math.pow(v.C, 1.852)) + ' × ' + r(Math.pow(d, 4.87)) + ') = ' + r(hf) + ' m',
            'velocity = Q / (πD²/4) = ' + r(vel) + ' m/s',
            vel > 2.0 ? 'Above about 2 m/s the friction climbs steeply and water hammer on a valve closure becomes a real risk. Use a larger pipe.'
              : vel < 0.6 ? 'Below about 0.6 m/s sediment settles in the line. That is a cleaning problem, not a hydraulic one.'
              : 'The velocity is in the band irrigation practice normally keeps to.'] };
      },
      cases: [{ in: { q: 6, d: 63, len: 180, C: 150 }, expect: { 'Head loss': 9.675280, 'Velocity': 1.924776 }, tol: 1e-5 }] },

    { id: 'sf-pv-sizing', title: 'Solar panel and battery for a field node', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('load', 'Daily energy use', 'Wh/day', 0, 1e5, 36, { gt: true }),
        I('psh', 'Peak sun hours in the worst month', 'h/day', 0.5, 10, 4.2, { gt: true }),
        I('derate', 'System derating', '%', 10, 100, 70, { gt: true }),
        I('days', 'Days of autonomy', 'days', 0.5, 30, 4, { gt: true }),
        I('vsys', 'System voltage', 'V', 3, 60, 12, { gt: true }),
        I('dod', 'Usable depth of discharge', '%', 10, 100, 50, { gt: true })],
      assumptions: ['Size for the worst month, not the annual average. A node that works all summer and dies in December has not been sized, it has been guessed.',
        'The derating figure covers temperature, dust, cable loss, charge controller efficiency and panel ageing. Seventy per cent is realistic for a dusty farm with a PWM controller; eighty-five for a clean installation with MPPT.',
        'Depth of discharge is a battery chemistry property and it governs life. A lead-acid battery taken to 80 per cent daily lasts a season; taken to 30 per cent it lasts years. Lithium iron phosphate tolerates far more.',
        'Dust on a panel in a harvest season can cost 20 per cent in a fortnight, and nobody goes out to clean a panel they cannot see. Oversize or plan the visit.',
        'Cold reduces usable battery capacity. A figure sized at 25 °C is not the figure at −5 °C.'],
      compute: function (v) {
        var panel = v.load / (v.psh * v.derate / 100);
        var wh = v.load * v.days / (v.dod / 100), ah = wh / v.vsys;
        return { out: [['Panel rating required', panel, 'W'], ['Battery energy required', wh, 'Wh'],
          ['Battery capacity', ah, 'Ah at ' + v.vsys + ' V'],
          ['Next sensible panel size up', Math.ceil(panel / 5) * 5, 'W'],
          ['Daily energy as a share of battery capacity', v.load / wh * 100, '%']],
          work: ['panel = load / (sun hours × derate) = ' + v.load + ' / (' + v.psh + ' × ' + (v.derate / 100) + ') = ' + r(panel) + ' W',
            'battery energy = load × autonomy / depth of discharge = ' + v.load + ' × ' + v.days + ' / ' + (v.dod / 100) + ' = ' + r(wh) + ' Wh',
            'battery capacity = ' + r(wh) + ' / ' + v.vsys + ' V = ' + r(ah) + ' Ah',
            'Round the panel up to ' + Math.ceil(panel / 5) * 5 + ' W: panels come in sizes, and the margin is cheaper than the site visit.'] };
      },
      cases: [{ in: { load: 36, psh: 4.2, derate: 70, days: 4, vsys: 12, dod: 50 }, expect: { 'Panel rating required': 12.244898, 'Battery energy required': 288, 'Battery capacity': 24 }, tol: 1e-5 }] },

    { id: 'sf-db-growth', title: 'Database growth from the sensor network', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('nodes', 'Number of nodes', '—', 1, 10000, 12, { integer: true }),
        I('ch', 'Channels per node', '—', 1, 200, 6, { integer: true }),
        I('rate', 'Readings per channel per hour', '—', 0, 3600, 6, { gt: true }),
        I('bytes', 'Stored bytes per reading', 'B', 1, 10000, 96, { gt: true }),
        I('days', 'Period', 'days', 1, 36500, 365, { integer: true })],
      assumptions: ['Bytes per reading includes the row overhead and the indexes, not just the value. A row holding one float costs far more than four bytes once the primary key, the foreign key, the timestamp, the quality flag and two indexes are counted. Measure it on your own engine rather than estimating.',
        'This is raw retention. A system that aggregates to hourly and daily means after a month, and keeps the raw data only for that month, grows at a fraction of this rate and answers nearly every question just as well.',
        'The figure that matters is not the disk, which is cheap. It is the backup window, the restore time and the cost of the query that now scans a year of rows.'],
      compute: function (v) {
        var rows = v.nodes * v.ch * v.rate * 24;
        var bd = rows * v.bytes;
        return { out: [['Rows per day', rows, 'rows'], ['Megabytes per day', bd / 1e6, 'MB'],
          ['Gigabytes over the period', bd * v.days / 1e9, 'GB'], ['Rows over the period', rows * v.days, 'rows'],
          ['Rows per second at the peak', rows / 86400, 'rows/s'],
          ['Gigabytes over five years', bd * 1826 / 1e9, 'GB']],
          work: ['rows/day = nodes × channels × rate × 24 = ' + v.nodes + ' × ' + v.ch + ' × ' + v.rate + ' × 24 = ' + r(rows),
            'bytes/day = ' + r(rows) + ' × ' + v.bytes + ' = ' + r(bd / 1e6) + ' MB',
            'over ' + v.days + ' days = ' + r(bd * v.days / 1e9) + ' GB and ' + r(rows * v.days) + ' rows',
            'That is only ' + r(rows / 86400) + ' rows a second on average, which no engine finds difficult. The difficulty is the query over the accumulated table, not the insert.'] };
      },
      cases: [{ in: { nodes: 12, ch: 6, rate: 6, bytes: 96, days: 365 }, expect: { 'Rows per day': 10368, 'Megabytes per day': 0.995328, 'Gigabytes over the period': 0.363295 }, tol: 1e-6 }] },

    { id: 'sf-payback', title: 'Simple payback for the installation', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('capex', 'Capital cost', 'currency', 0, 1e9, 18500, { gt: true }),
        I('benefit', 'Annual benefit claimed', 'currency/year', 0, 1e9, 7400, { gt: true }),
        I('cost', 'Annual running cost', 'currency/year', 0, 1e9, 1900),
        I('years', 'Period to assess', 'years', 1, 40, 10, { integer: true })],
      assumptions: ['Simple payback ignores the time value of money, so it flatters any project with a long life and penalises nothing. It is the right first question and the wrong last one; a discounted cash flow is the second question.',
        'The annual benefit is the number that is nearly always wrong. Water saved, yield gained and labour released are each estimates, and claiming them all at their best case is how a business case stops being one. State each separately with its basis.',
        'The running cost must include connectivity, electricity, calibration consumables, sensor replacement — field sensors have a life of a few years, not a few decades — and the labour of somebody actually looking at the data.',
        'No figure here is a result from this site. Every one is yours to supply, and nothing in this academy has ever measured a benefit on a farm.'],
      compute: function (v) {
        var net = v.benefit - v.cost;
        var pb = net > 0 ? v.capex / net : Infinity;
        var ret = (net * v.years - v.capex) / v.capex * 100;
        return { out: [['Net annual benefit', net, 'currency/year'],
          ['Simple payback', net > 0 ? pb : 0, 'years'],
          ['Return over the period', ret, '%'],
          ['Cumulative net over the period', net * v.years - v.capex, 'currency'],
          ['Pays back inside the period', (net > 0 && pb <= v.years) ? 1 : 0, '1 = yes']],
          work: ['net = benefit − running cost = ' + v.benefit + ' − ' + v.cost + ' = ' + r(net) + ' per year',
            net > 0 ? 'payback = capital / net = ' + v.capex + ' / ' + r(net) + ' = ' + r(pb) + ' years'
              : 'The running cost equals or exceeds the benefit, so there is no payback at these figures and the project does not pay for itself at all.',
            'over ' + v.years + ' years: ' + r(net * v.years - v.capex) + ' net, a return of ' + r(ret) + ' % on the capital',
            'Sensors fail and need replacing within the period. If that is not in the running cost, the payback above is optimistic.'] };
      },
      cases: [{ in: { capex: 18500, benefit: 7400, cost: 1900, years: 10 }, expect: { 'Net annual benefit': 5500, 'Simple payback': 3.363636, 'Return over the period': 197.297297 }, tol: 1e-5 }] },

    { id: 'sf-ndvi', title: 'NDVI from reflectance', version: '1.0.0', group: 'Smart farm (SF-IIMS)',
      inputs: [I('nir', 'Near-infrared reflectance', '—', 0, 1, 0.42, { gt: true }),
        I('red', 'Red reflectance', '—', 0, 1, 0.11)],
      assumptions: ['NDVI is a relative indicator of green biomass, not a measurement of anything. It is comparable across dates for the same sensor with the same atmospheric correction, and across very little else.',
        'It saturates: above a leaf area index of about three it stops responding, so a dense canopy and a very dense canopy look the same. That is exactly the range in which a grower most wants to tell them apart.',
        'Bare soil, water, shadow and crop residue all have their own values, and a pixel containing some crop and some soil returns a number that belongs to neither. State the ground resolution next to any conclusion.',
        'Reflectance means atmospherically corrected surface reflectance. Raw digital numbers from a camera are not reflectance, and NDVI computed from them is not comparable with anything, including itself next week.'],
      check: function (v) { return (v.nir + v.red) === 0 ? 'Both reflectances cannot be zero.' : null; },
      compute: function (v) {
        var n = (v.nir - v.red) / (v.nir + v.red);
        return { out: [['NDVI', n, '—'],
          ['Interpretation band', n < 0.1 ? 0 : n < 0.3 ? 1 : n < 0.6 ? 2 : 3, '0 bare/water, 1 sparse, 2 moderate, 3 dense'],
          ['Simple ratio NIR/red for comparison', v.red > 0 ? v.nir / v.red : 0, '—']],
          work: ['NDVI = (NIR − red) / (NIR + red) = (' + v.nir + ' − ' + v.red + ') / (' + v.nir + ' + ' + v.red + ') = ' + r(n),
            n > 0.6 ? 'In this range NDVI is saturating. A difference between 0.7 and 0.8 may be no difference in biomass at all.'
              : n < 0.1 ? 'This is bare soil, water or shadow rather than vegetation.'
              : 'A moderate canopy. The useful comparison is against the same field on an earlier date, not against a published threshold.'] };
      },
      cases: [{ in: { nir: 0.42, red: 0.11 }, expect: { 'NDVI': 0.584906 }, tol: 1e-6 }] },

    /* ---------------------------------------------------------------- Livestock IIMS (LIA)
       Forty-eight calculators for the Livestock IIMS Academy. Every reference case below was
       produced by an independent Python implementation that was run and self-checked against
       published invariants before any of this code existed: 4% milk corrects to itself, a flat
       20 kg/d lactation is exactly 6 100 kg over 305 days, THI at saturation equals 1.8T + 32,
       Wright's classic coefficients are 0.25, 0.125, 0.25 and 0.0625, and an equal sex ratio
       gives an effective population equal to the headcount.

       These are educational estimates fitted to particular populations, not laws. Every one of
       them says what it does not cover, because an empirical equation applied outside the
       population it was fitted to returns a number with no claim attached. */

    { id: 'lia-fcm', title: 'Fat-corrected milk (4%)', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('milk', 'Milk yield', 'kg/day', 0, 120, 30),
        I('fat', 'Fat content', '%', 0.1, 12, 3.5)],
      assumptions: ['Gaines (1928): FCM4 = 0.4·milk + 15·fat_kg. It expresses yields of different fat content on one scale, so that a Jersey at 4.8% and a Holstein at 3.6% can be compared.',
        'The invariant to check an implementation against: milk at exactly 4% fat corrects to itself. If it does not, the arithmetic is wrong.',
        'It corrects for fat and for nothing else. A ration change that moves protein as well as fat is not captured here; energy-corrected milk is the figure for that.'],
      compute: function (v) {
        var fatKg = v.milk * v.fat / 100, f = 0.4 * v.milk + 15 * fatKg;
        return { out: [['Fat yield', fatKg, 'kg/day'], ['4% fat-corrected milk', f, 'kg/day'],
          ['FCM as a share of raw yield', v.milk ? f / v.milk * 100 : 0, '%']],
          work: ['fat_kg = milk · fat/100 = ' + v.milk + ' × ' + (v.fat / 100) + ' = ' + r(fatKg) + ' kg',
            'FCM4 = 0.4 · milk + 15 · fat_kg = 0.4 × ' + v.milk + ' + 15 × ' + r(fatKg) + ' = ' + r(f) + ' kg/day',
            Math.abs(v.fat - 4) < 1e-9 ? 'At exactly 4% fat the correction returns the raw yield, which is the invariant this formula is checked against.'
              : v.fat > 4 ? 'Above 4% fat the corrected figure exceeds the raw yield, because the milk carries more energy per kilogram.'
                : 'Below 4% fat the corrected figure is lower than the raw yield.'] };
      },
      cases: [{ in: { milk: 30, fat: 4.0 }, expect: { '4% fat-corrected milk': 30.000000 }, tol: 1e-9 },
        { in: { milk: 30, fat: 3.5 }, expect: { 'Fat yield': 1.05, '4% fat-corrected milk': 27.750000 }, tol: 1e-6 },
        { in: { milk: 28, fat: 4.6 }, expect: { '4% fat-corrected milk': 30.520000 }, tol: 1e-6 }] },

    { id: 'lia-ecm', title: 'Energy-corrected milk', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('milk', 'Milk yield', 'kg/day', 0, 120, 30),
        I('fat', 'Fat content', '%', 0.1, 12, 4.0),
        I('protein', 'True protein content', '%', 0.1, 8, 3.3)],
      assumptions: ['ECM = 0.327·milk + 12.95·fat_kg + 7.20·protein_kg, the form used in the NRC dairy series. It puts milk of any composition on one energy scale.',
        'Protein here is true protein, not crude protein. A laboratory reporting crude protein as N × 6.38 gives a higher figure, and using it inflates the result by a few per cent.',
        'ECM is an energy accounting figure, not a payment figure. Milk payment schemes weight fat and protein by their own constants, which differ by buyer and by country.'],
      compute: function (v) {
        var f = v.milk * v.fat / 100, p = v.milk * v.protein / 100;
        var e = 0.327 * v.milk + 12.95 * f + 7.20 * p;
        return { out: [['Fat yield', f, 'kg/day'], ['Protein yield', p, 'kg/day'],
          ['Energy-corrected milk', e, 'kg/day'],
          ['ECM as a share of raw yield', v.milk ? e / v.milk * 100 : 0, '%']],
          work: ['fat_kg = ' + r(f) + ' kg, protein_kg = ' + r(p) + ' kg',
            'ECM = 0.327·milk + 12.95·fat_kg + 7.20·protein_kg',
            '    = 0.327 × ' + v.milk + ' + 12.95 × ' + r(f) + ' + 7.20 × ' + r(p) + ' = ' + r(e) + ' kg/day',
            'Compare this with the fat-corrected figure: the two diverge whenever protein moves independently of fat.'] };
      },
      cases: [{ in: { milk: 30, fat: 4.0, protein: 3.3 }, expect: { 'Energy-corrected milk': 32.478000 }, tol: 1e-6 },
        { in: { milk: 30, fat: 3.5, protein: 3.1 }, expect: { 'Energy-corrected milk': 30.103500 }, tol: 1e-6 }] },

    { id: 'lia-milk-energy', title: 'Net energy of milk from its composition', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('fat', 'Fat', '%', 0.1, 12, 4.0),
        I('protein', 'True protein', '%', 0.1, 8, 3.3),
        I('lactose', 'Lactose', '%', 0.1, 8, 4.9),
        I('milk', 'Daily yield', 'kg/day', 0, 120, 30)],
      assumptions: ['NRC (2001): NEL per kilogram of milk = 0.0929·fat% + 0.0547·protein% + 0.0395·lactose%, in Mcal/kg.',
        'Lactose is the most stable of the three and is often not measured; a default near 4.8–4.9% is usual for cattle. If it is assumed rather than measured, say so in the record.',
        'This is the energy in the milk, not the energy the cow needed to make it. Maintenance, activity, pregnancy and body reserve change are all separate terms.'],
      compute: function (v) {
        var perKg = 0.0929 * v.fat + 0.0547 * v.protein + 0.0395 * v.lactose;
        var day = perKg * v.milk;
        return { out: [['Net energy of lactation', perKg, 'Mcal/kg'],
          ['Energy in the day’s milk', day, 'Mcal/day'],
          ['Energy in the day’s milk', day * 4.184, 'MJ/day'],
          ['Total solids', v.fat + v.protein + v.lactose, '%']],
          work: ['NEL = 0.0929·fat + 0.0547·protein + 0.0395·lactose',
            '    = 0.0929 × ' + v.fat + ' + 0.0547 × ' + v.protein + ' + 0.0395 × ' + v.lactose + ' = ' + r(perKg) + ' Mcal/kg',
            'Day total = ' + r(perKg) + ' × ' + v.milk + ' = ' + r(day) + ' Mcal/day (' + r(day * 4.184) + ' MJ/day)',
            'The conversion uses 1 Mcal = 4.184 MJ exactly.'] };
      },
      cases: [{ in: { fat: 4.0, protein: 3.3, lactose: 4.9, milk: 30 }, expect: { 'Net energy of lactation': 0.745660 }, tol: 1e-6 },
        { in: { fat: 3.5, protein: 3.1, lactose: 4.8, milk: 30 }, expect: { 'Net energy of lactation': 0.684320 }, tol: 1e-6 }] },

    { id: 'lia-wood', title: 'Wood lactation curve at a day', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('a', 'Scale coefficient a', '–', 0.01, 200, 18, { gt: true }),
        I('b', 'Rising coefficient b', '–', 0, 3, 0.22),
        I('c', 'Declining coefficient c', '/day', 0, 0.2, 0.004),
        I('t', 'Days in milk', 'days', 1, 1000, 60)],
      assumptions: ['Wood (1967): y(t) = a·t^b·e^(−ct). Three coefficients fitted to a particular cow or herd; they are not constants and they are not transferable between herds without refitting.',
        'A curve fitted to three test days is a guess with a shape. The number of observations used belongs beside every figure derived from it.',
        'The curve is undefined at t = 0 and rises from zero; the first few days of a real lactation are not described well by it.'],
      compute: function (v) {
        var y = v.t <= 0 ? 0 : v.a * Math.pow(v.t, v.b) * Math.exp(-v.c * v.t);
        var tp = v.c > 0 ? v.b / v.c : 0;
        var peak = tp > 0 ? v.a * Math.pow(tp, v.b) * Math.exp(-v.b) : 0;
        var pers = v.c > 0 ? -(v.b + 1) * Math.log(v.c) : 0;
        return { out: [['Yield on day ' + v.t, y, 'kg/day'], ['Peak day', tp, 'days'],
          ['Peak yield', peak, 'kg/day'],
          ['Yield as a share of peak', peak ? y / peak * 100 : 0, '%'],
          ['Persistency index', pers, '–']],
          work: ['y(t) = a · t^b · e^(−ct) = ' + v.a + ' × ' + v.t + '^' + v.b + ' × e^(−' + v.c + '×' + v.t + ') = ' + r(y) + ' kg/day',
            'Peak day = b/c = ' + v.b + '/' + v.c + ' = ' + r(tp) + ' days',
            'Peak yield = a·(b/c)^b·e^(−b) = ' + r(peak) + ' kg/day',
            'The curve evaluated at the peak day must equal the computed peak. That identity is how this implementation is checked.'] };
      },
      cases: [{ in: { a: 18, b: 0.22, c: 0.004, t: 60 }, expect: { 'Yield on day 60': 34.852594, 'Peak day': 55, 'Peak yield': 34.882493, 'Persistency index': 6.736182 }, tol: 1e-6 },
        { in: { a: 18, b: 0.22, c: 0.004, t: 305 }, expect: { 'Yield on day 305': 18.705926 }, tol: 1e-6 }] },

    { id: 'lia-wood-peak', title: 'Lactation peak and persistency', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('a', 'Scale coefficient a', '–', 0.01, 200, 18, { gt: true }),
        I('b', 'Rising coefficient b', '–', 0.001, 3, 0.22, { gt: true }),
        I('c', 'Declining coefficient c', '/day', 0.0001, 0.2, 0.004, { gt: true }),
        I('obs', 'Test days the curve was fitted to', 'count', 1, 20, 11, { integer: true })],
      assumptions: ['The peak is at t = b/c and the peak yield is a·(b/c)^b·e^(−b). Both follow from setting the derivative of Wood’s curve to zero.',
        'The persistency index −(b+1)·ln(c) is Wood’s own measure. A higher value means a flatter curve after the peak.',
        'The observation count is an input here rather than decoration: a peak computed from three test days and one from eleven are different claims and the output says which it is.'],
      compute: function (v) {
        var tp = v.b / v.c, peak = v.a * Math.pow(tp, v.b) * Math.exp(-v.b);
        var pers = -(v.b + 1) * Math.log(v.c);
        var at305 = v.a * Math.pow(305, v.b) * Math.exp(-v.c * 305);
        return { out: [['Peak day', tp, 'days'], ['Peak yield', peak, 'kg/day'],
          ['Persistency index', pers, '–'], ['Yield at day 305', at305, 'kg/day'],
          ['Day 305 as a share of peak', peak ? at305 / peak * 100 : 0, '%'],
          ['Test days used', v.obs, 'count']],
          work: ['Peak day = b/c = ' + r(tp) + ' days',
            'Peak yield = a·(b/c)^b·e^(−b) = ' + r(peak) + ' kg/day',
            'Persistency = −(b+1)·ln(c) = ' + r(pers),
            v.obs < 5 ? 'Fitted to ' + v.obs + ' test days. That is too few to carry a peak figure; report it as indicative and say how many were used.'
              : 'Fitted to ' + v.obs + ' test days, which the report must state alongside every figure here.'] };
      },
      cases: [{ in: { a: 18, b: 0.22, c: 0.004, obs: 11 }, expect: { 'Peak day': 55, 'Peak yield': 34.882493, 'Persistency index': 6.736182, 'Yield at day 305': 18.705926 }, tol: 1e-6 }] },

    { id: 'lia-305-day', title: '305-day yield by the test interval method', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('d1', 'First test — days in milk', 'days', 1, 400, 10, { integer: true }),
        I('y1', 'First test — yield', 'kg/day', 0, 120, 20),
        I('d2', 'Second test — days in milk', 'days', 1, 400, 40, { integer: true }),
        I('y2', 'Second test — yield', 'kg/day', 0, 120, 20),
        I('d3', 'Third test — days in milk', 'days', 1, 400, 70, { integer: true }),
        I('y3', 'Third test — yield', 'kg/day', 0, 120, 20)],
      check: function (v) {
        if (!(v.d1 < v.d2 && v.d2 < v.d3)) return 'Test days must increase: first, second, then third.';
        return null;
      },
      assumptions: ['The test interval method assumes yield changes linearly between tests, and sums the trapezoids. It is the standard way monthly recording becomes a lactation figure.',
        'The invariant to check an implementation against: a flat 20 kg/day across the whole lactation is exactly 6 100 kg over 305 days. Any implementation that returns something else has an off-by-one or a boundary error.',
        'Only three tests are entered here, with the last extended to day 305. A real lactation is recorded ten or eleven times, and a three-test figure is a projection and should be labelled as one.'],
      compute: function (v) {
        var pts = [[v.d1, v.y1], [v.d2, v.y2], [v.d3, v.y3]];
        var total = pts[0][0] * pts[0][1];
        for (var i = 1; i < pts.length; i++) {
          total += (pts[i][0] - pts[i - 1][0]) * (pts[i][1] + pts[i - 1][1]) / 2;
        }
        var tail = Math.max(0, 305 - pts[pts.length - 1][0]);
        total += tail * pts[pts.length - 1][1];
        return { out: [['305-day yield', total, 'kg'],
          ['Days covered by tests', pts[pts.length - 1][0], 'days'],
          ['Days carried at the last test yield', tail, 'days'],
          ['Share of the lactation carried flat', total ? tail * pts[pts.length - 1][1] / total * 100 : 0, '%'],
          ['Tests used', pts.length, 'count']],
          work: ['First interval: day 0 to day ' + v.d1 + ' at ' + v.y1 + ' kg/d = ' + r(v.d1 * v.y1) + ' kg',
            'Then one trapezoid per interval: (days) × (mean of the two yields)',
            'Last test carried flat to day 305: ' + tail + ' days × ' + pts[2][1] + ' kg/d',
            '305-day total = ' + r(total) + ' kg',
            tail > 150 ? 'More than half the lactation is being carried at one test yield. This is a projection, not a measured lactation.'
              : 'A flat 20 kg/day on every test gives exactly 6 100 kg, which is the invariant this method is checked against.'] };
      },
      cases: [{ in: { d1: 10, y1: 20, d2: 40, y2: 20, d3: 70, y3: 20 }, expect: { '305-day yield': 6100 }, tol: 1e-9 },
        { in: { d1: 20, y1: 30, d2: 50, y2: 34, d3: 80, y3: 31 }, expect: { '305-day yield': 9510 }, tol: 1e-9 }] },

    { id: 'lia-persistency', title: 'Lactation persistency between two periods', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('earlier', 'Earlier period yield', 'kg', 0.001, 20000, 3000, { gt: true }),
        I('later', 'Later period yield', 'kg', 0, 20000, 2400)],
      assumptions: ['Persistency as a simple ratio of a later period to an earlier one, expressed as a percentage. It is the form most herd reports use and it is easy to check by hand.',
        'The two periods must be the same length. Comparing a 100-day block with a 90-day block produces a persistency figure that is mostly the difference in length.',
        'Wood’s index is a different measure of the same idea, computed from the fitted curve rather than from two sums. The two are not interchangeable and should not be compared with each other.'],
      compute: function (v) {
        var p = v.later / v.earlier * 100;
        return { out: [['Persistency', p, '%'], ['Decline between the periods', 100 - p, '%'],
          ['Absolute difference', v.earlier - v.later, 'kg']],
          work: ['Persistency = later / earlier × 100 = ' + v.later + ' / ' + v.earlier + ' × 100 = ' + r(p) + '%',
            p >= 95 ? 'A very flat lactation. Check that the two periods really are the same length before quoting this.'
              : p >= 85 ? 'Good persistency for a dairy cow on a conventional lactation.'
                : p >= 70 ? 'A typical decline.'
                  : 'A steep decline. Worth checking against intake and health records for the later period rather than treating it as a genetic figure.'] };
      },
      cases: [{ in: { earlier: 3000, later: 2400 }, expect: { 'Persistency': 80.000000 }, tol: 1e-9 }] },

    { id: 'lia-dmi', title: 'Dry matter intake, lactating dairy cow', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('bw', 'Bodyweight', 'kg', 100, 1200, 600),
        I('fcm', '4% fat-corrected milk', 'kg/day', 0, 120, 30),
        I('week', 'Week of lactation', 'weeks', 1, 60, 10)],
      assumptions: ['NRC (2001) equation 9-1: DMI = (0.372·FCM + 0.0968·BW^0.75) · (1 − e^(−0.192·(week + 3.67))).',
        'Fitted to Holstein-type dairy cattle. Applying it to beef cattle, sheep or goats returns a number with no claim attached — use the equation fitted for that species.',
        'The exponential term is the intake lag after calving and it is large: the same cow is predicted to eat 13.56 kg in week 1 and 21.24 kg in week 10. Dropping it, which is common, under-feeds fresh cows on paper.',
        'This is a prediction, not a measurement. Where offered and refused weights exist, the measured intake governs and this figure is the check on it.'],
      compute: function (v) {
        var lag = 1 - Math.exp(-0.192 * (v.week + 3.67));
        var base = 0.372 * v.fcm + 0.0968 * Math.pow(v.bw, 0.75);
        var dmi = base * lag;
        return { out: [['Predicted dry matter intake', dmi, 'kg/day'],
          ['Intake before the lactation lag', base, 'kg/day'],
          ['Lactation lag factor', lag, '–'],
          ['Intake as a share of bodyweight', v.bw ? dmi / v.bw * 100 : 0, '%'],
          ['Metabolic bodyweight', Math.pow(v.bw, 0.75), 'kg^0.75']],
          work: ['Metabolic weight = BW^0.75 = ' + v.bw + '^0.75 = ' + r(Math.pow(v.bw, 0.75)),
            'Base = 0.372·FCM + 0.0968·BW^0.75 = ' + r(base) + ' kg/day',
            'Lag = 1 − e^(−0.192·(week + 3.67)) = ' + r(lag),
            'DMI = base × lag = ' + r(dmi) + ' kg/day',
            v.week <= 3 ? 'Early lactation: the lag is doing most of the work here, and this is exactly the period where intake is the binding constraint.'
              : 'By week ' + v.week + ' the lag has largely resolved and intake is driven by yield and bodyweight.'] };
      },
      cases: [{ in: { bw: 600, fcm: 30, week: 10 }, expect: { 'Predicted dry matter intake': 21.236037 }, tol: 1e-6 },
        { in: { bw: 650, fcm: 40, week: 6 }, expect: { 'Predicted dry matter intake': 23.070611 }, tol: 1e-6 },
        { in: { bw: 600, fcm: 30, week: 1 }, expect: { 'Predicted dry matter intake': 13.555350 }, tol: 1e-6 }] },

    { id: 'lia-water-intake', title: 'Water intake, lactating dairy cow', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('dmi', 'Dry matter intake', 'kg/day', 0, 60, 22),
        I('milk', 'Milk yield', 'kg/day', 0, 120, 30),
        I('tmin', 'Minimum daily temperature', '°C', -30, 45, 15),
        I('na', 'Sodium intake', 'g/day', 0, 400, 0)],
      assumptions: ['Murphy, Davis and McCoy (1983): free water intake = 15.99 + 1.58·DMI + 0.90·milk + 0.05·Na + 1.20·Tmin, in litres per day.',
        'It predicts free water — what the cow drinks — not total water. Water in the feed is additional, and a wet ration shifts the drinking figure downward without changing the requirement.',
        'The figure is a daily mean. Cattle drink in bouts after milking, so a trough sized on the mean will empty; the peak flow rate is the design number, not the daily volume.'],
      compute: function (v) {
        var w = 15.99 + 1.58 * v.dmi + 0.90 * v.milk + 0.05 * v.na + 1.20 * v.tmin;
        return { out: [['Predicted free water intake', w, 'L/day'],
          ['Per kilogram of milk', v.milk ? w / v.milk : 0, 'L/kg'],
          ['Per kilogram of dry matter', v.dmi ? w / v.dmi : 0, 'L/kg'],
          ['Contribution of temperature', 1.20 * v.tmin, 'L/day'],
          ['Contribution of sodium', 0.05 * v.na, 'L/day']],
          work: ['W = 15.99 + 1.58·DMI + 0.90·milk + 0.05·Na + 1.20·Tmin',
            '  = 15.99 + 1.58×' + v.dmi + ' + 0.90×' + v.milk + ' + 0.05×' + v.na + ' + 1.20×' + v.tmin,
            '  = ' + r(w) + ' L/day',
            'Size the trough on the post-milking peak, not on this daily figure. A drinker meeting the mean runs dry in the ten minutes that matter.'] };
      },
      cases: [{ in: { dmi: 22, milk: 30, tmin: 15, na: 0 }, expect: { 'Predicted free water intake': 95.750000 }, tol: 1e-6 },
        { in: { dmi: 24, milk: 38, tmin: 24, na: 40 }, expect: { 'Predicted free water intake': 118.910000 }, tol: 1e-6 }] },

    { id: 'lia-de-tdn', title: 'Digestible energy from total digestible nutrients', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('tdn', 'Total digestible nutrients', '% of dry matter', 10, 100, 65)],
      assumptions: ['DE (Mcal/kg DM) = TDN% × 0.04409. The constant is the energy equivalent of one per cent TDN, 4.409 Mcal per kilogram, and the relationship is definitional rather than fitted.',
        'TDN itself is an estimate derived from a proximate analysis. The precision of the output is therefore the precision of the laboratory, which is rarely better than one percentage point of TDN.',
        'TDN systems overestimate the energy of forages relative to concentrates at high intake. Where a net energy value is available from the laboratory, use it instead of converting.'],
      compute: function (v) {
        var de = v.tdn * 0.04409;
        return { out: [['Digestible energy', de, 'Mcal/kg DM'],
          ['Digestible energy', de * 4.184, 'MJ/kg DM'],
          ['One percentage point of TDN', 0.04409, 'Mcal/kg']],
          work: ['DE = TDN% × 0.04409 = ' + v.tdn + ' × 0.04409 = ' + r(de) + ' Mcal/kg DM',
            'In SI: ' + r(de) + ' × 4.184 = ' + r(de * 4.184) + ' MJ/kg DM',
            'A laboratory TDN carries about one percentage point of uncertainty, which is ' + r(0.04409) + ' Mcal/kg here.'] };
      },
      cases: [{ in: { tdn: 65 }, expect: { 'Digestible energy': 2.865850 }, tol: 1e-6 }] },

    { id: 'lia-me-de', title: 'Metabolisable energy from digestible energy', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('de', 'Digestible energy', 'Mcal/kg DM', 0.1, 6, 2.86585)],
      assumptions: ['ME = DE × 0.82, the conventional ruminant factor. It accounts for losses in urine and in methane.',
        'The 0.82 factor is an average. The real ratio varies with the diet: high-forage diets lose more to methane and sit below it, high-concentrate diets above.',
        'For a poultry or pig diet this factor does not apply at all; those species are described by apparent metabolisable energy measured directly.'],
      compute: function (v) {
        var me = v.de * 0.82;
        return { out: [['Metabolisable energy', me, 'Mcal/kg DM'],
          ['Metabolisable energy', me * 4.184, 'MJ/kg DM'],
          ['Energy lost between DE and ME', v.de - me, 'Mcal/kg DM'],
          ['Loss as a share of DE', 18, '%']],
          work: ['ME = DE × 0.82 = ' + v.de + ' × 0.82 = ' + r(me) + ' Mcal/kg DM',
            'The 18% difference is urine and methane. On a high-forage diet the methane share is larger and this factor flatters the ration.'] };
      },
      cases: [{ in: { de: 2.86585 }, expect: { 'Metabolisable energy': 2.349997 }, tol: 1e-6 }] },

    { id: 'lia-pearson', title: 'Pearson square: two-feed mixing', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('target', 'Target nutrient level', '%', 0.1, 100, 16),
        I('a', 'Feed A level (the higher)', '%', 0.1, 100, 44),
        I('b', 'Feed B level (the lower)', '%', 0, 100, 9),
        I('batch', 'Batch size', 'kg', 0.1, 100000, 1000)],
      check: function (v) {
        if (!(v.b < v.target && v.target < v.a)) return 'The target must lie strictly between the two feed levels, otherwise no mixture of them reaches it.';
        return null;
      },
      assumptions: ['The Pearson square: the parts of each feed are the distances from the target, crossed over. It is exact arithmetic for two feeds and one nutrient.',
        'Two feeds and one nutrient is where it stops. Three feeds, or a second nutrient to satisfy at the same time, is linear programming and this square cannot do it.',
        'The check that matters: the resulting mixture must analyse back to exactly the target. 200 kg at 44% with 800 kg at 9% gives exactly 16%.'],
      compute: function (v) {
        var pa = v.target - v.b, pb = v.a - v.target, tot = pa + pb;
        var ka = v.batch * pa / tot, kb = v.batch * pb / tot;
        var back = (ka * v.a + kb * v.b) / v.batch;
        return { out: [['Parts of feed A', pa, 'parts'], ['Parts of feed B', pb, 'parts'],
          ['Feed A in the batch', ka, 'kg'], ['Feed B in the batch', kb, 'kg'],
          ['Mixture analyses back to', back, '%'],
          ['Feed A as a share of the batch', ka / v.batch * 100, '%']],
          work: ['Parts of A = target − B = ' + v.target + ' − ' + v.b + ' = ' + pa,
            'Parts of B = A − target = ' + v.a + ' − ' + v.target + ' = ' + pb,
            'Feed A = batch × ' + pa + '/' + tot + ' = ' + r(ka) + ' kg',
            'Feed B = batch × ' + pb + '/' + tot + ' = ' + r(kb) + ' kg',
            'Check: (' + r(ka) + '×' + v.a + ' + ' + r(kb) + '×' + v.b + ') / ' + v.batch + ' = ' + r(back) + '% — it must equal the target exactly.'] };
      },
      cases: [{ in: { target: 16, a: 44, b: 9, batch: 1000 }, expect: { 'Parts of feed A': 7, 'Parts of feed B': 28, 'Feed A in the batch': 200, 'Feed B in the batch': 800, 'Mixture analyses back to': 16 }, tol: 1e-9 }] },

    { id: 'lia-fcr', title: 'Feed conversion ratio', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('feed', 'Feed consumed', 'kg', 0, 1e7, 2400),
        I('gain', 'Liveweight gain', 'kg', 0.001, 1e6, 850, { gt: true })],
      assumptions: ['FCR = feed consumed / liveweight gain. Lower is better, and it is the figure most quoted in meat production.',
        'The honesty of this ratio rests entirely on the numerator being consumed feed rather than delivered feed. A ratio from deliveries counts refusals as eaten and therefore always flatters.',
        'Both figures must cover the same period and the same animals. A month of feed over a quarter of gain is a number that cannot be wrong in any useful sense.',
        'Feed is as fed unless stated. Comparing an as-fed ratio with a dry-matter ratio is comparing two different measurements.'],
      compute: function (v) {
        var f = v.feed / v.gain;
        return { out: [['Feed conversion ratio', f, 'kg feed/kg gain'],
          ['Feed efficiency', v.feed ? v.gain / v.feed : 0, 'kg gain/kg feed'],
          ['Feed per 100 kg of gain', f * 100, 'kg']],
          work: ['FCR = feed / gain = ' + v.feed + ' / ' + v.gain + ' = ' + r(f) + ' kg feed per kg gain',
            'Efficiency = the reciprocal = ' + r(v.gain / v.feed) + ' kg gain per kg feed',
            'If the feed figure came from deliveries rather than from deliveries minus refusals, this ratio is better than the truth.'] };
      },
      cases: [{ in: { feed: 2400, gain: 850 }, expect: { 'Feed conversion ratio': 2.823529 }, tol: 1e-6 }] },

    { id: 'lia-adg', title: 'Average daily gain', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('start', 'Starting weight', 'kg', 0, 2000, 220),
        I('end', 'Ending weight', 'kg', 0, 2000, 480),
        I('days', 'Days between weighings', 'days', 1, 2000, 240, { integer: true })],
      assumptions: ['ADG = (end − start) / days. It is a mean over the period and says nothing about the shape of the growth inside it.',
        'Two weighings are the minimum. An animal with one weighing has no gain, and counting it as zero gain drags a group mean towards zero — exclude it and report how many were excluded.',
        'Gut fill moves a liveweight by several per cent. Weighing at the same time of day relative to feeding is worth more than any arithmetic refinement here.',
        'The age of the last weighing belongs with the figure. A gain computed from a weighing eight months old is arithmetically correct and practically worthless.'],
      compute: function (v) {
        var g = v.end - v.start, a = g / v.days;
        return { out: [['Total gain', g, 'kg'], ['Average daily gain', a, 'kg/day'],
          ['Average daily gain', a * 1000, 'g/day'],
          ['Gain as a share of starting weight', v.start ? g / v.start * 100 : 0, '%'],
          ['Days to gain another 50 kg at this rate', a > 0 ? 50 / a : 0, 'days']],
          work: ['Gain = end − start = ' + v.end + ' − ' + v.start + ' = ' + r(g) + ' kg',
            'ADG = gain / days = ' + r(g) + ' / ' + v.days + ' = ' + r(a) + ' kg/day (' + r(a * 1000) + ' g/day)',
            a <= 0 ? 'No gain, or a loss. Check the weighing conditions before treating this as a biological result — gut fill alone moves a liveweight by several per cent.'
              : 'Weigh at the same time of day relative to feeding, or gut fill will dominate a short interval.'] };
      },
      cases: [{ in: { start: 220, end: 480, days: 240 }, expect: { 'Total gain': 260, 'Average daily gain': 1.083333 }, tol: 1e-6 }] },

    { id: 'lia-feed-cost', title: 'Feed cost per kilogram of gain', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('feed', 'Feed consumed', 'kg', 0, 1e7, 2400),
        I('gain', 'Liveweight gain', 'kg', 0.001, 1e6, 850, { gt: true }),
        I('price', 'Feed price', 'per kg', 0, 100, 0.28)],
      assumptions: ['Feed cost per kilogram of gain = FCR × feed price. Feed is usually the largest variable cost in meat production, which is why this figure decides finishing policy.',
        'It is feed cost only. Health, bedding, labour and mortality are not in it, and a ration that improves this figure while raising mortality is not an improvement.',
        'The currency is whatever was entered. The calculator does no conversion and attaches no unit beyond "per kg".'],
      compute: function (v) {
        var fcr = v.feed / v.gain, c = fcr * v.price;
        return { out: [['Feed conversion ratio', fcr, 'kg/kg'],
          ['Feed cost per kg of gain', c, 'per kg'],
          ['Total feed cost', v.feed * v.price, 'total'],
          ['Feed cost per 100 kg of gain', c * 100, 'per 100 kg']],
          work: ['FCR = ' + v.feed + ' / ' + v.gain + ' = ' + r(fcr),
            'Cost per kg gain = FCR × price = ' + r(fcr) + ' × ' + v.price + ' = ' + r(c),
            'Total feed cost = ' + v.feed + ' × ' + v.price + ' = ' + r(v.feed * v.price),
            'This is feed alone. Compare it against the sale price per kilogram, not against the margin.'] };
      },
      cases: [{ in: { feed: 2400, gain: 850, price: 0.28 }, expect: { 'Feed cost per kg of gain': 0.790588 }, tol: 1e-6 }] },

    { id: 'lia-girth-weight', title: 'Cattle weight from girth and length', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('girth', 'Heart girth', 'in', 10, 120, 70),
        I('length', 'Body length', 'in', 10, 120, 60)],
      assumptions: ['Schaeffer’s formula: weight in pounds = girth² × length / 300, with both measurements in inches. The divisor is empirical and the formula is a nineteenth-century field rule.',
        'It is an estimate with an error of several per cent on an individual animal, and it is biased by breed, condition and gut fill. It is a substitute for a scale, not an equal to one.',
        'Length is measured from the point of the shoulder to the pin bone. A different landmark changes the answer, which is why the method belongs in the record beside the weight.',
        'A weight from a tape and a weight from a crate are different measurements. The system records which, because comparing them produces a gain that is an artefact of the method.'],
      compute: function (v) {
        var lb = v.girth * v.girth * v.length / 300;
        var gcm = v.girth * 2.54, lcm = v.length * 2.54;
        return { out: [['Estimated weight', lb, 'lb'], ['Estimated weight', lb * 0.45359237, 'kg'],
          ['Heart girth', gcm, 'cm'], ['Body length', lcm, 'cm']],
          work: ['W(lb) = girth² × length / 300 = ' + v.girth + '² × ' + v.length + ' / 300 = ' + r(lb) + ' lb',
            'In kilograms: ' + r(lb) + ' × 0.45359237 = ' + r(lb * 0.45359237) + ' kg',
            'Record this as an estimate with its method. A tape weight and a crate weight must never be differenced to produce a gain.'] };
      },
      cases: [{ in: { girth: 70, length: 60 }, expect: { 'Estimated weight': 980.000000 }, tol: 1e-6 }] },

    { id: 'lia-pig-weight', title: 'Pig weight from girth and length', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('girth', 'Heart girth', 'in', 5, 80, 44),
        I('length', 'Body length', 'in', 5, 80, 42)],
      assumptions: ['The pig field rule: weight in pounds = girth² × length / 400. The divisor differs from the cattle rule because the body shape does.',
        'Like the cattle rule it is a field estimate with an error of several per cent, and it is worse on very lean or very fat animals than on average ones.',
        'Published variants add a correction term for small pigs. This implementation uses the plain form and says so rather than silently applying one.'],
      compute: function (v) {
        var lb = v.girth * v.girth * v.length / 400;
        return { out: [['Estimated weight', lb, 'lb'], ['Estimated weight', lb * 0.45359237, 'kg'],
          ['Heart girth', v.girth * 2.54, 'cm'], ['Body length', v.length * 2.54, 'cm']],
          work: ['W(lb) = girth² × length / 400 = ' + v.girth + '² × ' + v.length + ' / 400 = ' + r(lb) + ' lb',
            'In kilograms: ' + r(lb * 0.45359237) + ' kg',
            lb < 60 ? 'Below about 60 lb this rule loses accuracy; published variants add a correction that this implementation deliberately does not apply.'
              : 'An estimate. Record the method with the weight.'] };
      },
      cases: [{ in: { girth: 44, length: 42 }, expect: { 'Estimated weight': 203.280000 }, tol: 1e-6 }] },

    { id: 'lia-dressing', title: 'Dressing percentage', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('carcass', 'Carcass weight', 'kg', 0, 2000, 312),
        I('live', 'Liveweight', 'kg', 0.001, 2000, 560, { gt: true })],
      assumptions: ['Dressing percentage = carcass weight / liveweight × 100. It is the share of the live animal that becomes a saleable carcass.',
        'The liveweight must be the weight at slaughter, not the weight at the last farm weighing. Transport and lairage remove gut fill, and using a farm weight inflates the figure.',
        'Hot and cold carcass weights differ by roughly two per cent through chilling. Which one was used belongs in the record, because a payment is made on one of them.'],
      compute: function (v) {
        var d = v.carcass / v.live * 100;
        return { out: [['Dressing percentage', d, '%'],
          ['Non-carcass weight', v.live - v.carcass, 'kg'],
          ['Liveweight needed per kg of carcass', v.carcass ? v.live / v.carcass : 0, 'kg/kg']],
          work: ['Dressing % = carcass / live × 100 = ' + v.carcass + ' / ' + v.live + ' × 100 = ' + r(d) + '%',
            'Each kilogram of carcass needed ' + r(v.live / v.carcass) + ' kg of live animal.',
            'Use the slaughter liveweight. A farm weight taken before transport includes gut fill that the carcass does not.'] };
      },
      cases: [{ in: { carcass: 312, live: 560 }, expect: { 'Dressing percentage': 55.714286 }, tol: 1e-6 }] },

    { id: 'lia-clean-fleece', title: 'Clean fleece weight from greasy weight and yield', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('greasy', 'Greasy fleece weight', 'kg', 0, 30, 4.2),
        I('yield', 'Clean yield', '%', 1, 100, 62)],
      assumptions: ['Clean fleece = greasy weight × yield / 100. The yield comes from a laboratory test of a core sample and belongs in the record beside the weight.',
        'Clean yield is what the wool is paid on, and it varies widely with breed, environment and the amount of grease and vegetable matter in the fleece.',
        'A clean weight is derived, not measured. Storing it as though it were measured loses the yield it came from, and the yield is the part that changes.'],
      compute: function (v) {
        var c = v.greasy * v.yield / 100;
        return { out: [['Clean fleece weight', c, 'kg'],
          ['Non-wool fraction removed', v.greasy - c, 'kg'],
          ['Clean yield', v.yield, '%']],
          work: ['Clean = greasy × yield/100 = ' + v.greasy + ' × ' + (v.yield / 100) + ' = ' + r(c) + ' kg',
            'Removed in scouring: ' + r(v.greasy - c) + ' kg of grease, suint and vegetable matter.',
            'Store the greasy weight and the yield. The clean weight is derived from both and should never be stored alone.'] };
      },
      cases: [{ in: { greasy: 4.2, yield: 62 }, expect: { 'Clean fleece weight': 2.604000 }, tol: 1e-6 }] },

    { id: 'lia-conception-rate', title: 'Conception rate and services per conception', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('pregnancies', 'Confirmed pregnancies', 'count', 0, 100000, 38, { integer: true }),
        I('services', 'Services given', 'count', 1, 100000, 61, { integer: true })],
      check: function (v) { return v.pregnancies > v.services ? 'There cannot be more pregnancies than services.' : null; },
      assumptions: ['Conception rate = confirmed pregnancies / services × 100. Both counts must cover the same period and the same animals.',
        'It says nothing about how many cows were served. A herd with excellent conception and poor heat detection has a fine conception rate and an empty calving pattern — the 21-day pregnancy rate is the figure that captures both.',
        'A pregnancy confirmed at 30 days and one confirmed at 60 are different events: some of the first group will have lost the pregnancy. The diagnosis day belongs with the rate.'],
      compute: function (v) {
        var cr = v.pregnancies / v.services * 100;
        var spc = v.pregnancies ? v.services / v.pregnancies : 0;
        return { out: [['Conception rate', cr, '%'],
          ['Services per conception', spc, 'services'],
          ['Services', v.services, 'count'], ['Pregnancies', v.pregnancies, 'count'],
          ['Services that did not result in a pregnancy', v.services - v.pregnancies, 'count']],
          work: ['Conception rate = ' + v.pregnancies + ' / ' + v.services + ' × 100 = ' + r(cr) + '%',
            'Services per conception = ' + v.services + ' / ' + v.pregnancies + ' = ' + r(spc),
            'Both counts are shown above the rate deliberately: a rate without its denominator is an argument, not a measurement.'] };
      },
      cases: [{ in: { pregnancies: 38, services: 61 }, expect: { 'Conception rate': 62.295082, 'Services per conception': 1.605263 }, tol: 1e-6 }] },

    { id: 'lia-preg-rate', title: '21-day pregnancy rate', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('detected', 'Cows detected in heat', 'count', 0, 100000, 44, { integer: true }),
        I('eligible', 'Cows eligible to be detected', 'count', 1, 100000, 70, { integer: true }),
        I('pregnancies', 'Confirmed pregnancies', 'count', 0, 100000, 38, { integer: true }),
        I('services', 'Services given', 'count', 1, 100000, 61, { integer: true })],
      assumptions: ['Pregnancy rate = heat detection rate × conception rate. It is the share of eligible cows that become pregnant in a 21-day period, and it is the figure that captures reproductive throughput.',
        'Both factors are shown separately because the management responses are different: poor detection is a labour or technology problem, poor conception is a nutrition, semen or timing problem.',
        'Eligible means past the voluntary waiting period and not already pregnant. Getting that denominator wrong is the commonest way this figure is overstated.'],
      compute: function (v) {
        var hdr = v.detected / v.eligible * 100;
        var cr = v.pregnancies / v.services * 100;
        var pr = hdr * cr / 100;
        return { out: [['Heat detection rate', hdr, '%'], ['Conception rate', cr, '%'],
          ['21-day pregnancy rate', pr, '%'],
          ['Eligible cows', v.eligible, 'count'],
          ['Expected pregnancies per 21 days', v.eligible * pr / 100, 'count']],
          work: ['Heat detection rate = ' + v.detected + ' / ' + v.eligible + ' × 100 = ' + r(hdr) + '%',
            'Conception rate = ' + v.pregnancies + ' / ' + v.services + ' × 100 = ' + r(cr) + '%',
            'Pregnancy rate = ' + r(hdr) + '% × ' + r(cr) + '% = ' + r(pr) + '%',
            hdr < cr ? 'Detection is the binding constraint here, not conception. More straws will not fix it.'
              : 'Conception is the binding constraint here rather than detection.'] };
      },
      cases: [{ in: { detected: 44, eligible: 70, pregnancies: 38, services: 61 }, expect: { 'Heat detection rate': 62.857143, 'Conception rate': 62.295082, '21-day pregnancy rate': 39.156909 }, tol: 1e-6 }] },

    { id: 'lia-fertility', title: 'Egg fertility and hatchability', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('set', 'Eggs set', 'count', 1, 1000000, 11500, { integer: true }),
        I('fertile', 'Fertile eggs', 'count', 0, 1000000, 10400, { integer: true }),
        I('hatched', 'Chicks hatched', 'count', 0, 1000000, 9120, { integer: true })],
      check: function (v) {
        if (v.fertile > v.set) return 'There cannot be more fertile eggs than eggs set.';
        if (v.hatched > v.fertile) return 'There cannot be more chicks than fertile eggs.';
        return null;
      },
      assumptions: ['Fertility = fertile / set × 100. Hatchability = hatched / fertile × 100. Hatch of all eggs set = hatched / set × 100.',
        'The three are distinct and are routinely confused. Hatchability on fertile eggs is an incubation measure; hatch of all eggs set is a flock and incubation measure combined.',
        'Fertility is determined by candling or by breakout, and the two give different answers. Which method was used belongs with the figure.'],
      compute: function (v) {
        var fert = v.fertile / v.set * 100;
        var hatch = v.fertile ? v.hatched / v.fertile * 100 : 0;
        var hos = v.hatched / v.set * 100;
        return { out: [['Fertility', fert, '%'], ['Hatchability of fertile eggs', hatch, '%'],
          ['Hatch of all eggs set', hos, '%'],
          ['Infertile eggs', v.set - v.fertile, 'count'],
          ['Fertile eggs that did not hatch', v.fertile - v.hatched, 'count']],
          work: ['Fertility = ' + v.fertile + ' / ' + v.set + ' × 100 = ' + r(fert) + '%',
            'Hatchability = ' + v.hatched + ' / ' + v.fertile + ' × 100 = ' + r(hatch) + '%',
            'Hatch of all set = ' + v.hatched + ' / ' + v.set + ' × 100 = ' + r(hos) + '%',
            'The three figures answer different questions. A flock problem moves the first; an incubator problem moves the second.'] };
      },
      cases: [{ in: { set: 11500, fertile: 10400, hatched: 9120 }, expect: { 'Fertility': 90.434783, 'Hatchability of fertile eggs': 87.692308 }, tol: 1e-6 }] },

    { id: 'lia-hatchability', title: 'Hatchability of fertile eggs', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('hatched', 'Chicks hatched', 'count', 0, 1000000, 9120, { integer: true }),
        I('fertile', 'Fertile eggs incubated', 'count', 1, 1000000, 10400, { integer: true })],
      check: function (v) { return v.hatched > v.fertile ? 'There cannot be more chicks than fertile eggs.' : null; },
      assumptions: ['Hatchability = hatched / fertile × 100. It measures the incubation, because the infertile eggs have already been excluded.',
        'A fall in this figure points at the incubator — temperature, humidity, turning or ventilation — rather than at the breeder flock.',
        'Early and late embryo mortality have different causes and the same effect on this number. A breakout of the unhatched eggs is what separates them.'],
      compute: function (v) {
        var h = v.hatched / v.fertile * 100;
        return { out: [['Hatchability', h, '%'],
          ['Embryo losses', v.fertile - v.hatched, 'count'],
          ['Loss rate', 100 - h, '%']],
          work: ['Hatchability = ' + v.hatched + ' / ' + v.fertile + ' × 100 = ' + r(h) + '%',
            r(v.fertile - v.hatched) + ' fertile eggs did not hatch.',
            'Break out the unhatched eggs to separate early mortality from late. The rate alone cannot distinguish them.'] };
      },
      cases: [{ in: { hatched: 9120, fertile: 10400 }, expect: { 'Hatchability': 87.692308 }, tol: 1e-6 }] },

    { id: 'lia-hen-day', title: 'Hen-day egg production', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('eggs', 'Eggs collected', 'count', 0, 10000000, 7320, { integer: true }),
        I('hendays', 'Hen-days in the period', 'hen-days', 1, 10000000, 8400, { integer: true })],
      assumptions: ['Hen-day production = eggs / hen-days × 100. A hen-day is one bird present for one day, so the denominator accounts for birds that died or were removed during the period.',
        'This is the measure of how the birds that are present are performing. Hen-housed production, which uses the number originally housed, measures the flock including its losses.',
        'The two diverge exactly as mortality rises, and quoting whichever is higher is the standard way a poultry report misleads.'],
      compute: function (v) {
        var p = v.eggs / v.hendays * 100;
        return { out: [['Hen-day production', p, '%'],
          ['Eggs per hen-day', v.eggs / v.hendays, 'eggs'],
          ['Hen-days', v.hendays, 'hen-days'],
          ['Eggs', v.eggs, 'count']],
          work: ['Hen-day % = ' + v.eggs + ' / ' + v.hendays + ' × 100 = ' + r(p) + '%',
            'A hen-day is one bird present for one day. If the denominator is birds × days with no deduction for mortality, this is hen-housed production under the wrong name.'] };
      },
      cases: [{ in: { eggs: 7320, hendays: 8400 }, expect: { 'Hen-day production': 87.142857 }, tol: 1e-6 }] },

    { id: 'lia-hen-housed', title: 'Hen-housed egg production', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('eggs', 'Eggs collected', 'count', 0, 10000000, 7320, { integer: true }),
        I('housed', 'Birds originally housed', 'count', 1, 1000000, 300, { integer: true }),
        I('days', 'Days in the period', 'days', 1, 1000, 28, { integer: true })],
      assumptions: ['Hen-housed production = eggs / (birds housed × days) × 100. The denominator ignores mortality, so the figure includes the cost of birds lost.',
        'It is the economically honest measure: eggs are sold per bird placed, not per bird surviving.',
        'With no mortality it equals hen-day production exactly. The gap between the two is the production lost to mortality, and that gap is worth reporting on its own.'],
      compute: function (v) {
        var den = v.housed * v.days, p = v.eggs / den * 100;
        return { out: [['Hen-housed production', p, '%'],
          ['Denominator (birds × days)', den, 'bird-days'],
          ['Eggs per bird housed', v.eggs / v.housed, 'eggs'],
          ['Eggs per bird per day', v.eggs / den, 'eggs']],
          work: ['Denominator = ' + v.housed + ' × ' + v.days + ' = ' + den + ' bird-days',
            'Hen-housed % = ' + v.eggs + ' / ' + den + ' × 100 = ' + r(p) + '%',
            'With no mortality this equals hen-day production. The difference between the two is production lost to birds that died.'] };
      },
      cases: [{ in: { eggs: 7320, housed: 300, days: 28 }, expect: { 'Hen-housed production': 87.142857 }, tol: 1e-6 }] },

    { id: 'lia-egg-mass', title: 'Egg mass produced', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('henday', 'Hen-day production', '%', 0, 100, 87.142857),
        I('weight', 'Mean egg weight', 'g', 20, 120, 62.5),
        I('days', 'Days in the period', 'days', 1, 1000, 28, { integer: true })],
      assumptions: ['Egg mass per bird = hen-day% / 100 × mean egg weight × days, in grams. It combines rate and size into one figure, which is what feed efficiency in layers is computed against.',
        'Egg mass is the better production measure because a flock laying fewer, larger eggs can be producing the same mass. Rate alone hides that.',
        'The mean egg weight must come from a weighed sample over the period, not from a grading classification.'],
      compute: function (v) {
        var perBird = v.henday / 100 * v.weight * v.days;
        return { out: [['Egg mass per bird', perBird, 'g'],
          ['Egg mass per bird', perBird / 1000, 'kg'],
          ['Egg mass per bird per day', perBird / v.days, 'g/day'],
          ['Eggs per bird in the period', v.henday / 100 * v.days, 'eggs']],
          work: ['Egg mass = hen-day/100 × egg weight × days',
            '         = ' + (v.henday / 100) + ' × ' + v.weight + ' g × ' + v.days + ' = ' + r(perBird) + ' g per bird',
            'Feed efficiency in layers is feed per kilogram of egg mass, not feed per egg.'] };
      },
      cases: [{ in: { henday: 87.142857, weight: 62.5, days: 28 }, expect: { 'Egg mass per bird': 1524.999998 }, tol: 1e-5 }] },

    { id: 'lia-mortality', title: 'Mortality rate', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('deaths', 'Deaths', 'count', 0, 1000000, 14, { integer: true }),
        I('opening', 'Animals at risk', 'count', 1, 1000000, 640, { integer: true }),
        I('days', 'Days in the period', 'days', 1, 3650, 365, { integer: true })],
      assumptions: ['Mortality = deaths / animals at risk × 100 over the stated period. The period is part of the figure, not context.',
        'A count alone is not a rate. Fourteen deaths means nothing until it is fourteen out of how many, over how long — which is why all three inputs are required here.',
        'Animals at risk is properly animal-time, not a headcount at a date. Where a population changed materially during the period, the animal-days form is the right one and this simpler figure overstates or understates accordingly.'],
      compute: function (v) {
        var m = v.deaths / v.opening * 100;
        var annual = m * 365 / v.days;
        return { out: [['Mortality over the period', m, '%'],
          ['Annualised mortality', annual, '%/year'],
          ['Deaths', v.deaths, 'count'], ['Animals at risk', v.opening, 'count'],
          ['Period', v.days, 'days']],
          work: ['Mortality = ' + v.deaths + ' / ' + v.opening + ' × 100 = ' + r(m) + '% over ' + v.days + ' days',
            'Annualised = ' + r(m) + '% × 365/' + v.days + ' = ' + r(annual) + '% a year',
            'The denominator and the period are printed with the rate because without them it is not a measurement.'] };
      },
      cases: [{ in: { deaths: 14, opening: 640, days: 365 }, expect: { 'Mortality over the period': 2.187500, 'Annualised mortality': 2.187500 }, tol: 1e-6 }] },

    { id: 'lia-culling', title: 'Culling rate and herd turnover', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('culls', 'Animals culled', 'count', 0, 1000000, 152, { integer: true }),
        I('deaths', 'Animals died', 'count', 0, 1000000, 14, { integer: true }),
        I('present', 'Average number present', 'count', 1, 1000000, 620, { integer: true })],
      assumptions: ['Culling rate = culls / average present × 100. Turnover = (culls + deaths) / average present × 100.',
        'Culls and deaths are counted separately and then combined, because they mean different things: a cull is a decision and a death is a failure, and a herd with the same turnover from each has different problems.',
        'The denominator is the average number present over the period, not the number at its start or its end. On a growing or shrinking herd the choice moves the figure by several points.'],
      compute: function (v) {
        var c = v.culls / v.present * 100;
        var d = v.deaths / v.present * 100;
        var t = (v.culls + v.deaths) / v.present * 100;
        return { out: [['Culling rate', c, '%'], ['Death rate', d, '%'],
          ['Herd turnover', t, '%'],
          ['Implied mean herd life', t > 0 ? 100 / t : 0, 'years'],
          ['Deaths as a share of turnover', t > 0 ? d / t * 100 : 0, '%']],
          work: ['Culling rate = ' + v.culls + ' / ' + v.present + ' × 100 = ' + r(c) + '%',
            'Death rate = ' + v.deaths + ' / ' + v.present + ' × 100 = ' + r(d) + '%',
            'Turnover = ' + (v.culls + v.deaths) + ' / ' + v.present + ' × 100 = ' + r(t) + '%',
            'At this turnover the mean herd life is ' + r(100 / t) + ' years, which is the figure replacement policy is actually set by.'] };
      },
      cases: [{ in: { culls: 152, deaths: 14, present: 620 }, expect: { 'Culling rate': 24.516129, 'Herd turnover': 26.774194 }, tol: 1e-6 }] },

    { id: 'lia-turnover', title: 'Replacement requirement from turnover', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('present', 'Herd size', 'count', 1, 1000000, 620, { integer: true }),
        I('turnover', 'Annual turnover', '%', 0.1, 100, 26.774194),
        I('rearing', 'Rearing period', 'months', 1, 48, 24),
        I('loss', 'Losses during rearing', '%', 0, 100, 8)],
      assumptions: ['Replacements needed per year = herd size × turnover / 100. The number that must be started is higher, because some are lost during rearing.',
        'The rearing period determines how many animals are on the farm at once: a 24-month rearing period means two years of replacements are growing simultaneously.',
        'This is an arithmetic planning figure. It assumes a steady state, and a herd that is expanding or contracting needs the trajectory rather than this.'],
      compute: function (v) {
        var need = v.present * v.turnover / 100;
        var start = v.loss < 100 ? need / (1 - v.loss / 100) : 0;
        var onFarm = start * v.rearing / 12;
        return { out: [['Replacements needed each year', need, 'head'],
          ['Animals that must be started each year', start, 'head'],
          ['Replacements on the farm at once', onFarm, 'head'],
          ['Replacements as a share of the herd', v.present ? onFarm / v.present * 100 : 0, '%'],
          ['Animals lost in rearing each year', start - need, 'head']],
          work: ['Needed = ' + v.present + ' × ' + r(v.turnover) + '/100 = ' + r(need) + ' head a year',
            'Started = needed / (1 − loss) = ' + r(need) + ' / ' + (1 - v.loss / 100) + ' = ' + r(start) + ' head',
            'On farm at once = started × rearing/12 = ' + r(onFarm) + ' head',
            'Those animals need housing, feed and labour before they produce anything, which is the cost turnover actually carries.'] };
      },
      cases: [{ in: { present: 620, turnover: 26.774194, rearing: 24, loss: 8 }, expect: { 'Replacements needed each year': 166.000003, 'Animals that must be started each year': 180.434786 }, tol: 1e-4 }] },

    { id: 'lia-inbreeding', title: 'Inbreeding coefficient from pedigree paths', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('n1', 'Generations from the sire to the common ancestor', 'generations', 0, 20, 1, { integer: true }),
        I('n2', 'Generations from the dam to the common ancestor', 'generations', 0, 20, 1, { integer: true }),
        I('paths', 'Number of such paths', 'count', 1, 100, 2, { integer: true }),
        I('fa', 'Inbreeding of the common ancestor', '–', 0, 1, 0),
        I('depth', 'Pedigree depth available', 'generations', 1, 20, 3, { integer: true })],
      assumptions: ['Wright (1922): each path through a common ancestor contributes (1/2)^(n1+n2+1)·(1+F_A), and F is the sum over every path.',
        'This calculator takes identical paths and multiplies. A real pedigree has paths of different lengths through different ancestors, and the real F is the sum of all of them — this is the per-path arithmetic, not a pedigree walk.',
        'The classic results an implementation must reproduce: full sibs 0.25 (two paths, n1 = n2 = 1), half sibs 0.125 (one path), parent and offspring 0.25 (n1 = 0, n2 = 1), first cousins 0.0625 (two paths, n1 = n2 = 2).',
        'The pedigree depth is an input because it governs the interpretation: a low F from a two-generation pedigree means the pedigree is shallow, not that the animals are unrelated.'],
      compute: function (v) {
        var per = Math.pow(0.5, v.n1 + v.n2 + 1) * (1 + v.fa);
        var f = per * v.paths;
        return { out: [['Contribution of one path', per, '–'],
          ['Inbreeding coefficient F', f, '–'],
          ['Inbreeding coefficient F', f * 100, '%'],
          ['Paths counted', v.paths, 'count'],
          ['Pedigree depth used', v.depth, 'generations']],
          work: ['One path = (1/2)^(n1+n2+1) · (1 + F_A) = (1/2)^' + (v.n1 + v.n2 + 1) + ' × ' + (1 + v.fa) + ' = ' + r(per),
            'F = ' + v.paths + ' path(s) × ' + r(per) + ' = ' + r(f) + ' (' + r(f * 100) + '%)',
            v.depth <= 2 ? 'Only ' + v.depth + ' generations of pedigree. A low F here is a statement about the pedigree, not about the animals; flag it rather than ranking it as low risk.'
              : 'Computed over ' + v.depth + ' generations of pedigree, which must be reported with the coefficient.',
            'Checks: full sibs give 0.25, half sibs 0.125, parent × offspring 0.25, first cousins 0.0625.'] };
      },
      cases: [{ in: { n1: 1, n2: 1, paths: 2, fa: 0, depth: 3 }, expect: { 'Inbreeding coefficient F': 0.250000 }, tol: 1e-9 },
        { in: { n1: 1, n2: 1, paths: 1, fa: 0, depth: 3 }, expect: { 'Inbreeding coefficient F': 0.125000 }, tol: 1e-9 },
        { in: { n1: 0, n2: 1, paths: 1, fa: 0, depth: 2 }, expect: { 'Inbreeding coefficient F': 0.250000 }, tol: 1e-9 },
        { in: { n1: 2, n2: 2, paths: 2, fa: 0, depth: 4 }, expect: { 'Inbreeding coefficient F': 0.062500 }, tol: 1e-9 },
        { in: { n1: 1, n2: 1, paths: 1, fa: 0.25, depth: 4 }, expect: { 'Inbreeding coefficient F': 0.156250 }, tol: 1e-9 }] },

    { id: 'lia-relationship', title: 'Coefficient of relationship between two animals', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('sum', 'Sum of path contributions between them', '–', 0, 4, 0.5),
        I('fx', 'Inbreeding of the first animal', '–', 0, 1, 0),
        I('fy', 'Inbreeding of the second animal', '–', 0, 1, 0)],
      assumptions: ['The coefficient of relationship r = Σ paths / √((1+F_X)(1+F_Y)). The numerator is the numerator relationship between the two animals and the denominator corrects for their own inbreeding.',
        'For two non-inbred full sibs the sum of path contributions is 0.5 and r is 0.5. For half sibs it is 0.25, and for a parent and its offspring 0.5.',
        'The sum of path contributions is supplied here rather than computed, because computing it is a pedigree walk over the ancestor table and not an arithmetic step.',
        'r is not the same as the inbreeding of a prospective offspring. The offspring’s F is half the relationship between its parents when neither parent is inbred.'],
      compute: function (v) {
        var den = Math.sqrt((1 + v.fx) * (1 + v.fy));
        var r0 = den > 0 ? v.sum / den : 0;
        return { out: [['Coefficient of relationship r', r0, '–'],
          ['Relationship', r0 * 100, '%'],
          ['Correction denominator', den, '–'],
          ['F of a prospective offspring', r0 / 2, '–']],
          work: ['Denominator = √((1+F_X)(1+F_Y)) = √(' + (1 + v.fx) + ' × ' + (1 + v.fy) + ') = ' + r(den),
            'r = Σ paths / denominator = ' + v.sum + ' / ' + r(den) + ' = ' + r(r0),
            'A mating of these two would give an offspring with F = r/2 = ' + r(r0 / 2) + ', provided neither parent is itself inbred through the same ancestors.'] };
      },
      cases: [{ in: { sum: 0.5, fx: 0, fy: 0 }, expect: { 'Coefficient of relationship r': 0.500000 }, tol: 1e-9 },
        { in: { sum: 0.25, fx: 0, fy: 0 }, expect: { 'Coefficient of relationship r': 0.250000 }, tol: 1e-9 }] },

    { id: 'lia-ne', title: 'Effective population size', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('males', 'Breeding males', 'count', 1, 100000, 2, { integer: true }),
        I('females', 'Breeding females', 'count', 1, 1000000, 50, { integer: true })],
      assumptions: ['Wright (1931): Ne = 4·Nm·Nf / (Nm + Nf). It is dominated by the scarcer sex, which is why adding females to a flock with two males barely changes it.',
        'The invariant to check against: with equal numbers of each sex, Ne equals the headcount exactly. Twenty-five of each gives Ne = 50.',
        'This is the idealised form. Unequal family sizes, overlapping generations and non-random mating all reduce the real effective size below it, so treat this as an upper bound.'],
      compute: function (v) {
        var ne = 4 * v.males * v.females / (v.males + v.females);
        var df = ne > 0 ? 1 / (2 * ne) : 0;
        return { out: [['Effective population size', ne, '–'],
          ['Rate of inbreeding per generation', df, '–'],
          ['Rate of inbreeding per generation', df * 100, '%'],
          ['Headcount', v.males + v.females, 'count'],
          ['Ne as a share of headcount', (v.males + v.females) ? ne / (v.males + v.females) * 100 : 0, '%'],
          ['Generations to reach F = 0.10', df > 0 ? 0.10 / df : 0, 'generations']],
          work: ['Ne = 4·Nm·Nf / (Nm + Nf) = 4 × ' + v.males + ' × ' + v.females + ' / ' + (v.males + v.females) + ' = ' + r(ne),
            'ΔF = 1 / (2·Ne) = ' + r(df) + ' (' + r(df * 100) + '% per generation)',
            v.males < v.females / 5 ? 'The scarcer sex dominates. Adding females will barely move Ne; adding males will move it a great deal.'
              : 'The sexes are reasonably balanced, so Ne is close to the headcount.',
            'A conservation programme generally wants ΔF below 1% per generation, which needs Ne above 50.'] };
      },
      cases: [{ in: { males: 2, females: 50 }, expect: { 'Effective population size': 7.692308, 'Rate of inbreeding per generation': 0.065000 }, tol: 1e-6 },
        { in: { males: 25, females: 25 }, expect: { 'Effective population size': 50.000000 }, tol: 1e-9 }] },

    { id: 'lia-delta-f', title: 'Rate of inbreeding and its accumulation', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('ne', 'Effective population size', '–', 0.5, 100000, 7.692308, { gt: true }),
        I('gens', 'Generations', 'generations', 1, 100, 10, { integer: true }),
        I('f0', 'Starting inbreeding', '–', 0, 0.99, 0)],
      assumptions: ['ΔF = 1/(2·Ne) per generation, and inbreeding accumulates as F_t = 1 − (1 − ΔF)^t·(1 − F_0).',
        'The accumulation is compound, not linear. Quoting a per-generation rate without showing where it reaches after ten generations understates the problem.',
        'A generation is not a year. In cattle it is roughly four to five years, in sheep three to four, in poultry under one — so the same ΔF has very different consequences per decade by species.'],
      compute: function (v) {
        var df = 1 / (2 * v.ne);
        var ft = 1 - Math.pow(1 - df, v.gens) * (1 - v.f0);
        return { out: [['Rate of inbreeding per generation', df, '–'],
          ['Rate of inbreeding per generation', df * 100, '%'],
          ['Inbreeding after ' + v.gens + ' generations', ft, '–'],
          ['Inbreeding after ' + v.gens + ' generations', ft * 100, '%'],
          ['Generations to reach F = 0.10', df > 0 ? Math.log(0.9) / Math.log(1 - df) : 0, 'generations']],
          work: ['ΔF = 1/(2·Ne) = 1/(2 × ' + r(v.ne) + ') = ' + r(df),
            'F_t = 1 − (1 − ΔF)^t · (1 − F_0) = 1 − ' + r(Math.pow(1 - df, v.gens)) + ' × ' + (1 - v.f0) + ' = ' + r(ft),
            df > 0.01 ? 'Above 1% per generation. This is the threshold most conservation programmes work to stay under.'
              : 'Below 1% per generation, which is the usual conservation target.'] };
      },
      cases: [{ in: { ne: 7.692308, gens: 10, f0: 0 }, expect: { 'Rate of inbreeding per generation': 0.065000 }, tol: 1e-6 },
        { in: { ne: 50, gens: 10, f0: 0 }, expect: { 'Rate of inbreeding per generation': 0.010000 }, tol: 1e-9 }] },

    { id: 'lia-due-date', title: 'Expected parturition date', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('gest', 'Mean gestation for the species', 'days', 1, 400, 283, { integer: true }),
        I('elapsed', 'Days since service', 'days', 0, 400, 273, { integer: true }),
        I('spread', 'Normal variation around the mean', 'days', 0, 30, 5, { integer: true })],
      assumptions: ['The due date is the service date plus the species mean gestation. Nine species, nine constants, held as data: cattle and buffalo 283 and 310, sheep 147, goat 150, pig 114, horse 340.',
        'A due date from a mean is a planning aid, not a fact. Real parturition varies by days around the mean, which is why the window is shown alongside the date.',
        'Poultry do not gestate. A species with no gestation length must return no due date rather than a date computed from zero, which would be today.',
        'This calculator works in day counts rather than dates, so it has no time zone and no calendar to get wrong. A date of 18 March 2026 plus 283 days is 26 December 2026.'],
      compute: function (v) {
        var remaining = v.gest - v.elapsed;
        return { out: [['Days still to run', remaining, 'days'],
          ['Earliest of the window', remaining - v.spread, 'days'],
          ['Latest of the window', remaining + v.spread, 'days'],
          ['Gestation completed', v.gest ? v.elapsed / v.gest * 100 : 0, '%'],
          ['Window width', v.spread * 2, 'days']],
          work: ['Days to run = gestation − elapsed = ' + v.gest + ' − ' + v.elapsed + ' = ' + remaining + ' days',
            'Window = ' + (remaining - v.spread) + ' to ' + (remaining + v.spread) + ' days from today',
            remaining < 0 ? 'Overdue by ' + (-remaining) + ' days. An animal more than two weeks past a mean gestation is far more likely to have had an unrecorded parturition than a long one — check before planning around this.'
              : 'Present this as a window, not a date. The mean is the centre of a distribution several days wide.'] };
      },
      cases: [{ in: { gest: 283, elapsed: 273, spread: 5 }, expect: { 'Days still to run': 10, 'Earliest of the window': 5, 'Latest of the window': 15 }, tol: 1e-9 },
        { in: { gest: 114, elapsed: 90, spread: 2 }, expect: { 'Days still to run': 24 }, tol: 1e-9 }] },

    { id: 'lia-calving-interval', title: 'Calving interval and days open', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('open', 'Days open', 'days', 0, 500, 110, { integer: true }),
        I('gest', 'Gestation length', 'days', 1, 400, 283, { integer: true })],
      assumptions: ['Calving interval = days open + gestation. Days open is the number management can move; gestation is not.',
        'That distinction is the whole point of the calculator. Setting a calving-interval target puts pressure on a quantity that is mostly a biological constant.',
        'Days open runs from calving to conception, which means it is only known once a pregnancy is confirmed. Until then the animal contributes to an incomplete figure, and the two must not be mixed.'],
      compute: function (v) {
        var ci = v.open + v.gest;
        return { out: [['Calving interval', ci, 'days'],
          ['Calving interval', ci / 30.4375, 'months'],
          ['Days open', v.open, 'days'],
          ['Gestation (not movable)', v.gest, 'days'],
          ['Days open as a share of the interval', ci ? v.open / ci * 100 : 0, '%'],
          ['Calvings per cow per year', ci ? 365 / ci : 0, 'calvings']],
          work: ['Calving interval = days open + gestation = ' + v.open + ' + ' + v.gest + ' = ' + ci + ' days',
            'In months: ' + r(ci / 30.4375),
            'Only ' + r(v.open / ci * 100) + '% of this interval is movable. A target on the interval is a target on days open with extra steps.'] };
      },
      cases: [{ in: { open: 110, gest: 283 }, expect: { 'Calving interval': 393 }, tol: 1e-9 }] },

    { id: 'lia-ci-cost', title: 'Cost of an extended calving interval', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('actual', 'Actual calving interval', 'days', 200, 800, 428, { integer: true }),
        I('target', 'Target calving interval', 'days', 200, 800, 395, { integer: true }),
        I('cost', 'Cost per extra day', 'per day', 0, 100, 2.6),
        I('cows', 'Cows affected', 'count', 1, 100000, 240, { integer: true })],
      assumptions: ['Cost = (actual − target) × cost per day. The cost per day is a local figure combining lost milk, lost calf value and extra feed, and it varies widely between farms and years.',
        'The target is a management choice, not a biological constant. A 395-day interval is a common dairy target and is not right for every system.',
        'If the actual interval is below the target the result is negative, which is shown as a saving rather than hidden. A very short interval has its own costs that this figure does not capture.'],
      compute: function (v) {
        var extra = v.actual - v.target;
        var per = extra * v.cost;
        return { out: [['Days beyond target', extra, 'days'],
          ['Cost per cow', per, 'per cow'],
          ['Cost for the group', per * v.cows, 'total'],
          ['Cost per cow per year', per * 365 / v.actual, 'per cow/year']],
          work: ['Days beyond target = ' + v.actual + ' − ' + v.target + ' = ' + extra + ' days',
            'Cost per cow = ' + extra + ' × ' + v.cost + ' = ' + r(per),
            'For ' + v.cows + ' cows = ' + r(per * v.cows),
            extra < 0 ? 'The interval is shorter than the target, so this is a saving. Very short intervals carry their own costs, which this figure does not capture.'
              : 'The cost per day is a local figure. Derive it from this farm’s own milk price, calf value and feed cost rather than borrowing one.'] };
      },
      cases: [{ in: { actual: 428, target: 395, cost: 2.6, cows: 240 }, expect: { 'Days beyond target': 33, 'Cost per cow': 85.800000 }, tol: 1e-6 }] },

    { id: 'lia-thi', title: 'Temperature-humidity index', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('t', 'Air temperature', '\u00b0C', -10, 55, 30),
        I('rh', 'Relative humidity', '%', 0, 100, 50)],
      assumptions: ['NRC (1971): THI = (1.8T + 32) \u2212 (0.55 \u2212 0.0055\u00b7RH)\u00b7(1.8T \u2212 26), with T in degrees Celsius. It is the form most dairy heat-stress work uses.',
        'The invariant to check an implementation against: at 100% relative humidity the humidity term vanishes and THI equals 1.8T + 32 exactly, which is the temperature in degrees Fahrenheit.',
        'Thresholds are not part of the index and are not universal. Values around 68 to 72 are commonly cited as the onset of measurable production loss in high-yielding dairy cattle, and that is a population-specific finding rather than a constant.',
        'THI ignores air movement and radiation, both of which change what the animal experiences substantially. A shaded animal in a breeze at THI 78 is not in the same state as one in the sun in still air.'],
      compute: function (v) {
        var tf = 1.8 * v.t + 32;
        var thi = tf - (0.55 - 0.0055 * v.rh) * (1.8 * v.t - 26);
        return { out: [['Temperature-humidity index', thi, '\u2013'],
          ['Air temperature', tf, '\u00b0F'],
          ['Humidity adjustment applied', tf - thi, '\u2013'],
          ['Above the commonly cited 72 threshold', thi > 72 ? 1 : 0, '1 = yes'],
          ['Units above 72', Math.max(0, thi - 72), '\u2013']],
          work: ['1.8T + 32 = ' + r(tf) + ' \u00b0F',
            'THI = (1.8T + 32) \u2212 (0.55 \u2212 0.0055\u00b7RH)\u00b7(1.8T \u2212 26)',
            '    = ' + r(tf) + ' \u2212 (0.55 \u2212 ' + r(0.0055 * v.rh) + ') \u00d7 ' + r(1.8 * v.t - 26) + ' = ' + r(thi),
            v.rh >= 99.999 ? 'At saturation the humidity term is zero and THI equals the Fahrenheit temperature, which is the invariant this is checked against.'
              : 'Air movement and radiation are not in this index and both change what the animal actually experiences.'] };
      },
      cases: [{ in: { t: 30, rh: 50 }, expect: { 'Temperature-humidity index': 78.300000 }, tol: 1e-6 },
        { in: { t: 26, rh: 70 }, expect: { 'Temperature-humidity index': 75.368000 }, tol: 1e-6 },
        { in: { t: 35, rh: 40 }, expect: { 'Temperature-humidity index': 82.790000 }, tol: 1e-6 },
        { in: { t: 25, rh: 100 }, expect: { 'Temperature-humidity index': 77.000000, 'Air temperature': 77 }, tol: 1e-9 }] },

    { id: 'lia-thi-loss', title: 'Milk loss from heat stress', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('t', 'Air temperature', '\u00b0C', -10, 55, 30),
        I('rh', 'Relative humidity', '%', 0, 100, 50),
        I('threshold', 'Threshold THI', '\u2013', 60, 80, 72),
        I('slope', 'Loss per THI unit above threshold', 'kg/day', 0, 2, 0.26),
        I('cows', 'Cows affected', 'count', 1, 100000, 240, { integer: true })],
      assumptions: ['A linear loss above a threshold: loss = (THI \u2212 threshold) \u00d7 slope, and zero at or below the threshold. Both the threshold and the slope are inputs because both are population-specific.',
        'The 0.26 kg per THI unit default is a commonly cited figure for high-yielding dairy cattle and is not a constant. Ravagnolo, Misztal and Hoogenboom reported a decline of this order and the slope differs by yield level, breed and acclimatisation.',
        'The relationship is not really linear and it is not instantaneous: the loss follows the heat load with a lag of a day or more, and a single afternoon does not produce the full effect.',
        'This estimates lost milk only. Reduced intake, impaired fertility and increased lameness all follow heat stress and none of them are in this figure.'],
      compute: function (v) {
        var tf = 1.8 * v.t + 32;
        var thi = tf - (0.55 - 0.0055 * v.rh) * (1.8 * v.t - 26);
        var over = Math.max(0, thi - v.threshold);
        var loss = over * v.slope;
        return { out: [['Temperature-humidity index', thi, '\u2013'],
          ['Units above the threshold', over, '\u2013'],
          ['Estimated loss per cow', loss, 'kg/day'],
          ['Estimated loss for the group', loss * v.cows, 'kg/day'],
          ['Loss over a 30-day period', loss * v.cows * 30, 'kg']],
          work: ['THI = ' + r(thi),
            'Units above ' + v.threshold + ' = ' + r(over),
            'Loss per cow = ' + r(over) + ' \u00d7 ' + v.slope + ' = ' + r(loss) + ' kg/day',
            'For ' + v.cows + ' cows = ' + r(loss * v.cows) + ' kg/day',
            over === 0 ? 'At or below the threshold, so no loss is estimated. That is the model, not a measurement.'
              : 'The loss lags the heat load by a day or more and recovers slowly. A single hot afternoon does not produce the full figure.'] };
      },
      cases: [{ in: { t: 30, rh: 50, threshold: 72, slope: 0.26, cows: 240 }, expect: { 'Estimated loss per cow': 1.638000 }, tol: 1e-6 },
        { in: { t: 20, rh: 50, threshold: 72, slope: 0.26, cows: 240 }, expect: { 'Estimated loss per cow': 0 }, tol: 1e-9 }] },

    { id: 'lia-animal-units', title: 'Animal units from headcount and weight', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('head', 'Head', 'count', 1, 1000000, 120, { integer: true }),
        I('bw', 'Mean bodyweight', 'kg', 10, 1500, 520),
        I('ref', 'Reference animal unit weight', 'kg', 100, 1500, 453.59237)],
      assumptions: ['One animal unit is a 1 000 lb animal, which is 453.59237 kg exactly. AU = head × BW / reference, the linear form used in the NRCS National Range and Pasture Handbook.',
        'The linear form is the published convention and is what a stocking rate from a range-management source assumes. It is not the only convention: intake and heat production scale with metabolic weight, BW^0.75, and the metabolically scaled figure is shown below for comparison.',
        'The two diverge whenever the animals are far from the reference weight, and they diverge in opposite directions above and below it. Which convention produced a stocking figure belongs with the figure, because they are not interchangeable.',
        'Different authorities also use different reference weights. 453.59237 kg is the US convention; others use 500 kg, which changes every number here by about 10 per cent.'],
      compute: function (v) {
        var au = v.head * v.bw / v.ref;
        var metabolic = v.head * Math.pow(v.bw / v.ref, 0.75);
        return { out: [['Animal units', au, 'AU'],
          ['Animal units per head', au / v.head, 'AU/head'],
          ['Total liveweight', v.head * v.bw, 'kg'],
          ['Metabolically scaled equivalent', metabolic, 'AU'],
          ['Difference between the two conventions', au ? (metabolic - au) / au * 100 : 0, '%']],
          work: ['AU = head × BW / reference = ' + v.head + ' × ' + v.bw + ' / ' + v.ref + ' = ' + r(au) + ' AU',
            'Per head: ' + r(au / v.head) + ' AU',
            'Scaled by metabolic weight instead: head × (BW/ref)^0.75 = ' + r(metabolic) + ' AU',
            v.bw > v.ref ? 'These animals are heavier than the reference, so the metabolic figure is the lower of the two.'
              : v.bw < v.ref ? 'These animals are lighter than the reference, so the metabolic figure is the higher of the two.'
                : 'At exactly the reference weight the two conventions agree, which is the only weight at which they do.'] };
      },
      cases: [{ in: { head: 120, bw: 520, ref: 453.59237 }, expect: { 'Animal units': 137.568452, 'Total liveweight': 62400 }, tol: 1e-6 },
        { in: { head: 100, bw: 453.59237, ref: 453.59237 }, expect: { 'Animal units': 100, 'Metabolically scaled equivalent': 100 }, tol: 1e-9 }] },

    { id: 'lia-grazing-days', title: 'Grazing days from standing dry matter', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('mass', 'Standing dry matter available', 'kg DM', 1, 1000000, 28000),
        I('head', 'Head grazing', 'count', 1, 100000, 60, { integer: true }),
        I('bw', 'Mean bodyweight', 'kg', 10, 1500, 480),
        I('intake', 'Intake as a share of bodyweight', '%', 0.5, 6, 2.5),
        I('util', 'Utilisation of the standing mass', '%', 10, 100, 50)],
      assumptions: ['Grazing days = (standing DM × utilisation) / (head × BW × intake%). Every term is an estimate and the utilisation is the roughest of them.',
        'Utilisation at 50% is a common planning figure for set stocking; rotational grazing reaches higher and a standing crop trampled in wet weather reaches much lower.',
        'Standing mass must be measured and dated. Carrying last week’s figure forward is how a paddock gets over-grazed, because grass changes faster than a weekly measurement in both directions.',
        'The result is a planning number. It assumes no regrowth during the period, which makes it conservative on a long rotation and roughly right on a short one.'],
      compute: function (v) {
        var demand = v.head * v.bw * v.intake / 100;
        var avail = v.mass * v.util / 100;
        var days = demand > 0 ? avail / demand : 0;
        return { out: [['Grazing days', days, 'days'],
          ['Daily herd demand', demand, 'kg DM/day'],
          ['Usable dry matter', avail, 'kg DM'],
          ['Demand per head', demand / v.head, 'kg DM/day'],
          ['Dry matter wasted at this utilisation', v.mass - avail, 'kg DM']],
          work: ['Daily demand = ' + v.head + ' × ' + v.bw + ' kg × ' + (v.intake / 100) + ' = ' + r(demand) + ' kg DM/day',
            'Usable = ' + v.mass + ' × ' + (v.util / 100) + ' = ' + r(avail) + ' kg DM',
            'Grazing days = ' + r(avail) + ' / ' + r(demand) + ' = ' + r(days) + ' days',
            'No regrowth is assumed. On a rotation longer than about three weeks that makes this figure conservative.'] };
      },
      cases: [{ in: { mass: 28000, head: 60, bw: 480, intake: 2.5, util: 50 }, expect: { 'Grazing days': 19.444444, 'Daily herd demand': 720 }, tol: 1e-6 }] },

    { id: 'lia-stocking-density', title: 'Stocking density and space per head', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('area', 'Usable floor area', 'm²', 1, 100000, 540),
        I('head', 'Animals housed', 'count', 1, 1000000, 60, { integer: true }),
        I('bw', 'Mean bodyweight', 'kg', 0.5, 1500, 600)],
      assumptions: ['Space per head = usable area / head. Usable means the area the animals can actually lie and stand on, excluding feed passages, troughs and equipment.',
        'Stocking density in kilograms per square metre is the figure poultry and pig standards are written in; square metres per head is the figure cattle standards use. Both are shown.',
        'This is arithmetic, not a welfare standard. The legal or assurance minimum for the species, the system and the jurisdiction governs, and that minimum is not in this calculator.'],
      compute: function (v) {
        var per = v.area / v.head;
        var kgm2 = v.head * v.bw / v.area;
        return { out: [['Space per head', per, 'm²/head'],
          ['Stocking density', kgm2, 'kg/m²'],
          ['Animals per 100 m²', 100 / per, 'head'],
          ['Total liveweight housed', v.head * v.bw, 'kg']],
          work: ['Space per head = ' + v.area + ' / ' + v.head + ' = ' + r(per) + ' m²',
            'Density = ' + v.head + ' × ' + v.bw + ' / ' + v.area + ' = ' + r(kgm2) + ' kg/m²',
            'Exclude feed passages and equipment from the area. Including them is the commonest way a stocking figure is overstated.',
            'Check the result against the standard that applies to this species, system and jurisdiction. This calculator does not know it.'] };
      },
      cases: [{ in: { area: 540, head: 60, bw: 600 }, expect: { 'Space per head': 9.000000, 'Stocking density': 66.666667 }, tol: 1e-6 }] },

    { id: 'lia-cost-per-litre', title: 'Cost of production per litre', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('cost', 'Total cost for the period', 'total', 0, 1e9, 184000),
        I('litres', 'Litres produced in the period', 'L', 1, 1e9, 620000),
        I('days', 'Period length', 'days', 1, 3650, 365, { integer: true })],
      assumptions: ['Cost per litre = total cost / litres, both over the same period. The period is part of the figure: a cost per litre over a year and over one wet August are both legitimate and not the same number.',
        'Which costs are included decides the answer. Variable cost only, variable plus fixed, or full economic cost including unpaid family labour are three different figures and all three get called "cost per litre".',
        'Costs must be dated into the period they belong to rather than the period they were entered in. A December feed bill entered in January moves this figure by more than its useful precision.'],
      compute: function (v) {
        var c = v.cost / v.litres;
        return { out: [['Cost per litre', c, 'per L'],
          ['Litres per day', v.litres / v.days, 'L/day'],
          ['Cost per day', v.cost / v.days, 'per day'],
          ['Cost per 1 000 litres', c * 1000, 'per 1000 L'],
          ['Period', v.days, 'days']],
          work: ['Cost per litre = ' + v.cost + ' / ' + v.litres + ' = ' + r(c),
            'Over ' + v.days + ' days, that is ' + r(v.litres / v.days) + ' L/day at ' + r(v.cost / v.days) + ' per day.',
            'State which costs are in the numerator. Variable only, variable plus fixed, and full economic cost are three different answers to the same question.'] };
      },
      cases: [{ in: { cost: 184000, litres: 620000, days: 365 }, expect: { 'Cost per litre': 0.296774 }, tol: 1e-6 }] },

    { id: 'lia-gross-margin', title: 'Gross margin', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('revenue', 'Revenue', 'total', 0, 1e9, 268000),
        I('variable', 'Variable costs', 'total', 0, 1e9, 184000),
        I('units', 'Units produced', 'units', 1, 1e9, 620000),
        I('head', 'Head in the enterprise', 'count', 1, 1000000, 240, { integer: true })],
      assumptions: ['Gross margin = revenue − variable costs. Fixed costs are deliberately excluded, which is what makes it comparable between enterprises on one farm.',
        'It is not profit. An enterprise with a healthy gross margin and heavy fixed costs can lose money, and a gross margin quoted as profit is the commonest farm-accounting error.',
        'Variable costs are those that change with the scale of the enterprise: feed, veterinary, bedding, contract labour. Rent, depreciation and the farmer’s own labour are not among them.'],
      compute: function (v) {
        var gm = v.revenue - v.variable;
        return { out: [['Gross margin', gm, 'total'],
          ['Gross margin per unit', gm / v.units, 'per unit'],
          ['Gross margin per head', gm / v.head, 'per head'],
          ['Gross margin as a share of revenue', v.revenue ? gm / v.revenue * 100 : 0, '%'],
          ['Variable cost per unit', v.variable / v.units, 'per unit']],
          work: ['Gross margin = ' + v.revenue + ' − ' + v.variable + ' = ' + r(gm),
            'Per unit: ' + r(gm / v.units) + '; per head: ' + r(gm / v.head),
            'This is before any fixed cost. Rent, depreciation, finance and unpaid labour all still have to come out of it.'] };
      },
      cases: [{ in: { revenue: 268000, variable: 184000, units: 620000, head: 240 }, expect: { 'Gross margin': 84000 }, tol: 1e-9 }] },

    { id: 'lia-break-even', title: 'Break-even price', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('fixed', 'Fixed costs for the period', 'total', 0, 1e9, 42000),
        I('variable', 'Variable cost per unit', 'per unit', 0, 10000, 0.21),
        I('units', 'Units produced', 'units', 1, 1e9, 620000)],
      assumptions: ['Break-even price = variable cost per unit + fixed cost / units. It is the price at which the enterprise covers every cost in the two inputs and nothing more.',
        'It falls as volume rises, because the fixed cost is spread further. That is arithmetic, not an argument for expansion: expansion usually moves the fixed cost too.',
        'Whatever is left out of the two cost figures is left out of the answer. If unpaid family labour is not in the fixed cost, the break-even price is below the price the family needs.'],
      compute: function (v) {
        var fixedPer = v.fixed / v.units;
        var be = v.variable + fixedPer;
        return { out: [['Break-even price', be, 'per unit'],
          ['Fixed cost per unit', fixedPer, 'per unit'],
          ['Variable cost per unit', v.variable, 'per unit'],
          ['Total cost', v.fixed + v.variable * v.units, 'total'],
          ['Break-even price at double the volume', v.variable + fixedPer / 2, 'per unit']],
          work: ['Fixed per unit = ' + v.fixed + ' / ' + v.units + ' = ' + r(fixedPer),
            'Break-even = ' + v.variable + ' + ' + r(fixedPer) + ' = ' + r(be) + ' per unit',
            'At double the volume it falls to ' + r(v.variable + fixedPer / 2) + ' — but doubling output rarely leaves the fixed cost where it was.'] };
      },
      cases: [{ in: { fixed: 42000, variable: 0.21, units: 620000 }, expect: { 'Break-even price': 0.277742 }, tol: 1e-6 }] },

    { id: 'lia-payback', title: 'Simple payback period', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('capital', 'Capital cost', 'total', 0, 1e9, 9400),
        I('saving', 'Annual saving or extra margin', 'per year', 0.001, 1e9, 2650, { gt: true }),
        I('life', 'Expected useful life', 'years', 0.5, 50, 8)],
      assumptions: ['Simple payback = capital / annual saving. It ignores the time value of money, maintenance and the risk that the saving does not materialise.',
        'It is a screening figure, not an investment appraisal. A payback inside a third of the useful life is usually worth examining properly; one beyond the useful life is not an investment at all.',
        'The annual saving is the number to be sceptical about. A saving estimated from a supplier’s figures and a saving measured on this farm are different quantities.'],
      compute: function (v) {
        var y = v.capital / v.saving;
        return { out: [['Payback period', y, 'years'],
          ['Payback period', y * 12, 'months'],
          ['Saving over the useful life', v.saving * v.life, 'total'],
          ['Net over the useful life', v.saving * v.life - v.capital, 'total'],
          ['Payback as a share of useful life', v.life ? y / v.life * 100 : 0, '%']],
          work: ['Payback = capital / annual saving = ' + v.capital + ' / ' + v.saving + ' = ' + r(y) + ' years',
            'Over ' + v.life + ' years the saving totals ' + r(v.saving * v.life) + ', a net of ' + r(v.saving * v.life - v.capital),
            y > v.life ? 'The payback is longer than the useful life. This is not an investment; it is a cost.'
              : 'No discounting, no maintenance and no risk are in this figure. Treat it as a screen, not an appraisal.'] };
      },
      cases: [{ in: { capital: 9400, saving: 2650, life: 8 }, expect: { 'Payback period': 3.547170 }, tol: 1e-6 }] },

    { id: 'lia-eid-capacity', title: 'ISO 11784 identification code capacity', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('countrybits', 'Country code bits', 'bits', 1, 32, 10, { integer: true }),
        I('idbits', 'National identification bits', 'bits', 1, 48, 38, { integer: true }),
        I('animals', 'Animals identified per year', 'count', 1, 1e9, 2000000, { integer: true })],
      assumptions: ['The ISO 11784 code structure is 64 bits: 1 animal flag, 14 reserved, 1 data block flag, 10 country code and 38 national identification. The five fields sum to exactly 64, which is the check this implementation makes.',
        'The 38-bit national field gives 274 877 906 944 distinct codes per country, which is the number that makes exhaustion a non-issue and makes reuse unnecessary.',
        'Codes beginning 900 and above are manufacturer codes rather than country codes. A system that validates the first three digits against a country list will reject perfectly valid tags.',
        'The code is 15 decimal digits as read: three digits of country or manufacturer code and twelve of national identification. That is the form stored, as text, with its leading zeros intact.'],
      compute: function (v) {
        var total = 1 + 14 + 1 + v.countrybits + v.idbits;
        var cap = Math.pow(2, v.idbits);
        var countries = Math.pow(2, v.countrybits);
        return { out: [['Total code bits', total, 'bits'],
          ['Codes per country', cap, 'codes'],
          ['Distinct country codes', countries, 'codes'],
          ['Years of supply at this rate', v.animals ? cap / v.animals : 0, 'years'],
          ['Decimal digits needed', Math.ceil(Math.log10(cap)), 'digits']],
          work: ['Structure = 1 (animal) + 14 (reserved) + 1 (data block) + ' + v.countrybits + ' (country) + ' + v.idbits + ' (national) = ' + total + ' bits',
            'Codes per country = 2^' + v.idbits + ' = ' + cap,
            'At ' + v.animals + ' animals a year that is ' + r(cap / v.animals) + ' years of supply.',
            total !== 64 ? 'This does not sum to 64 bits, so it is not the ISO 11784 structure. The published assignment is 1 + 14 + 1 + 10 + 38.'
              : 'Sums to 64 bits, which matches the published structure.'] };
      },
      cases: [{ in: { countrybits: 10, idbits: 38, animals: 2000000 }, expect: { 'Total code bits': 64, 'Codes per country': 274877906944, 'Distinct country codes': 1024 }, tol: 1e-9 }] },

    { id: 'lia-db-growth', title: 'Database growth from recording rate', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('animals', 'Animals on the farm', 'count', 1, 1000000, 620, { integer: true }),
        I('rows', 'Rows per animal per day', 'rows', 0.01, 1000, 3),
        I('columns', 'Columns per row', 'columns', 1, 200, 12, { integer: true }),
        I('bytes', 'Mean bytes per column', 'bytes', 1, 500, 14),
        I('years', 'Years to project', 'years', 1, 50, 5)],
      assumptions: ['Rows per year = animals × rows per animal per day × 365. The byte figure adds a 27-byte per-row overhead and a 1.6× allowance for indexes.',
        'The per-row overhead and the index factor are estimates, labelled as such. A real figure comes from measuring the table after a month of use, which is the measurement this projection is a stand-in for.',
        'The audit table is usually the one that decides when a disk fills, because it grows faster than the table it audits. Project that one separately rather than assuming it follows.',
        'Projections of this kind are reliably wrong about the shape of growth and roughly right about its order of magnitude, which is all that a disk-sizing decision needs.'],
      compute: function (v) {
        var rowsYear = v.animals * v.rows * 365;
        var rowBytes = 27 + v.columns * v.bytes;
        var bytesYear = rowsYear * rowBytes * 1.6;
        var total = bytesYear * v.years;
        return { out: [['Rows added per year', rowsYear, 'rows'],
          ['Bytes per row including overhead', rowBytes, 'bytes'],
          ['Growth per year', bytesYear, 'bytes'],
          ['Growth per year', bytesYear / 1073741824, 'GiB'],
          ['Total after ' + v.years + ' years', total / 1073741824, 'GiB'],
          ['Rows after ' + v.years + ' years', rowsYear * v.years, 'rows']],
          work: ['Rows per year = ' + v.animals + ' × ' + v.rows + ' × 365 = ' + r(rowsYear),
            'Bytes per row = 27 overhead + ' + v.columns + ' × ' + v.bytes + ' = ' + rowBytes + ' bytes',
            'Growth = rows × bytes × 1.6 index allowance = ' + r(bytesYear / 1073741824) + ' GiB a year',
            'The overhead and the index allowance are estimates. Measure the real table after a month and replace them.'] };
      },
      cases: [{ in: { animals: 620, rows: 3, columns: 12, bytes: 14, years: 5 }, expect: { 'Rows added per year': 678900, 'Bytes per row including overhead': 195, 'Growth per year': 211816800 }, tol: 1e-3 }] },

    { id: 'lia-index-depth', title: 'Index depth and lookup cost', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('rows', 'Rows in the table', 'rows', 1, 1e12, 678900),
        I('fanout', 'Index fanout per page', 'entries', 2, 1000, 100, { integer: true })],
      assumptions: ['Depth ≈ ceil(log_fanout(rows)). It is the number of index pages a lookup reads before it reaches the row, and it is the reason an indexed lookup stays fast as a table grows.',
        'The fanout depends on the key size and the page size. A hundred entries per page is a reasonable figure for a short integer key on a 16 KB page and a poor one for a long text key.',
        'The useful comparison is against a scan: a table of this size with no usable index reads every row, which is the difference between three page reads and several thousand.',
        'This is a model of a B-tree, not a measurement of one. EXPLAIN on the real query is what settles whether an index is being used at all.'],
      compute: function (v) {
        var depth = v.rows <= 1 ? 1 : Math.ceil(Math.log(v.rows) / Math.log(v.fanout));
        var pages = Math.ceil(v.rows / v.fanout);
        return { out: [['Index depth', depth, 'levels'],
          ['Page reads for an indexed lookup', depth, 'reads'],
          ['Leaf pages', pages, 'pages'],
          ['Rows read by a full scan', v.rows, 'rows'],
          ['Ratio of scan to indexed lookup', depth ? v.rows / depth : 0, '×']],
          work: ['Depth = ceil(log_' + v.fanout + '(' + v.rows + ')) = ' + depth + ' levels',
            'An indexed lookup reads about ' + depth + ' pages; a full scan reads ' + v.rows + ' rows.',
            'Growing the table tenfold adds at most one level. That is the whole argument for the index.',
            'Verify with EXPLAIN. type: ALL on a table this size means none of this applies.'] };
      },
      cases: [{ in: { rows: 678900, fanout: 100 }, expect: { 'Index depth': 3, 'Leaf pages': 6789 }, tol: 1e-9 }] },

    { id: 'lia-backup-size', title: 'Backup size and retention', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('db', 'Database size', 'GiB', 0.001, 100000, 1),
        I('ratio', 'Compression ratio', '×', 1, 20, 4),
        I('device', 'Backup device capacity', 'GB', 1, 1000000, 500),
        I('daily', 'Backups kept per day', 'count', 1, 24, 1, { integer: true })],
      assumptions: ['Compressed dump size = database size / compression ratio. The ratio is the thing to measure rather than assume: dumps of numeric tables commonly compress between three and six times.',
        'The device capacity is in GB (10^9) because that is how devices are sold, while the database size is in GiB (2^30) because that is how filesystems report it. Mixing the two silently is a 7% error.',
        'Retention in days is only meaningful if the backups are verified. An unverified backup occupies space and provides nothing, and the retention figure then measures storage rather than safety.',
        'A backup kept where the server can delete it is not protected against the failure that matters most. The device must accept appends and refuse overwrites.'],
      compute: function (v) {
        var dbBytes = v.db * 1073741824;
        var per = dbBytes / v.ratio;
        var deviceBytes = v.device * 1e9;
        var days = per > 0 ? Math.floor(deviceBytes / (per * v.daily)) : 0;
        return { out: [['Size of one backup', per / 1073741824, 'GiB'],
          ['Size of one backup', per / 1e9, 'GB'],
          ['Backups the device holds', Math.floor(deviceBytes / per), 'backups'],
          ['Days of retention', days, 'days'],
          ['Space used per year', per * v.daily * 365 / 1073741824, 'GiB/year']],
          work: ['One backup = ' + v.db + ' GiB / ' + v.ratio + ' = ' + r(per / 1073741824) + ' GiB',
            'Device = ' + v.device + ' GB = ' + r(deviceBytes / 1073741824) + ' GiB',
            'Retention = device / (backup × ' + v.daily + ' a day) = ' + days + ' days',
            'Measure the real compression ratio on the first dump and replace the assumption. And restore one, or none of this means anything.'] };
      },
      cases: [{ in: { db: 1, ratio: 4, device: 500, daily: 1 }, expect: { 'Size of one backup': 0.25 }, tol: 1e-9 }] },

    { id: 'lia-track-storage', title: 'Storage for animal location tracking', version: '1.0.0', group: 'Livestock IIMS (LIA)',
      inputs: [I('fixes', 'Position fixes per hour', 'fixes/h', 0.1, 360, 4),
        I('hours', 'Hours tracked per day', 'h', 0.1, 24, 24),
        I('animals', 'Animals tracked', 'count', 1, 100000, 240, { integer: true }),
        I('days', 'Days of history to keep', 'days', 1, 3650, 365, { integer: true }),
        I('bytes', 'Bytes per fix', 'bytes', 8, 500, 48)],
      assumptions: ['Storage = fixes per hour × hours × animals × days × bytes per fix. A fix at 48 bytes is a time, two coordinates and an accuracy, stored as numbers rather than as text.',
        'Storing coordinates as text roughly triples this figure and makes every spatial query a parse. The 48-byte figure assumes they are not.',
        'The fix rate is the lever. Four an hour answers "which paddock" and forty an hour answers "what was she doing", and the second question costs ten times as much to keep.',
        'A tracking table needs a retention policy from the first day. It is the one table in this system whose growth is set by a configuration value rather than by the herd.'],
      compute: function (v) {
        var perAnimalDay = v.fixes * v.hours * v.bytes;
        var total = perAnimalDay * v.animals * v.days;
        return { out: [['Storage for the retention period', total / 1073741824, 'GiB'],
          ['Storage per animal per day', perAnimalDay, 'bytes'],
          ['Storage per day for the herd', perAnimalDay * v.animals / 1048576, 'MiB/day'],
          ['Fixes per animal per day', v.fixes * v.hours, 'fixes'],
          ['Total fixes retained', v.fixes * v.hours * v.animals * v.days, 'fixes']],
          work: ['Per animal per day = ' + v.fixes + ' × ' + v.hours + ' × ' + v.bytes + ' = ' + r(perAnimalDay) + ' bytes',
            'Herd per day = ' + r(perAnimalDay * v.animals / 1048576) + ' MiB',
            'Over ' + v.days + ' days for ' + v.animals + ' animals = ' + r(total / 1073741824) + ' GiB',
            'Halving the fix rate halves this. Decide what question the track has to answer before setting it.'] };
      },
      cases: [{ in: { fixes: 4, hours: 24, animals: 240, days: 365, bytes: 48 }, expect: { 'Storage per animal per day': 4608, 'Total fixes retained': 8409600 }, tol: 1e-9 }] },

    /* ======================================================= Greenhouse IIMS (GHA)
       Eighty-eight calculators for the Greenhouse IIMS Engineering Academy. Every reference case
       below was computed first by an independent Python implementation of the same published
       relation, and a cross-check compares every expected value here against that implementation,
       so a transcription error cannot survive. No value anywhere is a measurement. */

    { id: 'gha-svp', title: 'Saturation vapour pressure (Buck)', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('t', 'Air temperature', '°C', -40, 60, 24)],
      assumptions: ['Buck (1981) over water: e_s(T) = 0.61121 · exp((18.678 − T/234.5) · T / (257.14 + T)), with T in degrees Celsius and e_s in kilopascals.',
        'The invariant to check an implementation against: at 0 °C the exponent is zero and e_s equals the leading coefficient, 0.61121 kPa, exactly.',
        'Over ice below 0 °C a different Buck coefficient set applies. This calculator uses the over-water form throughout, which is what greenhouse practice uses.',
        'This is the saturation pressure of the air at its own temperature. The pressure at an evaporating surface uses that surface temperature, which on a sunlit leaf is several kelvin higher.'],
      compute: function (v) {
        var es = 0.61121 * Math.exp((18.678 - v.t / 234.5) * v.t / (257.14 + v.t));
        return { out: [['Saturation vapour pressure', es, 'kPa'],
          ['Saturation vapour pressure in millibar', es * 10, 'mbar'],
          ['Saturation vapour pressure in pascal', es * 1000, 'Pa']],
          work: ['e_s = 0.61121 · exp((18.678 − ' + r(v.t / 234.5) + ') · ' + v.t + ' / ' + r(257.14 + v.t) + ')',
            '    = ' + r(es) + ' kPa',
            v.t === 0 ? 'At 0 °C the exponent vanishes and the result is the leading coefficient exactly.'
              : 'Saturation pressure roughly doubles every eleven kelvin, which is why a relative humidity setpoint changes meaning with temperature.'] };
      },
      cases: [{ in: { t: 24 }, expect: { 'Saturation vapour pressure': 2.984487517 }, tol: 1e-7 },
        { in: { t: 18 }, expect: { 'Saturation vapour pressure': 2.063908612 }, tol: 1e-7 },
        { in: { t: 0 }, expect: { 'Saturation vapour pressure': 0.61121 }, tol: 1e-12 }] },

    { id: 'gha-vpd', title: 'Vapour pressure deficit, air and leaf', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('t', 'Air temperature', '°C', -10, 60, 24),
        I('rh', 'Relative humidity', '%', 0, 100, 70),
        I('tleaf', 'Leaf temperature', '°C', -10, 60, 26)],
      assumptions: ['Air deficit is e_s(T_air) − e_s(T_air)·RH/100. Leaf-to-air deficit is e_s(T_leaf) − e_s(T_air)·RH/100: saturation at the evaporating surface minus the actual vapour pressure of the air.',
        'The invariant: at 100 per cent relative humidity with the leaf at air temperature, both deficits are exactly zero.',
        'Leaf temperature on a sunlit leaf commonly runs 2 to 4 K above air temperature and can fall below it on a clear night, which reverses the sign of the difference between the two figures.',
        'A band of roughly 0.45 to 1.25 kPa is often quoted for fruiting vegetable crops. That is a cultivar-specific and stage-specific finding, not a constant.'],
      compute: function (v) {
        function es(T) { return 0.61121 * Math.exp((18.678 - T / 234.5) * T / (257.14 + T)); }
        var esa = es(v.t), ea = esa * v.rh / 100, vpdAir = esa - ea, vpdLeaf = es(v.tleaf) - ea;
        return { out: [['Air vapour pressure deficit', vpdAir, 'kPa'],
          ['Leaf-to-air vapour pressure deficit', vpdLeaf, 'kPa'],
          ['Saturation vapour pressure of the air', esa, 'kPa'],
          ['Actual vapour pressure', ea, 'kPa'],
          ['Saturation vapour pressure at leaf temperature', es(v.tleaf), 'kPa']],
          work: ['e_s(air) = ' + r(esa) + ' kPa, actual e = ' + r(esa) + ' × ' + (v.rh / 100) + ' = ' + r(ea) + ' kPa',
            'Air VPD = ' + r(esa) + ' − ' + r(ea) + ' = ' + r(vpdAir) + ' kPa',
            'Leaf VPD = e_s(' + v.tleaf + ' °C) − ' + r(ea) + ' = ' + r(es(v.tleaf)) + ' − ' + r(ea) + ' = ' + r(vpdLeaf) + ' kPa',
            'The plant responds to the leaf figure. Control and log both, labelled separately.'] };
      },
      cases: [{ in: { t: 24, rh: 70, tleaf: 26 }, expect: { 'Air vapour pressure deficit': 0.8953462552, 'Leaf-to-air vapour pressure deficit': 1.27326057, 'Actual vapour pressure': 2.089141262 }, tol: 1e-7 },
        { in: { t: 18, rh: 70, tleaf: 18 }, expect: { 'Air vapour pressure deficit': 0.6191725836, 'Leaf-to-air vapour pressure deficit': 0.6191725836 }, tol: 1e-7 },
        { in: { t: 24, rh: 100, tleaf: 24 }, expect: { 'Air vapour pressure deficit': 0 }, tol: 1e-12 }] },

    { id: 'gha-dewpoint', title: 'Dew point', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('t', 'Air temperature', '°C', -10, 60, 24),
        I('rh', 'Relative humidity', '%', 1, 100, 70)],
      assumptions: ['The Buck relation is inverted numerically by bisection rather than by an approximate closed form, so the result is consistent with the saturation-pressure calculator to the stated tolerance.',
        'The invariant: at 100 per cent relative humidity the dew point equals the air temperature exactly.',
        'Dew point is the temperature at which condensation begins on a surface. The margin that matters in a greenhouse is the dew point against the coldest surface in the house, which is usually the inside of the cover on a clear night.',
        'Condensation on the crop is a fungal infection route. Condensation on the cover is an energy and a drip problem, and anti-drip film changes where it goes rather than whether it forms.'],
      compute: function (v) {
        function es(T) { return 0.61121 * Math.exp((18.678 - T / 234.5) * T / (257.14 + T)); }
        var e = es(v.t) * v.rh / 100, lo = -80, hi = v.t, mid;
        for (var i = 0; i < 200; i++) { mid = (lo + hi) / 2; if (es(mid) < e) lo = mid; else hi = mid; }
        var td = (lo + hi) / 2;
        return { out: [['Dew point', td, '°C'],
          ['Margin above dew point', v.t - td, 'K'],
          ['Actual vapour pressure', e, 'kPa']],
          work: ['Actual vapour pressure e = e_s(' + v.t + ') × ' + (v.rh / 100) + ' = ' + r(e) + ' kPa',
            'Solve e_s(T_d) = e for T_d by bisection: T_d = ' + r(td) + ' °C',
            'Margin = ' + v.t + ' − ' + r(td) + ' = ' + r(v.t - td) + ' K',
            'Any surface in the house colder than ' + r(td) + ' °C will carry condensation.'] };
      },
      cases: [{ in: { t: 24, rh: 70 }, expect: { 'Dew point': 18.193319 }, tol: 1e-5 },
        { in: { t: 20, rh: 80 }, expect: { 'Dew point': 16.4466715 }, tol: 1e-5 },
        { in: { t: 20, rh: 100 }, expect: { 'Dew point': 20 }, tol: 1e-9 }] },

    { id: 'gha-abs-humidity', title: 'Absolute humidity', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('t', 'Air temperature', '°C', -10, 60, 24),
        I('rh', 'Relative humidity', '%', 0, 100, 70)],
      assumptions: ['The ideal gas law applied to water vapour: ρ_v = e / (R_v · T), with e in pascals, R_v = 461.5 J/kg·K and T in kelvin.',
        'Absolute humidity is the quantity a dehumidification calculation needs, because removing humidity means removing a mass of water and the latent heat that goes with it.',
        'Water vapour departs slightly from ideal behaviour; the error at greenhouse temperatures and pressures is well under one per cent and far smaller than the sensor accuracy.',
        'This figure also gives the condensation rate directly: the difference in absolute humidity between the air and a saturated surface at its temperature, times the air exchange, is the mass removed.'],
      compute: function (v) {
        function es(T) { return 0.61121 * Math.exp((18.678 - T / 234.5) * T / (257.14 + T)); }
        var e = es(v.t) * v.rh / 100, ah = 1000 * (e * 1000) / (461.5 * (v.t + 273.15));
        return { out: [['Absolute humidity', ah, 'g/m³'],
          ['Actual vapour pressure', e, 'kPa'],
          ['Water in 1000 m³ of this air', ah, 'kg per 1000 m³']],
          work: ['e = ' + r(e) + ' kPa = ' + r(e * 1000) + ' Pa',
            'ρ_v = e / (R_v · T) = ' + r(e * 1000) + ' / (461.5 × ' + r(v.t + 273.15) + ') = ' + r(ah / 1000) + ' kg/m³',
            '    = ' + r(ah) + ' g/m³',
            'Dehumidifying means removing this mass and paying its latent heat, about 2.45 MJ per kilogram.'] };
      },
      cases: [{ in: { t: 24, rh: 70 }, expect: { 'Absolute humidity': 15.23422504 }, tol: 1e-6 },
        { in: { t: 20, rh: 50 }, expect: { 'Absolute humidity': 8.642035685 }, tol: 1e-6 }] },

    { id: 'gha-q10', title: 'Q10 temperature coefficient', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('q10', 'Q10 coefficient', '–', 1, 5, 2, { gt: true }),
        I('t1', 'Reference temperature', '°C', -10, 60, 17),
        I('t2', 'New temperature', '°C', -10, 60, 22)],
      assumptions: ['Rate multiplier = Q10^((T2 − T1)/10). Q10 is the factor by which a biological rate changes for a ten-kelvin rise.',
        'The invariant: a ten-kelvin rise gives exactly the Q10 value, and a zero rise gives exactly one.',
        'Q10 near 2 is a common figure for plant dark respiration over a moderate range. It is not a constant: it falls at high temperature and it differs between processes and species.',
        'The relation breaks down outside the range over which it was fitted, and above the optimum a rate falls rather than continuing to rise.'],
      compute: function (v) {
        var m = Math.pow(v.q10, (v.t2 - v.t1) / 10);
        return { out: [['Rate multiplier', m, '–'],
          ['Percentage change', (m - 1) * 100, '%'],
          ['Temperature difference', v.t2 - v.t1, 'K']],
          work: ['multiplier = ' + v.q10 + '^((' + v.t2 + ' − ' + v.t1 + ')/10) = ' + v.q10 + '^' + r((v.t2 - v.t1) / 10) + ' = ' + r(m),
            Math.abs((v.t2 - v.t1) - 10) < 1e-12 ? 'A ten-kelvin rise returns the Q10 value itself, which is the definition.'
              : 'Raising temperature without raising light raises respiration and loses assimilate, which is what this multiplier prices.'] };
      },
      cases: [{ in: { q10: 2, t1: 17, t2: 22 }, expect: { 'Rate multiplier': 1.414213562 }, tol: 1e-8 },
        { in: { q10: 2, t1: 17, t2: 27 }, expect: { 'Rate multiplier': 2 }, tol: 1e-12 },
        { in: { q10: 2.3, t1: 15, t2: 25 }, expect: { 'Rate multiplier': 2.3 }, tol: 1e-12 }] },

    { id: 'gha-cover-area', title: 'Tunnel cover area and cover-to-floor ratio', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('length', 'Tunnel length', 'm', 1, 300, 30, { gt: true }),
        I('span', 'Clear span', 'm', 1, 30, 8, { gt: true })],
      assumptions: ['A semicircular profile of radius span/2: curved area = length × π · span/2, and each gable is a semicircle of area π · (span/2)² / 2.',
        'The cover-to-floor ratio is the multiplier on every transmission heat loss figure, because loss scales with cover area and production with floor area.',
        'A real tunnel is rarely an exact semicircle; a gothic or elliptical profile has a different arc length for the same span and height, and the area should be taken from the actual geometry.',
        'This figure excludes the area of doors, vents and any overlap, and it is the geometric area rather than the length of film to buy.'],
      compute: function (v) {
        var rad = v.span / 2, arc = Math.PI * rad, curved = v.length * arc,
          gables = Math.PI * rad * rad, total = curved + gables, floor = v.length * v.span;
        return { out: [['Curved cover area', curved, 'm²'],
          ['Gable area, both ends', gables, 'm²'],
          ['Total cover area', total, 'm²'],
          ['Floor area', floor, 'm²'],
          ['Cover-to-floor ratio', total / floor, '–']],
          work: ['arc over the hoop = π × ' + r(rad) + ' = ' + r(arc) + ' m',
            'curved area = ' + v.length + ' × ' + r(arc) + ' = ' + r(curved) + ' m²',
            'two gables = π × ' + r(rad) + '² = ' + r(gables) + ' m²',
            'total = ' + r(total) + ' m² over ' + r(floor) + ' m² of floor, a ratio of ' + r(total / floor),
            'Every watt of transmission loss is multiplied by that ratio when it is expressed per square metre of production.'] };
      },
      cases: [{ in: { length: 30, span: 8 }, expect: { 'Curved cover area': 376.9911184, 'Gable area, both ends': 50.26548246, 'Total cover area': 427.2566009, 'Floor area': 240, 'Cover-to-floor ratio': 1.780235837 }, tol: 1e-6 },
        { in: { length: 50, span: 9.6 }, expect: { 'Floor area': 480, 'Total cover area': 826.3645316 }, tol: 1e-6 }] },

    { id: 'gha-transmission', title: 'Effective light transmission', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('tau', 'Cover transmission', '–', 0, 1, 0.65),
        I('shade', 'Structural shading fraction', '–', 0, 0.9, 0.12),
        I('dirt', 'Soiling loss fraction', '–', 0, 0.9, 0.05)],
      assumptions: ['The three losses are multiplied, not added: τ_eff = τ · (1 − shade) · (1 − dirt). Adding them overstates the loss and the error grows with each term.',
        'Cover transmission from a datasheet is measured at normal incidence on clean, new material. Both of those conditions fail in service, which is what the other two terms exist for.',
        'Structural shading depends on the sun angle and so varies through the day and the year. A single fraction is a daily mean at best and should be measured rather than assumed.',
        'Soiling is a maintenance variable. On a film house it can reach ten per cent within a season near a dusty road, and it recovers with washing.'],
      compute: function (v) {
        var eff = v.tau * (1 - v.shade) * (1 - v.dirt);
        return { out: [['Effective transmission', eff, '–'],
          ['Effective transmission as a percentage', eff * 100, '%'],
          ['Total loss against the datasheet figure', (v.tau - eff) / v.tau * 100, '%']],
          work: ['τ_eff = ' + v.tau + ' × (1 − ' + v.shade + ') × (1 − ' + v.dirt + ')',
            '      = ' + v.tau + ' × ' + r(1 - v.shade) + ' × ' + r(1 - v.dirt) + ' = ' + r(eff),
            'The datasheet figure of ' + v.tau + ' becomes ' + r(eff) + ' in service, a reduction of ' + r((v.tau - eff) / v.tau * 100) + ' per cent.',
            'This is the figure the daily light integral calculation must use, not the datasheet one.'] };
      },
      cases: [{ in: { tau: 0.65, shade: 0.12, dirt: 0.05 }, expect: { 'Effective transmission': 0.5434 }, tol: 1e-9 },
        { in: { tau: 0.90, shade: 0.08, dirt: 0 }, expect: { 'Effective transmission': 0.828 }, tol: 1e-9 }] },

    { id: 'gha-area-from-target', title: 'Growing area from a production target', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('target', 'Annual production target', 'kg/yr', 1, 1e7, 60000, { gt: true }),
        I('yieldpa', 'Yield per square metre per year', 'kg/m²/yr', 0.1, 200, 50, { gt: true })],
      assumptions: ['Growing area = target / yield per square metre per year. The direction matters: planning runs from the target backwards to an area, never from an available plot forwards.',
        'The yield figure carries the whole uncertainty. It is specific to the crop, the cultivar, the production system, the climate and the season length, and a figure from a different climate overstates area productivity by a large multiple.',
        'This is growing area, not footprint. The usable-fraction calculator converts one to the other, and the difference is the paths, the plant room, the packing area and the vehicle access.',
        'Record the source of the yield figure beside the result. An area derived from an unsourced yield is an area nobody can defend at a feasibility review.'],
      compute: function (v) {
        var a = v.target / v.yieldpa;
        return { out: [['Growing area required', a, 'm²'],
          ['Growing area in hectares', a / 10000, 'ha'],
          ['Production per hectare', v.yieldpa * 10000 / 1000, 't/ha/yr']],
          work: ['area = ' + v.target + ' / ' + v.yieldpa + ' = ' + r(a) + ' m²',
            '     = ' + r(a / 10000) + ' ha',
            'Write the source of the yield figure next to this number before it is used anywhere else.'] };
      },
      cases: [{ in: { target: 60000, yieldpa: 50 }, expect: { 'Growing area required': 1200 }, tol: 1e-9 },
        { in: { target: 25000, yieldpa: 40 }, expect: { 'Growing area required': 625 }, tol: 1e-9 }] },

    { id: 'gha-usable-area', title: 'Footprint from growing area', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('grow', 'Growing area required', 'm²', 1, 1e6, 1200, { gt: true }),
        I('frac', 'Usable fraction', '–', 0.3, 1, 0.78, { gt: true })],
      assumptions: ['Footprint = growing area / usable fraction. The fraction should be derived by listing every non-growing function with an area, not assumed at a round 0.8.',
        'Typical derived fractions fall between 0.75 and 0.85 for a production house. A propagation or packing-heavy operation is lower, and a single-crop tunnel with external services is higher.',
        'The non-growing area is not overhead. It is the paths, the plant room, the packing area, the tank bund, the storage and the vehicle turning circle, and a house built without them puts those functions outside in the rain.',
        'Check the resulting footprint against the structural grid of the chosen house type, then iterate on the production target rather than on the fraction.'],
      compute: function (v) {
        var fp = v.grow / v.frac;
        return { out: [['Footprint required', fp, 'm²'],
          ['Non-growing area', fp - v.grow, 'm²'],
          ['Non-growing area as a percentage', (1 - v.frac) * 100, '%'],
          ['Footprint in hectares', fp / 10000, 'ha']],
          work: ['footprint = ' + v.grow + ' / ' + v.frac + ' = ' + r(fp) + ' m²',
            'non-growing = ' + r(fp) + ' − ' + v.grow + ' = ' + r(fp - v.grow) + ' m²',
            'List what occupies those ' + r(fp - v.grow) + ' m², function by function, and the fraction becomes a derived figure rather than an assumption.'] };
      },
      cases: [{ in: { grow: 1200, frac: 0.78 }, expect: { 'Footprint required': 1538.461538, 'Non-growing area': 338.4615385 }, tol: 1e-6 },
        { in: { grow: 600, frac: 0.85 }, expect: { 'Footprint required': 705.8823529 }, tol: 1e-6 }] },

    { id: 'gha-rain-harvest', title: 'Rainwater harvest from a roof', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('area', 'Collection area in plan', 'm²', 1, 1e6, 1540, { gt: true }),
        I('rain', 'Annual rainfall', 'mm', 1, 5000, 620, { gt: true }),
        I('cr', 'Runoff coefficient', '–', 0.1, 1, 0.9, { gt: true })],
      assumptions: ['Harvest = plan area × rainfall × runoff coefficient, with rainfall in millimetres giving litres per square metre directly.',
        'The collection area is the plan area, not the surface area of the cover. A curved roof collects the rain that falls on its shadow, not on its skin.',
        'The runoff coefficient accounts for first flush, gutter overshoot in heavy rain and evaporation from a warm surface. Values between 0.8 and 0.95 are usual for a smooth greenhouse roof.',
        'An annual total says nothing about storage. Monthly rainfall against monthly demand is what sizes a tank, and in a dry season the annual figure is irrelevant.'],
      compute: function (v) {
        var m3 = v.area * v.rain * v.cr / 1000;
        return { out: [['Annual harvest', m3, 'm³'],
          ['Annual harvest in litres', m3 * 1000, 'L'],
          ['Average daily yield', m3 * 1000 / 365, 'L/day']],
          work: ['harvest = ' + v.area + ' m² × ' + v.rain + ' mm × ' + v.cr + ' / 1000',
            '        = ' + r(m3) + ' m³ per year, an average of ' + r(m3 * 1000 / 365) + ' L/day',
            'Size the tank from monthly rainfall against monthly demand. This annual total cannot do it.'] };
      },
      cases: [{ in: { area: 1540, rain: 620, cr: 0.9 }, expect: { 'Annual harvest': 859.32 }, tol: 1e-9 },
        { in: { area: 427.3, rain: 800, cr: 0.85 }, expect: { 'Annual harvest': 290.564 }, tol: 1e-9 }] },

    { id: 'gha-water-demand', title: 'Daily water demand and peak flow', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('area', 'Growing area', 'm²', 1, 1e6, 1200, { gt: true }),
        I('depth', 'Daily application depth', 'mm/day', 0.1, 30, 4.5, { gt: true }),
        I('events', 'Irrigation events per day', '–', 1, 48, 6, { gt: true }),
        I('minutes', 'Minutes per event', 'min', 0.5, 240, 12, { gt: true })],
      assumptions: ['Daily volume = area × depth / 1000. Peak flow = daily volume divided by the total irrigating time, because nothing in the network ever experiences the daily average.',
        'The peak flow is what sizes the pump, the main, the filter and the storage. Sizing from the daily volume is the commonest hydraulic error in small installations and it understates the duty by an order of magnitude.',
        'If zones are irrigated in sequence rather than together, the peak flow is that of one zone and the total time is the sum of the zone times. Compute it both ways and size for the arrangement actually used.',
        'The application depth comes from the transpiration estimate plus the intended drain fraction, not from the transpiration alone.'],
      compute: function (v) {
        var daily = v.area * v.depth / 1000, hours = v.events * v.minutes / 60,
          peak = daily / hours, perEvent = daily / v.events;
        return { out: [['Daily volume', daily, 'm³/day'],
          ['Peak flow', peak, 'm³/h'],
          ['Volume per event', perEvent, 'm³'],
          ['Total irrigating time', hours, 'h/day'],
          ['Ratio of peak flow to daily average flow', peak / (daily / 24), '–']],
          work: ['daily = ' + v.area + ' × ' + v.depth + ' / 1000 = ' + r(daily) + ' m³/day',
            'irrigating time = ' + v.events + ' × ' + v.minutes + ' min = ' + r(hours) + ' h',
            'peak flow = ' + r(daily) + ' / ' + r(hours) + ' = ' + r(peak) + ' m³/h',
            'That is ' + r(peak / (daily / 24)) + ' times the daily average, and it is the only flow worth sizing on.'] };
      },
      cases: [{ in: { area: 1200, depth: 4.5, events: 6, minutes: 12 }, expect: { 'Daily volume': 5.4, 'Peak flow': 4.5, 'Volume per event': 0.9 }, tol: 1e-9 },
        { in: { area: 240, depth: 3.0, events: 4, minutes: 10 }, expect: { 'Daily volume': 0.72, 'Peak flow': 1.08 }, tol: 1e-9 }] },

    { id: 'gha-degree-hours', title: 'Heating degree-hours and energy', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('tin', 'Inside setpoint', '°C', -10, 40, 18),
        I('tout', 'Mean outside temperature over the period', '°C', -40, 40, -2),
        I('hours', 'Hours in the period', 'h', 1, 8760, 2400, { gt: true })],
      assumptions: ['Degree-hours = (T_in − T_out) × hours, counted only where the difference is positive. Multiply by the heat loss coefficient U·A to get energy.',
        'Using one mean temperature over a long period understates the energy, because loss is linear in the difference but the heating plant is not available below its capacity. A proper integral sums hour by hour from a climate record.',
        'Solar gain is excluded. On a sunny winter day the gain can exceed the loss for several hours, which a degree-hour sum over the whole period does not see.',
        'This calculation sizes annual energy. Peak capacity comes from the design-day heat loss calculation, which is a different number and a different question.'],
      compute: function (v) {
        var dt = Math.max(0, v.tin - v.tout), dh = dt * v.hours;
        return { out: [['Degree-hours', dh, 'K·h'],
          ['Temperature difference', dt, 'K'],
          ['Energy per unit of U·A', dh / 1000, 'kWh per W/K']],
          work: ['ΔT = ' + v.tin + ' − (' + v.tout + ') = ' + r(dt) + ' K',
            'degree-hours = ' + r(dt) + ' × ' + v.hours + ' = ' + r(dh) + ' K·h',
            'Energy = U·A × degree-hours. For the worked tunnel at U·A = 2991 W/K that is ' + r(2991 * dh / 1e6) + ' MWh over this period.',
            'Sum hour by hour from a real climate record before this figure is used in a budget.'] };
      },
      cases: [{ in: { tin: 18, tout: -2, hours: 2400 }, expect: { 'Degree-hours': 48000 }, tol: 1e-9 },
        { in: { tin: 18, tout: 8, hours: 1500 }, expect: { 'Degree-hours': 15000 }, tol: 1e-9 }] },

    { id: 'gha-breakeven', title: 'Break-even production volume', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('fixed', 'Annual fixed cost', 'currency/yr', 0, 1e8, 48000),
        I('price', 'Price received', 'currency/kg', 0, 1000, 1.85, { gt: true }),
        I('varcost', 'Variable cost', 'currency/kg', 0, 1000, 0.92)],
      assumptions: ['Break-even volume = fixed cost / (price − variable cost). The denominator is the contribution per kilogram, and when it is small the break-even volume is very sensitive to both terms.',
        'Fixed cost means finance, insurance, non-scaling labour, maintenance and the minimum energy charge. Variable cost means energy, water, nutrient, substrate, packaging and picking.',
        'Do this before the design, not after it. It is the only point at which stopping the project is cheap.',
        'A single break-even figure is the centre of a sensitivity table, not a conclusion. Run yield down twenty per cent, price down twenty per cent and energy up fifty per cent, then all three together.'],
      compute: function (v) {
        var contrib = v.price - v.varcost;
        if (contrib <= 0) {
          return { out: [['Contribution per unit', contrib, 'currency/kg']],
            work: ['Price does not exceed variable cost, so no volume breaks even. The project loses money on every kilogram.'] };
        }
        var q = v.fixed / contrib;
        return { out: [['Break-even volume', q, 'kg/yr'],
          ['Contribution per unit', contrib, 'currency/kg'],
          ['Break-even revenue', q * v.price, 'currency/yr'],
          ['Contribution margin', contrib / v.price * 100, '%']],
          work: ['contribution = ' + v.price + ' − ' + v.varcost + ' = ' + r(contrib) + ' per kg',
            'break-even = ' + v.fixed + ' / ' + r(contrib) + ' = ' + r(q) + ' kg/yr',
            'Compare that with the production target. The difference, as a percentage, is the whole margin for a bad year.'] };
      },
      cases: [{ in: { fixed: 48000, price: 1.85, varcost: 0.92 }, expect: { 'Break-even volume': 51612.90323, 'Contribution per unit': 0.93 }, tol: 1e-5 },
        { in: { fixed: 20000, price: 2.40, varcost: 1.10 }, expect: { 'Break-even volume': 15384.61538 }, tol: 1e-5 }] },

    { id: 'gha-roi', title: 'Return on investment', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('profit', 'Annual net profit', 'currency/yr', -1e8, 1e8, 11400),
        I('capital', 'Capital invested', 'currency', 1, 1e9, 95000, { gt: true })],
      assumptions: ['Return on investment = annual net profit / capital invested, expressed as a percentage. It is a ratio of one year to the whole investment and it ignores the timing of everything.',
        'It takes no account of the cost of capital, of inflation, or of the fact that a greenhouse produces nothing in its first season.',
        'For a project with uneven cash flows, a discounted measure is the right tool and this one is a screening figure only.',
        'Compare it against the return available with no risk and no work. A greenhouse returning less than a deposit account is a hobby with a business plan attached.'],
      compute: function (v) {
        var roi = v.profit / v.capital * 100;
        var rows = [['Return on investment', roi, '%']];
        if (v.profit > 0) rows.push(['Years of profit to equal the capital', v.capital / v.profit, 'yr']);
        return { out: rows,
          work: ['ROI = ' + v.profit + ' / ' + v.capital + ' × 100 = ' + r(roi) + ' per cent',
            'This ignores the timing of every cash flow and the cost of capital. Use a discounted measure before committing.'] };
      },
      cases: [{ in: { profit: 11400, capital: 95000 }, expect: { 'Return on investment': 12 }, tol: 1e-9 },
        { in: { profit: 4000, capital: 50000 }, expect: { 'Return on investment': 8 }, tol: 1e-9 }] },

    { id: 'gha-payback', title: 'Simple payback period', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('capital', 'Capital cost', 'currency', 1, 1e9, 95000, { gt: true }),
        I('netflow', 'Annual net cash flow', 'currency/yr', 0, 1e8, 11400, { gt: true })],
      assumptions: ['Payback = capital / annual net cash flow. Simple payback ignores the time value of money and everything that happens after the payback point.',
        'Check the result against the service life of the shortest-lived capital item. A nine-year payback on a house whose cover is replaced at year six pays for the building twice.',
        'Cash flow in the first season is usually negative and in the second is usually below the steady figure. A flat annual flow flatters the result.',
        'It is a screening tool. It says how long the money is at risk, not whether the project is worth doing.'],
      compute: function (v) {
        var p = v.capital / v.netflow;
        return { out: [['Payback period', p, 'yr'],
          ['Payback period in months', p * 12, 'months'],
          ['Annual return implied', v.netflow / v.capital * 100, '%']],
          work: ['payback = ' + v.capital + ' / ' + v.netflow + ' = ' + r(p) + ' years',
            'Now put the cover replacement, the sensor replacements and the first-season shortfall in and recompute.'] };
      },
      cases: [{ in: { capital: 95000, netflow: 11400 }, expect: { 'Payback period': 8.333333333 }, tol: 1e-8 },
        { in: { capital: 60000, netflow: 15000 }, expect: { 'Payback period': 4 }, tol: 1e-12 }] },

    { id: 'gha-wind-pressure', title: 'Wind velocity pressure and surface load', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('v', 'Design wind speed', 'm/s', 1, 80, 28, { gt: true }),
        I('rho', 'Air density', 'kg/m³', 0.8, 1.4, 1.25, { gt: true }),
        I('cp', 'Pressure coefficient magnitude', '–', 0, 3, 0.7)],
      assumptions: ['Velocity pressure q = ½ · ρ · v², and the surface pressure is q multiplied by the pressure coefficient for that surface.',
        'The design wind speed is a return-period value from the loading standard in force where the structure stands. A mean annual figure from a weather summary understates it, and this calculation then squares the understatement.',
        'Pressure coefficients are tabulated by shape, by surface and by wind direction, and they are negative on most greenhouse roofs, which means suction. The internal pressure case with a vent open or a door blown in must be combined with the external one.',
        'This gives a characteristic pressure. The design value needs the partial factors and the load combinations from the standard, which are not applied here.'],
      compute: function (v) {
        var q = 0.5 * v.rho * v.v * v.v, p = q * v.cp;
        return { out: [['Velocity pressure', q, 'Pa'],
          ['Surface pressure', p, 'Pa'],
          ['Mass equivalent', p / 9.80665, 'kg/m²'],
          ['Force on 10 m²', p * 10, 'N']],
          work: ['q = ½ × ' + v.rho + ' × ' + v.v + '² = ' + r(q) + ' Pa',
            'surface pressure = ' + r(q) + ' × ' + v.cp + ' = ' + r(p) + ' Pa',
            'as a mass equivalent that is ' + r(p / 9.80665) + ' kg/m² acting on the surface',
            'On a roof the coefficient is usually negative: this acts outwards, and a light frame can be lifted off its foundations by it.'] };
      },
      cases: [{ in: { v: 28, rho: 1.25, cp: 0.7 }, expect: { 'Velocity pressure': 490, 'Surface pressure': 343, 'Mass equivalent': 34.97626611 }, tol: 1e-6 },
        { in: { v: 36, rho: 1.25, cp: 0.8 }, expect: { 'Velocity pressure': 810, 'Surface pressure': 648 }, tol: 1e-9 }] },

    { id: 'gha-snow-load', title: 'Snow load on a greenhouse roof', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('sk', 'Characteristic ground snow load', 'kN/m²', 0, 10, 0.6),
        I('mu', 'Shape coefficient', '–', 0, 2, 0.8, { gt: true }),
        I('ce', 'Exposure coefficient', '–', 0.5, 1.5, 1.0, { gt: true }),
        I('ct', 'Thermal coefficient', '–', 0.5, 1.5, 1.0, { gt: true })],
      assumptions: ['Roof snow load = μ · C_e · C_t · s_k, the form used by the Eurocode family. The ground snow load, the shape coefficient and the two modifiers all come from the standard in force where the structure stands.',
        'The thermal coefficient is where a heated greenhouse is normally given credit for melting snow, and taking that credit means the structure fails when the heating does. Check the full load with C_t = 1.0 and no heat.',
        'Drifting against a gutter, a wall or an adjacent span produces a local load well above the uniform figure, and it is a separate load case rather than a factor on this one.',
        'Fresh snow is around 100 kg/m³ and old wet snow can exceed 400. The depth equivalent here assumes 100 kg/m³ and is a illustration of the load, not a design depth.'],
      compute: function (v) {
        var s = v.mu * v.ce * v.ct * v.sk * 1000;
        return { out: [['Snow load on roof', s, 'N/m²'],
          ['Snow load in kilonewtons per square metre', s / 1000, 'kN/m²'],
          ['Mass equivalent', s / 9.80665, 'kg/m²'],
          ['Depth of fresh snow equivalent', s / (100 * 9.80665) * 1000, 'mm']],
          work: ['s = ' + v.mu + ' × ' + v.ce + ' × ' + v.ct + ' × ' + v.sk + ' kN/m² = ' + r(s / 1000) + ' kN/m²',
            '  = ' + r(s) + ' N/m², a mass equivalent of ' + r(s / 9.80665) + ' kg/m²',
            'At a fresh-snow density of 100 kg/m³ that is about ' + r(s / (100 * 9.80665) * 1000) + ' mm of snow.',
            'Now check the same structure with the heating off, because a power cut in a snowstorm is one load case and not two.'] };
      },
      cases: [{ in: { sk: 0.6, mu: 0.8, ce: 1.0, ct: 1.0 }, expect: { 'Snow load on roof': 480, 'Depth of fresh snow equivalent': 489.4637822 }, tol: 1e-6 },
        { in: { sk: 1.2, mu: 0.8, ce: 0.8, ct: 1.0 }, expect: { 'Snow load on roof': 768 }, tol: 1e-9 }] },

    { id: 'gha-crop-load', title: 'Crop load on trusses and wires', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('mass', 'Supported crop mass per square metre', 'kg/m²', 0, 100, 18, { gt: true }),
        I('rows', 'Rows sharing one support line', '–', 1, 10, 1),
        I('spacing', 'Support line spacing', 'm', 0.2, 10, 1.0, { gt: true })],
      assumptions: ['Crop load = supported mass per square metre × g, applied as a distributed load on whatever carries the support wires.',
        'A high-wire tomato or cucumber crop hangs its entire mass from the structure. That mass is a permanent load for most of the year and it grows through the season.',
        'Published masses for a mature high-wire crop fall roughly between 10 and 25 kg/m² depending on crop and stage. Use the figure for the crop actually planned, at its heaviest.',
        'This is the distributed load. A picking trolley, a person on a lowering operation or a hanging gutter are point loads and are separate cases.'],
      compute: function (v) {
        var q = v.mass * 9.80665, perLine = q * v.spacing / v.rows;
        return { out: [['Crop load', q, 'N/m²'],
          ['Load per metre of support line', perLine, 'N/m'],
          ['Mass on a 30 m support line', v.mass * v.spacing / v.rows * 30, 'kg']],
          work: ['q = ' + v.mass + ' kg/m² × 9.80665 = ' + r(q) + ' N/m²',
            'per metre of line = ' + r(q) + ' × ' + v.spacing + ' / ' + v.rows + ' = ' + r(perLine) + ' N/m',
            'Over a 30 m line that is ' + r(v.mass * v.spacing / v.rows * 30) + ' kg hanging from the structure.',
            'This load is present for most of the year and rises through the season, so it combines with snow rather than alternating with it.'] };
      },
      cases: [{ in: { mass: 18, rows: 1, spacing: 1.0 }, expect: { 'Crop load': 176.5197 }, tol: 1e-6 },
        { in: { mass: 25, rows: 1, spacing: 1.0 }, expect: { 'Crop load': 245.16625 }, tol: 1e-6 }] },

    { id: 'gha-footing-size', title: 'Footing area from bearing capacity', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('load', 'Column load', 'kN', 0.1, 10000, 42, { gt: true }),
        I('bearing', 'Allowable bearing pressure', 'kPa', 10, 2000, 150, { gt: true })],
      assumptions: ['Area = load / allowable bearing pressure. This is the serviceability check against the ground, not a structural check of the footing itself.',
        'The allowable bearing pressure must come from a site investigation or from the geotechnical provisions of the loading standard. A presumed value from a table is a starting point and carries its own conditions.',
        'This sizes the footing for the downward case only. The uplift case is a separate check on the mass of the footing, and on a light greenhouse it is usually the one that governs.',
        'The self-weight of the footing adds to the load it carries, so a large footing partly consumes its own capacity. For small footings the effect is minor and it is not included here.'],
      compute: function (v) {
        var a = v.load / v.bearing, side = Math.sqrt(a);
        return { out: [['Area required', a, 'm²'],
          ['Square side', side, 'm'],
          ['Square side in millimetres', side * 1000, 'mm'],
          ['Circular diameter equivalent', 2 * Math.sqrt(a / Math.PI), 'm']],
          work: ['A = ' + v.load + ' kN / ' + v.bearing + ' kPa = ' + r(a) + ' m²',
            'square side = √' + r(a) + ' = ' + r(side) + ' m, or ' + r(side * 1000) + ' mm',
            'Now check the uplift case separately: the mass of this footing against the wind suction, with a factor of safety.'] };
      },
      cases: [{ in: { load: 42, bearing: 150 }, expect: { 'Area required': 0.28, 'Square side': 0.5291502622 }, tol: 1e-9 },
        { in: { load: 80, bearing: 200 }, expect: { 'Area required': 0.4, 'Square side': 0.632455532 }, tol: 1e-9 }] },

    { id: 'gha-uplift-anchor', title: 'Anchor mass against wind uplift', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('uplift', 'Uplift pressure', 'Pa', 1, 5000, 343, { gt: true }),
        I('area', 'Roof area carried by one anchor', 'm²', 0.1, 500, 24, { gt: true }),
        I('density', 'Anchor material density', 'kg/m³', 500, 4000, 2400, { gt: true }),
        I('fos', 'Factor of safety', '–', 1, 5, 1.5, { gt: true })],
      assumptions: ['Required mass = uplift pressure × tributary area × factor of safety / g, and the volume follows from the material density.',
        'This counts the mass of the anchor alone. Soil friction on a buried block, and the weight of soil above a widened base, both add resistance and both need a geotechnical basis before they are relied on.',
        'The factor of safety against overturning and uplift is set by the standard in force, and 1.5 here is a placeholder rather than a recommendation.',
        'The structure itself has mass, and on a glazed house that mass is a large part of the resistance. On a film tunnel it is almost none, which is why the anchor dominates.'],
      compute: function (v) {
        var f = v.uplift * v.area, m = f * v.fos / 9.80665, vol = m / v.density;
        return { out: [['Total uplift force', f, 'N'],
          ['Mass required', m, 'kg'],
          ['Concrete volume required', vol, 'm³'],
          ['Cube side equivalent', Math.pow(vol, 1 / 3), 'm']],
          work: ['uplift force = ' + v.uplift + ' Pa × ' + v.area + ' m² = ' + r(f) + ' N',
            'mass = ' + r(f) + ' × ' + v.fos + ' / 9.80665 = ' + r(m) + ' kg',
            'volume at ' + v.density + ' kg/m³ = ' + r(vol) + ' m³, a cube of about ' + r(Math.pow(vol, 1 / 3)) + ' m',
            'Soil friction and the weight of soil above a widened base both help and both need a geotechnical basis first.'] };
      },
      cases: [{ in: { uplift: 343, area: 24, density: 2400, fos: 1.5 }, expect: { 'Total uplift force': 8232, 'Mass required': 1259.14558, 'Concrete volume required': 0.5246439916 }, tol: 1e-6 },
        { in: { uplift: 500, area: 10, density: 2400, fos: 1.5 }, expect: { 'Total uplift force': 5000, 'Mass required': 764.7871597 }, tol: 1e-6 }] },

    { id: 'gha-beam-deflection', title: 'Beam deflection and span ratio', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('w', 'Uniform load', 'N/m', 0.1, 1e5, 350, { gt: true }),
        I('span', 'Span', 'm', 0.1, 30, 3.0, { gt: true }),
        I('e', 'Modulus of elasticity', 'GPa', 1, 400, 210, { gt: true }),
        I('i', 'Second moment of area', 'cm⁴', 0.01, 1e5, 12.0, { gt: true })],
      assumptions: ['Mid-span deflection of a uniformly loaded, simply supported beam: δ = 5wL⁴ / (384 E I). Units are converted internally: GPa to Pa and cm⁴ to m⁴.',
        'A continuous purlin over several supports deflects less than this; a cantilever end deflects more. Simply supported is the conservative assumption for a single bay.',
        'For a glazed roof the deflection limit is usually far stricter than the strength limit, because glass does not tolerate movement. Span over 200 to span over 300 are common limits and the governing figure comes from the glazing system.',
        'This ignores shear deflection, which matters for short, deep members, and it assumes the load is genuinely uniform.'],
      compute: function (v) {
        var E = v.e * 1e9, Isec = v.i * 1e-8,
          d = 5 * v.w * Math.pow(v.span, 4) / (384 * E * Isec);
        return { out: [['Mid-span deflection', d * 1000, 'mm'],
          ['Span over deflection', v.span / d, '–'],
          ['Deflection in metres', d, 'm']],
          work: ['δ = 5 × ' + v.w + ' × ' + v.span + '⁴ / (384 × ' + v.e + 'e9 × ' + v.i + 'e−8)',
            '  = ' + r(d * 1000) + ' mm',
            'span / δ = ' + v.span + ' / ' + r(d) + ' = ' + r(v.span / d),
            'Compare that ratio against the limit the glazing system demands, which for glass is usually 200 or stricter.'] };
      },
      cases: [{ in: { w: 350, span: 3.0, e: 210, i: 12.0 }, expect: { 'Mid-span deflection': 14.6484375, 'Span over deflection': 204.8 }, tol: 1e-6 },
        { in: { w: 200, span: 2.0, e: 70, i: 8.0 }, expect: { 'Mid-span deflection': 7.44047619 }, tol: 1e-7 }] },

    { id: 'gha-net-porosity', title: 'Insect net open area', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('thread', 'Thread diameter', 'mm', 0.01, 2, 0.24, { gt: true }),
        I('hole', 'Hole width', 'mm', 0.01, 10, 0.80, { gt: true })],
      assumptions: ['Open area fraction = (hole / (hole + thread))² for a square-woven mesh, which is the geometric open area in plan.',
        'Open area is what sets the pressure drop and therefore the ventilation penalty. A fine anti-thrips net can halve the effective vent area, which is why net choice is a climate decision as much as a pest one.',
        'The pressure drop across a net is not proportional to open area; it rises steeply as open area falls, and published discharge coefficients for netted vents should be used for any real ventilation calculation.',
        'Mesh counts quoted as threads per inch do not determine the hole size on their own, because thread diameter varies. Ask for the hole dimension and the thread diameter.'],
      compute: function (v) {
        var f = Math.pow(v.hole / (v.hole + v.thread), 2);
        return { out: [['Open area fraction', f, '–'],
          ['Open area', f * 100, '%'],
          ['Pitch', v.hole + v.thread, 'mm'],
          ['Effective vent area multiplier', f, '–']],
          work: ['pitch = ' + v.hole + ' + ' + v.thread + ' = ' + r(v.hole + v.thread) + ' mm',
            'open area = (' + v.hole + ' / ' + r(v.hole + v.thread) + ')² = ' + r(f) + ', or ' + r(f * 100) + ' per cent',
            'A vent of 90 m² behind this net behaves like ' + r(90 * f) + ' m² as a first approximation, and worse than that in practice because the pressure drop is not linear.'] };
      },
      cases: [{ in: { thread: 0.24, hole: 0.80 }, expect: { 'Open area fraction': 0.5917159763, 'Open area': 59.17159763 }, tol: 1e-8 },
        { in: { thread: 0.25, hole: 0.25 }, expect: { 'Open area fraction': 0.25 }, tol: 1e-12 }] },

    { id: 'gha-bom-steel', title: 'Steel quantity for a bill of materials', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('count', 'Number of pieces', '–', 1, 10000, 10, { gt: true }),
        I('length', 'Length of each piece', 'm', 0.1, 50, 12.566371, { gt: true }),
        I('mass', 'Mass per metre', 'kg/m', 0.1, 200, 2.88, { gt: true }),
        I('waste', 'Cutting waste allowance', '%', 0, 50, 7)],
      assumptions: ['Total length = count × length, then multiplied by (1 + waste/100), then by the mass per metre to give the purchase mass.',
        'The waste allowance covers cutting loss and the offcut at the end of each stock length. It depends on how the required lengths divide into the stock lengths, and a nesting calculation gives a better figure than a flat percentage.',
        'Mass per metre is a nominal figure from the section tables; the rolling tolerance is typically a few per cent and the galvanising adds a little more.',
        'This is the material only. Fasteners, couplers, brackets and the galvanising of fabricated assemblies are separate lines.'],
      compute: function (v) {
        var len = v.count * v.length, withWaste = len * (1 + v.waste / 100),
          m = withWaste * v.mass;
        return { out: [['Total length', len, 'm'],
          ['Length with waste', withWaste, 'm'],
          ['Total mass', m, 'kg'],
          ['Mass without waste', len * v.mass, 'kg']],
          work: ['total length = ' + v.count + ' × ' + r(v.length) + ' = ' + r(len) + ' m',
            'with ' + v.waste + ' per cent waste = ' + r(withWaste) + ' m',
            'mass = ' + r(withWaste) + ' × ' + v.mass + ' kg/m = ' + r(m) + ' kg',
            'Nest the required lengths into the stock lengths before trusting a flat waste percentage.'] };
      },
      cases: [{ in: { count: 10, length: 12.566371, mass: 2.88, waste: 7 }, expect: { 'Total length': 125.66371, 'Length with waste': 134.4601697, 'Total mass': 387.2452887 }, tol: 1e-6 },
        { in: { count: 20, length: 3.0, mass: 2.06, waste: 5 }, expect: { 'Total length': 60, 'Total mass': 129.78 }, tol: 1e-9 }] },

    { id: 'gha-heat-loss', title: 'Transmission heat loss through the cover', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('u', 'Cover U value', 'W/m²K', 0.5, 12, 7.0, { gt: true }),
        I('area', 'Cover area', 'm²', 1, 100000, 427.3, { gt: true }),
        I('tin', 'Inside temperature', '°C', -10, 50, 18),
        I('tout', 'Outside design temperature', '°C', -40, 40, -2),
        I('floor', 'Floor area', 'm²', 1, 100000, 240, { gt: true })],
      assumptions: ['Transmission loss Q = U · A · ΔT, the steady-state conduction term through the cover.',
        'This is transmission only. Infiltration through gaps, vents and doors is a separate term and on an older house it can be as large as this one; soil heat exchange and the latent load from transpiration are also missing.',
        'U values for greenhouse covers are published per material and per construction: single polyethylene film is near 7 W/m²K, single glass a little under that, twin-wall polycarbonate closer to 3. Wind speed raises the effective value.',
        'The outside design temperature is the cold-side figure from the climate data for the location, not the annual minimum ever recorded and not the average.'],
      compute: function (v) {
        var dt = v.tin - v.tout, q = v.u * v.area * dt;
        return { out: [['Temperature difference', dt, 'K'],
          ['Transmission heat loss', q, 'W'],
          ['Loss per square metre of floor', q / v.floor, 'W/m²'],
          ['Loss in kilowatts', q / 1000, 'kW']],
          work: ['ΔT = ' + v.tin + ' − (' + v.tout + ') = ' + r(dt) + ' K',
            'Q = ' + v.u + ' × ' + v.area + ' × ' + r(dt) + ' = ' + r(q) + ' W',
            'per square metre of floor = ' + r(q / v.floor) + ' W/m²',
            'Infiltration, soil exchange and the latent load are not in this figure, so the installed capacity has to exceed it.'] };
      },
      cases: [{ in: { u: 7.0, area: 427.3, tin: 18, tout: -2, floor: 240 }, expect: { 'Transmission heat loss': 59822.0, 'Loss per square metre of floor': 249.2583333 }, tol: 1e-6 },
        { in: { u: 3.2, area: 427.3, tin: 18, tout: -2, floor: 240 }, expect: { 'Transmission heat loss': 27347.2 }, tol: 1e-6 }] },

    { id: 'gha-screen-saving', title: 'Thermal screen heat saving', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('q', 'Heat loss without the screen', 'W', 1, 1e7, 59822, { gt: true }),
        I('reduction', 'Claimed loss reduction', '%', 0, 90, 35)],
      assumptions: ['Heat saved = loss × reduction / 100, taking the reduction figure as given.',
        'The reduction percentage is a manufacturer figure for the screen fabric under test conditions. It is reached only when the screen is fully closed with the gap at the gable sealed; a screen left part open loses far more than the pro-rata share because the cold air pours down through the opening.',
        'A closed screen also traps humidity below it, which is why screens are gapped at night. The gapping schedule reduces the saving and that reduction is not modelled here.',
        'The energy saving over a season depends on how many hours the screen is closed, which is a control question rather than a fabric one.'],
      compute: function (v) {
        var saved = v.q * v.reduction / 100;
        return { out: [['Heat saved', saved, 'W'],
          ['Remaining loss', v.q - saved, 'W'],
          ['Saving over 12 night hours', saved * 12 / 1000, 'kWh'],
          ['Saving over 120 nights', saved * 12 * 120 / 1000, 'kWh']],
          work: ['saved = ' + v.q + ' × ' + v.reduction + ' / 100 = ' + r(saved) + ' W',
            'remaining = ' + r(v.q - saved) + ' W',
            'Over twelve night hours that is ' + r(saved * 12 / 1000) + ' kWh, and over a 120-night season ' + r(saved * 12 * 120 / 1000) + ' kWh.',
            'The screen has to be closed for those hours to earn it, and a gapped screen earns less than the gap fraction suggests.'] };
      },
      cases: [{ in: { q: 59822, reduction: 35 }, expect: { 'Heat saved': 20937.7, 'Remaining loss': 38884.3 }, tol: 1e-6 },
        { in: { q: 20000, reduction: 45 }, expect: { 'Heat saved': 9000.0 }, tol: 1e-9 }] },

    { id: 'gha-vent-rate', title: 'Stack ventilation rate through roof vents', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('area', 'Open vent area', 'm²', 0.1, 2000, 20, { gt: true }),
        I('dt', 'Inside minus outside temperature', 'K', 0.1, 30, 6, { gt: true }),
        I('h', 'Height between inlet and outlet', 'm', 0.1, 20, 2, { gt: true }),
        I('cd', 'Discharge coefficient', '–', 0.1, 1, 0.6, { gt: true }),
        I('volume', 'Greenhouse volume', 'm³', 1, 100000, 2000, { gt: true })],
      assumptions: ['Buoyancy-driven flow through an opening: Q = C_d · A · √(g · h · ΔT / T), with T taken as 298.15 K. This is the stack term alone, with no wind.',
        'In practice wind usually dominates roof ventilation and the two effects do not simply add. This figure is therefore the still-air floor, which is the case that matters on a hot windless afternoon.',
        'The discharge coefficient depends on the vent geometry and opening angle, and an insect net across the vent reduces it sharply. Use the value for the vent actually fitted, with the net.',
        'The height is the vertical distance between the inlet and the outlet openings, not the ridge height, and halving it reduces the flow by about 30 per cent.'],
      compute: function (v) {
        var q = v.cd * v.area * Math.sqrt(9.80665 * v.h * v.dt / 298.15);
        return { out: [['Ventilation rate', q, 'm³/s'],
          ['Ventilation rate per hour', q * 3600, 'm³/h'],
          ['Air changes per hour', q * 3600 / v.volume, '1/h'],
          ['Vent area as fraction of volume', v.area / v.volume, 'm² per m³']],
          work: ['Q = ' + v.cd + ' × ' + v.area + ' × √(9.80665 × ' + v.h + ' × ' + v.dt + ' / 298.15)',
            '  = ' + r(q) + ' m³/s, or ' + r(q * 3600) + ' m³/h',
            'air changes = ' + r(q * 3600) + ' / ' + v.volume + ' = ' + r(q * 3600 / v.volume) + ' per hour',
            'Wind usually gives more than this. Treat it as the still-air floor and size fans against it.'] };
      },
      cases: [{ in: { area: 20, dt: 6, h: 2, cd: 0.6, volume: 2000 }, expect: { 'Ventilation rate': 7.539018344, 'Air changes per hour': 13.57023302 }, tol: 1e-7 },
        { in: { area: 90, dt: 4, h: 1.5, cd: 0.6, volume: 754 }, expect: { 'Ventilation rate': 23.98900947 }, tol: 1e-7 }] },

    { id: 'gha-fan-sizing', title: 'Extract fan sizing from air changes', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('volume', 'Greenhouse volume', 'm³', 1, 100000, 754, { gt: true }),
        I('ach', 'Target air changes per hour', '1/h', 1, 200, 45, { gt: true })],
      assumptions: ['Airflow = volume × air changes per hour. This is the volume flow the fans must deliver against the installed static pressure, not the free-air rating on the box.',
        'Air change targets for summer cooling in the literature fall between about 40 and 60 per hour for a tall house, and higher for a low one, because what matters is the airflow per unit of floor area rather than per unit of volume.',
        'A fan delivers its rated flow only at zero static pressure. Louvres, insect nets and a dirty pad all add pressure drop, and the fan curve must be read at the real operating point.',
        'This sizes for air exchange. It does not establish that the incoming air is cool enough to hold the setpoint, which is a separate energy balance.'],
      compute: function (v) {
        var q = v.volume * v.ach;
        return { out: [['Required airflow', q, 'm³/h'],
          ['Airflow in cubic metres per second', q / 3600, 'm³/s'],
          ['Number of 20000 m³/h fans', Math.ceil(q / 20000), '–'],
          ['Airflow in cubic feet per minute', q * 0.588577779, 'cfm']],
          work: ['Q = ' + v.volume + ' m³ × ' + v.ach + ' /h = ' + r(q) + ' m³/h',
            '  = ' + r(q / 3600) + ' m³/s',
            'With 20000 m³/h fans that is ' + Math.ceil(q / 20000) + ' fans at the duty point, not at the free-air rating.',
            'Read the fan curve at the real static pressure, with the louvres and the net in place.'] };
      },
      cases: [{ in: { volume: 754, ach: 45 }, expect: { 'Required airflow': 33930.0, 'Airflow in cubic metres per second': 9.425 }, tol: 1e-9 },
        { in: { volume: 2000, ach: 60 }, expect: { 'Required airflow': 120000.0 }, tol: 1e-9 }] },

    { id: 'gha-pad-cooling', title: 'Evaporative pad outlet temperature', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('tdb', 'Dry bulb temperature', '°C', 0, 60, 38),
        I('twb', 'Wet bulb temperature', '°C', -10, 50, 22),
        I('eff', 'Pad saturation efficiency', '%', 10, 100, 80, { gt: true })],
      assumptions: ['Outlet temperature = T_db − η · (T_db − T_wb). The wet bulb depression is the whole budget available and the efficiency says how much of it the pad captures.',
        'The wet bulb temperature must be the outside value at the design hour. In humid weather the depression collapses and so does the cooling, which is the reason pad systems work in dry climates and disappoint in wet ones.',
        'This is the air leaving the pad. The air warms as it crosses the house, so the far end runs several degrees hotter and the gradient has to be checked separately.',
        'Saturation efficiency depends on pad thickness, water distribution and cleanliness. A 100 mm pad reaches around 75 to 85 per cent when new and wet across its whole face; a scaled or dry-channelled pad does much worse.'],
      compute: function (v) {
        var dep = v.tdb - v.twb, drop = v.eff / 100 * dep;
        return { out: [['Wet bulb depression', dep, 'K'],
          ['Temperature drop', drop, 'K'],
          ['Outlet temperature', v.tdb - drop, '°C'],
          ['Best possible outlet at 100 per cent', v.twb, '°C']],
          work: ['depression = ' + v.tdb + ' − ' + v.twb + ' = ' + r(dep) + ' K',
            'drop = ' + v.eff + ' per cent × ' + r(dep) + ' = ' + r(drop) + ' K',
            'outlet = ' + v.tdb + ' − ' + r(drop) + ' = ' + r(v.tdb - drop) + ' °C',
            'No pad can go below the wet bulb, so ' + r(v.twb) + ' °C is the floor whatever is spent on the pad.'] };
      },
      cases: [{ in: { tdb: 38, twb: 22, eff: 80 }, expect: { 'Outlet temperature': 25.2, 'Temperature drop': 12.8 }, tol: 1e-9 },
        { in: { tdb: 30, twb: 27, eff: 80 }, expect: { 'Outlet temperature': 27.6, 'Temperature drop': 2.4 }, tol: 1e-9 }] },

    { id: 'gha-cop', title: 'Heat pump coefficient of performance', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('heat', 'Heat delivered', 'W', 1, 1e7, 12000, { gt: true }),
        I('power', 'Electrical power drawn', 'W', 1, 1e7, 3500, { gt: true })],
      assumptions: ['COP = heat delivered / electrical input, both measured at the same instant and at the same operating condition.',
        'A single COP figure means nothing without the source and sink temperatures it was measured at. The same machine delivering 35 °C water from 10 °C ground performs quite differently from one delivering 55 °C from 0 °C air.',
        'Seasonal performance is lower than the rated COP because of defrost cycles, part-load operation and circulation pumps. The seasonal figure is the one that pays the bill.',
        'Comparing the running cost against a gas boiler needs the electricity and gas tariffs and the boiler efficiency; a COP above 1 does not by itself make it cheaper.'],
      compute: function (v) {
        var cop = v.heat / v.power;
        return { out: [['Coefficient of performance', cop, '–'],
          ['Heat from the environment', v.heat - v.power, 'W'],
          ['Fraction of heat that is free', (v.heat - v.power) / v.heat * 100, '%'],
          ['Electricity for 100 kWh of heat', 100 / cop, 'kWh']],
          work: ['COP = ' + v.heat + ' / ' + v.power + ' = ' + r(cop),
            'heat drawn from the environment = ' + v.heat + ' − ' + v.power + ' = ' + r(v.heat - v.power) + ' W',
            'For 100 kWh of delivered heat the machine draws ' + r(100 / cop) + ' kWh of electricity.',
            'State the source and sink temperatures beside any COP, and use the seasonal figure for running cost.'] };
      },
      cases: [{ in: { heat: 12000, power: 3500 }, expect: { 'Coefficient of performance': 3.428571429 }, tol: 1e-8 },
        { in: { heat: 9000, power: 3000 }, expect: { 'Coefficient of performance': 3.0 }, tol: 1e-12 }] },

    { id: 'gha-pipe-heat', title: 'Heating pipe length required', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('q', 'Heat required', 'W', 1, 1e7, 59822, { gt: true }),
        I('tpipe', 'Mean pipe temperature', '°C', 20, 110, 70),
        I('tair', 'Air temperature', '°C', -10, 40, 18),
        I('coeff', 'Emission per metre per kelvin', 'W/mK', 0.3, 5, 1.35, { gt: true })],
      assumptions: ['Length = heat required / (emission coefficient · ΔT between pipe and air). The coefficient is the published emission of the pipe per metre per kelvin.',
        'Emission figures are tabulated per pipe diameter and per installation: a 51 mm steel pipe in free air emits far more than the same pipe behind a gutter or under a bench, and a pipe buried in substrate emits into the substrate rather than into the air.',
        'The mean pipe temperature is the average of flow and return, not the boiler flow temperature. A wide temperature drop along a long circuit means the far end emits much less than the near end.',
        'This gives the length needed at the design condition. The heat output must also be controllable down to a small fraction of it, which is a question about the mixing valve rather than the pipe.'],
      compute: function (v) {
        var dt = v.tpipe - v.tair, len = v.q / (v.coeff * dt);
        return { out: [['Temperature difference', dt, 'K'],
          ['Pipe length required', len, 'm'],
          ['Emission per metre', v.coeff * dt, 'W/m'],
          ['Circuits of 120 m', Math.ceil(len / 120), '–']],
          work: ['ΔT = ' + v.tpipe + ' − ' + v.tair + ' = ' + r(dt) + ' K',
            'emission per metre = ' + v.coeff + ' × ' + r(dt) + ' = ' + r(v.coeff * dt) + ' W/m',
            'length = ' + v.q + ' / ' + r(v.coeff * dt) + ' = ' + r(len) + ' m',
            'That is ' + Math.ceil(len / 120) + ' circuits of 120 m, and each circuit needs its own balancing valve or the short ones take all the flow.'] };
      },
      cases: [{ in: { q: 59822, tpipe: 70, tair: 18, coeff: 1.35 }, expect: { 'Pipe length required': 852.1652422 }, tol: 1e-6 },
        { in: { q: 20000, tpipe: 50, tair: 20, coeff: 1.35 }, expect: { 'Pipe length required': 493.8271605 }, tol: 1e-6 }] },

    { id: 'gha-deadband', title: 'Heating and venting deadband', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('sp', 'Setpoint', '°C', -10, 50, 20),
        I('band', 'Total deadband width', 'K', 0.1, 10, 2, { gt: true }),
        I('hyst', 'Switching hysteresis', 'K', 0, 5, 0.5)],
      assumptions: ['Heating turns on at setpoint − band/2 and off at setpoint − band/2 + hysteresis; venting turns on at setpoint + band/2 and off at setpoint + band/2 − hysteresis.',
        'The deadband exists so that heating and venting never run at the same time. A deadband narrower than the sensor noise makes the two fight each other, which is the single most expensive fault in greenhouse control.',
        'Hysteresis sets the minimum temperature swing before an output changes state, and with it the cycle count. Too little wears out contactors and valves; too much lets the temperature wander.',
        'This is the on-off form. A proportional or PID loop replaces the thresholds with a continuous output, and it still needs a deadband between the heating and venting actions.'],
      compute: function (v) {
        var half = v.band / 2;
        return { out: [['Heating threshold', v.sp - half, '°C'],
          ['Heating stops at', v.sp - half + v.hyst, '°C'],
          ['Venting stops at', v.sp + half - v.hyst, '°C'],
          ['Venting threshold', v.sp + half, '°C']],
          work: ['half band = ' + v.band + ' / 2 = ' + r(half) + ' K',
            'heat on below ' + r(v.sp - half) + ' °C, off again at ' + r(v.sp - half + v.hyst) + ' °C',
            'vent on above ' + r(v.sp + half) + ' °C, off again at ' + r(v.sp + half - v.hyst) + ' °C',
            'Between ' + r(v.sp - half) + ' and ' + r(v.sp + half) + ' °C neither output acts, which is what keeps them from fighting.'] };
      },
      cases: [{ in: { sp: 20, band: 2, hyst: 0.5 }, expect: { 'Heating threshold': 19.0, 'Venting threshold': 21.0, 'Heating stops at': 19.5, 'Venting stops at': 20.5 }, tol: 1e-12 },
        { in: { sp: 22, band: 1, hyst: 0.3 }, expect: { 'Heating threshold': 21.5, 'Venting threshold': 22.5 }, tol: 1e-12 }] },

    { id: 'gha-dli', title: 'Daily light integral from average PPFD', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('ppfd', 'Average photosynthetic photon flux density', 'µmol/m²s', 1, 2500, 180, { gt: true }),
        I('hours', 'Hours at that level', 'h', 0.1, 24, 10, { gt: true })],
      assumptions: ['DLI = PPFD × hours × 3600 / 1e6, converting micromoles per second into moles per day.',
        'This assumes the stated PPFD is the average over the whole period. Real daylight rises and falls, so an average taken from a midday reading overstates the integral by a large factor.',
        'PPFD must be measured with a quantum sensor inside the house at crop height. A lux meter measures a different quantity weighted to human vision and cannot be converted without knowing the spectrum.',
        'Published DLI requirements vary by crop and stage: leafy crops are often quoted around 12 to 17 mol/m²day and fruiting crops higher. Use the figure for the crop actually grown.'],
      compute: function (v) {
        var dli = v.ppfd * v.hours * 3600 / 1e6;
        return { out: [['Daily light integral', dli, 'mol/m²day'],
          ['Photons per square metre per day', dli * 1e6, 'µmol'],
          ['Integral over 300 m²', dli * 300, 'mol/day']],
          work: ['DLI = ' + v.ppfd + ' µmol/m²s × ' + v.hours + ' h × 3600 s/h / 1e6',
            '  = ' + r(dli) + ' mol/m²day',
            'Measure the PPFD inside the house at crop height with a quantum sensor, averaged over the whole period, not at midday.'] };
      },
      cases: [{ in: { ppfd: 180, hours: 10 }, expect: { 'Daily light integral': 6.48 }, tol: 1e-9 },
        { in: { ppfd: 400, hours: 14 }, expect: { 'Daily light integral': 20.16 }, tol: 1e-9 }] },

    { id: 'gha-lamp-hours', title: 'Supplementary lighting hours needed', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('target', 'Target daily light integral', 'mol/m²day', 1, 60, 22, { gt: true }),
        I('natural', 'Natural daily light integral', 'mol/m²day', 0, 60, 6.48),
        I('ppfd', 'Lamp PPFD at crop height', 'µmol/m²s', 1, 1500, 150, { gt: true })],
      assumptions: ['Hours = deficit × 1e6 / (lamp PPFD × 3600). The deficit is the target integral minus what daylight already delivers.',
        'If the answer exceeds the photoperiod the crop tolerates, the lamp PPFD is too low, not the day too short. A longer day than the crop accepts causes disorders in day-neutral and short-day species alike.',
        'The lamp PPFD must be the delivered value at crop height averaged over the area, not the figure on the fixture datasheet, because the light falls off with distance and overlaps between fixtures.',
        'This ignores the heat the lamps add, which in a closed house in winter is useful and in a warm one is a cooling load.'],
      compute: function (v) {
        var def = v.target - v.natural, hrs = def * 1e6 / (v.ppfd * 3600);
        return { out: [['Deficit', def, 'mol/m²day'],
          ['Hours required', hrs, 'h'],
          ['Hours capped at an 18 h photoperiod', Math.min(hrs, 18), 'h'],
          ['Integral delivered in 18 h', v.ppfd * 18 * 3600 / 1e6, 'mol/m²day']],
          work: ['deficit = ' + v.target + ' − ' + v.natural + ' = ' + r(def) + ' mol/m²day',
            'hours = ' + r(def) + ' × 1e6 / (' + v.ppfd + ' × 3600) = ' + r(hrs) + ' h',
            hrs > 18 ? 'That is more than a day allows. The fixture is too weak for this target, so raise the installed PPFD rather than the hours.'
              : 'That fits inside a normal photoperiod, so check it against the limit the crop tolerates.'] };
      },
      cases: [{ in: { target: 22, natural: 6.48, ppfd: 150 }, expect: { 'Deficit': 15.52, 'Hours required': 28.74074074 }, tol: 1e-7 },
        { in: { target: 12, natural: 8.0, ppfd: 200 }, expect: { 'Deficit': 4.0, 'Hours required': 5.555555556 }, tol: 1e-8 }] },

    { id: 'gha-ppfd-from-power', title: 'PPFD from fixture power and efficacy', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('power', 'Fixture input power', 'W', 1, 5000, 600, { gt: true }),
        I('eff', 'Photon efficacy', 'µmol/J', 0.5, 4, 2.5, { gt: true }),
        I('area', 'Area covered', 'm²', 0.1, 500, 8, { gt: true })],
      assumptions: ['Photon flux = input power × photon efficacy, and PPFD = photon flux / area covered.',
        'This assumes every photon the fixture emits lands inside the stated area. It does not: light spills sideways, and the fraction that lands depends on the optics and the mounting height.',
        'Photon efficacy in micromoles per joule is the correct figure to ask a supplier for. Efficiency in per cent, or a lumen figure, cannot be converted into it without the spectrum.',
        'LED efficacy falls as the junction warms, and all fixtures lose output over their life. Datasheet values are at a rated case temperature and at zero hours.'],
      compute: function (v) {
        var flux = v.power * v.eff;
        return { out: [['Photon flux from the fixture', flux, 'µmol/s'],
          ['Photosynthetic photon flux density', flux / v.area, 'µmol/m²s'],
          ['Power density', v.power / v.area, 'W/m²'],
          ['Integral in 16 h', flux / v.area * 16 * 3600 / 1e6, 'mol/m²day']],
          work: ['photon flux = ' + v.power + ' W × ' + v.eff + ' µmol/J = ' + r(flux) + ' µmol/s',
            'PPFD = ' + r(flux) + ' / ' + v.area + ' = ' + r(flux / v.area) + ' µmol/m²s',
            'Over a 16 h photoperiod that is ' + r(flux / v.area * 16 * 3600 / 1e6) + ' mol/m²day.',
            'Verify it with a quantum sensor on a grid at crop height: the spill outside the area is real and this calculation ignores it.'] };
      },
      cases: [{ in: { power: 600, eff: 2.5, area: 8 }, expect: { 'Photon flux from the fixture': 1500.0, 'Photosynthetic photon flux density': 187.5 }, tol: 1e-9 },
        { in: { power: 1000, eff: 3.0, area: 10 }, expect: { 'Photosynthetic photon flux density': 300.0 }, tol: 1e-9 }] },

    { id: 'gha-pv-sizing', title: 'Photovoltaic array size for a daily load', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('load', 'Daily energy need', 'kWh/day', 0.01, 1000, 12, { gt: true }),
        I('radiation', 'Peak sun hours', 'h/day', 0.5, 8, 3.2, { gt: true }),
        I('derate', 'System derate factor', '–', 0.3, 1, 0.75, { gt: true })],
      assumptions: ['Array power = daily load / (peak sun hours × derate). Peak sun hours is the daily irradiation in kWh/m² divided by 1 kW/m², so it is numerically the same figure.',
        'The peak sun hours figure must be for the worst month the system has to carry, not the annual average, or the system fails exactly when the load is hardest.',
        'The derate factor bundles temperature loss, soiling, wiring, inverter and charge-controller efficiency. Values around 0.7 to 0.8 are typical and the breakdown should be stated rather than assumed.',
        'This sizes the array only. Battery capacity for the no-sun days, and the charge controller and inverter ratings, are separate calculations.'],
      compute: function (v) {
        var kw = v.load / (v.radiation * v.derate);
        return { out: [['Array power required', kw, 'kWp'],
          ['Array power in watts', kw * 1000, 'W'],
          ['Number of 450 W modules', Math.ceil(kw * 1000 / 450), '–'],
          ['Approximate module area at 200 W/m²', kw * 1000 / 200, 'm²']],
          work: ['array = ' + v.load + ' kWh/day / (' + v.radiation + ' h × ' + v.derate + ') = ' + r(kw) + ' kWp',
            '  = ' + r(kw * 1000) + ' W, or ' + Math.ceil(kw * 1000 / 450) + ' modules of 450 W',
            'Use the peak sun hours for the worst month the system must carry, and size the battery separately.'] };
      },
      cases: [{ in: { load: 12, radiation: 3.2, derate: 0.75 }, expect: { 'Array power required': 5.0 }, tol: 1e-9 },
        { in: { load: 5, radiation: 2.0, derate: 0.70 }, expect: { 'Array power required': 3.571428571 }, tol: 1e-8 }] },

    { id: 'gha-par-mv', title: 'Quantum sensor output voltage', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('ppfd', 'Photon flux density', 'µmol/m²s', 0, 2500, 1200),
        I('sensitivity', 'Sensor sensitivity', 'mV per 1000 µmol/m²s', 0.1, 50, 5.2, { gt: true })],
      assumptions: ['Output = PPFD × sensitivity / 1000, the linear calibration a quantum sensor is supplied with.',
        'The sensitivity is the individual calibration of that sensor, printed on its certificate. Using the model-typical value instead introduces the unit-to-unit spread as an error.',
        'A few millivolts at full scale is a small signal. It needs a low-offset amplifier close to the sensor, and the cable screen and the amplifier reference have to be handled properly or the reading drifts with everything nearby.',
        'Sensors drift with age and need recalibration on the interval the manufacturer states. A dirty dome reads low and looks like a dull day.'],
      compute: function (v) {
        var mv = v.ppfd * v.sensitivity / 1000;
        return { out: [['Sensor output', mv, 'mV'],
          ['Output after a gain of 100', mv * 100, 'mV'],
          ['Full scale output at 2000 µmol/m²s', 2000 * v.sensitivity / 1000, 'mV'],
          ['PPFD per millivolt', 1000 / v.sensitivity, 'µmol/m²s']],
          work: ['output = ' + v.ppfd + ' × ' + v.sensitivity + ' / 1000 = ' + r(mv) + ' mV',
            'one millivolt corresponds to ' + r(1000 / v.sensitivity) + ' µmol/m²s',
            'Full scale at 2000 µmol/m²s is only ' + r(2000 * v.sensitivity / 1000) + ' mV, so amplify at the sensor and use the per-unit calibration from its certificate.'] };
      },
      cases: [{ in: { ppfd: 1200, sensitivity: 5.2 }, expect: { 'Sensor output': 6.24 }, tol: 1e-9 },
        { in: { ppfd: 150, sensitivity: 5.2 }, expect: { 'Sensor output': 0.78 }, tol: 1e-9 }] },

    { id: 'gha-pipe-friction', title: 'Pipe friction loss by Hazen-Williams', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('length', 'Pipe length', 'm', 1, 5000, 120, { gt: true }),
        I('flow', 'Flow rate', 'm³/h', 0.01, 500, 8, { gt: true }),
        I('dia', 'Internal diameter', 'mm', 5, 1000, 63, { gt: true }),
        I('c', 'Hazen-Williams C factor', '–', 50, 160, 150, { gt: true })],
      assumptions: ['Hazen-Williams in SI form: h = 10.67 · L · Q^1.852 / (C^1.852 · D^4.87), with Q in m³/s and D in m. The empirical constant carries the units.',
        'Hazen-Williams is valid for water near 15 °C in turbulent flow and it is not valid for other fluids or for very small pipes. Darcy-Weisbach with an explicit friction factor is the general method.',
        'The C factor describes the pipe interior: around 150 for new plastic, lower for old steel and lower again for pipe carrying water that deposits scale. It degrades over the life of the system.',
        'This is the straight pipe only. Fittings, valves and the filter are additional losses, and on a short irrigation main they can exceed the pipe friction.'],
      compute: function (v) {
        var q = v.flow / 3600, d = v.dia / 1000,
          h = 10.67 * v.length * Math.pow(q, 1.852) / (Math.pow(v.c, 1.852) * Math.pow(d, 4.87));
        return { out: [['Head loss', h, 'm'],
          ['Head loss per 100 m', h / v.length * 100, 'm'],
          ['Pressure loss', h * 1000 * 9.80665 / 1e5, 'bar'],
          ['Flow in litres per second', q * 1000, 'L/s']],
          work: ['Q = ' + v.flow + ' m³/h = ' + r(q, 5) + ' m³/s, D = ' + r(d, 4) + ' m',
            'h = 10.67 × ' + v.length + ' × ' + r(q, 5) + '^1.852 / (' + v.c + '^1.852 × ' + r(d, 4) + '^4.87)',
            '  = ' + r(h) + ' m, which is ' + r(h * 1000 * 9.80665 / 1e5, 4) + ' bar',
            'The exponent on diameter is 4.87, so one size down multiplies the loss by about three. Add the fitting and filter losses to this.'] };
      },
      cases: [{ in: { length: 120, flow: 8, dia: 63, c: 150 }, expect: { 'Head loss': 1.024912057 }, tol: 1e-8 },
        { in: { length: 120, flow: 8, dia: 50, c: 150 }, expect: { 'Head loss': 3.158574734 }, tol: 1e-8 }] },

    { id: 'gha-pipe-velocity', title: 'Flow velocity in a pipe', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('flow', 'Flow rate', 'm³/h', 0.01, 500, 8, { gt: true }),
        I('dia', 'Internal diameter', 'mm', 5, 1000, 63, { gt: true })],
      assumptions: ['Velocity = flow / cross-sectional area, with the area from the internal diameter. Nominal pipe sizes are not internal diameters and using the nominal figure understates the velocity.',
        'Design guidance for irrigation mains commonly keeps velocity below about 1.5 m/s to limit friction and surge. The limit is a guideline, not a physical boundary.',
        'Surge pressure on a sudden valve closure rises with velocity, and the Joukowsky estimate for rigid pipe is of the order of 100 m of head per metre per second. That is why the velocity limit exists.',
        'This assumes the pipe runs full. A partly filled gravity line is a different problem.'],
      compute: function (v) {
        var a = Math.PI * Math.pow(v.dia / 1000, 2) / 4, u = (v.flow / 3600) / a;
        return { out: [['Cross-sectional area', a, 'm²'],
          ['Velocity', u, 'm/s'],
          ['Velocity head', u * u / (2 * 9.80665), 'm'],
          ['Indicative surge head at sudden closure', u * 100, 'm']],
          work: ['A = π × ' + r(v.dia / 1000, 4) + '² / 4 = ' + r(a, 6) + ' m²',
            'u = (' + v.flow + ' / 3600) / ' + r(a, 6) + ' = ' + r(u) + ' m/s',
            u > 1.5 ? 'That is above the usual 1.5 m/s guideline: go up a pipe size or accept the friction and the surge.'
              : 'That sits inside the usual 1.5 m/s guideline.',
            'The surge figure uses an order-of-magnitude 100 m per m/s for rigid pipe and is an indication, not a design value.'] };
      },
      cases: [{ in: { flow: 8, dia: 63 }, expect: { 'Velocity': 0.7128801236 }, tol: 1e-9 },
        { in: { flow: 8, dia: 50 }, expect: { 'Velocity': 1.131768484 }, tol: 1e-8 }] },

    { id: 'gha-pump-power', title: 'Pump shaft power from total head', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('flow', 'Flow rate', 'm³/h', 0.01, 500, 8, { gt: true }),
        I('lift', 'Static lift', 'm', 0, 200, 6),
        I('friction', 'Friction head', 'm', 0, 200, 1.025),
        I('pressure', 'Required outlet pressure', 'bar', 0, 20, 1.5),
        I('eff', 'Pump efficiency', '%', 10, 95, 60, { gt: true })],
      assumptions: ['Total head = static lift + friction head + pressure head, where 1 bar is 100000 / (1000 · 9.80665) metres of water. Shaft power = ρ · g · Q · H / η.',
        'This is the shaft power. The motor must be rated above it with a margin, and the electrical input is higher again by the motor efficiency.',
        'Pump efficiency is not a constant: it is read from the pump curve at the duty point. A pump run far from its best efficiency point wastes energy and can cavitate.',
        'The required outlet pressure is the emitter operating pressure plus the losses between the pump and the furthest emitter, which is why the friction term and the pressure term are separate here.'],
      compute: function (v) {
        var ph = v.pressure * 100000 / (1000 * 9.80665),
          h = v.lift + v.friction + ph,
          p = 1000 * 9.80665 * (v.flow / 3600) * h / (v.eff / 100);
        return { out: [['Pressure head', ph, 'm'],
          ['Total head', h, 'm'],
          ['Shaft power', p, 'W'],
          ['Hydraulic power', p * v.eff / 100, 'W']],
          work: ['pressure head = ' + v.pressure + ' bar = ' + r(ph) + ' m of water',
            'total head = ' + v.lift + ' + ' + v.friction + ' + ' + r(ph) + ' = ' + r(h) + ' m',
            'shaft power = 1000 × 9.80665 × ' + r(v.flow / 3600, 5) + ' × ' + r(h) + ' / ' + (v.eff / 100) + ' = ' + r(p) + ' W',
            'Read the efficiency off the pump curve at this duty point, then rate the motor above the shaft power with a margin.'] };
      },
      cases: [{ in: { flow: 8, lift: 6, friction: 1.025, pressure: 1.5, eff: 60 }, expect: { 'Total head': 22.32074319, 'Shaft power': 810.7100602 }, tol: 1e-6 },
        { in: { flow: 4.5, lift: 3, friction: 2.0, pressure: 1.0, eff: 50 }, expect: { 'Total head': 15.19716213, 'Shaft power': 372.583125 }, tol: 1e-6 }] },

    { id: 'gha-tank-sizing', title: 'Buffer tank size and source balance', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('demand', 'Daily water demand', 'm³/day', 0.01, 1000, 5.4, { gt: true }),
        I('days', 'Days of autonomy', 'day', 0.1, 30, 2, { gt: true }),
        I('yieldrate', 'Source yield', 'm³/h', 0, 100, 0.4)],
      assumptions: ['Storage = daily demand × days of autonomy. The source yield is converted to a daily figure at 24 hours of pumping and compared with the demand.',
        'Twenty-four hours of pumping is the theoretical maximum. A borehole with a recovery requirement, or a supply with restricted hours, delivers less and the comparison must use the hours actually available.',
        'Days of autonomy covers a supply interruption, not peak demand within a day. Peak demand is handled by the tank being able to refill between irrigation events, which is a separate check on the flow rate.',
        'Rainwater storage sizing is a different problem again, driven by the dry-spell length in the rainfall record rather than by a chosen number of days.'],
      compute: function (v) {
        var store = v.demand * v.days, src = v.yieldrate * 24;
        return { out: [['Storage required', store, 'm³'],
          ['Daily source yield', src, 'm³/day'],
          ['Daily shortfall', v.demand - src, 'm³/day'],
          ['Hours of pumping to meet demand', v.yieldrate > 0 ? v.demand / v.yieldrate : 0, 'h']],
          work: ['storage = ' + v.demand + ' × ' + v.days + ' = ' + r(store) + ' m³',
            'source over 24 h = ' + v.yieldrate + ' × 24 = ' + r(src) + ' m³/day',
            v.demand - src > 0 ? 'The source is short by ' + r(v.demand - src) + ' m³/day, so storage alone does not fix it: a second source or less demand is needed.'
              : 'The source covers the demand in ' + r(v.demand / v.yieldrate) + ' h of pumping, leaving headroom to refill between events.',
            'Check the hours the supply is actually available rather than assuming 24.'] };
      },
      cases: [{ in: { demand: 5.4, days: 2, yieldrate: 0.4 }, expect: { 'Storage required': 10.8, 'Daily source yield': 9.6, 'Daily shortfall': -4.2 }, tol: 1e-9 },
        { in: { demand: 12, days: 1.5, yieldrate: 0.3 }, expect: { 'Storage required': 18.0, 'Daily source yield': 7.2, 'Daily shortfall': 4.8 }, tol: 1e-9 }] },

    { id: 'gha-emitter-flow', title: 'Emitter flow against pressure', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('k', 'Emitter constant k', '–', 0.01, 20, 0.60, { gt: true }),
        I('x', 'Emitter exponent x', '–', 0, 1, 0.50),
        I('h1', 'First pressure head', 'm', 0.1, 100, 10, { gt: true }),
        I('h2', 'Second pressure head', 'm', 0.1, 100, 20, { gt: true })],
      assumptions: ['Emitter discharge q = k · h^x, the standard power-law form. The exponent describes the emitter type: near 0.5 for a simple orifice, near 0 for a fully pressure-compensating one.',
        'The constant k carries the units and is only meaningful with the head in the units the manufacturer used. Take both k and x from the emitter datasheet rather than fitting them from two points.',
        'Pressure compensation works only inside a stated pressure band. Below the band the emitter behaves like an orifice and above it the membrane can be damaged.',
        'Clogging changes the effective k over time and is the dominant cause of field non-uniformity, which no pressure calculation captures.'],
      compute: function (v) {
        var q1 = v.k * Math.pow(v.h1, v.x), q2 = v.k * Math.pow(v.h2, v.x);
        return { out: [['Flow at the first head', q1, 'L/h'],
          ['Flow at the second head', q2, 'L/h'],
          ['Flow ratio', q2 / q1, '–'],
          ['Flow variation', (q2 / q1 - 1) * 100, '%']],
          work: ['q1 = ' + v.k + ' × ' + v.h1 + '^' + v.x + ' = ' + r(q1) + ' L/h',
            'q2 = ' + v.k + ' × ' + v.h2 + '^' + v.x + ' = ' + r(q2) + ' L/h',
            'ratio = ' + r(q2 / q1) + ', a variation of ' + r((q2 / q1 - 1) * 100) + ' per cent across that pressure range',
            'Doubling the head on an x = 0.5 emitter raises the flow by 41 per cent, which is why a sloping bed needs pressure compensation rather than careful pipe sizing.'] };
      },
      cases: [{ in: { k: 0.60, x: 0.50, h1: 10, h2: 20 }, expect: { 'Flow at the first head': 1.897366596, 'Flow at the second head': 2.683281573, 'Flow ratio': 1.414213562 }, tol: 1e-8 },
        { in: { k: 2.0, x: 0.05, h1: 10, h2: 20 }, expect: { 'Flow ratio': 1.035264924 }, tol: 1e-8 }] },

    { id: 'gha-uniformity', title: 'Christiansen uniformity from catch cans', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('v1', 'Catch 1', 'L/h', 0, 100, 2.05), I('v2', 'Catch 2', 'L/h', 0, 100, 1.98),
        I('v3', 'Catch 3', 'L/h', 0, 100, 2.11), I('v4', 'Catch 4', 'L/h', 0, 100, 1.90),
        I('v5', 'Catch 5', 'L/h', 0, 100, 2.02), I('v6', 'Catch 6', 'L/h', 0, 100, 1.84),
        I('v7', 'Catch 7', 'L/h', 0, 100, 2.08), I('v8', 'Catch 8', 'L/h', 0, 100, 1.96)],
      assumptions: ['Christiansen uniformity coefficient CU = 100 · (1 − mean absolute deviation / mean), computed over the eight catch values as entered.',
        'Eight samples is the minimum that gives a usable figure, and they must be spread across the block: first and last emitter on each of the first and last laterals, plus points between. Eight samples from one lateral measure that lateral only.',
        'The catch has to run long enough that the measurement error in the volume is small, which in practice means several minutes, and every can must be timed identically.',
        'CU does not tell you why a block is uneven. Pressure variation, clogging and emitter manufacturing spread all lower it and all have different remedies, so a low CU is the start of the diagnosis rather than the end.'],
      compute: function (v) {
        var a = [v.v1, v.v2, v.v3, v.v4, v.v5, v.v6, v.v7, v.v8], n = a.length,
          sum = 0, i, mean, dev = 0, min = a[0];
        for (i = 0; i < n; i++) { sum += a[i]; if (a[i] < min) min = a[i]; }
        mean = sum / n;
        for (i = 0; i < n; i++) { dev += Math.abs(a[i] - mean); }
        dev = dev / n;
        return { out: [['Mean flow', mean, 'L/h'],
          ['Mean absolute deviation', dev, 'L/h'],
          ['Christiansen uniformity coefficient', mean > 0 ? 100 * (1 - dev / mean) : 0, '%'],
          ['Minimum to mean ratio', mean > 0 ? min / mean : 0, '–']],
          work: ['mean = ' + r(sum) + ' / ' + n + ' = ' + r(mean) + ' L/h',
            'mean absolute deviation = ' + r(dev) + ' L/h',
            'CU = 100 × (1 − ' + r(dev) + ' / ' + r(mean) + ') = ' + r(100 * (1 - dev / mean)) + ' per cent',
            'Spread the eight cans across the block, not along one lateral, or this number describes one lateral and nothing else.'] };
      },
      cases: [{ in: { v1: 2.05, v2: 1.98, v3: 2.11, v4: 1.90, v5: 2.02, v6: 1.84, v7: 2.08, v8: 1.96 },
        expect: { 'Mean flow': 1.9925, 'Christiansen uniformity coefficient': 96.36135508, 'Minimum to mean ratio': 0.9234629862 }, tol: 1e-7 },
        { in: { v1: 2, v2: 2, v3: 2, v4: 2, v5: 2, v6: 2, v7: 2, v8: 2 },
          expect: { 'Mean flow': 2.0, 'Christiansen uniformity coefficient': 100.0, 'Minimum to mean ratio': 1.0 }, tol: 1e-12 }] },

    { id: 'gha-run-time', title: 'Irrigation run time per event', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('volume', 'Volume per plant per event', 'L', 0.01, 20, 1.8, { gt: true }),
        I('flow', 'Emitter flow rate', 'L/h', 0.1, 20, 2.0, { gt: true }),
        I('density', 'Plant density', 'plants/m²', 0.1, 50, 2.5, { gt: true })],
      assumptions: ['Run time = volume per plant / emitter flow, converted to minutes. The depth equivalent is the volume per plant multiplied by the plant density, since one litre per square metre is one millimetre.',
        'The emitter flow must be the measured delivery at the working pressure, not the nominal rating. A 2 L/h dripper at the wrong pressure is not a 2 L/h dripper.',
        'The volume per event is set by the substrate volume and the target drain percentage, not chosen freely. Too large an event floods and drains away; too small a one leaves dry pockets and salt accumulation.',
        'Short events need the fill time of the lateral counted, because the first and last emitters do not start and stop together.'],
      compute: function (v) {
        var mins = v.volume / v.flow * 60, depth = v.volume * v.density;
        return { out: [['Run time', mins, 'min'],
          ['Depth equivalent', depth, 'mm'],
          ['Volume for 300 m²', depth * 300, 'L'],
          ['Flow needed for 300 m² over this time', depth * 300 / (mins / 60), 'L/h']],
          work: ['run time = ' + v.volume + ' L / ' + v.flow + ' L/h = ' + r(v.volume / v.flow, 4) + ' h = ' + r(mins) + ' min',
            'depth = ' + v.volume + ' L × ' + v.density + ' plants/m² = ' + r(depth) + ' L/m², which is ' + r(depth) + ' mm',
            'over 300 m² that is ' + r(depth * 300) + ' L per event',
            'Use the measured emitter delivery at working pressure, and add the lateral fill time for short events.'] };
      },
      cases: [{ in: { volume: 1.8, flow: 2.0, density: 2.5 }, expect: { 'Run time': 54.0, 'Depth equivalent': 4.5 }, tol: 1e-9 },
        { in: { volume: 0.5, flow: 1.6, density: 3.0 }, expect: { 'Run time': 18.75, 'Depth equivalent': 1.5 }, tol: 1e-9 }] },

    { id: 'gha-et-energy', title: 'Transpiration from radiation', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('rg', 'Outside global radiation', 'MJ/m²day', 0.1, 40, 18, { gt: true }),
        I('tau', 'Cover transmission', '–', 0.1, 1, 0.65, { gt: true }),
        I('f', 'Fraction of radiation used for transpiration', '–', 0.1, 1, 0.70, { gt: true }),
        I('area', 'Growing area', 'm²', 1, 100000, 1200, { gt: true })],
      assumptions: ['A radiation-only estimate: depth = f · τ · R_g / 2.45, where 2.45 MJ/kg is the latent heat of vaporisation near 20 °C and one kilogram of water per square metre is one millimetre.',
        'This is the radiation term alone. The full Penman-Monteith form adds the aerodynamic term driven by vapour pressure deficit and air movement, and inside a greenhouse that term is small but not zero.',
        'The fraction f bundles the crop cover and the energy that goes to heating air and structure instead of evaporating water. It rises as the canopy closes, so a single value cannot cover a whole crop cycle.',
        'Cover transmission falls with dirt, condensation and age, and a screen or whitewash reduces it further. Measure it rather than taking the new-material figure.'],
      compute: function (v) {
        var depth = v.f * v.tau * v.rg / 2.45, vol = depth * v.area;
        return { out: [['Transpiration depth', depth, 'mm/day'],
          ['Daily volume', vol, 'L/day'],
          ['Daily volume in cubic metres', vol / 1000, 'm³/day'],
          ['Radiation reaching the crop', v.tau * v.rg, 'MJ/m²day']],
          work: ['radiation inside = ' + v.tau + ' × ' + v.rg + ' = ' + r(v.tau * v.rg) + ' MJ/m²day',
            'depth = ' + v.f + ' × ' + r(v.tau * v.rg) + ' / 2.45 = ' + r(depth) + ' mm/day',
            'volume = ' + r(depth) + ' mm × ' + v.area + ' m² = ' + r(vol) + ' L/day',
            'Add the drain fraction on top of this to get the volume that must be applied.'] };
      },
      cases: [{ in: { rg: 18, tau: 0.65, f: 0.70, area: 1200 }, expect: { 'Transpiration depth': 3.342857143, 'Daily volume': 4011.428571 }, tol: 1e-6 },
        { in: { rg: 8, tau: 0.65, f: 0.70, area: 1200 }, expect: { 'Transpiration depth': 1.485714286 }, tol: 1e-8 }] },

    { id: 'gha-salt-mass', title: 'Fertiliser mass for a target concentration', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('target', 'Target element concentration', 'mg/L', 0.1, 2000, 150, { gt: true }),
        I('volume', 'Solution volume', 'L', 1, 100000, 1000, { gt: true }),
        I('frac', 'Element fraction in the fertiliser', '%', 0.1, 100, 15.5, { gt: true })],
      assumptions: ['Mass = target × volume / 1000 / (fraction / 100), giving grams of the fertiliser salt for the stated element.',
        'The element fraction is the guaranteed analysis on the bag, and it is stated differently in different markets: phosphorus may be given as P or as P₂O₅, and potassium as K or K₂O. Converting between them is a separate step and getting it wrong is a factor of two or more.',
        'Technical-grade salts carry water of crystallisation that is included in the declared mass. Calcium nitrate tetrahydrate is a different salt from the anhydrous form and the analysis says which one is in the bag.',
        'This calculates one element from one salt. A real recipe solves several salts against several element targets at once, because most salts carry more than one element.'],
      compute: function (v) {
        var g = v.target * v.volume / 1000 / (v.frac / 100);
        return { out: [['Fertiliser mass', g, 'g'],
          ['Mass per cubic metre', g / (v.volume / 1000), 'g/m³'],
          ['Mass in kilograms', g / 1000, 'kg'],
          ['Element delivered', v.target * v.volume / 1000, 'g']],
          work: ['element needed = ' + v.target + ' mg/L × ' + v.volume + ' L = ' + r(v.target * v.volume / 1000) + ' g',
            'fertiliser = ' + r(v.target * v.volume / 1000) + ' / ' + (v.frac / 100) + ' = ' + r(g) + ' g',
            '  = ' + r(g / 1000) + ' kg for ' + v.volume + ' L of solution',
            'Check whether the bag states the element or its oxide, and whether the salt is hydrated.'] };
      },
      cases: [{ in: { target: 150, volume: 1000, frac: 15.5 }, expect: { 'Fertiliser mass': 967.7419355, 'Mass per cubic metre': 967.7419355 }, tol: 1e-6 },
        { in: { target: 250, volume: 1000, frac: 31.5438 }, expect: { 'Fertiliser mass': 792.5487735 }, tol: 1e-6 }] },

    { id: 'gha-stock-tank', title: 'Stock tank charge for an injector', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('target', 'Target element concentration in the feed', 'mg/L', 0.1, 2000, 150, { gt: true }),
        I('tank', 'Stock tank volume', 'L', 1, 20000, 200, { gt: true }),
        I('frac', 'Element fraction in the fertiliser', '%', 0.1, 100, 15.5, { gt: true }),
        I('factor', 'Injection ratio 1 to N', '–', 2, 500, 100, { gt: true })],
      assumptions: ['The stock tank is concentrated by the injection factor, so it serves tank × factor litres of feed. Mass = target × served volume / 1000 / (fraction / 100).',
        'Salt solubility sets a hard ceiling on the concentration factor. A 1:200 calcium nitrate tank may simply refuse to dissolve, and cold water makes it worse: check the solubility at the coldest water temperature the tank will see.',
        'Calcium and sulphate must go in separate tanks, as must phosphate and calcium, or they precipitate as gypsum and calcium phosphate in the tank rather than reaching the crop.',
        'The injector ratio must be verified by measurement. A worn injector drifts, and the feed conductivity is the check that catches it.'],
      compute: function (v) {
        var served = v.tank * v.factor,
          g = v.target * served / 1000 / (v.frac / 100);
        return { out: [['Final volume served', served, 'L'],
          ['Mass into the stock tank', g, 'g'],
          ['Mass in kilograms', g / 1000, 'kg'],
          ['Concentration in the stock tank', v.target * v.factor, 'mg/L']],
          work: ['served volume = ' + v.tank + ' L × ' + v.factor + ' = ' + r(served) + ' L of feed',
            'mass = ' + v.target + ' × ' + r(served) + ' / 1000 / ' + (v.frac / 100) + ' = ' + r(g) + ' g, or ' + r(g / 1000) + ' kg',
            'in the tank itself the element sits at ' + r(v.target * v.factor) + ' mg/L',
            'Check that against the salt solubility at the coldest water temperature, and keep calcium away from sulphate and phosphate.'] };
      },
      cases: [{ in: { target: 150, tank: 200, frac: 15.5, factor: 100 }, expect: { 'Final volume served': 20000.0, 'Mass into the stock tank': 19354.83871, 'Concentration in the stock tank': 15000.0 }, tol: 1e-5 },
        { in: { target: 40, tank: 100, frac: 13.0, factor: 50 }, expect: { 'Final volume served': 5000.0, 'Mass into the stock tank': 1538.461538 }, tol: 1e-6 }] },

    { id: 'gha-acid-dose', title: 'Acid dose for bicarbonate neutralisation', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('hco3in', 'Bicarbonate in the raw water', 'mmol/L', 0, 20, 2.8),
        I('hco3out', 'Bicarbonate wanted after dosing', 'mmol/L', 0, 20, 0.5),
        I('volume', 'Water volume', 'L', 1, 100000, 1000, { gt: true }),
        I('strength', 'Acid strength by mass', '%', 1, 100, 68, { gt: true }),
        I('density', 'Acid density', 'kg/L', 0.8, 2, 1.40, { gt: true }),
        I('molar', 'Acid molar mass', 'g/mol', 10, 200, 63.01, { gt: true })],
      assumptions: ['A monoprotic acid neutralises bicarbonate mole for mole, so the moles of acid equal the bicarbonate removed. The volume follows from the molar mass, the strength by mass and the density.',
        'Nitric acid is monoprotic; sulphuric and phosphoric are not, and for those the mole ratio and the molar mass in this calculation would both have to change. Check which acid the figures describe.',
        'A residual bicarbonate of around 0.5 mmol/L is normally left in place deliberately, because it buffers the solution. Driving it to zero makes the pH swing on any small change.',
        'The acid also contributes its anion: nitric acid adds nitrate and that nitrogen has to be subtracted from the fertiliser recipe. The figure below is that contribution.'],
      compute: function (v) {
        var d = v.hco3in - v.hco3out,
          moles = d * v.volume / 1000,
          pure = moles * v.molar,
          solution = pure / (v.strength / 100),
          ml = solution / v.density;
        return { out: [['Acid required in moles', moles, 'mol'],
          ['Pure acid mass', pure, 'g'],
          ['Acid volume', ml, 'mL'],
          ['Nitrogen contributed', d * 14.007, 'mg/L']],
          work: ['bicarbonate removed = ' + v.hco3in + ' − ' + v.hco3out + ' = ' + r(d) + ' mmol/L',
            'moles for ' + v.volume + ' L = ' + r(d) + ' × ' + v.volume + ' / 1000 = ' + r(moles) + ' mol',
            'pure acid = ' + r(moles) + ' × ' + v.molar + ' = ' + r(pure) + ' g; as ' + v.strength + ' per cent solution at ' + v.density + ' kg/L that is ' + r(ml) + ' mL',
            'If this is nitric acid it also adds ' + r(d * 14.007) + ' mg/L of nitrogen, which comes off the fertiliser recipe.'] };
      },
      cases: [{ in: { hco3in: 2.8, hco3out: 0.5, volume: 1000, strength: 68, density: 1.40, molar: 63.01 },
        expect: { 'Acid required in moles': 2.3, 'Acid volume': 152.2300420, 'Nitrogen contributed': 32.2161 }, tol: 1e-6 },
        { in: { hco3in: 1.0, hco3out: 0.5, volume: 1000, strength: 68, density: 1.40, molar: 63.01 },
          expect: { 'Acid required in moles': 0.5, 'Acid volume': 33.09348739 }, tol: 1e-7 }] },

    { id: 'gha-ec-dilution', title: 'Feed conductivity from concentrate and source', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('ecstock', 'Conductivity the concentrate adds at the test dilution', 'mS/cm', 0, 20, 3.6),
        I('ecsource', 'Source water conductivity', 'mS/cm', 0, 10, 0.4),
        I('ratio', 'Injection ratio 1 to N', '–', 2, 500, 100, { gt: true })],
      assumptions: ['The concentrate is tested by diluting it at the injection ratio and measuring that sample, so its contribution at the working dilution is the measured value. Feed conductivity = source conductivity + that contribution.',
        'This holds only when the test dilution equals the working injection ratio. If the injector runs at a different ratio the contribution changes and the test must be repeated at the real ratio.',
        'The full-strength equivalent reported below is the measured value multiplied by the ratio. It is indicative only: conductivity is not linear in concentration at high strength, and a concentrate is far outside the linear range.',
        'Source water conductivity is not a constant. Borehole water changes with the season and mains water changes with the blend, so it belongs in the measurement log rather than in the recipe.'],
      compute: function (v) {
        var ec = v.ecsource + v.ecstock;
        return { out: [['Diluted conductivity', ec, 'mS/cm'],
          ['Contribution from the concentrate', v.ecstock, 'mS/cm'],
          ['Source share of the feed', v.ecsource / ec * 100, '%'],
          ['Indicative full-strength equivalent', v.ecstock * v.ratio, 'mS/cm']],
          work: ['feed = ' + v.ecsource + ' + ' + v.ecstock + ' = ' + r(ec) + ' mS/cm',
            'the source water is ' + r(v.ecsource / ec * 100) + ' per cent of that, before any fertiliser is counted',
            'at 1 to ' + v.ratio + ' the full-strength equivalent would be about ' + r(v.ecstock * v.ratio) + ' mS/cm, which is outside the linear range and indicative only',
            'Repeat the dilution test whenever the injector ratio or the source water changes.'] };
      },
      cases: [{ in: { ecstock: 3.6, ecsource: 0.4, ratio: 100 }, expect: { 'Diluted conductivity': 4.0 }, tol: 1e-9 },
        { in: { ecstock: 2.0, ecsource: 0.3, ratio: 50 }, expect: { 'Diluted conductivity': 2.3 }, tol: 1e-9 }] },

    { id: 'gha-ec-tempcomp', title: 'Conductivity temperature compensation', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('ec', 'Measured conductivity', 'mS/cm', 0, 20, 1.9, { gt: true }),
        I('t', 'Solution temperature', '°C', 0, 50, 14),
        I('alpha', 'Temperature coefficient', '%/K', 0.5, 5, 2.0, { gt: true })],
      assumptions: ['Linear compensation to 25 °C: EC₂₅ = EC / (1 + α · (T − 25)), with α as a fraction per kelvin.',
        'Two per cent per kelvin is the common default for dilute salt solutions near room temperature, and it is an approximation. The real coefficient depends on which ions are in the solution.',
        'A meter that compensates internally must not be compensated again. Know whether the reading is raw or already referred to 25 °C before applying this.',
        'Cold nutrient solution reads low. An uncompensated sensor in a 14 °C tank reports a feed well below what the crop actually receives, and a control loop acting on it overfeeds.'],
      compute: function (v) {
        var f = 1 + v.alpha / 100 * (v.t - 25), ec25 = v.ec / f;
        return { out: [['Compensation factor', f, '–'],
          ['Conductivity at 25 degrees', ec25, 'mS/cm'],
          ['Error if left uncompensated', v.ec - ec25, 'mS/cm'],
          ['Error as a percentage', (v.ec - ec25) / ec25 * 100, '%']],
          work: ['factor = 1 + ' + (v.alpha / 100) + ' × (' + v.t + ' − 25) = ' + r(f, 5),
            'EC₂₅ = ' + v.ec + ' / ' + r(f, 5) + ' = ' + r(ec25) + ' mS/cm',
            'an uncompensated reading is out by ' + r(v.ec - ec25) + ' mS/cm, or ' + r((v.ec - ec25) / ec25 * 100) + ' per cent',
            'Check first whether the meter already compensates, or this correction is applied twice.'] };
      },
      cases: [{ in: { ec: 1.9, t: 14, alpha: 2.0 }, expect: { 'Conductivity at 25 degrees': 2.435897436 }, tol: 1e-8 },
        { in: { ec: 2.2, t: 25, alpha: 2.0 }, expect: { 'Conductivity at 25 degrees': 2.2 }, tol: 1e-12 }] },

    { id: 'gha-leach-fraction', title: 'Leaching fraction and drain conductivity', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('applied', 'Volume applied', 'L', 0.01, 10000, 4.0, { gt: true }),
        I('drained', 'Volume drained', 'L', 0, 10000, 1.0),
        I('ecin', 'Feed conductivity', 'mS/cm', 0.1, 20, 2.2, { gt: true })],
      assumptions: ['Leaching fraction = drained / applied. The drain conductivity bound is feed conductivity / leaching fraction, the steady-state salt balance if the crop took up pure water and nothing else.',
        'The crop does take up ions, so the real drain conductivity is below this bound. It is an upper limit that shows how fast salt accumulates when the drain fraction is cut, not a prediction.',
        'A drain fraction of 20 to 30 per cent is usual in recirculating rockwool growing. Below about 15 per cent the salt balance becomes sensitive to small errors in the irrigation volume.',
        'The drain volume must be measured, not assumed, and measured on a tray that represents the block rather than the wettest or driest gutter.'],
      compute: function (v) {
        var lf = v.drained / v.applied;
        return { out: [['Leaching fraction', lf, '–'],
          ['Leaching percentage', lf * 100, '%'],
          ['Drain conductivity bound', lf > 0 ? v.ecin / lf : 0, 'mS/cm'],
          ['Volume taken up by the crop', v.applied - v.drained, 'L']],
          work: ['leaching fraction = ' + v.drained + ' / ' + v.applied + ' = ' + r(lf) + ', or ' + r(lf * 100) + ' per cent',
            'drain conductivity bound = ' + v.ecin + ' / ' + r(lf) + ' = ' + r(v.ecin / lf) + ' mS/cm',
            'the crop took up ' + r(v.applied - v.drained) + ' L of the ' + v.applied + ' L applied',
            'The real drain conductivity is below the bound because the crop removes ions as well as water.'] };
      },
      cases: [{ in: { applied: 4.0, drained: 1.0, ecin: 2.2 }, expect: { 'Leaching fraction': 0.25, 'Leaching percentage': 25.0, 'Drain conductivity bound': 8.8 }, tol: 1e-9 },
        { in: { applied: 5.0, drained: 2.0, ecin: 2.2 }, expect: { 'Leaching fraction': 0.4, 'Drain conductivity bound': 5.5 }, tol: 1e-9 }] },

    { id: 'gha-porosity', title: 'Substrate porosity from a saturation test', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('volume', 'Container volume', 'L', 0.01, 100, 1.0, { gt: true }),
        I('sat', 'Water added to saturate', 'L', 0, 100, 0.82),
        I('cc', 'Water retained after free drainage', 'L', 0, 100, 0.63)],
      assumptions: ['Total porosity = water added to saturate / container volume. Container capacity = water retained after free drainage / container volume. Air-filled porosity is the difference.',
        'The test must use the container the crop will actually grow in, because container capacity depends on the height of the column: the same substrate in a shallow tray holds a higher fraction of water than in a tall pot.',
        'The substrate must be fully wetted before the test. Dry peat and dry coir are both hydrophobic and a quick saturation underestimates the porosity badly.',
        'Air-filled porosity below about 10 per cent is generally taken as a risk of root suffocation, and the figure is quoted differently for different crops and irrigation strategies.'],
      compute: function (v) {
        var tp = v.sat / v.volume * 100, ccp = v.cc / v.volume * 100;
        return { out: [['Total porosity', tp, '%'],
          ['Container capacity', ccp, '%'],
          ['Air-filled porosity', tp - ccp, '%'],
          ['Water drained away', v.sat - v.cc, 'L']],
          work: ['total porosity = ' + v.sat + ' / ' + v.volume + ' = ' + r(tp) + ' per cent',
            'container capacity = ' + v.cc + ' / ' + v.volume + ' = ' + r(ccp) + ' per cent',
            'air-filled porosity = ' + r(tp) + ' − ' + r(ccp) + ' = ' + r(tp - ccp) + ' per cent',
            (tp - ccp) < 10 ? 'Below about 10 per cent air-filled porosity the root zone is at risk of suffocation.'
              : 'That leaves the root zone with air after drainage, which is the point of the test.'] };
      },
      cases: [{ in: { volume: 1.0, sat: 0.82, cc: 0.63 }, expect: { 'Total porosity': 82.0, 'Container capacity': 63.0, 'Air-filled porosity': 19.0 }, tol: 1e-9 },
        { in: { volume: 2.0, sat: 1.50, cc: 1.00 }, expect: { 'Total porosity': 75.0, 'Container capacity': 50.0, 'Air-filled porosity': 25.0 }, tol: 1e-9 }] },

    { id: 'gha-substrate-water', title: 'Water held by a substrate volume', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('volume', 'Substrate volume', 'L', 0.01, 10000, 100, { gt: true }),
        I('cc', 'Container capacity', '%', 1, 100, 63, { gt: true })],
      assumptions: ['Water held = substrate volume × container capacity / 100, taking container capacity from a drainage test on the same container geometry.',
        'Not all of that water is available to the crop. The fraction held so tightly that the roots cannot extract it, the unavailable water, depends on the substrate and has to come from a retention curve.',
        'The figure describes a freshly drained substrate. As the crop dries it down the water content falls and the next irrigation has to replace what was removed, which is why irrigation is driven by measured drain or weight rather than by this number.',
        'Substrate structure changes over a crop cycle and coir in particular compacts, so the capacity measured at planting is not the capacity in month six.'],
      compute: function (v) {
        var w = v.volume * v.cc / 100;
        return { out: [['Water held at container capacity', w, 'L'],
          ['Water as a mass', w, 'kg'],
          ['Buffer at 2 L per day uptake', w / 2, 'day'],
          ['Volume of air after drainage', v.volume - w, 'L']],
          work: ['water = ' + v.volume + ' L × ' + v.cc + ' per cent = ' + r(w) + ' L',
            'that is ' + r(w) + ' kg of water and ' + r(v.volume - w) + ' L of pore space left for air',
            'At 2 L/day of uptake the fully wet substrate holds about ' + r(w / 2) + ' days of water, before subtracting the unavailable fraction.',
            'Only part of it is available to the roots: a retention curve for the substrate gives that fraction.'] };
      },
      cases: [{ in: { volume: 100, cc: 63 }, expect: { 'Water held at container capacity': 63.0 }, tol: 1e-9 },
        { in: { volume: 15, cc: 55 }, expect: { 'Water held at container capacity': 8.25 }, tol: 1e-9 }] },

    { id: 'gha-media-volume', title: 'Slab count and media volume for a block', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('area', 'Growing area', 'm²', 1, 100000, 1200, { gt: true }),
        I('density', 'Plant density', 'plants/m²', 0.1, 50, 2.5, { gt: true }),
        I('perslab', 'Plants per slab', '–', 1, 20, 3, { gt: true }),
        I('slab', 'Media volume per slab', 'L', 1, 500, 100, { gt: true })],
      assumptions: ['Plants = area × density, slabs = plants / plants per slab, media volume = slabs × volume per slab.',
        'The media volume per slab must come from the product data for the slab actually bought. A standard rockwool slab is closer to 15 L than to a round number, and the default here is not a recommendation.',
        'Plant density is set by the crop and the row layout, and the path and headland areas have already been excluded from the growing area. Using the footprint instead of the growing area overstates everything below.',
        'Spent substrate is a disposal cost at the end of the cycle, and the volume calculated here is also the volume that has to leave the site.'],
      compute: function (v) {
        var plants = v.area * v.density, slabs = plants / v.perslab,
          vol = slabs * v.slab;
        return { out: [['Plants required', plants, '–'],
          ['Slabs required', slabs, '–'],
          ['Media volume', vol, 'L'],
          ['Media volume in cubic metres', vol / 1000, 'm³']],
          work: ['plants = ' + v.area + ' × ' + v.density + ' = ' + r(plants) + ' plants',
            'slabs = ' + r(plants) + ' / ' + v.perslab + ' = ' + r(slabs) + ' slabs',
            'media = ' + r(slabs) + ' × ' + v.slab + ' L = ' + r(vol) + ' L, or ' + r(vol / 1000) + ' m³',
            'That same volume has to be disposed of at the end of the cycle, so it is a cost at both ends.'] };
      },
      cases: [{ in: { area: 1200, density: 2.5, perslab: 3, slab: 100 }, expect: { 'Plants required': 3000.0, 'Slabs required': 1000.0, 'Media volume': 100000.0 }, tol: 1e-9 },
        { in: { area: 240, density: 2.0, perslab: 4, slab: 90 }, expect: { 'Plants required': 480.0, 'Slabs required': 120.0 }, tol: 1e-9 }] },

    { id: 'gha-tank-heat', title: 'Energy to heat a nutrient tank', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('volume', 'Tank volume', 'm³', 0.01, 100, 1.0, { gt: true }),
        I('t1', 'Starting temperature', '°C', 0, 50, 14),
        I('t2', 'Target temperature', '°C', 0, 60, 20),
        I('power', 'Heater power', 'kW', 0.1, 200, 3, { gt: true })],
      assumptions: ['Energy = volume · 1000 kg/m³ · 4.186 kJ/kgK · ΔT, and the heating time is that energy divided by the heater power.',
        'The specific heat capacity of water is taken as 4.186 kJ/kgK, which is its value near 20 °C. A nutrient solution differs from pure water by well under a per cent and that difference is ignored.',
        'This ignores heat lost from the tank while it is warming. An uninsulated tank in a cold house never reaches the target, because the loss grows with the temperature difference until it equals the heater power.',
        'Heating the tank is not the same as heating the root zone. The solution cools on the way to the crop, and in a long run on a cold morning it cools a lot.'],
      compute: function (v) {
        var dt = v.t2 - v.t1, kj = v.volume * 1000 * 4.186 * dt,
          kwh = kj / 3600, hrs = kwh / v.power;
        return { out: [['Energy required', kj, 'kJ'],
          ['Energy in kilowatt-hours', kwh, 'kWh'],
          ['Heating time', hrs, 'h'],
          ['Heating time in minutes', hrs * 60, 'min']],
          work: ['ΔT = ' + v.t2 + ' − ' + v.t1 + ' = ' + r(dt) + ' K',
            'energy = ' + v.volume + ' m³ × 1000 kg/m³ × 4.186 kJ/kgK × ' + r(dt) + ' = ' + r(kj) + ' kJ',
            '  = ' + r(kwh) + ' kWh, which a ' + v.power + ' kW heater delivers in ' + r(hrs) + ' h',
            'Add the tank losses: an uninsulated tank in a cold house may never reach the target at all.'] };
      },
      cases: [{ in: { volume: 1.0, t1: 14, t2: 20, power: 3 }, expect: { 'Energy required': 25116.0, 'Energy in kilowatt-hours': 6.976666667, 'Heating time': 2.325555556 }, tol: 1e-7 },
        { in: { volume: 0.5, t1: 10, t2: 20, power: 2 }, expect: { 'Energy required': 20930.0 }, tol: 1e-7 }] },

    { id: 'gha-plant-density', title: 'Plant density from row geometry', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('rowspacing', 'Row spacing', 'm', 0.1, 5, 1.6, { gt: true }),
        I('inrow', 'Spacing within the row', 'm', 0.05, 3, 0.5, { gt: true }),
        I('perstation', 'Plants per station', '–', 1, 10, 2)],
      assumptions: ['Stations per square metre = 1 / (row spacing × in-row spacing), and plants per square metre is that multiplied by the plants at each station.',
        'Row spacing here is the centre-to-centre distance including the path, which is how a bed layout is actually measured. Using the bed width instead inflates the density.',
        'A high-wire crop is often planted at one density and then stems are added later, so the stem density that matters for light interception is higher than the plant density calculated here.',
        'Density is a trade-off: more plants give more early yield and less light per plant later. The right figure comes from the crop guidance for the light level at the site, not from filling the floor.'],
      compute: function (v) {
        var cell = v.rowspacing * v.inrow, stations = 1 / cell,
          plants = stations * v.perstation;
        return { out: [['Area per station', cell, 'm²'],
          ['Stations per square metre', stations, '1/m²'],
          ['Plants per square metre', plants, '1/m²'],
          ['Plants in 1200 m²', plants * 1200, '–']],
          work: ['area per station = ' + v.rowspacing + ' × ' + v.inrow + ' = ' + r(cell) + ' m²',
            'stations = 1 / ' + r(cell) + ' = ' + r(stations) + ' per m²',
            'plants = ' + r(stations) + ' × ' + v.perstation + ' = ' + r(plants) + ' per m²',
            'Over a 1200 m² growing area that is ' + r(plants * 1200) + ' plants to buy, raise and handle.'] };
      },
      cases: [{ in: { rowspacing: 1.6, inrow: 0.5, perstation: 2 }, expect: { 'Plants per square metre': 2.5, 'Stations per square metre': 1.25 }, tol: 1e-12 },
        { in: { rowspacing: 1.0, inrow: 0.4, perstation: 1 }, expect: { 'Plants per square metre': 2.5 }, tol: 1e-12 }] },

    { id: 'gha-seed-quantity', title: 'Seed quantity from germination and survival', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('plants', 'Plants needed', '–', 1, 1000000, 3000, { gt: true }),
        I('germ', 'Germination rate', '%', 1, 100, 92, { gt: true }),
        I('survival', 'Survival to transplant', '%', 1, 100, 95, { gt: true })],
      assumptions: ['Seeds = plants needed / (germination × survival), with both rates as fractions. The two losses multiply because they happen in sequence.',
        'The germination percentage on the packet is a laboratory figure under optimal conditions. In a propagation house it is lower, and how much lower depends on the sowing depth, the substrate temperature and the moisture control.',
        'Survival to transplant covers damping-off, handling loss and culling of weak plugs. It has to come from the propagation records of that nursery, because it is a property of the process rather than of the seed.',
        'This gives the expected number. A real order adds a margin so that a bad tray does not leave a gap in the planting, and the margin is a commercial decision.'],
      compute: function (v) {
        var f = (v.germ / 100) * (v.survival / 100), seeds = v.plants / f;
        return { out: [['Combined success rate', f * 100, '%'],
          ['Seeds required', seeds, '–'],
          ['Expected plants from exactly the plant count', v.plants * f, '–'],
          ['Seeds with a 10 per cent margin', seeds * 1.1, '–']],
          work: ['combined rate = ' + (v.germ / 100) + ' × ' + (v.survival / 100) + ' = ' + r(f, 5) + ', or ' + r(f * 100) + ' per cent',
            'seeds = ' + v.plants + ' / ' + r(f, 5) + ' = ' + r(seeds) + ' seeds',
            'sowing only ' + v.plants + ' seeds would yield about ' + r(v.plants * f) + ' plants, leaving a gap in the planting',
            'Use the germination the nursery actually achieves, not the packet figure, and add a commercial margin on top.'] };
      },
      cases: [{ in: { plants: 3000, germ: 92, survival: 95 }, expect: { 'Seeds required': 3432.494279, 'Expected plants from exactly the plant count': 2622.0 }, tol: 1e-6 },
        { in: { plants: 500, germ: 85, survival: 90 }, expect: { 'Seeds required': 653.5947712 }, tol: 1e-7 }] },

    { id: 'gha-gdd', title: 'Growing degree-days', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('tmean', 'Mean temperature', '°C', -5, 45, 22.4285714),
        I('tbase', 'Base temperature', '°C', -5, 25, 10),
        I('days', 'Number of days', 'day', 0.1, 365, 7, { gt: true }),
        I('required', 'Degree-days required', '°Cday', 1, 5000, 90, { gt: true })],
      assumptions: ['Degree-days = (mean temperature − base temperature) × days, and the days to a requirement is the requirement divided by the daily rate.',
        'The base temperature is specific to the crop and is published with the degree-day requirement it belongs to. Mixing a base from one source with a requirement from another makes the answer meaningless.',
        'The simple form used here ignores the upper threshold above which development slows or stops. Where the crop has one, a capped or sine method is needed instead.',
        'Mean temperature is the 24-hour mean, which in a greenhouse with a day and night setpoint is not the average of the two setpoints unless the hours are equal.'],
      compute: function (v) {
        var rate = v.tmean - v.tbase;
        return { out: [['Daily rate', rate, '°Cday/day'],
          ['Degree-days accumulated', rate * v.days, '°Cday'],
          ['Days to the requirement', rate > 0 ? v.required / rate : 0, 'day'],
          ['Fraction of the requirement reached', rate * v.days / v.required * 100, '%']],
          work: ['daily rate = ' + v.tmean + ' − ' + v.tbase + ' = ' + r(rate) + ' °Cday per day',
            'accumulated = ' + r(rate) + ' × ' + v.days + ' = ' + r(rate * v.days) + ' °Cday',
            'days to ' + v.required + ' °Cday = ' + r(v.required / rate) + ' days',
            'Use the base temperature that the published requirement was derived with, and a true 24-hour mean.'] };
      },
      cases: [{ in: { tmean: 22.4285714, tbase: 10, days: 7, required: 90 }, expect: { 'Degree-days accumulated': 86.9999998, 'Days to the requirement': 7.241379327 }, tol: 1e-7 },
        { in: { tmean: 20, tbase: 10, days: 9, required: 90 }, expect: { 'Degree-days accumulated': 90.0, 'Days to the requirement': 9.0 }, tol: 1e-9 }] },

    { id: 'gha-schedule-backward', title: 'Backward schedule from a harvest date', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('cycle', 'Transplant to first harvest', 'day', 1, 400, 150, { gt: true }),
        I('plug', 'Sowing to transplant', 'day', 1, 120, 28, { gt: true }),
        I('lead', 'Seed order lead time', 'day', 0, 365, 21)],
      assumptions: ['Each stage is counted backwards from the first harvest date: transplant at the cycle length before it, sowing a plug period before that, and the seed order a lead time before that.',
        'The cycle length is specific to the crop, the variety and the light level at the site. A figure taken from a different latitude or a different season will be wrong by weeks.',
        'Lead times are commercial facts that change. A variety in short supply can have a lead time measured in months, and that is discovered by asking the supplier rather than by calculation.',
        'This is a backward plan from one date. A continuous production plan overlaps several of these and is constrained by propagation space, which is a separate scheduling problem.'],
      compute: function (v) {
        var t = v.cycle, s = v.cycle + v.plug, o = v.cycle + v.plug + v.lead;
        return { out: [['Days before first harvest to transplant', t, 'day'],
          ['Days before first harvest to sow', s, 'day'],
          ['Days before first harvest to order', o, 'day'],
          ['Total span in weeks', o / 7, 'week']],
          work: ['transplant: ' + r(t) + ' days before first harvest',
            'sow: ' + r(t) + ' + ' + v.plug + ' = ' + r(s) + ' days before',
            'order seed: ' + r(s) + ' + ' + v.lead + ' = ' + r(o) + ' days before, about ' + r(o / 7) + ' weeks',
            'Confirm the lead time with the supplier rather than assuming it, and use a cycle length measured at this latitude.'] };
      },
      cases: [{ in: { cycle: 150, plug: 28, lead: 21 }, expect: { 'Days before first harvest to transplant': 150.0, 'Days before first harvest to sow': 178.0, 'Days before first harvest to order': 199.0 }, tol: 1e-9 },
        { in: { cycle: 90, plug: 21, lead: 14 }, expect: { 'Days before first harvest to order': 125.0 }, tol: 1e-9 }] },

    { id: 'gha-yield-estimate', title: 'Yield estimate per square metre', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('density', 'Plant density', 'plants/m²', 0.1, 50, 2.5, { gt: true }),
        I('fruit', 'Fruit per plant over the cycle', '–', 1, 500, 42, { gt: true }),
        I('mass', 'Mean fruit mass', 'g', 1, 2000, 180, { gt: true }),
        I('area', 'Growing area', 'm²', 1, 100000, 1200, { gt: true })],
      assumptions: ['Yield per square metre = density × fruit per plant × mean fruit mass / 1000, and the total is that multiplied by the growing area.',
        'Fruit per plant and mean fruit mass are not independent: a plant carrying more fruit sets smaller ones, so taking the best figure for each separately overstates the yield.',
        'This is gross yield. Grade-out for size, shape and damage reduces the marketable figure, and the percentage depends on the market rather than on the crop.',
        'All three inputs are crop and site specific and should come from the records of a comparable crop at a comparable light level, which is why the result is an estimate and not a forecast.'],
      compute: function (v) {
        var per = v.density * v.fruit * v.mass / 1000;
        return { out: [['Yield per square metre', per, 'kg/m²'],
          ['Total yield', per * v.area, 'kg'],
          ['Fruit per square metre', v.density * v.fruit, '–'],
          ['Total fruit', v.density * v.fruit * v.area, '–']],
          work: ['per plant = ' + v.fruit + ' × ' + v.mass + ' g = ' + r(v.fruit * v.mass / 1000) + ' kg',
            'per square metre = ' + v.density + ' × ' + r(v.fruit * v.mass / 1000) + ' = ' + r(per) + ' kg/m²',
            'over ' + v.area + ' m² = ' + r(per * v.area) + ' kg gross',
            'Subtract the grade-out before using this for revenue, and remember that fruit count and fruit size trade against each other.'] };
      },
      cases: [{ in: { density: 2.5, fruit: 42, mass: 180, area: 1200 }, expect: { 'Yield per square metre': 18.9, 'Total yield': 22680.0 }, tol: 1e-9 },
        { in: { density: 3.0, fruit: 30, mass: 150, area: 240 }, expect: { 'Yield per square metre': 13.5, 'Total yield': 3240.0 }, tol: 1e-9 }] },

    { id: 'gha-pest-growth', title: 'Pest population growth rate', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('n0', 'First count', '–', 0.1, 100000, 2, { gt: true }),
        I('n1', 'Second count', '–', 0.1, 100000, 4, { gt: true }),
        I('days', 'Days between counts', 'day', 0.1, 365, 6, { gt: true }),
        I('target', 'Threshold count', '–', 1, 1000000, 500, { gt: true })],
      assumptions: ['Exponential growth fitted to two counts: r = ln(N₁ / N₀) / days, doubling time = ln 2 / r, and days to a threshold = ln(threshold / N₀) / r measured from the first count.',
        'Two counts cannot distinguish growth from sampling noise. Trap counts are highly variable and a rate fitted to two numbers should be treated as a direction of travel, not a measurement.',
        'Exponential growth cannot continue: the population saturates as the crop runs out, and natural enemies and treatments cut it. The projection is valid only early in an outbreak.',
        'The threshold itself is an economic judgement about when treatment pays, and it is specific to the crop, the market and the available control.'],
      compute: function (v) {
        var rr = Math.log(v.n1 / v.n0) / v.days,
          dbl = rr > 0 ? Math.log(2) / rr : 0,
          dys = rr > 0 ? Math.log(v.target / v.n0) / rr : 0;
        return { out: [['Growth rate', rr, '1/day'],
          ['Doubling time', dbl, 'day'],
          ['Days to the target', dys, 'day'],
          ['Weeks to the target', dys / 7, 'week']],
          work: ['r = ln(' + v.n1 + ' / ' + v.n0 + ') / ' + v.days + ' = ' + r(rr, 5) + ' per day',
            'doubling time = ln 2 / ' + r(rr, 5) + ' = ' + r(dbl) + ' days',
            'days to ' + v.target + ' from the first count = ln(' + v.target + ' / ' + v.n0 + ') / ' + r(rr, 5) + ' = ' + r(dys) + ' days, about ' + r(dys / 7) + ' weeks',
            'Two counts is a direction, not a measurement. Keep counting before acting on the projection.'] };
      },
      cases: [{ in: { n0: 2, n1: 4, days: 6, target: 500 }, expect: { 'Growth rate': 0.1155245301, 'Doubling time': 6.0, 'Days to the target': 47.79470571 }, tol: 1e-7 },
        { in: { n0: 5, n1: 20, days: 10, target: 1000 }, expect: { 'Growth rate': 0.1386294361, 'Doubling time': 5.0 }, tol: 1e-8 }] },

    { id: 'gha-scout-interval', title: 'Scouting interval from doubling time', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('doubling', 'Pest doubling time', 'day', 0.5, 60, 6, { gt: true }),
        I('fraction', 'Interval as a fraction of the doubling time', '–', 0.05, 1, 0.5, { gt: true })],
      assumptions: ['Scouting interval = doubling time × the chosen fraction, and the growth between visits is 2 raised to that fraction.',
        'The fraction is a policy choice, not a derived quantity. Half a doubling time means the population grows by about 41 per cent between visits, which is the amount of growth the policy accepts as the price of the labour saved.',
        'Doubling time depends strongly on temperature, so the interval that is adequate in a cool spring is too long in high summer for the same pest.',
        'An interval shorter than the detection limit of the method is wasted effort. Sticky traps need time to accumulate a countable catch, and counting them too often adds noise rather than information.'],
      compute: function (v) {
        var days = v.doubling * v.fraction, growth = Math.pow(2, v.fraction);
        return { out: [['Scouting interval', days, 'day'],
          ['Growth between visits', growth, '–'],
          ['Growth between visits as a percentage', (growth - 1) * 100, '%'],
          ['Visits per 30 days', 30 / days, '–']],
          work: ['interval = ' + v.doubling + ' × ' + v.fraction + ' = ' + r(days) + ' days',
            'growth between visits = 2^' + v.fraction + ' = ' + r(growth) + ', a rise of ' + r((growth - 1) * 100) + ' per cent',
            'that is ' + r(30 / days) + ' visits in 30 days',
            'Doubling time changes with temperature, so recheck the interval when the season changes.'] };
      },
      cases: [{ in: { doubling: 6, fraction: 0.5 }, expect: { 'Scouting interval': 3.0, 'Growth between visits': 1.414213562 }, tol: 1e-8 },
        { in: { doubling: 10, fraction: 0.3 }, expect: { 'Scouting interval': 3.0, 'Growth between visits': 1.231144413 }, tol: 1e-8 }] },

    { id: 'gha-volt-drop', title: 'Volt drop on a greenhouse circuit', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('length', 'Route length one way', 'm', 1, 2000, 45, { gt: true }),
        I('current', 'Design current', 'A', 0.01, 1000, 16, { gt: true }),
        I('csa', 'Conductor cross-section', 'mm²', 0.5, 300, 2.5, { gt: true }),
        I('voltage', 'Nominal voltage', 'V', 6, 1000, 230, { gt: true }),
        I('phase', 'Phases, 1 or 3', '–', 1, 3, 1)],
      assumptions: ['Resistive volt drop with copper resistivity taken as 0.0172 Ωmm²/m. Single phase uses twice the route length because the current returns on the neutral; three phase uses √3 times the route length for a balanced load.',
        'The resistivity of copper at 70 °C conductor temperature is nearer 0.021 Ωmm²/m, so a cable running warm drops more than this. The tabulated mV/A/m values in the wiring regulations already include that.',
        'This is the resistive part only. On larger cables and longer routes the reactance matters and the standard tables give the two components separately.',
        'Volt drop is a separate check from current-carrying capacity. A cable can be adequate for the current and still unacceptable for the drop, and on a long greenhouse route the drop almost always governs.'],
      check: function (v) { return (v.phase !== 1 && v.phase !== 3) ? 'Phases must be 1 or 3.' : null; },
      compute: function (v) {
        var f = v.phase === 3 ? Math.sqrt(3) : 2,
          drop = f * v.length * v.current * 0.0172 / v.csa;
        return { out: [['Volt drop', drop, 'V'],
          ['Volt drop as a percentage', drop / v.voltage * 100, '%'],
          ['Voltage at the load', v.voltage - drop, 'V'],
          ['Power lost in the cable', drop * v.current, 'W']],
          work: ['length factor = ' + (v.phase === 3 ? '√3 for three phase' : '2 for single phase, out and back'),
            'drop = ' + r(f, 4) + ' × ' + v.length + ' × ' + v.current + ' × 0.0172 / ' + v.csa + ' = ' + r(drop) + ' V',
            '  = ' + r(drop / v.voltage * 100) + ' per cent of ' + v.voltage + ' V, wasting ' + r(drop * v.current) + ' W as heat in the cable',
            'Compare against the limit in the wiring regulations, and check the current-carrying capacity separately.'] };
      },
      cases: [{ in: { length: 45, current: 16, csa: 2.5, voltage: 230, phase: 1 }, expect: { 'Volt drop': 9.9072, 'Volt drop as a percentage': 4.307478261 }, tol: 1e-7 },
        { in: { length: 45, current: 16, csa: 4.0, voltage: 230, phase: 1 }, expect: { 'Volt drop': 6.192 }, tol: 1e-9 },
        { in: { length: 60, current: 25, csa: 6.0, voltage: 400, phase: 3 }, expect: { 'Volt drop': 7.447818473 }, tol: 1e-8 }] },

    { id: 'gha-cable-size', title: 'Minimum conductor size for a volt drop limit', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('length', 'Route length one way', 'm', 1, 2000, 45, { gt: true }),
        I('current', 'Design current', 'A', 0.01, 1000, 16, { gt: true }),
        I('voltage', 'Nominal voltage', 'V', 6, 1000, 230, { gt: true }),
        I('limit', 'Volt drop limit', '%', 0.5, 20, 3, { gt: true }),
        I('phase', 'Phases, 1 or 3', '–', 1, 3, 1)],
      assumptions: ['The volt drop expression is rearranged for cross-section: A = factor · L · I · ρ / (V · limit), with ρ = 0.0172 Ωmm²/m and the same length factor as the volt drop calculation.',
        'The answer is a minimum area, not a cable size. The next standard size up must then be checked for current-carrying capacity in the installation method and ambient temperature actually used.',
        'Low-voltage circuits are where this bites hardest: at 24 V a 3 per cent limit is 0.72 V, and a long sensor or valve run needs a surprisingly large conductor or a different topology.',
        'For a 24 V valve run the alternative is usually to move the power supply closer or to switch to a higher distribution voltage, not to fit a very large cable.'],
      check: function (v) { return (v.phase !== 1 && v.phase !== 3) ? 'Phases must be 1 or 3.' : null; },
      compute: function (v) {
        var f = v.phase === 3 ? Math.sqrt(3) : 2,
          allowed = v.voltage * v.limit / 100,
          a = f * v.length * v.current * 0.0172 / allowed;
        return { out: [['Allowed volt drop', allowed, 'V'],
          ['Minimum cross-section', a, 'mm²'],
          ['Drop in 2.5 mm²', f * v.length * v.current * 0.0172 / 2.5, 'V'],
          ['Drop in 6 mm²', f * v.length * v.current * 0.0172 / 6, 'V']],
          work: ['allowed drop = ' + v.limit + ' per cent of ' + v.voltage + ' V = ' + r(allowed) + ' V',
            'A = ' + r(f, 4) + ' × ' + v.length + ' × ' + v.current + ' × 0.0172 / ' + r(allowed) + ' = ' + r(a) + ' mm²',
            'Take the next standard size up, then check its current-carrying capacity for the installation method.',
            v.voltage < 60 ? 'At this voltage the drop limit is only ' + r(allowed) + ' V, so consider moving the supply closer instead of enlarging the cable.'
              : 'Also check the earth fault loop impedance on the chosen size.'] };
      },
      cases: [{ in: { length: 45, current: 16, voltage: 230, limit: 3, phase: 1 }, expect: { 'Minimum cross-section': 3.589565217 }, tol: 1e-8 },
        { in: { length: 180, current: 4, voltage: 24, limit: 5, phase: 1 }, expect: { 'Minimum cross-section': 20.64 }, tol: 1e-7 }] },

    { id: 'gha-power-factor', title: 'Real, apparent and reactive power', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('voltage', 'Voltage', 'V', 6, 1000, 230, { gt: true }),
        I('current', 'Current', 'A', 0.01, 1000, 16, { gt: true }),
        I('pf', 'Power factor', '–', 0.1, 1, 0.85, { gt: true })],
      assumptions: ['Single-phase relations: apparent power S = V · I, real power P = S · cosφ, reactive power Q = √(S² − P²).',
        'This treats the load as linear. A fluorescent or LED lighting load with an electronic driver draws harmonic current, and then the distortion power makes the simple triangle wrong.',
        'The cable, the protective device and the transformer are all sized on the apparent power, not the real power. A poor power factor costs capacity everywhere even where the energy meter does not charge for it.',
        'For a three-phase load multiply the apparent power by √3; this calculation is single phase as written.'],
      compute: function (v) {
        var s = v.voltage * v.current, p = s * v.pf,
          q = Math.sqrt(Math.max(0, s * s - p * p));
        return { out: [['Apparent power', s, 'VA'],
          ['Real power', p, 'W'],
          ['Reactive power', q, 'var'],
          ['Current wasted on reactive power', v.current * Math.sqrt(Math.max(0, 1 - v.pf * v.pf)), 'A']],
          work: ['S = ' + v.voltage + ' × ' + v.current + ' = ' + r(s) + ' VA',
            'P = ' + r(s) + ' × ' + v.pf + ' = ' + r(p) + ' W',
            'Q = √(' + r(s) + '² − ' + r(p) + '²) = ' + r(q) + ' var',
            'The cable and the breaker carry the ' + r(s) + ' VA, so the power factor costs capacity whether or not the meter charges for it.'] };
      },
      cases: [{ in: { voltage: 230, current: 16, pf: 0.85 }, expect: { 'Apparent power': 3680.0, 'Real power': 3128.0, 'Reactive power': 1938.560291 }, tol: 1e-6 },
        { in: { voltage: 400, current: 10, pf: 1.0 }, expect: { 'Apparent power': 4000.0, 'Real power': 4000.0 }, tol: 1e-9 }] },

    { id: 'gha-motor-flc', title: 'Motor full-load and starting current', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('power', 'Shaft power', 'kW', 0.01, 500, 1.5, { gt: true }),
        I('voltage', 'Supply voltage', 'V', 100, 1000, 400, { gt: true }),
        I('pf', 'Power factor', '–', 0.3, 1, 0.82, { gt: true }),
        I('eff', 'Motor efficiency', '%', 30, 100, 84, { gt: true }),
        I('phase', 'Phases, 1 or 3', '–', 1, 3, 3),
        I('startmult', 'Starting current multiple', '–', 1, 12, 6, { gt: true })],
      assumptions: ['Full-load current = shaft power / (√3 · V · cosφ · η) for three phase, or / (V · cosφ · η) for single phase. Starting current is that multiplied by the stated multiple.',
        'The rating plate gives the real full-load current for that machine and it takes precedence over this calculation. Use this when specifying, and the plate when installing.',
        'Direct-on-line starting draws six to eight times full-load current for a few seconds. The protective device must hold through that without tripping while still protecting the cable, which is what a motor-rated device does.',
        'A star-delta or soft starter reduces the starting current and the starting torque together, and a fan or pump load tolerates that while a loaded conveyor may not.'],
      check: function (v) { return (v.phase !== 1 && v.phase !== 3) ? 'Phases must be 1 or 3.' : null; },
      compute: function (v) {
        var den = (v.phase === 3 ? Math.sqrt(3) * v.voltage : v.voltage) * v.pf * (v.eff / 100),
          flc = v.power * 1000 / den;
        return { out: [['Full-load current', flc, 'A'],
          ['Starting current', flc * v.startmult, 'A'],
          ['Electrical input power', v.power * 1000 / (v.eff / 100), 'W'],
          ['Losses in the motor', v.power * 1000 / (v.eff / 100) - v.power * 1000, 'W']],
          work: [(v.phase === 3 ? 'three phase: denominator = √3 × ' : 'single phase: denominator = ') + v.voltage + ' × ' + v.pf + ' × ' + (v.eff / 100) + ' = ' + r(den),
            'FLC = ' + (v.power * 1000) + ' W / ' + r(den) + ' = ' + r(flc) + ' A',
            'starting current = ' + r(flc) + ' × ' + v.startmult + ' = ' + r(flc * v.startmult) + ' A for the first seconds',
            'Use the rating plate figure when installing; this one is for specifying.'] };
      },
      cases: [{ in: { power: 1.5, voltage: 400, pf: 0.82, eff: 84, phase: 3, startmult: 6 }, expect: { 'Full-load current': 3.143239706, 'Starting current': 18.85943824 }, tol: 1e-8 },
        { in: { power: 0.75, voltage: 230, pf: 0.80, eff: 80, phase: 1, startmult: 5 }, expect: { 'Full-load current': 5.095108696 }, tol: 1e-8 }] },

    { id: 'gha-affinity', title: 'Fan and pump affinity laws', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('speed', 'Speed as a percentage of full', '%', 10, 100, 70, { gt: true })],
      assumptions: ['The affinity laws for a centrifugal machine: flow scales with speed, pressure with speed squared and shaft power with speed cubed.',
        'They hold for a fixed system curve with no static head. A pump lifting against a static height, or a fan against a fixed pressure such as a screen gap, departs from the cube law and saves much less.',
        'The drive and motor have their own efficiency, which falls at low speed, so the measured saving at the meter is less than the cube law suggests.',
        'Below roughly a third of speed a centrifugal machine may stop delivering useful flow at all, and a cooling fan at very low speed can leave the house with no air movement while still drawing power.'],
      compute: function (v) {
        var s = v.speed / 100, p3 = Math.pow(s, 3);
        return { out: [['Flow fraction', s, '–'],
          ['Pressure fraction', s * s, '–'],
          ['Power fraction', p3, '–'],
          ['Power saving', (1 - p3) * 100, '%']],
          work: ['at ' + v.speed + ' per cent speed, flow = ' + r(s) + ' of full',
            'pressure = ' + r(s) + '² = ' + r(s * s) + ', power = ' + r(s) + '³ = ' + r(p3),
            'that is a power saving of ' + r((1 - p3) * 100) + ' per cent against full speed',
            'Valid only with no static head. With a lift or a fixed pressure to overcome, the real saving is smaller.'] };
      },
      cases: [{ in: { speed: 70 }, expect: { 'Flow fraction': 0.7, 'Pressure fraction': 0.49, 'Power fraction': 0.343, 'Power saving': 65.7 }, tol: 1e-9 },
        { in: { speed: 50 }, expect: { 'Flow fraction': 0.5, 'Pressure fraction': 0.25, 'Power fraction': 0.125 }, tol: 1e-12 }] },

    { id: 'gha-backup-sizing', title: 'Battery backup capacity', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('load', 'Load power', 'W', 1, 10000, 450, { gt: true }),
        I('hours', 'Hours of autonomy', 'h', 0.1, 72, 8, { gt: true }),
        I('voltage', 'Battery voltage', 'V', 6, 60, 24, { gt: true }),
        I('dod', 'Usable depth of discharge', '%', 10, 100, 50, { gt: true })],
      assumptions: ['Energy = load × hours, and capacity in amp-hours = energy / battery voltage / depth of discharge as a fraction.',
        'Depth of discharge is a cycle-life decision, not a capacity: a lead-acid battery taken to 50 per cent lasts many times longer than one taken to 80, and a lithium iron phosphate cell tolerates much more.',
        'Rated capacity is quoted at a specified discharge rate, normally 20 hours for lead-acid. Discharging faster than that yields less than the rating, which is the Peukert effect, and it is not included here.',
        'Capacity falls with temperature and with age. A battery sized exactly for the load on day one does not meet it in year three, so a margin and a periodic discharge test are both necessary.'],
      compute: function (v) {
        var wh = v.load * v.hours, ah = wh / v.voltage / (v.dod / 100);
        return { out: [['Energy required', wh, 'Wh'],
          ['Battery capacity required', ah, 'Ah'],
          ['Usable energy from that capacity', ah * v.voltage * (v.dod / 100), 'Wh'],
          ['Discharge current', v.load / v.voltage, 'A']],
          work: ['energy = ' + v.load + ' W × ' + v.hours + ' h = ' + r(wh) + ' Wh',
            'capacity = ' + r(wh) + ' / ' + v.voltage + ' V / ' + (v.dod / 100) + ' = ' + r(ah) + ' Ah',
            'the load draws ' + r(v.load / v.voltage) + ' A from the battery while it runs',
            'Add a margin for temperature and ageing, and test the real autonomy rather than trusting the rating.'] };
      },
      cases: [{ in: { load: 450, hours: 8, voltage: 24, dod: 50 }, expect: { 'Energy required': 3600.0, 'Battery capacity required': 300.0 }, tol: 1e-9 },
        { in: { load: 100, hours: 4, voltage: 12, dod: 50 }, expect: { 'Energy required': 400.0, 'Battery capacity required': 66.66666667 }, tol: 1e-7 }] },

    { id: 'gha-ntc-resistance', title: 'NTC thermistor resistance', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('t', 'Temperature', '°C', -40, 120, 35),
        I('r0', 'Resistance at the reference', 'Ω', 100, 1e6, 10000, { gt: true }),
        I('b', 'Beta value', 'K', 1000, 6000, 3950, { gt: true }),
        I('t0', 'Reference temperature', '°C', 0, 50, 25)],
      assumptions: ['The beta equation: R = R₀ · exp(B · (1/T − 1/T₀)) with both temperatures in kelvin.',
        'The beta equation is a two-point fit and it drifts away from the real curve far from the reference. Over a wide span the Steinhart-Hart form with three coefficients is needed, and the manufacturer publishes a resistance table that beats both.',
        'Beta itself is quoted between two specified temperatures, usually 25 and 85 °C, and a part quoted between 25 and 50 °C has a different number for the same device.',
        'Self-heating raises the reading: the measuring current dissipates power in the thermistor, and in still air a 10 k thermistor measured carelessly can read several tenths of a degree high.'],
      compute: function (v) {
        var rr = v.r0 * Math.exp(v.b * (1 / (v.t + 273.15) - 1 / (v.t0 + 273.15)));
        return { out: [['Thermistor resistance', rr, 'Ω'],
          ['Ratio to the reference', rr / v.r0, '–'],
          ['Sensitivity near this point', -v.b / Math.pow(v.t + 273.15, 2) * rr, 'Ω/K'],
          ['Sensitivity as a percentage', -v.b / Math.pow(v.t + 273.15, 2) * 100, '%/K']],
          work: ['R = ' + v.r0 + ' × exp(' + v.b + ' × (1/' + r(v.t + 273.15, 6) + ' − 1/' + r(v.t0 + 273.15, 6) + '))',
            '  = ' + r(rr) + ' Ω, which is ' + r(rr / v.r0) + ' times the reference value',
            'near this temperature the resistance changes by about ' + r(-v.b / Math.pow(v.t + 273.15, 2) * 100) + ' per cent per kelvin',
            'For accuracy over a wide span use the published resistance table rather than this two-point fit.'] };
      },
      cases: [{ in: { t: 35, r0: 10000, b: 3950, t0: 25 }, expect: { 'Thermistor resistance': 6505.531126 }, tol: 1e-5 },
        { in: { t: 25, r0: 10000, b: 3950, t0: 25 }, expect: { 'Thermistor resistance': 10000.0 }, tol: 1e-7 },
        { in: { t: 0, r0: 10000, b: 3950, t0: 25 }, expect: { 'Thermistor resistance': 33620.60372 }, tol: 1e-4 }] },

    { id: 'gha-divider', title: 'Thermistor divider output', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('vs', 'Supply voltage', 'V', 1, 30, 3.3, { gt: true }),
        I('rfixed', 'Fixed resistor', 'Ω', 100, 1e6, 10000, { gt: true }),
        I('rsensor', 'Sensor resistance', 'Ω', 10, 1e7, 6505.531126, { gt: true })],
      assumptions: ['Output = supply × sensor resistance / (fixed + sensor), with the sensor in the lower leg of the divider.',
        'The analogue input must draw far less current than the divider, or it loads the divider and the reading is low. A microcontroller ADC with a sample-and-hold needs either a low source impedance or a long sampling time.',
        'The supply voltage appears directly in the result, so a noisy or drifting reference corrupts the reading. Measuring the divider against the same reference the ADC uses removes most of that error, which is the ratiometric arrangement.',
        'The divider current heats the thermistor. Raising the fixed resistor reduces the self-heating and raises the source impedance, so the two have to be traded against each other.'],
      compute: function (v) {
        var vo = v.vs * v.rsensor / (v.rfixed + v.rsensor),
          i = v.vs / (v.rfixed + v.rsensor);
        return { out: [['Output voltage', vo, 'V'],
          ['Divider current', i * 1000, 'mA'],
          ['Power in the sensor', i * i * v.rsensor * 1000, 'mW'],
          ['Source impedance at the tap', v.rfixed * v.rsensor / (v.rfixed + v.rsensor), 'Ω']],
          work: ['Vout = ' + v.vs + ' × ' + v.rsensor + ' / (' + v.rfixed + ' + ' + v.rsensor + ') = ' + r(vo) + ' V',
            'divider current = ' + r(i * 1000) + ' mA, dissipating ' + r(i * i * v.rsensor * 1000) + ' mW in the sensor',
            'source impedance at the tap = ' + r(v.rfixed * v.rsensor / (v.rfixed + v.rsensor)) + ' Ω',
            'Keep the ADC input current far below the divider current, and use the same reference for both.'] };
      },
      cases: [{ in: { vs: 3.3, rfixed: 10000, rsensor: 6505.531126 }, expect: { 'Output voltage': 1.300670215 }, tol: 1e-8 },
        { in: { vs: 5.0, rfixed: 10000, rsensor: 10000 }, expect: { 'Output voltage': 2.5 }, tol: 1e-12 }] },

    { id: 'gha-adc-resolution', title: 'ADC resolution over a sensor span', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('vref', 'Reference voltage', 'V', 0.5, 10, 3.3, { gt: true }),
        I('bits', 'Converter resolution', 'bit', 8, 24, 12, { gt: true }),
        I('span', 'Sensor span in engineering units', '–', 0.01, 10000, 100, { gt: true }),
        I('vlow', 'Voltage at the bottom of the span', 'V', 0, 10, 0.8),
        I('vhigh', 'Voltage at the top of the span', 'V', 0, 10, 3.1)],
      assumptions: ['One count = reference / 2^bits. The counts across the sensor span is the span voltage divided by that, and the engineering units per count follows.',
        'This is the quantisation step, which is the best case. Noise, reference drift, integral and differential nonlinearity and the input amplifier all add error, and on a typical microcontroller ADC the usable resolution is several bits below the nominal one.',
        'Averaging reduces random noise as the square root of the number of samples and does nothing at all for offset or gain error, which have to be calibrated out.',
        'A sensor that uses only part of the input range wastes resolution. Scaling its output to fill the span, or using a smaller reference, recovers it.'],
      check: function (v) { return v.vhigh <= v.vlow ? 'The top of the span must be above the bottom.' : null; },
      compute: function (v) {
        var counts = Math.pow(2, v.bits), lsb = v.vref / counts,
          span = (v.vhigh - v.vlow) / lsb;
        return { out: [['Voltage per count', lsb * 1000, 'mV'],
          ['Counts across the sensor span', span, '–'],
          ['Engineering units per count', v.span / span, '–'],
          ['Fraction of the input range used', (v.vhigh - v.vlow) / v.vref * 100, '%']],
          work: ['one count = ' + v.vref + ' V / 2^' + v.bits + ' = ' + r(lsb * 1000) + ' mV',
            'the span of ' + r(v.vhigh - v.vlow) + ' V covers ' + r(span) + ' counts',
            'that is ' + r(v.span / span) + ' engineering units per count',
            'The sensor uses ' + r((v.vhigh - v.vlow) / v.vref * 100) + ' per cent of the input range; the rest of the resolution is wasted.'] };
      },
      cases: [{ in: { vref: 3.3, bits: 12, span: 100, vlow: 0.8, vhigh: 3.1 },
        expect: { 'Voltage per count': 0.8056640625, 'Counts across the sensor span': 2854.787879, 'Engineering units per count': 0.03502887228 }, tol: 1e-6 },
        { in: { vref: 3.3, bits: 10, span: 100, vlow: 0.0, vhigh: 3.3 },
          expect: { 'Voltage per count': 3.22265625, 'Counts across the sensor span': 1024.0 }, tol: 1e-7 }] },

    { id: 'gha-current-loop', title: 'Four to twenty milliamp loop scaling', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('signal', 'Loop current', 'mA', 0, 25, 12),
        I('xmin', 'Engineering value at 4 mA', '–', -1000, 10000, 0),
        I('xmax', 'Engineering value at 20 mA', '–', -1000, 10000, 10),
        I('rsense', 'Sense resistor', 'Ω', 10, 1000, 150, { gt: true })],
      assumptions: ['Linear scaling over the 4 to 20 mA range: value = x_min + (I − 4) · (x_max − x_min) / 16. The sense resistor converts the current to a voltage for the input.',
        'The live zero at 4 mA is the point of the standard: a broken wire reads 0 mA, which is outside the range and therefore detectable, whereas a 0 to 20 mA loop cannot tell a broken wire from a zero reading.',
        'The sense resistor must be small enough that the transmitter still has its minimum compliance voltage at 20 mA, and large enough to give a usable signal. 150 Ω giving 0.6 to 3.0 V is a common compromise.',
        'A reading below 3.6 mA or above 21 mA should be treated as a fault, not clamped to the end of the range, and that rule belongs in the firmware.'],
      compute: function (v) {
        var val = v.xmin + (v.signal - 4) * (v.xmax - v.xmin) / 16;
        return { out: [['Engineering value', val, '–'],
          ['Voltage across the sense resistor', v.signal / 1000 * v.rsense, 'V'],
          ['Voltage at zero scale', 0.004 * v.rsense, 'V'],
          ['Voltage at full scale', 0.020 * v.rsense, 'V']],
          work: ['value = ' + v.xmin + ' + (' + v.signal + ' − 4) × (' + v.xmax + ' − ' + v.xmin + ') / 16 = ' + r(val),
            'across ' + v.rsense + ' Ω the loop gives ' + r(v.signal / 1000 * v.rsense) + ' V, with the range running from ' + r(0.004 * v.rsense) + ' to ' + r(0.020 * v.rsense) + ' V',
            v.signal < 3.6 ? 'Below 3.6 mA: treat this as a wiring fault, not as a reading.'
              : (v.signal > 21 ? 'Above 21 mA: treat this as a fault, not as an over-range reading.'
                : 'Inside the valid range, so the live zero confirms the loop is intact.'),
            'Check the transmitter compliance voltage before raising the sense resistor.'] };
      },
      cases: [{ in: { signal: 12, xmin: 0, xmax: 10, rsense: 150 },
        expect: { 'Engineering value': 5.0, 'Voltage across the sense resistor': 1.8, 'Voltage at zero scale': 0.6, 'Voltage at full scale': 3.0 }, tol: 1e-9 },
        { in: { signal: 4, xmin: 0, xmax: 10, rsense: 150 }, expect: { 'Engineering value': 0.0 }, tol: 1e-12 }] },

    { id: 'gha-pid-zn', title: 'PID tuning by Ziegler-Nichols', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('ku', 'Ultimate gain', '–', 0.01, 1000, 4.0, { gt: true }),
        I('tu', 'Ultimate period', 's', 0.1, 10000, 300, { gt: true })],
      assumptions: ['The classical Ziegler-Nichols closed-loop rules: K_p = 0.6 K_u, T_i = 0.5 T_u, T_d = 0.125 T_u, with the no-overshoot variant at K_p = 0.2 K_u.',
        'Finding K_u means raising the proportional gain until the loop oscillates steadily, which on a real greenhouse means deliberately making the climate unstable. Do it on a test rig or a simulation, never on a house with a crop in it.',
        'These rules were derived for a quarter-amplitude damping target and they are aggressive. They produce overshoot that is unacceptable for a heating loop, which is why the no-overshoot variant exists.',
        'A greenhouse temperature loop has a long dead time from the heating pipe to the air sensor, and the classical rules handle dead time badly. Treat the result as a starting point to be detuned by hand.'],
      compute: function (v) {
        var kp = 0.6 * v.ku, ti = 0.5 * v.tu, td = 0.125 * v.tu;
        return { out: [['Proportional gain', kp, '–'],
          ['Integral time', ti, 's'],
          ['Derivative time', td, 's'],
          ['Integral gain', kp / ti, '1/s'],
          ['Derivative gain', kp * td, 's'],
          ['No-overshoot proportional gain', 0.2 * v.ku, '–']],
          work: ['K_p = 0.6 × ' + v.ku + ' = ' + r(kp),
            'T_i = 0.5 × ' + v.tu + ' = ' + r(ti) + ' s, T_d = 0.125 × ' + v.tu + ' = ' + r(td) + ' s',
            'in gain form that is K_i = ' + r(kp / ti) + ' per second and K_d = ' + r(kp * td) + ' seconds',
            'For a heating loop start from the no-overshoot gain of ' + r(0.2 * v.ku) + ' and detune from there.'] };
      },
      cases: [{ in: { ku: 4.0, tu: 300 }, expect: { 'Proportional gain': 2.4, 'Integral time': 150.0, 'Derivative time': 37.5, 'Integral gain': 0.016, 'Derivative gain': 90.0, 'No-overshoot proportional gain': 0.8 }, tol: 1e-9 },
        { in: { ku: 1.0, tu: 60 }, expect: { 'Proportional gain': 0.6, 'Integral time': 30.0, 'Derivative time': 7.5 }, tol: 1e-9 }] },

    { id: 'gha-modbus-timing', title: 'Modbus RTU frame and silence timing', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('baud', 'Baud rate', 'baud', 1200, 1000000, 9600, { gt: true }),
        I('bytes', 'Frame length', 'byte', 4, 256, 21, { gt: true })],
      assumptions: ['A Modbus RTU character is 11 bits including the start, eight data, parity and stop bits. The inter-frame silence is 3.5 character times, and above 19200 baud the specification fixes it at 1.750 ms instead.',
        'The 21-byte default is a read response for eight holding registers: address, function code, byte count, sixteen data bytes and two CRC bytes.',
        'Software serial ports and USB adapters add latency that swamps these figures. A USB-to-RS-485 converter with a 16 ms latency timer cannot meet the 3.5-character silence at any baud rate, and that is a common cause of unexplained timeouts.',
        'The silence period is how a receiver finds the frame boundary, so a transmitter that pauses mid-frame for longer than 1.5 character times has its frame discarded.'],
      compute: function (v) {
        var ch = 11 / v.baud * 1000,
          sil = v.baud > 19200 ? 1.75 : 3.5 * ch,
          frame = v.bytes * ch;
        return { out: [['Character time', ch, 'ms'],
          ['Inter-frame silence', sil, 'ms'],
          ['Frame time on the wire', frame, 'ms'],
          ['Transactions per second at best', 1000 / (2 * frame + 2 * sil), '–']],
          work: ['character time = 11 bits / ' + v.baud + ' baud = ' + r(ch) + ' ms',
            'inter-frame silence = ' + (v.baud > 19200 ? 'fixed at 1.750 ms above 19200 baud' : '3.5 × ' + r(ch) + ' = ' + r(sil) + ' ms'),
            'a ' + v.bytes + '-byte frame occupies ' + r(frame) + ' ms on the wire',
            'A request and a response plus two silences gives at best ' + r(1000 / (2 * frame + 2 * sil)) + ' transactions per second, before any device turnaround time.'] };
      },
      cases: [{ in: { baud: 9600, bytes: 21 }, expect: { 'Character time': 1.145833333, 'Inter-frame silence': 4.010416667, 'Frame time on the wire': 24.0625 }, tol: 1e-8 },
        { in: { baud: 19200, bytes: 21 }, expect: { 'Character time': 0.5729166667, 'Inter-frame silence': 2.005208333 }, tol: 1e-9 },
        { in: { baud: 115200, bytes: 21 }, expect: { 'Inter-frame silence': 1.75 }, tol: 1e-12 }] },

    { id: 'gha-bus-budget', title: 'Fieldbus poll cycle budget', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('slaves', 'Number of devices', '–', 1, 247, 12, { gt: true }),
        I('transaction', 'Time per transaction', 'ms', 1, 1000, 20, { gt: true }),
        I('period', 'Control period', 'ms', 10, 60000, 1000, { gt: true })],
      assumptions: ['Poll cycle = devices × time per transaction, compared against the control period. The time left is the period minus the poll cycle.',
        'The transaction time must be measured on the real bus, with the real devices. A sensor that takes 300 ms to answer sets the pace for the whole bus whatever the baud rate is.',
        'This assumes every device is polled every cycle. Splitting devices into fast and slow groups, so that only what the control loop needs is read at full rate, is the normal fix when the budget is exceeded.',
        'A device that stops answering costs a full timeout, and a timeout is typically much longer than a transaction. The budget has to survive one device being absent, not just the all-present case.'],
      compute: function (v) {
        var cyc = v.slaves * v.transaction;
        return { out: [['Poll cycle time', cyc, 'ms'],
          ['Fraction of the period used', cyc / v.period * 100, '%'],
          ['Time left for computation', v.period - cyc, 'ms'],
          ['Devices the period could carry', Math.floor(v.period / v.transaction), '–']],
          work: ['poll cycle = ' + v.slaves + ' × ' + v.transaction + ' ms = ' + r(cyc) + ' ms',
            'that is ' + r(cyc / v.period * 100) + ' per cent of the ' + v.period + ' ms control period',
            'leaving ' + r(v.period - cyc) + ' ms for computation, logging and everything else',
            'Now add one device timeout to the cycle and check it still fits.'] };
      },
      cases: [{ in: { slaves: 12, transaction: 20, period: 1000 }, expect: { 'Poll cycle time': 240.0, 'Fraction of the period used': 24.0, 'Time left for computation': 760.0 }, tol: 1e-9 },
        { in: { slaves: 12, transaction: 20, period: 250 }, expect: { 'Poll cycle time': 240.0, 'Fraction of the period used': 96.0, 'Time left for computation': 10.0 }, tol: 1e-9 }] },

    { id: 'gha-scan-time', title: 'Controller scan time', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('reads', 'Input reading time', 'ms', 0, 10000, 240),
        I('compute', 'Computation time', 'ms', 0, 10000, 15),
        I('writes', 'Output writing time', 'ms', 0, 10000, 10),
        I('margin', 'Margin', 'ms', 0, 10000, 50)],
      assumptions: ['Cycle time is the sum of the four terms, and the maximum loop frequency is its reciprocal.',
        'Every term must be the worst case, not the typical case. A scan that fits on average and overruns occasionally is a scan that overruns, and in a control loop an overrun shows up as jitter in the output.',
        'The margin is headroom for whatever was not counted: interrupt handling, logging, a web request arriving. Leaving none is how a system that passed its bench test fails in the field.',
        'A greenhouse climate loop does not need a fast scan. The thermal time constants are minutes, so a one-second cycle is already far faster than the process, and the reason to measure the scan is to know the jitter rather than to chase speed.'],
      compute: function (v) {
        var t = v.reads + v.compute + v.writes + v.margin;
        return { out: [['Total cycle time', t, 'ms'],
          ['Maximum loop frequency', 1000 / t, 'Hz'],
          ['Reading share of the cycle', v.reads / t * 100, '%'],
          ['Cycles per minute', 60000 / t, '–']],
          work: ['cycle = ' + v.reads + ' + ' + v.compute + ' + ' + v.writes + ' + ' + v.margin + ' = ' + r(t) + ' ms',
            'maximum frequency = 1000 / ' + r(t) + ' = ' + r(1000 / t) + ' Hz',
            'reading the inputs takes ' + r(v.reads / t * 100) + ' per cent of the cycle',
            'Use worst-case figures, and remember a climate loop gains nothing from running faster than its process.'] };
      },
      cases: [{ in: { reads: 240, compute: 15, writes: 10, margin: 50 }, expect: { 'Total cycle time': 315.0, 'Maximum loop frequency': 3.174603175 }, tol: 1e-8 },
        { in: { reads: 40, compute: 5, writes: 5, margin: 50 }, expect: { 'Total cycle time': 100.0, 'Maximum loop frequency': 10.0 }, tol: 1e-9 }] },

    { id: 'gha-log-volume', title: 'Logged data volume', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('channels', 'Number of channels', '–', 1, 10000, 12, { gt: true }),
        I('persec', 'Samples per second per channel', '1/s', 1e-6, 1000, 1 / 60, { gt: true }),
        I('days', 'Retention', 'day', 1, 3650, 365, { gt: true }),
        I('bytes', 'Bytes per row', 'B', 1, 1000, 24, { gt: true })],
      assumptions: ['Rows per day = channels × samples per second × 86400, total rows = that × days, storage = total rows × bytes per row.',
        'The bytes-per-row figure is the stored row and it has to come from the schema: a timestamp, a channel reference and a value, with whatever the storage engine adds. Twenty-four bytes is a plausible narrow row and not a measurement.',
        'Indexes take space too, often as much again as the table for a time-series index on timestamp and channel. This figure counts the data only.',
        'Storing every sample at full rate for years is usually the wrong design. Downsampling older data into hourly or daily aggregates keeps the long view at a fraction of the volume, and the decision about what to discard has to be made deliberately.'],
      compute: function (v) {
        var perDay = v.channels * v.persec * 86400,
          total = perDay * v.days, mb = total * v.bytes / 1e6;
        return { out: [['Rows per day', perDay, '–'],
          ['Total rows', total, '–'],
          ['Storage', mb, 'MB'],
          ['Storage in gibibytes', total * v.bytes / 1073741824, 'GiB']],
          work: ['rows per day = ' + v.channels + ' × ' + r(v.persec, 6) + ' /s × 86400 = ' + r(perDay) + ' rows',
            'over ' + v.days + ' days = ' + r(total) + ' rows',
            'storage = ' + r(total) + ' × ' + v.bytes + ' B = ' + r(mb) + ' MB',
            'Add the indexes, which for a time-series table can be as large again as the data.'] };
      },
      cases: [{ in: { channels: 12, persec: 1 / 60, days: 365, bytes: 24 }, expect: { 'Rows per day': 17280, 'Total rows': 6307200, 'Storage': 151.3728 }, tol: 1e-6 },
        { in: { channels: 12, persec: 1 / 60, days: 90, bytes: 24 }, expect: { 'Total rows': 1555200 }, tol: 1e-6 }] },

    { id: 'gha-complexity', title: 'Work at three growth rates', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('n', 'Number of rows', '–', 1, 1e9, 6307200, { gt: true })],
      assumptions: ['Counts of elementary operations for the three common growth rates: n, n log₂ n and n². These are proportional counts, not times.',
        'Complexity says how the work grows, not how long it takes. An O(n²) algorithm on a thousand rows finishes instantly, and an O(n) one that touches the disk on every row does not.',
        'The constant factor hidden by the notation often decides the real performance, and for small n a quadratic algorithm with a small constant beats a linearithmic one with a large constant.',
        'The point of the comparison is the shape: between a linear and a quadratic scan the ratio here is the number of rows itself, which is why an accidental nested loop over a year of samples never finishes.'],
      compute: function (v) {
        var lin = v.n, nlog = v.n * Math.log(v.n) / Math.log(2), quad = v.n * v.n;
        return { out: [['Linear work', lin, 'operations'],
          ['Linearithmic work', nlog, 'operations'],
          ['Quadratic work', quad, 'operations'],
          ['Quadratic over linear', quad / lin, '–']],
          work: ['n = ' + r(v.n) + ', log₂ n = ' + r(Math.log(v.n) / Math.log(2)),
            'n log₂ n = ' + r(nlog) + ' operations',
            'n² = ' + r(quad) + ' operations, which is ' + r(quad / lin) + ' times the linear work',
            'These are operation counts, not times. The constant factor and whether the work touches the disk both matter more at small n.'] };
      },
      cases: [{ in: { n: 6307200 }, expect: { 'Linear work': 6307200.0, 'Linearithmic work': 142470617.6716, 'Quadratic work': 39780771840000.0 }, tol: 1e-3 },
        { in: { n: 1000 }, expect: { 'Linear work': 1000.0, 'Quadratic work': 1000000.0 }, tol: 1e-9 }] },

    { id: 'gha-btree-depth', title: 'B-tree index depth and lookup cost', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('rows', 'Rows in the table', '–', 1, 1e12, 10000000, { gt: true }),
        I('branching', 'Entries per index page', '–', 2, 10000, 200, { gt: true })],
      assumptions: ['Depth = log_branching(rows), rounded up to give the number of index pages a lookup must read. A sequential scan reads every row instead.',
        'The branching factor depends on the page size and the key width. A narrow integer key packs many more entries per page than a wide composite key, so the index on a wide key is deeper and slower.',
        'Reading an index page is not free but it is usually cached, and after the first lookup the upper levels of the tree are in memory. The comparison with a full scan therefore understates how much the index helps.',
        'An index costs write time and storage on every insert. On a logging table that is written constantly and queried rarely, more indexes can be a net loss.'],
      compute: function (v) {
        var d = Math.log(v.rows) / Math.log(v.branching);
        return { out: [['Exact depth', d, '–'],
          ['Pages read by a lookup', Math.ceil(d), '–'],
          ['Rows scanned without an index', v.rows, '–'],
          ['Ratio of scan to lookup', v.rows / Math.ceil(d), '–']],
          work: ['depth = log(' + r(v.rows) + ') / log(' + v.branching + ') = ' + r(d),
            'a lookup therefore reads ' + Math.ceil(d) + ' index pages',
            'without the index the query reads all ' + r(v.rows) + ' rows, about ' + r(v.rows / Math.ceil(d)) + ' times as much work',
            'The branching factor falls as the key gets wider, so a composite key index is deeper than this suggests.'] };
      },
      cases: [{ in: { rows: 10000000, branching: 200 }, expect: { 'Exact depth': 3.042115928, 'Pages read by a lookup': 4, 'Rows scanned without an index': 10000000.0 }, tol: 1e-8 },
        { in: { rows: 40000, branching: 200 }, expect: { 'Pages read by a lookup': 2 }, tol: 1e-12 }] },

    { id: 'gha-concurrency', title: 'Requests in flight by Little’s law', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('rate', 'Arrival rate', '1/s', 0.01, 100000, 40, { gt: true }),
        I('service', 'Service time', 'ms', 1, 600000, 120, { gt: true }),
        I('workers', 'Worker count', '–', 1, 10000, 8, { gt: true })],
      assumptions: ['Little’s law: the mean number in the system equals arrival rate × mean time in the system. Worker capacity is workers / service time.',
        'Little’s law is exact for any stable system in the long run, and it says nothing about the distribution. The mean queue being short does not mean the slowest request was fast.',
        'At utilisation approaching one the queue grows without bound, so a design target well below full utilisation is necessary rather than wasteful. Above about 70 per cent the latency rises steeply for a small gain in throughput.',
        'Service time in a greenhouse dashboard is dominated by the database query, and one slow query on an unindexed column moves the whole system past its capacity.'],
      compute: function (v) {
        var s = v.service / 1000, inflight = v.rate * s,
          cap = v.workers / s;
        return { out: [['Requests in flight', inflight, '–'],
          ['Worker capacity', cap, '1/s'],
          ['Utilisation', inflight / v.workers * 100, '%'],
          ['Headroom in requests per second', cap - v.rate, '1/s']],
          work: ['service time = ' + v.service + ' ms = ' + r(s, 4) + ' s',
            'in flight = ' + v.rate + ' /s × ' + r(s, 4) + ' s = ' + r(inflight),
            'capacity = ' + v.workers + ' / ' + r(s, 4) + ' = ' + r(cap) + ' requests per second, so utilisation is ' + r(inflight / v.workers * 100) + ' per cent',
            inflight / v.workers > 1 ? 'Above one worker per request in flight the queue grows without bound: this configuration cannot keep up.'
              : 'Keep the target well below full utilisation, because latency rises steeply as it approaches it.'] };
      },
      cases: [{ in: { rate: 40, service: 120, workers: 8 }, expect: { 'Requests in flight': 4.8, 'Worker capacity': 66.66666667, 'Utilisation': 60.0 }, tol: 1e-7 },
        { in: { rate: 40, service: 600, workers: 8 }, expect: { 'Requests in flight': 24.0, 'Utilisation': 300.0 }, tol: 1e-9 }] },

    { id: 'gha-mqtt-bandwidth', title: 'Telemetry bandwidth and monthly volume', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('devices', 'Number of devices', '–', 1, 100000, 40, { gt: true }),
        I('permin', 'Messages per minute per device', '1/min', 0.01, 6000, 1, { gt: true }),
        I('bytes', 'Bytes per message', 'B', 1, 100000, 180, { gt: true })],
      assumptions: ['Bytes per second = devices × messages per minute × bytes / 60, and the monthly volume takes a 30-day month.',
        'The bytes-per-message figure must include the whole frame, not the payload: the MQTT fixed header and topic name, then TLS, TCP and IP overhead. A 60-byte JSON payload can cost three times that on the wire.',
        'Keep-alive pings, reconnections and retained-message deliveries all add traffic that this does not count, and on a flaky link the reconnect traffic can exceed the telemetry.',
        'On a metered cellular link the monthly volume is the figure that matters, and it is usually what forces a longer publish interval or a binary payload.'],
      compute: function (v) {
        var bps = v.devices * v.permin * v.bytes / 60;
        return { out: [['Bytes per second', bps, 'B/s'],
          ['Bits per second', bps * 8, 'bit/s'],
          ['Monthly volume', bps * 86400 * 30 / 1e6, 'MB'],
          ['Messages per second', v.devices * v.permin / 60, '1/s']],
          work: ['bytes per second = ' + v.devices + ' × ' + v.permin + ' /min × ' + v.bytes + ' B / 60 = ' + r(bps) + ' B/s',
            '  = ' + r(bps * 8) + ' bit/s, from ' + r(v.devices * v.permin / 60) + ' messages per second',
            'over a 30-day month that is ' + r(bps * 86400 * 30 / 1e6) + ' MB',
            'Count the whole frame including TLS and TCP, and add the reconnect traffic for a flaky link.'] };
      },
      cases: [{ in: { devices: 40, permin: 1, bytes: 180 }, expect: { 'Bytes per second': 120.0, 'Monthly volume': 311.04 }, tol: 1e-7 },
        { in: { devices: 40, permin: 60, bytes: 180 }, expect: { 'Monthly volume': 18662.4 }, tol: 1e-6 }] },

    { id: 'gha-buffer-size', title: 'Offline buffer size for a node', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('channels', 'Channels buffered', '–', 1, 1000, 12, { gt: true }),
        I('permin', 'Samples per minute per channel', '1/min', 0.01, 600, 1, { gt: true }),
        I('hours', 'Hours of outage to survive', 'h', 0.1, 2000, 72, { gt: true }),
        I('bytes', 'Bytes per row', 'B', 1, 1000, 24, { gt: true }),
        I('flash', 'Storage available', 'MiB', 0.01, 1024, 4, { gt: true })],
      assumptions: ['Rows = channels × samples per minute × 60 × hours, bytes = rows × bytes per row, and the hours the storage holds is the available storage divided by the hourly rate.',
        'This counts the records only. A filesystem adds per-file overhead and a wear-levelling layer needs spare blocks, so the usable fraction of a flash part is well below its nominal size.',
        'Flash endurance is finite and a circular buffer rewriting the same region exhausts it. The erase-block size and the write pattern decide how long the part survives, and that calculation is separate from this one.',
        'The buffer is useless unless the upload on reconnection is idempotent, so that a partial upload followed by a retry does not duplicate rows. That is a protocol property, not a sizing one.'],
      compute: function (v) {
        var rows = v.channels * v.permin * 60 * v.hours,
          bytes = rows * v.bytes,
          perHour = v.channels * v.permin * 60 * v.bytes;
        return { out: [['Rows buffered', rows, '–'],
          ['Bytes required', bytes, 'B'],
          ['Required storage in kibibytes', bytes / 1024, 'KiB'],
          ['Hours the storage holds', v.flash * 1048576 / perHour, 'h']],
          work: ['rows = ' + v.channels + ' × ' + v.permin + ' /min × 60 × ' + v.hours + ' h = ' + r(rows) + ' rows',
            'bytes = ' + r(rows) + ' × ' + v.bytes + ' = ' + r(bytes) + ' B, or ' + r(bytes / 1024) + ' KiB',
            'at ' + r(perHour) + ' B/h the ' + v.flash + ' MiB available holds ' + r(v.flash * 1048576 / perHour) + ' h',
            'Subtract the filesystem and wear-levelling overhead, and make the reconnection upload idempotent.'] };
      },
      cases: [{ in: { channels: 12, permin: 1, hours: 72, bytes: 24, flash: 4 },
        expect: { 'Rows buffered': 51840, 'Bytes required': 1244160, 'Hours the storage holds': 242.7259259 }, tol: 1e-6 },
        { in: { channels: 6, permin: 1, hours: 24, bytes: 24, flash: 4 }, expect: { 'Rows buffered': 8640 }, tol: 1e-9 }] },

    { id: 'gha-downsample', title: 'Chart downsampling for a time range', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('range', 'Time range', 'day', 0.01, 3650, 90, { gt: true }),
        I('persec', 'Samples per second', '1/s', 1e-6, 1000, 1 / 60, { gt: true }),
        I('width', 'Chart width', 'px', 100, 5000, 800, { gt: true })],
      assumptions: ['Points in the range = range × 86400 × samples per second. Bucket aggregation returns a minimum and a maximum per pixel column, so it returns twice the chart width.',
        'Sending more points than the chart has pixels wastes bandwidth and browser time and shows nothing extra, which is why the aggregation belongs in the query rather than in the browser.',
        'Averaging each bucket hides spikes, and a spike is usually what the person looking at the chart cares about. Returning the minimum and maximum of each bucket keeps the extremes visible at the same cost.',
        'The aggregation must be done by the database over an indexed timestamp. Fetching every row and reducing it in the application defeats the purpose.'],
      compute: function (v) {
        var pts = v.range * 86400 * v.persec;
        return { out: [['Points in the range', pts, '–'],
          ['Points per pixel', pts / v.width, '–'],
          ['Points returned by bucket aggregation', 2 * v.width, '–'],
          ['Reduction factor', pts / (2 * v.width), '–']],
          work: ['points = ' + v.range + ' day × 86400 s × ' + r(v.persec, 6) + ' /s = ' + r(pts),
            'the chart is ' + v.width + ' px wide, so that is ' + r(pts / v.width) + ' points per pixel',
            'min-and-max bucket aggregation returns ' + (2 * v.width) + ' points, a reduction of ' + r(pts / (2 * v.width)) + ' times',
            'Aggregate in the database over an indexed timestamp, and keep the minimum and maximum rather than the average.'] };
      },
      cases: [{ in: { range: 90, persec: 1 / 60, width: 800 }, expect: { 'Points in the range': 129600, 'Points per pixel': 162.0, 'Points returned by bucket aggregation': 1600.0 }, tol: 1e-6 },
        { in: { range: 1, persec: 1 / 60, width: 800 }, expect: { 'Points in the range': 1440, 'Points per pixel': 1.8 }, tol: 1e-9 }] },

    { id: 'gha-classifier-metrics', title: 'Classifier precision, recall and accuracy', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('tp', 'True positives', '–', 0, 1e6, 40),
        I('fp', 'False positives', '–', 0, 1e6, 20),
        I('fn', 'False negatives', '–', 0, 1e6, 10),
        I('tn', 'True negatives', '–', 0, 1e6, 930)],
      assumptions: ['Precision = TP / (TP + FP), recall = TP / (TP + FN), F1 is their harmonic mean, and accuracy = (TP + TN) / total. The majority-class accuracy is what a model that always predicts the larger class would score.',
        'Accuracy is nearly useless on an imbalanced problem, and disease detection is always imbalanced. The majority-class figure below shows what accuracy a model achieves by never detecting anything at all.',
        'Precision and recall trade against each other through the decision threshold, so a single pair of numbers describes one operating point and not the model. The cost of a missed outbreak against the cost of an unnecessary spray decides where that point should be.',
        'These counts must come from a held-out test set that the model never saw. Metrics computed on the training data measure memorisation.'],
      compute: function (v) {
        var tot = v.tp + v.fp + v.fn + v.tn,
          prec = (v.tp + v.fp) > 0 ? v.tp / (v.tp + v.fp) : 0,
          rec = (v.tp + v.fn) > 0 ? v.tp / (v.tp + v.fn) : 0,
          f1 = (prec + rec) > 0 ? 2 * prec * rec / (prec + rec) : 0,
          pos = v.tp + v.fn, neg = v.fp + v.tn;
        return { out: [['Precision', prec, '–'],
          ['Recall', rec, '–'],
          ['F1 score', f1, '–'],
          ['Accuracy', tot > 0 ? (v.tp + v.tn) / tot : 0, '–'],
          ['Majority-class accuracy', tot > 0 ? Math.max(pos, neg) / tot : 0, '–']],
          work: ['precision = ' + v.tp + ' / ' + (v.tp + v.fp) + ' = ' + r(prec),
            'recall = ' + v.tp + ' / ' + (v.tp + v.fn) + ' = ' + r(rec) + ', F1 = ' + r(f1),
            'accuracy = ' + (v.tp + v.tn) + ' / ' + tot + ' = ' + r((v.tp + v.tn) / tot),
            'A model that always predicted the larger class would score ' + r(Math.max(pos, neg) / tot) + ', so accuracy alone says almost nothing here.'] };
      },
      cases: [{ in: { tp: 40, fp: 20, fn: 10, tn: 930 },
        expect: { 'Precision': 0.6666666667, 'Recall': 0.8, 'F1 score': 0.7272727273, 'Accuracy': 0.97, 'Majority-class accuracy': 0.95 }, tol: 1e-9 },
        { in: { tp: 0, fp: 0, fn: 50, tn: 950 }, expect: { 'Recall': 0.0, 'Accuracy': 0.95, 'Majority-class accuracy': 0.95 }, tol: 1e-12 }] },

    { id: 'gha-twin-error', title: 'Digital twin agreement with measurement', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('p1', 'Predicted 1', '°C', -50, 100, 21.4), I('m1', 'Measured 1', '°C', -50, 100, 21.0),
        I('p2', 'Predicted 2', '°C', -50, 100, 22.0), I('m2', 'Measured 2', '°C', -50, 100, 22.4),
        I('p3', 'Predicted 3', '°C', -50, 100, 23.1), I('m3', 'Measured 3', '°C', -50, 100, 23.0),
        I('p4', 'Predicted 4', '°C', -50, 100, 24.0), I('m4', 'Measured 4', '°C', -50, 100, 23.2),
        I('p5', 'Predicted 5', '°C', -50, 100, 22.6), I('m5', 'Measured 5', '°C', -50, 100, 22.9)],
      assumptions: ['Bias is the mean signed error, root-mean-square error is the square root of the mean squared error, and the maximum absolute error is the worst single point.',
        'Bias and RMSE answer different questions. A model can have almost no bias and still be useless if the errors are large and cancel, which is exactly what a bias-only check hides.',
        'Five points is a demonstration, not a validation. A model has to be checked against a period that covers the conditions it will be used in, including the extremes where it is most likely to fail.',
        'The measurement has its own error. A twin agreeing with a sensor to within the sensor accuracy cannot be distinguished from a better one, so the sensor accuracy is the floor on any such comparison.'],
      compute: function (v) {
        var e = [v.p1 - v.m1, v.p2 - v.m2, v.p3 - v.m3, v.p4 - v.m4, v.p5 - v.m5],
          n = e.length, s = 0, sq = 0, mx = 0, i;
        for (i = 0; i < n; i++) { s += e[i]; sq += e[i] * e[i]; if (Math.abs(e[i]) > mx) mx = Math.abs(e[i]); }
        return { out: [['Bias', s / n, 'K'],
          ['Root-mean-square error', Math.sqrt(sq / n), 'K'],
          ['Maximum absolute error', mx, 'K'],
          ['Mean absolute error', (Math.abs(e[0]) + Math.abs(e[1]) + Math.abs(e[2]) + Math.abs(e[3]) + Math.abs(e[4])) / n, 'K']],
          work: ['errors = ' + e.map(function (x) { return r(x, 3); }).join(', ') + ' K',
            'bias = ' + r(s / n) + ' K, RMSE = ' + r(Math.sqrt(sq / n)) + ' K',
            'worst single point = ' + r(mx) + ' K',
            'A small bias with a large RMSE means the errors cancel rather than that the model is right.'] };
      },
      cases: [{ in: { p1: 21.4, m1: 21.0, p2: 22.0, m2: 22.4, p3: 23.1, m3: 23.0, p4: 24.0, m4: 23.2, p5: 22.6, m5: 22.9 },
        expect: { 'Bias': 0.12, 'Root-mean-square error': 0.4604345773, 'Maximum absolute error': 0.8 }, tol: 1e-9 },
        { in: { p1: 20, m1: 20, p2: 20, m2: 20, p3: 20, m3: 20, p4: 20, m4: 20, p5: 20, m5: 20 },
          expect: { 'Bias': 0.0, 'Root-mean-square error': 0.0, 'Maximum absolute error': 0.0 }, tol: 1e-12 }] },

    { id: 'gha-availability', title: 'Availability of a chain of components', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('a', 'Availability of each component', '%', 50, 100, 99.9, { gt: true }),
        I('n', 'Components in series', '–', 1, 100, 4)],
      assumptions: ['For independent components in series the availabilities multiply: A_system = A^n, and the downtime is 8760 hours a year times the unavailability.',
        'Independence is the assumption that fails first. A shared power supply, a shared network or a shared enclosure makes several components fail together, and the product rule then badly overstates the system availability.',
        'Each nine added to a component costs disproportionately more, and the chain is limited by its worst link. Shortening the chain is usually cheaper than improving a component.',
        'Availability says nothing about when the downtime falls. Thirty-five hours spread through the year is survivable for a greenhouse; the same thirty-five hours during one frost is not.'],
      compute: function (v) {
        var f = Math.pow(v.a / 100, v.n);
        return { out: [['System availability', f * 100, '%'],
          ['System unavailability', (1 - f) * 100, '%'],
          ['Downtime per year', 8760 * (1 - f), 'h'],
          ['Downtime per month', 8760 * (1 - f) / 12, 'h']],
          work: ['A_system = (' + v.a + ' per cent)^' + v.n + ' = ' + r(f * 100, 10) + ' per cent',
            'unavailability = ' + r((1 - f) * 100, 6) + ' per cent',
            'downtime = 8760 h × ' + r(1 - f, 6) + ' = ' + r(8760 * (1 - f)) + ' h per year',
            'The product rule assumes independence. A shared supply or network breaks that assumption and the real figure is worse.'] };
      },
      cases: [{ in: { a: 99.9, n: 4 }, expect: { 'System availability': 99.6005996001, 'Downtime per year': 34.98747503 }, tol: 1e-7 },
        { in: { a: 99.5, n: 1 }, expect: { 'System availability': 99.5, 'Downtime per year': 43.8 }, tol: 1e-9 }] },

    { id: 'gha-mtbf', title: 'Availability from MTBF and MTTR', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('mtbf', 'Mean time between failures', 'h', 1, 1e6, 4000, { gt: true }),
        I('mttr', 'Mean time to repair', 'h', 0.01, 1000, 6, { gt: true })],
      assumptions: ['Availability = MTBF / (MTBF + MTTR), and the downtime per year is 8760 hours times the unavailability.',
        'Repair time is where a remote greenhouse loses most of its availability, and it is dominated by travel and spares rather than by the repair itself. A spare controller in a cupboard on site changes this number more than a better controller does.',
        'MTBF figures from a manufacturer are usually calculated from a handbook model rather than measured, and they describe a population under stated conditions. A dusty, humid greenhouse is not those conditions.',
        'An availability figure says nothing about the consequence of a failure. A climate controller failing closed on a cold night loses the crop whatever its availability was.'],
      compute: function (v) {
        var a = v.mtbf / (v.mtbf + v.mttr);
        return { out: [['Availability', a * 100, '%'],
          ['Downtime per year', 8760 * (1 - a), 'h'],
          ['Failures per year', 8760 / v.mtbf, '–'],
          ['Downtime per failure', v.mttr, 'h']],
          work: ['A = ' + v.mtbf + ' / (' + v.mtbf + ' + ' + v.mttr + ') = ' + r(a * 100, 10) + ' per cent',
            'downtime = 8760 × ' + r(1 - a, 6) + ' = ' + r(8760 * (1 - a)) + ' h per year',
            'that comes from about ' + r(8760 / v.mtbf) + ' failures a year, each taking ' + v.mttr + ' h to repair',
            'Cutting the repair time with an on-site spare usually buys more availability than a more reliable part.'] };
      },
      cases: [{ in: { mtbf: 4000, mttr: 6 }, expect: { 'Availability': 99.85022466, 'Downtime per year': 13.12031952 }, tol: 1e-7 },
        { in: { mtbf: 4000, mttr: 2 }, expect: { 'Availability': 99.95002499 }, tol: 1e-7 }] },

    { id: 'gha-password-entropy', title: 'Password entropy and exhaustion time', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('length', 'Password length', 'character', 4, 64, 12, { gt: true }),
        I('charset', 'Character set size', '–', 10, 200, 94, { gt: true }),
        I('rate', 'Guesses per second', '1/s', 1e3, 1e15, 1e10, { gt: true })],
      assumptions: ['Entropy = length × log₂(character set), and the time to exhaust the whole space is 2^entropy / guess rate, converted to years at 3.15576e7 seconds.',
        'This is the entropy of a password chosen uniformly at random from that set. A password a person invented has far less, because people choose from a much smaller effective space, and a cracker tries that space first.',
        'The guess rate depends entirely on how the password is stored. A fast hash on a GPU allows billions a second; a properly configured memory-hard function such as Argon2 or scrypt allows a few thousand, which is worth more than several extra characters.',
        'Exhausting the whole space is the worst case for the attacker. The expected time to find one password is half of it, and for a reused or breached password it is zero.'],
      compute: function (v) {
        var bits = v.length * Math.log(v.charset) / Math.log(2),
          years = Math.pow(2, bits) / v.rate / 3.15576e7;
        return { out: [['Entropy', bits, 'bit'],
          ['Time to exhaust', years, 'yr'],
          ['Time to exhaust in days', years * 365.25, 'day'],
          ['Entropy per character', Math.log(v.charset) / Math.log(2), 'bit']],
          work: ['entropy = ' + v.length + ' × log₂(' + v.charset + ') = ' + r(bits) + ' bits',
            'space = 2^' + r(bits) + ' combinations, and at ' + r(v.rate) + ' guesses per second that is ' + r(years) + ' years',
            years < 1 ? '  which is ' + r(years * 365.25) + ' days: this is not a usable password at that guess rate.'
              : '  with the expected time to find one being half of it.',
            'This assumes the characters were chosen at random. A password a person invented has much less entropy than this.'] };
      },
      cases: [{ in: { length: 12, charset: 94, rate: 1e10 }, expect: { 'Entropy': 78.65506622, 'Time to exhaust': 1508100.473 }, tol: 1e-3 },
        { in: { length: 8, charset: 94, rate: 1e10 }, expect: { 'Entropy': 52.43671081, 'Time to exhaust': 0.01931607405 }, tol: 1e-8 }] },

    { id: 'gha-oee', title: 'Overall equipment effectiveness', version: '1.0.0', group: 'Greenhouse IIMS (GHA)',
      inputs: [I('availability', 'Availability', '%', 0, 100, 96, { gt: true }),
        I('performance', 'Performance', '%', 0, 100, 92, { gt: true }),
        I('quality', 'Quality', '%', 0, 100, 97, { gt: true })],
      assumptions: ['OEE is the product of the three factors, each as a fraction, expressed as a percentage.',
        'Each factor has a precise definition that has to be agreed before the number means anything: availability against planned production time rather than calendar time, performance against a stated ideal rate, and quality as good units over total units.',
        'Multiplying hides where the loss is. A single OEE figure cannot be acted on; the three factors, and the loss categories behind them, can.',
        'The ideal cycle rate in the performance term is where OEE is most often quietly manipulated. Setting it to what the line actually achieves makes performance look like 100 per cent and makes the measure worthless.'],
      compute: function (v) {
        var o = v.availability / 100 * (v.performance / 100) * (v.quality / 100);
        return { out: [['Overall effectiveness', o * 100, '%'],
          ['Loss from availability', 100 - v.availability, '%'],
          ['Loss from performance', 100 - v.performance, '%'],
          ['Loss from quality', 100 - v.quality, '%']],
          work: ['OEE = ' + (v.availability / 100) + ' × ' + (v.performance / 100) + ' × ' + (v.quality / 100) + ' = ' + r(o * 100) + ' per cent',
            'the three losses are ' + r(100 - v.availability) + ', ' + r(100 - v.performance) + ' and ' + r(100 - v.quality) + ' percentage points',
            'Act on the three factors, not on the product, and agree the definitions before comparing the number with anyone.'] };
      },
      cases: [{ in: { availability: 96, performance: 92, quality: 97 }, expect: { 'Overall effectiveness': 85.6704 }, tol: 1e-9 },
        { in: { availability: 99, performance: 92, quality: 97 }, expect: { 'Overall effectiveness': 88.3476 }, tol: 1e-9 }] },
    /* ---------------------------------------------------------------- A3PIS (A3P)
       Agricultural 3D Printing Intelligence System. Clause 5.3 of A3PIS-SRS-001 requires
       deterministic engineering calculation that records units, assumptions and input
       parameters; these seventeen calculators are this site's answer to that clause, and every
       one of them states all three. Reference cases were produced by an independent Python
       implementation written from the same equations, and the site test suite checks the
       JavaScript against them. */
    { id: 'a3p-filament-length', title: 'Filament length and volume for a part', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('m', 'Part mass', 'g', 0, 100000, 88, { gt: true }),
        I('rho', 'Polymer density', 'g/cm³', 0.5, 3, 1.24, { gt: true }),
        I('d', 'Filament diameter', 'mm', 1, 4, 1.75, { gt: true }),
        I('waste', 'Purge, support and failure allowance', '%', 0, 80, 8),
        I('spool', 'Spool net mass', 'g', 100, 10000, 1000, { gt: true })],
      assumptions: ['Volume is mass divided by the density of the solid polymer. Any air entrained in the extrudate makes the real filament consumption slightly higher than this figure.',
        'Filament diameter enters as a square, so a spool running 1.78 mm instead of 1.75 mm delivers about 3 per cent more material per millimetre than assumed here.',
        'The allowance covers prime lines, purge, support, brim and failed attempts together. On a real job it is rarely below a few per cent and the figure should be measured from spool weighings rather than assumed.',
        'Spool parts are rounded down, because a part that stops at 94 per cent is not a part.'],
      compute: function (v) {
        var vol = v.m / v.rho;
        var area = Math.PI * v.d * v.d / 4;
        var len = vol * 1000 / area;
        var massW = v.m / (1 - v.waste / 100);
        var lenW = len / (1 - v.waste / 100);
        var perSpool = Math.floor(v.spool / massW);
        return { out: [['Part volume', vol, 'cm³'],
          ['Filament cross-section', area, 'mm²'],
          ['Filament length for the part', len / 1000, 'm'],
          ['Mass including allowance', massW, 'g'],
          ['Filament length including allowance', lenW / 1000, 'm'],
          ['Whole parts per spool', perSpool, 'parts']],
          work: ['V = ' + v.m + ' / ' + v.rho + ' = ' + r(vol) + ' cm³',
            'A = π × ' + v.d + '² / 4 = ' + r(area) + ' mm²',
            'L = ' + r(vol) + ' × 1000 / ' + r(area) + ' = ' + r(len) + ' mm = ' + r(len / 1000) + ' m',
            'with ' + v.waste + ' per cent allowance: ' + r(massW) + ' g and ' + r(lenW / 1000) + ' m',
            'a ' + v.spool + ' g spool therefore yields ' + perSpool + ' whole parts',
            'Weigh the spool before and after a batch and correct the allowance from the difference.'] };
      },
      cases: [{ in: { d: 1.75, m: 88, rho: 1.24, spool: 1000, waste: 8 }, expect: { 'Filament cross-section': 2.405281875404685, 'Filament length for the part': 29.50495850867527, 'Filament length including allowance': 32.07060707464703, 'Mass including allowance': 95.65217391304347, 'Part volume': 70.96774193548387, 'Whole parts per spool': 10 }, tol: 9.56522e-08 },
        { in: { d: 2.85, m: 250, rho: 1.04, spool: 750, waste: 0 }, expect: { 'Filament cross-section': 6.379396582195774, 'Filament length for the part': 37.681403293769755, 'Filament length including allowance': 37.681403293769755, 'Mass including allowance': 250, 'Part volume': 240.3846153846154, 'Whole parts per spool': 3 }, tol: 2.5e-07 },
        { in: { d: 1.75, m: 12.5, rho: 1.27, spool: 1000, waste: 20 }, expect: { 'Filament cross-section': 2.405281875404685, 'Filament length for the part': 4.0920441739841324, 'Filament length including allowance': 5.115055217480165, 'Mass including allowance': 15.625, 'Part volume': 9.84251968503937, 'Whole parts per spool': 64 }, tol: 6.4e-08 }] },
    { id: 'a3p-flow-limit', title: 'Volumetric flow and the speed a hot end allows', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('w', 'Extrusion width', 'mm', 0.1, 3, 0.45, { gt: true }),
        I('h', 'Layer height', 'mm', 0.04, 1.2, 0.2, { gt: true }),
        I('v', 'Print speed', 'mm/s', 1, 1000, 60),
        I('qmax', 'Measured melting limit of the hot end', 'mm³/s', 1, 200, 11, { gt: true }),
        I('d', 'Filament diameter', 'mm', 1, 4, 1.75, { gt: true })],
      assumptions: ['Q = w · h · v treats the deposited road as a rectangle. Real roads have rounded sides, so the true cross-section is a few per cent smaller and this figure is slightly conservative.',
        'The melting limit is a measured property of a specific hot end with a specific material and nozzle temperature. It is not a datasheet number and it is not transferable between machines.',
        'Exceeding the limit does not produce an error. It produces under-extrusion, which looks like a weak part rather than like a fault.',
        'Filament feed rate is given because extruder slip and grinding are diagnosed at the feed, not at the nozzle.'],
      compute: function (v) {
        var q = v.w * v.h * v.v;
        var fa = Math.PI * v.d * v.d / 4;
        var feed = q / fa;
        var vmax = v.qmax / (v.w * v.h);
        var head = (v.qmax - q) / v.qmax * 100;
        return { out: [['Required volumetric flow', q, 'mm³/s'],
          ['Filament feed rate', feed, 'mm/s'],
          ['Headroom against the limit', head, '%'],
          ['Highest speed this width and height allow', vmax, 'mm/s'],
          ['Flow at that speed', v.qmax, 'mm³/s']],
          work: ['Q = ' + v.w + ' × ' + v.h + ' × ' + v.v + ' = ' + r(q) + ' mm³/s',
            'feed = ' + r(q) + ' / ' + r(fa) + ' = ' + r(feed) + ' mm/s of filament',
            'headroom = (' + v.qmax + ' − ' + r(q) + ') / ' + v.qmax + ' = ' + r(head) + ' per cent',
            'v_max = ' + v.qmax + ' / (' + v.w + ' × ' + v.h + ') = ' + r(vmax) + ' mm/s',
            'Measure the limit by weighing single-wall tubes printed at rising speeds; the knee is the limit.'] };
      },
      cases: [{ in: { d: 1.75, h: 0.2, qmax: 11, v: 60, w: 0.45 }, expect: { 'Filament feed rate': 2.2450591156146547, 'Flow at that speed': 11, 'Headroom against the limit': 50.90909090909091, 'Highest speed this width and height allow': 122.22222222222221, 'Required volumetric flow': 5.4 }, tol: 1.22222e-07 },
        { in: { d: 1.75, h: 0.2, qmax: 11, v: 150, w: 0.45 }, expect: { 'Filament feed rate': 5.612647789036637, 'Flow at that speed': 11, 'Headroom against the limit': -22.727272727272744, 'Highest speed this width and height allow': 122.22222222222221, 'Required volumetric flow': 13.500000000000002 }, tol: 1.22222e-07 },
        { in: { d: 2.85, h: 0.4, qmax: 24, v: 80, w: 0.8 }, expect: { 'Filament feed rate': 4.012918725173305, 'Flow at that speed': 24, 'Headroom against the limit': -6.666666666666687, 'Highest speed this width and height allow': 74.99999999999999, 'Required volumetric flow': 25.600000000000005 }, tol: 7.5e-08 }] },
    { id: 'a3p-print-time', title: 'Print time with the acceleration penalty', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('len', 'Total extrusion path length', 'm', 0.1, 100000, 420, { gt: true }),
        I('v', 'Commanded speed', 'mm/s', 1, 1000, 60),
        I('seg', 'Mean segment length', 'mm', 0.1, 500, 4, { gt: true }),
        I('a', 'Acceleration', 'mm/s²', 50, 50000, 1500, { gt: true }),
        I('over', 'Non-printing overhead: heating, travel, retraction', 'min', 0, 2000, 25)],
      assumptions: ['Each segment is treated as an independent accelerate-and-decelerate move from rest, which is the pessimistic end of the real behaviour: a machine with look-ahead keeps some speed through a shallow corner.',
        'Where the segment is long enough to reach the commanded speed the time is s/v plus v/a for the two ramps. Where it is not, the move is triangular and takes 2·√(s/a).',
        'Mean segment length is the quantity that decides the penalty, and it is far shorter on a curved or detailed part than on a prism. Take it from the slicer, not from intuition.',
        'The result is machine time, not elapsed time: it excludes queueing, removal, restarts after a failure and anything the operator has to do.'],
      compute: function (v) {
        var vpeak = Math.sqrt(v.a * v.seg);
        var reached = vpeak >= v.v;
        var tseg = reached ? (v.seg / v.v + v.v / v.a) : (2 * Math.sqrt(v.seg / v.a));
        var n = v.len * 1000 / v.seg;
        var tprint = n * tseg;
        var veff = v.len * 1000 / tprint;
        var total = tprint / 3600 + v.over / 60;
        return { out: [['Segments', n, 'moves'],
          ['Peak speed reached on a segment', reached ? v.v : vpeak, 'mm/s'],
          ['Time per segment', tseg, 's'],
          ['Effective average speed', veff, 'mm/s'],
          ['Printing time', tprint / 3600, 'h'],
          ['Total machine time', total, 'h']],
          work: ['triangular-move peak = √(' + v.a + ' × ' + v.seg + ') = ' + r(vpeak) + ' mm/s, so the commanded speed is ' + (reached ? 'reached' : 'never reached'),
            't_seg = ' + r(tseg) + ' s',
            'n = ' + v.len + ' m / ' + v.seg + ' mm = ' + r(n) + ' segments',
            'printing = ' + r(n) + ' × ' + r(tseg) + ' = ' + r(tprint) + ' s = ' + r(tprint / 3600) + ' h',
            'effective speed = ' + r(veff) + ' mm/s against a commanded ' + v.v + ' mm/s',
            'Compare this with the slicer figure and with a stopwatch; all three will differ.'] };
      },
      cases: [{ in: { a: 1500, len: 420, over: 25, seg: 4, v: 60 }, expect: { 'Effective average speed': 37.5, 'Peak speed reached on a segment': 60, 'Printing time': 3.111111111111111, 'Segments': 105000, 'Time per segment': 0.10666666666666666, 'Total machine time': 3.5277777777777777 }, tol: 0.000105 },
        { in: { a: 1500, len: 420, over: 25, seg: 1.2, v: 60 }, expect: { 'Effective average speed': 21.213203435596427, 'Peak speed reached on a segment': 42.42640687119285, 'Printing time': 5.499719409228703, 'Segments': 350000, 'Time per segment': 0.0565685424949238, 'Total machine time': 5.91638607589537 }, tol: 0.00035 },
        { in: { a: 3000, len: 120, over: 10, seg: 20, v: 150 }, expect: { 'Effective average speed': 109.0909090909091, 'Peak speed reached on a segment': 150, 'Printing time': 0.3055555555555556, 'Segments': 6000, 'Time per segment': 0.18333333333333335, 'Total machine time': 0.4722222222222222 }, tol: 6e-06 }] },
    { id: 'a3p-infill-mass', title: 'Mass of a printed part from shell and infill', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('L', 'Outer length', 'mm', 1, 2000, 100, { gt: true }),
        I('W', 'Outer width', 'mm', 1, 2000, 60, { gt: true }),
        I('H', 'Outer height', 'mm', 1, 2000, 40, { gt: true }),
        I('t', 'Wall thickness', 'mm', 0.1, 50, 1.2, { gt: true }),
        I('ts', 'Solid thickness top and bottom, each', 'mm', 0.1, 50, 0.8, { gt: true }),
        I('f', 'Infill density', '%', 0, 100, 20),
        I('rho', 'Polymer density', 'g/cm³', 0.5, 3, 1.24, { gt: true })],
      assumptions: ['The part is treated as a rectangular box with uniform walls and uniform solid skins. Slicers vary perimeter overlap, add solid regions over sparse infill and round the layer count, so the result is typically within five to ten per cent rather than exact.',
        'Infill density is taken as the fraction of the remaining internal volume that is filled, which is how slicers define it; the pattern changes the mechanical result but not this arithmetic.',
        'Density must be the solid polymer density. Using a figure that already allows for porosity double-counts the infill.',
        'Support, brim, purge and failed attempts are not included.'],
      check: function (v) {
        if (2 * v.t >= v.L || 2 * v.t >= v.W) return 'Wall thickness leaves no internal volume in length or width';
        if (2 * v.ts >= v.H) return 'Solid skins leave no internal volume in height';
        return null;
      },
      compute: function (v) {
        var outer = v.L * v.W * v.H / 1000;
        var inner = (v.L - 2 * v.t) * (v.W - 2 * v.t) * (v.H - 2 * v.ts) / 1000;
        var shell = outer - inner;
        var core = inner * v.f / 100;
        var mass = v.rho * (shell + core);
        return { out: [['Outer volume', outer, 'cm³'],
          ['Shell volume', shell, 'cm³'],
          ['Internal volume', inner, 'cm³'],
          ['Infill volume', core, 'cm³'],
          ['Material volume', shell + core, 'cm³'],
          ['Part mass', mass, 'g'],
          ['Mass if solid', v.rho * outer, 'g']],
          work: ['outer = ' + v.L + ' × ' + v.W + ' × ' + v.H + ' = ' + r(outer) + ' cm³',
            'inner = (' + v.L + ' − 2×' + v.t + ') × (' + v.W + ' − 2×' + v.t + ') × (' + v.H + ' − 2×' + v.ts + ') = ' + r(inner) + ' cm³',
            'shell = ' + r(outer) + ' − ' + r(inner) + ' = ' + r(shell) + ' cm³',
            'infill = ' + r(inner) + ' × ' + (v.f / 100) + ' = ' + r(core) + ' cm³',
            'mass = ' + v.rho + ' × (' + r(shell) + ' + ' + r(core) + ') = ' + r(mass) + ' g',
            'Perimeters carry bending load and infill mostly carries the top surface; compare masses before raising infill.'] };
      },
      cases: [{ in: { H: 40, L: 100, W: 60, f: 20, rho: 1.24, t: 1.2, ts: 0.8 }, expect: { 'Infill volume': 43.1751168, 'Internal volume': 215.875584, 'Mass if solid': 297.6, 'Material volume': 67.2995328, 'Outer volume': 240, 'Part mass': 83.451420672, 'Shell volume': 24.124415999999997 }, tol: 2.976e-07 },
        { in: { H: 40, L: 100, W: 60, f: 60, rho: 1.24, t: 1.2, ts: 0.8 }, expect: { 'Infill volume': 129.5253504, 'Internal volume': 215.875584, 'Mass if solid': 297.6, 'Material volume': 153.6497664, 'Outer volume': 240, 'Part mass': 190.525710336, 'Shell volume': 24.124415999999997 }, tol: 2.976e-07 },
        { in: { H: 40, L: 40, W: 40, f: 100, rho: 1.04, t: 2, ts: 1.2 }, expect: { 'Infill volume': 48.7296, 'Internal volume': 48.7296, 'Mass if solid': 66.56, 'Material volume': 64, 'Outer volume': 64, 'Part mass': 66.56, 'Shell volume': 15.270400000000002 }, tol: 6.656e-08 }] },
    { id: 'a3p-layer-count', title: 'Layers and the staircase error on a slope', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('H', 'Part height', 'mm', 0.1, 2000, 40, { gt: true }),
        I('lh', 'Layer height', 'mm', 0.04, 1.2, 0.2, { gt: true }),
        I('fl', 'First layer height', 'mm', 0.04, 1.2, 0.3, { gt: true }),
        I('theta', 'Surface angle from the build plate', '°', 0, 90, 20)],
      assumptions: ['The cusp height h·cos θ is the geometric step of an ideal stack of rectangular layers. The rounding of the deposited road softens the real step a little, and no post-processing is assumed.',
        'The surface is assumed locally planar. On a tight convex radius the step is larger than this relation gives.',
        'At θ = 0 the surface is horizontal and the whole layer height appears as a step; at θ = 90 the surface is vertical and the cusp vanishes. Both limits are visible in the formula and both are real.',
        'Layer count is rounded up, because a part cannot be printed in a fraction of a layer.'],
      compute: function (v) {
        var rest = Math.max(0, v.H - v.fl);
        var n = 1 + Math.ceil(rest / v.lh - 1e-9);
        var actual = v.fl + (n - 1) * v.lh;
        var cusp = v.lh * Math.cos(v.theta * Math.PI / 180);
        var adaptive = v.theta > 0 && v.theta < 90 ? v.lh / Math.cos(v.theta * Math.PI / 180) : v.lh;
        return { out: [['Layer count', n, 'layers'],
          ['Height actually built', actual, 'mm'],
          ['Height error from rounding', actual - v.H, 'mm'],
          ['Cusp height on the slope', cusp, 'mm'],
          ['Layer height giving the same cusp as a vertical wall would', adaptive, 'mm']],
          work: ['layers above the first = ceil((' + v.H + ' − ' + v.fl + ') / ' + v.lh + ') = ' + (n - 1),
            'total = 1 + ' + (n - 1) + ' = ' + n + ' layers, building ' + r(actual) + ' mm',
            'cusp = ' + v.lh + ' × cos ' + v.theta + '° = ' + r(cusp) + ' mm',
            'A shallow surface steps furthest sideways per layer, which is why a dome is rough at the top and smooth at the sides.'] };
      },
      cases: [{ in: { H: 40, fl: 0.3, lh: 0.2, theta: 20 }, expect: { 'Cusp height on the slope': 0.1879385241571817, 'Height actually built': 40.1, 'Height error from rounding': 0.10000000000000142, 'Layer count': 200, 'Layer height giving the same cusp as a vertical wall would': 0.21283555449518243 }, tol: 2e-07 },
        { in: { H: 40, fl: 0.3, lh: 0.2, theta: 70 }, expect: { 'Cusp height on the slope': 0.06840402866513377, 'Height actually built': 40.1, 'Height error from rounding': 0.10000000000000142, 'Layer count': 200, 'Layer height giving the same cusp as a vertical wall would': 0.5847608800326173 }, tol: 2e-07 },
        { in: { H: 12.5, fl: 0.2, lh: 0.12, theta: 45 }, expect: { 'Cusp height on the slope': 0.08485281374238571, 'Height actually built': 12.559999999999999, 'Height error from rounding': 0.05999999999999872, 'Layer count': 104, 'Layer height giving the same cusp as a vertical wall would': 0.1697056274847714 }, tol: 1.04e-07 }] },
    { id: 'a3p-shrinkage', title: 'Dimensional correction from a measured part', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('nom', 'Nominal dimension in the model', 'mm', 0.1, 2000, 20, { gt: true }),
        I('meas', 'Measured dimension on the part', 'mm', 0.1, 2000, 19.88, { gt: true }),
        I('n', 'Number of parts measured', 'parts', 1, 1000, 10, { integer: true }),
        I('sd', 'Standard deviation of the measurements', 'mm', 0, 50, 0.045)],
      assumptions: ['A single measured deviation cannot distinguish a systematic error from scatter. The correction below is only defensible when the standard deviation is small compared with the deviation itself, which is why both are reported.',
        'The correction is applied as a scale factor on the dimension, which is right for shrinkage and wrong for a fixed offset such as first-layer squish or nozzle-width error on a hole. Measuring two different sizes of the same feature separates the two.',
        'External and internal features often need opposite corrections, because the extrusion width falls outside an external edge and inside an internal one.',
        'The standard error of the mean is sd/√n, and a correction smaller than two standard errors is not supported by the measurements.'],
      compute: function (v) {
        var dev = v.meas - v.nom;
        var pct = dev / v.nom * 100;
        var scale = v.nom / v.meas;
        var corrected = v.nom * scale;
        var sem = v.sd / Math.sqrt(v.n);
        var supported = Math.abs(dev) > 2 * sem;
        return { out: [['Deviation', dev, 'mm'],
          ['Deviation as a fraction of nominal', pct, '%'],
          ['Scale factor to apply', scale, '—'],
          ['Corrected model dimension', corrected, 'mm'],
          ['Standard error of the mean', sem, 'mm'],
          ['Deviation in standard errors', sem > 0 ? Math.abs(dev) / sem : 0, '—']],
          work: ['deviation = ' + v.meas + ' − ' + v.nom + ' = ' + r(dev) + ' mm, which is ' + r(pct) + ' per cent',
            'scale = ' + v.nom + ' / ' + v.meas + ' = ' + r(scale, 6),
            'corrected model dimension = ' + v.nom + ' × ' + r(scale, 6) + ' = ' + r(corrected) + ' mm',
            'standard error = ' + v.sd + ' / √' + v.n + ' = ' + r(sem) + ' mm',
            supported ? 'the deviation exceeds two standard errors, so a correction is supported by the measurements'
              : 'the deviation does not exceed two standard errors: measure more parts before correcting',
            'Verify the correction by printing and measuring again; a correction that is not confirmed is a guess with arithmetic attached.'] };
      },
      cases: [{ in: { meas: 19.88, n: 10, nom: 20, sd: 0.045 }, expect: { 'Corrected model dimension': 20.12072434607646, 'Deviation': -0.120000000000001, 'Deviation in standard errors': 8.432740427115748, 'Scale factor to apply': 1.006036217303823, 'Standard error of the mean': 0.014230249470757706 }, tol: 2.01207e-08 },
        { in: { meas: 50.31, n: 30, nom: 50, sd: 0.08 }, expect: { 'Corrected model dimension': 49.691910157026435, 'Deviation': 0.3100000000000023, 'Deviation in standard errors': 21.22424910332534, 'Scale factor to apply': 0.9938382031405287, 'Standard error of the mean': 0.01460593486680443 }, tol: 4.96919e-08 },
        { in: { meas: 19.98, n: 10, nom: 20, sd: 0.045 }, expect: { 'Corrected model dimension': 20.02002002002002, 'Deviation': -0.019999999999999574, 'Deviation in standard errors': 1.4054567378525833, 'Scale factor to apply': 1.001001001001001, 'Standard error of the mean': 0.014230249470757706 }, tol: 2.002e-08 }] },
    { id: 'a3p-beam-stress', title: 'Printed beam: bending stress, deflection and buckling', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('F', 'Load', 'N', 0, 100000, 20, { gt: true }),
        I('L', 'Span or cantilever length', 'mm', 1, 5000, 60, { gt: true }),
        I('b', 'Section width', 'mm', 0.5, 500, 20, { gt: true }),
        I('d', 'Section depth', 'mm', 0.5, 500, 8, { gt: true }),
        I('E', 'Elastic modulus in the load direction', 'MPa', 50, 20000, 2000, { gt: true }),
        I('sa', 'Allowable stress in the load direction', 'MPa', 1, 500, 20, { gt: true }),
        I('mode', 'Support', '', 0, 1, 0, { choices: [[0, 'Cantilever, load at the free end'], [1, 'Simply supported, load at mid-span']] })],
      assumptions: ['Simple beam theory assumes small deflections, a prismatic section, an isotropic modulus and a perfectly rigid root or support. A printed part violates the isotropy, and the root is only as stiff as its fixing, which is often where the movement actually comes from.',
        'The modulus and the allowable must both be for the direction the load acts in. Using an in-plane figure for a load across the layers overstates the strength exactly where printed parts are weakest.',
        'Stress concentrations at fillets, holes and layer transitions are not included and are where printed beams usually fail.',
        'The buckling figure is the Euler load for the same section loaded as a pin-ended column of this length: it is reported because a slender printed member in compression fails far below its compressive strength, and it is an upper bound because real printed struts are not straight.'],
      compute: function (v) {
        var Imin = v.b * Math.pow(v.d, 3) / 12;
        var Iweak = Math.min(Imin, v.d * Math.pow(v.b, 3) / 12);
        var Z = Imin / (v.d / 2);
        var M = v.mode === 1 ? v.F * v.L / 4 : v.F * v.L;
        var sig = M / Z;
        var defl = v.mode === 1 ? v.F * Math.pow(v.L, 3) / (48 * v.E * Imin)
          : v.F * Math.pow(v.L, 3) / (3 * v.E * Imin);
        var sf = v.sa / sig;
        var pcr = Math.PI * Math.PI * v.E * Iweak / (v.L * v.L);
        return { out: [['Second moment of area about the bending axis', Imin, 'mm⁴'],
          ['Section modulus', Z, 'mm³'],
          ['Bending moment', M, 'N·mm'],
          ['Maximum bending stress', sig, 'MPa'],
          ['Deflection', defl, 'mm'],
          ['Safety factor against the allowable', sf, '—'],
          ['Euler load for the same section as a pin-ended column', pcr, 'N']],
          work: ['I = ' + v.b + ' × ' + v.d + '³ / 12 = ' + r(Imin) + ' mm⁴, Z = I / (d/2) = ' + r(Z) + ' mm³',
            'M = ' + (v.mode === 1 ? 'F·L/4' : 'F·L') + ' = ' + r(M) + ' N·mm',
            'σ = ' + r(M) + ' / ' + r(Z) + ' = ' + r(sig) + ' MPa',
            'δ = ' + (v.mode === 1 ? 'F·L³/(48·E·I)' : 'F·L³/(3·E·I)') + ' = ' + r(defl) + ' mm',
            'safety factor = ' + v.sa + ' / ' + r(sig) + ' = ' + r(sf),
            'Euler P_cr = π²EI_weak/L² = ' + r(pcr) + ' N on the weak axis',
            'Depth enters the stiffness as a cube: deepening the section beats adding material anywhere else.'] };
      },
      cases: [{ in: { E: 2000, F: 20, L: 60, b: 20, d: 8, mode: 0, sa: 20 }, expect: { 'Bending moment': 1200, 'Deflection': 0.84375, 'Euler load for the same section as a pin-ended column': 4678.9235679238445, 'Maximum bending stress': 5.625, 'Safety factor against the allowable': 3.5555555555555554, 'Second moment of area about the bending axis': 853.3333333333334, 'Section modulus': 213.33333333333334 }, tol: 4.67892e-06 },
        { in: { E: 2000, F: 20, L: 60, b: 20, d: 12, mode: 0, sa: 20 }, expect: { 'Bending moment': 1200, 'Deflection': 0.25, 'Euler load for the same section as a pin-ended column': 15791.367041742973, 'Maximum bending stress': 2.5, 'Safety factor against the allowable': 8, 'Second moment of area about the bending axis': 2880, 'Section modulus': 480 }, tol: 1.57914e-05 },
        { in: { E: 2400, F: 150, L: 200, b: 25, d: 10, mode: 1, sa: 28 }, expect: { 'Bending moment': 7500, 'Deflection': 4.999999999999999, 'Euler load for the same section as a pin-ended column': 1233.7005501361698, 'Maximum bending stress': 18, 'Safety factor against the allowable': 1.5555555555555556, 'Second moment of area about the bending axis': 2083.3333333333335, 'Section modulus': 416.6666666666667 }, tol: 7.5e-06 }] },
    { id: 'a3p-thermal-stress', title: 'Thermal expansion and the stress of restraining it', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('E', 'Elastic modulus', 'MPa', 50, 20000, 2000, { gt: true }),
        I('alpha', 'Coefficient of linear thermal expansion', '10⁻⁶/K', 1, 300, 70, { gt: true }),
        I('dT', 'Temperature change', 'K', -200, 200, 40),
        I('L', 'Free length', 'mm', 1, 20000, 3000, { gt: true }),
        I('A', 'Cross-section resisting the restraint', 'mm²', 0.5, 100000, 80, { gt: true }),
        I('rest', 'Degree of restraint', '%', 0, 100, 100)],
      assumptions: ['Full restraint is the worst case; real joints are partially compliant, so the degree of restraint scales the result linearly and a value of 100 per cent is a bound rather than a prediction.',
        'The modulus is treated as constant. For a polymer near its glass transition it is not, and the real stress near the top of the service range is lower than this gives.',
        'Stress relaxation is ignored. Over days a polymer under sustained strain sheds much of the stress and keeps a permanent set instead, which is why a joint that survives one hot day can still be loose by autumn.',
        'The free expansion figure is what a slot has to accommodate, and it is the number to design to rather than the stress.'],
      compute: function (v) {
        var a = v.alpha * 1e-6;
        var strain = a * v.dT;
        var free = strain * v.L;
        var sig = v.E * strain * v.rest / 100;
        var force = sig * v.A;
        return { out: [['Free thermal strain', strain * 1000, 'millistrain'],
          ['Free expansion over the length', free, 'mm'],
          ['Stress at the stated restraint', sig, 'MPa'],
          ['Force on the stated section', force, 'N'],
          ['Stress at full restraint', v.E * strain, 'MPa']],
          work: ['strain = ' + v.alpha + '×10⁻⁶ × ' + v.dT + ' = ' + r(strain * 1000) + ' millistrain',
            'free movement = ' + r(strain * 1000) + '×10⁻³ × ' + v.L + ' = ' + r(free) + ' mm',
            'σ = ' + v.E + ' × ' + r(strain) + ' × ' + (v.rest / 100) + ' = ' + r(sig) + ' MPa',
            'F = ' + r(sig) + ' × ' + v.A + ' = ' + r(force) + ' N',
            'Design the slot to the free movement; designing the bracket to the stress is losing the argument with physics.'] };
      },
      cases: [{ in: { A: 80, E: 2000, L: 3000, alpha: 70, dT: 40, rest: 100 }, expect: { 'Force on the stated section': 447.9999999999999, 'Free expansion over the length': 8.399999999999999, 'Free thermal strain': 2.7999999999999994, 'Stress at full restraint': 5.599999999999999, 'Stress at the stated restraint': 5.599999999999999 }, tol: 4.48e-07 },
        { in: { A: 80, E: 2000, L: 3000, alpha: 70, dT: 40, rest: 35 }, expect: { 'Force on the stated section': 156.79999999999995, 'Free expansion over the length': 8.399999999999999, 'Free thermal strain': 2.7999999999999994, 'Stress at full restraint': 5.599999999999999, 'Stress at the stated restraint': 1.9599999999999995 }, tol: 1.568e-07 },
        { in: { A: 120, E: 2400, L: 6000, alpha: 23, dT: -30, rest: 100 }, expect: { 'Force on the stated section': -198.72, 'Free expansion over the length': -4.14, 'Free thermal strain': -0.69, 'Stress at full restraint': -1.656, 'Stress at the stated restraint': -1.656 }, tol: 1.9872e-07 }] },
    { id: 'a3p-pressure-pipe', title: 'Hoop stress and margin in a printed pressure part', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('p', 'Internal gauge pressure', 'bar', 0, 100, 4, { gt: true }),
        I('d', 'Internal diameter', 'mm', 1, 1000, 20, { gt: true }),
        I('t', 'Wall thickness', 'mm', 0.2, 100, 2.5, { gt: true }),
        I('sa', 'Long-term allowable stress across the layers', 'MPa', 0.5, 200, 4, { gt: true })],
      assumptions: ['The thin-wall relation σ = p·d/(2t) is valid for roughly t < d/10; the ratio is reported so the assumption can be checked rather than assumed.',
        'In a pipe printed upright the hoop direction is the layer direction, so the largest stress acts across the welds. That coincidence is why printed pressure parts fail along a layer line, and it is why the allowable asked for here is the interlayer one.',
        'Polymers creep: the allowable for sustained pressure is a long-term value, typically a small fraction of the short-term tensile strength, and it has to be measured or taken from a long-term datasheet rather than from a tensile test.',
        'Stress concentrations at barbs, threads and transitions are not included and are where these parts actually burst. The calculated margin is an upper bound, and a burst test on at least five parts is the only evidence that matters.'],
      compute: function (v) {
        var pm = v.p / 10;
        var hoop = pm * v.d / (2 * v.t);
        var lon = hoop / 2;
        var sf = v.sa / hoop;
        var pall = v.sa * 2 * v.t / v.d * 10;
        var ratio = v.t / v.d;
        return { out: [['Pressure', pm, 'MPa'],
          ['Hoop stress', hoop, 'MPa'],
          ['Longitudinal stress', lon, 'MPa'],
          ['Safety factor against the allowable', sf, '—'],
          ['Pressure that reaches the allowable', pall, 'bar'],
          ['Wall to diameter ratio', ratio, '—']],
          work: ['p = ' + v.p + ' bar = ' + r(pm) + ' MPa',
            'σ_hoop = ' + r(pm) + ' × ' + v.d + ' / (2 × ' + v.t + ') = ' + r(hoop) + ' MPa',
            'σ_long = σ_hoop / 2 = ' + r(lon) + ' MPa',
            'safety factor = ' + v.sa + ' / ' + r(hoop) + ' = ' + r(sf),
            'allowable pressure = ' + r(pall) + ' bar',
            't/d = ' + r(ratio) + (ratio > 0.1 ? ' — above 0.1, so the thin-wall assumption is marginal' : ' — thin-wall assumption holds'),
            'Test with water behind a shield, never with air: a gas stores far more energy at the same pressure.'] };
      },
      cases: [{ in: { d: 20, p: 4, sa: 4, t: 2.5 }, expect: { 'Hoop stress': 1.6, 'Longitudinal stress': 0.8, 'Pressure': 0.4, 'Pressure that reaches the allowable': 10, 'Safety factor against the allowable': 2.5, 'Wall to diameter ratio': 0.125 }, tol: 1e-08 },
        { in: { d: 32, p: 6, sa: 4, t: 3 }, expect: { 'Hoop stress': 3.1999999999999997, 'Longitudinal stress': 1.5999999999999999, 'Pressure': 0.6, 'Pressure that reaches the allowable': 7.5, 'Safety factor against the allowable': 1.25, 'Wall to diameter ratio': 0.09375 }, tol: 7.5e-09 },
        { in: { d: 50, p: 1.5, sa: 3, t: 2 }, expect: { 'Hoop stress': 1.875, 'Longitudinal stress': 0.9375, 'Pressure': 0.15, 'Pressure that reaches the allowable': 2.4, 'Safety factor against the allowable': 1.6, 'Wall to diameter ratio': 0.04 }, tol: 2.4e-09 }] },
    { id: 'a3p-thread-pullout', title: 'Pull-out load of a thread or insert in printed plastic', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('D', 'Thread or insert outside diameter', 'mm', 1, 50, 5, { gt: true }),
        I('Le', 'Engagement length in the plastic', 'mm', 0.5, 100, 6, { gt: true }),
        I('tau', 'Shear strength of the plastic in this direction', 'MPa', 1, 200, 18, { gt: true }),
        I('k', 'Fraction of the cylindrical area carrying shear', '—', 0.1, 1, 0.5, { gt: true }),
        I('sf', 'Required safety factor', '—', 1, 20, 3, { gt: true })],
      assumptions: ['The shear area is taken as k·π·D·Le, the cylindrical surface the thread or insert knurl engages, reduced by the fraction k that actually carries load. For a cut thread in printed plastic k near 0.5 is a common working figure; for a knurled heat-set insert the engaged area is larger and better distributed.',
        'A cut thread loaded across the layers fails by stripping a layer boundary, so the shear strength asked for is the interlayer one, not the bulk value.',
        'The figure is a static pull-out load. Repeated assembly degrades a cut thread every time it is undone, and a thread that was adequate when new may not be at the fifth service.',
        'This is a sizing calculation, not evidence. For anything in a load path, pull one to failure and compare.'],
      compute: function (v) {
        var area = v.k * Math.PI * v.D * v.Le;
        var load = area * v.tau;
        var allow = load / v.sf;
        var per100 = 100 * v.sf / (v.k * Math.PI * v.D * v.tau);
        return { out: [['Engaged shear area', area, 'mm²'],
          ['Pull-out load at failure', load, 'N'],
          ['Allowable load at the stated safety factor', allow, 'N'],
          ['Allowable load', allow / 9.80665, 'kgf'],
          ['Engagement needed per 100 N of allowable load', per100, 'mm']],
          work: ['A = ' + v.k + ' × π × ' + v.D + ' × ' + v.Le + ' = ' + r(area) + ' mm²',
            'F = ' + r(area) + ' × ' + v.tau + ' = ' + r(load) + ' N',
            'allowable = ' + r(load) + ' / ' + v.sf + ' = ' + r(allow) + ' N, about ' + r(allow / 9.80665) + ' kgf',
            'engagement for 100 N allowable = ' + r(per100) + ' mm',
            'A heat-set insert reaches the same load in less depth than a cut thread, and survives being undone.'] };
      },
      cases: [{ in: { D: 5, Le: 6, k: 0.5, sf: 3, tau: 18 }, expect: { 'Allowable load at the stated safety factor': 282.7433388230814, 'Engaged shear area': 47.12388980384689, 'Engagement needed per 100 N of allowable load': 2.1220659078919377, 'Pull-out load at failure': 848.2300164692441 }, tol: 8.4823e-07 },
        { in: { D: 4, Le: 8.1, k: 0.75, sf: 3, tau: 22 }, expect: { 'Allowable load at the stated safety factor': 559.8318108697011, 'Engaged shear area': 76.34070148223196, 'Engagement needed per 100 N of allowable load': 1.4468631190172303, 'Pull-out load at failure': 1679.4954326091033 }, tol: 1.6795e-06 },
        { in: { D: 8, Le: 10, k: 0.5, sf: 2, tau: 18 }, expect: { 'Allowable load at the stated safety factor': 1130.9733552923256, 'Engaged shear area': 125.66370614359172, 'Engagement needed per 100 N of allowable load': 0.8841941282883075, 'Pull-out load at failure': 2261.946710584651 }, tol: 2.26195e-06 }] },
    { id: 'a3p-emitter-flow', title: 'Emitter discharge law and flow variation', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('q1', 'Measured discharge at the reference head', 'L/h', 0.01, 1000, 4, { gt: true }),
        I('h1', 'Reference head', 'm', 0.1, 200, 10, { gt: true }),
        I('x', 'Discharge exponent', '—', 0, 1.2, 0.5),
        I('h2', 'Head at the point of interest', 'm', 0.1, 200, 15, { gt: true }),
        I('hmin', 'Lowest head on the lateral', 'm', 0.1, 200, 8, { gt: true }),
        I('hmax', 'Highest head on the lateral', 'm', 0.1, 200, 12, { gt: true })],
      assumptions: ['The power law q = k·h^x is empirical and describes a device only over the pressure range it was characterised in. Extrapolating beyond that range, or across the point where a pressure compensator begins to work, gives wrong answers.',
        'The exponent is the classification: about 0.5 for a pure orifice, around 0.7 for a turbulent long path, near 1.0 for laminar flow and near 0 for a working compensator. Measuring it takes five pressures and a measuring cylinder.',
        'Temperature changes the viscosity and therefore k for laminar-path devices. A line characterised in spring does not behave identically in August.',
        'Partial clogging changes both constants and is not represented here at all.'],
      check: function (v) { return v.hmax < v.hmin ? 'Highest head must not be below the lowest head' : null; },
      compute: function (v) {
        var k = v.q1 / Math.pow(v.h1, v.x);
        var q2 = k * Math.pow(v.h2, v.x);
        var qmin = k * Math.pow(v.hmin, v.x);
        var qmax = k * Math.pow(v.hmax, v.x);
        var qvar = qmax > 0 ? (qmax - qmin) / qmax * 100 : 0;
        var pvar = (v.hmax - v.hmin) / v.hmax * 100;
        return { out: [['Discharge coefficient k', k, 'L/h per m^x'],
          ['Discharge at the head of interest', q2, 'L/h'],
          ['Discharge at the lowest head', qmin, 'L/h'],
          ['Discharge at the highest head', qmax, 'L/h'],
          ['Flow variation along the lateral', qvar, '%'],
          ['Pressure variation along the lateral', pvar, '%']],
          work: ['k = ' + v.q1 + ' / ' + v.h1 + '^' + v.x + ' = ' + r(k, 6),
            'q(' + v.h2 + ' m) = ' + r(k, 6) + ' × ' + v.h2 + '^' + v.x + ' = ' + r(q2) + ' L/h',
            'along the lateral: ' + r(qmin) + ' to ' + r(qmax) + ' L/h',
            'flow variation = ' + r(qvar) + ' per cent for a pressure variation of ' + r(pvar) + ' per cent',
            'A lower exponent flattens the response: that ratio, not the nominal rating, is what decides uniformity.'] };
      },
      cases: [{ in: { h1: 10, h2: 15, hmax: 12, hmin: 8, q1: 4, x: 0.5 }, expect: { 'Discharge at the head of interest': 4.898979485566357, 'Discharge at the highest head': 4.381780460041329, 'Discharge at the lowest head': 3.577708763999664, 'Discharge coefficient k': 1.2649110640673518, 'Flow variation along the lateral': 18.35034190722738, 'Pressure variation along the lateral': 33.33333333333333 }, tol: 3.33333e-08 },
        { in: { h1: 10, h2: 15, hmax: 12, hmin: 8, q1: 4, x: 0.9 }, expect: { 'Discharge at the head of interest': 5.7615870047533075, 'Discharge at the highest head': 4.713278613897181, 'Discharge at the lowest head': 3.272208584203433, 'Discharge coefficient k': 0.5035701647176668, 'Flow variation along the lateral': 30.574683733839297, 'Pressure variation along the lateral': 33.33333333333333 }, tol: 3.33333e-08 },
        { in: { h1: 10, h2: 20, hmax: 25, hmin: 10, q1: 2.2, x: 0.05 }, expect: { 'Discharge at the head of interest': 2.277582832451031, 'Discharge at the highest head': 2.3031365169491043, 'Discharge at the lowest head': 2.2, 'Discharge coefficient k': 1.9607520638942404, 'Flow variation along the lateral': 4.478089604767586, 'Pressure variation along the lateral': 60 }, tol: 6e-08 }] },
    { id: 'a3p-pipe-loss', title: 'Head loss in a pipe or printed manifold', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('Q', 'Flow rate', 'L/h', 0.1, 1000000, 200, { gt: true }),
        I('D', 'Internal diameter', 'mm', 0.5, 1000, 4, { gt: true }),
        I('L', 'Pipe length', 'm', 0.01, 10000, 0.5, { gt: true }),
        I('nu', 'Kinematic viscosity', '10⁻⁶ m²/s', 0.1, 100, 1.004, { gt: true }),
        I('eps', 'Absolute roughness', 'mm', 0, 10, 0.02),
        I('K', 'Sum of minor loss coefficients', '—', 0, 200, 4)],
      assumptions: ['Darcy–Weisbach with the régime-appropriate friction factor: 64/Re for Re below 2300, and the Swamee–Jain explicit approximation to the Colebrook–White equation above it.',
        'Between Re 2300 and about 4000 the flow is in transition and no friction law is reliable; the régime is reported so the result can be treated with the suspicion it deserves.',
        'Laminar 64/Re assumes fully developed flow in a smooth circular pipe. A printed passage is neither circular nor smooth, and at these diameters the entrance length can be a large fraction of the passage, so the laminar figure is a lower bound.',
        'Minor losses are entered as a summed coefficient and added as K·v²/2g. In a compact printed manifold these dominate, because the fittings are many and the straight runs are short.'],
      compute: function (v) {
        var g = 9.80665;
        var Dm = v.D / 1000;
        var area = Math.PI * Dm * Dm / 4;
        var Qs = v.Q / 3600 / 1000;
        var vel = Qs / area;
        var nu = v.nu * 1e-6;
        var Re = vel * Dm / nu;
        var lam = Re < 2300;
        var f;
        if (Re <= 0) f = 0;
        else if (lam) f = 64 / Re;
        else {
          var term = v.eps / 1000 / (3.7 * Dm) + 5.74 / Math.pow(Re, 0.9);
          f = 0.25 / Math.pow(Math.log(term) / Math.LN10, 2);
        }
        var hf = f * (v.L / Dm) * vel * vel / (2 * g);
        var hm = v.K * vel * vel / (2 * g);
        var tot = hf + hm;
        return { out: [['Mean velocity', vel, 'm/s'],
          ['Reynolds number', Re, '—'],
          ['Friction factor', f, '—'],
          ['Friction head loss', hf, 'm'],
          ['Minor loss', hm, 'm'],
          ['Total head loss', tot, 'm'],
          ['Total pressure loss', tot * 1000 * g / 1000, 'kPa']],
          work: ['A = π × ' + r(Dm, 6) + '² / 4 = ' + r(area, 6) + ' m², v = ' + r(Qs, 6) + ' / ' + r(area, 6) + ' = ' + r(vel) + ' m/s',
            'Re = ' + r(vel) + ' × ' + r(Dm, 6) + ' / ' + v.nu + '×10⁻⁶ = ' + r(Re) + ' — ' + (lam ? 'laminar' : (Re < 4000 ? 'transitional, treat with caution' : 'turbulent')),
            'f = ' + (lam ? '64 / ' + r(Re) : 'Swamee–Jain') + ' = ' + r(f, 5),
            'h_f = ' + r(f, 5) + ' × (' + v.L + ' / ' + r(Dm, 6) + ') × ' + r(vel) + '²/(2×9.80665) = ' + r(hf) + ' m',
            'minor = ' + v.K + ' × v²/2g = ' + r(hm) + ' m, total ' + r(tot) + ' m = ' + r(tot * g) + ' kPa',
            'Compute the Reynolds number before the friction factor: the law itself depends on the régime.'] };
      },
      cases: [{ in: { D: 4, K: 4, L: 0.5, Q: 200, eps: 0.02, nu: 1.004 }, expect: { 'Friction factor': 0.03548960814969378, 'Friction head loss': 4.420748494785728, 'Mean velocity': 4.420970641441537, 'Minor loss': 3.986066885733251, 'Reynolds number': 17613.42885036469, 'Total head loss': 8.406815380518978, 'Total pressure loss': 82.44269605136643 }, tol: 1.76134e-05 },
        { in: { D: 4, K: 0, L: 0.5, Q: 2, eps: 0.02, nu: 1.004 }, expect: { 'Friction factor': 0.3633591195883184, 'Friction head loss': 0.004526167981938075, 'Mean velocity': 0.044209706414415365, 'Minor loss': 0, 'Reynolds number': 176.13428850364687, 'Total head loss': 0.004526167981938075, 'Total pressure loss': 0.04438654524007302 }, tol: 1.76134e-07 },
        { in: { D: 25, K: 12, L: 60, Q: 12000, eps: 0.05, nu: 1.004 }, expect: { 'Friction factor': 0.024650200690783157, 'Friction head loss': 139.09090185540595, 'Mean velocity': 6.790610905254201, 'Minor loss': 28.212934977728757, 'Reynolds number': 169088.91696350105, 'Total head loss': 167.3038368331347, 'Total pressure loss': 1640.6901714796604 }, tol: 0.000169089 }] },
    { id: 'a3p-nozzle-discharge', title: 'Orifice and nozzle discharge', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('d', 'Orifice diameter', 'mm', 0.1, 200, 1.2, { gt: true }),
        I('p', 'Pressure at the nozzle', 'bar', 0.05, 100, 2, { gt: true }),
        I('cd', 'Discharge coefficient', '—', 0.1, 1, 0.62, { gt: true }),
        I('rho', 'Liquid density', 'kg/m³', 500, 2000, 998, { gt: true })],
      assumptions: ['The relation is the Torricelli form with a discharge coefficient: v = Cd·√(2Δp/ρ). The coefficient lumps the vena contracta and the friction together and has to be measured for the geometry; 0.60 to 0.65 is usual for a sharp-edged orifice and higher for a rounded or nozzle-shaped one.',
        'A printed orifice is not sharp-edged and not perfectly round. Its coefficient must be measured by collecting the discharge for a timed period, not assumed.',
        'The pressure entered is the pressure difference across the orifice. Downstream pressure is taken as atmospheric; for a submerged jet the difference is smaller and the discharge falls with it.',
        'Below about 0.8 mm an extruded passage has a dimension set by the deposited roads rather than by the model, and this calculation is then being applied to a diameter you do not actually have.'],
      compute: function (v) {
        var dm = v.d / 1000;
        var area = Math.PI * dm * dm / 4;
        var dp = v.p * 1e5;
        var vid = Math.sqrt(2 * dp / v.rho);
        var vact = v.cd * vid;
        var q = v.cd * area * vid;
        var head = dp / (v.rho * 9.80665);
        return { out: [['Orifice area', area * 1e6, 'mm²'],
          ['Equivalent head', head, 'm'],
          ['Ideal jet velocity', vid, 'm/s'],
          ['Actual jet velocity', vact, 'm/s'],
          ['Discharge', q * 1000, 'L/s'],
          ['Discharge per hour', q * 3600 * 1000, 'L/h']],
          work: ['A = π × ' + v.d + '²/4 = ' + r(area * 1e6) + ' mm²',
            'Δp = ' + v.p + ' bar = ' + r(dp) + ' Pa, equivalent head ' + r(head) + ' m',
            'v_ideal = √(2 × ' + r(dp) + ' / ' + v.rho + ') = ' + r(vid) + ' m/s',
            'Q = ' + v.cd + ' × ' + r(area, 6) + ' × ' + r(vid) + ' = ' + r(q * 1000) + ' L/s = ' + r(q * 3600 * 1000) + ' L/h',
            'Measure the coefficient with a cylinder and a stopwatch before trusting a printed nozzle rating.'] };
      },
      cases: [{ in: { cd: 0.62, d: 1.2, p: 2, rho: 998 }, expect: { 'Actual jet velocity': 12.412418631054349, 'Discharge': 0.014038114746456509, 'Equivalent head': 20.43519464885628, 'Ideal jet velocity': 20.02003005008766, 'Orifice area': 1.1309733552923253 }, tol: 2.04352e-08 },
        { in: { cd: 0.62, d: 0.8, p: 3, rho: 998 }, expect: { 'Actual jet velocity': 15.202046059949222, 'Discharge': 0.007641381795435221, 'Equivalent head': 30.65279197328442, 'Ideal jet velocity': 24.519429128950357, 'Orifice area': 0.5026548245743669 }, tol: 3.06528e-08 },
        { in: { cd: 0.95, d: 4, p: 1, rho: 998 }, expect: { 'Actual jet velocity': 13.448484057576668, 'Discharge': 0.16899863486880926, 'Equivalent head': 10.21759732442814, 'Ideal jet velocity': 14.15629900797544, 'Orifice area': 12.566370614359172 }, tol: 1.41563e-08 }] },
    { id: 'a3p-energy', title: 'Electricity per part and per kilogram', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('pw', 'Mean power while printing', 'W', 1, 20000, 110, { gt: true }),
        I('th', 'Printing time', 'h', 0.01, 1000, 3.1, { gt: true }),
        I('pi', 'Standby power', 'W', 0, 2000, 8),
        I('ti', 'Standby hours attributed to this job', 'h', 0, 1000, 2),
        I('price', 'Electricity price', 'per kWh', 0, 10, 0.3),
        I('m', 'Part mass', 'g', 0.1, 100000, 88, { gt: true })],
      assumptions: ['Mean power while printing is measured with a plug meter, not read from a nameplate: a heated bed cycles, so the mean over a job is far below the peak.',
        'Standby hours are an attribution choice. A machine left warm between two jobs has that energy charged somewhere, and charging it to neither is the usual error.',
        'Energy per kilogram is the figure that survives a change in part size and is the one to compare between machines or against published process comparisons.',
        'Electricity price is entered without a currency, and all monetary outputs are in whatever unit was entered.'],
      compute: function (v) {
        var ep = v.pw * v.th / 1000;
        var ei = v.pi * v.ti / 1000;
        var tot = ep + ei;
        var cost = tot * v.price;
        var perkg = tot / (v.m / 1000);
        return { out: [['Printing energy', ep, 'kWh'],
          ['Standby energy', ei, 'kWh'],
          ['Total energy', tot, 'kWh'],
          ['Electricity cost', cost, 'currency'],
          ['Energy per kilogram of part', perkg, 'kWh/kg'],
          ['Electricity cost per kilogram', perkg * v.price, 'currency/kg']],
          work: ['printing = ' + v.pw + ' W × ' + v.th + ' h = ' + r(ep) + ' kWh',
            'standby = ' + v.pi + ' W × ' + v.ti + ' h = ' + r(ei) + ' kWh',
            'total = ' + r(tot) + ' kWh, costing ' + r(cost),
            'per kilogram = ' + r(tot) + ' / ' + (v.m / 1000) + ' = ' + r(perkg) + ' kWh/kg',
            'Electricity is usually the smallest term in a printed part; measure it once and stop arguing about it.'] };
      },
      cases: [{ in: { m: 88, pi: 8, price: 0.3, pw: 110, th: 3.1, ti: 2 }, expect: { 'Electricity cost': 0.10710000000000001, 'Electricity cost per kilogram': 1.2170454545454548, 'Energy per kilogram of part': 4.0568181818181825, 'Printing energy': 0.341, 'Standby energy': 0.016, 'Total energy': 0.35700000000000004 }, tol: 4.05682e-09 },
        { in: { m: 1450, pi: 15, price: 0.28, pw: 310, th: 14, ti: 6 }, expect: { 'Electricity cost': 1.2404, 'Electricity cost per kilogram': 0.8554482758620691, 'Energy per kilogram of part': 3.0551724137931036, 'Printing energy': 4.34, 'Standby energy': 0.09, 'Total energy': 4.43 }, tol: 4.43e-09 },
        { in: { m: 6, pi: 0, price: 0.3, pw: 90, th: 0.5, ti: 0 }, expect: { 'Electricity cost': 0.0135, 'Electricity cost per kilogram': 2.25, 'Energy per kilogram of part': 7.5, 'Printing energy': 0.045, 'Standby energy': 0, 'Total energy': 0.045 }, tol: 7.5e-09 }] },
    { id: 'a3p-material-cost', title: 'Cost per accepted printed part', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('m', 'Material consumed including purge and support', 'g', 0.1, 100000, 95, { gt: true }),
        I('cm', 'Material price', 'per kg', 0, 2000, 25),
        I('kwh', 'Electrical energy used', 'kWh', 0, 1000, 0.18),
        I('ce', 'Electricity price', 'per kWh', 0, 10, 0.3),
        I('th', 'Machine hours', 'h', 0.01, 2000, 3.1, { gt: true }),
        I('cmach', 'Machine cost', 'per hour', 0, 1000, 0.6),
        I('clab', 'Attributable labour', 'per machine hour', 0, 1000, 0.25),
        I('rej', 'Failure and rejection rate', '%', 0, 95, 12)],
      assumptions: ['The failure divisor 1/(1−r) assumes every failure is detected and the part remade, and that a failed part consumes a full share of material and machine time. That is pessimistic for a failure in the first layer and optimistic for one found at final inspection.',
        'Machine cost per hour is an accounting choice — straight-line depreciation over an assumed life plus maintenance and consumables — and two workshops can legitimately differ by a factor of two. State the assumption with the figure.',
        'Attributable labour is the labour that would not be spent if the job were not run: setup, removal, support removal and inspection. Supervision while the machine runs unattended is not attributable.',
        'All prices are entered without a currency and every monetary output is in whatever unit was entered.'],
      compute: function (v) {
        var mat = v.m / 1000 * v.cm;
        var en = v.kwh * v.ce;
        var mach = v.th * v.cmach;
        var lab = v.th * v.clab;
        var sub = mat + en + mach + lab;
        var per = sub / (1 - v.rej / 100);
        return { out: [['Material cost', mat, 'currency'],
          ['Electricity cost', en, 'currency'],
          ['Machine cost', mach, 'currency'],
          ['Labour cost', lab, 'currency'],
          ['Cost per attempt', sub, 'currency'],
          ['Cost per accepted part', per, 'currency'],
          ['Material share of the cost per attempt', mat / sub * 100, '%']],
          work: ['material = ' + (v.m / 1000) + ' kg × ' + v.cm + ' = ' + r(mat),
            'energy = ' + v.kwh + ' × ' + v.ce + ' = ' + r(en),
            'machine = ' + v.th + ' h × ' + v.cmach + ' = ' + r(mach) + ', labour = ' + v.th + ' h × ' + v.clab + ' = ' + r(lab),
            'per attempt = ' + r(sub) + ', per accepted part = ' + r(sub) + ' / ' + (1 - v.rej / 100) + ' = ' + r(per),
            'material is ' + r(mat / sub * 100) + ' per cent of the cost, which is usually less than people quote',
            'The failure rate multiplies everything: reducing it is worth more than any material saving.'] };
      },
      cases: [{ in: { ce: 0.3, clab: 0.25, cm: 25, cmach: 0.6, kwh: 0.18, m: 95, rej: 12, th: 3.1 }, expect: { 'Cost per accepted part': 5.754545454545455, 'Cost per attempt': 5.064, 'Electricity cost': 0.054, 'Labour cost': 0.775, 'Machine cost': 1.8599999999999999, 'Material cost': 2.375, 'Material share of the cost per attempt': 46.89968404423381 }, tol: 4.68997e-08 },
        { in: { ce: 0.3, clab: 0.25, cm: 25, cmach: 0.6, kwh: 0.18, m: 95, rej: 0, th: 3.1 }, expect: { 'Cost per accepted part': 5.064, 'Cost per attempt': 5.064, 'Electricity cost': 0.054, 'Labour cost': 0.775, 'Machine cost': 1.8599999999999999, 'Material cost': 2.375, 'Material share of the cost per attempt': 46.89968404423381 }, tol: 4.68997e-08 },
        { in: { ce: 0.28, clab: 0.4, cm: 42, cmach: 1.2, kwh: 4.65, m: 1450, rej: 25, th: 14 }, expect: { 'Cost per accepted part': 112.80266666666665, 'Cost per attempt': 84.60199999999999, 'Electricity cost': 1.3020000000000003, 'Labour cost': 5.6000000000000005, 'Machine cost': 16.8, 'Material cost': 60.9, 'Material share of the cost per attempt': 71.98411385073639 }, tol: 1.12803e-07 }] },
    { id: 'a3p-tolerance', title: 'Process capability and tolerance stack', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('nom', 'Nominal dimension', 'mm', 0.1, 2000, 20, { gt: true }),
        I('tol', 'Tolerance, plus and minus', 'mm', 0.001, 100, 0.2, { gt: true }),
        I('mean', 'Mean of the measurements', 'mm', 0.1, 2000, 19.88, { gt: true }),
        I('sd', 'Standard deviation of the measurements', 'mm', 0.0001, 100, 0.045, { gt: true }),
        I('n', 'Parts in the stack', 'parts', 1, 100, 4, { integer: true })],
      assumptions: ['Both capability indices assume a stable process producing an approximately normal distribution, and a sample large enough to estimate the standard deviation — thirty measurements is a common minimum and ten is not enough.',
        'A drifting process violates the stability assumption entirely, and neither index means anything until the drift is removed.',
        'The root-sum-square stack assumes the contributing deviations are independent. Parts from one build share a thermal history and are therefore correlated, in which case the worst-case stack is the only defensible figure.',
        'A gap between the two indices is the process being aimed off centre. That is fixed with a dimensional correction, not with a tighter process.'],
      compute: function (v) {
        var usl = v.nom + v.tol, lsl = v.nom - v.tol;
        var cp = (usl - lsl) / (6 * v.sd);
        var cpu = (usl - v.mean) / (3 * v.sd), cpl = (v.mean - lsl) / (3 * v.sd);
        var cpk = Math.min(cpu, cpl);
        var bias = v.mean - v.nom;
        var wc = v.n * v.tol;
        var rss = v.tol * Math.sqrt(v.n);
        return { out: [['Upper specification limit', usl, 'mm'],
          ['Lower specification limit', lsl, 'mm'],
          ['Potential capability Cp', cp, '—'],
          ['Actual capability Cpk', cpk, '—'],
          ['Bias of the mean', bias, 'mm'],
          ['Worst-case stack of ' + v.n + ' parts', wc, 'mm'],
          ['Root-sum-square stack of ' + v.n + ' parts', rss, 'mm']],
          work: ['limits ' + r(lsl) + ' to ' + r(usl) + ' mm',
            'Cp = ' + r(2 * v.tol) + ' / (6 × ' + v.sd + ') = ' + r(cp),
            'Cpk = min(' + r(cpu) + ', ' + r(cpl) + ') = ' + r(cpk),
            'bias = ' + v.mean + ' − ' + v.nom + ' = ' + r(bias) + ' mm',
            'stack of ' + v.n + ': worst case ±' + r(wc) + ' mm, root-sum-square ±' + r(rss) + ' mm',
            cp - cpk > 0.2 ? 'the gap between Cp and Cpk is the aim, not the spread: correct the dimension by ' + r(-bias) + ' mm'
              : 'Cp and Cpk are close, so the process is centred and only the spread can be improved'] };
      },
      cases: [{ in: { mean: 19.88, n: 4, nom: 20, sd: 0.045, tol: 0.2 }, expect: { 'Actual capability Cpk': 0.5925925925925799, 'Bias of the mean': -0.120000000000001, 'Lower specification limit': 19.8, 'Potential capability Cp': 1.481481481481476, 'Upper specification limit': 20.2 }, tol: 2.02e-08 },
        { in: { mean: 20, n: 4, nom: 20, sd: 0.045, tol: 0.2 }, expect: { 'Actual capability Cpk': 1.481481481481476, 'Bias of the mean': 0, 'Lower specification limit': 19.8, 'Potential capability Cp': 1.481481481481476, 'Upper specification limit': 20.2 }, tol: 2.02e-08 },
        { in: { mean: 6.01, n: 6, nom: 6, sd: 0.012, tol: 0.05 }, expect: { 'Actual capability Cpk': 1.111111111111112, 'Bias of the mean': 0.009999999999999787, 'Lower specification limit': 5.95, 'Potential capability Cp': 1.3888888888888837, 'Upper specification limit': 6.05 }, tol: 6.05e-09 }] },
    { id: 'a3p-dewpoint', title: 'Dew point and the air in a filament dry box', version: '1.0.0', group: 'Agricultural 3D printing (A3P)',
      inputs: [I('t', 'Air temperature', '°C', -40, 120, 25),
        I('rh', 'Relative humidity', '%', 0.1, 100, 50, { gt: true }),
        I('t2', 'Temperature after heating', '°C', -40, 120, 50)],
      assumptions: ['The Magnus coefficients used here are the WMO form over a liquid water surface, 6.112 hPa with 17.62 and 243.12 °C, accurate to a few hundredths of a degree between about −40 °C and +50 °C. A different coefficient pair applies over ice.',
        'The relation describes the air, not the filament. It says what the air can hold and nothing about how fast water leaves a polymer, which is a diffusion problem governed by temperature, time and spool geometry.',
        'Heating air without removing water or exchanging it leaves the dew point unchanged while the relative humidity falls, which is why a heated box can read dry and dry almost nothing. The second temperature is there to make that visible.',
        'Absolute humidity is computed from the ideal gas law with a specific gas constant for water vapour of 461.5 J/(kg·K).'],
      compute: function (v) {
        function es(T) { return 6.112 * Math.exp(17.62 * T / (243.12 + T)); }
        var esa = es(v.t);
        var e = esa * v.rh / 100;
        var lg = Math.log(e / 6.112);
        var td = 243.12 * lg / (17.62 - lg);
        var ah = e * 100 / (461.5 * (v.t + 273.15)) * 1000;
        var rh2 = e / es(v.t2) * 100;
        return { out: [['Saturation vapour pressure', esa, 'hPa'],
          ['Actual vapour pressure', e, 'hPa'],
          ['Dew point', td, '°C'],
          ['Absolute humidity', ah, 'g/m³'],
          ['Relative humidity after heating', rh2, '%'],
          ['Saturation vapour pressure after heating', es(v.t2), 'hPa']],
          work: ['e_s(' + v.t + ' °C) = 6.112 × exp(17.62 × ' + v.t + ' / (243.12 + ' + v.t + ')) = ' + r(esa) + ' hPa',
            'e = ' + r(esa) + ' × ' + (v.rh / 100) + ' = ' + r(e) + ' hPa',
            'dew point = 243.12 × ln(e/6.112) / (17.62 − ln(e/6.112)) = ' + r(td) + ' °C',
            'absolute humidity = ' + r(ah) + ' g/m³',
            'heated to ' + v.t2 + ' °C with the same water: relative humidity ' + r(rh2) + ' per cent, dew point unchanged at ' + r(td) + ' °C',
            'Log dew point, not relative humidity: it is the measure that does not move when the air warms.'] };
      },
      cases: [{ in: { rh: 50, t: 25, t2: 50 }, expect: { 'Absolute humidity': 11.483079991796044, 'Actual vapour pressure': 15.800284582441666, 'Dew point': 13.851583599891661, 'Relative humidity after heating': 12.798770445618853, 'Saturation vapour pressure': 31.600569164883332, 'Saturation vapour pressure after heating': 123.45158192793637 }, tol: 1.23452e-07 },
        { in: { rh: 100, t: 25, t2: 25 }, expect: { 'Absolute humidity': 22.96615998359209, 'Actual vapour pressure': 31.600569164883332, 'Dew point': 24.999999999999996, 'Relative humidity after heating': 100, 'Saturation vapour pressure': 31.600569164883332, 'Saturation vapour pressure after heating': 31.600569164883332 }, tol: 1e-07 },
        { in: { rh: 15, t: 40, t2: 60 }, expect: { 'Absolute humidity': 7.646889435521749, 'Actual vapour pressure': 11.051187114375727, 'Dew point': 8.45656787678721, 'Relative humidity after heating': 5.527448711186384, 'Saturation vapour pressure': 73.67458076250485, 'Saturation vapour pressure after heating': 199.9328748543694 }, tol: 1.99933e-07 }] },

    /* ---------- Industrial Communication and PLC Automation Academy (ICAA-SRS-001 v1.1).
       The document asks for airtime calculations, link-budget exercises, CRC calculation, register
       conversion, PID demonstrations and termination and biasing scenarios, and gives no formula
       for any of them. Each calculator below therefore names the source its arithmetic comes from.
       Every number is computed from what you type. None of it is a measurement. ---------- */
    { id: 'icaa-ohm', title: 'Ohm\u2019s law, power and energy in a control circuit', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('V', 'Supply voltage across the component', 'V', 0, 1000, 24),
        I('R', 'Resistance', '\u03a9', 0, 1e9, 470, { gt: true }),
        I('h', 'Time the circuit is energised', 'h', 0, 8760, 8)],
      assumptions: ['Ohm\u2019s law holds for a linear resistance at a steady temperature. A lamp filament, a thermistor and a motor winding are all non-linear; for those the resistance used here is the resistance at the operating point, not a constant.',
        'The energy figure assumes the circuit is energised continuously for the stated time. A relay coil driven by a contactor that cycles sees a duty cycle instead, and the energy falls in proportion.',
        'The last line compares the dissipation against a quarter-watt part because that is the commonest resistor in a control panel. Anything above about 50 per cent of rating runs hot enough to feel, and a derating curve should be read before trusting it.'],
      compute: function (v) {
        var i = v.V / v.R, p = v.V * i, e = p * v.h;
        return { out: [['Current', i, 'A'], ['Power', p, 'W'], ['Energy', e, 'Wh'],
          ['Energy in kilojoules', e * 3.6, 'kJ'],
          ['Resistor dissipation as a fraction of a quarter-watt part', p / 0.25 * 100, '%']],
          work: ['I = V / R = ' + v.V + ' V / ' + v.R + ' \u03a9 = ' + r(i) + ' A = ' + r(i * 1000) + ' mA',
            'P = V \u00b7 I = ' + v.V + ' \u00d7 ' + r(i) + ' = ' + r(p) + ' W',
            'E = P \u00b7 t = ' + r(p) + ' W \u00d7 ' + v.h + ' h = ' + r(e) + ' Wh = ' + r(e * 3.6) + ' kJ',
            'dissipation is ' + r(p / 0.25 * 100) + ' per cent of a 0.25 W part'] };
      },
      cases: [{ in: { R: 470, V: 24, h: 8 }, expect: { 'Current': 0.05106382978723404, 'Energy': 9.804255319148936, 'Energy in kilojoules': 35.29531914893617, 'Power': 1.225531914893617, 'Resistor dissipation as a fraction of a quarter-watt part': 490.2127659574468 }, tol: 4.902127659574468e-08 },
        { in: { R: 250, V: 10, h: 1 }, expect: { 'Current': 0.04, 'Energy': 0.4, 'Energy in kilojoules': 1.4400000000000002, 'Power': 0.4, 'Resistor dissipation as a fraction of a quarter-watt part': 160 }, tol: 1.6e-08 },
        { in: { R: 1150, V: 230, h: 0.25 }, expect: { 'Current': 0.2, 'Energy': 11.5, 'Energy in kilojoules': 41.4, 'Power': 46, 'Resistor dissipation as a fraction of a quarter-watt part': 18400 }, tol: 1.8400000000000002e-06 }] },
    { id: 'icaa-divider', title: 'Divider on an analogue input, with the input loading it', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('Vin', 'Signal to be measured', 'V', 0, 1000, 24),
        I('R1', 'Top resistor R1', '\u03a9', 0, 1e9, 30000, { gt: true }),
        I('R2', 'Bottom resistor R2', '\u03a9', 0, 1e9, 10000, { gt: true }),
        I('Rin', 'Input resistance of the thing measuring it', '\u03a9', 1, 1e12, 1e7, { gt: true }),
        I('bits', 'Converter resolution', 'bits', 1, 24, 12, { integer: true }),
        I('vref', 'Converter reference', 'V', 0, 20, 3.3, { gt: true })],
      assumptions: ['The loading error is the whole point of this calculator. A divider is designed as if nothing were connected to its output; the input it feeds is a resistance in parallel with R2, and it pulls the output down.',
        'A multimeter on a 10 M\u03a9 range, a PLC analogue input at 1 M\u03a9 and a microcontroller ADC behind a multiplexer are three very different loads. The third is the dangerous one, because its effective input resistance during sampling can be far lower than its data sheet figure suggests.',
        'The ADC code uses the 2^bits \u2212 1 full-scale convention, which is what Arduino\u2019s analogRead and most PLC analogue cards report. Some data sheets divide by 2^bits instead; the difference is less than one count.',
        'Nothing here accounts for resistor tolerance. Two 1 per cent resistors can put the ratio 2 per cent out on their own, which is usually larger than the loading error above.'],
      compute: function (v) {
        var unloaded = v.Vin * v.R2 / (v.R1 + v.R2);
        var r2p = v.R2 * v.Rin / (v.R2 + v.Rin);
        var loaded = v.Vin * r2p / (v.R1 + r2p);
        var full = Math.pow(2, v.bits) - 1;
        return { out: [['Output with no load', unloaded, 'V'],
          ['Output with the input resistance connected', loaded, 'V'],
          ['Error from loading', (loaded - unloaded) / unloaded * 100, '%'],
          ['Divider current', v.Vin / (v.R1 + v.R2) * 1000, 'mA'],
          ['ADC code at the loaded output', Math.round(loaded / v.vref * full), 'counts'],
          ['One ADC step', v.vref / full * 1000, 'mV']],
          work: ['unloaded: Vout = Vin \u00b7 R2 / (R1 + R2) = ' + r(unloaded) + ' V',
            'R2 in parallel with the input: ' + v.R2 + ' \u2225 ' + v.Rin + ' = ' + r(r2p) + ' \u03a9',
            'loaded: Vout = ' + r(loaded) + ' V, which is ' + r((loaded - unloaded) / unloaded * 100) + ' per cent low',
            'one count is ' + r(v.vref / full * 1000) + ' mV, so the loading error is worth about ' +
              r(Math.abs(loaded - unloaded) / (v.vref / full)) + ' counts'] };
      },
      cases: [{ in: { R1: 30000, R2: 10000, Rin: 10000000, Vin: 24, bits: 12, vref: 3.3 }, expect: { 'ADC code at the loaded output': 7440, 'Divider current': 0.6, 'Error from loading': -0.07494379215587563, 'One ADC step': 0.8058608058608059, 'Output with no load': 6, 'Output with the input resistance connected': 5.9955033724706475 }, tol: 7.44e-07 },
        { in: { R1: 68000, R2: 22000, Rin: 100000, Vin: 10, bits: 10, vref: 5 }, expect: { 'ADC code at the loaded output': 429, 'Divider current': 0.11111111111111112, 'Error from loading': -14.253048780487806, 'One ADC step': 4.887585532746823, 'Output with no load': 2.4444444444444446, 'Output with the input resistance connected': 2.096036585365854 }, tol: 4.29e-08 },
        { in: { R1: 1000, R2: 1000, Rin: 1000000000, Vin: 5, bits: 16, vref: 2.5 }, expect: { 'ADC code at the loaded output': 65535, 'Divider current': 2.5, 'Error from loading': -4.999997498700281e-05, 'One ADC step': 0.03814755474174106, 'Output with no load': 2.5, 'Output with the input resistance connected': 2.4999987500006253 }, tol: 6.5535e-06 }] },
    { id: 'icaa-rc', title: 'RC filter on a noisy industrial input', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('R', 'Series resistance', '\u03a9', 0, 1e9, 1000, { gt: true }),
        I('Cuf', 'Capacitance', '\u00b5F', 0, 1e6, 0.1, { gt: true }),
        I('f', 'Frequency of the noise to be rejected', 'Hz', 0, 1e9, 1000, { gt: true })],
      assumptions: ['A single-pole RC low-pass: the cut-off is where the output is 3 dB down, and the roll-off above it is 20 dB per decade. Mains hum at 50 Hz needs a cut-off well below 50 Hz to be attenuated usefully, and that means a slow filter.',
        'The 10 to 90 per cent rise time of a single pole is \u03c4 \u00b7 ln 9 \u2248 2.2 \u03c4, and the time to settle within 1 per cent is \u03c4 \u00b7 ln 100 \u2248 4.6 \u03c4. A filter that rejects the noise and still follows the process is a compromise between those two numbers.',
        'The source resistance adds to R and the load resistance shunts C; neither is included here. On a 4\u201320 mA loop the sense resistor is usually small enough that this matters little, and on a high-impedance divider it matters a great deal.'],
      compute: function (v) {
        var c = v.Cuf * 1e-6, tau = v.R * c, fc = 1 / (2 * Math.PI * tau);
        var mag = 1 / Math.sqrt(1 + Math.pow(v.f / fc, 2));
        return { out: [['Time constant', tau * 1000, 'ms'],
          ['Cut-off frequency', fc, 'Hz'],
          ['Rise time from 10 to 90 per cent', tau * Math.log(9) * 1000, 'ms'],
          ['Time to reach 99 per cent', tau * Math.log(100) * 1000, 'ms'],
          ['Attenuation at the test frequency', 20 * Math.log10(mag), 'dB'],
          ['Phase shift at the test frequency', -Math.atan(v.f / fc) * 180 / Math.PI, '\u00b0']],
          work: ['\u03c4 = R \u00b7 C = ' + v.R + ' \u03a9 \u00d7 ' + v.Cuf + ' \u00b5F = ' + r(tau * 1000) + ' ms',
            'f_c = 1 / (2\u03c0\u03c4) = ' + r(fc) + ' Hz',
            '|H| at ' + v.f + ' Hz = 1 / \u221a(1 + (f/f_c)\u00b2) = ' + r(mag) + ' = ' + r(20 * Math.log10(mag)) + ' dB',
            'the input needs ' + r(tau * Math.log(100) * 1000) + ' ms to settle within one per cent of a step'] };
      },
      cases: [{ in: { Cuf: 0.1, R: 1000, f: 1000 }, expect: { 'Attenuation at the test frequency': -1.445070116205287, 'Cut-off frequency': 1591.5494309189535, 'Phase shift at the test frequency': -32.14190763534206, 'Rise time from 10 to 90 per cent': 0.21972245773362195, 'Time constant': 0.09999999999999999, 'Time to reach 99 per cent': 0.46051701859880917 }, tol: 1.5915494309189535e-07 },
        { in: { Cuf: 10, R: 10000, f: 50 }, expect: { 'Attenuation at the test frequency': -29.947395549253176, 'Cut-off frequency': 1.5915494309189535, 'Phase shift at the test frequency': -88.17683427918587, 'Rise time from 10 to 90 per cent': 219.72245773362195, 'Time constant': 99.99999999999999, 'Time to reach 99 per cent': 460.51701859880916 }, tol: 4.605170185988092e-08 },
        { in: { Cuf: 0.001, R: 120, f: 100000 }, expect: { 'Attenuation at the test frequency': -0.024619260041662743, 'Cut-off frequency': 1326291.192432461, 'Phase shift at the test frequency': -4.3118415651911945, 'Rise time from 10 to 90 per cent': 0.0002636669492803464, 'Time constant': 0.00012000000000000002, 'Time to reach 99 per cent': 0.000552620422318571 }, tol: 0.0001326291192432461 }] },
    { id: 'icaa-loop420', title: '4\u201320 mA loop: engineering value and voltage budget', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('ma', 'Loop current measured', 'mA', 0, 30, 12),
        I('lo', 'Engineering value at 4 mA', 'units', -1e6, 1e6, 0),
        I('hi', 'Engineering value at 20 mA', 'units', -1e6, 1e6, 100),
        I('Rs', 'Sense resistor at the receiving end', '\u03a9', 0, 10000, 250, { gt: true }),
        I('Vsup', 'Loop supply', 'V', 0, 60, 24, { gt: true }),
        I('Vtx', 'Minimum voltage the transmitter needs', 'V', 0, 60, 12),
        I('Rcable', 'Total cable resistance in the loop', '\u03a9', 0, 10000, 20)],
      assumptions: ['The 4\u201320 mA convention exists because the live zero is distinguishable from a broken wire. Below about 3.8 mA or above about 20.5 mA the reading is a fault, not a measurement, and the percentage below will go outside 0 to 100 to say so.',
        'The voltage budget is the part that is usually got wrong. Everything in the loop \u2014 the sense resistor, the cable, any isolator or display in series \u2014 takes voltage at 20 mA, and whatever is left must still exceed the transmitter\u2019s minimum. A loop that works at 4 mA and fails at 20 mA is almost always this.',
        'A 250 \u03a9 sense resistor gives the 1\u20135 V span that many analogue inputs expect. It also takes 5 V of the budget at full scale, which is why long runs use 100 \u03a9 and a 0.4\u20132 V span instead.',
        'Cable resistance here is the round trip. Two-core 0.5 mm\u00b2 copper is about 0.037 \u03a9 per metre per conductor, so a 250 m run is roughly 18 \u03a9 there and back.'],
      compute: function (v) {
        var eu = v.lo + (v.ma - 4) / 16 * (v.hi - v.lo);
        var burden = v.Rs + v.Rcable, drop = 0.020 * burden;
        return { out: [['Engineering value', eu, 'units'],
          ['Percentage of span', (v.ma - 4) / 16 * 100, '%'],
          ['Voltage across the sense resistor', v.ma / 1000 * v.Rs, 'V'],
          ['Total loop burden', burden, '\u03a9'],
          ['Burden voltage at 20 mA', drop, 'V'],
          ['Voltage left for the transmitter at 20 mA', v.Vsup - drop, 'V'],
          ['Headroom above the transmitter minimum', v.Vsup - drop - v.Vtx, 'V']],
          work: ['value = ' + v.lo + ' + (' + v.ma + ' \u2212 4) / 16 \u00d7 (' + v.hi + ' \u2212 ' + v.lo + ') = ' + r(eu),
            'sense voltage = ' + v.ma + ' mA \u00d7 ' + v.Rs + ' \u03a9 = ' + r(v.ma / 1000 * v.Rs) + ' V',
            'burden = ' + v.Rs + ' + ' + v.Rcable + ' = ' + burden + ' \u03a9, taking ' + r(drop) + ' V at 20 mA',
            'left for the transmitter = ' + v.Vsup + ' \u2212 ' + r(drop) + ' = ' + r(v.Vsup - drop) + ' V, which is ' +
              r(v.Vsup - drop - v.Vtx) + ' V ' + (v.Vsup - drop - v.Vtx >= 0 ? 'above' : 'below') + ' its minimum'] };
      },
      cases: [{ in: { Rcable: 20, Rs: 250, Vsup: 24, Vtx: 12, hi: 100, lo: 0, ma: 12 }, expect: { 'Burden voltage at 20 mA': 5.4, 'Engineering value': 50, 'Headroom above the transmitter minimum': 6.600000000000001, 'Percentage of span': 50, 'Total loop burden': 270, 'Voltage across the sense resistor': 3, 'Voltage left for the transmitter at 20 mA': 18.6 }, tol: 2.7e-08 },
        { in: { Rcable: 50, Rs: 100, Vsup: 24, Vtx: 10, hi: 150, lo: -50, ma: 4 }, expect: { 'Burden voltage at 20 mA': 3, 'Engineering value': -50, 'Headroom above the transmitter minimum': 11, 'Percentage of span': 0, 'Total loop burden': 150, 'Voltage across the sense resistor': 0.4, 'Voltage left for the transmitter at 20 mA': 21 }, tol: 1.5000000000000002e-08 },
        { in: { Rcable: 120, Rs: 500, Vsup: 18, Vtx: 12, hi: 16, lo: 0, ma: 19.2 }, expect: { 'Burden voltage at 20 mA': 12.4, 'Engineering value': 15.2, 'Headroom above the transmitter minimum': -6.4, 'Percentage of span': 95, 'Total loop burden': 620, 'Voltage across the sense resistor': 9.6, 'Voltage left for the transmitter at 20 mA': 5.6 }, tol: 6.2e-08 }] },
    { id: 'icaa-rtd', title: 'Pt100 and Pt1000: temperature, lead error and self-heating', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('Rm', 'Sensor resistance measured', '\u03a9', 1, 5000, 107.79, { gt: true }),
        I('R0', 'Nominal resistance at 0 \u00b0C', '\u03a9', 1, 5000, 100, { choices: [[100, 'Pt100'], [500, 'Pt500'], [1000, 'Pt1000']] }),
        I('Rlead', 'Resistance of one lead', '\u03a9', 0, 1000, 1.2),
        I('Iexc', 'Excitation current', 'mA', 0, 100, 1, { gt: true }),
        I('diss', 'Dissipation constant of the sensor in its fluid', 'mW/\u00b0C', 0.1, 1000, 50, { gt: true })],
      assumptions: ['The inverse Callendar\u2013Van Dusen relation for temperatures at and above 0 \u00b0C is used: T = (\u2212A + \u221a(A\u00b2 \u2212 4B(1 \u2212 R/R\u2080))) / 2B, with A = 3.9083 \u00d7 10\u207b\u00b3 and B = \u22125.775 \u00d7 10\u207b\u2077 per the IEC 60751 platinum curve. Below 0 \u00b0C the standard adds a third coefficient and this closed form no longer applies, so a negative result here should be treated as out of range.',
        'The lead error assumes a two-wire connection, where both leads are in series with the sensor and the instrument cannot tell them apart. A three-wire connection cancels most of it and a four-wire connection cancels it to first order; the figure below is what you give up by not doing either.',
        'The dissipation constant is a property of the sensor in a particular fluid at a particular velocity, and it changes by a factor of ten between still air and moving water. The default is illustrative; use the figure for the installed condition.',
        'Self-heating raises the sensor above the fluid it is measuring, so it is a one-sided error. Halving the excitation current quarters it.'],
      check: function (v) { return v.Rm < v.R0 * 0.8 ? 'The inverse relation used here is valid at and above 0 \u00b0C. A resistance that far below nominal is a negative temperature and needs the three-coefficient form.' : null; },
      compute: function (v) {
        var A = 3.9083e-3, B = -5.775e-7;
        function T(Rm) { return (-A + Math.sqrt(A * A - 4 * B * (1 - Rm / v.R0))) / (2 * B); }
        var t = T(v.Rm), t2w = T(v.Rm + 2 * v.Rlead), s = v.R0 * (A + 2 * B * t);
        return { out: [['Temperature', t, '\u00b0C'],
          ['Sensitivity at this temperature', s, '\u03a9/\u00b0C'],
          ['Error if the leads are not compensated', t2w - t, '\u00b0C'],
          ['Self-heating rise', Math.pow(v.Iexc / 1000, 2) * v.Rm / (v.diss / 1000), '\u00b0C'],
          ['Resistance change per degree as a fraction of reading', s / v.Rm * 100, '%/\u00b0C']],
          work: ['T = (\u2212A + \u221a(A\u00b2 \u2212 4B(1 \u2212 R/R\u2080))) / 2B with R = ' + v.Rm + ' \u03a9 and R\u2080 = ' + v.R0 + ' \u03a9 gives ' + r(t) + ' \u00b0C',
            'sensitivity dR/dT = R\u2080(A + 2BT) = ' + r(s) + ' \u03a9 per \u00b0C',
            'two leads of ' + v.Rlead + ' \u03a9 add ' + r(2 * v.Rlead) + ' \u03a9, reading ' + r(t2w - t) + ' \u00b0C high',
            'self-heating = I\u00b2R / \u03b4 = (' + v.Iexc + ' mA)\u00b2 \u00d7 ' + v.Rm + ' \u03a9 / ' + v.diss + ' mW per \u00b0C = ' +
              r(Math.pow(v.Iexc / 1000, 2) * v.Rm / (v.diss / 1000)) + ' \u00b0C'] };
      },
      cases: [{ in: { Iexc: 1, R0: 100, Rlead: 1.2, Rm: 107.79, diss: 50 }, expect: { 'Error if the leads are not compensated': 6.182953996867258, 'Resistance change per degree as a fraction of reading': 0.3604425646957816, 'Self-heating rise': 0.0021558, 'Sensitivity at this temperature': 0.388521040485583, 'Temperature': 19.99099146681391 }, tol: 1.999099146681391e-09 },
        { in: { Iexc: 0.5, R0: 100, Rlead: 0.5, Rm: 100, diss: 25 }, expect: { 'Error if the leads are not compensated': 2.5596253092633905, 'Resistance change per degree as a fraction of reading': 0.39083, 'Self-heating rise': 0.0009999999999999998, 'Sensitivity at this temperature': 0.39083, 'Temperature': 0 }, tol: 1e-09 },
        { in: { Iexc: 0.2, R0: 1000, Rlead: 2, Rm: 1385.1, diss: 60 }, expect: { 'Error if the leads are not compensated': 1.0548030443432026, 'Resistance change per degree as a fraction of reading': 0.2738276150732046, 'Self-heating rise': 0.0009234, 'Sensitivity at this temperature': 3.7927862963789565, 'Temperature': 100.01186460696418 }, tol: 1.0001186460696418e-08 }] },
    { id: 'icaa-uartframe', title: 'Serial frame: how long a character and a message take', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('baud', 'Baud rate', 'bit/s', 50, 1e7, 9600, { gt: true }),
        I('data', 'Data bits', 'bits', 5, 9, 8, { integer: true }),
        I('parity', 'Parity bit', 'bits', 0, 1, 1, { choices: [[0, 'None'], [1, 'Even or odd']] }),
        I('stop', 'Stop bits', 'bits', 1, 2, 1, { choices: [[1, 'One'], [1.5, 'One and a half'], [2, 'Two']] }),
        I('nbytes', 'Characters in the message', 'characters', 1, 100000, 8, { integer: true })],
      assumptions: ['One asynchronous character is a start bit, the data bits, an optional parity bit and the stop bits. The start bit is what lets a receiver with its own clock find the middle of each data bit, and it is why 8N1 costs ten bit times to carry eight bits.',
        'Baud is symbols per second. On RS485, RS232 and UART one symbol is one bit, so baud and bit/s are the same number here; on a modem or a LoRa radio they are not.',
        'Modbus RTU specifies eleven bits per character, which is 8 data bits with parity and one stop bit, or 8 data bits with no parity and two stop bits. A device set to 8N1 sends ten-bit characters and will still interoperate, but every timing figure derived from the standard assumes eleven.',
        'Nothing here allows for gaps between characters. A transmitter that is slow to refill its buffer stretches the message and, in Modbus RTU, can break a frame in two.'],
      compute: function (v) {
        var bits = 1 + v.data + v.parity + v.stop, tbit = 1 / v.baud, tchar = bits * tbit;
        return { out: [['Bits per character', bits, 'bits'],
          ['Bit time', tbit * 1e6, '\u00b5s'],
          ['Character time', tchar * 1000, 'ms'],
          ['Message time', tchar * v.nbytes * 1000, 'ms'],
          ['Characters per second', 1 / tchar, 'char/s'],
          ['Payload efficiency', v.data / bits * 100, '%']],
          work: ['bits = 1 start + ' + v.data + ' data + ' + v.parity + ' parity + ' + v.stop + ' stop = ' + bits,
            'bit time = 1 / ' + v.baud + ' = ' + r(tbit * 1e6) + ' \u00b5s',
            'character = ' + bits + ' \u00d7 ' + r(tbit * 1e6) + ' \u00b5s = ' + r(tchar * 1000) + ' ms',
            v.nbytes + ' characters take ' + r(tchar * v.nbytes * 1000) + ' ms, and only ' + r(v.data / bits * 100) + ' per cent of the wire time is payload'] };
      },
      cases: [{ in: { baud: 9600, data: 8, nbytes: 8, parity: 1, stop: 1 }, expect: { 'Bit time': 104.16666666666667, 'Bits per character': 11, 'Character time': 1.1458333333333333, 'Characters per second': 872.7272727272727, 'Message time': 9.166666666666666, 'Payload efficiency': 72.72727272727273 }, tol: 8.727272727272728e-08 },
        { in: { baud: 19200, data: 8, nbytes: 256, parity: 0, stop: 2 }, expect: { 'Bit time': 52.083333333333336, 'Bits per character': 11, 'Character time': 0.5729166666666666, 'Characters per second': 1745.4545454545455, 'Message time': 146.66666666666666, 'Payload efficiency': 72.72727272727273 }, tol: 1.7454545454545455e-07 },
        { in: { baud: 115200, data: 7, nbytes: 64, parity: 1, stop: 1 }, expect: { 'Bit time': 8.680555555555555, 'Bits per character': 10, 'Character time': 0.08680555555555555, 'Characters per second': 11520, 'Message time': 5.555555555555555, 'Payload efficiency': 70 }, tol: 1.152e-06 }] },
    { id: 'icaa-crc16', title: 'Modbus RTU read request and its CRC-16', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('addr', 'Slave address', '', 0, 247, 17, { integer: true }),
        I('fc', 'Function code', '', 1, 127, 3, { choices: [[1, '01 read coils'], [2, '02 read discrete inputs'], [3, '03 read holding registers'], [4, '04 read input registers']] }),
        I('start', 'Starting address in the data model', '', 0, 65535, 107, { integer: true }),
        I('qty', 'Quantity to read', '', 1, 2000, 3, { integer: true })],
      assumptions: ['The CRC is the one specified for Modbus RTU: a 16-bit register preset to 0xFFFF, each byte exclusive-ORed into the low byte, then eight right shifts with the polynomial 0xA001 applied whenever a one is shifted out. It is transmitted low byte first, which is the opposite order to every other field in the frame.',
        'The default inputs reproduce the worked example in the Modbus Application Protocol specification: slave 17, function 03, starting address 0x006B, three registers, CRC bytes 0x76 then 0x87. If this calculator ever stops producing those two bytes, it is wrong.',
        'The starting address in the frame is zero-based. A device documented as holding register 40108 in the old five-digit convention is addressed as 107 here, and that off-by-one is the commonest Modbus mistake there is.',
        'Function 01 and 02 read bits, so their response length is not the register formula given below; the register response length is reported for the register functions.'],
      check: function (v) {
        if ((v.fc === 3 || v.fc === 4) && v.qty > 125) return 'A read of registers is limited to 125 registers in one request, because the response must fit in a 256-byte frame.';
        if ((v.fc === 1 || v.fc === 2) && v.qty > 2000) return 'A read of bits is limited to 2000 in one request.';
        return null;
      },
      compute: function (v) {
        var frame = [v.addr, v.fc, (v.start >> 8) & 0xFF, v.start & 0xFF, (v.qty >> 8) & 0xFF, v.qty & 0xFF];
        var crc = 0xFFFF;
        for (var i = 0; i < frame.length; i++) {
          crc ^= frame[i];
          for (var b = 0; b < 8; b++) { crc = (crc & 1) ? ((crc >> 1) ^ 0xA001) : (crc >> 1); }
        }
        function hx(n, w) { var s = n.toString(16).toUpperCase(); while (s.length < (w || 2)) s = '0' + s; return s; }
        var bytes = frame.concat([crc & 0xFF, (crc >> 8) & 0xFF]).map(function (n) { return hx(n); }).join(' ');
        return { out: [['CRC', crc, ''],
          ['CRC low byte sent first', crc & 0xFF, ''],
          ['CRC high byte sent second', (crc >> 8) & 0xFF, ''],
          ['Request length including CRC', frame.length + 2, 'bytes'],
          ['Expected response length for a read of holding registers', 5 + 2 * v.qty, 'bytes']],
          work: ['frame before the CRC: ' + frame.map(function (n) { return hx(n); }).join(' '),
            'CRC register after all six bytes: 0x' + hx(crc, 4) + ' = ' + crc,
            'on the wire, low byte first: ' + hx(crc & 0xFF) + ' ' + hx((crc >> 8) & 0xFF),
            'complete request: ' + bytes,
            'response = 1 address + 1 function + 1 byte count + ' + (2 * v.qty) + ' data + 2 CRC = ' + (5 + 2 * v.qty) + ' bytes'] };
      },
      cases: [{ in: { addr: 1, fc: 3, qty: 2, start: 0 }, expect: { 'CRC': 3012, 'CRC high byte sent second': 11, 'CRC low byte sent first': 196, 'Expected response length for a read of holding registers': 9, 'Request length including CRC': 8 }, tol: 3.012e-07 },
        { in: { addr: 17, fc: 3, qty: 3, start: 107 }, expect: { 'CRC': 34678, 'CRC high byte sent second': 135, 'CRC low byte sent first': 118, 'Expected response length for a read of holding registers': 11, 'Request length including CRC': 8 }, tol: 3.4678e-06 },
        { in: { addr: 5, fc: 4, qty: 125, start: 1000 }, expect: { 'CRC': 57265, 'CRC high byte sent second': 223, 'CRC low byte sent first': 177, 'Expected response length for a read of holding registers': 255, 'Request length including CRC': 8 }, tol: 5.7265e-06 }] },
    { id: 'icaa-bias', title: 'RS485 failsafe biasing and the idle differential voltage', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('Vcc', 'Supply the bias network works from', 'V', 1, 30, 5, { gt: true }),
        I('Rb', 'Bias resistor, one each end of the pair', '\u03a9', 1, 100000, 560, { gt: true }),
        I('Rterm', 'Termination resistor value', '\u03a9', 10, 1000, 120, { gt: true }),
        I('nterm', 'Number of terminations fitted', '', 1, 2, 2, { choices: [[1, 'One, at a single end'], [2, 'Two, one at each end']] })],
      assumptions: ['An idle RS485 pair with no driver enabled sits at whatever the terminations and the receivers decide, which is nothing in particular. A receiver with a \u00b1200 mV threshold then chatters, and the first character of the next real frame is lost in the noise. Biasing holds the pair above that threshold while it is idle.',
        'The network modelled here is the usual one: a pull-up from the supply to A and a pull-down from B to ground, of equal value, with the terminations in parallel between A and B. The idle differential voltage is then V = Vcc \u00b7 R_term / (R_term + 2 \u00b7 R_bias).',
        'Two 120 \u03a9 terminations in parallel are 60 \u03a9, which halves the idle voltage for the same bias resistors. A segment that was failsafe with one terminator can stop being failsafe when the second is fitted, and that is a real and confusing field fault.',
        'The 200 mV figure is the receiver input threshold in the TIA-485 standard. Designing to exactly 200 mV leaves nothing for noise; aim well above it, as the default values here do.',
        'Bias resistors also load the bus. The driver current calculator is the other half of this sum, and both must be satisfied at once.'],
      compute: function (v) {
        var rt = v.Rterm / v.nterm;
        var vab = v.Vcc * rt / (rt + 2 * v.Rb);
        var ib = v.Vcc / (rt + 2 * v.Rb);
        return { out: [['Effective termination', rt, '\u03a9'],
          ['Idle differential voltage', vab * 1000, 'mV'],
          ['Margin above the 200 mV failsafe threshold', vab * 1000 - 200, 'mV'],
          ['Bias current drawn from the supply', ib * 1000, 'mA'],
          ['Largest bias resistor that still reaches 200 mV', rt * (v.Vcc / 0.2 - 1) / 2, '\u03a9'],
          ['Power taken by the bias network', v.Vcc * ib * 1000, 'mW']],
          work: ['terminations: ' + v.Rterm + ' \u03a9 \u00f7 ' + v.nterm + ' = ' + r(rt) + ' \u03a9 across the pair',
            'V_AB = Vcc \u00b7 R_t / (R_t + 2R_b) = ' + v.Vcc + ' \u00d7 ' + r(rt) + ' / (' + r(rt) + ' + ' + (2 * v.Rb) + ') = ' + r(vab * 1000) + ' mV',
            'threshold is 200 mV, so the margin is ' + r(vab * 1000 - 200) + ' mV',
            'the largest bias resistor that still reaches 200 mV here is ' + r(rt * (v.Vcc / 0.2 - 1) / 2) + ' \u03a9',
            'the network draws ' + r(ib * 1000) + ' mA continuously, whether anything is talking or not'] };
      },
      cases: [{ in: { Rb: 560, Rterm: 120, Vcc: 5, nterm: 2 }, expect: { 'Bias current drawn from the supply': 4.237288135593221, 'Effective termination': 60, 'Idle differential voltage': 254.23728813559322, 'Largest bias resistor that still reaches 200 mV': 720, 'Margin above the 200 mV failsafe threshold': 54.23728813559322, 'Power taken by the bias network': 21.1864406779661 }, tol: 7.2e-08 },
        { in: { Rb: 1000, Rterm: 120, Vcc: 5, nterm: 2 }, expect: { 'Bias current drawn from the supply': 2.4271844660194173, 'Effective termination': 60, 'Idle differential voltage': 145.63106796116503, 'Largest bias resistor that still reaches 200 mV': 720, 'Margin above the 200 mV failsafe threshold': -54.36893203883497, 'Power taken by the bias network': 12.135922330097085 }, tol: 7.2e-08 },
        { in: { Rb: 390, Rterm: 120, Vcc: 3.3, nterm: 1 }, expect: { 'Bias current drawn from the supply': 3.6666666666666665, 'Effective termination': 120, 'Idle differential voltage': 440, 'Largest bias resistor that still reaches 200 mV': 929.9999999999998, 'Margin above the 200 mV failsafe threshold': 240, 'Power taken by the bias network': 12.1 }, tol: 9.299999999999999e-08 }] },
    { id: 'icaa-rs485-load', title: 'RS485 node loading and what the driver has to pull', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('nodes', 'Nodes on the segment', 'nodes', 1, 1000, 32, { integer: true }),
        I('ul', 'Unit loads per node', 'UL', 0.03125, 2, 1, { choices: [[1, 'One unit load (classic transceiver)'], [0.5, 'Half'], [0.25, 'Quarter'], [0.125, 'One eighth'], [0.0625, 'One sixteenth']] }),
        I('Rterm', 'Termination resistor value', '\u03a9', 10, 1000, 120, { gt: true }),
        I('nterm', 'Number of terminations fitted', '', 1, 2, 2, { choices: [[1, 'One'], [2, 'Two']] }),
        I('vdiff', 'Differential voltage the driver must produce', 'V', 0.2, 6, 1.5, { gt: true })],
      assumptions: ['A unit load is defined in TIA-485 as a receiver input that draws no more than 1 mA at the worst-case common-mode voltage, which works out at an equivalent 12 k\u03a9 across the pair. A segment is specified for 32 unit loads; a transceiver sold as one-eighth unit load lets 256 of them share the same pair.',
        'The load the driver sees is the terminations and all the receiver inputs in parallel. On a properly terminated segment the terminations dominate completely: 60 \u03a9 against the 375 \u03a9 of 32 unit loads.',
        'The 1.5 V figure is the minimum differential output the standard requires into a 54 \u03a9 test load. A real transceiver does better; designing to the minimum is what makes a segment work with any compliant part.',
        'Unit loads say nothing about capacitance, and capacitance is what actually limits a long fast segment. Counting unit loads is necessary and not sufficient.'],
      compute: function (v) {
        var total = v.nodes * v.ul, rrecv = 12000 / total, rt = v.Rterm / v.nterm;
        var load = rt * rrecv / (rt + rrecv);
        return { out: [['Total unit loads', total, 'UL'],
          ['Equivalent receiver resistance', rrecv, '\u03a9'],
          ['Effective termination', rt, '\u03a9'],
          ['Total load seen by the driver', load, '\u03a9'],
          ['Driver current at this differential voltage', v.vdiff / load * 1000, 'mA'],
          ['Maximum nodes at this unit load', Math.floor(32 / v.ul), 'nodes'],
          ['Unit loads still available', 32 - total, 'UL']],
          work: [v.nodes + ' nodes \u00d7 ' + v.ul + ' UL = ' + r(total) + ' unit loads of the 32 allowed',
            'receivers together: 12 k\u03a9 / ' + r(total) + ' = ' + r(rrecv) + ' \u03a9',
            'terminations: ' + r(rt) + ' \u03a9; in parallel with the receivers that is ' + r(load) + ' \u03a9',
            'driver current = ' + v.vdiff + ' V / ' + r(load) + ' \u03a9 = ' + r(v.vdiff / load * 1000) + ' mA',
            total > 32 ? 'this segment is over the 32 unit load limit and needs lower-load transceivers or a repeater'
              : 'there is room for ' + r((32 - total) / v.ul) + ' more nodes of this type'] };
      },
      cases: [{ in: { Rterm: 120, nodes: 32, nterm: 2, ul: 1, vdiff: 1.5 }, expect: { 'Driver current at this differential voltage': 28.999999999999996, 'Effective termination': 60, 'Equivalent receiver resistance': 375, 'Maximum nodes at this unit load': 32, 'Total load seen by the driver': 51.724137931034484, 'Total unit loads': 32, 'Unit loads still available': 0 }, tol: 3.75e-08 },
        { in: { Rterm: 120, nodes: 128, nterm: 2, ul: 0.25, vdiff: 1.5 }, expect: { 'Driver current at this differential voltage': 28.999999999999996, 'Effective termination': 60, 'Equivalent receiver resistance': 375, 'Maximum nodes at this unit load': 128, 'Total load seen by the driver': 51.724137931034484, 'Total unit loads': 32, 'Unit loads still available': 0 }, tol: 3.75e-08 },
        { in: { Rterm: 120, nodes: 8, nterm: 1, ul: 0.125, vdiff: 2 }, expect: { 'Driver current at this differential voltage': 16.833333333333332, 'Effective termination': 120, 'Equivalent receiver resistance': 12000, 'Maximum nodes at this unit load': 256, 'Total load seen by the driver': 118.81188118811882, 'Total unit loads': 1, 'Unit loads still available': 31 }, tol: 1.2e-06 }] },
    { id: 'icaa-rs485-length', title: 'Cable length, propagation delay and the longest stub', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('baud', 'Baud rate', 'bit/s', 50, 1e7, 9600, { gt: true }),
        I('length', 'Cable length end to end', 'm', 0.1, 10000, 1200, { gt: true }),
        I('vf', 'Velocity factor of the cable', '', 0.3, 0.95, 0.66, { gt: true }),
        I('stub', 'Longest stub off the trunk', 'm', 0, 1000, 0.3),
        I('trise', 'Driver rise time', 'ns', 0.1, 10000, 100, { gt: true })],
      assumptions: ['Signals travel along a cable at the velocity factor times the speed of light: about 0.66 c in ordinary twisted pair with a solid polyethylene dielectric, and up to 0.8 c in a foamed one. The data sheet for the cable gives the figure; guessing it wrong changes every number below in proportion.',
        'The often-quoted 1200 m at 100 kbit/s is not a formula, it is a point on an empirical curve, and the curve comes from the attenuation and the rise time of real cable rather than from any equation. The delay figures below are exact; the length limit is not something this calculator claims to know.',
        'The stub rule used here is the common one: a stub shorter than a tenth of the distance the signal edge travels during its rise time does not need terminating, because the reflection returns before the edge has finished. It is a rule of thumb with a physical basis, not a standard.',
        'A reflection from an unterminated stub arrives back at the driver after twice the stub delay. When that time is a significant fraction of a bit, the receiver samples the sum of the signal and its echo.'],
      compute: function (v) {
        var c = 299792458, vp = v.vf * c, delay = v.length / vp, tbit = 1 / v.baud;
        return { out: [['Signal velocity', vp / 1e6, 'm/\u00b5s'],
          ['Propagation delay end to end', delay * 1e6, '\u00b5s'],
          ['Bit time', tbit * 1e6, '\u00b5s'],
          ['Delay as a percentage of one bit', delay / tbit * 100, '%'],
          ['Longest stub at one tenth of the rise length', vp * (v.trise * 1e-9) / 10, 'm'],
          ['Stub delay', v.stub / vp * 1e9, 'ns'],
          ['Baud times length product', v.baud * v.length, 'bit\u00b7m/s']],
          work: ['velocity = ' + v.vf + ' \u00d7 c = ' + r(vp / 1e6) + ' m per \u00b5s',
            'end to end: ' + v.length + ' m / ' + r(vp / 1e6) + ' m per \u00b5s = ' + r(delay * 1e6) + ' \u00b5s',
            'one bit at ' + v.baud + ' baud is ' + r(tbit * 1e6) + ' \u00b5s, so the delay is ' + r(delay / tbit * 100) + ' per cent of a bit',
            'rise length = ' + v.trise + ' ns \u00d7 ' + r(vp / 1e6) + ' m per \u00b5s = ' + r(vp * v.trise * 1e-9) + ' m; a tenth of that is ' +
              r(vp * (v.trise * 1e-9) / 10) + ' m',
            'the ' + v.stub + ' m stub delays the signal ' + r(v.stub / vp * 1e9) + ' ns each way'] };
      },
      cases: [{ in: { baud: 9600, length: 1200, stub: 0.3, trise: 100, vf: 0.66 }, expect: { 'Baud times length product': 11520000, 'Bit time': 104.16666666666667, 'Delay as a percentage of one bit': 5.822209661640471, 'Longest stub at one tenth of the rise length': 1.9786302228000001, 'Propagation delay end to end': 6.064801730875492, 'Signal velocity': 197.86302228, 'Stub delay': 1.5162004327188727 }, tol: 0.001152 },
        { in: { baud: 115200, length: 100, stub: 1, trise: 25, vf: 0.78 }, expect: { 'Baud times length product': 11520000, 'Bit time': 8.680555555555555, 'Delay as a percentage of one bit': 4.9264850983111685, 'Longest stub at one tenth of the rise length': 0.5845952931000001, 'Propagation delay end to end': 0.42764627589506676, 'Signal velocity': 233.83811724, 'Stub delay': 4.276462758950667 }, tol: 0.001152 },
        { in: { baud: 19200, length: 500, stub: 0.5, trise: 50, vf: 0.66 }, expect: { 'Baud times length product': 9600000, 'Bit time': 52.083333333333336, 'Delay as a percentage of one bit': 4.851841384700393, 'Longest stub at one tenth of the rise length': 0.9893151114000001, 'Propagation delay end to end': 2.5270007211981214, 'Signal velocity': 197.86302228, 'Stub delay': 2.5270007211981214 }, tol: 0.00096 }] },
    { id: 'icaa-modbus-poll', title: 'Modbus RTU: transaction time and how fast a bus can be polled', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('regs', 'Registers read from each device', 'registers', 1, 125, 10, { integer: true }),
        I('devices', 'Devices polled in the cycle', 'devices', 1, 247, 5, { integer: true }),
        I('baud', 'Baud rate', 'bit/s', 300, 1e6, 9600, { gt: true }),
        I('charbits', 'Bits per character', 'bits', 9, 12, 11, { choices: [[10, 'Ten (8N1)'], [11, 'Eleven (8E1, 8O1 or 8N2)']] }),
        I('turnaround', 'Master turnaround delay between transactions', 'ms', 0, 1000, 10),
        I('processing', 'Slave processing time before it answers', 'ms', 0, 1000, 5)],
      assumptions: ['A read request for registers is always eight bytes: address, function, starting address, quantity, CRC. The response is three bytes of header, two per register and two of CRC, so a 125-register read answers with 255 bytes \u2014 one byte under the 256-byte frame limit, which is exactly where the 125 comes from.',
        'The silent interval between frames is 3.5 character times. The Modbus specification fixes it at 1.750 ms for baud rates above 19200 rather than scaling it further, and this calculator follows that rule.',
        'Slave processing time is the gap between the end of the request and the start of the response. It is a property of the device and varies from under a millisecond to tens of milliseconds; the default is illustrative and should be replaced with a measured figure.',
        'The cycle time assumes the devices are polled one after another on a single segment, which is what makes RS485 Modbus deterministic and also what makes it slow. Doubling the baud rate does not halve the cycle time once the fixed delays dominate.'],
      compute: function (v) {
        var req = 8, resp = 5 + 2 * v.regs;
        var tchar = v.charbits / v.baud;
        var t35 = v.baud > 19200 ? 1.75e-3 : 3.5 * tchar;
        var treq = req * tchar, tresp = resp * tchar;
        var trans = treq + t35 + v.processing / 1000 + tresp + t35 + v.turnaround / 1000;
        return { out: [['Request bytes', req, 'bytes'],
          ['Response bytes', resp, 'bytes'],
          ['Character time', tchar * 1000, 'ms'],
          ['Silent interval', t35 * 1000, 'ms'],
          ['Request on the wire', treq * 1000, 'ms'],
          ['Response on the wire', tresp * 1000, 'ms'],
          ['One transaction', trans * 1000, 'ms'],
          ['Cycle time for every device', trans * v.devices * 1000, 'ms'],
          ['Complete cycles per second', 1 / (trans * v.devices), 'cycles/s']],
          work: ['response = 5 + 2 \u00d7 ' + v.regs + ' = ' + resp + ' bytes',
            'character = ' + v.charbits + ' / ' + v.baud + ' = ' + r(tchar * 1000) + ' ms; silent interval = ' + r(t35 * 1000) + ' ms',
            'request ' + r(treq * 1000) + ' ms + gap + slave ' + v.processing + ' ms + response ' + r(tresp * 1000) +
              ' ms + gap + turnaround ' + v.turnaround + ' ms = ' + r(trans * 1000) + ' ms',
            v.devices + ' devices take ' + r(trans * v.devices * 1000) + ' ms, or ' + r(1 / (trans * v.devices)) + ' complete cycles a second',
            'the fixed delays are ' + r((t35 * 2 + v.processing / 1000 + v.turnaround / 1000) / trans * 100) + ' per cent of the transaction'] };
      },
      cases: [{ in: { baud: 9600, charbits: 11, devices: 5, processing: 5, regs: 10, turnaround: 10 }, expect: { 'Character time': 1.1458333333333333, 'Complete cycles per second': 3.287671232876712, 'Cycle time for every device': 304.1666666666667, 'One transaction': 60.833333333333336, 'Request bytes': 8, 'Request on the wire': 9.166666666666666, 'Response bytes': 25, 'Response on the wire': 28.645833333333332, 'Silent interval': 4.010416666666666 }, tol: 3.041666666666667e-08 },
        { in: { baud: 19200, charbits: 11, devices: 1, processing: 20, regs: 125, turnaround: 0 }, expect: { 'Character time': 0.5729166666666666, 'Complete cycles per second': 5.724508050089446, 'Cycle time for every device': 174.6875, 'One transaction': 174.6875, 'Request bytes': 8, 'Request on the wire': 4.583333333333333, 'Response bytes': 255, 'Response on the wire': 146.09375, 'Silent interval': 2.005208333333333 }, tol: 2.55e-08 },
        { in: { baud: 115200, charbits: 11, devices: 32, processing: 2, regs: 2, turnaround: 5 }, expect: { 'Character time': 0.09548611111111112, 'Complete cycles per second': 2.577688672490334, 'Cycle time for every device': 387.9444444444444, 'One transaction': 12.123263888888888, 'Request bytes': 8, 'Request on the wire': 0.763888888888889, 'Response bytes': 9, 'Response on the wire': 0.859375, 'Silent interval': 1.75 }, tol: 3.879444444444444e-08 }] },
    { id: 'icaa-modbus-reg', title: 'Two registers into one number: integers, floats and word order', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('rh', 'First register received', '', 0, 65535, 16968, { integer: true }),
        I('rl', 'Second register received', '', 0, 65535, 62915, { integer: true }),
        I('swap', 'Word order', '', 0, 1, 0, { choices: [[0, 'Big-endian: first register is the high word'], [1, 'Word-swapped: first register is the low word']] }),
        I('gain', 'Scale factor', '', -1e6, 1e6, 1, { nonzero: true }),
        I('offset', 'Offset added after scaling', '', -1e6, 1e6, 0)],
      assumptions: ['Modbus defines a 16-bit register and nothing larger. Every 32-bit value on a Modbus device is a local convention about two registers, and the device documentation is the only authority for which register comes first. Getting it wrong gives a number that looks plausible and is wrong by a factor of 65536 or so.',
        'Within a register the byte order is fixed by the protocol: high byte first. Between registers it is not fixed by anything, which is why word-swapped floats are so common that many masters have a tick box for them.',
        'The float is decoded as IEEE 754 single precision from the 32 bits. Some bit patterns are not numbers at all \u2014 0xFFFFFC18 is one \u2014 and the float field will say so rather than invent a value; the integer reading of the same registers is still perfectly good.',
        'The default inputs are 0x4248 and 0xF5C3, which is 50.24 as a big-endian float. Swapping the word order on the same pair gives a number near 10\u2076, and that is the error to recognise on sight.'],
      compute: function (v) {
        var hi = v.swap ? v.rl : v.rh, lo = v.swap ? v.rh : v.rl;
        var u = hi * 65536 + lo;
        var s = u >= 2147483648 ? u - 4294967296 : u;
        var buf = new ArrayBuffer(4), dv = new DataView(buf);
        dv.setUint16(0, hi); dv.setUint16(2, lo);
        var f = dv.getFloat32(0);
        function hx(n) { var t = n.toString(16).toUpperCase(); while (t.length < 4) t = '0' + t; return t; }
        return { out: [['Unsigned 32-bit value', u, ''],
          ['Signed 32-bit value', s, ''],
          ['IEEE 754 single-precision value', f, ''],
          ['Scaled from the signed integer', s * v.gain + v.offset, 'units'],
          ['Scaled from the float', f * v.gain + v.offset, 'units']],
          work: ['registers as received: 0x' + hx(v.rh) + ' then 0x' + hx(v.rl),
            'assembled ' + (v.swap ? 'word-swapped' : 'big-endian') + ': 0x' + hx(hi) + hx(lo) + ' = ' + u + ' unsigned, ' + s + ' signed',
            'the same 32 bits read as IEEE 754 single precision: ' + (f === f ? r(f, 9) : 'not a number \u2014 this bit pattern is not a valid float'),
            'scaled: integer \u00d7 ' + v.gain + ' + ' + v.offset + ' = ' + r(s * v.gain + v.offset) +
              ', float \u00d7 ' + v.gain + ' + ' + v.offset + ' = ' + (f === f ? r(f * v.gain + v.offset) : 'not a number')] };
      },
      cases: [{ in: { gain: 1, offset: 0, rh: 16968, rl: 62915, swap: 0 }, expect: { 'IEEE 754 single-precision value': 50.2400016784668, 'Scaled from the float': 50.2400016784668, 'Scaled from the signed integer': 1112077763, 'Signed 32-bit value': 1112077763, 'Unsigned 32-bit value': 1112077763 }, tol: 0.1112077763 },
        { in: { gain: 0.1, offset: -10, rh: 62915, rl: 16968, swap: 1 }, expect: { 'IEEE 754 single-precision value': 50.2400016784668, 'Scaled from the float': -4.97599983215332, 'Scaled from the signed integer': 111207766.30000001, 'Signed 32-bit value': 1112077763, 'Unsigned 32-bit value': 1112077763 }, tol: 0.1112077763 },
        { in: { gain: 0.01, offset: 0, rh: 65535, rl: 64536, swap: 0 }, expect: { 'Scaled from the signed integer': -10, 'Signed 32-bit value': -1000, 'Unsigned 32-bit value': 4294966296 }, tol: 0.4294966296 }] },
    { id: 'icaa-lora-airtime', title: 'LoRa time on air', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('sf', 'Spreading factor', '', 6, 12, 7, { integer: true }),
        I('bw', 'Bandwidth', 'kHz', 7.8, 500, 125, { choices: [[125, '125 kHz'], [250, '250 kHz'], [500, '500 kHz']] }),
        I('cr', 'Coding rate', '', 1, 4, 1, { choices: [[1, '4/5'], [2, '4/6'], [3, '4/7'], [4, '4/8']] }),
        I('pl', 'Payload on the radio', 'bytes', 1, 255, 13, { integer: true }),
        I('npre', 'Preamble symbols', 'symbols', 6, 65535, 8, { integer: true }),
        I('header', 'Header', '', 0, 1, 1, { choices: [[1, 'Explicit'], [0, 'Implicit']] }),
        I('crcon', 'Payload CRC', '', 0, 1, 1, { choices: [[1, 'On'], [0, 'Off']] })],
      assumptions: ['The symbol time is 2^SF divided by the bandwidth, and the payload symbol count is the expression given in the SX1276 family data sheet and in Semtech\u2019s application note on LoRa modem design: 8 + max(ceil((8PL \u2212 4SF + 28 + 16CRC \u2212 20IH) / (4(SF \u2212 2DE))) \u00b7 (CR + 4), 0).',
        'The low data rate optimisation bit is set automatically here whenever the symbol time exceeds 16 ms, which is the condition the data sheet gives and which applies at SF11 and SF12 on 125 kHz. It costs two bits of the spreading factor in the payload calculation and is not optional \u2014 without it the crystal drift over a long symbol loses the packet.',
        'The payload byte count is what goes on the radio, not what the application sends. A LoRaWAN frame adds 13 bytes of MAC header to the application payload before this calculation, so a 13-byte sensor reading is a 26-byte radio payload.',
        'Time on air is the preamble plus the payload. It does not include the receive windows that follow an uplink, the time the radio takes to start up, or any gap the duty cycle then forces.'],
      compute: function (v) {
        var tsym = Math.pow(2, v.sf) / (v.bw * 1000);
        var de = tsym > 0.016 ? 1 : 0;
        var tpre = (v.npre + 4.25) * tsym;
        var num = 8 * v.pl - 4 * v.sf + 28 + 16 * v.crcon - 20 * (1 - v.header);
        var den = 4 * (v.sf - 2 * de);
        var npay = 8 + Math.max(Math.ceil(num / den) * (v.cr + 4), 0);
        var tpay = npay * tsym, toa = tpre + tpay;
        return { out: [['Symbol time', tsym * 1000, 'ms'],
          ['Low data rate optimisation', de, ''],
          ['Preamble time', tpre * 1000, 'ms'],
          ['Payload symbols', npay, 'symbols'],
          ['Payload time', tpay * 1000, 'ms'],
          ['Time on air', toa * 1000, 'ms'],
          ['Effective bit rate over the whole packet', v.pl * 8 / toa, 'bit/s']],
          work: ['T_sym = 2^' + v.sf + ' / ' + v.bw + ' kHz = ' + r(tsym * 1000) + ' ms' + (de ? ', which is over 16 ms so the low data rate optimisation is on' : ''),
            'preamble = (' + v.npre + ' + 4.25) \u00d7 ' + r(tsym * 1000) + ' = ' + r(tpre * 1000) + ' ms',
            'payload symbols = 8 + ceil((8\u00d7' + v.pl + ' \u2212 4\u00d7' + v.sf + ' + 28 + 16\u00d7' + v.crcon + ' \u2212 20\u00d7' + (1 - v.header) +
              ') / ' + den + ') \u00d7 ' + (v.cr + 4) + ' = ' + npay,
            'time on air = ' + r(tpre * 1000) + ' + ' + r(tpay * 1000) + ' = ' + r(toa * 1000) + ' ms',
            'that is ' + r(v.pl * 8 / toa) + ' bit/s of payload, against a raw symbol rate of ' + r(1 / tsym) + ' symbols a second'] };
      },
      cases: [{ in: { bw: 125, cr: 1, crcon: 1, header: 1, npre: 8, pl: 13, sf: 7 }, expect: { 'Effective bit rate over the whole packet': 2244.4751381215474, 'Low data rate optimisation': 0, 'Payload symbols': 33, 'Payload time': 33.791999999999994, 'Preamble time': 12.544, 'Symbol time': 1.024, 'Time on air': 46.336 }, tol: 2.2444751381215476e-07 },
        { in: { bw: 125, cr: 1, crcon: 1, header: 1, npre: 8, pl: 51, sf: 12 }, expect: { 'Effective bit rate over the whole packet': 165.4640780730897, 'Low data rate optimisation': 1, 'Payload symbols': 63, 'Payload time': 2064.384, 'Preamble time': 401.408, 'Symbol time': 32.768, 'Time on air': 2465.792 }, tol: 2.465792e-07 },
        { in: { bw: 250, cr: 4, crcon: 1, header: 1, npre: 8, pl: 20, sf: 10 }, expect: { 'Effective bit rate over the whole packet': 648.3402489626556, 'Low data rate optimisation': 0, 'Payload symbols': 48, 'Payload time': 196.608, 'Preamble time': 50.176, 'Symbol time': 4.096, 'Time on air': 246.784 }, tol: 6.483402489626556e-08 }] },
    { id: 'icaa-lora-link', title: 'LoRa link budget and the range where the margin runs out', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('ptx', 'Transmitter output power', 'dBm', -20, 30, 14),
        I('gtx', 'Transmitting antenna gain', 'dBi', -10, 30, 2),
        I('lcab', 'Feeder and connector loss', 'dB', 0, 20, 0.5),
        I('grx', 'Receiving antenna gain', 'dBi', -10, 30, 3),
        I('d', 'Distance', 'km', 0.01, 200, 5, { gt: true }),
        I('fmhz', 'Frequency', 'MHz', 100, 3000, 868, { gt: true }),
        I('n', 'Path-loss exponent', '', 1.6, 5, 2.7, { gt: true }),
        I('sens', 'Receiver sensitivity', 'dBm', -160, -80, -137)],
      assumptions: ['Free-space path loss uses the standard form L = 32.44 + 20 log d(km) + 20 log f(MHz). It is a lower bound on the loss and nothing more: a real path over ground, through trees or between buildings loses more, and the path-loss exponent is how that is accounted for.',
        'The modelled loss is a log-distance model referenced to the free-space loss at one kilometre: L = L_fs(1 km) + 10 n log d(km). An exponent of 2 reproduces free space; 2.7 to 3.5 is typical of rural and suburban ground paths; 4 and above belongs indoors or in dense urban clutter. The exponent is a choice, not a measurement, and the result is only as good as that choice.',
        'Sensitivity depends on the spreading factor and bandwidth and comes from the radio data sheet. \u2212137 dBm is the SX1276 figure at SF12 and 125 kHz; at SF7 it is nearer \u2212123 dBm, which is 14 dB of link budget traded for roughly 64 times the data rate.',
        'No fade margin is subtracted. A link with 10 dB of margin on paper fails in rain, in leaf and when somebody parks a lorry in the Fresnel zone; 15 to 20 dB is the usual engineering allowance.',
        'Transmit power plus antenna gain is limited by regulation, not by this calculator. In the 868 MHz European band the limit is usually 14 dBm ERP, and exceeding it is an offence rather than an optimisation.'],
      compute: function (v) {
        var eirp = v.ptx + v.gtx - v.lcab;
        var fspl = 32.44 + 20 * Math.log10(v.d) + 20 * Math.log10(v.fmhz);
        var fspl1 = 32.44 + 20 * Math.log10(v.fmhz);
        var pl = fspl1 + 10 * v.n * Math.log10(v.d);
        var prx = eirp + v.grx - pl;
        var allowed = eirp + v.grx - v.sens;
        return { out: [['Effective radiated power', eirp, 'dBm'],
          ['Free-space path loss at this distance', fspl, 'dB'],
          ['Modelled path loss at this distance', pl, 'dB'],
          ['Received power', prx, 'dBm'],
          ['Link margin above sensitivity', prx - v.sens, 'dB'],
          ['Path loss the link can afford', allowed, 'dB'],
          ['Range where the margin reaches zero', Math.pow(10, (allowed - fspl1) / (10 * v.n)), 'km']],
          work: ['radiated power = ' + v.ptx + ' + ' + v.gtx + ' \u2212 ' + v.lcab + ' = ' + r(eirp) + ' dBm',
            'free space at ' + v.d + ' km and ' + v.fmhz + ' MHz = ' + r(fspl) + ' dB',
            'modelled with exponent ' + v.n + ': ' + r(fspl1) + ' dB at 1 km + 10 \u00d7 ' + v.n + ' \u00d7 log(' + v.d + ') = ' + r(pl) + ' dB',
            'received = ' + r(eirp) + ' + ' + v.grx + ' \u2212 ' + r(pl) + ' = ' + r(prx) + ' dBm, which is ' + r(prx - v.sens) + ' dB above sensitivity',
            'the margin reaches zero at ' + r(Math.pow(10, (allowed - fspl1) / (10 * v.n))) + ' km, before any allowance for fading'] };
      },
      cases: [{ in: { d: 5, fmhz: 868, grx: 3, gtx: 2, lcab: 0.5, n: 2.7, ptx: 14, sens: -137 }, expect: { 'Effective radiated power': 15.5, 'Free-space path loss at this distance': 105.18979459025022, 'Link margin above sensitivity': 45.41741537939765, 'Modelled path loss at this distance': 110.08258462060235, 'Path loss the link can afford': 155.5, 'Range where the margin reaches zero': 240.48971067615588, 'Received power': -91.58258462060235 }, tol: 2.404897106761559e-08 },
        { in: { d: 1, fmhz: 915, grx: 6, gtx: 0, lcab: 1.5, n: 2, ptx: 20, sens: -123 }, expect: { 'Effective radiated power': 18.5, 'Free-space path loss at this distance': 91.66842188132897, 'Link margin above sensitivity': 55.83157811867103, 'Modelled path loss at this distance': 91.66842188132897, 'Path loss the link can afford': 147.5, 'Range where the margin reaches zero': 618.8407530472713, 'Received power': -67.16842188132897 }, tol: 6.188407530472712e-08 },
        { in: { d: 15, fmhz: 433, grx: 2.15, gtx: 2.15, lcab: 0, n: 3.2, ptx: 14, sens: -148 }, expect: { 'Effective radiated power': 16.15, 'Free-space path loss at this distance': 108.69158310818094, 'Link margin above sensitivity': 43.495321783150885, 'Modelled path loss at this distance': 122.80467821684911, 'Path loss the link can afford': 166.3, 'Range where the margin reaches zero': 343.0204914194574, 'Received power': -104.50467821684911 }, tol: 3.4302049141945746e-08 }] },
    { id: 'icaa-lora-duty', title: 'Duty cycle: how often a node is allowed to speak', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('toa', 'Time on air of one message', 'ms', 1, 10000, 61.7, { gt: true }),
        I('dc', 'Duty cycle permitted in the band', '%', 0.01, 100, 1, { gt: true }),
        I('wanted', 'Messages wanted each hour', 'messages/h', 0, 100000, 200)],
      assumptions: ['A duty cycle limit is a regulatory limit on transmitter time in a sub-band, and in Europe it is enforced per sub-band rather than per device: 1 per cent in much of the 868 MHz band, 0.1 per cent in some parts of it and 10 per cent in others. The figure to use comes from the regional parameters for the band actually in use.',
        'The off-time after a transmission is the airtime multiplied by (100/duty \u2212 1). At 1 per cent, a 60 ms message buys roughly six seconds of silence in that sub-band before the next one is allowed.',
        'Downlinks count too, and they come out of the gateway\u2019s budget rather than the node\u2019s. A network that acknowledges every uplink will exhaust the gateway long before it exhausts the nodes.',
        'This is a legal ceiling, not a design target. A sensor network that sits at its duty cycle limit has no room to retry a lost message, and retries are the whole reason to have margin.'],
      compute: function (v) {
        var allowed = 3600 * v.dc / 100;
        var maxmsg = allowed / (v.toa / 1000);
        var used = v.wanted * v.toa / 1000;
        return { out: [['Airtime allowed each hour', allowed, 's'],
          ['Maximum messages each hour', maxmsg, 'messages/h'],
          ['Off-time required after one message', (v.toa / 1000) * (100 / v.dc - 1), 's'],
          ['Airtime used each hour at the requested rate', used, 's'],
          ['Duty cycle used', used / 3600 * 100, '%'],
          ['Messages still available each hour', maxmsg - v.wanted, 'messages/h']],
          work: ['allowed airtime = 3600 s \u00d7 ' + v.dc + ' / 100 = ' + r(allowed) + ' s each hour',
            'one message of ' + v.toa + ' ms, so at most ' + r(maxmsg) + ' messages an hour',
            'after each message the sub-band must be left alone for ' + r((v.toa / 1000) * (100 / v.dc - 1)) + ' s',
            v.wanted + ' messages an hour would use ' + r(used) + ' s, a duty cycle of ' + r(used / 3600 * 100) + ' per cent',
            used / 3600 * 100 > v.dc ? 'that is over the limit: reduce the rate, shorten the payload or use a faster spreading factor'
              : 'that is within the limit, with ' + r(maxmsg - v.wanted) + ' messages an hour still in hand'] };
      },
      cases: [{ in: { dc: 1, toa: 61.7, wanted: 200 }, expect: { 'Airtime allowed each hour': 36, 'Airtime used each hour at the requested rate': 12.34, 'Duty cycle used': 0.3427777777777778, 'Maximum messages each hour': 583.4683954619125, 'Messages still available each hour': 383.46839546191245, 'Off-time required after one message': 6.108300000000001 }, tol: 5.834683954619125e-08 },
        { in: { dc: 1, toa: 1482.8, wanted: 10 }, expect: { 'Airtime allowed each hour': 36, 'Airtime used each hour at the requested rate': 14.828, 'Duty cycle used': 0.4118888888888889, 'Maximum messages each hour': 24.278392230914488, 'Messages still available each hour': 14.278392230914488, 'Off-time required after one message': 146.7972 }, tol: 1.4679720000000001e-08 },
        { in: { dc: 10, toa: 102.7, wanted: 1000 }, expect: { 'Airtime allowed each hour': 360, 'Airtime used each hour at the requested rate': 102.7, 'Duty cycle used': 2.852777777777778, 'Maximum messages each hour': 3505.3554040895815, 'Messages still available each hour': 2505.3554040895815, 'Off-time required after one message': 0.9243 }, tol: 3.505355404089582e-07 }] },
    { id: 'icaa-plc-scan', title: 'PLC scan time and the worst case response to an input', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('kinstr', 'Program size', 'thousand instructions', 0.01, 1000, 2, { gt: true }),
        I('tinstr', 'Time for one instruction', '\u00b5s', 0.001, 100, 0.08, { gt: true }),
        I('io', 'Input and output image update', 'ms', 0, 1000, 1.2),
        I('comms', 'Communication and housekeeping slice', 'ms', 0, 1000, 0.5),
        I('filt', 'Input filter time', 'ms', 0, 1000, 3),
        I('outdelay', 'Output device operating time', 'ms', 0, 1000, 8)],
      assumptions: ['A PLC does not watch its inputs. It reads them all into an image at the start of the scan, runs the program against that frozen copy, writes the output image to the terminals at the end, and starts again. Everything below follows from that, and so does every surprise a beginner has with a PLC.',
        'The worst case response is the input filter, then up to two full scans, then the output device. Two scans because an input that changes just after the image was read waits a whole scan to be noticed and another to be acted on. One scan is the best case and nobody should design to it.',
        'The instruction time is a vendor figure for a particular mix of bit and word operations. Real programs with floating point, indirect addressing or string handling are much slower per instruction, and the figure to use is the one measured on the actual program.',
        'The output device operating time is mechanical for a relay \u2014 8 to 15 ms is typical \u2014 and almost nothing for a transistor output. Replacing a relay card with a transistor card is often the cheapest way to make a machine respond faster.',
        'None of this is a safety time. A guard that must stop a machine within a stated time needs a safety relay or a safety controller with a certified response time, which is a different device and a different calculation; clause 21 of the specification this academy follows says so, and so does IEC 62061.'],
      compute: function (v) {
        var logic = v.kinstr * 1000 * v.tinstr / 1000;
        var scan = logic + v.io + v.comms;
        return { out: [['Logic execution time', logic, 'ms'],
          ['Total scan time', scan, 'ms'],
          ['Scans each second', 1000 / scan, 'scans/s'],
          ['Worst-case response to an input change', v.filt + 2 * scan + v.outdelay, 'ms'],
          ['Shortest pulse certain to be seen', 2 * scan, 'ms'],
          ['Scan-to-scan uncertainty in the response', scan, 'ms']],
          work: ['logic = ' + v.kinstr + ' k instructions \u00d7 ' + v.tinstr + ' \u00b5s = ' + r(logic) + ' ms',
            'scan = logic + I/O ' + v.io + ' ms + housekeeping ' + v.comms + ' ms = ' + r(scan) + ' ms, or ' + r(1000 / scan) + ' scans a second',
            'worst case = filter ' + v.filt + ' + 2 scans ' + r(2 * scan) + ' + output ' + v.outdelay + ' = ' + r(v.filt + 2 * scan + v.outdelay) + ' ms',
            'a pulse shorter than ' + r(2 * scan) + ' ms can fall entirely between two reads of the input image and never be seen at all',
            'use a high-speed counter or an interrupt input for anything faster than that'] };
      },
      cases: [{ in: { comms: 0.5, filt: 3, io: 1.2, kinstr: 2, outdelay: 8, tinstr: 0.08 }, expect: { 'Logic execution time': 0.16, 'Scan-to-scan uncertainty in the response': 1.8599999999999999, 'Scans each second': 537.6344086021505, 'Shortest pulse certain to be seen': 3.7199999999999998, 'Total scan time': 1.8599999999999999, 'Worst-case response to an input change': 14.719999999999999 }, tol: 5.3763440860215054e-08 },
        { in: { comms: 1.5, filt: 0.5, io: 2, kinstr: 10, outdelay: 0.2, tinstr: 0.04 }, expect: { 'Logic execution time': 0.4, 'Scan-to-scan uncertainty in the response': 3.9, 'Scans each second': 256.4102564102564, 'Shortest pulse certain to be seen': 7.8, 'Total scan time': 3.9, 'Worst-case response to an input change': 8.5 }, tol: 2.5641025641025643e-08 },
        { in: { comms: 0.1, filt: 10, io: 0.4, kinstr: 0.5, outdelay: 15, tinstr: 0.15 }, expect: { 'Logic execution time': 0.075, 'Scan-to-scan uncertainty in the response': 0.5750000000000001, 'Scans each second': 1739.1304347826085, 'Shortest pulse certain to be seen': 1.1500000000000001, 'Total scan time': 0.5750000000000001, 'Worst-case response to an input change': 26.15 }, tol: 1.7391304347826085e-07 }] },
    { id: 'icaa-plc-timer', title: 'Timer resolution, counter rate and when the scan is the limit', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('preset', 'Timer preset', 'ms', 1, 1e7, 5000, { gt: true }),
        I('timebase', 'Timer time base', 'ms', 1, 1000, 10, { choices: [[1, '1 ms'], [10, '10 ms'], [100, '100 ms'], [1000, '1 s']] }),
        I('scan', 'Scan time', 'ms', 0.05, 1000, 2.1, { gt: true }),
        I('rate', 'Pulse rate at the counter input', 'pulses/s', 0.01, 1e6, 200, { gt: true }),
        I('limit', 'Counter preset or limit', 'counts', 1, 1e9, 10000, { integer: true })],
      assumptions: ['A timer in a PLC is a counter of time base ticks tested once per scan. The error is therefore the time base plus up to one scan, and it is one-sided: a timer never finishes early, it finishes late.',
        'A counter instruction in the ladder counts transitions seen between one read of the input image and the next, so it can see at most one pulse per scan. The Nyquist-style limit used here is half that, because a pulse needs a low scan and a high scan to be a transition: the highest reliable rate is one pulse per two scans.',
        'High-speed counter modules exist precisely because of this limit. They count in hardware and are read by the program, which is why they handle tens or hundreds of kilohertz while the ladder cannot manage two hundred.',
        'The lost-pulse figure is what is thrown away at the stated rate, and a lost pulse in a totaliser is permanent. A flow meter wired to an ordinary input and a conveyor product counter are the two places this is most often found after the fact.'],
      compute: function (v) {
        var worst = v.timebase + v.scan, maxrate = 1000 / (2 * v.scan);
        return { out: [['Quantisation step', v.timebase, 'ms'],
          ['Worst-case timing error', worst, 'ms'],
          ['Worst-case error as a percentage of the preset', worst / v.preset * 100, '%'],
          ['Highest pulse rate the scan can count', maxrate, 'pulses/s'],
          ['Pulses lost each second at the stated rate', Math.max(0, v.rate - maxrate), 'pulses/s'],
          ['Time for the counter to reach its limit', v.limit / v.rate, 's']],
          work: ['the timer ticks every ' + v.timebase + ' ms and is tested once every ' + v.scan + ' ms scan',
            'worst-case error = ' + v.timebase + ' + ' + v.scan + ' = ' + r(worst) + ' ms, which is ' + r(worst / v.preset * 100) + ' per cent of a ' + v.preset + ' ms preset',
            'the scan can see at most one pulse every two scans: ' + r(maxrate) + ' pulses a second',
            v.rate > maxrate ? 'at ' + v.rate + ' pulses a second this loses ' + r(v.rate - maxrate) + ' pulses every second \u2014 it needs a high-speed counter'
              : 'at ' + v.rate + ' pulses a second the ladder can keep up, with ' + r(maxrate - v.rate) + ' pulses a second of margin',
            'the counter reaches ' + v.limit + ' counts after ' + r(v.limit / v.rate) + ' s at this rate'] };
      },
      cases: [{ in: { limit: 10000, preset: 5000, rate: 200, scan: 2.1, timebase: 10 }, expect: { 'Highest pulse rate the scan can count': 238.09523809523807, 'Pulses lost each second at the stated rate': 0, 'Quantisation step': 10, 'Time for the counter to reach its limit': 50, 'Worst-case error as a percentage of the preset': 0.242, 'Worst-case timing error': 12.1 }, tol: 2.3809523809523807e-08 },
        { in: { limit: 32767, preset: 100, rate: 500, scan: 0.8, timebase: 1 }, expect: { 'Highest pulse rate the scan can count': 625, 'Pulses lost each second at the stated rate': 0, 'Quantisation step': 1, 'Time for the counter to reach its limit': 65.534, 'Worst-case error as a percentage of the preset': 1.8000000000000003, 'Worst-case timing error': 1.8 }, tol: 6.25e-08 },
        { in: { limit: 1000, preset: 60000, rate: 50, scan: 12, timebase: 100 }, expect: { 'Highest pulse rate the scan can count': 41.666666666666664, 'Pulses lost each second at the stated rate': 8.333333333333336, 'Quantisation step': 100, 'Time for the counter to reach its limit': 20, 'Worst-case error as a percentage of the preset': 0.18666666666666668, 'Worst-case timing error': 112 }, tol: 1.1200000000000001e-08 }] },
    { id: 'icaa-pid', title: 'PID: Ziegler\u2013Nichols gains and one scan of the velocity form', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('ku', 'Ultimate gain found by the closed-loop test', '', 0.01, 1000, 4, { gt: true }),
        I('tu', 'Ultimate period of the oscillation', 's', 0.01, 10000, 12, { gt: true }),
        I('ts', 'Loop sample time', 's', 0.001, 1000, 0.5, { gt: true }),
        I('e0', 'Error now', 'units', -1e6, 1e6, 2),
        I('e1', 'Error one scan ago', 'units', -1e6, 1e6, 2.6),
        I('e2', 'Error two scans ago', 'units', -1e6, 1e6, 3),
        I('uprev', 'Output last scan', '%', -1000, 1000, 40)],
      assumptions: ['The gains are the classic Ziegler\u2013Nichols closed-loop rule for a PID controller: Kp = 0.6 Ku, Ti = 0.5 Tu, Td = 0.125 Tu, from their 1942 paper. The rule is a starting point that is known to be aggressive \u2014 it aims at roughly quarter-amplitude decay, which most process operators consider too oscillatory \u2014 and it is normally detuned from there.',
        'Finding Ku means raising the proportional gain of a P-only loop until it oscillates steadily, which puts the plant on the edge of instability on purpose. On anything that can hurt somebody or damage itself, use a relay test or an open-loop step test instead.',
        'The velocity form computes the change in output rather than the output itself: \u0394u = Kp[(e \u2212 e\u2081) + (Ts/Ti)e + (Td/Ts)(e \u2212 2e\u2081 + e\u2082)]. It is the form used in PLCs because it cannot wind up \u2014 there is no accumulated integral to run away \u2014 and because it transfers bumplessly between manual and automatic.',
        'The sample time must be short compared with the process. A rule of thumb is ten to twenty samples per time constant; sampling too slowly makes the derivative term meaningless and the integral term unstable.',
        'The derivative term here acts on the error, so a step change in setpoint produces a derivative kick. Acting on the measurement instead removes it, and almost every industrial implementation does that.'],
      compute: function (v) {
        var kp = 0.6 * v.ku, ti = 0.5 * v.tu, td = 0.125 * v.tu;
        var du = kp * ((v.e0 - v.e1) + v.ts / ti * v.e0 + td / v.ts * (v.e0 - 2 * v.e1 + v.e2));
        return { out: [['Proportional gain', kp, ''],
          ['Integral time', ti, 's'],
          ['Derivative time', td, 's'],
          ['Integral gain', kp / ti, '1/s'],
          ['Derivative gain', kp * td, 's'],
          ['Change in output this scan', du, '%'],
          ['New output', v.uprev + du, '%']],
          work: ['Ziegler\u2013Nichols closed loop: Kp = 0.6 \u00d7 ' + v.ku + ' = ' + r(kp) + ', Ti = 0.5 \u00d7 ' + v.tu + ' = ' + r(ti) + ' s, Td = 0.125 \u00d7 ' + v.tu + ' = ' + r(td) + ' s',
            'proportional part = (' + v.e0 + ' \u2212 ' + v.e1 + ') = ' + r(v.e0 - v.e1),
            'integral part = Ts/Ti \u00b7 e = ' + v.ts + '/' + r(ti) + ' \u00d7 ' + v.e0 + ' = ' + r(v.ts / ti * v.e0),
            'derivative part = Td/Ts \u00b7 (e \u2212 2e\u2081 + e\u2082) = ' + r(td / v.ts) + ' \u00d7 ' + r(v.e0 - 2 * v.e1 + v.e2) + ' = ' + r(td / v.ts * (v.e0 - 2 * v.e1 + v.e2)),
            '\u0394u = ' + r(kp) + ' \u00d7 (' + r(v.e0 - v.e1) + ' + ' + r(v.ts / ti * v.e0) + ' + ' + r(td / v.ts * (v.e0 - 2 * v.e1 + v.e2)) + ') = ' + r(du) + ' per cent',
            'new output = ' + v.uprev + ' + ' + r(du) + ' = ' + r(v.uprev + du) + ' per cent'] };
      },
      cases: [{ in: { e0: 2, e1: 2.6, e2: 3, ku: 4, ts: 0.5, tu: 12, uprev: 40 }, expect: { 'Change in output this scan': -2.4800000000000018, 'Derivative gain': 3.5999999999999996, 'Derivative time': 1.5, 'Integral gain': 0.39999999999999997, 'Integral time': 6, 'New output': 37.519999999999996, 'Proportional gain': 2.4 }, tol: 3.7519999999999995e-09 },
        { in: { e0: -0.4, e1: -0.2, e2: 0.1, ku: 1.8, ts: 1, tu: 40, uprev: 62.5 }, expect: { 'Change in output this scan': 0.3024, 'Derivative gain': 5.4, 'Derivative time': 5, 'Integral gain': 0.054000000000000006, 'Integral time': 20, 'New output': 62.8024, 'Proportional gain': 1.08 }, tol: 6.28024e-09 },
        { in: { e0: 0.05, e1: 0.05, e2: 0.05, ku: 9, ts: 0.1, tu: 3.2, uprev: 10 }, expect: { 'Change in output this scan': 0.016874999999999998, 'Derivative gain': 2.1599999999999997, 'Derivative time': 0.4, 'Integral gain': 3.3749999999999996, 'Integral time': 1.6, 'New output': 10.016875, 'Proportional gain': 5.3999999999999995 }, tol: 1.0016875000000001e-09 }] },
    { id: 'icaa-encoder', title: 'Incremental encoder: counts, frequency and resolution', version: '1.0.0', group: 'Industrial communication and PLC (ICAA)',
      inputs: [I('ppr', 'Pulses per revolution on one channel', 'PPR', 1, 100000, 1024, { integer: true }),
        I('quad', 'Decoding', '', 1, 4, 4, { choices: [[1, 'One edge (×1)'], [2, 'Two edges (×2)'], [4, 'Four edges (×4, full quadrature)']] }),
        I('rpm', 'Shaft speed', 'rpm', 0.01, 100000, 1500, { gt: true }),
        I('bits', 'Counter width', 'bits', 8, 32, 16, { integer: true }),
        I('gear', 'Gear ratio between encoder and wheel', '', 0.01, 1000, 1, { gt: true }),
        I('dia', 'Wheel or roller diameter', 'mm', 1, 5000, 200, { gt: true })],
      assumptions: ['A quadrature encoder gives two channels ninety degrees apart. Counting one edge of one channel gives PPR counts a revolution; counting every edge of both gives four times as many and is the only decoding that also gives direction unambiguously at a standstill.',
        'The count frequency is what the counter input has to keep up with, and it is the number that decides whether an ordinary PLC input will do or a high-speed counter module is needed. At 1024 PPR and 1500 rpm in full quadrature it is over 100 kHz, which no ladder program can count.',
        'Linear resolution assumes the wheel does not slip and its diameter is the effective rolling diameter under load, which is smaller than the free diameter for anything with a tyre on it. Odometry built on this assumption drifts, and that drift is systematic rather than random.',
        'The wrap time is how long the counter takes to overflow from zero at this speed. A 16-bit counter at 100 kHz wraps in under a second, so the program must either read it faster than that or let the hardware handle the overflow.'],
      compute: function (v) {
        var cpr = v.ppr * v.quad, freq = cpr * v.rpm / 60, circ = Math.PI * v.dia / 1000;
        return { out: [['Counts per revolution', cpr, 'counts'],
          ['Count frequency at this speed', freq, 'Hz'],
          ['Angular resolution', 360 / cpr, '\u00b0'],
          ['Linear resolution at the wheel', circ / cpr * 1000 / v.gear, 'mm'],
          ['Wheel speed', circ * v.rpm / 60 / v.gear, 'm/s'],
          ['Time for the counter to wrap', Math.pow(2, v.bits) / freq, 's']],
          work: ['counts per revolution = ' + v.ppr + ' \u00d7 ' + v.quad + ' = ' + cpr,
            'frequency = ' + cpr + ' \u00d7 ' + v.rpm + ' / 60 = ' + r(freq) + ' Hz',
            'angular resolution = 360 / ' + cpr + ' = ' + r(360 / cpr) + '\u00b0',
            'wheel circumference = \u03c0 \u00d7 ' + v.dia + ' mm = ' + r(circ * 1000) + ' mm; through a ratio of ' + v.gear +
              ' that is ' + r(circ / cpr * 1000 / v.gear) + ' mm per count',
            'a ' + v.bits + '-bit counter wraps after ' + r(Math.pow(2, v.bits) / freq) + ' s at this speed',
            freq > 10000 ? 'at this frequency the input must be a hardware counter, not a ladder instruction' :
              'this frequency is low enough for an ordinary input if the scan time allows it'] };
      },
      cases: [{ in: { bits: 16, dia: 200, gear: 1, ppr: 1024, quad: 4, rpm: 1500 }, expect: { 'Angular resolution': 0.087890625, 'Count frequency at this speed': 102400, 'Counts per revolution': 4096, 'Linear resolution at the wheel': 0.15339807878856412, 'Time for the counter to wrap': 0.64, 'Wheel speed': 15.707963267948966 }, tol: 1.024e-05 },
        { in: { bits: 32, dia: 500, gear: 20, ppr: 100, quad: 2, rpm: 60 }, expect: { 'Angular resolution': 1.8, 'Count frequency at this speed': 200, 'Counts per revolution': 200, 'Linear resolution at the wheel': 0.3926990816987242, 'Time for the counter to wrap': 21474836.48, 'Wheel speed': 0.07853981633974481 }, tol: 0.002147483648 },
        { in: { bits: 16, dia: 80, gear: 5, ppr: 2500, quad: 4, rpm: 3000 }, expect: { 'Angular resolution': 0.036, 'Count frequency at this speed': 500000, 'Counts per revolution': 10000, 'Linear resolution at the wheel': 0.005026548245743669, 'Time for the counter to wrap': 0.131072, 'Wheel speed': 2.513274122871835 }, tol: 5e-05 }] },
    /* ---------------------------------------------------------------------------------------
       Agricultural product manufacturing (APGMA). Clause 8.5 of APGMA-SRS-001 asks for
       "formula calculators for safe educational calculations", and that word safe decides what
       is here. Every calculator below is arithmetic on quantities a learner can read off a
       label, a certificate of analysis, a nozzle chart or a pond: dilution, assay, settling,
       emulsifier balance, residue decline, hazard banding, mass balance, inclusion rate,
       accelerated storage and pond dosing. None of them is a recipe. None of them tells anyone
       what to mix, what to synthesise or what to apply to a crop, an animal or a water body;
       they tell a learner what a stated number means and whether a stated number is consistent
       with the others beside it.

       Every reference case below was computed by an independent Python implementation written
       from the formula rather than from this code, and the test suite checks this code against
       those cases on every run. --------------------------------------------------------- */
    { id: 'apgma-dilution', title: 'Spray mix arithmetic: product per hectare, per tank, and the concentration in the tank', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('ai', 'Active ingredient in the product, as stated on the label', 'g/L', 0, 1000, 480, { gt: true }),
        I('rate', 'Target application rate of active ingredient', 'g/ha', 0, 100000, 960, { gt: true }),
        I('vol', 'Spray volume', 'L/ha', 0, 5000, 200, { gt: true }),
        I('tank', 'Tank capacity', 'L', 0, 20000, 600, { gt: true })],
      assumptions: ['This is arithmetic, not a recommendation. The rate of active ingredient for any product on any crop is set by the approved label for that product in that country, and the label is a legal instrument. Putting a number into this calculator does not make it an authorised rate.',
        'The label states active ingredient either as grams per litre (a liquid) or as per cent by mass (a solid or a suspension). This calculator takes grams per litre; use the active-ingredient loading calculator first to convert a per-cent label.',
        'Spray volume per hectare is a property of the sprayer and the nozzles, not of the product. The concentration in the tank follows from the two together, which is why the same product at the same rate can be five times more concentrated in the tank on a low-volume sprayer.',
        'No allowance is made for the volume the product itself adds to the tank. For a product added at a few litres per hundred that is a fraction of a per cent and is ignored here; for a high-volume adjuvant it is not, and the tank should be filled to the mark after the product goes in rather than before.'],
      compute: function (v) {
        var prodHa = v.rate / v.ai;
        var haTank = v.tank / v.vol;
        var prodTank = prodHa * haTank;
        var gPerL = v.rate / v.vol;
        return { out: [['Product per hectare', prodHa, 'L/ha'],
          ['Area one tank covers', haTank, 'ha'],
          ['Product per tank', prodTank, 'L'],
          ['Active ingredient concentration in the tank', gPerL, 'g/L'],
          ['Concentration in the tank as per cent mass per volume', gPerL / 10, '% w/v'],
          ['Dilution of the product in the tank', v.tank / prodTank, '× by volume']],
          work: ['product per hectare = rate / loading = ' + v.rate + ' g/ha ÷ ' + v.ai + ' g/L = ' + r(prodHa) + ' L/ha',
            'area per tank = tank / spray volume = ' + v.tank + ' L ÷ ' + v.vol + ' L/ha = ' + r(haTank) + ' ha',
            'product per tank = ' + r(prodHa) + ' L/ha × ' + r(haTank) + ' ha = ' + r(prodTank) + ' L',
            'concentration = rate / spray volume = ' + v.rate + ' ÷ ' + v.vol + ' = ' + r(gPerL) + ' g/L = ' + r(gPerL / 10) + ' % w/v',
            'the product is diluted ' + r(v.tank / prodTank) + ' times by volume in the tank'] };
      },
      cases: [{ in: { ai: 480, rate: 960, tank: 600, vol: 200 }, expect: { 'Active ingredient concentration in the tank': 4.8, 'Area one tank covers': 3, 'Concentration in the tank as per cent mass per volume': 0.48, 'Dilution of the product in the tank': 100, 'Product per hectare': 2, 'Product per tank': 6 }, tol: 1.0000000000000001e-07 },
        { in: { ai: 250, rate: 500, tank: 1000, vol: 100 }, expect: { 'Active ingredient concentration in the tank': 5, 'Area one tank covers': 10, 'Concentration in the tank as per cent mass per volume': 0.5, 'Dilution of the product in the tank': 50, 'Product per hectare': 2, 'Product per tank': 20 }, tol: 5.0000000000000004e-08 },
        { in: { ai: 100, rate: 75, tank: 400, vol: 300 }, expect: { 'Active ingredient concentration in the tank': 0.25, 'Area one tank covers': 1.3333333333333333, 'Concentration in the tank as per cent mass per volume': 0.025, 'Dilution of the product in the tank': 400, 'Product per hectare': 0.75, 'Product per tank': 1 }, tol: 4.0000000000000003e-07 }] },

    { id: 'apgma-ai-loading', title: 'Active ingredient loading: per cent by mass, grams per litre, and what a kilogram of product contains', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('pct', 'Active ingredient content', '% w/w', 0, 100, 48, { gt: true }),
        I('dens', 'Density of the formulation at 20 °C', 'g/mL', 0, 3, 1.1, { gt: true }),
        I('mass', 'Mass of product in hand', 'kg', 0, 100000, 20, { gt: true })],
      assumptions: ['Per cent by mass and grams per litre are not interchangeable without the density. A 48 per cent product at 1.10 g/mL holds 528 g of active ingredient per litre; the same 48 per cent at 0.95 g/mL holds 456. Reading one as the other is one of the commonest arithmetic errors in this field.',
        'Density is temperature dependent and the label figure is quoted at a stated temperature, usually 20 °C. A warm drum in a shed in summer is less dense than the label says, so a volumetric measure of it carries less active ingredient than the label arithmetic implies.',
        'Per cent by mass on a label refers to the pure active ingredient, not to the technical material that supplied it. A certificate of analysis for the technical material states its own purity, and the two figures are multiplied, not confused.',
        'Nothing here says what the active ingredient is or how it got into the formulation. This calculator converts between the three ways a label can state a quantity.'],
      compute: function (v) {
        var gPerL = v.pct / 100 * v.dens * 1000;
        var aiMass = v.pct / 100 * v.mass;
        var litres = v.mass / v.dens;
        return { out: [['Active ingredient per litre of product', gPerL, 'g/L'],
          ['Active ingredient in the stated mass', aiMass, 'kg'],
          ['Volume of the stated mass', litres, 'L'],
          ['Product needed to supply one kilogram of active ingredient', 100 / v.pct, 'kg'],
          ['Content expressed as per cent mass per volume', v.pct * v.dens, '% w/v']],
          work: ['g/L = % w/w ÷ 100 × density × 1000 = ' + v.pct + ' ÷ 100 × ' + v.dens + ' × 1000 = ' + r(gPerL) + ' g/L',
            'active ingredient in ' + v.mass + ' kg = ' + v.pct + ' % × ' + v.mass + ' kg = ' + r(aiMass) + ' kg',
            'volume = mass / density = ' + v.mass + ' kg ÷ ' + v.dens + ' kg/L = ' + r(litres) + ' L',
            'to supply 1 kg of active ingredient takes 100 / ' + v.pct + ' = ' + r(100 / v.pct) + ' kg of product',
            '% w/v = % w/w × density = ' + r(v.pct * v.dens) + ' % w/v'] };
      },
      cases: [{ in: { dens: 1.1, mass: 20, pct: 48 }, expect: { 'Active ingredient in the stated mass': 9.6, 'Active ingredient per litre of product': 528, 'Content expressed as per cent mass per volume': 52.800000000000004, 'Product needed to supply one kilogram of active ingredient': 2.0833333333333335, 'Volume of the stated mass': 18.18181818181818 }, tol: 5.280000000000001e-07 },
        { in: { dens: 0.95, mass: 5, pct: 25 }, expect: { 'Active ingredient in the stated mass': 1.25, 'Active ingredient per litre of product': 237.5, 'Content expressed as per cent mass per volume': 23.75, 'Product needed to supply one kilogram of active ingredient': 4, 'Volume of the stated mass': 5.2631578947368425 }, tol: 2.375e-07 },
        { in: { dens: 1, mass: 1, pct: 80 }, expect: { 'Active ingredient in the stated mass': 0.8, 'Active ingredient per litre of product': 800, 'Content expressed as per cent mass per volume': 80, 'Product needed to supply one kilogram of active ingredient': 1.25, 'Volume of the stated mass': 1 }, tol: 8.000000000000001e-07 }] },

    { id: 'apgma-stokes', title: 'Suspension stability: Stokes settling of a dispersed particle', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('d', 'Particle diameter', 'µm', 0, 1000, 3, { gt: true }),
        I('rhoP', 'Particle density', 'g/cm³', 0, 20, 1.5, { gt: true }),
        I('rhoL', 'Continuous phase density', 'g/cm³', 0, 20, 1.05, { gt: true }),
        I('eta', 'Continuous phase viscosity', 'mPa·s', 0, 100000, 300, { gt: true }),
        I('h', 'Height of the column the particle must fall', 'mm', 0, 10000, 100, { gt: true }),
        I('years', 'Shelf life the formulation has to survive', 'years', 0, 20, 2, { gt: true })],
      assumptions: ['Stokes law applies to a single rigid sphere falling slowly and alone in a continuous fluid. A real suspension concentrate is crowded, the particles are not spheres, and they interact; the real settling rate of a crowded suspension is slower than this, often by a large factor. The value of the calculation is that it shows what the particle size and the viscosity are doing, not that it predicts a shelf.',
        'The viscosity used must be the viscosity the particle actually experiences. A formulation thickened with a structuring agent is strongly shear-thinning: it is thin while it is being poured and very thick at rest, and the resting viscosity, measured at low shear, is the one that governs settling. Using a pouring viscosity here gives an answer that is wrong by orders of magnitude.',
        'A suspension that settles is not necessarily a failed suspension. Settling that redisperses with a few inversions is normal and is specified as such; what fails is a sediment that cakes. Nothing in this arithmetic distinguishes the two, which is why the test for it is a real storage test and not a calculation.',
        'Gravity is taken as 9.80665 m/s². The inverse answer is the diameter whose Stokes velocity would just carry it the stated height in the stated time, and it is a useful target for a mill rather than a specification.'],
      compute: function (v) {
        var g = 9.80665;
        var dm = v.d * 1e-6, drho = (v.rhoP - v.rhoL) * 1000, eta = v.eta / 1000;
        var vel = dm * dm * drho * g / (18 * eta);
        var secs = v.years * 365.25 * 24 * 3600;
        var dTarget = Math.sqrt(18 * eta * (v.h / 1000) / (drho * g * secs)) * 1e6;
        return { out: [['Settling velocity', vel * 1e6, 'µm/s'],
          ['Settling velocity per day', vel * 86400 * 1000, 'mm/day'],
          ['Time to fall the stated height', v.h / 1000 / vel / 86400, 'days'],
          ['Time to fall the stated height, in years', v.h / 1000 / vel / (365.25 * 86400), 'years'],
          ['Largest particle that stays suspended for the stated shelf life', dTarget, 'µm'],
          ['Reynolds number of the falling particle', (v.rhoL * 1000) * vel * dm / eta, '–']],
          work: ['v = d² (ρp − ρl) g / (18 η)',
            'd = ' + v.d + ' µm = ' + dm.toExponential(3) + ' m; Δρ = (' + v.rhoP + ' − ' + v.rhoL + ') × 1000 = ' + r(drho) + ' kg/m³; η = ' + v.eta + ' mPa·s = ' + r(eta) + ' Pa·s',
            'v = ' + vel.toExponential(4) + ' m/s = ' + r(vel * 1e6) + ' µm/s = ' + r(vel * 86400 * 1000) + ' mm/day',
            'time to fall ' + v.h + ' mm = ' + r(v.h / 1000 / vel / 86400) + ' days',
            'inverting for ' + v.years + ' years: d = √(18 η h / (Δρ g t)) = ' + r(dTarget) + ' µm',
            'Re = ρl v d / η = ' + ((v.rhoL * 1000) * vel * dm / eta).toExponential(3) + ', and Stokes law needs this well below 1'] };
      },
      cases: [{ in: { d: 3, eta: 300, h: 100, rhoL: 1.05, rhoP: 1.5, years: 2 }, expect: { 'Largest particle that stays suspended for the stated shelf life': 1.3923977212470646, 'Reynolds number of the falling particle': 7.722736875e-11, 'Settling velocity': 0.0073549875, 'Settling velocity per day': 0.63547092, 'Time to fall the stated height': 157.36361311387782, 'Time to fall the stated height, in years': 0.43083809202978185 }, tol: 1.5736361311387784e-07 },
        { in: { d: 10, eta: 1, h: 50, rhoL: 1, rhoP: 2, years: 1 }, expect: { 'Largest particle that stays suspended for the stated shelf life': 0.05392733185687039, 'Reynolds number of the falling particle': 0.0005448138888888887, 'Settling velocity': 54.48138888888887, 'Settling velocity per day': 4707.191999999999, 'Time to fall the stated height': 0.010622043885186757, 'Time to fall the stated height, in years': 2.9081571212010284e-05 }, tol: 4.707191999999999e-06 }] },

    { id: 'apgma-hlb', title: 'Emulsifier balance: blend HLB against the required HLB of the oil phase', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('hlbA', 'HLB of surfactant A, the more hydrophilic one', '–', 0, 40, 16.7, { gt: true }),
        I('hlbB', 'HLB of surfactant B, the more lipophilic one', '–', 0, 40, 4.3, { gt: true }),
        I('fracA', 'Proportion of A in the surfactant blend', '% by mass', 0, 100, 50),
        I('req', 'Required HLB of the oil phase', '–', 0, 40, 11, { gt: true }),
        I('oil', 'Oil phase in the emulsion', '% by mass', 0, 100, 30, { gt: true }),
        I('sysPct', 'Total surfactant in the emulsion', '% by mass', 0, 50, 6, { gt: true })],
      assumptions: ['HLB is an empirical index, not a physical constant. It was devised for non-ionic surfactants and it says nothing about ionic ones, nothing about the temperature at which an emulsion inverts, and nothing about whether the emulsifier is chemically compatible with what it has to emulsify. It narrows a search; it does not finish one.',
        'The blend rule used here is the ordinary mass-weighted mean. It holds reasonably for two non-ionic surfactants of the same chemical family and less well across families.',
        'The required HLB of an oil phase is itself an experimental number, found by emulsifying that oil with a series of blends and seeing which is most stable. A required HLB quoted in a table is a starting point for that experiment.',
        'Matching the HLB does not produce a stable emulsion on its own. Droplet size, the energy put in during emulsification, the electrolyte in the water phase and the storage temperature all matter more in practice than the last unit of HLB.'],
      compute: function (v) {
        var fa = v.fracA / 100;
        var blend = fa * v.hlbA + (1 - fa) * v.hlbB;
        var same = v.hlbA === v.hlbB;
        var need = same ? 0 : (v.req - v.hlbB) / (v.hlbA - v.hlbB) * 100;
        var surf = v.sysPct;
        return { out: [['HLB of the blend as mixed', blend, '–'],
          ['Difference from the required HLB', blend - v.req, '–'],
          ['Proportion of A that would meet the required HLB', need, '% by mass'],
          ['Surfactant A in the finished emulsion', surf * need / 100, '% by mass'],
          ['Surfactant B in the finished emulsion', surf * (100 - need) / 100, '% by mass'],
          ['Surfactant per unit of oil', surf / v.oil, 'kg per kg']],
          work: ['HLB of a blend = Σ (mass fraction × HLB) = ' + v.fracA + ' % × ' + v.hlbA + ' + ' + r(100 - v.fracA) + ' % × ' + v.hlbB + ' = ' + r(blend),
            'required HLB = ' + v.req + ', so the blend as mixed is ' + r(blend - v.req) + ' away from it',
            same ? 'both surfactants have the same HLB of ' + v.hlbA + ', so no proportion of them reaches any other value and the figure below is reported as zero rather than as a blend that does not exist'
              : 'to hit the requirement: fraction of A = (req − HLB_B) / (HLB_A − HLB_B) = (' + v.req + ' − ' + v.hlbB + ') / (' + v.hlbA + ' − ' + v.hlbB + ') = ' + r(need) + ' %',
            'at ' + v.sysPct + ' % total surfactant that is ' + r(surf * need / 100) + ' % A and ' + r(surf * (100 - need) / 100) + ' % B in the finished emulsion',
            'surfactant to oil ratio = ' + v.sysPct + ' / ' + v.oil + ' = ' + r(surf / v.oil) + ' kg per kg of oil'] };
      },
      cases: [{ in: { fracA: 50, hlbA: 16.7, hlbB: 4.3, oil: 30, req: 11, sysPct: 6 }, expect: { 'Difference from the required HLB': -0.5, 'HLB of the blend as mixed': 10.5, 'Proportion of A that would meet the required HLB': 54.032258064516135, 'Surfactant A in the finished emulsion': 3.2419354838709684, 'Surfactant B in the finished emulsion': 2.7580645161290316, 'Surfactant per unit of oil': 0.2 }, tol: 5.403225806451614e-08 },
        { in: { fracA: 70, hlbA: 15, hlbB: 5, oil: 40, req: 12, sysPct: 8 }, expect: { 'Difference from the required HLB': 0, 'HLB of the blend as mixed': 12, 'Proportion of A that would meet the required HLB': 70, 'Surfactant A in the finished emulsion': 5.6, 'Surfactant B in the finished emulsion': 2.4, 'Surfactant per unit of oil': 0.2 }, tol: 7e-08 },
        { in: { fracA: 50, hlbA: 10, hlbB: 10, oil: 20, req: 12, sysPct: 5 }, expect: { 'Difference from the required HLB': -2, 'HLB of the blend as mixed': 10, 'Proportion of A that would meet the required HLB': 0, 'Surfactant A in the finished emulsion': 0, 'Surfactant B in the finished emulsion': 5, 'Surfactant per unit of oil': 0.25 }, tol: 1e-08 }] },

    { id: 'apgma-sprayer', title: 'Sprayer output: nozzle flow, boom width, ground speed and litres per hectare', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('q', 'Flow from one nozzle at the working pressure', 'L/min', 0, 50, 0.8, { gt: true }),
        I('n', 'Number of nozzles on the boom', '–', 1, 200, 24, { integer: true }),
        I('spacing', 'Nozzle spacing', 'cm', 0, 500, 50, { gt: true }),
        I('speed', 'Ground speed', 'km/h', 0, 50, 8, { gt: true }),
        I('tank', 'Tank capacity', 'L', 0, 20000, 600, { gt: true })],
      assumptions: ['The relation is geometric: a sprayer lays down a volume per unit area equal to the flow divided by the area covered in the same time. The constant 600 in the usual form comes from the unit conversion between litres per minute, metres, kilometres per hour and hectares, and nothing else.',
        'Nozzle flow depends on pressure as roughly the square root of it, so a 20 per cent change in pressure moves the flow by about 10 per cent. Changing pressure is a poor way to change the application rate; changing nozzles or speed is the right way.',
        'The flow figure must come from a nozzle chart at the working pressure, or better from catching and measuring the output of each nozzle. A nozzle worn 10 per cent above its nominal flow is invisible on the boom and delivers 10 per cent more than the calculation says.',
        'This calculates what the sprayer delivers. Whether that volume is appropriate for the target, and what may legally be put in the tank, are decided by the approved label and by the agronomy, not here.'],
      compute: function (v) {
        var width = v.n * v.spacing / 100;
        var total = v.q * v.n;
        var lha = v.q * 600 / (v.speed * (v.spacing / 100));
        var haH = width * v.speed / 10;
        return { out: [['Boom width', width, 'm'],
          ['Total flow', total, 'L/min'],
          ['Application volume', lha, 'L/ha'],
          ['Work rate', haH, 'ha/h'],
          ['Time to empty the tank', v.tank / total, 'min'],
          ['Area covered by one tank', v.tank / lha, 'ha']],
          work: ['boom width = nozzles × spacing = ' + v.n + ' × ' + v.spacing + ' cm = ' + r(width) + ' m',
            'total flow = ' + v.q + ' L/min × ' + v.n + ' = ' + r(total) + ' L/min',
            'L/ha = nozzle flow × 600 / (speed × spacing in m) = ' + v.q + ' × 600 / (' + v.speed + ' × ' + r(v.spacing / 100) + ') = ' + r(lha) + ' L/ha',
            'work rate = width × speed / 10 = ' + r(width) + ' × ' + v.speed + ' / 10 = ' + r(haH) + ' ha/h',
            'the tank lasts ' + r(v.tank / total) + ' min and covers ' + r(v.tank / lha) + ' ha'] };
      },
      cases: [{ in: { n: 24, q: 0.8, spacing: 50, speed: 8, tank: 600 }, expect: { 'Application volume': 120, 'Area covered by one tank': 5, 'Boom width': 12, 'Time to empty the tank': 31.249999999999996, 'Total flow': 19.200000000000003, 'Work rate': 9.6 }, tol: 1.2000000000000002e-07 },
        { in: { n: 12, q: 1.2, spacing: 50, speed: 6, tank: 400 }, expect: { 'Application volume': 240, 'Area covered by one tank': 1.6666666666666667, 'Boom width': 6, 'Time to empty the tank': 27.777777777777782, 'Total flow': 14.399999999999999, 'Work rate': 3.6 }, tol: 2.4000000000000003e-07 }] },

    { id: 'apgma-residue', title: 'Residue decline: first-order half-life, the interval before harvest, and the limit', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('c0', 'Residue measured just after application', 'mg/kg', 0, 1000, 2.4, { gt: true }),
        I('half', 'Field dissipation half-life on the crop', 'days', 0, 1000, 6, { gt: true }),
        I('mrl', 'Maximum residue limit for that crop', 'mg/kg', 0, 1000, 0.5, { gt: true }),
        I('t', 'Days after application', 'days', 0, 1000, 14)],
      assumptions: ['First-order decline is a model and a crude one. Real residue curves are often biphasic, with a fast surface loss followed by a slow decline of what has moved into the tissue, and a single half-life averages the two. A half-life fitted to the first week will overestimate the decline in the third.',
        'The half-life of a residue on a crop in a field is not the half-life of the substance in soil, in water or in a laboratory. It depends on the crop, the growth dilution as the fruit expands, the weather and the formulation, and a figure from one trial in one country does not transfer.',
        'A maximum residue limit is a trading standard, not a toxicological threshold. It is set from the residues a legal use actually leaves, so exceeding it means the use was probably not legal, which is a separate matter from whether that concentration would harm anyone.',
        'A pre-harvest interval on an approved label is set by the registration authority from supervised trials, and it is the number that must be obeyed. The interval calculated here is arithmetic from one assumed curve and is a teaching exercise, not a pre-harvest interval.'],
      compute: function (v) {
        var k = Math.log(2) / v.half;
        var ct = v.c0 * Math.exp(-k * v.t);
        var days = v.c0 > v.mrl ? Math.log(v.c0 / v.mrl) / k : 0;
        return { out: [['Decline rate constant', k, 'per day'],
          ['Residue after the stated number of days', ct, 'mg/kg'],
          ['Fraction of the starting residue left', ct / v.c0 * 100, '%'],
          ['Days for the residue to fall to the limit', days, 'days'],
          ['Days to fall to a tenth of the starting residue', Math.log(10) / k, 'days'],
          ['Half-lives contained in the stated interval', v.t / v.half, '–']],
          work: ['k = ln 2 / t½ = 0.6931 / ' + v.half + ' = ' + r(k) + ' per day',
            'C(t) = C₀ e^(−kt) = ' + v.c0 + ' × e^(−' + r(k) + ' × ' + v.t + ') = ' + r(ct) + ' mg/kg',
            'that is ' + r(ct / v.c0 * 100) + ' per cent of the starting residue, after ' + r(v.t / v.half) + ' half-lives',
            'time to reach the limit = ln(C₀ / MRL) / k = ln(' + v.c0 + ' / ' + v.mrl + ') / ' + r(k) + ' = ' + r(days) + ' days',
            'time to fall tenfold = ln 10 / k = ' + r(Math.log(10) / k) + ' days'] };
      },
      cases: [{ in: { c0: 2.4, half: 6, mrl: 0.5, t: 14 }, expect: { 'Days for the residue to fall to the limit': 13.578206435002764, 'Days to fall to a tenth of the starting residue': 19.931568569324178, 'Decline rate constant': 0.11552453009332421, 'Fraction of the starting residue left': 19.842513149602496, 'Half-lives contained in the stated interval': 2.3333333333333335, 'Residue after the stated number of days': 0.47622031559045985 }, tol: 1.993156856932418e-08 },
        { in: { c0: 1, half: 3, mrl: 2, t: 7 }, expect: { 'Days for the residue to fall to the limit': 0, 'Days to fall to a tenth of the starting residue': 9.965784284662089, 'Decline rate constant': 0.23104906018664842, 'Fraction of the starting residue left': 19.842513149602496, 'Half-lives contained in the stated interval': 2.3333333333333335, 'Residue after the stated number of days': 0.19842513149602495 }, tol: 1.9842513149602497e-08 }] },

    { id: 'apgma-ghs', title: 'Acute toxicity banding: an LD50 placed in its GHS category', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('ld50', 'Acute LD50', 'mg/kg body weight', 0, 100000, 1250, { gt: true }),
        I('route', 'Route of exposure', '', 0, 1, 0, { choices: [[0, 'Oral'], [1, 'Dermal']] }),
        I('bw', 'Body weight of the person or animal', 'kg', 0, 1000, 70, { gt: true }),
        I('pct', 'Active ingredient in the formulated product', '% w/w', 0, 100, 48, { gt: true })],
      assumptions: ['The boundaries used here are those of the Globally Harmonized System of Classification and Labelling of Chemicals for acute toxicity: oral categories at 5, 50, 300, 2000 and 5000 mg/kg body weight, dermal categories at 50, 200, 1000, 2000 and 5000. They are reproduced to show how a banding works; the authoritative text is the current revision of the GHS itself, and a country implements it through its own regulation.',
        'An LD50 is a statistically estimated dose, in one species, by one route, over a short exposure, and it says nothing at all about effects from repeated small doses. Carcinogenicity, reproductive toxicity, developmental effects and endocrine activity are assessed entirely separately and are often the reasons a substance is restricted.',
        'The category of a formulated product is not the category of its active ingredient. Where the product has not been tested as a product, the GHS provides additive formulas to estimate it from the components; this calculator shows the active ingredient figure scaled by content as an illustration of why the two differ, not as a classification.',
        'The dose figure for a stated body weight is shown because it makes the magnitude concrete. It is not a threshold, a safe dose or an antidote calculation, and no clinical decision should be taken from it.'],
      compute: function (v) {
        var oral = [5, 50, 300, 2000, 5000], dermal = [50, 200, 1000, 2000, 5000];
        var b = v.route === 1 ? dermal : oral;
        var cat = 0, bound = 0;
        for (var i = 0; i < b.length; i++) { if (v.ld50 <= b[i]) { cat = i + 1; bound = b[i]; break; } }
        var prodLd50 = v.ld50 / (v.pct / 100);
        var prodCat = 0;
        for (var j = 0; j < b.length; j++) { if (prodLd50 <= b[j]) { prodCat = j + 1; break; } }
        return { out: [['GHS acute toxicity category of the active ingredient', cat, '–'],
          ['Upper bound of that category', bound, 'mg/kg bw'],
          ['Dose at the LD50 for the stated body weight', v.ld50 * v.bw / 1000, 'g'],
          ['LD50 the product would show if the active ingredient alone governed it', prodLd50, 'mg/kg bw'],
          ['Category that illustrative product figure would fall in', prodCat, '–'],
          ['Product at the LD50 dose for the stated body weight', prodLd50 * v.bw / 1000, 'g']],
          work: [(v.route === 1 ? 'dermal' : 'oral') + ' boundaries: ' + b.join(', ') + ' mg/kg bw',
            'LD50 of ' + v.ld50 + ' mg/kg bw falls in category ' + (cat || '— above category 5, which is not classified') + (cat ? ', whose upper bound is ' + bound + ' mg/kg bw' : ''),
            'dose for ' + v.bw + ' kg = ' + v.ld50 + ' mg/kg × ' + v.bw + ' kg = ' + r(v.ld50 * v.bw) + ' mg = ' + r(v.ld50 * v.bw / 1000) + ' g',
            'scaling by content alone: ' + v.ld50 + ' ÷ ' + r(v.pct / 100) + ' = ' + r(prodLd50) + ' mg/kg bw, which is category ' + (prodCat || 'above 5'),
            'that scaling ignores every other component and every additivity rule, and is an illustration rather than a classification'] };
      },
      cases: [{ in: { bw: 70, ld50: 1250, pct: 48, route: 0 }, expect: { 'Category that illustrative product figure would fall in': 5, 'Dose at the LD50 for the stated body weight': 87.5, 'GHS acute toxicity category of the active ingredient': 4, 'LD50 the product would show if the active ingredient alone governed it': 2604.166666666667, 'Product at the LD50 dose for the stated body weight': 182.29166666666669, 'Upper bound of that category': 2000 }, tol: 2.604166666666667e-06 },
        { in: { bw: 70, ld50: 40, pct: 10, route: 0 }, expect: { 'Category that illustrative product figure would fall in': 4, 'Dose at the LD50 for the stated body weight': 2.8, 'GHS acute toxicity category of the active ingredient': 2, 'LD50 the product would show if the active ingredient alone governed it': 400, 'Product at the LD50 dose for the stated body weight': 28, 'Upper bound of that category': 50 }, tol: 4.0000000000000003e-07 },
        { in: { bw: 60, ld50: 1500, pct: 25, route: 1 }, expect: { 'Category that illustrative product figure would fall in': 0, 'Dose at the LD50 for the stated body weight': 90, 'GHS acute toxicity category of the active ingredient': 4, 'LD50 the product would show if the active ingredient alone governed it': 6000, 'Product at the LD50 dose for the stated body weight': 360, 'Upper bound of that category': 2000 }, tol: 6e-06 },
        { in: { bw: 70, ld50: 9000, pct: 90, route: 0 }, expect: { 'Category that illustrative product figure would fall in': 0, 'Dose at the LD50 for the stated body weight': 630, 'GHS acute toxicity category of the active ingredient': 0, 'LD50 the product would show if the active ingredient alone governed it': 10000, 'Product at the LD50 dose for the stated body weight': 700, 'Upper bound of that category': 0 }, tol: 1e-05 }] },

    { id: 'apgma-batch', title: 'Blending batch: mass balance, assay target, overage and yield', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('batch', 'Batch size', 'kg', 0, 1e6, 1000, { gt: true }),
        I('pct', 'Target active ingredient content of the finished product', '% w/w', 0, 100, 48, { gt: true }),
        I('purity', 'Assay of the technical material, from its certificate of analysis', '% w/w', 0, 100, 96, { gt: true }),
        I('overage', 'Overage added to allow for loss on assay', '%', 0, 20, 2),
        I('loss', 'Process loss expected across the batch', '%', 0, 30, 1.5)],
      assumptions: ['This is the mass balance of a blending operation and nothing more. It takes a batch size, a target content and the assay of the material supplying the active ingredient, and it says how much of each goes in and how much comes out. It names no component, states no order of addition, gives no temperature, time or equipment, and is not a formulation.',
        'The technical material assay is the figure on its certificate of analysis for that lot, not the nominal grade. Using the nominal figure when the lot assays lower is the ordinary way a batch ends up under specification.',
        'Overage is added because some active ingredient is lost on milling, on transfer and on the vessel walls, and because the finished product must still assay within specification at the end of its shelf life. Overage above what the registration allows is not a manufacturing convenience; it makes the product something other than what was registered.',
        'Process loss here is applied to the whole batch mass. A real loss is specific to a step and is measured by weighing, which is why a batch record carries a mass at every transfer rather than one at the end.'],
      compute: function (v) {
        var ai = v.batch * v.pct / 100;
        var tech = ai / (v.purity / 100);
        var charged = tech * (1 + v.overage / 100);
        var other = v.batch - charged;
        var yield_ = v.batch * (1 - v.loss / 100);
        return { out: [['Active ingredient the batch must contain', ai, 'kg'],
          ['Technical material at assay, with no overage', tech, 'kg'],
          ['Technical material actually charged, with overage', charged, 'kg'],
          ['All other components together', other, 'kg'],
          ['Expected yield after process loss', yield_, 'kg'],
          ['Assay of the finished batch if the overage is all retained', charged * (v.purity / 100) / v.batch * 100, '% w/w']],
          work: ['active ingredient required = ' + v.batch + ' kg × ' + v.pct + ' % = ' + r(ai) + ' kg',
            'technical material = required / assay = ' + r(ai) + ' / ' + r(v.purity / 100) + ' = ' + r(tech) + ' kg',
            'with ' + v.overage + ' % overage = ' + r(tech) + ' × ' + r(1 + v.overage / 100) + ' = ' + r(charged) + ' kg charged',
            'everything else = batch − charge = ' + v.batch + ' − ' + r(charged) + ' = ' + r(other) + ' kg',
            'expected yield = ' + v.batch + ' × (1 − ' + v.loss + ' %) = ' + r(yield_) + ' kg',
            'if none of the overage is lost the batch assays ' + r(charged * (v.purity / 100) / v.batch * 100) + ' % rather than the ' + v.pct + ' % target, which is why the overage has a limit'] };
      },
      cases: [{ in: { batch: 1000, loss: 1.5, overage: 2, pct: 48, purity: 96 }, expect: { 'Active ingredient the batch must contain': 480, 'All other components together': 490, 'Assay of the finished batch if the overage is all retained': 48.96, 'Expected yield after process loss': 985, 'Technical material actually charged, with overage': 510, 'Technical material at assay, with no overage': 500 }, tol: 9.85e-07 },
        { in: { batch: 250, loss: 0, overage: 0, pct: 10, purity: 99.2 }, expect: { 'Active ingredient the batch must contain': 25, 'All other components together': 224.7983870967742, 'Assay of the finished batch if the overage is all retained': 10, 'Expected yield after process loss': 250, 'Technical material actually charged, with overage': 25.201612903225804, 'Technical material at assay, with no overage': 25.201612903225804 }, tol: 2.5000000000000004e-07 }] },

    { id: 'apgma-titration', title: 'Assay by titration: titre, blank, equivalent weight and per cent content', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('vol', 'Titre', 'mL', 0, 1000, 21.4, { gt: true }),
        I('blank', 'Blank titre', 'mL', 0, 1000, 0.2),
        I('molarity', 'Concentration of the titrant', 'mol/L', 0, 20, 0.1, { gt: true }),
        I('eqw', 'Equivalent weight of the analyte', 'g/mol', 0, 2000, 98.08, { gt: true }),
        I('sample', 'Sample mass taken', 'g', 0, 1000, 0.5, { gt: true }),
        I('spec', 'Lower specification limit for the assay', '% w/w', 0, 100, 95)],
      assumptions: ['The titrant concentration must be the standardised figure for that bottle on that day, not the figure printed on the label. A nominal 0.1 mol/L solution is commonly 0.098 or 0.102 after standardisation, and a 2 per cent error in the titrant is a 2 per cent error in the assay.',
        'The blank corrects for titrant consumed by anything other than the analyte, including the solvent, the indicator and dissolved carbon dioxide. It is subtracted from the titre, and an unusually large blank is a signal to look at the reagents rather than to proceed.',
        'Equivalent weight is the molar mass divided by the number of titratable groups. Using the molar mass where the equivalent weight is needed is an error of exactly the stoichiometric factor, and it produces a clean-looking result that is wrong by a factor of two or three.',
        'A titration measures a chemical property, not an identity. It will happily report a correct assay for the wrong compound if that compound reacts the same way, which is why an assay is read beside an identification test and not instead of one.'],
      compute: function (v) {
        var net = v.vol - v.blank;
        var mol = net / 1000 * v.molarity;
        var mass = mol * v.eqw;
        var assay = mass / v.sample * 100;
        return { out: [['Net titre', net, 'mL'],
          ['Titrant consumed', mol * 1000, 'mmol'],
          ['Analyte in the sample', mass * 1000, 'mg'],
          ['Assay', assay, '% w/w'],
          ['Margin above the specification limit', assay - v.spec, 'percentage points'],
          ['Titre that would land exactly on the specification limit', v.spec / 100 * v.sample / v.eqw * 1000 / v.molarity + v.blank, 'mL']],
          work: ['net titre = ' + v.vol + ' − ' + v.blank + ' = ' + r(net) + ' mL',
            'moles of titrant = ' + r(net) + ' mL ÷ 1000 × ' + v.molarity + ' mol/L = ' + (mol).toExponential(4) + ' mol = ' + r(mol * 1000) + ' mmol',
            'mass of analyte = ' + r(mol * 1000) + ' mmol × ' + v.eqw + ' g/mol = ' + r(mass * 1000) + ' mg',
            'assay = ' + r(mass * 1000) + ' mg ÷ ' + v.sample + ' g ÷ 10 = ' + r(assay) + ' % w/w',
            'the specification limit of ' + v.spec + ' % would be reached at a titre of ' + r(v.spec / 100 * v.sample / v.eqw * 1000 / v.molarity + v.blank) + ' mL'] };
      },
      cases: [{ in: { blank: 0.2, eqw: 98.08, molarity: 0.1, sample: 0.5, spec: 95, vol: 21.4 }, expect: { 'Analyte in the sample': 207.9296, 'Assay': 41.58592, 'Margin above the specification limit': -53.41408, 'Net titre': 21.2, 'Titrant consumed': 2.12, 'Titre that would land exactly on the specification limit': 48.62985318107667 }, tol: 2.0792960000000001e-07 },
        { in: { blank: 0, eqw: 204.22, molarity: 0.0998, sample: 0.4, spec: 99, vol: 18 }, expect: { 'Analyte in the sample': 366.860808, 'Assay': 91.715202, 'Margin above the specification limit': -7.284797999999995, 'Net titre': 18, 'Titrant consumed': 1.7964, 'Titre that would land exactly on the specification limit': 19.42971242651791 }, tol: 3.6686080800000006e-07 }] },

    { id: 'apgma-premix', title: 'Feed additive inclusion: milligrams per kilogram of feed back to kilograms of premix', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('target', 'Target additive concentration in the finished feed', 'mg/kg', 0, 100000, 150, { gt: true }),
        I('inclusion', 'Premix included in the feed', 'kg per tonne', 0, 100, 5, { gt: true }),
        I('purity', 'Active content of the additive source', '% w/w', 0, 100, 60, { gt: true }),
        I('tonnes', 'Feed to be made', 't', 0, 100000, 20, { gt: true })],
      assumptions: ['Every additive permitted in animal feed is permitted at a stated concentration for a stated species at a stated stage, and that permission is the governing document. This arithmetic converts between the units a feed mill works in; it does not say what may be included or at what rate.',
        'A premix exists because weighing 150 milligrams accurately into a tonne of feed is not possible, while weighing 5 kilograms accurately is. The dilution ratio this creates is the number that matters for mixing: the larger it is, the more the mixer has to do, and the more a homogeneity test has to prove.',
        'Carry-over between batches is the practical hazard of a medicated or coccidiostat-bearing premix, and it is controlled by sequencing, flushing and cleaning rather than by arithmetic. A mill that calculates the inclusion correctly and then runs an unmedicated feed straight after a medicated one has still produced a contaminated feed.',
        'The active content figure must come from the supplier certificate for the lot. Where the source is a salt or a hydrate, the active content refers to the active moiety and the difference can be a third of the mass.'],
      compute: function (v) {
        var gPerTonne = v.target;
        var gPerKgPremix = v.target / v.inclusion;
        var sourcePerKgPremix = gPerKgPremix / (v.purity / 100);
        var sourceBatch = gPerTonne * v.tonnes / (v.purity / 100) / 1000;
        return { out: [['Additive needed per tonne of feed', gPerTonne, 'g/t'],
          ['Additive concentration required in the premix', gPerKgPremix, 'g/kg'],
          ['Source material per kilogram of premix', sourcePerKgPremix, 'g/kg'],
          ['Source material for the whole feed batch', sourceBatch, 'kg'],
          ['Premix for the whole feed batch', v.inclusion * v.tonnes, 'kg'],
          ['Dilution from premix to finished feed', 1000 / v.inclusion, '× by mass']],
          work: ['one tonne of feed at ' + v.target + ' mg/kg needs ' + v.target + ' mg/kg × 1000 kg = ' + r(gPerTonne) + ' g of additive',
            'that has to arrive in ' + v.inclusion + ' kg of premix, so the premix must hold ' + r(gPerKgPremix) + ' g/kg',
            'at ' + v.purity + ' % active that is ' + r(gPerKgPremix) + ' ÷ ' + r(v.purity / 100) + ' = ' + r(sourcePerKgPremix) + ' g of source material per kg of premix',
            'for ' + v.tonnes + ' t of feed: ' + r(sourceBatch) + ' kg of source material in ' + r(v.inclusion * v.tonnes) + ' kg of premix',
            'the premix is diluted ' + r(1000 / v.inclusion) + ' times on its way into the feed, and the mixer has to make that uniform'] };
      },
      cases: [{ in: { inclusion: 5, purity: 60, target: 150, tonnes: 20 }, expect: { 'Additive concentration required in the premix': 30, 'Additive needed per tonne of feed': 150, 'Dilution from premix to finished feed': 200, 'Premix for the whole feed batch': 100, 'Source material for the whole feed batch': 5, 'Source material per kilogram of premix': 50 }, tol: 2.0000000000000002e-07 },
        { in: { inclusion: 2.5, purity: 98, target: 20, tonnes: 100 }, expect: { 'Additive concentration required in the premix': 8, 'Additive needed per tonne of feed': 20, 'Dilution from premix to finished feed': 400, 'Premix for the whole feed batch': 250, 'Source material for the whole feed batch': 2.0408163265306123, 'Source material per kilogram of premix': 8.16326530612245 }, tol: 4.0000000000000003e-07 }] },

    { id: 'apgma-shelf', title: 'Accelerated storage: an Arrhenius factor and the shelf it stands for', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('days', 'Duration of the accelerated test', 'days', 0, 1000, 14, { gt: true }),
        I('tAcc', 'Temperature of the accelerated test', '°C', -50, 200, 54),
        I('tStore', 'Temperature the product is stored at', '°C', -50, 200, 25),
        I('ea', 'Activation energy of the degradation', 'kJ/mol', 0, 500, 80, { gt: true }),
        I('decline', 'Active ingredient lost during the test', '% relative', 0, 100, 3)],
      assumptions: ['Arrhenius extrapolation assumes one degradation reaction with one activation energy, operating at both temperatures. A formulation that is chemically stable but physically unstable breaks this completely: heat can melt, flocculate, cake or separate a product by mechanisms with no activation energy at all, and those failures are what an accelerated test is often really looking for.',
        'The activation energy must be measured for that degradation in that formulation, from rates at three or more temperatures. Assuming a value, as this calculator does by default, turns an extrapolation into an illustration. A figure near 80 kJ/mol is a common ballpark for hydrolysis in a liquid formulation and is no substitute for the measurement.',
        'The standard accelerated test in this field is 14 days at 54 °C, from the CIPAC and FAO specification manuals, and its purpose is a pass or fail against a stated limit rather than a predicted shelf life. The conversion to months of real storage shown here is the reasoning behind the test, not a claim that the test proves it.',
        'A real shelf life is established by real-time storage at the real temperature, including a cycle through the seasons where the product is sold. The accelerated test screens; the real-time study decides.'],
      compute: function (v) {
        var R = 8.314462618;
        var Ta = v.tAcc + 273.15, Ts = v.tStore + 273.15;
        var af = Math.exp(v.ea * 1000 / R * (1 / Ts - 1 / Ta));
        var q10 = Math.exp(v.ea * 1000 / R * (1 / Ts - 1 / (Ts + 10)));
        var equiv = v.days * af;
        return { out: [['Acceleration factor', af, '×'],
          ['Storage time the test stands for', equiv, 'days'],
          ['Storage time the test stands for, in months', equiv / 30.4375, 'months'],
          ['Implied Q10 at the storage temperature', q10, '×'],
          ['Loss rate during the test', v.decline / v.days, '% per day'],
          ['Loss rate over the equivalent real storage period', v.decline / equiv, '% per day']],
          work: ['acceleration factor = exp[ Ea/R × (1/T_store − 1/T_acc) ]',
            'T_store = ' + v.tStore + ' °C = ' + r(Ts) + ' K; T_acc = ' + v.tAcc + ' °C = ' + r(Ta) + ' K',
            'factor = exp[ ' + v.ea + '000 / 8.3145 × (1/' + r(Ts) + ' − 1/' + r(Ta) + ') ] = ' + r(af) + '×',
            v.days + ' days at ' + v.tAcc + ' °C therefore stands for ' + r(equiv) + ' days = ' + r(equiv / 30.4375) + ' months at ' + v.tStore + ' °C',
            'the same activation energy gives Q10 = ' + r(q10) + '× per 10 °C at the storage temperature',
            'the ' + v.decline + ' % lost in the test is attributed to that whole equivalent period: ' + r(v.decline / v.days) + ' % per day of test stands for ' + r(v.decline / equiv) + ' % per day on the shelf'] };
      },
      cases: [{ in: { days: 14, decline: 3, ea: 80, tAcc: 54, tStore: 25 }, expect: { 'Acceleration factor': 17.47372499676054, 'Implied Q10 at the storage temperature': 2.8498614227940635, 'Loss rate during the test': 0.21428571428571427, 'Loss rate over the equivalent real storage period': 0.012263310446137888, 'Storage time the test stands for': 244.6321499546476, 'Storage time the test stands for, in months': 8.037195891733802 }, tol: 2.446321499546476e-07 },
        { in: { days: 14, decline: 5, ea: 60, tAcc: 54, tStore: 30 }, expect: { 'Acceleration factor': 5.733464240452256, 'Implied Q10 at the storage temperature': 2.138626096926226, 'Loss rate during the test': 0.35714285714285715, 'Loss rate over the equivalent real storage period': 0.062290936537643025, 'Storage time the test stands for': 80.26849936633158, 'Storage time the test stands for, in months': 2.637158090064282 }, tol: 8.026849936633158e-08 }] },

    { id: 'apgma-pond', title: 'Pond treatment arithmetic: volume, target concentration and product mass', version: '1.0.0', group: 'Agricultural product manufacturing (APGMA)',
      inputs: [I('area', 'Water surface area', 'm²', 0, 1e7, 2000, { gt: true }),
        I('depth', 'Mean depth', 'm', 0, 50, 1.2, { gt: true }),
        I('target', 'Target concentration in the water', 'mg/L', 0, 10000, 2, { gt: true }),
        I('pct', 'Active content of the product', '% w/w', 0, 100, 65, { gt: true }),
        I('cost', 'Cost of the product', 'per kg', 0, 100000, 8)],
      assumptions: ['Mean depth, not maximum depth, sets the volume, and in a pond with sloping sides the two differ by a factor approaching two. Treating a pond on its deepest sounding overdoses it; treating it on the shallow end underdoses it. The mean depth comes from a grid of soundings, and taking them is the real work in this calculation.',
        'A milligram per litre is a gram per cubic metre and a part per million in fresh water, and all three appear in the literature for the same quantity. Keeping one unit throughout is the only defence against a thousandfold error, which is the characteristic error of this arithmetic.',
        'Nothing is said here about what may be put into any water body. Treatments in aquaculture are veterinary or regulated products, they are prescribed and applied by qualified people, and the withdrawal period before harvest is a legal requirement. Water leaving a treated pond is a discharge, and discharge is separately regulated.',
        'The calculation assumes the product dissolves and distributes evenly through the whole volume, which no treatment does on its own. Oxygen demand, stratification, organic load, pH and temperature all change what a nominal concentration does in a real pond, and several treatments consume dissolved oxygen as they act.'],
      compute: function (v) {
        var m3 = v.area * v.depth;
        var litres = m3 * 1000;
        var activeKg = v.target * litres / 1e6;
        var prodKg = activeKg / (v.pct / 100);
        return { out: [['Water volume', m3, 'm³'],
          ['Water volume in litres', litres, 'L'],
          ['Active substance required', activeKg, 'kg'],
          ['Product required', prodKg, 'kg'],
          ['Product per hundred cubic metres', prodKg / m3 * 100, 'kg'],
          ['Cost of the treatment', prodKg * v.cost, 'per treatment']],
          work: ['volume = area × mean depth = ' + v.area + ' m² × ' + v.depth + ' m = ' + r(m3) + ' m³ = ' + r(litres) + ' L',
            'active required = ' + v.target + ' mg/L × ' + r(litres) + ' L = ' + r(v.target * litres) + ' mg = ' + r(activeKg) + ' kg',
            'at ' + v.pct + ' % active: product = ' + r(activeKg) + ' ÷ ' + r(v.pct / 100) + ' = ' + r(prodKg) + ' kg',
            'that is ' + r(prodKg / m3 * 100) + ' kg per 100 m³ of water',
            'at ' + v.cost + ' per kg the treatment costs ' + r(prodKg * v.cost)] };
      },
      cases: [{ in: { area: 2000, cost: 8, depth: 1.2, pct: 65, target: 2 }, expect: { 'Active substance required': 4.8, 'Cost of the treatment': 59.07692307692308, 'Product per hundred cubic metres': 0.3076923076923077, 'Product required': 7.384615384615385, 'Water volume': 2400, 'Water volume in litres': 2400000 }, tol: 0.0024000000000000002 },
        { in: { area: 10000, cost: 12, depth: 1.8, pct: 100, target: 0.5 }, expect: { 'Active substance required': 9, 'Cost of the treatment': 108, 'Product per hundred cubic metres': 0.05, 'Product required': 9, 'Water volume': 18000, 'Water volume in litres': 18000000 }, tol: 0.018000000000000002 }] },
    /* -------------------------------------------------- ARSTNR, autonomous rice transplanting robot.
       Thirty calculators for the ARSTNR curriculum. Every default is a figure of record from that
       academy and every reference case below was computed before it was written here. Where a
       default is illustrative rather than established, the input label says so. */
    { id: 'arstnr-ground-pressure', title: 'Ground pressure under a wheel', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('m', 'Machine mass', 'kg', 0, 5000, 26.6, { gt: true }), I('n', 'Wheels on the ground', '–', 1, 16, 4, { int: true }), I('b', 'Contact width', 'm', 0, 2, 0.08, { gt: true }), I('L', 'Contact length', 'm', 0, 2, 0.1058, { gt: true })],
      compute: function (v) { var w = v.m * 9.81, per = w / v.n, a = v.b * v.L, p = per / a; return { out: [['Weight', w, 'N'], ['Load per wheel', per, 'N'], ['Contact area', a, 'm²'], ['Ground pressure', p / 1000, 'kPa']], work: ['W = m · g = ' + r(w) + ' N', 'per wheel = W / n = ' + r(per) + ' N', 'p = load / (b · L) = ' + r(p / 1000) + ' kPa', 'Contact length grows as the wheel sinks, so pressure FALLS with sinkage. This is weight over area and uses no soil parameter at all.'] }; },
      cases: [{ in: { m: 26.6, n: 4, b: 0.08, L: 0.1058 }, expect: { 'Ground pressure': 7.70753, 'Load per wheel': 65.2365 }, tol: 1e-4 }] },
    { id: 'arstnr-slope', title: 'Slope limits: sliding and tipping', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('mu', 'Friction coefficient (illustrative)', '–', 0, 2, 0.45, { gt: true }), I('track', 'Track width', 'm', 0, 5, 0.42, { gt: true }), I('cg', 'Centre of gravity height', 'm', 0, 3, 0.1932, { gt: true })],
      compute: function (v) { var ts = Math.atan(v.mu) * 180 / Math.PI, tt = Math.atan2(v.track / 2, v.cg) * 180 / Math.PI; return { out: [['Traction limit', ts, '°'], ['Static tipping limit', tt, '°'], ['Which binds first', Math.min(ts, tt), '°']], work: ['sliding at atan(μ) = ' + r(ts) + '°', 'tipping at atan(½ track / h) = ' + r(tt) + '°', 'Buoyancy does not move the sliding limit: it removes the same fraction from the downslope pull and from the normal load, so atan(μ) holds at every water depth.'] }; },
      cases: [{ in: { mu: 0.45, track: 0.42, cg: 0.1932 }, expect: { 'Traction limit': 24.2277, 'Static tipping limit': 47.3859 }, tol: 1e-4 }] },
    { id: 'arstnr-steering', title: 'Ackermann steering angles', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('wb', 'Wheelbase', 'm', 0, 10, 0.42, { gt: true }), I('tr', 'Track width', 'm', 0, 5, 0.42, { gt: true }), I('R', 'Turn radius to centre', 'm', 0, 100, 1.5, { gt: true })],
      check: function (v) { return v.R <= v.tr / 2 ? 'Turn radius must exceed half the track width.' : null; },
      compute: function (v) { var i = Math.atan(v.wb / (v.R - v.tr / 2)) * 180 / Math.PI, o = Math.atan(v.wb / (v.R + v.tr / 2)) * 180 / Math.PI; return { out: [['Inner wheel', i, '°'], ['Outer wheel', o, '°'], ['Difference', i - o, '°']], work: ['inner = atan(wb / (R − ½ track)) = ' + r(i) + '°', 'outer = atan(wb / (R + ½ track)) = ' + r(o) + '°', 'A single steering angle for both wheels scrubs by the difference, ' + r(i - o) + '°.'] }; },
      cases: [{ in: { wb: 0.42, tr: 0.42, R: 1.5 }, expect: { 'Inner wheel': 18.0343, 'Outer wheel': 13.7995 }, tol: 1e-4 }] },
    { id: 'arstnr-stopping', title: 'Stopping distance: detect plus coast', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('v', 'Speed', 'm/s', 0, 30, 1.092, { gt: true }), I('t', 'Detection latency', 's', 0, 10, 0.4), I('crr', 'Rolling resistance (illustrative)', '–', 0, 2, 0.2, { gt: true }), I('row', 'Row spacing', 'm', 0, 5, 0.6, { gt: true })],
      compute: function (v) { var d = v.v * v.t, a = 9.81 * v.crr, c = v.v * v.v / (2 * a), tot = d + c; return { out: [['Travel while detecting', d, 'm'], ['Deceleration', a, 'm/s²'], ['Coast distance', c, 'm'], ['Total', tot, 'm'], ['As rows', tot / v.row, '–']], work: ['detect = v · t = ' + r(d) + ' m', 'coast = v² / (2 g · crr) = ' + r(c) + ' m', 'total = ' + r(tot) + ' m', 'Removing drive is not braking: unpowered wheels are not held wheels, and the coast term assumes nothing but rolling resistance.'] }; },
      cases: [{ in: { v: 1.092, t: 0.4, crr: 0.2, row: 0.6 }, expect: { 'Travel while detecting': 0.4368, 'Coast distance': 0.30389, 'Total': 0.74069 }, tol: 1e-4 }] },
    { id: 'arstnr-drivetrain', title: 'Drivetrain speed and wheel torque', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('w', 'Motor no-load speed', 'rad/s', 0, 10000, 420, { gt: true }), I('g', 'Gear ratio', ':1', 0, 1000, 30, { gt: true }), I('r', 'Wheel radius', 'm', 0, 2, 0.08, { gt: true }), I('Tm', 'Motor stall torque', 'N·m', 0, 100, 0.343, { gt: true })],
      compute: function (v) { var ww = v.w / v.g, sp = ww * v.r, tw = v.Tm * v.g, f = tw / v.r; return { out: [['Wheel speed', ww, 'rad/s'], ['Top speed', sp, 'm/s'], ['Wheel torque', tw, 'N·m'], ['Tractive force', f, 'N']], work: ['wheel ω = motor ω / gear = ' + r(ww) + ' rad/s', 'v = ω · r = ' + r(sp) + ' m/s', 'wheel torque = T · gear = ' + r(tw) + ' N·m', 'F = torque / r = ' + r(f) + ' N', 'This is the COLD figure. A warm armature gives less: correction 42 of the ARSTNR build record puts the warm thrust 21 to 29 per cent lower.'] }; },
      cases: [{ in: { w: 420, g: 30, r: 0.08, Tm: 0.343 }, expect: { 'Top speed': 1.12, 'Wheel speed': 14 }, tol: 1e-9 }] },
    { id: 'arstnr-encoder', title: 'Encoder resolution and interrupt rate', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('cpr', 'Counts per revolution', '–', 1, 100000, 100, { int: true }), I('q', 'Quadrature multiplier', '–', 1, 4, 4, { int: true }), I('r', 'Wheel radius', 'm', 0, 2, 0.08, { gt: true }), I('v', 'Speed', 'm/s', 0, 30, 0.8, { gt: true })],
      compute: function (v) { var cir = 2 * Math.PI * v.r, per = cir / (v.cpr * v.q), rate = v.v / per; return { out: [['Wheel circumference', cir, 'm'], ['Distance per count', per * 1000, 'mm'], ['Counts per metre', 1 / per, '–'], ['Interrupt rate', rate, 'Hz']], work: ['circumference = 2πr = ' + r(cir) + ' m', 'per count = circumference / (cpr · q) = ' + r(per * 1000) + ' mm', 'at ' + v.v + ' m/s that is ' + r(rate) + ' interrupts a second per wheel', 'An interrupt handler that does anything but increment a counter is work multiplied by that rate.'] }; },
      cases: [{ in: { cpr: 100, q: 4, r: 0.08, v: 0.8 }, expect: { 'Counts per metre': 795.775, 'Distance per count': 1.25664 }, tol: 1e-3 }] },
    { id: 'arstnr-traction', title: 'Traction with buoyancy and drag', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('m', 'Machine mass', 'kg', 0, 5000, 26.6, { gt: true }), I('mu', 'Friction coefficient (illustrative)', '–', 0, 2, 0.45, { gt: true }), I('buoy', 'Buoyancy as % of weight', '%', 0, 100, 15.9), I('drag', 'Drag at speed', 'N', 0, 10000, 12.29)],
      compute: function (v) { var w = v.m * 9.81, nw = w * (1 - v.buoy / 100), td = v.mu * w, tw = v.mu * nw, sp = tw - v.drag; return { out: [['Weight', w, 'N'], ['Normal load in water', nw, 'N'], ['Traction, dry', td, 'N'], ['Traction, flooded', tw, 'N'], ['Spare after drag', sp, 'N']], work: ['buoyancy removes ' + v.buoy + ' % of the normal load, so traction falls by the same fraction', 'dry: μ · W = ' + r(td) + ' N', 'flooded: μ · N = ' + r(tw) + ' N', 'after drag: ' + r(sp) + ' N', 'Grip falls while drag rises, so the spare thrust compounds both effects and is worse than either alone.'] }; },
      cases: [{ in: { m: 26.6, mu: 0.45, buoy: 15.9, drag: 12.29 }, expect: { 'Traction, dry': 117.426, 'Traction, flooded': 98.755 }, tol: 1e-3 }] },
    { id: 'arstnr-power', title: 'Drive power from thrust', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('F', 'Thrust needed', 'N', 0, 100000, 117.4, { gt: true }), I('v', 'Speed', 'm/s', 0, 30, 0.8, { gt: true }), I('eff', 'Drivetrain efficiency', '%', 0, 100, 75, { gt: true }), I('V', 'Bus voltage', 'V', 0, 1000, 12, { gt: true })],
      compute: function (v) { var pm = v.F * v.v, pe = pm / (v.eff / 100), i = pe / v.V; return { out: [['Mechanical power', pm, 'W'], ['Electrical power', pe, 'W'], ['Bus current', i, 'A']], work: ['P_mech = F · v = ' + r(pm) + ' W', 'P_elec = P_mech / η = ' + r(pe) + ' W', 'I = P / V = ' + r(i) + ' A', 'This is the DRIVE only. A planting machine spends about half its day stopped, so a duty-weighted mean is far lower than this and is the right basis for endurance.'] }; },
      cases: [{ in: { F: 117.4, v: 0.8, eff: 75, V: 12 }, expect: { 'Mechanical power': 93.92, 'Electrical power': 125.227 }, tol: 1e-3 }] },
    { id: 'arstnr-battery', title: 'Pack endurance at a stated draw', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('Ah', 'Pack capacity', 'Ah', 0, 10000, 33, { gt: true }), I('V', 'Nominal voltage', 'V', 0, 1000, 12.8, { gt: true }), I('dod', 'Depth of discharge', '%', 0, 100, 80, { gt: true }), I('P', 'Average draw', 'W', 0, 1e6, 180.2, { gt: true }), I('run', 'One pass', 's', 0, 3600, 50, { gt: true })],
      compute: function (v) { var wh = v.Ah * v.V, us = wh * v.dod / 100, h = us / v.P, n = Math.floor(h * 3600 / v.run); return { out: [['Stored energy', wh, 'Wh'], ['Usable energy', us, 'Wh'], ['Endurance', h, 'h'], ['Passes per charge', n, '–']], work: ['E = Ah · V = ' + r(wh) + ' Wh', 'usable = E · DoD = ' + r(us) + ' Wh', 't = usable / P = ' + r(h) + ' h', 'passes = t / pass time = ' + n, 'Which draw you use decides the answer: a nominal all-on figure and a duty-weighted mean differ by about 2.5 in this machine, and a claim citing neither cannot be checked.'] }; },
      cases: [{ in: { Ah: 33, V: 12.8, dod: 80, P: 180.2, run: 50 }, expect: { 'Stored energy': 422.4, 'Usable energy': 337.92, 'Endurance': 1.87525 }, tol: 1e-4 }] },
    { id: 'arstnr-stability', title: 'Centre of gravity with a stacked payload', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('mb', 'Base mass (no trays)', 'kg', 0, 5000, 18.6, { gt: true }), I('zb', 'Base CoG above ground', 'm', 0, 5, 0.1792, { gt: true }), I('mt', 'Mass per tray', 'kg', 0, 500, 8, { gt: true }), I('n', 'Trays carried', '–', 0, 20, 3, { int: true }), I('z0', 'First tray above ground', 'm', 0, 5, 0.335, { gt: true }), I('dz', 'Tray pitch', 'm', 0, 2, 0.12, { gt: true }), I('track', 'Track width', 'm', 0, 5, 0.42, { gt: true })],
      compute: function (v) { var m = v.mb, mz = v.mb * v.zb, i; for (i = 0; i < v.n; i++) { m += v.mt; mz += v.mt * (v.z0 + i * v.dz); } var z = mz / m, t = Math.atan2(v.track / 2, z) * 180 / Math.PI; return { out: [['Total mass', m, 'kg'], ['Centre of gravity', z, 'm'], ['Static tipping angle', t, '°']], work: ['z = Σ(m · z) / Σm = ' + r(z) + ' m', 'tipping = atan(½ track / z) = ' + r(t) + '°', 'Each tray adds mass ABOVE the existing centre of gravity, so stability falls as capacity rises. Mass added at the wheels does the opposite, which is why where mass goes decides the sign of its effect.'] }; },
      cases: [{ in: { mb: 18.6, zb: 0.1792, mt: 8, n: 1, z0: 0.335, dz: 0.12, track: 0.42 }, expect: { 'Total mass': 26.6 }, tol: 1e-9 }] },
    { id: 'arstnr-shaft', title: 'Shaft torsion stress', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('T', 'Torque', 'N·m', 0, 100000, 10.03, { gt: true }), I('d', 'Shaft diameter', 'm', 0, 1, 0.012, { gt: true }), I('tauAllow', 'Allowable shear stress', 'MPa', 0, 2000, 90, { gt: true })],
      compute: function (v) { var J = Math.PI * Math.pow(v.d, 4) / 32, tau = 16 * v.T / (Math.PI * Math.pow(v.d, 3)), sf = v.tauAllow * 1e6 / tau; return { out: [['Polar second moment', J, 'm⁴'], ['Shear stress', tau / 1e6, 'MPa'], ['Safety factor', sf, '–']], work: ['J = π d⁴ / 32 = ' + J.toExponential(3) + ' m⁴', 'τ = 16 T / (π d³) = ' + r(tau / 1e6) + ' MPa', 'safety factor = ' + r(sf), 'Stress goes as the cube of the diameter, so a 20 per cent thicker shaft is 1.7 times stronger for 44 per cent more material.'] }; },
      cases: [{ in: { T: 10.03, d: 0.012, tauAllow: 90 }, expect: { 'Shear stress': 29.5616 }, tol: 1e-3 }] },
    { id: 'arstnr-bearing', title: 'Bearing L10 life', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('C', 'Dynamic load rating', 'N', 0, 1e6, 2000, { gt: true }), I('P', 'Equivalent load', 'N', 0, 1e6, 65.24, { gt: true }), I('rpm', 'Shaft speed', 'rev/min', 0, 100000, 95.5, { gt: true })],
      compute: function (v) { var l = Math.pow(v.C / v.P, 3), h = l * 1e6 / (60 * v.rpm); return { out: [['Load ratio C/P', v.C / v.P, '–'], ['L10 life', l, 'Mrev'], ['L10 life', h, 'h']], work: ['L10 = (C / P)³ = ' + l.toExponential(3) + ' million revolutions', 'hours = L10 · 10⁶ / (60 · rpm) = ' + h.toExponential(3) + ' h', 'A C/P of ' + r(v.C / v.P) + ' puts the life beyond any service interval anybody would write, which is the usual answer for a light machine: the bearing is not the limit and the seal is.', 'And this says nothing without a real load spectrum. No load spectrum for a wheel in a paddy exists anywhere in the ARSTNR project, which is why its maintenance manual leaves this row blank.'] }; },
      cases: [{ in: { C: 2000, P: 65.24, rpm: 95.5 }, expect: { 'Load ratio C/P': 30.656 }, tol: 1e-3 }] },
    { id: 'arstnr-beam', title: 'Plate deflection and bending stress', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('W', 'Central load', 'N', 0, 1e6, 178.5, { gt: true }), I('L', 'Span', 'm', 0, 20, 0.42, { gt: true }), I('b', 'Width', 'm', 0, 5, 0.42, { gt: true }), I('t', 'Thickness', 'm', 0, 0.5, 0.006, { gt: true }), I('E', 'Modulus', 'GPa', 0, 1000, 70, { gt: true })],
      compute: function (v) { var Is = v.b * Math.pow(v.t, 3) / 12, d = v.W * Math.pow(v.L, 3) / (48 * v.E * 1e9 * Is), M = v.W * v.L / 4, s = M * (v.t / 2) / Is; return { out: [['Second moment', Is, 'm⁴'], ['Deflection', d * 1000, 'mm'], ['Span / deflection', v.L / d, '–'], ['Bending stress', s / 1e6, 'MPa']], work: ['I = b t³ / 12 = ' + Is.toExponential(3) + ' m⁴', 'δ = W L³ / (48 E I) = ' + r(d * 1000) + ' mm, which is span over ' + r(v.L / d), 'σ = M c / I = ' + r(s / 1e6) + ' MPa', 'A central point load overstates the deflection of a distributed one, so this errs safely. For a thin plate deflection binds long before stress does, and knowing which of the two you are designing against is half the work.'] }; },
      cases: [{ in: { W: 178.5, L: 0.42, b: 0.42, t: 0.006, E: 70 }, expect: { 'Deflection': 0.520625, 'Bending stress': 7.4375 }, tol: 1e-4 }] },
    { id: 'arstnr-cable', title: 'Harness voltage drop', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('A', 'Conductor area', 'mm²', 0, 500, 2.08, { gt: true }), I('L', 'One-way length', 'm', 0, 500, 1.2, { gt: true }), I('I', 'Current', 'A', 0, 2000, 12, { gt: true }), I('V', 'Supply voltage', 'V', 0, 1000, 12, { gt: true }), I('budget', 'Allowed drop', 'V', 0, 100, 0.3, { gt: true })],
      compute: function (v) { var R = 1.724e-8 * 2 * v.L / (v.A * 1e-6), d = R * v.I, p = 100 * d / v.V; return { out: [['Loop resistance', R, 'Ω'], ['Voltage drop', d, 'V'], ['As % of supply', p, '%'], ['Against budget', d / v.budget, '×']], work: ['R = ρ · 2L / A, with ρ = 1.724e-8 Ω·m for copper at 20 °C', 'R = ' + r(R) + ' Ω and drop = I · R = ' + r(d) + ' V', 'The 2L is deliberate: the return path is half the copper and half the drop.', 'A budget spent twice in series is a budget exceeded. Size the main and the branch together or neither figure means anything.'] }; },
      cases: [{ in: { A: 2.08, L: 1.2, I: 12, V: 12, budget: 0.3 }, expect: { 'Voltage drop': 0.238708, 'As % of supply': 1.98923 }, tol: 1e-4 }] },
    { id: 'arstnr-ohm', title: 'Motor stall current, cold and warm', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('V', 'Applied voltage', 'V', 0, 1000, 12, { gt: true }), I('R', 'Armature resistance at 20 °C', 'Ω', 0, 1000, 1, { gt: true }), I('ppk', 'Resistance rise per kelvin', '%/K', 0, 5, 0.393), I('dT', 'Temperature rise', 'K', 0, 300, 0)],
      compute: function (v) { var Rh = v.R * (1 + v.ppk / 100 * v.dT), i = v.V / Rh, p = v.V * i; return { out: [['Resistance, warm', Rh, 'Ω'], ['Stall current', i, 'A'], ['Power into the winding', p, 'W']], work: ['R(T) = R · (1 + α ΔT) = ' + r(Rh) + ' Ω', 'I = V / R = ' + r(i) + ' A', 'P = V · I = ' + r(p) + ' W, all of it into the winding', 'Copper gains 0.393 per cent of resistance per kelvin, so a 60 K rise cuts the stall current by about a fifth. Every thrust figure quoted from a cold datasheet is therefore optimistic.'] }; },
      cases: [{ in: { V: 12, R: 1, ppk: 0.393, dT: 0 }, expect: { 'Stall current': 12, 'Power into the winding': 144 }, tol: 1e-9 }] },
    { id: 'arstnr-adc', title: 'ADC resolution and counts', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('Vref', 'Reference voltage', 'V', 0, 100, 5, { gt: true }), I('bits', 'Resolution', 'bits', 1, 24, 10, { int: true }), I('Vin', 'Input voltage', 'V', 0, 100, 3.65)],
      compute: function (v) { var steps = Math.pow(2, v.bits), lsb = v.Vref / steps, c = Math.round(v.Vin / lsb); return { out: [['Steps', steps, '–'], ['One LSB', lsb * 1000, 'mV'], ['Counts for input', c, '–'], ['Quantisation error', lsb / 2 * 1000, 'mV']], work: ['LSB = Vref / 2^bits = ' + r(lsb * 1000) + ' mV', 'count = round(Vin / LSB) = ' + c, 'The error is half an LSB before anything else goes wrong, and a divider in front of the input multiplies it by the divider ratio.'] }; },
      cases: [{ in: { Vref: 5, bits: 10, Vin: 3.65 }, expect: { 'One LSB': 4.88281, 'Counts for input': 748 }, tol: 1e-4 }] },
    { id: 'arstnr-pwm', title: 'PWM frequency and resolution', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('f', 'Clock', 'Hz', 1, 1e9, 16000000, { gt: true }), I('pre', 'Prescaler', '–', 1, 1024, 8, { int: true }), I('top', 'TOP value', '–', 1, 65535, 255, { int: true })],
      compute: function (v) { var fr = v.f / (v.pre * (v.top + 1)), bits = Math.log(v.top + 1) / Math.LN2, step = 100 / (v.top + 1); return { out: [['PWM frequency', fr, 'Hz'], ['Resolution', bits, 'bits'], ['Smallest duty step', step, '%']], work: ['f_PWM = f_clk / (prescaler · (TOP + 1)) = ' + r(fr) + ' Hz', 'resolution = log2(TOP + 1) = ' + r(bits) + ' bits', 'Frequency and resolution trade against each other on the same timer: raising TOP buys duty steps and costs frequency, and there is no setting that improves both.'] }; },
      cases: [{ in: { f: 16000000, pre: 8, top: 255 }, expect: { 'PWM frequency': 7812.5, 'Resolution': 8 }, tol: 1e-9 }] },
    { id: 'arstnr-timer', title: 'Timer compare value for a control period', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('f', 'Clock', 'Hz', 1, 1e9, 16000000, { gt: true }), I('pre', 'Prescaler', '–', 1, 1024, 64, { int: true }), I('T', 'Wanted period', 's', 0, 10, 0.02, { gt: true }), I('width', 'Counter width', 'bits', 8, 32, 16, { int: true })],
      compute: function (v) { var ticks = v.f / v.pre * v.T, ocr = Math.round(ticks) - 1, max = Math.pow(2, v.width) - 1, act = (ocr + 1) * v.pre / v.f; return { out: [['Ticks needed', ticks, '–'], ['OCR value', ocr, '–'], ['Counter maximum', max, '–'], ['Actual period', act * 1000, 'ms'], ['Error', 100 * (act - v.T) / v.T, '%']], work: ['ticks = f / prescaler · T = ' + r(ticks), 'OCR = ticks − 1 = ' + ocr + (ocr > max ? ', WHICH DOES NOT FIT: raise the prescaler' : ', which fits'), 'actual = (OCR + 1) · prescaler / f = ' + r(act * 1000) + ' ms', 'An integer divider rarely hits a round period exactly. This is the same arithmetic as a UART divisor and has the same consequence.'] }; },
      cases: [{ in: { f: 16000000, pre: 64, T: 0.02, width: 16 }, expect: { 'Ticks needed': 5000, 'OCR value': 4999 }, tol: 1e-9 }] },
    { id: 'arstnr-baud', title: 'UART divisor and its error', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('f', 'Clock', 'Hz', 1, 1e9, 16000000, { gt: true }), I('baud', 'Wanted baud', 'baud', 1, 10000000, 250000, { gt: true }), I('u2x', 'Double speed (0 or 1)', '–', 0, 1, 0, { int: true })],
      compute: function (v) { var k = v.u2x ? 8 : 16, u = Math.round(v.f / (k * v.baud) - 1); if (u < 0) { u = 0; } var act = v.f / (k * (u + 1)), err = 100 * (act - v.baud) / v.baud; return { out: [['UBRR', u, '–'], ['Actual baud', act, 'baud'], ['Error', err, '%'], ['Within 2 % a side', Math.abs(err) <= 2 ? 1 : 0, '–']], work: ['UBRR = round(f / (' + k + ' · baud) − 1) = ' + u, 'actual = f / (' + k + ' · (UBRR + 1)) = ' + r(act) + ' baud', 'error = ' + r(err) + ' %', 'A frame is ten bit times, so roughly 2 per cent a side is the working limit. On a 16 MHz clock 250000 and 500000 divide exactly and 115200 does not, which makes the familiar rate the worst of the usual choices.'] }; },
      cases: [{ in: { f: 16000000, baud: 250000, u2x: 0 }, expect: { 'UBRR': 3, 'Actual baud': 250000, 'Error': 0 }, tol: 1e-9 }, { in: { f: 16000000, baud: 115200, u2x: 0 }, expect: { 'UBRR': 8 }, tol: 1e-9 }] },
    { id: 'arstnr-pid', title: 'Ziegler–Nichols PID from an oscillation', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('Ku', 'Ultimate gain', '–', 0, 1000, 2, { gt: true }), I('Tu', 'Oscillation period', 's', 0, 100, 0.5, { gt: true })],
      compute: function (v) { var kp = 0.6 * v.Ku, ti = v.Tu / 2, td = v.Tu / 8, ki = kp / ti, kd = kp * td; return { out: [['Kp', kp, '–'], ['Ti', ti, 's'], ['Td', td, 's'], ['Ki', ki, '1/s'], ['Kd', kd, 's']], work: ['classic PID: Kp = 0.6 Ku = ' + r(kp) + ', Ti = Tu / 2 = ' + r(ti) + ' s, Td = Tu / 8 = ' + r(td) + ' s', 'Ki = Kp / Ti = ' + r(ki) + ' and Kd = Kp · Td = ' + r(kd), 'This is a starting point and not a tuning. It assumes the loop oscillates cleanly at one frequency, which four wheels on soft mud do not, and nothing in the ARSTNR project has identified the plant well enough to justify an integral term at all.'] }; },
      cases: [{ in: { Ku: 2, Tu: 0.5 }, expect: { 'Kp': 1.2, 'Ki': 4.8, 'Kd': 0.075 }, tol: 1e-9 }] },
    { id: 'arstnr-storage', title: 'Log storage over a season', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('hz', 'Log rate', 'Hz', 0, 10000, 5, { gt: true }), I('bytes', 'Bytes per record', 'B', 1, 100000, 64, { int: true }), I('hpd', 'Hours a day', 'h', 0, 24, 8, { gt: true }), I('days', 'Days', 'd', 0, 3650, 30, { gt: true })],
      compute: function (v) { var recs = v.hz * 3600 * v.hpd * v.days, b = recs * v.bytes; return { out: [['Records', recs, '–'], ['Total', b / 1e6, 'MB'], ['Per day', b / v.days / 1e6, 'MB'], ['Per hour', b / (v.days * v.hpd) / 1e6, 'MB']], work: ['records = rate · 3600 · hours · days = ' + r(recs), 'bytes = records · size = ' + r(b / 1e6) + ' MB', 'At this size a season fits on anything, so capacity is never the question. Whether the record is still readable in two years, and whether anything indexes it, are the questions.'] }; },
      cases: [{ in: { hz: 5, bytes: 64, hpd: 8, days: 30 }, expect: { 'Total': 276.48 }, tol: 1e-6 }] },
    { id: 'arstnr-sonic', title: 'Ultrasonic echo to distance', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('us', 'Echo width', 'µs', 0, 100000, 11660, { gt: true }), I('c', 'Speed of sound', 'm/s', 1, 1000, 343, { gt: true }), I('tick', 'Control period', 'ms', 0, 1000, 20, { gt: true }), I('timeout', 'Out-of-range echo', 'ms', 0, 1000, 38, { gt: true })],
      compute: function (v) { var d = v.us * 1e-6 * v.c / 2, maxd = v.timeout * 1e-3 * v.c / 2, fits = v.us * 1e-3 <= v.tick ? 1 : 0; return { out: [['Distance', d, 'm'], ['Distance', d * 1000, 'mm'], ['Range at timeout', maxd, 'm'], ['Fits in one tick', fits, '–']], work: ['d = echo · c / 2 = ' + r(d) + ' m, because the sound travels there and back', 'an out-of-range echo takes ' + v.timeout + ' ms, which is ' + r(v.timeout / v.tick) + ' control periods on its own', 'Four rangers cannot be read inside one 20 ms tick by any arrangement: the limit is the speed of sound and not the speed of the processor, so they go one per tick in rotation.'] }; },
      cases: [{ in: { us: 11660, c: 343, tick: 20, timeout: 38 }, expect: { 'Distance': 1.99969 }, tol: 1e-4 }] },
    { id: 'arstnr-tilt', title: 'Tilt from an accelerometer', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('ax', 'Along-axis reading', 'm/s²', -20, 20, 1), I('az', 'Vertical reading', 'm/s²', -20, 20, 9.71), I('noise', 'Reading noise', 'm/s²', 0, 5, 0.05)],
      compute: function (v) { var a = Math.atan2(v.ax, v.az) * 180 / Math.PI, mag = Math.sqrt(v.ax * v.ax + v.az * v.az), sens = v.noise / mag * 180 / Math.PI; return { out: [['Tilt', a, '°'], ['Vector magnitude', mag, 'm/s²'], ['Angle noise', sens, '°']], work: ['θ = atan2(ax, az) = ' + r(a) + '°', 'magnitude = ' + r(mag) + ' m/s², which should read 9.807 at rest and is a free check on the sensor', 'Standard gravity is a DEFINED value, 9.80665 m/s², so an accelerometer scale calibrates at rest for nothing. A gyroscope bias calibrates at rest too, because at rest the true rate is zero; its SCALE needs a turntable nobody has.'] }; },
      cases: [{ in: { ax: 1, az: 9.71, noise: 0.05 }, expect: { 'Tilt': 5.87997 }, tol: 1e-4 }] },
    { id: 'arstnr-drift', title: 'Odometry drift from a wheel mismatch', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('e', 'Radius mismatch', '%', 0, 50, 1, { gt: true }), I('s', 'Path length', 'm', 0, 10000, 4, { gt: true }), I('b', 'Track width', 'm', 0, 5, 0.42, { gt: true }), I('tol', 'Cross-track tolerance', 'm', 0, 10, 0.3, { gt: true })],
      compute: function (v) { var m = v.e / 100, head = m * v.s / v.b, ct = m * v.s * v.s / (2 * v.b), sMax = Math.sqrt(2 * v.b * v.tol / m); return { out: [['Heading error', head * 180 / Math.PI, '°'], ['Cross-track error', ct, 'm'], ['Path to reach tolerance', sMax, 'm']], work: ['a mismatch e turns the machine at e / b radians per metre, so heading grows linearly and cross-track as the square', 'cross-track ≈ e s² / (2b) = ' + r(ct) + ' m', 'tolerance reached at s = √(2 b tol / e) = ' + r(sMax) + ' m', 'SMALL ANGLES ONLY. Past about 20° of heading error the formula stops meaning anything, which happens here by ' + r(0.35 * v.b / m) + ' m, so judge a dead-reckoning sensor over the distance it actually has to bridge and not over a distance that makes a tidy test.'] }; },
      cases: [{ in: { e: 1, s: 4, b: 0.42, tol: 0.3 }, expect: { 'Cross-track error': 0.190476, 'Heading error': 5.45674 }, tol: 1e-4 }] },
    { id: 'arstnr-gnss', title: 'GNSS accuracy statistics', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('sigma', 'Per-axis sigma', 'm', 0, 100, 0.3, { gt: true })],
      compute: function (v) { var d = v.sigma * Math.SQRT2, c = 1.1774 * v.sigma, r95 = 2.4477 * v.sigma; return { out: [['Per-axis (1σ)', v.sigma, 'm'], ['DRMS', d, 'm'], ['2DRMS', 2 * d, 'm'], ['CEP (50 %)', c, 'm'], ['R95 (95 %)', r95, 'm'], ['Worst over best', 2 * d / v.sigma, '×']], work: ['DRMS = σ√2 = ' + r(d) + ' m', 'CEP = 1.1774 σ = ' + r(c) + ' m and R95 = 2.4477 σ = ' + r(r95) + ' m', 'All five are correct and they span a factor of ' + r(2 * d / v.sigma) + '. A receiver quoted at one of them and a receiver quoted at another are not comparable, so write which you mean and assume the flattering one when reading somebody else.'] }; },
      cases: [{ in: { sigma: 0.3 }, expect: { 'DRMS': 0.424264, 'CEP (50 %)': 0.35322, 'R95 (95 %)': 0.73431 }, tol: 1e-4 }] },
    { id: 'arstnr-gsd', title: 'Camera ground sample distance', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('f', 'Focal length', 'mm', 0, 500, 3.04, { gt: true }), I('px', 'Pixel pitch', 'µm', 0, 100, 1.12, { gt: true }), I('h', 'Height above target', 'm', 0, 500, 1.5, { gt: true }), I('w', 'Sensor width', 'px', 1, 20000, 3280, { int: true })],
      compute: function (v) { var g = v.px * 1e-6 * v.h / (v.f * 1e-3), fov = g * v.w; return { out: [['Ground sample distance', g * 1000, 'mm/px'], ['Field of view width', fov, 'm'], ['Pixels across a 20 mm plug', 0.02 / g, '–']], work: ['GSD = pixel pitch · height / focal length = ' + r(g * 1000) + ' mm per pixel', 'field of view = GSD · sensor width = ' + r(fov) + ' m', 'A 20 mm soil plug is ' + r(0.02 / g) + ' pixels across, and that figure rather than the megapixel count decides whether a model can see it at all.'] }; },
      cases: [{ in: { f: 3.04, px: 1.12, h: 1.5, w: 3280 }, expect: { 'Ground sample distance': 0.552632 }, tol: 1e-5 }] },
    { id: 'arstnr-calib', title: 'Ganged calibration resolution', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('res', 'Instrument resolution', 'mm', 0, 100, 1, { gt: true }), I('n', 'Intervals measured as one', '–', 1, 1000, 10, { int: true }), I('q', 'Quantity measured', 'mm', 0, 10000, 80, { gt: true }), I('rot', 'Is it a rotation (0 or 1)', '–', 0, 1, 1, { int: true })],
      compute: function (v) { var div = v.rot ? v.n * 2 * Math.PI : v.n, per = v.res / div, pc = 100 * per / v.q; return { out: [['Divisor', div, '–'], ['Resolution per interval', per, 'mm'], ['As % of the quantity', pc, '%'], ['Improvement', div, '×']], work: ['reading n intervals as one length divides the error by n; for a rolled wheel each turn is 2πr, so the divisor is 2πn = ' + r(div), 'per interval = ' + r(per) + ' mm, which is ' + r(pc) + ' % of ' + v.q + ' mm', 'The INSTRUMENT does not improve. The quantity being read gets larger, which is the whole of the technique and it costs nothing but a chalk mark.'] }; },
      cases: [{ in: { res: 1, n: 10, q: 80, rot: 1 }, expect: { 'Resolution per interval': 0.0159155 }, tol: 1e-6 }] },
    { id: 'arstnr-errbudget', title: 'Combined uncertainty in quadrature', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('a', 'Contribution A', '%', 0, 1000, 0.5), I('b', 'Contribution B', '%', 0, 1000, 1), I('c', 'Contribution C', '%', 0, 1000, 2), I('d', 'Contribution D', '%', 0, 1000, 0)],
      compute: function (v) { var s = [v.a, v.b, v.c, v.d], q = Math.sqrt(s.reduce(function (t, x) { return t + x * x; }, 0)), lin = s.reduce(function (t, x) { return t + x; }, 0), big = Math.max.apply(null, s); return { out: [['In quadrature', q, '%'], ['Added linearly', lin, '%'], ['Largest alone', big, '%'], ['Quadrature over largest', q / big, '×']], work: ['quadrature = √(Σ x²) = ' + r(q) + ' %', 'linear = ' + r(lin) + ' %, which is the worst case and assumes every error sits at its limit in the same direction', 'The largest contribution alone is ' + r(big) + ' %, so the other three together add only ' + r(q - big) + ' points. Improve the largest contribution or improve nothing.'] }; },
      cases: [{ in: { a: 0.5, b: 1, c: 2, d: 0 }, expect: { 'In quadrature': 2.29129, 'Added linearly': 3.5 }, tol: 1e-4 }] },
    { id: 'arstnr-noise', title: 'Samples needed to know a spread', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('rel', 'Wanted precision on sigma', '%', 0, 100, 10, { gt: true }), I('gap', 'Interval between samples', 'm', 0, 1000, 0.2, { gt: true })],
      compute: function (v) { var rl = v.rel / 100, n = Math.ceil(1 + 1 / (2 * rl * rl)), len = n * v.gap; return { out: [['Samples', n, '–'], ['Row length', len, 'm'], ['Passes of 40 m', len / 40, '–']], work: ['the standard error of an estimated σ is σ / √(2(n − 1)), so n = 1 + 1 / (2 · rel²) = ' + n, 'at ' + v.gap + ' m a sample that is ' + r(len) + ' m of row', 'Halving the precision wanted quadruples the count, which is why a spread costs so much more to measure than a mean, and why a mean quoted without a spread is usually the cheap half of the answer.'] }; },
      cases: [{ in: { rel: 10, gap: 0.2 }, expect: { 'Samples': 51, 'Row length': 10.2 }, tol: 1e-9 }] },
    { id: 'arstnr-fusion', title: 'Inverse-variance sensor fusion', version: '1.0.0', group: 'Rice transplanting robot (ARSTNR)',
      inputs: [I('s1', 'Sigma, sensor 1', 'm', 0, 1000, 0.3, { gt: true }), I('s2', 'Sigma, sensor 2', 'm', 0, 1000, 0.05, { gt: true })],
      compute: function (v) { var w1 = 1 / (v.s1 * v.s1), w2 = 1 / (v.s2 * v.s2), f = 1 / Math.sqrt(w1 + w2); return { out: [['Fused sigma', f, 'm'], ['Weight on sensor 1', w1 / (w1 + w2), '–'], ['Weight on sensor 2', w2 / (w1 + w2), '–'], ['Better than the best', Math.min(v.s1, v.s2) / f, '×']], work: ['weights go as 1 / σ², so the fused σ = 1 / √(Σ 1/σ²) = ' + r(f) + ' m', 'sensor 1 carries ' + r(100 * w1 / (w1 + w2)) + ' % of the estimate and sensor 2 carries ' + r(100 * w2 / (w1 + w2)) + ' %', 'Fusing helps only when the two errors have DIFFERENT SHAPES: one noisy and bounded, the other smooth and drifting. Two sensors wrong in the same way stay wrong together, whatever the weights say.'] }; },
      cases: [{ in: { s1: 0.3, s2: 0.05 }, expect: { 'Fused sigma': 0.0493197 }, tol: 1e-6 }] },
  ];
  /* IEC 60072 / common European motor power ratings, kW */
  var IEC = [0.37, 0.55, 0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75, 90, 110, 132, 160, 200, 250, 315, 355, 400];

  /** Parses and validates raw inputs. Returns { values, errors: { name: message } }. */
  function validate(calc, raw) {
    var values = {}, errors = {};
    calc.inputs.forEach(function (f) {
      var s = String(raw[f.name] == null ? '' : raw[f.name]).trim().replace(',', '.');
      if (s === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) { errors[f.name] = f.label + ' must be a number'; return; }
      var n = parseFloat(s);
      if (f.choices) { if (!f.choices.some(function (c) { return c[0] === n; })) errors[f.name] = f.label + ': choose one of the options'; else values[f.name] = n; return; }
      if (f.integer && n !== Math.floor(n)) errors[f.name] = f.label + ' must be a whole number';
      else if (n < f.min || (f.gt && n === f.min)) errors[f.name] = f.label + ' must be ' + (f.gt ? 'greater than ' : 'at least ') + f.min + (f.unit ? ' ' + f.unit : '') + (f.min === 0 && !f.gt ? ' (negative values are not physical here)' : '');
      else if (n > f.max) errors[f.name] = f.label + ' must be at most ' + f.max + ' ' + f.unit;
      else if (f.nonzero && n === 0) errors[f.name] = f.label + ' must not be zero';
      values[f.name] = n;
    });
    if (!Object.keys(errors).length && calc.check) { var m = calc.check(values); if (m) errors._ = m; }
    return { values: values, errors: errors };
  }
  /** Runs a calculator. Returns { ok, errors } or { ok, out, work, version }. */
  function run(id, raw) {
    var c = byId[id];
    if (!c) throw new Error('Unknown calculator ' + id);
    var v = validate(c, raw);
    if (Object.keys(v.errors).length) return { ok: false, errors: v.errors };
    var res = c.compute(v.values);
    return { ok: true, values: v.values, out: res.out, work: res.work, version: c.version, id: id };
  }
  var byId = {};
  C.forEach(function (c) { byId[c.id] = c; });

  /** Plain-text calculation report (SBFA SRS 6.2): formula id and version, inputs with units, results, working, assumptions, timestamp. */
  function report(res) {
    var c = byId[res.id], n = c.sig || 4;
    var lines = ['AgroRobot Academy calculation report', 'Calculator: ' + c.title + ' (id ' + c.id + ', version ' + c.version + ')', 'Calculated: ' + new Date().toISOString(), '',
      'Inputs:'].concat(c.inputs.map(function (f) { var v = res.values[f.name]; var ch = f.choices && f.choices.filter(function (x) { return x[0] === v; })[0]; return '  ' + f.label + ' = ' + (ch ? ch[1] : v + (f.unit ? ' ' + f.unit : '')); }),
      ['', 'Results (' + n + ' significant figures):'], res.out.map(function (o) { return '  ' + o[0] + ' = ' + r(o[1], n) + ' ' + o[2]; }),
      ['', 'Working:'], res.work.map(function (w) { return '  ' + w; }),
      (c.assumptions || []).length ? ['', 'Assumptions:'].concat(c.assumptions.map(function (a) { return '  - ' + a; })) : [],
      ['', 'Status: Calculated (educational estimate). Not reviewed for design decisions.']);
    return [].concat.apply([], lines).join('\r\n') + '\r\n';
  }

  AR.calc = { list: C, get: function (id) { return byId[id]; }, validate: validate, run: run, report: report, e24Up: e24Up, IEC: IEC };
})();
