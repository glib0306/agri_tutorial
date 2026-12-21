/* AgroRobot Academy — AgriMaker Academy: measurement archetypes.
   Each catalog item names a measurement principle. Items that share a principle share the physics,
   the calibration method and most of the failure modes, so that material is written once here and
   specialised per item by js/aca-sections.js. Written for this site, not taken from the documents. */
(function () {
  'use strict';
  var A = (window.AR.aca = window.AR.aca || {});
  function M(name, pro, con) { return { m: name, pro: pro, con: con }; }

  A.arch = {
    electrode: {
      title: 'Potentiometric electrode',
      science: 'A glass or ion-selective membrane develops a voltage against a reference electrode that follows the Nernst equation: about 59.16 mV per decade of ion activity at 25 °C, and the slope itself changes with absolute temperature. The signal source has an internal resistance of tens to hundreds of megohms, so the measuring circuit must draw almost no current. That is why a plain analog input cannot read a pH electrode directly and a buffer amplifier is always in the way.',
      methods: [M('Glass electrode with a high-impedance buffer', 'Standard method, wide range, well understood, cheap consumables', 'Fragile, ages, needs storage solution and frequent calibration'),
        M('Ion-selective electrode for a single ion', 'Direct reading of one ion such as nitrate or potassium', 'Interference from other ions, shorter life, needs method validation in your own matrix'),
        M('Colorimetric test kit', 'No electronics, very cheap, good for teaching', 'Coarse resolution, subjective reading, consumables for every sample')],
      cal: ['Bring the buffers and the sample to the same temperature and record it: the slope is temperature dependent.',
        'Rinse with distilled water and blot dry — never wipe, which charges the glass.',
        'Measure buffer 7.00 first and store the millivolt reading as the offset point.',
        'Measure the second buffer (4.01 for acid samples, 10.01 for alkaline) and store its millivolt reading.',
        'Fit pH = slope × volts + offset through the two points, and keep both raw millivolt readings in the record.',
        'Check the slope: a healthy electrode gives 90–105 % of the theoretical 59.16 mV per pH unit. Below that, replace the electrode rather than trusting the fit.'],
      drift: 'Expect a calibration to hold for one working day in soil suspensions and up to a week in clean solutions. An instrument that cannot say when it was last calibrated should refuse to give a reading.',
      troubles: [['Reading drifts slowly and never settles', 'Dry or dirty junction, or the reference electrolyte has run low'],
        ['Slope below 85 % at calibration', 'Electrode at the end of its life, or buffers out of date'],
        ['Reading jumps when something else switches on', 'A high-impedance input picking up noise: the cable screen or the ground star point is wrong'],
        ['Fine in buffer, wrong in soil', 'Suspension effect and sample preparation, not the instrument: fix the soil-to-water ratio and the settling time']],
      safety: ['Buffers and storage solutions are chemicals: follow the safety data sheet and wear eye protection.', 'Glass electrodes break, and the broken end is sharp.'],
      maint: ['Store the electrode wet in storage solution, never in distilled water.', 'Refill the reference electrolyte if the electrode is refillable.', 'Record every calibration: slope, offset and temperature.']
    },
    conductivity: {
      title: 'Electrical conductivity',
      science: 'Dissolved salts carry current. An alternating excitation between two or four electrodes produces a current that gives a conductance, which becomes conductivity once multiplied by the cell constant K (in cm⁻¹) found by calibration. Direct current is never used: it polarises the electrodes and electrolyses the sample. Conductivity rises roughly 1.9 % per °C, so readings are always reported corrected to 25 °C.',
      methods: [M('Two-electrode cell with AC excitation', 'Simple, cheap, good for clean solutions', 'Polarisation and fouling change the cell constant'),
        M('Four-electrode (Wenner) arrangement', 'Current and voltage electrodes are separate, so contact resistance stays out of the reading', 'More electrodes and wiring'),
        M('Electromagnetic induction survey instrument', 'No soil contact, covers ground quickly, the standard for salinity mapping', 'Gives a depth-weighted bulk value, needs its own calibration, expensive')],
      cal: ['Use at least two reference solutions that bracket your range — 1413 µS/cm and 12.88 mS/cm are the usual pair.',
        'Record the solution temperature with every reference reading.',
        'Compute the cell constant K from the known conductivity and the measured conductance.',
        'Apply the temperature correction to 25 °C before comparing anything with anything.',
        'Repeat with a clean, dry cell: a film on the electrodes shows up as a changed K.'],
      drift: 'The cell constant is what drifts. Re-check it weekly in field use and after anything that could coat the electrodes.',
      troubles: [['Readings fall steadily over weeks', 'Fouled electrodes: clean, then re-determine the cell constant'],
        ['Reading depends on how deep the probe is pushed', 'Contact area is changing: use a fixed insertion depth or a four-electrode cell'],
        ['Afternoon readings higher than morning ones at the same site', 'Temperature correction missing or wrong'],
        ['Unstable reading in dry soil', 'Not enough continuous water: soil EC needs a stated moisture condition, usually a saturated paste extract']],
      safety: ['Reference solutions are chemicals; dispose of them as the safety data sheet requires.', 'Keep the excitation low-voltage and isolated from mains.'],
      maint: ['Rinse the cell after every use and store it dry.', 'Re-determine K after cleaning, not before.']
    },
    capacitive: {
      title: 'Dielectric and capacitive measurement',
      science: 'Water has a relative permittivity near 80, dry soil minerals near 4 and air 1. Put a material between two plates or around a probe and its capacitance follows its water content. Capacitance sensors read permittivity at a single frequency; time domain reflectometry times a pulse along a waveguide and derives permittivity from the travel time. Either way the output becomes volumetric water content only after a calibration in that material.',
      methods: [M('Capacitive probe at a fixed frequency', 'Cheap, low power, no exposed metal to corrode', 'Strongly affected by salts, bulk density and installation gaps; needs a soil-specific calibration'),
        M('Time domain reflectometry', 'Closest to a reference method, less sensitive to salinity', 'Expensive electronics, careful waveguide installation'),
        M('Oven-dry gravimetric sampling', 'The reference everything else is calibrated against', 'Destructive, slow (24 h at 105 °C), one point in space and time')],
      cal: ['Take samples of the same material across the whole range, from air-dry to saturated.',
        'Read the sensor in each sample, then dry the sample at 105 °C for 24 h, weighing it before and after.',
        'Convert each sample to volumetric water content using its bulk density.',
        'Fit sensor output against volumetric water content — a second-order polynomial usually fits better than a straight line.',
        'Report the fit with its residual standard deviation and name the material it was fitted on: the curve does not transfer to another soil.'],
      drift: 'The electronics are stable; the calibration is not transferable. A factory curve used on an unknown soil is the single biggest error in this measurement.',
      troubles: [['Reading jumps when the probe is reinserted', 'Air gap along the probe: the hole must be a push fit'],
        ['Reads high in a saline soil', 'Salts raise the apparent permittivity at low frequency: calibrate in that soil or move to TDR'],
        ['Night readings differ from day readings at constant moisture', 'Temperature coefficient of the electronics, or condensation on the probe head'],
        ['Grain moisture disagrees with the laboratory', 'Bulk density of the filled cell is not repeatable: fill and level the same way every time']],
      safety: ['Nothing hazardous electrically. Ovens used for the reference method run at 105 °C: heat-resistant gloves and tongs.'],
      maint: ['Keep the probe surface clean and unscratched.', 'Re-check against oven-dry samples once a season.']
    },
    thermal: {
      title: 'Temperature measurement',
      science: 'Three practical sensors: a thermistor, whose resistance follows the Steinhart–Hart relation; an RTD such as a Pt100, nearly linear at about 0.385 Ω/°C; and a digital sensor such as the DS18B20, which converts on board and returns 12-bit values over a one-wire bus. Every one of them measures its own temperature, so the real engineering is thermal contact, shielding and self-heating, not the electronics.',
      methods: [M('Digital sensor on a 1-Wire bus', 'No analog front end, several sensors on one pair of wires, each with a unique 64-bit address', 'Resolution fixed at 0.0625 °C, conversion takes 750 ms, around ±0.5 °C uncalibrated'),
        M('Thermistor with a divider', 'Very cheap, high sensitivity around a chosen point', 'Non-linear, needs a reference resistor and attention to self-heating'),
        M('Pt100 RTD with a precision front end', 'Stable and nearly linear: the usual choice for a reference instrument', 'Needs a 3- or 4-wire connection and a precision current source')],
      cal: ['Make an ice bath from crushed ice and distilled water, stirred and settled: that is a true 0.00 °C point.',
        'Use a stirred water bath at a second temperature near the middle of your range, read against a reference thermometer.',
        'Record both the sensor reading and the reference, then fit a two-point offset and gain.',
        'Repeat the ice point at the end: if it has moved, the fault is in the sensor or the wiring, not the fit.'],
      drift: 'Digital sensors are stable for years. The usual error is a probe that is not at the temperature you believe it is.',
      troubles: [['Reads a degree or two high in sunlight', 'Radiation on the probe: use a ventilated radiation shield'],
        ['Every sensor on the bus reads 85.0 °C', 'That is the DS18B20 power-on value: the conversion never finished, usually a weak pull-up or too long a cable'],
        ['Reading lags the real temperature by minutes', 'Thermal mass of the probe or housing: smaller probe, better contact'],
        ['CRC errors on a long bus', 'Cable capacitance: shorten it, lower the pull-up, avoid star topologies']],
      safety: ['Boiling water and ovens burn: tongs and heat-resistant gloves at the upper reference point.'],
      maint: ['Check the ice point once a season — it needs no equipment and catches most faults.', 'Keep probe cables clear of heat sources and sharp edges.']
    },
    loadcell: {
      title: 'Force and mass by strain gauge',
      science: 'A load cell is a spring element carrying strain gauges in a Wheatstone bridge. Loading unbalances the bridge and produces a few millivolts per volt of excitation — typically 2 mV/V, so 5 V excitation gives about 10 mV at full load. That needs a low-noise, high-gain front end; the HX711 is the usual 24-bit choice. The mechanics dominate the error budget: side loads, off-centre loading, friction in the frame and temperature all appear as weight.',
      methods: [M('Single-point load cell under a platform', 'Cheap and tolerant of off-centre loads up to its rated platform size', 'Limited capacity; creep in a plastic mounting shows up as drift'),
        M('Several shear-beam cells with a summing junction', 'Large platforms and animal crushes, high capacity', 'Needs matched cells and careful levelling'),
        M('Comparison against a certified balance', 'The reference method for calibrating all of the above', 'Only valid at the masses your reference weights cover')],
      cal: ['Level the platform and let the cell settle under its own weight until the reading stops moving.',
        'Tare with the platform empty and record the raw count, not just the fact that you zeroed.',
        'Apply a reference mass near full scale and record the raw count.',
        'Span is (count_loaded − count_zero) / mass; store it with the reference mass used and its accuracy class.',
        'Check an intermediate mass for linearity and the return to zero after unloading for hysteresis.',
        'Repeat the whole sequence three times to get a repeatability figure: one calibration is not a result.'],
      drift: 'Zero drifts with temperature and with creep in the mount. Tare before each session and keep the tare value with the data.',
      troubles: [['Reading creeps for a minute after loading', 'Creep in the cell or a plastic mounting: allow a settling time or re-mount in metal'],
        ['Weight changes as the load moves across the platform', 'Corner error: adjust the mounting or use a cell rated for the platform size'],
        ['Noisy last digits', 'Vibration, or the amplifier shares a supply with a motor: average, and separate the supplies'],
        ['Zero shifts between morning and afternoon', 'Temperature: tare more often, or compensate with a temperature channel']],
      safety: ['Falling masses crush fingers. Fit a guard and never put a hand under a raised load.', 'An animal crush must be designed so the animal cannot be trapped and the operator cannot be pinned.'],
      maint: ['Keep the platform clean and the space under it clear.', 'Re-check the span against a reference mass monthly and after moving the instrument.']
    }
  };

  A.arch['optical-abs'] = {
    title: 'Optical transmittance and reflectance',
    science: 'Light at a chosen wavelength is absorbed, scattered or reflected in proportion to something you want to know: chlorophyll absorbs red and passes near-infrared, sugar changes a solution’s refractive index, suspended particles scatter a beam. Transmission through a sample follows the Beer–Lambert law over a limited range. Every optical measurement needs a fixed geometry, a stable source, and a dark and a white reference, because a detector has no idea on its own what "bright" means.',
    methods: [{ m: 'Two-wavelength transmittance with red and near-infrared LEDs', pro: 'Cheap, fast, non-destructive; the SPAD approach to leaf chlorophyll', con: 'Produces an index, not a concentration: it needs calibrating against a laboratory extraction' },
      { m: 'Reflectance at several bands (NDVI-type)', pro: 'Works at a distance and maps whole plots', con: 'Depends on illumination, view angle and the soil background' },
      { m: 'Laboratory extraction and spectrophotometry', pro: 'Quantitative reference method', con: 'Destructive; needs solvents, a fume hood and time' }],
    cal: ['Take a dark reading with the source off: that is the detector offset and it must be subtracted.',
      'Take a white or clear reading on a reference target or a blank cell: that sets the full-scale point.',
      'Warm the LEDs for at least a minute and drive them at constant current — brightness falls as they heat.',
      'Measure samples spanning the range, then measure the same samples by the laboratory reference method.',
      'Fit the index against the reference values and report the fit with its residual standard deviation and the number of samples.',
      'Re-measure the dark and white references in every session and keep them with the data.'],
    drift: 'LED output falls as it heats and as it ages, and detector response changes with temperature. Dark and white references in every session remove most of it.',
    troubles: [['Readings drop steadily through a session', 'LED heating or a dying battery: use a constant-current driver and re-reference'],
      ['Leaf readings depend on where you clamp', 'Real plant variation plus vein effects: average several positions, as the published methods do'],
      ['Values change when the room lights change', 'Stray light reaching the detector: shield the path, or modulate the source and detect in step with it'],
      ['Index saturates on dark green leaves', 'Beer–Lambert is not linear at high absorbance: shorten the path or change the wavelength pair']],
    safety: ['Do not look into high-power LEDs or any laser source; use the lowest power that gives a usable signal.', 'Solvents in the reference method need a fume hood and the safety data sheet.'],
    maint: ['Keep windows, prisms and sample cells clean: a fingerprint is a calibration error.', 'Store reference targets in the dark.']
  };

  A.arch.pulse = {
    title: 'Pulse and rate counting',
    science: 'A tipping bucket, a cup anemometer or a turbine flow meter turns a physical quantity into a stream of pulses. The electronics only have to count them without missing or doubling, which means a hardware interrupt, a pull-up resistor and a debounce rule. The calibration is the constant that converts counts into units: millimetres per tip, metres per second per hertz, litres per pulse.',
    methods: [{ m: 'Mechanical or reed contact counted on an interrupt', pro: 'Simple, low power, needs no supply at the sensor', con: 'Contact bounce and wear, and a minimum rate below which it reads zero' },
      { m: 'Hall effect or optical interrupter', pro: 'No contact to wear, clean edges', con: 'Needs power at the sensor and more wiring' },
      { m: 'Ultrasonic or electromagnetic, with no moving parts', pro: 'No starting threshold, no wear, measures low rates', con: 'Much more expensive and needs its own signal processing' }],
    cal: ['Determine the count constant from a known input: pour a measured volume through the gauge, or pass a measured volume through the flow meter.',
      'Repeat at least five times; use the mean and record the spread as the repeatability.',
      'Check the low end: the rate at which the device starts to register is part of its specification.',
      'For wind, compare against a reference anemometer in the same exposure over a period, never at a single moment.',
      'Record the constant against the serial number of that sensor: these constants are not interchangeable.'],
    drift: 'Wear and dirt change the constant slowly. Re-check once a season and after any blockage.',
    troubles: [['Rainfall reads high in short bursts', 'Contact bounce counted twice: raise the debounce time in firmware'],
      ['Rainfall reads low in heavy rain', 'Water lost while the bucket tips: a known error of the method, corrected by a rate-dependent factor'],
      ['Wind reads zero in a light breeze', 'Starting threshold of the bearings; not a fault, but it belongs in the specification'],
      ['Flow total drifts away from the meter reading', 'Wrong count constant, or air in the line: bleed it and re-determine the constant']],
    safety: ['Masts and roofs mean work at height: safe access, and nothing installed near overhead power lines.'],
    maint: ['Clear the funnel and mesh of debris — insects and leaves are the usual failure.', 'Check bearings for roughness once a season.']
  };

  A.arch.pressure = {
    title: 'Pressure and level',
    science: 'A piezoresistive element has a bridge whose output follows the pressure difference across a diaphragm. Industrial transmitters output 4–20 mA, which a 250 Ω resistor turns into 1–5 V for an ADC and which survives long cables because the signal is a current, not a voltage. Liquid level follows from pressure through p = ρgh, so a submerged pressure sensor becomes a level sensor once the fluid density and the reference pressure are known.',
    methods: [{ m: '4–20 mA transmitter with a 250 Ω sense resistor', pro: 'Long cable runs, noise immunity, and a broken wire reads 0 mA so the fault is detectable', con: 'Needs a loop supply, usually 24 V' },
      { m: 'Ratiometric 0–5 V sensor', pro: 'Straight into an analog input, cheap', con: 'Limited cable length, and supply noise appears in the reading' },
      { m: 'Ultrasonic or radar non-contact level', pro: 'Nothing in the liquid, no fouling', con: 'Foam, vapour and tank geometry cause false echoes' }],
    cal: ['Vent the sensor to atmosphere and record the zero: a gauge sensor must read zero with nothing applied.',
      'Apply two known pressures from a reference gauge, or a column of water of measured height.',
      'Fit the straight line and check the midpoint: the error there is the linearity figure.',
      'For level, measure the actual liquid density, or calibrate directly in depth units against a dip tape.',
      'Record the barometric pressure if the sensor is absolute rather than gauge.'],
    drift: 'Zero drift with temperature is the main error, and a gauge sensor with a blocked vent tube drifts with the weather.',
    troubles: [['Level reading changes with the weather', 'An absolute sensor used for level, or a blocked vent tube on a gauge sensor'],
      ['Reading stuck at full scale', 'An open 4–20 mA loop reads 0 mA and a shorted ratiometric sensor reads the supply rail: work out which failure you have'],
      ['Noise on a long cable', 'Use the current loop rather than the voltage output, and ground the screen at one end only'],
      ['Slow downward drift over months', 'Diaphragm fouling or a leaking seal']],
    safety: ['Never work on a pressurised line: isolate, depressurise and verify at zero before fitting anything.', 'Pressure-test with water, not air: compressed gas stores far more energy.'],
    maint: ['Keep the vent tube dry and open.', 'Check the zero at atmosphere monthly: it takes a minute and catches drift early.']
  };

  A.arch.imaging = {
    title: 'Measurement from images',
    science: 'A camera becomes an instrument when the mapping from pixels to millimetres is known. That means calibrating the intrinsic parameters — focal length, principal point and lens distortion — and fixing a documented geometry between camera and object. With the camera calibrated and a scale reference in view, lengths and areas can be measured; without it, apparent size changes with distance and with any change to the lens.',
    methods: [{ m: 'Single camera with a scale reference in the frame', pro: 'Cheap, easy to explain, good to a few per cent for flat objects', con: 'Valid only in the plane of the reference; perspective error off that plane' },
      { m: 'Calibrated camera with checkerboard intrinsics', pro: 'Removes lens distortion and lets you measure anywhere in the calibrated plane', con: 'Needs a calibration routine and a stable mount' },
      { m: 'Stereo or depth camera', pro: 'True three-dimensional measurement, volume and shape', con: 'Noisier at range, poor on smooth or shiny surfaces, more computation' }],
    cal: ['Fix the camera and the object plane so that nothing can move between calibration and measurement.',
      'Photograph a printed checkerboard of known square size in at least ten orientations and compute the intrinsics and distortion.',
      'Verify with a certified scale or a gauge block placed in the object plane and measured through the whole pipeline.',
      'Record the working distance, the lens setting and the lighting: change any of them and the calibration is void.',
      'Measure objects whose dimensions are known from calipers and report the differences. That is the accuracy figure — the pixel size is only the resolution.'],
    drift: 'Nothing in the optics drifts quickly, but a knocked mount, a refocused lens or a moved lamp voids the calibration at once. Keep a reference object in every image and check it.',
    troubles: [['Measurements off by a constant percentage', 'Wrong scale factor, or the object is not in the calibrated plane'],
      ['Frame edges worse than the centre', 'Uncorrected lens distortion: run the full intrinsic calibration'],
      ['Segmentation picks up the background', 'Lighting and contrast, not the algorithm: use a matt background in a colour the object does not contain'],
      ['Results change through the day', 'Daylight reaching the enclosure: close it and use the controlled light only']],
    safety: ['The main hazard is the lighting: high-power LED arrays are a glare hazard and run hot.'],
    maint: ['Clean the lens with a blower and lens tissue only.', 'Re-run the calibration after any mechanical work, and keep its date with the data.']
  };

  A.arch.gnss = {
    title: 'Satellite positioning',
    science: 'A receiver measures the travel time of signals from several satellites and solves for position. With code measurements alone the answer is good to a few metres; with carrier-phase measurements and corrections from a base station on a known point (RTK), the same receiver can reach centimetres. Every position must carry its coordinate reference system, its fix type and a quality indicator, or it cannot be compared with anything.',
    methods: [{ m: 'Single-frequency receiver, code solution', pro: 'Very cheap, works everywhere, enough to record where a sample came from', con: 'Metre-level, worse under canopy, and the height is not worth using' },
      { m: 'RTK with a local base station', pro: 'Centimetre-level and repeatable between visits', con: 'Needs a base on a known point and a correction link; the fix can be lost under trees' },
      { m: 'Network RTK through a correction service', pro: 'No base to set up, wide coverage', con: 'Needs network connectivity, which a working farm often does not have' }],
    cal: ['There is nothing to calibrate inside the receiver; what you validate is the installation.',
      'Occupy a known survey mark and record for at least fifteen minutes, then compare the mean with the published coordinates.',
      'Record the fix type for every position: a float solution is not an RTK fix and must never be reported as one.',
      'Repeat the same point on another day and at another time of day: the difference between visits is the repeatability you can honestly claim.',
      'State the coordinate reference system, the antenna height above the mark and the correction source in every data set.'],
    drift: 'Accuracy varies through the day with satellite geometry and through the year with the ionosphere. One good fix proves nothing about the next.',
    troubles: [['Position jumps by a metre or two', 'Multipath from buildings, vehicles or the machine itself: raise and clear the antenna'],
      ['RTK will not fix', 'Correction age too high, base too far away, or the base is on an unknown point'],
      ['Heights wrong by tens of centimetres', 'Geoid model and antenna height not applied: height is the weakest part of any GNSS solution'],
      ['Tracks offset between passes', 'Different fix types between passes, or the antenna has moved on the vehicle']],
    safety: ['Masts and poles near overhead lines are the real hazard: find the lines before raising anything.'],
    maint: ['Keep the antenna clear and its connector dry.', 'Record the receiver firmware version: firmware changes the solution.']
  };

  A.arch.gas = {
    title: 'Gas concentration',
    science: 'Non-dispersive infrared sensors shine infrared through a gas cell and measure how much is absorbed at a wavelength the target gas absorbs — 4.26 µm for carbon dioxide. Electrochemical cells react the gas at an electrode and produce a current. Both depend on temperature and barometric pressure, and both need a known zero and a known span gas before anyone should believe them.',
    methods: [{ m: 'NDIR module with a digital output', pro: 'Stable, selective, lasts years', con: 'Baseline drift, warm-up time, and the automatic baseline routine assumes the space reaches outdoor air' },
      { m: 'Electrochemical cell', pro: 'Sensitive at low concentrations for gases such as ammonia', con: 'Consumed as it works, roughly two-year life, cross-sensitive' },
      { m: 'Laboratory analyser against certified mixtures', pro: 'The reference method', con: 'Cost, and certified cylinders need handling procedures' }],
    cal: ['Zero in outdoor air away from people and animals, taking the outdoor concentration as the reference value rather than zero.',
      'Span with a certified gas mixture through a flow regulator, letting the reading settle for the time the data sheet states.',
      'Record temperature and barometric pressure with both points: concentration readings are pressure dependent.',
      'Disable automatic baseline correction where the sensor lives somewhere that never reaches outdoor air, such as a sealed growth chamber: it will calibrate the real signal away.',
      'Repeat the zero after the span to see whether the span gas shifted the baseline.'],
    drift: 'NDIR baselines drift over months. No carbon dioxide control decision should rest on a sensor that has not seen a reference in a year.',
    troubles: [['Greenhouse readings fall overnight to impossible values', 'Automatic baseline correction has decided the night-time minimum is outdoor air'],
      ['Readings rise when someone stands next to the sensor', 'That is real: breath is about 40 000 ppm. Mount the sensor away from walkways'],
      ['Slow response', 'Diffusion through a filter or a long sample tube: shorten the path or add a pump'],
      ['Reading changes with the weather', 'Pressure dependence: apply the correction from the data sheet']],
    safety: ['Certified gas cylinders are pressurised: secure them, use the correct regulator, and never put oil on oxygen fittings.', 'Carbon dioxide enrichment in an enclosed space is an asphyxiation risk. Enrichment needs an independent alarm and interlock, never this instrument.'],
    maint: ['Keep the inlet filter clean.', 'Replace electrochemical cells at the end of their stated life whether or not they still give a reading.']
  };

  A.arch.hygro = {
    title: 'Humidity',
    science: 'A capacitive humidity element has a polymer dielectric whose permittivity changes with the water it absorbs, which gives relative humidity. Relative humidity is relative to temperature, so it is meaningless without a temperature measured in the same air. From the two together you can compute dew point and vapour pressure deficit, and vapour pressure deficit is what plants actually respond to.',
    methods: [{ m: 'Integrated digital temperature and humidity module', pro: 'Both measurements in the same air mass, factory calibrated, digital output', con: 'Ages in dusty or condensing conditions; ±2 % RH at best' },
      { m: 'Wet and dry bulb psychrometer', pro: 'A physical method you can reason about and check', con: 'Needs a water reservoir, a wick and airflow; impractical unattended' },
      { m: 'Chilled mirror hygrometer', pro: 'Reference method: it measures dew point directly', con: 'Expensive and slow; a laboratory instrument' }],
    cal: ['Use saturated salt solutions in a sealed container: lithium chloride near 11 % RH, magnesium chloride near 33 %, sodium chloride near 75 %.',
      'Let sensor and solution reach equilibrium at a stable temperature for several hours, and record that temperature: the salt values shift with it.',
      'Read two or three salts and fit an offset, plus a gain if the error is proportional.',
      'Never calibrate humidity in moving air or in sunlight.',
      'Verify the temperature channel first: an error there becomes a humidity error.'],
    drift: 'Polymer sensors drift a few per cent a year, faster in dust, salt or condensation. Cheap modules are replaced rather than recalibrated.',
    troubles: [['Reads 100 % and stays there', 'Condensation on the element: dry it slowly and see whether it recovers'],
      ['Humidity rises as temperature falls, every night', 'That is physics, not a fault: the same water in cooler air is a higher relative humidity'],
      ['Two sensors in one house disagree by 10 %', 'Different exposure rather than different calibration: compare them side by side first'],
      ['Slow response after watering', 'Dust loading on the filter cap']],
    safety: ['Salt solutions are chemicals: keep them sealed and labelled.'],
    maint: ['Keep the filter cap fitted and replace it when it discolours.', 'Check against one salt solution annually.']
  };

  A.arch.radiation = {
    title: 'Solar and photosynthetic radiation',
    science: 'A thermopile pyranometer absorbs all wavelengths on a black surface and measures the temperature difference across a thermal resistance, giving irradiance in W/m². A quantum sensor uses a filtered photodiode shaped to count photons between 400 and 700 nm, giving µmol m⁻² s⁻¹, because photosynthesis responds to the number of photons rather than their energy. The two are not interchangeable, and neither can be derived exactly from the other.',
    methods: [{ m: 'Thermopile pyranometer', pro: 'Flat spectral response; the reference instrument class for irradiance', con: 'Expensive, needs levelling, a clean dome and a desiccant' },
      { m: 'Silicon photodiode pyranometer', pro: 'A fraction of the cost and robust', con: 'Spectral response does not match the sun under all skies, so a correction is needed' },
      { m: 'Quantum (PAR) sensor', pro: 'Measures what the plant uses', con: 'The filter defines the measurement: a cheap sensor with the wrong filter is not a PAR sensor' }],
    cal: ['Calibrate by comparison with a reference instrument under the same sky, outdoors, around solar noon on a clear day.',
      'Level both instruments, clean both domes and log for at least an hour; take the slope of one against the other through the origin.',
      'Record the dates and the reference instrument’s own certificate number.',
      'Check the dark reading at night: it should be zero, and a thermopile may read slightly negative from radiative cooling.',
      'Repeat annually; published practice recalibrates reference radiometers every one to two years.'],
    drift: 'Dome contamination and ageing cause slow losses. A dirty dome can read ten per cent low with nothing else wrong.',
    troubles: [['Reads low on clear days', 'Dirty or hazy dome, or the sensor is not level'],
      ['Negative values at night', 'Normal for a thermopile: the black disc radiates to a cold sky'],
      ['Spikes at sunrise and sunset', 'Cosine response error and shading from the mounting: check that the horizon is clear'],
      ['PAR and irradiance disagree', 'They measure different quantities; only their ratio under a given sky is roughly constant']],
    safety: ['Never look at the sun through optics. Roof and mast work needs safe access.'],
    maint: ['Clean the dome weekly with distilled water and lens tissue.', 'Change the desiccant when the indicator colour changes.', 'Check the levelling on every visit.']
  };

  A.arch.gateway = {
    title: 'Data acquisition and communication',
    science: 'A gateway has no physics of its own; its job is to move readings without changing them. That means a defined frame, a checksum, an identity for every device, a timestamp from a clock that has been set, and a log of what failed. Industrial sensors speak Modbus RTU over RS485: a two-wire differential pair, a master that polls, a CRC-16 on every frame, and termination at both ends of the line.',
    methods: [{ m: 'RS485 with Modbus RTU', pro: 'Long runs, many devices on one pair, and every industrial sensor supports it', con: 'Needs addressing, termination and biasing; one wrong register map and the reading is wrong rather than missing' },
      { m: 'MQTT on the local network', pro: 'Publish and subscribe, easy to extend, works with a local broker', con: 'Needs IP networking, authentication and a broker to administer' },
      { m: 'Plain serial to a single logger', pro: 'The simplest thing that works, no addressing at all', con: 'One device per port and short cables' }],
    cal: ['A communication link is not calibrated, it is verified.',
      'Read a register whose value you can predict, such as a firmware version or a fixed identity, before trusting a measurement register.',
      'Confirm the scaling factor and the data type from the register map: 2345 may mean 23.45, 234.5 or 2345.',
      'Force a failure by unplugging the sensor, and confirm that the gateway logs the error and invents nothing.',
      'Run the link for 24 hours and count the frames: an error rate is a specification, and the cable usually sets it, not the code.'],
    drift: 'Nothing drifts, but cables corrode, screens lift and addresses collide when somebody adds a device. Keep the register map and the address list with the installation.',
    troubles: [['Occasional CRC errors that worsen in the rain', 'Water in a junction box, or a damaged screen'],
      ['All devices answer except one', 'Duplicate address, wrong baud rate, or A and B reversed on the pair'],
      ['Values a factor of ten out', 'Wrong scaling factor in the register map'],
      ['The whole bus stops when one device is unplugged', 'The termination or bias resistors were inside that device']],
    safety: ['Keep signal cabling out of mains trunking; anything connected to mains-powered equipment needs isolation.'],
    maint: ['Inspect field junction boxes for water every season.', 'Keep a written address and register list for the installation.']
  };

  A.arch.ai = {
    title: 'Model-based measurement',
    science: 'A trained model turns an image or a spectrum into a number. It is a calibration curve with a great many parameters, and it is judged the same way: against reference measurements on data it never saw. The figure that matters is not the training accuracy but the error of the final measurement, with its bias and its spread, on a test set taken at a different time, under different light, from different plants.',
    methods: [{ m: 'Classical image processing with explicit thresholds', pro: 'Every step can be inspected and explained, and it runs on a Raspberry Pi', con: 'Breaks when lighting or background changes; needs retuning for each setting' },
      { m: 'Trained detection or segmentation model', pro: 'Handles variation that no threshold can', con: 'Needs an annotated data set, and it fails silently on anything outside it' },
      { m: 'Partial least squares regression on spectra', pro: 'The standard chemometric method, with established validation statistics', con: 'Needs enough reference samples and extrapolates badly' }],
    cal: ['Split the data by time, site or plant — never at random — so that the test set is genuinely unseen.',
      'Measure every test sample by the reference method the model is meant to replace.',
      'Report bias, standard error of prediction and R² against the reference, with the number of samples.',
      'State the range the model was fitted over, and refuse to report values outside it.',
      'Keep the model version, a description of the training set and the date in every measurement record: the ICD requires a model version field.',
      'Re-validate after any retraining and keep the old validation report.'],
    drift: 'Models do not drift; the world does. A new variety, a new camera or a different season puts the input outside the training set, and the model keeps answering confidently.',
    troubles: [['Excellent in validation, poor in use', 'The test set was split at random from the same images, so it was never independent'],
      ['Works on one variety, fails on another', 'The training set did not cover it: state the limitation rather than hiding it'],
      ['Results change when the camera is replaced', 'The model learned the sensor as well as the subject: recalibrate or retrain'],
      ['Confident nonsense on an unusual sample', 'No out-of-distribution check: add a rule that flags inputs outside the fitted range']],
    safety: ['The hazard is acting on a wrong reading. Any model output used for a treatment or a cull decision needs a human check and a recorded confidence.'],
    maint: ['Keep a held-out validation set and re-run it after every change.', 'Log the model version with every result.']
  };

  A.arch.reference = {
    title: 'Reference standards and metrology',
    science: 'A measurement means something only if it can be traced through an unbroken chain of comparisons to a recognised standard, each link carrying a stated uncertainty. The calibration is the comparison; the correction is what you do with it; the uncertainty is the part that says how much of the remaining difference you cannot explain. Accuracy is closeness to the true value, precision is closeness of repeated readings to one another, and resolution is only the smallest step the display can show — three different things that are constantly confused.',
    methods: [{ m: 'Comparison against a certified reference standard', pro: 'Traceable and defensible: the basis of a calibration certificate', con: 'Costs money, and the certificate expires' },
      { m: 'Comparison against a better working instrument', pro: 'Cheap, catches gross errors, good practice between calibrations', con: 'Not traceable: it can be called a check, never a calibration' },
      { m: 'Intrinsic standards: ice point, saturated salts, boiling point', pro: 'Free, reproducible from physics, needs no certificate', con: 'Only available at fixed points, and procedure errors are easy to make' }],
    cal: ['Write the procedure before measuring: the points, the number of repeats, the environment and the acceptance limits.',
      'Record raw readings, never corrected ones: a correction can always be recomputed from raw data, never the reverse.',
      'Repeat each point at least three times and sweep in both directions to see hysteresis.',
      'Fit the calibration model, then look at the residuals: a pattern in them means the model is the wrong shape.',
      'Compute and state the uncertainty, including the reference standard’s own uncertainty, the repeatability and the residual of the fit.',
      'Issue a record with the date, the standard used, the environment and the next due date.'],
    drift: 'Reference standards have calibration intervals of their own. An expired certificate turns everything calibrated against it into a check, not a calibration.',
    troubles: [['Residuals curve across the range', 'A linear model fitted to a non-linear instrument: fit the right shape, or restrict the range'],
      ['Up and down sweeps disagree', 'Hysteresis: report it, do not average it away'],
      ['Passes calibration and still disagrees in the field', 'The calibration conditions do not match the use conditions, and that difference belongs in the uncertainty'],
      ['Two operators get different results', 'The procedure is under-specified: that is a reproducibility problem, and the procedure is what needs fixing']],
    safety: ['Reference weights, hot baths and chemical standards each carry their own hazards, and the procedure must name them.'],
    maint: ['Keep reference standards in their cases, handled with gloves or tweezers.', 'Track calibration due dates for every standard and quarantine anything overdue.']
  };

  A.arch.mech = {
    title: 'Mechanical laboratory apparatus',
    science: 'Ovens, sieves, chambers and sample preparation equipment are judged by what they hold constant: a temperature within a stated band, a mesh aperture within tolerance, an environment that stays in specification while the door is opened. The output is not a reading but a condition, and it is validated by mapping the working volume, not by one sensor in the middle.',
    methods: [{ m: 'Resistive heating with a thermostat and an independent over-temperature cut-out', pro: 'Simple, reliable, and the cut-out is a genuine second layer of protection', con: 'Overshoot at start-up, and it still needs mapping to prove uniformity' },
      { m: 'PID control through a solid-state relay', pro: 'Tighter control with less cycling', con: 'Needs tuning, and a failed solid-state relay fails closed, which is exactly why the independent cut-out is essential' },
      { m: 'Certified laboratory equipment', pro: 'Arrives with documentation and a service route', con: 'Cost, and it still needs periodic mapping' }],
    cal: ['Map the working volume with several calibrated sensors — corners and centre — rather than one in the middle.',
      'Run the map loaded as it will be used: a full oven behaves differently from an empty one.',
      'Record the spread between positions and the variation over time at each position; both belong in the specification.',
      'Test that the independent over-temperature cut-out actually operates, and record the date.',
      'For sieves, verify the aperture against the stated standard and inspect the mesh for damage before each use.'],
    drift: 'Elements age, seals compress and mesh stretches or tears. Re-map yearly and after any repair.',
    troubles: [['Samples at the back dry faster', 'Airflow pattern: that is why mapping is loaded and multi-point'],
      ['Temperature overshoots at start-up', 'Controller tuning; the over-temperature cut-out should still never operate in normal use'],
      ['Sieve results not repeatable', 'Shaking time and amplitude not fixed, or a torn mesh'],
      ['Germination results vary between runs', 'Light, humidity and seed placement: control and record all three']],
    safety: ['Hot surfaces, mains heating and moving mechanisms. Mains-powered apparatus needs correct earthing, fusing and a residual current device, and must never run unattended until the independent cut-out has been proven.', 'Dust from sieving soil is a respiratory hazard: extraction or a mask.'],
    maint: ['Inspect door seals, mesh and heating elements on a schedule.', 'Keep the mapping report with the equipment.']
  };

  A.arch.rfid = {
    title: 'Identification',
    science: 'A passive transponder is powered by the reader’s field and answers with a code. Animal identification works at 134.2 kHz under ISO 11784 and ISO 11785, which define the code structure and the transmission protocol. The engineering problems are range, orientation and collision: a tag at right angles to the field may not read at all, and two tags in the field at once may read as none.',
    methods: [{ m: 'Low-frequency reader with a panel or stick antenna', pro: 'The animal standard; reads through dirt and hair, and tags last the animal’s life', con: 'Short range, orientation-sensitive, one tag at a time' },
      { m: 'UHF (860–960 MHz)', pro: 'Metres of range, many tags at once, cheap tags', con: 'Detuned by water and metal, which is to say by animals' },
      { m: 'Barcode or QR label', pro: 'Free to produce and needs no power at the sample', con: 'Needs line of sight and a clean surface: useless on a muddy animal' }],
    cal: ['There is nothing to calibrate; what you characterise is read reliability.',
      'Map the read zone: move a known tag through the field in several orientations and record where it reads.',
      'Measure the read rate over at least a hundred passes with real animals or samples, not by hand at the bench.',
      'Confirm that a duplicate read inside a set window counts as one event, not two.',
      'Record every read with a timestamp and the reader identity, and keep the failures: a missing read is data.'],
    drift: 'Antenna tuning changes with nearby metal, so anything built or moved near the race changes the read zone.',
    troubles: [['Read rate falls after the race is modified', 'Metal near the antenna has detuned it: re-tune and re-map'],
      ['The same animal recorded several times', 'No debounce window in the software'],
      ['Tags read at the bench but not in the race', 'Orientation and speed: tags must cross the field in a usable orientation'],
      ['Reader resets occasionally', 'The supply dips when the antenna driver loads it: separate the supplies']],
    safety: ['Low-frequency readers are low power; the hazards here are the animals and the race. Design so that nobody has to stand where an animal can crush them.'],
    maint: ['Check antenna mounting and cable for damage: livestock destroy cables.', 'Keep a known test tag and read it at the start of every session.']
  };

  A.archOf = function (key) { return A.arch[key] || null; };
})();
