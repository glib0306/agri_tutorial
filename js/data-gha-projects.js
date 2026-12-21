/* AgroRobot Academy — Greenhouse IIMS Engineering Academy: the seven practical engineering projects.

   The specification names a one-line practical project at the end of twenty-seven of its modules
   and specifies none of them. These seven decompose the physical side of the system along the
   boundaries the curriculum itself uses — structure, site, climate, water and nutrition, root
   zone, crop observation and the server — so that each can be built and tested at extra-low
   voltage on a bench before it is anywhere near a crop or a mains circuit.

   Every dimension, part and channel list here is a worked teaching design. Nothing has been
   built, nothing has been installed, no greenhouse exists, nothing has been grown, and no number
   anywhere on this site came from a measurement. Every project stops at the mains boundary: vent
   drives, heater circuits, lamp circuits, pump panels and cabinet supplies are named as a
   licensed electrician's work and are designed nowhere here. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.gha = AR.gha || {});

  var PROJECTS = [];
  function P(id, slug, name, icon, cap, kind, level, weeks, about, o) {
    o = o || {};
    o.id = id; o.slug = slug; o.name = name; o.icon = icon; o.cap = cap; o.kind = kind;
    o.level = level; o.weeks = weeks; o.about = about;
    o.geom = o.geom || []; o.mats = o.mats || []; o.ch = o.ch || []; o.out = o.out || [];
    o.steps = o.steps || []; o.tests = o.tests || []; o.safety = o.safety || [];
    o.calc = o.calc || []; o.ref = o.ref || []; o.hazard = o.hazard || []; o.lessons = o.lessons || [];
    PROJECTS.push(o);
    return o;
  }

  /* The reference holding every project is dimensioned against, stated once so that seven builds
     cannot quietly assume seven different sites. Every worked example in the nine courses uses
     the same figures, which is why a number computed in Part II reappears in Part IV and again in
     Part VII without being re-derived. */
  G.house = {
    tunnel: 'One 30 m × 8 m semicircular tunnel: 240 m² of floor, 427.3 m² of cover, a cover-to-floor ratio of 1.78, ridge height 4.0 m',
    site: '1200 m² of growing area inside a 1538 m² footprint at a usable fraction of 0.78, laid out as four zones of 300 m²',
    crop: 'An indeterminate fruiting crop in substrate at 2.5 plants/m², drip-irrigated from a fertigation plant room',
    design: 'Design outside temperature −2 °C against 18 °C inside; design wind speed 28 m/s; peak irrigation 4.5 m³/h in six events a day',
    services: '24 V extra-low voltage field distribution from the plant room; furthest zone 180 m of cable route from the panel',
    sample: 'Climate every 60 s; irrigation volumes per event; substrate weight every 30 s; crop images on a fixed schedule',
    note: 'This reference site is a teaching figure, not a real greenhouse. It exists so that the seven projects are dimensioned consistently with each other and with the worked examples in the courses. No measurement anywhere on this site came from it, because it does not exist.'
  };

  /* ------------------------------------------------------------------ P1 */
  P('GHA-P1', 'frame-and-cover', 'Tunnel Frame and Cover Set', 'bi-house-gear', 'The building the rest sits in', 'Structure',
    'Intermediate', '4 weeks',
    'The structural build: a 30 m × 8 m single-span tunnel taken from load case to member size to foundation to bill of materials, with the cover specification and the fixing detail that decides whether the film lasts three years or nine. This is the only project with no electronics in it, and it is first because every later project is mounted on, powered through or dimensioned against what it produces. The hard part is not the arithmetic; it is noticing that the uplift case and the snow case each size different members, and that the cover-to-floor ratio the geometry produces becomes a running cost in Part IV.',
    {
      geom: [
        ['Span and length', '8.0 m clear span, 30.0 m long, 10 hoops at 3.0 m centres', 'Three-metre centres are the usual compromise between hoop cost and purlin span; wider centres need a heavier purlin and a thicker film.'],
        ['Ridge height', '4.0 m at the crown, semicircular profile of 4.0 m radius', 'Height buys thermal buffer and stack ventilation. A 2.5 m tunnel of the same footprint is a measurably hotter building in summer.'],
        ['Cover geometry', 'Curved area 377.0 m², two semicircular gables of 25.1 m², total 427.3 m²', 'Computed from the geometry, not from the supplier roll length. The cover area is what the heat balance in Part IV multiplies.'],
        ['Vent area', 'Continuous roll-up sides, 1.5 m high both sides, 90 m² of opening', 'Thirty-seven per cent of the 240 m² floor, well above the 15 to 25 per cent target, because a single-span tunnel has no ridge vent to rely on.'],
        ['Foundation', 'Ground tubes 1.2 m deep, or 450 mm cube pads where the ground is loose', 'The uplift check, not the bearing check, is what sets the depth on a light tunnel.'],
        ['Door openings', '2.4 m wide × 2.4 m high at both gables, sliding', 'Wide enough for a barrow and a pallet truck; both ends so the house can be worked through rather than from one end.'],
        ['Film fixing', 'Aluminium spring-and-channel at every hoop and along both base rails', 'Spring-and-channel lets the film be re-tensioned. A batten-and-nail fixing cannot be, and the film fails at the fixing.'],
        ['Cover overlap at the base', '400 mm buried or clamped to the base rail', 'The base is where wind gets under the film. A short overlap is the commonest reason a tunnel loses its cover.']
      ],
      mats: [
        ['Hoops', 'Hot-dip galvanised steel tube, 60.3 mm outside diameter, 2.0 mm wall, bent to 4.0 m radius', '10', 'The governing member. Sized from the snow case; checked against the uplift case for the connection rather than the tube.'],
        ['Purlins', 'Galvanised tube, 48.3 mm outside diameter, 1.8 mm wall, in 6 m lengths with sleeve joints', '5 runs', 'Ridge purlin plus two each side. They carry the film and brace the hoops against racking.'],
        ['Base rails', 'Galvanised channel section, 3 m lengths', '20', 'The film anchorage and the bottom chord of the whole frame. Undersizing here shows as a flapping cover.'],
        ['Ground tubes', 'Galvanised tube, 60.3 mm outside diameter, 1500 mm long, driven or concreted', '20', 'Two per hoop. Length is set by the uplift, which on the worked wind case is about 35 kg per square metre of roof.'],
        ['Diagonal bracing', 'Galvanised tube with swivel couplers, both end bays', '8', 'A tunnel with no end-bay bracing racks along its length and the film tears at the gables.'],
        ['Cover film', 'Three-layer co-extruded polyethylene, 200 µm, ultraviolet stabilised, anti-drip, 12 m wide × 34 m', '1 roll', 'Width allows the 400 mm base overlap both sides. Anti-drip matters because condensation falling on a crop is a disease vector.'],
        ['Fixing channel and spring', 'Aluminium channel with stainless spring wire, 3 m lengths', '30', 'At every hoop and along both base rails, so the film can be re-tensioned rather than replaced.'],
        ['Gable timber or tube frame', 'Treated timber 100 × 50 mm, or galvanised tube', '2 sets', 'The gables are where the doors hang and where the film is most often damaged.'],
        ['Sliding door gear', 'Top-hung sliding door track and hangers, 2.4 m', '2', 'Sliding rather than hinged: a hinged door in a 28 m/s wind is a sail with a hinge.'],
        ['Fasteners', 'Stainless self-drilling screws with bonded washers, and galvanised bolts for the couplers', '1 set', 'Stainless at the film line because a rusting screw head abrades the film it is holding.']
      ],
      ch: [],
      out: [],
      steps: [
        'Compute the load cases first: velocity pressure from the 28 m/s design wind, the uplift at the roof pressure coefficient, the ground snow load with the shape coefficient for a curved roof, and the crop load if the trusses will carry one.',
        'Size the hoop from the governing combination and record which case governed. Check the purlin separately; it is usually governed by film load and by its own span.',
        'Resolve the hoop reactions into the ground tube and check it twice: bearing under the downward case and withdrawal under the uplift case. On a light tunnel the second one decides.',
        'Set out the grid on the ground and verify it by diagonal measurement before driving a single tube. A twenty-millimetre error here is a gable that will not close.',
        'Drive or concrete the ground tubes to the set-out, checking the level of each head before moving on.',
        'Erect the hoops into the ground tubes, plumb each as it goes up, and fit the purlins bay by bay rather than at the end.',
        'Fit the base rails and the end-bay bracing, then re-check the diagonals of the whole footprint before the cover goes anywhere near the frame.',
        'Fit the fixing channel to every hoop and both base rails, then inspect every fastener head and every tube end for a burr or a proud screw.',
        'Cover on a still, mild day: tension to the film manufacturer figure rather than by feel, work from the centre outwards, and secure the base overlap before the sides.',
        'Record the as-built: hoop centres, ridge height, diagonal measurements, film tension and the date and batch of the film. That record is the baseline for every later durability argument.'
      ],
      tests: [
        ['Set-out diagonals', 'Both diagonals of the footprint equal within 10 mm over 31 m', 'A square frame is the precondition for every later fit. Out of square is cheap to fix now and impossible later.'],
        ['Ground tube withdrawal', 'A sample tube resists the computed uplift force with a margin, verified by a measured pull test', 'The uplift case is the one most often skipped, and a tunnel that lifts takes its cover and its contents with it.'],
        ['Hoop plumb and spacing', 'Every hoop plumb within 1:200 and centres within 25 mm of 3.0 m', 'Film fixing and purlin fit both depend on it, and the error accumulates along the house.'],
        ['Purlin joint integrity', 'Every sleeve joint fully engaged and fastened, with no joint at mid-span', 'A joint at mid-span turns a continuous purlin into two short ones and halves its capacity.'],
        ['Film tension', 'Within the manufacturer stated range, measured rather than judged', 'Under-tensioned film abrades at the fixings and over-tensioned film tears at them. The acceptable band is narrower than it feels.'],
        ['Fastener inspection', 'No proud fastener, burr or sharp edge anywhere the film contacts the frame', 'Film failure at one repeated location is nearly always mechanical rather than material.'],
        ['Cover area check', 'Measured cover area within 2 per cent of the computed 427.3 m²', 'This figure becomes the heating load in Part IV. An error here propagates into every energy number on the site.'],
        ['Vent operation', 'Roll-up sides operate through full travel both sides and seal at the closed position', 'A side that will not close is a heating bill, and it is far easier to correct before the crop is in.'],
        ['Door operation in wind', 'Doors slide and latch with the house pressurised by an open vent at one end', 'A door that will not latch under pressure is the dominant-opening load case arriving in practice.']
      ],
      safety: [
        'Working at height on hoops and on the cover: a scaffold tower or a mobile platform, never a ladder leaned against a tube.',
        'Film handling in wind: a 12 m wide sheet is an uncontrollable sail above about 5 m/s. Cover on a still day or not at all.',
        'Driven ground tubes: check for buried services before driving anything, with a cable and pipe locator and the site service drawings.',
        'There is no electrical work in this project. Every circuit that later arrives in this building is a licensed electrician\'s work and is designed nowhere here.'
      ],
      hazard: [
        ['Fall from height during erection or covering', 'Platform access only, harness where the platform cannot reach, and no work above head height in wind.'],
        ['Cover sheet taken by wind', 'Cover only in still air, with enough hands, and secure the base overlap before leaving the sheet unattended.'],
        ['Struck by a falling hoop during erection', 'Erect into prepared ground tubes with two people per hoop and brace each bay before releasing it.'],
        ['Buried service struck while driving tubes', 'Locate and mark every service before driving, and hand-dig the first 300 mm where a service is suspected.']
      ],
      calc: ['gha-cover-area', 'gha-wind-pressure', 'gha-snow-load', 'gha-uplift-anchor', 'gha-footing-size', 'gha-beam-deflection', 'gha-bom-steel'],
      ref: ['vonelsner2000', 'dilara1998', 'dilara2000', 'bot1995'],
      lessons: ['GHA-C01-03', 'GHA-C03-01', 'GHA-C03-02', 'GHA-C03-03', 'GHA-C03-05']
    });

  /* ------------------------------------------------------------------ P2 */
  P('GHA-P2', 'site-and-layout', 'Site Survey and Layout Workbench', 'bi-compass', 'Turns a field into figures', 'Planning',
    'Beginner', '2 weeks',
    'A measuring instrument and the arithmetic behind it. A logging station that records global radiation, wind speed and direction, air temperature and rainfall on the candidate site for a season, plus the computation that converts a survey of obstruction heights and bearings into winter shadow lengths and a usable-area breakdown. It is the cheapest project here and the one whose output is reused most: every later project reads its area, its design wind speed and its radiation figures from this one.',
    {
      geom: [
        ['Mast height', '3.0 m, with the radiation sensor at 2.0 m and the anemometer at the top', 'Above the crop and above most local obstruction, and low enough to service without a platform.'],
        ['Radiation sensor mounting', 'Levelled to within 1°, unshaded from sunrise to sunset through the year, 1.0 m clear of the mast', 'A tilted pyranometer reads a cosine error all day and a shaded one reads the mast.'],
        ['Anemometer exposure', '10 m is the standard reference height; at 3 m the reading must be corrected and the correction recorded', 'Wind speed varies strongly with height. A 3 m reading used as a 10 m design value understates the load substantially.'],
        ['Rain gauge', 'Tipping bucket at 0.5 m, horizontal within 1°, 2 m clear of the mast', 'Mounted on the mast it is sheltered by it; mounted low it collects splash.'],
        ['Temperature screen', 'Naturally aspirated multi-plate radiation shield at 1.5 m', 'An unshielded sensor in sun reads several kelvin high, which is the single commonest error in amateur weather data.'],
        ['Enclosure', 'IP65, 250 × 200 × 120 mm, on the north face of the mast, glands downward', 'The north face keeps the electronics out of direct sun; glands down keeps the rain out.'],
        ['Guying', 'Three guys at 120° to ground anchors, tensioned', 'A 3 m mast with an anemometer on it in a 28 m/s design wind is a cantilever with a drag load on the end.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Logs locally and publishes when a network is available; the site often has neither power nor coverage at first.'],
        ['Pyranometer or quantum sensor', 'Silicon pyranometer with a millivolt output, or a PAR quantum sensor with its calibration certificate', '1', 'The site radiation record is the input to every energy and lighting figure later. Buy the certificate with the sensor.'],
        ['Anemometer and vane', 'Cup anemometer with pulse output and a potentiometric wind vane', '1', 'Pulse output is immune to cable length; an analogue anemometer on a long run is measuring the cable.'],
        ['Temperature and humidity sensor', 'SHT35 in a multi-plate radiation shield', '1', 'A factory-calibrated digital part removes one calibration from the list, which matters on an unattended station.'],
        ['Rain gauge', 'Tipping bucket, 0.2 mm per tip, reed switch output', '1', 'Each tip is a pulse; the resolution is the bucket, not the electronics.'],
        ['Instrumentation amplifier', 'Low-offset instrumentation amplifier for the pyranometer millivolt signal', '1', 'A pyranometer puts out single-digit millivolts at full scale, which no general-purpose converter input can resolve directly.'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'For the amplified radiation signal, the vane and the battery rail. The on-chip converter is unusable while the radio transmits.'],
        ['Real-time clock', 'DS3231 with a backup cell', '1', 'A logged reading with an unset clock cannot be placed in a series, which is the first lesson of the offline-data material.'],
        ['Local storage', 'microSD card module, or the on-board flash with a ring buffer', '1', 'The station must survive weeks with no network. Seventy-two hours of twelve channels is about 1.2 MB.'],
        ['Power', '20 W solar panel, charge controller and a 12 V 18 Ah sealed battery', '1 set', 'A candidate site usually has no supply. Size the battery from the winter radiation figure the station is there to measure.'],
        ['Mast and guys', '3 m galvanised mast, three guys, three ground anchors', '1 set', 'Everything on the mast is a drag load on a cantilever, including the enclosure.']
      ],
      ch: [
        ['rad', 'Global radiation', 'Amplified pyranometer output scaled to W/m², integrated to MJ/m²/day for the energy and lighting arithmetic'],
        ['tmp', 'Air temperature', 'SHT35 in the radiation shield, the figure every degree-hour calculation uses'],
        ['rh', 'Relative humidity', 'SHT35, used with temperature to compute the deficit the crop will experience'],
        ['an:wind', 'Wind speed', 'Pulse count per interval from the cup anemometer, corrected to the reference height with the correction recorded'],
        ['an:vane', 'Wind direction', 'Potentiometric vane into the converter, needed for the prevailing-direction argument about orientation and shelter'],
        ['an:rain', 'Rainfall', 'Tip count accumulated to depth, the input to the rain-harvest calculation'],
        ['an:batt', 'Battery voltage', 'Proves the station will survive the winter it is measuring'],
        ['din', 'Enclosure door', 'Records every opening, so a step change in the data has an explanation beside it']
      ],
      out: [
        ['dout', 'Status indicator', 'Logging, network present, or fault — visible from the ground without opening the box'],
        ['dout', 'Heater for the rain gauge', 'Optional, and only where freezing would otherwise stop the gauge for weeks']
      ],
      steps: [
        'Decide what the station is for before buying anything: design wind speed, radiation for the energy budget, radiation for the lighting budget, and rainfall for the harvest calculation. Each needs a different accuracy.',
        'Bench every sensor individually against a reference before it goes on the mast: the temperature sensor in an ice bath, the rain gauge with a measured volume, the anemometer against a second anemometer.',
        'Build the radiation signal chain and verify it with an injected millivolt source across the full range, recording indicated against injected.',
        'Set and verify the real-time clock, and write the code so that a reading taken before the clock is set is marked rather than stored as though placed.',
        'Implement local logging with a ring buffer and monotonic sequence numbers, and test the replay path by filling the buffer and uploading it twice.',
        'Erect and guy the mast, level the radiation sensor and the rain gauge, and photograph the horizon from the radiation sensor position in eight directions.',
        'Survey every obstruction: height and bearing, measured rather than estimated, and compute the solstice shadow length for each.',
        'Run for a full season, comparing monthly totals against a public dataset for the nearest station and recording the discrepancy rather than explaining it away.',
        'Produce the site dossier: orientation with its argument, radiation by month, design wind speed with its source, the shadow survey, the water analysis, the soil bearing figure and the consents.',
        'Produce the layout: growing area from the production target, the function-by-function area breakdown, the derived usable fraction and the resulting footprint.'
      ],
      tests: [
        ['Radiation chain against an injected source', 'Indicated matches injected within 1 per cent across the range', 'The pyranometer calibration is useless if the amplifier and converter after it are not verified.'],
        ['Temperature against an ice bath and a reference', 'Within the sensor stated accuracy at both points', 'A shielded sensor should agree; if it does not, the problem is the shield or the mounting.'],
        ['Rain gauge with a measured volume', 'Tip count matches the volume within one tip', 'The calibration is mechanical, and a gauge out of level reads low in a predictable direction.'],
        ['Anemometer against a second instrument', 'Agreement within the combined accuracy over a windy hour', 'There is no cheap laboratory reference for wind. Two instruments disagreeing is the available test.'],
        ['Clock survives a power cycle', 'Time is correct after a 24-hour power removal', 'A station that loses time produces data that cannot be placed in a series.'],
        ['Buffer replay with an interrupted upload', 'No duplicate and no missing row after a mid-upload interruption and retry', 'This is the test that fails, and it is the reason ingestion must be idempotent.'],
        ['Monthly radiation total against a public dataset', 'Within a stated and recorded tolerance of the nearest station', 'Not a calibration, but it catches a shaded or tilted sensor, which is the usual fault.'],
        ['Shadow survey against measured shadow', 'Computed solstice shadow length matches a measured shadow within 10 per cent on a clear day near the solstice', 'The computation is simple and the error is almost always in the obstruction height.'],
        ['Winter battery survival', 'Battery stays above its cut-off through the darkest week recorded', 'Sized from the radiation figure the station is measuring, which is pleasingly circular and has to be checked against reality.']
      ],
      safety: [
        'Mast erection: three guys and ground anchors before anything is mounted, and never raise a mast near an overhead line.',
        'The solar supply is extra-low voltage, but a 12 V 18 Ah battery will deliver hundreds of amps into a short. Fuse at the battery terminal.',
        'Sealed lead-acid batteries vent hydrogen when charging. The enclosure needs a vent, and no sealed box with a battery in it.',
        'The optional rain gauge heater is the only item here that may tempt a mains supply. It is extra-low voltage or it is a licensed electrician\'s work.'
      ],
      hazard: [
        ['Mast falling during erection or in wind', 'Guy before mounting, tension all three, and inspect the anchors after the first storm.'],
        ['Contact with an overhead line', 'Survey for overhead lines and keep the full exclusion distance. A 3 m mast carried upright is taller than it looks.'],
        ['Battery short circuit', 'A fuse at the battery terminal, insulated tools, and the terminal covers refitted.'],
        ['Hydrogen accumulation in the enclosure', 'A vented enclosure and a charge controller that does not overcharge.']
      ],
      calc: ['gha-rain-harvest', 'gha-degree-hours', 'gha-dli', 'gha-area-from-target', 'gha-usable-area', 'gha-wind-pressure'],
      ref: ['sager1988', 'vonelsner2000', 'kamilaris2018', 'incrocci2020'],
      lessons: ['GHA-C02-01', 'GHA-C02-02', 'GHA-C04-04', 'GHA-C07-04']
    });

  /* ------------------------------------------------------------------ P3 */
  P('GHA-P3', 'climate-node', 'Climate Control Node', 'bi-thermometer-half', 'Sequences heat, vent and screen', 'Climate',
    'Advanced', '5 weeks',
    'The node that holds the house. Aspirated temperature and humidity at crop height, carbon dioxide, inside radiation, leaf temperature and an outside weather input; a computed vapour pressure deficit; and a sequencer that allocates one temperature error to screen, heater and vent in a documented priority with a deadband between the opposing pair. The interlocks and the sequence live on the microcontroller and continue alone, because the fault this project exists to prevent is heating and venting at the same time, and the fault it exists to survive is the loss of everything above it.',
    {
      geom: [
        ['Sensor position', 'Aspirated screen at crop height, 1.8 m, at the centre of the zone, 3 m from any heating pipe and 2 m from the gable', 'A climate sensor measures where it is. In sun, over a pipe or against glass it measures the fixture.'],
        ['Aspiration', 'Forced draught of at least 2 m/s across the sensing element, drawn rather than blown', 'A blown aspirator warms the air with its own motor. Draw the air past the element and exhaust it away.'],
        ['Leaf temperature', 'Infrared sensor at 0.6 m above the canopy, 45° from vertical, field of view entirely on leaf', 'The leaf-to-air deficit needs leaf temperature, and a sensor that sees substrate or pipe between the leaves reports neither.'],
        ['Carbon dioxide sampling', 'Single sensor in the aspirated screen, or a sample line of 6 mm tube with a known purge time', 'A shared analyser on a sample line is cheaper per zone and introduces a purge delay that must be in the control code.'],
        ['Inside radiation', 'Quantum sensor above the canopy, levelled, clear of lamps and structure shadow at midday', 'This is the signal the irrigation scheduler in P4 integrates, so it is shared rather than duplicated.'],
        ['Enclosure', 'IP65, 300 × 250 × 150 mm, on a gable post at 1.5 m, glands downward', 'Above the splash from the floor, within reach without a platform, out of the drip line from the roof.'],
        ['Field cable', '24 V distribution from the plant room, furthest zone 180 m of route', 'The volt drop over 180 m is what sizes that cable, not the current. Part VII does the arithmetic.'],
        ['Actuator interface', 'Relay outputs to the vent drive, heating valve and screen drive contactors, all in the electrician\'s panel', 'This project ends at the contactor coil. The motor circuits beyond it are designed nowhere here.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Holds the sequence and the interlocks and continues alone when the server and the network are gone.'],
        ['Air temperature and humidity', 'SHT35, factory calibrated, in the aspirated screen', '1', 'The deficit computation needs both from the same point, so one part measuring both removes a class of error.'],
        ['Aspirator fan', '24 V 60 mm axial fan with a tachometer output', '1', 'The tachometer matters: an aspirated screen with a stopped fan is an unaspirated screen that still reports.'],
        ['Leaf temperature sensor', 'MLX90614 infrared thermometer with a narrow field of view', '1', 'Non-contact, so it does not alter the leaf it measures, and the narrow field keeps the substrate out of the reading.'],
        ['Carbon dioxide sensor', 'Non-dispersive infrared sensor with a stated baseline calibration procedure', '1', 'The whole measurement is a ratio against a reference, so the baseline procedure is part of the specification.'],
        ['Quantum sensor', 'PAR sensor with its calibration certificate and a millivolt output', '1', 'Shared with the irrigation scheduler, which is why it is specified here rather than twice.'],
        ['Instrumentation amplifier', 'Low-offset amplifier for the quantum sensor millivolt output', '1', 'Six millivolts at full sun needs a gain stage before any ordinary converter.'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'Quantum sensor, supply rail and vent position feedback. The on-chip converter is unavailable while the radio is active.'],
        ['Vent position feedback', 'Linear potentiometer or rotary encoder on the vent drive', '1', 'Commanding a vent is not opening it. Position feedback is how the proof-of-effect rule is satisfied.'],
        ['Relay output board', '4-channel relay board, optoisolated inputs, flyback protected', '1', 'Screen, heating valve, vent open and vent close, each to a contactor coil in the electrician\'s panel.'],
        ['Optoisolated input board', '4-channel optoisolated input board', '1', 'Wind limit, rain detector, vent limit switches and the panel emergency stop contact.'],
        ['Real-time clock', 'DS3231 with a backup cell', '1', 'A control event without a reliable timestamp cannot be correlated with anything.'],
        ['Local storage', 'microSD module with a ring buffer', '1', 'The node logs its own decisions, which is what makes a simultaneous heat-and-vent event detectable afterwards.'],
        ['Power', '24 V 2 A supply in the plant room, fused extra-low-voltage run to the node', '1', 'The mains side of that supply is a licensed electrician\'s work and is not designed here.']
      ],
      ch: [
        ['tmp', 'Air temperature', 'SHT35 in the aspirated screen at crop height; the controlling temperature for the whole sequence'],
        ['rh', 'Relative humidity', 'SHT35, used only to compute the deficit, never as a setpoint'],
        ['tmp', 'Leaf temperature', 'Infrared sensor above the canopy, for the leaf-to-air deficit'],
        ['co2', 'Carbon dioxide', 'Non-dispersive infrared, with the baseline calibration date carried alongside the reading'],
        ['par', 'Inside radiation', 'Quantum sensor above the canopy, integrated to a daily light integral and shared with the irrigation scheduler'],
        ['an:pos', 'Vent position', 'Potentiometric feedback from the drive, so the achieved position can be compared with the commanded one'],
        ['an:batt', 'Supply rail', 'The 24 V rail at the node, divided into the converter'],
        ['din', 'Wind limit', 'From the site anemometer; closes the vent regardless of what the temperature loop wants'],
        ['din', 'Rain detector', 'Closes the vent on a fruiting crop; a wet crop is a disease decision, not a comfort one'],
        ['din', 'Vent limit switches', 'Fully open and fully closed, so a drive that has stalled mid-travel is detectable'],
        ['din', 'Emergency stop contact', 'A clean contact from the electrician\'s panel; the node reads it and never drives it'],
        ['an:fan', 'Aspirator tachometer', 'Proves the screen is aspirated; a stopped fan invalidates every reading from that screen']
      ],
      out: [
        ['dout', 'Heating valve', 'To the contactor coil. Permitted only below the lower deadband threshold and never while the vent is commanded open.'],
        ['dout', 'Vent open', 'To the contactor coil. Blocked by the wind limit, the rain detector and the heating interlock.'],
        ['dout', 'Vent close', 'To the contactor coil. Driven by the wind and rain overrides directly, in the layer closest to the actuator.'],
        ['dout', 'Thermal screen', 'To the contactor coil, with the gapping sequence on opening so condensate does not fall on the crop.']
      ],
      steps: [
        'Build and verify the sensing chain before writing any control: each sensor against a reference, the quantum chain against an injected millivolt source, the vent feedback against a measured position.',
        'Implement the psychrometry: saturation vapour pressure from the Buck relation, air deficit, leaf-to-air deficit, dew point. Check every one against the reference implementation before it reaches a control path.',
        'Write the actuator priority table on paper: every actuator as a row, every loop and constraint as a column, every cell resolved.',
        'Implement the interlock layer first and separately, with no write path from the control loops: heating and venting mutually exclusive, wind and rain forcing the vent closed, emergency stop forcing every output to its safe state.',
        'Implement the sequencer: one temperature error allocated to screen, then heating, then venting, with the deadband between the opposing pair and hysteresis on each transition.',
        'Add the carbon dioxide strategy as a function of vent position rather than as an independent loop, because enrichment and ventilation are one decision.',
        'Add the proof-of-effect checks: commanded against achieved vent position, aspirator tachometer against expected, and a fault on every divergence.',
        'Log every input, every actuator state and the commanding source together, on one time axis, because that log is the only way a simultaneous heat-and-vent event is ever found.',
        'Test the interlocks by provocation, one at a time, with the outputs connected to indicators rather than to contactors.',
        'Commission with the contactors connected: drive every actuator through its full travel in both directions, record the travel times and the currents, and keep them as the baseline.'
      ],
      tests: [
        ['Psychrometry against the reference implementation', 'Saturation vapour pressure, air deficit, leaf deficit and dew point all match the independent reference to the stated tolerance', 'Every climate decision rests on this arithmetic; getting it wrong is undetectable from the outside.'],
        ['Heating and venting mutual exclusion', 'No input combination, including invalid and missing readings, produces both outputs active', 'The fault this whole project exists to prevent. Enumerate the combinations rather than reasoning about them.'],
        ['Wind override', 'Vent closes on the wind limit regardless of temperature error, within the drive travel time', 'A structural protection outranking a climate preference, and the response time is the whole of it.'],
        ['Rain override', 'Vent closes on the rain detector, and the override is logged with its source', 'A wet crop is a disease event. The log matters because growers query this override more than any other.'],
        ['Emergency stop', 'Every output reaches its safe state with the controller powered and with it unpowered', 'A protection that depends on the controller is not a protection.'],
        ['Missing sensor reading', 'A missing temperature produces a defined, safe actuator state rather than an undefined one', 'Absence is a case, and it is the case that produces inexplicable behaviour when it is not handled.'],
        ['Aspirator failure', 'A stopped aspirator fan raises a fault and marks the affected readings as suspect within one sample', 'An unaspirated screen reports confidently and wrongly, which is worse than reporting nothing.'],
        ['Vent position divergence', 'A commanded movement that does not produce the expected position change raises a fault', 'Commanding is not achieving, and a stalled drive otherwise presents as a house that will not cool.'],
        ['Screen gapping', 'The screen opens in stages with the stated dwell at each, verified by the position feedback', 'Opening in one movement drops the condensate on the crop, which is a fungal infection by design.'],
        ['Network loss', 'The node continues the full sequence with the server, the broker and the network all absent', 'The degradation statement, tested rather than asserted.'],
        ['Deadband behaviour at the boundary', 'No chattering across the heating-to-venting transition over a slow temperature sweep', 'Hysteresis is what prevents it, and the test is a sweep rather than a step.']
      ],
      safety: [
        'The 24 V field distribution is extra-low voltage. Every contactor coil it drives sits in a panel that is a licensed electrician\'s work, and no mains circuit is designed anywhere in this project.',
        'Vent drives have crush points along their whole travel. Commission with nobody in the vent path and with the drive isolated while anything is mounted.',
        'Carbon dioxide enrichment is a confined-space hazard. Enrichment hardware is outside this project, and any node that commands it needs an independent concentration alarm with its own power.',
        'Heating pipes run at temperatures that burn on contact. Mount and service sensors with the heating isolated and cooled.',
        'The emergency stop is read by this node and driven by nothing in it. A stop that depends on software is not a stop.'
      ],
      hazard: [
        ['Crush injury from a vent drive', 'Isolate the drive before any work on the vent, and commission with the vent path clear and observed.'],
        ['Burn from heating pipework', 'Isolate and allow to cool before mounting anything near a pipe run.'],
        ['Asphyxiation from carbon dioxide enrichment', 'An independent concentration alarm with its own supply, and no entry while enrichment is active.'],
        ['Fall while mounting sensors at canopy height', 'Platform access, and mount from outside the crop row rather than reaching across it.']
      ],
      calc: ['gha-svp', 'gha-vpd', 'gha-dewpoint', 'gha-abs-humidity', 'gha-heat-loss', 'gha-vent-rate', 'gha-screen-saving', 'gha-pid-zn', 'gha-deadband', 'gha-ntc-resistance'],
      ref: ['buck1981', 'bot1995', 'papadakis1996', 'kittas1997', 'teitel2008', 'vanhenten_diss', 'stanghellini_diss'],
      lessons: ['GHA-C04-01', 'GHA-C04-02', 'GHA-C04-03', 'GHA-C07-03', 'GHA-C07-05', 'GHA-C07-07', 'GHA-C07-08']
    });

  /* ------------------------------------------------------------------ P4 */
  P('GHA-P4', 'fertigation-node', 'Irrigation and Fertigation Controller', 'bi-droplet-half', 'Proves water moved', 'Water',
    'Advanced', '5 weeks',
    'Radiation-sum scheduling with proof of delivery, and conductivity and pH dosing that does not believe its own sensor until the solution is mixed. A flow meter on the main, differential pressure across the filter, drain volume and conductivity per zone, and an acid and nutrient dosing path with A and B concentrates that never meet before dilution. The design rule throughout is that commanding is not achieving: every event compares delivered volume against commanded volume, and a divergence is a fault rather than a successful irrigation.',
    {
      geom: [
        ['Mixing length', 'At least 2.0 m of 50 mm pipe, or a mixing vessel, between the last injection point and the conductivity cell', 'A sensor upstream of complete mixing reads an unmixed stream, and the dosing loop then oscillates against an artefact.'],
        ['Injection points', 'A, B and acid injected in that order, each at least 300 mm apart, all downstream of the main flow meter', 'Separated so that concentrates meet dilute water rather than each other, and downstream so the meter measures water rather than solution.'],
        ['Flow meter installation', 'Ten diameters of straight pipe upstream and five downstream', 'A meter installed against a bend reads a swirl. The straight length is part of the specification, not a recommendation.'],
        ['Filter differential tappings', 'One tapping each side of the filter, 300 mm from it, into a differential transmitter', 'The rising differential predicts the starved irrigation event days before it happens.'],
        ['Drain collection', 'One gutter per zone falling to a tipping vessel and a conductivity cell, below the lowest slab', 'Drain volume and conductivity per zone are the only direct evidence that the strategy is working.'],
        ['Concentrate tanks', 'A and B tanks bunded separately, acid tank bunded and locked, all with level sensors', 'Bunding is a chemical containment requirement and the separation is a chemical compatibility one.'],
        ['Dosing pump mounting', 'Above the tank liquid level with a foot valve, or flooded suction with an anti-siphon valve', 'A siphon from a concentrate tank into the main is a crop-destroying event that gravity performs unaided.'],
        ['Enclosure', 'IP65, 400 × 300 × 200 mm, in the plant room, glands downward, away from the acid tank', 'Acid vapour finds electronics. The enclosure is in the same room and not above the tank.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Holds the scheduler, the dosing loops and the interlocks, and continues when the server is gone.'],
        ['Flow meter', 'Magnetic or turbine flow meter on the main, with a pulse output', '1', 'The single measurement that turns an open-loop irrigation controller into one that knows water moved.'],
        ['Conductivity cell', 'Two-electrode or toroidal cell with an integrated temperature element, with a stated cell constant', '1', 'Temperature compensation is not optional: the same solution reads about 20 per cent apart across a daily swing.'],
        ['pH electrode', 'Industrial pH electrode with a flowing junction and a preamplifier at the electrode', '1', 'A high-impedance signal on a long cable is an antenna. The preamplifier belongs at the electrode.'],
        ['Differential pressure transmitter', '4 to 20 mA transmitter across the filter', '1', 'A live-zero loop, so a broken wire reads below range and is reported as a fault rather than as a clean filter.'],
        ['Pressure transmitters', '4 to 20 mA transmitters at the pump outlet and at the furthest zone', '2', 'Near and far pressures as a pair; their difference is what sets uniformity.'],
        ['Dosing pumps', 'Peristaltic or diaphragm metering pumps for A, B and acid, with calibrated delivery', '3', 'Calibrated delivery means the recipe can be computed as a mass rather than guessed as a run time.'],
        ['Solenoid valves', '24 V solenoid valves, one per zone, normally closed', '4', 'Normally closed so the safe state on power loss is no irrigation rather than continuous irrigation.'],
        ['Tank level sensors', 'Submerged pressure transmitters in the A, B, acid and buffer tanks', '4', 'The most reliable of the three level principles, and the only one unaffected by foam and condensation.'],
        ['Drain tipping vessels', 'Tipping vessel with a reed switch, one per zone, with a known volume per tip', '4', 'Volume per tip is the calibration; the electronics only counts.'],
        ['Drain conductivity cells', 'Conductivity cell with temperature element, one per zone', '4', 'Drain conductivity against feed conductivity is the salt balance, read directly.'],
        ['Current loop sense resistors', 'Precision 150 Ω, 0.1 per cent, low temperature coefficient', '3', 'The resistor tolerance appears in the reading and its temperature coefficient appears as drift.'],
        ['External ADC', 'ADS1115, 16-bit, I²C, two devices on different addresses', '2', 'Three current loops, two conductivity cells, pH and the supply rail is more channels than one device has.'],
        ['Relay output board', '8-channel relay board, optoisolated, flyback protected', '1', 'Four zone valves, three dosing pumps and the main pump contactor.'],
        ['Power', '24 V 5 A supply in the plant room, fused per circuit', '1', 'The mains side of that supply, and the main pump circuit, are a licensed electrician\'s work and are designed nowhere here.']
      ],
      ch: [
        ['an:flow', 'Main flow', 'Pulse count integrated to delivered volume per event and compared against commanded volume'],
        ['an:ec', 'Feed conductivity', 'Temperature-compensated to 25 °C, downstream of complete mixing, never upstream of it'],
        ['an:ph', 'Feed pH', 'From the preamplified electrode, with the last calibration date and slope carried alongside the reading'],
        ['an:press', 'Filter differential', 'Rising differential predicts the starved irrigation event before any zone notices'],
        ['an:press', 'Pump outlet pressure', 'The duty point, read directly, so a drifting pump is visible as a trend'],
        ['an:press', 'Far zone pressure', 'Paired with the pump outlet; the difference is the uniformity budget'],
        ['an:level', 'Concentrate levels', 'A, B, acid and buffer tanks, so a dosing run cannot start against an empty tank'],
        ['an:drain', 'Drain volume per zone', 'Tip count times the calibrated volume per tip'],
        ['an:ec', 'Drain conductivity per zone', 'Against feed conductivity, this is the salt balance of the root zone'],
        ['par', 'Radiation sum', 'From the climate node quantum sensor, integrated to the joule threshold that fires a shot'],
        ['wgt', 'Substrate weight', 'From the root zone bench, used as the alternative or confirming trigger'],
        ['din', 'Zone valve feedback', 'Auxiliary contact proving the valve moved, not only that the coil was energised'],
        ['din', 'Bund leak detection', 'A conductive or float sensor in each bund; a leaking concentrate tank is a containment event'],
        ['an:batt', 'Supply rail', 'The 24 V rail at the controller']
      ],
      out: [
        ['dout', 'Zone valves', 'Four, normally closed, one per 300 m² zone. Interlocked so no two open together beyond the pump capacity.'],
        ['dout', 'Main pump contactor', 'To the coil in the electrician\'s panel, with dry-run protection and a minimum-run timer ahead of it.'],
        ['dout', 'Dosing pump A', 'Calcium and iron concentrate, metered by mass against the recipe rather than by run time.'],
        ['dout', 'Dosing pump B', 'Sulphate and phosphate concentrate, never sharing a tank or an injection point with A.'],
        ['dout', 'Acid dosing pump', 'Dosed against measured alkalinity demand, with a hard upper bound per event that software cannot raise.']
      ],
      steps: [
        'Calibrate before automating: the flow meter against a measured volume, each dosing pump against a measured mass, the conductivity cell against a standard solution at two temperatures, and the pH electrode against two fresh buffers with the slope recorded.',
        'Verify every 4 to 20 mA loop end to end with an injected current, then disconnect a wire and confirm the software reports a fault rather than a zero.',
        'Build the hydraulic model from the network drawing: head loss per segment, velocity per segment, near and far emitter pressures, and the duty point.',
        'Implement the radiation-sum scheduler: integrate the shared quantum signal, fire a shot at a configurable joule threshold, and define the shot in litres rather than minutes.',
        'Implement the delivery check: compare delivered volume against commanded volume on every event and raise a fault on divergence beyond a stated tolerance.',
        'Implement the dosing loops only after proving the mixing: verify with a step change in dose that the conductivity cell sees a mixed stream, not a slug.',
        'Implement the interlocks separately: no dosing without flow, no dosing against an empty tank, a hard per-event acid bound, a dry-run cut-out and a minimum-run timer on the pump, and valves to the closed state on any fault.',
        'Implement the drain measurement and compute drain percentage and the feed-to-drain conductivity ratio per zone.',
        'Test every interlock by provocation with the outputs on indicators, then with water only and no concentrate.',
        'Commission with nutrient: run one full day of events, compare delivered against commanded for each, verify the drain percentage against the target, and send a feed and a drain sample to a laboratory to confirm the recipe the controller believes it is making.'
      ],
      tests: [
        ['Flow meter against a measured volume', 'Within 2 per cent over at least five fillings of a known vessel', 'Every delivery claim in the system rests on this one calibration.'],
        ['Dosing pump mass calibration', 'Delivered mass per revolution or per stroke within the stated tolerance, for each of the three pumps', 'A recipe computed in grams and delivered in guessed seconds is not a recipe.'],
        ['Conductivity at two temperatures', 'Compensated readings of one standard solution agree within the cell accuracy at 15 and 25 °C', 'Uncompensated conductivity moves about 20 per cent across a daily swing, which is larger than any dosing error being hunted.'],
        ['pH two-point calibration with slope', 'Slope within the acceptable range, recorded, and used as the replacement criterion', 'A pH electrode is a consumable, and the slope is how its remaining life is measured.'],
        ['Current loop broken-wire detection', 'A disconnected transmitter reports a fault, not a zero reading', 'A live zero is the whole reason the 4 to 20 mA loop exists.'],
        ['Delivered against commanded volume', 'Agreement within tolerance on every event, and a fault raised when a valve is manually closed mid-event', 'The test that catches a blocked filter, a closed valve and a failed pump, all of which an open-loop controller reports as success.'],
        ['Mixing verification', 'A step change in dose appears at the conductivity cell as a step, not as a spike and a recovery', 'If the cell sees a slug, the loop is tuning against the plumbing.'],
        ['Dosing without flow', 'No dosing pump can run when the flow meter reads zero, under any software state', 'Dosing into a static pipe produces a concentrated slug that reaches the crop on the next event.'],
        ['Empty tank interlock', 'A dosing run against a tank below its minimum is refused and reported', 'A metering pump running dry delivers nothing while reporting that it ran.'],
        ['Acid upper bound', 'A per-event acid limit that no software path can exceed, verified by commanding an excessive dose', 'The one dosing fault that can destroy a crop in a single event.'],
        ['Dry-run protection', 'The pump stops on loss of flow or pressure within seconds, verified by closing the suction valve', 'A pump running dry destroys its seal in minutes.'],
        ['Power loss safe state', 'Every valve closed and every dosing pump stopped with the supply removed', 'Normally closed valves make the safe state the de-energised state, which is why they were specified.'],
        ['Drain percentage against target', 'Measured drain between 20 and 35 per cent of applied volume per zone over a full day', 'The drain is both the salt flush and the instrument; outside that band the strategy is wrong.'],
        ['Laboratory confirmation of the recipe', 'Feed analysis agrees with the computed recipe within a stated tolerance for every macronutrient', 'The controller believes its own arithmetic. Only a laboratory can say whether the arithmetic made the solution.']
      ],
      safety: [
        'Concentrated nitric or phosphoric acid: eye and skin protection, a bunded and locked tank, an eye wash within reach, and never add water to acid. Dilution is exothermic.',
        'A and B concentrates must never be mixed concentrated. Separate bunds, separate pumps, separate injection points, and labels that survive a wash-down.',
        'Anti-siphon protection on every concentrate line: gravity will empty a concentrate tank into the main through a stopped pump if nothing prevents it.',
        'The 24 V field distribution is extra-low voltage. The main pump circuit and the supply to it are a licensed electrician\'s work and are designed nowhere here.',
        'Commission with water only. No concentrate goes into a system whose interlocks have not been provoked and seen to hold.'
      ],
      hazard: [
        ['Acid splash during tank filling or line work', 'Full face protection and gloves, a bunded filling point, an eye wash within ten seconds, and no filling alone.'],
        ['Concentrate siphoning into the main', 'Anti-siphon valves, injection above the liquid level or a flooded suction with a non-return, and a pressure test of each line.'],
        ['Crop loss from an acid or nutrient overdose', 'A hard per-event bound in the interlock layer, below the control layer, that no setpoint change can raise.'],
        ['Pump seal destruction from dry running', 'Dry-run protection on flow or pressure rather than on level alone, verified by closing the suction valve under test.'],
        ['Slip hazard in a wet plant room', 'Drainage fall away from the panel, and the enclosure mounted clear of the splash zone.']
      ],
      calc: ['gha-pipe-friction', 'gha-pipe-velocity', 'gha-pump-power', 'gha-emitter-flow', 'gha-uniformity', 'gha-run-time', 'gha-et-energy', 'gha-salt-mass', 'gha-stock-tank', 'gha-acid-dose', 'gha-leach-fraction', 'gha-ec-dilution', 'gha-water-demand', 'gha-tank-sizing'],
      ref: ['sonneveld2009', 'raviv2008', 'incrocci2020', 'gallardo2020', 'baille1994', 'jolliet1994', 'penman1948'],
      lessons: ['GHA-C05-01', 'GHA-C05-02', 'GHA-C05-03', 'GHA-C05-04', 'GHA-C05-05', 'GHA-C07-02', 'GHA-C07-07']
    });

  /* ------------------------------------------------------------------ P5 */
  P('GHA-P5', 'rootzone-bench', 'Root Zone and Substrate Bench', 'bi-moisture', 'Weighs what the crop drank', 'Root zone',
    'Intermediate', '3 weeks',
    'A measuring bench rather than a control node. One representative slab on a load cell with substrate temperature, dielectric moisture and matric tension beside it, logged on the same axis as the irrigation events from P4, so that what left the root zone between two shots is a measurement rather than an estimate. It also carries the saturation-and-drainage test rig that produces the porosity figures a medium is actually specified by, and it is the project that makes the air-and-water trade visible instead of theoretical.',
    {
      geom: [
        ['Load cell arrangement', 'Four shear-beam cells under a free platform, 1200 × 250 mm, carrying one slab', 'Four cells under a free platform is the same geometry as any weighing instrument: nothing may bridge the platform but the slab.'],
        ['Platform clearance', 'A minimum 10 mm gap on every side, and the drip line and drain tube routed so neither touches the platform', 'A drain tube resting on the platform is a weight that comes and goes with the irrigation, which looks exactly like crop uptake.'],
        ['Levelling', 'Platform level within 0.5° in both axes, checked under load', 'An out-of-level platform loads the cells unevenly and the error changes as the slab mass changes.'],
        ['Substrate probes', 'Temperature and dielectric moisture inserted horizontally at mid-slab height, 150 mm from the end', 'Horizontal at mid-height samples the zone the roots occupy; vertical from the top samples the wetting front.'],
        ['Tensiometer', 'Ceramic cup at mid-slab height, 300 mm from the moisture probe', 'Far enough not to be in the disturbed zone of the other probe, close enough to be in the same root zone.'],
        ['Drainage test rig', 'A 1.0 L cylinder with a removable base plate and a drainage tray, plus a second cylinder of double the height', 'The second cylinder is the whole point: the same material in two geometries gives two sets of numbers.'],
        ['Enclosure', 'IP65, 200 × 150 × 100 mm, under the gutter, glands downward', 'Close to the cells so the bridge excitation cable is short, and out of the irrigation drip line.']
      ],
      mats: [
        ['Controller board', 'ESP32-WROOM-32 development board', '1', 'Logs and publishes; it commands nothing, which is why it carries no relay board.'],
        ['Load cells', 'Shear-beam load cells, 50 kg each, IP67, with a four-wire bridge', '4', 'Fifty kilograms each gives headroom over a saturated slab plus a mature plant with fruit on it.'],
        ['Bridge amplifier', 'HX711 or a 24-bit delta-sigma bridge amplifier with a stable reference', '1', 'A load cell signal is millivolts per volt of excitation. A general-purpose converter cannot resolve it.'],
        ['Summing box', 'Four-cell summing junction with trim resistors', '1', 'Four cells into one bridge needs corner trimming, or the reading depends on where the mass sits.'],
        ['Substrate temperature probe', 'Stainless-sheathed digital temperature probe', '1', 'A sheathed probe survives insertion and removal between crops; a bare thermistor does not.'],
        ['Dielectric moisture sensor', 'Capacitance or time-domain sensor rated for the substrate, with a stated calibration method', '1', 'A resistive sensor in a fertigated substrate measures mostly salinity and corrodes.'],
        ['Tensiometer', 'Ceramic-cup tensiometer with a pressure transducer output', '1', 'Tension is the quantity the plant experiences, and it is the one the other two sensors cannot infer.'],
        ['External ADC', 'ADS1115, 16-bit, I²C', '1', 'Tensiometer transducer and the supply rail; the bridge amplifier handles the cells on its own interface.'],
        ['Real-time clock', 'DS3231 with a backup cell', '1', 'The whole value of this bench is correlation with the irrigation events, which needs a trustworthy timestamp.'],
        ['Local storage', 'microSD module with a ring buffer', '1', 'Thirty-second sampling on five channels for a season is a substantial record and it must survive a network outage.'],
        ['Test rig cylinders', 'Two acrylic cylinders of 1.0 L and double height, with removable perforated base plates', '2', 'The saturation-and-drainage test needs a known volume and a free-draining base.'],
        ['Balance', 'Bench balance, 5 kg capacity, 1 g resolution', '1', 'The porosity test is three weighings. The resolution of the balance is the resolution of the result.'],
        ['Drying oven or dehydrator', 'Capable of holding 105 °C, or a documented alternative with its temperature recorded', '1', 'The dry mass is the third weighing, and an undried sample overstates the solid fraction.'],
        ['Power', '24 V 1 A supply from the plant room, fused extra-low-voltage run', '1', 'The mains side of that supply is a licensed electrician\'s work and is not designed here.']
      ],
      ch: [
        ['wgt', 'Slab mass', 'Four summed shear-beam cells; the difference between two irrigation events is what the crop and the drain removed'],
        ['tmp', 'Substrate temperature', 'Mid-slab, horizontal, the figure that air temperature cannot substitute for'],
        ['an:moist', 'Substrate water content', 'Dielectric sensor calibrated for this substrate at the working conductivity'],
        ['an:tens', 'Matric tension', 'Ceramic-cup tensiometer; the only one of the three that predicts stress'],
        ['an:batt', 'Supply rail', 'The 24 V rail at the bench'],
        ['din', 'Irrigation event marker', 'A contact from the P4 zone valve, so events land on the same time axis as the weight trace']
      ],
      out: [
        ['dout', 'Status indicator', 'Logging, network present, or fault — readable from the path without reaching into the crop row']
      ],
      steps: [
        'Build the platform and prove the mechanical arrangement first: nothing touching it but the slab, a clearance all round, and the drip and drain routed clear.',
        'Trim the four cells with a known mass placed at each corner and at the centre, and verify the summed reading is within tolerance at all five positions.',
        'Calibrate the bench with certified masses across the working range and record indicated against applied.',
        'Verify repeatability: place and remove the same mass twenty times and report the spread, because a load cell bench is only as good as its repeatability.',
        'Insert the substrate probes horizontally at mid-height and calibrate the dielectric sensor for this substrate: gravimetric samples at several water contents, oven-dried, against the indicated value.',
        'Install and de-air the tensiometer, and verify it against a known suction before trusting a reading.',
        'Wire the irrigation event marker from the P4 zone valve auxiliary contact so the two records share one axis.',
        'Log for at least three irrigation cycles and read, from the weight trace alone, how much each event delivered and how much left between events.',
        'Run the saturation-and-drainage test on three candidate media in the 1.0 L cylinder and on one of them in the double-height cylinder, and report all four results.',
        'Publish the comparison: the same material in two geometries, with the air-filled porosity difference stated, because that is the result the whole project exists to produce.'
      ],
      tests: [
        ['Corner loading', 'A known mass reads the same within tolerance at all four corners and the centre', 'Untrimmed cells make the reading depend on where the plant grew, which is undetectable in service.'],
        ['Calibration against certified masses', 'Indicated within the stated tolerance across the working range', 'The bench is an instrument, and an uncalibrated instrument produces numbers rather than measurements.'],
        ['Repeatability', 'Twenty placements of the same mass with a spread within the stated tolerance', 'The spread bounds the smallest water uptake the bench can resolve, which is the whole question.'],
        ['Bridging detection', 'Resting the drain tube on the platform produces a detectable step in the reading', 'The test exists to show how easily this error happens and how large it is.'],
        ['Temperature drift', 'A loaded platform held at constant mass over a 20 K ambient swing stays within tolerance', 'Load cells drift with temperature and a greenhouse swings daily. The compensation has to be verified.'],
        ['Dielectric calibration against gravimetric samples', 'Indicated water content agrees with oven-dried gravimetric values within the stated tolerance', 'Published calibrations are for other substrates and other salinities.'],
        ['Tensiometer against a known suction', 'Reads the applied suction within tolerance and holds it without drift over an hour', 'An air-locked tensiometer reads plausible and wrong, and only a known suction reveals it.'],
        ['Event correlation', 'Every irrigation event in the P4 log appears as a step in the weight trace within one sample', 'If they do not correlate, one of the two clocks is wrong and the whole record is unusable.'],
        ['Porosity test reproducibility', 'Two independent runs on the same medium agree within the stated tolerance', 'The test is simple and the handling is not; reproducibility is what makes it a measurement.'],
        ['Geometry sensitivity', 'The double-height cylinder gives a measurably different air-filled porosity for the same material', 'The result the project exists for. If it does not appear, the test was run wrongly.']
      ],
      safety: [
        'The drying oven runs at 105 °C. Burn risk at the door and a fire risk with organic media left unattended.',
        'Load cell cables are low voltage and the platform is heavy. Support the platform mechanically before removing any cell.',
        'The substrate dust from dry coir and perlite is a respiratory irritant. Handle dry media with a mask and dampen before mixing.',
        'The 24 V supply is extra-low voltage and its mains side is a licensed electrician\'s work, designed nowhere here.'
      ],
      hazard: [
        ['Burn or fire from the drying oven', 'Never leave organic media drying unattended, and use the lowest temperature that achieves a constant mass.'],
        ['Crush injury when removing a load cell', 'Support the platform on blocks before releasing any cell.'],
        ['Respiratory irritation from dry media dust', 'Dampen before handling, mix outdoors or with extraction, and wear a particulate mask.'],
        ['Slip from spilled water during the saturation test', 'Run the test over a tray on a bench with a drain, not on the floor.']
      ],
      calc: ['gha-porosity', 'gha-substrate-water', 'gha-media-volume', 'gha-tank-heat', 'gha-run-time'],
      ref: ['wallach2008', 'raviv2008', 'sonneveld2009', 'incrocci2020'],
      lessons: ['GHA-C06-01', 'GHA-C06-02', 'GHA-C05-04', 'GHA-C07-03']
    });

  /* ------------------------------------------------------------------ P6 */
  P('GHA-P6', 'crop-vision-post', 'Crop and Disease Monitoring Post', 'bi-camera', 'Looks, and says what it cannot tell', 'Observation',
    'Advanced', '4 weeks',
    'A fixed camera post with controlled illumination, a scale reference and a disciplined refusal to claim more than it can support. It photographs the same plants from the same positions on a schedule, records the conditions of every frame, and — where a classifier is used — reports a confusion matrix measured on images from this installation rather than a published accuracy from a curated dataset. The engineering content is mostly in the metadata and the evaluation: a camera is easy and a defensible claim about what it saw is not.',
    {
      geom: [
        ['Camera positions', 'Four fixed positions per zone, each on a post at 1.6 m, aimed at a marked 600 × 400 mm target area', 'Fixed positions make images comparable between days. A hand-held camera produces a gallery rather than a series.'],
        ['Camera to subject', '900 mm, giving about 0.25 mm per pixel on a 1920-pixel sensor across 480 mm', 'Resolution at the leaf decides which symptoms are visible at all, and it follows from the distance and the sensor.'],
        ['Illumination', 'Two diffused white LED panels at 45° either side, with a measured colour temperature and a logged drive current', 'Uncontrolled illumination is the single largest source of variation between frames, and it is entirely avoidable.'],
        ['Colour and scale reference', 'A grey card and a 50 mm scale bar in every frame, at the subject plane', 'Without a reference in the frame, colour and size cannot be compared between days or between posts.'],
        ['Ambient exclusion', 'A matt black shroud reducing direct sun on the target area, or imaging only within a fixed night window', 'Daylight changes in spectrum and intensity through the day, and the shroud or the window is what removes it.'],
        ['Enclosure', 'IP65, 200 × 150 × 100 mm per post, glands downward, with a wiped window for the lens', 'A lens behind a dirty window is a classifier input nobody checks.'],
        ['Mounting rigidity', 'Post braced so that the frame-to-frame registration shift is under two pixels', 'A post that moves in the wind makes every difference image a motion image.']
      ],
      mats: [
        ['Imaging controller', 'Single-board computer with a camera interface and local storage', '1 per post', 'Image capture, metadata and local buffering; the classifier may run here or centrally.'],
        ['Camera module', 'Fixed-focus colour camera module with a known lens and a manual exposure mode', '1 per post', 'Automatic exposure defeats comparability. Manual exposure with the settings logged is the requirement.'],
        ['Illumination panels', 'Diffused white LED panels with a constant-current driver and a current monitor', '2 per post', 'Constant current and a logged value, because LED output falls with temperature and with age.'],
        ['Grey card and scale bar', 'Calibrated grey card and an engraved 50 mm scale bar, weatherproof', '1 per post', 'Cheap, and the difference between an image and a measurement.'],
        ['Shroud', 'Matt black fabric or sheet, demountable', '1 per post', 'Removable so the post can also image under ambient light when that is what is being studied.'],
        ['Environmental sensor', 'SHT35 at the post', '1 per post', 'Every frame carries the temperature and humidity it was taken in, because symptom appearance depends on both.'],
        ['Real-time clock', 'DS3231 with a backup cell', '1 per post', 'A frame with an unreliable timestamp cannot be placed in the series it belongs to.'],
        ['Local storage', 'Industrial microSD or an eMMC module sized for a week of frames', '1 per post', 'Images are large and the network is unreliable. A week of local buffer is the design minimum.'],
        ['Lens cleaning provision', 'A wiper or a documented cleaning interval with a log', '1 per post', 'Dirt accumulates in weeks and degrades every frame after it without any error being raised.'],
        ['Power', '24 V supply with a local regulator per post, fused per post', '1 set', 'The mains side of that supply is a licensed electrician\'s work and is not designed here.']
      ],
      ch: [
        ['img', 'Frame', 'A full-resolution image with its exposure, gain, white balance, illumination current and lens cleaning date'],
        ['tmp', 'Post temperature', 'Recorded per frame; symptom appearance and sensor noise both depend on it'],
        ['rh', 'Post humidity', 'Recorded per frame; leaf wetness context for any disease claim'],
        ['an:led', 'Illumination current', 'Proves the panels were driven as expected; falling output is otherwise invisible in the image'],
        ['an:batt', 'Supply rail', 'The 24 V rail at the post'],
        ['din', 'Shroud in place', 'A contact so that every frame records whether ambient light was excluded']
      ],
      out: [
        ['dout', 'Illumination enable', 'Panels on only for the exposure, so their heat and their ageing are minimised'],
        ['dout', 'Status indicator', 'Capturing, buffering, network present, or fault']
      ],
      steps: [
        'Decide the claim before the camera: which symptom, at what stage, distinguished from what. A post that photographs leaves without a stated claim produces an archive.',
        'Compute the resolution at the leaf from the sensor, the lens and the distance, and confirm that the symptom is resolvable at that scale before mounting anything.',
        'Build one post and fix the exposure, gain and white balance manually, recording every setting.',
        'Install the grey card and scale bar in the frame and verify that colour correction against the card is stable across a day.',
        'Verify registration: capture over a windy hour and measure the frame-to-frame shift, bracing until it is within two pixels.',
        'Write the metadata record: every frame carries time, position, exposure, gain, white balance, illumination current, shroud state, temperature, humidity and the lens cleaning date.',
        'Collect a labelled set from this installation, with a written labelling protocol and agreement measured between at least two labellers.',
        'Split by acquisition session rather than at random, train or adapt a classifier, and report the full confusion matrix with precision, recall and the precision-recall curve.',
        'Evaluate on sessions the model never saw and report those numbers beside the first set, however much worse they are.',
        'Set the operating threshold from the relative cost of a missed infection against a false alarm, stated by a grower rather than chosen by the modeller, and record who stated it.'
      ],
      tests: [
        ['Resolution at the subject plane', 'A resolution target at the subject plane resolves the feature size the claim requires', 'If the symptom is below the resolution, no amount of modelling recovers it.'],
        ['Exposure stability', 'Repeated frames of a static scene over a day vary within a stated tolerance after grey-card correction', 'Comparability between days is the entire value of a fixed post.'],
        ['Registration under wind', 'Frame-to-frame shift under two pixels through a windy hour', 'An unregistered series makes every difference image a motion image.'],
        ['Illumination constancy', 'Measured illumination current and a photographed grey card both stable across a week', 'LED output falls with temperature and age, and the grey card is what reveals it.'],
        ['Metadata completeness', 'Every frame in a week carries all eleven metadata fields, verified by a query that counts nulls', 'A frame without its conditions cannot support any claim, and the gap is invisible until the analysis.'],
        ['Labelling agreement', 'Agreement between two independent labellers measured and reported', 'A model cannot be more consistent than its labels, and the agreement figure bounds the achievable performance.'],
        ['Session-wise split', 'No image from a training session appears in the evaluation set, verified programmatically', 'A random split leaks, and the leaked score is the number that gets quoted.'],
        ['Confusion matrix on held-out sessions', 'Full matrix with precision, recall and F1 per class, reported whatever it says', 'Accuracy on an imbalanced set is the standard way to publish a model that detects nothing.'],
        ['Field degradation check', 'Performance re-measured after a month of real conditions without retraining', 'Dirt, LED ageing and crop development all degrade it, and only a repeat measurement shows by how much.'],
        ['Lens contamination', 'A deliberately smeared lens produces a detectable change in the grey-card reading', 'The check that turns a gradual, silent degradation into an alarm.']
      ],
      safety: [
        'The illumination panels are bright. Do not look into them at the working distance, and drive them only for the exposure.',
        'Image capture in a crop row is a working-at-height and reaching hazard. Mount from the path, not by reaching across a row.',
        'Images of a workplace may record people. Decide and document what is retained, for how long and who may see it, before the first frame.',
        'The 24 V supply is extra-low voltage and its mains side is a licensed electrician\'s work, designed nowhere here.'
      ],
      hazard: [
        ['Eye discomfort or damage from the illumination panels', 'Diffused panels, enabled only for the exposure, and never viewed at the working distance.'],
        ['Fall or strain while mounting at canopy height', 'Platform access from the path, and no reaching across a crop row.'],
        ['Recording of people without their knowledge', 'A written retention and access policy agreed before the post is commissioned, and signage where people are imaged.'],
        ['Overconfident automated diagnosis acted on as fact', 'Report the confusion matrix with every claim, and require human confirmation before any treatment decision.']
      ],
      calc: ['gha-classifier-metrics', 'gha-pest-growth', 'gha-scout-interval', 'gha-vpd'],
      ref: ['mohanty2016', 'kamilaris2018', 'tian2020', 'quan2019', 'vanlenteren2000', 'pilkington2010'],
      lessons: ['GHA-C06-05', 'GHA-C09-01', 'GHA-C07-04', 'GHA-C08-09']
    });

  /* ------------------------------------------------------------------ P7 */
  P('GHA-P7', 'iims-server', 'Greenhouse IIMS Server and Gateway', 'bi-hdd-network', 'Holds the record on site', 'Software',
    'Expert', '6 weeks',
    'The server the specification is named after, deployed on site because the control function has to survive the loss of the connection. A local database with the schema the eighth course designs, a service with role enforcement proved by a generated negative-test matrix, a gateway that speaks Modbus to the field and publish-subscribe to the nodes, idempotent ingestion that survives a replayed buffer, and a dashboard whose charts aggregate per bucket so the excursions are not thrown away. It commands nothing that matters: every interlock stays on the nodes.',
    {
      geom: [
        ['Server placement', 'In the plant room on a DIN rail or a shelf, not in the office, with the network equipment beside it', 'The control network and its server stay on site. A remote host makes a fibre cut a crop event.'],
        ['Network segmentation', 'Control network separate from the office network, with a documented list of every port open between them', 'A controller with actuators reachable from the office network is reachable from everywhere the office is.'],
        ['Addressing', 'Static or reserved addresses for every device, recorded in the device registry', 'A node whose address changes is a node nobody can find when it stops reporting.'],
        ['Fieldbus', 'One linear RS-485 bus from the gateway, terminated at both ends, biased, with power and signal separated in the tray', 'The bus topology is a specification, not a convenience. A star works in the workshop.'],
        ['Storage', 'Solid-state primary storage with a separate writable partition, and the root filesystem read-only', 'Abrupt power loss corrupts a writable root, which is how a greenhouse loses its interface on a Monday morning.'],
        ['Power', 'Uninterruptible supply sized for an orderly shutdown plus the alarm path', 'The server does not need to ride out the outage; it needs to shut down cleanly and tell somebody.'],
        ['Enclosure', 'Ventilated cabinet in the plant room, filtered, with the temperature logged', 'A plant room is warm and damp. A server in an unventilated sealed box is a server with a short life.']
      ],
      mats: [
        ['Server', 'Single-board computer or small industrial computer with at least two network interfaces', '1', 'Two interfaces is what makes the control network separate rather than nominally separate.'],
        ['Primary storage', 'Industrial solid-state storage with power-loss protection', '1', 'Consumer storage without power-loss protection is the usual cause of a corrupted database after an outage.'],
        ['Uninterruptible supply', 'Sized for an orderly shutdown plus fifteen minutes of the alarm path', '1', 'The requirement is a clean shutdown and a message out, not continued operation.'],
        ['RS-485 gateway interface', 'Isolated USB or GPIO RS-485 interface with biasing and termination provision', '1', 'Isolated, because the fieldbus runs through a building full of motors.'],
        ['Network switch', 'Managed switch with VLAN capability for the control and office segments', '1', 'Managed, so the segmentation is configured and auditable rather than assumed.'],
        ['Cabinet', 'Ventilated and filtered cabinet with a temperature sensor', '1', 'The filter is a maintenance item and the temperature sensor is how you know it needs changing.'],
        ['Backup target', 'A second storage device on site plus an off-site destination', '1 set', 'On site for speed of restore, off site because a fire takes both the server and anything beside it.'],
        ['Database', 'Server-class relational database centrally, with SQLite at the edge nodes', '—', 'The same schema and portable SQL run on both tiers, which is what makes the edge store a buffer rather than a second system.'],
        ['Service runtime', 'Server-side JavaScript runtime with the service framework the specification names', '—', 'Named by the specification. This edition of the site documents it and cannot run it; the honest statement is in the build record.'],
        ['Broker', 'Publish-subscribe broker on the control network with per-device credentials', '1', 'Per device, because a shared secret across the fleet cannot be rotated.']
      ],
      ch: [
        ['mqtt', 'Node telemetry', 'Readings from P2, P3, P4, P5 and P6, each carrying identity, timestamp, unit, value and quality'],
        ['modbus', 'Fieldbus registers', 'Drives, meters and third-party controllers polled through the gateway with a documented register map'],
        ['tmp', 'Cabinet temperature', 'The plant room is warm and the filter clogs; this is how that becomes visible before it is a failure'],
        ['din', 'Uninterruptible supply status', 'On battery, low battery and fault, so the shutdown is orderly rather than abrupt'],
        ['an:batt', 'Supply rail', 'The cabinet supply rail']
      ],
      out: [
        ['dout', 'Cabinet fan', 'Thermostatically controlled from the cabinet temperature'],
        ['dout', 'Status indicator', 'Database writable, broker reachable, all nodes reporting, or fault']
      ],
      steps: [
        'Write the degradation statement before any code: what the installation still does when the server, the broker, the network and the internet are each absent. Every later decision is checked against it.',
        'Design the schema from the entity-relationship diagram: devices, zones, readings, setpoints with history, crops, tasks, people, with every foreign key present from the first create statement.',
        'Load a season of synthetic readings and measure the actual storage against the estimate, then index for the three query shapes and measure read and write cost for each index set.',
        'Write the permission table as data, enforce from it in one place, and generate the full role-by-endpoint negative-test matrix from the same table.',
        'Implement idempotent ingestion keyed on device and sequence, then test it by replaying a batch and by interrupting an upload halfway.',
        'Implement the gateway: Modbus polling with a documented register map and a measured worst-case poll time with a slave unplugged, and publish-subscribe ingestion with per-device credentials and last-will alerting.',
        'Implement bucket aggregation in the query layer with the bucket width derived from range and chart width, and verify that a known excursion survives the aggregation.',
        'Move every operation longer than a few hundred milliseconds off the request path into a job with a status and an idempotent retry, then load-test and find the knee.',
        'Configure the segmentation, enumerate every open port with its justification, and verify from the office segment that the control segment is not reachable.',
        'Back up, then restore to a clean machine and record the time; rehearse the full recovery and record that time too. Until then the backup is a hypothesis.',
        'Commission: every node reporting, every register read and compared against the device display, every alarm path provoked with a recipient confirming receipt, and the control-path and interface-path availabilities computed and published separately.'
      ],
      tests: [
        ['Degradation with the server stopped', 'Every node continues its full control sequence and buffers locally; nothing in the house stops', 'The architectural claim of the whole project, tested rather than asserted.'],
        ['Idempotent ingestion on replay', 'Replaying an identical batch produces no duplicate rows', 'At-least-once delivery is the realistic guarantee, so the ingestion has to absorb it.'],
        ['Interrupted upload', 'An upload cut halfway and retried produces no duplicates and no gaps', 'This is the test that fails, and it is the one that occurs in service.'],
        ['Role-by-endpoint negative matrix', 'Every forbidden role-endpoint pair is refused, with the count of pairs reported', 'A hidden button is not an access control, and only the generated matrix proves the enforcement.'],
        ['Query plan and timing per index set', 'Point lookup, range scan and aggregation measured with and without each index, with the plan recorded', 'Indexing is the largest performance lever in this workload and it is decided by measurement.'],
        ['Insert rate per index set', 'Write throughput measured for each index set', 'Every index is a continuous tax on a table receiving a row every few seconds.'],
        ['Bucket aggregation fidelity', 'A known one-hour excursion in a ninety-day range survives the aggregation and is visible on the chart', 'The test that distinguishes min-max aggregation from decimation.'],
        ['Modbus worst-case poll time', 'Measured with every slave present and with one unplugged, both reported', 'The worst case, not the typical case, is when the system fails.'],
        ['Last-will alerting', 'Removing a node produces an alert within the stated interval', 'Silence is the hard part of monitoring an unattended fleet, and the will turns it into an event.'],
        ['Segmentation', 'The control segment is unreachable from the office segment except on the enumerated ports', 'Verified from the office side, because the configuration and the behaviour can differ.'],
        ['Restore to a clean machine', 'A full restore performed and timed, with the time recorded', 'Only a restored backup exists. The time is the number an incident needs.'],
        ['Disaster recovery rehearsal', 'The full plan executed end to end with the actual recovery time recorded', 'An unrehearsed plan is a document, and the dependencies are discovered during the first real attempt.'],
        ['Availability computed separately', 'Control-path and interface-path availability computed from the component figures and published as two numbers', 'Four components at 99.9 per cent give 99.6 per cent, and the point is that the control path has fewer of them.']
      ],
      safety: [
        'This server commands nothing that matters. Every interlock stays on the nodes, and a setpoint written here is a request that a node may refuse.',
        'The system has actuators, so a compromise is a physical risk rather than only a data one. No controller is exposed to the internet, and remote access is through a tunnel.',
        'Per-device credentials with a documented, tested rotation. A shared secret across the fleet cannot be rotated when it has to be.',
        'The uninterruptible supply contains a battery that will deliver very high current into a short. Fuse at the battery and keep the terminal covers on.',
        'The cabinet supply and everything upstream of it are a licensed electrician\'s work and are designed nowhere here.'
      ],
      hazard: [
        ['Crop loss from a compromised controller', 'Segmented control network, no internet-reachable controller, per-device credentials, and interlocks that the server cannot reach.'],
        ['Data loss from storage corruption after a power cut', 'Read-only root, separate writable partition, power-loss-protected storage, and a restore that has been performed and timed.'],
        ['Undetected node failure', 'Last-will alerting, heartbeats, and an explicit definition of what counts as dead.'],
        ['Battery short circuit in the uninterruptible supply', 'Fuse at the battery terminal, insulated tools, and terminal covers refitted.'],
        ['Silent authorisation gap', 'A declarative permission table with a generated negative-test matrix run on every change.']
      ],
      calc: ['gha-log-volume', 'gha-complexity', 'gha-btree-depth', 'gha-concurrency', 'gha-mqtt-bandwidth', 'gha-buffer-size', 'gha-downsample', 'gha-availability', 'gha-mtbf', 'gha-modbus-timing', 'gha-scan-time', 'gha-bus-budget', 'gha-password-entropy', 'gha-oee'],
      ref: ['kamilaris2018', 'hemming2019', 'hemming2020', 'vanhenten_diss', 'bot2001'],
      lessons: ['GHA-C08-05', 'GHA-C08-06', 'GHA-C08-07', 'GHA-C08-08', 'GHA-C08-09', 'GHA-C08-10', 'GHA-C09-03', 'GHA-C09-04', 'GHA-C09-05']
    });

  /* ---------------------------------------------------------------- accessors */
  G.projects = PROJECTS;
  G.project = function (key) {
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].id === key || PROJECTS[i].slug === key) return PROJECTS[i];
    }
    return null;
  };
  G.projectCount = function () { return PROJECTS.length; };
  G.projectsForLesson = function (id) {
    return PROJECTS.filter(function (p) { return (p.lessons || []).indexOf(id) >= 0; });
  };
}());
