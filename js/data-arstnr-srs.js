/* AgroRobot Academy — ARSTNR: the specification layer.

   ARSTNR-SRS-001 v1.0, "Autonomous Robotics and Smart Technology Robotics Academy", asks for
   a local robotics education platform whose curriculum carries a student from no robotics
   experience to a working autonomous rice seedling transportation and transplanting robot.
   This file holds the specification itself: the sixteen levels and their 307 topic lines, the
   151 functional and 36 non-functional requirements, the 60 database tables, the local API,
   the 23-item lesson standard, the safety and testing clauses, and the 18 acceptance criteria
   together with an honest verdict on each one.

   The topic lines, requirement sentences, table names and API routes in this file were not
   retyped: they were generated straight from the specification text by two scripts, so a
   sentence here is the sentence the document contains. The chapter titles that group the
   topics are editorial and are marked as such, because clause 3 gives each level a flat
   numbered list and names no chapters.

   What this academy is, and what it is not. It is 307 written lessons, 70 practical
   exercises, a set of calculators whose reference cases the test suite checks, and a record
   of what the real toolchain on the build machine did with the generated firmware and
   software. It is not the robot. No ARSTNR machine has been built, driven, flooded or
   planted with here, so no page claims a measured field result, and every number that came
   from a calculation rather than from a machine says so. Clause 5.3 is the rule the whole
   academy is held to: unverified experimental results shall not be presented as established
   performance.

   Exposes AR.arstnrSrs. Throws on load if its own self-check fails. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var S = (AR.arstnrSrs = {});

  S.doc = {
    id: 'ARSTNR-SRS-001',
    version: '1.0',
    status: 'Engineering Baseline',
    title: 'ARSTNR Robotics Academy',
    full: 'Autonomous Robotics and Smart Technology Robotics Academy',
    abbr: 'ARSTNR',
    project: 'Autonomous Rice Seedling Transportation, Navigation and Transplanting Robot',
    type: 'Practical Robotics Education Platform',
    platform: 'Web Application',
    deployment: 'Fully Local / Offline',
    model: 'Beginner to Advanced'
  };

  /* Clause 1.3, the hardware the engineering project is specified around. These are the
     parts the curriculum teaches; not one of them has been wired up for this site. */
  S.hardware = [
    'Raspberry Pi 5',
    'Arduino Mega 2560',
    'Four-wheel-drive chassis',
    'Camera-based image recognition',
    'Infrared sensing',
    'Ultrasonic sensing',
    'GNSS',
    'IMU',
    'Wheel encoders',
    'Offline navigation pattern learning',
    'Automatic seedling transportation',
    'Automatic seedling feeding',
    'Automatic seedling picking',
    'Automatic transplanting'
  ];

  /* Clause 1.2, the thirteen disciplines the academy is required to combine. */
  S.disciplines = [
    'Mechanical engineering', 'Electrical engineering', 'Electronics', 'Embedded systems',
    'Programming', 'Computer vision', 'Artificial intelligence', 'Machine learning',
    'Autonomous navigation', 'Robotics control', 'Agricultural engineering',
    'Hardware integration', 'Testing and commissioning'
  ];

  /* Clause 1.4, the services the system shall not require. This site requires none of them:
     it is static files read from disk, and it makes no network request of any kind. */
  S.noCloud = [
    'Cloud hosting', 'Cloud databases', 'Online AI APIs', 'Online code execution services',
    'External authentication services', 'Internet-dependent educational resources'
  ];

  /* Clause 1.5, the twelve kinds of reader the document is written for. */
  S.audience = [
    'Complete beginners', 'Secondary and university students', 'Engineering students',
    'Robotics enthusiasts', 'Agricultural engineers', 'Mechanical engineers',
    'Electrical engineers', 'Embedded programmers', 'AI developers', 'Robotics researchers',
    'Teachers and instructors', 'Academy administrators'
  ];

  /* Clause 12.7, the two operating environments the course must treat separately. The
     distinction runs through the whole curriculum: a machine that works on a dry bund can
     sink, slip, short or lose its heading in a puddled field. */
  S.environments = [
    ['A', 'Dry agricultural roads',
      'Firm ground, predictable traction, a clean GNSS sky view and no water near the '
      + 'electronics. This is where every first test belongs.'],
    ['B', 'Flooded rice fields',
      'Puddled soil with standing water, low bearing capacity, high rolling resistance, '
      + 'wheel slip, a tilting chassis and water at the height of every connector. Clause 12.7 '
      + 'names traction, flotation, ground pressure, sealing, braking, stability and '
      + 'localization as the things that may need a different configuration here.']
  ];

  /* Clause 2.2, the twenty core system modules, as the specification tables them. */
  S.modules = [
    ['MOD-001', 'Learning Management', 'Courses, chapters and lessons'],
    ['MOD-002', 'Tutorial Engine', 'W3Schools-style lesson display'],
    ['MOD-003', 'Code Playground', 'Interactive programming'],
    ['MOD-004', 'Electronics Laboratory', 'Circuit learning and exercises'],
    ['MOD-005', 'Mechanical Laboratory', 'CAD and mechanical learning'],
    ['MOD-006', 'Robotics Simulator', 'Virtual robotics exercises'],
    ['MOD-007', 'AI Laboratory', 'Image recognition and model training'],
    ['MOD-008', 'Navigation Laboratory', 'Robot navigation and path learning'],
    ['MOD-009', 'Practical Projects', 'Hardware construction projects'],
    ['MOD-010', 'Assessment Engine', 'Quizzes and examinations'],
    ['MOD-011', 'Progress Management', 'Student learning progress'],
    ['MOD-012', 'Resource Library', 'Documents, drawings and datasets'],
    ['MOD-013', 'Student Management', 'Accounts and profiles'],
    ['MOD-014', 'Instructor Management', 'Course creation and evaluation'],
    ['MOD-015', 'Administration', 'System configuration'],
    ['MOD-016', 'Certification', 'Course completion certificates'],
    ['MOD-017', 'Offline Package Manager', 'Local course packages'],
    ['MOD-018', 'Documentation Center', 'Engineering documentation'],
    ['MOD-019', 'Search Engine', 'Local course and resource search'],
    ['MOD-020', 'Analytics', 'Learning performance analytics']
  ];

  /* Clause 4, all 151 functional requirements in the fifteen groups the specification
     puts them in, each sentence as written. What this offline site does and does not do
     about each group is recorded in S.frVerdicts below, not here. */
  S.frGroups = [
    { clause: '4.1', title: 'User Management', items: [
      ['FR-001', 'The system shall support student accounts'],
      ['FR-002', 'The system shall support administrator accounts'],
      ['FR-003', 'The system shall support instructor accounts'],
      ['FR-004', 'The system shall support user authentication'],
      ['FR-005', 'The system shall support password changes'],
      ['FR-006', 'The system shall support role-based permissions'],
      ['FR-007', 'The system shall store student learning profiles locally'],
      ['FR-008', 'The system shall support multiple students'],
      ['FR-009', 'The system shall support account activation and deactivation']
    ] },
    { clause: '4.2', title: 'Course Management', items: [
      ['FR-010', 'Administrators shall create courses'],
      ['FR-011', 'Instructors shall create chapters'],
      ['FR-012', 'Instructors shall create lessons'],
      ['FR-013', 'Lessons shall support structured content'],
      ['FR-014', 'Lessons shall support images'],
      ['FR-015', 'Lessons shall support diagrams'],
      ['FR-016', 'Lessons shall support mathematical formulas'],
      ['FR-017', 'Lessons shall support source code'],
      ['FR-018', 'Lessons shall support local videos'],
      ['FR-019', 'Lessons shall support downloadable resources'],
      ['FR-020', 'Courses shall support prerequisites'],
      ['FR-021', 'Courses shall support learning objectives'],
      ['FR-022', 'Courses shall support estimated completion times'],
      ['FR-023', 'Courses shall support lesson ordering'],
      ['FR-024', 'Courses shall support version control']
    ] },
    { clause: '4.3', title: 'Tutorial Engine', items: [
      ['FR-025', 'The platform shall provide a W3Schools-style three-column interface'],
      ['FR-026', 'The left navigation shall display course chapters and lessons'],
      ['FR-027', 'The main panel shall display lesson content'],
      ['FR-028', 'The right navigation shall display lesson sections'],
      ['FR-029', 'Students shall navigate between previous and next lessons'],
      ['FR-030', 'Students shall mark lessons as completed'],
      ['FR-031', 'Students shall save personal notes'],
      ['FR-032', 'Students shall bookmark lessons'],
      ['FR-033', 'Students shall search lessons'],
      ['FR-034', 'The interface shall support responsive screen sizes'],
      ['FR-035', 'The platform shall remember the last learning position']
    ] },
    { clause: '4.4', title: 'Code Playground', items: [
      ['FR-036', 'The platform shall provide an interactive code editor'],
      ['FR-037', 'The platform shall support Arduino C/C++ examples'],
      ['FR-038', 'The platform shall support Python examples'],
      ['FR-039', 'The platform shall provide syntax highlighting'],
      ['FR-040', 'The platform shall provide code examples'],
      ['FR-041', 'Students shall be able to edit example code'],
      ['FR-042', 'The platform shall provide code explanations'],
      ['FR-043', 'The platform shall display execution output where supported'],
      ['FR-044', 'The platform shall provide error messages'],
      ['FR-045', 'The platform shall support downloadable source code'],
      ['FR-046', 'Hardware-dependent code shall be clearly distinguished from safely executable software-only examples'],
      ['FR-047', 'The system shall support locally installed compilers and execution tools'],
      ['FR-048', 'Untrusted student code shall execute in a restricted local environment']
    ] },
    { clause: '4.5', title: 'Electronics Laboratory', items: [
      ['FR-049', 'The system shall provide electronic component explanations'],
      ['FR-050', 'The system shall display circuit diagrams'],
      ['FR-051', 'The system shall provide circuit exercises'],
      ['FR-052', 'The system shall provide wiring instructions'],
      ['FR-053', 'The system shall provide voltage and current calculations'],
      ['FR-054', 'The system shall support interactive circuit learning where a suitable simulator is installed'],
      ['FR-055', 'The system shall provide troubleshooting exercises'],
      ['FR-056', 'The system shall provide hardware safety warnings']
    ] },
    { clause: '4.6', title: 'Mechanical Laboratory', items: [
      ['FR-057', 'The platform shall display mechanical drawings'],
      ['FR-058', 'The platform shall provide 3D model viewing'],
      ['FR-059', 'Students shall inspect robot components'],
      ['FR-060', 'Students shall explore mechanical assemblies'],
      ['FR-061', 'The system shall provide engineering dimension exercises'],
      ['FR-062', 'The system shall provide mechanical calculation exercises'],
      ['FR-063', 'The system shall provide CAD resource downloads'],
      ['FR-064', 'The system shall support versioned mechanical project resources']
    ] },
    { clause: '4.7', title: 'AI Laboratory', items: [
      ['FR-065', 'The platform shall teach image processing'],
      ['FR-066', 'The platform shall support local image datasets'],
      ['FR-067', 'The platform shall teach image annotation'],
      ['FR-068', 'The platform shall teach AI model training'],
      ['FR-069', 'The platform shall support locally available AI training tools'],
      ['FR-070', 'The platform shall support YOLO model examples'],
      ['FR-071', 'The platform shall demonstrate offline inference'],
      ['FR-072', 'The platform shall evaluate model accuracy'],
      ['FR-073', 'The platform shall provide dataset documentation'],
      ['FR-074', 'The platform shall provide model version management'],
      ['FR-075', 'The platform shall support rice seedling image recognition exercises']
    ] },
    { clause: '4.8', title: 'Robotics Simulation', items: [
      ['FR-076', 'The platform shall provide robotics simulation lessons'],
      ['FR-077', 'The platform shall display robot 3D models'],
      ['FR-078', 'The platform shall provide virtual sensor demonstrations'],
      ['FR-079', 'The platform shall support virtual motor experiments'],
      ['FR-080', 'The platform shall provide virtual navigation exercises'],
      ['FR-081', 'The platform shall provide obstacle avoidance demonstrations'],
      ['FR-082', 'The platform shall support local simulation tools'],
      ['FR-083', 'The platform shall distinguish simulation results from physical test results']
    ] },
    { clause: '4.9', title: 'Practical Project Management', items: [
      ['FR-084', 'Students shall create practical projects'],
      ['FR-085', 'Each project shall contain objectives'],
      ['FR-086', 'Each project shall contain required materials'],
      ['FR-087', 'Each project shall contain procedures'],
      ['FR-088', 'Each project shall contain safety instructions'],
      ['FR-089', 'Each project shall contain expected results'],
      ['FR-090', 'Students shall upload or register practical results locally'],
      ['FR-091', 'Instructors shall review project submissions'],
      ['FR-092', 'The system shall record project completion'],
      ['FR-093', 'Projects shall have acceptance criteria']
    ] },
    { clause: '4.10', title: 'Assessment System', items: [
      ['FR-094', 'The system shall provide multiple-choice questions'],
      ['FR-095', 'The system shall provide true/false questions'],
      ['FR-096', 'The system shall provide short-answer questions'],
      ['FR-097', 'The system shall provide programming exercises'],
      ['FR-098', 'The system shall provide calculation exercises'],
      ['FR-099', 'The system shall provide practical assessments'],
      ['FR-100', 'The system shall calculate examination scores'],
      ['FR-101', 'The system shall maintain examination history'],
      ['FR-102', 'The system shall provide explanations for answers'],
      ['FR-103', 'Instructors shall create examinations'],
      ['FR-104', 'Administrators shall configure passing scores'],
      ['FR-105', 'The system shall support final project evaluations']
    ] },
    { clause: '4.11', title: 'Student Progress', items: [
      ['FR-106', 'The system shall track completed lessons'],
      ['FR-107', 'The system shall track course progress'],
      ['FR-108', 'The system shall track examination results'],
      ['FR-109', 'The system shall track practical project results'],
      ['FR-110', 'Students shall view their progress dashboard'],
      ['FR-111', 'Instructors shall view student progress'],
      ['FR-112', 'The system shall calculate course completion percentages'],
      ['FR-113', 'The system shall support learning achievements']
    ] },
    { clause: '4.12', title: 'Resource Library', items: [
      ['FR-114', 'The system shall maintain a local engineering resource library'],
      ['FR-115', 'Resources shall include PDF documents'],
      ['FR-116', 'Resources shall include Markdown documents'],
      ['FR-117', 'Resources shall include images'],
      ['FR-118', 'Resources shall include source code'],
      ['FR-119', 'Resources shall include CAD files'],
      ['FR-120', 'Resources shall include circuit diagrams'],
      ['FR-121', 'Resources shall include datasets'],
      ['FR-122', 'Resources shall include 3D models'],
      ['FR-123', 'Resources shall support categories and tags'],
      ['FR-124', 'Resources shall support local search'],
      ['FR-125', 'Resources shall support version information']
    ] },
    { clause: '4.13', title: 'Offline Learning', items: [
      ['FR-126', 'The platform shall operate without internet access'],
      ['FR-127', 'Course content shall be stored locally'],
      ['FR-128', 'Course images shall be stored locally'],
      ['FR-129', 'Code examples shall be available locally'],
      ['FR-130', 'AI models shall be stored locally'],
      ['FR-131', 'Student progress shall be stored locally'],
      ['FR-132', 'Assessments shall operate locally'],
      ['FR-133', 'The platform shall provide local backups'],
      ['FR-134', 'The platform shall support importing course packages'],
      ['FR-135', 'The platform shall support exporting course packages']
    ] },
    { clause: '4.14', title: 'Administration', items: [
      ['FR-136', 'Administrators shall manage users'],
      ['FR-137', 'Administrators shall manage courses'],
      ['FR-138', 'Administrators shall manage learning resources'],
      ['FR-139', 'Administrators shall manage permissions'],
      ['FR-140', 'Administrators shall manage local storage'],
      ['FR-141', 'Administrators shall monitor system health'],
      ['FR-142', 'Administrators shall configure backups'],
      ['FR-143', 'Administrators shall view system logs'],
      ['FR-144', 'Administrators shall manage software versions'],
      ['FR-145', 'Administrators shall manage course packages']
    ] },
    { clause: '4.15', title: 'Certification', items: [
      ['FR-146', 'The system shall support course completion certificates'],
      ['FR-147', 'Certificates shall contain student information'],
      ['FR-148', 'Certificates shall contain course information'],
      ['FR-149', 'Certificates shall contain completion dates'],
      ['FR-150', 'Certificates shall have unique local verification identifiers'],
      ['FR-151', 'Certificates shall only be issued when defined completion requirements are satisfied']
    ] }
  ];

  /* Clause 13, the 36 non-functional requirements in their seven groups. */
  S.nfrGroups = [
    { clause: '13.1', title: 'Performance', items: [
      ['NFR-001', 'Normal lesson pages should load within 2 seconds on the target local hardware under ordinary operating conditions'],
      ['NFR-002', 'Local course search should respond within 2 seconds for the defined initial course library'],
      ['NFR-003', 'The interface shall remain responsive during normal learning activities'],
      ['NFR-004', 'The system shall support multiple concurrent students according to the configured hardware capacity'],
      ['NFR-005', 'Large resources shall use controlled loading and download operations']
    ] },
    { clause: '13.2', title: 'Reliability', items: [
      ['NFR-006', 'The system shall preserve completed student progress'],
      ['NFR-007', 'Database transactions shall protect data integrity'],
      ['NFR-008', 'The system shall recover gracefully after unexpected shutdowns'],
      ['NFR-009', 'Backup and restoration shall be supported']
    ] },
    { clause: '13.3', title: 'Security', items: [
      ['NFR-010', 'Passwords shall be securely hashed'],
      ['NFR-011', 'Role-based access control shall be implemented'],
      ['NFR-012', 'Administrative functions shall require authorization'],
      ['NFR-013', 'Uploaded resources shall be validated'],
      ['NFR-014', 'Student code shall execute in a restricted environment'],
      ['NFR-015', 'File access shall be controlled'],
      ['NFR-016', 'Security events shall be logged'],
      ['NFR-017', 'The application shall not expose unrestricted operating-system access']
    ] },
    { clause: '13.4', title: 'Usability', items: [
      ['NFR-018', 'The interface shall be easy for beginners'],
      ['NFR-019', 'Lessons shall use consistent formatting'],
      ['NFR-020', 'Technical terminology shall be explained'],
      ['NFR-021', 'Practical procedures shall use numbered steps'],
      ['NFR-022', 'Diagrams shall be readable'],
      ['NFR-023', 'Navigation shall be consistent']
    ] },
    { clause: '13.5', title: 'Maintainability', items: [
      ['NFR-024', 'The application shall use modular architecture'],
      ['NFR-025', 'Course content shall be maintainable independently of application code'],
      ['NFR-026', 'Database migrations shall be version-controlled'],
      ['NFR-027', 'APIs shall be documented'],
      ['NFR-028', 'System logs shall support troubleshooting']
    ] },
    { clause: '13.6', title: 'Offline Compatibility', items: [
      ['NFR-029', 'All core learning functions shall work offline'],
      ['NFR-030', 'No mandatory external API shall exist'],
      ['NFR-031', 'AI inference shall use local models'],
      ['NFR-032', 'Course media shall be locally stored'],
      ['NFR-033', 'The application shall not require external authentication']
    ] },
    { clause: '13.7', title: 'Portability', items: [
      ['NFR-034', 'The platform shall support a suitable local Windows or Linux host'],
      ['NFR-035', 'The learning interface shall operate in a supported modern local browser'],
      ['NFR-036', 'Course packages shall be portable between compatible installations']
    ] }
  ];

  /* Clause 8.2, the sixty tables of the SQLite schema the specification asks for, in the
     eleven groups it lists them under. This site stores nothing and has no database; the
     list is published so a reader can see what a full implementation would have to keep. */
  S.tableGroups = [
    ['User Management', ['users', 'roles', 'permissions', 'user_roles', 'user_sessions', 'user_profiles']],
    ['Course Management', ['courses', 'course_categories', 'course_levels', 'course_modules', 'course_enrollments', 'course_prerequisites']],
    ['Lesson Management', ['chapters', 'lessons', 'lesson_sections', 'lesson_resources', 'lesson_prerequisites', 'lesson_versions']],
    ['Learning Progress', ['student_progress', 'lesson_completions', 'bookmarks', 'learning_notes', 'learning_history']],
    ['Assessment', ['quizzes', 'questions', 'question_options', 'examinations', 'examination_attempts', 'examination_answers', 'assessment_results']],
    ['Practical Projects', ['projects', 'project_stages', 'project_requirements', 'project_submissions', 'project_evaluations', 'project_attachments']],
    ['Code Playground', ['code_examples', 'code_submissions', 'code_execution_logs', 'programming_exercises']],
    ['Engineering Resources', ['resources', 'resource_categories', 'resource_versions', 'datasets', 'AI_models', 'CAD_models', 'circuit_diagrams']],
    ['Robotics Laboratory', ['laboratory_experiments', 'laboratory_results', 'simulation_scenarios', 'simulation_results', 'hardware_configurations']],
    ['Certification', ['certificates', 'certificate_requirements', 'certificate_verifications']],
    ['Administration', ['system_settings', 'system_logs', 'backup_records', 'package_imports', 'package_exports']]
  ];

  /* Clause 9, the local REST surface. No part of it exists here: this academy is static
     files opened from disk, with no server of any kind, so every row is a requirement a
     full implementation would have to meet and none is a route you can call. */
  S.apiGroups = [
    { clause: '9.1', title: 'Authentication', routes: [['POST', '/api/v1/auth/login'], ['POST', '/api/v1/auth/logout'], ['POST', '/api/v1/auth/change-password'], ['GET', '/api/v1/auth/me']] },
    { clause: '9.2', title: 'Courses', routes: [['GET', '/api/v1/courses'], ['GET', '/api/v1/courses/{id}'], ['POST', '/api/v1/courses'], ['PUT', '/api/v1/courses/{id}'], ['DELETE', '/api/v1/courses/{id}']] },
    { clause: '9.3', title: 'Chapters and Lessons', routes: [['GET', '/api/v1/courses/{id}/chapters'], ['GET', '/api/v1/chapters/{id}/lessons'], ['GET', '/api/v1/lessons/{id}'], ['POST', '/api/v1/lessons'], ['PUT', '/api/v1/lessons/{id}']] },
    { clause: '9.4', title: 'Learning Progress', routes: [['GET', '/api/v1/progress'], ['POST', '/api/v1/progress/lessons/{id}/complete'], ['GET', '/api/v1/progress/courses/{id}'], ['POST', '/api/v1/notes'], ['GET', '/api/v1/bookmarks']] },
    { clause: '9.5', title: 'Assessments', routes: [['GET', '/api/v1/quizzes/{id}'], ['POST', '/api/v1/quizzes/{id}/submit'], ['GET', '/api/v1/examinations/{id}'], ['POST', '/api/v1/examinations/{id}/submit'], ['GET', '/api/v1/results']] },
    { clause: '9.6', title: 'Practical Projects', routes: [['GET', '/api/v1/projects'], ['GET', '/api/v1/projects/{id}'], ['POST', '/api/v1/projects/{id}/submissions'], ['GET', '/api/v1/projects/{id}/evaluation']] },
    { clause: '9.7', title: 'Resources', routes: [['GET', '/api/v1/resources'], ['GET', '/api/v1/resources/{id}'], ['GET', '/api/v1/resources/search'], ['GET', '/api/v1/datasets'], ['GET', '/api/v1/ai-models']] },
    { clause: '9.8', title: 'Code Playground', routes: [['POST', '/api/v1/playground/execute'], ['GET', '/api/v1/playground/examples'], ['POST', '/api/v1/playground/save'], ['GET', '/api/v1/playground/history']] },
    { clause: '9.9', title: 'Administration', routes: [['GET', '/api/v1/admin/system-status'], ['GET', '/api/v1/admin/users'], ['GET', '/api/v1/admin/logs'], ['POST', '/api/v1/admin/backup'], ['POST', '/api/v1/admin/restore']] }
  ];

  /* Clause 5.1, the 23 items every lesson shall contain. js/arstnr-lessons.js renders them in this order and every lesson in this academy carries all 23 or says why one is empty. */
  S.lessonStandard = [
    'Lesson title',
    'Lesson identification',
    'Introduction',
    'Learning objectives',
    'Prerequisites',
    'Estimated learning time',
    'Required tools',
    'Required components',
    'Theoretical explanation',
    'Engineering diagrams',
    'Mathematical formulas where applicable',
    'Step-by-step procedures',
    'Source code where applicable',
    'Code explanations',
    'Practical experiments',
    'Expected results',
    'Troubleshooting',
    'Safety instructions',
    'Exercises',
    'Knowledge check',
    'Lesson summary',
    'Further reading',
    'Completion criteria'
  ];

  /* Clause 5.2, what every practical lesson shall do. */
  S.lessonQuality = [
    'Explain why a component is needed',
    'Explain how it works',
    'Identify the exact required materials',
    'Provide technically consistent instructions',
    'Include relevant diagrams',
    'Explain expected measurements',
    'Identify common errors',
    'Explain how to verify success',
    'Explain its relationship to the final robot'
  ];

  /* Clause 5.3, what every engineering calculation shall include. The sentence that follows the list in the specification is the one this academy leans on hardest: unverified experimental results shall not be presented as established performance. */
  S.accuracy = [
    'Input parameters',
    'Units',
    'Formula',
    'Calculation steps',
    'Final result',
    'Assumptions',
    'Engineering limitations'
  ];

  /* Clause 6.2, the twenty pages the specification asks for. This academy publishes five; S.pageVerdicts says which of the twenty each one answers and which are not built. */
  S.specPages = [
    'Home',
    'Student dashboard',
    'Course catalog',
    'Course overview',
    'Lesson viewer',
    'Code playground',
    'Electronics laboratory',
    'Mechanical laboratory',
    'AI laboratory',
    'Robotics simulator',
    'Exercise center',
    'Examination center',
    'Project workspace',
    'Resource library',
    'Student profile',
    'Progress reports',
    'Instructor dashboard',
    'Administration dashboard',
    'System configuration',
    'Help center'
  ];

  /* Clause 6.3, the user-experience list. */
  S.ux = [
    'Clear typography',
    'Consistent navigation',
    'Responsive layout',
    'Search functionality',
    'Expandable sidebars',
    'Dark and light themes',
    'Lesson completion indicators',
    'Code copy functionality',
    'Readable engineering diagrams',
    'Accessible controls',
    'Keyboard navigation'
  ];

  /* Clause 7.1, the architecture principles. */
  S.principles = [
    'Local-first architecture',
    'Modular software',
    'Offline operation',
    'Separation of learning content and application logic',
    'Secure code execution',
    'Versioned course packages',
    'Local data ownership',
    'Maintainable software components'
  ];

  /* Clause 19, the fifteen courses the architecture is meant to allow later. Several of them already exist on this site as their own academies, which is noted on the overview. */
  S.future = [
    'Autonomous agricultural tractors',
    'Agricultural spraying robots',
    'Autonomous harvesting robots',
    'Autonomous weeding robots',
    'Agricultural drones',
    'Greenhouse automation',
    'Livestock monitoring robots',
    'Agricultural inspection robots',
    'Autonomous irrigation systems',
    'Industrial robotics',
    'Autonomous warehouse vehicles',
    'Computer vision applications',
    'Industrial IoT',
    'Autonomous navigation',
    'Multi-robot systems'
  ];

  /* Clause 20, the 27 deliverables of a completed ARSTNR Robotics Academy. */
  S.deliverables = [
    'Fully functional local educational website',
    'Student management system',
    'Instructor management system',
    'Course management system',
    'W3Schools-style tutorial engine',
    'Interactive programming editor',
    'Electronics learning laboratory',
    'Mechanical engineering laboratory',
    'AI laboratory',
    'Robotics simulation environment',
    'Assessment and examination system',
    'Student progress tracking',
    'Practical project management',
    'Local resource library',
    'Offline course package management',
    'Complete 16-level robotics curriculum',
    'Detailed ARSTNR engineering tutorials',
    'Programming examples',
    'Engineering calculations',
    'Mechanical CAD resources',
    'Electrical circuit resources',
    'AI datasets and model examples',
    'Hardware assembly instructions',
    'Robot testing procedures',
    'Final engineering examination',
    'Deployment documentation',
    'Maintenance documentation'
  ];
  /* The sixteen levels of clause 3, with the topic lines exactly as the
     specification numbers them. The chapter titles are this academy&rsquo;s: clause 3
     gives each level a flat numbered list and names no chapters, so the grouping is
     editorial and the counts are checked against the level&rsquo;s topic count on load. */
  S.levels = [
    { no: 1, code: 'L01', key: 'intro', name: 'Introduction to Robotics',
      clause: '3.1', icon: 'bi-robot',
      note: 'Clause 3.1 sets the completion requirement: the student shall understand the basic structure and purpose of autonomous agricultural robots.',
      chapters: [
        { no: 1, title: 'What a robot is', topics: 3 },
        { no: 2, title: 'Robots that move, and robots that farm', topics: 3 },
        { no: 3, title: 'Parts, uses, and the machine this academy builds', topics: 4 }
      ],
      topics: [
        ['Introduction to robotics', 'introduction-to-robotics'],
        ['History of robotics', 'history-of-robotics'],
        ['Robot classifications', 'robot-classifications'],
        ['Autonomous robots', 'autonomous-robots'],
        ['Mobile robots', 'mobile-robots'],
        ['Agricultural robots', 'agricultural-robots'],
        ['Robot components', 'robot-components'],
        ['Robotics applications', 'robotics-applications'],
        ['Introduction to ARSTNR', 'introduction-to-arstnr'],
        ['Robot engineering lifecycle', 'robot-engineering-lifecycle']
      ],
      practicals: [
        'Identify robot components',
        'Identify agricultural robot applications',
        'Analyze the ARSTNR system architecture'
      ]
    },
    { no: 2, code: 'L02', key: 'maths', name: 'Mathematics and Physics for Robotics',
      clause: '3.2', icon: 'bi-calculator',
      chapters: [
        { no: 1, title: 'The mathematics a robot needs', topics: 4 },
        { no: 2, title: 'Describing position and direction', topics: 2 },
        { no: 3, title: 'Motion', topics: 2 },
        { no: 4, title: 'Force, torque, power and energy', topics: 4 },
        { no: 5, title: 'What the ground and the machine take back', topics: 4 }
      ],
      topics: [
        ['Engineering mathematics', 'engineering-mathematics'],
        ['Algebra', 'algebra'],
        ['Geometry', 'geometry'],
        ['Trigonometry', 'trigonometry'],
        ['Coordinate systems', 'coordinate-systems'],
        ['Vectors', 'vectors'],
        ['Linear motion', 'linear-motion'],
        ['Angular motion', 'angular-motion'],
        ['Force', 'force'],
        ['Torque', 'torque'],
        ['Power', 'power'],
        ['Energy', 'energy'],
        ['Friction', 'friction'],
        ['Center of gravity', 'center-of-gravity'],
        ['Mechanical efficiency', 'mechanical-efficiency'],
        ['Measurement and units', 'measurement-and-units']
      ],
      practicals: [
        'Calculate motor torque',
        'Calculate wheel speed',
        'Calculate robot acceleration',
        'Calculate battery energy requirements',
        'Calculate traction force'
      ]
    },
    { no: 3, code: 'L03', key: 'mechanical', name: 'Mechanical Engineering and CAD',
      clause: '3.3', icon: 'bi-gear-wide-connected',
      chapters: [
        { no: 1, title: 'Drawing before cutting', topics: 5 },
        { no: 2, title: 'Materials', topics: 2 },
        { no: 3, title: 'Transmitting motion', topics: 4 },
        { no: 4, title: 'Joining and making', topics: 3 },
        { no: 5, title: 'The vehicle', topics: 3 },
        { no: 6, title: 'Fit, strength and keeping it running', topics: 3 }
      ],
      topics: [
        ['Engineering drawing', 'engineering-drawing'],
        ['Technical drawing standards', 'technical-drawing-standards'],
        ['2D CAD', '2d-cad'],
        ['3D CAD', '3d-cad'],
        ['Mechanical assemblies', 'mechanical-assemblies'],
        ['Structural materials', 'structural-materials'],
        ['Steel and aluminum', 'steel-and-aluminum'],
        ['Shafts', 'shafts'],
        ['Bearings', 'bearings'],
        ['Gears', 'gears'],
        ['Couplings', 'couplings'],
        ['Fasteners', 'fasteners'],
        ['Welding', 'welding'],
        ['Cutting and fabrication', 'cutting-and-fabrication'],
        ['Chassis construction', 'chassis-construction'],
        ['Suspension', 'suspension'],
        ['Steering', 'steering'],
        ['Mechanical tolerances', 'mechanical-tolerances'],
        ['Mechanical stress', 'mechanical-stress'],
        ['Mechanical maintenance', 'mechanical-maintenance']
      ],
      practicals: [
        'Design a four-wheel chassis',
        'Design a motor mounting bracket',
        'Design a steering mechanism',
        'Design a seedling tray rack',
        'Design a planting mechanism'
      ]
    },
    { no: 4, code: 'L04', key: 'electrical', name: 'Electrical and Electronics Engineering',
      clause: '3.4', icon: 'bi-lightning-charge',
      chapters: [
        { no: 1, title: 'The four quantities', topics: 5 },
        { no: 2, title: 'Circuits and power', topics: 3 },
        { no: 3, title: 'Components', topics: 7 },
        { no: 4, title: 'Power on a vehicle', topics: 3 },
        { no: 5, title: 'Protection and fault finding', topics: 5 }
      ],
      topics: [
        ['Electricity fundamentals', 'electricity-fundamentals'],
        ['Voltage', 'voltage'],
        ['Current', 'current'],
        ['Resistance', 'resistance'],
        ['Ohm\'s law', 'ohms-law'],
        ['DC circuits', 'dc-circuits'],
        ['AC fundamentals', 'ac-fundamentals'],
        ['Electrical power', 'electrical-power'],
        ['Capacitors', 'capacitors'],
        ['Resistors', 'resistors'],
        ['Diodes', 'diodes'],
        ['Transistors', 'transistors'],
        ['MOSFETs', 'mosfets'],
        ['Relays', 'relays'],
        ['Motor drivers', 'motor-drivers'],
        ['Batteries', 'batteries'],
        ['Battery management systems', 'battery-management-systems'],
        ['DC-DC converters', 'dc-dc-converters'],
        ['Fuses', 'fuses'],
        ['Electrical protection', 'electrical-protection'],
        ['Grounding', 'grounding'],
        ['Wiring diagrams', 'wiring-diagrams'],
        ['Circuit troubleshooting', 'circuit-troubleshooting']
      ],
      practicals: [
        'Construct basic electronic circuits',
        'Build a motor driver interface',
        'Design a battery distribution circuit',
        'Design a protected sensor interface'
      ]
    },
    { no: 5, code: 'L05', key: 'arduino', name: 'Arduino and Embedded Programming',
      clause: '3.5', icon: 'bi-cpu',
      note: 'Clause 3.5 names the primary controller: Arduino Mega 2560.',
      chapters: [
        { no: 1, title: 'The microcontroller and its tools', topics: 3 },
        { no: 2, title: 'The language', topics: 7 },
        { no: 3, title: 'Pins', topics: 4 },
        { no: 4, title: 'Time and interruption', topics: 2 },
        { no: 5, title: 'Talking to other devices', topics: 4 },
        { no: 6, title: 'Moving the machine', topics: 4 },
        { no: 7, title: 'Firmware that survives the field', topics: 3 }
      ],
      topics: [
        ['Microcontroller fundamentals', 'microcontroller-fundamentals'],
        ['Arduino hardware', 'arduino-hardware'],
        ['Arduino IDE', 'arduino-ide'],
        ['C/C++ fundamentals', 'c-c-fundamentals'],
        ['Variables and data types', 'variables-and-data-types'],
        ['Conditions', 'conditions'],
        ['Loops', 'loops'],
        ['Functions', 'functions'],
        ['Arrays', 'arrays'],
        ['Structures', 'structures'],
        ['Digital inputs', 'digital-inputs'],
        ['Digital outputs', 'digital-outputs'],
        ['Analog inputs', 'analog-inputs'],
        ['PWM', 'pwm'],
        ['Interrupts', 'interrupts'],
        ['Timers', 'timers'],
        ['Serial communication', 'serial-communication'],
        ['UART', 'uart'],
        ['I2C', 'i2c'],
        ['SPI', 'spi'],
        ['Encoder reading', 'encoder-reading'],
        ['Motor control', 'motor-control'],
        ['PID control', 'pid-control'],
        ['Sensor integration', 'sensor-integration'],
        ['Embedded debugging', 'embedded-debugging'],
        ['Watchdog timers', 'watchdog-timers'],
        ['Firmware development', 'firmware-development']
      ],
      practicals: [
        'LED controller',
        'IR obstacle detector',
        'Ultrasonic distance detector',
        'DC motor controller',
        'Encoder-based wheel speed measurement',
        'Four-wheel motor control',
        'Automatic feeder controller',
        'Planting actuator controller'
      ]
    },
    { no: 6, code: 'L06', key: 'rpi', name: 'Raspberry Pi and Python Programming',
      clause: '3.6', icon: 'bi-pc-display',
      note: 'Clause 3.6 names the primary computer: Raspberry Pi 5.',
      chapters: [
        { no: 1, title: 'The computer', topics: 3 },
        { no: 2, title: 'Linux', topics: 2 },
        { no: 3, title: 'Python', topics: 6 },
        { no: 4, title: 'Files, failures and libraries', topics: 3 },
        { no: 5, title: 'Hardware from Python', topics: 4 },
        { no: 6, title: 'Doing several things at once', topics: 3 },
        { no: 7, title: 'Keeping and showing data', topics: 4 }
      ],
      topics: [
        ['Raspberry Pi architecture', 'raspberry-pi-architecture'],
        ['Hardware installation', 'hardware-installation'],
        ['Operating system installation', 'operating-system-installation'],
        ['Linux fundamentals', 'linux-fundamentals'],
        ['Command-line operation', 'command-line-operation'],
        ['Python fundamentals', 'python-fundamentals'],
        ['Variables', 'variables'],
        ['Conditions', 'conditions'],
        ['Loops', 'loops'],
        ['Functions', 'functions'],
        ['Classes and objects', 'classes-and-objects'],
        ['File handling', 'file-handling'],
        ['Exception handling', 'exception-handling'],
        ['Libraries and packages', 'libraries-and-packages'],
        ['GPIO', 'gpio'],
        ['UART communication', 'uart-communication'],
        ['USB devices', 'usb-devices'],
        ['Camera interfaces', 'camera-interfaces'],
        ['Process management', 'process-management'],
        ['Multithreading', 'multithreading'],
        ['Multiprocessing', 'multiprocessing'],
        ['SQLite', 'sqlite'],
        ['Local web services', 'local-web-services'],
        ['Application logging', 'application-logging'],
        ['System monitoring', 'system-monitoring']
      ],
      practicals: [
        'Raspberry Pi setup',
        'Camera image acquisition',
        'Sensor data collection',
        'Arduino communication',
        'Local robot dashboard',
        'Offline data logging'
      ]
    },
    { no: 7, code: 'L07', key: 'sensors', name: 'Sensors and Instrumentation',
      clause: '3.7', icon: 'bi-broadcast-pin',
      chapters: [
        { no: 1, title: 'What a sensor is', topics: 3 },
        { no: 2, title: 'Seeing an obstacle', topics: 4 },
        { no: 3, title: 'Measuring the machine&rsquo;s own motion', topics: 5 },
        { no: 4, title: 'Knowing where the machine is', topics: 3 },
        { no: 5, title: 'Trusting a reading', topics: 5 }
      ],
      topics: [
        ['Sensor fundamentals', 'sensor-fundamentals'],
        ['Digital sensors', 'digital-sensors'],
        ['Analog sensors', 'analog-sensors'],
        ['Infrared sensors', 'infrared-sensors'],
        ['Ultrasonic sensors', 'ultrasonic-sensors'],
        ['Proximity sensors', 'proximity-sensors'],
        ['Limit switches', 'limit-switches'],
        ['Rotary encoders', 'rotary-encoders'],
        ['Magnetic sensors', 'magnetic-sensors'],
        ['IMU', 'imu'],
        ['Accelerometers', 'accelerometers'],
        ['Gyroscopes', 'gyroscopes'],
        ['GNSS', 'gnss'],
        ['RTK GNSS', 'rtk-gnss'],
        ['Camera sensors', 'camera-sensors'],
        ['Sensor calibration', 'sensor-calibration'],
        ['Sensor accuracy', 'sensor-accuracy'],
        ['Sensor noise', 'sensor-noise'],
        ['Sensor fusion', 'sensor-fusion'],
        ['Sensor failure detection', 'sensor-failure-detection']
      ],
      practicals: [
        'Build a multi-sensor obstacle detector',
        'Calibrate wheel encoders',
        'Measure vehicle orientation',
        'Integrate GNSS and IMU',
        'Create a sensor monitoring dashboard'
      ]
    },
    { no: 8, code: 'L08', key: 'vision', name: 'Computer Vision and Image Recognition',
      clause: '3.8', icon: 'bi-camera',
      chapters: [
        { no: 1, title: 'What an image is', topics: 4 },
        { no: 2, title: 'Classical processing', topics: 4 },
        { no: 3, title: 'The camera', topics: 2 },
        { no: 4, title: 'Learned detection', topics: 3 },
        { no: 5, title: 'The dataset', topics: 4 },
        { no: 6, title: 'Running it on the robot', topics: 3 }
      ],
      topics: [
        ['Image processing fundamentals', 'image-processing-fundamentals'],
        ['Digital image representation', 'digital-image-representation'],
        ['RGB images', 'rgb-images'],
        ['Grayscale images', 'grayscale-images'],
        ['Image filtering', 'image-filtering'],
        ['Image segmentation', 'image-segmentation'],
        ['Edge detection', 'edge-detection'],
        ['OpenCV', 'opencv'],
        ['Camera calibration', 'camera-calibration'],
        ['Image acquisition', 'image-acquisition'],
        ['Object detection', 'object-detection'],
        ['Image classification', 'image-classification'],
        ['YOLO architecture', 'yolo-architecture'],
        ['Dataset preparation', 'dataset-preparation'],
        ['Image annotation', 'image-annotation'],
        ['Training and validation', 'training-and-validation'],
        ['Model evaluation', 'model-evaluation'],
        ['Object tracking', 'object-tracking'],
        ['Real-time inference', 'real-time-inference'],
        ['Offline computer vision', 'offline-computer-vision']
      ],
      practicals: [
        'Recognize rice seedlings',
        'Recognize nursery trays',
        'Detect obstacles',
        'Detect planting rows',
        'Recognize planting mechanism positions',
        'Monitor seedling availability',
        'Inspect completed planting'
      ]
    },
    { no: 9, code: 'L09', key: 'navigation', name: 'Autonomous Robotics and Navigation',
      clause: '3.9', icon: 'bi-signpost-split',
      chapters: [
        { no: 1, title: 'A robot that moves', topics: 4 },
        { no: 2, title: 'Knowing where you are', topics: 5 },
        { no: 3, title: 'Making the wheels do what you asked', topics: 4 },
        { no: 4, title: 'Planning and following a route', topics: 5 },
        { no: 5, title: 'When it goes wrong', topics: 4 }
      ],
      topics: [
        ['Mobile robot fundamentals', 'mobile-robot-fundamentals'],
        ['Coordinate systems', 'coordinate-systems'],
        ['Cartesian coordinates', 'cartesian-coordinates'],
        ['Geographic coordinates', 'geographic-coordinates'],
        ['Robot localization', 'robot-localization'],
        ['Odometry', 'odometry'],
        ['GNSS localization', 'gnss-localization'],
        ['IMU integration', 'imu-integration'],
        ['Sensor fusion', 'sensor-fusion'],
        ['PID controllers', 'pid-controllers'],
        ['Differential motion', 'differential-motion'],
        ['Ackermann steering', 'ackermann-steering'],
        ['Four-wheel steering', 'four-wheel-steering'],
        ['Path planning', 'path-planning'],
        ['Waypoints', 'waypoints'],
        ['Route recording', 'route-recording'],
        ['Path following', 'path-following'],
        ['Pure Pursuit', 'pure-pursuit'],
        ['Obstacle avoidance', 'obstacle-avoidance'],
        ['Navigation recovery', 'navigation-recovery'],
        ['Wheel slip detection', 'wheel-slip-detection'],
        ['Navigation accuracy', 'navigation-accuracy']
      ],
      practicals: [
        'Build a manually controlled robot',
        'Build an autonomous navigation prototype',
        'Record a route',
        'Replay a recorded route',
        'Follow waypoints',
        'Detect navigation errors'
      ]
    },
    { no: 10, code: 'L10', key: 'ai', name: 'Artificial Intelligence and Pattern Learning',
      clause: '3.10', icon: 'bi-diagram-3',
      note: 'Clause 3.10 sets a limit this academy repeats in every lesson that touches it: AI shall support navigation and perception but shall not independently override safety controls.',
      chapters: [
        { no: 1, title: 'What learning from data means', topics: 5 },
        { no: 2, title: 'The data', topics: 2 },
        { no: 3, title: 'Training and proving a model', topics: 3 },
        { no: 4, title: 'Networks', topics: 3 },
        { no: 5, title: 'Learning a route', topics: 4 },
        { no: 6, title: 'Running a model offline', topics: 3 }
      ],
      topics: [
        ['AI fundamentals', 'ai-fundamentals'],
        ['Machine learning', 'machine-learning'],
        ['Supervised learning', 'supervised-learning'],
        ['Unsupervised learning', 'unsupervised-learning'],
        ['Reinforcement learning', 'reinforcement-learning'],
        ['Dataset management', 'dataset-management'],
        ['Data labeling', 'data-labeling'],
        ['Model training', 'model-training'],
        ['Model validation', 'model-validation'],
        ['Model testing', 'model-testing'],
        ['Neural networks', 'neural-networks'],
        ['Convolutional neural networks', 'convolutional-neural-networks'],
        ['Object detection models', 'object-detection-models'],
        ['Imitation learning', 'imitation-learning'],
        ['Navigation pattern learning', 'navigation-pattern-learning'],
        ['Route classification', 'route-classification'],
        ['Anomaly detection', 'anomaly-detection'],
        ['Offline AI inference', 'offline-ai-inference'],
        ['Model optimization', 'model-optimization'],
        ['Model version management', 'model-version-management']
      ],
      practicals: [
        'Train a rice seedling recognition model',
        'Train an obstacle detection model',
        'Record agricultural navigation patterns',
        'Evaluate route consistency',
        'Build an offline inference application'
      ]
    },
    { no: 11, code: 'L11', key: 'rice', name: 'Agricultural Engineering and Rice Transplanting',
      clause: '3.11', icon: 'bi-flower2',
      chapters: [
        { no: 1, title: 'The crop', topics: 3 },
        { no: 2, title: 'What the machine picks up', topics: 4 },
        { no: 3, title: 'Where it goes in the ground', topics: 5 },
        { no: 4, title: 'The field under the wheels', topics: 4 },
        { no: 5, title: 'Doing it well', topics: 2 }
      ],
      topics: [
        ['Rice cultivation fundamentals', 'rice-cultivation-fundamentals'],
        ['Rice nursery preparation', 'rice-nursery-preparation'],
        ['Rice seedling development', 'rice-seedling-development'],
        ['Nursery trays', 'nursery-trays'],
        ['Seedling mats', 'seedling-mats'],
        ['Seedling density', 'seedling-density'],
        ['Root mat characteristics', 'root-mat-characteristics'],
        ['Transplanting methods', 'transplanting-methods'],
        ['Planting depth', 'planting-depth'],
        ['Row spacing', 'row-spacing'],
        ['Hill spacing', 'hill-spacing'],
        ['Seedlings per hill', 'seedlings-per-hill'],
        ['Soil preparation', 'soil-preparation'],
        ['Flooded rice fields', 'flooded-rice-fields'],
        ['Soil resistance', 'soil-resistance'],
        ['Mud resistance', 'mud-resistance'],
        ['Seedling handling', 'seedling-handling'],
        ['Planting quality assessment', 'planting-quality-assessment']
      ],
      practicals: [
        'Measure rice seedling mats',
        'Analyze nursery tray dimensions',
        'Determine planting parameters',
        'Design a seedling feeding system',
        'Evaluate transplanting quality'
      ]
    },
    { no: 12, code: 'L12', key: 'integration', name: 'Robotics System Integration',
      clause: '3.12', icon: 'bi-diagram-2',
      chapters: [
        { no: 1, title: 'Designing a system', topics: 4 },
        { no: 2, title: 'Two computers, one machine', topics: 5 },
        { no: 3, title: 'Keeping control in real time', topics: 2 },
        { no: 4, title: 'Power and wiring across the machine', topics: 2 },
        { no: 5, title: 'Bringing the parts together', topics: 5 }
      ],
      topics: [
        ['System engineering fundamentals', 'system-engineering-fundamentals'],
        ['Hardware architecture', 'hardware-architecture'],
        ['Software architecture', 'software-architecture'],
        ['Controller architecture', 'controller-architecture'],
        ['Raspberry Pi and Arduino integration', 'raspberry-pi-and-arduino-integration'],
        ['UART communication', 'uart-communication'],
        ['CAN communication', 'can-communication'],
        ['Message framing', 'message-framing'],
        ['CRC', 'crc'],
        ['Watchdog systems', 'watchdog-systems'],
        ['Real-time control', 'real-time-control'],
        ['Power distribution', 'power-distribution'],
        ['Electrical integration', 'electrical-integration'],
        ['Sensor integration', 'sensor-integration'],
        ['Actuator integration', 'actuator-integration'],
        ['Database integration', 'database-integration'],
        ['Local dashboard development', 'local-dashboard-development'],
        ['System diagnostics', 'system-diagnostics']
      ],
      practicals: [
        'Integrate Raspberry Pi and Arduino',
        'Integrate all navigation sensors',
        'Integrate the motor controllers',
        'Integrate the transplanting mechanism',
        'Build the complete control application'
      ]
    },
    { no: 13, code: 'L13', key: 'simulation', name: 'Robotics Simulation and Virtual Testing',
      clause: '3.13', icon: 'bi-display',
      chapters: [
        { no: 1, title: 'Why simulate', topics: 3 },
        { no: 2, title: 'Physics and parts', topics: 4 },
        { no: 3, title: 'Driving in simulation', topics: 2 },
        { no: 4, title: 'The field in simulation', topics: 2 },
        { no: 5, title: 'How much to believe', topics: 3 }
      ],
      topics: [
        ['Simulation fundamentals', 'simulation-fundamentals'],
        ['3D robot modeling', '3d-robot-modeling'],
        ['Virtual environments', 'virtual-environments'],
        ['Physics simulation', 'physics-simulation'],
        ['Motor simulation', 'motor-simulation'],
        ['Sensor simulation', 'sensor-simulation'],
        ['Camera simulation', 'camera-simulation'],
        ['Navigation simulation', 'navigation-simulation'],
        ['Obstacle simulation', 'obstacle-simulation'],
        ['Agricultural terrain simulation', 'agricultural-terrain-simulation'],
        ['Flooded-field simulation', 'flooded-field-simulation'],
        ['Hardware-in-the-loop', 'hardware-in-the-loop'],
        ['Software-in-the-loop', 'software-in-the-loop'],
        ['Simulation validation', 'simulation-validation']
      ],
      practicals: [
        'Create a virtual ARSTNR robot',
        'Simulate four-wheel movement',
        'Simulate obstacle avoidance',
        'Simulate route learning',
        'Simulate seedling feeding',
        'Simulate planting cycles'
      ]
    },
    { no: 14, code: 'L14', key: 'construction', name: 'Physical Robot Construction',
      clause: '3.14', icon: 'bi-tools',
      note: 'Clause 3.14 states one practical project rather than a list: build the physical ARSTNR robot.',
      chapters: [
        { no: 1, title: 'Deciding what to buy', topics: 3 },
        { no: 2, title: 'Making the structure', topics: 4 },
        { no: 3, title: 'Power and electronics', topics: 3 },
        { no: 4, title: 'Perception on the machine', topics: 2 },
        { no: 5, title: 'The transplanting train', topics: 4 },
        { no: 6, title: 'First power-up', topics: 3 }
      ],
      topics: [
        ['Component selection', 'component-selection'],
        ['Bill of materials', 'bill-of-materials'],
        ['Procurement', 'procurement'],
        ['Mechanical fabrication', 'mechanical-fabrication'],
        ['Chassis assembly', 'chassis-assembly'],
        ['Motor installation', 'motor-installation'],
        ['Steering assembly', 'steering-assembly'],
        ['Battery installation', 'battery-installation'],
        ['Electronics installation', 'electronics-installation'],
        ['Wiring harness construction', 'wiring-harness-construction'],
        ['Sensor installation', 'sensor-installation'],
        ['Camera installation', 'camera-installation'],
        ['Seedling rack construction', 'seedling-rack-construction'],
        ['Feeder construction', 'feeder-construction'],
        ['Picking mechanism construction', 'picking-mechanism-construction'],
        ['Planting mechanism construction', 'planting-mechanism-construction'],
        ['Mechanical alignment', 'mechanical-alignment'],
        ['Electrical verification', 'electrical-verification'],
        ['Initial startup', 'initial-startup']
      ],
      practicals: []
    },
    { no: 15, code: 'L15', key: 'testing', name: 'Testing and Commissioning',
      clause: '3.15', icon: 'bi-clipboard-check',
      chapters: [
        { no: 1, title: 'Testing a part at a time', topics: 3 },
        { no: 2, title: 'The physical systems', topics: 4 },
        { no: 3, title: 'The autonomous systems', topics: 3 },
        { no: 4, title: 'Safety and the field', topics: 3 },
        { no: 5, title: 'Endurance, faults and numbers', topics: 3 },
        { no: 6, title: 'Handing it over', topics: 2 }
      ],
      topics: [
        ['Unit testing', 'unit-testing'],
        ['Component testing', 'component-testing'],
        ['Integration testing', 'integration-testing'],
        ['Mechanical testing', 'mechanical-testing'],
        ['Electrical testing', 'electrical-testing'],
        ['Sensor testing', 'sensor-testing'],
        ['Motor testing', 'motor-testing'],
        ['Navigation testing', 'navigation-testing'],
        ['AI testing', 'ai-testing'],
        ['Planting testing', 'planting-testing'],
        ['Safety testing', 'safety-testing'],
        ['Dry-ground testing', 'dry-ground-testing'],
        ['Flooded-field testing', 'flooded-field-testing'],
        ['Battery endurance testing', 'battery-endurance-testing'],
        ['Fault injection', 'fault-injection'],
        ['Performance evaluation', 'performance-evaluation'],
        ['Calibration', 'calibration'],
        ['Maintenance', 'maintenance']
      ],
      practicals: []
    },
    { no: 16, code: 'L16', key: 'capstone', name: 'Final Engineering Project',
      clause: '3.16', icon: 'bi-award',
      note: 'Clause 3.16 states that the final project shall be assessed against measurable engineering acceptance criteria.',
      chapters: [
        { no: 1, title: 'What you must show on paper', topics: 5 },
        { no: 2, title: 'What you must show in software', topics: 5 },
        { no: 3, title: 'What you must show in hardware', topics: 3 },
        { no: 4, title: 'What you must show working', topics: 4 }
      ],
      topics: [
        ['Engineering requirements', 'engineering-requirements'],
        ['Hardware architecture', 'hardware-architecture'],
        ['Mechanical CAD', 'mechanical-cad'],
        ['Electrical schematics', 'electrical-schematics'],
        ['Bill of materials', 'bill-of-materials'],
        ['Embedded firmware', 'embedded-firmware'],
        ['Raspberry Pi application', 'raspberry-pi-application'],
        ['AI models', 'ai-models'],
        ['Navigation software', 'navigation-software'],
        ['Offline learning system', 'offline-learning-system'],
        ['Seedling transportation mechanism', 'seedling-transportation-mechanism'],
        ['Automatic transplanting mechanism', 'automatic-transplanting-mechanism'],
        ['Safety system', 'safety-system'],
        ['Testing documentation', 'testing-documentation'],
        ['Operating manual', 'operating-manual'],
        ['Maintenance manual', 'maintenance-manual'],
        ['Final demonstration', 'final-demonstration']
      ],
      practicals: []
    }
  ];

  /* Clause 16, the eighteen acceptance criteria, each with what this academy actually does
     about it. The verdicts are the honest ones and several of them are "no": this is a
     static site opened from a file, with no server, no accounts and nothing that executes a
     student&rsquo;s code, so the clauses that need a backend are not met and are not dressed up.
     verdict is one of met, partly, no. */
  S.acceptance = [
    ['AC-001', 'Users can access the local website without internet', 'met',
      'The whole academy is HTML, CSS and JavaScript read from disk. Open ricerobot.html by '
      + 'double-clicking it. Nothing here makes a network request, so there is nothing to fail '
      + 'when the machine is offline.'],
    ['AC-002', 'Administrators can create and manage courses', 'no',
      'There is no administrator, because there are no accounts. A course here is a JavaScript '
      + 'data file edited with a text editor and reloaded; that is maintenance, not '
      + 'administration, and it is the honest description of what exists.'],
    ['AC-003', 'Instructors can create chapters and lessons', 'no',
      'Same reason. The 307 lessons were written into js/data-arstnr-c1.js to c4.js by hand '
      + 'and there is no authoring interface of any kind.'],
    ['AC-004', 'Students can navigate courses through the W3Schools-style interface', 'met',
      'The lesson page is the three-column layout clause 6.1 asks for: levels and chapters on '
      + 'the left, the lesson in the middle, the 23 lesson sections and the formulas on the '
      + 'right, with previous and next at the foot of every lesson.'],
    ['AC-005', 'Lessons can display text, images, diagrams, formulas and code', 'partly',
      'Text, diagrams, formulas and code, yes: every lesson carries a drawn SVG diagram, and '
      + 'the code lessons carry real Arduino C++ and Python. Photographs, no. No ARSTNR robot '
      + 'has been built here, so there is nothing to photograph, and a stock picture of some '
      + 'other machine would teach a reader the wrong thing about this one.'],
    ['AC-006', 'The code editor can edit supported examples', 'partly',
      'Every code block is editable in place and can be copied out, which is the editing part. '
      + 'There is no syntax-aware editor component: Monaco, which clause 7.2 recommends, is a '
      + 'download, and this site ships nothing it has not got.'],
    ['AC-007', 'Configured local execution tools can safely execute supported exercises', 'no',
      'Nothing in this academy executes. Arduino C++ needs a compiler and a board; Python needs '
      + 'an interpreter; neither is reachable from a page opened off a disk, and running a '
      + 'reader&rsquo;s code in the page itself is exactly what clause 9.8 forbids. The firmware and '
      + 'the Python in these lessons were compiled and run on the build machine instead, and '
      + 'that record is published on the engineering page.'],
    ['AC-008', 'Students can complete quizzes', 'met',
      'Each lesson ends with a graded multiple-choice knowledge check. It marks the answer, '
      + 'explains why the right answer is right, and records the attempt in the browser&rsquo;s own '
      + 'storage through AR.learn, the same store the rest of this site uses.'],
    ['AC-009', 'Examination scores are correctly calculated', 'partly',
      'A knowledge check is scored, and the level page totals the checks passed in that level. '
      + 'There is no examination as clause 4.10 means one: no timed paper, no instructor, no '
      + 'pass mark set by an administrator and no certificate that depends on it.'],
    ['AC-010', 'Student progress is stored locally', 'met',
      'Lesson completion, quiz attempts, notes and bookmarks are kept in the browser&rsquo;s '
      + 'localStorage on the reader&rsquo;s own machine and are never sent anywhere. They can be '
      + 'cleared from the progress page, and clearing the browser&rsquo;s storage clears them too.'],
    ['AC-011', 'Practical project submissions can be evaluated', 'no',
      'The 70 practical exercises carry objectives, materials, procedures, safety notes, '
      + 'expected results and acceptance criteria, which is clauses 4.9 and 5.1. Nothing can be '
      + 'submitted, because there is no instructor and nowhere to submit to.'],
    ['AC-012', 'Course packages can be imported and exported', 'no',
      'There is no package manager. Clause 10 is published in full on the specification page as '
      + 'a requirement a complete implementation would have to meet.'],
    ['AC-013', 'Resources can be searched locally', 'met',
      'Every level, lesson, practical and glossary term is in the site search index, which runs '
      + 'in the page with no server.'],
    ['AC-014', 'Backups can be created and restored', 'no',
      'There is no database to back up. The progress page can export what the browser holds as '
      + 'a file and read it back, which is useful but is not clause 13.2.'],
    ['AC-015', 'The full ARSTNR curriculum is available', 'met',
      'All 307 topic lines of clause 3 have a lesson, and the loader refuses to start if any '
      + 'lesson answers to a topic the specification does not list, or if any topic is missing '
      + 'a lesson.'],
    ['AC-016', 'The final engineering project includes practical construction and validation '
      + 'procedures', 'met',
      'Levels 14, 15 and 16 are construction, commissioning and the capstone: 54 lessons '
      + 'covering fabrication, assembly, wiring, alignment, first power-up, unit through '
      + 'field testing, fault injection, calibration and the seventeen deliverables clause '
      + '3.16 demands.'],
    ['AC-017', 'The academy can demonstrate the learning path from beginner to completed robot',
      'partly',
      'The path is published end to end and every step of it is written. What cannot be '
      + 'demonstrated is the robot: none has been built here, so the academy demonstrates a '
      + 'curriculum, not a machine, and clause 21 asks for the machine.'],
    ['AC-018', 'No mandatory cloud service is required', 'met',
      'None is used. There is no account, no telemetry, no font or script fetched from '
      + 'anywhere and no API key.']
  ];

  /* What this academy does about each of the fifteen functional-requirement groups, so that a
     reader can see at a glance which parts of clause 4 a static site can answer at all. */
  S.frVerdicts = [
    ['4.1', 'User Management', 'no',
      'No accounts, no roles, no authentication. A reader is a reader.'],
    ['4.2', 'Course Management', 'partly',
      'Lessons carry structured content, diagrams, formulas, code, objectives, prerequisites, '
      + 'estimated times and a fixed order, which is FR-013 to FR-023. Nobody can create or '
      + 'version a course through the site, which is FR-010 to FR-012 and FR-024.'],
    ['4.3', 'Tutorial Engine', 'met',
      'The three-column interface, chapter and lesson navigation, previous and next, mark as '
      + 'complete, notes, bookmarks, search, a responsive layout and a remembered last '
      + 'position are all built, which is FR-025 to FR-035.'],
    ['4.4', 'Code Playground', 'partly',
      'Editable, copyable, explained examples in Arduino C++ and Python, with hardware-dependent '
      + 'code marked as such, which is FR-037, FR-038, FR-040 to FR-042, FR-045 and FR-046. No '
      + 'execution, no syntax highlighting component and no error reporting, which is FR-036, '
      + 'FR-039, FR-043, FR-044, FR-047 and FR-048.'],
    ['4.5', 'Electronics Laboratory', 'partly',
      'Component explanations, drawn circuit diagrams, wiring instructions, voltage and current '
      + 'calculators, troubleshooting exercises and safety warnings are all here. There is no '
      + 'circuit simulator, which FR-054 makes conditional on one being installed anyway.'],
    ['4.6', 'Mechanical Laboratory', 'partly',
      'Drawings, dimensioned exercises and mechanical calculators are here. There is no 3D '
      + 'viewer and no CAD file to download, because nothing has been modelled for this '
      + 'academy; FR-058, FR-063 and FR-064 are not met.'],
    ['4.7', 'AI Laboratory', 'partly',
      'Image processing, annotation practice, dataset preparation, training procedure, model '
      + 'evaluation arithmetic and the offline inference argument are taught in level 08 and '
      + 'level 10. No dataset, no trained model and no inference run ships with this site.'],
    ['4.8', 'Robotics Simulation', 'partly',
      'Level 13 teaches simulation and the published Python kinematics and Pure Pursuit models '
      + 'were really run on the build machine, with their output recorded. There is no 3D model '
      + 'and no interactive simulator in the page. FR-083, which asks that simulation results '
      + 'be distinguished from physical test results, is met everywhere and strictly: nothing '
      + 'here is a physical test result.'],
    ['4.9', 'Practical Project Management', 'partly',
      'Every one of the 70 practicals has objectives, materials, a procedure, safety '
      + 'instructions, expected results and acceptance criteria, which is FR-085 to FR-089 and '
      + 'FR-093. Nothing can be submitted or reviewed, which is FR-090 to FR-092.'],
    ['4.10', 'Assessment System', 'partly',
      'Graded multiple-choice checks with explanations and a kept history, plus calculation '
      + 'exercises against the calculators: FR-094, FR-098, FR-100 to FR-102. No true/false or '
      + 'short-answer marking, no instructor-authored examination, no configurable pass mark '
      + 'and no final project evaluation.'],
    ['4.11', 'Student Progress', 'partly',
      'Completed lessons, level progress, quiz results and a progress dashboard are built on '
      + 'the browser&rsquo;s own storage: FR-106 to FR-108, FR-110, FR-112 and FR-113. There is no '
      + 'instructor to view anything and no practical result to record.'],
    ['4.12', 'Resource Library', 'partly',
      'The engineering page is a local resource library of source code and diagrams with '
      + 'versions, categories and local search. It holds no PDF, CAD file, dataset or 3D model, '
      + 'so FR-115, FR-119, FR-121 and FR-122 are not met.'],
    ['4.13', 'Offline Learning', 'partly',
      'Everything that exists here is local and works with the network off: FR-126 to FR-129, '
      + 'FR-131 and FR-132. There is no AI model, no backup and no package import or export.'],
    ['4.14', 'Administration', 'no',
      'There is nothing to administer and nobody to do it.'],
    ['4.15', 'Certification', 'no',
      'This academy issues no certificate. Finishing it is worth exactly what the reader '
      + 'learned and nothing more, and a robot that drives itself is not a thing to hand a '
      + 'printed claim of competence about.']
  ];

  /* Clause 6.2 asks for twenty pages. This academy publishes six. */
  S.pagesBuilt = [
    ['ricerobot.html', 'Course overview and catalogue',
      'Answers pages 3 and 4 of clause 6.2'],
    ['ricerobot-lesson.html', 'The three-column lesson viewer',
      'Answers page 5, and is the whole of clause 6.1'],
    ['ricerobot-projects.html', 'The 70 practical exercises and projects',
      'Answers pages 11 and 13'],
    ['ricerobot-engineering.html', 'Generated source, diagrams and the build record',
      'Answers page 14, in part'],
    ['ricerobot-progress.html', 'What this browser has recorded',
      'Answers pages 2 and 16, for one reader on one machine'],
    ['ricerobot-spec.html', 'ARSTNR-SRS-001 itself, with the verdicts',
      'Not one of the twenty; it is how this academy shows its working']
  ];
  S.pagesNotBuilt = [
    'Code playground', 'Electronics laboratory', 'Mechanical laboratory', 'AI laboratory',
    'Robotics simulator', 'Examination center', 'Student profile', 'Instructor dashboard',
    'Administration dashboard', 'System configuration', 'Help center'
  ];

  /* Clause 7.3, the five logical layers. */
  S.layers = [
    ['Presentation', ['Student portal', 'Instructor portal', 'Administrator portal',
      'Lesson viewer', 'Code playground']],
    ['Application', ['Course management', 'Lesson management', 'Assessment management',
      'Progress management', 'Project management', 'Resource management']],
    ['Engineering lab', ['Code examples', 'Electronics exercises', 'CAD resources',
      'AI exercises', 'Robotics simulation', 'Hardware integration lessons']],
    ['Data', ['SQLite database', 'Local files', 'AI datasets', 'AI models', 'Course packages',
      'Student submissions']],
    ['System', ['Local authentication', 'Local file storage', 'Local backup', 'Logging',
      'Security', 'Offline services']]
  ];

  /* Clause 7.2, the recommended stack. This site uses none of the backend half: it has no
     backend. The frontend half is HTML, CSS and JavaScript, which is what it is built from. */
  S.stack = [
    ['Frontend', ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Monaco Editor for code editing',
      'Local 3D model viewer']],
    ['Backend', ['Python 3', 'FastAPI', 'Local REST API', 'WebSocket for supported real-time features']],
    ['Database', ['SQLite']],
    ['AI and computer vision', ['Python', 'OpenCV', 'YOLO',
      'ONNX Runtime-compatible inference where appropriate', 'Local model storage']],
    ['Robot hardware learning', ['Arduino Mega 2560', 'Raspberry Pi 5', 'C/C++', 'Python',
      'UART', 'GPIO']],
    ['Deployment', ['Local Windows or Linux development environment', 'Local server',
      'Browser-based client', 'Optional local LAN access']]
  ];

  /* Clause 11, the six hardware laboratories and what each is required to teach. Every line
     here has lessons behind it; the laboratory as a piece of software does not exist. */
  S.labs = [
    ['11.1', 'Arduino Laboratory', 'arduino',
      ['Arduino setup', 'GPIO', 'PWM', 'Sensors', 'Encoders', 'Motors', 'Serial communication',
        'Actuators', 'Firmware debugging']],
    ['11.2', 'Raspberry Pi Laboratory', 'rpi',
      ['Linux', 'Python', 'GPIO', 'Cameras', 'Serial interfaces', 'Local databases',
        'Local application hosting']],
    ['11.3', 'Sensor Laboratory', 'sensors',
      ['IR sensors', 'Ultrasonic sensors', 'GNSS', 'IMU', 'Wheel encoders', 'Camera calibration']],
    ['11.4', 'Mechanical Laboratory', 'mechanical',
      ['CAD learning materials', 'Chassis models', 'Wheel assemblies', 'Steering assemblies',
        'Seedling racks', 'Feeding mechanisms', 'Picking mechanisms', 'Planting mechanisms']],
    ['11.5', 'Electrical Laboratory', 'electrical',
      ['Circuit explanations', 'Motor driver exercises', 'Battery calculations',
        'Wiring exercises', 'Protection circuits', 'Electrical troubleshooting']],
    ['11.6', 'AI Laboratory', 'ai',
      ['Local image datasets', 'Image annotation exercises', 'Model training instructions',
        'Model evaluation exercises', 'Offline inference examples']]
  ];

  /* Clause 12, what the final machine is required to be. */
  S.finalProject = [
    ['12.2', 'Mechanical', ['Four-wheel-drive chassis', 'Custom tray capacity',
      'Steering system', 'Seedling transportation rack', 'Seedling feeder',
      'Picking mechanism', 'Planting mechanism', 'Protected electronics enclosure']],
    ['12.3', 'Electronics', ['Raspberry Pi 5', 'Arduino Mega 2560', 'Motor drivers',
      'Battery system', 'Power distribution', 'Sensor interfaces', 'Safety system']],
    ['12.4', 'Perception', ['Camera-based recognition', 'Rice seedling recognition',
      'Tray recognition', 'Obstacle recognition', 'Infrared sensing', 'Ultrasonic sensing']],
    ['12.5', 'Navigation', ['Local navigation', 'GNSS localization', 'IMU integration',
      'Wheel odometry', 'Path recording', 'Offline pattern learning', 'Route replay',
      'Obstacle handling', 'Safe stopping']],
    ['12.6', 'Transplanting', ['Seedling availability detection', 'Automatic feeding',
      'Seedling picking', 'Planting actuation', 'Planting depth control',
      'Planting cycle monitoring', 'Planting quality inspection']]
  ];

  /* Clause 14, the safety clauses. Every lesson that touches one of these carries the
     relevant warning, and the five groups are reproduced on the specification page in full.
     The closing sentence of clause 14 is the one that governs the practicals: the academy
     shall never instruct students to perform hazardous testing without appropriate
     protection, supervision and a validated safety procedure. */
  S.safety = [
    ['14.2', 'Electrical safety', ['Short-circuit hazards', 'Battery hazards', 'Polarity',
      'Fuse selection', 'Overcurrent protection', 'Safe measurement', 'Power isolation']],
    ['14.3', 'Mechanical safety', ['Rotating machinery', 'Pinch points', 'Sharp components',
      'Cutting and welding hazards', 'Mechanical guards', 'Maintenance isolation']],
    ['14.4', 'Robotics safety', ['Emergency stops', 'Autonomous movement risks',
      'Motor power isolation', 'Safe test environments', 'Personnel exclusion zones',
      'Fail-safe stopping', 'Supervised field testing']],
    ['14.5', 'Flooded-field safety', ['Electrical enclosure protection', 'Battery isolation',
      'Water ingress', 'Slippery surfaces', 'Vehicle instability', 'Recovery procedures']]
  ];
  S.safetyRule = 'The academy shall never instruct students to perform hazardous testing '
    + 'without appropriate protection, supervision and a validated safety procedure.';

  /* Clause 15, the five kinds of testing the platform and the machine are required to pass. */
  S.testing = [
    ['15.1', 'Software unit testing', ['Authentication', 'Course management',
      'Lesson management', 'Progress tracking', 'Assessment calculation', 'Package management',
      'Resource management']],
    ['15.2', 'Integration testing', ['Frontend and backend', 'Backend and SQLite',
      'Lesson and resource management', 'Code playground',
      'Assessment and progress tracking', 'Course import and export']],
    ['15.3', 'System testing', ['Complete course workflows', 'Student registration',
      'Course enrollment', 'Lesson completion', 'Examination', 'Project submission',
      'Certificate generation', 'Backup and restoration', 'Offline operation']],
    ['15.4', 'Educational validation', ['Lessons are technically accurate',
      'Learning objectives are measurable', 'Exercises match the lessons',
      'Assessment questions are correct', 'Practical projects are achievable',
      'Engineering procedures are reproducible']],
    ['15.5', 'Hardware validation', ['Chassis inspection', 'Electrical verification',
      'Controller communication', 'Motor testing', 'Sensor calibration',
      'Navigation validation', 'AI recognition validation', 'Feeder testing',
      'Picking testing', 'Planting testing', 'Emergency-stop validation',
      'Dry-road testing', 'Flooded-field testing']]
  ];

  /* Clause 17, the ten implementation phases and their deliverables. Phase 09 is the one
     this academy is: the complete sixteen-level curriculum with its lessons, diagrams,
     programming examples, practical exercises, assessment questions and final project. */
  S.phases = [
    ['Phase 01', 'Project Foundation', 'Project structure, initial database, application foundation, development documentation'],
    ['Phase 02', 'User and Course Management', 'Student portal, instructor portal, course administration'],
    ['Phase 03', 'W3Schools Tutorial Engine', 'Complete tutorial engine'],
    ['Phase 04', 'Interactive Learning', 'Interactive learning system'],
    ['Phase 05', 'Engineering Laboratories', 'Practical engineering learning environment'],
    ['Phase 06', 'Robotics Simulation', 'Local robotics simulation environment'],
    ['Phase 07', 'Learning Management', 'Complete learning management system'],
    ['Phase 08', 'Offline Package Management', 'Fully offline course distribution'],
    ['Phase 09', 'ARSTNR Course Development', 'Complete ARSTNR robotics course'],
    ['Phase 10', 'Validation and Deployment', 'Production-ready local educational platform']
  ];

  /* Clause 10.3, the course package format, and 10.4, what the manager must do with one.
     Neither exists here. */
  S.packageDirs = ['manifest.json', 'course.json', 'lessons/', 'images/', 'videos/', 'code/',
    'diagrams/', 'datasets/', 'models/', 'exercises/', 'resources/'];
  S.packageRules = ['Import course packages', 'Validate package manifests',
    'Check file integrity', 'Detect duplicate package versions', 'Export course packages',
    'Preserve package version information', 'Support controlled package updates',
    'Reject malformed packages'];

  /* Clause 21, the success definition, quoted because it is the measure this academy is
     honest about falling short of: it asks for a demonstrated machine, not a finished course. */
  S.success = 'ARSTNR Robotics Academy shall be considered successfully completed when a '
    + 'student with no previous robotics experience can follow the curriculum, understand the '
    + 'engineering principles, complete the programming exercises, design and assemble the '
    + 'required hardware, integrate the software and electronics, validate the machine, and '
    + 'demonstrate an operational autonomous rice seedling transportation and transplanting '
    + 'robot under approved test conditions. The academy shall measure success through '
    + 'demonstrated engineering competency rather than lesson completion alone.';

  /* ---------------------------------------------------------------- accessors */
  S.level = function (key) {
    for (var i = 0; i < S.levels.length; i += 1) {
      if (S.levels[i].key === key || S.levels[i].code === key) return S.levels[i];
    }
    return null;
  };
  S.levelCount = function () { return S.levels.length; };
  S.chapterCount = function () {
    return S.levels.reduce(function (n, l) { return n + l.chapters.length; }, 0);
  };
  S.topicCount = function () {
    return S.levels.reduce(function (n, l) { return n + l.topics.length; }, 0);
  };
  S.practicalCount = function () {
    return S.levels.reduce(function (n, l) { return n + l.practicals.length; }, 0);
  };
  S.frCount = function () {
    return S.frGroups.reduce(function (n, g) { return n + g.items.length; }, 0);
  };
  S.nfrCount = function () {
    return S.nfrGroups.reduce(function (n, g) { return n + g.items.length; }, 0);
  };
  S.tableCount = function () {
    return S.tableGroups.reduce(function (n, g) { return n + g[1].length; }, 0);
  };
  S.routeCount = function () {
    return S.apiGroups.reduce(function (n, g) { return n + g.routes.length; }, 0);
  };
  S.fr = function (id) {
    var hit = null;
    S.frGroups.forEach(function (g) {
      g.items.forEach(function (it) { if (it[0] === id) hit = { id: it[0], text: it[1], group: g.title, clause: g.clause }; });
    });
    return hit;
  };
  S.acceptanceBy = function (verdict) {
    return S.acceptance.filter(function (a) { return a[2] === verdict; });
  };

  /* ---------------------------------------------------------------- self-check
     Runs on load and throws rather than letting a page render a wrong count. It checks the
     things a typo would break: that the chapter topic counts add up to the level&rsquo;s topic
     list, that every topic slug is unique inside its level, and that the published totals
     are the ones the specification states. */
  S.selfCheck = function () {
    var errs = [];
    if (S.levels.length !== 16) errs.push('expected 16 levels, found ' + S.levels.length);
    S.levels.forEach(function (lv) {
      var sum = lv.chapters.reduce(function (n, c) { return n + c.topics; }, 0);
      if (sum !== lv.topics.length) {
        errs.push(lv.code + ': chapters cover ' + sum + ' topics but the level lists ' + lv.topics.length);
      }
      var seen = {};
      lv.topics.forEach(function (t) {
        if (seen[t[1]]) errs.push(lv.code + ': duplicate slug ' + t[1]);
        seen[t[1]] = 1;
        if (!/^[a-z0-9-]+$/.test(t[1])) errs.push(lv.code + ': bad slug ' + t[1]);
      });
      if (lv.clause !== '3.' + lv.no) errs.push(lv.code + ': clause ' + lv.clause);
    });
    if (S.topicCount() !== 307) errs.push('expected 307 topics, found ' + S.topicCount());
    if (S.chapterCount() !== 86) errs.push('expected 86 chapters, found ' + S.chapterCount());
    if (S.practicalCount() !== 70) errs.push('expected 70 practicals, found ' + S.practicalCount());
    if (S.frCount() !== 151) errs.push('expected 151 FRs, found ' + S.frCount());
    if (S.nfrCount() !== 36) errs.push('expected 36 NFRs, found ' + S.nfrCount());
    if (S.tableCount() !== 60) errs.push('expected 60 tables, found ' + S.tableCount());
    if (S.acceptance.length !== 18) errs.push('expected 18 acceptance criteria, found ' + S.acceptance.length);
    if (S.lessonStandard.length !== 23) errs.push('expected 23 lesson items, found ' + S.lessonStandard.length);
    if (S.frVerdicts.length !== S.frGroups.length) {
      errs.push('a verdict is missing: ' + S.frGroups.length + ' FR groups, ' + S.frVerdicts.length + ' verdicts');
    }
    S.acceptance.forEach(function (a) {
      if (['met', 'partly', 'no'].indexOf(a[2]) === -1) errs.push(a[0] + ': bad verdict ' + a[2]);
    });
    var frIds = [];
    S.frGroups.forEach(function (g) { g.items.forEach(function (it) { frIds.push(it[0]); }); });
    frIds.forEach(function (id, i) {
      var want = 'FR-' + ('00' + (i + 1)).slice(-3);
      if (id !== want) errs.push('FR order: expected ' + want + ', found ' + id);
    });
    return errs;
  };

  var problems = S.selfCheck();
  if (problems.length) {
    throw new Error('data-arstnr-srs.js self-check failed:\n  ' + problems.join('\n  '));
  }
}());
