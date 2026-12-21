/* AgroRobot Academy — the A3PIS specification as supplied.

   Source: "AGRICULTURAL 3D PRINTING INTELLIGENCE SYSTEM (A3PIS) — SOFTWARE REQUIREMENTS
   SPECIFICATION", document version 1.0, status "Finalized Engineering Baseline", supplied as a
   text file on 2026-12-16.

   This file holds the document, not the academy. Lists, module requirements, entity names,
   endpoints, requirement identifiers and acceptance criteria are reproduced as the document
   states them, in its own words and its own order. Where this site judges something — what was
   built, what was not, what cannot be built by a page that runs from a file system — the judgement
   is in a field whose name says so: `trace`, `acceptance`, `reviewNote`, and the various `*Note`
   fields. Nothing in the reproduced material has been improved, corrected or completed.

   A3PIS specifies a system, not a course. It contains no curriculum, no lesson titles and no
   teaching requirements of any kind, so the academy built from it uses this site's own
   nineteen-section authoring standard, the same one the Cocoon Sorting and GrainStorage academies
   use, and says so on the page rather than implying the document asked for it. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = {};

  G.doc = {
    id: 'A3PIS-SRS-001',
    title: 'Agricultural 3D Printing Intelligence System — Software Requirements Specification',
    project: 'Agricultural 3D Printing Intelligence System',
    abbr: 'A3PIS',
    version: '1.0',
    status: 'Finalized Engineering Baseline',
    appType: 'Web Application',
    deployment: 'Fully Local / Offline',
    technology: 'FDM / FFF',
    architecture: 'Local Client-Server Architecture',
    kind: 'Software Requirements Specification',
    supplied: '2026-12-16'
  };
  G.source = {
    spec: 'Agricultural 3D Printing Intelligence System (A3PIS) — Software Requirements Specification, version 1.0',
    supplied: '2026-12-16'
  };
  G.idNote = 'The document carries no document number of its own. A3PIS-SRS-001 is this site’s ' +
    'label for it, used so that pages can cite it consistently; it is not a number the document ' +
    'claims. Lesson and project identifiers on these pages use the prefix A3P for the same reason.';

  G.purpose = 'To develop a comprehensive Agricultural 3D Printing Intelligence System that ' +
    'integrates agricultural engineering, computer-aided design, additive manufacturing, ' +
    'artificial intelligence, manufacturing management, engineering simulation, digital twins and ' +
    'agricultural equipment development, as a unified platform for designing, engineering, ' +
    'validating, manufacturing, monitoring and managing agricultural equipment and components ' +
    'through 3D printing technologies, operating completely locally without internet connectivity, ' +
    'cloud computing, SaaS platforms, external authentication services or remote AI services.';
  G.vision = 'To develop a comprehensive agricultural digital manufacturing platform that enables ' +
    'farms, agricultural research centers, universities, agricultural manufacturers, greenhouses ' +
    'and engineering laboratories to design and manufacture customized agricultural equipment ' +
    'locally.';

  G.objectives = [
    'Develop a complete agricultural CAD and engineering environment.',
    'Support agricultural component design and modification.',
    'Integrate Open CASCADE for engineering geometry.',
    'Integrate Three.js for interactive browser-based 3D visualization.',
    'Develop AI-assisted agricultural equipment design.',
    'Support agricultural machinery and replacement parts.',
    'Support irrigation and water distribution equipment design.',
    'Support greenhouse and hydroponic equipment design.',
    'Support livestock and poultry equipment design.',
    'Support agricultural robotics and automation components.',
    'Integrate 3D slicing and manufacturing preparation.',
    'Manage multiple FDM printers.',
    'Support additional additive manufacturing technologies through adapters.',
    'Implement engineering calculations and simulations.',
    'Implement AI-based manufacturing quality inspection.',
    'Manage materials, inventory, and manufacturing costs.',
    'Implement agricultural manufacturing digital twins.',
    'Maintain a complete offline engineering design repository.',
    'Provide production management and manufacturing analytics.',
    'Guarantee complete local operation without internet dependency.'
  ];

  G.scope = ['Agricultural CAD engineering.', 'Agricultural equipment manufacturing.',
    'Additive manufacturing.', 'Agricultural robotics.', 'Greenhouse engineering.',
    'Hydroponics and aeroponics.', 'Irrigation engineering.', 'Crop production equipment.',
    'Livestock equipment.', 'Poultry equipment.', 'Aquaculture equipment.',
    'Agricultural sensors and housings.', 'Food printing research.',
    'Experimental bioprinting research.', 'AI-assisted engineering.', 'Engineering simulation.',
    'Manufacturing quality control.', 'Production management.', 'Digital twin technology.',
    'Material and inventory management.'];
  G.scopeNote = 'Twenty domains. Two of them — food printing and experimental bioprinting — ' +
    'the document itself calls research, and this academy treats them as research: they are ' +
    'described, their hazards are stated, and no procedure for either is given, because a page ' +
    'cannot qualify anybody to print something a person or an animal will eat.';

  G.definitions = [
    ['A3PIS', 'Agricultural 3D Printing Intelligence System'],
    ['CAD', 'Computer-Aided Design'],
    ['CAM', 'Computer-Aided Manufacturing'],
    ['AM', 'Additive Manufacturing'],
    ['FDM', 'Fused Deposition Modeling'],
    ['FFF', 'Fused Filament Fabrication'],
    ['SLA', 'Stereolithography'],
    ['SLS', 'Selective Laser Sintering'],
    ['PBF', 'Powder Bed Fusion'],
    ['BREP', 'Boundary Representation'],
    ['STL', 'Standard Triangle Language'],
    ['STEP', 'Standard for the Exchange of Product Model Data'],
    ['3MF', '3D Manufacturing Format'],
    ['G-code', 'Machine control instructions'],
    ['AI', 'Artificial Intelligence'],
    ['ML', 'Machine Learning'],
    ['FEA', 'Finite Element Analysis'],
    ['CFD', 'Computational Fluid Dynamics'],
    ['BIM', 'Building Information Modeling'],
    ['ERP', 'Enterprise Resource Planning'],
    ['RBAC', 'Role-Based Access Control'],
    ['Digital Twin', 'Digital representation of a physical asset']
  ];

  /* ---------------------------------------------------------------- §2 system overview */
  G.components = ['Web frontend.', 'Application backend.', 'CAD engineering services.',
    'Manufacturing services.', 'AI services.', 'Engineering simulation services.',
    'PostgreSQL database.', 'Local file repository.', 'Printer integration services.',
    'Offline package management infrastructure.'];

  G.tech = [
    ['Frontend framework', 'Next.js'], ['Frontend library', 'React'],
    ['Programming language', 'TypeScript'], ['UI framework', 'Material UI'],
    ['3D visualization', 'Three.js'], ['CAD kernel', 'Open CASCADE'],
    ['CAD Python integration', 'PythonOCC'], ['Backend runtime', 'Node.js'],
    ['Backend framework', 'Express.js'], ['Engineering language', 'Python'],
    ['Engineering API', 'FastAPI'], ['Database', 'PostgreSQL'],
    ['Database driver', 'node-postgres'], ['Database migrations', 'node-pg-migrate'],
    ['AI framework', 'PyTorch'], ['AI inference', 'ONNX Runtime'],
    ['Computer vision', 'OpenCV'], ['Machine learning', 'scikit-learn, XGBoost'],
    ['Optimization', 'Optuna'], ['3D slicing', 'PrusaSlicer'],
    ['Simulation', 'CalculiX, OpenFOAM'], ['Web server', 'Nginx'],
    ['Operating system', 'Ubuntu Server LTS'], ['Communication', 'REST API and WebSocket'],
    ['Deployment', 'Fully local / offline']
  ];
  G.techRule = 'All dependencies shall use exact tested versions and immutable lockfiles.';
  G.techNote = 'Unlike the livestock specification, this one pins no version number for anything ' +
    'except PostgreSQL 18. It names technologies and requires that whatever versions are chosen be ' +
    'tested, locked and checksum-verified, which is a stronger requirement than naming a version ' +
    'and a harder one to audit. Nothing on this site runs any of them: these pages are static HTML ' +
    'opened from a file system, and every one of the twenty-five rows above is taught as a subject ' +
    'rather than used as a tool.';

  G.deploymentModes = ['Single workstation deployment.', 'Local LAN deployment.',
    'Agricultural engineering laboratory deployment.', 'Manufacturing center deployment.',
    'Isolated network deployment.'];
  G.deploymentRule = 'The application interface shall be accessed through supported web browsers. ' +
    'No separate desktop A3PIS application shall be required. Local background services and ' +
    'authorized hardware agents shall provide engineering and printer integration.';

  /* ---------------------------------------------------------------- §3 users */
  G.roles = ['System Administrator.', 'Engineering Administrator.', 'CAD Engineer.',
    'Agricultural Engineer.', 'Mechanical Engineer.', 'Manufacturing Engineer.', 'AI Engineer.',
    'Printer Operator.', 'Quality Inspector.', 'Material Manager.', 'Inventory Manager.',
    'Farm Manager.', 'Researcher.', 'General User.'];
  G.permissions = ['User management.', 'Project management.', 'CAD creation.', 'CAD editing.',
    'Engineering approval.', 'Simulation execution.', 'Material management.', 'Slicing operations.',
    'Printer control.', 'Manufacturing orders.', 'Quality inspection.', 'AI model deployment.',
    'Reports.', 'System administration.'];
  G.permissionRule = 'The system shall implement configurable RBAC. Unauthorized users shall not ' +
    'access restricted operations.';
  G.roleNote = 'Fourteen roles and fourteen permission areas. The separation that matters most is ' +
    'between the engineer who may create geometry and the engineer who may approve it: §4.4 and ' +
    '§8.4 both require that an AI proposal, and anything derived from one, stays unapproved until a ' +
    'person with the approval permission signs it. A system where the designer is also the ' +
    'approver satisfies the letter of RBAC and defeats its purpose.';

  /* ---------------------------------------------------------------- §4 the twenty-four modules.
     Each module is reproduced with its own module identifier, its opening sentence and its
     requirement lists in the document's order and wording. `rules` holds the sentences the
     document adds after a list, which are usually the most consequential part of the module and
     the part a reader skims past. */
  G.modules = [
    { no: 'Module 01', id: 'DASH-001', title: 'Dashboard Management', part: 'Platform',
      intro: 'The system shall provide a centralized dashboard.',
      groups: [['Requirements', ['Display system status.', 'Display registered printers.',
        'Display printer availability.', 'Display active manufacturing jobs.',
        'Display pending engineering approvals.', 'Display material inventory.',
        'Display production statistics.', 'Display failed printing jobs.',
        'Display AI inspection results.', 'Display engineering alerts.',
        'Display manufacturing costs.', 'Display recent projects.', 'Display system notifications.',
        'Provide configurable dashboard widgets.']]],
      rules: [] },

    { no: 'Module 02', id: 'CAD-001', title: 'Agricultural CAD Studio', part: 'Geometry',
      intro: 'The system shall provide professional agricultural CAD functionality.',
      groups: [['Requirements', ['Create 2D sketches.', 'Create 3D solid models.',
        'Support parametric modeling.', 'Support geometric constraints.', 'Support dimensions.',
        'Support extrusion.', 'Support revolution.', 'Support lofting.', 'Support sweeping.',
        'Support fillets.', 'Support chamfers.', 'Support shell operations.',
        'Support Boolean operations.', 'Support surface modeling.', 'Support assembly modeling.',
        'Support component positioning.', 'Support geometric transformations.',
        'Support model measurement.', 'Support volume calculation.',
        'Support surface area calculation.', 'Support bounding-box calculation.',
        'Support model annotations.', 'Support engineering drawings.', 'Support design revisions.',
        'Support undo and redo.', 'Support reusable CAD templates.', 'Support model validation.']]],
      rules: ['The CAD kernel shall use Open CASCADE.',
        'The browser visualization system shall use Three.js.',
        'The system shall preserve parametric design history separately from exported mesh files.'] },

    { no: 'Module 03', id: 'LIB-001', title: 'Agricultural Design Library', part: 'Geometry',
      intro: 'The system shall maintain a reusable agricultural component library.',
      groups: [['Categories', ['Agricultural machinery.', 'Tractor components.',
        'Seeder components.', 'Planter components.', 'Harvesting equipment.',
        'Fertilizer equipment.', 'Spraying equipment.', 'Irrigation equipment.',
        'Greenhouse components.', 'Hydroponic components.', 'Livestock equipment.',
        'Poultry equipment.', 'Aquaculture equipment.', 'Agricultural robotic components.',
        'Agricultural sensors.', 'Laboratory equipment.']],
      ['Each design shall maintain', ['Design name.', 'Design category.', 'Description.', 'Author.',
        'Version.', 'Material requirements.', 'Engineering properties.', 'Dimensions.',
        'Manufacturing technology.', 'Printing settings.', 'Validation status.',
        'License information.', 'Revision history.']]],
      rules: [] },

    { no: 'Module 04', id: 'AID-001', title: 'AI Design Assistant', part: 'Geometry',
      intro: 'The system shall provide a local AI-assisted engineering assistant.',
      groups: [['Requirements', ['Accept structured engineering requirements.',
        'Interpret natural-language design requests.',
        'Recommend agricultural component templates.', 'Recommend material types.',
        'Recommend printing technologies.', 'Recommend printing orientation.',
        'Identify manufacturing limitations.', 'Suggest structural improvements.',
        'Suggest material reduction.', 'Suggest design alternatives.',
        'Estimate manufacturing costs.', 'Estimate printing duration.',
        'Generate preliminary design parameters.', 'Explain AI recommendations.',
        'Record AI model version.', 'Record AI confidence.',
        'Preserve engineering approval status.']]],
      rules: ['AI-generated designs shall be treated as unapproved engineering proposals until validated.'] },

    { no: 'Module 05', id: 'CROP-001', title: 'Crop Equipment Designer', part: 'Agricultural design',
      intro: 'The system shall support crop equipment design.',
      groups: [['The system shall support', ['Seed-metering plates.', 'Seed dispensers.',
        'Planting guides.', 'Seedling trays.', 'Transplanting tools.', 'Pruning tools.',
        'Fruit-picking tools.', 'Crop support structures.', 'Plant holders.',
        'Agricultural sensor mounts.', 'Harvesting attachments.',
        'Crop-specific equipment templates.']]],
      rules: [] },

    { no: 'Module 06', id: 'IRR-001', title: 'Irrigation Design Studio', part: 'Agricultural design',
      intro: 'The system shall support irrigation component design.',
      groups: [['The system shall support', ['Drip irrigation connectors.', 'Sprinkler components.',
        'Pipe adapters.', 'Water distribution manifolds.', 'Irrigation nozzles.',
        'Filter housings.', 'Valve housings.', 'Hose connectors.',
        'Hydroponic water distributors.']],
      ['Engineering calculations shall include', ['Flow rate.', 'Fluid velocity.',
        'Pressure loss.', 'Pipe diameter.', 'Hydraulic power.', 'Nozzle discharge.',
        'Wall thickness.', 'Material compatibility.']]],
      rules: ['The system shall distinguish prototype geometry from pressure-rated approved products.'] },

    { no: 'Module 07', id: 'GHS-001', title: 'Greenhouse Design Studio', part: 'Agricultural design',
      intro: 'The system shall support greenhouse component design.',
      groups: [['The system shall support', ['Greenhouse connectors.', 'Structural fittings.',
        'Ventilation components.', 'Sensor enclosures.', 'Irrigation accessories.',
        'Shade-system components.', 'Equipment brackets.', 'Modular greenhouse assemblies.',
        'Environmental equipment mounting.']]],
      rules: [] },

    { no: 'Module 08', id: 'HYD-001', title: 'Hydroponics and Aeroponics Studio', part: 'Agricultural design',
      intro: 'The system shall support hydroponic and aeroponic component design.',
      groups: [['The system shall support', ['NFT channels.', 'Deep water culture components.',
        'Vertical growing towers.', 'Net-pot holders.', 'Aeroponic nozzle holders.',
        'Nutrient distribution manifolds.', 'Reservoir accessories.',
        'Plant spacing calculations.', 'Root-zone component design.']]],
      rules: [] },

    { no: 'Module 09', id: 'LIV-001', title: 'Livestock and Poultry Design Studio', part: 'Agricultural design',
      intro: 'The system shall support livestock and poultry equipment design.',
      groups: [['The system shall support', ['Livestock feeders.', 'Poultry feeders.',
        'Water dispensers.', 'Feed distribution components.', 'Animal identification holders.',
        'Equipment mounting systems.', 'Housing accessories.', 'Cleaning equipment.',
        'Sanitation-compatible component design.']]],
      rules: ['Materials intended for animal contact shall have appropriate documented suitability.'] },

    { no: 'Module 10', id: 'ROB-001', title: 'Agricultural Robotics Design Studio', part: 'Agricultural design',
      intro: 'The system shall support agricultural robotics component design.',
      groups: [['The system shall support', ['Robotic grippers.', 'Robot brackets.',
        'Mechanical joints.', 'Camera mounts.', 'Sensor housings.',
        'Agricultural robot wheels.', 'Harvesting end-effectors.', 'Robotic arm attachments.',
        'Mechanical mounting plates.']],
      ['Engineering functions shall include', ['Load calculations.', 'Torque calculations.',
        'Clearance checking.', 'Mechanical interference detection.', 'Motion analysis.',
        'Structural simulation integration.']]],
      rules: [] },

    { no: 'Module 11', id: 'MAT-001', title: 'Material Management', part: 'Manufacturing',
      intro: 'The system shall manage engineering materials.',
      groups: [['The system shall manage', ['PLA.', 'PETG.', 'ABS.', 'ASA.', 'TPU.', 'Nylon.',
        'Carbon-fiber-reinforced polymers.', 'Engineering resins.', 'Metal powders.',
        'Certified food-contact materials.', 'Experimental hydrogels.']],
      ['Material records shall include', ['Material designation.', 'Manufacturer.', 'Density.',
        'Tensile strength.', 'Temperature limits.', 'Chemical resistance.', 'UV resistance.',
        'Moisture sensitivity.', 'Storage conditions.', 'Certification information.',
        'Batch number.', 'Remaining quantity.', 'Cost.', 'Compatibility.']]],
      rules: ['The system shall support material inventory and usage tracking.'] },

    { no: 'Module 12', id: 'SLC-001', title: 'Slicing Studio', part: 'Manufacturing',
      intro: 'The system shall prepare models for manufacture.',
      groups: [['The system shall support', ['STL import.', '3MF import.', 'Mesh validation.',
        'Mesh repair.', 'Model orientation.', 'Support generation.',
        'Layer-height configuration.', 'Infill configuration.', 'Wall configuration.',
        'Printing speed configuration.', 'Temperature configuration.', 'Retraction settings.',
        'Material consumption estimation.', 'Printing duration estimation.',
        'G-code generation.', 'G-code validation.', 'Printer profile management.',
        'Slicing history.']]],
      rules: ['PrusaSlicer shall be the initial slicing engine.',
        'Additional slicers may be introduced through adapters.'] },

    { no: 'Module 13', id: 'PRN-001', title: 'Printer Management', part: 'Manufacturing',
      intro: 'The system shall support printer registration and management.',
      groups: [['Initial priority', ['FDM/FFF printers.']],
      ['Future adapter support', ['SLA/MSLA.', 'SLS.', 'Metal powder-bed fusion.',
        'Food extrusion.', 'Experimental bioprinting.']],
      ['Printer records shall include', ['Printer identification.', 'Manufacturer.', 'Model.',
        'Firmware.', 'Build volume.', 'Nozzle configuration.', 'Material compatibility.',
        'Connection method.', 'Printer capabilities.', 'Current status.',
        'Maintenance history.']]],
      rules: [] },

    { no: 'Module 14', id: 'COM-001', title: 'Printer Communication', part: 'Manufacturing',
      intro: 'The system shall communicate with printers through validated adapters.',
      groups: [['The system shall support', ['Klipper/Moonraker.', 'OctoPrint.',
        'Marlin serial communication.', 'RepRapFirmware interfaces.',
        'Manufacturer-specific interfaces.']],
      ['The printer adapter architecture shall implement', ['Connect.', 'Disconnect.',
        'Get status.', 'Get capabilities.', 'Upload file.', 'Start job.', 'Pause job.',
        'Resume job.', 'Cancel job.', 'Receive telemetry.', 'Receive printer events.']]],
      rules: ['Unsupported commands shall be rejected.',
        'Printer-specific command validation shall be mandatory.'] },

    { no: 'Module 15', id: 'MON-001', title: 'Print Monitoring', part: 'Manufacturing',
      intro: 'The system shall monitor running jobs.',
      groups: [['The system shall provide', ['Real-time print progress.', 'Current layer.',
        'Current temperature.', 'Bed temperature.', 'Printer state.',
        'Estimated completion time.', 'Printing duration.',
        'Camera integration where supported.', 'Error notifications.', 'Pause and resume.',
        'Authorized cancellation.', 'Historical printer data.']]],
      rules: [] },

    { no: 'Module 16', id: 'QAI-001', title: 'AI Quality Inspection', part: 'Intelligence',
      intro: 'The system shall inspect printed parts for visible defects.',
      groups: [['The system shall identify', ['Stringing.', 'Warping.', 'Layer shifting.',
        'Under-extrusion.', 'Over-extrusion.', 'Cracking.', 'Surface damage.',
        'Missing material.', 'Printing irregularities.', 'Visible dimensional defects.']],
      ['The system shall support', ['Camera image acquisition.', 'Image preprocessing.',
        'AI defect detection.', 'Defect classification.', 'Confidence scoring.',
        'Human review.', 'Inspection reports.', 'Historical defect analysis.']]],
      rules: ['Visual inspection shall not replace physical structural testing.'] },

    { no: 'Module 17', id: 'SIM-001', title: 'Engineering Simulation', part: 'Engineering',
      intro: 'The system shall support engineering simulation.',
      groups: [['Mechanical engineering', ['Tensile stress.', 'Compressive stress.',
        'Bending stress.', 'Shear stress.', 'Deflection.', 'Torque.', 'Buckling.',
        'Factor of safety.', 'Fatigue analysis where validated.']],
      ['Hydraulic engineering', ['Flow rate.', 'Fluid velocity.', 'Pressure loss.',
        'Fluid distribution.', 'Pipe friction.', 'Nozzle performance.']],
      ['Thermal engineering', ['Temperature distribution.', 'Heat transfer.',
        'Thermal deformation.']],
      ['Simulation results shall include', ['Material properties.', 'Boundary conditions.',
        'Solver version.', 'Mesh quality.', 'Calculation assumptions.', 'Result files.',
        'Engineering approval.']]],
      rules: [] },

    { no: 'Module 18', id: 'DTW-001', title: 'Digital Twin', part: 'Intelligence',
      intro: 'The system shall provide digital representations of physical equipment.',
      groups: [['Digital representations of', ['3D printers.', 'Agricultural machines.',
        'Irrigation systems.', 'Hydroponic equipment.', 'Greenhouse equipment.',
        'Agricultural robots.']],
      ['Features', ['Physical equipment identification.', 'Virtual equipment model.',
        'Sensor integration.', 'Equipment status.', 'Maintenance history.',
        'Performance monitoring.', 'Historical data.', 'Equipment alerts.']]],
      rules: [] },

    { no: 'Module 19', id: 'PRD-001', title: 'Production Management', part: 'Manufacturing',
      intro: 'The system shall manage manufacturing work.',
      groups: [['The system shall support', ['Manufacturing orders.', 'Work orders.',
        'Production scheduling.', 'Production routing.', 'Printer allocation.',
        'Material allocation.', 'Operator assignment.', 'Job queues.',
        'Production monitoring.', 'Quality approval.', 'Failed-job management.',
        'Production completion.', 'Production history.']]],
      rules: [] },

    { no: 'Module 20', id: 'CST-001', title: 'Cost Management', part: 'Manufacturing',
      intro: 'The system shall calculate manufacturing cost.',
      groups: [['The system shall calculate', ['Material cost.', 'Electricity cost.',
        'Labor cost.', 'Machine operating cost.', 'Maintenance cost.',
        'Post-processing cost.', 'Failure allowance.', 'Total manufacturing cost.',
        'Estimated unit cost.']]],
      rules: ['The system shall support configurable costing rules.'] },

    { no: 'Module 21', id: 'INV-001', title: 'Inventory Management', part: 'Manufacturing',
      intro: 'The system shall manage stock.',
      groups: [['The system shall manage', ['Raw materials.', 'Filaments.', 'Resin.',
        'Metal powders.', 'Printer components.', 'Spare parts.', 'Consumables.',
        'Finished components.']],
      ['Functions', ['Stock receiving.', 'Stock issuing.', 'Batch tracking.',
        'Stock adjustment.', 'Reorder levels.', 'Material consumption.',
        'Inventory reports.']]],
      rules: [] },

    { no: 'Module 22', id: 'REP-001', title: 'Offline Knowledge Repository', part: 'Platform',
      intro: 'The system shall store engineering files and their metadata.',
      groups: [['The system shall store', ['CAD models.', 'STEP files.', 'STL files.',
        '3MF files.', 'OBJ files.', 'Engineering drawings.', 'G-code.',
        'Material datasheets.', 'Printer profiles.', 'AI models.', 'Datasets.',
        'Simulation results.', 'Technical documentation.']],
      ['The repository shall support', ['Search.', 'Categorization.', 'Version management.',
        'File metadata.', 'SHA-256 checksums.', 'Import and export.', 'Access control.',
        'Backup and restoration.']]],
      rules: [] },

    { no: 'Module 23', id: 'ANA-001', title: 'Reporting and Analytics', part: 'Platform',
      intro: 'The system shall report on its own operation.',
      groups: [['The system shall provide', ['Printer utilization reports.',
        'Material consumption reports.', 'Manufacturing productivity reports.',
        'Production cost reports.', 'Print failure reports.',
        'Quality inspection reports.', 'CAD revision reports.', 'Inventory reports.',
        'AI model performance reports.', 'Maintenance reports.',
        'Agricultural equipment manufacturing reports.']]],
      rules: [] },

    { no: 'Module 24', id: 'ADM-001', title: 'System Administration', part: 'Platform',
      intro: 'The system shall be administrable locally.',
      groups: [['The system shall support', ['User management.', 'Role management.',
        'Permission management.', 'System configuration.', 'Printer configuration.',
        'Engineering standards configuration.', 'AI model configuration.',
        'Backup configuration.', 'Restore management.', 'Audit log management.',
        'Offline update management.', 'System health monitoring.']]],
      rules: [] }
  ];

  G.module = function (key) {
    for (var i = 0; i < G.modules.length; i++) {
      if (G.modules[i].no === key || G.modules[i].id === key) return G.modules[i];
    }
    return null;
  };
  G.moduleCount = function () { return G.modules.length; };
  G.requirementCount = function () {
    return G.modules.reduce(function (a, m) {
      return a + m.groups.reduce(function (b, g) { return b + g[1].length; }, 0) + m.rules.length;
    }, 0);
  };
  G.moduleParts = function () {
    var seen = [], out = [];
    G.modules.forEach(function (m) {
      if (seen.indexOf(m.part) === -1) { seen.push(m.part); out.push({ part: m.part, modules: [] }); }
      out[seen.indexOf(m.part)].modules.push(m);
    });
    return out;
  };
  G.moduleNote = 'The part column is this site’s grouping, not the document’s: §4 numbers ' +
    'its twenty-four modules and does not divide them. The grouping is there so that nine courses ' +
    'can be built over them without implying the document asked for nine courses.';

  /* ---------------------------------------------------------------- §5 engineering requirements */
  G.cadReq = ['Use Open CASCADE as the authoritative geometry kernel.',
    'Use Three.js for browser visualization.', 'Support BREP geometry.',
    'Support STEP import and export.', 'Support STL import and export.', 'Support 3MF workflows.',
    'Support mesh processing.', 'Support geometric validation.',
    'Support parametric feature history.', 'Support assembly structures.',
    'Support unit management.', 'Support engineering measurements.'];
  G.mfgReq = ['Use FDM as the first fully integrated manufacturing technology.',
    'Integrate PrusaSlicer.', 'Maintain printer-specific slicing profiles.', 'Generate G-code.',
    'Validate G-code before execution.', 'Support printer adapters.', 'Track production jobs.',
    'Monitor printer states.', 'Store manufacturing history.', 'Maintain print failure records.'];
  G.calcReq = [
    ['Mechanical', ['Stress.', 'Strain.', 'Torque.', 'Deflection.', 'Buckling.', 'Safety factor.']],
    ['Hydraulic', ['Flow.', 'Velocity.', 'Pressure.', 'Pressure loss.', 'Nozzle discharge.']],
    ['Manufacturing', ['Material consumption.', 'Print time.', 'Electricity consumption.',
      'Production cost.', 'Material utilization.']]
  ];
  G.calcRule = 'The system shall implement deterministic engineering calculation services. All ' +
    'engineering calculations shall record units, assumptions, and input parameters.';
  G.calcNote = 'This is the clause this academy answers most directly. The site cannot run Open ' +
    'CASCADE, PrusaSlicer or CalculiX, but a deterministic calculation that records its units, its ' +
    'assumptions and its inputs is exactly what the calculators on this site are, and every one of ' +
    'them states all three.';
  G.aiReq = ['Material recommendation.', 'Design recommendations.', 'Print failure prediction.',
    'Defect detection.', 'Quality classification.', 'Parameter optimization.',
    'Engineering assistance.'];
  G.aiRule = 'AI models shall be trained and executed locally. AI recommendations shall not ' +
    'override deterministic engineering constraints.';

  /* ---------------------------------------------------------------- §6 database */
  G.dbPlatform = 'PostgreSQL 18 shall be the primary database.';
  G.dbName = 'a3pis_production';
  G.dbDomains = [
    ['Identity', ['users', 'roles', 'permissions', 'user_roles', 'role_permissions']],
    ['Agricultural management', ['farms', 'agricultural_environments']],
    ['CAD management', ['cad_projects', 'cad_models', 'cad_features', 'assemblies',
      'assembly_components', 'design_categories', 'design_templates', 'design_approvals']],
    ['Engineering', ['engineering_tests', 'simulation_jobs', 'simulation_results',
      'engineering_material_properties']],
    ['Materials', ['materials', 'material_batches', 'material_properties', 'material_compatibility']],
    ['Printers', ['printers', 'printer_profiles', 'printer_capabilities', 'printer_events',
      'printer_telemetry', 'printer_maintenance']],
    ['Manufacturing', ['slicing_profiles', 'slicing_jobs', 'manufacturing_orders',
      'production_jobs', 'production_routes', 'production_operations']],
    ['Inventory', ['inventory_items', 'stock_transactions', 'spare_parts']],
    ['AI', ['ai_models', 'ai_model_versions', 'ai_datasets', 'ai_inference_jobs',
      'ai_training_jobs', 'ai_evaluation_results']],
    ['Quality', ['inspection_jobs', 'inspection_results', 'quality_standards']],
    ['Repository', ['stored_files', 'file_versions']],
    ['Financial management', ['cost_models', 'cost_records']],
    ['Administration', ['audit_logs', 'system_settings', 'backup_records']]
  ];
  G.entityCount = function () {
    return G.dbDomains.reduce(function (a, d) { return a + d[1].length; }, 0);
  };
  G.dbReq = ['Referential integrity.', 'Primary keys.', 'Foreign keys.', 'Appropriate indexing.',
    'Transaction management.', 'Database migrations.', 'Data validation.', 'Audit logging.',
    'Backup and restoration.', 'Historical record preservation.'];
  G.dbRule = 'Binary engineering files shall be stored in local file storage. The database shall ' +
    'maintain their metadata, storage identifiers, and checksums.';
  G.dbNote = 'That last rule is the whole design of the repository in one sentence, and it is the ' +
    'one most often broken. A 400 MB STEP file inside a database column is a backup that takes ' +
    'hours and a restore nobody tests; the file belongs on the file system with its SHA-256 in a ' +
    'row that can be queried, which is also what §4.22 asks for.';

  /* ---------------------------------------------------------------- §7 API */
  G.apiBase = '/api/v1';
  G.apiRule = 'The system shall provide REST APIs and WebSocket communication. All APIs shall ' +
    'enforce authentication, validation, authorization, and audit logging as appropriate.';
  G.api = [
    ['Authentication', ['POST /auth/login', 'POST /auth/logout', 'GET /auth/me',
      'POST /auth/password/change']],
    ['CAD', ['GET /cad/projects', 'POST /cad/projects', 'GET /cad/projects/:id',
      'POST /cad/models', 'GET /cad/models/:id', 'POST /cad/models/:id/versions',
      'POST /cad/models/:id/validate', 'POST /cad/models/:id/export', 'POST /cad/assemblies']],
    ['Agricultural design', ['POST /crop-equipment/design', 'POST /irrigation/design',
      'POST /greenhouse/design', 'POST /hydroponics/design', 'POST /livestock/design',
      'POST /robotics/design']],
    ['Materials', ['GET /materials', 'POST /materials', 'GET /materials/:id',
      'PUT /materials/:id', 'GET /materials/:id/compatibility']],
    ['Manufacturing', ['GET /printers', 'POST /printers', 'GET /printers/:id/status',
      'POST /printers/:id/connect', 'POST /printers/:id/disconnect',
      'POST /printers/:id/assign-job', 'POST /printers/:id/pause', 'POST /printers/:id/resume',
      'POST /printers/:id/cancel-job']],
    ['Slicing', ['POST /slicing/jobs', 'GET /slicing/jobs', 'GET /slicing/jobs/:id',
      'POST /slicing/jobs/:id/validate', 'POST /slicing/jobs/:id/start', 'GET /slicing/profiles']],
    ['Production', ['GET /production/orders', 'POST /production/orders', 'GET /production/jobs',
      'POST /production/jobs', 'POST /production/jobs/:id/start',
      'POST /production/jobs/:id/complete', 'POST /production/jobs/:id/approve']],
    ['AI', ['POST /ai/design/recommend', 'POST /ai/design/optimize',
      'POST /ai/material/recommend', 'POST /ai/printability/analyze', 'POST /ai/quality/inspect',
      'POST /ai/failure/predict', 'GET /ai/models', 'POST /ai/models/:id/evaluate']]
  ];
  G.wsEvents = ['printer.status', 'printer.telemetry', 'printer.temperature', 'print.progress',
    'print.completed', 'print.failed', 'simulation.progress', 'ai.job.completed', 'quality.alert',
    'production.updated'];
  G.endpointCount = function () {
    return G.api.reduce(function (a, g) { return a + g[1].length; }, 0);
  };

  /* ---------------------------------------------------------------- §8 AI architecture */
  G.aiFrameworks = ['PyTorch.', 'ONNX Runtime.', 'scikit-learn.', 'XGBoost.', 'OpenCV.', 'Optuna.'];
  G.aiModels = [
    { n: 1, name: 'Material Recommendation', what: 'Recommend suitable materials based on:',
      items: ['Mechanical requirements.', 'Temperature.', 'Moisture.', 'UV exposure.',
        'Chemical exposure.', 'Manufacturing technology.', 'Cost.'] },
    { n: 2, name: 'Print Failure Prediction', what: 'Analyze:',
      items: ['Printer temperature.', 'Bed temperature.', 'Printing speed.', 'Material.',
        'Layer height.', 'Humidity.', 'Historical failures.', 'Printer telemetry.'] },
    { n: 3, name: 'Defect Detection', what: 'Detect:',
      items: ['Warping.', 'Stringing.', 'Layer shifting.', 'Under-extrusion.',
        'Over-extrusion.', 'Surface defects.'] },
    { n: 4, name: 'Design Optimization', what: 'Optimize:',
      items: ['Weight.', 'Cost.', 'Printing time.', 'Material consumption.',
        'Structural performance.', 'Printability.'] },
    { n: 5, name: 'AI Engineering Assistant',
      what: 'Interpret engineering requirements and recommend validated design workflows.',
      items: [] }
  ];
  G.aiLifecycle = ['Dataset collection.', 'Dataset validation.', 'Dataset annotation.',
    'Dataset versioning.', 'Model training.', 'Model evaluation.', 'Model approval.',
    'Model deployment.', 'Inference monitoring.', 'Model rollback.', 'Retraining.'];
  G.aiSafety = ['AI-generated geometry shall require engineering validation.',
    'AI-generated G-code shall not be automatically trusted.',
    'Safety-critical calculations shall use validated deterministic methods.',
    'AI model versions shall be recorded.', 'Model checksums shall be verified.',
    'Human approval shall be required for safety-relevant decisions.'];
  G.aiNote = 'This academy ships no trained model of any kind, and there is no inference anywhere ' +
    'on this site. Five models are described because the document specifies five, and because the ' +
    'engineering that surrounds a model — what it is fed, what it is allowed to decide, who ' +
    'signs its output, what happens when it is wrong — is teachable without a model. A model ' +
    'trained on no data from any real printer would be a confident guess wearing the clothes of a ' +
    'measurement.';

  /* ---------------------------------------------------------------- §9 hardware */
  G.hardware = [
    ['Application server', ['16-core CPU.', '64 GB RAM.', '2 TB NVMe SSD.',
      'Additional 8 TB local NAS storage.', 'Gigabit Ethernet minimum.', 'UPS.',
      'Ubuntu Server LTS.']],
    ['AI and engineering workstation', ['16–24 CPU cores.', '64–128 GB RAM.',
      'Optional NVIDIA GPU with 16–24 GB VRAM.', '2 TB NVMe SSD.',
      'Engineering display setup.']],
    ['User workstations', ['Modern multicore CPU.', '16–32 GB RAM.', 'SSD.',
      'Modern browser.', 'Dedicated GPU recommended for complex 3D visualization.',
      'Gigabit LAN.']],
    ['Manufacturing equipment, initial', ['FDM/FFF printer.', 'Filament dryer.',
      'Digital caliper.', 'Micrometer.', 'Temperature sensors.', 'Humidity sensors.',
      'Inspection camera.', 'Power meter.', 'Material storage equipment.']],
    ['Manufacturing equipment, future', ['SLA/MSLA printer.', 'SLS printer.',
      'Metal additive manufacturing equipment.', 'Food extrusion printer.',
      'Experimental bioprinting equipment.']]
  ];
  G.hardwareRule = 'Specialized manufacturing technologies shall require separate equipment ' +
    'safety, material qualification, and operational validation.';

  /* ---------------------------------------------------------------- §10 non-functional */
  G.nfr = [
    ['10.1 Offline operation', [
      ['NFR-001', 'The application shall operate without internet connectivity.'],
      ['NFR-002', 'All application dependencies shall be available locally.'],
      ['NFR-003', 'AI models shall execute locally.'],
      ['NFR-004', 'Authentication shall operate locally.'],
      ['NFR-005', 'Database services shall operate locally.'],
      ['NFR-006', 'Updates shall support offline installation.'],
      ['NFR-007', 'External cloud services shall not be mandatory.'],
      ['NFR-008', 'No mandatory external CDN, telemetry, or remote API shall exist.']]],
    ['10.2 Performance', [
      ['NFR-009', 'Ordinary browser interactions should respond within two seconds under the specified reference hardware and workload.'],
      ['NFR-010', 'Long-running CAD, simulation, slicing, and AI operations shall execute asynchronously.'],
      ['NFR-011', 'The initial system shall target 50 concurrent users.'],
      ['NFR-012', 'The system shall support multiple registered printers.'],
      ['NFR-013', 'Large engineering files shall use streaming or chunked transfer where appropriate.']]],
    ['10.3 Security', [
      ['NFR-014', 'Passwords shall use Argon2id hashing.'],
      ['NFR-015', 'The system shall implement RBAC.'],
      ['NFR-016', 'Communications shall use HTTPS on LAN.'],
      ['NFR-017', 'File uploads shall be validated.'],
      ['NFR-018', 'Printer commands shall be restricted.'],
      ['NFR-019', 'System actions shall be auditable.'],
      ['NFR-020', 'Database access shall use restricted service accounts.']]],
    ['10.4 Reliability', [
      ['NFR-021', 'The system shall maintain database backups.'],
      ['NFR-022', 'The system shall support complete recovery.'],
      ['NFR-023', 'CAD revisions shall be preserved.'],
      ['NFR-024', 'Manufacturing history shall be retained.'],
      ['NFR-025', 'AI model versions shall be recoverable.']]],
    ['10.5 Maintainability', [
      ['NFR-026', 'The application shall use modular architecture.'],
      ['NFR-027', 'APIs shall be documented.'],
      ['NFR-028', 'Database changes shall use migrations.'],
      ['NFR-029', 'Dependencies shall be locked.'],
      ['NFR-030', 'Printer adapters shall be independently maintainable.']]]
  ];
  G.nfrCount = function () {
    return G.nfr.reduce(function (a, g) { return a + g[1].length; }, 0);
  };
  G.offlineNote = 'The eight offline requirements are the ones this edition satisfies more ' +
    'completely than the document asks. Every page of this site runs from the local file system ' +
    'with no server, no build step and no network request of any kind; Bootstrap, its icon font ' +
    'and jQuery are vendored into the folder. NFR-008 in particular — no mandatory external ' +
    'CDN, telemetry or remote API — is met by having none at all.';

  /* ---------------------------------------------------------------- §11 file formats */
  G.formats = [
    ['STEP', 'CAD solid exchange'], ['IGES', 'CAD geometry exchange'], ['STL', '3D printing mesh'],
    ['3MF', 'Manufacturing model'], ['OBJ', 'Mesh exchange'], ['BREP', 'CAD geometry'],
    ['DXF', 'Engineering drawings'], ['SVG', '2D vectors'], ['G-code', 'Printer instructions'],
    ['GLB', 'Browser visualization'], ['glTF', '3D visualization'],
    ['AMF', 'Additive manufacturing']
  ];
  G.formatRule = 'The system shall preserve original engineering files and maintain exported versions.';

  /* ---------------------------------------------------------------- §12 printer communication */
  G.commInterfaces = ['Klipper/Moonraker.', 'OctoPrint.', 'Marlin serial.', 'RepRapFirmware.',
    'Approved manufacturer-specific interfaces.'];
  G.adapterContract = ['Connection.', 'Disconnection.', 'Printer status.', 'Printer capabilities.',
    'File transfer.', 'Job start.', 'Job pause.', 'Job resume.', 'Job cancellation.', 'Telemetry.',
    'Error reporting.'];
  G.printerSafety = ['Printer capabilities shall be validated.',
    'G-code shall be checked before execution.', 'Unsupported commands shall be rejected.',
    'Printer operations shall require authorization.',
    'Network disconnection shall be handled safely.',
    'Emergency stop shall be handled through validated hardware and firmware mechanisms.'];
  G.safetyNote = 'The last of those six is the one a software specification cannot deliver on its ' +
    'own, and the document says so: an emergency stop is a hardware and firmware mechanism. A web ' +
    'application that sends a cancel command over a network is not an emergency stop, because the ' +
    'network is the part that fails. This academy repeats that distinction wherever a lesson ' +
    'touches printer control.';

  /* ---------------------------------------------------------------- §13 development */
  G.devStack = [
    ['Frontend', 'Next.js, React, TypeScript, Material UI, Three.js.'],
    ['Backend', 'Node.js and Express.'],
    ['Engineering services', 'Python and FastAPI.'],
    ['Database', 'PostgreSQL.'],
    ['CAD', 'Open CASCADE and PythonOCC.'],
    ['AI', 'PyTorch, ONNX Runtime, scikit-learn, XGBoost and OpenCV.'],
    ['Manufacturing', 'PrusaSlicer and printer adapters.']
  ];
  G.testTools = ['Jest.', 'Supertest.', 'Playwright.', 'Pytest.', 'Engineering validation tests.',
    'Printer integration tests.'];
  G.depRules = ['Use exact tested versions.', 'Be documented.', 'Be locked.',
    'Have verified checksums.', 'Be available in the offline package mirror.',
    'Have compatible licenses.', 'Be reviewed before upgrades.'];

  /* ---------------------------------------------------------------- §14 roadmap */
  G.roadmap = [
    ['Phase 1', 'Foundation', 'Months 1–2', ['Repository.', 'Local installation.', 'Database.',
      'Authentication.', 'RBAC.', 'Dashboard.', 'File storage.',
      'Offline package infrastructure.']],
    ['Phase 2', 'CAD Engineering', 'Months 3–5', ['Three.js.', 'Open CASCADE.',
      'CAD file import.', 'CAD file export.', 'Geometry processing.', 'Model validation.',
      'Design library.']],
    ['Phase 3', 'Agricultural Design', 'Months 6–7', ['Crop equipment.', 'Irrigation.',
      'Greenhouse.', 'Hydroponics.', 'Livestock.', 'Robotics.']],
    ['Phase 4', 'Manufacturing', 'Months 8–9', ['Materials.', 'Slicing.', 'FDM integration.',
      'Printer monitoring.', 'Production management.']],
    ['Phase 5', 'Engineering Simulation', 'Months 10–11', ['Mechanical calculations.',
      'Hydraulic calculations.', 'Structural simulation.', 'Thermal analysis.',
      'Engineering reports.']],
    ['Phase 6', 'AI Intelligence', 'Months 12–13', ['AI dataset management.',
      'AI model registry.', 'Material recommendation.', 'Failure prediction.',
      'Defect detection.', 'Design optimization.']],
    ['Phase 7', 'Advanced Manufacturing', 'Months 14–15', ['SLA/MSLA integration.',
      'SLS preparation.', 'Metal printing preparation.', 'Food printing research.',
      'Experimental bioprinting workflows.']],
    ['Phase 8', 'Digital Twin and Analytics', 'Month 16', ['Digital twins.',
      'Printer maintenance.', 'Production analytics.', 'Equipment monitoring.']],
    ['Phase 9', 'Integration and Testing', 'Month 17', ['Full system integration.',
      'Security testing.', 'Performance testing.', 'Offline installation testing.',
      'Engineering validation.']],
    ['Phase 10', 'Production Release', 'Month 18', ['User acceptance.', 'Final documentation.',
      'Backup verification.', 'Deployment.', 'Production handover.']]
  ];
  G.roadmapNote = 'Eighteen months, and the ordering is an engineering judgement worth reading: ' +
    'geometry before agricultural design, manufacturing before simulation, simulation before AI, ' +
    'and AI before anything advanced. A team that starts at phase 6 because the AI is the ' +
    'interesting part has no geometry to feed it and no production history to train on. This ' +
    'academy teaches the phases in that order for the same reason.';

  /* ---------------------------------------------------------------- §15 testing */
  G.testing = [
    ['15.1 Functional testing', ['Authentication.', 'Authorization.', 'CAD project management.',
      'Model import and export.', 'Geometry validation.', 'Material management.', 'Slicing.',
      'Printer integration.', 'Production management.', 'AI inference.', 'Quality inspection.',
      'Reporting.', 'Inventory.', 'Backup and recovery.']],
    ['15.2 CAD testing, test models', ['Cube.', 'Cylinder.', 'Sphere.', 'Gear.', 'Pipe.',
      'Irrigation nozzle.', 'Seed plate.', 'Robotic gripper.', 'Greenhouse connector.',
      'Hydroponic channel.']],
    ['15.3 Manufacturing testing', ['Printer registration.', 'Printer connection.', 'Slicing.',
      'G-code validation.', 'File upload.', 'Job assignment.', 'Job execution.', 'Monitoring.',
      'Cancellation.', 'Completion records.']],
    ['15.4 AI testing', ['Precision.', 'Recall.', 'F1 score.', 'False positive rate.',
      'False negative rate.', 'Model integrity.', 'Reproducibility.', 'CPU performance.',
      'GPU performance where available.']],
    ['15.5 Offline testing', ['Application installation.', 'Database initialization.',
      'User authentication.', 'CAD project creation.', 'Model import.',
      'Engineering calculation.', 'Slicing.', 'Printer connection.', 'Test printing.',
      'AI inference.', 'Report generation.', 'Backup.', 'Recovery.']]
  ];
  G.offlineTestRule = 'The system shall pass a complete installation and operational test with all ' +
    'external network connections disabled.';

  /* ---------------------------------------------------------------- §17 security and risk */
  G.security = ['Local authentication.', 'Argon2id password hashing.', 'RBAC.', 'HTTPS.',
    'Audit logging.', 'Restricted database accounts.', 'File upload validation.',
    'Printer command allowlists.', 'Signed software packages.', 'AI model checksum verification.',
    'Encrypted backups.', 'Controlled administrative access.'];
  G.risks = [
    ['Incorrect CAD geometry', 'Geometry validation'],
    ['Incorrect AI recommendation', 'Human engineering approval'],
    ['Printer protocol incompatibility', 'Validated adapters'],
    ['Material failure', 'Datasheet and physical testing'],
    ['Structural failure', 'Simulation and mechanical testing'],
    ['Pressure failure', 'Pressure testing and qualification'],
    ['File corruption', 'Checksums and backups'],
    ['Database corruption', 'Backup and restoration'],
    ['Unauthorized printer operation', 'RBAC and command restrictions'],
    ['Offline dependency failure', 'Local package mirror']
  ];

  /* ---------------------------------------------------------------- §18 backup */
  G.backupScope = ['PostgreSQL database.', 'CAD files.', 'Mesh files.', 'Engineering drawings.',
    'G-code files.', 'AI models.', 'AI datasets.', 'Printer profiles.', 'System configuration.',
    'Application release manifests.'];
  G.backupPolicy = [['Database', 'every six hours'], ['Engineering files', 'daily'],
    ['Configuration', 'after approved changes'], ['Offline backup', 'regular scheduled rotation']];
  G.recovery = [['Recovery Point Objective', '6 hours'], ['Recovery Time Objective', '4 hours']];
  G.recoveryRule = 'These targets shall be verified through restoration tests.';

  /* ---------------------------------------------------------------- §19 future expansion */
  G.expansion = ['Advanced industrial additive manufacturing.', 'Metal 3D printing.',
    'Food 3D printing.', 'Experimental bioprinting.', 'AI generative design.',
    'Topology optimization.', 'Advanced robotics.', 'Agricultural digital twins.',
    'Smart manufacturing.', 'Automated quality inspection.', 'Multi-printer production centers.',
    'Multi-site local manufacturing networks.', 'Agricultural equipment lifecycle management.',
    'Advanced manufacturing analytics.', 'Local engineering knowledge systems.'];
  G.expansionRule = 'Future modules shall integrate through documented internal APIs and adapters ' +
    'without requiring changes to the core architecture.';

  /* ---------------------------------------------------------------- §20 final baseline */
  G.baseline = [
    ['Project', 'A3PIS'], ['Scope', 'Complete Agricultural 3D Printing Intelligence System'],
    ['Application', 'Web application only'], ['Deployment', 'Fully local / offline'],
    ['Frontend', 'Next.js + React + TypeScript'], ['UI', 'Material UI'],
    ['3D visualization', 'Three.js'], ['CAD', 'Open CASCADE'], ['Backend', 'Node.js + Express'],
    ['Engineering services', 'Python + FastAPI'], ['Database', 'PostgreSQL 18'],
    ['Database migrations', 'node-pg-migrate'], ['AI', 'Traditional engineering + AI'],
    ['AI frameworks', 'PyTorch + ONNX Runtime'], ['Computer vision', 'OpenCV'],
    ['Optimization', 'Optuna'], ['Simulation', 'CalculiX + OpenFOAM'],
    ['Initial slicing', 'PrusaSlicer'], ['Initial manufacturing', 'FDM/FFF'],
    ['Printer communication', 'Moonraker, OctoPrint, serial and vendor adapters'],
    ['Storage', 'Local filesystem / NAS'], ['Security', 'Local authentication + RBAC'],
    ['Installation', 'Offline package installation'],
    ['Version policy', 'Exact tested dependency lockfiles'],
    ['Development schedule', '18 months']
  ];
  G.baselineRule = 'The following decisions are mandatory unless formally revised.';
  G.finalObjective = 'A3PIS shall become a comprehensive, fully offline agricultural digital ' +
    'manufacturing platform that integrates agricultural CAD engineering, additive manufacturing, ' +
    'AI-assisted design, engineering simulation, agricultural robotics, manufacturing management, ' +
    'quality inspection, and digital twin technology. The system shall enable users to design, ' +
    'validate, manufacture, monitor, and manage agricultural equipment locally without depending ' +
    'on external cloud infrastructure.';
  /* ---------------------------------------------------------------- references */
  /* Every record below was fetched from the Crossref REST API with the generic user
     agent AgroRobotAcademyBuilder/0.1 (offline educational site) on 2026-12-17 and is
     reproduced as Crossref returned it. Where Crossref holds no issued year the year
     field is 0 and the page says so rather than guessing. */
  var REFS = [
    { id: 'ahn2002', t: 'Anisotropic material properties of fused deposition modeling ABS', a: 'Ahn S.; Montero M.; Odell D. et al.', y: 2002, j: 'Rapid Prototyping Journal', v: '8', p: '248-257', doi: '10.1108/13552540210441166', kind: 'journal-article' },
    { id: 'alafaghani2017', t: 'Experimental Optimization of Fused Deposition Modelling Processing Parameters: A Design-for-Manufacturing Approach', a: 'Alafaghani A.; Qattawi A.; Alrawi B. et al.', y: 2017, j: 'Procedia Manufacturing', v: '10', p: '791-803', doi: '10.1016/j.promfg.2017.07.079', kind: 'journal-article' },
    { id: 'ambati2022', t: 'Effect of infill density and infill pattern on the mechanical properties of 3D printed PLA parts', a: 'Sriya Ambati S.; Ambatipudi R.', y: 2022, j: 'Materials Today: Proceedings', v: '64', p: '804-807', doi: '10.1016/j.matpr.2022.05.312', kind: 'journal-article' },
    { id: 'ashby2011', t: 'Materials Selection in Mechanical Design', a: '', y: 2011, j: 'Elsevier', doi: '10.1016/c2009-0-25539-5', kind: 'edited-book' },
    { id: 'attene2013', t: 'Polygon mesh repairing', a: 'Attene M.; Campen M.; Kobbelt L.', y: 2013, j: 'ACM Computing Surveys', v: '45', p: '1-33', doi: '10.1145/2431211.2431214', kind: 'journal-article' },
    { id: 'banjanin2018', t: 'Consistency analysis of mechanical properties of elements produced by FDM additive manufacturing technology', a: 'Banjanin B.; Vladic G.; Pál M. et al.', y: 2018, j: 'Matéria (Rio de Janeiro)', v: '23', doi: '10.1590/s1517-707620180004.0584', kind: 'journal-article' },
    { id: 'baumann2016', t: 'Vision based error detection for 3D printing processes', a: 'Baumann F.; Roller D.', y: 2016, j: 'MATEC Web of Conferences', v: '59', p: '06003', doi: '10.1051/matecconf/20165906003', kind: 'journal-article' },
    { id: 'bellehumeur2004', t: 'Modeling of Bond Formation Between Polymer Filaments in the Fused Deposition Modeling Process', a: 'Bellehumeur C.; Li L.; Sun Q. et al.', y: 2004, j: 'Journal of Manufacturing Processes', v: '6', p: '170-178', doi: '10.1016/s1526-6125(04)70071-7', kind: 'journal-article' },
    { id: 'bikas2015', t: 'Additive manufacturing methods and modelling approaches: a critical review', a: 'Bikas H.; Stavropoulos P.; Chryssolouris G.', y: 2015, j: 'The International Journal of Advanced Manufacturing Technology', v: '83', p: '389-405', doi: '10.1007/s00170-015-7576-2', kind: 'journal-article' },
    { id: 'brion2022', t: 'Generalisable 3D printing error detection and correction via multi-head neural networks', a: 'Brion D.A.J.; Pattinson S.W.', y: 2022, j: 'Nature Communications', v: '13', doi: '10.1038/s41467-022-31985-y', kind: 'journal-article' },
    { id: 'cantrell2017', t: 'Experimental characterization of the mechanical properties of 3D-printed ABS and polycarbonate parts', a: 'Cantrell J.T.; Rohde S.; Damiani D. et al.', y: 2017, j: 'Rapid Prototyping Journal', v: '23', p: '811-824', doi: '10.1108/rpj-03-2016-0042', kind: 'journal-article' },
    { id: 'chacon2017', t: 'Additive manufacturing of PLA structures using fused deposition modelling: Effect of process parameters on mechanical properties and their optimal selection', a: 'Chacón J.; Caminero M.; García-Plaza E. et al.', y: 2017, j: 'Materials & Design', v: '124', p: '143-157', doi: '10.1016/j.matdes.2017.03.065', kind: 'journal-article' },
    { id: 'chalgham2021', t: 'Mechanical Properties of FDM Printed PLA Parts before and after Thermal Treatment', a: 'Chalgham A.; Ehrmann A.; Wickenkamp I.', y: 2021, j: 'Polymers', v: '13', p: '1239', doi: '10.3390/polym13081239', kind: 'journal-article' },
    { id: 'coogan2017', t: 'Bond and part strength in fused deposition modeling', a: 'Coogan T.J.; Kazmer D.O.', y: 2017, j: 'Rapid Prototyping Journal', v: '23', p: '414-422', doi: '10.1108/rpj-03-2016-0050', kind: 'journal-article' },
    { id: 'delli2018', t: 'Automated Process Monitoring in 3D Printing Using Supervised Machine Learning', a: 'Delli U.; Chang S.', y: 2018, j: 'Procedia Manufacturing', v: '26', p: '865-870', doi: '10.1016/j.promfg.2018.07.111', kind: 'journal-article' },
    { id: 'dey2019', t: 'A Systematic Survey of FDM Process Parameter Optimization and Their Influence on Part Characteristics', a: 'Dey A.; Yodo N.', y: 2019, j: 'Journal of Manufacturing and Materials Processing', v: '3', p: '64', doi: '10.3390/jmmp3030064', kind: 'journal-article' },
    { id: 'essaid2000', t: 'Effect of Layer Orientation on Mechanical Properties of Rapid Prototyped Samples', a: 'Es-Said O.S.; Foyos J.; Noorani R. et al.', y: 2000, j: 'Materials and Manufacturing Processes', v: '15', p: '107-122', doi: '10.1080/10426910008912976', kind: 'journal-article' },
    { id: 'gibson2015', t: 'Additive Manufacturing Technologies', a: 'Gibson I.; Rosen D.; Stucker B.', y: 2015, j: 'Springer New York', doi: '10.1007/978-1-4939-2113-3', kind: 'book' },
    { id: 'godoi2016', t: '3d printing technologies applied for food design: Status and prospects', a: 'Godoi F.C.; Prakash S.; Bhandari B.R.', y: 2016, j: 'Journal of Food Engineering', v: '179', p: '44-54', doi: '10.1016/j.jfoodeng.2016.01.025', kind: 'journal-article' },
    { id: 'gordon2015', t: 'Trends in Commercial 3D Printing and Additive Manufacturing', a: 'Gordon R.', y: 2015, j: '3D Printing and Additive Manufacturing', v: '2', p: '89-90', doi: '10.1089/3dp.2015.28999.rgo', kind: 'journal-article' },
    { id: 'gu2020', t: 'Assessment of Additive Manufacturing for Increasing Sustainability and Productivity of Smallholder Agriculture', a: 'Gu W.; Styger E.; Warner D.H.', y: 2020, j: '3D Printing and Additive Manufacturing', v: '7', p: '300-310', doi: '10.1089/3dp.2020.0022', kind: 'journal-article' },
    { id: 'gunjal2022', t: 'Three-Dimensional (3D) Food Printing: Methods, Processing and Nutritional Aspects', a: 'Gunjal M.; Rasane P.; Singh J. et al.', y: 2022, j: 'Food Printing: 3D Printing in Food Industry', p: '65-80', doi: '10.1007/978-981-16-8121-9_5', kind: 'book-chapter' },
    { id: 'gwamuri2014', t: 'Reversing the Trend of Large Scale and Centralization in Manufacturing: The Case of Distributed Manufacturing of Customizable 3-D-Printable Self-Adjustable Glasses', a: 'Gwamuri J.; Wittbrodt B.T.; Anzalone N.C. et al.', y: 2014, j: 'Challenges in Sustainability', v: '2', p: '30-40', doi: '10.12924/cis2014.02010030', kind: 'journal-article' },
    { id: 'hanisch2022', t: 'Simulation-based optimization and experimental analysis of the cleanability of macro-structured, 3D-printed pipe surfaces with protrusions', a: 'Hanisch T.; Joppa M.; Eisenrauch V. et al.', y: 2022, j: 'Food and Bioproducts Processing', v: '136', p: '106-122', doi: '10.1016/j.fbp.2022.09.012', kind: 'journal-article' },
    { id: 'jin2019', t: 'Autonomous in-situ correction of fused deposition modeling printers using computer vision and deep learning', a: 'Jin Z.; Zhang Z.; Gu G.X.', y: 2019, j: 'Manufacturing Letters', v: '22', p: '11-15', doi: '10.1016/j.mfglet.2019.09.005', kind: 'journal-article' },
    { id: 'ju2004', t: 'Robust repair of polygonal models', a: 'Ju T.', y: 2004, j: 'ACM Transactions on Graphics', v: '23', p: '888-895', doi: '10.1145/1015706.1015815', kind: 'journal-article' },
    { id: 'karmeli1977', t: 'Classification and flow regime analysis of drippers', a: 'Karmeli D.', y: 1977, j: 'Journal of Agricultural Engineering Research', v: '22', p: '165-173', doi: '10.1016/0021-8634(77)90060-9', kind: 'journal-article' },
    { id: 'kellens2017', t: 'Environmental Dimensions of Additive Manufacturing: Mapping Application Domains and Their Environmental Implications', a: 'Kellens K.; Baumers M.; Gutowski T.G. et al.', y: 2017, j: 'Journal of Industrial Ecology', v: '21', doi: '10.1111/jiec.12629', kind: 'journal-article' },
    { id: 'keller1974', t: 'Trickle Irrigation Design Parameters', a: 'Jack Keller; David Karmeli', y: 1974, j: 'Transactions of the ASAE', v: '17', p: '0678-0684', doi: '10.13031/2013.36936', kind: 'journal-article' },
    { id: 'keyser2000', t: 'Efficient and exact manipulation of algebraic points and curves', a: 'Keyser J.; Culver T.; Manocha D. et al.', y: 2000, j: 'Computer-Aided Design', v: '32', p: '649-662', doi: '10.1016/s0010-4485(00)00054-3', kind: 'journal-article' },
    { id: 'kharat2023', t: 'Additive manufacturing (3D printing): A review of materials, methods, applications and challenges', a: 'Kharat V.J.; Singh P.; Sharath Raju G. et al.', y: 2023, j: 'Materials Today: Proceedings', doi: '10.1016/j.matpr.2023.11.033', kind: 'journal-article' },
    { id: 'kritzinger2018', t: 'Digital Twin in manufacturing: A categorical literature review and classification', a: 'Kritzinger W.; Karner M.; Traar G. et al.', y: 2018, j: 'IFAC-PapersOnLine', v: '51', p: '1016-1022', doi: '10.1016/j.ifacol.2018.08.474', kind: 'journal-article' },
    { id: 'kuznetsov2018', t: 'Strength of PLA Components Fabricated with Fused Deposition Technology Using a Desktop 3D Printer as a Function of Geometrical Parameters of the Process', a: 'Kuznetsov V.; Solonin A.; Urzhumtsev O. et al.', y: 2018, j: 'Polymers', v: '10', p: '313', doi: '10.3390/polym10030313', kind: 'journal-article' },
    { id: 'langelaar2016', t: 'Topology optimization of 3D self-supporting structures for additive manufacturing', a: 'Langelaar M.', y: 2016, j: 'Additive Manufacturing', v: '12', p: '60-70', doi: '10.1016/j.addma.2016.06.010', kind: 'journal-article' },
    { id: 'lanzotti2015', t: 'The impact of process parameters on mechanical properties of parts fabricated in PLA with an open-source 3-D printer', a: 'Lanzotti A.; Grasso M.; Staiano G. et al.', y: 2015, j: 'Rapid Prototyping Journal', v: '21', p: '604-617', doi: '10.1108/rpj-09-2014-0135', kind: 'journal-article' },
    { id: 'livesu2017', t: 'From 3D models to 3D prints: an overview of the processing pipeline', a: 'Livesu M.; Ellero S.; Martínez J. et al.', y: 2017, j: 'Computer Graphics Forum', v: '36', p: '537-564', doi: '10.1111/cgf.13147', kind: 'journal-article' },
    { id: 'mackay2018', t: 'The importance of rheological behavior in the additive manufacturing technique material extrusion', a: 'Mackay M.E.', y: 2018, j: 'Journal of Rheology', v: '62', p: '1549-1561', doi: '10.1122/1.5037687', kind: 'journal-article' },
    { id: 'mendenhall2023', t: 'Experimental Investigation on Effect of Temperature on FDM 3D Printing Polymers: ABS, PETG, and PLA', a: 'Mendenhall R.; Eslami B.', y: 2023, j: 'Applied Sciences', v: '13', p: '11503', doi: '10.3390/app132011503', kind: 'journal-article' },
    { id: 'mezzadri2018', t: 'Topology optimization of self-supporting support structures for additive manufacturing', a: 'Mezzadri F.; Bouriakov V.; Qian X.', y: 2018, j: 'Additive Manufacturing', v: '21', p: '666-682', doi: '10.1016/j.addma.2018.04.016', kind: 'journal-article' },
    { id: 'mishra2023', t: 'Parametric Modeling and Optimization of Dimensional Error and Surface Roughness of Fused Deposition Modeling Printed Polyethylene Terephthalate Glycol Parts', a: 'Mishra P.; Sood S.; Bharadwaj V. et al.', y: 2023, j: 'Polymers', v: '15', p: '546', doi: '10.3390/polym15030546', kind: 'journal-article' },
    { id: 'mohamed2015', t: 'Optimization of fused deposition modeling process parameters: a review of current research and future prospects', a: 'Mohamed O.A.; Masood S.H.; Bhowmik J.L.', y: 2015, j: 'Advances in Manufacturing', v: '3', p: '42-53', doi: '10.1007/s40436-014-0097-7', kind: 'journal-article' },
    { id: 'mohamed2017', t: 'Experimental investigation for dynamic stiffness and dimensional accuracy of FDM manufactured part using IV-Optimal response surface design', a: 'Mohamed O.A.; Masood S.H.; Bhowmik J.L.', y: 2017, j: 'Rapid Prototyping Journal', v: '23', p: '736-749', doi: '10.1108/rpj-10-2015-0137', kind: 'journal-article' },
    { id: 'oropallo2015', t: 'Ten challenges in 3D printing', a: 'Oropallo W.; Piegl L.A.', y: 2015, j: 'Engineering with Computers', v: '32', p: '135-148', doi: '10.1007/s00366-015-0407-0', kind: 'journal-article' },
    { id: 'oskui2015', t: 'Assessing and Reducing the Toxicity of 3D-Printed Parts', a: 'Oskui S.M.; Diamante G.; Liao C. et al.', y: 2015, j: 'Environmental Science & Technology Letters', v: '3', p: '1-6', doi: '10.1021/acs.estlett.5b00249', kind: 'journal-article' },
    { id: 'pandey2003', t: 'Improvement of surface finish by staircase machining in fused deposition modeling', a: 'Pandey P.M.; Venkata Reddy N.; Dhande S.G.', y: 2003, j: 'Journal of Materials Processing Technology', v: '132', p: '323-331', doi: '10.1016/s0924-0136(02)00953-6', kind: 'journal-article' },
    { id: 'pearce2010', t: '3-D Printing of Open Source Appropriate Technologies for Self-Directed Sustainable Development', a: 'Pearce J.M.; Morris Blair C.; Laciak K.J. et al.', y: 2010, j: 'Journal of Sustainable Development', v: '3', doi: '10.5539/jsd.v3n4p17', kind: 'journal-article' },
    { id: 'pearce2012', t: 'Building Research Equipment with Free, Open-Source Hardware', a: 'Pearce J.M.', y: 2012, j: 'Science', v: '337', p: '1303-1304', doi: '10.1126/science.1228183', kind: 'journal-article' },
    { id: 'petersen2017', t: 'Emergence of Home Manufacturing in the Developed World: Return on Investment for Open-Source 3-D Printers', a: 'Petersen E.; Pearce J.', y: 2017, j: 'Technologies', v: '5', p: '7', doi: '10.3390/technologies5010007', kind: 'journal-article' },
    { id: 'popescu2018', t: 'FDM process parameters influence over the mechanical properties of polymer specimens: A review', a: 'Popescu D.; Zapciu A.; Amza C. et al.', y: 2018, j: 'Polymer Testing', v: '69', p: '157-166', doi: '10.1016/j.polymertesting.2018.05.020', kind: 'journal-article' },
    { id: 'rankouhi2016', t: 'Failure Analysis and Mechanical Characterization of 3D Printed ABS With Respect to Layer Thickness and Orientation', a: 'Rankouhi B.; Javadpour S.; Delfanian F. et al.', y: 2016, j: 'Journal of Failure Analysis and Prevention', v: '16', p: '467-481', doi: '10.1007/s11668-016-0113-2', kind: 'journal-article' },
    { id: 'requicha1980', t: 'Representations for Rigid Solids: Theory, Methods, and Systems', a: 'Requicha A.G.', y: 1980, j: 'ACM Computing Surveys', v: '12', p: '437-464', doi: '10.1145/356827.356833', kind: 'journal-article' },
    { id: 'sayyidmousavi2022', t: 'A micromechanical approach to the mechanical characterization of 3D-printed composites', a: 'Sayyidmousavi A.; Fawaz Z.', y: 2022, j: 'Polymers and Polymer Composites', v: '30', doi: '10.1177/09673911221078481', kind: 'journal-article' },
    { id: 'song2017', t: 'Measurements of the mechanical response of unidirectional 3D-printed PLA', a: 'Song Y.; Li Y.; Song W. et al.', y: 2017, j: 'Materials & Design', v: '123', p: '154-164', doi: '10.1016/j.matdes.2017.03.051', kind: 'journal-article' },
    { id: 'sood2010', t: 'Parametric appraisal of mechanical property of fused deposition modelling processed parts', a: 'Sood A.K.; Ohdar R.; Mahapatra S.', y: 2010, j: 'Materials & Design', v: '31', p: '287-295', doi: '10.1016/j.matdes.2009.06.016', kind: 'journal-article' },
    { id: 'sun2008', t: 'Effect of processing conditions on the bonding quality of FDM polymer filaments', a: 'Sun Q.; Rizvi G.; Bellehumeur C. et al.', y: 2008, j: 'Rapid Prototyping Journal', v: '14', p: '72-80', doi: '10.1108/13552540810862028', kind: 'journal-article' },
    { id: 'sun2015', t: 'An Overview of 3D Printing Technologies for Food Fabrication', a: 'Sun J.; Zhou W.; Huang D. et al.', y: 2015, j: 'Food and Bioprocess Technology', v: '8', p: '1605-1615', doi: '10.1007/s11947-015-1528-6', kind: 'journal-article' },
    { id: 'tao2017', t: 'Digital twin-driven product design, manufacturing and service with big data', a: 'Tao F.; Cheng J.; Qi Q. et al.', y: 2017, j: 'The International Journal of Advanced Manufacturing Technology', v: '94', p: '3563-3576', doi: '10.1007/s00170-017-0233-1', kind: 'journal-article' },
    { id: 'thompson2016', t: 'Design for Additive Manufacturing: Trends, opportunities, considerations, and constraints', a: 'Thompson M.K.; Moroni G.; Vaneker T. et al.', y: 2016, j: 'CIRP Annals', v: '65', p: '737-760', doi: '10.1016/j.cirp.2016.05.004', kind: 'journal-article' },
    { id: 'turner2014', t: 'A review of melt extrusion additive manufacturing processes: I. Process design and modeling', a: 'N. Turner B.; Strong R.; A. Gold S.', y: 2014, j: 'Rapid Prototyping Journal', v: '20', p: '192-204', doi: '10.1108/rpj-01-2013-0012', kind: 'journal-article' },
    { id: 'turner2015', t: 'A review of melt extrusion additive manufacturing processes: II. Materials, dimensional accuracy, and surface roughness', a: 'Turner B.N.; Gold S.A.', y: 2015, j: 'Rapid Prototyping Journal', v: '21', p: '250-261', doi: '10.1108/rpj-02-2013-0017', kind: 'journal-article' },
    { id: 'tymrak2014', t: 'Mechanical properties of components fabricated with open-source 3-D printers under realistic environmental conditions', a: 'Tymrak B.; Kreiger M.; Pearce J.', y: 2014, j: 'Materials & Design', v: '58', p: '242-246', doi: '10.1016/j.matdes.2014.02.038', kind: 'journal-article' },
    { id: 'valerga2018', t: 'Influence of PLA Filament Conditions on Characteristics of FDM Parts', a: 'Valerga A.P.; Batista M.; Salguero J. et al.', y: 2018, j: 'Materials', v: '11', p: '1322', doi: '10.3390/ma11081322', kind: 'journal-article' },
    { id: 'vanderwalt2022', t: 'Food Safety and Regulation of 3D-Printed Food', a: '', y: 2022, j: 'Digital Gastronomy', p: '237-280', doi: '10.1142/9789811256592_0007', kind: 'book-chapter' },
    { id: 'wittbrodt2013', t: 'Life-cycle economic analysis of distributed manufacturing with open-source 3-D printers', a: 'Wittbrodt B.; Glover A.; Laureto J. et al.', y: 2013, j: 'Mechatronics', v: '23', p: '713-726', doi: '10.1016/j.mechatronics.2013.06.002', kind: 'journal-article' },
    { id: 'wu2015', t: 'Influence of Layer Thickness and Raster Angle on the Mechanical Properties of 3D-Printed PEEK and a Comparative Mechanical Study between PEEK and ABS', a: 'Wu W.; Geng P.; Li G. et al.', y: 2015, j: 'Materials', v: '8', p: '5834-5846', doi: '10.3390/ma8095271', kind: 'journal-article' },
    { id: 'yin2018', t: 'Interfacial bonding during multi-material fused deposition modeling (FDM) process due to inter-molecular diffusion', a: 'Yin J.; Lu C.; Fu J. et al.', y: 2018, j: 'Materials & Design', v: '150', p: '104-112', doi: '10.1016/j.matdes.2018.04.029', kind: 'journal-article' },
    { id: 'yoon2014', t: 'A comparison of energy consumption in bulk forming, subtractive, and additive processes: Review and case study', a: 'Yoon H.S.; Lee J.Y.; Kim H.S. et al.', y: 2014, j: 'International Journal of Precision Engineering and Manufacturing-Green Technology', v: '1', p: '261-279', doi: '10.1007/s40684-014-0033-0', kind: 'journal-article' },
    { id: 'zaldivar2017', t: 'Influence of processing and orientation print effects on the mechanical and thermal behavior of 3D-Printed ULTEM® 9085 Material', a: 'Zaldivar R.; Witkin D.; McLouth T. et al.', y: 2017, j: 'Additive Manufacturing', v: '13', p: '71-80', doi: '10.1016/j.addma.2016.11.007', kind: 'journal-article' },
    { id: 'zhang2015', t: 'Build orientation optimization for multi-part production in additive manufacturing', a: 'Zhang Y.; Bernard A.; Harik R. et al.', y: 2015, j: 'Journal of Intelligent Manufacturing', v: '28', p: '1393-1407', doi: '10.1007/s10845-015-1057-1', kind: 'journal-article' },
    { id: 'ziemian2012', t: 'Anisotropic Mechanical Properties of ABS Parts Fabricated by Fused Deposition Modelling', a: 'Ziemian C.; Sharma M.; Ziemi S.', y: 2012, j: 'Mechanical Engineering', doi: '10.5772/34233', kind: 'book-chapter' },
  ];
  G.refs = REFS;
  G.ref = function (id) {
    for (var i = 0; i < REFS.length; i++) { if (REFS[i].id === id) return REFS[i]; }
    return null;
  };
  G.refCount = function () { return REFS.length; };
  G.refNote = 'Every reference on this site was fetched from the Crossref REST API and is reproduced exactly as Crossref returned it, including the author list, the container title and the DOI. Nothing here was typed from memory. Where Crossref holds no issued year the entry says so instead of supplying one, and no reference carries a URL, because a DOI is the durable identifier and a URL is not.';

  /* ---------------------------------------------------------------- §16 acceptance criteria.
     `req` is the document's wording. `verdict` and `note` are this site's judgement of what the
     academy does about each criterion, and they are judgements, not claims about A3PIS itself. */
  G.acceptance = [
    { id: 'AC-001', req: 'Complete offline installation', verdict: 'met in this edition',
      note: 'This site installs by copying a folder and opening a file. There is no server, no ' +
        'build step, no package manager and no network request of any kind; Bootstrap, its icon ' +
        'font and jQuery are in the folder. A3PIS itself asks for far more than that, and the ' +
        'academy cannot install A3PIS.' },
    { id: 'AC-002', req: 'Local user authentication', verdict: 'taught, not built',
      note: 'Argon2id, session handling and the local-only identity model are taught in the ' +
        'platform course. A static page has no account to authenticate and nothing worth ' +
        'protecting, so building a login here would teach the wrong lesson about where ' +
        'authentication lives.' },
    { id: 'AC-003', req: 'Role-based access control', verdict: 'taught, not built',
      note: 'The fourteen roles and fourteen permission areas are reproduced in full and the ' +
        'designer-is-not-the-approver separation is worked through, but no page enforces ' +
        'anything.' },
    { id: 'AC-004', req: 'CAD project creation', verdict: 'out of scope for this edition',
      note: 'Needs the Open CASCADE kernel and a database. Neither can run in a page opened from ' +
        'a file system.' },
    { id: 'AC-005', req: 'STEP import and export', verdict: 'out of scope for this edition',
      note: 'STEP is a BREP exchange format; writing one without a geometry kernel would produce ' +
        'a file that looks like STEP and is not.' },
    { id: 'AC-006', req: 'STL import and export', verdict: 'partly met',
      note: 'The academy generates a real STL writer and a real mesh integrity checker as C++ ' +
        'source, and the build record shows them compiling and passing their own self-tests on ' +
        'generated meshes. They are files this site produced, not a feature of this site.' },
    { id: 'AC-007', req: 'Browser-based 3D visualization', verdict: 'not met',
      note: 'The site draws engineering figures as inline SVG, which is two-dimensional and ' +
        'deliberately so: a figure that can be read on paper is worth more to a lesson than a ' +
        'model that can be rotated. Three.js is taught, not used.' },
    { id: 'AC-008', req: 'Geometry validation', verdict: 'partly met',
      note: 'Mesh-level validation \u2014 watertightness, the Euler relation, degenerate and ' +
        'duplicated triangles, normal consistency \u2014 is implemented and checked. Solid-level ' +
        'validation needs the kernel.' },
    { id: 'AC-009', req: 'Agricultural equipment library',
      verdict: 'out of scope for this edition',
      note: 'The document\u2019s library is a database of approved parametric templates with ' +
        'approval records. The academy teaches what belongs in such a library and why an ' +
        'unapproved template is a liability, and stores nothing.' },
    { id: 'AC-010', req: 'Material management', verdict: 'taught, not built',
      note: 'The material, batch, property and compatibility tables are reproduced and the ' +
        'reasoning behind batch-level traceability is taught. No batch is tracked here.' },
    { id: 'AC-011', req: 'FDM slicing', verdict: 'not met',
      note: 'Slicing is PrusaSlicer\u2019s job. The academy teaches the parameters a slicer ' +
        'exposes and what each one does to the part, and computes material consumption, print ' +
        'time and cost from them, which is the arithmetic a slicer reports and most users never ' +
        'check.' },
    { id: 'AC-012', req: 'G-code validation', verdict: 'partly met',
      note: 'A real G-code pre-flight checker is generated as C++ source: it parses the file, ' +
        'bounds every move against the declared build volume, rejects commands outside the ' +
        'allowed set, and refuses temperature commands above the material limit. The build record ' +
        'shows it compiling and catching every defect in its own test fixtures.' },
    { id: 'AC-013', req: 'At least one validated FDM printer adapter', verdict: 'not met',
      note: 'An adapter can only be validated against a printer, and there is no printer. The ' +
        'eleven-method contract is reproduced and the academy says plainly that an adapter ' +
        'written against a document and never run is an untested adapter.' },
    { id: 'AC-014', req: 'Print monitoring', verdict: 'partly met',
      note: 'Two of the seven engineering projects are monitoring hardware \u2014 chamber ' +
        'environment with power, and a rule-based early-warning node \u2014 with generated ' +
        'firmware, a host service and a verification record. Neither has been connected to a ' +
        'printer, and the record says so.' },
    { id: 'AC-015', req: 'Manufacturing order management',
      verdict: 'out of scope for this edition',
      note: 'Orders, routes and operations are database state. The academy reproduces the six ' +
        'manufacturing tables and teaches the order-to-job-to-operation chain.' },
    { id: 'AC-016', req: 'Engineering calculations', verdict: 'met',
      note: 'This is the criterion the academy answers in full. Every calculator states its ' +
        'units, its assumptions and its inputs, as \u00a75.3 requires; every one carries reference ' +
        'cases; and every reference case is checked by the site test suite and again, ' +
        'independently, against a Python implementation written from the same equations.' },
    { id: 'AC-017', req: 'Local AI inference', verdict: 'not met, and deliberately so',
      note: 'The academy ships no trained model and runs no inference. A model trained on no data ' +
        'from any real printer would be a guess wearing the clothes of a measurement. What is ' +
        'taught is the engineering around a model: the dataset, the eleven-step lifecycle, the ' +
        'six safety rules, and who signs its output.' },
    { id: 'AC-018', req: 'Quality inspection', verdict: 'partly met',
      note: 'The dimensional inspection station is a real project with generated hardware and a ' +
        'real measurement-capture service, and the tolerance arithmetic behind an accept or ' +
        'reject decision is a calculator. Vision-based defect detection is not built.' },
    { id: 'AC-019', req: 'Production reports', verdict: 'taught, not built',
      note: 'Report content, the cost model behind it and the difference between a report and a ' +
        'dashboard are taught. Nothing is generated from stored production data, because none is ' +
        'stored.' },
    { id: 'AC-020', req: 'Backup and restoration', verdict: 'taught, not built',
      note: 'The ten-item backup scope, the schedule, and the six-hour RPO with the four-hour RTO ' +
        'are reproduced, together with the sentence that matters most: the targets are verified ' +
        'by restoration tests, not by the existence of a backup.' },
    { id: 'AC-021', req: 'No mandatory external internet dependency', verdict: 'met',
      note: 'No page in this site makes a network request. The only time the network was used at ' +
        'all was to fetch the bibliographic records from Crossref while the site was being built, ' +
        'and those records are now text in a file.' }
  ];
  G.acceptanceCount = function () { return G.acceptance.length; };
  G.acceptanceBy = function (verdictWord) {
    return G.acceptance.filter(function (a) { return a.verdict.indexOf(verdictWord) === 0; });
  };
  G.acceptanceNote = 'Twenty-one criteria, judged one at a time. Three are met, five are partly ' +
    'met, five are taught without being built, and eight are out of reach of a page that runs from ' +
    'a file system. Writing that down is the point: an academy that claimed all twenty-one would ' +
    'be making the exact error \u00a716 exists to prevent, which is signing off an acceptance test ' +
    'that nobody ran.';

  /* ---------------------------------------------------------------- traceability */
  G.trace = [
    ['1', 'Introduction', 'Course A3P-C01 and the specification pages',
      'Purpose, vision, the twenty objectives and the twenty scope statements are reproduced in ' +
      'full and are the first thing the foundations course reads.'],
    ['2', 'System Overview', 'Course A3P-C01, course A3P-C08',
      'The ten components, the twenty-five technology decisions and the five deployment modes.'],
    ['3', 'User Roles and Permissions', 'Course A3P-C08',
      'Fourteen roles against fourteen permission areas, with the approval separation worked ' +
      'through.'],
    ['4', 'Functional Modules', 'Courses A3P-C02 to A3P-C07',
      'All twenty-four modules are reproduced with their requirement lists; the courses are built ' +
      'over them.'],
    ['5', 'Engineering Requirements', 'Courses A3P-C02, A3P-C06, A3P-C07 and the calculators',
      'Clause 5.3 \u2014 deterministic calculation recording units, assumptions and inputs \u2014 ' +
      'is the clause this academy satisfies most completely.'],
    ['6', 'Database Architecture', 'Course A3P-C08',
      'All fifty-four entities in thirteen domains, with the file-system-plus-checksum rule for ' +
      'binary engineering files.'],
    ['7', 'API Architecture', 'Course A3P-C08',
      'Nine endpoint groups and ten WebSocket events, reproduced as written.'],
    ['8', 'AI Architecture', 'Course A3P-C03',
      'Five models, the eleven-step lifecycle and the six safety rules, taught without a model.'],
    ['9', 'Hardware Requirements', 'Course A3P-C09 and the engineering projects',
      'The four hardware classes, and the projects that can actually be built from parts.'],
    ['10', 'Non-Functional Requirements', 'Course A3P-C09',
      'All thirty NFRs; the eight offline requirements are met by this site more completely than ' +
      'by any served application.'],
    ['11', 'File Format Support', 'Course A3P-C02',
      'Twelve formats, with real STL writing and real mesh validation among the generated files.'],
    ['12', 'Printer Communication', 'Course A3P-C06',
      'Five interfaces, the eleven-method adapter contract and the six safety rules, including ' +
      'the one about emergency stop being hardware.'],
    ['13', 'Software Development Requirements', 'Course A3P-C08',
      'The stack, the test tooling and the seven dependency rules.'],
    ['14', 'Development Roadmap', 'Course A3P-C09',
      'Ten phases over eighteen months, taught in the document\u2019s order because the order is ' +
      'the engineering argument.'],
    ['15', 'Testing Requirements', 'Course A3P-C09 and every project verification page',
      'The five testing groups, the ten CAD test models and the thirteen-step offline ' +
      'installation test.'],
    ['16', 'Acceptance Criteria', 'The specification pages',
      'All twenty-one criteria, each with this site\u2019s own verdict and the reason for it.'],
    ['17', 'Security and Risk Management', 'Course A3P-C08, course A3P-C09',
      'Twelve security requirements and ten risks with their mitigations.'],
    ['18', 'Backup and Recovery', 'Course A3P-C09',
      'The ten-item scope, the schedule and the RPO and RTO targets.'],
    ['19', 'Future Expansion', 'Course A3P-C09',
      'Fifteen items, and the rule that they integrate through documented APIs rather than ' +
      'through changes to the core.'],
    ['20', 'Final Baseline', 'The specification pages',
      'The twenty-five mandatory decisions, reproduced as the table they are.']
  ];
  G.traceCount = function () { return G.trace.length; };

  /* ---------------------------------------------------------------- the section standard */
  G.sectionStandard = ['Lesson information', 'Learning objectives', 'Introduction',
    'Engineering principles', 'Materials and equipment', 'Engineering design',
    'Drawings and generated files', 'Step-by-step implementation', 'Engineering calculations',
    'Interactive example', 'Testing and validation', 'Troubleshooting', 'Safety requirements',
    'Practical exercise', 'Knowledge assessment', 'Summary', 'Related lessons', 'References',
    'Revision history'];
  G.sectionNote = 'A3PIS specifies a system and contains no curriculum: no lesson titles, no ' +
    'section structure, no teaching requirements of any kind. The nineteen sections above are ' +
    'this site\u2019s own authoring standard, the same one the Cocoon Sorting and GrainStorage ' +
    'academies use, and they are listed here so that nobody mistakes them for something the ' +
    'document asked for.';

  /* ---------------------------------------------------------------- review */
  G.review = [
    'The modules, entities, endpoints, requirement identifiers, acceptance criteria and baseline ' +
      'decisions are reproduced from the document and have not been edited.',
    'PostgreSQL 18 is the only version the document pins, and it is quoted rather than ' +
      'interpreted; every other technology is named without a version because the document names ' +
      'it without one.',
    'No AI model is shipped and no inference runs anywhere on this site.',
    'No CAD kernel, slicer, solver or printer is present; where a page needs one it says so ' +
      'instead of pretending.',
    'The generated C++ sources, firmware, host services and build files were produced by a ' +
      'generator in this folder and are reproduced byte for byte, with SHA-256 hashes computed ' +
      'twice by independent implementations.',
    'Every build step that could not run on this machine is recorded as not applicable with the ' +
      'reason, not as a pass.',
    'Every calculator reference case is checked by the site test suite and again by an ' +
      'independent Python implementation.',
    'Every reference came from Crossref with the generic user agent and is reproduced as ' +
      'returned, DOI included.',
    'The nineteen-section lesson standard is this site\u2019s, not the document\u2019s, and the ' +
      'page says so.',
    'Coverage figures on these pages count sections that carry material; the empty ones are ' +
      'listed by name rather than averaged away.'
  ];
  G.reviewNote = 'Ten statements, each of which can be checked against the files in this folder. ' +
    'They are here because an academy built from a specification is only worth as much as the ' +
    'honesty of its claims about what it did and did not build.';

  AR.a3pisSrs = G;
})();
