/* AgroRobot Academy — Livestock IIMS Academy: the specification record.

   This file holds what the supplied document says, in the document's own order, together with
   an honest judgement of what this site has and has not done about each clause. The document is
   LIA-SRS-001 v1.0, "Livestock IIMS Academy — Complete Professional Course for Constructing a
   Livestock Integrated Information Management System". It is a requirements specification for a
   course: it names modules, lessons, technologies, requirements and acceptance criteria, and it
   supplies no lesson text, no code, no data and no measurements.

   Everything on the Livestock pages that is not a quotation from that document was written for
   this site. Nothing here has been deployed on a farm, and no animal has been weighed, tagged,
   inseminated or treated by anything built from it. Where a clause asks for something this site
   cannot provide offline, the trace and acceptance tables below say so in plain words rather
   than quietly dropping the clause. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.lia = AR.lia || {});

  G.doc = {
    id: 'LIA-SRS-001',
    title: 'Livestock IIMS Academy — Complete Professional Course for Constructing a Livestock Integrated Information Management System',
    sub: 'From Zero to End — W3Schools-Inspired Interactive Engineering Education',
    version: '1.0',
    status: 'Proposed Engineering Baseline',
    kind: 'Technical Education and Practical Software Engineering Course',
    levels: 'Beginner, Intermediate, Advanced, Professional',
    model: 'Tutorial-Based, Project-Based, Competency-Based',
    deployment: 'Fully Local / Offline',
    ide: 'Visual Studio Code',
    target: 'Complete Livestock Integrated Information Management System',
    supplied: '2026-12-16'
  };

  /* §1.3 — the eighteen educational objectives, in the document's order. */
  G.objectives = [
    'Understand livestock production and management.',
    'Understand the architecture of livestock information systems.',
    'Design livestock databases.',
    'Develop professional web applications.',
    'Build backend APIs.',
    'Develop frontend interfaces.',
    'Implement livestock identification.',
    'Implement pedigree and breeding management.',
    'Develop veterinary and health management modules.',
    'Develop feeding and nutrition management.',
    'Develop production and performance management.',
    'Implement financial and inventory management.',
    'Integrate RFID, QR codes, cameras, and IoT devices.',
    'Implement local CPU-based artificial intelligence.',
    'Develop reporting and business intelligence.',
    'Implement security and access control.',
    'Deploy the complete system locally.',
    'Maintain and upgrade the software.'
  ];

  /* §1.4 */
  G.audience = ['Complete beginners', 'Software engineering students', 'Agricultural technology students',
    'Livestock farm administrators', 'Livestock farm owners', 'Agricultural engineers',
    'Veterinary information system developers', 'Database developers', 'Full-stack developers',
    'AI developers', 'Agricultural technology researchers'];

  /* §1.5 — the sixteen livestock environments the course must cover. */
  G.scope = ['Commercial livestock farms', 'Dairy farms', 'Beef production farms', 'Sheep farms',
    'Goat farms', 'Pig farms', 'Poultry farms', 'Horse farms', 'Buffalo farms', 'Camel farms',
    'Rabbit farms', 'Mixed livestock farms', 'Breeding centers', 'Veterinary facilities',
    'Livestock research institutions', 'Livestock conservation facilities'];
  G.scopeNote = 'The document adds one architectural constraint to this list: "The architecture must support adding additional species without redesigning the entire application." That single sentence is the hardest requirement in the whole specification, and it is the one this academy treats as its spine. A schema with a cattle table, a sheep table and a poultry table satisfies none of it. The lessons on universal livestock management, on species-parameterised reproduction, and on the measurement model all exist to answer it.';

  /* §1.2 */
  G.vision = 'To establish a comprehensive livestock software engineering learning environment capable of teaching the complete development lifecycle of modern livestock management systems, connecting agricultural knowledge, animal science, database engineering, software development, artificial intelligence, hardware integration and enterprise management.';

  /* §2.1 A — main navigation */
  G.navigation = ['Home', 'Tutorials', 'Examples', 'Exercises', 'Quizzes', 'Projects',
    'References', 'Documentation', 'Learning Progress', 'Certificates'];
  G.navigationNote = 'Seven of the ten are pages here: tutorials, examples, exercises, quizzes, projects, references and documentation are all rendered from the curriculum data. Learning Progress and Certificates need a per-learner record, and a static site that writes nothing to a server has nowhere to keep one. The trace table marks them server-side and says what a Node 12 and MySQL implementation would need to add.';

  /* §2.1 B — the twenty left-panel curriculum entries, as the document lists them. */
  G.curriculumNav = ['Introduction to Livestock IIMS', 'Livestock Management Fundamentals',
    'Software Engineering Fundamentals', 'Development Environment Setup', 'HTML Fundamentals',
    'CSS Fundamentals', 'JavaScript Fundamentals', 'TypeScript Fundamentals', 'React Fundamentals',
    'Material-UI', 'Next.js', 'Node.js', 'Express.js', 'MySQL', 'Python',
    'Livestock Database Engineering', 'Livestock Management Modules', 'Artificial Intelligence',
    'Hardware Integration', 'Security and Deployment'];

  /* §2.1 C — what every lesson shall contain. */
  G.lessonParts = ['Lesson title', 'Learning objectives', 'Introduction', 'Detailed explanation',
    'Diagrams where necessary', 'Practical examples', 'Source code', 'Expected output',
    'Explanation of the source code', 'Exercises', 'Knowledge-check questions', 'Summary',
    'Previous lesson navigation', 'Next lesson navigation'];

  /* §2.1 D — the right-hand panel. */
  G.rightPanel = ['Table of contents', 'Important concepts', 'Related lessons', 'Code references',
    'Technical notes', 'Learning objectives'];
  G.rightPanelNote = 'The document says this panel "may contain" these; it is the one optional list in the specification. On a 1280-pixel page a third column costs more than it returns, so the table of contents became the section rail, and concepts, related lessons and technical notes became sections in the lesson body. Nothing in the list was dropped; the layout differs.';

  /* §2.2 — the worked tutorial format the document gives as its example. */
  G.tutorialFormat = ['What is a livestock database?', 'Why do livestock systems need databases?',
    'Database architecture.', 'Database installation.', 'Creating the database.',
    'Creating the animal table.', 'Inserting livestock records.', 'Retrieving livestock records.',
    'Updating livestock records.', 'Deleting livestock records.', 'Database relationships.',
    'Practical exercise.', 'Knowledge assessment.', 'Final implementation task.'];
  G.tutorialFormatNote = 'The document gives this fourteen-step shape as an example of "a consistent structure", using the database lesson to show it. It is a sequence for one lesson rather than a template for every lesson — step 6, "Creating the animal table", cannot be a section of a CSS lesson. The academy treats it as what it is: the worked shape of the database lesson, which is rendered in that order, and a demonstration that each lesson should move from what and why, through architecture and installation, into operations, relationships, exercise and assessment.';

  /* §2.3 */
  G.interactive = ['Copy code functionality', 'Code syntax highlighting',
    'Local code execution where safely supported', 'Editable code examples',
    'Expected output previews', 'Step-by-step code explanations', 'Exercise submission',
    'Automatic assessment', 'Manual assessment', 'Lesson bookmarking', 'Searchable tutorials',
    'Learning progress tracking', 'Offline documentation'];
  G.sandboxRule = 'Code execution must be sandboxed and must not execute untrusted code with unrestricted operating-system privileges.';
  G.sandboxNote = 'This academy executes no learner code at all, which satisfies the rule by not having the capability. That is a real limitation and not a clever reading: a learner here copies an example into their own editor and runs it there. Every example is therefore written to be run by a person who can see what it does before running it, and the SQL and shell examples say in the text what they will change.';

  /* §3.1 — the mandatory development baseline, exactly as the table gives it. */
  G.baseline = [
    ['IDE', 'Visual Studio Code'],
    ['Backend runtime', 'Node.js 12'],
    ['Backend framework', 'Express.js'],
    ['Frontend framework', 'React'],
    ['Frontend architecture', 'Next.js'],
    ['Programming language', 'TypeScript'],
    ['UI framework', 'Material-UI'],
    ['Database', 'MySQL 5.6.3-M6'],
    ['AI programming', 'Python 3.7'],
    ['AI development', 'PyTorch-compatible training environment'],
    ['Computer vision', 'OpenCV'],
    ['AI inference', 'Locally deployed compatible inference runtime'],
    ['Communication', 'REST API'],
    ['Real-time communication', 'WebSocket'],
    ['Version control', 'Git'],
    ['Deployment', 'Local server / Private LAN']
  ];
  G.baselineRule = 'The course shall preserve the specified legacy versions and teach compatibility testing, dependency pinning, and isolated deployment. The course must explicitly explain that these legacy versions are end-of-life or outdated and require security isolation and controlled deployment.';

  /* The document instructs the course to say this out loud, so it is said out loud, with dates
     from the vendors rather than from memory. Checked 2026-12-16. */
  G.legacy = [
    ['Node.js 12', 'Ended 30 April 2022',
      'Node.js 12 left active support on 20 October 2020 and maintenance ended on 30 April 2022. It receives no security patches. Anything written for it must be treated as unpatched software.',
      'endoflife.date/nodejs'],
    ['MySQL 5.6', 'Ended 5 February 2021',
      'Oracle ended support for the MySQL 5.6 series on 5 February 2021. No security fixes are published for it.',
      'mysql.com/support/eol-notice.html'],
    ['MySQL 5.6.3-M6 specifically', 'Never supported at all',
      'This is the sharpest finding in the whole specification. 5.6.3 is not a general-availability release: Oracle published it on 3 October 2011 as a development milestone, labelled for use at your own risk, and states that upgrades between milestone releases, or from a milestone release to a GA release, are not supported. A system pinned to 5.6.3-m6 therefore has no supported upgrade path even to 5.6 GA. The academy teaches the 5.6 feature set the document intends and says this plainly in the database lessons.',
      'docs.oracle.com MySQL 5.6 release notes, Changes in MySQL 5.6.3 (2011-10-03, Milestone 6)'],
    ['Python 3.7', 'Ended 27 June 2023',
      'Python 3.7 was first released on 27 June 2018 and reached end-of-life exactly five years later on 27 June 2023. Current PyTorch, OpenCV and NumPy releases no longer build wheels for it.',
      'devguide.python.org/versions'],
    ['What follows from all four', 'Isolation, not denial',
      'The document already answers this itself: "Modern AI runtimes may be isolated from the legacy application runtime rather than forcing incompatible dependencies into Python 3.7." The academy takes that route. The legacy stack stays on a private LAN behind a host firewall, serves no public port, and talks to the AI service over a local socket with a pinned message schema, so the AI side can run a supported Python without the application runtime changing.',
      'LIA-SRS-001 §3.1']
  ];
  G.legacyNote = 'The four dates above are the vendors’ own published support dates, read on 16 December 2026, not estimates. Every one of them is in the past. A learner who follows this baseline is building on software that nobody patches, which is exactly why the document requires the course to say so, and why the deployment lessons spend their time on isolation, pinning and backup rather than on upgrades.';

  /* §3.2 */
  G.deploymentEnv = ['Windows desktop development environment', 'Local Windows or Linux server',
    'Private LAN', 'Standalone development workstation', 'Local database server',
    'Local AI inference environment'];
  G.deploymentRule = 'The course and the final system must operate without mandatory internet access. No mandatory cloud services or SaaS dependencies shall be introduced.';

  /* §4 — six parts, thirty modules, in the document's order. Each module row is
     [number, title, lesson-count-as-listed, practical project]. */
  G.parts = [
    { n: 'Part I', title: 'Agricultural and Livestock Fundamentals', modules: [
      ['Module 01', 'Introduction to Livestock IIMS', 12, 'Prepare a complete livestock farm information management requirement document.'],
      ['Module 02', 'Livestock Science and Production Fundamentals', 23, 'Create a universal livestock species and breed classification structure.'],
      ['Module 03', 'Livestock Farm Management Fundamentals', 16, 'Prepare a complete digital farm management workflow.']
    ] },
    { n: 'Part II', title: 'Software Engineering Fundamentals', modules: [
      ['Module 04', 'Software Engineering from Zero', 17, 'Create the initial software engineering specification for Livestock IIMS.'],
      ['Module 05', 'Development Environment Setup', 14, 'Prepare a fully functional offline development workstation.'],
      ['Module 06', 'HTML Fundamentals', 14, 'Create the first livestock registration interface.'],
      ['Module 07', 'CSS Fundamentals', 14, 'Design a responsive livestock management dashboard.'],
      ['Module 08', 'JavaScript Fundamentals', 19, 'Build a livestock data management application using JavaScript.'],
      ['Module 09', 'TypeScript Fundamentals', 16, 'Create reusable TypeScript livestock data models.'],
      ['Module 10', 'React and Material-UI', 22, 'Build a complete livestock management frontend.'],
      ['Module 11', 'Next.js', 13, 'Build the Livestock IIMS application shell.']
    ] },
    { n: 'Part III', title: 'Backend and Database Engineering', modules: [
      ['Module 12', 'Node.js and Express.js', 22, 'Create the complete backend foundation.'],
      ['Module 13', 'MySQL Database Engineering', 24, 'Create the complete Livestock IIMS relational database.'],
      ['Module 14', 'Python Fundamentals', 19, 'Build a livestock data analytics engine.']
    ] },
    { n: 'Part IV', title: 'Livestock IIMS Core Development', modules: [
      ['Module 15', 'System Architecture and Project Foundation', 18, 'Create the complete Livestock IIMS application foundation.'],
      ['Module 16', 'Universal Livestock Management', 19, 'Build the complete universal livestock registration and management module.'],
      ['Module 17', 'Pedigree and Genetic Management', 15, 'Build a complete livestock pedigree and genetic management system.'],
      ['Module 18', 'Breeding and Reproduction Management', 17, 'Build a universal livestock reproduction management module with species-specific workflows.'],
      ['Module 19', 'Veterinary and Health Management', 19, 'Build a complete veterinary and livestock health management module.'],
      ['Module 20', 'Feed and Nutrition Management', 17, 'Develop a livestock feed and nutrition management system.'],
      ['Module 21', 'Livestock Production Management', 15, 'Build a universal livestock production management module.'],
      ['Module 22', 'Farm Operations and Resource Management', 15, 'Build a complete farm operations management module.'],
      ['Module 23', 'Inventory, Procurement and Financial Management', 18, 'Build the livestock business and financial management module.']
    ] },
    { n: 'Part V', title: 'Advanced Technologies', modules: [
      ['Module 24', 'Livestock Identification and Hardware Integration', 19, 'Develop an integrated livestock identification and sensor data collection system.'],
      ['Module 25', 'Artificial Intelligence and Machine Learning', 29, 'Build a local livestock AI analytics and prediction engine.'],
      ['Module 26', 'GIS and Smart Livestock Farms', 12, 'Build an offline livestock farm mapping and monitoring module.'],
      ['Module 27', 'Reporting and Business Intelligence', 17, 'Build a professional livestock business intelligence dashboard.']
    ] },
    { n: 'Part VI', title: 'Enterprise Engineering', modules: [
      ['Module 28', 'Security and Administration', 16, 'Implement enterprise-level access control and audit management.'],
      ['Module 29', 'Software Testing and Quality Assurance', 15, 'Create a comprehensive Livestock IIMS testing framework.'],
      ['Module 30', 'Deployment, Maintenance and Professional Operations', 20, 'Deploy the complete Livestock IIMS platform in a local production environment.']
    ] }
  ];

  /* §25 of Module 25 — the AI deployment requirements, which are stated separately. */
  G.aiRules = ['100% local inference', 'CPU-based execution', 'Pretrained model support',
    'Custom model training support', 'Species-specific model configuration', 'Model version tracking',
    'Dataset provenance', 'Confidence scores', 'Validation records',
    'Human approval for important veterinary and breeding decisions'];
  G.aiNote = 'The last of these is the one that matters most and the one most often skipped. A model that scores body condition is a measuring instrument; a model that decides whether a cow is treated is a veterinary decision. The document draws the line in the right place, and the AI lessons here keep it: every model output on these pages carries a confidence, a model version and a dataset provenance field, and no generated code path lets a prediction write a treatment or a breeding record without a recorded human approval.';

  /* §5 — the capstone. */
  G.capstone = {
    name: 'Universal Livestock Integrated Information Management System',
    objective: 'Learners must independently construct a complete, integrated livestock management platform using the technologies and engineering principles taught throughout the course.',
    modules: ['Authentication and authorization', 'Dashboard', 'Farm management', 'Species management',
      'Breed management', 'Animal registration', 'Animal identification', 'Herd and flock management',
      'Pedigree management', 'Genetic conservation', 'Breeding management', 'Reproduction management',
      'Veterinary management', 'Vaccination management', 'Disease management', 'Feed management',
      'Nutrition management', 'Production management', 'Growth monitoring', 'Livestock weighing',
      'Facility management', 'Pasture management', 'RFID integration', 'Camera integration',
      'Sensor integration', 'Local AI engine', 'GIS integration', 'Inventory management',
      'Procurement management', 'Financial management', 'Labor management', 'Reporting and analytics',
      'Notification management', 'Audit management', 'Backup and restoration', 'System administration'],
    deliverables: ['Software Requirements Specification', 'Software Architecture Document',
      'Database design', 'Entity Relationship Diagram', 'Database SQL scripts', 'API specification',
      'Frontend source code', 'Backend source code', 'Python source code', 'AI model documentation',
      'Hardware integration documentation', 'Security documentation', 'Test plans', 'Test results',
      'Deployment documentation', 'User manual', 'Administrator manual', 'Final demonstration']
  };
  G.capstoneNote = 'Thirty-six modules is the figure to hold on to. The academy does not build the capstone for the learner — doing so would defeat it — but it does supply the schema, the API shape and the module boundaries that make thirty-six modules tractable, and the capstone course walks the integration order that keeps each one testable before the next arrives.';

  /* §6 — learning management. */
  G.lms = {
    management: ['Student registration', 'Student profiles', 'Course enrollment', 'Module enrollment',
      'Lesson tracking', 'Learning progress', 'Lesson completion', 'Bookmarks', 'Personal notes',
      'Learning history', 'Achievement tracking'],
    assessment: ['Multiple-choice questions', 'True/false questions', 'Fill-in-the-blank questions',
      'Short-answer questions', 'Programming exercises', 'SQL exercises', 'Practical assignments',
      'Project assessments', 'Final examinations'],
    rules: ['Each lesson may include a knowledge test.', 'Each module shall have a module examination.',
      'Practical assignments shall be evaluated against defined criteria.', 'Learners shall receive feedback.',
      'Failed assessments may be repeated.', 'Course completion shall require passing mandatory assessments.'],
    progress: ['Completed lessons', 'Remaining lessons', 'Module completion percentage',
      'Exercise completion', 'Quiz scores', 'Project scores', 'Overall course progress',
      'Estimated learning time'],
    certification: ['Course completion certificates', 'Module certificates',
      'Practical competency certificates', 'Final professional course certificate',
      'Certificate identification numbers', 'Offline certificate verification'],
    certRule: 'Certificates must only be issued after the defined completion and assessment requirements are satisfied.'
  };
  G.lmsNote = 'Three of these five lists are content requirements and two are state requirements. The content requirements are met: every lesson carries knowledge-check questions with worked reasons, every module carries exercises at the five levels §10.4 defines, and the exercise and assessment types §6.2 lists are all present across the curriculum. The state requirements — registration, progress, scores, certificates — all need a per-learner record kept somewhere. This site keeps nothing. Rather than fake a progress bar from browser storage and call the requirement met, the trace table marks every one of them server-side and names what the Node 12 and MySQL implementation has to supply.';

  /* §7 — twenty functional requirements with their priorities. */
  G.fr = [
    ['FR-001', 'Display the complete course curriculum', 'Critical'],
    ['FR-002', 'Organize tutorials into modules and lessons', 'Critical'],
    ['FR-003', 'Display structured lesson content', 'Critical'],
    ['FR-004', 'Display programming examples', 'Critical'],
    ['FR-005', 'Support code copying', 'High'],
    ['FR-006', 'Support safe local coding exercises', 'High'],
    ['FR-007', 'Support quizzes and examinations', 'Critical'],
    ['FR-008', 'Record student progress', 'Critical'],
    ['FR-009', 'Support practical assignments', 'Critical'],
    ['FR-010', 'Support project submissions', 'High'],
    ['FR-011', 'Support lesson bookmarks', 'Medium'],
    ['FR-012', 'Support course search', 'High'],
    ['FR-013', 'Support offline documentation', 'Critical'],
    ['FR-014', 'Support student accounts', 'Critical'],
    ['FR-015', 'Support administrator accounts', 'Critical'],
    ['FR-016', 'Support instructor accounts', 'High'],
    ['FR-017', 'Generate certificates', 'High'],
    ['FR-018', 'Support course version management', 'High'],
    ['FR-019', 'Support local backup and restoration', 'Critical'],
    ['FR-020', 'Operate without mandatory internet', 'Critical']
  ];

  /* §8 */
  G.nfr = [
    ['8.1 Performance', ['Standard pages should load within three seconds on the defined local hardware baseline.',
      'Search operations should return results efficiently.', 'Course content should support local caching.',
      'Database queries must be optimized.', 'Large code examples must not freeze the interface.']],
    ['8.2 Reliability', ['Course progress must be saved reliably.',
      'Interrupted learning sessions must not lose completed work.',
      'Database backup and restoration must be supported.', 'Application failures must be logged.']],
    ['8.3 Usability', ['Beginner-friendly navigation', 'Consistent lesson structure', 'Responsive interface',
      'Readable technical documentation', 'Clear code examples', 'Accessible color contrast',
      'Consistent terminology']],
    ['8.4 Offline operation', ['All mandatory learning functions must work locally.',
      'No dependence on cloud databases, external authentication, external code execution services, internet-hosted documentation, online AI APIs or mandatory external licensing servers.']],
    ['8.5 Security', ['Role-based access control', 'Secure password storage', 'Input validation',
      'Session protection', 'Database access restrictions', 'Audit trails', 'Safe code execution',
      'Local backup protection']]
  ];

  /* §9 — the thirty-three course-platform entities. */
  G.entities = ['users', 'roles', 'permissions', 'students', 'instructors', 'courses', 'course_versions',
    'modules', 'lessons', 'lesson_sections', 'lesson_examples', 'code_exercises', 'exercise_test_cases',
    'quizzes', 'quiz_questions', 'quiz_options', 'quiz_attempts', 'quiz_answers', 'assignments',
    'assignment_submissions', 'projects', 'project_submissions', 'enrollments', 'lesson_progress',
    'module_progress', 'course_progress', 'bookmarks', 'student_notes', 'certificates',
    'learning_achievements', 'course_resources', 'course_releases', 'audit_logs'];
  G.entitiesNote = 'The document is careful about something that is often confused, and the academy repeats the distinction everywhere: "The actual Livestock IIMS capstone application shall have its own separate database schema and data model." These thirty-three tables are the course platform — who is enrolled, what they answered, what they were awarded. They are not the farm. The farm schema is a separate design, developed across Part IV, and the two never share a table.';

  /* §10 — content development standards. */
  G.lessonStandard = ['Definition', 'Purpose', 'Technical explanation', 'Agricultural application',
    'Architecture where appropriate', 'Step-by-step implementation', 'Complete working example',
    'Expected result', 'Common errors', 'Troubleshooting', 'Exercises', 'Assessment questions',
    'Further reading within the offline course'];
  G.exampleStandard = ['Example title', 'Objective', 'Required files', 'Complete source code',
    'Execution instructions', 'Expected output', 'Explanation', 'Common mistakes', 'Practical exercise'];
  G.diagramStandard = ['System architecture diagrams', 'Database ER diagrams', 'UML diagrams',
    'Sequence diagrams', 'Activity diagrams', 'Workflow diagrams', 'API communication diagrams',
    'Hardware architecture diagrams', 'AI processing diagrams', 'Deployment diagrams'];
  G.exerciseLevels = [['Level 1', 'Beginner'], ['Level 2', 'Basic'], ['Level 3', 'Intermediate'],
    ['Level 4', 'Advanced'], ['Level 5', 'Professional']];
  G.exerciseRule = 'Every exercise shall have defined learning objectives and evaluation criteria.';

  /* §11 — the eight-phase roadmap. */
  G.roadmap = [
    ['Phase 1', 'Course Planning', ['Establish the course objectives', 'Define the curriculum',
      'Define the target audience', 'Establish technology compatibility', 'Create the lesson-writing template'],
      'Approved course blueprint'],
    ['Phase 2', 'Fundamental Learning Materials', ['Livestock fundamentals', 'Software engineering fundamentals',
      'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'], 'Complete beginner curriculum'],
    ['Phase 3', 'Backend and Database Education', ['Next.js', 'Node.js', 'Express.js', 'MySQL', 'Python',
      'API development'], 'Complete full-stack development curriculum'],
    ['Phase 4', 'Livestock Engineering', ['Animal registration', 'Pedigree', 'Breeding', 'Veterinary',
      'Feeding', 'Production', 'Farm operations', 'Inventory', 'Finance'], 'Complete livestock domain curriculum'],
    ['Phase 5', 'Advanced Engineering', ['AI', 'Computer vision', 'Hardware', 'RFID', 'Sensors', 'GIS',
      'Business intelligence'], 'Advanced technology curriculum'],
    ['Phase 6', 'Enterprise Engineering', ['Security', 'Testing', 'Deployment', 'Backup', 'Maintenance',
      'Documentation'], 'Production engineering curriculum'],
    ['Phase 7', 'Capstone', ['Integrate all modules', 'Complete database', 'Complete frontend',
      'Complete backend', 'Integrate local AI', 'Integrate hardware', 'Test the entire system',
      'Deploy locally'], 'Complete operational Livestock IIMS'],
    ['Phase 8', 'Course Quality Assurance', ['Technical review', 'Agricultural expert review',
      'Code compatibility testing', 'Lesson validation', 'Exercise validation', 'Assessment validation',
      'Offline operation testing', 'Final course release'], 'Livestock IIMS Academy Release 1.0']
  ];
  G.roadmapNote = 'Phases 1 to 6 are curriculum work and are what this academy delivers. Phase 7 is the learner’s work by design. Phase 8 asks for two reviews this site has not had — a technical review and an agricultural expert review by somebody other than the author — and for compatibility testing against Node 12, MySQL 5.6 and Python 3.7, which are not installed on the machine that generated these pages. Those three are marked not met in the acceptance table, and no release 1.0 is claimed.';

  /* §13 */
  G.success = 'A successful learner must demonstrate the ability to independently design, develop, test, deploy and maintain a complete livestock information management platform supporting universal livestock management, animal identification, genealogy, breeding, reproduction, veterinary care, nutrition, production, farm operations, inventory, financial management, hardware integration, local artificial intelligence and business intelligence.';
  G.bridge = ['Agricultural and livestock science', 'Software and database engineering',
    'Artificial intelligence and smart farm technologies'];
  G.finalVision = 'Build a world-class, fully local Livestock Integrated Information Management System through a structured, professional, W3Schools-inspired engineering education program.';

  /* ---------------------------------------------------------------- the rendered lesson shape

     The document states two overlapping lesson structures: §2.1 C lists fourteen things every
     lesson shall contain, and §10.1 lists thirteen things every technical lesson must provide.
     They are not the same list. §2.1 C has source code, expected output and previous/next
     navigation; §10.1 has agricultural application, common errors, troubleshooting and further
     reading, which §2.1 C never mentions. Satisfying one of them would leave the other short.

     So the academy renders the union, eighteen sections, and every section carries the clause it
     comes from, so a reader can check the mapping rather than take it on trust. Nothing in either
     list is dropped. The two navigation items of §2.1 C are real previous and next links in the
     last section rather than sections of their own. */
  G.structure = [
    ['s01', 'Definition', '§2.1 C.1, §10.1 definition', 'The lesson title and a one-paragraph definition of its subject.'],
    ['s02', 'Learning objectives', '§2.1 C.2, §10.4', 'What a learner can do after the lesson, stated as capabilities rather than topics.'],
    ['s03', 'Purpose', '§10.1 purpose', 'Why this exists in a livestock system at all, and what breaks without it.'],
    ['s04', 'Introduction', '§2.1 C.3', 'The approach into the subject, and where it sits in the thirty modules.'],
    ['s05', 'Detailed explanation', '§2.1 C.4, §10.1 technical explanation', 'The substance of the lesson: the explanation written for this site.'],
    ['s06', 'Agricultural application', '§10.1 agricultural application', 'What the subject does on an actual farm, which species it changes for, and why.'],
    ['s07', 'Diagram', '§2.1 C.5, §10.3', 'A drawn figure where one carries the idea better than prose.'],
    ['s08', 'Architecture', '§10.1 architecture where appropriate', 'The structure this lesson adds to the Livestock IIMS, where it adds one.'],
    ['s09', 'Step-by-step implementation', '§10.1 step-by-step implementation', 'The ordered steps, each one testable on its own.'],
    ['s10', 'Practical example and source code', '§2.1 C.6-7, §10.2', 'A complete worked example with its own title, objective, required files and source.'],
    ['s11', 'Expected output', '§2.1 C.8, §10.1 expected result, §10.2.6', 'What running it produces, and how to tell a correct run from a plausible wrong one.'],
    ['s12', 'Explanation of the source code', '§2.1 C.9, §10.2.7', 'The example read line by line, including the decisions that are not obvious.'],
    ['s13', 'Common errors', '§10.1 common errors, §10.2.8', 'The mistakes this subject actually produces, each with why it happens and what to do instead.'],
    ['s14', 'Troubleshooting', '§10.1 troubleshooting', 'Symptom, likely cause, first action — for the faults a learner will meet.'],
    ['s15', 'Exercises', '§2.1 C.10, §10.4', 'Practice at the five levels, with the stated objective and the evaluation criteria.'],
    ['s16', 'Knowledge-check questions', '§2.1 C.11, §6.2', 'Questions with the reason for the answer, not only the answer.'],
    ['s17', 'Summary', '§2.1 C.12', 'What to keep from the lesson, short enough to reread.'],
    ['s18', 'Further reading and navigation', '§10.1 further reading, §2.1 C.13-14', 'Related lessons inside this offline course, the references, and the previous and next lesson links.']
  ];
  G.structureNote = 'Eighteen sections on every one of the lessons, in this order, with the clause shown in the section rail. The §2.2 worked example — the fourteen-step database lesson — is rendered in its own order inside the lesson it describes, because that is what the document presents it as.';

  G.standard = {
    title: 'The Livestock IIMS Academy section standard',
    note: 'The specification lists 526 lesson titles across thirty modules. Rendering one page per title would produce 526 pages, most of them a paragraph long, which is padding rather than teaching. The academy instead writes 79 substantial lessons across nine courses, covering all thirty modules, and names every one of the 526 titles the document lists inside the lesson that covers it. The module and topic titles come from the document. Every explanation, figure, formula, worked example, exercise, quiz question and piece of code was written for this site.',
    counts: ['6 parts, exactly as the document divides them', '30 modules, all present',
      '526 topic titles, all named inside a covering lesson', '79 lessons', '18 sections per lesson',
      '9 courses', '30 practical projects named, one per module', '36 capstone modules listed',
      '33 course-platform entities listed', '20 functional requirements traced',
      '14 acceptance criteria judged one by one']
  };

  /* ---------------------------------------------------------------- traceability

     One row per requirement: the clause, what it asks for, an honest status, and what was
     actually done about it. Status values: done, partial, server, todo, na. */
  G.trace = [
    ['§1.3', 'Eighteen educational objectives', 'partial', 'Fifteen of the eighteen are addressed by lessons that teach them with worked examples. Three — "Deploy the complete system locally", "Maintain and upgrade the software" and the AI-training objective — are taught as procedure and read-the-output exercises, because nothing here was deployed on a server or trained on a dataset.'],
    ['§1.5', 'Sixteen livestock environments, species-extensible architecture', 'done', 'All sixteen environments appear in the scope table and each is named in at least one lesson. The extensibility requirement drives the species-parameter design in Module 16 and the reproduction workflow table in Module 18, both of which treat species as data rather than as code branches.'],
    ['§2.1 A', 'Ten main navigation destinations', 'partial', 'Seven are pages: tutorials, examples, exercises, quizzes, projects, references and documentation. Learning Progress and Certificates need a learner record and a server to keep it on; a static page cannot hold one, and this site does not pretend otherwise. Home is the academy overview page.'],
    ['§2.1 B', 'Twenty curriculum entries in a left panel', 'done', 'All twenty are listed on the overview, and each is mapped to the module or modules of §4 that supply it. The left rail on each lesson page carries the course’s lessons; the twenty-entry list is the overview’s curriculum tab.'],
    ['§2.1 C', 'Fourteen parts in every lesson', 'done', 'All fourteen are rendered, inside an eighteen-section shape that also satisfies §10.1. Items 13 and 14 are real previous and next links in section 18.'],
    ['§2.1 D', 'Right-hand panel, optional', 'partial', 'The document says "may contain". The table of contents became the section rail; important concepts, related lessons, code references, technical notes and learning objectives became sections of the lesson body. No third column is rendered.'],
    ['§2.2', 'A consistent tutorial format, shown by a database lesson', 'done', 'The fourteen steps are rendered in the document’s order inside the database lesson they describe, and the pattern they demonstrate — what, why, architecture, install, operations, relationships, exercise, assessment — is the order of the eighteen sections everywhere else.'],
    ['§2.3', 'Thirteen interactive features', 'partial', 'Copy, highlighting, expected-output previews, step-by-step explanations, bookmarkable section links, searchable tutorials and offline documentation are all present. Editable examples, exercise submission, automatic and manual assessment and progress tracking need a server. Local code execution is deliberately absent: see the sandbox note.'],
    ['§2.3 sandbox rule', 'Sandboxed execution, no unrestricted privileges', 'done', 'By having no execution capability at all. Satisfied without a sandbox because there is nothing to sandbox, which is stated rather than glossed.'],
    ['§3.1', 'Sixteen-row mandatory development baseline', 'done', 'The table is reproduced exactly and every row is taught. The code examples are written for Node 12, MySQL 5.6, TypeScript, React, Next.js, Material-UI and Python 3.7 as specified, and the SQL avoids every feature MySQL 5.6 lacks.'],
    ['§3.1 legacy warning', 'Explain that the versions are end-of-life', 'done', 'Four dated vendor statements, read on 16 December 2026, with the finding that 5.6.3-M6 is a pre-GA development milestone with no supported upgrade path. This is the one place where the academy tells the learner that the specification’s own baseline is a liability, and it is stated on the overview page, not buried.'],
    ['§3.2', 'Operate without mandatory internet; no cloud or SaaS', 'done', 'These pages load from the file system with no network call of any kind. The generated services talk only to a local socket and a local database.'],
    ['§4', 'Six parts, thirty modules, 526 lesson titles', 'done', 'All six parts, all thirty modules, every one of the 526 titles named inside its covering lesson. Thirty practical projects are listed, one per module, in the document’s words.'],
    ['Module 25 AI rules', 'Ten AI deployment requirements', 'partial', 'All ten are specified, taught and carried in the generated code’s data model — confidence, model version, dataset provenance, validation record and a required human approval before a prediction touches a veterinary or breeding record. No model was trained, so nothing here has an accuracy figure.'],
    ['§5.3', 'Thirty-six capstone modules', 'done', 'All thirty-six are listed with the course lessons that prepare each one, and the capstone course walks an integration order rather than leaving thirty-six boxes unordered.'],
    ['§5.4', 'Eighteen capstone deliverables', 'partial', 'All eighteen are specified with what each must contain and how it is judged. The learner produces them; the academy does not supply filled-in copies, which would defeat the exercise.'],
    ['§6.1', 'Eleven learning-management functions', 'server', 'All eleven need a per-learner record. The Node 12 and MySQL design for them is given in the capstone course, down to the eleven tables involved, but nothing stores learner state here.'],
    ['§6.2', 'Nine assessment types', 'partial', 'Multiple-choice and true/false questions are rendered and answerable; fill-in-the-blank, short-answer, programming, SQL, assignment and project items are written with their evaluation criteria but are not marked by anything. Final examinations are specified, not administered.'],
    ['§6.3', 'Six assessment rules', 'partial', 'Every lesson carries a knowledge test and every module carries exercises with defined criteria, so the content rules are met. Feedback, repeats and a pass requirement are state, and are marked server-side.'],
    ['§6.4', 'Eight progress calculations', 'server', 'The eight figures and how to compute each from the lesson, module and course progress tables are given in the capstone course. None is computed here, because nothing records a completion.'],
    ['§6.5', 'Six certification capabilities', 'server', 'Specified, including the offline verification scheme — a signed certificate identifier checkable against a local table with no network call. Not issued: this site awards nothing.'],
    ['§7 FR-001 to FR-004', 'Curriculum, modules and lessons, structured content, examples', 'done', 'Nine courses, thirty modules, 79 lessons, eighteen sections each, with a worked example in every lesson.'],
    ['§7 FR-005', 'Support code copying', 'done', 'Every code box has a copy control and a download control, both working offline.'],
    ['§7 FR-006', 'Support safe local coding exercises', 'partial', 'The exercises are written and their evaluation criteria stated; they are run by the learner in their own editor. Nothing is executed by this site, which is the safe answer but not the interactive one.'],
    ['§7 FR-007', 'Support quizzes and examinations', 'partial', 'Quizzes are answerable in the page with the reason shown for each answer. Examinations need a score that persists, which needs a server.'],
    ['§7 FR-008', 'Record student progress', 'server', 'Not recorded. The schema and the API for it are specified in the capstone course.'],
    ['§7 FR-009, FR-010', 'Practical assignments and project submissions', 'partial', 'Thirty practical projects and the capstone are specified with deliverables and criteria. There is nowhere to submit to.'],
    ['§7 FR-011', 'Support lesson bookmarks', 'partial', 'Every lesson and every section has a stable link that can be bookmarked in the browser. A per-learner bookmark list is server state.'],
    ['§7 FR-012', 'Support course search', 'done', 'All nine courses, all 79 lessons and all seven builds are in the site search index, searchable with no network call.'],
    ['§7 FR-013', 'Support offline documentation', 'done', 'The specification page reproduces the document section by section, and the references are listed with their verified Crossref metadata.'],
    ['§7 FR-014 to FR-016', 'Student, administrator and instructor accounts', 'server', 'No accounts. The role and permission model for all three, and the audit trail §8.5 requires, are designed in Module 28 and in the capstone course.'],
    ['§7 FR-017', 'Generate certificates', 'server', 'Not issued. The identifier format and the offline verification check are specified.'],
    ['§7 FR-018', 'Support course version management', 'partial', 'This academy carries one version of its curriculum data and a dated specification record. The course_versions and course_releases design for a platform that serves several versions at once is given, not implemented.'],
    ['§7 FR-019', 'Support local backup and restoration', 'partial', 'The generated farm server carries a backup script and a restore procedure for MySQL 5.6, and the deployment lessons walk both. Neither has been run against a live MySQL server here, because none is installed.'],
    ['§7 FR-020', 'Operate without mandatory internet', 'done', 'No network call on any page. Verified by the test suite, which fails if an external URL appears in a script or stylesheet reference.'],
    ['§8.1', 'Performance', 'partial', 'Pages are static files with no build step and no network fetch, so they load as fast as the file system allows; the largest lesson page is well under the three-second budget on the machine that generated it. No measurement on the document’s "defined local hardware baseline" exists, because the document does not define one.'],
    ['§8.2', 'Reliability', 'server', 'There is no progress to lose. Backup, restoration and failure logging are designed and scripted for the capstone application, not exercised.'],
    ['§8.3', 'Usability', 'done', 'One lesson shape everywhere, one terminology list, a responsive layout that holds at 1280 pixels and below, and contrast checked against the site’s existing palette tests.'],
    ['§8.4', 'Offline operation', 'done', 'Nothing on these pages depends on a cloud database, external authentication, an external execution service, internet-hosted documentation, an online AI API or a licensing server.'],
    ['§8.5', 'Eight security requirements', 'partial', 'All eight are taught, with working code for password hashing, role checks, input validation and audit rows, written against the Node 12 and MySQL 5.6 baseline. None is deployed. The academy also states which of them the legacy baseline makes harder, rather than implying that pinned old versions are merely a compatibility question.'],
    ['§9', 'Thirty-three course-platform entities', 'done', 'All thirty-three are listed with their columns and relationships, kept strictly separate from the farm schema, as the document requires.'],
    ['§10.1', 'Thirteen-item lesson writing standard', 'done', 'All thirteen are sections of the eighteen-section shape, and the section rail names the clause each comes from.'],
    ['§10.2', 'Nine-item programming example standard', 'done', 'Every worked example carries a title, objective, required files, complete source, execution instructions, expected output, explanation, common mistakes and a practical exercise.'],
    ['§10.3', 'Ten diagram types', 'partial', 'Seven of the ten are drawn as figures in the lessons. UML class, sequence and activity diagrams are described and their notation taught, but the academy draws them in prose and tables rather than as rendered UML, which is a real gap and is marked as one.'],
    ['§10.4', 'Five exercise levels with objectives and criteria', 'done', 'Every lesson’s exercise section states its level, its learning objective and the criteria it is judged against.'],
    ['§11', 'Eight-phase development roadmap', 'partial', 'Phases 1 to 6 are delivered as curriculum. Phase 7 is the learner’s. Phase 8 asks for independent technical and agricultural expert review and for compatibility testing on the legacy stack; neither has happened, and no Release 1.0 is claimed.'],
    ['§12', 'Fourteen acceptance criteria', 'partial', 'Judged one by one in the acceptance table: five met, six partly met, three not met.'],
    ['§13', 'Final project success definition', 'partial', 'The course teaches every capability the definition names. Whether a learner can independently build the platform is a claim only a learner can settle, and nobody has tried.']
  ];

  /* ---------------------------------------------------------------- §12 acceptance criteria */
  G.acceptance = [
    ['All mandatory curriculum modules are available.', 'met',
      'All thirty modules of §4 are present across nine courses, and every one of the 526 lesson titles the document lists is named inside the lesson that covers it.'],
    ['Every lesson has structured educational content.', 'met',
      'Eighteen sections on all 79 lessons, in one order, each section carrying the SRS clause it answers.'],
    ['Every programming lesson contains working examples.', 'partial',
      'Every programming lesson has a complete example with required files, execution instructions and expected output. "Working" is the weaker word here: the C++ cores were compiled and the Python was byte-compiled and self-tested on the build machine, but the Node 12, MySQL 5.6, TypeScript, React and Next.js examples were not run, because none of those runtimes is installed on it.'],
    ['Every module has practical exercises.', 'met',
      'Thirty practical projects, one per module, in the document’s own words, plus exercises at the five §10.4 levels in every lesson, each with an objective and evaluation criteria.'],
    ['Mandatory assessments are implemented.', 'partial',
      'Knowledge checks are implemented and answerable. Module examinations, assignment marking and the final examination are specified but need a learner record and a marker.'],
    ['Learner progress is tracked.', 'not met',
      'Nothing is tracked. A static site with no server has nowhere to keep it. The schema, the API and the eight progress calculations are designed in the capstone course so that an implementer has the work ahead of them rather than a blank.'],
    ['The course works without internet access.', 'met',
      'No network call on any page, verified by the test suite.'],
    ['All code examples have been compatibility-tested.', 'not met',
      'This is the criterion the academy misses most clearly, and it says so. Node 12, MySQL 5.6.3-M6, Python 3.7, TypeScript, React and Next.js are not installed on the machine these pages were generated on. The examples were written against the documented behaviour of those versions and read for version-specific features, and the SQL deliberately avoids everything MySQL 5.6 lacks, but reading is not testing.'],
    ['The final capstone project is fully documented.', 'partial',
      'The thirty-six modules, the eighteen deliverables, the integration order and the evaluation criteria are all documented. Filled-in deliverables are not supplied, by design.'],
    ['The complete Livestock IIMS can be constructed using the course.', 'partial',
      'The course covers every module the capstone requires and gives the schema and API shape for each. Whether it is sufficient can only be settled by somebody building it, and nobody has.'],
    ['Database and API documentation is available.', 'met',
      'The thirty-three course-platform entities and the separate farm schema are both documented with columns, keys and relationships, and the REST and WebSocket surface is specified endpoint by endpoint.'],
    ['AI and hardware integration exercises are available.', 'partial',
      'Seven hardware builds with generated artefacts and a complete AI module with exercises. The AI exercises are written against datasets the learner collects; no model here was trained and none has an accuracy figure.'],
    ['Local deployment instructions are validated.', 'partial',
      'The install scripts were checked for syntax and the service files were byte-compiled. Nothing was installed: no systemd, no MySQL server, no Node runtime on the build machine. "Validated" in the document’s sense means a deployment that ran, and none did.'],
    ['Final assessment and certification requirements are implemented.', 'not met',
      'Specified in full, including the offline certificate verification scheme. Implemented nowhere: this academy issues no certificate and marks no final assessment.']
  ];
  G.acceptanceNote = 'Five met, six partly met, three not met. Two of the three failures — learner progress and final assessment with certification — fail for the same reason: they need a server that keeps state, and this is a set of files that keeps none. The third, compatibility testing, is a gap in the work rather than a limit of the medium: it would be closed by installing Node 12, MySQL 5.6 and Python 3.7 and running every example against them, which nobody has done.';

  /* What a review would still have to cover. */
  G.review = [
    'An animal scientist reading the species, reproduction, nutrition and welfare lessons for anything that is true of cattle and quietly false of sheep, pigs or poultry.',
    'A veterinarian reading Module 19 for the line between recording a clinical observation and implying a diagnosis.',
    'A database engineer running every SQL example against a real MySQL 5.6 server and reporting what breaks.',
    'A Node 12 and Next.js developer running every JavaScript and TypeScript example on the pinned versions.',
    'A security reviewer reading the authentication, session and audit code written for an unpatched runtime, and saying whether isolation is enough.',
    'A farm manager reading the operations and finance modules for the records a real farm actually keeps, as opposed to the records a developer imagines it keeps.',
    'Somebody attempting the capstone from the course alone and reporting where it runs out.'
  ];

  G.release = [
    ['Curriculum', 'complete', 'Nine courses, 79 lessons, thirty modules, 526 topic titles.'],
    ['Engineering builds', 'generated', 'Seven builds with their artefacts emitted and hashed; see the build record for what ran and what did not.'],
    ['Calculators', 'checked', 'Fifty livestock calculators with 72 reference cases, every case checked against the independent Python reference.'],
    ['References', 'verified', '29 sources, each confirmed against Crossref on 16 December 2026.'],
    ['Compatibility testing', 'not done', 'No Node 12, MySQL 5.6 or Python 3.7 on the build machine.'],
    ['Independent review', 'not done', 'Nobody but the author has read it.'],
    ['Release 1.0', 'not claimed', 'Phase 8 is incomplete, so the document’s own release gate has not been passed.']
  ];
  G.releaseNote = 'The document ends Phase 8 with "Deliverable: Livestock IIMS Academy Release 1.0." That deliverable is not claimed here, and the two reasons are named above rather than left for a reader to discover.';

  /* ---------------------------------------------------------------- references */
  G.refChecked = '2026-12-16';
  G.refNote = 'Every reference below was looked up by DOI against the Crossref API on 16 December 2026, and the authors, year, title, journal, volume and pages shown are the metadata Crossref returned, not a recollection. Two candidate references were dropped during that check: one DOI did not resolve, and one resolved to a different paper from the one it had been attributed to. Nothing on these pages cites a source that was not confirmed this way.';
  G.refs = {
    berckmans2017: { a: 'Berckmans D.', y: 2017, t: 'General introduction to precision livestock farming', j: 'Animal Frontiers', v: '7', p: '6-11', doi: '10.2527/af.2017.0102' },
    bewley2008: { a: 'Bewley J., Peacock A., Lewis O., Boyce R., Roberts D., Coffey M., et al.', y: 2008, t: 'Potential for Estimation of Body Condition Scores in Dairy Cattle from Digital Images', j: 'Journal of Dairy Science', v: '91', p: '3439-3453', doi: '10.3168/jds.2007-0836' },
    bohmanova2007: { a: 'Bohmanova J., Misztal I., Cole J.', y: 2007, t: 'Temperature-Humidity Indices as Indicators of Milk Production Losses due to Heat Stress', j: 'Journal of Dairy Science', v: '90', p: '1947-1956', doi: '10.3168/jds.2006-513' },
    borchers2015: { a: 'Borchers M., Bewley J.', y: 2015, t: 'An assessment of producer precision dairy farming technology use, prepurchase considerations, and usefulness', j: 'Journal of Dairy Science', v: '98', p: '4198-4205', doi: '10.3168/jds.2014-8963' },
    dolecheck2018: { a: 'Dolecheck K., Bewley J.', y: 2018, t: 'Animal board invited review: Dairy cow lameness expenditures, losses and total cost', j: 'Animal', v: '12', p: '1462-1474', doi: '10.1017/S1751731118000575' },
    edmonson1989: { a: 'Edmonson A., Lean I., Weaver L., Farver T., Webster G.', y: 1989, t: 'A Body Condition Scoring Chart for Holstein Dairy Cows', j: 'Journal of Dairy Science', v: '72', p: '68-78', doi: '10.3168/jds.S0022-0302(89)79081-0' },
    firk2002: { a: 'Firk R., Stamer E., Junge W., Krieter J.', y: 2002, t: 'Automation of oestrus detection in dairy cows: a review', j: 'Livestock Production Science', v: '75', p: '219-232', doi: '10.1016/S0301-6226(01)00323-2' },
    halachmi2019: { a: 'Halachmi I., Guarino M., Bewley J., Pastell M.', y: 2019, t: 'Smart Animal Agriculture: Application of Real-Time Sensors to Improve Animal Well-Being and Production', j: 'Annual Review of Animal Biosciences', v: '7', p: '403-425', doi: '10.1146/annurev-animal-020518-114851' },
    henderson1976: { a: 'Henderson C.R.', y: 1976, t: 'A Simple Method for Computing the Inverse of a Numerator Relationship Matrix Used in Prediction of Breeding Values', j: 'Biometrics', v: '32', p: '69', doi: '10.2307/2529339' },
    kamphuis2010: { a: 'Kamphuis C., Mollenhorst H., Heesterbeek J., Hogeveen H.', y: 2010, t: 'Detection of clinical mastitis with sensor data from automatic milking systems is improved by using decision-tree induction', j: 'Journal of Dairy Science', v: '93', p: '3616-3627', doi: '10.3168/jds.2010-3228' },
    kashiha2014: { a: 'Kashiha M., Bahr C., Ott S., Moons C.P., Niewold T.A., Ödberg F.O., et al.', y: 2014, t: 'Automatic weight estimation of individual pigs using image analysis', j: 'Computers and Electronics in Agriculture', v: '107', p: '38-44', doi: '10.1016/j.compag.2014.06.003' },
    meuwissen1992: { a: 'Meuwissen T., Luo Z.', y: 1992, t: 'Computing inbreeding coefficients in large populations', j: 'Genetics Selection Evolution', v: '24', p: '-', doi: '10.1186/1297-9686-24-4-305' },
    murphy1983: { a: 'Murphy M., Davis C., McCoy G.', y: 1983, t: 'Factors Affecting Water Consumption by Holstein Cows in Early Lactation', j: 'Journal of Dairy Science', v: '66', p: '35-38', doi: '10.3168/jds.S0022-0302(83)81750-0' },
    neethirajan2017: { a: 'Neethirajan S.', y: 2017, t: 'Recent advances in wearable sensors for animal health management', j: 'Sensing and Bio-Sensing Research', v: '12', p: '15-29', doi: '10.1016/j.sbsr.2016.11.004' },
    nrcBeef: { a: '', y: 2015, t: 'Nutrient Requirements of Beef Cattle, 8th Revised Edition', j: 'National Academies Press', v: '-', p: '-', doi: '10.17226/19014' },
    nrcDairy: { a: '', y: 2001, t: 'Nutrient Requirements of Dairy Cattle', j: 'National Academies Press', v: '-', p: '-', doi: '10.17226/9825' },
    nrcPoultry: { a: '', y: 1994, t: 'Nutrient Requirements of Poultry', j: 'National Academies Press', v: '-', p: '-', doi: '10.17226/2114' },
    nrcSheep: { a: '', y: 2007, t: 'Nutrient Requirements of Small Ruminants', j: 'National Academies Press', v: '-', p: '-', doi: '10.17226/11654' },
    nrcSwine: { a: '', y: 2012, t: 'Nutrient Requirements of Swine', j: 'National Academies Press', v: '-', p: '-', doi: '10.17226/13298' },
    ravagnolo2000: { a: 'Ravagnolo O., Misztal I., Hoogenboom G.', y: 2000, t: 'Genetic Component of Heat Stress in Dairy Cattle, Development of Heat Index Function', j: 'Journal of Dairy Science', v: '83', p: '2120-2125', doi: '10.3168/jds.S0022-0302(00)75094-6' },
    roelofs2010: { a: 'Roelofs J., López-Gatius F., Hunter R., van Eerdenburg F., Hanzen C.', y: 2010, t: 'When is a cow in estrus? Clinical and practical aspects', j: 'Theriogenology', v: '74', p: '327-344', doi: '10.1016/j.theriogenology.2010.02.016' },
    rutten2013: { a: 'Rutten C., Velthuis A., Steeneveld W., Hogeveen H.', y: 2013, t: 'Invited review: Sensors to support health management on dairy farms', j: 'Journal of Dairy Science', v: '96', p: '1928-1952', doi: '10.3168/jds.2012-6107' },
    stpierre2003: { a: 'St-Pierre N., Cobanov B., Schnitkey G.', y: 2003, t: 'Economic Losses from Heat Stress by US Livestock Industries', j: 'Journal of Dairy Science', v: '86', p: 'E52-E77', doi: '10.3168/jds.S0022-0302(03)74040-5' },
    tyrrell1965: { a: 'Tyrrell H., Reid J.', y: 1965, t: 'Prediction of the Energy Value of Cow\'s Milk', j: 'Journal of Dairy Science', v: '48', p: '1215-1223', doi: '10.3168/jds.S0022-0302(65)88430-2' },
    vanraden2008: { a: 'VanRaden P.', y: 2008, t: 'Efficient Methods to Compute Genomic Predictions', j: 'Journal of Dairy Science', v: '91', p: '4414-4423', doi: '10.3168/jds.2007-0980' },
    wathes2008: { a: 'Wathes C., Kristensen H., Aerts J., Berckmans D.', y: 2008, t: 'Is precision livestock farming an engineer\'s daydream or nightmare, an animal\'s friend or foe, and a farmer\'s panacea or pitfall?', j: 'Computers and Electronics in Agriculture', v: '64', p: '2-10', doi: '10.1016/j.compag.2008.05.005' },
    wood1967: { a: 'WOOD P.D.P.', y: 1967, t: 'Algebraic Model of the Lactation Curve in Cattle', j: 'Nature', v: '216', p: '164-165', doi: '10.1038/216164a0' },
    wright1922: { a: 'Wright S.', y: 1922, t: 'Coefficients of Inbreeding and Relationship', j: 'The American Naturalist', v: '56', p: '330-338', doi: '10.1086/279872' },
    wright1931: { a: 'Wright S.', y: 1931, t: 'EVOLUTION IN MENDELIAN POPULATIONS', j: 'Genetics', v: '16', p: '97-159', doi: '10.1093/genetics/16.2.97' }
  };

  G.ref = function (id) { return G.refs[id] || null; };
  G.refCount = function () { return Object.keys(G.refs).length; };
  G.refIds = function () { return Object.keys(G.refs).sort(); };

  G.moduleRows = function () {
    var rows = [];
    G.parts.forEach(function (p) {
      p.modules.forEach(function (m) { rows.push({ part: p.n, partTitle: p.title, no: m[0], title: m[1], topics: m[2], project: m[3] }); });
    });
    return rows;
  };
  G.topicTotal = function () {
    return G.moduleRows().reduce(function (a, m) { return a + m.topics; }, 0);
  };
  G.projectList = function () {
    return G.moduleRows().map(function (m) { return [m.no, m.project]; });
  };
  G.traceCount = function (status) {
    return G.trace.filter(function (r) { return r[2] === status; }).length;
  };
  G.acceptCount = function (status) {
    return G.acceptance.filter(function (r) { return r[1] === status; }).length;
  };
}());
