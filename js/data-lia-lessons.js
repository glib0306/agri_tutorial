/* data-lia-lessons.js — the per-lesson material the eighteen-section standard needs.

   LIA-SRS-001 asks each lesson for a purpose, an agricultural application, an architecture "where
   appropriate", an ordered implementation, the errors the subject actually produces, and a
   symptom-cause-action troubleshooting table. None of those are derivable from a lesson's
   explanation, so they are held here rather than invented by the renderer at display time.

   A lesson that has nothing honest for a field does not have that field, and the renderer says so
   in that section with the clause that asked for it. That is the whole reason this file is
   separate: a missing entry is visible, whereas a paragraph of filler is not.

   The errors are the mistakes this subject genuinely produces, not a list of ways to be careless.
   Each one is written as what happens, why it happens, and what to do instead, because a warning
   with no mechanism behind it is forgotten by the next lesson. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = AR.lia;
  if (!G) return;

  var D = {};

  /* ---------------------------------------------- Course I: fundamentals */

  D['LIA-C01-01'] = {
    why: 'Everything later in this course is a consequence of one decision taken here: whether the ' +
      'system has one record of an animal or several that refer to it. Without that decision the ' +
      'course would be nine modules of unrelated software. With it, every table in Part IV has a ' +
      'reason to exist and a place to attach. The lesson also exists to set the measure of success ' +
      'the rest of the academy is judged against: a changed decision on the farm, not a recorded ' +
      'datum in a database.',
    app: 'On a working farm the absence of integration looks like this. A cow is treated on Tuesday ' +
      'and the withdrawal is written in the medicine book. On Thursday she is sold, because the ' +
      'sale was arranged from the sales ledger, which has never heard of the medicine book. The ' +
      'failure was not a missing record — both records existed and both were correct. It was that ' +
      'nothing in the system could put them side by side, because the two books did not agree on ' +
      'how to name the animal. Integration is the fix, and it is a data-modelling fix rather than ' +
      'a process one.',
    err: [
      ['Treating file exchange as integration', 'Exporting a CSV from one program and importing it ' +
        'into another feels like joining them, and for a report it is enough.', 'Decide where the ' +
        'animal identity lives, and make every other store refer to it. Exchange moves copies; ' +
        'integration shares an identity.'],
      ['Designing the reports before the identity', 'Reports are what a farmer asks for, so they ' +
        'are what gets specified first.', 'Design the identity and the events first. A report over ' +
        'a sound model is a query; a report over an unsound one is a reconciliation.'],
      ['Measuring the system by what it collects', 'Collected rows are easy to count and look like ' +
        'progress.', 'Measure it by decisions changed. Wathes and colleagues raise exactly this: a ' +
        'system can be technically impressive and change nothing a farmer does.']
    ]
  };

  D['LIA-C01-02'] = {
    why: 'To settle, before any schema exists, whether the unit of record is an individual or a ' +
      'group. The specification’s sixteen environments are not sixteen customers; they are a ' +
      'statement that the answer differs, and that the system has to hold both answers at once. ' +
      'Deciding this later means a migration; deciding it here means a column.',
    app: 'A 2 000-bird broiler shed and a rare-breed conservation flock are both poultry and have ' +
      'almost nothing in common as records. The broiler shed records a placement, a daily ' +
      'mortality count, a feed delivery and a depletion — four group events and no individual. The ' +
      'conservation flock records a ring number, a sire, a dam and a clutch for every bird, ' +
      'because the whole point of it is that the individuals are distinguishable. The same ' +
      'installation has to do both without one being a special case bolted to the other.',
    arch: 'The resolution is a recording_unit on each species configuration, taking the values ' +
      'individual, group or both, and a group table that can hold a population count as well as ' +
      'members. An individual animal is then a group of one wherever a query needs it to be, which ' +
      'is what lets a mortality rate be computed the same way for a shed and for a herd.',
    steps: [
      'Read the sixteen environments and mark each one individual, group, or both.',
      'For the ones marked both, write down which events are individual and which are group. Birth ' +
      'is usually individual; mortality in poultry is usually group.',
      'Decide the recording unit per species rather than per installation, because a mixed farm has ' +
      'both and the system must not be configured one way for the whole site.',
      'Check the decision against the hardest case in the list — the conservation facility — before ' +
      'accepting it. If it cannot keep a named individual for forty years, it is wrong.',
      'Write the decision down in the project documentation with the reason, so the next person does ' +
      'not reopen it from scratch.'
    ],
    err: [
      ['Hard-coding the unit of record', 'The first farm the developer sees is usually a dairy, ' +
        'where the answer is obviously the individual.', 'Make it a per-species configuration from ' +
        'the start. Retrofitting group recording into an individual-only schema means rewriting ' +
        'every indicator.'],
      ['Modelling a group as a tag on the animal row', 'A pen column on the animal table is the ' +
        'smallest change that appears to work.', 'Make the group a row with its own identity and ' +
        'history. An animal’s group membership changes, and the history of it is what a disease ' +
        'investigation reads.']
    ]
  };

  D['LIA-C01-03'] = {
    why: 'To find out, by reading all ten species before writing anything, which fields are ' +
      'universal and which are not. Every one of the ten has a birth date, a sex and a location. ' +
      'Only some have a lactation, a fleece, a clutch or a litter. A schema designed from one ' +
      'species and extended to the others acquires a column per species and a query per column.',
    app: 'The practical difference is the review interval. A dairy cow is looked at twice a day ' +
      'and her record is expected to be current to the hour. A hill ewe is gathered perhaps four ' +
      'times a year, so her record is current to the gathering and anything that claims otherwise ' +
      'is fiction. Software that assumes the dairy interval produces a flock record full of stale ' +
      'values presented as facts, and a shepherd who stops trusting it.',
    err: [
      ['Writing species-specific logic as branches', 'A switch on species is the obvious way to ' +
        'make cattle gestate for 283 days and pigs for 114.', 'Hold the per-species constants as ' +
        'data in a species table. Adding camels then costs a row rather than a release.'],
      ['Assuming every species has every event', 'A schema grown from cattle makes lactation look ' +
        'fundamental.', 'Keep the production events in their own tables, each referring to the ' +
        'animal. A hen with no lactation row is then simply a hen, not a cow with missing data.'],
      ['Storing a gestation length of zero for poultry', 'A NOT NULL integer column needs a value ' +
        'and zero looks harmless.', 'Use NULL and mean it. Zero makes a due-date calculation ' +
        'return today, which is a date that will be acted on.']
    ]
  };

  D['LIA-C01-04'] = {
    why: 'Because classification is where livestock systems quietly go wrong, and the damage is ' +
      'only visible years later when a conservation or breeding question cannot be answered. ' +
      'Species, breed, strain, line and type are five things, and a system that stores one text ' +
      'column called breed has destroyed the distinction before the first animal is entered.',
    app: 'A crossbred animal is the test case. She is not a Holstein and she is not a Jersey; she ' +
      'is some fraction of each, and the fractions are what a breeding decision needs. A single ' +
      'breed column forces somebody to type "Holstein cross", which is a sentence rather than data. ' +
      'The next question — how much Holstein is in this heifer — then has no answer anywhere in ' +
      'the system, and the only recovery is to ask the person who bred her.',
    arch: 'Three tables rather than one column: species, breed referencing species, and ' +
      'breed_composition joining an animal to one or more breeds with a fraction. A constraint, ' +
      'enforced in the application because MySQL 5.6 ignores CHECK, requires the fractions for an ' +
      'animal to sum to one. A purebred animal is then one composition row at 1.0, which keeps the ' +
      'common case simple without special-casing it.',
    steps: [
      'Create the species table first; everything else references it.',
      'Create the breed table with a foreign key to species, so a breed cannot exist without one.',
      'Create breed_composition with animal, breed and fraction, and a unique key on animal and breed.',
      'Add the application check that an animal’s fractions sum to 1.0, and a test that it refuses 0.9.',
      'Add the life-cycle stage table with entry criteria per species, and record a stage change as ' +
      'an event rather than updating a column.',
      'Verify with a crossbred animal and a purebred one that both read back correctly through the ' +
      'same query.'
    ],
    err: [
      ['One text column called breed', 'It is what the paper record looks like, and it works for ' +
        'the first fifty purebred animals.', 'Normalise it before the first import. Parsing "Holstein ' +
        'x Friesian (3/4)" out of free text afterwards is a project.'],
      ['Overwriting the life stage', 'A stage is naturally thought of as the animal’s current ' +
        'state, so a column is the obvious home.', 'Record stage changes as dated events. The date a ' +
        'heifer became a cow is needed by every age-at-first-calving indicator.'],
      ['Treating strain and line as breeds', 'They appear in the same conversations and often in the ' +
        'same column on a paper form.', 'Keep them as separate attributes. A line within a breed is ' +
        'not a breed, and conflating them makes diversity figures wrong in a direction that looks safe.']
    ]
  };

  D['LIA-C01-05'] = {
    why: 'To establish that welfare, biosecurity and conservation are schema requirements and not ' +
      'reporting features. Each of the three is a set of records whose absence is itself a finding, ' +
      'which means they have to be first-class tables rather than note fields filled in when ' +
      'somebody remembers.',
    app: 'An inspection does not ask whether the farm cares about welfare. It asks for the lameness ' +
      'records, the stocking density, the mortality by week and the movement log, and it reads the ' +
      'gaps. A free-text note field produces a farm that has done the work and cannot show it. The ' +
      'same records, held as dated rows with a recorded observer, answer the inspection in a query ' +
      'and — more usefully — let the farm see a trend before the inspector does.',
    arch: 'Welfare observations, movements and genetic contributions each get a table keyed by ' +
      'animal or group with a date and an actor. Conservation reuses the pedigree tables rather ' +
      'than duplicating them: a genetic-diversity report is a query over relationships, which is ' +
      'why the inbreeding mathematics of Module 17 has a purpose beyond curiosity.',
    err: [
      ['Welfare as a free-text note', 'It is the fastest field to add and it accepts anything a ' +
        'stockperson wants to say.', 'Record the observation as a coded value with a date and an ' +
        'observer, and keep the note beside it. A note cannot be counted, and welfare is judged on ' +
        'counts.'],
      ['Recording a movement as a change of pen', 'Updating the animal’s location is the obvious ' +
        'implementation and it keeps the current state right.', 'Record the movement as an event ' +
        'with a from, a to and a date. Tracing contact needs the history, and the current pen ' +
        'cannot reconstruct it.'],
      ['Treating mortality as the absence of a record', 'An animal that stops appearing has clearly ' +
        'gone.', 'Record a death with a date and a cause. An indicator over an unrecorded ' +
        'disappearance has no denominator and no cause distribution.']
    ]
  };

  D['LIA-C01-06'] = {
    why: 'Because "where is this animal" and "who is it housed with" are the two questions every ' +
      'disease investigation starts from, and neither is answerable unless place is modelled before ' +
      'animal. The four levels — farm, facility, housing unit, management group — are kept separate ' +
      'here because collapsing any two of them makes one of those two questions unanswerable.',
    app: 'A herd can span three barns and a barn can hold two herds. That sentence is why pen and ' +
      'herd cannot be the same column. When a notifiable disease is suspected, the question is ' +
      'which animals shared air and which shared a management decision, and those are different ' +
      'sets. A system with one grouping concept answers one of the two and guesses the other.',
    arch: 'Farm has facilities; a facility has housing units; an animal occupies exactly one ' +
      'housing unit at a time and its occupancy history is the movement table. Management groups ' +
      'are a separate membership table laid over the top, with its own history. The same four ' +
      'levels describe a twelve-cow smallholding, where three of them are degenerate, and a ' +
      '40 000-bird site, where all four are in use.',
    steps: [
      'Create farm, then facility with a foreign key to farm, then housing_unit with one to facility.',
      'Give housing_unit a capacity and a floor area, because stocking density is a welfare figure ' +
      'and it needs both.',
      'Create the occupancy table with animal, housing unit, from-date and to-date, and index it on ' +
      'animal and on housing unit.',
      'Create the management group and its membership table separately, with its own dated history.',
      'Test with the awkward case: one group spanning two facilities, and one facility holding two ' +
      'groups. If either breaks a query, the model is wrong.',
      'Check that "who was housed with animal X on a given date" is a single query. If it needs ' +
      'application code, the occupancy table is indexed wrongly.'
    ],
    err: [
      ['Using pen as the group', 'On most farms the pen and the group coincide most of the time.',
        'Keep them separate. They diverge exactly when it matters, which is during an outbreak or a ' +
        'regrouping.'],
      ['Storing the current location only', 'It is what the screen shows and it is one column.',
        'Store occupancy with dates. Contact tracing reads the history and nothing else will do.'],
      ['Capacity without floor area', 'A head count is the number people quote.', 'Store both. ' +
        'Stocking density in square metres per head is the welfare figure, and head count alone ' +
        'cannot produce it.']
    ]
  };

  D['LIA-C01-07'] = {
    why: 'To establish the discipline that makes Part IV joinable: every one of these five ' +
      'management functions is a stream of dated events with an actor and a method, not a state on ' +
      'the animal row. Once that is settled, feed, water, veterinary, breeding and production ' +
      'records can all be queried the same way and against each other.',
    app: 'Intake is the difference between what was offered and what was refused, which means two ' +
      'records rather than one. A system that stores "fed 22 kg" cannot distinguish a cow that ate ' +
      '22 kg from a cow that was offered 22 kg and left 4. The second is an early sick cow, and ' +
      'she is the one the system exists to find. The same shape applies to water: a blocked ' +
      'drinker is a welfare event visible only as availability recorded separately from consumption.',
    arch: 'Five event tables, each with animal or group, a date, an actor and a method column. The ' +
      'method column is what makes the measurement comparable later: a weight from a crate and a ' +
      'weight from a girth tape are both weights and they are not the same measurement.',
    err: [
      ['Recording intake as a single number', 'The feed wagon reports what it dropped, so that is ' +
        'the number available.', 'Record offered and refused separately. Intake is derived, and ' +
        'refusal is the early warning.'],
      ['Mixing observation with diagnosis', 'A stockperson naturally writes "mastitis" when she ' +
        'sees clots.', 'Keep the observation and the diagnosis in separate rows. The first is a ' +
        'fact that stands; the second is a judgement that may be revised.'],
      ['Omitting the measurement method', 'Within one farm there is usually only one way of ' +
        'measuring something.', 'Record the method anyway. The day a second scale or a second tape ' +
        'arrives, every historical row without a method becomes ambiguous.']
    ]
  };

  D['LIA-C01-08'] = {
    why: 'Because these four functions decide whether the system is used at all. Labour records ' +
      'are the audit trail the specification requires in §8.5; inventory without expiry dates is a ' +
      'compliance failure in waiting; finance is what turns recorded events into a cost per litre; ' +
      'and indicators are the output that a farmer either acts on or ignores.',
    app: 'Cost per litre is the number a dairy is run on, and it is only computable once litres and ' +
      'costs are both dated events. A farm that records costs monthly and milk daily can produce a ' +
      'monthly cost per litre and nothing finer, which is enough to see a trend and not enough to ' +
      'find its cause. The ordering in this lesson — finance last — is the reason: the events have ' +
      'to exist before a cost can attach to them.',
    arch: 'Labour and inventory are event tables like the rest. Finance attaches a cost row to an ' +
      'existing event rather than duplicating it, so a feed delivery is one row with a quantity and ' +
      'one cost row referring to it. Indicators are views and queries over those events, never ' +
      'stored values, because a stored indicator is a number that was true once.',
    steps: [
      'Create the labour event table with a user, a task, a date and a duration.',
      'Create the inventory tables with quantity, unit and, for medicines, an expiry date that is ' +
      'NOT NULL.',
      'Add a cost table that refers to an existing event rather than carrying its own quantity.',
      'Write each indicator as a query, and in the same statement return the denominator it used.',
      'Refuse to display any indicator whose denominator is zero or unknown; show the denominator ' +
      'instead and say so.'
    ],
    err: [
      ['An indicator with no denominator', 'A count is easy to produce and looks like a measurement.',
        'Always return the denominator with the rate. Fourteen deaths means nothing until it is ' +
        'fourteen out of how many, over what period.'],
      ['Storing computed indicators', 'They are expensive to recompute and cheap to cache.',
        'Compute them on demand. A stored indicator silently stops matching its inputs the first ' +
        'time a historical row is corrected.'],
      ['Medicine inventory without expiry', 'A quantity is what stock control needs and an expiry ' +
        'date is extra typing.', 'Make it NOT NULL. An expired product administered is a food safety ' +
        'incident, and the inventory is the only place that could have prevented it.']
    ],
    tshoot: [
      ['Cost per litre changes when nothing was bought', 'A historical milk record was corrected, ' +
        'changing the denominator of a rate that was computed on demand.', 'Confirm from the audit ' +
        'trail which row changed, and check that the cost figure moved in the direction the ' +
        'correction implies. A rate that moves is correct behaviour; one that does not is a cached ' +
        'value.'],
      ['An indicator shows a rate of over 100 per cent', 'The numerator is being counted over a ' +
        'different period or population than the denominator.', 'Print the numerator, the ' +
        'denominator and both date ranges. The mismatch is almost always a date boundary, not an ' +
        'arithmetic fault.'],
      ['Labour hours exceed the hours in the day', 'Two tasks were recorded as overlapping because ' +
        'durations were entered rather than start and end times.', 'Check for overlapping intervals ' +
        'per person per day, and decide whether the farm records tasks or shifts. Both are valid; ' +
        'mixing them is not.']
    ]
  };

  /* ---------------------------------------------- Course II: engineering and the workstation */

  D['LIA-C02-01'] = {
    why: 'To give a learner the vocabulary for the rest of the course, and to make the distinction ' +
      'between a functional and a non-functional requirement concrete before it costs anything. The ' +
      'specification being studied is itself the worked example: twenty functional requirements with ' +
      'priorities in §7, five groups of non-functional ones in §8, and an architecture in Part IV ' +
      'that exists to satisfy both.',
    app: '"Record a vaccination" and "record a vaccination within three seconds, offline, with the ' +
      'operator logged" describe the same button and lead to different systems. The first can be ' +
      'built in an afternoon against a remote database. The second requires local storage, a ' +
      'record identity generated on the device, an authentication model and a reconciliation ' +
      'strategy. On a farm the second is the requirement, because the parlour has no signal and the ' +
      'cow does not wait.',
    arch: 'The layering this course builds — acquisition, data, service, application, presentation — ' +
      'is introduced here as the structure that lets non-functional requirements be satisfied in ' +
      'one place. Offline operation is a property of the acquisition and data layers; a three-second ' +
      'response is a property of the data and service layers; neither is something the presentation ' +
      'layer can fix.',
    err: [
      ['Writing non-functional requirements as adjectives', '"Fast", "reliable" and "secure" feel ' +
        'like requirements and are agreed to without argument.', 'State a number and a condition. ' +
        '"Within three seconds on the parlour tablet with no network" can be tested; "fast" cannot ' +
        'be failed.'],
      ['Treating the architecture as a diagram', 'A layer diagram is produced early and then not ' +
        'referred to again.', 'Use it as a rule about who may call whom. A layering nobody enforces ' +
        'is decoration, and the first cross-layer call makes the rest inevitable.'],
      ['Collecting requirements only from the manager', 'The person who commissions the system is ' +
        'the person available for meetings.', 'Get the parlour and the handling race in the room. ' +
        'The requirements that kill a livestock system are the ones about cold hands and five a.m.']
    ]
  };

  D['LIA-C02-02'] = {
    why: 'Because an animal genuinely is an object — a thing with an identity that persists while ' +
      'its attributes change — and that is the one case where object modelling earns its keep ' +
      'without argument. The three patterns this course uses are introduced here so that later ' +
      'lessons can name them instead of re-deriving them.',
    app: 'Species-specific behaviour is the recurring case, and it is the one that shows why the ' +
      'strategy pattern is worth the name. Gestation length, weaning age, the unit of record and ' +
      'the production events all differ by species. Expressed as branches, adding camels means ' +
      'finding every switch. Expressed as a per-species configuration selected at run time, adding ' +
      'camels means adding a row, and the exercise in this lesson measures the difference in lines.',
    arch: 'Repository, so one place knows how an animal is stored and a change of engine touches ' +
      'one file. Strategy, so per-species behaviour is selected by data rather than by code. ' +
      'Observer, so a sensor reading notifies whoever cares without the sensor knowing who that is.',
    steps: [
      'Write the animal repository with the four operations the course needs, and nothing else.',
      'Move every piece of species-specific behaviour out of the application code and into a ' +
      'configuration the repository reads.',
      'Add a tenth species using only configuration, and confirm no code changed.',
      'Add structured logging at the repository boundary, so every write is attributable without ' +
      'each caller remembering to log.',
      'Write the tests before the error handling, so the error paths have a caller that exercises them.',
      'Make the first commit of the schema a single commit with a message that says why, not what.'
    ],
    err: [
      ['A switch on species', 'It is the shortest route from a requirement to working code, and the ' +
        'first two species fit in five lines.', 'Put the per-species constants in data. By the ' +
        'eighth species the switch exists in six files and they have diverged.'],
      ['Catching every exception and continuing', 'It keeps the application running, which looks ' +
        'like robustness.', 'Catch what you can handle and let the rest reach a log. A recording ' +
        'application that swallows a failed write loses the record and reports success.'],
      ['Logging after the fact', 'Logging is added when something has already gone wrong and needs ' +
        'diagnosing.', 'Log at the repository boundary from the first commit. Retro-fitted logging ' +
        'covers the paths you already understand and misses the one that failed.'],
      ['Commit messages that restate the diff', '"Updated animal.js" is true and takes no thought.',
        'Write why the change was needed. Version control is the only documentation that cannot ' +
        'drift out of date, and only if it carries reasons.']
    ]
  };

  D['LIA-C02-03'] = {
    why: 'Because the install order of these four runtimes is not arbitrary, and getting it wrong ' +
      'produces failures that look like something else entirely. Node and Python both write ' +
      'themselves onto the PATH; MySQL wants a service account and a data directory decided before ' +
      'its first start; Git wants an identity configured before the first commit rather than after.',
    app: 'On a farm the workstation question is real rather than academic: the machine that ' +
      'develops the system is often the machine that runs it, and the office has one. That makes ' +
      'the data directory decision in particular worth taking deliberately, because moving MySQL’s ' +
      'data directory after it holds a herd is a maintenance window the parlour cannot afford.',
    steps: [
      'Install the editor first, so every later configuration file is edited in the tool the course uses.',
      'Install Git and set the identity immediately, before the first commit exists to be rewritten.',
      'Install Node at the pinned major version and confirm it with node --version rather than assuming.',
      'Install Python at the pinned version and confirm that the python3 on the PATH is that one.',
      'Decide the MySQL data directory and service account, then install, then start. In that order.',
      'Run the stack check script and keep its output with the installation notes, including the ' +
      'end-of-life dates it prints.'
    ],
    err: [
      ['Installing MySQL before deciding the data directory', 'The installer offers a default and ' +
        'accepting it is one keystroke.', 'Decide first. Moving the directory later means stopping ' +
        'the database that the parlour is using.'],
      ['Assuming the PATH', 'Two Pythons and two Nodes on one Windows machine is normal, and both ' +
        'answer to the same command name.', 'Check the version of the one the shell actually finds, ' +
        'and record it. A course example failing on a learner’s machine is usually this.'],
      ['Writing shell examples without saying which shell', 'PowerShell and a POSIX shell look ' +
        'similar enough in short commands.', 'State the shell at the top of every example. They ' +
        'disagree about quoting, path separators and environment variables, and the disagreement is ' +
        'silent.']
    ],
    tshoot: [
      ['node --version reports a version nobody installed', 'A second Node, usually from a bundled ' +
        'tool, is earlier on the PATH.', 'Print the resolved path of the executable, not the ' +
        'version. The version tells you what ran; the path tells you why.'],
      ['MySQL will not start after installation', 'The data directory was initialised under a ' +
        'different account from the one the service runs as.', 'Read the error log before changing ' +
        'anything. A permissions failure and a corrupt directory look identical from the service ' +
        'manager and need opposite responses.'],
      ['Git refuses the first commit', 'user.name and user.email were never set.', 'Set them ' +
        'globally and commit again. The commit is not lost; it was never made.']
    ]
  };

  D['LIA-C02-04'] = {
    why: 'Because a project layout is a decision you only get to make once cheaply. The five ' +
      'top-level parts of this project — frontend, backend, Python service, database scripts, ' +
      'documentation — have different build steps, different runtimes and different review ' +
      'audiences, and separating them at the top level is what keeps those differences from leaking ' +
      'into each other.',
    app: 'The environment variable rule has a specific farm consequence: everything that differs ' +
      'between one installation and another belongs in the environment, and nothing secret belongs ' +
      'in a file that is committed. A farm server’s database password in a repository is a password ' +
      'the next contractor has, and on a system holding medicine records that is not a theoretical ' +
      'concern.',
    arch: 'Five top-level directories, each self-contained enough to be built alone. The database ' +
      'scripts are numbered so that their order is part of their names, because a schema applied ' +
      'out of order fails in ways that read as missing tables rather than as an ordering mistake.',
    steps: [
      'Create the five top-level directories before writing any code, and commit the empty structure ' +
      'with a README in each.',
      'Number the SQL scripts from 01, and make the numbering the only thing that defines their order.',
      'Put every per-installation value in an environment file, and commit an example of it with the ' +
      'values removed.',
      'Add the real environment file to .gitignore in the same commit that creates the example, not ' +
      'in a later one.',
      'Pin every dependency to an exact version and commit the lockfile.',
      'Verify from a clean clone that the install works with no manual steps that are not in the README.'
    ],
    err: [
      ['Committing the environment file', 'It is needed to run the project and it is right there ' +
        'next to the example.', 'Add it to .gitignore in the same commit as the example. A secret ' +
        'committed once is in the history forever.'],
      ['A dependency range instead of a pin', 'A caret range gets bug fixes for free and that is ' +
        'the usual advice.', 'Pin exactly, on a legacy stack especially. A range on Node 12 resolves ' +
        'differently every month and eventually resolves to something that will not install at all.'],
      ['Unnumbered SQL scripts', 'Descriptive names read better in a directory listing.',
        'Number them. The order is part of the meaning, and a name that does not carry it relies on ' +
        'somebody remembering.']
    ]
  };

  D['LIA-C02-05'] = {
    why: 'Because the specification requires both an offline course and an offline system, and that ' +
      'requirement has to be tested from a machine with the cable out rather than asserted. The ' +
      'lesson also exists to state plainly what the pinned stack is, because a course that teaches ' +
      'these versions without saying they are past end of life is training people to build ' +
      'something indefensible.',
    app: 'A farm server with no route to the internet is not a compromise here; it is the design. ' +
      'The specification mandates Node 12, MySQL 5.6.3-M6 and Python 3.7, and all three are past ' +
      'their vendor end-of-life dates — Node 12 on 30 April 2022, MySQL 5.6 on 5 February 2021, ' +
      'Python 3.7 on 27 June 2023. The pinned MySQL is worse than merely old: 5.6.3-M6 is a ' +
      'development milestone Oracle published on 3 October 2011 for use at the user’s own risk, ' +
      'with no supported upgrade path even to 5.6 general availability. Isolation is the only ' +
      'honest answer, and the deployment lessons in Course IX implement it.',
    steps: [
      'Mirror or vendor every dependency while the network is available, and record the exact ' +
      'versions mirrored.',
      'Copy the documentation for each runtime locally, because an offline system with online-only ' +
      'documentation is an offline system nobody can fix.',
      'Disconnect the machine and run the whole install from the mirror.',
      'List every step that only worked while connected, and fix each one before claiming the ' +
      'install is offline.',
      'Write down the four end-of-life dates with their sources, and keep that note with the ' +
      'installation record.',
      'Decide, and record, that the server has no route out — then verify it from the server itself ' +
      'rather than from the firewall configuration.'
    ],
    err: [
      ['Claiming an offline install that was never tested offline', 'Everything resolves from a warm ' +
        'cache and the install appears to need nothing.', 'Pull the cable and run it again. The ' +
        'cache is the thing being tested, and it is the thing that will not be there on the farm.'],
      ['Pretending the pinned stack is current', 'Saying so is awkward in a course and nobody asks.',
        'State the dates. A learner who does not know Node 12 is unmaintained will eventually expose ' +
        'it to a network.'],
      ['Treating isolation as optional hardening', 'The system works perfectly well with a route out, ' +
        'right up until it does not.', 'Treat no-route-out as a functional requirement of this stack. ' +
        'It is the condition under which running known-unpatched software is defensible at all.']
    ],
    tshoot: [
      ['The offline install fails on one package', 'That package was resolved from the network ' +
        'during the mirroring step and never written to the mirror.', 'Compare the lockfile against ' +
        'the mirror contents rather than re-running the install. The missing name is in the diff.'],
      ['The install works offline but the application will not start', 'A runtime is reaching out ' +
        'for something at start-up — a time server, a telemetry endpoint, a certificate check.',
        'Watch the outbound connection attempts from the machine. The failure is usually a timeout ' +
        'being waited on, not an error being reported.']
    ]
  };

  /* ---------------------------------------------- Course III: HTML, CSS and JavaScript */

  D['LIA-C03-01'] = {
    why: 'Because every animal record in this system begins as somebody typing into a form, usually ' +
      'quickly and often outdoors, and the browser can refuse the commonest bad record before any ' +
      'code runs. Using the input types the browser already understands removes a whole layer of ' +
      'validation that would otherwise be written twice — once in JavaScript and once in SQL — and ' +
      'written subtly differently both times.',
    app: 'The parlour tablet is the test. A date field with a max of today refuses a calving dated ' +
      'next March, which is the typing slip a date picker makes easiest. A number field with a min ' +
      'and a max refuses a 4 000 kg cow. Neither check needs a round trip, which matters because ' +
      'the parlour has no signal and the cow is already moving.',
    steps: [
      'Write the document structure first and validate it, before any styling exists to hide a ' +
      'malformed tree.',
      'Choose the input type for each field from what the data actually is: date for a date, number ' +
      'with min and max for a measurement, select for a closed list.',
      'Add required to the fields that genuinely cannot be absent, and to no others.',
      'Give every select an empty first option, or required can never fail on it.',
      'Test the form with the keyboard alone, start to finish, before considering it done.'
    ],
    err: [
      ['Using a text input for a date', 'It accepts anything and never complains, which during ' +
        'development looks like flexibility.', 'Use type="date" with a max. Free-text dates arrive ' +
        'in four formats and the one that breaks is the one typed by the person who never reads the ' +
        'hint.'],
      ['required on a select with no empty option', 'The attribute is added and appears to work ' +
        'because the field is never empty.', 'Add an empty first option. Without it the first real ' +
        'value is pre-selected and the field cannot be invalid, so required does nothing.'],
      ['Treating browser validation as security', 'It rejects bad input visibly, which feels like ' +
        'protection.', 'Keep all three layers. The browser is for the honest user in a hurry; the ' +
        'database constraints and the server checks are for everything else.']
    ]
  };

  D['LIA-C03-02'] = {
    why: 'Because the first project in the specification is a registration interface, and it forces ' +
      'every decision the rest of the course depends on: what identifies an animal, which fields are ' +
      'required, which are species-specific, and what happens when the code already exists. Semantic ' +
      'markup is the vehicle, and its payoff is navigation rather than tidiness.',
    app: 'A stockperson using a screen reader navigates by heading and lands in fields by label. A ' +
      'form built from unlabelled divs is not merely untidy for that person; it is a form in which ' +
      'they cannot tell which box they are typing into. On a farm where one worker has poor sight ' +
      'and the registration form is used daily, that is the difference between a system used and a ' +
      'system worked around.',
    arch: 'The species-specific fields are grouped in their own fieldset and driven by the species ' +
      'configuration rather than written per species. That is the first appearance of the pattern ' +
      'the TypeScript and React courses formalise: one form, configured by data.',
    steps: [
      'Build the heading hierarchy first and check it reads as an outline with no level skipped.',
      'Associate every input with a label using for and id, not by nesting and hoping.',
      'Group the species-specific inputs in a fieldset with a legend that names the species.',
      'Decide and implement what happens when a duplicate code is submitted, before the form is ' +
      'considered complete.',
      'Run an HTML validator over the page and fix everything it reports, including the warnings.',
      'Complete the whole form with the keyboard alone, and then with the screen reader the farm uses.'
    ],
    err: [
      ['Placeholder text instead of a label', 'It looks cleaner and saves vertical space on a small ' +
        'screen.', 'Use a real label. A placeholder disappears the moment somebody types, and a ' +
        'half-filled form with no labels cannot be checked before submitting.'],
      ['Skipping heading levels for appearance', 'An h3 happens to be the right size where an h2 ' +
        'belongs.', 'Fix the size in CSS and keep the hierarchy. The levels are the navigation ' +
        'structure, not the type scale.'],
      ['Showing a duplicate-code error after clearing the form', 'Re-rendering the form is the ' +
        'simplest response to a failed submission.', 'Preserve every entered value and move focus ' +
        'to the field at fault. A stockperson who has to retype nine fields will stop using the form.']
    ]
  };

  D['LIA-C03-03'] = {
    why: 'Because debugging a layout you do not understand costs more hours than learning the box ' +
      'model did. CSS is three ideas with a large surface — a selector chooses, the cascade ' +
      'decides, the box model allocates — and almost every farm dashboard is Flexbox in one ' +
      'direction or Grid in two with a sensible gap.',
    app: 'A farm office screen is frequently read from two metres away, which makes the type scale ' +
      'and the spacing functional rather than decorative. Shrinking text to make something fit is ' +
      'the failure mode this course rejects everywhere: a dashboard nobody can read from the door ' +
      'is a dashboard nobody looks at.',
    err: [
      ['Fighting the cascade with !important', 'It makes the immediate problem go away in one line.',
        'Find the selector that is winning and make yours more specific or earlier. Every ' +
        '!important makes the next override harder, and they accumulate.'],
      ['Using margins to centre things', 'It works in the one case being looked at.', 'Use the ' +
        'layout system. Flexbox and Grid both centre in one declaration, and the margin version ' +
        'breaks at the first width nobody tested.'],
      ['Setting widths in pixels on content containers', 'It gives exact control and looks right on ' +
        'the development machine.', 'Let the layout do it. A fixed width is a promise about a screen ' +
        'size that the farm office will not keep.']
    ]
  };

  D['LIA-C03-04'] = {
    why: 'Because the responsive problem on a farm is a range problem rather than a phone problem: ' +
      'the same dashboard has to work at 1280 pixels on a desk and at 1920 on a wall. The hardest ' +
      'case is a data table, where the design decision is which columns survive and which collapse ' +
      'into a detail view.',
    app: 'A herd table with twelve columns cannot simply shrink. At 1280 the three columns that ' +
      'identify the animal — tag, species, status — have to be present, because a table that ' +
      'identifies nothing is not a shorter table but a useless one. The other nine belong behind a ' +
      'row expansion. The same principle governs navigation: a menu that wraps to a second row at ' +
      'full size is better than one that shrinks until the labels are unreadable.',
    steps: [
      'List the table’s columns and rank them by whether they identify the animal or describe it.',
      'Decide the identifying set, and make it present at every width without exception.',
      'Choose the breakpoints from the widths the farm actually has, not from a framework’s defaults.',
      'Implement the detail view before removing any column, so nothing becomes unreachable.',
      'Check every width with the farm’s own data rather than with short sample values.',
      'Confirm that no text anywhere falls below the body size at any width.'
    ],
    err: [
      ['Shrinking the font to fit', 'It is a one-line change and makes everything fit immediately.',
        'Remove or collapse content instead. Below about 0.8 rem a farm office screen read from two ' +
        'metres is illegible, and the fit achieved is not a fit.'],
      ['Testing with sample data', 'Short names and round numbers lay out neatly.', 'Test with the ' +
        'farm’s longest breed name and its most precise measurement. Real data is what breaks a ' +
        'table.'],
      ['Hiding an identifying column at a narrow width', 'Something has to go and the tag number is ' +
        'the narrowest.', 'Hide a descriptive column. A row that cannot be traced to an animal is ' +
        'not a row.']
    ]
  };

  D['LIA-C03-05'] = {
    why: 'Because JavaScript in this system does three jobs — respond to the user, shape data for ' +
      'display, talk to an API — and two of its properties cause most of the bugs in all three. ' +
      'Numbers are floating point, so weights and money need deliberate rounding. Equality has two ' +
      'forms and only the strict one behaves predictably.',
    app: 'A tag number read from a form is a string even when every character is a digit. Compared ' +
      'loosely against a number from the database it will sometimes match and sometimes not, and ' +
      'the day it silently matches the wrong animal is the day the bug is found. The rule that ' +
      'follows — decide the type at the boundary and compare strictly thereafter — is worth more ' +
      'than the rest of the lesson.',
    err: [
      ['Loose equality', 'It does what you meant most of the time, which is the problem.',
        'Use strict equality everywhere and convert deliberately at the boundary. A tag number is ' +
        'a string; decide that once.'],
      ['Summing weights with floating point and displaying the result raw', 'The arithmetic is ' +
        'correct to fifteen digits and the display is not the first concern.', 'Round at display, ' +
        'with a stated number of decimals. A total of 1 247.000 000 000 000 2 kg in a report ' +
        'destroys confidence in every other figure on the page.'],
      ['Mutating an array while iterating it', 'Removing sold animals from the list being walked is ' +
        'the obvious implementation.', 'Build a new array. Mutation during iteration skips ' +
        'elements, and the ones it skips are adjacent to the ones removed.']
    ]
  };

  D['LIA-C03-06'] = {
    why: 'Because the DOM, events and asynchrony are where a working page becomes a usable one. ' +
      'Two rules carry most of the value: attach a handler to a container rather than to every row, ' +
      'and make a handler that does work say so visibly. JSON matters for one specific reason — it ' +
      'has no date type, so every date is a string and every string needs a stated format.',
    app: 'A herd table with eight hundred rows and a handler on each is eight hundred handlers that ' +
      'have to be removed and re-added every time the list changes. One handler on the table body, ' +
      'reading which row was clicked, survives every re-render. On a farm office machine that is ' +
      'several years old, the difference is visible to the user.',
    steps: [
      'Attach one handler to the table body and identify the row from the event target.',
      'Make every action that reaches the network show that it is working, before it finishes.',
      'Fix a single date format at the boundary — ISO 8601 — and convert once on the way in and ' +
      'once on the way out.',
      'Use async and await rather than chains, so the waiting reads in the order it happens.',
      'Handle the rejection in the same function as the await, not in a global handler.'
    ],
    err: [
      ['A handler per row', 'It is the direct translation of "each row is clickable".',
        'Delegate to the container. Per-row handlers have to be managed on every re-render, and ' +
        'the one that is missed is a row that silently does nothing.'],
      ['Assuming a date string’s format', 'The data arrived looking like a date and parsed ' +
        'correctly in testing.', 'State the format and parse it explicitly. JSON has no date type, ' +
        'and a string that parses in one locale and not another is the worst kind of bug.'],
      ['An action with no visible response', 'The request was sent and will return shortly.',
        'Show it immediately. An invisible action is pressed twice, and the second press is a ' +
        'duplicate record.']
    ],
    tshoot: [
      ['Clicking a row does nothing after the table refreshes', 'Handlers were attached per row and ' +
        'the rows were replaced.', 'Move the handler to the container. Re-attaching after every ' +
        'render treats the symptom and will be forgotten in one place.'],
      ['Dates are one day out for some users and not others', 'A date-only value is being parsed as ' +
        'a timestamp and shifted by the time zone.', 'Compare the raw string with the displayed ' +
        'value for one known record. If they differ, the conversion is happening where it should not.']
    ]
  };

  D['LIA-C03-07'] = {
    why: 'Because this is where the JavaScript module becomes a livestock lesson: a derived figure ' +
      'needs the age of its inputs as much as the inputs themselves. An average daily gain computed ' +
      'from a weighing eight months old is arithmetically correct and practically worthless, and ' +
      'only the system can know which it is.',
    app: 'The gain report is the worked case. Per-animal average daily gain, a group mean, and a ' +
      'flag for animals whose last weighing is too old to trust. The stale threshold has to be a ' +
      'parameter because it differs by enterprise: a beef finishing unit weighs monthly, a hill ' +
      'flock twice a year, and the same literal cannot serve both.',
    steps: [
      'Compute per-animal gain only where there are at least two weighings, and exclude the rest ' +
      'rather than treating them as zero gain.',
      'Carry the date of the latest weighing through the computation, not just the weight.',
      'Take the stale threshold as a parameter with a default, and state the default in the output.',
      'Return the count of animals excluded alongside the group mean.',
      'Decide what the user sees when a save fails, and implement it — "nothing" is the decision ' +
      'that is usually wrong.'
    ],
    err: [
      ['Counting a single weighing as zero gain', 'The animal has a weight, so it has data, and ' +
        'excluding it feels like losing information.', 'Exclude it and report how many were ' +
        'excluded. One weighing is not a gain, and including it as zero drags the group mean ' +
        'towards zero.'],
      ['A hard-coded staleness threshold', 'Thirty days is reasonable and the number has to come ' +
        'from somewhere.', 'Make it a parameter. A hill flock weighed twice a year would have every ' +
        'animal flagged, and the flag would be ignored thereafter.'],
      ['Silent failure on save', 'The error was caught, so nothing crashed.', 'Show it. A caught ' +
        'error that reaches no user is a lost record presented as a successful one.']
    ]
  };

  /* ---------------------------------------------- Course IV: TypeScript, React, the shell */

  D['LIA-C04-01'] = {
    why: 'Because this system has dozens of record shapes that differ in small ways between ' +
      'species, passed between a form, an API and a database, which is precisely the situation ' +
      'where a type system earns its cost. A status that is exactly four literal values rather than ' +
      'any string turns a class of runtime bug into a compile error.',
    app: 'The species variation is the reason. A fleece weight belongs to sheep, a milk yield to ' +
      'dairy species, a clutch to poultry. Written as optional fields on one animal interface, ' +
      'every consumer has to check every field. Written as a measurement keyed by a definition, ' +
      'the type says what is possible and the data says what applies.',
    arch: 'Most livestock records are data rather than behaviour, so they are plain typed objects. ' +
      'Classes are used where an object genuinely has behaviour, which in this system is a short ' +
      'list, and the lesson says so rather than modelling everything as a class because the ' +
      'language allows it.',
    err: [
      ['Typing a status as string', 'Every status is a string, so the type is accurate.',
        'Use a union of literals. "sold" and "Sold" are both strings and only one of them is a ' +
        'status, and the compiler can tell you which.'],
      ['Using any at the API boundary', 'The data has not been checked yet, so any is honest about ' +
        'what is known.', 'Use unknown and a type guard. any removes the checking everywhere it ' +
        'spreads to, which is everywhere it is assigned.'],
      ['Modelling every record as a class', 'It is the object-oriented habit and it looks organised.',
        'Keep plain data as plain data. A class with no methods is a type with extra ceremony and a ' +
        'constructor to keep in step.']
    ]
  };

  D['LIA-C04-02'] = {
    why: 'Because data arriving from an API is unknown until something checks it, and a type guard ' +
      'is that check written so the compiler believes the result. Generics are what let one paged ' +
      'list serve animals and treatments without either losing its type.',
    app: 'On an offline-first system the API boundary is crossed after a reconnection, with data ' +
      'that may have been queued for hours by a device running an older version of the client. ' +
      'Trusting its shape is not a style question. A guard at that boundary is what stops a stale ' +
      'record shape reaching the database as a partial row.',
    err: [
      ['Casting instead of guarding', 'A cast compiles immediately and the data usually is the ' +
        'shape claimed.', 'Write the guard. A cast tells the compiler to stop checking; it does not ' +
        'make the data correct.'],
      ['A promise that rejects with anything', 'Throwing is the language’s own error mechanism and ' +
        'needs no design.', 'Return a result union carrying either data or a typed error. A caller ' +
        'can then be made to handle the failure, which a rejection cannot.'],
      ['Generics with no constraint', 'An unconstrained type parameter accepts everything and never ' +
        'complains.', 'Constrain it to what the function actually needs. An unconstrained generic ' +
        'is any wearing a letter.']
    ]
  };

  D['LIA-C04-03'] = {
    why: 'Because the animal model is the one every other model references, and getting it ' +
      'precisely right here is cheaper than anywhere later. The crucial separation is between the ' +
      'stable internal identifier and the tag number, which is not it: tags are reused, replaced and ' +
      'occasionally duplicated, and anything keyed on them inherits all three problems.',
    app: 'Species-specific measurements are the design test, and the exercise states it: a fleece ' +
      'weight on a chicken must be an error, and adding camels must require no type change at all. ' +
      'Both are satisfied by the same decision — measurements are keyed by a definition that names ' +
      'the species it applies to, rather than by a column per measurement.',
    arch: 'Animal, Species, Breed, MeasurementDefinition and Measurement. Everything species-specific ' +
      'lives in the definition, and the API types are generated from the same definitions, so a ' +
      'change to the model is a compile error in the client rather than a surprise in production.',
    steps: [
      'Define Animal with a stable identifier and a separate tag number, and never key anything on ' +
      'the tag.',
      'Define Species and Breed, with breed referencing species.',
      'Define MeasurementDefinition carrying the species it applies to, its unit and its plausible range.',
      'Define Measurement referring to an animal and a definition, with a value, a date and a method.',
      'Generate the API types from these definitions rather than writing them twice.',
      'Prove the fleece-on-a-chicken case fails before the row is written, and prove that adding a ' +
      'camel changes no type.'
    ],
    err: [
      ['Keying records on the tag number', 'It is the number everybody says out loud and it is ' +
        'unique on the farm today.', 'Key on a stable internal identifier. Tags are reused between ' +
        'years and replaced when lost, and both events would rewrite history.'],
      ['A column per measurement', 'Milk yield and fleece weight are different things and columns ' +
        'are simple.', 'Use a measurement table with a definition. Nine species with four ' +
        'measurements each is thirty-six columns, most of them null on most rows.'],
      ['Writing the API types a second time', 'The client needs types and the server already has ' +
        'them in a different language.', 'Generate them from one source. Two hand-written copies ' +
        'agree on the day they are written and never again.']
    ]
  };

  D['LIA-C04-04'] = {
    why: 'Because the commonest mistake in a data-heavy React application is keeping the same fact ' +
      'in two pieces of state, and the cure — derive rather than copy — has to be learned before ' +
      'the application is large enough for the habit to matter.',
    app: 'The herd table is the example. The selected animal, the filtered list and the sort order ' +
      'are all derivable from the herd and a few parameters. Stored separately, they go out of step ' +
      'the first time an animal is sold while a filter is active, and the screen then shows an ' +
      'animal that is no longer in the herd.',
    err: [
      ['Copying props into state', 'The component needs to change the value, and state is where ' +
        'changeable things live.', 'Derive it, or lift the state up. A copy stops tracking the ' +
        'original on the first render after it changes.'],
      ['Storing derived values', 'Recomputing on every render looks wasteful.', 'Compute it. The ' +
        'cost is almost always negligible and the correctness is free; memoise only when a ' +
        'measurement says to.'],
      ['Fetching in the component body', 'It runs when the component renders, which is when the ' +
        'data is wanted.', 'Fetch in an effect with a cleanup. A fetch in the body runs on every ' +
        'render, which on a table is once per keystroke.']
    ]
  };

  D['LIA-C04-05'] = {
    why: 'Because livestock form rules are conditional — a pregnancy diagnosis only for females of ' +
      'species that gestate, a lactation number only for dairy species — and the only way to keep ' +
      'that manageable is to drive the form from the same definitions the data model uses rather ' +
      'than writing a form per species.',
    app: 'Routing matters for one concrete reason: a farm worker wants to send somebody a link to an ' +
      'animal. An application whose state lives only in memory cannot produce that link, and the ' +
      'workaround is a phone call describing a tag number.',
    arch: 'Context carries what is genuinely global — the signed-in user, the selected farm, the ' +
      'theme — and nothing else. Everything else is passed explicitly, because a value in context ' +
      'is a value whose origin is invisible at the point of use.',
    err: [
      ['A form component per species', 'Each species has different fields, so each gets a form.',
        'Drive one form from the species and measurement definitions. Nine forms diverge, and the ' +
        'divergence is discovered one species at a time.'],
      ['Putting everything in context', 'It removes prop drilling and makes any value available ' +
        'anywhere.', 'Keep it to the genuinely global. A value from context has no visible origin, ' +
        'and a component that reads six of them cannot be tested in isolation.'],
      ['State that is not in the URL', 'The application works and the state is in memory where it ' +
        'is needed.', 'Put the addressable things in the route. "Look at animal 1203" should be a ' +
        'link, not an instruction.']
    ]
  };

  D['LIA-C04-06'] = {
    why: 'Because the component library exists so the time goes on the livestock problem instead, ' +
      'and the one discipline that preserves that benefit is to theme once and never override a ' +
      'component inline.',
    app: 'A confirmation dialog that can be dismissed by clicking outside it is the wrong control ' +
      'for culling an animal. The farm consequence of a mis-click there is a status change on a ' +
      'living animal, so the dialog for destructive actions is configured to require an explicit ' +
      'answer. That is a livestock decision expressed as a component property.',
    err: [
      ['Inline style overrides', 'It fixes the one component that looks wrong, immediately.',
        'Change the theme. Six shades of green arrive one override at a time and none of them can ' +
        'then be changed centrally.'],
      ['A dismissible dialog for a destructive action', 'It is the default and it feels polite.',
        'Require an explicit answer for anything that changes an animal’s status. A dialog ' +
        'dismissed by a stray tap has been answered without being read.'],
      ['A data grid with no stable row identity', 'The index of the row is available and works while ' +
        'nothing changes.', 'Use the animal identifier as the key. Sorting a grid keyed by index ' +
        'moves the selection to a different animal.']
    ]
  };

  D['LIA-C04-07'] = {
    why: 'Because validation runs in three places and the frontend owns the friendliest of them: ' +
      'catch what you can before the request, show the message next to the field, and never clear ' +
      'what the user typed. The architectural half of the lesson is that feature folders localise ' +
      'change in a way that type folders do not.',
    app: 'A stockperson who loses nine typed fields to one validation failure will fill the form in ' +
      'on paper and type it in later, or not at all. Preserving input is not a nicety; it is the ' +
      'difference between a form used at the point of work and a form used in the office from memory.',
    arch: 'Feature folders rather than type folders: everything about breeding in one directory, ' +
      'rather than every component in one place and every hook in another. A change to breeding then ' +
      'touches one directory, which is also the directory a reviewer reads.',
    steps: [
      'Show each validation message adjacent to its field rather than in a summary at the top.',
      'Preserve every entered value across a failed submission, without exception.',
      'Move focus to the first invalid field, so the keyboard user is where the problem is.',
      'Reorganise the application into feature folders and confirm that one feature’s change touches ' +
      'one directory.',
      'Decide what each screen is for at each width, rather than reflowing and hoping.'
    ],
    err: [
      ['A validation summary only', 'One message block is easier to implement and reads like a ' +
        'report.', 'Put the message next to the field as well. A summary makes the user hunt, and a ' +
        'long form has a lot of places to hunt in.'],
      ['Clearing the form on failure', 'Re-rendering from a clean state is the simplest recovery.',
        'Preserve the values. This single behaviour decides whether a form is used in the parlour or ' +
        'in the office an hour later.'],
      ['Type folders at scale', 'It is the structure every tutorial starts with and it is tidy at ' +
        'first.', 'Group by feature. At thirty modules a change to breeding otherwise touches four ' +
        'directories and a reviewer reads all of them.']
    ]
  };

  D['LIA-C04-08'] = {
    why: 'Because the application shell has to serve pages from the same LAN as the database, with ' +
      'no CDN, no edge and nobody else on call. Next.js supplies file-based routing, a place to ' +
      'fetch data, a production build and a server that can run on the farm; what it does not ' +
      'supply is an operations team, and the deployment lessons take that seriously.',
    app: 'A hundred-metre cable run to a barn is the network this shell works over. Serving pages ' +
      'from the farm server means the parlour tablet loads in a second and keeps working when the ' +
      'office switch is rebooted, which happens. The cost is that every operational concern — ' +
      'restart after a power cut, log rotation, certificate renewal — belongs to the farm.',
    arch: 'The shell sits in the presentation layer and talks to the service layer over the LAN. ' +
      'Nothing in it reaches the database directly, which is what lets the database bind to the ' +
      'loopback interface only.',
    steps: [
      'Create the project and commit the generated structure before changing anything in it.',
      'Put the routes in place, then the layouts, then the data fetching — in that order, so each ' +
      'is testable alone.',
      'Integrate authentication before building any page that shows an animal.',
      'Write the error pages deliberately, including the one for a lost connection to the server.',
      'Produce a production build and measure its start time on the actual farm server, not on the ' +
      'development machine.',
      'Configure the service to start after a power cut without anybody logging in, and test it by ' +
      'pulling the power.'
    ],
    err: [
      ['Testing the build on the development machine only', 'It is the machine in front of you and ' +
        'the build is identical.', 'Measure on the farm server. The development machine is usually ' +
        'several times faster, and the start-up time after a power cut is a number the farm cares ' +
        'about.'],
      ['Exposing the server beyond the LAN', 'It is convenient to check the dashboard from home.',
        'Do not. The runtime is past end of life and has known unfixed defects; convenience is not ' +
        'worth it, and the specification requires offline operation anyway.'],
      ['Error pages written last', 'They are only seen when something is wrong, which is rare in ' +
        'development.', 'Write them early. The lost-connection page is the one a farm worker sees ' +
        'most, and a default stack trace tells them nothing to do.']
    ],
    tshoot: [
      ['Pages load slowly after a restart and then normally', 'The production build is being ' +
        'compiled on demand because the server is running in development mode.', 'Check which mode ' +
        'the service starts in. The symptom is identical to a slow disk and the cause is a flag.'],
      ['The application works in the office and not in the parlour', 'The parlour tablet is ' +
        'resolving the server by a name that only the office DNS knows.', 'Test by address first. ' +
        'If the address works and the name does not, it is resolution and not the application.']
    ]
  };

  /* ---------------------------------------------- Course V: Node, Express, MySQL, Python */

  D['LIA-C05-01'] = {
    why: 'Because one thread and an event loop is the whole explanation for both Node’s strengths ' +
      'and its sharp edges, and a developer who has not understood it writes a synchronous file ' +
      'read that stops every request on the farm server. Understanding the HTTP module before ' +
      'reaching for Express is what makes Express legible rather than magical.',
    app: 'A farm server handles perhaps twenty concurrent users and a steady trickle of node ' +
      'records. That is a workload one thread handles comfortably — until a report reads a ' +
      '200 MB image synchronously, at which point the parlour tablet stops responding and nobody ' +
      'can see why. The single thread is not a limitation to work around; it is a constraint to ' +
      'respect in every file operation.',
    err: [
      ['A synchronous file read in a request path', 'readFileSync is one line and returns the data ' +
        'directly.', 'Use the asynchronous form. The synchronous call blocks every other request ' +
        'for its duration, and on a farm server that duration is a slow disk.'],
      ['Unhandled promise rejections', 'On Node 12 they warn rather than exit, so the process keeps ' +
        'running.', 'Handle them. A rejection that only warns leaves the request hanging and the ' +
        'client waiting forever.'],
      ['Assuming the installed version', 'node is on the PATH and it runs.', 'Check and record it. ' +
        'The pinned version is 12 and the behaviour of unhandled rejections, among other things, ' +
        'differs between majors.']
    ]
  };

  D['LIA-C05-02'] = {
    why: 'Because Express is a pipeline and the discipline that keeps it usable is deciding what ' +
      'each layer is for. A controller translates between HTTP and the domain; a service holds the ' +
      'livestock logic and knows nothing about HTTP. That separation is what makes the logic ' +
      'testable and what lets the same rule serve both a request and a WebSocket message.',
    app: 'The weighing rule is the example that justifies the separation. "A weight with no ' +
      'identified animal is not a record" has to hold whether the weight arrives from the crate’s ' +
      'WebSocket, from a CSV loader or from a form. Written in the controller it holds in one of ' +
      'the three; written in the service it holds in all of them.',
    arch: 'Four layers inside the backend: route, controller, service, repository. Validation sits ' +
      'at the controller boundary because that is the last place the data is still untrusted, and ' +
      'the service may then assume what it was given.',
    steps: [
      'Define the route table first, so the surface is visible on one screen.',
      'Write the controller to read the request, call one service method and shape a response — ' +
      'nothing else.',
      'Put every livestock rule in the service, and give the service no knowledge of request or ' +
      'response objects.',
      'Validate at the controller boundary, and make the service assume validated input.',
      'Write the service tests without starting a server. If that is not possible, the separation ' +
      'has leaked.'
    ],
    err: [
      ['Livestock logic in the controller', 'The rule is needed where the request arrives and that ' +
        'is the controller.', 'Move it to the service. The same rule will be needed by a loader and ' +
        'by a socket, and a copy in each is three rules.'],
      ['Middleware that does not call next', 'The response was sent, so the chain is finished.',
        'Return after sending, or call next. A middleware that does neither leaves the request ' +
        'hanging and the symptom is a timeout with no log line.'],
      ['Validation after the service call', 'The service knows the domain and is the natural place ' +
        'to check.', 'Validate at the boundary. A service that validates its own input cannot ' +
        'distinguish a bad request from a bug in a caller.']
    ]
  };

  D['LIA-C05-03'] = {
    why: 'Because authentication and authorization fail differently and are audited differently, ' +
      'which is why they are separate middleware. The rule that matters most is that the ' +
      'authorization check happens on the server for every request and never only in the user ' +
      'interface, because a hidden button is not a permission.',
    app: 'On a single farm server the state question has a clear answer: the server can keep state, ' +
      'so sessions are simpler than tokens and revocation is actually possible. Revocation is not ' +
      'theoretical on a farm — staff leave, and a token that cannot be revoked until it expires is ' +
      'a credential in somebody’s pocket.',
    arch: 'Authentication middleware first, authorization second, the route handler third, and one ' +
      'error-handling middleware at the end. A request identifier is generated at the top and ' +
      'threaded through every log line, so one request can be followed through the pipeline.',
    steps: [
      'Store passwords with a deliberately slow hash and a per-user salt, before any user exists.',
      'Implement authentication as middleware that sets the user and nothing more.',
      'Implement authorization as separate middleware that reads the user and the route’s required ' +
      'role.',
      'Generate a request identifier at the top of the pipeline and include it in every log line and ' +
      'every error response.',
      'Add one error-handling middleware at the end, and remove every try/catch that only logs.',
      'Verify by calling a privileged endpoint directly, with the user interface bypassed entirely.'
    ],
    err: [
      ['Checking permissions in the interface only', 'Hiding the button prevents the action for ' +
        'every user who uses the interface.', 'Check on the server for every request. The interface ' +
        'is a convenience; the server is the control.'],
      ['A fast password hash', 'It is a hash and it is one-way, which sounds sufficient.',
        'Use a deliberately slow one with a per-user salt. On a runtime that no longer receives ' +
        'security patches, the credential store must not depend on the runtime being sound.'],
      ['Error messages that name the internals', 'The detail is what makes an error useful.',
        'Log the detail with the request identifier and return a message a stockperson can act on. ' +
        'A stack trace in a response is a map of the system.']
    ],
    tshoot: [
      ['A user can do something their role forbids', 'The check exists in the interface and not in ' +
        'the route.', 'Call the endpoint directly with that user’s session. If it succeeds, the ' +
        'authorization middleware is missing from the route rather than broken.'],
      ['Sessions are lost on every restart', 'The session store is in memory and the server was ' +
        'restarted.', 'Decide whether that is acceptable — on a farm server after a power cut, it ' +
        'usually is not — and move the store to the database if not.']
    ]
  };

  D['LIA-C05-04'] = {
    why: 'Because the REST surface is mostly obvious and occasionally not, and the two places it ' +
      'strains are exactly the two this system needs: bulk operations, because a weigh session ' +
      'produces two hundred rows, and real-time updates, because a reader, a scale and a climate ' +
      'node all push.',
    app: 'A weigh session is the case. Two hundred animals through a crate in ninety minutes, with ' +
      'a radio that drops. The endpoints have to let the session start, accept readings as they ' +
      'come, close, and then accept a reading that arrives after the close — and refuse a ' +
      'duplicate idempotently rather than insert it twice. The exercise is judged on exactly that ' +
      'last point.',
    arch: 'Resources for animals, treatments, services and measurements; a POST to a measurement ' +
      'collection rather than a verb endpoint. A WebSocket for the push direction, carrying the same ' +
      'record identities as the REST surface so that a reading can arrive by either route and be ' +
      'stored once.',
    steps: [
      'Model each noun as a resource and resist every temptation to add a verb endpoint.',
      'Give the weigh session its own resource, so a reading belongs to a session rather than to a ' +
      'time range.',
      'Accept the record identity from the device on every reading, by either transport.',
      'Make the insert the arbiter of duplication, and return the original row when it refuses.',
      'Document the surface in a file that ships with the server, not on a website.',
      'Test the late reading explicitly: close the session, then send one, and check there is one row.'
    ],
    err: [
      ['Verb endpoints', 'A path that says what it does reads clearly in the code.', 'Use the ' +
        'method and the resource. Verb endpoints multiply, and two of them eventually do the same ' +
        'thing differently.'],
      ['A row per request for bulk work', 'It is uniform and each row is independently retryable.',
        'Accept a batch with per-row identities. Two hundred requests over a dropping radio is two ' +
        'hundred chances to fail.'],
      ['Documentation on a website', 'It is easier to publish and easier to keep current.',
        'Ship it with the server. This system is required to work offline, and in five years the ' +
        'person maintaining it will have the server and not the website.']
    ]
  };

  D['LIA-C05-05'] = {
    why: 'Because this is the lesson the specification uses as its own worked example of a tutorial, ' +
      'and it follows the fourteen steps of §2.2 in that order deliberately. The substance is that ' +
      'keys are promises: a primary key says this row is identifiable, a foreign key says this value ' +
      'exists over there, and together they are the only thing stopping a treatment from pointing at ' +
      'an animal that was never registered.',
    app: 'Why the birth date is nullable is the farm detail worth noticing. An animal bought as an ' +
      'adult often arrives with no reliable date, and a system that demands one gets a guess typed ' +
      'in and then treated as a fact by every age calculation afterwards. A NULL that the reports ' +
      'handle is better than a fiction they trust.',
    arch: 'The animal table as built in this lesson is the root of the schema. Every table in the ' +
      'remainder of Part IV refers to it, which is what makes the word integrated true rather than ' +
      'aspirational.',
    steps: [
      'Create the database with the character set and collation decided, before any table exists.',
      'Create the species table first, because the animal table references it.',
      'Create the animal table column by column, writing down the reason for each as you go.',
      'Add the primary key, then the unique key on the identification code, then the foreign keys.',
      'Prove each constraint by violating it once and reading the error number.',
      'Record which rules the engine cannot enforce, and where they are enforced instead.'
    ],
    err: [
      ['Making the tag number the primary key', 'It is unique on the farm and it is the number ' +
        'everybody uses.', 'Use a surrogate key. Tags are reused between years and replaced when ' +
        'lost, and either event would rewrite every referring row.'],
      ['A NOT NULL birth date', 'Every animal was born, so the date must exist.', 'Allow NULL for ' +
        'animals acquired as adults. A required field produces a guess, and a guess in a date column ' +
        'is indistinguishable from a fact.'],
      ['Storing the species as text', 'It reads better in a query and avoids a join.', 'Reference ' +
        'the species table. A text column acquires "Dairy", "dairy" and "Dairy cattle" within a year ' +
        'and no report can group them.']
    ]
  };

  D['LIA-C05-06'] = {
    why: 'Because the four statements are easy and the discipline is not. The commonest ' +
      'catastrophic SQL error is an UPDATE that ran before its condition, which is why every one in ' +
      'this course is written with its WHERE clause first. Deleting an animal is the case worth ' +
      'dwelling on, and the answer is that it is almost never right.',
    app: 'A livestock record is referenced by treatments, movements and offspring. Deleting the ' +
      'animal either fails on a foreign key, which is the good outcome, or cascades, which is data ' +
      'loss with a tidy appearance. The right operation is a status change with a date, which is why ' +
      'the animal table has a status and a retirement reason rather than a delete button.',
    steps: [
      'Write the WHERE clause before the SET clause, every time, without exception.',
      'Run the condition as a SELECT first and read the row count.',
      'Key every update on the primary key, not on the tag.',
      'Add the state guard to the update, so running it twice changes nothing the second time.',
      'Check the affected row count rather than only the absence of an error.',
      'Replace every intended DELETE with a status change and a date.'
    ],
    err: [
      ['An UPDATE run before its WHERE clause is typed', 'The editor executes the statement under ' +
        'the cursor and the clause was on the next line.', 'Write the condition first. This single ' +
        'habit prevents the most expensive mistake in this course.'],
      ['Updating by tag number', 'It is the identifier the user supplied.', 'Resolve the tag to an ' +
        'identifier first and update by that. A reused tag makes a tag-keyed update hit two animals, ' +
        'one of them historical.'],
      ['Treating zero affected rows as success', 'No error was returned, so the statement worked.',
        'Check the count. Zero rows means the condition matched nothing, which is a different ' +
        'outcome from the one intended and usually a different bug.']
    ]
  };

  D['LIA-C05-07'] = {
    why: 'Because an index is a promise about speed paid for in write cost and disk, and a ' +
      'transaction is where this system earns its reliability. Recording a calving writes a birth, ' +
      'creates an animal, links two parents and may close a pregnancy; either all of that happens or ' +
      'none of it does, and there is no acceptable middle state.',
    app: 'A calf with no birth record is worse than no calf. It is an animal with no parentage that ' +
      'will be found in a year, when nobody remembers which cow it came from, and its pedigree is ' +
      'then permanently lost. That is the concrete reason the calving is one transaction rather than ' +
      'four statements.',
    arch: 'Indexes added for queries that are actually run, views to give a name to a query the ' +
      'reporting module uses repeatedly, and transactions around every multi-row operation that has ' +
      'a single meaning.',
    steps: [
      'List the queries the application actually runs, then index for those and nothing else.',
      'Put the composite index columns in the order the queries filter them.',
      'Wrap the calving in a transaction and verify, by interrupting it, that nothing partial remains.',
      'Capture LAST_INSERT_ID into a variable immediately, before the next insert overwrites it.',
      'Name the isolation level you are relying on, rather than assuming the default.',
      'Normalise until every fact is in one place, then stop — further normalisation costs joins and ' +
      'buys nothing here.'
    ],
    err: [
      ['Indexing every column', 'An index makes reads faster, so more indexes must be better.',
        'Index the queries you run. Every index is paid for on every write, and a weigh session ' +
        'writes two hundred rows in ninety minutes.'],
      ['Calling LAST_INSERT_ID twice', 'It returns the identifier of the last insert, which is the ' +
        'calf.', 'Capture it into a variable immediately. After the next insert it returns that ' +
        'statement’s identifier, and the birth row then points at the wrong animal.'],
      ['Composite index columns in the wrong order', 'The columns are all in the index, so the ' +
        'query can use it.', 'Put them in the order the query filters. A leading column the query ' +
        'does not filter on makes the index unusable for it.']
    ],
    tshoot: [
      ['A page that was fast last year is slow now', 'A query is scanning a table that has grown, ' +
        'because the index it needs was never added or no longer leads with the filtered column.',
        'Run EXPLAIN on the query. type: ALL on a large table is the answer, and guessing is not.'],
      ['Writes have become slow', 'Indexes have accumulated and every one is maintained on every ' +
        'write.', 'List the indexes and compare them against the queries actually run. The unused ' +
        'ones are pure cost.']
    ]
  };

  D['LIA-C05-08'] = {
    why: 'Because the database is where the farm’s history lives, which makes this the lesson that ' +
      'matters most to an operator. The rule the course states plainly — a backup that has never ' +
      'been restored is not a backup — is the whole lesson, and the pinned engine makes it sharper ' +
      'than usual.',
    app: 'MySQL 5.6 left support on 5 February 2021, and 5.6.3-M6 is a development milestone Oracle ' +
      'published on 3 October 2011 for use at the user’s own risk, with no supported upgrade path ' +
      'even to 5.6 general availability. There will be no security fix and no supported migration. ' +
      'That changes the dump file from a routine to the farm’s actual asset: if the server is lost, ' +
      'the restore is the only path back, and it has to work on a machine that is not this one.',
    arch: 'Least-privilege accounts: the application reads and writes the farm schema and cannot ' +
      'drop it; the AI service reads; the backup user has exactly the three privileges mysqldump ' +
      'needs. No account the application uses holds DELETE on a business table.',
    steps: [
      'Create one database account per role and grant each only what its job needs.',
      'Confirm that no application account holds DROP or DELETE, by reading back SHOW GRANTS.',
      'Write the backup script so that the restore is part of it, not a separate procedure.',
      'Destroy a test copy of the database and restore it from the backup alone.',
      'Check the restored copy with the same row counts and referential-integrity checks as the ' +
      'original, and record how long it took.',
      'Start every performance investigation with EXPLAIN rather than with a change.'
    ],
    err: [
      ['A backup nobody has restored', 'The script runs nightly and the file is there every morning.',
        'Restore one. A zero-byte dump, a truncated dump and a dump of the wrong database all look ' +
        'identical until somebody tries.'],
      ['The application connecting as root', 'It works for everything and avoids a permissions ' +
        'problem during development.', 'Use a least-privilege account. On an unpatched server, the ' +
        'application’s privileges are the upper bound on what an injection can do.'],
      ['Optimising before measuring', 'The slow page is obvious and so is the likely cause.',
        'Run EXPLAIN first. The guessed cause is usually a query that was already using an index, ' +
        'and the real one is usually elsewhere.']
    ],
    tshoot: [
      ['The restore fails partway through', 'The dump was taken without --routines or --triggers ' +
        'and a view or trigger references something absent, or the dump is truncated.',
        'Check the file size against previous nights and verify the archive before restoring. A ' +
        'truncated dump is the commoner of the two and is visible immediately.'],
      ['The restored database has no audit trail', 'The dump was taken without --triggers.',
        'Add the flag and take a new dump. Nothing in the dump file says the triggers are missing, ' +
        'which is why this is checked rather than assumed.']
    ]
  };

  D['LIA-C05-09'] = {
    why: 'Because Python enters the stack for analytics and for the model, and the practical entry ' +
      'point is a loader: read a CSV exported from a scale, validate every row, convert the units ' +
      'once, and write inside a transaction, refusing duplicates rather than inserting them.',
    app: 'A scale export is a real artefact with real defects: a header row that changes between ' +
      'firmware versions, a blank line at the end, a weight recorded in pounds because somebody ' +
      'changed a setting. The loader has to report each bad row with its line number rather than ' +
      'stopping at the first, because the farm needs the other four thousand rows today.',
    steps: [
      'Read the file with an explicit encoding and an explicit newline setting.',
      'Validate each row into a record or a reason, never into an exception that stops the loop.',
      'Convert units once, at the boundary, and record the unit that was converted from.',
      'Insert with parameter binding, never by building SQL from values.',
      'Rely on a unique index for duplicate refusal rather than on a prior existence check.',
      'Report stored, already-present and rejected counts separately, and exit non-zero if anything ' +
      'was rejected.'
    ],
    err: [
      ['Building SQL by concatenation', 'It is readable and the values came from a trusted file.',
        'Use parameter binding. The driver provides it for exactly this, and on an unpatched server ' +
        'an injection is not theoretical.'],
      ['Stopping at the first bad row', 'An exception is the language’s way of reporting a problem.',
        'Collect the reasons and carry on. The farm needs the good rows today and the list of bad ' +
        'ones to fix.'],
      ['Checking for a duplicate before inserting', 'It is the obvious order and it reads clearly.',
        'Let the unique index arbitrate. Two loaders run at once will both pass the check and both ' +
        'insert.']
    ],
    tshoot: [
      ['The loader reports success and stores nothing', 'Every row is being refused as a duplicate ' +
        'because the record identity is derived from something constant.', 'Print the identity of ' +
        'the first row. If it is the same on every run, it is not an identity.'],
      ['Weights are out by a factor of about 2.2', 'The scale was exporting pounds and the loader ' +
        'assumed kilograms.', 'Check the recorded source unit for the affected rows. This is why the ' +
        'unit converted from is stored rather than discarded.']
    ]
  };

  D['LIA-C05-10'] = {
    why: 'Because the architectural point the specification makes itself is the one worth keeping: ' +
      'the AI service is a separate process with a pinned message schema. That is what lets it run ' +
      'on a supported Python while the application stays on the mandated 3.7, which is the only ' +
      'defensible way to meet both requirements at once.',
    app: 'A lactation curve fitted to test-day records is the first genuinely useful analytic ' +
      'output, because it turns a column of numbers into an expectation that today’s yield can be ' +
      'compared against. The honest caveat belongs with it: a curve fitted to five test days is a ' +
      'curve fitted to five test days, and the system should say how many it used.',
    arch: 'Three processes on one machine: the Node application, the MySQL database and the Python ' +
      'AI service. The service reads the database as its own least-privileged user and communicates ' +
      'with the application over a pinned message schema, so either side can move runtime version ' +
      'without the other.',
    steps: [
      'Fit the curve with the coefficients as outputs, not as constants, and store the number of ' +
      'observations used.',
      'Report the peak day and peak yield from the fitted coefficients rather than from the ' +
      'observed maximum.',
      'Check the fit against the invariant: the curve evaluated at the peak day must equal the ' +
      'computed peak.',
      'Run the AI service as a separate process with its own account from the first day.',
      'Pin the message schema and version it, so an upgrade on one side is visible on the other.',
      'State the observation count wherever a fitted figure is displayed.'
    ],
    err: [
      ['Quoting a fitted figure without the observation count', 'The number is the output and the ' +
        'count is housekeeping.', 'Show both. A 305-day projection from five test days and from ' +
        'eleven are different claims and look identical.'],
      ['Reading the peak off the data', 'The highest recorded yield is a peak and it is already ' +
        'known.', 'Compute it from the coefficients. The observed maximum is a sample; the peak is ' +
        'the fitted curve’s, and they differ by however noisy the sampling was.'],
      ['Running the AI code inside the application', 'One process is simpler to deploy and to ' +
        'restart.', 'Keep it separate. The separation is what lets the analytics move to a supported ' +
        'Python while the application stays on the version the specification pins.']
    ]
  };

  /* ---------------------------------------------- Course VI: the core */

  D['LIA-C06-01'] = {
    why: 'Because the fashionable alternative is the wrong one here and the reasons are worth ' +
      'stating rather than assumed. Microservices buy independent deployment and scaling at the ' +
      'cost of a network between every module and a distributed transaction wherever two modules ' +
      'must agree — and recording a calving must make four modules agree.',
    app: 'One farm, one server, one backup, one transaction. A modular monolith with enforced ' +
      'boundaries gives the same separation of concerns as services, and a calving writes a birth, ' +
      'an animal, a pedigree link and a lactation inside one transaction that either happens or does ' +
      'not. The same operation across four services needs a saga, a compensating action for each ' +
      'step, and somebody on the farm to understand it at two in the morning.',
    arch: 'One deployable application divided into modules with explicit boundaries, running beside ' +
      'one database and one AI service. A module may call another only through its published ' +
      'interface, which is the discipline that keeps the monolith modular rather than merely single.',
    err: [
      ['Choosing microservices for a single farm server', 'It is the default advice and it sounds ' +
        'like good engineering.', 'Choose a modular monolith. The scaling problem it solves does ' +
        'not exist here, and the transaction problem it creates does.'],
      ['Module boundaries with no enforcement', 'The directories are separate, which looks like a ' +
        'boundary.', 'Enforce it in the build or in review. The first direct call across a boundary ' +
        'makes the rest inevitable, and then it is a monolith with extra directories.'],
      ['Putting the AI service inside the application', 'One process is simpler and shares the ' +
        'database connection.', 'Keep it out. It is the one component that must be able to move ' +
        'runtime version independently, which is exactly what the pinned Python forces.']
    ]
  };

  D['LIA-C06-02'] = {
    why: 'Because permissions attached to roles rather than to users is the only arrangement a farm ' +
      'with twelve staff can maintain, and because the specification names roles and permissions as ' +
      'separate entities in §9. The design decision worth naming is that a permission is checked ' +
      'against the farm as well as the action.',
    app: 'In a multi-farm installation a stockperson at one farm is not a stockperson at the others. ' +
      'A permission model that answers only "may this user record a treatment" will let a relief ' +
      'worker record one on a neighbour’s animal, which is both a data error and, where medicines ' +
      'are involved, a regulatory one.',
    arch: 'User, role and permission as three entities, with the permission check taking the user, ' +
      'the action and the farm. The database connection is established once at start-up and failures ' +
      'to connect are fatal rather than retried silently.',
    steps: [
      'Create the user, role and permission tables before any feature that needs them.',
      'Attach permissions to roles, never to users, and keep the exception list empty.',
      'Make every permission check take the farm as well as the action.',
      'Establish the database connection at start-up and fail loudly if it cannot be made.',
      'Write the conventions down — naming, error shape, log format — in the repository, in the ' +
      'first commit.',
      'Verify the farm dimension by giving a user a role at one farm and calling the endpoint for ' +
      'another.'
    ],
    err: [
      ['Permissions on users', 'It is direct, and the first three users each need something ' +
        'slightly different.', 'Put them on roles. Twelve users with individual permission lists is ' +
        'twelve lists nobody audits.'],
      ['A permission check that ignores the farm', 'The action is what the user is doing and the ' +
        'farm is context.', 'Include the farm. On a multi-farm installation the omission is ' +
        'invisible until a relief worker records a treatment on the wrong holding.'],
      ['Retrying a failed database connection silently at start-up', 'It makes the service resilient ' +
        'to a database that starts slowly.', 'Fail loudly, then let the service manager restart it. ' +
        'A service that is up and cannot reach its database reports healthy and serves errors.']
    ]
  };

  D['LIA-C06-03'] = {
    why: 'Because offline-first on a farm is not a progressive-web-app flourish; it is the ' +
      'recognition that the barn network drops, the handheld goes out of range, and a weighing taken ' +
      'while disconnected must still arrive exactly once when the link returns. Everything else in ' +
      'this lesson — logging, configuration, error architecture — exists so the system can be ' +
      'operated when that happens.',
    app: 'The reference farm’s furthest barn is 420 metres from the office. A handheld carried ' +
      'through it loses the link and regains it, and the person using it does not stop working. ' +
      'Exactly once is therefore the requirement, not at least once and not at most once, and the ' +
      'only mechanism that delivers it is an identity generated on the device before the first send.',
    arch: 'Client-generated record identities, a unique constraint at the database, and a response ' +
      'that tells a resending client the row already exists. Structured logging with a request ' +
      'identifier threaded through, configuration from the environment that fails loudly when ' +
      'incomplete.',
    steps: [
      'Generate the record identity on the device, before the first send attempt, and store it with ' +
      'the queued record.',
      'Put a unique constraint on that identity in the database.',
      'Make the insert the arbiter: attempt it, and treat the duplicate error as success.',
      'Return the original row’s identifier to a resending client, with a flag saying it was already ' +
      'present.',
      'Log every decision with the request identifier, at a level that means something.',
      'Send the same batch three times and verify there is exactly one copy of each reading.'
    ],
    err: [
      ['Generating the identity at send time', 'It is generated close to where it is used and looks ' +
        'the same.', 'Generate it at observation time. A fresh identity per attempt makes every ' +
        'retry a new row, and every one of them looks like a real record.'],
      ['Returning a conflict for a duplicate', 'It is the technically correct status for a resource ' +
        'that exists.', 'Return success with the original identifier. The caller asked for the row ' +
        'to exist and it does; a conflict makes a correct client show a false failure.'],
      ['Configuration with defaults for everything', 'It makes the service start anywhere with no ' +
        'setup.', 'Fail loudly on anything missing that matters. A service that silently starts ' +
        'against the wrong database is worse than one that does not start.']
    ],
    tshoot: [
      ['Duplicate readings appear after a radio dropout', 'The record identity is being generated ' +
        'per send attempt rather than per observation.', 'Compare the identities of the duplicate ' +
        'rows. If they differ, the generation point is wrong; if they match, the unique constraint ' +
        'is missing.'],
      ['A handheld’s queue never empties', 'Every send is being refused for a reason the client ' +
        'treats as retryable.', 'Read the response body rather than the status. A validation failure ' +
        'retried forever looks exactly like a network problem from the client side.']
    ]
  };

  D['LIA-C06-04'] = {
    why: 'Because identification is a separate concern from identity, and collapsing the two is the ' +
      'mistake that cannot be undone. An animal has one internal identifier for ever and a set of ' +
      'identifiers over time — an official tag, a management number, a transponder, a tattoo — each ' +
      'with a type, a value, a date applied and a date removed.',
    app: 'A tag is lost and replaced. If the tag was the identity, every record made before the ' +
      'replacement now belongs to a number that no longer exists on the animal, and every record ' +
      'after it belongs to an animal with no history. With identification as its own dated table, ' +
      'the replacement is two rows and the history is intact. This happens on every farm, several ' +
      'times a year.',
    arch: 'Species and breed as reference data. Animal as identity. Identification as a dated table ' +
      'referring to the animal, with a type. Registration as the workflow that creates an animal and ' +
      'attaches its first identifiers. Group management for the animals a commercial unit never ' +
      'records individually.',
    steps: [
      'Create the animal table with its internal identifier and no external code on it at all.',
      'Create the identification table with animal, type, value, applied date and removed date.',
      'Put the unique constraint on type and value among current identifications, not on the animal.',
      'Write the registration workflow so that creating an animal and attaching its first identifier ' +
      'is one transaction.',
      'Implement the tag replacement as a removal and an addition, never as an update.',
      'Verify by replacing a tag and confirming the history reads continuously across the change.'
    ],
    err: [
      ['The identification code as a column on the animal', 'There is one tag per animal and a ' +
        'column is the obvious home.', 'Use a dated table. A replaced tag otherwise either rewrites ' +
        'history or splits the animal in two.'],
      ['Updating a tag in place', 'The animal has a new tag, so the value changed.', 'Record the ' +
        'removal and the addition. Which tag the animal wore on a given date is a question an ' +
        'inspection asks.'],
      ['One identification type only', 'The official tag is the one that matters.', 'Allow several. ' +
        'The management number on the collar and the transponder in the ear are both used daily and ' +
        'neither is the official tag.']
    ]
  };

  D['LIA-C06-05'] = {
    why: 'Because where an animal is, who owns it and which group it belongs to are three ' +
      'independent facts with three histories. Conflating ownership with location breaks the moment ' +
      'an animal is agisted on a neighbour’s land; conflating group with location breaks when a ' +
      'herd spans two barns.',
    app: 'Contact tracing is the payoff and the exercise. Given an animal and a date range, which ' +
      'animals shared a housing unit with it? That query is answerable only from a dated location ' +
      'history, and it has to handle an animal that moved twice inside the window. A current-location ' +
      'column answers it wrongly and confidently.',
    arch: 'Three dated histories — location, ownership, group membership — each referring to the ' +
      'animal. A movement row carries an origin, a destination, a date and a reason, and a movement ' +
      'onto the farm with no origin is refused. A transfer is a movement that also changes ' +
      'ownership, which is why it is a separate operation rather than an edit.',
    steps: [
      'Create the location history with from and to dates, and index it on animal and on housing unit.',
      'Create the ownership history separately, with its own dates.',
      'Create group membership separately again, with its own dates.',
      'Write the movement operation so that it closes one location row and opens another in one ' +
      'transaction.',
      'Refuse a movement onto the farm that has no recorded origin.',
      'Write the contact-tracing query and test it against an animal that moved twice in the window.'
    ],
    err: [
      ['Ownership inferred from location', 'On most farms the animals on the land belong to the ' +
        'farm.', 'Keep them separate. Agistment, contract rearing and shared bulls all break the ' +
        'inference, and each is common.'],
      ['Overlapping location rows', 'Opening the new row is the important half of a movement.',
        'Close the old row in the same transaction. Overlapping occupancy makes contact tracing ' +
        'return animals that were never together.'],
      ['A transfer implemented as an edit', 'The owner changed, so the owner field changes.',
        'Make it an operation that writes both histories. A transfer is a movement and an ownership ' +
        'change, and an edit records neither.']
    ]
  };

  D['LIA-C06-06'] = {
    why: 'Because the end of an animal’s record is as carefully designed as the beginning, and ' +
      'because "cause unknown" is a valid and important value. A herd with many unknown causes has a ' +
      'different problem from one with many known ones, and a system that refuses the value hides ' +
      'the distinction.',
    app: 'Disposal is a regulatory requirement in most jurisdictions: what physically happened to the ' +
      'carcass has to be recorded, and the record is inspected. A system that treats death as the ' +
      'end of the animal’s record cannot answer that question, and the farm answers it from memory.',
    arch: 'Status as a small constrained set with rules about which transitions are legal — an ' +
      'animal cannot go from dead to active, and a sale and a death are different exits. Death ' +
      'records carry a date, a cause where known, and whether a post-mortem was done. Audit rows ' +
      'record who changed what and when, for every table.',
    steps: [
      'Define the status values and write the legal transitions down as data, not as scattered ' +
      'conditions.',
      'Enforce the transitions in one place, and make an illegal one an error rather than a no-op.',
      'Give the death record a cause column that accepts unknown explicitly.',
      'Add the disposal record as its own row referring to the death.',
      'Add the audit trigger to every table that holds a business fact.',
      'Verify the trail by changing a status and reading the audit row back with the user who made it.'
    ],
    err: [
      ['Status transitions checked in several places', 'Each screen knows what it is allowed to do.',
        'Put the transition table in one place. Scattered checks diverge, and the divergence allows ' +
        'the transition nobody intended.'],
      ['No value for an unknown cause of death', 'A cause column should hold a cause.', 'Accept ' +
        'unknown explicitly. Forcing a guess turns a known unknown into a false fact, and the ' +
        'proportion of unknowns is itself the signal.'],
      ['An audit trail the application writes', 'The application knows the user and the change.',
        'Use database triggers. An application-written trail is absent exactly where the application ' +
        'has a bug, which is where it is needed.']
    ]
  };

  D['LIA-C06-07'] = {
    why: 'Because a pedigree is a directed acyclic graph with exactly two parent edges per node, ' +
      'which sounds simple until the real data arrives. The constraints that must be enforced are ' +
      'specific, and MySQL 5.6 can enforce none of them: no recursive query, and CHECK clauses ' +
      'parsed and ignored.',
    app: 'An animal that is its own ancestor is not a theoretical concern. It arrives from a data ' +
      'entry slip where a dam identifier was typed into the sire field, and from an import where two ' +
      'farms’ numbering collided. Once it is in, every pedigree walk either loops forever or stops ' +
      'at a depth limit and reports a wrong answer.',
    arch: 'A materialised ancestor table rather than an application walk, because the genetic ' +
      'calculations of the next lesson need it anyway. The table is rebuilt for an animal when its ' +
      'parentage changes, and the rebuild is where the acyclicity check lives.',
    steps: [
      'Add the two self-referencing foreign keys, nullable, with ON DELETE RESTRICT.',
      'Write the application checks: sire male, dam female, parent alive at a plausible time, and no ' +
      'animal its own ancestor.',
      'Build the ancestor table with animal, ancestor, path length and path count.',
      'Rebuild an animal’s ancestors whenever its parentage changes, inside the same transaction.',
      'Make the rebuild refuse a cycle rather than truncate at a depth limit.',
      'Test with the three real cases: a purchased animal with no parents, a cycle, and a shared ' +
      'grandsire.'
    ],
    err: [
      ['Relying on CHECK constraints', 'They express the rule exactly and the syntax is accepted.',
        'Enforce the rules in the application. MySQL before 8.0.16 parses CHECK and ignores it, so ' +
        'the constraint looks like protection and provides none.'],
      ['Walking the pedigree with a depth limit', 'A limit stops a loop and five generations is ' +
        'plenty.', 'Detect the cycle instead. A truncated walk returns a wrong coefficient rather ' +
        'than an error, which is worse than failing.'],
      ['Allowing a parent with no sex recorded', 'Sex is sometimes unknown on a purchased animal.',
        'Require it on an animal used as a parent. A dam with unknown sex is how a cycle gets in.']
    ],
    tshoot: [
      ['A pedigree page never finishes loading', 'There is a cycle in the parentage and the walk is ' +
        'looping.', 'Query the ancestor table for an animal that is its own ancestor. One row ' +
        'identifies the animal and the path.'],
      ['An inbreeding coefficient changed without any parentage edit', 'An ancestor further up the ' +
        'tree had its parentage corrected, which changes every descendant’s paths.', 'Check the ' +
        'audit trail for parentage changes on ancestors, not only on the animal. The change is ' +
        'correct behaviour and the surprise is the point of recording depth.']
    ]
  };

  D['LIA-C06-08'] = {
    why: 'Because Wright’s coefficient has classic results that every implementation must ' +
      'reproduce, and reproducing them is the only way to know the code is right. Full sibs 0.25, ' +
      'half sibs 0.125, parent and offspring 0.25, first cousins 0.0625. An implementation that ' +
      'cannot produce those four numbers is wrong whatever else it produces.',
    app: 'With two males and fifty females the effective population size is 7.69, not 52, and ' +
      'inbreeding accumulates at 6.5 per cent per generation. That is the number a conservation ' +
      'flock is managed by, and it is dominated entirely by the scarcer sex — which is why the ' +
      'management answer is almost always more males rather than more females.',
    arch: 'The ancestor table from the previous lesson supplies the paths; the coefficient is a sum ' +
      'over them. The pedigree depth used is returned with every coefficient, because a coefficient ' +
      'from a two-generation pedigree is near zero for reasons that have nothing to do with the ' +
      'animals.',
    steps: [
      'Implement the path contribution as one function and test it against the four classic cases ' +
      'before using it.',
      'Add the inbred-ancestor case, where the ancestor’s own F raises the contribution to 0.15625.',
      'Sum over every path rather than over the shortest, and count the paths.',
      'Return the pedigree depth used alongside every coefficient.',
      'Flag a mating whose pedigree is shallow rather than ranking it as low risk.',
      'Compute effective population size from the sexes separately, and show that equal numbers give ' +
      'Ne equal to the headcount.'
    ],
    err: [
      ['Reporting a low coefficient from a shallow pedigree', 'The computation is correct and the ' +
        'number is low.', 'Flag the depth. Two generations of pedigree produce near-zero F for every ' +
        'animal, and ranking matings on it recommends the worst ones.'],
      ['Summing only the shortest path', 'It is the dominant term and the others are small.',
        'Sum all of them. Two half-sib paths are 0.125 and one is 0.0625, and the factor of two is ' +
        'the difference between acceptable and not.'],
      ['Ignoring the ancestor’s own inbreeding', 'The formula works without it and the term is ' +
        'usually small.', 'Include the (1 + F_A) factor. In a closed conservation flock the common ' +
        'ancestors are exactly the animals most likely to be inbred themselves.'],
      ['Computing Ne from the total headcount', 'Fifty-two animals is the population.',
        'Use the harmonic form with the sexes separately. Two males and fifty females is an ' +
        'effective population of 7.69, and the difference is the whole point.']
    ]
  };

  D['LIA-C06-09'] = {
    why: 'Because reproduction is where the species-extensibility requirement is tested hardest. ' +
      'Cattle are served and diagnosed pregnant at around thirty days, sows are served twice in a ' +
      'heat, poultry are not served at all but set in an incubator. A workflow hard-coded for cattle ' +
      'cannot be stretched to cover the other two.',
    app: 'Automated heat detection is where sensors enter the system, and the honest account matters ' +
      'more than the enthusiasm. Activity, rumination and temperature all shift around oestrus, and ' +
      'Firk’s review is the account of how well the detection works and where it fails. A system ' +
      'that presents a detection as a certainty will be trusted once and then ignored.',
    arch: 'A service event with a species-parameterised workflow: the stages, their expected ' +
      'intervals and their permitted outcomes all come from the species row. Sensor-derived heat ' +
      'alerts are stored as observations with a confidence, never as diagnoses.',
    steps: [
      'Put the reproductive stages, intervals and permitted outcomes in the species configuration.',
      'Model the service as an event that can have more than one record per heat, because sows do.',
      'Record a pregnancy diagnosis as its own event with a method, because methods differ in ' +
      'accuracy.',
      'Store a sensor-derived heat alert as an observation with a confidence, not as a heat.',
      'Compute the due date from the species gestation and present it as a planning aid.',
      'Test the workflow with cattle, sows and a poultry setting before declaring it species-neutral.'
    ],
    err: [
      ['One service record per heat', 'A heat is served once and the record matches.',
        'Allow several. A sow is served twice in a heat, and a schema that forbids it forces the ' +
        'second service to be recorded as a separate heat.'],
      ['Presenting an automated heat detection as a fact', 'The system detected it and the alert ' +
        'says so.', 'Store it as an observation with a confidence. Detection rates are well short of ' +
        'perfect, and a confident wrong alert costs a straw of semen and a cycle.'],
      ['A due date presented without its basis', 'It is a date and dates are definite.',
        'Show the gestation mean it came from. Real parturition varies by days around the mean, and ' +
        'a date with no caveat gets planned around.']
    ]
  };

  D['LIA-C06-10'] = {
    why: 'Because parturition is the most data-rich event in a livestock system and the one most ' +
      'often recorded badly. One birth event produces a dam outcome, zero or more offspring, a ' +
      'difficulty score, and a set of consequences — a closed pregnancy, a new lactation, a litter ' +
      'count, a hatch rate.',
    app: 'Species differ in whether the offspring are individuals or a count. A calving produces one ' +
      'or two animals; a farrowing produces a litter that is partly individual and partly a number; ' +
      'a hatch produces a count with no individuals at all. A schema that insists on individuals ' +
      'cannot record a hatch, and one that insists on counts loses the calf’s pedigree.',
    arch: 'A birth event that may produce both individual animals and a group record. The ' +
      'consequences — closing the pregnancy, opening the lactation, counting the litter — are part ' +
      'of the same transaction as the birth itself.',
    steps: [
      'Write the birth as one transaction covering the offspring, the link to the service, and the ' +
      'dam’s consequences.',
      'Capture the inserted offspring identifier immediately, before the next insert.',
      'Let the event produce individuals, a count, or both, according to the species configuration.',
      'Compute parity inside the transaction rather than accepting it from the client.',
      'Record the difficulty score, because it is the field that predicts the next calving.',
      'Interrupt the transaction deliberately and confirm that no partial birth remains.'
    ],
    err: [
      ['Recording the calf before the birth event', 'The animal is the thing being created and the ' +
        'event is bookkeeping.', 'Write both in one transaction. A calf with no birth record is an ' +
        'animal with no parentage, discovered a year later.'],
      ['Accepting parity from the client', 'The client knows the cow and has the number on screen.',
        'Compute it inside the transaction. A client that has been offline does not know how many ' +
        'lactations have been recorded since.'],
      ['Forcing individual records for a hatch', 'Every other species records individuals.',
        'Allow a group record. A hatch of 10 400 eggs has no individuals and a schema that demands ' +
        'them cannot record poultry at all.']
    ]
  };

  D['LIA-C06-11'] = {
    why: 'Because the 21-day pregnancy rate is the figure that actually captures reproductive ' +
      'throughput, and conception rate alone does not. A herd with excellent conception and poor ' +
      'heat detection is still empty, and only the product of the two shows it.',
    app: 'Days open is the number management can move; calving interval is days open plus gestation ' +
      'and is therefore mostly outside anybody’s control. Quoting the interval as a management ' +
      'target confuses the two and leads to pressure on the part that cannot change. The lesson ' +
      'states which number is actionable and why.',
    arch: 'Every indicator computed as a query returning its denominator, never stored. ' +
      'Reproductive failure analysis separates the individual case from the herd trend, because a ' +
      'cow that fails three times and a herd whose conception rate fell last month are different ' +
      'problems with different responses.',
    steps: [
      'Compute conception rate as pregnancies per service, returning both counts.',
      'Compute heat detection rate as services per eligible 21-day opportunity, returning both.',
      'Compute the pregnancy rate as the product, and show the two factors beside it.',
      'Compute days open and calving interval separately, and label which is actionable.',
      'Separate the individual-animal failure report from the herd-trend report.',
      'Refuse to display any of them without the denominator.'
    ],
    err: [
      ['Quoting conception rate alone', 'It is the number everybody knows and it is easy to compute.',
        'Quote the pregnancy rate with its two factors. Good conception with poor detection is an ' +
        'empty herd and a happy report.'],
      ['Treating calving interval as a management target', 'It is the headline figure in every herd ' +
        'report.', 'Target days open. The interval is days open plus a gestation nobody can shorten.'],
      ['Mixing the individual and herd questions in one report', 'Both are about fertility and both ' +
        'use the same events.', 'Separate them. A repeat-breeder cow and a herd-wide drop have ' +
        'different causes and opposite responses.']
    ]
  };

  D['LIA-C06-12'] = {
    why: 'Because this module carries the heaviest legal and welfare weight in the system, and its ' +
      'design rests on one distinction made repeatedly in this course: an observation is what ' +
      'somebody saw, a diagnosis is what a qualified person concluded, and a treatment is what was ' +
      'administered. Three tables, three authorities, three audit trails.',
    app: 'The withdrawal period is the field that matters most. Computed from the product and the ' +
      'species at the time of treatment, it makes the animal’s milk or meat ineligible until a date ' +
      'the system can enforce — and enforcement means blocking the sale, not displaying a warning. ' +
      'A warning is read by the person who already knew.',
    arch: 'Observation, diagnosis and treatment as separate tables with separate permissions. The ' +
      'withdrawal dates stored at the time of treatment rather than recomputed, because the label ' +
      'can change between bottles and the date that applied on the day governs.',
    steps: [
      'Create the three tables separately and resist every temptation to merge the first two.',
      'Give the veterinarian role the ability to set a withdrawal that nobody else can clear.',
      'Compute both withdrawal dates at the time of treatment from the product record as it then ' +
      'stood, and store them.',
      'Index each clear date separately, because milk is checked at every milking and meat at every ' +
      'sale.',
      'Make the sale and the milking checks query those indexes, and block rather than warn.',
      'Take the later of several clear dates, never the first.'
    ],
    err: [
      ['Merging observation and diagnosis', 'A stockperson writes "mastitis" when she sees clots and ' +
        'that is one entry.', 'Keep them apart. The observation is a fact that stands; the diagnosis ' +
        'is a judgement that may be revised, and merging them makes the revision rewrite the fact.'],
      ['Recomputing withdrawal dates from the current label', 'It keeps the data consistent with the ' +
        'product record.', 'Store the dates computed on the day. A label change would otherwise ' +
        'silently rewrite the history of every past treatment.'],
      ['Taking the earliest clear date for an animal with several treatments', 'The first treatment ' +
        'is the one being looked at.', 'Take the maximum. An animal is clear on the later date, and ' +
        'taking the earlier one puts treated milk in the tank.'],
      ['Warning instead of blocking', 'Blocking a sale is disruptive and the user may have a reason.',
        'Block, and require an authorised override that is recorded. A warning is dismissed by the ' +
        'person in a hurry, which is the person it is for.']
    ]
  };

  D['LIA-C06-13'] = {
    why: 'Because this is the herd-level lesson, and its central payoff is the one the course has ' +
      'been building towards: outbreak tracking is contact tracing over the movement and location ' +
      'histories from Module 16. That is the return on having insisted that location be a dated ' +
      'history rather than a column.',
    app: 'Mortality needs its denominator. Deaths per hundred animal-years at risk, not deaths per ' +
      'month: a month in which the herd doubled and a month in which it halved produce the same ' +
      'count and opposite rates. Health alerts generated from thresholds have to carry what ' +
      'triggered them, because an alert with no stated cause is an alert nobody can check.',
    arch: 'Quarantine as a location state with an entry reason and an exit criterion. Outbreak ' +
      'reports as queries over the dated histories. Alert thresholds as parameters, with every alert ' +
      'carrying the value and the threshold that produced it. Biosecurity closes the loop by ' +
      'constraining what the movement module will accept.',
    steps: [
      'Model quarantine as a location state with an explicit exit criterion, not as a flag.',
      'Require an authorisation, recorded, for an animal leaving quarantine before its criterion is ' +
      'met.',
      'Write the outbreak report so that every listed contact is justified by a movement row the ' +
      'reader can see.',
      'Compute mortality over animal-time at risk, and show the denominator.',
      'Make every alert threshold a parameter and store the triggering value with the alert.',
      'Constrain the movement module from the biosecurity rules, so the refusal happens at entry.'
    ],
    err: [
      ['Mortality as a monthly count', 'It is what the paper record shows and it is easy to compare ' +
        'month to month.', 'Use animal-time at risk. A count hides a changing population, and the ' +
        'population changes most in the months that matter.'],
      ['An alert with no stated cause', 'The threshold is in the configuration and the alert is the ' +
        'output.', 'Carry the value and the threshold in the alert. An alert nobody can check is an ' +
        'alert nobody trusts twice.'],
      ['Quarantine as a flag on the animal', 'It is a state and a boolean is a state.',
        'Make it a location state with an exit criterion. A flag can be cleared by anyone and leaves ' +
        'no record of why.'],
      ['Contact tracing from current locations', 'It is one query and the data is right there.',
        'Trace over the dated history. Current location answers who is together now, which is not ' +
        'the question an outbreak asks.']
    ],
    tshoot: [
      ['The outbreak report lists an animal that was never in contact', 'Location rows overlap, so ' +
        'the animal appears to have been in two places at once.', 'Query for overlapping occupancy ' +
        'per animal. One animal with two open rows explains the whole report.'],
      ['Mortality rate jumps with no extra deaths', 'The denominator fell because a batch was sold, ' +
        'and the rate is correct.', 'Show the denominator beside the rate. This is the behaviour the ' +
        'denominator exists to make visible, not a fault.']
    ]
  };

  /* ---------------------------------------------- Course VII: nutrition, production, money */

  D['LIA-C07-01'] = {
    why: 'Because the Pearson square is worth learning not because farms use it but because it makes ' +
      'the arithmetic visible: the parts of each feed are the distances from the target, crossed ' +
      'over. Once that is seen, linear programming for more than two ingredients is an extension ' +
      'rather than a mystery, and the system’s real job becomes clear — hold the compositions, the ' +
      'requirements and the prices accurately enough that the optimisation means something.',
    app: 'A least-cost ration computed from a stale composition is a cheap ration that does not meet ' +
      'the requirement. Feed analyses change with every cut of silage, and a system that stores one ' +
      'analysis per ingredient rather than one per batch will optimise against last year’s crop. ' +
      'The composition is the input the whole module depends on and it is the one most often left ' +
      'to go out of date.',
    arch: 'Ingredient compositions stored per batch with an analysis date, requirements stored as ' +
      'equations rather than tables, and prices with their own effective dates. A ration is then a ' +
      'computation over three dated sources, and it can be recomputed as of any past date.',
    steps: [
      'Store each ingredient analysis against a batch and a date, not against the ingredient.',
      'Solve the two-ingredient case by hand first and check the mixture analyses back to the target.',
      'Verify the Pearson result arithmetically: 200 kg at 44 per cent and 800 kg at 9 per cent ' +
      'gives exactly 16 per cent.',
      'Extend to more ingredients only once the two-ingredient case is checked.',
      'Record the prices with effective dates, so a past ration can be costed as it was.',
      'Refuse to produce a ration from an analysis older than a stated age, and say so.'
    ],
    err: [
      ['One analysis per ingredient', 'An ingredient is a thing and its composition is a property of ' +
        'it.', 'Store the analysis per batch. Silage varies between cuts by more than the margin the ' +
        'optimisation is working in.'],
      ['Optimising on price without checking the constraint', 'The solver returns the cheapest ' +
        'mixture and cheapest is the objective.', 'Check that the result meets the requirement, and ' +
        'report by how much. A solver given an infeasible problem returns something, and it is not a ' +
        'ration.'],
      ['Storing the requirement as a table', 'The published references print tables and a lookup is ' +
        'simple.', 'Encode the equation. A table cannot answer for an animal between its rows, and ' +
        'most animals are.']
    ]
  };

  D['LIA-C07-02'] = {
    why: 'Because a requirement is a function of several inputs rather than a number in a table. A ' +
      'lactating cow’s dry matter intake depends on her bodyweight, her fat-corrected milk and her ' +
      'week of lactation, which is exactly what the NRC equation says — and encoding the equation ' +
      'rather than the table is what lets the system answer for an animal that is not in the table.',
    app: 'The week-of-lactation term is the one that catches people out. The same 600 kg cow giving ' +
      '30 kg is predicted to eat 13.56 kg in her first week and 21.24 kg in her tenth, because the ' +
      'intake lag after calving is real and large. A system that ignores it will under-feed fresh ' +
      'cows on paper and over-feed them in the bunk.',
    steps: [
      'Implement the NRC intake equation with all three inputs, not a simplified two-input form.',
      'Check it at week 1 and week 10 for the same cow, and confirm the lag appears.',
      'Keep the per-species equations separate rather than parameterising one into unrecognisability.',
      'State on every output which published equation produced it and for which class of animal it ' +
      'was fitted.',
      'Refuse to apply a dairy equation to a species it was not fitted for.'
    ],
    err: [
      ['Dropping the week-of-lactation term', 'It is the least familiar input and the equation looks ' +
        'reasonable without it.', 'Keep it. The difference between week 1 and week 10 for one cow is ' +
        'over seven kilograms of dry matter.'],
      ['Applying a dairy equation to beef or sheep', 'It is an intake equation and they all eat.',
        'Use the equation fitted for the species. These are empirical fits to particular ' +
        'populations, not laws, and the fitted population is part of the result.'],
      ['Presenting a predicted intake as a measurement', 'It is a number the system produced and it ' +
        'appears beside measured ones.', 'Label it as predicted. A prediction and a weighed refusal ' +
        'are different kinds of fact and only one of them can be audited.']
    ]
  };

  D['LIA-C07-03'] = {
    why: 'Because water is the nutrient most often left out of a nutrition module and the first one ' +
      'an animal misses, and because feed conversion ratio’s honesty depends entirely on the refusal ' +
      'weight. A ratio computed from deliveries is a ratio of the wrong numerator, and it always ' +
      'flatters.',
    app: 'Murphy’s equation predicts 95.75 litres a day for a cow eating 22 kg of dry matter, ' +
      'giving 30 kg of milk, with a minimum temperature of 15 °C — and 118.91 litres on a hot day ' +
      'with added salt. The practical consequence is trough capacity and flow rate, not a report: a ' +
      'drinker that supplies the mean cannot supply the afternoon peak, and the afternoon is when ' +
      'the shortage happens.',
    arch: 'Offered and refused recorded separately for every feed delivery, with intake derived. ' +
      'Water availability recorded as well as consumption, because a blocked drinker is a welfare ' +
      'event that consumption alone reports as a thirsty animal.',
    steps: [
      'Record what was mixed, what was delivered to which pen, and what was refused — three figures, ' +
      'not one.',
      'Derive intake rather than storing it, so it cannot disagree with its inputs.',
      'Compute the conversion ratio from intake, and state on the output that refusals were included.',
      'Predict water intake from the Murphy equation and compare it against the trough’s delivery ' +
      'rate, not only its volume.',
      'Record water availability separately from consumption.',
      'Flag a pen whose refusal weight was not recorded rather than computing a ratio without it.'
    ],
    err: [
      ['A conversion ratio from delivered feed', 'The feed wagon reports what it dropped and that is ' +
        'the number available.', 'Use intake. A ratio from deliveries counts refusals as eaten and ' +
        'therefore always looks better than the truth.'],
      ['Sizing water on mean consumption', 'The mean is the figure the equation gives.',
        'Size on the peak flow. Cattle drink in bouts after milking, and a trough that meets the ' +
        'daily mean empties in ten minutes.'],
      ['Recording water consumption only', 'Consumption is what the meter measures.',
        'Record availability too. A blocked drinker and a cow that is not thirsty produce the same ' +
        'consumption reading.']
    ]
  };

  D['LIA-C07-04'] = {
    why: 'Because a herd is recorded monthly and a lactation is a daily quantity, and the test ' +
      'interval method is how twelve test days become a lactation. The lesson also exists to mark ' +
      'the one measurement in the module that is not a weight: body condition score is an ordinal ' +
      'score on a published chart, and treating it as a number invites arithmetic it cannot support.',
    app: 'A flat 20 kg a day over 305 days is exactly 6 100 kg by the test interval method, and that ' +
      'invariant is how an implementation is checked. Real test days are not flat, and the method’s ' +
      'assumption — that yield changes linearly between tests — is what a monthly recording scheme ' +
      'buys at the price of a known small error.',
    arch: 'Milk recorded per animal per milking and summed into lactations. Meat as a weight ' +
      'trajectory. Eggs as a flock rate. Fibre as an annual event with a clean yield. Body condition ' +
      'as an ordinal score with the chart it came from recorded beside it.',
    steps: [
      'Record each milking separately, with the method, and sum into lactations rather than ' +
      'recording a lactation total.',
      'Implement the test interval method and verify the flat-rate invariant gives exactly 6 100 kg.',
      'Record body condition as an ordinal score with the scale and the assessor.',
      'Do not average body condition scores across different scales, and make the code refuse to.',
      'Record fibre as an event with a greasy weight and a yield percentage, so clean weight is ' +
      'derived.'
    ],
    err: [
      ['Averaging body condition scores from different charts', 'They are all numbers between one ' +
        'and five.', 'Keep the scale with the score. A 1–5 dairy scale and a 1–9 beef scale are not ' +
        'the same measurement and their mean is meaningless.'],
      ['Storing a lactation total', 'It is the number quoted and it saves a sum.',
        'Sum the milkings. A stored total stops matching its inputs the first time a test day is ' +
        'corrected.'],
      ['Treating a clean fleece weight as measured', 'It appears in the record as a weight.',
        'Derive it from the greasy weight and the yield. The yield comes from a test and belongs in ' +
        'the record beside it.']
    ]
  };

  D['LIA-C07-05'] = {
    why: 'Because a curve fitted to three test days is a guess with a shape, and the system has to ' +
      'say so. Forecasting is where production data becomes management information, and it is also ' +
      'where a confident number does the most damage.',
    app: 'Comparison between animals, groups and farms is where context matters most. Two herds’ ' +
      'cost per litre differ for reasons that include the price of land, and a league table that ' +
      'omits that is a league table that will be dismissed by the farm at the bottom — correctly.',
    arch: 'Forecasts computed from fitted coefficients with the observation count carried through. ' +
      'Quality measures — somatic cell count, fat and protein, egg grade, fibre diameter — as a ' +
      'parallel stream that constrains the quantity figures rather than averaging into them.',
    steps: [
      'Fit the curve and return the coefficients, the observation count and the date range used.',
      'Show the observation count wherever the forecast is shown, without exception.',
      'Compute efficiency as output over input measured over the same period, and state the period.',
      'Keep the quality stream separate and show it beside the quantity rather than combined.',
      'When comparing, state what differs between the things compared as well as the figures.'
    ],
    err: [
      ['A forecast with no observation count', 'The forecast is the output; the count is detail.',
        'Show both. Three test days and eleven produce forecasts that look identical and mean ' +
        'different things.'],
      ['Efficiency over mismatched periods', 'Output and input are both known and both recent.',
        'Measure both over the same period. A month of output over a quarter of input is a figure ' +
        'that cannot be wrong in any useful sense.'],
      ['League tables without context', 'The figures are comparable because they are the same figure.',
        'State what differs. A comparison that ignores land price and system type will be dismissed, ' +
        'and should be.']
    ]
  };

  D['LIA-C07-06'] = {
    why: 'Because the operations module manages everything that is not an animal, and its useful ' +
      'design point is that a maintenance record and a treatment record have the same shape. Both ' +
      'are a dated intervention on an identified thing, with an actor and a reason, and recognising ' +
      'that saves building the second module twice.',
    app: 'Pasture becomes computable once an area has a standing mass and a rest period. A grazing ' +
      'plan is then arithmetic: 28 000 kg of dry matter available, 60 animals, 480 kg of demand a ' +
      'day gives 19.4 days of grazing. Without the standing mass it is a guess made by looking over ' +
      'a gate, which is how most grazing is planned and why most grazing plans fail in July.',
    arch: 'Facilities and housing units acquire capacity, condition and a maintenance history. ' +
      'Pasture is an area with a dated standing mass. Equipment carries service intervals and hour ' +
      'meters, and a service is an intervention row rather than a field on the equipment.',
    steps: [
      'Add capacity and floor area to each housing unit, because stocking density needs both.',
      'Record pasture standing mass with a date and a method, and never carry it forward silently.',
      'Compute grazing days from standing mass, stock number and daily demand, and show all three.',
      'Model equipment service as a dated intervention with an hour-meter reading.',
      'Reuse the intervention shape from the veterinary module rather than designing a second one.'
    ],
    err: [
      ['Carrying a standing mass forward', 'It was measured last week and grass does not change fast.',
        'Date it and age it. Grass changes faster than a weekly measurement in both directions, and a ' +
        'stale mass over-grazes a paddock.'],
      ['Service intervals as a field on the equipment', 'Each machine has an interval and a last ' +
        'service date.', 'Record each service as a row. The history is what shows a machine failing ' +
        'more often than it should.'],
      ['Capacity without floor area', 'Capacity in head is what the shed is described by.',
        'Store both. Stocking density is the welfare figure and head count alone cannot produce it.']
    ]
  };

  D['LIA-C07-07'] = {
    why: 'Because some tasks legally require a qualification, and a system that lets anyone record a ' +
      'medicine administration has lost the audit trail it was built for. This is the module most ' +
      'likely to be skipped and the one that makes the medicines record defensible.',
    app: 'The useful operational report is not the completion rate but the pattern of what is ' +
      'persistently not done. A task completed 95 per cent of the time is fine; a task that is ' +
      'always the one skipped on a Sunday is a staffing problem with a name, and the completion rate ' +
      'hides it inside an average.',
    steps: [
      'Record what each person is qualified to do, and make the qualification a precondition of the ' +
      'task.',
      'Refuse a medicine administration recorded by an unqualified person, rather than warning.',
      'Produce the daily list from the schedule rather than from memory.',
      'Report what was done against what was planned, per task rather than in aggregate.',
      'Look for the persistently undone task rather than the completion percentage.'
    ],
    err: [
      ['Anyone may record anything', 'The system should not get in the way of recording work.',
        'Gate the tasks that legally need a qualification. The medicines record is the reason the ' +
        'audit trail exists, and an unqualified entry voids it.'],
      ['Reporting a completion rate', 'It is one number and it trends.', 'Report per task. ' +
        'Ninety-five per cent completion with one task never done is indistinguishable from ' +
        'ninety-five per cent spread evenly, and the two need opposite responses.'],
      ['Scheduling without availability', 'The tasks are known and the staff are there.',
        'Record availability. A schedule that assigns work to somebody who is not on the farm is ' +
        'rewritten every morning by hand.']
    ]
  };

  D['LIA-C07-08'] = {
    why: 'Because inventory here is three different problems sharing a table shape, and the ' +
      'discipline that makes the whole thing work is that a stock movement — in, out, adjusted, ' +
      'wasted — is an event and the balance is derived from it. The medicine half is also the other ' +
      'half of the treatment record.',
    app: 'A medicine inventory without expiry dates is a compliance failure waiting to happen, and ' +
      'the batch is what links a treatment to a product recall. When a batch is recalled, the ' +
      'question is which animals received it, and only a batch-tracked inventory joined to the ' +
      'treatment record can answer.',
    arch: 'One movement table shape serving feed as a bulk quantity, medicine as a batch-tracked item ' +
      'with an expiry, and equipment as a serialised asset. The balance is always a sum over ' +
      'movements and never a stored column.',
    steps: [
      'Define the movement table with a signed quantity and a kind, and derive every balance from it.',
      'Make expiry NOT NULL for medicines, and batch mandatory.',
      'Join the treatment record to the medicine batch, so a recall is a query.',
      'Record a physical count discrepancy as a named adjustment, never as an edit to a delivery.',
      'Add procurement — supplier, order, receipt — with the receipt writing the movement row.'
    ],
    err: [
      ['A stored stock balance', 'It is read constantly and computed rarely.', 'Derive it. A stored ' +
        'balance and a movement list are two sources of one truth and they diverge at the first ' +
        'interrupted process.'],
      ['Medicine without a batch', 'The product is what matters clinically.', 'Record the batch. A ' +
        'recall asks which animals received a batch, and the product alone cannot answer.'],
      ['Adjusting a delivery to match a count', 'The count is right and the delivery must have been ' +
        'wrong.', 'Record an adjustment. Editing the delivery destroys the evidence that the ' +
        'discrepancy existed.']
    ]
  };

  D['LIA-C07-09'] = {
    why: 'Because a livestock sale is a movement, an ownership change and a revenue event at once, ' +
      'which is why it is a transaction rather than a form. Recording any one of the three without ' +
      'the others leaves the system internally inconsistent in a way that is discovered at the year ' +
      'end.',
    app: 'A purchase carries a biosecurity obligation: an animal arriving has an origin and usually ' +
      'a quarantine, and the purchase is where both are captured. A purchase recorded as a financial ' +
      'event alone produces an animal on the farm with no origin, which is exactly the record an ' +
      'outbreak investigation needs and cannot find.',
    arch: 'Expense and revenue attach amounts to events already in the system rather than ' +
      'duplicating them, which is what makes cost per unit computable without a second set of books. ' +
      'Cash management is the one piece that is genuinely accounting rather than farm recording, and ' +
      'the lesson says so.',
    steps: [
      'Write the sale as one transaction covering the movement, the ownership change and the revenue.',
      'Write the purchase as one transaction covering the movement, the ownership change and the ' +
      'quarantine.',
      'Refuse a purchase with no recorded origin.',
      'Attach costs and revenues to existing events rather than creating parallel records.',
      'Keep the cash ledger separate and reconcile to it rather than computing from it.'
    ],
    err: [
      ['A sale recorded as a financial event only', 'The money is the point of the sale.',
        'Record all three parts. An animal that is sold financially and still on the farm physically ' +
        'appears in every stock count.'],
      ['A purchase with no origin', 'The animal is here and the invoice is what was needed.',
        'Require the origin. It is the first thing an outbreak investigation asks for.'],
      ['A second set of books', 'The accounting system is where money belongs.',
        'Attach amounts to the farm events. Cost per litre needs litres and costs in one place with ' +
        'one set of dates.']
    ]
  };

  D['LIA-C07-10'] = {
    why: 'Because a budget is a plan with the same structure as the actuals, so that variance is a ' +
      'subtraction rather than a project. And because production cost analysis is the figure that ' +
      'decides whether the enterprise continues, which makes stating its denominator and its period ' +
      'a matter of consequence rather than style.',
    app: 'Cost per litre at 184 000 over 620 000 litres is 0.2968 per litre; the break-even price at ' +
      'a 0.21 variable cost is 0.2777. Those two numbers decide whether milk is sold at a profit, ' +
      'and both are meaningless without the period they cover. A cost per litre over a year and over ' +
      'a wet August are different arguments.',
    steps: [
      'Give the budget the same structure as the actuals, line for line.',
      'Compute variance as a subtraction, and show both sides of it.',
      'Date every cost and revenue into the period it belongs to, not the period it was entered in.',
      'State the denominator and the period on every cost-per-unit figure.',
      'Compute break-even price and gross margin from the same dated events, not from a separate ' +
      'spreadsheet.'
    ],
    err: [
      ['A budget structured differently from the actuals', 'The budget was written before the ' +
        'reporting structure existed.', 'Match them line for line. Otherwise every variance report ' +
        'starts with a mapping exercise that somebody does differently each time.'],
      ['Costs dated by entry', 'That is when the invoice arrived.', 'Date them into the period they ' +
        'belong to. A feed bill entered in January for December’s silage moves a month’s cost per ' +
        'litre by more than the figure’s useful precision.'],
      ['A cost per unit with no period', 'It is an annual figure and everybody knows that.',
        'State it. A cost per litre over a year and over one wet month are both legitimate and they ' +
        'are not the same number.']
    ]
  };

  /* ---------------------------------------------- Course VIII: hardware, AI, GIS, reporting */

  D['LIA-C08-01'] = {
    why: 'Because the four technologies have four different jobs and the choice is a physics ' +
      'question rather than a preference. Low-frequency RFID at 134.2 kHz is the livestock standard ' +
      'because it reads through mud, hair and water, which the higher frequencies do not.',
    app: 'A QR code is right for a medicine bottle and wrong for an ear tag, for one reason: slurry. ' +
      'An optical identifier is free to produce and unreadable the moment it is covered, and an ear ' +
      'tag in a cubicle house is covered within a week. The same reasoning puts NFC on equipment, ' +
      'where a phone can be held against a clean surface, and keeps it off animals.',
    arch: 'The identifier the reader returns is a string from a particular technology, and the ' +
      'identification table records which technology it came from. Two technologies on one animal is ' +
      'normal — an official LF tag and a QR label on the collar — and neither is the identity.',
    steps: [
      'Choose the technology from the reading environment, not from the data sheet’s read range.',
      'Record the technology with every identifier, so a code can be interpreted later.',
      'Implement the ISO 11784 structure as a 64-bit field with the documented bit assignment, and ' +
      'verify the bits sum to 64.',
      'Read the country or manufacturer code as information, not as validation.',
      'Refuse a short or non-numeric read rather than repairing it.'
    ],
    err: [
      ['Choosing a higher frequency for its read range', 'The data sheet promises more range and ' +
        'range is the obvious metric.', 'Choose by what it reads through. Low frequency reads ' +
        'through mud and water; high frequency does not, and a race is full of both.'],
      ['Padding a short read to the expected length', 'The code is nearly right and a pad makes it ' +
        'usable.', 'Refuse it. A padded short read can coincidentally match another animal, and the ' +
        'record then belongs to the wrong one.'],
      ['Treating an unexpected country code as an error', 'The farm is in one country and codes ' +
        'should match.', 'Treat it as a question for the stockperson. Bought-in animals carry their ' +
        'origin’s codes and are perfectly valid.']
    ]
  };

  D['LIA-C08-02'] = {
    why: 'Because a reader is a serial device and the practical knowledge is unglamorous: baud rate, ' +
      'framing, line ending, and what the device does when two tags are in the field. That last one ' +
      'is the question most integrations never ask and the one that produces wrong records.',
    app: 'Two animals in the antenna field at once is normal in a race, and a reader’s behaviour ' +
      'then — report both, report the stronger, report nothing — decides what the node must do. The ' +
      'design in this academy refuses the read when both beams are broken, because an ambiguous ' +
      'identity attached to a weight is worse than no weight.',
    arch: 'Four load cells in a bridge under a crate, an HX711 converting the millivolt signal, and ' +
      'a settling algorithm that decides when a moving animal has produced a weight worth recording. ' +
      'The settling rule is a spread over a window, and the spread is stored with every weight.',
    steps: [
      'Establish the serial parameters from the reader’s manual and verify them with a loopback ' +
      'before wiring the antenna.',
      'Determine what the reader does with two tags in the field, by testing it with two tags.',
      'Fit the entry and exit beams so that two animals in the zone is detectable.',
      'Implement the settling rule as a spread over a window, with the limit as a parameter.',
      'Store the spread with every weight, so a questionable weight can be identified afterwards.',
      'Refuse a weight with no identity, and record the refusal rather than discarding it.'
    ],
    err: [
      ['Not testing the two-tag case', 'One animal at a time is how the race is supposed to work.',
        'Test it. Two animals in the field happens daily, and the reader’s undocumented behaviour ' +
        'becomes your system’s behaviour.'],
      ['Averaging the weight window', 'A mean smooths the movement and is the obvious statistic.',
        'Use the median and record the spread. A mean is pulled by the animal’s lunge; the median is ' +
        'not, and the spread is what says whether to trust either.'],
      ['Discarding refused weights', 'They are not weights, so they are not data.',
        'Record them with the reason. A race where a third of weights are refused has a mechanical ' +
        'problem that only the refusal record reveals.']
    ],
    tshoot: [
      ['Weights drift upward through a session', 'Something is accumulating on the platform — dung, ' +
        'or a gate settling onto it.', 'Zero between animals and compare the zeros. A rising zero is ' +
        'the answer and a falling one is a load cell.'],
      ['The reader works on the bench and not in the race', 'The antenna is near metalwork, or the ' +
        'cable run has picked up noise from a motor.', 'Move the antenna before changing any setting. ' +
        'Detuning by nearby steel is the commonest cause and no parameter fixes it.']
    ]
  };

  D['LIA-C08-03'] = {
    why: 'Because a camera in a livestock system is a measuring instrument, which means it needs ' +
      'what any instrument needs: a known geometry, a calibration and a stated uncertainty. Treating ' +
      'it as a sensor that simply reports the truth is how a vision system comes to assert a body ' +
      'condition score it cannot support.',
    app: 'Kashiha and colleagues estimated pig weight from image analysis and Bewley and colleagues ' +
      'scored body condition from digital images, both with reported errors. Those errors are the ' +
      'useful part of the papers: they say what the technique can and cannot carry. A system that ' +
      'quotes the headline and omits the error is making a claim neither paper makes.',
    arch: 'Cameras as instruments with recorded geometry and calibration dates. Offline acquisition ' +
      'buffered locally with client-generated identities, so a disconnected node loses nothing and ' +
      'duplicates nothing.',
    steps: [
      'Fix and record the camera geometry — height, angle, distance — before capturing anything used ' +
      'for measurement.',
      'Calibrate against a known object and record the calibration date with every image.',
      'Store the uncertainty with every derived measurement, not only the value.',
      'Buffer locally with a client-generated identity, so a dropped link costs nothing.',
      'Record what the system refuses to claim as explicitly as what it claims.'
    ],
    err: [
      ['An uncalibrated camera used for measurement', 'The image is clear and the object is visible.',
        'Calibrate and date it. A pixel is not a millimetre until something says how many.'],
      ['Quoting a published technique without its error', 'The paper demonstrates the method works.',
        'Carry the error through. The reported error is what distinguishes a usable screening tool ' +
        'from a diagnosis.'],
      ['Moving the camera without recording it', 'It was knocked and put back roughly where it was.',
        'Record every change of geometry. Every measurement before and after is on a different ' +
        'instrument.']
    ]
  };

  D['LIA-C08-04'] = {
    why: 'Because machine learning fits a function to examples, and everything else is a ' +
      'consequence. The binding constraint on a farm is almost never the model: it is the cost and ' +
      'the consistency of the labels, because somebody had to score the body condition or confirm ' +
      'the pregnancy.',
    app: 'Two stockpeople scoring body condition on the same cows will disagree, and the ' +
      'disagreement sets a ceiling on any model trained from their scores. A model reported as 85 ' +
      'per cent accurate against labels that two humans agree on 80 per cent of the time has not ' +
      'been evaluated; it has been compared with noise.',
    err: [
      ['Starting with the model', 'It is the interesting part and the tools are good.',
        'Start with the labels. Their cost and their consistency determine what is achievable before ' +
        'any model is chosen.'],
      ['Ignoring inter-observer agreement', 'The labels are the ground truth by definition.',
        'Measure the agreement first. It is the ceiling on any accuracy the model can meaningfully ' +
        'report.'],
      ['Choosing deep learning for a small tabular problem', 'It is the current default and it is ' +
        'what the examples use.', 'Match the method to the data. A few thousand rows of herd records ' +
        'is a regression problem, and a simpler model can be explained to the farmer.']
    ]
  };

  D['LIA-C08-05'] = {
    why: 'Because the engineering around a model matters more than the model, and one specific ' +
      'mistake invalidates everything downstream: splitting images of the same cow across training ' +
      'and test leaks the answer, and the resulting accuracy is fiction.',
    app: 'Evaluation means choosing a metric that matches the cost of being wrong, which on a farm ' +
      'is almost never accuracy. A disease detector that misses cases and a detector that cries wolf ' +
      'cost different things, and a single accuracy figure hides which one you have built. On a ' +
      'low-prevalence disease, a model that predicts "healthy" for everything is 97 per cent accurate ' +
      'and useless.',
    arch: 'Dataset provenance recorded per example: where it came from, who labelled it and when. ' +
      'Splits made by animal rather than by row, so no animal appears on both sides.',
    steps: [
      'Record the provenance of every example before training anything.',
      'Split by animal, never by row, and verify that no animal appears in both sets.',
      'Choose the metric from the cost of each kind of error, and write the costs down.',
      'Freeze the test set and keep it frozen across model versions.',
      'Report the metric with the prevalence, so a high accuracy on a rare outcome cannot mislead.'
    ],
    err: [
      ['Splitting by row', 'Rows are the unit of data and a random split is the standard advice.',
        'Split by animal. Several images of one cow on both sides leaks the identity and the ' +
        'accuracy becomes fiction.'],
      ['Reporting accuracy on a rare outcome', 'It is the headline metric and it is high.',
        'Report with the prevalence, and prefer sensitivity and specificity. Predicting healthy for ' +
        'everything scores 97 per cent on a 3 per cent disease.'],
      ['Tuning against the test set', 'It is the only honest measure available and it guides ' +
        'improvement.', 'Keep a separate validation set. A test set used for tuning has become a ' +
        'training set.']
    ]
  };

  D['LIA-C08-06'] = {
    why: 'Because the three vision tasks a farm can plausibly attempt locally have different ' +
      'failure modes, and one of them is biological rather than computational: identification from ' +
      'coat pattern works for breeds with distinctive markings and fails for uniform ones, and no ' +
      'amount of modelling fixes a Jersey herd.',
    app: 'In all three tasks the system’s job is the same: record the prediction, its confidence, ' +
      'the model version and the image, and let a person decide. The vision post in this academy is ' +
      'built that way deliberately, and its boundary diagram lists what it must not claim — a body ' +
      'condition score, a lameness diagnosis, a pregnancy call, a weight without a scale.',
    arch: 'Prediction, confidence, model version and source image stored together. A prediction ' +
      'whose model version is unknown is unusable later, because the model it came from cannot be ' +
      'reproduced.',
    steps: [
      'Check whether the breed has distinguishable markings before attempting identification at all.',
      'Store the prediction, the confidence, the model version and the image together.',
      'Present the prediction as a suggestion with its confidence, never as a value.',
      'Compare against the ground truth the farm already collects, and report the agreement.',
      'Define and publish what the system will not claim, and enforce it in the code.'
    ],
    err: [
      ['Attempting coat-pattern identification on a uniform breed', 'It worked in the demonstration ' +
        'on a Holstein herd.', 'Check the breed first. Uniform animals have no pattern to learn and ' +
        'the model will confidently return the most common animal.'],
      ['Storing a prediction without its model version', 'The prediction is the output.',
        'Store the version. A prediction from an unknown model cannot be reproduced, audited or ' +
        'corrected.'],
      ['Presenting a prediction as a measurement', 'It is a number in the same column as other ' +
        'numbers.', 'Label it and show the confidence. The difference between a weighed weight and ' +
        'an estimated one decides a sale.']
    ]
  };

  D['LIA-C08-07'] = {
    why: 'Because the specification does not allow a model to act on an important veterinary or ' +
      'breeding decision, and it is right. Anomaly detection is the safer and often more valuable ' +
      'application, because its output is "look at this" rather than "do this".',
    app: 'Local inference on a CPU constrains the model size, which is a design input rather than a ' +
      'limitation to apologise for. A model that must run on the farm server beside a database and ' +
      'an application has a budget, and a model that fits the budget and runs every hour beats a ' +
      'better one that needs a machine the farm does not have.',
    arch: 'Every model output carries its version, its confidence and the inputs it used. Human ' +
      'approval is a recorded step with an actor, not a checkbox, for anything that reaches a ' +
      'veterinary or breeding decision.',
    steps: [
      'Classify each model output as advisory or actionable, and allow nothing actionable without a ' +
      'recorded human approval.',
      'Prefer anomaly detection where the useful output is attention rather than a decision.',
      'Size the model to the CPU budget it will actually have, measured on the farm server.',
      'Version every model and monitor its performance against outcomes after deployment.',
      'Record the approving person and the time for every decision a model informed.'
    ],
    err: [
      ['Acting on a model output automatically', 'The model is accurate and the action is routine.',
        'Require human approval for veterinary and breeding decisions. The specification requires it ' +
        'and the failure mode — a confidently wrong cull — is irreversible.'],
      ['Deploying a model and not monitoring it', 'It was validated before deployment.',
        'Monitor against outcomes. Herds change, seasons change, and a model fitted to last year ' +
        'degrades without announcing it.'],
      ['Sizing the model on the development machine', 'It runs there in acceptable time.',
        'Measure on the farm server, beside the database and the application. The budget is what is ' +
        'left over, not what the machine can do alone.']
    ]
  };

  D['LIA-C08-08'] = {
    why: 'Because computing an area or a distance from degrees without projecting is the standard ' +
      'error in farm GIS, and it produces answers that are wrong by a factor that varies with ' +
      'latitude. A latitude and longitude in WGS 84 is not a metre grid.',
    app: 'Offline maps are a requirement here rather than a nicety, and the practical answer is ' +
      'pre-rendered tiles stored locally. A grazing plan that needs an internet connection to show a ' +
      'paddock is a grazing plan that does not work in the field, which is the only place it is used.',
    arch: 'Geometries stored in a stated coordinate system, with projection to a metre grid before ' +
      'any area or distance computation. Animal location as a time series of points with the same ' +
      'identity and quality discipline as any other reading.',
    steps: [
      'State the coordinate system for every stored geometry, and never store one without it.',
      'Project to a local metre grid before computing an area or a distance.',
      'Verify one paddock’s computed area against a known figure before trusting any of them.',
      'Pre-render and store the map tiles locally, and test with the network disconnected.',
      'Treat animal position as a reading with a quality, because a GPS fix has one.'
    ],
    err: [
      ['Computing area from degrees', 'The coordinates are numbers and the formula is simple.',
        'Project first. A degree of longitude is a different distance at every latitude, and the ' +
        'resulting area is wrong by a factor nobody notices.'],
      ['Assuming the map tiles will be available', 'They load during development.',
        'Store them locally and test offline. The field is where the map is needed and the field has ' +
        'no signal.'],
      ['Storing a position without its accuracy', 'A fix is a position.', 'Store the accuracy. A ' +
        '3-metre fix and a 30-metre fix put an animal in different paddocks.']
    ]
  };

  D['LIA-C08-09'] = {
    why: 'Because reporting is the only part of the system most users see, and because a key ' +
      'performance indicator without a fixed denominator is an argument rather than a measurement. ' +
      'This lesson fixes the four standard denominators once so that every report in the system ' +
      'uses them.',
    app: 'Population at a date, services and pregnancies within a period, cases per animal-time at ' +
      'risk, deaths per animal-time at risk. Those four settle most arguments before they start. A ' +
      'farm comparing its mortality against a neighbour’s is comparing two numbers that were ' +
      'computed the same way, or it is comparing nothing.',
    arch: 'Aggregates computed from events, cached only where the cost justifies it, and always ' +
      'carrying the period and the denominator they were computed over. The cache key includes the ' +
      'period, so a cached aggregate can never be shown for the wrong one.',
    steps: [
      'Fix the four standard denominators and write them into the reporting module as constants.',
      'Compute every aggregate from events rather than from another aggregate.',
      'Carry the period and the denominator through to the display, always.',
      'Cache only where a measurement shows the cost justifies it, and key the cache by period.',
      'Make the dashboard’s alert tile a queue of things to do, not another number.'
    ],
    err: [
      ['A KPI with a floating denominator', 'Each report computes what it needs from the data it has.',
        'Fix the denominators centrally. Two reports with different denominators for one indicator ' +
        'will both be quoted.'],
      ['Aggregating an aggregate', 'It is already computed and it is the right shape.',
        'Compute from events. A mean of means is not a mean unless the groups are equal, and they ' +
        'never are.'],
      ['A dashboard of numbers only', 'Numbers are what a dashboard shows.',
        'Include a queue of actions. A dashboard whose every tile is a number tells a farmer nothing ' +
        'to do this morning.']
    ]
  };

  D['LIA-C08-10'] = {
    why: 'Because this is where a reporting module can overreach, and the lesson is about what it ' +
      'should and should not claim. Three months is a shape, not a trend, and a cross-module join is ' +
      'only as good as the weakest denominator in it.',
    app: 'Export is the unglamorous requirement that gets used daily. A farm sends a list to a vet, ' +
      'a buyer, an inspector or an accountant, and a system without a usable export is a system ' +
      'whose numbers get retyped — which is where they stop matching.',
    steps: [
      'State the weakest denominator in any cross-module figure, and carry it to the display.',
      'Require a stated minimum number of points and a named test before calling anything a trend.',
      'State the adjustments on any comparison between farms, or do not publish the comparison.',
      'Apply the Module 25 caveats to any predictive output shown here.',
      'Build the export early and test it by sending a real list to a real recipient.'
    ],
    err: [
      ['Calling three months a trend', 'The line slopes and the slope is visible.',
        'Require enough points and a stated test. Three months of a seasonal measure is a season, ' +
        'not a trend.'],
      ['A cross-module figure with an unstated weak link', 'Both modules have good data.',
        'Name the weakest denominator. Feed efficiency over an unmeasured refusal weight is a ratio ' +
        'of a guess.'],
      ['Leaving export until last', 'It is a formatting job and the data already exists.',
        'Build it early. It is the most used feature in the module and the one that decides whether ' +
        'the numbers get retyped.']
    ]
  };

  /* ---------------------------------------------- Course IX: security, testing, deployment */

  D['LIA-C09-01'] = {
    why: 'Because the uncomfortable premise changes the design: the runtime and the database are ' +
      'past end of life and receive no patches. Controls that depend on the platform being sound are ' +
      'weakened, and controls that do not — least privilege, network isolation, input validation, ' +
      'slow password hashing, short sessions — carry more of the load.',
    app: 'On a farm the practical consequence is that the credential store must not depend on the ' +
      'runtime being sound. A deliberately slow hash with a per-user salt protects the passwords even ' +
      'if the database file is taken, which on a machine in a farm office is a realistic way to lose ' +
      'it.',
    arch: 'Role-based access control with permissions attached to roles, as §8.5 requires and ' +
      'Module 15 designed. Sessions short, server-side and revocable. Every authorization decision ' +
      'made on the server for every request.',
    steps: [
      'Store passwords with a deliberately slow hash and a per-user salt, before the first user exists.',
      'Keep sessions server-side and short, so revocation is possible and immediate.',
      'Make every authorization decision on the server, for every request.',
      'Validate every input at the boundary, treating the platform as unable to help.',
      'Enumerate the controls that depend on the platform being patched, and strengthen what replaces ' +
      'them.'
    ],
    err: [
      ['Relying on platform security', 'The runtime handles that and always has.',
        'Assume it does not. An unpatched runtime has known unfixed defects, which is the definition ' +
        'of past end of life.'],
      ['Long-lived tokens', 'They reduce authentication traffic and are simpler to implement.',
        'Use short server-side sessions. On a single farm server state is cheap and revocation is ' +
        'the thing you will need when somebody leaves.'],
      ['Checking permissions once per session', 'The role does not change during a session.',
        'Check on every request. A role can be revoked mid-session, which is exactly when it matters.']
    ]
  };

  D['LIA-C09-02'] = {
    why: 'Because least-privilege database accounts are the single most valuable control available ' +
      'on this stack, and because the encryption answer has to be honest: full database encryption ' +
      'on MySQL 5.6 is limited, so the practical controls are disk-level encryption and encrypted ' +
      'backups kept off the machine.',
    app: 'Backups kept where the server can delete them are not backups against the failure mode ' +
      'that matters most. A compromise of the server, or a mistaken script, reaches them. The ' +
      'backup target has to be somewhere the server cannot write over, and that is a physical ' +
      'arrangement rather than a software one.',
    arch: 'One account per role with exactly the privileges its job needs and no DELETE on business ' +
      'tables anywhere. Audit logging by trigger rather than by application. Validation at the ' +
      'database layer as the last line no path bypasses.',
    steps: [
      'Create one account per role and read back SHOW GRANTS to confirm what the server thinks.',
      'Confirm no application account holds DROP or DELETE on a business table.',
      'Put the audit trail in triggers, so the application cannot omit it.',
      'Encrypt the disk and the backups, and document that the database itself is not encrypted.',
      'Write the backups somewhere the server cannot delete from, and verify that it cannot.',
      'Rehearse the recovery, time it, and write down how long it took.'
    ],
    err: [
      ['Backups the server can delete', 'It is the machine that writes them, so it needs write access.',
        'Use a target it can append to and not overwrite. A compromise or a bad script otherwise ' +
        'takes the backups with it.'],
      ['Claiming the database is encrypted', 'Disk encryption is in place and the data is on the disk.',
        'Say what is encrypted. Disk-level encryption protects a stolen disk and nothing else; the ' +
        'running database is readable to anything that can connect.'],
      ['An audit trail the application writes', 'The application knows who did it.',
        'Use triggers. An application-written trail is missing exactly where the application has a ' +
        'bug.']
    ]
  };

  D['LIA-C09-03'] = {
    why: 'Because a test suite for this system earns its keep on the arithmetic and the ' +
      'constraints, and both have known right answers. Wright’s classic cases, fat-corrected milk’s ' +
      'own invariant and the test interval method on a flat lactation are checks that cannot be ' +
      'argued with.',
    app: 'An API test for authorization is the one that finds the bug nothing else will. A route ' +
      'whose permission check was forgotten passes every functional test, because the functional ' +
      'tests run as a user who is allowed. Only a test that calls it as a user who is not will find ' +
      'it.',
    steps: [
      'Write the arithmetic tests against published invariants before writing the arithmetic.',
      'Test every transaction by interrupting it and confirming nothing partial remains.',
      'Test every route as a user who is not permitted, as well as one who is.',
      'Test the database constraints directly: insert a treatment for a non-existent animal and ' +
      'assert the refusal.',
      'Keep the arithmetic tests independent of the database, so they run in milliseconds and get run.'
    ],
    err: [
      ['Testing only the permitted path', 'It is the path the feature is for.',
        'Test the forbidden path too. A missing authorization check is invisible to every test that ' +
        'is allowed to succeed.'],
      ['Testing arithmetic against the implementation', 'The implementation is what is being tested ' +
        'and its output is available.', 'Test against published invariants. Four per cent milk ' +
        'corrects to itself and full sibs are 0.25, whatever the code says.'],
      ['Not testing the constraints', 'They are the database’s job and the database is reliable.',
        'Test them. A foreign key that was never created accepts everything, and nothing else in the ' +
        'suite will notice.']
    ]
  };

  D['LIA-C09-04'] = {
    why: 'Because a field device that works in the office and fails in the race has failed, and only ' +
      'a bench test with known inputs followed by a test in the race will tell you which you have. ' +
      'The four kinds of testing in this lesson are the ones software courses usually skip and the ' +
      'ones a livestock system is judged on.',
    app: 'User acceptance testing has only one useful version: the people who will use it, doing ' +
      'their actual job, on the farm. A demonstration in the office with clean hands and good light ' +
      'tests nothing about a system used at five in the morning in a race.',
    steps: [
      'Bench-test each device with known inputs and recorded expected outputs.',
      'Then test it in the race, with animals, and compare.',
      'Freeze the AI test set and run the model suite against it on every model change.',
      'Run acceptance testing on the farm with the people who will use the system.',
      'Automate the regression suite so it runs without anybody deciding to run it.',
      'Track every bug with the conditions that produced it, not only its description.'
    ],
    err: [
      ['Acceptance testing in the office', 'It is where the computer is and where the developer is.',
        'Test on the farm. Cold hands, bad light and a moving animal are the conditions the system ' +
        'has to work in.'],
      ['A test set that changes with the model', 'New data is available and more data is better.',
        'Freeze it. A test set that moves cannot show whether the model improved.'],
      ['Manual regression testing', 'It is thorough and somebody reliable does it.',
        'Automate it. A manual suite is skipped under time pressure, which is when regressions arrive.']
    ]
  };

  D['LIA-C09-05'] = {
    why: 'Because the reference data — species, breeds, measurement definitions — is versioned ' +
      'like the schema, since adding a species later is a migration too. Treating it as seed data ' +
      'that is loaded once is how two installations come to have different species identifiers.',
    app: 'The network rule is explicit and it is the most important line in the deployment: the ' +
      'server listens on the LAN interface and has no route to the internet. On this stack that is ' +
      'not hardening, it is the condition under which the deployment is defensible at all.',
    arch: 'Three units on one machine, each with its own account: the Node application, the MySQL ' +
      'database bound to loopback, and the Python AI service. The firewall is configured before ' +
      'anything is installed, not after.',
    steps: [
      'Configure the firewall first, before installing anything, so the machine is never exposed ' +
      'while half-configured.',
      'Create one system account per unit.',
      'Bind the database to the loopback interface and verify it with a connection attempt from ' +
      'another machine.',
      'Deploy the schema and the versioned reference data together, as one migration.',
      'Deploy the AI service separately, on its own Python.',
      'Verify the no-route rule from the server itself, not from the firewall configuration.'
    ],
    err: [
      ['Configuring the firewall last', 'It is the finishing touch and the machine is on a private ' +
        'network anyway.', 'Do it first. A half-installed machine with end-of-life software and a ' +
        'route out is the worst state the deployment passes through.'],
      ['Reference data as unversioned seed', 'It is loaded once at install and does not change.',
        'Version it. Adding a species is a migration, and two installations with different species ' +
        'identifiers cannot exchange anything.'],
      ['Verifying the firewall from its own configuration', 'The rules say what they say.',
        'Test from the server. A rule that does not do what it reads like is the normal case, not the ' +
        'exception.']
    ]
  };

  D['LIA-C09-06'] = {
    why: 'Because on a pinned stack there is no vendor patch coming and every change is yours, which ' +
      'makes a staged rollout with a tested rollback the only responsible way to update anything. ' +
      'And because some of the pinned versions may no longer be published at all, which makes the ' +
      'local mirror the thing the system depends on.',
    app: 'Backups kept somewhere the server cannot reach means that a compromise of the server is ' +
      'not a compromise of the backups. On a farm that usually means a device that is physically ' +
      'swapped, and the swap is a human procedure that has to be written down and followed.',
    steps: [
      'Mirror every dependency locally and verify each by hash.',
      'Check that each pinned version is still obtainable, and record where the mirror copy came from.',
      'Schedule the backups, verify each one by restoring it, and keep them off the machine.',
      'Rehearse the restoration onto a different machine, and time it.',
      'Stage every application update, with a rollback that has actually been run.',
      'Tie the application version, the schema version and the reference data version together.'
    ],
    err: [
      ['An unverified mirror', 'The packages are there and they install.',
        'Verify by hash. A mirror is a supply chain and it is yours to vouch for now.'],
      ['A rollback that has never been run', 'It is documented and it is simple.',
        'Run it. A rollback first attempted during an incident is a second incident.'],
      ['Versioning the application alone', 'It is the thing that changes most.',
        'Tie all three together. An application that assumes a schema it did not get fails in ways ' +
        'that look like data corruption.']
    ]
  };

  D['LIA-C09-07'] = {
    why: 'Because the useful alerts are the ones that fire before something stops: disk at eighty ' +
      'per cent, a node that has not reported for an hour, a backup that did not complete. An alert ' +
      'that fires when the disk is full has reported an outage rather than prevented one.',
    app: 'Troubleshooting is a discipline rather than an aptitude: reproduce, isolate, read the log ' +
      'with the request identifier, then change one thing. On a farm system the temptation is to ' +
      'change several at once because the parlour is waiting, and that is exactly how a fault ' +
      'becomes unexplainable.',
    steps: [
      'Monitor the disk, the database, the service and the field devices, with thresholds that fire ' +
      'early.',
      'Alert on a backup that did not complete, not only on one that failed.',
      'Start every performance investigation with EXPLAIN and the slow query log.',
      'Reproduce before changing anything, and change one thing at a time.',
      'Write the maintenance procedures down, so somebody other than the author can operate the ' +
      'system.'
    ],
    err: [
      ['Alerting at 100 per cent disk', 'That is when it is actually a problem.',
        'Alert at eighty. A full disk on a database server is an outage and a possible corruption; ' +
        'eighty per cent is a Tuesday afternoon.'],
      ['A missing backup that produces no alert', 'The alert fires when a backup fails.',
        'Alert on absence as well as failure. A backup that never ran does not fail.'],
      ['Changing several things at once', 'The parlour is waiting and one of them will be it.',
        'Change one. The fix that worked is worth knowing, and a batch of five changes tells you ' +
        'nothing.']
    ],
    tshoot: [
      ['The application is slow but the database is idle', 'The slowness is in the application or ' +
        'the network, not in the queries.', 'Check the request timings with the request identifier ' +
        'before touching the database. An idle database is evidence.'],
      ['A field node stopped reporting overnight', 'Power, radio or a crash — and the three have ' +
        'different first actions.', 'Read the last record it sent and its uptime. A node that ' +
        'restarted reports a low uptime; one that lost radio has a gap with no restart.']
    ]
  };

  D['LIA-C09-08'] = {
    why: 'Because the handover is the deliverable. User documentation is tested by watching somebody ' +
      'in the parlour use it; administrator documentation is tested by whether a stranger can ' +
      'install the next copy. Documentation nobody has tested is a document rather than ' +
      'documentation.',
    app: 'The capstone’s integration order is the practical lesson: identity first, then the ' +
      'records that reference it, then the analytics over those. Each module is testable before the ' +
      'next arrives, which is what makes a thirty-six-module build finishable rather than a single ' +
      'long integration at the end.',
    arch: 'A release ties a version of the application, the schema and the reference data together, ' +
      'with a rollback that has been run. Nothing is released as a combination that has not been ' +
      'tested as a combination.',
    steps: [
      'Write the user documentation and test it by watching somebody use it without help.',
      'Write the administrator documentation and test it by having somebody else install from it.',
      'Tie each release to a tested combination of application, schema and reference data.',
      'Run the rollback before the release, not after the incident.',
      'Build the capstone in the integration order: identity, then references, then analytics.',
      'Confirm each module is testable on its own before starting the next.'
    ],
    err: [
      ['Documentation written and never tested', 'It is accurate and complete.',
        'Watch somebody use it. Accurate documentation that assumes knowledge the reader lacks is ' +
        'indistinguishable from none.'],
      ['Releasing an untested combination', 'Each part was tested on its own.',
        'Test the combination. A schema and an application each correct and mutually incompatible is ' +
        'the commonest release failure.'],
      ['Building the capstone in module order', 'The modules are numbered and the order is given.',
        'Build in integration order. Identity has to exist before anything can reference it, and ' +
        'the numbering does not guarantee that.']
    ]
  };

  /* ---------------------------------------------- accessor */

  G.details = D;
  G.detail = function (id) { return D[id] || null; };
  G.detailCount = function () { return Object.keys(D).length; };
  G.detailFields = function () {
    var n = 0;
    Object.keys(D).forEach(function (k) { n += Object.keys(D[k]).length; });
    return n;
  };
  G.detailNote = 'One entry per lesson, carrying the purpose, the agricultural application, the ' +
    'architecture where there is one, the ordered implementation, the errors the subject actually ' +
    'produces and the troubleshooting table. A lesson that has nothing honest for a field does not ' +
    'have that field, and the renderer says so in that section with the clause that asked for it.';
})();
