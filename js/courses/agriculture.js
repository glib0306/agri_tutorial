/* Course: Water and soil for agricultural robotics. Original content, CC BY 4.0. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  var FAO56 = { title: 'FAO Irrigation and Drainage Paper 56 – Crop evapotranspiration (Allen et al., 1998)', url: 'https://www.fao.org/4/x0490e/x0490e00.htm' };

  var DRIP_CALC = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Drip run-time calculator (educational)</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 1.5rem; max-width: 40rem; }
  label { display: block; margin-top: .5rem; } input { width: 7rem; }
  .err { color: #b00020; font-weight: bold; }
</style>
</head>
<body>
<h1>Drip irrigation run time</h1>
<label>ET0 (mm/day) <input id="et0" type="number" value="5" step="any"></label>
<label>Crop coefficient Kc <input id="kc" type="number" value="1.15" step="any"></label>
<label>Area per plant (m²) <input id="a" type="number" value="0.5" step="any"></label>
<label>Emitters per plant <input id="n" type="number" value="2" step="1"></label>
<label>Emitter flow (L/h) <input id="q" type="number" value="2" step="any"></label>
<label>Application efficiency (0–1) <input id="eff" type="number" value="0.9" step="any"></label>
<button id="go">Calculate</button>
<div id="out"></div>
<script>
function v(id) { return parseFloat(document.getElementById(id).value); }
document.getElementById('go').addEventListener('click', function () {
  var et0 = v('et0'), kc = v('kc'), a = v('a'), n = v('n'), q = v('q'), eff = v('eff');
  var o = document.getElementById('out');
  if (!(et0 >= 0 && kc > 0 && a > 0 && n >= 1 && q > 0 && eff > 0 && eff <= 1)) {
    o.innerHTML = '<p class="err">Check inputs: all must be positive, emitters at least 1, efficiency in (0, 1].</p>'; return;
  }
  var etc = kc * et0;            // mm/day
  var net = etc * a;             // L per plant (1 mm over 1 m2 = 1 L)
  var gross = net / eff;         // L per plant
  var hours = gross / (n * q);   // h
  o.innerHTML = '<p>ETc = ' + etc.toFixed(2) + ' mm/day<br>Net volume = ' + net.toFixed(3) + ' L/plant<br>' +
    'Gross volume = ' + gross.toFixed(3) + ' L/plant<br><strong>Run time = ' + (hours * 60).toFixed(1) + ' min/day</strong></p>';
});
document.getElementById('go').click();
</script>
</body>
</html>`;

  AR.courses.push({
    id: 'crs-agri-water-soil',
    slug: 'agri-water-soil',
    title: 'Soil Water and Irrigation Basics',
    subject: 'agriculture',
    level: 'beginner',
    hours: 5,
    summary: 'How water is held in soil, how to measure it, how much water a crop needs (FAO-56 ETc = Kc · ET0) and how to turn that into drip irrigation run times.',
    prerequisites: ['engineering-maths'],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: false,
    modules: [
      {
        title: 'Soil water',
        lessons: [
          {
            id: 'ls-agri-soil-water',
            slug: 'soil-water',
            title: 'Soil water: content, field capacity and wilting point',
            minutes: 35,
            objectives: [
              'Distinguish gravimetric and volumetric water content and convert between them.',
              'Define field capacity, permanent wilting point and plant-available water.',
              'Compute total available water in the root zone in mm.'
            ],
            body: `
<p>Soil is a mix of mineral particles, organic matter and pores. The pores hold water and air. How much water is there, and how much of it a plant can actually use, are two different questions.</p>
<h3>Gravimetric water content</h3>
<p>w = (m<sub>wet</sub> − m<sub>dry</sub>) / m<sub>dry</sub>: mass of water per mass of <em>dry</em> soil (kg/kg, often written as %). Note the dry mass in the denominator.</p>
<h3>Volumetric water content</h3>
<p>θ<sub>v</sub> = volume of water / total soil volume (m³/m³). It is linked to w through the soil’s <strong>dry bulk density</strong> ρ<sub>b</sub>: θ<sub>v</sub> = w · ρ<sub>b</sub> / ρ<sub>w</sub>, with ρ<sub>w</sub> ≈ 1.0 g/cm³. Volumetric content is what irrigation calculations need, because θ<sub>v</sub> × depth = depth of water.</p>
<h3>Field capacity and wilting point</h3>
<ul>
<li><strong>Field capacity (FC)</strong>: water left after a saturated soil has drained freely for about 2–3 days.</li>
<li><strong>Permanent wilting point (PWP)</strong>: water content at which plants can no longer extract water and wilt permanently.</li>
<li><strong>Plant-available water</strong>: the difference, θ<sub>FC</sub> − θ<sub>WP</sub>.</li>
</ul>
<div class="table-wrap"><table>
<tr><th>Texture (indicative)</th><th>θ<sub>FC</sub></th><th>θ<sub>WP</sub></th><th>Available (m³/m³)</th></tr>
<tr><td>Sand</td><td>~0.10</td><td>~0.05</td><td>~0.05</td></tr>
<tr><td>Loam</td><td>~0.25–0.30</td><td>~0.10–0.15</td><td>~0.15</td></tr>
<tr><td>Clay</td><td>~0.35–0.40</td><td>~0.20–0.25</td><td>~0.15</td></tr>
</table></div>
<div class="note">Indicative values only; FAO-56 tabulates typical ranges by soil texture, and local soils should be measured.</div>
<h3>Total available water in the root zone</h3>
<p>TAW = 1000 · (θ<sub>FC</sub> − θ<sub>WP</sub>) · Z<sub>r</sub>, in mm when the rooting depth Z<sub>r</sub> is in metres. A loam with 0.30 and 0.15 and roots to 0.4 m holds 1000 × 0.15 × 0.4 = 60 mm of available water. Crops are usually irrigated before a fraction p of TAW (often around 0.3–0.6) is used, to avoid stress.</p>`,
            formulas: [
              {
                id: 'f-agri-gravimetric',
                name: 'Gravimetric water content',
                expression: 'w = (m_wet − m_dry) / m_dry',
                variables: [
                  { symbol: 'w', meaning: 'gravimetric water content', unit: 'kg/kg' },
                  { symbol: 'm_wet', meaning: 'mass of moist sample', unit: 'g' },
                  { symbol: 'm_dry', meaning: 'mass after oven drying', unit: 'g' }
                ],
                assumptions: ['Container mass already subtracted; dried to constant mass.'],
                validity: 'Mineral soils; organic soils may lose organic matter at high oven temperatures.',
                example: 'm_wet = 125 g, m_dry = 100 g → w = 25 / 100 = 0.25 kg/kg (25 %).'
              },
              {
                id: 'f-agri-volumetric',
                name: 'Volumetric from gravimetric water content',
                expression: 'θv = w · ρb / ρw',
                variables: [
                  { symbol: 'θv', meaning: 'volumetric water content', unit: 'm³/m³' },
                  { symbol: 'w', meaning: 'gravimetric water content', unit: 'kg/kg' },
                  { symbol: 'ρb', meaning: 'dry bulk density of soil', unit: 'g/cm³' },
                  { symbol: 'ρw', meaning: 'density of water (≈ 1.0)', unit: 'g/cm³' }
                ],
                assumptions: ['Bulk density measured on undisturbed soil.'],
                validity: 'θv cannot exceed the soil porosity.',
                example: 'w = 0.25, ρb = 1.3 g/cm³ → θv = 0.325 m³/m³.'
              },
              {
                id: 'f-agri-taw',
                name: 'Total available water (FAO-56)',
                expression: 'TAW = 1000 · (θFC − θWP) · Zr',
                variables: [
                  { symbol: 'TAW', meaning: 'total available water in the root zone', unit: 'mm' },
                  { symbol: 'θFC', meaning: 'volumetric water content at field capacity', unit: 'm³/m³' },
                  { symbol: 'θWP', meaning: 'volumetric water content at wilting point', unit: 'm³/m³' },
                  { symbol: 'Zr', meaning: 'rooting depth', unit: 'm' }
                ],
                assumptions: ['Uniform soil over the root zone.'],
                validity: 'Planning estimate.',
                example: '1000 × (0.30 − 0.15) × 0.4 = 60 mm.'
              }
            ],
            examples: [
              { title: 'From a soil sample to available water', lang: 'text', code: `Sample: wet 125 g, dry 100 g        → w  = 0.25 kg/kg
Bulk density 1.3 g/cm³              → θv = 0.25 × 1.3 = 0.325 m³/m³
Loam: θFC = 0.30, θWP = 0.15, Zr = 0.4 m
TAW = 1000 × 0.15 × 0.4 = 60 mm
Current deficit below FC: (0.30 − 0.325) < 0 → soil is above FC (recently irrigated/drained)`, runnable: false }
            ],
            mistakes: [
              'Dividing by the wet mass instead of the dry mass.',
              'Using gravimetric content where volumetric is needed.',
              'Assuming all water in the soil is available to the plant.'
            ],
            summary: 'w = water mass / dry soil mass; θv = w · ρb / ρw. Plant-available water lies between field capacity and wilting point; TAW = 1000 (θFC − θWP) Zr in mm.',
            references: [FAO56],
            exercises: [
              { id: 'ex-agri-sw-1', type: 'numeric', prompt: 'A sample weighs 150 g wet and 120 g after oven drying. Gravimetric water content (as a fraction)?', answer: 0.25, tolerance: 0.001, unit: 'kg/kg', explanation: 'w = (150 − 120) / 120 = 30 / 120 = 0.25 kg/kg.' },
              { id: 'ex-agri-sw-2', type: 'numeric', prompt: 'With w = 0.25 and bulk density 1.4 g/cm³, what is θv?', answer: 0.35, tolerance: 0.001, unit: 'm³/m³', explanation: 'θv = 0.25 × 1.4 / 1.0 = 0.35 m³/m³.' },
              { id: 'ex-agri-sw-3', type: 'numeric', prompt: 'θFC = 0.28, θWP = 0.13, rooting depth 0.5 m. TAW?', answer: 75, tolerance: 0.1, unit: 'mm', explanation: 'TAW = 1000 × 0.15 × 0.5 = 75 mm.' },
              { id: 'ex-agri-sw-4', type: 'mc', prompt: 'Plant-available water is the water held between…', options: ['saturation and field capacity', 'field capacity and permanent wilting point', 'wilting point and oven-dry', 'zero and saturation'], answer: 1, explanation: 'Water between FC and PWP is available; water above FC drains away and water below PWP is held too tightly.' }
            ],
            glossary: ['g-gravimetric-water-content', 'g-volumetric-water-content', 'g-bulk-density', 'g-field-capacity', 'g-wilting-point', 'g-paw']
          },
          {
            id: 'ls-agri-measure-moisture',
            slug: 'measuring-soil-moisture',
            title: 'Measuring soil moisture',
            minutes: 35,
            prerequisites: ['ls-agri-soil-water'],
            objectives: [
              'Describe the gravimetric oven method as the reference method.',
              'Explain how capacitive sensors work and why they need calibration.',
              'Build a linear calibration θv = a · raw + b from two reference points.'
            ],
            body: `
<h3>Gravimetric oven method (reference)</h3>
<ol>
<li>Take a sample of known volume (a core ring) if you need θv.</li>
<li>Weigh it moist (subtract the container).</li>
<li>Dry at <strong>105 °C</strong> to constant mass, usually about 24 h (some standards specify 110 ± 5 °C).</li>
<li>Weigh dry; compute w, then θv using bulk density (dry mass / core volume).</li>
</ol>
<p>It is accurate but destructive and slow, so it is used to calibrate sensors, not for continuous monitoring.</p>
<h3>Capacitive sensors</h3>
<p>Water has a much higher relative permittivity (about 80) than dry soil minerals (about 3–5) or air (1). A capacitive probe forms a capacitor with the soil; more water means higher capacitance. Cheap boards convert this to a voltage read by an ADC. For many common capacitive modules the raw value <em>falls</em> as soil gets wetter.</p>
<p>Raw readings also depend on soil type, salinity, temperature, probe insertion and air gaps. A raw number is <strong>not</strong> a water content until you calibrate it.</p>
<h3>Linear calibration</h3>
<p>Over the useful range, a straight line θv = a · raw + b is often adequate. With two reference points (raw<sub>1</sub>, θ<sub>1</sub>) and (raw<sub>2</sub>, θ<sub>2</sub>) measured by the oven method:</p>
<p>a = (θ<sub>2</sub> − θ<sub>1</sub>) / (raw<sub>2</sub> − raw<sub>1</sub>), b = θ<sub>1</sub> − a · raw<sub>1</sub>.</p>
<p>Example: raw 520 at θv = 0.05 and raw 300 at θv = 0.40 give a = 0.35 / (−220) = −0.0015909 and b = 0.05 + 0.0015909 × 520 = 0.87727. A reading of 410 gives θv = −0.0015909 × 410 + 0.87727 = 0.225 m³/m³.</p>
<div class="info">Better: take five or more points across the range and fit by least squares (see the Engineering Maths course). Report R² and the residuals.</div>`,
            formulas: [
              {
                id: 'f-agri-calibration',
                name: 'Linear sensor calibration',
                expression: 'θv = a · raw + b ;  a = (θ₂ − θ₁)/(raw₂ − raw₁) ;  b = θ₁ − a · raw₁',
                variables: [
                  { symbol: 'θv', meaning: 'volumetric water content', unit: 'm³/m³' },
                  { symbol: 'raw', meaning: 'sensor output (ADC counts)', unit: 'counts' },
                  { symbol: 'a', meaning: 'slope', unit: '(m³/m³)/count' },
                  { symbol: 'b', meaning: 'intercept', unit: 'm³/m³' }
                ],
                assumptions: ['Response approximately linear between the calibration points.', 'Same soil, temperature range and installation as in use.'],
                validity: 'Only between the calibration points; extrapolation is unreliable. raw₂ ≠ raw₁.',
                example: '(520, 0.05) and (300, 0.40): a = −0.0015909, b = 0.87727; raw 410 → θv = 0.225.'
              }
            ],
            examples: [
              { title: 'Two-point calibration', lang: 'text', code: `Point 1 (dry): raw 520, oven θv = 0.05
Point 2 (wet): raw 300, oven θv = 0.40
a = (0.40 − 0.05)/(300 − 520) = 0.35 / −220 = −0.0015909 per count
b = 0.05 − (−0.0015909 × 520) = 0.87727
raw 410 → θv = −0.0015909 × 410 + 0.87727 = 0.225 m³/m³`, runnable: false },
              { title: 'Calibration in JavaScript', lang: 'js', code: `function makeCalibration(raw1, th1, raw2, th2) {
  if (raw1 === raw2) throw new Error('Calibration points must differ');
  const a = (th2 - th1) / (raw2 - raw1);
  const b = th1 - a * raw1;
  return raw => a * raw + b;
}
const theta = makeCalibration(520, 0.05, 300, 0.40);
console.log(theta(410).toFixed(3)); // 0.225`, runnable: false }
            ],
            mistakes: [
              'Treating "percent of raw range" as volumetric water content.',
              'Calibrating in a cup of loose soil and installing in compacted field soil.',
              'Extrapolating the calibration beyond the measured points.',
              'Drying organic-rich samples at too high a temperature.'
            ],
            summary: 'The oven method (105 °C to constant mass) is the reference. Capacitive sensors respond to permittivity and must be calibrated against oven samples; a linear fit θv = a · raw + b is valid only within the calibrated range.',
            references: [FAO56],
            exercises: [
              { id: 'ex-agri-mm-1', type: 'numeric', prompt: 'Using the calibration a = −0.0015909, b = 0.87727, what θv corresponds to raw = 350?', answer: 0.32045, tolerance: 0.002, unit: 'm³/m³', explanation: 'θv = −0.0015909 × 350 + 0.87727 = −0.55682 + 0.87727 = 0.32045 m³/m³.' },
              { id: 'ex-agri-mm-2', type: 'fill', prompt: 'The standard oven temperature for gravimetric soil moisture used in this course is ___ °C.', accept: ['105'], explanation: 'Samples are dried at 105 °C to constant mass (some standards use 110 ± 5 °C).' },
              { id: 'ex-agri-mm-3', type: 'multi', prompt: 'Which factors can change a capacitive sensor’s raw reading at the same water content?', options: ['Soil salinity', 'Air gaps around the probe', 'Temperature', 'The colour of the sensor board'], answer: [0, 1, 2], explanation: 'Salinity, contact quality and temperature all affect the reading; board colour does not.' }
            ],
            glossary: ['g-volumetric-water-content', 'g-calibration', 'g-capacitive-sensor']
          }
        ]
      },
      {
        title: 'Irrigation',
        lessons: [
          {
            id: 'ls-agri-crop-water',
            slug: 'crop-water-need',
            title: 'Crop water need: ET0, Kc and ETc',
            minutes: 35,
            objectives: [
              'Explain reference evapotranspiration ET0.',
              'Use a crop coefficient Kc to compute ETc = Kc · ET0.',
              'Know where to find Kc values (FAO-56).'
            ],
            body: `
<p><strong>Evapotranspiration</strong> (ET) is water lost by evaporation from soil and transpiration from plants. FAO Irrigation and Drainage Paper 56 (Allen et al., 1998) defines a standard method used worldwide.</p>
<h3>Reference evapotranspiration ET0</h3>
<p>ET0 is the ET of a hypothetical, well-watered reference grass (height 0.12 m, fixed surface resistance 70 s/m, albedo 0.23). It depends only on weather (radiation, temperature, humidity, wind) and is computed with the FAO Penman–Monteith equation. Weather services often publish ET0 in mm/day.</p>
<h3>Crop coefficient</h3>
<p>The crop ET under standard conditions is <strong>ETc = Kc · ET0</strong>. Kc depends on the crop and its growth stage: low at the initial stage, highest in mid-season, falling towards harvest. FAO-56 tabulates values; for tomato, for example, it gives Kc ≈ 0.6 (initial), 1.15 (mid-season) and 0.7–0.9 (end).</p>
<div class="table-wrap"><table>
<tr><th>ET0 (mm/day)</th><th>Kc</th><th>ETc (mm/day)</th></tr>
<tr><td>5.0</td><td>0.60</td><td>3.00</td></tr>
<tr><td>5.0</td><td>1.15</td><td>5.75</td></tr>
<tr><td>3.0</td><td>1.15</td><td>3.45</td></tr>
</table></div>
<div class="note">Tabulated Kc values assume standard conditions (sub-humid climate, healthy crop, no water stress). FAO-56 explains how to adjust them for climate and how to handle stress and partial wetting.</div>
<p>Effective rainfall reduces the irrigation need: net irrigation ≈ ETc − effective rain (over the same period).</p>`,
            formulas: [
              {
                id: 'f-agri-etc',
                name: 'Crop evapotranspiration (single crop coefficient)',
                expression: 'ETc = Kc · ET0',
                variables: [
                  { symbol: 'ETc', meaning: 'crop evapotranspiration under standard conditions', unit: 'mm/day' },
                  { symbol: 'Kc', meaning: 'crop coefficient', unit: '1' },
                  { symbol: 'ET0', meaning: 'reference evapotranspiration', unit: 'mm/day' }
                ],
                assumptions: ['Disease-free, well-fertilised crop with no water stress (FAO-56 standard conditions).'],
                validity: 'Kc must match crop, growth stage and climate.',
                example: 'Kc = 1.15, ET0 = 5 mm/day → ETc = 5.75 mm/day.'
              }
            ],
            examples: [
              { title: 'Weekly water need', lang: 'text', code: `Tomato, mid-season: Kc = 1.15
ET0 forecast: 4, 5, 6, 5, 5, 4, 6 mm/day → sum 35 mm/week
ETc = 1.15 × 35 = 40.25 mm/week
Effective rain 10 mm → net irrigation ≈ 30.25 mm/week`, runnable: false }
            ],
            mistakes: [
              'Using pan evaporation directly as ET0 without a pan coefficient.',
              'Using the mid-season Kc for a young crop.',
              'Forgetting that ETc is a depth (mm), not a volume.'
            ],
            summary: 'ET0 is a weather-driven reference rate for grass; ETc = Kc · ET0 gives the crop’s water use under standard conditions. Kc values and the method come from FAO Irrigation and Drainage Paper 56.',
            references: [FAO56],
            exercises: [
              { id: 'ex-agri-et-1', type: 'numeric', prompt: 'ET0 = 6 mm/day and Kc = 1.15. What is ETc?', answer: 6.9, tolerance: 0.01, unit: 'mm/day', explanation: 'ETc = 1.15 × 6 = 6.9 mm/day.' },
              { id: 'ex-agri-et-2', type: 'mc', prompt: 'ET0 describes the evapotranspiration of…', options: ['the actual crop in the field', 'a hypothetical well-watered reference grass', 'an open water pan', 'bare dry soil'], answer: 1, explanation: 'FAO-56 defines ET0 for a hypothetical reference grass surface, so it depends only on weather.' },
              { id: 'ex-agri-et-3', type: 'short', prompt: 'Which FAO publication number defines the Penman–Monteith ET0 method and Kc tables used here?', accept: ['56', 'fao-56', 'fao 56', 'paper 56', 'fao irrigation and drainage paper 56'], explanation: 'FAO Irrigation and Drainage Paper 56, Crop evapotranspiration (Allen et al., 1998).' }
            ],
            glossary: ['g-et0', 'g-kc', 'g-etc']
          },
          {
            id: 'ls-agri-irrigation-volume',
            slug: 'irrigation-volume',
            title: 'Irrigation volume per plant and per area',
            minutes: 25,
            prerequisites: ['ls-agri-crop-water'],
            objectives: [
              'Convert a depth of water in mm over an area in m² to litres.',
              'Compute volume per plant from ETc and plant spacing.',
              'Correct net volumes for application efficiency.'
            ],
            body: `
<h3>The key identity: 1 mm over 1 m² = 1 L</h3>
<p>A 1 mm layer over 1 m² is 0.001 m × 1 m² = 0.001 m³ = 1 L. So <strong>V [L] = depth [mm] × area [m²]</strong>. 6 mm over a 20 m² bed is 120 L.</p>
<h3>Per plant</h3>
<p>Each plant "owns" the area of its spacing: row spacing × in-row spacing. Tomatoes at 1.0 m × 0.5 m have 0.5 m² each. With ETc = 5.75 mm/day: 5.75 × 0.5 = 2.875 L per plant per day.</p>
<h3>Application efficiency</h3>
<p>Not all applied water reaches the roots: some is lost to deep drainage, evaporation or non-uniformity. Gross volume = net / efficiency. Well-designed drip systems are often assumed to reach about 90 %. 2.875 / 0.9 = 3.194 L per plant per day.</p>
<div class="note">Under drip irrigation only part of the area is wetted, and young crops do not cover their full spacing; FAO-56 discusses adjustments. The simple area method used here is a conservative first estimate.</div>`,
            formulas: [
              {
                id: 'f-agri-mm-litres',
                name: 'Depth over area to volume',
                expression: 'V = d · A',
                variables: [
                  { symbol: 'V', meaning: 'water volume', unit: 'L' },
                  { symbol: 'd', meaning: 'water depth', unit: 'mm' },
                  { symbol: 'A', meaning: 'area', unit: 'm²' }
                ],
                assumptions: ['1 mm × 1 m² = 1 L exactly.'],
                validity: 'Always valid as a unit identity.',
                example: '6 mm × 20 m² = 120 L.'
              },
              {
                id: 'f-agri-gross',
                name: 'Gross irrigation volume',
                expression: 'V_gross = V_net / E_a',
                variables: [
                  { symbol: 'V_gross', meaning: 'volume to apply', unit: 'L' },
                  { symbol: 'V_net', meaning: 'volume the crop needs', unit: 'L' },
                  { symbol: 'E_a', meaning: 'application efficiency', unit: '1' }
                ],
                assumptions: ['Efficiency known or estimated for the system.'],
                validity: '0 < E_a ≤ 1.',
                example: '2.875 L / 0.9 = 3.194 L.'
              }
            ],
            examples: [
              { title: 'Per-plant volume', lang: 'text', code: `ETc = 1.15 × 5 = 5.75 mm/day
Spacing 1.0 m × 0.5 m → 0.5 m²/plant
Net   = 5.75 × 0.5 = 2.875 L/plant/day
Gross = 2.875 / 0.9 = 3.194 L/plant/day
200 plants → 638.9 L/day`, runnable: false }
            ],
            mistakes: [
              'Thinking 1 mm over 1 m² is 1 mL or 10 L.',
              'Using the bed area instead of total area per plant (including path) inconsistently.',
              'Forgetting efficiency, or dividing by it twice.'
            ],
            summary: '1 mm of water over 1 m² is 1 L. Volume per plant = ETc × area per plant; divide by application efficiency for the gross volume.',
            references: [FAO56],
            exercises: [
              { id: 'ex-agri-iv-1', type: 'numeric', prompt: 'How many litres is 6 mm of water over a 20 m² bed?', answer: 120, tolerance: 0.1, unit: 'L', explanation: 'V = 6 mm × 20 m² = 120 L.' },
              { id: 'ex-agri-iv-2', type: 'numeric', prompt: 'ETc = 4 mm/day, area per plant 0.6 m², efficiency 0.8. Gross volume per plant per day?', answer: 3, tolerance: 0.01, unit: 'L', explanation: 'Net = 4 × 0.6 = 2.4 L; gross = 2.4 / 0.8 = 3.0 L.' },
              { id: 'ex-agri-iv-3', type: 'fill', prompt: '1 mm of water over 1 m² equals ___ litre(s).', accept: ['1', 'one'], explanation: '0.001 m × 1 m² = 0.001 m³ = 1 L.' }
            ],
            glossary: ['g-etc', 'g-application-efficiency']
          },
          {
            id: 'ls-agri-drip',
            slug: 'drip-irrigation-design',
            title: 'Drip irrigation design basics',
            minutes: 35,
            prerequisites: ['ls-agri-irrigation-volume'],
            objectives: [
              'Compute run time from volume, number of emitters and emitter flow.',
              'Split a field into zones that the pump or water supply can serve.',
              'List the main components of a drip system.'
            ],
            body: `
<h3>Components</h3>
<ul>
<li>Water source and pump (or mains with a backflow preventer where required)</li>
<li>Filter (drippers clog easily), pressure regulator, valves per zone</li>
<li>Mainline, sub-mains, laterals (drip lines) and <strong>emitters</strong> (drippers)</li>
<li>Controller: timer or sensor-based, for example the soil-moisture readings from earlier lessons</li>
</ul>
<h3>Emitter flow and run time</h3>
<p>Emitters are rated in L/h at a nominal pressure, commonly 1, 2, 4 or 8 L/h. Pressure-compensating emitters keep this flow over a range of pressures. Run time:</p>
<p><strong>t = V / (n · q)</strong> with V per plant (L), n emitters per plant and q flow per emitter (L/h).</p>
<p>Example: gross 3.194 L/plant, 2 emitters of 2 L/h → t = 3.194 / 4 = 0.799 h ≈ 47.9 min.</p>
<h3>Zones</h3>
<p>Total flow if everything runs at once: Q = plants × n × q. If this exceeds the supply, split into zones that run one after another. 400 plants × 2 × 2 L/h = 1600 L/h; a supply of 1000 L/h needs at least ⌈1600/1000⌉ = 2 zones of 200 plants (800 L/h each). Total daily run time is then 2 × 47.9 ≈ 95.8 min.</p>
<div class="warning">Connecting irrigation to drinking-water mains usually requires an approved backflow-prevention device. Check local regulations.</div>`,
            formulas: [
              {
                id: 'f-agri-runtime',
                name: 'Drip run time',
                expression: 't = V / (n · q)',
                variables: [
                  { symbol: 't', meaning: 'run time', unit: 'h' },
                  { symbol: 'V', meaning: 'gross water volume per plant', unit: 'L' },
                  { symbol: 'n', meaning: 'emitters per plant', unit: '1' },
                  { symbol: 'q', meaning: 'flow per emitter', unit: 'L/h' }
                ],
                assumptions: ['Emitters deliver their rated flow (correct pressure, not clogged).', 'Fill and drain times of the pipes neglected.'],
                validity: 'n ≥ 1, q > 0.',
                example: 'V = 2.875 L, n = 2, q = 2 L/h → t = 0.719 h = 43.1 min.'
              },
              {
                id: 'f-agri-zones',
                name: 'Number of zones',
                expression: 'N_zones = ⌈ (N_plants · n · q) / Q_supply ⌉',
                variables: [
                  { symbol: 'N_zones', meaning: 'minimum number of zones', unit: '1' },
                  { symbol: 'N_plants', meaning: 'number of plants', unit: '1' },
                  { symbol: 'n, q', meaning: 'emitters per plant, flow per emitter', unit: '1, L/h' },
                  { symbol: 'Q_supply', meaning: 'available supply flow', unit: 'L/h' }
                ],
                assumptions: ['Equal zones; supply flow available at the required pressure.'],
                validity: 'Planning estimate; hydraulic design must check pressure losses.',
                example: '400 × 2 × 2 = 1600 L/h; ⌈1600/1000⌉ = 2 zones.'
              }
            ],
            examples: [
              { title: 'Run time and zones', lang: 'text', code: `Gross volume 3.194 L/plant, 2 × 2 L/h emitters
  t = 3.194 / (2 × 2) = 0.7986 h = 47.9 min
400 plants → 1600 L/h total; supply 1000 L/h → 2 zones × 800 L/h
Daily schedule: zone A 47.9 min, then zone B 47.9 min`, runnable: false },
              { title: 'Drip run-time calculator', lang: 'html', code: DRIP_CALC, runnable: 'web' }
            ],
            mistakes: [
              'Using total emitters in the field instead of emitters per plant with volume per plant.',
              'Forgetting to convert hours to minutes.',
              'Designing one zone larger than the supply can feed, so far emitters get low pressure.',
              'Skipping the filter.'
            ],
            summary: 'Run time t = V / (n · q). Split the field into zones so total emitter flow per zone does not exceed the supply. Filters, pressure regulation and backflow prevention are essential parts of a drip system.',
            references: [FAO56],
            exercises: [
              { id: 'ex-agri-drip-1', type: 'numeric', prompt: 'Each plant needs 3 L; it has 2 emitters of 2 L/h. Run time in minutes?', answer: 45, tolerance: 0.1, unit: 'min', explanation: 't = 3 / (2 × 2) = 0.75 h = 45 min.' },
              { id: 'ex-agri-drip-2', type: 'numeric', prompt: '300 plants with 1 emitter of 4 L/h each; supply 500 L/h. Minimum number of zones?', answer: 3, tolerance: 0, unit: 'zones', explanation: 'Total = 300 × 4 = 1200 L/h; 1200 / 500 = 2.4 → round up to 3 zones.' },
              { id: 'ex-agri-drip-3', type: 'mc', prompt: 'Which component protects emitters from clogging?', options: ['Pressure gauge', 'Filter', 'Timer', 'End cap'], answer: 1, explanation: 'Filters remove particles that would block the small emitter passages.' }
            ],
            glossary: ['g-emitter', 'g-irrigation-zone', 'g-application-efficiency']
          }
        ]
      }
    ]
  });
})();
