/* Course: Electricity Foundations for Robotics Prototyping
   Original content, CC BY 4.0. Educational material, not a validated engineering design. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.courses = AR.courses || [];

  function j(a) { return a.join(''); }
  function code(a) { return a.join('\n'); }
  var BUILD = 'PASS 2026-12-14 PlatformIO 6.1.19 atmelavr 4.2.0';

  /* ------------------------------------------------------------------ */
  var L1 = {
    id: 'ls-elec-quantities',
    slug: 'charge-voltage-current-resistance',
    title: 'Charge, voltage, current and resistance',
    minutes: 30,
    objectives: [
      'Describe charge, voltage, current and resistance in your own words and give the SI unit of each.',
      'Explain why current needs a closed loop and why voltage is always measured between two points.',
      'Connect a multimeter correctly to measure voltage (in parallel) and current (in series).',
      'Calculate charge from a constant current and a time.'
    ],
    body: j([
      '<p>Every robot, sensor node and irrigation controller in this academy is built from four basic electrical quantities. If you can picture them clearly, every later formula becomes common sense.</p>',
      '<h3>Charge</h3>',
      '<p><strong>Electric charge</strong> (symbol <em>Q</em>) is a property of particles such as electrons. It is measured in <strong>coulombs (C)</strong>. One coulomb is a very large number of electrons, about 6.24 × 10<sup>18</sup>. In a copper wire the electrons are always present; a circuit does not “use up” charge, it moves it around a loop.</p>',
      '<h3>Current</h3>',
      '<p><strong>Current</strong> (symbol <em>I</em>) is the rate at which charge passes a point, measured in <strong>amperes (A)</strong>. One ampere is one coulomb per second. In small electronics you will mostly see milliamperes (1 mA = 0.001 A) and microamperes (1 µA = 0.000001 A).</p>',
      '<p>By convention, “conventional current” flows from the positive terminal through the circuit to the negative terminal. Electrons actually drift the other way. All schematics and formulas in this course use conventional current, so you can ignore electron direction for circuit design.</p>',
      '<h3>Voltage</h3>',
      '<p><strong>Voltage</strong> (symbol <em>V</em> or <em>U</em>) is the energy given to (or taken from) each coulomb of charge as it moves between two points. It is measured in <strong>volts (V)</strong>; one volt is one joule per coulomb. Voltage is always a difference <em>between two points</em>. When someone says “pin 7 is at 5 V” they silently mean “5 V measured from pin 7 to the circuit’s ground (0 V reference)”.</p>',
      '<h3>Resistance</h3>',
      '<p><strong>Resistance</strong> (symbol <em>R</em>) describes how strongly a component opposes current. It is measured in <strong>ohms (Ω)</strong>. A resistor turns electrical energy into heat. Copper wire has a very small resistance; a 10 kΩ resistor has a large one.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Quantity</th><th>Symbol</th><th>SI unit</th><th>Typical values in a microcontroller project</th></tr>',
      '<tr><td>Charge</td><td>Q</td><td>coulomb (C)</td><td>battery capacity 2 Ah = 7200 C</td></tr>',
      '<tr><td>Current</td><td>I</td><td>ampere (A)</td><td>LED 5–20 mA, servo up to about 1 A when stalled</td></tr>',
      '<tr><td>Voltage</td><td>V</td><td>volt (V)</td><td>3.3 V and 5 V logic, 12 V pumps and motors</td></tr>',
      '<tr><td>Resistance</td><td>R</td><td>ohm (Ω)</td><td>220 Ω – 100 kΩ resistors</td></tr>',
      '</table></div>',
      '<h3>The closed loop</h3>',
      '<p>Current flows only when there is a complete path from one terminal of the source, through the load, and back to the other terminal. A switch “opens” the loop to stop the current. A very common beginner fault is a missing ground connection: the sensor has a supply wire but no return path, so nothing works.</p>',
      '<div class="info"><strong>Water analogy (with limits).</strong> Voltage is like pressure difference, current like flow rate and resistance like a narrow pipe. The analogy helps for simple DC circuits but breaks down for capacitors, inductors and high frequencies, so do not stretch it too far.</div>',
      '<h3>Measuring with a multimeter</h3>',
      '<ul>',
      '<li><strong>Voltage:</strong> set the meter to V (DC), put the probes <em>across</em> the two points (in parallel). The meter has a very high resistance, so it barely disturbs the circuit.</li>',
      '<li><strong>Current:</strong> move the red lead to the A or mA socket, break the circuit and put the meter <em>in series</em> so all current flows through it. In current mode the meter is almost a short circuit.</li>',
      '<li><strong>Resistance:</strong> only on an unpowered component, ideally with one leg lifted out of the circuit.</li>',
      '</ul>',
      '<div class="warning"><strong>Blown meter fuses.</strong> Putting a meter in current mode directly across a battery shorts the battery through the meter. At best this blows the meter’s internal fuse; with a large battery it can damage the meter. Always move the red lead back to the V socket after measuring current.</div>'
    ]),
    examples: [
      {
        title: 'Converting units and finding charge',
        lang: 'text',
        runnable: false,
        code: code([
          'A soil-moisture sensor draws 35 mA for 2 minutes.',
          '',
          'Convert to SI units:',
          '  I = 35 mA = 0.035 A',
          '  t = 2 min = 120 s',
          '',
          'Charge moved:',
          '  Q = I × t = 0.035 A × 120 s = 4.2 C',
          '',
          'The same in milliampere-hours (1 mAh = 3.6 C):',
          '  4.2 C / 3.6 C per mAh ≈ 1.17 mAh'
        ])
      }
    ],
    mistakes: [
      'Measuring voltage “at a point” without deciding which point is the reference (usually ground).',
      'Leaving the multimeter’s red lead in the A socket and then probing a battery, which shorts it through the meter.',
      'Forgetting the return (ground) wire, so the loop is not closed.',
      'Mixing mA and A in the same calculation.'
    ],
    summary: 'Charge (C) moves around a closed loop; current (A) is the rate of that movement; voltage (V) is energy per charge between two points; resistance (Ω) opposes current. Measure voltage in parallel and current in series.',
    references: [
      { title: 'BIPM – The International System of Units (SI)', url: 'https://www.bipm.org/en/measurement-units' }
    ],
    exercises: [
      {
        id: 'ex-elec-q-1', type: 'numeric',
        prompt: 'A constant current of 0.5 A flows for 60 s. How much charge passes a point in the wire?',
        answer: 30, tolerance: 0.01, unit: 'C',
        explanation: 'Q = I × t = 0.5 A × 60 s = 30 C.'
      },
      {
        id: 'ex-elec-q-2', type: 'mc',
        prompt: 'How should a multimeter be connected to measure the current through an LED?',
        options: ['In parallel with the LED, meter set to V', 'In series with the LED, meter set to A or mA', 'Across the battery terminals, meter set to A', 'In parallel with the LED, meter set to Ω'],
        answer: 1,
        explanation: 'All the current must flow through the meter, so the meter goes in series with the LED and the red lead goes in the A/mA socket. Across a battery in current mode would short the battery.'
      },
      {
        id: 'ex-elec-q-3', type: 'fill',
        prompt: 'One volt equals one joule per ___.',
        accept: ['coulomb', 'coulombs', 'c'],
        explanation: 'Voltage is energy per unit charge: 1 V = 1 J/C.'
      },
      {
        id: 'ex-elec-q-4', type: 'multi',
        prompt: 'Select every statement that is true.',
        options: ['Current needs a closed loop to flow.', 'Voltage is always measured between two points.', 'A circuit uses up its charge as it runs.', 'Resistance is measured on an unpowered component.'],
        answer: [0, 1, 3],
        explanation: 'Charge is not consumed; it circulates. Energy is what the load converts. Resistance measurements must be made with power removed.'
      }
    ],
    glossary: ['g-charge', 'g-current', 'g-voltage', 'g-resistance', 'g-ground', 'g-multimeter']
  };

  /* ------------------------------------------------------------------ */
  var L2 = {
    id: 'ls-elec-ohms-law',
    slug: 'ohms-law',
    title: 'Ohm’s law',
    minutes: 30,
    prerequisites: ['ls-elec-quantities'],
    objectives: [
      'State Ohm’s law and rearrange it for V, I or R.',
      'Solve single-resistor problems with correct unit prefixes.',
      'Recognise components that do not obey Ohm’s law (LEDs, diodes, motors at start-up).'
    ],
    body: j([
      '<p>For many materials at constant temperature, the current through a component is proportional to the voltage across it. The constant of proportionality is the resistance. This is <strong>Ohm’s law</strong>:</p>',
      '<div class="note"><strong>V = I · R</strong> &nbsp; which rearranges to &nbsp; <strong>I = V / R</strong> &nbsp; and &nbsp; <strong>R = V / I</strong></div>',
      '<h3>Working with prefixes</h3>',
      '<p>The formula works in base units: volts, amperes and ohms. A useful shortcut: <em>volts ÷ kilohms = milliamperes</em>. For example 5 V ÷ 1 kΩ = 5 mA. Mixing prefixes carelessly is the most common source of answers that are 1000 times wrong.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>Prefix</th><th>Symbol</th><th>Factor</th><th>Example</th></tr>',
      '<tr><td>mega</td><td>M</td><td>10<sup>6</sup></td><td>1 MΩ = 1 000 000 Ω</td></tr>',
      '<tr><td>kilo</td><td>k</td><td>10<sup>3</sup></td><td>4.7 kΩ = 4700 Ω</td></tr>',
      '<tr><td>milli</td><td>m</td><td>10<sup>−3</sup></td><td>20 mA = 0.020 A</td></tr>',
      '<tr><td>micro</td><td>µ</td><td>10<sup>−6</sup></td><td>50 µA = 0.000050 A</td></tr>',
      '</table></div>',
      '<h3>Ohmic and non-ohmic parts</h3>',
      '<p>A fixed resistor is close to ohmic over its rated range. Many other parts are not:</p>',
      '<ul>',
      '<li><strong>LEDs and diodes</strong> conduct almost nothing below their forward voltage and then current rises very steeply. You cannot describe an LED with one resistance value.</li>',
      '<li><strong>DC motors</strong> draw a large “stall” or start-up current because the spinning motor has not yet built up back-EMF.</li>',
      '<li><strong>Incandescent lamps and heaters</strong> change resistance strongly with temperature.</li>',
      '</ul>',
      '<p>Even so, Ohm’s law is still applied to the <em>resistor</em> in series with an LED, which is exactly how you size it (see the breadboard lesson).</p>',
      '<div class="info">A quick sanity check: if your calculation says a 5 V Arduino pin delivers amperes into something, you have probably forgotten a k or an m.</div>'
    ]),
    formulas: [
      {
        id: 'f-ohms-law',
        name: 'Ohm’s law',
        expression: 'V = I · R',
        variables: [
          { symbol: 'V', meaning: 'voltage across the component', unit: 'V (volt)' },
          { symbol: 'I', meaning: 'current through the component', unit: 'A (ampere)' },
          { symbol: 'R', meaning: 'resistance of the component', unit: 'Ω (ohm)' }
        ],
        assumptions: ['Component is ohmic (linear) over the range used', 'Temperature roughly constant', 'DC or resistive load'],
        validity: 'Fixed resistors, wires and heating elements at steady temperature. Not valid as a single number for LEDs, diodes, transistors or motors.',
        example: 'A 220 Ω resistor has 5 V across it: I = V / R = 5 V / 220 Ω = 0.0227 A ≈ 22.7 mA.'
      }
    ],
    examples: [
      {
        title: 'Three rearrangements of Ohm’s law',
        lang: 'text',
        runnable: false,
        code: code([
          '1) Find current: 9 V across 1.5 kΩ',
          '   I = V / R = 9 V / 1500 Ω = 0.006 A = 6 mA',
          '',
          '2) Find voltage: 12 mA through 330 Ω',
          '   V = I × R = 0.012 A × 330 Ω = 3.96 V',
          '',
          '3) Find resistance: 3.3 V drives 1.1 mA',
          '   R = V / I = 3.3 V / 0.0011 A = 3000 Ω = 3 kΩ'
        ])
      }
    ],
    mistakes: [
      'Using kΩ and mA but writing the answer in A or V without converting.',
      'Applying Ohm’s law to an LED as if it had a fixed resistance.',
      'Using the supply voltage instead of the voltage across the component in question.'
    ],
    summary: 'V = I · R links voltage, current and resistance for ohmic parts. Convert prefixes carefully (V ÷ kΩ = mA) and remember that LEDs, diodes and motors are not ohmic.',
    references: [
      { title: 'NIST – SI units overview', url: 'https://www.nist.gov/pml/owm/metric-si/si-units' }
    ],
    exercises: [
      {
        id: 'ex-elec-ohm-1', type: 'numeric',
        prompt: 'A 9 V battery is connected across a 470 Ω resistor. What current flows? Answer in mA.',
        answer: 19.15, tolerance: 0.1, unit: 'mA',
        explanation: 'I = V / R = 9 V / 470 Ω = 0.019149 A ≈ 19.15 mA.'
      },
      {
        id: 'ex-elec-ohm-2', type: 'numeric',
        prompt: 'A resistor carries 20 mA and has 3 V across it. What is its resistance?',
        answer: 150, tolerance: 0.5, unit: 'Ω',
        explanation: 'R = V / I = 3 V / 0.020 A = 150 Ω.'
      },
      {
        id: 'ex-elec-ohm-3', type: 'mc',
        prompt: 'The voltage across a fixed resistor stays the same but you double its resistance. What happens to the current?',
        options: ['It doubles', 'It halves', 'It stays the same', 'It becomes four times smaller'],
        answer: 1,
        explanation: 'I = V / R. With V constant and R doubled, I becomes half.'
      },
      {
        id: 'ex-elec-ohm-4', type: 'short',
        prompt: 'Name one common component that does NOT obey Ohm’s law with a single fixed resistance.',
        accept: ['led', 'diode', 'leds', 'diodes', 'light-emitting diode', 'motor', 'dc motor', 'lamp', 'transistor', 'incandescent lamp'],
        explanation: 'LEDs and diodes, motors, lamps and transistors all have voltage–current relationships that are not a straight line.'
      }
    ],
    glossary: ['g-ohms-law', 'g-resistance', 'g-current', 'g-voltage', 'g-forward-voltage']
  };

  /* ------------------------------------------------------------------ */
  var L3 = {
    id: 'ls-elec-power-energy',
    slug: 'power-energy-batteries',
    title: 'Power, energy and battery runtime',
    minutes: 40,
    prerequisites: ['ls-elec-ohms-law'],
    objectives: [
      'Calculate power with P = V · I, P = I² · R and P = V² / R.',
      'Choose a resistor power rating with a safety margin.',
      'Convert battery capacity between mAh and Wh.',
      'Estimate battery runtime from an average current, including duty-cycled loads.'
    ],
    body: j([
      '<h3>Power</h3>',
      '<p><strong>Power</strong> (P) is the rate of energy conversion, measured in <strong>watts (W)</strong>; 1 W = 1 J/s. For any component:</p>',
      '<div class="note"><strong>P = V · I</strong>. For a resistor, substituting Ohm’s law gives <strong>P = I² · R</strong> and <strong>P = V² / R</strong>.</div>',
      '<p>Through-hole resistors in hobby kits are usually rated 0.25 W (1/4 W). A good habit is to keep the real dissipation below about half the rating, because the rating assumes good airflow and a specific ambient temperature in the manufacturer’s datasheet.</p>',
      '<h3>Energy</h3>',
      '<p><strong>Energy</strong> (E) is power multiplied by time. The SI unit is the joule, but batteries and electricity bills use the <strong>watt-hour (Wh)</strong>: 1 Wh = 3600 J.</p>',
      '<h3>Battery capacity: mAh versus Wh</h3>',
      '<p>Battery labels often give capacity in milliampere-hours (mAh). That is a <em>charge</em>, not an energy. To compare batteries of different voltages, convert to energy:</p>',
      '<div class="note"><strong>E (Wh) = V<sub>nominal</sub> (V) × C (Ah)</strong>. A 3.7 V, 3000 mAh lithium-ion cell stores about 3.7 × 3.0 = 11.1 Wh.</div>',
      '<h3>Estimating runtime</h3>',
      '<p>A simple first estimate is:</p>',
      '<div class="note"><strong>t ≈ (C × η) / I<sub>avg</sub></strong> &nbsp; where η is the usable fraction of the capacity (for example 0.8).</div>',
      '<p>Why not use 100 %? The rated capacity is measured under gentle lab conditions. Real capacity falls with high currents, cold weather, ageing and the cut-off voltage of your regulator. A usable fraction of 0.7–0.8 is a sensible planning value for small projects; measure your own setup to refine it.</p>',
      '<h4>Duty-cycled loads</h4>',
      '<p>Field sensor nodes are mostly asleep. Compute a time-weighted average current:</p>',
      '<div class="note">I<sub>avg</sub> = (I<sub>active</sub> · t<sub>active</sub> + I<sub>sleep</sub> · t<sub>sleep</sub>) / (t<sub>active</sub> + t<sub>sleep</sub>)</div>',
      '<p>Example: a node draws 80 mA for 2 s, then 5 mA for 58 s, repeating every minute. I<sub>avg</sub> = (80 × 2 + 5 × 58) / 60 = (160 + 290) / 60 = 7.5 mA. With a 2000 mAh pack and η = 0.8: t ≈ 1600 mAh / 7.5 mA ≈ 213 h, roughly 8.9 days. Notice that the 5 mA “idle” current dominates: reducing sleep current is usually the biggest win.</p>',
      '<div class="warning">An Arduino Uno board draws tens of milliamperes even when the sketch does nothing, because of its USB interface chip, regulator and power LED. Board-level idle current is often far higher than the microcontroller’s own sleep current in the datasheet. Measure with a meter in series before trusting a runtime estimate.</div>'
    ]),
    formulas: [
      {
        id: 'f-power',
        name: 'Electrical power',
        expression: 'P = V · I = I² · R = V² / R',
        variables: [
          { symbol: 'P', meaning: 'power converted by the component', unit: 'W (watt)' },
          { symbol: 'V', meaning: 'voltage across the component', unit: 'V' },
          { symbol: 'I', meaning: 'current through the component', unit: 'A' },
          { symbol: 'R', meaning: 'resistance (for the I²R and V²/R forms)', unit: 'Ω' }
        ],
        assumptions: ['DC or resistive load', 'I²R and V²/R forms only for ohmic components'],
        validity: 'P = V · I holds for any DC component; the resistor forms need an ohmic part.',
        example: '3 V across a 220 Ω resistor: P = V² / R = 9 / 220 = 0.041 W = 41 mW, comfortably below a 0.25 W rating.'
      },
      {
        id: 'f-energy-wh',
        name: 'Battery energy',
        expression: 'E = V_nom · C',
        variables: [
          { symbol: 'E', meaning: 'stored energy', unit: 'Wh (watt-hour)' },
          { symbol: 'V_nom', meaning: 'nominal battery voltage', unit: 'V' },
          { symbol: 'C', meaning: 'rated capacity', unit: 'Ah (ampere-hour)' }
        ],
        assumptions: ['Voltage taken as the nominal (average) discharge voltage'],
        validity: 'Planning estimate; actual energy depends on discharge rate and temperature.',
        example: '12 V, 7 Ah lead-acid battery: E = 12 V × 7 Ah = 84 Wh.'
      },
      {
        id: 'f-battery-runtime',
        name: 'Battery runtime estimate',
        expression: 't ≈ (C · η) / I_avg',
        variables: [
          { symbol: 't', meaning: 'estimated runtime', unit: 'h (hour)' },
          { symbol: 'C', meaning: 'rated capacity', unit: 'mAh' },
          { symbol: 'η', meaning: 'usable fraction of capacity (0–1)', unit: '1 (dimensionless)' },
          { symbol: 'I_avg', meaning: 'time-averaged current drawn from the battery', unit: 'mA' }
        ],
        assumptions: ['Average current is drawn from the battery itself (after regulator losses)', 'η chosen for temperature, age and cut-off voltage', 'Self-discharge ignored'],
        validity: 'First-order planning only. Verify by measuring current and testing a full discharge.',
        example: '2500 mAh pack, η = 0.8, I_avg = 40 mA: t ≈ 2500 × 0.8 / 40 = 50 h.'
      }
    ],
    examples: [
      {
        title: 'Choosing a resistor power rating',
        lang: 'text',
        runnable: false,
        code: code([
          'A 100 Ω resistor is placed directly across a 5 V supply.',
          '',
          '  P = V² / R = (5 V)² / 100 Ω = 25 / 100 = 0.25 W',
          '',
          'A 0.25 W resistor would run at 100 % of its rating and get hot.',
          'Pick a 0.5 W (or 1 W) part so it runs at 50 % or less.'
        ])
      },
      {
        title: 'Runtime of a duty-cycled sensor node',
        lang: 'text',
        runnable: false,
        code: code([
          'Active : 80 mA for 2 s',
          'Sleep  :  5 mA for 58 s',
          '',
          'I_avg = (80 × 2 + 5 × 58) / 60 = 450 / 60 = 7.5 mA',
          '',
          'Battery 2000 mAh, usable fraction 0.8',
          't ≈ 2000 × 0.8 / 7.5 = 213.3 h ≈ 8.9 days'
        ])
      }
    ],
    mistakes: [
      'Treating mAh as energy when comparing batteries of different voltage.',
      'Using the peak current instead of the time-averaged current for runtime.',
      'Ignoring board-level idle current (USB chip, regulator, LEDs).',
      'Running resistors at 100 % of their power rating.'
    ],
    summary: 'P = V · I; for resistors also I²R and V²/R. Energy in Wh = V × Ah. Runtime ≈ usable capacity ÷ average current, and the average must include sleep periods.',
    references: [
      { title: 'BIPM – SI derived units (watt, joule)', url: 'https://www.bipm.org/en/measurement-units' }
    ],
    exercises: [
      {
        id: 'ex-elec-pwr-1', type: 'numeric',
        prompt: 'A 12 V pump draws 0.25 A. What power does it take from the supply?',
        answer: 3, tolerance: 0.01, unit: 'W',
        explanation: 'P = V × I = 12 V × 0.25 A = 3 W.'
      },
      {
        id: 'ex-elec-pwr-2', type: 'numeric',
        prompt: 'A 2500 mAh battery pack powers a logger drawing an average of 40 mA. Assume 80 % of the capacity is usable. Estimate the runtime in hours.',
        answer: 50, tolerance: 0.1, unit: 'h',
        explanation: 't ≈ C × η / I_avg = 2500 mAh × 0.8 / 40 mA = 2000 / 40 = 50 h.'
      },
      {
        id: 'ex-elec-pwr-3', type: 'numeric',
        prompt: 'How much energy does a 3.7 V, 3000 mAh lithium-ion cell store (nominal)? Answer in Wh.',
        answer: 11.1, tolerance: 0.01, unit: 'Wh',
        explanation: 'E = V × C = 3.7 V × 3.0 Ah = 11.1 Wh.'
      },
      {
        id: 'ex-elec-pwr-4', type: 'numeric',
        prompt: 'A node draws 80 mA for 2 s and 5 mA for the remaining 58 s of every minute. What is its average current?',
        answer: 7.5, tolerance: 0.01, unit: 'mA',
        explanation: 'I_avg = (80 mA × 2 s + 5 mA × 58 s) / 60 s = (160 + 290) / 60 = 7.5 mA.'
      },
      {
        id: 'ex-elec-pwr-5', type: 'mc',
        prompt: 'A 100 Ω resistor sits across 5 V. Which power rating is the sensible choice?',
        options: ['0.125 W', '0.25 W', '0.5 W', 'Any rating, resistors do not heat up'],
        answer: 2,
        explanation: 'P = V²/R = 25/100 = 0.25 W. A 0.25 W part would be at 100 % of its rating; 0.5 W gives a 2× margin.'
      }
    ],
    glossary: ['g-power', 'g-energy', 'g-watt-hour', 'g-mah', 'g-duty-cycle']
  };

  /* ------------------------------------------------------------------ */
  var L4 = {
    id: 'ls-elec-series-parallel',
    slug: 'series-parallel-divider',
    title: 'Series, parallel and the voltage divider',
    minutes: 45,
    prerequisites: ['ls-elec-ohms-law'],
    objectives: [
      'Combine resistors in series and in parallel.',
      'Calculate the output of an unloaded voltage divider.',
      'Explain and calculate the loading effect when a divider drives a load.',
      'Design a divider to scale a battery voltage for a 5 V ADC input.'
    ],
    body: j([
      '<h3>Series</h3>',
      '<p>Components in <strong>series</strong> share the same current. Their resistances add: <strong>R<sub>total</sub> = R<sub>1</sub> + R<sub>2</sub> + …</strong>. The supply voltage is shared between them in proportion to their resistance.</p>',
      '<h3>Parallel</h3>',
      '<p>Components in <strong>parallel</strong> share the same voltage. Their currents add, and the combined resistance is smaller than the smallest one:</p>',
      '<div class="note"><strong>1 / R<sub>total</sub> = 1 / R<sub>1</sub> + 1 / R<sub>2</sub> + …</strong>. For exactly two resistors: R<sub>total</sub> = R<sub>1</sub> · R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>). Two equal resistors in parallel give half the value.</div>',
      '<h3>The voltage divider</h3>',
      '<p>Two resistors in series across a supply form a <strong>voltage divider</strong>. The output is taken from the middle node, measured to ground (R<sub>2</sub> is the resistor on the ground side):</p>',
      '<div class="note"><strong>V<sub>out</sub> = V<sub>in</sub> · R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>)</strong></div>',
      '<div class="diagram">V<sub>in</sub> ── R1 ──┬── V<sub>out</sub><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;R2<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;GND</div>',
      '<p>Typical uses: measuring a 12 V battery with a 5 V analog input, reading resistive sensors (a thermistor or light-dependent resistor as R<sub>1</sub> or R<sub>2</sub>), and shifting a 5 V signal down for a 3.3 V input (only for slow signals).</p>',
      '<h3>The loading effect</h3>',
      '<p>The formula assumes nothing draws current from V<sub>out</sub>. If a load resistance R<sub>L</sub> is connected, it is in parallel with R<sub>2</sub>, so the bottom half becomes R<sub>2</sub> ∥ R<sub>L</sub>, which is smaller, and V<sub>out</sub> drops.</p>',
      '<p>Example: V<sub>in</sub> = 10 V, R<sub>1</sub> = R<sub>2</sub> = 10 kΩ. Unloaded, V<sub>out</sub> = 5 V. Connect R<sub>L</sub> = 10 kΩ: R<sub>2</sub> ∥ R<sub>L</sub> = 5 kΩ, so V<sub>out</sub> = 10 × 5 / (10 + 5) = 3.33 V. That is a 33 % error.</p>',
      '<div class="info"><strong>Rule of thumb:</strong> keep the load at least 10× (better 100×) larger than R<sub>2</sub>, or buffer the output with an op-amp. A divider must never be used as a power supply for a motor, servo or module: the output collapses as soon as current is drawn, and the resistors waste energy.</div>',
      '<h3>Dividers and ADC inputs</h3>',
      '<p>A microcontroller ADC input is not a perfect open circuit either: it briefly charges an internal sample-and-hold capacitor. The ATmega328P datasheet states that its ADC is optimised for sources with an output impedance of about 10 kΩ or less. A divider made of 100 kΩ resistors can therefore give slightly wrong readings, especially when switching between channels. The source impedance of a divider is R<sub>1</sub> ∥ R<sub>2</sub>.</p>',
      '<p>There is a trade-off: lower resistor values are friendlier to the ADC but draw more current from the battery all the time. For a 12 V battery and a 5 V ADC, R<sub>1</sub> = 20 kΩ and R<sub>2</sub> = 10 kΩ give V<sub>out</sub> = 4 V at 12 V and 4.8 V at 14.4 V (charging), with a constant drain of 12 V / 30 kΩ = 0.4 mA and a source impedance of 6.7 kΩ.</p>',
      '<div class="warning">Always check the <em>highest</em> possible input voltage (for example a lead-acid battery on charge), not just the nominal value. The divided voltage must never exceed the ADC’s supply voltage.</div>'
    ]),
    formulas: [
      {
        id: 'f-voltage-divider',
        name: 'Unloaded voltage divider',
        expression: 'V_out = V_in · R2 / (R1 + R2)',
        variables: [
          { symbol: 'V_out', meaning: 'output voltage at the middle node, to ground', unit: 'V' },
          { symbol: 'V_in', meaning: 'input voltage across both resistors', unit: 'V' },
          { symbol: 'R1', meaning: 'resistor between V_in and the output node', unit: 'Ω' },
          { symbol: 'R2', meaning: 'resistor between the output node and ground', unit: 'Ω' }
        ],
        assumptions: ['No current drawn from the output node (or load ≫ R2)', 'Resistors at their nominal values (tolerance ignored)'],
        validity: 'Accurate when the load resistance is at least 10–100 times R2. With a load R_L, replace R2 by R2 ∥ R_L.',
        example: 'V_in = 12 V, R1 = 30 kΩ, R2 = 10 kΩ: V_out = 12 × 10 / 40 = 3 V.'
      },
      {
        id: 'f-parallel-two',
        name: 'Two resistors in parallel',
        expression: 'R_p = R1 · R2 / (R1 + R2)',
        variables: [
          { symbol: 'R_p', meaning: 'equivalent resistance', unit: 'Ω' },
          { symbol: 'R1, R2', meaning: 'the two resistors', unit: 'Ω' }
        ],
        assumptions: ['Ideal resistors and wires'],
        validity: 'Exactly two resistors; for more use 1/R = Σ 1/Ri.',
        example: '10 kΩ ∥ 10 kΩ = 100 000 000 / 20 000 = 5000 Ω = 5 kΩ.'
      }
    ],
    examples: [
      {
        title: 'Loaded versus unloaded divider',
        lang: 'text',
        runnable: false,
        code: code([
          'V_in = 10 V, R1 = 10 kΩ, R2 = 10 kΩ',
          '',
          'Unloaded:',
          '  V_out = 10 × 10 / (10 + 10) = 5.00 V',
          '',
          'Load R_L = 10 kΩ across R2:',
          '  R2 ∥ R_L = 10 × 10 / (10 + 10) = 5 kΩ',
          '  V_out = 10 × 5 / (10 + 5) = 3.33 V',
          '',
          'Load R_L = 1 MΩ across R2:',
          '  R2 ∥ R_L = 10 × 1000 / 1010 ≈ 9.90 kΩ',
          '  V_out = 10 × 9.90 / 19.90 ≈ 4.98 V   (only 0.5 % low)'
        ])
      }
    ],
    mistakes: [
      'Swapping R1 and R2 in the formula (R2 is the resistor to ground).',
      'Powering a module or motor from a divider output.',
      'Designing for the nominal battery voltage and exceeding the ADC limit while charging.',
      'Using very high-value resistors (hundreds of kΩ) on an AVR ADC input without a filter capacitor.'
    ],
    summary: 'Series resistances add; parallel combinations are smaller than the smallest branch. V_out = V_in · R2 / (R1 + R2) only when the output is unloaded; any load appears in parallel with R2 and pulls V_out down.',
    references: [
      { title: 'Microchip – ATmega328P product page and datasheet', url: 'https://www.microchip.com/en-us/product/atmega328p' }
    ],
    exercises: [
      {
        id: 'ex-elec-div-1', type: 'numeric',
        prompt: 'What is the total resistance of 1 kΩ and 2.2 kΩ in series? Answer in Ω.',
        answer: 3200, tolerance: 1, unit: 'Ω',
        explanation: 'Series: R = 1000 Ω + 2200 Ω = 3200 Ω.'
      },
      {
        id: 'ex-elec-div-2', type: 'numeric',
        prompt: 'A divider has R1 = 30 kΩ (top) and R2 = 10 kΩ (bottom) across 12 V. What is the unloaded output voltage?',
        answer: 3, tolerance: 0.01, unit: 'V',
        explanation: 'V_out = 12 V × 10 kΩ / (30 kΩ + 10 kΩ) = 12 × 0.25 = 3 V.'
      },
      {
        id: 'ex-elec-div-3', type: 'numeric',
        prompt: 'A divider with R1 = R2 = 10 kΩ is fed from 10 V. A 10 kΩ load is connected from the output to ground. What is the output voltage now?',
        answer: 3.333, tolerance: 0.02, unit: 'V',
        explanation: 'The load is in parallel with R2: 10 kΩ ∥ 10 kΩ = 5 kΩ. V_out = 10 V × 5 / (10 + 5) = 3.333 V.'
      },
      {
        id: 'ex-elec-div-4', type: 'mc',
        prompt: 'Why should you not power a 5 V sensor module from a voltage divider on a 12 V supply?',
        options: ['Dividers only work with AC', 'The module’s current loads the divider so its voltage drops and varies with the load', 'Resistors cannot carry more than 1 mA', 'The divider output would be exactly 12 V'],
        answer: 1,
        explanation: 'The module is a load in parallel with R2. As its current changes, the output voltage changes. Use a voltage regulator for supplying power.'
      },
      {
        id: 'ex-elec-div-5', type: 'fill',
        prompt: 'Resistors that carry the same current are connected in ___.',
        accept: ['series'],
        explanation: 'In series there is only one path, so the same current flows through every element.'
      }
    ],
    glossary: ['g-series', 'g-parallel', 'g-voltage-divider', 'g-loading-effect', 'g-adc']
  };

  /* ------------------------------------------------------------------ */
  var L5 = {
    id: 'ls-elec-signals-adc',
    slug: 'digital-analog-adc',
    title: 'Digital and analog signals, and ADC conversion',
    minutes: 40,
    prerequisites: ['ls-elec-series-parallel'],
    objectives: [
      'Distinguish analog and digital signals and give an example of each from agriculture sensors.',
      'Use logic thresholds to decide whether a voltage reads HIGH or LOW.',
      'Convert between voltage and a 10-bit ADC count for a given reference voltage.',
      'Explain why the ADC reference voltage limits accuracy.'
    ],
    body: j([
      '<h3>Analog and digital</h3>',
      '<p>An <strong>analog</strong> signal can take any value in a range, for example the output of a capacitive soil-moisture probe that varies smoothly between about 1 V and 3 V. A <strong>digital</strong> signal is interpreted as one of two states, HIGH or LOW, for example a float switch in a water tank or the data line of a DHT22 sensor.</p>',
      '<h3>Logic thresholds</h3>',
      '<p>A digital input does not need exactly 0 V or 5 V. The ATmega328P datasheet (DC characteristics, V<sub>CC</sub> 2.4–5.5 V) guarantees a HIGH for an input above 0.6 · V<sub>CC</sub> and a LOW below 0.3 · V<sub>CC</sub>. At 5 V that means ≥ 3.0 V is HIGH and ≤ 1.5 V is LOW. Between 1.5 V and 3.0 V the result is not guaranteed, so a well-designed signal never sits there.</p>',
      '<div class="note">That is why many 3.3 V sensor outputs <em>do</em> read as HIGH on a 5 V Uno (3.3 V ≥ 3.0 V), but with almost no margin. The reverse is dangerous: a 5 V output into a 3.3 V-only chip such as the ESP32 can damage it.</div>',
      '<h3>Analog-to-digital conversion</h3>',
      '<p>An <strong>ADC</strong> measures a voltage and returns an integer. The Arduino Uno’s ATmega328P has a <strong>10-bit</strong> ADC, so the result is one of 2<sup>10</sup> = 1024 values, 0 to 1023. The datasheet gives the conversion as:</p>',
      '<div class="note"><strong>N = V<sub>in</sub> · 1024 / V<sub>ref</sub></strong> &nbsp; (rounded down, and limited to 1023)</div>',
      '<p>and so, to convert a reading back, <strong>V<sub>in</sub> ≈ N · V<sub>ref</sub> / 1024</strong>. You will also see 1023 used in tutorials; the difference is one step (about 0.1 %) and smaller than the error in V<sub>ref</sub> itself.</p>',
      '<p>One step, the <strong>resolution</strong>, is V<sub>ref</sub> / 1024. With V<sub>ref</sub> = 5 V that is about 4.88 mV. With the Uno’s internal 1.1 V reference it is about 1.07 mV, but then you can only measure up to 1.1 V.</p>',
      '<h3>The reference matters</h3>',
      '<p>On an Uno the default reference is the board’s 5 V supply. When powered from USB, that “5 V” can easily be 4.7–5.1 V depending on the cable and computer. Every reading scales with it. For better accuracy measure the actual 5 V with a multimeter and put that number in your code, or use a stable external reference on the AREF pin (read the board documentation first: an external reference must be selected in software before it is connected).</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>V<sub>in</sub></th><th>Count with V<sub>ref</sub> = 5.00 V</th><th>Count with V<sub>ref</sub> = 4.80 V</th></tr>',
      '<tr><td>1.00 V</td><td>204</td><td>213</td></tr>',
      '<tr><td>2.50 V</td><td>512</td><td>533</td></tr>',
      '<tr><td>4.00 V</td><td>819</td><td>853</td></tr>',
      '</table></div>',
      '<div class="warning">Never apply a voltage above the ADC supply (or below 0 V) to an analog pin. Scale it first with a voltage divider.</div>'
    ]),
    formulas: [
      {
        id: 'f-adc-count',
        name: 'ADC count (ATmega328P, 10-bit)',
        expression: 'N = floor(V_in · 1024 / V_ref), 0 ≤ N ≤ 1023',
        variables: [
          { symbol: 'N', meaning: 'ADC result', unit: 'count (dimensionless)' },
          { symbol: 'V_in', meaning: 'voltage on the analog pin, to ground', unit: 'V' },
          { symbol: 'V_ref', meaning: 'ADC reference voltage', unit: 'V' }
        ],
        assumptions: ['0 ≤ V_in < V_ref', 'Ideal ADC (offset, gain and non-linearity errors ignored)', 'Source impedance ≤ 10 kΩ as recommended in the ATmega328P datasheet'],
        validity: 'ATmega328P (Arduino Uno R3, Nano). Other boards differ: for example 12-bit ADCs use 4096 instead of 1024.',
        example: 'V_in = 1.25 V, V_ref = 5 V: N = 1.25 × 1024 / 5 = 256. Back-conversion of N = 700: V ≈ 700 × 5 / 1024 = 3.418 V.'
      }
    ],
    examples: [
      {
        title: 'Read A0 and print the count and the voltage',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Prints the raw 10-bit ADC value on A0 and the voltage it represents.',
          '// Educational example: measure your real 5 V rail and update VREF.',
          'const float VREF = 5.0;       // volts; Uno default reference is the 5 V supply',
          'const int SENSOR_PIN = A0;',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  int raw = analogRead(SENSOR_PIN);      // 0..1023',
          '  float volts = raw * VREF / 1024.0;',
          '  Serial.print("raw=");',
          '  Serial.print(raw);',
          '  Serial.print("  volts=");',
          '  Serial.println(volts, 3);',
          '  delay(500);',
          '}'
        ])
      },
      {
        title: 'Battery voltage through a 20 kΩ / 10 kΩ divider',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// R1 = 20k from battery + to A1, R2 = 10k from A1 to GND.',
          '// Divider ratio = R2 / (R1 + R2) = 1/3, so up to 15 V maps to 5 V.',
          'const float VREF = 5.0;',
          'const float R1 = 20000.0;',
          'const float R2 = 10000.0;',
          '',
          'void setup() {',
          '  Serial.begin(9600);',
          '}',
          '',
          'void loop() {',
          '  int raw = analogRead(A1);',
          '  float vPin = raw * VREF / 1024.0;',
          '  float vBattery = vPin * (R1 + R2) / R2;',
          '  Serial.print("battery V = ");',
          '  Serial.println(vBattery, 2);',
          '  delay(1000);',
          '}'
        ])
      }
    ],
    mistakes: [
      'Assuming the USB 5 V rail is exactly 5.000 V.',
      'Feeding more than V_ref (or the supply) into an analog pin.',
      'Reading a 3.3 V device’s output with a 5 V reference and expecting 10-bit resolution over the full range.',
      'Using int arithmetic such as raw * 5 / 1024, which truncates to whole volts.'
    ],
    summary: 'Digital inputs compare against thresholds (≥ 0.6·VCC HIGH, ≤ 0.3·VCC LOW on the ATmega328P). The Uno’s 10-bit ADC returns N = V_in · 1024 / V_ref; accuracy is only as good as V_ref.',
    references: [
      { title: 'Arduino Docs – Analog input pins', url: 'https://docs.arduino.cc/learn/microcontrollers/analog-input/' },
      { title: 'Microchip – ATmega328P product page and datasheet', url: 'https://www.microchip.com/en-us/product/atmega328p' }
    ],
    exercises: [
      {
        id: 'ex-elec-adc-1', type: 'numeric',
        prompt: 'An Uno uses V_ref = 5.00 V. What count does the 10-bit ADC return for 1.25 V?',
        answer: 256, tolerance: 0, unit: 'count',
        explanation: 'N = 1.25 × 1024 / 5.00 = 256 exactly.'
      },
      {
        id: 'ex-elec-adc-2', type: 'numeric',
        prompt: 'With V_ref = 5.00 V the ADC reads 700. What voltage does this represent? (Use V = N · V_ref / 1024.)',
        answer: 3.418, tolerance: 0.005, unit: 'V',
        explanation: 'V = 700 × 5.00 / 1024 = 3500 / 1024 = 3.418 V.'
      },
      {
        id: 'ex-elec-adc-3', type: 'numeric',
        prompt: 'What is the size of one ADC step (resolution) for a 10-bit ADC with V_ref = 5.00 V? Answer in mV.',
        answer: 4.883, tolerance: 0.005, unit: 'mV',
        explanation: '5.00 V / 1024 = 0.0048828 V = 4.883 mV.'
      },
      {
        id: 'ex-elec-adc-4', type: 'multi',
        prompt: 'On a 5 V ATmega328P, which input voltages are guaranteed to read as HIGH?',
        options: ['1.2 V', '2.5 V', '3.3 V', '4.8 V'],
        answer: [2, 3],
        explanation: 'HIGH is guaranteed above 0.6 × 5 V = 3.0 V. 3.3 V and 4.8 V qualify; 2.5 V is in the undefined band; 1.2 V is a guaranteed LOW.'
      },
      {
        id: 'ex-elec-adc-5', type: 'mc',
        prompt: 'A float switch that is either open or closed is best described as…',
        options: ['an analog signal', 'a digital signal', 'a PWM signal', 'an ADC'],
        answer: 1,
        explanation: 'It has two states, so it is read with a digital input (usually with a pull-up resistor).'
      }
    ],
    glossary: ['g-analog-signal', 'g-digital-signal', 'g-adc', 'g-vref', 'g-resolution', 'g-logic-threshold']
  };

  /* ------------------------------------------------------------------ */
  var L6 = {
    id: 'ls-elec-breadboard-led',
    slug: 'breadboards-leds-resistors',
    title: 'Breadboards, LEDs and current-limiting resistors',
    minutes: 40,
    prerequisites: ['ls-elec-ohms-law'],
    objectives: [
      'Identify which holes of a solderless breadboard are connected.',
      'Identify LED polarity (anode/cathode).',
      'Calculate and choose a standard current-limiting resistor for an LED.',
      'Read the resistor colour code for common values.'
    ],
    body: j([
      '<h3>The solderless breadboard</h3>',
      '<p>A breadboard holds components and wires without soldering. Inside are spring metal strips:</p>',
      '<ul>',
      '<li>In the main area, each short row of 5 holes (usually labelled a–e or f–j) is connected together.</li>',
      '<li>The central channel separates the two halves; a chip (DIP package) straddles it so each pin gets its own row.</li>',
      '<li>The long <strong>power rails</strong> along the edges are connected lengthwise. On some full-size boards the rails are split in the middle: check with a multimeter in continuity mode.</li>',
      '</ul>',
      '<div class="note">Breadboards are good for low-current experiments. Their contacts are not designed for currents above about 1 A, loose wires are common, and long jumper wires pick up noise. Move to soldered perfboard or a PCB before field deployment.</div>',
      '<h3>LEDs</h3>',
      '<p>An LED is a diode that emits light. It conducts in one direction only:</p>',
      '<ul>',
      '<li><strong>Anode (+)</strong>: usually the longer leg.</li>',
      '<li><strong>Cathode (−)</strong>: usually the shorter leg and the flat side of the plastic rim.</li>',
      '</ul>',
      '<p>Above its <strong>forward voltage</strong> (V<sub>f</sub>) an LED’s current rises extremely fast. Connected directly to 5 V it will draw as much current as the source can deliver, which can destroy the LED or the microcontroller pin. A series resistor sets the current.</p>',
      '<div class="table-wrap"><table>',
      '<tr><th>LED colour (typical 5 mm indicator)</th><th>Typical V<sub>f</sub> at about 20 mA</th></tr>',
      '<tr><td>Red</td><td>1.8–2.2 V</td></tr>',
      '<tr><td>Yellow / green (older types)</td><td>2.0–2.4 V</td></tr>',
      '<tr><td>Blue / white / bright green</td><td>2.8–3.4 V</td></tr>',
      '</table></div>',
      '<p>These are typical ranges only; always look up V<sub>f</sub> and the maximum current in the datasheet of the specific LED you buy.</p>',
      '<h3>Sizing the resistor</h3>',
      '<p>The resistor carries the LED current and has the leftover voltage across it:</p>',
      '<div class="note"><strong>R = (V<sub>supply</sub> − V<sub>f</sub>) / I<sub>LED</sub></strong></div>',
      '<p>Example: 5 V pin, red LED with V<sub>f</sub> = 2.0 V, target 10 mA: R = 3.0 V / 0.010 A = 300 Ω. Resistors come in standard series (E12: 100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820 and their decades). Choose the next <em>higher</em> value, 330 Ω, giving I = 3.0 / 330 ≈ 9.1 mA. Modern LEDs are clearly visible at 2–10 mA, so there is no need to run them at the maximum.</p>',
      '<div class="warning">An Arduino Uno pin (ATmega328P) has an <strong>absolute maximum of 40 mA</strong> and should be kept to about <strong>20 mA</strong> in normal use; there are also limits on the total current through the chip’s supply pins. Drive anything bigger than an indicator LED through a transistor or driver.</div>',
      '<h3>Resistor colour code</h3>',
      '<p>Four-band resistors: digit, digit, multiplier, tolerance. Colours 0–9: black, brown, red, orange, yellow, green, blue, violet, grey, white. Gold tolerance band = ±5 %. So red-red-brown-gold is 22 × 10 = 220 Ω ±5 %, and orange-orange-brown is 330 Ω. When in doubt, measure with a multimeter.</p>'
    ]),
    formulas: [
      {
        id: 'f-led-resistor',
        name: 'LED series resistor',
        expression: 'R = (V_s − V_f) / I_LED',
        variables: [
          { symbol: 'R', meaning: 'series resistor value', unit: 'Ω' },
          { symbol: 'V_s', meaning: 'supply or pin voltage driving the LED', unit: 'V' },
          { symbol: 'V_f', meaning: 'LED forward voltage at I_LED (from its datasheet)', unit: 'V' },
          { symbol: 'I_LED', meaning: 'desired LED current', unit: 'A' }
        ],
        assumptions: ['V_f roughly constant near the chosen current', 'Pin output voltage close to the supply (true only for small currents)', 'Choose the next higher standard value'],
        validity: 'Single LED or a series string (use the sum of V_f). Not for high-power LEDs, which need a constant-current driver.',
        example: '5 V, V_f = 2.0 V, 15 mA: R = 3.0 / 0.015 = 200 Ω; E12 has 220 Ω, giving 3.0 / 220 = 13.6 mA. Resistor power = 3.0 × 0.0136 ≈ 41 mW.'
      }
    ],
    examples: [
      {
        title: 'Blink an external LED on pin 9',
        lang: 'cpp',
        board: 'uno',
        libs: [],
        build: BUILD,
        runnable: false,
        code: code([
          '// Wiring: pin 9 -> 330 ohm resistor -> LED anode (long leg); LED cathode -> GND.',
          '// Current is about (5.0 - 2.0) / 330 = 9 mA for a red LED.',
          'const int LED_PIN = 9;',
          '',
          'void setup() {',
          '  pinMode(LED_PIN, OUTPUT);',
          '}',
          '',
          'void loop() {',
          '  digitalWrite(LED_PIN, HIGH);',
          '  delay(500);',
          '  digitalWrite(LED_PIN, LOW);',
          '  delay(500);',
          '}'
        ])
      }
    ],
    mistakes: [
      'Connecting an LED directly to a pin or a battery without a resistor.',
      'Inserting the LED backwards (it simply stays dark, but this wastes debugging time).',
      'Placing both legs of a component in the same 5-hole row, which shorts it.',
      'Assuming the two halves of a long power rail are connected.',
      'Rounding the resistor value down, which increases the current.'
    ],
    summary: 'Breadboard rows of 5 are connected; rails run lengthwise. An LED needs a series resistor R = (V_s − V_f) / I; round up to a standard value and keep pin current at or below about 20 mA on an Uno.',
    references: [
      { title: 'Arduino Docs – Digital pins', url: 'https://docs.arduino.cc/learn/microcontrollers/digital-pins/' },
      { title: 'Microchip – ATmega328P product page and datasheet', url: 'https://www.microchip.com/en-us/product/atmega328p' }
    ],
    exercises: [
      {
        id: 'ex-elec-led-1', type: 'numeric',
        prompt: 'A red LED (V_f = 2.0 V) should run at 15 mA from a 5 V pin. Calculate the exact resistor value.',
        answer: 200, tolerance: 0.5, unit: 'Ω',
        explanation: 'R = (5.0 − 2.0) V / 0.015 A = 3.0 / 0.015 = 200 Ω.'
      },
      {
        id: 'ex-elec-led-2', type: 'numeric',
        prompt: 'A 3.3 V board drives a red LED (V_f = 2.0 V) at 10 mA. What resistor value is needed (exact, before rounding)?',
        answer: 130, tolerance: 0.5, unit: 'Ω',
        explanation: 'R = (3.3 − 2.0) V / 0.010 A = 1.3 / 0.010 = 130 Ω. Round up to a standard value such as 150 Ω.'
      },
      {
        id: 'ex-elec-led-3', type: 'mc',
        prompt: 'Your calculation gives 300 Ω. Which E12 resistor should you choose?',
        options: ['270 Ω', '330 Ω', '3.3 kΩ', '30 Ω'],
        answer: 1,
        explanation: 'Round up to the next standard value so the current is slightly lower than designed: 330 Ω.'
      },
      {
        id: 'ex-elec-led-4', type: 'short',
        prompt: 'Which LED leg is normally the longer one: anode or cathode?',
        accept: ['anode', 'the anode', 'anode (+)', '+'],
        explanation: 'The longer leg is the anode (+); the cathode (−) is shorter and is next to the flat on the rim.'
      },
      {
        id: 'ex-elec-led-5', type: 'fill',
        prompt: 'On an ATmega328P the absolute maximum current per I/O pin is ___ mA.',
        accept: ['40', '40 ma', '40ma'],
        explanation: 'The ATmega328P datasheet lists 40 mA per I/O pin as an absolute maximum rating; about 20 mA is the sensible working limit.'
      }
    ],
    glossary: ['g-breadboard', 'g-led', 'g-forward-voltage', 'g-current-limiting-resistor', 'g-e-series']
  };

  /* ------------------------------------------------------------------ */
  var L7 = {
    id: 'ls-elec-safe-prototyping',
    slug: 'safe-low-voltage-prototyping',
    title: 'Safe low-voltage prototyping',
    minutes: 35,
    prerequisites: ['ls-elec-power-energy'],
    objectives: [
      'Explain why a short circuit on a low-voltage battery is still dangerous.',
      'Place and size a fuse for a battery-powered prototype.',
      'Follow safe handling rules for lithium-ion and lithium-polymer cells.',
      'State the course rule on mains voltage.'
    ],
    body: j([
      '<div class="danger"><strong>Never work on mains voltage</strong> (100–240 V AC) in this course or its projects. Mains can kill. Use only certified, enclosed power supplies (“wall adapters”) whose low-voltage DC output you connect to your circuit, and never open them. If a project seems to need mains switching (a pump, a heater), use a certified ready-made product installed by a qualified electrician.</div>',
      '<h3>Why low voltage is not automatically safe</h3>',
      '<p>Below about 50 V DC the shock risk to dry skin is low, but the <strong>fire and burn risk</strong> depends on <em>current</em>, and batteries can deliver huge currents. A short circuit is a path with almost no resistance across the source. The current is limited only by the battery’s internal resistance and the wires.</p>',
      '<p>Example: a lithium-ion cell at 4.2 V with about 0.05 Ω internal resistance, shorted by a 0.02 Ω wire: I = 4.2 / (0.05 + 0.02) = 60 A. That makes thin wires glow, melts breadboard contacts and can burn fingers, rings and watch straps.</p>',
      '<h3>Fuses</h3>',
      '<ul>',
      '<li>Put the fuse in the <strong>positive lead, as close to the battery as possible</strong>, so it protects all the wiring after it.</li>',
      '<li>Rate it <strong>above the normal maximum current</strong> (including motor start-up) but <strong>below what the smallest wire can carry</strong>.</li>',
      '<li>Resettable PTC fuses (“polyfuses”) are convenient but slow; they protect against sustained overloads more than against instant shorts. The Arduino Uno R3 has a resettable fuse on its USB supply to protect the computer port.</li>',
      '</ul>',
      '<h3>Lithium batteries</h3>',
      '<div class="danger"><strong>Lithium-ion and LiPo cells can catch fire or vent violently</strong> if shorted, overcharged, over-discharged, punctured, crushed or charged when below freezing. A burning lithium cell is very hard to extinguish.<ul>',
      '<li>Use cells with a protection circuit (BMS) or a protected battery pack; never solder directly to bare cells.</li>',
      '<li>Charge only with a charger made for that chemistry (constant current / constant voltage, typically 4.2 V per cell for common Li-ion; check the cell datasheet).</li>',
      '<li>Do not charge below 0 °C or leave charging unattended; charge on a non-flammable surface.</li>',
      '<li>Stop using a cell that is swollen, dented, hot or smells sweet/solvent-like, and dispose of it at a battery collection point.</li>',
      '<li>Tape or cap exposed terminals; carry loose cells in a case, never in a pocket with keys or coins.</li>',
      '</ul></div>',
      '<h3>A safe bench routine</h3>',
      '<ol>',
      '<li>Wire everything with the power disconnected.</li>',
      '<li>Check polarity and look for accidental shorts between rails before powering up.</li>',
      '<li>Power first from a current-limited bench supply (set limit to a little above expected current) or from USB.</li>',
      '<li>Touch-test: after a few seconds, carefully check that no part is hot. Remove power at once if anything smells or smokes.</li>',
      '<li>Only then move to battery power, with a fuse.</li>',
      '</ol>',
      '<div class="warning">Motors, pumps and solenoids create voltage spikes when switched off. Use a flyback diode across inductive loads and never drive them directly from a microcontroller pin.</div>',
      '<p>The circuits in this course are educational examples, not certified designs. For anything left unattended in a field or greenhouse, add proper enclosure, strain relief, fusing and have it checked by someone qualified.</p>'
    ]),
    examples: [
      {
        title: 'Choosing a fuse for a small rover',
        lang: 'text',
        runnable: false,
        code: code([
          'Battery: 2S Li-ion pack, 7.4 V nominal (8.4 V full), protected',
          'Normal current: 1.2 A driving, up to 1.5 A on motor start',
          'Thinnest wire: rated 5 A',
          '',
          'Fuse must be:  > 1.5 A  (no nuisance blowing)',
          '               < 5 A    (protects the thinnest wire)',
          '',
          'Choose: 2 A or 3 A fuse, in the + lead right next to the battery.'
        ])
      }
    ],
    mistakes: [
      'Placing the fuse far from the battery so the wire before it is unprotected.',
      'Choosing a fuse larger than the wire rating “so it never blows”.',
      'Charging lithium cells with an unsuitable charger or leaving them unattended.',
      'Assuming 5 V or 12 V cannot cause burns or fires.',
      'Opening wall adapters or experimenting with mains wiring.'
    ],
    summary: 'Low voltage reduces shock risk but not fire risk: short-circuit current can reach tens of amperes. Fuse the + lead close to the battery, between the normal current and the wire rating; treat lithium cells with care; never work on mains.',
    references: [
      { title: 'Arduino Docs – Arduino Uno Rev3', url: 'https://docs.arduino.cc/hardware/uno-rev3/' }
    ],
    exercises: [
      {
        id: 'ex-elec-safe-1', type: 'numeric',
        prompt: 'A 4.2 V lithium cell with 0.05 Ω internal resistance is shorted by a wire of 0.02 Ω. Estimate the short-circuit current.',
        answer: 60, tolerance: 0.5, unit: 'A',
        explanation: 'I = V / (R_internal + R_wire) = 4.2 V / (0.05 + 0.02) Ω = 4.2 / 0.07 = 60 A.'
      },
      {
        id: 'ex-elec-safe-2', type: 'mc',
        prompt: 'Where should the main fuse of a battery-powered prototype go?',
        options: ['In the ground lead at the load end', 'In the positive lead as close to the battery as possible', 'Anywhere, position does not matter', 'Between the Arduino’s 5 V pin and the sensor'],
        answer: 1,
        explanation: 'Close to the battery, in the + lead, so every wire after it is protected against a short.'
      },
      {
        id: 'ex-elec-safe-3', type: 'multi',
        prompt: 'Which practices are correct for lithium-ion cells?',
        options: ['Use a charger designed for the chemistry', 'Charge in a freezing shed in winter to keep them cool', 'Retire swollen cells', 'Carry loose cells in a pocket with coins', 'Use a protected pack or a BMS'],
        answer: [0, 2, 4],
        explanation: 'Charging below 0 °C damages cells and can cause internal shorts; loose cells with coins can short. The other three are correct.'
      },
      {
        id: 'ex-elec-safe-4', type: 'mc',
        prompt: 'A circuit normally draws up to 1.5 A and its thinnest wire is rated 5 A. Which fuse fits best?',
        options: ['1 A', '3 A', '10 A', '20 A'],
        answer: 1,
        explanation: '3 A is above the normal 1.5 A maximum and below the 5 A wire rating. 1 A would blow in normal use; 10 A and 20 A would not protect the wire.'
      }
    ],
    glossary: ['g-short-circuit', 'g-fuse', 'g-internal-resistance', 'g-lithium-ion', 'g-bms', 'g-flyback-diode']
  };

  AR.courses.push({
    id: 'crs-electricity',
    slug: 'electricity-foundations',
    title: 'Electricity Foundations for Robot Builders',
    subject: 'electrical',
    level: 'beginner',
    hours: 5,
    summary: 'The electrical basics every agricultural robot builder needs: voltage, current, resistance, power and batteries, dividers, ADCs, LEDs on a breadboard and safe low-voltage practice.',
    prerequisites: [],
    revision: '1.0.0',
    updated: '2026-12-14',
    license: 'CC BY 4.0 (original content)',
    review: { status: 'draft', reviewer: null, date: null },
    safetyCritical: true,
    modules: [
      { title: 'Core quantities', lessons: [L1, L2, L3] },
      { title: 'Circuits and signals', lessons: [L4, L5, L6] },
      { title: 'Working safely', lessons: [L7] }
    ]
  });
})();
