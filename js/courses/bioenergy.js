/* Course: Bioenergy engineering (biogas, microbial fuel cells, plant microbial fuel cells).
   Original content, CC BY 4.0. Educational only: not a validated engineering design. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  var BIOGAS_CALC = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Biogas volume calculator (educational)</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 1.5rem; max-width: 40rem; }
  label { display: block; margin-top: .6rem; }
  input { width: 8rem; }
  .err { color: #b00020; font-weight: bold; }
  .out { margin-top: 1rem; padding: .8rem; background: #eef6ee; }
  small { color: #555; }
</style>
</head>
<body>
<h1>Biogas volume calculator</h1>
<p><small>Educational tool. Normal conditions (0 °C, 101.325 kPa), LHV basis, constant load, no parasitic load.</small></p>
<label>Electrical load P (kW) <input id="p" type="number" value="8" step="any"></label>
<label>Duration t (h) <input id="t" type="number" value="24" step="any"></label>
<label>Methane fraction x (0–1) <input id="x" type="number" value="0.60" step="any"></label>
<label>Electrical efficiency η<sub>e</sub> (0–1) <input id="eta" type="number" value="0.35" step="any"></label>
<label>LHV of methane (MJ/m³) <input id="lhv" type="number" value="35.8" step="any"></label>
<button id="go">Calculate</button>
<div id="res" class="out"></div>
<script>
function calc(P, t, x, eta, lhvMJ) {
  var errors = [];
  if (!(P > 0)) errors.push('Load must be greater than 0 kW.');
  if (!(t > 0)) errors.push('Duration must be greater than 0 h (negative or zero duration rejected).');
  if (!(x > 0 && x <= 1)) errors.push('Methane fraction must be in (0, 1].');
  if (!(eta > 0 && eta <= 1)) errors.push('Efficiency must be in (0, 1] (zero efficiency rejected: it would need infinite fuel).');
  if (!(lhvMJ > 0)) errors.push('LHV must be greater than 0.');
  if (errors.length) return { errors: errors };
  var E = P * t;                    // kWh electrical
  var lhvCH4 = lhvMJ / 3.6;         // kWh per m3 of methane
  var lhvBiogas = lhvCH4 * x;       // kWh per m3 of biogas
  var fuel = E / eta;               // kWh of fuel energy (LHV)
  var V = fuel / lhvBiogas;         // m3 of biogas
  return { E: E, lhvCH4: lhvCH4, lhvBiogas: lhvBiogas, fuel: fuel, V: V };
}
document.getElementById('go').addEventListener('click', function () {
  var r = calc(parseFloat(document.getElementById('p').value),
               parseFloat(document.getElementById('t').value),
               parseFloat(document.getElementById('x').value),
               parseFloat(document.getElementById('eta').value),
               parseFloat(document.getElementById('lhv').value));
  var out = document.getElementById('res');
  if (r.errors) { out.innerHTML = '<p class="err">' + r.errors.join('<br>') + '</p>'; return; }
  out.innerHTML =
    'Electrical energy E = ' + r.E.toFixed(1) + ' kWh<br>' +
    'LHV of methane = ' + r.lhvCH4.toFixed(3) + ' kWh/m³<br>' +
    'LHV of biogas = ' + r.lhvBiogas.toFixed(3) + ' kWh/m³<br>' +
    'Fuel energy needed = ' + r.fuel.toFixed(1) + ' kWh<br>' +
    '<strong>Biogas volume V = ' + r.V.toFixed(2) + ' m³ (normal conditions)</strong>';
});
document.getElementById('go').click();
</script>
</body>
</html>`;

  AR.courses.push({
    id: 'crs-bioenergy-engineering',
    slug: 'bioenergy-engineering',
    title: 'Bioenergy Engineering: Biogas and Microbial Fuel Cells',
    subject: 'bioenergy',
    level: 'intermediate',
    hours: 7,
    summary: 'Energy and power balances for farm energy, anaerobic digestion and biogas (including safety), and an honest feasibility check of microbial and plant microbial fuel cells against a real 8 kW farm load.',
    prerequisites: ['engineering-maths'],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: true,
    modules: [
      {
        title: 'Energy fundamentals',
        lessons: [
          {
            id: 'ls-bio-energy-power',
            slug: 'energy-and-power-balances',
            title: 'Energy and power balances',
            minutes: 40,
            objectives: [
              'Distinguish power (kW) from energy (kWh) and convert between them using time.',
              'Convert between MJ and kWh using 1 kWh = 3.6 MJ.',
              'Multiply efficiencies along a conversion chain and read a Sankey-style energy balance.'
            ],
            body: `
<p>Most mistakes in energy projects start with mixing up <strong>power</strong> and <strong>energy</strong>. Power is a <em>rate</em>: how fast energy is delivered or used, measured in watts (W) or kilowatts (kW). Energy is an <em>amount</em>: power multiplied by the time it flows, measured in joules (J), megajoules (MJ) or kilowatt-hours (kWh).</p>
<h3>Power × time = energy</h3>
<p>A pump drawing 2 kW for 3 hours uses 2 kW × 3 h = 6 kWh. The same pump running for 30 minutes uses 2 kW × 0.5 h = 1 kWh. A kilowatt-hour is not "kilowatts per hour"; it is kilowatts <em>multiplied by</em> hours.</p>
<h3>Joules and kilowatt-hours</h3>
<p>One watt is one joule per second. One kilowatt-hour is therefore 1000 J/s × 3600 s = 3 600 000 J = <strong>3.6 MJ</strong>. Fuel properties (such as the heating value of methane) are usually given in MJ, while electricity is billed in kWh, so you will use this conversion constantly.</p>
<div class="table-wrap"><table>
<tr><th>Quantity</th><th>Symbol</th><th>SI unit</th><th>Practical unit</th></tr>
<tr><td>Power</td><td>P</td><td>W (J/s)</td><td>kW</td></tr>
<tr><td>Energy</td><td>E</td><td>J</td><td>kWh, MJ</td></tr>
<tr><td>Efficiency</td><td>η</td><td>dimensionless</td><td>% or fraction</td></tr>
</table></div>
<h3>Efficiency chains</h3>
<p>Efficiency is useful output divided by input: η = E<sub>out</sub> / E<sub>in</sub>. When energy passes through several stages in series, the overall efficiency is the <strong>product</strong> of the stage efficiencies. For example, a gas engine with 38 % shaft efficiency driving a generator with 94 % efficiency gives 0.38 × 0.94 ≈ 0.357, about 36 % from fuel to electricity. Efficiencies never add, and each stage can only lose energy, never create it.</p>
<h3>Sankey thinking</h3>
<p>A Sankey diagram draws each energy flow as an arrow whose width is proportional to its size. Even without drawing one, think in the same way: start from 100 units of fuel energy and follow where every unit goes. For a small biogas combined heat and power (CHP) unit, an indicative split is about 35 units electricity, about 45 units recoverable heat and about 20 units lost (exhaust, radiation). The arrows out must add up to the arrow in; if your numbers do not balance, something is missing.</p>
<div class="diagram">Fuel (biogas, LHV) 100 → Electricity 35 | Useful heat 45 | Losses 20</div>
<div class="note">Indicative numbers only. Real CHP electrical efficiencies for small engines are typically around 30–40 %, depending on size and model; always use the manufacturer’s datasheet for a design.</div>
<h3>Heating value basis</h3>
<p>Fuels have a <strong>higher heating value</strong> (HHV, water in the exhaust condensed) and a <strong>lower heating value</strong> (LHV, water stays as vapour). Engine efficiencies are normally quoted on an LHV basis, so the LHV must be used with them. Mixing bases gives errors of about 10 % for methane.</p>`,
            formulas: [
              {
                id: 'f-bio-energy',
                name: 'Energy from constant power',
                expression: 'E = P · t',
                variables: [
                  { symbol: 'E', meaning: 'energy', unit: 'kWh (or J)' },
                  { symbol: 'P', meaning: 'constant power', unit: 'kW (or W)' },
                  { symbol: 't', meaning: 'duration', unit: 'h (or s)' }
                ],
                assumptions: ['Power is constant over the interval (otherwise integrate or average).', 'Units are consistent: kW with h gives kWh; W with s gives J.'],
                validity: 't > 0 and P ≥ 0. A negative duration has no physical meaning and must be rejected.',
                example: 'P = 8 kW, t = 24 h → E = 8 × 24 = 192 kWh.'
              },
              {
                id: 'f-bio-kwh-mj',
                name: 'kWh to MJ conversion',
                expression: 'E[MJ] = 3.6 · E[kWh]',
                variables: [
                  { symbol: 'E[kWh]', meaning: 'energy in kilowatt-hours', unit: 'kWh' },
                  { symbol: 'E[MJ]', meaning: 'energy in megajoules', unit: 'MJ' }
                ],
                assumptions: ['Exact by definition: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.'],
                validity: 'Always valid (exact unit identity).',
                example: '192 kWh × 3.6 MJ/kWh = 691.2 MJ; 35.8 MJ ÷ 3.6 = 9.944 kWh.'
              },
              {
                id: 'f-bio-eta-chain',
                name: 'Overall efficiency of stages in series',
                expression: 'η_total = η₁ · η₂ · … · ηₙ',
                variables: [
                  { symbol: 'η_total', meaning: 'overall efficiency', unit: '1 (dimensionless)' },
                  { symbol: 'ηᵢ', meaning: 'efficiency of stage i', unit: '1 (dimensionless)' }
                ],
                assumptions: ['Stages are in series and each stage’s output is the next stage’s input.', 'All efficiencies on the same heating-value basis.'],
                validity: '0 < ηᵢ ≤ 1 for each stage.',
                example: 'Engine 0.38 × generator 0.94 = 0.3572 ≈ 35.7 %.'
              }
            ],
            examples: [
              {
                title: 'Power, energy and an efficiency chain',
                lang: 'text',
                code: `Irrigation pump: 1.5 kW for 4 h
  E = 1.5 kW × 4 h = 6 kWh = 6 × 3.6 MJ = 21.6 MJ

Diesel generator chain (indicative):
  engine 0.36 × alternator 0.92 = 0.3312  → 33.1 % fuel → electricity
  fuel energy needed for 6 kWh = 6 / 0.3312 = 18.12 kWh (LHV) = 65.2 MJ`,
                runnable: false
              }
            ],
            mistakes: [
              'Writing "kW per hour" or "kWh per hour" when you mean kW.',
              'Adding efficiencies instead of multiplying them.',
              'Using a higher heating value with an engine efficiency quoted on an LHV basis.',
              'Forgetting that 1 kWh is 3.6 MJ, not 3.6 kJ or 36 MJ.'
            ],
            summary: 'Power (kW) is a rate, energy (kWh or MJ) is an amount: E = P · t, and 1 kWh = 3.6 MJ exactly. Efficiencies in series multiply, and a Sankey-style balance must account for every unit of input energy.',
            references: [
              { title: 'BIPM – The International System of Units (SI Brochure)', url: 'https://www.bipm.org/en/publications/si-brochure' }
            ],
            exercises: [
              { id: 'ex-bio-ep-1', type: 'numeric', prompt: 'A milk cooler draws a constant 3 kW for 5 h. How much energy does it use, in MJ?', answer: 54, tolerance: 0.1, unit: 'MJ', explanation: 'E = 3 kW × 5 h = 15 kWh; 15 kWh × 3.6 MJ/kWh = 54 MJ.' },
              { id: 'ex-bio-ep-2', type: 'mc', prompt: 'An engine (40 %) drives a generator (95 %). What is the overall fuel-to-electricity efficiency?', options: ['135 %', '38 %', '55 %', '42.1 %'], answer: 1, explanation: 'Efficiencies in series multiply: 0.40 × 0.95 = 0.38 = 38 %.' },
              { id: 'ex-bio-ep-3', type: 'fill', prompt: 'One kilowatt-hour equals ___ MJ.', accept: ['3.6', '3,6'], explanation: '1 kWh = 1000 J/s × 3600 s = 3.6 × 10⁶ J = 3.6 MJ.' },
              { id: 'ex-bio-ep-4', type: 'multi', prompt: 'Which of these are units of energy?', options: ['kWh', 'kW', 'MJ', 'J/s'], answer: [0, 2], explanation: 'kWh and MJ are energy. kW and J/s (= W) are power.' }
            ],
            glossary: ['g-power', 'g-kilowatt-hour', 'g-efficiency', 'g-sankey', 'g-lhv']
          },
          {
            id: 'ls-bio-8kw-example',
            slug: 'worked-example-8kw-farm',
            title: 'Worked example: biogas for an 8 kW farm load',
            minutes: 45,
            prerequisites: ['ls-bio-energy-power'],
            objectives: [
              'Compute the daily electrical energy of a constant load.',
              'Compute the biogas volume needed using V = E / (LHV × η_e) and state every assumption.',
              'Recognise and reject invalid inputs such as negative duration or zero efficiency.'
            ],
            body: `
<p>This lesson works through one complete sizing calculation. It is the reference case used by later lessons to judge whether other technologies are feasible.</p>
<h3>The problem</h3>
<p>A farm has a constant electrical demand of <strong>8 kW</strong>, 24 hours a day. How much biogas per day must an engine-generator burn to supply it?</p>
<h3>Assumptions (state them every time)</h3>
<ul>
<li>Constant load of 8 kW for the full 24 h (no peaks, no start-up surges).</li>
<li>No parasitic load: the digester’s own pumps, mixers and heating are ignored (in reality they take a share of the output).</li>
<li>Gas volumes are at <strong>normal conditions</strong>: 0 °C and 101.325 kPa (often written m³ or Nm³ at 0 °C).</li>
<li>Heating values are on a <strong>lower heating value (LHV)</strong> basis, matching how engine efficiency is quoted.</li>
<li>LHV of methane ≈ 35.8 MJ/m³ at 0 °C, 101.325 kPa. This follows from the molar LHV of methane (about 802.3 kJ/mol) divided by the ideal-gas molar volume (22.414 L/mol): 802.3 / 22.414 ≈ 35.79 MJ/m³.</li>
<li>Biogas methane fraction x = 60 % by volume; the CO<sub>2</sub> and trace gases contribute no heating value.</li>
<li>Engine-generator electrical efficiency η<sub>e</sub> = 35 % (LHV basis), constant at this load.</li>
</ul>
<h3>Step 1: daily electrical energy</h3>
<p>E = P · t = 8 kW × 24 h = <strong>192 kWh/day</strong> (= 691.2 MJ/day).</p>
<h3>Step 2: heating value of the biogas</h3>
<p>LHV<sub>CH4</sub> = 35.8 MJ/m³ ÷ 3.6 MJ/kWh = 9.944 kWh/m³.<br>
LHV<sub>biogas</sub> = x · LHV<sub>CH4</sub> = 0.60 × 9.944 = <strong>5.967 kWh/m³</strong>.</p>
<h3>Step 3: fuel energy required</h3>
<p>Only 35 % of the fuel energy becomes electricity, so the fuel energy is E / η<sub>e</sub> = 192 / 0.35 = <strong>548.6 kWh/day</strong>.</p>
<h3>Step 4: biogas volume</h3>
<p>V = E / (LHV<sub>biogas</sub> × η<sub>e</sub>) = 192 / (5.967 × 0.35) = 192 / 2.088 ≈ <strong>91.9 m³ of biogas per day</strong> (normal conditions), about 3.83 m³/h. That is about 55.2 m³ of pure methane per day.</p>
<div class="info">Keep full precision in the calculation and round only the final answer: with unrounded values V = 91.94 m³/day.</div>
<h3>Sensitivity</h3>
<div class="table-wrap"><table>
<tr><th>Case</th><th>x</th><th>η<sub>e</sub></th><th>V (m³/day)</th></tr>
<tr><td>Base case</td><td>0.60</td><td>0.35</td><td>91.9</td></tr>
<tr><td>Lower efficiency</td><td>0.60</td><td>0.30</td><td>107.3</td></tr>
<tr><td>Leaner gas</td><td>0.55</td><td>0.35</td><td>100.3</td></tr>
</table></div>
<h3>Input validation</h3>
<p>A calculator must reject inputs that make no physical sense. A <strong>negative or zero duration</strong> is meaningless. A <strong>zero efficiency</strong> means no electricity is produced from any amount of fuel: the formula divides by zero and the "answer" would be infinite. Efficiencies above 1 (100 %) are also impossible. Reject these with a clear message instead of printing a number.</p>
<div class="warning">This is an educational sizing estimate, not a validated design. A real project needs measured gas composition and yield, the engine’s datasheet curve at part load, parasitic loads, gas storage for peaks, and a safety assessment.</div>`,
            formulas: [
              {
                id: 'f-bio-biogas-volume',
                name: 'Biogas volume for an electrical energy demand',
                expression: 'V = E / (LHV_biogas · η_e),  with  LHV_biogas = x · LHV_CH4',
                variables: [
                  { symbol: 'V', meaning: 'biogas volume at normal conditions', unit: 'm³' },
                  { symbol: 'E', meaning: 'electrical energy demand', unit: 'kWh' },
                  { symbol: 'LHV_biogas', meaning: 'lower heating value of the biogas', unit: 'kWh/m³' },
                  { symbol: 'LHV_CH4', meaning: 'lower heating value of methane (≈ 9.944 kWh/m³ = 35.8 MJ/m³ at 0 °C, 101.325 kPa)', unit: 'kWh/m³' },
                  { symbol: 'x', meaning: 'methane volume fraction of the biogas', unit: '1 (dimensionless)' },
                  { symbol: 'η_e', meaning: 'electrical efficiency of the engine-generator (LHV basis)', unit: '1 (dimensionless)' }
                ],
                assumptions: ['Volumes at 0 °C and 101.325 kPa.', 'LHV basis for both heating value and efficiency.', 'Only methane contributes heating value.', 'Constant efficiency over the period; no parasitic load.'],
                validity: 'E ≥ 0, 0 < x ≤ 1, 0 < η_e ≤ 1. Zero efficiency (division by zero) and negative durations must be rejected.',
                example: 'E = 192 kWh, x = 0.60, η_e = 0.35: LHV_biogas = 0.60 × 9.944 = 5.967 kWh/m³; V = 192 / (5.967 × 0.35) = 91.9 m³.'
              },
              {
                id: 'f-bio-lhv-molar',
                name: 'Volumetric LHV from molar LHV',
                expression: 'LHV_vol = LHV_molar / V_m',
                variables: [
                  { symbol: 'LHV_vol', meaning: 'volumetric lower heating value', unit: 'MJ/m³' },
                  { symbol: 'LHV_molar', meaning: 'molar lower heating value', unit: 'kJ/mol' },
                  { symbol: 'V_m', meaning: 'molar volume of an ideal gas at the reference state', unit: 'L/mol' }
                ],
                assumptions: ['Ideal-gas behaviour.', 'V_m = 22.414 L/mol at 0 °C and 101.325 kPa (it is about 24.5 L/mol at 25 °C, so the reference state matters).'],
                validity: 'Low-pressure gases close to ideal behaviour.',
                example: 'Methane: 802.3 kJ/mol ÷ 22.414 L/mol = 35.79 kJ/L = 35.79 MJ/m³.'
              }
            ],
            examples: [
              {
                title: 'Hand calculation (8 kW, 24 h, 60 % CH₄, 35 %)',
                lang: 'text',
                code: `E          = 8 kW × 24 h                 = 192 kWh/day
LHV_CH4    = 35.8 MJ/m³ ÷ 3.6            = 9.9444 kWh/m³
LHV_biogas = 0.60 × 9.9444               = 5.9667 kWh/m³
Fuel       = 192 / 0.35                  = 548.57 kWh/day
V          = 548.57 / 5.9667             = 91.94 m³/day  (≈ 3.83 m³/h)
Methane    = 0.60 × 91.94                = 55.16 m³/day
Assumptions: 0 °C, 101.325 kPa; LHV basis; constant load; no parasitic load.`,
                runnable: false
              },
              { title: 'Biogas volume calculator with input validation', lang: 'html', code: BIOGAS_CALC, runnable: 'web' }
            ],
            mistakes: [
              'Using the methane LHV directly for biogas without multiplying by the methane fraction.',
              'Forgetting to divide by the efficiency (this underestimates gas by a factor of about 3).',
              'Mixing gas volumes at 0 °C with volumes at 15 °C or 20 °C without correction.',
              'Accepting zero or negative inputs and printing "Infinity" or a negative volume.',
              'Ignoring parasitic loads, which make the real requirement larger.'
            ],
            summary: 'For a constant 8 kW load: E = 192 kWh/day. With LHV_CH4 = 35.8 MJ/m³ (9.944 kWh/m³), 60 % methane (5.967 kWh/m³) and 35 % electrical efficiency, V = 192 / (5.967 × 0.35) ≈ 91.9 m³ of biogas per day at normal conditions. Invalid inputs (zero efficiency, negative duration) must be rejected.',
            references: [
              { title: 'NIST Chemistry WebBook – Methane (thermochemical data)', url: 'https://webbook.nist.gov/cgi/cbook.cgi?ID=C74828' }
            ],
            exercises: [
              { id: 'ex-bio-8kw-1', type: 'numeric', prompt: 'A farm has a constant 8 kW electrical demand for 24 h. What is the daily electrical energy?', answer: 192, tolerance: 0.01, unit: 'kWh', explanation: 'E = P · t = 8 kW × 24 h = 192 kWh.' },
              { id: 'ex-bio-8kw-2', type: 'numeric', prompt: 'Using LHV_CH4 = 35.8 MJ/m³, 60 % methane and 35 % electrical efficiency, how many m³ of biogas (normal conditions) supply 192 kWh of electricity?', answer: 91.94, tolerance: 0.5, unit: 'm³', explanation: 'LHV_CH4 = 35.8 / 3.6 = 9.944 kWh/m³; LHV_biogas = 0.60 × 9.944 = 5.967 kWh/m³; V = 192 / (5.967 × 0.35) = 192 / 2.0883 = 91.94 m³.' },
              { id: 'ex-bio-8kw-3', type: 'mc', prompt: 'A user enters an electrical efficiency of 0 in the biogas calculator. What should the program do?', options: ['Return V = 0 m³', 'Return a very large number', 'Reject the input with an error message', 'Assume 35 % instead'], answer: 2, explanation: 'V = E / (LHV × η_e) divides by zero when η_e = 0. Zero efficiency is physically meaningless for a generator, so the input must be rejected, not silently replaced or turned into Infinity.' },
              { id: 'ex-bio-8kw-4', type: 'multi', prompt: 'Which inputs must the calculator reject?', options: ['Duration = −24 h', 'Efficiency = 0', 'Efficiency = 1.2', 'Methane fraction = 0.55', 'Load = 8 kW'], answer: [0, 1, 2], explanation: 'Negative duration, zero efficiency and efficiency above 100 % are impossible. A 55 % methane fraction and an 8 kW load are valid.' },
              { id: 'ex-bio-8kw-5', type: 'numeric', prompt: 'Same load (192 kWh/day) and 60 % methane, but the generator only achieves 30 % efficiency. Required biogas volume?', answer: 107.26, tolerance: 0.5, unit: 'm³', explanation: 'V = 192 / (5.967 × 0.30) = 192 / 1.790 = 107.26 m³/day.' }
            ],
            glossary: ['g-lhv', 'g-normal-cubic-metre', 'g-biogas', 'g-efficiency', 'g-parasitic-load']
          }
        ]
      },
      {
        title: 'Biogas',
        lessons: [
          {
            id: 'ls-bio-anaerobic-digestion',
            slug: 'anaerobic-digestion-and-biogas',
            title: 'Anaerobic digestion and biogas',
            minutes: 40,
            objectives: [
              'Name the four stages of anaerobic digestion.',
              'State the mesophilic and thermophilic temperature ranges and typical biogas composition.',
              'Compute hydraulic retention time and explain why yields are given as ranges.'
            ],
            body: `
<p><strong>Anaerobic digestion</strong> (AD) is the breakdown of organic matter by microorganisms in the absence of oxygen. Its main product is <strong>biogas</strong>, a mixture of mostly methane and carbon dioxide; the remaining material, the <strong>digestate</strong>, can be used as fertiliser.</p>
<h3>Four stages</h3>
<ol>
<li><strong>Hydrolysis</strong>: large molecules (carbohydrates, proteins, fats) are split into sugars, amino acids and fatty acids.</li>
<li><strong>Acidogenesis</strong>: these are fermented into volatile fatty acids, alcohols, H<sub>2</sub> and CO<sub>2</sub>.</li>
<li><strong>Acetogenesis</strong>: volatile fatty acids are converted to acetate, H<sub>2</sub> and CO<sub>2</sub>.</li>
<li><strong>Methanogenesis</strong>: archaea convert acetate (and H<sub>2</sub> + CO<sub>2</sub>) into methane.</li>
</ol>
<p>Methanogens are slow-growing and sensitive. If the earlier stages run faster than methanogenesis, acids accumulate, pH drops and gas production can collapse ("souring").</p>
<h3>Temperature ranges</h3>
<div class="table-wrap"><table>
<tr><th>Regime</th><th>Typical temperature</th><th>Notes</th></tr>
<tr><td>Mesophilic</td><td>about 35–40 °C</td><td>Most common on farms; robust and tolerant of small disturbances.</td></tr>
<tr><td>Thermophilic</td><td>about 50–55 °C</td><td>Faster breakdown and better pathogen reduction, but more heat needed and less stable.</td></tr>
</table></div>
<p>Stable temperature matters more than the exact value: changes of a few degrees per day can upset the process.</p>
<h3>Biogas composition (typical)</h3>
<ul>
<li>Methane (CH<sub>4</sub>): about 50–70 % by volume</li>
<li>Carbon dioxide (CO<sub>2</sub>): about 30–50 %</li>
<li>Hydrogen sulfide (H<sub>2</sub>S): traces, from tens to several thousand ppm depending on feedstock (protein-rich feeds give more)</li>
<li>Water vapour (saturated at digester temperature), plus small amounts of N<sub>2</sub>, O<sub>2</sub>, NH<sub>3</sub></li>
</ul>
<h3>Yields are ranges</h3>
<p>Gas yield depends on feedstock, its volatile solids (VS) content, retention time and temperature. Indicative specific methane yields often reported in the literature are roughly 0.1–0.3 m³ CH<sub>4</sub> per kg VS for cattle manure, about 0.3–0.4 for maize silage and about 0.4–0.5 for food waste. Treat these as orders of magnitude only; a real design uses a laboratory <strong>biochemical methane potential (BMP)</strong> test of the actual feedstock.</p>
<div class="note">Source of the indicative ranges: summary of values commonly reported in IEA Bioenergy Task 37 publications and the anaerobic digestion literature. They vary widely between studies.</div>
<h3>Hydraulic retention time</h3>
<p>The <strong>hydraulic retention time</strong> (HRT) is the average time liquid stays in the digester: HRT = V<sub>digester</sub> / Q, where Q is the daily feed flow. Farm mesophilic digesters commonly use HRTs of roughly 20–40 days; thermophilic digesters can work with shorter HRTs. If HRT is too short, methanogens are washed out faster than they grow.</p>
<h3>Link to the 8 kW example</h3>
<p>The previous lesson needed about 55 m³ of methane per day. At an indicative 0.2 m³ CH<sub>4</sub>/kg VS, that would require roughly 275 kg of volatile solids per day — a substantial herd’s manure. Feedstock supply, not the engine, often decides whether biogas is feasible.</p>`,
            formulas: [
              {
                id: 'f-bio-hrt',
                name: 'Hydraulic retention time',
                expression: 'HRT = V_d / Q',
                variables: [
                  { symbol: 'HRT', meaning: 'hydraulic retention time', unit: 'd' },
                  { symbol: 'V_d', meaning: 'working (liquid) volume of the digester', unit: 'm³' },
                  { symbol: 'Q', meaning: 'feed flow rate', unit: 'm³/d' }
                ],
                assumptions: ['Steady feeding; working volume, not total tank volume including gas space.'],
                validity: 'Q > 0. For completely mixed digesters without solids recycle, HRT equals the solids retention time.',
                example: 'V_d = 300 m³, Q = 15 m³/d → HRT = 300 / 15 = 20 d.'
              },
              {
                id: 'f-bio-methane-yield',
                name: 'Methane production from volatile solids',
                expression: 'V_CH4 = m_VS · Y_CH4',
                variables: [
                  { symbol: 'V_CH4', meaning: 'methane volume (normal conditions)', unit: 'm³/d' },
                  { symbol: 'm_VS', meaning: 'volatile solids fed', unit: 'kg VS/d' },
                  { symbol: 'Y_CH4', meaning: 'specific methane yield', unit: 'm³ CH₄/kg VS' }
                ],
                assumptions: ['Yield measured for this feedstock at a similar HRT and temperature.'],
                validity: 'Only as accurate as the yield value; literature values are wide ranges.',
                example: 'm_VS = 275 kg/d, Y = 0.2 m³/kg VS → V_CH4 = 55 m³/d.'
              }
            ],
            examples: [
              {
                title: 'Retention time and methane estimate',
                lang: 'text',
                code: `Digester working volume 300 m³, feed 15 m³/day
  HRT = 300 / 15 = 20 days  (within a common mesophilic range)

Feed 275 kg VS/day at an assumed 0.20 m³ CH4/kg VS
  V_CH4 = 275 × 0.20 = 55 m³ CH4/day
  At 60 % CH4: biogas = 55 / 0.60 = 91.7 m³/day`,
                runnable: false
              }
            ],
            mistakes: [
              'Quoting a single "biogas yield" figure as if it were a constant of nature.',
              'Confusing yield per kg of fresh matter with yield per kg of volatile solids.',
              'Letting digester temperature swing daily.',
              'Shortening HRT to treat more feed and washing out the methanogens.'
            ],
            summary: 'Anaerobic digestion runs through hydrolysis, acidogenesis, acetogenesis and methanogenesis, usually at about 35–40 °C (mesophilic) or 50–55 °C (thermophilic). Biogas is roughly 50–70 % CH₄ and 30–50 % CO₂ with traces of H₂S. Yields vary widely and should be measured; HRT = V/Q.',
            references: [
              { title: 'IEA Bioenergy Task 37 – Energy from Biogas', url: 'https://task37.ieabioenergy.com/' },
              { title: 'US EPA AgSTAR – Biogas Recovery in the Agriculture Sector', url: 'https://www.epa.gov/agstar' }
            ],
            exercises: [
              { id: 'ex-bio-ad-1', type: 'mc', prompt: 'Which stage of anaerobic digestion produces methane?', options: ['Hydrolysis', 'Acidogenesis', 'Acetogenesis', 'Methanogenesis'], answer: 3, explanation: 'Methanogenic archaea produce methane in the final stage, methanogenesis.' },
              { id: 'ex-bio-ad-2', type: 'numeric', prompt: 'A digester has a working volume of 450 m³ and is fed 18 m³ per day. What is the HRT?', answer: 25, tolerance: 0.01, unit: 'd', explanation: 'HRT = 450 m³ / 18 m³/d = 25 d.' },
              { id: 'ex-bio-ad-3', type: 'short', prompt: 'What is the name of the temperature regime around 35–40 °C used by most farm digesters?', accept: ['mesophilic', 'mesophilic digestion', 'mesophile'], explanation: 'Mesophilic digestion runs at about 35–40 °C; thermophilic at about 50–55 °C.' },
              { id: 'ex-bio-ad-4', type: 'multi', prompt: 'Which gases are main components or typical traces of raw biogas?', options: ['CH₄', 'CO₂', 'H₂S', 'Ozone (O₃)'], answer: [0, 1, 2], explanation: 'Methane and CO₂ are the main components; H₂S is a typical, harmful trace. Ozone is not a biogas component.' }
            ],
            glossary: ['g-anaerobic-digestion', 'g-biogas', 'g-methane', 'g-hrt', 'g-volatile-solids', 'g-digestate']
          },
          {
            id: 'ls-bio-safety',
            slug: 'biogas-safety',
            title: 'Biogas safety',
            minutes: 35,
            objectives: [
              'State the flammability limits of methane in air.',
              'Explain the hazards of H₂S, asphyxiation and confined spaces.',
              'List the protective devices and procedures used on biogas plants.'
            ],
            body: `
<p>Biogas plants have killed farmers, workers and, very often, the people who tried to rescue them. This lesson is an introduction to the hazards only. It does not qualify anyone to work on a biogas system.</p>
<div class="danger"><strong>Danger: flammable, toxic and asphyxiating gas.</strong>
<ul>
<li><strong>Fire and explosion</strong>: methane burns in air between about <strong>5 % and 15 % by volume</strong> (lower and upper explosive limits; some standards list about 4.4–17 %). Because biogas is diluted with CO<sub>2</sub>, a 60 % methane biogas is flammable at very roughly 8–25 % biogas in air. Any ignition source (sparks, static, hot surfaces, phones, non-rated tools) can ignite a mixture in this range.</li>
<li><strong>Hydrogen sulfide (H<sub>2</sub>S)</strong>: highly toxic. Its rotten-egg smell disappears at around 100 ppm because it paralyses the sense of smell, so you cannot rely on your nose. Concentrations of several hundred ppm can cause collapse within minutes and death. Exposure limits are in the low ppm range (for example, NIOSH recommends a 10 ppm ceiling).</li>
<li><strong>Asphyxiation</strong>: biogas, CO<sub>2</sub> and methane displace oxygen. Air with less than 19.5 % O<sub>2</sub> is classed as oxygen-deficient. CO<sub>2</sub> and H<sub>2</sub>S are heavier than air and collect in pits, tanks, manure channels and low rooms.</li>
<li><strong>Confined spaces</strong>: <strong>never enter</strong> a digester, gas holder, pre-pit or manure tank without a written permit-to-work, forced ventilation, gas testing (O<sub>2</sub>, LEL, H<sub>2</sub>S, CO<sub>2</sub>) before and during entry, a trained standby attendant outside, and a rescue plan with breathing apparatus. Never attempt a rescue without breathing apparatus: untrained rescuers are a large share of the fatalities.</li>
<li><strong>Pressure</strong>: gas holders and digesters need over- and under-pressure relief, and a way to dispose of surplus gas (flare).</li>
</ul>
Educational content only. Follow your national regulations and a qualified professional’s assessment.</div>
<h3>Protective devices</h3>
<div class="table-wrap"><table>
<tr><th>Device</th><th>Purpose</th></tr>
<tr><td>Over/under-pressure relief valve</td><td>Prevents the membrane or tank from bursting or collapsing.</td></tr>
<tr><td>Flame arrestor</td><td>Stops a flame front travelling back from a flare or engine into the gas pipe and storage.</td></tr>
<tr><td>Emergency flare</td><td>Burns gas that cannot be used, instead of venting methane.</td></tr>
<tr><td>Condensate trap</td><td>Removes water that could block pipes and cause pressure surges.</td></tr>
<tr><td>Fixed gas detectors</td><td>Alarm on CH<sub>4</sub> (as % LEL) and H<sub>2</sub>S in engine rooms and buildings.</td></tr>
<tr><td>Hazardous-area zoning</td><td>Only equipment rated for explosive atmospheres near possible gas releases.</td></tr>
</table></div>
<h3>% LEL</h3>
<p>Gas detectors often display "% LEL". For methane with an LEL of 5 % vol, 100 % LEL = 5 % vol, so 10 % LEL = 0.5 % vol. Alarm thresholds are typically set at 10–20 % LEL so there is time to act long before the mixture can ignite.</p>`,
            formulas: [
              {
                id: 'f-bio-lel-percent',
                name: 'Gas concentration as a percentage of LEL',
                expression: '%LEL = (c / LEL) · 100',
                variables: [
                  { symbol: '%LEL', meaning: 'concentration as percentage of the lower explosive limit', unit: '%' },
                  { symbol: 'c', meaning: 'gas concentration in air', unit: '% vol' },
                  { symbol: 'LEL', meaning: 'lower explosive limit of the gas', unit: '% vol' }
                ],
                assumptions: ['Detector calibrated for the gas being measured (methane here).', 'LEL of methane taken as 5 % vol; some standards use 4.4 % vol, which changes the reading.'],
                validity: 'Single flammable gas in air at ambient conditions.',
                example: 'c = 0.75 % vol methane: %LEL = 0.75 / 5 × 100 = 15 % LEL.'
              },
              {
                id: 'f-bio-biogas-lel',
                name: 'Approximate flammable range of biogas from its methane fraction',
                expression: 'LEL_biogas ≈ LEL_CH4 / x,  UEL_biogas ≈ UEL_CH4 / x',
                variables: [
                  { symbol: 'LEL_biogas, UEL_biogas', meaning: 'approximate lower/upper flammable limits of biogas in air', unit: '% vol' },
                  { symbol: 'LEL_CH4, UEL_CH4', meaning: 'limits of pure methane (≈ 5 and 15)', unit: '% vol' },
                  { symbol: 'x', meaning: 'methane fraction of the biogas', unit: '1' }
                ],
                assumptions: ['CO₂ treated as a simple diluent; in reality it also narrows the range, so this is a rough estimate only.'],
                validity: 'Rough screening estimate; not for detector set-points or design.',
                example: 'x = 0.60: LEL ≈ 5 / 0.6 = 8.3 % vol; UEL ≈ 15 / 0.6 = 25 % vol.'
              }
            ],
            examples: [
              {
                title: 'Reading a gas detector',
                lang: 'text',
                code: `Detector shows 20 % LEL (methane, LEL = 5 % vol)
  c = 20 / 100 × 5 % vol = 1.0 % vol methane in air
  Not yet flammable, but a typical alarm level: stop work, ventilate, leave,
  and find the leak with a qualified person. Do NOT switch electrical equipment on or off.`,
                runnable: false
              }
            ],
            mistakes: [
              'Trusting your sense of smell to detect H₂S.',
              'Entering a pit or tank "just for a moment" without gas testing and a standby person.',
              'Jumping in to rescue a collapsed colleague without breathing apparatus.',
              'Using ordinary electrical tools or phones near possible gas releases.',
              'Removing or bypassing a flame arrestor because it causes a pressure drop.'
            ],
            summary: 'Methane is flammable at about 5–15 % vol in air; H₂S is toxic and deadens smell at around 100 ppm; biogas and CO₂ cause asphyxiation in low and enclosed spaces. Pressure relief, flame arrestors, flares, gas detection and strict confined-space permits are essential. This lesson is educational only.',
            references: [
              { title: 'OSHA – Hydrogen Sulfide', url: 'https://www.osha.gov/hydrogen-sulfide' },
              { title: 'OSHA – Confined Spaces', url: 'https://www.osha.gov/confined-spaces' },
              { title: 'PubChem – Methane (safety and hazards)', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Methane' }
            ],
            exercises: [
              { id: 'ex-bio-safe-1', type: 'mc', prompt: 'What is the approximate flammable range of methane in air?', options: ['0.5–1.5 % vol', 'About 5–15 % vol', '20–40 % vol', 'Any concentration above 1 %'], answer: 1, explanation: 'Methane burns between roughly 5 % (LEL) and 15 % (UEL) by volume in air; some standards give 4.4–17 %.' },
              { id: 'ex-bio-safe-2', type: 'numeric', prompt: 'A methane detector reads 1.5 % vol. Taking LEL = 5 % vol, what is the reading in % LEL?', answer: 30, tolerance: 0.1, unit: '% LEL', explanation: '%LEL = 1.5 / 5 × 100 = 30 % LEL. That is above typical alarm levels (10–20 % LEL).' },
              { id: 'ex-bio-safe-3', type: 'multi', prompt: 'Before anyone enters a digester tank, which are required?', options: ['A written permit-to-work', 'Gas testing for O₂, LEL, H₂S and CO₂', 'A trained standby attendant and rescue plan', 'Checking that the gas smells normal'], answer: [0, 1, 2], explanation: 'Permits, gas testing and a standby/rescue arrangement are required. Smell is useless: H₂S paralyses the sense of smell at about 100 ppm.' },
              { id: 'ex-bio-safe-4', type: 'short', prompt: 'Which device stops a flame travelling back from a flare into the gas pipe?', accept: ['flame arrestor', 'flame arrester', 'a flame arrestor', 'a flame arrester'], explanation: 'A flame arrestor quenches a flame front in a pipe so it cannot reach the gas storage.' }
            ],
            glossary: ['g-lel', 'g-h2s', 'g-confined-space', 'g-flame-arrestor', 'g-methane']
          }
        ]
      },
      {
        title: 'Microbial fuel cells',
        lessons: [
          {
            id: 'ls-bio-mfc',
            slug: 'microbial-fuel-cells',
            title: 'Microbial fuel cells',
            minutes: 40,
            objectives: [
              'Explain how a microbial fuel cell converts organic matter to electricity.',
              'State the order of magnitude of MFC power densities.',
              'Compute the electrode area needed for a given power and judge feasibility.'
            ],
            body: `
<p>A <strong>microbial fuel cell</strong> (MFC) uses bacteria to turn the chemical energy of organic matter directly into electricity, without combustion.</p>
<h3>Principle</h3>
<ul>
<li><strong>Anode</strong> (no oxygen): electroactive bacteria oxidise organic matter (for example acetate) and release electrons to the electrode, protons and CO<sub>2</sub> to the liquid.</li>
<li>Electrons flow through the <strong>external circuit</strong> (the load) to the cathode.</li>
<li><strong>Cathode</strong>: electrons, protons and oxygen combine to form water.</li>
<li>A membrane or separator often divides the chambers; protons move through the electrolyte.</li>
</ul>
<p>The theoretical cell voltage for acetate and oxygen is about 1.1 V, but real open-circuit voltages are usually around 0.7–0.8 V and voltages under load are lower still. Cells must be stacked in series to reach useful voltages.</p>
<h3>Power density</h3>
<p>MFC output is reported as <strong>power density</strong>, usually watts per square metre of electrode (anode or cathode, check which). Laboratory MFCs range over several orders of magnitude, from milliwatts per m² up to a few W/m² for the best small, optimised cells (Logan et al., 2006). Larger cells usually perform worse per m² than small lab cells.</p>
<h3>Feasibility for an 8 kW farm load</h3>
<p>Required electrode area A = P / p. Even at an <em>optimistic</em> sustained 1 W/m²:</p>
<p>A = 8000 W / 1 W/m² = <strong>8000 m²</strong> of electrode, almost a hectare, plus the reactor volume, membranes, pumping and power-conversion electronics to boost a stack of ~0.5 V cells. At a more typical 0.01–0.1 W/m² the area becomes 80 000–800 000 m².</p>
<div class="warning"><strong>Conclusion:</strong> MFCs are <strong>not feasible as a primary power source</strong> for an 8 kW farm. Their realistic niches are wastewater treatment with some energy recovery, biosensors and powering low-power electronics.</div>`,
            formulas: [
              {
                id: 'f-bio-electrode-area',
                name: 'Electrode area for a target power',
                expression: 'A = P / p',
                variables: [
                  { symbol: 'A', meaning: 'required electrode (or growth) area', unit: 'm²' },
                  { symbol: 'P', meaning: 'required electrical power', unit: 'W' },
                  { symbol: 'p', meaning: 'sustained power density per unit area', unit: 'W/m²' }
                ],
                assumptions: ['Power density sustained continuously (not a short peak).', 'Linear scaling with area, which is optimistic: larger cells tend to lose performance.', 'No conversion losses in the electronics.'],
                validity: 'p > 0. Results are order-of-magnitude feasibility estimates.',
                example: 'P = 8000 W, p = 1 W/m² → A = 8000 m².'
              },
              {
                id: 'f-bio-cell-power',
                name: 'Electrical power of a cell',
                expression: 'P = U · I = U² / R_ext',
                variables: [
                  { symbol: 'P', meaning: 'power delivered to the load', unit: 'W' },
                  { symbol: 'U', meaning: 'cell voltage under load', unit: 'V' },
                  { symbol: 'I', meaning: 'current', unit: 'A' },
                  { symbol: 'R_ext', meaning: 'external load resistance', unit: 'Ω' }
                ],
                assumptions: ['Steady-state DC measurement.'],
                validity: 'Resistive load; power per area = P / electrode area.',
                example: 'U = 0.45 V across 1000 Ω → I = 0.45 mA, P = 0.45² / 1000 = 0.2025 mW; on a 0.0025 m² anode p = 0.081 W/m².'
              }
            ],
            examples: [
              {
                title: 'MFC area scan',
                lang: 'text',
                code: `Target P = 8 kW = 8000 W
  p = 1    W/m²  → A =     8 000 m²  (optimistic, best lab cells)
  p = 0.1  W/m²  → A =    80 000 m²
  p = 0.01 W/m²  → A =   800 000 m²
Number of 0.5 V cells in series for a 48 V bus: 48 / 0.5 = 96
Verdict: infeasible as primary farm power.`,
                runnable: false
              }
            ],
            mistakes: [
              'Comparing power densities without checking whether they are per anode area, cathode area or reactor volume.',
              'Using a peak value from a polarisation curve as if it were sustained output.',
              'Assuming a single MFC can run 5 V electronics directly.',
              'Scaling small lab results linearly to large areas.'
            ],
            summary: 'An MFC lets bacteria at the anode pass electrons from organic matter through a load to a cathode. Power densities are in the mW/m² to a few W/m² range for lab cells. Even at an optimistic 1 W/m², 8 kW needs 8000 m² of electrode, so MFCs are infeasible as a primary farm power source.',
            references: [
              { title: 'Logan B. E. et al. (2006) Microbial Fuel Cells: Methodology and Technology. Environ. Sci. Technol. 40(17)', url: 'https://doi.org/10.1021/es0605016' }
            ],
            exercises: [
              { id: 'ex-bio-mfc-1', type: 'numeric', prompt: 'What electrode area is needed for 8 kW at an optimistic 1 W/m²?', answer: 8000, tolerance: 1, unit: 'm²', explanation: 'A = P / p = 8000 W / 1 W/m² = 8000 m².' },
              { id: 'ex-bio-mfc-2', type: 'mc', prompt: 'In an MFC, where do bacteria release electrons?', options: ['At the cathode', 'At the anode', 'In the membrane', 'In the external load'], answer: 1, explanation: 'Electroactive bacteria oxidise organic matter at the anode and pass electrons to it.' },
              { id: 'ex-bio-mfc-3', type: 'numeric', prompt: 'A lab MFC gives 0.40 V across a 500 Ω resistor. What is the power in mW?', answer: 0.32, tolerance: 0.005, unit: 'mW', explanation: 'P = U² / R = 0.40² / 500 = 0.16 / 500 = 0.00032 W = 0.32 mW.' },
              { id: 'ex-bio-mfc-4', type: 'fill', prompt: 'Required area = power ÷ power ___.', accept: ['density'], explanation: 'A = P / p, where p is power density in W/m².' }
            ],
            glossary: ['g-mfc', 'g-power-density', 'g-anode', 'g-cathode']
          },
          {
            id: 'ls-bio-pmfc',
            slug: 'plant-microbial-fuel-cells',
            title: 'Plant microbial fuel cells',
            minutes: 30,
            prerequisites: ['ls-bio-mfc'],
            objectives: [
              'Explain how plant microbial fuel cells obtain fuel from living plants.',
              'State the order of magnitude of reported PMFC power densities.',
              'Show by calculation that PMFCs cannot supply an 8 kW farm load.'
            ],
            body: `
<p>A <strong>plant microbial fuel cell</strong> (PMFC) is an MFC in which the anode sits in the root zone of living plants, usually in waterlogged soil or wetland. Roots release organic compounds (rhizodeposits); bacteria around the anode oxidise them, and the cell produces electricity while the plant keeps growing.</p>
<h3>Reported power</h3>
<p>Published PMFC power densities are low. Strik et al. (2008) reported a maximum of tens of mW per m² of plant-growth area; later laboratory work reported values in the range of roughly 0.1 to a few tenths of W/m², and theoretical upper limits of a few W/m² have been estimated. For a feasibility check we use an optimistic sustained order of magnitude of <strong>0.1 W/m²</strong>.</p>
<h3>Feasibility for 8 kW</h3>
<p>A = P / p = 8000 W / 0.1 W/m² = <strong>80 000 m² = 8 ha</strong> of continuously working PMFC beds, with electrodes, wiring, series stacking and power conversion across the whole area. Output also varies with light, temperature and season.</p>
<div class="table-wrap"><table>
<tr><th>Power density (W/m²)</th><th>Area for 8 kW</th></tr>
<tr><td>0.01</td><td>800 000 m² (80 ha)</td></tr>
<tr><td>0.1</td><td>80 000 m² (8 ha)</td></tr>
<tr><td>3.2 (estimated theoretical upper limit)</td><td>2 500 m²</td></tr>
</table></div>
<div class="info"><strong>Where PMFCs make sense:</strong> micro-power for low-duty-cycle sensors. A 1 m² bed at 0.1 W/m² gives 0.1 W average = 2.4 Wh/day, enough for a soil sensor that sleeps most of the time and transmits occasionally, with a supercapacitor and a boost converter.</div>`,
            formulas: [
              {
                id: 'f-bio-pmfc-area',
                name: 'Plant-growth area for a target power',
                expression: 'A = P / p_plant',
                variables: [
                  { symbol: 'A', meaning: 'plant-growth area', unit: 'm² (1 ha = 10 000 m²)' },
                  { symbol: 'P', meaning: 'required average power', unit: 'W' },
                  { symbol: 'p_plant', meaning: 'sustained power per m² of plant-growth area', unit: 'W/m²' }
                ],
                assumptions: ['Average sustained power density across seasons.', 'No conversion losses; linear scaling with area (optimistic).'],
                validity: 'Order-of-magnitude feasibility only.',
                example: 'P = 8000 W, p = 0.1 W/m² → A = 80 000 m² = 8 ha.'
              },
              {
                id: 'f-bio-area-ha',
                name: 'Square metres to hectares',
                expression: 'A[ha] = A[m²] / 10 000',
                variables: [
                  { symbol: 'A[m²]', meaning: 'area in square metres', unit: 'm²' },
                  { symbol: 'A[ha]', meaning: 'area in hectares', unit: 'ha' }
                ],
                assumptions: ['Exact: 1 ha = 100 m × 100 m.'],
                validity: 'Always valid.',
                example: '80 000 m² / 10 000 = 8 ha.'
              }
            ],
            examples: [
              {
                title: 'Sensor energy budget from a PMFC',
                lang: 'text',
                code: `PMFC bed: 0.5 m² at 0.1 W/m² → 0.05 W average
Daily energy: 0.05 W × 24 h = 1.2 Wh/day
Sensor node: sleeps at 20 µA, wakes 10 s every 15 min at 30 mA, 3.3 V
  sleep energy  ≈ 3.3 V × 0.00002 A × 24 h       = 0.0016 Wh/day
  active energy ≈ 3.3 V × 0.030 A × (96 × 10 s / 3600 s/h) = 0.0264 Wh/day
  total ≈ 0.028 Wh/day  ≪ 1.2 Wh/day  → feasible (before converter losses)`,
                runnable: false
              }
            ],
            mistakes: [
              'Reading a short-term peak power density as a year-round average.',
              'Forgetting that PMFC output depends on plant growth, light and temperature.',
              'Confusing per-m² of electrode with per-m² of plant-growth area.'
            ],
            summary: 'PMFCs harvest electricity from root exudates of living plants. Reported power densities are of the order of 0.1 W/m² of plant-growth area at best, so 8 kW would need about 8 ha: infeasible. PMFCs suit only micro-power sensors.',
            references: [
              { title: 'Strik D. P. B. T. B. et al. (2008) Green electricity production with living plants and bacteria in a fuel cell. Int. J. Energy Res. 32(9)', url: 'https://doi.org/10.1002/er.1397' }
            ],
            exercises: [
              { id: 'ex-bio-pmfc-1', type: 'numeric', prompt: 'At 0.1 W/m², what plant-growth area in hectares would supply a continuous 8 kW?', answer: 8, tolerance: 0.01, unit: 'ha', explanation: 'A = 8000 W / 0.1 W/m² = 80 000 m²; 80 000 / 10 000 = 8 ha.' },
              { id: 'ex-bio-pmfc-2', type: 'mc', prompt: 'Which application is realistic for a PMFC?', options: ['Running a 7.5 kW irrigation pump', 'Charging an electric tractor', 'Powering a low-duty-cycle soil sensor', 'Replacing a farm’s grid connection'], answer: 2, explanation: 'At ~0.1 W/m², PMFCs provide milliwatts to a fraction of a watt: enough for sleeping sensors, not for farm machinery.' },
              { id: 'ex-bio-pmfc-3', type: 'numeric', prompt: 'A 2 m² PMFC bed gives 0.1 W/m² on average. How much energy does it deliver per day in Wh?', answer: 4.8, tolerance: 0.01, unit: 'Wh', explanation: 'P = 2 × 0.1 = 0.2 W; E = 0.2 W × 24 h = 4.8 Wh.' }
            ],
            glossary: ['g-pmfc', 'g-mfc', 'g-power-density', 'g-hectare']
          },
          {
            id: 'ls-bio-comparison',
            slug: 'comparing-options-feasibility-safety',
            title: 'Comparing options: feasibility and safety limits',
            minutes: 30,
            prerequisites: ['ls-bio-8kw-example', 'ls-bio-safety', 'ls-bio-mfc', 'ls-bio-pmfc'],
            objectives: [
              'Compare biogas, MFCs and PMFCs for the same 8 kW load.',
              'Use a decision table that states feasibility and safety limits explicitly.',
              'Write a short, honest feasibility statement with assumptions.'
            ],
            body: `
<p>A fair comparison uses the same load, the same assumptions and the same units for every option. Here the load is a constant 8 kW (192 kWh/day).</p>
<h3>Decision table</h3>
<div class="table-wrap"><table>
<tr><th>Option</th><th>Key number for 8 kW</th><th>Feasible as primary supply?</th><th>Main safety limits</th><th>Best use</th></tr>
<tr><td>Biogas + engine-generator (CHP)</td><td>≈ 91.9 m³ biogas/day (60 % CH<sub>4</sub>, 35 % η<sub>e</sub>)</td><td>Yes, if enough feedstock (≈ 55 m³ CH<sub>4</sub>/day)</td><td>CH<sub>4</sub> 5–15 % vol flammable; H<sub>2</sub>S toxic; confined-space asphyxiation; pressure relief and flame arrestors required</td><td>Farms with steady manure or residue supply; heat also usable</td></tr>
<tr><td>Microbial fuel cell</td><td>≥ 8000 m² electrode at an optimistic 1 W/m²</td><td>No</td><td>Low voltage; biological/wastewater hygiene</td><td>Wastewater treatment, biosensors</td></tr>
<tr><td>Plant microbial fuel cell</td><td>≈ 80 000 m² (8 ha) at 0.1 W/m²</td><td>No</td><td>Low voltage; minimal hazards</td><td>Micro-power for field sensors</td></tr>
</table></div>
<h3>How to write the feasibility statement</h3>
<ol>
<li>State the load and its energy per day.</li>
<li>State every assumption (reference conditions, heating-value basis, efficiency, composition, power density).</li>
<li>Give the key number with units and how it was computed.</li>
<li>Compare it against a practical limit (feedstock available, land available).</li>
<li>Say plainly "feasible", "infeasible" or "needs measurement", and list the safety limits that apply.</li>
</ol>
<div class="note">Example statement: "Supplying a constant 8 kW (192 kWh/day) needs about 92 m³/day of 60 % methane biogas at 35 % electrical efficiency (0 °C, 101.325 kPa, LHV basis, no parasitic load). This requires about 55 m³ CH<sub>4</sub>/day from feedstock, to be confirmed by BMP testing. MFC and PMFC options would need about 0.8 ha and 8 ha of active area respectively at optimistic power densities and are rejected as primary sources."</div>
<div class="danger">Only the biogas option involves a large flammable and toxic gas inventory. Any biogas project must be designed, installed and inspected by qualified people under local regulations. This course is educational only.</div>`,
            formulas: [
              {
                id: 'f-bio-area-ratio',
                name: 'Area needed relative to available land',
                expression: 'r = A_required / A_available',
                variables: [
                  { symbol: 'r', meaning: 'land-use ratio (feasible only if r ≪ 1)', unit: '1' },
                  { symbol: 'A_required', meaning: 'area needed (P / p)', unit: 'm²' },
                  { symbol: 'A_available', meaning: 'area realistically available', unit: 'm²' }
                ],
                assumptions: ['Both areas in the same unit.'],
                validity: 'Screening check only.',
                example: 'PMFC needs 80 000 m²; farm can spare 2000 m² → r = 40: infeasible.'
              }
            ],
            examples: [
              {
                title: 'Side-by-side screening',
                lang: 'text',
                code: `Load: 8 kW constant → 192 kWh/day
Biogas: V = 192 / (5.967 × 0.35) = 91.9 m³/day      → feasible if feedstock exists
MFC:    A = 8000 / 1   = 8 000 m²   (0.8 ha)        → infeasible
PMFC:   A = 8000 / 0.1 = 80 000 m²  (8 ha)          → infeasible`,
                runnable: false
              }
            ],
            mistakes: [
              'Comparing options with different assumptions (for example peak MFC density vs average biogas output).',
              'Calling an option "feasible" without checking feedstock or land.',
              'Leaving safety limits out of the comparison.'
            ],
            summary: 'For a constant 8 kW load, biogas CHP is technically feasible if about 92 m³/day of 60 % biogas can be produced, but it carries serious gas hazards. MFCs (≥ 8000 m²) and PMFCs (≈ 8 ha) are infeasible as primary sources and suit only niche or micro-power uses.',
            references: [
              { title: 'IEA Bioenergy Task 37 – Energy from Biogas', url: 'https://task37.ieabioenergy.com/' }
            ],
            exercises: [
              { id: 'ex-bio-cmp-1', type: 'mc', prompt: 'Which option is technically feasible as the primary supply for a constant 8 kW farm load?', options: ['Microbial fuel cells', 'Plant microbial fuel cells', 'Biogas with an engine-generator, given enough feedstock', 'None of them'], answer: 2, explanation: 'Biogas needs about 92 m³/day; MFCs need at least 8000 m² and PMFCs about 8 ha of active area.' },
              { id: 'ex-bio-cmp-2', type: 'multi', prompt: 'Which items belong in a feasibility statement?', options: ['The assumptions (reference conditions, LHV basis, efficiency)', 'The key number with units', 'A clear verdict', 'The applicable safety limits', 'Only the most optimistic result'], answer: [0, 1, 2, 3], explanation: 'A good statement lists assumptions, the computed number, a verdict and safety limits. Reporting only the optimistic case is misleading.' },
              { id: 'ex-bio-cmp-3', type: 'numeric', prompt: 'A farm can spare 2000 m² for PMFC beds at 0.1 W/m². What average power is that?', answer: 200, tolerance: 0.1, unit: 'W', explanation: 'P = 2000 m² × 0.1 W/m² = 200 W, which is 2.5 % of the 8 kW load.' }
            ],
            glossary: ['g-biogas', 'g-mfc', 'g-pmfc', 'g-lel', 'g-chp']
          }
        ]
      }
    ]
  });
})();
