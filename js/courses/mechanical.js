/* Course: Mechanical basics for agricultural robots. Original content, CC BY 4.0. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  var MOTOR_PLOT = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Gearmotor operating point (educational)</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 1.5rem; max-width: 40rem; }
  input { width: 7rem; }
  .err { color: #b00020; font-weight: bold; }
  .ok { color: #1b5e20; } .bad { color: #b00020; }
</style>
</head>
<body>
<h1>DC gearmotor operating point</h1>
<p>Linear model using Pololu 37D 50:1 12 V published figures (200 rpm, 0.2 A no-load; 21 kg·cm, 5.5 A stall extrapolation).</p>
<label>Load torque (N·m) <input id="tq" type="number" value="0.40" step="any"></label>
<button id="go">Compute</button>
<div id="out"></div>
<script>
var N0 = 200, TS = 21 * 9.80665 / 100, I0 = 0.2, IS = 5.5;
function point(t) {
  if (!(t >= 0)) return { error: 'Torque must be zero or positive.' };
  if (t >= TS) return { error: 'Torque at or above stall (' + TS.toFixed(3) + ' N·m): the motor does not turn.' };
  var n = N0 * (1 - t / TS);
  var I = I0 + (IS - I0) * t / TS;
  var P = t * n * 2 * Math.PI / 60;
  return { n: n, I: I, P: P, ok: I <= 0.25 * IS };
}
document.getElementById('go').addEventListener('click', function () {
  var r = point(parseFloat(document.getElementById('tq').value));
  var o = document.getElementById('out');
  if (r.error) { o.innerHTML = '<p class="err">' + r.error + '</p>'; return; }
  o.innerHTML = '<p>Speed ' + r.n.toFixed(1) + ' rpm, current ' + r.I.toFixed(2) + ' A, output power ' + r.P.toFixed(2) + ' W</p>' +
    '<p class="' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? 'Within' : 'Above') + ' the 25 % of stall current guideline (' + (0.25 * IS).toFixed(3) + ' A).</p>';
});
document.getElementById('go').click();
</script>
</body>
</html>`;

  AR.courses.push({
    id: 'crs-mechanical-basics',
    slug: 'mechanical-basics',
    title: 'Mechanical Basics for Field Robots',
    subject: 'mechanical',
    level: 'beginner',
    hours: 5,
    summary: 'Forces, torque, rotational power, gear ratios, DC gearmotor curves and beam bending, worked with real numbers from a common robot gearmotor.',
    prerequisites: ['engineering-maths'],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: false,
    modules: [
      {
        title: 'Forces and rotation',
        lessons: [
          {
            id: 'ls-mech-forces',
            slug: 'forces-mass-weight',
            title: 'Forces, mass and weight',
            minutes: 30,
            objectives: [
              'Distinguish mass (kg) from weight (N).',
              'Compute weight with W = m · g and force with F = m · a.',
              'Convert kilogram-force values found on datasheets to newtons.'
            ],
            body: `
<p>A <strong>force</strong> is a push or pull, measured in newtons (N). One newton accelerates 1 kg at 1 m/s². <strong>Mass</strong> is the amount of matter, measured in kilograms, and is the same on Earth or the Moon. <strong>Weight</strong> is the gravitational force on that mass, so it is a force measured in newtons.</p>
<h3>Newton’s second law</h3>
<p>F = m · a. The net force on a body equals its mass times its acceleration. Weight is a special case with a = g, the standard acceleration of gravity, g = 9.80665 m/s² (9.81 m/s² is fine for most work).</p>
<h3>Kilogram-force on datasheets</h3>
<p>Many hobby datasheets give forces in kilogram-force (kgf or "kg") and torques in kg·cm. 1 kgf is the weight of 1 kg: 9.80665 N. A load cell rated "5 kg" therefore measures up to about 49 N.</p>
<div class="table-wrap"><table>
<tr><th>Mass</th><th>Weight (g = 9.81 m/s²)</th></tr>
<tr><td>1 kg</td><td>9.81 N</td></tr>
<tr><td>5 kg</td><td>49.05 N</td></tr>
<tr><td>20 kg (robot)</td><td>196.2 N</td></tr>
</table></div>
<h3>Free-body thinking</h3>
<p>Draw the object alone and add every force on it: weight down, ground reaction up, drive force forward, rolling resistance and drag backward. If the object is not accelerating, the forces in each direction balance (sum = 0).</p>`,
            formulas: [
              {
                id: 'f-mech-newton2',
                name: 'Newton’s second law',
                expression: 'F = m · a',
                variables: [
                  { symbol: 'F', meaning: 'net force', unit: 'N' },
                  { symbol: 'm', meaning: 'mass', unit: 'kg' },
                  { symbol: 'a', meaning: 'acceleration', unit: 'm/s²' }
                ],
                assumptions: ['Constant mass; speeds far below the speed of light.'],
                validity: 'Rigid bodies in everyday engineering.',
                example: 'A 20 kg robot accelerating at 0.5 m/s² needs a net force of 20 × 0.5 = 10 N.'
              },
              {
                id: 'f-mech-weight',
                name: 'Weight',
                expression: 'W = m · g',
                variables: [
                  { symbol: 'W', meaning: 'weight (force)', unit: 'N' },
                  { symbol: 'm', meaning: 'mass', unit: 'kg' },
                  { symbol: 'g', meaning: 'acceleration of gravity, 9.80665 m/s² standard', unit: 'm/s²' }
                ],
                assumptions: ['Near the Earth’s surface.'],
                validity: 'g varies by about ±0.3 % over the Earth’s surface; standard value used here.',
                example: 'm = 5 kg → W = 5 × 9.81 = 49.05 N.'
              }
            ],
            examples: [
              { title: 'Weight and acceleration', lang: 'text', code: `Robot mass 20 kg
  Weight W = 20 × 9.81 = 196.2 N
  Accelerate from 0 to 1 m/s in 2 s → a = 0.5 m/s²
  Net force F = 20 × 0.5 = 10 N  (in addition to overcoming rolling resistance)`, runnable: false }
            ],
            mistakes: [
              'Writing a weight in kilograms.',
              'Using 10 m/s² for g in precise calculations without saying so.',
              'Forgetting that "kg" on a datasheet often means kilogram-force.'
            ],
            summary: 'Mass (kg) is not weight (N). W = m · g with g ≈ 9.81 m/s², and F = m · a. 1 kgf = 9.80665 N.',
            references: [
              { title: 'NIST Special Publication 811 – Guide for the Use of the SI', url: 'https://www.nist.gov/pml/special-publication-811' }
            ],
            exercises: [
              { id: 'ex-mech-f-1', type: 'numeric', prompt: 'What is the weight of a 12 kg sprayer tank (g = 9.81 m/s²)?', answer: 117.72, tolerance: 0.05, unit: 'N', explanation: 'W = 12 × 9.81 = 117.72 N.' },
              { id: 'ex-mech-f-2', type: 'mc', prompt: 'Which quantity is measured in newtons?', options: ['Mass', 'Weight', 'Density', 'Acceleration'], answer: 1, explanation: 'Weight is a force, so it is measured in newtons. Mass is in kg.' },
              { id: 'ex-mech-f-3', type: 'numeric', prompt: 'A 30 kg robot must accelerate at 0.4 m/s². What net force is needed?', answer: 12, tolerance: 0.01, unit: 'N', explanation: 'F = m · a = 30 × 0.4 = 12 N.' }
            ],
            glossary: ['g-force', 'g-mass', 'g-weight']
          },
          {
            id: 'ls-mech-torque',
            slug: 'torque-and-moments',
            title: 'Torque and moments',
            minutes: 30,
            objectives: [
              'Compute torque as force times perpendicular distance.',
              'Convert kg·cm to N·m.',
              'Apply moment balance to a lever or arm.'
            ],
            body: `
<p><strong>Torque</strong> (or <strong>moment</strong>) is the turning effect of a force about a point: τ = F · r, where r is the <em>perpendicular</em> distance from the pivot to the line of action of the force. Unit: newton-metre (N·m).</p>
<h3>Angle matters</h3>
<p>If the force is not perpendicular to the arm, only its perpendicular component turns: τ = F · r · sin θ, with θ the angle between arm and force.</p>
<h3>Converting kg·cm</h3>
<p>1 kg·cm = 1 kgf × 0.01 m = 9.80665 N × 0.01 m = 0.0980665 N·m. So 21 kg·cm = 2.059 N·m.</p>
<h3>Moment balance</h3>
<p>For a body in equilibrium, the clockwise moments about any point equal the anticlockwise moments. A robot arm holding a 2 kg gripper 0.3 m from the shoulder joint needs a holding torque of 2 × 9.81 × 0.3 = 5.886 N·m, plus the arm’s own weight acting at its centre of mass.</p>
<h3>Wheel torque</h3>
<p>A wheel of radius r pushing with force F on the ground needs τ = F · r at the axle. Bigger wheels need more torque for the same drive force.</p>`,
            formulas: [
              {
                id: 'f-mech-torque',
                name: 'Torque',
                expression: 'τ = F · r · sin θ',
                variables: [
                  { symbol: 'τ', meaning: 'torque', unit: 'N·m' },
                  { symbol: 'F', meaning: 'force', unit: 'N' },
                  { symbol: 'r', meaning: 'distance from pivot to point of application', unit: 'm' },
                  { symbol: 'θ', meaning: 'angle between arm and force', unit: 'rad or °' }
                ],
                assumptions: ['Rigid arm; θ = 90° gives τ = F · r.'],
                validity: 'Statics and dynamics of rigid bodies.',
                example: 'F = 30 N at r = 0.25 m, perpendicular → τ = 7.5 N·m.'
              },
              {
                id: 'f-mech-kgcm',
                name: 'kg·cm to N·m',
                expression: 'τ[N·m] = τ[kg·cm] × 0.0980665',
                variables: [
                  { symbol: 'τ[kg·cm]', meaning: 'torque in kilogram-force centimetres', unit: 'kgf·cm' },
                  { symbol: 'τ[N·m]', meaning: 'torque in newton-metres', unit: 'N·m' }
                ],
                assumptions: ['Standard gravity 9.80665 m/s².'],
                validity: 'Exact for the conventional definition of kgf.',
                example: '21 kg·cm × 0.0980665 = 2.059 N·m.'
              }
            ],
            examples: [
              { title: 'Wheel torque for a robot', lang: 'text', code: `Drive force needed per wheel: 15 N, wheel radius 0.06 m
  τ = 15 × 0.06 = 0.9 N·m  = 0.9 / 0.0980665 = 9.18 kg·cm`, runnable: false }
            ],
            mistakes: [
              'Using the length of the arm instead of the perpendicular distance.',
              'Using wheel diameter instead of radius.',
              'Forgetting to convert kg·cm to N·m before using SI formulas.'
            ],
            summary: 'Torque τ = F · r · sin θ in N·m; 1 kg·cm = 0.0980665 N·m. In equilibrium the moments about any point balance.',
            references: [
              { title: 'NIST Special Publication 811 – Guide for the Use of the SI', url: 'https://www.nist.gov/pml/special-publication-811' }
            ],
            exercises: [
              { id: 'ex-mech-t-1', type: 'numeric', prompt: 'A 40 N force acts perpendicular to a 0.15 m spanner. Torque?', answer: 6, tolerance: 0.01, unit: 'N·m', explanation: 'τ = 40 × 0.15 = 6 N·m.' },
              { id: 'ex-mech-t-2', type: 'numeric', prompt: 'Convert 10 kg·cm to N·m.', answer: 0.980665, tolerance: 0.001, unit: 'N·m', explanation: '10 × 0.0980665 = 0.980665 N·m.' },
              { id: 'ex-mech-t-3', type: 'mc', prompt: 'A force acts along the arm, straight towards the pivot. What torque does it produce?', options: ['F · r', 'Zero', 'F / r', 'It depends on the mass'], answer: 1, explanation: 'θ = 0°, sin 0° = 0, so the force has no turning effect.' }
            ],
            glossary: ['g-torque', 'g-moment', 'g-force']
          },
          {
            id: 'ls-mech-rot-power',
            slug: 'rotational-power-and-gears',
            title: 'Rotational power and gear ratios',
            minutes: 35,
            objectives: [
              'Convert rpm to rad/s.',
              'Compute mechanical power with P = τ · ω.',
              'Apply a gear ratio to speed and torque, including gearbox efficiency.'
            ],
            body: `
<p>For rotation, power is torque times angular velocity: <strong>P = τ · ω</strong>, with τ in N·m and ω in <strong>radians per second</strong>. Using rpm directly gives a wrong answer.</p>
<h3>rpm to rad/s</h3>
<p>One revolution is 2π rad and one minute is 60 s, so ω = n · 2π / 60. 200 rpm = 20.94 rad/s; 1500 rpm = 157.08 rad/s.</p>
<h3>Gear ratios</h3>
<p>A gear ratio i = n<sub>in</sub> / n<sub>out</sub>. A 20:1 reduction turns a 3000 rpm motor shaft into 150 rpm at the output. Ideally the torque rises by the same factor; real gearboxes lose some power, so τ<sub>out</sub> = τ<sub>in</sub> · i · η<sub>g</sub>.</p>
<div class="table-wrap"><table>
<tr><th></th><th>Input</th><th>Output (20:1, η = 0.8)</th></tr>
<tr><td>Speed</td><td>3000 rpm</td><td>150 rpm</td></tr>
<tr><td>Torque</td><td>0.1 N·m</td><td>1.6 N·m</td></tr>
<tr><td>Power</td><td>31.4 W</td><td>25.1 W</td></tr>
</table></div>
<p>Power can never increase through a gearbox: speed is traded for torque, minus losses.</p>`,
            formulas: [
              {
                id: 'f-mech-rpm-rad',
                name: 'rpm to rad/s',
                expression: 'ω = n · 2π / 60',
                variables: [
                  { symbol: 'ω', meaning: 'angular velocity', unit: 'rad/s' },
                  { symbol: 'n', meaning: 'rotational speed', unit: 'rpm (rev/min)' }
                ],
                assumptions: ['Exact unit conversion.'],
                validity: 'Always valid.',
                example: 'n = 200 rpm → ω = 200 × 2π / 60 = 20.94 rad/s.'
              },
              {
                id: 'f-mech-rot-power',
                name: 'Rotational power',
                expression: 'P = τ · ω',
                variables: [
                  { symbol: 'P', meaning: 'mechanical power', unit: 'W' },
                  { symbol: 'τ', meaning: 'torque', unit: 'N·m' },
                  { symbol: 'ω', meaning: 'angular velocity', unit: 'rad/s' }
                ],
                assumptions: ['τ and ω measured on the same shaft at the same time.'],
                validity: 'Steady rotation; instantaneous power otherwise.',
                example: 'τ = 2 N·m at 1500 rpm (157.08 rad/s) → P = 314.2 W.'
              },
              {
                id: 'f-mech-gear',
                name: 'Gear ratio: speed and torque',
                expression: 'n_out = n_in / i ;  τ_out = τ_in · i · η_g',
                variables: [
                  { symbol: 'i', meaning: 'gear ratio (reduction)', unit: '1' },
                  { symbol: 'n_in, n_out', meaning: 'input and output speed', unit: 'rpm' },
                  { symbol: 'τ_in, τ_out', meaning: 'input and output torque', unit: 'N·m' },
                  { symbol: 'η_g', meaning: 'gearbox efficiency', unit: '1' }
                ],
                assumptions: ['No slip; efficiency constant at this load.'],
                validity: 'Within the gearbox’s rated torque and speed.',
                example: '3000 rpm, 0.1 N·m, i = 20, η = 0.8 → 150 rpm, 1.6 N·m.'
              }
            ],
            examples: [
              { title: 'Power through a gearbox', lang: 'text', code: `Input: 0.1 N·m at 3000 rpm → ω = 314.16 rad/s → P_in = 31.42 W
Output: 150 rpm → ω = 15.708 rad/s; τ = 0.1 × 20 × 0.8 = 1.6 N·m
P_out = 1.6 × 15.708 = 25.13 W  (= 0.8 × 31.42 W)`, runnable: false }
            ],
            mistakes: [
              'Multiplying torque by rpm instead of rad/s.',
              'Assuming a gearbox multiplies power.',
              'Ignoring gearbox efficiency for multi-stage reductions.'
            ],
            summary: 'P = τ · ω with ω = n · 2π / 60. A reduction of i divides speed by i and multiplies torque by i · η_g; power out is never more than power in.',
            references: [
              { title: 'BIPM – The International System of Units (SI Brochure)', url: 'https://www.bipm.org/en/publications/si-brochure' }
            ],
            exercises: [
              { id: 'ex-mech-p-1', type: 'numeric', prompt: 'Convert 60 rpm to rad/s.', answer: 6.2832, tolerance: 0.001, unit: 'rad/s', explanation: 'ω = 60 × 2π / 60 = 2π = 6.2832 rad/s.' },
              { id: 'ex-mech-p-2', type: 'numeric', prompt: 'A shaft delivers 2 N·m at 1500 rpm. Power?', answer: 314.16, tolerance: 0.1, unit: 'W', explanation: 'ω = 1500 × 2π / 60 = 157.08 rad/s; P = 2 × 157.08 = 314.16 W.' },
              { id: 'ex-mech-p-3', type: 'mc', prompt: 'A 10:1 reduction (ideal) is fed 0.2 N·m at 1000 rpm. Output?', options: ['10 000 rpm, 0.02 N·m', '100 rpm, 2 N·m', '100 rpm, 0.2 N·m', '1000 rpm, 2 N·m'], answer: 1, explanation: 'Speed ÷ 10 = 100 rpm; torque × 10 = 2 N·m (ideal, η = 1).' }
            ],
            glossary: ['g-angular-velocity', 'g-gear-ratio', 'g-torque', 'g-power']
          }
        ]
      },
      {
        title: 'Motors and structures',
        lessons: [
          {
            id: 'ls-mech-gearmotor',
            slug: 'dc-gearmotor-curves',
            title: 'DC gearmotor curves',
            minutes: 45,
            prerequisites: ['ls-mech-rot-power'],
            objectives: [
              'Read no-load speed, no-load current, stall torque and stall current from a datasheet.',
              'Use the linear speed–torque and current–torque models to find an operating point.',
              'Apply the guideline of staying at or below 25 % of stall current.'
            ],
            body: `
<p>A brushed DC motor at fixed voltage has approximately <strong>linear</strong> characteristics: speed falls and current rises in proportion to load torque. Two points define each line.</p>
<h3>Example motor: Pololu 37D 50:1, 12 V</h3>
<div class="table-wrap"><table>
<tr><th>Datasheet value (12 V)</th><th>Value</th><th>SI</th></tr>
<tr><td>No-load speed n<sub>0</sub></td><td>200 rpm</td><td>20.94 rad/s</td></tr>
<tr><td>No-load current I<sub>0</sub></td><td>0.2 A</td><td>0.2 A</td></tr>
<tr><td>Stall torque τ<sub>s</sub> (extrapolated)</td><td>21 kg·cm</td><td>2.059 N·m</td></tr>
<tr><td>Stall current I<sub>s</sub> (extrapolated)</td><td>5.5 A</td><td>5.5 A</td></tr>
</table></div>
<p>Pololu notes that stall values are theoretical extrapolations, that motors typically stall before them as they heat up, and recommends keeping brushed DC motor operation at <strong>25 % or less of stall current</strong> to avoid rapid thermal damage.</p>
<h3>Linear models</h3>
<p>Speed: n = n<sub>0</sub> · (1 − τ/τ<sub>s</sub>)<br>Current: I = I<sub>0</sub> + (I<sub>s</sub> − I<sub>0</sub>) · τ/τ<sub>s</sub><br>Output power: P = τ · ω, which peaks at τ = τ<sub>s</sub>/2 with P<sub>max</sub> = τ<sub>s</sub> · ω<sub>0</sub> / 4 = 2.059 × 20.94 / 4 = 10.78 W.</p>
<h3>The 25 % limit for this motor</h3>
<p>0.25 × 5.5 A = 1.375 A. From the current line: τ = (1.375 − 0.2)/(5.5 − 0.2) × 2.059 = 0.4566 N·m (≈ 4.66 kg·cm). Speed there: 200 × (1 − 0.4566/2.059) ≈ 155.7 rpm; output power ≈ 7.44 W. So the useful continuous region is roughly 0–0.46 N·m, far below the 2.06 N·m stall figure.</p>
<div class="warning">Size motors for the continuous operating point, not stall. A motor driver must still survive the stall current at start-up and when a wheel jams.</div>`,
            formulas: [
              {
                id: 'f-mech-speed-torque',
                name: 'Linear speed–torque model',
                expression: 'n = n₀ · (1 − τ / τ_s)',
                variables: [
                  { symbol: 'n', meaning: 'speed under load', unit: 'rpm' },
                  { symbol: 'n₀', meaning: 'no-load speed', unit: 'rpm' },
                  { symbol: 'τ', meaning: 'load torque', unit: 'N·m' },
                  { symbol: 'τ_s', meaning: 'stall torque', unit: 'N·m' }
                ],
                assumptions: ['Constant supply voltage; brushed DC motor; linear model (friction and heating ignored).'],
                validity: '0 ≤ τ < τ_s, and in practice only the low-torque region (≤ 25 % of stall current).',
                example: 'τ = 0.5 N·m: n = 200 × (1 − 0.5/2.059) = 151.4 rpm.'
              },
              {
                id: 'f-mech-current-torque',
                name: 'Linear current–torque model',
                expression: 'I = I₀ + (I_s − I₀) · τ / τ_s',
                variables: [
                  { symbol: 'I', meaning: 'motor current', unit: 'A' },
                  { symbol: 'I₀', meaning: 'no-load current', unit: 'A' },
                  { symbol: 'I_s', meaning: 'stall current', unit: 'A' },
                  { symbol: 'τ, τ_s', meaning: 'load torque, stall torque', unit: 'N·m' }
                ],
                assumptions: ['As for the speed–torque model.'],
                validity: '0 ≤ τ ≤ τ_s.',
                example: 'τ = 0.5 N·m: I = 0.2 + 5.3 × 0.5/2.059 = 1.487 A.'
              },
              {
                id: 'f-mech-motor-pmax',
                name: 'Maximum output power of a linear DC motor',
                expression: 'P_max = τ_s · ω₀ / 4',
                variables: [
                  { symbol: 'P_max', meaning: 'maximum mechanical output power', unit: 'W' },
                  { symbol: 'τ_s', meaning: 'stall torque', unit: 'N·m' },
                  { symbol: 'ω₀', meaning: 'no-load angular speed', unit: 'rad/s' }
                ],
                assumptions: ['Linear model; occurs at half stall torque and half no-load speed.'],
                validity: 'Theoretical; usually beyond the safe continuous region.',
                example: '2.059 × 20.94 / 4 = 10.78 W.'
              }
            ],
            examples: [
              { title: 'Operating point at 0.5 N·m', lang: 'text', code: `τ_s = 21 kg·cm × 0.0980665 = 2.0594 N·m
n   = 200 × (1 − 0.5/2.0594)          = 151.4 rpm
I   = 0.2 + (5.5 − 0.2) × 0.5/2.0594  = 1.487 A   (> 1.375 A: above the 25 % guideline)
P   = 0.5 × 151.4 × 2π/60             = 7.93 W`, runnable: false },
              { title: 'Interactive operating-point calculator', lang: 'html', code: MOTOR_PLOT, runnable: 'web' }
            ],
            mistakes: [
              'Designing for the stall torque as if it were usable continuously.',
              'Forgetting the gearbox is already included in the 50:1 figures (do not multiply again).',
              'Choosing a motor driver rated only for the running current, not the stall current.'
            ],
            summary: 'A brushed DC gearmotor has linear speed–torque and current–torque lines through (0, n₀, I₀) and (τ_s, 0, I_s). For the Pololu 37D 50:1 12 V motor (200 rpm, 0.2 A, 21 kg·cm, 5.5 A), the 25 % stall-current guideline (1.375 A) limits continuous torque to about 0.46 N·m.',
            references: [
              { title: 'Pololu – 50:1 Metal Gearmotor 37Dx70L mm 12V with 64 CPR Encoder (Helical Pinion), item #4753', url: 'https://www.pololu.com/product/4753' },
              { title: 'Pololu – 50:1 Metal Gearmotor 37Dx54L mm 12V (Helical Pinion), item #4743', url: 'https://www.pololu.com/product/4743' }
            ],
            exercises: [
              { id: 'ex-mech-m-1', type: 'numeric', prompt: 'For the Pololu 37D 50:1 12 V motor (I_s = 5.5 A), what is 25 % of stall current?', answer: 1.375, tolerance: 0.001, unit: 'A', explanation: '0.25 × 5.5 A = 1.375 A.' },
              { id: 'ex-mech-m-2', type: 'numeric', prompt: 'Using the linear model (200 rpm, τ_s = 2.059 N·m), what speed does the motor reach at 1.0 N·m?', answer: 102.9, tolerance: 0.5, unit: 'rpm', explanation: 'n = 200 × (1 − 1.0/2.0594) = 200 × 0.5144 = 102.9 rpm.' },
              { id: 'ex-mech-m-3', type: 'mc', prompt: 'Why should you not run this motor continuously near 21 kg·cm?', options: ['It is the no-load point', 'It is a stall extrapolation; current is ~5.5 A and the motor overheats quickly', 'The gearbox ratio changes', 'The encoder stops working'], answer: 1, explanation: 'Stall values are extrapolations; near stall the current approaches 5.5 A and the windings can be damaged within seconds. Stay ≤ 25 % of stall current.' },
              { id: 'ex-mech-m-4', type: 'numeric', prompt: 'At what torque (N·m) does the current reach 1.375 A?', answer: 0.4566, tolerance: 0.003, unit: 'N·m', explanation: 'τ = (1.375 − 0.2)/(5.5 − 0.2) × 2.0594 = 0.2217 × 2.0594 = 0.4566 N·m.' }
            ],
            glossary: ['g-stall-torque', 'g-no-load-speed', 'g-torque', 'g-gear-ratio']
          },
          {
            id: 'ls-mech-beam',
            slug: 'bending-rectangular-beam',
            title: 'Bending of a rectangular beam',
            minutes: 35,
            objectives: [
              'Compute the bending moment of a cantilever with an end load.',
              'Compute the section modulus Z = b · h² / 6 and bending stress σ = M / Z.',
              'Explain why a flat bar is much weaker than the same bar on edge.'
            ],
            body: `
<p>Brackets, arms and frames on robots are often short cantilevers: fixed at one end and loaded at the other. The highest <strong>bending moment</strong> is at the fixed end: M = F · L.</p>
<h3>Section modulus and stress</h3>
<p>For a rectangular cross-section of width b (parallel to the bending axis) and depth h (in the direction of the load), the elastic <strong>section modulus</strong> is Z = b · h² / 6. The maximum bending stress at the surface is σ = M / Z. Because h is squared, depth matters far more than width.</p>
<h3>Worked case: 25 × 3 mm bar</h3>
<p>Load F = 200 N at L = 60 mm from the support: M = 200 × 60 = 12 000 N·mm (12 N·m).</p>
<div class="table-wrap"><table>
<tr><th>Orientation</th><th>b (mm)</th><th>h (mm)</th><th>Z = b·h²/6 (mm³)</th><th>σ = M/Z (MPa)</th></tr>
<tr><td>Flat (load on the 25 mm face)</td><td>25</td><td>3</td><td>25 × 9 / 6 = 37.5</td><td>12 000 / 37.5 = <strong>320</strong></td></tr>
<tr><td>Edge-on (load on the 3 mm edge)</td><td>3</td><td>25</td><td>3 × 625 / 6 = 312.5</td><td>12 000 / 312.5 = <strong>38.4</strong></td></tr>
</table></div>
<p>Same bar, same load: turning it on edge cuts the stress by a factor of 25/3 ≈ 8.3. For comparison, structural steel S235 has a minimum yield strength of 235 MPa (thin sections), so the flat bar would bend permanently, while edge-on it has a large margin (before checking buckling of the thin edge).</p>
<div class="note">Units tip: N/mm² = MPa. Working in N and mm avoids powers of ten.</div>
<div class="warning">Educational calculation only: it ignores stress concentrations at holes and welds, fatigue, dynamic loads and lateral-torsional buckling. Real designs need a safety factor and a qualified check.</div>`,
            formulas: [
              {
                id: 'f-mech-cantilever-moment',
                name: 'Cantilever root moment with end load',
                expression: 'M = F · L',
                variables: [
                  { symbol: 'M', meaning: 'bending moment at the support', unit: 'N·mm (or N·m)' },
                  { symbol: 'F', meaning: 'end load', unit: 'N' },
                  { symbol: 'L', meaning: 'distance from support to load', unit: 'mm (or m)' }
                ],
                assumptions: ['Point load perpendicular to the beam; self-weight neglected.'],
                validity: 'Static loads; small deflections.',
                example: '200 N × 60 mm = 12 000 N·mm.'
              },
              {
                id: 'f-mech-section-modulus',
                name: 'Elastic section modulus of a rectangle',
                expression: 'Z = b · h² / 6',
                variables: [
                  { symbol: 'Z', meaning: 'elastic section modulus', unit: 'mm³' },
                  { symbol: 'b', meaning: 'width (parallel to the neutral axis)', unit: 'mm' },
                  { symbol: 'h', meaning: 'depth (in the direction of the load)', unit: 'mm' }
                ],
                assumptions: ['Solid rectangular section; bending about the axis parallel to b.'],
                validity: 'Elastic behaviour.',
                example: 'b = 25, h = 3: Z = 25 × 9 / 6 = 37.5 mm³.'
              },
              {
                id: 'f-mech-bending-stress',
                name: 'Maximum bending stress',
                expression: 'σ = M / Z',
                variables: [
                  { symbol: 'σ', meaning: 'maximum bending stress at the surface', unit: 'MPa (N/mm²)' },
                  { symbol: 'M', meaning: 'bending moment', unit: 'N·mm' },
                  { symbol: 'Z', meaning: 'section modulus', unit: 'mm³' }
                ],
                assumptions: ['Linear-elastic, homogeneous material; plane sections remain plane.'],
                validity: 'Valid while σ is below the yield strength; ignores stress concentrations.',
                example: '12 000 N·mm / 37.5 mm³ = 320 MPa (flat); 12 000 / 312.5 = 38.4 MPa (edge-on).'
              }
            ],
            examples: [
              { title: 'Flat versus edge-on', lang: 'text', code: `M = 200 N × 60 mm = 12 000 N·mm
Flat:    Z = 25 × 3² / 6  = 37.5 mm³   σ = 12 000 / 37.5  = 320 MPa
Edge-on: Z = 3 × 25² / 6  = 312.5 mm³  σ = 12 000 / 312.5 = 38.4 MPa
Ratio 320 / 38.4 = 8.33 = 25 / 3`, runnable: false }
            ],
            mistakes: [
              'Swapping b and h (h is the dimension in the direction of the load).',
              'Mixing N·m with mm³ and getting stresses wrong by 1000×.',
              'Comparing stress with ultimate strength instead of yield strength.'
            ],
            summary: 'M = F · L at the root of a cantilever; Z = b · h² / 6; σ = M / Z. A 25 × 3 mm bar loaded with 200 N at 60 mm sees 320 MPa flat but only 38.4 MPa edge-on.',
            references: [],
            exercises: [
              { id: 'ex-mech-b-1', type: 'numeric', prompt: 'A 25 × 3 mm bar carries 200 N at 60 mm, loaded flat (h = 3 mm). Bending stress?', answer: 320, tolerance: 0.5, unit: 'MPa', explanation: 'M = 12 000 N·mm; Z = 25 × 3² / 6 = 37.5 mm³; σ = 12 000 / 37.5 = 320 MPa.' },
              { id: 'ex-mech-b-2', type: 'numeric', prompt: 'The same bar and load, but edge-on (h = 25 mm, b = 3 mm). Bending stress?', answer: 38.4, tolerance: 0.1, unit: 'MPa', explanation: 'Z = 3 × 25² / 6 = 312.5 mm³; σ = 12 000 / 312.5 = 38.4 MPa.' },
              { id: 'ex-mech-b-3', type: 'mc', prompt: 'Doubling the depth h of a rectangular section (b unchanged) changes Z by what factor?', options: ['×2', '×4', '×0.5', '×8'], answer: 1, explanation: 'Z ∝ h², so doubling h multiplies Z by 4 and divides stress by 4.' },
              { id: 'ex-mech-b-4', type: 'fill', prompt: 'One newton per square millimetre equals one ___.', accept: ['mpa', 'megapascal', 'megapascals'], explanation: '1 N/mm² = 10⁶ N/m² = 1 MPa.' }
            ],
            glossary: ['g-bending-stress', 'g-section-modulus', 'g-yield-strength', 'g-moment']
          }
        ]
      }
    ]
  });
})();
