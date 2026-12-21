/* AgroRobot Academy — AgriMaker Academy hardware architecture (ACA-HAD-001 v1.0).
   Subsystem identifiers, configurations, equipment lists, safety requirements and acceptance tests keep
   the document's wording. What each one is for, and what this static edition needs instead, is written
   for this site. Used by agrimaker-hardware.html. */
(function () {
  'use strict';
  var A = (window.AR.aca = window.AR.aca || {});

  A.had = {
    objectives: ['Provide a complete agricultural engineering laboratory.', 'Support low-cost educational hardware.', 'Support intermediate prototype construction.', 'Support professional-grade instrument development.', 'Integrate Arduino, ESP32 and Raspberry Pi.', 'Support industrial communication protocols.', 'Support sensor data acquisition.', 'Support camera-based measurement.', 'Support local AI computation.', 'Support electronic and mechanical prototyping.', 'Support instrument calibration.', 'Operate independently of Internet connectivity.'],
    principles: ['Modular hardware.', 'Replaceable sensor modules.', 'Standardized electrical interfaces.', 'Expandable computing infrastructure.', 'Independent hardware power protection.', 'Electrical isolation where necessary.', 'Safe laboratory construction.', 'Traceable measurement data.', 'Replaceable components.', 'Documented calibration requirements.'],

    /* HAD §2.1 — the twelve subsystems */
    subsystems: [
      ['ACA-HW-01', 'Local computing infrastructure', 'bi-hdd-stack', 'The server, the storage and the backup that hold the content and the measurement records.'],
      ['ACA-HW-02', 'Engineering development workstations', 'bi-pc-display', 'Where the tutorials, the CAD, the electronics and the firmware are actually produced.'],
      ['ACA-HW-03', 'Embedded development laboratory', 'bi-cpu', 'Boards, programmers, breadboards and the bench tools that go with them.'],
      ['ACA-HW-04', 'Sensor and measurement laboratory', 'bi-speedometer2', 'The sensor families the 128 equipment records are built from.'],
      ['ACA-HW-05', 'Electronics laboratory', 'bi-lightning', 'Meters, scopes, supplies and soldering: the equipment that finds faults.'],
      ['ACA-HW-06', 'Mechanical manufacturing laboratory', 'bi-tools', 'Printing, drilling, cutting and measuring the parts that hold the sensors.'],
      ['ACA-HW-07', 'Calibration and metrology laboratory', 'bi-rulers', 'The reference standards that make every other measurement defensible.'],
      ['ACA-HW-08', 'Camera and imaging laboratory', 'bi-camera', 'Cameras, lighting and calibration targets in a controlled geometry.'],
      ['ACA-HW-09', 'Geospatial measurement laboratory', 'bi-geo-alt', 'Receivers, antennas and the control points they are checked against.'],
      ['ACA-HW-10', 'Agricultural field testing laboratory', 'bi-tree', 'The field itself: plots, access, power and somewhere to leave an instrument safely.'],
      ['ACA-HW-11', 'Hardware gateway infrastructure', 'bi-diagram-3', 'The service that discovers devices, reads them and logs what failed.'],
      ['ACA-HW-12', 'Power and safety infrastructure', 'bi-shield-check', 'Supplies, protection, earthing, isolation and emergency disconnection.']
    ],

    /* HAD §3 — computing */
    dev: {
      min: [['Operating system', '64-bit operating system'], ['CPU', 'Modern multi-core CPU'], ['Memory', '16 GB RAM'], ['Storage', '512 GB SSD'], ['Ports', 'USB 3.0'], ['Network', 'Ethernet'], ['Display', 'At least 1920 × 1080']],
      rec: [['CPU', '8-core or better'], ['Memory', '32 GB RAM'], ['Storage', '1 TB NVMe SSD'], ['Graphics', 'Dedicated GPU optional'], ['Ports', 'Multiple USB ports'], ['Network', 'Gigabit Ethernet']],
      duties: ['Website development.', 'Tutorial authoring.', 'CAD visualization.', 'Electronics development.', 'Programming.', 'Simulator operation.', 'Hardware debugging.']
    },
    ai: {
      rows: [['CPU', '8-core or better'], ['Memory', '32–64 GB RAM'], ['Storage', '1 TB or larger SSD'], ['Graphics', 'Optional GPU with sufficient VRAM'], ['Models', 'Offline model storage']],
      duties: ['Local language model inference.', 'Document indexing.', 'Embedding generation.', 'Image processing.', 'Engineering assistance.', 'AI model testing.'],
      note: 'CPU-only inference shall remain supported. That requirement is what keeps the platform usable in a school with no graphics card.'
    },
    server: {
      rows: [['CPU', 'Multi-core'], ['Memory', '32 GB RAM'], ['Storage', 'SSD storage'], ['Backup', 'Separate backup storage'], ['Network', 'Gigabit Ethernet'], ['Power', 'UPS']],
      duties: ['Next.js web application.', 'Node.js API services.', 'MySQL database.', 'Engineering file repository.', 'Local authentication.', 'Local search.', 'Hardware gateway coordination.', 'Backup and recovery.']
    },
    storageClasses: ['Database storage.', 'Tutorial content storage.', 'CAD and mechanical document storage.', 'Electronics and PCB document storage.', 'Firmware and software source storage.', 'Media storage.', 'AI model storage.', 'Telemetry storage.', 'Backup storage.'],
    storageReq: ['File checksums.', 'Version management.', 'Backup verification.', 'Access permissions.', 'Recovery procedures.', 'Storage capacity monitoring.'],

    /* HAD §4 — embedded platforms */
    platforms: [
      { id: 'arduino', title: 'Arduino platform', icon: 'bi-cpu', boards: ['Arduino Uno', 'Arduino Mega', 'Arduino Nano', 'Arduino-compatible development boards'],
        apps: ['Basic sensor acquisition.', 'Analog measurement.', 'Digital measurement.', 'Relay control.', 'LCD displays.', 'Simple agricultural instruments.', 'Educational electronics.'],
        here: 'Every firmware generated on this site targets an Uno or a Mega, chosen from the channel count, and uses core libraries only.' },
      { id: 'esp32', title: 'ESP32 platform', icon: 'bi-wifi', boards: ['ESP32 development boards'],
        apps: ['Wireless sensor nodes.', 'Data loggers.', 'Local Wi-Fi communication.', 'Bluetooth educational exercises.', 'Modbus sensor gateways.', 'Environmental monitoring.'],
        here: 'Used by the IoT school for battery nodes. Note its ADC is not linear near the supply rails, which is a calibration problem before it is a software one.' },
      { id: 'pi', title: 'Raspberry Pi platform', icon: 'bi-raspberry', boards: ['Raspberry Pi 4 or later'],
        apps: ['Local data acquisition.', 'Camera processing.', 'Edge AI.', 'Sensor gateway.', 'Local database clients.', 'Image analysis.', 'Equipment monitoring.'],
        here: 'Every equipment page generates a Raspberry Pi program: validation, a daily CSV, a SQLite database and a local page, with no internet.' },
      { id: 'pico', title: 'Raspberry Pi Pico', icon: 'bi-motherboard', boards: ['Raspberry Pi Pico'],
        apps: ['Microcontroller education.', 'GPIO exercises.', 'Sensor communication.', 'Low-cost embedded projects.'],
        here: 'Not targeted by the generated firmware. The generated C++ is close to portable, but the pin map and the ADC reference would have to be changed, and this site does not claim what it has not compiled.' }
    ],

    /* HAD §5 — sensor families, with the catalog records that use them */
    sensorGroups: [
      ['Soil measurement', ['Soil moisture sensors.', 'Soil pH electrodes.', 'Soil EC probes.', 'Soil temperature probes.', 'Soil compaction measurement devices.', 'Soil nutrient testing systems.', 'Soil sampling tools.'], 'soil'],
      ['Weather measurement', ['Temperature sensors.', 'Humidity sensors.', 'Rain gauges.', 'Wind speed sensors.', 'Wind direction sensors.', 'Solar radiation sensors.', 'PAR sensors.', 'Leaf wetness sensors.', 'Atmospheric pressure sensors.'], 'weather'],
      ['Plant measurement', ['Chlorophyll measurement equipment.', 'Leaf area measurement equipment.', 'Optical sensors.', 'Plant height measurement equipment.', 'Stem diameter measurement equipment.', 'Photosynthesis measurement systems.', 'NDVI sensors.'], 'plant'],
      ['Water measurement', ['pH probes.', 'EC probes.', 'Dissolved oxygen probes.', 'Turbidity sensors.', 'Water temperature sensors.', 'Flow meters.', 'Pressure sensors.', 'Water level sensors.'], 'water'],
      ['Grain measurement', ['Grain moisture sensors.', 'Digital weighing equipment.', 'Grain size measurement equipment.', 'Optical inspection cameras.', 'Grain quality analysis equipment.'], 'grain'],
      ['Fruit measurement', ['Digital refractometers.', 'Firmness testers.', 'Digital weighing systems.', 'Color measurement equipment.', 'Optical size measurement systems.', 'Fruit maturity analysis equipment.'], 'fruit'],
      ['Greenhouse measurement', ['Temperature sensors.', 'Humidity sensors.', 'CO2 sensors.', 'Light sensors.', 'PAR sensors.', 'Nutrient solution pH sensors.', 'Nutrient solution EC sensors.', 'VPD calculation instrumentation.'], 'gh'],
      ['Livestock measurement', ['Load cells.', 'Weighing indicators.', 'Temperature sensors.', 'Respiration monitoring devices.', 'RFID readers.', 'Milk quality analyzers.', 'RGB cameras.', 'Depth cameras.'], 'live']
    ],

    /* HAD §6–§10 — laboratories */
    labs: [
      { id: 'ACA-HW-05', title: 'Electronics laboratory', icon: 'bi-lightning', srs: '§6',
        req: ['Digital multimeter.', 'Oscilloscope.', 'Logic analyzer.', 'Programmable power supply.', 'Electronic load.', 'Soldering station.', 'Hot air rework station.', 'PCB prototyping tools.', 'Breadboards.', 'Crimping tools.', 'Wire strippers.', 'ESD protection equipment.', 'USB serial adapters.', 'Signal generators.'],
        schools: ['elec', 'iot'], warn: 'Soldering irons burn and solder fume needs extraction. Anything mains-powered on the bench needs a residual current device.' },
      { id: 'ACA-HW-06', title: 'Mechanical manufacturing laboratory', icon: 'bi-tools', srs: '§7',
        req: ['Digital calipers.', 'Micrometers.', 'Measuring instruments.', '3D printer.', 'Drill press.', 'Hand tools.', 'Cutting tools.', 'Enclosure manufacturing equipment.', 'Mechanical fixtures.', 'CAD workstation.', 'Material testing accessories.'],
        rec: ['CNC milling machine.', 'Laser cutter.', 'Precision lathe.', 'Coordinate measurement equipment.'],
        schools: ['lab'], warn: 'All manufacturing machinery shall have appropriate guards, emergency stops and operator training requirements. That is the document’s wording and it is not negotiable: a drill press without a guard and a trained operator is not equipment, it is an accident waiting.' },
      { id: 'ACA-HW-07', title: 'Calibration and metrology laboratory', icon: 'bi-rulers', srs: '§8',
        req: ['Reference weights.', 'Temperature reference instruments.', 'Certified pH buffer solutions.', 'EC reference solutions.', 'Reference pressure gauges.', 'Flow reference equipment.', 'Reference thermometers.', 'Reference moisture samples.', 'Optical reference targets.', 'Calibration certificates.'],
        schools: ['met'], warn: 'Calibration instruments shall have documented measurement ranges, uncertainty and calibration status. An expired certificate turns every calibration made against it into a check.' },
      { id: 'ACA-HW-08', title: 'Imaging laboratory', icon: 'bi-camera', srs: '§9',
        req: ['RGB cameras.', 'USB cameras.', 'Industrial cameras.', 'Multispectral cameras.', 'Thermal cameras.', 'Depth cameras.', 'Stereo cameras.', 'LiDAR sensors.', 'LED lighting systems.', 'Calibration targets.'],
        rec: ['Fixed or documented camera geometry.', 'Appropriate lighting.', 'Camera calibration.', 'Image resolution documentation.', 'Image acquisition metadata.', 'Colour and geometric reference targets where appropriate.'],
        schools: ['img', 'ai'], warn: 'Laser scanners are classified for eye safety; use only a class that is safe for how you mount it, and follow its manual.' },
      { id: 'ACA-HW-09', title: 'Geospatial laboratory', icon: 'bi-geo-alt', srs: '§10',
        req: ['GNSS receivers.', 'RTK-GNSS receivers.', 'Surveying equipment.', 'GPS antennas.', 'Digital compasses.', 'IMUs.', 'Field mapping devices.', 'UAV imaging equipment.'],
        rec: ['Coordinate reference system documentation.', 'Antenna configuration.', 'Position quality indicators.', 'Correction source documentation.', 'Measurement uncertainty.', 'Survey validation.'],
        schools: ['geo'], warn: 'Raising masts or poles near overhead power lines is the hazard that kills surveyors. Unmanned aircraft are separately regulated.' },
      { id: 'ACA-HW-03', title: 'Embedded development laboratory', icon: 'bi-cpu', srs: '§4',
        req: ['Arduino boards.', 'ESP32 boards.', 'Raspberry Pi computers.', 'Raspberry Pi Pico boards.', 'Programmers and USB serial adapters.', 'Breadboards and prototyping accessories.', 'Logic analyzer.', 'Bench supply.'],
        schools: ['elec', 'iot', 'ai'] },
      { id: 'ACA-HW-10', title: 'Agricultural field testing laboratory', icon: 'bi-tree', srs: '§2.1',
        req: ['Marked plots with recorded positions.', 'Access for vehicles and for cable runs.', 'Weatherproof enclosures and mounting posts.', 'A reference weather station.', 'A surveyed control point.', 'Secure storage for instruments left in place.'],
        schools: ['soil', 'weather', 'geo'], warn: 'Everything in a field is exposed to water, dust, animals, machinery and theft. The enclosure rating and the mounting are as much of the design as the electronics.' }
    ],

    /* HAD §11 — gateway */
    gateway: {
      duties: ['Discover permitted devices.', 'Register device identity.', 'Establish connections.', 'Configure protocols.', 'Read sensor values.', 'Validate measurements.', 'Preserve raw data.', 'Forward measurements to the application.', 'Report communication failures.', 'Log device diagnostics.'],
      interfaces: ['USB', 'UART', 'I2C', 'SPI', 'RS232', 'RS485', 'Modbus RTU', 'Modbus TCP', 'MQTT over LAN', 'Ethernet', 'Wi-Fi over LAN', 'CAN where supported'],
      deviceFields: ['Device ID', 'Device model', 'Manufacturer', 'Firmware version', 'Communication protocol', 'Connection configuration', 'Sensor inventory', 'Calibration status', 'Supported measurement parameters'],
      note: 'Two of these duties carry the whole design: preserve raw data, and report communication failures. A gateway that silently substitutes a last-known value is worse than one that stops.'
    },

    /* HAD §12 — power */
    power: {
      sources: ['Regulated DC power supplies.', 'USB power.', 'Battery packs.', 'Protected battery charging systems.', 'AC-to-DC adapters.', 'UPS.'],
      req: ['Voltage compatibility.', 'Current capacity.', 'Overcurrent protection.', 'Reverse polarity protection.', 'Short circuit protection.', 'Thermal management.', 'Grounding strategy.', 'Electrical isolation where required.', 'Battery protection.', 'Emergency power disconnection.'],
      doc: ['Input voltage.', 'Maximum current.', 'Typical current.', 'Peak current.', 'Power consumption.', 'Battery capacity where applicable.', 'Estimated operating time.', 'Protection devices.', 'Power wiring.']
    },

    /* HAD §13 — safety */
    safety: ['No exposed hazardous voltage.', 'Appropriate isolation for mains-powered systems.', 'Correct fuse and circuit protection.', 'Proper enclosure grounding.', 'ESD-safe electronics handling.', 'Chemical safety procedures.', 'Safe handling of biological samples.', 'Proper mechanical guarding.', 'Safe battery charging.', 'Emergency shutdown procedures.', 'Equipment inspection.', 'Documented operator training.'],
    safetyNote: 'Four of these twelve shape what this site will and will not describe as a build: mains isolation, mechanical guarding, safe battery charging and documented training. Where a catalog entry needs one of them, the page says so and the publication state stays low.',

    /* HAD §14 — environment */
    environment: ['Operating temperature.', 'Operating humidity.', 'Water ingress requirements.', 'Dust exposure.', 'Vibration requirements.', 'Chemical exposure.', 'UV exposure.', 'Mechanical shock.', 'Storage conditions.'],
    environmentNote: 'Enclosure protection shall be selected for the actual operating environment and the applicable standards. In practice that means IP54 for a sheltered bench instrument, IP65 or better for anything on a post in a field, and a stated temperature range for both.',

    /* HAD §16 — acceptance */
    accept: [
      ['HAT-001', 'Power supply validation', 'Measure every rail under full load, check the current against the calculation, and confirm the protection devices operate.'],
      ['HAT-002', 'Sensor connection validation', 'Connect each sensor in turn and confirm it is detected, reads plausibly, and reports a fault when disconnected.'],
      ['HAT-003', 'Communication validation', 'Read a predictable register or identity from every device before trusting any measurement register.'],
      ['HAT-004', 'Data acquisition validation', 'Log for a known period and count the samples: expected minus received is the lost-sample rate.'],
      ['HAT-005', 'Signal integrity validation', 'Short the input and measure the noise, then measure crosstalk between channels with one channel driven.'],
      ['HAT-006', 'Environmental protection validation', 'Spray and dust test to the claimed rating, then open the enclosure and look for water.'],
      ['HAT-007', 'Safety inspection', 'Earth continuity, insulation, fusing, guarding and emergency stop, against the twelve safety requirements.'],
      ['HAT-008', 'Calibration validation', 'Calibrate, then measure an independent reference and check the error against the acceptance limit.'],
      ['HAT-009', 'Mechanical assembly validation', 'Check fit, fastener torque, cable strain relief and that nothing moves that should not.'],
      ['HAT-010', 'Long-duration operation validation', 'Run for at least 72 hours and look at drift, lost samples, condensation and temperature rise.']
    ],
    deliverables: ['Hardware architecture diagrams.', 'Electrical schematics.', 'Wiring diagrams.', 'PCB designs.', 'Component specifications.', 'Mechanical drawings.', 'Enclosure drawings.', 'Sensor interface documentation.', 'Power calculations.', 'BOM.', 'Safety procedures.', 'Calibration procedures.', 'Hardware acceptance reports.'],

    staticNote: 'This static edition needs none of the computing infrastructure above: it is a folder of files that opens in any browser, with no server, no database and no network. The requirements are taught so that you could specify and build the server edition, and so that the laboratory equipment lists are available to anyone equipping a workshop.'
  };
})();
/* AgroRobot Academy — AgriMaker Academy interface control document (ACA-ICD-001 v1.0).
   Interface names, required configuration fields, data contracts, topic trees, endpoint groups, test
   identifiers and acceptance criteria keep the document's wording. The explanation of why each
   configuration item matters, and what this static edition implements, is written for this site.
   Used by agrimaker-interfaces.html. */
