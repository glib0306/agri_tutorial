/* Glossary terms for the bioenergy, mechanical, agriculture and mathematics courses. Original content, CC BY 4.0. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.glossary = AR.glossary || {};
  var G = AR.glossary;
  function def(id, term, definition, related) { G[id] = { term: term, definition: definition, related: related || [] }; }

  // Energy and bioenergy
  def('g-power', 'Power', 'Rate at which energy is transferred or converted, in watts (1 W = 1 J/s). Practical unit: kW.', ['g-kilowatt-hour', 'g-efficiency']);
  def('g-kilowatt-hour', 'Kilowatt-hour (kWh)', 'Energy delivered by 1 kW for 1 hour: 1 kWh = 3.6 MJ exactly.', ['g-power']);
  def('g-efficiency', 'Efficiency (η)', 'Useful output energy or power divided by input; dimensionless, between 0 and 1. Efficiencies of stages in series multiply.', ['g-sankey', 'g-power']);
  def('g-sankey', 'Sankey diagram', 'Flow diagram in which arrow widths are proportional to energy (or mass) flows, showing where every unit of input goes.', ['g-efficiency']);
  def('g-lhv', 'Lower heating value (LHV)', 'Heat released by complete combustion of a fuel when the water formed stays as vapour. Methane: about 35.8 MJ/m³ at 0 °C and 101.325 kPa.', ['g-methane', 'g-normal-cubic-metre']);
  def('g-normal-cubic-metre', 'Normal cubic metre (Nm³)', 'A cubic metre of gas at a stated reference state, in this course 0 °C and 101.325 kPa. Always state the reference conditions.', ['g-lhv']);
  def('g-parasitic-load', 'Parasitic load', 'Power consumed by a plant’s own auxiliaries (pumps, mixers, heating, controls), which reduces the net output.', ['g-efficiency']);
  def('g-biogas', 'Biogas', 'Gas produced by anaerobic digestion, typically about 50–70 % methane and 30–50 % carbon dioxide with traces of hydrogen sulfide and water vapour.', ['g-anaerobic-digestion', 'g-methane', 'g-h2s']);
  def('g-methane', 'Methane (CH₄)', 'The combustible main component of biogas and natural gas. Flammable in air between about 5 and 15 % by volume.', ['g-biogas', 'g-lel']);
  def('g-anaerobic-digestion', 'Anaerobic digestion', 'Microbial breakdown of organic matter without oxygen through hydrolysis, acidogenesis, acetogenesis and methanogenesis, producing biogas and digestate.', ['g-biogas', 'g-hrt', 'g-digestate']);
  def('g-hrt', 'Hydraulic retention time (HRT)', 'Average time liquid stays in a reactor: working volume divided by daily feed flow.', ['g-anaerobic-digestion']);
  def('g-volatile-solids', 'Volatile solids (VS)', 'The part of the dry matter that burns off at about 550 °C; a measure of organic matter used to express biogas yields.', ['g-anaerobic-digestion']);
  def('g-digestate', 'Digestate', 'Material remaining after anaerobic digestion; usually used as fertiliser.', ['g-anaerobic-digestion']);
  def('g-chp', 'Combined heat and power (CHP)', 'Generation of electricity and useful heat from the same fuel, for example a biogas engine-generator with heat recovery.', ['g-efficiency', 'g-biogas']);
  def('g-lel', 'Lower explosive limit (LEL)', 'Lowest concentration of a flammable gas in air that can ignite. Methane: about 5 % vol (some standards 4.4 %). Detectors often read in % LEL.', ['g-methane']);
  def('g-h2s', 'Hydrogen sulfide (H₂S)', 'Highly toxic gas found in biogas and manure stores. Smells of rotten eggs at low levels but deadens the sense of smell at around 100 ppm.', ['g-biogas', 'g-confined-space']);
  def('g-confined-space', 'Confined space', 'An enclosed or partly enclosed space not designed for continuous occupancy, where dangerous gases or lack of oxygen can occur (tanks, pits, digesters). Entry requires a permit, gas testing and a rescue plan.', ['g-h2s']);
  def('g-flame-arrestor', 'Flame arrestor', 'Device in a gas line that quenches a flame front so it cannot travel back to the gas storage.', ['g-biogas']);
  def('g-mfc', 'Microbial fuel cell (MFC)', 'Electrochemical cell in which bacteria oxidise organic matter at the anode and pass electrons through an external circuit to the cathode.', ['g-anode', 'g-cathode', 'g-power-density', 'g-pmfc']);
  def('g-pmfc', 'Plant microbial fuel cell (PMFC)', 'Microbial fuel cell whose anode is in the root zone of living plants, using root exudates as fuel. Power of the order of 0.1 W/m² of growth area at best.', ['g-mfc']);
  def('g-power-density', 'Power density', 'Power per unit electrode or ground area (W/m²) or per unit volume (W/m³). Always check which area it refers to.', ['g-mfc', 'g-pmfc']);
  def('g-anode', 'Anode', 'Electrode where oxidation happens and electrons are released into the external circuit (in an MFC, where bacteria deliver electrons).', ['g-cathode', 'g-mfc']);
  def('g-cathode', 'Cathode', 'Electrode where reduction happens; in an MFC, electrons, protons and oxygen usually form water here.', ['g-anode', 'g-mfc']);
  def('g-hectare', 'Hectare (ha)', 'Area of 10 000 m² (100 m × 100 m).', []);

  // Mechanical
  def('g-force', 'Force', 'A push or pull that can change an object’s motion, in newtons (1 N = 1 kg·m/s²).', ['g-mass', 'g-weight', 'g-torque']);
  def('g-mass', 'Mass', 'Amount of matter in a body, in kilograms; independent of location.', ['g-weight', 'g-force']);
  def('g-weight', 'Weight', 'Gravitational force on a mass: W = m · g, in newtons.', ['g-mass', 'g-force']);
  def('g-torque', 'Torque', 'Turning effect of a force about an axis: τ = F · r · sin θ, in N·m.', ['g-moment', 'g-force']);
  def('g-moment', 'Moment', 'Turning effect of a force about a point; in structures, the bending moment inside a beam. Unit N·m.', ['g-torque', 'g-bending-stress']);
  def('g-angular-velocity', 'Angular velocity (ω)', 'Rate of rotation in radians per second; ω = n · 2π / 60 for n in rpm.', ['g-torque']);
  def('g-gear-ratio', 'Gear ratio', 'Ratio of input speed to output speed of a gear train. A reduction divides speed and multiplies torque (minus losses).', ['g-torque', 'g-angular-velocity']);
  def('g-stall-torque', 'Stall torque', 'Torque at which a motor stops turning at a given voltage; it draws stall current there. Often an extrapolated datasheet value.', ['g-no-load-speed', 'g-torque']);
  def('g-no-load-speed', 'No-load speed', 'Speed of a motor running with no external load at rated voltage.', ['g-stall-torque']);
  def('g-bending-stress', 'Bending stress', 'Normal stress in a beam caused by a bending moment; maximum at the surface: σ = M / Z.', ['g-section-modulus', 'g-moment', 'g-yield-strength']);
  def('g-section-modulus', 'Section modulus (Z)', 'Geometric property linking bending moment to maximum stress; for a rectangle Z = b · h² / 6.', ['g-bending-stress']);
  def('g-yield-strength', 'Yield strength', 'Stress at which a material begins to deform permanently. Example: S235 structural steel, minimum 235 MPa for thin sections.', ['g-bending-stress']);

  // Agriculture
  def('g-gravimetric-water-content', 'Gravimetric water content', 'Mass of water divided by mass of dry soil (kg/kg).', ['g-volumetric-water-content', 'g-bulk-density']);
  def('g-volumetric-water-content', 'Volumetric water content (θv)', 'Volume of water divided by total soil volume (m³/m³); θv = w · ρb / ρw.', ['g-gravimetric-water-content', 'g-field-capacity']);
  def('g-bulk-density', 'Dry bulk density', 'Mass of oven-dry soil divided by its total (undisturbed) volume, typically about 1.1–1.7 g/cm³ for mineral soils.', ['g-volumetric-water-content']);
  def('g-field-capacity', 'Field capacity', 'Water content left in soil after free drainage of excess water, about 2–3 days after saturation.', ['g-wilting-point', 'g-paw']);
  def('g-wilting-point', 'Permanent wilting point', 'Soil water content below which plants cannot extract water and wilt permanently.', ['g-field-capacity', 'g-paw']);
  def('g-paw', 'Plant-available water', 'Water held between field capacity and permanent wilting point; over the root zone it is the total available water, TAW = 1000 (θFC − θWP) Zr in mm.', ['g-field-capacity', 'g-wilting-point']);
  def('g-capacitive-sensor', 'Capacitive soil moisture sensor', 'Sensor whose capacitance rises with soil permittivity, which depends mainly on water content. Needs soil-specific calibration.', ['g-calibration', 'g-volumetric-water-content']);
  def('g-et0', 'Reference evapotranspiration (ET0)', 'Evapotranspiration of a hypothetical well-watered reference grass, computed from weather data by the FAO Penman–Monteith method (FAO-56), in mm/day.', ['g-kc', 'g-etc']);
  def('g-kc', 'Crop coefficient (Kc)', 'Ratio of a crop’s evapotranspiration to ET0 under standard conditions; varies with crop and growth stage.', ['g-et0', 'g-etc']);
  def('g-etc', 'Crop evapotranspiration (ETc)', 'Water use of a crop under standard conditions: ETc = Kc · ET0, in mm/day.', ['g-et0', 'g-kc']);
  def('g-application-efficiency', 'Application efficiency', 'Fraction of applied irrigation water that is stored in the root zone and available to the crop.', ['g-etc']);
  def('g-emitter', 'Emitter (dripper)', 'Device that releases water at a controlled low flow (for example 2 L/h) in drip irrigation.', ['g-irrigation-zone']);
  def('g-irrigation-zone', 'Irrigation zone', 'Part of an irrigation system that is switched on and off together by one valve.', ['g-emitter']);

  // Mathematics
  def('g-si-units', 'SI units', 'The International System of Units: seven base units (m, kg, s, A, K, mol, cd) and units derived from them.', ['g-si-prefix']);
  def('g-si-prefix', 'SI prefix', 'Symbol that multiplies a unit by a power of ten, such as k (10³), m (10⁻³) and µ (10⁻⁶).', ['g-si-units']);
  def('g-dimensional-analysis', 'Dimensional analysis', 'Checking that both sides of an equation have the same units or dimensions, and using units to guide conversions.', ['g-si-units']);
  def('g-significant-figures', 'Significant figures', 'Digits of a number that carry meaningful precision, excluding leading zeros.', []);
  def('g-calibration', 'Calibration', 'Establishing the relationship between an instrument’s raw output and the true value of the quantity, using reference measurements.', ['g-least-squares', 'g-r-squared']);
  def('g-least-squares', 'Least squares', 'Fitting method that chooses model parameters to minimise the sum of squared residuals.', ['g-r-squared', 'g-calibration']);
  def('g-r-squared', 'Coefficient of determination (R²)', 'Fraction of the variance of y explained by the fit: R² = 1 − SSres/SStot.', ['g-least-squares']);
})();
