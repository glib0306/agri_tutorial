/* AgroRobot Academy — the SF-IIMS course specification, as supplied.
   Source: "Smart Farm Integrated Information Management System (SF-IIMS) Professional Master
   Course — Software Requirements Specification", version 1.0, status "Proposed Engineering
   Baseline", supplied 2026-12-16.

   This file records what the document says: its stages, its tutorial structure, its curriculum
   shape, its platform requirements, its quality rules and its deliverables. Section numbers and
   wording are the document's. Every judgement about what this site does or does not implement is
   marked as this site's, and lives in G.trace, G.acceptance and G.review rather than being mixed
   into the record of the document.

   Nothing in this academy has been built, deployed or measured. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.sf = AR.sf || {});

  G.doc = {
    id: 'SF-IIMS-SRS',
    version: '1.0',
    status: 'Proposed Engineering Baseline',
    name: 'Smart Farm Integrated Information Management System',
    abbr: 'SF-IIMS',
    type: 'Professional Master Course — Software Requirements Specification',
    level: 'Beginner to Professional Engineer',
    model: 'W3Schools-Inspired Interactive Tutorial System',
    delivery: 'Web-Based Learning Platform with Offline Learning Support',
    language: 'English',
    supplied: '2026-12-16',
    scope: 'Complete Smart Farm IIMS Development'
  };

  /* §1.2 — the eighteen course objectives, verbatim in substance. */
  G.objectives = [
    'Understand smart agriculture and integrated farm management.',
    'Understand the complete architecture of a Smart Farm IIMS.',
    'Design an agricultural information management system.',
    'Develop enterprise agricultural applications.',
    'Design relational databases for agriculture.',
    'Integrate agricultural IoT hardware.',
    'Develop greenhouse automation systems.',
    'Develop crop and livestock management modules.',
    'Implement GIS and agricultural mapping.',
    'Integrate AI-based agricultural intelligence.',
    'Develop agricultural business management.',
    'Implement farm production planning.',
    'Develop agricultural inventory and warehouse systems.',
    'Integrate agricultural machinery and sensors.',
    'Develop agricultural analytics and reporting.',
    'Implement cybersecurity and data protection.',
    'Deploy a complete local smart farm infrastructure.',
    'Operate and maintain the finished platform.'
  ];

  /* §1.3 — intended audience. */
  G.audience = ['Absolute beginners', 'Agricultural students', 'Agricultural engineers', 'Software developers',
    'IoT engineers', 'Farm managers', 'Greenhouse operators', 'Agricultural entrepreneurs', 'System architects',
    'Researchers', 'Smart agriculture project developers'];

  G.prereq = 'The document requires the course to accommodate learners with no previous programming experience: basic familiarity with computers is enough for the beginner pathway, and programming, mathematics, electronics, databases and engineering concepts are introduced progressively in the advanced modules.';

  /* §2.1 — the twelve learning stages. */
  G.stages = [
    ['Stage 1', 'Agricultural and Smart Farm Fundamentals', 'fundamentals'],
    ['Stage 2', 'Computer and Programming Fundamentals', 'programming'],
    ['Stage 3', 'Software Engineering Fundamentals', 'programming'],
    ['Stage 4', 'Database Engineering', 'data'],
    ['Stage 5', 'Web Application Development', 'web'],
    ['Stage 6', 'Agricultural Management System Development', 'core'],
    ['Stage 7', 'IoT and Hardware Integration', 'iot'],
    ['Stage 8', 'Agricultural Automation', 'iot'],
    ['Stage 9', 'Artificial Intelligence and Data Science', 'ai'],
    ['Stage 10', 'Complete Smart Farm IIMS Integration', 'advanced'],
    ['Stage 11', 'Testing, Security and Optimization', 'advanced'],
    ['Stage 12', 'Deployment and Maintenance', 'advanced']
  ];

  /* §2.2 — the document's own sixteen-part tutorial structure. This academy renders every lesson
     under exactly this list, because unlike most of the specifications this site has been given,
     this one states its lesson structure itself. */
  G.structure = ['Lesson title', 'Learning objectives', 'Introduction', 'Fundamental concepts',
    'Detailed explanations', 'Architecture diagrams where applicable', 'Practical examples',
    'Step-by-step implementation', 'Code examples where applicable', 'Expected results',
    'Common mistakes', 'Troubleshooting', 'Practical exercises', 'Knowledge-check questions',
    'Lesson summary', 'Further learning resources'];

  G.structureNote = 'Section 2.2 of the SRS gives this list, and this academy uses it unchanged: sixteen sections, in this order, for every lesson. Three of them carry a qualifier the document wrote — diagrams "where applicable", code examples "where applicable" — and a lesson that has no diagram or no code says so in a sentence rather than being given one it does not need. The site\'s other academies use a nineteen-section standard borrowed from a different specification; this one does not, because this document supplied its own.';

  /* §2.3 — learning navigation. */
  G.navigation = ['Course homepage', 'Learning dashboard', 'Table of contents', 'Module navigation',
    'Previous lesson', 'Next lesson', 'Lesson completion tracking', 'Search lessons', 'Bookmark lessons',
    'Personal notes', 'Code playground', 'Exercise navigation', 'Quiz navigation', 'Project navigation',
    'Course progress indicators'];

  G.navigationNote = 'Fifteen navigation features. A static offline site can supply the ones that are content — a homepage, a table of contents, module navigation, previous and next, search, exercise and quiz and project navigation. It cannot supply the ones that are per-learner state: completion tracking, bookmarks, personal notes and progress indicators all need an account and a server. The traceability table says which is which, feature by feature, instead of implying that a link called "Progress" is progress tracking.';

  /* §4.1 — lesson metadata the document requires of every lesson. */
  G.meta = ['Lesson ID', 'Module ID', 'Lesson title', 'Lesson description', 'Learning level',
    'Estimated duration', 'Prerequisites', 'Learning objectives', 'Required tools', 'Required hardware',
    'Related lessons'];

  /* §4.2 — lesson content. */
  G.content = ['Introduction', 'Explanation', 'Technical details', 'Examples', 'Diagrams', 'Tables',
    'Code examples', 'Step-by-step instructions', 'Expected results', 'Troubleshooting', 'Summary'];

  /* §4.3 — code example requirements. */
  G.codeReq = ['Example title', 'Explanation', 'Source code', 'Syntax highlighting', 'Expected output',
    'Run button where supported', 'Reset button', 'Copy button', 'Edit functionality', 'Practical exercises'];

  G.codeNote = 'The document also requires that "code examples must be tested against the documented software versions". That sentence is the reason this academy records what was compiled and what was not, file by file, with hashes: an untested example that looks tested is worse than no example. Of the ten requirements above, this edition meets the first five and the copy button; it has no run button, no reset button and no in-page editing, because those need an execution service and this site is a folder of files opened from disk.';

  /* §4.4 — exercise categories. */
  G.exerciseKinds = ['Knowledge exercises', 'Programming exercises', 'Database exercises',
    'Hardware exercises', 'Agricultural calculations', 'System design exercises',
    'Troubleshooting exercises', 'Real-world implementation exercises'];

  /* §5 — learning management requirements. */
  G.lms = {
    dashboard: ['Total modules', 'Total lessons', 'Completed lessons', 'Incomplete lessons', 'Overall progress',
      'Current learning position', 'Quiz results', 'Practical project status', 'Final examination status'],
    search: ['Courses', 'Modules', 'Lessons', 'Technical terms', 'Programming examples', 'Hardware components',
      'Agricultural concepts', 'Troubleshooting instructions'],
    exercises: ['Multiple-choice questions', 'True/false questions', 'Fill-in-the-blank questions',
      'Programming exercises', 'SQL exercises', 'Agricultural calculations', 'Architecture assignments',
      'Practical laboratory assignments'],
    assessment: ['Module quizzes', 'Practical examinations', 'Project assessments', 'Final examination',
      'Completion certificates'],
    grading: [['Quizzes', '20%'], ['Practical exercises', '30%'], ['Module projects', '20%'], ['Final capstone', '30%']],
    pass: 'Recommended passing score: 70%.',
    progress: ['Completed lessons', 'Quiz attempts', 'Assessment scores', 'Project submissions', 'Bookmarks',
      'Learning notes', 'Learning history']
  };

  G.lmsNote = 'Everything in §5 except the search list needs a per-learner record, which needs an account, which needs a server. This site has none of those and does not pretend to: the grading policy and the passing score are printed here as the document\'s recommendation, and no score is calculated anywhere. The search list is the one part this edition implements in full, because searching content is a property of the content.';

  /* §6 — non-functional requirements. */
  G.nfr = [
    ['Usability', ['Modern and professional interface', 'Beginner-friendly navigation', 'Responsive design',
      'Consistent tutorial layout', 'Clear explanations', 'Accessible typography', 'Easy-to-understand diagrams']],
    ['Performance', ['Fast lesson loading', 'Efficient content rendering', 'Optimized images', 'Efficient search',
      'Fast local database access', 'Responsive interactive examples']],
    ['Offline operation', ['Downloadable learning packages', 'Locally stored lessons', 'Local documentation',
      'Offline exercises', 'Local progress storage', 'Offline search', 'Local code examples',
      'No mandatory cloud dependency']],
    ['Security', ['Secure user authentication', 'Role-based access', 'Protected course administration',
      'Secure student records', 'Backup protection', 'Audit logging']],
    ['Maintainability', ['Modular course structure', 'Reusable lesson templates', 'Version-controlled course content',
      'Easy lesson updates', 'Consistent documentation standards']]
  ];

  /* §7 — the fifteen course quality requirements. These are used as this academy's acceptance
     baseline, because they are the only list in the document that says what a finished course must
     be rather than what a learner must do. */
  G.quality = [
    'Be technically accurate.',
    'Use professional engineering terminology.',
    'Explain complex concepts progressively.',
    'Provide practical examples.',
    'Include real agricultural scenarios.',
    'Avoid unexplained technical abbreviations.',
    'Include diagrams for complex architectures.',
    'Include tested programming examples.',
    'Provide troubleshooting guidance.',
    'Include references to authoritative documentation.',
    'Clearly identify optional and mandatory hardware.',
    'Explain the limitations of AI predictions.',
    'Include electrical and machinery safety guidance.',
    'Distinguish simulated exercises from real hardware control.',
    'Use consistent terminology across all modules.'
  ];

  /* §8 — content management. */
  G.cms = ['Create modules', 'Edit modules', 'Delete modules', 'Create lessons', 'Edit lesson content',
    'Upload images', 'Upload diagrams', 'Upload code examples', 'Create exercises', 'Create quizzes',
    'Manage projects', 'Manage learning resources', 'Publish course versions', 'Export course packages',
    'Import course packages'];

  G.cmsNote = 'A content management system is an application with accounts, a database and a publication workflow. This site is a static folder: its "content management system" is a text editor, git and a test suite that refuses to pass when a lesson loses its identifier. That is a real workflow with real version control, and it meets none of the fifteen requirements above as software. The traceability table records it as taught, not implemented.';

  /* §9 — required deliverables, in the document's three groups. */
  G.deliverables = [
    ['Educational documents', ['Course SRS', 'Course curriculum', 'Course learning roadmap',
      'Lesson-by-lesson teaching materials', 'Practical laboratory manuals', 'Exercise manuals',
      'Quiz question bank', 'Final examination', 'Project assignments', 'Instructor guide']],
    ['Engineering documents', ['Smart Farm IIMS SRS', 'Smart Farm IIMS SAD', 'System architecture diagrams',
      'Database ER diagrams', 'Complete database schema', 'API documentation',
      'Hardware requirements specification', 'Electrical and communication diagrams', 'AI architecture',
      'Deployment documentation']],
    ['Software and hardware projects', ['Agricultural calculation applications', 'Farm management applications',
      'Crop management applications', 'Livestock management applications', 'Greenhouse management applications',
      'IoT monitoring applications', 'Automated irrigation prototype', 'Agricultural AI applications',
      'Complete Smart Farm IIMS']]
  ];

  /* §10 — course completion criteria (for the learner, not for the course). */
  G.completion = ['Completing all mandatory modules.', 'Passing the required module assessments.',
    'Completing practical exercises.', 'Completing the mandatory laboratory projects.',
    'Designing the complete system architecture.', 'Implementing the database.',
    'Developing the required application modules.', 'Demonstrating IoT integration.',
    'Demonstrating AI integration.', 'Completing the capstone project.', 'Passing the final assessment.'];

  G.completionNote = 'These eleven are what a learner must do, not what the course must contain. No certificate is issued anywhere on this site and no completion is recorded: there is nobody to record it for and nowhere to record it. The list is printed because it says what the course is ultimately for, which is a learner who can build the thing.';

  /* §11 — final vision, paraphrased in the document's own terms. */
  G.vision = 'The SF-IIMS Master Course is to become a comprehensive, practical, engineering-oriented educational program that teaches not only how to use smart agriculture technologies, but how to design, construct, program, integrate, automate, secure, deploy and maintain an entire smart farm information management ecosystem — so that a learner can independently construct a complete professional Smart Farm IIMS from the initial idea through production deployment.';

  /* ---------------------------------------------------------------- references.
     Every entry below was looked up by DOI against Crossref on the date in G.refChecked, using a
     generic client identifier. Author lists, years, titles, journals, volumes and pages are as
     Crossref returned them, with whitespace normalised. The source classification and the evidence
     note are this site's judgement, not Crossref's, and they say what kind of evidence the work is
     rather than how good it sounds. The SRS itself cites nothing: every source here was found for
     this edition. */
  G.refChecked = '2026-12-16';
  G.refs = {};
  function R(id, a, y, t, j, v, p, doi, cls, ev) {
    G.refs[id] = { id: id, a: a, y: y, t: t, j: j, v: v, p: p, doi: doi, cls: cls, ev: ev };
  }
  R('aung2014', 'Aung M.M., Chang Y.S.', 2014, 'Traceability in a food supply chain: Safety and quality perspectives', 'Food Control', '39', '172-184', '10.1016/j.foodcont.2013.11.007', 'Peer-reviewed review', 'High — defines what traceability requires of a record, which is a database question');
  R('benson1984', 'Benson B.B., Krause D.', 1984, 'The concentration and isotopic fractionation of oxygen dissolved in freshwater and seawater in equilibrium with the atmosphere1', 'Limnology and Oceanography', '29', '620-632', '10.4319/lo.1984.29.3.0620', 'Peer-reviewed primary research', 'Established — the oxygen solubility basis used by standard methods');
  R('berckmans2017', 'Berckmans D.', 2017, 'General introduction to precision livestock farming', 'Animal Frontiers', '7', '6-11', '10.2527/af.2017.0102', 'Peer-reviewed perspective', 'High — states what precision livestock farming must measure and why');
  R('buck1981', 'Buck A.L.', 1981, 'New Equations for Computing Vapor Pressure and Enhancement Factor', 'Journal of Applied Meteorology', '20', '1527-1532', '10.1175/1520-0450(1981)020<1527:NEFCVP>2.0.CO;2', 'Peer-reviewed method paper', 'Established — the saturation vapour pressure equations used here');
  R('cao2020', 'Cao X., Liu Y., Wang J., Liu C., Duan Q.', 2020, 'Prediction of dissolved oxygen in pond culture water based on K-means clustering and gated recurrent unit neural network', 'Aquacultural Engineering', '91', '102122', '10.1016/j.aquaeng.2020.102122', 'Peer-reviewed primary research', 'Moderate — one pond system, one model family; method is transferable, numbers are not');
  R('demestichas2020', 'Demestichas K., Peppes N., Alexakis T.', 2020, 'Survey on Security Threats in Agricultural IoT and Smart Farming', 'Sensors', '20', '6458', '10.3390/s20226458', 'Peer-reviewed survey', 'High — threat survey specific to agricultural IoT rather than IT generally');
  R('gebbers2010', 'Gebbers R., Adamchuk V.I.', 2010, 'Precision Agriculture and Food Security', 'Science', '327', '828-831', '10.1126/science.1183899', 'Peer-reviewed perspective', 'High — states the yield-gap and variability argument that motivates the whole field');
  R('grange1987', 'Grange R.I., Hand D.W.', 1987, 'A review of the effects of atmospheric humidity on the growth of horticultural crops', 'Journal of Horticultural Science', '62', '125-134', '10.1080/14620316.1987.11515760', 'Peer-reviewed review', 'Established — the humidity and growth review behind vapour pressure deficit control');
  R('hargreaves1985', 'Hargreaves G.H., Samani Z.A.', 1985, 'Reference Crop Evapotranspiration from Temperature', 'Applied Engineering in Agriculture', '1', '96-99', '10.13031/2013.26773', 'Peer-reviewed method paper', 'Established — the temperature-based ETo equation used in this academy');
  R('jones2004', 'Jones H.G.', 2004, 'Irrigation scheduling: advantages and pitfalls of plant-based methods', 'Journal of Experimental Botany', '55', '2427-2436', '10.1093/jxb/erh213', 'Peer-reviewed review', 'High — the paper to read before trusting any single irrigation trigger');
  R('kamilaris2018', 'Kamilaris A., Prenafeta-Boldú F.X.', 2018, 'Deep learning in agriculture: A survey', 'Computers and Electronics in Agriculture', '147', '70-90', '10.1016/j.compag.2018.02.016', 'Peer-reviewed survey', 'High — surveys 40 studies and compares them against classical methods');
  R('liakos2018', 'Liakos K., Busato P., Moshou D., Pearson S., Bochtis D.', 2018, 'Machine Learning in Agriculture: A Review', 'Sensors', '18', '2674', '10.3390/s18082674', 'Peer-reviewed review', 'High — classifies machine learning applications across crop, livestock, water and soil');
  R('pivoto2018', 'Pivoto D., Waquil P.D., Talamini E., Finocchio C.P.S., Dalla Corte V.F., de Vargas Mores G.', 2018, 'Scientific development of smart farming technologies and their application in Brazil', 'Information Processing in Agriculture', '5', '21-32', '10.1016/j.inpa.2017.12.002', 'Peer-reviewed review', 'Moderate — regional in scope, clear on adoption barriers');
  R('shi2019', 'Shi X., An X., Zhao Q., Liu H., Xia L., Sun X., et al.', 2019, 'State-of-the-Art Internet of Things in Protected Agriculture', 'Sensors', '19', '1833', '10.3390/s19081833', 'Peer-reviewed review', 'High — protected cultivation IoT specifically, including greenhouse control');
  R('topp1980', 'Topp G.C., Davis J.L., Annan A.P.', 1980, 'Electromagnetic determination of soil water content: Measurements in coaxial transmission lines', 'Water Resources Research', '16', '574-582', '10.1029/WR016i003p00574', 'Peer-reviewed primary research', 'Established — the calibration relating dielectric permittivity to soil water content');
  R('tucker1979', 'Tucker C.J.', 1979, 'Red and photographic infrared linear combinations for monitoring vegetation', 'Remote Sensing of Environment', '8', '127-150', '10.1016/0034-4257(79)90013-0', 'Peer-reviewed primary research', 'Established — the origin of the normalised difference vegetation index');
  R('tzounis2017', 'Tzounis A., Katsoulas N., Bartzanas T., Kittas C.', 2017, 'Internet of Things in agriculture, recent advances and future challenges', 'Biosystems Engineering', '164', '31-48', '10.1016/j.biosystemseng.2017.09.007', 'Peer-reviewed review', 'High — the reference review of IoT architecture in agriculture');
  R('villa2020', 'Villa-Henriksen A., Edwards G.T., Pesonen L.A., Green O., Sørensen C.A.G.', 2020, 'Internet of Things in arable farming: Implementation, applications, challenges and potential', 'Biosystems Engineering', '191', '60-84', '10.1016/j.biosystemseng.2019.12.013', 'Peer-reviewed review', 'High — reviews implementation and failure modes in arable settings');
  R('wolfert2017', 'Wolfert S., Ge L., Verdouw C., Bogaardt M.', 2017, 'Big Data in Smart Farming – A review', 'Agricultural Systems', '153', '69-80', '10.1016/j.agsy.2017.01.023', 'Peer-reviewed review', 'High — the standard synthesis of data flows in smart farming, widely cited');
  R('zhai2020', 'Zhai Z., Martínez J.F., Beltran V., Martínez N.L.', 2020, 'Decision support systems for agriculture 4.0: Survey and challenges', 'Computers and Electronics in Agriculture', '170', '105256', '10.1016/j.compag.2020.105256', 'Peer-reviewed survey', 'High — surveys decision support systems and their evaluation gaps');
  R('zhang2002', 'Zhang N., Wang M., Wang N.', 2002, 'Precision agriculture—a worldwide overview', 'Computers and Electronics in Agriculture', '36', '113-132', '10.1016/S0168-1699(02)00096-0', 'Peer-reviewed review', 'Moderate — a 2002 worldwide overview; useful for history, dated on technology');

  G.ref = function (id) { return G.refs[id] || null; };
  G.refCount = function () { return Object.keys(G.refs).length; };

  G.refNote = 'Twenty-one works, each one checked against Crossref by DOI on ' + G.refChecked + '. The SRS requires the course to "include references to authoritative documentation" and supplies no list, so this is the list this edition found. It is short on purpose: a reference is a claim that somebody here read the work, and listing two hundred would make that claim falsely twenty times over. Several of the standard agricultural references — the FAO irrigation and drainage papers in particular — have no DOI and are therefore named in the lessons that use them rather than listed here, because this list is defined as the works whose metadata was machine-checked.';

  /* ---------------------------------------------------------------- what this edition is.
     The SRS describes a Next.js / Node.js / MySQL learning platform with accounts, a content
     management system, a code playground and certificates. This site is a folder of static files
     opened from disk with no server of any kind. That is not a shortfall to be glossed over: it
     decides, requirement by requirement, what can be implemented and what can only be taught. */
  G.standard = {
    title: 'How this academy was built, and against what',
    note: 'This edition renders every lesson under the sixteen-section tutorial structure the SRS gives in §2.2 — unchanged, in the document\'s order. Where the document qualifies a section with "where applicable" (architecture diagrams, code examples), a lesson that needs neither says so in a sentence instead of being issued a decorative one. The division of the forty-six modules into courses follows the document\'s own ten parts; the split of a long module into more than one lesson is this site\'s editorial decision and is recorded as such. Every explanation, formula, worked example, exercise and quiz question is written for this site: the SRS lists topic titles and supplies no lesson text at all.',
    counts: 'The SRS lists 46 modules and, under them, roughly six hundred numbered topic titles. This edition writes one lesson per module, plus extra lessons where a module\'s topic list genuinely divides in two, and names every topic the module lists inside the lesson that covers it. It does not write one page per topic, and the curriculum page says so rather than implying a six-hundred-lesson course exists.'
  };

  /* ---------------------------------------------------------------- traceability.
     status: done | partial | todo | server | na
       done    — implemented here, in full, as the document asks
       partial — implemented in part; the gap is stated
       server  — needs accounts, a database or an execution service; taught, not implemented
       todo    — within reach of a static site and not done in this edition
       na      — outside what any website can do */
  G.trace = [
    ['§2.1', 'Twelve learning stages', 'done', 'All twelve stages are present as the ten course parts plus the testing/security and deployment courses, and every module is mapped to its stage.'],
    ['§2.2', 'Sixteen-section tutorial structure', 'done', 'Every lesson renders all sixteen sections in the document\'s order. Sections the lesson has no material for say so.'],
    ['§2.3', 'Course homepage, table of contents, module navigation', 'done', 'The academy page, the curriculum tab with a live filter, and previous/next on every lesson.'],
    ['§2.3', 'Search lessons', 'done', 'Every course, lesson and project is in the whole-site search index and is reachable by typing part of its title.'],
    ['§2.3', 'Lesson completion tracking, bookmarks, personal notes, progress indicators', 'server', 'Per-learner state. There is no account and no server here, so nothing is stored about anyone.'],
    ['§2.3', 'Code playground', 'server', 'Executing learner code needs a sandboxed execution service. The generated code here is readable and downloadable; it does not run in the page.'],
    ['§3', 'Complete curriculum, 46 modules', 'done', 'All forty-six modules are present, each as at least one lesson, with its topic list named.'],
    ['§3', 'One lesson per numbered topic', 'partial', 'About six hundred topics are named across the lessons that cover them; they are not one page each. The counts page gives the exact figures.'],
    ['§3', 'Practical project per module', 'partial', 'The projects the document names are listed against their modules; seven are built out as full engineering projects with generated files, and the rest are stated as assignments.'],
    ['§4.1', 'Lesson metadata', 'partial', 'Lesson ID, module ID, title, description, level, objectives, prerequisites and related lessons are carried. Estimated duration is not, because this edition has no basis for one.'],
    ['§4.2', 'Lesson content: explanation, tables, diagrams, steps, troubleshooting, summary', 'done', 'All eleven content elements, with diagrams drawn as inline SVG or as structured tables where a picture would add nothing.'],
    ['§4.3', 'Code examples with copy, syntax highlighting, expected output', 'partial', 'Code is shown, highlighted by structure and copyable, with its expected output stated. There is no run button, no reset and no in-page editing.'],
    ['§4.3', 'Code examples tested against the documented versions', 'partial', 'Every generated control core and Python service in this academy was compiled or byte-compiled on a real toolchain and the result is recorded with a hash. The ESP32 firmware was not: there is no Xtensa toolchain on the build machine, and the build record says so.'],
    ['§4.4', 'Eight exercise categories', 'partial', 'Knowledge, agricultural calculation, database, system design and troubleshooting exercises are written. Programming and hardware exercises exist as instructions, not as graded submissions.'],
    ['§5.1', 'Course dashboard with progress', 'server', 'The counts the dashboard asks for that belong to the course — modules, lessons, questions, topics — are computed from the data and shown on the academy overview. Completed and incomplete lessons, the current position, quiz results and project status all belong to a named learner, and there is no learner here: no account, no server, nothing written to your machine between visits.'],
    ['§5.2', 'Search across courses, modules, lessons, terms, examples, components, concepts', 'done', 'The site search indexes every course, lesson, numbered topic, technical term, code example, hardware component, calculator and build across all the academies, and runs entirely in the browser with no request leaving the machine. It is the one platform requirement in section 5 that a static site can meet in full rather than approximately.'],
    ['§5.3', 'Multiple-choice, true/false, fill-in-the-blank, programming, SQL exercises', 'partial', 'Multiple-choice questions with worked explanations throughout; SQL and programming exercises are set as tasks with expected output, not auto-marked.'],
    ['§5.4', 'Module quizzes, examinations, certificates', 'server', 'No score is calculated and no certificate is issued anywhere on this site.'],
    ['§5.5', 'Learning progress record', 'server', 'Completed lessons, quiz attempts, assessment scores, project submissions, bookmarks, notes and history are all per-learner state, and storing them would mean either an account on a server or writing to your machine. This edition does neither, so a learner who closes the tab loses nothing because nothing was kept.'],
    ['§6.1', 'Usability: responsive, consistent, accessible', 'done', 'One layout for every lesson, readable at phone width, with the same section order throughout.'],
    ['§6.2', 'Performance: fast loading, efficient search, optimised images', 'done', 'Everything is local files; search runs in the browser over an in-memory index.'],
    ['§6.3', 'Offline operation, no mandatory cloud dependency', 'done', 'There is no network call of any kind. A test fails if any page references an external host.'],
    ['§6.3', 'Local progress storage, downloadable learning packages', 'todo', 'Nothing is stored and no package export exists in this edition.'],
    ['§6.4', 'Authentication, role-based access, audit logging', 'server', 'Taught in the security course; there is nothing here to authenticate to.'],
    ['§6.5', 'Modular structure, reusable templates, version-controlled content', 'done', 'One data file per concern, one renderer shared by every lesson, and the whole site under version control.'],
    ['§7', 'Fifteen course quality requirements', 'partial', 'Assessed one by one on the acceptance tab, with four met outright, nine partially and two not met.'],
    ['§8', 'Content management system', 'server', 'A text editor and a test suite, not an application with accounts and a publication workflow.'],
    ['§9', 'Twenty-nine required deliverables', 'partial', 'Counted individually on the acceptance tab. The educational documents are largely present; the engineering documents of the farm system itself are mostly not, and the complete SF-IIMS application is not.'],
    ['§10', 'Course completion criteria and certification', 'na', 'A certificate asserts that somebody assessed somebody. Nobody here can.']
  ];

  /* ---------------------------------------------------------------- acceptance, against §7.
     The SRS has no acceptance criteria section. Its §7 is the only list that says what a finished
     course must be, so it is used here as the baseline and judged honestly, one line at a time. */
  G.acceptance = [
    ['Be technically accurate.', 'partial', 'Everything stated has been checked against a source or computed and cross-checked, and the calculators carry reference cases the test suite re-runs. Nothing has been reviewed by an independent agronomist, software engineer or electrician.'],
    ['Use professional engineering terminology.', 'done', 'The document\'s own terms are used throughout and defined at first use.'],
    ['Explain complex concepts progressively.', 'done', 'The course order is the document\'s: fundamentals, programming, databases, web, the farm modules, hardware, AI, integration, deployment.'],
    ['Provide practical examples.', 'done', 'Every formula carries a worked example with numbers, units and the assumption it rests on.'],
    ['Include real agricultural scenarios.', 'partial', 'The scenarios are realistic and internally consistent, and none of them is a record of a real farm. No figure on this site came off a working holding.'],
    ['Avoid unexplained technical abbreviations.', 'done', 'Each abbreviation is expanded where it first appears, and the glossary carries the rest.'],
    ['Include diagrams for complex architectures.', 'partial', 'The system, data, IoT and deployment architectures are drawn. Many individual modules carry a structured table instead, because a box-and-arrow picture of a CRUD module teaches nothing.'],
    ['Include tested programming examples.', 'partial', 'Seven control cores compile and seven Python services byte-compile, run their self-tests and run a replay against a real database. The ESP32 firmware was never compiled and the SQL schema was never executed against MySQL; both are recorded as untested.'],
    ['Provide troubleshooting guidance.', 'done', 'Every lesson has a troubleshooting table of symptom, likely cause and what to do, drawn from the failure modes of that subject.'],
    ['Include references to authoritative documentation.', 'partial', 'Twenty-one works with Crossref-checked metadata, plus named standards and FAO papers. That is a real list and a short one.'],
    ['Clearly identify optional and mandatory hardware.', 'done', 'Every project states its channels, its required parts and what is optional, and the lessons that need no hardware say so.'],
    ['Explain the limitations of AI predictions.', 'done', 'The AI courses state what a model cannot know, why a confident prediction is not a correct one, and why a human approval step belongs in front of any irreversible action.'],
    ['Include electrical and machinery safety guidance.', 'partial', 'Hazards are named in every lesson that has them, and four areas — mains installation, pump and three-phase motor control, confined-space entry and machinery guarding — are named as qualified work and declined rather than instructed.'],
    ['Distinguish simulated exercises from real hardware control.', 'done', 'Every generated artefact says in its own header what was compiled, what was run, and what was never executed. No simulated result is printed as a measurement.'],
    ['Use consistent terminology across all modules.', 'partial', 'Terminology is consistent within this academy and checked by the test suite for the terms that matter. The document itself uses "module" for both a course module and a software module, and this edition keeps both meanings rather than silently renaming one.']
  ];

  G.acceptanceNote = 'Four met, nine partially met, two not met outright. The two that are not met are the ones that need a reviewer and a farm: nothing here has been independently reviewed, and no scenario on this site is a record of real production. That is stated here rather than left for a reader to work out.';

  /* ---------------------------------------------------------------- review notes.
     Things noticed in the document while building from it. These are observations, not corrections:
     the document is a baseline and may be revised; a reader should know what was ambiguous. */
  G.review = [
    ['Module count against stage count', 'The SRS gives twelve learning stages in §2.1 and ten curriculum parts in §3, and they do not line up one to one: Stage 11 (testing, security and optimization) and Stage 12 (deployment and maintenance) both fall inside Part IX. This edition follows the ten parts and maps each module to its stage separately, so both structures survive.'],
    ['Six hundred topics, no lesson text', 'The curriculum is a list of titles. A title such as "Sensor fusion" is a week of work or a paragraph depending on who writes it. Every word of lesson content on this site was written here, and the amount of judgement that involves should not be hidden behind the phrase "built from the specification".'],
    ['"Code examples must be tested against the documented software versions"', 'The SRS never documents the versions. There is no version table anywhere in it, unlike the other specifications this site has been given. This edition pins the versions it actually used, on the build record, and states that the pinning is its own.'],
    ['Practical projects are named, not specified', 'Each module ends with a one-line project such as "Build a basic farm calculation application". What counts as done is not stated. The seven projects built out here have explicit acceptance tests written for this site; the rest are left as the assignments they are.'],
    ['Grading policy without an assessment design', 'Section 5.4 weights quizzes at 20%, practical exercises 30%, module projects 20% and the capstone 30%, with a 70% pass. No rubric, question count or project criterion is given anywhere, so the weighting cannot yet be applied to anything. It is printed as the document\'s recommendation.'],
    ['Security requirements with no threat model', 'Section 6.4 lists authentication, role-based access and audit logging. A farm system that controls irrigation valves and reads a herd\'s records has two quite different security problems — data confidentiality and actuation safety — and the document treats only the first. The security course here treats both, and says which half came from the document.'],
    ['AI and automation on the same platform', 'The SRS places AI prediction (Part VIII) and automatic control (Part VI, Module 33) in the same system without stating where the boundary is. This edition takes the position that a model may propose and a deterministic rule must dispose, that every actuator needs a hand-operated override and a fail-safe state, and labels that position as the site\'s own rather than the document\'s.'],
    ['Nothing has been built', 'No farm, no greenhouse, no server, no sensor node and no database of real readings exists behind this academy. Every number is arithmetic or a cited figure. The build record lists what was compiled and run, and that is a much shorter list than what is described.']
  ];

  /* ---------------------------------------------------------------- what a release would need. */
  G.release = ['Every module taught and traceable to the SRS section it comes from.',
    'Every formula with a worked example, assumptions and a calculator that reproduces it.',
    'Every project with its channels, wiring, generated code and commissioning tests.',
    'A build record that states what was compiled and run, and what was not, with hashes.',
    'An independent technical review by an agronomist, a software engineer and an electrician.',
    'At least one deployment of the described system on real hardware, with its results.'];
  G.releaseNote = 'The first four are done in this edition. The last two are not started, and the last one is the one that would turn this from a course into evidence.';
})();
