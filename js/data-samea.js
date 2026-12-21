/* AgroRobot Academy — Smart Agricultural Machinery Engineering Academy (SAMEA) learning content.
   Built from SAMEA-SRS-001 v1.1 and SAMEA-HRS-001 v1.1 (supplied 2026-12-15).
   Requirement wording (department topics, table names, hardware values, acceptance criteria) is kept as supplied.
   Explanations, links, review notes and the traceability status are written for this site and say so.
   Used by machinery.html and hardware.html (js/samea-ui.js). */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});

  /* topic helper: [srs wording, explanation written for this site] */
  function T(t, x) { return { t: t, x: x }; }

  /* ------------------------------------------------------------------ 15 departments (SRS 4.4) */
  var D = [
    { id: '01', title: 'Smart Tractors and Autonomous Vehicles', icon: 'bi-truck-front',
      about: 'Vehicles that move by themselves across a farm. The engineering is the same at every size: a drive that delivers enough traction, a way to know where the vehicle is, a planned path, and safety systems that stop it when anything goes wrong.',
      topics: [
        T('Autonomous tractors.', 'A tractor that steers and controls its speed along planned paths, usually with RTK-GNSS guidance, while a supervisor can stop it remotely.'),
        T('Four-wheel robots.', 'Small wheeled platforms, often skid-steered, that carry tools or sensors between crop rows.'),
        T('Tracked robots.', 'Tracks spread the weight over a larger contact area. This lowers ground pressure and improves traction on soft or wet soil, at the cost of more friction when turning.'),
        T('Autonomous transport vehicles.', 'Carry produce, inputs or tools along known routes: farm tracks, greenhouse aisles and stores.'),
        T('Paddy field robots.', 'Work in flooded rice fields. They need sealed drives, wheels that grip in mud, and low weight so they do not break the compacted layer that holds the water.')],
      robots: ['universal-agricultural-rover', 'farm-transport-rover', 'solar-agricultural-robot', 'field-mapping-robot'], stages: ['logistics', 'data'], areas: ['nav', 'mech', 'elec'],
      calcs: ['mc-velocity', 'mc-torque', 'mc-field', 'battery'], explainers: ['skidsteer', 'slope', 'heartbeat', 'estop'], courses: ['crs-mechanical-basics'] },
    { id: '02', title: 'Planting and Transplanting', icon: 'bi-flower1',
      about: 'Putting seeds or young plants into the soil at the right spacing and depth. Most of the engineering is in the metering mechanism and in keeping it in step with ground speed.',
      topics: [
        T('Rice transplanters.', 'Pick small blocks of seedlings from a mat-type nursery tray and push them into puddled soil at a set spacing and depth with a rotary or crank picking mechanism.'),
        T('Vegetable planters.', 'Place seeds or plugs at a set in-row spacing. The spacing comes from the ratio between ground speed and the speed of the metering mechanism.'),
        T('Seed drills.', 'Meter seed from a hopper into a furrow opened by a coulter or disc, then cover it. The seed rate is set by a calibration test before work.'),
        T('Potato planters.', 'Handle large seed tubers with cups or belts, place them in a ridge and cover them. Missed and double placements are the main quality measures.'),
        T('Nursery automation.', 'Tray filling, seeding, watering and moving of seedling trays, where repeatability matters more than speed.')],
      robots: ['seed-sowing-robot', 'precision-seed-planting-robot', 'vegetable-transplanting-robot', 'seedling-distribution-robot', 'precision-row-planting-robot'], stages: ['plant'], areas: ['mech', 'elx'],
      calcs: ['mc-gear', 'mc-field', 'mc-velocity'], explainers: ['encoder'], courses: ['crs-mechanical-basics', 'crs-agri-water-soil'] },
    { id: '03', title: 'Weeding and Crop Protection', icon: 'bi-scissors',
      about: 'Removing weeds and protecting the crop with as little damage, chemical and energy as possible. Targeting, whether by camera, by row position or by spray section, is what saves the most.',
      topics: [
        T('AI weed detection.', 'A camera and a trained model separate weeds from crop so that only weeds are treated. The precision and recall of the model decide how much crop is damaged and how many weeds are missed.'),
        T('Laser weed removal.', 'A laser heats the growing point of each weed. It needs exact aiming, enough energy per weed and strict eye-safety controls (laser class, enclosures, interlocks).'),
        T('Mechanical weeding.', 'Tines, hoes or finger weeders disturb weeds between and within rows. Working depth and the distance from the crop row set the result.'),
        T('Automatic sprayers.', 'A pump, pressure regulation, nozzles and section control apply a set volume per hectare. The rate follows from nozzle flow, forward speed and boom width.'),
        T('Fertilizer applicators.', 'Spread granules or liquid at a set rate. An uneven spread pattern shows up later as stripes in the crop.')],
      robots: ['mechanical-weeding-robot', 'ai-weed-detection-robot', 'inter-row-cultivation-robot', 'spot-spraying-robot', 'liquid-fertilizer-spraying-robot', 'fertilizer-application-robot'], stages: ['weeds', 'nutrients'], areas: ['ai', 'mech'],
      calcs: ['mc-pump', 'mc-field'], explainers: ['precrec', 'pwm'], courses: ['crs-engineering-maths'] },
    { id: '04', title: 'Agricultural Drones', icon: 'bi-airplane',
      about: 'Aircraft that map, monitor, spray or seed from above. Flight time, payload and the law are the limits: in most countries crop-spraying drones need an operator licence and permission for the products applied.',
      topics: [
        T('Spraying drones.', 'Multirotors with a tank and nozzles. Rotor downwash pushes droplets into the canopy, but spray drift, payload and flight time limit the work, and use is regulated in most countries.'),
        T('Mapping drones.', 'Fly an overlapping grid of photos that software stitches into an orthomosaic and a surface model.'),
        T('Monitoring drones.', 'Repeat flights with multispectral or thermal cameras to compare crop condition over time, for example as NDVI maps.'),
        T('Seed distribution drones.', 'Broadcast seed or granules from a spinner. Spread width and rate need calibration, just like a ground spreader.'),
        T('Drone charging systems.', 'Battery swapping or charging stations. Lithium battery care, charge rate and fire-safe charging areas are the main engineering points.')],
      robots: ['drone-ground-coordination', 'field-mapping-robot'], stages: ['monitor', 'data'], areas: ['nav', 'ai', 'elec'],
      calcs: ['battery', 'energy'], explainers: ['heartbeat'], courses: ['crs-communication-protocols'],
      note: 'This site has no drone build tutorial. The coordination robot covers the ground side and the data link only.' },
    { id: '05', title: 'Harvesting', icon: 'bi-basket',
      about: 'Collecting the crop at the right time with as little loss and damage as possible. Selective robots pick item by item; once-over machines harvest a whole crop in one pass.',
      topics: [
        T('Fruit harvesting robots.', 'Find the fruit with vision, plan a reach that avoids branches, detach the fruit with a gripper or cutter, and place it without bruising.'),
        T('Vegetable harvesting machines.', 'Range from selective robots for lettuce or broccoli to once-over harvesters that lift a whole crop.'),
        T('Strawberry picking robots.', 'Work on table-top or field rows. The stem is often cut instead of pulling the fruit, which bruises easily.'),
        T('Tomato harvesting robots.', 'Greenhouse tomatoes are picked per fruit or per truss, with ripeness judged by colour.'),
        T('Grain harvesters.', 'Combine harvesters cut, thresh, separate and clean grain in one pass. Losses are measured at each stage and the settings adjusted.')],
      robots: ['tomato-harvesting-robot', 'strawberry-harvesting-robot', 'vegetable-harvesting-robot', 'orchard-fruit-collection-robot'], stages: ['harvest'], areas: ['ai', 'mech'],
      calcs: ['mc-torque', 'mc-field'], explainers: ['precrec'], courses: ['crs-mechanical-basics'] },
    { id: '06', title: 'Sorting and Processing', icon: 'bi-funnel',
      about: 'Separating produce into grades and preparing it for sale. A typical line has a conveyor that separates the items, a sensor (often a camera) that grades each one, and an actuator that sends it to the right bin.',
      topics: [
        T('Seed sorting.', 'Separates seeds by size, shape, density or colour with screens, air flow or optical sorters.'),
        T('Fruit grading.', 'Grades fruit by size, colour and defects into classes, often with cameras over a conveyor that separates the fruit into a single line.'),
        T('Vegetable sorting.', 'Removes damaged, misshapen or foreign items. Vision decides, and air jets or flaps do the rejecting.'),
        T('Cocoon sorting.', 'In silk production, defective cocoons (double, stained or thin-shelled) are removed before reeling.'),
        T('Grain cleaning.', 'Removes chaff, dust, weed seeds and broken grain with sieves and air aspiration.'),
        T('Packaging machines.', 'Weigh, fill, seal and label. A check-weigher confirms that each pack meets its stated weight.')],
      robots: ['fruit-sorting-grading-robot'], stages: ['harvest'], areas: ['ai', 'mech', 'elx'],
      calcs: ['mc-conveyor', 'mc-efficiency'], explainers: ['precrec'], courses: ['crs-engineering-maths'] },
    { id: '07', title: 'Greenhouse Machinery', icon: 'bi-house',
      about: 'Equipment for crops grown under cover. The greenhouse is a structured space with known rows, rails and climate, which makes it the easiest place to start automating.',
      topics: [
        T('Irrigation systems.', 'Drip, boom or ebb-and-flow systems that water on a schedule or when a sensor reaches a threshold.'),
        T('Fertigation systems.', 'Inject nutrient stock solutions into the irrigation water and control the EC and pH of the mix.'),
        T('Climate control.', 'Vents, fans, screens, heating and fogging hold temperature and humidity set points. The controller has to balance them against each other.'),
        T('Plant monitoring.', 'Cameras and sensors on rails or carts measure growth, flowering and stress plant by plant.'),
        T('Harvesting robots.', 'Rails and fixed rows make the greenhouse the most practical place for robotic harvesting today.')],
      robots: ['greenhouse-watering-robot', 'greenhouse-inspection-robot', 'greenhouse-logistics-robot', 'tomato-harvesting-robot'], stages: ['water', 'monitor'], areas: ['elx', 'elec'],
      calcs: ['mc-water-pump', 'cal-2pt'], explainers: ['pwm', 'divider'], courses: ['crs-agri-water-soil', 'crs-arduino'] },
    { id: '08', title: 'Irrigation Machinery', icon: 'bi-droplet',
      about: 'Moving water from the source to the root zone in the right amount. The pump must overcome lift plus pipe friction, and uniformity decides whether every plant gets the same.',
      topics: [
        T('Drip irrigation.', 'Delivers water at low flow near each plant through emitters. Filtration and pressure regulation keep the emitters uniform.'),
        T('Sprinkler systems.', 'Spray water over the crop. Spacing, pressure and wind decide how evenly it lands.'),
        T('Solar pumps.', 'PV panels drive a pump directly or through a controller. Flow varies with sunlight, so a tank usually stores water for later.'),
        T('Soil moisture monitoring.', 'Sensors in the root zone report water content or tension so irrigation can start at a set threshold.'),
        T('Water distribution.', 'Pipes, valves and manifolds split the flow into zones. Pipe friction loss is part of the head the pump must supply.')],
      robots: ['irrigation-rover', 'drip-irrigation-robot', 'water-leak-detection-robot', 'water-distribution-robot', 'soil-moisture-mapping-robot'], stages: ['water'], areas: ['elec', 'elx'],
      calcs: ['mc-water-pump', 'mc-pump', 'energy'], explainers: ['divider', 'pwm'], courses: ['crs-agri-water-soil'] },
    { id: '09', title: 'Livestock Machinery', icon: 'bi-house-heart',
      about: 'Machines that feed, milk, identify, weigh and house animals. Animal welfare and hygiene come first, and every machine must be safe for animals as well as people.',
      topics: [
        T('Robotic milking.', 'An automatic milking system identifies the cow, cleans the teats, attaches the cups with the help of sensors, and records the yield.'),
        T('Automatic feeding.', 'Feed mixers and rail-guided or self-driving feed robots deliver and push up feed several times a day.'),
        T('Livestock identification.', 'RFID ear tags (animal RFID is standardised in ISO 11784 and ISO 11785), cameras or collars identify each animal.'),
        T('Egg collection.', 'Belts carry eggs from the nests to a packing room. Gentle transfers reduce cracks.'),
        T('Poultry automation.', 'Feed lines, drinkers, ventilation and lighting controlled for flock welfare.'),
        T('Livestock weighing.', 'Load-cell platforms (walk-over or crush scales) track weight gain over time.')],
      robots: ['livestock-monitoring-robot', 'animal-feeding-robot', 'poultry-monitoring-robot', 'barn-cleaning-robot', 'animal-health-inspection-robot'], stages: ['livestock'], areas: ['elx', 'ai'],
      calcs: ['cal-offset', 'mc-conveyor'], explainers: ['estop', 'heartbeat'], courses: ['crs-arduino'] },
    { id: '10', title: 'Post-Harvest Processing', icon: 'bi-box-seam',
      about: 'Keeping the harvested crop in good condition and turning it into feed or food. Moisture and temperature control decide most of the storage losses.',
      topics: [
        T('Hay balers.', 'Pick up dried forage, compress it in a chamber and tie it. Bale density depends on pressure and moisture.'),
        T('Silage machines.', 'Chop forage, then compact and seal it so that fermentation without air preserves it.'),
        T('Grain dryers.', 'Blow heated or ambient air through grain until it reaches a safe storage moisture. The energy needed follows from the water removed.'),
        T('Fruit washing.', 'Brushes, sprays or flumes remove soil. Wash-water hygiene matters for food safety.'),
        T('Agricultural milling.', 'Hammer, roller or stone mills reduce grain to flour or feed. Particle size is set by the screen or the roll gap.'),
        T('Cold storage.', 'Refrigeration slows respiration and decay. Temperature and humidity set points are specific to each crop.')],
      robots: ['harvest-collection-robot', 'warehouse-transport-robot', 'material-handling-robot'], stages: ['harvest', 'logistics'], areas: ['mech', 'elec'],
      calcs: ['bm-moisture', 'bm-mass', 'bm-dryer', 'mc-conveyor'], explainers: [], courses: ['crs-bioenergy-engineering'] },
    { id: '11', title: 'Soil and Environmental Monitoring', icon: 'bi-layers',
      about: 'Measuring the soil, the weather and the farm’s effect on its surroundings. Calibration and consistent sampling matter more than the sensor’s price.',
      topics: [
        T('Soil analysis.', 'Laboratory or in-field measurement of nutrients, pH, EC, organic matter and texture.'),
        T('Soil sampling robots.', 'Drive to sample points and take cores at a set depth, so samples are consistent and geo-referenced.'),
        T('Weather stations.', 'Measure temperature, humidity, wind, radiation and rain: the inputs for evapotranspiration estimates.'),
        T('Nutrient monitoring.', 'Track nitrogen, phosphorus and potassium in soil or plant tissue over the season to time fertiliser.'),
        T('Environmental monitoring.', 'Water quality, runoff, emissions and noise from farm operations.')],
      robots: ['soil-analysis-rover', 'soil-moisture-mapping-robot', 'soil-ph-ec-robot', 'soil-sampling-robot', 'soil-nutrient-mapping-platform'], stages: ['soil'], areas: ['elx'],
      calcs: ['cal-2pt', 'cal-offset', 'adc', 'bm-moisture'], explainers: ['divider'], courses: ['crs-agri-water-soil', 'crs-electricity'] },
    { id: '12', title: 'Agricultural Robotics', icon: 'bi-robot',
      about: 'Robot arms and their kinematics. The arm type sets the reach, speed and accuracy; the gripper and the vision system decide whether delicate produce survives.',
      topics: [
        T('Delta robots.', 'Three parallel arms joined at a light platform. Very fast pick-and-place over a small area, for example over a sorting conveyor.'),
        T('Six-axis robots.', 'Serial arms with six joints that can reach a point in any orientation. Flexible, but slower and heavier than a delta.'),
        T('SCARA robots.', 'Selective Compliance Assembly Robot Arm: stiff vertically, compliant horizontally, quick for pick-and-place in one plane.'),
        T('Pick-and-place systems.', 'Combine a vision system, a gripper and conveyor tracking to move items from one place to another.'),
        T('Sorting robots.', 'Pick-and-place robots that route each item according to a grading decision.')],
      robots: ['tomato-harvesting-robot', 'strawberry-harvesting-robot', 'fruit-sorting-grading-robot', 'crop-pruning-robot'], stages: ['harvest'], areas: ['mech', 'ai', 'elx'],
      calcs: ['mc-torque', 'mc-gear', 'mc-efficiency'], explainers: ['encoder', 'pwm'], courses: ['crs-mechanical-basics', 'crs-engineering-maths'] },
    { id: '13', title: 'Agricultural Energy', icon: 'bi-lightning-charge',
      about: 'Producing and using energy on the farm: from residues and manure, and from the sun. This is where the farm cycle closes, at stage 10 of the agriculture tutorial.',
      topics: [
        T('Biogas systems.', 'Anaerobic digestion of manure and residues produces a methane-rich gas for heat or electricity.'),
        T('Biomass pellet machines.', 'Dry, mill and press biomass through a die into dense pellets. Moisture must be in a narrow range for good pellets.'),
        T('Solar agricultural systems.', 'PV for pumps, fences, sensors and robots, including agrivoltaics, where panels and crops share the same land.'),
        T('Waste processing.', 'Handling, separating and treating farm wastes so they can be reused or safely disposed of.'),
        T('Composting machines.', 'Turners and in-vessel systems aerate organic matter so that it heats up and stabilises.')],
      robots: ['solar-agricultural-robot'], stages: ['residues'], areas: ['elec'],
      calcs: ['biogas', 'bm-energy', 'energy', 'battery'], explainers: ['fuse'], courses: ['crs-bioenergy-engineering'], biomass: true },
    { id: '14', title: 'Machinery Manufacturing', icon: 'bi-wrench-adjustable',
      about: 'Turning drawings into parts and parts into a working machine. Tolerances, joint quality and inspection decide whether the machine matches its design calculations.',
      topics: [
        T('CNC machining.', 'Computer-controlled milling and turning from a CAM toolpath. Tolerances and surface finish come from the drawing.'),
        T('Welding.', 'MIG/MAG, TIG and stick welding join steel frames. Joint preparation, distortion control and inspection decide the strength.'),
        T('Metal fabrication.', 'Cutting, bending and forming sheet and sections into frames and guards.'),
        T('Gearbox manufacturing.', 'Gear cutting, heat treatment, housing machining, bearing fits and run-in testing.'),
        T('Hydraulic systems.', 'Pumps, valves, cylinders, hoses and filters assembled and pressure-tested. Cleanliness is critical: dirt wears pumps and blocks valves.'),
        T('Conveyor manufacturing.', 'Frames, rollers, belts and drives built and aligned so that the belt runs straight.')],
      robots: [], stages: [], areas: ['mfg', 'mech'],
      calcs: ['mc-shaft', 'mc-beam', 'mc-bearing', 'mc-hydraulic', 'mc-conveyor'], explainers: [], courses: ['crs-mechanical-basics'],
      note: 'No robot on this site is in this department: it teaches how any machine is made. Every robot tutorial’s assembly section (18) and CAD macro (08) apply it.' },
    { id: '15', title: 'Electronics and AI', icon: 'bi-cpu',
      about: 'The controllers, sensors, software and models inside every machine. Every robot tutorial on this site uses this department: Arduino firmware, Raspberry Pi software and, where there is a camera, vision code.',
      topics: [
        T('Arduino.', '8-bit boards (Uno, Mega) for direct input/output, PWM and simple real-time loops.'),
        T('Raspberry Pi.', 'A Linux computer for cameras, networking, logging and AI inference.'),
        T('STM32.', '32-bit ARM Cortex-M microcontrollers with hardware timers, CAN and DMA for faster real-time control.'),
        T('PLC.', 'Industrial controllers with rugged inputs and outputs, programmed in the IEC 61131-3 languages (ladder diagram, structured text and others).'),
        T('Computer vision.', 'Turning images into measurements: colour, shape, position and counts.'),
        T('Machine learning.', 'Training models on labelled examples to classify or detect objects.'),
        T('Autonomous navigation.', 'Localization, path planning and obstacle avoidance combined into a vehicle that moves by itself.')],
      robots: ['crop-inspection-rover', 'ai-weed-detection-robot', 'plant-disease-detection-robot', 'fruit-counting-robot'], stages: ['monitor', 'data'], areas: ['elx', 'ai', 'nav', 'elec'],
      calcs: ['ohm', 'divider', 'adc', 'led'], explainers: ['hbridge', 'pwm', 'encoder', 'divider', 'precrec'], courses: ['crs-arduino', 'crs-electricity', 'crs-communication-protocols'] }
  ];

  /* ------------------------------------------------------------------ engineering curriculum (SRS 4.7 – 4.12) */
  var CUR = [
    { id: 'mech', srs: '4.7', title: 'Mechanical engineering', icon: 'bi-gear-wide-connected', topics: [
      T('Chassis design.', 'The chassis carries every load to the wheels. Start from the payload, the slope and the obstacles, then size the frame and the drive.'),
      T('Machine frame design.', 'Frames are usually welded or bolted steel or aluminium sections. Check the bending stress and deflection at the worst load case.'),
      T('Gear design.', 'A gear pair trades speed for torque by the tooth ratio. Module, face width and material set how much torque the teeth can carry.'),
      T('Shaft design.', 'A shaft carries torque and bending. Size it for stress first, then check fatigue at shoulders and keyways, where stress concentrates.'),
      T('Bearing selection.', 'Choose by load, speed and required life (L10). Seals matter on a farm because dust and water shorten bearing life.'),
      T('Wheel and track systems.', 'Wheel diameter sets ground speed per revolution and the torque needed. Tracks lower ground pressure on soft soil.'),
      T('Transmission.', 'Gearboxes, belts and chains connect the motor to the wheels or tool. Each stage multiplies the overall efficiency down.'),
      T('Hydraulic mechanisms.', 'Hydraulics give large forces from small cylinders: force = pressure × area. Hoses, fittings and stored pressure need careful safety design.'),
      T('Pneumatic mechanisms.', 'Compressed air gives fast, light, clean motion for grippers and diverters. Air is compressible, so positioning is less precise than hydraulics.'),
      T('Robotic arm design.', 'Link lengths set reach. Joint torque must hold the payload at full reach, which is the worst case.'),
      T('Structural calculations.', 'Bending moment, stress and deflection checks against the material’s allowable stress, with a safety factor.'),
      T('Material selection.', 'Balance strength, weight, corrosion resistance, cost and whether you can weld or machine it. Fertiliser and manure are corrosive.')] },
    { id: 'elec', srs: '4.8', title: 'Electrical engineering', icon: 'bi-lightning', topics: [
      T('Electrical fundamentals.', 'Voltage, current, resistance and power: Ohm’s law and P = V · I are used in every later topic.'),
      T('Power distribution.', 'One battery or supply feeds several loads. Plan the voltage rails, the cable sizes and a protected branch for each load.'),
      T('AC and DC systems.', 'Mobile machines run on DC batteries. Fixed machines often run on mains AC, which is more dangerous and needs qualified installation.'),
      T('Battery systems.', 'Capacity (Ah), voltage and usable depth of discharge set the runtime. Lithium packs need a battery management system (BMS).'),
      T('Motor control.', 'Motor drivers use PWM to set speed and an H-bridge to reverse direction. Size the driver for the motor’s stall current.'),
      T('Wiring diagrams.', 'Show every connection, wire colour and size, connector and fuse, so that someone else can build and check the machine.'),
      T('Circuit protection.', 'A fuse or breaker sized for the cable, placed as close to the battery as possible, protects the wiring from fire.'),
      T('Grounding.', 'A common reference for signals and a protective earth for mains equipment. Poor grounding causes noise and electric shock.'),
      T('Relay systems.', 'Relays switch high-current loads from low-power logic, with isolation between the two. Fit a flyback diode across the coil.'),
      T('Emergency stop systems.', 'A hard-wired stop that cuts motor power directly and does not depend on software working.')] },
    { id: 'elx', srs: '4.9', title: 'Electronics and embedded systems', icon: 'bi-cpu', topics: [
      T('Arduino.', 'Simple microcontroller boards for direct control of pins, PWM and sensors, with a large learning community.'),
      T('Raspberry Pi.', 'A small Linux computer for cameras, networking, storage and higher-level software.'),
      T('STM32.', '32-bit microcontrollers with hardware timers and CAN for faster, more precise real-time control.'),
      T('PLC.', 'Industrial controllers built for reliability, programmed in ladder diagram or structured text.'),
      T('Sensors.', 'Convert a physical quantity into a signal. Each needs calibration, a known range and protection from the field.'),
      T('Motor drivers.', 'Power stages between the controller and the motor. They handle the current, braking and direction.'),
      T('UART.', 'Two-wire asynchronous serial (TX/RX) at an agreed baud rate. Used for GPS modules and Pi-to-Arduino links.'),
      T('SPI.', 'Fast synchronous bus with clock, data-in, data-out and a chip-select line per device. Used for displays and ADCs.'),
      T('I2C.', 'Two-wire bus (SDA, SCL) with an address per device. Good for many slow sensors on one short bus.'),
      T('CAN.', 'Robust differential bus with message priorities, used in vehicles. Agricultural machines use ISOBUS (ISO 11783), which is built on CAN.'),
      T('Modbus.', 'A simple industrial request-response protocol over RS-485 (Modbus RTU) or Ethernet (Modbus TCP).')] },
    { id: 'ai', srs: '4.10', title: 'AI and computer vision', icon: 'bi-eye', topics: [
      T('Image acquisition.', 'Camera, lens and lighting decide what the model can see. Controlled lighting removes most of the variation in images.'),
      T('Dataset collection.', 'Collect images across seasons, light, growth stages and fields, or the model will fail on the cases it never saw.'),
      T('Image annotation.', 'Label boxes, masks or classes consistently, following written rules. Label errors become model errors.'),
      T('Image classification.', 'One label per image, for example “healthy” or “diseased”.'),
      T('Object detection.', 'Finds and boxes each object, for example every weed or fruit in an image.'),
      T('Image segmentation.', 'Labels every pixel, for example plant versus soil, to measure areas and shapes.'),
      T('Model training.', 'Fit the model on the training set while watching a separate validation set to spot overfitting.'),
      T('Model validation.', 'Measure precision and recall on a test set from fields the model never saw before trusting it.'),
      T('Local inference.', 'Run the trained model on the machine itself, with no internet connection.'),
      T('Edge AI deployment.', 'Make the model small and fast enough for an embedded computer (quantisation, accelerators), then re-check its accuracy.')] },
    { id: 'nav', srs: '4.11', title: 'Autonomous navigation', icon: 'bi-compass', topics: [
      T('GPS.', 'Satellite positioning. Plain GNSS is typically accurate to a few metres: enough to find a field, not to follow a crop row.'),
      T('RTK.', 'Real-time kinematic correction from a base station gives centimetre-level positions when it has a fixed solution.'),
      T('IMU.', 'Accelerometers and gyroscopes measure tilt and turn rate. They drift over time, so they are fused with other sensors.'),
      T('Wheel encoders.', 'Count wheel rotation to estimate distance travelled (odometry). Wheel slip on soil makes the error grow.'),
      T('Infrared sensing.', 'Short-range distance and obstacle detection. Sunlight can interfere outdoors.'),
      T('LiDAR.', 'Laser distance scanning builds a map of the surroundings and finds obstacles, by day or night.'),
      T('Camera navigation.', 'Follows crop rows or visual markers. It depends on lighting and on the crop being visible.'),
      T('Localization.', 'Combines GNSS, IMU, odometry and maps (sensor fusion, for example a Kalman filter) to estimate the position.'),
      T('Path planning.', 'Plans coverage paths through the field and routes between fields, including headland turns.'),
      T('Obstacle avoidance.', 'Detect, then slow down, stop or re-route. For people, stopping is the safe default.'),
      T('Offline path learning.', 'Teach and repeat: drive a route once, record it, then repeat it without any internet connection.')] },
    { id: 'mfg', srs: '4.12', title: 'Manufacturing and assembly', icon: 'bi-hammer', topics: [
      T('Engineering drawing interpretation.', 'Read views, dimensions, tolerances, surface finish and welding symbols before cutting any metal.'),
      T('Material preparation.', 'Check the material grade against the drawing, then mark out, deburr and clean it.'),
      T('Cutting.', 'Saw, shear, plasma or laser. Leave allowance for kerf and for later machining.'),
      T('Welding.', 'Tack, check alignment, then weld in a sequence that limits distortion. Inspect every weld.'),
      T('Drilling.', 'Centre-punch, use the correct speed, clamp the work and deburr the holes.'),
      T('Machining.', 'Turning and milling to tolerance. Measure with calipers and micrometers.'),
      T('CNC manufacturing.', 'CAD → CAM toolpath → simulation → first-article inspection, then production.'),
      T('Surface treatment.', 'Painting, galvanising or powder coating protects against corrosion, which is severe on farms.'),
      T('Mechanical assembly.', 'Follow the assembly sequence, tighten fasteners to the specified torque and mark them.'),
      T('Electrical installation.', 'Route and strain-relieve cables, protect them from abrasion, and label both ends.'),
      T('Final inspection.', 'Check against the drawing and the requirements, run the safety functions, and record the results.')] }
  ];

  /* ------------------------------------------------------------------ 30-section machine tutorial (SRS 5) mapped to this site's 22 sections */
  var TPL = [
    ['Introduction', 'What the machine does, for whom, and the problem it solves.', ['01']],
    ['Historical background', 'How the task was done before and how the machinery developed.', ['02'], 'partial'],
    ['Applications', 'Crops, farm types and conditions where it is used, and where it is not suitable.', ['01', '02']],
    ['Working principles', 'The physics and the mechanism that do the work.', ['05']],
    ['Engineering requirements', 'Measurable targets: capacity, accuracy, speed, budget, environment.', ['04']],
    ['System architecture', 'Block diagram of the subsystems and the signals between them.', ['06']],
    ['Mechanical design', 'Frame, drive, mechanism and tool design.', ['07']],
    ['Engineering calculations', 'Sizing calculations with stated assumptions and units.', ['07', '09']],
    ['Material selection', 'Materials for each part and why.', ['07'], 'partial'],
    ['Electrical design', 'Power system, protection and the wiring diagram.', ['09']],
    ['Electronics', 'Controller boards, drivers and interfaces.', ['10', '11']],
    ['Sensor integration', 'Mounting, wiring, reading and calibrating each sensor.', ['11', '19']],
    ['Controller selection', 'Why this controller: I/O, speed, environment, cost.', ['10']],
    ['Software development', 'Software structure, states and interfaces.', ['14', '15']],
    ['AI implementation', 'Vision or learning parts, with the data and validation.', ['16']],
    ['Communication architecture', 'Buses and protocols between parts and to the operator.', ['06', '15', '17']],
    ['CAD drawings', 'Models, drawings and the PCB.', ['08', '12']],
    ['Manufacturing procedures', 'How each part is made: cutting, welding, machining, finishing.', ['18'], 'partial'],
    ['Mechanical assembly', 'Step-by-step assembly with checks.', ['18']],
    ['Electrical assembly', 'Wiring, routing and termination.', ['18', '11']],
    ['Programming', 'Building, flashing and configuring the software.', ['14', '15']],
    ['Calibration', 'Bringing each measurement to a known reference.', ['19']],
    ['Testing', 'Bench, simulation and field tests against the requirements.', ['13', '19']],
    ['Safety verification', 'Hazards, safety functions and proof that they work.', ['21']],
    ['Troubleshooting', 'Symptoms, likely causes and checks.', ['20'], 'partial'],
    ['Operation', 'How to run the machine correctly and safely.', ['20']],
    ['Maintenance', 'Inspection and service schedule.', ['20']],
    ['Cost estimation', 'Bill of materials, labour and running costs.', ['10']],
    ['Industrial improvement', 'Changes needed to move from prototype to production.', ['22']],
    ['Final engineering documentation', 'The complete, versioned release package.', ['22']]
  ].map(function (t, i) { return { n: i + 1, title: t[0], what: t[1], map: t[2], cover: t[3] || (t[2].length ? 'mapped' : 'gap') }; });

  /* ------------------------------------------------------------------ difficulty levels (SRS 5) */
  var LEVELS = [
    [1, 'Beginner', 'No background assumed. Safe, low-voltage examples and step-by-step instructions.', 'beginner'],
    [2, 'Elementary', 'Basic electricity and programming. Small projects with given calculations.', 'beginner'],
    [3, 'Intermediate', 'Does own sizing calculations, reads datasheets and debugs.', 'intermediate'],
    [4, 'Advanced', 'Integrates several subsystems: vision, navigation, safety functions.', 'advanced'],
    [5, 'Professional', 'Designs to standards, with documentation and review, for real users.', null],
    [6, 'Industrial Engineering', 'Production, certification and the manufacturing process. Needs qualified supervision.', null]
  ];

  /* ------------------------------------------------------------------ how to read an SRS (learning module) */
  var READ = [
    { h: 'What an SRS is', x: 'A Software Requirements Specification says WHAT a system must do and under which constraints. It does not say how to code it. Designers, developers and testers all work from it, and the client accepts the system against it.' },
    { h: '“Shall”, “should” and “may”', x: '“Shall” marks a mandatory requirement. “Should” marks a recommendation (for example, the HRS says the server should use a UPS). “May” marks an option (“large multimedia files may be stored on separate HDD or NAS storage”). Testers check every “shall”.' },
    { h: 'Requirement IDs', x: 'Each functional requirement has a unique ID, such as SAMEA-FR-022 “Users shall mark lessons as completed”. The ID lets a test, a design decision or a bug report point at exactly one requirement. This is called traceability.' },
    { h: 'Functional and non-functional requirements', x: 'Functional requirements say what the system does (search, BOM, exams). Non-functional requirements say how well it does it (pages load within 2 seconds, 100 concurrent users, works offline, keyboard accessible).' },
    { h: 'Constraints', x: 'SAMEA fixes the technology: HTML5, CSS3, Bootstrap 5 and Vanilla JavaScript at the front, Node.js 12 with Express and MySQL 5.6.3 at the back, and Python 3.7 for AI. It also bans React, Angular, Vue and others. Constraints limit the design choices before design even starts.' },
    { h: 'Acceptance criteria', x: 'Section 14 lists 20 conditions for accepting the project. Each one must be testable. For example, “Offline tests pass” is tested by disconnecting the network and checking every essential function.' },
    { h: 'Roadmap', x: 'Section 13 orders the work into 14 phases, from foundation to offline deployment. A phase is done when its requirements pass their tests, not when its code is written.' }
  ];
  var CLASSIFY = [
    ['Users shall mark lessons as completed (FR-022).', 'Functional'],
    ['Homepage initial display within 3 seconds.', 'Non-functional (performance)'],
    ['React, Angular and Vue are prohibited.', 'Constraint'],
    ['The server should use an uninterruptible power supply.', 'Recommendation (should)'],
    ['Disconnect the internet and verify all essential platform functions.', 'Test / acceptance procedure'],
    ['Large multimedia files may be stored on separate HDD or NAS storage.', 'Option (may)']
  ];

  /* ------------------------------------------------------------------ database (SRS 6) and API (SRS 7) */
  var DB = [
    ['6.1', 'User management', ['users', 'roles', 'permissions', 'user_roles', 'role_permissions', 'user_sessions'], 'Who can log in and what each role may do. user_roles and role_permissions are join tables for the many-to-many links.'],
    ['6.2', 'Department and machine management', ['departments', 'machine_categories', 'machine_subcategories', 'machines', 'machine_specifications', 'machine_images'], 'The machine encyclopedia. Specifications are stored as rows (name, value, unit) so machines with different fields can share one table.'],
    ['6.3', 'Tutorial management', ['courses', 'course_chapters', 'lessons', 'lesson_contents', 'lesson_attachments', 'tutorial_categories', 'lesson_prerequisites'], 'Course → chapter → lesson. lesson_prerequisites links a lesson to the lessons that must come first.'],
    ['6.4', 'Engineering references', ['engineering_references', 'reference_categories', 'engineering_formulas', 'technical_standards', 'technical_documents'], 'Reference library content, formulas and standards.'],
    ['6.5', 'Component management', ['components', 'component_categories', 'component_specifications', 'component_datasheets', 'component_suppliers', 'component_prices'], 'Component records. Prices belong in their own table with a date and supplier, because prices change.'],
    ['6.6', 'BOM management', ['bom_headers', 'bom_items', 'bom_revisions'], 'A BOM header with item lines, and revisions so old versions stay reproducible.'],
    ['6.7', 'Project management', ['projects', 'project_requirements', 'project_documents', 'project_components', 'project_milestones', 'project_testing_records'], 'Project workshop data (SRS 4.18).'],
    ['6.8', 'Learning management', ['enrollments', 'lesson_progress', 'learning_history', 'bookmarks', 'notes'], 'What each learner has started, finished, bookmarked and noted.'],
    ['6.9', 'Examination management', ['exercises', 'questions', 'question_options', 'examination_attempts', 'examination_answers', 'examination_results'], 'Questions, every attempt and every answer, so results can be audited.'],
    ['6.10', 'Certification', ['certificates', 'certificate_verifications'], 'Issued certificates and the log of verification checks.'],
    ['6.11', 'Administration', ['content_revisions', 'audit_logs', 'system_settings', 'file_metadata'], 'Revision history, the audit log and settings.']
  ];
  var DDL = [
    '-- Proposed starter schema for four SAMEA tables (SRS 6.2, 6.3, 6.8).',
    '-- Written for this tutorial as a worked example: NOT reviewed, NOT the official schema.',
    '-- MySQL 5.6 notes: InnoDB for foreign keys; utf8mb4 indexes on VARCHAR are limited to 191 characters',
    '-- (767-byte index prefix); there is no JSON column type before MySQL 5.7.8.',
    'CREATE TABLE departments (',
    '  id         TINYINT UNSIGNED NOT NULL,',
    '  code       CHAR(2)          NOT NULL,            -- \'01\' … \'15\'',
    '  title      VARCHAR(191)     NOT NULL,',
    '  PRIMARY KEY (id),',
    '  UNIQUE KEY uq_departments_code (code)',
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
    '',
    'CREATE TABLE machines (',
    '  id            INT UNSIGNED     NOT NULL AUTO_INCREMENT,',
    '  department_id TINYINT UNSIGNED NOT NULL,',
    '  slug          VARCHAR(191)     NOT NULL,',
    '  title         VARCHAR(191)     NOT NULL,',
    '  difficulty    TINYINT UNSIGNED NOT NULL,          -- 1 Beginner … 6 Industrial Engineering',
    '  working_principle TEXT,',
    '  PRIMARY KEY (id),',
    '  UNIQUE KEY uq_machines_slug (slug),',
    '  KEY ix_machines_department (department_id),',
    '  CONSTRAINT fk_machines_department FOREIGN KEY (department_id) REFERENCES departments (id)',
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
    '',
    'CREATE TABLE lessons (',
    '  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,',
    '  chapter_id  INT UNSIGNED NOT NULL,                -- references course_chapters (not shown)',
    '  position    SMALLINT UNSIGNED NOT NULL,',
    '  title       VARCHAR(191) NOT NULL,',
    '  status      ENUM(\'draft\',\'review\',\'published\',\'archived\') NOT NULL DEFAULT \'draft\',  -- FR-011 archive',
    '  PRIMARY KEY (id),',
    '  UNIQUE KEY uq_lessons_order (chapter_id, position)',
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
    '',
    'CREATE TABLE lesson_progress (',
    '  user_id      INT UNSIGNED NOT NULL,',
    '  lesson_id    INT UNSIGNED NOT NULL,',
    '  completed_at DATETIME NULL,                       -- FR-022 mark as completed',
    '  PRIMARY KEY (user_id, lesson_id),',
    '  KEY ix_progress_lesson (lesson_id),',
    '  CONSTRAINT fk_progress_lesson FOREIGN KEY (lesson_id) REFERENCES lessons (id) ON DELETE CASCADE',
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;'
  ].join('\n');
  /* [group, method, path, access]; access is this site's reading of SRS 7 ("all protected endpoints shall enforce authorization"): the SRS does not list which endpoints are protected. */
  var API = [
    ['Authentication', 'POST', '/auth/register', 'public'], ['Authentication', 'POST', '/auth/login', 'public'], ['Authentication', 'POST', '/auth/logout', 'user'], ['Authentication', 'GET', '/auth/profile', 'user'], ['Authentication', 'POST', '/auth/change-password', 'user'],
    ['Departments', 'GET', '/departments', 'public'], ['Departments', 'GET', '/departments/:id', 'public'], ['Departments', 'GET', '/departments/:id/machines', 'public'],
    ['Machines', 'GET', '/machines', 'public'], ['Machines', 'GET', '/machines/:id', 'public'], ['Machines', 'GET', '/machines/:id/tutorials', 'public'], ['Machines', 'GET', '/machines/:id/components', 'public'], ['Machines', 'GET', '/machines/search', 'public'],
    ['Tutorials', 'GET', '/tutorials', 'public'], ['Tutorials', 'GET', '/tutorials/:id', 'public'], ['Tutorials', 'GET', '/tutorials/:id/chapters', 'public'], ['Tutorials', 'GET', '/lessons/:id', 'public'], ['Tutorials', 'POST', '/lessons/:id/progress', 'user'], ['Tutorials', 'GET', '/tutorials/search', 'public'],
    ['Components', 'GET', '/components', 'public'], ['Components', 'GET', '/components/:id', 'public'], ['Components', 'GET', '/components/search', 'public'], ['Components', 'GET', '/components/categories', 'public'],
    ['BOM', 'POST', '/bom', 'user'], ['BOM', 'GET', '/bom/:id', 'user'], ['BOM', 'PUT', '/bom/:id', 'user'], ['BOM', 'POST', '/bom/:id/items', 'user'], ['BOM', 'GET', '/bom/:id/export', 'user'],
    ['Learning', 'GET', '/learning/progress', 'user'], ['Learning', 'POST', '/learning/bookmarks', 'user'], ['Learning', 'GET', '/learning/bookmarks', 'user'], ['Learning', 'GET', '/learning/history', 'user'],
    ['Exercises', 'GET', '/exercises/:id', 'user'], ['Exercises', 'POST', '/exercises/:id/submit', 'user'], ['Exercises', 'GET', '/examinations/:id/results', 'user'],
    ['Administration', 'POST', '/admin/tutorials', 'admin'], ['Administration', 'PUT', '/admin/tutorials/:id', 'admin'], ['Administration', 'DELETE', '/admin/tutorials/:id', 'admin'], ['Administration', 'POST', '/admin/machines', 'admin'], ['Administration', 'PUT', '/admin/machines/:id', 'admin'], ['Administration', 'POST', '/admin/components', 'admin'], ['Administration', 'PUT', '/admin/components/:id', 'admin']
  ];

  /* ------------------------------------------------------------------ traceability: what this static edition implements (honest status) */
  /* status: done = implemented here; partial = implemented in part (see note); server = needs the SAMEA backend; todo = not built yet */
  var TR = [
    ['FR-001', 'Display the academy homepage.', 'done', 'index.html.'],
    ['FR-002', 'Display all engineering departments.', 'done', 'All 15 SAMEA departments on machinery.html; the home page links to it.'],
    ['FR-003', 'Display featured agricultural machinery.', 'partial', 'Pilot robots are featured on the home page. Conventional machines (tractors, combines) have no pages.'],
    ['FR-004', 'Display popular tutorials.', 'server', 'Popularity needs usage data from many users. A static site only sees one browser.'],
    ['FR-005', 'Provide global search.', 'done', 'search.html searches one index over pages, robots, farm stages, SAMEA departments and topics, explainers, calculators, sensors, biomass equipment and Learn lessons and terms. The navbar search opens it.'],
    ['FR-006', 'Provide user authentication.', 'server', 'Needs the Express backend and a user table.'],
    ['FR-007', 'Display recently published lessons.', 'todo', 'Lessons carry no publication date yet.'],
    ['FR-008', 'Display learning recommendations.', 'partial', 'Fixed learning paths and “next stage” links. No personalised recommendations.'],
    ['FR-009–011', 'Administrators create, edit, delete or archive tutorials.', 'partial', 'The local author workspace drafts and exports lessons. There is no shared publishing and no roles.'],
    ['FR-012–013', 'Tutorials contain chapters; chapters contain lessons.', 'done', 'Courses are made of modules and lessons (learn.html).'],
    ['FR-014', 'Lessons support formatted text.', 'done', ''],
    ['FR-015', 'Lessons support images.', 'done', 'Photos with licence credits (credits.html).'],
    ['FR-016', 'Lessons support locally hosted videos.', 'todo', 'No videos have been produced yet.'],
    ['FR-017', 'Lessons support engineering diagrams.', 'done', 'Illustrated explainers (SVG).'],
    ['FR-018', 'Lessons support equations and tables.', 'done', ''],
    ['FR-019', 'Lessons support downloadable documents.', 'done', 'Every generated file in a robot tutorial (firmware, Pi script, CAD macro, URDF, ROS 2 files) has a Download button; calculator reports and lab records download as text.'],
    ['FR-020', 'Lessons support code examples.', 'done', 'Firmware, Pi scripts and the web playground.'],
    ['FR-021', 'Navigate between previous and next lessons.', 'done', ''],
    ['FR-022', 'Mark lessons as completed.', 'done', 'Stored in this browser only.'],
    ['FR-023', 'Tutorials support difficulty levels.', 'partial', 'Three levels (beginner, intermediate, advanced). SAMEA defines six; see the levels table.'],
    ['FR-024', 'Search tutorials.', 'done', 'Robot directory search and Learn search.'],
    ['FR-025', 'Maintain a machine catalog.', 'partial', '50 robot projects. Conventional machines are described per department, without catalog pages.'],
    ['FR-026', 'Categorize machines by agricultural application.', 'done', 'By department, farm stage and SAMEA department.'],
    ['FR-027', 'Display machine photographs.', 'partial', 'Licensed reference photos for most robots; some still have none.'],
    ['FR-028', 'Display machine working principles.', 'done', 'Tutorial section 05.'],
    ['FR-029', 'Display machine technical specifications.', 'done', 'Design specs per robot.'],
    ['FR-030', 'Display machine performance information.', 'partial', 'Calculated design values only. Nothing is measured, because no robot has been field-tested.'],
    ['FR-031', 'Display machine manufacturing information.', 'partial', 'Assembly (section 18) and the CAD macro. No manufacturing procedures (30-section item 18).'],
    ['FR-032', 'Link machines to related tutorials.', 'done', ''],
    ['FR-033', 'Support machine comparison.', 'done', 'compare.html puts up to four robots side by side: catalogue fields plus generated-design figures (mass, motor, current, runtime, cost estimate), with an option to show only rows that differ. Robots from other machine families would need a shared schema.'],
    ['FR-034–044', 'Engineering reference library (mechanical, electrical, electronics, hydraulics, sensors, motors, protocols, materials, manufacturing, safety).', 'partial', 'Reference library has components, formulas, glossary, standards and sensors. Hydraulics, materials and manufacturing are taught here as curriculum topics, not as reference records.'],
    ['FR-045–053', 'Component database (records, categories, specifications, manufacturer, datasheets, dimensions and electrical data, search, comparison, project links).', 'partial', 'Components with dated supplier prices and search, linked to BOMs. No datasheet files and no side-by-side comparison.'],
    ['4.13', 'Engineering calculators.', 'done', 'All 15 listed: torque, power, speed, gear ratio, velocity, efficiency, battery, energy, structural loading, shaft, bearing, hydraulic pressure, pump flow, conveyor and field capacity. Each shows formula, inputs, units and results.'],
    ['4.14', 'CAD and 3D visualization (STEP, STL, OBJ, GLB, GLTF, DXF, PDF, SVG).', 'partial', 'SVG diagrams and generated FreeCAD macros. No 3D viewer: it needs a local 3D library such as Three.js, and STEP also needs a CAD kernel.'],
    ['4.15', 'Interactive learning laboratory.', 'partial', 'Sandboxed web playground with run and reset, calculators and interactive diagrams. No circuit or 3D simulation.'],
    ['4.16', 'Learning management.', 'partial', 'Progress, bookmarks, history and notes per browser. No accounts or enrolment.'],
    ['4.17', 'Examination and certification.', 'partial', 'Graded exercises and self-check questions. No instructor evaluation and no verifiable certificates (needs a server).'],
    ['4.18', 'Project workshop.', 'partial', 'BOM calculator and lab records. No project documents or file uploads.'],
    ['4.19', 'Administration.', 'server', 'Users, roles, permissions and audit logs need the backend.'],
    ['5', 'Standard 30-section machine tutorial.', 'partial', 'Robot tutorials use 22 sections, which now touch all 30 items: section 18 has manufacturing procedures for the parts each design makes (cutting, drilling, printing, harness; no welding or machining), and section 22 has proposed industrial improvements. Both exist only in the generated tutorials, not in the hand-written soil analysis rover pilot. Four items are partly covered.'],
    ['6–7', 'MySQL database and REST API.', 'server', 'Not part of a double-click static site. The tables and endpoints are taught on this page.'],
    ['9', 'Offline operation.', 'done', 'No CDN, no cloud: open index.html.']
  ].map(function (t) { return { ref: t[0], req: t[1], status: t[2], note: t[3] }; });

  /* ------------------------------------------------------------------ review notes: learning to check a specification */
  var REVIEW = [
    { h: 'End-of-life runtimes', x: 'Node.js 12 reached end of life in April 2022 and Python 3.7 in June 2023, so neither receives security fixes. The SRS itself says they need particular deployment precautions. A practical answer is to keep the server on an isolated local network with no internet route, or to agree newer versions with the client.' },
    { h: 'MySQL 5.6.3', x: '5.6.3 was a development milestone release of MySQL 5.6, not a production (GA) release; the first GA release of the series was 5.6.10. The whole 5.6 series reached end of life in February 2021. Confirm the intended version with the client before writing migration scripts.' },
    { h: '“Vanilla JavaScript” and jQuery', x: 'SAMEA lists Vanilla JavaScript as mandatory and bans several frameworks. jQuery is not on the banned list, but a strict reading excludes it. This site uses jQuery 3.7.1 (stored locally), so a SAMEA build should either replace it or get it approved.' },
    { h: '“Compatible” CAD formats', x: 'Browsers can show SVG and PDF directly, and STL, OBJ, GLB and GLTF with a 3D library. STEP needs a CAD kernel (for example compiled to WebAssembly) or conversion to GLB before upload. The SRS should say which route it expects.' },
    { h: 'Storage arithmetic', x: 'The HRS storage table adds up to 1,420 GB, and the text says “approximately 1.5 TB”. That is consistent, but it leaves almost no headroom: backups are sized equal to the video storage alone, so a full backup of everything would not fit.' },
    { h: 'Overlapping departments', x: 'Harvesting robots appear in Departments 05, 07 and 12, and irrigation in 07 and 08. A rule such as “every machine has one primary department and optional secondary ones” keeps the catalog and the database consistent.' },
    { h: 'Offline certificate verification', x: 'A certificate number checked against a local database only proves something on that one server. For certificates that can be checked elsewhere, the SRS needs a digital signature scheme or a defined verification route.' },
    { h: 'Testable performance targets', x: 'The SRS correctly calls the performance targets “proposed” and asks for validation on defined hardware. Acceptance testing needs that hardware fixed (for example the HRS recommended server) and the test data size stated.' },
    { h: 'Machine comparison needs a schema', x: 'FR-033 (comparison) only works if machines share fields with the same units. That argues for a fixed set of core specifications per category, on top of the flexible machine_specifications rows.' }
  ];

  var QUIZ_SRS = [
    ['Which word in a requirement marks it as mandatory?', '“Shall”. “Should” is a recommendation and “may” is an option.'],
    ['Why does every functional requirement have an ID such as SAMEA-FR-022?', 'So that tests, design decisions and bug reports can point to exactly one requirement (traceability).'],
    ['Is “Tutorial loading within 2 seconds” functional or non-functional?', 'Non-functional: it says how well the system works, not what it does.'],
    ['Why are utf8mb4 VARCHAR index columns limited to 191 characters in MySQL 5.6 InnoDB?', 'The default index prefix limit is 767 bytes and utf8mb4 uses up to 4 bytes per character: 191 × 4 = 764 bytes fits; 192 × 4 does not.'],
    ['Why is a hard-wired emergency stop required instead of a software stop?', 'It must work even when the software or controller has failed, so it cuts motor power directly.'],
    ['Where do this site’s 22 sections cover SAMEA items 18 (manufacturing procedures) and 29 (industrial improvement)?', 'In section 18 (manufacturing procedures for the parts each design makes) and section 22 (proposed industrial improvements).']
  ];

  /* ================================================================== HRS (hardware) */
  var HW = {
    tiers: [
      { id: 'workstation', title: 'Development workstation', srs: 'HRS 3', why: 'Runs the editor, Node, MySQL, Python and image and CAD tools at the same time. RAM is usually the first limit.',
        min: [['Processor', 'Intel Core i5 or equivalent'], ['CPU cores', '4'], ['RAM', '8 GB'], ['Storage', '256 GB SSD'], ['Graphics', 'Integrated GPU'], ['Display', '1920 × 1080'], ['Network', 'Ethernet or Wi-Fi'], ['Operating system', 'Compatible Windows or Linux'], ['USB', 'Minimum 3 USB ports']],
        rec: [['Processor', 'Intel Core i7 / AMD Ryzen 7'], ['CPU cores', '8 or more'], ['RAM', '16–32 GB'], ['Storage', '1 TB SSD'], ['Graphics', 'Dedicated GPU optional'], ['Display', 'Dual Full HD monitors'], ['Network', 'Gigabit Ethernet'], ['USB', 'USB 3.0 or newer']] },
      { id: 'server', title: 'Application server', srs: 'HRS 4', why: 'Serves pages, the API and files to every client on the LAN. Many users at once means CPU cores and RAM; video files mean disk and network throughput.',
        min: [['Processor', 'Intel Core i5 / equivalent'], ['CPU cores', '4'], ['RAM', '8 GB'], ['Storage', '500 GB SSD'], ['Network', 'Gigabit Ethernet'], ['Power', 'Reliable power supply'], ['Cooling', 'Adequate CPU and chassis cooling']],
        rec: [['Processor', 'Intel Xeon / Core i7 / AMD Ryzen 7'], ['CPU cores', '8–16'], ['RAM', '32 GB'], ['Storage', '1 TB SSD'], ['Network', 'Gigabit Ethernet'], ['Power', 'UPS-backed power'], ['Cooling', 'Server-grade cooling']] },
      { id: 'database', title: 'Database server', srs: 'HRS 5', why: 'MySQL is fastest when its working data fits in RAM (the InnoDB buffer pool). An SSD matters because databases do many small random reads and writes.',
        min: [['Processor', '4 CPU cores'], ['RAM', '8 GB'], ['Storage', '500 GB SSD'], ['Network', 'Gigabit Ethernet'], ['Database', 'MySQL 5.6.3']],
        rec: [['Processor', '8 CPU cores'], ['RAM', '16–32 GB'], ['Storage', '1 TB SSD'], ['Database', 'MySQL 5.6.3'], ['Backup', 'Separate storage device'], ['Network', 'Gigabit Ethernet']] },
      { id: 'ai', title: 'AI processing', srs: 'HRS 9', why: 'Running a trained model (inference) works on a CPU. Training larger models is far faster on a GPU, so the GPU stays optional and the core site never depends on it.',
        min: [['CPU-based AI', '4 CPU cores, 8 GB RAM, SSD storage'], ['GPU (optional)', 'Not required']],
        rec: [['CPU-based AI', '8 CPU cores, 16–32 GB RAM, SSD storage'], ['GPU (optional)', 'Dedicated NVIDIA GPU, CUDA-compatible where the framework needs it, 8 GB or more GPU memory, 32 GB system RAM, 1 TB SSD']] }
    ],
    clients: [
      ['Desktop computers', 'Dual-core CPU, 4 GB RAM, 128 GB storage, 1366 × 768 display, modern browser', 'Quad-core CPU, 8 GB RAM, SSD, Full HD display'],
      ['Laptop computers', 'Intel Core i3 or equivalent, 4 GB RAM, 128 GB storage, Wi-Fi or Ethernet', 'Intel Core i5 or equivalent, 8–16 GB RAM, SSD, Full HD display'],
      ['Tablets', '4 GB RAM, modern browser, Wi-Fi, 1280 × 800 display', '—'],
      ['Smartphones', '3 GB RAM, modern browser, Wi-Fi, responsive screen support', '—']
    ],
    browser: ['HTML5', 'CSS3', 'JavaScript ES6', 'Local HTTP access', 'File downloads', 'Video playback', 'Responsive Bootstrap layouts'],
    /* HRS 6.2, GB */
    storage: [['Application', 20], ['Database', 50], ['Images', 100], ['Videos', 500], ['CAD files', 100], ['Documents', 50], ['AI models', 100], ['Backups', 500]],
    network: [['Router', 'Local LAN router'], ['Switch', 'Gigabit Ethernet'], ['Ethernet', 'Cat6 recommended'], ['Wi-Fi', 'Wi-Fi 5 or newer'], ['Server network', 'Gigabit Ethernet'], ['Firewall', 'Local network firewall'], ['UPS', 'Recommended']],
    access: [
      ['Localhost', 'http://localhost:3000', 'Only on the server itself. The port is an example: Express apps often use 3000.'],
      ['Local IP', 'http://192.168.1.100', 'The HRS example. Any device on the same LAN can reach it.'],
      ['Static address', 'Reserve the IP in the router (DHCP reservation)', 'Otherwise the address can change after a restart and every bookmark breaks.'],
      ['Local DNS name', 'http://samea.lan', 'Example name served by the router or a local DNS server, easier to remember than an IP.']
    ],
    backup: [
      ['Daily database backups', 'mysqldump (or a binary backup tool) every night; keep several days.'],
      ['Regular file backups', 'Copy changed images, videos, CAD files and documents.'],
      ['Weekly full backups', 'A complete copy you can restore from on its own.'],
      ['Periodic backup verification', 'Restore a backup to a test machine and check it. A backup that was never restored is not proven.'],
      ['Disaster recovery testing', 'Time a full rebuild from backups onto replacement hardware.'],
      ['Physically separate copy', 'At least one copy away from the server, so one fire, flood or theft cannot destroy everything.']
    ],
    labs: [
      { id: 'mcu', title: 'Microcontroller development laboratory', srs: '11.1', items: [['Arduino Uno', 'Basic control experiments'], ['Arduino Mega', 'Multiple sensor control'], ['Raspberry Pi', 'Main computing'], ['STM32 development board', 'Real-time control'], ['PLC training kit', 'Industrial automation'], ['Breadboards', 'Circuit prototyping'], ['Electronic components', 'Circuit development'], ['USB cables', 'Programming and communication']],
        safety: 'Low voltage, but a short-circuited lithium battery can still start a fire. Use a current-limited bench supply for first power-up.', links: [['course', 'crs-arduino'], ['course', 'crs-electricity'], ['calc', 'led']] },
      { id: 'robotics', title: 'Robotics laboratory', srs: '11.2', items: [['DC motors', 'Robot movement'], ['Servo motors', 'Mechanical positioning'], ['Stepper motors', 'Precision movement'], ['Motor drivers', 'Motor control'], ['Wheel encoders', 'Position measurement'], ['Robot chassis', 'Mechanical prototype'], ['Robotic gripper', 'Object manipulation'], ['Linear actuators', 'Mechanical movement'], ['Gearboxes', 'Torque transmission']],
        safety: 'Lift drive wheels off the bench for first tests, and fit an emergency stop before the robot touches the floor.', links: [['explainer', 'hbridge'], ['explainer', 'encoder'], ['calc', 'mc-gear']] },
      { id: 'sensor', title: 'Sensor laboratory', srs: '11.3', items: [['RGB Camera', 'Object recognition'], ['Infrared Sensor', 'Obstacle detection'], ['Ultrasonic Sensor', 'Distance measurement'], ['LiDAR', 'Environment mapping'], ['GPS', 'Navigation'], ['RTK GNSS', 'Precision positioning'], ['IMU', 'Orientation'], ['Soil Moisture Sensor', 'Irrigation'], ['Temperature Sensor', 'Environment monitoring'], ['Humidity Sensor', 'Environment monitoring'], ['Pressure Sensor', 'Hydraulic systems'], ['Load Cell', 'Weight measurement']],
        safety: 'Check the laser class of any LiDAR before use. Keep hydraulic pressure sensors within their rated range.', links: [['calc', 'cal-2pt'], ['calc', 'adc'], ['explainer', 'divider']] },
      { id: 'electrical', title: 'Electrical laboratory', srs: '11.4', items: [['Digital multimeter', ''], ['Oscilloscope', ''], ['DC power supply', ''], ['Electronic load', ''], ['Soldering station', ''], ['Wire stripper', ''], ['Crimping tools', ''], ['Circuit protection devices', ''], ['Electrical test equipment', '']],
        safety: 'Mains work only by qualified people. Use fume extraction when soldering, and an insulated workspace.', links: [['calc', 'ohm'], ['calc', 'power'], ['explainer', 'fuse']] },
      { id: 'mechanical', title: 'Mechanical laboratory', srs: '11.5', items: [['Mechanical workbench', ''], ['Drill press', ''], ['Welding equipment', ''], ['Angle grinder', ''], ['Hand tools', ''], ['Measuring instruments', ''], ['Vernier caliper', ''], ['Micrometer', ''], ['Torque wrench', ''], ['Bench vice', ''], ['Cutting equipment', '']],
        safety: 'The HRS requires trained operators, guarding and safety controls. Eye protection always, welding screens, and no gloves near rotating drill chucks.', links: [['calc', 'mc-beam'], ['calc', 'mc-shaft'], ['course', 'crs-mechanical-basics']] },
      { id: 'fab', title: '3D manufacturing laboratory', srs: '11.6', items: [['3D printer', ''], ['Filament materials', ''], ['CNC router', ''], ['CNC milling machine', ''], ['Laser cutting machine', ''], ['CAD workstation', ''], ['Measurement equipment', '']],
        safety: 'Laser cutters need enclosure interlocks and fume extraction. Never leave a laser cutter or CNC machine running unattended.', links: [['calc', 'mc-bearing']] }
    ],
    prototypes: [
      { id: 'agri-robot', title: 'Autonomous Agricultural Robot', srs: '12.1', parts: ['Four-wheel chassis', 'DC motors', 'Motor drivers', 'Raspberry Pi', 'Arduino or STM32', 'Camera', 'Infrared sensors', 'GPS receiver', 'IMU', 'Battery', 'Emergency stop system'],
        robots: ['universal-agricultural-rover', 'crop-inspection-rover'], match: 'partial', note: 'The Universal Agricultural Rover tutorial covers the four-wheel drive, the Raspberry Pi and Arduino split, encoders, GPS waypoints and the emergency stop. The AI Crop Inspection Rover adds the camera. Neither design includes an IMU or infrared sensors yet.' },
      { id: 'rice', title: 'Intelligent Rice Transplanting Robot', srs: '12.2', parts: ['Four-wheel or tracked chassis', 'Rice seedling storage system', 'Seedling separation mechanism', 'Seedling picking mechanism', 'Transplanting mechanism', 'Electric or hydraulic actuators', 'Cameras', 'Position sensors', 'Main controller', 'Real-time motor controller'],
        robots: ['vegetable-transplanting-robot', 'seedling-distribution-robot'], match: 'partial', note: 'No rice transplanter tutorial exists here. The vegetable transplanting robot teaches the pick-and-place of seedlings, but not paddy mobility or mat-seedling separation.' },
      { id: 'sorter', title: 'Agricultural Sorting Machine', srs: '12.3', parts: ['Conveyor', 'Industrial camera', 'Controlled lighting', 'Processing computer', 'Mechanical separator', 'Actuators', 'Motor controller', 'Product collection bins', 'Emergency stop'],
        robots: ['fruit-sorting-grading-robot'], match: 'close', note: 'The Fruit Sorting and Grading Robot tutorial covers the conveyor, camera, lighting and separator.' },
      { id: 'harvester', title: 'Fruit Harvesting Robot', srs: '12.4', parts: ['Mobile chassis', 'Robotic arm', 'Camera', 'End effector', 'Motors', 'Motor controllers', 'Force or proximity sensors', 'Main computer', 'Safety system'],
        robots: ['tomato-harvesting-robot', 'strawberry-harvesting-robot'], match: 'close', note: 'Tomato and strawberry harvesting tutorials cover the arm, end effector and vision.' },
      { id: 'greenhouse', title: 'Smart Greenhouse System', srs: '12.5', parts: ['Temperature sensors', 'Humidity sensors', 'Soil moisture sensors', 'CO2 sensors', 'Irrigation pumps', 'Solenoid valves', 'Ventilation fans', 'Lighting equipment', 'Controller', 'Power supply'],
        robots: ['greenhouse-watering-robot', 'greenhouse-inspection-robot'], match: 'partial', note: 'The watering and inspection robots cover irrigation and monitoring. Climate control (fans, CO₂, lighting) has no tutorial yet.' }
    ],
    hazards: [
      ['Electrical isolation', 'Isolate and lock off before working on a circuit; prove it dead with a tester.'],
      ['Overcurrent protection', 'A fuse or breaker sized for the smallest cable it protects.'],
      ['Battery protection', 'BMS, a fused main lead, fire-safe charging, no damaged cells.'],
      ['Emergency stops', 'Hard-wired, reachable, tested before every session.'],
      ['Mechanical guards', 'Cover every pinch point, chain, belt and blade.'],
      ['Moving machinery hazards', 'Keep clear zones; start-up warnings; never reach in while it can move.'],
      ['Hydraulic pressure hazards', 'Release stored pressure before opening; never search for leaks by hand (injection injury).'],
      ['Pneumatic pressure hazards', 'Vent the system and use rated fittings and hoses.'],
      ['Welding protection', 'Screens, the correct helmet shade, ventilation, a fire watch afterwards.'],
      ['Fire prevention', 'Extinguishers suited to electrical and lithium fires; keep the workspace clear of flammable materials.'],
      ['Chemical handling', 'Safety data sheets, gloves and goggles, labelled containers.'],
      ['Safe testing areas', 'A marked, fenced area away from people for first runs.'],
      ['Autonomous vehicle exclusion zones', 'Nobody inside the working area of an autonomous machine; supervisor with a remote stop.']
    ],
    environment: {
      server: ['Stable electrical power', 'Adequate ventilation', 'Temperature control', 'Dust protection', 'Physical security', 'Network protection', 'Reliable storage', 'Backup power'],
      lab: ['Appropriate workbenches', 'Safety equipment', 'Suitable lighting', 'Ventilation', 'Electrical protection', 'Secure component storage', 'Machine guards', 'Emergency shutdown facilities']
    },
    /* interval column: suggested starting point written for this site, to be replaced by manufacturer guidance */
    maintenance: [
      ['Periodic inspection', 'Monthly'], ['Temperature monitoring', 'Continuous, with an alert'], ['Storage health monitoring (SMART)', 'Weekly'], ['Backup verification', 'Monthly test restore'],
      ['Network testing', 'Quarterly'], ['Electrical inspection', 'Yearly, by a qualified person'], ['Battery condition inspection (UPS)', 'Twice a year'], ['Equipment calibration', 'Per manufacturer, at least yearly']
    ],
    acceptance: [
      ['Development workstations can build and test SAMEA.', 'Clone, install, run the test suite on each workstation.'],
      ['The application server can host the complete application.', 'Start every service; open every page from a client.'],
      ['MySQL operates reliably.', 'Run the schema checks and a load test; check the error log.'],
      ['Local storage is accessible.', 'Upload and download files of each type.'],
      ['LAN users can access the application.', 'Open the site from a desktop, a laptop, a tablet and a phone on the LAN.'],
      ['Essential functions work without internet.', 'Unplug the internet uplink and repeat the functional tests.'],
      ['Client computers can access tutorials.', 'Open lessons with video and diagrams on a minimum-spec client.'],
      ['Backup and restoration work.', 'Restore last night’s backup to a spare machine and compare.'],
      ['UPS and power protection operate correctly.', 'Pull mains power; check runtime and safe shutdown.'],
      ['Optional AI services can run on the selected hardware.', 'Run the inference demo; record the time per image.'],
      ['Optional engineering laboratory equipment can be used safely.', 'Inspection and risk assessment signed off for each lab.'],
      ['System performance meets the approved test targets.', 'Measure page and API times against SRS section 10.']
    ],
    quiz: [
      ['Why does the HRS ask for SSDs for the application and the database?', 'Databases do many small random reads and writes; SSDs do these far faster than hard disks. Large video files can live on slower HDD or NAS storage.'],
      ['The HRS storage table totals how much?', '1,420 GB (20 + 50 + 100 + 500 + 100 + 50 + 100 + 500), which the text rounds to about 1.5 TB.'],
      ['Why should the server have a static local address?', 'So clients always find it at the same address, such as 192.168.1.100, even after a restart.'],
      ['How is UPS capacity chosen?', 'From the measured load of the server and network equipment and the runtime needed for a safe shutdown (HRS 10.1). Use the UPS calculator for a first estimate.'],
      ['Why is the GPU optional?', 'Running models (inference) works on a CPU; a GPU mainly speeds up training. Core learning features must never depend on it.'],
      ['Why keep one backup physically separate?', 'One fire, flood or theft at the server could otherwise destroy both the data and its backups.']
    ]
  };

  function storageTotal(rows, headroomPct) {
    var sum = rows.reduce(function (a, r) { return a + (+r[1] || 0); }, 0);
    return { sum: sum, total: sum * (1 + (headroomPct || 0) / 100) };
  }

  AR.samea = {
    source: { srs: 'SAMEA-SRS-001 v1.1', hrs: 'SAMEA-HRS-001 v1.1', received: '2026-12-15' },
    departments: D, curriculum: CUR, template: TPL, levels: LEVELS, reading: READ, classify: CLASSIFY,
    db: DB, ddl: DDL, api: API, trace: TR, review: REVIEW, quiz: QUIZ_SRS, hw: HW, storageTotal: storageTotal,
    dept: function (id) { return D.filter(function (d) { return d.id === id; })[0] || null; },
    area: function (id) { return CUR.filter(function (c) { return c.id === id; })[0] || null; }
  };
})();
