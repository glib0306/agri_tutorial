/* AgroRobot Academy — Greenhouse IIMS Engineering Academy: the specification record.

   This file holds what the supplied document says, in the document's own order, together with
   an honest judgement of what this site has and has not done about each clause. The document
   is the "Greenhouse IIMS Engineering Academy — Comprehensive Software Requirements
   Specification", version 1.0, status "Proposed / Engineering Baseline". It is a requirements
   specification for a course: it names parts, modules, lessons, technologies, requirements and
   acceptance criteria, and it supplies no lesson text, no code, no data and no measurements.

   Two things about this document shape everything on these pages, and both are stated on the
   pages themselves rather than only here.

   First, it states the shape of a lesson twice and the two statements differ. §2.1 lists
   fourteen things "each topic must contain"; §2.2 gives a "Standard Lesson Structure" of
   twelve headings. Neither contains the other. This academy renders the union — eighteen
   sections — with the clause each one answers shown beside it.

   Second, its "48 curriculum modules" are not 48 teaching modules. Thirty-three list numbered
   lessons, fourteen list bulleted software features for the application the learner builds,
   and one is the capstone project. A feature list is not a lesson list, and counting them
   together would overstate the curriculum, so they are counted and presented separately
   everywhere on this site.

   Nothing here has been grown, built or installed. No greenhouse has been constructed, no
   crop raised, no sensor calibrated against a reference instrument, and no climate, yield,
   energy or water figure anywhere on this site is a measurement. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.gha = AR.gha || {});

  G.doc = {
    id: 'GHA-SRS-001',
    title: 'Greenhouse IIMS Engineering Academy — Comprehensive Software Requirements Specification',
    sub: 'Professional Course for Designing, Constructing, Developing, Deploying and Operating a Greenhouse Integrated Information Management System',
    version: '1.0',
    status: 'Proposed / Engineering Baseline',
    level: 'Beginner to Professional',
    format: 'W3Schools-Inspired Interactive Tutorial System',
    category: 'Agricultural Engineering, Greenhouse Engineering, Software Engineering, IoT, Automation, AI and Management Information Systems',
    supplied: '2026-12-16'
  };
  G.source = {
    spec: 'Greenhouse IIMS Engineering Academy — Comprehensive Software Requirements Specification, version 1.0',
    supplied: '2026-12-16'
  };
  G.idNote = 'The document carries no document number of its own. GHA-SRS-001 is this site’s label for it, used so that pages can cite it consistently; it is not a number the document gives itself.';

  /* §1.1 — the sixteen lifecycle areas the course must cover, in the document's order. */
  G.lifecycle = [
    'Greenhouse planning and feasibility studies.',
    'Site selection and environmental analysis.',
    'Greenhouse engineering and structural design.',
    'Construction materials and installation.',
    'Climate control and environmental management.',
    'Irrigation and fertigation systems.',
    'Hydroponic and soil-based production.',
    'Sensors and industrial hardware integration.',
    'Greenhouse automation.',
    'Software development.',
    'Database engineering.',
    'AI-based agricultural intelligence.',
    'Crop production management.',
    'Labor and inventory management.',
    'Financial and commercial management.',
    'Deployment, maintenance and optimization.'
  ];
  G.purpose = 'To develop a comprehensive professional educational course that teaches learners how to construct a complete Greenhouse Integrated Information Management System, starting from fundamental concepts and progressing to advanced industrial implementation. The final educational outcome is to enable learners to independently design, construct, develop, deploy and operate an integrated smart greenhouse.';
  G.vision = 'To create a comprehensive greenhouse engineering education platform that combines agricultural science, civil engineering, electrical engineering, mechanical engineering, computer science, industrial automation and artificial intelligence.';

  /* §1.3 — the ten course objectives. */
  G.objectives = [
    'Teach greenhouse engineering from fundamental principles.',
    'Teach professional greenhouse construction methods.',
    'Teach complete greenhouse environmental management.',
    'Teach greenhouse automation and IoT integration.',
    'Teach greenhouse IIMS software architecture and development.',
    'Teach AI-based crop and environmental intelligence.',
    'Teach commercial greenhouse management.',
    'Provide practical construction and software development exercises.',
    'Develop professional greenhouse engineering capabilities.',
    'Enable learners to construct a complete operational greenhouse IIMS.'
  ];

  /* §1.4 — the thirteen audiences. */
  G.audience = [
    'Agricultural students.', 'Agricultural engineers.', 'Greenhouse engineers.',
    'Software developers.', 'Electrical engineers.', 'Mechanical engineers.',
    'IoT engineers.', 'Greenhouse owners.', 'Commercial farmers.',
    'Agricultural entrepreneurs.', 'Researchers.', 'Technical institutions.',
    'Agricultural organizations.'
  ];

  /* §1.5 — prerequisites. */
  G.prerequisites = [
    'Basic mathematics.', 'Basic computer literacy.', 'Basic physics.',
    'Basic agricultural science.'
  ];
  G.prerequisiteRule = 'The course must support learners without previous greenhouse engineering experience, and advanced subjects must provide introductory explanations before introducing professional engineering concepts.';

  /* §2.1 — the fourteen things each topic must contain. */
  G.topicParts = [
    'Topic introduction.', 'Learning objectives.', 'Fundamental theory.',
    'Detailed explanations.', 'Engineering diagrams.', 'Illustrations and photographs.',
    'Real-world examples.', 'Step-by-step instructions.', 'Practical exercises.',
    'Knowledge checks.', 'Quizzes.', 'Downloadable learning resources.',
    'Related lessons.', 'Advanced engineering references.'
  ];

  /* §2.2 — the twelve headings of the standard lesson structure. */
  G.lessonStructure = [
    'Lesson Title', 'What You Will Learn', 'Introduction', 'Fundamental Concepts',
    'Engineering Theory', 'Components and Materials', 'Step-by-Step Implementation',
    'Practical Example', 'Engineering Exercise', 'Knowledge Check', 'Lesson Summary',
    'Next Lesson'
  ];

  /* §2.3 — the ten learning modes the platform "shall support". */
  G.modes = [
    'Reading lessons.', 'Video lessons.', 'Interactive diagrams.',
    'Engineering simulations.', 'Programming exercises.', 'Hardware demonstrations.',
    'Virtual greenhouse laboratories.', 'Downloadable engineering documents.',
    'Practical construction assignments.', 'Final engineering projects.'
  ];
  G.modeNote = 'Four of these ten exist here: reading lessons, interactive diagrams drawn as SVG, programming exercises as code to read and modify, and downloadable engineering documents, which are the generated build files. There are no videos on this site, no engineering simulator, no hardware demonstration and no virtual laboratory; a static page opened from a file cannot host any of them, and none is faked. The practical construction assignments and final engineering projects are specified as work for the learner and are not performed here.';

  /* The eighteen-section union of §2.1 and §2.2, and what each section carries.
     Columns: id, title, the clause it answers, what it holds. */
  G.structure = [
    ['s01', 'What you will learn', '§2.2 What You Will Learn, §2.1.2', 'The learning objectives for the lesson, and the specification topic titles it covers.'],
    ['s02', 'Introduction', '§2.2 Introduction, §2.1.1', 'What the subject is and why it matters in a greenhouse.'],
    ['s03', 'Fundamental concepts', '§2.2 Fundamental Concepts, §2.1.3', 'The scientific and engineering principles the lesson rests on.'],
    ['s04', 'Detailed explanation', '§2.1.4', 'The explanation proper: how the thing actually behaves, and what goes wrong.'],
    ['s05', 'Engineering theory', '§2.2 Engineering Theory', 'Formulas with their symbols, units, a worked example and what each assumes.'],
    ['s06', 'Engineering diagram', '§2.1.5', 'A drawn diagram of the system, circuit, layout or process under discussion.'],
    ['s07', 'Illustrations and photographs', '§2.1.6', 'Photographs of real greenhouses and equipment.'],
    ['s08', 'Components and materials', '§2.2 Components and Materials', 'The equipment, its specification and how to choose between options.'],
    ['s09', 'Step-by-step implementation', '§2.2 Step-by-Step Implementation, §2.1.8', 'The ordered procedure, with what to check before moving on.'],
    ['s10', 'Practical example', '§2.2 Practical Example, §2.1.7', 'A worked greenhouse application with real numbers carried through.'],
    ['s11', 'Engineering exercise', '§2.2 Engineering Exercise, §2.1.9', 'Work for the learner, with the criteria it is judged against.'],
    ['s12', 'Knowledge check', '§2.2 Knowledge Check, §2.1.10', 'Short questions to confirm the lesson landed.'],
    ['s13', 'Quiz', '§2.1.11', 'Multiple-choice questions, each with the reason the answer is right.'],
    ['s14', 'Downloadable resources', '§2.1.12', 'The generated engineering files this lesson refers to, offered as downloads.'],
    ['s15', 'Lesson summary', '§2.2 Lesson Summary', 'The essential knowledge, compressed.'],
    ['s16', 'Related lessons', '§2.1.13', 'Other lessons that depend on this one or that it depends on.'],
    ['s17', 'Advanced engineering references', '§2.1.14', 'The checked literature behind the lesson.'],
    ['s18', 'Next lesson', '§2.2 Next Lesson', 'Where to go next, as a working link.']
  ];
  G.structureNote = 'The document states the shape of a lesson twice and the two statements differ. §2.1 lists fourteen things every topic must contain; §2.2 gives a twelve-heading Standard Lesson Structure. Neither list contains the other — §2.1 asks for engineering diagrams, photographs, a quiz separate from the knowledge check, downloadable resources, related lessons and advanced references that §2.2 omits, while §2.2 asks for fundamental concepts, engineering theory, components and materials, a summary and a next-lesson link that §2.1 omits. Satisfying one would mean quietly dropping items from the other, so every lesson here is rendered under the union of both: eighteen sections, each labelled with the clause it answers. Where a lesson has nothing honest for a section, it says which clause it is answering and that this lesson has nothing for it, rather than being padded.';
  G.photoNote = 'Section 7, "Illustrations and photographs", is §2.1.6 and it is empty in every lesson of this academy. This site has no photographs of greenhouses, crops or equipment: none was taken, and none may be copied from elsewhere. The section is kept and left visibly unfilled, because deleting it would hide a requirement that is not met rather than record it.';

  /* §4 — the nine groups of course-platform functional requirements. These are requirements on
     the teaching platform, not on the greenhouse IIMS the learner builds. */
  G.fr = [
    ['4.1', 'User management', ['Student registration.', 'Instructor registration.', 'Administrator accounts.', 'Authentication.', 'User profiles.', 'User roles.', 'Account management.']],
    ['4.2', 'Course management', ['Course creation.', 'Course editing.', 'Course categories.', 'Module management.', 'Lesson management.', 'Topic management.', 'Course publishing.', 'Course version management.']],
    ['4.3', 'Tutorial management', ['Text-based lessons.', 'Image-based lessons.', 'Video lessons.', 'Engineering diagrams.', 'Code examples.', 'Mathematical formulas.', 'Tables.', 'Downloadable resources.', 'Related lessons.']],
    ['4.4', 'Interactive learning', ['Interactive engineering examples.', 'Code playground.', 'Calculation exercises.', 'Engineering simulations.', 'Hardware demonstrations.', 'Interactive diagrams.', 'Virtual laboratories.']],
    ['4.5', 'Assessment management', ['Multiple-choice questions.', 'True/false questions.', 'Short-answer questions.', 'Practical examinations.', 'Programming exercises.', 'Engineering assignments.', 'Final examinations.', 'Automatic grading.', 'Instructor grading.']],
    ['4.6', 'Student progress management', ['Course enrollment.', 'Lesson completion.', 'Module completion.', 'Learning history.', 'Progress percentage.', 'Quiz scores.', 'Assignment scores.', 'Learning achievements.', 'Certificates.']],
    ['4.7', 'Engineering resource management', ['Engineering document library.', 'Construction drawings.', 'Technical specifications.', 'Equipment catalogs.', 'BOM templates.', 'Calculation worksheets.', 'Software source examples.', 'Database examples.', 'API examples.', 'Reference materials.']],
    ['4.8', 'Instructor management', ['Instructor dashboard.', 'Student monitoring.', 'Assignment management.', 'Examination management.', 'Performance analysis.', 'Feedback management.', 'Course analytics.']],
    ['4.9', 'Administration', ['System configuration.', 'User management.', 'Course approval.', 'Content management.', 'Access management.', 'Audit logs.', 'Backup management.', 'System monitoring.']]
  ];
  G.frCount = function () {
    return G.fr.reduce(function (a, g) { return a + g[2].length; }, 0);
  };
  G.frNote = 'Seventy-four numbered requirements in nine groups, all of them about the teaching platform. Four of those groups — user management, student progress, instructor management and administration, 31 requirements between them — need a server that remembers who you are, and so do the grading and examination requirements inside §4.5. This site is a folder of files opened by double-clicking one of them. It has no accounts, keeps no state between visits and issues nothing, so those requirements are recorded as needing a server rather than claimed. The content requirements — lessons, diagrams, code examples, formulas, tables, downloadable resources, related lessons, a document library — are the ones this edition actually delivers.';

  /* §5 — non-functional requirements, in the document's seven groups. */
  G.nfr = [
    ['5.1 Usability', ['Simple navigation.', 'Responsive interface.', 'W3Schools-inspired lesson layout.', 'Searchable tutorials.', 'Clear learning progression.', 'Beginner-friendly explanations.', 'Consistent lesson formatting.']],
    ['5.2 Performance', ['Fast lesson loading.', 'Efficient database queries.', 'Optimized images and videos.', 'Efficient progress tracking.', 'Responsive dashboards.', 'Scalable content management.']],
    ['5.3 Reliability', ['Automated backup support.', 'Database recovery.', 'Error logging.', 'Transaction integrity.', 'System health monitoring.']],
    ['5.4 Security', ['Secure authentication.', 'Role-based access control.', 'Password hashing.', 'Input validation.', 'Secure file handling.', 'Audit logging.', 'Protected learning materials.']],
    ['5.5 Compatibility', ['Desktop computers.', 'Laptops.', 'Tablets.', 'Mobile browsers.', 'Modern web browsers.']],
    ['5.6 Maintainability', ['Modular architecture.', 'Reusable lesson components.', 'Structured documentation.', 'Version-controlled content.', 'Automated testing.', 'Clear development standards.']],
    ['5.7 Offline learning', ['Local lesson storage.', 'Downloadable course materials.', 'Local database.', 'Local authentication.', 'Offline exercises.', 'Local assessment.', 'Local progress tracking.', 'Local backup and restoration.']]
  ];
  G.offlineRule = 'Video, AI and simulation resources must be packaged or installed locally if they are required to function without internet access.';
  G.offlineNote = 'This is the one non-functional group this edition satisfies more completely than the document asks. The whole site runs from the local file system with no network of any kind: a test in the suite fails if any page references an external host. There is no video, no AI model and no simulator here to package, which satisfies the rule by not having the capability rather than by meeting it.';

  /* §6 — the recommended platform technology, by layer. */
  G.baseline = [
    ['Frontend', 'HTML5, CSS3, JavaScript, TypeScript, React, Next.js, Material UI'],
    ['Backend', 'Node.js, Express.js, REST APIs, WebSocket'],
    ['Database', 'MySQL, and SQLite for local or standalone learning deployments'],
    ['AI and analytics', 'Python, machine learning, computer vision, time-series analysis, predictive analytics'],
    ['Engineering visualization', 'Three.js, interactive SVG, charting libraries, 2D/3D engineering models'],
    ['Hardware education', 'Arduino, ESP32, Raspberry Pi, PLC, Modbus, RS485, MQTT'],
    ['Development environment', 'Visual Studio Code, Git, a local development server, automated testing tools']
  ];
  G.baselineRule = 'The educational content must explain technology choices and provide compatibility notes rather than assuming every learner uses the same hardware or software versions.';
  G.baselineNote = 'Unlike the livestock specification, this one pins no version numbers at all — it names technologies and explicitly calls itself "a proposed implementation baseline, subject to final engineering validation". That is the better engineering position, and it means nothing here has to teach software that is past end of life. This site is built from plain HTML, CSS and JavaScript with jQuery and Bootstrap, not from React or Next.js, because it has to open from a file with no build step and no server; the lessons teach the specified stack and the site does not pretend to be it.';

  /* §7 — the thirty-five principal entities of the course platform database. */
  G.entities = [
    'users', 'roles', 'permissions', 'courses', 'course_categories', 'course_versions',
    'modules', 'lessons', 'lesson_sections', 'lesson_resources', 'lesson_images',
    'lesson_videos', 'code_examples', 'exercises', 'quizzes', 'questions',
    'question_options', 'quiz_attempts', 'quiz_answers', 'assignments',
    'assignment_submissions', 'student_enrollments', 'student_progress',
    'student_achievements', 'certificates', 'instructors', 'course_reviews',
    'engineering_projects', 'project_submissions', 'engineering_documents',
    'equipment_catalog', 'reference_materials', 'notifications', 'audit_logs',
    'system_settings'
  ];
  G.entitiesRule = 'All database relationships, constraints, indexes and access policies must be documented during database design.';
  G.entitiesNote = 'These thirty-five entities belong to the platform that teaches the course, not to the Greenhouse IIMS the learner builds. The distinction matters and is kept everywhere on this site: the schema a learner designs in Module 26 is the greenhouse application’s own, with greenhouses, zones, crops, batches, readings and work orders in it, and it is a different database from the one listed here. This edition implements none of the thirty-five, because every one of them presumes a server that stores something.';

  /* §8.1 — assessment weights, as the document's own table. */
  G.assessment = [
    ['Lesson knowledge checks', '10%'],
    ['Module quizzes', '15%'],
    ['Practical exercises', '20%'],
    ['Engineering assignments', '20%'],
    ['Final capstone project', '25%'],
    ['Final examination', '10%']
  ];
  G.assessmentTotal = '100%';

  /* §8.2 — the six certification levels. */
  G.levels = [
    ['Level 1', 'Greenhouse Fundamentals', 'Completion of introductory modules.'],
    ['Level 2', 'Greenhouse Construction Technician', 'Successful completion of planning, structural and construction modules.'],
    ['Level 3', 'Greenhouse Systems Engineer', 'Successful completion of environmental, irrigation, electrical and automation modules.'],
    ['Level 4', 'Greenhouse IIMS Developer', 'Successful completion of software engineering and IIMS development modules.'],
    ['Level 5', 'Smart Greenhouse Systems Specialist', 'Successful completion of AI, digital twin, integration and advanced modules.'],
    ['Level 6', 'Professional Greenhouse IIMS Project', 'Successful completion and evaluation of the entire capstone project.']
  ];
  G.certRule = 'Certificates must clearly distinguish course completion from legally recognized engineering or professional licensing.';
  G.certNote = 'This edition issues no certificate of any kind, at any level. A certificate from a page that cannot tell one reader from another, keeps no record of what was attempted and grades nothing would be worth exactly nothing, and printing one would be the single most dishonest thing this site could do. The six levels are shown because they describe a sensible competence ladder and because they map onto the parts of the curriculum, and the pages say which modules each level would cover — but nothing here assesses, awards or records.';
  G.certWarning = 'The document’s own warning deserves repeating in stronger terms: completing a course — any course, including this one — is not an engineering qualification. Greenhouse structural design, electrical installation, pressure systems and pesticide application are regulated work in most jurisdictions, and the qualification that permits them is issued by a professional body or a licensing authority, never by a tutorial.';

  /* §9 — the ten reviews every published module must undergo. */
  G.reviews = [
    'Technical review.', 'Agricultural science review.', 'Engineering review.',
    'Content accuracy review.', 'Safety review.', 'Language review.',
    'Practical implementation review.', 'Assessment review.', 'Instructor approval.',
    'Final publishing approval.'
  ];
  G.reviewRule = 'All engineering instructions must identify relevant safety precautions, applicable standards and situations requiring qualified professional supervision.';
  G.reviewNote = 'Not one of these ten reviews has taken place. Every lesson, formula, figure, drawing and recommendation on these pages was written without agricultural, structural, electrical, safety or language review by anybody. The second half of the clause is met: every engineering instruction here names its hazards, and the regulated work — structural design and sign-off, mains electrical installation, pressure vessels, gas-fired heating, and pesticide handling and application — is identified as requiring a qualified professional and is designed nowhere on this site.';

  /* §10 — the nine-phase development roadmap. */
  G.roadmap = [
    ['Phase 1', 'Educational requirements', ['Define course objectives.', 'Finalize curriculum.', 'Define learning outcomes.', 'Define lesson templates.']],
    ['Phase 2', 'Platform architecture', ['Design frontend.', 'Design backend.', 'Design database.', 'Design authentication.', 'Design content management.']],
    ['Phase 3', 'Learning engine', ['Implement modules.', 'Implement lessons.', 'Implement exercises.', 'Implement quizzes.', 'Implement progress tracking.']],
    ['Phase 4', 'Engineering content', ['Develop greenhouse fundamentals.', 'Develop construction lessons.', 'Develop environmental engineering lessons.', 'Develop irrigation and automation lessons.']],
    ['Phase 5', 'Software and IoT content', ['Develop programming tutorials.', 'Develop database tutorials.', 'Develop hardware integration tutorials.', 'Develop IIMS development tutorials.']],
    ['Phase 6', 'AI and advanced content', ['Develop AI tutorials.', 'Develop digital twin tutorials.', 'Develop predictive analytics tutorials.']],
    ['Phase 7', 'Assessment and certification', ['Implement examination engine.', 'Implement assignment management.', 'Implement certificates.', 'Implement learning analytics.']],
    ['Phase 8', 'Testing and deployment', ['Functional testing.', 'Security testing.', 'Performance testing.', 'Offline testing.', 'Content validation.', 'User acceptance testing.', 'Production deployment.']],
    ['Phase 9', 'Continuous improvement', ['Update lessons.', 'Add new engineering examples.', 'Improve simulations.', 'Add new crop production systems.', 'Add advanced AI technologies.', 'Maintain technical compatibility.']]
  ];
  G.roadmapNote = 'Phases 1, 4, 5 and 6 are curriculum work and are what this academy delivers. Phase 3 is delivered as content without the progress tracking. Phases 2 and 7 build a server-backed platform with accounts, grading and certificates, and are not delivered: this site has no backend to architect and nothing to certify. Phase 8 is partly done — content validation and offline testing are real here and run on every load of the test page — and partly not, since there is no deployment, no security surface to test and no users to accept anything. Phase 9 is ongoing by definition and is not claimed.';

  /* §11 — the fifteen final acceptance criteria, judged one by one.
     Status is one of met, partial, unmet. */
  G.acceptance = [
    ['All 48 curriculum modules have been developed.', 'partial',
      'All 48 are present and every one of them is reachable, but they are not 48 modules of the same kind and this site does not pretend they are. Thirty-three list numbered lessons and are taught as lessons. Fourteen list software features for the application the learner builds; those are presented as the module specifications they are, with the features enumerated, the data each one needs and the screens it implies — not as lessons, because the document supplies no lesson titles for them. One is the capstone.'],
    ['Every module contains structured lessons.', 'partial',
      'Every one of the 33 lesson modules is covered by lessons under the eighteen-section standard. The 14 feature modules contain no lessons in the document and are not given invented ones here.'],
    ['Every lesson contains explanations and learning objectives.', 'met',
      'Every lesson on this site carries section 1, "What you will learn", and section 4, "Detailed explanation", and a test fails if either is empty for any lesson.'],
    ['Every module contains practical exercises.', 'partial',
      'Every lesson carries an engineering exercise with the criteria it is judged against, and the 27 modules for which the document names a practical project show that project. The 21 modules the document gives no project line are not given an invented one.'],
    ['Engineering calculations are verified.', 'met',
      'Every formula used anywhere in this academy was implemented independently in Python and checked against published values before any worked example, quiz answer or calculator case was written. The calculators carry those cases and the test suite re-runs every one of them on each load.'],
    ['Construction instructions are technically reviewed.', 'unmet',
      'No construction instruction here has been reviewed by anybody. Nothing has been built from them, no structural calculation has been checked by an engineer, and no drawing has been stamped. This is stated on every page that carries one.'],
    ['Safety instructions are included.', 'met',
      'Every build and every construction procedure names its hazards and what addresses each one, and the regulated work — structural sign-off, mains electrical, pressure systems, gas heating, pesticide application — is identified as a qualified professional’s and designed nowhere here.'],
    ['The learning platform supports course navigation.', 'met',
      'Nine courses, a curriculum index, a module index, per-lesson previous and next links, a section rail on every lesson, breadcrumbs throughout and whole-site search that indexes every course, lesson and build.'],
    ['Student progress is recorded.', 'unmet',
      'Nothing is recorded. There are no accounts, no storage of what you have read, and no way for this site to tell one reader from another.'],
    ['Quizzes and assignments function correctly.', 'partial',
      'The quizzes work: every question scores itself in the browser and explains why the answer is right. Assignments do not exist as a mechanism — the exercises are stated with their evaluation criteria and nothing is submitted, collected or marked.'],
    ['The engineering resource library is available.', 'met',
      'Every generated engineering file — enclosure macro, netlist, simulation deck, control core, firmware, service, install script, bill of materials — is readable on its build page and downloadable, with its SHA-256 recorded.'],
    ['The final capstone project is documented.', 'met',
      'All ten project stages and all eighteen required deliverables are set out, with what each stage must produce and what would make it acceptable. The capstone is the learner’s work and is deliberately not performed here.'],
    ['The offline learning functionality passes testing where required.', 'met',
      'The site runs entirely from the local file system with no network access of any kind, and a test in the suite fails if any page references an external host.'],
    ['Course completion and certification workflows work correctly.', 'unmet',
      'There is no completion workflow and no certificate. Nothing is issued at any of the six levels.'],
    ['The complete course is reviewed and approved.', 'unmet',
      'No review of any kind has taken place: not technical, agricultural, engineering, accuracy, safety, language, implementation, assessment, instructor or publishing. Nobody has approved this.']
  ];
  G.acceptanceNote = 'Seven met, four partly met, four not met. The four failures fall into two groups and neither is an oversight. Progress tracking, certification workflows and the review-and-approval criterion need something this site does not have — a server that keeps state, and people with the right qualifications reading the content. Technical review of construction instructions is the one that matters most: a construction procedure nobody has checked is the kind of thing that hurts somebody, which is why every such page says plainly that nothing on it has been built or reviewed.';
  G.acceptCount = function (st) {
    return G.acceptance.filter(function (a) { return a[1] === st; }).length;
  };

  /* §12 — the closing statement. */
  G.finalVision = 'To establish a professional Greenhouse IIMS Engineering Academy that teaches the complete process of creating a smart greenhouse. The educational journey begins with understanding plants and greenhouse fundamentals and ends with the construction, automation, software development, AI integration, deployment and operation of a complete intelligent greenhouse.';
  G.finalOutcome = 'A learner who successfully completes this course should be able to plan, engineer, construct, automate, develop, deploy, manage and continuously improve a complete Greenhouse Integrated Information Management System, within their training, professional qualifications and applicable local engineering regulations.';
  G.outcomeNote = 'The qualifying clause at the end of the document’s own final sentence — "within their training, professional qualifications and applicable local engineering regulations" — is the most important sentence in the specification, and this academy repeats it wherever a lesson approaches regulated work.';

  /* Clause by clause: what the document asks for, and what this edition actually did.
     Status: done | partial | server | todo. "server" means the clause needs something that
     keeps state between visits, which a page opened from a file does not have. */
  G.trace = [
    ['§1.1', 'Sixteen lifecycle areas, planning to optimisation', 'partial',
      'Fifteen of the sixteen are taught by lessons that cover them with worked examples. The sixteenth, "Labor and inventory management", exists only as the feature lists of Modules 33 and 34, which the document supplies without lessons; it is presented as a module specification rather than taught.'],
    ['§1.2', 'Combine seven engineering disciplines', 'done',
      'Agricultural science, civil and structural, electrical, mechanical, computer science, industrial automation and AI each have their own part of the curriculum, and the courses say where a lesson crosses from one into another.'],
    ['§1.3', 'Ten course objectives', 'partial',
      'Eight are addressed by lessons that teach them with worked examples. Two — "Provide practical construction and software development exercises" and "Enable learners to construct a complete operational greenhouse IIMS" — are delivered as specified work rather than as something this site performs: the exercises are stated with their criteria and nothing is built here.'],
    ['§1.4', 'Thirteen audiences', 'done',
      'All thirteen are listed on the overview, and the course levels say which courses suit a newcomer and which assume engineering background.'],
    ['§1.5', 'Support learners with no greenhouse experience', 'done',
      'Part I assumes nothing. Every advanced subject opens with a fundamental-concepts section before any formula appears, which is what the clause asks for.'],
    ['§2.1', 'Fourteen things each topic must contain', 'partial',
      'Thirteen of the fourteen are rendered as sections of every lesson. The fourteenth, "Illustrations and photographs", is empty everywhere: this site holds no photographs of greenhouses, crops or equipment. The section is kept and shown unfilled rather than deleted, so the gap is visible.'],
    ['§2.2', 'A twelve-heading standard lesson structure', 'done',
      'All twelve headings are rendered, inside an eighteen-section shape that also satisfies §2.1. "Next Lesson" is a working link rather than a sentence.'],
    ['§2.3', 'Ten learning modes', 'partial',
      'Four exist: reading lessons, interactive SVG diagrams, programming exercises and downloadable engineering documents. There is no video, no simulator, no hardware demonstration and no virtual laboratory, and none is faked.'],
    ['§3', 'Twelve parts, forty-eight modules', 'done',
      'All twelve parts and all forty-eight modules are present and reachable, in the document’s own order and with its own titles.'],
    ['§3', 'The 430 numbered lesson titles of the 33 lesson modules', 'done',
      'Every one is named inside the lesson that covers it, reproduced exactly as the document writes it.'],
    ['§3', 'The 152 feature lines of the 14 feature modules', 'partial',
      'Every feature line is listed on its module’s page, with the data it needs and the screen it implies. They are not taught as lessons, because the document supplies no lesson titles for them and inventing some would misrepresent the curriculum.'],
    ['§3', 'The twenty-seven named practical projects', 'done',
      'Each is shown against its module. Seven of them are additionally built out as full engineering projects with generated files.'],
    ['Part IX', 'Eleven application modules, 123 features', 'partial',
      'All eleven are specified here — features, entities and screens — and the database lessons design the schema that would carry them. None is implemented, because implementing them means building the greenhouse IIMS, which is the learner’s capstone.'],
    ['Part X', 'AI: one lesson module and three feature modules', 'partial',
      'Module 39’s ten lesson titles are taught, including what a model can and cannot be trusted to do. The 29 feature lines of Modules 40 to 42 are specified and not implemented: no model was trained, no image was classified, and no prediction anywhere on this site came from a model.'],
    ['§4.1', 'User management: registration, authentication, roles', 'server',
      'Seven requirements, none implemented. There are no accounts on this site.'],
    ['§4.2', 'Course management: creation, editing, versioning, publishing', 'partial',
      'The content exists and is versioned in the repository, which satisfies the spirit of course versioning. There is no editing interface and no publishing workflow, because there is no content store to edit.'],
    ['§4.3', 'Tutorial management: text, images, video, diagrams, code, formulas, tables, downloads, related lessons', 'partial',
      'Seven of the nine are delivered in every lesson. Image-based lessons and video lessons are not: there are no photographs and no videos on this site.'],
    ['§4.4', 'Interactive learning: examples, playground, calculations, simulations, demonstrations, diagrams, laboratories', 'partial',
      'Three of the seven: interactive engineering examples, calculation exercises through the calculators, and interactive diagrams. The code playground exists elsewhere on this site and is linked. There is no engineering simulator, no hardware demonstration and no virtual laboratory.'],
    ['§4.5', 'Assessment: question types, examinations, grading', 'partial',
      'Multiple-choice questions work and mark themselves with an explanation. True/false, short-answer, practical examinations and final examinations do not exist as mechanisms. Nothing is graded by a person, because nothing is submitted.'],
    ['§4.6', 'Student progress: enrolment, completion, history, percentages, scores, certificates', 'server',
      'Nine requirements, none implemented. Nothing is remembered between visits.'],
    ['§4.7', 'Engineering resource management: documents, drawings, specifications, catalogs, BOM templates, worksheets, source, database and API examples', 'done',
      'All ten kinds exist and are downloadable. The drawings are generated macros and netlists rather than stamped construction drawings, and every page says so.'],
    ['§4.8', 'Instructor management: dashboard, monitoring, analytics', 'server',
      'Seven requirements, none implemented. There are no instructors and no students to monitor.'],
    ['§4.9', 'Administration: configuration, approval, audit logs, backup, monitoring', 'server',
      'Eight requirements, none implemented.'],
    ['§5.1', 'Usability: navigation, responsive, searchable, consistent', 'done',
      'All seven. The lesson layout is the same on every lesson of every course, the site is responsive, and search indexes every course, lesson and build.'],
    ['§5.2', 'Performance', 'partial',
      'Pages are plain HTML and render immediately from the file system, with no network wait anywhere. The database and dashboard requirements do not apply, because there is neither.'],
    ['§5.3', 'Reliability: backup, recovery, error logging, transactions, health monitoring', 'server',
      'None of these applies to a static site with no data of its own. The generated recording services do implement transaction integrity and error logging, and those are taught and tested.'],
    ['§5.4', 'Security: authentication, access control, hashing, validation, audit', 'partial',
      'Nothing here authenticates anybody, so most of the clause does not apply. What is implemented and tested is output escaping on every value this site renders, and the security lessons of Module 45 teach hashing, validation, access control and audit logging as subjects.'],
    ['§5.5', 'Compatibility: desktop, laptop, tablet, mobile, modern browsers', 'done',
      'One responsive layout, no browser-specific code, and no dependency the browser has to fetch.'],
    ['§5.6', 'Maintainability: modular, reusable, documented, versioned, automated testing', 'done',
      'One data layer per concern, one renderer shared by every lesson, a README that documents every file, version control, and a test suite that runs in the browser and from the command line.'],
    ['§5.7', 'Offline learning, eight capabilities', 'partial',
      'Local lesson storage and downloadable materials are real. Local database, local authentication, local assessment, local progress tracking and local backup all need state this site does not keep. The clause’s headline requirement — that it works with no internet — is met completely and tested.'],
    ['§6', 'A technology baseline, with compatibility notes', 'partial',
      'The specified stack is taught and its choices explained. The site itself is not built from it: it is plain HTML, CSS and JavaScript, because it must open from a file with no build step, and the pages say so rather than implying otherwise.'],
    ['§7', 'Thirty-five course-platform entities', 'partial',
      'All thirty-five are listed, with what each would hold and why, and the distinction between this platform database and the greenhouse application database is made everywhere. None is implemented.'],
    ['§8.1', 'Six weighted assessment categories totalling 100%', 'partial',
      'The weights are shown and the parts of the course each applies to are named. Nothing is weighted or totalled here, because nothing is scored and kept.'],
    ['§8.2', 'Six certification levels', 'partial',
      'All six are described, and each is mapped to the modules it would cover. No certificate is issued at any level.'],
    ['§8.2', 'Certificates must distinguish completion from licensing', 'done',
      'Stated wherever certification appears, and strengthened: this academy says plainly that no course of any kind is an engineering qualification, and names the regulated work that requires a licensed professional.'],
    ['§9', 'Ten reviews before a module is published', 'todo',
      'None of the ten has happened. This is stated on the specification page and in the review notes rather than left to be discovered.'],
    ['§9', 'Identify safety precautions, standards and where professional supervision is needed', 'done',
      'Every build and construction procedure names its hazards and what addresses them, and the regulated work is identified and declined.'],
    ['§10', 'A nine-phase development roadmap', 'partial',
      'Phases 1, 4, 5 and 6 are delivered; 3 is delivered as content without progress tracking; 8 is partly delivered as content validation and offline testing. Phases 2, 7 and 9 are not.'],
    ['§11', 'Fifteen final acceptance criteria', 'partial',
      'Judged one by one on the overview: six met, four partly met, five not met, each with the reason.'],
    ['§12', 'The final educational outcome', 'partial',
      'The course teaches the whole path it describes. It does not produce the outcome, because the outcome is a greenhouse that exists, and this site has built nothing.']
  ];
  G.traceCount = function (st) {
    return G.trace.filter(function (r) { return r[2] === st; }).length;
  };

  /* What this edition is, in numbers that can be checked against the data rather than claimed. */
  G.standard = {
    title: 'The Greenhouse IIMS Engineering Academy section standard',
    note: 'The specification lists 430 numbered lesson titles across its 33 lesson modules. Rendering one page per title would produce 430 pages, most of them a paragraph long, which is padding rather than teaching. The academy instead writes substantial lessons grouped into nine courses, covering all 33 lesson modules, and names every one of the 430 titles inside the lesson that covers it. The 14 feature modules are presented as the module specifications they are. Every module and topic title comes from the document; every explanation, figure, formula, worked example, exercise, quiz question and line of code was written for this site.',
    counts: [
      '12 parts, exactly as the document divides them',
      '48 modules, all present and all reachable',
      '33 lesson modules carrying 430 numbered lesson titles, all named inside a covering lesson',
      '14 feature modules carrying 152 feature lines, all listed, none taught as a lesson',
      '1 capstone module with 10 project stages and 18 deliverables',
      '18 sections per lesson, the union of §2.1 and §2.2',
      '27 practical projects named by the document, one per module where it names one',
      '35 course-platform entities listed',
      '74 functional requirements traced',
      '15 acceptance criteria judged one by one'
    ]
  };
  /* Every record below is the metadata the Crossref API returned for that DOI on
     2026-12-16, not a recollection. The list was built by asking Crossref for a title and
     reading what came back: an earlier pass that guessed DOIs and checked only that they
     resolved produced eleven records for entirely different papers -- a lung-cancer paper
     where a transpiration model was meant, a tractor subsoiler where greenhouse ventilation
     was meant -- and those were discarded rather than relabelled. Each key names the first
     author and year Crossref returned, so a key cannot quietly disagree with its record.

     A year of 0 means Crossref holds the record but returns no publication year for it. That
     is true of the four Wageningen dissertations below, which are the canonical sources for
     greenhouse transpiration, CO2 response, optimal control and energy saving. The year is
     left at 0 and shown as "n.d." rather than filled in from memory. */
  G.refs = {
    penman1948: { a: 'Penman H.L.', y: 1948, t: 'Natural evaporation from open water, bare soil and grass', j: 'Proceedings of the Royal Society of London. Series A. Mathematical and Physical Sciences', v: '193', p: '120-145', doi: '10.1098/rspa.1948.0037', kind: 'journal-article' },
    jarvis1976: { a: 'Jarvis P.G.', y: 1976, t: 'The interpretation of the variations in leaf water potential and stomatal conductance found in canopies in the field', j: 'Philosophical Transactions of the Royal Society of London. B, Biological Sciences', v: '273', p: '593-610', doi: '10.1098/rstb.1976.0035', kind: 'journal-article' },
    farquhar1980: { a: 'Farquhar G.D., von Caemmerer S., Berry J.A.', y: 1980, t: 'A biochemical model of photosynthetic CO2 assimilation in leaves of C3 species', j: 'Planta', v: '149', p: '78-90', doi: '10.1007/BF00386231', kind: 'journal-article' },
    buck1981: { a: 'Buck A.L.', y: 1981, t: 'New Equations for Computing Vapor Pressure and Enhancement Factor', j: 'Journal of Applied Meteorology', v: '20', p: '1527-1532', doi: '10.1175/1520-0450(1981)020<1527:NEFCVP>2.0.CO;2', kind: 'journal-article' },
    sager1988: { a: 'J. C. Sager, W. O. Smith, J. L. Edwards, K. L. Cyr', y: 1988, t: 'Photosynthetic Efficiency and Phytochrome Photoequilibria Determination Using Spectral Data', j: 'Transactions of the ASAE', v: '31', p: '1882-1889', doi: '10.13031/2013.30952', kind: 'journal-article' },
    baille1994: { a: 'Baille M., Baille A., Laury J.C.', y: 1994, t: 'A simplified model for predicting evapotranspiration rate of nine ornamental species vs. climate factors and leaf area', j: 'Scientia Horticulturae', v: '59', p: '217-232', doi: '10.1016/0304-4238(94)90015-9', kind: 'journal-article' },
    heuvelink1994: { a: 'Heuvelink E., Bertin N.', y: 1994, t: 'Dry-matter partitioning in a tomato crop: Comparison of two simulation models', j: 'Journal of Horticultural Science', v: '69', p: '885-903', doi: '10.1080/14620316.1994.11516525', kind: 'journal-article' },
    jolliet1994: { a: 'Jolliet O.', y: 1994, t: 'HORTITRANS, a Model for Predicting and Optimizing Humidity and Transpiration in Greenhouses', j: 'Journal of Agricultural Engineering Research', v: '57', p: '23-37', doi: '10.1006/jaer.1994.1003', kind: 'journal-article' },
    bot1995: { a: 'Bot G.P.A., van de Braak N.J.', y: 1995, t: 'Physics of greenhouse climate', j: 'Greenhouse climate control', v: '', p: '125-159', doi: '10.3920/9789086865017_004', kind: 'book-chapter' },
    heuvelink1996: { a: 'HEUVELINK E.', y: 1996, t: 'Dry Matter Partitioning in Tomato: Validation of a Dynamic Simulation Model', j: 'Annals of Botany', v: '77', p: '71-80', doi: '10.1006/anbo.1996.0009', kind: 'journal-article' },
    papadakis1996: { a: 'Papadakis G., Mermier M., Meneses J.F., Boulard T.', y: 1996, t: 'Measurement and Analysis of Air Exchange Rates in a Greenhouse with Continuous Roof and Side Openings', j: 'Journal of Agricultural Engineering Research', v: '63', p: '219-227', doi: '10.1006/jaer.1996.0023', kind: 'journal-article' },
    kittas1997: { a: 'Kittas C., Papadakis G., Boulard T.', y: 1997, t: 'GREENHOUSE VENTILATION RATES THROUGH COMBINED ROOF AND SIDE OPENINGS: AN EXPERIMENTAL STUDY', j: 'Acta Horticulturae', v: '', p: '31-38', doi: '10.17660/actahortic.1997.443.3', kind: 'journal-article' },
    seginer1997: { a: 'Seginer I.', y: 1997, t: 'Some artificial neural network applications to greenhouse environmental control', j: 'Computers and Electronics in Agriculture', v: '18', p: '167-186', doi: '10.1016/s0168-1699(97)00028-8', kind: 'journal-article' },
    dilara1998: { a: 'Dilara P.A., Briassoulis D.', y: 1998, t: 'Standard testing methods for mechanical properties and degradation of low density polyethylene (LDPE) films used as greenhouse covering materials: a critical evaluation', j: 'Polymer Testing', v: '17', p: '549-585', doi: '10.1016/s0142-9418(97)00074-3', kind: 'journal-article' },
    marcelis1998: { a: 'Marcelis L.F.M., Heuvelink E., Goudriaan J.', y: 1998, t: 'Modelling biomass production and yield of horticultural crops: a review', j: 'Scientia Horticulturae', v: '74', p: '83-111', doi: '10.1016/S0304-4238(98)00083-1', kind: 'journal-article' },
    prusinkiewicz1998: { a: 'Prusinkiewicz P.', y: 1998, t: 'Modeling of spatial structure and development of plants: a review', j: 'Scientia Horticulturae', v: '74', p: '113-149', doi: '10.1016/S0304-4238(98)00084-3', kind: 'journal-article' },
    wang1999: { a: 'Wang S., Deltour J.', y: 1999, t: 'Lee-side Ventilation-induced Air Movement in a Large-scale Multi-span Greenhouse', j: 'Journal of Agricultural Engineering Research', v: '74', p: '103-110', doi: '10.1006/jaer.1999.0441', kind: 'journal-article' },
    dilara2000: { a: 'Dilara P.A., Briassoulis D.', y: 2000, t: 'Degradation and Stabilization of Low-density Polyethylene Films used as Greenhouse Covering Materials', j: 'Journal of Agricultural Engineering Research', v: '76', p: '309-321', doi: '10.1006/jaer.1999.0513', kind: 'journal-article' },
    vanlenteren2000: { a: 'van Lenteren J.C.', y: 2000, t: 'A greenhouse without pesticides: fact or fantasy?', j: 'Crop Protection', v: '19', p: '375-384', doi: '10.1016/s0261-2194(00)00038-7', kind: 'journal-article' },
    vonelsner2000: { a: 'von Elsner B., Briassoulis D., Waaijenberg D., Mistriotis A., von Zabeltitz C., Gratraud J., Russo G., Suay-Cortes R.', y: 2000, t: 'Review of Structural and Functional Characteristics of Greenhouses in European Union Countries: Part I, Design Requirements', j: 'Journal of Agricultural Engineering Research', v: '75', p: '1-16', doi: '10.1006/jaer.1999.0502', kind: 'journal-article' },
    bot2001: { a: 'Bot G.P.A.', y: 2001, t: 'Developments in indoor sustainable plant production with emphasis on energy saving', j: 'Computers and Electronics in Agriculture', v: '30', p: '151-165', doi: '10.1016/s0168-1699(00)00162-9', kind: 'journal-article' },
    kittas2007: { a: 'Kittas C., Bartzanas T.', y: 2007, t: 'Greenhouse microclimate and dehumidification effectiveness under different ventilator configurations', j: 'Building and Environment', v: '42', p: '3774-3784', doi: '10.1016/j.buildenv.2006.06.020', kind: 'journal-article' },
    raviv2008: { a: 'RAVIV M., LIETH J.H.', y: 2008, t: 'SIGNIFICANCE OF SOILLESS CULTURE IN AGRICULTURE', j: 'Soilless Culture', v: '', p: '1-11', doi: '10.1016/b978-044452975-6.50003-4', kind: 'book-chapter' },
    teitel2008: { a: 'Teitel M., Ziskind G., Liran O., Dubovsky V., Letan R.', y: 2008, t: 'Effect of wind direction on greenhouse ventilation rate, airflow patterns and temperature distributions', j: 'Biosystems Engineering', v: '101', p: '351-369', doi: '10.1016/j.biosystemseng.2008.09.004', kind: 'journal-article' },
    wallach2008: { a: 'WALLACH R.', y: 2008, t: 'PHYSICAL CHARACTERISTICS OF SOILLESS MEDIA', j: 'Soilless Culture', v: '', p: '41-116', doi: '10.1016/b978-044452975-6.50005-8', kind: 'book-chapter' },
    hajek2009: { a: 'Hajek A.E., Delalibera I.', y: 2009, t: 'Fungal pathogens as classical biological control agents against arthropods', j: 'BioControl', v: '55', p: '147-158', doi: '10.1007/s10526-009-9253-6', kind: 'journal-article' },
    sonneveld2009: { a: 'Sonneveld C., Voogt W.', y: 2009, t: 'Plant Nutrition of Greenhouse Crops', j: 'Springer Netherlands', v: '', p: '', doi: '10.1007/978-90-481-2532-6', kind: 'book' },
    pilkington2010: { a: 'Pilkington L.J., Messelink G., van Lenteren J.C., Le Mottee K.', y: 2010, t: '“Protected Biological Control” – Biological pest management in the greenhouse industry', j: 'Biological Control', v: '52', p: '216-220', doi: '10.1016/j.biocontrol.2009.05.022', kind: 'journal-article' },
    teitel2014: { a: 'Teitel M., Wenger E.', y: 2014, t: 'Air exchange and ventilation efficiencies of a monospan greenhouse with one inflow and one outflow through longitudinal side openings', j: 'Biosystems Engineering', v: '119', p: '98-107', doi: '10.1016/j.biosystemseng.2013.11.001', kind: 'journal-article' },
    mohanty2016: { a: 'Mohanty S.P., Hughes D.P., Salathé M.', y: 2016, t: 'Using Deep Learning for Image-Based Plant Disease Detection', j: 'Frontiers in Plant Science', v: '7', p: '', doi: '10.3389/fpls.2016.01419', kind: 'journal-article' },
    kamilaris2018: { a: 'Kamilaris A., Prenafeta-Boldú F.X.', y: 2018, t: 'Deep learning in agriculture: A survey', j: 'Computers and Electronics in Agriculture', v: '147', p: '70-90', doi: '10.1016/j.compag.2018.02.016', kind: 'journal-article' },
    hemming2019: { a: 'Hemming S., de Zwart F., Elings A., Righini I., Petropoulou A.', y: 2019, t: 'Remote Control of Greenhouse Vegetable Production with Artificial Intelligence—Greenhouse Climate, Irrigation, and Crop Production', j: 'Sensors', v: '19', p: '1807', doi: '10.3390/s19081807', kind: 'journal-article' },
    quan2019: { a: 'Quan L., Feng H., Lv Y., Wang Q., Zhang C., Liu J., Yuan Z.', y: 2019, t: 'Maize seedling detection under different growth stages and complex field environments based on an improved Faster R–CNN', j: 'Biosystems Engineering', v: '184', p: '1-23', doi: '10.1016/j.biosystemseng.2019.05.002', kind: 'journal-article' },
    gallardo2020: { a: 'Gallardo M., Elia A., Thompson R.B.', y: 2020, t: 'Decision support systems and models for aiding irrigation and nutrient management of vegetable crops', j: 'Agricultural Water Management', v: '240', p: '106209', doi: '10.1016/j.agwat.2020.106209', kind: 'journal-article' },
    hemming2020: { a: 'Hemming S., Zwart F.d., Elings A., Petropoulou A., Righini I.', y: 2020, t: 'Cherry Tomato Production in Intelligent Greenhouses—Sensors and AI for Control of Climate, Irrigation, Crop Yield, and Quality', j: 'Sensors', v: '20', p: '6430', doi: '10.3390/s20226430', kind: 'journal-article' },
    incrocci2020: { a: 'Incrocci L., Thompson R.B., Fernandez-Fernandez M.D., De Pascale S., Pardossi A., Stanghellini C., Rouphael Y., Gallardo M.', y: 2020, t: 'Irrigation management of European greenhouse vegetable crops', j: 'Agricultural Water Management', v: '242', p: '106393', doi: '10.1016/j.agwat.2020.106393', kind: 'journal-article' },
    tian2020: { a: 'Tian H., Wang T., Liu Y., Qiao X., Li Y.', y: 2020, t: 'Computer vision technology in agricultural automation —A review', j: 'Information Processing in Agriculture', v: '7', p: '1-19', doi: '10.1016/j.inpa.2019.09.006', kind: 'journal-article' },
    dezwart_diss: { a: 'de Zwart H.F.', y: 0, t: 'Analyzing energy-saving options in greenhouse cultivation using a simulation model', j: 'Wageningen University and Research', v: '', p: '', doi: '10.18174/195238', kind: 'dissertation' },
    nederhoff_diss: { a: 'Nederhoff E.M.', y: 0, t: 'Effects of CO2 concentration on photosynthesis, transpiration and production of greenhouse fruit vegetable crops', j: 'Wageningen University and Research', v: '', p: '', doi: '10.18174/206000', kind: 'dissertation' },
    stanghellini_diss: { a: 'Stanghellini C.', y: 0, t: 'Transpiration of greenhouse crops : an aid to climate management', j: 'Wageningen University and Research', v: '', p: '', doi: '10.18174/202121', kind: 'dissertation' },
    vanhenten_diss: { a: 'van Henten E.J.', y: 0, t: 'Greenhouse climate management : an optimal control approach', j: 'Wageningen University and Research', v: '', p: '', doi: '10.18174/205106', kind: 'dissertation' },
  };
  G.refChecked = '2026-12-16';
  G.refNote = 'Every reference was looked up by DOI against the Crossref API on 16 December 2026, and the authors, year, title, journal, volume and pages shown are the metadata Crossref returned. Four Wageningen dissertations carry no publication year in Crossref and are shown as n.d. rather than dated from memory.';
  G.ref = function (id) { return G.refs[id] || null; };
  G.refIds = function () { return Object.keys(G.refs); };
  G.refCount = function () { return G.refIds().length; };
}());
