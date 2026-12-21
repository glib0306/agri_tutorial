/* AgroRobot Academy — robot catalogue (SRS §9).
   targetCost values are SCREENING ESTIMATES in USD, not quotations. Every robot is "concept"
   until a physical prototype has been built, tested and reviewed (SRS §14.3).
   Plain JS (not JSON) so the site works when opened from file:// without a web server. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});

  AR.departments = [
    { key: 'A', slug: 'soil', title: 'Soil analysis and measurement' },
    { key: 'B', slug: 'seeding', title: 'Seeding and planting' },
    { key: 'C', slug: 'irrigation', title: 'Irrigation and water management' },
    { key: 'D', slug: 'weeding', title: 'Weed removal and crop maintenance' },
    { key: 'E', slug: 'vision', title: 'Crop inspection and AI vision' },
    { key: 'F', slug: 'spraying', title: 'Fertilization and spraying' },
    { key: 'G', slug: 'harvesting', title: 'Harvesting and post-harvest' },
    { key: 'H', slug: 'transport', title: 'Transportation and logistics' },
    { key: 'I', slug: 'livestock', title: 'Livestock and animal farming' },
    { key: 'J', slug: 'advanced', title: 'Advanced autonomous robotics' }
  ];

  AR.departmentByKey = function (key) {
    for (var i = 0; i < AR.departments.length; i++) if (AR.departments[i].key === key) return AR.departments[i];
    return null;
  };

  AR.budgetBands = {
    A: 'Below $150: bench-top or stationary proof-of-concept',
    B: '$150–$300: small mobile prototype with basic sensors',
    C: '$300–$500: more capable small prototype',
    D: 'Likely above $500: manipulation, rugged outdoor operation or advanced positioning'
  };

  /* Hazard keys map to safety guidance shown on robot pages (SRS §14.2). */
  AR.hazards = {
    moving: 'Self-propelled machine: physical emergency stop, safe stop on communication loss/reset, supervised testing only.',
    battery: 'Lithium/LiFePO4 battery: fuse at the battery terminal, correct charger, protected wiring, no charging unattended.',
    blade: 'Cutting tools, tines or augers: guarding, lock-out before maintenance, keep hands clear while powered.',
    pinch: 'Actuators, arms and gears: pinch and crush points; limit force and speed during testing.',
    water: 'Water near electronics: IP-rated enclosures, drip loops, cable glands; test with low-voltage circuits only.',
    chemical: 'Agrochemicals: follow product label and local law, PPE, drift control. Bench-test with WATER ONLY first.',
    animal: 'Animals: welfare, hygiene and biosecurity rules; supervised testing; never startle or confine animals.',
    lifting: 'Payload/lifting: rated loads, stable centre of gravity, safe lifting technique.',
    laser: 'Lasers/strobes/UV: eye safety classes and shielding.',
    rf: 'Radio links: local frequency and power regulations; failsafe on link loss.',
    flight: 'Drone flight: aviation regulations, registration, line of sight, geofencing and failsafe return/land.'
  };

  AR.toolNames = {
    solidworks: 'SolidWorks', freecad: 'FreeCAD', proteus: 'Proteus', altium: 'Altium Designer',
    kicad: 'KiCad', gazebo: 'Gazebo / ROS 2', arduino: 'Arduino (PlatformIO)', pi: 'Raspberry Pi (Python)'
  };

  var BASE_TOOLS = ['freecad', 'solidworks', 'kicad', 'altium', 'proteus', 'arduino', 'pi'];
  var ROS_TOOLS = BASE_TOOLS.concat(['gazebo']);

  function band(cost) { return cost < 150 ? 'A' : cost < 300 ? 'B' : cost <= 500 ? 'C' : 'D'; }

  // no, slug, title, dept, difficulty, targetCost, environment[], controllers[], crops[], hazards[], summary, extra
  function R(no, slug, title, dept, difficulty, cost, env, ctrl, crops, hazards, summary, extra) {
    var r = {
      no: (no < 10 ? '0' : '') + no, slug: slug, title: title, dept: dept, difficulty: difficulty,
      targetCost: cost, band: band(cost), currency: 'USD', environment: env, controllers: ctrl,
      crops: crops, hazards: hazards, summary: summary, validation: 'concept', revision: '0.1.0',
      pilot: false, tools: ctrl.indexOf('ROS 2') !== -1 ? ROS_TOOLS : BASE_TOOLS, tags: []
    };
    if (extra) for (var k in extra) r[k] = extra[k];
    return r;
  }

  var MEGA = 'Arduino Mega 2560', UNO = 'Arduino Uno', PI4 = 'Raspberry Pi 4', PI5 = 'Raspberry Pi 5', ROS = 'ROS 2';
  var ROW = ['row crops', 'vegetables'];

  AR.robots = [
    // A — Soil
    R(1, 'soil-analysis-rover', 'Autonomous Soil Analysis Rover', 'A', 'intermediate', 575, ['field'], [MEGA, PI4], ['any'], ['moving', 'battery', 'pinch'],
      'Four-wheel rover that stops at sample points, lowers a soil probe with a linear actuator and logs moisture, temperature and position.',
      { pilot: true, revision: '0.2.0', priceNote: 'BOM total $573.00 from supplier quotes dated 2026-12-14 plus marked estimates.',
        tags: ['mobile base', 'soil moisture', 'data logging', 'linear actuator'] }),
    R(2, 'soil-moisture-mapping-robot', 'Soil Moisture Mapping Robot', 'A', 'beginner', 220, ['field', 'garden'], [UNO, PI4], ['any'], ['moving', 'battery'],
      'Small rover that takes capacitive moisture readings on a grid and produces a georeferenced moisture map.', { tags: ['mapping', 'soil moisture'] }),
    R(3, 'soil-ph-ec-robot', 'Soil pH and EC Measurement Robot', 'A', 'intermediate', 420, ['field', 'lab'], [MEGA, PI4], ['any'], ['moving', 'battery', 'pinch', 'water'],
      'Probe-insertion robot for pH and electrical conductivity with a documented calibration-buffer routine.', { tags: ['pH', 'EC', 'calibration'] }),
    R(4, 'soil-sampling-robot', 'Automatic Soil Sampling Robot', 'A', 'advanced', 900, ['field'], [MEGA, PI4], ['any'], ['moving', 'battery', 'blade', 'pinch'],
      'Auger-based core sampler that collects, bags and labels soil samples for laboratory analysis.', { tags: ['auger', 'sampling'] }),
    R(5, 'soil-nutrient-mapping-platform', 'Soil Nutrient Mapping Platform', 'A', 'advanced', 750, ['field'], [MEGA, PI4, ROS], ['any'], ['moving', 'battery'],
      'Mobile platform with RS-485 NPK sensor and GNSS; compares low-cost sensor readings against lab results.', { tags: ['NPK', 'RS-485', 'GNSS'] }),

    // B — Seeding
    R(6, 'seed-sowing-robot', 'Automatic Seed Sowing Robot', 'B', 'beginner', 180, ['field', 'garden'], [UNO], ROW, ['moving', 'battery', 'pinch'],
      'Row seeder with a stepper-driven seed metering plate; teaches metering, spacing and motor control.', { pilot: true, tags: ['stepper', 'seed metering'] }),
    R(7, 'precision-seed-planting-robot', 'Precision Seed Planting Robot', 'B', 'intermediate', 460, ['field'], [MEGA, PI4], ROW, ['moving', 'battery', 'pinch'],
      'Plants single seeds at controlled depth and spacing using wheel odometry and a vacuum or cell-wheel meter.', { tags: ['odometry', 'planting depth'] }),
    R(8, 'vegetable-transplanting-robot', 'Vegetable Transplanting Robot', 'B', 'advanced', 1200, ['greenhouse', 'field'], [MEGA, PI4, ROS], ['vegetables'], ['moving', 'battery', 'pinch'],
      'Picks seedlings from plug trays and places them in prepared holes; gripper and plug-handling study.', { tags: ['gripper', 'seedlings'] }),
    R(9, 'seedling-distribution-robot', 'Seedling Distribution Robot', 'B', 'intermediate', 380, ['greenhouse'], [MEGA, PI4], ['seedlings'], ['moving', 'battery', 'lifting'],
      'Line-following trolley that moves seedling trays between benches in a greenhouse.', { tags: ['line following', 'trays'] }),
    R(10, 'precision-row-planting-robot', 'Precision Row Planting Robot', 'B', 'advanced', 650, ['field'], [MEGA, PI4, ROS], ROW, ['moving', 'battery', 'pinch'],
      'Multi-row planter that holds straight rows using camera row-following and wheel encoders.', { tags: ['row following', 'encoders'] }),

    // C — Irrigation
    R(11, 'irrigation-rover', 'Automatic Irrigation Rover', 'C', 'intermediate', 260, ['field', 'garden'], [MEGA, PI4], ['vegetables', 'nursery'], ['moving', 'battery', 'water'],
      'Rover with a water tank and pump that measures soil moisture and delivers a metered volume per plant.', { pilot: true, tags: ['pump', 'flow meter', 'waterproofing'] }),
    R(12, 'drip-irrigation-robot', 'Precision Drip Irrigation Robot', 'C', 'beginner', 120, ['field', 'greenhouse'], [UNO], ['any'], ['water'],
      'Stationary controller that opens drip-line solenoid valves by zone based on moisture thresholds and schedules.', { tags: ['solenoid valve', 'scheduling'] }),
    R(13, 'greenhouse-watering-robot', 'Greenhouse Watering Robot', 'C', 'intermediate', 350, ['greenhouse'], [MEGA, PI4], ['potted plants', 'seedlings'], ['moving', 'water', 'pinch'],
      'Rail- or gantry-mounted nozzle that waters benches row by row with per-zone volume control.', { tags: ['gantry', 'rail'] }),
    R(14, 'water-leak-detection-robot', 'Agricultural Water Leak Detection Robot', 'C', 'intermediate', 340, ['field'], [MEGA, PI4], ['any'], ['moving', 'battery', 'water'],
      'Patrols irrigation lines and flags leaks from wet-soil readings, pressure logging and camera images.', { tags: ['inspection', 'pressure'] }),
    R(15, 'water-distribution-robot', 'Autonomous Water Distribution Robot', 'C', 'advanced', 800, ['field'], [MEGA, PI4, ROS], ['any'], ['moving', 'battery', 'water', 'lifting'],
      'Larger payload rover that carries water to remote plots and dispenses metered volumes at waypoints.', { tags: ['waypoints', 'payload'] }),

    // D — Weeding
    R(16, 'mechanical-weeding-robot', 'Mechanical Weeding Robot', 'D', 'intermediate', 480, ['field'], [MEGA, PI4], ROW, ['moving', 'battery', 'blade'],
      'Small rover with guarded rotating tines that cultivates between rows without herbicides.', { tags: ['tines', 'cultivation'] }),
    R(17, 'ai-weed-detection-robot', 'AI Weed Detection Robot', 'D', 'advanced', 650, ['field'], [MEGA, PI5, ROS], ROW, ['moving', 'battery'],
      'Camera rover that runs a local detection model to distinguish crop from weed and logs detections.', { tags: ['computer vision', 'dataset'] }),
    R(18, 'inter-row-cultivation-robot', 'Inter-Row Cultivation Robot', 'D', 'advanced', 900, ['field'], [MEGA, PI4, ROS], ROW, ['moving', 'battery', 'blade'],
      'Row-guided cultivator with depth control and side-shift to follow crop rows.', { tags: ['row guidance', 'depth control'] }),
    R(19, 'crop-pruning-robot', 'Automatic Crop Pruning Robot', 'D', 'advanced', 1500, ['greenhouse', 'orchard'], [MEGA, PI5, ROS], ['tomato', 'vine'], ['moving', 'battery', 'blade', 'pinch'],
      'Vision-guided arm with a cutting end-effector for removing side shoots or leaves.', { tags: ['manipulator', 'end-effector'] }),
    R(20, 'vegetable-thinning-robot', 'Vegetable Thinning Robot', 'D', 'advanced', 700, ['field'], [MEGA, PI5, ROS], ['lettuce', 'carrot'], ['moving', 'battery', 'blade'],
      'Detects plant spacing in a seeded row and removes surplus seedlings mechanically.', { tags: ['spacing', 'vision'] }),

    // E — Vision
    R(21, 'crop-inspection-rover', 'AI Crop Inspection Rover', 'E', 'intermediate', 380, ['field', 'greenhouse'], [MEGA, PI4], ['any'], ['moving', 'battery'],
      'Rover with camera and controlled lighting that captures geotagged plant images and runs local image analysis.', { pilot: true, tags: ['camera', 'lighting', 'image capture'] }),
    R(22, 'plant-disease-detection-robot', 'Plant Disease Detection Robot', 'E', 'advanced', 480, ['greenhouse'], [PI5], ['tomato', 'leafy greens'], ['moving', 'battery'],
      'Leaf-image classifier with documented dataset provenance, metrics and false-positive limits.', { tags: ['classification', 'dataset'] }),
    R(23, 'fruit-counting-robot', 'Fruit Counting Robot', 'E', 'advanced', 600, ['orchard', 'greenhouse'], [MEGA, PI5, ROS], ['fruit trees', 'tomato'], ['moving', 'battery'],
      'Counts fruit along a row with detection and tracking to avoid double counting.', { tags: ['detection', 'tracking'] }),
    R(24, 'pest-detection-robot', 'Agricultural Pest Detection Robot', 'E', 'intermediate', 250, ['greenhouse', 'field'], [PI4], ['any'], ['battery'],
      'Camera station that photographs sticky traps on a schedule and counts insects locally.', { tags: ['sticky trap', 'counting'] }),
    R(25, 'plant-growth-measurement-robot', 'Plant Growth Measurement Robot', 'E', 'intermediate', 280, ['greenhouse'], [UNO, PI4], ['any'], ['pinch'],
      'Rail-mounted camera that measures plant height and canopy area over time against a calibration target.', { tags: ['phenotyping', 'calibration target'] }),

    // F — Spraying
    R(26, 'fertilizer-application-robot', 'Precision Fertilizer Application Robot', 'F', 'advanced', 700, ['field'], [MEGA, PI4, ROS], ROW, ['moving', 'battery', 'chemical'],
      'Variable-rate applicator that adjusts dose from a prescription map; validated with inert material first.', { tags: ['variable rate', 'prescription map'] }),
    R(27, 'liquid-fertilizer-spraying-robot', 'Liquid Fertilizer Spraying Robot', 'F', 'intermediate', 450, ['field', 'greenhouse'], [MEGA, PI4], ['vegetables'], ['moving', 'battery', 'chemical', 'water'],
      'Boom sprayer rover with pump, pressure sensor and nozzle calibration; water-only bench testing first.', { tags: ['nozzle calibration', 'pressure'] }),
    R(28, 'granular-fertilizer-robot', 'Granular Fertilizer Distribution Robot', 'F', 'intermediate', 400, ['field'], [MEGA, PI4], ROW, ['moving', 'battery', 'chemical', 'pinch'],
      'Metered auger or spinner spreader with ground-speed-linked application rate.', { tags: ['spreader', 'rate control'] }),
    R(29, 'spot-spraying-robot', 'Precision Spot Spraying Robot', 'F', 'advanced', 850, ['field'], [MEGA, PI5, ROS], ROW, ['moving', 'battery', 'chemical'],
      'Camera-triggered individual nozzle valves that spray only detected targets.', { tags: ['solenoid nozzles', 'vision trigger'] }),
    R(30, 'foliar-feeding-robot', 'Automatic Foliar Feeding Robot', 'F', 'intermediate', 470, ['greenhouse'], [MEGA, PI4], ['vegetables'], ['moving', 'battery', 'chemical', 'water'],
      'Greenhouse rover that applies fine mist to foliage on a schedule with drift and coverage checks.', { tags: ['misting', 'coverage'] }),

    // G — Harvesting
    R(31, 'tomato-harvesting-robot', 'Tomato Harvesting Robot', 'G', 'advanced', 2500, ['greenhouse'], [MEGA, PI5, ROS], ['tomato'], ['moving', 'battery', 'blade', 'pinch'],
      'Ripeness detection, arm motion planning and a soft gripper/cutter for truss tomatoes. Research-grade project.', { tags: ['manipulator', 'ripeness'] }),
    R(32, 'strawberry-harvesting-robot', 'Strawberry Harvesting Robot', 'G', 'advanced', 2200, ['greenhouse', 'field'], [MEGA, PI5, ROS], ['strawberry'], ['moving', 'battery', 'blade', 'pinch'],
      'Table-top strawberry picker with stem cutting and gentle handling of delicate fruit.', { tags: ['soft gripper', 'stem cutting'] }),
    R(33, 'fruit-sorting-grading-robot', 'Fruit Sorting and Grading Robot', 'G', 'intermediate', 450, ['packhouse'], [MEGA, PI4], ['fruit'], ['pinch'],
      'Stationary conveyor with camera grading by size and colour and a diverter gate.', { tags: ['conveyor', 'grading'] }),
    R(34, 'vegetable-harvesting-robot', 'Vegetable Harvesting Robot', 'G', 'advanced', 1800, ['field'], [MEGA, PI5, ROS], ['lettuce', 'cabbage'], ['moving', 'battery', 'blade'],
      'Row-crop harvester module with cutting blade and detection of mature heads.', { tags: ['cutting', 'maturity'] }),
    R(35, 'orchard-fruit-collection-robot', 'Orchard Fruit Collection Robot', 'G', 'advanced', 1200, ['orchard'], [MEGA, PI4, ROS], ['fruit trees'], ['moving', 'battery', 'lifting'],
      'Collects fallen fruit or carries picking bins along orchard rows.', { tags: ['bins', 'orchard rows'] }),

    // H — Transport
    R(36, 'farm-transport-rover', 'Autonomous Farm Transport Rover', 'H', 'intermediate', 490, ['field', 'greenhouse'], [MEGA, PI4], ['any'], ['moving', 'battery', 'lifting'],
      'Reusable small mobile base (light payload) with motor control, safety stop and waypoint navigation foundation.', { pilot: true, tags: ['mobile base', 'navigation', 'payload'] }),
    R(37, 'material-handling-robot', 'Agricultural Material Handling Robot', 'H', 'advanced', 900, ['farmyard', 'warehouse'], [MEGA, PI4, ROS], ['any'], ['moving', 'battery', 'lifting', 'pinch'],
      'Platform with lift mechanism for moving sacks, crates and tools around a farmyard.', { tags: ['lift', 'payload'] }),
    R(38, 'harvest-collection-robot', 'Harvest Collection Robot', 'H', 'advanced', 750, ['field'], [MEGA, PI4, ROS], ['vegetables', 'fruit'], ['moving', 'battery', 'lifting'],
      'Follow-me crate carrier that accompanies pickers and shuttles full crates to a collection point.', { tags: ['follow-me', 'crates'] }),
    R(39, 'greenhouse-logistics-robot', 'Greenhouse Logistics Robot', 'H', 'intermediate', 450, ['greenhouse'], [MEGA, PI4], ['any'], ['moving', 'battery', 'lifting'],
      'Line- or rail-following trolley that moves produce and supplies along greenhouse aisles.', { tags: ['line following', 'trolley'] }),
    R(40, 'warehouse-transport-robot', 'Farm Warehouse Transport Robot', 'H', 'intermediate', 420, ['warehouse'], [MEGA, PI4, ROS], ['any'], ['moving', 'battery', 'lifting'],
      'Indoor mobile robot that navigates with fiducial markers and carries totes between stations.', { tags: ['fiducials', 'indoor navigation'] }),

    // I — Livestock
    R(41, 'livestock-monitoring-robot', 'Livestock Monitoring Robot', 'I', 'intermediate', 420, ['barn', 'pasture'], [MEGA, PI4], ['cattle', 'sheep'], ['moving', 'battery', 'animal'],
      'Slow-moving monitoring rover with camera and environmental sensors; supervised operation around animals.', { tags: ['monitoring', 'environment sensors'] }),
    R(42, 'animal-feeding-robot', 'Automatic Animal Feeding Robot', 'I', 'advanced', 800, ['barn'], [MEGA, PI4], ['cattle', 'goats'], ['moving', 'battery', 'animal', 'pinch'],
      'Dispenses or pushes feed along a feed fence on a schedule with weight logging.', { tags: ['feed pushing', 'load cell'] }),
    R(43, 'poultry-monitoring-robot', 'Poultry Farm Monitoring Robot', 'I', 'intermediate', 380, ['poultry house'], [MEGA, PI4], ['poultry'], ['moving', 'battery', 'animal'],
      'Measures temperature, humidity and ammonia across a poultry house and maps conditions.', { tags: ['ammonia', 'environment mapping'] }),
    R(44, 'barn-cleaning-robot', 'Automatic Barn Cleaning Robot', 'I', 'advanced', 1100, ['barn'], [MEGA, PI4, ROS], ['cattle'], ['moving', 'battery', 'animal', 'pinch', 'water'],
      'Scraper robot for alley floors with bump detection and animal-aware slow speeds.', { tags: ['scraper', 'bump sensing'] }),
    R(45, 'animal-health-inspection-robot', 'Animal Health Inspection Robot', 'I', 'advanced', 700, ['barn'], [PI5, ROS], ['cattle', 'pigs'], ['moving', 'battery', 'animal'],
      'Thermal and RGB imaging for indicators that need a veterinarian’s attention; not a diagnostic device.', { tags: ['thermal camera', 'welfare'] }),

    // J — Advanced
    R(46, 'universal-agricultural-rover', 'Universal Agricultural Rover', 'J', 'advanced', 1500, ['field'], [MEGA, PI5, ROS], ['any'], ['moving', 'battery', 'lifting', 'rf'],
      'Modular rover with standard tool mount, power and data interface for interchangeable implements.', { tags: ['modular', 'tool interface'] }),
    R(47, 'solar-agricultural-robot', 'Solar-Powered Agricultural Robot', 'J', 'advanced', 900, ['field'], [MEGA, PI4, ROS], ['any'], ['moving', 'battery'],
      'Low-power rover with solar charging, MPPT and an energy budget for long-duration monitoring.', { tags: ['solar', 'MPPT', 'energy budget'] }),
    R(48, 'greenhouse-inspection-robot', 'Autonomous Greenhouse Inspection Robot', 'J', 'advanced', 650, ['greenhouse'], [MEGA, PI5, ROS], ['any'], ['moving', 'battery'],
      'Navigates greenhouse aisles or heating-pipe rails, capturing images and climate data per bay.', { tags: ['pipe rail', 'climate'] }),
    R(49, 'drone-ground-coordination', 'Drone and Ground Robot Coordination System', 'J', 'advanced', 1800, ['field'], [PI5, ROS], ['any'], ['moving', 'battery', 'rf', 'flight'],
      'Aerial survey identifies zones of interest; a ground rover visits them. Coordination and safety study.', { tags: ['multi-robot', 'survey'] }),
    R(50, 'field-mapping-robot', 'Autonomous Field Mapping Robot', 'J', 'advanced', 1200, ['field'], [MEGA, PI5, ROS], ['any'], ['moving', 'battery', 'rf'],
      'RTK-GNSS rover that maps field boundaries, obstacles and rows to a local map format.', { tags: ['RTK', 'mapping', 'GNSS'] })
  ];

  AR.robotBySlug = function (slug) {
    for (var i = 0; i < AR.robots.length; i++) if (AR.robots[i].slug === slug) return AR.robots[i];
    return null;
  };
})();
