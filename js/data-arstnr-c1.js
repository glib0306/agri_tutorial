/* AgroRobot Academy — ARSTNR curriculum, levels 01 to 04.

   The lessons for levels 01 to 04 of ARSTNR-SRS-001 clause 3. Each lesson carries the
   items clause 5.1 requires of it, and js/data-arstnr.js refuses to load if a lesson answers
   to a topic the specification does not list, or if a topic has no lesson.

   The academy teaches the engineering of an autonomous rice transplanting robot. No such
   machine has been built here: every figure drawn from a calculation says so, and clause 5.3
   governs throughout, which is that unverified experimental results shall not be presented as
   established performance.

   Adds to AR.arstnrLessons. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var L = (AR.arstnrLessons = AR.arstnrLessons || {});

  /* ---------------------------------------------------------------- L01 Introduction to Robotics */
  L.intro = [
    {
      slug: 'introduction-to-robotics', topic: 'Introduction to robotics', minutes: 30,
      title: 'What a robot is, and what separates one from a machine that merely moves',
      intro: 'A washing machine runs a timed programme. A lathe under numerical control '
        + 'follows a path somebody wrote. Neither is called a robot, and the reason is worth '
        + 'getting right at the start, because it is the same reason the machine this academy '
        + 'builds needs a camera, an IMU and a GNSS receiver rather than just a timer.',
      objectives: [
        'State the sense-think-act definition of a robot and apply it to a machine you know.',
        'Explain why a programmable machine with no sensing is automation rather than robotics.',
        'Place ARSTNR on that definition and name what it senses, decides and acts on.'
      ],
      pre: ['No previous robotics knowledge. This is the first lesson of the academy.'],
      tools: ['A notebook'],
      parts: [],
      terms: [        ['Sense-think-act',
          'The loop that defines a robot: measure the environment, decide from the measurement, act through the machine&rsquo;s own actuators.'],        ['Automation',
          'A machine that acts on a fixed plan. It may sense, but what it measures does not change what it does next.'],        ['Wheel slip',
          'The difference between the distance a wheel rotates through and the distance the machine actually travels. Routinely tens of per cent in puddled soil.']      ],
      explain: [
        'The working definition used throughout this academy is the one most robotics '
        + 'textbooks settle on: a robot is a machine that senses its environment, decides what '
        + 'to do about what it sensed, and acts on that decision through its own actuators. '
        + 'The three together are usually written sense, think, act, and it is the loop rather '
        + 'than any one part that matters.',
        'Take the loop apart and the word stops applying. A washing machine acts, and a modern '
        + 'one senses load and water level, but what it does next came from a programme fixed '
        + 'at the factory; nothing it measures changes the plan. A CNC lathe is more precise '
        + 'than any robot you will build and still follows a path decided before the spindle '
        + 'turned. Both are automation. The distinction is not about sophistication: it is '
        + 'about whether the machine&rsquo;s own measurements change what it does next.',
        'This is why the ARSTNR machine cannot be built out of timers. A transplanter that '
        + 'drives for forty seconds and then turns will work beautifully in one field and drive '
        + 'into a bund in the next, because forty seconds is not a distance; it is a distance '
        + 'multiplied by whatever traction the mud happened to give that morning. Wheel slip in '
        + 'puddled soil is routinely tens of per cent, and it is not constant along a row. The '
        + 'machine has to measure where it actually is, which is sensing, decide whether to '
        + 'steer or stop, which is thinking, and move the wheels and the planting arm, which is '
        + 'acting.',
        'One more distinction, because it comes up in every argument about whether something '
        + 'counts. Autonomy is a scale, not a switch. A teleoperated arm on the end of a cable '
        + 'is a robot by most definitions and has no autonomy at all; a line-following toy has '
        + 'a sliver; ARSTNR as specified sits somewhere in the middle, because a person starts '
        + 'it, supervises it and can stop it, and clause 3.10 of its specification forbids the '
        + 'AI from overriding the safety controls on its own. Nothing in this academy builds a '
        + 'machine you walk away from.'
      ],
      fig: {
        k: 'loop',
        nodes: ['Sense: camera, IR, ultrasonic, encoders, IMU, GNSS',
          'Think: where am I, what is ahead, what next',
          'Act: wheel motors, steering, feeder, planting arm',
          'The world changes'],
        caption: 'The loop that defines a robot. Break any arrow and what is left is '
          + 'automation: useful, often better at a fixed job, and unable to cope when the '
          + 'field is not what the programmer assumed.'
      },
      formulas: [],
      steps: [
        'Pick three machines around you: one with no sensing, one that senses but follows a '
        + 'fixed plan, and one whose measurements change its behaviour.',
        'For each, write down what it senses, what it decides and what it acts on.',
        'Mark which of the three closes the loop. That is the robot.'
      ],
      code: null,
      experiment: 'Watch a line-following toy, a drone holding altitude or a robot vacuum for '
        + 'two minutes and write down every moment its behaviour changed because of something '
        + 'it measured rather than something it was told.',
      expect: [
        'The sensing machine deviates from any fixed script within seconds of meeting '
        + 'something the script did not expect.',
        'The automation machine repeats the identical motion whatever you put in front of it, '
        + 'until it jams.'
      ],
      trouble: [
        ['You cannot decide whether something counts as a robot',
          'The sense-think-act test is being applied to the whole product rather than to one '
          + 'behaviour', 'Ask it of one behaviour at a time. A car is automation when cruise '
          + 'control holds a throttle position and a robot when adaptive cruise control '
          + 'measures the gap ahead and changes speed.']
      ],
      safety: [],
      exercises: [
        'Write the sense, think and act lists for a rice transplanter driven by a person. '
        + 'Which of the three is the person doing?',
        'A greenhouse vent opens when a thermostat reads 28 °C. Is that a robot? Defend the '
        + 'answer with the definition rather than with intuition.'
      ],
      quiz: [
        { q: 'Which of these makes a machine a robot under the definition used here?',
          options: ['Its own measurements change what it does next',
            'It has at least one motor',
            'It is programmable', 'It is expensive and complicated'],
          a: 0,
          why: 'Programmability and motors are shared with automation. The closed loop from '
            + 'sensing to action is what the word is reserved for.' },
        { q: 'Why can the ARSTNR machine not navigate a field on timers alone?',
          options: ['Timers are not accurate enough electronically',
            'Wheel slip in puddled soil makes elapsed time a poor proxy for distance',
            'Timers cannot run on an Arduino', 'The specification forbids timers'],
          a: 1,
          why: 'The electronics keep time perfectly well. It is the ground that is '
            + 'unreliable: slip varies along a row, so a fixed time gives a different distance '
            + 'every pass.' }
      ],
      summary: 'A robot senses, decides and acts in a loop, and that loop is what separates it '
        + 'from automation that is often more precise and always less adaptable. ARSTNR has to '
        + 'be a robot rather than a sequence of timers because the field it works in is not the '
        + 'same twice.',
      refs: [
        'ARSTNR-SRS-001 clause 3.1, topic 1.',
        'The sense-think-act formulation is standard across introductory robotics texts; this '
        + 'academy states it rather than attributing it to any one of them.'
      ],
      done: ['You can apply the definition to a machine nobody has told you the answer for, '
        + 'and defend it.']
    },
    {
      slug: 'history-of-robotics', topic: 'History of robotics', minutes: 30,
      title: 'How the field arrived here, and which old problems are still open',
      intro: 'The history is worth one lesson, not because the dates matter, but because every '
        + 'generation of robot was shaped by what was expensive at the time, and knowing what '
        + 'was expensive explains designs that otherwise look strange.',
      objectives: [
        'Name the three eras that produced industrial, mobile and field robotics.',
        'Explain which constraint drove each era&rsquo;s design decisions.',
        'Identify which of the old problems ARSTNR still has to solve.'
      ],
      pre: ['Lesson 1 of this level, for the definition of a robot.'],
      tools: [],
      parts: [],
      terms: [        ['Localization',
          'Answering the question where am I. Opened by mobile robotics in the 1960s and still the central problem of field robotics.'],        ['Dead reckoning',
          'Estimating position by accumulating measured motion from a known start. Smooth, cheap, and drifts without bound.']      ],
      explain: [
        'The word robot entered English from Karel Čapek&rsquo;s 1920 play R.U.R., where it meant '
        + 'an artificial worker; the Czech robota means forced labour. It arrived as a word '
        + 'about labour before any machine existed to carry it, which is a reasonable warning '
        + 'about how the field has always been discussed.',
        'The first era is industrial. Unimate, installed at a General Motors plant in 1961, was '
        + 'a hydraulic arm that moved die castings. Everything about its design follows from '
        + 'what was expensive then: computation. There was almost none, so the environment was '
        + 'made rigid instead. Parts arrived in fixtures, in known positions, at known times, '
        + 'and the arm repeated a taught path. An industrial arm of that lineage is still '
        + 'astonishingly good at repeating a path and still helpless if a part is ten '
        + 'millimetres out of place.',
        'The second era is mobile. Once computation got cheap enough to carry, machines could '
        + 'leave the fixture. Shakey at SRI in the late 1960s is the usual landmark: it moved '
        + 'between rooms, planned, and was famously slow, because the computation it needed was '
        + 'still enormous relative to what it had. The problem that era opened and did not '
        + 'close is localization: a machine that moves has to answer where am I, and dead '
        + 'reckoning from wheel rotation drifts without bound.',
        'The third era is field robotics, and it is where this academy sits. The constraint is '
        + 'no longer computation; a Raspberry Pi 5 has more of it than Shakey&rsquo;s building. The '
        + 'constraint is the world: mud, rain, glare, dust, slip, things that move, and ground '
        + 'that is different at ten in the morning than it was at eight. The sensors that made '
        + 'this era possible are cheap inertial measurement units, which came out of the mobile '
        + 'phone industry, and satellite navigation, which became a consumer part.',
        'The honest part of the history is what is still open. Localization in a feature-poor, '
        + 'changing, partly reflective environment is still hard, which is exactly what a '
        + 'flooded paddy is. Manipulating soft, variable, living material is still hard, which '
        + 'is exactly what a rice seedling mat is. ARSTNR is not a solved problem dressed up as '
        + 'an exercise; it is a current engineering problem scaled down to something a learner '
        + 'can attempt under supervision.'
      ],
      fig: {
        k: 'stack',
        rows: [
          ['Era 1, from 1961: industrial arms',
            'Computation was scarce, so the world was made rigid. Fixtures, known positions, '
            + 'taught paths. Superb repeatability, no tolerance of surprise.'],
          ['Era 2, from the late 1960s: mobile robots',
            'Computation became portable. Machines left the fixture and immediately met the '
            + 'question that has never gone away: where am I?'],
          ['Era 3, from the 1990s: field robotics',
            'Computation is cheap; the world is the constraint. Mud, glare, slip, change. '
            + 'Cheap IMUs and satellite navigation made it possible to try.'],
          ['Still open', 'Localization without good features, and handling soft variable '
            + 'material. ARSTNR needs both.']
        ],
        caption: 'Three eras and the constraint that shaped each. ARSTNR inherits the open '
          + 'problems of the third, not the solved ones of the first.'
      },
      formulas: [],
      steps: [],
      code: null,
      experiment: null,
      expect: [],
      trouble: [],
      safety: [],
      exercises: [
        'An industrial arm repeats a path to a tenth of a millimetre and cannot find a part '
        + 'that moved. Explain that pairing in terms of what was expensive in 1961.',
        'Name the two problems from this history that ARSTNR must solve itself rather than '
        + 'inherit a solution to.'
      ],
      quiz: [
        { q: 'What constraint shaped the design of the first industrial robots?',
          options: ['Safety regulations forbade sensing', 'Motors were too weak',
            'Computation was scarce, so the environment was made rigid', 'There were no suitable metals'],
          a: 2,
          why: 'With almost no computation available, the cheaper engineering answer was to '
            + 'remove uncertainty from the environment rather than to sense it.' },
        { q: 'Which problem opened by mobile robotics is still central to ARSTNR?',
          options: ['Reducing the cost of steel', 'Teaching a path by hand',
            'Making motors quieter', 'Localization: knowing where the machine is'],
          a: 3,
          why: 'Dead reckoning drifts, and a flooded field is a poor place to correct it, '
            + 'which is why level 09 spends five lessons on localization.' }
      ],
      summary: 'Industrial robotics made the world rigid because computation was scarce; mobile '
        + 'robotics left the fixture and inherited the localization problem; field robotics has '
        + 'computation to spare and a world that will not hold still. ARSTNR is a third-era '
        + 'machine with both of the old open problems in it.',
      refs: [
        'ARSTNR-SRS-001 clause 3.1, topic 2.',
        'Čapek, K., R.U.R. (Rossum&rsquo;s Universal Robots), 1920, for the origin of the word.',
        'Unimate&rsquo;s 1961 installation at General Motors and SRI&rsquo;s Shakey are the standard '
        + 'landmarks for the first two eras.'
      ],
      done: ['You can say what was expensive in each era and how that shows in the machines.']
    },
    {
      slug: 'robot-classifications', topic: 'Robot classifications', minutes: 35,
      title: 'The four ways robots get classified, and which one tells you something useful',
      intro: 'Classification schemes are mostly filing systems, but two of them predict real '
        + 'engineering consequences. This lesson sorts the useful from the decorative.',
      objectives: [
        'Classify a robot by morphology, by environment, by autonomy level and by application.',
        'Say which classification predicts the hardest engineering problems, and why.',
        'Classify ARSTNR under all four.'
      ],
      pre: ['The definition of a robot from lesson 1.'],
      tools: [],
      parts: [],
      terms: [        ['Structured environment',
          'One engineered to suit the robot: known positions, markings, fixtures. The opposite of a field.'],        ['Supervised autonomy',
          'The machine acts on its own while a person watches and can stop it. What ARSTNR is specified as, by clause 3.10.'],        ['Manipulator',
          'A robot anchored at a base that moves an end effector through a workspace, as opposed to a mobile robot that moves its whole body.']      ],
      explain: [
        'By morphology, robots are manipulators, mobile robots, or both. A manipulator is '
        + 'anchored and moves its end effector through a workspace; a mobile robot moves its '
        + 'whole body. The distinction matters because it decides what the control problem is. '
        + 'A manipulator knows where its base is and solves for joint angles. A mobile robot '
        + 'does not know where its base is, and that single difference is why mobile robotics '
        + 'spends so much effort on localization.',
        'By environment, the useful split is structured against unstructured. A structured '
        + 'environment is one engineered to suit the robot: a factory floor with markings, a '
        + 'warehouse with fiducials, a greenhouse with rails. An unstructured environment is '
        + 'one the robot must take as it finds it. This is the classification that predicts '
        + 'difficulty better than any other, and it is a spectrum rather than a pair. A '
        + 'transplanted paddy is partly structured, which is a genuine advantage: it is '
        + 'flooded to a roughly even depth, laid out in bunded plots and worked in rows.',
        'By autonomy, the common ladder runs teleoperated, where a person drives; supervised '
        + 'autonomy, where the machine acts and a person watches and can stop it; and full '
        + 'autonomy, where it does not need the person. ARSTNR as specified is supervised '
        + 'autonomy, and clause 3.10 nails it there by forbidding the AI from overriding '
        + 'safety controls. That is a design requirement, not a stage on the way to something '
        + 'better.',
        'By application, you get industrial, service, medical, agricultural, military and so '
        + 'on. This is the classification that tells you least about engineering and most about '
        + 'who buys it, although agriculture does carry a few real shared constraints: seasonal '
        + 'use, weather, dust, a low tolerance for cost, and a workforce that is not going to '
        + 'read a manual in the middle of a planting window.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Scheme', 'Categories', 'ARSTNR', 'What it predicts'],
        rows: ['Morphology', 'Environment', 'Autonomy', 'Application'],
        cells: [
          ['Manipulator, mobile, both', 'Both: it drives and it plants',
            'Whether localization is a problem at all'],
          ['Structured to unstructured', 'Partly structured: flooded, bunded, worked in rows',
            'How hard the whole job is. The best predictor of the four'],
          ['Teleoperated, supervised, full', 'Supervised, by clause 3.10',
            'What the safety case has to cover'],
          ['Industrial, service, agricultural, …', 'Agricultural',
            'Who buys it, and the cost and season constraints']
        ],
        caption: 'Four classifications. The environment row is the one to take seriously: it '
          + 'predicts the engineering difficulty better than the other three together.'
      },
      formulas: [],
      steps: [],
      code: null,
      experiment: null,
      expect: [],
      trouble: [],
      safety: [],
      exercises: [
        'Classify a warehouse shuttle, a surgical arm and a lawn mower under all four schemes.',
        'Name three things about a transplanted paddy that make it more structured than open '
        + 'ground, and one that makes it harder than a factory floor.'
      ],
      quiz: [
        { q: 'Which classification best predicts how hard a robotics problem will be?',
          options: ['Structured against unstructured environment', 'Manipulator against mobile',
            'Autonomy level', 'Application sector'],
          a: 0,
          why: 'How much the environment has been engineered to suit the machine decides how '
            + 'much the machine must sense, model and recover from.' },
        { q: 'What autonomy level does the ARSTNR specification require?',
          options: ['Full autonomy', 'Supervised autonomy, with AI barred from overriding safety',
            'Teleoperation only', 'It does not say'],
          a: 1,
          why: 'Clause 3.10 states that AI shall support navigation and perception but shall '
            + 'not independently override safety controls.' }
      ],
      summary: 'Morphology decides whether localization is a problem, environment decides how '
        + 'hard everything is, autonomy decides the shape of the safety case, and application '
        + 'mostly decides the buyer. ARSTNR is a mobile manipulator working supervised in a '
        + 'partly structured agricultural environment.',
      refs: ['ARSTNR-SRS-001 clause 3.1, topic 3, and clause 3.10 for the autonomy limit.'],
      done: ['You can place an unfamiliar machine in all four schemes and say which placement '
        + 'tells you most.']
    },
    {
      slug: 'autonomous-robots', topic: 'Autonomous robots', minutes: 35,
      title: 'What autonomy actually requires: the four questions a machine must answer',
      intro: 'Autonomy sounds like one capability. It is four, and a machine that answers three '
        + 'of them is not three quarters autonomous; it is stuck.',
      objectives: [
        'State the four questions an autonomous machine must answer continuously.',
        'Match each question to the ARSTNR subsystem that answers it.',
        'Explain why a failure in any one of them stops the machine rather than degrading it.'
      ],
      pre: ['Robot classifications, for the autonomy ladder.'],
      tools: [],
      parts: [],
      terms: [        ['Perception',
          'Answering what is around me, from camera, infrared and ultrasonic sensing on this machine.'],        ['Sensor fusion',
          'Combining several sensors that fail differently so the combination is better than any one of them. Level 07 and level 09 build it.'],        ['Safe stopping',
          'Bringing the machine to rest as the correct response to any loss of localization, perception or communication. Named in clause 12.5.']      ],
      explain: [
        'The four questions are: where am I, what is around me, where should I go, and how do '
        + 'I get there. They are usually named localization, perception, planning and control, '
        + 'and an autonomous machine answers all four several times a second, forever.',
        'Localization answers where am I. On ARSTNR that is wheel odometry from the encoders, '
        + 'corrected by GNSS for absolute position and by the IMU for heading, fused because no '
        + 'one of the three is good enough alone. Odometry is smooth and drifts; GNSS does not '
        + 'drift and is noisy and can lose its fix under a tree line; the IMU gives fast '
        + 'heading and drifts in yaw.',
        'Perception answers what is around me. On ARSTNR that is the camera for seedlings, '
        + 'trays and rows, and infrared and ultrasonic sensing for obstacles close in. The '
        + 'reason for both is that they fail differently: a camera fails in glare and at dusk, '
        + 'ultrasonic fails on soft and angled surfaces, infrared fails in bright sun and on '
        + 'dark objects. Two sensors that fail the same way are one sensor with a spare.',
        'Planning answers where should I go. On ARSTNR this is deliberately modest: a recorded '
        + 'route, replayed, with waypoints. The machine is not asked to work out how to cover a '
        + 'field it has never seen; a person drives the pattern once and the machine learns it, '
        + 'which is what clause 3.10 means by navigation pattern learning.',
        'Control answers how do I get there. Wheel speeds and steering angles, computed many '
        + 'times a second by a PID loop on the Arduino, and the planting actuator cycle. This '
        + 'is the only one of the four that runs on the microcontroller rather than on the '
        + 'Raspberry Pi, and level 12 explains why: control has a hard deadline and Linux does '
        + 'not offer one.',
        'The reason a single failure stops the machine is that the four are a chain, not a '
        + 'committee. Lose localization and a correct plan is applied to the wrong place. Lose '
        + 'perception and the machine drives confidently into whatever it cannot see. The '
        + 'correct response to losing any of them is to stop, which is why safe stopping is '
        + 'named separately in clause 12.5 and gets a lesson of its own in level 09.'
      ],
      fig: {
        k: 'chain',
        nodes: ['Where am I? Encoders + GNSS + IMU, fused',
          'What is around me? Camera + IR + ultrasonic',
          'Where should I go? Recorded route and waypoints',
          'How do I get there? PID wheel and steering control',
          'Any one fails → stop'],
        caption: 'The four questions, and the honest fifth box. They form a chain: a failure '
          + 'anywhere makes everything downstream confidently wrong.'
      },
      formulas: [],
      steps: [],
      code: null,
      experiment: null,
      expect: [],
      trouble: [],
      safety: [
        'A machine that has lost localization or perception and keeps moving is the single '
        + 'most dangerous failure mode in this whole curriculum. Stopping is always the correct '
        + 'answer, and level 15 tests that it happens.'
      ],
      exercises: [
        'For each of the four questions, name one ARSTNR sensor whose failure would break it, '
        + 'and say what the machine should do about it.',
        'Explain why a camera plus an ultrasonic sensor is a better obstacle pair than two '
        + 'cameras, in terms of how each one fails.'
      ],
      quiz: [
        { q: 'Which four questions must an autonomous machine answer continuously?',
          options: ['Map, plan, drive, report',
            'Start, run, stop, charge',
            'Where am I, what is around me, where should I go, how do I get there', 'Sense, think, act, log'],
          a: 2,
          why: 'They are localization, perception, planning and control, and all four run '
            + 'continuously rather than once.' },
        { q: 'Why does ARSTNR carry both a camera and ultrasonic sensing for obstacles?',
          options: ['Because the specification requires two of everything',
            'Because ultrasonic is more accurate',
            'For redundancy against electrical failure',
            'Because they fail in different conditions, so one covers the other&rsquo;s blind case'],
          a: 3,
          why: 'Cameras fail in glare and darkness, ultrasonic fails on soft and angled '
            + 'surfaces. Different failure modes are what makes a pair worth carrying.' }
      ],
      summary: 'Autonomy is localization, perception, planning and control, answered '
        + 'continuously and chained so that any failure propagates. ARSTNR answers them with '
        + 'fused odometry, a camera backed by IR and ultrasonic, a recorded route, and a PID '
        + 'control loop on the microcontroller, and stops when one of them goes.',
      refs: ['ARSTNR-SRS-001 clause 3.1 topic 4, clause 12.4 and clause 12.5.'],
      done: ['You can name the four questions, the ARSTNR subsystem answering each, and the '
        + 'correct response to a failure in any of them.']
    },
    {
      slug: 'mobile-robots', topic: 'Mobile robots', minutes: 35,
      title: 'How a mobile robot moves, and why ARSTNR has four driven wheels',
      intro: 'Before any of the navigation mathematics, a mobile robot needs a way of moving '
        + 'that suits its ground. The choice of drive geometry decides what the control problem '
        + 'will be for the rest of the project, so it is made early and regretted often.',
      objectives: [
        'Compare differential, Ackermann, skid-steer and omnidirectional drive.',
        'Explain what holonomic means and why almost no field robot is.',
        'Justify four-wheel drive for a flooded paddy in terms of traction and ground pressure.'
      ],
      pre: ['Robot classifications.'],
      tools: [],
      parts: [],
      terms: [        ['Holonomic',
          'Having as many controllable degrees of freedom as degrees of freedom. An omnidirectional robot is; a car is not.'],        ['Non-holonomic',
          'Having fewer controls than degrees of freedom, so some motions need a manoeuvre rather than a command. True of ARSTNR.'],        ['Ground pressure',
          'Machine weight divided by total contact area. What decides whether a machine floats or sinks in puddled soil, rather than weight alone.'],        ['Ackermann steering',
          'A steering geometry in which all wheels roll about a common centre instead of scrubbing.']      ],
      explain: [
        'Differential drive is two independently driven wheels on a common axis plus a castor. '
        + 'It turns by driving the wheels at different speeds and can spin in place. It is the '
        + 'easiest geometry to control and to model, which is why nearly every indoor robot '
        + 'uses it, and it is poor on soft ground because the castor digs in.',
        'Ackermann steering is the car layout: driven wheels and separately steered front '
        + 'wheels, geometrically arranged so that all four wheels roll about a common centre '
        + 'rather than scrubbing. It is efficient and kind to the ground, and it cannot turn in '
        + 'place, which means a headland turn needs room.',
        'Skid steer drives wheels on each side together and turns by forcing the wheels to '
        + 'slip sideways. It is mechanically simple and turns tightly; it also tears up soft '
        + 'ground, consumes power in the scrubbing, and makes odometry poor, because the slip '
        + 'it depends on is exactly what wheel encoders cannot see.',
        'Omnidirectional drive, with mecanum or omni wheels, can move in any direction without '
        + 'turning first. It is holonomic, meaning its controllable degrees of freedom equal '
        + 'its degrees of freedom. It is also useless in mud: the rollers that make it work are '
        + 'small, open and immediately clogged.',
        'A car and a differential-drive robot are both non-holonomic: they have three degrees '
        + 'of freedom in the plane, x, y and heading, and only two controls, so there are '
        + 'motions they cannot perform directly. You cannot drive a car sideways into a parking '
        + 'space, and that single fact is why path planning for wheeled vehicles is harder than '
        + 'it looks.',
        'ARSTNR is specified with a four-wheel-drive chassis, and for a flooded field that is '
        + 'the right answer for two reasons. Traction: in puddled soil a single driven axle '
        + 'loses grip and digs, where four driven wheels share the tractive demand and each '
        + 'works further from its slip limit. Ground pressure: four wheels spread the machine&rsquo;s '
        + 'weight over four contact patches instead of two, and in a paddy the quantity that '
        + 'decides whether you sink is the pressure on the soil, not the weight of the machine. '
        + 'Level 11 does that arithmetic properly.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Geometry', 'Turns in place', 'On soft wet ground', 'Odometry quality'],
        rows: ['Differential + castor', 'Ackermann', 'Skid steer', 'Omnidirectional',
          'Four-wheel drive, steered'],
        cells: [
          ['Yes', 'Poor: the castor digs in', 'Good'],
          ['No', 'Good: wheels roll, no scrub', 'Good'],
          ['Yes', 'Tears the surface, high power', 'Poor: it works by slipping'],
          ['Yes, and moves sideways', 'Unusable: rollers clog', 'Moderate'],
          ['No', 'Best traction and lowest ground pressure', 'Good if slip is detected']
        ],
        caption: 'Drive geometries against the ground ARSTNR has to work on. The specification '
          + 'calls for four-wheel drive, and the last two columns are why.'
      },
      formulas: [
        { name: 'Ground pressure', expr: 'p = W / (n × A)',
          note: 'W the machine weight, n the number of contact patches, A the contact area of '
            + 'one. Doubling the number of driven wheels halves the pressure for the same '
            + 'weight and tyre, which is the flotation argument in one line.' }
      ],
      steps: [],
      code: null,
      experiment: 'Push a loaded wheelbarrow across soft wet ground, then across firm ground. '
        + 'Note how much more of the effort goes into the rut rather than into forward motion.',
      expect: ['Rolling resistance on soft ground is several times what it is on firm ground, '
        + 'and it rises as the rut deepens.'],
      trouble: [],
      safety: [],
      exercises: [
        'A 120 kg machine has four tyres each with a contact patch of 90 cm². Compute the '
        + 'ground pressure in kPa. Then compute it for two tyres of the same size.',
        'Explain why skid steer gives poor odometry using the definition of what an encoder '
        + 'measures.'
      ],
      quiz: [
        { q: 'What does non-holonomic mean for a wheeled robot?',
          options: ['It has fewer controls than degrees of freedom, so some motions need manoeuvring',
            'It has no steering',
            'Its wheels are not all driven', 'It cannot climb slopes'],
          a: 0,
          why: 'Three degrees of freedom in the plane and two controls: a car cannot move '
            + 'sideways directly, which is what makes planning for it harder.' },
        { q: 'Why does four-wheel drive suit a flooded field?',
          options: ['It is cheaper than two-wheel drive',
            'It shares tractive demand and halves ground pressure for the same weight',
            'It allows turning in place', 'It makes odometry unnecessary'],
          a: 1,
          why: 'Both traction and flotation improve: each wheel works further from its slip '
            + 'limit, and the weight is spread over twice the contact area.' }
      ],
      summary: 'Differential drive is easy and sinks, Ackermann is kind to the ground and needs '
        + 'room to turn, skid steer is simple and destroys both the surface and the odometry, '
        + 'omnidirectional clogs. Four driven wheels give ARSTNR traction and flotation, at the '
        + 'cost of not being able to turn in place.',
      refs: ['ARSTNR-SRS-001 clause 3.1 topic 5, and clause 12.2 for the four-wheel-drive '
        + 'chassis requirement.'],
      done: ['You can choose a drive geometry for a stated ground condition and defend it with '
        + 'traction and ground-pressure reasoning.']
    },
    {
      slug: 'agricultural-robots', topic: 'Agricultural robots', minutes: 35,
      title: 'What makes agricultural robotics its own discipline',
      intro: 'Agriculture is not just robotics done outdoors. It has constraints that no '
        + 'factory has, and they change which designs are even worth attempting.',
      objectives: [
        'Name the five constraints that distinguish agricultural robotics.',
        'Explain why the season, not the machine, sets the reliability requirement.',
        'Identify which of these constraints ARSTNR faces hardest.'
      ],
      pre: ['Robot classifications, for structured against unstructured.'],
      tools: [],
      parts: [],
      terms: [        ['Seasonal window',
          'The few weeks in which a field operation must happen. It is what makes availability, rather than average reliability, the requirement.'],        ['Glare',
          'Direct sunlight overwhelming a camera exposure. The usual field cause of a detector that worked in the shed and fails at noon.']      ],
      explain: [
        'The first constraint is that the work is seasonal and the window is short. '
        + 'Transplanting happens over a few weeks; a machine that is down for a day during the '
        + 'window has lost a meaningful fraction of its annual usefulness. This is why '
        + 'agricultural machinery is designed for field repair with ordinary tools rather than '
        + 'for a service contract, and why the maintenance lessons in level 15 are not an '
        + 'afterthought.',
        'The second is that the target is alive and variable. A rice seedling is not a bolt. '
        + 'Its height, root mat density and moisture vary between nurseries, between trays and '
        + 'along a single mat, and the machine has to handle all of it without crushing the '
        + 'stem or tearing the roots. Level 11 is about this and it is the part of ARSTNR that '
        + 'most resembles a research problem.',
        'The third is that the environment is uncontrolled and actively hostile. Dust, mud, '
        + 'water, vibration, temperature swings, and sunlight that goes from overcast to direct '
        + 'glare in a minute. The glare point matters more than beginners expect: a camera '
        + 'exposure that works at eight in the morning is useless at noon, and the usual '
        + 'answers are a hood, fixed exposure, and training the model on images from both.',
        'The fourth is cost. The machine competes against human labour at local rates, and '
        + 'against a conventional transplanter that already works. This constrains the parts '
        + 'list hard, and it is why the specification names a Raspberry Pi and an Arduino '
        + 'rather than an industrial controller.',
        'The fifth is that it works near people and animals, outdoors, with no fence. A factory '
        + 'robot is kept safe by a cage and an interlock. A field robot has neither, so its '
        + 'safety case rests on speed, mass, sensing and a stop that works, which is why clause '
        + '14.4 reads the way it does and why supervised operation is a requirement rather than '
        + 'a phase.'
      ],
      fig: {
        k: 'cols',
        groups: [
          ['Seasonal window', ['A few weeks a year', 'A day down is a big fraction',
            'Field-repairable with ordinary tools']],
          ['Living, variable target', ['Height, root density and moisture all vary',
            'Cannot be crushed or torn', 'The hardest part of ARSTNR']],
          ['Hostile environment', ['Mud, water, dust, vibration',
            'Glare changes within the hour', 'Seal it, hood it, fix the exposure']],
          ['Cost', ['Competes with human labour',
            'And with a transplanter that already works', 'Hence a Pi and an Arduino']],
          ['People nearby', ['No cage, no fence', 'Safety rests on speed, mass and stopping',
            'Supervised operation is required, not transitional']]
        ],
        caption: 'The five constraints that make agricultural robotics its own discipline. '
          + 'Every one of them appears again as a design decision later in this curriculum.'
      },
      formulas: [],
      steps: [],
      code: null,
      experiment: null,
      expect: [],
      trouble: [],
      safety: [
        'There is no cage in a field. Every safety argument in this academy rests on low speed, '
        + 'modest mass, sensing that fails safe and a stop that always works.'
      ],
      exercises: [
        'Rank the five constraints by how hard each one bites on ARSTNR specifically, and '
        + 'justify the top one.',
        'A camera-based seedling detector works perfectly in the nursery shed and fails in the '
        + 'field at midday. Give the most likely cause and two fixes.'
      ],
      quiz: [
        { q: 'Why does the seasonal window drive the reliability requirement?',
          options: ['Because labour is cheaper off-season',
            'Because machines rust in winter',
            'Because the work happens over a few weeks, so a day of downtime is a large '
            + 'fraction of the annual use', 'Because parts are only sold seasonally'],
          a: 2,
          why: 'Availability during the window is what matters, which pushes the design '
            + 'towards field repair rather than scheduled service.' },
        { q: 'What replaces the factory cage as the basis of a field robot&rsquo;s safety case?',
          options: ['Warning stickers', 'Operating only at night',
            'Insurance', 'Low speed, modest mass, sensing that fails safe, and a stop that works'],
          a: 3,
          why: 'With no fence and no interlock, the safety argument has to be built into the '
            + 'machine&rsquo;s own behaviour.' }
      ],
      summary: 'Agricultural robotics is defined by a short season, a living variable target, '
        + 'an uncontrolled environment, hard cost limits and the absence of a cage. ARSTNR '
        + 'meets all five, and the living target is the one that makes it genuinely difficult.',
      refs: ['ARSTNR-SRS-001 clause 3.1 topic 6, clause 12.7 and clause 14.4.'],
      done: ['You can explain to someone outside the field why an agricultural robot is not '
        + 'just an indoor robot with better seals.']
    },
    {
      slug: 'robot-components', topic: 'Robot components', minutes: 35,
      title: 'The seven subsystems every robot has, and what each one costs you',
      intro: 'Every robot, from a toy to a combine harvester, decomposes into the same seven '
        + 'subsystems. Learning them now gives you somewhere to put every lesson that follows.',
      objectives: [
        'Name the seven subsystems and what each contributes.',
        'Trace one ARSTNR behaviour through all seven.',
        'Say which subsystem is most often underestimated, and why it is power.'
      ],
      pre: ['The sense-think-act loop from lesson 1.'],
      tools: [],
      parts: [],
      terms: [        ['Brownout',
          'A supply voltage sagging below what a controller needs, typically when several motors start together. The classic first field failure.'],        ['End effector',
          'The part of a machine that does the work on the target: here, the picking and planting mechanism.']      ],
      explain: [
        'The seven are structure, actuation, power, sensing, computation, communication and '
        + 'software. Every robot has all seven even when one of them is a single wire.',
        'Structure is the chassis, mounts and enclosure. It carries the loads, holds the '
        + 'sensors in known places and keeps water out. Its quiet contribution is geometry: if '
        + 'the camera mount flexes, the calibration you did in level 08 is worthless.',
        'Actuation is the motors, drivers, gearboxes and the planting mechanism. It converts '
        + 'electrical power into motion and is where most of the energy goes. Level 03 and '
        + 'level 04 size it.',
        'Power is the battery, distribution, protection and conversion. It is the subsystem '
        + 'beginners underestimate most, and the failure is always the same shape: the machine '
        + 'works on the bench on a laboratory supply and browns out in the field the first time '
        + 'four motors start together. Level 04 does the arithmetic that prevents it.',
        'Sensing is the camera, IR, ultrasonic, encoders, IMU and GNSS. Computation is the '
        + 'Raspberry Pi 5 and the Arduino Mega 2560, split so that the hard-deadline control '
        + 'work sits on the microcontroller and the perception work sits on the computer. '
        + 'Communication is the link between them, UART with framing and a CRC, plus whatever '
        + 'local dashboard the operator sees.',
        'Software is the firmware, the application, the models and the navigation code. It is '
        + 'the only subsystem that can be changed after the machine is built, which is why '
        + 'inexperienced teams try to fix hardware problems in it. A chassis that flexes is not '
        + 'a software problem, and no amount of filtering will make a badly mounted IMU report '
        + 'the heading of the machine.'
      ],
      fig: {
        k: 'tree',
        root: 'ARSTNR robot',
        children: [
          ['Structure', ['Chassis, mounts, enclosure', 'Holds sensors in known places',
            'Keeps water out']],
          ['Actuation', ['Four wheel motors and drivers', 'Steering', 'Feeder, picker, planter']],
          ['Power', ['Battery and BMS', 'Distribution and fusing', 'DC-DC conversion']],
          ['Sensing', ['Camera', 'IR and ultrasonic', 'Encoders, IMU, GNSS']],
          ['Computation', ['Raspberry Pi 5: perception and planning',
            'Arduino Mega 2560: real-time control']],
          ['Communication', ['UART with framing and CRC', 'Local dashboard']],
          ['Software', ['Firmware', 'Pi application', 'Models and navigation']]
        ],
        caption: 'The seven subsystems of the machine this academy builds. Every level of the '
          + 'curriculum sits under one of these branches.'
      },
      formulas: [],
      steps: [
        'Take one behaviour: the machine sees a seedling is missing from the feeder and pauses.',
        'Sensing: the camera frame. Computation: the Pi runs detection. Communication: the Pi '
        + 'sends a pause command over UART. Software: the firmware receives and validates it.',
        'Actuation: the planting motor is commanded to hold. Power: the hold still draws '
        + 'current. Structure: the arm stays where the frame holds it.',
        'Notice that all seven were involved in a behaviour that looks like one decision.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['The machine behaves on the bench and resets in the field',
          'Almost always power: a supply that sags when several motors start together',
          'Measure the battery voltage at the controller during a four-motor start. Level 04 '
          + 'covers sizing, separate supply rails and bulk capacitance.']
      ],
      safety: [],
      exercises: [
        'Trace the obstacle-stop behaviour through all seven subsystems the way the procedure '
        + 'above traces the feeder pause.',
        'Name two problems that look like software problems and are not.'
      ],
      quiz: [
        { q: 'Which subsystem do beginners most often underestimate?',
          options: ['Power', 'Sensing', 'Communication', 'Software'],
          a: 0,
          why: 'A design that works on a bench supply browns out when several motors start '
            + 'together. It is the classic first field failure.' },
        { q: 'Why is a flexing camera mount not a software problem?',
          options: ['Because software cannot read camera data',
            'Because calibration assumes a fixed geometry, and no filter can recover a '
            + 'geometry that keeps changing',
            'Because the camera would break', 'It is a software problem'],
          a: 1,
          why: 'Calibration maps pixels to directions for one fixed pose. Move the pose and '
            + 'the map is wrong, in a way that varies with the vibration.' }
      ],
      summary: 'Structure, actuation, power, sensing, computation, communication and software. '
        + 'All seven are present in every robot and in every behaviour. Power is the one that '
        + 'bites first in the field, and structure is the one whose failures get misdiagnosed '
        + 'as software.',
      refs: ['ARSTNR-SRS-001 clause 3.1 topic 7, and clause 12.2 to 12.6 for the subsystem '
        + 'requirements of the final machine.'],
      done: ['You can place any lesson in this academy under one of the seven, and trace a '
        + 'behaviour through all of them.']
    },
    {
      slug: 'robotics-applications', topic: 'Robotics applications', minutes: 30,
      title: 'Where robots actually earn their keep, and the pattern behind it',
      intro: 'Robots succeed in a narrower set of situations than the enthusiasm suggests, and '
        + 'the pattern is consistent enough to be worth stating as a rule.',
      objectives: [
        'State the four conditions under which a robot is usually the right answer.',
        'Apply the test to rice transplanting honestly, including where it fails.',
        'Explain why a demonstration is not evidence that an application works.'
      ],
      pre: [],
      tools: [],
      parts: [],
      terms: [        ['Dull, dirty, dangerous, dear',
          'The four conditions under which a robot is usually the right answer to a job.']      ],
      explain: [
        'Robots earn their place where the work is dull, dirty, dangerous or dear: repetitive '
        + 'enough that consistency beats judgement, unpleasant enough that labour is hard to '
        + 'retain, hazardous enough that removing a person is worth money, or expensive enough '
        + 'in labour terms that the machine pays back. The four overlap, and an application '
        + 'that meets none of them is usually a demonstration rather than a product.',
        'Manufacturing meets all four and is where most installed robots are. Logistics meets '
        + 'dull and dear. Inspection of pipes, tanks and power lines meets dangerous. Surgery '
        + 'meets none of them and succeeds anyway, on precision, which is the honest exception '
        + 'to the rule.',
        'Rice transplanting meets three. It is dull: thousands of near-identical motions. It is '
        + 'dirty and physically punishing: hours bent over in standing water. It is dear in '
        + 'many regions, where transplanting labour is both costly and increasingly hard to '
        + 'find in the window when it is needed. It is not especially dangerous.',
        'Where it fails the test is the last column, and it should be said plainly: a '
        + 'conventional riding or walking transplanter already does this job well and cheaply, '
        + 'so an autonomous machine is not competing with a bent back but with an existing '
        + 'machine plus one operator. That is a much harder target, and it is the honest '
        + 'framing of what this academy&rsquo;s project is worth.',
        'The last point is about evidence. A video of a robot doing a task once in good '
        + 'conditions tells you almost nothing, because the hard part of field robotics is the '
        + 'hundredth run at four in the afternoon when the light has changed and the mud has '
        + 'dried. Clause 5.3 of the specification is the discipline that follows from this: '
        + 'unverified experimental results shall not be presented as established performance.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Application', 'Dull', 'Dirty', 'Dangerous', 'Dear'],
        rows: ['Spot welding', 'Warehouse picking', 'Pipe inspection', 'Surgery',
          'Rice transplanting'],
        cells: [
          ['Yes', 'Yes', 'Yes', 'Yes'],
          ['Yes', 'No', 'No', 'Yes'],
          ['Yes', 'Yes', 'Yes', 'Sometimes'],
          ['No', 'No', 'No', 'No'],
          ['Yes', 'Yes', 'Not especially', 'Often']
        ],
        caption: 'The dull, dirty, dangerous, dear test. Surgery is the honest exception: it '
          + 'succeeds on precision alone. Rice transplanting scores three of four, and still '
          + 'has to beat an existing machine.'
      },
      formulas: [],
      steps: [],
      code: null,
      experiment: null,
      expect: [],
      trouble: [],
      safety: [],
      exercises: [
        'Apply the four-way test to greenhouse spraying and to fruit picking, and say which '
        + 'column each one leans on.',
        'Write one paragraph explaining why an autonomous transplanter must be compared with a '
        + 'conventional transplanter rather than with manual labour.'
      ],
      quiz: [
        { q: 'What is the honest comparison for an autonomous rice transplanter?',
          options: ['Another research robot',
            'Manual transplanting by hand', 'A conventional transplanter plus one operator',
            'No transplanting at all'],
          a: 2,
          why: 'The existing machine already does the job cheaply. That, not the bent back, is '
            + 'the economic target.' },
        { q: 'Why is a single successful demonstration weak evidence in field robotics?',
          options: ['Because the robot is new',
            'Because judges are not qualified', 'Demonstrations are usually faked',
            'The difficulty is in repeatability across changing conditions, which one run '
            + 'cannot show'],
          a: 3,
          why: 'Light, moisture and soil change through a day and a season. One good run shows '
            + 'the machine can work, not that it does.' }
      ],
      summary: 'Dull, dirty, dangerous, dear is the test, and rice transplanting passes three. '
        + 'The real competitor is the transplanter that already exists, and one good '
        + 'demonstration is not evidence of an application that works.',
      refs: ['ARSTNR-SRS-001 clause 3.1 topic 8, and clause 5.3 on unverified results.'],
      done: ['You can assess an application honestly, including naming what it is really '
        + 'competing against.']
    },
    {
      slug: 'introduction-to-arstnr', topic: 'Introduction to ARSTNR', minutes: 40,
      title: 'The machine this academy builds, end to end',
      intro: 'This is the lesson that names the whole project. Everything in the next fifteen '
        + 'levels exists to make one of the boxes on this page work.',
      objectives: [
        'Describe the ARSTNR operating cycle from loading to end of row.',
        'Name the controller split and the reason for it.',
        'State which parts of the machine are specified and which are left to the student.'
      ],
      pre: ['The four questions of autonomy, and the seven subsystems.'],
      tools: [],
      parts: [],
      terms: [        ['ARSTNR',
          'Autonomous Rice Seedling Transportation, Navigation and Transplanting Robot: the machine the whole academy is built around.'],        ['Watchdog',
          'A timer that stops the machine if the messages it is waiting for stop arriving. The backbone of the ARSTNR safety case.'],        ['Hill spacing',
          'The distance between planted clumps along a row. One of the parameters the planting mechanism must hold.'],        ['Headland',
          'The strip at the end of a row where a machine turns. ARSTNR stops there rather than turning, by design.']      ],
      explain: [
        'ARSTNR stands for Autonomous Rice Seedling Transportation, Navigation and '
        + 'Transplanting Robot. It is a four-wheel-drive vehicle that carries nursery trays of '
        + 'rice seedlings along a prepared paddy, follows a route a person recorded, picks '
        + 'seedlings from a mat and plants them at a controlled depth and spacing, while '
        + 'watching for obstacles and for its own seedling supply running out.',
        'The operating cycle, as the specification sets it out across clauses 12.4 to 12.6: '
        + 'trays are loaded onto the rack; the machine is placed at the start of a recorded '
        + 'route; it drives along the route holding its line using fused odometry, GNSS and '
        + 'IMU; the feeder advances the seedling mat; the camera confirms seedlings are '
        + 'available; the picking mechanism takes a plug; the planting mechanism puts it in the '
        + 'mud at the set depth; the cycle repeats at the set hill spacing; the camera inspects '
        + 'what was planted; at the end of the row the machine stops, because a headland turn '
        + 'in a puddled field is a harder problem than the row and the specification does not '
        + 'ask a student to solve it unsupervised.',
        'The computation is split across two controllers, and the reason is deadlines. The '
        + 'Arduino Mega 2560 runs the wheel and steering PID loops, reads the encoders, drives '
        + 'the planting actuator and holds the watchdog. These have hard deadlines measured in '
        + 'milliseconds, and an AVR running a single loop meets them reliably. The Raspberry '
        + 'Pi 5 runs the camera, the detection model, the route logic and the dashboard. These '
        + 'need memory and libraries and do not need millisecond determinism. Linux cannot '
        + 'guarantee a deadline, which is why nothing with a deadline lives there. Level 12 is '
        + 'where this is built and defended.',
        'The two talk over UART with framed, CRC-checked messages, and the firmware stops the '
        + 'machine if the messages stop arriving. That watchdog is the single most important '
        + 'safety mechanism in the design: if the Pi crashes, the wheels must not keep turning.',
        'What the specification fixes: the controllers, the drive layout, the sensor set, the '
        + 'offline requirement, the supervised-autonomy limit and the safety rules. What it '
        + 'leaves to the student: the chassis dimensions, the tray capacity, the motor and '
        + 'battery sizing, the mechanism designs, the model and the route format. Those are the '
        + 'engineering decisions this academy teaches you to make and to defend, which is why '
        + 'level 16 asks for requirements, drawings, schematics and a bill of materials rather '
        + 'than for a kit.'
      ],
      fig: {
        k: 'chain',
        nodes: ['Load trays onto the rack', 'Place at the start of a recorded route',
          'Drive the row: odometry + GNSS + IMU', 'Feeder advances the mat',
          'Camera confirms seedlings present', 'Picker takes a plug',
          'Planter sets it at depth and spacing', 'Camera inspects the result',
          'End of row: stop'],
        caption: 'The ARSTNR operating cycle. The headland turn is deliberately outside it: in '
          + 'a puddled field that manoeuvre is harder than the row, and this academy stops the '
          + 'machine rather than pretending otherwise.'
      },
      formulas: [],
      steps: [],
      code: null,
      experiment: null,
      expect: [],
      trouble: [],
      safety: [
        'The UART watchdog is the backbone of the safety case: if framed messages stop arriving '
        + 'from the Raspberry Pi, the firmware stops the drive. Level 12 builds it and level 15 '
        + 'tests it by pulling the cable.'
      ],
      exercises: [
        'For each step of the cycle, name the sensor that tells the machine the step succeeded.',
        'Explain, in terms of deadlines, why the planting actuator is driven by the Arduino and '
        + 'the seedling detector runs on the Pi.'
      ],
      quiz: [
        { q: 'Why is the real-time control on the Arduino rather than the Raspberry Pi?',
          options: ['Control has hard millisecond deadlines and Linux cannot guarantee them',
            'The Pi has no GPIO',
            'To save money', 'The Pi is not fast enough'],
          a: 0,
          why: 'The Pi is far faster on average. Average speed is not the requirement; a '
            + 'guaranteed worst case is, and a general-purpose scheduler does not offer one.' },
        { q: 'What does the machine do at the end of a row?',
          options: ['Turns automatically onto the next row', 'Stops',
            'Reverses along the same row', 'Waits for GNSS to improve'],
          a: 1,
          why: 'A headland turn in puddled soil is harder than the row itself, so the '
            + 'specified cycle ends with a stop and a supervised repositioning.' }
      ],
      summary: 'ARSTNR carries trays, follows a recorded route with fused localization, feeds, '
        + 'picks, plants and inspects, then stops at the end of the row. Two controllers split '
        + 'the work by deadline, a CRC-checked UART link joins them, and a watchdog stops the '
        + 'drive if that link goes quiet.',
      refs: ['ARSTNR-SRS-001 clauses 1.3, 12.2 to 12.6, and 3.12 for the integration level.'],
      done: ['You can describe the machine and its cycle to someone else without reading from '
        + 'this page, and say what the specification leaves you to decide.']
    },
    {
      slug: 'robot-engineering-lifecycle', topic: 'Robot engineering lifecycle', minutes: 35,
      title: 'The order the work has to happen in, and what it costs to get it wrong',
      intro: 'The sixteen levels of this academy are not arbitrary. They follow the order in '
        + 'which engineering decisions constrain each other, and the cost of a change rises '
        + 'sharply as you move down the list.',
      objectives: [
        'List the seven lifecycle stages and what each one fixes.',
        'Explain why the cost of changing a decision rises as the project proceeds.',
        'Map the sixteen levels of this academy onto the stages.'
      ],
      pre: ['The ARSTNR overview.'],
      tools: [],
      parts: [],
      terms: [        ['Integration',
          'Joining subsystems that each work alone. Where schedules die, and why level 12 exists.'],        ['Acceptance criterion',
          'A statement of what the machine must do, written before the thing it judges is built, and checkable.']      ],
      explain: [
        'The stages are requirements, concept, detailed design, build, integrate, test and '
        + 'maintain. Requirements say what the machine must do and under what conditions, in '
        + 'terms that can be checked. Concept chooses the approach: four driven wheels, two '
        + 'controllers, a camera and a recorded route. Detailed design settles the numbers: '
        + 'motor torque, gear ratio, battery capacity, tray size, link rates. Build makes the '
        + 'parts. Integration joins them, which is always where the trouble is. Test proves it '
        + 'against the requirements that started the whole thing. Maintenance keeps it working '
        + 'through a season.',
        'The reason the order matters is that each stage fixes choices the next one depends on. '
        + 'Changing a requirement during requirements costs a conversation. Changing it during '
        + 'detailed design costs a redesign. Changing it after the chassis is welded costs the '
        + 'chassis. This is not a law with a number attached, and this academy will not quote '
        + 'one of the popular cost-multiplier figures as if it were measured here; the '
        + 'direction is reliable even where the multiplier is not.',
        'Integration deserves its own warning because it is where schedules die. Every '
        + 'subsystem works alone; joined together, the motor driver injects noise into the '
        + 'encoder lines, the camera and the control loop compete for the Pi, the ground '
        + 'reference drifts between boards, and a message format turns out to mean something '
        + 'slightly different at each end. Level 12 exists because of this and treats framing, '
        + 'CRC, watchdogs and grounding as first-class subjects.',
        'The sixteen levels map onto the stages like this: levels 01 and 02 are groundwork; '
        + 'levels 03 to 11 are detailed design and the knowledge it needs; level 12 is '
        + 'integration; level 13 is virtual testing before anything is cut; level 14 is build; '
        + 'level 15 is test and commissioning; and level 16 asks for the whole lifecycle to be '
        + 'documented as a deliverable, which is what clause 3.16 lists.',
        'One practical rule follows: write the acceptance criteria before building the thing '
        + 'they judge. A criterion invented after a test is a description of what happened, not '
        + 'a standard. The specification does this itself in clause 16, and this academy '
        + 'publishes its own verdict against each of those eighteen criteria rather than '
        + 'quietly adjusting them.'
      ],
      fig: {
        k: 'chain',
        nodes: ['Requirements: what, and under what conditions',
          'Concept: which approach', 'Detailed design: the numbers',
          'Build: make the parts', 'Integrate: join them, find the trouble',
          'Test: prove it against the requirements', 'Maintain: keep it working'],
        caption: 'The lifecycle. Each stage fixes choices the next depends on, so the cost of '
          + 'revisiting a decision rises as you move right.'
      },
      formulas: [],
      steps: [
        'Write the requirement: what must happen, under what conditions, measured how.',
        'Choose the concept that can meet it, and say what you rejected.',
        'Compute the numbers that follow, with units and stated assumptions.',
        'Build, integrate, and test against the requirement you wrote first.',
        'Record what you found, including what failed. That record is level 16&rsquo;s deliverable.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['Everything works separately and nothing works together',
          'Integration effects: shared grounds, shared processor time, noise coupling, '
          + 'mismatched message assumptions',
          'This is normal, not a sign of failure. Level 12 addresses each cause; budget real '
          + 'time for it rather than treating it as a day of wiring.']
      ],
      safety: [],
      exercises: [
        'Write one acceptance criterion for the planting depth that could be checked with a '
        + 'ruler and a sample of twenty hills.',
        'Name the stage at which each of these should have been caught: a battery too small, a '
        + 'camera mount that flexes, a CRC that was never checked.'
      ],
      quiz: [
        { q: 'Why does the cost of changing a decision rise through the lifecycle?',
          options: ['Because tests take longer',
            'Because engineers get tired',
            'Because each stage fixes choices that later stages depend on', 'Because parts get more expensive'],
          a: 2,
          why: 'A later change invalidates the work built on top of the earlier decision, and '
            + 'that work has to be redone.' },
        { q: 'When should acceptance criteria be written?',
          options: ['At the end of the project', 'Only if an instructor asks',
            'After the first successful test', 'Before building the thing they judge'],
          a: 3,
          why: 'Criteria written afterwards describe what happened. Written first, they are a '
            + 'standard the machine either meets or does not.' }
      ],
      summary: 'Requirements, concept, detailed design, build, integrate, test, maintain. Each '
        + 'fixes what the next depends on, integration is where the trouble lives, and '
        + 'acceptance criteria written after the fact are not criteria at all.',
      refs: ['ARSTNR-SRS-001 clause 3.1 topic 10, clause 3.16 and clause 16.'],
      done: ['You can place any task in this academy at a lifecycle stage and say what it '
        + 'would cost to revisit it later.']
    }
  ];
  /* ---------------------------------------------------------------- L02 Mathematics and Physics */
  L.maths = [
    {
      slug: 'engineering-mathematics', topic: 'Engineering mathematics', minutes: 30,
      title: 'The mathematics this academy actually uses, and the mathematics it does not',
      intro: 'A robotics curriculum can frighten people with mathematics it never uses. This '
        + 'lesson states exactly what the ARSTNR project needs, so the rest of the level has a '
        + 'target and you can tell when you have enough.',
      objectives: [
        'List the branches of mathematics this project uses and where each one appears.',
        'Say which advanced topics are deliberately not required, and why.',
        'Set up a calculation the way clause 5.3 requires.'
      ],
      pre: ['Level 01, for what the machine has to do.'],
      tools: ['A calculator', 'A notebook'],
      parts: [],
      terms: [
        ['Significant figures', 'The digits in a result that the inputs actually support. '
          + 'Writing more is a claim about precision you do not have.'],
        ['Assumption', 'A value or condition taken as given because it was not measured. '
          + 'Clause 5.3 requires every calculation to state its own.']
      ],
      explain: [
        'What this project uses: arithmetic with units, algebra for rearranging, geometry and '
        + 'trigonometry for the chassis and the steering, vectors for forces and velocities, '
        + 'a little calculus in the idea of a rate of change, and enough statistics to say how '
        + 'accurate a sensor is. That is the whole list, and all of it is secondary-school '
        + 'mathematics applied carefully.',
        'What it does not use: no differential equations are solved analytically here, no '
        + 'Lagrangian dynamics, no Kalman filter derivation. Level 09 uses a complementary '
        + 'filter, which is two lines of arithmetic, and says honestly that a Kalman filter is '
        + 'the better tool and is outside this curriculum.',
        'The part that trips people is not the difficulty, it is the discipline. Clause 5.3 '
        + 'requires every calculation in this academy to show its input parameters, its units, '
        + 'the formula, the steps, the result, the assumptions and the limitations. That is '
        + 'not bureaucracy: nearly every wrong answer in engineering arithmetic is a unit '
        + 'error or an unstated assumption, and this format catches both.',
        'Significant figures are part of the same discipline. If you measure a wheel radius '
        + 'with a steel rule to the nearest millimetre, the speed you compute from it is good '
        + 'to about one per cent, and writing it to six digits is a claim you cannot support. '
        + 'The rule used throughout this academy is to carry full precision through the working '
        + 'and round only the stated result.'
      ],
      fig: {
        k: 'cols',
        groups: [
          ['Used constantly', ['Arithmetic with units', 'Algebra: rearranging a formula',
            'Percentages and ratios']],
          ['Used often', ['Trigonometry: angles, slopes, steering',
            'Geometry: areas, volumes, contact patches', 'Vectors: forces, velocities']],
          ['Used lightly', ['Rate of change, as an idea',
            'Mean, spread and error, for sensors', 'Logarithms, for decibels and gains']],
          ['Not required here', ['Analytic solution of differential equations',
            'Lagrangian dynamics', 'Kalman filter derivation']]
        ],
        caption: 'The mathematics the ARSTNR project needs. Everything in the first three '
          + 'columns is secondary-school material used carefully; the fourth column is named '
          + 'so nobody waits to feel ready.'
      },
      formulas: [
        { name: 'The shape every calculation in this academy takes', expr:
            'inputs (with units) → formula → steps → result → assumptions → limits',
          note: 'Clause 5.3. The two that get skipped, assumptions and limits, are the two '
            + 'that make a number trustworthy.' }
      ],
      steps: [
        'Write the inputs with their units and where each value came from.',
        'Write the formula before substituting anything into it.',
        'Substitute, keeping units attached, and check that the units of the result are right.',
        'State the result to a sensible number of figures.',
        'List what you assumed and what the answer does not cover.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['The answer is out by a factor of 1000 or 3.6',
          'A millimetre treated as a metre, or km/h treated as m/s',
          'Carry units through the substitution. A factor of 3.6 is almost always m/s against '
          + 'km/h; 1000 is almost always mm against m or g against kg.']
      ],
      safety: [],
      exercises: [
        'Write out, in the clause 5.3 format, the calculation of how long a 20 m row takes at '
        + '0.4 m/s. State at least two assumptions.',
        'A wheel radius is measured as 110 mm with a steel rule. To how many figures should a '
        + 'speed computed from it be quoted?'
      ],
      quiz: [
        { q: 'What are the two parts of a calculation that clause 5.3 requires and people '
            + 'usually omit?',
          options: ['The assumptions and the limitations', 'The units and the inputs',
            'The date and the author', 'The formula and the result'],
          a: 0,
          why: 'Without them a number looks more universal than it is, and the reader cannot '
            + 'tell when it stops applying.' },
        { q: 'A result is out by a factor of 3.6. What is the most likely cause?',
          options: ['A trigonometry error', 'Confusing m/s with km/h',
            'A rounding error', 'A wrong wheel radius'],
          a: 1,
          why: '1 m/s is 3.6 km/h, and that conversion is the most common unit slip in vehicle '
            + 'arithmetic.' }
      ],
      summary: 'This project needs arithmetic with units, algebra, trigonometry, geometry, '
        + 'vectors and a little statistics. The difficulty is not the mathematics but the '
        + 'discipline clause 5.3 imposes: inputs, units, formula, steps, result, assumptions, '
        + 'limits, every time.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 1, and clause 5.3 for the calculation standard.'],
      done: ['You can set out a calculation in the clause 5.3 format without being reminded.']
    },
    {
      slug: 'algebra', topic: 'Algebra', minutes: 30,
      title: 'Rearranging the five formulas you will use a hundred times',
      intro: 'Almost every engineering formula in this academy gets used backwards at some '
        + 'point: you know the answer you need and you are solving for the part you can choose. '
        + 'This lesson is that skill, on the specific formulas the project uses.',
      objectives: [
        'Rearrange a formula for any of its variables without error.',
        'Recognise when a rearrangement is undefined, and say what that means physically.',
        'Solve the five project formulas for each of their terms.'
      ],
      pre: ['Engineering mathematics.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Subject of a formula', 'The variable a formula is written to give. Rearranging '
          + 'changes which one that is.']
      ],
      explain: [
        'The rule is single: whatever you do to one side you do to the other, and you work '
        + 'outwards from the variable you want. The discipline that prevents errors is to do '
        + 'one operation per line and never to divide by something that could be zero without '
        + 'saying so.',
        'Take gear ratio and wheel speed. The forward form is v = ω r, the wheel&rsquo;s linear '
        + 'speed from its angular speed and radius. Solve for r and you get r = v / ω, which is '
        + 'undefined at ω = 0, and that is not a mathematical nuisance: it means a stationary '
        + 'wheel tells you nothing about its own radius, which is exactly true.',
        'The five that come up constantly in this project are v = ω r for wheel speed, '
        + 'τ = F r for torque at a radius, P = V I for electrical power, P = τ ω for mechanical '
        + 'power, and E = P t for energy over time. Between them they connect the battery to '
        + 'the ground, and most sizing arguments in level 03 and level 04 are three of them '
        + 'chained together.',
        'Chaining is where the care is needed, because a unit error entering one formula '
        + 'propagates silently through the rest. Keep units attached at every line: if the '
        + 'units of the result are not what you expected, stop, because the number is wrong.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Formula', 'Solve for the second term', 'Solve for the third term', 'Undefined when'],
        rows: ['v = ω r', 'τ = F r', 'P = V I', 'P = τ ω', 'E = P t'],
        cells: [
          ['ω = v / r', 'r = v / ω', 'r = 0, or ω = 0'],
          ['F = τ / r', 'r = τ / F', 'r = 0, or F = 0'],
          ['V = P / I', 'I = P / V', 'I = 0, or V = 0'],
          ['τ = P / ω', 'ω = P / τ', 'ω = 0, or τ = 0'],
          ['P = E / t', 't = E / P', 'P = 0, or t = 0']
        ],
        caption: 'The five formulas that connect the battery to the ground, each solved for '
          + 'its own terms. The last column is not pedantry: every one of those cases means '
          + 'something physical.'
      },
      formulas: [
        { name: 'Wheel linear speed', expr: 'v = ω r',
          note: 'v in m/s, ω in rad/s, r in m. The commonest error is feeding ω in rev/min: '
            + 'ω [rad/s] = 2 π n / 60 for n in rev/min.' },
        { name: 'Torque at a radius', expr: 'τ = F r',
          note: 'τ in N·m, F in N, r in m. The tractive force at the ground from a wheel '
            + 'torque is F = τ / r, which is this one rearranged.' }
      ],
      steps: [
        'Write the formula with the wanted variable visible.',
        'Undo the outermost operation on both sides, one per line.',
        'Stop when the wanted variable stands alone, then check by substituting a known case.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['A rearranged formula gives an absurd answer',
          'An operation applied to one term rather than to the whole side',
          'Substitute numbers you already know the answer for. A formula that fails a known '
          + 'case was rearranged wrongly.']
      ],
      safety: [],
      exercises: [
        'A motor delivers 2.5 N·m at a wheel of radius 0.11 m. Find the tractive force.',
        'A wheel turns at 60 rev/min with radius 0.11 m. Find v in m/s and in km/h.',
        'Rearrange E = P t to find how long a 240 Wh battery lasts at a 120 W draw.'
      ],
      quiz: [
        { q: 'A wheel of radius 0.11 m turns at 60 rev/min. What is v?',
          options: ['2.5 m/s', '0.11 m/s', '0.69 m/s', '6.6 m/s'],
          a: 2,
          why: 'ω = 2 π × 60 / 60 = 6.283 rad/s, and v = ω r = 6.283 × 0.11 = 0.691 m/s.' },
        { q: 'Why is r = v / ω undefined at ω = 0?',
          options: ['Because v must be zero too',
            'Because radians are dimensionless',
            'Because the formula is wrong', 'Because a stationary wheel carries no information about its own radius'],
          a: 3,
          why: 'The undefined case is physically meaningful: nothing about a wheel that is not '
            + 'turning tells you how big it is.' }
      ],
      summary: 'One operation per line, outwards from the variable you want, units attached '
        + 'throughout, and a check against a case you already know. The five formulas in this '
        + 'lesson connect battery to ground and get rearranged constantly.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 2.'],
      done: ['You can solve any of the five project formulas for any of its terms and say what '
        + 'the undefined cases mean.']
    },
    {
      slug: 'geometry', topic: 'Geometry', minutes: 30,
      title: 'Areas, volumes and the geometry that decides whether the machine floats',
      intro: 'Geometry in this project is not abstract: contact area decides whether the '
        + 'machine sinks, swept area decides whether it fits between rows, and tray geometry '
        + 'decides how many seedlings it carries.',
      objectives: [
        'Compute contact area, ground pressure and swept width for a wheeled machine.',
        'Compute tray capacity from nursery tray dimensions.',
        'Explain why ground pressure rather than weight decides flotation.'
      ],
      pre: ['Algebra.'],
      tools: ['A calculator', 'A steel rule or tape'],
      parts: [],
      terms: [
        ['Contact patch', 'The area of tyre actually touching the ground. It grows as the tyre '
          + 'deflects, which is why a softer tyre floats better.'],
        ['Swept width', 'The widest path the machine occupies as it moves, including anything '
          + 'that overhangs the wheels.']
      ],
      explain: [
        'Ground pressure is the machine&rsquo;s weight divided by the total contact area, and it is '
        + 'the quantity that decides whether a wheel floats on puddled soil or digs in. A '
        + 'heavier machine on wide soft tyres can exert less pressure than a lighter one on '
        + 'narrow hard tyres, which is why flotation arguments must be made in kPa and not in '
        + 'kilograms.',
        'The contact patch is not a fixed rectangle. A pneumatic tyre deflects under load until '
        + 'the patch is large enough to carry it, which to a first approximation means the '
        + 'patch area is the wheel load divided by the inflation pressure. That approximation '
        + 'is crude, ignores the carcass stiffness entirely, and is still the right place to '
        + 'start, provided it is labelled as what it is.',
        'Swept width decides whether the machine fits. Row spacing in transplanted rice is '
        + 'commonly around 300 mm, and the machine must straddle or run between rows without '
        + 'crushing what has been planted. The number that matters is the widest part, which is '
        + 'often not the wheels but the tray rack or a mudguard.',
        'Tray capacity is simple geometry with a practical catch. A nursery tray has a usable '
        + 'mat area; the rack holds some number of trays; the machine plants some number of '
        + 'hills per metre of row. Dividing one by the other gives the row length per load, '
        + 'and the catch is that the mat is never used to its last square centimetre, so the '
        + 'honest calculation includes a utilisation figure and states it as an assumption.'
      ],
      formulas: [
        { name: 'Ground pressure', expr: 'p = W / A_total',
          note: 'p in Pa, W the weight in N (mass in kg × 9.80665), A_total the sum of all '
            + 'contact patches in m². Divide by 1000 for kPa.' },
        { name: 'Contact patch, first approximation', expr: 'A ≈ F_wheel / p_inflation',
          note: 'A crude estimate that ignores carcass stiffness entirely. Use it to start a '
            + 'design, never to claim a flotation result.' },
        { name: 'Row length per tray load', expr: 'L = (n_trays × A_mat × u) / (a_plug × h)',
          note: 'n_trays the trays carried, A_mat the usable mat area of one, u the fraction '
            + 'actually used, a_plug the mat area taken per plug and h the hills per metre. '
            + 'u is an assumption and must be stated.' }
      ],
      fig: {
        k: 'bars',
        unit: 'kPa',
        rows: [
          ['120 kg on four 90 cm² patches', 32.7, 'Hard narrow tyres: digs in'],
          ['120 kg on four 180 cm² patches', 16.3, 'Wider or softer: twice the flotation'],
          ['120 kg on two 180 cm² patches', 32.7, 'Same tyres, two wheels: back to square one'],
          ['80 kg on four 180 cm² patches', 10.9, 'Lighter machine, same tyres'],
          ['A person, one boot', 15.0, 'Roughly, for scale: 60 kg on about 400 cm²']
        ],
        caption: 'Ground pressure for a 120 kg machine under different wheel and tyre choices, '
          + 'computed from p = W / A. Every value here is arithmetic from stated inputs, not a '
          + 'measurement in any field.'
      },
      steps: [
        'Measure or estimate the contact patch of one wheel under load.',
        'Multiply by the number of wheels carrying load to get A_total.',
        'Convert the machine mass to weight in newtons, then divide.',
        'State the result in kPa, and state what you assumed about the patch.'
      ],
      code: null,
      experiment: 'Press a loaded wheel onto a sheet of paper over carbon paper or wet sand '
        + 'and measure the mark. That is the contact patch, and it is usually larger than '
        + 'people guess.',
      expect: ['The measured patch differs from F / p_inflation by a noticeable margin, which '
        + 'is why that formula is a starting point rather than a result.'],
      trouble: [
        ['Ground pressure comes out ten times too large or small',
          'cm² used where m² was needed', '1 cm² = 1e-4 m². A 90 cm² patch is 0.009 m².']
      ],
      safety: [],
      exercises: [
        'A 140 kg machine has four tyres with 150 cm² patches. Compute the ground pressure in '
        + 'kPa and compare it with a person standing on one boot.',
        'A rack holds 12 trays of usable mat area 0.168 m² each. At 70 % utilisation, 4 cm² per '
        + 'plug and 6 hills per metre, how long a row does one load plant?'
      ],
      quiz: [
        { q: 'Why is flotation argued in kPa rather than kilograms?',
          options: ['Because what the soil feels is force per unit area, not total weight',
            'Because tyres are sold by pressure',
            'Because kilograms vary with gravity', 'Because kPa is the SI unit of mass'],
          a: 0,
          why: 'A heavy machine on wide tyres can press less hard than a light one on narrow '
            + 'tyres. The soil responds to pressure.' },
        { q: 'A 120 kg machine on four 90 cm² patches exerts about what pressure?',
          options: ['3.3 kPa', '33 kPa', '330 kPa', '0.33 kPa'],
          a: 1,
          why: 'W = 120 × 9.80665 = 1177 N; A = 4 × 0.009 = 0.036 m²; p = 32.7 kPa.' }
      ],
      summary: 'Ground pressure, not weight, decides flotation, and it is weight over total '
        + 'contact area. The contact patch is load over inflation pressure to a first and crude '
        + 'approximation. Swept width decides whether the machine fits between rows, and tray '
        + 'capacity needs a stated utilisation figure to be honest.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 3, and clause 12.7 for the flooded-field case.'],
      done: ['You can compute a ground pressure from a machine mass and a tyre choice, and say '
        + 'what you assumed about the patch.'],
      calcs: ['arstnr-ground-pressure']
    },
    {
      slug: 'trigonometry', topic: 'Trigonometry', minutes: 30,
      title: 'Slopes, steering angles and the three ratios that cover all of it',
      intro: 'Trigonometry enters this project in three places: the slope a machine can climb, '
        + 'the geometry of steered wheels, and the field of view of the camera. All three are '
        + 'sine, cosine and tangent used carefully.',
      objectives: [
        'Resolve a weight on a slope into components along and normal to the surface.',
        'Compute an Ackermann steering angle from a turn radius and a wheelbase.',
        'Compute the ground footprint of a camera from its field of view and height.'
      ],
      pre: ['Algebra, geometry.'],
      tools: ['A calculator with trigonometric functions'],
      parts: [],
      terms: [
        ['Wheelbase', 'The distance from the front axle to the rear axle. It sets how sharply '
          + 'a steered vehicle can turn for a given steering angle.'],
        ['Field of view', 'The angle a camera sees. With the mounting height it fixes how much '
          + 'ground appears in a frame.']
      ],
      explain: [
        'On a slope of angle θ, a weight W splits into W sin θ down the slope and W cos θ into '
        + 'the surface. The first is what the drive must overcome to climb; the second is what '
        + 'presses the tyres into the ground and therefore what sets the available grip. The '
        + 'two move in opposite directions as the slope steepens, which is why climbing gets '
        + 'hard faster than intuition suggests.',
        'For a steered vehicle, the simplest useful relation is tan δ = L / R, where δ is the '
        + 'steering angle of the equivalent single front wheel, L the wheelbase and R the turn '
        + 'radius measured to the rear axle centre. This is the bicycle model, and level 09 '
        + 'uses it throughout because it is accurate enough at the speeds this machine works '
        + 'at and simple enough to compute on an Arduino.',
        'A camera at height h looking down at angle α with vertical field of view φ sees a '
        + 'strip of ground whose near and far edges are at h / tan(α + φ/2) and h / tan(α − '
        + 'φ/2) from the camera base. The far edge runs to infinity as the lower ray approaches '
        + 'horizontal, which is the geometric reason a forward-looking camera gives poor '
        + 'distance information far away.',
        'A practical warning: calculators work in degrees or radians and the library functions '
        + 'in C and Python work in radians only. Converting at the boundary and never inside a '
        + 'calculation is the habit that prevents the whole class of errors that follows.'
      ],
      formulas: [
        { name: 'Weight on a slope', expr: 'F_along = W sin θ,  F_normal = W cos θ',
          note: 'θ measured from horizontal. At 10°, sin θ = 0.174 and cos θ = 0.985: the '
            + 'climbing force is 17 % of weight while grip has fallen only 1.5 %.' },
        { name: 'Bicycle-model steering angle', expr: 'tan δ = L / R',
          note: 'L the wheelbase, R the turn radius at the rear axle. For L = 0.9 m and '
            + 'R = 3 m, δ = atan(0.3) = 16.7°.' },
        { name: 'Camera ground strip', expr: 'd = h / tan(α ± φ/2)',
          note: 'h the camera height, α the depression angle of the optical axis below '
            + 'horizontal, φ the vertical field of view. Use + for the near edge.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Slope angle, degrees',
        ylabel: 'Fraction of weight',
        series: [
          { name: 'Along the slope: sin θ', pts: [[0, 0], [5, 0.087], [10, 0.174], [15, 0.259],
            [20, 0.342], [25, 0.423], [30, 0.5]] },
          { name: 'Into the surface: cos θ', pts: [[0, 1], [5, 0.996], [10, 0.985], [15, 0.966],
            [20, 0.94], [25, 0.906], [30, 0.866]] }
        ],
        caption: 'How a weight splits on a slope. The climbing demand rises almost linearly '
          + 'while the grip available falls slowly, so the margin closes from both ends. '
          + 'Computed from sin and cos, not measured.'
      },
      steps: [
        'Draw the slope and mark the weight vector straight down.',
        'Resolve into one component along the surface and one perpendicular to it.',
        'Use sin for the along component and cos for the normal one. Check at θ = 0: all the '
        + 'weight should be normal and none along.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['Trigonometric results are nonsense by a factor that looks random',
          'Degrees passed to a function expecting radians',
          'C and Python trigonometric functions take radians. Convert once at the boundary: '
          + 'rad = deg × π / 180.']
      ],
      safety: [],
      exercises: [
        'A 130 kg machine stands on a 12° bund. Find the force along the slope and the normal '
        + 'force.',
        'With a 0.9 m wheelbase, what steering angle gives a 2.5 m turn radius?',
        'A camera 1.2 m up, depressed 30°, with a 48° vertical field of view: where are the '
        + 'near and far edges of the visible strip?'
      ],
      quiz: [
        { q: 'On a 10° slope, what fraction of weight must the drive overcome to climb?',
          options: ['About 98 %', 'About 1.5 %', 'About 17 %', 'About 50 %'],
          a: 2,
          why: 'sin 10° = 0.174, so 17.4 % of the weight acts down the slope.' },
        { q: 'Why does a forward-looking camera give poor distance information far away?',
          options: ['The sensor runs out of pixels',
            'Sunlight interferes at distance',
            'The lens blurs at distance', 'The ground distance grows without bound as the lower ray approaches horizontal, '
            + 'so a pixel covers more and more ground'],
          a: 3,
          why: 'd = h / tan of a shrinking angle grows very fast, so each pixel row maps to a '
            + 'much longer stretch of ground.' }
      ],
      summary: 'Sine and cosine split a weight on a slope, and the climbing demand rises much '
        + 'faster than the grip falls. tan δ = L / R gives the steering angle in the bicycle '
        + 'model. A camera&rsquo;s ground strip follows h / tan, which is why distance far ahead is '
        + 'badly resolved. Convert degrees to radians at the boundary and never inside.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 4, and clause 3.9 for the steering models.'],
      done: ['You can resolve a slope, compute a steering angle and estimate a camera footprint '
        + 'without unit errors.'],
      calcs: ['arstnr-slope', 'arstnr-steering']
    },
    {
      slug: 'coordinate-systems', topic: 'Coordinate systems', minutes: 35,
      title: 'The four frames this machine thinks in, and the errors of mixing them',
      intro: 'A robot holds several ideas of where things are at once, and most beginner '
        + 'navigation bugs are one frame confused with another. Naming them now prevents a '
        + 'large class of trouble in level 09.',
      objectives: [
        'Name the four coordinate frames ARSTNR uses and what each is anchored to.',
        'Transform a point between the body frame and the world frame.',
        'Recognise the symptoms of a frame confusion in navigation behaviour.'
      ],
      pre: ['Trigonometry.'],
      tools: [],
      parts: [],
      terms: [
        ['Body frame', 'Axes fixed to the machine: x forward, y left, z up. Everything a '
          + 'sensor on the machine measures starts here.'],
        ['World frame', 'Axes fixed to the field, with an origin the machine chose at start-up. '
          + 'Routes and waypoints live here.'],
        ['Pose', 'Position and orientation together. In the plane that is x, y and heading θ.']
      ],
      explain: [
        'The four frames are: the sensor frame, anchored to each sensor; the body frame, '
        + 'anchored to the machine, conventionally x forward, y left and z up; the world or '
        + 'field frame, anchored to a fixed point the machine chose when it started; and the '
        + 'geographic frame, latitude and longitude, which is what GNSS reports.',
        'Transforming between body and world in the plane needs one rotation and one '
        + 'translation. A point at (x_b, y_b) in the body frame, when the machine is at (x_w, '
        + 'y_w) with heading θ, sits at x = x_w + x_b cos θ − y_b sin θ and y = y_w + x_b sin θ '
        + '+ y_b cos θ. Those two lines are the whole of planar frame transformation and they '
        + 'appear in the navigation code in level 09 almost unchanged.',
        'The geographic frame is the awkward one because its units are degrees of arc, not '
        + 'metres, and the conversion is different for latitude and longitude. A degree of '
        + 'latitude is close to 111 km everywhere, varying only from 110.57 km at the equator '
        + 'to 111.69 km at the pole; a degree of longitude is 111.32 km at the equator and '
        + 'shrinks with the cosine of the latitude, so at 14&deg; N it is 108.0 km. Level 09 '
        + 'converts '
        + 'GNSS fixes into a local metric frame at the start of a run for exactly this reason.',
        'Frame confusion has recognisable symptoms. A machine that drives at right angles to '
        + 'where it should has swapped x and y. One that mirrors its turns has a sign error in '
        + 'y or in heading. One that works near the origin and worsens with distance is '
        + 'applying a rotation that should have been a rotation plus a translation. Knowing '
        + 'these three saves hours in level 09.'
      ],
      formulas: [
        { name: 'Body to world, planar', expr:
            'x = x_w + x_b cos θ − y_b sin θ;  y = y_w + x_b sin θ + y_b cos θ',
          note: 'θ is the machine heading measured from the world x axis, positive '
            + 'anticlockwise. Setting θ = 0 should return the point unchanged but offset, '
            + 'which is the check to run first.' },
        { name: 'Degrees to metres, locally', expr:
            'Δnorth ≈ 111320 × Δlat;  Δeast ≈ 111320 × cos(lat) × Δlon',
          note: 'Both in metres for degrees of arc. Good for a field-sized area; it is a local '
            + 'flat-earth approximation and is stated as one.' }
      ],
      fig: {
        k: 'tree',
        root: 'Where is that seedling?',
        children: [
          ['Sensor frame', ['Anchored to the camera', 'Pixels, then metres after calibration',
            'Level 08 turns one into the other']],
          ['Body frame', ['x forward, y left, z up', 'Anchored to the machine',
            'Where obstacle distances live']],
          ['World frame', ['Origin chosen at start-up', 'Metres',
            'Where routes and waypoints live']],
          ['Geographic frame', ['Latitude and longitude', 'Degrees of arc, not metres',
            'What GNSS reports; converted on arrival']]
        ],
        caption: 'The four frames, from the sensor outwards. Every navigation bug worth the '
          + 'name is a quantity used in the wrong one of these.'
      },
      steps: [
        'Write down which frame every quantity in a calculation is in, before computing.',
        'Transform everything into one frame.',
        'Check the transformation at θ = 0 and at the origin, where the answer is obvious.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['The machine drives at right angles to the intended direction',
          'x and y swapped between frames', 'Check the axis convention at every boundary. '
          + 'This academy uses x forward, y left, z up throughout.'],
        ['Turns are mirrored', 'A sign error in y or in heading',
          'Confirm that positive heading is anticlockwise and that y is left, not right.'],
        ['Accuracy is fine near the start and degrades with distance',
          'A rotation applied without the matching translation',
          'The transformation is rotate then translate. Test a point far from the origin.']
      ],
      safety: [],
      exercises: [
        'An obstacle is 1.5 m ahead and 0.4 m left of the machine, which is at (10, 5) with '
        + 'heading 30°. Where is it in the world frame?',
        'At latitude 14°, how many metres is 0.0001° of longitude? And of latitude?'
      ],
      quiz: [
        { q: 'A machine drives at right angles to where it should. What is the likeliest cause?',
          options: ['x and y swapped between frames', 'The GNSS has no fix',
            'The battery is low', 'A motor is wired backwards'],
          a: 0,
          why: 'A 90° error is the signature of swapped axes, and it is consistent rather than '
            + 'drifting.' },
        { q: 'Why is a degree of longitude not a fixed distance?',
          options: ['Because the earth is not round',
            'Because meridians converge, so it scales with the cosine of the latitude',
            'Because GNSS is imprecise', 'Because time zones interfere'],
          a: 1,
          why: 'Lines of longitude meet at the poles, so the east-west distance per degree '
            + 'shrinks as cos(latitude).' }
      ],
      summary: 'Sensor, body, world and geographic frames. Planar transformation is one '
        + 'rotation and one translation, two lines of arithmetic. GNSS arrives in degrees and '
        + 'is converted to a local metric frame on arrival. Right-angle errors mean swapped '
        + 'axes, mirrored turns mean a sign error, distance-dependent errors mean a missing '
        + 'translation.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 5, and clause 3.9 topics 2 to 4.'],
      done: ['You can transform a point between body and world frames and diagnose the three '
        + 'classic frame errors from the behaviour they cause.']
    },
    {
      slug: 'vectors', topic: 'Vectors', minutes: 30,
      title: 'Adding forces and velocities without losing the direction',
      intro: 'A force has a direction and so does a velocity, and adding them as if they were '
        + 'plain numbers is the error this lesson exists to prevent.',
      objectives: [
        'Add and subtract vectors by components.',
        'Convert between magnitude-and-angle and component form.',
        'Apply vector addition to the tractive and resistive forces on the machine.'
      ],
      pre: ['Trigonometry, coordinate systems.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Vector', 'A quantity with both magnitude and direction. Force, velocity and '
          + 'acceleration are vectors; mass, energy and time are not.'],
        ['Resultant', 'The single vector that has the same effect as several added together.']
      ],
      explain: [
        'Work in components and vectors stop being difficult. A vector of magnitude F at angle '
        + 'θ has components F cos θ along x and F sin θ along y. Add vectors by adding their '
        + 'components separately; convert back with magnitude = √(x² + y²) and angle = '
        + 'atan2(y, x). Use atan2 rather than atan, because atan cannot tell the difference '
        + 'between opposite quadrants and will silently point the answer backwards.',
        'The project case that matters is the force balance on a driving machine. Tractive '
        + 'force acts forwards at the contact patches; rolling resistance acts backwards; on a '
        + 'slope, gravity contributes a component down the slope; and in a flooded field the '
        + 'water and mud add a resistance that rises with speed. The machine accelerates on '
        + 'what is left over, which is Newton&rsquo;s second law applied to the resultant.',
        'The common mistake is adding magnitudes. If a side force of 200 N acts while a forward '
        + 'force of 400 N drives, the resultant is not 600 N but √(400² + 200²) = 447 N at 26.6° '
        + 'from the forward direction, and the 26.6° is what pushes the machine off its row.',
        'Velocities add the same way, which matters when the machine is crabbing: a vehicle '
        + 'pointing one way and moving another has a velocity vector that differs from its '
        + 'heading, and the angle between them is the slip angle. In a puddled field it is not '
        + 'small, and level 09 treats it as a measurable quantity rather than an error.'
      ],
      formulas: [
        { name: 'Components', expr: 'F_x = F cos θ,  F_y = F sin θ',
          note: 'θ measured anticlockwise from the x axis.' },
        { name: 'Resultant', expr: '|F| = √(F_x² + F_y²),  θ = atan2(F_y, F_x)',
          note: 'atan2 takes both components and gets the quadrant right. atan takes the ratio '
            + 'and cannot.' },
        { name: 'Net force on the machine', expr:
            'F_net = F_traction − F_rolling − W sin θ_slope − F_mud',
          note: 'All along the direction of travel. F_net = m a gives the acceleration left '
            + 'over.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Forward force component, N',
        ylabel: 'Side force component, N',
        series: [
          { name: 'Resultant 447 N at 26.6°', pts: [[0, 0], [400, 200]] },
          { name: 'Forward 400 N', pts: [[0, 0], [400, 0]] },
          { name: 'Side 200 N, drawn from the tip', pts: [[400, 0], [400, 200]] }
        ],
        caption: 'Adding a 400 N forward force and a 200 N side force. The resultant is 447 N, '
          + 'not 600 N, and it points 26.6° off the intended direction. Computed, not measured.'
      },
      steps: [
        'Resolve every force into x and y components in one chosen frame.',
        'Add the components separately.',
        'Convert back to magnitude and angle with atan2.',
        'Check: the resultant must be no larger than the sum of the magnitudes and no smaller '
        + 'than their difference.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['A resultant points the opposite way from the obvious answer',
          'atan used instead of atan2', 'atan(y/x) loses the sign information of the two '
          + 'components separately. Every language this academy uses has atan2.']
      ],
      safety: [],
      exercises: [
        'A machine is driven forward at 500 N while a cross-slope pushes it sideways at 150 N. '
        + 'Find the resultant magnitude and angle.',
        'A machine heads at 0° and moves at 5° to the left of its heading at 0.4 m/s. What are '
        + 'the components of its velocity, and what is this angle called?'
      ],
      quiz: [
        { q: 'A 400 N forward force and a 200 N side force give what resultant?',
          options: ['346 N at 30°', '600 N forward', '447 N at 26.6° off forward',
            '200 N sideways'],
          a: 2,
          why: '√(400² + 200²) = 447 N and atan2(200, 400) = 26.6°. Magnitudes do not add '
            + 'unless the directions are the same.' },
        { q: 'Why use atan2 rather than atan?',
          options: ['It returns degrees', 'It handles division by zero only',
            'It is faster', 'It uses both components so it gets the quadrant right'],
          a: 3,
          why: 'atan sees only the ratio, so it cannot distinguish a vector from the one '
            + 'pointing exactly opposite.' }
      ],
      summary: 'Resolve into components, add the components, convert back with atan2. The force '
        + 'balance on the machine is traction minus rolling resistance, slope and mud, and what '
        + 'is left accelerates it. A side force does not add to a forward one; it turns the '
        + 'resultant, which is what pushes a machine off its row.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 6.'],
      done: ['You can add forces by components and explain why the resultant of 400 and 200 is '
        + 'not 600.']
    },
    {
      slug: 'linear-motion', topic: 'Linear motion', minutes: 30,
      title: 'Speed, acceleration and stopping distance, which is the one that matters',
      intro: 'Of all the motion arithmetic, the number with a safety consequence is stopping '
        + 'distance, so this lesson builds towards it.',
      objectives: [
        'Apply the constant-acceleration relations to the machine.',
        'Compute stopping distance from speed, deceleration and reaction time.',
        'Explain why stopping distance is the quantity that sets the sensing range.'
      ],
      pre: ['Algebra, vectors.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Reaction time', 'The delay between a sensor seeing something and the brakes or motors '
          + 'acting on it. On ARSTNR it is sensing, processing, message and actuation combined.'],
        ['Stopping distance', 'Reaction distance plus braking distance. The number that decides '
          + 'how far ahead the machine must be able to see.']
      ],
      explain: [
        'For constant acceleration the three relations are v = u + a t, s = u t + ½ a t², and '
        + 'v² = u² + 2 a s. The third is the useful one here because it has no time in it: it '
        + 'turns a speed and a deceleration straight into a distance.',
        'Stopping distance is two parts. During the reaction time the machine travels at full '
        + 'speed: s_react = v t_react. Then it decelerates: s_brake = v² / (2 a). The total is '
        + 'the sum, and on a slow machine the reaction part is a surprisingly large share.',
        'Put ARSTNR numbers in. At 0.4 m/s with a total reaction time of 0.3 s and a '
        + 'deceleration of 1.0 m/s², the reaction distance is 0.12 m and the braking distance '
        + 'is 0.08 m, giving 0.20 m. That is comfortably within the range of the ultrasonic '
        + 'sensors, which is the point: the sensing range has to exceed the stopping distance '
        + 'with margin, or the machine cannot stop for what it detects.',
        'The margin matters because every term degrades. On wet mud the achievable deceleration '
        + 'falls; if the Raspberry Pi is loaded the reaction time grows; a heavier machine '
        + 'carries more momentum. Level 15 asks you to measure the real stopping distance '
        + 'rather than to trust this arithmetic, and that measurement is an acceptance test, '
        + 'not a formality.'
      ],
      formulas: [
        { name: 'Constant acceleration', expr: 'v = u + a t;  s = u t + ½ a t²;  v² = u² + 2 a s',
          note: 'The third eliminates time, which is why it is the one used for stopping '
            + 'distance.' },
        { name: 'Stopping distance', expr: 's_stop = v t_react + v² / (2 a)',
          note: 'v the speed, t_react the total latency from sensing to actuation, a the '
            + 'achievable deceleration. All three degrade in the field.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Speed, m/s',
        ylabel: 'Stopping distance, m',
        series: [
          { name: 'Dry: a = 1.0 m/s², t = 0.3 s', pts: [[0.2, 0.08], [0.4, 0.20], [0.6, 0.36],
            [0.8, 0.56], [1.0, 0.80]] },
          { name: 'Wet mud: a = 0.4 m/s², t = 0.5 s', pts: [[0.2, 0.15], [0.4, 0.40],
            [0.6, 0.75], [0.8, 1.20], [1.0, 1.75]] }
        ],
        caption: 'Stopping distance against speed for two conditions, from '
          + 's = v t + v² / (2 a). The quadratic term is what makes speed expensive. These are '
          + 'computed values with assumed deceleration figures; level 15 measures the real ones.'
      },
      steps: [
        'Measure or estimate the total latency from sensor event to motor response.',
        'Measure the achievable deceleration on the surface you will work on.',
        'Compute the stopping distance at your working speed.',
        'Check it against the usable range of the obstacle sensors, with margin.'
      ],
      code: null,
      experiment: 'With the machine on a safe surface and a person at the stop control, drive '
        + 'at the working speed and stop, measuring the distance from command to rest. Repeat '
        + 'five times and take the worst.',
      expect: ['The measured distance exceeds the calculated one, because the calculation '
        + 'assumes the deceleration is reached instantly.'],
      trouble: [
        ['The machine detects an obstacle and still touches it',
          'Stopping distance exceeds the detection range, or the latency is larger than assumed',
          'Measure the latency end to end, not just the sensor. Reduce speed: the braking term '
          + 'falls with the square.']
      ],
      safety: [
        'Stopping distance is a safety number, not an exercise. Clause 14.4 requires fail-safe '
        + 'stopping, and level 15 tests it. Never set a working speed whose stopping distance '
        + 'is not comfortably inside the sensing range on the worst surface you will meet.'
      ],
      exercises: [
        'At 0.6 m/s with 0.4 s latency and 0.8 m/s² deceleration, what is the stopping '
        + 'distance? Does a 1 m ultrasonic range cover it?',
        'Show that halving the speed reduces the braking component to a quarter but the '
        + 'reaction component only to a half.'
      ],
      quiz: [
        { q: 'Which term in the stopping distance grows with the square of speed?',
          options: ['The braking distance', 'Both', 'Neither', 'The reaction distance'],
          a: 0,
          why: 's_brake = v² / (2 a). The reaction distance is linear in v.' },
        { q: 'Why must the obstacle sensing range exceed the stopping distance?',
          options: ['To improve accuracy', 'So that the machine can stop before reaching what '
            + 'it has just detected', 'To save battery', 'To satisfy the camera calibration'],
          a: 1,
          why: 'Detecting something you cannot stop for is not detection in any useful sense.' }
      ],
      summary: 'v² = u² + 2 a s is the relation that matters, because stopping distance is '
        + 'reaction distance plus v² / (2 a). Every term gets worse in the field, the sensing '
        + 'range must exceed the result with margin, and level 15 measures rather than assumes '
        + 'it.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topics 7, and clause 14.4 on fail-safe stopping.'],
      done: ['You can compute a stopping distance and say whether a given sensor range covers '
        + 'it.'],
      calcs: ['arstnr-stopping']
    },
    {
      slug: 'angular-motion', topic: 'Angular motion', minutes: 30,
      title: 'Rotation, and the conversion that connects a motor to the ground',
      intro: 'Everything that drives this machine rotates, and everything it does happens in a '
        + 'straight line. The conversion between the two is the most used piece of arithmetic '
        + 'in the project.',
      objectives: [
        'Convert between rev/min, rad/s and linear speed at a radius.',
        'Apply a gear ratio to speed and to torque in the right directions.',
        'Compute the encoder counts per metre for the machine.'
      ],
      pre: ['Algebra, linear motion.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Angular velocity', 'Rate of rotation, in radians per second. ω = 2 π n / 60 for n in '
          + 'rev/min.'],
        ['Gear ratio', 'Input turns per output turn. A ratio greater than one reduces speed and '
          + 'multiplies torque, less the losses.'],
        ['Counts per metre', 'How many encoder counts the machine produces per metre travelled. '
          + 'The number odometry is built on.']
      ],
      explain: [
        'The three quantities are angular position in radians, angular velocity ω in rad/s and '
        + 'angular acceleration in rad/s². The bridge to linear motion is v = ω r and a = α r, '
        + 'with r the wheel radius in metres. Radians exist precisely so that these are true '
        + 'without a conversion factor, which is why rev/min must be converted before use.',
        'A gearbox trades speed for torque. With a reduction ratio N, the output speed is the '
        + 'input speed divided by N and the output torque is the input torque multiplied by N '
        + 'and by the efficiency. Treating efficiency as 1 is the optimistic error; a spur '
        + 'reduction might be 0.9 per stage, a worm drive far less, and level 03 goes into it.',
        'Encoder counts per metre is the number that makes odometry work. If an encoder gives '
        + 'C counts per motor revolution, the gearbox reduces by N, and the wheel radius is r, '
        + 'then one wheel revolution is C × N counts and covers 2 π r metres, so counts per '
        + 'metre is C N / (2 π r).',
        'A worked case for a plausible ARSTNR drive: a quadrature encoder giving 12 counts per '
        + 'motor revolution counted on all four edges gives 48; a 30:1 gearbox; a 110 mm wheel '
        + 'radius. Counts per wheel revolution is 48 × 30 = 1440, the wheel covers 2 π × 0.110 '
        + '= 0.6912 m, so there are 2083 counts per metre, or 0.48 mm per count. That '
        + 'resolution is far finer than the wheel slip, which is the honest point: odometry '
        + 'resolution has never been the limit on this machine; the ground is.'
      ],
      formulas: [
        { name: 'rev/min to rad/s', expr: 'ω = 2 π n / 60',
          note: 'n in rev/min. 60 rev/min is exactly 2 π rad/s, which is a useful check.' },
        { name: 'Gear reduction', expr: 'ω_out = ω_in / N;  τ_out = τ_in × N × η',
          note: 'N the reduction ratio, η the efficiency. Taking η = 1 overstates the torque '
            + 'you will get.' },
        { name: 'Encoder counts per metre', expr: 'k = C N / (2 π r)',
          note: 'C counts per motor revolution after edge counting, N the reduction, r the '
            + 'wheel radius in metres.' }
      ],
      fig: {
        k: 'chain',
        nodes: ['Motor: 3000 rev/min, 0.1 N·m', 'Encoder: 48 counts per motor rev',
          'Gearbox 30:1 at 90 %', 'Wheel: 100 rev/min, 2.7 N·m, r = 0.11 m',
          'Ground: 1.15 m/s, 24.5 N tractive'],
        caption: 'One drive corner, from motor to ground, with the numbers carried through. '
          + 'Speed divides by the ratio, torque multiplies by it and by the efficiency. '
          + 'Arithmetic from stated inputs; no motor was measured.'
      },
      steps: [
        'Convert motor speed to rad/s.',
        'Divide by the gear ratio for wheel angular speed.',
        'Multiply by the wheel radius for ground speed.',
        'For torque, go the other way: multiply by the ratio and the efficiency, then divide '
        + 'by the radius for tractive force.'
      ],
      code: null,
      experiment: 'Mark a wheel, roll the machine ten metres by hand, and count the encoder '
        + 'counts. Divide: that is your real counts per metre, and it will differ from the '
        + 'calculated one because the loaded rolling radius is not the unloaded one.',
      expect: ['The measured counts per metre differ from the calculated value by a per cent '
        + 'or more, because a loaded tyre deflects and its effective radius is smaller.'],
      trouble: [
        ['Odometry reports a consistent percentage error',
          'The rolling radius under load differs from the measured radius',
          'Calibrate by driving a measured distance rather than computing from the radius. '
          + 'Level 07 makes this a procedure.']
      ],
      safety: [],
      exercises: [
        'A motor runs at 2400 rev/min through a 25:1 gearbox to a 0.09 m wheel. Find the ground '
        + 'speed.',
        'The same drive has 500 counts per motor revolution. Find counts per metre and the '
        + 'distance per count.'
      ],
      quiz: [
        { q: 'A gearbox with ratio 30:1 does what to speed and torque?',
          options: ['Multiplies speed by 30, divides torque', 'Multiplies both by 30', 'Divides speed by 30, multiplies torque by 30 '
            + 'less losses', 'Divides both by 30'],
          a: 2,
          why: 'Power is conserved less the losses, so what you gain in torque you lose in '
            + 'speed, and the efficiency takes a further cut.' },
        { q: 'Why is odometry resolution not the limiting factor on this machine?',
          options: ['Because the Arduino counts fast enough',
            'Because GNSS corrects it',
            'Because encoders are very accurate', 'Because wheel slip in the field is far larger than the sub-millimetre resolution'],
          a: 3,
          why: 'Half a millimetre per count is far finer than the error slip introduces, so '
            + 'the ground, not the sensor, sets the accuracy.' }
      ],
      summary: 'ω = 2 π n / 60, v = ω r, and a gearbox divides speed while multiplying torque '
        + 'by the ratio and the efficiency. Counts per metre is C N / (2 π r), and it should be '
        + 'calibrated by rolling a measured distance rather than computed, because a loaded '
        + 'tyre is smaller than a free one.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 8, and clause 3.7 topic 8 for encoders.'],
      done: ['You can take a motor specification and a gearbox and produce ground speed, '
        + 'tractive force and counts per metre.'],
      calcs: ['arstnr-drivetrain', 'arstnr-encoder']
    },
    {
      slug: 'force', topic: 'Force', minutes: 30,
      title: 'The forces on a machine in a flooded field, and which one dominates',
      intro: 'Sizing a drive starts with knowing what it has to push against. In a paddy the '
        + 'answer is not what road-vehicle intuition suggests.',
      objectives: [
        'List the forces resisting the machine and estimate each.',
        'Explain why rolling resistance dominates in puddled soil.',
        'Compute the total tractive force required at a stated speed and slope.'
      ],
      pre: ['Vectors, linear motion.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Rolling resistance coefficient', 'The fraction of normal load that opposes motion as '
          + 'a wheel rolls. A few per cent on a road; tens of per cent in puddled soil.'],
        ['Tractive force', 'The forward force the wheels can deliver at the ground, limited by '
          + 'either the motor torque or the available grip, whichever is smaller.']
      ],
      explain: [
        'Four forces resist a slow field machine: rolling resistance, the slope component, '
        + 'acceleration, and whatever the implement demands. Aerodynamic drag, which dominates '
        + 'road-vehicle thinking, is negligible here: at 0.4 m/s it is a fraction of a newton '
        + 'and can honestly be ignored, which is itself worth saying rather than quietly '
        + 'omitting.',
        'Rolling resistance is the dominant term and it is far larger than road intuition '
        + 'allows. On tarmac a pneumatic tyre has a coefficient of roughly 0.01 to 0.02. On '
        + 'soft wet soil, published agricultural figures run to 0.15 to 0.30 and higher, '
        + 'because the wheel is continuously making a rut and the energy to form it has to come '
        + 'from somewhere. A machine that needs 20 N to roll on concrete can need 300 N in a '
        + 'paddy, and a drive sized on the first number will not move.',
        'The slope term is W sin θ from the trigonometry lesson. Bunds and field entries are '
        + 'where it bites: a 15° ramp out of a plot adds a quarter of the machine weight to the '
        + 'demand, and that is usually the sizing case rather than the flat row.',
        'The acceleration term is m a, and for a machine that accelerates to 0.4 m/s in two '
        + 'seconds it is small, about 0.2 m/s² times the mass. The implement term is the '
        + 'planting mechanism pushing into mud, which is modest but not zero. Add them, apply a '
        + 'margin, and that is the tractive force the drive must deliver; level 03 turns it '
        + 'into a motor and gearbox choice.'
      ],
      formulas: [
        { name: 'Total tractive demand', expr:
            'F = C_rr W cos θ + W sin θ + m a + F_implement',
          note: 'C_rr the rolling resistance coefficient, W the weight in N, θ the slope. '
            + 'Every term in newtons.' },
        { name: 'Grip limit', expr: 'F_max = μ W cos θ',
          note: 'The most the ground will accept whatever the motor can produce. μ on wet '
            + 'puddled soil is low, and when F exceeds this the wheels slip rather than drive.' }
      ],
      fig: {
        k: 'bars',
        unit: 'N',
        rows: [
          ['Rolling resistance, concrete, C_rr = 0.015', 17.7, 'Road intuition'],
          ['Rolling resistance, firm soil, C_rr = 0.08', 94.1, 'A dry bund'],
          ['Rolling resistance, puddled soil, C_rr = 0.25', 294.2, 'The design case'],
          ['Slope term on a 15° bund', 304.7, 'W sin 15° for the same machine'],
          ['Acceleration to 0.4 m/s in 2 s', 24.0, 'm a, with a = 0.2 m/s²'],
          ['Aerodynamic drag at 0.4 m/s', 0.1, 'Negligible, and said so rather than omitted']
        ],
        caption: 'Resistive forces on a 120 kg machine, computed from the formula above with '
          + 'the stated coefficients. Rolling resistance in puddled soil and the bund slope are '
          + 'the two that size the drive; drag is nothing. The C_rr values are published ranges '
          + 'for soft ground, not measurements from any field.'
      },
      steps: [
        'Fix the machine mass, including trays and seedlings at full load.',
        'Choose a rolling resistance coefficient for the worst ground, and say where it came '
        + 'from.',
        'Add the slope term for the steepest ramp the machine must climb.',
        'Add acceleration and implement terms, then a margin, and carry the total into level 03.'
      ],
      code: null,
      experiment: 'Pull the unpowered machine with a spring balance along the ground it will '
        + 'work on, at a steady walk. The reading divided by the weight is the real rolling '
        + 'resistance coefficient for that surface.',
      expect: ['The measured coefficient on wet worked soil is several times the value for the '
        + 'same tyres on a hard surface.'],
      trouble: [
        ['The machine moves on concrete and stalls in the field',
          'The drive was sized with a road rolling resistance coefficient',
          'Re-size using a measured coefficient from the actual ground, and check the grip '
          + 'limit as well as the torque limit.']
      ],
      safety: [],
      exercises: [
        'A 150 kg loaded machine on puddled soil with C_rr = 0.22 climbing a 10° bund at 0.2 '
        + 'm/s²: compute the total tractive demand.',
        'If μ on that soil is 0.45, is the demand within the grip limit?'
      ],
      quiz: [
        { q: 'Which force dominates for a slow machine in a flooded field?',
          options: ['Rolling resistance', 'Acceleration', 'The implement', 'Aerodynamic drag'],
          a: 0,
          why: 'A coefficient of 0.2 to 0.3 against a few per cent on a road makes rolling '
            + 'resistance an order of magnitude larger than the other terms at this speed.' },
        { q: 'What does the grip limit μ W cos θ tell you?',
          options: ['How much torque the motor can make',
            'The most forward force the ground will accept before the wheels slip',
            'The stopping distance', 'The gear ratio needed'],
          a: 1,
          why: 'Beyond it the wheels spin: more motor torque produces slip, not motion.' }
      ],
      summary: 'Rolling resistance in puddled soil, an order of magnitude worse than on a road, '
        + 'plus the slope term on bunds, sizes the drive. Acceleration is small and drag is '
        + 'nothing. Whatever the motor can make, the ground sets a grip limit, and exceeding it '
        + 'produces slip rather than motion.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topics 9, clause 3.11 topics 15 and 16 on soil and mud '
        + 'resistance.'],
      done: ['You can produce a tractive force requirement for stated ground, slope and load, '
        + 'with every coefficient attributed.'],
      calcs: ['arstnr-traction']
    },
    {
      slug: 'torque', topic: 'Torque', minutes: 30,
      title: 'From tractive force to the motor you have to buy',
      intro: 'The previous lesson produced a force at the ground. This one turns it into a '
        + 'torque at a motor shaft, which is what a catalogue sells.',
      objectives: [
        'Convert a required tractive force into a wheel torque and then a motor torque.',
        'Apply the gear ratio and efficiency in the correct direction.',
        'Distinguish continuous torque from stall torque and size on the right one.'
      ],
      pre: ['Angular motion, force.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Stall torque', 'The torque a motor produces at zero speed and maximum current. It '
          + 'cannot be sustained and is not a sizing figure.'],
        ['Continuous torque', 'The torque a motor can hold indefinitely without overheating. '
          + 'This is what a drive is sized on.']
      ],
      explain: [
        'Torque at the wheel is the tractive force times the wheel radius: τ_wheel = F r. For '
        + 'the 294 N rolling resistance of the previous lesson on a 0.11 m wheel, that is 32.4 '
        + 'N·m at the wheel, shared between four driven wheels, so 8.1 N·m each if the load '
        + 'shares evenly, which it does not always do.',
        'Back through the gearbox: τ_motor = τ_wheel / (N η). With N = 30 and η = 0.9, 8.1 N·m '
        + 'at the wheel needs 0.30 N·m at the motor. The efficiency divides here, which is the '
        + 'direction people get wrong: losses mean you need more motor torque, not less.',
        'The sizing trap is stall torque. A catalogue headline of 0.5 N·m stall looks '
        + 'comfortable against a 0.30 N·m requirement, but stall torque is produced at zero '
        + 'speed and maximum current, and a motor held there overheats in seconds. The figure '
        + 'to size on is the continuous or rated torque, often a quarter to a third of stall, '
        + 'and a motor whose rated torque is 0.15 N·m will not do this job however impressive '
        + 'its stall figure.',
        'The last check is the one beginners skip: the torque must be available at the speed '
        + 'you want. A DC motor&rsquo;s torque falls as speed rises, roughly linearly between stall '
        + 'and no-load. Sizing on torque alone can produce a drive that delivers the force at a '
        + 'crawl and nothing like the intended speed. The honest method is to pick the '
        + 'operating point on the motor&rsquo;s own torque-speed curve and check both axes.'
      ],
      formulas: [
        { name: 'Wheel torque from tractive force', expr: 'τ_wheel = F r',
          note: 'Per wheel, so divide the total F by the number of driven wheels first.' },
        { name: 'Motor torque through a reduction', expr: 'τ_motor = τ_wheel / (N η)',
          note: 'Losses increase the motor torque required. η = 0.9 per spur stage is a '
            + 'reasonable starting assumption and should be checked against the data sheet.' },
        { name: 'DC motor torque-speed line', expr: 'τ ≈ τ_stall (1 − ω / ω_noload)',
          note: 'An idealisation that ignores saturation and temperature; good enough to pick '
            + 'an operating point, not good enough to claim performance.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Motor speed, fraction of no-load',
        ylabel: 'Torque, fraction of stall',
        series: [
          { name: 'Idealised torque-speed line', pts: [[0, 1], [0.25, 0.75], [0.5, 0.5],
            [0.75, 0.25], [1, 0]] },
          { name: 'Continuous rating, about 0.3 of stall', pts: [[0, 0.3], [1, 0.3]] }
        ],
        caption: 'The idealised DC motor torque-speed line, with a continuous rating drawn '
          + 'across it. The usable operating region is below both lines, and sizing on stall '
          + 'torque puts the design in a region the motor cannot hold.'
      },
      steps: [
        'Divide the total tractive demand by the number of driven wheels.',
        'Multiply by the wheel radius for wheel torque.',
        'Divide by the gear ratio and the efficiency for motor torque.',
        'Compare with the motor&rsquo;s continuous rating, not its stall torque.',
        'Check that the required speed is reachable at that torque on the torque-speed curve.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['The motor is hot after a few minutes and the machine slows',
          'Sized on stall torque, so it is running far above its continuous rating',
          'Re-size on continuous torque, or increase the gear ratio so the motor works at a '
          + 'lower torque and higher speed.']
      ],
      safety: [
        'A stalled motor is a heater. Level 04 covers the current limit and thermal protection '
        + 'that must be present before any drive is run against a load it might not move.'
      ],
      exercises: [
        'A machine needs 240 N total tractive force on four 0.1 m wheels through 25:1 gearboxes '
        + 'at 88 % efficiency. What continuous motor torque is required per corner?',
        'A motor is rated 0.6 N·m stall and 0.18 N·m continuous. Is it suitable for the above?'
      ],
      quiz: [
        { q: 'Which torque figure should a drive be sized on?',
          options: ['No-load torque', 'Stall torque', 'Continuous or rated torque',
            'Peak torque'],
          a: 2,
          why: 'Stall torque is available only at zero speed and maximum current, and a motor '
            + 'held there overheats.' },
        { q: 'Gearbox efficiency appears where in τ_motor = τ_wheel / (N η)?',
          options: ['It has no effect on torque',
            'It only affects speed',
            'It reduces the required motor torque', 'It increases the required motor torque, because losses must be made up'],
          a: 3,
          why: 'Dividing by a number less than one makes the requirement larger. Losses cost '
            + 'you torque.' }
      ],
      summary: 'τ_wheel = F r per driven wheel; τ_motor = τ_wheel / (N η), with the efficiency '
        + 'increasing the requirement. Size on continuous torque, never stall, and check that '
        + 'the torque is available at the speed you need on the motor&rsquo;s own curve.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 10, and clause 3.2 practical "Calculate motor '
        + 'torque".'],
      done: ['You can go from a tractive force requirement to a defensible motor and gearbox '
        + 'choice.'],
      calcs: ['arstnr-drivetrain']
    },
    {
      slug: 'power', topic: 'Power', minutes: 30,
      title: 'Mechanical power, electrical power, and the gap between them',
      intro: 'Power is where the mechanical and electrical halves of the machine meet, and the '
        + 'efficiency between them is what the battery has to pay for.',
      objectives: [
        'Compute mechanical power from torque and speed, and from force and speed.',
        'Compute electrical power and relate the two through efficiency.',
        'Estimate the total electrical demand of the ARSTNR drive.'
      ],
      pre: ['Torque, angular motion.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Efficiency', 'Useful power out divided by power in. Always less than one, and it '
          + 'multiplies along a chain.'],
        ['Duty cycle', 'The fraction of time a load is actually drawing power. It is what makes '
          + 'an average demand much smaller than a peak one.']
      ],
      explain: [
        'Mechanical power has two equivalent forms: P = τ ω for rotation and P = F v for linear '
        + 'motion. They agree, because τ ω = F r × v / r. Use whichever matches the numbers you '
        + 'have.',
        'Electrical power is P = V I. The two are joined by efficiency: the electrical power '
        + 'drawn is the mechanical power delivered divided by the efficiency of everything '
        + 'between, which is motor, driver and gearbox multiplied together. A motor at 0.75, a '
        + 'driver at 0.95 and a gearbox at 0.90 give a chain efficiency of 0.64, so delivering '
        + '100 W at the wheels draws about 156 W from the battery, and the missing 56 W becomes '
        + 'heat.',
        'For the ARSTNR case: 294 N of rolling resistance at 0.4 m/s is 118 W of mechanical '
        + 'power at the ground. Through a 0.64 chain that is 184 W electrical. Add the '
        + 'Raspberry Pi at perhaps 8 W, the Arduino and sensors at a few watts, the camera, and '
        + 'the planting actuator, which is intermittent, and the continuous demand is somewhere '
        + 'around 200 to 220 W. That figure is arithmetic from assumed coefficients and '
        + 'efficiencies, and it is a starting point for level 04, not a measurement.',
        'Duty cycle is what keeps the battery sane. The drive runs continuously along a row; '
        + 'the planting actuator runs for a fraction of each cycle; the camera and Pi run '
        + 'constantly. An energy estimate multiplies each load by its duty cycle before adding, '
        + 'and a peak estimate adds the worst case together, because the battery and wiring '
        + 'must survive the peak even though the energy is set by the average.'
      ],
      formulas: [
        { name: 'Mechanical power', expr: 'P = τ ω = F v',
          note: 'τ in N·m with ω in rad/s, or F in N with v in m/s. Both give watts.' },
        { name: 'Electrical power', expr: 'P = V I',
          note: 'Watts from volts and amperes.' },
        { name: 'Through the chain', expr: 'P_electrical = P_mechanical / (η_motor η_driver η_gear)',
          note: 'Efficiencies multiply. Three plausible figures of 0.75, 0.95 and 0.90 give '
            + '0.64 overall, so a third of the energy becomes heat.' }
      ],
      fig: {
        k: 'chain',
        nodes: ['Battery: 184 W electrical', 'Driver at 95 %: 175 W',
          'Motor at 75 %: 131 W mechanical', 'Gearbox at 90 %: 118 W',
          'Ground: 294 N at 0.4 m/s'],
        caption: 'Power from battery to ground for the rolling-resistance case of the force '
          + 'lesson. A third is lost on the way, and all of it leaves as heat inside the '
          + 'machine. Computed from assumed efficiencies, not measured on hardware.'
      },
      steps: [
        'Compute mechanical power at the ground as F v.',
        'Multiply the efficiencies of gearbox, motor and driver together.',
        'Divide to get electrical power.',
        'Add the electronics loads, each with its duty cycle, for the average demand.',
        'Add the worst-case loads without duty cycles for the peak the wiring must take.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['The battery runs down far faster than the calculation predicted',
          'An efficiency assumed too high, or a duty cycle assumed too low',
          'Measure the actual current with a meter during a representative run. Level 04 shows '
          + 'how, and level 15 makes it an endurance test.']
      ],
      safety: [],
      exercises: [
        'A machine needs 150 N at 0.5 m/s. With efficiencies of 0.72, 0.93 and 0.88, what is '
        + 'the electrical power?',
        'Where do the lost watts go, and what does that mean for the enclosure?'
      ],
      quiz: [
        { q: 'Three efficiencies of 0.75, 0.95 and 0.90 in a chain give what overall?',
          options: ['0.64', '2.60', '0.90', '0.87'],
          a: 0,
          why: 'Efficiencies multiply: 0.75 × 0.95 × 0.90 = 0.641.' },
        { q: 'Why is a peak demand estimated without duty cycles?',
          options: ['Because peaks last longer',
            'Because the battery and wiring must survive the worst instant even though energy '
            + 'is set by the average', 'Because duty cycles are hard to measure',
            'Because the specification requires it'],
          a: 1,
          why: 'Energy comes from averages; fuse, cable and battery current ratings come from '
            + 'peaks.' }
      ],
      summary: 'P = τ ω = F v mechanically and P = V I electrically, joined by an efficiency '
        + 'chain that multiplies. The ARSTNR drive is roughly 120 W at the ground and perhaps '
        + '185 W from the battery, with the difference leaving as heat. Energy uses duty '
        + 'cycles; current ratings use peaks.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 11, and clause 3.4 topic 8 on electrical power.'],
      done: ['You can estimate the electrical demand of a drive from its mechanical duty and a '
        + 'stated efficiency chain.'],
      calcs: ['arstnr-power']
    },
    {
      slug: 'energy', topic: 'Energy', minutes: 30,
      title: 'Battery capacity, and how long the machine actually runs',
      intro: 'Power says how hard the machine is working. Energy says how long it can keep it '
        + 'up, and it is the number that decides whether a field can be finished in a morning.',
      objectives: [
        'Convert between watt-hours, amp-hours and joules.',
        'Estimate runtime from a load profile and a battery capacity.',
        'Apply usable-capacity and derating assumptions honestly.'
      ],
      pre: ['Power.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Watt-hour', 'Energy: one watt for one hour, 3600 J. The honest unit for a battery, '
          + 'because it includes the voltage.'],
        ['Amp-hour', 'Charge, not energy. It only becomes energy when multiplied by a voltage.'],
        ['Depth of discharge', 'How much of the nominal capacity is actually used. Using all of '
          + 'it shortens battery life sharply.']
      ],
      explain: [
        'Energy is power times time: E = P t, in watt-hours if P is in watts and t in hours. A '
        + 'battery marked 20 Ah at 24 V holds 480 Wh nominally, and the multiplication is the '
        + 'point: amp-hours alone are not energy, and comparing a 20 Ah 12 V pack with a 20 Ah '
        + '24 V pack as if they were equivalent is a mistake that halves an answer.',
        'Usable capacity is less than nominal, for three reasons that all point the same way. '
        + 'Depth of discharge: taking a lithium pack to empty every cycle shortens its life, so '
        + 'designs commonly use 80 %. Rate effects: drawing hard gets less out than drawing '
        + 'gently. Temperature: capacity falls in the cold. A reasonable working assumption is '
        + '75 to 80 % of nominal, stated as an assumption rather than hidden.',
        'For the ARSTNR estimate: at 200 W average from a 480 Wh pack with 80 % usable, the '
        + 'runtime is 480 × 0.8 / 200 = 1.9 hours. Whether that is enough is a field question: '
        + 'at 0.4 m/s the machine covers about 2.7 km of row in that time, and at 0.3 m row '
        + 'spacing that is roughly 800 m² per charge, or a twelfth of a hectare. Those three '
        + 'numbers are the kind of estimate that tells you early whether a design concept is '
        + 'even in the right region, and all three are arithmetic, not measurements.',
        'The honest caveat is that the 200 W came from assumed rolling resistance and assumed '
        + 'efficiencies, and rolling resistance in a paddy is the least certain number in this '
        + 'whole chain. A sensitivity check is worth more than another significant figure: at '
        + 'C_rr = 0.30 instead of 0.25 the runtime falls to about 1.6 hours, so the conclusion '
        + 'that the machine needs a battery change or a spare pack for a morning&rsquo;s work is '
        + 'robust even though the figure is not.'
      ],
      formulas: [
        { name: 'Energy', expr: 'E = P t',
          note: 'Watt-hours from watts and hours; multiply by 3600 for joules.' },
        { name: 'Battery energy', expr: 'E = Q V',
          note: 'Q in amp-hours, V the nominal pack voltage, E in watt-hours. Amp-hours alone '
            + 'say nothing until the voltage is attached.' },
        { name: 'Runtime', expr: 't = E_nominal × u / P_average',
          note: 'u the usable fraction, typically 0.75 to 0.80. State it; it changes the answer '
            + 'by a quarter.' }
      ],
      fig: {
        k: 'bars',
        unit: 'hours',
        rows: [
          ['480 Wh, 80 % usable, 200 W', 1.92, 'The baseline estimate'],
          ['480 Wh, 80 % usable, 240 W (C_rr = 0.30)', 1.60, 'Sensitivity to the worst ground'],
          ['480 Wh, 70 % usable, 200 W', 1.68, 'Sensitivity to the usable fraction'],
          ['720 Wh, 80 % usable, 200 W', 2.88, 'A 50 % larger pack'],
          ['480 Wh, 80 % usable, 160 W (firmer ground)', 2.40, 'The optimistic case']
        ],
        caption: 'Runtime under different assumptions, from t = E u / P. The spread is what '
          + 'matters: the estimate is between about 1.6 and 2.9 hours, so a morning&rsquo;s work '
          + 'needs a second pack whichever end is right.'
      },
      steps: [
        'List every load with its power and its duty cycle.',
        'Multiply and add for the average power.',
        'Multiply the pack amp-hours by the pack voltage for nominal watt-hours.',
        'Apply a usable fraction and divide.',
        'Repeat at the pessimistic end of each assumption and quote the range, not a point.'
      ],
      code: null,
      experiment: 'Run the machine on a representative task with a watt-hour meter in the '
        + 'battery line until the pack reaches its low cut-off. That measurement replaces every '
        + 'assumption in this lesson.',
      expect: ['The measured runtime falls inside the calculated range and towards its '
        + 'pessimistic end, because real duty profiles include manoeuvring and idling.'],
      trouble: [
        ['Runtime is far below the estimate',
          'Usable fraction overstated, average power understated, or the pack is aged',
          'Measure the actual average current over a run. A pack that has lost capacity with '
          + 'age will not be rescued by arithmetic.']
      ],
      safety: [
        'Lithium packs must be discharged only within the limits their management system '
        + 'enforces. Level 04 covers battery management, and clause 14.2 requires battery '
        + 'hazards to be taught before any pack is wired.'
      ],
      exercises: [
        'A 36 V 15 Ah pack supplies an average 260 W. With 78 % usable, what is the runtime?',
        'How much row can the machine plant in that time at 0.35 m/s, and what area at 0.30 m '
        + 'spacing?'
      ],
      quiz: [
        { q: 'Why are amp-hours not a measure of energy?',
          options: ['Because they are a current',
            'Because they are too small',
            'Because energy needs the voltage as well: E = Q V', 'Because they change with temperature'],
          a: 2,
          why: 'An amp-hour is charge. The same charge at twice the voltage carries twice the '
            + 'energy.' },
        { q: 'What should a runtime estimate be quoted as?',
          options: ['The best case',
            'The battery manufacturer&rsquo;s figure',
            'A single precise figure', 'A range, reflecting the uncertainty in the assumptions'],
          a: 3,
          why: 'The inputs are uncertain. A range tells the reader how much to trust the '
            + 'conclusion; a point value hides it.' }
      ],
      summary: 'E = P t, and a battery&rsquo;s energy is amp-hours times volts. Usable capacity is '
        + 'perhaps 75 to 80 % of nominal, and it should be stated. The ARSTNR estimate is '
        + 'roughly 1.6 to 2.9 hours on a 480 Wh pack, which is enough to conclude that a second '
        + 'pack is needed for a morning, whichever end of the range is right.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 12, and the clause 3.2 practical "Calculate '
        + 'battery energy requirements".'],
      done: ['You can produce a runtime range from a load profile and a pack specification, '
        + 'with every assumption stated.'],
      calcs: ['arstnr-battery']
    },
    {
      slug: 'friction', topic: 'Friction', minutes: 30,
      title: 'Grip: the limit that no amount of motor can exceed',
      intro: 'Friction sets a ceiling on everything the machine can do. Above it, more power '
        + 'produces more spinning and no more motion.',
      objectives: [
        'Distinguish static from kinetic friction and say why it matters at the start of a row.',
        'Compute the grip limit and compare it with the tractive demand.',
        'Explain why slip is a design quantity in soil rather than a fault.'
      ],
      pre: ['Force, torque.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Coefficient of friction', 'The ratio of the maximum friction force to the normal '
          + 'force. Static is usually higher than kinetic.'],
        ['Slip ratio', 'The fractional difference between wheel surface speed and true ground '
          + 'speed. In soil, some slip is necessary to develop thrust at all.']
      ],
      explain: [
        'The grip limit is F_max = μ N, with N the normal force pressing the tyre into the '
        + 'ground. Static friction, before sliding starts, is generally higher than kinetic '
        + 'friction once it has. That is why a wheel that has broken traction keeps spinning '
        + 'even when the demand falls back below where it started, and why starting gently '
        + 'matters more than people expect at the head of a row.',
        'On a hard surface friction is the whole story. In soil it is not: a lugged wheel '
        + 'develops thrust by shearing the soil itself, and the relationship between slip and '
        + 'thrust is a curve, not a cliff. Thrust rises with slip up to a peak somewhere in the '
        + 'region of 15 to 25 % slip for many soils and then falls away as the wheel digs. This '
        + 'is terramechanics, and the engineering consequence is simple even if the theory is '
        + 'not: some slip is normal and necessary, and a controller that treats any slip as a '
        + 'fault will stop a machine that is working properly.',
        'The practical implication for ARSTNR is the slip detection in clause 3.9 topic 21. The '
        + 'machine compares wheel odometry against GNSS or against the other wheels; a '
        + 'persistent and growing discrepancy means a wheel is spinning without driving, which '
        + 'is a dig-in, and the correct response is to stop before the machine buries itself. A '
        + 'momentary 15 % discrepancy is just the machine working.',
        'Weight transfer is the last piece. Accelerating or climbing shifts load rearwards, '
        + 'which increases the normal force on the rear wheels and decreases it on the front. '
        + 'With four driven wheels that mostly helps; with two it can unload the driven axle at '
        + 'exactly the moment it needs grip, which is another argument for the specified '
        + 'four-wheel drive.'
      ],
      formulas: [
        { name: 'Grip limit', expr: 'F_max = μ N',
          note: 'N is the normal force, which on a slope is W cos θ. Exceeding F_max produces '
            + 'slip, not thrust.' },
        { name: 'Slip ratio', expr: 'i = (v_wheel − v_ground) / v_wheel',
          note: 'v_wheel is ω r from the encoders, v_ground is the true speed from GNSS or a '
            + 'free wheel. Zero means no slip; 1 means the wheel is spinning in place.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Slip ratio',
        ylabel: 'Thrust, fraction of peak',
        series: [
          { name: 'Typical soil thrust-slip shape', pts: [[0, 0], [0.05, 0.45], [0.1, 0.72],
            [0.15, 0.9], [0.2, 1.0], [0.3, 0.97], [0.5, 0.85], [0.8, 0.7], [1.0, 0.6]] }
        ],
        caption: 'The general shape of the thrust-slip relationship in soil: thrust rises with '
          + 'slip to a peak and then declines. The shape is qualitative and illustrative; the '
          + 'peak position depends strongly on the soil and on the wheel, and nothing here was '
          + 'measured for any particular ground.'
      },
      steps: [
        'Compute the normal force on the driven wheels, including the slope.',
        'Multiply by the friction coefficient for the surface for a hard-ground grip limit.',
        'Compare with the tractive demand from the force lesson.',
        'If the demand exceeds the limit, reduce the demand or increase the load on the driven '
        + 'wheels; more motor torque will not help.'
      ],
      code: null,
      experiment: 'Drive the machine slowly onto wet soil and increase the drive command '
        + 'gradually while measuring wheel speed and true travel. The slip ratio where forward '
        + 'progress stops improving is near the peak of the curve for that ground.',
      expect: ['Forward speed improves with increasing slip up to a point, then stops improving '
        + 'while the wheels turn faster and the ruts deepen.'],
      trouble: [
        ['A wheel digs in and the machine stops',
          'Slip went past the peak of the thrust curve and the wheel is now excavating',
          'Stop immediately. The slip detector of level 09 exists to catch this before the '
          + 'wheel is buried.']
      ],
      safety: [
        'Recovering a bogged machine is listed in clause 14.5 as a flooded-field hazard. Plan '
        + 'the recovery before the first field run, and never lift or dig under a machine whose '
        + 'drive is still powered.'
      ],
      exercises: [
        'A 130 kg machine on level ground with μ = 0.5 and all weight on driven wheels: what is '
        + 'the grip limit, and how does it compare with a 290 N demand?',
        'Explain why a slip detector should trigger on a growing discrepancy rather than on any '
        + 'discrepancy.'
      ],
      quiz: [
        { q: 'Why is some wheel slip normal in soil?',
          options: ['Because a wheel develops thrust by shearing soil, and shear requires relative '
            + 'motion',
            'Because the tyres are soft', 'It is not normal; any slip is a fault', 'Because encoders are inaccurate'],
          a: 0,
          why: 'Thrust in soil rises with slip up to a peak. A controller that forbids slip '
            + 'forbids thrust.' },
        { q: 'The tractive demand exceeds μ N. What does more motor torque achieve?',
          options: ['More forward force', 'More wheel spin and no more forward force',
            'A higher top speed', 'Lower current'],
          a: 1,
          why: 'The ground sets the ceiling. Past it the extra torque goes into spinning the '
            + 'wheel.' }
      ],
      summary: 'F_max = μ N is a ceiling no motor can exceed. In soil the picture is a '
        + 'thrust-slip curve rather than a cliff, with a peak at perhaps 15 to 25 % slip, so '
        + 'some slip is necessary and a growing discrepancy, not any discrepancy, is the fault '
        + 'to detect.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 13, and clause 3.9 topic 21 on wheel slip '
        + 'detection.'],
      done: ['You can compute a grip limit and explain why slip detection must look for a trend '
        + 'rather than a threshold.']
    },
    {
      slug: 'center-of-gravity', topic: 'Center of gravity', minutes: 30,
      title: 'Where the mass sits, and when the machine tips',
      intro: 'A transplanter carries a tall rack of wet trays, which puts the centre of gravity '
        + 'exactly where a vehicle designer least wants it. This lesson works out what that '
        + 'costs.',
      objectives: [
        'Locate a centre of gravity by moments from component masses.',
        'Compute the static tipping angle from track width and CG height.',
        'Explain how a loaded tray rack changes the result through a working day.'
      ],
      pre: ['Trigonometry, force.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Centre of gravity', 'The point at which the whole weight of the machine can be '
          + 'treated as acting.'],
        ['Track width', 'The distance between left and right wheel contact points. With CG '
          + 'height it sets the tipping angle.'],
        ['Static stability angle', 'The slope at which a stationary machine tips. Dynamic '
          + 'stability is always worse.']
      ],
      explain: [
        'Find a centre of gravity by moments: multiply each component mass by its distance from '
        + 'a chosen reference, add, and divide by the total mass. Do it for each axis '
        + 'separately. The arithmetic is trivial and the work is in the honest listing of '
        + 'components, including the ones people forget: the battery, which is heavy and low, '
        + 'and the trays, which are heavy and high.',
        'The static tipping angle on a side slope is θ = atan(t / (2 h)), with t the track '
        + 'width and h the CG height. A machine 0.9 m wide at the wheels with a CG 0.45 m up '
        + 'tips at atan(0.45/0.45) = 45°, which sounds safe. Raise the CG to 0.70 m with a full '
        + 'tray rack and it becomes atan(0.45/0.70) = 32.7°, and the margin has gone.',
        'Dynamic effects make it worse than the static figure. Turning adds a lateral '
        + 'acceleration that acts at the CG; soft ground lets the downhill wheels sink, which '
        + 'tilts the machine further than the slope; and a tray rack with water in it has a '
        + 'free surface that shifts as the machine leans, adding its own moment. None of these '
        + 'is in the static formula, which is why the static angle must be treated as an upper '
        + 'bound rather than a limit to approach.',
        'The design consequences are concrete. Put the battery as low as it will go: it is '
        + 'typically the heaviest single item and it is the easiest to place. Keep the tray rack '
        + 'as low as loading ergonomics allow. Widen the track if the row spacing permits. And '
        + 'be aware that the machine gets more stable through the day as trays empty, so the '
        + 'worst case is the first run after loading.'
      ],
      formulas: [
        { name: 'Centre of gravity by moments', expr: 'x_cg = Σ(m_i x_i) / Σ m_i',
          note: 'Repeat for y and z. The reference point can be anywhere; only differences '
            + 'matter.' },
        { name: 'Static side-slope tipping angle', expr: 'θ_tip = atan(t / (2 h))',
          note: 't the track width, h the CG height above the ground. Dynamic and soft-ground '
            + 'effects all reduce this, so it is an upper bound.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'CG height above ground, m',
        ylabel: 'Static tipping angle, degrees',
        series: [
          { name: 'Track 0.90 m', pts: [[0.3, 56.3], [0.4, 48.4], [0.5, 42.0], [0.6, 36.9],
            [0.7, 32.7], [0.8, 29.4], [0.9, 26.6]] },
          { name: 'Track 1.20 m', pts: [[0.3, 63.4], [0.4, 56.3], [0.5, 50.2], [0.6, 45.0],
            [0.7, 40.6], [0.8, 36.9], [0.9, 33.7]] }
        ],
        caption: 'Static tipping angle against CG height for two track widths, from '
          + 'atan(t/2h). A loaded tray rack moves a machine along its curve towards the '
          + 'uncomfortable end. Computed geometry; no machine was tilted.'
      },
      steps: [
        'List every component with its mass and its height above the ground.',
        'Compute the weighted mean height: that is the CG height.',
        'Repeat with trays full and trays empty.',
        'Compute the tipping angle for each case and compare with the worst slope the machine '
        + 'will meet, including the sunken-wheel case.'
      ],
      code: null,
      experiment: 'Suspend a scale model or the actual chassis from two different points and '
        + 'mark the vertical through each. They cross at the centre of gravity. For a full '
        + 'machine this is a workshop operation requiring proper lifting equipment.',
      expect: ['The measured CG is higher than most people guess, because the heavy low items '
        + 'are outnumbered by the distributed structure above them.'],
      trouble: [
        ['The machine feels unstable on a slope that the arithmetic says is safe',
          'Soft ground letting the downhill wheels sink, plus dynamic effects the static '
          + 'formula ignores',
          'Treat the static angle as an upper bound and work well inside it. Lower the CG '
          + 'rather than relying on the margin.']
      ],
      safety: [
        'Vehicle instability is named in clause 14.5 as a flooded-field hazard. A tipped machine '
        + 'with a live battery in standing water is the worst outcome in this curriculum, which '
        + 'is why battery isolation and enclosure protection are taught alongside it.'
      ],
      exercises: [
        'A machine has 40 kg of battery at 0.15 m, 50 kg of chassis and drive at 0.35 m, and 30 '
        + 'kg of loaded trays at 0.85 m. Find the CG height and the tipping angle on a 1.0 m '
        + 'track.',
        'Recompute with the trays empty at 10 kg. Which case should the design be judged on?'
      ],
      quiz: [
        { q: 'Track 0.9 m, CG height 0.7 m. What is the static tipping angle?',
          options: ['26.6°', '45.0°', '32.7°', '57.5°'],
          a: 2,
          why: 'atan(0.9 / (2 × 0.7)) = atan(0.643) = 32.7°.' },
        { q: 'Why is the static tipping angle an upper bound?',
          options: ['Because tyres deform',
            'Because masses are estimated',
            'Because the formula is approximate', 'Because turning, soft ground and shifting water all reduce the real margin'],
          a: 3,
          why: 'The static formula contains none of those effects, and every one of them works '
            + 'against the machine.' }
      ],
      summary: 'Find the CG by moments, and the static tipping angle is atan(t / 2h). A loaded '
        + 'tray rack raises the CG and can cut the angle by a third, and dynamic and soft-ground '
        + 'effects all make the real margin smaller. Put the battery low, keep the rack low, and '
        + 'judge the design on the fully loaded case.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 14, and clause 14.5 on vehicle instability.'],
      done: ['You can compute a CG from a component list and say what slope the machine is safe '
        + 'on, loaded.'],
      calcs: ['arstnr-stability']
    },
    {
      slug: 'mechanical-efficiency', topic: 'Mechanical efficiency', minutes: 25,
      title: 'Where the power goes when it is not moving the machine',
      intro: 'Efficiency figures look like a detail until they are multiplied together, at '
        + 'which point they decide the size of the battery.',
      objectives: [
        'Multiply efficiencies along a chain and interpret the result.',
        'Name the main loss mechanisms in this drivetrain.',
        'Explain why losses matter twice: for energy and for heat.'
      ],
      pre: ['Power, torque.'],
      tools: [],
      parts: [],
      terms: [
        ['Chain efficiency', 'The product of the efficiencies of every stage. Three good stages '
          + 'can still give a mediocre total.']
      ],
      explain: [
        'Efficiency is useful output over total input, and along a chain the efficiencies '
        + 'multiply. This is why a drivetrain of four 90 % stages is 66 % efficient overall: '
        + 'nothing in it looks bad and a third of the energy is gone.',
        'The losses in this drivetrain are: motor copper and iron losses, which rise with the '
        + 'square of current, so a motor working hard loses disproportionately; gearbox friction '
        + 'and churning, which a worm drive makes severe and a spur reduction keeps modest; '
        + 'bearing and seal drag, which matters more on a muddy machine because seals have to '
        + 'be tight; and driver switching losses, usually the smallest of the four.',
        'Losses matter twice. The first time is energy: every lost watt shortens the runtime '
        + 'computed in the energy lesson. The second is heat, and this is the one that gets '
        + 'forgotten. Sixty-odd watts of loss inside a sealed enclosure in a tropical field has '
        + 'to leave somewhere, and an enclosure sealed well enough to keep paddy water out is '
        + 'by construction one that does not breathe. Level 14 treats enclosure thermal design '
        + 'as a real constraint rather than a formality.',
        'The practical lever is the operating point. A motor is most efficient over a band of '
        + 'its speed range, typically well away from both stall and no-load, so choosing a gear '
        + 'ratio that puts the normal working condition inside that band is worth more than '
        + 'any component substitution.'
      ],
      formulas: [
        { name: 'Chain efficiency', expr: 'η_total = η₁ × η₂ × η₃ × …',
          note: 'Four stages at 0.90 give 0.656. Efficiencies never add.' },
        { name: 'Heat to dissipate', expr: 'P_heat = P_in (1 − η_total)',
          note: 'At 185 W in and 64 % efficient, 67 W becomes heat inside the machine.' }
      ],
      fig: {
        k: 'scale',
        unit: 'W',
        bands: [
          ['Delivered to the ground', 118, 'The only part doing useful work'],
          ['Lost in the gearbox', 13, 'Friction and churning at 90 %'],
          ['Lost in the motor', 44, 'Copper and iron, rising with current squared'],
          ['Lost in the driver', 9, 'Switching and conduction'],
          ['Total drawn from the battery', 184, 'The sum, which the pack must supply']
        ],
        caption: 'Where 184 W goes in the drive, computed from the efficiency chain of the '
          + 'power lesson. The 66 W of loss has to leave an enclosure built to keep water out.'
      },
      steps: [
        'List every stage between the battery and the ground with its efficiency.',
        'Multiply them.',
        'Compute the heat as the input power times one minus the total efficiency.',
        'Ask where that heat leaves the enclosure.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['The motor driver shuts down after a few minutes of work',
          'Thermal protection acting, because the heat has nowhere to go in a sealed enclosure',
          'Improve the thermal path to the outside: a metal enclosure wall as a heatsink, or a '
          + 'sealed heat path. Do not solve it by opening the box.']
      ],
      safety: [],
      exercises: [
        'A chain has stages at 0.95, 0.82 and 0.88. What is the total, and how much of 300 W in '
        + 'becomes heat?',
        'Name two places that heat can leave a sealed enclosure, and one that it cannot.'
      ],
      quiz: [
        { q: 'Four stages each 90 % efficient give what overall efficiency?',
          options: ['66 %', '36 %', '97 %', '90 %'],
          a: 0,
          why: '0.9⁴ = 0.656. Efficiencies multiply, so good stages still compound into a '
            + 'mediocre total.' },
        { q: 'Why do losses matter twice?',
          options: ['They cost money and time',
            'They shorten runtime and they become heat that a sealed enclosure must shed',
            'They reduce torque and speed', 'They affect the warranty'],
          a: 1,
          why: 'Energy and thermal design are both driven by the same lost watts, and the '
            + 'thermal consequence is the one usually forgotten.' }
      ],
      summary: 'Efficiencies multiply, so a chain of good stages gives a mediocre total. The '
        + 'losses shorten the runtime and then reappear as heat inside an enclosure built to be '
        + 'watertight, which is the harder of the two problems.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 15.'],
      done: ['You can compute a chain efficiency and say how much heat the enclosure has to '
        + 'shed.']
    },
    {
      slug: 'measurement-and-units', topic: 'Measurement and units', minutes: 30,
      title: 'Units, uncertainty, and how to write a number you can defend',
      intro: 'This is the last lesson of the level because it is the one that governs all the '
        + 'others: a number without a unit and an uncertainty is not a measurement.',
      objectives: [
        'Use SI units and prefixes consistently and convert without error.',
        'Distinguish accuracy, precision and resolution.',
        'State a measurement with an uncertainty, and combine uncertainties.'
      ],
      pre: ['Engineering mathematics.'],
      tools: ['A ruler, a multimeter, or any instrument with a stated accuracy'],
      parts: [],
      terms: [
        ['Accuracy', 'How close a reading is to the true value. A systematic error hurts '
          + 'accuracy.'],
        ['Precision', 'How repeatable readings are. A precise instrument can be consistently '
          + 'wrong.'],
        ['Resolution', 'The smallest change an instrument can show. It is not accuracy, and '
          + 'quoting it as accuracy is the commonest specification trick.'],
        ['Uncertainty', 'The range within which the true value is expected to lie, stated with '
          + 'the measurement.']
      ],
      explain: [
        'Use SI, and convert at the boundary. The units in this academy are metres, kilograms, '
        + 'seconds, newtons, watts, joules, volts, amperes, pascals and radians, with the '
        + 'standard prefixes. Degrees are allowed where a human reads them and converted to '
        + 'radians before any calculation.',
        'Accuracy, precision and resolution are three different things and specification sheets '
        + 'exploit the confusion. A GNSS module that reports position to seven decimal places '
        + 'of a degree has a resolution of about 11 mm and an accuracy, without correction, of '
        + 'perhaps two to three metres. Reporting the eleven millimetres as though it were the '
        + 'accuracy is wrong by a factor of two hundred, and it is a mistake made in real '
        + 'projects regularly.',
        'Every measurement should be written as a value, a unit and an uncertainty: 0.691 ± '
        + '0.008 m/s. Where the uncertainty comes from the instrument, the data sheet usually '
        + 'states it as a percentage of reading plus a number of counts, and both parts must be '
        + 'included.',
        'When measurements are combined, so are their uncertainties. For a product or quotient, '
        + 'relative uncertainties add in quadrature: if radius is known to 1 % and angular speed '
        + 'to 2 %, then v = ω r is known to √(1² + 2²) = 2.2 %. That rule is why reducing the '
        + 'worst single uncertainty helps far more than improving an already good one, and it '
        + 'is the whole argument for calibrating odometry by rolling a measured distance '
        + 'instead of measuring a tyre with a rule.'
      ],
      formulas: [
        { name: 'Combining relative uncertainties, products and quotients', expr:
            'u_rel(result) = √(u_rel(a)² + u_rel(b)² + …)',
          note: 'Only for independent quantities. The largest term dominates, which is where '
            + 'effort should go.' },
        { name: 'Instrument uncertainty', expr: 'u = (p % of reading) + (n counts)',
          note: 'Both parts, as the data sheet states them. The counts term dominates at small '
            + 'readings and the percentage at large ones.' }
      ],
      fig: {
        k: 'matrix',
        cols: ['Quantity', 'Resolution', 'Typical accuracy', 'What that means here'],
        rows: ['Uncorrected GNSS position', 'Wheel odometry distance', 'IMU heading',
          'Ultrasonic range'],
        cells: [
          ['About 11 mm, as reported', 'A few metres', 'Good for which row, useless for which '
            + 'hill'],
          ['Under 1 mm per count', 'Per cent-level, slip-dominated', 'Smooth and drifting: '
            + 'excellent short-term, poor long-term'],
          ['Fractions of a degree', 'Drifts in yaw without correction', 'Fast and drifting: '
            + 'fuse it with something absolute'],
          ['About 1 cm', 'Centimetres, worse on soft or angled surfaces',
            'Good enough for stopping, not for shape']
        ],
        caption: 'Resolution against accuracy for the four sensors that matter most. The gap '
          + 'between the two columns is where naive designs go wrong. These are the general '
          + 'characteristics of such devices, not measurements of specific parts.'
      },
      steps: [
        'Record every measurement with its unit and the instrument used.',
        'Look up the instrument uncertainty and write it down with the reading.',
        'Convert to SI before any calculation.',
        'Combine uncertainties in quadrature for products and quotients.',
        'Quote the result to a number of figures the uncertainty supports.'
      ],
      code: null,
      experiment: 'Measure the same wheel diameter ten times with the same rule, and once with '
        + 'a caliper. The spread of the ten is your precision; the difference from the caliper '
        + 'reading is a clue to your accuracy.',
      expect: ['The ten readings cluster more tightly than they agree with the caliper, which '
        + 'is precision without accuracy in one experiment.'],
      trouble: [
        ['A sensor specification seems far better than the device behaves',
          'The data sheet headline is a resolution figure, not an accuracy figure',
          'Look for the accuracy specification, usually quoted as a percentage of reading plus '
          + 'counts, and usually further down the page.']
      ],
      safety: [],
      exercises: [
        'A wheel radius is 0.110 ± 0.001 m and angular speed is 6.28 ± 0.13 rad/s. Compute v '
        + 'and its uncertainty.',
        'A module advertises 2.5 mm resolution and 2 m accuracy. Which figure decides whether '
        + 'it can place a hill?'
      ],
      quiz: [
        { q: 'A GNSS module reports eleven-millimetre resolution and has two-metre accuracy. '
            + 'Which governs where a hill gets planted?',
          options: ['Neither', 'The resolution', 'The accuracy', 'Their average'],
          a: 2,
          why: 'Resolution is how finely it reports; accuracy is how close that report is to '
            + 'the truth. Only the second constrains the result.' },
        { q: 'Radius known to 1 % and angular speed to 2 %. How well is v = ω r known?',
          options: ['1.5 %', '1 %', '3 %', '2.2 %'],
          a: 3,
          why: 'Relative uncertainties add in quadrature for a product: √(1 + 4) = 2.24 %.' }
      ],
      summary: 'SI units, converted at the boundary. Accuracy, precision and resolution are '
        + 'three different things and data sheets blur them. Write every measurement with an '
        + 'uncertainty, combine them in quadrature for products, and quote only the figures the '
        + 'uncertainty supports.',
      refs: ['ARSTNR-SRS-001 clause 3.2 topic 16, clause 3.7 topics 17 and 18 on sensor '
        + 'accuracy and noise, and clause 5.3 on calculation standards.'],
      done: ['You can state any measurement in this academy with a unit and an uncertainty, and '
        + 'combine two of them correctly.']
    }
  ];
  /* ---------------------------------------------------------------- L03 Mechanical Engineering and CAD */
  L.mechanical = [
    {
      slug: 'engineering-drawing', topic: 'Engineering drawing', minutes: 35,
      title: 'Drawing so that somebody else can make the part',
      intro: 'A drawing is not a picture of a part. It is an instruction to a person with a saw '
        + 'or a mill, and it is judged by whether they can make the right thing without asking '
        + 'you a question.',
      objectives: [
        'Read and produce a third-angle orthographic drawing with the usual three views.',
        'Dimension a part so that it can be made and inspected.',
        'Identify the information a drawing must carry beyond its geometry.'
      ],
      pre: ['Level 02 geometry.'],
      tools: ['Pencil, rule and squared paper, or any 2D CAD package'],
      parts: [],
      terms: [
        ['Orthographic projection', 'Showing a part by several flat views looking straight at '
          + 'it along perpendicular directions, rather than in perspective.'],
        ['Datum', 'The surface or axis that dimensions are measured from. Choosing it well is '
          + 'most of what makes a drawing manufacturable.'],
        ['Title block', 'The panel carrying part name, number, material, scale, units, '
          + 'tolerance, revision and author. A drawing without one is a sketch.']
      ],
      explain: [
        'The standard layout is three orthographic views: front, top and one side, each looking '
        + 'squarely at the part. Third-angle projection, common in much of the world, places '
        + 'the top view above the front view and the right side view to the right; first-angle, '
        + 'used elsewhere, places them opposite. The two are mirror images of each other in '
        + 'arrangement, so every drawing states which it uses with a symbol in the title block, '
        + 'and a drawing that omits it is genuinely ambiguous.',
        'Dimension from a datum, not from feature to feature in a chain. A chain of five '
        + 'dimensions accumulates five tolerances, so the last hole can be out by the sum of '
        + 'all of them; dimensioning all five from a single edge keeps each error independent. '
        + 'This is the single most useful habit in mechanical drawing and the one most often '
        + 'skipped by beginners.',
        'Dimension what matters and no more. Every dimension on a drawing is a promise the '
        + 'maker must keep and the inspector must check, so an over-dimensioned drawing is '
        + 'expensive and an over-constrained one is impossible: a part whose three dimensions '
        + 'are given as 40, 60 and 100 along the same axis cannot be made if the first two must '
        + 'also sum exactly to the third within tolerance.',
        'Beyond geometry a drawing carries material, finish, general tolerance, units, scale, '
        + 'projection symbol, part number, revision and date. For ARSTNR the one most often '
        + 'forgotten is the general tolerance: a bracket drawn to the nearest millimetre with '
        + 'no tolerance stated will be made to whatever the workshop assumes, and the mounting '
        + 'holes will not line up with the motor.'
      ],
      fig: {
        k: 'cols',
        groups: [
          ['Three views', ['Front: the most informative face', 'Top: directly above it',
            'Side: to the right in third angle', 'State which projection in the title block']],
          ['Dimensioning', ['From a datum, never in a chain', 'Only what must be controlled',
            'Never over-constrain an axis']],
          ['Beyond geometry', ['Material and finish', 'General tolerance', 'Units and scale',
            'Part number, revision, date']],
          ['The test', ['Can a stranger make it?', 'Can an inspector check it?',
            'Would two makers produce the same part?']]
        ],
        caption: 'What a drawing has to carry. The test in the last column is the only one '
          + 'that matters: a drawing is correct when two different workshops make the same part '
          + 'from it.'
      },
      formulas: [],
      steps: [
        'Choose the front view: the one that shows the most about the part.',
        'Place the other views by the projection convention you have declared.',
        'Choose datum surfaces, usually two perpendicular machined faces.',
        'Dimension every feature from those datums.',
        'Fill in the title block, including the general tolerance.',
        'Hand it to someone else and ask them what they would make.'
      ],
      code: null,
      experiment: 'Give a dimensioned drawing of a simple bracket to someone who has not seen '
        + 'the part and ask them to sketch what they think it is. Every misunderstanding is a '
        + 'defect in the drawing, not in the reader.',
      expect: ['At least one ambiguity emerges in a first drawing: a missing view, an '
        + 'unstated hole depth, or a dimension that could be read two ways.'],
      trouble: [
        ['Holes do not line up with the mating part',
          'Dimensions chained feature to feature so tolerances accumulated',
          'Re-dimension every hole from a single datum edge.'],
        ['The workshop asks what tolerance to work to',
          'No general tolerance in the title block',
          'State one. Something like ±0.5 mm on linear dimensions is reasonable for a fabricated '
          + 'bracket and should be stated rather than assumed.']
      ],
      safety: [],
      exercises: [
        'Draw three views of a motor mounting bracket with four holes, dimensioned from two '
        + 'datum edges.',
        'Find the over-constrained dimension in a drawing that gives 40, 60 and 100 mm along '
        + 'one axis, and say which to remove.'
      ],
      quiz: [
        { q: 'Why dimension from a datum rather than in a chain?',
          options: ['Chained dimensions accumulate tolerances, so the last feature can be far out',
            'It looks tidier',
            'Datums are required by law', 'It uses fewer dimensions'],
          a: 0,
          why: 'Each dimension in a chain adds its tolerance to everything downstream. From a '
            + 'datum, each error stands alone.' },
        { q: 'What makes a drawing with no projection symbol ambiguous?',
          options: ['The scale is unknown',
            'First-angle and third-angle arrange the views oppositely, so the part could be '
            + 'read mirrored', 'The material is unknown', 'Nothing; it is a convention'],
          a: 1,
          why: 'The two conventions place the views on opposite sides, so a reader assuming the '
            + 'wrong one can misread the geometry.' }
      ],
      summary: 'Three orthographic views in a declared projection, dimensioned from datums '
        + 'rather than chained, constraining only what matters, with material, tolerance, units '
        + 'and revision in the title block. The test is whether a stranger makes the right part.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 1, and clause 4.6 FR-057 on displaying mechanical '
        + 'drawings.'],
      done: ['You can produce a drawing from which somebody else makes the part you meant.']
    },
    {
      slug: 'technical-drawing-standards', topic: 'Technical drawing standards', minutes: 30,
      title: 'The conventions that let a drawing cross a workshop door',
      intro: 'Standards exist so that a line on paper means the same thing to everyone. Knowing '
        + 'the handful that matter is enough for this project.',
      objectives: [
        'Use the standard line types and say what each means.',
        'Apply standard scales, sheet sizes and section conventions.',
        'Name the main drawing standards and know that they differ.'
      ],
      pre: ['Engineering drawing.'],
      tools: ['Any 2D CAD package, or drawing instruments'],
      parts: [],
      terms: [
        ['Section view', 'A view as if the part were cut through, with the cut material '
          + 'hatched. It shows internal features a hidden-detail line cannot make clear.'],
        ['Hatching', 'The diagonal lines marking cut material in a section. Different parts in '
          + 'one assembly are hatched at different angles.']
      ],
      explain: [
        'Line types carry meaning. A continuous thick line is a visible edge; a thin dashed '
        + 'line is a hidden edge; a thin chain line with long and short dashes is a centreline '
        + 'or axis; a thin continuous line with arrowheads is a dimension or leader; a thick '
        + 'chain line marks a cutting plane. Using the wrong weight is not a cosmetic error: a '
        + 'hidden edge drawn thick reads as a real one.',
        'Scales are stated as ratios and should be from the preferred series: 1:1, 1:2, 1:5, '
        + '1:10 and so on, with enlargements 2:1, 5:1, 10:1. A drawing at 1:3 is legal and '
        + 'irritating. Sheet sizes follow the A series, and the scale must be stated even when '
        + 'it is 1:1, because a printed drawing can be rescaled accidentally and a stated scale '
        + 'plus a drawn scale bar lets the reader catch it.',
        'Sections show what hidden lines cannot. Mark the cutting plane on one view with a '
        + 'thick chain line and arrows showing the viewing direction, label it A-A, and draw the '
        + 'section hatched. The convention that saves confusion in assemblies is to hatch '
        + 'different parts at different angles, and never to section a fastener, shaft or rib '
        + 'along its length: a bolt drawn cut in half reads as a hole.',
        'The standards themselves differ by region: ISO 128 and ISO 129 are widely used for '
        + 'representation and dimensioning, ASME Y14.5 is the American system and includes a '
        + 'full geometric dimensioning and tolerancing scheme. This academy does not teach GD&T, '
        + 'which is a subject in itself; it teaches enough convention to get a bracket made and '
        + 'names the standards so a reader knows what to go and learn.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Line', 'Appearance', 'Means', 'Common mistake'],
        rows: ['Visible edge', 'Hidden edge', 'Centreline', 'Dimension line', 'Cutting plane'],
        cells: [
          ['Continuous, thick', 'An edge you can see', 'Drawn thin, so it reads as hidden'],
          ['Dashed, thin', 'An edge behind material', 'Drawn thick, so it reads as visible'],
          ['Chain, thin', 'An axis or symmetry line', 'Used as an edge'],
          ['Continuous thin with arrows', 'A measured distance', 'Crossing other dimension lines'],
          ['Chain, thick, with arrows', 'Where the section is cut', 'Arrows pointing the wrong way']
        ],
        caption: 'The five line types that cover nearly every drawing in this project, and the '
          + 'mistake each one invites.'
      },
      formulas: [],
      steps: [
        'Set line weights before drawing: thick for visible, thin for hidden, dimension and '
        + 'centre lines.',
        'Choose a preferred scale and state it.',
        'Add sections where internal features matter, with the cutting plane marked and labelled.',
        'Hatch cut material, at different angles for different parts, and never along a '
        + 'fastener.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['A reader interprets a hidden feature as a visible one',
          'Line weights not distinguished', 'Set the weights in the CAD layer settings rather '
          + 'than drawing everything on one layer.']
      ],
      safety: [],
      exercises: [
        'Draw a sectioned view of a bearing housing, hatching the housing and the shaft '
        + 'differently and leaving the shaft unsectioned along its length.',
        'List the five line types from memory with their meanings.'
      ],
      quiz: [
        { q: 'Why is a bolt not sectioned along its length?',
          options: ['Because hatching would be too dense',
            'Because it is too small', 'Because a bolt drawn cut in half reads as a hole',
            'Because it is a bought part'],
          a: 2,
          why: 'The convention exists to keep assemblies readable: solid fasteners, shafts and '
            + 'ribs are shown whole even when the cutting plane passes through them.' },
        { q: 'What does a thin chain line indicate?',
          options: ['A cutting plane', 'A dimension', 'A hidden edge',
            'A centreline or axis of symmetry'],
          a: 3,
          why: 'Thin chain is a centreline; thick chain with arrows is a cutting plane.' }
      ],
      summary: 'Five line types carry nearly all the meaning, scales come from a preferred '
        + 'series and are always stated, sections show what hidden lines cannot, and fasteners '
        + 'are never sectioned lengthwise. ISO and ASME differ, and this academy teaches enough '
        + 'convention to get parts made.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 2. ISO 128 and ISO 129 cover representation and '
        + 'dimensioning; ASME Y14.5 is the American standard and includes GD&amp;T, which is '
        + 'outside this curriculum.'],
      done: ['You can read a sectioned assembly drawing and produce one that follows the '
        + 'conventions.']
    },
    {
      slug: '2d-cad', topic: '2D CAD', minutes: 30,
      title: '2D CAD, and why constraints matter more than lines',
      intro: 'Drawing lines in CAD is easy. Making a drawing that survives a change of mind is '
        + 'the skill, and it comes down to constraints.',
      objectives: [
        'Build a parametric 2D sketch using geometric and dimensional constraints.',
        'Recognise an under-constrained and an over-constrained sketch.',
        'Choose between 2D and 3D for a given ARSTNR part.'
      ],
      pre: ['Engineering drawing, technical drawing standards.'],
      tools: ['Any 2D CAD package. FreeCAD and LibreCAD are free; this academy ships no CAD '
        + 'file and installs nothing.'],
      parts: [],
      terms: [
        ['Constraint', 'A rule fixing part of a sketch: a geometric one such as parallel or '
          + 'tangent, or a dimensional one such as a length or an angle.'],
        ['Degrees of freedom', 'How many independent ways a sketch can still move. A fully '
          + 'constrained sketch has none.']
      ],
      explain: [
        'A modern 2D CAD sketch is a set of geometry plus a set of constraints. Geometric '
        + 'constraints say things like these two lines are parallel, this line is horizontal, '
        + 'this circle is tangent to that line. Dimensional constraints give lengths, radii and '
        + 'angles. Together they remove degrees of freedom until the sketch can move no further.',
        'This matters because designs change. A plate drawn as raw lines must be redrawn when '
        + 'the motor changes; the same plate drawn with its hole pattern constrained to a bolt '
        + 'circle diameter updates when you change one number. For ARSTNR, where the motor is '
        + 'not chosen until level 04 is finished, that difference is the difference between '
        + 'redrawing everything and editing one dimension.',
        'An under-constrained sketch is one that can still move, and it will: a drag of the '
        + 'mouse or a rebuild can shift a feature silently. An over-constrained sketch is one '
        + 'where constraints conflict, and the package will say so. The target is fully '
        + 'constrained, and most packages colour the geometry to show when you have got there.',
        'For this project 2D is the right tool for flat fabricated parts: brackets, plates, '
        + 'panels and anything to be laser cut or drilled from sheet. 3D earns its cost when '
        + 'parts have to fit together in space, which is the chassis and the mechanisms, and '
        + 'that is the next lesson.'
      ],
      fig: {
        k: 'stack',
        rows: [
          ['Geometry alone', 'Lines and circles with nothing holding them. Easy to draw, '
            + 'impossible to change reliably.'],
          ['Geometric constraints', 'Parallel, perpendicular, tangent, concentric, equal. These '
            + 'capture intent rather than numbers.'],
          ['Dimensional constraints', 'Lengths, radii, angles. Put the numbers you expect to '
            + 'change here, and name them.'],
          ['Fully constrained', 'Zero degrees of freedom. Nothing moves unless you change a '
            + 'number, which is the point.']
        ],
        caption: 'Building a sketch that survives a design change. The geometric constraints '
          + 'carry the intent; the dimensions carry the numbers you will revise.'
      },
      formulas: [],
      steps: [
        'Sketch the rough geometry without worrying about exact sizes.',
        'Apply geometric constraints first: horizontal, vertical, parallel, tangent, concentric.',
        'Add dimensional constraints last, and only as many as needed to reach zero degrees of '
        + 'freedom.',
        'Check the package reports the sketch fully constrained.',
        'Change one dimension and confirm the whole sketch updates sensibly.'
      ],
      code: null,
      experiment: 'Draw a motor mounting plate with a four-hole pattern on a bolt circle. '
        + 'Change the bolt circle diameter by 5 mm. If every hole moves correctly, the sketch '
        + 'was constrained properly; if you have to move holes by hand, it was not.',
      expect: ['A properly constrained sketch updates completely from one dimension change.'],
      trouble: [
        ['Geometry shifts unexpectedly when the file is reopened',
          'The sketch is under-constrained',
          'Add constraints until the package reports zero degrees of freedom.'],
        ['The package refuses a dimension',
          'That dimension is already implied by existing constraints',
          'Remove the redundant constraint rather than forcing the dimension; the sketch is '
          + 'telling you the information is already there.']
      ],
      safety: [],
      exercises: [
        'Constrain a rectangular plate so that changing its width keeps the holes centred.',
        'Explain why geometric constraints should be applied before dimensional ones.'
      ],
      quiz: [
        { q: 'What is a fully constrained sketch?',
          options: ['One with zero remaining degrees of freedom', 'One drawn to scale',
            'One with no curves', 'One with many dimensions'],
          a: 0,
          why: 'Nothing in it can move without a dimension being changed, which is what makes '
            + 'it safe to build on.' },
        { q: 'Why does constraining matter for ARSTNR specifically?',
          options: ['It makes drawings prettier',
            'The motor is not chosen until level 04, so mounting geometry will change and '
            + 'should update from one number', 'It is required by the specification',
            'It reduces file size'],
          a: 1,
          why: 'Designs in this project change as later levels fix components. Constrained '
            + 'sketches absorb that; raw lines have to be redrawn.' }
      ],
      summary: 'A 2D sketch is geometry plus constraints. Geometric constraints capture intent, '
        + 'dimensional ones carry the numbers you will change, and the target is zero degrees of '
        + 'freedom. 2D suits flat fabricated parts; spatial fit needs 3D.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 3, and clause 4.6 FR-063 on CAD resources, which '
        + 'this academy does not meet: no CAD file ships with it.'],
      done: ['You can produce a fully constrained sketch that updates correctly from a single '
        + 'dimension change.']
    },
    {
      slug: '3d-cad', topic: '3D CAD', minutes: 35,
      title: '3D modelling, and the discipline of a feature tree',
      intro: '3D CAD earns its keep when parts have to fit together. The cost is that a model '
        + 'built carelessly becomes unmaintainable, and the cause is almost always the same.',
      objectives: [
        'Build a solid from sketched features: extrude, revolve, cut and fillet.',
        'Explain what a feature tree is and why its order matters.',
        'Avoid the dependency trap that breaks models when a sketch changes.'
      ],
      pre: ['2D CAD.'],
      tools: ['Any parametric 3D CAD package. FreeCAD is free and open source; this academy '
        + 'ships no model and installs nothing.'],
      parts: [],
      terms: [
        ['Feature tree', 'The ordered list of operations that builds a part. Each depends on '
          + 'what came before.'],
        ['Topological naming', 'The problem that arises when a feature refers to a face or edge '
          + 'by an internal name that changes when earlier features change.']
      ],
      explain: [
        'A parametric 3D model is built as a sequence: sketch a profile, extrude it into a '
        + 'solid, sketch on a face, cut a hole, add a fillet. The sequence is the feature tree, '
        + 'and the model is rebuilt from it every time something changes. That rebuild is the '
        + 'power and the hazard.',
        'The hazard is dependency. If you sketch a hole on a face that was created by an '
        + 'earlier fillet, and then change the fillet, the face the hole referred to may no '
        + 'longer exist in the same form, and the model breaks in a way that is tedious to '
        + 'repair. This is the topological naming problem and it affects every parametric '
        + 'package to some degree. The defence is to sketch on datum planes and original faces '
        + 'wherever possible, and to put cosmetic features such as fillets and chamfers at the '
        + 'end of the tree where nothing depends on them.',
        'Model in the order a machinist would work: the overall block, then the major cuts, '
        + 'then the holes, then the finishing features. This tends to produce a tree whose '
        + 'dependencies run in one direction, which is exactly what makes it maintainable.',
        'For ARSTNR, the parts worth modelling in 3D are the ones whose fit is in question: the '
        + 'chassis and its mounting points, the seedling rack, and the picking and planting '
        + 'mechanisms where linkage motion has to be checked for interference. A flat bracket '
        + 'does not need a 3D model, and modelling it anyway is a way of spending an evening '
        + 'without advancing the project.'
      ],
      fig: {
        k: 'chain',
        nodes: ['Sketch the base profile on a datum plane', 'Extrude to a solid',
          'Cut the major openings', 'Sketch holes on original faces',
          'Add fillets and chamfers last', 'Change a dimension: the tree rebuilds'],
        caption: 'A feature tree ordered so that dependencies run one way. Cosmetic features '
          + 'go at the end, where nothing refers to them, which is what keeps a rebuild from '
          + 'breaking.'
      },
      formulas: [],
      steps: [
        'Decide what the part must fit to, and model that interface first.',
        'Sketch on datum planes rather than on created faces where you can.',
        'Build the bulk, then the cuts, then the holes.',
        'Add fillets and chamfers at the end of the tree.',
        'Change a driving dimension and confirm the model rebuilds without errors.'
      ],
      code: null,
      experiment: 'Model a simple bracket with a fillet early in the tree and a hole sketched '
        + 'on the filleted face. Change the fillet radius and observe what happens. Then rebuild '
        + 'the same part with the fillet last.',
      expect: ['The first model breaks or misplaces the hole; the second rebuilds cleanly. The '
        + 'difference is entirely the tree order.'],
      trouble: [
        ['The model breaks after changing an early dimension',
          'A later feature depends on geometry that the change destroyed',
          'Move cosmetic features to the end and re-anchor sketches to datum planes.']
      ],
      safety: [],
      exercises: [
        'Model a motor mount as a block with a bore, four tapped holes and a fillet, ordered so '
        + 'that changing the bore diameter rebuilds cleanly.',
        'Name two ARSTNR parts that justify 3D modelling and two that do not.'
      ],
      quiz: [
        { q: 'Why should fillets go at the end of a feature tree?',
          options: ['The standard requires it',
            'They are quick to compute',
            'Nothing should depend on them, so changing them cannot break later features', 'They look better'],
          a: 2,
          why: 'Features that other features refer to should be stable. Fillets change often '
            + 'and alter faces, so nothing should be anchored to them.' },
        { q: 'What is the topological naming problem?',
          options: ['Files cannot be renamed',
            'Units are inconsistent between packages', 'Parts with similar names get confused', 'A feature refers to a face or edge whose identity changes when earlier features '
            + 'change'],
          a: 3,
          why: 'The reference is to an internally named entity, and a rebuild can rename or '
            + 'remove it, breaking everything that referred to it.' }
      ],
      summary: 'A 3D model is a feature tree rebuilt on every change. Order it so dependencies '
        + 'run one way: bulk, cuts, holes, then cosmetic features. Sketch on datum planes rather '
        + 'than created faces. Model the parts whose fit is in question and not the flat '
        + 'brackets.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 4, and clause 4.6 FR-058, which asks for 3D model '
        + 'viewing. This academy has no 3D viewer and says so.'],
      done: ['You can build a 3D part whose tree survives a change to an early dimension.']
    },
    {
      slug: 'mechanical-assemblies', topic: 'Mechanical assemblies', minutes: 35,
      title: 'Putting parts together: mates, interference and the order of assembly',
      intro: 'Parts that are each correct can still refuse to go together. An assembly model is '
        + 'how you find that out before the metal is cut.',
      objectives: [
        'Build an assembly from parts using mating constraints.',
        'Check for interference and for assembly order problems.',
        'Produce an exploded view and a parts list from an assembly.'
      ],
      pre: ['3D CAD.'],
      tools: ['A parametric 3D CAD package with an assembly workbench'],
      parts: [],
      terms: [
        ['Mate', 'A constraint between two parts: coincident faces, concentric axes, a fixed '
          + 'distance or angle.'],
        ['Interference', 'Two parts occupying the same space. A model finds it; a workshop '
          + 'finds it more expensively.'],
        ['Exploded view', 'An assembly drawn with parts separated along their assembly '
          + 'directions, used to show how it goes together.']
      ],
      explain: [
        'An assembly joins parts with mates: a face coincident with a face, an axis concentric '
        + 'with an axis, a distance or an angle held. As in sketching, the aim is to remove '
        + 'degrees of freedom until each part is located, except where motion is intended: a '
        + 'linkage is deliberately left with the degrees of freedom it needs to move, and the '
        + 'model is then dragged through its range.',
        'Interference checking is the first payoff. Most packages will list pairs of parts that '
        + 'overlap and by how much. The second and larger payoff is checking a moving mechanism '
        + 'through its whole travel, because a linkage that clears at both ends can foul in the '
        + 'middle. The ARSTNR picking mechanism is exactly this kind of part.',
        'Assembly order is the payoff people discover too late. A model will happily show a '
        + 'bolt in a hole that no hand or spanner could ever reach. Walk the assembly in the '
        + 'order it will really be built and ask at each step whether the fastener can be '
        + 'reached, whether the part can be slid into place, and whether anything already fitted '
        + 'has to come off again later for maintenance.',
        'From a finished assembly come two deliverables level 16 asks for: the exploded view, '
        + 'which is the assembly instruction, and the parts list, which is the start of the bill '
        + 'of materials in level 14. Both fall out of a well-built assembly and both have to be '
        + 'made by hand if the assembly was never modelled.'
      ],
      fig: {
        k: 'loop',
        nodes: ['Mate the parts', 'Check interference',
          'Drive the mechanism through its full travel', 'Walk the assembly order',
          'Fix the part, not the model'],
        caption: 'The assembly check cycle. The last box is the point: an interference found '
          + 'here is a drawing edit, and the same interference found in the workshop is a '
          + 'remake.'
      },
      formulas: [],
      steps: [
        'Fix one part as the ground: usually the chassis.',
        'Mate each further part with the minimum constraints that locate it.',
        'Leave intended motion free and drive it through its range.',
        'Run an interference check at several positions, not just one.',
        'Walk the build order and check tool access for every fastener.',
        'Produce the exploded view and the parts list.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['Parts interfere only part-way through a motion',
          'Interference was checked at the end positions only',
          'Step the mechanism through its travel in increments and check at each.'],
        ['A bolt cannot be reached with any spanner',
          'Assembly order and tool access were never considered',
          'Model the tool envelope as a simple cylinder and check it against the assembly.']
      ],
      safety: [],
      exercises: [
        'Assemble a wheel, hub and motor mount and check for interference at full steering lock.',
        'Write the assembly order for the drive corner, noting any part that must be fitted '
        + 'before another.'
      ],
      quiz: [
        { q: 'Why check interference through a motion rather than at its ends?',
          options: ['Because a linkage that clears at both ends can still foul in the middle',
            'Because packages only check mid-travel',
            'To save computation', 'Because the ends are usually fine'],
          a: 0,
          why: 'The swept path, not the extreme positions, is what has to be clear.' },
        { q: 'What two level 16 deliverables fall out of a good assembly model?',
          options: ['The firmware and the schematic',
            'The exploded view and the parts list', 'The test plan and the manual',
            'The route file and the model'],
          a: 1,
          why: 'Both are generated from the assembly; without one, both must be produced by '
            + 'hand.' }
      ],
      summary: 'Mate parts until each is located, leave intended motion free and drive it, '
        + 'check interference across the whole travel, and walk the assembly order for tool '
        + 'access. The exploded view and the parts list come out of the result.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 5, clause 4.6 FR-060, and clause 3.16 items 3 and '
        + '5 for the CAD and bill of materials deliverables.'],
      done: ['You can assemble a mechanism, find an interference through its travel, and '
        + 'produce the exploded view and parts list.']
    },
    {
      slug: 'structural-materials', topic: 'Structural materials', minutes: 30,
      title: 'Choosing a material: four properties and the one that usually decides',
      intro: 'Material selection sounds like a deep subject and for this machine it comes down '
        + 'to four numbers and a corrosion question that a paddy answers for you.',
      objectives: [
        'Compare materials by strength, stiffness, density and corrosion resistance.',
        'Use specific strength and specific stiffness to compare fairly.',
        'Choose materials for the ARSTNR chassis, rack and fasteners with reasons.'
      ],
      pre: ['Level 02 force and torque.'],
      tools: [],
      parts: [],
      terms: [
        ['Yield strength', 'The stress at which a material stops springing back and takes a '
          + 'permanent set. The usual design limit.'],
        ['Youngs modulus', 'Stiffness: stress divided by strain in the elastic region. It '
          + 'decides deflection, not strength.'],
        ['Specific strength', 'Strength divided by density. The fair comparison when weight '
          + 'matters.'],
        ['Galvanic corrosion', 'Accelerated corrosion where two dissimilar metals touch in the '
          + 'presence of an electrolyte. Standing water in a paddy is an electrolyte.']
      ],
      explain: [
        'Four properties cover most decisions. Yield strength says when a part takes a '
        + 'permanent bend. Youngs modulus says how much it deflects before that, and is a '
        + 'separate question: a part can be strong and floppy. Density decides what the '
        + 'structure costs you in weight, which on this machine feeds straight back into ground '
        + 'pressure and battery size. Corrosion resistance decides whether it survives a season '
        + 'in wet soil.',
        'Compare fairly by dividing by density. Steel is roughly three times as dense as '
        + 'aluminium and roughly three times as stiff, so for the same mass of material an '
        + 'aluminium section can be made thicker and comes out stiffer in bending than a steel '
        + 'one. This is why aircraft and bicycles are aluminium even though steel is stronger '
        + 'per unit volume, and it is the single most useful idea in material selection.',
        'For a paddy the corrosion question dominates the margins. Standing water with '
        + 'fertiliser in it is a decent electrolyte, and a steel frame with aluminium brackets '
        + 'bolted on with stainless fasteners is a galvanic cell with three different metals in '
        + 'it. The practical answers are: use one structural metal wherever possible, isolate '
        + 'dissimilar metals with a nylon washer or a coating where you cannot, and prefer '
        + 'stainless or properly galvanised fasteners because they are small, cheap and the '
        + 'first things to seize.',
        'For ARSTNR the defensible choices are a welded or bolted steel chassis for cost and '
        + 'repairability, aluminium for the seedling rack where weight sits high and matters '
        + 'most for stability, stainless fasteners throughout, and plastics for the enclosure '
        + 'where corrosion resistance and electrical isolation both help. Every one of those is '
        + 'a trade rather than a fact, and level 16 asks you to defend the ones you make.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Material', 'Yield, MPa', 'E, GPa', 'Density, kg/m³'],
        rows: ['Mild steel S275', 'Stainless 304', 'Aluminium 6061-T6', 'Aluminium 5083',
          'Structural plastic, glass-filled nylon'],
        cells: [
          ['About 275', 'About 210', 'About 7850'],
          ['About 215', 'About 193', 'About 8000'],
          ['About 240', 'About 69', 'About 2700'],
          ['About 145', 'About 71', 'About 2660'],
          ['About 80 to 150', 'About 6 to 10', 'About 1400']
        ],
        caption: 'Typical published values for common structural materials. These are nominal '
          + 'figures for comparison and vary with temper, section and supplier; a design must '
          + 'use the actual data sheet for the material actually bought.'
      },
      formulas: [
        { name: 'Specific strength', expr: 'σ_y / ρ',
          note: 'For 6061-T6: 240e6 / 2700 = 88.9 kN·m/kg. For S275 steel: 275e6 / 7850 = 35.0. '
            + 'Aluminium is about 2.5 times better on this measure.' },
        { name: 'Specific stiffness', expr: 'E / ρ',
          note: 'Steel 210e9/7850 = 26.8 MN·m/kg; aluminium 69e9/2700 = 25.6. Almost identical, '
            + 'which is why thicker aluminium sections win on bending stiffness for equal mass.' }
      ],
      steps: [
        'List what the part must do: carry what load, deflect how little, survive what.',
        'Check strength first, then stiffness, then weight.',
        'Divide by density to compare materials fairly.',
        'Ask the corrosion question last and let it veto.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['Aluminium brackets on a steel frame corrode badly at the joints after one season',
          'Galvanic corrosion in an electrolyte',
          'Isolate with nylon washers and shouldered bushes, or use the same metal throughout.']
      ],
      safety: [
        'Cutting and grinding any of these produces hot particles and respirable dust. Level 03 '
        + 'fabrication lessons cover the protection required, and clause 14.3 names the hazard.'
      ],
      exercises: [
        'Compute specific strength and specific stiffness for 6061-T6 and S275 and say what '
        + 'each result implies for a chassis.',
        'Identify every dissimilar-metal joint in a design that uses a steel frame, aluminium '
        + 'rack and stainless bolts, and say how you would isolate each.'
      ],
      quiz: [
        { q: 'Steel and aluminium have nearly equal specific stiffness. What follows?',
          options: ['Stiffness does not matter',
            'They deflect identically whatever the section', 'For the same mass, a thicker aluminium section is stiffer in bending than a '
            + 'thinner steel one', 'Aluminium is always better'],
          a: 2,
          why: 'Bending stiffness grows fast with section depth, so the extra thickness '
            + 'affordable in aluminium at equal mass wins.' },
        { q: 'Why is galvanic corrosion a particular concern for this machine?',
          options: ['Because it vibrates',
            'Because it uses electricity',
            'Because it works in the sun', 'Because standing water with fertiliser in it is a good electrolyte'],
          a: 3,
          why: 'Galvanic action needs two metals and an electrolyte. A flooded, fertilised '
            + 'field supplies the electrolyte continuously.' }
      ],
      summary: 'Strength, stiffness, density and corrosion. Divide by density to compare '
        + 'fairly, which is why aluminium competes with steel despite being weaker. In a paddy '
        + 'the corrosion question decides the details: one structural metal where possible, '
        + 'isolation where not, stainless fasteners throughout.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 6. Material values are typical published figures '
        + 'and must be replaced with the data sheet for the material actually purchased.'],
      done: ['You can choose a material for a stated part and defend it on four properties plus '
        + 'corrosion.']
    },
    {
      slug: 'steel-and-aluminum', topic: 'Steel and aluminum', minutes: 30,
      title: 'Working with the two metals this machine is made of',
      intro: 'Steel and aluminium behave differently under a saw, a drill and a welder, and the '
        + 'differences decide what a small workshop can actually build.',
      objectives: [
        'Choose between steel and aluminium for a given ARSTNR part.',
        'Describe how each behaves when cut, drilled, welded and finished.',
        'Explain why aluminium fatigue behaviour differs from steel in a way that matters.'
      ],
      pre: ['Structural materials.'],
      tools: ['Hacksaw or bandsaw, drill, files'],
      parts: ['Offcuts of mild steel and aluminium section'],
      terms: [
        ['Fatigue limit', 'A stress below which steel can endure very many cycles without '
          + 'failing. Aluminium alloys have no comparable limit.'],
        ['Heat-affected zone', 'The region beside a weld whose properties were changed by the '
          + 'heat. In heat-treated aluminium it is weaker than the parent metal.'],
        ['Anodising', 'An electrochemical oxide layer on aluminium that improves corrosion '
          + 'resistance and hardness.']
      ],
      explain: [
        'Mild steel is cheap, strong, easy to weld with ordinary equipment, easy to drill, and '
        + 'rusts the moment it is left wet. For a field machine it is a good structural choice '
        + 'precisely because a village workshop can cut it, weld it and repair it in the middle '
        + 'of a season, which is the availability argument from level 01. It must be painted or '
        + 'galvanised, and the coating must be repaired wherever it is cut or drilled.',
        'Aluminium is light, corrosion resistant without coating, and pleasant to machine, and '
        + 'it is harder to work in two specific ways. Welding it needs AC TIG or MIG with a '
        + 'spool gun and an argon supply, which is not in every workshop, and the weld softens '
        + 'the heat-affected zone of heat-treated alloys such as 6061-T6, so a welded joint can '
        + 'be substantially weaker than the parent metal. Bolted aluminium construction sidesteps '
        + 'this entirely and is usually the right answer for a small project.',
        'The fatigue difference matters on a vehicle that vibrates for hours. Steel has a '
        + 'fatigue limit: below a certain stress it survives effectively indefinitely. '
        + 'Aluminium alloys do not; every cycle does some damage and a part will eventually fail '
        + 'at any stress if cycled enough. In practice this means aluminium parts carrying '
        + 'cyclic load need generous radii, no sharp corners and lower working stresses than a '
        + 'first-principles strength calculation would suggest.',
        'Practical workshop notes: aluminium clogs a file and a saw blade unless lubricated, '
        + 'and wax or paraffin fixes it. It drills faster than steel and grabs at breakthrough, '
        + 'so clamp the work. Both metals cut with abrasive discs throw hot particles. And '
        + 'stainless fasteners in aluminium can seize by galling, which anti-seize compound '
        + 'prevents.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Property', 'Mild steel', 'Aluminium 6061-T6', 'Consequence for ARSTNR'],
        rows: ['Weight for equal strength', 'Welding', 'Corrosion', 'Fatigue', 'Workshop repair'],
        cells: [
          ['Heavier', 'Lighter for the same strength', 'Rack in aluminium keeps the CG low in '
            + 'effect by weighing less up high'],
          ['Easy with common equipment', 'Needs AC TIG or spool gun; HAZ is softened',
            'Bolt aluminium, weld steel'],
          ['Rusts; must be coated', 'Self-protecting oxide; can be anodised',
            'Steel frame must be painted and the paint repaired at every cut'],
          ['Has a fatigue limit', 'No fatigue limit; damage accumulates',
            'Generous radii and lower working stress on aluminium parts that vibrate'],
          ['Any workshop', 'Fewer workshops can weld it', 'Steel favours in-season repair']
        ],
        caption: 'The practical differences that decide which metal goes where on this machine.'
      },
      formulas: [],
      steps: [
        'Decide whether the part is welded or bolted. If welded and you lack aluminium welding, '
        + 'the decision is made.',
        'Check whether the part carries cyclic load. If so, favour steel or design aluminium '
        + 'conservatively with generous radii.',
        'Check whether weight sits high on the machine. If so, aluminium buys stability.',
        'Plan the corrosion protection before cutting, not after.'
      ],
      code: null,
      experiment: 'Cut and drill an offcut of each metal with the same tools. Note the '
        + 'difference in effort, in swarf, and in how aluminium grabs at breakthrough.',
      expect: ['Aluminium cuts faster and clogs the blade; steel cuts slower and more steadily. '
        + 'Aluminium grabs the drill at breakthrough unless the work is clamped.'],
      trouble: [
        ['A welded aluminium bracket fails near the weld',
          'The heat-affected zone of a heat-treated alloy is weaker than the parent metal',
          'Bolt rather than weld, move the joint away from the loaded section, or use a '
          + 'weldable alloy such as 5083 that is not heat-treated.'],
        ['A stainless bolt seizes solid in an aluminium thread',
          'Galling between stainless and aluminium',
          'Use anti-seize compound, and consider a helical insert in parts that come apart '
          + 'often.']
      ],
      safety: [
        'Cutting and grinding throw hot particles: eye protection is mandatory. Aluminium dust '
        + 'and fine swarf are flammable. Welding fume from either metal requires extraction or '
        + 'open air. Clause 14.3 names cutting and welding hazards explicitly.'
      ],
      exercises: [
        'Decide, with reasons, whether the seedling rack and the chassis should each be steel '
        + 'or aluminium.',
        'Explain why an aluminium part carrying vibration needs a lower working stress than its '
        + 'yield strength suggests.'
      ],
      quiz: [
        { q: 'Why can a welded 6061-T6 joint be much weaker than the parent metal?',
          options: ['The heat of welding softens the heat-affected zone of a heat-treated alloy',
            'Aluminium cannot be welded at all',
            'The weld traps hydrogen', 'The filler is weaker'],
          a: 0,
          why: 'The temper that gives 6061-T6 its strength is destroyed by weld heat in the '
            + 'zone beside the bead.' },
        { q: 'What follows from aluminium having no fatigue limit?',
          options: ['It cannot be used on vehicles',
            'A cyclically loaded aluminium part needs generous radii and conservative stresses',
            'It must always be anodised', 'It must be welded rather than bolted'],
          a: 1,
          why: 'Damage accumulates at any stress level, so stress concentrations and high '
            + 'working stresses are far more costly than in steel.' }
      ],
      summary: 'Steel is cheap, weldable anywhere, repairable in season and rusts. Aluminium is '
        + 'light, self-protecting, hard to weld well and has no fatigue limit. Weld the steel '
        + 'frame, bolt the aluminium rack, use stainless fasteners with anti-seize, and plan the '
        + 'coating before the first cut.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 7, and clause 14.3 on cutting and welding '
        + 'hazards.'],
      done: ['You can assign each major ARSTNR structural part to a metal and defend both the '
        + 'choice and the joining method.']
    },
    {
      slug: 'shafts', topic: 'Shafts', minutes: 30,
      title: 'Shafts: torsion, bending and the stress raiser that breaks them',
      intro: 'A shaft is the simplest loaded component in the machine and it still fails in a '
        + 'predictable place, which is wherever the designer put a sharp corner.',
      objectives: [
        'Compute torsional stress and angle of twist in a solid shaft.',
        'Explain why a hollow shaft is more efficient in torsion than a solid one.',
        'Identify stress raisers and say how to reduce them.'
      ],
      pre: ['Level 02 torque.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Polar second moment of area', 'A geometric property, J, that says how a section '
          + 'resists twisting. For a solid circle it is π d⁴ / 32.'],
        ['Stress raiser', 'A geometric feature that locally multiplies stress: a sharp corner, '
          + 'a keyway, a sudden change of diameter.']
      ],
      explain: [
        'A shaft carrying torque T has a maximum shear stress at its surface of τ = T r / J, '
        + 'with r the outer radius and J the polar second moment of area. For a solid circular '
        + 'shaft J = π d⁴ / 32, and the fourth power is the headline: a 20 mm shaft resists '
        + 'twisting about 2.44 times as well as a 16 mm one, from only a quarter more diameter.',
        'That fourth power also explains hollow shafts. Material near the axis contributes '
        + 'almost nothing to torsional resistance because it is at a small radius, so removing '
        + 'the middle costs little strength and saves real weight. A tube with 20 mm outside '
        + 'and 14 mm inside diameter keeps about 76 % of the solid shaft&rsquo;s J for about 51 % of '
        + 'the material. For a machine where weight feeds back into ground pressure and battery '
        + 'size, that is a trade worth making wherever a tube can be fitted.',
        'Shafts in this machine also bend. A wheel shaft carries the vertical load of the '
        + 'machine as a bending moment as well as the drive torque as torsion, and the two '
        + 'combine. A full treatment uses a combined-stress criterion; for a student design the '
        + 'practical approach is to size generously, use a stepped shaft with the largest '
        + 'diameter where the bending moment is greatest, and check deflection as well as '
        + 'stress.',
        'The failures happen at stress raisers. A square-cornered step in diameter can multiply '
        + 'the local stress by two or more; a sharp-cornered keyway is worse. The fixes are '
        + 'cheap: a generous fillet radius at every change of section, rounded keyway ends, and '
        + 'no sharp tool marks, since a machining groove is itself a stress raiser. Most shaft '
        + 'failures in amateur machines are fatigue cracks that started at a corner nobody '
        + 'rounded.'
      ],
      formulas: [
        { name: 'Torsional shear stress', expr: 'τ = T r / J,  J_solid = π d⁴ / 32',
          note: 'T in N·m, r and d in m, J in m⁴, τ in Pa. The fourth power means diameter is '
            + 'by far the strongest lever.' },
        { name: 'Angle of twist', expr: 'θ = T L / (G J)',
          note: 'L the length, G the shear modulus, about 79 GPa for steel and 26 GPa for '
            + 'aluminium. θ in radians.' },
        { name: 'Hollow shaft', expr: 'J = π (d_o⁴ − d_i⁴) / 32',
          note: 'For 20 mm outside and 14 mm inside: J is 76 % of the solid value for 51 % of '
            + 'the cross-sectional area.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Shaft diameter, mm',
        ylabel: 'Polar second moment J, relative to 16 mm',
        series: [
          { name: 'Solid shaft, J ∝ d⁴', pts: [[12, 0.32], [14, 0.59], [16, 1.0], [18, 1.60],
            [20, 2.44], [22, 3.57], [25, 5.96]] }
        ],
        caption: 'Torsional resistance against diameter, normalised to a 16 mm solid shaft. The '
          + 'fourth-power law means a small increase in diameter buys a large increase in '
          + 'capacity. Computed from π d⁴ / 32.'
      },
      steps: [
        'Find the maximum torque the shaft carries, from the drivetrain calculation in level 02.',
        'Choose a trial diameter and compute J.',
        'Compute the surface shear stress and compare with the material allowable, with a '
        + 'safety factor.',
        'Check the angle of twist over the shaft length.',
        'Put a fillet at every change of section and round the ends of any keyway.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['A shaft fails at a step in diameter after a period of running',
          'Fatigue crack started at a sharp corner acting as a stress raiser',
          'Replace with a shaft having a generous fillet at the step. A radius of about a tenth '
          + 'of the smaller diameter is a reasonable starting point.']
      ],
      safety: [
        'Rotating shafts are a clause 14.3 hazard: entanglement and pinch points. Any exposed '
        + 'shaft must be guarded before the machine is run, and maintenance must isolate the '
        + 'drive first.'
      ],
      exercises: [
        'A wheel shaft carries 8.1 N·m. For a 16 mm solid steel shaft, compute J and the '
        + 'maximum shear stress in MPa.',
        'Compute J for a 20 mm by 14 mm tube and compare it with a 16 mm solid shaft by both '
        + 'stiffness and mass.'
      ],
      quiz: [
        { q: 'Why does removing the core of a shaft cost little torsional strength?',
          options: ['Because torque acts only on the surface',
            'The core carries no load at all', 'Material near the axis is at small radius, and torsional contribution scales with '
            + 'the fourth power of radius',
            'Because the core is softer'],
          a: 2,
          why: 'J integrates r² dA, so inner material contributes very little. Removing it '
            + 'saves mass out of proportion to the strength lost.' },
        { q: 'Where do shafts usually fail?',
          options: ['At the bearing', 'At the greatest diameter', 'In the middle of a plain section', 'At a stress raiser such as a sharp '
            + 'step or keyway corner'],
          a: 3,
          why: 'Local geometry multiplies stress, and a fatigue crack starts where the '
            + 'multiplied stress is highest.' }
      ],
      summary: 'τ = T r / J with J = π d⁴ / 32: diameter is a fourth-power lever, and a tube '
        + 'keeps most of the strength for half the material. Shafts bend as well as twist, and '
        + 'they fail at stress raisers, so fillet every step and round every keyway.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 8.'],
      done: ['You can size a shaft for a known torque and name where it will fail if you do not '
        + 'fillet it.'],
      calcs: ['arstnr-shaft']
    },
    {
      slug: 'bearings', topic: 'Bearings', minutes: 30,
      title: 'Bearings: choosing them, mounting them, and keeping the mud out',
      intro: 'Bearings are bought, not designed, and the engineering is in choosing the right '
        + 'one, mounting it correctly and sealing it. In a flooded field the sealing is the '
        + 'whole problem.',
      objectives: [
        'Distinguish radial, axial and combined loads and choose a bearing type for each.',
        'Apply the basic life equation to a chosen bearing.',
        'Specify mounting and sealing suitable for a wet, dirty environment.'
      ],
      pre: ['Shafts.'],
      tools: ['A calculator', 'Bearing manufacturer catalogue data'],
      parts: [],
      terms: [
        ['Radial load', 'A load perpendicular to the shaft axis, such as the machine weight on '
          + 'a wheel shaft.'],
        ['Axial or thrust load', 'A load along the shaft axis, such as a side force on a '
          + 'steered wheel.'],
        ['Dynamic load rating C', 'A catalogue figure: the load at which a bearing reaches one '
          + 'million revolutions of basic rating life.'],
        ['Labyrinth seal', 'A non-contacting seal made of a tortuous gap, used alongside a lip '
          + 'seal to keep water and grit away from it.']
      ],
      explain: [
        'Deep-groove ball bearings take radial load and a modest amount of axial load, are cheap '
        + 'and are right for most of this machine. Angular contact and taper roller bearings '
        + 'take combined radial and axial load properly and are what a steered wheel hub wants. '
        + 'Plain bearings and bushes take radial load, tolerate shock and dirt better than '
        + 'rolling elements, and suit slow oscillating joints such as a linkage pivot on the '
        + 'planting mechanism.',
        'The basic rating life equation is L10 = (C / P)³ in millions of revolutions for ball '
        + 'bearings, where C is the catalogue dynamic load rating and P the equivalent dynamic '
        + 'load. The cube is the thing to notice: halving the load multiplies the life by eight. '
        + 'For a slow agricultural machine the computed life is usually enormous, which is the '
        + 'honest finding: these bearings will not fail by fatigue. They will fail by '
        + 'contamination.',
        'That is why sealing dominates. Water and fine silt get past a single lip seal, wash out '
        + 'the grease and turn the bearing into a lapping machine. The standard answers are a '
        + 'sealed-for-life bearing with a secondary lip seal outboard of it, a labyrinth or '
        + 'slinger to keep direct water off the lip seal, and a grease path that lets fresh '
        + 'grease push contamination outwards rather than inwards.',
        'Mounting matters too. A bearing needs one end of the shaft located and the other free '
        + 'to move axially with thermal expansion, or the two will fight. Press fit the ring '
        + 'that rotates relative to the load and use a transition fit on the other; press on the '
        + 'correct ring only, never drive a load through the balls, and support the inner ring '
        + 'when pressing onto a shaft. A bearing that was hammered in has already been damaged '
        + 'before it ever turns.'
      ],
      formulas: [
        { name: 'Basic rating life', expr: 'L10 = (C / P)³ million revolutions',
          note: 'Ball bearings; the exponent is 10/3 for roller bearings. C from the catalogue, '
            + 'P the equivalent dynamic load.' },
        { name: 'Life in hours', expr: 'L10h = L10 × 10⁶ / (60 n)',
          note: 'n in rev/min. At 100 rev/min, one million revolutions is 167 hours.' }
      ],
      fig: {
        k: 'matrix',
        cols: ['Type', 'Radial', 'Axial', 'Where on ARSTNR'],
        rows: ['Deep groove ball', 'Angular contact', 'Taper roller', 'Plain bush',
          'Sealed flange unit'],
        cells: [
          ['Good', 'Modest', 'General shafts and idlers'],
          ['Good', 'Good, one direction', 'Steering kingpin'],
          ['Very good', 'Very good', 'Wheel hubs carrying side loads'],
          ['Good, tolerant of dirt', 'Poor', 'Slow linkage pivots on the planter'],
          ['Good', 'Modest', 'Bolt-on wheel shafts, easy to seal and replace']
        ],
        caption: 'Bearing types against the loads they take, and where each belongs on this '
          + 'machine. In a paddy the sealing arrangement matters more than the type.'
      },
      steps: [
        'Resolve the loads at the bearing into radial and axial components.',
        'Choose a type that takes both.',
        'Look up C and compute L10, then convert to hours at the working speed.',
        'Specify the sealing: sealed bearing, outboard lip seal, and a slinger or labyrinth if '
        + 'water can reach it directly.',
        'Specify the fits, and which bearing is located and which is free.'
      ],
      code: null,
      experiment: 'Spin a new sealed bearing by hand, then one recovered from a muddy machine. '
        + 'The difference in drag and the grittiness are what contamination does.',
      expect: ['The contaminated bearing feels rough and drags, long before it has done anything '
        + 'like its calculated fatigue life.'],
      trouble: [
        ['Bearings fail after one wet season despite an enormous calculated life',
          'Contamination, not fatigue. Water and silt washed the grease out',
          'Improve the sealing: add an outboard lip seal and a slinger, and re-grease on a '
          + 'schedule rather than on failure.'],
        ['A new bearing is noisy from the first run',
          'It was pressed on through the balls', 'Press only on the ring being fitted, with a '
          + 'tube that bears on that ring alone.']
      ],
      safety: [
        'Pressing bearings stores energy; use a press with a guard rather than a hammer. '
        + 'Rotating shafts and their bearings are a clause 14.3 entanglement hazard and must be '
        + 'guarded.'
      ],
      exercises: [
        'A bearing with C = 9.95 kN carries an equivalent load of 700 N at 100 rev/min. Compute '
        + 'L10 in millions of revolutions and in hours.',
        'Design the sealing arrangement for a wheel shaft that will be half-submerged.'
      ],
      quiz: [
        { q: 'A ball bearing&rsquo;s load is halved. What happens to its basic rating life?',
          options: ['It multiplies by eight', 'It halves', 'It is unchanged', 'It doubles'],
          a: 0,
          why: 'L10 = (C/P)³, so halving P multiplies the life by 2³ = 8.' },
        { q: 'Why do bearings on this machine usually fail?',
          options: ['Fatigue from the calculated load', 'Contamination by water and silt',
            'Overspeed', 'Corrosion of the shaft'],
          a: 1,
          why: 'The computed fatigue life for a slow machine is very long. The grease gets '
            + 'washed out and the bearing laps itself to death long before that.' }
      ],
      summary: 'Choose a type for the load direction, compute L10 = (C/P)³ and find that it is '
        + 'enormous, then spend the effort where the failures actually come from: sealing, '
        + 'greasing and correct fits. Press on the right ring and never through the balls.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 9. The life equation is the ISO 281 basic rating '
        + 'life; manufacturer catalogues give C for each bearing.'],
      done: ['You can select, size and seal a bearing for a wheel shaft that works in standing '
        + 'water.'],
      calcs: ['arstnr-bearing']
    },
    {
      slug: 'gears', topic: 'Gears', minutes: 35,
      title: 'Gears and reduction: getting motor speed down to wheel speed',
      intro: 'A motor that is efficient runs fast and weakly; a wheel needs slow and strong. '
        + 'Everything between them is reduction, and the choices have consequences beyond the '
        + 'ratio.',
      objectives: [
        'Compute gear ratios, including compound trains.',
        'Compare spur, helical, bevel, worm and planetary arrangements.',
        'Explain backlash and why it matters for position control.'
      ],
      pre: ['Level 02 angular motion and torque.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Module', 'A gear&rsquo;s tooth size: pitch diameter divided by number of teeth. Two gears '
          + 'mesh only if they share a module.'],
        ['Backlash', 'The free play between meshed teeth. Harmless in a drive, destructive in a '
          + 'position loop.'],
        ['Self-locking', 'A worm drive property where the output cannot back-drive the input. '
          + 'Useful for holding, and it means the drive cannot be pushed by hand.']
      ],
      explain: [
        'A gear ratio is the ratio of teeth: a 60-tooth gear driven by a 15-tooth pinion is 4:1, '
        + 'reducing speed by four and multiplying torque by four less losses. Compound trains '
        + 'multiply: two 4:1 stages give 16:1. Large single-stage ratios need a very large gear, '
        + 'so a 30:1 reduction is usually two or three stages or a planetary set.',
        'Spur gears are simple, efficient and noisy, with the whole tooth engaging at once. '
        + 'Helical gears engage gradually, run quieter and carry more load for the same size, '
        + 'and generate an axial thrust the bearings must take. Bevel gears turn a corner. Worm '
        + 'drives give a very large ratio in one compact stage and are inefficient, often well '
        + 'under 70 %, and often self-locking. Planetary sets give high ratios in line with the '
        + 'input shaft at good efficiency, which is why most small gearmotors use them.',
        'Self-locking deserves thought rather than enthusiasm. A worm-driven steering system '
        + 'holds its angle with no power, which is attractive, and it also means the wheels '
        + 'cannot be pushed straight by hand if the machine must be manhandled out of a ditch, '
        + 'and that the mechanism cannot comply with a shock load instead of breaking. For a '
        + 'field machine that is a real trade and should be made deliberately.',
        'Backlash is the free play when the direction reverses. In a wheel drive it is harmless: '
        + 'the wheel is always being driven one way against resistance. In a position loop, such '
        + 'as a steering actuator or a planting arm that must stop at a precise place, backlash '
        + 'appears as a dead zone where commands produce no motion, and a PID controller '
        + 'responds to a dead zone by oscillating. Level 05 covers that symptom; the mechanical '
        + 'answer is a preloaded or anti-backlash arrangement, or putting the position sensor on '
        + 'the output side of the backlash.'
      ],
      formulas: [
        { name: 'Gear ratio', expr: 'N = teeth_driven / teeth_driving',
          note: 'Speed divides by N, torque multiplies by N and by the efficiency.' },
        { name: 'Compound train', expr: 'N_total = N₁ × N₂ × N₃ …',
          note: 'And the efficiencies multiply too, which is how a three-stage box at 0.95 per '
            + 'stage comes out at 0.857.' },
        { name: 'Pitch diameter', expr: 'd = m × z',
          note: 'm the module in mm, z the number of teeth. Centre distance between two meshed '
            + 'gears is (d₁ + d₂) / 2.' }
      ],
      fig: {
        k: 'matrix',
        cols: ['Type', 'Efficiency per stage', 'Ratio per stage', 'Note'],
        rows: ['Spur', 'Helical', 'Bevel', 'Worm', 'Planetary'],
        cells: [
          ['About 0.96 to 0.98', 'Up to about 6:1', 'Simple and noisy; no axial thrust'],
          ['About 0.96 to 0.98', 'Up to about 6:1', 'Quieter, stronger, produces axial thrust'],
          ['About 0.95 to 0.98', 'Up to about 5:1', 'Turns the drive through an angle'],
          ['Often 0.5 to 0.9', 'Up to about 100:1', 'Compact, lossy, often self-locking'],
          ['About 0.95 to 0.98', 'About 3:1 to 10:1', 'In-line, compact, used in most gearmotors']
        ],
        caption: 'Gear types with typical published efficiency and ratio ranges. The worm row '
          + 'is why a compact single-stage reduction can cost a third of the power.'
      },
      steps: [
        'Compute the required overall ratio from motor speed and wheel speed.',
        'Split it into stages that are each achievable.',
        'Multiply the stage efficiencies for the total, and carry that into the power '
        + 'calculation.',
        'Decide whether backlash matters for this axis, and if so, measure and control it.'
      ],
      code: null,
      experiment: 'Hold a gearmotor output still and rock it gently by hand. The free movement '
        + 'before resistance is the backlash of the whole train, referred to the output.',
      expect: ['A small inexpensive gearbox shows degrees of backlash at the output, which is '
        + 'far more than a position loop can ignore.'],
      trouble: [
        ['A position loop oscillates around its target',
          'Backlash gives a dead zone that the integral term winds through',
          'Measure the backlash, put the feedback sensor on the output side of it, and limit '
          + 'the integral term. Level 05 covers the control side.']
      ],
      safety: [
        'Meshing gears are a pinch point and a clause 14.3 hazard. Guard every exposed mesh '
        + 'before the machine is run.'
      ],
      exercises: [
        'A motor runs at 3000 rev/min and the wheel must turn at 100 rev/min. What overall '
        + 'ratio is needed, and how would you split it into stages?',
        'Compute the overall efficiency of a three-stage spur box at 0.97 per stage, and of a '
        + 'single worm stage at 0.65. Which delivers more torque for the same input power?'
      ],
      quiz: [
        { q: 'Two 4:1 stages give what overall ratio?',
          options: ['2:1', '8:1', '16:1', '4:1'],
          a: 2,
          why: 'Compound ratios multiply: 4 × 4 = 16.' },
        { q: 'Why is backlash harmless in a wheel drive but serious in a steering actuator?',
          options: ['Steering gears are smaller',
            'Backlash grows with load',
            'Steering runs faster', 'A wheel drive is always loaded one way, while a position loop reverses and the '
            + 'dead zone makes the controller oscillate'],
          a: 3,
          why: 'The free play only shows when direction reverses, which is exactly what a '
            + 'position loop does near its target.' }
      ],
      summary: 'Ratios are teeth ratios and compound trains multiply, as do their losses. Spur '
        + 'and helical for efficiency, bevel to turn a corner, planetary for compact in-line '
        + 'ratio, worm for a big ratio at a real efficiency cost and possible self-locking. '
        + 'Backlash is harmless in a drive and destructive in a position loop.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 10. Efficiency ranges are typical published '
        + 'figures and vary widely with quality, lubrication and load.'],
      done: ['You can specify a reduction from motor to wheel, state its efficiency, and say '
        + 'whether its backlash matters.'],
      calcs: ['arstnr-drivetrain']
    },
    {
      slug: 'couplings', topic: 'Couplings', minutes: 25,
      title: 'Joining two shafts that are never quite in line',
      intro: 'Two shafts bolted to two separately made brackets are not coaxial, and pretending '
        + 'otherwise destroys bearings. A coupling is how you admit it.',
      objectives: [
        'Distinguish the kinds of misalignment and name a coupling that handles each.',
        'Choose a coupling for a given ARSTNR joint.',
        'Explain why a rigid coupling is usually the wrong answer.'
      ],
      pre: ['Shafts, bearings.'],
      tools: [],
      parts: [],
      terms: [
        ['Parallel misalignment', 'Two shaft axes parallel but offset.'],
        ['Angular misalignment', 'Two shaft axes meeting at an angle.'],
        ['Axial float', 'Movement along the shaft axis, from thermal expansion or assembly '
          + 'tolerance.']
      ],
      explain: [
        'Misalignment comes in three kinds and real installations have all of them: parallel '
        + 'offset, angular, and axial float. A rigid coupling accommodates none, so every bit of '
        + 'misalignment becomes a cyclic load on the bearings each side, and they fail early '
        + 'from a cause that looks mysterious until you measure the alignment.',
        'A jaw or spider coupling takes modest misalignment of all three kinds through an '
        + 'elastomer element, damps torsional shock, and fails gracefully because the spider '
        + 'wears before anything expensive does. An Oldham coupling handles substantial parallel '
        + 'offset. A beam or helical coupling, cut from one piece, handles small misalignment '
        + 'with zero backlash, which makes it the right choice where an encoder is being driven '
        + 'and backlash would corrupt the measurement. A universal joint handles large angles '
        + 'and introduces a velocity variation unless used in a properly phased pair.',
        'The ARSTNR cases: motor to gearbox is usually integral and needs nothing. Gearbox to '
        + 'wheel shaft wants a jaw coupling, for misalignment tolerance and shock damping when '
        + 'a wheel hits a bund. An encoder on a shaft end wants a zero-backlash beam coupling. A '
        + 'steering linkage across an articulating joint wants rod ends, which are the linkage '
        + 'equivalent of the same idea.',
        'The honest rule is that a rigid coupling is correct only when the two shafts are bored '
        + 'in one setup or aligned with instruments, and neither is true of a fabricated chassis. '
        + 'Choosing flexible by default costs a little efficiency and saves bearings.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Coupling', 'Parallel', 'Angular', 'Backlash'],
        rows: ['Rigid', 'Jaw with spider', 'Oldham', 'Beam or helical', 'Universal joint'],
        cells: [
          ['None', 'None', 'None, and it destroys bearings'],
          ['Modest', 'Modest', 'Small, and it damps shock'],
          ['Large', 'Small', 'Some'],
          ['Small', 'Small', 'None: right for encoders'],
          ['None alone', 'Large', 'Some, plus velocity variation unless paired']
        ],
        caption: 'What each coupling tolerates. The rigid row is the warning: it transmits '
          + 'misalignment straight into the bearings as a cyclic load.'
      },
      formulas: [],
      steps: [
        'Measure or estimate the misalignment the installation will really have.',
        'Choose a coupling that covers all three kinds with margin.',
        'If an encoder is being driven, require zero backlash.',
        'Check the coupling torque rating against the peak torque, not the continuous one.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['Bearings either side of a coupling fail early and symmetrically',
          'A rigid coupling transmitting misalignment as a cyclic bearing load',
          'Fit a flexible coupling and re-align as well as the structure allows.'],
        ['Encoder readings jitter at direction reversals',
          'Backlash in the coupling driving the encoder',
          'Use a zero-backlash beam coupling or a clamping hub.']
      ],
      safety: ['A rotating coupling is an entanglement point and must be guarded.'],
      exercises: [
        'Choose couplings for: gearbox to wheel shaft, shaft end to encoder, and a steering '
        + 'linkage across a pivot. Justify each.',
        'Explain why a single universal joint produces a varying output speed and how a pair '
        + 'fixes it.'
      ],
      quiz: [
        { q: 'Why is a rigid coupling usually wrong on a fabricated chassis?',
          options: ['The shafts are never truly coaxial, so misalignment becomes a cyclic bearing load',
            'It cannot carry enough torque',
            'It causes backlash', 'It is too heavy'],
          a: 0,
          why: 'Separately made brackets cannot hold two shafts coaxial, and a rigid coupling '
            + 'passes the error into the bearings every revolution.' },
        { q: 'Which coupling suits driving an encoder?',
          options: ['Jaw with spider', 'Beam or helical, for zero backlash', 'Oldham',
            'Universal joint'],
          a: 1,
          why: 'Any backlash between shaft and encoder appears directly as a measurement error '
            + 'at every reversal.' }
      ],
      summary: 'Parallel, angular and axial misalignment all exist in a real build. Jaw '
        + 'couplings for drives, beam couplings for encoders, Oldham for large offset, universal '
        + 'joints in phased pairs for angles. Rigid couplings belong only where alignment is '
        + 'guaranteed, which a fabricated chassis never is.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 11.'],
      done: ['You can choose a coupling for each shaft joint on the machine and say what '
        + 'misalignment it is covering.']
    },
    {
      slug: 'fasteners', topic: 'Fasteners', minutes: 30,
      title: 'Bolts: preload, torque and why they come loose on a vibrating machine',
      intro: 'A bolted joint works by clamping, not by the bolt resisting shear, and almost '
        + 'everything that goes wrong with bolts follows from not knowing that.',
      objectives: [
        'Explain how a bolted joint carries load through preload and friction.',
        'Use the torque-preload relation and say why it is unreliable.',
        'Specify thread locking and locking features for a vibrating machine.'
      ],
      pre: ['Structural materials.'],
      tools: ['A torque wrench'],
      parts: ['Assorted bolts, nuts and washers'],
      terms: [
        ['Preload', 'The tension put into a bolt by tightening. It clamps the joint and is what '
          + 'actually carries the load.'],
        ['Property class', 'A bolt&rsquo;s strength grade, such as 8.8 or 12.9 for metric bolts. The '
          + 'first number times 100 is the tensile strength in MPa.'],
        ['Prevailing torque nut', 'A nut with a deformed thread or a nylon insert that resists '
          + 'turning. A reusable locking method.']
      ],
      explain: [
        'Tightening a bolt stretches it, and the stretch produces a clamping force between the '
        + 'joined parts. A shear load across the joint is then carried by friction between those '
        + 'clamped faces, not by the bolt shank pressing on the hole. A properly preloaded joint '
        + 'barely loads the bolt at all when the external load varies, which is why preload is '
        + 'also the best defence against fatigue.',
        'The usual relation is T = K d F, with T the tightening torque, d the nominal diameter, '
        + 'F the preload and K a nut factor around 0.2 for plain dry steel threads. The '
        + 'important thing about this equation is how bad it is: K varies with lubrication, '
        + 'plating, surface finish and reuse, and the resulting preload scatter is commonly '
        + 'quoted at ±25 % or worse. Torque is used because it is practical, not because it is '
        + 'accurate, and anything that depends on knowing the preload precisely needs a better '
        + 'method.',
        'Bolts loosen on a vibrating machine by a specific mechanism: transverse vibration makes '
        + 'the joint faces slip microscopically, each slip lets the thread rotate a little, and '
        + 'the preload ratchets away. Lock washers of the split type are largely ineffective '
        + 'against this. What works is maintaining preload, using prevailing-torque nuts, '
        + 'thread-locking adhesive, wedge-locking washer pairs, or castellated nuts with split '
        + 'pins where losing the joint would be dangerous.',
        'For ARSTNR, the steering and wheel fasteners are the safety-critical ones, and clause '
        + '14.3 means they get a locking method and a check in the maintenance schedule rather '
        + 'than a hope. Use the right property class, use washers under both head and nut on '
        + 'soft materials, do not reuse nylon-insert nuts indefinitely, and mark tightened '
        + 'fasteners with a paint line so a loosened one is visible at a glance.'
      ],
      formulas: [
        { name: 'Torque to preload', expr: 'T = K d F',
          note: 'K about 0.2 dry, about 0.15 lubricated, and highly variable. Preload scatter '
            + 'of ±25 % is normal, so this is a practical method and not a precise one.' },
        { name: 'Bolt proof load', expr: 'F_proof = A_s × σ_proof',
          note: 'A_s the tensile stress area, σ_proof from the property class. An M8 class 8.8 '
            + 'bolt has A_s = 36.6 mm² and proof stress 580 MPa, so about 21 kN.' }
      ],
      fig: {
        k: 'chain',
        nodes: ['Tighten the bolt', 'The bolt stretches: preload',
          'The joint faces clamp together', 'Friction carries the shear load',
          'Vibration micro-slips the faces', 'Preload ratchets away: it loosens'],
        caption: 'How a bolted joint works and how it fails. The last two boxes are why a '
          + 'vibrating machine needs a positive locking method rather than a split washer.'
      },
      steps: [
        'Choose the property class and size from the load, with a factor.',
        'Use a washer under any head or nut bearing on aluminium or plastic.',
        'Tighten with a torque wrench to the figure for that size and class.',
        'Apply a locking method appropriate to the consequence of loss.',
        'Mark the fastener with a paint line and add it to the maintenance check.'
      ],
      code: null,
      experiment: 'Tighten an M8 bolt to a set torque with dry threads, then with a drop of '
        + 'oil, using a bolt-tension indicator or a load washer if available. The preload '
        + 'difference for the same torque is large.',
      expect: ['The lubricated bolt reaches a substantially higher preload at the same torque, '
        + 'which is the K factor changing.'],
      trouble: [
        ['Fasteners on a vibrating assembly keep coming loose',
          'Insufficient preload, or a locking method that does not work against transverse '
          + 'vibration',
          'Increase preload to the correct figure, and use prevailing-torque nuts, '
          + 'thread-locking adhesive or wedge-locking washers.'],
        ['A bolt into aluminium strips its thread',
          'Thread engagement too short, or torque figure taken from a steel-to-steel table',
          'Use at least twice the diameter of engagement in aluminium, or fit a helical insert.']
      ],
      safety: [
        'Steering and wheel fasteners are safety critical. Clause 14.3 requires maintenance '
        + 'isolation, and a locking method plus a documented check belongs on every one of them.'
      ],
      exercises: [
        'Compute the proof load of an M8 class 8.8 bolt, and the torque that would produce 70 % '
        + 'of it at K = 0.2.',
        'Choose a locking method for each of: a wheel hub bolt, an enclosure lid screw, and a '
        + 'steering rod end nut.'
      ],
      quiz: [
        { q: 'How does a properly preloaded bolted joint carry a shear load?',
          options: ['The washers carry it',
            'The bolt shank bears on the hole', 'Friction between the clamped faces carries it',
            'The threads carry it'],
          a: 2,
          why: 'Preload clamps the faces together, and the friction between them resists the '
            + 'shear. The bolt is loaded mainly in tension.' },
        { q: 'Why is the torque-preload relation unreliable?',
          options: ['Bolts are inconsistent',
            'Temperature changes the preload', 'Torque wrenches are inaccurate', 'The nut factor K varies with lubrication, plating and reuse, giving wide preload '
            + 'scatter'],
          a: 3,
          why: 'Most of the torque goes into friction, and the friction is what varies. ±25 % '
            + 'preload scatter from torque control is normal.' }
      ],
      summary: 'A bolt clamps; friction between the clamped faces carries shear. Torque control '
        + 'sets preload badly but practically. Vibration loosens bolts by micro-slip, split '
        + 'washers do not stop it, and safety-critical fasteners get a positive locking method, '
        + 'a paint mark and a maintenance check.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 12, and clause 14.3 on maintenance isolation.'],
      done: ['You can specify, tighten and lock a fastener on a machine that vibrates all day.']
    },
    {
      slug: 'welding', topic: 'Welding', minutes: 30,
      title: 'Welding the chassis: processes, distortion and what not to weld',
      intro: 'Welding is how a steel chassis gets made, and the two things that go wrong are '
        + 'distortion, which is predictable, and welding something that should not have been '
        + 'welded, which is avoidable.',
      objectives: [
        'Compare MIG, MMA and TIG for a fabricated steel chassis.',
        'Predict and control weld distortion.',
        'Identify joints that should be bolted rather than welded.'
      ],
      pre: ['Steel and aluminum.'],
      tools: ['Welding set appropriate to the process', 'Clamps and a flat welding table',
        'Angle grinder'],
      parts: ['Steel section offcuts for practice'],
      terms: [
        ['MIG', 'Metal inert gas: a continuously fed wire electrode under shielding gas. Fast '
          + 'and easy to learn.'],
        ['MMA', 'Manual metal arc, or stick welding: a flux-coated rod. Tolerant of wind, dirt '
          + 'and site conditions.'],
        ['Distortion', 'The movement of a fabrication as welds cool and contract.'],
        ['Tack weld', 'A small temporary weld holding parts in position before full welding.']
      ],
      explain: [
        'For a steel chassis in a small workshop, MIG is usually the right process: fast, '
        + 'reasonably easy to learn, and clean. MMA needs no gas bottle and works outdoors and '
        + 'on rusty material, which makes it the field-repair process, and this matters for the '
        + 'availability argument: a chassis designed so it can be repaired with a stick welder '
        + 'in a village can be fixed during the season. TIG is the most controllable and the '
        + 'slowest, and it is what aluminium needs.',
        'Distortion is contraction. A weld bead solidifies and cools, and as it cools it shrinks, '
        + 'pulling the parts towards it. The result is predictable in direction: a single fillet '
        + 'along one side pulls that side in and bends the assembly towards the weld. The '
        + 'controls are to tack everything first and check the whole geometry before welding out, '
        + 'to balance welds on opposite sides, to use a back-step sequence rather than one long '
        + 'continuous run, to keep heat input low and let things cool between passes, and to '
        + 'clamp to a flat table or a jig.',
        'Some joints should not be welded. Anything that must be adjusted or removed for '
        + 'maintenance should be bolted; anything in heat-treated aluminium should be bolted; '
        + 'anywhere a weld would sit in the middle of a highly loaded section is better moved to '
        + 'a lower-stress position. And a weld on a thin wall next to a thick one is hard to do '
        + 'well, because the heat that melts the thick part burns through the thin one.',
        'The quality points that matter on a chassis: full penetration where the joint is loaded, '
        + 'no undercut along the toe of the weld, and no starts and stops left in the middle of a '
        + 'loaded run, because each is a defect. A weld is a stress raiser and a fatigue crack '
        + 'starter in the same way a sharp corner is, which is why the weld toe is where chassis '
        + 'cracks appear.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Process', 'Speed', 'Field tolerance', 'Best use here'],
        rows: ['MIG', 'MMA (stick)', 'TIG', 'Flux-cored'],
        cells: [
          ['Fast', 'Poor: gas blows away outdoors', 'Workshop chassis fabrication'],
          ['Moderate', 'Good: works in wind and on rust', 'In-season field repair'],
          ['Slow', 'Poor', 'Aluminium, and thin or critical work'],
          ['Fast', 'Good: self-shielded types work outdoors', 'Heavier outdoor repair']
        ],
        caption: 'Welding processes against what this project needs. The field-repair column is '
          + 'the one that reflects the seasonal availability argument from level 01.'
      },
      formulas: [],
      steps: [
        'Prepare: clean to bright metal, fit up with the correct gap, clamp to a flat reference.',
        'Tack all joints and check the whole assembly geometry before any full weld.',
        'Weld in a balanced sequence, alternating sides and back-stepping.',
        'Let the work cool between passes rather than welding continuously.',
        'Check geometry again after cooling, and dress and paint the welds.'
      ],
      code: null,
      experiment: 'Weld a single fillet along one side of a T made from flat bar and measure '
        + 'the angle before and after. Then do it again with balanced welds both sides. The '
        + 'difference is distortion control in one experiment.',
      expect: ['The single-sided weld pulls the upright measurably out of square; the balanced '
        + 'pair stays much closer.'],
      trouble: [
        ['The chassis is out of square after welding',
          'Unbalanced weld sequence and no jig',
          'Tack and check first, balance the welds, back-step, and clamp to a flat table. '
          + 'Straightening afterwards is possible with heat but is a skill of its own.'],
        ['Cracks appear at the toe of a weld after running',
          'The weld toe is a stress raiser, and a fatigue crack started there',
          'Move the joint out of the highly stressed region, improve the weld profile, and dress '
          + 'the toe smooth.']
      ],
      safety: [
        'Arc welding produces intense ultraviolet light that burns eyes and skin, fume that must '
        + 'be extracted or avoided, hot metal, and a fire risk. Use the correct shade, screen '
        + 'others, extract or work in open air, clear combustibles, and have a fire extinguisher '
        + 'to hand. Clause 14.3 names welding hazards explicitly, and this is not work to attempt '
        + 'unsupervised without training.'
      ],
      exercises: [
        'Plan the weld sequence for a rectangular chassis frame so that distortion is balanced.',
        'List three joints on the ARSTNR machine that should be bolted rather than welded, with '
        + 'reasons.'
      ],
      quiz: [
        { q: 'Why does a single-sided fillet weld bend an assembly towards the weld?',
          options: ['The weld metal contracts as it cools and pulls the parts towards it',
            'The clamp moves',
            'The filler is denser', 'The heat expands that side permanently'],
          a: 0,
          why: 'Contraction on cooling is the whole mechanism, which is why balanced welds on '
            + 'opposite sides cancel out.' },
        { q: 'Which process best suits an in-season field repair?',
          options: ['TIG', 'MMA stick welding', 'MIG with gas', 'Brazing'],
          a: 1,
          why: 'It needs no gas bottle, tolerates wind and works on dirty or rusty material, '
            + 'which is what a field repair means.' }
      ],
      summary: 'MIG for the workshop chassis, MMA for field repair, TIG for aluminium. '
        + 'Distortion is contraction and is controlled by tacking, balancing, back-stepping and '
        + 'clamping. Bolt what must be adjusted or removed, and keep welds out of the highest '
        + 'stressed sections because the weld toe is where cracks start.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 13, and clause 14.3 on cutting and welding '
        + 'hazards.'],
      done: ['You can plan a chassis weld sequence that controls distortion, and name the joints '
        + 'that should be bolted instead.']
    },
    {
      slug: 'cutting-and-fabrication', topic: 'Cutting and fabrication', minutes: 30,
      title: 'Turning stock into parts with the tools a small workshop has',
      intro: 'Design for what can actually be made. A part that needs a machine nobody has is a '
        + 'drawing, not a component.',
      objectives: [
        'Match a cutting process to a material, thickness and accuracy requirement.',
        'Design parts that a small workshop can make.',
        'Plan a cutting list and nesting that wastes little material.'
      ],
      pre: ['Steel and aluminum, engineering drawing.'],
      tools: ['Hacksaw or bandsaw', 'Angle grinder', 'Drill press', 'Files', 'Bench vice'],
      parts: ['Steel and aluminium section'],
      terms: [
        ['Kerf', 'The width of material a cutting process removes. It must be allowed for in a '
          + 'cutting list.'],
        ['Nesting', 'Arranging parts on a sheet or length so that waste is minimised.'],
        ['Deburring', 'Removing the sharp edge left by cutting or drilling. A safety and a fit '
          + 'requirement, not a cosmetic one.']
      ],
      explain: [
        'The processes a small workshop has are sawing, grinding, drilling, filing and bending, '
        + 'possibly with a lathe and a milling machine. Laser and waterjet cutting are usually '
        + 'bought in, and designing flat parts so they can be laser cut from sheet is often '
        + 'cheaper and far more accurate than making them by hand, provided the design is kept '
        + 'to two dimensions.',
        'Design for the process. Holes should be standard drill sizes; internal corners of a '
        + 'milled pocket cannot be sharper than the cutter radius, so drawing a sharp internal '
        + 'corner asks for something impossible; a bend needs a radius and the flat length must '
        + 'allow for the bend allowance, which is why a folded bracket drawn as a flat pattern '
        + 'with square corners comes out the wrong length.',
        'A cutting list turns a drawing set into an order. For each part: material, section, '
        + 'length, quantity. Add the kerf for each cut, add a little for squaring the ends, and '
        + 'nest the parts along the stock lengths you can actually buy. Doing this before '
        + 'ordering is what stops a project being three hundred millimetres short of finishing a '
        + 'frame.',
        'Finish matters more than it looks. A burr on a drilled hole holds a part off its '
        + 'mating face and makes a joint rock; a sharp edge on a plate cuts the hand that fits '
        + 'it; a cut end that is not square makes a welded frame out of true before anything is '
        + 'welded. Deburr everything, square the ends that matter, and paint the steel before '
        + 'it sits in a wet field.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Process', 'Typical accuracy', 'Suits', 'Watch for'],
        rows: ['Hand hacksaw', 'Bandsaw', 'Angle grinder cut-off', 'Drill press',
          'Bought-in laser cutting'],
        cells: [
          ['About ±1 mm', 'Small sections, few cuts', 'Wandering off the line'],
          ['About ±0.5 mm', 'Repeat cuts in section', 'Blade drift on thick stock'],
          ['About ±1.5 mm', 'Fast rough cuts, field work', 'Heat, sparks, poor squareness'],
          ['About ±0.2 mm on position', 'Holes in plate and section',
            'Work grabbing at breakthrough'],
          ['About ±0.1 mm', 'Flat parts with complex outlines', 'Two-dimensional designs only']
        ],
        caption: 'Processes against the accuracy they give. The figures are workshop rules of '
          + 'thumb for guidance, not measured capability of any particular machine.'
      },
      formulas: [],
      steps: [
        'Mark out from a datum edge, not from the previous cut.',
        'Cut outside the line and file to it.',
        'Deburr every cut and drilled hole.',
        'Check squareness before any assembly or welding.',
        'Paint or protect steel before it goes into service.'
      ],
      code: null,
      experiment: 'Cut five pieces of section to the same length, marking the first four from '
        + 'the previous cut and the fifth from a datum each time. Measure all five. The '
        + 'accumulated error in the chain is the same effect as chained dimensioning on a '
        + 'drawing.',
      expect: ['The chain of cuts accumulates several millimetres of error; the datum-marked '
        + 'pieces do not.'],
      trouble: [
        ['Frame members are all slightly different lengths',
          'Marked out from the previous cut rather than from a datum, and kerf not allowed for',
          'Mark every piece from a single datum, and add the kerf width per cut to the stock '
          + 'length.']
      ],
      safety: [
        'Angle grinders throw hot particles and can kick back; discs can shatter. Eye and face '
        + 'protection, gloves, correct disc for the material, and both hands on the tool. Clamp '
        + 'work before drilling: a plate spun by a drill is a serious injury. Clause 14.3 names '
        + 'sharp components and cutting hazards.'
      ],
      exercises: [
        'Write a cutting list for a rectangular chassis frame from 40 × 40 mm box section, '
        + 'allowing for kerf, and nest it onto 6 m stock lengths.',
        'Redesign a milled pocket with sharp internal corners so that it can actually be made.'
      ],
      quiz: [
        { q: 'Why mark out every piece from a datum rather than from the previous cut?',
          options: ['The saw prefers it',
            'It is quicker',
            'Marking from the previous cut accumulates error along the chain', 'It uses less material'],
          a: 2,
          why: 'It is the same effect as chained dimensioning: each error is added to every '
            + 'piece that follows.' },
        { q: 'Why can a milled internal corner not be drawn sharp?',
          options: ['It would cost more',
            'It is against the standard',
            'It would be too weak', 'A round cutter cannot produce a corner sharper than its own radius'],
          a: 3,
          why: 'The cutter is round. The corner radius is at minimum the cutter radius, and the '
            + 'drawing must say so.' }
      ],
      summary: 'Design for the processes available: standard drill sizes, radiused internal '
        + 'corners, bend allowances, flat parts for bought-in laser cutting. Mark from a datum, '
        + 'allow for kerf, deburr everything, check squareness, and protect steel before it gets '
        + 'wet.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 14, and clause 14.3.'],
      done: ['You can turn a drawing set into a cutting list and make the parts with ordinary '
        + 'workshop tools.']
    },
    {
      slug: 'chassis-construction', topic: 'Chassis construction', minutes: 35,
      title: 'The frame: carrying the loads and holding the sensors still',
      intro: 'The chassis has two jobs that pull in different directions: carry everything, and '
        + 'hold the camera and the IMU in a precisely known place while the machine is shaken '
        + 'all day.',
      objectives: [
        'Identify the load paths through a chassis and size members accordingly.',
        'Explain why torsional stiffness matters for sensor accuracy.',
        'Lay out a chassis for the ARSTNR machine with its subsystems placed.'
      ],
      pre: ['Mechanical assemblies, welding, structural materials.'],
      tools: [],
      parts: [],
      terms: [
        ['Load path', 'The route a force takes through a structure from where it is applied to '
          + 'where it is reacted.'],
        ['Torsional stiffness', 'Resistance of the whole frame to twisting between its corners. '
          + 'It is what keeps sensor mountings in a fixed relationship.'],
        ['Triangulation', 'Adding diagonal members so that a frame resists racking by putting '
          + 'members into tension and compression rather than bending.']
      ],
      explain: [
        'Start from the load paths. The machine weight goes from the structure into the wheel '
        + 'mountings and out at the contact patches. Drive torque reacts through the motor '
        + 'mountings into the frame. The seedling rack puts a large mass high up and its weight '
        + 'has to come down through the structure. Shock from a wheel hitting a bund enters at '
        + 'one corner and has to be carried across the frame. Every member should be on one of '
        + 'these paths; a member that is on none is weight.',
        'A rectangular frame of box section is strong in bending and poor in torsion until it is '
        + 'triangulated or closed with a plate. Torsion is the mode that matters most here for '
        + 'an unobvious reason: it is what lets one corner of the machine move relative to '
        + 'another. The camera is calibrated in level 08 with respect to the body frame, and the '
        + 'IMU measures orientation of whatever it is bolted to. If the frame twists by a degree '
        + 'between the camera mount and the IMU mount, then the perception system and the '
        + 'navigation system disagree about where the machine is pointing by a degree, and no '
        + 'amount of software will fix it.',
        'The practical consequences: mount the camera and the IMU on the same rigid sub-structure '
        + 'where possible, make that sub-structure stiff locally rather than relying on the whole '
        + 'frame, and keep it away from the parts that flex most. Isolate the mounting from '
        + 'high-frequency vibration with compliant mounts if the IMU is noisy, but remember that '
        + 'a compliant mount is a mount that moves, so it trades noise for alignment.',
        'Layout follows from level 02: battery low for the centre of gravity, rack as low as '
        + 'loading allows, heavy items near the centre of the wheelbase so the load shares '
        + 'between axles, electronics in a sealed enclosure away from the wheels and the spray, '
        + 'and access for maintenance to everything that needs it. The last is routinely '
        + 'forgotten and routinely regretted.'
      ],
      fig: {
        k: 'tree',
        root: 'Chassis',
        children: [
          ['Carry loads', ['Machine weight to the wheel mounts', 'Drive torque from the motors',
            'The rack mass, high up', 'Shock from a corner, across the frame']],
          ['Hold sensors still', ['Camera and IMU on one stiff sub-structure',
            'Torsional stiffness keeps them in a known relationship',
            'A degree of twist is a degree of disagreement']],
          ['Place the subsystems', ['Battery low, for the centre of gravity',
            'Rack as low as loading allows', 'Heavy items near the wheelbase centre',
            'Electronics sealed and away from spray']],
          ['Allow maintenance', ['Access to every fastener', 'Battery removable',
            'Wheels changeable without dismantling']]
        ],
        caption: 'What the chassis has to do. The second branch is the one beginners miss: the '
          + 'frame is part of the sensing system, not just the structure.'
      },
      formulas: [],
      steps: [
        'Draw the load paths before drawing any member.',
        'Place members along those paths and triangulate against racking.',
        'Identify the sensor sub-structure and make it locally stiff.',
        'Place battery, rack, electronics and mechanisms by the level 02 stability reasoning.',
        'Check maintenance access for every item that will need it in a season.'
      ],
      code: null,
      experiment: 'With the frame supported at three corners, load the fourth and measure the '
        + 'deflection. That is a direct measure of torsional compliance, and it can be repeated '
        + 'after adding a diagonal to see what triangulation buys.',
      expect: ['Adding a diagonal or a closing plate reduces the measured twist substantially '
        + 'for very little added mass.'],
      trouble: [
        ['Camera detections and IMU heading disagree, and the disagreement varies with the '
          + 'ground', 'The frame is twisting between the two mountings',
          'Mount both on one stiff sub-structure, and triangulate the frame. This cannot be '
          + 'fixed in software.']
      ],
      safety: [
        'A chassis under test must be supported so that it cannot fall. Loads used to measure '
        + 'deflection are heavy and must be secured.'
      ],
      exercises: [
        'Sketch the load paths for a wheel striking a bund at one front corner and identify '
        + 'which members carry it.',
        'Decide where the camera and IMU should mount, and say what you did to keep them in a '
        + 'fixed relationship.'
      ],
      quiz: [
        { q: 'Why does chassis torsional stiffness affect sensor accuracy?',
          options: ['Twist moves the camera mount relative to the IMU mount, so the two disagree about '
            + 'the machine orientation',
            'It causes electrical noise', 'It changes the wheel radius',
            'It changes the camera focus'],
          a: 0,
          why: 'Calibration assumes a fixed geometry between sensors. A frame that twists '
            + 'breaks that assumption continuously.' },
        { q: 'What does triangulating a frame achieve?',
          options: ['It makes it heavier',
            'It resists racking by loading members in tension and compression instead of '
            + 'bending', 'It improves corrosion resistance', 'It simplifies welding'],
          a: 1,
          why: 'Members in tension and compression are far stiffer than the same members in '
            + 'bending, which is why a diagonal transforms a rectangular frame.' }
      ],
      summary: 'Put members on load paths and nowhere else, triangulate for torsion, and treat '
        + 'the frame as part of the sensing system: camera and IMU on one stiff sub-structure, '
        + 'because a degree of twist is a degree of disagreement that software cannot fix. '
        + 'Battery low, rack low, electronics sealed, access everywhere.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 15, clause 3.14 topic 5 on chassis assembly, and '
        + 'clause 12.2.'],
      done: ['You can lay out a chassis, justify every member by a load path, and explain how '
        + 'you kept the sensors in a fixed relationship.']
    },
    {
      slug: 'suspension', topic: 'Suspension', minutes: 30,
      title: 'Suspension, and whether this machine should have any',
      intro: 'Most small field robots have no suspension at all. That is a decision with '
        + 'consequences, and this lesson is about making it deliberately.',
      objectives: [
        'Explain what suspension does for traction and for sensor stability.',
        'Compare rigid, rocker and sprung arrangements for a four-wheel field machine.',
        'Decide and justify a suspension approach for ARSTNR.'
      ],
      pre: ['Chassis construction, level 02 friction.'],
      tools: [],
      parts: [],
      terms: [
        ['Rocker', 'A pivoted beam carrying two wheels, so that both stay on the ground over '
          + 'uneven terrain without springs.'],
        ['Wheel travel', 'How far a wheel can move vertically relative to the body.'],
        ['Ground contact', 'Whether all driven wheels are actually loaded. A wheel in the air '
          + 'delivers no traction at all.']
      ],
      explain: [
        'Suspension does two things. It keeps wheels in contact with uneven ground, which '
        + 'matters because a driven wheel carrying no load delivers no tractive force; a rigid '
        + 'four-wheel machine on uneven ground is a three-legged stool with a wheel in the air. '
        + 'And it isolates the body from shock, which protects both the structure and the '
        + 'sensors.',
        'The three arrangements worth considering here are rigid, rocker and sprung. Rigid is '
        + 'simplest, cheapest and stiffest, which is good for sensor alignment and bad for '
        + 'traction on uneven ground. A rocker, where one axle is pivoted about a longitudinal '
        + 'or transverse axis, keeps all four wheels loaded with no springs, no dampers and '
        + 'almost no added complexity, which is why it is common on planetary rovers and small '
        + 'field robots. Full sprung suspension buys ride quality that a 0.4 m/s machine does '
        + 'not need, at a real cost in complexity, sealing and sensor alignment.',
        'The alignment cost is the one to weigh carefully. Every degree of freedom between the '
        + 'wheels and the sensor mounting is a degree of freedom the navigation system has to '
        + 'cope with. A sprung machine pitches under acceleration and rolls in turns, and a '
        + 'camera bolted to the body sees the ground at a changing angle. That is manageable, '
        + 'with an IMU to measure it, and it is extra work.',
        'For ARSTNR the defensible answer is a rocker on one axle: all four wheels stay loaded '
        + 'in a puddled, rutted field, the body stays rigid enough for the sensors, and the '
        + 'mechanism is one pivot with a bearing and a stop. That is a recommendation with '
        + 'reasons, not a requirement: the specification does not mandate a suspension type, and '
        + 'level 16 asks you to defend whatever you choose.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Arrangement', 'Keeps wheels loaded', 'Sensor alignment', 'Complexity'],
        rows: ['Rigid four-wheel', 'Rocker on one axle', 'Full sprung', 'Articulated chassis'],
        cells: [
          ['Poor on uneven ground', 'Best: body is one rigid piece', 'Lowest'],
          ['Good', 'Good: body remains rigid, one pivot', 'Low'],
          ['Good', 'Needs an IMU to track pitch and roll', 'High, plus sealing'],
          ['Very good', 'Two bodies to relate; harder', 'High']
        ],
        caption: 'Suspension options for a slow four-wheel field machine. The rocker row is why '
          + 'it is the usual choice: most of the traction benefit for very little of the cost.'
      },
      formulas: [],
      steps: [
        'Decide the worst unevenness the machine must cross, in terms of how far one wheel can '
        + 'drop relative to the others.',
        'Check whether a rigid machine would lift a wheel there.',
        'If it would, choose a rocker and size the pivot and its travel stops.',
        'Keep the sensor sub-structure on the rigid part of the body.'
      ],
      code: null,
      experiment: 'Place a block under one wheel of a rigid four-wheel chassis and try to turn '
        + 'the diagonally opposite wheel by hand. It will be unloaded and will spin freely, '
        + 'which is the traction loss made visible.',
      expect: ['On a rigid frame, lifting one wheel unloads the diagonally opposite one almost '
        + 'completely.'],
      trouble: [
        ['The machine loses drive intermittently on rutted ground',
          'A wheel is lifting and contributing no traction',
          'Add a rocker, or accept the loss and ensure the remaining wheels can carry the '
          + 'demand.']
      ],
      safety: [
        'A rocker needs travel stops. Without them the pivot can reach a position where the '
        + 'machine is unstable, which clause 14.5 names as a flooded-field hazard.'
      ],
      exercises: [
        'Decide whether ARSTNR should have a rocker, and write the justification as it would '
        + 'appear in a level 16 design report.',
        'For a chosen rocker travel, compute how far one wheel can drop before a stop is reached.'
      ],
      quiz: [
        { q: 'Why does a lifted wheel matter on a four-wheel-drive machine?',
          options: ['It affects the GNSS', 'It wears unevenly',
            'A wheel carrying no load delivers no tractive force', 'It damages the motor'],
          a: 2,
          why: 'Tractive force is limited by μ times the normal load. With no normal load there '
            + 'is no traction, however much torque is applied.' },
        { q: 'What does a rocker buy compared with full sprung suspension?',
          options: ['Higher top speed',
            'Better sealing',
            'A softer ride', 'Most of the ground-contact benefit with a rigid body and one pivot'],
          a: 3,
          why: 'It keeps the wheels loaded without introducing body pitch and roll that would '
            + 'complicate sensor alignment.' }
      ],
      summary: 'Suspension keeps driven wheels loaded and isolates the body. A rigid four-wheel '
        + 'machine lifts a wheel on uneven ground and loses that wheel&rsquo;s traction entirely. A '
        + 'rocker gives most of the benefit for one pivot and keeps the body rigid for the '
        + 'sensors, which makes it the defensible default here.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 16.'],
      done: ['You can choose a suspension arrangement and defend it on traction and sensor '
        + 'alignment grounds.']
    },
    {
      slug: 'steering', topic: 'Steering', minutes: 35,
      title: 'Steering geometry: Ackermann, and what happens when you ignore it',
      intro: 'When a vehicle turns, the inside and outside wheels follow different circles. A '
        + 'steering system that does not allow for that makes the tyres fight each other.',
      objectives: [
        'Derive the Ackermann condition for a steered pair.',
        'Compute the inner and outer steering angles for a turn radius.',
        'Compare steering implementations for a four-wheel field machine.'
      ],
      pre: ['Level 02 trigonometry, mobile robots.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Ackermann condition', 'The geometric requirement that all wheels roll about a common '
          + 'turn centre, so none scrubs sideways.'],
        ['Scrub', 'Sideways sliding of a tyre. It wastes power, wears tyres, tears soft ground '
          + 'and corrupts odometry.'],
        ['Turn centre', 'The point about which the whole vehicle is rotating at an instant.']
      ],
      explain: [
        'In a turn, every wheel should roll about one common centre, which lies on the extension '
        + 'of the rear axle. The inside front wheel is on a smaller radius than the outside '
        + 'front wheel, so for both to roll without scrubbing the inside wheel must be steered '
        + 'to a larger angle. The Ackermann condition expresses this: cot δ_outer − cot δ_inner '
        + '= t / L, with t the track width and L the wheelbase.',
        'If both front wheels are steered to the same angle, as a simple parallel linkage does, '
        + 'then one or both must scrub. On tarmac that shows as tyre wear and heavy steering. On '
        + 'puddled soil it shows as the machine tearing the surface it is about to plant into, '
        + 'wasting tractive effort, and producing odometry that disagrees with reality because '
        + 'the wheels are sliding as well as rolling.',
        'A worked case: wheelbase 0.9 m, track 0.8 m, turn radius 3 m measured to the rear axle '
        + 'centre. The equivalent single-wheel angle is atan(0.9/3) = 16.7°. The inner and outer '
        + 'wheels work out at about 19.1° and 14.8°, a difference of over four degrees. A '
        + 'parallel linkage splitting the difference leaves each wheel more than two degrees '
        + 'wrong, which at these radii is a real scrub.',
        'Implementations for a four-wheel field machine: a steered front axle with an Ackermann '
        + 'linkage, which is the classic answer and needs the linkage geometry to be set up '
        + 'properly; independently steered wheels with one actuator each, which makes Ackermann '
        + 'a software problem rather than a linkage problem and costs three more actuators; '
        + 'four-wheel steering, which halves the turn radius and complicates the control; and '
        + 'skid steer, which scrubs deliberately and is rejected for this machine in level 01. '
        + 'Independently steered wheels are attractive here precisely because the correct angles '
        + 'can be computed rather than linked, and the computation is three lines.'
      ],
      formulas: [
        { name: 'Ackermann condition', expr: 'cot δ_outer − cot δ_inner = t / L',
          note: 't the track width, L the wheelbase. Satisfying it means no wheel scrubs.' },
        { name: 'Individual wheel angles', expr:
            'δ_inner = atan(L / (R − t/2));  δ_outer = atan(L / (R + t/2))',
          note: 'R the turn radius to the rear axle centre. For L = 0.9, t = 0.8, R = 3: '
            + 'δ_inner = 19.1°, δ_outer = 14.8°.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Turn radius to rear axle centre, m',
        ylabel: 'Steering angle, degrees',
        series: [
          { name: 'Inner wheel', pts: [[1.5, 39.3], [2, 29.4], [2.5, 23.2], [3, 19.1],
            [4, 14.0], [5, 11.1], [6, 9.1]] },
          { name: 'Outer wheel', pts: [[1.5, 25.3], [2, 20.6], [2.5, 17.2], [3, 14.8],
            [4, 11.6], [5, 9.5], [6, 8.0]] }
        ],
        caption: 'Required inner and outer steering angles against turn radius for a 0.9 m '
          + 'wheelbase and 0.8 m track. The gap between the curves is what a parallel linkage '
          + 'gets wrong. Computed from the Ackermann geometry.'
      },
      steps: [
        'Fix the wheelbase and track from the chassis layout.',
        'Decide the tightest turn radius the machine must achieve.',
        'Compute the inner and outer angles at that radius.',
        'Choose an implementation: linkage set up for Ackermann, or independent actuators with '
        + 'the angles computed.',
        'Check the computed angles against the mechanical limits of the steering mechanism.'
      ],
      code: null,
      experiment: 'Drive the machine in a slow tight circle on soft ground and look at the '
        + 'tracks. Scrubbing shows as a smeared track rather than a clean rolling impression.',
      expect: ['A parallel-linkage machine leaves visibly smeared tracks on the inside wheel in '
        + 'a tight turn; a correctly set-up Ackermann machine leaves clean ones.'],
      trouble: [
        ['Tight turns tear the ground and the odometry disagrees with GNSS',
          'Wheels are scrubbing because the steering does not meet the Ackermann condition',
          'Recompute the angles and correct the linkage, or move to independently computed '
          + 'steering angles.']
      ],
      safety: [
        'Steering linkage fasteners are safety critical, per the fasteners lesson. Loss of '
        + 'steering on a moving machine is a clause 14.4 hazard and must fail to a stop.'
      ],
      exercises: [
        'For a 1.0 m wheelbase and 0.9 m track at a 2.5 m turn radius, compute both steering '
        + 'angles and the error a parallel linkage would make.',
        'Decide between a linkage and independent actuators for this machine, with reasons.'
      ],
      quiz: [
        { q: 'Why must the inner wheel steer to a larger angle than the outer?',
          options: ['It follows a smaller radius about the same turn '
            + 'centre', 'It has more grip', 'To compensate for backlash', 'It carries more load'],
          a: 0,
          why: 'Both wheels must roll about one centre. The inner wheel is closer to it, so its '
            + 'angle is larger.' },
        { q: 'What does steering scrub cost on a puddled field?',
          options: ['Only tyre wear',
            'Wasted tractive effort, a torn surface, and odometry that disagrees with reality',
            'Nothing measurable', 'Only noise'],
          a: 1,
          why: 'A sliding wheel is not rolling, so the encoder count no longer corresponds to '
            + 'distance travelled, and the sliding tears the soil.' }
      ],
      summary: 'All wheels must roll about one turn centre, which makes the inner steering angle '
        + 'larger than the outer by cot δ_o − cot δ_i = t / L. A parallel linkage violates this '
        + 'and scrubs, wasting effort, tearing the field and corrupting odometry. Independently '
        + 'steered wheels turn the problem into three lines of arithmetic.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 17, and clause 3.9 topics 12 and 13 on Ackermann '
        + 'and four-wheel steering.'],
      done: ['You can compute correct steering angles for a turn and say what a parallel linkage '
        + 'would cost you.'],
      calcs: ['arstnr-steering']
    },
    {
      slug: 'mechanical-tolerances', topic: 'Mechanical tolerances', minutes: 30,
      title: 'Tolerances and fits: how tight is tight enough',
      intro: 'Every dimension is a range. Deciding how wide that range may be is where cost, '
        + 'function and manufacturability meet.',
      objectives: [
        'Specify a tolerance and explain its cost consequence.',
        'Choose between clearance, transition and interference fits.',
        'Stack tolerances through an assembly and find the worst case.'
      ],
      pre: ['Engineering drawing, bearings.'],
      tools: ['Vernier caliper or micrometer'],
      parts: ['A shaft and a bored part'],
      terms: [
        ['Clearance fit', 'The hole is always larger than the shaft: the parts slide.'],
        ['Interference fit', 'The shaft is always larger than the hole: the parts are pressed '
          + 'together and stay.'],
        ['Transition fit', 'Either, depending where in the tolerance each part falls: located '
          + 'but not fixed.'],
        ['Tolerance stack', 'The accumulation of individual tolerances across an assembly.']
      ],
      explain: [
        'A tolerance is the permitted range on a dimension, and tighter costs more in every '
        + 'process. A hole at ±0.5 mm can be drilled; at ±0.05 mm it must be reamed or bored; at '
        + '±0.005 mm it is a ground or honed feature on a specialist machine. The engineering '
        + 'skill is to put the tight tolerances only where function requires them, which on this '
        + 'machine is bearing seats, shaft diameters and little else.',
        'Fits follow from the tolerance pair. A bearing outer ring in a housing usually wants a '
        + 'transition or light interference fit so it is located but can be pressed out; a '
        + 'bearing inner ring on a rotating shaft wants interference so it cannot creep; a '
        + 'clevis pin in a linkage wants a clearance fit so it swings freely. Getting these '
        + 'backwards produces either a bearing that spins in its housing and wears the housing '
        + 'away, or a linkage that is seized solid.',
        'Tolerance stacking is where assemblies fail. If five parts each have ±0.2 mm and they '
        + 'add along one axis, the worst case is ±1.0 mm, and that is the figure a design must '
        + 'survive even though it is statistically unlikely. The two defences are to reduce the '
        + 'number of parts in the chain, which is a design decision, and to put the adjustment '
        + 'somewhere: a slotted hole, a shim, or a threaded adjuster turns a stack problem into '
        + 'a setting-up operation.',
        'For a fabricated field machine, be honest about what the workshop achieves. Welded '
        + 'fabrications move; a frame welded to ±1 mm is good. That is why bearing housings and '
        + 'motor mounts on such machines are usually bolted-on machined parts with slotted holes '
        + 'rather than features welded directly to the frame, and why the ARSTNR mounting design '
        + 'should assume the frame is approximate and the mounts are adjustable.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Fit', 'Hole vs shaft', 'Use on ARSTNR', 'If got wrong'],
        rows: ['Clearance', 'Transition', 'Interference'],
        cells: [
          ['Hole always larger', 'Linkage pins, bolt holes, sliding parts',
            'Too tight and the linkage binds'],
          ['Either, within tolerance', 'Bearing outer ring in a housing',
            'Too loose and the ring creeps and wears the bore'],
          ['Shaft always larger', 'Bearing inner ring on a rotating shaft',
            'Too loose and the inner ring spins on the shaft and destroys it']
        ],
        caption: 'The three fits and where each belongs. The right-hand column is what the '
          + 'wrong choice costs, and in two of the three cases it is the expensive part that '
          + 'gets damaged.'
      },
      formulas: [
        { name: 'Worst-case tolerance stack', expr: 'T_total = Σ |T_i|',
          note: 'Five parts at ±0.2 mm give ±1.0 mm worst case. Statistically it is rarer than '
            + 'that, but a design that only works statistically will fail some of the time.' }
      ],
      steps: [
        'Identify the few dimensions where function depends on precision.',
        'Tolerance those tightly and everything else loosely.',
        'Choose the fit class for each shaft-and-hole pair from its job.',
        'Add the tolerances along each assembly chain and check the worst case.',
        'Put adjustment where the stack is unavoidable: slots, shims or adjusters.'
      ],
      code: null,
      experiment: 'Measure a shaft and its bearing bore with a micrometer and a bore gauge, or '
        + 'with calipers if that is what you have. The difference, measured rather than assumed, '
        + 'is the actual fit you have.',
      expect: ['The actual clearance or interference differs from the nominal, which is why '
        + 'measurement rather than assumption is the rule for anything that must be pressed.'],
      trouble: [
        ['A bearing inner ring turns on its shaft and wears a groove',
          'The fit was clearance where it should have been interference',
          'Measure both parts, and if the shaft is undersized, sleeve or replace it. A '
          + 'retaining compound is a repair, not a design.'],
        ['Parts will not assemble although every one is within tolerance',
          'Tolerance stack', 'Add up the chain and introduce an adjustment feature.']
      ],
      safety: [],
      exercises: [
        'A chain of four parts each at ±0.15 mm feeds a mounting that must be within ±0.4 mm. '
        + 'Does it work in the worst case, and what would you change?',
        'Specify the fit class for a bearing inner ring, a bearing outer ring and a clevis pin.'
      ],
      quiz: [
        { q: 'Which fit belongs on a bearing inner ring on a rotating shaft?',
          options: ['Any of them', 'Clearance', 'Interference', 'Transition'],
          a: 2,
          why: 'A loose inner ring creeps on the shaft under load and machines a groove into it.' },
        { q: 'Five parts each at ±0.2 mm along one axis give what worst-case stack?',
          options: ['±0.45 mm', '±0.04 mm', '±0.2 mm', '±1.0 mm'],
          a: 3,
          why: 'Worst case is the sum of the magnitudes. The statistical figure is smaller, but '
            + 'a design that relies on that will fail some assemblies.' }
      ],
      summary: 'Tolerance tightly only where function needs it. Clearance for linkage pins, '
        + 'transition for a bearing outer ring, interference for an inner ring on a rotating '
        + 'shaft. Stacks add up to the worst case, and the fix is fewer parts in the chain plus '
        + 'a deliberate adjustment feature.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 18, and clause 4.6 FR-061 on dimension exercises.'],
      done: ['You can specify fits and tolerances for a bearing mounting and show the stack '
        + 'works in the worst case.']
    },
    {
      slug: 'mechanical-stress', topic: 'Mechanical stress', minutes: 35,
      title: 'Stress, deflection and the safety factor you can defend',
      intro: 'Sizing a part means answering two questions: will it break, and will it bend too '
        + 'much. They are different questions with different answers.',
      objectives: [
        'Compute direct, bending and shear stress in simple members.',
        'Compute deflection of a simple beam and say when stiffness rather than strength '
        + 'governs.',
        'Choose and justify a safety factor.'
      ],
      pre: ['Structural materials, shafts.'],
      tools: ['A calculator'],
      parts: [],
      terms: [
        ['Second moment of area', 'A geometric property, I, that says how a section resists '
          + 'bending. For a rectangle it is b h³ / 12.'],
        ['Safety factor', 'The ratio of the material strength to the working stress. It covers '
          + 'what you do not know, not what you were too lazy to calculate.'],
        ['Deflection', 'How far a loaded member moves. A part can be far from breaking and still '
          + 'be useless because it bends.']
      ],
      explain: [
        'Direct stress is σ = F / A, force over the area carrying it. Bending stress is σ = M y '
        + '/ I, with M the bending moment, y the distance from the neutral axis and I the second '
        + 'moment of area. Shear stress in a simple case is τ = F / A. For most ARSTNR parts, '
        + 'bending is what matters: a bracket is a short cantilever and a chassis member is a '
        + 'beam.',
        'The cube in I = b h³ / 12 is the lever. Doubling the depth of a rectangular section in '
        + 'the direction of bending multiplies its bending resistance by eight. This is why a '
        + 'bracket should be deep in the direction of the load and why a piece of flat bar '
        + 'mounted the wrong way round is about as stiff as cardboard.',
        'Deflection often governs before strength does. A cantilever bracket of length L under '
        + 'load F deflects by F L³ / (3 E I), and the cube on length is brutal: doubling the '
        + 'overhang multiplies the deflection by eight. On this machine the camera and IMU '
        + 'mountings are the critical case, because they can be nowhere near failure and still '
        + 'move enough to ruin a calibration. Specify a deflection limit for those, not just a '
        + 'stress limit.',
        'A safety factor covers uncertainty: in the load, in the material, in the manufacture, '
        + 'and in the analysis. Something in the region of 1.5 to 2 is common for well-understood '
        + 'static loads in ductile materials; higher where the load is shock or poorly known, '
        + 'where failure would be dangerous, or where the material is brittle or fatigue is '
        + 'involved. These are conventional engineering ranges rather than values measured for '
        + 'this machine, and the honest practice is to state what the factor is covering, '
        + 'because a factor of 2 applied to a load you guessed to within a factor of 3 is not '
        + 'protection.'
      ],
      formulas: [
        { name: 'Direct and bending stress', expr: 'σ = F / A;  σ = M y / I',
          note: 'For a rectangle bent about its strong axis, I = b h³ / 12 and y_max = h / 2.' },
        { name: 'Cantilever deflection', expr: 'δ = F L³ / (3 E I)',
          note: 'End load on a cantilever of length L. The cube on L is why overhangs are '
            + 'expensive.' },
        { name: 'Safety factor', expr: 'n = σ_yield / σ_working',
          note: 'State what it covers. A factor applied to an uncertain load is not a margin.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Bracket overhang L, mm',
        ylabel: 'Tip deflection, mm (relative to L = 50 mm)',
        series: [
          { name: 'Deflection ∝ L³', pts: [[50, 1], [75, 3.4], [100, 8], [125, 15.6],
            [150, 27], [200, 64]] }
        ],
        caption: 'Cantilever tip deflection against overhang, normalised to a 50 mm bracket. '
          + 'The cube law is why a camera mounted on a long arm will move, however strong the '
          + 'arm is. Computed from F L³ / (3 E I) with everything but L held constant.'
      },
      steps: [
        'Identify the worst load case, including shock.',
        'Compute the bending moment and the stress.',
        'Compare with yield strength and apply a safety factor you can justify.',
        'Compute the deflection separately and compare it with a stated limit.',
        'If deflection governs, change the section depth or shorten the overhang: both are '
        + 'cube-law levers.'
      ],
      code: null,
      experiment: 'Load the end of a cantilevered flat bar and measure the deflection, first '
        + 'with the bar flat and then on edge. The difference is the h³ term made visible.',
      expect: ['The bar on edge deflects far less than flat for the same load; for a 3 mm by 25 '
        + 'mm bar the ratio of second moments is about 69.'],
      trouble: [
        ['A bracket is nowhere near failing and the sensor on it still moves',
          'Stiffness, not strength, is the governing requirement',
          'Increase the section depth, shorten the overhang, or triangulate the bracket. '
          + 'Changing to a stronger material barely helps, because E varies far less than '
          + 'strength does.']
      ],
      safety: [
        'A structural failure on a moving machine is a clause 14.3 and 14.4 hazard. Load-bearing '
        + 'parts carrying people, raised masses or steering must be designed with a stated '
        + 'margin and inspected in the maintenance schedule.'
      ],
      exercises: [
        'A 25 × 3 mm steel flat bar cantilevers 120 mm and carries 50 N at its tip. Compute the '
        + 'maximum bending stress and the tip deflection, flat and on edge.',
        'A camera mount must not deflect more than 0.2 mm under 20 N. Choose a section and an '
        + 'overhang that achieve it.'
      ],
      quiz: [
        { q: 'A rectangular section is doubled in depth in the bending direction. Its bending '
            + 'resistance is multiplied by what?',
          options: ['8', '4', '16', '2'],
          a: 0,
          why: 'I = b h³ / 12, so doubling h multiplies I by 2³ = 8.' },
        { q: 'A sensor bracket is far from yielding but the sensor still moves. What governs?',
          options: ['Strength', 'Stiffness', 'Corrosion', 'Fatigue'],
          a: 1,
          why: 'Deflection is a stiffness problem, and stiffness depends on E and I, not on the '
            + 'yield strength.' }
      ],
      summary: 'σ = F/A and σ = M y / I for strength; δ = F L³ / (3 E I) for stiffness. Section '
        + 'depth is a cube-law lever and so is overhang length. For sensor mountings, stiffness '
        + 'governs long before strength does. A safety factor covers stated uncertainties and '
        + 'nothing else.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 19, and clause 4.6 FR-062 on mechanical '
        + 'calculation exercises.'],
      done: ['You can size a bracket for both strength and deflection and justify the safety '
        + 'factor you used.'],
      calcs: ['arstnr-beam']
    },
    {
      slug: 'mechanical-maintenance', topic: 'Mechanical maintenance', minutes: 30,
      title: 'Designing a machine that can be kept running through a season',
      intro: 'A field machine is judged on availability during a short window, so maintenance is '
        + 'a design requirement rather than an afterthought.',
      objectives: [
        'Write a maintenance schedule from the failure modes of each subsystem.',
        'Design for access, inspection and in-season repair.',
        'Apply isolation procedure before any maintenance on a powered machine.'
      ],
      pre: ['Bearings, fasteners, chassis construction.'],
      tools: ['Grease gun', 'Torque wrench', 'Basic hand tools'],
      parts: [],
      terms: [
        ['Preventive maintenance', 'Work done on a schedule to stop failures happening.'],
        ['Condition monitoring', 'Watching a measurable quantity, such as motor current or '
          + 'bearing noise, to catch a developing fault.'],
        ['Isolation', 'Removing all stored energy, electrical and mechanical, before working on '
          + 'a machine.']
      ],
      explain: [
        'Build the schedule from failure modes rather than from habit. On this machine: bearings '
        + 'fail by contamination, so they get inspected and re-greased; fasteners loosen from '
        + 'vibration, so the safety-critical ones get a torque check; coatings get chipped by '
        + 'stones and then rust, so paint gets inspected and touched in; tyres wear and lose '
        + 'pressure, which changes both the rolling radius and the ground pressure, so they get '
        + 'checked; seals perish, so enclosure gaskets get inspected before the wet season.',
        'A reasonable schedule has three tiers: before each run, which is a two-minute visual '
        + 'and a check that the stop works; weekly in season, which is fasteners, greasing, '
        + 'tyres and cleaning; and end of season, which is a strip, inspect, re-grease and '
        + 'repaint. The before-each-run tier is the one that matters most and the one most '
        + 'likely to be skipped, so it should be short enough that nobody is tempted.',
        'Design for it or it will not happen. Grease points must be reachable without removing '
        + 'anything; the battery must come out without dismantling the rack; a wheel must be '
        + 'changeable in the field with the tools carried; the enclosure must open without '
        + 'removing the sensors mounted on it; and every fastener needs a tool path. If a '
        + 'maintenance task takes an hour because of access, it will be deferred until it '
        + 'becomes a breakdown in the middle of the window.',
        'Isolation is the safety part and is not optional. Before any mechanical work: stop the '
        + 'machine, disconnect the battery, discharge anything that stores energy, block or '
        + 'support any raised mass, and make sure nobody can start it while you have a hand in '
        + 'it. Clause 14.3 names maintenance isolation specifically, and a machine that can '
        + 'start autonomously makes this more important than on a machine that needs a person in '
        + 'a seat.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Item', 'Fails by', 'Check', 'Interval'],
        rows: ['Wheel bearings', 'Safety fasteners', 'Paint and coating', 'Tyres',
          'Enclosure seals', 'Drive couplings'],
        cells: [
          ['Contamination washing out grease', 'Noise, play, drag; re-grease', 'Weekly in season'],
          ['Vibration loosening', 'Torque check against a paint mark', 'Weekly in season'],
          ['Chipping then rust', 'Visual; touch in', 'Weekly in season'],
          ['Wear and pressure loss', 'Pressure and tread; affects radius and flotation',
            'Before each run'],
          ['Perishing and compression set', 'Visual and water test', 'Before the wet season'],
          ['Spider wear', 'Rock the output by hand for free play', 'Weekly in season']
        ],
        caption: 'A maintenance schedule built from failure modes rather than from habit. Each '
          + 'row names why the item fails, which is what makes the check worth doing.'
      },
      formulas: [],
      steps: [
        'List each subsystem and how it actually fails.',
        'Write a check that would detect that failure developing.',
        'Assign it to the before-run, weekly or seasonal tier.',
        'Confirm each check can be done with the access the design provides.',
        'Put the isolation procedure at the head of the schedule.'
      ],
      code: null,
      experiment: 'Time a full weekly maintenance round on the built machine. Anything that '
        + 'takes disproportionately long is an access problem in the design, and it should be '
        + 'recorded as such for the next revision.',
      expect: ['At least one task takes far longer than expected because something has to be '
        + 'removed to reach it.'],
      trouble: [
        ['Maintenance is skipped during the season',
          'The tasks take too long, usually because of access',
          'Treat it as a design defect: move the grease point, add an access panel, or change '
          + 'the fastener to one the carried tools fit.']
      ],
      safety: [
        'Isolate before any maintenance: stop, disconnect the battery, discharge stored energy, '
        + 'support raised masses, and prevent restart. An autonomous machine can start without a '
        + 'person on it, which makes this stricter than for conventional machinery. Clause 14.3 '
        + 'names maintenance isolation; clause 14.4 names motor power isolation.'
      ],
      exercises: [
        'Write the before-each-run checklist for ARSTNR. Keep it to five items that take two '
        + 'minutes.',
        'Find three maintenance tasks on your design that cannot be done without removing '
        + 'something else, and fix the design.'
      ],
      quiz: [
        { q: 'Why should a maintenance schedule be built from failure modes?',
          options: ['To reduce cost',
            'It is shorter', 'Because a check is only worth doing if it would detect a failure that actually '
            + 'happens', 'Because the standard requires it'],
          a: 2,
          why: 'Checks derived from habit miss the real failure modes and waste time on things '
            + 'that do not fail.' },
        { q: 'Why is isolation stricter on an autonomous machine?',
          options: ['It is heavier', 'Its software is complex',
            'It uses more power', 'It can start without anybody in a seat'],
          a: 3,
          why: 'There is no operator whose absence guarantees the machine is inert, so the '
            + 'energy sources must be positively removed.' }
      ],
      summary: 'Build the schedule from how things actually fail: bearings by contamination, '
        + 'fasteners by vibration, coatings by chipping, seals by perishing. Three tiers, with '
        + 'the before-run check short enough to be done. Design the access in, or the '
        + 'maintenance will not happen. Isolate before touching anything.',
      refs: ['ARSTNR-SRS-001 clause 3.3 topic 20, clause 3.15 topic 18, clause 14.3 and clause '
        + '3.16 item 16 for the maintenance manual deliverable.'],
      done: ['You can write a maintenance schedule derived from failure modes and show that the '
        + 'design allows every check to be done.']
    }
  ];
  /* ---------------------------------------------------------------- L04 Electrical and Electronics */
  L.electrical = [
    {
      slug: 'electricity-fundamentals', topic: 'Electricity fundamentals', minutes: 30,
      title: 'Charge, current and the water analogy that mostly works',
      intro: 'Electricity is invisible, so everyone learns it through an analogy. The water one '
        + 'is good enough to carry you a long way, and this lesson also says where it breaks.',
      objectives: [
        'Define charge, current, voltage and resistance and give the unit of each.',
        'Use the water analogy correctly, and name two places it misleads.',
        'Identify these quantities on the ARSTNR power system.'
      ],
      pre: ['Level 02 measurement and units.'],
      tools: ['A multimeter'],
      parts: ['A battery, a resistor and a lamp, for the experiment'],
      terms: [
        ['Charge', 'The quantity of electricity, measured in coulombs. One ampere is one '
          + 'coulomb per second.'],
        ['Potential difference', 'The energy per unit charge between two points, in volts. '
          + 'Always measured between two places, never at one.'],
        ['Conventional current', 'Current treated as flowing from positive to negative. It is '
          + 'the opposite of the electron drift and it is what every circuit diagram means.']
      ],
      explain: [
        'Charge is the stuff; current is its rate of flow, one ampere being one coulomb per '
        + 'second; voltage is the energy each unit of charge carries between two points; '
        + 'resistance is how much a material opposes the flow. Those four and their units are '
        + 'the vocabulary for the rest of this level.',
        'The water analogy: voltage is pressure, current is flow rate, resistance is pipe '
        + 'narrowness, a battery is a pump, a capacitor is a flexible tank. It gets you a long '
        + 'way. Voltage being measured between two points falls straight out of it, because '
        + 'pressure difference is obviously between two places, and that single insight '
        + 'prevents the commonest beginner question about where to put the black probe.',
        'Where it misleads: first, current is not consumed. The same current that leaves a '
        + 'battery returns to it, and a lamp does not use up current the way a tap uses up '
        + 'water. What is consumed is energy, and the voltage drops across the lamp. Second, '
        + 'the analogy gives no feel for how fast effects propagate: electrons drift very '
        + 'slowly, in millimetres per second, while the effect travels at a substantial '
        + 'fraction of the speed of light, which is why a switch at one end of a long cable '
        + 'works instantly.',
        'On ARSTNR: the battery is the source, the distribution wiring carries the current, '
        + 'each motor and board is a load that drops voltage and consumes energy, and the '
        + 'return path through the negative side carries exactly as much current as the '
        + 'positive side. That last point matters when level 04 reaches grounding, because a '
        + 'return path sized as an afterthought is the cause of a whole family of faults.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Quantity', 'Symbol', 'Unit', 'Water analogy'],
        rows: ['Charge', 'Current', 'Voltage', 'Resistance', 'Power'],
        cells: [
          ['Q', 'coulomb, C', 'A quantity of water'],
          ['I', 'ampere, A', 'Flow rate, litres per second'],
          ['V', 'volt, V', 'Pressure difference between two points'],
          ['R', 'ohm, Ω', 'How narrow the pipe is'],
          ['P', 'watt, W', 'Pressure times flow']
        ],
        caption: 'The vocabulary of this level with the analogy that supports it. The analogy '
          + 'fails on two points: current is not consumed, and the effect travels far faster '
          + 'than the charge carriers do.'
      },
      formulas: [
        { name: 'Current as rate of charge', expr: 'I = Q / t',
          note: 'One ampere is one coulomb per second. A 20 Ah battery has delivered 72000 '
            + 'coulombs when it is flat.' }
      ],
      steps: [
        'Set the multimeter to volts and measure across a component: two probes, two points.',
        'Set it to amperes and break the circuit to insert the meter in series.',
        'Note that measuring current requires breaking the circuit and measuring voltage does '
        + 'not. That difference is the analogy working.'
      ],
      code: null,
      experiment: 'Measure the voltage across a lamp and the current through it, then move the '
        + 'ammeter to the other side of the lamp and measure again. The current is the same on '
        + 'both sides.',
      expect: ['Identical current before and after the load, which is the proof that current '
        + 'is not consumed.'],
      trouble: [
        ['The meter reads zero volts everywhere',
          'One probe is not connected, or both are on the same node',
          'Voltage is between two points. Put the black probe on a known reference and move '
          + 'only the red one.'],
        ['A fuse in the meter blows when measuring',
          'The meter was in current mode and placed across a voltage',
          'In current mode a meter is nearly a short circuit. It goes in series only.']
      ],
      safety: [
        'A battery can deliver hundreds of amperes into a short circuit. Never put a meter in '
        + 'current mode across a battery, and remove rings and watches before working on one. '
        + 'Clause 14.2 names short-circuit and battery hazards.'
      ],
      exercises: [
        'How many coulombs does a 20 Ah battery hold?',
        'Explain to someone else why current is the same on both sides of a lamp but voltage is '
        + 'not.'
      ],
      quiz: [
        { q: 'Why must voltage always be measured between two points?',
          options: ['Because voltage is a difference in energy per charge between two places',
            'Because of safety rules',
            'Because current flows in a loop', 'Because meters have two probes'],
          a: 0,
          why: 'There is no such thing as the voltage at a point without an implied reference. '
            + 'The reference is usually the system ground.' },
        { q: 'Where does the water analogy mislead?',
          options: ['It suggests a battery is a pump',
            'It suggests current is consumed by a load', 'It suggests voltage is a difference',
            'It suggests resistance opposes flow'],
          a: 1,
          why: 'Water is used up; charge is not. Energy is consumed and the current returns to '
            + 'the source unchanged.' }
      ],
      summary: 'Charge, current, voltage and resistance, with the water analogy carrying most '
        + 'of the intuition. Voltage is always between two points. Current is not consumed: it '
        + 'returns to the source, which is why the return path matters as much as the supply.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 1, and clause 14.2 on electrical safety.'],
      done: ['You can measure voltage and current correctly and explain why one needs the '
        + 'circuit broken and the other does not.']
    },
    {
      slug: 'voltage', topic: 'Voltage', minutes: 25,
      title: 'Voltage on a vehicle: rails, drops and why 24 V was chosen',
      intro: 'A machine has several voltages at once, and most electrical trouble on a first '
        + 'build is a voltage that sagged somewhere between where it was made and where it was '
        + 'needed.',
      objectives: [
        'Explain voltage drop along a conductor and compute it.',
        'Justify a system voltage choice for a battery-powered machine.',
        'List the rails ARSTNR needs and what each supplies.'
      ],
      pre: ['Electricity fundamentals.'],
      tools: ['A multimeter'],
      parts: [],
      terms: [
        ['Rail', 'A supply voltage distributed through a system, such as the 24 V drive rail or '
          + 'the 5 V logic rail.'],
        ['Voltage drop', 'The voltage lost along a conductor carrying current, equal to I R of '
          + 'the conductor itself.'],
        ['Brownout', 'A supply falling below the minimum a device needs, usually causing a '
          + 'reset rather than a clean failure.']
      ],
      explain: [
        'Every conductor has resistance, so every conductor carrying current drops voltage: '
        + 'V_drop = I R_wire. It is easy to under-estimate. Two metres of 1.5 mm² copper there '
        + 'and back is about 0.046 Ω, and at 10 A that is 0.46 V. On a 24 V rail that is '
        + 'tolerable; on a 5 V logic rail it is a disaster, which is why logic is never fed '
        + 'down a long thin wire from the battery but from a regulator placed near the load.',
        'A higher system voltage reduces current for the same power, and since drop and heating '
        + 'both scale with current, that helps twice: the voltage lost is proportional to '
        + 'current and the heat to current squared. Running the ARSTNR drive at 24 V rather '
        + 'than 12 V halves the current for the same power, quarters the heating in the cables, '
        + 'and allows thinner wiring. The counter-pressures are that components for higher '
        + 'voltages can cost more and that above roughly 50 V the safety regime changes '
        + 'entirely. For a machine of this size 24 V is the usual and defensible answer.',
        'The rails this machine needs: a drive rail at the battery voltage for the motor '
        + 'drivers; 5 V for the Arduino and most sensors; 5 V at a higher current for the '
        + 'Raspberry Pi 5, which can demand several amperes in bursts; and 3.3 V for any sensor '
        + 'that needs it, often derived on the sensor board itself. Each rail wants its own '
        + 'regulator sized for its load and its own fuse.',
        'The failure this prevents is the one from level 01: the machine works on the bench and '
        + 'resets in the field. On a bench supply the voltage holds; on a battery with real '
        + 'wiring, four motors starting together pull a large current, the drop across the '
        + 'wiring and the battery&rsquo;s own internal resistance appears instantly, and the logic '
        + 'rail dips below the microcontroller&rsquo;s minimum. The fixes are thicker cable, a '
        + 'separate feed for logic, bulk capacitance near the drivers, and a regulator with '
        + 'enough headroom.'
      ],
      formulas: [
        { name: 'Voltage drop in a cable', expr: 'V_drop = I × R_cable,  R = ρ L / A',
          note: 'ρ for copper is about 1.72e-8 Ω·m at 20 °C. Use the there-and-back length: '
            + 'the return conductor drops voltage too.' },
        { name: 'Current for a given power', expr: 'I = P / V',
          note: '200 W at 12 V is 16.7 A; at 24 V it is 8.3 A. Halving the current quarters the '
            + 'cable heating.' }
      ],
      fig: {
        k: 'bars',
        unit: 'V dropped',
        rows: [
          ['1.5 mm², 2 m round trip, 10 A', 0.46, 'Fine on 24 V, fatal on a 5 V logic rail'],
          ['2.5 mm², 2 m round trip, 10 A', 0.28, 'Thicker cable, less drop'],
          ['1.5 mm², 2 m round trip, 20 A', 0.92, 'Current doubled, drop doubled'],
          ['4.0 mm², 2 m round trip, 20 A', 0.34, 'The right cable for a 20 A drive feed'],
          ['0.5 mm², 2 m round trip, 2 A', 0.27, 'A sensor feed: thin is fine at low current']
        ],
        caption: 'Voltage dropped in copper cable, computed from ρ L / A with ρ = 1.72e-8 Ω·m '
          + 'and the round-trip length. Calculated values, not measurements of any cable.'
      },
      steps: [
        'Work out the worst-case current in each cable run.',
        'Compute the round-trip resistance from length and cross-section.',
        'Multiply for the drop, and compare with what the load tolerates.',
        'Increase the cross-section, shorten the run, or move the regulator closer.'
      ],
      code: null,
      experiment: 'Measure the voltage at the battery terminals and at the motor driver '
        + 'terminals with the motors running hard. The difference is your wiring drop, '
        + 'measured rather than calculated.',
      expect: ['The measured drop is at least as large as the calculated one, because '
        + 'connectors and terminals add resistance the calculation ignores.'],
      trouble: [
        ['The controller resets whenever the motors start',
          'Logic rail browning out from drop across shared wiring and battery internal '
          + 'resistance',
          'Feed logic separately from the battery, add bulk capacitance at the drivers, and '
          + 'increase the drive cable cross-section.']
      ],
      safety: [
        'Even at 24 V a short circuit through a battery can melt metal and start a fire. Fuse '
        + 'every feed close to the source, which is what the fuses lesson covers.'
      ],
      exercises: [
        'Compute the drop in 3 m of 2.5 mm² copper, there and back, carrying 15 A.',
        'Decide where each of the four ARSTNR rails should be regulated and why.'
      ],
      quiz: [
        { q: 'Doubling the system voltage for the same power does what to cable heating?',
          options: ['Leaves it unchanged', 'Halves it', 'Quarters it', 'Doubles it'],
          a: 2,
          why: 'Halving the current quarters I²R, so the heating falls by four.' },
        { q: 'Why should a 5 V logic rail be regulated near its load?',
          options: ['To reduce noise only',
            'Because regulators need airflow',
            'To save cable', 'Because the drop along a long run is a large fraction of 5 V'],
          a: 3,
          why: 'Half a volt is 2 % of 24 V and 10 % of 5 V. The same drop that is negligible on '
            + 'one rail is fatal on the other.' }
      ],
      summary: 'Every conductor drops I R, and the same drop that is nothing on 24 V can kill a '
        + '5 V rail. A higher system voltage halves current and quarters heating, which is why '
        + '24 V suits this machine. Regulate each rail near its load, and feed logic separately '
        + 'from the motors.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 2, and clause 3.12 topic 12 on power distribution.'],
      done: ['You can size a cable for an acceptable voltage drop and lay out the machine&rsquo;s '
        + 'supply rails.'],
      calcs: ['arstnr-cable']
    },
    {
      slug: 'current', topic: 'Current', minutes: 25,
      title: 'Current: what it heats, what it melts, and how to measure it safely',
      intro: 'Current is the quantity that sets wire size, fuse rating and how hot everything '
        + 'gets. It is also the one that is awkward to measure, which is why people guess it.',
      objectives: [
        'Relate current to heating in a conductor.',
        'Select a conductor cross-section for a stated current.',
        'Measure current with a shunt, a clamp meter and a sense resistor.'
      ],
      pre: ['Voltage.'],
      tools: ['A multimeter', 'A clamp meter if available'],
      parts: [],
      terms: [
        ['Current density', 'Current per unit cross-sectional area. Too high and the conductor '
          + 'overheats.'],
        ['Inrush current', 'The brief very high current when a motor starts or a capacitor '
          + 'charges. It sizes fuses and drivers, not the steady current.'],
        ['Shunt', 'A precise low-value resistor used to measure current by the voltage across '
          + 'it.']
      ],
      explain: [
        'Current heats a conductor as I² R, so doubling the current quadruples the heat. Cable '
        + 'ratings in tables are really about how hot the insulation gets, which is why the '
        + 'same cable is rated differently in free air, in a bundle and in a conduit: the '
        + 'rating is about getting rid of the heat, not about the copper.',
        'Inrush is the number that catches people. A stalled or starting DC motor draws its '
        + 'stall current, which can be five to ten times its running current, for as long as it '
        + 'takes to accelerate. Four motors starting together on the ARSTNR machine can pull a '
        + 'multiple of the steady figure for a fraction of a second. Cables tolerate that '
        + 'briefly, fuses must be chosen not to blow on it, and the driver and the battery must '
        + 'both be able to supply it.',
        'Three ways to measure it. A meter in series is accurate and requires breaking the '
        + 'circuit, and the meter must be rated for the current. A clamp meter measures without '
        + 'breaking anything, and the DC-capable kind is the practical tool for a vehicle. A '
        + 'sense resistor with an amplifier is how the machine measures its own current '
        + 'continuously, which level 12 uses for diagnostics: a motor whose current rises while '
        + 'its speed falls is a motor meeting an obstruction.',
        'That last use is worth noticing early. Motor current is one of the most informative '
        + 'signals on the machine. It tells you about load, about stalls, about a jammed picking '
        + 'mechanism and about a wheel that has started digging, and it costs one resistor and '
        + 'one amplifier per channel.'
      ],
      formulas: [
        { name: 'Heating in a conductor', expr: 'P = I² R',
          note: 'Doubling current quadruples heating, which is why current rather than voltage '
            + 'sets cable size.' },
        { name: 'Shunt measurement', expr: 'I = V_shunt / R_shunt',
          note: 'A 0.01 Ω shunt at 10 A gives 100 mV, which an amplifier can turn into a usable '
            + 'signal. The shunt itself dissipates I² R: 1 W at 10 A.' }
      ],
      fig: {
        k: 'scale',
        unit: 'A',
        bands: [
          ['Arduino Mega and sensors', 0.3, 'Small and steady'],
          ['Raspberry Pi 5 with camera', 3.0, 'Bursty; needs a proper 5 V supply'],
          ['One drive motor, running', 4.0, 'The design case for continuous rating'],
          ['Four drive motors, running', 16.0, 'What the main cable carries'],
          ['Four drive motors, starting together', 60.0, 'Brief, and it sizes the fuse and driver']
        ],
        caption: 'Illustrative current demands for an ARSTNR-class machine, to show the shape '
          + 'of the problem: the starting figure is several times the running one. These are '
          + 'plausible design figures, not measurements of any built machine.'
      },
      steps: [
        'Estimate the steady current of each load from its power and rail voltage.',
        'Estimate the inrush, using the motor stall current from its data sheet.',
        'Size cable for the steady current and check it tolerates the inrush briefly.',
        'Size fuses to pass the inrush and to clear a genuine fault.'
      ],
      code: null,
      experiment: 'With a clamp meter on the main battery lead, start the machine from rest and '
        + 'watch the peak. Compare it with the steady running current.',
      expect: ['The starting peak is several times the running current and lasts well under a '
        + 'second.'],
      trouble: [
        ['Fuses blow every time the machine starts',
          'Fuse rated for the running current, not for the inrush',
          'Use a time-delay fuse rated above the inrush but below the cable and fault limits.']
      ],
      safety: [
        'Never insert a meter in current mode into a high-current circuit it is not rated for: '
        + 'it becomes a short. Use a clamp meter for anything above a few amperes.'
      ],
      exercises: [
        'A motor draws 4 A running and has a stall current of 28 A. Four of them start together. '
        + 'What does the main cable see, and for how long?',
        'Size a shunt that gives 50 mV at 20 A, and compute its power dissipation.'
      ],
      quiz: [
        { q: 'Why is a cable current rating really a thermal rating?',
          options: ['Because the limit is how hot the insulation gets, which depends on how the heat '
            + 'escapes',
            'Because of voltage drop', 'Because of inrush', 'Because copper melts easily'],
          a: 0,
          why: 'The same conductor is rated differently in free air and in a bundle, which only '
            + 'makes sense if the rating is about heat removal.' },
        { q: 'What sizes the fuse on a motor feed?',
          options: ['The running current',
            'The inrush, which it must pass, and the fault level, which it must clear',
            'The cable length', 'The battery capacity'],
          a: 1,
          why: 'A fuse that blows on every start is useless, and one that never clears a fault '
            + 'is dangerous. It must sit between the two.' }
      ],
      summary: 'Current heats as I² R, so it sets cable size and fuse rating, and cable ratings '
        + 'are thermal ratings. Inrush on motor start is several times running current and sizes '
        + 'the fuse and driver. Measure with a clamp for convenience and a shunt for continuous '
        + 'monitoring, because motor current is one of the most informative diagnostics on the '
        + 'machine.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 3, and clause 3.12 topic 18 on system '
        + 'diagnostics.'],
      done: ['You can size a cable and a fuse for a motor feed and justify both against inrush.']
    },
    {
      slug: 'resistance', topic: 'Resistance', minutes: 25,
      title: 'Resistance: in components, in wires, and where it is not wanted',
      intro: 'Resistance is useful in a resistor and a nuisance everywhere else, and most '
        + 'intermittent electrical faults on a vehicle are resistance that appeared where it '
        + 'should not be.',
      objectives: [
        'Compute resistance of a conductor from resistivity, length and area.',
        'Combine resistances in series and parallel.',
        'Diagnose faults caused by unwanted contact resistance.'
      ],
      pre: ['Current.'],
      tools: ['A multimeter'],
      parts: ['Assorted resistors'],
      terms: [
        ['Resistivity', 'A material property, ρ, in ohm-metres. Copper is about 1.72e-8 Ω·m.'],
        ['Contact resistance', 'Resistance at a joint between two conductors. It rises with '
          + 'corrosion, looseness and dirt.'],
        ['Temperature coefficient', 'How much a resistance changes with temperature. Copper '
          + 'rises about 0.4 % per °C.']
      ],
      explain: [
        'A conductor&rsquo;s resistance is R = ρ L / A: longer is more, thicker is less, and the '
        + 'material sets the constant. Copper and aluminium are the practical conductors; '
        + 'aluminium has about 1.6 times the resistivity of copper for the same section, which '
        + 'matters mostly for large cables.',
        'Resistances in series add; in parallel the reciprocals add, so two equal resistors in '
        + 'parallel give half the value. The practical use on this machine is the current '
        + 'divider formed when a sense resistor sits beside a load, and the voltage divider '
        + 'used to bring a battery voltage down into the range an analogue input can read, '
        + 'which level 05 uses directly.',
        'Unwanted resistance is the field problem. A corroded crimp, a loose screw terminal, a '
        + 'connector with a film on its contacts: each adds a fraction of an ohm, and a fraction '
        + 'of an ohm at 15 A drops volts and dissipates watts in a joint that was never designed '
        + 'to be a heater. The symptoms are intermittent, worse under load, and often worse when '
        + 'cold or wet. They are also why crimp quality and connector choice are not minor '
        + 'details on a machine that works in standing water.',
        'Copper&rsquo;s resistance rises about 0.4 % per degree, so a cable that is comfortably sized '
        + 'at 20 °C is slightly worse at 60 °C, and a joint that is heating because it is '
        + 'resistive gets more resistive as it heats. That is a positive feedback and it is how '
        + 'a bad connection becomes a burnt one.'
      ],
      formulas: [
        { name: 'Conductor resistance', expr: 'R = ρ L / A',
          note: 'ρ = 1.72e-8 Ω·m for copper. One metre of 1.5 mm² copper is about 0.0115 Ω.' },
        { name: 'Series and parallel', expr: 'R_series = R₁ + R₂;  1/R_parallel = 1/R₁ + 1/R₂',
          note: 'Two equal resistors in parallel give half; in series, double.' },
        { name: 'Voltage divider', expr: 'V_out = V_in × R₂ / (R₁ + R₂)',
          note: 'Used to bring 24 V into the 0 to 5 V range of an analogue input. The divider '
            + 'draws current continuously, so choose values in the tens of kilohms.' }
      ],
      fig: {
        k: 'chain',
        nodes: ['A good crimp: under 1 mΩ', 'Corrosion forms a film',
          'Resistance rises to tens of mΩ', 'I²R heats the joint',
          'Heat raises resistance further', 'Burnt connector, intermittent fault'],
        caption: 'How a connection fails on a machine that lives in water. The feedback in the '
          + 'last two boxes is why a slightly bad joint does not stay slightly bad.'
      },
      steps: [
        'Measure resistance only with the circuit unpowered.',
        'To find a bad joint, measure the voltage across it while it carries current: a good '
        + 'joint drops almost nothing.',
        'Compare each joint in a run; the outlier is the fault.'
      ],
      code: null,
      experiment: 'Measure the voltage across each crimp and terminal in a loaded cable run. A '
        + 'sound joint drops a few millivolts; a failing one drops tens or hundreds.',
      expect: ['Nearly all the drop in a healthy run is in the cable itself, spread evenly, not '
        + 'concentrated at a joint.'],
      trouble: [
        ['An intermittent fault that worsens under load',
          'Contact resistance at a crimp, terminal or connector',
          'Voltage-drop test each joint under load rather than measuring resistance unpowered; '
          + 'a meter reads a bad joint as nearly zero ohms at a milliamp.']
      ],
      safety: [
        'Measure resistance only with power removed. A resistance range applies a small voltage '
        + 'and will give meaningless readings, or damage the meter, on a live circuit.'
      ],
      exercises: [
        'Compute the resistance of 2.5 m of 1.0 mm² copper.',
        'Design a divider to bring 30 V maximum down to 4.5 V at an analogue input, and compute '
        + 'the current it wastes.'
      ],
      quiz: [
        { q: 'Why does measuring resistance with a meter miss a bad crimp?',
          options: ['Resistance is not the problem',
            'Meters are inaccurate', 'A meter tests at a milliamp, where the bad joint still conducts; the fault only '
            + 'shows at working current',
            'The crimp is inaccessible'],
          a: 2,
          why: 'The test current is too small to reveal a contact that fails under load. Use a '
            + 'voltage-drop test while the circuit carries its real current.' },
        { q: 'Why does a resistive joint tend to get worse?',
          options: ['Current increases over time',
            'The meter damages it',
            'Vibration loosens it further', 'I²R heats it, heat raises copper resistance, which raises the heating'],
          a: 3,
          why: 'It is a positive feedback: more resistance, more heat, more resistance. That is '
            + 'how a poor joint becomes a burnt one.' }
      ],
      summary: 'R = ρ L / A, series adds, parallel halves for equal pairs, and a divider scales '
        + 'a voltage for an analogue input. The resistance that matters in the field is the '
        + 'unwanted kind at joints, and it is found by measuring voltage drop under load, not '
        + 'resistance with a meter.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 4, and clause 3.4 topic 23 on troubleshooting.'],
      done: ['You can find a bad connection with a voltage-drop test and design a divider for an '
        + 'analogue input.']
    },
    {
      slug: 'ohms-law', topic: 'Ohm\'s law', minutes: 25,
      title: 'Ohm&rsquo;s law, the power triangle, and the four things they predict',
      intro: 'Two equations cover most of the electrical arithmetic in this project, and '
        + 'combining them gives four forms that answer almost any question about a DC load.',
      objectives: [
        'Apply V = I R and P = V I and their rearrangements.',
        'Predict the current and dissipation of a load from two known quantities.',
        'Say where Ohm&rsquo;s law does not apply and why that matters here.'
      ],
      pre: ['Resistance.'],
      tools: ['A calculator', 'A multimeter'],
      parts: ['Resistors of known value and power rating'],
      terms: [
        ['Ohmic', 'A device whose current is proportional to voltage. A resistor is; a diode, '
          + 'an LED and a motor are not.'],
        ['Power rating', 'How much a component can dissipate without overheating. Exceeding it '
          + 'is the commonest way to destroy a resistor.']
      ],
      explain: [
        'V = I R and P = V I. Substituting one into the other gives P = I² R and P = V² / R, '
        + 'and between the four forms any two known quantities give the other two. That is the '
        + 'whole toolkit for a resistive DC load.',
        'The practical use is sizing. An LED indicator on a 5 V rail needing 10 mA with a 2 V '
        + 'forward drop needs a series resistor of (5 − 2) / 0.01 = 300 Ω, dissipating '
        + '0.01² × 300 = 0.03 W, so any common resistor will do. A bleeder resistor across a '
        + '24 V rail at 10 kΩ dissipates 24² / 10000 = 0.058 W, also fine. A 10 Ω resistor used '
        + 'to limit inrush on a 24 V rail dissipates 57.6 W at the instant of switch-on, which '
        + 'is emphatically not fine for a quarter-watt part, and that is the calculation people '
        + 'skip.',
        'Ohm&rsquo;s law applies to ohmic devices. A diode is not ohmic: its current rises '
        + 'exponentially with voltage above a threshold, which is why an LED must never be '
        + 'connected without a current-limiting resistor. A motor is not ohmic either: its '
        + 'current depends on its speed, because a spinning motor generates a back EMF that '
        + 'opposes the supply. A stalled motor has only its winding resistance to limit it, '
        + 'which is exactly why stall current is so much larger than running current.',
        'That motor point deserves emphasis because it connects to level 02. The current a '
        + 'motor draws is (V − back EMF) / R_winding. At full speed the back EMF is close to '
        + 'the supply and the current is small; at stall the back EMF is zero and the current '
        + 'is V / R_winding, which for a small winding resistance is enormous. The driver and '
        + 'the fuse have to survive it, and the firmware in level 05 has to detect it.'
      ],
      formulas: [
        { name: 'Ohm&rsquo;s law and power', expr: 'V = I R;  P = V I = I² R = V² / R',
          note: 'Four forms; any two known quantities give the rest, for an ohmic load.' },
        { name: 'Motor current', expr: 'I = (V − E_back) / R_winding',
          note: 'E_back is proportional to speed. At stall it is zero, so the current is limited '
            + 'only by the winding resistance.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Motor speed, fraction of no-load',
        ylabel: 'Current, fraction of stall current',
        series: [
          { name: 'Current falls as back EMF rises', pts: [[0, 1], [0.2, 0.8], [0.4, 0.6],
            [0.6, 0.4], [0.8, 0.2], [1, 0]] }
        ],
        caption: 'Why a motor is not an ohmic load: current depends on speed through the back '
          + 'EMF. The stall case at the left is the one that sizes the driver and the fuse. '
          + 'Idealised straight-line model.'
      },
      steps: [
        'Identify which two quantities you know.',
        'Pick the form of the power equation that uses them.',
        'Compute the other two.',
        'Check the dissipation against the component&rsquo;s power rating, with margin.'
      ],
      code: null,
      experiment: 'Measure the voltage across and current through a resistor at two supply '
        + 'voltages. The ratio stays constant, which is Ohm&rsquo;s law. Repeat with an LED and '
        + 'resistor in series and the ratio across the LED does not.',
      expect: ['The resistor is linear; the LED is not, its voltage barely changing while '
        + 'current changes a lot.'],
      trouble: [
        ['A resistor discolours or burns',
          'Dissipation exceeds its power rating',
          'Compute I² R or V² / R and choose a part rated at least twice that.'],
        ['An LED connected directly to a supply fails instantly',
          'No current limiting, and the device is not ohmic',
          'Always use a series resistor or a constant-current driver.']
      ],
      safety: [
        'A resistor dissipating near its rating runs hot enough to burn. Mount power resistors '
        + 'clear of wiring and plastics.'
      ],
      exercises: [
        'A 12 Ω heater on 24 V: find the current and the power.',
        'A motor has a winding resistance of 0.6 Ω on a 24 V rail. What is its stall current, '
        + 'and what does that mean for the driver?'
      ],
      quiz: [
        { q: 'A 10 Ω resistor across 24 V dissipates what?',
          options: ['57.6 W', '240 W', '0.24 W', '2.4 W'],
          a: 0,
          why: 'P = V² / R = 576 / 10 = 57.6 W, which destroys any ordinary small resistor.' },
        { q: 'Why does a stalled motor draw so much more current than a running one?',
          options: ['Its resistance falls',
            'It generates no back EMF when stationary, so only the winding resistance limits '
            + 'the current', 'The driver increases the voltage', 'Friction increases'],
          a: 1,
          why: 'I = (V − E_back) / R. With E_back zero, the current is V / R_winding.' }
      ],
      summary: 'V = I R and P = V I give four forms that answer most DC questions. Check '
        + 'dissipation against the part rating every time. Diodes and motors are not ohmic: a '
        + 'motor&rsquo;s current depends on its speed through the back EMF, which is why stall current '
        + 'is large and why it sizes the driver and the fuse.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 5, and clause 3.4 practical "Construct basic '
        + 'electronic circuits".'],
      done: ['You can size a resistor for a job and compute a motor stall current from its '
        + 'winding resistance.'],
      calcs: ['arstnr-ohm']
    },
    {
      slug: 'dc-circuits', topic: 'DC circuits', minutes: 30,
      title: 'Analysing a circuit: Kirchhoff, dividers and the loaded divider trap',
      intro: 'Two laws from Kirchhoff plus Ohm&rsquo;s law will analyse any DC circuit in this '
        + 'project, and one specific trap catches almost everyone the first time.',
      objectives: [
        'Apply Kirchhoff&rsquo;s current and voltage laws.',
        'Analyse series-parallel networks.',
        'Explain why a voltage divider sags when loaded, and design around it.'
      ],
      pre: ['Ohm&rsquo;s law.'],
      tools: ['A multimeter'],
      parts: ['Resistors, a breadboard, a supply'],
      terms: [
        ['Node', 'A point where two or more components connect; everything on it is at the same '
          + 'voltage.'],
        ['Loop', 'Any closed path round a circuit.'],
        ['Thevenin resistance', 'The resistance a circuit appears to have when looked back into '
          + 'from its output. For a divider it is the two resistors in parallel.']
      ],
      explain: [
        'Kirchhoff&rsquo;s current law: the currents into a node sum to zero, because charge does not '
        + 'accumulate there. Kirchhoff&rsquo;s voltage law: the voltages round any loop sum to zero, '
        + 'because you end where you started. With Ohm&rsquo;s law those two will solve any DC '
        + 'network, and for the networks in this project the arithmetic is simple.',
        'Series-parallel reduction handles most real cases: collapse parallel groups, add series '
        + 'chains, work back to find the branch currents. The discipline that avoids mistakes is '
        + 'to label every node with a name and every branch with a current direction before '
        + 'starting, and to accept a negative answer as meaning the current flows the other way '
        + 'rather than as an error.',
        'The trap is the loaded divider. A divider of two 10 kΩ resistors on 24 V gives 12 V '
        + 'with nothing attached. Attach a load of 10 kΩ and the lower arm becomes 5 kΩ in '
        + 'effect, so the output falls to 8 V. The divider&rsquo;s output resistance is the two arms '
        + 'in parallel, 5 kΩ here, and any load comparable to that pulls the output down. The '
        + 'rule of thumb is to make the divider at least ten times stiffer than the load, or to '
        + 'buffer it.',
        'On this machine that matters where a divider feeds an analogue input. A microcontroller '
        + 'analogue input is high impedance but not infinite, and its sampling capacitor draws a '
        + 'brief current at each conversion, so a divider made from megohm resistors to save '
        + 'power will give readings that are wrong and that change with sampling rate. Tens of '
        + 'kilohms is the usual compromise: low enough to drive the input, high enough not to '
        + 'waste much power.'
      ],
      formulas: [
        { name: 'Kirchhoff', expr: 'Σ I_into node = 0;  Σ V round a loop = 0',
          note: 'With Ohm&rsquo;s law, these solve any DC network.' },
        { name: 'Loaded divider output', expr:
            'V_out = V_in × (R₂ ∥ R_load) / (R₁ + (R₂ ∥ R_load))',
          note: 'R₂ ∥ R_load means the two in parallel. With R₁ = R₂ = 10 kΩ and R_load = '
            + '10 kΩ, 24 V gives 8 V, not 12 V.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Load resistance / divider output resistance',
        ylabel: 'Output as a fraction of the unloaded value',
        series: [
          { name: 'Divider sag', pts: [[0.5, 0.33], [1, 0.5], [2, 0.67], [5, 0.83], [10, 0.91],
            [20, 0.95], [50, 0.98]] }
        ],
        caption: 'How much a divider sags against how stiff it is relative to its load. At a '
          + 'ratio of ten the error is about 9 %, which is why "ten times stiffer" is a rule of '
          + 'thumb rather than a guarantee. Computed from the loaded-divider expression.'
      },
      steps: [
        'Label every node and assume a direction for every branch current.',
        'Write the current law at each node and the voltage law round each loop.',
        'Solve, and interpret negative currents as flowing the other way.',
        'For any divider, compute its output resistance and compare with the load.'
      ],
      code: null,
      experiment: 'Build a 10 kΩ / 10 kΩ divider on 12 V and measure the output unloaded, then '
        + 'with a 10 kΩ, 100 kΩ and 1 MΩ load. Compare with the computed values.',
      expect: ['The measured sag matches the loaded-divider formula closely, and is negligible '
        + 'once the load is around a hundred times the output resistance.'],
      trouble: [
        ['An analogue reading is consistently low and changes with sample rate',
          'The divider feeding it is too high an impedance for the input&rsquo;s sampling capacitor',
          'Reduce the divider resistances to the tens of kilohms, or add a buffer amplifier.']
      ],
      safety: [],
      exercises: [
        'Analyse a network of a 100 Ω in series with two parallel 220 Ω on 12 V: find every '
        + 'current.',
        'Design a divider from 30 V to 4.5 V that will be read by an analogue input, and '
        + 'justify the resistance values.'
      ],
      quiz: [
        { q: 'A 10 k / 10 k divider on 24 V feeds a 10 kΩ load. What is the output?',
          options: ['24 V', '12 V', '8 V', '6 V'],
          a: 2,
          why: 'The lower arm becomes 10 k in parallel with 10 k = 5 k, so the output is 24 × 5 '
            + '/ 15 = 8 V.' },
        { q: 'What is a voltage divider&rsquo;s output resistance?',
          options: ['The upper resistor only', 'The lower resistor only',
            'The sum of the two resistors', 'The two resistors in parallel'],
          a: 3,
          why: 'Looking back into the output, both arms appear in parallel, which is what the '
            + 'load sees.' }
      ],
      summary: 'Kirchhoff&rsquo;s two laws with Ohm&rsquo;s law solve any DC circuit here. Reduce '
        + 'series-parallel networks methodically with labelled nodes. A divider&rsquo;s output '
        + 'resistance is its two arms in parallel, and a load of similar size pulls it down, '
        + 'which is the trap behind most wrong analogue readings.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 6.'],
      done: ['You can analyse the circuits in this project and design a divider that holds its '
        + 'voltage under its real load.']
    },
    {
      slug: 'ac-fundamentals', topic: 'AC fundamentals', minutes: 25,
      title: 'AC, and why a DC machine still has to think about it',
      intro: 'ARSTNR runs on a battery, so everything is DC. It still has AC in it, in three '
        + 'places that cause trouble if ignored.',
      objectives: [
        'Define frequency, period, peak and RMS.',
        'Identify the AC present in a nominally DC machine.',
        'Explain why switching converters and motor drivers generate interference.'
      ],
      pre: ['DC circuits.'],
      tools: ['An oscilloscope if available'],
      parts: [],
      terms: [
        ['RMS', 'Root mean square: the equivalent DC value that would deliver the same heating. '
          + 'For a sine wave it is the peak divided by √2.'],
        ['Ripple', 'The AC component riding on a DC rail, from switching or from imperfect '
          + 'smoothing.'],
        ['EMI', 'Electromagnetic interference: unwanted coupling of fast-changing signals into '
          + 'other circuits.']
      ],
      explain: [
        'The basic quantities: frequency in hertz, period as its reciprocal, peak value, and '
        + 'RMS, which for a sine wave is peak divided by √2. RMS matters because it is the '
        + 'figure that corresponds to heating, which is why mains is quoted that way.',
        'This machine has no mains and still has AC in three places. First, PWM: the motor '
        + 'drivers switch the supply on and off thousands of times a second, which is a square '
        + 'wave, and a square wave is full of harmonics. Second, switching regulators: every '
        + 'DC-DC converter works by switching at high frequency, and leaves ripple on its '
        + 'output. Third, the motors themselves: brushed motors generate electrical noise at '
        + 'the commutator continuously.',
        'The consequences are practical. Ripple on a 5 V rail appears directly in analogue '
        + 'readings, so a sensor measured against a noisy rail reads noise. Fast switching '
        + 'edges couple into nearby signal wires, which is why encoder and sensor cables should '
        + 'not be bundled with motor cables and why twisted pairs and shields earn their keep. '
        + 'And commutator noise can get back into the supply, which is why a brushed motor '
        + 'usually wants small capacitors across its terminals and to its case.',
        'The rule that follows for layout, and it reappears in level 12: keep the high-current '
        + 'switching loop physically small, keep sensitive analogue wiring away from it, and '
        + 'give the two separate return paths that meet at exactly one point. Most of what '
        + 'looks like a mysterious sensor fault on a first build is this.'
      ],
      formulas: [
        { name: 'Frequency and period', expr: 'f = 1 / T',
          note: 'A 20 kHz PWM carrier has a period of 50 μs.' },
        { name: 'RMS of a sine', expr: 'V_rms = V_peak / √2',
          note: 'Only for a sine. For a square wave of equal mark and space, RMS equals the '
            + 'peak.' }
      ],
      fig: {
        k: 'cols',
        groups: [
          ['PWM switching', ['Motor drivers switch at kilohertz',
            'Square waves are rich in harmonics', 'Couples into nearby signal wires']],
          ['Switching regulators', ['Every DC-DC converter switches',
            'Leaves ripple on its output', 'Analogue readings ride on that ripple']],
          ['Brushed motors', ['Commutator sparks continuously',
            'Noise goes back into the supply', 'Capacitors at the motor terminals help']],
          ['The layout rules', ['Small switching loops',
            'Analogue wiring away from motor cables', 'Separate returns, joined at one point']]
        ],
        caption: 'The AC inside a DC machine, and what to do about it. The last column is the '
          + 'summary that level 12 builds on.'
      },
      formulas2: null,
      steps: [],
      code: null,
      experiment: 'With an oscilloscope on the 5 V rail, run the drive motors and watch the '
        + 'ripple appear. Then move the scope ground lead and watch the apparent noise change, '
        + 'which is a lesson about measurement as much as about noise.',
      expect: ['Ripple on the logic rail increases markedly when the motors run, and its '
        + 'apparent amplitude depends on where the scope ground is connected.'],
      trouble: [
        ['Analogue sensor readings become noisy only when the motors run',
          'PWM switching coupling into the sensor wiring or riding on the supply rail',
          'Separate the cable routes, use twisted pairs, add decoupling at the sensor, and give '
          + 'analogue circuits a clean supply.']
      ],
      safety: [],
      exercises: [
        'A PWM carrier is 20 kHz. What is its period, and why does that matter for a motor '
        + 'current measurement sampled at 1 kHz?',
        'Name the three sources of AC on this machine and one mitigation for each.'
      ],
      quiz: [
        { q: 'Why does a square wave cause more interference than a sine of the same frequency?',
          options: ['Its fast edges contain high-frequency harmonics that couple easily',
            'It lasts longer',
            'It has a higher RMS value', 'It has a higher voltage'],
          a: 0,
          why: 'Coupling rises with frequency, and the sharp edges of a square wave carry '
            + 'energy at many times the switching frequency.' },
        { q: 'Where should analogue sensor cables not be routed?',
          options: ['Near the chassis', 'Bundled with motor and PWM cables', 'Near the battery',
            'Along the frame'],
          a: 1,
          why: 'Bundling puts the sensitive wires in the strongest part of the switching '
            + 'fields, which is the easiest interference to avoid by routing.' }
      ],
      summary: 'Frequency, period and RMS are the vocabulary. This DC machine contains AC from '
        + 'PWM, from switching regulators and from brushed motors, and the consequences are '
        + 'ripple in analogue readings and coupling into signal wires. Small switching loops, '
        + 'separated routes and single-point returns are the answers.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 7, and clause 3.12 topic 13 on electrical '
        + 'integration.'],
      done: ['You can name the AC sources in this machine and the layout rules that keep them '
        + 'out of the sensors.']
    },
    {
      slug: 'electrical-power', topic: 'Electrical power', minutes: 25,
      title: 'The power budget: adding it all up before buying a battery',
      intro: 'A power budget is a table that decides the battery, the cable sizes, the '
        + 'regulators and the runtime. It is the most useful single document in the electrical '
        + 'design.',
      objectives: [
        'Build a power budget with steady, peak and duty-cycled loads.',
        'Distinguish the figure that sizes the battery from the one that sizes the wiring.',
        'Produce an ARSTNR power budget and state its assumptions.'
      ],
      pre: ['Level 02 power and energy, current.'],
      tools: ['A calculator or spreadsheet'],
      parts: [],
      terms: [
        ['Power budget', 'A table of every load with its voltage, current, duty cycle and '
          + 'resulting average and peak demand.'],
        ['Headroom', 'The margin between the computed demand and the capability of the supply. '
          + 'It covers what the budget missed.']
      ],
      explain: [
        'A power budget lists every load: the four drive motors, the steering actuator, the '
        + 'feeder, the picking and planting actuators, the Raspberry Pi, the Arduino, the '
        + 'camera, each sensor, and the indicators. For each: the rail it sits on, its steady '
        + 'current, its peak current, and the fraction of the time it is active.',
        'Two different totals come out of it, and confusing them is the classic mistake. The '
        + 'average demand, which is each load multiplied by its duty cycle and summed, sizes the '
        + 'battery capacity and sets the runtime. The peak demand, which is the worst plausible '
        + 'simultaneous combination with no duty cycles applied, sizes the cables, the fuses, '
        + 'the regulators and the battery&rsquo;s discharge current rating. A battery that has the '
        + 'energy but cannot deliver the peak will sag and reset the controller.',
        'Worked for the illustrative ARSTNR figures used in level 02: drive at about 184 W '
        + 'electrical while moving, Raspberry Pi and camera at perhaps 15 W, Arduino and sensors '
        + 'at perhaps 3 W, and the planting actuator at perhaps 40 W for a quarter of each '
        + 'cycle, which is 10 W averaged. That gives roughly 212 W average and a peak that is '
        + 'substantially higher during a four-motor start. Every one of those numbers is a '
        + 'design assumption rather than a measurement, and the budget must say so.',
        'Headroom is the honest admission that the budget missed something. It always does: a '
        + 'sensor somebody added, a heater nobody counted, a regulator less efficient than its '
        + 'data sheet at this load. Something like 20 to 30 % on the average and a clear margin '
        + 'on the peak is a reasonable working allowance, and the first field measurement should '
        + 'replace the whole table.'
      ],
      formulas: [
        { name: 'Average demand', expr: 'P_avg = Σ (P_i × duty_i)',
          note: 'Sizes the battery capacity and the runtime.' },
        { name: 'Peak demand', expr: 'P_peak = Σ P_i for the worst simultaneous case',
          note: 'Sizes cables, fuses, regulators and the battery discharge rating. No duty '
            + 'cycles here.' }
      ],
      fig: {
        k: 'bars',
        unit: 'W',
        rows: [
          ['Drive, four motors moving', 184, 'From the level 02 efficiency chain'],
          ['Raspberry Pi 5 and camera', 15, 'Roughly, under vision load'],
          ['Arduino, sensors, indicators', 3, 'Small and continuous'],
          ['Planting actuator, averaged at 25 % duty', 10, '40 W while active'],
          ['Total average', 212, 'Sizes the battery capacity'],
          ['Headroom at 25 %', 265, 'What the pack should actually be sized for']
        ],
        caption: 'An illustrative ARSTNR power budget built on the assumed figures of level 02. '
          + 'These are design estimates to be replaced by measurement, not results from a built '
          + 'machine.'
      },
      steps: [
        'List every load with its rail, steady power, peak power and duty cycle.',
        'Sum the duty-weighted powers for the average.',
        'Sum the worst simultaneous case for the peak.',
        'Add headroom to both and state the percentage used.',
        'Carry the average into the battery sizing and the peak into the cable and fuse sizing.'
      ],
      code: null,
      experiment: 'Measure the actual average and peak battery current over a representative '
        + 'run with a logging meter. Replace the whole budget with the measurement.',
      expect: ['The measured average is usually close to the estimate; the measured peak is '
        + 'often higher, because starting transients are briefer and larger than expected.'],
      trouble: [
        ['The battery has plenty of capacity and the machine still resets on starting',
          'The peak demand exceeds the pack&rsquo;s discharge capability or the wiring&rsquo;s',
          'Size for the peak separately. A pack with the right watt-hours can still have the '
          + 'wrong current rating.']
      ],
      safety: [],
      exercises: [
        'Build a power budget for your own ARSTNR design, with a duty cycle for each load.',
        'Identify which single load dominates the average and which dominates the peak.'
      ],
      quiz: [
        { q: 'Which figure sizes the battery capacity?',
          options: ['The sum of all peaks', 'The peak demand',
            'The duty-weighted average demand', 'The largest single load'],
          a: 2,
          why: 'Capacity is energy, and energy comes from average power over time.' },
        { q: 'Which figure sizes the cables and fuses?',
          options: ['The nominal current', 'The battery capacity',
            'The average demand', 'The worst simultaneous peak'],
          a: 3,
          why: 'Conductors and protection must survive the worst instant, which duty cycling '
            + 'hides.' }
      ],
      summary: 'A power budget lists every load with its duty cycle and yields two different '
        + 'totals: the duty-weighted average, which sizes the battery, and the worst '
        + 'simultaneous peak, which sizes cables, fuses and the pack discharge rating. Add '
        + 'headroom, state it, and replace the table with measurements as soon as there is a '
        + 'machine to measure.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 8, and clause 3.4 practical "Design a battery '
        + 'distribution circuit".'],
      done: ['You can produce a power budget that sizes a battery and a wiring loom, with the '
        + 'assumptions stated.'],
      calcs: ['arstnr-power', 'arstnr-battery']
    },
    {
      slug: 'capacitors', topic: 'Capacitors', minutes: 30,
      title: 'Capacitors: decoupling, bulk storage and the one that saves the controller',
      intro: 'A capacitor stores charge and releases it quickly, which makes it the component '
        + 'that stands between a motor starting and a microcontroller resetting.',
      objectives: [
        'Compute stored energy and the time constant of an RC circuit.',
        'Choose decoupling and bulk capacitors for a given job.',
        'Explain why electrolytic capacitors have a limited life in a hot machine.'
      ],
      pre: ['DC circuits, AC fundamentals.'],
      tools: ['A multimeter with capacitance range if available'],
      parts: ['Ceramic and electrolytic capacitors of assorted values'],
      terms: [
        ['Decoupling capacitor', 'A small capacitor right beside an integrated circuit, '
          + 'supplying the brief current its switching needs so the supply rail does not dip.'],
        ['Bulk capacitor', 'A large capacitor near a high-current load, supplying the first '
          + 'part of a surge before the battery and wiring can respond.'],
        ['ESR', 'Equivalent series resistance: the unavoidable resistance inside a capacitor. '
          + 'High ESR limits how fast it can deliver current and makes it heat up.']
      ],
      explain: [
        'A capacitor stores Q = C V and energy E = ½ C V². Charged or discharged through a '
        + 'resistance it follows an exponential with time constant τ = R C, reaching about 63 % '
        + 'in one time constant and effectively complete in five.',
        'Decoupling is the most common use and the most commonly done badly. Every integrated '
        + 'circuit draws brief current spikes when it switches, and the inductance of the supply '
        + 'track means the rail dips unless something local supplies them. A 100 nF ceramic '
        + 'capacitor placed within millimetres of the supply pin does that. Placed centimetres '
        + 'away it does far less, because the inductance of the track between is the problem it '
        + 'was meant to solve. The rule is one per supply pin, as close as physically possible.',
        'Bulk capacitance is the motor case. When four motors start, the current demand jumps '
        + 'faster than the battery and its cables can respond, so the rail dips. A large '
        + 'electrolytic across the driver supply, close to it, supplies the first few '
        + 'milliseconds and keeps the dip small. This is the specific fix for the brownout '
        + 'failure described in level 01, together with adequate cable and a separate logic '
        + 'feed.',
        'Electrolytic capacitors wear out. Their electrolyte dries, the capacitance falls and '
        + 'the ESR rises, and the process roughly doubles in rate for every ten degrees of '
        + 'temperature rise. A capacitor rated for 2000 hours at 105 °C lasts far longer at 45 '
        + '°C, but a bulk capacitor sitting next to a motor driver in a sealed enclosure in a '
        + 'tropical field is not at 45 °C. Choose a high temperature rating, mount it away from '
        + 'the heat, and treat it as a service item.'
      ],
      formulas: [
        { name: 'Charge and energy', expr: 'Q = C V;  E = ½ C V²',
          note: 'A 4700 μF capacitor at 24 V stores 1.35 J, which is why a charged bulk '
            + 'capacitor can weld a screwdriver tip.' },
        { name: 'RC time constant', expr: 'τ = R C',
          note: 'About 63 % of the change in one τ, over 99 % in five.' },
        { name: 'Voltage dip supplied by bulk capacitance', expr: 'ΔV ≈ I Δt / C',
          note: 'To hold a 1 V dip for 5 ms at 20 A needs about 100 000 μF, which shows that '
            + 'bulk capacitance helps with the first instant rather than replacing adequate '
            + 'cable.' }
      ],
      fig: {
        k: 'matrix',
        cols: ['Type', 'Typical range', 'Job on this machine', 'Watch for'],
        rows: ['Ceramic', 'Electrolytic', 'Film', 'Supercapacitor'],
        cells: [
          ['1 pF to a few μF', 'Decoupling beside every IC supply pin',
            'Capacitance falls with applied voltage in some dielectrics'],
          ['1 μF to thousands of μF', 'Bulk storage at the motor drivers',
            'Dries out with heat; polarity must be correct'],
          ['nF to μF', 'Snubbing and motor noise suppression', 'Bulkier for the same value'],
          ['Farads', 'Not used here', 'Low voltage rating, needs balancing']
        ],
        caption: 'Capacitor types and their jobs. The electrolytic row carries the two field '
          + 'hazards: heat ageing and reversed polarity.'
      },
      steps: [
        'Put a 100 nF ceramic at every IC supply pin, as close as the layout allows.',
        'Put bulk electrolytic capacitance at the motor driver supply, sized for the surge.',
        'Choose voltage ratings at least 1.5 times the working voltage.',
        'Choose a high temperature rating for anything in the enclosure.',
        'Observe polarity on electrolytics without exception.'
      ],
      code: null,
      experiment: 'With a scope on the driver supply, start the motors with and without the '
        + 'bulk capacitor fitted. The difference in the dip is what the capacitor is for.',
      expect: ['The dip with bulk capacitance fitted is visibly smaller and shorter.'],
      trouble: [
        ['Controller resets on motor start even with thick cable',
          'No bulk capacitance near the drivers to supply the first milliseconds',
          'Fit an electrolytic of several thousand microfarads close to the driver supply '
          + 'terminals.'],
        ['An electrolytic capacitor bulges or vents',
          'Reversed polarity, over-voltage, or end of life accelerated by heat',
          'Check polarity and rating; if it is age, treat bulk capacitors as a service item in '
          + 'a hot enclosure.']
      ],
      safety: [
        'A large capacitor stays charged after the supply is removed and can deliver a very '
        + 'high short-circuit current. Discharge bulk capacitors through a resistor before '
        + 'working on the electronics, which is part of the isolation procedure in clause 14.3.'
      ],
      exercises: [
        'Compute the energy stored in a 4700 μF capacitor at 24 V.',
        'How much capacitance holds a 0.5 V dip for 3 ms at a 25 A surge?'
      ],
      quiz: [
        { q: 'Why must a decoupling capacitor be physically close to the IC?',
          options: ['Because the inductance of the track between is the problem it is there to solve',
            'To keep it cool',
            'To reduce its ESR', 'To save board space'],
          a: 0,
          why: 'A capacitor at the far end of an inductive track cannot supply a fast current '
            + 'spike; the distance defeats the purpose.' },
        { q: 'Why do electrolytic capacitors have a limited life in this machine?',
          options: ['Vibration cracks them',
            'The electrolyte dries out, faster at higher temperature, raising ESR and lowering '
            + 'capacitance', 'They are over-voltage rated', 'The PWM damages them'],
          a: 1,
          why: 'Ageing roughly doubles in rate per ten degrees, and a sealed enclosure next to '
            + 'a driver is hot.' }
      ],
      summary: 'Q = C V, E = ½ C V², τ = R C. A 100 nF ceramic at every supply pin, as close as '
        + 'possible; bulk electrolytic at the drivers to survive motor starts. Electrolytics '
        + 'age with heat and must be treated as service items, and a charged one is dangerous '
        + 'after the power is off.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 9, and clause 14.2 on safe measurement and power '
        + 'isolation.'],
      done: ['You can specify decoupling and bulk capacitance for a motor driver board and '
        + 'justify both.']
    },
    {
      slug: 'resistors', topic: 'Resistors', minutes: 25,
      title: 'Resistors: values, ratings and the four jobs they do here',
      intro: 'Resistors are the cheapest component and still get chosen wrongly, almost always '
        + 'on power rating rather than value.',
      objectives: [
        'Read resistor values and tolerances and use E-series values.',
        'Select a power rating with margin.',
        'Apply pull-up, pull-down, current-limiting and sensing resistors correctly.'
      ],
      pre: ['Ohm&rsquo;s law.'],
      tools: ['A multimeter'],
      parts: ['An assortment of resistors'],
      terms: [
        ['E-series', 'The standard preferred value series: E12 has twelve values per decade, '
          + 'E24 has twenty-four. You cannot buy an arbitrary value.'],
        ['Pull-up', 'A resistor holding a signal line at the supply voltage when nothing else '
          + 'is driving it.'],
        ['Pull-down', 'The same idea, holding the line at ground.']
      ],
      explain: [
        'Values come from the E-series, so a computed 300 Ω becomes a standard 300 Ω in E24 or '
        + '330 Ω in E12, and the design must tolerate the nearest available value plus its '
        + 'tolerance. Tolerance is typically 1 % for film and 5 % for older parts, and the '
        + 'temperature coefficient matters only in measurement circuits.',
        'Power rating is where mistakes happen. Compute I² R or V² / R and choose a part rated '
        + 'at least twice it, more if it is in a sealed enclosure with no airflow. A quarter-watt '
        + 'resistor dissipating a fifth of a watt will work and will also run hot enough to '
        + 'discolour the board and drift in value.',
        'The four jobs on this machine. Current limiting: in series with every LED, computed '
        + 'from (V_supply − V_forward) / I_desired. Pull-up and pull-down: holding an input in a '
        + 'known state when nothing drives it, which matters for every button and every open '
        + 'collector output, because a floating input on a microcontroller reads noise. Sensing: '
        + 'a low-value precision resistor turning current into a measurable voltage. And '
        + 'dividing: scaling a voltage for an analogue input as in the resistance lesson.',
        'The pull-up point is worth stressing because it causes puzzling faults. An input pin '
        + 'with nothing connected is not at zero; it floats and picks up interference, and the '
        + 'symptom is a sensor or button that triggers at random, often when the motors run. '
        + 'Most microcontrollers have internal pull-ups that can be enabled in firmware, which '
        + 'level 05 uses, and for long cable runs an external pull-up of a few kilohms is more '
        + 'robust.'
      ],
      formulas: [
        { name: 'LED series resistor', expr: 'R = (V_supply − V_forward) / I_LED',
          note: 'For a 5 V rail, a 2.0 V red LED and 10 mA: 300 Ω. Check the dissipation: '
            + '0.03 W, so any size will do.' },
        { name: 'Power dissipated', expr: 'P = I² R = V² / R',
          note: 'Choose a part rated at least twice this, and more in a sealed box.' }
      ],
      fig: {
        k: 'cols',
        groups: [
          ['Current limiting', ['In series with every LED',
            '(V_supply − V_forward) / I', 'Never connect an LED without one']],
          ['Pull-up and pull-down', ['Holds an input in a known state',
            'A floating input reads noise', 'Internal pull-ups for short runs, external for long']],
          ['Sensing', ['Low value, high precision', 'Turns current into a voltage',
            'Dissipates I²R: check it']],
          ['Dividing', ['Scales a voltage for an analogue input',
            'Tens of kilohms is the usual compromise', 'Watch the loading from the input']]
        ],
        caption: 'The four jobs resistors do in this machine. The pull-up column is the one '
          + 'that explains inputs that trigger at random.'
      },
      steps: [
        'Compute the value from the circuit requirement.',
        'Round to the nearest E-series value and check the circuit still works at the tolerance '
        + 'extremes.',
        'Compute the dissipation and choose a rating of at least twice it.',
        'For inputs, decide pull-up or pull-down and whether internal or external.'
      ],
      code: null,
      experiment: 'Connect a microcontroller input to nothing and read it repeatedly while a '
        + 'motor runs nearby. Then enable the internal pull-up and repeat.',
      expect: ['The floating input reads randomly and responds to the motor; the pulled-up '
        + 'input reads steadily.'],
      trouble: [
        ['An input triggers at random, especially when motors run',
          'The input is floating with no pull-up or pull-down',
          'Enable the internal pull-up, or fit an external one of a few kilohms for a long '
          + 'cable run.']
      ],
      safety: ['A resistor near its power rating is hot enough to burn skin and to melt '
        + 'insulation it touches.'],
      exercises: [
        'Size the series resistor for a 3.3 V supply, a 2.1 V LED and 8 mA, and give the nearest '
        + 'E12 value.',
        'A 0.05 Ω sense resistor carries 18 A. What voltage appears across it and what does it '
        + 'dissipate?'
      ],
      quiz: [
        { q: 'Why does a floating microcontroller input misbehave?',
          options: ['It draws too much current',
            'It is damaged',
            'With nothing driving it, it picks up interference and reads unpredictably', 'It reads zero always'],
          a: 2,
          why: 'A high-impedance input with no defined level follows whatever is coupled into '
            + 'it, which on this machine is the motor switching.' },
        { q: 'A resistor must dissipate 0.2 W. What rating should be chosen?',
          options: ['Exactly 0.2 W', '0.25 W is ample', '0.125 W', 'At least 0.5 W'],
          a: 3,
          why: 'At least twice the computed dissipation, and more in a sealed enclosure where '
            + 'the heat cannot escape.' }
      ],
      summary: 'Values come from the E-series, so design for the nearest available plus its '
        + 'tolerance. Choose a power rating at least double the computed dissipation. The four '
        + 'jobs here are limiting LED current, holding inputs at a known level, sensing current '
        + 'and dividing voltage, and a floating input is the cause of the random-trigger fault.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 10.'],
      done: ['You can choose value, tolerance and power rating for every resistor in a sensor '
        + 'interface.']
    },
    {
      slug: 'diodes', topic: 'Diodes', minutes: 30,
      title: 'Diodes: one-way valves, and the one that protects everything',
      intro: 'A diode conducts one way. Three applications of that fact protect this machine '
        + 'from three different disasters.',
      objectives: [
        'Describe the forward and reverse behaviour of a diode.',
        'Apply flyback, reverse-polarity and blocking diodes.',
        'Choose a diode by current, reverse voltage and recovery speed.'
      ],
      pre: ['Ohm&rsquo;s law, capacitors.'],
      tools: ['A multimeter with a diode test range'],
      parts: ['Signal and power diodes, a Schottky diode, a relay or inductive load'],
      terms: [
        ['Forward voltage', 'The drop across a conducting diode: about 0.7 V for silicon, about '
          + '0.3 V for Schottky.'],
        ['Flyback diode', 'A diode across an inductive load, giving the collapsing current a '
          + 'path so it does not produce a destructive voltage spike.'],
        ['Reverse recovery', 'The brief time a diode keeps conducting after the current '
          + 'reverses. It matters at PWM frequencies.']
      ],
      explain: [
        'A diode conducts above its forward voltage in one direction and blocks in the other '
        + 'until its reverse breakdown. Silicon drops about 0.7 V, Schottky about 0.3 V, which '
        + 'matters when a diode is in series with a supply because that drop is lost power.',
        'Flyback protection is the one that saves components. An inductor resists a change in '
        + 'current, so switching off a relay coil or a motor winding makes the current try to '
        + 'continue and the voltage rise, potentially to hundreds of volts, which destroys the '
        + 'transistor that switched it. A diode across the load, reverse biased in normal '
        + 'operation, gives that current a path to circulate and decay. Every relay, solenoid '
        + 'and motor in this machine needs one or an equivalent, and most motor driver chips '
        + 'include them.',
        'Reverse-polarity protection is the one that saves the whole machine. A battery '
        + 'connected backwards destroys electronics in a moment, and on a field machine with a '
        + 'removable pack it will happen eventually. A series diode works and costs its forward '
        + 'drop continuously at full current, which at 16 A and 0.7 V is 11 W of heat. The '
        + 'better answer is a P-channel MOSFET arranged as an ideal diode, which drops '
        + 'millivolts, and the simplest answer is a connector that cannot be mated backwards.',
        'Choosing one: the average and peak forward current must be within rating; the reverse '
        + 'voltage rating must exceed the worst reverse voltage with margin; and for anything '
        + 'switching at PWM frequencies the reverse recovery must be fast, because a slow diode '
        + 'in a switching circuit conducts briefly backwards at every edge and gets hot. '
        + 'Schottky diodes are fast and low-drop with a higher reverse leakage, which is usually '
        + 'the right trade here.'
      ],
      formulas: [
        { name: 'Power lost in a series diode', expr: 'P = V_forward × I',
          note: 'At 16 A a 0.7 V silicon drop dissipates 11.2 W. This is why series-diode '
            + 'reverse protection is a poor choice on a main feed.' }
      ],
      fig: {
        k: 'matrix',
        cols: ['Application', 'What it prevents', 'Diode type', 'Note'],
        rows: ['Flyback across a coil', 'Reverse-polarity protection', 'Supply blocking',
          'Rectifier in a converter'],
        cells: [
          ['A voltage spike destroying the switching device', 'Fast silicon or Schottky',
            'Most driver chips include them'],
          ['A reversed battery destroying everything', 'Schottky, or better a MOSFET',
            'A series diode on a main feed wastes real power'],
          ['Current flowing back into a source', 'Schottky', 'Costs its forward drop'],
          ['Reverse conduction at each switching edge', 'Fast-recovery or Schottky',
            'A slow diode here runs hot']
        ],
        caption: 'The diode applications in this machine. The flyback row is the one whose '
          + 'absence destroys a transistor the first time a relay switches off.'
      },
      steps: [
        'Identify every inductive load: relays, solenoids, motors.',
        'Fit a flyback diode across each, or confirm the driver has one.',
        'Decide the reverse-polarity strategy: keyed connector, MOSFET, or diode with its cost '
        + 'accepted.',
        'Check current, reverse voltage and recovery speed against the application.'
      ],
      code: null,
      experiment: 'With a scope across a transistor switching a relay coil, observe the turn-off '
        + 'spike with and without a flyback diode fitted. Use a low-voltage supply and suitable '
        + 'care.',
      expect: ['Without the diode the spike is many times the supply voltage; with it, the '
        + 'voltage is clamped to about one diode drop above the supply.'],
      trouble: [
        ['A transistor or driver fails the first time an inductive load switches off',
          'No flyback path for the collapsing current',
          'Fit a diode across the load, cathode to the positive side. Check it is rated for the '
          + 'coil current.'],
        ['A reverse-protection diode on the main feed runs very hot',
          'Its forward drop times the full load current is a lot of power',
          'Replace with an ideal-diode MOSFET arrangement, or prevent reversal mechanically '
          + 'with a keyed connector.']
      ],
      safety: [
        'Inductive turn-off spikes can reach hundreds of volts even on a 24 V system, which is '
        + 'both a component hazard and a shock hazard at the terminals. Clause 14.2 requires '
        + 'safe measurement practice.'
      ],
      exercises: [
        'Compute the power lost in a 0.45 V Schottky carrying 16 A, and decide whether it is '
        + 'acceptable on a main feed.',
        'Identify every inductive load in your design and specify its flyback protection.'
      ],
      quiz: [
        { q: 'Why does switching off a relay coil produce a large voltage spike?',
          options: ['The inductance opposes the change in current, so the voltage rises until the '
            + 'current finds a path',
            'The contacts arc', 'The supply surges', 'The coil stores charge'],
          a: 0,
          why: 'An inductor resists a change of current. With no path provided, the voltage '
            + 'rises until something breaks down, which is usually the switching device.' },
        { q: 'Why is a series diode a poor reverse-polarity protection on a main feed?',
          options: ['It is too slow',
            'Its forward drop times the full load current dissipates substantial power '
            + 'continuously', 'It cannot block enough voltage', 'It fails short circuit'],
          a: 1,
          why: 'At 16 A a 0.7 V drop is over 11 W of heat produced all the time the machine is '
            + 'running.' }
      ],
      summary: 'A diode conducts one way, dropping about 0.7 V in silicon and 0.3 V in Schottky. '
        + 'Flyback diodes across every inductive load prevent the turn-off spike that destroys '
        + 'switching devices. Reverse-polarity protection matters on a machine with a removable '
        + 'pack, and a series diode on a main feed costs too much power to be the right answer.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 11, and clause 3.4 practical "Design a protected '
        + 'sensor interface".'],
      done: ['You can specify flyback and reverse-polarity protection for the whole machine.']
    },
    {
      slug: 'transistors', topic: 'Transistors', minutes: 30,
      title: 'Transistors as switches, which is all this machine needs them for',
      intro: 'Transistors amplify and they switch. This project uses them almost entirely as '
        + 'switches, which makes the subject far smaller than a textbook suggests.',
      objectives: [
        'Use a bipolar transistor as a low-side switch with a correctly sized base resistor.',
        'Explain saturation and why it matters for switching losses.',
        'Choose between a BJT and a MOSFET for a given load.'
      ],
      pre: ['Ohm&rsquo;s law, diodes.'],
      tools: ['A multimeter'],
      parts: ['Small-signal NPN transistors, resistors, an LED or relay'],
      terms: [
        ['Saturation', 'A bipolar transistor driven hard enough that its collector-emitter '
          + 'voltage is low, typically 0.2 V. Switching applications must reach it.'],
        ['Gain, hFE', 'Collector current divided by base current in the active region. For '
          + 'switching, drive well beyond what gain alone requires.'],
        ['Low-side switch', 'A switch between the load and ground. Simpler to drive than a '
          + 'high-side switch.']
      ],
      explain: [
        'A bipolar transistor used as a switch has two states that matter: off, with no base '
        + 'current and no collector current, and saturated, with enough base current that the '
        + 'collector-emitter voltage falls to a couple of tenths of a volt. The region between '
        + 'is where it amplifies and also where it dissipates heat, so a switching circuit '
        + 'should pass through it quickly.',
        'Sizing the base resistor: decide the collector current, divide by a conservative gain '
        + 'such as 20 rather than the data sheet typical, which gives the base current needed '
        + 'for solid saturation, then R_base = (V_drive − 0.7) / I_base. For 100 mA of collector '
        + 'current from a 5 V output: I_base = 5 mA, R_base = (5 − 0.7) / 0.005 = 860 Ω, so 820 '
        + 'Ω from the E-series. Using the data sheet gain of 200 would give 43 μA and a '
        + 'transistor that never saturates, runs hot and switches slowly.',
        'MOSFETs are voltage-driven rather than current-driven and have no equivalent of the '
        + 'base current, so they are usually the better switch for anything above a few hundred '
        + 'milliamps. Their on-state loss is I² R_DS(on) rather than I × V_CE(sat), and with '
        + 'R_DS(on) in milliohms that is far less heat at high current. The next lesson covers '
        + 'them properly.',
        'Low-side switching, with the transistor between the load and ground, is simple because '
        + 'the control voltage is referenced to ground. High-side switching, with the transistor '
        + 'between the supply and the load, needs a drive voltage above the supply and is why '
        + 'driver chips exist. For this machine, low-side switching suits indicators, small '
        + 'solenoids and fans; motors go through proper driver modules.'
      ],
      formulas: [
        { name: 'Base resistor for saturation', expr:
            'I_base = I_collector / 20;  R_base = (V_drive − 0.7) / I_base',
          note: 'Using a forced gain of about 20 rather than the data sheet typical guarantees '
            + 'saturation across temperature and part spread.' },
        { name: 'Switch dissipation', expr: 'P = I_collector × V_CE(sat)',
          note: 'At 100 mA and 0.2 V that is 20 mW. In the active region, with several volts '
            + 'across it, the same current would dissipate a watt or more.' }
      ],
      fig: {
        k: 'chain',
        nodes: ['Microcontroller pin, 5 V, a few mA',
          'Base resistor sized for forced gain 20', 'Transistor saturates: V_CE about 0.2 V',
          'Load current flows to ground', 'Flyback diode if the load is inductive'],
        caption: 'A low-side switch, which is the circuit this machine uses for indicators and '
          + 'small loads. The last box is not optional for anything with a coil in it.'
      },
      steps: [
        'Decide the load current.',
        'Divide by a forced gain of about 20 for the base current.',
        'Compute the base resistor from the drive voltage minus 0.7 V.',
        'Check the dissipation in saturation.',
        'Add a flyback diode if the load is inductive.'
      ],
      code: null,
      experiment: 'Switch an LED with a transistor, first with a base resistor sized by the data '
        + 'sheet gain and then by a forced gain of 20. Measure V_CE in both cases.',
      expect: ['The under-driven transistor shows a volt or more across it and gets warm; the '
        + 'properly driven one shows about 0.2 V and stays cool.'],
      trouble: [
        ['A switching transistor gets hot',
          'It is not saturating, so it is operating in the linear region',
          'Reduce the base resistor to force more base current, or move to a MOSFET.']
      ],
      safety: [],
      exercises: [
        'Size the base resistor to switch a 250 mA load from a 3.3 V microcontroller pin.',
        'Explain why high-side switching needs a drive voltage above the supply.'
      ],
      quiz: [
        { q: 'Why use a forced gain of about 20 rather than the data sheet gain?',
          options: ['To increase switching speed only',
            'Data sheets are wrong', 'To guarantee saturation across temperature and part spread, so the transistor '
            + 'stays cool', 'To reduce base current'],
          a: 2,
          why: 'Gain varies widely. Driving the base hard ensures the device is fully on rather '
            + 'than partly on and dissipating.' },
        { q: 'Where does a switching transistor dissipate the most heat?',
          options: ['When fully saturated', 'When the load is disconnected',
            'When fully off', 'When partly on, in the linear region'],
          a: 3,
          why: 'Off means no current, saturated means low voltage. Partly on means substantial '
            + 'current and substantial voltage at once.' }
      ],
      summary: 'As a switch, a transistor should be either off or hard saturated, because the '
        + 'region between is where it heats. Size the base resistor for a forced gain of about '
        + '20. Low-side switching is simple; high-side needs a drive above the supply. Above a '
        + 'few hundred milliamps, use a MOSFET.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 12.'],
      done: ['You can design a low-side switch that saturates properly and protects its own '
        + 'driver.']
    },
    {
      slug: 'mosfets', topic: 'MOSFETs', minutes: 30,
      title: 'MOSFETs: the switch that carries real current',
      intro: 'Everything in this machine that switches serious current is a MOSFET, usually '
        + 'inside a driver module. Knowing how they lose power tells you why they get hot.',
      objectives: [
        'Explain gate drive, R_DS(on) and threshold voltage.',
        'Compute conduction and switching losses.',
        'Choose a MOSFET suitable for logic-level drive.'
      ],
      pre: ['Transistors, capacitors.'],
      tools: ['A multimeter'],
      parts: ['Logic-level N-channel MOSFETs'],
      terms: [
        ['R_DS(on)', 'The resistance of a fully on MOSFET between drain and source. Milliohms '
          + 'in a good power device.'],
        ['Threshold voltage', 'The gate voltage at which the device begins to conduct. Being '
          + 'above threshold is not the same as being fully on.'],
        ['Logic level', 'A MOSFET specified to be fully on at 4.5 V or less of gate drive, so '
          + 'a microcontroller pin can drive it.'],
        ['Gate charge', 'The charge needed to switch the gate. It sets how much current the '
          + 'gate driver must supply and how fast the device switches.']
      ],
      explain: [
        'A MOSFET is voltage controlled: the gate draws essentially no steady current, only the '
        + 'charge needed to change state. Once fully on it behaves like a small resistor, so '
        + 'its conduction loss is I² R_DS(on). At 16 A through 10 mΩ that is 2.6 W, which is '
        + 'manageable with a heatsink and far better than a bipolar transistor dropping 0.2 V '
        + 'at the same current.',
        'The trap is threshold against fully on. A standard MOSFET may begin to conduct at 2 V '
        + 'on the gate but need 10 V to reach its specified R_DS(on). Drive it from a 5 V '
        + 'microcontroller pin and it works at low current, gets hot at high current, and fails '
        + 'confusingly. The fix is to specify a logic-level device, whose data sheet quotes '
        + 'R_DS(on) at 4.5 V, or to use a gate driver that supplies the higher voltage.',
        'Switching loss is the other half. During the transition the device has both voltage '
        + 'across it and current through it, so energy is lost every edge, and the total loss '
        + 'is proportional to the switching frequency. The gate charge decides how fast the '
        + 'transition can be, and a gate driver that can source and sink an ampere makes it '
        + 'fast. A microcontroller pin driving a large MOSFET gate directly switches it slowly, '
        + 'which is why PWM motor drivers have dedicated gate drivers in them.',
        'For ARSTNR, almost all of this is inside bought driver modules, and the reason to '
        + 'understand it is diagnosis: a driver that runs hot is either conducting badly, '
        + 'because its gate is under-driven or its R_DS(on) is too high for the current, or '
        + 'switching badly, because the frequency is too high for its gate drive. Those two '
        + 'causes have different fixes, and the distinction is what this lesson is for.'
      ],
      formulas: [
        { name: 'Conduction loss', expr: 'P_cond = I² × R_DS(on)',
          note: '16 A through 10 mΩ is 2.56 W. Note that R_DS(on) rises substantially with '
            + 'temperature, so a hot device conducts worse, which is another positive feedback.' },
        { name: 'Switching loss, approximately', expr: 'P_sw ≈ ½ V I (t_rise + t_fall) f',
          note: 'Proportional to frequency. Raising the PWM frequency to get quieter motors '
            + 'raises this loss.' }
      ],
      fig: {
        k: 'plot',
        xlabel: 'Current, A',
        ylabel: 'Conduction loss, W',
        series: [
          { name: 'R_DS(on) = 5 mΩ', pts: [[0, 0], [5, 0.125], [10, 0.5], [15, 1.125],
            [20, 2.0], [25, 3.125]] },
          { name: 'R_DS(on) = 20 mΩ', pts: [[0, 0], [5, 0.5], [10, 2.0], [15, 4.5], [20, 8.0],
            [25, 12.5]] }
        ],
        caption: 'Conduction loss against current for two devices. The square law means a '
          + 'four-fold worse R_DS(on) costs four times the heat at every current. Computed from '
          + 'I² R.'
      },
      steps: [
        'Find the maximum continuous current.',
        'Choose a device whose R_DS(on) at your available gate voltage keeps I² R acceptable.',
        'Confirm the data sheet quotes that R_DS(on) at the gate voltage you will actually '
        + 'apply.',
        'Check the switching loss at your PWM frequency.',
        'Provide a heatsink path for the total.'
      ],
      code: null,
      experiment: 'Measure the voltage across a conducting MOSFET at a known current and divide: '
        + 'that is its actual R_DS(on) under your gate drive. Compare it with the data sheet.',
      expect: ['With a 5 V drive on a non-logic-level device, the measured R_DS(on) is several '
        + 'times the data sheet figure.'],
      trouble: [
        ['A MOSFET runs hot at high current but is fine at low current',
          'Under-driven gate, so R_DS(on) is far above the data sheet value',
          'Use a logic-level device or a gate driver that supplies 10 V.'],
        ['A driver runs hot and the heat rises with PWM frequency',
          'Switching loss rather than conduction loss',
          'Lower the PWM frequency, or use a driver with stronger gate drive.']
      ],
      safety: [
        'MOSFETs fail short circuit more often than open, which means a failed driver can apply '
        + 'full power to a motor continuously. This is why the machine needs a separate means of '
        + 'removing motor power, which clause 14.4 calls motor power isolation.'
      ],
      exercises: [
        'Compute the conduction loss of a 12 mΩ device at 18 A, and the heatsink temperature '
        + 'rise it implies at 5 °C/W.',
        'Explain why raising PWM frequency to reduce audible noise can make a driver hotter.'
      ],
      quiz: [
        { q: 'Why must a MOSFET driven from a 5 V pin be a logic-level type?',
          options: ['Otherwise it conducts but with a much higher R_DS(on) than the data sheet '
            + 'headline, so it overheats at current',
            'Because of gate charge only',
            'To avoid reverse conduction', 'Otherwise it will not turn off'],
          a: 0,
          why: 'Being above threshold is not being fully on. The headline R_DS(on) is usually '
            + 'quoted at 10 V gate drive.' },
        { q: 'Why does a failed MOSFET driver make motor power isolation necessary?',
          options: ['It draws too much current',
            'MOSFETs commonly fail short circuit, so the motor can be driven continuously with '
            + 'no command', 'It produces noise', 'It discharges the battery'],
          a: 1,
          why: 'A short-circuit failure means software can no longer stop the motor, so there '
            + 'must be a way to remove the power itself.' }
      ],
      summary: 'A MOSFET is voltage driven, conducts as a small resistance, and loses I² '
        + 'R_DS(on) conducting plus a frequency-proportional switching loss. Specify logic-level '
        + 'parts for microcontroller drive, because above threshold is not fully on. They fail '
        + 'short circuit, which is why motor power isolation is a safety requirement rather '
        + 'than a convenience.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 13, and clause 14.4 on motor power isolation.'],
      done: ['You can select a MOSFET for a motor driver and diagnose whether a hot driver is '
        + 'conducting or switching badly.']
    },
    {
      slug: 'relays', topic: 'Relays', minutes: 25,
      title: 'Relays: when a mechanical contact is the right answer',
      intro: 'Semiconductors are faster, smaller and more reliable than relays in almost every '
        + 'way except one, and that one is why this machine still has relays in it.',
      objectives: [
        'Compare relays with semiconductor switches.',
        'Specify a relay by coil, contact rating and configuration.',
        'Explain why a relay is used for the main motor power isolation.'
      ],
      pre: ['Diodes, transistors.'],
      tools: ['A multimeter'],
      parts: ['A small relay, a transistor, a flyback diode'],
      terms: [
        ['Contactor', 'A large relay intended for switching power circuits.'],
        ['Normally open', 'A contact that is open when the coil is unenergised, so loss of power '
          + 'means the circuit is broken.'],
        ['Galvanic isolation', 'No electrical connection between the controlling and the '
          + 'controlled circuit. A relay gives it inherently.']
      ],
      explain: [
        'A relay is an electromagnet pulling a mechanical contact. Against a MOSFET it is '
        + 'slower, larger, has a limited number of operations, and consumes coil power '
        + 'continuously. In its favour: it gives genuine galvanic isolation, its contact is a '
        + 'real air gap when open, and most importantly it fails open far more often than '
        + 'closed, which is the opposite of a MOSFET.',
        'That last point is the safety argument. The machine needs a way to remove motor power '
        + 'that does not depend on the thing that might have failed. A normally open relay or '
        + 'contactor in the motor supply, energised only while the system is healthy, gives '
        + 'exactly that: loss of the enable signal, loss of the coil supply, a broken wire or a '
        + 'crashed controller all result in the contacts opening and the motors losing power. '
        + 'That is a fail-safe arrangement, and clause 14.4 asks for fail-safe stopping and '
        + 'motor power isolation.',
        'Specifying one: the coil voltage and current must suit the drive circuit, which usually '
        + 'means a transistor and a flyback diode as in the previous two lessons; the contact '
        + 'rating must suit the load, and for DC it must be a DC rating, because breaking DC is '
        + 'much harder than breaking AC where the current passes through zero a hundred times a '
        + 'second; and the configuration, normally open or normally closed, follows from what '
        + 'must happen when the coil is unpowered.',
        'The practical cautions: contacts arc when breaking an inductive DC load, which erodes '
        + 'them, so derate generously or use a contactor designed for the job; a relay coil is '
        + 'an inductive load and needs its flyback diode; and the coil consumes power all the '
        + 'time the machine is running, which goes into the power budget. On ARSTNR that is a '
        + 'price worth paying for a stop that works when the computer does not.'
      ],
      fig: {
        k: 'matrix',
        cols: ['', 'Relay', 'MOSFET', 'Consequence'],
        rows: ['Speed', 'Isolation', 'Failure mode', 'Standing power', 'Life'],
        cells: [
          ['Milliseconds', 'Microseconds', 'Relays cannot do PWM'],
          ['Galvanic, inherent', 'None', 'Relay separates control from power circuit'],
          ['Usually fails open', 'Usually fails short', 'This is why the safety isolator is a '
            + 'relay'],
          ['Coil power, continuous', 'Negligible gate power', 'Relay costs budget to stay closed'],
          ['Limited operations', 'Effectively unlimited', 'Relay for occasional switching only']
        ],
        caption: 'Relay against MOSFET. Every row favours the MOSFET except the failure mode, '
          + 'and that row is why the motor power isolation on this machine is a relay.'
      },
      formulas: [],
      steps: [
        'Decide what must happen when the coil loses power, and choose normally open or closed.',
        'Check the contact rating is a DC rating at your voltage and current.',
        'Drive the coil with a transistor and fit a flyback diode.',
        'Add the coil power to the budget.',
        'Test the fail-safe behaviour by removing the enable signal, which level 15 requires.'
      ],
      code: null,
      experiment: 'Wire a normally open relay so that it carries motor power and is energised by '
        + 'an enable signal. Pull the enable wire while the motor runs and confirm the motor '
        + 'stops.',
      expect: ['The motor stops immediately when the enable is removed, with no dependence on '
        + 'software.'],
      trouble: [
        ['Relay contacts weld closed',
          'Breaking an inductive DC load beyond the contact rating, or a surge on closing',
          'Use a contactor rated for DC at this voltage and current, derate generously, and '
          + 'suppress the load.']
      ],
      safety: [
        'The motor power relay is a safety component. It must be normally open, driven only '
        + 'while the system is healthy, and tested as part of commissioning. Clause 14.4 names '
        + 'emergency stops, motor power isolation and fail-safe stopping together, and this '
        + 'relay is how all three are implemented.'
      ],
      exercises: [
        'Specify a relay for isolating a 24 V 20 A motor supply, including coil drive and '
        + 'protection.',
        'Explain why the enable signal should energise the coil rather than de-energise it.'
      ],
      quiz: [
        { q: 'Why is the motor power isolator a relay rather than a MOSFET?',
          options: ['MOSFETs cannot carry the current',
            'Relays are cheaper',
            'Relays usually fail open, so a failure removes motor power rather than applying it', 'Relays are faster'],
          a: 2,
          why: 'The whole point of an isolator is that its failure must be safe, and a MOSFET '
            + 'failing short would do the opposite.' },
        { q: 'Why is breaking a DC load harder than an AC load?',
          options: ['DC relays are smaller',
            'DC loads are always inductive', 'DC is higher voltage', 'AC current passes through zero every half cycle, which extinguishes the arc; DC '
            + 'does not'],
          a: 3,
          why: 'An arc self-extinguishes at a current zero. With DC there is none, so the '
            + 'contact has to break the arc by gap alone.' }
      ],
      summary: 'A relay is slower, bulkier and shorter lived than a MOSFET and gives galvanic '
        + 'isolation and an air gap, and it usually fails open. That failure mode is why motor '
        + 'power isolation on this machine is a normally open relay energised only while the '
        + 'system is healthy. Specify DC contact ratings and always fit the coil flyback diode.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 14, and clause 14.4 on fail-safe stopping and '
        + 'motor power isolation.'],
      done: ['You can design a fail-safe motor power isolation circuit and test it by removing '
        + 'its enable.']
    },
    {
      slug: 'motor-drivers', topic: 'Motor drivers', minutes: 35,
      title: 'Motor drivers: H-bridges, PWM and current limiting',
      intro: 'A motor driver takes a logic-level command and turns it into controlled power. '
        + 'Understanding the H-bridge inside explains every feature on its data sheet.',
      objectives: [
        'Explain how an H-bridge reverses a motor and what shoot-through is.',
        'Compare sign-magnitude and locked-antiphase PWM.',
        'Specify a driver by voltage, continuous and peak current, and protection features.'
      ],
      pre: ['MOSFETs, diodes, AC fundamentals.'],
      tools: [],
      parts: ['A motor driver module rated for the drive motors'],
      terms: [
        ['H-bridge', 'Four switches arranged so the motor can be connected either way round, '
          + 'giving forward, reverse, brake and coast.'],
        ['Shoot-through', 'Both switches on one side of the bridge conducting at once, shorting '
          + 'the supply. Prevented by dead time.'],
        ['Dead time', 'A deliberate gap where both switches of a leg are off during a '
          + 'transition.'],
        ['Brake and coast', 'Two ways to stop driving: shorting the motor terminals brakes, '
          + 'opening them lets it freewheel.']
      ],
      explain: [
        'An H-bridge is four switches: closing the top-left and bottom-right drives the motor '
        + 'one way, closing top-right and bottom-left drives it the other. Closing both switches '
        + 'in one vertical leg shorts the supply, which is shoot-through and destroys the '
        + 'driver. Every real driver inserts dead time to prevent it, and that is why you '
        + 'should use a driver module rather than four discrete MOSFETs on a first build.',
        'Speed comes from PWM. In sign-magnitude drive, one input sets direction and the other '
        + 'is a PWM duty cycle, and zero duty means the motor is not driven. In locked '
        + 'antiphase, a single PWM signal at 50 % means stopped, above means forward, below '
        + 'means reverse. Sign-magnitude is simpler to reason about and wastes less power at '
        + 'rest; locked antiphase gives better control near zero speed because the motor is '
        + 'always being actively driven. For ARSTNR, sign-magnitude is the straightforward '
        + 'choice.',
        'Braking and coasting are different and the difference matters for a field machine. '
        + 'Shorting the motor terminals makes the motor a generator into a short, which brakes '
        + 'it hard; opening them lets it freewheel. On a slope, coasting means rolling. The '
        + 'stopping behaviour the machine uses when it detects an obstacle should be chosen '
        + 'deliberately and tested, which level 15 requires.',
        'Specifying a driver: supply voltage range covering the battery from full to empty, '
        + 'continuous current above the running current with margin, peak current above the '
        + 'stall current for at least as long as a start takes, and ideally current sensing, '
        + 'thermal shutdown and under-voltage lockout. Current sensing is the one worth paying '
        + 'for, because motor current is the diagnostic signal mentioned in the current lesson '
        + 'and it is how the firmware detects a jammed mechanism or a digging wheel.'
      ],
      formulas: [
        { name: 'Average motor voltage from PWM', expr: 'V_avg = D × V_supply',
          note: 'D the duty cycle. The motor sees the average because its inductance smooths '
            + 'the current, provided the PWM frequency is high enough.' }
      ],
      fig: {
        k: 'matrix',
        cols: ['Bridge state', 'Top left', 'Bottom right', 'Motor does'],
        rows: ['Forward', 'Reverse', 'Brake', 'Coast', 'Shoot-through'],
        cells: [
          ['On', 'On', 'Drives one way'],
          ['Off, with top right on', 'Off, with bottom left on', 'Drives the other way'],
          ['Off, both bottom switches on', '—', 'Terminals shorted: brakes hard'],
          ['All off', '—', 'Freewheels: rolls on a slope'],
          ['Both switches of one leg on', '—', 'Shorts the supply and destroys the driver']
        ],
        caption: 'The H-bridge states. The last row is what dead time exists to prevent, and it '
          + 'is the main reason to buy a driver rather than build one.'
      },
      steps: [
        'Choose the driver from supply voltage, continuous current and peak current.',
        'Wire it with short, thick supply leads and bulk capacitance close by.',
        'Choose sign-magnitude PWM unless there is a reason not to.',
        'Decide and test the stopping behaviour: brake or coast.',
        'Bring the current sense output to an analogue input for diagnostics.'
      ],
      code: null,
      experiment: 'Drive a motor at several duty cycles and measure the average terminal voltage '
        + 'and the no-load speed. The relationship should be close to proportional.',
      expect: ['Average voltage tracks duty cycle closely; speed tracks it with an offset '
        + 'because of friction.'],
      trouble: [
        ['The driver gets hot or fails at high duty cycle',
          'Conduction or switching losses, under-sized driver, or inadequate heatsinking',
          'Check the continuous rating against the real running current, measure the driver '
          + 'temperature, and improve the thermal path.'],
        ['The machine rolls away after an obstacle stop on a slope',
          'The stop coasts rather than brakes',
          'Use the brake state, and if the slope demands it, consider a mechanical holding '
          + 'arrangement. Test this case explicitly.']
      ],
      safety: [
        'A driver that has failed short circuit can run a motor continuously regardless of '
        + 'commands. The relay isolation of the previous lesson is the protection against that, '
        + 'and it must be tested.'
      ],
      exercises: [
        'Select a driver for four motors running at 4 A and stalling at 28 A, on a 24 V pack.',
        'Decide whether an obstacle stop should brake or coast, and justify it for a bunded '
        + 'field.'
      ],
      quiz: [
        { q: 'What is shoot-through?',
          options: ['Both switches in one leg of the bridge conducting at once, shorting the supply',
            'Current flowing back into the battery',
            'PWM frequency being too high', 'The motor overshooting its target'],
          a: 0,
          why: 'It shorts the supply through two switches and destroys them, which is why dead '
            + 'time is inserted at every transition.' },
        { q: 'What is the difference between braking and coasting?',
          options: ['None, they are the same',
            'Braking shorts the motor terminals so it resists motion; coasting opens them so it '
            + 'freewheels', 'Braking reverses the motor', 'Coasting uses more power'],
          a: 1,
          why: 'On a slope the difference is between stopping and rolling, which makes it a '
            + 'safety decision rather than a preference.' }
      ],
      summary: 'An H-bridge gives forward, reverse, brake and coast, with dead time preventing '
        + 'shoot-through. Sign-magnitude PWM is the straightforward choice. Brake and coast are '
        + 'different stops and the difference matters on a slope. Specify for stall current as '
        + 'well as running current, and buy the version with current sensing.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 15, clause 3.4 practical "Build a motor driver '
        + 'interface", and clause 3.5 topic 22 on motor control.'],
      done: ['You can specify and wire a motor driver and choose its stopping behaviour '
        + 'deliberately.']
    },
    {
      slug: 'batteries', topic: 'Batteries', minutes: 35,
      title: 'Batteries: chemistry, capacity and the sag that resets controllers',
      intro: 'The battery is the single most expensive and most dangerous component on the '
        + 'machine, and the one whose data sheet is most often misread.',
      objectives: [
        'Compare lead-acid, LiFePO4 and lithium-ion for this application.',
        'Explain internal resistance and compute the sag it causes.',
        'Specify a pack by voltage, capacity and discharge rating.'
      ],
      pre: ['Level 02 energy, electrical power.'],
      tools: ['A multimeter'],
      parts: [],
      terms: [
        ['C rate', 'Current expressed as a multiple of capacity. For a 20 Ah pack, 1C is 20 A.'],
        ['Internal resistance', 'The pack&rsquo;s own resistance. It causes the terminal voltage to '
          + 'sag under load and it is where some of the energy is lost as heat.'],
        ['Cycle life', 'How many charge and discharge cycles a pack gives before its capacity '
          + 'falls to a stated fraction, usually 80 %.'],
        ['BMS', 'Battery management system: the electronics that protect and balance a lithium '
          + 'pack.']
      ],
      explain: [
        'Three chemistries are plausible here. Lead-acid is cheap, heavy, tolerant and has poor '
        + 'cycle life and poor usable depth of discharge. Lithium iron phosphate, LiFePO4, is '
        + 'more expensive per watt-hour, far lighter, gives thousands of cycles, is tolerant of '
        + 'high discharge rates and is the most thermally stable of the lithium chemistries. '
        + 'Lithium nickel manganese cobalt and similar have the highest energy density and the '
        + 'least tolerance of abuse. For an agricultural machine, LiFePO4 is the usual and '
        + 'defensible choice: the weight matters for ground pressure, the cycle life matters '
        + 'for the economics, and the thermal stability matters because this is a machine that '
        + 'gets knocked about and worked in water.',
        'Internal resistance is what causes the sag that resets controllers. A pack with 30 mΩ '
        + 'internal resistance supplying a 60 A surge sags by 1.8 V instantly, before any cable '
        + 'drop. Add cable and connector resistance and the dip at the controller can be several '
        + 'volts. This is why the level 01 brownout happens and why the power budget needs a '
        + 'peak figure, not just an average.',
        'Discharge rating is the specification people miss. A pack with the right watt-hours can '
        + 'still be unable to deliver the peak current, and a pack run at a high C rate sags '
        + 'more, heats more and ages faster. Specify the pack by three numbers: nominal voltage, '
        + 'capacity in amp-hours, and continuous and peak discharge current, and check the peak '
        + 'against the four-motor starting case.',
        'Charging and depth of discharge set the life. Using 80 % of nominal capacity rather '
        + 'than 100 % extends cycle life substantially for every lithium chemistry, which is why '
        + 'the energy lesson used a 0.8 usable fraction. Charging must follow the chemistry&rsquo;s '
        + 'profile and must stop when the BMS says so.'
      ],
      formulas: [
        { name: 'Sag from internal resistance', expr: 'ΔV = I × R_internal',
          note: '60 A through 30 mΩ is 1.8 V, before any cable drop.' },
        { name: 'C rate', expr: 'I = C_rate × capacity',
          note: '3C on a 20 Ah pack is 60 A. Check the data sheet allows it continuously or '
            + 'only in bursts.' }
      ],
      fig: {
        k: 'matrix',
        cols: ['Chemistry', 'Energy by weight', 'Cycle life', 'Field suitability'],
        rows: ['Lead-acid', 'LiFePO4', 'Li-ion NMC'],
        cells: [
          ['Lowest', 'Hundreds of cycles', 'Cheap, heavy; weight costs ground pressure'],
          ['Good', 'Thousands of cycles', 'The usual choice: light, durable, thermally stable'],
          ['Highest', 'Many hundreds of cycles', 'Lightest, least tolerant of abuse and heat']
        ],
        caption: 'Battery chemistries for this machine. The figures are general characteristics '
          + 'of each chemistry rather than specifications of any particular cell, and a real '
          + 'design must use the data sheet for the cells actually bought.'
      },
      steps: [
        'Take the average power from the power budget and the required runtime for the energy.',
        'Divide by a usable fraction of about 0.8 for the nominal capacity.',
        'Take the peak current from the budget and check the pack&rsquo;s discharge rating covers it.',
        'Compute the sag from the pack&rsquo;s internal resistance at that peak.',
        'Confirm the logic rail still has headroom at the sagged voltage.'
      ],
      code: null,
      experiment: 'Measure the pack terminal voltage at rest and during a four-motor start. The '
        + 'difference divided by the current is the internal resistance plus the wiring, '
        + 'measured rather than taken from a data sheet.',
      expect: ['The sag is larger than the data sheet internal resistance predicts, because the '
        + 'wiring, connectors and BMS add resistance.'],
      trouble: [
        ['The pack has the stated capacity and the machine still browns out',
          'Discharge rating or internal resistance, not capacity',
          'Check the peak current against the pack rating, and measure the sag. A larger pack '
          + 'of the same chemistry usually has lower internal resistance.']
      ],
      safety: [
        'Lithium packs can vent, burn and are hard to extinguish. Never charge an unattended or '
        + 'damaged pack, never puncture or crush a cell, always use a BMS, and use a charger '
        + 'matched to the chemistry. In a flooded field, battery isolation and enclosure '
        + 'protection are both named in clause 14.5. Clause 14.2 requires battery hazards to be '
        + 'taught before any pack is wired.'
      ],
      exercises: [
        'Size a LiFePO4 pack for 212 W average, 2 hours of work and a 60 A peak.',
        'Compute the terminal sag of a pack with 25 mΩ internal resistance at that peak, and say '
        + 'whether a 5 V regulator fed from it still has headroom.'
      ],
      quiz: [
        { q: 'A pack has the right watt-hours and the machine still resets on starting. What is '
            + 'the likely cause?',
          options: ['The cells are unbalanced',
            'The capacity is overstated',
            'The discharge rating or internal resistance cannot support the peak current', 'The charger is faulty'],
          a: 2,
          why: 'Energy and power are different specifications. A pack can hold plenty and still '
            + 'sag badly when asked for a large current.' },
        { q: 'Why is LiFePO4 usually the right chemistry here?',
          options: ['It is the cheapest',
            'It needs no BMS', 'It has the highest energy density',
            'It combines good energy by weight with long cycle life and the best thermal '
            + 'stability of the lithium chemistries'],
          a: 3,
          why: 'The combination suits a machine that is knocked about, worked near water, and '
            + 'cycled hard in a short season.' }
      ],
      summary: 'LiFePO4 suits this machine for weight, cycle life and thermal stability. Specify '
        + 'three numbers: voltage, capacity, and continuous and peak discharge current. Internal '
        + 'resistance causes the sag that resets controllers, and it is measured, not assumed. '
        + 'Use about 80 % depth of discharge to protect the cycle life.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 16, clause 14.2 and clause 14.5.'],
      done: ['You can specify a pack for this machine by energy and by power, and measure its '
        + 'real sag.'],
      calcs: ['arstnr-battery']
    },
    {
      slug: 'battery-management-systems', topic: 'Battery management systems', minutes: 30,
      title: 'The BMS: what it protects against and what it does not',
      intro: 'A lithium pack without a battery management system is a fire waiting for a reason. '
        + 'Knowing exactly what a BMS does prevents relying on it for things it does not do.',
      objectives: [
        'List the protections a BMS provides.',
        'Explain cell balancing and why series packs need it.',
        'Identify what a BMS does not protect against.'
      ],
      pre: ['Batteries.'],
      tools: ['A multimeter'],
      parts: [],
      terms: [
        ['Cell balancing', 'Equalising the state of charge of cells in series, so that no cell '
          + 'is over-charged or over-discharged while the pack as a whole looks fine.'],
        ['Over-discharge', 'Taking a cell below its minimum voltage. It permanently damages '
          + 'lithium cells.'],
        ['Cut-off', 'The BMS disconnecting the pack when a limit is exceeded.']
      ],
      explain: [
        'A BMS monitors each cell or cell group in series and disconnects the pack if any of '
        + 'them goes outside limits. The protections are over-voltage on charge, under-voltage '
        + 'on discharge, over-current, short circuit, and usually over- and under-temperature. '
        + 'Each is per-cell where it matters, which is the point: a 24 V pack of eight LiFePO4 '
        + 'cells can read a perfectly normal total while one cell inside it is being destroyed.',
        'Balancing exists because cells in series carry the same current but do not hold '
        + 'identical capacity. Over cycles the weakest cell reaches full first on charge and '
        + 'empty first on discharge, so without intervention the pack&rsquo;s usable capacity shrinks '
        + 'to that of the worst cell and that cell is repeatedly abused. Most BMS units balance '
        + 'passively, bleeding charge from the fullest cells through small resistors near the '
        + 'top of charge. It is slow, which is why a pack benefits from occasionally being left '
        + 'on the charger after it reports full.',
        'What a BMS does not do: it does not make a damaged cell safe, it does not prevent '
        + 'mechanical abuse, it does not replace a correct charger, and it usually does not '
        + 'protect against a reversed connection on the load side. Nor does it guarantee the '
        + 'machine behaves well when it cuts off, and that is the operational point for ARSTNR. '
        + 'A BMS cut-off is instantaneous and total: the machine loses all power mid-row, with '
        + 'no warning and no controlled stop.',
        'The design response is to never let the BMS be the thing that stops the machine. '
        + 'Monitor the pack voltage in firmware, warn well above the cut-off, and refuse to '
        + 'start a new row below a threshold that leaves margin. The BMS is the last line of '
        + 'protection for the cells, not the operational low-battery strategy.'
      ],
      fig: {
        k: 'cols',
        groups: [
          ['The BMS protects against', ['Cell over-voltage on charge',
            'Cell under-voltage on discharge', 'Over-current and short circuit',
            'Over and under temperature']],
          ['It balances', ['Cells in series drift apart', 'Weakest cell limits the pack',
            'Passive balancing near full charge, slowly']],
          ['It does not protect against', ['A mechanically damaged cell',
            'The wrong charger', 'Reversed load connection, usually',
            'An uncontrolled stop when it cuts off']],
          ['So the design must', ['Monitor pack voltage in firmware',
            'Warn well above the cut-off', 'Refuse to start a row near the limit',
            'Treat BMS cut-off as a fault, not a routine']]
        ],
        caption: 'What a BMS does and does not do. The fourth column is the ARSTNR design '
          + 'consequence: a BMS cut-off mid-row is an uncontrolled stop, so the machine must '
          + 'never get there in normal use.'
      },
      formulas: [],
      steps: [
        'Choose a BMS rated for the pack configuration and the peak current.',
        'Wire the balance leads in the correct order, checking each with a meter before '
        + 'connecting.',
        'Bring the pack voltage to a monitored analogue input on the machine.',
        'Set a firmware warning threshold and a refuse-to-start threshold above the BMS cut-off.',
        'Test that the machine stops in a controlled way at its own threshold, before the BMS '
        + 'acts.'
      ],
      code: null,
      experiment: 'With the pack on a bench and the machine idle, record the pack voltage as it '
        + 'discharges. Note the voltage at which your firmware should warn, well above the BMS '
        + 'cut-off.',
      expect: ['The pack voltage falls slowly over most of the discharge and then drops quickly '
        + 'near the end, which is why a warning threshold has to be set with care.'],
      trouble: [
        ['The machine loses all power suddenly mid-row',
          'The BMS cut off, meaning the operational strategy allowed the pack to reach its '
          + 'limit', 'Raise the firmware warning and refuse-to-start thresholds. A BMS cut-off '
          + 'should be treated as a reportable fault.'],
        ['Pack capacity falls quickly over a season',
          'Cells out of balance, so the weakest is being abused each cycle',
          'Check individual cell voltages at full charge; leave the pack on charge long enough '
          + 'for passive balancing to work.']
      ],
      safety: [
        'Balance leads carry cell voltages and can short easily; connect them in the correct '
        + 'order and never leave them loose. A pack that has been over-discharged or physically '
        + 'damaged must not be recharged. Clause 14.2 and 14.5 both apply.'
      ],
      exercises: [
        'Set warning and refuse-to-start voltages for an eight-cell LiFePO4 pack whose BMS cuts '
        + 'off at 2.5 V per cell.',
        'Explain why a pack can show a healthy total voltage while one cell is being destroyed.'
      ],
      quiz: [
        { q: 'Why do series cells need balancing?',
          options: ['They carry the same current but differ in capacity, so the weakest is repeatedly '
            + 'over-charged and over-discharged',
            'To reduce internal resistance', 'To allow faster charging',
            'They have different voltages by design'],
          a: 0,
          why: 'Capacity differences accumulate over cycles, and without balancing the pack is '
            + 'limited by, and damaging to, its worst cell.' },
        { q: 'How should a BMS cut-off be treated in the machine&rsquo;s design?',
          options: ['As the normal end-of-run signal',
            'As a fault, because it is an uncontrolled total power loss',
            'As a maintenance reminder', 'It should be disabled'],
          a: 1,
          why: 'It stops everything instantly with no controlled stop, which on a moving machine '
            + 'in a field is a failure, not a routine.' }
      ],
      summary: 'A BMS protects individual cells against over- and under-voltage, over-current '
        + 'and temperature, and balances cells that drift apart. It does not make a damaged pack '
        + 'safe and it does not give a controlled stop: its cut-off is instantaneous. The '
        + 'machine must monitor pack voltage itself and stop in a controlled way long before the '
        + 'BMS acts.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 17, and clause 14.2 on battery hazards.'],
      done: ['You can specify a BMS and set firmware thresholds that keep the machine from ever '
        + 'reaching its cut-off in normal use.']
    },
    {
      slug: 'dc-dc-converters', topic: 'DC-DC converters', minutes: 30,
      title: 'Getting 5 V from 24 V without a heater',
      intro: 'Every rail on this machine except the drive rail comes from a converter, and the '
        + 'choice between the two kinds is decided by one calculation.',
      objectives: [
        'Compare linear regulators and switching converters.',
        'Compute the dissipation of each for a given rail.',
        'Specify a converter for the Raspberry Pi and sensor rails.'
      ],
      pre: ['Electrical power, capacitors.'],
      tools: ['A multimeter'],
      parts: ['A buck converter module'],
      terms: [
        ['Linear regulator', 'Drops excess voltage as heat. Simple, quiet, and inefficient when '
          + 'the drop is large.'],
        ['Buck converter', 'A switching converter that steps voltage down efficiently by '
          + 'switching and filtering.'],
        ['Quiescent current', 'What a converter consumes with no load. It matters for anything '
          + 'left powered.']
      ],
      explain: [
        'A linear regulator passes the load current and drops the excess voltage, dissipating '
        + '(V_in − V_out) × I. Dropping 24 V to 5 V at 3 A dissipates 57 W, which is absurd: the '
        + 'regulator would need a large heatsink and would waste more than a quarter of the '
        + 'machine&rsquo;s power budget. Linear regulators are fine for small rails with a small drop, '
        + 'such as 5 V to 3.3 V at a few tens of milliamps, where their low noise is a real '
        + 'advantage.',
        'A buck converter switches the input on and off and filters the result, so it transfers '
        + 'power rather than burning the difference, typically at 85 to 95 % efficiency. The '
        + 'same 24 V to 5 V at 3 A costs perhaps 2 W of loss instead of 57 W. The price is '
        + 'switching noise on both the output and the input, which is the ripple discussed in '
        + 'the AC lesson, and that is managed with input and output capacitors, careful layout '
        + 'and keeping sensitive analogue circuits off the same rail.',
        'For ARSTNR: the Raspberry Pi 5 rail must be a buck converter, because it needs 5 V at '
        + 'several amperes and the Pi is sensitive to a sagging supply. The Arduino and sensor '
        + '5 V rail can be a second buck converter, and keeping it separate from the Pi rail '
        + 'means a Pi current surge does not disturb sensor readings. Any 3.3 V needed for a '
        + 'sensor is usually derived locally, often by a small linear regulator from 5 V, where '
        + 'the drop is small and the quietness is welcome.',
        'Specifying one: input range covering the battery from fully charged to the cut-off, '
        + 'output current above the peak load with margin, and attention to how it behaves at '
        + 'low load and during a dip. A converter with under-voltage lockout will shut down '
        + 'cleanly rather than oscillating when the pack sags, which is the behaviour you want '
        + 'during a four-motor start.'
      ],
      formulas: [
        { name: 'Linear regulator dissipation', expr: 'P = (V_in − V_out) × I_load',
          note: '24 V to 5 V at 3 A: 57 W. This is why linear regulation from the drive rail is '
            + 'never the answer.' },
        { name: 'Switching converter input current', expr: 'I_in ≈ (V_out × I_out) / (V_in × η)',
          note: '5 V at 3 A from 24 V at 90 % efficiency draws about 0.69 A, not 3 A. The input '
            + 'current is lower than the output current when stepping down.' }
      ],
      fig: {
        k: 'bars',
        unit: 'W wasted',
        rows: [
          ['Linear, 24 V to 5 V at 3 A', 57.0, 'Absurd: a quarter of the power budget as heat'],
          ['Buck at 90 %, 24 V to 5 V at 3 A', 1.7, 'The right answer for the Pi rail'],
          ['Linear, 5 V to 3.3 V at 50 mA', 0.085, 'Trivial, and quieter than a switcher'],
          ['Buck at 88 %, 24 V to 5 V at 0.5 A', 0.34, 'The sensor rail'],
          ['Linear, 24 V to 5 V at 0.5 A', 9.5, 'Still wasteful even at modest current']
        ],
        caption: 'Power wasted by each regulation choice, computed from the formulas above. The '
          + 'third row is the case where a linear regulator is the right tool.'
      },
      steps: [
        'List each rail with its voltage and peak current.',
        'Compute the linear dissipation. If it is more than a watt or two, use a switcher.',
        'Specify input range to cover the full pack voltage swing.',
        'Fit input and output capacitors as the data sheet requires and keep the switching loop '
        + 'small.',
        'Keep the Pi rail and the sensor rail separate.'
      ],
      code: null,
      experiment: 'Measure the input and output current and voltage of a buck module under load '
        + 'and compute its efficiency. Compare with the data sheet.',
      expect: ['Measured efficiency is a little below the data sheet headline, which is quoted '
        + 'at the most favourable load point.'],
      trouble: [
        ['A linear regulator is too hot to touch',
          'It is dropping a large voltage at a real current',
          'Compute (V_in − V_out) × I. If it is more than a watt or two, replace it with a buck '
          + 'converter.'],
        ['Sensor readings move when the Raspberry Pi is busy',
          'The Pi and the sensors share a rail, and the Pi&rsquo;s current surges move the voltage',
          'Give the sensors their own converter.']
      ],
      safety: [
        'Switching converters have components that stay charged after power is removed. Discharge '
        + 'before working on them, as part of the isolation procedure.'
      ],
      exercises: [
        'Compute the dissipation of a linear regulator taking 24 V to 12 V at 1 A, and decide '
        + 'whether it is acceptable.',
        'Specify the converters for all the ARSTNR rails, with input ranges and current ratings.'
      ],
      quiz: [
        { q: 'A linear regulator takes 24 V to 5 V at 3 A. How much does it dissipate?',
          options: ['72 W', '15 W', '57 W', '5 W'],
          a: 2,
          why: '(24 − 5) × 3 = 57 W, all as heat, which is why a switcher is required here.' },
        { q: 'Why keep the Raspberry Pi rail separate from the sensor rail?',
          options: ['To save cable',
            'Because the specification requires it',
            'The Pi needs a different voltage', 'The Pi&rsquo;s current surges would move a shared rail and disturb analogue readings'],
          a: 3,
          why: 'A shared rail couples the Pi&rsquo;s load changes directly into whatever the sensors '
            + 'are measured against.' }
      ],
      summary: 'A linear regulator burns the difference, which is fine for a small drop at small '
        + 'current and absurd from 24 V to 5 V at amperes. Buck converters transfer power at 85 '
        + 'to 95 % and leave switching noise to manage. Give the Pi and the sensors separate '
        + 'converters, and specify input range to cover the whole pack voltage swing.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 18, and clause 3.12 topic 12 on power '
        + 'distribution.'],
      done: ['You can specify every supply rail on the machine and justify linear or switching '
        + 'for each.']
    },
    {
      slug: 'fuses', topic: 'Fuses', minutes: 25,
      title: 'Fuses: protecting the cable, not the device',
      intro: 'A fuse protects the wiring from catching fire. It does not usually save the '
        + 'component downstream, and designing as though it does leads to the wrong rating.',
      objectives: [
        'State what a fuse protects and select a rating accordingly.',
        'Distinguish fast-acting from time-delay fuses.',
        'Lay out fusing for the ARSTNR distribution.'
      ],
      pre: ['Current, electrical power.'],
      tools: [],
      parts: ['Blade fuses and holders'],
      terms: [
        ['Breaking capacity', 'The largest fault current a fuse can interrupt safely. Below it, '
          + 'the fuse may fail violently rather than clearing.'],
        ['Time-delay fuse', 'One that tolerates a brief overload, so it survives motor inrush.'],
        ['Fault current', 'The current that would flow in a short circuit, limited by the '
          + 'battery&rsquo;s internal resistance and the wiring.']
      ],
      explain: [
        'The purpose of a fuse is to interrupt a fault before the cable overheats and sets '
        + 'something alight. It follows that a fuse is rated for the cable it protects, not for '
        + 'the load, and that it belongs as close as practical to the source of power, because '
        + 'the length of cable upstream of the fuse is unprotected.',
        'Selecting one: it must carry the continuous working current indefinitely without '
        + 'nuisance blowing, pass the inrush, be below the cable&rsquo;s own thermal limit, and have '
        + 'a breaking capacity above the available fault current. For motor circuits the inrush '
        + 'requirement means a time-delay type: a fast-acting fuse sized above the inrush would '
        + 'be far too large to protect the cable.',
        'The available fault current is worth computing because it is large. A 24 V pack with '
        + '25 mΩ internal resistance and 20 mΩ of wiring would drive roughly 530 A into a dead '
        + 'short. An ordinary blade fuse may not be able to interrupt that safely, which is why '
        + 'main battery protection on a vehicle uses a fuse with a high breaking capacity rather '
        + 'than a standard automotive blade.',
        'The ARSTNR layout: one main fuse at the battery positive terminal, sized for the whole '
        + 'machine and with adequate breaking capacity; then separate fuses on each branch, '
        + 'drive, logic, Pi and actuator, sized for their own cables. That way a fault in one '
        + 'branch takes out only that branch, and the main fuse is the backstop. Fuses in the '
        + 'negative return are usually omitted on a single-battery machine and would complicate '
        + 'the grounding discussed in the next lesson.'
      ],
      formulas: [
        { name: 'Available fault current', expr: 'I_fault ≈ V / (R_internal + R_wiring)',
          note: '24 V with 45 mΩ total gives about 530 A, which is what the fuse must be able '
            + 'to interrupt.' }
      ],
      fig: {
        k: 'tree',
        root: 'Battery positive, main fuse with high breaking capacity',
        children: [
          ['Drive branch', ['Fuse sized for the drive cable', 'Time-delay, passes four-motor '
            + 'inrush', 'Feeds the motor drivers']],
          ['Logic branch', ['Small fuse for a small cable', 'Feeds the Arduino and sensor '
            + 'converter']],
          ['Computer branch', ['Fuse for the Pi converter feed', 'Sized for its peak current']],
          ['Actuator branch', ['Fuse for the feeder, picker and planter', 'Time-delay for '
            + 'their inrush']]
        ],
        caption: 'Fusing layout: one main fuse at the source as a backstop, then a fuse per '
          + 'branch sized for that branch&rsquo;s cable. A fault then takes out one branch, not the '
          + 'machine.'
      },
      steps: [
        'Fuse at the source, as close to the battery terminal as possible.',
        'Size each fuse for its cable, above the working current and the inrush.',
        'Use time-delay types on motor and actuator branches.',
        'Check the breaking capacity against the computed fault current.',
        'Label every fuse and carry spares, because a blown fuse in the field stops the day.'
      ],
      code: null,
      experiment: null,
      expect: [],
      trouble: [
        ['A fuse blows on every start',
          'Fast-acting type, or rated for running current rather than inrush',
          'Use a time-delay fuse rated above the inrush but still below the cable limit.'],
        ['A fuse blows and the cable is also damaged',
          'The fuse was rated above the cable&rsquo;s thermal limit',
          'The fuse protects the cable. Rate it from the cable, not from the load.']
      ],
      safety: [
        'An unfused battery lead is the most dangerous wire on the machine: a short across it '
        + 'can melt metal and start a fire within seconds. Fit the main fuse at the terminal '
        + 'before connecting anything else. Clause 14.2 names short-circuit hazards and '
        + 'overcurrent protection.'
      ],
      exercises: [
        'Compute the fault current for a 24 V pack with 20 mΩ internal resistance and 15 mΩ of '
        + 'wiring, and say what breaking capacity the main fuse needs.',
        'Size the fuse for a drive branch with 16 A running and 60 A inrush on 4 mm² cable.'
      ],
      quiz: [
        { q: 'What does a fuse primarily protect?',
          options: ['The cable, from overheating in a fault', 'The battery',
            'The operator from shock', 'The load device'],
          a: 0,
          why: 'Semiconductors usually fail faster than a fuse clears. The fuse is there to stop '
            + 'the wiring becoming a heating element.' },
        { q: 'Why must a fuse be mounted close to the battery?',
          options: ['For easy access', 'Because the cable upstream of the fuse is unprotected',
            'To keep it cool', 'To reduce voltage drop'],
          a: 1,
          why: 'A short anywhere before the fuse is a fault the fuse cannot clear, and that '
            + 'length of cable carries the full fault current.' }
      ],
      summary: 'A fuse protects the cable, so it is rated from the cable and placed at the '
        + 'source. Time-delay types on motor branches to survive inrush. Compute the available '
        + 'fault current and check the breaking capacity: a 24 V pack can drive hundreds of '
        + 'amperes into a short. One main fuse plus a fuse per branch.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 19, and clause 14.2 on fuse selection and '
        + 'overcurrent protection.'],
      done: ['You can design the fusing for the whole machine and justify every rating.']
    },
    {
      slug: 'electrical-protection', topic: 'Electrical protection', minutes: 30,
      title: 'Layered protection: what stops each kind of electrical failure',
      intro: 'Each electrical failure mode needs its own defence, and a design is only protected '
        + 'where it has deliberately placed one.',
      objectives: [
        'Map each electrical failure mode to a protective measure.',
        'Explain the difference between protecting equipment and protecting people.',
        'Specify ingress protection appropriate to a flooded field.'
      ],
      pre: ['Fuses, diodes, relays.'],
      tools: [],
      parts: [],
      terms: [
        ['IP rating', 'Ingress protection: two digits for solids and liquids. IP67 means dust '
          + 'tight and able to withstand temporary immersion.'],
        ['Transient', 'A brief voltage spike, from switching an inductive load or from a nearby '
          + 'discharge.'],
        ['TVS diode', 'Transient voltage suppressor: clamps a spike to a safe level.']
      ],
      explain: [
        'Work through the failure modes one at a time. Over-current and short circuit: fuses, '
        + 'sized per branch. Reverse polarity: a keyed connector, or an ideal-diode MOSFET. '
        + 'Inductive spikes: flyback diodes at every coil. External transients coupled into '
        + 'sensor wiring: TVS diodes at the interface. Over-voltage from a charger fault: the '
        + 'BMS and a converter with input over-voltage lockout. Over-temperature: thermal '
        + 'shutdown in the drivers and a sensible enclosure thermal design. Loss of control: the '
        + 'watchdog and the motor power relay.',
        'Protecting equipment and protecting people are different objectives. At 24 V the shock '
        + 'risk to a person is low, so the people-protection work here is about the energy '
        + 'available rather than the voltage: a short across a battery can produce an arc that '
        + 'burns, eject molten metal and start a fire, and a tool bridging a terminal is the '
        + 'usual way it happens. Insulated tools, covered terminals, removing rings and watches, '
        + 'and a main isolator are the measures that matter.',
        'Ingress protection is the field-specific layer. The enclosure must keep standing water '
        + 'and fine silt out, and clause 14.5 names electrical enclosure protection and water '
        + 'ingress directly. The practical difficulty is that an enclosure sealed well enough to '
        + 'achieve that cannot breathe, so it must also handle the heat from the efficiency '
        + 'lesson, and it will condense water internally as it cools unless vented through a '
        + 'membrane that passes vapour but not liquid.',
        'Connectors are where sealed systems fail. A sealed box with an unsealed connector is an '
        + 'unsealed box, and water tracks along the inside of a cable sheath by capillary action '
        + 'and emerges inside the enclosure. The answers are properly rated connectors, cable '
        + 'glands that grip the sheath, and a drip loop so water runs away from the entry rather '
        + 'than towards it.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Failure mode', 'Protection', 'Where it goes', 'Tested how'],
        rows: ['Short circuit', 'Reverse polarity', 'Inductive spike', 'Transient on a sensor '
          + 'line', 'Loss of control', 'Water ingress'],
        cells: [
          ['Fuse, per branch', 'At the source and at each branch', 'Deliberate fault injection '
            + 'in level 15'],
          ['Keyed connector or ideal-diode MOSFET', 'At the battery connection',
            'Attempt to mate backwards: it should be impossible'],
          ['Flyback diode', 'Across every coil', 'Scope the turn-off edge'],
          ['TVS diode and series resistance', 'At the interface, not at the sensor',
            'Inject a transient on the bench'],
          ['Watchdog plus normally open relay', 'In the motor supply',
            'Pull the communication cable while driving'],
          ['IP-rated enclosure, glands, drip loops, vent membrane', 'Everywhere outside the box',
            'Spray and immersion test before the field']
        ],
        caption: 'Each failure mode with its defence and how it is verified. A design is '
          + 'protected only where it has a deliberate measure, and level 15 tests each row.'
      },
      formulas: [],
      steps: [
        'List the failure modes for your design.',
        'Assign a protective measure to each, and place it where it acts.',
        'Note how each will be tested, and carry that into the level 15 test plan.',
        'Review the enclosure for sealing, heat and condensation together, because they '
        + 'conflict.'
      ],
      code: null,
      experiment: 'Spray-test the assembled enclosure with a hose at the pressure the IP rating '
        + 'claims, then open it and look for water. Do this before the first field run, not '
        + 'after.',
      expect: ['Water, if any, is found at a connector or a gland rather than through the box '
        + 'itself.'],
      trouble: [
        ['Water inside a sealed enclosure after a field run',
          'A connector, a gland, capillary tracking along a cable, or condensation',
          'Check connectors first, fit glands that grip the sheath, add a drip loop, and fit a '
          + 'vapour-permeable vent to manage condensation.']
      ],
      safety: [
        'A battery short can produce an arc that burns and ejects molten metal. Use insulated '
        + 'tools, cover terminals, remove rings and watches, and fit a main isolator. Clause '
        + '14.2 covers short-circuit and battery hazards, and clause 14.5 covers enclosure '
        + 'protection and water ingress.'
      ],
      exercises: [
        'Write the protection table for your own design, with one row per failure mode.',
        'Explain why a sealed enclosure needs a vent membrane, and what would happen without one.'
      ],
      quiz: [
        { q: 'What is the main people-safety risk of a 24 V battery system?',
          options: ['Chemical exposure',
            'Electric shock',
            'The energy available: arcs, burns, molten metal and fire from a short', 'Electromagnetic fields'],
          a: 2,
          why: 'At 24 V shock risk is low, but the available fault current is hundreds of '
            + 'amperes and a tool across a terminal is the usual accident.' },
        { q: 'Why can a sealed enclosure still fill with water?',
          options: ['Pressure forces it through plastic',
            'Condensation only',
            'The seal always fails', 'Water tracks along the inside of a cable sheath and enters at a connector or gland'],
          a: 3,
          why: 'Capillary action along a cable, and unsealed connectors, defeat an otherwise '
            + 'good enclosure.' }
      ],
      summary: 'Protect against each failure mode deliberately: fuses for shorts, keyed '
        + 'connectors for reversal, flyback diodes for coils, TVS at interfaces, watchdog and '
        + 'relay for loss of control, and an IP-rated enclosure with glands, drip loops and a '
        + 'vent membrane for water. At 24 V the people risk is the fault energy, not shock.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 20, clause 14.2 and clause 14.5.'],
      done: ['You can produce a protection table for the machine and say how each row will be '
        + 'tested.']
    },
    {
      slug: 'grounding', topic: 'Grounding', minutes: 30,
      title: 'Grounding: the single most misunderstood wire on the machine',
      intro: 'Ground is not a magic equipotential. It is a conductor with resistance carrying '
        + 'the return current of everything, and treating it as though it were not is the cause '
        + 'of an entire family of faults.',
      objectives: [
        'Explain why a shared ground return couples noise between circuits.',
        'Apply star grounding and separate power and signal returns.',
        'Diagnose a ground loop from its symptoms.'
      ],
      pre: ['Resistance, AC fundamentals.'],
      tools: ['A multimeter', 'An oscilloscope if available'],
      parts: [],
      terms: [
        ['Ground', 'The common return path and the reference against which voltages are '
          + 'measured. On a vehicle it is a wire, not the earth.'],
        ['Star ground', 'An arrangement where every return runs to one common point, so no '
          + 'circuit&rsquo;s return current flows through another&rsquo;s reference.'],
        ['Ground loop', 'Two paths to ground forming a loop, into which magnetic fields induce '
          + 'current.']
      ],
      explain: [
        'Every return conductor has resistance, so current flowing in it produces a voltage '
        + 'along it. If a motor&rsquo;s 16 A return shares a wire with a sensor&rsquo;s reference, the '
        + 'sensor&rsquo;s zero moves by I R every time the motor current changes, and the '
        + 'microcontroller faithfully reports a reading that is the sensor value plus the '
        + 'motor&rsquo;s noise. Nothing is broken; the circuit was drawn with the assumption that '
        + 'ground is the same everywhere, and it is not.',
        'Star grounding is the fix. Every return goes to one common point, usually at the '
        + 'battery negative or a single busbar, rather than daisy-chaining from one circuit to '
        + 'the next. Then the motor return current flows in the motor return wire only, and the '
        + 'sensor reference stays where it was. Keep the high-current returns separate from the '
        + 'signal returns all the way back to that one point.',
        'A ground loop is the other failure. If two points are connected to ground by two '
        + 'different paths, the loop encloses an area, and any changing magnetic field through '
        + 'that area induces a current in it. On this machine the fields come from the motor '
        + 'cables. The symptom is noise that appears when the motors run and changes when you '
        + 'move a cable. The cure is a single ground path per circuit, and for shielded cables, '
        + 'connecting the shield at one end only.',
        'A practical ARSTNR grounding plan: one star point at the battery negative; a heavy '
        + 'return from the motor drivers to it; a separate return from the logic supply to it; '
        + 'sensor references carried back with their signals as twisted pairs rather than '
        + 'picked up from the nearest piece of metal; and the chassis bonded to the star point '
        + 'at exactly one place, for safety and for shielding, never used as a return conductor. '
        + 'Using the chassis as a return is normal in cars and a poor idea on a machine with '
        + 'sensitive analogue sensors and a corroding frame in water.'
      ],
      fig: {
        k: 'chain',
        nodes: ['Motor current returns through a shared wire',
          'I R along that wire moves the local ground',
          'The sensor reference moves with it',
          'The ADC reads sensor value plus motor noise',
          'It looks like a broken sensor and is not'],
        caption: 'How a shared ground return corrupts a sensor reading. Every box is ordinary '
          + 'physics; the mistake is upstream, in assuming ground is one potential.'
      },
      formulas: [
        { name: 'Ground shift', expr: 'V_shift = I_return × R_return',
          note: '16 A through 20 mΩ of shared return is 0.32 V of error on anything referenced '
            + 'to the far end of it, which is enormous for an analogue input.' }
      ],
      steps: [
        'Draw every return path explicitly, not as a ground symbol.',
        'Identify where a high-current return shares a conductor with a signal reference.',
        'Separate them, running both to one star point.',
        'Carry sensor references with their signals, twisted together.',
        'Bond the chassis at one point only, and never use it as a return.'
      ],
      code: null,
      experiment: 'Measure the voltage between the sensor ground and the battery negative with '
        + 'the motors stopped and then running hard. Any difference is the ground shift, '
        + 'measured directly.',
      expect: ['A measurable shift appears when the motors run, proportional to the current, if '
        + 'the returns are shared.'],
      trouble: [
        ['Analogue readings shift when motors run',
          'Shared ground return producing I R along the reference path',
          'Separate the returns to a star point and carry the sensor reference with its signal.'],
        ['Noise changes when a cable is moved',
          'A ground loop whose enclosed area is changing',
          'Find the second ground path and remove it. Connect cable shields at one end only.']
      ],
      safety: [
        'The chassis bond is a safety connection and must not be removed to cure a noise '
        + 'problem. Fix the noise by separating returns, not by floating the frame.'
      ],
      exercises: [
        'Draw the grounding plan for your machine with every return shown explicitly.',
        'Compute the ground shift from 20 A through 15 mΩ of shared return and say what it does '
        + 'to a 10-bit analogue reading on a 5 V reference.'
      ],
      quiz: [
        { q: 'Why does a shared ground return corrupt a sensor reading?',
          options: ['Return current through the conductor&rsquo;s resistance shifts the sensor&rsquo;s reference '
            + 'voltage',
            'It causes a short circuit', 'It increases the sensor noise floor only', 'It reduces the supply voltage'],
          a: 0,
          why: 'V = I R along the return means the sensor&rsquo;s zero moves with the motor current, '
            + 'and the ADC measures against that moving zero.' },
        { q: 'How should a cable shield be connected?',
          options: ['At both ends, for the best shielding', 'At one end only, to avoid a ground '
            + 'loop', 'Not at all', 'To the chassis at several points'],
          a: 1,
          why: 'Connecting both ends creates a loop that induced currents will flow in, which '
            + 'can make the noise worse rather than better.' }
      ],
      summary: 'Ground is a conductor with resistance, and return current in it moves the '
        + 'reference of anything connected downstream. Star grounding keeps motor return current '
        + 'out of sensor references. Ground loops pick up the motor cables&rsquo; fields. Bond the '
        + 'chassis once, carry sensor references with their signals, and never use the frame as '
        + 'a return.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 21, and clause 3.12 topic 13 on electrical '
        + 'integration.'],
      done: ['You can draw a grounding plan with every return explicit and diagnose a ground '
        + 'shift by measuring it.']
    },
    {
      slug: 'wiring-diagrams', topic: 'Wiring diagrams', minutes: 30,
      title: 'Drawing the loom so that somebody can build and repair it',
      intro: 'A schematic says what connects to what. A wiring diagram says which wire goes '
        + 'where, in what colour, through which connector. A field machine needs both.',
      objectives: [
        'Distinguish a schematic from a wiring diagram and say when each is used.',
        'Produce a wire schedule with numbers, colours and terminations.',
        'Apply labelling and colour conventions consistently.'
      ],
      pre: ['Grounding, electrical protection.'],
      tools: ['Drawing software or paper', 'A label printer if available'],
      parts: [],
      terms: [
        ['Schematic', 'A drawing of electrical function, ignoring physical arrangement.'],
        ['Wiring diagram', 'A drawing of the physical loom: connectors, wire numbers, routes.'],
        ['Wire schedule', 'A table of every wire: number, from, to, size, colour, termination.']
      ],
      explain: [
        'The schematic is for understanding and designing: it shows function and ignores where '
        + 'things physically are. The wiring diagram is for building and repairing: it shows '
        + 'connectors, pin numbers, wire colours and routes. Trying to use one for the other&rsquo;s '
        + 'job is why so many home-built machines have a loom nobody can trace.',
        'The wire schedule is the document that actually gets used. One row per wire: a unique '
        + 'number, what it connects from and to including the pin, the cross-section, the '
        + 'colour, and the termination type. From it come the cutting list, the labels and the '
        + 'fault-finding procedure. A machine with a wire schedule can be repaired by somebody '
        + 'who did not build it, which is the seasonal availability argument again.',
        'Conventions matter because they are what a stranger relies on. Use one colour '
        + 'consistently for battery positive, one for ground, and distinct colours for signal '
        + 'groups; number every wire at both ends with a printed label, not a marker pen that '
        + 'the first wash removes; and keep the numbering scheme meaningful, so that the number '
        + 'tells a reader which subsystem a wire belongs to.',
        'For ARSTNR specifically: separate the high-current loom from the signal loom physically '
        + 'as well as on paper, in line with the AC and grounding lessons; show the star ground '
        + 'point explicitly on the diagram so nobody daisy-chains a return during a repair; mark '
        + 'every fuse with its rating on the diagram; and show connectors with their pin '
        + 'numbering as seen from a stated side, because a connector drawn ambiguously will be '
        + 'wired backwards at some point.'
      ],
      fig: {
        k: 'matrix',
        cols: ['Document', 'Shows', 'Used by', 'Omits'],
        rows: ['Schematic', 'Wiring diagram', 'Wire schedule', 'Connector pinout'],
        cells: [
          ['Function and connectivity', 'The designer and the fault-finder',
            'Physical position, colours, routes'],
          ['Connectors, routes, wire numbers', 'The person building the loom',
            'Why the circuit works'],
          ['Every wire with size, colour and ends', 'The person cutting and crimping',
            'Everything else'],
          ['Pin numbering from a stated side', 'Everybody', 'Nothing: ambiguity here is fatal']
        ],
        caption: 'The four documents a loom needs. Most first builds have only the first and '
          + 'then cannot be repaired by anybody else.'
      },
      formulas: [],
      steps: [
        'Draw the schematic first and get the function right.',
        'Decide the physical layout: where each box sits and where the looms run.',
        'Draw the wiring diagram with connectors and routes.',
        'Build the wire schedule from it.',
        'Label every wire at both ends and every connector, with printed labels.'
      ],
      code: null,
      experiment: 'Give your wiring diagram to someone else and ask them to trace one signal '
        + 'from the sensor to the microcontroller pin. Every hesitation is a defect in the '
        + 'document.',
      expect: ['At least one connector is ambiguous about which side the pin numbering is '
        + 'viewed from.'],
      trouble: [
        ['A loom cannot be traced and faults take hours to find',
          'No wire schedule and no labels',
          'Produce the schedule and label both ends of every wire. This is retrofittable and '
          + 'worth the afternoon.'],
        ['A connector is wired backwards during a repair',
          'The pinout was drawn without stating the viewing side',
          'Always state "viewed from the mating face" or equivalent on every connector drawing.']
      ],
      safety: [
        'Mislabelled power wiring is a fire risk. Label fuse ratings on the diagram and at the '
        + 'fuse holder so that a replacement is not guessed at in the field.'
      ],
      exercises: [
        'Produce a wire schedule for the drive subsystem of your design.',
        'Draw one connector pinout unambiguously, stating the viewing side.'
      ],
      quiz: [
        { q: 'What is the difference between a schematic and a wiring diagram?',
          options: ['A wiring diagram is less detailed',
            'None, they are the same', 'A schematic shows function; a wiring diagram shows the physical loom with '
            + 'connectors and routes',
            'A schematic is for power only'],
          a: 2,
          why: 'Each answers a different question, and a machine that must be repaired in the '
            + 'field needs both.' },
        { q: 'Why must a connector pinout state the viewing side?',
          options: ['To show the colours',
            'To indicate the gender', 'To meet the standard',
            'Because the pin numbering mirrors depending on which face you look at, so an '
            + 'unstated side gets wired backwards'],
          a: 3,
          why: 'Looking at the mating face and the rear face give mirror images of the same '
            + 'numbering.' }
      ],
      summary: 'Schematic for function, wiring diagram for the physical loom, wire schedule for '
        + 'the person with the crimp tool, and an unambiguous connector pinout for everybody. '
        + 'Label both ends of every wire with printed labels, show the star ground explicitly, '
        + 'and mark every fuse rating.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 22, clause 3.14 topic 10 on wiring harness '
        + 'construction, and clause 3.16 item 4 for the electrical schematics deliverable.'],
      done: ['You can produce a schematic, a wiring diagram and a wire schedule that a stranger '
        + 'could build and repair the machine from.']
    },
    {
      slug: 'circuit-troubleshooting', topic: 'Circuit troubleshooting', minutes: 35,
      title: 'Finding the fault: a method that works when guessing does not',
      intro: 'Troubleshooting is a method, not a talent. The method is to halve the problem '
        + 'repeatedly, and the discipline is to measure rather than assume.',
      objectives: [
        'Apply a systematic fault-finding procedure.',
        'Use voltage, current and continuity measurements appropriately.',
        'Recognise the fault signatures common on this machine.'
      ],
      pre: ['All of this level.'],
      tools: ['A multimeter', 'A clamp meter', 'An oscilloscope if available'],
      parts: [],
      terms: [
        ['Half-split', 'Testing at the midpoint of a chain to eliminate half of it at each '
          + 'step.'],
        ['Signature', 'A characteristic pattern of symptoms that points to a particular class '
          + 'of fault.']
      ],
      explain: [
        'The method: establish what the symptom actually is rather than what somebody reported; '
        + 'establish what changed, because most faults follow a change; check the power first, '
        + 'because a large fraction of electrical faults are supply faults; then half-split the '
        + 'remaining chain, measuring at the midpoint to decide which half contains the fault, '
        + 'and repeat. Four halvings narrow sixteen candidates to one.',
        'Measure the right thing. Voltage measurements are made with the circuit live and tell '
        + 'you whether power is arriving. Continuity and resistance measurements are made with '
        + 'the circuit dead and tell you whether a path exists, but as the resistance lesson '
        + 'showed, they miss joints that fail only under load. Current measurements, especially '
        + 'with a clamp, tell you what is actually being drawn and are the fastest way to find '
        + 'a load that is not working or one that is working too hard.',
        'The signatures on this machine, which are worth memorising. A fault that appears only '
        + 'when motors run: coupling or a ground shift. A fault that worsens under load: contact '
        + 'resistance. A fault that appears when a cable is moved: a broken conductor inside '
        + 'intact insulation, or a ground loop. A controller that resets at a particular moment: '
        + 'a supply dip at that moment. An input that triggers at random: floating, with no '
        + 'pull-up. A driver that is hot: conduction or switching loss, and the two have '
        + 'different cures.',
        'Record what you find. A fault log with the symptom, the measurements taken and the '
        + 'cause found is worth more than any individual repair, because the second occurrence '
        + 'of a fault is diagnosed in minutes if the first was written down. Clause 3.15 asks '
        + 'for fault injection as a test activity, and the log is where its results live.'
      ],
      fig: {
        k: 'loop',
        nodes: ['State the symptom precisely', 'Ask what changed',
          'Check the supply first', 'Half-split the chain and measure at the midpoint',
          'Confirm the cause by repairing and re-testing', 'Write it in the fault log'],
        caption: 'The troubleshooting cycle. The last box is what turns a repair into '
          + 'knowledge, and it is the one most often skipped.'
      },
      formulas: [],
      steps: [
        'Reproduce the fault and describe it exactly.',
        'Ask what changed since it last worked.',
        'Measure the supply at the affected device, under load.',
        'Half-split the signal or power chain and measure at the midpoint.',
        'Repeat until the fault is bounded to one component or connection.',
        'Repair, re-test, and log the symptom, the measurements and the cause.'
      ],
      code: null,
      experiment: 'Have somebody introduce a fault into a working circuit without telling you '
        + 'which, then find it by half-splitting. Time yourself, and repeat with a different '
        + 'fault class.',
      expect: ['Half-splitting finds the fault in a number of measurements roughly equal to the '
        + 'base-two logarithm of the number of candidates, far fewer than testing each in turn.'],
      trouble: [
        ['Hours spent and the fault not found',
          'Guessing and replacing parts instead of measuring and halving',
          'Go back to the method: symptom, what changed, supply, half-split. Replacing parts is '
          + 'a last resort, not a diagnostic technique.']
      ],
      safety: [
        'Live measurements on a machine that can move are dangerous. Isolate motor power before '
        + 'working inside the machine, and if a measurement must be made with the drive live, '
        + 'have a second person on the stop control and keep hands clear of the mechanism. '
        + 'Clause 14.4 requires personnel exclusion zones around a machine that can move.'
      ],
      exercises: [
        'A sensor reads correctly when stationary and randomly when driving. List the three '
        + 'most likely causes in order and the measurement that distinguishes them.',
        'Write a fault log entry for a fault you have found, in a form somebody else could use.'
      ],
      quiz: [
        { q: 'What should be checked first in almost any electrical fault?',
          options: ['The supply, at the affected device and under load', 'The software',
            'The connectors', 'The microcontroller'],
          a: 0,
          why: 'A large fraction of faults are supply faults, and the measurement is quick and '
            + 'eliminates a whole class at once.' },
        { q: 'A fault appears only when a cable is moved. What does that suggest?',
          options: ['A software bug',
            'A broken conductor inside intact insulation, or a ground loop whose area is '
            + 'changing', 'A failing sensor', 'Low battery'],
          a: 1,
          why: 'Movement-dependent faults are mechanical in origin: a break that opens and '
            + 'closes, or a loop moving in a magnetic field.' }
      ],
      summary: 'Symptom, what changed, supply, half-split, confirm, log. Voltage live, '
        + 'continuity dead, current with a clamp. Learn the signatures: motor-correlated means '
        + 'coupling or ground shift, load-correlated means contact resistance, '
        + 'movement-correlated means a break or a loop, and reset-correlated means a supply dip.',
      refs: ['ARSTNR-SRS-001 clause 3.4 topic 23, clause 4.5 FR-055 on troubleshooting '
        + 'exercises, and clause 3.15 topic 15 on fault injection.'],
      done: ['You can find an unfamiliar electrical fault by method rather than by replacing '
        + 'parts, and leave a record somebody else can use.']
    }
  ];
}());