(function () {
  'use strict';
  var A = (window.AR.aca = window.AR.aca || {});

  A.icd = {
    categories: ['Hardware-to-hardware interfaces.', 'Sensor-to-microcontroller interfaces.', 'Microcontroller-to-computer interfaces.', 'Hardware-to-software interfaces.', 'Software-to-software interfaces.', 'AI-to-engineering interfaces.', 'Simulator-to-learning interfaces.', 'Database interfaces.', 'Local network interfaces.', 'Engineering document interfaces.'],

    /* ICD §2.1 — architecture chain */
    chain: ['Agricultural sensors', 'Sensor interface', 'Arduino / ESP32 / Raspberry Pi', 'Local hardware gateway', 'Node.js API server', 'MySQL database and engineering services', 'Web frontend, AI, simulator, calibration'],

    /* ICD §3 — electrical interfaces */
    electrical: [
      { id: 'gpio', title: 'GPIO', icon: 'bi-plug', srs: '§3.1',
        uses: ['Digital input.', 'Digital output.', 'Analog input where supported.', 'PWM output.', 'Interrupt input.'],
        cfg: ['Voltage compatibility must be verified.', 'Maximum pin current must not be exceeded.', 'Input protection must be provided where necessary.', 'Pin assignments must be documented.', 'Unused pins shall have defined electrical behaviour where required.'],
        why: 'The failure this prevents is a 5 V sensor on a 3.3 V input, which works for a while and then does not. Every generated pin map on this site is printed in the firmware, the netlist and the wiring table from one source, so a pin cannot be documented in one place and used in another.' },
      { id: 'i2c', title: 'I2C', icon: 'bi-share', srs: '§3.2',
        uses: ['Temperature sensors.', 'Humidity sensors.', 'ADC modules.', 'Display modules.', 'Environmental sensors.'],
        cfg: ['Device address.', 'Bus speed.', 'Register map.', 'Data format.', 'Pull-up configuration.', 'Timeout behaviour.'],
        why: 'Two devices at the same address is the classic I2C fault, and it looks like a dead sensor. The generated firmware for precision channels uses the ADS1115 at 0x48 and 0x49, selected by the ADDR pin, and the address is printed beside every channel.' },
      { id: 'spi', title: 'SPI', icon: 'bi-diagram-2', srs: '§3.3',
        uses: ['High-speed ADC.', 'Display modules.', 'Memory devices.', 'Camera interfaces where supported.'],
        cfg: ['Clock polarity.', 'Clock phase.', 'Clock frequency.', 'Chip-select assignment.', 'Data bit order.', 'Transfer format.'],
        why: 'Clock polarity and phase have to match exactly; get them wrong and the data is shifted by a bit, which reads as a plausible wrong number rather than as an error.' },
      { id: 'uart', title: 'UART', icon: 'bi-terminal', srs: '§3.4',
        uses: ['GPS receivers.', 'GNSS modules.', 'Serial sensors.', 'Microcontroller communication.', 'Debugging.'],
        cfg: ['Baud rate.', 'Data bits.', 'Parity.', 'Stop bits.', 'Flow control.', 'Message format.'],
        why: 'The generated firmware reads NMEA from GNSS receivers and framed responses from NDIR sensors on a UART, verifying the checksum of each sentence or frame and reporting a bad one as a missing reading rather than guessing.' },
      { id: 'rs485', title: 'RS485', icon: 'bi-ethernet', srs: '§3.5',
        uses: ['Industrial sensors.', 'Environmental monitoring.', 'Agricultural field devices.', 'Modbus RTU.'],
        cfg: ['Differential pair configuration.', 'Device addressing.', 'Bus termination.', 'Biasing.', 'Cable specification.', 'Grounding and isolation assessment.', 'Half-duplex or full-duplex configuration.'],
        why: 'Termination belongs at both ends of the line and nowhere else. A bus terminated in the middle, or in a device that gets unplugged, fails intermittently in the rain and works perfectly on the bench.' }
    ],

    /* ICD §4 — protocols */
    modbusRtu: {
      fields: ['Slave address.', 'Baud rate.', 'Parity.', 'Stop bits.', 'Function codes.', 'Register addresses.', 'Register data types.', 'Byte order.', 'Scaling factors.', 'Engineering units.', 'Error responses.'],
      note: 'Every Modbus device shall have a documented register map. Without the scaling factor and the byte order, a register value of 2345 could be 23.45, 234.5, 2345 or a half of a 32-bit float — and all four look like data.',
      fw: 'The generated firmware includes a Modbus RTU master with the CRC-16 written out: it reads holding or input registers, checks the CRC, and reports a failed read as NA.'
    },
    modbusTcp: ['Local IP address.', 'TCP port configuration.', 'Unit identifier where required.', 'Register map.', 'Connection timeout.', 'Reconnection behaviour.'],
    mqtt: {
      topics: ['agrimaker/devices/{device_id}/status', 'agrimaker/devices/{device_id}/telemetry', 'agrimaker/devices/{device_id}/events', 'agrimaker/devices/{device_id}/commands', 'agrimaker/simulations/{simulation_id}/results', 'agrimaker/system/notifications'],
      example: '{\n  "messageId": "msg-000001",\n  "deviceId": "soil-node-001",\n  "sensorId": "moisture-001",\n  "parameter": "soil_moisture",\n  "value": 28.5,\n  "unit": "%",\n  "timestamp": "2026-12-15T20:00:00Z",\n  "source": "physical_sensor"\n}',
      note: 'MQTT commands shall require authentication, authorisation and device-specific validation. A broker that accepts anonymous publishes on a commands topic lets anyone on the network open a valve.'
    },

    /* ICD §5 — USB and serial frame */
    usb: ['Device identification.', 'Serial communication.', 'Firmware upload through approved tools.', 'Device diagnostics.', 'Data acquisition.'],
    frame: {
      spec: 'START|VERSION|DEVICE_ID|SEQUENCE|TYPE|PAYLOAD|CHECKSUM|END',
      fields: ['Start marker.', 'Protocol version.', 'Device identity.', 'Sequence number.', 'Message type.', 'Payload.', 'Integrity check.', 'End marker.'],
      note: 'The actual byte encoding and checksum algorithm shall be defined in the device-specific protocol specification. The sequence number is the field people leave out and then cannot tell a lost sample from a slow one.'
    },

    /* ICD §6 — the measurement object */
    measurement: {
      example: '{\n  "measurementId": "measurement-00001",\n  "deviceId": "soil-device-001",\n  "sensorId": "soil-moisture-001",\n  "parameter": "volumetric_water_content",\n  "rawValue": 1842,\n  "processedValue": 28.5,\n  "unit": "%",\n  "timestamp": "2026-12-15T20:00:00Z",\n  "calibrationVersion": "CAL-1.0",\n  "qualityStatus": "valid",\n  "source": "physical_sensor"\n}',
      fields: ['Measurement ID.', 'Device ID.', 'Sensor ID.', 'Measurement parameter.', 'Raw measurement.', 'Processed measurement.', 'Engineering unit.', 'Timestamp.', 'Calibration version.', 'Measurement source.', 'Quality status.'],
      quality: ['valid', 'suspect', 'invalid', 'out_of_range', 'sensor_fault', 'communication_error', 'uncalibrated', 'simulated'],
      sources: ['physical', 'simulated', 'manual', 'imported'],
      note: 'This is the most valuable requirement in all four documents. Keeping the raw value beside the processed one means a calibration can be corrected later and the whole record recomputed; keeping the source field means a simulated reading can never be mistaken for a measured one.',
      here: 'The Raspberry Pi program generated on every equipment page implements this object in full: raw and processed values, units, calibration version, quality status and source, stored in SQLite and served as JSON.'
    },

    /* ICD §7 — gateway API */
    gatewayApi: ['Device discovery.', 'Device registration.', 'Device connection.', 'Device disconnection.', 'Sensor discovery.', 'Data acquisition.', 'Device diagnostics.', 'Firmware information.', 'Connection status.'],
    gatewayExamples: [
      ['Device registration', '{\n  "deviceCode": "WEATHER-001",\n  "deviceName": "Agricultural Weather Station",\n  "platform": "ESP32",\n  "protocol": "MODBUS_RTU",\n  "connection": {\n    "type": "SERIAL",\n    "baudRate": 9600,\n    "parity": "NONE",\n    "stopBits": 1\n  }\n}'],
      ['Device status', '{\n  "deviceId": "WEATHER-001",\n  "connectionStatus": "connected",\n  "firmwareVersion": "1.0.0",\n  "lastCommunication": "2026-12-15T20:00:00Z",\n  "errors": []\n}']
    ],

    /* ICD §8–§9 — REST and WebSocket */
    restBase: 'http://localhost:3000/api/v1',
    restGroups: ['/auth', '/users', '/schools', '/courses', '/tutorials', '/projects', '/equipment', '/components', '/boms', '/documents', '/calculations', '/simulations', '/calibration', '/hardware', '/ai', '/assessments', '/reports', '/backups'],
    wsChannels: ['/ws/hardware', '/ws/telemetry', '/ws/simulation', '/ws/notifications', '/ws/project-progress'],
    wsExample: '{\n  "eventId": "event-0001",\n  "eventType": "sensor.measurement",\n  "timestamp": "2026-12-15T20:00:00Z",\n  "entityId": "soil-device-001",\n  "payload": {}\n}',
    wsReq: ['Connection authentication.', 'Authorization.', 'Message validation.', 'Reconnection support.', 'Sequence handling where needed.', 'Heartbeat.', 'Error handling.'],

    /* ICD §10–§12 */
    aiExample: '{\n  "requestType": "engineering_assistance",\n  "projectId": "PROJECT-001",\n  "question": "Explain how to calibrate this soil moisture sensor.",\n  "context": {\n    "equipmentId": "SOIL-METER-001",\n    "calibrationVersion": "1.0"\n  },\n  "responseRequirements": {\n    "includeReferences": true,\n    "includeSafetyWarnings": true,\n    "language": "en"\n  }\n}',
    aiDistinguish: ['Retrieved reference information.', 'Calculated information.', 'Generated recommendations.', 'Unverified assumptions.'],
    aiNote: 'Requiring an AI response to separate what was retrieved from what was generated and what is an unverified assumption is the right requirement, and it is the hardest one in the document to enforce. This site has no AI service: these pages mark their own generated content the same way, which is why every measurement target says it is a target.',
    simIn: ['Simulation type.', 'Equipment model.', 'Environmental parameters.', 'Component parameters.', 'Calibration coefficients.', 'Simulation configuration.', 'Model version.'],
    simOut: ['Simulation ID.', 'Input parameters.', 'Calculated results.', 'Graph references.', 'Warnings.', 'Model assumptions.', 'Model limitations.', 'Execution timestamp.', 'Simulation source designation.'],
    calIn: ['Instrument identity.', 'Reference standard identity.', 'Reference values.', 'Raw measurements.', 'Repeated measurements.', 'Calibration model.', 'Model coefficients.', 'Residuals.', 'Measurement uncertainty.', 'Validation results.'],
    calNote: 'Every calibration record shall retain the original observations. A record that keeps only the fitted coefficients cannot be rechecked, and a calibration that cannot be rechecked is an assertion.',

    /* ICD §13 — files */
    files: [['Text', 'MD, TXT'], ['Data', 'CSV, JSON, XML'], ['Image', 'PNG, JPG, SVG'], ['Documents', 'PDF, DOCX'], ['Spreadsheets', 'XLSX'], ['Presentations', 'PPTX'], ['Mechanical CAD', 'STEP, STL, DXF'], ['Electronics', 'KiCad project and exported schematic files'], ['Firmware', 'INO, C, CPP, BIN where appropriate'], ['Software', 'TS, JS, PY'], ['Simulation', 'CSV, JSON, supported native files']],
    fileRules: ['All uploaded files shall be checked for integrity, type and size.', 'Executable files shall never be run merely because they were uploaded.'],

    /* ICD §14–§15 */
    dbReq: ['Prepared statements.', 'Parameterized queries.', 'Transaction handling.', 'Schema migrations.', 'Referential integrity.', 'Backup procedures.', 'Database connection pooling where supported.'],
    versioning: ['Every external hardware protocol shall have a version.', 'Every data contract shall have a version.', 'Changes to required fields shall trigger a compatibility review.', 'Deprecated fields shall have a documented transition period.', 'Firmware, gateway and server compatibility shall be recorded.'],

    /* ICD §16 — interface tests */
    tests: [
      ['ICD-T01', 'USB connection test', 'Plug in, confirm the device enumerates, read its identity, then unplug mid-stream and confirm the software reports the loss.'],
      ['ICD-T02', 'UART communication test', 'Loop back transmit to receive, then read a real sensor and verify every frame’s checksum.'],
      ['ICD-T03', 'I2C sensor communication test', 'Scan the bus, confirm the expected addresses and no duplicates, then read a register whose value you can predict.'],
      ['ICD-T04', 'SPI communication test', 'Confirm clock polarity and phase against the data sheet by reading a known register, not by trying all four combinations until one works.'],
      ['ICD-T05', 'RS485 communication test', 'Check termination at both ends only, then run the bus for 24 hours and count frames and errors.'],
      ['ICD-T06', 'Modbus register test', 'Read the identity or version register first, then each measurement register, applying the documented scaling and byte order.'],
      ['ICD-T07', 'MQTT local communication test', 'Publish and subscribe on the local broker with authentication on, then confirm an unauthenticated client is refused.'],
      ['ICD-T08', 'REST API validation test', 'Valid request succeeds, malformed request is rejected with a clear error, and no endpoint accepts an unvalidated field.'],
      ['ICD-T09', 'WebSocket telemetry test', 'Confirm the heartbeat, drop the connection, and confirm it reconnects without losing sequence.'],
      ['ICD-T10', 'Hardware gateway recovery test', 'Unplug a device, confirm the error is logged and no value is invented, then replug and confirm it resumes.'],
      ['ICD-T11', 'AI service interface test', 'Confirm the response separates retrieved, calculated and generated content, and carries its safety warnings.'],
      ['ICD-T12', 'Simulator interface test', 'Confirm every output carries its model version, assumptions, limitations and the simulated source designation.'],
      ['ICD-T13', 'Calibration data interface test', 'Confirm the original observations are retained alongside the coefficients, and that a record cannot be saved without them.'],
      ['ICD-T14', 'Database transaction test', 'Interrupt a write and confirm the database is consistent afterwards, with no half-written sample.'],
      ['ICD-T15', 'Offline communication test', 'Disconnect the internet entirely and confirm every interface still works. For this site that test is the normal condition.']
    ],
    accept: ['All supported interfaces have documented specifications.', 'Electrical levels are compatible.', 'Protocol settings are defined.', 'Data formats are validated.', 'Invalid messages are rejected safely.', 'Communication failures are logged.', 'Device identity is maintained.', 'Raw measurements are preserved.', 'Physical and simulated readings are distinguishable.', 'Interfaces work without Internet access.', 'Firmware and server versions are compatible.'],
    deliverables: ['Interface architecture diagrams.', 'Wiring diagrams.', 'Pin assignment tables.', 'Protocol specifications.', 'Modbus register maps.', 'Serial frame definitions.', 'REST API contracts.', 'WebSocket contracts.', 'Sensor data schemas.', 'Device configuration templates.', 'Interface test procedures.', 'Compatibility matrices.']
  };
})();
