/* AgroRobot Academy — ICAA-SRS-001 as supplied.

   The Industrial Communication and PLC Automation Academy specification, version 1.1, supplied on
   2026-12-16 as an Engineering Baseline. This file reproduces the document: its requirement
   identifiers, its fifteen schools and their topic lists, its tables, its counts and its wording.
   Nothing here is this site commenting on the document; the commentary lives in G.trace, G.review
   and the verdicts attached to the acceptance criteria, and is labelled as such everywhere it
   appears.

   One thing to notice before reading any of it: unlike most of the specifications this site has
   been given, ICAA states its own lesson structure, in clause 5, as a numbered list of thirteen
   items. Every lesson in this academy is therefore rendered under those thirteen headings, taken
   from the document, and not under the nineteen-section standard this site uses when a document
   says nothing about structure.

   Exposes AR.icaaSrs. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = {};

  G.doc = {
    id: 'ICAA-SRS-001',
    title: 'Industrial Communication and PLC Automation Academy — Software Requirements Specification',
    project: 'Industrial Communication and PLC Automation Academy',
    abbr: 'ICAA',
    version: '1.1',
    status: 'Engineering Baseline',
    kind: 'Software Requirements Specification',
    projectType: 'Interactive Engineering Education Platform',
    deployment: 'Local / LAN / Offline-capable',
    learningModel: 'W3Schools-style Interactive Learning',
    learningLevel: 'Beginner to Expert',
    supplied: '2026-12-16'
  };

  G.source = {
    spec: 'Industrial Communication and PLC Automation Academy (ICAA) — Software Requirements Specification, version 1.1',
    supplied: '2026-12-16'
  };

  G.idNote = 'This document carries its own identifier, ICAA-SRS-001, and its own version, 1.1. ' +
    'That is worth saying because several of the specifications this site has been given carry no ' +
    'number at all and had to be labelled here so that pages could cite them consistently. This ' +
    'one did not: every reference to ICAA-SRS-001 v1.1 on this site is the document naming itself.';

  G.purpose = 'The purpose of ICAA is to develop a comprehensive professional engineering ' +
    'education platform that teaches industrial communication, electrical engineering, ' +
    'electronics, wireless networking, PLC programming and industrial automation from absolute ' +
    'beginner to expert level.';

  G.purposeDetail = [
    'The platform shall combine theoretical education, practical exercises, interactive programming, communication simulators, PLC simulators, hardware laboratories, examinations, engineering projects and professional certification.',
    'The learning experience shall follow the educational approach of W3Schools, emphasizing simple explanations, structured lessons, practical examples, interactive exercises and immediate feedback.'
  ];

  /* §1.2 — the fifteen areas the platform is to cover. */
  G.scope = [
    'Electrical and Electronics Engineering.',
    'Industrial Automation Fundamentals.',
    'Industrial Communication Fundamentals.',
    'RS485 Communication Engineering.',
    'Modbus RTU, ASCII and TCP.',
    'LoRa Wireless Communication.',
    'LoRaWAN Network Engineering.',
    'PLC Fundamentals.',
    'PLC Programming Languages.',
    'Advanced PLC Control Engineering.',
    'PLC Communication and Networking.',
    'HMI and SCADA.',
    'Industrial IoT and Intelligent Automation.',
    'Industrial Safety and Cybersecurity.',
    'Professional Industrial Engineering Projects.'
  ];

  /* §1.3 */
  G.objectives = [
    'Teach industrial automation from zero to expert.',
    'Provide structured engineering courses.',
    'Provide interactive programming lessons.',
    'Provide communication protocol simulations.',
    'Provide PLC programming exercises.',
    'Support physical hardware laboratories.',
    'Support multiple PLC manufacturers.',
    'Support Arduino, ESP32 and Raspberry Pi.',
    'Support industrial sensor integration.',
    'Support LoRa and RS485 networks.',
    'Support Modbus communication.',
    'Support HMI and SCADA education.',
    'Provide examinations and certification.',
    'Operate without mandatory internet connectivity.',
    'Support local AI-assisted education.',
    'Support future course expansion.'
  ];

  /* §1.4 */
  G.audience = [
    'Beginners.', 'Students.', 'Electricians.', 'Industrial technicians.',
    'Automation engineers.', 'Electrical engineers.', 'Software developers.',
    'PLC programmers.', 'System integrators.', 'Industrial maintenance engineers.',
    'Engineering instructors.', 'Educational institutions.', 'Laboratory administrators.'
  ];

  /* §1.5 */
  G.definitions = [
    ['PLC', 'Programmable Logic Controller'],
    ['HMI', 'Human Machine Interface'],
    ['SCADA', 'Supervisory Control and Data Acquisition'],
    ['RS485', 'Differential serial electrical interface'],
    ['Modbus', 'Industrial communication protocol'],
    ['LoRa', 'Long-range wireless radio modulation'],
    ['LoRaWAN', 'LoRa-based wide-area networking protocol'],
    ['UART', 'Universal Asynchronous Receiver/Transmitter'],
    ['PID', 'Proportional-Integral-Derivative'],
    ['VFD', 'Variable Frequency Drive'],
    ['MQTT', 'Message Queuing Telemetry Transport'],
    ['OPC UA', 'Open Platform Communications Unified Architecture'],
    ['IIoT', 'Industrial Internet of Things'],
    ['I/O', 'Input/Output'],
    ['SRS', 'Software Requirements Specification']
  ];

  /* §2.1 — what the platform integrates. */
  G.integrations = [
    'Learning management.', 'Course management.', 'Interactive lessons.',
    'Programming environment.', 'Communication simulators.', 'PLC simulators.',
    'Hardware integration.', 'Laboratory management.', 'Examination management.',
    'Certification management.', 'Analytics and reporting.', 'Local AI educational assistance.'
  ];

  /* §2.3 */
  G.deploymentModes = [
    'Local standalone deployment.', 'Local server deployment.', 'LAN multi-user deployment.',
    'Institutional deployment.', 'Offline browser-based learning.', 'Future optional online deployment.'
  ];
  G.deploymentRule = 'Internet access shall not be mandatory for core educational functionality.';

  /* §2.4 */
  G.environments = [
    'Windows.', 'Linux.', 'macOS.', 'Desktop browsers.', 'Compatible tablet browsers.',
    'Mobile browsers for educational content and assessments.'
  ];

  /* §3.2 */
  G.roles = [
    ['Super Administrator', 'Complete system management'],
    ['Administrator', 'Users, settings and courses'],
    ['Course Manager', 'Curriculum management'],
    ['Instructor', 'Lessons, assignments and grading'],
    ['Student', 'Learning and examinations'],
    ['Laboratory Supervisor', 'Hardware and laboratory management'],
    ['Examiner', 'Examinations and practical assessment']
  ];

  /* §5 — the lesson structure the document itself specifies. This is the one the lesson pages on
     this site use, because the document gave one. */
  G.lessonStructure = [
    'Introduction.', 'Learning objectives.', 'Prerequisites.', 'Technical explanation.',
    'Engineering diagrams.', 'Real-world applications.', 'Examples.',
    'Programming exercises where applicable.', 'Practical laboratory.', 'Troubleshooting.',
    'Knowledge checks.', 'References.', 'Next lesson.'
  ];
  G.lessonStructureNote = 'Clause 5 states this list in the document, in this order, as what every ' +
    'lesson shall include. Every lesson page in this academy is rendered under exactly these ' +
    'thirteen headings for that reason, and each heading on the page names clause 5 as its source. ' +
    'Where a lesson genuinely has nothing for a heading — no programming exercise belongs to a ' +
    'lesson on cable shielding — the heading says so in a sentence and names what was asked for, ' +
    'rather than being padded or quietly dropped.';
  /* The functional requirements: 233 items in 19 groups, reproduced from the document with its own
     identifiers and its own wording. */
  G.fr = [
    ['3.1 Functional Requirements', [
      ['FR-001', 'The system shall support user registration.'],
      ['FR-002', 'The system shall support student accounts.'],
      ['FR-003', 'The system shall support instructor accounts.'],
      ['FR-004', 'The system shall support administrator accounts.'],
      ['FR-005', 'The system shall implement role-based access control.'],
      ['FR-006', 'The system shall support secure authentication.'],
      ['FR-007', 'The system shall support profile management.'],
      ['FR-008', 'The system shall support password changes.'],
      ['FR-009', 'The system shall support account activation and deactivation.'],
      ['FR-010', 'The system shall maintain user activity logs.'],
      ['FR-011', 'The system shall support user groups.'],
      ['FR-012', 'The system shall support bulk user creation.'],
      ['FR-013', 'The system shall support account import and export.'],
      ['FR-014', 'The system shall support configurable permissions.'],
    ]],
    ['4. COURSE MANAGEMENT REQUIREMENTS', [
      ['FR-015', 'The system shall support multiple courses.'],
      ['FR-016', 'The system shall support schools within courses.'],
      ['FR-017', 'The system shall support chapters within schools.'],
      ['FR-018', 'The system shall support lessons within chapters.'],
      ['FR-019', 'The system shall support lesson prerequisites.'],
      ['FR-020', 'The system shall support learning objectives.'],
      ['FR-021', 'The system shall support lesson descriptions.'],
      ['FR-022', 'The system shall support images and engineering diagrams.'],
      ['FR-023', 'The system shall support programming examples.'],
      ['FR-024', 'The system shall support lesson revisions.'],
      ['FR-025', 'The system shall support course publication.'],
      ['FR-026', 'The system shall support course search.'],
      ['FR-027', 'The system shall support course categories.'],
      ['FR-028', 'The system shall support lesson duration estimates.'],
      ['FR-029', 'The system shall support Markdown-based content authoring.'],
      ['FR-030', 'The system shall support reusable lesson templates.'],
    ]],
    ['5. INTERACTIVE LEARNING REQUIREMENTS', [
      ['FR-031', 'The system shall provide a W3Schools-inspired interface.'],
      ['FR-032', 'The system shall provide a navigable course sidebar.'],
      ['FR-033', 'The system shall display lesson content.'],
      ['FR-034', 'The system shall support next and previous lesson navigation.'],
      ['FR-035', 'The system shall support lesson bookmarking.'],
      ['FR-036', 'The system shall support personal learning notes.'],
      ['FR-037', 'The system shall track lesson completion.'],
      ['FR-038', 'The system shall support interactive knowledge checks.'],
      ['FR-039', 'The system shall support offline learning materials.'],
      ['FR-040', 'The system shall support lesson search.'],
      ['FR-041', 'The system shall provide an engineering glossary.'],
      ['FR-042', 'The system shall support lesson cross-references.'],
      ['FR-043', 'The system shall display learning prerequisites.'],
      ['FR-044', 'The system shall provide learning progress indicators.'],
    ]],
    ['7.1 Laboratory Management', [
      ['FR-045', 'The system shall provide laboratory management.'],
      ['FR-046', 'The system shall support equipment registration.'],
      ['FR-047', 'The system shall maintain hardware specifications.'],
      ['FR-048', 'The system shall maintain compatibility records.'],
      ['FR-049', 'The system shall provide wiring instructions.'],
      ['FR-050', 'The system shall provide laboratory checklists.'],
      ['FR-051', 'The system shall support practical assignments.'],
      ['FR-052', 'The system shall support instructor evaluation.'],
      ['FR-053', 'The system shall support laboratory evidence uploads.'],
      ['FR-054', 'The system shall maintain equipment usage records.'],
      ['FR-055', 'The system shall maintain maintenance records.'],
      ['FR-056', 'The system shall distinguish virtual and physical laboratories.'],
    ]],
    ['8.1 RS485 Simulator', [
      ['FR-057', 'Provide virtual RS485 devices.'],
      ['FR-058', 'Support two-wire configuration.'],
      ['FR-059', 'Support four-wire configuration.'],
      ['FR-060', 'Support configurable baud rates.'],
      ['FR-061', 'Support parity and stop-bit configuration.'],
      ['FR-062', 'Support multiple virtual devices.'],
      ['FR-063', 'Support transmission and reception.'],
      ['FR-064', 'Support termination scenarios.'],
      ['FR-065', 'Support biasing scenarios.'],
      ['FR-066', 'Support communication error simulation.'],
      ['FR-067', 'Display communication frames.'],
      ['FR-068', 'Support diagnostic exercises.'],
    ]],
    ['8.2 Modbus Simulator', [
      ['FR-069', 'Support Modbus RTU.'],
      ['FR-070', 'Support Modbus ASCII.'],
      ['FR-071', 'Support Modbus TCP.'],
      ['FR-072', 'Support client/server simulation.'],
      ['FR-073', 'Support device addressing.'],
      ['FR-074', 'Support register mapping.'],
      ['FR-075', 'Support function codes.'],
      ['FR-076', 'Support CRC calculation.'],
      ['FR-077', 'Support exception responses.'],
      ['FR-078', 'Support packet analysis.'],
      ['FR-079', 'Support register conversion.'],
      ['FR-080', 'Support communication troubleshooting.'],
    ]],
    ['8.3 LoRa Simulator', [
      ['FR-081', 'Support virtual wireless devices.'],
      ['FR-082', 'Support configurable frequency.'],
      ['FR-083', 'Support spreading factor.'],
      ['FR-084', 'Support bandwidth.'],
      ['FR-085', 'Support coding rate.'],
      ['FR-086', 'Support transmission power.'],
      ['FR-087', 'Support RSSI estimation.'],
      ['FR-088', 'Support SNR estimation.'],
      ['FR-089', 'Support packet transmission.'],
      ['FR-090', 'Support packet loss.'],
      ['FR-091', 'Support airtime calculations.'],
      ['FR-092', 'Support link-budget exercises.'],
    ]],
    ['8.4 LoRaWAN Simulator', [
      ['FR-093', 'Support end-device simulation.'],
      ['FR-094', 'Support gateway simulation.'],
      ['FR-095', 'Support network-server concepts.'],
      ['FR-096', 'Support OTAA.'],
      ['FR-097', 'Support ABP.'],
      ['FR-098', 'Support Classes A, B and C.'],
      ['FR-099', 'Support uplink.'],
      ['FR-100', 'Support downlink.'],
      ['FR-101', 'Support payload encoding.'],
      ['FR-102', 'Support network-capacity exercises.'],
      ['FR-103', 'Support regional frequency configurations.'],
    ]],
    ['8.5 PLC Simulator', [
      ['FR-104', 'Support virtual PLC CPU.'],
      ['FR-105', 'Support digital inputs.'],
      ['FR-106', 'Support digital outputs.'],
      ['FR-107', 'Support analog inputs.'],
      ['FR-108', 'Support analog outputs.'],
      ['FR-109', 'Simulate PLC scan cycles.'],
      ['FR-110', 'Support Ladder Diagram.'],
      ['FR-111', 'Support Function Block Diagram exercises.'],
      ['FR-112', 'Support Structured Text exercises.'],
      ['FR-113', 'Support timers.'],
      ['FR-114', 'Support counters.'],
      ['FR-115', 'Support logical operations.'],
      ['FR-116', 'Support interlocking.'],
      ['FR-117', 'Support state machines.'],
      ['FR-118', 'Support PID demonstrations.'],
      ['FR-119', 'Support fault scenarios.'],
      ['FR-120', 'Support simulation result recording.'],
    ]],
    ['8.6 HMI and SCADA Simulator', [
      ['FR-121', 'Provide HMI screen design exercises.'],
      ['FR-122', 'Provide process visualization.'],
      ['FR-123', 'Provide alarm simulation.'],
      ['FR-124', 'Provide historical trends.'],
      ['FR-125', 'Provide virtual data acquisition.'],
      ['FR-126', 'Provide user permission demonstrations.'],
      ['FR-127', 'Provide local SCADA demonstrations.'],
    ]],
    ['8.7 Simulator Safety', [
      ['FR-128', 'Simulated behavior shall be distinguished from physical hardware operation.'],
      ['FR-129', 'Simulator execution shall not automatically activate production machinery.'],
      ['FR-130', 'Hardware control shall require separate authorization.'],
      ['FR-131', 'Simulations shall support reset and controlled shutdown.'],
      ['FR-132', 'Simulation scenarios shall be reproducible where required for assessment.'],
    ]],
    ['9. PROGRAMMING ENVIRONMENT REQUIREMENTS', [
      ['FR-133', 'Provide integrated code editor.'],
      ['FR-134', 'Support syntax highlighting.'],
      ['FR-135', 'Support code formatting where available.'],
      ['FR-136', 'Support Python.'],
      ['FR-137', 'Support C/C++.'],
      ['FR-138', 'Support JavaScript and TypeScript.'],
      ['FR-139', 'Support Structured Text examples.'],
      ['FR-140', 'Support Ladder Diagram exercises.'],
      ['FR-141', 'Support code submission.'],
      ['FR-142', 'Support code evaluation.'],
      ['FR-143', 'Display execution output.'],
      ['FR-144', 'Display programming errors.'],
      ['FR-145', 'Support source-code downloads.'],
      ['FR-146', 'Support code templates.'],
      ['FR-147', 'Isolate student-submitted code execution.'],
      ['FR-148', 'Enforce CPU, memory and execution-time limits.'],
    ]],
    ['10. EXAMINATION REQUIREMENTS', [
      ['FR-149', 'Support multiple-choice questions.'],
      ['FR-150', 'Support true/false questions.'],
      ['FR-151', 'Support short-answer questions.'],
      ['FR-152', 'Support numerical calculations.'],
      ['FR-153', 'Support programming exercises.'],
      ['FR-154', 'Support troubleshooting examinations.'],
      ['FR-155', 'Support practical examinations.'],
      ['FR-156', 'Support randomized question selection.'],
      ['FR-157', 'Support examination time limits.'],
      ['FR-158', 'Support attempt limits.'],
      ['FR-159', 'Support automatic grading.'],
      ['FR-160', 'Support instructor grading.'],
      ['FR-161', 'Maintain examination history.'],
      ['FR-162', 'Display examination results.'],
      ['FR-163', 'Support question banks.'],
      ['FR-164', 'Support chapter examinations.'],
      ['FR-165', 'Support school examinations.'],
      ['FR-166', 'Support final examinations.'],
    ]],
    ['11. STUDENT PROGRESS REQUIREMENTS', [
      ['FR-167', 'Track completed lessons.'],
      ['FR-168', 'Track completed chapters.'],
      ['FR-169', 'Track completed schools.'],
      ['FR-170', 'Calculate course progress.'],
      ['FR-171', 'Record examination results.'],
      ['FR-172', 'Record laboratory results.'],
      ['FR-173', 'Identify incomplete activities.'],
      ['FR-174', 'Provide student dashboards.'],
      ['FR-175', 'Provide learning history.'],
      ['FR-176', 'Support learning recommendations.'],
      ['FR-177', 'Support prerequisite validation.'],
    ]],
    ['12. CERTIFICATION REQUIREMENTS', [
      ['FR-178', 'Support multiple certification levels.'],
      ['FR-179', 'Configure certification requirements.'],
      ['FR-180', 'Validate course completion.'],
      ['FR-181', 'Validate examination results.'],
      ['FR-182', 'Validate mandatory practical exercises.'],
      ['FR-183', 'Generate unique certificate numbers.'],
      ['FR-184', 'Generate printable certificates.'],
      ['FR-185', 'Generate QR verification codes.'],
      ['FR-186', 'Maintain certificate records.'],
      ['FR-187', 'Support certificate revocation.'],
      ['FR-188', 'Support certificate renewal where applicable.'],
      ['FR-189', 'Support offline certificate verification.'],
    ]],
    ['13. INSTRUCTOR REQUIREMENTS', [
      ['FR-190', 'Instructors shall manage assigned courses.'],
      ['FR-191', 'Instructors shall create lessons.'],
      ['FR-192', 'Instructors shall create exercises.'],
      ['FR-193', 'Instructors shall create examinations.'],
      ['FR-194', 'Instructors shall grade assignments.'],
      ['FR-195', 'Instructors shall evaluate laboratory work.'],
      ['FR-196', 'Instructors shall monitor student progress.'],
      ['FR-197', 'Instructors shall provide feedback.'],
      ['FR-198', 'Instructors shall manage deadlines.'],
      ['FR-199', 'Instructors shall publish announcements.'],
    ]],
    ['14. ADMINISTRATION REQUIREMENTS', [
      ['FR-200', 'Provide administration dashboard.'],
      ['FR-201', 'Manage user accounts.'],
      ['FR-202', 'Manage permissions.'],
      ['FR-203', 'Manage courses.'],
      ['FR-204', 'Manage educational content.'],
      ['FR-205', 'Manage hardware inventory.'],
      ['FR-206', 'Manage laboratory assignments.'],
      ['FR-207', 'Manage examination settings.'],
      ['FR-208', 'Manage certification rules.'],
      ['FR-209', 'Manage system configuration.'],
      ['FR-210', 'Manage backups.'],
      ['FR-211', 'Manage audit logs.'],
      ['FR-212', 'Manage simulator configurations.'],
    ]],
    ['15. REPORTING AND ANALYTICS', [
      ['FR-213', 'Provide student performance reports.'],
      ['FR-214', 'Provide course completion reports.'],
      ['FR-215', 'Provide examination reports.'],
      ['FR-216', 'Provide laboratory reports.'],
      ['FR-217', 'Provide instructor activity reports.'],
      ['FR-218', 'Provide certification reports.'],
      ['FR-219', 'Provide learning difficulty analytics.'],
      ['FR-220', 'Support CSV exports.'],
      ['FR-221', 'Support PDF exports.'],
      ['FR-222', 'Support local analytics processing.'],
    ]],
    ['16. LOCAL AI REQUIREMENTS', [
      ['FR-223', 'Provide optional local educational assistant.'],
      ['FR-224', 'Explain engineering concepts.'],
      ['FR-225', 'Explain programming examples.'],
      ['FR-226', 'Assist with communication troubleshooting.'],
      ['FR-227', 'Generate supplementary educational questions.'],
      ['FR-228', 'Explain approved course content.'],
      ['FR-229', 'Identify learning gaps.'],
      ['FR-230', 'Provide performance recommendations.'],
      ['FR-231', 'Support offline local inference.'],
      ['FR-232', 'Clearly identify AI-generated educational advice.'],
      ['FR-233', 'Never treat AI advice as authorization for physical machine control or safety certification.'],
    ]],
  ];
  G.frCount = function () {
    return G.fr.reduce(function (a, g) { return a + g[1].length; }, 0);
  };

  /* The non-functional requirements: 46 items in 6 groups, reproduced from the document with its own
     identifiers and its own wording. */
  G.nfr = [
    ['17.1 Performance', [
      ['NFR-001', 'Normal educational pages should load within 3 seconds under the defined reference LAN workload.'],
      ['NFR-002', 'Initial deployment shall target 100 concurrent users.'],
      ['NFR-003', 'Architecture shall support scaling to 1,000 registered users.'],
      ['NFR-004', 'Normal database queries should complete within 1 second under the defined reference workload.'],
      ['NFR-005', 'Interactive simulations shall provide responsive feedback.'],
      ['NFR-006', 'Large educational files shall support efficient loading.'],
    ]],
    ['17.2 Reliability', [
      ['NFR-007', 'The system shall support continuous local operation.'],
      ['NFR-008', 'Core functions shall not require internet access.'],
      ['NFR-009', 'The system shall support database backups.'],
      ['NFR-010', 'The system shall support restoration.'],
      ['NFR-011', 'The system shall recover after unexpected restarts.'],
      ['NFR-012', 'The system shall maintain transaction consistency.'],
      ['NFR-013', 'The system shall log application failures.'],
    ]],
    ['17.3 Security', [
      ['NFR-014', 'Passwords shall use secure password hashing.'],
      ['NFR-015', 'The system shall enforce role-based access.'],
      ['NFR-016', 'The system shall validate inputs.'],
      ['NFR-017', 'The system shall protect against SQL injection.'],
      ['NFR-018', 'The system shall protect against cross-site scripting.'],
      ['NFR-019', 'The system shall protect against cross-site request forgery where applicable.'],
      ['NFR-020', 'The system shall implement secure session management.'],
      ['NFR-021', 'The system shall encrypt sensitive data in transit.'],
      ['NFR-022', 'The system shall support encrypted backups.'],
      ['NFR-023', 'The system shall isolate code execution.'],
      ['NFR-024', 'The system shall protect hardware credentials.'],
      ['NFR-025', 'The system shall maintain audit logs.'],
    ]],
    ['17.4 Usability', [
      ['NFR-026', 'The interface shall follow a consistent W3Schools-inspired design.'],
      ['NFR-027', 'The platform shall support beginners.'],
      ['NFR-028', 'Lessons shall use consistent layouts.'],
      ['NFR-029', 'Diagrams shall be readable.'],
      ['NFR-030', 'Code examples shall support copying.'],
      ['NFR-031', 'The system shall provide light and dark themes.'],
      ['NFR-032', 'The system shall support responsive layouts.'],
      ['NFR-033', 'The system shall provide keyboard accessibility.'],
      ['NFR-034', 'The system shall display understandable error messages.'],
    ]],
    ['17.5 Maintainability', [
      ['NFR-035', 'The system shall use modular architecture.'],
      ['NFR-036', 'Frontend and backend responsibilities shall be separated.'],
      ['NFR-037', 'APIs shall be documented.'],
      ['NFR-038', 'Source code shall use version control.'],
      ['NFR-039', 'The system shall support automated tests.'],
      ['NFR-040', 'Course modules shall be expandable.'],
      ['NFR-041', 'Database migrations shall be version-controlled.'],
    ]],
    ['17.6 Compatibility', [
      ['NFR-042', 'Support modern desktop browsers.'],
      ['NFR-043', 'Support common screen resolutions.'],
      ['NFR-044', 'Support common engineering document formats.'],
      ['NFR-045', 'Support common source-code formats.'],
      ['NFR-046', 'Support authorized local hardware integration.'],
    ]],
  ];
  G.nfrCount = function () {
    return G.nfr.reduce(function (a, g) { return a + g[1].length; }, 0);
  };

  /* The database rules: 12 items in 1 groups, reproduced from the document with its own
     identifiers and its own wording. */
  G.dbr = [
    ['19.3 Database Rules', [
      ['DBR-001', 'Every major entity shall have a unique primary key.'],
      ['DBR-002', 'Relational entities shall use appropriate foreign keys.'],
      ['DBR-003', 'The database shall maintain referential integrity.'],
      ['DBR-004', 'Passwords shall never be stored in plaintext.'],
      ['DBR-005', 'Examination history shall be retained according to policy.'],
      ['DBR-006', 'Course content shall support versioning.'],
      ['DBR-007', 'Learning progress shall be associated with users and learning objects.'],
      ['DBR-008', 'Certificate numbers shall be unique.'],
      ['DBR-009', 'Important activities shall be audited.'],
      ['DBR-010', 'The database shall support backup and restoration.'],
      ['DBR-011', 'The schema shall support future course expansion.'],
      ['DBR-012', 'Database migrations shall be documented.'],
    ]],
  ];
  G.dbrCount = function () {
    return G.dbr.reduce(function (a, g) { return a + g[1].length; }, 0);
  };

  /* The safety requirements: 14 items in 1 groups, reproduced from the document with its own
     identifiers and its own wording. */
  G.saf = [
    ['21. SAFETY REQUIREMENTS', [
      ['SAF-001', 'The system shall teach electrical isolation.'],
      ['SAF-002', 'The system shall teach protective grounding.'],
      ['SAF-003', 'The system shall teach overcurrent protection.'],
      ['SAF-004', 'Practical hazardous-voltage exercises shall require suitable facilities and supervision.'],
      ['SAF-005', 'The system shall teach machine guarding.'],
      ['SAF-006', 'The system shall teach emergency-stop principles.'],
      ['SAF-007', 'The system shall teach safety interlocks.'],
      ['SAF-008', 'The system shall distinguish standard PLC control from safety-rated control.'],
      ['SAF-009', 'The platform shall not automatically activate physical machinery during simulator exercises.'],
      ['SAF-010', 'Physical hardware control shall require explicit authorization.'],
      ['SAF-011', 'Educational simulations shall be separated from production systems.'],
      ['SAF-012', 'Loss of communication shall produce a defined safe response.'],
      ['SAF-013', 'Hardware exercises shall identify potential electrical and mechanical hazards.'],
      ['SAF-014', 'LoRa radio demonstrations shall follow regional regulations.'],
    ]],
  ];
  G.safCount = function () {
    return G.saf.reduce(function (a, g) { return a + g[1].length; }, 0);
  };

  /* The software testing requirements: 15 items in 1 groups, reproduced from the document with its own
     identifiers and its own wording. */
  G.tr = [
    ['23.1 Software Testing', [
      ['TR-001', 'Unit testing.'],
      ['TR-002', 'Integration testing.'],
      ['TR-003', 'Database testing.'],
      ['TR-004', 'Authentication testing.'],
      ['TR-005', 'Performance testing.'],
      ['TR-006', 'Security testing.'],
      ['TR-007', 'Browser compatibility testing.'],
      ['TR-008', 'Offline testing.'],
      ['TR-009', 'Backup testing.'],
      ['TR-010', 'Recovery testing.'],
      ['TR-011', 'Simulator testing.'],
      ['TR-012', 'Hardware integration testing.'],
      ['TR-013', 'Educational content testing.'],
      ['TR-014', 'Examination testing.'],
      ['TR-015', 'Certification testing.'],
    ]],
  ];
  G.trCount = function () {
    return G.tr.reduce(function (a, g) { return a + g[1].length; }, 0);
  };
  /* §6 — the fifteen schools, their topic lists and their practical projects, exactly as the
     document gives them: 288 topic lines and 16 practical projects in all. The slug on each is
     this site’s own, used in page URLs; every other field is the document’s wording. Schools 14
     and 15 close with a requirement sentence instead of a practical project, and that sentence
     is kept in `note`. */
  G.schools = [
    {
      code: 'S01', clause: '6.1', slug: 'electrical',
      title: 'Electrical and Electronics Engineering Foundations',
      lead: 'The school shall cover:',
      topics: [
        'Introduction to electrical engineering.',
        'Voltage, current and resistance.',
        'Ohm\'s law.',
        'Electrical power and energy.',
        'Series and parallel circuits.',
        'Electronic components.',
        'Resistors and capacitors.',
        'Diodes and transistors.',
        'Relays.',
        'Digital electronics.',
        'Analog electronics.',
        'Binary and hexadecimal systems.',
        'Power supplies.',
        'Multimeters.',
        'Oscilloscopes.',
        'Electrical grounding.',
        'Electrical safety.',
        'Basic circuit construction.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Industrial sensor measurement circuit.',
      ],
      note: null
    },
    {
      code: 'S02', clause: '6.2', slug: 'automation',
      title: 'Industrial Automation Fundamentals',
      lead: 'The school shall cover:',
      topics: [
        'Industrial automation architecture.',
        'Open-loop control.',
        'Closed-loop control.',
        'Sensors and transducers.',
        'Digital inputs and outputs.',
        'Analog inputs and outputs.',
        'Temperature sensors.',
        'Pressure sensors.',
        'Flow sensors.',
        'Level sensors.',
        'Proximity sensors.',
        'Photoelectric sensors.',
        'Relays and contactors.',
        'Solenoid valves.',
        'Electric motors.',
        'Control panels.',
        'Industrial wiring.',
        'Grounding and shielding.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Automatic temperature-controlled ventilation system.',
      ],
      note: null
    },
    {
      code: 'S03', clause: '6.3', slug: 'comms',
      title: 'Industrial Communication Fundamentals',
      lead: 'The school shall cover:',
      topics: [
        'Serial communication.',
        'Parallel communication.',
        'UART.',
        'Synchronous communication.',
        'Asynchronous communication.',
        'Binary data.',
        'Hexadecimal data.',
        'Communication frames.',
        'Packets.',
        'Baud rates.',
        'Data bits.',
        'Stop bits.',
        'Parity.',
        'Half-duplex communication.',
        'Full-duplex communication.',
        'Communication addressing.',
        'CRC.',
        'Checksum.',
        'Industrial network topology.',
        'Communication troubleshooting.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Serial communication monitoring application.',
      ],
      note: null
    },
    {
      code: 'S04', clause: '6.4', slug: 'rs485',
      title: 'RS485 Communication Engineering',
      lead: 'The school shall cover:',
      topics: [
        'RS485 introduction.',
        'RS232 versus RS422 versus RS485.',
        'Differential signaling.',
        'A/B signal conventions.',
        'Two-wire communication.',
        'Four-wire communication.',
        'Half-duplex operation.',
        'Full-duplex operation.',
        'RS485 transceiver ICs.',
        'MAX485 and compatible devices.',
        'Network topology.',
        'Bus termination.',
        'Biasing resistors.',
        'Cable selection.',
        'Node loading.',
        'Grounding.',
        'Shielding.',
        'Galvanic isolation.',
        'Surge protection.',
        'Arduino integration.',
        'ESP32 integration.',
        'Raspberry Pi integration.',
        'PLC integration.',
        'Diagnostics.',
        'Commissioning.',
      ],
      projectLabel: 'Practical projects:',
      projects: [
        'Two-node RS485 communication.',
        'Multi-device RS485 network.',
        'Industrial sensor monitoring.',
        'RS485 energy monitoring.',
      ],
      note: null
    },
    {
      code: 'S05', clause: '6.5', slug: 'modbus',
      title: 'Modbus Communication Masterclass',
      lead: 'The school shall cover:',
      topics: [
        'Modbus architecture.',
        'Modbus RTU.',
        'Modbus ASCII.',
        'Modbus TCP.',
        'Client-server terminology.',
        'Device addressing.',
        'Coils.',
        'Discrete inputs.',
        'Input registers.',
        'Holding registers.',
        'Function codes.',
        'Read operations.',
        'Write operations.',
        'Exception responses.',
        'CRC-16.',
        'Register mapping.',
        'Signed and unsigned integers.',
        'Floating-point conversion.',
        'Byte and word ordering.',
        'Polling.',
        'Communication timeouts.',
        'Troubleshooting.',
        'PLC Modbus integration.',
        'Python Modbus programming.',
        'Node.js Modbus programming.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Five-device Modbus RTU monitoring network.',
      ],
      note: null
    },
    {
      code: 'S06', clause: '6.6', slug: 'lora',
      title: 'LoRa Wireless Communication Engineering',
      lead: 'The school shall cover:',
      topics: [
        'Wireless communication fundamentals.',
        'Radio frequency fundamentals.',
        'Regional frequency bands.',
        'LoRa modulation.',
        'Chirp Spread Spectrum.',
        'Spreading factor.',
        'Bandwidth.',
        'Coding rate.',
        'Transmit power.',
        'Antenna engineering.',
        'Link budget.',
        'RSSI.',
        'SNR.',
        'SX1276.',
        'SX1278.',
        'SX1262.',
        'ESP32 LoRa.',
        'Arduino LoRa.',
        'Raspberry Pi LoRa.',
        'Point-to-point communication.',
        'Packet structure.',
        'Packet validation.',
        'Packet loss.',
        'Collision handling.',
        'Wireless security.',
        'Radio optimization.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Long-range wireless environmental monitoring.',
      ],
      note: null
    },
    {
      code: 'S07', clause: '6.7', slug: 'lorawan',
      title: 'LoRaWAN Network Engineering',
      lead: 'The school shall cover:',
      topics: [
        'LoRa versus LoRaWAN.',
        'Network architecture.',
        'End devices.',
        'Gateways.',
        'Network servers.',
        'Join servers.',
        'Application servers.',
        'OTAA.',
        'ABP.',
        'Device identifiers.',
        'Session keys.',
        'Class A.',
        'Class B.',
        'Class C.',
        'Uplink communication.',
        'Downlink communication.',
        'Adaptive Data Rate.',
        'Payload encoding.',
        'Regional parameters.',
        'Airtime.',
        'Duty-cycle limitations.',
        'Gateway management.',
        'Network deployment.',
        'Local LoRaWAN servers.',
        'Troubleshooting.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Private local LoRaWAN sensor network.',
      ],
      note: null
    },
    {
      code: 'S08', clause: '6.8', slug: 'plc',
      title: 'PLC Fundamentals',
      lead: 'The school shall cover:',
      topics: [
        'PLC introduction.',
        'PLC architecture.',
        'CPU modules.',
        'Power supply modules.',
        'Digital input modules.',
        'Digital output modules.',
        'Analog input modules.',
        'Analog output modules.',
        'PLC memory.',
        'PLC scan cycles.',
        'Input and output addressing.',
        'PLC wiring.',
        'PLC installation.',
        'PLC selection.',
        'PLC communication.',
        'PLC diagnostics.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'PLC-controlled water pump.',
      ],
      note: null
    },
    {
      code: 'S09', clause: '6.9', slug: 'plclang',
      title: 'PLC Programming Languages',
      lead: 'The school shall teach IEC 61131-3 programming concepts:',
      topics: [
        'Ladder Diagram.',
        'Function Block Diagram.',
        'Structured Text.',
        'Sequential Function Chart.',
        'Legacy Instruction List concepts.',
        'Variables.',
        'Data types.',
        'Boolean operations.',
        'Comparisons.',
        'Mathematical operations.',
        'Timers.',
        'Counters.',
        'Latching.',
        'Interlocking.',
        'Function blocks.',
        'Reusable program structures.',
        'State machines.',
        'Debugging.',
        'Program monitoring.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Automated conveyor belt.',
      ],
      note: null
    },
    {
      code: 'S10', clause: '6.10', slug: 'plcadv',
      title: 'Advanced PLC Control Engineering',
      lead: 'The school shall cover:',
      topics: [
        'Advanced ladder programming.',
        'Task scheduling.',
        'Interrupt processing.',
        'High-speed counters.',
        'Pulse generation.',
        'Encoders.',
        'Analog processing.',
        '4–20 mA.',
        '0–10 V.',
        'PID control.',
        'PID tuning.',
        'Cascade control.',
        'Motor control.',
        'VFD integration.',
        'Servo control.',
        'Motion control.',
        'Sequence control.',
        'Recipe management.',
        'Data logging.',
        'Alarm management.',
        'Fault diagnosis.',
        'Redundancy concepts.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'PID-controlled water temperature system.',
      ],
      note: null
    },
    {
      code: 'S11', clause: '6.11', slug: 'plcnet',
      title: 'PLC Communication and Networking',
      lead: 'The school shall cover:',
      topics: [
        'PLC-to-PLC communication.',
        'PLC-to-HMI communication.',
        'PLC-to-SCADA communication.',
        'PLC and RS485.',
        'PLC and Modbus RTU.',
        'PLC and Modbus TCP.',
        'PLC and LoRa gateways.',
        'Industrial Ethernet.',
        'OPC UA.',
        'MQTT.',
        'Protocol gateways.',
        'Network addressing.',
        'Network diagnostics.',
        'Communication redundancy.',
        'Industrial cybersecurity.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Remote PLC sensor monitoring.',
      ],
      note: null
    },
    {
      code: 'S12', clause: '6.12', slug: 'scada',
      title: 'HMI and SCADA',
      lead: 'The school shall cover:',
      topics: [
        'HMI architecture.',
        'HMI screen design.',
        'Graphical components.',
        'Alarm visualization.',
        'Historical trends.',
        'Real-time monitoring.',
        'SCADA architecture.',
        'Data acquisition.',
        'PLC integration.',
        'Database integration.',
        'User authentication.',
        'Permissions.',
        'Reporting.',
        'Offline SCADA.',
        'Troubleshooting.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Complete production-line SCADA application.',
      ],
      note: null
    },
    {
      code: 'S13', clause: '6.13', slug: 'iiot',
      title: 'Industrial IoT and Intelligent Automation',
      lead: 'The school shall cover:',
      topics: [
        'Industrial IoT fundamentals.',
        'Edge computing.',
        'Industrial gateways.',
        'MQTT.',
        'Local brokers.',
        'Python industrial programming.',
        'Node.js industrial programming.',
        'Database integration.',
        'Time-series data.',
        'Local AI inference.',
        'Predictive maintenance.',
        'Anomaly detection.',
        'Equipment condition monitoring.',
        'Energy optimization.',
        'Digital twins.',
        'Industrial visualization.',
      ],
      projectLabel: 'Practical project:',
      projects: [
        'Local industrial intelligence platform.',
      ],
      note: null
    },
    {
      code: 'S14', clause: '6.14', slug: 'safety',
      title: 'Industrial Safety and Cybersecurity',
      lead: 'The school shall cover:',
      topics: [
        'Electrical safety.',
        'Machine safety.',
        'Emergency-stop systems.',
        'Safety relays.',
        'Safety PLCs.',
        'Safety interlocks.',
        'Risk assessment.',
        'Functional safety.',
        'IEC 61508.',
        'IEC 62061.',
        'ISO 13849.',
        'IEC 62443.',
        'Industrial network segmentation.',
        'Secure access.',
        'PLC program protection.',
        'Backup and recovery.',
        'Commissioning.',
      ],
      projectLabel: null,
      projects: [],
      note: 'Safety-related learning shall distinguish ordinary control systems from properly engineered and validated safety systems.'
    },
    {
      code: 'S15', clause: '6.15', slug: 'projects',
      title: 'Professional Engineering Projects',
      lead: 'The school shall include:',
      topics: [
        'Water tank automation.',
        'Automatic irrigation.',
        'Industrial conveyor control.',
        'RS485 sensor networks.',
        'Modbus energy monitoring.',
        'LoRa agricultural monitoring.',
        'LoRaWAN environmental monitoring.',
        'PLC motor control.',
        'Remote pump monitoring.',
        'Integrated PLC and SCADA.',
        'Complete PLC + RS485 + LoRa industrial system.',
      ],
      projectLabel: null,
      projects: [],
      note: 'The final project shall require engineering documentation, design, programming, testing, commissioning and demonstration.'
    },
  ];
  G.schoolCount = function () { return G.schools.length; };
  G.topicCount = function () {
    return G.schools.reduce(function (a, s) { return a + s.topics.length; }, 0);
  };
  G.schoolProjectCount = function () {
    return G.schools.reduce(function (a, s) { return a + s.projects.length; }, 0);
  };
  G.school = function (slug) {
    for (var i = 0; i < G.schools.length; i++) {
      if (G.schools[i].slug === slug || G.schools[i].code === slug) return G.schools[i];
    }
    return null;
  };

  /* §7.2 — the hardware the document asks a laboratory to hold, in its seven categories. */
  G.hardware = [
    ['Computing', ['Local server.', 'Student workstations.', 'Instructor workstation.',
      'Ethernet switch.', 'UPS.', 'Engineering displays.']],
    ['Microcontrollers', ['Arduino Uno.', 'Arduino Mega.', 'ESP32.', 'Raspberry Pi.',
      'USB programmers.', 'Breadboards.']],
    ['RS485', ['MAX485.', 'Isolated RS485 transceivers.', 'USB-to-RS485 adapters.',
      'Twisted-pair cables.', 'Termination resistors.', 'Biasing networks.',
      'Communication analyzers.']],
    ['LoRa', ['SX1276.', 'SX1278.', 'SX1262.', 'ESP32 LoRa boards.', 'Antennas.',
      'LoRa gateways.', 'Local LoRaWAN servers.']],
    ['PLC', ['Siemens S7-1200.', 'Siemens S7-1500.', 'Other compatible manufacturer PLCs.',
      'Digital I/O modules.', 'Analog I/O modules.', 'Communication modules.',
      'Programming workstation.']],
    ['Sensors', ['Temperature.', 'Humidity.', 'Pressure.', 'Flow.', 'Level.', 'Proximity.',
      'Photoelectric.', 'Ultrasonic.', 'Soil moisture.', 'Encoder.']],
    ['Actuators', ['Relays.', 'Contactors.', 'Solenoid valves.', 'DC motors.', 'Stepper motors.',
      'Servo motors.', 'VFDs.', 'Indicator lamps.', 'Buzzers.']]
  ];
  G.hardwareCount = function () {
    return G.hardware.reduce(function (a, g) { return a + g[1].length; }, 0);
  };

  /* §12.1 and §25 — the six certification levels. The document states this table twice, once in
     each clause, with identical rows; the second statement adds the assessment weighting below. */
  G.certLevels = [
    [1, 'Industrial Engineering Foundation', '01\u201303', ['electrical', 'automation', 'comms']],
    [2, 'Industrial Communication Technician', '04\u201307', ['rs485', 'modbus', 'lora', 'lorawan']],
    [3, 'PLC Programming Technician', '08\u201309', ['plc', 'plclang']],
    [4, 'Advanced PLC Control Engineer', '10\u201311', ['plcadv', 'plcnet']],
    [5, 'Industrial Automation Integration Engineer', '12\u201314', ['scada', 'iiot', 'safety']],
    [6, 'Professional Industrial Automation Project', '15', ['projects']]
  ];
  G.certCaveat = 'Certificates shall represent ICAA educational achievements and shall not be ' +
    'misrepresented as government licenses or vendor certifications.';
  G.certCaveatNote = 'That sentence is the document\u2019s, in clause 12.1. This site issues no ' +
    'certificates of any kind, so the levels below are read here as a map of what the curriculum ' +
    'is meant to add up to, not as an award scheme.';

  /* §25 — the suggested weighting. The document labels it suggested, and so does this site. */
  G.assessment = [
    ['Theoretical examinations', 20],
    ['Programming exercises', 20],
    ['Communication laboratories', 20],
    ['Practical hardware examinations', 20],
    ['Final engineering project', 20]
  ];
  G.assessmentNote = 'Suggested passing score: 70%, with mandatory completion of required ' +
    'practical and safety assessments. The five weights above are the document\u2019s suggestion ' +
    'and sum to 100%.';

  /* §18.1 — the twelve user interfaces the document requires. */
  G.uiScreens = [
    'Student dashboard.',
    'Instructor dashboard.',
    'Administrator dashboard.',
    'Course navigation.',
    'Lesson viewer.',
    'Code editor.',
    'Simulator workspace.',
    'Laboratory workspace.',
    'Examination interface.',
    'Progress dashboard.',
    'Certificate viewer.',
    'Reporting interface.',
  ];

  /* §18.2 — the nine hardware interfaces. */
  G.hwInterfaces = [
    'Arduino through USB serial.',
    'ESP32 through USB serial and supported network interfaces.',
    'Raspberry Pi through USB, GPIO and Ethernet.',
    'PLC through supported industrial communication interfaces.',
    'RS485 through compatible transceivers.',
    'LoRa through supported radio modules.',
    'LoRaWAN through compatible gateways.',
    'Sensors through digital, analog and serial interfaces.',
    'HMI through supported industrial protocols.',
  ];

  /* §18.3 — the ten software interfaces. */
  G.swInterfaces = [
    'Python applications.',
    'Node.js applications.',
    'C/C++ programs.',
    'PLC programming environments.',
    'Modbus libraries.',
    'Serial communication services.',
    'Local LoRaWAN network servers.',
    'MQTT brokers.',
    'OPC UA servers.',
    'Local databases.',
  ];

  /* §18.4 — the thirteen communication interfaces the platform is to teach and support. */
  G.commInterfaces = [
    'UART.',
    'RS232.',
    'RS422.',
    'RS485.',
    'Modbus RTU.',
    'Modbus ASCII.',
    'Modbus TCP.',
    'LoRa.',
    'LoRaWAN.',
    'Ethernet TCP/IP.',
    'MQTT.',
    'OPC UA.',
    'WebSocket.',
  ];

  /* §19.2 — the required tables, in the document’s nine groups. */
  G.tables = [
    ['Identity', ['users', 'roles', 'permissions', 'user_roles', 'role_permissions', 'user_groups', 'user_group_members']],
    ['Course Management', ['courses', 'schools', 'chapters', 'lessons', 'lesson_contents', 'lesson_media', 'lesson_prerequisites', 'content_versions']],
    ['Exercises', ['exercises', 'exercise_submissions', 'code_submissions']],
    ['Simulators', ['simulator_types', 'simulator_configurations', 'simulator_sessions', 'simulator_devices', 'simulator_events']],
    ['Examinations', ['question_banks', 'questions', 'examinations', 'examination_questions', 'examination_attempts', 'examination_answers']],
    ['Laboratories', ['laboratory_projects', 'laboratory_equipment', 'laboratory_submissions', 'equipment_maintenance', 'hardware_connections', 'hardware_connection_logs']],
    ['Learning Progress', ['student_progress', 'lesson_bookmarks', 'student_notes']],
    ['Certification', ['certification_levels', 'certificates', 'certificate_verifications']],
    ['Administration', ['system_settings', 'audit_logs', 'notifications', 'announcements', 'instructor_assignments', 'report_exports']],
  ];
  G.tableCount = function () {
    return G.tables.reduce(function (a, g) { return a + g[1].length; }, 0);
  };
  G.dbTech = [
    'MySQL for multi-user local server deployment.',
    'SQLite for standalone local deployment.'
  ];
  G.dbAbstraction = 'The application shall use database abstraction to support both configurations.';

  /* §20.1 — the recommended technology stack, fourteen rows. */
  G.stack = [
    ['Frontend', 'Next.js'],
    ['Language', 'TypeScript'],
    ['UI', 'Material-UI'],
    ['Backend', 'Node.js'],
    ['API framework', 'Express.js'],
    ['Database', 'MySQL / SQLite'],
    ['Real-time', 'WebSocket'],
    ['Code editor', 'Monaco Editor'],
    ['Engineering computation', 'Python'],
    ['Hardware programming', 'C/C++'],
    ['PLC programming', 'IEC 61131-3'],
    ['Graphics', 'SVG / Three.js'],
    ['Charts', 'Recharts or equivalent'],
    ['Version control', 'Git'],
  ];
  G.stackNote = 'Exact runtime and dependency versions shall be locked during technical implementation.';

  /* §20.4 — the REST base path and the fifteen required API modules. */
  G.apiBase = '/api/v1/';
  G.apiModules = [
    'Authentication API.',
    'User API.',
    'Course API.',
    'School API.',
    'Chapter API.',
    'Lesson API.',
    'Exercise API.',
    'Examination API.',
    'Laboratory API.',
    'Simulator API.',
    'Hardware API.',
    'Progress API.',
    'Certificate API.',
    'Reporting API.',
    'Administration API.',
  ];
  G.apiRealtime = 'WebSocket shall support real-time simulator events, communication monitoring, hardware status and notifications.';

  /* §20.5 — the local hardware gateway and the ten things it must support. */
  G.gatewayRule = 'Physical devices shall communicate through a dedicated local hardware gateway.';
  G.gateway = [
    'Device registration.',
    'Port discovery.',
    'Serial communication.',
    'RS485 communication.',
    'Modbus communication.',
    'LoRa gateway communication.',
    'PLC adapters.',
    'Connection monitoring.',
    'Diagnostic logging.',
    'Access control.',
  ];

  /* §22 — the thirteen documentation sets. */
  G.docs = [
    'Complete course manuals.',
    'Electrical diagrams.',
    'RS485 technical manuals.',
    'Modbus protocol manuals.',
    'LoRa technical manuals.',
    'LoRaWAN architecture manuals.',
    'PLC programming manuals.',
    'HMI manuals.',
    'SCADA manuals.',
    'Hardware manuals.',
    'Safety manuals.',
    'Project manuals.',
    'Troubleshooting manuals.',
  ];
  G.docsRule = 'Content shall be technically reviewed, version-controlled and referenced.';

  /* §23.2 to §23.4 — the communication and PLC test cases the document lists. */
  G.testCases = [
    ['23.2 RS485 Testing', [
      'Correct communication.',
      'Incorrect baud rates.',
      'Incorrect parity.',
      'Incorrect stop bits.',
      'Invalid addresses.',
      'Missing termination.',
      'Incorrect biasing.',
      'Communication noise.',
      'Disconnected devices.',
      'Duplicate addresses.',
      'CRC errors.',
      'Timeouts.',
    ]],
    ['23.3 LoRa Testing', [
      'Successful transmission.',
      'Packet loss.',
      'Low RSSI.',
      'Different spreading factors.',
      'Different bandwidths.',
      'Antenna configuration.',
      'Frequency configuration.',
      'Interference scenarios.',
      'Authentication errors.',
      'Airtime constraints.',
    ]],
    ['23.4 PLC Testing', [
      'Digital I/O.',
      'Analog I/O.',
      'Timers.',
      'Counters.',
      'Interlocking.',
      'Sequence control.',
      'PID.',
      'Communication failure.',
      'Sensor failure.',
      'Safe-state behavior in an appropriate validated environment.',
    ]],
  ];
  G.testCaseCount = function () {
    return G.testCases.reduce(function (a, g) { return a + g[1].length; }, 0);
  };

  /* §24 — the nine development phases. */
  G.roadmap = [
    ['Phase 1', 'Requirements and Architecture', [
      'Finalize SRS.',
      'Finalize SAD.',
      'Finalize HAD.',
      'Finalize DBD.',
      'Finalize ICD.',
      'Define development environment.',
      'Design UI/UX.',
    ]],
    ['Phase 2', 'Core Platform', [
      'User management.',
      'Authentication.',
      'Roles and permissions.',
      'Course management.',
      'School management.',
      'Chapter management.',
      'Lesson management.',
      'Student dashboard.',
    ]],
    ['Phase 3', 'Interactive Education', [
      'Lesson renderer.',
      'Code editor.',
      'Exercises.',
      'Examinations.',
      'Learning progress.',
      'Instructor dashboard.',
    ]],
    ['Phase 4', 'Communication Simulators', [
      'RS485 simulator.',
      'Modbus simulator.',
      'LoRa simulator.',
      'LoRaWAN simulator.',
      'Communication packet analyzer.',
    ]],
    ['Phase 5', 'PLC Laboratories', [
      'PLC simulator.',
      'Ladder editor.',
      'Structured Text exercises.',
      'Digital and analog simulation.',
      'PID simulation.',
      'Motor control simulation.',
    ]],
    ['Phase 6', 'Hardware Integration', [
      'Arduino integration.',
      'ESP32 integration.',
      'Raspberry Pi integration.',
      'RS485 integration.',
      'LoRa integration.',
      'PLC integration.',
    ]],
    ['Phase 7', 'HMI, SCADA and IIoT', [
      'HMI learning environment.',
      'SCADA simulation.',
      'MQTT integration.',
      'Local databases.',
      'Industrial monitoring.',
    ]],
    ['Phase 8', 'Certification and Administration', [
      'Examination management.',
      'Practical assessment.',
      'Certificate generation.',
      'QR verification.',
      'Reports and analytics.',
    ]],
    ['Phase 9', 'Validation and Production', [
      'Security testing.',
      'Performance testing.',
      'Offline testing.',
      'Hardware testing.',
      'Documentation.',
      'Installation package.',
      'Production deployment.',
    ]],
  ];
  G.roadmapStepCount = function () {
    return G.roadmap.reduce(function (a, p) { return a + p[2].length; }, 0);
  };

  /* §26 — the twenty-six deliverables. */
  G.deliverables = [
    ['D-001', 'SRS'],
    ['D-002', 'SAD'],
    ['D-003', 'HAD'],
    ['D-004', 'DBD'],
    ['D-005', 'ICD'],
    ['D-006', 'API Specification'],
    ['D-007', 'Technical Design Document'],
    ['D-008', 'Complete Curriculum'],
    ['D-009', 'Lesson Content Library'],
    ['D-010', 'RS485 Simulator'],
    ['D-011', 'Modbus Simulator'],
    ['D-012', 'LoRa Simulator'],
    ['D-013', 'LoRaWAN Simulator'],
    ['D-014', 'PLC Simulator'],
    ['D-015', 'Interactive Programming Environment'],
    ['D-016', 'Hardware Gateway'],
    ['D-017', 'HMI/SCADA Learning Environment'],
    ['D-018', 'Examination System'],
    ['D-019', 'Certification System'],
    ['D-020', 'Administration Manual'],
    ['D-021', 'Instructor Manual'],
    ['D-022', 'Student Manual'],
    ['D-023', 'Testing Documentation'],
    ['D-024', 'Installation Manual'],
    ['D-025', 'Backup and Recovery Manual'],
    ['D-026', 'Production Release'],
  ];

  /* §27 — the ten system constraints. */
  G.constraints = [
    'Internet shall not be mandatory for core educational functions.',
    'Physical PLC programming may require vendor-specific software.',
    'Hardware integration shall depend on supported drivers and operating-system permissions.',
    'LoRa devices shall follow regional radio regulations.',
    'PLC simulations shall not substitute for validation on actual PLC hardware.',
    'Safety-related training shall not constitute automatic safety certification.',
    'Physical control shall require separate authorization.',
    'Third-party software licenses shall be respected.',
    'Hardware documentation shall identify specific models.',
    'Offline installations shall include required educational content and software dependencies.',
  ];

  /* §28 — the twenty future modules. */
  G.expansion = [
    'CAN Bus.',
    'PROFIBUS.',
    'PROFINET.',
    'EtherNet/IP.',
    'EtherCAT.',
    'IO-Link.',
    'BACnet.',
    'DNP3.',
    'Industrial Ethernet.',
    'Industrial robotics.',
    'CNC automation.',
    'Motion control.',
    'Machine vision.',
    'Autonomous mobile robots.',
    'Industrial AI.',
    'Predictive maintenance.',
    'Digital twins.',
    'Smart manufacturing.',
    'Smart agriculture.',
    'Building automation.',
  ];

  /* §30 — the closing definition. */
  G.productObjective = 'Develop a complete professional interactive engineering education platform that teaches industrial communication, wireless networking, PLC programming and industrial automation from zero to expert.';
  G.coreTech = [
    'Electrical Engineering.',
    'Electronics.',
    'Industrial Automation.',
    'RS485.',
    'Modbus RTU / ASCII / TCP.',
    'LoRa.',
    'LoRaWAN.',
    'Arduino.',
    'ESP32.',
    'Raspberry Pi.',
    'PLC.',
    'Ladder Diagram.',
    'Function Block Diagram.',
    'Structured Text.',
    'HMI.',
    'SCADA.',
    'Industrial IoT.',
    'MQTT.',
    'OPC UA.',
    'Industrial AI.',
  ];
  G.coreCapabilities = [
    'W3Schools-style interactive education.',
    'Professional technical lessons.',
    'Engineering diagrams.',
    'Programming editor.',
    'Communication simulators.',
    'PLC simulators.',
    'Hardware laboratories.',
    'Practical engineering projects.',
    'Examinations.',
    'Certification.',
    'Local AI assistance.',
    'Offline deployment.',
  ];
  G.finalObjective = 'Build a comprehensive industrial engineering academy where learners can progress from understanding basic electrical circuits to designing, programming, integrating, testing and commissioning complete industrial communication and automation systems.';

  /* §20.2 and §20.3 — the module trees, as the document draws them. */
  G.frontendTree = [
    'frontend/', '  src/', '    app/', '    components/', '    modules/', '      courses/',
    '      schools/', '      rs485/', '      modbus/', '      lora/', '      lorawan/',
    '      plc/', '      scada/', '      laboratories/', '    services/', '    hooks/',
    '    types/', '    utilities/'
  ];
  G.backendTree = [
    'backend/', '  src/', '    config/', '    controllers/', '    routes/', '    services/',
    '    repositories/', '    middleware/', '    models/', '    validators/',
    '    authentication/', '    modules/', '    hardware/', '    websocket/', '    database/',
    '    tests/'
  ];
  G.treeNote = 'The document draws both trees as directory listings. They are reproduced here as ' +
    'the shape the document asks a Next.js and Node.js implementation to take. This site is neither: ' +
    'it is static files opened from a folder, with no build step and no server, so the trees are ' +
    'printed as part of the specification and not as a description of anything in this repository.';

  /* §29 — the eighteen final acceptance criteria, each with the verdict this edition earns against
     it and the reason for that verdict. The criteria are the document’s; the verdicts and reasons
     are this site’s own assessment, and they are labelled as such wherever they appear. */
  G.acceptance = [
    [1, 'All 15 initial schools are implemented.', 'met in this edition',
      'All fifteen schools appear as courses, with every one of the 288 topic lines the document ' +
      'lists carried into a lesson and taught there. Nothing in clause 6 was dropped or merged.'],
    [2, 'Course management operates correctly.', 'not met, and deliberately so',
      'There is no course management: no authoring interface, no publication workflow, no revision ' +
      'history. The curriculum is written into data files and shipped. A static site opened from a ' +
      'folder cannot manage courses, and pretending otherwise would be the only dishonest option.'],
    [3, 'Interactive lessons operate correctly.', 'partly met',
      'Lessons render under the document\u2019s own thirteen headings, the knowledge checks reveal ' +
      'their answers in the browser, and every lesson that carries a calculator runs it live on the ' +
      'page. What is missing is the part that needs an account: completion tracking, bookmarks and ' +
      'personal notes all require storage this site does not have.'],
    [4, 'User management operates correctly.', 'not met, and deliberately so',
      'There are no accounts, no roles and no authentication. Clause 3 is reproduced in full on the ' +
      'specification page so a reader can see what a real deployment would owe, and none of it is built.'],
    [5, 'Programming exercises operate correctly.', 'partly met',
      'Every generated program on this site is real source that was put through a compiler or an ' +
      'interpreter when the build record was made, and the record says which. There is no in-browser ' +
      'editor, no submission and no automatic marking, so the exercise loop of clause 9 is absent.'],
    [6, 'RS485 simulator passes testing.', 'partly met',
      'Build 1 carries a segment engine that computes idle differential voltage, unit-load budget, ' +
      'stub limits and bias resistor values, and its self-tests ran. There is no interactive bus ' +
      'with several virtual devices, frame display and injected faults, which is what clause 8.1 asks for.'],
    [7, 'Modbus simulator passes testing.', 'partly met',
      'Build 2 is a working Modbus RTU frame engine: CRC-16, function codes 01, 03, 06 and 16, ' +
      'exception responses and the three-and-a-half character gap, checked against the protocol ' +
      'specification\u2019s own worked example. It is a library and a service, not the client/server ' +
      'workspace clause 8.2 describes.'],
    [8, 'LoRa simulator passes testing.', 'partly met',
      'Build 3 implements the airtime and link-budget arithmetic from the SX1276 data sheet and ' +
      'checks it against Semtech\u2019s published worked values. Packet loss, interference and antenna ' +
      'scenarios are taught and calculated, not simulated.'],
    [9, 'LoRaWAN simulator passes testing.', 'partly met',
      'Build 4 schedules Class A uplinks under a per-sub-band duty cycle with frame counters and an ' +
      'ADR data-rate table, and replays a day of traffic against a database. There is no gateway or ' +
      'network-server simulation, and no OTAA join exchange.'],
    [10, 'PLC simulator passes testing.', 'partly met',
      'Build 5 is a scan-cycle engine: rungs evaluated in order, TON and TOF timers, up and down ' +
      'counters, interlocks and a sequence state machine, with a determinism test that replays the ' +
      'same input trace twice. There is no ladder editor and no graphical rung display.'],
    [11, 'Hardware integration passes supported-device testing.', 'taught, not built',
      'The firmware for builds 1, 2, 3, 5 and 6 compiles cleanly for the ATmega328P with warnings ' +
      'enabled, and the build record names the compiler and its version. Nothing was flashed to a ' +
      'board, no RS485 segment was wired, no radio transmitted and no PLC was connected. Every ' +
      'hardware claim on this site is a compile-time claim.'],
    [12, 'Examination management operates correctly.', 'partly met',
      'Each lesson carries knowledge checks with worked answers, and the final school carries a ' +
      'project brief. There are no attempts, time limits, randomised selection, grading records or ' +
      'question banks, because all of those need a server and an account.'],
    [13, 'Certification management operates correctly.', 'not met, and deliberately so',
      'This site issues nothing. The six levels of clause 12.1 are printed as a map of what the ' +
      'curriculum is meant to add up to; no certificate, number or QR code is generated, and the ' +
      'document\u2019s own warning against misrepresenting such certificates is printed beside them.'],
    [14, 'Offline deployment is verified.', 'met in this edition',
      'The whole site opens from a folder with no network of any kind. The test page asserts it: no ' +
      'page references a remote stylesheet, script, font or image, and the libraries are vendored. ' +
      'This is the one acceptance criterion the site meets more completely than a server deployment could.'],
    [15, 'Database backup and restoration are verified.', 'partly met',
      'For build 7\u2019s historian only. The build record shows a SQLite database written, backed up ' +
      'with the driver\u2019s own backup call, restored into a fresh file and compared row for row. ' +
      'The platform database of clause 19, with its 47 tables, does not exist here at all.'],
    [16, 'Security testing is passed.', 'partly met',
      'The escaping helper is tested against the usual injection shapes, the calculators refuse ' +
      'out-of-range and non-numeric input, and the test page checks both. There is no authentication ' +
      'to test, no session handling and no transport, so most of clause 17.3 has nothing to aim at.'],
    [17, 'Safety requirements are verified.', 'partly met',
      'The fourteen SAF items are taught, each against the lesson that carries it, and build 6 ' +
      'implements the defined safe response to loss of communication required by SAF-012. Its ' +
      'service self-test ran and shows both outputs dropping — the control output to zero and the ' +
      'enable contact open — for all three of the faults it watches for. The host C++ test asserts ' +
      'the same thing and has never been compiled, because this machine has no host compiler. ' +
      'No safety-rated system was engineered or validated, ' +
      'and the document\u2019s distinction between ordinary and safety-rated control is repeated on ' +
      'every page that touches it.'],
    [18, 'Technical documentation is complete.', 'partly met',
      'Each build carries a bill of materials, a wiring table, a pin table and a verification record ' +
      'with file hashes. None of the five documents clause 24 names \u2014 SAD, HAD, DBD, ICD and the ' +
      'API specification \u2014 was written, and this site does not pretend to have written them.']
  ];
  G.acceptanceBy = function (verdict) {
    return G.acceptance.filter(function (a) { return a[2] === verdict; });
  };

  /* Where each clause of the document ended up on this site. The left column is the document; the
     right is this site, and it says plainly when the answer is "nowhere". */
  G.trace = [
    ['1. Introduction', 'The academy overview page opens with the document\u2019s purpose and its sixteen objectives, quoted.',
      'reproduced'],
    ['2. Overall System Description', 'The twelve integrations and six deployment modes are printed on the specification page. No architecture was implemented.',
      'reproduced'],
    ['3. User Management', 'Reproduced in full, built in no part. There are no accounts on this site.',
      'none'],
    ['4. Course Management', 'The hierarchy of courses, schools, chapters and lessons is the shape of the curriculum data, so FR-015 to FR-018 are met structurally. The authoring and publication requirements are not built.',
      'partly'],
    ['5. Interactive Learning', 'The thirteen-item lesson structure is the structure of every lesson page in this academy. FR-031, FR-032, FR-033, FR-034, FR-038, FR-040, FR-041, FR-042, FR-043 are met; the account-bound items are not.',
      'partly'],
    ['6. Complete Course Curriculum', 'All fifteen schools and all 288 topic lines are taught. This is the clause the academy is built around.',
      'built'],
    ['7. Engineering Laboratory', 'The seven hardware categories are printed and every build names the parts it needs from them, with a bill of materials. No laboratory is managed, and no equipment record exists.',
      'partly'],
    ['8. Interactive Simulators', 'The arithmetic behind each simulator is implemented and tested \u2014 RS485 segments, Modbus frames, LoRa airtime, LoRaWAN duty cycle, PLC scan cycles \u2014 as calculators and as compiled engines. The interactive workspaces are not built.',
      'partly'],
    ['9. Programming Environment', 'Every build ships real source in C++ and Python. There is no editor, no submission and no sandbox.',
      'partly'],
    ['10. Examination', 'Knowledge checks with worked answers, per lesson. No examination management.',
      'partly'],
    ['11. Student Progress', 'Nothing. Progress needs an account.', 'none'],
    ['12. Certification', 'The six levels are printed with the document\u2019s own warning about what they are not. Nothing is issued.',
      'reproduced'],
    ['13. Instructor', 'Nothing. There are no instructors on a static site.', 'none'],
    ['14. Administration', 'Nothing.', 'none'],
    ['15. Reporting and Analytics', 'Nothing.', 'none'],
    ['16. Local AI', 'Nothing, and this one is worth being explicit about: no page on this site calls a model, local or otherwise, and no sentence on it was produced by one at page-load time.',
      'none'],
    ['17. Non-functional', 'The offline requirement is met completely and tested. Performance is a static-file question here rather than a server one. Security, reliability, maintainability and compatibility are partly addressed and mostly have nothing to aim at.',
      'partly'],
    ['18. External Interfaces', 'All four lists are printed. The communication interfaces of 18.4 are the subject matter of the curriculum, so every one of the thirteen is taught.',
      'partly'],
    ['19. Database', 'The 47 tables and the twelve rules are printed. The only database on this site is build 7\u2019s SQLite historian, which follows DBR-001, DBR-002, DBR-003 and DBR-010 and was checked doing so.',
      'partly'],
    ['20. Technical Architecture', 'Printed, not implemented. This site is neither Next.js nor Node.js.', 'reproduced'],
    ['21. Safety', 'All fourteen SAF items are taught against named lessons, and SAF-012 is implemented and tested in build 6.',
      'partly'],
    ['22. Content and Documentation', 'Thirteen manual types asked for; this site ships lesson pages, build records, bills of materials and wiring tables instead, and says so.',
      'partly'],
    ['23. Testing', 'The fifteen TR items describe a test programme for a platform. This site runs its own test page, which checks the data, the calculators and the build record. The 32 communication and PLC test cases of 23.2 to 23.4 are taught as fault tables in the troubleshooting section of the lessons that own them.',
      'partly'],
    ['24. Development Roadmap', 'Printed. Nine phases, 55 steps, none of them a plan this site is following.', 'reproduced'],
    ['25. Certification (second statement)', 'The table is identical to 12.1 and is printed once, with the suggested weighting beside it.',
      'reproduced'],
    ['26. Project Deliverables', 'Printed. Of the twenty-six, this site produces something recognisable for D-008 and D-009 only.',
      'reproduced'],
    ['27. System Constraints', 'All ten printed, and the first of them \u2014 internet shall not be mandatory \u2014 is the one constraint this site satisfies absolutely.',
      'reproduced'],
    ['28. Future Expansion', 'Printed. Two of the twenty, smart agriculture and industrial robotics, are already covered elsewhere on this site, and the specification page says where.',
      'reproduced'],
    ['29. Final Acceptance Criteria', 'All eighteen printed, each with a verdict and a reason.', 'built'],
    ['30. Final Project Definition', 'Printed in full on the specification page.', 'reproduced']
  ];
  G.traceFor = function (clause) {
    for (var i = 0; i < G.trace.length; i++) {
      if (G.trace[i][0].indexOf(clause) === 0) return G.trace[i];
    }
    return null;
  };

  G.review = [
    'The document is unusually disciplined about its own limits. Clause 8.7 forbids a simulator ' +
    'from activating production machinery, clause 12.1 forbids certificates from being passed off ' +
    'as licences, clause 16 forbids AI advice from standing in for authorization, and clause 27.5 ' +
    'says in plain words that a PLC simulation is not a substitute for validation on real hardware. ' +
    'Specifications of this kind usually have to have those sentences added to them. This one came ' +
    'with them, and they shaped how this academy is written.',
    'It is also the first specification this site has been given that states its own lesson ' +
    'structure. Clause 5 lists thirteen items that every lesson shall include. That is a gift to ' +
    'anyone building from it, and it is followed here exactly, with each heading naming clause 5 ' +
    'as its source. Where a lesson has nothing for a heading, the heading says so and says what ' +
    'was asked for.',
    'The weakest part of the document is its arithmetic, by which is meant that it has almost ' +
    'none. It asks for airtime calculations, link-budget exercises, CRC calculation, register ' +
    'conversion, PID demonstrations and termination and biasing scenarios, and it gives not one ' +
    'formula or worked number for any of them. Everything numerical in this academy therefore comes ' +
    'from the primary sources \u2014 the Modbus specification, the SX1276 data sheet, the LoRaWAN ' +
    'regional parameters, the TIA-485 standard as described in the literature cited \u2014 and each ' +
    'calculator names which one.',
    'Two clause numbers are used twice. Clause 12 and clause 25 are both headed "CERTIFICATION ' +
    'REQUIREMENTS" and both state the same six-level table. They are reproduced once here, under ' +
    'both numbers, rather than silently merged.',
    'The counts in the document are consistent and were checked line by line when this academy was ' +
    'built: 233 functional requirements with no gaps and no repeats in FR-001 to FR-233, 46 ' +
    'non-functional, 12 database rules, 14 safety requirements, 15 testing requirements, 15 ' +
    'schools, 288 topic lines, 16 practical projects, 47 tables, 26 deliverables, 18 acceptance ' +
    'criteria. Not one identifier was missing. That is rarer than it sounds.'
  ];
  /* The reference catalogue. Every field below is reproduced from the Crossref record for that
     DOI, harvested on 2026-12-18 with the generic user agent this site uses for every catalogue
     lookup. Nothing was typed from memory and nothing was corrected by hand: where the catalogue
     holds no author list, the field is empty and the page says so rather than inventing a byline.

     Ten of the 102 records are book chapters with no author in the catalogue. Their id comes from
     the first two significant words of their own title instead, so it still points at something a
     reader can recognise. */
  G.refs = [
    { id: 'abeele2017', t: 'Scalability Analysis of Large-Scale LoRaWAN Networks in ns-3', a: 'Van den Abeele F.; Haxhibeqiri J.; Moerman I. et al.', y: 2017, j: 'IEEE Internet of Things Journal', v: '4', p: '2186-2198', doi: '10.1109/jiot.2017.2768498', kind: 'journal-article' },
    { id: 'adelantado2017', t: 'Understanding the Limits of LoRaWAN', a: 'Adelantado F.; Vilajosana X.; Tuset-Peiro P. et al.', y: 2017, j: 'IEEE Communications Magazine', v: '55', p: '34-40', doi: '10.1109/mcom.2017.1600613', kind: 'journal-article' },
    { id: 'aras2018', t: 'Selective Jamming of LoRaWAN using Commodity Hardware', a: 'Aras E.; Small N.; Ramachandran G. et al.', y: 2018, j: 'Proceedings of the 14th EAI International Conference on Mobile and Ubiquitous Systems: Computing, Networking and Services', doi: '10.4108/eai.7-11-2017.2273515', kind: 'proceedings-article' },
    { id: 'astrom1984', t: 'Automatic tuning of simple regulators with specifications on phase and amplitude margins', a: 'Åström K.; Hägglund T.', y: 1984, j: 'Automatica', v: '20', p: '645-651', doi: '10.1016/0005-1098(84)90014-1', kind: 'journal-article' },
    { id: 'astrom2004', t: 'Revisiting the Ziegler–Nichols step response method for PID control', a: 'Åström K.; Hägglund T.', y: 2004, j: 'Journal of Process Control', v: '14', p: '635-650', doi: '10.1016/j.jprocont.2004.01.002', kind: 'journal-article' },
    { id: 'augustin2016', t: 'A Study of LoRa: Long Range &amp; Low Power Networks for the Internet of Things', a: 'Augustin A.; Yi J.; Clausen T. et al.', y: 2016, j: 'Sensors', v: '16', p: '1466', doi: '10.3390/s16091466', kind: 'journal-article' },
    { id: 'awami2023', t: 'Edge deduplication for LoRaWAN using network coding', a: 'Al-Awami L.', y: 2023, j: 'Internet of Things', v: '24', p: '100983', doi: '10.1016/j.iot.2023.100983', kind: 'journal-article' },
    { id: 'basicspid2006', t: 'Basics of PID Control', a: '', y: 2006, j: 'Advances in Industrial Control', p: '1-18', doi: '10.1007/1-84628-586-0_1', kind: 'book-chapter' },
    { id: 'bor2016', t: 'Do LoRa Low-Power Wide-Area Networks Scale?', a: 'Bor M.C.; Roedig U.; Voigt T. et al.', y: 2016, j: 'Proceedings of the 19th ACM International Conference on Modeling, Analysis and Simulation of Wireless and Mobile Systems', p: '59-67', doi: '10.1145/2988287.2989163', kind: 'proceedings-article' },
    { id: 'bouguera2018', t: 'Energy Consumption Model for Sensor Nodes Based on LoRa and LoRaWAN', a: 'Bouguera T.; Diouris J.F.; Chaillout J.J. et al.', y: 2018, j: 'Sensors', v: '18', p: '2104', doi: '10.3390/s18072104', kind: 'journal-article' },
    { id: 'cardenas2011', t: 'Attacks against process control systems', a: 'Cárdenas A.A.; Amin S.; Lin Z.S. et al.', y: 2011, j: 'Proceedings of the 6th ACM Symposium on Information, Computer and Communications Security', p: '355-366', doi: '10.1145/1966913.1966959', kind: 'proceedings-article' },
    { id: 'casals2017', t: 'Modeling the Energy Performance of LoRaWAN', a: 'Casals L.; Mir B.; Vidal R. et al.', y: 2017, j: 'Sensors', v: '17', p: '2364', doi: '10.3390/s17102364', kind: 'journal-article' },
    { id: 'castagnoli1993', t: 'Optimization of cyclic redundancy-check codes with 24 and 32 parity bits', a: 'Castagnoli G.; Brauer S.; Herrmann M.', y: 1993, j: 'IEEE Transactions on Communications', v: '41', p: '883-892', doi: '10.1109/26.231911', kind: 'journal-article' },
    { id: 'cattani2017', t: 'An Experimental Evaluation of the Reliability of LoRa Long-Range Low-Power Wireless Communication', a: 'Cattani M.; Boano C.; Römer K.', y: 2017, j: 'Journal of Sensor and Actuator Networks', v: '6', p: '7', doi: '10.3390/jsan6020007', kind: 'journal-article' },
    { id: 'cavalieri2010', t: 'Evaluating impact of security on OPC UA performance', a: 'Cavalieri S.; Cutuli G.; Monteleone S.', y: 2010, j: '3rd International Conference on Human System Interaction', p: '687-694', doi: '10.1109/hsi.2010.5514495', kind: 'proceedings-article' },
    { id: 'centenaro2016', t: 'Long-range communications in unlicensed bands: the rising stars in the IoT and smart city scenarios', a: 'Centenaro M.; Vangelista L.; Zanella A. et al.', y: 2016, j: 'IEEE Wireless Communications', v: '23', p: '60-67', doi: '10.1109/mwc.2016.7721743', kind: 'journal-article' },
    { id: 'chandola2009', t: 'Anomaly detection', a: 'Chandola V.; Banerjee A.; Kumar V.', y: 2009, j: 'ACM Computing Surveys', v: '41', p: '1-58', doi: '10.1145/1541880.1541882', kind: 'journal-article' },
    { id: 'citoni2019', t: 'Internet of Things and LoRaWAN-Enabled Future Smart Farming', a: 'Citoni B.; Fioranelli F.; Imran M.A. et al.', y: 2019, j: 'IEEE Internet of Things Magazine', v: '2', p: '14-19', doi: '10.1109/iotm.0001.1900043', kind: 'journal-article' },
    { id: 'croce2018', t: 'Impact of LoRa Imperfect Orthogonality: Analysis of Link-Level Performance', a: 'Croce D.; Gucciardo M.; Mangione S. et al.', y: 2018, j: 'IEEE Communications Letters', v: '22', p: '796-799', doi: '10.1109/lcomm.2018.2797057', kind: 'journal-article' },
    { id: 'cuomo2017', t: 'EXPLoRa: Extending the performance of LoRa by suitable spreading factor allocations', a: 'Cuomo F.; Campo M.; Caponi A. et al.', y: 2017, j: '2017 IEEE 13th International Conference on Wireless and Mobile Computing, Networking and Communications (WiMob)', p: '1-8', doi: '10.1109/wimob.2017.8115779', kind: 'proceedings-article' },
    { id: 'davcev2018', t: 'IoT agriculture system based on LoRaWAN', a: 'Davcev D.; Mitreski K.; Trajkovic S. et al.', y: 2018, j: '2018 14th IEEE International Workshop on Factory Communication Systems (WFCS)', p: '1-4', doi: '10.1109/wfcs.2018.8402368', kind: 'proceedings-article' },
    { id: 'dawoud2022', t: 'RS-232 Variants RS-422/RS-423, RS-449, RS-485, and EIA-530', a: 'Dawoud D.S.; Dawoud P.', y: 2022, j: 'Serial Communication Protocols and Standards', p: '169-190', doi: '10.1201/9781003339496-5', kind: 'book-chapter' },
    { id: 'decotignie2005', t: 'Ethernet-Based Real-Time and Industrial Communications', a: 'Decotignie J.D.', y: 2005, j: 'Proceedings of the IEEE', v: '93', p: '1102-1117', doi: '10.1109/jproc.2005.849721', kind: 'journal-article' },
    { id: 'definingfunction2014', t: 'Defining function block types', a: '', y: 2014, j: 'Modelling Control Systems Using IEC 61499', p: '45-68', doi: '10.1049/pbce095e_ch3', kind: 'book-chapter' },
    { id: 'eldefrawy2019', t: 'Formal security analysis of LoRaWAN', a: 'Eldefrawy M.; Butun I.; Pereira N. et al.', y: 2019, j: 'Computer Networks', v: '148', p: '328-339', doi: '10.1016/j.comnet.2018.11.017', kind: 'journal-article' },
    { id: 'electromagneticcompatibili2009', t: 'Electromagnetic Compatibility', a: '', y: 2009, j: 'Electromagnetic Compatibility Engineering', p: '1-43', doi: '10.1002/9780470508510.ch1', kind: 'other' },
    { id: 'elshabrawy2018', t: 'Closed-Form Approximation of LoRa Modulation BER Performance', a: 'Elshabrawy T.; Robert J.', y: 2018, j: 'IEEE Communications Letters', v: '22', p: '1778-1781', doi: '10.1109/lcomm.2018.2849718', kind: 'journal-article' },
    { id: 'erceg1999', t: 'An empirically based path loss model for wireless channels in suburban environments', a: 'Erceg V.; Greenstein L.; Tjandra S. et al.', y: 1999, j: 'IEEE Journal on Selected Areas in Communications', v: '17', p: '1205-1211', doi: '10.1109/49.778178', kind: 'journal-article' },
    { id: 'felser2005', t: 'Real-Time Ethernet - Industry Prospective', a: 'Felser M.', y: 2005, j: 'Proceedings of the IEEE', v: '93', p: '1118-1129', doi: '10.1109/jproc.2005.849720', kind: 'journal-article' },
    { id: 'ferre2017', t: 'Collision and packet loss analysis in a LoRaWAN network', a: 'Ferre G.', y: 2017, j: '2017 25th European Signal Processing Conference (EUSIPCO)', p: '2586-2590', doi: '10.23919/eusipco.2017.8081678', kind: 'proceedings-article' },
    { id: 'formalverification2013', t: 'Formal verification of railway interlocking system based on ladder logic', a: 'YU L.; XU Z.; CHEN Z. et al.', y: 2013, j: 'Journal of Computer Applications', v: '33', p: '3419-3422', doi: '10.3724/sp.j.1087.2013.03419', kind: 'journal-article' },
    { id: 'fovino2009', t: 'Design and Implementation of a Secure Modbus Protocol', a: 'Fovino I.N.; Carcano A.; Masera M. et al.', y: 2009, j: 'IFIP Advances in Information and Communication Technology', p: '83-96', doi: '10.1007/978-3-642-04798-5_6', kind: 'book-chapter' },
    { id: 'fraden2016', t: 'Handbook of Modern Sensors', a: 'Fraden J.', y: 2016, j: 'Springer International Publishing', doi: '10.1007/978-3-319-19303-8', kind: 'book' },
    { id: 'frenzel2016', t: 'Low Voltage Differential Signaling (LVDS)', a: 'Frenzel L.E.', y: 2016, j: 'Handbook of Serial Communications Interfaces', p: '191-192', doi: '10.1016/b978-0-12-800629-0.00049-8', kind: 'book-chapter' },
    { id: 'frey2000', t: 'Automatic implementation of Petri net based control algorithms on PLC', a: 'Frey G.', y: 2000, j: 'Proceedings of the 2000 American Control Conference. ACC (IEEE Cat. No.00CH36334)', p: '2819-2823 vol.4', doi: '10.1109/acc.2000.878725', kind: 'proceedings-article' },
    { id: 'friis1946', t: 'A Note on a Simple Transmission Formula', a: 'Friis H.', y: 1946, j: 'Proceedings of the IRE', v: '34', p: '254-256', doi: '10.1109/jrproc.1946.234568', kind: 'journal-article' },
    { id: 'galloway2013', t: 'Introduction to Industrial Control Networks', a: 'Galloway B.; Hancke G.P.', y: 2013, j: 'IEEE Communications Surveys &amp; Tutorials', v: '15', p: '860-880', doi: '10.1109/surv.2012.071812.00124', kind: 'journal-article' },
    { id: 'gamess2020', t: 'Performance Evaluation of Modbus TCP in Normal Operation and Under A Distributed Denial of Service Attack', a: 'Gamess E.; Smith B.; Francia III G.', y: 2020, j: 'International journal of Computer Networks &amp; Communications', v: '12', p: '1-21', doi: '10.5121/ijcnc.2020.12201', kind: 'journal-article' },
    { id: 'gao2013', t: 'SCADA communication and security issues', a: 'Gao J.; Liu J.; Rajan B. et al.', y: 2013, j: 'Security and Communication Networks', v: '7', p: '175-194', doi: '10.1002/sec.698', kind: 'journal-article' },
    { id: 'georgiou2017', t: 'Low Power Wide Area Network Analysis: Can LoRa Scale?', a: 'Georgiou O.; Raza U.', y: 2017, j: 'IEEE Wireless Communications Letters', v: '6', p: '162-165', doi: '10.1109/lwc.2016.2647247', kind: 'journal-article' },
    { id: 'gold2009', t: 'The SCADA challenge: securing critical infrastructure', a: 'Gold S.', y: 2009, j: 'Network Security', v: '2009', p: '18-20', doi: '10.1016/s1353-4858(09)70078-9', kind: 'journal-article' },
    { id: 'gungor2009', t: 'Industrial Wireless Sensor Networks: Challenges, Design Principles, and Technical Approaches', a: 'Gungor V.; Hancke G.', y: 2009, j: 'IEEE Transactions on Industrial Electronics', v: '56', p: '4258-4265', doi: '10.1109/tie.2009.2015754', kind: 'journal-article' },
    { id: 'hata1980', t: 'Empirical formula for propagation loss in land mobile radio services', a: 'Hata M.', y: 1980, j: 'IEEE Transactions on Vehicular Technology', v: '29', p: '317-325', doi: '10.1109/t-vt.1980.23859', kind: 'journal-article' },
    { id: 'haxhibeqiri2018', t: 'A Survey of LoRaWAN for IoT: From Technology to Application', a: 'Haxhibeqiri J.; De Poorter E.; Moerman I. et al.', y: 2018, j: 'Sensors', v: '18', p: '3995', doi: '10.3390/s18113995', kind: 'journal-article' },
    { id: 'hayes2013', t: 'Securing modbus transactions using hash-based message authentication codes and stream transmission control protocol', a: 'Hayes G.; El-Khatib K.', y: 2013, j: '2013 Third International Conference on Communications and Information Technology (ICCIT)', p: '179-184', doi: '10.1109/iccitechnology.2013.6579545', kind: 'proceedings-article' },
    { id: 'hosseinzadeh2017', t: 'Empirical propagation performance evaluation of LoRa for indoor environment', a: 'Hosseinzadeh S.; Larijani H.; Curtis K. et al.', y: 2017, j: '2017 IEEE 15th International Conference on Industrial Informatics (INDIN)', p: '26-31', doi: '10.1109/indin.2017.8104741', kind: 'proceedings-article' },
    { id: 'hosseinzadeh2024', t: 'Explainable Machine Learning for LoRaWAN Link Budget Analysis and Modeling', a: 'Hosseinzadeh S.; Ashawa M.; Owoh N. et al.', y: 2024, j: 'Sensors', v: '24', p: '860', doi: '10.3390/s24030860', kind: 'journal-article' },
    { id: 'hthlool2022', t: 'Analysis of Security Aspects in LoRaWAN', a: 'AL-Hthlool A.; Frikha M.', y: 2022, j: 'Journal of Cyber Security', v: '4', p: '109-118', doi: '10.32604/jcs.2022.030498', kind: 'journal-article' },
    { id: 'huitsing2008', t: 'Attack taxonomies for the Modbus protocols', a: 'Huitsing P.; Chandia R.; Papa M. et al.', y: 2008, j: 'International Journal of Critical Infrastructure Protection', v: '1', p: '37-44', doi: '10.1016/j.ijcip.2008.08.003', kind: 'journal-article' },
    { id: 'iec2011', t: 'IEC 61508', a: '', y: 2011, j: 'Safety Critical Systems Handbook', p: 'xii', doi: '10.1016/b978-0-08-096781-3.10019-7', kind: 'book-chapter' },
    { id: 'iecconcepts1998', t: 'IEC 1131-3 concepts', a: '', y: 1998, j: 'Programming Industrial Control Systems Using IEC 1131-3', p: '31-52', doi: '10.1049/pbce050e_ch2', kind: 'book-chapter' },
    { id: 'iecmodels2001', t: 'IEC 61499 models and concepts', a: '', y: 2001, j: 'Modelling Control Systems Using IEC 61499. Applying function blocks to distributed systems', p: '21-42', doi: '10.1049/pbce059e_ch2', kind: 'book-chapter' },
    { id: 'industrialcommunication2017', t: 'Industrial Communication Technology Handbook', a: '', y: 2017, j: 'CRC Press', doi: '10.1201/b17365', kind: 'book' },
    { id: 'jardine2006', t: 'A review on machinery diagnostics and prognostics implementing condition-based maintenance', a: 'Jardine A.K.; Lin D.; Banjevic D.', y: 2006, j: 'Mechanical Systems and Signal Processing', v: '20', p: '1483-1510', doi: '10.1016/j.ymssp.2005.09.012', kind: 'journal-article' },
    { id: 'jasperneite2007', t: 'Limits of increasing the performance of Industrial Ethernet protocols', a: 'Jasperneite J.; Schumacher M.; Weber K.', y: 2007, j: '2007 IEEE Conference on Emerging Technologies &amp; Factory Automation (EFTA 2007)', p: '17-24', doi: '10.1109/efta.2007.4416748', kind: 'proceedings-article' },
    { id: 'john2001', t: 'The New Programming Languages of IEC 61131-3', a: 'John K.H.; Tiegelkamp M.', y: 2001, j: 'IEC 61131-3: Programming Industrial Automation Systems', p: '95-200', doi: '10.1007/978-3-662-07847-1_4', kind: 'book-chapter' },
    { id: 'koopman2004', t: 'Cyclic redundancy code (CRC) polynomial selection for embedded networks', a: 'Koopman P.; Chakravarty T.', y: 2004, j: 'International Conference on Dependable Systems and Networks, 2004', p: '145-154', doi: '10.1109/dsn.2004.1311885', kind: 'proceedings-article' },
    { id: 'kritzinger2018', t: 'Digital Twin in manufacturing: A categorical literature review and classification', a: 'Kritzinger W.; Karner M.; Traar G. et al.', y: 2018, j: 'IFAC-PapersOnLine', v: '51', p: '1016-1022', doi: '10.1016/j.ifacol.2018.08.474', kind: 'journal-article' },
    { id: 'kuang2024', t: 'Design of an Intelligent Instrument Communication System Based on RS485 Bus', a: 'Kuang H.', y: 2024, j: '2024 International Conference on Integrated Circuits and Communication Systems (ICICACS)', p: '1-5', doi: '10.1109/icicacs60521.2024.10499077', kind: 'proceedings-article' },
    { id: 'langner2011', t: 'Stuxnet: Dissecting a Cyberwarfare Weapon', a: 'Langner R.', y: 2011, j: 'IEEE Security &amp; Privacy Magazine', v: '9', p: '49-51', doi: '10.1109/msp.2011.67', kind: 'journal-article' },
    { id: 'lee2014', t: 'Prognostics and health management design for rotary machinery systems—Reviews, methodology and applications', a: 'Lee J.; Wu F.; Zhao W. et al.', y: 2014, j: 'Mechanical Systems and Signal Processing', v: '42', p: '314-334', doi: '10.1016/j.ymssp.2013.06.004', kind: 'journal-article' },
    { id: 'ljungkrantz2008', t: 'Formal specification and verification of components for industrial logic control programming', a: 'Ljungkrantz O.; Akesson K.; Fabian M.', y: 2008, j: '2008 IEEE International Conference on Automation Science and Engineering', p: '935-940', doi: '10.1109/coase.2008.4626518', kind: 'proceedings-article' },
    { id: 'low1986', t: 'UHF field-strength measurements for determination of the influence of buildings and vegetation in the land mobile radio service', a: 'Low K.', y: 1986, j: '36th IEEE Vehicular Technology Conference', p: '40-45', doi: '10.1109/vtc.1986.1623408', kind: 'proceedings-article' },
    { id: 'magrin2017', t: 'Performance evaluation of LoRa networks in a smart city scenario', a: 'Magrin D.; Centenaro M.; Vangelista L.', y: 2017, j: '2017 IEEE International Conference on Communications (ICC)', p: '1-7', doi: '10.1109/icc.2017.7996384', kind: 'proceedings-article' },
    { id: 'marais2020', t: 'A Survey on the Viability of Confirmed Traffic in a LoRaWAN', a: 'Marais J.M.; Abu-Mahfouz A.M.; Hancke G.P.', y: 2020, j: 'IEEE Access', v: '8', p: '9296-9311', doi: '10.1109/access.2020.2964909', kind: 'journal-article' },
    { id: 'maxino2009', t: 'The Effectiveness of Checksums for Embedded Control Networks', a: 'Maxino T.; Koopman P.', y: 2009, j: 'IEEE Transactions on Dependable and Secure Computing', v: '6', p: '59-72', doi: '10.1109/tdsc.2007.70216', kind: 'journal-article' },
    { id: 'mclaughlin2016', t: 'The Cybersecurity Landscape in Industrial Control Systems', a: 'McLaughlin S.; Konstantinou C.; Wang X. et al.', y: 2016, j: 'Proceedings of the IEEE', v: '104', p: '1039-1057', doi: '10.1109/jproc.2015.2512235', kind: 'journal-article' },
    { id: 'mobileedge2016', t: 'Mobile edge computing towards 5G: Vision, recent progress, and open challenges', a: 'Yu Y.', y: 2016, j: 'China Communications', v: '13', p: '89-99', doi: '10.1109/cc.2016.7405725', kind: 'journal-article' },
    { id: 'muteba2019', t: 'A comparative Survey Study on LPWA IoT Technologies: Design, considerations, challenges and solutions', a: 'Muteba F.; Djouani K.; Olwal T.', y: 2019, j: 'Procedia Computer Science', v: '155', p: '636-641', doi: '10.1016/j.procs.2019.08.090', kind: 'journal-article' },
    { id: 'naoui2016', t: 'Enhancing the security of the IoT LoraWAN architecture', a: 'Naoui S.; Elhdhili M.E.; Saidane L.A.', y: 2016, j: '2016 International Conference on Performance Evaluation and Modeling in Wired and Wireless Networks (PEMWN)', p: '1-7', doi: '10.1109/pemwn.2016.7842904', kind: 'proceedings-article' },
    { id: 'nicholson2012', t: 'SCADA security in the light of Cyber-Warfare', a: 'Nicholson A.; Webber S.; Dyer S. et al.', y: 2012, j: 'Computers &amp; Security', v: '31', p: '418-436', doi: '10.1016/j.cose.2012.02.009', kind: 'journal-article' },
    { id: 'nyquist2002', t: 'Certain topics in telegraph transmission theory', a: 'Nyquist H.', y: 2002, j: 'Proceedings of the IEEE', v: '90', p: '280-305', doi: '10.1109/5.989875', kind: 'journal-article' },
    { id: 'petajajarvi2015', t: 'On the coverage of LPWANs: range evaluation and channel attenuation model for LoRa technology', a: 'Petajajarvi J.; Mikhaylov K.; Roivainen A. et al.', y: 2015, j: '2015 14th International Conference on ITS Telecommunications (ITST)', p: '55-59', doi: '10.1109/itst.2015.7377400', kind: 'proceedings-article' },
    { id: 'petajajarvi2016', t: 'Evaluation of LoRa LPWAN technology for remote health and wellbeing monitoring', a: 'Petajajarvi J.; Mikhaylov K.; Hamalainen M. et al.', y: 2016, j: '2016 10th International Symposium on Medical Information and Communication Technology (ISMICT)', p: '1-5', doi: '10.1109/ismict.2016.7498898', kind: 'proceedings-article' },
    { id: 'peterson1961', t: 'Cyclic Codes for Error Detection', a: 'Peterson W.; Brown D.', y: 1961, j: 'Proceedings of the IRE', v: '49', p: '228-235', doi: '10.1109/jrproc.1961.287814', kind: 'journal-article' },
    { id: 'phan2012', t: 'Authenticated Modbus Protocol for Critical Infrastructure Protection', a: 'Phan R.C.W.', y: 2012, j: 'IEEE Transactions on Power Delivery', v: '27', p: '1687-1689', doi: '10.1109/tpwrd.2012.2187122', kind: 'journal-article' },
    { id: 'pliatsios2020', t: 'A Survey on SCADA Systems: Secure Protocols, Incidents, Threats and Tactics', a: 'Pliatsios D.; Sarigiannidis P.; Lagkas T. et al.', y: 2020, j: 'IEEE Communications Surveys &amp; Tutorials', v: '22', p: '1942-1976', doi: '10.1109/comst.2020.2987688', kind: 'journal-article' },
    { id: 'pop2017', t: 'Does Bidirectional Traffic Do More Harm Than Good in LoRaWAN Based LPWA Networks?', a: 'Pop A.I.; Raza U.; Kulkarni P. et al.', y: 2017, j: 'GLOBECOM 2017 - 2017 IEEE Global Communications Conference', p: '1-6', doi: '10.1109/glocom.2017.8254509', kind: 'proceedings-article' },
    { id: 'profanter2019', t: 'OPC UA versus ROS, DDS, and MQTT: Performance Evaluation of Industry 4.0 Protocols', a: 'Profanter S.; Tekat A.; Dorofeev K. et al.', y: 2019, j: '2019 IEEE International Conference on Industrial Technology (ICIT)', p: '955-962', doi: '10.1109/icit.2019.8755050', kind: 'proceedings-article' },
    { id: 'prytz2008', t: 'A performance analysis of EtherCAT and PROFINET IRT', a: 'Prytz G.', y: 2008, j: '2008 IEEE International Conference on Emerging Technologies and Factory Automation', p: '408-415', doi: '10.1109/etfa.2008.4638425', kind: 'proceedings-article' },
    { id: 'reliabilityquantification2014', t: 'Reliability Quantification', a: '', y: 2014, j: 'Reliability of Safety‐Critical Systems', p: '91-164', doi: '10.1002/9781118776353.ch5', kind: 'other' },
    { id: 'reynders2016', t: 'Range and coexistence analysis of long range unlicensed communication', a: 'Reynders B.; Meert W.; Pollin S.', y: 2016, j: '2016 23rd International Conference on Telecommunications (ICT)', p: '1-6', doi: '10.1109/ict.2016.7500415', kind: 'proceedings-article' },
    { id: 'sauter2010', t: 'The Three Generations of Field-Level Networks—Evolution and Compatibility Issues', a: 'Sauter T.', y: 2010, j: 'IEEE Transactions on Industrial Electronics', v: '57', p: '3585-3595', doi: '10.1109/tie.2010.2062473', kind: 'journal-article' },
    { id: 'shahzad2015', t: 'Real Time MODBUS Transmissions and Cryptography Security Designs and Enhancements of Protocol Sensitive Information', a: 'Shahzad A.; Lee M.; Lee Y.K. et al.', y: 2015, j: 'Symmetry', v: '7', p: '1176-1210', doi: '10.3390/sym7031176', kind: 'journal-article' },
    { id: 'shanmuga2020', t: 'A Survey on LoRa Networking: Research Problems, Current Solutions, and Open Issues', a: 'Shanmuga Sundaram J.P.; Du W.; Zhao Z.', y: 2020, j: 'IEEE Communications Surveys &amp; Tutorials', v: '22', p: '371-388', doi: '10.1109/comst.2019.2949598', kind: 'journal-article' },
    { id: 'sisinni2018', t: 'Industrial Internet of Things: Challenges, Opportunities, and Directions', a: 'Sisinni E.; Saifullah A.; Han S. et al.', y: 2018, j: 'IEEE Transactions on Industrial Informatics', v: '14', p: '4724-4734', doi: '10.1109/tii.2018.2852491', kind: 'journal-article' },
    { id: 'skogestad2003', t: 'Simple analytic rules for model reduction and PID controller tuning', a: 'Skogestad S.', y: 2003, j: 'Journal of Process Control', v: '13', p: '291-309', doi: '10.1016/s0959-1524(02)00062-8', kind: 'journal-article' },
    { id: 'slabicki2018', t: 'Adaptive configuration of lora networks for dense IoT deployments', a: 'Slabicki M.; Premsankar G.; Di Francesco M.', y: 2018, j: 'NOMS 2018 - 2018 IEEE/IFIP Network Operations and Management Symposium', p: '1-9', doi: '10.1109/noms.2018.8406255', kind: 'proceedings-article' },
    { id: 'steinhart1968', t: 'Calibration curves for thermistors', a: 'Steinhart J.S.; Hart S.R.', y: 1968, j: 'Deep Sea Research and Oceanographic Abstracts', v: '15', p: '497-503', doi: '10.1016/0011-7471(68)90057-0', kind: 'journal-article' },
    { id: 'stouffer2015', t: 'Guide to Industrial Control Systems (ICS) Security', a: 'Stouffer K.; Pillitteri V.; Lightman S. et al.', y: 2015, j: 'National Institute of Standards and Technology', doi: '10.6028/nist.sp.800-82r2', kind: 'report' },
    { id: 'tao2019', t: 'Digital Twin in Industry: State-of-the-Art', a: 'Tao F.; Zhang H.; Liu A. et al.', y: 2019, j: 'IEEE Transactions on Industrial Informatics', v: '15', p: '2405-2415', doi: '10.1109/tii.2018.2873186', kind: 'journal-article' },
    { id: 'thangavel2014', t: 'Performance evaluation of MQTT and CoAP via a common middleware', a: 'Thangavel D.; Ma X.; Valera A. et al.', y: 2014, j: '2014 IEEE Ninth International Conference on Intelligent Sensors, Sensor Networks and Information Processing (ISSNIP)', p: '1-6', doi: '10.1109/issnip.2014.6827678', kind: 'proceedings-article' },
    { id: 'thramboulidis2013', t: 'IEC 61499 vs. 61131: A Comparison Based on Misperceptions', a: 'Thramboulidis K.', y: 2013, j: 'Journal of Software Engineering and Applications', v: '06', p: '405-415', doi: '10.4236/jsea.2013.68050', kind: 'journal-article' },
    { id: 'timedomainanalysis2009', t: 'TimeDomain Analysis of Multiconductor Lines', a: '', y: 2009, j: 'Analysis of Multiconductor Transmission Lines', p: '470-543', doi: '10.1109/9780470547212.ch9', kind: 'book-chapter' },
    { id: 'tuningrules2006', t: 'Tuning Rules for PID Controllers', a: '', y: 2006, j: 'Handbook of PI and PID Controller Tuning Rules', p: '154-461', doi: '10.1142/9781860949104_0004', kind: 'book-chapter' },
    { id: 'vangelista2017', t: 'Frequency Shift Chirp Modulation: The LoRa Modulation', a: 'Vangelista L.', y: 2017, j: 'IEEE Signal Processing Letters', v: '24', p: '1818-1821', doi: '10.1109/lsp.2017.2762960', kind: 'journal-article' },
    { id: 'vyatkin2013', t: 'Software Engineering in Industrial Automation: State-of-the-Art Review', a: 'Vyatkin V.', y: 2013, j: 'IEEE Transactions on Industrial Informatics', v: '9', p: '1234-1249', doi: '10.1109/tii.2013.2258165', kind: 'journal-article' },
    { id: 'wollschlaeger2017', t: 'The Future of Industrial Communication: Automation Networks in the Era of the Internet of Things and Industry 4.0', a: 'Wollschlaeger M.; Sauter T.; Jasperneite J.', y: 2017, j: 'IEEE Industrial Electronics Magazine', v: '11', p: '17-27', doi: '10.1109/mie.2017.2649104', kind: 'journal-article' },
    { id: 'yokotani2016', t: 'Comparison with HTTP and MQTT on required network resources for IoT', a: 'Yokotani T.; Sasaki Y.', y: 2016, j: '2016 International Conference on Control, Electronics, Renewable Energy and Communications (ICCEREC)', p: '1-6', doi: '10.1109/iccerec.2016.7814989', kind: 'proceedings-article' },
    { id: 'ziegler1942', t: 'Optimum Settings for Automatic Controllers', a: 'Ziegler J.G.; Nichols N.B.', y: 1942, j: 'Journal of Fluids Engineering', v: '64', p: '759-765', doi: '10.1115/1.4019264', kind: 'journal-article' },
    { id: 'zonta2020', t: 'Predictive maintenance in the Industry 4.0: A systematic literature review', a: 'Zonta T.; da Costa C.A.; da Rosa Righi R. et al.', y: 2020, j: 'Computers &amp; Industrial Engineering', v: '150', p: '106889', doi: '10.1016/j.cie.2020.106889', kind: 'journal-article' },
    { id: 'zorbas2018', t: 'Improving LoRa Network Capacity Using Multiple Spreading Factor Configurations', a: 'Zorbas D.; Papadopoulos G.Z.; Maille P. et al.', y: 2018, j: '2018 25th International Conference on Telecommunications (ICT)', p: '516-520', doi: '10.1109/ict.2018.8464901', kind: 'proceedings-article' },
  ];
  var BYID = {};
  G.refs.forEach(function (r) { BYID[r.id] = r; });
  G.ref = function (id) { return BYID[id] || null; };
  G.refCount = function () { return G.refs.length; };
  G.refNote = 'Every one of the records below was fetched from Crossref by its DOI on 2026-12-18 and is reproduced exactly as the catalogue returned it. Ten of them are book chapters for which Crossref holds no author list at all; those keep an empty author field and say so on the page, because a byline invented to fill a gap is worse than a visible gap. No reference here was read in full for this site: they are the published work the lessons point at, not evidence that this site has checked what they contain.';

  AR.icaaSrs = G;
}());
