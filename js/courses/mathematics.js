/* Course: Engineering maths essentials. Original content, CC BY 4.0. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  var FIT_DEMO = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Least-squares line fit (educational)</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 1.5rem; max-width: 40rem; }
  textarea { width: 100%; height: 8rem; font-family: monospace; }
  .err { color: #b00020; font-weight: bold; }
</style>
</head>
<body>
<h1>Least-squares straight line</h1>
<p>One "x y" pair per line.</p>
<textarea id="data">0 0.12
1 2.05
2 3.98
3 6.10
4 7.95</textarea>
<button id="go">Fit</button>
<div id="out"></div>
<script>
function fit(pts) {
  var n = pts.length, sx = 0, sy = 0;
  pts.forEach(function (p) { sx += p[0]; sy += p[1]; });
  var mx = sx / n, my = sy / n, sxy = 0, sxx = 0;
  pts.forEach(function (p) { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) * (p[0] - mx); });
  if (sxx === 0) return null;
  var m = sxy / sxx, c = my - m * mx, ssr = 0, sst = 0;
  pts.forEach(function (p) { var e = p[1] - (m * p[0] + c); ssr += e * e; sst += (p[1] - my) * (p[1] - my); });
  return { m: m, c: c, r2: sst === 0 ? 1 : 1 - ssr / sst };
}
document.getElementById('go').addEventListener('click', function () {
  var pts = document.getElementById('data').value.trim().split(/\\n+/).map(function (l) {
    return l.trim().split(/[\\s,;]+/).map(Number);
  }).filter(function (p) { return p.length >= 2 && isFinite(p[0]) && isFinite(p[1]); });
  var o = document.getElementById('out');
  var r = pts.length >= 2 ? fit(pts) : null;
  if (!r) { o.innerHTML = '<p class="err">Need at least two points with different x values.</p>'; return; }
  o.innerHTML = '<p>y = ' + r.m.toFixed(4) + ' · x + ' + r.c.toFixed(4) + '<br>R² = ' + r.r2.toFixed(5) + ' (n = ' + pts.length + ')</p>';
});
document.getElementById('go').click();
</script>
</body>
</html>`;

  AR.courses.push({
    id: 'crs-engineering-maths',
    slug: 'engineering-maths',
    title: 'Engineering Maths Essentials',
    subject: 'mathematics',
    level: 'beginner',
    hours: 4,
    summary: 'SI units and prefixes, unit conversion and dimensional analysis, significant figures and rounding, and linear calibration by two points and least squares.',
    prerequisites: [],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: false,
    modules: [
      {
        title: 'Units',
        lessons: [
          {
            id: 'ls-math-si',
            slug: 'si-units-and-prefixes',
            title: 'SI units and prefixes',
            minutes: 25,
            objectives: [
              'Name the SI base units used in engineering.',
              'Use SI prefixes from nano to giga correctly.',
              'Write units and symbols in the correct form.'
            ],
            body: `
<p>The International System of Units (SI) defines seven <strong>base units</strong>; every other unit is derived from them.</p>
<div class="table-wrap"><table>
<tr><th>Quantity</th><th>Unit</th><th>Symbol</th></tr>
<tr><td>Length</td><td>metre</td><td>m</td></tr>
<tr><td>Mass</td><td>kilogram</td><td>kg</td></tr>
<tr><td>Time</td><td>second</td><td>s</td></tr>
<tr><td>Electric current</td><td>ampere</td><td>A</td></tr>
<tr><td>Thermodynamic temperature</td><td>kelvin</td><td>K</td></tr>
<tr><td>Amount of substance</td><td>mole</td><td>mol</td></tr>
<tr><td>Luminous intensity</td><td>candela</td><td>cd</td></tr>
</table></div>
<p>Derived units include the newton (N = kg·m/s²), joule (J = N·m), watt (W = J/s), pascal (Pa = N/m²) and volt (V = W/A).</p>
<h3>Prefixes</h3>
<div class="table-wrap"><table>
<tr><th>Prefix</th><th>Symbol</th><th>Factor</th></tr>
<tr><td>giga</td><td>G</td><td>10⁹</td></tr>
<tr><td>mega</td><td>M</td><td>10⁶</td></tr>
<tr><td>kilo</td><td>k</td><td>10³</td></tr>
<tr><td>centi</td><td>c</td><td>10⁻²</td></tr>
<tr><td>milli</td><td>m</td><td>10⁻³</td></tr>
<tr><td>micro</td><td>µ</td><td>10⁻⁶</td></tr>
<tr><td>nano</td><td>n</td><td>10⁻⁹</td></tr>
</table></div>
<h3>Writing rules</h3>
<ul>
<li>Case matters: <code>m</code> (milli) vs <code>M</code> (mega); <code>k</code> for kilo is lower case.</li>
<li>Leave a space between number and unit: 5 kW, not 5kW. (Exception: degrees of angle, 30°.)</li>
<li>Unit symbols do not take a plural "s" and are not abbreviations: 3 kg, not 3 kgs.</li>
<li>Prefixes apply to the whole unit with its power: 1 cm² = (10⁻² m)² = 10⁻⁴ m².</li>
</ul>`,
            formulas: [
              {
                id: 'f-math-prefix',
                name: 'Applying a prefix to a squared or cubed unit',
                expression: '1 (prefix·unit)ⁿ = (factor)ⁿ · unitⁿ',
                variables: [
                  { symbol: 'factor', meaning: 'prefix value, e.g. 10⁻³ for milli', unit: '1' },
                  { symbol: 'n', meaning: 'power of the unit', unit: '1' }
                ],
                assumptions: ['SI rule: the prefix is part of the unit symbol and is raised to the power with it.'],
                validity: 'Always.',
                example: '1 mm³ = (10⁻³ m)³ = 10⁻⁹ m³; 1 cm² = 10⁻⁴ m².'
              }
            ],
            examples: [
              { title: 'Prefix conversions', lang: 'text', code: `4.7 kΩ  = 4700 Ω
250 mA  = 0.25 A
3.3 µF  = 3.3 × 10⁻⁶ F
1 mm²   = 10⁻⁶ m²
1 L     = 1 dm³ = 10⁻³ m³`, runnable: false }
            ],
            mistakes: [
              'Writing MW when you mean mW (a factor of 10⁹).',
              'Converting cm² to m² by dividing by 100 instead of 10 000.',
              'Writing "Kg" or "KW" with a capital K.'
            ],
            summary: 'Seven SI base units; derived units such as N, J, W and Pa. Prefixes scale by powers of ten, are case-sensitive and are raised to the unit’s power.',
            references: [
              { title: 'BIPM – The International System of Units (SI Brochure)', url: 'https://www.bipm.org/en/publications/si-brochure' },
              { title: 'NIST Special Publication 811 – Guide for the Use of the SI', url: 'https://www.nist.gov/pml/special-publication-811' }
            ],
            exercises: [
              { id: 'ex-math-si-1', type: 'numeric', prompt: 'Express 250 mA in amperes.', answer: 0.25, tolerance: 0.0001, unit: 'A', explanation: '250 × 10⁻³ A = 0.25 A.' },
              { id: 'ex-math-si-2', type: 'numeric', prompt: 'How many m² is 25 cm²?', answer: 0.0025, tolerance: 0.000001, unit: 'm²', explanation: '1 cm² = 10⁻⁴ m², so 25 cm² = 25 × 10⁻⁴ = 0.0025 m².' },
              { id: 'ex-math-si-3', type: 'mc', prompt: 'Which is the correct way to write five kilowatts?', options: ['5KW', '5 Kw', '5 kW', '5 kws'], answer: 2, explanation: 'Lower-case k for kilo, capital W for watt, a space after the number, no plural.' },
              { id: 'ex-math-si-4', type: 'short', prompt: 'What is the SI base unit of mass (full name)?', accept: ['kilogram', 'kilogramme'], explanation: 'The kilogram (kg) is the only base unit with a prefix in its name.' }
            ],
            glossary: ['g-si-units', 'g-si-prefix']
          },
          {
            id: 'ls-math-conversion',
            slug: 'unit-conversion-dimensional-analysis',
            title: 'Unit conversion and dimensional analysis',
            minutes: 30,
            prerequisites: ['ls-math-si'],
            objectives: [
              'Convert units by multiplying by factors equal to one.',
              'Check equations with dimensional analysis.',
              'Convert common engineering quantities (km/h, kWh, L/min).'
            ],
            body: `
<h3>Multiply by one</h3>
<p>A conversion factor is a fraction equal to one, such as (1000 m / 1 km) or (1 h / 3600 s). Multiply by it and cancel units like algebra:</p>
<p>72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 20 m/s.</p>
<h3>Common conversions</h3>
<div class="table-wrap"><table>
<tr><th>From</th><th>To</th><th>Factor</th></tr>
<tr><td>km/h</td><td>m/s</td><td>÷ 3.6</td></tr>
<tr><td>kWh</td><td>MJ</td><td>× 3.6</td></tr>
<tr><td>L/min</td><td>m³/s</td><td>÷ 60 000</td></tr>
<tr><td>rpm</td><td>rad/s</td><td>× 2π/60</td></tr>
<tr><td>°C</td><td>K</td><td>+ 273.15</td></tr>
</table></div>
<h3>Dimensional analysis</h3>
<p>Every valid physical equation is dimensionally consistent: both sides have the same units, and you can only add quantities with the same units. Check P = τ · ω: N·m × rad/s = N·m/s = J/s = W (the radian is dimensionless). If you had used rpm, you would get N·m·rev/min, which is not watts without the 2π/60 factor.</p>
<p>Use it to catch errors: if your "energy" comes out in kW, you forgot a time; if a "flow" is in L, you forgot a per-hour.</p>`,
            formulas: [
              {
                id: 'f-math-kmh',
                name: 'km/h to m/s',
                expression: 'v[m/s] = v[km/h] / 3.6',
                variables: [
                  { symbol: 'v[km/h]', meaning: 'speed in kilometres per hour', unit: 'km/h' },
                  { symbol: 'v[m/s]', meaning: 'speed in metres per second', unit: 'm/s' }
                ],
                assumptions: ['Exact: 1000 m / 3600 s = 1/3.6.'],
                validity: 'Always.',
                example: '72 km/h / 3.6 = 20 m/s.'
              },
              {
                id: 'f-math-flow',
                name: 'L/min to m³/s',
                expression: 'Q[m³/s] = Q[L/min] / 60 000',
                variables: [
                  { symbol: 'Q[L/min]', meaning: 'flow in litres per minute', unit: 'L/min' },
                  { symbol: 'Q[m³/s]', meaning: 'flow in cubic metres per second', unit: 'm³/s' }
                ],
                assumptions: ['1 L = 10⁻³ m³; 1 min = 60 s.'],
                validity: 'Always.',
                example: '250 L/min / 60 000 = 0.004167 m³/s.'
              }
            ],
            examples: [
              { title: 'Chained conversion', lang: 'text', code: `2.5 kWh → J:
  2.5 kWh × (1000 W / 1 kW) × (3600 s / 1 h) = 9 000 000 W·s = 9.0 MJ
Check units: W·s = (J/s)·s = J  ✓`, runnable: false }
            ],
            mistakes: [
              'Multiplying by 3.6 when converting km/h to m/s (it should be a division).',
              'Adding quantities with different units, such as m + m².',
              'Forgetting that °C differences equal K differences, but absolute values differ by 273.15.'
            ],
            summary: 'Convert by multiplying by factors equal to one and cancelling units. Dimensional analysis checks that both sides of an equation have the same units and quickly finds forgotten factors.',
            references: [
              { title: 'NIST Special Publication 811 – Guide for the Use of the SI', url: 'https://www.nist.gov/pml/special-publication-811' }
            ],
            exercises: [
              { id: 'ex-math-cv-1', type: 'numeric', prompt: 'A robot drives at 5.4 km/h. Speed in m/s?', answer: 1.5, tolerance: 0.001, unit: 'm/s', explanation: '5.4 / 3.6 = 1.5 m/s.' },
              { id: 'ex-math-cv-2', type: 'numeric', prompt: 'Convert 2.5 kWh to MJ.', answer: 9, tolerance: 0.001, unit: 'MJ', explanation: '2.5 × 3.6 = 9 MJ (= 9 000 000 J).' },
              { id: 'ex-math-cv-3', type: 'mc', prompt: 'Which result is dimensionally an energy?', options: ['kW', 'kW × h', 'kW / h', 'J / s'], answer: 1, explanation: 'Power × time is energy. kW and J/s are power; kW/h is a rate of change of power.' },
              { id: 'ex-math-cv-4', type: 'fill', prompt: 'To convert km/h to m/s, divide by ___.', accept: ['3.6', '3,6'], explanation: '1 km/h = 1000 m / 3600 s = 1/3.6 m/s.' }
            ],
            glossary: ['g-dimensional-analysis', 'g-si-units']
          }
        ]
      },
      {
        title: 'Numbers and data',
        lessons: [
          {
            id: 'ls-math-sigfigs',
            slug: 'significant-figures-and-rounding',
            title: 'Significant figures and rounding',
            minutes: 25,
            objectives: [
              'Count significant figures.',
              'Round results to a sensible precision.',
              'Explain why displays round but calculations keep full precision.'
            ],
            body: `
<h3>Counting significant figures</h3>
<ul>
<li>Non-zero digits are significant: 123 has 3.</li>
<li>Zeros between non-zero digits are significant: 1005 has 4.</li>
<li>Leading zeros are not: 0.0045 has 2.</li>
<li>Trailing zeros after a decimal point are: 0.004560 has 4.</li>
<li>Trailing zeros in a whole number are ambiguous (1200); use scientific notation, 1.20 × 10³, to show 3.</li>
</ul>
<h3>Rules of thumb</h3>
<p>Multiplication and division: keep as many significant figures as the least precise input. 12.3 × 4.56 = 56.088 → 56.1. Addition and subtraction: keep the decimal places of the least precise input. 12.3 + 4.56 = 16.86 → 16.9.</p>
<h3>Display rounding versus calculation precision</h3>
<p>Round only what you <strong>show</strong>, never what you <strong>compute with</strong>. Intermediate rounding accumulates error. In the biogas example, using LHV<sub>CH4</sub> = 9.944 kWh/m³ gives V = 91.94 m³; rounding it early to 9.9 gives 92.35 m³, a 0.45 % error from one step. In software, keep full floating-point values and format only at output (for example <code>value.toFixed(2)</code> at display time).</p>
<div class="note">Floating-point numbers cannot represent most decimal fractions exactly (0.1 + 0.2 is 0.30000000000000004 in JavaScript). Compare with a tolerance, not with ===.</div>`,
            formulas: [
              {
                id: 'f-math-rel-error',
                name: 'Relative error',
                expression: 'e_rel = |x_approx − x_true| / |x_true|',
                variables: [
                  { symbol: 'e_rel', meaning: 'relative error', unit: '1 (often %)' },
                  { symbol: 'x_approx', meaning: 'approximate value', unit: 'any' },
                  { symbol: 'x_true', meaning: 'reference value', unit: 'same as x_approx' }
                ],
                assumptions: ['x_true ≠ 0.'],
                validity: 'Always, when a reference value exists.',
                example: '|92.35 − 91.94| / 91.94 = 0.0045 = 0.45 %.'
              }
            ],
            examples: [
              { title: 'Round at the end', lang: 'js', code: `const lhv = 35.8 / 3.6;                  // 9.944444...
const V = 192 / (0.6 * lhv * 0.35);      // full precision
console.log(V.toFixed(2));                // "91.94"  (display only)
const Vbad = 192 / (0.6 * 9.9 * 0.35);   // rounded too early
console.log(Vbad.toFixed(2));             // "92.35"`, runnable: false }
            ],
            mistakes: [
              'Rounding intermediate values and carrying the rounded numbers forward.',
              'Reporting 10 digits from a sensor that is accurate to 2.',
              'Comparing floating-point results with exact equality.'
            ],
            summary: 'Count significant figures carefully, report results to a precision the inputs justify, and round only for display: calculations keep full precision.',
            references: [
              { title: 'NIST Special Publication 811 – Guide for the Use of the SI (rounding numbers, Appendix B.7)', url: 'https://www.nist.gov/pml/special-publication-811' }
            ],
            exercises: [
              { id: 'ex-math-sf-1', type: 'mc', prompt: 'How many significant figures does 0.004560 have?', options: ['2', '3', '4', '7'], answer: 2, explanation: 'Leading zeros do not count; 4, 5, 6 and the trailing 0 after the decimal point do: 4 significant figures.' },
              { id: 'ex-math-sf-2', type: 'numeric', prompt: 'Compute 12.3 × 4.56 and give it to the correct number of significant figures.', answer: 56.1, tolerance: 0.001, unit: '(no unit)', explanation: '12.3 × 4.56 = 56.088; the least precise input has 3 significant figures → 56.1.' },
              { id: 'ex-math-sf-3', type: 'short', prompt: 'Should a program round intermediate values or only the displayed result? Answer "intermediate" or "displayed".', accept: ['displayed', 'display', 'only the displayed result', 'displayed result'], explanation: 'Only the displayed result should be rounded; intermediate rounding accumulates error.' }
            ],
            glossary: ['g-significant-figures']
          },
          {
            id: 'ls-math-calibration',
            slug: 'linear-calibration',
            title: 'Linear calibration: two-point and least squares',
            minutes: 40,
            prerequisites: ['ls-math-sigfigs'],
            objectives: [
              'Build a two-point linear calibration.',
              'Compute a least-squares line and its R².',
              'Interpret R² and residuals critically.'
            ],
            body: `
<p>Many sensors give a raw value (ADC counts, voltage) that must be turned into a physical quantity. If the relationship is close to a straight line, y = m · x + c.</p>
<h3>Two-point calibration</h3>
<p>Measure two references (x<sub>1</sub>, y<sub>1</sub>) and (x<sub>2</sub>, y<sub>2</sub>): m = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>), c = y<sub>1</sub> − m · x<sub>1</sub>. Example: a temperature sensor reads 1.1 V at 20 °C and 3.1 V at 80 °C. m = 60 / 2.0 = 30 °C/V, c = 20 − 30 × 1.1 = −13 °C. At 2.0 V: 30 × 2.0 − 13 = 47 °C.</p>
<p>Two points always fit exactly, so you learn nothing about noise or non-linearity.</p>
<h3>Least squares</h3>
<p>With n ≥ 3 points, choose m and c that minimise the sum of squared residuals Σ(y<sub>i</sub> − (m x<sub>i</sub> + c))²:</p>
<p>m = Σ(x<sub>i</sub> − x̄)(y<sub>i</sub> − ȳ) / Σ(x<sub>i</sub> − x̄)², c = ȳ − m · x̄.</p>
<h3>R², the coefficient of determination</h3>
<p>R² = 1 − SS<sub>res</sub> / SS<sub>tot</sub>, where SS<sub>res</sub> = Σ(y<sub>i</sub> − ŷ<sub>i</sub>)² and SS<sub>tot</sub> = Σ(y<sub>i</sub> − ȳ)². R² = 1 means a perfect fit. A high R² does <em>not</em> prove the relationship is linear: always plot the residuals and look for a pattern (curvature).</p>
<h3>Worked fit</h3>
<div class="table-wrap"><table>
<tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><th>y</th><td>0.12</td><td>2.05</td><td>3.98</td><td>6.10</td><td>7.95</td></tr>
</table></div>
<p>x̄ = 2, ȳ = 20.20 / 5 = 4.04. Σ(x − x̄)² = 4 + 1 + 0 + 1 + 4 = 10. Σ(x − x̄)(y − ȳ) = (−2)(−3.92) + (−1)(−1.99) + 0 + (1)(2.06) + (2)(3.91) = 7.84 + 1.99 + 2.06 + 7.82 = 19.71. m = 19.71 / 10 = 1.971; c = 4.04 − 1.971 × 2 = 0.098. SS<sub>res</sub> = 0.01339, SS<sub>tot</sub> = 38.8618, R² = 1 − 0.01339 / 38.8618 = 0.99966.</p>`,
            formulas: [
              {
                id: 'f-math-two-point',
                name: 'Two-point line',
                expression: 'm = (y₂ − y₁)/(x₂ − x₁) ;  c = y₁ − m · x₁',
                variables: [
                  { symbol: 'm', meaning: 'slope', unit: 'units of y per unit of x' },
                  { symbol: 'c', meaning: 'intercept', unit: 'units of y' },
                  { symbol: 'x₁, x₂', meaning: 'raw readings at the references', unit: 'raw unit' },
                  { symbol: 'y₁, y₂', meaning: 'reference values', unit: 'physical unit' }
                ],
                assumptions: ['Linear response between the points.'],
                validity: 'x₂ ≠ x₁; interpolation only.',
                example: '(1.1 V, 20 °C), (3.1 V, 80 °C) → m = 30 °C/V, c = −13 °C.'
              },
              {
                id: 'f-math-lsq',
                name: 'Least-squares slope and intercept',
                expression: 'm = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)² ;  c = ȳ − m · x̄',
                variables: [
                  { symbol: 'xᵢ, yᵢ', meaning: 'data pairs', unit: 'raw, physical' },
                  { symbol: 'x̄, ȳ', meaning: 'means of x and y', unit: 'raw, physical' },
                  { symbol: 'm, c', meaning: 'slope and intercept', unit: 'as above' }
                ],
                assumptions: ['Errors mainly in y; x known accurately.', 'Errors independent with constant variance.'],
                validity: 'n ≥ 2 with at least two distinct x values; meaningful for n ≥ 3.',
                example: 'Data above: m = 19.71 / 10 = 1.971, c = 4.04 − 3.942 = 0.098.'
              },
              {
                id: 'f-math-r2',
                name: 'Coefficient of determination',
                expression: 'R² = 1 − Σ(yᵢ − ŷᵢ)² / Σ(yᵢ − ȳ)²',
                variables: [
                  { symbol: 'R²', meaning: 'coefficient of determination', unit: '1' },
                  { symbol: 'ŷᵢ', meaning: 'fitted value m·xᵢ + c', unit: 'physical' },
                  { symbol: 'ȳ', meaning: 'mean of y', unit: 'physical' }
                ],
                assumptions: ['Least-squares fit with an intercept (then 0 ≤ R² ≤ 1).'],
                validity: 'Describes fit quality on these data; does not prove linearity or accuracy.',
                example: 'R² = 1 − 0.01339 / 38.8618 = 0.99966.'
              }
            ],
            examples: [
              { title: 'Least-squares fit in the browser', lang: 'html', code: FIT_DEMO, runnable: 'web' }
            ],
            mistakes: [
              'Using a two-point calibration and claiming it is "accurate" without a check point.',
              'Treating R² = 0.99 as proof of a good calibration without looking at residuals.',
              'Extrapolating far outside the calibrated range.'
            ],
            summary: 'Two points give an exact line but no error estimate. Least squares fits n points: m = Sxy/Sxx, c = ȳ − m x̄, and R² = 1 − SSres/SStot measures fit quality; always check residuals.',
            references: [
              { title: 'NIST/SEMATECH e-Handbook of Statistical Methods', url: 'https://www.itl.nist.gov/div898/handbook/' }
            ],
            exercises: [
              { id: 'ex-math-cal-1', type: 'numeric', prompt: 'Sensor: 1.1 V at 20 °C, 3.1 V at 80 °C. What temperature does 2.0 V indicate?', answer: 47, tolerance: 0.01, unit: '°C', explanation: 'm = (80 − 20)/(3.1 − 1.1) = 30 °C/V; c = 20 − 30 × 1.1 = −13 °C; T = 30 × 2.0 − 13 = 47 °C.' },
              { id: 'ex-math-cal-2', type: 'numeric', prompt: 'For x = 0, 1, 2, 3, 4 and y = 0.12, 2.05, 3.98, 6.10, 7.95, what is the least-squares slope?', answer: 1.971, tolerance: 0.001, unit: 'y per x', explanation: 'x̄ = 2, ȳ = 4.04, Sxx = 10, Sxy = 19.71 → m = 1.971.' },
              { id: 'ex-math-cal-3', type: 'mc', prompt: 'A fit has R² = 0.995 but the residuals form a clear U shape. What does this suggest?', options: ['The fit is perfect', 'The relationship is probably curved; a straight line is not the right model', 'There is not enough data to compute R²', 'The slope is negative'], answer: 1, explanation: 'A systematic pattern in residuals reveals non-linearity even when R² is high.' },
              { id: 'ex-math-cal-4', type: 'multi', prompt: 'Which statements about R² (linear least squares with intercept) are true?', options: ['R² = 1 means all points lie on the line', 'R² near 1 proves the sensor is accurate', 'R² = 1 − SSres/SStot', 'R² can be checked together with residual plots'], answer: [0, 2, 3], explanation: 'R² describes fit to these data only; it says nothing about accuracy against a true reference.' }
            ],
            glossary: ['g-calibration', 'g-least-squares', 'g-r-squared']
          }
        ]
      }
    ]
  });
})();
