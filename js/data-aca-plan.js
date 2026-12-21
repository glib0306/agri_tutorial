/* AgroRobot Academy — AgriMaker Academy curriculum plan (ACA-TMP-001 v1.0).
   Section titles and their required contents keep the Tutorial Master Plan's wording.
   The "how" note on each section says how this static edition fills it, and is written for this site. */
(function () {
  'use strict';
  var A = (window.AR.aca = window.AR.aca || {});

  /* ---------------------------------------------------------- the 25-section tutorial structure (TMP §4) */
  function S(id, title, req, how) { return { id: id, title: title, req: req, how: how }; }
  A.sections = [
    S('00', 'Project overview', ['Equipment introduction', 'Agricultural application', 'Problem statement', 'Learning objectives', 'Final expected result', 'Project difficulty', 'Estimated duration', 'Estimated budget', 'Prerequisites'],
      'Generated from the catalog record: purpose, school, development level and the measurement the instrument is for. No cost estimate is printed as a budget, because supplier prices change and a made-up figure in a budget line is a fiction.'),
    S('01', 'Scientific fundamentals', ['Relevant scientific principles', 'Measurement theory', 'Physical or chemical phenomena', 'Mathematical fundamentals', 'Important formulas', 'Measurement units', 'Environmental influences'],
      'Written once per measurement archetype and specialised with the item’s own quantities and units, so every instrument that works on the same physics gives the same explanation.'),
    S('02', 'Equipment requirements', ['Intended application', 'Functional requirements', 'Measurement range', 'Resolution', 'Accuracy target', 'Repeatability', 'Response time', 'Operating environment', 'Power requirements', 'Safety requirements'],
      'A requirements table from the record’s measurement parameters, with every target marked as a design target rather than a measured specification.'),
    S('03', 'Measurement methods', ['Available measurement methods', 'Method comparison', 'Advantages', 'Disadvantages', 'Limitations', 'Cost comparison', 'Recommended method', 'Selection rationale'],
      'The archetype’s method comparison, with the catalog’s stated principle marked as the method this build follows and the reason given.'),
    S('04', 'Component selection', ['Sensor selection', 'Microcontroller selection', 'ADC selection', 'Signal conditioning', 'Display selection', 'Power supply', 'Connectors', 'Cables', 'Enclosure', 'Component datasheets'],
      'Derived from the channel list: each channel kind implies a front end, and the board is chosen from the channel count. The choices are explained rather than listed.'),
    S('05', 'Bill of materials', ['Component name', 'Manufacturer', 'Part number where applicable', 'Quantity', 'Specification', 'Purpose', 'Alternative component', 'Estimated cost', 'Procurement status'],
      'Generated from the same channel list as the firmware and the netlist, so the three cannot disagree. Manufacturer and part number are left for you to fill from your own supplier: naming a part this site has not sourced would be an invention.'),
    S('06', 'Mechanical design', ['Mechanical architecture', 'Dimension calculations', 'Mechanical drawings', 'Enclosure design', 'Probe design', 'Material selection', 'Mounting arrangement', 'Assembly design', 'CAD files', 'Manufacturing instructions'],
      'A part-numbering plan and a parametric FreeCAD macro built from the item’s own dimensions. SolidWorks is one option; the macro runs in FreeCAD, which is free and offline.'),
    S('07', 'Electrical engineering', ['Electrical architecture', 'Circuit diagram', 'Wiring diagram', 'Pin assignment', 'Power calculations', 'Voltage compatibility', 'Current calculations', 'Signal conditioning', 'Electrical protection', 'PCB design'],
      'A KiCad netlist with real components and nets, a wiring table, a pin assignment table and the layout rules, all generated from the channel list.'),
    S('08', 'Embedded system development', ['Microcontroller introduction', 'Development environment', 'GPIO configuration', 'Sensor communication', 'Analog-to-digital conversion', 'Data acquisition', 'Filtering', 'Error detection', 'Display programming', 'Firmware source code'],
      'Complete Arduino firmware using core libraries only, with the drivers written out rather than imported, so nothing has to be downloaded and every step can be read.'),
    S('09', 'Software development', ['Software architecture', 'Programming environment', 'Communication protocol', 'Data processing', 'Database integration', 'User interface', 'Data visualization', 'Data export', 'Software source code'],
      'A Raspberry Pi program using the standard library only: it validates each line, stores every sample in a daily CSV and a SQLite database, and serves a local page and a JSON endpoint.'),
    S('10', 'Communication', ['USB', 'UART', 'I2C', 'SPI', 'RS485', 'Modbus', 'MQTT', 'Local LAN', 'Communication testing'],
      'Only the interfaces this instrument actually uses are required, as the plan allows. Each one is described with its configuration and its verification test, following the interface control document.'),
    S('11', 'Data processing', ['Raw measurement', 'Signal filtering', 'Sensor conversion', 'Temperature compensation', 'Calibration coefficients', 'Measurement validation', 'Error detection', 'Data storage'],
      'The processing chain from raw count to engineering unit, with the calibration coefficients kept outside the firmware and both the raw and the processed value stored, as the interface control document requires.'),
    S('12', 'Simulation', ['Mathematical model', 'Simulation inputs', 'Sensor model', 'Circuit model where supported', 'Expected results', 'Simulation exercises', 'Model limitations', 'Simulation report'],
      'Proteus build steps for running the real firmware against a model of the board, plus a runnable ngspice netlist of the analog front end. Both state their assumptions and their limits.'),
    S('13', 'Assembly', ['Preparation', 'Tools', 'Mechanical assembly', 'Electronic assembly', 'Wiring', 'Firmware installation', 'Software installation', 'Enclosure installation', 'Initial inspection'],
      'A numbered build sequence generated from the parts the design actually has, in the order in which a mistake is cheapest to find.'),
    S('14', 'Initial operation', ['Power-on procedure', 'Connection verification', 'Sensor detection', 'Initial measurement', 'Error checking', 'Functional inspection'],
      'A bring-up procedure that powers the board before any sensor is fitted, checks each supply rail, then adds one channel at a time.'),
    S('15', 'Calibration', ['Calibration theory', 'Reference standards', 'Calibration equipment', 'Calibration environment', 'Calibration points', 'Repeated measurements', 'Calibration model', 'Correction coefficients', 'Calibration report'],
      'The archetype’s calibration procedure, with this item’s reference standards and points, and a record template that keeps the raw readings.'),
    S('16', 'Performance testing', ['Measurement range', 'Accuracy', 'Resolution', 'Repeatability', 'Reproducibility where applicable', 'Response time', 'Drift', 'Environmental effects', 'Power consumption', 'Long-duration operation'],
      'A test plan with an acceptance criterion for every parameter in the requirements table, so a result can pass or fail rather than merely exist.'),
    S('17', 'Validation', ['Reference measurement', 'Independent comparison', 'Acceptance criteria', 'Measurement uncertainty', 'Residual analysis', 'Limitations', 'Validation report'],
      'How to compare against an independent method, what to compute, and what may honestly be claimed afterwards. This site has validated nothing: these are the procedures, and the results columns are empty.'),
    S('18', 'Troubleshooting', ['Sensor failure', 'Incorrect measurement', 'Communication failure', 'Power failure', 'Firmware failure', 'Software failure', 'Calibration failure', 'Mechanical failure', 'Environmental interference'],
      'The archetype’s real failure modes with their causes, plus the failures specific to this item’s channel kinds.'),
    S('19', 'Safety', ['Electrical safety', 'Chemical safety', 'Mechanical safety', 'Biological safety where relevant', 'Environmental hazards', 'Personal protective equipment', 'Emergency procedures'],
      'Generated from what the design actually contains: mains heating, pressure, chemicals, moving parts, lasers and animals each add their own requirements, and nothing is listed that does not apply.'),
    S('20', 'Maintenance', ['Daily inspection', 'Periodic inspection', 'Sensor cleaning', 'Probe maintenance', 'Battery maintenance', 'Firmware maintenance', 'Calibration intervals', 'Spare parts', 'Storage'],
      'A maintenance schedule from the archetype, with calibration intervals taken from how fast that measurement actually drifts.'),
    S('21', 'Manufacturing', ['Production design', 'Component procurement', 'Assembly sequence', 'PCB manufacturing', 'Enclosure production', 'Quality control', 'Manufacturing tests', 'Product labeling', 'Production documentation'],
      'What would change if ten were made instead of one: panelised boards, a jig, a test fixture, a serial number and a record per unit. Proposals, not a production plan.'),
    S('22', 'Advanced development', ['Improved accuracy', 'Better sensor technology', 'Improved enclosure', 'Low-power design', 'Wireless communication', 'AI integration', 'Advanced measurement algorithms', 'Industrialization'],
      'Where this design’s accuracy is actually limited, and what would move it: usually the mechanics or the calibration, rarely a faster processor.'),
    S('23', 'Practical exercises', ['Component identification', 'Wiring exercises', 'Programming exercises', 'Calculation exercises', 'Calibration exercises', 'Troubleshooting exercises', 'Practical construction'],
      'Exercises built from this item: predict a reading, find the fault in a given symptom, work the calibration arithmetic, and check it with the site’s calculators.'),
    S('24', 'Final project documentation', ['Final BOM', 'Mechanical drawings', 'Electrical schematics', 'PCB files', 'Firmware', 'Software', 'Calibration report', 'Testing report', 'Validation report', 'User manual', 'Maintenance manual', 'Final project acceptance report'],
      'The release package: every generated file with its SHA-256 checksum, computed in your browser, plus the documents you have to write yourself and a statement of what is still missing.')
  ];
  A.section = function (id) {
    for (var i = 0; i < A.sections.length; i++) if (A.sections[i].id === String(id)) return A.sections[i];
    return null;
  };

  /* ---------------------------------------------------------- content blocks (TMP §5) */
  A.blocks = [
    ['Text block', 'Educational explanations and instructions.', 'bi-text-paragraph', 'Every section body.'],
    ['Information block', 'Important technical information.', 'bi-info-circle', 'The blue boxes on these pages.'],
    ['Warning block', 'Potentially dangerous conditions.', 'bi-exclamation-triangle', 'Section 19, and anywhere mains, pressure or moving parts appear.'],
    ['Formula block', 'Mathematical expressions with variable definitions.', 'bi-plus-slash-minus', 'Section 01 and the calculators.'],
    ['Image block', 'Engineering photographs and illustrations.', 'bi-image', 'Real photographs only, with their credit; no invented images.'],
    ['Diagram block', 'Mechanical, electrical and system diagrams.', 'bi-diagram-2', 'The signal architecture in section 03 and the SVG diagrams.'],
    ['Code block', 'Syntax-highlighted code examples.', 'bi-code-slash', 'Sections 08 and 09, with copy and download.'],
    ['Wiring block', 'Interactive or static wiring instructions.', 'bi-plug', 'The wiring table in section 07.'],
    ['CAD block', '3D model and drawing visualization.', 'bi-box', 'The FreeCAD macro and part plan in section 06.'],
    ['BOM block', 'Component lists and estimated costs.', 'bi-list-check', 'Section 05; quantities yes, invented prices no.'],
    ['Calculator block', 'Interactive engineering calculations.', 'bi-calculator', 'Linked calculators on the tools page.'],
    ['Simulation block', 'Virtual engineering exercises.', 'bi-cpu', 'Section 12: Proteus steps and an ngspice netlist.'],
    ['Calibration block', 'Reference measurements and calibration exercises.', 'bi-rulers', 'Section 15, with a record template.'],
    ['Test block', 'Practical testing and acceptance criteria.', 'bi-clipboard-check', 'Sections 16 and 17.'],
    ['Quiz block', 'Knowledge assessment.', 'bi-patch-question', 'School pages and section 23.'],
    ['Download block', 'Downloadable engineering files.', 'bi-download', 'Every generated file, with its checksum, in section 24.']
  ];

  /* ---------------------------------------------------------- three build levels (TMP §7) */
  A.levels = [
    { id: 'L1', title: 'Beginner prototype', icon: 'bi-1-circle',
      req: ['Basic components', 'Development boards', 'Breadboard circuits', 'Basic programming', 'Simple display', 'Basic testing'],
      del: ['Working demonstration', 'Basic circuit', 'Firmware', 'BOM', 'Basic calibration exercise'],
      here: 'The firmware, the wiring table and the bill of materials on every equipment page are a level 1 build as they stand.' },
    { id: 'L2', title: 'Intermediate instrument', icon: 'bi-2-circle',
      req: ['Custom PCB', 'Improved sensor interfaces', 'Mechanical enclosure', 'Data logging', 'Communication', 'Calibration', 'Testing'],
      del: ['Functional prototype', 'Mechanical drawings', 'Circuit diagrams', 'PCB files', 'Firmware', 'Software', 'Calibration report', 'Test report'],
      here: 'The netlist, the FreeCAD macro, the Raspberry Pi software and the calibration procedure take the same design to level 2. The reports are yours to produce: this site has run no tests.' },
    { id: 'L3', title: 'Professional instrument', icon: 'bi-3-circle',
      req: ['Industrial components where justified', 'Precision signal conditioning', 'Robust mechanical design', 'Environmental protection', 'Advanced firmware', 'Industrial communication', 'Formal calibration and validation', 'Manufacturing quality control'],
      del: ['Complete engineering design', 'Production BOM', 'Manufacturing drawings', 'Technical specifications', 'Firmware and software release', 'Calibration documentation', 'Validation evidence', 'Manufacturing documentation', 'Operation and maintenance manuals'],
      here: 'Section 21 and section 22 describe what level 3 would require. Reaching it needs physical construction, measured results and a qualified review, none of which can come from a website.' }
  ];

  /* ---------------------------------------------------------- hardware development levels (HAD §15) */
  A.hwLevels = [
    ['LEVEL 1: Educational prototype', ['Development boards', 'Breadboards', 'Basic sensors', 'Basic display', 'Simple enclosure']],
    ['LEVEL 2: Intermediate instrument', ['Custom PCB', 'Improved signal conditioning', 'Data logging', 'Better mechanical enclosure', 'Calibration procedures']],
    ['LEVEL 3: Professional instrument', ['Industrial-grade components', 'Precision analog electronics', 'Robust communication', 'Environmental protection', 'Formal validation', 'Manufacturing documentation', 'Traceable calibration where required']]
  ];
})();

