/* AgroRobot Academy — ICS-RSS: the System Architecture Design document itself.
   Document id, version, section names, objective wording, component lists, table and entity names,
   protocol names, API routes, performance targets, phase names, standard numbers and acceptance items
   keep the wording of ICS-RSS-SAD-001 v1.0. Every note on what this static edition does about each
   one, and every explanation, is written for this site. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.ics = AR.ics || {});

  /* ---------------------------------------------------------------- the document */
  G.doc = {
    id: 'ICS-RSS-SAD-001', version: '1.0', status: 'Engineering Baseline',
    name: 'Intelligent Cocoon Sorting and Robotic Separation System', abbr: 'ICS-RSS',
    type: 'Industrial Robotics, Machine Vision and Artificial Intelligence',
    deployment: 'Fully Local / Offline',
    throughput: '80 cocoons/minute',
    robot: 'Delta Parallel Robotic Arm',
    classification: 'External Defects + Internal Defects',
    sorting: 'PASS / FAIL / REVIEW',
    supplied: '2026-12-16',
    purpose: 'Defines the complete system architecture for the Intelligent Cocoon Sorting and Robotic Separation System: the physical, software, mechanical, electrical, AI, database, communication, safety and deployment structures required to build a complete industrial silkworm cocoon inspection and robotic separation machine.',
    here: 'This academy teaches that architecture. It is not the machine and it is not the machine’s software: it is a static offline website that explains every layer the document specifies, carries worked calculations for the ones that have numbers, and generates conceptual engineering files for seven subsystem builds. No cocoon has been inspected, no robot has moved, and no throughput figure on this site has been measured. Where the document says "shall", this site says what that requirement means, how you would calculate it, how you would test it — and then says plainly that it has not been tested here.'
  };

  /* §1.2 — the fifteen architectural objectives, in the document’s own order. */
  G.objectives = ['Support 80 cocoons per minute.', 'Automatically feed and separate cocoons.',
    'Detect external cocoon defects.', 'Inspect internal cocoon characteristics.', 'Use multiple industrial cameras.',
    'Apply AI-based image processing.', 'Fuse external and internal inspection results.',
    'Control a Delta parallel robotic arm.', 'Separate PASS, FAIL and REVIEW cocoons.',
    'Maintain individual cocoon traceability.', 'Support continuous industrial operation.', 'Operate fully offline.',
    'Support modular hardware and software expansion.', 'Provide local AI training and inference.',
    'Support industrial safety and maintenance.'];

  /* §1.3 — architectural scope. */
  G.scope = ['Machine mechanical architecture', 'Feeding and singulation architecture', 'Conveyor architecture',
    'Delta robotic architecture', 'Camera architecture', 'Internal optical inspection architecture', 'AI architecture',
    'Software architecture', 'PLC architecture', 'Electrical architecture', 'Database architecture', 'API architecture',
    'Networking architecture', 'Security architecture', 'Deployment architecture', 'Testing architecture'];

  /* §2.2 — the production workflow. */
  G.workflow = ['Raw cocoon input', 'Automatic feeding', 'Cocoon singulation', 'Positioning conveyor',
    'Cocoon detection', 'External camera inspection', 'Internal optical inspection', 'AI image processing',
    'Sensor fusion', 'Quality decision engine', 'PASS / FAIL / REVIEW', 'Delta robot', 'Output collection',
    'Database and reports'];

  /* §2.3 — capacity. The document itself marks these as theoretical; so does this site, everywhere. */
  G.capacity = [['Production capacity', '80 cocoons/minute'], ['Average production interval', '0.75 seconds/cocoon'],
    ['Hourly capacity', '4,800 cocoons'], ['8-hour theoretical capacity', '38,400 cocoons'],
    ['Daily theoretical capacity', '115,200 cocoons'], ['Robot', 'Delta parallel'],
    ['Inspection', 'External + internal'], ['Output', 'PASS / FAIL / REVIEW'], ['Operation', 'Fully offline']];
  G.capacityNote = 'The document states these are theoretical at uninterrupted target speed and that actual capacity must be verified under realistic loading, inspection, robot and fault-recovery conditions. That sentence is the most important one in §2, and this academy repeats it on every page that shows a throughput number. 115,200 cocoons a day is what the arithmetic gives, not what a machine has produced.';

  /* §3.1 — the physical architecture. */
  G.physical = [['Automatic feeding unit', 'Receives raw cocoons and meters them forward at a controlled rate.'],
    ['Cocoon singulation unit', 'Turns a stream into separated individuals with controlled spacing.'],
    ['Positioning conveyor', 'Carries each cocoon past the inspection stations and supplies its position.'],
    ['External camera inspection station', 'Top, bottom and side imaging of the shell.'],
    ['Internal optical inspection station', 'Transillumination and photodiode measurement.'],
    ['Delta robotic sorting station', 'Picks each cocoon and places it in its bin.'],
    ['PASS collection unit', 'Accepted cocoons.'], ['FAIL collection unit', 'Rejected cocoons.'],
    ['REVIEW collection unit', 'Everything the system refused to decide — the bin that keeps the machine honest.'],
    ['Electrical control cabinet', 'Supply, protection, PLC, drives and the safety circuit.'],
    ['Industrial computer', 'Vision, AI, decision engine, database and API.'],
    ['Operator HMI', 'Production, quality, alarms, maintenance.'],
    ['Safety enclosure', 'Guarding and interlocked access around a moving robot.']];

  /* ---------------------------------------------------------------- §4 mechanical */
  G.mech = {
    frame: ['Main frame', 'Robot mounting structure', 'Conveyor mounting structure', 'Camera mounting brackets',
      'Electrical cabinet support', 'Safety enclosure', 'Maintenance access panels'],
    materials: ['Aluminium industrial extrusion', 'Stainless steel', 'Suitable engineering plastics',
      'Food-compatible materials where required by the intended processing environment'],
    feeding: ['Raw cocoon hopper', 'Vibratory feeder', 'Adjustable feeding channel', 'Level sensor', 'Jam sensor',
      'Feeding controller'],
    feedSeq: ['Receive raw cocoons.', 'Control feeding quantity.', 'Prevent excessive accumulation.',
      'Detect feeding jams.', 'Deliver cocoons to singulation.'],
    singulation: ['Separate overlapping cocoons.', 'Maintain controlled spacing.', 'Prevent crushing.',
      'Detect multiple cocoons.', 'Route unresolved cases to REVIEW.'],
    conveyor: ['Industrial conveyor belt', 'Conveyor motor', 'Motor drive', 'Encoder', 'Position sensors',
      'Adjustable speed controller'],
    dims: [['Machine length', '2,500–3,500 mm'], ['Machine width', '1,200–1,600 mm'], ['Machine height', '1,800–2,200 mm'],
      ['Conveyor width', '300–450 mm'], ['Hopper capacity', '30–50 litres']],
    dimsNote: 'The document calls these a preliminary engineering envelope and says final dimensions shall be established using mechanical CAD, robot workspace analysis and actual cocoon measurements. No cocoon has been measured for this site, so every dimension here is carried forward as the range the document gives, never narrowed to a single figure that would look like a decision.',
    here: 'The mechanical architecture is taught in Courses 02 to 04 and appears as geometry on the feeder, conveyor and inspection-station projects. The CAD macros generated there are parametric brackets and enclosures, not machine frames: a 3 m industrial frame carrying a delta robot is structural work for a qualified engineer and this academy says so rather than drawing one.'
  };

  /* ---------------------------------------------------------------- §5 delta robot */
  G.robot = {
    components: ['Fixed upper platform', 'Three servo motors', 'Three upper arms', 'Six parallel lower links',
      'Moving platform', 'End effector', 'Motion controller', 'Encoder feedback system'],
    spec: [['Robot type', 'Delta parallel'], ['Translation axes', '3'], ['Optional rotation', '1'],
      ['Working diameter', '600–1,000 mm'], ['Vertical reach', '250–400 mm'], ['Payload design class', '0.5–1 kg minimum'],
      ['Actuation', 'Servo motors'], ['Position feedback', 'Encoder'], ['Gripper', 'Soft vacuum'],
      ['Controller', 'Industrial motion controller']],
    chain: ['Industrial PC', 'Robot scheduler', 'Pick coordinate calculation', 'Workspace validation',
      'Motion controller', 'Servo drives', 'Delta robot', 'Vacuum gripper'],
    chainNote: 'The document is explicit about the division of responsibility: the motion controller performs deterministic robot movement, and the application computer provides validated sorting targets, not unrestricted real-time motor commands. That one sentence is the difference between an industrial machine and a demonstration, and Course 05 is built around it.',
    kinematics: ['Forward kinematics', 'Inverse kinematics', 'Joint angle calculations', 'Workspace validation',
      'Trajectory planning', 'Conveyor tracking', 'Collision detection', 'Servo fault handling'],
    equations: 'For a desired end-effector location P = (x, y, z) the inverse kinematic system calculates θ1 = f1(x, y, z), θ2 = f2(x, y, z) and θ3 = f3(x, y, z). The document states the detailed equations shall be finalized using the selected Delta robot geometry.',
    here: 'This edition does finalize them, for one stated geometry: a Clavel delta with a named base triangle side, platform triangle side, upper arm length and lower link length. The closed-form inverse solution and the three-sphere forward solution are implemented in the portable C++ control core, again in the Python service and a third time in the ics-delta-ik calculator, and the site test suite checks that a point taken forward and back through them returns to itself. That is a numerical check of the arithmetic. It is not a check of any robot, because no robot exists here.'
  };

  /* ---------------------------------------------------------------- §6 gripper */
  G.gripper = {
    type: 'Soft silicone vacuum gripper',
    components: ['Silicone suction cup', 'Vacuum generator', 'Vacuum tubing', 'Vacuum valve',
      'Vacuum pressure sensor', 'Release valve', 'Gripper mounting bracket'],
    flow: ['Receive pick command', 'Move to pick location', 'Lower gripper', 'Activate vacuum',
      'Verify vacuum pressure', 'On failure: retry, then REVIEW', 'On success: lift cocoon', 'Move to bin', 'Release',
      'Verify release'],
    note: 'The document requires the gripper to be validated using representative cocoons of different sizes and shell characteristics. A cocoon is a light, slightly porous, irregular ellipsoid, which is exactly the object a flat suction cup struggles with, so the verification step in that flow is not optional instrumentation: it is how the machine knows whether it is carrying anything.',
    here: 'Project ICS-P6 builds the gripper head with its vacuum sensor and the verify-grip logic, and the ics-vacuum calculator works out the holding force a cup of a given diameter develops at a given vacuum level. The porosity of a real cocoon shell is not in any of it, because that is a measurement nobody here has made.'
  };

  /* ---------------------------------------------------------------- §7 vision */
  G.vision = {
    cameras: [['CAM-01', 'Top', 'Shape and surface'], ['CAM-02', 'Bottom', 'Lower surface'],
      ['CAM-03', 'Side', 'Surface and deformation'], ['CAM-04', 'Internal optical station', 'Transmitted-light imaging']],
    hardware: ['Industrial CMOS sensor', '2–5 MP resolution', '30–60 FPS', 'Global shutter preferred',
      'GigE Vision or USB3 Vision', 'Industrial lens', 'Hardware trigger'],
    lighting: ['Diffused white LED', 'Ring LED', 'Backlight LED', 'Cross-polarized illumination',
      'Multi-wavelength LED', 'Optional NIR illumination'],
    pipeline: ['Camera trigger', 'Image capture', 'Image validation', 'Image calibration', 'Image preprocessing',
      'Object detection', 'Segmentation', 'Defect classification', 'AI result'],
    functions: ['Cocoon detection', 'Boundary extraction', 'Shape measurement', 'Size measurement', 'Colour analysis',
      'Texture analysis', 'Defect detection', 'Defect segmentation', 'Image quality assessment', 'Duplicate detection',
      'Image storage'],
    here: 'Courses 08 and 09 teach the optics as arithmetic: millimetres per pixel from sensor, lens and working distance; the smallest defect a given setup can resolve; motion blur from belt speed and exposure; depth of field; and the exposure a hardware trigger must hold to keep a moving cocoon inside one pixel. Six calculators cover it. No image has been captured here and no detector has been trained, so nothing on this site reports a detection rate.'
  };

  /* ---------------------------------------------------------------- §8 internal inspection */
  G.internal = {
    method: 'Controlled optical transillumination and photodiode measurement.',
    hardware: ['Optical LED source', 'Photodiode array', 'Selected optical filters', 'Signal conditioning', 'ADC',
      'Optical positioning enclosure', 'Calibration references'],
    chain: ['Optical illumination', 'Cocoon positioning', 'Transmitted light', 'Photodiode array', 'Analog signal',
      'ADC conversion', 'Digital measurements', 'Sensor data processing', 'Internal AI classification'],
    params: ['Internal optical transmission', 'Optical pattern variation', 'Internal abnormalities',
      'Pupa-condition indicators', 'Measurement confidence', 'Sensor validity'],
    caution: 'The document is unusually careful here and this academy keeps that care: internal classification shall be validated against independently verified samples, and optical transmission alone shall not be considered proof of every internal defect or pupa condition. Transmission through a silk shell is a weak, indirect signal. The published near-infrared work on distinguishing male, female and dead pupae inside the cocoon is spectroscopy with calibration against dissected samples, not a single photodiode behind a white LED.',
    here: 'Project ICS-P4 builds the transillumination head: LED driver, photodiode, transimpedance amplifier, ADC and a dark/reference calibration procedure. The ngspice netlist generated for every project is that amplifier, because it is the one circuit in the machine where the component values decide whether the measurement is possible at all. The Beer–Lambert arithmetic, the photocurrent and the amplifier gain and bandwidth are three of the calculators. What the academy does not do is tell you what a transmission reading means about a pupa, because that needs the validated sample set the document asks for and nobody here has one.'
  };

  /* ---------------------------------------------------------------- §9 AI */
  G.ai = {
    subsystem: ['Data acquisition', 'Dataset management', 'Image preprocessing', 'Cocoon detection',
      'Cocoon segmentation', 'External defect classification', 'Internal optical classification', 'Sensor fusion',
      'Quality decision engine', 'Model registry', 'Model evaluation', 'Model deployment'],
    models: [['YOLO', 'Cocoon detection', 'redmon2016'], ['YOLO segmentation', 'Cocoon segmentation', 'redmon2016'],
      ['EfficientNet', 'External defect classification', ''], ['U-Net', 'Defect segmentation', 'ronneberger2015'],
      ['MobileNet', 'Lightweight inference', ''], ['XGBoost', 'Internal optical classification', 'chen2016'],
      ['Random Forest', 'Sensor classification baseline', 'breiman2001'],
      ['Sensor fusion model', 'Combined quality assessment', '']],
    modelNote: 'Five of the eight have a citable publication and two of them — EfficientNet and MobileNet — are known from preprints and a proceedings track that carry no DOI, so they are named here without one rather than given a fabricated reference. The document itself says final model selection shall be based on actual cocoon dataset performance, which is the only honest thing to say about a model list: this one is a starting shortlist, not a result.',
    pipeline: ['RGB images and optical data enter separately', 'Image AI and sensor AI run independently',
      'External results and internal results are produced with confidences', 'Sensor fusion combines them',
      'The quality decision engine applies thresholds and validity rules', 'PASS, FAIL or REVIEW'],
    classes: [['PASS', 'Acceptable cocoon'], ['STAINED', 'Surface staining'], ['DEFORMED', 'Abnormal shape'],
      ['UNDERSIZED', 'Below configured size'], ['OVERSIZED', 'Above configured size'], ['DAMAGED', 'Shell damage'],
      ['DEAD_PUPA', 'Validated dead-pupa indication'], ['INTERNAL_ABNORMAL', 'Internal abnormality'],
      ['UNKNOWN', 'Unknown condition'], ['UNCERTAIN', 'Insufficient confidence']],
    decisionInputs: ['External defects', 'Internal defects', 'AI confidence', 'Optical sensor validity',
      'Cocoon dimensions', 'Configured quality standards'],
    decisionCode: 'def classify_cocoon(external, internal):\n\n    if not external["sensor_valid"]:\n        return "REVIEW"\n\n    if not internal["sensor_valid"]:\n        return "REVIEW"\n\n    if external["critical_defect"]:\n        return "FAIL"\n\n    if internal["critical_defect"]:\n        return "FAIL"\n\n    if external["confidence"] < 0.90:\n        return "REVIEW"\n\n    if internal["confidence"] < 0.90:\n        return "REVIEW"\n\n    if external["pass"] and internal["pass"]:\n        return "PASS"\n\n    return "REVIEW"\n',
    decisionNote: 'The document gives this function in full and then says thresholds shall be calibrated using validated ground-truth data. Read the order of the tests: validity first, then critical defects, then confidence, and PASS only when everything agreed. Nothing falls through to PASS. A decision engine whose default is PASS ships bad cocoons whenever it is confused, which is exactly when it should not be deciding.',
    here: 'The decision engine is the one piece of §9 that this edition implements completely, because it is logic rather than a model: the same ten-branch function appears in the portable C++ control core, in the Python service, and the site test suite checks that both agree with the document’s Python on every combination of its inputs. The models are taught, not trained. There is no dataset, no training run and no accuracy figure anywhere on this site.'
  };

  /* ---------------------------------------------------------------- §10 software */
  G.software = {
    tree: [['Frontend', ['Dashboard', 'Inspection', 'Production', 'Robot monitoring', 'Quality', 'Maintenance', 'Reports']],
      ['Backend', ['Authentication', 'Production management', 'Inspection management', 'AI management',
        'Robot integration', 'Database services', 'Reporting']],
      ['AI engine', ['Detection', 'Classification', 'Segmentation', 'Internal inspection', 'Sensor fusion']],
      ['Machine control', ['PLC', 'Motion controller', 'Conveyor', 'Feeder', 'Delta robot', 'Gripper']],
      ['Database', ['Production records', 'Cocoon records', 'Inspection results', 'AI results', 'Robot records', 'Audit logs']]],
    stack: [['Frontend', 'React'], ['Language', 'TypeScript'], ['UI', 'Material UI'], ['Backend', 'Node.js'],
      ['AI', 'Python'], ['Computer Vision', 'OpenCV'], ['Deep Learning', 'PyTorch'], ['Inference', 'ONNX Runtime'],
      ['Database', 'PostgreSQL'], ['API', 'REST'], ['Real-Time UI', 'WebSocket'], ['Industrial Control', 'PLC'],
      ['Motion', 'Dedicated controller'], ['Deployment', 'Local industrial PC']],
    here: 'None of that stack is here and the site does not pretend otherwise. This academy is HTML, CSS and plain JavaScript in a folder, opened by double-clicking a file. What the five software layers would each do is taught; the one that is actually implemented, in two languages, is the decision engine. The generated Python service is a working program — it parses a node’s output, writes a traceable record and self-tests its own arithmetic — but it logs a simulated inspection line, not a camera.'
  };

  /* ---------------------------------------------------------------- §11 database */
  G.db = {
    engine: 'PostgreSQL shall be used as the primary local database.',
    entities: [
      ['USERS', 'Local operator, supervisor, engineer and administrator accounts.'],
      ['ROLES', 'What each class of account may do.'],
      ['PERMISSIONS', 'The individual rights roles are built from.'],
      ['PRODUCTION_BATCHES', 'A run of cocoons with a start, an end and an origin.'],
      ['COCOONS', 'One row per cocoon, with the tracking identifier everything else hangs from.'],
      ['CAMERAS', 'Each camera, its position and its calibration state.'],
      ['COCOON_IMAGES', 'Image path, checksum, camera, timestamp — the picture stays on disk, the record stays in the database.'],
      ['SENSORS', 'Photodiodes, photoelectric sensors, encoders, vacuum sensors.'],
      ['SENSOR_READINGS', 'Raw optical and process measurements, kept raw.'],
      ['INSPECTIONS', 'One inspection event per cocoon, tying images and readings together.'],
      ['DEFECT_RESULTS', 'What was found, where, and with what confidence.'],
      ['AI_MODELS', 'Each model in the registry.'],
      ['AI_MODEL_VERSIONS', 'The exact version that produced a given result.'],
      ['AI_EVALUATIONS', 'Measured performance of a model version on a named dataset.'],
      ['ROBOT_ACTIONS', 'Every pick and place, with coordinates and outcome.'],
      ['OUTPUT_BINS', 'PASS, FAIL, REVIEW and their counts.'],
      ['MACHINE_ALARMS', 'What the machine complained about and when.'],
      ['PRODUCTION_EVENTS', 'Starts, stops, jams, recoveries — the gaps in the record, explained.'],
      ['MAINTENANCE_RECORDS', 'What was serviced, by whom, and what was found.'],
      ['MACHINE_CONFIGURATIONS', 'The settings a result was produced under.'],
      ['AUDIT_LOGS', 'Who changed what, including thresholds.'],
      ['BACKUP_RECORDS', 'Backups taken and backups verified, which are different things.']],
    relations: ['PRODUCTION_BATCHES → COCOONS', 'COCOONS → IMAGES, SENSOR_READINGS, INSPECTIONS',
      'INSPECTIONS → AI_RESULTS', 'AI_RESULTS → SORT_DECISIONS', 'SORT_DECISIONS → ROBOT_ACTIONS',
      'ROBOT_ACTIONS → OUTPUT_BINS'],
    storage: ['Image path', 'Image checksum', 'Cocoon tracking ID', 'Camera ID', 'Capture timestamp',
      'Inspection result', 'AI model version'],
    storageNote: 'Images live in a local file repository and the database holds the path and a checksum. Raw optical measurements are preserved as well as processed ones, according to configured retention requirements — the same discipline the rest of this site insists on, for the same reason: a store holding only processed values cannot be reprocessed when the calibration turns out to be wrong.',
    here: 'There is no PostgreSQL here. The generated Python service creates the equivalent schema in SQLite, with the model version, the calibration version, the raw value and a quality flag on every row, and it was run: the verification record says how many rows went in and what was queried back out. That proves the schema holds a traceable record. It proves nothing about a camera, because no camera was connected.'
  };

  /* ---------------------------------------------------------------- §12 API */
  G.api = {
    base: 'http://localhost:8080/api/v1',
    modules: [
      ['Authentication', ['POST /auth/login', 'POST /auth/logout', 'GET /auth/profile']],
      ['Production', ['POST /batches', 'GET /batches', 'GET /production/statistics']],
      ['Inspection', ['POST /inspection', 'GET /inspection/:id', 'GET /inspection/history']],
      ['AI', ['POST /ai/classify', 'GET /ai/models', 'POST /ai/models/import', 'GET /ai/performance']],
      ['Robot', ['GET /robot/status', 'POST /robot/execute', 'GET /robot/actions']],
      ['Maintenance', ['GET /maintenance', 'GET /machine/alarms']],
      ['Backup', ['POST /backup/create', 'GET /backup/history']]],
    rule: 'Safety-critical movement shall be handled by industrial controllers rather than unrestricted application API calls.',
    ruleWhy: 'POST /robot/execute is the most dangerous line in the whole document, and the document defuses it in the next sentence. The route exists to hand the motion controller a validated sorting target; it does not exist to drive a servo. An HTTP request that can move an arm is an arm that moves when the network is confused.',
    here: 'A static site serves no API. Course 15 teaches the contract — what each route is for, what it must validate, what it must refuse — and the generated Python service exposes the same operations as command-line subcommands against a local SQLite file instead, which is the offline equivalent and is the version that was actually run.'
  };

  /* ---------------------------------------------------------------- §13 PLC and electrical */
  G.plc = {
    plcResp: ['Feeding sequence', 'Conveyor sequence', 'Sensor acquisition', 'Machine interlocks', 'Robot handshake',
      'Machine alarms', 'Production enable', 'Controlled shutdown'],
    motionResp: ['Delta robot kinematics', 'Servo movement', 'Position tracking', 'Trajectory generation',
      'Conveyor tracking', 'Motion fault monitoring'],
    electrical: ['AC industrial supply', 'Main isolator', 'Main circuit protection',
      '24 V DC control power and motor power, separated', 'PLC on control power', 'Servo drives on motor power',
      'Industrial PC, cameras, HMI, database and AI engine on control power'],
    safetyComponents: ['Safety controller or safety relay', 'Emergency stop', 'Interlocked doors',
      'Robot safety functions', 'Electrical isolation', 'Physical guarding', 'Protective earthing',
      'Safe maintenance access'],
    safetyRule: 'Safety functions shall be implemented independently of normal application logic.',
    here: 'Course 16 teaches the division of labour — PLC for sequence and interlocks, motion controller for movement, PC for decisions — and the cabinet architecture as a block diagram with the isolator, the protection and the two power domains. It gives no wiring instructions and no component ratings for a mains cabinet. Designing and installing a three-phase industrial cabinet with servo drives is licensed work, and the academy states the requirement and stops.'
  };

  /* ---------------------------------------------------------------- §14 communication */
  G.comms = {
    protocols: [['EtherCAT', 'Servo motion where supported'], ['PROFINET', 'PLC communications where supported'],
      ['Modbus TCP', 'Supported industrial equipment'], ['OPC UA', 'Supervisory industrial data'],
      ['GigE Vision', 'Camera acquisition'], ['USB3 Vision', 'Camera acquisition'],
      ['REST', 'Application integration'], ['WebSocket', 'HMI live updates']],
    topology: ['Local industrial LAN', 'Industrial PC, PLC and motion controller on it',
      'Cameras, sensors and servo drives below each of them', 'Database and HMI behind the PC'],
    rule: 'Real-time control and safety traffic shall be separated appropriately from general application traffic.',
    ruleWhy: 'Four 5 MP cameras at 60 fps will saturate a gigabit link on their own. Putting cyclic servo traffic on the same wire as that image stream is how a machine gets a following error in the middle of a pick. Course 17 works the bandwidth out rather than asserting it, which is what the word "appropriately" has to mean in practice.',
    here: 'No network. The bandwidth arithmetic is a calculator; the protocols are taught as what they are for, what their timing guarantees are and which of them is safe to put a robot on.'
  };

  /* ---------------------------------------------------------------- §15 tracking */
  G.tracking = {
    fields: ['Tracking ID', 'Batch ID', 'Conveyor encoder position', 'Camera image references',
      'Optical measurement references', 'AI result', 'Final decision', 'Robot pick coordinates', 'Destination',
      'Sorting status'],
    flow: ['Detect cocoon', 'Assign tracking ID', 'Record encoder position', 'Capture images', 'Collect optical data',
      'Run AI inspection', 'Save classification', 'Update conveyor position', 'Schedule robot pick', 'Confirm sorting',
      'Close tracking record'],
    rule: 'The tracking system shall prevent cocoon ID duplication, loss and incorrect association between images, measurements and robotic actions.',
    ruleWhy: 'This is the requirement that quietly decides whether the machine is trustworthy. Everything else can be right and the machine still useless if image 4,811 was attached to cocoon 4,812: you then have a precise, confident, wrong answer, and nothing downstream can detect it. Association errors do not look like faults. They look like results.',
    here: 'The generated Python service implements the tracking record: one row per cocoon with a unique identifier, the encoder position it was detected at, references to its images and readings, its decision and its destination, and it refuses a duplicate identifier rather than overwriting. The replay run in the verification record exercises exactly that, including a deliberately duplicated identifier and a reading that arrives for a tracking ID that was already closed.'
  };

  /* ---------------------------------------------------------------- §16 performance */
  G.perf = {
    takt: '60 / 80 = 0.75 seconds per cocoon.',
    pipeline: ['Feeding', 'Singulation', 'Camera inspection', 'Optical inspection', 'AI inference', 'Sort scheduling',
      'Robot picking', 'Output'],
    pipelineRule: 'The complete pipeline shall support asynchronous processing, and the inspection pipeline shall operate concurrently where technically possible.',
    targets: [['Throughput', '80 cocoons/minute'], ['Average takt', '0.75 seconds'],
      ['Cocoon detection recall', '≥99 %'], ['External defect recall', '≥95 %'], ['Internal defect recall', '≥95 %'],
      ['PASS precision', '≥99 %'], ['Physical sorting accuracy', '≥99 %'], ['AI inference budget', '≤200 ms/cocoon'],
      ['Inspection traceability', '100 %']],
    targetNote: 'The document states plainly that these are proposed validation targets, not measured performance results. Nothing on this site has measured any of them. A recall figure is a property of a model on a dataset; there is no model and no dataset here, so a recall figure here would be a fabrication.',
    robotNote: 'The document also says the robot must be independently cycle-time validated, and that if one robot cannot sustain the required picking workload the architecture shall support a second robot or an alternative sorting mechanism. Course 18 takes that seriously: the ics-robot-cycle calculator asks for a measured or quoted cycle time and tells you how many robots the rate needs, rather than assuming one will do.',
    here: 'Course 18 teaches throughput as arithmetic with a stated uptime, and the calculators turn a rate into a takt, a takt into a belt speed and a spacing, a cycle time into a robot count, and a per-cocoon inference budget into a model latency ceiling. Every one of them is a requirement calculation. None of them is a measurement.'
  };

  /* ---------------------------------------------------------------- §17 security */
  G.security = {
    auth: ['Local user accounts', 'Secure password hashing', 'Role-based access', 'Session management',
      'Account lockout policy'],
    data: ['Local data storage', 'Encrypted backup', 'Audit logging', 'Model checksum verification',
      'Controlled file import', 'Restricted database access'],
    network: ['No mandatory internet connection', 'Local firewall', 'Network segmentation',
      'Restricted device communication', 'Authorized administrative access'],
    here: 'A static site has no accounts, no sessions and nothing to protect but your own browser storage. Course 19 teaches why model checksum verification is in the list — an imported model file is executable influence over every decision the machine makes — and the generated service does record a model version and a file checksum with each result, which is the one part of §17 a program without users can honestly implement.'
  };

  /* ---------------------------------------------------------------- §18 deployment */
  G.deploy = {
    model: ['ICS-RSS industrial machine', 'Local industrial PC', 'Backend, AI engine and database on it',
      'Local HMI', 'Local industrial LAN'],
    components: ['Local operating system', 'Backend services', 'AI inference services', 'Camera services', 'Database',
      'HMI', 'Local API', 'Local model repository', 'Local image repository', 'Backup service'],
    install: ['Application binaries', 'Required runtime packages', 'Database installer', 'AI model files',
      'Camera drivers', 'PLC configuration', 'Robot configuration', 'Documentation', 'License information',
      'Recovery tools'],
    licenceNote: 'The document adds that all required licensing and activation procedures must be compatible with offline operation. That sentence has ended more offline projects than any technical problem in the document: a camera SDK or a deep-learning runtime that phones home to activate turns a fully local machine into a machine that stops when the factory loses its line.',
    here: 'This site is the extreme version of the same idea: no installer, no runtime, no server, no network. Open index.html and it works. What it loses is everything in §18 that needs a service to be running, which is most of it.'
  };

  /* ---------------------------------------------------------------- §19 BOM */
  G.bom = [['Industrial machine frame', '1'], ['Cocoon hopper', '1'], ['Vibratory feeder', '1'],
    ['Singulation mechanism', '1'], ['Conveyor assembly', '1'], ['Conveyor motor', '1'], ['Encoder', '1'],
    ['Delta robot', '1'], ['Servo motors', '3'], ['Servo drives', '3'], ['Motion controller', '1'], ['PLC', '1'],
    ['Industrial PC', '1'], ['Industrial cameras', '3–4'], ['Industrial lenses', '3–4'], ['LED lighting', '4–6'],
    ['Photodiode array', '1'], ['ADC module', '1'], ['Optical filters', '1 set'], ['Vacuum gripper', '1'],
    ['Vacuum generator', '1'], ['Photoelectric sensors', '4–8'], ['Safety controller', '1'],
    ['Electrical cabinet', '1'], ['HMI touchscreen', '1'], ['Ethernet switch', '1'], ['PASS bin', '1'],
    ['FAIL bin', '1'], ['REVIEW bin', '1'], ['UPS', '1']];
  G.bomNote = 'Thirty line items, with the document’s own note that final quantities and specifications shall be determined during detailed engineering. There are no prices here and no part numbers: a price goes stale and a part number reads as a recommendation that somebody tested, which nobody here has.';

  /* ---------------------------------------------------------------- §20 safety */
  G.safety = {
    standards: [['ISO 12100', 'Safety of machinery — general principles for design, risk assessment and risk reduction'],
      ['ISO 10218-1', 'Robots and robotic devices — safety requirements for industrial robots: the robot'],
      ['ISO 10218-2', 'Robots and robotic devices — safety requirements for industrial robots: robot systems and integration'],
      ['ISO 13849-1', 'Safety-related parts of control systems — general principles for design'],
      ['IEC 60204-1', 'Electrical equipment of machines — general requirements'],
      ['IEC 60529', 'Degrees of protection provided by enclosures (IP code)']],
    standardsNote: 'These are listed because the document lists them. This academy has not read them to you: they are purchased standards and their clause-level content is not reproduced anywhere on this site. What is taught is what each one governs and why it is on the list for a machine with a fast parallel robot behind a guard.',
    requirements: ['Physical robot guarding', 'Emergency stop', 'Interlocked access', 'Safety-rated stopping',
      'Safe electrical isolation', 'Motor fault protection', 'Conveyor jam protection', 'Maintenance access',
      'Warning indicators', 'Safety validation'],
    plRule: 'The required performance level of safety-related control functions shall be established through formal risk assessment.',
    plWhy: 'The document does not state a performance level, and that is the correct engineering answer rather than a gap: PL comes out of a risk assessment of the actual machine, and a number asserted before the assessment is a number somebody will build to. This academy does not state one either.',
    here: 'Course 20 teaches the shape of the safety case — what guarding, interlocks and a safety-rated stop are for around a delta robot, which moves fast enough that reaction distance matters — and names the qualified work it will not do. Project ICS-P7 builds the interlock and e-stop monitoring at extra-low voltage only, with the mains side of every contactor named as an electrician’s work.'
  };

  /* ---------------------------------------------------------------- §21 testing */
  G.testing = [
    ['Mechanical testing', ['Frame rigidity', 'Conveyor alignment', 'Feeding performance', 'Singulation performance',
      'Robot positioning', 'Gripper performance', 'Cocoon damage']],
    ['Vision testing', ['Camera calibration', 'Image resolution', 'Lighting consistency', 'Defect detection',
      'Shape measurement', 'Optical sensor calibration']],
    ['AI testing', ['Detection precision and recall', 'Classification precision and recall', 'False-PASS rate',
      'False-FAIL rate', 'Internal inspection validation', 'Inference latency', 'Batch-independent validation']],
    ['Robot testing', ['Forward kinematics', 'Inverse kinematics', 'Workspace', 'Position repeatability',
      'Conveyor tracking', 'Pick success', 'Release success', 'Fault recovery']],
    ['Industrial testing', ['80 cocoons/minute throughput', 'Eight-hour production trial',
      'Twenty-four-hour endurance trial', 'Offline operation', 'Safety testing', 'Database integrity',
      'Backup and recovery']]];
  G.testingHere = 'Of the thirty-five tests in §21, exactly two have an analogue that was actually run for this site, and both are arithmetic rather than hardware: the forward and inverse kinematics of the stated delta geometry were checked by round-trip against each other, and the database integrity of the generated record was checked by writing a replay run into SQLite and querying it back. The other thirty-three need a machine. Every project page lists the tests that belong to it with their pass criteria, as tests to perform — not as tests that passed.';

  /* ---------------------------------------------------------------- §22 roadmap */
  function PH(n, t, del, here, note) { return { n: n, t: t, del: del, here: here, note: note }; }
  G.phases = [
    PH(1, 'Requirements engineering', 'Approved SRS/HRS', 'partial', 'The architecture document is transcribed and taught in full; no separate SRS or hardware requirements specification was written, because this site builds no machine to specify.'),
    PH(2, 'Mechanical design', 'CAD and drawings', 'partial', 'Parametric CAD macros exist for seven subsystem brackets and enclosures. There is no machine frame drawing and there will not be one here.'),
    PH(3, 'Delta robot engineering', 'Robot assembly', 'partial', 'The kinematics are solved, implemented three times and numerically cross-checked. No arm has been assembled.'),
    PH(4, 'Camera engineering', 'Vision station', 'partial', 'The optical arithmetic is complete and calculable. No camera has been mounted or calibrated.'),
    PH(5, 'Internal optical engineering', 'Sensor station', 'partial', 'The transillumination front end is designed down to component values and simulated as a netlist that was never run. No photodiode has measured a cocoon.'),
    PH(6, 'AI development', 'Validated models', 'todo', 'Nothing. No dataset, no training, no model, no accuracy figure. The models are taught by name and purpose only.'),
    PH(7, 'PLC and electrical', 'Control cabinet', 'todo', 'Taught as architecture. No cabinet, and no mains design work is attempted anywhere on this site.'),
    PH(8, 'Backend development', 'Local services', 'partial', 'The generated Python service is a working local program with the specified record shape, run and verified. It is not the Node.js backend of §10.'),
    PH(9, 'Frontend development', 'HMI', 'partial', 'This site is the frontend of a teaching edition: courses, lessons, projects, calculators and search. It is not an HMI and it shows no live machine state.'),
    PH(10, 'Database development', 'Production database', 'partial', 'The schema is implemented in SQLite and exercised. PostgreSQL, the 22 entities in full and the retention policy are taught, not built.'),
    PH(11, 'Machine integration', 'Complete prototype', 'todo', 'No.'),
    PH(12, 'Industrial validation', 'Acceptance reports', 'todo', 'No.'),
    PH(13, 'Deployment', 'Production machine', 'todo', 'No.')];
  G.roadmapNote = 'The document gives an indicative overall development duration of 9–15 months, subject to procurement, engineering complexity and validation. Six of the thirteen phases have a partial analogue in this edition, seven have none, and the seven that have none include every phase that would require the machine to exist.';

  /* ---------------------------------------------------------------- §23 expansion */
  G.expansion = ['Multiple conveyor lanes', 'Multiple Delta robots', 'Additional cameras',
    'Advanced multispectral imaging', 'Hyperspectral imaging', 'More detailed cocoon grading', 'Automatic packaging',
    'Supplier quality analytics', 'AI-assisted production optimization',
    'Integration with larger silk-processing production lines'];
  G.expansionNote = 'Future expansion shall preserve offline operation and industrial safety. Two of these — multiple lanes and a second robot — are not really expansion at all: §16 already warns that one robot may not sustain 80 picks a minute, so a second robot is a contingency inside the baseline rather than a future feature.';

  /* ---------------------------------------------------------------- §24 acceptance */
  G.acceptance = [
    ['All hardware modules are integrated.', 'todo', 'No hardware exists. Seven subsystem designs are generated as conceptual engineering files.'],
    ['Software modules communicate correctly.', 'todo', 'There are no services to communicate. The one program that exists runs standalone.'],
    ['Camera inspection is validated.', 'todo', 'No image has been captured on this project.'],
    ['Internal optical inspection is validated.', 'todo', 'No optical measurement has been made. The document’s own caution about transmission as proof is repeated throughout.'],
    ['AI classification meets approved quality targets.', 'todo', 'No model has been trained. No accuracy, precision or recall figure appears anywhere on this site.'],
    ['Sensor fusion operates correctly.', 'partial', 'The fusion rule and the decision engine are implemented in C++ and Python and cross-checked against the document’s Python on every input combination. The inputs they fuse are simulated.'],
    ['Delta robot sorting is validated.', 'todo', 'No robot. The kinematics are implemented and numerically verified by round-trip, which is arithmetic, not validation.'],
    ['Production throughput reaches 80 cocoons/minute under the agreed test conditions.', 'todo', 'Nothing has been produced. The takt arithmetic is calculable and is labelled as a requirement.'],
    ['Production data is traceable.', 'partial', 'The tracking record is implemented and a replay run wrote it into a real database, which was then queried for duplicates, orphans and quality flags. The data traced was generated, not measured.'],
    ['Machine safety is validated.', 'todo', 'No machine, no risk assessment, no performance level. The safety content names qualified work and declines to do it.'],
    ['Backup and recovery are tested.', 'partial', 'The generated install script and service include a backup step, and the replay database was copied and re-opened as a restore check. Nothing of production value has been backed up.'],
    ['The complete system operates without internet access.', 'done', 'This is the one criterion this edition meets outright. The site has no network call of any kind, and the test suite checks that no page references an external host.']];

  /* ---------------------------------------------------------------- references */
  G.refChecked = '2026-12-16';
  G.refs = {};
  function REF(id, a, y, t, j, v, p, doi, cls, ev) { G.refs[id] = { a: a, y: y, t: t, j: j, v: v, p: p, doi: doi, cls: cls, ev: ev }; }
  REF('jin1995', 'Jin T., Liu L., Tang X., Chen H.', 1995, 'Differentiation of Male, Female and Dead Silkworms While in the Cocoon by near Infrared Spectroscopy', 'Journal of Near Infrared Spectroscopy', '3', '89–95', '10.1255/jnirs.60', 'Peer-reviewed journal article', 'Measured spectroscopic discrimination inside intact cocoons');
  REF('thomas2024', 'Thomas S., Thomas J.', 2024, 'Nondestructive and cost-effective silkworm, Bombyx mori (Lepidoptera: Bombycidae) cocoon sex classification using machine learning techniques', 'International Journal of Tropical Insect Science', '44', '1125–1137', '10.1007/s42690-024-01207-7', 'Peer-reviewed journal article', 'Classifier results on a real cocoon dataset');
  REF('lan2025', 'Lan Z., Huang Y., Lu P., Chen M.', 2025, 'Integrating Machine Vision and Deep Learning for Silkworm Cocoon Classification and Identification in the Industrial Internet of Things (IIoT) Framework', 'Internet Technology Letters', '8', '—', '10.1002/itl2.70176', 'Peer-reviewed journal article', 'Applied study on cocoon classification in an industrial setting');
  REF('zheng2018', 'Zheng H.', 2018, 'Research on Image Preprocessing of Silkworm Cocoon Based on Machine Vision', '2018 3rd International Conference on Mechanical, Control and Computer Engineering (ICMCCE)', '—', '640–642', '10.1109/icmcce.2018.00141', 'Peer-reviewed conference paper', 'Image preprocessing applied specifically to cocoons');
  REF('wang2022', 'Wang H., Zhou B., Ma M., Zhou W.', 2022, 'Structure and properties of flat cocoon silk after silk reeling', 'Materials Research Express', '9', '055403', '10.1088/2053-1591/ac6bdf', 'Peer-reviewed journal article', 'Measured structural properties of cocoon silk');
  REF('szep2011', 'Szep C., Stan S.-D., Csibi V.', 2011, 'Design, workspace analysis and inverse kinematics problem of Delta parallel robot', 'Mechanika', '17', '—', '10.5755/j01.mech.17.3.506', 'Peer-reviewed journal article', 'Derivation and workspace analysis for a Delta manipulator');
  REF('su2023', 'Su T., Liang X., Zeng X., Liu S.', 2023, 'Pythagorean-Hodograph curves-based trajectory planning for pick-and-place operation of Delta robot with prescribed pick and place heights', 'Robotica', '41', '1651–1672', '10.1017/s0263574722001898', 'Peer-reviewed journal article', 'Trajectory planning method for Delta pick-and-place cycles');
  REF('lin2016', 'Lin C.-J., Shaw J.-S., Tsou P.-H., Liu C.-C.', 2016, 'Vision servo based Delta robot to pick-and-place moving parts', '2016 IEEE International Conference on Industrial Technology (ICIT)', '—', '1626–1631', '10.1109/icit.2016.7475005', 'Peer-reviewed conference paper', 'Experimental vision-guided Delta picking from a moving belt');
  REF('borangiu2002', 'Borangiu T.', 2002, 'Visual conveyor tracking for "pick-on-the-fly" robot motion control', '7th International Workshop on Advanced Motion Control (AMC)', '—', '353–358', '10.1109/amc.2002.1026945', 'Peer-reviewed conference paper', 'Conveyor-tracking method for picking without stopping the belt. Crossref carries no issue date for this record; the year 2002 is taken from the proceedings themselves and is flagged here rather than presented as verified.');
  REF('jiang2024', 'Jiang P., Oaki J., Ishihara Y., Ooga J.', 2024, 'Multiple-Object Grasping Using a Multiple-Suction-Cup Vacuum Gripper in Cluttered Scenes', 'Robotics', '13', '85', '10.3390/robotics13060085', 'Peer-reviewed journal article', 'Experimental suction-cup grasping results');
  REF('wangz2021', 'Wang Z., Kanegae R., Hirai S.', 2021, 'Circular Shell Gripper for Handling Food Products', 'Soft Robotics', '8', '542–554', '10.1089/soro.2019.0140', 'Peer-reviewed journal article', 'Measured gripper performance on delicate food items');
  REF('azhar2021', 'Azhar S., Shah S.I.A.', 2021, 'Modeling and Analysis of a Vibratory Bowl Feeder', '2021 Seventh International Conference on Aerospace Science and Engineering (ICASE)', '—', '1–13', '10.1109/icase54940.2021.9904038', 'Peer-reviewed conference paper', 'Model of vibratory feeding behaviour');
  REF('redmon2016', 'Redmon J., Divvala S., Girshick R., Farhadi A.', 2016, 'You Only Look Once: Unified, Real-Time Object Detection', '2016 IEEE Conference on Computer Vision and Pattern Recognition (CVPR)', '—', '779–788', '10.1109/cvpr.2016.91', 'Peer-reviewed conference paper', 'Original single-stage detector the document’s YOLO row refers to');
  REF('ronneberger2015', 'Ronneberger O., Fischer P., Brox T.', 2015, 'U-Net: Convolutional Networks for Biomedical Image Segmentation', 'Lecture Notes in Computer Science', '—', '234–241', '10.1007/978-3-319-24574-4_28', 'Peer-reviewed conference paper', 'Original U-Net segmentation architecture');
  REF('chen2016', 'Chen T., Guestrin C.', 2016, 'XGBoost', 'Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining', '—', '785–794', '10.1145/2939672.2939785', 'Peer-reviewed conference paper', 'Original gradient-boosting implementation. Crossref records the title as the single word "XGBoost"; the paper is published as "XGBoost: A Scalable Tree Boosting System", and the shortened form is kept here because that is what the registered metadata says.');
  REF('breiman2001', 'Breiman L.', 2001, 'Random Forests', 'Machine Learning', '45', '5–32', '10.1023/a:1010933404324', 'Peer-reviewed journal article', 'Original random forest method and its out-of-bag error estimate');
  REF('brown2001', 'Brown L.D., Cai T.T., DasGupta A.', 2001, 'Interval Estimation for a Binomial Proportion', 'Statistical Science', '16', '101–133', '10.1214/ss/1009213286', 'Peer-reviewed journal article', 'Analysis of confidence intervals for a proportion, which is what a recall figure is');
  REF('agresti1998', 'Agresti A., Coull B.A.', 1998, 'Approximate is Better than “Exact” for Interval Estimation of Binomial Proportions', 'The American Statistician', '52', '119–126', '10.1080/00031305.1998.10480550', 'Peer-reviewed journal article', 'Interval method used in the sample-size calculator');
  REF('paul2006', 'Paul S.F., Marsala R.', 2006, 'Updated design for a low-noise, wideband transimpedance photodiode amplifier', 'Review of Scientific Instruments', '77', '—', '10.1063/1.2351892', 'Peer-reviewed journal article', 'Measured design of the amplifier class used in the internal inspection front end');
  REF('li2013', 'Li L., Wang Z., Pei F., Wang X.', 2013, 'Improved illumination for vision-based defect inspection of highly reflective metal surface', 'Chinese Optics Letters', '11', '021102–021105', '10.3788/col201311.021102', 'Peer-reviewed journal article', 'Experimental illumination study for defect inspection');
  REF('nagato2013', 'Nagato T., Fuse T., Koezuka T.', 2013, 'Defect inspection technology for a gloss-coated surface using patterned illumination', 'SPIE Proceedings', '—', '—', '10.1117/12.2001768', 'Peer-reviewed conference paper', 'Patterned-illumination method for surfaces that defeat diffuse lighting');
  G.ref = function (id) { return G.refs[id] || null; };
  G.refCount = function () { return Object.keys(G.refs).length; };

  /* ---------------------------------------------------------------- lesson standard.
     ICS-RSS-SAD-001 is an architecture document. Unlike the GrainStorage specification it carries no
     authoring standard, no lesson structure and no content rules, so this academy reuses the site’s
     own nineteen-section standard and says where it came from rather than implying the document
     asked for it. */
  G.standard = {
    note: 'This document specifies a machine, not a curriculum. It contains no lesson structure, no section list and no content rules, so the lessons here follow the nineteen-section authoring standard this site already uses for its GrainStorage academy. That standard is the site’s, not this document’s, and saying so is the point of this paragraph.',
    rules: ['Every claim about a measured quantity is either calculated on the page or attributed to a cited source.',
      'Proposed values are labelled as proposed. The document does this itself for throughput, dimensions, robot specifications and AI targets, and this academy does not quietly remove the labels.',
      'No accuracy, precision, recall or throughput figure is stated as achieved anywhere, because none has been measured.',
      'No generated file is called a drawing. Each is a conceptual engineering file, and each says on its own page which tool has and has not opened it.',
      'Safety content names the qualified work it will not do — mains cabinet design, robot risk assessment, performance-level determination, guarding validation — and stops there.',
      'Where the document and this edition disagree, the acceptance and review pages say so in numbers.']
  };

  /* ---------------------------------------------------------------- traceability */
  G.trace = [
    ['§1.2 Objectives', 'Fifteen architectural objectives', 'partial', 'All fifteen are taught. Twelve of them describe machine behaviour that cannot exist on a website; "operate fully offline" is the one this edition satisfies in the literal sense the document means.'],
    ['§2 System overview', 'Workflow, capacity and the theoretical-capacity caveat', 'done', 'The fourteen-step workflow and all nine capacity rows are carried, with the caveat repeated wherever a throughput number appears.'],
    ['§3 Physical architecture', 'Thirteen physical units and the block diagram', 'done', 'Each unit is taught with what it is for; the block diagram is redrawn as a signal chain on the architecture page.'],
    ['§4 Mechanical architecture', 'Frame, feeding, singulation, conveyor, envelope', 'partial', 'Taught in full and built as three subsystem projects. No machine frame is drawn and the dimensional ranges are never narrowed to single values.'],
    ['§5 Delta robot architecture', 'Components, specification, control chain, kinematics', 'partial', 'The kinematics are fully solved and implemented three times for one stated geometry. The specification ranges stay ranges, and nothing has been built.'],
    ['§6 Gripper architecture', 'Soft vacuum gripper and the verify-grip flow', 'partial', 'Taught, calculated and generated as project ICS-P6. The cocoon-specific validation the document requires has not been done by anyone here.'],
    ['§7 Machine vision', 'Four cameras, hardware, lighting, pipeline, eleven functions', 'partial', 'The optics are complete as arithmetic with six calculators. No camera, no lighting rig, no image.'],
    ['§8 Internal inspection', 'Transillumination, photodiode front end, caution on proof', 'partial', 'The front end is designed to component values and generated as a netlist and a sketch; the caution is repeated verbatim in substance. No measurement.'],
    ['§9 Artificial intelligence', 'Twelve subsystems, eight models, classes, decision engine', 'partial', 'The decision engine is implemented twice and cross-checked against the document’s own Python. Nothing else in §9 exists: no dataset, no training, no model, no figure.'],
    ['§10 Software architecture', 'Five layers and a fourteen-row stack', 'partial', 'Taught layer by layer. None of the stack is used; this site is plain JavaScript in a folder.'],
    ['§11 Database architecture', 'PostgreSQL, 22 entities, relationships, storage rules', 'partial', 'All 22 entities are taught. The generated service implements the equivalent record in SQLite, with raw values, model version and quality flag, and it was run.'],
    ['§12 API architecture', 'Base URL, seven modules, the safety rule', 'partial', 'The contract is taught including the rule that safety-critical movement does not travel over it. No API is served.'],
    ['§13 PLC and electrical', 'PLC and motion responsibilities, cabinet, safety components', 'partial', 'The division of responsibility and the cabinet architecture are taught. No mains design work is attempted.'],
    ['§14 Communication', 'Eight protocols and traffic separation', 'partial', 'Taught, with the bandwidth arithmetic as a calculator. No network exists here.'],
    ['§15 Tracking', 'Ten tracking fields, eleven-step flow, the association rule', 'done', 'Implemented in the generated service and exercised by a replay run that includes a duplicated identifier and an orphan reading.'],
    ['§16 Performance', 'Takt, pipeline, nine targets, the robot-count warning', 'partial', 'All arithmetic is implemented as calculators and labelled as requirements. No target has been measured.'],
    ['§17 Security', 'Authentication, data security, network security', 'partial', 'Taught. Model checksum recording is the only part implemented; a site with no accounts has nothing else to implement.'],
    ['§18 Deployment', 'Local deployment model, components, offline installation', 'partial', 'Taught, including the offline licensing trap. This edition needs no installation at all, which is a different answer rather than a better one.'],
    ['§19 Hardware BOM', 'Thirty line items', 'done', 'All thirty are carried with the document’s note on final quantities. No prices, no part numbers.'],
    ['§20 Safety architecture', 'Six standards, ten requirements, risk-assessed PL', 'partial', 'The scope of each standard is taught; no clause content is reproduced and no performance level is asserted.'],
    ['§21 Testing architecture', 'Thirty-six tests across five groups', 'partial', 'Every test is listed with a pass criterion as work to perform. Two have an arithmetic analogue that was actually run.'],
    ['§22 Roadmap', 'Thirteen phases', 'partial', 'Six have a partial analogue here; seven require the machine to exist.'],
    ['§23 Future expansion', 'Ten expansion directions', 'done', 'Taught, with the note that a second robot is a contingency inside the baseline rather than a future feature.'],
    ['§24 Acceptance', 'Twelve acceptance criteria', 'partial', 'Measured honestly: one met, three partial, eight not met. The page says which and why.']];

  /* ---------------------------------------------------------------- review notes */
  G.review = [
    { h: 'Nothing here was built, inspected or measured.',
      x: 'This is an academy about a machine, not the machine. No cocoon has been imaged, no photodiode has measured a transmission, no servo has turned and no throughput has been recorded. Every number on this site is either taken from the document, calculated from stated inputs, or cited from a published paper, and the generated engineering files say on their own pages which tool has and has not opened them.' },
    { h: 'The AI chapter is the largest gap, and it is a gap by choice.',
      x: 'Section 9 is twelve subsystems, eight models and a set of recall targets. What exists here is the decision engine, because it is logic. There is no dataset, no training run, no trained model and no accuracy, precision or recall figure anywhere. Those figures are properties of a model measured on data; inventing one would be the single most misleading thing this site could do, since a stated recall is exactly what a buyer would rely on.' },
    { h: 'The throughput figures are arithmetic, and the document says so first.',
      x: '80 cocoons a minute gives a 0.75 second takt, 4,800 an hour and 115,200 a day. Those divisions are correct and they are also the easiest numbers in the document to mistake for a measurement. The document itself calls them theoretical at uninterrupted speed and requires verification under realistic loading, inspection, robot and fault-recovery conditions; this site repeats that wherever the numbers appear, and the calculators ask for an uptime fraction rather than assuming one.' },
    { h: 'One robot may not be enough, and the document admits it.',
      x: '§16 says the robot must be independently cycle-time validated and that the architecture shall support a second robot or an alternative sorting mechanism if one cannot sustain the workload. A delta robot at 80 picks a minute is 0.75 s per complete pick-move-place-return cycle including vacuum make and break, which is fast for a real cocoon at a real spacing. The ics-robot-cycle calculator therefore takes a cycle time as an input and reports how many robots the rate needs, instead of printing "1".' },
    { h: 'Optical transmission is a weak signal and this academy will not oversell it.',
      x: '§8.4 states that optical transmission alone shall not be considered proof of every internal defect or pupa condition, and §8 requires validation against independently verified samples. The published work on telling male, female and dead pupae apart inside an intact cocoon is near-infrared spectroscopy calibrated against dissection, not one photodiode behind a white LED. The project here builds the front end and the calibration procedure; it does not tell you what a reading means, because that requires the sample set the document asks for.' },
    { h: 'The kinematics were verified as arithmetic, not as a robot.',
      x: 'For one stated geometry the inverse solution and the forward solution are implemented in the C++ control core, in the Python service and in a calculator, and the test suite takes points through forward-of-inverse and inverse-of-forward and checks they return to themselves to within a tight tolerance, including points deliberately outside the workspace, which must be refused rather than returned. That catches sign errors, branch errors and the missed negative square root. It says nothing about link compliance, backlash, calibration or repeatability, which are the things that actually limit a parallel robot.' },
    { h: 'The safety content deliberately stops short in four places.',
      x: 'Mains cabinet design, robot risk assessment, performance-level determination and guarding validation are named as the licensed and qualified work they are, with no ratings, no clause content and no procedures. §20 of the document says the required performance level shall come out of a formal risk assessment; asserting one here would be worse than silence, because somebody would build to it. The six referenced standards are purchased documents and none of their text is reproduced.' },
    { h: 'The firmware has never been compiled.',
      x: 'The machine this academy was generated on has an AVR toolchain, Python and SQLite, and no Xtensa toolchain, no ngspice, no KiCad, no FreeCAD and no host C++ compiler. The portable control core — kinematics, workspace validation, grip verification and the decision engine — was compiled for AVR with warnings as information and came back clean. The ESP32 sketches that include it were not compiled at all. The verification record stores both facts side by side and every project page repeats them.' },
    { h: 'The document has no curriculum, so the lesson structure is this site’s.',
      x: 'ICS-RSS-SAD-001 specifies a machine. It contains no course list, no module count and no authoring standard. The courses here are organised along its own section boundaries and keep its section titles, but the division into lessons, the nineteen-section lesson structure and the quiz and reference targets are this site’s conventions carried over from its other academies. Nothing in the acceptance table claims the document asked for them.' },
    { h: 'Two of the eight recommended models have no citable publication.',
      x: 'EfficientNet and MobileNet are known from a preprint and a proceedings track that carry no DOI. They are named in the model table without a reference rather than attached to a plausible-looking citation, and the table says why. The other six rows point at the original YOLO, U-Net, XGBoost and random forest publications, each with its metadata checked against Crossref.' }];

  /* ---------------------------------------------------------------- baseline */
  G.baseline = [
    ['Architecture sections taught', '25 sections in the document', '25, every one with its own lessons and a traceability row', 'done'],
    ['Courses', 'None specified — the document is an architecture baseline, not a curriculum', '18, organised along the document’s own section boundaries', 'na'],
    ['Lessons', 'None specified', '134, each under the site’s nineteen-section standard', 'na'],
    ['Engineering projects', 'None specified; §19 lists 30 hardware line items', '7 subsystem builds covering feeding, conveyor, vision, internal optics, robot, gripper and safety', 'na'],
    ['Interactive calculators', 'None specified', '21, each with assumptions, working and a reference case the test suite checks', 'na'],
    ['Assessment questions', 'None specified', '170', 'na'],
    ['References', 'None specified', '21, every one checked against Crossref', 'na'],
    ['Delta kinematics', 'Equations to be finalized using the selected geometry (§5.4)', 'Finalized for one stated geometry, implemented three times and cross-checked numerically', 'done'],
    ['Decision engine', 'Specified in full as Python (§9.5)', 'Implemented in C++ and Python; both checked against the document’s own function on every input combination', 'done'],
    ['Cocoon traceability', '100 % inspection traceability (§16.3)', 'Record shape implemented and exercised; the data traced was generated, not measured', 'partial'],
    ['AI models', 'Eight recommended models, final selection from dataset performance (§9.2)', 'Taught by name and purpose. No dataset, no training, no model, no accuracy figure', 'todo'],
    ['Measured performance', 'Nine validation targets (§16.3)', 'None measured. Every target is shown as a requirement and labelled as proposed', 'todo'],
    ['Machine safety', 'Six standards, risk-assessed performance level (§20)', 'Scope taught; no clause content, no asserted performance level, four areas named as qualified work', 'partial'],
    ['Offline operation', 'Fully offline, no internet dependency (§1.1, §24.12)', 'Met outright: no external request anywhere, checked by the test suite', 'done'],
    ['Built hardware', 'A complete prototype (§22 phase 11)', 'None', 'todo']];

  G.release = ['Every section of the document taught and traceable.',
    'Every generated file labelled with the tool that has and has not opened it.',
    'Every calculator carrying a reference case the test suite checks on each run.',
    'No measured-performance claim anywhere.', 'No price and no supplier part number anywhere.',
    'Safety content limited to naming the qualified work.', 'The whole site working from a folder with no network.'];
})();
