/* AgroRobot Academy — APGMA-SRS-001 v1.0 as supplied.

   The Agricultural Pesticide & Growth Promoter Manufacturing Academy specification, reproduced so
   that every page of this academy can quote the document rather than paraphrase it. Clause numbers
   are the document's own; where this file adds something the document does not contain — a slug, an
   icon, a verdict, a reason — the comment above it says so.

   ONE BOUNDARY, STATED ONCE HERE AND REPEATED ON EVERY PAGE.

   This academy teaches the science, the classification, the physics of formulation, the test
   methods, the packaging, the hazard communication, the regulatory frameworks and the safety of
   agricultural product manufacturing. It contains no synthesis route for any active ingredient, no
   formulation recipe with quantities for any real pesticide, and no instruction that would let
   anyone make a toxic product. That is not a limitation this site invented: clause 4.2 of the
   document itself excludes unapproved synthesis instructions and dangerous production recipes for
   toxic or restricted substances, and requires practical education to use safe materials,
   nonhazardous prototypes, pre-prepared specimens and supervised professional laboratory
   activities. Every one of the 32 practical projects the document names is a study, a measurement,
   a document or a design — not a manufacture.

   Manufacture, registration, and the application of any pesticide to any crop are licensed
   activities everywhere this site could be read. Nothing here is a licence, a registration, an
   authorisation, or professional advice. */
