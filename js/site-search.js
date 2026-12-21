/* AgroRobot Academy — site-wide search (SAMEA FR-005 "global search"), used by search.html.
   Indexes robots, farm stages, SAMEA departments and curriculum topics, illustrated explainers, calculators,
   field sensors, biomass equipment and main pages, and reuses AR.learn.search for lessons and glossary terms.
   Pure logic: AR.siteSearch(q) returns [{ kind, title, url, snippet, score }]. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var PAGES = [
    ['index.html', 'Home', 'Start page: the farm cycle, stages, pilot robots and learning resources.'],
    ['agriculture.html', 'Integrated agriculture tutorial', 'The farm cycle in 11 stages from soil to data, with worked examples.'],
    ['robots.html', 'Robot directory', 'All 50 robot projects with filters by department, difficulty, budget and controller.'],
    ['tutorial.html', 'Tutorials', 'The 22-section build tutorial for every robot.'],
    ['learn.html', 'Courses and paths', 'Courses, lessons, exercises and learning paths.'],
    ['explainers.html', 'Illustrated explainers', 'Diagrams of motor drivers, turning, slopes, fuses, encoders, PWM and more.'],
    ['reference.html', 'Reference library', 'Components with prices, formulas, glossary, standards and field sensors.'],
    ['grainstorage.html', 'GrainStorage Academy', 'Fifteen courses on drying, sealing, cooling and monitoring stored grain, with 145 lessons and 7 buildable projects.'],
    ['grainstorage-projects.html', 'GrainStorage projects', 'Seven storage builds from a 100 kg hermetic drum to a 10-tonne instrumented bin, with generated engineering files.'],
    ['grainstorage-platform.html', 'GrainStorage platform specification', 'Requirements, architecture, database schema, interface, content system, authoring standard and roadmap for the grain storage academy.'],
    ['cocoon.html', 'Cocoon Sorting Academy', 'Eighteen courses and 134 lessons on an industrial silkworm cocoon inspection and robotic sorting machine: mechanics, vision, transillumination, Delta robot, AI classification and safety.'],
    ['smartfarm.html', 'Smart Farm IIMS Academy', 'Ten courses and 81 lessons on a whole-farm integrated information system: the agricultural domain, programming, databases, the web, crop, livestock, aquaculture, inventory, finance and labour modules, IoT hardware, the spatial layer, models and the capstone, with 7 builds and 22 calculators.'],
    ['smartfarm-projects.html', 'Smart farm builds', 'Seven builds for a reference farm: greenhouse climate node, open-field station, irrigation and fertigation controller, long-range gateway, pond monitor, livestock shed node and the farm server.'],
    ['smartfarm-spec.html', 'SF-IIMS specification', 'The course specification section by section: twelve learning stages, the sixteen-section lesson structure, ten curriculum parts, forty-six modules, platform requirements, course quality requirements, deliverables and what this edition does and does not do at each.'],
    ['livestock.html', 'Livestock IIMS Academy', 'Nine courses and 79 lessons on a livestock integrated information management system: animal identity, pedigree and breeding, reproduction, veterinary and welfare, nutrition, production recording, the web and database stack, hardware at the race and in the shed, and the thirty-six-module capstone, with 7 builds and 50 calculators.'],
    ['livestock-projects.html', 'Livestock builds', 'Seven builds for a reference holding: electronic identification at the race, a weigh crate, a shed climate node, a water and feed intake monitor, a body-condition camera rig, a cold-chain and vaccine monitor, and the farm records server.'],
    ['livestock-spec.html', 'LIA-SRS-001 specification', 'The livestock course specification clause by clause: the fourteen-part and thirteen-part lesson structures and how the eighteen-section union resolves them, the legacy technology baseline, thirty modules, the capstone, platform and certification requirements, and what this edition did at each clause.'],
    ['greenhouse.html', 'Greenhouse IIMS Academy', 'Nine courses and 51 lessons on a greenhouse integrated information management system: structures and covers, loads and foundations, microclimate and the heat balance, vapour pressure deficit, light and screens, water quality, hydraulics, irrigation and fertigation, growing media and the root zone, the standing crop and integrated pest management, electrical and control hardware, the software and database stack, IoT, AI and the digital twin, with 7 builds and 88 calculators.'],
    ['greenhouse-projects.html', 'Greenhouse builds', 'Seven builds for a reference tunnel and plant room: the tunnel frame itself, a climate node, a weather mast, an irrigation and fertigation controller, a gutter and load monitor, a vision bench and the greenhouse server, each with generated engineering files and a verification record.'],
    ['printing.html', 'Agricultural 3D Printing Academy', 'Nine courses and 51 lessons on the Agricultural 3D Printing Intelligence System: the process families and material extrusion, the CAD kernel and parametric modelling, mesh validity and exchange formats, design for additive manufacturing, the design library and the AI assistant, six agricultural design studios from irrigation to robotics, polymers and moisture and mechanical testing, slicing and G-code validation and printer management, deterministic calculation and simulation, the offline platform, and quality, inventory, backup and recovery, with 7 builds and 17 calculators.'],
    ['printing-projects.html', 'Agricultural 3D printing builds', 'Seven builds for a reference farm workshop, none of which prints anything: a filament conditioning box, a print chamber monitor, an emitter flow test bench, a dimensional inspection station, a workshop warning node, a workshop ledger and an air quality monitor, each with generated engineering files, a compiled firmware and a verification record.'],
    ['industrial.html', 'Industrial Automation Academy', 'Fifteen schools and 62 lessons on industrial communication and PLC automation: what a voltage does and series and parallel circuits, sensors and actuators and control panels, serial framing and baud and CRC, RS485 differential signalling and termination and biasing and grounding, Modbus RTU addressing and function codes and register mapping, LoRa chirp modulation and spreading factor and link budget, LoRaWAN joining and classes and ADR and duty cycle, PLC architecture and scan cycle and IO modules, the five IEC 61131-3 languages and timers and state machines, PID tuning and motion and recipes and alarms, industrial Ethernet and OPC UA and MQTT gateways, HMI and SCADA design, IIoT edge gateways and time-series databases and local AI, electrical and machine safety and IEC 62443 segmentation, and three integration projects, with 7 engineering builds and 19 calculators.'],
    ['industrial-projects.html', 'Industrial automation builds', 'Seven builds for a reference bench that does not exist, none of them connected to a machine: an RS-485 segment and termination and bias bench, a Modbus RTU frame engine, a LoRa link node, a LoRaWAN uplink scheduler, a PLC scan-cycle engine, a PID loop with a safe-state drop, and a historian with alarms, each with a generated panel macro, netlist, simulation deck, compiled control core, firmware, recording service, register map, bill of materials and a verification record that says what ran and what could not.'],
    ['industrial-spec.html', 'ICAA-SRS-001 v1.1 specification', 'The Industrial Communication and PLC Automation Academy specification clause by clause: 233 functional requirements in nineteen groups, 46 non-functional requirements, 12 database rules, 14 safety requirements, 15 testing requirements and 32 named test conditions, the thirteen-item lesson structure of clause 5, the fifteen schools and 288 topic lines of clause 6, six simulators and the clause that forbids one from activating machinery, 52 laboratory hardware items, 47 database tables, the nine-phase roadmap and 26 deliverables, and the verdict this academy records against each of its eighteen acceptance criteria.'],
    ['printing-spec.html', 'A3PIS-SRS-001 specification', 'The Agricultural 3D Printing Intelligence System specification clause by clause: twenty-four functional modules and 397 requirement items, the engineering requirements for CAD, manufacturing, calculation and AI, 54 database entities, 54 API endpoints, five AI models, thirty non-functional requirements, printer communication and its hardware safety clause, the eighteen-month roadmap, and the verdict this academy records against each of its twenty-one acceptance criteria.'],
    ['greenhouse-spec.html', 'GHA-SRS-001 specification', 'The greenhouse course specification clause by clause: the two conflicting lesson structures and how the eighteen-section union resolves them, twelve parts and forty-eight modules, seventy-four functional requirements, the technology baseline, assessment and certification, the roadmap, and what this edition did at each clause.'],
    ['cocoon-projects.html', 'Cocoon sorting projects', 'Seven subsystem builds: feeder and singulation, tracked conveyor, vision station, transillumination head, Delta testbed, vacuum gripper and the sorting cell.'],
    ['cocoon-architecture.html', 'ICS-RSS system architecture', 'Every section of the cocoon sorting architecture document: workflow, mechanics, Delta robot, cameras, optics, AI models, software layers, database, controls, protocols, safety standards and roadmap.'],
    ['ricerobot.html', 'Rice Transplanting Robot Academy (ARSTNR)', 'Sixteen levels and 307 lessons on the engineering of an autonomous rice transplanting robot: mechanics, electronics, firmware, perception, navigation, construction, testing and a final engineering project.'],
    ['ricerobot-lesson.html', 'ARSTNR lessons', 'Any of the 307 lessons, rendered under the twenty-three items clause 5.1 of ARSTNR-SRS-001 names, each with the artefact that produced its figures printed in full.'],
    ['ricerobot-projects.html', 'ARSTNR practicals', 'The seventy practicals of clause 10, none hazardous and none needing a supervisor, each with its aims, method, materials, assessment criteria and what it does not establish.'],
    ['ricerobot-glossary.html', 'ARSTNR glossary', 'All 1364 terms, collected from the lessons rather than written separately, each with the lesson that defines it.'],
    ['ricerobot-spec.html', 'ARSTNR-SRS-001', 'The specification: eighteen acceptance criteria each with a verdict and evidence, two operating environments, six laboratories, four safety areas and ten delivery phases.'],
    ['ricerobot-records.html', 'ARSTNR build records', 'Fifty-one corrections classified by what caught each one, eight provenance classes for every figure, and the verification table for 54 artefacts run three times each.'],
    ['tools.html', 'Engineering calculators', 'Calculators with units, ranges, working and reports; lab records; serial monitor.'],
    ['bom-calculator.html', 'BOM calculator', 'Bill of materials and cost with shipping, tax and contingency.'],
    ['machinery.html', 'Machinery engineering academy (SAMEA)', '15 engineering departments, 30-section machine tutorial, curriculum, database and API.'],
    ['hardware.html', 'SAMEA hardware and laboratories', 'Servers, storage, network, backup, UPS, labs, prototype machines and acceptance.'],
    ['bioenergy.html', 'BioEnergy Academy', 'Biological electricity: microbial fuel cells, plant and algal cells, enzymes, microbial electrolysis and desalination, anaerobic digestion and biogas, in 20 modules and 8 engineering projects.'],
    ['bioenergy-hardware.html', 'BioEnergy hardware and laboratories', 'Servers, clients, network, backup, laboratory equipment, instrumentation, safety and acceptance tests for the BioEnergy Academy.'],
    ['agrimaker.html', 'AgriMaker Academy', 'Fifteen agricultural engineering schools and 128 instruments you can build, each with its physics, schematic, enclosure, firmware, Raspberry Pi service and calibration procedure.'],
    ['agrimaker-hardware.html', 'AgriMaker hardware and laboratories', 'Computing, storage, embedded platforms, sensor families, seven laboratories, hardware gateway, power architecture, safety and acceptance tests for the AgriMaker Academy.'],
    ['agrimaker-interfaces.html', 'AgriMaker interfaces', 'GPIO, I2C, SPI, UART, RS485, Modbus, MQTT, the standard measurement object, REST and WebSocket contracts, calibration and simulator interfaces.'],
    ['biomass.html', 'Biomass factory academy', 'Biomass fuel factory and renewable electricity learning paths.'],
    ['factory.html', 'Factory process map', 'Process-flow map of the biomass factory.'],
    ['practice.html', 'Web playground', 'Edit and run web examples in a sandbox.'],
    ['dashboard.html', 'My Learning', 'Your progress, notes, bookmarks and records.'],
    ['about.html', 'About', 'Validation statuses, budget bands, FAQ and roadmap.'],
    ['credits.html', 'Credits', 'Author, licence and source of every photo.']
  ];
  var KIND = { page: 'Page', robot: 'Robot', stage: 'Farm stage', dept: 'SAMEA department', topic: 'Engineering topic', bmodule: 'BioEnergy module', bproject: 'BioEnergy project', school: 'AgriMaker school', instrument: 'AgriMaker instrument', explainer: 'Diagram', calc: 'Calculator', sensor: 'Field sensor', equipment: 'Biomass equipment', lesson: 'Lesson', term: 'Glossary', gcourse: 'GrainStorage course', glesson: 'GrainStorage lesson', gproject: 'GrainStorage project', icourse: 'Cocoon sorting course', ilesson: 'Cocoon sorting lesson', iproject: 'Cocoon sorting project', sfcourse: 'Smart farm course', sflesson: 'Smart farm lesson', sfproject: 'Smart farm build', liacourse: 'Livestock course', lialesson: 'Livestock lesson', liaproject: 'Livestock build', ghacourse: 'Greenhouse course', ghalesson: 'Greenhouse lesson', ghaproject: 'Greenhouse build', a3pcourse: '3D printing course', a3plesson: '3D printing lesson', a3pproject: '3D printing build', icaaschool: 'Industrial school', icaalesson: 'Industrial lesson', icaaproject: 'Industrial build', apgmaschool: 'Crop input school', apgmalesson: 'Crop input lesson', apgmaproject: 'Crop input project', apgmaterm: 'Crop input glossary', arstnrlevel: 'Rice robot level', arstnrlesson: 'Rice robot lesson', arstnrproject: 'Rice robot practical', arstnrterm: 'Rice robot glossary' };
  var idx = null;
  function E(kind, title, url, text) { return { kind: kind, title: title, url: url, raw: text, hay: (title + ' ' + text).toLowerCase() }; }
  function build() {
    if (idx) return idx;
    idx = PAGES.map(function (p) { return E('page', p[1], p[0], p[2]); });
    (AR.robots || []).forEach(function (r) {
      var d = AR.departmentByKey ? AR.departmentByKey(r.dept) : null;
      idx.push(E('robot', r.title, 'robot.html?slug=' + r.slug, [r.summary, d ? d.title : '', r.difficulty, (r.crops || []).join(', '), (r.tags || []).join(', '), (r.controllers || []).join(', ')].join(' · ')));
    });
    if (AR.agri) AR.agri.stages.forEach(function (s) { idx.push(E('stage', 'Stage ' + s.n + ': ' + s.title, 'agriculture.html?s=' + s.id, [s.why, s.concepts.map(function (c) { return c[0] + ': ' + c[1]; }).join(' '), s.example ? s.example.title + '. ' + s.example.given : '', (s.practice || []).join(' '), (s.safety || []).join(' ')].join(' '))); });
    if (AR.samea) {
      AR.samea.departments.forEach(function (d) { idx.push(E('dept', 'Department ' + d.id + ': ' + d.title, 'machinery.html?d=' + d.id, d.about + ' ' + d.topics.map(function (t) { return t.t + ' ' + t.x; }).join(' '))); });
      AR.samea.curriculum.forEach(function (a) { a.topics.forEach(function (t) { idx.push(E('topic', t.t.replace(/\.$/, '') + ' (' + a.title + ')', 'machinery.html#c-' + a.id, t.x)); }); });
    }
    if (AR.bea) {
      AR.bea.modules.forEach(function (m) { idx.push(E('bmodule', 'Module ' + m.id + ': ' + m.title, 'bioenergy.html?m=' + m.id, m.about + ' ' + m.topics.map(function (t) { return t.t + ' ' + t.x; }).join(' '))); });
      AR.bea.projects.forEach(function (p) { idx.push(E('bproject', 'Project ' + p.n + ': ' + p.title, 'bioenergy.html?p=' + p.n, [p.objective, p.background, p.biology, p.mech].join(' '))); });
    }
    if (AR.aca) {
      AR.aca.schools.forEach(function (s) { idx.push(E('school', 'School ' + s.id + ': ' + s.title, 'agrimaker.html?s=' + s.key, s.about + ' ' + s.flagship + ' ' + s.courses.join(' '))); });
      AR.aca.equipment.forEach(function (e) {
        var sc = AR.aca.school(e.school);
        idx.push(E('instrument', e.title, 'agrimaker.html?e=' + e.id, [e.id, e.purpose, e.principle, sc ? sc.title : '', 'level ' + e.level,
          e.params.map(function (q) { return q[0] + ' in ' + q[1]; }).join(', '), (e.comp || []).join(', ')].join(' · ')));
      });
    }
    if (AR.gsa && AR.gsa.courses) {
      AR.gsa.courses.forEach(function (c) {
        idx.push(E('gcourse', c.code + ': ' + c.title, 'grainstorage.html?c=' + c.slug, c.about + ' ' + c.level + ' ' + c.modules.map(function (m) { return m.t; }).join(' ')));
      });
      AR.gsa.modules().forEach(function (m) {
        var c = AR.gsa.course(m.course);
        idx.push(E('glesson', m.t, 'grainstorage-lesson.html?m=' + m.id, [m.id, c ? c.title : '', m.x, (m.pts || []).join(' '), m.f ? m.f.n : '', (m.calc || []).join(' ')].join(' · ')));
      });
      (AR.gsa.projects || []).forEach(function (pr) {
        idx.push(E('gproject', pr.name, 'grainstorage-projects.html?p=' + pr.slug, [pr.id, pr.cap, pr.kind, pr.level, pr.about,
          (pr.ch || []).map(function (ch) { return ch[2]; }).join(', '), (pr.hazard || []).join(', ')].join(' · ')));
      });
    }
    if (AR.ics && AR.ics.courses) {
      AR.ics.courses.forEach(function (c) {
        idx.push(E('icourse', c.code + ': ' + c.title, 'cocoon.html?c=' + c.slug, c.about + ' ' + c.level + ' ' + c.modules.map(function (m) { return m.t; }).join(' ')));
      });
      AR.ics.modules().forEach(function (m) {
        var c = AR.ics.course(m.course);
        idx.push(E('ilesson', m.t, 'cocoon-lesson.html?m=' + m.id, [m.id, c ? c.title : '', m.x, (m.pts || []).join(' '), m.f ? m.f.n : '', (m.calc || []).join(' ')].join(' · ')));
      });
      (AR.ics.projects || []).forEach(function (pr) {
        idx.push(E('iproject', pr.name, 'cocoon-projects.html?p=' + pr.slug, [pr.id, pr.cap, pr.kind, pr.level, pr.about,
          (pr.ch || []).map(function (ch) { return ch[2]; }).join(', '), (pr.hazard || []).join(', ')].join(' · ')));
      });
    }
    if (AR.sf && AR.sf.courses) {
      AR.sf.courses.forEach(function (c) {
        idx.push(E('sfcourse', c.code + ': ' + c.title, 'smartfarm.html?c=' + c.slug,
          [c.part, c.about, c.level, c.lessons.map(function (m) { return m.t; }).join(' ')].join(' · ')));
      });
      AR.sf.lessons().forEach(function (m) {
        var c = AR.sf.course(m.course);
        idx.push(E('sflesson', m.t, 'smartfarm-lesson.html?m=' + m.id, [m.id, m.mod, c ? c.title : '', m.x,
          (m.topics || []).join(', '), (m.pts || []).join(' '), m.f ? m.f.n : '', (m.calc || []).join(' ')].join(' · ')));
      });
      (AR.sf.projects || []).forEach(function (pr) {
        idx.push(E('sfproject', pr.name, 'smartfarm-projects.html?p=' + pr.slug, [pr.id, pr.cap, pr.kind, pr.level, pr.about,
          (pr.ch || []).map(function (ch) { return ch[2]; }).join(', '), (pr.hazard || []).join(', ')].join(' · ')));
      });
    }
    if (AR.lia && AR.lia.courses) {
      AR.lia.courses.forEach(function (c) {
        idx.push(E('liacourse', c.code + ': ' + c.title, 'livestock.html?c=' + c.slug,
          [c.part, c.about, c.level, c.arch || '',
            c.lessons.map(function (m) { return m.t; }).join(' ')].join(' · ')));
      });
      AR.lia.lessons().forEach(function (m) {
        var c = AR.lia.course(m.course);
        var d = AR.lia.detail ? AR.lia.detail(m.id) : null;
        idx.push(E('lialesson', m.t, 'livestock-lesson.html?id=' + m.id,
          [m.id, m.mod, c ? c.title : '', m.x, (m.topics || []).join(', '),
            (m.pts || []).join(' '), d ? (d.why || '') + ' ' + (d.app || '') : ''].join(' · ')));
      });
      (AR.lia.projects || []).forEach(function (pr) {
        idx.push(E('liaproject', pr.name, 'livestock-projects.html?id=' + pr.slug,
          [pr.id, pr.cap, pr.kind, pr.level, pr.about,
            (pr.ch || []).map(function (ch) { return ch[2]; }).join(', '),
            (pr.hazard || []).map(function (h) { return h[0]; }).join(', ')].join(' · ')));
      });
    }
    if (AR.gha && AR.gha.courses) {
      AR.gha.courses.forEach(function (c) {
        idx.push(E('ghacourse', c.code + ': ' + c.title, 'greenhouse.html?c=' + c.slug,
          [c.part, c.modules, c.about, c.level,
            c.lessons.map(function (m) { return m.t; }).join(' ')].join(' · ')));
      });
      AR.gha.lessons().forEach(function (m) {
        var c = AR.gha.course(m.course);
        var d = AR.gha.detail ? AR.gha.detail(m.id) : null;
        idx.push(E('ghalesson', m.t, 'greenhouse-lesson.html?id=' + m.id,
          [m.id, m.mod, c ? c.title : '', m.x, (m.topics || []).join(', '),
            (m.pts || []).join(' '), m.f ? m.f.n : '', (m.calc || []).join(' '),
            d ? (d.why || '') + ' ' + (d.app || '') : ''].join(' · ')));
      });
      (AR.gha.projects || []).forEach(function (pr) {
        idx.push(E('ghaproject', pr.name, 'greenhouse-projects.html?id=' + pr.id,
          [pr.id, pr.cap, pr.kind, pr.level, pr.about,
            (pr.ch || []).map(function (ch) { return ch[1]; }).join(', '),
            (pr.hazard || []).map(function (h) { return h[0]; }).join(', ')].join(' · ')));
      });
    }
    if (AR.a3pis && AR.a3pis.courses) {
      AR.a3pis.courses.forEach(function (c) {
        idx.push(E('a3pcourse', c.code + ': ' + c.title, 'printing.html?c=' + c.slug,
          [c.part, c.modules, c.about, c.level,
            c.lessons.map(function (m) { return m.t; }).join(' ')].join(' · ')));
      });
      AR.a3pis.lessons().forEach(function (m) {
        var c = AR.a3pis.course(m.course);
        idx.push(E('a3plesson', m.t, 'printing-lesson.html?id=' + m.id,
          [m.id, m.mod, c ? c.title : '', m.x, (m.topics || []).join(', '),
            (m.pts || []).join(' '), m.f ? m.f.n : '', (m.calc || []).join(' ')].join(' · ')));
      });
      (AR.a3pis.projects || []).forEach(function (pr) {
        idx.push(E('a3pproject', pr.name, 'printing-projects.html?id=' + pr.id,
          [pr.id, pr.cap, pr.kind, pr.level, pr.about,
            (pr.ch || []).map(function (ch) { return ch[1]; }).join(', '),
            (pr.hazard || []).map(function (h) { return h[0]; }).join(', ')].join(' · ')));
      });
    }
    if (AR.icaa && AR.icaa.schools) {
      AR.icaa.schools.forEach(function (sc) {
        idx.push(E('icaaschool', sc.code + ': ' + sc.title, 'industrial.html?s=' + sc.slug,
          ['clause ' + sc.clause, sc.lead, (sc.projects || []).join(' '),
            sc.chapters.map(function (ch) { return ch.title; }).join(' · '),
            sc.chapters.map(function (ch) {
              return ch.lessons.map(function (l) { return l.title; }).join(' ');
            }).join(' ')].join(' · ')));
      });
      AR.icaa.lessons.forEach(function (l) {
        idx.push(E('icaalesson', l.title, 'industrial-lesson.html?l=' + l.slug,
          [l.schoolCode, l.schoolTitle, l.chapter, l.summary, (l.topics || []).join(', '),
            (l.objectives || []).join(' '), (l.std || []).join(', '),
            (l.calcs || []).join(' ')].join(' · ')));
      });
      if (AR.icaaProj) {
        (AR.icaaProj.projects || []).forEach(function (pr) {
          idx.push(E('icaaproject', pr.name, 'industrial-projects.html?p=' + pr.slug,
            [pr.id, pr.cap, pr.kind, pr.level, pr.about,
              (pr.ch || []).map(function (ch) { return ch[0] + ' ' + ch[2]; }).join(', '),
              (pr.design || []).map(function (d) { return d[0]; }).join(', '),
              (pr.srs || []).join(' ')].join(' · ')));
        });
      }
    }
    if (AR.apgma && AR.apgma.schools) {
      AR.apgma.schools.forEach(function (sc) {
        idx.push(E('apgmaschool', sc.code + ': ' + sc.title, 'cropinputs.html?s=' + sc.slug,
          ['clause ' + sc.clause, (sc.projects || []).join(' '),
            sc.chapters.map(function (ch) { return ch.title; }).join(' · '),
            sc.lessons.map(function (l) { return l.title; }).join(' ')].join(' · ')));
      });
      AR.apgma.lessons.forEach(function (l) {
        idx.push(E('apgmalesson', l.title,
          'cropinputs-lesson.html?s=' + l.school + '&l=' + l.slug,
          [l.schoolCode, l.schoolTitle, l.chapter, l.topic, l.summary,
            (l.objectives || []).join(' '),
            (l.terms || []).map(function (t) { return t[0]; }).join(', '),
            (l.calcs || []).join(' ')].join(' · ')));
      });
      /* The glossary is indexed term by term, because a reader searching for a term wants the
         definition and not the lesson that happens to contain it. */
      AR.apgma.glossary().forEach(function (g) {
        idx.push(E('apgmaterm', g.term,
          'cropinputs-glossary.html#gl-' + g.term.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          [g.def, g.schoolTitle, g.lesson.title].join(' · ')));
      });
      if (AR.apgmaProj) {
        (AR.apgmaProj.projects || []).forEach(function (pr) {
          idx.push(E('apgmaproject', pr.name, 'cropinputs-projects.html?p=' + pr.slug,
            [pr.id, pr.cap, pr.cat, pr.level, pr.weeks, pr.about,
              (pr.aim || []).join(' '),
              (pr.deliver || []).map(function (d) { return d[0]; }).join(', '),
              (pr.calc || []).join(' ')].join(' · ')));
        });
      }
    }
    if (AR.arstnr && AR.arstnr.levels) {
      AR.arstnr.levels.forEach(function (lv) {
        idx.push(E('arstnrlevel', lv.code + ': ' + lv.name, 'ricerobot.html?v=' + lv.key,
          ['clause ' + lv.clause, lv.about || '',
            lv.lessons.map(function (l) { return l.topic; }).join(' · ')].join(' · ')));
      });
      AR.arstnr.lessons.forEach(function (l) {
        idx.push(E('arstnrlesson', l.title,
          'ricerobot-lesson.html?v=' + l.level + '&l=' + l.slug,
          [l.levelCode, l.levelName, l.chapter, l.topic, l.intro || '',
            (l.objectives || []).join(' '),
            (l.terms || []).map(function (t) { return t[0]; }).join(', '),
            (l.calcs || []).join(' ')].join(' · ')));
      });
      /* Indexed term by term for the same reason the APGMA glossary is: a reader searching for
         a term wants the definition, not whichever lesson happens to contain it. */
      AR.arstnr.glossary().forEach(function (g) {
        idx.push(E('arstnrterm', g.term,
          'ricerobot-glossary.html#gl-' + g.term.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          [g.def, g.levelName || '', g.lesson ? g.lesson.title : ''].join(' · ')));
      });
      if (AR.arstnrProj) {
        (AR.arstnrProj.projects || []).forEach(function (pr) {
          idx.push(E('arstnrproject', pr.name, 'ricerobot-projects.html?p=' + pr.slug,
            [pr.id, pr.cap, pr.cat, pr.stage, pr.weeks, pr.about,
              (pr.aim || []).join(' '),
              (pr.deliver || []).map(function (d) { return d[0]; }).join(', '),
              (pr.calc || []).join(' ')].join(' · ')));
        });
      }
    }
    (AR.explainers || []).forEach(function (e) { idx.push(E('explainer', e.title, 'explainers.html#ex-' + e.id, (e.lead || '') + ' ' + (e.points || []).join(' ') + ' ' + (e.mistake || ''))); });
    if (AR.calc) AR.calc.list.forEach(function (c) { idx.push(E('calc', c.title, 'tools.html#calc-' + c.id, c.group + ' calculator. Inputs: ' + c.inputs.map(function (f) { return f.label + (f.unit ? ' (' + f.unit + ')' : ''); }).join(', ') + '. ' + (c.assumptions || []).join(' '))); });
    (AR.fieldSensors || []).forEach(function (s) { idx.push(E('sensor', s.name, 'reference.html?tab=sensors#s-' + s.id, [s.measures, s.models, s.caption].join(' '))); });
    if (AR.biomass) AR.biomass.equipment.forEach(function (e) { idx.push(E('equipment', e.title, 'equipment.html?id=' + e.id, e.zone + ' · ' + e.catalogue)); });
    return idx;
  }
  function snippet(raw, terms) {
    var low = raw.toLowerCase(), at = Math.max(0, low.indexOf(terms[0])), from = Math.max(0, at - 60);
    return (from > 0 ? '… ' : '') + raw.slice(from, from + 200) + (from + 200 < raw.length ? ' …' : '');
  }
  AR.siteSearch = function (q) {
    var L = AR.learn, terms = L ? L.parseQuery(q) : String(q || '').toLowerCase().split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!terms.length) return [];
    var res = build().filter(function (e) { return terms.every(function (t) { return e.hay.indexOf(t) !== -1; }); }).map(function (e) {
      var score = terms.reduce(function (s, t) { return s + (e.title.toLowerCase().indexOf(t) !== -1 ? 10 : 0) + Math.min(5, e.hay.split(t).length - 1); }, 0) + (e.kind === 'page' ? 3 : 0);
      return { kind: e.kind, title: e.title, url: e.url, snippet: snippet(e.raw, terms), score: score, terms: terms };
    });
    if (L && L.search) L.search(q).forEach(function (r) {
      res.push({ kind: r.kind, title: r.kind === 'lesson' ? r.title + ' (' + r.course.title + ')' : r.title, url: r.kind === 'lesson' ? 'learn.html?c=' + encodeURIComponent(r.course.slug) + '&l=' + encodeURIComponent(r.lesson.slug) : 'reference.html?tab=glossary#g-' + encodeURIComponent(r.id),
        snippet: r.snippet, score: r.score, terms: terms });
    });
    return res.sort(function (a, b) { return b.score - a.score; });
  };
  AR.siteSearch.kinds = KIND;
})();