/* AgroRobot Academy — AgriMaker Academy: governance, production plan, references and traceability.
   Workflow steps, QA gates, publication states, waves, assessment weights and acceptance criteria keep
   ACA-TMP-001's wording. The status of each one on this site, the references and the review notes are
   written for this site. */
(function () {
  'use strict';
  var A = (window.AR.aca = window.AR.aca || {});

  /* ---------------------------------------------------------- learner levels (TMP §3) */
  A.learners = [
    { id: 'beginner', title: 'Beginner', icon: 'bi-person',
      who: ['School students', 'New learners', 'Hobbyists', 'Agricultural workers', 'People without electronics experience'],
      pre: ['Basic mathematics', 'Basic computer operation', 'Basic agricultural knowledge where relevant'],
      out: ['Understand basic measurement principles', 'Identify components', 'Assemble simple circuits', 'Read sensor values', 'Build simple prototypes'] },
    { id: 'intermediate', title: 'Intermediate', icon: 'bi-person-gear',
      who: ['University students', 'Technical students', 'Electronics learners', 'Agricultural technicians', 'Junior engineers'],
      pre: ['Basic electronics', 'Basic programming', 'Measurement fundamentals'],
      out: ['Design custom circuits', 'Develop embedded firmware', 'Create mechanical enclosures', 'Process sensor data', 'Perform calibration', 'Build functional measurement instruments'] },
    { id: 'advanced', title: 'Advanced professional', icon: 'bi-person-badge',
      who: ['Professional engineers', 'Researchers', 'Manufacturers', 'Laboratory specialists', 'Instrument designers'],
      pre: ['Engineering fundamentals', 'Programming experience', 'Measurement science'],
      out: ['Design precision instruments', 'Develop industrial interfaces', 'Perform uncertainty analysis', 'Design calibration systems', 'Conduct engineering validation', 'Prepare manufacturing documentation', 'Develop production-ready equipment'] }
  ];

  /* ---------------------------------------------------------- assessment (TMP §8) */
  A.assessParts = ['Knowledge examination', 'Engineering calculations', 'Component identification', 'Circuit interpretation', 'Programming exercise', 'Simulation exercise', 'Calibration exercise', 'Practical construction', 'Troubleshooting assessment', 'Final project'];
  A.assessWeights = [['Theory', 15], ['Engineering calculations', 10], ['Electronics and programming', 15], ['Simulation', 10], ['Calibration', 15], ['Practical construction', 25], ['Documentation', 10]];

  /* ---------------------------------------------------------- production workflow (TMP §10) */
  A.workflow = ['Select equipment from master catalog.', 'Research scientific measurement principles.', 'Define requirements.', 'Select measurement method.', 'Select components.', 'Prepare BOM.', 'Design mechanical architecture.', 'Design electronic architecture.', 'Develop firmware.', 'Develop software.', 'Prepare simulator.', 'Prepare assembly instructions.', 'Develop calibration procedure.', 'Develop testing procedure.', 'Build and test prototype where applicable.', 'Review safety and technical accuracy.', 'Prepare tutorial exercises.', 'Technical review.', 'Educational review.', 'Publish and maintain.'];
  A.workflowHere = 'Steps 1 to 14 and step 17 are what this site generates for all ' + 128 + ' equipment records. Step 15 — build and test a prototype — has not happened for any of them, and steps 16, 18 and 19 need a qualified reviewer this site does not have. That is why no record is marked VALIDATED or PUBLISHED.';

  /* ---------------------------------------------------------- quality gates (TMP §11) */
  A.qa = [['QA-001', 'Scientific accuracy review', 'Physics and formulas written from cited sources; not reviewed by a third party.'],
    ['QA-002', 'Measurement method review', 'Methods compared per archetype, with their limits stated.'],
    ['QA-003', 'Component specification review', 'Component families named; specific part numbers deliberately left to you.'],
    ['QA-004', 'BOM review', 'Generated from the channel list, so it matches the firmware and the netlist.'],
    ['QA-005', 'Electrical design review', 'Netlist generated and checked for consistency; not reviewed by an electronics engineer.'],
    ['QA-006', 'Mechanical design review', 'Layout macro generated; not run in FreeCAD, not reviewed.'],
    ['QA-007', 'Source code review', 'Firmware compiled with warnings enabled; Python syntax-checked. Neither has been run on hardware.'],
    ['QA-008', 'Simulation review', 'ngspice netlist generated; not run. Proteus steps written, not performed.'],
    ['QA-009', 'Calibration review', 'Procedures written per archetype from published practice; not performed.'],
    ['QA-010', 'Safety review', 'Hazards derived from what each design contains. Not a substitute for a competent person’s assessment.'],
    ['QA-011', 'Educational clarity review', 'Written in plain words and checked for readability; no classroom trial.'],
    ['QA-012', 'Practical construction review', 'Not done: nothing here has been built.'],
    ['QA-013', 'Final publication review', 'Not done, which is why nothing is marked PUBLISHED.']];

  /* ---------------------------------------------------------- publication states (TMP §12, CAT §19) */
  A.tutStates = ['DRAFT', 'RESEARCHING', 'REQUIREMENTS_DEFINED', 'CONTENT_IN_PROGRESS', 'DESIGN_IN_PROGRESS', 'SIMULATION_READY', 'REVIEW_PENDING', 'TECHNICALLY_APPROVED', 'PRACTICALLY_VALIDATED', 'PUBLISHED', 'UNDER_REVISION', 'DEPRECATED'];
  A.eqStates = ['PLANNED', 'RESEARCHING', 'REQUIREMENTS_DEFINED', 'DESIGN_IN_PROGRESS', 'PROTOTYPE_IN_PROGRESS', 'PROTOTYPE_BUILT', 'TESTING', 'VALIDATED', 'PUBLISHED', 'DEPRECATED'];
  A.stateNote = 'ACA-CAT-001 §19 and ACA-TMP-001 §12 both say it plainly: a project is not VALIDATED because its tutorial or its simulation is finished. PRACTICALLY_VALIDATED requires physical construction and documented test evidence. Nothing on this site has either, so every record here is REQUIREMENTS_DEFINED or DESIGN_IN_PROGRESS and no higher.';

  /* ---------------------------------------------------------- production waves (TMP §13) */
  A.waves = [
    { id: '1', title: 'Foundation', icon: 'bi-mortarboard', items: ['Electronics fundamentals.', 'Sensor fundamentals.', 'Measurement science.', 'Calibration fundamentals.', 'Basic Arduino programming.', 'Basic Python programming.', 'Engineering calculations.'], eq: ['ACA-ELEC-001', 'ACA-MET-008'] },
    { id: '2', title: 'Beginner equipment', icon: 'bi-1-circle', items: ['Soil moisture meter.', 'Soil temperature meter.', 'Digital pH meter.', 'Weather data logger.', 'Rain gauge.', 'Water temperature meter.', 'Digital weighing system.', 'Plant height meter.'], eq: ['ACA-SOIL-003', 'ACA-SOIL-004', 'ACA-WATER-001', 'ACA-WEATHER-010', 'ACA-WEATHER-002', 'ACA-WATER-008', 'ACA-GRAIN-002', 'ACA-PLANT-003'] },
    { id: '3', title: 'Intermediate equipment', icon: 'bi-2-circle', items: ['Soil EC meter.', 'Water EC meter.', 'Water flow meter.', 'Weather station.', 'Chlorophyll meter.', 'Grain moisture meter.', 'Brix meter.', 'Greenhouse climate station.', 'RS485 sensor gateway.'], eq: ['ACA-SOIL-002', 'ACA-WATER-002', 'ACA-WATER-005', 'ACA-WEATHER-001', 'ACA-PLANT-001', 'ACA-GRAIN-001', 'ACA-FRUIT-001', 'ACA-GH-001', 'ACA-IOT-002'] },
    { id: '4', title: 'Advanced equipment', icon: 'bi-3-circle', items: ['Soil nutrient analyzer.', 'NDVI crop sensor.', 'Multiparameter water analyzer.', 'Fruit defect detection system.', 'Grain quality inspection.', 'Livestock measurement system.', 'RTK-GNSS system.', 'Multispectral imaging system.'], eq: ['ACA-SOIL-005', 'ACA-PLANT-006', 'ACA-WATER-009', 'ACA-FRUIT-007', 'ACA-GRAIN-007', 'ACA-LIVE-001', 'ACA-GEO-002', 'ACA-IMG-002'] },
    { id: '5', title: 'Professional engineering', icon: 'bi-award', items: ['Photosynthesis analyzer.', 'Precision laboratory instruments.', 'Industrial agricultural measurement systems.', 'Advanced calibration systems.', 'Integrated AI measurement systems.', 'Automated agricultural sorting and inspection.'], eq: ['ACA-PLANT-005', 'ACA-LAB-001', 'ACA-ELEC-007', 'ACA-MET-006', 'ACA-AI-009', 'ACA-FRUIT-008'] }
  ];

  /* ---------------------------------------------------------- offline content package (TMP §15) */
  A.packageFields = ['Package ID', 'Package version', 'Package description', 'School ID', 'Course IDs', 'Tutorial IDs', 'Content files', 'Media assets', 'Engineering documents', 'Source code', 'BOM files', 'Simulation configuration', 'Reference metadata', 'Checksums', 'Compatibility requirements'];
  A.packageHere = 'This whole site is one offline package: a folder of files that opens by double-clicking index.html, with nothing fetched from the internet. Checksums for the generated engineering files are computed in your browser on each equipment page.';

  /* ---------------------------------------------------------- progress and metrics (TMP §16–§17) */
  A.progressLevels = ['School level', 'Course level', 'Module level', 'Lesson level', 'Exercise level', 'Equipment project level', 'Practical construction level'];
  A.metrics = ['Total engineering schools', 'Total courses', 'Total lessons', 'Total equipment projects', 'Published tutorials', 'Tutorials awaiting review', 'Practically validated projects', 'Simulation exercises', 'Available downloads', 'Learning completion', 'Assessment performance', 'Content revision history'];

  /* ---------------------------------------------------------- master acceptance criteria (TMP §18) */
  A.accept = [
    ['All 15 engineering schools are implemented.', 'done', 'Each school has its page, course sequence, flagship project and equipment list.'],
    ['The equipment catalog is available.', 'done', 'All numbered records from ACA-CAT-001 §2–§16 are here, searchable and linked.'],
    ['Each equipment record has a defined learning path.', 'done', 'Every record generates the 25-section tutorial and links to its school’s course sequence.'],
    ['Tutorial pages use standardized structures.', 'done', 'The same 25 sections in the same order for all 128 records.'],
    ['Beginner, intermediate and professional levels are available.', 'partial', 'The three levels are defined and mapped to what each page provides; level 3 needs physical work this site cannot do.'],
    ['Engineering documents can be downloaded locally.', 'done', 'Every generated file can be copied or downloaded, with its checksum.'],
    ['Practical exercises are functional.', 'partial', 'Written exercises and calculators work; construction exercises need hardware.'],
    ['Engineering calculations are validated.', 'done', 'Every calculator carries a worked reference case checked by the test suite.'],
    ['Simulations identify their assumptions and limitations.', 'done', 'The ngspice netlist and the Proteus steps both state what they model and what they do not.'],
    ['Physical measurement results are distinguished from simulated results.', 'done', 'There are no physical results here at all, and every page says so.'],
    ['Calibration content is technically reviewed.', 'partial', 'Written from published practice and cited; not reviewed by an accredited laboratory.'],
    ['Safety requirements are included.', 'done', 'Section 19 on every page, generated from what that design actually contains.'],
    ['Tutorials support revision and maintenance.', 'done', 'Everything is generated from data, so correcting a record corrects every page it appears on.'],
    ['Offline content packages work.', 'done', 'The site is the package: no server, no network, no build step.'],
    ['Content publication and approval workflows operate correctly.', 'todo', 'A workflow needs a server and reviewers. The states are taught; the workflow is not implemented.']
  ];

  /* ---------------------------------------------------------- traceability of this edition */
  A.trace = [
    ['CAT §1', 'Catalog classification: levels, project types and required fields', 'done', 'Every record carries its school, category, level and measurement parameters.'],
    ['CAT §2–§16', '15 schools of numbered equipment records', 'done', '128 numbered records, which is three more than the 125 the document’s §18 claims.'],
    ['CAT §17', 'Catalog governance: 20 required fields per record', 'partial', 'Fourteen of the twenty are generated. Reviewer, revision history, budget, procurement status, part numbers and validation evidence need a person, a supplier or a prototype.'],
    ['CAT §19', 'Publication status per equipment project', 'done', 'Each record carries a state, and none is above DESIGN_IN_PROGRESS.'],
    ['TMP §4', '25-section tutorial structure', 'done', 'Generated in full for every record.'],
    ['TMP §5', '16 reusable content blocks', 'done', 'All sixteen appear; the block list says where each one is used.'],
    ['TMP §6', 'Course sequence per school with a flagship project', 'done', 'On each school page.'],
    ['TMP §7', 'Three build levels per tutorial', 'partial', 'Defined and mapped; level 3 deliverables need physical construction.'],
    ['TMP §8', 'Assessment with weighting', 'partial', 'Quizzes and exercises are here; graded assessment needs the server edition.'],
    ['TMP §9', 'Tutorial authoring standard', 'done', 'Every page carries its identity, school, level, prerequisites, safety, references and version.'],
    ['TMP §10', '20-step production workflow', 'partial', 'Steps 1–14 and 17 are generated; the prototype and review steps are not done.'],
    ['TMP §11', '13 quality assurance gates', 'partial', 'Each gate is listed with an honest status; four of them cannot be passed without hardware or a reviewer.'],
    ['TMP §12', 'Tutorial publication states', 'done', 'Taught and applied.'],
    ['TMP §13', 'Five production waves', 'done', 'Each wave lists its priority topics and links to the equipment records that cover them.'],
    ['TMP §14', 'Content management: editors and approval workflow', 'server', 'Needs the server edition: a static site has no editor or approval queue.'],
    ['TMP §15', 'Offline content package', 'done', 'The site is the package.'],
    ['TMP §16', 'Progress tracking at seven levels', 'partial', 'School and equipment progress is stored in your browser; course and lesson tracking uses the existing learning pages.'],
    ['TMP §17', 'Administration metrics dashboard', 'partial', 'The counts are shown on the overview; the rest needs the server.'],
    ['HAD §2', '12 hardware subsystems', 'done', 'On the hardware page, each with what it is for.'],
    ['HAD §3–§4', 'Computing infrastructure and embedded platforms', 'done', 'Specified and explained, with what this static edition needs instead.'],
    ['HAD §5–§10', 'Sensor, electronics, mechanical, calibration, imaging and geospatial laboratories', 'done', 'Equipment lists linked to the catalog records that use them.'],
    ['HAD §11', 'Hardware gateway', 'done', 'Its ten responsibilities, its interfaces and its device record fields.'],
    ['HAD §12–§14', 'Power, safety and environmental requirements', 'done', 'With the power documentation fields every project must state.'],
    ['HAD §16–§17', 'Hardware acceptance tests and deliverables', 'done', 'All ten tests with how to run each one.'],
    ['ICD §2–§5', 'Interface architecture, electrical interfaces, protocols, serial frames', 'done', 'On the interfaces page, with the configuration each one needs.'],
    ['ICD §6', 'Standard measurement object and quality states', 'done', 'The generated Raspberry Pi software stores every field, including raw value, processed value, calibration version, quality status and source.'],
    ['ICD §7–§12', 'Gateway API, REST, WebSocket, AI, simulator and calibration interfaces', 'server', 'Specified and taught; a static site has no endpoints. The data contracts are shown as the documents define them.'],
    ['ICD §13', 'File and document interface', 'done', 'The supported format table, and the rule that an uploaded executable is never run.'],
    ['ICD §14–§15', 'Database interface and interface versioning', 'partial', 'The SQLite schema in the generated software uses parameterised queries; versioning is taught, not enforced.'],
    ['ICD §16–§17', '15 interface tests and acceptance criteria', 'done', 'Each test with how to perform it and what result to accept.']
  ];

  /* ---------------------------------------------------------- review notes */
  A.review = [
    { h: 'The catalog says 125 equipment projects; the numbered entries total 128', x: 'Counting the records in ACA-CAT-001 §2 to §16 gives 128: ten soil, ten weather, ten plant, ten water, eight grain, eight fruit, eight greenhouse, eight livestock, seven geospatial, eight imaging, seven laboratory, eight electronics, seven IoT, nine AI and ten metrology. Section 18 states 125. This site builds all 128 numbered records and reports the discrepancy rather than quietly dropping three.' },
    { h: 'A measurement target is not a specification', x: 'The catalog requires an accuracy target, a resolution and a range for every record, but it supplies none of them. The figures on these pages are design targets written for this site: what the instrument should be capable of if built and calibrated as described. None has been measured. Every equipment page states this above the requirements table, because a target printed as a specification is the most convincing kind of fabrication.' },
    { h: 'Three catalog entries would be misleading if built as named', x: 'The soil NPK analyzer, the grain protein analyzer and the milk quality analyzer are all named for quantities that a workshop instrument cannot measure directly. The catalog itself warns about the first. These pages keep the catalog names but describe what is actually buildable — a nitrate ion-selective measurement on an extract, a spectrometer that needs a reference data set, a milk conductivity measurement for udder health — and say what each one is not.' },
    { h: 'The duplicated entry between schools', x: 'ACA-FRUIT-007 and ACA-AI-003 are both called a fruit defect detection system, and ACA-IMG-005 is the camera for the same job. They are kept separate because the schools teach different parts of it: the fruit school the optical rig, the imaging school the camera geometry, the AI school the model and its validation. The pages cross-link so it is clear they describe one instrument.' },
    { h: 'Machines with moving parts are a different kind of project', x: 'Four entries — the grain sorting machine, the fruit sorting machine, the sieving machine and the drying oven — can injure someone. The catalog treats them as B3 or B4 equipment, and the hardware document requires guards, emergency stops and operator training. These pages carry that through: guarding, a hard-wired stop and an independent cut-out are described as part of the design, and the publication state stays at REQUIREMENTS_DEFINED for the two conveyor machines.' },
    { h: 'What the interface control document gets right, and what it costs', x: 'Requiring every measurement to carry a raw value, a processed value, a calibration version, a quality status and a source is the single most valuable requirement in the three documents. It is also the one that makes a simple logger three times longer. The generated Raspberry Pi software implements all of it, which is why that file is the longest thing on these pages.' },
    { h: 'No prices, anywhere', x: 'The catalog asks for an estimated construction cost per record and the tutorial plan asks for an estimated budget. Supplier prices vary by country and by month, and this site has sourced nothing. A number in a budget line would be read as a quotation, so the bills of materials give quantities and specifications and leave the prices for you to fill in from your own suppliers.' },
    { h: 'Firmware that compiles is not an instrument that works', x: 'Every firmware here was compiled with warnings enabled and every Python program was syntax-checked, and the results are recorded with source hashes. That proves the code is well formed. It proves nothing about whether a reading is correct. The distinction is stated on every equipment page, because compiling is the easiest thing to mistake for evidence.' }
  ];
})();

