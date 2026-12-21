/* Glossary terms for the robot tutorials (22-section template). Original content, CC BY 4.0.
   Terms that already exist in another glossary file are not redefined. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  AR.glossary = AR.glossary || {};
  var G = AR.glossary;
  function def(id, term, definition, related) { if (!G[id]) G[id] = { term: term, definition: definition, related: related || [] }; }

  // Project and requirements
  def('r-concept', 'Concept design', 'A design that exists on paper and in files but has not been built or tested. Its numbers are design values or estimates until measured.', ['r-acceptance-test']);
  def('r-requirement', 'Requirement', 'A statement of what the system must do or be, written so it can be checked, for example “stops within 0.5 s of losing the link”.', ['r-acceptance-test']);
  def('r-acceptance-test', 'Acceptance test', 'A planned test with a pass/fail criterion that shows a requirement is met. It counts only when it has been run and the result recorded.', ['r-requirement', 'r-verification']);
  def('r-verification', 'Verification', 'Checking that the built system meets its specification (did we build it right?). Calibration comes first; verification tests then measure performance against limits.', ['g-calibration', 'r-acceptance-test']);
  def('r-payload', 'Payload', 'The load a robot carries or tows in addition to its own mass. Drive, battery and stability calculations must include it.', ['g-mass']);
  def('r-duty-cycle-op', 'Operating duty cycle', 'The share of time a machine or part is working at load. A motor that runs 20 % of the time heats far less than one that runs continuously.', ['g-duty-cycle']);

  // Mechanics and drive
  def('r-skid-steer', 'Skid steering', 'Steering a wheeled or tracked vehicle by driving its left and right sides at different speeds. The wheels slide sideways while turning, so turning needs much more torque than driving straight.', ['r-rolling-resistance', 'g-torque']);
  def('r-rolling-resistance', 'Rolling resistance', 'The force that opposes a rolling wheel, from deformation of the tyre and ground. Estimated as F = Crr × normal force; Crr is small on concrete and large on soft soil.', ['r-skid-steer', 'g-force']);
  def('r-gearmotor', 'Gearmotor', 'An electric motor with a built-in gearbox. The gearbox multiplies torque and divides speed by its gear ratio, minus friction losses.', ['g-gear-ratio', 'g-stall-torque']);
  def('r-encoder', 'Encoder', 'A sensor that produces pulses as a shaft turns. Counting pulses gives angle or distance; two channels 90° apart (quadrature) also give direction.', ['g-interrupt']);
  def('r-stepper', 'Stepper motor', 'A motor that moves a fixed angle per input step (1.8° for most NEMA 17 motors). Position is known by counting steps, as long as no steps are lost.', ['r-driver']);
  def('r-servo', 'Hobby servo', 'A small motor, gearbox and position controller in one case. It holds the angle set by a 1–2 ms pulse repeated every 20 ms.', ['g-pwm']);
  def('r-linear-actuator', 'Linear actuator', 'A motor and lead screw that produce straight-line motion, usually with built-in end-of-travel limit switches.', []);
  def('r-centre-of-gravity', 'Centre of gravity', 'The point where the weight of a body can be taken to act. A high or off-centre centre of gravity makes a robot tip more easily on slopes.', ['g-weight']);
  def('r-tolerance', 'Tolerance', 'The allowed variation of a dimension, for example 6.0 ± 0.1 mm. Tighter tolerances cost more to make and check.', []);

  // Electrical
  def('r-driver', 'Motor driver (H-bridge)', 'A circuit of four switches that connects a DC motor to the supply in either direction, with PWM for speed. It lets a 5 V logic pin control a high-current motor.', ['g-pwm', 'g-flyback-diode']);
  def('r-estop', 'Emergency stop (e-stop)', 'A red mushroom-head switch that stops dangerous motion. Its normally closed contact is wired so pressing it, or a broken wire, removes actuator power without relying on software.', ['r-relay', 'r-normally-closed']);
  def('r-normally-closed', 'Normally closed (NC)', 'A switch contact that conducts when not pressed. Safety inputs use NC contacts so a broken wire reads the same as an alarm: fail-safe.', ['r-estop']);
  def('r-relay', 'Relay', 'An electrically operated switch: a small coil current opens or closes contacts that can carry a much larger current.', ['r-estop']);
  def('r-lifepo4', 'LiFePO4 battery', 'Lithium iron phosphate battery: about 3.2 V per cell, so four cells make a 12.8 V battery. More thermally stable than other lithium-ion types, with a flat voltage curve.', ['g-bms', 'g-lithium-ion']);
  def('r-wire-gauge', 'Wire gauge (AWG)', 'Wire size. In the American Wire Gauge, a smaller number is a thicker wire. The wire must carry the fuse current without overheating.', ['g-fuse']);
  def('r-power-budget', 'Power budget', 'A table of every load with its voltage and current, used to size the battery, regulators, fuses and wires.', ['g-power', 'g-watt-hour']);
  def('r-buck', 'Buck converter', 'A switching regulator that steps a voltage down (for example 12 V to 5 V) efficiently, typically around 90 %.', []);
  def('r-ip-rating', 'IP rating', 'Ingress Protection code (IEC 60529). The first digit rates protection against solids, the second against water: IP65 is dust-tight and protected against water jets.', []);
  def('r-pin-map', 'Pin map', 'A table of which controller pin connects to which signal. Firmware and wiring must match it exactly.', ['g-gpio']);

  // PCB and CAD
  def('r-schematic', 'Schematic', 'A drawing of a circuit’s connections using symbols. It says what connects to what, not where parts sit on the board.', ['r-pcb']);
  def('r-pcb', 'Printed circuit board (PCB)', 'A board with copper tracks that connect components. Designed in tools such as KiCad or Altium from the schematic.', ['r-gerber', 'r-footprint']);
  def('r-footprint', 'Footprint', 'The copper pad pattern on a PCB for one component. A wrong footprint means the part will not fit.', ['r-pcb']);
  def('r-gerber', 'Gerber file', 'The standard file format a PCB maker uses to produce each copper, mask and silkscreen layer. Drill files come with it.', ['r-pcb']);
  def('r-parametric', 'Parametric model', 'A CAD model driven by named dimensions and constraints. Change a parameter and the geometry updates.', ['r-step']);
  def('r-step', 'STEP file', 'A neutral 3D CAD exchange format (ISO 10303). FreeCAD and SolidWorks can both read and write it.', ['r-parametric']);
  def('r-bom', 'Bill of materials (BOM)', 'The list of every part with quantity, part number, price, source and date. It is the basis for ordering and costing.', []);

  // Software
  def('r-firmware', 'Firmware', 'The program that runs on a microcontroller. Here it handles real-time control and safety checks; the Raspberry Pi does logging and higher-level work.', ['g-microcontroller']);
  def('r-heartbeat', 'Heartbeat', 'A short message sent at a fixed interval to show the sender is alive. If heartbeats stop, the receiver goes to a safe state.', ['g-watchdog']);
  def('r-telemetry', 'Telemetry', 'Measurements and status sent from a machine to a logger or operator, here one JSON line per second.', ['g-csv']);
  def('r-armed', 'Armed / disarmed', 'Armed means outputs may move. The firmware starts disarmed and needs an explicit arm command after every reset or fault.', ['r-heartbeat']);
  def('r-sbc', 'Single-board computer (SBC)', 'A complete computer on one board, such as a Raspberry Pi, running a full operating system.', ['g-microcontroller']);
  def('r-venv', 'Virtual environment (Python)', 'A folder with its own Python packages, so a project’s pinned versions do not clash with the system’s.', []);
  def('r-systemd', 'systemd service', 'The Linux service manager. A unit file starts a program at boot and can restart it if it fails.', []);
  def('r-pinned-version', 'Pinned version', 'An exact software version written into the install or build files (for example pyserial==3.5), so the same code builds the same way later.', []);
  def('r-simulation', 'Circuit simulation', 'Running a model of a circuit and its firmware on a computer to check logic and timing before hardware exists. It cannot prove real-world behaviour.', []);

  // Navigation, vision, ROS
  def('r-gnss', 'GNSS', 'Global navigation satellite systems (GPS, Galileo, GLONASS, BeiDou). A standalone receiver is accurate to a few metres.', ['r-rtk']);
  def('r-rtk', 'RTK positioning', 'Real-time kinematic GNSS: corrections from a nearby base station give centimetre-level accuracy when the solution is “fixed”.', ['r-gnss']);
  def('r-odometry', 'Odometry', 'Estimating position from wheel rotation. Errors build up over distance, especially when wheels slip.', ['r-encoder']);
  def('r-segmentation', 'Image segmentation', 'Labelling each pixel of an image by class, for example plant or soil.', ['r-exg', 'r-otsu']);
  def('r-exg', 'Excess Green index (ExG)', 'ExG = 2g − r − b on normalised colour values. Green vegetation scores high, soil and residue low.', ['r-segmentation']);
  def('r-otsu', 'Otsu’s method', 'An automatic way to pick a threshold that best separates a histogram into two classes.', ['r-segmentation']);
  def('r-dataset', 'Dataset', 'A collection of labelled examples for training and testing a model. Its source, licence and labelling method must be recorded.', ['r-precision-recall']);
  def('r-precision-recall', 'Precision and recall', 'Precision: of the things a detector reported, the share that were right. Recall: of the things really there, the share it found.', ['r-dataset']);
  def('r-data-leakage', 'Data leakage', 'When test data is too similar to training data (for example frames from the same session), making a model look better than it is.', ['r-dataset']);
  def('r-ros2', 'ROS 2', 'Robot Operating System 2: open-source libraries and tools in which programs (nodes) exchange messages on named topics.', ['r-topic', 'r-urdf']);
  def('r-topic', 'Topic (ROS 2)', 'A named message channel in ROS 2, such as /cmd_vel for velocity commands. Nodes publish to or subscribe to it.', ['r-ros2']);
  def('r-urdf', 'URDF', 'Unified Robot Description Format: an XML file describing a robot’s links, joints, sizes and masses for visualisation and simulation.', ['r-ros2', 'r-tf']);
  def('r-tf', 'TF (transforms)', 'The ROS system that tracks where each coordinate frame (wheel, camera, base) is relative to the others.', ['r-urdf']);

  // Safety and release
  def('r-hazard', 'Hazard', 'A possible source of harm, such as a rotating blade.', ['r-risk']);
  def('r-risk', 'Risk', 'The combination of how likely harm is and how severe it would be. Controls reduce risk; they rarely remove the hazard.', ['r-hazard', 'r-residual-risk']);
  def('r-residual-risk', 'Residual risk', 'The risk that remains after all controls are in place. It must be stated, accepted by a responsible person, or reduced further.', ['r-risk']);
  def('r-interlock', 'Interlock', 'A device or rule that prevents a dangerous action in an unsafe state, such as a guard switch that stops a tool when opened.', ['r-estop']);
  def('r-ppe', 'PPE', 'Personal protective equipment: gloves, glasses, boots and so on. The last line of defence, after design and guarding.', ['r-risk']);
  def('r-lockout', 'Lock-out', 'Making a machine unable to start during maintenance, here by removing the main fuse and keeping it with you.', ['r-estop']);
  def('r-release', 'Release package', 'The complete, versioned set of files for one revision of a design: code, CAD, BOM, test results, manifest and changelog.', ['r-sha256', 'r-revision']);
  def('r-revision', 'Revision', 'A numbered version of a design. Every change that matters gets a new number, and old revisions are kept.', ['r-release']);
  def('r-sha256', 'SHA-256', 'A cryptographic hash function. Any change to a file, even one character, gives a completely different 64-hex-digit checksum.', ['g-checksum']);
})();
