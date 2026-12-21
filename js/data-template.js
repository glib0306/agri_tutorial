/* AgroRobot Academy — standard engineering tutorial template (SRS §10).
   Every robot tutorial uses these 22 sections. A section may be marked "not applicable"
   only with a reviewer-approved rationale. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});

  AR.tutorialTemplate = [
    { key: '01', title: 'Project overview', required: 'Problem, use case, target crops, environment, limitations and intended user.' },
    { key: '02', title: 'Real-world references', required: 'Existing machines, credible sources, licensed photographs and design comparison.' },
    { key: '03', title: 'Learning objectives', required: 'Prerequisites, skills, tools, software versions, time and safety knowledge.' },
    { key: '04', title: 'Requirements and specifications', required: 'Dimensions, mass, payload, speed, duty cycle, accuracy, environment and acceptance criteria.' },
    { key: '05', title: 'Operating principle', required: 'Scientific principles, formulas, assumptions and performance estimates.' },
    { key: '06', title: 'System architecture', required: 'Block diagram, subsystem functions, interfaces, data flow, power domains and failure states.' },
    { key: '07', title: 'Mechanical design', required: 'Frame, materials, load/torque calculations, wheels, gears, fasteners, tolerances and assembly.' },
    { key: '08', title: 'SolidWorks / FreeCAD', required: 'Parts, assemblies, drawings, exploded view, BOM, STEP/STL/DXF/PDF exports and version.' },
    { key: '09', title: 'Electrical design', required: 'Power budget, voltage rails, fuses, grounding, connectors, motor drivers, isolation and wiring.' },
    { key: '10', title: 'Component selection and BOM', required: 'Exact part, manufacturer, quantity, price/date/source, alternatives, lead time and exclusions.' },
    { key: '11', title: 'Wiring and pin map', required: 'Connector tables, pin assignments, wire gauge, polarity, protection and inspection.' },
    { key: '12', title: 'Altium / KiCad PCB', required: 'Schematic, layout, stack-up, footprints, rules, Gerber, drill, BOM and assembly outputs.' },
    { key: '13', title: 'Proteus simulation', required: 'Objective, model limits, schematic, stimuli, expected/actual waveforms and screenshots.' },
    { key: '14', title: 'Arduino firmware', required: 'Complete source, board, libraries, pin definitions, state machine, watchdog and fault handling.' },
    { key: '15', title: 'Raspberry Pi software', required: 'OS, Python, packages, camera, serial protocol, logs, startup and recovery.' },
    { key: '16', title: 'AI / vision / autonomy', required: 'Dataset provenance, model, metrics, error limits, calibration, compute and safe fallback.' },
    { key: '17', title: 'ROS 2 / Gazebo', required: 'ROS distro, packages, URDF/Xacro, SDF, worlds, launch files, topics, TF and parameters.' },
    { key: '18', title: 'Assembly and commissioning', required: 'Manufacturing procedures for made parts, numbered build steps, tools, photos, inspections and first power-on procedure.' },
    { key: '19', title: 'Calibration and verification', required: 'Calibration, motor direction, sensor checks, accuracy tests and recorded results.' },
    { key: '20', title: 'Operation and maintenance', required: 'Operator checklist, maintenance schedule, troubleshooting, spares, cleaning and storage.' },
    { key: '21', title: 'Safety and risk', required: 'Hazards, guards, emergency stop, electrical/chemical risks, PPE and residual risks.' },
    { key: '22', title: 'Engineering release package', required: 'Manifest, revisions, checksums, licenses, tested versions, known issues, changelog and proposed industrial improvements.' }
  ];

  /* Tutorial content registry: AR.tutorials[slug] = { revision, updated, sections: { '01': { status, html } } }.
     status: 'draft' | 'na' (not applicable, needs reviewer-approved rationale) | missing = not yet written. */
  AR.tutorials = AR.tutorials || {};
})();