/* AgroRobot Academy — AgriMaker Academy references.
   Every entry below was checked against the Crossref API on the date in refChecked: authors, title,
   journal, volume, issue, pages, year and DOI come from the publisher's own record.
   The classification and evidence note on each one are written for this site, as ACA-TMP-001 asks for. */
(function () {
  'use strict';
  var A = (window.AR.aca = window.AR.aca || {});
  A.refChecked = '2026-12-15';
  A.refs = {
    topp1980: { a: 'Topp, G.C.; Davis, J.L.; Annan, A.P.', y: 1980, t: 'Electromagnetic determination of soil water content: Measurements in coaxial transmission lines', j: 'Water Resources Research', v: '16(3), 574–582', doi: '10.1029/WR016i003p00574',
      cls: 'Primary research, peer reviewed', ev: 'The origin of the dielectric method for soil water content and of the empirical relation still used for it.' },
    rhoades1989: { a: 'Rhoades, J.D.; Manteghi, N.A.; Shouse, P.J.; Alves, W.J.', y: 1989, t: 'Soil Electrical Conductivity and Soil Salinity: New Formulations and Calibrations', j: 'Soil Science Society of America Journal', v: '53(2), 433–439', doi: '10.2136/sssaj1989.03615995005300020020x',
      cls: 'Primary research, peer reviewed', ev: 'Why a soil conductivity reading needs a stated moisture condition and a temperature correction before it means anything.' },
    adamchuk2004: { a: 'Adamchuk, V.I.; Hummel, J.W.; Morgan, M.T.; Upadhyaya, S.K.', y: 2004, t: 'On-the-go soil sensors for precision agriculture', j: 'Computers and Electronics in Agriculture', v: '44(1), 71–91', doi: '10.1016/j.compag.2004.03.002',
      cls: 'Review, peer reviewed', ev: 'A survey of the sensing principles behind most of the soil school, with their practical limits.' },
    kargas2012: { a: 'Kargas, G.; Soulis, K.X.', y: 2012, t: 'Performance Analysis and Calibration of a New Low-Cost Capacitance Soil Moisture Sensor', j: 'Journal of Irrigation and Drainage Engineering', v: '138(7), 632–641', doi: '10.1061/(ASCE)IR.1943-4774.0000449',
      cls: 'Primary research, peer reviewed', ev: 'Measured evidence that a low-cost capacitance sensor needs its own soil-specific calibration, which is the central point of the moisture projects here.' },
    markwell1995: { a: 'Markwell, J.; Osterman, J.C.; Mitchell, J.L.', y: 1995, t: 'Calibration of the Minolta SPAD-502 leaf chlorophyll meter', j: 'Photosynthesis Research', v: '46(3), 467–472', doi: '10.1007/BF00032301',
      cls: 'Primary research, peer reviewed', ev: 'Shows that a two-wavelength transmittance meter produces an index that must be calibrated against extraction, not a concentration.' },
    bellon2010: { a: 'Bellon-Maurel, V.; Fernandez-Ahumada, E.; Palagos, B.; Roger, J.M.; McBratney, A.', y: 2010, t: 'Critical review of chemometric indicators commonly used for assessing the quality of the prediction of soil attributes by NIR spectroscopy', j: 'TrAC Trends in Analytical Chemistry', v: '29(9), 1073–1081', doi: '10.1016/j.trac.2010.05.006',
      cls: 'Review, peer reviewed', ev: 'Why the usual single-figure quality indicators for spectral models mislead, and what to report instead. Cited by the spectral and AI projects.' },
    zhang2002: { a: 'Zhang, N.; Wang, M.; Wang, N.', y: 2002, t: 'Precision agriculture — a worldwide overview', j: 'Computers and Electronics in Agriculture', v: '36(2–3), 113–132', doi: '10.1016/S0168-1699(02)00096-0',
      cls: 'Review, peer reviewed', ev: 'Context for why farm measurement is done at all, and which measurements turned out to matter.' },
    blasco2003: { a: 'Blasco, J.; Aleixos, N.; Moltó, E.', y: 2003, t: 'Machine Vision System for Automatic Quality Grading of Fruit', j: 'Biosystems Engineering', v: '85(4), 415–423', doi: '10.1016/S1537-5110(03)00088-6',
      cls: 'Primary research, peer reviewed', ev: 'A worked machine-vision grading system: the lighting, the geometry and the throughput limits the fruit school repeats.' },
    chung2013: { a: 'Chung, S.O.; Sudduth, K.A.; Motavalli, P.P.; Kitchen, N.R.', y: 2013, t: 'Relating mobile sensor soil strength to penetrometer cone index', j: 'Soil and Tillage Research', v: '129, 9–18', doi: '10.1016/j.still.2012.12.004',
      cls: 'Primary research, peer reviewed', ev: 'Cone index measurement and what a mobile strength sensor can and cannot be related to it.' },
    fathizadeh2020: { a: 'Fathizadeh, Z.; Aboonajmi, M.; Beygi, S.R.H.', y: 2020, t: 'Nondestructive firmness prediction of apple fruit using acoustic vibration response', j: 'Scientia Horticulturae', v: '262, 109073', doi: '10.1016/j.scienta.2019.109073',
      cls: 'Primary research, peer reviewed', ev: 'A non-destructive firmness method validated against the destructive reference, which is the pattern every fruit project follows.' },
    nelson2011: { a: 'Nelson, S.O.; Trabelsi, S.', y: 2011, t: 'Use of grain and seed dielectric properties for moisture measurement', j: '2011 Proceedings of IEEE Southeastcon', v: '201–206', doi: '10.1109/SECON.2011.5752933',
      cls: 'Conference paper, peer reviewed', ev: 'The physics behind grain moisture meters and why the calibration is specific to the grain and its density.' },
    zhangz2000: { a: 'Zhang, Z.', y: 2000, t: 'A flexible new technique for camera calibration', j: 'IEEE Transactions on Pattern Analysis and Machine Intelligence', v: '22(11), 1330–1334', doi: '10.1109/34.888718',
      cls: 'Primary research, peer reviewed', ev: 'The checkerboard calibration method that turns a camera into a measuring instrument. Every imaging project depends on it.' },
    li2015: { a: 'Li, F.; Wei, Y.; Chen, Y.; Li, D.; Zhang, X.', y: 2015, t: 'An Intelligent Optical Dissolved Oxygen Measurement Method Based on a Fluorescent Quenching Mechanism', j: 'Sensors', v: '15(12), 30913–30926', doi: '10.3390/s151229837',
      cls: 'Primary research, peer reviewed, open access', ev: 'The optical dissolved oxygen principle and its temperature and pressure dependence.' },
    okayama2021: { a: 'Okayama, T.; Kubota, Y.; Toyoda, A.; Kohari, D.; Noguchi, G.', y: 2021, t: 'Estimating body weight of pigs from posture analysis using a depth camera', j: 'Animal Science Journal', v: '92(1), e13626', doi: '10.1111/asj.13626',
      cls: 'Primary research, peer reviewed', ev: 'Depth-camera body measurement with posture selection, and the reason the livestock pages insist on a posture test.' }
  };
  A.ref = function (id) { return A.refs[id] || null; };
  A.refCount = function () { return Object.keys(A.refs).length; };

  /* Which references belong with which measurement archetype, so every equipment page can cite something real. */
  A.archRefs = {
    electrode: ['rhoades1989', 'adamchuk2004'],
    conductivity: ['rhoades1989', 'adamchuk2004'],
    capacitive: ['topp1980', 'kargas2012', 'nelson2011'],
    thermal: ['adamchuk2004'],
    loadcell: ['okayama2021', 'chung2013'],
    'optical-abs': ['markwell1995', 'bellon2010', 'li2015'],
    pulse: ['zhang2002'],
    pressure: ['adamchuk2004'],
    imaging: ['zhangz2000', 'blasco2003'],
    gnss: ['zhang2002', 'adamchuk2004'],
    gas: ['li2015'],
    hygro: ['zhang2002'],
    radiation: ['zhang2002'],
    gateway: ['zhang2002'],
    ai: ['bellon2010', 'blasco2003', 'okayama2021'],
    reference: ['bellon2010', 'kargas2012'],
    mech: ['topp1980'],
    rfid: ['zhang2002']
  };
})();