(function (root) {
  'use strict';
  var AR = root.AR = root.AR || {};
  var G = {};

  G.doc = {
    id: 'APGMA-SRS-001',
    title: 'Agricultural Pesticide & Growth Promoter Manufacturing Academy — Software Requirements Specification',
    project: 'Agricultural Pesticide & Growth Promoter Manufacturing Academy',
    abbr: 'APGMA',
    version: '1.0',
    status: 'Proposed Baseline',
    kind: 'Software Requirements Specification',
    platform: 'Web Application',
    language: 'English',
    deployment: 'Local Server / LAN / Offline-Capable',
    learningModel: 'Interactive Tutorial-Based Education',
    intelligence: 'Traditional Knowledge-Based and Rule-Based Learning',
    courseLevel: 'Beginner to Professional',
    regulatoryScope: 'International',
    supplied: '2026-12-16'
  };

  G.source = {
    spec: 'Agricultural Pesticide & Growth Promoter Manufacturing Academy (APGMA) — Software Requirements Specification, version 1.0',
    supplied: '2026-12-16'
  };

  G.idNote = 'This document carries its own identifier, APGMA-SRS-001, its own version, 1.0, and ' +
    'its own status, Proposed Baseline. That last word is worth holding on to. Several of the ' +
    'specifications this site has been given call themselves finalised or engineering baselines; ' +
    'this one calls itself proposed, and clause 23 adds in its own words that the curriculum ' +
    'counts are planned content targets and that completing the specification does not mean the ' +
    'lessons have been written. A document that says that about itself is being careful, and this ' +
    'academy tries to match it.';

  /* ---------------------------------------------------------------- clause 1 */
  G.purpose = 'The purpose of APGMA is to develop a comprehensive professional agricultural ' +
    'manufacturing education platform.';

  G.purposeDetail = [
    'The system will teach learners how agricultural products are scientifically researched, developed, characterized, formulated, evaluated, manufactured, tested, packaged, documented, and prepared for regulatory review.',
    'The platform will provide interactive educational content inspired by W3Schools.',
    'Learners will progress from basic scientific knowledge to professional agricultural product development and industrial manufacturing engineering.'
  ];

  G.vision = 'To establish a comprehensive agricultural manufacturing academy that provides ' +
    'accessible, structured, professional education.';

  /* The nineteen fields clause 1.2 names as the vision's coverage. */
  G.visionCoverage = [
    'Agricultural chemistry.', 'Pesticide science.', 'Pesticide classification.',
    'Pesticide formulation science.', 'Plant growth regulators.', 'Agricultural biostimulants.',
    'Biological pesticides.', 'Biofertilizers.', 'Industrial manufacturing engineering.',
    'Quality assurance and quality control.', 'Packaging engineering.', 'Industrial safety.',
    'Environmental protection.', 'International regulatory compliance.',
    'Agricultural efficacy research.', 'Livestock feed products.', 'Aquaculture products.',
    'Manufacturing business management.', 'Professional product development.'
  ];

  G.audience = [
    'Absolute beginners.', 'Agricultural students.', 'Chemistry students.',
    'Agricultural engineers.', 'Chemical engineers.', 'Agronomists.', 'Plant pathologists.',
    'Agricultural researchers.', 'Product development professionals.',
    'Agricultural manufacturers.', 'Agricultural entrepreneurs.', 'Laboratory technicians.',
    'Quality control professionals.', 'Regulatory affairs professionals.',
    'Agricultural instructors.'
  ];

  G.definitions = [
    ['APGMA', 'Agricultural Pesticide &amp; Growth Promoter Manufacturing Academy'],
    ['SRS', 'Software Requirements Specification'],
    ['LMS', 'Learning Management System'],
    ['QA', 'Quality Assurance'],
    ['QC', 'Quality Control'],
    ['SOP', 'Standard Operating Procedure'],
    ['SDS', 'Safety Data Sheet'],
    ['GLP', 'Good Laboratory Practice'],
    ['GMP', 'Good Manufacturing Practice'],
    ['GHS', 'Globally Harmonized System'],
    ['PGR', 'Plant Growth Regulator'],
    ['IPM', 'Integrated Pest Management'],
    ['API', 'Application Programming Interface'],
    ['RBAC', 'Role-Based Access Control'],
    ['COA', 'Certificate of Analysis'],
    ['CAPA', 'Corrective and Preventive Action']
  ];

  /* ---------------------------------------------------------------- clause 2 */
  G.overview = 'APGMA shall be a web-based educational platform with structured learning content, ' +
    'scientific explanations, interactive exercises, examinations, practical projects, and ' +
    'educational certification.';

  G.platformProvides = [
    'Sixteen educational schools.', 'Eighty chapters.', 'Three hundred twenty structured lessons.',
    'Interactive learning examples.', 'Scientific illustrations.',
    'Practical educational exercises.', 'Chapter examinations.', 'School examinations.',
    'Practical projects.', 'Final examinations.', 'Student progress tracking.',
    'Educational certificates.', 'Instructor management.', 'Scientific reference management.',
    'International regulatory learning resources.'
  ];

  /* ---------------------------------------------------------------- clause 3 */
  G.objectives = [
    ['OBJ-001', 'Provide beginner-to-professional agricultural manufacturing education.'],
    ['OBJ-002', 'Establish structured agricultural science courses.'],
    ['OBJ-003', 'Teach pesticide science and classifications.'],
    ['OBJ-004', 'Teach formulation science and engineering principles.'],
    ['OBJ-005', 'Teach plant growth regulator science.'],
    ['OBJ-006', 'Teach biological agricultural product science.'],
    ['OBJ-007', 'Teach industrial manufacturing engineering.'],
    ['OBJ-008', 'Teach quality control and assurance.'],
    ['OBJ-009', 'Teach packaging and storage engineering.'],
    ['OBJ-010', 'Teach industrial safety and environmental management.'],
    ['OBJ-011', 'Teach international regulatory frameworks.'],
    ['OBJ-012', 'Teach livestock and aquaculture input science.'],
    ['OBJ-013', 'Provide interactive examinations and assessments.'],
    ['OBJ-014', 'Provide practical project-based education.'],
    ['OBJ-015', 'Provide educational certification.'],
    ['OBJ-016', 'Support complete local and offline operation.'],
    ['OBJ-017', 'Maintain scientific reference traceability.'],
    ['OBJ-018', 'Support multilingual expansion in future releases.']
  ];

  /* ---------------------------------------------------------------- clause 4 */
  G.scope = [
    ['A. Agricultural Science', ['Basic chemistry.', 'Organic chemistry.', 'Inorganic chemistry.',
      'Biochemistry.', 'Microbiology.', 'Plant physiology.', 'Animal nutrition.',
      'Aquaculture science.']],
    ['B. Agricultural Product Science', ['Insecticides.', 'Fungicides.', 'Herbicides.',
      'Acaricides.', 'Nematicides.', 'Molluscicides.', 'Rodenticides.', 'Biological pesticides.',
      'Plant growth regulators.', 'Biostimulants.', 'Biofertilizers.', 'Feed additives.',
      'Aquaculture products.']],
    ['C. Manufacturing Education', ['Formulation principles.', 'Raw material characterization.',
      'Industrial equipment.', 'Process engineering.', 'Manufacturing documentation.',
      'Quality systems.', 'Packaging engineering.', 'Production management.']],
    ['D. Professional Education', ['Scientific research.', 'Regulatory compliance.',
      'Industrial safety.', 'Environmental protection.', 'Business management.',
      'Product development.', 'Professional project preparation.']]
  ];

  /* Clause 4.2. This is the most important clause in the document and the one this academy is
     built around, so it is reproduced word for word and quoted on every page. */
  G.excludedScope = [
    'Operate an actual chemical manufacturing plant.',
    'Automatically authorize pesticide production.',
    'Provide unapproved pesticide synthesis instructions.',
    'Provide dangerous production recipes for toxic or restricted substances.',
    'Authorize production of prohibited veterinary growth promoters.',
    'Replace national regulatory authorities.',
    'Replace licensed veterinary or agricultural professionals.',
    'Issue government manufacturing licenses.',
    'Guarantee commercial product registration.'
  ];

  G.practicalRule = 'Practical education shall use safe materials, nonhazardous prototypes, ' +
    'pre-prepared specimens, and supervised professional laboratory activities.';

  G.boundaryNote = 'Those nine exclusions and that one sentence are the document&rsquo;s own, in ' +
    'clause 4.2, and they are the spine of this academy rather than a disclaimer bolted to it. ' +
    'What follows from them, concretely: there is no synthesis route for any active ingredient ' +
    'anywhere on this site; there is no formulation recipe with quantities for any real pesticide; ' +
    'no lesson tells a reader how to make a toxic product, and several say in those words that the ' +
    'question is out of scope and why. What this academy does teach is the part that is both safe ' +
    'and genuinely professional: what the classifications mean and who maintains them, how a mode ' +
    'of action leads to a resistance strategy, the colloid physics that decides whether a ' +
    'suspension settles, the test methods and their uncertainty, what a label must carry, how GHS ' +
    'classification is decided, which body issues which rule, and how an efficacy trial is ' +
    'designed so that its result means something. A reader who finishes it should be able to read ' +
    'a specification, a certificate of analysis, a safety data sheet and a registration dossier, ' +
    'and to work usefully under supervision. That is the honest ceiling of a web page.';

  /* ---------------------------------------------------------------- clause 5 */
  G.roles = [
    ['Super Administrator', 'Complete platform control'],
    ['Academy Administrator', 'Academy management'],
    ['Academic Director', 'Curriculum supervision'],
    ['Course Administrator', 'Course management'],
    ['Instructor', 'Lesson and examination management'],
    ['Laboratory Instructor', 'Practical education supervision'],
    ['Regulatory Instructor', 'Regulatory education'],
    ['Student', 'Course participation'],
    ['Researcher', 'Scientific learning and projects'],
    ['Examiner', 'Assessment and examination'],
    ['Certificate Officer', 'Certificate verification'],
    ['Auditor', 'Educational and administrative auditing']
  ];

  G.rbac = [
    'Role management.', 'Permission management.', 'Course-level permissions.',
    'Lesson-level permissions.', 'Examination permissions.', 'Certificate permissions.',
    'Administrative permissions.', 'User activity tracking.', 'Approval workflows.'
  ];

  /* ---------------------------------------------------------------- clause 6 */
  G.curriculumRule = 'The platform shall provide sixteen professional schools. Each school shall ' +
    'contain five chapters. Each chapter shall contain four lessons.';

  G.curriculumTotals = ['16 schools.', '80 chapters.', '320 lessons.', '32 practical projects.',
    '16 school examinations.', '5 educational certification levels.'];

  /* The sixteen schools of clause 6, with the eighty chapters and the 320 numbered lesson
     topics exactly as APGMA-SRS-001 lists them. Every title and every numbered line below
     was extracted from the document by a script rather than retyped, and the extraction
     asserts the document’s own stated shape: sixteen schools, five chapters each, four
     lesson topics per chapter. The slug and the icon on each school are this site’s, for
     addressing pages; the document supplies neither. */
  G.schools = [
    { no: 1, clause: '6.1', code: 'S01', slug: 'chemistry', icon: 'bi-droplet',
      title: 'Agricultural Chemistry Fundamentals',
      projects: ['Agricultural chemistry laboratory portfolio', 'Chemical measurement portfolio'],
      chapters: [
        { no: 1, title: 'Introduction to Chemistry',
          topics: ['Matter and substances', 'Atoms and molecules', 'Elements and compounds', 'Chemical classification'] },
        { no: 2, title: 'Basic Chemical Calculations',
          topics: ['Units and measurements', 'Mass and volume', 'Concentration concepts', 'Measurement uncertainty'] },
        { no: 3, title: 'Organic Chemistry',
          topics: ['Carbon chemistry', 'Functional groups', 'Organic compounds', 'Molecular structures'] },
        { no: 4, title: 'Inorganic Chemistry',
          topics: ['Acids and bases', 'Salts and minerals', 'Oxidation and reduction', 'Solubility and precipitation'] },
        { no: 5, title: 'Laboratory Fundamentals',
          topics: ['Laboratory equipment', 'Balances and measurement', 'pH measurement', 'Laboratory documentation'] },
      ] },
    { no: 2, clause: '6.2', code: 'S02', slug: 'pesticides', icon: 'bi-bug',
      title: 'Pesticide Science and Classification',
      projects: ['International pesticide classification database', 'Integrated pest management decision tree'],
      chapters: [
        { no: 1, title: 'Introduction to Pesticides',
          topics: ['Pesticide definitions', 'Product classification', 'Active ingredients', 'Product labels'] },
        { no: 2, title: 'Insecticide Science',
          topics: ['Insect biology', 'Insecticide classifications', 'Modes of action', 'Insecticide resistance'] },
        { no: 3, title: 'Fungicide Science',
          topics: ['Fungal biology', 'Fungicide classifications', 'FRAC groups', 'Fungicide resistance'] },
        { no: 4, title: 'Herbicide Science',
          topics: ['Weed biology', 'Herbicide classifications', 'HRAC groups', 'Herbicide resistance'] },
        { no: 5, title: 'Specialized Pesticides',
          topics: ['Acaricides and mites', 'Nematicides', 'Molluscicides and rodenticides', 'Integrated pest management'] },
      ] },
    { no: 3, clause: '6.3', code: 'S03', slug: 'formulation', icon: 'bi-beaker',
      title: 'Pesticide Formulation Technology',
      projects: ['Food-grade emulsion study', 'Nonhazardous suspension stability study'],
      chapters: [
        { no: 1, title: 'Formulation Fundamentals',
          topics: ['Active and auxiliary components', 'Formulation objectives', 'Physical properties', 'Formulation terminology'] },
        { no: 2, title: 'Liquid Formulations',
          topics: ['Emulsion science', 'Suspension science', 'Solution science', 'Rheology and viscosity'] },
        { no: 3, title: 'Solid Formulations',
          topics: ['Powder systems', 'Granule characteristics', 'Particle size', 'Dispersion concepts'] },
        { no: 4, title: 'Formulation Excipients',
          topics: ['Surfactant science', 'Dispersant science', 'Stabilizer functions', 'Preservative functions'] },
        { no: 5, title: 'Formulation Evaluation',
          topics: ['Physical stability', 'Phase separation', 'Sedimentation concepts', 'Formulation specification development'] },
      ] },
    { no: 4, clause: '6.4', code: 'S04', slug: 'pgr', icon: 'bi-flower2',
      title: 'Plant Growth Regulator Science',
      projects: ['Seed germination experiment', 'Plant growth observation portfolio'],
      chapters: [
        { no: 1, title: 'Plant Physiology',
          topics: ['Plant cell biology', 'Root development', 'Shoot development', 'Plant life cycles'] },
        { no: 2, title: 'Auxins',
          topics: ['Auxin discovery', 'IAA', 'IBA', 'NAA and developmental regulation'] },
        { no: 3, title: 'Gibberellins and Cytokinins',
          topics: ['Gibberellin science', 'Gibberellin families', 'Cytokinin science', 'Hormone interactions'] },
        { no: 4, title: 'Other Growth Regulators',
          topics: ['Ethylene regulation', 'Brassinosteroids', 'Abscisic acid', 'Growth retardants'] },
        { no: 5, title: 'Growth Regulator Evaluation',
          topics: ['Germination studies', 'Rooting studies', 'Flowering and fruit development', 'Phytotoxicity assessment'] },
      ] },
    { no: 5, clause: '6.5', code: 'S05', slug: 'biostimulants', icon: 'bi-water',
      title: 'Biostimulant Manufacturing Science',
      projects: ['Seaweed material characterization', 'Biostimulant quality specification'],
      chapters: [
        { no: 1, title: 'Biostimulant Fundamentals',
          topics: ['Definitions', 'Product classifications', 'Biological functions', 'Regulatory distinctions'] },
        { no: 2, title: 'Seaweed Products',
          topics: ['Seaweed biology', 'Seaweed composition', 'Extraction principles', 'Quality characterization'] },
        { no: 3, title: 'Humic Substances',
          topics: ['Humic acid', 'Fulvic acid', 'Organic matter', 'Characterization methods'] },
        { no: 4, title: 'Amino Acid Products',
          topics: ['Amino acid science', 'Protein hydrolysates', 'Plant nutrition', 'Product quality'] },
        { no: 5, title: 'Biostimulant Development',
          topics: ['Raw material evaluation', 'Standardization', 'Stability', 'Efficacy assessment'] },
      ] },
    { no: 6, clause: '6.6', code: 'S06', slug: 'biologicals', icon: 'bi-virus',
      title: 'Biological Agricultural Products',
      projects: ['Microbial product documentation', 'Biosafety assessment portfolio'],
      chapters: [
        { no: 1, title: 'Microbiology Fundamentals',
          topics: ['Microbial classification', 'Bacteria', 'Fungi', 'Microbial ecology'] },
        { no: 2, title: 'Biological Pesticides',
          topics: ['Biopesticide concepts', 'Microbial agents', 'Botanical agents', 'Biological efficacy'] },
        { no: 3, title: 'Beneficial Microorganisms',
          topics: ['Bacillus groups', 'Trichoderma groups', 'Rhizobium', 'Azospirillum'] },
        { no: 4, title: 'Biofertilizer Science',
          topics: ['Nitrogen fixation', 'Phosphate mobilization', 'Mycorrhizal relationships', 'Soil microbial ecology'] },
        { no: 5, title: 'Microbial Product Quality',
          topics: ['Microbial identity', 'Contamination control', 'Viability assessment', 'Biosafety documentation'] },
      ] },
    { no: 7, clause: '6.7', code: 'S07', slug: 'manufacturing', icon: 'bi-gear-wide-connected',
      title: 'Industrial Manufacturing Engineering',
      projects: ['Conceptual production facility design', 'Water-only process flow engineering'],
      chapters: [
        { no: 1, title: 'Manufacturing Fundamentals',
          topics: ['Manufacturing concepts', 'Production systems', 'Batch production', 'Process documentation'] },
        { no: 2, title: 'Industrial Equipment',
          topics: ['Mixing equipment', 'Milling and particle engineering', 'Filtration systems', 'Filling equipment'] },
        { no: 3, title: 'Factory Engineering',
          topics: ['Factory layout', 'Material flow', 'Utility systems', 'Process segregation'] },
        { no: 4, title: 'Process Engineering',
          topics: ['Process flow diagrams', 'Mass balance concepts', 'Energy balance concepts', 'Process monitoring'] },
        { no: 5, title: 'Production Management',
          topics: ['Batch records', 'Production scheduling', 'Equipment maintenance', 'Production efficiency'] },
      ] },
    { no: 8, clause: '6.8', code: 'S08', slug: 'quality', icon: 'bi-clipboard-check',
      title: 'Quality Control and Quality Assurance',
      projects: ['Laboratory quality system', 'Certificate of Analysis preparation'],
      chapters: [
        { no: 1, title: 'Quality Management',
          topics: ['QC and QA', 'Quality systems', 'SOP development', 'Documentation control'] },
        { no: 2, title: 'Analytical Chemistry',
          topics: ['Analytical methods', 'Instrument calibration', 'Reference standards', 'Measurement uncertainty'] },
        { no: 3, title: 'Physical Testing',
          topics: ['pH', 'Viscosity', 'Density', 'Particle-size concepts'] },
        { no: 4, title: 'Stability Testing',
          topics: ['Shelf-life concepts', 'Temperature stability', 'Packaging stability', 'Stability reporting'] },
        { no: 5, title: 'Batch Release',
          topics: ['Sampling plans', 'Acceptance criteria', 'Deviations and CAPA', 'Certificate of Analysis'] },
      ] },
    { no: 9, clause: '6.9', code: 'S09', slug: 'packaging', icon: 'bi-box-seam',
      title: 'Packaging, Labeling and Storage',
      projects: ['Packaging compatibility study', 'Educational product label design'],
      chapters: [
        { no: 1, title: 'Packaging Fundamentals',
          topics: ['Packaging functions', 'Material classifications', 'Container properties', 'Packaging specifications'] },
        { no: 2, title: 'Chemical Compatibility',
          topics: ['Material compatibility', 'Permeability', 'Corrosion concepts', 'Container integrity'] },
        { no: 3, title: 'Label Engineering',
          topics: ['Label structure', 'Product identity', 'Hazard communication', 'Regulatory statements'] },
        { no: 4, title: 'Storage Management',
          topics: ['Warehouse layout', 'Temperature management', 'Segregation', 'Inventory rotation'] },
        { no: 5, title: 'Shelf Life and Distribution',
          topics: ['Shelf-life validation', 'Transportation', 'Product traceability', 'Distribution records'] },
      ] },
    { no: 10, clause: '6.10', code: 'S10', slug: 'safety', icon: 'bi-shield-exclamation',
      title: 'Industrial Safety and Environmental Protection',
      projects: ['Industrial risk assessment', 'Environmental management plan'],
      chapters: [
        { no: 1, title: 'Chemical Safety',
          topics: ['Hazard and risk', 'GHS classification', 'Safety Data Sheets', 'Hazard communication'] },
        { no: 2, title: 'Laboratory Safety',
          topics: ['Personal protective equipment', 'Ventilation concepts', 'Safe handling', 'Laboratory emergency procedures'] },
        { no: 3, title: 'Industrial Safety',
          topics: ['Process hazard identification', 'Equipment safety', 'Fire and explosion prevention', 'Emergency planning'] },
        { no: 4, title: 'Environmental Management',
          topics: ['Waste classification', 'Wastewater concepts', 'Environmental monitoring', 'Pollution prevention'] },
        { no: 5, title: 'Occupational Health',
          topics: ['Exposure assessment', 'Worker training', 'Incident investigation', 'Safety audits'] },
      ] },
    { no: 11, clause: '6.11', code: 'S11', slug: 'regulatory', icon: 'bi-bank',
      title: 'International Regulatory Compliance',
      projects: ['International regulatory comparison', 'Mock registration dossier'],
      chapters: [
        { no: 1, title: 'International Frameworks',
          topics: ['FAO/WHO Code', 'International chemical management', 'National authorities', 'Regulatory responsibilities'] },
        { no: 2, title: 'Pesticide Registration',
          topics: ['Registration principles', 'Data requirements', 'Risk assessment', 'Registration dossiers'] },
        { no: 3, title: 'Quality and Good Practice',
          topics: ['GLP', 'GMP concepts', 'ISO/IEC 17025', 'Inspection and auditing'] },
        { no: 4, title: 'Product Documentation',
          topics: ['Technical dossiers', 'Labels and SDS', 'Efficacy evidence', 'Regulatory change management'] },
        { no: 5, title: 'International Market Access',
          topics: ['Country-specific requirements', 'Import and export', 'Residue limits', 'Product stewardship'] },
      ] },
    { no: 12, clause: '6.12', code: 'S12', slug: 'efficacy', icon: 'bi-graph-up',
      title: 'Agricultural Efficacy Research',
      projects: ['Plant growth experiment', 'Statistical efficacy analysis'],
      chapters: [
        { no: 1, title: 'Research Fundamentals',
          topics: ['Scientific method', 'Hypotheses', 'Experimental variables', 'Research documentation'] },
        { no: 2, title: 'Experimental Design',
          topics: ['Control groups', 'Randomization', 'Replication', 'Experimental bias'] },
        { no: 3, title: 'Plant Efficacy Research',
          topics: ['Growth measurement', 'Germination assessment', 'Phytotoxicity', 'Yield evaluation'] },
        { no: 4, title: 'Pest and Disease Research',
          topics: ['Efficacy endpoints', 'Disease severity', 'Pest monitoring', 'IPM evaluation'] },
        { no: 5, title: 'Statistical Analysis',
          topics: ['Descriptive statistics', 'Variance', 'Statistical significance', 'Research reporting'] },
      ] },
    { no: 13, clause: '6.13', code: 'S13', slug: 'feed', icon: 'bi-egg-fried',
      title: 'Livestock Growth-Support and Feed Products',
      projects: ['Animal feed label evaluation', 'Feed quality analysis'],
      chapters: [
        { no: 1, title: 'Animal Nutrition',
          topics: ['Digestive systems', 'Nutrient requirements', 'Protein and energy', 'Feed quality'] },
        { no: 2, title: 'Probiotics and Prebiotics',
          topics: ['Probiotic concepts', 'Prebiotic concepts', 'Gut microbiome', 'Evidence evaluation'] },
        { no: 3, title: 'Feed Enzymes and Yeast',
          topics: ['Enzyme functions', 'Phytase science', 'Yeast products', 'Feed digestibility'] },
        { no: 4, title: 'Vitamins and Amino Acids',
          topics: ['Essential amino acids', 'Vitamins', 'Minerals', 'Nutritional deficiencies'] },
        { no: 5, title: 'Product Quality and Regulation',
          topics: ['Feed additive classification', 'Species authorization', 'Feed safety', 'Traceability and compliance'] },
      ] },
    { no: 14, clause: '6.14', code: 'S14', slug: 'aquaculture', icon: 'bi-droplet-half',
      title: 'Aquaculture Agricultural Products',
      projects: ['Water quality monitoring', 'Aquaculture input assessment'],
      chapters: [
        { no: 1, title: 'Aquaculture Science',
          topics: ['Aquaculture systems', 'Fish biology', 'Shrimp biology', 'Production environments'] },
        { no: 2, title: 'Water Quality',
          topics: ['pH', 'Dissolved oxygen', 'Ammonia and nitrite', 'Salinity and temperature'] },
        { no: 3, title: 'Aquaculture Products',
          topics: ['Probiotics', 'Water conditioners', 'Nutrition products', 'Authorized treatments'] },
        { no: 4, title: 'Aquatic Health',
          topics: ['Aquatic pathogens', 'Parasites', 'Disease monitoring', 'Biosecurity'] },
        { no: 5, title: 'Product Safety',
          topics: ['Aquatic toxicity', 'Environmental impacts', 'Residue concerns', 'Regulatory compliance'] },
      ] },
    { no: 15, clause: '6.15', code: 'S15', slug: 'business', icon: 'bi-briefcase',
      title: 'Manufacturing Business Management',
      projects: ['Manufacturing cost model', 'Factory feasibility study'],
      chapters: [
        { no: 1, title: 'Manufacturing Business Fundamentals',
          topics: ['Business models', 'Product portfolios', 'Market research', 'Competitive analysis'] },
        { no: 2, title: 'Procurement and Inventory',
          topics: ['Raw material sourcing', 'Supplier qualification', 'Inventory control', 'Material traceability'] },
        { no: 3, title: 'Production Economics',
          topics: ['Capital expenditure', 'Operating expenditure', 'Cost accounting', 'Product costing'] },
        { no: 4, title: 'Industrial Management',
          topics: ['Workforce planning', 'Production scheduling', 'Equipment utilization', 'Maintenance management'] },
        { no: 5, title: 'Commercial Management',
          topics: ['Product pricing', 'Distribution', 'Customer service', 'Business performance'] },
      ] },
    { no: 16, clause: '6.16', code: 'S16', slug: 'capstone', icon: 'bi-mortarboard',
      title: 'Professional Capstone and Product Development',
      projects: ['Product development dossier', 'Professional manufacturing facility proposal'],
      chapters: [
        { no: 1, title: 'Product Concept Development',
          topics: ['Agricultural problem identification', 'Product concept', 'Scientific justification', 'Feasibility assessment'] },
        { no: 2, title: 'Product Engineering',
          topics: ['Product specification', 'Formulation design documentation', 'Process design', 'Quality planning'] },
        { no: 3, title: 'Manufacturing Documentation',
          topics: ['Manufacturing flow diagrams', 'Batch documentation', 'Equipment documentation', 'SOP preparation'] },
        { no: 4, title: 'Regulatory and Safety Dossier',
          topics: ['Regulatory classification', 'Safety documentation', 'Efficacy evidence', 'Registration planning'] },
        { no: 5, title: 'Professional Project Defense',
          topics: ['Technical report', 'Scientific presentation', 'Cost and feasibility defense', 'Final examination'] },
      ] },
  ];

  /* The 32 practical projects of clause 12, with the document’s own identifiers. */
  G.projects = [
    ['P01', 'Agricultural chemistry laboratory portfolio'],
    ['P02', 'Chemical measurement portfolio'],
    ['P03', 'Pesticide classification database'],
    ['P04', 'IPM decision tree'],
    ['P05', 'Food-grade emulsion study'],
    ['P06', 'Nonhazardous suspension stability study'],
    ['P07', 'Seed germination experiment'],
    ['P08', 'Plant development observation'],
    ['P09', 'Seaweed characterization'],
    ['P10', 'Biostimulant quality specification'],
    ['P11', 'Microbial product documentation'],
    ['P12', 'Biosafety assessment'],
    ['P13', 'Manufacturing facility design'],
    ['P14', 'Water-only process flow engineering'],
    ['P15', 'Laboratory quality system'],
    ['P16', 'Certificate of Analysis'],
    ['P17', 'Packaging compatibility'],
    ['P18', 'Educational label design'],
    ['P19', 'Industrial risk assessment'],
    ['P20', 'Environmental management plan'],
    ['P21', 'International regulatory comparison'],
    ['P22', 'Mock registration dossier'],
    ['P23', 'Plant growth experiment'],
    ['P24', 'Statistical efficacy analysis'],
    ['P25', 'Animal feed label evaluation'],
    ['P26', 'Feed quality analysis'],
    ['P27', 'Aquaculture water quality monitoring'],
    ['P28', 'Aquaculture input assessment'],
    ['P29', 'Manufacturing cost model'],
    ['P30', 'Factory feasibility study'],
    ['P31', 'Product development dossier'],
    ['P32', 'Manufacturing facility proposal'],
  ];
  /* ---------------------------------------------------------------- clause 7, functional
     requirements. The document numbers twenty of them, FR-001 to FR-020, each with a statement and
     a list of what it covers. Unlike most of the specifications this site has been given, the sub
     items are not individually numbered, so they are kept as the document's own lists under the
     requirement that owns them. */
  G.fr = [
    ['FR-001', '7.1 Academy Dashboard',
      'The system shall provide a central academy dashboard.',
      ['Available schools.', 'Available courses.', 'Available chapters.', 'Available lessons.',
        'Student progress.', 'Examination results.', 'Pending assignments.',
        'Practical project status.', 'Certificates earned.', 'Recent activities.',
        'Announcements.']],
    ['FR-002', '7.2 School Management',
      'The system shall support creation and management of educational schools.',
      ['Create school.', 'Edit school.', 'Delete or archive school.', 'Assign school instructors.',
        'Define school objectives.', 'Assign chapters.', 'Define prerequisites.',
        'Set publication status.']],
    ['FR-003', '7.3 Chapter Management',
      'The system shall support chapter management.',
      ['Create chapters.', 'Edit chapters.', 'Reorder chapters.', 'Assign lessons.',
        'Define learning objectives.', 'Set completion conditions.', 'Attach references.',
        'Attach learning resources.']],
    ['FR-004', '7.4 Lesson Management',
      'The system shall support interactive lesson creation. Each lesson shall include the sixteen items listed here.',
      ['Lesson title.', 'Lesson identifier.', 'Description.', 'Learning objectives.',
        'Prerequisites.', 'Detailed explanations.', 'Scientific terminology.', 'Examples.',
        'Illustrations.', 'Tables.', 'Formulas.', 'Exercises.', 'Knowledge checks.',
        'References.', 'Summary.', 'Estimated duration.']],
    ['FR-005', '7.5 Interactive Learning Engine',
      'The system shall provide a W3Schools-style learning interface.',
      ['Left-side lesson navigation.', 'Central lesson content.', 'Searchable course structure.',
        'Next and previous navigation.', 'Mark-as-completed functionality.',
        'Interactive examples.', 'Quiz integration.', 'Progress tracking.',
        'Bookmark functionality.', 'Personal notes.']],
    ['FR-006', '7.6 Learning Content Editor',
      'Instructors shall be able to create and edit educational content.',
      ['Rich text.', 'Markdown.', 'Headings.', 'Tables.', 'Images.', 'Diagrams.',
        'Mathematical expressions.', 'Scientific formulas.', 'Code examples.', 'Quiz components.',
        'Warning panels.', 'References.', 'Downloadable resources.']],
    ['FR-007', '7.7 Lesson Search',
      'The system shall provide full-text search.',
      ['School name.', 'Chapter name.', 'Lesson title.', 'Lesson content.',
        'Scientific terminology.', 'Glossary.', 'References.', 'Practical project titles.']],
    ['FR-008', '7.8 Glossary Management',
      'The system shall provide an agricultural scientific glossary.',
      ['Term ID.', 'Scientific term.', 'Common name.', 'Definition.', 'Category.',
        'Related terms.', 'Scientific reference.', 'Publication status.']],
    ['FR-009', '7.9 Interactive Exercises',
      'The system shall support eight kinds of exercise.',
      ['Multiple-choice questions.', 'True/false questions.', 'Matching exercises.',
        'Fill-in-the-blank questions.', 'Numerical calculation exercises.', 'Diagram labeling.',
        'Scientific interpretation.', 'Case studies.']],
    ['FR-010', '7.10 Student Progress',
      'The system shall track learner progress.',
      ['Enrolled schools.', 'Completed chapters.', 'Completed lessons.', 'Quiz results.',
        'Examination results.', 'Project submissions.', 'Time spent learning.', 'Certificates.',
        'Learning milestones.']],
    ['FR-011', '7.11 Practical Project Management',
      'The system shall provide a project management module.',
      ['Project ID.', 'Project title.', 'School.', 'Chapter.', 'Learning objectives.',
        'Required resources.', 'Safety classification.', 'Instructions.', 'Expected results.',
        'Submission requirements.', 'Assessment criteria.', 'Instructor feedback.']],
    ['FR-012', '7.12 Examination Management',
      'The system shall support examinations at different levels.',
      ['Question bank.', 'Randomized question selection.', 'Configurable examination duration.',
        'Automatic grading for objective questions.', 'Manual grading for written responses.',
        'Pass marks.', 'Attempt limits.', 'Examination history.', 'Result publication.']],
    ['FR-013', '7.13 Question Bank',
      'The system shall provide centralized examination question management.',
      ['Question ID.', 'School ID.', 'Chapter ID.', 'Lesson ID.', 'Question type.',
        'Question text.', 'Answer options.', 'Correct answer.', 'Explanation.',
        'Difficulty level.', 'Marks.', 'Reference.', 'Status.']],
    ['FR-014', '7.14 Certification Management',
      'The system shall provide educational certification.',
      ['Certificate eligibility.', 'Completion verification.', 'Examination verification.',
        'Project verification.', 'Certificate generation.', 'Unique certificate number.',
        'QR verification.', 'Certificate history.', 'Revocation and correction management.']],
    ['FR-015', '7.15 Scientific Reference Management',
      'The system shall provide a scientific reference library.',
      ['Reference ID.', 'Title.', 'Author or organization.', 'Publication year.', 'Source.',
        'URL, when applicable.', 'Document file.', 'Edition.', 'Verification date.',
        'Applicable school.', 'Applicable lesson.']],
    ['FR-016', '7.16 Regulatory Education Management',
      'The system shall provide international regulatory learning materials.',
      ['FAO.', 'WHO.', 'OECD.', 'ISO.', 'Codex Alimentarius.', 'UNEP.', 'UNIDO.',
        'National regulatory authorities.']],
    ['FR-017', '7.17 Laboratory Safety Education',
      'The system shall provide safety-focused educational content.',
      ['Safety Data Sheet interpretation.', 'GHS classification learning.', 'PPE education.',
        'Laboratory risk assessments.', 'Emergency response training.',
        'Chemical storage education.', 'Environmental management.', 'Biosafety education.']],
    ['FR-018', '7.18 Instructor Management',
      'Instructors shall be able to manage their teaching.',
      ['Manage assigned schools.', 'Create lessons.', 'Upload teaching materials.',
        'Create exercises.', 'Create examinations.', 'Review submissions.', 'Grade projects.',
        'Provide feedback.', 'Track student performance.']],
    ['FR-019', '7.19 Administration',
      'Administrators shall manage the platform.',
      ['Users.', 'Roles.', 'Permissions.', 'Schools.', 'Courses.', 'Chapters.', 'Lessons.',
        'Instructors.', 'Students.', 'Examinations.', 'Certificates.', 'References.',
        'System settings.']],
    ['FR-020', '7.20 Reporting',
      'The system shall provide educational reports.',
      ['Student performance.', 'Course completion.', 'Lesson completion.',
        'Examination statistics.', 'School performance.', 'Instructor performance.',
        'Project assessment.', 'Certification statistics.', 'Learning activity.',
        'Enrollment statistics.']]
  ];

  /* The sixteen items of FR-004 are the lesson structure this academy renders every lesson under.
     The document states them once, in one order, as what every lesson shall include. */
  G.lessonStructure = G.fr[3][3].slice();

  G.lessonStructureNote = 'FR-004 of APGMA-SRS-001 states that every lesson shall include these ' +
    'sixteen items, in this order. It states them once and does not contradict itself elsewhere, ' +
    'so every lesson page in this academy is rendered under exactly these sixteen headings, each ' +
    'labelled with its item number, rather than under this site&rsquo;s own nineteen-section ' +
    'standard. Three of the sixteen are metadata rather than prose &mdash; the title, the ' +
    'identifier and the estimated duration &mdash; and those are rendered in the header strip ' +
    'where a reader can see them at a glance instead of as empty sections further down. The ' +
    'remaining thirteen are the body of every lesson, and a lesson with nothing honest for one of ' +
    'them says which item it is and why rather than padding it.';

  /* ---------------------------------------------------------------- clause 8 */
  G.interfaceParts = [
    'Top navigation.', 'Left-side course navigation.', 'Central lesson area.',
    'Right-side supplementary information when required.', 'Previous and next controls.',
    'Lesson completion controls.', 'Search.', 'Responsive layout.'
  ];

  G.interactiveComponents = [
    'Interactive quizzes.', 'Scientific diagrams.', 'Expandable definitions.',
    'Formula calculators for safe educational calculations.', 'Measurement exercises.',
    'Statistical exercises.', 'Educational process-flow diagrams.', 'Comparison tables.',
    'Image-based learning.', 'Downloadable lesson resources.'
  ];

  G.calculatorRule = 'Clause 8.2 asks for &ldquo;formula calculators for safe educational ' +
    'calculations&rdquo;, and the adjective is the document&rsquo;s own. Every calculator in this ' +
    'academy is arithmetic a learner could do on paper: dilution and concentration, solution and ' +
    'suspension physics, measurement uncertainty, statistics, water chemistry, feed ratios and ' +
    'costs. None of them designs a product, and none of them outputs a formulation.';

  G.completionConditions = ['Content viewed.', 'Required exercise completed.', 'Quiz passed.',
    'Assignment submitted.', 'Instructor approval.'];

  /* ---------------------------------------------------------------- clause 9 */
  G.hierarchy = ['Academy', 'School', 'Course', 'Chapter', 'Lesson', 'Lesson Section', 'Exercise'];

  G.versionStates = ['Draft.', 'Under review.', 'Approved.', 'Published.', 'Archived.'];

  G.versionRule = 'Published educational content shall have version history. Changes to ' +
    'safety-critical and regulatory educational content shall require authorized review.';

  G.formats = ['Markdown.', 'HTML.', 'PDF.', 'PNG.', 'JPG.', 'SVG.', 'MP4.', 'CSV.', 'XLSX.',
    'JSON.'];

  G.uploadRule = 'Uploaded files shall undergo file-type validation and security scanning.';

  /* ---------------------------------------------------------------- clause 10 */
  G.studentFields = ['Student ID.', 'Full name.', 'Email.', 'Username.', 'Enrollment date.',
    'Educational level.', 'Assigned courses.', 'Learning progress.', 'Examination results.',
    'Certificates.'];

  G.enrollment = ['Individual enrollment.', 'Group enrollment.', 'Instructor assignment.',
    'Course prerequisites.', 'Enrollment approval.', 'Enrollment cancellation.',
    'Enrollment history.'];

  G.progressViews = ['Overall completion.', 'School completion.', 'Chapter completion.',
    'Lesson completion.', 'Examination results.', 'Project status.',
    'Certification eligibility.'];

  /* ---------------------------------------------------------------- clause 11 */
  G.assessment = [
    ['Lesson quizzes', 10], ['Chapter examinations', 15], ['School examinations', 20],
    ['Practical projects', 25], ['Research assignments', 10], ['Final capstone', 20]
  ];

  G.grades = [
    ['90–100', 'A+'], ['85–89', 'A'], ['80–84', 'B+'], ['75–79', 'B'], ['70–74', 'C+'],
    ['60–69', 'C'], ['Below 60', 'F']
  ];

  G.safetyExamRule = 'Safety-critical examinations shall have independent pass conditions. ' +
    'Failure of a mandatory safety or regulatory assessment shall prevent the learner from ' +
    'receiving the corresponding professional certificate, regardless of overall score.';

  G.safetyExamNote = 'That clause, 11.3, is the second most important sentence in the document ' +
    'after clause 4.2. It says that safety is not a component of a weighted average that a strong ' +
    'score elsewhere can carry. This edition has no examinations and issues no certificates, so it ' +
    'cannot enforce the rule; what it does instead is put the safety material in front of the ' +
    'reader rather than at the end, and say at every point where a real hazard appears that the ' +
    'work belongs to a qualified person.';

  /* ---------------------------------------------------------------- clause 7.11, the five
     categories every practical activity must fall into. Clause 4.2 is what makes this list matter:
     not one of the five is a manufacture. */
  G.practicalCategories = [
    ['Theoretical simulation', 'Worked on paper or on screen, with no material involved at all.'],
    ['Nonhazardous educational demonstration', 'Done with food-grade or otherwise harmless materials chosen so that the physics is visible and the risk is not.'],
    ['Pre-prepared specimen analysis', 'Measurement of a specimen prepared by somebody qualified, so the learner does the analysis and not the preparation.'],
    ['Supervised professional laboratory activity', 'Done in a real laboratory under a qualified supervisor, which is the only category where a hazardous material appears at all.'],
    ['Industrial engineering documentation exercise', 'A document, a drawing, a specification, a plan or a dossier: the output is paper.']
  ];

  /* ---------------------------------------------------------------- clause 13 */
  G.certLevels = [
    ['L1', 'Agricultural Science Foundation', 'Schools 01–02',
      ['Complete Schools 01–02.', 'Pass foundational examinations.',
        'Complete required assignments.']],
    ['L2', 'Agricultural Product Science', 'Schools 01–06',
      ['Complete Schools 01–06.', 'Pass school examinations.', 'Complete practical projects.']],
    ['L3', 'Formulation and Quality Science', 'Schools 01–09',
      ['Complete Schools 01–09.', 'Pass formulation and QC examinations.',
        'Submit required quality documentation.']],
    ['L4', 'Agricultural Manufacturing Engineering', 'Schools 01–15',
      ['Complete Schools 01–15.', 'Pass safety and regulatory examinations.',
        'Complete approved assignments.']],
    ['L5', 'Professional Agricultural Product Development', 'All sixteen schools',
      ['Complete all sixteen schools.', 'Pass all required examinations.',
        'Complete practical projects.', 'Submit final capstone.', 'Defend the final project.']]
  ];

  G.certFields = ['Certificate number.', 'Student name.', 'Certification level.', 'Issue date.',
    'Verification code.', 'QR code.', 'Academy identity.', 'Certificate status.'];

  G.certCaveat = 'Certificates shall represent educational achievement only and shall not ' +
    'constitute government authorization or professional licensing.';

  G.certNote = 'That sentence is the document&rsquo;s own, in FR-014, and clause 4.2 says the same ' +
    'thing twice over: the system shall not issue government manufacturing licenses and shall not ' +
    'guarantee commercial product registration. This site issues no certificate of any kind, ' +
    'records no progress and recognises no achievement, so the five levels below are read here as ' +
    'a map of what the curriculum adds up to rather than as an award anybody can earn. A ' +
    'certificate from a page that cannot tell one reader from another would be worth nothing, and ' +
    'in this field a worthless certificate is not merely useless: somebody could wave it at a ' +
    'regulator.';

  /* ---------------------------------------------------------------- clause 14, database */
  G.dbName = 'apgma_db';

  G.tables = [
    ['Academy Management', ['academies', 'schools', 'courses', 'course_levels', 'chapters',
      'lessons', 'lesson_sections', 'lesson_assets', 'learning_objectives',
      'course_prerequisites']],
    ['Educational Content', ['glossary_terms', 'scientific_references', 'lesson_references',
      'educational_examples', 'lesson_warnings', 'content_versions', 'downloadable_resources']],
    ['User Management', ['users', 'roles', 'permissions', 'user_roles', 'organizations',
      'instructors', 'students', 'enrollments']],
    ['Learning Management', ['student_progress', 'lesson_completions', 'bookmarks',
      'student_notes', 'learning_activities', 'course_reviews']],
    ['Exercises and Assessments', ['exercises', 'exercise_questions', 'exercise_attempts',
      'quizzes', 'quiz_questions', 'question_bank', 'examinations', 'examination_questions',
      'examination_attempts', 'examination_results']],
    ['Practical Projects', ['practical_projects', 'project_resources', 'project_submissions',
      'project_assessments', 'project_feedback', 'laboratory_safety_reviews']],
    ['Certification', ['certification_levels', 'certificates', 'certificate_templates',
      'certificate_verification', 'certificate_history']],
    ['Administration', ['notifications', 'announcements', 'audit_logs', 'system_settings',
      'backup_records']]
  ];

  G.dbRules = [
    'Use relational database architecture.', 'Use primary keys and foreign keys.',
    'Apply appropriate unique constraints.', 'Apply indexes to searchable fields.',
    'Use transactions for critical updates.', 'Maintain historical content versions.',
    'Preserve examination history.', 'Preserve certificate verification history.',
    'Record administrative actions.', 'Support data backup and restoration.'
  ];

  G.tableNote = 'One of those fifty-seven tables deserves to be pointed at: ' +
    '<code>laboratory_safety_reviews</code>, in the practical projects group. A platform that ' +
    'stores a safety review per project, as a record with its own row rather than as a field on ' +
    'something else, has thought about who signs off a practical activity before a learner does ' +
    'it. This site has no database at all, so it keeps the equivalent as data instead: every one ' +
    'of the 32 projects carries its clause 7.11 safety category, what it needs, and what it is not ' +
    'allowed to involve.';

  /* ---------------------------------------------------------------- clause 15, API */
  G.apiBase = '/api/v1';

  G.api = [
    ['15.2 Authentication', [
      ['POST', '/auth/login', 'Login'],
      ['POST', '/auth/logout', 'Logout'],
      ['POST', '/auth/register', 'Student registration'],
      ['POST', '/auth/password/reset', 'Password reset'],
      ['GET', '/auth/profile', 'User profile']]],
    ['15.3 Academy', [
      ['GET', '/schools', 'School list'],
      ['GET', '/schools/:id', 'School details'],
      ['GET', '/courses', 'Course list'],
      ['GET', '/chapters', 'Chapter list'],
      ['GET', '/lessons', 'Lesson list'],
      ['GET', '/lessons/:id', 'Lesson details'],
      ['POST', '/lessons', 'Create lesson'],
      ['PUT', '/lessons/:id', 'Update lesson']]],
    ['15.4 Learning', [
      ['POST', '/enrollments', 'Enroll student'],
      ['GET', '/progress', 'Learning progress'],
      ['POST', '/progress/complete', 'Complete lesson'],
      ['GET', '/bookmarks', 'Student bookmarks'],
      ['POST', '/bookmarks', 'Save bookmark'],
      ['POST', '/notes', 'Save student notes']]],
    ['15.5 Examination', [
      ['GET', '/quizzes', 'Quiz list'],
      ['GET', '/examinations', 'Examination list'],
      ['POST', '/examinations/:id/start', 'Start examination'],
      ['POST', '/examinations/:id/submit', 'Submit examination'],
      ['GET', '/results', 'Examination results']]],
    ['15.6 Projects', [
      ['GET', '/projects', 'Project list'],
      ['GET', '/projects/:id', 'Project details'],
      ['POST', '/projects/:id/submit', 'Submit project'],
      ['GET', '/projects/submissions', 'Submission history'],
      ['POST', '/projects/assess', 'Assess project']]],
    ['15.7 Certification', [
      ['GET', '/certificates', 'Student certificates'],
      ['POST', '/certificates/issue', 'Issue certificate'],
      ['GET', '/certificates/verify/:code', 'Verify certificate'],
      ['POST', '/certificates/revoke', 'Revoke certificate']]],
    ['15.8 Reporting', [
      ['GET', '/reports/students', 'Student reports'],
      ['GET', '/reports/courses', 'Course reports'],
      ['GET', '/reports/examinations', 'Examination reports'],
      ['GET', '/reports/projects', 'Project reports'],
      ['GET', '/reports/certificates', 'Certification reports']]]
  ];

  G.apiRule = 'All APIs shall enforce authentication, authorization, validation, and audit logging.';

  /* ---------------------------------------------------------------- clause 16, architecture */
  G.stack = [
    ['Frontend', 'Next.js'], ['Language', 'TypeScript'], ['UI', 'React + Material-UI'],
    ['Backend', 'Node.js + Express'], ['Database', 'MySQL'], ['Analytics', 'Python'],
    ['API', 'REST'], ['Authentication', 'Local authentication and RBAC'],
    ['Content', 'Markdown / HTML'], ['File storage', 'Local filesystem'],
    ['Reporting', 'PDF / Excel'], ['Deployment', 'Local web server'], ['Reverse proxy', 'Nginx']
  ];

  G.stackNote = 'The technology versions shall be selected in a separate implementation baseline. ' +
    'Any legacy compatibility constraints must be confirmed before dependency locking. That is the ' +
    'document&rsquo;s own sentence, and it is the right one: it pins nothing, and says so, rather ' +
    'than naming versions that will be wrong by the time anybody builds it.';

  G.archLayers = [
    'Presentation layer.', 'Authentication layer.', 'Educational application layer.',
    'Course management layer.', 'Learning engine.', 'Examination engine.',
    'Certification engine.', 'Scientific reference layer.', 'Reporting layer.',
    'Database layer.', 'Local document repository.', 'Backup and recovery services.'
  ];

  /* The flow diagram of clause 16.3, as the document draws it. */
  G.archFlow = [
    'STUDENT / INSTRUCTOR / ADMINISTRATOR',
    '                  |',
    '                  v',
    '          NEXT.JS FRONTEND',
    '                  |',
    '                  v',
    '          EXPRESS REST API',
    '                  |',
    '       +----------+----------+',
    '       |          |          |',
    '       v          v          v',
    '    COURSE     LEARNING   EXAMINATION',
    '   MANAGEMENT  ENGINE      ENGINE',
    '       |          |          |',
    '       +----------+----------+',
    '                  |',
    '                  v',
    '         CERTIFICATION ENGINE',
    '                  |',
    '                  v',
    '             MYSQL DB',
    '                  |',
    '         +--------+--------+',
    '         |                 |',
    '         v                 v',
    '   LOCAL DOCUMENTS    REPORTING',
    '         |',
    '         v',
    '   BACKUP SYSTEM'
  ];

  /* ---------------------------------------------------------------- clause 17, interface */
  G.uiPages = [
    'Academy homepage.', 'Login.', 'Registration.', 'Student dashboard.',
    'Instructor dashboard.', 'Administrator dashboard.', 'School directory.',
    'Course directory.', 'Chapter navigation.', 'Interactive lesson page.', 'Exercise page.',
    'Quiz page.', 'Examination page.', 'Project page.', 'Submission page.', 'Result page.',
    'Certificate page.', 'Scientific reference library.', 'Glossary.', 'User profile.',
    'Instructor content editor.', 'Administration settings.'
  ];

  G.uiLayout = ['Top navigation.', 'Left-side lesson tree.', 'Central learning content.',
    'Supplementary information panel.', 'Lesson completion control.', 'Previous lesson control.',
    'Next lesson control.'];

  G.responsive = ['Desktop computers.', 'Laptops.', 'Tablets.', 'Mobile web browsers.'];

  /* ---------------------------------------------------------------- clause 18 */
  G.performance = [
    ['Dashboard loading', 'Within 3 seconds'],
    ['Lesson retrieval', 'Within 2 seconds'],
    ['Course search', 'Within 2 seconds'],
    ['Standard reports', 'Within 10 seconds'],
    ['Initial concurrent users', '500'],
    ['Initial lesson capacity', '10,000'],
    ['Content database', 'Scalable'],
    ['System availability', '99.5% target during scheduled operating periods']
  ];

  G.performanceRule = 'Targets shall be validated through performance testing.';

  G.usability = ['Clear navigation.', 'Consistent interface.', 'Readable typography.',
    'Searchable lessons.', 'Accessible educational content.', 'Responsive layouts.',
    'Clear feedback.', 'Consistent lesson structure.'];

  G.maintainability = ['Modular architecture.', 'Reusable components.', 'Documented APIs.',
    'Database migrations.', 'Version-controlled content.', 'Automated tests.',
    'Centralized error handling.'];

  G.scalability = ['Courses.', 'Schools.', 'Lessons.', 'Students.', 'Instructors.',
    'Examinations.', 'Scientific resources.', 'Languages.'];

  /* ---------------------------------------------------------------- clause 19 */
  G.security = [
    'Secure password hashing.', 'Role-based access control.', 'Session management.',
    'Session expiration.', 'Login attempt protection.', 'CSRF protection.',
    'SQL injection prevention.', 'XSS prevention.', 'Input validation.', 'Secure file uploads.',
    'HTTPS support.', 'Administrative audit logging.', 'Backup protection.',
    'Access restrictions for examinations.', 'Certificate verification controls.'
  ];

  G.securityRule = 'Educational records shall only be accessible to authorized users.';

  G.securityNote = 'Fifteen requirements for a platform with accounts, sessions, uploads and ' +
    'examinations behind a login. This edition has none of those things: no account, no session, ' +
    'no upload, no examination and no record of any reader. Most of the fifteen are therefore not ' +
    'implemented and not applicable rather than implemented, and the trace table says which. The ' +
    'two that do apply are met by construction: every string this site renders from data goes ' +
    'through <code>AR.esc</code>, and the test suite checks that function against an injection ' +
    'payload on every run.';

  /* ---------------------------------------------------------------- clause 20 */
  G.offline = [
    'No mandatory cloud services.', 'No mandatory online authentication.', 'Local database.',
    'Local course content.', 'Local image and document storage.', 'Local examination engine.',
    'Local certificate generation.', 'Local reporting.', 'Local backup.',
    'Local user management.'
  ];

  G.offlineRule = 'APGMA shall support fully local operation. The platform shall continue to ' +
    'provide all previously installed course materials without internet access.';

  G.offlineNote = 'This is the one clause this edition exceeds rather than merely meets. There is ' +
    'no server here at all: every page is a file opened from the disk, every calculator runs in ' +
    'the browser, and no page on this site fetches anything from anywhere. The requirement is that ' +
    'internet access not be mandatory; the result here is that it is not possible.';

  G.referenceUpdateRule = 'Optional scientific reference updates shall be imported using ' +
    'controlled administrator-approved packages.';

  /* ---------------------------------------------------------------- clause 21 */
  G.backup = ['Scheduled database backup.', 'Document repository backup.', 'Configuration backup.',
    'Backup integrity checks.', 'Backup encryption.', 'Restore procedures.',
    'Historical backup retention.', 'Recovery testing.'];

  G.recovery = [['RPO', '24 hours'], ['RTO', '8 hours']];

  G.recoveryNote = 'More demanding recovery targets may be configured according to deployment ' +
    'hardware. That is the document&rsquo;s sentence. For this edition both numbers are ' +
    'meaningless in the useful direction: there is nothing to lose, because nothing is stored, and ' +
    'recovery is copying the folder again.';

  /* ---------------------------------------------------------------- clause 22 */
  G.testingTypes = ['Unit testing.', 'Integration testing.', 'Functional testing.',
    'Database testing.', 'Security testing.', 'Performance testing.', 'Offline testing.',
    'User interface testing.', 'Accessibility testing.', 'Examination testing.',
    'Certification testing.', 'Backup and recovery testing.', 'User acceptance testing.'];

  G.acceptanceTests = [
    ['AT-001', 'Student login', 'Successful authentication'],
    ['AT-002', 'View school list', 'All authorized schools displayed'],
    ['AT-003', 'Open lesson', 'Correct content displayed'],
    ['AT-004', 'Complete lesson', 'Progress updated'],
    ['AT-005', 'Submit quiz', 'Score calculated'],
    ['AT-006', 'Start examination', 'Authorized examination starts'],
    ['AT-007', 'Submit project', 'Submission recorded'],
    ['AT-008', 'Instructor grading', 'Assessment saved'],
    ['AT-009', 'Complete certification', 'Eligibility evaluated'],
    ['AT-010', 'Issue certificate', 'Unique certificate generated'],
    ['AT-011', 'Verify certificate', 'Correct verification information'],
    ['AT-012', 'Search glossary', 'Matching results returned'],
    ['AT-013', 'Upload lesson material', 'File validated and stored'],
    ['AT-014', 'Unauthorized administration', 'Access denied'],
    ['AT-015', 'Disconnect internet', 'Core platform remains operational'],
    ['AT-016', 'Restore backup', 'Data restored successfully']
  ];

  /* ---------------------------------------------------------------- clause 23, acceptance.
     The sixteen criteria are the document's. The verdict and the reason on each are this site's,
     and they are written to be checkable rather than flattering: a criterion is only 'met in this
     edition' when a reader can open a page and see it. */
  G.acceptance = [
    [1, 'All sixteen schools are available.', 'met in this edition',
      'All sixteen appear as schools, with every one of the 320 topic lines of clause 6 carried into a lesson and taught there. Nothing in clause 6 was dropped, merged or renamed, and the extraction that built the curriculum asserts the document&rsquo;s own shape before it will emit anything.'],
    [2, 'Eighty chapters are configured.', 'met in this edition',
      'Eighty chapters, five per school, with the document&rsquo;s own chapter titles. The count is checked by the test suite rather than asserted here.'],
    [3, 'Three hundred twenty lessons are implemented.', 'met in this edition',
      'Three hundred twenty lessons, one per numbered topic line, each rendered under the sixteen items of FR-004. The document itself warns in clause 23 that its curriculum counts are planned targets and that completing the specification does not mean the lessons have been authored; on this site they have been authored, which is the one place this edition goes beyond what the document promises.'],
    [4, 'Interactive learning functions correctly.', 'partly met',
      'The lesson interface, the navigation, the figures, the knowledge checks and the calculators all work offline in the browser. What is absent is everything that needs a reader to be known: marking a lesson complete, bookmarks and personal notes are not implemented, because nothing on this site stores anything about anyone.'],
    [5, 'Course search works.', 'met in this edition',
      'Schools, chapters, lessons, topic lines, glossary terms, projects and references are all in the site search index, which runs in the browser against data already loaded. FR-007 asks for eight searchable fields and all eight are indexed.'],
    [6, 'Student progress is recorded.', 'not met, and deliberately so',
      'No progress is recorded, because no reader is identified. A static site that remembered progress would have to store it in the browser and call it a record; this edition does not pretend to be a learning management system.'],
    [7, 'Examination functions work.', 'not met, and deliberately so',
      'There are no examinations. Every lesson carries knowledge checks with the reason each answer is right, which is the teaching part; the grading, the attempt limits, the randomised selection and the pass marks of FR-012 all need accounts and a server, and none of them exists here.'],
    [8, 'Practical project submissions work.', 'not met, and deliberately so',
      'All 32 projects are specified in full &mdash; objective, resources, safety category, method, expected result, how it is assessed &mdash; and none can be submitted, because there is nobody to submit to. The project pages are a brief for work done elsewhere.'],
    [9, 'Instructors can manage educational content.', 'not met, and deliberately so',
      'There is no content editor, no role, no login and no workflow. The content is in version-controlled files, which is how this site is authored; clause 9.2 asks for draft, review, approved, published and archived states inside the platform, and that is a different thing.'],
    [10, 'Certificates can be generated and verified.', 'not met, and deliberately so',
      'Nothing is issued. FR-014 says in the document&rsquo;s own words that certificates represent educational achievement only and are not government authorization or professional licensing; in this field a certificate from a page that cannot tell one reader from another would be worse than useless, because somebody could wave it at a regulator.'],
    [11, 'RBAC works correctly.', 'not met, and deliberately so',
      'Twelve roles are specified and none exists. Every page is readable by anyone who opens the folder.'],
    [12, 'Scientific references are traceable.', 'met in this edition',
      'Every one of the 102 references was fetched from Crossref by DOI and is reproduced as the catalogue returned it, including 21 records the catalogue holds no author for, whose author field is left visibly empty. Each reference carries the school it serves, every lesson lists the references it cites, and the test suite fails if a lesson cites an identifier that does not exist.'],
    [13, 'Core functionality operates offline.', 'met in this edition',
      'Exceeded rather than met: there is no server, no build step and no network call anywhere on this site. AT-015 asks what happens when the internet is disconnected, and the honest answer here is that nothing changes, because nothing was ever connected.'],
    [14, 'Backup and recovery are tested.', 'not met, and deliberately so',
      'There is nothing to back up: no database, no uploads, no records. The RPO and RTO targets of clause 21 are met trivially and meaninglessly by copying the folder.'],
    [15, 'Critical security vulnerabilities are resolved.', 'partly met',
      'Most of the fifteen requirements of clause 19 describe a platform with sessions, uploads and examinations and do not apply to a folder of static files. The two that do apply are met by construction: every value rendered from data passes through this site&rsquo;s escaping function, and the test suite checks that function against an injection payload on every run. No security review of this content has been carried out by anyone.'],
    [16, 'User acceptance testing is approved.', 'not met, and deliberately so',
      'No user acceptance testing has happened. No agronomist, chemist, formulation scientist, regulatory affairs professional, safety officer or veterinarian has reviewed a line of this academy. That is the single largest gap in it and it is stated on the overview page rather than buried here.']
  ];

  G.acceptanceNote = 'Clause 23 closes with a sentence the rest of the document earns: ' +
    '&ldquo;The curriculum counts are planned content targets; completion of this SRS does not ' +
    'mean the individual lessons have already been authored.&rdquo; Sixteen criteria, and this ' +
    'edition meets six of them, partly meets two and deliberately does not meet eight. That is a ' +
    'poor-looking score and it is the right one: eight of the sixteen describe a multi-user ' +
    'platform with accounts, examinations, submissions and certificates, and this site is a folder ' +
    'of files you open from a disk. What it does instead is the one thing the document says is ' +
    'not finished when the specification is: the curriculum itself.';

  G.acceptanceBy = function (verdict) {
    return G.acceptance.filter(function (a) { return a[2] === verdict; });
  };

  /* ---------------------------------------------------------------- clause 24, roadmap */
  G.roadmap = [
    ['Phase 1', 'System Foundation', 'Months 1–2',
      ['Requirements finalization.', 'Architecture.', 'Database.', 'Authentication.',
        'User roles.', 'Main dashboard.']],
    ['Phase 2', 'Academy Management', 'Months 3–4',
      ['Schools.', 'Courses.', 'Chapters.', 'Lessons.', 'Lesson editor.',
        'Scientific references.']],
    ['Phase 3', 'Interactive Learning', 'Months 5–6',
      ['Learning interface.', 'Interactive exercises.', 'Glossary.', 'Bookmarks.',
        'Progress tracking.']],
    ['Phase 4', 'Examination System', 'Months 7–8',
      ['Question bank.', 'Quizzes.', 'Chapter examinations.', 'School examinations.',
        'Results and grading.']],
    ['Phase 5', 'Practical Projects', 'Months 9–10',
      ['Project catalog.', 'Practical instructions.', 'Submission management.',
        'Instructor assessments.', 'Safety reviews.']],
    ['Phase 6', 'Certification', 'Months 11–12',
      ['Certification rules.', 'Certificate templates.', 'QR verification.',
        'Certificate history.']],
    ['Phase 7', 'Curriculum Content Production', 'Months 13–16',
      ['School 01–04 content.', 'School 05–08 content.', 'School 09–12 content.',
        'School 13–16 content.']],
    ['Phase 8', 'Production Release', 'Months 17–18',
      ['Integration testing.', 'Security testing.', 'Offline testing.',
        'Performance optimization.', 'Backup testing.', 'User training.',
        'Production deployment.']]
  ];

  G.roadmapNote = 'The roadmap is an indicative 18-month plan for platform implementation and ' +
    'full initial content production. Note what phase 7 is: four months, at the end, for the ' +
    'content. This edition did phase 7 and almost none of the rest, which is the opposite order ' +
    'from the one the document plans and the only order available to a site with no server.';

  /* ---------------------------------------------------------------- clause 25, directory */
  G.dirTree = [
    'APGMA/', '├── frontend/', '│   ├── pages/', '│   ├── components/', '│   ├── layouts/',
    '│   ├── modules/', '│   │   ├── academy/', '│   │   ├── schools/', '│   │   ├── courses/',
    '│   │   ├── chapters/', '│   │   ├── lessons/', '│   │   ├── exercises/',
    '│   │   ├── quizzes/', '│   │   ├── examinations/', '│   │   ├── projects/',
    '│   │   ├── certificates/', '│   │   ├── glossary/', '│   │   └── references/',
    '│   ├── services/', '│   ├── hooks/', '│   ├── types/', '│   └── styles/',
    '├── backend/', '│   ├── controllers/', '│   ├── services/', '│   ├── models/',
    '│   ├── routes/', '│   ├── middleware/', '│   ├── validators/', '│   ├── repositories/',
    '│   ├── utils/', '│   └── config/',
    '├── database/', '│   ├── migrations/', '│   ├── seeds/', '│   ├── schema/',
    '│   └── reference-data/',
    '├── content/', '│   └── school-01/ … school-16/',
    '├── learning-assets/', '│   ├── images/', '│   ├── diagrams/', '│   ├── videos/',
    '│   ├── documents/', '│   └── downloads/',
    '├── examinations/', '│   ├── question-bank/', '│   ├── quizzes/', '│   ├── school-exams/',
    '│   └── final-exams/',
    '├── practical-projects/', '│   ├── instructions/', '│   ├── resources/', '│   ├── safety/',
    '│   └── assessment/',
    '├── certificates/', '│   ├── templates/', '│   ├── generated/', '│   └── verification/',
    '├── analytics/', '│   ├── reports/', '│   └── statistics/',
    '├── tests/', '│   ├── unit/', '│   ├── integration/', '│   ├── security/',
    '│   ├── performance/', '│   └── acceptance/',
    '├── deployment/', '│   ├── server/', '│   ├── backup/', '│   ├── configuration/',
    '│   └── installation/',
    '└── documentation/', '    ├── SRS/', '    ├── SAD/', '    ├── HRS/', '    ├── ICD/',
    '    ├── DATABASE/', '    ├── API/', '    ├── SECURITY/', '    ├── USER_MANUAL/',
    '    └── DEVELOPER_MANUAL/'
  ];

  G.treeNote = 'The document draws this tree for a Next.js and Node.js implementation. This site ' +
    'is neither: it is static files opened from a disk, so the tree is reproduced as the shape the ' +
    'document asks an implementation to take, not as a description of anything here. The sixteen ' +
    'content directories are collapsed to one line; the document lists all sixteen.';

  /* ---------------------------------------------------------------- clause 26 */
  G.deliverables = [
    ['D01', 'Software Requirements Specification'], ['D02', 'System Architecture Document'],
    ['D03', 'Hardware Requirements Specification'], ['D04', 'Interface Control Document'],
    ['D05', 'Database Design Specification'], ['D06', 'REST API Specification'],
    ['D07', 'Security Specification'], ['D08', 'User Interface Design'],
    ['D09', 'Complete Educational Curriculum'], ['D10', 'Lesson Authoring System'],
    ['D11', 'Interactive Learning Engine'], ['D12', 'Examination System'],
    ['D13', 'Practical Project System'], ['D14', 'Certification System'],
    ['D15', 'Scientific Reference Library'], ['D16', 'Testing and QA Documentation'],
    ['D17', 'Deployment Manual'], ['D18', 'User Manual'], ['D19', 'Developer Manual'],
    ['D20', 'Maintenance Manual']
  ];

  G.deliverableNote = 'Of the twenty, this edition produces something recognisable for three: the ' +
    'curriculum (D09), the reference library (D15) and, in the form of this page, a reproduction ' +
    'of the specification itself (D01). The other seventeen are documents for a platform that does ' +
    'not exist here.';

  /* ---------------------------------------------------------------- clause 27 */
  G.expansion = [
    'Additional languages.', 'Interactive virtual laboratories.', '3D scientific visualization.',
    'Virtual manufacturing facility simulations.', 'Offline educational mobile applications.',
    'Advanced statistical learning tools.', 'Additional agricultural manufacturing disciplines.',
    'Advanced course authoring.', 'Institution-level deployment.',
    'External educational accreditation integrations.'
  ];

  G.aiRule = 'Any future AI features shall be optional and shall not replace scientific ' +
    'references, regulatory verification, or qualified instructor review.';

  G.aiNote = 'That clause is clause 27&rsquo;s last sentence and it is unusually well judged for a ' +
    'document of this kind: not a ban on the technology, a ban on it standing in for the three ' +
    'things that actually make agricultural product education safe. It is worth repeating here ' +
    'because this academy&rsquo;s content was itself written with the help of a language model, and ' +
    'the clause applies to it exactly: the references are real and checked, the regulatory ' +
    'statements point at the body that issues the rule, and the qualified instructor review has ' +
    'not happened at all.';

  /* ---------------------------------------------------------------- clause 28 */
  G.baseline = [
    ['Project', 'APGMA'], ['Version', '1.0'], ['Platform', 'Web application'],
    ['Educational style', 'W3Schools-inspired'], ['Audience', 'Everyone'],
    ['Course depth', 'Beginner to professional'], ['Language', 'English'],
    ['Regulatory scope', 'International'], ['Schools', '16'], ['Chapters', '80'],
    ['Lessons', '320'], ['Practical projects', '32'], ['Certification levels', '5'],
    ['Frontend', 'Next.js'], ['Language', 'TypeScript'], ['UI', 'Material-UI'],
    ['Backend', 'Node.js + Express'], ['Database', 'MySQL'], ['Analytics', 'Python'],
    ['APIs', 'REST'], ['Deployment', 'Local server / LAN'], ['Offline operation', 'Required'],
    ['Intelligence', 'Traditional and rule-based'],
    ['Assessment', 'Quizzes, examinations and projects']
  ];

  G.finalStatement = 'APGMA shall be developed as a comprehensive professional agricultural ' +
    'manufacturing education platform. The platform shall enable learners to progress from basic ' +
    'agricultural and chemical science to professional knowledge of pesticide science, plant ' +
    'growth regulators, biostimulants, biological products, livestock feed additives, aquaculture ' +
    'products, formulation technology, manufacturing engineering, quality management, safety, ' +
    'regulatory compliance, and commercial product development.';

  G.finalNote = 'The sentence describes somebody who could work professionally in agricultural ' +
    'product development. Reading 320 lessons is not that, and this site does not pretend ' +
    'otherwise. What the lessons give is the vocabulary, the classifications, the arithmetic, the ' +
    'test methods, the failure modes, the regulatory map and the safety reasoning &mdash; which is ' +
    'what makes supervised work in a real laboratory productive rather than dangerous, and what ' +
    'lets a reader understand a specification, a certificate of analysis, a safety data sheet and ' +
    'a registration dossier. Formulating, manufacturing, registering and applying an agricultural ' +
    'product are licensed activities, and nothing on this site is a licence, an authorisation or ' +
    'professional advice.';

  /* ---------------------------------------------------------------- traceability.
     One row per clause of the specification that asks for something. The verdict vocabulary is
     the same four words this site uses in every academy: built, reproduced, partly, none. */
  G.trace = [
    ['1. Introduction', 'The academy overview opens with the document&rsquo;s purpose, vision, the nineteen fields of clause 1.2, the fifteen audiences and the sixteen definitions, quoted.', 'reproduced'],
    ['2. Project Overview', 'The fifteen things clause 2 says the platform shall provide are listed, and the overview says which of them exist here and which do not.', 'reproduced'],
    ['3. Project Objectives', 'All eighteen objectives are reproduced with their identifiers, and the trace below says what happened to each kind.', 'reproduced'],
    ['4. Scope of the System', 'The four included-scope groups are reproduced in full. Clause 4.2, the excluded scope, is quoted on every page of this academy and is the boundary the content is written to.', 'built'],
    ['5. Stakeholders and User Roles', 'The twelve roles and the nine RBAC requirements are reproduced. None is implemented: this site has no accounts.', 'reproduced'],
    ['6. Educational Curriculum', 'Sixteen schools, eighty chapters and all 320 topic lines are taught, one lesson per line. This is the clause the academy is built around.', 'built'],
    ['7. Functional Requirements', 'All twenty requirements are reproduced with their own lists. FR-004, FR-005 and FR-007 are built; FR-008 is built as a glossary; the other sixteen describe platform behaviour that needs a server.', 'partly'],
    ['8. Interactive Learning', 'The W3Schools-style layout, the figures, the comparison tables, the expandable definitions, the knowledge checks and the &ldquo;formula calculators for safe educational calculations&rdquo; are built. Bookmarks, notes and completion marking are not.', 'partly'],
    ['9. Course and Content Management', 'The hierarchy and the five version states are reproduced. Content here is version-controlled in files rather than in a platform, and no authorized-review workflow exists.', 'partly'],
    ['10. Student Management', 'Reproduced only. There are no students, no enrolment and no profiles.', 'none'],
    ['11. Examination and Assessment', 'The weights, the grade bands and the mandatory-safety rule of clause 11.3 are reproduced and explained. No examination exists.', 'partly'],
    ['12. Practical Project Management', 'All 32 projects are specified in full with the clause 7.11 safety category on each. Submission, assessment and feedback are not built.', 'partly'],
    ['13. Certification Management', 'The five levels and their requirements are reproduced as a map of the curriculum. Nothing is issued and nothing is verified.', 'partly'],
    ['14. Database Requirements', 'All 57 tables in their eight groups and the ten design rules are reproduced. There is no database.', 'reproduced'],
    ['15. API Requirements', 'All seven endpoint groups are reproduced. There is no API.', 'reproduced'],
    ['16. System Architecture', 'The stack, the twelve layers and the architecture flow diagram are reproduced, with the document&rsquo;s own note that no version is pinned.', 'reproduced'],
    ['17. User Interface Requirements', 'The lesson layout of clause 17.2 is built, and the site is responsive on the four device classes of clause 17.3. Of the 22 pages of clause 17.1, the ones that need no account are built.', 'partly'],
    ['18. Non-Functional Requirements', 'The performance targets are reproduced and not measured: this site has no server to measure. Usability, maintainability and scalability are addressed by being a static site, which the trace explains rather than claims.', 'partly'],
    ['19. Security Requirements', 'All fifteen reproduced. Two apply to a static site and are met by construction; thirteen describe a platform that does not exist here.', 'partly'],
    ['20. Offline Operation', 'Exceeded. There is no server, no build step and no network call anywhere on this site.', 'built'],
    ['21. Backup and Recovery', 'Reproduced. There is nothing to back up.', 'none'],
    ['22. Testing Requirements', 'The thirteen testing types and the sixteen acceptance test cases are reproduced. This site runs its own test suite on every load of the test page, which covers the content rather than the platform.', 'partly'],
    ['23. Acceptance Criteria', 'All sixteen are judged individually with a verdict and a reason, including the document&rsquo;s own caveat that the curriculum counts are planned targets.', 'built'],
    ['24. Implementation Roadmap', 'All eight phases reproduced, with the observation that this edition did phase 7 and little else.', 'reproduced'],
    ['25. Project Directory Structure', 'Both trees reproduced as the shape the document asks an implementation to take.', 'reproduced'],
    ['26. Project Deliverables', 'All twenty reproduced, with the three this edition produces something for named.', 'reproduced'],
    ['27. Future Expansion', 'All ten reproduced, none taught. The clause on AI features is reproduced and applied to this site&rsquo;s own authorship.', 'reproduced'],
    ['28. Final Engineering Baseline', 'The baseline table is reproduced in full.', 'reproduced'],
    ['29. Final Project Statement', 'Reproduced, with what a reader of this site can and cannot claim afterwards stated plainly beside it.', 'reproduced']
  ];

  G.traceFor = function (clause) {
    for (var i = 0; i < G.trace.length; i++) {
      if (G.trace[i][0].indexOf(clause) === 0) return G.trace[i];
    }
    return null;
  };

  /* What this edition still lacks. Written as plainly as possible, because in this subject the
     gaps matter more than in any other academy on this site. */
  G.review = [
    'No qualified review of any kind has taken place. No agronomist, analytical chemist, formulation scientist, plant pathologist, toxicologist, regulatory affairs professional, occupational safety officer, veterinarian or aquaculture specialist has read a line of this academy. Clause 9.2 of the document requires authorized review for safety-critical and regulatory educational content; that review has not happened, and this is the largest single gap in the academy.',
    'Regulatory content is a map, not an authority. Which body issues which instrument, what a registration dossier contains, what a maximum residue limit is and how GHS classification is decided are taught here. What the rule currently says in any particular country is not, because it changes and because getting it wrong matters. Every regulatory lesson says to read the instrument itself and names it.',
    'No number here is a measurement. Every figure in every lesson is either arithmetic a reader can repeat or a value from a named published source. No product was made, no sample was analysed, no trial was run and no plant, animal or pond was treated with anything.',
    'Nothing here is a formulation. There is no synthesis route for any active ingredient and no recipe with quantities for any real pesticide anywhere on this site, by the document&rsquo;s own clause 4.2 and by this site&rsquo;s own rule. Where a lesson explains why a suspension settles or what a surfactant does, it explains the physics with the quantities left out, and says so.',
    'The hazardous half of the subject is named and declined. Handling a concentrate, operating a mixing vessel, a mill or a filling line, disposing of chemical waste, entering a confined space, assessing worker exposure, and applying any product to any crop, animal or water body are all qualified work. Each is described so that a reader understands what it involves and who does it, and none is instructed.',
    'The platform is not built. Eight of the sixteen acceptance criteria are deliberately not met, because they describe accounts, examinations, submissions, certificates and backups. A reader who wants the platform of APGMA-SRS-001 will not find it here; a reader who wants the curriculum it plans will.'
  ];

  /* The reference catalogue. Every field below is reproduced from the Crossref record for
     that DOI, harvested on 2026-12-18 with the generic user agent this site uses for every
     catalogue lookup. Nothing was typed from memory and nothing was corrected by hand.

     Each id is derived from the record itself — the first author’s surname and the year, or
     for a record the catalogue holds no author for, the first two significant words of its
     own title. The search phrase that found it is not the key, deliberately: a key written
     by hand can quietly misname the record underneath it, and this catalogue had several
     candidates where the search for a well-known textbook returned a review of it instead.
     Those were dropped rather than filed under the author who did not write them.

     21 of the 102 records have no author in the catalogue. Their author field is
     empty and the page says so, because a byline invented to fill a gap is worse than a
     visible gap. No reference here was read in full for this site: they are the published
     work the lessons point at, not evidence that this site has checked what they contain. */
  G.refs = [
    { id: 'abbott1925', s: 12, t: 'A Method of Computing the Effectiveness of an Insecticide', a: 'Abbott W.S.', y: 1925, j: 'Journal of Economic Entomology', v: '18', p: '265-267', doi: '10.1093/jee/18.2.265a', kind: 'journal-article' },
    { id: 'ambrus1996', s: 11, t: 'Estimation of uncertainty of sampling for analysis of pesticide residues', a: 'Ambrus Á.', y: 1996, j: 'Journal of Environmental Science and Health, Part B', v: '31', p: '435-442', doi: '10.1080/03601239609373004', kind: 'journal-article' },
    { id: 'anastassiades2003', s: 8, t: 'Fast and Easy Multiresidue Method Employing Acetonitrile Extraction/Partitioning and “Dispersive Solid-Phase Extraction” for the Determination of Pesticide Residues in Produce', a: 'Anastassiades M.; Lehotay S.J.; Štajnbaher D. et al.', y: 2003, j: 'Journal of AOAC INTERNATIONAL', v: '86', p: '412-431', doi: '10.1093/jaoac/86.2.412', kind: 'journal-article' },
    { id: 'applicationssurf2005', s: 3, t: 'Applications of Surfactants in Agrochemicals', a: '', y: 2005, j: 'Applied Surfactants', p: '503-594', doi: '10.1002/3527604812.ch14', kind: 'other' },
    { id: 'battacharyya2015', s: 5, t: 'Seaweed extracts as biostimulants in horticulture', a: 'Battacharyya D.; Babgohari M.Z.; Rathor P. et al.', y: 2015, j: 'Scientia Horticulturae', v: '196', p: '39-48', doi: '10.1016/j.scienta.2015.09.012', kind: 'journal-article' },
    { id: 'bedford2000', s: 13, t: 'Exogenous enzymes in monogastric nutrition — their current value and future benefits', a: 'Bedford M.R.', y: 2000, j: 'Animal Feed Science and Technology', v: '86', p: '1-13', doi: '10.1016/s0377-8401(00)00155-3', kind: 'journal-article' },
    { id: 'bleecker2000', s: 4, t: 'Ethylene: A Gaseous Signal Molecule in Plants', a: 'Bleecker A.B.; Kende H.', y: 2000, j: 'Annual Review of Cell and Developmental Biology', v: '16', p: '1-18', doi: '10.1146/annurev.cellbio.16.1.1', kind: 'journal-article' },
    { id: 'boxworth2023', s: 2, t: 'Fungicide resistance risk assessment', a: 'ADAS Boxworth, UK; Grimmer M.', y: 2023, j: 'Burleigh Dodds Series in Agricultural Science', p: '113-124', doi: '10.19103/as.2022.0116.05', kind: 'book-chapter' },
    { id: 'bravo2011', s: 6, t: 'Bacillus thuringiensis: A story of a successful bioinsecticide', a: 'Bravo A.; Likitvivatanavong S.; Gill S.S. et al.', y: 2011, j: 'Insect Biochemistry and Molecular Biology', v: '41', p: '423-431', doi: '10.1016/j.ibmb.2011.02.006', kind: 'journal-article' },
    { id: 'calvo2014', s: 5, t: 'Agricultural uses of plant biostimulants', a: 'Calvo P.; Nelson L.; Kloepper J.W.', y: 2014, j: 'Plant and Soil', v: '383', p: '3-41', doi: '10.1007/s11104-014-2131-8', kind: 'journal-article' },
    { id: 'canellas2015', s: 5, t: 'Humic and fulvic acids as biostimulants in horticulture', a: 'Canellas L.P.; Olivares F.L.; Aguiar N.O. et al.', y: 2015, j: 'Scientia Horticulturae', v: '196', p: '15-27', doi: '10.1016/j.scienta.2015.09.013', kind: 'journal-article' },
    { id: 'chittrakul2022', s: 10, t: 'Exposure to organophosphate insecticides, inappropriate personal protective equipment use, and cognitive performance among pesticide applicators', a: 'Chittrakul J.; Sapbamrer R.; Hongsibsong S.', y: 2022, j: 'Frontiers in Public Health', v: '10', doi: '10.3389/fpubh.2022.1060284', kind: 'journal-article' },
    { id: 'clouse1998', s: 4, t: 'BRASSINOSTEROIDS: Essential Regulators of Plant Growth and Development', a: 'Clouse S.D.; Sasse J.M.', y: 1998, j: 'Annual Review of Plant Physiology and Plant Molecular Biology', v: '49', p: '427-451', doi: '10.1146/annurev.arplant.49.1.427', kind: 'journal-article' },
    { id: 'colla2015', s: 5, t: 'Protein hydrolysates as biostimulants in horticulture', a: 'Colla G.; Nardi S.; Cardarelli M. et al.', y: 2015, j: 'Scientia Horticulturae', v: '196', p: '28-38', doi: '10.1016/j.scienta.2015.08.037', kind: 'journal-article' },
    { id: 'cooper1990', s: 15, t: 'Stage-gate systems: A new tool for managing new products', a: 'Cooper R.G.', y: 1990, j: 'Business Horizons', v: '33', p: '44-54', doi: '10.1016/0007-6813(90)90040-i', kind: 'journal-article' },
    { id: 'cutler2010', s: 4, t: 'Abscisic Acid: Emergence of a Core Signaling Network', a: 'Cutler S.R.; Rodriguez P.L.; Finkelstein R.R. et al.', y: 2010, j: 'Annual Review of Plant Biology', v: '61', p: '651-679', doi: '10.1146/annurev-arplant-042809-112122', kind: 'journal-article' },
    { id: 'damalas2011', s: 2, t: 'Pesticide Exposure, Safety Issues, and Risk Assessment Indicators', a: 'Damalas C.A.; Eleftherohorinos I.G.', y: 2011, j: 'International Journal of Environmental Research and Public Health', v: '8', p: '1402-1419', doi: '10.3390/ijerph8051402', kind: 'journal-article' },
    { id: 'damalas2016', s: 10, t: 'Farmers’ Exposure to Pesticides: Toxicity Types and Ways of Prevention', a: 'Damalas C.; Koutroubas S.', y: 2016, j: 'Toxics', v: '4', p: '1', doi: '10.3390/toxics4010001', kind: 'journal-article' },
    { id: 'ebeling2006', s: 14, t: 'Engineering analysis of the stoichiometry of photoautotrophic, autotrophic, and heterotrophic removal of ammonia–nitrogen in aquaculture systems', a: 'Ebeling J.M.; Timmons M.B.; Bisogni J.', y: 2006, j: 'Aquaculture', v: '257', p: '346-358', doi: '10.1016/j.aquaculture.2006.03.019', kind: 'journal-article' },
    { id: 'effectsplant1979', s: 4, t: 'Effects of the new plant growth retardants of quaternary ammonium iodides on gibberellin biosynthesis in &lt;italic&gt;Gibberella fujikuroi&lt;/italic&gt;', a: '', y: 1979, j: 'Plant and Cell Physiology', doi: '10.1093/oxfordjournals.pcp.a075807', kind: 'journal-article' },
    { id: 'ehler2006', s: 2, t: 'Integrated pest management (IPM): definition, historical development and implementation, and the other IPM', a: 'Ehler L.E.', y: 2006, j: 'Pest Management Science', v: '62', p: '787-789', doi: '10.1002/ps.1247', kind: 'journal-article' },
    { id: 'emerson1975', s: 14, t: 'Aqueous Ammonia Equilibrium Calculations: Effect of pH and Temperature', a: 'Emerson K.; Russo R.C.; Lund R.E. et al.', y: 1975, j: 'Journal of the Fisheries Research Board of Canada', v: '32', p: '2379-2383', doi: '10.1139/f75-274', kind: 'journal-article' },
    { id: 'europeanfoodsafe2010', s: 11, t: 'Assessment of maximum residue limits for triforine established by Codex Alimentarius Commission', a: 'European Food Safety Authority', y: 2010, j: 'EFSA Journal', v: '8', doi: '10.2903/j.efsa.2010.1638', kind: 'journal-article' },
    { id: 'evaluationmeasur2008', s: 1, t: 'Evaluation of measurement data — Guide to the expression of uncertainty in measurement', a: '', y: 2008, j: 'Bureau International des Poids et Mesures', doi: '10.59161/jcgm100-2008e', kind: 'posted-content' },
    { id: 'foodpackaging2016', s: 9, t: 'Food Packaging and Sustainability', a: '', y: 2016, j: 'Food Packaging', p: '675-704', doi: '10.1201/b21347-28', kind: 'book-chapter' },
    { id: 'formulationpesti2025', s: 3, t: 'Formulation of pesticides and bio‐pesticides', a: '', y: 2025, j: 'Pesticide Application Methods', p: '25-37', doi: '10.1002/9781394262236.ch3', kind: 'other' },
    { id: 'gibson1995', s: 13, t: 'Dietary Modulation of the Human Colonic Microbiota: Introducing the Concept of Prebiotics', a: 'Gibson G.R.; Roberfroid M.B.', y: 1995, j: 'The Journal of Nutrition', v: '125', p: '1401-1412', doi: '10.1093/jn/125.6.1401', kind: 'journal-article' },
    { id: 'glare2012', s: 6, t: 'Have biopesticides come of age?', a: 'Glare T.; Caradus J.; Gelernter W. et al.', y: 2012, j: 'Trends in Biotechnology', v: '30', p: '250-258', doi: '10.1016/j.tibtech.2012.01.003', kind: 'journal-article' },
    { id: 'glick2012', s: 6, t: 'Plant Growth-Promoting Bacteria: Mechanisms and Applications', a: 'Glick B.R.', y: 2012, j: 'Scientifica', v: '2012', p: '1-15', doi: '10.6064/2012/963401', kind: 'journal-article' },
    { id: 'green2000', s: 3, t: 'Adjuvant outlook for pesticides', a: 'Green J.', y: 2000, j: 'Pesticide Outlook', v: '11', p: '196-199', doi: '10.1039/b008021g', kind: 'journal-article' },
    { id: 'handford2015', s: 11, t: 'A review of the global pesticide legislation and the scale of challenge in reaching the global harmonization of food safety standards', a: 'Handford C.E.; Elliott C.T.; Campbell K.', y: 2015, j: 'Integrated Environmental Assessment and Management', v: '11', p: '525-536', doi: '10.1002/ieam.1635', kind: 'journal-article' },
    { id: 'harman2004', s: 6, t: 'Trichoderma species — opportunistic, avirulent plant symbionts', a: 'Harman G.E.; Howell C.R.; Viterbo A. et al.', y: 2004, j: 'Nature Reviews Microbiology', v: '2', p: '43-56', doi: '10.1038/nrmicro797', kind: 'journal-article' },
    { id: 'harmonizedguidel2002', s: 1, t: 'Harmonized Guidelines for Single- Laboratory Validation of Methods of Analysis (IUPAC Technical Report)', a: '', y: 2002, j: 'Chemistry International', v: '24', p: '26-26', doi: '10.1515/ci.2002.24.5.26a', kind: 'journal-article' },
    { id: 'hazardevaluation2008', s: 10, t: 'Hazard Evaluation Procedures', a: '', y: 2008, j: 'Guidelines for Hazard Evaluation Procedures', p: '1-13', doi: '10.1002/9780470924891.part1', kind: 'other' },
    { id: 'hazenjl2000', s: 3, t: 'Adjuvants—Terminology, Classification, and Chemistry1', a: 'HAZEN J.L.', y: 2000, j: 'Weed Technology', v: '14', p: '773-784', doi: '10.1614/0890-037x(2000)014[0773:atcac]2.0.co;2', kind: 'journal-article' },
    { id: 'heap2014', s: 2, t: 'Global perspective of herbicide‐resistant weeds', a: 'Heap I.', y: 2014, j: 'Pest Management Science', v: '70', p: '1306-1315', doi: '10.1002/ps.3696', kind: 'journal-article' },
    { id: 'hedden2001', s: 4, t: 'Gibberellin Metabolism and Its Regulation', a: 'Hedden P.', y: 2001, j: 'Journal of Plant Growth Regulation', v: '20', p: '317-318', doi: '10.1007/s003440010039', kind: 'journal-article' },
    { id: 'hedden2012', s: 4, t: 'Gibberellin biosynthesis and its regulation', a: 'Hedden P.; Thomas S.G.', y: 2012, j: 'Biochemical Journal', v: '444', p: '11-25', doi: '10.1042/bj20120245', kind: 'journal-article' },
    { id: 'horwitz1982', s: 1, t: 'Evaluation of analytical methods used for regulation of foods and drugs', a: 'Horwitz W.', y: 1982, j: 'Analytical Chemistry', v: '54', p: '67-76', doi: '10.1021/ac00238a002', kind: 'journal-article' },
    { id: 'internationalcod2023', s: 2, t: 'International Code of Conduct on Pesticide Management', a: '', y: 2023, j: 'FAO', doi: '10.4060/cc5124en', kind: 'edited-book' },
    { id: 'internationalsta2004', s: 8, t: 'International Standard ISO/IEC 17025 General Requirements for the Competence of Testing and Calibration Laboratories', a: '', y: 2004, j: 'GMP/ISO Quality Audit Manual for Healthcare Manufacturers and Their Suppliers, (Volume 2 - Regulations, Standards, and Guidelines)', p: '433-467', doi: '10.3109/9780203026656-20', kind: 'book-chapter' },
    { id: 'isman2023', s: 6, t: 'Commercialization and regulation of botanical biopesticides', a: 'Isman M.B.', y: 2023, j: 'Development and Commercialization of Biopesticides', p: '25-36', doi: '10.1016/b978-0-323-95290-3.00001-7', kind: 'book-chapter' },
    { id: 'jacobson2015', s: 13, t: 'Yeasts as Probiotics: Established in Animals, but What About Man?', a: 'Jacobson G.K.', y: 2015, j: 'Probiotics and Prebiotics: Current Research and Future Trends', p: '115-134', doi: '10.21775/9781910190098.08', kind: 'book-chapter' },
    { id: 'jess2018', s: 11, t: 'Pesticide Use in Northern Ireland’s Arable Crops from 1992–2016 and Implications for Future Policy Development', a: 'Jess S.; Matthews D.I.; Murchie A.K. et al.', y: 2018, j: 'Agriculture', v: '8', p: '123', doi: '10.3390/agriculture8080123', kind: 'journal-article' },
    { id: 'jeyaratnam1992', s: 10, t: 'Acute pesticide poisoning and developing countries', a: 'Jeyaratnam J.', y: 1992, j: 'Occupational Health in Developing Countries', p: '255-264', doi: '10.1093/oso/9780192621221.003.0011', kind: 'book-chapter' },
    { id: 'jimeno2020', s: 8, t: 'Shelf-life prediction for Indian mango roll using accelerated shelf-life testing (ASLT) shelf-life plot approach', a: 'Jimeno B.; Rosales A.; Domingo C.', y: 2020, j: 'Food Research', v: '4', p: '839-845', doi: '10.26656/fr.2017.4(3).399', kind: 'journal-article' },
    { id: 'jones2019', s: 15, t: 'Operations Strategy and International Operations', a: 'Jones P.; Robinson P.', y: 2019, j: 'Operations Management', doi: '10.1093/hebz/9780198724353.003.0015', kind: 'book-chapter' },
    { id: 'kah2013', s: 3, t: 'Nanopesticides: State of Knowledge, Environmental Fate, and Exposure Modeling', a: 'Kah M.; Beulke S.; Tiede K. et al.', y: 2013, j: 'Critical Reviews in Environmental Science and Technology', v: '43', p: '1823-1867', doi: '10.1080/10643389.2012.671750', kind: 'journal-article' },
    { id: 'kano2008', s: 16, t: 'Data-based process monitoring, process control, and quality improvement: Recent developments and applications in steel industry', a: 'Kano M.; Nakagawa Y.', y: 2008, j: 'Computers &amp; Chemical Engineering', v: '32', p: '12-24', doi: '10.1016/j.compchemeng.2007.07.005', kind: 'journal-article' },
    { id: 'khl2019', s: 6, t: 'Mode of Action of Microbial Biological Control Agents Against Plant Diseases: Relevance Beyond Efficacy', a: 'Köhl J.; Kolnaar R.; Ravensberg W.J.', y: 2019, j: 'Frontiers in Plant Science', v: '10', doi: '10.3389/fpls.2019.00845', kind: 'journal-article' },
    { id: 'kulkarni2021', s: 5, t: 'Smoke, seaweed extracts, and vermicompost leachates—classical natural plant biostimulants', a: 'Kulkarni M.G.; Gupta S.; Ngoroyemoto N. et al.', y: 2021, j: 'Biostimulants for Crops from Seed Germination to Plant Development', p: '73-85', doi: '10.1016/b978-0-12-823048-0.00011-3', kind: 'book-chapter' },
    { id: 'levbarg2021', s: 8, t: 'Planning and Reporting Method Validation Studies Print Email. A Supplement to the Eurachem Guide «The Fitness for Purpose of Analytical Methods»', a: 'Levbarg O.', y: 2021, j: 'Measurements infrastructure', v: '2', doi: '10.33955/v2(2021)-010', kind: 'journal-article' },
    { id: 'ljung2013', s: 4, t: 'Auxin metabolism and homeostasis during plant development', a: 'Ljung K.', y: 2013, j: 'Development', v: '140', p: '943-950', doi: '10.1242/dev.086363', kind: 'journal-article' },
    { id: 'mcclements2007', s: 3, t: 'Critical Review of Techniques and Methodologies for Characterization of Emulsion Stability', a: 'Mcclements D.J.', y: 2007, j: 'Critical Reviews in Food Science and Nutrition', v: '47', p: '611-649', doi: '10.1080/10408390701289292', kind: 'journal-article' },
    { id: 'measurementdefin2003', s: 1, t: 'Measurement of pH. Definition, Standards, and Procedures (IUPAC Recommendations 2002)', a: '', y: 2003, j: 'Chemistry International -- Newsmagazine for IUPAC', v: '25', doi: '10.1515/ci.2003.25.3.18a', kind: 'journal-article' },
    { id: 'metcalfe1997', s: 7, t: 'Material balances for chemical reactors', a: 'Metcalfe I.S.', y: 1997, j: 'Chemical Reaction Engineering', doi: '10.1093/hesc/9780198565383.003.0006', kind: 'book-chapter' },
    { id: 'mulqueen1998', s: 3, t: 'Recent developments on safer formulations of agrochemicals', a: 'Mulqueen P.J.', y: 1998, j: 'Chemistry and Technology of Agrochemical Formulations', p: '121-157', doi: '10.1007/978-94-011-4956-3_5', kind: 'book-chapter' },
    { id: 'mulqueen2003', s: 3, t: 'Recent advances in agrochemical formulation', a: 'Mulqueen P.', y: 2003, j: 'Advances in Colloid and Interface Science', v: '106', p: '83-107', doi: '10.1016/s0001-8686(03)00106-4', kind: 'journal-article' },
    { id: 'nanoenabled2022', s: 11, t: 'Nano-enabled Agrochemicals in Agriculture', a: '', y: 2022, j: 'Elsevier', doi: '10.1016/c2020-0-02858-6', kind: 'edited-book' },
    { id: 'nardi2002', s: 5, t: 'Physiological effects of humic substances on higher plants', a: 'Nardi S.; Pizzeghello D.; Muscolo A. et al.', y: 2002, j: 'Soil Biology and Biochemistry', v: '34', p: '1527-1536', doi: '10.1016/s0038-0717(02)00174-8', kind: 'journal-article' },
    { id: 'nutrientrequirem2012', s: 13, t: 'Nutrient Requirements of Swine', a: '', y: 2012, j: 'National Academies Press', doi: '10.17226/13298', kind: 'edited-book' },
    { id: 'oecd1998', s: 11, t: 'OECD Principles on Good Laboratory Practice', a: 'OECD', y: 1998, j: 'OECD Series on Principles of Good Laboratory Practice and Compliance Monitoring', doi: '10.1787/9789264078536-en', kind: 'book' },
    { id: 'oldroyd2011', s: 6, t: 'The Rules of Engagement in the Legume-Rhizobial Symbiosis', a: 'Oldroyd G.E.; Murray J.D.; Poole P.S. et al.', y: 2011, j: 'Annual Review of Genetics', v: '45', p: '119-144', doi: '10.1146/annurev-genet-110410-132549', kind: 'journal-article' },
    { id: 'omelia1978', s: 7, t: 'Solid—liquid separation equipment scale-up', a: 'O’Melia C.R.', y: 1978, j: 'The Chemical Engineering Journal', v: '16', p: '236', doi: '10.1016/0300-9467(78)85064-3', kind: 'journal-article' },
    { id: 'optimalmaterials2011', s: 9, t: 'Optimal Materials Selection in Mechanical Design', a: '', y: 2011, j: 'Mechanical Design', p: '181-200', doi: '10.1201/9781439895313-10', kind: 'book-chapter' },
    { id: 'particlesize2008', s: 7, t: 'Particle Size Reduction', a: '', y: 2008, j: 'Introduction to Particle Technology', p: '311-335', doi: '10.1002/9780470727102.ch12', kind: 'other' },
    { id: 'piepho2003', s: 12, t: 'A Hitchhiker’s Guide to Mixed Models for Randomized Experiments', a: 'Piepho H.P.; Büchse A.; Emrich K.', y: 2003, j: 'Journal of Agronomy and Crop Science', v: '189', p: '310-322', doi: '10.1046/j.1439-037x.2003.00049.x', kind: 'journal-article' },
    { id: 'powles2010', s: 2, t: 'Evolution in Action: Plants Resistant to Herbicides', a: 'Powles S.B.; Yu Q.', y: 2010, j: 'Annual Review of Plant Biology', v: '61', p: '317-347', doi: '10.1146/annurev-arplant-042809-112119', kind: 'journal-article' },
    { id: 'probitanalysis2000', s: 12, t: 'Probit Analysis', a: '', y: 2000, j: 'Logistic Regression', p: '55-68', doi: '10.4135/9781412984805.n4', kind: 'book-chapter' },
    { id: 'productdesign2005', s: 15, t: 'Product Design', a: '', y: 2005, j: 'Product Design and Factory Development', p: '69-160', doi: '10.1201/9781420028980-6', kind: 'book-chapter' },
    { id: 'purposescope2006', s: 9, t: 'Purpose, scope and application of the Globally Harmonized System of Classification and Labelling of Chemicals (GHS)', a: '', y: 2006, j: 'Globally Harmonized System of Classification and Labelling of Chemicals (GHS)', p: '3-9', doi: '10.18356/59a33c34-en', kind: 'book-chapter' },
    { id: 'rademacher2015', s: 4, t: 'Plant Growth Regulators: Backgrounds and Uses in Plant Production', a: 'Rademacher W.', y: 2015, j: 'Journal of Plant Growth Regulation', v: '34', p: '845-872', doi: '10.1007/s00344-015-9541-6', kind: 'journal-article' },
    { id: 'ravindran2013', s: 13, t: 'Feed enzymes: The science, practice, and metabolic realities', a: 'Ravindran V.', y: 2013, j: 'Journal of Applied Poultry Research', v: '22', p: '628-636', doi: '10.3382/japr.2013-00739', kind: 'journal-article' },
    { id: 'renninson2018', s: 12, t: 'Methods for Estimating the Losses Caused in Rice and Other Crops by Rodents', a: 'Renninson B.; Buckle A.', y: 2018, j: 'Rodent Pest Management', p: '237-259', doi: '10.1201/9781351076456-13', kind: 'book-chapter' },
    { id: 'renshaw2018', s: 13, t: 'Animal Feed Additives', a: 'Renshaw D.W.', y: 2018, j: 'Regulatory Toxicology in the European Union', p: '355-401', doi: '10.1039/9781782622222-00355', kind: 'book-chapter' },
    { id: 'robustparameter2010', s: 12, t: 'Robust Parameter Design Experiments', a: '', y: 2010, j: 'Design and Analysis of Experiments with SAS', p: '515-568', doi: '10.1201/9781439882740-16', kind: 'book-chapter' },
    { id: 'rowland1998', s: 7, t: 'Using the Bond work index to measure operating comminution efficiency', a: 'Rowland C.A.', y: 1998, j: 'Mining, Metallurgy &amp; Exploration', v: '15', p: '32-36', doi: '10.1007/bf03403155', kind: 'journal-article' },
    { id: 'runningexperimen2021', s: 12, t: 'Running Experimental Designs', a: '', y: 2021, j: 'Experimental Designs', p: '123-154', doi: '10.4135/9781529682779.n5', kind: 'book-chapter' },
    { id: 'sebastian1998', s: 13, t: 'Implications of phytic acid and supplemental microbial phytase in poultry nutrition: a review', a: 'Sebastian S.; Touchburn S.; Chavez E.', y: 1998, j: 'World’s Poultry Science Journal', v: '54', p: '27-47', doi: '10.1079/wps19980003', kind: 'journal-article' },
    { id: 'seiber1992', s: 10, t: 'Current Technologies for Pesticide Waste Disposal', a: 'Seiber J.N.', y: 1992, j: 'ACS Symposium Series', p: '138-147', doi: '10.1021/bk-1992-0510.ch011', kind: 'book-chapter' },
    { id: 'shabir2003', s: 8, t: 'Validation of high-performance liquid chromatography methods for pharmaceutical analysis', a: 'Shabir G.A.', y: 2003, j: 'Journal of Chromatography A', v: '987', p: '57-66', doi: '10.1016/s0021-9673(02)01536-4', kind: 'journal-article' },
    { id: 'shudo2019', s: 4, t: 'Chemistry of Phenylurea Cytokinins', a: 'Shudo K.', y: 2019, j: 'Cytokinins', p: '35-42', doi: '10.1201/9781351071284-3', kind: 'book-chapter' },
    { id: 'siracusa2012', s: 9, t: 'Food Packaging Permeability Behaviour: A Report', a: 'Siracusa V.', y: 2012, j: 'International Journal of Polymer Science', v: '2012', p: '1-11', doi: '10.1155/2012/302029', kind: 'journal-article' },
    { id: 'smith2011', s: 6, t: 'Roles of Arbuscular Mycorrhizas in Plant Nutrition and Growth: New Paradigms from Cellular to Ecosystem Scales', a: 'Smith S.E.; Smith F.A.', y: 2011, j: 'Annual Review of Plant Biology', v: '62', p: '227-250', doi: '10.1146/annurev-arplant-042110-103846', kind: 'journal-article' },
    { id: 'soderberg2020', s: 14, t: 'Ammonia Production and Toxicity', a: 'Soderberg R.W.', y: 2020, j: 'Flowing Water Fish Culture', p: '97-111', doi: '10.1201/9781003075592-9', kind: 'book-chapter' },
    { id: 'soltys1938', s: 4, t: 'Über Erregungssubstanz, Wuchsstoff und Wachstum', a: 'Soltys A.; Umrath K.; Umrath C.', y: 1938, j: 'Protoplasma', v: '31', p: '454-480', doi: '10.1007/bf01633333', kind: 'journal-article' },
    { id: 'sparks2015', s: 2, t: 'IRAC: Mode of action classification and insecticide resistance management', a: 'Sparks T.C.; Nauen R.', y: 2015, j: 'Pesticide Biochemistry and Physiology', v: '121', p: '122-128', doi: '10.1016/j.pestbp.2014.11.014', kind: 'journal-article' },
    { id: 'stabilitytesting2009', s: 8, t: 'Stability Testing of New Drug Substances and Products', a: '', y: 2009, j: 'Handbook of Pharmaceutical Manufacturing Formulations', p: '52-59', doi: '10.3109/9781420081244-10', kind: 'book-chapter' },
    { id: 'subasingher1998', s: 14, t: 'Challenges to Health Management in Asian Aquaculture', a: 'SUBASINGHE R.; BARG U.', y: 1998, j: 'Asian Fisheries Science', v: '11', doi: '10.33997/j.afs.1998.11.3-4.001', kind: 'journal-article' },
    { id: 'sustainableagric2021', s: 5, t: 'Toward a Sustainable Agriculture Through Plant Biostimulants', a: '', y: 2021, j: 'MDPI', doi: '10.3390/books978-3-0365-0029-4', kind: 'edited-book' },
    { id: 'swartout2008', s: 12, t: 'Analysis of Dose–Response Uncertainty Using Benchmark Dose Modeling', a: 'Swartout J.', y: 2008, j: 'Uncertainty Modeling in Dose Response', p: '17-33', doi: '10.1002/9780470481400.ch1', kind: 'other' },
    { id: 'tadros2013', s: 3, t: 'Emulsion Formation, Stability, and Rheology', a: 'Tadros T.F.', y: 2013, j: 'Emulsion Formation and Stability', p: '1-75', doi: '10.1002/9783527647941.ch1', kind: 'other' },
    { id: 'takeuchi2017', s: 14, t: 'Closed Ecological Recirculating Aquaculture Systems', a: 'Takeuchi T.', y: 2017, j: 'Fisheries Science Series', p: '279-298', doi: '10.1007/978-4-431-56585-7_13', kind: 'book-chapter' },
    { id: 'teale2006', s: 4, t: 'Auxin in action: signalling, transport and the control of plant growth and development', a: 'Teale W.D.; Paponov I.A.; Palme K.', y: 2006, j: 'Nature Reviews Molecular Cell Biology', v: '7', p: '847-859', doi: '10.1038/nrm2020', kind: 'journal-article' },
    { id: 'thompson1996', s: 2, t: 'The Insecticide Resistance Action Committee: A Continuing Industry Initiative', a: 'Thompson G.D.; Leonard P.K.', y: 1996, j: 'ACS Symposium Series', p: '187-195', doi: '10.1021/bk-1996-0645.ch019', kind: 'book-chapter' },
    { id: 'vanfrankenhuyzen2017', s: 6, t: 'Specificity and Cross-order Activity of Bacillus thuringiensis Pesticidal Proteins', a: 'van Frankenhuyzen K.', y: 2017, j: 'Bacillus thuringiensis and Lysinibacillus sphaericus', p: '127-172', doi: '10.1007/978-3-319-56678-8_10', kind: 'book-chapter' },
    { id: 'vanlenteren2011', s: 2, t: 'The state of commercial augmentative biological control: plenty of natural enemies, but a frustrating lack of uptake', a: 'van Lenteren J.C.', y: 2011, j: 'BioControl', v: '57', p: '1-20', doi: '10.1007/s10526-011-9395-1', kind: 'journal-article' },
    { id: 'vanloon2007', s: 6, t: 'Plant responses to plant growth-promoting rhizobacteria', a: 'van Loon L.C.', y: 2007, j: 'New Perspectives and Approaches in Plant Growth-Promoting Rhizobacteria Research', p: '243-254', doi: '10.1007/978-1-4020-6776-1_2', kind: 'book-chapter' },
    { id: 'verschuere2000', s: 14, t: 'Probiotic Bacteria as Biological Control Agents in Aquaculture', a: 'Verschuere L.; Rombaut G.; Sorgeloos P. et al.', y: 2000, j: 'Microbiology and Molecular Biology Reviews', v: '64', p: '655-671', doi: '10.1128/mmbr.64.4.655-671.2000', kind: 'journal-article' },
    { id: 'yakhin2017', s: 5, t: 'Biostimulants in Plant Science: A Global Perspective', a: 'Yakhin O.I.; Lubyanov A.A.; Yakhin I.A. et al.', y: 2017, j: 'Frontiers in Plant Science', v: '7', doi: '10.3389/fpls.2016.02049', kind: 'journal-article' },
    { id: 'young1995', s: 3, t: 'A Review of Pesticide Formulations for Chemigation', a: 'Young J.; Dowler C.; Chandler L. et al.', y: 1995, j: 'Pesticide Formulations and Application Systems: Fourteenth Volume', p: '71-81', doi: '10.1520/stp12998s', kind: 'book-chapter' },
    { id: 'zhoum2013', s: 8, t: 'Rapid analysis of eight lipophilic pesticide residues in vegetables by dispersive liquid-liquid micro-extraction coupled with gas chromatography-tandem mass spectrometry', a: 'ZHOU M.; LI W.; DU X. et al.', y: 2013, j: 'Chinese Journal of Chromatography', v: '30', p: '836-842', doi: '10.3724/sp.j.1123.2012.02010', kind: 'journal-article' },
  ];
  /* ---------------------------------------------------------------- counts.
     Every count on every page of this academy comes from one of these, so a figure in prose
     can never drift away from the data it describes. They are functions; call them. */
  G.schoolCount = function () { return G.schools.length; };
  G.chapterCount = function () {
    return G.schools.reduce(function (n, s) { return n + s.chapters.length; }, 0);
  };
  G.topicCount = function () {
    return G.schools.reduce(function (n, s) {
      return n + s.chapters.reduce(function (m, c) { return m + c.topics.length; }, 0);
    }, 0);
  };
  G.projectCount = function () { return G.projects.length; };
  G.frCount = function () { return G.fr.length; };
  G.objectiveCount = function () { return G.objectives.length; };
  G.tableCount = function () {
    return G.tables.reduce(function (n, g) { return n + g[1].length; }, 0);
  };
  G.endpointCount = function () {
    return G.api.reduce(function (n, g) { return n + g[1].length; }, 0);
  };
  G.roleCount = function () { return G.roles.length; };
  G.refCount = function () { return G.refs.length; };
  G.refsWithoutAuthor = function () {
    return G.refs.filter(function (r) { return !r.a; }).length;
  };
  G.acceptanceCount = function () { return G.acceptance.length; };
  G.testCaseCount = function () { return G.acceptanceTests.length; };
  G.deliverableCount = function () { return G.deliverables.length; };
  G.clauseCount = function () { return G.trace.length; };
  G.exclusionCount = function () { return G.excludedScope.length; };
  G.lessonItemCount = function () { return G.lessonStructure.length; };

  /* ---------------------------------------------------------------- lookups */
  G.school = function (slug) {
    for (var i = 0; i < G.schools.length; i++) {
      if (G.schools[i].slug === slug || G.schools[i].code === slug) return G.schools[i];
    }
    return null;
  };

  G.ref = function (id) {
    for (var i = 0; i < G.refs.length; i++) { if (G.refs[i].id === id) return G.refs[i]; }
    return null;
  };

  /* A reference rendered as one line of plain text, in the order a bibliography uses.
     Where Crossref holds no author the line simply starts with the title; nothing is
     invented to fill the gap. */
  G.refLine = function (id) {
    var r = typeof id === 'string' ? G.ref(id) : id;
    if (!r) return null;
    var out = [];
    if (r.a) out.push(r.a + ' (' + r.y + ').');
    else out.push('(' + r.y + ').');
    out.push(r.t + '.');
    if (r.j) out.push(r.j + (r.v ? ', ' + r.v : '') + (r.p ? ', ' + r.p : '') + '.');
    if (r.pub && !r.j) out.push(r.pub + '.');
    out.push('doi:' + r.doi);
    return out.join(' ');
  };

  /* The school whose search phrase found each reference, from the harvest record. A lesson
     may cite any reference; this grouping is for the references tab. */
  G.refsForSchool = function (n) {
    return G.refs.filter(function (r) { return r.s === n; });
  };

  G.refsByKind = function () {
    var by = {};
    G.refs.forEach(function (r) { by[r.kind] = (by[r.kind] || 0) + 1; });
    return Object.keys(by).sort().map(function (k) { return [k, by[k]]; });
  };

  G.verdictCount = function (v) {
    return G.trace.filter(function (t) { return t[2] === v; }).length;
  };

  /* ---------------------------------------------------------------- self-check.
     The document states its own curriculum shape in clause 6.1 and repeats the totals in
     clause 28. If the data in this file ever stops matching those stated numbers, this throws
     on load rather than letting a page render a quietly wrong figure. */
  G.selfCheck = function () {
    var errs = [];
    function want(label, got, expect) {
      if (got !== expect) errs.push(label + ': expected ' + expect + ', found ' + got);
    }
    want('schools', G.schoolCount(), 16);
    want('chapters', G.chapterCount(), 80);
    want('lesson topics', G.topicCount(), 320);
    want('practical projects', G.projectCount(), 32);
    want('functional requirements', G.frCount(), 20);
    want('lesson structure items', G.lessonItemCount(), 16);
    want('certification levels', G.certLevels.length, 5);
    want('acceptance criteria', G.acceptanceCount(), 16);
    want('acceptance test cases', G.testCaseCount(), 16);
    want('deliverables', G.deliverableCount(), 20);
    want('roadmap phases', G.roadmap.length, 8);
    /* The acceptance tally is quoted in prose on the overview and the specification pages.
       Pin it here so a verdict cannot be changed without the sentence being changed too. */
    want('acceptance met', G.acceptanceBy('met in this edition').length, 6);
    want('acceptance partly met', G.acceptanceBy('partly met').length, 2);
    want('acceptance not met', G.acceptanceBy('not met, and deliberately so').length, 8);
    G.schools.forEach(function (s) {
      if (s.chapters.length !== 5) {
        errs.push('school ' + s.code + ' has ' + s.chapters.length + ' chapters, not 5');
      }
      s.chapters.forEach(function (c) {
        if (c.topics.length !== 4) {
          errs.push('chapter ' + s.code + '.' + c.no + ' has ' + c.topics.length +
            ' topics, not 4');
        }
      });
    });
    var seen = {};
    G.refs.forEach(function (r) {
      if (seen[r.id]) errs.push('duplicate reference id ' + r.id);
      seen[r.id] = true;
      if (!r.doi) errs.push('reference ' + r.id + ' has no DOI');
    });
    var assessTotal = G.assessment.reduce(function (n, a) { return n + a[1]; }, 0);
    want('assessment weights', assessTotal, 100);
    return errs;
  };

  var problems = G.selfCheck();
  if (problems.length) {
    throw new Error('data-apgma-srs.js self-check failed: ' + problems.join('; '));
  }

  AR.apgmaSrs = G;
}(typeof window !== 'undefined' ? window : this));
