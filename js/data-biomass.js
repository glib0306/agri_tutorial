/* AgroRobot Academy — Smart Biomass Factory Academy (SBFA) section.
   Source: "SBFA Complete Web Project SRS v1.0" (14 Dec 2026), sections 3.1, 3.2, 5.1–5.4, 6.1, 12, 13, 17.3.
   The SRS itself summarises a user-supplied five-page note "Process for Producing Solid Biomass Fuel".
   Rule (SRS 12.5): every value from that note is shown with the label "Source-derived — not independently verified",
   with the supplied wording kept. Equipment explanations written for this site are labelled Illustrative. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});

  AR.biomass = {
    source: { title: 'Process for Producing Solid Biomass Fuel (user-supplied five-page process notes)', via: 'SBFA Complete Web Project SRS v1.0, section 12', date: '2026-12-14' },

    /* SRS 5.2 */
    labels: {
      'source-derived': { name: 'Source-derived', cls: 'prototype', meaning: 'Transcribed or summarized from an identified source supplied or approved for the project.', rule: 'Cite the source and preserve its scope.' },
      verified: { name: 'Verified', cls: 'field', meaning: 'Checked against a recognized standard, manufacturer document, laboratory test or qualified engineering review.', rule: 'Record reviewer, evidence and revision.' },
      calculated: { name: 'Calculated', cls: 'band-A', meaning: 'Derived from an explicit formula and stated assumptions.', rule: 'Show formula, units and input assumptions.' },
      illustrative: { name: 'Illustrative', cls: 'plain', meaning: 'Example used to teach a method; not a construction specification.', rule: 'Display an illustrative-only notice.' },
      unverified: { name: 'Unverified', cls: 'concept', meaning: 'Claim or parameter not independently confirmed.', rule: 'Do not use as an acceptance criterion.' },
      'safety-critical': { name: 'Safety-critical', cls: 'band-D', meaning: 'Information where error could cause injury, fire, explosion, toxic exposure or equipment failure.', rule: 'Requires designated safety and technical review.' }
    },

    /* SRS 3.1 */
    levels: [
      ['Foundation', 'Plain-language explanations, glossary, annotated diagrams and basic quizzes.', 'Understand concepts and terminology.'],
      ['Intermediate', 'Component selection, worked examples, process calculations and supervised exercises.', 'Interpret designs and plan controlled projects.'],
      ['Professional', 'Detailed requirements, engineering trade-offs, BOMs, drawings, verification plans and professional review gates.', 'Prepare documentation for qualified review and supervised implementation.']
    ],

    /* SRS 3.2 pathways, with the departments each one draws on (this site's mapping) */
    paths: [
      { id: 'fuel', title: 'Biomass fuel manufacturing', depts: ['01', '02', '03', '04', '05'], equipment: ['receiving', 'size-reduction', 'conveying', 'dewatering', 'drying-mixing', 'densification', 'finishing'] },
      { id: 'smart', title: 'Smart manufacturing', depts: ['01', '07', '08', '10'], equipment: ['conveying', 'electrical-control', 'finishing'] },
      { id: 'power', title: 'Renewable electricity', depts: ['01', '06', '09'], equipment: ['gasification-power', 'electrical-control'] },
      { id: 'integrated', title: 'Integrated factory', depts: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'], equipment: null }
    ],
    journey: [
      'Explore the academy and complete an introductory skills assessment.',
      'Choose a guided pathway: biomass fuel manufacturing, smart manufacturing, renewable electricity or integrated factory.',
      'Study prerequisites and safety foundations before equipment-specific lessons.',
      'Complete lessons and knowledge checks; save notes and bookmarks.',
      'Use calculators and design exercises with clearly stated assumptions.',
      'Explore the interactive factory and select equipment to open its learning resources.',
      'Complete a project dossier containing a process flow, equipment schedule, BOM, diagrams and verification plan.',
      'Submit advanced work for instructor or engineering review where enabled.'
    ],

    /* SRS 5.3. `learn` = existing courses on this site that already teach part of the department. */
    departments: [
      { id: '01', title: 'Fundamentals and planning', topics: 'Biomass types, feedstock surveys, process selection, capacity planning, site planning and project documentation.', learn: ['engineering-maths'] },
      { id: '02', title: 'Raw material preparation', topics: 'Receiving, sorting, cleaning, size reduction, moisture measurement, dewatering, drying and storage.', learn: [] },
      { id: '03', title: 'Mechanical engineering', topics: 'Frames, shafts, bearings, drives, conveyors, crushers, mixers, presses, guards and maintenance.', learn: ['mechanical-basics'] },
      { id: '04', title: 'Biomass fuel production', topics: 'Feedstock blending, binders, densification, pellet/briquette quality and packaging.', learn: [] },
      { id: '05', title: 'Thermal treatment', topics: 'Torrefaction concepts, heat transfer, reactor types, off-gas handling, cooling, emissions and safety governance.', learn: [], safety: true },
      { id: '06', title: 'Electrical engineering', topics: 'Motors, power distribution, protection, grounding, control panels, wiring documentation and inspection.', learn: ['electricity-foundations'], safety: true },
      { id: '07', title: 'Sensors and instrumentation', topics: 'Temperature, moisture, pressure, mass, speed, vibration, oxygen and gas detection.', learn: ['agri-water-soil'] },
      { id: '08', title: 'Industrial automation', topics: 'PLC concepts, Arduino/ESP32 educational projects, Modbus, HMI, SCADA concepts, alarms and interlocks.', learn: ['arduino-programming', 'communication-protocols'] },
      { id: '09', title: 'Renewable electricity', topics: 'Combustion, gasification principles, gas cleanup concepts, engines, generators, CHP and performance measurement.', learn: ['bioenergy-engineering'], safety: true },
      { id: '10', title: 'Smart manufacturing', topics: 'MES/ERP concepts, traceability, quality, AI inspection, predictive maintenance and digital twin learning.', learn: ['web-basics'] },
      { id: '11', title: 'Factory installation', topics: 'Layout, foundations, material flow, equipment installation, commissioning plans and acceptance records.', learn: [] },
      { id: '12', title: 'Operations and business', topics: 'Procurement, inventory, production scheduling, costing, quality management, sales and expansion.', learn: [] }
    ],

    /* SRS 5.1 */
    lessonTemplate: [
      'Lesson title, unique ID, version, author, reviewer and publication date.',
      'Purpose, audience level, prerequisites and learning outcomes.',
      'Process context and working principle.',
      'System boundary and process-flow position.',
      'Tools, materials, utilities and required competencies.',
      'Components and equipment identification.',
      'Engineering explanation, assumptions, units and calculations.',
      'Drawings, diagrams, photographs and linked BOM.',
      'Procedure overview with hold points and professional review gates.',
      'Hazards, safeguards, PPE, emergency response and prohibited shortcuts.',
      'Inspection, testing, acceptance criteria and records.',
      'Maintenance, troubleshooting and end-of-life considerations.',
      'Knowledge check, practical assignment and further reading.',
      'Source references, evidence status and change history.'
    ],

    /* SRS 12.1 — wording preserved */
    feedstocks: [
      { group: 'Agricultural waste', items: 'rice husk, yam, straw and corn cob', note: '' },
      { group: 'Grass', items: '“Pennisetum sinese Roxb”', note: 'As written in the supplied document. Botanical spelling/taxonomy should be checked by a qualified source before publication.' }
    ],

    /* SRS 12.2 — the "statement" column is the supplied notes' wording as transcribed in the SRS; "handling" is the SRS's instruction. */
    stages: [
      { id: 'pretreatment', stage: 'Pretreatment', statement: 'Drying of biomass sources; initial particle diameter stated as 30–60 mm; moisture below 50% by weight.', handling: 'Display as source-derived; define measurement basis and confirm process suitability.', equipment: ['receiving', 'size-reduction'] },
      { id: 'dewatering', stage: 'Mechanical compression / dewatering', statement: 'Hydraulic compression device or screw water-squeezing machine; moisture stated below 30%.', handling: 'Treat as a process claim; machine selection requires feedstock trials.', equipment: ['dewatering'] },
      { id: 'crush-dry-mix', stage: 'Crushing / drying / mixing', statement: 'Particle diameter stated as 10–20 mm; moisture stated as 10–18%; rotary drying cylinder mentioned.', handling: 'Clarify whether crushing and drying are separate operations and verify moisture target for chosen press.', equipment: ['size-reduction', 'drying-mixing'] },
      { id: 'molding', stage: 'Molding', statement: 'Compression mold with product exit hole; density range 1.0–1.2 kg/L; starch or starch derivatives suggested as additives.', handling: 'Record as a cited source claim; binder percentage, pressure and die design are not specified.', equipment: ['densification'] },
      { id: 'dimensions', stage: 'Pellet dimensions', statement: 'Length 20–60 mm; diameter 3–10 mm; final moisture 3–8%.', handling: 'Validate product specification and intended combustion equipment.', equipment: ['densification', 'finishing'] },
      { id: 'heating', stage: 'Heating', statement: 'Heating molded product at 210–280°C for 0.4–2 hours in an atmosphere described as below 10% oxygen.', handling: 'Treat as a potentially hazardous thermal process requiring professional reactor, off-gas and safety engineering.', equipment: ['thermal'], safety: true },
      { id: 'cooling', stage: 'Cooling', statement: 'Rotating apparatus is described for cooling.', handling: 'Cooling design and temperature endpoint are not specified.', equipment: ['thermal'] },
      { id: 'dust', stage: 'Dust removal', statement: 'Friction/vibration and screening; screen pore size 2–10 mm, preferably 3–8 mm and most preferably 4–6 mm.', handling: 'Verify screen aperture against actual pellet dimensions and product fines requirements.', equipment: ['finishing'] },
      { id: 'water-resistance', stage: 'Water resistance', statement: 'Document claims 20 days and preferably up to 30 days for density 1.1–1.2 kg/L.', handling: 'Unverified claim; requires a defined immersion/soak test protocol and independent results.', equipment: [], unverified: true }
    ],

    /* SRS 12.3 */
    patents: ['CN105435708', 'EP3287509A1', 'CN201324717'],
    patentNote: 'SBFA shall store these as unverified references until publication details, claims, status, ownership and relevance are independently checked. Mention of a patent number does not establish that the process is free to use or that the described apparatus is suitable.',

    /* SRS 12.4 */
    missing: [
      'Feedstock characterization: ash, silica, volatile matter, fixed carbon, calorific value, bulk density and seasonal variability.',
      'Detailed mass and energy balances, yield, heat losses and drying energy.',
      'Molding pressure, die geometry, binder percentage, throughput and motor power.',
      'Torrefaction reactor design basis, oxygen measurement method, pressure regime, off-gas composition and treatment.',
      'Dust collection and combustible-dust hazard analysis.',
      'Product durability, water resistance test method, storage behavior and combustion emissions.',
      'Machine capacities, duty cycles, utilities, maintenance intervals and acceptance tests.'
    ],

    /* SRS 13.1 */
    hazards: [
      'Combustible biomass dust, dust collection and explosion prevention.',
      'Fire prevention, hot surfaces, ignition sources and housekeeping.',
      'Rotating machinery, nip points, entanglement, guarding and lockout/tagout.',
      'Electrical shock, arc-flash risk, grounding, overcurrent and motor protection.',
      'Carbon monoxide exposure, oxygen deficiency and ventilation.',
      'Combustible producer gas, leaks, gas cleanup, flashback and emergency isolation.',
      'Thermal treatment off-gases, emissions, condensates and waste handling.',
      'Noise, manual handling, lifting, stored energy and maintenance access.',
      'Environmental permits, air emissions, waste, water and local building/fire requirements.'
    ],
    /* SRS 13.2 */
    governance: [
      'Safety-critical lessons require both technical and safety reviewer approval.',
      'Unreviewed user uploads must be marked as unverified and excluded from AI grounding by default.',
      'Content must include scope, limitations, required competencies and when to stop and seek qualified help.',
      'No tutorial may instruct learners to bypass guards, interlocks, alarms or legally required protective systems.',
      'No AI-generated design may be promoted to approved status without human professional review.',
      'The site shall clearly distinguish educational simulations from real machine control.'
    ],
    /* SRS 13.3 */
    compliance: 'The platform shall provide configurable references to applicable standards and local codes, but it shall not hard-code a claim of compliance. The project owner and qualified professionals must identify the applicable jurisdiction, standards editions, permits and authority-having-jurisdiction requirements for each real facility.',

    /* SRS 17.3 glossary (merged into the site glossary below) */
    glossary: {
      'sbfa-chp': ['CHP', 'Combined Heat and Power: production of electricity and useful heat from one energy source.'],
      'sbfa-lhv': ['LHV', 'Lower Heating Value: fuel energy value excluding recovery of latent heat from water vapor condensation.'],
      'sbfa-mes': ['MES', 'Manufacturing Execution System: software supporting production execution and traceability.'],
      'sbfa-scada': ['SCADA', 'Supervisory Control and Data Acquisition: industrial monitoring and supervisory control systems.'],
      'sbfa-torrefaction': ['Torrefaction', 'Thermal treatment of biomass under limited-oxygen conditions; process design and safety depend on equipment and feedstock.'],
      'sbfa-wet-basis': ['Wet-basis moisture', 'Water mass divided by total wet material mass.'],
      'sbfa-dry-basis': ['Dry-basis moisture', 'Water mass divided by dry solids mass.']
    },

    /* SRS 5.4 catalogue, grouped. Text beyond the catalogue line is this site's own educational explanation: label Illustrative.
       Capacities are deliberately not given: the supplied notes do not state them (SRS 12.4). */
    equipment: [
      { id: 'receiving', zone: 'Receiving', title: 'Feedstock receiving and cleaning', catalogue: 'Feedstock receiving hopper, sorting table, cleaner and magnetic separator.',
        role: 'First step after delivery: weighs, inspects and cleans raw biomass so stones, soil and tramp metal do not reach the crushers and presses.',
        principle: 'A hopper with a metered discharge feeds a belt past a manual sorting station. A magnetic separator (overband or drum magnet) lifts ferrous metal out of the stream; a screen or air classifier removes soil and fines.',
        utilities: 'Electric drives for conveyor and magnet; dust extraction at transfer points.',
        hazards: ['Manual handling and sharp contaminants at the sorting table', 'Belt nip points and pulleys', 'Dust at tipping and transfer points'],
        stages: ['pretreatment'], calcs: ['bm-mass', 'bm-moisture'], depts: ['02', '03'] },
      { id: 'size-reduction', zone: 'Preparation', title: 'Size reduction', catalogue: 'Chopper, shredder, hammer mill, screen and dust collection system.',
        role: 'Cuts long straw, grass and cobs to a particle size the dryer and press can handle. The notes give 30–60 mm before dewatering and 10–20 mm after crushing (source-derived).',
        principle: 'A chopper or shredder cuts with rotating knives against a counter-knife; a hammer mill breaks material with swinging hammers until it passes a perforated screen, so the screen aperture sets the maximum particle size.',
        utilities: 'Large motor (often the highest-power drive in the plant); dust collection; compressed air for filter cleaning.',
        hazards: ['Combustible dust and ignition from tramp metal in the mill', 'Rotating knives and hammers with long run-down time', 'Noise', 'Ejected fragments'],
        stages: ['pretreatment', 'crush-dry-mix'], calcs: ['bm-motor', 'bm-capacity'], depts: ['02', '03'] },
      { id: 'conveying', zone: 'Preparation', title: 'Conveying, storage and weighing', catalogue: 'Screw conveyor, bucket elevator, storage bin and weighing system.',
        role: 'Moves material between process steps, buffers it so machines with different rates can run together, and measures mass for the mass balance and traceability.',
        principle: 'A screw conveyor pushes material along a trough with a rotating helix; a bucket elevator lifts it vertically; load cells under a bin or a belt scale give mass flow.',
        utilities: 'Geared motors; load-cell amplifiers; level sensors in bins.',
        hazards: ['Screw conveyors cause amputation injuries if covers are opened while running', 'Bridging and arching in bins: never enter a bin to clear it', 'Dust inside elevators'],
        stages: [], calcs: ['bm-capacity', 'bm-motor'], depts: ['03', '07', '10'] },
      { id: 'dewatering', zone: 'Preparation', title: 'Mechanical dewatering', catalogue: 'Screw press or other mechanically engineered dewatering equipment.',
        role: 'Squeezes free water out of wet biomass before thermal drying. Mechanical removal uses far less energy per kilogram of water than evaporation. The notes state moisture below 30% after this step (source-derived).',
        principle: 'A screw with decreasing pitch or increasing shaft diameter compresses material against a perforated screen; liquid drains through the screen and the pressed cake leaves through an adjustable outlet.',
        utilities: 'Geared motor; drainage and treatment for the pressed liquid.',
        hazards: ['Stored mechanical energy and high forces', 'Pressed liquid may need treatment before discharge', 'Nip points at the screw'],
        stages: ['dewatering'], calcs: ['bm-moisture', 'bm-mass'], depts: ['02', '03'] },
      { id: 'drying-mixing', zone: 'Preparation', title: 'Drying, mixing and dosing', catalogue: 'Indirect dryer, heat exchanger, mixer and dosing equipment.',
        role: 'Brings the feed to the moisture the press needs (the notes state 10–18%, source-derived) and blends feedstocks and binder evenly.',
        principle: 'In an indirect dryer, hot gas or steam heats the shell or tubes and the biomass never touches the flame. A rotary drum tumbles material through hot air. Dosing screws or feeders on load cells add binder at a set ratio before a paddle mixer.',
        utilities: 'Heat source (often biomass-fired), fans, exhaust handling, motor drives.',
        hazards: ['Dryer fires and smouldering deposits', 'Hot surfaces', 'Exhaust carrying dust and moisture'],
        stages: ['crush-dry-mix'], calcs: ['bm-dryer', 'bm-blend', 'bm-moisture'], depts: ['02', '04'], safety: true },
      { id: 'densification', zone: 'Densification', title: 'Pelletizing and briquetting', catalogue: 'Pellet mill, briquette press, die/roller assemblies and product cooler.',
        role: 'Compresses loose biomass into dense pellets or briquettes that store, transport and burn more predictably. The notes give density 1.0–1.2 kg/L and pellet diameter 3–10 mm (source-derived).',
        principle: 'In a pellet mill, rollers force material through holes in a ring or flat die; friction heats it and natural lignin plus any binder holds the pellet together. A briquette press uses a piston or screw. Pellets leave hot and soft, so a counter-flow cooler hardens them.',
        utilities: 'High-power motor; die and roller spares; cooler fan.',
        hazards: ['Hot product and die surfaces', 'Blockages released under pressure', 'Very high forces at the die'],
        stages: ['molding', 'dimensions'], calcs: ['bm-capacity', 'bm-motor', 'bm-blend'], depts: ['03', '04'] },
      { id: 'finishing', zone: 'Finishing', title: 'Screening, fines return and packaging', catalogue: 'Vibrating screen, fines return system, bagging and weighing equipment.',
        role: 'Removes dust and broken pieces (returned to the press) and packs product by mass. The notes give a screen pore size of 2–10 mm, most preferably 4–6 mm (source-derived).',
        principle: 'A vibrating deck lets fines fall through a mesh while whole pellets travel across it. Bagging scales fill to a target mass and record each bag for traceability.',
        utilities: 'Vibratory motors, bagging scale, dust extraction.',
        hazards: ['Dust', 'Repetitive manual handling of bags', 'Pallet stacking stability'],
        stages: ['dust', 'dimensions'], calcs: ['bm-capacity', 'bm-mass'], depts: ['04', '10', '12'] },
      { id: 'thermal', zone: 'Thermal treatment', title: 'Thermal treatment (torrefaction) and emissions', catalogue: 'Thermal treatment system, emissions handling and monitoring equipment.',
        role: 'The notes describe heating molded product at 210–280 °C for 0.4–2 hours below 10% oxygen, then cooling (source-derived). This is a torrefaction-type process.',
        principle: 'Heating biomass in a low-oxygen atmosphere drives off water and some volatile compounds, leaving a darker, more brittle and more water-resistant fuel. The released gases are combustible and must be handled.',
        utilities: 'Reactor heating, inert or low-oxygen atmosphere control, oxygen measurement, off-gas combustion or treatment, cooling.',
        hazards: ['Self-heating and fire of hot product exposed to air', 'Combustible and toxic off-gases (including carbon monoxide)', 'Explosion risk if air enters a hot reactor', 'Condensates and tars'],
        stages: ['heating', 'cooling'], calcs: ['bm-energy'], depts: ['05'], safety: true },
      { id: 'gasification-power', zone: 'Energy', title: 'Gasification and generator package', catalogue: 'Biomass gasification plant overview, gas cleaning system and generator package.',
        role: 'Converts part of the fuel into electricity (and heat) for the plant or the grid. Electrical output must be measured on a real installation; calculators here only estimate.',
        principle: 'A gasifier partially oxidises biomass with limited air to make producer gas (mainly CO, H₂, CH₄, CO₂ and N₂). The gas is cooled and cleaned of tar and dust, then burned in an engine that drives a generator. Heat from the engine can be recovered (CHP).',
        utilities: 'Fuel feed, gas cleaning, cooling water, engine-generator, grid or island electrical connection.',
        hazards: ['Carbon monoxide poisoning (odourless, toxic)', 'Producer gas leaks, flashback and explosion', 'Tar-contaminated condensate', 'Electrical hazards at generator and switchgear'],
        stages: [], calcs: ['bm-genfuel', 'bm-chp', 'bm-energy'], depts: ['09', '06'], safety: true },
      { id: 'electrical-control', zone: 'Control', title: 'Electrical distribution and control', catalogue: 'Electrical distribution, motor control, PLC cabinet and instrumentation panels.',
        role: 'Supplies and protects every motor, runs the interlocks (for example: the press cannot start if the cooler is stopped) and collects measurements.',
        principle: 'A main distribution board feeds motor control centres with overload and short-circuit protection for each drive. A PLC reads sensors and runs sequences; safety functions such as emergency stops use separate, rated safety circuits.',
        utilities: 'Mains supply, earthing system, control power supplies, network for HMI/SCADA.',
        hazards: ['Electric shock and arc flash', 'Unexpected start-up: lockout/tagout before maintenance', 'Software must never be the only safeguard'],
        stages: [], calcs: ['bm-motor'], depts: ['06', '07', '08'], safety: true }
    ],

    /* 2D process-flow map (SRS FR-052/FR-054 fallback). Coordinates in a 1000 × 420 viewBox. */
    map: {
      nodes: {
        receiving: [20, 40], 'size-reduction': [215, 40], dewatering: [410, 40], 'drying-mixing': [605, 40], 'gasification-power': [820, 40],
        conveying: [215, 190], densification: [605, 190], 'electrical-control': [820, 190], finishing: [605, 340], thermal: [820, 340]
      },
      flows: [['receiving', 'size-reduction'], ['size-reduction', 'dewatering'], ['dewatering', 'drying-mixing'], ['drying-mixing', 'densification'],
        ['densification', 'thermal'], ['densification', 'finishing'], ['thermal', 'finishing'], ['size-reduction', 'conveying'], ['conveying', 'densification'],
        ['finishing', 'densification', 'fines return'], ['gasification-power', 'drying-mixing', 'heat'], ['gasification-power', 'electrical-control', 'electricity']]
    }
  };

  /* Merge the SRS glossary into the site glossary (Reference page) without overwriting existing terms. */
  AR.glossary = AR.glossary || {};
  Object.keys(AR.biomass.glossary).forEach(function (k) {
    if (!AR.glossary[k]) AR.glossary[k] = { term: AR.biomass.glossary[k][0], definition: AR.biomass.glossary[k][1] + ' (SBFA SRS glossary)', related: [] };
  });
})();
