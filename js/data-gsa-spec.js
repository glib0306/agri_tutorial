/* AgroRobot Academy — GrainStorage Academy: the specification itself.
   Requirement numbers, requirement wording, table and column names, route names, workflow states,
   phase names and acceptance items keep the wording of the GSA specification v1.0. The notes on what
   this static edition does about each one, and every explanation, are written for this site. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.gsa = AR.gsa || {});

  /* ---------------------------------------------------------------- overview */
  G.project = {
    name: 'GrainStorage Academy', abbr: 'GSA', type: 'Educational tutorial website',
    model: 'W3Schools-inspired', audience: 'All audiences', language: 'English',
    deployment: 'Fully offline / local network',
    stack: [['Frontend', 'Next.js + TypeScript'], ['UI framework', 'Material UI'], ['Backend', 'Node.js LTS + Express'],
      ['Database', 'MySQL 8.4 LTS'], ['Content', 'Markdown / MDX'], ['Calculators', 'TypeScript / JavaScript'],
      ['Diagrams', 'SVG / Mermaid'], ['Math rendering', 'KaTeX'], ['Validation', 'Zod'], ['API documentation', 'OpenAPI'],
      ['Charts', 'Chart.js'], ['Testing', 'Vitest / Playwright'], ['Reverse proxy', 'Nginx'], ['Deployment', 'Docker Compose or native local installation']],
    purpose: 'Teach grain storage science, preservation methods, mechanical construction, electronics, automation, software development and practical engineering projects, with clear tutorial navigation and lesson structure.',
    notProduct: ['A warehouse ERP', 'A grain trading system', 'A live industrial control system'],
    objectives: ['Teach grain storage from beginner to advanced level.', 'Explain the scientific principles behind preservation methods.',
      'Provide practical construction and installation instructions.', 'Teach mechanical, electrical and software engineering relevant to grain storage.',
      'Provide interactive engineering calculators.', 'Provide diagrams, code examples, quizzes and practical exercises.',
      'Provide downloadable learning resources.', 'Support local/offline learning in farms, schools and institutions.',
      'Allow authorized editors to create and maintain content.', 'Ensure technical and safety accuracy through review workflows.'],
    audiences: ['Beginners', 'Farmers', 'Agricultural technicians', 'Agricultural engineers', 'Mechanical engineers', 'Electrical engineers',
      'Software developers', 'University students', 'Teachers and researchers', 'Grain storage professionals'],
    outOfScope: ['Commercial grain trading', 'Financial accounting', 'Warehouse ERP', 'Live industrial equipment control',
      'Cloud-based learning services', 'Online payment processing', 'Mandatory cloud authentication', 'External AI API dependencies'],
    principle: 'GrainStorage Academy must teach not only what a grain storage method is, but also why it works, how to calculate it, how to construct it safely, how to test it, and how to maintain it.',
    here: 'This edition is the tutorial website the specification describes, rebuilt as a static offline site: no Next.js server, no Express API and no MySQL. Everything a reader does — browse, search, calculate, take a quiz, download a generated engineering file — happens in the browser from a folder of files. Everything an editor or administrator would do needs the server edition, and the traceability table says so requirement by requirement.'
  };

  /* ---------------------------------------------------------------- SRS */
  function R(id, title, text, status, here) { return { id: id, title: title, text: text, status: status, here: here }; }
  G.fr = [
    R('FR-001', 'Home Page', 'The homepage shall display the project introduction, course categories, featured tutorials, popular engineering topics, recently updated lessons and local search.', 'partial',
      'The academy page carries the introduction, all 15 courses, the projects and the search entry point. "Recently updated" needs editing history, which only the server edition has.'),
    R('FR-002', 'Course Navigation', 'Users shall browse all courses, view course descriptions, view modules, select lessons and navigate between lessons.', 'done',
      'Course list, course pages, module lists, lesson pages and previous/next navigation are all here.'),
    R('FR-003', 'Lesson Viewer', 'Each lesson shall support title and summary, learning objectives, introduction, scientific explanations, images and diagrams, tables, mathematical equations, code examples, step-by-step instructions, safety warnings, knowledge checks, related lessons and technical references.', 'done',
      'Every lesson is rendered under the 19-section authoring standard of specification §9, with the sections that do not apply to a given lesson marked as such rather than padded.'),
    R('FR-004', 'Local Search', 'Search shall cover course titles, module titles, lesson titles, lesson content, keywords and technical terminology, and shall function without internet connectivity.', 'done',
      'Courses, lessons and projects are in the site-wide search index, which runs entirely in the browser.'),
    R('FR-005', 'Interactive Calculators', 'The initial calculator library shall include twelve named calculators, each showing units, assumptions, formulas, input validation and limitations, and shall not silently assume missing design parameters.', 'done',
      'Eighteen are implemented in js/calc.js in the group "GrainStorage (GSA)" — the twelve calculation areas the specification names, plus six more the lessons needed — each with units, validation, worked steps, stated assumptions and a reference case checked by the test suite.'),
    R('FR-006', 'Code Examples', 'The system shall display examples in JavaScript, TypeScript, Python, SQL, C++ and Arduino/C++. Code execution shall be disabled by default.', 'partial',
      'The project pages carry generated C++ (the control core and the ESP32 sketch), Python (the logging service), SQL (the schema inside that service) and shell. There is no TypeScript and no JavaScript example, because nothing in these projects is written in either. Nothing executes: code is displayed, copied or downloaded only.'),
    R('FR-007', 'Engineering Drawings', 'The system shall support SVG, PNG, JPEG, PDF and locally stored diagram resources, including mechanical drawings, electrical block diagrams and assembly illustrations.', 'partial',
      'Inline SVG diagrams and generated text drawings (architecture, netlist, enclosure macro) are here. No photographs or PDF manuals are shipped, because none of these stores has been built on this site.'),
    R('FR-008', 'Quiz Engine', 'The system shall support multiple-choice, true/false and numerical questions; explanations; score calculation; and optional retakes.', 'partial',
      'Multiple-choice questions with explanations are in every lesson and are checked in the browser. Scoring, retakes and stored results need the server edition.'),
    R('FR-009', 'Download Center', 'Users shall access locally stored PDF manuals, drawings, BOM documents, code samples, reference sheets and project templates.', 'partial',
      'Every generated engineering file on a project page can be copied or downloaded from the page. No PDFs are shipped.'),
    R('FR-010', 'Responsive Interface', 'The website shall support desktop, laptop, tablet and mobile browsers.', 'done', 'The whole site is responsive and is checked down to 500 px wide.'),
    R('FR-011', 'Offline Operation', 'All required application resources shall be locally hosted. No mandatory external CDN, font, image, cloud API or remote authentication dependency is permitted.', 'done',
      'The site opens by double-clicking index.html with no network at all. The only outbound links anywhere are the DOI links in the reference lists, and nothing on the site needs them.'),
    R('FR-012', 'Content Management', 'Authorized editors shall create and edit courses, modules, lessons, diagrams, references, examples, quizzes and downloadable resources.', 'server',
      'Content here lives in JavaScript data files that a maintainer edits with a text editor. A CMS needs the server edition; the editing model is taught instead.'),
    R('FR-013', 'Content Versioning', 'The system shall retain content versions, revision dates, editors, publication status and revision history.', 'partial',
      'Each lesson carries a revision block with the content version and review status of this edition. Per-lesson version history needs the database.'),
    R('FR-014', 'Local Administration', 'Administrative access shall be restricted to authorized local users.', 'server', 'There is no administrative surface in a static site, so there is nothing to restrict. The requirement is taught in the platform pages.'),
    R('FR-015', 'Technical and Safety Review', 'Engineering lessons shall distinguish educational examples, preliminary calculations, validated specifications and site-specific professional engineering requirements.', 'done',
      'Every worked example states its assumptions and limits; every structural, electrical and fumigation topic names the qualified professional whose work it is; and no figure anywhere on these pages is presented as a validated specification.')
  ];

  G.nfr = [
    ['Performance', ['Homepage target: under 3 seconds on a normal local network.', 'Lesson navigation target: under 2 seconds.', 'Initial search target: under 1 second for the planned content collection.', 'Initial concurrency target: 50 concurrent readers.'],
      'A static page opened from disk has no server round trip at all. Concurrency is whatever the file server or the local disk supports, so the figure does not apply to this edition.'],
    ['Reliability', ['Database backup.', 'Content revision recovery.', 'Application logging.', 'Graceful error handling.'],
      'There is no database to back up: the backup is a copy of the folder. The generated project services implement logging and graceful error handling in the code you can read.'],
    ['Security', ['Role-based access control.', 'Argon2id password hashing.', 'Input validation.', 'Output sanitization.', 'CSRF protection where applicable.', 'Secure session handling.', 'Restricted file uploads.', 'Local network firewall configuration.'],
      'With no accounts, no uploads and no server there is no attack surface of that kind. What does apply is output sanitization: every value rendered on these pages is escaped, and the generated Python services use parameterised SQL.'],
    ['Maintainability', ['Modular architecture.', 'Documented APIs.', 'Reusable UI components.', 'Centralized content schemas.', 'Automated tests.'],
      'Content lives in data files, rendering in separate modules, and the test suite checks the data, the calculators, the generated code and the lesson structure on every run.'],
    ['Accessibility', ['Semantic HTML.', 'Keyboard navigation.', 'Readable contrast.', 'Alternative image text.', 'Accessible forms.', 'Responsive typography.'],
      'Semantic structure, keyboard-navigable controls, a light and a dark theme with checked contrast, and a text-size control in the navbar.'],
    ['Portability', ['Local Windows or Linux server deployment.'], 'A folder of files: any operating system, any browser, with or without a server.'],
    ['Backup', ['Database backups.', 'Content file backups.', 'Uploaded media backups.', 'Full restoration procedures.'],
      'Copy the folder. The restoration procedure is to copy it back, and unlike a database backup you can verify it by opening index.html.']
  ];

  G.roles = [
    ['Public Reader', ['Browse courses and lessons.', 'Search tutorials.', 'Use calculators.', 'View examples.', 'Download resources.'], 'This is the only role this edition has, and it is the one every reader gets.'],
    ['Content Editor', ['Create and edit drafts.', 'Upload assets.', 'Manage references.', 'Submit lessons for review.'], 'A maintainer editing the data files does this work in a text editor, with git as the revision history.'],
    ['Technical Reviewer', ['Review calculations.', 'Verify technical sources.', 'Review safety instructions.'], 'Not performed. No independent technical reviewer has checked this content, and the acceptance table says so.'],
    ['Publisher', ['Approve and publish reviewed lessons.'], 'Not performed: there is no review to approve, so nothing here claims published status.'],
    ['System Administrator', ['Manage users.', 'Configure the application.', 'Manage backups.', 'Maintain security.'], 'Nothing to administer in a static site.']
  ];

  G.acceptance = [
    ['All 15 courses are available.', 'done', 'All fifteen are here, with their course pages and module lists.'],
    ['All planned modules are represented.', 'done', 'Every numbered module in the specification has a lesson page: 145 of them, against the 139 the specification claims — see the review notes.'],
    ['Lessons support rich educational content.', 'done', 'Objectives, principles, tables, formulas with worked examples, procedures, safety notices, quizzes and references, under the 19-section standard.'],
    ['Local search works.', 'done', 'Courses, lessons and projects are indexed in the browser-side search.'],
    ['Calculators pass validated test cases.', 'done', 'All twelve carry reference cases checked by the test suite on every run.'],
    ['Quizzes operate correctly.', 'partial', 'Questions and explanations work in the browser; scoring and retakes need the server edition. 152 questions exist against a target of 750.'],
    ['Content management works.', 'server', 'Editing is by data file and git, not by CMS.'],
    ['Website runs without internet.', 'done', 'It opens from a folder with no network.'],
    ['All mandatory assets are locally hosted.', 'done', 'Fonts, styles, scripts and diagrams are all local; the only external links are DOIs in the reference list.'],
    ['Backup and restoration are tested.', 'partial', 'Copying the folder is the backup, and it has been opened from a copy. There is no database restoration procedure to test.'],
    ['Desktop and mobile layouts work.', 'done', 'Checked at 500 px, 1200 px and 1920 px, in light and dark themes.'],
    ['Engineering content has technical and safety review.', 'todo', 'Safety content has been written carefully and conservatively, but no qualified independent reviewer has signed any of it. This is the criterion this edition does not meet, and it is why nothing here is marked published.']
  ];

  /* ---------------------------------------------------------------- architecture */
  G.sad = {
    objectives: ['Offline operation', 'Modular development', 'Structured tutorial delivery', 'Rich educational content',
      'Interactive calculators', 'Local administration', 'Reliable content storage', 'Future extensibility'],
    chain: ['Local network users', 'Local web browser', 'Nginx reverse proxy', 'Next.js application and Express API',
      'Application services: course, search, content', 'MySQL database', 'Local file storage'],
    hereChain: ['Reader', 'Browser opening index.html from a folder', 'JavaScript data files (courses, projects, specification)',
      'Renderers (lessons, projects, calculators, search)', 'Browser localStorage for reading progress only'],
    frontend: ['Home', 'Course Browser', 'Lesson Viewer', 'Search', 'Calculator Library', 'Quiz Interface', 'Project Library', 'Download Center', 'Administration'],
    components: ['AppHeader', 'MainNavigation', 'CourseSidebar', 'LessonContent', 'LessonNavigation', 'Breadcrumbs', 'CodeExample',
      'ImageViewer', 'DiagramViewer', 'CalculatorPanel', 'QuizPanel', 'ReferenceList', 'SafetyNotice', 'SearchResults', 'Footer'],
    services: [['CourseService', 'Course retrieval, listing and hierarchy.'], ['ModuleService', 'Module management, ordering and lesson associations.'],
      ['LessonService', 'Lesson retrieval, publishing and versioning.'], ['SearchService', 'Local full-text search and filtering.'],
      ['CalculatorService', 'Calculation definitions, input validation and result metadata.'], ['QuizService', 'Quiz retrieval, answer validation and scoring.'],
      ['MediaService', 'Local asset management, validation and metadata.'], ['AdminService', 'Authentication, authorization and content approval.'],
      ['BackupService', 'Database backup, content backup and restoration verification.']],
    pipeline: ['Receive lesson route.', 'Retrieve lesson metadata.', 'Retrieve published content.', 'Validate content format.',
      'Render Markdown and approved components.', 'Display local diagrams and code examples.', 'Load related lessons.', 'Provide previous and next navigation.'],
    pipelineNote: 'The specification adds one rule to that pipeline: untrusted HTML and arbitrary embedded scripts shall not execute. In this edition every value that reaches the page goes through an escaping function, and no lesson content is ever inserted as raw HTML from a data file.',
    offline: ['All JavaScript, CSS, fonts, images, diagrams, documents and content shall be locally available.',
      'The service worker shall cache the public website shell and published tutorial assets.',
      'Administrative changes shall require an active local server connection.'],
    offlineHere: 'No service worker is needed when the whole site is already a local folder. Opening it from a file path is the strictest possible test of the offline requirement, and it is how this edition is developed.',
    security: ['Argon2id password hashing.', 'Role-based access control.', 'Secure HTTP-only session cookies.', 'CSRF protection for session-authenticated mutations.',
      'Content Security Policy.', 'Strict file upload validation.', 'Restricted administrative endpoints.', 'Login rate limiting.', 'Audit logging.', 'Regular local backups.'],
    securityHere: 'Eight of these ten exist to protect accounts and uploads, neither of which this edition has. The two that still apply are output escaping, which is enforced everywhere, and backups, which here means copying the folder.',
    deployment: ['One local server.', 'One MySQL instance.', 'One Next.js application.', 'One Express API service.', 'One Nginx reverse proxy.', 'One local media directory.', 'One backup directory.'],
    deploymentHere: 'This edition deploys by copying a folder onto a USB stick. That is the entire procedure, and it is why it works in a store with no power to spare for a server.'
  };

  /* ---------------------------------------------------------------- database */
  G.db = {
    name: 'grainstorage_academy',
    engine: ['Use MySQL 8.4 LTS, InnoDB and utf8mb4.', 'Enable foreign keys.', 'Index course codes and slugs.', 'Index lesson publication status.',
      'Add appropriate full-text search indexes.', 'Store content revisions.', 'Back up database and media together.'],
    tables: [
      { n: 'courses', k: '6.1', why: 'One row per course, with its code, slug, difficulty, display order and publication status.',
        cols: [['id', 'BIGINT PK AUTO_INCREMENT'], ['course_code', 'VARCHAR(30) NOT NULL UNIQUE'], ['title', 'VARCHAR(255) NOT NULL'], ['slug', 'VARCHAR(255) NOT NULL UNIQUE'],
          ['description', 'TEXT'], ['difficulty', 'VARCHAR(30)'], ['display_order', 'INT NOT NULL DEFAULT 0'], ['thumbnail_path', 'VARCHAR(500)'],
          ['status', "VARCHAR(20) NOT NULL DEFAULT 'draft'"], ['created_at', 'TIMESTAMP'], ['updated_at', 'TIMESTAMP ON UPDATE']] },
      { n: 'modules', k: '6.2', why: 'Modules belong to a course and are unique within it by code and by slug.',
        cols: [['id', 'BIGINT PK'], ['course_id', 'BIGINT NOT NULL FK → courses(id)'], ['module_code', 'VARCHAR(40) NOT NULL'], ['title', 'VARCHAR(255) NOT NULL'],
          ['slug', 'VARCHAR(255) NOT NULL'], ['description', 'TEXT'], ['display_order', 'INT'], ['status', 'VARCHAR(20)'], ['UNIQUE', '(course_id, module_code), (course_id, slug)']] },
      { n: 'lessons', k: '6.3', why: 'The lesson record: identity, content path, difficulty, estimated minutes, publication state and timestamps.',
        cols: [['id', 'BIGINT PK'], ['module_id', 'BIGINT NOT NULL FK → modules(id)'], ['lesson_code', 'VARCHAR(50) NOT NULL UNIQUE'], ['title', 'VARCHAR(255) NOT NULL'],
          ['slug', 'VARCHAR(255) NOT NULL'], ['summary', 'TEXT'], ['content_path', 'VARCHAR(500)'], ['difficulty', 'VARCHAR(30)'],
          ['estimated_minutes', 'INT DEFAULT 10'], ['display_order', 'INT'], ['status', 'VARCHAR(20)'], ['published_at', 'DATETIME NULL'], ['UNIQUE', '(module_id, slug)']] },
      { n: 'lesson_versions', k: '6.4', why: 'Every edit keeps the previous content. This is the table that makes FR-013 real.',
        cols: [['id', 'BIGINT PK'], ['lesson_id', 'BIGINT NOT NULL FK'], ['version_number', 'INT NOT NULL'], ['content', 'LONGTEXT NOT NULL'],
          ['change_summary', 'TEXT'], ['editor_id', 'BIGINT NULL'], ['created_at', 'TIMESTAMP'], ['UNIQUE', '(lesson_id, version_number)']] },
      { n: 'lesson_assets', k: '6.5', why: 'Images and diagrams with alternative text — the accessibility requirement lives in a database column.',
        cols: [['id', 'BIGINT PK'], ['lesson_id', 'BIGINT NOT NULL FK'], ['asset_name', 'VARCHAR(255) NOT NULL'], ['asset_path', 'VARCHAR(500) NOT NULL'],
          ['asset_type', 'VARCHAR(50)'], ['alt_text', 'VARCHAR(500)'], ['description', 'TEXT'], ['display_order', 'INT']] },
      { n: 'lesson_references', k: '6.6', why: 'Bibliographic data stored locally, so the site never depends on an external source being reachable.',
        cols: [['id', 'BIGINT PK'], ['lesson_id', 'BIGINT NOT NULL FK'], ['reference_title', 'VARCHAR(500) NOT NULL'], ['organization', 'VARCHAR(255)'],
          ['source_url', 'VARCHAR(1000)'], ['publication_date', 'DATE NULL'], ['access_date', 'DATE NULL'], ['reference_type', 'VARCHAR(50)'], ['notes', 'TEXT']] },
      { n: 'tags', k: '6.7', why: 'Keyword vocabulary, unique by name and slug.', cols: [['id', 'BIGINT PK'], ['tag_name', 'VARCHAR(100) NOT NULL UNIQUE'], ['slug', 'VARCHAR(120) NOT NULL UNIQUE']] },
      { n: 'lesson_tags', k: '6.8', why: 'The join table: a composite primary key, so a tag cannot be attached twice.',
        cols: [['lesson_id', 'BIGINT NOT NULL FK'], ['tag_id', 'BIGINT NOT NULL FK'], ['PRIMARY KEY', '(lesson_id, tag_id)']] },
      { n: 'calculators', k: '6.9', why: 'Calculator metadata — including assumptions, which FR-005 requires to be shown.',
        cols: [['id', 'BIGINT PK'], ['calculator_code', 'VARCHAR(50) NOT NULL UNIQUE'], ['title', 'VARCHAR(255) NOT NULL'], ['slug', 'VARCHAR(255) NOT NULL UNIQUE'],
          ['description', 'TEXT'], ['formula_description', 'TEXT'], ['implementation_key', 'VARCHAR(100)'], ['assumptions', 'TEXT'], ['status', 'VARCHAR(20)']] },
      { n: 'quizzes', k: '6.10', why: 'One quiz per lesson with a passing score.', cols: [['id', 'BIGINT PK'], ['lesson_id', 'BIGINT NOT NULL FK'], ['title', 'VARCHAR(255) NOT NULL'], ['description', 'TEXT'], ['passing_score', 'DECIMAL(5,2) DEFAULT 70']] },
      { n: 'quiz_questions', k: '6.11', why: 'Question type, text, explanation and points — the explanation column is what turns a quiz into teaching.',
        cols: [['id', 'BIGINT PK'], ['quiz_id', 'BIGINT NOT NULL FK'], ['question_type', 'VARCHAR(30) NOT NULL'], ['question_text', 'TEXT NOT NULL'], ['explanation', 'TEXT'], ['points', 'DECIMAL(6,2)'], ['display_order', 'INT']] },
      { n: 'quiz_options', k: '6.12', why: 'Answer options with a correctness flag.', cols: [['id', 'BIGINT PK'], ['question_id', 'BIGINT NOT NULL FK'], ['option_text', 'TEXT NOT NULL'], ['is_correct', 'BOOLEAN DEFAULT FALSE'], ['display_order', 'INT']] },
      { n: 'administrators', k: '6.13', why: 'Local accounts with a role and a password hash — Argon2id per the security requirements, never the password itself.',
        cols: [['id', 'BIGINT PK'], ['username', 'VARCHAR(100) NOT NULL UNIQUE'], ['password_hash', 'VARCHAR(255) NOT NULL'], ['display_name', 'VARCHAR(255)'], ['role', 'VARCHAR(30) NOT NULL'], ['active', 'BOOLEAN DEFAULT TRUE']] },
      { n: 'audit_logs', k: '6.14', why: 'Who changed what, when, with the details as JSON. An administrative system without this cannot be reviewed.',
        cols: [['id', 'BIGINT PK'], ['administrator_id', 'BIGINT FK'], ['action', 'VARCHAR(100) NOT NULL'], ['entity_type', 'VARCHAR(100)'], ['entity_id', 'BIGINT'], ['details', 'JSON'], ['created_at', 'TIMESTAMP']] },
      { n: 'site_settings', k: '6.15', why: 'Key-value configuration with an update timestamp.', cols: [['setting_key', 'VARCHAR(100) PK'], ['setting_value', 'TEXT'], ['updated_at', 'TIMESTAMP ON UPDATE']] }
    ],
    here: 'None of these tables exists in this edition, because there is no database. They are taught here for two reasons: the schema is a good worked example of content modelling, and the generated project software on the project pages uses the same ideas — one row per reading, never overwritten, with the raw value and the calibration version kept beside the processed value.'
  };

  /* ---------------------------------------------------------------- UI */
  G.ui = {
    concept: ['Header at the top.', 'Main navigation.', 'Course navigation sidebar on the left.', 'Central lesson content.',
      'Optional right-side table of contents.', 'Previous and Next lesson controls.', 'Responsive mobile navigation.'],
    routes: [['/', 'Homepage', 'grainstorage.html'], ['/courses', 'Course list', 'grainstorage.html#t-courses'],
      ['/courses/[slug]', 'Course overview', 'grainstorage.html?c=fundamentals'], ['/courses/[slug]/modules/[module]', 'Module overview', 'Folded into the course page: modules are listed with their lessons'],
      ['/lessons/[slug]', 'Individual lesson', 'grainstorage.html?l=GSA-C01-04'], ['/calculators', 'Calculator library', 'tools.html'],
      ['/calculators/[slug]', 'Individual calculator', 'tools.html#calc-gs-moisture'], ['/projects', 'Practical projects', 'grainstorage.html#t-projects'],
      ['/quizzes/[id]', 'Quiz', 'In the lesson, at section 15'], ['/references', 'Technical references', 'grainstorage.html#t-refs'],
      ['/search', 'Local search', 'search.html'], ['/admin', 'Content administration', 'Not in this edition']],
    reqs: ['Responsive desktop and mobile design.', 'Light and dark themes.', 'Readable engineering typography.', 'Consistent tables.',
      'Mathematical formula rendering.', 'Syntax-highlighted code examples.', 'Downloadable drawings.', 'Accessible navigation.',
      'Lesson progress indicators.', 'Local storage for optional anonymous reading progress.'],
    here: 'Formulas are rendered as readable plain-text expressions with a variable table rather than with KaTeX, because a maths typesetting library is a 300 kB dependency for a site whose whole point is to open from a USB stick. Every other UI requirement is implemented.'
  };

  /* ---------------------------------------------------------------- CMS */
  G.cms = {
    objective: 'Allow authorized editors and administrators to maintain educational content without modifying application source code.',
    managers: [
      ['Course Manager', ['Create courses.', 'Edit courses.', 'Delete draft courses.', 'Change course order.', 'Manage descriptions.', 'Manage images.', 'Publish and unpublish.']],
      ['Module Manager', ['Create modules.', 'Assign modules to courses.', 'Change order.', 'Manage descriptions.', 'Manage publication status.']],
      ['Lesson Editor', ['Markdown editing.', 'Rich text editing.', 'Headings.', 'Lists.', 'Tables.', 'Images.', 'SVG diagrams.', 'Mathematical formulas.', 'Code blocks.', 'Technical warnings.', 'References.', 'Related lessons.']],
      ['Asset Manager', ['File type validation.', 'File size validation.', 'Filename sanitization.', 'Duplicate detection.', 'Local storage.', 'Alternative text.', 'Asset metadata.']],
      ['Quiz Manager', ['Create quizzes.', 'Create questions.', 'Add answer options.', 'Define correct answers.', 'Add explanations.', 'Configure scores.', 'Preview quizzes.']],
      ['Reference Manager', ['Technical manuals.', 'Scientific publications.', 'Government guidance.', 'University extension resources.', 'Manufacturer documentation.', 'Applicable standards.']]
    ],
    assetTypes: ['PNG', 'JPEG', 'WebP', 'SVG', 'PDF', 'TXT', 'MD', 'Approved code files'],
    workflow: ['DRAFT', 'TECHNICAL REVIEW', 'SCIENTIFIC AND SAFETY REVIEW', 'EDITORIAL APPROVAL', 'PUBLISHED', 'REVISION OR ARCHIVE'],
    workflowHere: 'Every lesson on this site is at the first state. It has been written and self-checked; it has not been through technical, scientific, safety or editorial review by anyone else, so none of it is published in the sense this workflow means.',
    versioning: ['Version number.', 'Author.', 'Editor.', 'Date.', 'Change summary.', 'Previous content.', 'Publication status.'],
    quality: ['Title.', 'Description.', 'Learning objectives.', 'Main content.', 'Course and module association.', 'Technical references where applicable.',
      'Alternative text for informative images.', 'Required safety notices.', 'Review approval.'],
    qualityHere: 'Eight of the nine publication conditions are met by every lesson here, and the test suite checks several of them on every run. The ninth — review approval — is not met by any of them.',
    exportItems: ['Markdown export', 'Course export', 'Media export', 'Database backup', 'Content restoration'],
    referenceNote: 'References shall be stored locally as bibliographic information. External source availability shall not be required for website operation. That rule is followed here: every reference carries its full bibliographic record, and the DOI link is a convenience, not a dependency.'
  };

  /* ---------------------------------------------------------------- authoring standard */
  function S(n, title, req, how) { return { n: n, title: title, req: req, how: how }; }
  G.sections = [
    S(1, 'Lesson Information', 'Course, module, lesson ID, title, difficulty, estimated learning time, prerequisites, last reviewed.',
      'Generated from the course and module record. "Last reviewed" states the content date of this edition and that no independent review has taken place.'),
    S(2, 'Learning Objectives', 'State what learners will be able to understand or perform.',
      'Written per lesson where the module needs specific ones, and otherwise derived from the module title and its content so that the objective matches what the lesson actually contains.'),
    S(3, 'Introduction', 'Explain the subject, importance and agricultural applications.', 'The module explanation, which is written for this site and is specific to that module.'),
    S(4, 'Scientific Principles', 'Explain relevant physical, chemical, biological or engineering principles.',
      'The key points for the module, plus the course archetype’s treatment of the principle family it belongs to.'),
    S(5, 'Materials and Equipment', 'Provide a table with item, specification and purpose.',
      'Present where the lesson is about building or operating something. Where a lesson is about a principle, the section says so instead of inventing a parts list.'),
    S(6, 'Engineering Design', 'Explain system architecture, mechanical structure, electrical requirements and operating conditions.',
      'For project-linked lessons this is the generated design from the project page. For others it is the design consequence of the principle.'),
    S(7, 'Construction Drawings', 'Overall arrangement, dimensions, component drawings, assembly diagrams, wiring diagrams. Distinguish conceptual illustrations from validated construction drawings.',
      'Project-linked lessons link to the generated enclosure macro, netlist and wiring table. Every one of them is labelled a conceptual engineering file, never a validated construction drawing — that distinction is required by the specification and is taken seriously here.'),
    S(8, 'Step-by-Step Implementation', 'Each step shall include procedure, required tools, expected result and warnings.',
      'Present where the lesson has a procedure, with all four columns. Lessons without a procedure say so.'),
    S(9, 'Engineering Calculations', 'Formula, variable definitions, units, assumptions, worked example, result and limitations.',
      'Twenty-two lessons carry a formula block with all seven parts, and each links to the calculator that performs it.'),
    S(10, 'Interactive Example', 'A calculator, simulation or code demonstration where appropriate.',
      'The linked calculators, and for project lessons the generated firmware and service code.'),
    S(11, 'Testing and Validation', 'Explain how the learner verifies the result.',
      'The test table where the lesson has one, otherwise the check that tells the learner whether they have understood it.'),
    S(12, 'Troubleshooting', 'Problem, possible cause and corrective action.', 'The troubleshooting table where the lesson has one; the course archetype supplies the general faults of that family.'),
    S(13, 'Safety Requirements', 'Identify hazards and mandatory precautions.',
      'The lesson’s own safety notes plus the hazards of its course family. Twenty-four lessons carry specific safety requirements, and the special review topics are flagged wherever they appear.'),
    S(14, 'Practical Exercise', 'Provide a task learners can complete.', 'Written where the module supports one; otherwise the section says plainly that this lesson has no practical task.'),
    S(15, 'Knowledge Assessment', 'At least five questions with explanations.',
      'Each lesson carries one to three questions with explanations. The specification asks for five and a site total of 750; this edition has 152 and reports the shortfall rather than padding the count.'),
    S(16, 'Summary', 'Summarize important principles.', 'Generated from the module’s key points, so the summary cannot drift from the content above it.'),
    S(17, 'Related Lessons', 'List prerequisite and follow-up lessons.', 'The previous and next modules in the course, the linked project, and the lessons that share a calculator or a reference.'),
    S(18, 'References', 'List credible scientific and engineering sources.',
      'The references cited by that lesson, from a set of 15 whose metadata was checked against Crossref. The specification targets 200; this edition has 15 and says so.'),
    S(19, 'Revision History', 'Version, reviewer, review date and changes.',
      'The content version and date of this edition, with the reviewer field stating honestly that no independent reviewer has signed it.')
  ];
  G.contentRules = ['Cite technical sources.', 'Use consistent units.', 'Explain assumptions.', 'Distinguish example calculations from final designs.',
    'Identify method limitations.', 'Include appropriate safety information.', 'Avoid unsupported performance claims.', 'Require professional review where safety or construction requires it.'];
  G.specialTopics = ['Grain moisture', 'Mycotoxins', 'Hermetic storage', 'Aeration airflow', 'Fan static pressure', 'Structural loading',
    'Electrical installation', 'Confined spaces', 'Dust explosion hazards', 'Fumigation'];
  G.specialTopicNote = 'The specification singles these ten out for special review. Four of them shape what this site will not do: it gives no fumigant doses or application procedures, no silo foundation or structural designs, no mains installation instructions, and no confined-space entry procedure beyond "this needs a permit, testing, ventilation, a harness and an attendant".';
  G.reviewStages = ['Author creates draft.', 'Technical reviewer checks formulas and design.', 'Scientific reviewer checks sources and claims.',
    'Safety reviewer checks hazards and procedures.', 'Editor checks clarity and accessibility.', 'Publisher approves release.'];
  G.criticalSafety = ['Grain engulfment', 'Confined-space entry', 'Grain dust explosion', 'Electrical shock', 'Moving machinery', 'Mold and mycotoxins', 'Fumigant exposure'];
  G.drawingRule = 'Never present an educational illustration as an approved site-specific construction drawing.';

  /* ---------------------------------------------------------------- roadmap */
  G.phases = [
    { n: 1, t: 'Project Foundation', d: '1–2 weeks', items: ['Establish repository.', 'Configure Next.js.', 'Configure TypeScript.', 'Configure Material UI.', 'Configure Node.js and Express.', 'Configure MySQL.', 'Establish environment configuration.', 'Configure testing.'], del: ['Working development environment.', 'Initial application structure.', 'Database connection.', 'Initial homepage.'], here: 'na' },
    { n: 2, t: 'Frontend Development', d: '2–3 weeks', items: ['Develop navigation.', 'Develop homepage.', 'Develop course browser.', 'Develop module viewer.', 'Develop lesson viewer.', 'Develop responsive layout.', 'Develop search interface.', 'Develop themes.'], del: ['Website navigation.', 'Course and lesson browsing.', 'Responsive UI.'], here: 'done' },
    { n: 3, t: 'Backend Development', d: '2–3 weeks', items: ['Develop REST APIs.', 'Develop course services.', 'Develop module services.', 'Develop lesson services.', 'Develop search services.', 'Develop asset services.', 'Develop administration services.', 'Implement authorization.'], del: ['Working backend.', 'Course APIs.', 'Lesson APIs.', 'Administration APIs.'], here: 'na' },
    { n: 4, t: 'Database and Content System', d: '2 weeks', items: ['Create database.', 'Implement schema.', 'Implement content versioning.', 'Implement publication workflow.', 'Implement asset management.', 'Implement references.'], del: ['Operational database.', 'Content management system.'], here: 'na' },
    { n: 5, t: 'Interactive Learning', d: '2–3 weeks', items: ['Develop calculator engine.', 'Implement calculators.', 'Implement quiz engine.', 'Implement code examples.', 'Implement formula rendering.'], del: ['Interactive calculators.', 'Quiz system.', 'Educational examples.'], here: 'done' },
    { n: 6, t: 'Course Content Production', d: '8–16 weeks', items: ['Produce all 15 courses.', 'Create planned modules.', 'Write comprehensive lessons.', 'Produce technical diagrams.', 'Add references and assessments.'], del: ['15 completed courses.', '139 planned modules.', 'Comprehensive lesson library.'], here: 'partial' },
    { n: 7, t: 'Offline Deployment', d: '1–2 weeks', items: ['Configure local server.', 'Configure local database.', 'Configure Nginx.', 'Host assets locally.', 'Implement service worker.', 'Configure local backups.', 'Test network isolation.'], del: ['Fully offline website.', 'Local network access.', 'Tested backup and recovery.'], here: 'done' },
    { n: 8, t: 'Quality Assurance', d: '2–3 weeks', items: ['Functional testing.', 'Responsive testing.', 'Browser compatibility.', 'Security testing.', 'Calculator validation.', 'Technical content review.', 'Safety review.', 'Offline testing.', 'Performance testing.', 'Recovery testing.'], del: ['Tested application.', 'Approved content.', 'Release documentation.'], here: 'partial' },
    { n: 9, t: 'Production Release', d: '—', items: ['Final database migration.', 'Deploy production build.', 'Configure administrator account.', 'Import approved courses.', 'Verify local access.', 'Perform backup.', 'Publish version 1.0.'], del: ['Version 1.0.'], here: 'na' }
  ];
  G.phaseKey = { done: 'Done in this edition', partial: 'Partly done', na: 'Does not apply to a static edition', todo: 'Not done' };

  G.directory = ['apps/web — Next.js application: courses, lessons, calculators, projects, quizzes, search, admin',
    'apps/api — Express service: controllers, services, routes, middleware, repositories, validators, config',
    'packages — shared types, calculator engine, content renderer, validation, UI',
    'content/courses — 15 course content directories, 01-fundamentals to 15-projects',
    'database — migrations, seeds, backups',
    'storage — images, diagrams, pdf, downloads',
    'documentation — SRS, SAD, DATABASE, UI_SPECIFICATION, CMS_SPECIFICATION, AUTHORING_GUIDE, INSTALLATION',
    'deployment — docker, nginx, scripts',
    'tests — integration, e2e, performance'];
  G.directoryHere = 'This edition has no build step and no packages: the equivalent of each directory above is one or more files in js/, which is the trade this site makes everywhere — fewer moving parts, no installation, and the loss of everything that needs a server.';

  /* ---------------------------------------------------------------- baseline */
  G.baseline = [
    ['Courses', '15', '15', 'done'],
    ['Planned modules', '139', '145 numbered modules exist in the curriculum text, and all 145 have lessons', 'done'],
    ['Target lessons', '250–350', '145 — one per module, rather than several short lessons per module', 'partial'],
    ['Calculators', '12', '18 — the lessons needed more calculation areas than the twelve the specification lists', 'done'],
    ['Quiz questions', '750+', '152', 'partial'],
    ['Major practical projects', '7', '7, each with generated engineering files', 'done'],
    ['Engineering diagrams', '100+', 'Generated per project: architecture, wiring, pin and netlist views, plus inline SVG in the courses', 'partial'],
    ['Technical references', '200+', '15, every one with Crossref-checked metadata', 'partial'],
    ['Glossary terms', '300+', 'None as a separate glossary: terms are defined where they are used', 'todo']
  ];
  G.release = ['Complete course navigation.', 'Comprehensive lesson viewer.', 'Local search.', 'Engineering calculators.',
    'Technical diagrams and code examples.', 'Quiz system.', 'Local content administration.', 'Offline asset delivery.',
    'Backup and restoration.', 'Technical and safety review.'];

  /* ---------------------------------------------------------------- references */
  G.refChecked = '2026-12-15';
  function REF(id, a, y, t, j, v, p, doi, cls, ev) { G.refs[id] = { a: a, y: y, t: t, j: j, v: v, p: p, doi: doi, cls: cls, ev: ev }; }
  G.refs = {};
  REF('lawton1965', 'Lawton P.J.', 1965, 'Resistance to air flow of some common seeds', 'Journal of Agricultural Engineering Research', '10', '298–300', '10.1016/0021-8634(65)90073-9', 'Peer-reviewed journal article', 'Primary experimental data on airflow resistance');
  REF('pixton1971', 'Pixton S.W., Warburton S.', 1971, 'Moisture content/relative humidity equilibrium of some cereal grains at different temperatures', 'Journal of Stored Products Research', '6', '283–293', '10.1016/0022-474x(71)90041-5', 'Peer-reviewed journal article', 'Primary equilibrium moisture measurements');
  REF('misra1980', 'Misra M.K., Brooker D.B.', 1980, 'Thin-Layer Drying and Rewetting Equations for Shelled Yellow Corn', 'Transactions of the ASAE', '23', '1254–1260', '10.13031/2013.34756', 'Peer-reviewed journal article', 'Fitted drying and rewetting equations');
  REF('muir1985', 'Muir W.E., Waterer D., Sinha R.N.', 1985, 'Carbon Dioxide as an Early Indicator of Stored Cereal and Oilseed Spoilage', 'Transactions of the ASAE', '28', '1673–1675', '10.13031/2013.32497', 'Peer-reviewed journal article', 'Experimental basis for CO₂ spoilage detection');
  REF('gonzales2009', 'Gonzales H.B., Armstrong P.R., Maghirang R.G.', 2009, 'Simultaneous Monitoring of Stored Grain with Relative Humidity, Temperature, and Carbon Dioxide Sensors', 'Applied Engineering in Agriculture', '25', '595–604', '10.13031/2013.27466', 'Peer-reviewed journal article', 'Sensor-based monitoring study');
  REF('abadia2023', 'Abadía M.B., Castellari C.C., Monterubbianesi M.G., Bartosik R.E.', 2023, 'Respiration rates and microbiological development in yellow-dent maize seeds stored between 12% and 14% moisture content', 'Journal of Stored Products Research', '104', '102209', '10.1016/j.jspr.2023.102209', 'Peer-reviewed journal article', 'Controlled respiration measurements');
  REF('asghar2020', 'Asghar M.A., Ahmed A., Asghar M.A.', 2020, 'Influence of temperature and environmental conditions on aflatoxin contamination in maize collected from different regions of Pakistan during 2016–2019', 'Journal of Stored Products Research', '88', '101637', '10.1016/j.jspr.2020.101637', 'Peer-reviewed journal article', 'Field survey of contamination against conditions');
  REF('xu2022', 'Xu Z., Liang P.', 2022, 'Modified lateral pressure formula of shallow and circular silo considering the elasticities of silo wall and storage materials', 'Scientific Reports', '12', 'article 7069', '10.1038/s41598-022-11305-6', 'Peer-reviewed journal article', 'Theoretical and numerical study of silo wall pressure');
  REF('njoroge2017', 'Njoroge A.W., Mankin R.W., Smith B.W., Baributsa D.', 2017, 'Effects of Hermetic Storage on Adult Sitophilus oryzae L. (Coleoptera: Curculionidae) Acoustic Activity Patterns and Mortality', 'Journal of Economic Entomology', '110', '2707–2715', '10.1093/jee/tox260', 'Peer-reviewed journal article', 'Controlled hermetic storage mortality experiment');
  REF('adams2021', 'Adams B.J., Rosentrater K.A.', 2021, 'Simulating the dynamic influence of temperature variation on allowable storage time of shelled corn', 'Cereal Chemistry', '98', '583–593', '10.1002/cche.10400', 'Peer-reviewed journal article', 'Simulation study built on published deterioration data');
  REF('thompson1972', 'Thompson T.L.', 1972, 'Temporary Storage of High-Moisture Shelled Corn Using Continuous Aeration', 'Transactions of the ASAE', '15', '333–337', '10.13031/2013.37900', 'Peer-reviewed journal article', 'Experimental aeration study and model');
  REF('nelson2011', 'Nelson S.O., Trabelsi S.', 2011, 'Use of grain and seed dielectric properties for moisture measurement', '2011 Proceedings of IEEE Southeastcon', '—', '201–206', '10.1109/secon.2011.5752933', 'Peer-reviewed conference paper', 'Measurement principle and calibration practice');
  REF('treeamnuk2024', 'Treeamnuk T., Pengprakhon T., Treeamnuk K.', 2024, 'Effect of temperature on moisture sorption isotherm characteristics of Thai jasmine paddy (Khao Dawk Mali 105)', 'LWT', '210', '116871', '10.1016/j.lwt.2024.116871', 'Peer-reviewed journal article', 'Measured sorption isotherms at several temperatures');
  REF('simate2025', 'Simate I.N., Mukwangole M., Mukanema M.', 2025, 'Natural Convection Solar Tunnel Dryer for Maize: Design Process, CFD Simulation, Drying, Exergy and Economic Performance', 'Modern Applied Science', '19', 'article 1', '10.5539/mas.v19n1p1', 'Peer-reviewed journal article', 'Design study with simulation and field drying results');
  REF('nrc1981', 'National Research Council (US), Panel on Causes and Prevention of Grain Elevator Explosions', 1981, 'Investigation of Grain Elevator Explosions', 'National Academies Press, Washington DC', '—', '—', '10.17226/18489', 'National research council report', 'Expert panel review of explosion incidents and causes');
  G.ref = function (id) { return G.refs[id] || null; };
  G.refCount = function () { return Object.keys(G.refs).length; };

  /* ---------------------------------------------------------------- traceability and review */
  G.trace = [
    ['§1 Project overview', 'Offline educational tutorial website, not an ERP or a control system', 'done', 'This edition is exactly that, and the project page states what it is not.'],
    ['§2 Objectives', 'Ten teaching objectives and the audience list', 'partial', 'Nine of the ten are met by the content. "Allow authorized editors to maintain content" needs the server edition.'],
    ['§3 Curriculum', '15 courses, 139 planned modules', 'done', 'All 15 courses and all 145 numbered modules have pages; the module count discrepancy is in the review notes.'],
    ['§4.1 Functional requirements', 'FR-001 to FR-015', 'partial', 'Nine fully, four partly, two need the server. The requirement table gives the position for each.'],
    ['§4.2 Non-functional requirements', 'Performance, reliability, security, maintainability, accessibility, portability, backup', 'partial', 'Taught in full; the account- and server-dependent ones do not apply here.'],
    ['§4.3 User roles', 'Five roles', 'partial', 'Public Reader is the only role this edition has.'],
    ['§4.4 Acceptance criteria', 'Twelve criteria', 'partial', 'Nine met, two partly, one not met — technical and safety review.'],
    ['§5 Architecture', 'Stack, modules, services, pipeline, offline, security, deployment', 'partial', 'Taught in full on the platform page, with what this edition does instead at each layer.'],
    ['§6 Database schema', '15 tables', 'partial', 'All 15 are taught with their columns and the reason each exists. None is implemented: there is no database.'],
    ['§7 UI architecture', 'Layout concept, 12 routes, 10 UI requirements', 'done', 'Every route is mapped to where it lives in this edition; nine of ten UI requirements implemented, with KaTeX replaced by plain formula blocks.'],
    ['§8 CMS', 'Six managers, asset types, workflow, versioning, quality controls', 'server', 'Taught; not implemented. Editing is by data file and git.'],
    ['§9 Authoring specification', '19-section lesson structure and the content rules', 'done', 'Every one of the 145 lessons is rendered under all 19 sections, with non-applicable sections declared rather than padded.'],
    ['§10 Calculators', 'Twelve named calculators with units, assumptions and test cases', 'done', 'Eighteen implemented, each with units, stated assumptions, input validation, worked steps and a reference case the test suite checks on every run.'],
    ['§11 Content quality and review', 'Six review stages, seven critical safety topics', 'partial', 'The safety content is written to the rule; the review stages have not been performed by anyone independent.'],
    ['§12 Roadmap', 'Nine phases', 'partial', 'Phases 2, 5 and 7 are done in this edition; 1, 3, 4 and 9 do not apply; 6 and 8 are partly done.'],
    ['§13 Directory', 'Monorepo layout', 'na', 'A static site has no monorepo. The mapping is given on the platform page.'],
    ['§14 Acceptance baseline', 'Nine numeric targets', 'partial', 'Courses, modules, calculators and projects are met; lessons, quiz questions, diagrams, references and glossary are short, and the baseline table gives the real numbers.']
  ];

  G.review = [
    { h: 'The curriculum lists 145 modules; the specification claims 139', x: 'Counting the numbered modules in §3 gives 145: ten, eight, twelve, ten, eight, ten, ten, nine, eight, twelve, ten, ten, eight, ten and ten across the fifteen courses. The targets in §3 and §14 both say 139. This edition builds all 145 numbered modules and reports the difference rather than dropping six to make the figure match.' },
    { h: 'The quiz target is not met, and padding it would have been easy and wrong', x: 'The specification asks for at least five questions per lesson and 750 or more in total. This edition has 152, written where a question tests something real. Generating three more per lesson from templates would have reached the number and taught nothing, so the shortfall is reported in the acceptance baseline instead.' },
    { h: 'Reference target: 15 against 200', x: 'Every reference here has had its metadata checked against Crossref on the date given, and each one is cited by the lessons that rest on it. Reaching 200 honestly means reading 200 papers; listing 200 would mean citing work that was not read. The number stays at 15 and the target is marked short.' },
    { h: 'Three safety topics are deliberately incomplete', x: 'Fumigation is taught as a regulated activity with its hazards and its legal position, and this site gives no doses and no application procedures. Silo foundations and structural design are taught as principles with the explicit statement that a qualified engineer must design them. Mains electrical installation is explained and then handed to a qualified electrician. These are not gaps in the content; they are the content.' },
    { h: 'No construction drawing here is a construction drawing', x: '§9 requires conceptual illustrations to be distinguished from validated construction drawings, and §11 forbids presenting one as the other. Every generated enclosure macro, netlist and wiring table on the project pages is labelled as a conceptual engineering file. None has been built, checked or approved.' },
    { h: 'Lesson count: 145 against a target of 250–350', x: 'The specification expects several lessons per module. This edition writes one substantial lesson per module, covering the module’s whole scope under the 19-section standard. That is a different shape from the target, and it is counted honestly as 145 rather than split artificially to reach 250.' },
    { h: 'The ESP32 firmware has not been compiled', x: 'The build machine has an AVR toolchain and no Xtensa toolchain, so the generated ESP32 sketches could not be compiled here. What was compiled is the portable measurement and control core that each sketch includes, built for AVR with -Wall -Wextra. The Python services were syntax-checked and then actually run against a replay file. The build record on each project page states exactly which of the three happened.' },
    { h: 'Allowable storage time figures are planning tools, not guarantees', x: 'The storage-time calculator and the lessons that use it rest on published relationships for specific grains under controlled conditions. Real stores have gradients, varied history and damaged grain. The calculator states this, and the figure it produces is a fraction of storage life consumed, not a date on which the grain will spoil.' }
  ];
})();
