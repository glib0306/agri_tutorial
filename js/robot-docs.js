/* AgroRobot Academy — generated tutorial sections 01–05, 08, 16, 17, 21 and 22 for every robot with a design spec.
   Everything here is derived from the catalogue entry (js/data-robots.js), the design inputs (js/data-designs.js)
   and the generator context (AR.gen.build). It adds no measured results: nothing has been built.
   Exposes AR.genDocs = { sections: { '01': fn(c) … }, status: fn(c, key), files: fn(c), sha256: fn(str) };
   js/robot-sections.js registers them. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  if (!AR.gen || !AR.designs) return;
  var G = AR.gen, esc = G.esc, code = G.code, table = G.table, sig = G.sig, flat = G.flat;
  var DATE = AR.PRICE_DATE;

  /* ---------------------------------------------------------------- helpers */
  function mods(c, k) { return flat(c.mods.map(function (m) { return m[k] || []; })); }
  function types(c) { return c.mods.map(function (m) { return m.type; }); }
  function hasT(c, t) { return types(c).indexOf(t) !== -1; }
  function hz(c, h) { return c.robot.hazards.indexOf(h) !== -1; }
  function pi(c, k) { return (c.spec.pi || []).indexOf(k) !== -1; }
  function ros(c) { return c.robot.controllers.indexOf('ROS 2') !== -1; }
  function ul(a) { return '<ul class="tight">' + a.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>'; }
  function wiki(page, label) { return '<a href="https://en.wikipedia.org/wiki/' + page + '" target="_blank" rel="noopener">[Wikipedia: ' + esc(label || page.replace(/_/g, ' ')) + ']</a>'; }
  function dept(c) { var d = (AR.departments || []).filter(function (x) { return x.key === c.robot.dept; })[0]; return d ? d.title : c.robot.dept; }
  function prefix(c) { return c.robot.slug.split('-').map(function (w) { return w.charAt(0).toUpperCase(); }).join('').slice(0, 5); }
  function pyName(c) { return c.robot.slug.replace(/-/g, '_'); }
  function mm(m) { return Math.round(m * 1000); }
  function draftNote(c, what) {
    return '<div class="info"><p class="mb-0"><strong>Generated draft, revision ' + G.fwRev + '.</strong> ' + what + ' Produced by the AgroRobot robot generator ' + G.version +
      ' from this robot’s catalogue entry and design inputs. Not built, measured or reviewed.</p></div>';
  }
  function wheelW(c) { return c.spec.drive && c.spec.drive.wheel === 'wheel84' ? 0.024 : 0.05; }
  function analogKinds(c) { return c.mods.filter(function (m) { return m.type === 'analog'; }).map(function (m) { return m.opts.kind; }); }

  /* Vision modes: which baseline the generated vision.py runs (section 16). */
  var VISION = {
    veg: ['ai-weed-detection-robot', 'mechanical-weeding-robot', 'inter-row-cultivation-robot', 'vegetable-thinning-robot', 'precision-row-planting-robot',
      'vegetable-transplanting-robot', 'spot-spraying-robot', 'crop-inspection-rover', 'plant-growth-measurement-robot', 'greenhouse-inspection-robot', 'greenhouse-watering-robot'],
    red: ['tomato-harvesting-robot', 'strawberry-harvesting-robot', 'fruit-counting-robot', 'fruit-sorting-grading-robot']
  };
  var ROW_MODE = ['ai-weed-detection-robot', 'mechanical-weeding-robot', 'inter-row-cultivation-robot', 'vegetable-thinning-robot', 'spot-spraying-robot', 'precision-row-planting-robot'];
  function visionMode(c) {
    if (!pi(c, 'cam') && !pi(c, 'thermal')) return null;
    if (VISION.veg.indexOf(c.robot.slug) !== -1) return 'veg';
    if (VISION.red.indexOf(c.robot.slug) !== -1) return 'red';
    return pi(c, 'cam') ? 'index' : 'thermal';
  }

  /* ---------------------------------------------------------------- SHA-256 (FIPS 180-4), for the release manifest */
  var K256 = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function sha256(str) {
    var s = unescape(encodeURIComponent(str)), n = s.length, i, j;
    var words = [], bitLen = n * 8;
    for (i = 0; i < n; i++) words[i >> 2] |= (s.charCodeAt(i) & 0xff) << (24 - (i % 4) * 8);
    words[n >> 2] |= 0x80 << (24 - (n % 4) * 8);
    var total = (((n + 8) >> 6) + 1) * 16;
    for (i = 0; i < total; i++) words[i] = words[i] | 0;
    words[total - 1] = bitLen >>> 0; words[total - 2] = Math.floor(bitLen / 0x100000000);
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], W = new Array(64);
    function rotr(x, k) { return (x >>> k) | (x << (32 - k)); }
    for (i = 0; i < total; i += 16) {
      for (j = 0; j < 16; j++) W[j] = words[i + j];
      for (j = 16; j < 64; j++) {
        var s0 = rotr(W[j - 15], 7) ^ rotr(W[j - 15], 18) ^ (W[j - 15] >>> 3), s1 = rotr(W[j - 2], 17) ^ rotr(W[j - 2], 19) ^ (W[j - 2] >>> 10);
        W[j] = (W[j - 16] + s0 + W[j - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (j = 0; j < 64; j++) {
        var t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K256[j] + W[j]) | 0;
        var t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (x) { return ('0000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }

  /* ================================================================ 01 Project overview */
  var USERS = {
    beginner: 'Students and makers who can solder, use a multimeter and upload an Arduino sketch. No prior robotics experience is assumed.',
    intermediate: 'College or university students (or experienced makers) comfortable with Arduino C++, basic Python on a Raspberry Pi and reading datasheets.',
    advanced: 'Final-year or graduate teams with embedded C++, Python and Linux experience, who can plan field tests and keep engineering records.'
  };
  function s01(c) {
    var r = c.robot, s = c.spec, d = s.drive, lim = [];
    if (s.base === 'rover') {
      lim.push('Design speed ' + d.speed + ' m/s on slopes up to ' + d.slope + '°, design mass ' + d.mass + ' kg' + (d.payload ? ' plus ' + d.payload + ' kg payload' : '') + '. Outside these the drive check in section 07 no longer holds.');
      lim.push('Estimated runtime ' + sig(c.runtimeH, 2) + ' h per charge (target ' + c.runTarget + ' h): an estimate from the load budget, not a measurement.');
    } else if (s.base === 'rail') lim.push('Works only along its ' + (s.rail.lenMm / 1000) + ' m rail; it cannot leave the bench or bay it is installed on.');
    else lim.push('Stationary: it monitors or acts at one place and has to be moved by hand.');
    lim.push(s.power === 'psu' ? 'Mains-powered through a 12 V supply: the supply and its socket must stay dry and on an RCD/GFCI-protected circuit.' : '12 V LiFePO4 battery: charge it off the robot, with the listed charger, under supervision.');
    lim.push('Electronics in an IP65 box. Motors, sensors and connectors outside the box are not rated for rain or wash-down.');
    if (hasT(c, 'sonar')) lim.push('The ultrasonic sensor stops for solid obstacles ahead only. It can miss soft, thin or angled objects and is not a person detector.');
    if (s.base === 'rover') lim.push(c.piOnly ? 'Motion comes from the Pi software (SafeDrive, section 15) under an operator’s supervision.' : 'Motion is commanded over the serial link (section 14) by an operator-supervised tool' + (hasT(c, 'line') ? ' or by the floor-line follower' : '') + (s.standalone ? ' or by the local start sequence' : '') + '. It has no autonomous navigation in this revision.');
    if (visionMode(c)) lim.push('Image results (section 16) are logged for a person to review. They never drive actuators or safety functions.');
    if (hz(c, 'chemical')) lim.push('Bench and field testing with water only until calibration (section 19) passes. Product labels and local law decide whether any agrochemical may be used.');
    if (hz(c, 'animal')) lim.push('Use around animals only with a stockperson present, at walking pace or less, after animals have seen the stopped robot.');
    lim.push('Not for public roads, unsupervised operation or commercial use without a full risk assessment and the approvals your country requires.');
    var cyc = (s.cycle || []).map(esc);
    return draftNote(c, 'Written from the catalogue entry and design inputs.') +
      '<h3>What it does</h3><p>' + esc(r.summary) + '</p>' +
      '<p>Department: ' + esc(dept(c)) + '. Platform: ' + (s.base === 'rover' ? 'four-wheel skid-steer rover' : s.base === 'rail' ? 'belt-driven carriage on a fixed rail' : 'stationary unit') +
      ' with ' + (c.ctrl ? AR.parts[c.ctrl].name : 'no microcontroller') + (s.sbc ? ' and a ' + AR.parts[s.sbc].name.split(',')[0] : '') + '. Target cost about USD ' + r.targetCost + ' (cost band ' + r.band + ').</p>' +
      '<h3>The problem</h3><p>' + esc(problem(c)) + '</p>' +
      '<h3>Intended user</h3><p>' + esc(USERS[r.difficulty] || USERS.intermediate) + ' Level: ' + esc(r.difficulty) + '.</p>' +
      '<h3>Use case and environment</h3>' + table(['Item', 'This robot'], [
        ['Environment', esc(r.environment.join(', '))], ['Crops / animals', esc((r.crops || []).join(', ') || '—')],
        ['Controllers', esc(r.controllers.join(', '))], ['Hazards (section 21)', esc(r.hazards.join(', '))]]) +
      (cyc.length ? '<h3>Operating cycle</h3><ol class="steps">' + cyc.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' : '') +
      '<h3>Limitations</h3>' + ul(lim.map(esc)) +
      '<div class="warning"><p class="mb-0"><strong>Concept status.</strong> This is a teaching design. It has not been built or tested; every number is a design value or an estimate until section 19 records a measurement.</p></div>';
  }
  var PROBLEMS = {
    A: 'Soil properties vary across a field over short distances. Manual sampling is slow, so few points are taken and maps are coarse. A small robot can repeat the same measurement at many positions, logged with location, so the variation becomes visible.',
    B: 'Seeding and planting need even spacing and depth. Hand work is slow and inconsistent; full-size machines are too large for plots, beds and teaching gardens.',
    C: 'Water is often applied by time rather than by need, which wastes water and can harm crops. Measuring flow and soil moisture lets water go where and when it is needed, and reveals leaks.',
    D: 'Weeds compete with the crop for light, water and nutrients. Hand weeding is labour-intensive; broad herbicide use has costs and limits. Small machines can work close to the crop row.',
    E: 'Crops need regular inspection for growth, stress, pests and disease. People cannot photograph every plant every day; a robot can, giving consistent images for later review.',
    F: 'Fertiliser and spray are often applied uniformly although the need varies. Metering by distance and only where needed reduces waste and drift, provided rates are calibrated.',
    G: 'Harvest and grading are repetitive and time-critical. Machines can help count, locate, pick or sort produce, but must handle it gently and consistently.',
    H: 'Moving crates, trays and tools across farms and greenhouses takes much of the working day. A carrier robot can take the walking and lifting out of the job.',
    I: 'Animals need frequent checks, feeding and clean housing. Repetitive rounds can be automated, but only in ways that keep animals calm and safe.',
    J: 'Advanced farm robots combine navigation, sensing, energy and coordination. This platform is a test bed for those skills on a small, safe scale.'
  };
  function problem(c) { return PROBLEMS[c.robot.dept] || c.robot.summary; }

  /* ================================================================ 02 Real-world references */
  var REFS = {
    A: { concepts: [['Soil_test', 'Soil test'], ['Precision_agriculture', 'Precision agriculture']],
      machines: [['Rogo SmartCore', 'Autonomous soil-sampling vehicle (USA).'], ['BoniRob (Bosch Deepfield Robotics and partners)', 'Multi-purpose research field robot platform with exchangeable modules, including soil measurement.'], ['FarmBot', 'Open-source gantry robot with a soil-sensor tool; Raspberry Pi + Arduino Mega electronics.']] },
    B: { concepts: [['Seed_drill', 'Seed drill'], ['Precision_agriculture', 'Precision agriculture']],
      machines: [['FarmDroid FD20', 'Solar-powered field robot that sows and weeds, recording seed positions with RTK GNSS (Denmark).'], ['Fendt Xaver', 'Research project with a swarm of small electric seeding robots (AGCO/Fendt).'], ['FarmBot', 'Open-source gantry robot that plants seeds at programmed positions.']] },
    C: { concepts: [['Drip_irrigation', 'Drip irrigation'], ['Irrigation', 'Irrigation'], ['Center_pivot_irrigation', 'Center pivot irrigation']],
      machines: [['Centre-pivot and linear-move irrigators', 'Large self-moving irrigation machines; the commercial reference point for moving water application.'], ['FarmBot', 'Open-source gantry robot with a watering nozzle tool and soil-moisture sensing.']] },
    D: { concepts: [['Weed_control', 'Weed control'], ['Cultivator', 'Cultivator']],
      machines: [['Naïo Technologies Oz', 'Small electric robot for mechanical weeding in vegetables (France).'], ['Carbon Robotics LaserWeeder', 'Implement that finds weeds with cameras and kills them with lasers (USA).'], ['FarmDroid FD20', 'Weeds mechanically around seed positions it recorded at sowing.']] },
    E: { concepts: [['Computer_vision', 'Computer vision'], ['Normalized_difference_vegetation_index', 'NDVI']],
      machines: [['Saga Robotics Thorvald', 'Modular field robot platform used for crop treatment and data collection (Norway).'], ['Solinftec Solix', 'Robotic platform for field crop scouting (see the photo above, where used).'], ['BoniRob', 'Research platform used for crop phenotyping with cameras.']] },
    F: { concepts: [['Fertilizer', 'Fertilizer'], ['Pesticide_application', 'Pesticide application']],
      machines: [['Ecorobotix ARA', 'Camera-guided precision sprayer that targets individual plants (Switzerland).'], ['John Deere See & Spray', 'Camera-based targeted spraying on a sprayer boom.'], ['Spray drones (e.g. DJI Agras series)', 'Aerial application; strictly regulated in most countries.']] },
    G: { concepts: [['Harvest', 'Harvest'], ['Optical_sorting', 'Optical sorting']],
      machines: [['Tevel', 'Tethered flying robots for fruit picking (Israel).'], ['Agrobot', 'Strawberry harvesting machine with many robotic pickers (Spain/USA).'], ['TOMRA sorting machines', 'Camera- and sensor-based optical sorters for fresh produce.']] },
    H: { concepts: [['Automated_guided_vehicle', 'Automated guided vehicle']],
      machines: [['Burro', 'Collaborative carrier robot that follows or repeats routes for farm workers (USA).'], ['Harvest Automation HV-100', 'Small robot that moves potted plants in nurseries.'], ['Clearpath Husky', 'Research ground-vehicle platform widely used with ROS.']] },
    I: { concepts: [['Automatic_milking', 'Automatic milking']],
      machines: [['Lely Juno', 'Barn robot that pushes feed back to the feed fence.'], ['Lely Discovery', 'Barn robot that collects manure from slatted floors.'], ['Octopus Robots', 'Autonomous robot for poultry houses (France).'], ['Faromatics ChickenBoy', 'Ceiling-rail monitoring robot for broiler houses.']] },
    J: { concepts: [['Real-time_kinematic_positioning', 'RTK positioning'], ['Unmanned_aerial_vehicle', 'Unmanned aerial vehicle']],
      machines: [['Monarch Tractor', 'Electric, driver-optional tractor (USA).'], ['Saga Robotics Thorvald', 'Modular research and commercial field robot platform.'], ['Clearpath Husky / Warthog', 'Research ground vehicles used with ROS.']] }
  };
  function s02(c) {
    var r = c.robot, ref = REFS[r.dept] || REFS.J, img = AR.imageFor ? AR.imageFor('robot:' + r.slug) : null, s = c.spec;
    var fig = img && AR.figureHtml ? AR.figureHtml(img, 'figure-tutorial') : '';
    var guide = s.base === 'rover' ? (c.piOnly ? 'Operator-supervised Pi software (SafeDrive)' : 'Operator commands over serial' + (hasT(c, 'line') ? '; floor-line following' : '') + (hasT(c, 'encoders') ? '; encoder odometry' : '') + (pi(c, 'gps') ? '; GNSS logging' : pi(c, 'rtk') ? '; RTK GNSS logging' : '')) : s.base === 'rail' ? 'Rail position (homing switch + stepper steps)' : 'Fixed position';
    return draftNote(c, 'References are given for orientation only.') +
      (fig ? '<h3>Photograph</h3>' + fig : '<div class="warning"><p>No licensed photograph is available for this robot yet.</p></div>') +
      '<h3>Background reading</h3>' + ul([wiki('Agricultural_robot', 'Agricultural robot')].concat(ref.concepts.map(function (k) { return wiki(k[0], k[1]); }))) +
      '<h3>Existing machines to study</h3>' +
      table(['Machine', 'What it is'], ref.machines.map(function (m) { return ['<strong>' + esc(m[0]) + '</strong>', esc(m[1])]; })) +
      '<p class="small text-secondary">One-line summaries only, for orientation. Products change, and some are discontinued. Check the maker’s current documentation before quoting any specification, and cite what you use.</p>' +
      '<h3>How this design compares</h3>' + table(['Aspect', 'This design', 'Commercial machines (general)'], [
        ['Purpose', 'Teaching and experiment', 'Production work with service and support'],
        ['Power', c.supply === 'psu12' ? '12 V mains supply' : '12 V LiFePO4, ' + AR.parts[c.supply].ah + ' Ah', 'Usually higher voltage, larger batteries or engines'],
        ['Guidance', esc(guide), 'Commonly RTK GNSS and/or cameras, often autonomous'],
        ['Safety', (c.hasEstop ? 'Physical e-stop cutting the motor bus, ' : '') + '0.5 s link-loss stop, operator supervision', 'Engineered safety systems; for highly automated field machines see ISO 18497'],
        ['Cost', 'Target about USD ' + r.targetCost + ' in parts (section 10)', 'Typically quoted; many times higher'],
        ['Openness', 'Every file in this tutorial', 'Mostly proprietary']]);
  }

  /* ================================================================ 03 Learning objectives */
  var SKILL = {
    drive: 'Size a skid-steer drive: rolling, slope and turning loads, motor torque and current.',
    encoders: 'Read quadrature encoders with interrupts and turn counts into distance.',
    actuator: 'Drive a linear actuator with timeouts and limit logic.',
    tool: 'Run a powered tool safely: guard interlocks, speed limits and stop conditions.',
    servo: 'Control hobby servos from a separate 5 V supply.',
    stepper: 'Drive a stepper motor with an A4988 driver and set its current limit.',
    rail: 'Home and position a belt-driven carriage with a limit switch.',
    pump: 'Control a pump with interlocks and maximum run times.',
    flow: 'Measure flow and volume from a pulse-output flow meter.',
    pressure: 'Read an analogue pressure transducer and set alarm limits.',
    outputs: 'Switch 12 V loads with logic-level MOSFETs and flyback protection.',
    analog: 'Calibrate analogue sensors and keep calibration records.',
    ds18b20: 'Read a 1-Wire temperature sensor and use it for compensation.',
    hx711: 'Calibrate a load cell with an HX711 amplifier.',
    line: 'Tune a proportional line follower.',
    sonar: 'Use an ultrasonic sensor for a stop function and understand its limits.',
    bump: 'Wire fail-safe (normally closed) bumper switches.',
    beam: 'Detect objects with a break-beam sensor.',
    start: 'Write a button-started local sequence with a safe end state.',
    estop: 'Wire an emergency stop that removes motor power through a relay.',
    vbat: 'Monitor battery or supply voltage and act on low voltage.'
  };
  var PI_SKILL = { gps: 'Log GNSS position (NMEA) with every reading.', rtk: 'Configure an RTK GNSS receiver and judge fix quality.', cam: 'Capture and file images with Picamera2.',
    thermal: 'Read a 32 × 24 thermal array over I²C.', tof: 'Measure distance with a time-of-flight sensor.', sht31: 'Log air temperature and humidity.', bme280: 'Log temperature, humidity and pressure.',
    scd41: 'Log CO₂ concentration.', ina260: 'Measure bus voltage, current and power.', npk: 'Read an RS-485 Modbus soil probe.' };
  var COURSES = [['crs-electricity', 'Electricity Foundations for Robot Builders'], ['crs-arduino', 'Arduino Programming'], ['crs-mechanical-basics', 'Mechanical Basics for Field Robots'],
    ['crs-communication-protocols', 'Communication protocols for sensor nodes'], ['crs-engineering-maths', 'Engineering Maths Essentials'], ['crs-agri-water-soil', 'Soil Water and Irrigation Basics']];
  function s03(c) {
    var r = c.robot, s = c.spec, sk = [], seen = {};
    c.mods.forEach(function (m) { var t = m.type.indexOf('app_') === 0 ? 'start' : m.type; if (SKILL[t] && !seen[t]) { seen[t] = 1; sk.push(SKILL[t]); } });
    (s.pi || []).forEach(function (k) { if (PI_SKILL[k]) sk.push(PI_SKILL[k]); });
    if (c.ctrl) sk.push('Build, flash and test the firmware with PlatformIO, including the heartbeat watchdog.');
    if (s.sbc) sk.push('Set up a Raspberry Pi as a logger with a virtual environment and a systemd service.');
    if (visionMode(c)) sk.push('Collect, label and evaluate an image dataset; judge a vision result by its error rates.');
    if (ros(c)) sk.push('Describe the robot in URDF and bridge it to ROS 2.');
    sk.push('Plan and record calibration and acceptance tests, and keep an engineering release package.');
    var pre = ['crs-electricity', 'crs-arduino'];
    if (s.base !== 'station') pre.push('crs-mechanical-basics');
    if (s.sbc) pre.push('crs-communication-protocols');
    if (r.difficulty !== 'beginner') pre.push('crs-engineering-maths');
    if (['A', 'C'].indexOf(r.dept) !== -1) pre.push('crs-agri-water-soil');
    var b = (AR.builds || {})[r.slug], ver = [];
    if (c.ctrl) {
      ver.push(['PlatformIO Core', b && b.fw ? esc(b.fw.pio.replace('PlatformIO Core, version ', '')) : '6.1.19', 'Firmware build (section 14)']);
      ver.push(['PlatformIO platform atmelavr', '4.2.0', 'AVR toolchain for the ' + (c.ctrl === 'mega' ? 'Mega' : 'Uno')]);
      ((b && b.fw && b.fw.libs) || []).forEach(function (l) { ver.push(['Library ' + esc(l.replace(/ [\d.]+$/, '')), esc((l.match(/[\d.]+$/) || [''])[0]), 'Pinned in platformio.ini']); });
    }
    if (s.sbc) {
      ver.push(['Raspberry Pi OS (64-bit)', 'Bookworm', 'Python 3.11 is the OS default']);
      (c.piInstall.match(/"[^"]+==[^"]+"/g) || []).forEach(function (p) { var x = p.replace(/"/g, '').split('=='); ver.push([esc(x[0]), esc(x[1]), 'Pinned in the install script (section 15)']); });
      if (pi(c, 'cam')) ver.push(['python3-picamera2', 'Bookworm package', 'Camera (apt)']);
      if (visionMode(c)) ver.push(['python3-numpy, python3-pil', 'Bookworm packages', 'vision.py (section 16); record with dpkg -l']);
    }
    if (ros(c)) ver.push(['ROS 2', 'Jazzy Jalisco', 'Section 17, on Ubuntu 24.04']);
    ver.push(['FreeCAD', '1.0 or later', 'CAD (section 08)'], ['KiCad', '8 or later', 'PCB (section 12)']);
    var hrs = { beginner: 20, intermediate: 40, advanced: 70 }[r.difficulty] || 40;
    var nMods = c.mods.filter(function (m) { return ['estop', 'vbat'].indexOf(m.type) === -1; }).length;
    hrs += 4 * nMods + (s.sbc ? 6 : 0) + (visionMode(c) ? 10 : 0) + (ros(c) ? 12 : 0);
    var safety = r.hazards.map(function (h) { return '<strong>' + esc(h) + ':</strong> ' + esc((AR.hazards || {})[h] || ''); });
    return draftNote(c, 'Objectives follow from this design’s modules.') +
      '<h3>By the end you can</h3>' + ul(sk.map(esc)) +
      '<h3>Prerequisites</h3><p>Courses in this site’s Learn area:</p>' + ul(pre.map(function (id) { var k = COURSES.filter(function (x) { return x[0] === id; })[0]; return '<a href="learn.html?c=' + id + '">' + esc(k[1]) + '</a>'; })) +
      '<p>Practical skills: soldering and crimping, safe use of a bench power supply, reading datasheets' + (s.sbc ? ', basic Linux shell' : '') + '.</p>' +
      '<h3>Software and versions</h3>' + table(['Software', 'Version', 'Used for'], ver) +
      '<p class="small text-secondary">Versions are the ones the generated files were written and checked against. Newer versions may work but have not been checked.</p>' +
      '<h3>Time estimate</h3><p>About <strong>' + hrs + ' hours</strong> for a small team, from ordering parts to a completed section 19 test table. ' +
      'This is a planning estimate (level ' + esc(r.difficulty) + ', ' + nMods + ' functional modules' + (s.sbc ? ', Pi software' : '') + (visionMode(c) ? ', vision dataset' : '') + (ros(c) ? ', ROS 2' : '') + '), not a measured figure. Supplier lead times come on top.</p>' +
      '<h3>Safety knowledge required</h3>' + ul(safety) + '<p>Read section 21 before you build.</p>';
  }

  /* ================================================================ 04 Requirements and specifications */
  function s04(c) {
    var s = c.spec, d = s.drive, R = [];
    function q(name, spec, test) { R.push([name, spec, test]); }
    if (s.base === 'rover') {
      var L = mm(d.base + 2 * c.wheelR + 0.04), W = mm(d.track + wheelW(c));
      q('Footprint', 'About ' + L + ' × ' + W + ' mm (wheelbase ' + mm(d.base) + ' mm, track ' + mm(d.track) + ' mm, wheel Ø ' + mm(2 * c.wheelR) + ' mm)', 'Measure the built robot; ±5 %');
      q('Mass', '≤ ' + d.mass + ' kg ready to run' + (d.payload ? ', plus ' + d.payload + ' kg payload' : ''), 'Calibration “Mass” (section 19)');
      q('Speed', d.speed + ' m/s working speed; loaded top speed estimate ' + sig(c.drive.vMax, 2) + ' m/s', 'Time 5 m at working PWM (section 19)');
      q('Gradeability', 'Climb and turn on ' + d.slope + '° with full payload', 'Test “Slope” (section 19)');
      if (d.drawbar) q('Drawbar / tool force', d.drawbar + ' N continuous', 'Spring balance on a level surface');
      q('Runtime', '≥ ' + c.runTarget + ' h typical mission (estimate ' + sig(c.runtimeH, 2) + ' h)', 'Test “Runtime” (section 19)');
    } else if (s.base === 'rail') {
      q('Travel', (s.rail.lenMm) + ' mm rail; carriage ' + s.rail.carriageKg + ' kg', 'Home, then command full travel; measure');
      q('Position repeatability', '± 2 mm after homing', 'Return to one mark 10 times; record spread');
    } else q('Installation', 'Fixed, level, above standing water; enclosure entries facing down', 'Inspection');
    q('Supply', c.supply === 'psu12' ? '12 V, ' + c.fuseA + ' A main fuse, mains via RCD/GFCI' : '12 V LiFePO4 ' + AR.parts[c.supply].ah + ' Ah, BMS ≥ ' + c.bmsA + ' A, main fuse ' + c.fuseA + ' A', 'Section 09 budget; inspection');
    if (c.hasEstop) q('Emergency stop', 'Removes power from every actuator; restart needs a new arm command', 'Commissioning e-stop test (section 18)');
    if (c.ctrl) q('Communication loss', 'All outputs stop within 0.5 s of the last command or heartbeat', 'Test “Link-loss stop” (section 19)');
    else if (s.base === 'rover') q('Software watchdog', 'Motors stop 0.5 s after the last drive command or when the e-stop opens', 'Wheels-up test (section 15)');
    c.mods.forEach(function (m) {
      if (m.type === 'flow') q('Flow measurement', 'Volume within ±5 % after calibration', 'Flow meter calibration (section 19)');
      if (m.type === 'analog') q(m.label, m.opts.kind === 'ph' ? '±0.1 pH against a third buffer' : m.opts.kind === 'ec' ? '±5 % against a standard' : m.opts.kind === 'nh3' ? 'Indicative trend only; not a measurement instrument' : 'Volumetric water content via a soil-specific calibration', 'Section 19 calibration');
      if (m.type === 'hx711') q('Load measurement', '±1 % of a known mass at half scale', 'Load cell calibration');
      if (m.type === 'stepper') q(m.label, 'Metering repeatable within ±5 % by mass over 10 runs', 'Section 19 calibration');
      if (m.type === 'sonar') q('Obstacle stop', 'Stops before ' + 40 + ' cm from a 300 × 300 mm board', 'Test “Obstacle stop”');
      if (m.type === 'bump') q('Bumpers', 'Contact stops and disarms', 'Press each bumper while driving slowly');
      if (m.type === 'tool' && m.opts.guard) q('Tool guard', 'Opening the guard stops the tool', 'Open the guard with the tool running');
      if (m.type === 'actuator' || m.type === 'pump') q(m.label + ' timeout', 'Stops after its maximum run time even if commanded on', 'Section 13 simulation and section 19');
    });
    if (pi(c, 'gps')) q('Position logging', 'Every record carries lat/lon and fix quality (standalone GNSS: metre-level, not survey grade)', 'Static log for 10 min at a known point; report spread');
    if (pi(c, 'rtk')) q('Position logging', 'RTK fixed solution logged with every record', 'Static log at a surveyed point; report error');
    if (visionMode(c)) q('Image capture', 'Images sharp and correctly exposed under working lighting', 'vision.py quality columns (section 16)');
    q('Environment', esc(c.robot.environment.join(', ')) + '; 0–40 °C; no rain on unrated parts; electronics IP65', 'Inspection; operate only in these conditions');
    q('Data', 'Every record time-stamped (UTC) and saved to CSV', 'Inspect a 10-minute log');
    return draftNote(c, 'Requirements derived from the design inputs. They become binding only after review.') +
      '<p>Each requirement has an acceptance test. A requirement is met only when its test has been run and recorded in section 19.</p>' +
      table(['ID', 'Requirement', 'Specification', 'Acceptance test'], R.map(function (x, i) { return ['REQ-' + ('0' + (i + 1)).slice(-2), esc(x[0]), esc(x[1]), esc(x[2])]; }));
  }

  /* ================================================================ 05 Operating principle */
  var PRINC = {
    encoders: 'Hall-effect encoders on the motor shaft give a fixed number of counts per revolution. Distance = counts ÷ (CPR × gear ratio) × π × wheel diameter. Wheel slip makes this an over-estimate on soft ground.',
    actuator: 'A DC linear actuator converts motor rotation to linear travel through a lead screw. Internal limit switches stop it at the ends; the firmware adds a maximum run time.',
    tool: 'A geared DC motor drives the tool through a BTS7960 H-bridge. Torque rises with soil or plant resistance, so the supply current is a useful load indicator.',
    servo: 'A hobby servo holds the angle set by a 1–2 ms pulse every 20 ms. Its stall current can be several amps, so servos get their own 5 V regulator.',
    stepper: 'A stepper moves a fixed angle per step (1.8° for most NEMA 17 motors). Metering is open loop: volume per revolution × revolutions, valid only if no steps are lost.',
    rail: 'A timing belt converts stepper steps to carriage travel: mm per step = belt pitch × pulley teeth ÷ steps per revolution. A home switch defines zero.',
    pump: 'A 12 V diaphragm pump delivers flow that falls as pressure rises. Volume is measured, not assumed, by the flow meter where fitted.',
    flow: 'A turbine (Hall) flow meter gives pulses proportional to volume. K-factor (pulses per litre) is calibrated with a measuring jug.',
    pressure: 'A ratiometric pressure transducer gives 0.5–4.5 V over its range. Pressure sets nozzle flow: Q ∝ √p for a given nozzle.',
    outputs: 'Logic-level MOSFETs switch 12 V loads (valves, lamps). A flyback diode clamps the voltage spike when an inductive load turns off.',
    ds18b20: 'The DS18B20 reports temperature digitally over 1-Wire, ±0.5 °C in its central range (datasheet). Used for logging and compensation.',
    hx711: 'A load cell is a strain-gauge bridge: its millivolt output is proportional to force. The HX711 amplifies and digitises it; two-point calibration sets offset and scale.',
    line: 'Reflectance sensors see more light from a pale floor than from dark tape. The weighted average of eight sensors gives the line position; a proportional controller steers toward the centre.',
    sonar: 'The HC-SR04 times an ultrasonic echo: distance = time × speed of sound ÷ 2 (≈ 343 m/s at 20 °C, so 58 µs per cm). Soft or angled surfaces may return no echo.',
    bump: 'Bumper switches are wired normally closed, so a broken wire reads the same as a contact: the robot stops in both cases (fail-safe).',
    beam: 'A break-beam sensor detects an object when it blocks an infrared beam between emitter and receiver.',
    estop: 'The e-stop’s normally closed contact holds a relay that feeds the motor bus. Pressing it, or a broken wire, removes motor power without relying on software.',
    vbat: 'A resistor divider scales the battery voltage into the ADC range. LiFePO4 voltage is flat over most of the charge, so voltage warns late: stop at the low limit.'
  };
  var A_PRINC = {
    moist: 'Capacitive soil moisture sensors measure the dielectric permittivity of the soil around the probe. Water has a much higher permittivity than soil minerals or air, so the reading rises with water content. The relation depends on soil type, so a soil-specific calibration is needed.',
    ph: 'A glass pH electrode produces about 59 mV per pH unit at 25 °C (Nernst equation); the interface board amplifies this. In soil, pH is normally measured in a soil–water suspension; a probe pushed into moist soil gives an indicative value.',
    ec: 'Electrical conductivity rises with dissolved salts and with temperature (about 2 % per °C), so readings are corrected to 25 °C.',
    nh3: 'The MQ-137 metal-oxide sensor changes resistance in the presence of ammonia but also reacts to other gases, humidity and temperature. Treat it as an indicator, not an instrument.'
  };
  var PI_PRINC = {
    gps: 'GNSS receivers compute position from satellite signal timing. Standalone accuracy is typically a few metres; record fix type and HDOP with every reading.',
    rtk: 'RTK GNSS corrects carrier-phase measurements with data from a nearby base station, reaching centimetre-level accuracy when the solution is “fixed”.',
    cam: 'The camera records reflected visible light. Results depend strongly on lighting: constant lighting and fixed exposure make images comparable.',
    thermal: 'A thermopile array measures emitted long-wave infrared. Apparent temperature depends on emissivity, distance and the surroundings, so values are relative unless calibrated.',
    tof: 'A time-of-flight sensor measures the round-trip time of an infrared light pulse. Sunlight and dark surfaces reduce its range.',
    sht31: 'A capacitive humidity sensor and a band-gap temperature sensor on one chip, read over I²C.', bme280: 'Temperature, humidity and barometric pressure on one chip, read over I²C.',
    scd41: 'Photoacoustic NDIR: CO₂ absorbs infrared at about 4.26 µm, and the sensor measures that absorption.', ina260: 'A shunt resistor and amplifier measure current; power = voltage × current.',
    npk: 'The probe reports soil values over RS-485 Modbus. Low-cost NPK probes infer nutrients from conductivity; check their values against laboratory results before trusting them.'
  };
  function s05(c) {
    var s = c.spec, out = '';
    if (c.drive) {
      var D = c.drive, I = c.driveIn, th = I.slopeDeg;
      out += '<h3>Drive physics</h3><p>Inputs: mass m = ' + I.massKg + ' kg, rolling-resistance coefficient C<sub>rr</sub> = ' + I.crr + ' (assumed for ' + (I.crr >= 0.1 ? 'soft ground' : 'firm floors') + '), slope θ = ' + th + '°, wheel radius r = ' + I.wheelR + ' m, wheelbase L = ' + I.base + ' m, track B = ' + I.track + ' m, turning friction μ<sub>t</sub> = ' + I.muT + ' (assumed).</p>' +
        table(['Quantity', 'Formula', 'Value'], [
          ['Weight', 'W = m·g', sig(D.W, 3) + ' N'],
          ['Rolling resistance', 'F<sub>rr</sub> = C<sub>rr</sub>·W·cos θ', sig(D.Froll, 3) + ' N'],
          ['Slope force', 'F<sub>s</sub> = W·sin θ', sig(D.Fslope, 3) + ' N'],
          ['Torque per wheel, straight on the slope', 'τ = (F<sub>rr</sub> + F<sub>s</sub>' + (I.drawbarN ? ' + F<sub>drawbar</sub>' : '') + ')·r ÷ 4', sig(D.tauStraight, 3) + ' N·m'],
          ['Skid-steer turning moment', 'M<sub>r</sub> = μ<sub>t</sub>·W·L ÷ 4', sig(D.Mr, 3) + ' N·m'],
          ['Continuous torque per wheel (turning)', 'from F<sub>outer</sub> = ' + sig(D.Fouter, 3) + ' N', sig(D.tauCont, 3) + ' N·m'],
          ['Peak torque per wheel (turning on the slope)', 'from ' + sig(D.FouterSlope, 3) + ' N', sig(D.tauPeak, 3) + ' N·m'],
          ['Wheel speed needed', 'n = v ÷ (2πr) × 60', sig(D.rpmNeed, 3) + ' rpm'],
          ['Motor current, continuous / peak', 'datasheet torque–current line', sig(D.iCont, 2) + ' A / ' + sig(D.iPeak, 2) + ' A per motor'],
          ['Worst-case battery current', '4 motors at peak + other loads', sig(D.battPeak, 3) + ' A (fuse ' + c.fuseA + ' A)']]) +
        '<p>Chosen motor: ' + esc(c.motor.name) + '. The full check, with limits, is in section 07.</p>';
    } else if (s.base === 'rail') {
      out += '<h3>Carriage motion</h3><p>A NEMA 17 stepper moves a ' + s.rail.carriageKg + ' kg carriage along a ' + (s.rail.lenMm / 1000) + ' m belt-driven rail. The force needed is small (friction of the carriage wheels, plus acceleration: F = m·a, ' +
        sig(s.rail.carriageKg * 0.2, 2) + ' N at 0.2 m/s²). The risk is losing steps, not lack of torque: speeds and acceleration are kept low, and the carriage is re-homed each cycle.</p>';
    }
    var seen = {}, prin = [];
    c.mods.forEach(function (m) {
      if (m.type === 'analog') { if (!seen['a' + m.opts.kind]) { seen['a' + m.opts.kind] = 1; prin.push([m.label, A_PRINC[m.opts.kind]]); } return; }
      if (PRINC[m.type] && !seen[m.type]) { seen[m.type] = 1; prin.push([m.label, PRINC[m.type]]); }
    });
    (s.pi || []).forEach(function (k) { if (PI_PRINC[k]) prin.push([k === 'npk' ? 'NPK/pH/EC probe' : AR.parts[k].name.split(',')[0], PI_PRINC[k]]); });
    out += '<h3>Sensing and actuation principles</h3>' + prin.map(function (p) { return '<h4 class="h6 mt-3">' + esc(p[0].charAt(0).toUpperCase() + p[0].slice(1)) + '</h4><p>' + esc(p[1]) + '</p>'; }).join('');
    var est = [];
    est.push(['Supply current, typical', sig(c.avgA, 2) + ' A', 'Section 09 load budget']);
    if (c.runtimeH) est.push(['Runtime per charge', sig(c.runtimeH, 2) + ' h', 'Usable capacity ÷ typical current']);
    if (c.drive) est.push(['Distance per charge (upper bound)', sig(s.drive.speed * c.runtimeH * 3.6, 2) + ' km', 'Working speed × runtime, if driving all the time']);
    if (c.drive) est.push(['Area covered per hour, 1 m working width', sig(s.drive.speed * 3600 / 10000, 2) + ' ha', 'Speed × width × time; real coverage is lower (turns, stops)']);
    out += '<h3>Performance estimates</h3>' + table(['Estimate', 'Value', 'Basis'], est) +
      '<div class="warning"><p class="mb-0"><strong>Assumptions.</strong> Coefficients marked “assumed” are typical textbook values, not measurements of your ground. Section 19 measures speed, runtime and mass; replace the estimates with those results.</p></div>';
    return draftNote(c, 'Numbers come from the design engine.') + out;
  }

  /* ================================================================ 08 SolidWorks / FreeCAD */
  function cadParts(c) {
    var P = prefix(c), s = c.spec, list = [], n = 0;
    function add(name, kind, from) { n++; list.push({ id: P + '-MEC-' + ('00' + n).slice(-3), name: name, kind: kind, from: from }); }
    if (s.base === 'rover') {
      add(s.drive.mass > 15 ? 'chassis_frame' : 'chassis_plate', 'part', s.drive.mass > 15 ? 'Aluminium extrusion frame' : 'Aluminium plate 3 mm');
      add('motor_bracket', 'part (×4)', 'Motor brackets / mounts'); add('wheel_' + mm(2 * c.wheelR), 'part (×4, supplier model)', AR.parts[s.drive.wheel].name);
      add('motor_' + c.motor.family, 'part (×4, supplier model)', c.motor.name);
    } else if (s.base === 'rail') { add('rail_beam', 'part', s.rail.lenMm + ' mm rail'); add('carriage', 'part', s.rail.carriageKg + ' kg carriage'); add('belt_clamp', 'part (×2)', 'Belt clamps'); }
    else add('base_plate', 'part', 'Frame / mounting plate');
    add('battery_tray', 'part', c.supply === 'psu12' ? 'Supply mount' : AR.parts[c.supply].name);
    add('electronics_box', 'part (supplier model)', AR.parts.enclosure.name);
    c.mods.forEach(function (m) {
      if (['actuator', 'tool', 'servo', 'stepper', 'pump', 'sonar', 'bump', 'line', 'hx711', 'beam'].indexOf(m.type) !== -1) add(m.label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') + '_mount', 'part', m.label);
    });
    if (pi(c, 'cam')) add('camera_mount', 'part', 'Camera Module 3 bracket, fixed height and angle');
    if (pi(c, 'gps') || pi(c, 'rtk')) add('gnss_mast', 'part', 'GNSS antenna mast, clear sky view');
    add('assembly', 'top assembly', 'All of the above');
    return list;
  }
  /* Layout dimensions (mm) shared by the FreeCAD macro (section 08) and the manufacturing procedure (section 18). */
  function layoutParams(c) {
    var s = c.spec, p = [];
    if (s.base === 'rover') {
      p = [['wheelbase', mm(s.drive.base)], ['track', mm(s.drive.track)], ['wheel_r', mm(c.wheelR)], ['wheel_w', mm(wheelW(c))], ['plate_t', 3],
        ['plate_l', mm(s.drive.base) + 40], ['plate_w', mm(s.drive.track - wheelW(c)) - 30], ['box_l', 200], ['box_w', 150], ['box_h', 100]];
    } else if (s.base === 'rail') p = [['rail_l', s.rail.lenMm], ['rail_w', 40], ['rail_h', 40], ['car_l', 150], ['car_w', 120], ['car_h', 60], ['box_l', 200], ['box_w', 150], ['box_h', 100]];
    else p = [['plate_l', 400], ['plate_w', 300], ['plate_t', 3], ['box_l', 200], ['box_w', 150], ['box_h', 100]];
    return p;
  }
  function freecadMacro(c) {
    var s = c.spec, P = prefix(c), p = layoutParams(c);
    var L = ['"""' + c.robot.title + ' — FreeCAD parametric layout macro, rev ' + G.fwRev + ' (generated).',
      '', 'STATUS: generated, syntax-checked only; not yet run in FreeCAD. Run it from Macro > Macros… in FreeCAD 1.0.',
      'It builds envelope bodies (boxes and cylinders) driven by a Params spreadsheet, as the start of', 'the real part models. Supplier STEP models replace the envelopes for bought parts.', '"""',
      'import FreeCAD as App', '', 'DOC_NAME = "' + P + '_MEC_000_layout"', 'PARAMS = [', p.map(function (x) { return '    ("' + x[0] + '", ' + x[1] + '),'; }).join('\n'), ']', '',
      'doc = App.newDocument(DOC_NAME)', 'sheet = doc.addObject("Spreadsheet::Sheet", "Params")', 'for row, (name, value) in enumerate(PARAMS, start=1):',
      '    sheet.set("A%d" % row, name)', '    sheet.set("B%d" % row, "%s mm" % value)', '    sheet.setAlias("B%d" % row, name)', 'doc.recompute()', '',
      'def box(name, length, width, height, x, y, z):', '    obj = doc.addObject("Part::Box", name)', '    obj.setExpression("Length", length)', '    obj.setExpression("Width", width)', '    obj.setExpression("Height", height)',
      '    obj.setExpression(".Placement.Base.x", x)', '    obj.setExpression(".Placement.Base.y", y)', '    obj.setExpression(".Placement.Base.z", z)', '    return obj', ''];
    if (s.base === 'rover') {
      L = L.concat(['box("Chassis", "Params.plate_l", "Params.plate_w", "Params.plate_t", "-Params.plate_l / 2", "-Params.plate_w / 2", "Params.wheel_r")',
        'box("ElectronicsBox", "Params.box_l", "Params.box_w", "Params.box_h", "-Params.box_l / 2", "-Params.box_w / 2", "Params.wheel_r + Params.plate_t")',
        'for i, (sx, sy) in enumerate(((1, 1), (1, -1), (-1, 1), (-1, -1)), start=1):', '    w = doc.addObject("Part::Cylinder", "Wheel%d" % i)', '    w.setExpression("Radius", "Params.wheel_r")', '    w.setExpression("Height", "Params.wheel_w")',
        '    w.Placement.Rotation = App.Rotation(App.Vector(1, 0, 0), 90)   # axis along -Y', '    w.setExpression(".Placement.Base.x", "%d * Params.wheelbase / 2" % sx)',
        '    w.setExpression(".Placement.Base.y", "%d * Params.track / 2 + Params.wheel_w / 2" % sy)', '    w.setExpression(".Placement.Base.z", "Params.wheel_r")']);
    } else if (s.base === 'rail') {
      L = L.concat(['box("Rail", "Params.rail_l", "Params.rail_w", "Params.rail_h", "0 mm", "-Params.rail_w / 2", "0 mm")',
        'box("Carriage", "Params.car_l", "Params.car_w", "Params.car_h", "0 mm", "-Params.car_w / 2", "Params.rail_h")',
        'box("ElectronicsBox", "Params.box_l", "Params.box_w", "Params.box_h", "-Params.box_l - 50 mm", "-Params.box_w / 2", "0 mm")']);
    } else {
      L = L.concat(['box("BasePlate", "Params.plate_l", "Params.plate_w", "Params.plate_t", "-Params.plate_l / 2", "-Params.plate_w / 2", "0 mm")',
        'box("ElectronicsBox", "Params.box_l", "Params.box_w", "Params.box_h", "-Params.box_l / 2", "-Params.box_w / 2", "Params.plate_t")']);
    }
    L = L.concat(['', 'doc.recompute()', 'App.Console.PrintMessage("Layout built: edit the Params sheet to resize.\\n")', '']);
    return L.join('\n');
  }
  function s08(c) {
    var P = prefix(c), parts = cadParts(c);
    return draftNote(c, 'CAD plan and a parametric layout macro.') +
      '<div class="warning"><p class="mb-0">No CAD files exist yet for this robot. This section sets the structure, names and checks so that the models, when made, fit the rest of the package.</p></div>' +
      '<h3>Files and naming</h3><p>Pattern: <code>' + P + '-MEC-nnn_name_rX.Y.FCStd</code> (FreeCAD) or <code>.SLDPRT</code>/<code>.SLDASM</code> (SolidWorks). The revision in the name matches section 22.</p>' +
      table(['ID', 'Name', 'Type', 'Based on'], parts.map(function (x) { return ['<code>' + x.id + '</code>', esc(x.name), esc(x.kind), esc(x.from)]; })) +
      '<h3>Parametric layout macro (FreeCAD)</h3><p>The macro creates a <code>Params</code> spreadsheet with this robot’s key dimensions (from section 07) and envelope bodies bound to it by expressions. Change a value in the sheet and the layout follows. Wheel width and box sizes are assumptions until the real parts are measured.</p>' +
      code('python', P + '-MEC-000_layout.FCMacro', freecadMacro(c), 'Generated · syntax-checked only · not yet run in FreeCAD') +
      '<h3>FreeCAD ↔ SolidWorks</h3>' + table(['Task', 'FreeCAD 1.0', 'SolidWorks'], [
        ['Parameters', 'Spreadsheet aliases + expressions', 'Global variables / equations'], ['Part from sketch', 'Part Design: Body, Sketch, Pad/Pocket', 'Sketch, Extruded Boss/Cut'],
        ['Assembly', 'Assembly workbench (built in since 1.0)', 'Assembly (mates)'], ['Drawings', 'TechDraw', 'Drawing'], ['Exchange', 'STEP AP214', 'STEP AP214']]) +
      '<h3>Drawings required</h3>' + ul(['General arrangement with overall dimensions, mass and centre of gravity.', 'Exploded view with balloon numbers matching the BOM (section 10).',
        'Part drawings for every made part: material, thickness, hole sizes, tolerances (default ±0.2 mm on cut plate, ±0.1 mm on printed holes after reaming).', 'Electronics box layout: board positions, gland entries from below.'].map(esc)) +
      '<h3>Export checklist (per release)</h3>' + ul(['Native files (FCStd / SLDPRT, SLDASM).', 'STEP of the assembly and of each made part.', 'STL of printed parts (mm, fine mesh).', 'DXF of laser- or water-cut plates (1:1, mm).',
        'PDF of every drawing.', 'All files named with the same revision as section 22, and listed with checksums in the manifest.'].map(esc));
  }

  /* ================================================================ 16 AI / vision / autonomy */
  function visionPy(c) {
    var mode = visionMode(c), therm = pi(c, 'thermal'), rows = ROW_MODE.indexOf(c.robot.slug) !== -1, imgMode = pi(c, 'cam') ? mode : null;
    var S = ['"""' + c.robot.title + ' — image analysis baseline (vision.py), rev ' + G.fwRev + ' (generated).', '',
      'STATUS: generated; not run on field images from this robot. Review before use.',
      'Runs after a session on a PC or on the Pi, over the folder robot_pi.py wrote. It writes CSV results',
      'for a PERSON to review. It never commands the robot.', '',
      'Baseline: ' + (imgMode === 'veg' ? 'vegetation segmentation by Excess Green (ExG = 2g - r - b on chromatic coordinates) and an Otsu threshold.'
        : imgMode === 'red' ? 'red-fruit candidates by HSV colour thresholds.' : imgMode === 'index' ? 'no automatic detector: image quality checks and a labelling sheet for building a dataset.' : 'thermal screening from the logged frame statistics.'),
      'Needs only numpy and Pillow (Bookworm: sudo apt install python3-numpy python3-pil).', '"""', 'import argparse', 'import csv', 'import sys', 'from pathlib import Path', '', 'import numpy as np', 'from PIL import Image', '',
      'MODE = "' + (imgMode || 'none') + '"', 'WORK_WIDTH = 320          # analysis width in pixels (keeps it fast on a Pi)', 'MIN_BLOB_PX = 30          # ignore smaller regions (noise). TUNE',
      'EXG_MIN = 0.05            # lower bound for the ExG threshold. TUNE', 'ROW_BAND = 0.25           # crop-row band, fraction of image width around the centre. TUNE',
      'RED_HUE = (14, 241)       # PIL hue 0-255: red is below the first or above the second value. TUNE', 'RED_S_MIN, RED_V_MIN = 100, 60', 'BLUR_MIN = 0.0005          # Laplacian variance below this = probably blurred. TUNE',
      'THERMAL_DELTA_C = 1.5     # flag frames this much above the session median maximum. TUNE', '', '',
      'def load(path):', '    img = Image.open(path).convert("RGB")', '    height = max(1, round(img.height * WORK_WIDTH / img.width))', '    return img.resize((WORK_WIDTH, height))', '', '',
      'def quality(rgb):', '    """Mean brightness (0-1), sharpness (Laplacian variance) and clipped fraction."""', '    gray = rgb.mean(axis=2)',
      '    lap = gray[:-2, 1:-1] + gray[2:, 1:-1] + gray[1:-1, :-2] + gray[1:-1, 2:] - 4 * gray[1:-1, 1:-1]', '    return float(gray.mean()), float(lap.var()), float((gray > 0.98).mean())', '', '',
      'def otsu(values):', '    hist, edges = np.histogram(values, bins=256)', '    centres = (edges[:-1] + edges[1:]) / 2', '    w0 = np.cumsum(hist).astype(float)', '    w1 = values.size - w0',
      '    m0 = np.cumsum(hist * centres)', '    mt = m0[-1]', '    with np.errstate(divide="ignore", invalid="ignore"):', '        between = (mt * w0 - values.size * m0) ** 2 / (w0 * w1)', '    between[~np.isfinite(between)] = 0',
      '    return float(centres[int(np.argmax(between))])', '', '',
      'def blobs(mask):', '    """4-connected regions of a boolean mask: area, centroid and bounding size in pixels."""', '    h, w = mask.shape', '    seen = np.zeros_like(mask, dtype=bool)', '    found = []',
      '    ys, xs = np.nonzero(mask)', '    for y0, x0 in zip(ys.tolist(), xs.tolist()):', '        if seen[y0, x0]:', '            continue', '        seen[y0, x0] = True', '        stack, pts = [(y0, x0)], []',
      '        while stack:', '            y, x = stack.pop()', '            pts.append((y, x))', '            for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):',
      '                if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:', '                    seen[ny, nx] = True', '                    stack.append((ny, nx))',
      '        if len(pts) >= MIN_BLOB_PX:', '            a = np.array(pts)', '            found.append({"area_px": len(pts), "cx": round(float(a[:, 1].mean()), 1), "cy": round(float(a[:, 0].mean()), 1),',
      '                          "w_px": int(np.ptp(a[:, 1]) + 1), "h_px": int(np.ptp(a[:, 0]) + 1)})', '    return found', '', ''];
    S = S.concat(['def analyse(path):', '    img = load(path)', '    rgb = np.asarray(img, dtype=np.float32) / 255.0', '    bright, sharp, clipped = quality(rgb)',
      '    row = {"image": path.name, "width_px": rgb.shape[1], "height_px": rgb.shape[0], "brightness": round(bright, 3), "sharpness": round(sharp, 5),',
      '           "clipped": round(clipped, 4), "check": "ok" if sharp >= BLUR_MIN and 0.15 < bright < 0.85 else "review"}', '    found = []']);
    if (imgMode === 'veg') S = S.concat(['    total = rgb.sum(axis=2) + 1e-6', '    r, g, b = (rgb[:, :, i] / total for i in range(3))', '    exg = 2 * g - r - b', '    thr = max(otsu(exg), EXG_MIN)', '    mask = exg > thr',
      '    row["exg_threshold"] = round(thr, 3)', '    row["veg_fraction"] = round(float(mask.mean()), 4)', '    found = blobs(mask)', '    width = rgb.shape[1]', '    for f in found:',
      rows ? '        f["zone"] = "row" if abs(f["cx"] - width / 2) <= ROW_BAND * width / 2 else "inter-row (weed candidate)"' : '        f["zone"] = "plant region"']);
    if (imgMode === 'red') S = S.concat(['    hsv = np.asarray(img.convert("HSV"))', '    hue, sat, val = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]',
      '    mask = ((hue < RED_HUE[0]) | (hue > RED_HUE[1])) & (sat >= RED_S_MIN) & (val >= RED_V_MIN)', '    row["red_fraction"] = round(float(mask.mean()), 4)', '    found = blobs(mask)', '    for f in found:',
      '        f["zone"] = "red-fruit candidate"', '        f["diameter_px"] = round(2 * (f["area_px"] / np.pi) ** 0.5, 1)']);
    S = S.concat(['    row["regions"] = len(found)', '    return row, found', '', '']);
    if (therm) S = S.concat(['def thermal_flags(log_csv, out_csv):', '    """Flag frames whose maximum is THERMAL_DELTA_C above the session median. Screening only."""', '    with open(log_csv, newline="") as f:',
      '        rows = [r for r in csv.DictReader(f) if r.get("th_max") not in (None, "", "None")]', '    if not rows:', '        print("No thermal values in", log_csv)', '        return 0',
      '    median = float(np.median([float(r["th_max"]) for r in rows]))', '    flagged = 0', '    with open(out_csv, "w", newline="") as f:',
      '        w = csv.writer(f)', '        w.writerow(["utc", "th_max", "median_th_max", "flag"])', '        for r in rows:', '            hot = float(r["th_max"]) - median >= THERMAL_DELTA_C', '            flagged += hot',
      '            w.writerow([r["utc"], r["th_max"], round(median, 2), "check animal" if hot else ""])', '    print("Thermal frames: %d, flagged for a person to check: %d" % (len(rows), flagged))', '    return flagged', '', '']);
    S = S.concat(['def main():', '    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)',
      '    parser.add_argument("data", type=Path, help="session folder written by robot_pi.py (contains images/ and the CSV log)")', '    args = parser.parse_args()']);
    if (imgMode) S = S.concat(['    images = sorted((args.data / "images").glob("*.jpg")) + sorted((args.data / "images").glob("*.png"))', '    if not images:', '        print("No images in", args.data / "images")',
      '    out_img = args.data / "vision-images.csv"', '    out_reg = args.data / "vision-regions.csv"', '    img_fields = ["image", "width_px", "height_px", "brightness", "sharpness", "clipped", "check", "regions"]' +
        (imgMode === 'veg' ? ' + ["exg_threshold", "veg_fraction"]' : imgMode === 'red' ? ' + ["red_fraction"]' : ' + ["label", "labeller", "notes"]'),
      '    reg_fields = ["image", "zone", "area_px", "cx", "cy", "w_px", "h_px"]' + (imgMode === 'red' ? ' + ["diameter_px"]' : ''),
      '    with out_img.open("w", newline="") as fi, out_reg.open("w", newline="") as fr:', '        wi = csv.DictWriter(fi, fieldnames=img_fields, extrasaction="ignore")', '        wr = csv.DictWriter(fr, fieldnames=reg_fields, extrasaction="ignore")',
      '        wi.writeheader()', '        wr.writeheader()', '        for path in images:', '            try:', '                row, found = analyse(path)', '            except OSError as exc:', '                print("Skipped %s: %s" % (path.name, exc))', '                continue',
      '            wi.writerow(row)', '            for f in found:', '                f["image"] = path.name', '                wr.writerow(f)', '    print("Images: %d -> %s, %s" % (len(images), out_img, out_reg))']);
    if (therm) S = S.concat(['    logs = sorted(args.data.glob("log-*.csv")) + sorted(args.data.glob("telemetry-*.csv"))', '    for log in logs:', '        thermal_flags(log, log.with_name(log.stem + "-thermal-flags.csv"))']);
    S = S.concat(['    return 0', '', '', 'if __name__ == "__main__":', '    sys.exit(main())', '']);
    return S.join('\n');
  }
  function s16(c) {
    var mode = visionMode(c), r = c.robot;
    if (!mode) {
      var auto = types(c).filter(function (t) { return ['line', 'sonar', 'bump', 'encoders', 'start'].indexOf(t) !== -1 || t.indexOf('app_') === 0; });
      if (!auto.length) return null;
      var beh = [];
      if (hasT(c, 'line')) beh.push(['Line following', 'Proportional steering toward the floor line', 'Line lost for 300 ms → stop (fault line_lost)']);
      if (hasT(c, 'sonar')) beh.push(['Obstacle stop', 'Stop when something is closer than OBST_CM while driving forward', 'No echo is treated as clear, so the sonar is never the only protection']);
      if (hasT(c, 'bump')) beh.push(['Bumpers', 'Contact (or broken wire) stops and disarms', 'Needs a new arm command']);
      if (hasT(c, 'encoders')) beh.push(['Odometry', 'Encoder counts → distance and heading for logging and straight-line driving', 'Slip makes it drift; used for logging, not for safety']);
      c.mods.forEach(function (m) { if (m.type.indexOf('app_') === 0 || m.type === 'start') beh.push([m.label, 'Local rule-based sequence in the firmware (section 14)', 'Any fault or the e-stop ends the sequence in a stopped state']); });
      return draftNote(c, 'Autonomy here is rule-based firmware behaviour; there is no machine learning.') +
        '<h3>Approach</h3><p>This robot uses fixed rules, not a trained model: each behaviour below is a few lines of firmware with a defined safe fallback. That keeps it testable with the section 13 simulation and the section 19 tests.</p>' +
        table(['Behaviour', 'Rule', 'Safe fallback'], beh.map(function (b) { return b.map(esc); })) +
        '<h3>Why no AI in this revision</h3><p>No camera is fitted and no task here needs one. A learned model would add a dataset, labelling, evaluation and compute, with no safety benefit. Add vision only with a reviewed dataset and the evaluation steps shown in any camera robot’s section 16.</p>' +
        '<h3>Limits</h3>' + ul(['Rules act on raw sensor readings; a failed sensor can look like a clear path. The e-stop, bumpers and link-loss stop remain the safety layer.', 'Thresholds (LINE_THRESH, OBST_CM …) are set during calibration (section 19) and recorded.'].map(esc));
    }
    var desc = {
      veg: ['Vegetation segmentation (Excess Green + Otsu)', 'Separates green plant pixels from soil and residue. ExG = 2g − r − b on chromatic coordinates (Woebbecke et al., 1995, is the usual citation; check it before you quote it). Otsu’s method picks the threshold that best separates the two histogram classes.' +
        (ROW_MODE.indexOf(r.slug) !== -1 ? ' Regions outside a band around the row centre are marked “inter-row (weed candidate)”. This assumes the camera looks straight down along the row; it cannot tell a weed inside the row from the crop.' : '')],
      red: ['Red-fruit candidates (HSV thresholds)', 'Marks saturated red regions as fruit candidates and reports their size in pixels. It cannot see green or hidden fruit and will mark other red objects; it is a baseline to beat, not a detector to trust.'],
      index: ['Dataset building', 'No reliable classical method exists for this task (' + r.title.toLowerCase() + '). The script checks image quality and writes a labelling sheet (label, labeller, notes) so a dataset can be built and reviewed before any model is trained.'],
      thermal: ['Thermal screening', 'Flags thermal frames whose maximum is well above the session median. Apparent temperature depends on distance, emissivity, coat and surroundings: a flag means “a person should look”, never a diagnosis.']
    }[mode];
    var thermalExtra = pi(c, 'thermal') && mode !== 'thermal' ? '<p>This robot also logs thermal statistics; the script adds a thermal screening file for each log (same rule as above: a flag means a person should look).</p>' : '';
    var dsRows = [['Source', 'This robot’s own camera under its working lighting. Public datasets only with their licence recorded.'], ['Size (first target)', 'At least 500 labelled images from 3 or more sessions, dates and fields/houses'],
      ['Labels', 'Two labellers on a 10 % overlap set; report agreement'], ['Split', 'By session (never random images): train / validation / test = 60 / 20 / 20'], ['Provenance', 'Date, place, camera settings, lighting, labeller and licence for every image, kept in the release package']];
    var metrics = mode === 'index' ? [['Precision and recall per class', 'On the held-out test sessions'], ['Confusion matrix', 'Which classes are mixed up']]
      : [['Precision', 'Of the regions found, the share that are correct'], ['Recall', 'Of the true objects, the share found'], ['Counting error', 'Mean absolute error per image against hand counts'], ['Image quality failures', 'Share of images with check = review']];
    return draftNote(c, 'Vision plan and a baseline analysis script.') +
      '<div class="warning"><p class="mb-0"><strong>No dataset, model or result exists yet.</strong> Nothing here has been evaluated. The script below is a baseline that gives numbers to compare a trained model against.</p></div>' +
      '<h3>Task</h3><p>' + esc(desc[0]) + '. ' + esc(desc[1]) + '</p>' + thermalExtra +
      '<h3>Safety rule</h3><p><strong>Vision never controls motion, tools or safety functions in this revision.</strong> Results go to CSV files for a person to review' + (c.ctrl ? '; the firmware has no command that takes a vision result' : '') + '. The e-stop, link-loss stop and interlocks work without the Pi.</p>' +
      '<h3>Data pipeline</h3><ol class="steps"><li>robot_pi.py (section 15) saves images to <code>~/' + esc(r.slug) + '/data/images/</code> with a UTC time stamp' + (pi(c, 'gps') || pi(c, 'rtk') ? ' and logs the position in the same CSV row' : '') + '.</li>' +
      '<li>After the session, copy the data folder off the robot.</li><li>Run <code>python3 vision.py &lt;data folder&gt;</code>. It writes <code>vision-images.csv</code> (one row per image, with quality checks) and <code>vision-regions.csv</code> (one row per region).</li>' +
      '<li>A person reviews flagged images and corrects labels. Corrections become dataset labels.</li></ol>' +
      code('python', 'vision.py', visionPy(c), 'Generated · needs numpy + Pillow · not run on this robot’s images') +
      '<p class="small text-secondary">Check done on 2026-12-15: every generated vision.py passes py_compile. One script per mode (vegetation, red fruit, labelling sheet with thermal screening) was also run with Python 3.7.9, numpy 1.21.6 and Pillow 9.5.0, on licensed photos from this site’s image library. That confirms the code runs and writes its CSV files. It says nothing about accuracy: those photos are not this robot’s images and have no labels.</p>' +
      '<h3>Dataset plan</h3>' + table(['Item', 'Plan'], dsRows.map(function (x) { return x.map(esc); })) +
      '<h3>Metrics and error limits</h3>' + table(['Metric', 'Meaning'], metrics.map(function (x) { return x.map(esc); })) +
      '<p>Set the acceptance limits with the reviewer before testing, from what the task can tolerate (for example: a missed weed costs less than a cut crop plant). Record them here, then report the measured values in section 19.</p>' +
      '<h3>Calibration</h3>' + ul(['Fix camera height and angle (CAD mount, section 08); record them.', 'Lock exposure and white balance once the lighting is fixed, so images are comparable across sessions.', 'Photograph a ruler in the image plane to convert pixels to millimetres.', 'Tune the thresholds in vision.py on training images only, never on the test set.'].map(esc)) +
      '<h3>Compute</h3><p>' + esc(AR.parts[c.spec.sbc].name) + '. The baseline runs at 320 px width and processes images after the session, so speed is not critical. A trained detector would be run first on a PC; on-robot inference needs its own timing tests.</p>';
  }

  /* ================================================================ 17 ROS 2 / Gazebo */
  function urdf(c) {
    var s = c.spec, d = s.drive, r = c.wheelR, ww = wheelW(c), n = pyName(c);
    var pl = d.base + 0.04, pw = Math.max(0.1, d.track - ww - 0.03), ph = 0.1, mBody = Math.max(1, d.mass - 4 * 0.4);
    function f(x) { return String(Math.round(x * 10000) / 10000); }
    function boxI(m, x, y, z) { return '<inertia ixx="' + f(m * (y * y + z * z) / 12) + '" ixy="0" ixz="0" iyy="' + f(m * (x * x + z * z) / 12) + '" iyz="0" izz="' + f(m * (x * x + y * y) / 12) + '"/>'; }
    var wI = '<inertia ixx="' + f(0.4 * (3 * r * r + ww * ww) / 12) + '" ixy="0" ixz="0" iyy="' + f(0.4 * r * r / 2) + '" iyz="0" izz="' + f(0.4 * (3 * r * r + ww * ww) / 12) + '"/>';
    var X = ['<?xml version="1.0"?>', '<!-- ' + c.robot.title + ' — URDF, rev ' + G.fwRev + ' (generated from section 07 dimensions). Not yet loaded in RViz or Gazebo. -->', '<robot name="' + n + '">',
      '  <link name="base_footprint"/>', '  <link name="base_link">', '    <visual><geometry><box size="' + f(pl) + ' ' + f(pw) + ' ' + f(ph) + '"/></geometry></visual>',
      '    <collision><geometry><box size="' + f(pl) + ' ' + f(pw) + ' ' + f(ph) + '"/></geometry></collision>', '    <inertial><mass value="' + f(mBody) + '"/>' + boxI(mBody, pl, pw, ph) + '</inertial>', '  </link>',
      '  <joint name="base_joint" type="fixed"><parent link="base_footprint"/><child link="base_link"/><origin xyz="0 0 ' + f(r + ph / 2) + '"/></joint>'];
    [['front_left', 1, 1], ['front_right', 1, -1], ['rear_left', -1, 1], ['rear_right', -1, -1]].forEach(function (w) {
      X.push('  <link name="' + w[0] + '_wheel">', '    <visual><origin rpy="1.5708 0 0"/><geometry><cylinder radius="' + f(r) + '" length="' + f(ww) + '"/></geometry></visual>',
        '    <collision><origin rpy="1.5708 0 0"/><geometry><cylinder radius="' + f(r) + '" length="' + f(ww) + '"/></geometry></collision>', '    <inertial><mass value="0.4"/>' + wI + '</inertial>', '  </link>',
        '  <joint name="' + w[0] + '_wheel_joint" type="continuous"><parent link="base_link"/><child link="' + w[0] + '_wheel"/>',
        '    <origin xyz="' + f(w[1] * d.base / 2) + ' ' + f(w[2] * d.track / 2) + ' ' + f(-ph / 2) + '"/><axis xyz="0 1 0"/></joint>');
    });
    if (pi(c, 'cam')) X.push('  <link name="camera_link"/>', '  <joint name="camera_joint" type="fixed"><parent link="base_link"/><child link="camera_link"/><origin xyz="' + f(pl / 2) + ' 0 ' + f(ph / 2 + 0.3) + '" rpy="0 0.5236 0"/></joint>  <!-- height and tilt: assumptions, set from the CAD mount -->');
    if (pi(c, 'gps') || pi(c, 'rtk')) X.push('  <link name="gnss_link"/>', '  <joint name="gnss_joint" type="fixed"><parent link="base_link"/><child link="gnss_link"/><origin xyz="0 0 ' + f(ph / 2 + 0.4) + '"/></joint>');
    X.push('  <gazebo>', '    <plugin filename="gz-sim-diff-drive-system" name="gz::sim::systems::DiffDrive">', '      <left_joint>front_left_wheel_joint</left_joint>', '      <left_joint>rear_left_wheel_joint</left_joint>',
      '      <right_joint>front_right_wheel_joint</right_joint>', '      <right_joint>rear_right_wheel_joint</right_joint>', '      <wheel_separation>' + f(d.track) + '</wheel_separation>', '      <wheel_radius>' + f(r) + '</wheel_radius>',
      '      <max_linear_velocity>' + f(d.speed) + '</max_linear_velocity>', '      <topic>cmd_vel</topic>', '      <odom_topic>odom</odom_topic>', '      <frame_id>odom</frame_id>', '      <child_frame_id>base_footprint</child_frame_id>', '    </plugin>', '  </gazebo>', '</robot>', '');
    return X.join('\n');
  }
  function bridgePy(c) {
    var n = pyName(c), d = c.spec.drive, vmax = sig(c.drive.vMax, 3);
    var head = ['"""' + c.robot.title + ' — ROS 2 bridge node, rev ' + G.fwRev + ' (generated).', '',
      'STATUS: generated, syntax-checked only; not run with ROS 2. Review before use.',
      'Subscribes to /cmd_vel (geometry_msgs/Twist) and ' + (c.piOnly ? 'drives the motors through SafeDrive from robot_pi.py (section 15).' : 'sends D <left> <right> to the firmware (section 14),\nwith a heartbeat every 0.2 s. Publishes firmware telemetry as JSON on /telemetry (std_msgs/String).'),
      'The node never arms the robot by itself: an operator calls the /arm service (std_srvs/Trigger)', 'after checking the area. /cmd_vel older than 0.5 s means stop.', '"""'];
    var common = ['import json', 'import time', '', 'import rclpy', 'from geometry_msgs.msg import Twist', 'from rclpy.node import Node', 'from std_msgs.msg import String', 'from std_srvs.srv import Trigger'];
    var body;
    if (!c.piOnly) {
      body = common.concat(['', 'import serial  # pyserial', '', '', 'class Bridge(Node):', '    def __init__(self):', '        super().__init__("' + n + '_bridge")',
        '        self.declare_parameter("port", "/dev/ttyACM0")', '        self.declare_parameter("baud", 115200)', '        self.declare_parameter("track_m", ' + d.track + ')',
        '        self.declare_parameter("max_speed_mps", ' + vmax + ')   # speed at PWM 255: replace with the section 19 measurement', '        self.declare_parameter("max_pwm", 200)',
        '        p = self.get_parameter', '        self.port = serial.Serial(p("port").value, p("baud").value, timeout=0.05)', '        time.sleep(2.0)                      # board resets when the port opens',
        '        self.track = p("track_m").value', '        self.vmax = p("max_speed_mps").value', '        self.max_pwm = p("max_pwm").value', '        self.last_cmd = 0.0', '        self.left = self.right = 0',
        '        self.telemetry = self.create_publisher(String, "telemetry", 10)', '        self.create_subscription(Twist, "cmd_vel", self.on_cmd, 10)',
        '        self.create_service(Trigger, "arm", self.on_arm)', '        self.create_service(Trigger, "stop", self.on_stop)', '        self.create_timer(0.2, self.tick)', '        self.create_timer(0.02, self.read)', '',
        '    def send(self, line):', '        self.port.write((line + "\\n").encode("ascii"))', '',
        '    def on_arm(self, request, response):', '        self.send("A")', '        response.success = True', '        response.message = "A sent; check telemetry for armed=1"', '        return response', '',
        '    def on_stop(self, request, response):', '        self.send("S")', '        response.success = True', '        response.message = "S sent"', '        return response', '',
        '    def pwm(self, v):', '        value = int(round(255 * v / self.vmax))', '        return max(-self.max_pwm, min(self.max_pwm, value))', '',
        '    def on_cmd(self, msg):', '        v, w = msg.linear.x, msg.angular.z', '        self.left = self.pwm(v - w * self.track / 2)', '        self.right = self.pwm(v + w * self.track / 2)', '        self.last_cmd = time.monotonic()', '',
        '    def tick(self):', '        if time.monotonic() - self.last_cmd > 0.5:', '            self.left = self.right = 0', '        if self.left or self.right:', '            self.send("D %d %d" % (self.left, self.right))',
        '        else:', '            self.send("H")', '',
        '    def read(self):', '        raw = self.port.readline()', '        if not raw:', '            return', '        try:', '            msg = json.loads(raw.decode("utf-8", errors="replace"))', '        except json.JSONDecodeError:', '            return',
        '        if msg.get("fault"):', '            self.get_logger().warning("firmware fault: %s" % msg["fault"])', '        self.telemetry.publish(String(data=json.dumps(msg)))', '',
        '    def close(self):', '        self.send("S")', '        self.port.close()', '']);
    } else {
      body = common.concat(['', 'from robot_pi import PINS, SafeDrive   # section 15; run from the robot software folder', '', '', 'class Bridge(Node):', '    def __init__(self):', '        super().__init__("' + n + '_bridge")',
        '        self.declare_parameter("track_m", ' + d.track + ')', '        self.declare_parameter("max_speed_mps", ' + vmax + ')   # speed at full duty: replace with the measured value', '        self.declare_parameter("max_duty", 0.8)',
        '        p = self.get_parameter', '        self.track = p("track_m").value', '        self.vmax = p("max_speed_mps").value', '        self.max_duty = p("max_duty").value',
        '        self.drive = SafeDrive(PINS)', '        self.armed = False', '        self.last_cmd = 0.0', '        self.left = self.right = 0.0', '        self.telemetry = self.create_publisher(String, "telemetry", 10)',
        '        self.create_subscription(Twist, "cmd_vel", self.on_cmd, 10)', '        self.create_service(Trigger, "arm", self.on_arm)', '        self.create_service(Trigger, "stop", self.on_stop)', '        self.create_timer(0.1, self.tick)', '',
        '    def on_arm(self, request, response):', '        response.success = self.drive.estop_ok()', '        self.armed = response.success', '        response.message = "armed" if self.armed else "e-stop pressed"', '        return response', '',
        '    def on_stop(self, request, response):', '        self.armed = False', '        self.drive.stop()', '        response.success = True', '        response.message = "stopped"', '        return response', '',
        '    def duty(self, v):', '        return max(-self.max_duty, min(self.max_duty, v / self.vmax))', '',
        '    def on_cmd(self, msg):', '        v, w = msg.linear.x, msg.angular.z', '        self.left = self.duty(v - w * self.track / 2)', '        self.right = self.duty(v + w * self.track / 2)', '        self.last_cmd = time.monotonic()', '',
        '    def tick(self):', '        fresh = time.monotonic() - self.last_cmd <= 0.5', '        try:', '            if self.armed and fresh:', '                self.drive.set(self.left, self.right)', '            else:', '                self.drive.stop()',
        '        except RuntimeError as exc:', '            self.armed = False', '            self.get_logger().warning(str(exc))',
        '        state = {"armed": int(self.armed), "estop_ok": int(self.drive.estop_ok()), "l": self.left, "r": self.right}', '        self.telemetry.publish(String(data=json.dumps(state)))', '',
        '    def close(self):', '        self.drive.close()', '']);
    }
    return head.concat(body, ['', 'def main():', '    rclpy.init()', '    node = Bridge()', '    try:', '        rclpy.spin(node)', '    except KeyboardInterrupt:', '        pass', '    finally:', '        node.close()',
      '        node.destroy_node()', '        if rclpy.ok():', '            rclpy.shutdown()', '', '', 'if __name__ == "__main__":', '    main()', '']).join('\n');
  }
  function launchPy(c) {
    var n = pyName(c);
    return ['"""Start robot_state_publisher with the URDF and the hardware bridge. Generated, rev ' + G.fwRev + '; not yet run."""', 'from pathlib import Path', '', 'from launch import LaunchDescription', 'from launch_ros.actions import Node', '',
      'URDF = Path(__file__).resolve().parent.parent / "urdf" / "' + n + '.urdf"', '', '', 'def generate_launch_description():', '    description = URDF.read_text()', '    return LaunchDescription([',
      '        Node(package="robot_state_publisher", executable="robot_state_publisher",', '             parameters=[{"robot_description": description}]),',
      '        Node(package="' + n + '_ros", executable="bridge", output="screen"),', '    ])', ''].join('\n');
  }
  function s17(c) {
    if (!ros(c)) return null;
    var n = pyName(c), s = c.spec;
    if (s.base !== 'rover') return null;
    var topics = [['/cmd_vel', 'geometry_msgs/Twist', 'in', 'Velocity request; stop if older than 0.5 s'], ['/telemetry', 'std_msgs/String', 'out', c.piOnly ? 'JSON: armed, estop_ok, l, r' : 'Firmware telemetry JSON (section 14 fields)'],
      ['/arm', 'std_srvs/Trigger', 'service', c.piOnly ? 'Arm if the e-stop is released' : 'Send A (operator only, after checking the area)'], ['/stop', 'std_srvs/Trigger', 'service', 'Stop and disarm'],
      ['/robot_description, /tf_static', 'std_msgs/String, tf2_msgs/TFMessage', 'out', 'From robot_state_publisher']];
    var tf = [['base_footprint → base_link', 'fixed, z = wheel radius + half body height'], ['base_link → *_wheel', 'continuous, axis y'] ];
    if (pi(c, 'cam')) tf.push(['base_link → camera_link', 'fixed; height and tilt assumed until the mount is built']);
    if (pi(c, 'gps') || pi(c, 'rtk')) tf.push(['base_link → gnss_link', 'fixed; antenna 0.4 m above the body (assumed)']);
    var setup = ['# Ubuntu 24.04 with ROS 2 Jazzy installed (docs.ros.org). Gazebo Harmonic is the Gazebo release paired with Jazzy.',
      'mkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src', 'ros2 pkg create --build-type ament_python ' + n + '_ros --dependencies rclpy geometry_msgs std_msgs std_srvs',
      '# copy bridge.py into ' + n + '_ros/' + n + '_ros/, the URDF into ' + n + '_ros/urdf/, the launch file into ' + n + '_ros/launch/',
      '# setup.py: add  "bridge = ' + n + '_ros.bridge:main"  to console_scripts, and install urdf/ and launch/ with data_files',
      'cd ~/ros2_ws && colcon build --symlink-install && source install/setup.bash', 'ros2 launch ' + n + '_ros bringup.launch.py', '',
      '# Simulation (no hardware): Gazebo Harmonic', 'ros2 launch ros_gz_sim gz_sim.launch.py gz_args:="empty.sdf"', 'ros2 run ros_gz_sim create -name ' + n + ' -file src/' + n + '_ros/urdf/' + n + '.urdf -z 0.2',
      'ros2 run ros_gz_bridge parameter_bridge /cmd_vel@geometry_msgs/msg/Twist]gz.msgs.Twist', 'ros2 run teleop_twist_keyboard teleop_twist_keyboard'].join('\n');
    return draftNote(c, 'ROS 2 package plan with generated URDF, bridge and launch files.') +
      '<div class="warning"><p class="mb-0">None of these files has been built with colcon, loaded in RViz or run in Gazebo. The Python files are syntax-checked only. Treat them as a reviewed starting point, not a working package.</p></div>' +
      '<h3>Versions</h3>' + table(['Item', 'Choice'], [['ROS 2 distribution', 'Jazzy Jalisco (LTS)'], ['OS', 'Ubuntu 24.04 on a PC; on the robot, ROS 2 in a container or on Ubuntu for Raspberry Pi'], ['Simulator', 'Gazebo Harmonic with ros_gz']]) +
      '<h3>Package layout</h3><div class="diagram">' + esc(n + '_ros/\n├── package.xml, setup.py, setup.cfg\n├── ' + n + '_ros/bridge.py        hardware bridge (below)\n├── urdf/' + n + '.urdf               robot model (below)\n└── launch/bringup.launch.py         robot_state_publisher + bridge') + '</div>' +
      '<h3>Topics, services and frames</h3>' + table(['Name', 'Type', 'Direction', 'Meaning'], topics.map(function (t) { return t.map(esc); })) + table(['Transform', 'Notes'], tf.map(function (t) { return t.map(esc); })) +
      '<h3>URDF</h3><p>Dimensions from section 07: wheelbase ' + s.drive.base + ' m, track ' + s.drive.track + ' m, wheel radius ' + c.wheelR + ' m, mass ' + s.drive.mass + ' kg (inertia from box and cylinder formulas). The Gazebo DiffDrive plugin drives both wheels on each side; it treats skid steering as differential drive, so simulated turning is easier than on real ground.</p>' +
      code('xml', 'urdf/' + n + '.urdf', urdf(c), 'Generated · XML checked for well-formedness only') +
      '<h3>Bridge node</h3><p>Converts /cmd_vel to ' + (c.piOnly ? 'SafeDrive duty' : 'the firmware’s D command') + ': v<sub>left/right</sub> = v ∓ ω·B/2, scaled by the speed at full output. It keeps the 0.5 s stop rule and never arms by itself.</p>' +
      code('python', n + '_ros/bridge.py', bridgePy(c), 'Generated · syntax-checked only') + code('python', 'launch/bringup.launch.py', launchPy(c), 'Generated · syntax-checked only') +
      '<h3>Build and run</h3>' + code('bash', 'commands', setup, 'Standard ROS 2 commands; not yet run for this package') +
      '<h3>Parameters</h3>' + table(['Parameter', 'Default', 'Set from'], [['track_m', String(s.drive.track), 'Section 07 / measured'], ['max_speed_mps', sig(c.drive.vMax, 3), 'Speed at full output, section 19 “Speed vs PWM”'], [c.piOnly ? 'max_duty' : 'max_pwm', c.piOnly ? '0.8' : '200', 'Limit for testing; raise only after the slope test']].concat(c.piOnly ? [] : [['port, baud', '/dev/ttyACM0, 115200', 'Section 15']]));
  }

  /* ================================================================ 21 Safety and risk */
  function s21(c) {
    var s = c.spec, rows = [];
    function risk(h, cause, ctrl, res) { rows.push([h, cause, ctrl, res]); }
    if (hz(c, 'moving')) risk('Collision, crushing of feet, run-away', 'Moving robot; software or wiring fault', [c.hasEstop ? 'Physical e-stop: NC contact drops the motor relay (hardware, not software)' : '', c.ctrl ? 'Firmware stops outputs 0.5 s after the last command' : 'SafeDrive stops motors 0.5 s after the last command',
      s.drive ? 'Working speed ' + s.drive.speed + ' m/s; testing with wheels off the ground first' : '', hasT(c, 'bump') ? 'Normally closed bumpers stop and disarm' : '', hasT(c, 'sonar') ? 'Ultrasonic stop (not a people detector)' : '', 'Operator in line of sight with the e-stop in reach'].filter(Boolean).join('; '), 'Medium until the e-stop and link-loss tests pass, then low');
    if (hz(c, 'battery') || c.supply !== 'psu12') risk('Fire, burns', 'Short circuit, over-current, damaged battery', 'Main fuse ' + c.fuseA + ' A at the battery terminal; BMS ' + c.bmsA + ' A; ' + 'wire sized for the fuse (' + c.gauge + '); charge off the robot with the LiFePO4 charger, supervised', 'Low');
    risk('Electric shock', c.supply === 'psu12' ? 'Mains supply near water and soil' : 'Charger mains side', c.supply === 'psu12' ? 'Closed, certified 12 V supply; RCD/GFCI-protected socket; supply above ground and away from water; only 12 V reaches the robot' : 'Only 12 V on the robot; use the charger indoors on a dry surface', 'Low');
    if (hz(c, 'blade')) risk('Cuts, entanglement', 'Rotating tool, tines, auger or cutter', [c.mods.some(function (m) { return m.type === 'tool' && m.opts.guard; }) ? 'Guard interlock stops the tool when opened' : 'Fixed guard around the tool', 'Tool stops with S, the e-stop and link loss', 'Lock-out: remove the main fuse before touching the tool'].join('; '), 'Medium: hands near a powered tool remain the main risk');
    if (hz(c, 'pinch')) risk('Pinching, crushing of fingers', 'Actuators, arms, rails, belts, gears', 'Maximum run times in firmware; low force and speed during testing; covers over belts and gears; hands clear before arming', 'Low–medium');
    if (hz(c, 'water')) risk('Water ingress, short circuit', 'Leaks, spray, wet ground', 'IP65 box with glands from below and drip loops; pump and valves below the electronics; leak test with the box empty first', 'Low');
    if (hz(c, 'chemical')) risk('Exposure to agrochemicals, drift', 'Spraying or spreading', 'Water only until calibration passes; then only products and rates the label allows; PPE as the label requires; no spraying in wind above the label limit; wash-down area', 'Medium: governed by the product label and local law');
    if (hz(c, 'animal')) risk('Animal stress or injury; biosecurity', 'Robot near animals', 'Walking pace or slower; stockperson present; introduce the stopped robot first; disinfect wheels between houses/barns', 'Medium until animal behaviour around the robot is known');
    if (hz(c, 'lifting')) risk('Load falling, tipping', 'Payload and lifting', 'Payload limit ' + (s.drive && s.drive.payload ? s.drive.payload + ' kg' : 'as designed') + '; low centre of gravity; strap loads; slope test with full payload (section 19)', 'Low–medium');
    if (hz(c, 'rf')) risk('Loss of radio link', 'Interference, range', 'Robot stops 0.5 s after the last command; use licence-free bands within local power limits', 'Low');
    if (hz(c, 'flight')) risk('Drone strike, fly-away', 'Coordinated drone', 'Drone operations excluded from this design; follow aviation rules, registration and line of sight for any flight', 'Outside this design’s scope');
    if (visionMode(c)) risk('Wrong decision from vision', 'Mis-detection', 'Vision only writes CSV for review; no actuator acts on it', 'Low');
    risk('Unexpected start after a fault', 'Reset, brown-out, reconnect', c.ctrl ? 'Firmware boots disarmed; motion needs A after every reset or fault' : 'Software starts with motors stopped; motion needs an explicit command', 'Low');
    var ppe = ['Safety shoes and gloves when handling the robot.', 'Safety glasses for soldering, cutting and when tools run.'];
    if (hz(c, 'chemical')) ppe.push('Chemical-resistant gloves and the PPE on the product label.');
    if (hz(c, 'blade')) ppe.push('Cut-resistant gloves for tool maintenance (never with the tool powered).');
    if (hz(c, 'animal')) ppe.push('Farm boots and overalls per the farm’s biosecurity rules.');
    return draftNote(c, 'Hazards from the catalogue entry; controls from the design.') +
      '<p>Risk levels are proposals, pending a reviewer’s risk assessment. A risk counts as controlled only when its control is built and tested (sections 18–19).</p>' +
      '<h3>Hazards and controls</h3>' + table(['Hazard', 'Cause', 'Controls in this design', 'Residual risk (proposed)'], rows.map(function (x) { return x.map(esc); })) +
      '<h3>Emergency stop</h3><p>' + (c.hasEstop ? 'Red mushroom-head e-stop on a yellow background, reachable from either side. Its NC contact holds the 40 A motor relay; pressing it cuts all actuator power. ' + (c.ctrl ? 'A second contact (or the relay state) is read by the firmware so it disarms too.' : 'A second contact is read by the Pi so the software stops too.') + ' Test before every session.' : 'No moving parts: the main switch removes power. Valves are normally closed and shut on power loss.') + '</p>' +
      '<h3>Electrical safety</h3>' + ul(['Fuse at the battery (or supply) terminal: ' + c.fuseA + ' A main, 3 A logic. Never fit a larger fuse.', 'Wire every circuit with every fuse removed; inspect (section 11) before the first fuse goes in.', 'Separate logic and actuator buses; common ground at one point.', 'No mains wiring on the robot.'].map(esc)) +
      '<h3>Personal protective equipment</h3>' + ul(ppe.map(esc)) +
      '<h3>Residual risks to accept or reduce</h3>' + ul(['A person who ignores the e-stop and walks into the robot’s path.', 'Failures that only show up in the field (mud, heat, vibration): find them in supervised trials, not in unsupervised use.'].concat(hz(c, 'blade') ? ['Contact with a coasting tool after stop: wait until it has stopped.'] : []).map(esc)) +
      '<p class="small text-secondary">Relevant standards to consult: ISO 12100 (risk assessment), ISO 13849-1 (safety-related control systems), ISO 13850 (emergency stop), ISO 18497 (highly automated agricultural machines). This design has not been assessed against them.</p>';
  }

  /* ================================================================ 22 Engineering release package */
  function files(c) {
    var F = [], n = pyName(c);
    if (c.firmware) { F.push(['firmware/src/main.cpp', c.firmware, 'Arduino firmware (section 14)']); F.push(['firmware/platformio.ini', c.platformio, 'Build configuration']); }
    if (c.pi) { F.push(['pi/robot_pi.py', c.pi, 'Pi software (section 15)']); F.push(['pi/install.sh', c.piInstall, 'Pi install commands']); F.push(['pi/' + c.robot.slug + '.service', c.systemd, 'systemd unit']); }
    if (visionMode(c)) F.push(['pi/vision.py', visionPy(c), 'Vision baseline (section 16)']);
    F.push(['cad/' + prefix(c) + '-MEC-000_layout.FCMacro', freecadMacro(c), 'FreeCAD layout macro (section 08)']);
    if (ros(c) && c.spec.base === 'rover') { F.push(['ros2/' + n + '_ros/urdf/' + n + '.urdf', urdf(c), 'URDF (section 17)']); F.push(['ros2/' + n + '_ros/' + n + '_ros/bridge.py', bridgePy(c), 'ROS 2 bridge']); F.push(['ros2/' + n + '_ros/launch/bringup.launch.py', launchPy(c), 'Launch file']); }
    return F;
  }
  function s22(c) {
    var r = c.robot, b = (AR.builds || {})[r.slug] || {}, F = files(c), P = prefix(c);
    var man = ['# manifest.yaml — ' + r.title, 'robot: ' + r.slug, 'revision: ' + G.fwRev, 'generator: ' + G.version, 'date: ' + DATE, 'status: concept   # not built, not tested, not reviewed', 'files:'];
    F.forEach(function (f) { man.push('  - path: ' + f[0], '    sha256: ' + sha256(f[1]), '    bytes: ' + unescape(encodeURIComponent(f[1])).length, '    note: ' + f[2]); });
    man.push('pending:   # to add when they exist', '  - bom.csv (section 10 export)', '  - cad/' + P + '-MEC-*.FCStd, STEP, STL, DXF, PDF drawings (section 08)', '  - pcb/ KiCad project and fabrication outputs (section 12)', '  - test/ filled-in section 19 table, raw logs, photos', '  - requirements.lock from the Pi (section 15)');
    var tested = [];
    if (b.fw) tested.push(['Firmware', b.fw.ok ? 'Compiled: ' + b.fw.errors + ' errors, ' + b.fw.warnings + ' warnings; flash ' + b.fw.flashPct + ' %, RAM ' + b.fw.ramPct + ' %' : 'Compile FAILED', esc(b.fw.pio) + ', atmelavr 4.2.0', b.date]);
    if (b.py) tested.push(['robot_pi.py', b.py.ok ? 'py_compile passed (syntax only)' : 'py_compile FAILED', esc(b.py.python), b.date]);
    tested.push(['Everything else', 'Not built, run or measured', '—', '—']);
    var issues = ['Not built: no hardware result exists. All performance figures are estimates.', 'Parts marked “estimate” in section 10 need real supplier quotes.', 'Pin map and PCB (sections 11–12) are not checked against a physical board.'];
    c.errors.concat(c.notes).forEach(function (e) { issues.push('Design check: ' + e); });
    if (visionMode(c)) issues.push('No dataset or trained model; vision.py is a baseline only.');
    if (ros(c)) issues.push('ROS 2 files not built with colcon or run in Gazebo.');
    return draftNote(c, 'Release package plan with real checksums of the generated files.') +
      '<h3>Manifest</h3><p>SHA-256 checksums are computed in your browser from the generated files shown in this tutorial; if the generator changes a file, its checksum changes too.</p>' +
      code('yaml', 'manifest.yaml', man.join('\n') + '\n', 'Generated · checksums computed on page load') +
      '<h3>Tested versions</h3>' + table(['Item', 'Result', 'Tool version', 'Date'], tested) +
      '<h3>Known issues</h3>' + ul(issues.map(esc)) +
      '<h3>Licences (proposed, pending owner approval)</h3>' + table(['Content', 'Licence'], [['Firmware and software', 'MIT'], ['CAD and documentation', 'CC BY-SA 4.0'], ['Photographs', 'As credited on each figure (credits page)'], ['Libraries', 'Their own licences (see platformio.ini and the install script)']]) +
      '<h3>Revision rules</h3>' + ul(['Every released file carries the same revision as this page.', 'Any change to firmware, wiring or safety functions raises the revision and repeats the affected section 19 tests.', 'Keep the previous package; never overwrite a release.'].map(esc)) +
      '<h3>Changelog</h3>' + table(['Revision', 'Date', 'Change'], [[G.fwRev, DATE, 'Generated concept design: all 22 sections drafted from the catalogue entry, design inputs and parts library. Not built.']]) +
      industrial(c);
  }

  /* Industrial improvement (SAMEA template item 29): what would change between this prototype and a product.
     Rows are chosen from what the design actually contains. Proposals only. */
  function industrial(c) {
    var s = c.spec, has = function (k) { return c.bom.some(function (b) { return b.key === k; }); }, rows = [];
    if (c.ctrl || s.sbc) rows.push(['Electronics', esc((c.ctrl ? AR.parts[c.ctrl].name : '') + (c.ctrl && s.sbc ? ' + ' : '') + (s.sbc ? 'Raspberry Pi board' : '')) + ', jumper and screw-terminal wiring',
      'One custom PCB carrying the microcontroller, drivers, regulators and fuses' + (s.sbc ? '; a Raspberry Pi Compute Module on a carrier board instead of the full Pi' : '') + '. Fewer connectors means fewer field faults.']);
    if (has('printed')) rows.push(['Printed parts', 'PETG brackets and covers printed one at a time', 'Injection-moulded or machined parts once the shape is proven; printing stays for jigs and spares. Moulds only pay back at higher volumes, so cost it first.']);
    if (has('frameL')) rows.push(['Frame', 'Aluminium extrusion with brackets', 'Welded or bent sheet-metal frame with powder coat or anodising, designed for the measured loads (section 19).']);
    if (has('plate')) rows.push(['Base plate', 'Plate cut and drilled by hand', 'Laser- or waterjet-cut plate from a DXF, with bends and holes made in one setup.']);
    if (has('wiring')) rows.push(['Wiring', 'Hand-crimped wires, XT60 and JST connectors', 'Made-to-drawing harness with sealed automotive connectors (for example the Deutsch DT type) and labelled, tested looms.']);
    if (has('enclosure')) rows.push(['Enclosure', 'Off-the-shelf IP65 box drilled by hand', 'Custom enclosure with designed gland plate, gasket and venting; IP rating confirmed by test to IEC 60529.']);
    if (c.supply !== 'psu12') rows.push(['Battery', esc(AR.parts[c.supply].name), 'A battery pack whose cells and pack carry UN 38.3 transport test results, with a charger and BMS matched by the pack maker.']);
    if (c.hasEstop) rows.push(['Safety stop', 'E-stop and relay checked by the firmware', 'A safety-rated stop circuit assessed to ISO 13849-1 (performance level from a risk assessment), independent of the software.']);
    if (s.base === 'rover') rows.push(['Autonomy and safety', 'Operator-supervised prototype', 'Highly automated machines in the field are covered by ISO 18497 (safety of highly automated agricultural machines); plan the risk assessment against it.']);
    rows.push(['Production', 'One unit, built and checked by hand', 'A production test jig that runs the section 19 checks on every unit, a serial number on each robot, and records that link serial, firmware revision and test results.']);
    rows.push(['Cost', 'Single-unit prices (section 10)', 'Volume quotes for the top cost items; redesign the most expensive custom part first.']);
    return '<h3>Industrial improvement</h3><div class="info"><p class="mb-0"><strong>Proposals, not a plan.</strong> What would change to take this prototype towards a product. Rows are picked from the parts this design actually uses. ' +
      'The standards are named so you know where to look; none of them has been applied to this design, and a product needs a qualified review.</p></div>' +
      table(['Area', 'Prototype now', 'Industrial version (proposed)'], rows) +
      '<p>Change one area at a time and repeat the affected section 19 tests after each change.</p>';
  }

  AR.genDocs = {
    sections: { '01': s01, '02': s02, '03': s03, '04': s04, '05': s05, '08': s08, '16': s16, '17': s17, '21': s21, '22': s22 },
    files: files, sha256: sha256, visionMode: visionMode, layout: layoutParams,
    naNote: {
      '16': 'No camera and no rule-based autonomy in this design: motion and actions come from operator commands (section 14) checked by the firmware’s interlocks. Add a camera and a reviewed dataset before adding AI.',
      '17': 'ROS 2 is not listed among this robot’s controllers. It runs a single serial protocol between the Pi and the controller (sections 14–15). Robots that list ROS 2 have a generated package in their section 17.'
    }
  };
})();
