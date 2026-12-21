/* AgroRobot Academy — AgriMaker Academy master equipment catalog (ACA-CAT-001 v1.0).
   Equipment IDs, names, purposes, measurement principles, component families and development levels
   (B1–B4) keep the catalog's wording. The measurement targets, channel designs, mechanical notes and
   publication statuses are written for this site: they are design targets, not measured specifications,
   and every equipment page says so. */
(function () {
  'use strict';
  var A = window.AR.aca, LIST = [];
  /* Eq(id, name, school key, category, archetype, level, fields) */
  function Eq(id, title, school, cat, arch, level, o) {
    o = o || {};
    o.id = id; o.title = title; o.school = school; o.cat = cat; o.arch = arch; o.level = level;
    o.slug = id.toLowerCase();
    o.n = LIST.length + 1;
    o.ch = o.ch || [];
    LIST.push(o);
    return o;
  }

  /* ============================================================ 01 SOIL (ACA-SCH-001) */
  Eq('ACA-SOIL-001', 'Soil pH Meter', 'soil', 'METER', 'electrode', 'B2–B3', {
    purpose: 'Measure soil acidity and alkalinity.',
    principle: 'Electrochemical measurement using a suitable pH electrode and a high-impedance measurement circuit.',
    params: [['Soil pH', 'pH', '3 to 10', '0.01', '±0.1 against buffers'], ['Sample temperature', '°C', '0 to 50', '0.06', '±0.5']],
    comp: ['pH electrode', 'High-impedance analog front end', 'Temperature sensor', 'ADC', 'Microcontroller', 'Display', 'Protective enclosure'],
    adv: ['Automatic temperature compensation where appropriate', 'Calibration reminders', 'Measurement logging', 'Several soil measurement methods'],
    ch: [['ph', 'pH electrode', 'an', 'Through a high-impedance buffer board; electrode on a BNC socket'],
      ['temp', 'Sample temperature', 'ow', 'Probe in the same suspension, for the slope correction']],
    mech: 'A bench stand that holds the electrode at a fixed depth in a beaker, plus a field probe guard. The electrode must never take the weight of the cable.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-002', 'Soil EC Meter', 'soil', 'METER', 'conductivity', 'B2–B3', {
    purpose: 'Measure soil electrical conductivity.',
    principle: 'Electrical conductivity measurement using an appropriate probe and excitation method.',
    params: [['Conductivity', 'µS/cm', '50 to 20 000', '1', '±5 % of reading'], ['Sample temperature', '°C', '0 to 50', '0.06', '±0.5']],
    comp: ['Conductivity probe', 'Signal conditioning circuit', 'ADC', 'Temperature sensor', 'Microcontroller'],
    ch: [['ec', 'Conductivity cell', 'ads', 'AC excitation, rectified and read differentially so electrode offsets cancel'],
      ['temp', 'Solution temperature', 'ow', 'Needed for the correction to 25 °C; without it the reading means nothing']],
    mech: 'A four-electrode cell in a printed body with fixed electrode spacing, because the cell constant depends on that spacing.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-003', 'Soil Moisture Meter', 'soil', 'SENSOR', 'capacitive', 'B1–B3', {
    purpose: 'Estimate soil water content.',
    principle: 'Capacitive, dielectric or TDR-based measurement.',
    params: [['Volumetric water content', '% v/v', '0 to 50', '0.1', '±3 after a soil-specific calibration'], ['Soil temperature', '°C', '-10 to 60', '0.06', '±0.5']],
    comp: ['Capacitive or dielectric sensor', 'ADC', 'Temperature sensor', 'Microcontroller', 'Display'],
    adv: ['Multi-depth measurement', 'Soil-specific calibration', 'Data logging', 'Wireless local gateway'],
    ch: [['vwc1', 'Capacitive probe, 10 cm', 'an', 'Analog output; the curve is fitted per soil, not taken from the data sheet'],
      ['vwc2', 'Capacitive probe, 30 cm', 'an', 'Second depth, same calibration procedure'],
      ['temp', 'Soil temperature', 'ow', 'Probe at the shallow depth, for the temperature coefficient']],
    mech: 'An access tube or a push-fit insertion guide so each probe sits at a repeatable depth with no air gap along its face.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-004', 'Soil Temperature Meter', 'soil', 'METER', 'thermal', 'B1–B2', {
    purpose: 'Measure soil temperature at defined depths.',
    principle: 'Thermistor, RTD or digital temperature sensor.',
    params: [['Soil temperature', '°C', '-10 to 60', '0.06', '±0.3 after an ice-point check']],
    comp: ['Temperature probe', 'Signal conditioning', 'Microcontroller', 'Display'],
    ch: [['t05', 'Soil temperature, 5 cm', 'ow', 'Stainless probe, addressed by its own ROM code'],
      ['t15', 'Soil temperature, 15 cm', 'ow', 'Same bus, second address'],
      ['t30', 'Soil temperature, 30 cm', 'ow', 'Same bus, third address']],
    mech: 'A single insertion rod carrying three probes at marked depths, so the profile is measured in one hole.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-005', 'Soil NPK Analyzer', 'soil', 'ANALYZER', 'electrode', 'B3–B4', {
    purpose: 'Estimate soil nutrient concentrations.',
    principle: 'Laboratory chemical analysis, ion-selective electrode methods for selected ions, validated colorimetric analysis, or spectroscopic methods where appropriate.',
    params: [['Nitrate-N (as NO₃⁻ in extract)', 'mg/L', '1 to 1000', '0.1', 'Method-dependent; must be stated per method'], ['Extract temperature', '°C', '0 to 50', '0.06', '±0.5']],
    comp: ['Sample preparation equipment', 'Reagents where required', 'Measurement cells', 'Optical or electrochemical sensor', 'Reference materials', 'Calibration system'],
    ch: [['ise', 'Nitrate ion-selective electrode', 'an', 'High-impedance buffer, same front end as pH'],
      ['temp', 'Extract temperature', 'ow', 'For the Nernst slope correction']],
    mech: 'An extraction and filtration station: fixed soil-to-extractant ratio, timed shaking, and a measuring cell that holds a repeatable sample volume.',
    note: 'The catalog states this plainly and so does this page: a low-cost electrical probe must not be presented as a scientifically validated direct NPK analyzer without method-specific evidence. What is buildable here is a nitrate ion-selective measurement on an extract, validated against a laboratory, and that is what it is called.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-SOIL-006', 'Soil Penetrometer', 'soil', 'METER', 'loadcell', 'B2–B3', {
    purpose: 'Measure soil penetration resistance.',
    principle: 'A standard cone is pushed into the soil at a controlled rate while force and depth are recorded; force divided by cone base area is the cone index.',
    params: [['Cone index', 'MPa', '0 to 5', '0.01', '±5 % of reading'], ['Depth', 'mm', '0 to 600', '1', '±5 mm']],
    comp: ['Penetration cone', 'Load cell', 'Position or depth sensor', 'Signal conditioning', 'Data logger'],
    ch: [['force', 'Load cell, 500 N', 'hx', 'Inline with the cone shaft; calibrated against reference masses'],
      ['depth', 'Depth encoder or ultrasonic reference', 'us', 'Distance to a ground plate gives the insertion depth'],
      ['temp', 'Electronics temperature', 'ow', 'Zero drift of the amplifier is temperature dependent']],
    mech: 'A stiff shaft with the standard cone angle, a handle with a level indicator, and a frame that keeps the push vertical. Any flexure in the frame appears as depth error.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-007', 'Soil Bulk Density Measurement System', 'soil', 'SYSTEM', 'loadcell', 'B2–B3', {
    purpose: 'Determine soil bulk density.',
    principle: 'Known-volume soil sampling and mass measurement: a core of measured volume is taken, dried and weighed.',
    params: [['Bulk density', 'g/cm³', '0.8 to 2.0', '0.01', '±0.03'], ['Dry mass', 'g', '0 to 2000', '0.1', '±0.2']],
    comp: ['Soil sampling cylinder', 'Precision balance', 'Drying equipment', 'Sample containers'],
    ch: [['mass', 'Balance platform', 'hx', '2 kg single-point cell; tare recorded with every sample'],
      ['oven', 'Oven temperature', 'ow', 'Confirms the 105 °C drying condition for the record']],
    mech: 'A core sampler of accurately known internal volume, a driving head that does not compress the core, and an extractor that removes it intact.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-008', 'Soil Infiltration Measurement System', 'soil', 'SYSTEM', 'pressure', 'B1–B2', {
    purpose: 'Measure how fast water enters the soil.',
    principle: 'Water infiltration is measured over time: the fall of a water level in a ring of known area gives the infiltration rate.',
    params: [['Water level', 'mm', '0 to 300', '1', '±2 mm'], ['Infiltration rate', 'mm/h', '0 to 500', '0.1', 'Derived from level and time']],
    comp: ['Infiltration ring', 'Water reservoir', 'Level measurement', 'Timer', 'Data logger'],
    ch: [['level', 'Water level in the ring', 'us', 'Ultrasonic sensor above the water, fixed on a bridge across the ring'],
      ['temp', 'Water temperature', 'ow', 'Viscosity changes with temperature, and so does infiltration']],
    mech: 'A double ring driven to a marked depth without disturbing the surface, with a splash plate so the first pour does not seal the soil.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-009', 'Soil Salinity Mapping System', 'soil', 'SYSTEM', 'conductivity', 'B3', {
    purpose: 'Map soil salinity across a field.',
    principle: 'Soil electrical conductivity measurement combined with GNSS, so every conductivity reading carries a position.',
    params: [['Bulk conductivity', 'mS/m', '1 to 1000', '0.1', '±5 % of reading'], ['Position', 'm', 'Field extent', '0.01', 'Fix-type dependent; stated per record']],
    comp: ['EC sensor', 'GNSS receiver', 'Data logger', 'Mapping software'],
    ch: [['ec', 'Conductivity array', 'ads', 'Four-electrode array on a sled, read differentially'],
      ['gnss', 'GNSS receiver', 'uart:nmea', 'NMEA at 9600 baud; fix type stored with every reading'],
      ['temp', 'Soil temperature', 'ow', 'For the correction to 25 °C']],
    mech: 'A towed sled that keeps the electrode array at a constant depth and spacing over rough ground, with the antenna directly above a known offset point.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-SOIL-010', 'Soil Sampling and Preparation Station', 'soil', 'LAB', 'mech', 'B2–B3', {
    purpose: 'Take, dry, sieve, weigh and label soil samples so that every later measurement means something.',
    principle: 'Controlled sample handling: fixed sampling pattern and depth, controlled drying, standard sieve apertures and recorded identity.',
    params: [['Drying temperature', '°C', '30 to 110', '0.5', '±2 across the working volume'], ['Sample mass', 'g', '0 to 2000', '0.1', '±0.2']],
    comp: ['Sampling tools', 'Sieves', 'Drying equipment', 'Precision balance', 'Sample containers', 'Labeling system'],
    ch: [['t_oven', 'Oven working temperature', 'ow', 'Mapped at several positions, not one'],
      ['mass', 'Balance platform', 'hx', 'Tare and raw count recorded with every sample'],
      ['heat', 'Heater contactor', 'dout', 'Switched through a relay with an independent over-temperature cut-out in series']],
    mech: 'A bench with separate wet and dry sides, a drying oven on a mapped shelf, nested sieves and a labelling station. Cross-contamination between samples is the failure this layout exists to prevent.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 02 WEATHER (ACA-SCH-002) */
  Eq('ACA-WEATHER-001', 'Agricultural Weather Station', 'weather', 'SYSTEM', 'hygro', 'B2–B3', {
    purpose: 'Record the weather above the crop: temperature, humidity, wind, rainfall, pressure and solar radiation.',
    principle: 'A set of exposed sensors read by one logger, with each measurement made where the standard exposure requires it.',
    params: [['Air temperature', '°C', '-30 to 60', '0.06', '±0.3 in a ventilated shield'], ['Relative humidity', '% RH', '0 to 100', '0.1', '±3'], ['Wind speed', 'm/s', '0.5 to 50', '0.1', '±0.3 or 3 %'], ['Rainfall', 'mm', '0 to 300/h', '0.2', '±4 % at moderate rates'], ['Irradiance', 'W/m²', '0 to 1400', '1', '±5 % against a reference']],
    comp: ['Environmental sensors', 'Weatherproof enclosure', 'Data logger', 'Solar power option', 'GNSS or clock', 'Local communication gateway'],
    ch: [['rh', 'Humidity sensor', 'an', 'In the radiation shield, with its own temperature in the same air'],
      ['tair', 'Air temperature', 'ow', 'Ventilated shield at the standard height'],
      ['wind', 'Cup anemometer', 'pulse', 'One pulse per revolution, counted on an interrupt'],
      ['rain', 'Tipping bucket', 'pulse', 'Debounced in firmware: bounce reads as rain'],
      ['sun', 'Pyranometer', 'ads', 'Millivolt thermopile output, differential input'],
      ['vane', 'Wind direction vane', 'an', 'Potentiometer or Hall encoder, read as an angle']],
    mech: 'A mast with the anemometer clear of obstructions, the shield at standard height, the rain gauge level and away from splash, and the pyranometer levelled and clear of the horizon.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-002', 'Digital Rain Gauge', 'weather', 'SENSOR', 'pulse', 'B1–B2', {
    purpose: 'Measure rainfall depth and rate.',
    principle: 'Tipping-bucket or weighing measurement: each tip is a fixed volume over a known collector area.',
    params: [['Rainfall', 'mm', '0 to 300/h', '0.2', '±4 % at moderate rates, worse in heavy rain'], ['Rate', 'mm/h', '0 to 300', '0.2', 'Derived from tip times']],
    comp: ['Collection funnel', 'Tipping mechanism or weighing cell', 'Pulse sensor', 'Data logger'],
    ch: [['rain', 'Tipping bucket reed contact', 'pulse', 'Interrupt-counted with a 50 ms debounce; each tip is one volume'],
      ['tilt', 'Level check switch', 'din', 'A gauge out of level measures the wrong volume per tip']],
    mech: 'A printed bucket assembly on a low-friction pivot with adjustable stops, a collector of accurately known area, and a mesh to keep insects out.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-003', 'Anemometer', 'weather', 'SENSOR', 'pulse', 'B1–B3', {
    purpose: 'Measure wind speed.',
    principle: 'Cup, propeller or ultrasonic wind measurement; the cup type gives a rotation rate proportional to wind speed above a starting threshold.',
    params: [['Wind speed', 'm/s', '0.5 to 50', '0.1', '±0.3 or 3 % of reading'], ['Gust (3 s mean)', 'm/s', '0.5 to 60', '0.1', 'Derived from the pulse train']],
    comp: ['Mechanical or ultrasonic sensor', 'Signal conditioning', 'Microcontroller'],
    ch: [['wind', 'Cup rotation sensor', 'pulse', 'Reed or Hall pulse per revolution; the constant comes from a comparison, not a guess']],
    mech: 'Printed cups on a balanced hub running in sealed bearings, with the whole assembly removable from the mast for the seasonal bearing check.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-004', 'Wind Direction Meter', 'weather', 'SENSOR', 'pulse', 'B1–B2', {
    purpose: 'Measure wind direction.',
    principle: 'A directional vane with an angular position sensor, or an ultrasonic measurement with no moving parts.',
    params: [['Wind direction', '° from true north', '0 to 359', '1', '±5 after alignment']],
    comp: ['Vane', 'Angular position sensor', 'Signal conditioning', 'Microcontroller'],
    ch: [['vane', 'Vane position', 'an', 'Continuous-rotation potentiometer or magnetic encoder output'],
      ['north', 'North reference switch', 'din', 'Confirms the alignment mark has not moved']],
    mech: 'A balanced vane with its pivot in sealed bearings and a physical north mark on the mast. Alignment to true north, not magnetic north, is the part everyone gets wrong.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-005', 'Pyranometer', 'weather', 'SENSOR', 'radiation', 'B3–B4', {
    purpose: 'Measure solar irradiance on a horizontal surface.',
    principle: 'Solar radiation measurement using an appropriate thermopile or photovoltaic sensor design.',
    params: [['Irradiance', 'W/m²', '0 to 1400', '1', '±5 % against a reference instrument']],
    comp: ['Radiation detector', 'Signal conditioning', 'Temperature compensation where needed', 'Reference calibration'],
    ch: [['irr', 'Thermopile output', 'ads', 'Tens of microvolts per W/m²: differential input, gain set for the full range'],
      ['tbody', 'Body temperature', 'ow', 'For the temperature correction of the thermopile sensitivity']],
    mech: 'A levelled mount with a bubble level, a dome or diffuser that can be cleaned without removal, and a desiccant chamber that can be inspected.',
    note: 'A home-made photodiode head is a useful teaching instrument but not a pyranometer. It can only be reported as irradiance after a comparison against a calibrated instrument under the same sky, and the comparison is part of the result.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-WEATHER-006', 'PAR Meter', 'weather', 'METER', 'radiation', 'B2–B3', {
    purpose: 'Measure photosynthetically active radiation.',
    principle: 'A filtered photodiode shaped to respond equally to photons between 400 and 700 nm, giving photosynthetic photon flux density.',
    params: [['PPFD', 'µmol m⁻² s⁻¹', '0 to 2500', '1', '±5 % against a reference quantum sensor']],
    comp: ['Quantum sensor', 'Optical filter', 'Signal conditioning', 'Data logger'],
    ch: [['par', 'Quantum sensor output', 'ads', 'Photodiode current through a transimpedance stage, read differentially'],
      ['tbody', 'Sensor temperature', 'ow', 'Photodiode responsivity drifts with temperature']],
    mech: 'A cosine-corrected diffuser head on a levelled arm, with a cap for the dark reading and a bracket that repeats its position exactly.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-007', 'Leaf Wetness Meter', 'weather', 'SENSOR', 'capacitive', 'B1–B2', {
    purpose: 'Detect how long leaf surfaces stay wet, which is what disease models need.',
    principle: 'Electrical or capacitive sensing of water on a surface that mimics a leaf.',
    params: [['Wetness index', 'relative', '0 to 100', '0.1', 'Threshold-based; state the threshold used'], ['Wet duration', 'min', '0 to 1440', '1', '±1 sample interval']],
    comp: ['Wetness sensing surface', 'Signal conditioning', 'Microcontroller', 'Data logger'],
    ch: [['wet', 'Wetness grid', 'an', 'Capacitive grid; a resistive grid corrodes and drifts within a season'],
      ['tleaf', 'Surface temperature', 'ow', 'Condensation depends on the surface being below dew point']],
    mech: 'A flat sensing plate mounted at the canopy angle used by the disease model being followed, painted the same way each time: the paint changes the reading.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-008', 'Atmospheric Pressure Meter', 'weather', 'SENSOR', 'pressure', 'B1–B2', {
    purpose: 'Measure barometric pressure.',
    principle: 'A MEMS pressure sensing element, read as an absolute pressure.',
    params: [['Absolute pressure', 'hPa', '300 to 1100', '0.1', '±1'], ['Sensor temperature', '°C', '-20 to 60', '0.06', '±0.5']],
    comp: ['MEMS pressure sensor', 'Microcontroller', 'Display or logger'],
    ch: [['pabs', 'Pressure sensing element', 'an', 'Analog output module; the digital variant needs a register map from the data sheet'],
      ['temp', 'Sensor temperature', 'ow', 'Pressure elements have a temperature coefficient']],
    mech: 'A vented enclosure with a baffle, so wind gusts across the vent do not appear as pressure changes.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-009', 'Evapotranspiration Monitoring System', 'weather', 'SYSTEM', 'radiation', 'B3', {
    purpose: 'Estimate reference evapotranspiration for irrigation scheduling.',
    principle: 'Calculate reference evapotranspiration from meteorological measurements using a documented model, stating which model and which inputs.',
    params: [['Reference ET', 'mm/day', '0 to 15', '0.01', 'Depends entirely on the input measurements; state them'], ['Net radiation term', 'MJ m⁻² day⁻¹', '0 to 35', '0.01', 'Derived']],
    comp: ['Weather station', 'Radiation measurement', 'Temperature and humidity sensors', 'Wind sensor', 'Calculation software'],
    ch: [['irr', 'Pyranometer', 'ads', 'The radiation term dominates the result'],
      ['tair', 'Air temperature', 'ow', 'Ventilated shield'],
      ['rh', 'Relative humidity', 'an', 'Same air as the temperature sensor'],
      ['wind', 'Wind speed at 2 m', 'pulse', 'The model expects a stated measurement height; correct it if yours differs']],
    mech: 'Nothing new is built: this is the weather station with a stated exposure and a calculation. The engineering is in documenting the inputs well enough that the output can be audited.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WEATHER-010', 'Weather Data Logger', 'weather', 'GATEWAY', 'gateway', 'B1–B2', {
    purpose: 'Read, timestamp and store weather measurements without a network.',
    principle: 'A microcontroller polls its sensors on a fixed schedule, writes each sample with a timestamp, and keeps the data when the power fails.',
    params: [['Sample interval', 's', '1 to 3600', '1', 'Set in firmware; recorded with the data'], ['Clock drift', 's/day', '0 to 5', '1', '±2 with a temperature-compensated module']],
    comp: ['Microcontroller', 'Sensor interfaces', 'Storage', 'Clock', 'Power management', 'Local communication'],
    ch: [['tair', 'Air temperature', 'ow', 'Representative channel for the logger exercise'],
      ['rh', 'Humidity', 'an', 'Representative analog channel'],
      ['rain', 'Rain gauge', 'pulse', 'Must keep counting while the rest of the logger sleeps'],
      ['hb', 'Heartbeat output', 'dout', 'A light that proves the loop is still running']],
    mech: 'A sealed enclosure with cable glands sized for the cables actually used, a removable card, and a battery holder that can be changed without tools in the field.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 03 PLANT (ACA-SCH-003) */
  Eq('ACA-PLANT-001', 'Chlorophyll Meter', 'plant', 'METER', 'optical-abs', 'B2–B3', {
    purpose: 'Estimate leaf chlorophyll content without destroying the leaf.',
    principle: 'Optical transmittance or reflectance at selected wavelengths: chlorophyll absorbs red strongly and near-infrared hardly at all, so the ratio of the two is an index of chlorophyll.',
    params: [['Chlorophyll index', 'index units', '0 to 60', '0.1', 'Index only; convert by your own calibration against extraction'], ['Leaf temperature', '°C', '0 to 50', '0.06', '±0.5']],
    comp: ['Light sources', 'Photodetectors', 'Optical holder', 'Signal conditioning', 'Microcontroller'],
    ch: [['red', 'Red channel photodiode', 'ads', 'Measured with the red LED on, then with both off for the dark value'],
      ['nir', 'Near-infrared channel photodiode', 'ads', 'Same detector, second LED, so detector differences cancel'],
      ['red_led', 'Red LED drive', 'dout', 'Constant-current driver, switched for the measurement only'],
      ['nir_led', 'Near-infrared LED drive', 'dout', 'Same arrangement'],
      ['tleaf', 'Clamp temperature', 'ow', 'LED output and detector response both move with temperature']],
    mech: 'A sprung clamp that closes on the leaf with a repeatable force and excludes ambient light, with the LEDs and the detector facing each other across a fixed gap.',
    note: 'The published calibration of commercial meters of this type is a relationship between an index and an extraction result, not a direct concentration measurement. The same applies here, and the page says so.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-002', 'Leaf Area Meter', 'plant', 'CAMERA', 'imaging', 'B1–B2', {
    purpose: 'Measure the area of detached or attached leaves.',
    principle: 'Image segmentation or optical scanning against a known scale.',
    params: [['Leaf area', 'cm²', '1 to 500', '0.01', '±2 % with a verified scale reference'], ['Pixel size', 'mm/px', '0.05 to 0.5', '0.001', 'Measured from the calibration target']],
    comp: ['Camera or scanner', 'Scale reference', 'Image processing software'],
    ch: [['cam', 'Overhead camera', 'pi', 'Fixed height above a backlit plate; the Pi does the acquisition and the measurement'],
      ['light', 'Backlight', 'dout', 'Switched by the Pi so each image has identical illumination']],
    mech: 'A rigid frame holding the camera at a fixed, recorded height over a matt blue or black plate, with a printed scale target permanently in one corner of the field of view.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-003', 'Plant Height Meter', 'plant', 'METER', 'imaging', 'B1–B2', {
    purpose: 'Measure plant or canopy height.',
    principle: 'Ultrasonic, laser distance or calibrated image measurement from a known reference plane.',
    params: [['Plant height', 'mm', '50 to 2500', '1', '±10 mm on a firm canopy'], ['Reference distance', 'mm', '0 to 4000', '1', '±5 mm']],
    comp: ['Distance sensor or camera', 'Reference plane', 'Microcontroller', 'Data logger'],
    ch: [['dist', 'Ultrasonic distance sensor', 'us', 'Height is the fixed mounting height minus the measured distance'],
      ['tair', 'Air temperature', 'ow', 'The speed of sound changes with temperature: without this the distance is wrong by about 0.17 % per °C']],
    mech: 'A boom at a measured height with the sensor pointing straight down, and a ground plate to verify the reference distance at the start of each session.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-004', 'Stem Diameter Meter', 'plant', 'METER', 'loadcell', 'B1–B3', {
    purpose: 'Measure stem or trunk diameter, and its change over time.',
    principle: 'Digital caliper, optical measurement, or a dendrometer that converts a small displacement into an electrical signal.',
    params: [['Stem diameter', 'mm', '2 to 200', '0.01', '±0.05 for the dendrometer, ±0.2 by caliper'], ['Daily change', 'µm', '-500 to 500', '1', 'Derived; only meaningful with a temperature record']],
    comp: ['Displacement sensor or caliper', 'Mounting frame', 'Signal conditioning', 'Data logger'],
    ch: [['disp', 'Displacement sensor', 'ads', 'Strain-gauge or potentiometric displacement element, read differentially'],
      ['tstem', 'Stem temperature', 'ow', 'Thermal expansion of the plant and of the frame is of the same order as the growth being measured']],
    mech: 'A frame of a low-expansion material clamped so it cannot slip, pressing on the stem with a spring force light enough not to restrict it. Frame expansion is the dominant error.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-005', 'Photosynthesis Analyzer', 'plant', 'ANALYZER', 'gas', 'B4', {
    purpose: 'Measure the gas exchange of a leaf, and from it photosynthesis and transpiration.',
    principle: 'Gas exchange measurement: the change in carbon dioxide and water vapour concentration across a leaf chamber at a known flow rate gives the assimilation and transpiration rates.',
    params: [['CO₂ differential', 'ppm', '-200 to 200', '0.1', 'Requires matched analysers; the differential is the measurement'], ['Flow rate', 'µmol/s', '100 to 1000', '1', '±2 %'], ['Leaf temperature', '°C', '5 to 45', '0.06', '±0.3']],
    comp: ['Controlled leaf chamber', 'CO2 analyzer', 'Water vapour measurement', 'Gas flow measurement', 'Environmental controls'],
    ch: [['co2in', 'Reference CO₂ analyser', 'uart:ndir', 'Incoming air; both analysers must be matched before every run'],
      ['co2out', 'Sample CO₂ analyser', 'uart:ndir', 'Air leaving the chamber'],
      ['flow', 'Mass flow meter', 'an', 'The assimilation rate is proportional to flow, so flow error is measurement error'],
      ['tleaf', 'Leaf temperature', 'ow', 'Thermocouple or fine probe in contact with the underside'],
      ['par', 'Chamber PAR sensor', 'ads', 'Light inside the chamber, not outside it']],
    mech: 'A sealed chamber with a gasket that does not crush the leaf, a mixing fan, and a light source whose output is measured inside the chamber. Leaks are the usual cause of nonsense results.',
    note: 'This is a B4 laboratory instrument in the catalog and it is treated as one here: the page is a design study and a specification exercise. Matching two analysers and proving the chamber gas-tight is beyond a workshop build.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-PLANT-006', 'NDVI Crop Sensor', 'plant', 'SENSOR', 'optical-abs', 'B2–B3', {
    purpose: 'Measure a vegetation index over a crop canopy.',
    principle: 'Near-infrared and red reflectance measurement: healthy canopy reflects near-infrared strongly and red weakly, and the normalised difference of the two is the index.',
    params: [['Vegetation index', 'dimensionless', '-1 to 1', '0.001', 'Index, not a biological quantity; state the bands used'], ['Red reflectance', 'relative', '0 to 1', '0.001', 'Relative to a white reference panel']],
    comp: ['Red optical channel', 'NIR optical channel', 'Photodetectors', 'Signal conditioning', 'Mounting system'],
    ch: [['red_dn', 'Red channel, downwelling', 'ads', 'Upward-facing detector measures the incident light'],
      ['red_up', 'Red channel, reflected', 'ads', 'Downward-facing detector measures the canopy'],
      ['nir_dn', 'Near-infrared, downwelling', 'ads', 'Incident near-infrared'],
      ['nir_up', 'Near-infrared, reflected', 'ads', 'Reflected near-infrared'],
      ['tbody', 'Head temperature', 'ow', 'Detector drift with temperature']],
    mech: 'A boom head holding the four filtered detectors at a fixed view angle, with the upward pair cosine-corrected and both pairs matched by the white-panel reference.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-007', 'Plant Growth Monitoring System', 'plant', 'SYSTEM', 'imaging', 'B2–B3', {
    purpose: 'Follow height, stem diameter, leaf count and growth rate on the same plants over time.',
    principle: 'Repeated, geometrically identical measurements: the same camera position, the same lighting and the same scale reference at every visit.',
    params: [['Plant height', 'mm', '50 to 2000', '1', '±10 mm'], ['Growth rate', 'mm/day', '0 to 100', '0.1', 'Derived; limited by the repeatability between visits']],
    comp: ['Cameras', 'Distance sensors', 'Data logger', 'Image processing software'],
    ch: [['cam', 'Fixed camera', 'pi', 'Same frame every time; a shifted camera is a false growth signal'],
      ['dist', 'Canopy distance sensor', 'us', 'Independent height check on the camera result'],
      ['tair', 'Air temperature', 'ow', 'Growth is temperature driven: without it the series cannot be interpreted'],
      ['light', 'Measurement light', 'dout', 'Switched for each capture so illumination is identical']],
    mech: 'A fixed gantry or wall mount with locating pins so the camera returns to the same place exactly, plus a permanent scale target in the frame.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-008', 'Leaf Color Analyzer', 'plant', 'CAMERA', 'imaging', 'B1–B3', {
    purpose: 'Measure leaf colour consistently enough to compare plants and dates.',
    principle: 'Calibrated optical colour measurement: images taken under controlled light and corrected against a colour reference target.',
    params: [['Colour coordinates', 'L*a*b*', 'Full gamut', '0.1', '±2 ΔE against the reference chart'], ['Green index', 'dimensionless', '0 to 1', '0.001', 'Derived from corrected channels']],
    comp: ['Camera', 'Controlled lighting', 'Colour reference target', 'Image processing software'],
    ch: [['cam', 'Camera in a light box', 'pi', 'Fixed exposure and white balance: automatic settings destroy colour measurement'],
      ['light', 'Measurement lamps', 'dout', 'Switched together; mixed daylight makes the result meaningless'],
      ['tbox', 'Light box temperature', 'ow', 'LED colour shifts as the box warms up']],
    mech: 'A closed light box with matt interior, diffuse illumination from two sides, a sample stage and a permanently mounted colour chart.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-009', 'Root Imaging System', 'plant', 'CAMERA', 'imaging', 'B2–B3', {
    purpose: 'See and measure roots without destroying the plant.',
    principle: 'Optical imaging of roots at a transparent surface: a rhizotron window or a transparent growth container, imaged on a schedule.',
    params: [['Root length in view', 'mm', '1 to 1000', '0.1', 'Depends on the scale calibration and the segmentation'], ['Pixel size', 'mm/px', '0.02 to 0.2', '0.001', 'From the calibration target']],
    comp: ['Camera or scanner', 'Transparent growth system', 'Controlled lighting', 'Image processing software'],
    ch: [['cam', 'Window camera', 'pi', 'Same position each session, verified against the target in frame'],
      ['light', 'Window illumination', 'dout', 'Roots are light sensitive: the window stays dark except during capture'],
      ['tsoil', 'Substrate temperature', 'ow', 'Root growth rate is strongly temperature dependent']],
    mech: 'A rhizotron box with a flat, scratch-free transparent face at a slight angle so roots grow against it, with a light-tight cover that is only removed for the image.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-PLANT-010', 'Plant Stress Monitoring System', 'plant', 'SYSTEM', 'imaging', 'B3–B4', {
    purpose: 'Detect water or heat stress before it is visible.',
    principle: 'Combined thermal, optical and environmental measurement: canopy temperature above air temperature indicates closed stomata, but only once radiation and humidity are known.',
    params: [['Canopy minus air temperature', '°C', '-10 to 15', '0.1', '±0.5 with a calibrated thermal sensor'], ['Vapour pressure deficit', 'kPa', '0 to 6', '0.01', 'Derived from temperature and humidity']],
    comp: ['Thermal sensor or camera', 'Optical sensors', 'Air temperature and humidity sensors', 'Data logger'],
    ch: [['tcanopy', 'Infrared canopy thermometer', 'an', 'Non-contact sensor with a stated field of view; emissivity assumption must be recorded'],
      ['tair', 'Air temperature', 'ow', 'In a ventilated shield at canopy height'],
      ['rh', 'Relative humidity', 'an', 'Same air mass as the temperature sensor'],
      ['irr', 'Solar irradiance', 'ads', 'The stress index is only comparable at similar radiation levels']],
    mech: 'A mast arm pointing the infrared sensor at the canopy at a fixed angle and distance, shaded so the sensor body is not heated by the sun it is measuring under.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 04 WATER (ACA-SCH-004) */
  Eq('ACA-WATER-001', 'Water pH Meter', 'water', 'METER', 'electrode', 'B1–B2', {
    purpose: 'Measure the pH of irrigation water or a nutrient solution.',
    principle: 'Electrochemical measurement with a glass electrode and a high-impedance measurement circuit.',
    params: [['pH', 'pH', '2 to 12', '0.01', '±0.05 against buffers'], ['Water temperature', '°C', '0 to 50', '0.06', '±0.3']],
    comp: ['pH electrode', 'High-impedance measurement circuit', 'Temperature sensor', 'Calibration system'],
    ch: [['ph', 'pH electrode', 'an', 'Buffer amplifier; the electrode sees only the amplifier input'],
      ['temp', 'Water temperature', 'ow', 'In the same water, for the slope correction']],
    mech: 'An in-line tee or a flow cell that keeps the electrode wetted and bubble-free, with a bypass so the electrode can be removed for calibration without draining the line.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-002', 'Water EC Meter', 'water', 'METER', 'conductivity', 'B1–B2', {
    purpose: 'Measure the electrical conductivity of water or nutrient solution.',
    principle: 'Conductivity measurement with a suitable electrode geometry, AC excitation and temperature correction.',
    params: [['Conductivity', 'µS/cm', '10 to 20 000', '1', '±2 % of reading after calibration'], ['Water temperature', '°C', '0 to 50', '0.06', '±0.3']],
    comp: ['Conductivity cell', 'AC excitation and signal conditioning', 'ADC', 'Temperature sensor'],
    ch: [['ec', 'Conductivity cell', 'ads', 'Square-wave excitation, synchronous reading, differential input'],
      ['temp', 'Water temperature', 'ow', 'Mandatory: 1.9 % per °C is far larger than the measurement accuracy']],
    mech: 'A flow cell of fixed geometry with the electrodes recessed out of the main flow so bubbles do not sit on them.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-003', 'Dissolved Oxygen Meter', 'water', 'METER', 'optical-abs', 'B2–B4', {
    purpose: 'Measure dissolved oxygen in water.',
    principle: 'Electrochemical or optical dissolved oxygen measurement; the optical method measures the quenching of a luminescent dye by oxygen, which consumes no oxygen and needs no membrane.',
    params: [['Dissolved oxygen', 'mg/L', '0 to 20', '0.01', '±0.2 after a two-point calibration'], ['Saturation', '%', '0 to 200', '0.1', 'Derived from temperature and pressure'], ['Water temperature', '°C', '0 to 45', '0.06', '±0.3']],
    comp: ['Optical or electrochemical sensor', 'Signal conditioning', 'Temperature sensor', 'Calibration equipment'],
    ch: [['do', 'Dissolved oxygen sensor', 'an', 'Optical module output, or the amplified current of an electrochemical cell'],
      ['temp', 'Water temperature', 'ow', 'Oxygen solubility is strongly temperature dependent; a reading without it is not a measurement'],
      ['pabs', 'Barometric pressure', 'an', 'Saturation depends on the atmospheric pressure at the time']],
    mech: 'A probe guard that lets water flow past the sensing face, and a calibration cup for the water-saturated-air point.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-004', 'Turbidity Meter', 'water', 'METER', 'optical-abs', 'B2–B3', {
    purpose: 'Measure the cloudiness of water.',
    principle: 'Optical scattering or attenuation: light scattered at 90° from a beam is measured, which is what the nephelometric unit is defined on.',
    params: [['Turbidity', 'NTU', '0 to 1000', '0.1', '±5 % against formazin standards'], ['Water temperature', '°C', '0 to 45', '0.06', '±0.5']],
    comp: ['Light source', 'Photodetector', 'Sample chamber', 'Optical shielding'],
    ch: [['scat', 'Scattered light detector at 90°', 'ads', 'The nephelometric measurement'],
      ['trans', 'Transmitted light detector', 'ads', 'Ratio to the transmitted beam corrects for lamp ageing and colour'],
      ['led', 'Source LED drive', 'dout', 'Constant current, switched for a dark reading between samples'],
      ['temp', 'Sample temperature', 'ow', 'Detector and LED both drift with temperature']],
    mech: 'A light-tight sample chamber taking a standard cuvette or vial in a repeatable orientation, with matt black baffles so no light reaches the detector except by scattering.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-005', 'Digital Water Flow Meter', 'water', 'METER', 'pulse', 'B1–B3', {
    purpose: 'Measure irrigation flow rate and total volume.',
    principle: 'Turbine, electromagnetic, ultrasonic or other suitable flow measurement; the turbine type produces pulses proportional to volume.',
    params: [['Flow rate', 'L/min', '1 to 120', '0.1', '±3 % of reading in the rated range'], ['Total volume', 'L', '0 to 10⁶', '0.01', 'Accumulated from pulses']],
    comp: ['Flow sensor', 'Pulse conditioning', 'Microcontroller', 'Display or logger'],
    ch: [['flow', 'Turbine pulse output', 'pulse', 'Pulses per litre from a volumetric comparison, not from the box'],
      ['press', 'Line pressure', 'an', '4–20 mA transmitter through a 250 Ω resistor; pressure explains most flow anomalies'],
      ['temp', 'Water temperature', 'ow', 'Viscosity affects the turbine constant at low flow']],
    mech: 'Straight pipe runs upstream and downstream as the sensor requires, unions so the meter can be removed for the volumetric check, and a filter upstream.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-006', 'Water Pressure Meter', 'water', 'METER', 'pressure', 'B1–B2', {
    purpose: 'Measure pressure in an irrigation line.',
    principle: 'A piezoresistive pressure transducer, read as a current loop or a ratiometric voltage.',
    params: [['Gauge pressure', 'bar', '0 to 10', '0.01', '±1 % of full scale'], ['Sensor temperature', '°C', '-10 to 70', '0.06', '±0.5']],
    comp: ['Pressure transducer', 'Signal conditioning', 'Microcontroller', 'Display'],
    ch: [['press', 'Pressure transmitter', 'an', '4–20 mA into 250 Ω gives 1–5 V; a broken wire reads 0 mA and is detectable'],
      ['temp', 'Body temperature', 'ow', 'Zero drift of the transducer is temperature dependent']],
    mech: 'A tee with an isolation valve and a snubber, so the sensor can be removed under pressure safely and pressure spikes do not reach the diaphragm.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-007', 'Water Level Meter', 'water', 'METER', 'pressure', 'B1–B3', {
    purpose: 'Measure the level in a tank, channel or well.',
    principle: 'Ultrasonic, pressure-based, float or radar measurement; submerged pressure gives level through p = ρgh.',
    params: [['Level', 'mm', '0 to 5000', '1', '±0.5 % of range'], ['Volume', 'L', 'Tank dependent', '1', 'Derived from a measured tank profile']],
    comp: ['Level sensor', 'Signal conditioning', 'Microcontroller', 'Logger'],
    ch: [['level', 'Submersible level transmitter', 'an', '4–20 mA; the vent tube must stay dry or the reading follows the weather'],
      ['echo', 'Ultrasonic level sensor', 'us', 'Independent non-contact check from above'],
      ['temp', 'Water temperature', 'ow', 'Density and the speed of sound both depend on it']],
    mech: 'A stilling well for the pressure sensor and a clear sight line for the ultrasonic head, with a dip point for the manual reference reading.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-008', 'Water Temperature Meter', 'water', 'METER', 'thermal', 'B1', {
    purpose: 'Measure water temperature.',
    principle: 'Thermistor, RTD or digital sensor in a sealed probe.',
    params: [['Water temperature', '°C', '-5 to 60', '0.06', '±0.3 after an ice-point check']],
    comp: ['Sealed temperature probe', 'Microcontroller', 'Display or logger'],
    ch: [['temp', 'Water temperature probe', 'ow', 'Stainless sheath; the first project in the water school and the reference channel for the rest']],
    mech: 'A sealed probe in a tee or a weighted sleeve, with the cable supported so the seal never takes a pull.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-009', 'Multiparameter Water Analyzer', 'water', 'ANALYZER', 'electrode', 'B3–B4', {
    purpose: 'Measure pH, conductivity, temperature and dissolved oxygen in one instrument.',
    principle: 'Several sensing elements in one flow cell, each with its own front end, sharing one logger and one calibration record.',
    params: [['pH', 'pH', '2 to 12', '0.01', '±0.05'], ['Conductivity', 'µS/cm', '10 to 20 000', '1', '±2 % of reading'], ['Dissolved oxygen', 'mg/L', '0 to 20', '0.01', '±0.2'], ['Temperature', '°C', '0 to 50', '0.06', '±0.3']],
    comp: ['pH electrode', 'Conductivity cell', 'Dissolved oxygen sensor', 'Temperature sensor', 'Multi-channel front end', 'Logger'],
    ch: [['ph', 'pH electrode', 'an', 'High-impedance buffer, physically separated from the EC excitation'],
      ['ec', 'Conductivity cell', 'ads', 'Excitation must be gated so it does not corrupt the pH reading'],
      ['do', 'Dissolved oxygen sensor', 'an', 'Optical module'],
      ['temp', 'Water temperature', 'ow', 'Shared by all three corrections'],
      ['flow', 'Sample flow switch', 'din', 'No flow means the readings are of stale water, and the record should say so']],
    mech: 'A flow cell with the sensors in series in a defined order, bubble traps, and a sampling pump or a gravity feed that gives a stated flow rate.',
    note: 'The instrument that matters here is the interference between channels. Conductivity excitation couples into the pH input through the water itself, which is why the firmware gates them.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-WATER-010', 'Irrigation Monitoring System', 'water', 'SYSTEM', 'gateway', 'B2–B3', {
    purpose: 'Record what an irrigation system actually delivered, zone by zone.',
    principle: 'Flow, pressure, soil moisture and valve state logged together, so delivered volume can be compared with intended volume.',
    params: [['Zone volume', 'L', '0 to 10⁵', '1', 'From the flow meter constant'], ['Line pressure', 'bar', '0 to 10', '0.01', '±1 % of full scale'], ['Soil water content', '% v/v', '0 to 50', '0.1', '±3 after calibration']],
    comp: ['Flow sensors', 'Pressure sensors', 'Soil moisture sensors', 'Valve status monitoring', 'Data logger'],
    ch: [['flow', 'Zone flow meter', 'pulse', 'Volume per zone is the measurement everything else explains'],
      ['press', 'Line pressure', 'an', 'A pressure drop with flow unchanged means a leak downstream'],
      ['vwc', 'Soil moisture probe', 'an', 'In the root zone of the same block'],
      ['valve', 'Valve position feedback', 'din', 'Commanded state is not measured state'],
      ['temp', 'Water temperature', 'ow', 'Needed by the flow and moisture corrections']],
    mech: 'A manifold cabinet with the meters accessible for removal, cable glands below the electronics, and every sensor labelled with the zone it belongs to.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 05 GRAIN (ACA-SCH-005) */
  Eq('ACA-GRAIN-001', 'Grain Moisture Meter', 'grain', 'METER', 'capacitive', 'B2–B3', {
    purpose: 'Measure the moisture content of harvested grain, which decides whether it stores safely.',
    principle: 'Capacitance, resistance or another validated moisture measurement method; the capacitance type reads the permittivity of a cell filled with grain.',
    params: [['Moisture content', '% wet basis', '8 to 30', '0.1', '±0.5 against the oven method, per grain type'], ['Grain temperature', '°C', '0 to 45', '0.06', '±0.5']],
    comp: ['Measurement cell', 'Capacitance or impedance front end', 'Temperature sensor', 'Microcontroller', 'Display'],
    ch: [['cap', 'Grain cell capacitance', 'an', 'Oscillator frequency or charge-transfer output; linearised per grain type'],
      ['temp', 'Grain temperature', 'ow', 'Permittivity is temperature dependent, so the correction is part of the method'],
      ['full', 'Cell full switch', 'din', 'A partly filled cell reads low, which is the most common user error']],
    mech: 'A cell of fixed volume with a strike-off and a bottom release, so every sample has the same bulk density. Filling repeatability is the dominant error, not the electronics.',
    note: 'The calibration is per grain species and per variety group. A single curve for all grains is the usual reason a cheap meter disagrees with the intake test.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GRAIN-002', 'Grain Weighing System', 'grain', 'SYSTEM', 'loadcell', 'B1–B2', {
    purpose: 'Weigh grain samples, bags or small batches.',
    principle: 'Strain-gauge load cells with a 24-bit amplifier, calibrated against reference masses.',
    params: [['Mass', 'kg', '0 to 50', '0.001', '±0.01 after calibration'], ['Repeatability', 'g', '0 to 10', '0.1', '±2 over ten loadings']],
    comp: ['Load cells', 'Load cell amplifier', 'ADC', 'Mechanical platform'],
    ch: [['mass', 'Platform load cell', 'hx', '24-bit amplifier at 10 SPS; raw counts logged with the calibration'],
      ['temp', 'Amplifier temperature', 'ow', 'Zero drift with temperature is the main error between tares']],
    mech: 'A flat platform on a single-point cell sized for the platform, with overload stops so a dropped bag does not bend the cell.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GRAIN-003', 'Grain Size Analyzer', 'grain', 'CAMERA', 'imaging', 'B2–B3', {
    purpose: 'Measure the length, width and size distribution of a grain sample.',
    principle: 'Optical imaging and dimensional analysis of grains spread in a single layer against a contrasting background.',
    params: [['Kernel length', 'mm', '2 to 15', '0.01', '±0.1 against calipers'], ['Kernel width', 'mm', '1 to 8', '0.01', '±0.1'], ['Kernels per image', 'count', '0 to 500', '1', 'Touching kernels must be separated or excluded']],
    comp: ['Camera', 'Controlled lighting', 'Sample tray', 'Scale reference', 'Image processing software'],
    ch: [['cam', 'Overhead camera', 'pi', 'Fixed height; a gauge block in the frame verifies the scale in every image'],
      ['light', 'Diffuse illumination', 'dout', 'Shadowless light; a shadow is measured as part of the kernel']],
    mech: 'A sample tray with a shallow lip and a matt contrasting surface, a spreading tool, and a camera on a fixed column with the working distance marked.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GRAIN-004', 'Grain Color Analyzer', 'grain', 'CAMERA', 'imaging', 'B2–B3', {
    purpose: 'Measure grain colour for grading and for detecting damage or staining.',
    principle: 'Calibrated optical colour measurement under controlled illumination, corrected against a reference chart.',
    params: [['Colour coordinates', 'L*a*b*', 'Full gamut', '0.1', '±2 ΔE against the chart'], ['Dark kernel fraction', '%', '0 to 100', '0.1', 'Threshold-based; the threshold is part of the method']],
    comp: ['Camera', 'Controlled lighting', 'Colour reference target', 'Sample stage'],
    ch: [['cam', 'Light-box camera', 'pi', 'Fixed exposure and white balance, raw capture where possible'],
      ['light', 'Measurement lamps', 'dout', 'Warm-up time before capture; LED colour shifts while heating'],
      ['tbox', 'Box temperature', 'ow', 'Records the warm-up state with each image']],
    mech: 'A closed light box with a matt grey interior, diffuse side lighting, a sample well of fixed depth and a permanently mounted colour chart.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GRAIN-005', 'Grain Protein Analyzer', 'grain', 'ANALYZER', 'ai', 'B4', {
    purpose: 'Estimate the protein content of a grain sample.',
    principle: 'Validated spectroscopy or laboratory analytical methods: near-infrared spectra are related to reference protein values by a chemometric model.',
    params: [['Protein content', '% dry basis', '7 to 18', '0.1', 'Model dependent: report standard error of prediction, not accuracy'], ['Spectral range', 'nm', '900 to 1700', '1', 'Instrument dependent']],
    comp: ['NIR spectrometer', 'Sample presentation cell', 'Reference samples', 'Chemometric model', 'Calibration transfer procedure'],
    ch: [['spec', 'Spectrometer', 'uart:modbus', 'A commercial module read over its documented protocol; the spectrum is the measurement'],
      ['temp', 'Sample temperature', 'ow', 'Water absorption bands shift with temperature']],
    mech: 'A sample cell with a fixed path and a repeatable fill, a reference standard holder, and a light-tight enclosure.',
    note: 'A B4 instrument in the catalog, and a design study here. The hard part is not the optics but the reference data set: a protein model needs dozens of samples measured by the Kjeldahl or Dumas method before it says anything. The relevant validation statistics are discussed in the metrology school.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-GRAIN-006', 'Grain Bulk Density Measurement System', 'grain', 'SYSTEM', 'loadcell', 'B1–B2', {
    purpose: 'Measure test weight, the mass of grain per unit volume used in nearly every grading standard.',
    principle: 'Known-volume mass measurement with a standard filling procedure.',
    params: [['Test weight', 'kg/hL', '50 to 85', '0.1', '±0.5 with a standard filling procedure'], ['Sample mass', 'g', '0 to 1000', '0.1', '±0.2']],
    comp: ['Measuring vessel of known volume', 'Filling funnel', 'Strike-off', 'Balance'],
    ch: [['mass', 'Balance', 'hx', 'Tare the empty vessel and record both counts'],
      ['temp', 'Room temperature', 'ow', 'Recorded with the result; grain moisture changes with ambient humidity']],
    mech: 'A vessel of certified volume, a funnel at a fixed drop height and a strike-off blade. Changing the drop height changes the answer, which is why the procedure is part of the specification.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GRAIN-007', 'Grain Foreign Material Detector', 'grain', 'CAMERA', 'ai', 'B2–B3', {
    purpose: 'Find and quantify material other than grain in a sample.',
    principle: 'Image processing and optical classification of a thin, spread sample layer.',
    params: [['Foreign material', '% by count', '0 to 20', '0.1', 'Validated against hand separation of the same samples'], ['Detection rate', '%', '0 to 100', '0.1', 'Report recall and precision separately, not one accuracy figure']],
    comp: ['Camera', 'Controlled lighting', 'Sample tray', 'Classification software', 'Reference hand-separated samples'],
    ch: [['cam', 'Inspection camera', 'pi', 'Same geometry as the size analyzer so the two can share calibration targets'],
      ['light', 'Inspection lighting', 'dout', 'Fixed illumination; shadows read as dark foreign bodies']],
    mech: 'The same tray and column as the grain size analyzer, so one rig serves both exercises.',
    note: 'A classifier is validated against hand separation of the same samples, split by sample rather than at random, and reported with recall and precision. "95 % accurate" on a sample with 2 % foreign material means almost nothing.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GRAIN-008', 'Grain Quality Sorting Machine', 'grain', 'MACHINE', 'ai', 'B3–B4', {
    purpose: 'Separate grain into streams by measured quality.',
    principle: 'A conveyor presents separated kernels to a camera, a classifier decides, and an actuator diverts each kernel.',
    params: [['Throughput', 'kernels/s', '1 to 50', '1', 'Limited by the actuator, not the camera'], ['Sorting accuracy', '%', '0 to 100', '0.1', 'Measured by recovering and re-inspecting both streams'], ['Actuator delay', 'ms', '1 to 100', '1', 'Must be measured, not assumed']],
    comp: ['Camera', 'Lighting', 'Conveyor', 'Classification software', 'Sorting actuator'],
    ch: [['cam', 'Line camera', 'pi', 'Triggered by the conveyor so each kernel is imaged once'],
      ['enc', 'Conveyor encoder', 'pulse', 'Position, not time, drives the ejector: belt speed varies'],
      ['eject', 'Ejector solenoid', 'dout', 'Fired a measured number of encoder counts after the decision'],
      ['estop', 'Emergency stop loop', 'din', 'Monitored; the stop itself is hard-wired, never through software']],
    mech: 'A vibratory feeder and a belt that separates kernels into a single file, a guarded nip point, and a hard-wired emergency stop that removes power from the drive.',
    note: 'This is the first machine in the catalog with moving parts that can injure. Guarding and a hard-wired stop are not optional extras here; they are the design.',
    status: 'REQUIREMENTS_DEFINED'
  });

  /* ============================================================ 06 FRUIT (ACA-SCH-006) */
  Eq('ACA-FRUIT-001', 'Digital Brix Meter', 'fruit', 'METER', 'optical-abs', 'B1–B3', {
    purpose: 'Measure the soluble solids content of fruit juice, reported as degrees Brix.',
    principle: 'Refractometry: the critical angle at a prism–sample boundary changes with refractive index, which tracks dissolved sugar.',
    params: [['Soluble solids', '°Brix', '0 to 32', '0.1', '±0.2 against sucrose standards'], ['Sample temperature', '°C', '5 to 40', '0.06', '±0.3, used for the correction to 20 °C']],
    comp: ['Optical prism', 'Optical detector array', 'Temperature sensor', 'Calibration references'],
    ch: [['edge', 'Shadow-edge detector array', 'ads', 'Position of the critical-angle edge on a linear detector'],
      ['led', 'Source LED', 'dout', 'Single wavelength: refractive index is wavelength dependent'],
      ['temp', 'Prism temperature', 'ow', 'Brix is reported at 20 °C, so this correction is mandatory']],
    mech: 'A prism in a thermally massive block with a sample well and a cover that excludes ambient light, and a drain channel so the well can be rinsed between samples.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-FRUIT-002', 'Fruit Firmness Tester', 'fruit', 'METER', 'loadcell', 'B2–B3', {
    purpose: 'Measure fruit firmness, the standard maturity and storage measurement.',
    principle: 'Force and displacement measurement: a probe of standard diameter is pressed into the flesh at a controlled rate and the peak force is recorded.',
    params: [['Peak force', 'N', '0 to 150', '0.05', '±1 % of full scale'], ['Penetration depth', 'mm', '0 to 20', '0.01', '±0.1'], ['Probe rate', 'mm/s', '1 to 20', '0.1', 'Must be constant: the result depends on it']],
    comp: ['Load cell', 'Standard probe', 'Mechanical frame', 'Position measurement', 'Data logger'],
    ch: [['force', 'Load cell, 200 N', 'hx', 'Peak force and the whole force–displacement curve are both recorded'],
      ['pos', 'Probe position', 'ads', 'Linear potentiometer or encoder; depth is half the measurement'],
      ['motor', 'Drive motor', 'dout', 'Constant rate; a hand-pressed probe is not repeatable'],
      ['limit', 'End-of-travel switch', 'din', 'Protects the load cell from the frame']],
    mech: 'A rigid column with a motorised carriage, a standard probe (8 or 11 mm for most fruit), and a sample clamp that does not bruise the fruit. Frame flexure appears directly as depth error.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-FRUIT-003', 'Fruit Size Analyzer', 'fruit', 'CAMERA', 'imaging', 'B1–B2', {
    purpose: 'Measure fruit diameter, length and projected area for grading.',
    principle: 'Calibrated image measurement against a known scale in the object plane.',
    params: [['Diameter', 'mm', '20 to 150', '0.1', '±1 against calipers'], ['Projected area', 'cm²', '1 to 200', '0.01', 'Derived from the calibrated pixel size']],
    comp: ['Camera', 'Controlled lighting', 'Sample stage', 'Scale reference', 'Image processing software'],
    ch: [['cam', 'Overhead camera', 'pi', 'Fruit height off the stage causes perspective error: state the correction'],
      ['light', 'Diffuse lighting', 'dout', 'Even light so the silhouette edge is where the fruit edge is']],
    mech: 'A stage with a matt background and a cradle that centres fruit of a known height, with the calibration target in the same plane as the fruit equator.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-FRUIT-004', 'Fruit Weight System', 'fruit', 'SYSTEM', 'loadcell', 'B1–B2', {
    purpose: 'Weigh individual fruit, often alongside size and colour.',
    principle: 'Load cell weighing with a tared cradle.',
    params: [['Mass', 'g', '0 to 2000', '0.1', '±0.5 after calibration'], ['Settling time', 's', '0.1 to 5', '0.1', 'Stated, because a quick reading is a wrong reading']],
    comp: ['Load cell', 'Amplifier', 'Cradle', 'Microcontroller', 'Display'],
    ch: [['mass', 'Cradle load cell', 'hx', '5 kg single-point cell; the cradle mass is the tare'],
      ['temp', 'Amplifier temperature', 'ow', 'Zero drift between tares']],
    mech: 'A light cradle on a single-point cell, sized so fruit cannot roll off, with overload stops.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-FRUIT-005', 'Fruit Color Analyzer', 'fruit', 'CAMERA', 'imaging', 'B2', {
    purpose: 'Measure fruit skin colour against the colour charts used for grading.',
    principle: 'Calibrated optical colour measurement under controlled illumination.',
    params: [['Colour coordinates', 'L*a*b*', 'Full gamut', '0.1', '±2 ΔE against the chart'], ['Hue angle', '°', '0 to 360', '0.1', 'Derived; the usual ripeness measure for many fruits']],
    comp: ['Camera', 'Controlled lighting', 'Colour reference target', 'Rotating stage'],
    ch: [['cam', 'Light-box camera', 'pi', 'Fixed exposure and white balance; several views per fruit'],
      ['light', 'Diffuse lamps', 'dout', 'Specular highlights are not colour: cross-polarise or diffuse them away'],
      ['stage', 'Rotating stage', 'dout', 'Fruit colour is not uniform, so one view is not a measurement']],
    mech: 'A light box with a rotating cradle, cross-polarised illumination to remove gloss, and a mounted colour chart.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-FRUIT-006', 'Fruit Maturity Detector', 'fruit', 'SYSTEM', 'ai', 'B3–B4', {
    purpose: 'Judge maturity from several measurements at once.',
    principle: 'A multisensor combination of colour, firmness, spectral and chemical measurements, combined by a model that was fitted against a reference maturity assessment.',
    params: [['Maturity class', 'class', '1 to 5', '1', 'Agreement with the reference assessment, reported as a confusion matrix'], ['Soluble solids', '°Brix', '0 to 32', '0.1', '±0.2 by refractometer'], ['Firmness', 'N', '0 to 150', '0.05', '±1 % of full scale']],
    comp: ['Colour measurement', 'Firmness tester', 'Refractometer', 'Classification model', 'Reference assessment protocol'],
    ch: [['cam', 'Colour camera', 'pi', 'Feeds the colour features'],
      ['force', 'Firmness load cell', 'hx', 'Destructive: measured on a subsample'],
      ['temp', 'Fruit temperature', 'ow', 'Firmness and Brix both depend on fruit temperature']],
    mech: 'A bench that brings the three instruments together with one sample identity, so every fruit carries its own set of measurements through to the model.',
    note: 'The destructive measurements calibrate the non-destructive ones. That is the whole method, and it means the model can never be better than the reference protocol it was fitted against.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-FRUIT-007', 'Fruit Defect Detection System', 'fruit', 'CAMERA', 'ai', 'B2–B3', {
    purpose: 'Find bruises, rots and skin defects on fruit.',
    principle: 'Machine vision: images under controlled light are classified, with the classifier validated against a human assessment of the same fruit.',
    params: [['Defect area', '% of surface', '0 to 100', '0.1', 'Against a marked reference set'], ['Recall and precision', '%', '0 to 100', '0.1', 'Reported separately, per defect type']],
    comp: ['RGB camera', 'Controlled lighting', 'Image processing', 'Defect classification model'],
    ch: [['cam', 'Inspection camera', 'pi', 'Several views per fruit; a defect on the far side is a missed defect'],
      ['light', 'Inspection lighting', 'dout', 'Diffuse and cross-polarised'],
      ['stage', 'Rotating stage', 'dout', 'Turns the fruit between captures']],
    mech: 'The colour analyzer light box with a rotating cradle and an index mark, so views can be related to positions on the fruit.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-FRUIT-008', 'Fruit Sorting Machine', 'fruit', 'MACHINE', 'ai', 'B3–B4', {
    purpose: 'Sort fruit into grades by measured size, colour, weight and defects.',
    principle: 'A conveyor singulates the fruit, the measurement stations read each one, and actuators divert it to the right outlet.',
    params: [['Throughput', 'fruit/min', '10 to 600', '1', 'Limited by singulation and the actuators'], ['Grading agreement', '%', '0 to 100', '0.1', 'Against a trained grader on the same fruit'], ['Mass', 'g', '0 to 2000', '0.1', '±0.5 on the in-line weigher']],
    comp: ['Conveyor', 'Camera', 'Weighing system', 'Sorting actuators', 'Control system'],
    ch: [['cam', 'Grading camera', 'pi', 'Triggered per cup by the encoder'],
      ['mass', 'In-line weigher', 'hx', 'Dynamic weighing needs a settling window inside the cup pitch'],
      ['enc', 'Conveyor encoder', 'pulse', 'Every decision is scheduled in encoder counts, never in milliseconds'],
      ['div1', 'Diverter 1', 'dout', 'One output per grade'],
      ['estop', 'Emergency stop loop', 'din', 'Monitored only: the stop is hard-wired']],
    mech: 'Roller or cup conveyor with guarded drives, fixed-geometry camera tunnels, and gentle diverters: a machine that bruises the fruit it grades is worse than no machine.',
    note: 'Mechanically the most demanding project in the fruit school. Guarding, a hard-wired stop and a risk assessment come before any software.',
    status: 'REQUIREMENTS_DEFINED'
  });

  /* ============================================================ 07 GREENHOUSE (ACA-SCH-007) */
  Eq('ACA-GH-001', 'Greenhouse Climate Station', 'gh', 'SYSTEM', 'hygro', 'B2', {
    purpose: 'Measure the climate a protected crop is actually growing in.',
    principle: 'Temperature, humidity, carbon dioxide, light and pressure measured in the crop zone, in aspirated shelter, and logged together.',
    params: [['Air temperature', '°C', '0 to 50', '0.06', '±0.3 in an aspirated shield'], ['Relative humidity', '% RH', '10 to 100', '0.1', '±3'], ['CO₂', 'ppm', '400 to 5000', '1', '±50 after calibration'], ['PPFD', 'µmol m⁻² s⁻¹', '0 to 2000', '1', '±5 % against a reference']],
    comp: ['Temperature and humidity sensors', 'CO2 sensor', 'Light sensor', 'Pressure sensor', 'Aspirated shield', 'Logger'],
    ch: [['tair', 'Air temperature', 'ow', 'Inside the aspirated shield at crop height'],
      ['rh', 'Relative humidity', 'an', 'Same air mass, same shield'],
      ['co2', 'CO₂ module', 'uart:ndir', 'Automatic baseline correction disabled where the house never reaches outdoor air'],
      ['par', 'Quantum sensor', 'ads', 'At the top of the canopy, levelled'],
      ['fan', 'Aspiration fan', 'dout', 'Monitored: a stopped fan makes the temperature read high in sun']],
    mech: 'An aspirated radiation shield at crop height with the fan above the sensors, cable entries below, and the whole head removable for calibration.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GH-002', 'CO2 Monitor', 'gh', 'METER', 'gas', 'B1–B2', {
    purpose: 'Measure carbon dioxide concentration in a greenhouse or store.',
    principle: 'NDIR or another suitable carbon dioxide sensing technology.',
    params: [['CO₂', 'ppm', '400 to 5000', '1', '±50 or ±3 % of reading after calibration'], ['Sensor temperature', '°C', '0 to 50', '0.06', '±0.5'], ['Barometric pressure', 'hPa', '800 to 1100', '0.1', 'Needed for the pressure correction']],
    comp: ['NDIR module', 'Microcontroller', 'Display or logger', 'Calibration gas access'],
    ch: [['co2', 'NDIR module', 'uart:ndir', 'Digital frame with a checksum; a bad checksum is reported as a missing reading'],
      ['temp', 'Sensor temperature', 'ow', 'Both corrections need it'],
      ['pabs', 'Barometric pressure', 'an', 'Concentration readings are pressure dependent']],
    mech: 'A ventilated housing that lets air diffuse to the sensor but keeps water and dust out, mounted away from walkways and vents.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GH-003', 'VPD Monitoring System', 'gh', 'SYSTEM', 'hygro', 'B1–B2', {
    purpose: 'Measure vapour pressure deficit, the quantity a crop actually responds to.',
    principle: 'Calculate vapour pressure deficit from air temperature, relative humidity and, where available, leaf temperature: saturation vapour pressure at the surface temperature minus actual vapour pressure in the air.',
    params: [['Air VPD', 'kPa', '0 to 6', '0.01', 'Derived; the error follows from the temperature and humidity errors'], ['Leaf-to-air VPD', 'kPa', '0 to 6', '0.01', 'Needs a leaf temperature measurement, not an assumption']],
    comp: ['Temperature and humidity sensors', 'Infrared leaf temperature sensor', 'Calculation software'],
    ch: [['tair', 'Air temperature', 'ow', 'Aspirated shield'],
      ['rh', 'Relative humidity', 'an', 'Same air mass'],
      ['tleaf', 'Infrared leaf temperature', 'an', 'Non-contact; the emissivity assumption is recorded with the data']],
    mech: 'Nothing new: the climate station head plus an infrared sensor aimed at the canopy, shaded so its own body is not sun-heated.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GH-004', 'Nutrient Solution Analyzer', 'gh', 'ANALYZER', 'electrode', 'B2–B3', {
    purpose: 'Measure the pH, conductivity and temperature of a hydroponic nutrient solution.',
    principle: 'In-line electrode measurements with temperature correction, read continuously rather than by spot samples.',
    params: [['pH', 'pH', '3 to 9', '0.01', '±0.05'], ['Conductivity', 'mS/cm', '0.1 to 10', '0.01', '±2 % of reading'], ['Solution temperature', '°C', '5 to 40', '0.06', '±0.3']],
    comp: ['pH electrode', 'EC cell', 'Temperature sensor', 'Flow cell', 'Logger'],
    ch: [['ph', 'pH electrode', 'an', 'In-line flow cell; buffered input'],
      ['ec', 'EC cell', 'ads', 'Excitation gated so it does not disturb the pH channel'],
      ['temp', 'Solution temperature', 'ow', 'Both corrections depend on it'],
      ['flow', 'Flow switch', 'din', 'A reading taken in stagnant water describes the water in the cell, not the tank']],
    mech: 'A bypass loop with isolation valves so electrodes can be calibrated without stopping the system, and a bubble trap ahead of the cell.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GH-005', 'Greenhouse Light Meter', 'gh', 'METER', 'radiation', 'B1–B2', {
    purpose: 'Measure light at the crop, including under screens and supplementary lamps.',
    principle: 'Optical light measurement with a defined spectral response: a quantum sensor for PPFD, not a lux meter.',
    params: [['PPFD', 'µmol m⁻² s⁻¹', '0 to 2000', '1', '±5 % against a reference quantum sensor'], ['Daily light integral', 'mol m⁻² day⁻¹', '0 to 60', '0.01', 'Integrated from PPFD']],
    comp: ['Quantum sensor', 'Signal conditioning', 'Logger', 'Levelling mount'],
    ch: [['par', 'Quantum sensor', 'ads', 'Transimpedance stage; dark reading taken with the cap on'],
      ['tbody', 'Head temperature', 'ow', 'Photodiode responsivity drifts with temperature']],
    mech: 'A levelled head on an adjustable-height post so it can follow the canopy, with a cap for the dark reading.',
    note: 'A lux meter measures what the human eye sees and is not a plant light measurement. Converting lux to PPFD requires the spectrum of that particular lamp, so the conversion factor is not a constant.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GH-006', 'Automated Irrigation Controller', 'gh', 'SYSTEM', 'gateway', 'B2–B3', {
    purpose: 'Water a protected crop from measurements rather than from a timer, and record what it did.',
    principle: 'Moisture and flow measurement drive valve decisions, with interlocks that fail safe and a log of every action.',
    params: [['Substrate water content', '% v/v', '0 to 60', '0.1', '±3 after calibration in that substrate'], ['Delivered volume', 'L', '0 to 10⁴', '0.01', 'From the flow meter constant'], ['Valve response', 's', '0 to 10', '0.1', 'Measured from feedback, not assumed']],
    comp: ['Moisture sensors', 'Flow meter', 'Valves', 'Controller', 'Safety interlocks'],
    ch: [['vwc', 'Substrate moisture probe', 'an', 'Calibrated in the actual substrate, not in soil'],
      ['flow', 'Flow meter', 'pulse', 'Volume delivered is the check on every decision'],
      ['valve', 'Valve output', 'dout', 'Latching or fail-closed, so a controller crash does not flood the house'],
      ['fb', 'Valve position feedback', 'din', 'Commanded is not actual'],
      ['temp', 'Water temperature', 'ow', 'For the flow correction and the irrigation record']],
    mech: 'A control cabinet with the valve manifold outside it, drip trays under everything electrical, and a manual bypass valve that works with the power off.',
    note: 'The failure that matters is a valve stuck open. The design answer is a fail-closed valve, an independent total-volume limit and a log, not more software.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GH-007', 'Greenhouse Environmental Controller', 'gh', 'SYSTEM', 'gateway', 'B3–B4', {
    purpose: 'Hold temperature, humidity, carbon dioxide and light set points across a house.',
    principle: 'A sensor network feeds a controller that drives ventilation, heating, cooling and irrigation, with every actuator interlocked and every decision logged.',
    params: [['Temperature control band', '°C', '±0.5 to ±3', '0.1', 'Measured across the house, not at the controller'], ['Humidity control band', '% RH', '±3 to ±10', '0.1', 'Measured at several points'], ['Control interval', 's', '1 to 300', '1', 'Stated in the configuration record']],
    comp: ['Sensor network', 'Ventilation control', 'Heating control', 'Cooling control', 'Irrigation control', 'Interlocks'],
    ch: [['tair', 'Zone air temperature', 'ow', 'Several zones: one sensor cannot represent a house'],
      ['rh', 'Zone humidity', 'an', 'Paired with each temperature sensor'],
      ['co2', 'CO₂ concentration', 'uart:ndir', 'Enrichment is interlocked with an independent alarm, never with this controller alone'],
      ['vent', 'Vent motor command', 'dout', 'With position feedback and end-of-travel limits'],
      ['heat', 'Heating demand', 'dout', 'Through the heating system’s own safety chain, not in place of it'],
      ['estop', 'Safety chain status', 'din', 'Monitored: the chain itself is hard-wired']],
    mech: 'A cabinet with clear separation between the control electronics and anything mains-powered, with field wiring documented to the ICD wiring diagram standard.',
    note: 'Anything that heats, enriches with carbon dioxide or moves a vent can injure or kill a crop or a person. Those systems keep their own hard-wired safety chains and this controller only requests from them.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-GH-008', 'Greenhouse Data Logger', 'gh', 'GATEWAY', 'gateway', 'B1–B2', {
    purpose: 'Keep a reliable record of greenhouse conditions with no network.',
    principle: 'Scheduled polling, timestamped storage and an error log, with the data surviving a power cut.',
    params: [['Sample interval', 's', '10 to 3600', '1', 'Recorded with the data'], ['Data retention', 'days', '30 to 3650', '1', 'Card dependent; stated in the configuration']],
    comp: ['Microcontroller', 'Sensor interfaces', 'Storage', 'Real-time clock', 'Power management'],
    ch: [['tair', 'Air temperature', 'ow', 'Representative channel'],
      ['rh', 'Humidity', 'an', 'Representative analog channel'],
      ['co2', 'CO₂', 'uart:ndir', 'Representative digital sensor'],
      ['hb', 'Heartbeat', 'dout', 'An indicator that proves the loop is running']],
    mech: 'A wall enclosure at eye height, glanded from below, with the card slot reachable without removing the lid.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 08 LIVESTOCK (ACA-SCH-008) */
  Eq('ACA-LIVE-001', 'Digital Livestock Weighing System', 'live', 'SYSTEM', 'loadcell', 'B2–B3', {
    purpose: 'Weigh animals to follow growth and to dose correctly.',
    principle: 'Load cells under a platform or crush, with filtering that settles a reading while the animal moves.',
    params: [['Live weight', 'kg', '0 to 1500', '0.1', '±1 % of reading with a settled animal'], ['Settling time', 's', '1 to 20', '0.1', 'Stated: a reading taken early is wrong, not noisy'], ['Repeatability', 'kg', '0 to 5', '0.1', 'Measured over repeated weighings of the same animal']],
    comp: ['Load cells', 'Weighing platform', 'Load cell amplifier', 'Digital indicator', 'Data logger'],
    ch: [['mass', 'Platform cells (summed)', 'hx', 'Four shear-beam cells through a summing junction; a moving-average plus a stability test'],
      ['gate', 'Gate position', 'din', 'A weight taken with the gate on the animal is not a weight'],
      ['temp', 'Amplifier temperature', 'ow', 'Zero drift over a long weighing session']],
    mech: 'A platform on four cells in a frame that cannot rack, non-slip deck, rubber buffers, and no gap where a foot can be trapped. The frame is washed daily, so every joint is a drainage decision.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LIVE-002', 'Animal Body Dimension System', 'live', 'CAMERA', 'imaging', 'B2–B3', {
    purpose: 'Measure body length, height, width and related dimensions without handling the animal.',
    principle: 'Calibrated RGB or depth imaging from fixed positions, with the animal in a defined posture.',
    params: [['Body length', 'mm', '300 to 2500', '1', '±20 with a verified scale and a standing animal'], ['Height at withers', 'mm', '300 to 2000', '1', '±20'], ['Depth noise', 'mm', '1 to 30', '1', 'Instrument dependent; measured on a flat reference']],
    comp: ['RGB or depth camera', 'Fixed mounting', 'Calibration target', 'Posture detection software'],
    ch: [['cam', 'Depth camera above the race', 'pi', 'Only frames where the posture test passes are measured'],
      ['trig', 'Presence sensor', 'din', 'Triggers capture when an animal is in the measurement zone'],
      ['tag', 'RFID reader', 'uart:modbus', 'Links the measurement to the animal, which is what makes it useful']],
    mech: 'A gantry over a race, high enough to be out of reach, with the camera in a washable housing and the calibration target fixed in the field of view.',
    note: 'Published work on depth-camera weight and dimension estimation reports errors that depend heavily on posture selection. Without a posture test, results look good on clean frames and fail in use.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LIVE-003', 'Livestock Temperature Monitor', 'live', 'METER', 'thermal', 'B1–B2', {
    purpose: 'Measure animal body or surface temperature.',
    principle: 'Contact digital sensors for body temperature, or a non-contact infrared sensor for surface temperature, which is not the same quantity.',
    params: [['Body temperature', '°C', '30 to 45', '0.06', '±0.2 for a contact probe'], ['Surface temperature', '°C', '0 to 45', '0.1', '±0.5, and not interchangeable with body temperature']],
    comp: ['Digital temperature probe', 'Infrared sensor', 'Microcontroller', 'Display'],
    ch: [['tbody', 'Contact probe', 'ow', 'Hygiene procedure between animals is part of the method'],
      ['tskin', 'Infrared sensor', 'an', 'Surface temperature only; emissivity and distance both matter'],
      ['tamb', 'Ambient temperature', 'ow', 'Surface temperature is meaningless without it']],
    mech: 'A handheld housing that can be disinfected, with a probe that cannot be pushed in further than intended.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LIVE-004', 'Respiration Monitoring System', 'live', 'SYSTEM', 'imaging', 'B3', {
    purpose: 'Count respiration rate without touching the animal.',
    principle: 'Suitable non-invasive motion or respiratory sensing: flank movement in video, or a thermal signal at the nostril.',
    params: [['Respiration rate', 'breaths/min', '5 to 120', '1', '±2 against a human count on the same recording'], ['Observation window', 's', '15 to 120', '1', 'Stated: a short window on a moving animal is unreliable']],
    comp: ['Camera or thermal sensor', 'Fixed mounting', 'Signal processing', 'Reference counting protocol'],
    ch: [['cam', 'Flank camera', 'pi', 'Frequency analysis of flank movement in a region of interest'],
      ['tnose', 'Thermal nostril sensor', 'an', 'Alternative channel where the animal can be approached'],
      ['tamb', 'Ambient temperature', 'ow', 'Respiration rate rises with heat load, which is the point of measuring it']],
    mech: 'A pen-side mount at flank height, fixed so the region of interest stays on the animal, out of reach and washable.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LIVE-005', 'RFID Livestock Identification Reader', 'live', 'GATEWAY', 'rfid', 'B1–B2', {
    purpose: 'Read animal identification tags and link them to measurements.',
    principle: 'A low-frequency reader energises a passive transponder and receives its code, following ISO 11784 and ISO 11785.',
    params: [['Read range', 'mm', '50 to 800', '10', 'Antenna and tag dependent; mapped, not quoted'], ['Read rate', '%', '0 to 100', '0.1', 'Measured over at least a hundred real passes']],
    comp: ['Compatible RFID reader', 'Antenna', 'Controller', 'Local database interface'],
    ch: [['tag', 'Reader module', 'uart:modbus', 'Reads over its documented serial protocol; every read is timestamped'],
      ['trig', 'Presence sensor', 'din', 'Tells the system an animal was there even when no tag was read — a missing read is data'],
      ['led', 'Read indicator', 'dout', 'Immediate feedback to the handler']],
    mech: 'A panel antenna beside or under the race, mounted clear of metal, with the cable protected inside conduit: livestock destroy exposed cables.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LIVE-006', 'Milk Quality Analyzer', 'live', 'ANALYZER', 'optical-abs', 'B4', {
    purpose: 'Measure milk composition and indicators of udder health.',
    principle: 'Validated optical, infrared or conductivity methods against reference laboratory analysis.',
    params: [['Fat', '%', '1 to 8', '0.01', 'Model dependent; report against reference analysis'], ['Protein', '%', '2 to 6', '0.01', 'As above'], ['Conductivity', 'mS/cm', '3 to 10', '0.01', '±2 % of reading'], ['Sample temperature', '°C', '0 to 45', '0.06', '±0.3']],
    comp: ['Optical or infrared measurement cell', 'Conductivity cell', 'Temperature control', 'Reference samples', 'Cleaning system'],
    ch: [['ec', 'Milk conductivity cell', 'ads', 'The one channel that is genuinely buildable here; it indicates udder health, not composition'],
      ['temp', 'Sample temperature', 'ow', 'Conductivity correction'],
      ['opt', 'Optical channel', 'ads', 'Turbidimetric measurement, calibrated against laboratory values']],
    mech: 'A measurement cell that can be cleaned in place to a food-hygiene standard, with a drain and a cleaning cycle that is part of the design rather than an afterthought.',
    note: 'A B4 instrument. Composition measurement needs reference laboratory analysis of dozens of samples and a validated model; conductivity for udder health is the part a school can build and validate honestly.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-LIVE-007', 'Livestock Body Condition Measurement System', 'live', 'SYSTEM', 'ai', 'B3–B4', {
    purpose: 'Estimate body condition score from images.',
    principle: 'Image analysis against a validated scoring methodology, with the model fitted to scores from trained assessors.',
    params: [['Body condition score', 'score', '1 to 5', '0.25', 'Agreement with trained assessors, reported as a confusion matrix and a mean difference'], ['Inter-assessor spread', 'score', '0 to 1', '0.25', 'Measured first: the model cannot beat the reference']],
    comp: ['Depth or RGB camera', 'Fixed mounting', 'Scoring model', 'Reference assessment protocol'],
    ch: [['cam', 'Rump-view depth camera', 'pi', 'Fixed geometry above the race'],
      ['tag', 'RFID reader', 'uart:modbus', 'Identity, so scores can be followed over time'],
      ['trig', 'Presence sensor', 'din', 'Capture trigger']],
    mech: 'The same gantry as the body dimension system, with the camera positioned for the rump view the scoring method uses.',
    note: 'Start by measuring how much two trained assessors differ on the same animals. That spread is the ceiling for any model, and quoting a tighter figure than it would be a fabrication.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-LIVE-008', 'Livestock Environmental Monitoring System', 'live', 'SYSTEM', 'hygro', 'B2–B3', {
    purpose: 'Monitor the building the animals live in: temperature, humidity, ventilation and air quality.',
    principle: 'Distributed climate sensors plus an ammonia or carbon dioxide indicator, logged together so heat load and air quality can be judged.',
    params: [['Air temperature', '°C', '-10 to 45', '0.06', '±0.3'], ['Relative humidity', '% RH', '10 to 100', '0.1', '±3'], ['CO₂', 'ppm', '400 to 10 000', '1', '±50 after calibration'], ['Air speed', 'm/s', '0.1 to 5', '0.1', '±10 % of reading']],
    comp: ['Temperature and humidity sensors', 'CO2 sensor', 'Air speed sensor', 'Logger', 'Local alarm'],
    ch: [['tair', 'Zone air temperature', 'ow', 'Several zones; one sensor does not describe a shed'],
      ['rh', 'Zone humidity', 'an', 'Paired with each temperature sensor'],
      ['co2', 'CO₂ concentration', 'uart:ndir', 'A good proxy for whether ventilation is working'],
      ['fan', 'Ventilation fan status', 'din', 'Running is not the same as commanded'],
      ['alarm', 'Local alarm output', 'dout', 'Monitoring only: animal welfare alarms are independent, certified devices']],
    mech: 'Washable enclosures at animal height and at ridge height, cabling in conduit, and sensors positioned where the air actually moves rather than where the cable is convenient.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 09 GEOSPATIAL (ACA-SCH-009) */
  Eq('ACA-GEO-001', 'GPS Field Measurement Device', 'geo', 'GATEWAY', 'gnss', 'B1–B2', {
    purpose: 'Record where in a field a measurement or a sample was taken.',
    principle: 'A single-frequency receiver outputs NMEA sentences; the device stores position, fix type and satellite count with every reading.',
    params: [['Horizontal position', 'm', 'Global', '0.01', '2 to 5 with a code solution, stated per record'], ['Fix type', 'enumeration', 'none / 2D / 3D / DGNSS / RTK', '—', 'Stored with every position, never assumed']],
    comp: ['GNSS receiver', 'Antenna', 'Microcontroller', 'Storage', 'Display'],
    ch: [['gnss', 'GNSS receiver', 'uart:nmea', 'NMEA at 9600 baud; the checksum on every sentence is verified'],
      ['mark', 'Mark button', 'din', 'Records a point with the operator’s own note'],
      ['temp', 'Enclosure temperature', 'ow', 'Oscillator and battery behaviour in cold weather']],
    mech: 'A handheld enclosure with the antenna on top, clear of the operator’s body, and a marked antenna reference point that every offset is measured from.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GEO-002', 'RTK-GNSS Measurement System', 'geo', 'SYSTEM', 'gnss', 'B3–B4', {
    purpose: 'Measure positions to centimetres for guidance, mapping and survey.',
    principle: 'Carrier-phase measurements corrected by a base station on a known point, with the fix type recorded for every position.',
    params: [['Horizontal position', 'm', 'Global', '0.001', '0.01 to 0.03 with a fixed solution'], ['Vertical position', 'm', 'Global', '0.001', '0.02 to 0.06, always worse than horizontal'], ['Correction age', 's', '0 to 60', '0.1', 'Above a few seconds the solution degrades']],
    comp: ['GNSS receiver', 'Antenna', 'Correction interface', 'Coordinate processing', 'Base station on a known point'],
    ch: [['gnss', 'RTK receiver', 'uart:nmea', 'Fix type, correction age and satellite count stored with every position'],
      ['radio', 'Correction link status', 'din', 'No corrections means no RTK, whatever the position field says'],
      ['temp', 'Receiver temperature', 'ow', 'Recorded for the equipment log']],
    mech: 'A base on a tripod over a known mark with a measured antenna height, and a rover pole with a bipod and a bubble level. Pole tilt is the largest error in practice.',
    note: 'A float solution is not an RTK fix. Any system that reports centimetres without reporting the fix type is misleading its user.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-GEO-003', 'Agricultural Land Surveying System', 'geo', 'SYSTEM', 'gnss', 'B2–B3', {
    purpose: 'Measure field boundaries, areas and features.',
    principle: 'Positions collected along boundaries and at features, then processed into areas and lengths in a stated coordinate reference system.',
    params: [['Boundary position', 'm', 'Field extent', '0.01', 'Fix dependent; stated per point'], ['Field area', 'ha', '0.01 to 1000', '0.0001', 'Follows from the position accuracy and the walking path']],
    comp: ['GNSS receiver', 'Surveying accessories', 'Mapping software', 'Known control point'],
    ch: [['gnss', 'GNSS receiver', 'uart:nmea', 'Point and track logging with fix type on every record'],
      ['mark', 'Point capture button', 'din', 'Marks corners and features'],
      ['temp', 'Enclosure temperature', 'ow', 'Equipment log']],
    mech: 'A survey pole with a fixed, recorded antenna height and a bubble level, plus a permanent control mark on the holding to check against on every visit.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GEO-004', 'Digital Field Mapping Device', 'geo', 'GATEWAY', 'gnss', 'B1–B2', {
    purpose: 'Collect positions and observations together while walking or driving a field.',
    principle: 'Continuous position logging with operator-entered observations attached to the current position.',
    params: [['Logging interval', 's', '1 to 60', '1', 'Recorded with the track'], ['Position', 'm', 'Field extent', '0.01', 'Fix dependent']],
    comp: ['GNSS receiver', 'Microcontroller', 'Input buttons or keypad', 'Storage', 'Display'],
    ch: [['gnss', 'GNSS receiver', 'uart:nmea', 'Track log with per-point fix type'],
      ['obs', 'Observation buttons', 'din', 'Coded observations: weed, damage, wet spot'],
      ['hb', 'Logging indicator', 'dout', 'Shows the operator it is still recording']],
    mech: 'A weatherproof handheld or quad-mounted enclosure with gloved-hand buttons and the antenna clear above it.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GEO-005', 'Soil Sampling Positioning System', 'geo', 'SYSTEM', 'gnss', 'B2–B3', {
    purpose: 'Make soil sampling repeatable: sample the same places next time, and know exactly where this time’s samples came from.',
    principle: 'A planned sampling grid or zone set is navigated to, and each sample identity is bound to the position it was actually taken at.',
    params: [['Navigation error to target', 'm', '0 to 50', '0.01', 'Reported per sample; this, not the receiver specification, is the real figure'], ['Sample identity', 'code', '—', '—', 'Unique and printed, so the laboratory result returns to the right point']],
    comp: ['GNSS receiver', 'Sample labelling system', 'Controller', 'Storage', 'Display'],
    ch: [['gnss', 'GNSS receiver', 'uart:nmea', 'Actual position stored for every sample, not the planned one'],
      ['mark', 'Sample taken button', 'din', 'Binds a sample code to the position and time'],
      ['temp', 'Enclosure temperature', 'ow', 'Equipment log']],
    mech: 'A quad- or auger-mounted enclosure with a label printer or a pre-printed label book, and a visible navigation display.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-GEO-006', 'Terrain Measurement System', 'geo', 'SYSTEM', 'gnss', 'B3–B4', {
    purpose: 'Measure field surface height and slope for drainage and erosion work.',
    principle: 'GNSS, LiDAR or surveying instruments produce a set of three-dimensional points that becomes a surface model.',
    params: [['Point height', 'm', 'Field extent', '0.001', '0.02 to 0.06 with RTK; the limiting measurement'], ['Slope', '%', '0 to 30', '0.1', 'Derived; height error dominates it'], ['Point density', 'points/ha', '10 to 10 000', '1', 'Stated with the model']],
    comp: ['RTK-GNSS or LiDAR', 'Vehicle mount', 'Processing software', 'Control points'],
    ch: [['gnss', 'RTK receiver', 'uart:nmea', 'Height is the measurement, so fix type must be fixed, not float'],
      ['tilt', 'Mast tilt sensor', 'an', 'A tilted mast on a slope biases the height systematically'],
      ['temp', 'Receiver temperature', 'ow', 'Equipment log']],
    mech: 'A rigid vehicle mast with a measured antenna height and a tilt sensor, because on rough ground the mast is never vertical.',
    note: 'Height is the weakest part of any GNSS solution and the one terrain work depends on entirely. Independent control points are not optional.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-GEO-007', 'Agricultural Drone Mapping System', 'geo', 'SYSTEM', 'imaging', 'B3–B4', {
    purpose: 'Produce maps and orthomosaics of fields from the air.',
    principle: 'Overlapping images with known camera positions are processed into an orthomosaic and a surface model, checked against ground control points.',
    params: [['Ground sample distance', 'cm/px', '0.5 to 10', '0.1', 'From flight height and camera geometry'], ['Horizontal map error', 'm', '0.02 to 2', '0.01', 'Measured at independent check points, never quoted from the software'], ['Image overlap', '%', '60 to 90', '1', 'Front and side overlap stated in the flight record']],
    comp: ['UAV', 'GNSS', 'RGB or multispectral camera', 'Mission planning software', 'Mapping software', 'Ground control points'],
    ch: [['cam', 'Aerial camera', 'pi', 'Geotagged captures; processing happens on the ground'],
      ['gnss', 'Receiver on the airframe', 'uart:nmea', 'Camera positions'],
      ['gcp', 'Ground control point survey', 'uart:nmea', 'Surveyed on the ground: these are what the map is checked against']],
    mech: 'Nothing is built here: the engineering is the flight plan, the ground control layout and the check-point protocol.',
    note: 'Flying an unmanned aircraft is regulated. Operator registration, competence and airspace permission are legal requirements in most countries, and this page covers the measurement, not the flying.',
    status: 'REQUIREMENTS_DEFINED'
  });

  /* ============================================================ 10 IMAGING (ACA-SCH-010) */
  Eq('ACA-IMG-001', 'Agricultural RGB Imaging System', 'img', 'CAMERA', 'imaging', 'B1–B2', {
    purpose: 'Capture repeatable images that can be measured rather than just looked at.',
    principle: 'Fixed geometry, controlled lighting, fixed exposure and a scale reference in every frame.',
    params: [['Pixel size at the object', 'mm/px', '0.02 to 2', '0.001', 'From the calibration target in the frame'], ['Exposure', 'ms', '0.1 to 1000', '0.1', 'Fixed and recorded: automatic exposure destroys comparability']],
    comp: ['RGB camera', 'Lens', 'Lighting', 'Mount', 'Calibration target'],
    ch: [['cam', 'RGB camera', 'pi', 'Manual exposure, manual white balance, raw where possible'],
      ['light', 'Illumination', 'dout', 'Switched for each capture so every image has the same light'],
      ['tbox', 'Enclosure temperature', 'ow', 'LED output and sensor noise both depend on it']],
    mech: 'A column or frame with the camera locked at a recorded height, a matt background and a permanently fixed calibration target.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IMG-002', 'Multispectral Crop Imaging System', 'img', 'CAMERA', 'optical-abs', 'B3–B4', {
    purpose: 'Image crops in several defined wavebands for vegetation indices.',
    principle: 'Several filtered channels are captured and converted to reflectance by reference to a calibration panel of known reflectance.',
    params: [['Band reflectance', 'relative', '0 to 1', '0.001', 'Against a calibrated reference panel, per band'], ['Band centre and width', 'nm', '400 to 1000', '1', 'From the filter specification; state them with every index']],
    comp: ['Multispectral camera or filtered channels', 'Calibration reflectance panel', 'Irradiance sensor', 'Processing software'],
    ch: [['cam', 'Multispectral camera', 'pi', 'Per-band capture; panel images at the start and end of every session'],
      ['irr', 'Downwelling irradiance sensor', 'ads', 'Changing light during a flight or a pass is corrected with this, not ignored'],
      ['tbody', 'Camera temperature', 'ow', 'Dark current depends on it']],
    mech: 'A rigid mount that keeps all channels aligned, plus a reference panel holder that presents the panel at the same angle every time.',
    note: 'An index computed from raw digital numbers is not comparable between days. The panel measurement is what makes it a measurement.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-IMG-003', 'Thermal Agricultural Imaging System', 'img', 'CAMERA', 'thermal', 'B2–B4', {
    purpose: 'Image canopy or animal surface temperature.',
    principle: 'A microbolometer array measures emitted infrared; the result is a surface temperature only after emissivity, reflected background and the sensor’s own temperature are accounted for.',
    params: [['Surface temperature', '°C', '-20 to 120', '0.1', '±2 or ±2 % without in-scene references, better with them'], ['Emissivity assumed', 'dimensionless', '0.9 to 1.0', '0.01', 'Recorded with every image: it is an assumption, not a measurement']],
    comp: ['Thermal camera', 'In-scene reference targets', 'Mount', 'Processing software'],
    ch: [['cam', 'Thermal camera', 'pi', 'Radiometric capture; a picture without the radiometric data is not a measurement'],
      ['tref', 'In-scene reference temperature', 'ow', 'A contact sensor on a reference plate in the field of view, which is what makes the image quantitative'],
      ['tamb', 'Ambient temperature', 'ow', 'Needed for the reflected-background correction']],
    mech: 'A mount that keeps a reference plate in the corner of every frame, shaded from the sun.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IMG-004', 'Plant Image Measurement System', 'img', 'CAMERA', 'imaging', 'B1–B3', {
    purpose: 'Measure height, leaf area, leaf count and growth dimensions from images.',
    principle: 'Segmentation of the plant from a controlled background, then dimensional measurement through a verified pixel scale.',
    params: [['Leaf area', 'cm²', '1 to 500', '0.01', '±2 % against a scanned reference'], ['Plant height', 'mm', '10 to 2000', '1', '±5 mm in the calibrated plane'], ['Leaf count', 'count', '1 to 200', '1', 'Against a human count on the same images']],
    comp: ['Camera', 'Controlled background', 'Lighting', 'Calibration target', 'Processing software'],
    ch: [['cam', 'Side and top cameras', 'pi', 'Two fixed views; height from the side, area from the top'],
      ['light', 'Controlled lighting', 'dout', 'Identical illumination for every capture'],
      ['turn', 'Turntable', 'dout', 'Several views of the same plant reduce occlusion error']],
    mech: 'An imaging booth with a matt background, two locked camera positions and a turntable with an index mark.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IMG-005', 'Fruit Defect Inspection Camera', 'img', 'CAMERA', 'imaging', 'B2–B3', {
    purpose: 'Image fruit surfaces well enough that defects can be found reliably.',
    principle: 'Diffuse, cross-polarised illumination removes gloss, and several views cover the whole surface.',
    params: [['Surface coverage', '%', '0 to 100', '1', 'Measured with a marked test fruit, not assumed'], ['Pixel size', 'mm/px', '0.05 to 0.5', '0.001', 'From the target in the frame']],
    comp: ['Camera', 'Diffuse lighting', 'Polarising filters', 'Rotating stage', 'Calibration target'],
    ch: [['cam', 'Inspection camera', 'pi', 'Captures at each stage position'],
      ['stage', 'Rotating stage', 'dout', 'Index marks so views map to surface positions'],
      ['light', 'Cross-polarised lamps', 'dout', 'Removes the specular highlight that otherwise reads as a pale defect']],
    mech: 'A light tent or dome with the camera through the top, a cradle on a stepper-driven stage, and polarising film on both lamps and lens.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IMG-006', 'Seed Image Classification System', 'img', 'CAMERA', 'ai', 'B2–B3', {
    purpose: 'Count and classify seeds by species, purity or damage.',
    principle: 'Images of separated seeds against a contrasting background are segmented and classified, validated against hand sorting.',
    params: [['Seed count', 'count', '1 to 2000', '1', '±1 % against a hand count, with touching seeds separated'], ['Classification recall', '%', '0 to 100', '0.1', 'Per class, against hand sorting of the same samples']],
    comp: ['Camera', 'Backlight or contrasting tray', 'Spreading mechanism', 'Classification software'],
    ch: [['cam', 'Overhead camera', 'pi', 'One capture per spread tray'],
      ['light', 'Backlight', 'dout', 'A backlit silhouette separates touching seeds better than top light'],
      ['vib', 'Spreader vibrator', 'dout', 'Separation is a mechanical problem before it is a software one']],
    mech: 'A vibrating tray with a clear or backlit floor and a camera on a fixed column: a good spread removes most of the classification difficulty.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IMG-007', 'Depth Imaging System', 'img', 'CAMERA', 'imaging', 'B3', {
    purpose: 'Measure shape and volume rather than only outline.',
    principle: 'Stereo or structured-light depth cameras return a distance per pixel, from which volumes and three-dimensional dimensions follow.',
    params: [['Depth noise', 'mm', '1 to 30', '1', 'Measured on a flat reference plane at the working distance'], ['Working range', 'm', '0.2 to 6', '0.01', 'From the camera specification; verified in use'], ['Volume', 'L', '0.01 to 100', '0.01', 'Validated against water displacement']],
    comp: ['Depth camera', 'Fixed mount', 'Reference plane', 'Processing software'],
    ch: [['cam', 'Depth camera', 'pi', 'Depth frames with the reference plane in view for every capture'],
      ['tbody', 'Camera temperature', 'ow', 'Depth bias changes as the camera warms up, which is rarely mentioned'],
      ['light', 'Ambient light control', 'dout', 'Structured-light cameras fail in sunlight']],
    mech: 'A fixed mount over a reference plane, with a calibration object of known volume kept with the rig.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IMG-008', 'LiDAR Plant Structure Measurement System', 'img', 'SYSTEM', 'imaging', 'B3–B4', {
    purpose: 'Measure canopy structure, height profile and gap fraction.',
    principle: 'A scanning laser rangefinder produces a point cloud from which structural measures are derived.',
    params: [['Range accuracy', 'mm', '5 to 50', '1', 'From the sensor specification, verified against a tape at working range'], ['Point density', 'points/m²', '100 to 10 000', '1', 'Stated with every derived measure'], ['Canopy height', 'm', '0.1 to 10', '0.01', 'Validated against pole measurements']],
    comp: ['LiDAR scanner', 'Mount or vehicle', 'Position reference', 'Processing software'],
    ch: [['lidar', 'Scanning rangefinder', 'uart:modbus', 'Read over its documented protocol; raw ranges are kept'],
      ['gnss', 'Position reference', 'uart:nmea', 'Without position the cloud cannot be georeferenced'],
      ['tilt', 'Mount tilt', 'an', 'Tilt turns into a systematic height error across a field']],
    mech: 'A rigid mount with a surveyed offset to the position reference. Everything in a point cloud depends on knowing where the scanner was.',
    note: 'Laser products are classified for eye safety. Only use a scanner of a class that is safe for the way you are mounting and using it, and follow its manual.',
    status: 'REQUIREMENTS_DEFINED'
  });

  /* ============================================================ 11 LABORATORY (ACA-SCH-011) */
  Eq('ACA-LAB-001', 'Digital Analytical Balance', 'lab', 'SYSTEM', 'loadcell', 'B2–B4', {
    purpose: 'Weigh laboratory samples accurately enough that everything derived from the mass is sound.',
    principle: 'Electromagnetic force compensation or load-cell measurement, depending on the instrument design, calibrated against reference weights.',
    params: [['Mass', 'g', '0 to 2000', '0.01', '±0.02 with a load cell; a true analytical balance is a different class of instrument'], ['Repeatability', 'mg', '0 to 50', '0.1', 'Ten repeat weighings of the same reference weight'], ['Drift', 'mg/h', '0 to 20', '0.1', 'Measured with a weight left on the pan']],
    comp: ['Load cell or force compensation unit', 'Draught shield', 'Levelling feet', 'Reference weights', 'Indicator'],
    ch: [['mass', 'Weighing cell', 'hx', '24-bit amplifier, averaged, with the raw count kept'],
      ['temp', 'Instrument temperature', 'ow', 'Zero and span both drift with temperature'],
      ['level', 'Level switch', 'din', 'An unlevelled balance is wrong, not noisy']],
    mech: 'A heavy, isolated bench, levelling feet, a draught shield and a pan that lifts off for cleaning. Air movement and vibration dominate the error at this resolution.',
    note: 'Calling a load-cell balance "analytical" is where this project goes wrong. Build it, characterise it honestly, and compare it with a certified balance: the comparison is the learning.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LAB-002', 'Seed Germination Chamber', 'lab', 'LAB', 'mech', 'B2–B3', {
    purpose: 'Hold seeds at controlled temperature, humidity and light for a germination test.',
    principle: 'Controlled heating, humidity and photoperiod, mapped across the working volume and logged for the whole test.',
    params: [['Chamber temperature', '°C', '10 to 40', '0.06', '±0.5 across the working volume when loaded'], ['Relative humidity', '% RH', '40 to 99', '0.1', '±5'], ['Photoperiod', 'h/day', '0 to 24', '0.1', 'Set and logged']],
    comp: ['Temperature control', 'Humidity control', 'Lighting', 'Data logger', 'Independent over-temperature cut-out'],
    ch: [['t1', 'Temperature, top shelf', 'ow', 'Mapping means several sensors, not one'],
      ['t2', 'Temperature, bottom shelf', 'ow', 'The spread between shelves is part of the specification'],
      ['rh', 'Chamber humidity', 'an', 'Near the trays, not near the humidifier'],
      ['heat', 'Heater output', 'dout', 'Through a relay, with an independent thermostat in series'],
      ['lamp', 'Light output', 'dout', 'Switched on the photoperiod schedule']],
    mech: 'An insulated cabinet with a circulation fan, trays on mapped shelves, a door seal that can be replaced, and the independent over-temperature cut-out wired in series with the heater.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LAB-003', 'Seed Counting System', 'lab', 'CAMERA', 'imaging', 'B1–B3', {
    purpose: 'Count seeds quickly and repeatably for germination and purity tests.',
    principle: 'Optical detection and image processing of separated seeds, or an interrupter counting seeds as they fall.',
    params: [['Seed count', 'count', '1 to 2000', '1', '±1 % against a hand count'], ['Throughput', 'seeds/s', '1 to 50', '1', 'Limited by separation, not by the detector']],
    comp: ['Camera or optical interrupter', 'Feeding mechanism', 'Backlight or tray', 'Counting software'],
    ch: [['cam', 'Tray camera', 'pi', 'Counting from a backlit spread tray'],
      ['gate', 'Falling-seed interrupter', 'pulse', 'An independent count that the image count can be checked against'],
      ['vib', 'Feeder vibrator', 'dout', 'Separation again: two seeds together are one count']],
    mech: 'A hopper and vibratory chute feeding a backlit tray, with a drop gate past the optical interrupter.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LAB-004', 'Sample Drying Oven', 'lab', 'LAB', 'mech', 'B2–B3', {
    purpose: 'Dry samples at a controlled temperature, which is the reference method behind every moisture measurement on this site.',
    principle: 'Resistive heating with forced circulation, controlled to a set point and mapped across the working volume, with an independent over-temperature cut-out.',
    params: [['Working temperature', '°C', '40 to 130', '0.5', '±2 across the loaded volume at 105 °C'], ['Recovery after door opening', 'min', '1 to 20', '0.1', 'Measured and stated'], ['Cut-out set point', '°C', '110 to 150', '1', 'Independent of the controller and tested']],
    comp: ['Heating element', 'Circulation fan', 'Controller', 'Temperature sensors', 'Independent thermal cut-out', 'Thermal protection'],
    ch: [['t1', 'Shelf temperature, front', 'ow', 'Mapped position'],
      ['t2', 'Shelf temperature, rear', 'ow', 'Mapped position; the rear is usually hotter'],
      ['t3', 'Air inlet temperature', 'ow', 'Shows what the controller is actually controlling'],
      ['heat', 'Heater contactor', 'dout', 'Solid-state relay, with the independent cut-out in series'],
      ['door', 'Door switch', 'din', 'Records every door opening, which explains most temperature excursions']],
    mech: 'An insulated cabinet with a circulation fan, perforated shelves, a glanded sensor entry and a mains compartment that is physically separated from the electronics. The independent cut-out is a mechanical thermostat, not a software limit.',
    note: 'This is a mains-powered heater and the most hazardous build in the laboratory school. It is a B2–B3 project only with the independent cut-out proven by test, correct earthing and a residual current device.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LAB-005', 'Soil Sieving Machine', 'lab', 'MACHINE', 'mech', 'B1–B3', {
    purpose: 'Separate soil or aggregate samples into size fractions.',
    principle: 'A stack of standard sieves is shaken for a fixed time and amplitude, and each fraction is weighed.',
    params: [['Sieve apertures', 'mm', '0.063 to 20', 'Standard series', 'Verified against the sieve standard'], ['Shaking time', 'min', '1 to 30', '0.1', 'Fixed: the result depends on it'], ['Fraction mass', 'g', '0 to 2000', '0.1', '±0.2 on the balance']],
    comp: ['Sieve stack', 'Shaking mechanism', 'Timer', 'Clamping system', 'Balance'],
    ch: [['motor', 'Shaker motor', 'dout', 'Run for a fixed time by the controller, not by eye'],
      ['time', 'Cycle timer', 'din', 'Start button; the cycle is recorded with the sample'],
      ['mass', 'Fraction balance', 'hx', 'Each fraction weighed and the total checked against the input mass']],
    mech: 'A clamped sieve stack on a balanced eccentric or vibratory base, bolted down, with a guard over the mechanism and a dust extraction point.',
    note: 'Soil dust is a respiratory hazard and the mechanism is a trap hazard. Guarding and extraction come with the machine, not after it.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LAB-006', 'Laboratory Sample Tracking System', 'lab', 'GATEWAY', 'gateway', 'B1–B2', {
    purpose: 'Make sure every measurement can be traced back to the right sample.',
    principle: 'A unique code is printed and attached at sampling, read at every step, and stored with every measurement.',
    params: [['Code read rate', '%', '0 to 100', '0.1', 'Measured on real, dirty labels, not clean ones'], ['Duplicate code rate', 'count', '0', '1', 'Must be zero: duplicate identities corrupt every later result']],
    comp: ['Barcode or QR reader', 'Labels', 'Local database', 'Sample management software'],
    ch: [['scan', 'Barcode reader', 'uart:modbus', 'Serial reader; every scan is timestamped with the station identity'],
      ['ok', 'Accept indicator', 'dout', 'Immediate feedback that the scan was accepted'],
      ['err', 'Reject indicator', 'dout', 'A failed scan must be visible, not silent']],
    mech: 'A station with the reader at a fixed working distance, a label printer and a holder for the sample while it is read.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-LAB-007', 'Laboratory Environmental Monitoring System', 'lab', 'SYSTEM', 'hygro', 'B1–B2', {
    purpose: 'Record the laboratory conditions that every calibration certificate has to state.',
    principle: 'Temperature, humidity and pressure logged continuously at the bench where the measurements happen.',
    params: [['Bench temperature', '°C', '10 to 40', '0.06', '±0.3'], ['Relative humidity', '% RH', '20 to 80', '0.1', '±3'], ['Barometric pressure', 'hPa', '800 to 1100', '0.1', '±1']],
    comp: ['Temperature and humidity sensors', 'Pressure sensor', 'Logger', 'Display'],
    ch: [['tbench', 'Bench temperature', 'ow', 'At the working height, away from equipment that heats'],
      ['rh', 'Humidity', 'an', 'Same air mass'],
      ['pabs', 'Barometric pressure', 'an', 'Needed for gas and balance work'],
      ['door', 'Door open contact', 'din', 'Explains the excursions']],
    mech: 'A small bench unit with a clear display, so the conditions are visible at the moment a calibration is performed, not only in a log afterwards.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 12 ELECTRONICS (ACA-SCH-012) */
  Eq('ACA-ELEC-001', 'Arduino Measurement Controller', 'elec', 'GATEWAY', 'gateway', 'B1', {
    purpose: 'The starting board: read a few sensors, print them on a serial line, and understand every step.',
    principle: 'A microcontroller samples analog and digital inputs on a fixed schedule and prints a CSV line, with missing readings reported as NA.',
    params: [['ADC resolution', 'bits', '10', '—', '10-bit on an AVR board: 4.9 mV per count at 5 V'], ['Sample interval', 'ms', '100 to 60 000', '1', 'Set in firmware and printed in the header']],
    comp: ['Arduino board', 'Breadboard', 'Basic sensors', 'Display', 'Simple enclosure'],
    ch: [['an0', 'General analog input', 'an', 'The first thing to measure is a known divider, so the reading can be predicted'],
      ['temp', 'Digital temperature sensor', 'ow', 'The first digital protocol, bit-banged so nothing is hidden'],
      ['btn', 'Input button', 'din', 'Pulled up, debounced'],
      ['led', 'Indicator output', 'dout', 'Heartbeat']],
    mech: 'A board on standoffs in a plastic case with a cut-out for the USB socket: enough to stop a short circuit on the bench.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-ELEC-002', 'ESP32 Sensor Node', 'elec', 'GATEWAY', 'gateway', 'B1–B2', {
    purpose: 'A battery-powered node that measures, sleeps and reports on the local network.',
    principle: 'Deep sleep between samples, a timestamp from a clock that survives sleep, and a local publish rather than an internet service.',
    params: [['Sleep current', 'µA', '10 to 500', '1', 'Measured, not quoted from the data sheet'], ['Wake interval', 's', '10 to 3600', '1', 'Recorded with the data'], ['Battery life', 'days', '1 to 365', '1', 'Calculated from measured currents, then verified']],
    comp: ['ESP32 board', 'Sensors', 'Battery and protection', 'Local network access'],
    ch: [['temp', 'Temperature sensor', 'ow', 'Representative digital channel'],
      ['an0', 'Analog sensor', 'an', 'Note the ESP32 ADC is not linear near the rails: calibrate it'],
      ['vbat', 'Battery voltage', 'an', 'Through a divider that is switched off during sleep, or it drains the battery'],
      ['led', 'Status output', 'dout', 'Brief flash only: an always-on indicator costs more than the measurement']],
    mech: 'A sealed box with the antenna area free of metal, a battery holder, and a reset hole rather than a reset button.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-ELEC-003', 'Raspberry Pi Data Acquisition Gateway', 'elec', 'GATEWAY', 'gateway', 'B2–B3', {
    purpose: 'Collect from several instruments, store the readings, and serve them on the local network.',
    principle: 'The gateway owns the clock, the database and the error log; the microcontrollers own the sensors.',
    params: [['Devices served', 'count', '1 to 32', '1', 'Limited by ports and bus loading'], ['Storage', 'days', '30 to 3650', '1', 'Card dependent; stated in the configuration'], ['Lost-sample rate', '%', '0 to 100', '0.01', 'Counted and reported, never hidden']],
    comp: ['Raspberry Pi', 'USB and serial interfaces', 'RS485 adapter', 'Storage', 'Local database', 'UPS or safe shutdown'],
    ch: [['ser', 'Instrument serial link', 'uart:modbus', 'Polls Modbus RTU devices on RS485'],
      ['pwr', 'Power-fail signal', 'din', 'Triggers a clean shutdown so the database is not corrupted'],
      ['temp', 'Cabinet temperature', 'ow', 'A Pi in a sealed box in a greenhouse will throttle'],
      ['led', 'Status output', 'dout', 'Shows the service is running']],
    mech: 'A DIN-rail cabinet with the Pi, the RS485 adapter and a supply, with field terminals below and ventilation that does not let water in.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-ELEC-004', 'Precision Analog Measurement Board', 'elec', 'SENSOR', 'reference', 'B3', {
    purpose: 'The front end the precision instruments in this catalog depend on.',
    principle: 'An instrumentation amplifier, a precision ADC and a stable reference, with the analog ground arranged so the digital side cannot corrupt it.',
    params: [['Resolution', 'bits', '16 to 24', '—', 'Effective bits are fewer than nominal: measure them'], ['Input noise', 'µV rms', '1 to 50', '0.1', 'Measured with the input shorted'], ['Reference drift', 'ppm/°C', '2 to 50', '1', 'From the reference data sheet, verified over temperature']],
    comp: ['Instrumentation amplifier', 'Precision ADC', 'Reference voltage', 'Filtering', 'Protection'],
    ch: [['dif1', 'Differential input 1', 'ads', 'Shorted-input noise measurement comes before any sensor'],
      ['dif2', 'Differential input 2', 'ads', 'Second channel for ratio measurements'],
      ['tref', 'Board temperature', 'ow', 'Drift measurements need it']],
    mech: 'A two-layer board with a single analog ground pour, the reference away from heat sources, and screw terminals for the inputs.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-ELEC-005', 'Programmable Sensor Interface Board', 'elec', 'GATEWAY', 'gateway', 'B2–B3', {
    purpose: 'One board that can be configured for the different sensor types in this catalog.',
    principle: 'Selectable front ends — voltage, current loop, bridge, pulse and digital — with the configuration recorded so a reading can always be interpreted.',
    params: [['Channels', 'count', '4 to 16', '1', 'Per board'], ['Input types', 'count', '5', '—', 'Voltage, 4–20 mA, bridge, pulse, digital bus'], ['Crosstalk', '%', '0 to 1', '0.01', 'Measured channel to channel, not assumed to be zero']],
    comp: ['Multiplexed front end', 'Jumper or software range selection', 'ADC', 'Microcontroller', 'Terminal blocks'],
    ch: [['ch1', 'Configurable channel 1', 'ads', 'Range and type recorded in the configuration block'],
      ['ch2', 'Configurable channel 2', 'ads', 'As above'],
      ['pulse1', 'Pulse channel', 'pulse', 'Interrupt-counted'],
      ['temp', 'Board temperature', 'ow', 'Part of every measurement record']],
    mech: 'A board with clearly silkscreened channel numbers that match the firmware and the CSV header, because a mislabelled channel is a wrong measurement.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-ELEC-006', 'Battery-Powered Measurement Instrument', 'elec', 'SYSTEM', 'gateway', 'B2–B3', {
    purpose: 'A field instrument that runs for a season without being charged.',
    principle: 'Energy budget first: measure every current, compute the battery life, then verify it by running the instrument down.',
    params: [['Average current', 'mA', '0.01 to 100', '0.01', 'Measured over a full duty cycle, not at one moment'], ['Battery capacity', 'Ah', '1 to 100', '0.1', 'Nameplate, derated for temperature'], ['Run time', 'days', '1 to 365', '1', 'Calculated, then verified by a discharge test']],
    comp: ['Low-power microcontroller', 'Battery and protection circuit', 'Charge controller', 'Low-quiescent regulator', 'Sensors'],
    ch: [['vbat', 'Battery voltage', 'an', 'Through a switched divider'],
      ['ibat', 'Load current', 'ads', 'Across a shunt: the energy budget needs a measurement, not an estimate'],
      ['temp', 'Battery temperature', 'ow', 'Capacity falls and charging must stop below freezing'],
      ['chg', 'Charge enable', 'dout', 'Inhibited below 0 °C for lithium chemistries']],
    mech: 'A sealed enclosure with the battery in a fire-safe compartment, a fuse at the battery terminal, and a connector that cannot be reversed.',
    note: 'Lithium cells vent and burn if charged cold, over-charged or short-circuited. The protection circuit, the fuse and the temperature interlock are part of the instrument, not accessories.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-ELEC-007', 'Industrial Signal Conditioning Board', 'elec', 'GATEWAY', 'gateway', 'B3–B4', {
    purpose: 'Interface field sensors and long cables to a logger without destroying it.',
    principle: 'Isolation, protection and defined failure: surge suppression, current-loop inputs and galvanic isolation between field wiring and logic.',
    params: [['Isolation voltage', 'V rms', '500 to 2500', '—', 'From the isolator specification'], ['Input protection', 'V', '±30 to ±60', '1', 'Survives a reversed or mis-wired field connection'], ['Channel accuracy', '% of span', '0.05 to 0.5', '0.01', 'After isolation, which costs accuracy']],
    comp: ['Isolated amplifiers or digital isolators', 'Current-loop inputs', 'Surge protection', 'Isolated supply', 'Field terminals'],
    ch: [['loop1', '4–20 mA input 1', 'an', 'Through a 250 Ω precision resistor; 0 mA is a detectable fault, not a zero reading'],
      ['loop2', '4–20 mA input 2', 'an', 'As above'],
      ['din1', 'Isolated digital input', 'din', 'Volt-free contact from the field'],
      ['temp', 'Board temperature', 'ow', 'Part of the measurement record']],
    mech: 'A DIN-rail board with field terminals on one side and logic on the other, with the isolation barrier visible as a clear gap in the copper.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-ELEC-008', 'Custom PCB Development Project', 'elec', 'SYSTEM', 'reference', 'B2–B4', {
    purpose: 'Turn one of the breadboard instruments in this catalog into a made board.',
    principle: 'Schematic, netlist, layout, fabrication, assembly and bring-up, with a test plan written before the board is ordered.',
    params: [['Board layers', 'count', '2 to 4', '1', 'Two layers suffice for every instrument in this catalog'], ['Minimum track and clearance', 'mm', '0.15 to 0.3', '0.01', 'Set by what your board house can make'], ['Bring-up yield', '%', '0 to 100', '1', 'Recorded honestly: first boards usually have a fault']],
    comp: ['Schematic capture and PCB tool', 'Board house', 'Assembly tools', 'Test points', 'Bring-up procedure'],
    ch: [['tp1', 'Supply test point', 'an', 'Measured before any device is powered'],
      ['tp2', 'Reference test point', 'ads', 'Checked against a meter before trusting any reading'],
      ['temp', 'Board temperature', 'ow', 'Part of bring-up: a hot device is a wiring error']],
    mech: 'Mounting holes that match the enclosure, connectors on one edge, test points reachable with a probe, and a silkscreen that names every terminal as the firmware names it.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 13 IoT (ACA-SCH-013) */
  Eq('ACA-IOT-001', 'Local Wireless Sensor Node', 'iot', 'GATEWAY', 'gateway', 'B1–B2', {
    purpose: 'Send readings from a field position to a local gateway without any internet service.',
    principle: 'A node samples, timestamps and transmits on the local network only, keeping its readings until the gateway confirms it has them.',
    params: [['Transmission interval', 's', '30 to 3600', '1', 'Recorded with the data'], ['Packet loss', '%', '0 to 100', '0.01', 'Counted by sequence number, not assumed to be zero'], ['Link margin', 'dB', '0 to 40', '1', 'Measured at the installed position, not at the bench']],
    comp: ['Microcontroller with a local radio', 'Sensors', 'Antenna', 'Battery and protection', 'Enclosure'],
    ch: [['temp', 'Temperature sensor', 'ow', 'Representative channel'],
      ['an0', 'Analog sensor', 'an', 'Representative analog channel'],
      ['vbat', 'Battery voltage', 'an', 'Every remote node must report its own health'],
      ['led', 'Transmit indicator', 'dout', 'Brief flash on transmit']],
    mech: 'A sealed box on a post with the antenna vertical and clear, cable glands downward, and a battery compartment that can be changed in the field with gloves on.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IOT-002', 'RS485 Sensor Gateway', 'iot', 'GATEWAY', 'gateway', 'B2', {
    purpose: 'Poll industrial sensors over a long two-wire cable.',
    principle: 'RS485 differential signalling with a single master, correct termination and biasing, and a CRC on every frame.',
    params: [['Cable length', 'm', '10 to 1200', '1', 'Depends on baud rate and cable; state both'], ['Devices', 'count', '1 to 32', '1', 'Per segment, without repeaters'], ['Frame error rate', '%', '0 to 100', '0.01', 'Measured over 24 hours, as the ICD interface tests require']],
    comp: ['RS485 transceiver', 'Termination and bias resistors', 'Microcontroller', 'Surge protection', 'Field terminals'],
    ch: [['bus', 'RS485 bus', 'uart:modbus', 'Modbus RTU master; every failed frame is logged with its address'],
      ['term', 'Termination jumper state', 'din', 'Recorded, because a bus terminated in the wrong place fails intermittently'],
      ['temp', 'Cabinet temperature', 'ow', 'Equipment record']],
    mech: 'A DIN-rail enclosure with A, B and screen terminals clearly marked, termination on a visible jumper, and a drawing of the bus kept inside the lid.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IOT-003', 'Modbus Agricultural Monitoring Device', 'iot', 'GATEWAY', 'gateway', 'B2–B3', {
    purpose: 'Read commercial agricultural sensors that speak Modbus, correctly.',
    principle: 'Every device has a register map: address, function code, data type, byte order and scaling factor. Reading it wrong gives a plausible wrong number rather than an error.',
    params: [['Registers polled', 'count', '1 to 125', '1', 'Per request, by the protocol'], ['Poll interval', 's', '1 to 600', '1', 'Recorded with the data'], ['Scaling factor', 'per register', '—', '—', 'Taken from the register map and stored with the configuration']],
    comp: ['RS485 interface', 'Microcontroller', 'Register map documentation', 'Configuration storage', 'Logger'],
    ch: [['bus', 'Modbus RTU link', 'uart:modbus', 'Reads holding and input registers; identity register checked first'],
      ['err', 'Error indicator', 'dout', 'A visible signal that a device stopped answering'],
      ['temp', 'Cabinet temperature', 'ow', 'Equipment record']],
    mech: 'A cabinet with one terminal pair per device run and a laminated register map inside the door. The documentation is part of the instrument.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IOT-004', 'Local MQTT Data Gateway', 'iot', 'GATEWAY', 'gateway', 'B2–B3', {
    purpose: 'Distribute readings around a farm network without any cloud service.',
    principle: 'A local broker, a structured topic tree, authenticated clients, and a retained last value so a new subscriber immediately knows the state.',
    params: [['Topics', 'count', '1 to 1000', '1', 'Structured as the ICD topic tree specifies'], ['Message rate', 'messages/s', '0.01 to 100', '0.01', 'Measured at the broker'], ['Delivery', 'QoS level', '0 to 2', '—', 'Stated per topic: it decides what happens when the link drops']],
    comp: ['Local broker on the gateway', 'Client devices', 'Authentication', 'Local network', 'Logger'],
    ch: [['bus', 'Device serial link', 'uart:modbus', 'Readings arrive from the instruments and are published locally'],
      ['net', 'Network link status', 'din', 'Published messages are useless if nothing is connected'],
      ['temp', 'Cabinet temperature', 'ow', 'Equipment record']],
    mech: 'Nothing new mechanically: it is the gateway cabinet with the broker running on it. The engineering is in the topic design and the authentication.',
    note: 'An unauthenticated broker on a farm network lets anyone publish a command. Authentication and per-device authorisation are requirements, not options.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IOT-005', 'Multi-Sensor Field Data Logger', 'iot', 'GATEWAY', 'gateway', 'B2–B3', {
    purpose: 'One logger that reads mixed sensor types in the field and never loses a sample.',
    principle: 'Mixed analog, pulse, digital-bus and serial channels on a common schedule, written to local storage first and forwarded afterwards.',
    params: [['Channels', 'count', '4 to 24', '1', 'Mixed types'], ['Storage', 'days', '30 to 3650', '1', 'Card dependent'], ['Power autonomy', 'days', '1 to 365', '1', 'From the measured energy budget']],
    comp: ['Microcontroller', 'Mixed input front end', 'Storage', 'Real-time clock', 'Solar and battery power', 'Local radio or serial link'],
    ch: [['an0', 'Analog sensor', 'an', 'Representative analog channel'],
      ['temp', 'Temperature bus', 'ow', 'Several probes on one pair'],
      ['rain', 'Pulse sensor', 'pulse', 'Counting continues while the logger sleeps'],
      ['bus', 'Serial sensor', 'uart:modbus', 'An industrial sensor on RS485'],
      ['vbat', 'Battery voltage', 'an', 'Health channel']],
    mech: 'A pole-mounted sealed box with a solar panel bracket, glands sized for the cables used, and a card slot reachable without disturbing the field wiring.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-IOT-006', 'Industrial Agricultural Sensor Network', 'iot', 'SYSTEM', 'gateway', 'B3–B4', {
    purpose: 'A whole-farm measurement network that keeps working when parts of it do not.',
    principle: 'Segmented buses, a gateway per segment, local storage at every level, and a monitoring layer that reports what is missing.',
    params: [['Nodes', 'count', '10 to 200', '1', 'Across segments'], ['Availability', '%', '95 to 99.9', '0.01', 'Measured as samples received over samples expected'], ['Mean time to detect a failure', 'min', '1 to 1440', '1', 'A network that fails silently is worse than none']],
    comp: ['Segmented RS485 or wireless links', 'Segment gateways', 'Central local server', 'Monitoring and alerting', 'Documentation'],
    ch: [['bus', 'Segment bus', 'uart:modbus', 'Polled by the segment gateway'],
      ['net', 'Uplink status', 'din', 'Per segment'],
      ['pwr', 'Power status', 'din', 'Power failure is the most common cause of missing data'],
      ['temp', 'Cabinet temperature', 'ow', 'Equipment record']],
    mech: 'Cabinets at segment level with consistent terminal numbering across the farm, and an as-built drawing kept up to date. The drawing is what makes it maintainable.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-IOT-007', 'Offline Sensor Monitoring Dashboard', 'iot', 'SYSTEM', 'gateway', 'B2', {
    purpose: 'See the current state and the recent history of every instrument, with no internet connection.',
    principle: 'The gateway serves a page on the local network from its own database, showing the age of every reading and marking anything stale.',
    params: [['Reading age shown', 's', '0 to 86 400', '1', 'Shown for every channel: a stale reading that looks current is the worst failure'], ['History window', 'days', '1 to 3650', '1', 'From the local database'], ['Page load', 's', '0.1 to 5', '0.1', 'On the oldest device that must display it']],
    comp: ['Local server on the gateway', 'Local database', 'Browser clients', 'No internet dependency'],
    ch: [['bus', 'Instrument links', 'uart:modbus', 'The data the dashboard displays'],
      ['net', 'Client network', 'din', 'Link status'],
      ['temp', 'Cabinet temperature', 'ow', 'Shown as an equipment health channel']],
    mech: 'No new hardware: the display is a browser on whatever is to hand. The requirement that shapes it is that nothing may be fetched from the internet.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 14 AI MEASUREMENT (ACA-SCH-014) */
  Eq('ACA-AI-001', 'Plant Height AI Measurement', 'ai', 'SYSTEM', 'ai', 'B2–B3', {
    purpose: 'Measure plant height from images automatically.',
    principle: 'Segmentation finds the plant and the reference plane; height follows from the calibrated pixel scale, and the result is validated against pole measurements.',
    params: [['Plant height', 'mm', '50 to 2500', '1', 'Report bias and standard error against manual measurement on unseen plants'], ['Segmentation failure rate', '%', '0 to 100', '0.1', 'Frames the model refuses must be counted, not dropped quietly']],
    comp: ['Camera and calibration', 'Segmentation model', 'Reference measurement protocol', 'Local inference device'],
    ch: [['cam', 'Measurement camera', 'pi', 'Fixed geometry, scale target in frame'],
      ['dist', 'Independent distance check', 'us', 'An independent height measurement to validate against'],
      ['light', 'Lighting', 'dout', 'Consistent illumination']],
    mech: 'The plant growth station rig: the AI work changes the software, not the frame.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-AI-002', 'Leaf Area AI Measurement', 'ai', 'SYSTEM', 'ai', 'B2–B3', {
    purpose: 'Measure leaf area from images of plants in place, not detached leaves.',
    principle: 'Segmentation of leaves against a controlled background, area from the calibrated pixel scale, validated against a scanned reference.',
    params: [['Leaf area', 'cm²', '1 to 500', '0.01', 'Against scanned detached leaves from the same plants'], ['Occluded fraction', '%', '0 to 100', '0.1', 'Estimated and reported: hidden leaves are the limit of the method']],
    comp: ['Camera and calibration', 'Segmentation model', 'Flatbed scanner for reference', 'Local inference device'],
    ch: [['cam', 'Top-view camera', 'pi', 'Captures for segmentation'],
      ['light', 'Lighting', 'dout', 'Shadow-free light; a shadow is segmented as leaf'],
      ['turn', 'Turntable', 'dout', 'Several views reduce occlusion']],
    mech: 'The imaging booth from the plant school, with a scanner beside it for the destructive reference measurements.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-AI-003', 'Fruit Defect Detection System', 'ai', 'SYSTEM', 'ai', 'B2–B3', {
    purpose: 'Detect and classify fruit surface defects automatically.',
    principle: 'A detection or segmentation model over controlled images, validated per defect type against a marked reference set.',
    params: [['Recall per defect type', '%', '0 to 100', '0.1', 'Reported per type, against marked reference fruit'], ['Precision per defect type', '%', '0 to 100', '0.1', 'Reported alongside recall; one without the other is meaningless'], ['Inference time', 'ms', '10 to 2000', '1', 'On the device that will actually run it']],
    comp: ['Inspection camera rig', 'Annotated data set', 'Detection model', 'Local inference device', 'Validation protocol'],
    ch: [['cam', 'Inspection camera', 'pi', 'Several views per fruit'],
      ['stage', 'Rotating stage', 'dout', 'Turns the fruit between captures'],
      ['light', 'Cross-polarised lighting', 'dout', 'Gloss removal matters more than model size']],
    mech: 'The fruit inspection light tent, unchanged: what differs is that the images are now training and test data, so they need an identity and a date.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-AI-004', 'Seed Classification System', 'ai', 'SYSTEM', 'ai', 'B2–B3', {
    purpose: 'Classify seeds by species, variety group or damage.',
    principle: 'Images of separated seeds are classified by a trained model, validated against hand sorting by an experienced person.',
    params: [['Classification accuracy', '%', '0 to 100', '0.1', 'With a confusion matrix: one number hides which class fails'], ['Reject rate', '%', '0 to 100', '0.1', 'Seeds the model refuses to classify are a result, not a failure']],
    comp: ['Seed imaging rig', 'Annotated data set', 'Classification model', 'Local inference device'],
    ch: [['cam', 'Seed camera', 'pi', 'One capture per spread tray'],
      ['light', 'Backlight and top light', 'dout', 'Silhouette and surface features need different light'],
      ['vib', 'Spreader', 'dout', 'Separation is still a mechanical problem']],
    mech: 'The seed imaging rig from the imaging school.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-AI-005', 'Grain Defect Detection System', 'ai', 'SYSTEM', 'ai', 'B2–B3', {
    purpose: 'Find broken, shrivelled, stained or insect-damaged kernels.',
    principle: 'Per-kernel classification on separated grain images, validated against a grader’s hand assessment of the same kernels.',
    params: [['Damaged kernels', '% by count', '0 to 50', '0.1', 'Against hand assessment of the same sample'], ['Per-class recall', '%', '0 to 100', '0.1', 'Damage types fail differently; report them separately']],
    comp: ['Grain imaging rig', 'Annotated data set', 'Classification model', 'Local inference device'],
    ch: [['cam', 'Grain camera', 'pi', 'Same geometry as the grain size analyzer'],
      ['light', 'Dual illumination', 'dout', 'Backlight for outline, top light for surface'],
      ['vib', 'Spreader', 'dout', 'Touching kernels are the main source of error']],
    mech: 'The grain imaging rig, shared with the size and colour analyzers.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-AI-006', 'Livestock Body Measurement AI', 'ai', 'SYSTEM', 'ai', 'B3–B4', {
    purpose: 'Estimate body dimensions and weight from depth images.',
    principle: 'A model maps depth features to dimensions or weight, fitted against scale weights and tape measurements on the same animals.',
    params: [['Weight estimate', 'kg', '20 to 1000', '0.1', 'Report bias and standard error against scale weights on unseen animals'], ['Usable frame rate', '%', '0 to 100', '0.1', 'Posture rejection is part of the method']],
    comp: ['Depth camera gantry', 'RFID identity', 'Scale for reference weights', 'Model', 'Validation protocol'],
    ch: [['cam', 'Depth camera', 'pi', 'Posture-filtered frames only'],
      ['tag', 'RFID reader', 'uart:modbus', 'Identity links images to scale weights'],
      ['mass', 'Reference scale', 'hx', 'The reference the model is fitted and validated against'],
      ['trig', 'Presence sensor', 'din', 'Capture trigger']],
    mech: 'The livestock gantry with the weigh platform in line, so an animal is imaged and weighed in the same pass. Without that, the reference data is never good enough.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-AI-007', 'Plant Disease Image Analysis', 'ai', 'SYSTEM', 'ai', 'B2–B4', {
    purpose: 'Identify plant disease symptoms from images.',
    principle: 'A classifier over leaf or canopy images, validated against a diagnosis made by a qualified plant pathologist, not against internet labels.',
    params: [['Top-1 accuracy', '%', '0 to 100', '0.1', 'On independently diagnosed images, with a confusion matrix'], ['Abstention rate', '%', '0 to 100', '0.1', 'Images outside the trained set must be refused, not guessed']],
    comp: ['Camera rig or handheld camera', 'Expert-diagnosed data set', 'Classification model', 'Local inference device'],
    ch: [['cam', 'Leaf camera', 'pi', 'Controlled distance and lighting'],
      ['light', 'Illumination', 'dout', 'Symptom colour depends entirely on the light'],
      ['tleaf', 'Leaf temperature', 'ow', 'Context for the record']],
    mech: 'A hand-held or booth rig with a fixed working distance and a scale and colour reference in the frame.',
    note: 'Disease diagnosis guides treatment, including pesticide use. A model output is a suggestion for a qualified person to check, and this page says so wherever the result is used.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-AI-008', 'Agricultural Spectral Classification', 'ai', 'SYSTEM', 'ai', 'B3–B4', {
    purpose: 'Classify or quantify material properties from spectra.',
    principle: 'Chemometric modelling: spectra are preprocessed, a model is fitted against reference laboratory values, and it is validated on an independent sample set.',
    params: [['Standard error of prediction', 'units of the property', '—', '—', 'The figure that matters, in the units of the property'], ['Ratio of performance to deviation', 'dimensionless', '0 to 10', '0.1', 'Used with care: the published critique of this indicator is in the references'], ['Calibration samples', 'count', '30 to 1000', '1', 'Too few samples is the usual reason a model fails later']],
    comp: ['Spectrometer', 'Reference laboratory analyses', 'Preprocessing and modelling software', 'Independent validation set'],
    ch: [['spec', 'Spectrometer', 'uart:modbus', 'Raw spectra are stored, never only the model output'],
      ['temp', 'Sample temperature', 'ow', 'Water bands move with temperature'],
      ['light', 'Illumination', 'dout', 'Lamp warm-up is part of the procedure']],
    mech: 'A sample presentation cell with a fixed path and a repeatable fill, plus a white reference standard holder.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-AI-009', 'Automated Agricultural Measurement Inspection', 'ai', 'SYSTEM', 'ai', 'B3–B4', {
    purpose: 'Check the measurements themselves: find sensors that have drifted, stuck or failed.',
    principle: 'Rules and models over the measurement record — range checks, rate-of-change limits, cross-channel consistency and comparison between redundant sensors — so a bad sensor is found by the data, not by a surprise.',
    params: [['False alarm rate', '%', '0 to 100', '0.1', 'Measured on a period with no known faults'], ['Detection delay', 'h', '0 to 168', '0.1', 'From fault injection tests'], ['Rules applied', 'count', '5 to 100', '1', 'Each one documented with its limits']],
    comp: ['Measurement database', 'Rule engine', 'Anomaly model', 'Alerting', 'Fault injection test set'],
    ch: [['bus', 'Instrument data', 'uart:modbus', 'The measurements being inspected'],
      ['temp', 'Reference temperature channel', 'ow', 'A trusted channel to cross-check against'],
      ['alarm', 'Alert output', 'dout', 'Local indication that something needs attention']],
    mech: 'No new hardware; the deliverable is a documented set of checks and the evidence that they catch injected faults.',
    note: 'This is the project that makes the other 127 trustworthy. A measurement system without fault detection does not know when it is lying.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ============================================================ 15 CALIBRATION AND METROLOGY (ACA-SCH-015) */
  Eq('ACA-MET-001', 'Temperature Calibration System', 'met', 'SYSTEM', 'reference', 'B2–B3', {
    purpose: 'Calibrate the temperature channels every other school depends on.',
    principle: 'Comparison in a stirred bath against a reference thermometer, with an ice point as an intrinsic fixed point.',
    params: [['Calibration range', '°C', '0 to 80', '0.06', 'Bath dependent'], ['Bath stability', '°C', '0 to 0.1', '0.01', 'Measured over the whole comparison period'], ['Bath uniformity', '°C', '0 to 0.1', '0.01', 'Measured between the reference and the unit under test positions']],
    comp: ['Stirred water bath', 'Reference thermometer with a certificate', 'Ice point vessel', 'Multi-channel logger', 'Procedure and record forms'],
    ch: [['tref', 'Reference thermometer', 'ow', 'Its certificate uncertainty goes into every result it produces'],
      ['tuut1', 'Unit under test 1', 'ow', 'Beside the reference, at the same depth'],
      ['tuut2', 'Unit under test 2', 'ow', 'Several units can be calibrated in one run'],
      ['heat', 'Bath heater', 'dout', 'Through a relay with an independent cut-out'],
      ['stir', 'Stirrer', 'dout', 'An unstirred bath is not uniform, and uniformity is the measurement']],
    mech: 'An insulated bath with a stirrer, a probe rack that holds the reference and the units under test at the same depth, and an ice-point vessel with a stirring rod.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-MET-002', 'pH Calibration System', 'met', 'SYSTEM', 'reference', 'B1–B3', {
    purpose: 'Calibrate and verify pH instruments properly, and keep the records.',
    principle: 'Certified buffers at controlled temperature, measured in a fixed sequence, with the slope and offset recorded and judged against acceptance limits.',
    params: [['Buffer values', 'pH', '4.01 / 7.00 / 10.01', '0.01', 'From the certificate, with their own uncertainty'], ['Electrode slope', '% of theoretical', '85 to 105', '0.1', 'Below 85 % the electrode is replaced, not accepted'], ['Buffer temperature', '°C', '15 to 30', '0.06', '±0.2, because the buffer value itself depends on it']],
    comp: ['Certified buffers', 'Temperature-controlled bath or room', 'Rinse and waste stations', 'Reference pH meter', 'Record forms'],
    ch: [['ph_uut', 'Instrument under test', 'an', 'Through its own front end, as it will be used'],
      ['ph_ref', 'Reference meter', 'an', 'A second channel for a comparison, not a substitute for buffers'],
      ['temp', 'Buffer temperature', 'ow', 'Recorded with every point']],
    mech: 'A bench with buffer bottles in a temperature-stable block, a rinse bottle, a waste vessel and an electrode holder, laid out so the sequence cannot be done in the wrong order.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-MET-003', 'EC Calibration System', 'met', 'SYSTEM', 'reference', 'B1–B3', {
    purpose: 'Determine cell constants and verify conductivity instruments.',
    principle: 'Reference solutions of certified conductivity at controlled temperature, with the cell constant computed and recorded for each cell.',
    params: [['Reference solutions', 'µS/cm', '84 / 1413 / 12 880', '1', 'From the certificate, at the stated temperature'], ['Cell constant', 'cm⁻¹', '0.1 to 10', '0.001', 'Computed per cell and recorded with its serial number'], ['Solution temperature', '°C', '15 to 30', '0.06', '±0.2']],
    comp: ['Certified conductivity standards', 'Temperature-stable block', 'Rinse and waste stations', 'Reference meter', 'Record forms'],
    ch: [['ec_uut', 'Cell under test', 'ads', 'Read through its own excitation circuit'],
      ['temp', 'Solution temperature', 'ow', 'The correction to 25 °C depends on it'],
      ['ec_ref', 'Reference meter', 'ads', 'Comparison channel']],
    mech: 'The same bench as the pH system, with separate rinse bottles: cross-contamination between standards is the usual error.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-MET-004', 'Weight Calibration System', 'met', 'SYSTEM', 'reference', 'B2–B3', {
    purpose: 'Calibrate the balances and load cells used across the catalog.',
    principle: 'Comparison against reference weights of a known class, at several points, in both directions, with repeat loadings.',
    params: [['Reference weight class', 'OIML class', 'M1 to F1', '—', 'Stated with every calibration; the class sets the achievable uncertainty'], ['Calibration points', 'count', '3 to 10', '1', 'Spanning the range, including zero'], ['Repeatability', 'g', '0 to 5', '0.01', 'Ten loadings at one point']],
    comp: ['Reference weight set with certificate', 'Gloves and tweezers', 'Stable bench', 'Environmental record', 'Calibration forms'],
    ch: [['mass_uut', 'Balance under test', 'hx', 'Raw counts recorded with every point'],
      ['temp', 'Bench temperature', 'ow', 'Required on the certificate'],
      ['level', 'Level switch', 'din', 'Levelling is checked and recorded before the first point']],
    mech: 'A heavy isolated bench, a weight set in its case, and a draught shield. Handling weights with bare hands changes them, which is why the gloves are part of the equipment list.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-MET-005', 'Pressure Calibration System', 'met', 'SYSTEM', 'reference', 'B3–B4', {
    purpose: 'Calibrate pressure and level instruments.',
    principle: 'Comparison against a reference gauge or a deadweight tester, with a hand pump generating the pressure and both instruments reading the same point.',
    params: [['Calibration range', 'bar', '0 to 10', '0.001', 'Pump and reference dependent'], ['Reference uncertainty', '% of reading', '0.05 to 0.5', '0.01', 'From the reference certificate'], ['Hysteresis', '% of span', '0 to 1', '0.01', 'Measured by sweeping up and down']],
    comp: ['Hand pump', 'Reference gauge with certificate', 'Fittings and seals', 'Unit under test adaptor', 'Record forms'],
    ch: [['p_uut', 'Transmitter under test', 'an', '4–20 mA through a precision resistor'],
      ['p_ref', 'Reference gauge', 'an', 'Or read manually and entered in the record'],
      ['temp', 'Ambient temperature', 'ow', 'Required on the certificate']],
    mech: 'A rig with the pump, a bleed valve and both instruments on the same manifold, tested with water rather than air wherever the range allows.',
    note: 'Pressure rigs store energy. Use water, keep the volume small, fit a relief device, and never improvise a fitting.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-MET-006', 'Flow Calibration System', 'met', 'SYSTEM', 'reference', 'B3–B4', {
    purpose: 'Determine and verify the constants of flow meters.',
    principle: 'The gravimetric or volumetric method: water is diverted into a weighed or measured vessel for a timed period, and the collected quantity is compared with the meter total.',
    params: [['Collected volume', 'L', '1 to 200', '0.01', 'By mass, using water density at the measured temperature'], ['Collection time', 's', '30 to 600', '0.01', 'Long enough that start and stop errors are small'], ['Meter error', '% of reading', '-10 to 10', '0.01', 'At several flow rates across the range']],
    comp: ['Diverter', 'Weighing vessel or calibrated measure', 'Timer', 'Pump and flow control', 'Thermometer', 'Record forms'],
    ch: [['flow_uut', 'Meter under test', 'pulse', 'Pulses counted over exactly the collection period'],
      ['mass', 'Collection vessel', 'hx', 'Mass is a better measurement than volume: water density is known'],
      ['temp', 'Water temperature', 'ow', 'Density, and therefore volume, depend on it'],
      ['divert', 'Diverter actuator', 'dout', 'Its travel time is a systematic error that must be measured']],
    mech: 'A closed loop with a pump, a control valve, the meter under test, a fast diverter and a vessel on a platform scale. The diverter’s travel time is the main limit on the accuracy of the whole rig.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-MET-007', 'Optical Measurement Calibration System', 'met', 'SYSTEM', 'reference', 'B3–B4', {
    purpose: 'Calibrate the optical instruments: colour, turbidity, reflectance and light.',
    principle: 'Certified reference materials — colour tiles, formazin turbidity standards, reflectance panels — measured under the instrument’s own conditions.',
    params: [['Turbidity standards', 'NTU', '0.1 to 1000', '0.1', 'From the certificate'], ['Reflectance panel', '% reflectance', '2 to 99', '0.1', 'Per band, from the certificate'], ['Colour tiles', 'L*a*b*', '—', '0.01', 'From the certificate, with their own uncertainty']],
    comp: ['Formazin or polymer turbidity standards', 'Reflectance panels', 'Colour reference tiles', 'Controlled illumination', 'Record forms'],
    ch: [['opt_uut', 'Instrument under test', 'ads', 'Read in its own geometry: a calibration in another geometry does not transfer'],
      ['ref_det', 'Reference detector', 'ads', 'Monitors the source so lamp drift is not read as sample change'],
      ['temp', 'Ambient temperature', 'ow', 'Detector and source both depend on it']],
    mech: 'A dark bench with a lamp of stable output, holders that present each standard in exactly the instrument’s measurement geometry, and a cabinet to keep the standards clean and dark.',
    status: 'REQUIREMENTS_DEFINED'
  });
  Eq('ACA-MET-008', 'Sensor Calibration and Uncertainty Analyzer', 'met', 'SYSTEM', 'reference', 'B2–B4', {
    purpose: 'Turn raw calibration readings into a fitted model, residuals and a stated uncertainty.',
    principle: 'Least-squares fitting of the calibration model, examination of the residuals, and combination of the contributing uncertainties into a stated figure with a coverage factor.',
    params: [['Calibration points', 'count', '3 to 20', '1', 'With repeats at each point'], ['Residual standard deviation', 'units of the measurand', '—', '—', 'Reported with the fit, always'], ['Expanded uncertainty', 'units of the measurand', '—', '—', 'With the coverage factor stated, usually k = 2']],
    comp: ['Calibration data capture', 'Fitting and statistics software', 'Reference standard certificates', 'Report generator'],
    ch: [['uut', 'Instrument under test', 'ads', 'Raw readings only; corrections are applied downstream, never in the record'],
      ['ref', 'Reference standard', 'ads', 'With its certificate uncertainty entered by hand'],
      ['temp', 'Environment temperature', 'ow', 'Part of every record']],
    mech: 'No hardware of its own: it is the software and the procedure that every other calibration system in this school feeds.',
    note: 'The point of this project is that a correction without an uncertainty is not a calibration. It is also where accuracy, precision and resolution stop being used interchangeably.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-MET-009', 'Measurement Repeatability Testing System', 'met', 'SYSTEM', 'reference', 'B2–B3', {
    purpose: 'Measure how much an instrument varies when nothing has changed.',
    principle: 'Repeated measurements of the same stable artefact under unchanged conditions give repeatability; changing the operator, the day or the instrument gives reproducibility. They are different numbers and are reported separately.',
    params: [['Repeats per condition', 'count', '10 to 100', '1', 'Enough that the standard deviation means something'], ['Repeatability (standard deviation)', 'units of the measurand', '—', '—', 'One operator, one day, one instrument'], ['Reproducibility (standard deviation)', 'units of the measurand', '—', '—', 'Across operators and days, which is always larger']],
    comp: ['Stable artefact or reference sample', 'Automated capture where possible', 'Environmental record', 'Statistics software'],
    ch: [['uut', 'Instrument under test', 'ads', 'Automated repeats remove the operator from the repeatability figure'],
      ['temp', 'Environment temperature', 'ow', 'Drift during the run shows up in the data'],
      ['trig', 'Repeat trigger', 'din', 'Marks each repeat in the record']],
    mech: 'A fixture that presents the same artefact in the same way every time: if the fixture varies, the figure describes the fixture.',
    status: 'DESIGN_IN_PROGRESS'
  });
  Eq('ACA-MET-010', 'Calibration Certificate Generator', 'met', 'GATEWAY', 'reference', 'B1–B2', {
    purpose: 'Produce the record that makes a calibration usable: what was measured, against what, under what conditions and with what uncertainty.',
    principle: 'Every field required by a defensible calibration record is captured at the time of measurement and printed together, with the raw observations retained.',
    params: [['Required fields', 'count', '12 to 20', '1', 'Instrument identity, standard identity and certificate, conditions, points, raw readings, model, uncertainty, operator, date, due date'], ['Records retained', 'years', '1 to 10', '1', 'Stated in the laboratory procedure']],
    comp: ['Calibration data capture', 'Template and report generator', 'Local database', 'Printer or PDF output'],
    ch: [['uut', 'Instrument under test', 'ads', 'Readings enter the record directly, which removes transcription errors'],
      ['temp', 'Environment temperature', 'ow', 'A required field, captured automatically'],
      ['ok', 'Record complete indicator', 'dout', 'Will not accept an incomplete record']],
    mech: 'A bench station beside the calibration rigs, so the record is made where the measurement happens rather than from memory afterwards.',
    status: 'DESIGN_IN_PROGRESS'
  });

  /* ------------------------------------------------------------------ exports */
  A.equipment = LIST;
  A.item = function (id) {
    if (!id) return null;
    id = String(id).toUpperCase();
    for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i];
    return null;
  };
  A.itemsOf = function (schoolKey) { return LIST.filter(function (e) { return e.school === schoolKey; }); };
  A.school = function (idOrKey) {
    if (!idOrKey) return null;
    var k = String(idOrKey).toLowerCase();
    for (var i = 0; i < A.schools.length; i++) if (A.schools[i].key === k || A.schools[i].id === String(idOrKey)) return A.schools[i];
    return null;
  };
  A.count = function () { return LIST.length; };
  /* ACA-CAT-001 §18 states 125 equipment projects. The numbered entries in §2–§16 total this many,
     which is what the site builds; the difference is noted in the review notes. */
  A.catalogClaim = 125;
})();
